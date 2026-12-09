# Pro version: owner decisions

| Date | Decision |
|---|---|
| Earlier (Manual/Pro split) | Malta first, then the Netherlands. Pro runs on the owner's server for now; when Pro is sold, a subscriber's data can be stored in the subscriber's own database. Complete the Manual first, then a Pro prototype. |
| 9 December 2026 | Pro output: Peppol BIS Billing 3.0, sent through a Peppol provider (access point), plus each country's own format where needed (for example NLCIUS for the Netherlands). |
| 9 December 2026 | "Closed list, read in full" accepted for product rates: Malta restaurants 18%, Germany medicines 19% (as for Denmark and Estonia). |
| 9 December 2026 | Start Week 1 of the Manual plan: credit notes and the Peppol-ready file (done in the invoice editor; see docs/peppol-bis-check.md). |

## Facts gathered so far for the Pro output (from the country verifications)

- No member state checked so far (MT, NL, FR, ES, DE, AT, IT, PT) has a tax portal that takes B2B invoice uploads in
  general. Italy is the exception: every B2B and B2C invoice goes through SdI (FatturaPA, not Peppol).
- Malta and the Netherlands: Peppol BIS 3.0 (NLCIUS in the Netherlands) for public-sector invoices.
- Austria: e-Rechnung.gv.at for public bodies only (ebInterface or UBL, or Peppol).
- Portugal: invoice data to the tax authority by the 5th of the next month (web service or SAF-T (PT) file); public
  bodies through FE-AP (CIUS-PT).
- See each `docs/country-verify/<cc>-verified.md`, section "Pro version facts".
