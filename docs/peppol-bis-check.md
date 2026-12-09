# Peppol BIS Billing 3.0: identifiers used by the invoice file (CTO check, 9 December 2026)

All pages opened (type O) on docs.peppol.eu, "Peppol BIS Billing 3.0 - May 2026 Release", on 9 December 2026, with curl's
default user-agent. Used by `src/invoice-edit.js` (PEPPOL) and `toUbl` in `src/engine.js`.

| Item | Value used | Quote from the page | Page |
|---|---|---|---|
| Specification identifier (BT-24) | `urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0` | PEPPOL-EN16931-R004: "Specification identifier MUST begin with the value 'urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0'" | /poacc/billing/3.0/rules/ubl-peppol/ |
| Business process type (BT-23) | `urn:fdc:peppol.eu:2017:poacc:billing:01:1.0` | cbc:ProfileID "Default value: urn:fdc:peppol.eu:2017:poacc:billing:01:1.0"; business term BT-23 | /syntax/ubl-creditnote/cbc-ProfileID/ |
| Credit note type code (BT-3) | `381` | Credit note type code list: "381 Credit note (1113) Document/message for providing credit information to the relevant party." | /codelist/UNCL1001-cn/ |
| Credit note due date (BT-9) | `cac:PaymentMeans/cbc:PaymentDueDate` | Credit note tree: cac:PaymentMeans 0..n → cbc:PaymentDueDate 0..1 "Payment due date" | /syntax/ubl-creditnote/tree/ |
| Preceding invoice (BT-25, BT-26) | `cac:BillingReference/cac:InvoiceDocumentReference/cbc:ID`, `cbc:IssueDate` | "PRECEDING INVOICE REFERENCE A group of business terms providing information on one or more preceding Invoices"; ID 1..1, IssueDate 0..1 | /syntax/ubl-creditnote/tree/ and the cbc-ID, cbc-IssueDate pages |
| Credit note lines | `cac:CreditNoteLine`, `cbc:CreditedQuantity` | Credit note tree: "1..n cac:CreditNoteLine", "1..1 cbc:CreditedQuantity" | /syntax/ubl-creditnote/tree/ |
| Electronic addresses (BT-34, BT-49) | `cbc:EndpointID` with `@schemeID`, first child of `cac:Party` | "PEPPOL-EN16931-R010 Buyer electronic address MUST be provided"; "PEPPOL-EN16931-R020 Seller electronic address MUST be provided" | rules page; EndpointID pages |
| Scheme list | 81 EAS codes (`PEPPOL.eas`) | "PEPPOL-EN16931-CL008 Electronic address identifier scheme must be from the codelist 'Electronic Address Identifier Scheme'" | /codelist/eas/ |
| Buyer reference | always written (`cbc:BuyerReference`) | "PEPPOL-EN16931-R003 A buyer reference or purchase order reference MUST be provided." | rules page |
| No empty elements | an empty street name is left out | "PEPPOL-EN16931-R008 Document MUST not contain empty elements." | rules page |

## Not done

- The file is not run through the official Peppol validation artefacts. Growth flagged their licence (EUPL) for an online
  check, so the page says the file is "Peppol-ready, not validated".
- The EAS list was read from the code list page as it stands; some codes on it may be marked deprecated, which was not
  checked one by one.
- Country rules (CIUS such as NLCIUS or XRechnung) are not applied.
