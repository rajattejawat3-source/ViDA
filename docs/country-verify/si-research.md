# SI Slovenia: country research

Researcher brief, Research Leader house rules. All pages and search extracts were seen on 2026-12-09.

**Scope.** This file covers all 34 SI ledger items in docs/verification-ledger.json with state S or L (S 11, L 23). SI-643 (standard rate), SI-648 (b2c.status), SI-653 (timeline[0]), SI-771 (si-2028 node) and SI-1068 (si.einvoice) are state O and are out of scope; findings that touch them are listed under "Items still open". I also read src/others.js (`SI`), src/legal.js (`si`), src/timeline.js (`si-2028`), src/products.js (SI cells and PR-B records), src/checklists.js (no SI checklist) and src/oss.js (no `PORTALS.SI`), and the earlier SI notes in docs/ (growth-verification-3, growth-verification-4 batches 2, 3 and 7, research-round-7-official-links, coo-unverified-audit-1, product-rates-batchB-research and -verified).

**Method.** Pages were opened with curl's default user-agent (type **O**). Every Slovenian official host was blocked (list at the end), so most items rest on search extracts (type **S**). I used the search tool limited to official domains (pisrs.si, uradni-list.si, fu.gov.si, gov.si, ujp.gov.si, dz-rs.si, europa.eu). Result titles are verbatim. Text marked "extract" is the search tool's quoted passage; nobody opened the page, so the verifier should treat each one as S and check that it is word for word (S-q). Where the tool only paraphrased, I say so. I did not use WebFetch or any other user-agent on a blocked host. Vendor and press pages were not used as evidence. Opened files are in the scratchpad folder `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/si/` (`ec.html`, `ec.txt`, `tedb.json`, `SI.txt`).

**Counts:** 34 items: **21 CONFIRMED, 10 CORRECTED, 3 NOT FOUND**. **S→O upgrades: 1 of the 11 S items** (SI-655, the Commission page); SI-644, SI-649, SI-651 and SI-654 now also rest partly on that O page.

### Three findings that change the frame for SI rows

1. **The Commission page says ZIERDED was "published in December 2025"; the Gazette says 6 November 2025.** [EC] Highlights: "the new Act on the Exchange of Electronic Invoices and Other Electronic Documents (ZIERDED), published in December 2025". The Uradni list issue that carries act 3032 (ZIERDED) is titled "Št. 85 Ljubljana, četrtek 6. 11. 2025" (S). The search tool says PISRS shows the act in force ("veljaven") from 6 December 2025 (paraphrase), which probably explains the EC wording. The app's "published on 6 November 2025" is right; do not cite [EC] for the publication date.
2. **B2B formats and channels are wider than the app says.** ZIERDED art. 5 (S) allows e-SLOG, syntaxes of the European standard on the Commission's list, and other agreed international standards; art. 9 (S) allows registered e-invoice providers ("ponudniki e-poti"), the Peppol network or direct exchange, never e-mail. [EC] (O) adds a free tax-authority application for smaller businesses. Rows 6 and 7.
3. **The B2G legal basis has moved.** [EC] (O): "a new Act on Payment and Public Financial Services was adopted in November 2025, incorporating the provisions of the previous Act" (ZPJS, PISRS ZAKO9034, Uradni list act 2025-01-3030, S). The 1 January 2015 start (under the Provision of Payment Services to Budget Users Act, ZOPSPU) is unchanged. B2G formats are e-SLOG 2.0 or EN 16931 syntaxes (row 8).

Key short names for URLs used below:
- **[EC]** https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108900/eInvoicing+in+Slovenia (O; "last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED Last updated: Oct 20, 2026 15:48")
- **[TEDB]** https://ec.europa.eu/taxation_customs/tedb/#/vat-search (O; my own POST to `/taxation_customs/tedb/rest-api/vatSearch`, all member states, dateTo 2026/12/09, HTTP 200. **All 51 SI rows show situationOn 2026/07/01.**)
- **[ZIERDED-PISRS]** https://pisrs.si/pregledPredpisa?id=ZAKO9033 (S; title "Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED) (PISRS)"; host answers 407)
- **[ZIERDED-UL]** https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032 and …/2025-01-3032/zakon-o-izmenjavi-elektronskih-racunov-in-drugih-elektronskih-dokumentov-zierded (S; title "3032. Zakon o izmenjavi elektronskih računov in drugih ..."; host refused)
- **[UL85]** https://www.uradni-list.si/_pdf/2025/Ur/u2025085.pdf (S; title "Št. 85 Ljubljana, četrtek 6. 11. 2025 ISSN 1318-0576 Leto XXXV")
- **[ZDDV-1]** https://pisrs.si/pregledPredpisa?id=ZAKO4701 (S; title "Zakon o davku na dodano vrednost (ZDDV-1) (PISRS)"; 407)
- **[RACUNI]** https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Racuni.doc (S; title "DAVEK NA DODANO VREDNOST RAČUNI Podrobnejši opis"; host refused)
- **[STOPNJE]** https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Stopnje_DDV.docx (S; title "DAVEK NA DODANO VREDNOST Stopnje DDV 15. izdaja, OKTOBER 2026 KAZALO")
- **[UJP-EN]** https://www.gov.si/en/registries/services/e-invoicing-of-budget-users/ (S; title "E-invoicing of budget users"; a second result gives the Slovenian title "Pošiljanje e-računov in e-dokumentov proračunskim ...")

---

## 1. Statuses

| # | id | key | current text | verdict | URL | type | quote (original; English gloss) | seen |
|---|---|---|---|---|---|---|---|---|
| 1 | SI-644 | b2b.status | B2B planned: B2B e-invoicing becomes mandatory on 1 January 2028; it is voluntary until then. | **CONFIRMED** (O + S) | [EC]; [ZIERDED-UL] | O + S | [EC]: "B2B mandate … NO Planned for 2028"; "There are currently no mandates for Business-to-Business (B2B) or Business-to-Consumer (B2C) eInvoicing in Slovenia. Such invoicing remains optional and depends on mutual agreements"; "ZIERDED mandates the mandatory exchange of eInvoices for B2B transactions starting from 1 January 2028." ZIERDED art. 28(1) extract: "Ta zakon se začne uporabljati 1. januarja 2028, razen določb 4. poglavja tega zakona, ki se začnejo uporabljati 1. aprila 2027." (This act applies from 1 January 2028, except chapter 4, which applies from 1 April 2027.) | 2026-12-09 |
| 2 | SI-649 | b2g.status | B2G mandatory: E-invoicing to public bodies has been mandatory since 1 January 2015. | **CONFIRMED** (S→O via [EC]) | [EC] | O | "Since 1 January 2015, eInvoicing has been mandatory for Business-to-Government (B2G) transactions in Slovenia as per the Provision of Payment Services to Budget Users Act. Due to the modernisation and streamlining of the legal framework, a new Act on Payment and Public Financial Services was adopted in November 2025, incorporating the provisions of the previous Act." Optional precision for the detail line: "Now under the Payment and Public Financial Services Act (ZPJS, 2025)". | 2026-12-09 |

## 2. Dates and the act

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 3 | SI-645 | b2b.details[0] | The e-invoicing act, adopted in October 2025 and published on 6 November 2025, sets the start at 1 January 2028, later than earlier drafts. Chapter 4 of the act applies earlier, from 1 April 2027. | **CONFIRMED** (S) | [ZIERDED-UL]; [UL85]; [ZIERDED-PISRS] | S | Adoption, extract: "Razglašam Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED), ki ga je sprejel Državni zbor Republike Slovenije na seji dne 23. oktobra 2025." (I promulgate ZIERDED, adopted by the National Assembly on 23 October 2025.) Publication: [UL85] title "Št. 85 Ljubljana, četrtek 6. 11. 2025". Dates: art. 28(1) extract as row 1. "Later than earlier drafts" was not seen in an official source; it is harmless but unsupported. Suggest dropping it: "The e-invoicing act (ZIERDED), adopted on 23 October 2025 and published on 6 November 2025 (Uradni list RS 85/2025), applies from 1 January 2028; chapter 4 applies from 1 April 2027." Conflict: [EC] says "published in December 2025" (finding 1). | 2026-12-09 |
| 4 | SI-654 | timeline[1] | 1 Jan 2028: B2B e-invoicing mandatory. | **CONFIRMED** (O + S) | [EC]; [ZIERDED-UL] | O + S | [EC] Next steps: "Starting 1 January 2028, electronic invoicing will become mandatory for all Business-to-Business (B2B) and Government-to-Business (G2B) transactions in Slovenia." Art. 28(1) extract as row 1. | 2026-12-09 |
| 5 | SI-652 | simplified | A simplified invoice is allowed to final consumers regardless of amount; to taxable persons or non-taxable legal persons up to €100 excluding VAT. | **CONFIRMED** (S) | [RACUNI]; https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Splosno_o_DDV.doc (title "DAVEK NA DODANO VREDNOST Podrobnejši opis") | S | FURS extract: "Poenostavljeni račun se lahko izda za dobave drugemu davčnemu zavezancu ali pravni osebi, ki ni davčni zavezanec, ali predplačilo za to dobavo, če znesek na računu, brez DDV, ni višji od 100 eurov" (a simplified invoice may be issued for supplies to another taxable person or a non-taxable legal person, or a prepayment, if the amount excluding VAT is not above €100). Final consumers "ne glede na znesek" (regardless of amount): search-tool paraphrase of the same FURS text, not a full sentence. FURS documents are undated in the results. | 2026-12-09 |

## 3. Checklist items

No SI checklist exists in src/checklists.js and the ledger has no SI checklist items. Nothing to verify.

## 4. B2B and B2G formats and channels

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 6 | SI-646 | b2b.formats | EN 16931 | **CORRECTED** (O + S) | [EC]; [ZIERDED-UL] art. 5 | O + S | [EC]: "Slovenia will allow multiple eInvoicing standards, including the national e-SLOG scheme, the EN 16931 standard, and any internationally recognised structured format mutually agreed by the trading parties." ZIERDED art. 5(1), search-tool summary (no verbatim sentence): e-SLOG; syntaxes of the European standard on the Commission's list; other international standards agreed in advance by contract. Definition extract: e-SLOG is "nacionalni standard za izmenjavo e-računov v Sloveniji" (the national standard for exchanging e-invoices in Slovenia), content-aligned with the European standard. **Replacement:** `['e-SLOG 2.0', 'EN 16931 syntaxes on the Commission list (e.g. Peppol BIS Billing 3.0)', 'Other structured formats by agreement']`. The "Peppol BIS" example is an inference from the Peppol channel; drop it if the verifier wants only quoted names. | 2026-12-09 |
| 7 | SI-647 | b2b.channel | E-invoice exchange providers | **CORRECTED** (O + S) | [EC]; [ZIERDED-UL] art. 9; [ZIERDED-PISRS] | O + S | [EC]: "Business entities will be able to exchange electronic invoices and documents through registered service providers, the Peppol network, or directly via their own systems."; "Free application by the tax authority: Available for smaller businesses". ZIERDED art. 9 extract: "izmenjava e-računov in e-dokumentov med poslovnimi subjekti in ponudniki e-poti ni dovoljena po elektronski pošti" (exchange between businesses and e-route providers by e-mail is not permitted). Art. 12 extract: "Ponudniki e-poti so vpisani v seznam ponudnikov e-poti, ki ga vodi UJP." (providers are entered in the list kept by UJP). FURS brochure extract (S): "Poslovni subjekti bodo lahko za izmenjavo e-računov uporabljali brezplačno aplikacijo MiniBLAGAJNA" (businesses will be able to use the free miniBLAGAJNA application to exchange e-invoices). **Replacement:** "Registered e-invoice providers (list kept by UJP), the Peppol network or direct exchange (not e-mail); the tax authority's free application (miniBLAGAJNA) for small businesses". | 2026-12-09 |
| 8 | SI-650 | b2g.formats | e-SLOG | **CORRECTED** (O + S) | [EC]; Pravilnik (consolidated 2025, search summary) | O + S | [EC]: "budget users required to use the e-SLOG standard version 2.0 since October 2020"; "The PPA ensures compatibility with EU standards by converting eInvoices between various formats … through the PEPPOL network since 2018"; "All public contracting authorities and other budget users are required to accept electronic invoices that comply with the European Standard". Search summary of the 2025 consolidated UJP rulebook: e-invoices to budget users in e-SLOG "or in syntaxes that comply with the European e-invoicing standard … as listed by the European Commission" (paraphrase). **Replacement:** `['e-SLOG 2.0', 'EN 16931 (Peppol BIS Billing 3.0 via Peppol)']`. | 2026-12-09 |
| 9 | SI-651 | b2g.channel | The public payments administration’s platform (UJP eRačun) | **CONFIRMED** (O) | [EC]; [UJP-EN] | O + S | [EC]: "eInvoices must be submitted through the PPA eInvoicing system, either manually via a web portal or automatically via certified service providers or bank networks." ZIERDED (S, paraphrase): invoices to budget users go only through UJP, the single entry and exit point. Optional precision: "UJP, the single entry point: the UJPeRačun portal, a provider under contract with UJP, or Peppol". | 2026-12-09 |

## 5. National fields

`SI` has no `national` array in src/others.js, and the ledger has no SI national items. Nothing to verify. See Pro facts for fields an SI invoice needs.

## 6. Legal rows (legal.js `si`)

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 10 | SI-1063 | si.main | Zakon o davku na dodano vrednost (ZDDV-1) ZDDV-1 <https://pisrs.si/pregledPredpisa?id=ZAKO4701> | **CONFIRMED** (S) | [ZDDV-1] | S | Search title at that URL: "Zakon o davku na dodano vrednost (ZDDV-1) (PISRS)". Original act: "Zakon o davku na dodano vrednost (ZDDV-1)" at https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2006-01-5012/zakon-o-davku-na-dodano-vrednost-zddv-1 (title, S). Host 407. | 2026-12-09 |
| 11 | SI-1064 | si.content | art. 82 | **CONFIRMED** (S) | [RACUNI] | S | Extract: "Na računu mora davčni zavezanec, identificiran za namene DDV, v skladu z 82. členom ZDDV-1 navesti (najmanj) naslednje podatke" (under art. 82 ZDDV-1 the VAT-registered taxpayer must show at least the following on the invoice). The list itself was cut off. | 2026-12-09 |
| 12 | SI-1065 | si.deadline | (Not yet checked) | **NOT FOUND** | [RACUNI]; [ZDDV-1] | S (lead only) | No domestic deadline was found. Searched fu.gov.si and pisrs.si for "rok za izdajo računa" and art. 81. Only for intra-EU supplies (art. 46) and services where the customer pays VAT does FURS state "najkasneje 15. dan v mesecu, ki sledi mesecu, v katerem nastane obdavčljivi dogodek" (no later than the 15th day of the month after the taxable event). Keep "(Not yet checked)" or, if a partial row is wanted: "Intra-EU supplies and reverse-charge services: by the 15th day of the following month (ZDDV-1; article not seen); domestic deadline not checked". | 2026-12-09 |
| 13 | SI-1066 | si.simplified | art. 83: to final consumers regardless of amount; to taxable persons or non-taxable legal persons up to EUR 100 excluding VAT | **CONFIRMED** (S) | [RACUNI]; [ZDDV-1] | S | Extract: "ob izpolnjevanju pogojev za izdajo poenostavljenega računa pa lahko izda poenostavljeni račun s podatki po 83. členu tega zakona" (if the conditions are met, it may issue a simplified invoice with the data under art. 83). €100 quote as row 5. Search summary: ZDDV-1 sets the threshold for invoices under points 1, 4 or 5 of art. 81(1) "kjer znesek brez DDV ne presega 100 eurov" (paraphrase). | 2026-12-09 |
| 14 | SI-1067 | si.retention | (Not yet checked) | **CORRECTED** (S) | [ZDDV-1] art. 86; [RACUNI] | S | FURS extract: "Rok za hrambo izdanih in prejetih računov je 10 let, za račune v zvezi z nepremičninami pa 20 let." (Issued and received invoices are kept 10 years; invoices relating to real estate 20 years.) The search tool places the 10-year rule in art. 86(5) and the 20-year rule in art. 86(6) of the consolidated ZDDV-1 (article numbers from the summary, not a verbatim heading). **Text:** "art. 86: 10 years after the end of the year concerned; 20 years for invoices relating to immovable property". | 2026-12-09 |
| 15 | SI-1069 | si.reverse | art. 76.a (invoice marking for reverse-charge supplies) | **CONFIRMED** (S) | https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Mehanizem_obrnjene_davcne_obveznosti_v_dolocenih_sektorjih.doc (title "Mehanizem obrnjene davčne obveznosti") | S | Extracts: "Dobavitelj od opravljene dobave ne obračuna DDV, na računu pa mora navesti, da je dobava blaga ali opravljena storitev predmet obrnjene davčne obveznosti" (the supplier charges no VAT and must state on the invoice that the supply is subject to reverse charge); "Na računu se navede tudi veljavno določbo 76.a člena ZDDV-1" (the invoice also cites the applicable provision of art. 76.a). | 2026-12-09 |
| 16 | SI-1070 | si.rates | (Not yet checked) | **CORRECTED** (O + S) | [ZDDV-1] art. 41; [TEDB]; [STOPNJE] | O + S | Extracts (art. 41): "DDV se obračunava in plačuje po splošni stopnji 22% od davčne osnove in je enaka za dobavo blaga in storitev"; "DDV se obračunava in plačuje po nižji stopnji 9,5 % od davčne osnove za dobave blaga in storitev iz Priloge I in po posebni nižji stopnji 5 % od davčne osnove za dobave blaga in storitev iz Priloge IV." [TEDB] (O): STANDARD 22.0; REDUCED 9.5 and 5.0; situationOn 2026/07/01. **Text:** "art. 41: 22% general; 9.5% (Annex I); 5% special reduced (Annex IV)". | 2026-12-09 |
| 17 | SI-1071 | si.oss | (Not yet checked) | **CORRECTED** (S, weak) | FURS VAT page https://www.fu.gov.si/davki_in_druge_dajatve/podrocja/davek_na_dodano_vrednost_ddv/; [RACUNI]; Pravilnik PRAV7542 | S | FURS extract: "Posebne ureditve VEM-OSS (velja od vključno 1. 7. 2021 dalje)" (VEM-OSS special schemes, from 1 July 2021). [RACUNI] (search-tool paraphrase): special schemes are in "the sixth subchapter of chapter XI of ZDDV-1". Pravilnik (paraphrase): registration and the special-scheme return go through eDavki. The EC OSS page (refused) is said to cite "Article 130.l" ZDDV-1 and "Article 174.d" of the rules; not seen verbatim, so no article number is proposed. **Text:** "Special schemes VEM-OSS (ZDDV-1, chapter XI, sixth subchapter; from 1 July 2021); registration and returns through eDavki; article numbers not yet checked". | 2026-12-09 |
| 18 | SI-1072 | si.smallbiz | (Not yet checked) | **CORRECTED** (S) | [ZDDV-1] art. 94; https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Davcni_zavezanci_in_identifikacija_za_namene_DDV.doc | S | Extract (art. 94): "Davčni zavezanec, ki ima sedež, ali če nima sedeža, stalno ali običajno prebivališče v Sloveniji, je oproščen obračunavanja DDV, če v predhodnem koledarskem letu ni presegel zneska 60.000 eurov letnega prometa na ozemlju Slovenije in tega zneska prometa ne presega v tekočem koledarskem letu." (exempt if turnover in Slovenia did not exceed €60,000 in the previous calendar year and does not exceed it in the current year). FURS extract: "lahko v tem koledarskem letu še naprej uporablja oprostitev, vendar le, dokler v tem koledarskem letu ne preseže zneska 66.000 evrov" (may keep the exemption in that year until turnover exceeds €66,000). **Text:** "art. 94: exempt if turnover in Slovenia ≤ €60,000 in the previous and current year; within the year the exemption continues until €66,000". | 2026-12-09 |
| 19 | SI-1073 | si.reporting | (Not yet checked) | **CORRECTED** (O + S, part) | [EC]; https://www.fu.gov.si/fileadmin/Internet/Davki_in_druge_dajatve/Podrocja/Davek_na_dodano_vrednost/Opis/Evidenci_obracunanega_DDV_in_odbitka_DDV_ter_predizpolnitev_obracuna_DDV.doc (title "EVIDENCI OBRAČUNANEGA DDV IN ODBITKA DDV TER PREDIZPOLNITEV OBRAČUNA DDV") | O + S | [EC]: "VAT Real-time reporting system mandate … NO"; "Currently, there is no real-time reporting system in Slovenia." FURS document (search summary, March 2026 edition; no verbatim sentence): for tax periods from 1 July 2025 the records of VAT charged and VAT deducted are submitted electronically, and FURS prepares a pre-filled VAT return if both are submitted at least three working days before the deadline; basis art. 85(6) ZDDV-1 (paraphrase). **Text:** "No real-time reporting. Monthly or quarterly VAT return; VAT records (evidenci obračunanega DDV in odbitka DDV) submitted through eDavki, pre-filled return (art. 85 ZDDV-1; start date 1 July 2025 not yet verbatim)". | 2026-12-09 |
| 20 | SI-1074 | si.penalties | (Not yet checked) | **CORRECTED** (S, weak) | [ZIERDED-PISRS]; [UL85]; [ZDDV-1] | S | ZIERDED art. 24(1) (search summary, extract query matched): "Z globo od 1.000 do 3.000 eurov se kaznuje za prekršek pravna oseba" (a legal person is fined €1,000 to €3,000), including for acting contrary to art. 7 (B2B e-invoice duty) and art. 9. ZDDV-1 art. 141: the search tool found three versions with different amounts; none is proposed. **Text:** "ZIERDED art. 24 (from 1 January 2028): €1,000–3,000 for a legal person that breaches the B2B e-invoice duty; ZDDV-1 penalty article not yet checked". | 2026-12-09 |

## 7. OSS portal

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 21 | SI-1200 | PORTALS.SI | No OSS portal address shown | **CORRECTED** (S) | https://www.fu.gov.si/en/business_events_businesses/edavki_electronic_tax_management_system/ (title "eDavki"); https://vat-one-stop-shop.ec.europa.eu/slovenia_en (title "Slovenia - VAT e-Commerce - One Stop Shop - European Commission"; refused) | S | Search summary of the EC OSS page: the Union, non-Union and import schemes are registered electronically through eDavki, in a "Special VEM scheme (OSS)" section. FURS extract: eDavki is "the IT system of the Financial Administration of the Republic of Slovenia, which is used in electronic transactions with the Financial Administration. The use of the portal is free of charge." **Replacement:** `SI: 'https://www.fu.gov.si/en/business_events_businesses/edavki_electronic_tax_management_system/'` (S). Neither page was opened. | 2026-12-09 |

## 8. Products (src/products.js)

The ledger text ("not yet source-checked") is stale: src/products.js already holds eight SI cells cleared as type O on 2026-12-08 (PR-B rows 50–57). I re-queried [TEDB] today; the values are unchanged and dated **2026/07/01**, which is an official 2026 source. [STOPNJE] (FURS "Stopnje DDV 15. izdaja, OKTOBER 2026", S) was found but only its title and a summary were seen.

| # | id | key | app value | TEDB (O, situation 2026/07/01) | verdict | seen |
|---|---|---|---|---|---|---|
| 22 | SI-1407 | food.SI | 9.5 reduced | 9.5 "Foodstuffs (including beverages but excluding alcoholic beverages) …", comments start "Except: 0301 11 00 & 0301 19 00; …" | **CONFIRMED** (O) | 2026-12-09 |
| 23 | SI-1408 | restaurant.SI | 9.5 reduced | 9.5 "Applies to the preparation of meals, supply of alcoholic and non-alcoholic beverages excluded." CPA 56.1, 56.2 | **CONFIRMED** (O) | 2026-12-09 |
| 24 | SI-1409 | books.SI | 5 reduced | 5.0 "Except: supply of material with more than 50 % of space to adverti[sing] … Includes also: electronic provision of services via the Internet … to access electronic books, periodicals" | **CONFIRMED** (O) | 2026-12-09 |
| 25 | SI-1410 | medicines.SI | 9.5 reduced | 9.5 pharmaceutical row, CN 3002–3006 …, "Except: please see Article 49 of the Rules on the implementation of the Valued Added Tax Act" | **CONFIRMED** (O) | 2026-12-09 |
| 26 | SI-1411 | air.SI | null, note | 9.5 "Transport of passengers and their accompanying luggage", CPA 49.1, 49.3, 50, 51; comments None | **CONFIRMED** (O; null kept, as PR-B decided: no source on international flights) | 2026-12-09 |
| 27 | SI-1412 | transport.SI | 9.5 reduced, note | same row | **CONFIRMED** (O) | 2026-12-09 |
| 28 | SI-1413 | accommodation.SI | 9.5 reduced | 9.5 "Accommodation provided in hotels and similar establishments …", CPA 55.1, 55.2, 55.3, 55.9 | **CONFIRMED** (O) | 2026-12-09 |
| 29 | SI-1414 | culture.SI | 9.5 reduced | 9.5 "Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas, exhibitions …", CPA 90, 91 | **CONFIRMED** (O) | 2026-12-09 |

## 9. Sources (others.js `SI.sources`)

| # | id | key | current text | verdict | URL | type | quote | seen |
|---|---|---|---|---|---|---|---|---|
| 30 | SI-655 | sources[0] | eInvoicing in Slovenia (European Commission) | **CONFIRMED** (S→O) | [EC] | O | Page title "eInvoicing in Slovenia"; "last updated by Karen GRAY on Oct 19, 2026". Caution: its "published in December 2025" is wrong for publication (finding 1). | 2026-12-09 |
| 31 | SI-656 | sources[1] | E-invoicing of budget users (gov.si, UJP) | **CONFIRMED** (S) | [UJP-EN] | S | Search title "E-invoicing of budget users". Extract: "The UJPeRačun portal is intended for preparing and sending invoices to budget users by lesser invoice issuers." Host refused, so no S→O. others.js labels it type 'O'; nobody has opened it. | 2026-12-09 |
| 32 | SI-657 | sources[2] | Koristni napotki pri izmenjavi e-računov (UJP) | **CONFIRMED** (S) | https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/teme-projekti/e-racun/koristni-napotki-pri-izmenjavi-eracunov.pdf | S | Search title "Koristni napotki pri izmenjavi e-računov". Contents (summary): foreign businesses may send through the UJP eRačun portal, a provider under contract with UJP, or Peppol. Labelled 'O' in others.js but never opened. | 2026-12-09 |
| 33 | SI-658 | sources[3] | KPMG: Slovenia, mandatory e-invoicing for B2B transactions | **NOT FOUND** (non-official) | – | – | Professional page; not opened or used. Its subject is covered officially by [ZIERDED-UL] and [UL85]. Suggest replacing with `{ title: 'Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov (ZIERDED), Uradni list RS 85/2025', url: 'https://www.uradni-list.si/glasilo-uradni-list-rs/vsebina/2025-01-3032', type: 'S' }`. | 2026-12-09 |
| 34 | SI-659 | sources[4] | sharedserviceslink: Slovenia pushes back mandatory B2B e-invoicing to 2028 | **NOT FOUND** (non-official) | – | – | Vendor/press page; not opened or used. Drop it, or replace with [ZIERDED-PISRS] (S). | 2026-12-09 |

---

## Summary

**SI research: 21 confirmed, 10 corrected, 3 not found.**

- **CONFIRMED (21):** SI-644, 645, 649, 651, 652, 654, 655, 656, 657, 1063, 1064, 1066, 1069, 1407, 1408, 1409, 1410, 1411, 1412, 1413, 1414.
- **CORRECTED (10):** SI-646, 647, 650, 1067, 1070, 1071, 1072, 1073, 1074, 1200.
- **NOT FOUND (3):** SI-658, 659 (non-official); SI-1065 (domestic invoice deadline).

Evidence type: the eight product cells and SI-655 rest on O pages; SI-644, 646, 647, 649, 650, 651, 654, 1070 and 1073 rest on O plus S; the rest on S extracts only, because every Slovenian government host was blocked. SI-1067, 1071, 1073 and 1074 rest partly on search summaries, not verbatim sentences; they need S-q extracts before they clear.

### Blocked or failed hosts (not worked around)
- **pisrs.si:** HTTP 407 "Proxy Authentication Required" (served by the origin, same as in growth-verification-4 batch 3 and batch 7). Stopped.
- **Refused by the agent proxy (403 CONNECT, "no rule or network setting allows this host"):** www.fu.gov.si, miniblagajna.fu.gov.si, www.datoteke.fu.gov.si, www.uradni-list.si, www.gov.si, www2.gov.si, www.ujp.gov.si, storitve.ujp.gov.si, e-racuni.ujp.gov.si, www.dz-rs.si, edavki.durs.si, www.durs.gov.si, e-uprava.gov.si, podatki.gov.si, enotnazbirkaukrepov.gov.si, vat-one-stop-shop.ec.europa.eu.
- **eur-lex.europa.eu:** HTTP 202 (challenge page); not used.
- **Opened normally:** ec.europa.eu (the eInvoicing page and the TEDB REST API).

### Items still open
1. **ZIERDED article texts** (arts. 5, 7, 9, 12, 24, 26, 28) rest on extracts. Arts. 28(1) and 7(1) were returned as quoted sentences; arts. 5 and 24 only as summaries.
2. **Domestic invoice deadline (SI-1065):** not found.
3. **Retention, OSS, reporting, penalties (SI-1067, 1071, 1073, 1074):** article numbers and the 1 July 2025 records start need verbatim extracts or an opened copy.
4. **OSS portal (SI-1200):** proposed URL from search only; fu.gov.si and the EC OSS site are blocked.
5. **Notes for the COO and verifier (not in scope):**
    - **si.einvoice (SI-1068, O):** the note "article number and the chapter 4 date … not yet checked" can now be filled from the art. 28(1) extract (S): "ZIERDED art. 28(1): applies from 1 January 2028, except chapter 4 from 1 April 2027". Chapter 4 appears to cover the list of e-invoice providers kept by UJP (art. 12; art. 26 extract: "Seznam ponudnikov e-poti iz 12. člena tega zakona se vzpostavi 1. oktobra 2027", the list is set up on 1 October 2027). Article 12 being in chapter 4 is an inference.
    - **si-2028 node (SI-771, O):** the same art. 28(1) extract supports the chapter 4 date that was relabelled "not yet checked".
    - **SI-1068 / legal.js `lastAmendment`:** "in force 6 December 2025" rests only on the search tool's paraphrase of PISRS ("veljaven od 6. decembra 2025"), and one PISRS extract was garbled ("12. 2025 · Se uporablja od: 1. 1. 2028").
    - **sources[1] and [2]** are labelled 'O' in others.js but no one has opened them (gov.si refused throughout).
    - **B2G channel 60 vs 100 invoices a year** on the UJPeRačun portal: the two UJP pages still conflict (gov.si says 60, storitve.ujp.gov.si says up to 100). Do not quote a limit.
    - **Ledger state for products:** the ledger still shows L for SI-1407–1414, though src/products.js has them as O (PR-B). The ledger should be regenerated.

---

## Pro version facts (Slovenia)

Only official sources. [EC] and [TEDB] were opened; everything else is a search extract (S) because every Slovenian host was blocked. Seen on 2026-12-09.

### Channels

| Channel | What the official text says | Source |
|---|---|---|
| **B2G: UJP (Uprava RS za javna plačila), single entry point** | "eInvoices must be submitted through the PPA eInvoicing system, either manually via a web portal or automatically via certified service providers or bank networks" ([EC], O). Foreign suppliers may use "the UJP eRačun portal, an e-route provider that has a contract with UJP, or the PEPPOL network" (Koristni napotki, S, paraphrase). Portal access needs a qualified digital certificate of a Slovenian issuer or SI-PASS ([UJP-EN], S). The portal is for small issuers; the annual limit is disputed (60 or 100). UJP had "72 e-invoice exchange contracts with e-delivery providers as of year-end 2025" (UJP 2025 report, S, paraphrase). | [EC] (O); UJP (S) |
| **B2B from 1 January 2028: registered providers (ponudniki e-poti)** | Registered providers, the Peppol network, or direct exchange ([EC], O); not by e-mail (ZIERDED art. 9, S). UJP keeps the provider list (art. 12, S), set up on 1 October 2027 (art. 26, S). A provider is entered by UJP decision after a successful test exchange (art. 12 extract: "UJP izvede vpis v seznam ponudnikov e-poti z odločbo na podlagi vloge in uspešno opravljenih preskusov"). A current UJP list exists: "Seznam ponudnikov storitve izmenjave e-računov in e-dokumentov", "Datum zadnje spremembe: 14. 10. 2026" (S, title). | [EC] (O); ZIERDED (S) |
| **B2B: free FURS application** | "Free application by the tax authority: Available for smaller businesses" ([EC], O). FURS brochure: "brezplačno aplikacijo MiniBLAGAJNA" (S). Through the FURS application only e-SLOG or EN 16931 syntaxes may be used (art. 5(3), S, paraphrase). | [EC] (O); FURS (S) |
| **Peppol** | UJP is connected to Peppol "since 2018" ([EC], O). | [EC] (O) |

### Formats
- **B2G:** e-SLOG 2.0 "since October 2020", EN 16931 compliant with national extensions ([EC], O); EN 16931 syntaxes on the Commission list are also accepted (UJP rulebook, S, paraphrase). Slovenia "is working on developing a Core Invoice Usage Specifications (CIUS)" ([EC], O).
- **B2B (2028):** e-SLOG; EN 16931 syntaxes on the Commission list; other international standards agreed in the contract (ZIERDED art. 5(1), S, paraphrase).
- **Attachments to B2G e-invoices:** interbank exchange 2 MB, between budget users 20 MB; larger files through UJP's large-file store (Koristni napotki, S, paraphrase).

### Scope (B2B mandate)
- ZIERDED art. 7(1) extract: "Ne glede na določbe zakona, ki ureja davek na dodano vrednost … poslovni subjekti za medsebojne dobave blaga in storitev, opravljene v Sloveniji, izmenjujejo izključno e-račune." (Regardless of the VAT Act, business entities exchange only e-invoices for supplies of goods and services between them carried out in Slovenia.)
- "Poslovni subjekti" extract: "vse enote Poslovnega registra Slovenije ter fizične osebe, ki opravljajo dejavnost in niso samostojni podjetniki" (all units of the Slovenian Business Register, plus individuals carrying on an activity who are not sole traders).
- Consumers: "lahko potrošnik kadar koli zahteva, da mu poslovni subjekt račune in dokumente pošilja v papirni obliki" (a consumer may at any time ask for paper invoices; S). An e-invoice to a consumer needs prior express agreement and a visualised copy; fines €500–1,500 for a legal person (art. 25, S, summary).
- Supervision: "Davčni organ izvaja nadzor na izvajanjem prvega odstavka 7. člena tega zakona" (the tax authority supervises art. 7(1); S).
- Timeline: adopted 23 October 2025; published Uradni list RS 85/2025 of 6 November 2025; chapter 4 from 1 April 2027; provider list from 1 October 2027; mandate from 1 January 2028 (S, rows 1 and 3).

### Invoice content and VAT rules (ZDDV-1)
- Full invoice: art. 82 (S). Simplified: art. 83, any amount to final consumers; up to €100 excluding VAT to taxable persons and non-taxable legal persons (S).
- Reverse charge: no VAT charged; mark the invoice as reverse charge and cite art. 76.a (S).
- Rates: 22%, 9.5% (Annex I), 5% (Annex IV) (art. 41, S; [TEDB] O at 2026/07/01).
- Retention: 10 years; 20 years for real-estate invoices (FURS, S).
- Small business exemption: €60,000 (€66,000 within the year) (art. 94, S).
- No real-time reporting ([EC], O); VAT records submitted through eDavki, pre-filled VAT return (FURS, S).

### Not confirmed
- The domestic invoice issue deadline.
- ZDDV-1 penalty amounts (three conflicting versions in search results).
- The exact e-SLOG 2.0 technical rules, provider certification criteria, and the content of chapter 4 of ZIERDED.
