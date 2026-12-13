# Pro prototype, phase 1 (Malta first, core country-neutral)

Code: `src/pro.js` (core), routes in `server.js` under `/api/pro/…`, tests in `test/pro.test.js`. No screen yet (API only).
Runs on the owner's server in the same sqlite file as the accounts. Later, a subscriber's own database can replace `db`.

## What it does
| Item | How |
|---|---|
| Many companies from day one | `pro_companies` and `pro_members`; every call goes through `member()`, so one user never sees another company's data. |
| Posted invoices, sequential numbers | One counter per company and document type, taken inside a transaction, no gaps. A failed self-check uses no number. Prefix is per company (`INV-00001`, credit notes `CN-00001`). |
| Status | `draft` → `posted` → `credited`. |
| Cannot be changed | Database triggers refuse any edit or delete of a posted document. A mistake is corrected by a credit note. |
| Credit notes | Full credit of one posted invoice, once. Same lines and parties; BT-25 and BT-26 name the original. Partial credit is not built. |
| Peppol BIS Billing 3.0 file | Stored with the invoice, built by `toUbl` (identifiers in docs/peppol-bis-check.md). "Peppol-ready, not validated". |
| Self-check before posting | The editor's `checkInvoice`: errors stop the posting and are returned with the field. Warnings are returned but do not stop it. |
| Log | `pro_events`: who posted, credited, when. |

## Not checked yet (shown as such, not asserted)
- Maltese numbering rules beyond Art. 226(2) (separate credit-note series, year reset, prefixes): cfr.gov.mt is blocked (mt-verified.md, P-rows). The prefixes are the company's own choice.
- Retention period and storage rules for invoices in Malta: not researched.
- Sending: needs a Peppol access point (pro-decisions.md). Not in phase 1; the file is downloaded.
- Amounts come from the guide's rate tables; a rate flagged "not yet checked" there is still unchecked here.

## Next
Screen for companies, drafts and posted list; partial credit notes; then batch VIES, ViDA 2030 flags, EC Sales List draft.
