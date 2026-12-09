# GR Greece: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for GR. I shared no notes with the researcher and did not read the researcher's saved copies (`gr/*.txt`, `gr/tedb.json`).
Input:
- `docs/country-verify/gr-research.md` (47 ledger items, finished 9 December 2026).
- The 50 GR items in `docs/verification-ledger.json`. 47 are S or L and in scope. GR-268 (standard rate), GR-275 (b2c.status) and GR-277 (b2g.status) are O and out of scope; I re-read them in passing (section H).
- The current text in `src/others.js` (`GR`), `src/legal.js` (`gr`), `src/checklists.js` (GR), `src/timeline.js` (`gr-2026`), `src/oss.js` (PORTALS.GR, PORTAL_CHECK.GR 'S'), `src/products.js` (GR has no cells) and `src/verified.js` (ITEMS.GR, RECORDS.GR from `ec()` GV4-1 rows 19 and 20, STATUS_CHECKED.GR '2026-11-29'). The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 47). Records use `ref: 'CV-GR row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/grv/`).
- **Blocked hosts.** I tried each Greek government host once. **www.aade.gr** answered HTTP 403 "Access Denied" (Akamai edge, "errors.edgesuite.net" reference) on both `/en/oss` and the 30.09.2026 press-release PDF: a bot or access block, so I stopped. The proxy refused the connection (`CONNECT` 403, curl code 000) for api.et.gr, www.minfin.gov.gr, www.gsis.gr, diavgeia.gov.gr, vat-one-stop-shop.ec.europa.eu, and the non-official www.taxheaven.gr and www.e-nomothesia.gr. I did not change the user agent, use another fetcher or call any internal service on these hosts. For them I used web-search extracts only (type **S**), limited to aade.gr, minfin.gov.gr, et.gr and europa.eu.
- **S rule.** An S item clears only on a verbatim extract (S-q: a quoted fragment or an exact-phrase hit on the official page) or on two independent official extracts that agree (S-p, medium). Where only one paraphrase exists, I leave the fact out.
- **The Commission page** (GR_EC) is labelled "VERIFIED" but is out of date for the second B2B phase (focus 1). I cleared no second-phase date on it.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| GR_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108887/eInvoicing+in+Greece | 200 (170 KB). "Created by Warren Vercruysse , last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED / Last updated: Oct 20, 2026 13:18". |
| TEDB | https://ec.europa.eu/taxation_customs/tedb/#/vat-search (my own POST to `/taxation_customs/tedb/rest-api/vatSearch`, all member states, `dateTo` 2026/12/09) | 200, about 5 MB. Greece (`isoCode` "EL"): **65 rate rows, all `situationOn` 2026/01/01.** |

Search extracts (type S; aade.gr blocked, the other hosts refused the proxy). "Exact" means an exact-phrase query returned that official page; quoted text is the extract's own wording.

| Tag | URL | What the extract gives |
|---|---|---|
| DT3009 | https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf (title "Αθήνα, 30 Σεπτεμβρίου 2026 ΥΠΕΘΟΟ") | "Η μετάθεση της υποχρεωτικής εφαρμογής αφορά τις επιχειρήσεις που έχουν δηλώσει ακαθάριστα έσοδα ύψους μέχρι και ενός εκατομμυρίου ευρώ (1.000.000 €)" (the postponement concerns businesses with declared gross revenue up to €1,000,000). Mandatory start 2/11/2026; gradual application 2/11/2026 to 31/1/2027 with parallel use of an ERP or the special entry form; from 1/2/2027 domestic B2B, B2G and non-EU invoices only through a provider or timologio/myDATAapp (two separate extracts, paraphrased). Revenue base "με βάση τη δήλωση του φορολογικού έτους που ξεκίνησε εντός του 2023". |
| FAQ | https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers | Exact: "The non-issuance of an electronic invoice is treated as non-issuance of an invoice". Also: first period mandatory from 02.03.2026 for gross revenue above €1,000,000 (2023 income tax return); others from 02.11.2026; "for the period from 02.11.2026 to 31.01.2027, businesses may gradually fulfil the above obligation, while also using the other methods of issuance and transmission"; ERP and accounting applications "do NOT constitute an acceptable method of issuing invoices"; issuance through a certified provider or the free apps timologio and myDATAapp. |
| A1197 | https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026 (title "Α. 1197 /30-09-2026"); Gazette copy https://aade.gr/sites/default/files/2026-10/A1197_2026_fek.pdf | "ΦΕΚ: Β΄5905/30.09.2026 Αριθ. Α.1197". Amends A.1128/2025; second-period start moved from 1.10.2026 to 2.11.2026, from which date second-period entities must issue only e-invoices; reason: time for technical implementation. |
| A1044 | https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1044-17-02-2026 (title "Α. 1044 /17-02-2026"); press release https://www.aade.gr/sites/default/files/2026-02/dt_17.02.2026.pdf (title "Μετάθεση προθεσμιών για την υποχρεωτική ηλεκτρονική …") | First period from 2.3.2026; gradual period 2.3.2026 to 3.5.2026 with parallel use of the other ways of issue and transmission "που προβλέπονται στην Α.1138/2020". |
| A1128 | https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1128-15-09-2025 (title "Α. 1128 /15-09-2025"); FEK copy title "ΠΕΡΙΕΧΟΜΕΝΑ ΑΠΟΦΑΣΕΙΣ 1 Καθορισμός της έκτασης εφαρμογής, της έναρ-" | Quoted subject line: "Καθορισμός της έκτασης εφαρμογής, της έναρξης ισχύος καθώς και κάθε άλλου θέματος για την εφαρμογή της παρ. 1 του άρθρου 14 του ν. 4308/2014 (ΕΛΠ) περί εκδόσεως ηλεκτρονικού τιμολογίου." First period: gross revenue above €1,000,000 in the 2023 income tax return. **S-q** (statutory basis). |
| E2004 | https://www.aade.gr/sites/default/files/2026-02/e2004ada.pdf (title "ΕΛΛΗΝΙΚΗ ΔΗΜΟΚΡΑΤΙΑ Αθήνα, 13 Φεβρουαρίου 2026 Ε. 2004") | Non-compliance with the e-invoice duty "θεωρείται ως μη έκδοση του τιμολογίου αυτού" (counts as non-issue of that invoice); Tax Procedure Code fines apply; for VAT-bearing supplies "πρόστιμο πενήντα τοις εκατό (50%) επί του φόρου". The article reference (art. 57, cases 5 and 6, ν. 5104/2024) came in one paraphrase only. First-period revenue base "άνω του 1.000.000 € για το 2023". |
| A1112 | https://www.aade.gr/sites/default/files/2025-08/a_1112_2025.pdf (title "1 ΕΛΛΗΝΙΚΗ ΔΗΜΟΚΡΑΤΙΑ ΑΔΑ: Αριθ. ΦΕΚ: Β’ 4206/1.8.2025"); page "Α. 1112 /01-08-2025" | URL-type QR code built from the text myDATA returns after transmission, which must include the MARK received; printed provider documents show the issue time, the MARK, the QR code and the document identifier; the provider authenticates the document with SHA-1. |
| N4308 | https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf (title "n4308_2014.pdf"); MoF copy https://minfin.gov.gr/wp-content/uploads/2024/02/Ν-4308-2014.pdf; elib "ΝΟΜΟΣ 4308/2014 - ΚΕΦΑΛΑΙΟ 3" | **Art. 9:** "Το τιμολόγιο φέρει υποχρεωτικά τις ακόλουθες ενδείξεις: Την ημερομηνία έκδοσης του τιμολογίου. Τον αύξοντα αριθμό για μία ή περισσότερες σειρές τιμολογίων." **Art. 10:** simplified invoice "α) όταν το ποσό του τιμολογίου δεν υπερβαίνει το ποσό των 100 ευρώ, ή β) όταν το εκδιδόμενο τιμολόγιο είναι έγγραφο της παρ. 3 του άρθρου 8." **Art. 11:** "Ο χρόνος έκδοσης τιμολογίου καθορίζεται ως εξής: α) Σε περίπτωση πώλησης αγαθών ή παροχής υπηρεσιών, τιμολόγιο εκδίδεται το αργότερο μέχρι τη 15η ημέρα του επόμενου μήνα της παράδοσης ή αποστολής αγαθών ή της ολοκλήρωσης της υπηρεσίας, κατά περίπτωση." **Art. 7:** "Το σύνολο των λογιστικών αρχείων που η οντότητα τηρεί, σύμφωνα με τις διατάξεις αυτού του νόμου διαφυλάσσονται για το μεγαλύτερο χρονικό διάστημα από: α) Πέντε (5) έτη από τη λήξη της περιόδου. β) Το χρόνο που ορίζεται από άλλη νομοθεσία." Article numbers 7, 9 and 11 are given by two or more extracts each; art. 10 by two of three (one extract placed the €100 rule in art. 9 par. 2). |
| GUIDE | https://www.aade.gr/en/services-information/useful-guides/commencement-business-activity/data-issued-business-sales-documents | The simplified invoice is issued "when the amount of the invoice does not exceed one hundred (100) euros". |
| SMB | https://www.aade.gr/sites/default/files/2026-01/FAQs_eidiko_kathestos_mikrwn_epixeir.pdf; guide https://www.aade.gr/sites/default/files/2026-01/odigos_mikr_epixeiriseon.pdf; https://www.aade.gr/en/services-information/useful-guides/commencement-business-activity/special-vat-schemes | Exemption where turnover "δεν υπερβαίνει κατά τη διάρκεια του εκάστοτε τρέχοντος ημερολογιακού έτους το ποσό των δέκα χιλιάδων (10.000) ευρώ, ούτε υπερέβη το ποσό αυτό κατά τη διάρκεια του προηγούμενου ημερολογιακού έτους"; "Exceeding the limit of 10.000 euros within the tax year makes your transfer to the normal VAT regime mandatory, which takes place from the moment of the execution of the transaction, by which the limit was exceeded."; invoice note "χωρίς φόρο προστιθέμενης αξίας – απαλλαγή μικρών επιχειρήσεων". Two separate searches name art. 44α of the VAT Code (domestic) and say art. 39 is the old numbering. **S-p.** |
| VATCODE | https://api.et.gr/apiFEK/1/2024/162/pdf (title "NOMOΣ ΥΠ’ ΑΡΙΘΜ. 5144 Κώδικας Φόρου Προστιθέμενης Αξίας. Η ΠΡΟΕΔΡΟΣ"); AADE Gazette copy https://www.aade.gr/sites/default/files/2024-10/kodikas_fpa.pdf; AADE codification to 31.12.2024 (2025-05); MoF codification "… Ν 5144_2024 ΦΠΑ ΜΕΧΡΙ ΤΟΝ Ν5259-2025" (2026-03); circular O. 3054/17-10-2024 | "Κώδικας ΦΠΑ (ν. 5144/2024, ΦΕΚ Α' 162/11-10-2024)" in two separate AADE extracts. **S-p.** |
| ANNEX3 | https://www.aade.gr/sites/default/files/2025-12/parartima-III-ekdosi13.pdf (title "Παράρτημα ΙΙΙ Κώδικα ΦΠΑ (ν. 5144/2024) …"; codified to November 2025) | "Για τα αγαθά και τις υπηρεσίες που περιλαμβάνονται στο Παράρτημα III του παρόντος Κώδικα, ο συντελεστής του φόρου ορίζεται σε δεκατρία τοις εκατό (13%)"; "Ο συντελεστής του φόρου για τα αγαθά της παρούσας περίπτωσης ορίζεται σε έξι τοις εκατό (6%)."; 30% island reduction (24% to 17%) for Lesvos, Kos, Samos, Chios and Leros. |
| RETAIL | https://www.aade.gr/deltia-typoy-anakoinoseis/deltio-typoy-20122024-0 (title "Δελτίο Τύπου 20/12/2024"); PDF title "Άρχισε η διαβίβαση των εσόδων λιανικής στο myDATA μέσω"; https://www.aade.gr/teleytaia-nea-mydata/odigies-heirismoy-diasyndesis-esend-mydata (title "Οδηγίες χειρισμού διασύνδεσης esend -myDATA") | Retail takings issued from fiscal devices (ΦΗΜ) from 1 November 2024 are sent to myDATA through the ΦΗΜ system (esend); the release and the esend guide agree. **S-p.** |
| MYAPP | https://www.aade.gr/sites/default/files/myDATAapp/manual_myDATAapp.pdf (title "Οδηγίες για τη χρήση της εφαρμογής myDATAapp"); FAQ https://www.aade.gr/sites/default/files/myDATAapp/FAQs_myDATAapp_el.pdf | Free mobile app (Android and iOS) that issues documents and transmits them to myDATA at the same time; with FAQ and DT3009: **S-p**. |
| B2G_MF | https://minfin.gov.gr/koino-deltio-typou-…-apo-1i-septemvriou-i-ypochreotiki-ilektroniki-timologi/ (title "Κοινό Δελτίο Τύπου … Από 1η Σεπτεμβρίου η υποχρεωτική ηλεκτρονική τιμολόγηση B2G για δαπάνες φορέων Γενικής Κυβέρνησης") | Joint ministerial release: B2G e-invoicing for General Government expenditure from 1 September, other expenditure up to €2,500 excluded. Year not in the extract; agrees with GR_EC "From 1 September 2025". |
| OSSP | https://www.aade.gr/en/oss | Title "One Stop Shop (OSS)" at the exact src URL; the page describes OSS and IOSS registration. Host 403. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.aade.gr, aade.gr | HTTP 403 "Access Denied" (Akamai). Press releases, FAQ, decisions, ν. 4308/2014, OSS page. |
| api.et.gr, www.minfin.gov.gr, www.gsis.gr, diavgeia.gov.gr, vat-one-stop-shop.ec.europa.eu | proxy `CONNECT` 403 |
| www.taxheaven.gr, www.e-nomothesia.gr | proxy `CONNECT` 403 (non-official; not needed) |
| ec.europa.eu | **works** (GR_EC, TEDB) |
| eur-lex.europa.eu | not needed; not tried |

## Focus checks (answers first)

1. **Second B2B phase: 2 November 2026 and transition to 31 January 2027 (CLEARED, S-p).** A1197 (Gazette title "ΦΕΚ: Β΄5905/30.09.2026 Αριθ. Α.1197"; start moved from 1.10.2026 to 2.11.2026), DT3009 and FAQ agree. GR_EC still says "on 1 October 2026 for all remaining entities" and "Transitional period for B2B eInvoicing ends on 31 December 2026". Both are out of date: do not cite GR_EC for the second phase.
2. **GR timeline "2023–2025" conflict with GV4-1 row 20.** GV4-1 row 20 (29 November 2026) said: "The app's '2023 to 2025' is not supported: the last phase is 2024." That reading is wrong. The **same page version** (last updated 19 October 2026) says in its Summary "starting from 1/9/2025", in its B2G section "From 1 September 2025, eInvoicing became mandatory for all General Government expenditures over EUR 2 500", and in its status section "since 1/9/2025". GV4-1 quoted only the contract-stage sentence (13/9/2023, 1/1/2024, 1/6/2024). B2G_MF (S) agrees on 1 September for General Government expenditure. So **GR-281 `timeline[0]` "2023–2025" CLEARS (O)**. The GV4-1 headline edit for `b2g.status` (GR-277, out of scope) is accurate but stops in 2024; section H suggests adding the 2025 stage. GR_EC is also inconsistent with itself on the first stage: "13/9/2023" (Summary and B2G sections) against "starting gradually from 1/9/2023" (status section). I use 13/9/2023, which appears twice.
3. **First B2B phase: 2 March 2026; revenue year 2023 (CLEARED, O + S-p).** GR_EC (O): "became effective on 2 March 2026 for entities exceeding the relevant gross revenue threshold (EUR 1 000 000)". The year 2023 is not on GR_EC; four official extracts agree (A1128, DT3009, FAQ, E2004). A.1128/2025 first set 2/2/2026 (release title "Υποχρεωτική από 2/2/2026 η ηλεκτρονική τιμολόγηση στις …"); A.1044/2026 moved it to 2/3/2026 (A1044). Checklist gr-1 needs A.1044/2026 in its source.
4. **Statutory basis of the mandate (new, S-q).** A1128's own subject line: the decision implements "παρ. 1 του άρθρου 14 του ν. 4308/2014 (ΕΛΠ) περί εκδόσεως ηλεκτρονικού τιμολογίου". This fills `gr.einvoice`.
5. **The Greek invoicing rules are in ν. 4308/2014, not the VAT Code.** Content art. 9, simplified art. 10 (€100), deadline art. 11 (15th of the following month), retention art. 7 (five years or longer). The researcher's "VAT Code ν. 5144/2024 as amended by ν. 5222/2025" for the €100 simplified invoice is corrected: ν. 5222/2025 amended art. 10 of ν. 4308/2014.
6. **Researcher's 15 NOT FOUND items, retried.** Cleared: GR-995 retention (art. 7 ν. 4308/2014, S-q text), GR-1000 small business (art. 44α VAT Code, €10,000, S-p), GR-1187 OSS portal (title at exact URL, S). Replaced: GR-290 (KPMG) and GR-291 (Comarch) by the AADE release of 17.02.2026 and decision A.1044/2026 (S). Still not yet checked: GR-997 reverse charge (one paraphrase names art. 40 of the VAT Code; not cleared), GR-999 OSS article (one AADE paraphrase names art. 57 for the Union scheme; a second search only echoed my own query; not cleared), and the eight product cells GR-1303 to 1310 (focus 8).
7. **Penalties.** The FAQ sentence is exact (S-q). E2004 gives "πρόστιμο πενήντα τοις εκατό (50%) επί του φόρου" for VAT-bearing supplies, but only in one circular's extracts, and the article number (art. 57 ν. 5104/2024) appeared in one paraphrase. The legal line cites the rule and the circular, without the amount or the article.
8. **Product rates (NOT YET CHECKED).** TEDB (O, my own query) still shows all 65 EL rows at `situationOn` 2026/01/01. ANNEX3 is codified only to November 2025. No 2026-dated official source on the reduced-rate scope could be opened (aade.gr 403). I keep the batch A verifier's position (product-rates-batchA-verified.md, rule 3): no GR cells. The proposals in product-rates-batchA-research.md § GR stay the proposal.
9. **New lead (not used).** A search returned a Gazette copy titled "A1198_2026_fek.pdf" (aade.gr, 2026-10). Its content was not seen. Re-check when aade.gr is reachable in case it touches the second phase.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `GR`: status, simplified, timeline, changes

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | GR-269 | `b2b.status` (+ headline) | **CLEARED** (O + S-p) | 2 March 2026: GR_EC (O). 2 November 2026: A1197, DT3009, FAQ (focus 1). Text stands. | S, A1197 |
| 8 | GR-280 | `simplified` | **CLEARED** (L→S-q) | N4308 art. 10 and GUIDE. The basis is art. 10 ν. 4308/2014, not the VAT Code (focus 5). | S, N4308 |
| 2 | GR-281 | `timeline[0]` | **CLEARED** (L→O) | Focus 2. GR_EC: "From 1 September 2025, eInvoicing became mandatory for all General Government expenditures over EUR 2 500"; contract stage from 13/9/2023. Optional precision (not counted): `{ date: '2023–2025', text: 'B2G e-invoicing phased in: public contracts over €2,500 from 13 September 2023, 1 January 2024 or 1 June 2024, depending on the type of authority; all General Government expenditure over €2,500 from 1 September 2025.' }` | O, GR_EC |
| 3 | GR-282 | `timeline[1]` | **CLEARED** (O) | GR_EC "effective on 2 March 2026 for entities exceeding the relevant gross revenue threshold (EUR 1 000 000)"; A1044, FAQ (S). | O, GR_EC |
| 4 | GR-283 | `timeline[2]` | **CLEARED** (S-p) | A1197, DT3009, FAQ. | S, A1197 |
| 5 | GR-284 | `timeline[3]` | **CLEARED** (S-p) | DT3009 ("2/11/2026 έως 31/1/2027" gradual application) and FAQ ("from 02.11.2026 to 31.01.2027"). | S, DT3009 |
| 6 | GR-285 | `changes[0]` | **CLEARED WITH EDIT** (S-p) | The decision moves the date; the transition period end is in the release and FAQ, not quoted from the decision itself. `{ date: '2026-09-30', summary: 'Decision A.1197/2026 (Government Gazette B 5905/30.09.2026) moved the start of the second phase from 1 October to 2 November 2026. A transition period runs to 31 January 2027 (AADE press release of 30 September 2026).', type: 'S', source: 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026' }` The old `type: 'O'` is wrong: nobody has opened an aade.gr page. | S, A1197 |

### B. `src/others.js` → `GR`: B2B, B2C and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 12 | GR-270 | `b2b.details[0]` | **CLEARED** (L→S-p) | Revenue year 2023: A1128, DT3009, FAQ, E2004 (focus 3). Second phase and transition: focus 1. From 1 February 2027: DT3009 (two extracts) and FAQ (gradual period ends 31.01.2027). Text stands. | S, DT3009 |
| 13 | GR-271 | `b2b.details[1]` | **CLEARED** (L→O; myDATAapp S-p) | GR_EC: "Electronic invoices may be transmitted to myDATA through two alternative channels: accredited eInvoicing Service Providers or the IAPR's free web application (timologio)." myDATAapp: MYAPP, FAQ, DT3009. | O, GR_EC |
| 14 | GR-272 | `b2b.details[2]` | **CLEARED** (L→O) | GR_EC: "covering both domestic and non-EU B2B transactions". | O, GR_EC |
| 15 | GR-273 | `b2b.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['EN 16931 (format set by Ministerial Decision 1017/2020)']`. GR_EC: "The eInvoice format for B2B transactions is specified in Ministerial Decision No. 1017 / 14.02.2020 (Government Gazette B' 457)"; "Electronic invoices for B2B transactions also comply with the European standard EN 16931:2017". "Of the certified providers" is dropped: timologio and myDATAapp issue the same format. | O, GR_EC |
| 16 | GR-274 | `b2b.channel` | **CLEARED** (L→S-p) | As row 13; FAQ names "a certified Provider or the free IAPR apps, timologio and myDATAapp". | S, FAQ |
| 17 | GR-276 | `b2c.details[0]` | **CLEARED** (L→S-p) | RETAIL. Optional precision (not counted): `'Retail receipts from fiscal devices (cash registers) are sent to myDATA through the tax authority’s esend system, for receipts issued from 1 November 2024.'` | S, RETAIL |
| 18 | GR-278 | `b2g.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['EN 16931 (Peppol BIS Billing 3.0)']`. GR_EC: "Peppol BIS Billing CIUS 3.0 is used in Greece"; it names no separate Greek CIUS. | O, GR_EC |
| 19 | GR-279 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'Certified providers on the Peppol network, or the tax authority’s timologio application; invoices reach the public body through the National Interoperability Centre (KE.D)'`. GR_EC: "receiving eInvoices through certified service providers on the Peppol network … directs invoices through the National Interoperability Centre (KE.D)"; "expanded the functionality of its 'timologio' application to allow interoperability with the systems developed by the General Secretariat of Information Systems for Public Administration". | O, GR_EC |

### C. `src/others.js` → `GR`: national fields

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 20 | GR-286 | `national[0]` | **CLEARED** (L→O; QR S) | GR_EC: the platform "assigns a unique registration number (MARK) to each transmitted document". A1112: the QR code must contain the MARK; printouts show issue time, MARK and QR code. Optional: `basis: 'myDATA (AADE); decision A.1112/2025'`. The example value is illustrative (MARK length not checked). | O, GR_EC |

### D. `src/others.js` → `GR`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 42 | GR-287 | `sources[0]` | **CLEARED WITH EDIT** (S only) | Title at the exact URL (DT3009); host 403. Change `type: 'O'` to `type: 'S'`. | S, DT3009 |
| 43 | GR-288 | `sources[1]` | **CLEARED WITH EDIT** (S only) | Title at the exact URL (FAQ); host 403. Change `type: 'O'` to `type: 'S'`. | S, FAQ |
| 44 | GR-289 | `sources[2]` | **CLEARED** (S→O) | Opened, 200. Caution: second-phase dates out of date (focus 1). | O, GR_EC |
| 45 | GR-290 | `sources[3]` (KPMG) | **CLEARED WITH EDIT** (replace) | `{ title: 'ΑΑΔΕ Δελτίο Τύπου 17/02/2026: Μετάθεση προθεσμιών για την υποχρεωτική ηλεκτρονική τιμολόγηση', url: 'https://www.aade.gr/sites/default/files/2026-02/dt_17.02.2026.pdf', type: 'S' }` | S, A1044 release |
| 46 | GR-291 | `sources[4]` (Comarch) | **CLEARED WITH EDIT** (replace) | `{ title: 'Απόφαση Α.1044/2026 (AADE)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1044-17-02-2026', type: 'S' }` | S, A1044 |
| 47 | GR-292 | `sources[5]` (Taxheaven) | **CLEARED WITH EDIT** (replace) | `{ title: 'Απόφαση Α.1197/2026 (AADE)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026', type: 'S' }` | S, A1197 |

Paste-ready GR block (rows 6, 15, 18, 19, 42, 43, 45 to 47; other fields unchanged):

```js
    b2b: { status: 'mandatory', headline: 'B2B e-invoicing is mandatory: large businesses since 2 March 2026, all other businesses since 2 November 2026.', details: ['Large businesses are those with revenue above €1 million in 2023. For all others the start was moved from 1 October to 2 November 2026 (decision A.1197/2026), and a transition period runs until 31 January 2027; from 1 February 2027 only a certified provider or the tax authority’s applications may be used.', 'Invoices are issued through a certified e-invoicing provider or the tax authority’s free applications (timologio or myDATAapp), and their data goes to the myDATA platform.', 'The mandate also covers B2B sales to customers outside the EU.'], formats: ['EN 16931 (format set by Ministerial Decision 1017/2020)'], channel: 'Certified providers, or the timologio and myDATAapp applications' },
    b2g: { status: 'mandatory', headline: 'Mandatory for contracts over EUR 2,500, phased in for award procedures begun from 13 September 2023, 1 January 2024 or 1 June 2024, depending on the authority.', details: [], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'Certified providers on the Peppol network, or the tax authority’s timologio application; invoices reach the public body through the National Interoperability Centre (KE.D)' },
    changes: [{ date: '2026-09-30', summary: 'Decision A.1197/2026 (Government Gazette B 5905/30.09.2026) moved the start of the second phase from 1 October to 2 November 2026. A transition period runs to 31 January 2027 (AADE press release of 30 September 2026).', type: 'S', source: 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026' }],
    sources: [
      { title: 'ΑΑΔΕ Δελτίο Τύπου 30/09/2026 (new deadlines for mandatory e-invoicing)', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf', type: 'S' },
      { title: 'Mandatory electronic invoicing: frequently asked questions (AADE)', url: 'https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers', type: 'S' },
      { title: 'eInvoicing in Greece (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108887/eInvoicing+in+Greece', type: 'O' },
      // The KPMG, Comarch and Taxheaven pages were replaced by AADE pages (CV-GR rows 45 to 47).
      { title: 'ΑΑΔΕ Δελτίο Τύπου 17/02/2026: Μετάθεση προθεσμιών για την υποχρεωτική ηλεκτρονική τιμολόγηση', url: 'https://www.aade.gr/sites/default/files/2026-02/dt_17.02.2026.pdf', type: 'S' },
      { title: 'Απόφαση Α.1044/2026 (AADE)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1044-17-02-2026', type: 'S' },
      { title: 'Απόφαση Α.1197/2026 (AADE)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026', type: 'S' },
    ],
```

Set `lastReviewed: '2026-12-09'` on the GR profile when the block is applied. No timeline date changes, so timeline tests are not affected. The `b2g.status` headline is out of scope and is not changed here (section H).

### E. `src/checklists.js` → `GR` and `src/timeline.js` → `gr-2026`

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 9 | GR-293 | `gr-1` | **CLEARED WITH EDIT** (O + S-p) | `{ id: 'gr-1', text: 'Issue e-invoices through a certified provider, timologio or myDATAapp.', who: 'Businesses with revenue above €1 million in 2023', scope: 'b2b', deadline: '2026-03-02', checked: true, check: { type: 'S', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1044-17-02-2026', checked: '2026-12-09', ref: 'CV-GR row 9', also: { type: 'O', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108887/eInvoicing+in+Greece', checked: '2026-12-09', ref: 'CV-GR row 9 (2 March 2026 and €1 million)' } }, source: 'AADE decision A.1128/2025, as amended by A.1044/2026' },` |
| 10 | GR-294 | `gr-2` | **CLEARED** (S-p) | Add `check: { type: 'S', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026', checked: '2026-12-09', ref: 'CV-GR row 10' }`. Text, who, deadline and source stand. |
| 11 | GR-295 | `gr-3` | **CLEARED** (S-p, medium) | DT3009 (two extracts) with FAQ (gradual period ends 31.01.2027). Replace the GV4-2 check: `check: { type: 'S', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf', checked: '2026-12-09', ref: 'CV-GR row 11' }`. |
| 7 | GR-768 | `gr-2026` | **CLEARED WITH EDIT** (O + S-p) | Text stands. The node source was never opened (aade.gr 403): `source: { label: 'AADE press release, 30 September 2026', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf', type: 'S', conf: 'medium' }, checked: '2026-12-09', verifiedBy: 'CV-GR row 7 (2 March 2026 O on the Commission page; 2 November 2026 and 31 January 2027 S-p)'`. |

### F. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 33 | GR-1187 | `PORTALS.GR` | **CLEARED** (S) | Title "One Stop Shop (OSS)" at the exact URL https://www.aade.gr/en/oss (OSSP); host 403. No change; `PORTAL_CHECK.GR` stays `'S'`. The researcher's NOT FOUND is overturned. |
| 34 | GR-1303 | `food.GR` | **NOT YET CHECKED** | Focus 8. TEDB 2026/01/01 only; no 2026 official source opened. No cell. |
| 35 | GR-1304 | `restaurant.GR` | **NOT YET CHECKED** | As row 34. ANNEX3 (to November 2025) and TEDB agree on 13% excluding alcoholic drinks; not dated 2026. |
| 36 | GR-1305 | `books.GR` | **NOT YET CHECKED** | As row 34. |
| 37 | GR-1306 | `medicines.GR` | **NOT YET CHECKED** | As row 34. |
| 38 | GR-1307 | `air.GR` | **NOT YET CHECKED** | As row 34; TEDB has no air-specific row. |
| 39 | GR-1308 | `transport.GR` | **NOT YET CHECKED** | As row 34. |
| 40 | GR-1309 | `accommodation.GR` | **NOT YET CHECKED** | As row 34. |
| 41 | GR-1310 | `culture.GR` | **NOT YET CHECKED** | As row 34. |

Product records: none. The products.js header comment ("CY and GR have none at all") stays true.

### G1. `src/legal.js` → `gr`

All rows: `checked: '2026-12-09'`, `checkType: 'S'` unless noted (every Greek legal source is on a blocked host). Rows 22 to 32 were "(Not yet checked)", so each one I fill is **CLEARED WITH EDIT**.

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 21 | GR-991 | `main` | **CLEARED** (S-p) | VATCODE: title at the exact URL and "ΦΕΚ Α' 162/11-10-2024" in two AADE extracts. Set `checked: '2026-12-09', checkType: 'S'`. Note edit: the AADE 2026 text URL in the note (`2026-04/n.5144_2024.pdf`) was not found by me; replace it with `note: 'Gazette text of 2024; amended since (for example by ν. 5222/2025). Codified texts: AADE (to 31.12.2024) and the Ministry of Finance (to ν. 5259/2025).'` |
| 22 | GR-992 | `content` | **CLEARED WITH EDIT** (S-q) | `content: { art: 'art. 9 ν. 4308/2014 (Greek Accounting Standards: mandatory invoice content); e-invoices issued through a provider also show the issue time, the MARK and a QR code (AADE decision A.1112/2025)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },` |
| 23 | GR-993 | `deadline` | **CLEARED WITH EDIT** (S-q) | `deadline: { art: 'art. 11 ν. 4308/2014 (no later than the 15th day of the month after delivery or dispatch of the goods or completion of the service; other rules for continuing supplies)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },` |
| 24 | GR-994 | `simplified` | **CLEARED WITH EDIT** (S-q; article S-p, medium) | `simplified: { art: 'art. 10 ν. 4308/2014 (amount up to €100, or a document under art. 8(3); amended by ν. 5222/2025)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },` The researcher's "VAT Code … article number not yet found" is replaced (focus 5). |
| 25 | GR-995 | `retention` | **CLEARED WITH EDIT** (S-q; article S-p, medium) | `retention: { art: 'art. 7 ν. 4308/2014 (accounting records kept for the longer of five years from the end of the period or the time set by other legislation)', url: 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf', checked: '2026-12-09', checkType: 'S' },` Researcher NOT FOUND → cleared. |
| 26 | GR-996 | `einvoice` | **CLEARED WITH EDIT** (S-q; ViDA basis O) | `einvoice: { art: 'art. 14(1) ν. 4308/2014; decision A.1128/2025, as amended by A.1044/2026 and A.1197/2026, sets the scope and start dates of mandatory B2B e-invoicing (transposing Art. 1(2) and (3) of Directive (EU) 2025/516)', url: 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1128-15-09-2025', checked: '2026-12-09', checkType: 'S' },` Focus 4. |
| 27 | GR-997 | `reverse` | **NOT YET CHECKED** | One paraphrase names art. 40 of the VAT Code (liable persons, including the recipient in listed cases); no verbatim text. Leave empty. |
| 28 | GR-998 | `rates` | **CLEARED WITH EDIT** (O for rates; Annex III S-q) | `rates: { art: '24% standard; 13% for the goods and services in Annex III of the VAT Code, 6% for items listed there; 17% on Leros, Lesvos, Kos, Samos and Chios (TEDB, situation 1 January 2026; article number not yet checked)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },` TEDB rows: STANDARD 24.0; Reduced 13.0 and 6.0; Reduced 17.0 "The Aegean Islands of Leros, Lesvos, Kos, Samos and Chios (L. 4811/2021 and Ministerial Decision A 1150/2021)"; all 2026/01/01. |
| 29 | GR-999 | `oss` | **NOT YET CHECKED** | One AADE paraphrase names art. 57 for the Union scheme; not cleared (focus 6). |
| 30 | GR-1000 | `smallbiz` | **CLEARED WITH EDIT** (S-p) | `smallbiz: { art: 'art. 44α (exemption where turnover does not exceed €10,000 in the current and the previous calendar year; ends from the transaction that exceeds it; invoices say "Χωρίς Φόρο Προστιθέμενης Αξίας – Απαλλαγή μικρών επιχειρήσεων")', url: 'https://www.aade.gr/sites/default/files/2026-01/FAQs_eidiko_kathestos_mikrwn_epixeir.pdf', checked: '2026-12-09', checkType: 'S' },` Researcher NOT FOUND → cleared. |
| 31 | GR-1001 | `reporting` | **CLEARED WITH EDIT** (O) | `reporting: { art: 'myDATA real-time reporting of income and expense data (base decision A.1138/2020, not opened); VAT returns pre-filled from myDATA data since 1 January 2024 (decision A.1020/2024)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108887/eInvoicing+in+Greece', checked: '2026-12-09', checkType: 'O' },` GR_EC: "the myDATA digital platform of IAPR, monitors all income/expenses transactions"; "On 6 February 2024 the Ministerial Decision A. 1020/2024 was published and, as of January 1, 2024, the VAT return forms are pre-filled". A.1138/2020: A1044 extract (S). |
| 32 | GR-1002 | `penalties` | **CLEARED WITH EDIT** (S-q) | `penalties: { art: 'Not issuing a required e-invoice counts as not issuing an invoice; Tax Procedure Code (ν. 5104/2024) penalties apply (AADE circular E.2004/2026; article and amounts not yet checked)', url: 'https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers', checked: '2026-12-09', checkType: 'S' },` Focus 7. |

Add a comment above the `gr` topics: `// Country verification GR (CV-GR rows 21 to 32, 9 December 2026, type S except rates and reporting: aade.gr returns 403, et.gr and minfin.gov.gr refuse the proxy). reverse and oss not yet checked.` No `NO_RECORD` change.

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification GR (docs/country-verify/gr-verified.md), checked 9 December 2026.
// O = opened (the Commission page); S = search extract (aade.gr returns HTTP 403 "Access Denied"; api.et.gr,
// minfin.gov.gr and gsis.gr refuse the proxy). The Commission page is out of date for the second B2B phase.
const GR_EC = `${EC}467108887/eInvoicing+in+Greece`;
const GR_DT = 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf';
const GR_FAQ = 'https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers';
const GR_A1197 = 'https://www.aade.gr/egkyklioi-kai-apofaseis/1197-30-09-2026';
const GR_A1044 = 'https://www.aade.gr/egkyklioi-kai-apofaseis/mydata-diataxeis/1044-17-02-2026';
const GR_N4308 = 'https://www.aade.gr/sites/default/files/2022-02/n4308_2014.pdf';
const cvgr = (type, url, row) => recAt(type, url, `CV-GR row ${row}`, '2026-12-09');
const CV_GR = { GR: {
  'b2b.status': cvgr('S', GR_A1197, '1 (2 March 2026 O on the Commission page)'), simplified: cvgr('S', GR_N4308, 8),
  'timeline[0]': cvgr('O', GR_EC, '2 (replaces the GV4-1 row 20 reading)'), 'timeline[1]': cvgr('O', GR_EC, 3),
  'timeline[2]': cvgr('S', GR_A1197, 4), 'timeline[3]': cvgr('S', GR_DT, 5), 'changes[0]': cvgr('S', GR_A1197, '6 (as edited)'),
  'b2b.details[0]': cvgr('S', GR_DT, 12), 'b2b.details[1]': cvgr('O', GR_EC, '13 (myDATAapp S)'), 'b2b.details[2]': cvgr('O', GR_EC, 14),
  'b2b.formats': cvgr('O', GR_EC, '15 (as edited)'), 'b2b.channel': cvgr('S', GR_FAQ, 16),
  'b2c.details[0]': cvgr('S', 'https://www.aade.gr/deltia-typoy-anakoinoseis/deltio-typoy-20122024-0', 17),
  'b2g.formats': cvgr('O', GR_EC, '18 (as edited)'), 'b2g.channel': cvgr('O', GR_EC, '19 (as edited)'),
  'national[0]': cvgr('O', GR_EC, '20 (QR code S, A.1112/2025)'),
  'sources[0]': cvgr('S', GR_DT, '42 (as edited)'), 'sources[1]': cvgr('S', GR_FAQ, '43 (as edited)'), 'sources[2]': cvgr('O', GR_EC, 44),
  'sources[3]': cvgr('S', 'https://www.aade.gr/sites/default/files/2026-02/dt_17.02.2026.pdf', '45 (as edited)'),
  'sources[4]': cvgr('S', GR_A1044, '46 (as edited)'), 'sources[5]': cvgr('S', GR_A1197, '47 (as edited)'),
} };
// add CV_GR to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_GR]
```

- Apply each text edit together with its record. CV_GR adds records for keys already in `ITEMS.GR` (`b2b.status`, `timeline[1]` to `timeline[3]`, `changes[0]`); `checkOf` reads the record first, so ITEMS.GR can stay as it is. GV4-1 `b2c.status` and `b2g.status` (rows 19, 20) are kept.
- `STATUS_TYPE.GR`: leave unset ('S'), since the 2 November date rests on S. Set `STATUS_CHECKED.GR = '2026-12-09'` (row 1).
- With these records every GR timeline date has a check: `profileCheck('GR', 4)` gives `datesChecked: true`, `checkType: 'mixed'`.
- `PORTALS.GR` (row 33): no change; `PORTAL_CHECK.GR` stays `'S'`. Legal rows: section G1. Checklists and the timeline node: section E. No product cells or records.

---

## H. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| GR-268 | `standardRate` | Stands. TEDB (O, 2026-12-09): STANDARD 24.0, `situationOn` 2026/01/01. |
| GR-275 | `b2c.status` | Stands. GR_EC: "There is no business-to-consumer (B2C) mandate." |
| GR-277 | `b2g.status` | Stands as far as it goes, but stops at the 2024 contract stage. Suggested headline for the COO (not counted): `'Mandatory for contracts over EUR 2,500 (award procedures begun from 13 September 2023, 1 January 2024 or 1 June 2024, depending on the authority) and, since 1 September 2025, for all General Government expenditure over EUR 2,500.'` GR_EC (O) B2G section; B2G_MF (S). |

---

## Pro version facts (Greece)

Only what official sources show. "O" = opened by me; "S-q" = verbatim or exact-phrase search extract; "S-p" = two official extracts that agree. The researcher's details I could not find myself are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | Who is in scope, and when | **CLEARED** (O + S-p) | "Domestic and non-EU B2B invoices must be e-invoices: from 2 March 2026 for businesses with gross revenue above €1,000,000 in the 2023 income tax return, and from 2 November 2026 for all others." GR_EC (O) for 2 March, €1 million and non-EU scope; A1128, DT3009, FAQ, E2004, A1197 (S-p). |
| P1.2 | Postponements | **CLEARED** (S-p) | "First period: first set for 2 February 2026 (A.1128/2025), moved to 2 March 2026 (A.1044/2026 of 17 February 2026). Second period: first set for 1 October 2026, moved to 2 November 2026 (A.1197/2026, Government Gazette B 5905/30.09.2026)." A1128 release title; A1044; A1197. |
| P1.3 | Gradual-application periods | **CLEARED** (S-p) | "During 2 March to 3 May 2026 (first period) and 2 November 2026 to 31 January 2027 (second period) businesses may meet the obligation gradually, still using the other ways of issue and transmission in parallel." A1044 and its release; DT3009; FAQ. Do not use GR_EC's "ends on 31 December 2026". |
| P1.4 | From 1 February 2027 | **CLEARED** (S-p, medium) | "From 1 February 2027 domestic B2B, B2G and non-EU invoices are issued and sent to myDATA only through a certified e-invoicing provider or AADE's timologio or myDATAapp applications." DT3009 (two extracts); FAQ. |
| P1.5 | Legal basis | **CLEARED** (S-q; O) | "Art. 14(1) of Law 4308/2014 (Greek Accounting Standards), implemented by decision A.1128/2025 as amended; the mandate follows the transposition of Art. 1(2) and (3) of Directive (EU) 2025/516." A1128 subject line (S-q); GR_EC (O). |
| P2.1 | Channels | **CLEARED** (O; S-p) | "Accredited e-invoicing service providers, or AADE's free applications: timologio (web) and myDATAapp (mobile, Android and iOS). Business software (ERP, accounting) is not an accepted way to issue the invoice itself." GR_EC (O) for providers and timologio; MYAPP, FAQ (S-p). |
| P2.2 | Start declaration | **Not cleared** | The researcher's "Δήλωση Έναρξης Ηλεκτρονικής Έκδοσης Στοιχείων" duty for provider users with effect from 2/11/2026, and the exemption for timologio/myDATAapp-only users, came to me in one paraphrase of DT3009 and one of A1044. Not used. |
| P3.1 | MARK and QR code | **CLEARED** (O; S) | "Once the data reaches myDATA and passes its checks, the platform assigns a unique registration number (MARK). Documents issued through a provider carry a QR code that contains the MARK, and printouts show the issue time, the MARK and the QR code (decision A.1112/2025, Government Gazette B 4206/1.8.2025)." GR_EC (O); A1112 (S, one document, several extracts). **Not cleared:** the MARK's length, the UID SHA-1 field list, the credit-note "συσχετιζόμενος ΜΑΡΚ" rule. |
| P4.1 | B2B format | **CLEARED** (O) | "EN 16931:2017-compliant; the B2B format is set by Ministerial Decision 1017/14.02.2020 (Government Gazette B' 457)." GR_EC. **Not cleared:** the myDATA API documentation versions (titles only). |
| P4.2 | B2G | **CLEARED** (O) | "Peppol BIS Billing 3.0. Invoices go through certified providers on the Peppol network to the National Interoperability Centre (KE.D), the single access point, which routes them to GovERP, e-PDE, EDIT or the authority's own ERP. AADE's timologio is interoperable with these systems." GR_EC. |
| P4.3 | B2G dates | **CLEARED** (O) | "Public contracts over €2,500 with award procedures begun from 13 September 2023, 1 January 2024 or 1 June 2024 by type of authority (JMD 52445 EX 2023); all General Government expenditure over €2,500 from 1 September 2025." GR_EC (B2G section); B2G_MF (S). Do not quote GR_EC's "1/9/2023" (status section). |
| P5.1 | Invoice rules (ν. 4308/2014) | **CLEARED** (S-q) | "Content: art. 9. Simplified invoice up to €100: art. 10. Issue by the 15th day of the month after delivery or completion: art. 11. Records kept five years from the end of the period, or longer if other law requires: art. 7." N4308. Art. 10 and art. 7 numbers: medium. |
| P5.2 | Retail | **CLEARED** (S-p) | "Retail takings from fiscal devices issued from 1 November 2024 are sent to myDATA through the fiscal-device system (esend)." RETAIL. |
| P5.3 | VAT returns | **CLEARED** (O) | "VAT return forms are pre-filled from myDATA data as of 1 January 2024 (decision A.1020/2024)." GR_EC. |
| P5.4 | Penalties | **Partly cleared** | Cleared (S-q): "Not issuing an e-invoice is treated as not issuing an invoice, and the Tax Procedure Code penalties for that infringement apply." FAQ; E2004. **Not cleared:** "50% of the VAT" (one circular only) and the article (art. 57 ν. 5104/2024, one paraphrase). |
| P5.5 | Small businesses | **CLEARED** (S-p) | "VAT exemption where turnover does not exceed €10,000 in the current and the previous calendar year (VAT Code art. 44α); exceeding it moves the business to the normal regime from that transaction; invoices say 'Χωρίς Φόρο Προστιθέμενης Αξίας – Απαλλαγή μικρών επιχειρήσεων'." SMB. |

Pro totals: 15 rows: 13 cleared, 1 partly cleared (P5.4), 1 not cleared (P2.2).

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 17 | GR-269, 270, 271, 272, 274, 276, 280, 281, 282, 283, 284, 286, 289, 294, 295, 991, 1187 |
| CLEARED WITH EDIT | 20 | GR-273, 278, 279, 285, 287, 288, 290, 291, 292, 293, 768, 992, 993, 994, 995, 996, 998, 1000, 1001, 1002 |
| REJECTED | 0 | – |
| NOT YET CHECKED | 10 | GR-997 (reverse charge), GR-999 (OSS article), GR-1303 to 1310 (product cells) |

17 + 20 + 10 = 47 in-scope ledger items (GR-268, 275, 277 are O and out of scope).

Evidence: of the 17 cleared, 6 are O (GR-271, 272, 281, 282, 286, 289) and 11 are S. Of the 20 edits, 5 are O (GR-273, 278, 279, 998, 1001) and 15 are S.

**GR verified: 37 cleared (11 O, 26 S), of which 20 cleared with edit; 0 rejected; 10 still not yet checked.**

(In the DE format: 17 cleared (6 O, 11 S), 20 cleared with edit, 0 rejected, 10 still not yet checked.)

Researcher findings I changed:
- GR-995 (retention), GR-1000 (small business), GR-1187 (OSS portal): NOT FOUND → cleared.
- GR-290, GR-291: NOT FOUND (non-official) → replaced by AADE pages (A.1044/2026 and its release).
- GR-280 / GR-994: the €100 simplified invoice is art. 10 ν. 4308/2014 (amended by ν. 5222/2025), not the VAT Code.
- GR-996: the statutory basis is art. 14(1) ν. 4308/2014 (A1128 subject line); the researcher had "statutory article not yet checked".
- GR-1002: the researcher's text is kept, but without the Tax Procedure Code article.
- GR-285: `type: 'O'` → `'S'`; the decision moves the date, and the transition end is cited to the release.
- GR-768: node source `type: 'O'` → `'S'`.
- GR-281 / GV4-1 row 20: "2023–2025" is supported (O). GV4-1 row 20's "last phase is 2024" missed the 1 September 2025 stage on the same page.

## Still open

1. **aade.gr** (HTTP 403 Akamai): upgrade every AADE fact to O (DT3009, FAQ, A1197, A1044, A1128, A1112, ν. 4308/2014, ANNEX3, OSS page). Read the A.1198/2026 Gazette copy (focus 9).
2. **GR-997 / GR-999:** VAT Code articles for reverse charge (lead: art. 40) and the OSS schemes (lead: art. 57, Union scheme). Need verbatim text from the Gazette or the AADE or MoF codification.
3. **Product cells GR-1303 to 1310:** need an official source dated 2026 (TEDB still at 2026/01/01; Annex III codified to November 2025).
4. **Penalty amounts:** E.2004/2026 text (50% of VAT; art. 57 ν. 5104/2024) and the article for not issuing an invoice.
5. **Commission page:** do not cite its "1 October 2026", "31 December 2026" or "1/9/2023" sentences (focus 1 and 2).
6. **b2g.status (GR-277, out of scope):** consider the 1 September 2025 stage (section H).
