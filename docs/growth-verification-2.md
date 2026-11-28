# Growth Leader verification 2 (28 November 2026)

Scope: independent re-check of docs/research-round-6.md, sections B (IMPLEMENTABLE), D (outdated or wrong content) and E (content blocks); resolution of the four contradictions raised in docs/growth-review-2.md.

Method and limits
- WebSearch only, with official-domain filters (eur-lex.europa.eu, taxation-customs.ec.europa.eu, vat-one-stop-shop.ec.europa.eu, ec.europa.eu, consilium.europa.eu, revenue.ie, vero.fi, boe.es, agenciatributaria.gob.es, bundesfinanzministerium.de, gesetze-im-internet.de, dekamer.be, internetconsultatie.nl, rijksoverheid.nl, financnasprava.sk, porezna.gov.hr, senat.gov.pl, gov.pl, podatki.gov.pl, impots.gouv.fr, economie.gouv.fr, agenziaentrate.gov.it, fatturapa.gov.it, parliament.bg, peppol.org). curl to www.parlamento.pt timed out (40 s); nothing else was attempted against blocked hosts.
- Every item below is type **S** (search-engine extract or summary of an official page) unless marked. **S-q** = the extract quotes the fact verbatim; **S-p** = the extract paraphrases the official page. Under the house rule only S-q clears a fact on its own; S-p clears only when two independent official extracts agree, and the item is marked Med. P = professional firm or professional body (second tier only). V = vendor or news (never sole proof). Nothing below rests on P or V alone, and nothing is from memory.
- Every check is dated **2026-11-28**. Use `checked: '2026-11-28'` for everything cleared here.
- Before shipping any quoted wording, spot-check it on the URL (none of these pages could be opened directly).

Counts
- Section B (38 items): 15 CLEARED (B1, B3, B8, B11, B12, B14, B19, B20, B25, B28, B29, B34, B35, B36, B38), 21 CLEARED WITH EDIT, 0 REJECTED, 2 NOT YET VERIFIABLE (B15, B37). Parts of several edited items are held back (section 2).
- Section D (17 items): 8 CLEARED, 7 CLEARED WITH EDIT, 1 REJECTED for now (D2), 1 no change (D17).
- Contradictions: 4 of 4 resolved (all CLEARED WITH EDIT).
- Glossary: 30 terms cleared, 5 proposed terms rejected.
- E1 Pillar 2 page: 8 of 10 blocks cleared (2 held). E2 "ViDA in 5 minutes": cleared with edits.

---

## 1. Cleared list (ready to paste, grouped by target file and object)

### 1.1 src/timeline.js

**Header comment (lines 3-4)**, replace with:
> Not included on purpose: the buyer's-consent change before 2030, the 2027 Commission platform report, central VIES dates, the Art 222 version that applies from 1 July 2028, and the BG, DK, EE and SI national points. Call-off stock dates and the 2030 Art 222 rule were cleared on 28 November 2026 (docs/growth-verification-2.md).

**entry-into-force** (B1, D7 CLEARED). Text:
> Member states can start introducing the measures. Transposition deadlines follow on 31 December 2026 (application from 1 January 2027), 30 June 2028 (from 1 July 2028), 30 June 2029 (from 1 July 2029) and 30 June 2030 (from 1 July 2030). Member states may apply the domestic e-invoicing measures (Article 1, points 2 and 3) from 14 April 2025 and must inform the Commission.

Source: https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng (Art 6). S-q: "Member States may apply the laws, regulations and administrative provisions regarding Article 1, points 2 and 3 from 14 April 2025. They shall immediately inform the Commission thereof."; "by 30 June 2029 ... Article 4. They shall apply those measures from 1 July 2029." Official, high.

**ms-option-domestic** (B2 CLEARED WITH EDIT). Text:
> Member states may require businesses established in their territory to issue e-invoices for domestic supplies (other than intra-EU supplies under Article 262), without an EU derogation. A member state that does so may also provide that the buyer's acceptance is not needed for those e-invoices. Both are options, not automatic.

Legal: "Directive 2006/112/EC, Art 218 (new paragraph) and Art 232 (new paragraph), inserted by Directive (EU) 2025/516, Art 1 points 2 and 3; applicable from 14 April 2025 (Art 6(1))". Source: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516. S-q for Art 218 ("other than those referred to in Article 262"); S-p for the Art 232 acceptance option. Official, Med-high.

**invoice-rules-2030** (B11, B12, D8, contradiction 1 CLEARED WITH EDIT). Text:
> From 1 July 2030, invoices for intra-EU supplies of goods (Article 138) and for supplies where the customer pays the VAT (Articles 194 to 197) must be issued no later than 10 days after the chargeable event; for payments on account, 10 days after the payment is received. Summary invoices for these supplies are due no later than 10 days after the end of the calendar month. A different version of Article 222 applies from 1 July 2028; which text that is has not yet been checked.

Legal: "Directive 2006/112/EC, Arts 222 and 223, as replaced by Directive (EU) 2025/516". Sources: EUR-Lex consolidated table https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250414 (S-q: "article 222 paragraph 1; Date of effect: 01/07/2030"; "article 222 unnumbered paragraph 1 | 01/07/2028"); recital (10) of Dir 2025/516 (S-q: "the deadline for the issuance of an invoice for cross-border transactions should be set at 10 days after the chargeable event"); Art 223 (S-q: "summary invoices shall be issued no later than 10 days following the end of the calendar month"); Finnish Tax Administration https://www.vero.fi/en/About-us/newsroom/changes-in-taxation/vida-is-a-legislative-package-for-modernising-value-added-taxation/ (S-q: "within 10 days of the sales transaction or the receipt of an advance payment"; "as of 1 July 2030"). Official, high.

**dr-start** (B13 CLEARED WITH EDIT). Text:
> From 1 July 2030 e-invoicing and transaction-by-transaction digital reporting apply to intra-EU B2B supplies. The supplier transmits the data when the invoice is issued (or should have been issued); the customer, where the member state requires it, within 5 days of receiving the invoice. Recapitulative statements (EC Sales Lists) end.

Sources: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 (Art 263, S-q both deadlines); vero.fi (S-q: "The use of VAT Recapitulative Statements will end."; "Member States can opt not to include purchase invoices"). Official, high. Not cleared: the Art 138(1a) wording.

**alignment-2035** (B14 CLEARED). Text:
> Member states with domestic e-invoicing or reporting systems must align them with the EU rules by 1 January 2035. The Commission must present an interim evaluation report to the Council by 31 March 2033 (Article 271c).

Source: OJ L 2025/516 (S-q: "by 1 January 2035, in so far as domestic electronic invoicing and reporting are concerned"; "By 31 March 2033, the Commission shall, on the basis of the information provided by Member States, present to the Council an interim evaluation report"). Official, high.

**New node `einvoice-definition-2030`** (B3, B4): lane p1, date 2030-07-01, status upcoming. Title "E-invoice redefined as structured data". Text:
> From 1 July 2030 an "electronic invoice" is one whose data, at least the data to be reported, is issued, transmitted and received in a structured electronic format that allows automated processing. A PDF alone no longer qualifies. Issuing an e-invoice that complies with EN 16931 to a business no longer needs the buyer's acceptance.

Legal: "Directive 2006/112/EC, Art 217 and Art 232, as amended by Directive (EU) 2025/516, Art 5". Sources: OJ L 2025/516 and consolidated table (S-q: Art 217 definition; "article 217 ... 01/07/2030"; "article 232; Date of effect: 01/07/2030"). Art 232 wording is S-p (EUR-Lex French page); ship the paraphrase above, not a quote. Official, high (217), Med (232 wording).

**platform-rule-2028** (B17, B18 CLEARED WITH EDIT). Text:
> From 1 July 2028 a platform that facilitates short-term accommodation rental or passenger transport by road is treated as the supplier for VAT, unless the provider gives the platform its VAT identification number and declares that it will account for the VAT itself. Member states may delay the rule until 1 January 2030 and may exclude providers under the small-enterprise scheme. Short-term accommodation (uninterrupted, to the same person, up to 30 nights) is treated like the hotel sector, subject to national criteria notified to the VAT Committee before 1 July 2028.

Sources: OJ L 2025/516 (Art 28a, S-q: "unless the person providing those services has provided to the taxable person facilitating the supply their identification number for VAT purposes"; the declaration condition is S-p); recital (S-q: "uninterrupted, provided to the same person and for a maximum of 30 nights"); Commission ViDA page https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en (S-p: delay until 1 January 2030); Revenue https://www.revenue.ie/en/vat/vida-vat-modernisation/digital-age-vida.aspx (S-q: "exclude small businesses eligible for the special scheme for small enterprises (SME scheme)"). Official, high (scope and dates), Med (declaration condition: spot-check before shipping).

**clarifications-2027** (B22 CLEARED WITH EDIT). Text:
> From 1 January 2027 minor clarifications to the OSS and IOSS rules apply. Supplies of gas, electricity, heating and cooling to consumers are treated as intra-EU distance sales for the Union OSS until 30 June 2028, and the OSS can be used for B2C supplies in the e-charging sector.

Sources: OSS Guide (July 2026) https://vat-one-stop-shop.ec.europa.eu/document/download/55f4ec9d-83e6-4942-9e8d-11d44c243087_en?filename=OSS+Guidelines_revised_1Jan2027_0.pdf (S-q energy treatment); Commission ViDA page (S-q: "from 1 January 2027, the OSS will be further extended to allow the inclusion of B2C supplies in the e-charging sector"). Official, high. Not cleared: the OSS IT release dates.

**svr-2028** (B23 CLEARED WITH EDIT). Text:
> From 1 July 2028 the OSS schemes are extended and the reverse charge becomes mandatory for supplies by non-identified suppliers. A new OSS scheme for transfers of own goods between member states starts (Commission Implementing Regulation (EU) 2026/1869, adopted 27 July 2026).

Sources: Commission ViDA page (S-q: "Extension of the OSS schemes and the mandatory reverse charge for non-identified suppliers"); https://vat-one-stop-shop.ec.europa.eu/commission-implementing-regulation-eu-20261869-2026-07-28_en (S-q: adopted 27 July 2026, amends Impl Reg (EU) 2020/194, "introduces the new transfer of own goods scheme"; registration-data changes from 1 January 2027, main changes from 1 July 2028); Revenue (S-q: "report this through a new special OSS module"). Official, high. Not cleared: the Vero scope list.

**New nodes, lane p3** (B24, contradiction 2 CLEARED WITH EDIT, Med):
- `calloff-new-end` 2028-06-30, upcoming, "Last date to start call-off stock": "Call-off stock arrangements can cover only goods dispatched on or before 30 June 2028."
- `calloff-end` 2029-06-30, upcoming, "Call-off stock rule ends": "The call-off stock rule (Article 17a) ceases to apply on 30 June 2029."
Source: https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng (S-p, two extracts agree; the verbatim "shall cease to apply on 30 June 2029" was seen only on a mirror citing EUR-Lex). conf "medium".

**New node `ioss-supplier-liable-2028`**, lane p3, 2028-07-01, upcoming (B25 CLEARED). Title "Sellers and platforms liable for import VAT". Text:
> For distance sales of imported goods that qualify for the special scheme, the supplier or the deemed-supplier platform, not the customer, becomes liable for import VAT. A non-EU supplier that does not use the IOSS must appoint a tax representative unless a mutual assistance agreement applies.

Legal: "Council Directive (EU) 2025/1539 of 18 July 2025 (Art 201 of Directive 2006/112/EC as amended); application from 1 July 2028". Sources: https://eur-lex.europa.eu/eli/dir/2025/1539/oj/eng ; https://www.consilium.europa.eu/en/press/press-releases/2025/07/18/vat-council-formally-adopts-new-rules-simplifying-tax-collection-for-imports/ (S-q: "suppliers will always be liable for VAT paid on imports, rather than the EU consumer"). Official, high.

**ioss-150-proposal** (B26 CLEARED WITH EDIT, D12 CLEARED): move to lane **p3**. Text:
> On 9 November 2026 the Council agreed to remove the €150 limit, so the IOSS and the deemed-supplier rules would cover all distance sales of imported goods; excise goods stay excluded. It would apply from 1 July 2028, when the EU Customs Data Hub is operational, with a Commission review by 1 December 2030. The European Parliament will be consulted again before formal adoption. Not yet law.

Sources: https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en (S-q: "Products subject to excise duty remain excluded"); Council press release 9 Nov 2026. Official, high.

**New node `handling-fee-2026`**, lane all, 2026-11-01, in-force (B27 CLEARED WITH EDIT). Title "€2 customs handling fee on e-commerce imports". Text:
> A Union handling fee of €2 per item applies from 1 November 2026 to goods sold in distance sales and released for free circulation in the EU. This is a customs charge, not VAT.

Legal: "Commission Delegated Regulation (EU) 2026/2152, Arts 1 and 2 (supplementing Art 20(2) of Regulation (EU) 2026/2108)". Source: https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng (S-q: "sets the fee ... at EUR 2 per item"; "shall apply from 1 November 2026"). Official, high. Not cleared: the counting unit beyond the English text (the Spanish version says "por categoría de artículo"; keep C9 open), the 6% fines, platforms as importers.

**New node `rc-qrm-expiry`**, lane all, 2026-12-31, status **upcoming** (B9, B10 CLEARED WITH EDIT). Title "Optional reverse charge and QRM due to expire". Text:
> The optional domestic reverse charge (Article 199a) and the Quick Reaction Mechanism (Article 199b) apply until 31 December 2026. The Commission has announced an extension; it has not been adopted.

Sources: https://eur-lex.europa.eu/eli/dir/2022/890/oj (S-q: "until 31 December 2026" for both); Council document ST 14648/26 of 19 Oct 2026 https://data.consilium.europa.eu/doc/document/ST-14648-2026-INIT/en/pdf (S-p: articles set to expire 31 Dec 2026; Commission intends to extend). Not cleared: COM(2026) 515 number and the 30 June 2030 end date (only a professional body, news and an unofficial mirror seen).

**New node `vies-...`: not cleared** (B15, see section 2).

**fr-2026 source** (B38 CLEARED): `{ label: 'Ministère de l'Économie: tout savoir sur la facturation électronique', url: 'https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises', type: 'O', conf: 'high' }`.
**hr-2026 source** (B35 CLEARED): `{ label: 'Porezna uprava: eRačun', url: 'https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun', type: 'O', conf: 'high' }`.

### 1.2 src/legal.js

**eu-vat-dir topics** (all checked '2026-11-28', type O via S):
- `content` (contradiction 4, B6 CLEARED WITH EDIT): `art: 'Art. 226 (only the listed details are required for VAT purposes on invoices issued under Arts 220 and 221; point 7a amended from 1 January 2027 and point 4 from 1 July 2028 by Directive (EU) 2025/516)'`, url `https://eur-lex.europa.eu/eli/dir/2006/112/2025-04-14/eng`.
- `simplified` (B7 CLEARED WITH EDIT): `art: 'Art. 220a (simplified invoice allowed up to EUR 100 or the national-currency equivalent) and Art. 226b (minimum content)'`.
- `retention` (B8 CLEARED): `art: 'Arts. 244 to 247 (every taxable person stores copies of invoices; each member state sets the storage period, Art. 247(1))'`.
- `einvoice` (B2, B3, B4, B5 CLEARED WITH EDIT): `art: 'Art. 217 (definition), Art. 218 and Art. 232 (acceptance; Art. 233 authenticity, integrity, legibility). Domestic mandate option from 14 April 2025; structured-data definition and no acceptance needed for EN 16931 e-invoices from 1 July 2030'`.
- `reverse` (B9 CLEARED WITH EDIT): `art: 'Art. 196 (customer pays VAT on Art. 44 services from a non-established supplier); Arts. 199a and 199b (optional reverse charge and QRM, until 31 December 2026)'`, url `https://eur-lex.europa.eu/eli/dir/2006/112/2022-07-01`. Not cleared: Art 199 list, Marcu, Art 194 article wording.
- `deadline` (B11 CLEARED): `art: 'Art. 222 (from 1 July 2030: no later than 10 days after the chargeable event for Art. 138 supplies and Arts. 194 to 197 supplies; the 1 July 2028 version not yet checked)'`.
- `summary` (B12 CLEARED): `art: 'Art. 223 (summary invoices for supplies chargeable in the same calendar month; for Art. 222 supplies, issued no later than 10 days after the end of that month, as replaced by Directive (EU) 2025/516)'`.
- `reporting` (B13, B14 CLEARED): `art: 'Arts. 262 to 264 (intra-EU transaction reporting from 1 July 2030: issuer at issue, recipient within 5 days); Arts. 271a and 271b (domestic reporting option); alignment by 1 January 2035; interim report by 31 March 2033 (Art. 271c)'`.
- `platforms` (B17 CLEARED WITH EDIT): keep Art. 28a; add note "from 1 July 2028; member states may delay to 1 January 2030 and may exclude small-enterprise-scheme providers".

**eu-vida-dir**: `main.note` add "Art 6: application dates 14 April 2025 (option), 1 January 2027, 1 July 2028, 1 July 2029, 1 July 2030" (B1 CLEARED). `topics.einvoice` (D9 CLEARED): `art: 'Art. 1, points 2 and 3 (domestic mandate option, from 14 April 2025, Art. 6(1)); Art. 5 (from 1 July 2030)'`.

**eu-vida-impl** `topics.platforms` (B19 CLEARED): `art: 'Art. 9 (not applicable to payment-only, listing-only or redirect-only services, or to cost-sharing for road passenger transport); Art. 9c (VAT number given once)'`. Spot-check the Art 9c number before shipping.

**eu-en16931** `main.note` (B16, D10 CLEARED WITH EDIT): "CEN approved EN 16931-1:2026 on 30 March 2026 and the Commission reports it was published in May 2026; the 2017 edition is withdrawn but remains compliant during the migration period. Decision (EU) 2017/1870 still references the 2017 edition until the Commission publishes the new reference." Sources: https://ec.europa.eu/newsroom/digital/items/930407/en (S-q: "the new CEN reference is EN 16931-1:2026"); https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108661/European+Standard+and+Specifications. Not cleared: artefact release 1.3.17.

**EU_FURTHER** add (titles only, checked): "Council Directive (EU) 2025/1539 (import VAT liability, from 1 July 2028)"; "Commission Implementing Regulation (EU) 2026/1869 (transfer of own goods scheme)"; "Commission Delegated Regulation (EU) 2026/2152 (EUR 2 handling fee)"; "Directive (EU) 2022/890 (Arts 199a and 199b to 31 December 2026)".

**de** `topics.deadline` (contradiction 3 CLEARED WITH EDIT): `art: '§ 14(2) UStG (invoice within six months of the supply to a business); § 14a(1) and (3) UStG (by the 15th day of the following month for § 3a(2) services in another member state and intra-EU supplies)'`, url `https://www.gesetze-im-internet.de/ustg_1980/__14.html`.

**sk** `topics.einvoice` url (B34 CLEARED): `https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf`.

### 1.3 src/engine.js line 75 (contradiction 1 CLEARED WITH EDIT)
> 'From 1 July 2030 the invoice must be a structured EN 16931 e-invoice, issued no later than 10 days after the chargeable event, and its data reported digitally.'

### 1.4 src/countries.js VIDA_TIMELINE
- [0] (D14 CLEARED): "ViDA in force. Member states may mandate domestic e-invoicing for established taxpayers without an EU derogation, and may also waive the buyer's acceptance for those e-invoices."
- [1] (B22): "ViDA clarifications to the OSS and IOSS rules take effect; energy supplies to consumers come under the Union OSS until 30 June 2028."
- [3] (contradiction 1 CLEARED WITH EDIT): "Structured e-invoice (EN 16931) becomes mandatory for intra-EU B2B supplies, issued no later than 10 days after the chargeable event, with digital reporting of the invoice data; recapitulative statements end."

### 1.5 src/oss.js UPCOMING (D11, contradiction 2)
- Replace the call-off item (line 51): `{ date: '30 June 2028 and 30 June 2029', status: 'Upcoming', text: 'Call-off stock: only goods dispatched on or before 30 June 2028 can be covered by a call-off stock arrangement, and the call-off stock rule ceases to apply on 30 June 2029.', source: 'Directive (EU) 2025/516' }`
- Add `{ date: 'Since 1 November 2026', status: 'In force', text: 'A Union handling fee of €2 per item applies to goods sold in distance sales and released for free circulation. This is a customs charge, not VAT.', source: 'Commission Delegated Regulation (EU) 2026/2152' }`
- Replace the 1 January 2027 text: "ViDA clarifications to the OSS and IOSS rules take effect. Supplies of gas, electricity, heating and cooling to consumers are treated as intra-EU distance sales for the Union OSS until 30 June 2028. The Commission has revised its OSS Guide for that date."
- Add `{ date: '1 July 2028', status: 'Upcoming', text: 'For distance sales of imported goods under the special scheme, the supplier or the deemed-supplier platform, not the customer, is liable for import VAT.', source: 'Council Directive (EU) 2025/1539' }`
- 1 July 2028 SVR item: replace "passenger transport platforms" with "passenger transport by road platforms"; add "the reverse charge becomes mandatory for supplies by non-identified suppliers, and a new OSS scheme covers transfers of own goods".
- Proposed €150 item: add "Goods subject to excise duty stay excluded."
- Optional OSS intro figure (B28 CLEARED): "Since July 2021 member states have collected more than €125 billion in VAT through the OSS and IOSS; more than 193,000 businesses were registered by the end of 2025." Source https://taxation-customs.ec.europa.eu/news/eu-vat-rules-e-commerce-five-years-more-eur125-billion-vat-revenue-2026-09-03_en (S-q).

### 1.6 Country profiles
- **es.js** (B29, D1 CLEARED): b2c.details[1]: "Invoicing software must meet the VERI*FACTU requirements before 6 October 2028 (Real Decreto-ley 43/2026, BOE 25 November 2026, in force 26 November 2026), aligned with the last B2B e-invoicing phase." Remove the "not yet law" wording, the "1 Jan 2027" and "1 Jul 2027" timeline entries and the Legal Today source; timeline `{ date: '6 Oct 2028', text: 'Invoicing software must be adapted to VERI*FACTU.' }`; changes `{ date: '2026-11-25', summary: 'Real Decreto-ley 43/2026 moves the VERI*FACTU software deadline to 6 October 2028.', type: 'O' }`; sources add https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701 and https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html. **checklists.js** es-4 and es-5: one item, deadline 2028-10-06, text "Adapt invoicing software to VERI*FACTU", source "Real Decreto-ley 43/2026".
- **others.js BE** (B30, D3 CLEARED WITH EDIT): b2b.details[4]: "A bill filed in the Chamber on 27 October 2026 (DOC 56 1846/001) would introduce mandatory e-reporting, planned from 1 January 2028, and abolish the annual client listing. A committee report followed on 20 November 2026. It is a bill, not law." changes `{ date: '2026-10-27', summary: 'E-reporting bill filed in the Chamber (DOC 56 1846/001).', type: 'O' }`. Source https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf.
- **nl.js** (B31, D4 CLEARED WITH EDIT): b2b.details[1]: "An internet consultation on the draft bill runs from 18 November to 16 December 2026: e-invoicing from 1 July 2030 (also for domestic transactions, issued within 10 days of the taxable event) and domestic digital reporting from 1 July 2031. The cabinet aims to send the bill to the House before summer 2027." Timeline: replace "Autumn 2026 ... (planned)" with `{ date: '18 Nov to 16 Dec 2026', text: 'Internet consultation on the draft bill.' }`; changes 2026-11-18 type O; source https://www.internetconsultatie.nl/efactuur/b1. Not cleared: the KOR exemption detail.
- **de.js** (B32, D15 CLEARED WITH EDIT): sources replace the two vendor blogs with https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf (BMF letter of 15 October 2026) and https://www.gesetze-im-internet.de/ustg_1980/__14.html. Optional b2b.details line: "Issuing another kind of invoice where an e-invoice was required is not an administrative offence under § 26a UStG (BMF letter of 15 October 2026)." Do not call it the "third" letter. rules Deadline `law` (contradiction 3): "Sections 14(2) and 14a(1) and (3) UStG".
- **others.js IE** (B33 CLEARED WITH EDIT): b2b.details: "Phase One on 1 November 2028 covers about 2,400 VAT-registered businesses managed by Revenue's Large Corporates Division on 1 January 2027 and established, or with a fixed establishment, in Ireland. From that date all businesses must be able to receive e-invoices and Peppol is the default network. Phase Two starts on 1 November 2029 and Phase Three on 1 July 2030. Revenue intends to become the Peppol Authority from 1 January 2027." Sources: https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf ; https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx (replace vatcalc).
- **others.js SK** (B34 CLEARED): b2b.details[2] status: "The amendment to the VAT Act is still in parliament (Financial Directorate FAQ, 20 November 2026)."
- **others.js HR** (B35 CLEARED): source above; detail "From 1 January 2027 businesses outside the VAT system must also issue and fiscalise eRačun; the Tax Administration offers the free MIKROeRAČUN app."
- **others.js PL** (B36 CLEARED): changes source for 2026-11-06 = https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf. Detail wording (no status change): "The law passed by the Sejm on 6 November 2026 (Senate print 922) would apply the art. 106ni penalties from 1 January 2028; it enters into force on 31 December 2026 once enacted."
- **others.js BG** (D5 CLEARED WITH EDIT): b2b.details[0]: "A government bill that passed first reading in November 2026 would introduce mandatory e-invoicing and real-time reporting for domestic supplies from 2028 (exact date not yet checked). It is not yet law." Source https://www.parliament.bg/bg/news/ID/6670. Timeline: replace "1 Jan 2028 (draft)" with "2028 (bill)".
- **others.js EE** (D6 CLEARED WITH EDIT): b2b.headline: "No B2B e-invoicing mandate yet. The government has announced plans for a general mandate; no law has been checked."
- **others.js FR** (B38): no text change.

### 1.7 public/index.html view-platform
- D13 CLEARED: "passenger transport platforms" becomes "passenger transport by road platforms". Replace the placeholder with section 5.

---

## 2. Rejected or not yet verifiable

| Item | Verdict | Reason |
|---|---|---|
| B15 central VIES starts operating 1 Jul 2030 | NOT YET VERIFIABLE | The COM(2025) 685 statement was seen only as a paraphrased search summary; no verbatim official extract. Secondary sources say legacy VIES runs to 2032. Keep the timeline exclusion. |
| B37 PT final global vote "Aprovado" | NOT INDEPENDENTLY VERIFIED | parlamento.pt timed out; official search results show only that the vote was scheduled for 24 Nov 2026. The current app entry rests on Research's own read (type O). No change requested; re-check after publication in the Diário da República. |
| D2 PL Senate adoption on 26 Nov 2026 | REJECTED for now | News only (C14). Keep "The Senate and the President must still act." |
| B6 points 11a, 16, 17 and their dates | Not cleared | The 11a date and points 16-17 were not seen in any official extract. |
| B7 Art 238 (EUR 100 to 400) and the Art 220(1) exclusion | Not cleared | The amount band was seen in the 2010 amending act, but the article number and the exclusion wording were not seen. |
| B9 Art 199 list, Marcu, Art 194 wording | Not cleared | Not seen; only the Commission's one-line description of the 2028 mandatory reverse charge is cleared. |
| B10 COM(2026) 515 number and 30 June 2030 | Not cleared | Seen only on a professional body's site, news sites and an unofficial EUR-Lex mirror. |
| B13 Art 138(1a) wording | Not cleared | Not seen. |
| B16 artefacts 1.3.17 and code lists 18.0 | Not cleared | Not seen. |
| B21 T-394/25 | Not cleared | Only T-393/25 seen (order of 21 Jan 2026, ECLI:EU:T:2026:45, inadmissible). |
| B22 OSS IT releases | Not cleared | Not seen. |
| B23 Vero scope list (installation, local sales) | Not cleared | Not seen. |
| B26 ST 15586/26 minutes | Not cleared | Not seen. |
| B27 Reg 2026/2108 details (EU customs authority, platforms as importers, 6% fines, adoption dates) | Not cleared | Not seen; the fee's counting unit differs between language versions. |
| B31 KOR exemption | Not cleared | Not seen. |
| B32 "third" letter; FAQ of 29 Oct 2026; gross-price rule | Not cleared | Not seen in an official extract (the gross-price point was seen only in an undated summary). |
| B30 extension from 1 Jul 2030 | Not cleared | Ambiguous in the extract. |
| Art 222 version from 1 Jul 2028 (C1) | Still open | The table date is seen, but no extract quotes which text applies. |
| Art 226 point numbers other than 4, 7a and 11a | Not checked | See contradiction 4. |

---

## 3. Contradictions resolved

**(1) The 10-day issuing rule from 1 July 2030** (src/engine.js line 75; src/countries.js VIDA_TIMELINE[3]; timeline node invoice-rules-2030). CLEARED WITH EDIT.
- Evidence:
  - The EUR-Lex consolidated table dates "article 222 paragraph 1" to 01/07/2030 and "article 222 unnumbered paragraph 1" to 01/07/2028.
  - Recital (10) sets "10 days after the chargeable event" for cross-border invoices.
  - The Finnish Tax Administration ties the 10-day rule to 1 July 2030.
- Wording: engine.js "From 1 July 2030 the invoice must be a structured EN 16931 e-invoice, issued no later than 10 days after the chargeable event, and its data reported digitally."; countries.js and the timeline as in section 1.
- What changes: the 2030 rule is now cleared. The 2028 version stays unmapped and is labelled "not yet checked".

**(2) Call-off stock** (src/oss.js line 51). CLEARED WITH EDIT (Med).
- Evidence: EUR-Lex extracts of Dir 2025/516 agree on both dates. Goods dispatched "on or before 30 June 2028"; Article 17a ceases to apply on 30 June 2029.
- Wording: the oss.js item in 1.5.
- What changes: add the two p3 timeline nodes and remove "call-off stock dates" from the exclusion comment.

**(3) German invoice deadline** (src/de.js line 77 versus the library's unchecked DE deadline row). CLEARED WITH EDIT.
- Evidence: § 14(2) UStG sets the six-month duty for supplies to businesses (gesetze-im-internet.de/ustg_1980/__14.html, S). The 15th-day rule for intra-EU supplies and § 3a(2) services sits in § 14a(1) and (3) UStG (gesetze-im-internet.de/ustg_1980/__14a.html, S), not in § 14(2).
- Wording:
  - de.js `law: 'Sections 14(2) and 14a(1) and (3) UStG'`.
  - The library de deadline row becomes checked (text in 1.2).

**(4) Art. 226 on every requirement.** CLEARED WITH EDIT.
- Evidence: several EUR-Lex consolidations quote "only the following details are required for VAT purposes on invoices issued pursuant to Articles 220 and 221". The EUR-Lex amendment table dates point 7a to 01/01/2027 and point 4 to 01/07/2028; point 4 is the customer's VAT identification number.
- The eu-vat-dir `content` topic can be checked now with the wording in 1.2.
- The point numbers the guide shows for each requirement (for example "Art. 226(2)" for the sequential number) were not seen point by point in any official extract. Only point 4 (customer VAT ID), point 7a (cash accounting) and point 11a (reverse charge mention, wording only) were seen.
- Until the point list is checked, the requirement basis line should read "Art. 226 VAT Directive" without the point number, or carry "point not yet checked". Points 4, 7a and 11a may keep their numbers.

---

## 4. Glossary (cleared terms only)

All checked 2026-11-28. Type O = official page, seen via search extract (S).

| Term | Definition (one sentence) | Source | Type |
|---|---|---|---|
| Electronic invoice (from 1 July 2030) | An invoice whose data, at least the data to be reported, is issued, transmitted and received in a structured format that software can process automatically, so a PDF alone does not qualify. | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202500516 (Art 217) | O |
| EN 16931 | The European standard for e-invoices: a common data model of invoice terms, whose current edition is EN 16931-1:2026. | https://ec.europa.eu/newsroom/digital/items/930407/en | O |
| Business term (BT) code | The fixed identifier EN 16931 gives each invoice data item, for example BT-27 for the seller's name. | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108926/Compliance+with+eInvoicing+standard | O |
| UBL and CII | The two XML syntaxes in which an EN 16931 invoice is usually written: OASIS Universal Business Language and UN/CEFACT Cross Industry Invoice. | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiches_reforme/fiche-1_f.pdf ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX%3A32017D1870 | O |
| Acceptance (of an e-invoice) | The buyer's agreement to receive invoices electronically, which EU law requires today but no longer requires from 1 July 2030 for EN 16931 e-invoices to businesses. | https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250414 (Art 232) | O |
| Digital reporting (DRR) | Sending the data of each intra-EU B2B invoice to the tax authority when it is issued (and, for the buyer, within 5 days of receipt), from 1 July 2030. | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 (Art 263) | O |
| Recapitulative statement (EC Sales List) | Today's periodic list of intra-EU supplies sent to the tax authority, which ends when digital reporting starts on 1 July 2030. | https://www.vero.fi/en/About-us/newsroom/changes-in-taxation/vida-is-a-legislative-package-for-modernising-value-added-taxation/ | O |
| Summary invoice | One invoice covering several supplies whose VAT becomes chargeable in the same calendar month. | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 (Art 223) | O |
| Simplified invoice | A shorter invoice with minimum content (date, supplier, goods or services, VAT amount) that member states must allow up to EUR 100. | https://eur-lex.europa.eu/eli/dir/2006/112/2025-03-20/eng (Arts 220a, 226b) | O |
| Reverse charge | The customer, not the supplier, pays the VAT, for example on B2B services bought from a supplier established in another country. | https://eur-lex.europa.eu/eli/dir/2006/112/2022-07-01 (Art 196) | O |
| Quick Reaction Mechanism (QRM) | The special reverse-charge measure in Article 199b of the VAT Directive, which applies until 31 December 2026. | https://eur-lex.europa.eu/eli/dir/2022/890/oj | O |
| Deemed supplier (platform) | A platform treated for VAT as if it had received and supplied the service it facilitates, so it charges the VAT instead of the provider. | https://www.revenue.ie/en/vat/vida-vat-modernisation/digital-age-vida.aspx ; Art 28a | O |
| Facilitating platform | An electronic interface such as a marketplace, platform or portal through which short-term accommodation or road passenger transport is supplied; payment-only, listing-only and redirect-only services are excluded. | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202500518 | O |
| Short-term accommodation | Accommodation let without interruption to the same person for up to 30 nights, treated like the hotel sector from 1 July 2028, subject to national criteria. | https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng (recital, Art 135(2)) | O |
| One Stop Shop (OSS) | A scheme that lets a business declare and pay VAT on cross-border B2C sales in the EU through one registration in one member state. | https://taxation-customs.ec.europa.eu/news/eu-vat-rules-e-commerce-five-years-more-eur125-billion-vat-revenue-2026-09-03_en | O |
| Import One Stop Shop (IOSS) | The same one-registration scheme for distance sales of low-value goods imported into the EU, currently up to EUR 150 per consignment. | same as OSS | O |
| Member state of identification | The member state where a business registers for an OSS scheme and declares and pays the VAT due in other member states. | https://vat-one-stop-shop.ec.europa.eu/document/download/55f4ec9d-83e6-4942-9e8d-11d44c243087_en?filename=OSS+Guidelines_revised_1Jan2027_0.pdf | O |
| Member state of consumption | The member state where the supply takes place and the VAT is due. | same as above | O |
| Single VAT registration (SVR) | ViDA's third pillar, which extends the OSS and adds a mandatory reverse charge so fewer businesses need to register in other member states, from 1 July 2028. | https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en | O |
| Transfer of own goods scheme | A new OSS scheme from July 2028 for reporting movements of a business's own goods between member states without registering in each one. | https://www.revenue.ie/en/vat/vida-vat-modernisation/digital-age-vida.aspx ; https://vat-one-stop-shop.ec.europa.eu/commission-implementing-regulation-eu-20261869-2026-07-28_en | O |
| Handling fee (customs) | A EUR 2 per item EU customs charge on goods sold in distance sales, from 1 November 2026; it is not VAT. | https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng | O |
| B2G e-invoicing | Invoicing public bodies, which under EU law must be able to receive and process e-invoices that comply with EN 16931. | https://eur-lex.europa.eu/eli/dir/2014/55/oj/eng | O |
| Peppol | An open network for exchanging e-invoices in which a business connects once, through a certified access point, to reach all other participants. | https://peppol.org/wp-content/uploads/2024/06/eInvoicing-Discovering-Peppol-May-2024.pdf | O (network operator) |
| XRechnung | Germany's national usage specification of EN 16931 (a CIUS), a purely structured format. | https://www.e-rechnung-bund.de/faq-e-rechnung/faq-xrechnung/ | O |
| ZUGFeRD / Factur-X | A hybrid invoice of a PDF with embedded structured XML data, in which the structured data prevails if the two differ. | https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf ; impots.gouv.fr fiche 1-f | O |
| KSeF | Poland's National e-Invoicing System, through which structured invoices are issued and shared; an invoice counts as issued on the day it is sent to KSeF. | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/faktura-ustrukturyzowana-i-struktura-logiczna-fa/ | O |
| FA(3) | The XML logical structure that all Polish structured invoices in KSeF must follow since 1 February 2026. | same as KSeF | O |
| SdI (Sistema di Interscambio) | Italy's e-invoicing hub, run by the Revenue Agency, which checks FatturaPA XML invoices and delivers them to the customer; an invoice not sent through it counts as not issued. | https://www.fatturapa.gov.it/it/sistemainterscambio/cose-il-sdi/ | O |
| Plateforme agréée | In France, a platform registered by the tax administration that issues, transmits and receives e-invoices and sends e-reporting data. | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiches_reforme/fiche-1_f.pdf | O |
| VERI*FACTU | Spain's requirements for invoicing software, which must be met before 6 October 2028. | https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html | O |

Rejected terms:
- Call-off stock: no sourced definition seen, only the end dates.
- Central VIES: see B15.
- Chargeable event: no official definition extract seen.
- Facilitate: the definition article was not seen; replaced by "Facilitating platform" above.
- E-reporting (Belgium): a bill, so define it only after enactment.

Research's IOSS line ("today up to EUR 150") is kept, with its source changed to the Commission.

---

## 5. Pillar 2 page content (cleared text only)

Use this in public/index.html view-platform. Sources for every block: Dir (EU) 2025/516 and Impl Reg (EU) 2025/518 on EUR-Lex, the Commission ViDA page, and Revenue (Ireland). Each fact was checked on 28 November 2026.

1. **What changes and when.** From 1 July 2028, a platform that facilitates short-term accommodation rental or passenger transport by road is treated as the supplier of that service for VAT (Article 28a of the VAT Directive). Each member state may delay the rule until 1 January 2030.
2. **Which services.**
   - Short-term accommodation rental: letting without interruption to the same person for up to 30 nights. From 1 July 2028 it is treated like the hotel sector, under criteria each member state sets and notifies to the VAT Committee before that date.
   - Passenger transport by road only.
3. **Who is a facilitating platform.** An electronic interface, such as a marketplace, platform or portal, through which these services are supplied. The rule does not apply to a business that only processes payments, only lists or advertises the services, or only redirects customers to another interface. It also does not apply to a service that lets passengers share the cost of a road journey (Impl Reg 2025/518).
4. **When the platform is not the supplier.**
   - The provider gives the platform its VAT identification number and declares that it will account for the VAT itself. The VAT number is given once unless the provider's activity changes.
   - Member states may also exclude providers that use the small-enterprise scheme.
5. **Member state choices.** Table with columns "Delay to 2030?" and "Small-enterprise exclusion?". Every cell reads "Not yet announced" except Ireland: "Considering its position (Revenue)". Revenue also notes that passenger transport is exempt from VAT in Ireland.
6. **Held, not cleared:** who issues the invoice to the guest, and the platform's record-keeping duties (C10).
7. **Related rules.**
   - From 1 July 2028 the supplier or the deemed-supplier platform is liable for import VAT on distance sales of imported goods (Directive (EU) 2025/1539).
   - Proposed, not law: removing the EUR 150 IOSS limit (Council general approach, 9 November 2026).
8. **Status of the rules.** On 21 January 2026 the EU General Court dismissed as inadmissible an action by an Italian association of holiday-rental owners against the short-term accommodation provisions (Case T-393/25).
9. **Quick check.** Questions only, no verdict:
   - Does your platform facilitate the supply?
   - Is it accommodation of 30 nights or less to the same person, or passenger transport by road?
   - Has the provider given its VAT number and declaration?
   - Is the provider in the small-enterprise scheme, and has the member state excluded such providers?
   - Has the member state delayed the rule?
10. **Held, not cleared:** the Art 14a goods-platform cross-reference (not re-checked).

### "ViDA in 5 minutes" (E2): CLEARED WITH EDIT
Use the outline with these changes:
- Pillar 1: drop the central VIES line (B15). Say "EN 16931-1:2026 approved and published in 2026".
- Keep the reporting deadlines: issuer at issue, buyer within 5 days.
- Use the cleared 10-day wording from section 1. Add "the 1 July 2028 version of Article 222 is not yet checked".
- Application steps: 14 April 2025 (options), 1 January 2027, 1 July 2028, 1 July 2029, 1 July 2030, then 1 January 2035 (B1).
- Pillar 3: include the cleared energy (2027), OSS extension, mandatory reverse charge, transfer of own goods scheme, call-off stock end and import-VAT liability lines.
- Next to ViDA: the EUR 3 duty and the EUR 2 handling fee.
- Reverse-charge options: "end 31 December 2026; the Commission has announced an extension, not yet adopted". No 2030 date.
- Point 6 ("what to do now, by role") must link to existing tools only and state no new facts.
