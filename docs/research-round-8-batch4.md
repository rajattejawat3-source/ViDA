# Research round 8, batch 4: OSS guide rules and portal addresses (29 November 2026)

Status: Research Leader report, NOT yet verified by the Growth Leader. Nothing here is in the app.
Scope:
- The OSS rule texts in src/oss.js: RETURN_Q, THRESHOLD_NOTE, CORRECTIONS_NOTE, RECORDS_NOTE, EXCLUSION_NOTE and the scheme verdict notes.
- The 24 PORTALS addresses.

Method
- The Commission OSS portal (vat-one-stop-shop.ec.europa.eu), including the OSS Guide PDF of July 2026, is still unreachable from this session (curl 000). It was not opened.
- Each portal address was fetched with curl (default user-agent) on 29 Nov:
  - IT opened (200), so type O.
  - PL returned an Incapsula bot-check page; I did not go further.
  - The other 22 failed to connect (000).
- For those 22, the address was looked for in search results restricted to each authority's domain. "Seen" means the exact URL appeared as a search result (type S). "Variant seen" means a different-language or neighbouring page of the same authority appeared, but not the exact URL.
- Checked 2026-11-29.

## A. Rule texts

| Rule (as shown) | Verdict | Evidence (extract) | URL | Type |
|---|---|---|---|---|
| RETURN_Q: quarterly return due by the end of the month after the quarter (30 Apr, 31 Jul, 31 Oct, 31 Jan); date does not move for weekends or holidays; cannot be filed before the quarter ends; pay with the return | CONFIRMED for the quarterly due date and paying with the return. The "does not move for weekends", "not before the quarter ends" and the four calendar dates are NOT re-seen today; earlier OSS research had them from the ES (AEAT), NL and PL authorities. | Revenue: "They must submit a quarterly Union scheme VAT return electronically by the end of the month following the end of the tax period" and pay at the same time; AADE: the Q4 2022 return "can be submitted until January 31, 2023" | https://www.revenue.ie/en/tax-professionals/tdm/value-added-tax/part10-special-schemes/vat-ecommerce-rules/union-scheme-one-stop-shop-oss.pdf ; https://www.aade.gr/sites/default/files/2024-02/guide_Commerce_en_2023_0.pdf | S |
| THRESHOLD_NOTE: EUR 10,000 EU-wide, distance sales of goods plus TBE services, current and previous year, excl. VAT, EU-established suppliers only; may opt for destination rules below it | CONFIRMED in substance. The "current and previous year" and "TBE services" parts are NOT re-seen today. | Vero: "If the threshold is exceeded, the business has to either register for VAT in the consumer's country or start using the special scheme"; businesses below it may opt in (extract) | https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/international-commerce/arvonlis%C3%A4veron-erityisj%C3%A4rjestelm%C3%A4t-onestopshop/ | S |
| CORRECTIONS_NOTE: corrections through the member state of identification for up to 3 years; afterwards with the consumption state | CONFIRMED for the 3 years. The "afterwards with the consumption state" part is NOT re-seen. | Revenue: "a correction can be made to a previously submitted Union scheme VAT return up to three years after the initial return was made"; AADE: corrections only "through corrections included in a subsequent return" | Revenue TDM above; AADE guide above | S |
| RECORDS_NOTE: keep OSS records 10 years from the end of the year of the transaction | CONFIRMED | Revenue: "keep records of all transactions covered by the Union scheme for a period of 10 years from 31 December of the year in which the transaction was carried out" | Revenue TDM | S |
| EXCLUSION_NOTE: three consecutive periods with reminders unanswered within 10 days leads to exclusion for 2 years | NOT FOUND today. The AADE guide confirms only the reminder: issued "on the tenth day after the expiry of the deadline". Keep "not yet checked". | AADE guide (above) | – | S (partial) |
| Scheme verdicts: Union OSS, non-Union OSS, IOSS (≤ EUR 150, monthly), one member state of identification | CONFIRMED for the three schemes and the single identification state. The IOSS "monthly" return and the intermediary/Norway rule are NOT re-seen today. | Vero: "The currently existing special scheme for VAT consists of three parts: the Union scheme, the non-Union scheme and the import scheme"; Revenue: "A taxable person can only register is a single Member State for use of a special scheme" | Vero and Revenue pages above | S |
| Marketplace note: platform deemed supplier (Art 14a) | CONFIRMED (national guidance) | Skatteverket: for platform-facilitated sales "the platform company is deemed to carry out the supply to the buyer and is obliged to report VAT on the sale" (extract) | https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska/businessesandemployers/startingandrunningaswedishbusiness/declaringtaxesbusinesses/vat/applytoreportdistancesalesthroughonestopshoposs.4.1997e70d1848dabbac92128.html | S |
| RATE_SRC: standard rates from TEDB, 29 Nov 2026 | CONFIRMED (batch 1, O). DK, SK and RO no longer need the "not source-checked" flag. | – | batch 1 | O |

## B. Portal addresses (24)

| CC | Address in oss.js | Status today | Better or alternative official address seen |
|---|---|---|---|
| AT | usp.gv.at/themen/…/Umsatzsteuer-One-Stop-Shop.html (German) | Variant seen | English page "Value Added Tax One Stop Shop": https://www.usp.gv.at/en/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/umsaetze-mit-auslandsbezug/Umsatzsteuer-One-Stop-Shop.html (S) |
| BE | financien.belgium.be/…/165-oss-registratie.pdf | Not seen | – |
| HR | porezna-uprava.gov.hr/hr/pdvoss/4693 | Not seen | – |
| CY | gov.cy/mof-tax/en/documents/paneyropaikes-platformes/monoapeythyntiki-thyrida-oss-ioss/ | Not seen | Tax Department "Registration/Cancellation in European Systems": https://www.gov.cy/mof-tax/en/documents/registration-cancellation-in-european-systems/ (S); OSS registration guide PDF on mof.gov.cy (S) |
| CZ | financnisprava.gov.cz/cs/…/one-stop-shop-oss | Not seen | – |
| DK | skat.dk/…/vat-one-stop-shop/register-your-business-for-vat-one-stop-shop | Seen (S): "VAT One Stop Shop" | also https://skat.dk/en-us/businesses/vat/vat-on-international-trade/vat-on-sales-to-private-individuals/sales-to-private-consumers-in-the-eu/vat-one-stop-shop (S) |
| EE | emta.ee/en/…/special-schemes-e-commerce-and-services | Seen (S): "Special schemes of e-commerce and services" | – |
| FI | vero.fi/en/…/arvonlisäveron-erityisjärjestelmät-onestopshop/ | Seen (S): "VAT special scheme (OneStopShop) - vero.fi" | – |
| FR | impots.gouv.fr/professionnel/je-minscris-au-service-du-guichet-unique-de-tva | Not seen | – |
| DE | bzst.de/DE/Unternehmen/Umsatzsteuer/One-Stop-Shop_EU/… | Not seen | Only the BZSt non-Union pages in English were seen (S): https://www.bzst.de/EN/Businesses/VAT/OSS_non_Union/OSS_non_Union_node.html |
| GR | aade.gr/en/oss | Seen (S): "One Stop Shop (OSS)" | FAQ v2.0, 24 Aug 2026: https://www.aade.gr/sites/default/files/2026-08/FAQs_one-stop-shop-hlektroniko-emporio-EN.pdf (S) |
| HU | oss.nav.gov.hu/ | Not seen | – |
| IE | revenue.ie/en/vat/vat-ecommerce/union-scheme/index.aspx | Seen (S): "Union scheme - One-Stop Shop" | – |
| IT | agenziaentrate.gov.it/portale/regime-opzionale-oss/regime-oss-ue | OPENED (O): "Chi può accedere al regime OSS UE - Agenzia delle Entrate" | – |
| LV | eds.vid.gov.lv/SAKREGv2/M1SSInfo | Not seen | – |
| LT | vmi.lt/evmi/e-prekyba-ir-pvm-nuo-2021-m.-liepos-1-d.?lang=lt | Not seen | – |
| LU | pfi.public.lu/fr/professionnel/tva/oss.html | Not seen | – |
| MT | cfr.gov.mt/en/eServices/Pages/OSS-Information.aspx | Not seen | – |
| NL | belastingdienst.nl/…/btw-melden-eenloketsysteem | Not seen | Belastingdienst English page for non-EU businesses (S): https://www.belastingdienst.nl/wps/wcm/connect/bldcontenten/belastingdienst/business/vat/vat_in_the_netherlands/how-to-declare-vat-for-e-commerce-and-services/how-to-declare-vat-for-e-commerce-and-services |
| PL | podatki.gov.pl/pozostale/tax-free-vat-refund-vap-oss-i-ioss/punkt-kompleksowej-obslugi-oss-i-ioss | Bot-check (Incapsula); not opened, not seen | – |
| PT | portaldasfinancas.gov.pt/oss/ | Not seen | – |
| SK | financnasprava.sk/sk/…/osob-uprava-uplatnenia-dph | Not seen | – |
| ES | sede.agenciatributaria.gob.es/Sede/iva/iva-comercio-electronico/cuestiones-generales.html | Variant seen (English version of the same page) | https://sede.agenciatributaria.gob.es/Sede/en_gb/iva/iva-comercio-electronico/cuestiones-generales.html (S) |
| SE | skatteverket.se/foretag/moms/…/ansokomattredovisadistansforsaljningionestopshoposs… | Variant seen (English page) | https://www.skatteverket.se/servicelankar/otherlanguages/englishengelska/businessesandemployers/startingandrunningaswedishbusiness/declaringtaxesbusinesses/vat/applytoreportdistancesalesthroughonestopshoposs.4.1997e70d1848dabbac92128.html (S) |

BG, RO and SI still have no portal address. None was looked for today.

## Counts
- Rule texts: 8 items.
  - CONFIRMED (some partly): 7. These are RETURN_Q (partly), threshold (partly), corrections (partly), records, scheme verdicts (partly), marketplace, and RATE_SRC.
  - NOT FOUND: 1 (EXCLUSION_NOTE).
- Portals: 24.
  - Opened: 1 (IT, type O).
  - Exact URL seen: 5 (DK, EE, FI, GR, IE; type S).
  - Variant seen: 3 (AT, ES, SE).
  - Not seen: 14 (BE, HR, CY, CZ, FR, DE, HU, LV, LT, LU, MT, NL, PT, SK).
  - Bot-checked: 1 (PL).
- Recommendation: keep "not yet checked" on the 14 unseen addresses and PL until the Commission OSS portal or the national hosts are reachable.
