# Club billing · QA engineering sample

**Independent, synthetic portfolio exercise.** A small bank-import reconciliation model inspired by club management workflows: an invoice is paid only when there is enough evidence that an imported credit belongs to it. Demonstrates how business requirements become verifiable tests.

> AI-assisted implementation and test design, prepared for Charles Altman's portfolio. This is not claimed as unaided developer work, production KravTeam code, a connected accounting service or a legal invoicing system. No actual bank details, customer data, identifiers or payment transfers.

## Run in under a minute

Node.js 22+ is required; tested locally with Node.js **24.24.0**.

```sh
npm test
```

No package installation, credentials, network or database required. **Expected result: 22 passing tests, zero failures.** The source is [billing.mjs](src/billing.mjs) and the readable acceptance-test suite is [billing.test.mjs](tests/billing.test.mjs). A [GitHub Actions workflow](../../.github/workflows/club-billing-qa.yml) is configured for changes to this sample; two hosted push runs completed successfully, including their `npm test` steps: [run 1](https://github.com/LeyZee/LeyZee/actions/runs/52015013194) and [run 2](https://github.com/LeyZee/LeyZee/actions/runs/52015069102). The 22-test count was independently checked locally. The standalone [CI proposal](ci/qa-sample.yml) is also available for reuse. The optional command `node --test --experimental-test-coverage tests/*.test.mjs` measured **100% line, 92.94% branch and 100% function coverage** for this small module on Node 24.24.0. Coverage does not establish correctness beyond the exercised model.

## Model and decisions

- A book is scoped to a single fictitious club. An invoice has a unique reference and positive amount in integer CHF centimes (e.g. 4,950 = CHF 49.50).
- Importing a credit with the **correct explicit reference, exact amount and open invoice** marks only that invoice paid. Missing/unknown reference or mismatched amount goes to review. When multiple amounts match, the candidate IDs are reported; even a unique amount is not enough to auto-reconcile.
- A bank ID is unique **within the book**. Replaying its identical normalized business payload returns the previous outcome; changing its payload yields a conflict without overwriting the original. Replaying a previously reversed credit never repays the invoice.
- Reversal is limited to a record of a full refunded credit already applied by this model. It reopens the invoice and records the reversal relationship; it neither refunds money nor deletes the original record. Cancellation only changes an open invoice's state.
- Passing an entry from another club is rejected before matching. Identical references and bank IDs in two independent books do not share state. These are business-layer checks, **not** proof of API/database tenant authorization.

### Traceable example

| Input · club Alpha (fictional) | Expected result |
|---|---|
| Invoice A CHF 49.50; credit bank-1, REF-A, CHF 49.50 | Invoice A paid |
| Same bank-1 imported a second time | Replay, no new bank record |
| bank-1 changed to CHF 50.00 | Review: conflicting bank ID |
| Two open CHF 49.50 invoices; credit with no reference | Review: two candidates, neither paid |
| refund-1 references bank-1 at CHF 49.50 | Original credit retained; invoice A reopens |

## Test design

| Requirement | Test IDs |
|---|---|
| Monetary data, currency and incompatible inputs | T01–T02 |
| Valid payment, matching failures, no accidental payment | T03–T08, T12, T21 |
| Replay and conflicting payloads | T09–T11 |
| Cross-club input, independent identities and invoice uniqueness | T13–T14, T22 |
| Full reversal, duplicate/invalid refunds, cancellation lifecycle | T15–T20 |

Positive assertions check that the permitted transition actually happened. Negative assertions check both the failure/review reason **and** that prohibited state changes did not happen. This matters more than simply counting tests.

## What this does not prove

This is an in-memory deterministic reference model, not the multi-club application. It does not implement authentication, RLS, concurrent import transactions, persistent unique constraints, authorization across direct API calls, verified bank statements, partial payments, FX, tax/VAT, compliant invoicing/credit notes, manual review resolution or durable audit events. A conflict return must be persisted separately by a real system. An application's caller must authorize access to its book; a supplied tenant ID cannot establish access rights by itself.

Before production, transaction IDs must be sourced from the appropriate bank feed and constrained atomically by tenant and account; real users must be subject to server-side tenant authorization, and business/legal rules must be validated. The CI workflow uses the published [checkout release](https://github.com/actions/checkout/releases/tag/v7.0.1) and [setup-node release](https://github.com/actions/setup-node/releases/tag/v7.2.0).
