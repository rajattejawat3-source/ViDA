# MT Malta: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for MT. Input: `docs/country-verify/mt-research.md` (29 ledger items and the section "Pro version facts (Malta)", rows P1.1 to P4.7), the MT items in `docs/verification-ledger.json`, and the current text in `src/others.js`, `src/legal.js`, `src/oss.js` and `src/products.js`. All checks were made on **8 December 2026**.

**Method.** I re-opened every source myself with curl's default user-agent and did not reuse the researcher's quotes. PDFs were converted with `pdftotext`. For TEDB I sent my own POST (request shape copied from an earlier round's saved request, gv4, not from the MT researcher's files). Type **O** = a page I opened myself. No personal data was sent. I did not edit any code, data or tests, and I ran no state-changing git.

**Verdict words.** For the ledger rows I use the brief's terms: **CLEARED**, **CLEARED WITH EDIT** and **REJECTED**. For the Pro rows I use **CLEARED WITH CHANGE**, as the task asked. It means the same as "cleared with edit" and always comes with exact wording.

**Malta hosts.** During this run the coordinator said cfr.gov.mt, mtca.gov.mt and finance.gov.mt had been added to the allowlist. I tried each one twice. Each time the proxy let the connection through, but the site answered **HTTP 403 with a Cloudflare "Attention Required! | Cloudflare" page ("Sorry, you have been blocked")**. That is a bot check, so I did not work around it, and nothing from those hosts is used below.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| VATA | https://legislation.mt/eli/cap/406/eng/pdf | 200 (PDF). Value Added Tax Act, Cap. 406. Header ends: "… and Act III of 2026 and Legal Notice 75 and 86 of 2026." |
| ACT3 | https://legislation.mt/eli/act/2026/3/eng/pdf | 200 (PDF). "I assent. … 10th March, 2026". Part IX (arts. 55 to 74) amends Cap. 406. |
| LN404 | https://legislation.mt/eli/ln/2018/404/eng/pdf | 200 (PDF). Electronic Invoicing in Public Procurement Regulations, 2018 |
| LN403 | https://legislation.mt/eli/ln/2018/403/eng/pdf | 200 (PDF). Local Councils (Financial) (Amendment) Regulations, 2018 |
| EC-MT | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108894/eInvoicing+in+Malta | 200. "last updated by Karen GRAY on Oct 19, 2026" |
| EC-VAL | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108940/Validations | 200 |
| EC-REG | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108974/Registry+of+supporting+artefacts+to+implement+EN16931 | 200 |
| EC-ViDA | https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en | 200 |
| EC-NTA | https://taxation-customs.ec.europa.eu/taxation/national-tax-administrations_en | 200 |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (all member states, `dateTo` 2026/12/08); page https://ec.europa.eu/taxation_customs/tedb/#/vat-search | 200, about 5 MB, 58 result groups. Every MT row has `situationOn` 2026/07/01. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| cfr.gov.mt, mtca.gov.mt, finance.gov.mt | First try: proxy `CONNECT tunnel failed, response 403`. After the coordinator's allowlist note, two more tries: HTTP 403 Cloudflare "Attention Required!" block page (bot check). |
| www.itb.ec.europa.eu (EN 16931 validator) | proxy `CONNECT tunnel failed, response 403` |
| docs.peppol.eu (OpenPeppol, not official anyway) | proxy `CONNECT tunnel failed, response 403` |
| eur-lex.europa.eu | not tried (programme-wide 202 challenge) |

## Focus checks (answers first)

1. **Mandate status: CLEARED (O).** EC-MT says "Business-to-Government (B2G) mandate … NO", "Business-to-Business (B2B) mandate … NO", "Business-to-Consumers (B2C) mandate … NO" and "VAT Real-time reporting system mandate … NO". The only future signal is under "Next steps": "Malta has, over the past 3 years, been studying in detail the adoption and implementation of e-invoicing and real-time reporting for B2B, B2G and B2C transactions." ACT3 art. 55(2) starts only arts. 66(a), 66(c)(i)(ia), 66(c)(ii), 67 and 74 on 1 January 2027 (platforms, call-off stock, place of supply, OSS). None of them is about e-invoicing.
2. **Peppol BIS Billing 3.0 and no upload portal: CLEARED WITH CHANGE.**
   - Peppol BIS Billing 3.0 is Malta's format for **public bodies** only. The source is the Commission's EC-MT page, not Maltese law: "Malta chose to utilise Peppol BIS Billing 3.0, which enables public bodies to receive e-invoices through the Peppol eDelivery network."
   - The law (LN404 reg. 2) requires only EN 16931 ("EN 16931-1:2017 for the semantic data model") and names no syntax. Under reg. 5(2) the supplier may still send paper.
   - EC-MT contradicts itself on CIUS. "Malta has chosen to use the Peppol BIS Billing 3.0 and its Core Invoice Usage Specification (CIUS) at the national level" sits next to "There is no ad-hoc or national CIUS in use or foreseen in Malta." Both agree there is no Maltese CIUS.
   - **No platform: confirmed.** EC-MT: "Currently there is no eInvoicing platform in place." I read the whole Act and every "web portal designated by the Commissioner" provision. They cover registration (art. 13(1)), event notices (13(9)), returns (27(3)), recapitulative statements (30(2)), the article 11 and 11A declarations (Sixth Schedule) and the service of notices (art. 2234ff). None of them provides for submitting invoices. I could not see the portal itself (Cloudflare block).
   - **To drop:** "must send through Peppol", "in practice, through a Peppol access point" and "Malta has no certified-software requirement". No official text supports any of them, and Malta does require Commissioner-approved fiscal cash registers for receipts (Thirteenth Schedule items 1 and 3(1); art. 77(o)). See row 41.
3. **Twelfth Schedule content items: CLEARED (O), with one wording change (row 47).** I read items 1 to 8 in full. Items 3(a) to (r), 4, 5, 6 and 7 match the research quotes word for word. One item to drop: the gloss "mirrors Art. 226". I did not open the Directive (EUR-Lex), so that comparison is unchecked. The Schedule's own link to the Directive is item 1(1)(ii).
4. **Article 10 and article 11: CLEARED WITH CHANGE (two corrections).**
   - Art. 13(3) is confirmed: "A registration number allocated under article 11 shall not have such a prefix and shall not be treated for any purposes of this Act as a value added tax identification number."
   - **Art. 50(1) is not the only tax-invoice duty.** Art. 50(3): "Every taxable person shall issue a tax invoice within the time stated in sub-article (1) in respect of every distance sale made by him." Art. 50(2) adds deemed (self-)supplies by article 10 persons. So "only an article 10 person, and only to a customer who gives a VAT number" is too narrow (rows 51 and 52).
   - **Art. 77(g) needs knowledge.** The offence is showing tax "in a case where he knows that no tax is chargeable or where the tax chargeable is less than that shown or otherwise knowingly adds to or includes in a price … any amount purporting to represent tax which is not due". Row 54 must say "knowingly".
   - The simplified-invoice route for article 11 persons (Twelfth Sch. 1(3)(c)) is confirmed, with one gap. Item 5(c) asks for "the Value Added Tax identification number of the supplier", which an article 11 person does not have (art. 13(3)), and the Act does not say what to print instead. The "exempt without credit" wording is a product choice, not a legal rule (row 55).
5. **Retention, art. 48(4): CLEARED (O).** "… shall be retained for a period of at least six years from the end of the year to which they relate, or such other period or periods as the Minister may, in special cases, by regulations prescribe". The proviso for a late return or an art. 28(1) correction is confirmed.
6. **Euro and translation: CLEARED (O).** Twelfth Sch. 7: "The amounts which appear on the invoice may be expressed in any currency, provided that the tax payable or to be adjusted under this Act is expressed in Euro, using the conversion rate mechanism provided for in the Seventh Schedule." Twelfth Sch. 8: "… the Commissioner may, for certain taxable persons or certain cases, require translation into Maltese or English." A search of the whole Act for "language" finds nothing, so no language is set.
7. **MT-1360 restaurant: REJECTED.**
   - No official text I could open states the rate for restaurant or catering services.
   - The 18% figure is derived in three steps:
     - art. 19(1) sets 18% for "every taxable supply, other than a supply referred to in sub-article (2)";
     - the food exemption excludes catering. Fifth Sch. Part One item 9: "excluding food supplied in the course of catering". Part Five 2(2)(c): food "served for consumption by any person in the same establishment, shall be considered as food supplied in the course of catering";
     - the Eighth Schedule (I read items 1 to 15 in full) and Fifth Schedule Part Two have no catering item.
   - TEDB has no MT restaurant row. Its food row says only "excluding food supplied for catering".
   - Each step is official text, but the rate comes from the absence of a reduced-rate item, not from a statement. I therefore reject under the brief's "unambiguously" test. The one host that might state it (mtca.gov.mt) is behind Cloudflare.
   - The proposed note's second sentence (board meals in a licensed hotel "form part of the accommodation (7%)") is also not unambiguous. The art. 2 definition of "accommodation" brings board services within accommodation. But Eighth Sch. item 1 taxes "supplies not described in this Column" at 20% of a mixed price, and the current `accommodation.MT` cell already says "80% of the price is taxed at 7%". These two readings are in tension.
   - The cell stays "not yet source-checked". **For the lead:** PR-A cleared DK and EE restaurants on the same "no reduced rate in the closed list, read in full" basis. If the lead accepts that standard for MT, the rate (not the hotel sentence) could clear on VATA as type O.

---

## Results by target file and object

`CHECKED = '2026-12-08'`. Record shape for `src/verified.js`: `recAt(type, url, ref, checked)`.

### A. `src/others.js` → `MT` profile

Note: MT uses the shared helpers `none()` and `receiveOnly()`. **Do not edit the helpers.** They are shared with other countries. Override the keys inside the MT profile, as shown in rows 6 to 8.

| Row | Ledger | Key | Verdict | Paste-ready text / note | Record (type, url, ref) |
|---|---|---|---|---|---|
| 1 | MT-461 | `b2b.status` (+ headline) | **CLEARED** (S→O) | Text unchanged. EC-MT: "There is no Business-to-Business (B2B) mandate in Malta."; VATA Twelfth Sch. 6(2): "The use of an electronic invoice shall be subject to acceptance by the recipient." | O, EC-MT, CV-MT row 1 |
| 2 | MT-462 | `b2b.details[0]` | **CLEARED** | Twelfth Sch. 1(4): `"electronic invoice" means an invoice that contains the information required in this Schedule, and which has been issued and received in any electronic format.`; 6(2) as row 1; 6(3) "whether on paper or in electronic form". | O, VATA, CV-MT row 2 (Twelfth Sch. 1(4), 6(2)) |
| 3 | MT-463 | `b2b.details[1]` | **CLEARED** | Text unchanged. ACT3 art. 55(2): "The provisions 66(a), 66(c)(i)(ia), 66(c)(ii), 67 and 74 shall come into force on 1 January 2027." Art. 66 amends the Second Schedule (electronic interfaces, call-off stock), art. 67 the Third Schedule (€10,000 rule) and art. 74 the Fourteenth Schedule (OSS). The only Twelfth Schedule change is art. 72 ("Parts One and Three" → "Part One"). The researcher's optional wording is accurate and may be used. | O, ACT3, CV-MT row 3 (art. 55(2)) |
| 4 | MT-464 | `b2c.status` | **CLEARED** (S→O) | EC-MT: "There is no Business-to-Consumer (B2C) mandate in Malta." | O, EC-MT, CV-MT row 4 |
| 5 | MT-465 | `b2g.status` (+ headline) | **CLEARED** (S→O) | LN404 reg. 5: "(1) Contracting authorities and contracting entities shall receive and process electronic invoices which comply with the European standard on electronic invoicing. (2) These regulations are without prejudice to the right of the sender of the invoice to choose between submitting the invoice in accordance with the European standard on electronic invoicing or in paper format." EC-MT: "There is no Business-to-Government (B2G) mandate in Malta." | O, LN404, CV-MT row 5 (reg. 5) |
| 6 | MT-466 | `b2g.details[0]` | **CLEARED WITH EDIT** | `'Under the Electronic Invoicing in Public Procurement Regulations, 2018 (L.N. 404 of 2018, transposing Directive 2014/55/EU), contracting authorities must receive and process EN 16931 e-invoices under contracts above the EU thresholds. Suppliers may still send a paper invoice.'` The current "Individual authorities or contracts may still require one" has no official source. I dropped the researcher's sentence on local councils: LN403 only adds e-invoices to the definition of "invoice", and its commencement is "on such date as the Minister may by notice in the Gazette establish" (not found). LN404 reg. 3(1): "… which are above the threshold for inclusion in the Official Journal of the European Union." | O, LN404, CV-MT row 6 (regs. 3(1), 5) |
| 7 | MT-467 | `b2g.formats` | **CLEARED WITH EDIT** | `formats: ['EN 16931 (Peppol BIS Billing 3.0, UBL)']`. EC-MT: "Malta chose to utilise Peppol BIS Billing 3.0 …"; "The UBL (Universal Business Language) format, commonly used within the Peppol network …". The law itself names no syntax (LN404 reg. 2). | O, EC-MT, CV-MT row 7 |
| 8 | MT-468 | `b2g.channel` | **CLEARED WITH EDIT** | `channel: 'Peppol network (no central B2G platform)'`. EC-MT: "Currently there is no eInvoicing platform in place."; "Businesses can send and receive electronic invoices using any software compatible with Peppol, allowing seamless integration without the need for a centralised platform." No official source for "the authority's portal". | O, EC-MT, CV-MT row 8 |
| 9 | MT-469 | `simplified` | **CLEARED** | Twelfth Sch. 1(3)(a): "where the amount of the invoice inclusive of the tax is not higher than one hundred euro (€100);". Optional, also correct: `'A simplified invoice is allowed up to €100 including VAT.'` | O, VATA, CV-MT row 9 (Twelfth Sch. 1(3)(a)) |
| 10 | MT-471 | `sources[0]` | **NOT YET CHECKED** (stays S) | finance.gov.mt answers with a Cloudflare block page. The source entry says `type: 'O'`, but no one has opened the page. Set `type: 'S'` until it is opened. EC-MT names the "Ministry of Finance" as responsible authority. | none (keep the GV3 S record) |
| 11 | MT-472 | `sources[1]` | **CLEARED** (S→O) | Opened, 200, last updated Oct 19, 2026. | O, EC-MT, CV-MT row 11 |
| 12 | MT-473 | `sources[2]` | **REJECTED** | Vendor page (Fiskaly), not an official source, and blocked. Every MT claim is covered by EC-MT and the Maltese laws. Remove the entry. | – |

Paste-ready MT profile keys (rows 6 to 8):

```js
b2g: { ...receiveOnly(), details: ['Under the Electronic Invoicing in Public Procurement Regulations, 2018 (L.N. 404 of 2018, transposing Directive 2014/55/EU), contracting authorities must receive and process EN 16931 e-invoices under contracts above the EU thresholds. Suppliers may still send a paper invoice.'], formats: ['EN 16931 (Peppol BIS Billing 3.0, UBL)'], channel: 'Peppol network (no central B2G platform)' },
```

Also set `lastReviewed: '2026-12-08'` on the MT profile.

### B. `src/legal.js` → `mt`

All rows: `url: 'https://legislation.mt/eli/cap/406/eng/pdf'`, `checked: '2026-12-08'`, `checkType: 'O'`. The text comes from VATA, which I opened myself. Each row was "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready `art` |
|---|---|---|---|---|
| 13 | MT-1126 | `simplified` | **CLEARED WITH EDIT** (researcher's proviso wording corrected) | `'Twelfth Schedule items 1(3) and 5: simplified invoice allowed up to €100 including VAT, for documents amending an earlier invoice, and for small enterprises using the exemption; not for cross-border supplies that require an invoice, nor where the customer is liable for the tax'`. The proviso to 1(3) reads: "shall not apply where invoices are required to be issued in case of cross-border supplies or where the taxable supply … is carried out by a taxable person who is not established in the Member State in which the tax is due … and the person liable for the payment of the tax is the person to whom the goods or services are supplied." |
| 14 | MT-1127 | `retention` | **CLEARED WITH EDIT** | `'art. 48(4): records kept at least 6 years from the end of the year they relate to (counted from filing if the return is late or corrected); Eleventh Schedule item 1(2) and (3): invoices kept in their original form, paper or electronic, with online access for the Commissioner; OSS and IOSS records 10 years (Fourteenth Schedule Part Seven)'` (researcher's text; each part verified, quotes in focus check 5 and row 62). |
| 15 | MT-1128 | `einvoice` | **CLEARED WITH EDIT** | `'Twelfth Schedule items 1(4) and 6: an e-invoice is one issued and received in any electronic format, and needs the recipient’s acceptance. No B2B or B2C mandate. B2G: L.N. 404 of 2018 (authorities receive EN 16931 e-invoices; suppliers may send paper)'`. Second url: https://legislation.mt/eli/ln/2018/404/eng/pdf. |
| 16 | MT-1130 | `rates` | **CLEARED WITH EDIT** | `'art. 19(1) and (2) and Eighth Schedule: 18% standard; reduced 5%, 7% and 12% (Eighth Schedule items 1 to 15); exempt-with-credit (0%) supplies in Fifth Schedule Part One (food, pharmaceutical goods, scheduled passenger transport, international transport)'`. Art. 19(2): "not being higher than eighteen per cent or lower than five per cent". Fifth Sch. Part One is headed "Exemptions with credit" (items 4, 9, 10, 11). |
| 17 | MT-1131 | `oss` | **CLEARED WITH EDIT** | Researcher's text unchanged. Section headings of Part Seven (Sections 2, 3, 4), Twelfth Sch. 2(1)(c) and Thirteenth Sch. 2A ("… shall not be required to issue fiscal receipts in terms of this Schedule for such supplies of goods and services") were all verified. Part Eight concerns imports up to €150 where "the special scheme in Section 4 of Part Seven of this Schedule is not used". |
| 18 | MT-1132 | `smallbiz` | **CLEARED WITH EDIT** | Researcher's text unchanged. Sixth Sch. item 5: "… thirty-five thousand euro (€35,000)"; item 7: `"Union Threshold" means an amount equivalent to one hundred thousand euro (€100,000)`; art. 13(3) and 13(4) ("with the suffix "EX" added to it"); Fifth Sch. Part Two item 16(1). |
| 19 | MT-1133 | `reporting` | **CLEARED WITH EDIT** | Researcher's text unchanged. Art. 27(1) "by not later than the fifteenth day of the second month following the month during which that tax period ends"; art. 30(2); Sixth Sch. Part One 5(1) to (5). EC-MT: "Currently, there is no real-time reporting system in Malta." |
| 20 | MT-1134 | `penalties` | **CLEARED WITH EDIT** (one word added) | `'art. 77(e) and (g): failing to issue a required invoice, an incorrect or misleading invoice, or knowingly showing tax that is not due is an offence: fine €700 to €3,500, plus twice the endangered tax (at least €1,000) or up to 6 months’ imprisonment where more than €100 of tax is endangered; art. 38: late VAT return, the higher of 1% of net tax or €20 per month (capped); recapitulative statement €50 per month, up to €600'`. I added "knowingly" from art. 77(g) "where he knows that no tax is chargeable". Art. 38(1): "the higher of - (a) one per cent of the excess … (b) twenty euro (€20), for every month or part thereof"; proviso caps it at €250 (or the tax, minimum €50, where the tax is under €250). The art. 38(2)(b) cross-reference to "sub-article (3) of article 30" is in the Act as published (confirmed). |

Optional, outside the ledger (both confirmed, O):
- `lastAmendment: { text: 'Act III of 2026 and Legal Notices 75 and 86 of 2026' }`.
- MT-1129: the Act writes "Reverse charge" (Twelfth Sch. 3(n)), not "Reverse Charge".

### C. `src/oss.js` → `PORTALS.MT`

| Row | Ledger | Verdict | Note |
|---|---|---|---|
| 21 | MT-1194 | **NOT YET CHECKED** (stays L) | cfr.gov.mt answers with a Cloudflare block page. EC-NTA links only `https://cfr.gov.mt/en/inlandrevenue/contact_us/Pages/Contact-Us.aspx`, which supports the host but not the OSS page. No change, no record. |

### D. `src/products.js` → `CELLS[category].MT`

The 7 cells below already carry PR-B records (O, 8 December 2026). I re-read each against VATA and TEDB myself, and they still hold. The ledger state L is stale. Record: `{ type: 'O', url: MT_VAT, checked: '2026-12-08', ref: 'CV-MT row n' }`. Use it only if the ledger needs a CV ref; the PR-B record may stay.

| Row | Ledger | Cell | Verdict | Evidence |
|---|---|---|---|---|
| 22 | MT-1359 | `food.MT` | **CLEARED** | Fifth Sch. Part One 9 "The supply of food for human consumption, excluding food supplied in the course of catering."; Eighth Sch. item 3, now headed "Consumable goods and other similar goods and similar items … 5%" (ACT3 art. 71), still lists CN 1704 confectionery. TEDB: "Food for human consumption, excluding food supplied for catering, is taxed at 0% (exempt with credit)." Optional: "consumable goods" in place of "confectionery". |
| 23 | MT-1360 | `restaurant.MT` | **REJECTED** | See focus check 7. No official text states the rate. Keep "not yet source-checked". |
| 24 | MT-1361 | `books.MT` | **CLEARED** | Eighth Sch. item 5(b) to (d), 5%, with the advertising and video or music exclusions. |
| 25 | MT-1362 | `medicines.MT` | **CLEARED** | Fifth Sch. Part One 10 "The supply of pharmaceutical goods."; Eighth Sch. 4(b) "3005 and 3006" 5%. |
| 26 | MT-1363 | `air.MT` | **CLEARED** | Fifth Sch. Part One 4(1) "The international transport of persons; …". |
| 27 | MT-1364 | `transport.MT` | **CLEARED** | Fifth Sch. Part One 11(a) to (e) (scheduled bus, inter-island sea, school pupils, workers, public lift). |
| 28 | MT-1365 | `accommodation.MT` | **CLEARED** | Eighth Sch. item 1, 7%, licensed accommodation, "eighty percent of the said price". |
| 29 | MT-1366 | `culture.MT` | **CLEARED** | Eighth Sch. 10 "Admission to museums, art exhibitions, concerts and theatres. 5%"; TEDB "does not extend to online performances". |

---

## E. Pro version facts (Malta), rows P1.1 to P4.7

These rows are not ledger items. They are for the paid invoicing tool. Rows 30 to 65. All evidence is O unless stated otherwise.

### P1. Mandates, systems and dates

| Row | # | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| 30 | P1.1 | **CLEARED** | EC-MT mandate rows B2G, B2B, B2C: "NO". |
| 31 | P1.2 | **CLEARED** | EC-MT: "VAT Real-time reporting system mandate … NO"; "Currently, there is no real-time reporting system in Malta." |
| 32 | P1.3 | **CLEARED WITH CHANGE** | "Malta has no central B2G platform. Public bodies receive EN 16931 e-invoices through the Peppol network; a supplier may still send a paper invoice." (EC-MT "Currently there is no eInvoicing platform in place."; LN404 reg. 5(2)) |
| 33 | P1.4 | **CLEARED** | LN404 reg. 1(3) "come into force on the 27th November 2018"; 1(4) "by not later than 18th April 2019"; 1(5) sub-central "by not later than the 18th April 2020"; 3(1) above-threshold contracts; 5(2) paper allowed. |
| 34 | P1.5 | **CLEARED** | EC-MT "Next steps" quote (focus check 1). |
| 35 | P1.6 | **CLEARED** | EC-ViDA: "Digital Reporting Requirements will affect cross-border B2B transactions from 1 July 2030. By 1 January 2035, Member States with a domestic digital real-time transaction reporting obligation must align their systems with the EU model and standards"; "Upon entry into force (14 April 2025), Member States are able to introduce mandatory e-invoicing under specific conditions". |
| 36 | P1.7 | **CLEARED** | ACT3 art. 55(2) (row 3). |
| 37 | P1.8 | **CLEARED WITH CHANGE** | "The Commissioner's web portal is the channel the Act sets for registration (art. 13(1)), changes to registration details (art. 13(9)), VAT returns (art. 27(3)), recapitulative statements (art. 30(2)) and the article 11 and 11A declarations (Sixth Schedule). No provision of the Act provides for submitting invoices to it. The portal pages themselves were not seen." (cfr.gov.mt and mtca.gov.mt: Cloudflare block.) |
| 38 | P1.9 | **CLEARED** | VATA art. 2: `"Commissioner" means the Commissioner for Tax and Customs`. |

### P2. Formats, schemas, validators and channel

| Row | # | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| 39 | P2.1 | **CLEARED WITH CHANGE** | "For invoices to public bodies, the Commission's country page says Malta uses Peppol BIS Billing 3.0 on the Peppol network, with UBL as the syntax commonly used there. There is no Maltese CIUS or extension. Maltese law itself requires only EN 16931 and names no syntax." (EC-MT; LN404 reg. 2.) The EC page's own wording on CIUS is inconsistent (focus check 2). |
| 40 | P2.2 | **CLEARED** | LN404 reg. 2: `… EN 16931-1:2017 for the semantic data model of the core elements of an electronic invoice …`. |
| 41 | P2.3 | **CLEARED WITH CHANGE** | "Malta has no government or tax platform for sending or uploading e-invoices. E-invoices to public bodies go over the Peppol network, using any software compatible with Peppol; a supplier may instead send a paper invoice. Between businesses, an e-invoice needs the recipient's acceptance." (EC-MT; LN404 reg. 5(2); Twelfth Sch. 6(2).) Remove "must send through Peppol", "in practice, through a Peppol access point" and "no certified-software requirement" (unsourced; fiscal cash registers must conform to Thirteenth Sch. item 13). |
| 42 | P2.4 | **CLEARED** | EC-REG links `…/releases/tag/validation-1.3.17` (the newest of 1.3.12 to 1.3.17 listed). EC-VAL describes the artefacts as built with Schematron. |
| 43 | P2.5 | **CLEARED** (link only) | EC-VAL links `https://www.itb.ec.europa.eu/invoice/upload` and says it "requires no registration". I could not open the validator either (proxy 403). Nothing about the validator's behaviour is checked. |
| 44 | P2.6 | **CLEARED** (as a non-finding) | No official host publishes the Peppol BIS Billing 3.0 specification. docs.peppol.eu is OpenPeppol (non-official, and blocked for me). The specification stays not checked. |
| 45 | P2.7 | **CLEARED** | EC-REG: "15/11/26 \| Published: 12/10/26 \| EAS code list – version 17.0 (latest version)"; "15/11/26 \| Published: 12/10/26 \| VATEX code list - version 9.0 (latest version)". |

### P3. Invoice content; article 10 and article 11

Agree with the researcher: content rules are in the **Twelfth Schedule** ("[Article 50(5)] Tax invoice"). The Eighth Schedule is "Rate of tax".

| Row | # | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| 46 | P3.1 | **CLEARED** | Twelfth Sch. 1(1)(i) and (ii), verbatim. |
| 47 | P3.2 | **CLEARED WITH CHANGE** | Use: "Full content list, Twelfth Schedule items 3(a) to (r), including the Malta wording in 3(m): a brief reference to the provisions under which no tax is chargeable, which may distinguish supplies made outside Malta, exempt with credit supplies and exempt without credit supplies; and the set mentions "Cash accounting", "Selfbilling", "Reverse charge", "Margin scheme - Travel agents", "Margin scheme - Second-hand goods", "Margin scheme - Works of art" and "Margin scheme - Collector's items and antiques"." Drop "mirrors Art. 226" (Directive not opened). All quoted items match my copy. |
| 48 | P3.3 | **CLEARED** | Twelfth Sch. 4(a) to (i). |
| 49 | P3.4 | **CLEARED** | Twelfth Sch. 1(2), 2(3), 2(4). |
| 50 | P3.5 | **CLEARED** | Art. 49(1) and (2) ("Substituted by: III.2026.61"). |
| 51 | P3.6 | **CLEARED WITH CHANGE** | "**Article 10** is normal VAT registration. An article 10 person must issue a tax invoice for every supply, other than an exempt without credit supply, to a customer who gives a VAT identification number (art. 50(1)), and for deemed supplies to himself (art. 50(2)). Every taxable person must also issue a tax invoice for each distance sale (art. 50(3)), unless the OSS Union scheme is used (Twelfth Sch. 2(1)(c))." |
| 52 | P3.7 | **CLEARED WITH CHANGE** | "In every other case, for example sales to consumers that are not distance sales, and supplies by article 11 persons, the document is an invoice or receipt under the Thirteenth Schedule, normally a fiscal receipt (art. 51(1); Thirteenth Sch. 2). Retailers, and businesses that supply food in the course of catering, must issue it from a fiscal cash register (Thirteenth Sch. 3(1))." Art. 51(2) and the Thirteenth Sch. 2 proviso keep article 11 supplies (Fifth Sch. Part Two item 16(1)) inside the fiscal-receipt rule. |
| 53 | P3.8 | **CLEARED** | Art. 11(1); Sixth Sch. Part One items 3 and 5; Fifth Sch. Part Two 16(1). |
| 54 | P3.9 | **CLEARED WITH CHANGE** | "(a) an "MT" VAT number: an article 11 number has no MT prefix and is not a VAT identification number (art. 13(3)); (b) VAT shown on a supply where the person knows no tax is chargeable, or any amount knowingly added as tax that is not due, is an offence (art. 77(g)); (c) a claim not to be article 11 registered, made for financial gain, is an offence (art. 77(j))." |
| 55 | P3.10 | **CLEARED WITH CHANGE** | "An article 11 person may issue a simplified invoice (Twelfth Sch. 1(3)(c)), except for cross-border supplies that require an invoice or where the customer is liable for the tax. Item 5 lists the date, a sequential number, the supplier's name and address, a description, and the tax or the information needed to calculate it. Item 5(c) also asks for the supplier's VAT identification number, which an article 11 person does not have (art. 13(3)), and the Act does not say what to show instead. Any exemption wording, such as "exempt without credit", is a product choice and not a legal requirement." |
| 56 | P3.11 | **CLEARED** | Eleventh Sch. 10(1)(a) to (e), verbatim. Sixth Sch. Part One 5(1) (web portal, "Provided that the Commissioner may otherwise direct …"), 5(2) and (3) (calendar year; shorter period optional), and 5(5) (by the 15th day of the second month). "By 15 February" holds for the normal calendar-year period. |
| 57 | P3.12 | **CLEARED** | Art. 11(10)(a) to (c), verbatim. Art. 12(1) (intra-Community acquisitions above the acquisitions threshold, or by option under 12(2)), 12(3) (services under art. 20(2)) and 12(3a). Art. 13(4) "EX". |
| 58 | P3.13 | **CLEARED** | Twelfth Sch. 2(1)(a), with 2(1)(b) (not for payments on account before an intra-Community supply). |

### P4. Retention, language and currency

| Row | # | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| 59 | P4.1 | **CLEARED** | Art. 48(4) and its proviso (focus check 5). The Minister may prescribe other periods "in special cases". |
| 60 | P4.2 | **CLEARED** | Eleventh Sch. 1(2) and Twelfth Sch. 6(3), verbatim. |
| 61 | P4.3 | **CLEARED** | Eleventh Sch. 1(3) and proviso, verbatim. The same rule for article 11 and 11A persons is in Eleventh Sch. 10(3). |
| 62 | P4.4 | **CLEARED** | Fourteenth Sch. Part Seven: "kept for a period of ten (10) years from the end of the year …" (Sections 2 and 4) and "… from 31 December of the year …" (Section 3). |
| 63 | P4.5 | **CLEARED** | Twelfth Sch. 7, verbatim (focus check 6). |
| 64 | P4.6 | **CLEARED** | Twelfth Sch. 8, verbatim. A search of the whole Act for "language" finds nothing. |
| 65 | P4.7 | **CLEARED** | Twelfth Sch. 6(5), verbatim. |

Pro totals: 36 rows: **27 CLEARED, 9 CLEARED WITH CHANGE, 0 REJECTED**. The CLEARED WITH CHANGE rows are P1.3, P1.8, P2.1, P2.3, P3.2, P3.6, P3.7, P3.9 and P3.10 (rows 32, 37, 39, 41, 47, 51, 52, 54 and 55). Two of the cleared rows are limited: row 43 is a link only, and row 44 is a non-finding.

---

## F. `src/verified.js` (suggested batch)

```js
// Country verification MT (docs/country-verify/mt-verified.md), checked 8 December 2026, type O.
const CV_MT_DATE = '2026-12-08';
const MT_EC = `${EC}467108894/eInvoicing+in+Malta`;
const MT_VATA = 'https://legislation.mt/eli/cap/406/eng/pdf';
const MT_LN404 = 'https://legislation.mt/eli/ln/2018/404/eng/pdf';
const cvmt = (url, row) => recAt('O', url, `CV-MT row ${row}`, CV_MT_DATE);
const CV_MT = { MT: {
  'b2b.status': cvmt(MT_EC, 1), 'b2b.details[0]': cvmt(MT_VATA, 2),
  'b2b.details[1]': cvmt('https://legislation.mt/eli/act/2026/3/eng/pdf', 3),
  'b2c.status': cvmt(MT_EC, 4), 'b2g.status': cvmt(MT_LN404, 5),
  'b2g.details[0]': cvmt(MT_LN404, '6 (as edited)'), 'b2g.formats': cvmt(MT_EC, '7 (as edited)'), 'b2g.channel': cvmt(MT_EC, '8 (as edited)'),
  simplified: cvmt(MT_VATA, 9), 'sources[1]': cvmt(MT_EC, 11),
} };
// add CV_MT to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT]
```

- Apply the text edits in rows 6 to 8 together with their records.
- Add `STATUS_TYPE.MT = 'O'` and `STATUS_CHECKED.MT = '2026-12-08'` (rows 1, 4 and 5).
- `sources[0]` (row 10): no CV record. Change the source entry's `type: 'O'` to `type: 'S'`.
- `sources[2]` (row 12): remove the Fiskaly entry.
- Legal rows 13 to 20: the fields are given in section B. Refs: "CV-MT row 13" to "CV-MT row 20".
- `PORTALS.MT` (row 21) and `restaurant.MT` (row 23): no record.

---

## Count

| Verdict | n | Rows |
|---|---|---|
| CLEARED (no edit) | 14 | 1, 2, 3, 4, 5, 9, 11, 22, 24, 25, 26, 27, 28, 29 |
| CLEARED WITH EDIT | 11 | 6, 7, 8, 13, 14, 15, 16, 17, 18, 19, 20 |
| REJECTED | 2 | 12 (MT-473, vendor source), 23 (MT-1360, restaurant) |
| NOT YET CHECKED | 2 | 10 (MT-471), 21 (MT-1194): hosts behind Cloudflare |

14 + 11 + 2 + 2 = 29 ledger items. All 25 cleared items rest on O evidence. S→O upgrades: MT-461, 464, 465 and 472.

**MT verified: 14 cleared (14 O, 0 S), 11 cleared with edit, 2 rejected, 2 still not yet checked.**

Pro version facts (not ledger items): 36 rows: 27 cleared, 9 cleared with change, 0 rejected.

## Still open

1. **MT-1360 restaurant:** a lead decision is needed on whether "no reduced rate in the closed Eighth Schedule, read in full" meets the bar, as it did for DK and EE in PR-A. If it does, the rate (18%, STANDARD) can clear on VATA (O), but without the hotel-board sentence.
2. **MT-471 and MT-1194:** finance.gov.mt and cfr.gov.mt answer with a Cloudflare block page even after the allowlist change. Re-try when the sites stop blocking the proxy.
3. **Pro P2:** the Peppol BIS Billing 3.0 specification and the Commission validator are still not seen on an official host.
4. **Pro P1.8:** the Commissioner's online-services portal was not seen (Cloudflare).
5. **LN403 commencement:** the commencement notice was not found, so the local-councils point was left out of MT-466.
