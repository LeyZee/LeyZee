import test from 'node:test';
import assert from 'node:assert/strict';
import {createBook,importBankEntry,cancelInvoice} from '../src/billing.mjs';

const A='club-alpha-demo', B='club-beta-demo';
const invoice=(invoiceId,invoiceRef,amountMinor,tenantId=A)=>({invoiceId,invoiceRef,amountMinor,tenantId,currency:'CHF'});
const book=(rows=[invoice('inv-1','REF-A',4950)])=>createBook(A,rows);
const credit=(change={})=>({tenantId:A,bankId:'bank-1',kind:'credit',currency:'CHF',amountMinor:4950,invoiceRef:'REF-A',...change});
const refund=(change={})=>({tenantId:A,bankId:'refund-1',kind:'refund',currency:'CHF',amountMinor:4950,originalBankId:'bank-1',...change});
const apply=(b=book())=>importBankEntry(b,credit()).book;
const status=b=>b.invoices[0].status;

test('T01 — integer centimes: reject floats, zero, negative and unsafe integers',()=>{
  for(const amountMinor of [49.50,0,-1,Number.MAX_SAFE_INTEGER+1,NaN,Infinity]){
    assert.throws(()=>importBankEntry(book(),credit({amountMinor})),/integer CHF centimes/);
  }
  assert.throws(()=>createBook(A,[invoice('i','R',2.5)]),/integer CHF centimes/);
});
test('T02 — reject unsupported currency and incompatible entry fields',()=>{
  assert.throws(()=>importBankEntry(book(),credit({currency:'EUR'})),/CHF only/);
  assert.throws(()=>importBankEntry(book(),credit({originalBankId:'x'})),/cannot reverse/);
  assert.throws(()=>importBankEntry(book(),refund({invoiceRef:'REF-A'})),/original bank ID/);
  assert.throws(()=>importBankEntry(book(),credit({kind:'mystery'})),/Invalid bank entry kind/);
});
test('T03 — reference plus exact CHF amount applies and leaves input unchanged',()=>{
  const initial=book(), before=structuredClone(initial);
  const {book:next,result}=importBankEntry(initial,credit());
  assert.deepEqual(result,{status:'applied',invoiceId:'inv-1'});
  assert.equal(status(next),'paid'); assert.equal(next.invoices[0].paidBy,'bank-1');
  assert.deepEqual(initial,before); assert.equal(next.entries.length,1);
});
test('T04 — unknown explicit reference never falls back to amount matching',()=>{
  const {book:next,result}=importBankEntry(book(),credit({invoiceRef:'UNKNOWN'}));
  assert.equal(result.reason,'unknown_reference'); assert.equal(status(next),'open');
});
test('T05 — partial payment and overpayment both require review',()=>{
  for(const amountMinor of [4900,5000]){
    const {book:next,result}=importBankEntry(book(),credit({amountMinor}));
    assert.equal(result.reason,'amount_mismatch'); assert.equal(status(next),'open');
  }
});
test('T06 — amount only: one candidate is suggested but never paid',()=>{
  const {book:next,result}=importBankEntry(book(),credit({invoiceRef:null}));
  assert.deepEqual(result,{status:'review',reason:'missing_reference',candidates:['inv-1']});
  assert.equal(status(next),'open');
});
test('T07 — ambiguous amount: deterministic candidate order and no change',()=>{
  const initial=book([invoice('inv-2','REF-B',4950),invoice('inv-1','REF-A',4950)]);
  const {book:next,result}=importBankEntry(initial,credit({invoiceRef:null}));
  assert.deepEqual(result,{status:'review',reason:'ambiguous_amount',candidates:['inv-1','inv-2']});
  assert.ok(next.invoices.every(row=>row.status==='open'));
});
test('T08 — no amount candidate is an observable review outcome',()=>{
  const {book:next,result}=importBankEntry(book(),credit({invoiceRef:null,amountMinor:1234}));
  assert.deepEqual(result,{status:'review',reason:'no_matching_amount',candidates:[]});
  assert.equal(status(next),'open');
});
test('T09 — duplicate credit replays, no new transaction or payment',()=>{
  const first=apply(), second=importBankEntry(first,credit());
  assert.equal(second.book,first); assert.equal(second.book.entries.length,1);
  assert.deepEqual(second.result,{status:'applied',invoiceId:'inv-1',replayed:true});
});
test('T10 — same bank ID but modified payload is a conflict, not overwrite',()=>{
  const first=apply(); const second=importBankEntry(first,credit({amountMinor:5000}));
  assert.equal(second.book,first); assert.equal(second.result.reason,'bank_id_conflict');
  assert.equal(second.book.entries[0].entry.amountMinor,4950);
  assert.equal(importBankEntry(first,credit({invoiceRef:'OTHER'})).result.reason,'bank_id_conflict');
});
test('T11 — duplicate reviewed entry is idempotent',()=>{
  const one=importBankEntry(book(),credit({invoiceRef:null}));
  const two=importBankEntry(one.book,credit({invoiceRef:undefined}));
  assert.equal(two.book,one.book);
  assert.equal(two.result.replayed,true); assert.equal(two.result.reason,'missing_reference');
});
test('T12 — another credit cannot pay an invoice already paid',()=>{
  const first=apply(); const {book:next,result}=importBankEntry(first,credit({bankId:'bank-2'}));
  assert.equal(result.reason,'invoice_not_open'); assert.equal(next.invoices[0].paidBy,'bank-1');
});
test('T13 — tenant mismatch rejected before reconciliation; same IDs independent',()=>{
  const alpha=apply();
  const beta=createBook(B,[invoice('inv-1','REF-A',4950,B)]);
  assert.throws(()=>importBankEntry(beta,credit()),/Tenant mismatch/);
  assert.throws(()=>cancelInvoice(beta,A,'inv-1'),/Tenant mismatch/);
  assert.throws(()=>createBook(B,[invoice('inv-1','REF-A',4950,A)]),/Tenant mismatch/);
  const own=importBankEntry(beta,credit({tenantId:B}));
  assert.equal(own.result.status,'applied'); assert.equal(own.book.entries[0].entry.tenantId,B);
  assert.equal(alpha.entries[0].entry.tenantId,A);
});
test('T14 — duplicate invoice identity or reference fails at construction',()=>{
  assert.throws(()=>book([invoice('inv-1','REF-A',1),invoice('inv-1','REF-B',2)]),/Duplicate invoice identity/);
  assert.throws(()=>book([invoice('inv-1','REF-A',1),invoice('inv-2','REF-A',2)]),/Duplicate invoice identity/);
});
test('T15 — full refund reverses credit, reopens invoice, preserves bank history',()=>{
  const before=apply(); const {book:next,result}=importBankEntry(before,refund());
  assert.deepEqual(result,{status:'reversed',invoiceId:'inv-1',originalBankId:'bank-1'});
  assert.equal(status(before),'paid'); assert.equal(status(next),'open');
  assert.equal(next.invoices[0].paidBy,null); assert.equal(next.entries.length,2);
  assert.equal(next.entries[0].reversedBy,'refund-1'); assert.equal(next.entries[0].entry.amountMinor,4950);
});
test('T16 — replay refund and original credit do not reopen or repay twice',()=>{
  const first=importBankEntry(apply(),refund()).book;
  const replay=importBankEntry(first,refund()); const oldCredit=importBankEntry(first,credit());
  assert.equal(replay.book,first); assert.equal(oldCredit.book,first); assert.equal(status(first),'open');
  assert.equal(replay.result.replayed,true); assert.equal(first.entries.length,2);
});
test('T17 — second distinct refund of same original is flagged',()=>{
  const first=importBankEntry(apply(),refund()).book;
  const {book:next,result}=importBankEntry(first,refund({bankId:'refund-2'}));
  assert.equal(result.reason,'already_reversed'); assert.equal(status(next),'open');
});
test('T18 — unknown, reviewed or wrong-amount original cannot be refunded',()=>{
  assert.equal(importBankEntry(book(),refund()).result.reason,'original_credit_not_applied');
  const reviewed=importBankEntry(book(),credit({invoiceRef:null})).book;
  assert.equal(importBankEntry(reviewed,refund()).result.reason,'original_credit_not_applied');
  const wrong=importBankEntry(apply(),refund({amountMinor:4900}));
  assert.equal(wrong.result.reason,'refund_amount_mismatch'); assert.equal(status(wrong.book),'paid');
});
test('T19 — cancellation is a non-financial state transition, not deletion',()=>{
  const initial=book(); const one=cancelInvoice(initial,A,'inv-1');
  const two=cancelInvoice(one.book,A,'inv-1');
  assert.equal(status(initial),'open'); assert.equal(status(one.book),'cancelled');
  assert.equal(one.book.invoices.length,1); assert.equal(one.book.entries.length,0);
  assert.equal(two.book,one.book); assert.equal(two.result.replayed,true);
  assert.equal(importBankEntry(one.book,credit()).result.reason,'invoice_not_open');
});
test('T20 — paid cancellation requires reversal first; a new payment can follow reversal',()=>{
  const paid=apply();
  assert.equal(cancelInvoice(paid,A,'inv-1').result.reason,'reverse_payment_first');
  const reversed=importBankEntry(paid,refund()).book;
  const repay=importBankEntry(reversed,credit({bankId:'bank-2'}));
  assert.equal(repay.result.status,'applied'); assert.equal(repay.book.invoices[0].paidBy,'bank-2');
  assert.equal(cancelInvoice(reversed,A,'inv-1').result.status,'cancelled');
});
test('T21 — explicit reference disambiguates equal invoice amounts',()=>{
  const initial=book([invoice('inv-2','REF-B',4950),invoice('inv-1','REF-A',4950)]);
  const {book:next,result}=importBankEntry(initial,credit());
  assert.equal(result.invoiceId,'inv-1');
  assert.deepEqual(next.invoices.map(row=>row.status),['open','paid']);
});
test('T22 — refund cannot find a credit recorded only in another club',()=>{
  const alpha=apply();
  const beta=createBook(B,[invoice('inv-1','REF-A',4950,B)]);
  const result=importBankEntry(beta,refund({tenantId:B}));
  assert.equal(result.result.reason,'original_credit_not_applied');
  assert.equal(status(alpha),'paid'); assert.equal(status(result.book),'open');
});
