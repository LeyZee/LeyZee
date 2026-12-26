// Clean-room portfolio example. Synthetic CHF amounts; no bank connection.
// The ledger is immutable by convention: successful transitions return a copy.
// The caller selects the authorised book; this module is not an auth boundary.
const ID = /^[A-Za-z0-9][A-Za-z0-9:_-]{0,79}$/;
function id(value, field) {
  if (typeof value !== 'string' || !ID.test(value)) throw new TypeError(`Invalid ${field}`);
  return value;
}
function cents(value) {
  if (!Number.isSafeInteger(value) || value <= 0) throw new RangeError('Use positive integer CHF centimes');
  return value;
}
function currency(value) {
  if (value !== 'CHF') throw new RangeError('This sample supports CHF only');
  return value;
}
function requireTenant(book, tenantId) {
  if (id(tenantId, 'tenantId') !== book.tenantId) throw new Error('Tenant mismatch');
}

export function createBook(tenantId, invoices) {
  id(tenantId, 'tenantId');
  const seenIds = new Set(), seenRefs = new Set();
  const rows = invoices.map(row => {
    requireTenant({tenantId}, row.tenantId);
    const invoiceId = id(row.invoiceId, 'invoiceId');
    const invoiceRef = id(row.invoiceRef, 'invoiceRef');
    if (seenIds.has(invoiceId) || seenRefs.has(invoiceRef)) throw new Error('Duplicate invoice identity');
    seenIds.add(invoiceId); seenRefs.add(invoiceRef);
    return { tenantId, invoiceId, invoiceRef, currency:currency(row.currency),
             amountMinor:cents(row.amountMinor), status:'open', paidBy:null };
  });
  return {tenantId, invoices:rows, entries:[]};
}
function normalise(book, input) {
  requireTenant(book, input.tenantId);
  const common = {
    tenantId:book.tenantId, bankId:id(input.bankId,'bankId'),
    kind:input.kind, currency:currency(input.currency),
    amountMinor:cents(input.amountMinor),
  };
  if (input.kind==='credit') {
    if (input.originalBankId != null) throw new TypeError('Credit cannot reverse a transaction');
    return {...common, invoiceRef:input.invoiceRef==null ? null : id(input.invoiceRef,'invoiceRef'), originalBankId:null};
  }
  if (input.kind==='refund') {
    if (input.invoiceRef!=null) throw new TypeError('Refund must point to original bank ID');
    return {...common, invoiceRef:null, originalBankId:id(input.originalBankId,'originalBankId')};
  }
  throw new TypeError('Invalid bank entry kind');
}
function recordReview(book, entry, reason, candidates=[]) {
  const result={status:'review', reason, candidates};
  return {
    book:{...book,entries:[...book.entries,{entry,result,reversedBy:null}]},
    result,
  };
}
function recordCredit(book, entry, invoice) {
  const result={status:'applied', invoiceId:invoice.invoiceId};
  return {
    book:{
      ...book,
      invoices:book.invoices.map(row=>row.invoiceId===invoice.invoiceId?{...row,status:'paid',paidBy:entry.bankId}:row),
      entries:[...book.entries,{entry,result,reversedBy:null}],
    },
    result,
  };
}
function credit(book, entry) {
  if (entry.invoiceRef===null) {
    const candidates=book.invoices.filter(row=>row.status==='open' && row.amountMinor===entry.amountMinor)
      .map(row=>row.invoiceId).sort();
    // Amount-only matching is a suggestion, never proof of identity.
    const reason=candidates.length>1?'ambiguous_amount':candidates.length===1?'missing_reference':'no_matching_amount';
    return recordReview(book,entry,reason,candidates);
  }
  const invoice=book.invoices.find(row=>row.invoiceRef===entry.invoiceRef);
  if (!invoice) return recordReview(book,entry,'unknown_reference');
  if (invoice.status!=='open') return recordReview(book,entry,'invoice_not_open');
  if (invoice.amountMinor!==entry.amountMinor) return recordReview(book,entry,'amount_mismatch');
  return recordCredit(book,entry,invoice);
}
function refund(book, entry) {
  const original=book.entries.find(row=>row.entry.bankId===entry.originalBankId);
  if (!original || original.entry.kind!=='credit' || original.result.status!=='applied')
    return recordReview(book,entry,'original_credit_not_applied');
  if (original.reversedBy!==null) return recordReview(book,entry,'already_reversed');
  if (entry.amountMinor!==original.entry.amountMinor) return recordReview(book,entry,'refund_amount_mismatch');
  const invoice=book.invoices.find(row=>row.invoiceId===original.result.invoiceId);
  if (!invoice || invoice.status!=='paid' || invoice.paidBy!==original.entry.bankId)
    return recordReview(book,entry,'invoice_state_mismatch');
  const result={status:'reversed',invoiceId:invoice.invoiceId,originalBankId:original.entry.bankId};
  return {
    book:{
      ...book,
      invoices:book.invoices.map(row=>row.invoiceId===invoice.invoiceId?{...row,status:'open',paidBy:null}:row),
      entries:[
        ...book.entries.map(row=>row.entry.bankId===original.entry.bankId?{...row,reversedBy:entry.bankId}:row),
        {entry,result,reversedBy:null},
      ],
    },
    result,
  };
}
// Same normalised payload + same bank ID -> replay. A changed payload never
// overwrites an earlier entry. This sample returns the conflict for review;
// an application would store a separate immutable conflict event.
export function importBankEntry(book, input) {
  const entry=normalise(book,input);
  const prior=book.entries.find(row=>row.entry.bankId===entry.bankId);
  if (prior) {
    if (JSON.stringify(prior.entry)!==JSON.stringify(entry))
      return {book,result:{status:'review',reason:'bank_id_conflict',candidates:[]}};
    return {book,result:{...prior.result,replayed:true}};
  }
  return entry.kind==='credit'?credit(book,entry):refund(book,entry);
}

export function cancelInvoice(book, tenantId, invoiceId) {
  requireTenant(book,tenantId); id(invoiceId,'invoiceId');
  const invoice=book.invoices.find(row=>row.invoiceId===invoiceId);
  if (!invoice) return {book,result:{status:'review',reason:'invoice_not_found'}};
  if (invoice.status==='cancelled') return {book,result:{status:'cancelled',replayed:true}};
  if (invoice.status==='paid') return {book,result:{status:'review',reason:'reverse_payment_first'}};
  return {
    book:{...book,invoices:book.invoices.map(row=>row.invoiceId===invoiceId?{...row,status:'cancelled'}:row)},
    result:{status:'cancelled'},
  };
}
