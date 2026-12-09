# SK Slovakia: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for SK. I shared no notes with the researcher and did not read the researcher's saved copies (`sk/*.txt`, `sk/*.json`).
Input:
- `docs/country-verify/sk-research.md` (41 ledger items, finished 9 December 2026).
- The 43 SK items in `docs/verification-ledger.json`. 41 are S or L and in scope. SK-622 (standard rate) and SK-630 (b2c.status) are O and out of scope; I re-read them in passing (section H) and they stand.
- The current text in `src/others.js` (`SK`), `src/legal.js` (`sk`, and `NO_RECORD` 'sk.main'), `src/timeline.js` (`sk-2027`), `src/oss.js` (PORTALS.SK), `src/products.js` (six SK cells with PR-B records) and `src/verified.js` (ITEMS.SK, RECORDS.SK from `ec()` row 38, STATUS_CHECKED.SK '2026-11-29'). SK has no entries in `src/checklists.js`. The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 41). Records use `ref: 'CV-SK row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/skv/`).
- **Blocked hosts.** I tried each Slovak government host once. Refused by the proxy with `CONNECT tunnel failed, response 403`: www.financnasprava.sk (the eFaktúra page, the FAQ PDF of 20 November 2026, the news item `_novela-dph-efak-ts`), podpora.financnasprava.sk, peppol.financnasprava.sk, static.slov-lex.sk, www.nrsr.sk, www.mfsr.sk, www.slovensko.sk, and vat-one-stop-shop.ec.europa.eu. **www.slov-lex.sk** answers 200 but serves a JavaScript application: only the `<title>`, the `canonical` link and the JSON-LD `name` can be read. I did not fetch its scripts, call its API gateway, change the user agent, or use another fetcher on any blocked host. For them I used web-search extracts only (type **S**).
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase search that returns the official page, or a quoted fragment of it) or on two independent official extracts that agree (S-p, medium). Many extracts are summaries written by the search tool; one summary alone clears nothing. Press, vendor and adviser pages (podnikajte.sk, teraz.sk, sita.sk, reporter24.sk, epravo.sk, pravnenoviny.sk, vatupdate.com, fiscal-requirements.com, peppol.org, Big Four pages) were leads only.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| SK_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108899/eInvoicing+in+Slovakia | 200 (172 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED Last updated: Oct 14, 2026 17:41". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | My own request: all member states, `dateTo` 2026/12/09. HTTP 200, 5.0 MB, 58 result groups. 15 SK rows, all `situationOn` 2026/07/01. |
| SL_222 | https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2004/222/20260101 (also …/2004/222/ and …/2004/222/20270101) | 200, JavaScript shell. `<title>222/2004 Z. z. Zákon o dani z pridanej hodnoty \| Slov-Lex</title>`. All three requests give `canonical` …/2004/222/**20260101**. |
| SL_385 | https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/ | 200, shell. Title: "385/2025 Z. z. Zákon, ktorým sa mení a dopĺňa zákon č. 222/2004 Z. z. o dani z pridanej hodnoty v znení neskorších predpisov a ktorým sa menia a dopĺňajú niektoré zákony". |
| SL_384 | https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/384/ | 200, shell. Title: "384/2025 Z. z. Zákon o evidencii tržieb a o zmene a doplnení niektorých zákonov". |
| SL_215 | https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2019/215/ | 200, shell. Title: "215/2019 Z. z. Zákon o zaručenej elektronickej fakturácii a centrálnom ekonomickom systéme a o doplnení niektorých zákonov". |

Search extracts (type S; hosts refuse the proxy). "Exact" means an exact-phrase query returned that official page.

| Tag | URL | What the extract gives |
|---|---|---|
| FS_EF | https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-faktura | Listed at the exact URL (title "Finančná správa") in a search limited to financnasprava.sk. |
| FAQ1120 | https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf | Listed at the exact URL, title "9/DPH/2025/IM Najčastejšie otázky a odpovede k eFaktúre". Summary: sending an e-invoice other than by the delivery service needs the recipient's consent (§ 85o(2)); then neither supplier nor customer must report the data. Other versions listed: 2026.11.04, 2026.11.10, 2026.09.15 and others. |
| ZOZNAM | https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Podnikatelia/Dan_z_pridanej_hodnoty/efaktura/2026/2026.11.25_zoznam_cert.pdf | **Exact** "zoznam certifikovaných poskytovateľov doručovacej služby": title "ZOZNAM CERTIFIKOVANÝCH POSKYTOVATEĽOV DORUČOVACEJ SLUŽBY PRE ELEKTRONICKÚ FAKTURÁCIU PÔSOBIACICH NA ÚZEMÍ SLOVENSKEJ REPUBLIKY" (also versions 2026.11.05, 2026.08.17, 2026.07.30). **S-q.** |
| NEWS | https://www.financnasprava.sk/sk/pre-media/novinky/archiv-noviniek/detail-novinky/_novela-dph-efak-ts | Title "Novela zákona o DPH uľahčuje zavádzanie eFaktúry a …". Summaries only, and they disagree with each other (see focus 1). |
| INFO126 | https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Dane/Novinky_leg/Nepriame_dane/2026/2026.01.14_001_DPH_2026_I.pdf | "1/DPH/2026/I Informácia k novele". Summary: fine up to 10 000 eur for the reporting duty, 100 000 eur if repeated; transitional duty 1 January 2027 to 30 June 2030. One official summary only. |
| P227408 | https://podpora.financnasprava.sk/227408-N%C3%A1le%C5%BEitosti-fakt%C3%BAry | **Exact** phrase query returns it; quoted: "Náležitosti, ktoré musí obsahovať faktúra stanovuje § 74 ods. 1 zákona o DPH." **S-q.** |
| P677075 | https://podpora.financnasprava.sk/677075-Vyhotovenie-fakt%C3%BAry-platite%C4%BEom | Quoted: "Podľa ustanovenia § 73 zákona o DPH faktúra musí byť vyhotovená do 15 dní odo dňa dodania tovaru alebo služby." **S-q.** |
| P149740 | https://podpora.financnasprava.sk/149740-S%C3%BAhrnn%C3%A1-fakt%C3%BAra | **Exact** "do 15 dní od skončenia kalendárneho mesiaca" returns it; quoted: "táto súhrnná faktúra môže pokrývať najviac obdobie kalendárneho mesiaca". **S-q.** |
| P903288 | https://podpora.financnasprava.sk/903288-Pripadnutie-lehoty-na-vyhotovenie-fakt%C3%BAry-na-v%C3%ADkend | Quoted: "lehota na vyhotovenie faktúry sa nepovažuje za dodržanú, ak platiteľ vyhotoví faktúru po 15. dni odo dňa dodania tovaru alebo služby z dôvodu, že 15. deň pripadol na deň pracovného pokoja". |
| P804707 | https://podpora.financnasprava.sk/804707-Uchov%C3%A1vanie-fakt%C3%BAr | **Exact** "10 rokov nasledujúcich po roku, ktorého sa týkajú" and **exact** "Uchovávanie faktúr upravuje § 76" both return it (title "Platiteľ je povinný uchovávať:"). **S-q.** |
| P405217 | https://podpora.financnasprava.sk/405217-Pokladni%C4%8Dn%C3%BD-doklad-z-pokladnice-e-kasa-klient (and 574000) | Summary: a receipt from an e-kasa client cash register is a simplified invoice where the price including VAT is not more than 400 eur. |
| SL384PDF | https://static.slov-lex.sk/pdf/SK/ZZ/2025/384/ZZ_2025_384.pdf | Returned for the exact phrase "cena tovaru alebo služby vrátane dane nie je viac ako 400 eur". With P405217: **S-p** (medium). |
| EKASA | https://www.financnasprava.sk/sk/podnikatelia/dane/ekasa/erp; 1/ZoET/2025/I (…/Novinky_leg/Ostatne/2025/2025.12.19_001_ZoET_2025_I.pdf); podpora 679547 | Quoted: "S účinnosťou od 01. januára 2026 sa povinnosť používať pokladnicu eKasa vzťahuje na všetky služby uvedené v štatistickej klasifikácii ekonomických činností okrem výnimiek definovaných v ustanovení § 3 ods. 2 písm. b) zákona o evidencii tržieb." Act 384/2025 approved 3 December 2025, in force 1 January 2026. **S-p.** |
| P262148 | https://podpora.financnasprava.sk/262148-Uplat%C5%88ovanie--69-ods-12-p%C3%ADsm-j-z%C3%A1kona-o-DPH-v-pr%C3%ADpade-spr%C3%A1vcov-bytov%C3%BDch-domov | **Exact** "§ 69 ods. 12 písm. j)": title "Uplatňovanie § 69 ods. 12 písm. j) zákona o DPH v prípade správcov bytových domov". FS guidance 2015.12.08_MP_stavebn_prac.pdf and 2018.01.04_MP_stav_prace.pdf: section F of the CPA; only between VAT payers. **S-q.** |
| FS_REG | https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/registracna-povinnost-pre-dph | Quoted: "S účinnosťou od 1. januára 2025 sa hodnota bez dane dodaných tovarov a služieb započítavaných do obratu pre účely povinnej registrácie pre daň z pridanej hodnoty upravila na sumu 50 000 eur."; "Ak však obrat zdaniteľnej osoby presiahne sumu 62 500 eur, zdaniteľná osoba sa stáva platiteľom momentom dodania tovaru alebo služby, ktorým presiahla hranicu 62 500 eur." **S-q.** |
| FS_KV | https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/kontrolny-vykaz-dph; podpora 027037 | Quoted: "Platiteľ je povinný podať kontrolný výkaz elektronickými prostriedkami za každé zdaňovacie obdobie, za ktoré je povinný podať daňové priznanie, a to do 25 dní po skončení zdaňovacieho obdobia." § 78a in the summary. **S-p.** |
| FS_ALL | search limited to financnasprava.sk (FS_EF, the 26 August 2026 manual, press releases of 11 Dec 2025 and 7 Apr 2026) | Summaries: e-invoicing mandatory from 1 January 2027 for domestic B2B and B2G; non-payers must be able to receive; delivery through certified "Digitálny poštár" providers listed on the FS portal; voluntary joining "from May 2026". |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.financnasprava.sk, podpora.financnasprava.sk, peppol.financnasprava.sk | proxy 403 |
| static.slov-lex.sk | proxy 403 |
| www.slov-lex.sk | 200, JavaScript shell (title, canonical and JSON-LD name only) |
| www.nrsr.sk, www.mfsr.sk, www.slovensko.sk | proxy 403 |
| vat-one-stop-shop.ec.europa.eu | proxy 403 |
| ec.europa.eu (Digital Building Blocks, TEDB) | **works** |
| eur-lex.europa.eu | not needed; not tried |

## Focus checks (answers first)

1. **SK-626: penalty grace period end date (REJECTED; end date unresolved).** No official text I could find gives the end date verbatim. Official extracts of NEWS are search summaries and contradict each other: one gives "28 June 2027", another says "six-month tolerance period … from June 2027" in the same breath. A non-official copy of the FS news (reporter24.sk, 8 December 2026) reads "počas prvého polroka 2027" (during the first half of 2027). The 30 June 2027 date appears only in press and vendor pages describing the bill (print 1454) and in the researcher's summary of draft-stage FS slides. My exact-phrase searches for "28. júna 2027" and for the NEWS sentences returned no official page. That parliament **approved** the amendment rests on one official summary (NEWS) plus press (sita.sk, reporter24.sk); the nrsr.sk and mfsr.sk pages are blocked, and the MF release "NR SR schválila novelu zákona o DPH" seen in search is undated and names no print. So the current text ("still in parliament", "until 30 June 2027") is out of date and its date is unproven, and no replacement can be cleared. Suggested wording (not cleared, no record) is in section B. **Do not publish either 28 June or 30 June 2027.**
2. **SK-625: Peppol is the default channel, not the only one (CLEARED WITH EDIT, O).** SK_EC: "Slovakia has adopted a two-track solution supporting Peppol BIS 3.0 eInvoices with simultaneous e-reporting and other formats compliant with the European standard. Those businesses using the second track are not obliged to report data from eInvoices. It is intended to introduce obligatory e-reporting from the second track solution as of 1 July 2030."; "If the supplier and the consumer agree on another transmission channel for the eInvoice, the e-reporting obligation will not apply to this transaction."; "Each taxable person and non-taxable legal entity will be required to ensure the capability to receive eInvoices through the Peppol eDelivery service, even if the supplier and consumer have agreed on a transmission channel for eInvoices other than the Peppol eDelivery service." FAQ1120 (S, summary) agrees: consent of the recipient (§ 85o(2)), then no reporting. "Certified" is S-q (ZOZNAM title). Do **not** cite SK_EC's sentence "From 1 January 2030, the e-reporting obligation will apply to those VAT payers will transmit eInvoices via Peppol"; every other passage gives 2027.
3. **sk.main (SK-1051) (CLEARED WITH EDIT, O, medium).** Title and cite at the exact URL (SL_222). The page text cannot be read, so the version claim rests on Slov-Lex's own `canonical` link: requests for the undated act and for …/20270101 both return canonical …/20260101, so on 9 December 2026 Slov-Lex treats the version from 1 January 2026 as the current one. The note is reworded to say exactly that. The section text itself was not seen; all legal rows below rest on FS extracts.
4. **Commission page caveats.** SK_EC gives the voluntary phase as "January 2026" (phase list), "started in June 2026" (summary) and "introduced in June 2026" (status); FS_ALL summaries say voluntary joining from May 2026. Not used. SK_EC writes the B2G act as both "2015/2019" and "215/2019"; SL_215 (O) confirms 215/2019.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `SK`: statuses and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | SK-623 | `b2b.status` (+ headline) | **CLEARED** (S→O) | SK_EC: "Business-to-Business (B2B) mandate … NO / Planned from 1 January 2027"; "Slovakia intends to introduce mandatory B2B eInvoicing from January 2027, for domestic transactions between taxable persons established in Slovakia. Taxable persons identified for VAT purposes (VAT payers) must also carry out real-time e-Reporting of these transactions". | O, SK_EC |
| 2 | SK-632 | `b2g.status` (+ headline) | **CLEARED WITH EDIT** (S→O) | Status stays `planned` (supplier side). `headline: 'Public bodies have had to accept EN 16931 e-invoices since 1 August 2019 (Act 215/2019). Suppliers come under the general mandate from 1 January 2027, when a Peppol-based solution replaces the planned IS EFA platform.'` SK_EC: "There is a business-to-government (B2G) mandate … which was enforced from 1 August 2019 … central and sub-central authorities are obliged to accept eInvoices compliant with the European eInvoicing standard"; "planned IS EFA will be replaced by a solution built on Peppol-based infrastructure, which shall be in force as of January 2027". Act number and title: SL_215 (O). | O, SK_EC |
| 3 | SK-635 | `timeline[0]` | **CLEARED** (S→O) | SK_EC: "2nd phase: 1 January 2027 - mandatory domestic eInvoicing and e-reporting for eInvoices transmitted via Peppol eDelivery serivce". Optional precision (not counted): `text: 'Domestic B2B e-invoicing mandatory; e-reporting of data from e-invoices sent through Peppol.'` | O, SK_EC |
| 4 | SK-636 | `timeline[1]` | **CLEARED WITH EDIT** (S→O) | `{ date: '1 Jul 2030', text: 'Intra-EU cross-border e-invoicing and e-reporting mandatory; e-reporting extends to domestic e-invoices sent by any channel. Control statements end after 30 June 2030.' }` SK_EC: "3rd phase: 1 July 2030 - mandatory IC cross-border eInvoicing and e-reporting for IC transactions and all domestic transactions regardless of the transmission method used"; "After 30 June 2030, the obligation to send control statements will be abolished." | O, SK_EC |

### B. `src/others.js` → `SK`: B2B, B2C and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 7 | SK-624 | `b2b.details[0]` | **CLEARED WITH EDIT** (L→O) | `'Act 385/2025, which amends the VAT Act, obliges VAT payers to issue e-invoices for domestic supplies between taxable persons established in Slovakia from 1 January 2027. Every taxable person and every non-taxable legal person must be able to receive e-invoices through the Peppol network, VAT-registered or not.'` SK_EC: "From 1 January 2027, VAT taxpayers will be required to apply eInvoicing provisions pursuant to the VAT Act and a taxable person (customer) will be required to receive the eInvoice"; "Each taxable person and non-taxable legal entity will be required to ensure the capability to receive eInvoices through the Peppol eDelivery service". SL_385 (O) for the act. "Fixed establishments" and "sole traders" are not in any source I saw; dropped. | O, SK_EC |
| 8 | SK-625 | `b2b.details[1]` | **CLEARED WITH EDIT** (L→O; "certified" S-q) | `'Peppol is the default channel: invoices travel through certified delivery service providers (Peppol access points), which pass invoice data to the Financial Directorate. With the customer’s consent another channel may be used; such invoices are not reported to the tax authority until 1 July 2030.'` Focus 2. | O, SK_EC |
| 6 | SK-626 | `b2b.details[2]` | **REJECTED** | Focus 1. "Still in parliament" is out of date; "until 30 June 2027" is not proven. Suggested replacement, **not cleared, no record**: `'An amendment to the VAT Act adds a period in the first half of 2027 without fines for missing the 15-day issue deadline and for some reporting errors (Financial Administration news; the exact end date and the published act have not been checked). The 1 January 2027 start is unchanged.'` | none |
| 9 | SK-627 | `b2b.details[3]` | **REJECTED** | No official text I found says paper and PDF invoices "remain valid" until 2027; SK_EC says only "Currently, there is no B2B eInvoicing mandate." The sentence also expires in three weeks. Remove it. | none |
| 10 | SK-628 | `b2b.formats` | **CLEARED** (L→O) | SK_EC: "using the Peppol BIS 3.0 format as the default technical format for eInvoices. Slovakia will support other eInvoice formats if they are fully compliant with EN 16931 and with a list of its syntaxes." | O, SK_EC |
| 11 | SK-629 | `b2b.channel` | **CLEARED** (L→O; "certified" S-q) | SK_EC: "Service providers (Peppol access points) will automatically extract a subset of data from the eInvoice …". ZOZNAM (exact title). | O, SK_EC |
| 12 | SK-631 | `b2c.details[0]` | **CLEARED WITH EDIT** (L→S-p; act title O) | `b2c: none(['Retail sales are recorded in the eKasa cash register system (Act 384/2025 on sales records, in force since 1 January 2026). An eKasa receipt counts as a simplified invoice up to €400 including VAT.'])` EKASA; SL_384 (O); P405217 + SL384PDF (S-p). | S, EKASA |
| 13 | SK-633 | `b2g.formats` | **CLEARED** (L→O) | SK_EC: "all public contracting authorities are required to accept and process electronic invoices that comply with the European Standard for eInvoicing". | O, SK_EC |
| 14 | SK-634 | `b2g.channel` | **CLEARED** (L→O; "certified" S-q) | SK_EC: "the operating model for B2G eInvoicing (IS EFA system) will be replaced by a new solution built on Peppol-based infrastructure as of 1 January 2027." FS_ALL: eFaktúra covers B2B and B2G. ZOZNAM. | O, SK_EC |

### C. `src/others.js` → `SK`: national fields

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 15 | SK-637 | `national[0]` (`peppolRef`) | **REJECTED** | No official Slovak or Commission page I opened states the BT-10 / BT-13 rule; SK_EC says only that Slovakia uses the Peppol BIS 3 CIUS. Same outcome as BE-39. Leave it without a record, or remove it. |

### D. `src/others.js` → `SK`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 37 | SK-638 | `sources[0]` | **CLEARED WITH EDIT** (S only) | Listed at the exact URL (FS_EF); host 403. Change `type: 'O'` to `type: 'S'`. | S, FS_EF |
| 38 | SK-639 | `sources[1]` | **CLEARED WITH EDIT** (S only) | Listed at the exact URL with title "9/DPH/2025/IM Najčastejšie otázky a odpovede k eFaktúre" (FAQ1120); host 403. Change `type: 'O'` to `type: 'S'`. The FS re-issues this FAQ often. | S, FAQ1120 |
| 39 | SK-640 | `sources[2]` | **CLEARED** (S→O) | Opened, 200. | O, SK_EC |
| 40 | SK-641 | `sources[3]` (VATupdate) | **CLEARED WITH EDIT** (replace) | Press page; replace with `{ title: 'Slov-Lex: Act 385/2025 Z. z. amending the VAT Act (222/2004 Z. z.)', url: 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/', type: 'O' }` (SL_385). | O, SL_385 |
| 41 | SK-642 | `sources[4]` (KPMG) | **CLEARED WITH EDIT** (replace) | Adviser page; replace with `{ title: 'Zoznam certifikovaných poskytovateľov doručovacej služby (Finančná správa, 25.11.2026)', url: 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Podnikatelia/Dan_z_pridanej_hodnoty/efaktura/2026/2026.11.25_zoznam_cert.pdf', type: 'S' }` (ZOZNAM). | S, ZOZNAM |

Paste-ready SK block (rows 2, 4, 7, 8, 9, 12, 37 to 41; other fields unchanged; row 6 text is the uncleared suggestion and carries no record):

```js
    b2b: { status: 'planned', headline: 'Domestic B2B e-invoicing and real-time reporting become mandatory on 1 January 2027.', details: ['Act 385/2025, which amends the VAT Act, obliges VAT payers to issue e-invoices for domestic supplies between taxable persons established in Slovakia from 1 January 2027. Every taxable person and every non-taxable legal person must be able to receive e-invoices through the Peppol network, VAT-registered or not.', 'Peppol is the default channel: invoices travel through certified delivery service providers (Peppol access points), which pass invoice data to the Financial Directorate. With the customer’s consent another channel may be used; such invoices are not reported to the tax authority until 1 July 2030.', 'An amendment to the VAT Act adds a period in the first half of 2027 without fines for missing the 15-day issue deadline and for some reporting errors (Financial Administration news; the exact end date and the published act have not been checked). The 1 January 2027 start is unchanged.'], formats: ['EN 16931 (Peppol BIS Billing 3.0)'], channel: 'Certified delivery service providers (Peppol)' },
    b2c: none(['Retail sales are recorded in the eKasa cash register system (Act 384/2025 on sales records, in force since 1 January 2026). An eKasa receipt counts as a simplified invoice up to €400 including VAT.']),
    b2g: { status: 'planned', headline: 'Public bodies have had to accept EN 16931 e-invoices since 1 August 2019 (Act 215/2019). Suppliers come under the general mandate from 1 January 2027, when a Peppol-based solution replaces the planned IS EFA platform.', details: [], formats: ['EN 16931'], channel: 'Certified delivery service providers (Peppol)' },
    national: [peppolRef(['b2b', 'b2g'])], // CV-SK row 15: rejected (no official source); no record. Remove if the COO prefers.
    timeline: [{ date: '1 Jan 2027', text: 'Domestic B2B e-invoicing and reporting mandatory.' }, { date: '1 Jul 2030', text: 'Intra-EU cross-border e-invoicing and e-reporting mandatory; e-reporting extends to domestic e-invoices sent by any channel. Control statements end after 30 June 2030.' }],
    sources: [
      { title: 'eFaktúra (Finančná správa)', url: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-faktura', type: 'S' },
      { title: 'Najčastejšie otázky a odpovede k eFaktúre (FAQ, 20.11.2026)', url: 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf', type: 'S' },
      { title: 'eInvoicing in Slovakia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108899/eInvoicing+in+Slovakia', type: 'O' },
      { title: 'Slov-Lex: Act 385/2025 Z. z. amending the VAT Act (222/2004 Z. z.)', url: 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/', type: 'O' },
      { title: 'Zoznam certifikovaných poskytovateľov doručovacej služby (Finančná správa, 25.11.2026)', url: 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Podnikatelia/Dan_z_pridanej_hodnoty/efaktura/2026/2026.11.25_zoznam_cert.pdf', type: 'S' },
    ],
```

Set `lastReviewed: '2026-12-09'` on the SK profile when the block is applied. `b2b.details[3]` is removed (row 9), so the profile has three details; no other index moves. If the COO prefers not to show uncleared text, drop `b2b.details[2]` as well (it then has no record either way).

### E. `src/timeline.js` → `sk-2027`

| Row | Ledger | Key | Verdict | Paste-ready |
|---|---|---|---|---|
| 5 | SK-772 | `sk-2027` | **CLEARED WITH EDIT** (S→O) | `text: 'A transitional period runs from 1 January 2027 to 30 June 2030 for domestic supplies, with control statements and e-reporting side by side. Every taxable person and every non-taxable legal person must be able to receive e-invoices through Peppol from 1 January 2027.'`, `source: { url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108899/eInvoicing+in+Slovakia', type: 'O', conf: 'high', label: 'European Commission: eInvoicing in Slovakia' }, checked: '2026-12-09', verifiedBy: 'CV-SK row 5'`. SK_EC: "In the transition period (1 January 2027 - 1 July 2030), both reporting obligations will apply - filing control statements and e-reporting for relevant transactions/eInvoices. After 30 June 2030, the obligation to send control statements will be abolished." The old source (financnasprava.sk/en/…/e-invoicing) is on a blocked host. |

### F. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 28 | SK-1199 | `PORTALS.SK` | **NOT YET CHECKED** | The slug `osob-uprava-uplatnenia-dph` did not appear in any search I ran; FS OSS material exists only as podpora pages (e.g. 898083 "Koho sa týka osobitná úprava dane OSS", 782020 "Registrácia pre uplatňovanie OSS"), which are guidance, not the portal. No change; no `PORTAL_CHECK.SK`. |
| 29 | SK-1399 | `food.SK` | **CLEARED** (O) | TEDB 5.0: "Only selected items - fresh or chilled meat, live fish, fresh or chilled fish, milk, butter, bread and other selected foodstuffs … Annex 7"; 19.0: "All foodstuffs except the selected items taxed at 5 % rate and selected foods with increased sugar and salt content." The 23% for those foods follows from the standard row (23.0) and that exclusion; the cell note stands. |
| 30 | SK-1400 | `restaurant.SK` | **CLEARED** (O) | 5.0: "Reduced VAT rate on restaurant and catering services (only food provided)." 19.0: "… (only non-alcoholic beverages). Alcoholic beverages in restaurants to be taxed at a standard rate of 23 %." |
| 31 | SK-1401 | `books.SK` | **CLEARED** (O) | 5.0 "Newspapers": "Printed books, brochures, leaflets … except … more than 50% of the total content"; CN "4902 10 00 Appearing at least four times a week"; CPA "58.11.3 On-line books". |
| 32 | SK-1402 | `medicines.SK` | **CLEARED** (O) | 5.0: "Only selected items. Exhaustive list can be found in Annex 7"; CN "30 CHAPTER 30 - PHARMACEUTICAL PRODUCTS". |
| 33 | SK-1403 | `air.SK` | **NOT YET CHECKED** | No SK row for passenger transport in TEDB; the act could not be read. |
| 34 | SK-1404 | `transport.SK` | **NOT YET CHECKED** | As row 33. |
| 35 | SK-1405 | `accommodation.SK` | **CLEARED** (O) | 5.0: "Accommodation and similar establishments as defined by NACE 55 code. The specific legal definition can be found in Annex 7a …". |
| 36 | SK-1406 | `culture.SK` | **CLEARED** (O) | 5.0: "admission to theatrical performances, puppet theatre shows, opera, ballet, musicals, or other similar cultural performances, and services related to the operation of museums." No cinema row. |

The six cells are right as they stand; no cell text changes. Product records (replace the PR-B lines 173 to 178 in `RECORDS`, or keep PR-B and add these as the later check; all type O, checked '2026-12-09'):
```js
  { cat: 'food', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SK row 29' },
  { cat: 'restaurant', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SK row 30' },
  { cat: 'books', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SK row 31' },
  { cat: 'medicines', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SK row 32' },
  { cat: 'accommodation', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SK row 35' },
  { cat: 'culture', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-SK row 36' },
```

### G. `src/legal.js` → `sk`

All topic rows: `checked: '2026-12-09'`. Rows 19, 20, 22, 23, 25 and 26 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 16 | SK-1051 | `main` | **CLEARED WITH EDIT** (O, title and canonical; medium) | `main: { title: 'Zákon č. 222/2004 Z. z. o dani z pridanej hodnoty', cite: '222/2004 Z. z.', url: 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2004/222/20260101', type: O, note: 'Consolidated version from 1 January 2026, which Slov-Lex gives as the current version on 9 December 2026. The page needs JavaScript; its text was not read.', checked: '2026-12-09', checkType: 'O' },` Focus 3. Remove `'sk.main'` from `NO_RECORD`. |
| 17 | SK-1052 | `content` | **CLEARED WITH EDIT** (S-q; URL only) | `content: { art: '§ 74(1)', url: 'https://podpora.financnasprava.sk/227408-N%C3%A1le%C5%BEitosti-fakt%C3%BAry', checked: '2026-12-09', checkType: 'S' },` P227408. The old URL (vyhotovovanie-faktur) did not appear in my extracts. |
| 18 | SK-1053 | `deadline` | **CLEARED WITH EDIT** (S-q) | `deadline: { art: '§ 73 (15 days from the supply); § 75 (summary invoice covering at most one calendar month, issued within 15 days of the end of that month)', url: 'https://podpora.financnasprava.sk/677075-Vyhotovenie-fakt%C3%BAry-platite%C4%BEom', checked: '2026-12-09', checkType: 'S' },` P677075; P149740. The weekend rule (P903288: no extension) is left out: a summary of NEWS says the amendment changes it, and neither text was read. The researcher's extra cases (payments before supply, intra-EU supplies) are not in my extracts and are left out. |
| 19 | SK-1054 | `simplified` | **CLEARED WITH EDIT** (S-p, medium) | `simplified: { art: '§ 74(3) (simplified invoice; an eKasa cash-register receipt counts as one up to EUR 400 including VAT)', url: 'https://podpora.financnasprava.sk/405217-Pokladni%C4%8Dn%C3%BD-doklad-z-pokladnice-e-kasa-klient', checked: '2026-12-09', checkType: 'S' },` P405217; SL384PDF. Older FS pages still give 1 000 / 1 600 eur thresholds (pre-2025 rules); not used. The researcher's "no e-invoice is required for it" and the 2030 move to § 71(6) are summaries only; left out. |
| 20 | SK-1055 | `retention` | **CLEARED WITH EDIT** (S-q) | `retention: { art: '§ 76 (copies of issued and received invoices kept for 10 years after the end of the year they relate to)', url: 'https://podpora.financnasprava.sk/804707-Uchov%C3%A1vanie-fakt%C3%BAr', checked: '2026-12-09', checkType: 'S' },` P804707. "§ 85o(15)" not seen by me; left out. |
| 21 | SK-1056 | `einvoice` | **CLEARED** (S-p, medium; act title O) | Text stands. SL_385 (O) shows 385/2025 amends 222/2004; static.slov-lex.sk lists its versions 20270101 and 20300701 (search); SK_EC (O) gives 1 January 2027; FS_ALL agrees. Add `checked: '2026-12-09', checkType: 'S'`. Also set `rules[0].url = 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/'`, `checked: '2026-12-09'` (title O). `lastAmendment` ("promulgated 19 December 2025") was seen only on an adviser page; not checked. |
| 22 | SK-1057 | `reverse` | **CLEARED WITH EDIT** (S-q) | `reverse: { art: '§ 69(12) (domestic reverse charge between VAT payers; letter j: construction work in section F of the CPA)', url: 'https://podpora.financnasprava.sk/262148-Uplat%C5%88ovanie--69-ods-12-p%C3%ADsm-j-z%C3%A1kona-o-DPH-v-pr%C3%ADpade-spr%C3%A1vcov-bytov%C3%BDch-domov', checked: '2026-12-09', checkType: 'S' },` P262148. |
| 23 | SK-1058 | `rates` | **CLEARED WITH EDIT** (O, rates only) | `rates: { art: '23% standard; 19% and 5% reduced (5% goods in Annex 7, accommodation in Annex 7a)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },` TEDB. The section that sets the rates was not seen. |
| 24 | SK-1059 | `oss` | **NOT YET CHECKED** | No section numbers in any extract. |
| 25 | SK-1060 | `smallbiz` | **CLEARED WITH EDIT** (S-q) | `smallbiz: { art: '§ 4 (registration once turnover exceeds EUR 50,000 in a calendar year: VAT payer from 1 January of the next year, or from the supply that takes turnover above EUR 62,500)', url: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/registracna-povinnost-pre-dph', checked: '2026-12-09', checkType: 'S' },` FS_REG. |
| 26 | SK-1061 | `reporting` | **CLEARED WITH EDIT** (S-p; 2027 and 2030 dates O) | `reporting: { art: '§ 78a (control statement filed electronically within 25 days of the end of each tax period; abolished after 30 June 2030); from 1 January 2027 data from e-invoices sent through Peppol is reported through the access points (Act 385/2025)', url: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/kontrolny-vykaz-dph', checked: '2026-12-09', checkType: 'S' },` FS_KV; SK_EC. The VAT return deadline and its section were not seen by me; left out. |
| 27 | SK-1062 | `penalties` | **NOT YET CHECKED** | Only one official extract (INFO126, summary) gives EUR 10,000 / 100,000 for the e-reporting duty; my exact-phrase searches for the researcher's sentences returned no official page. Adviser pages agree but do not count. No section number seen. |

---

## H. `src/verified.js` (suggested batch)

```js
// Country verification SK (docs/country-verify/sk-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB, Slov-Lex titles); S = search extract (financnasprava.sk, podpora.financnasprava.sk,
// static.slov-lex.sk, nrsr.sk, mfsr.sk and slovensko.sk refuse the proxy; www.slov-lex.sk serves only a JavaScript shell).
const SK_EC = `${EC}467108899/eInvoicing+in+Slovakia`;
const SK_EF = 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-faktura';
const SK_FAQ = 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf';
const SK_LIST = 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Podnikatelia/Dan_z_pridanej_hodnoty/efaktura/2026/2026.11.25_zoznam_cert.pdf';
const cvsk = (type, url, row) => recAt(type, url, `CV-SK row ${row}`, '2026-12-09');
const CV_SK = { SK: {
  'b2b.status': cvsk('O', SK_EC, 1), 'b2g.status': cvsk('O', SK_EC, '2 (as edited)'),
  'timeline[0]': cvsk('O', SK_EC, 3), 'timeline[1]': cvsk('O', SK_EC, '4 (as edited)'),
  'b2b.details[0]': cvsk('O', SK_EC, '7 (as edited)'), 'b2b.details[1]': cvsk('O', SK_EC, '8 (as edited; "certified" S-q on the FS provider list)'),
  'b2b.formats': cvsk('O', SK_EC, 10), 'b2b.channel': cvsk('O', SK_EC, '11 ("certified" S-q on the FS provider list)'),
  'b2c.details[0]': cvsk('S', 'https://www.financnasprava.sk/sk/podnikatelia/dane/ekasa/erp', '12 (as edited; Act 384/2025 title O on Slov-Lex)'),
  'b2g.formats': cvsk('O', SK_EC, 13), 'b2g.channel': cvsk('O', SK_EC, '14 ("certified" S-q on the FS provider list)'),
  'sources[0]': cvsk('S', SK_EF, '37 (as edited)'), 'sources[1]': cvsk('S', SK_FAQ, '38 (as edited)'),
  'sources[2]': cvsk('O', SK_EC, 39), 'sources[3]': cvsk('O', 'https://www.slov-lex.sk/ezbierky/pravne-predpisy/SK/ZZ/2025/385/', '40 (as edited)'),
  'sources[4]': cvsk('S', SK_LIST, '41 (as edited)'),
} };
// add CV_SK to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_SK]
```

- Apply each text edit together with its record. No record for `b2b.details[2]` (row 6, rejected), the removed `b2b.details[3]` (row 9) or `national[0]` (row 15). `RECORDS.SK['b2c.status']` (GV4-1 row 38) is kept.
- `ITEMS.SK` (`b2b.status`, `b2g.status`, `timeline[0]`, `timeline[1]`) can stay; CV_SK now carries O records for all four.
- Set `STATUS_TYPE.SK = 'O'` and `STATUS_CHECKED.SK = '2026-12-09'` (row 1).
- `PORTALS.SK` (row 28): no change; no `PORTAL_CHECK.SK`. Timeline node: section E. Legal rows: section G. Product cells and records: section F.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| SK-622 | `standardRate` | Stands. TEDB: STANDARD "23.0", `situationOn` 2026/07/01. |
| SK-630 | `b2c.status` | Stands. SK_EC: "Business-to-Consumers (B2C) mandate … NO"; "There is no business-to-consumer (B2C) mandate." |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 14 | SK-623, 628, 629, 633, 634, 635, 640, 1056, 1399, 1400, 1401, 1402, 1405, 1406 |
| CLEARED WITH EDIT | 19 | SK-624, 625, 631, 632, 636, 638, 639, 641, 642, 772, 1051, 1052, 1053, 1054, 1055, 1057, 1058, 1060, 1061 |
| REJECTED | 3 | SK-626, 627, 637 |
| NOT YET CHECKED | 5 | SK-1059 (OSS section), 1062 (penalties), 1199 (OSS portal), 1403 (air), 1404 (transport) |

14 + 19 + 3 + 5 = 41 in-scope ledger items (SK-622 and SK-630 are O and out of scope).

Evidence: of the 14 cleared, 13 are O (SK-623, 628, 629, 633, 634, 635, 640 and the six product cells) and 1 is S (SK-1056). Of the 19 edits, 8 are O (SK-624, 625, 632, 636, 641, 772, 1051, 1058) and 11 are S.

**SK verified: 33 cleared (21 O, 12 S), 19 cleared with edit, 3 rejected, 5 still not yet checked.**

Researcher findings I changed:
- SK-626: researcher CORRECTED to "Until mid-2027 … approved"; I reject the current text and clear no replacement. The "approved by parliament" sentence rests on one official summary, and the end date is unresolved (focus 1).
- SK-1062: researcher CORRECTED on INFO126; I found no verbatim or second official extract, so it stays not yet checked.
- SK-1051: researcher NOT FOUND; cleared with edit on Slov-Lex's canonical link (O, medium), with the note reworded.
- SK-627 and SK-637: researcher NOT FOUND; rejected (no official source for either).
- SK-641 / 642: researcher NOT FOUND (non-official); replaced with official sources, as for PT.
- SK-1053: § 73 and § 75 only; the researcher's extra cases left out. SK-1055: § 85o(15) left out. SK-1054: "no e-invoice required" and the 2030 renumbering left out. SK-1060: the 5-working-day filing rule left out of the legal row (it is in the FS_REG summary only).
- SK-624: "non-VAT-registered" receivers kept (SK_EC "each taxable person and non-taxable legal entity"), "fixed establishments" and "sole traders" dropped.
- SK-631: the eKasa law is now Act 384/2025 (from 1 January 2026), not Act 289/2008.

## Still open

1. **Penalty grace period (SK-626):** the NEWS item, the promulgated amendment (act number, date) and the parliament record (nrsr.sk, print 1454) are needed for the end date (28 or 30 June 2027) and the two-month window for delivery contracts. All hosts blocked.
2. **financnasprava.sk / podpora.financnasprava.sk** (proxy 403): upgrade every S legal row to O; read INFO126 for the penalty amounts and section (SK-1062).
3. **Act 222/2004 text** (static.slov-lex.sk 403; www.slov-lex.sk JavaScript only): the rates section, the OSS sections (SK-1059), § 85o, and passenger transport (SK-1403, 1404).
4. **PORTALS.SK (SK-1199):** find the FS OSS page address.
5. **Commission page:** do not cite its "From 1 January 2030, the e-reporting obligation …" sentence or its three voluntary-phase dates (focus 4).

---

## Pro version facts (Slovakia)

Only what official sources show. "O" = opened by me; "S-q" = verbatim or exact-phrase search extract; "S-p" = two official extracts that agree. Facts I could not find myself are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | Network model | **CLEARED** (O) | "Slovakia's model is built on the Peppol network in a five (potentially six) corner architecture, with the Financial Directorate of the Slovak Republic as national Peppol Authority; businesses exchange e-invoices directly while invoice data is reported to the tax authority." SK_EC: "Slovakia will base its model on the Peppol network, implementing a five (potentially six) corner architecture. The Financial Directorate of the Slovak Republic will assume the role of the national Peppol Authority." |
| P1.2 | Two tracks | **CLEARED** (O; consent S) | "Peppol is the default track, with e-reporting. With the customer's consent, an EN 16931 e-invoice may be sent another way; such invoices are not reported until e-reporting covers all channels from 1 July 2030." SK_EC (focus 2); FAQ1120 (S, summary: consent under § 85o(2)). |
| P1.3 | Receiving through Peppol | **CLEARED** (O) | "Every taxable person and every non-taxable legal person must be able to receive e-invoices through Peppol, even where the parties agree another channel." SK_EC. |
| P1.4 | Delivery providers | **CLEARED** (S-q) | "Invoices travel through certified delivery service providers (the Financial Administration calls them 'digitálni poštári'); the Financial Administration publishes the list." ZOZNAM (exact title; latest version 25 November 2026). **Not cleared:** ISO/IEC 27001 as a condition from 1 July 2027; one Peppol provider per tax number (adviser pages only). |
| P1.5 | B2G | **CLEARED** (O) | "Public bodies have had to accept EN 16931 e-invoices since 1 August 2019 under Act 215/2019; from 1 January 2027 a Peppol-based solution replaces the planned IS EFA platform." SK_EC; SL_215. |
| P2.1 | Format | **CLEARED** (O) | "Peppol BIS Billing 3.0 is the default format; other formats are accepted if fully compliant with EN 16931 and its list of syntaxes. Slovakia has no national CIUS and uses the Peppol BIS 3 CIUS." SK_EC. |
| P2.2 | Legal definition | **CLEARED** (O, as the Commission quotes the Act) | SK_EC: "e-invoice is any document or notification with all requirements pursuant the VAT Act and which is issued, transmitted and received in a structured electronic format which enables its automatic and electronic processing and which is in line with the European Standard (EN 16931) and the list of its syntaxes". |
| P2.3 | EDIFACT; PDF by e-mail | **Not cleared** | Only summaries (FS FAQ: PDF by e-mail alone does not meet the rules). |
| P3.1 | How data is reported | **CLEARED** (O) | SK_EC: "Service providers (Peppol access points) will automatically extract a subset of data from the eInvoice, create a tax data document as an xml file and sent it to the access point of the Financial Directorate of the Slovak Republic". |
| P3.2 | Control statements | **CLEARED** (O; S-p) | "Control statements (§ 78a, within 25 days of the end of each tax period) continue alongside e-reporting until 30 June 2030 and then end." SK_EC; FS_KV. |
| P3.3 | Buyer-side reporting dropped | **Not cleared** | One summary of NEWS only. |
| P3.4 | Penalties | **Not cleared** | EUR 10,000 / 100,000 (repeat) for the reporting duty: one official summary (INFO126). No fine where the provider failed (FAQ summary only). |
| P4.1 | Phases | **CLEARED** (O) for the two mandatory dates | "1 January 2027: domestic e-invoicing and e-reporting for invoices sent through Peppol. 1 July 2030: intra-EU e-invoicing and e-reporting, and e-reporting for all domestic e-invoices whatever the channel." SK_EC. **Not cleared:** the start of the voluntary phase (January, May or June 2026 in different official texts). |
| P4.2 | Issue deadline | **CLEARED** (S-q) | "An invoice is issued within 15 days of the supply (§ 73); a summary invoice covers at most one calendar month and is issued within 15 days of its end (§ 75)." P677075; P149740. **Not cleared:** the INFO126 sentence that the 15 days stay in the transition period (not re-found verbatim); the rule for suppliers who did not know the customer must receive e-invoices; a 10-day deadline under Directive (EU) 2025/516. |
| P4.3 | Weekend deadline | **Watch** (S-q, current FS line) | P903288: the deadline is not met if the invoice is issued after the 15th day because that day was a rest day. A NEWS summary says the amendment changes this; not cleared. Do not state either rule as the 2027 position. |
| P4.4 | Grace periods | **Not cleared** | Focus 1. Do not quote 28 June or 30 June 2027, the two-month delivery window, or "approved by parliament" as fact until the act or the NEWS page is read. The 1 January 2027 start is unchanged (SK_EC, O, 19 October 2026). |
| P5.1 | eKasa receipts | **CLEARED** (S-p) | "An eKasa receipt counts as a simplified invoice up to €400 including VAT; sales are recorded under Act 384/2025 from 1 January 2026." P405217; SL384PDF; EKASA; SL_384. **Not cleared:** that no e-invoice is needed for such sales, and the exempt-supply exclusions (§§ 28–43, 47). |
| P5.2 | Storage | **CLEARED** (S-q) | "Copies of issued and received invoices are kept for 10 years after the end of the year they relate to (§ 76)." P804707. |

Pro totals: 18 rows: 13 cleared (some in part), 1 watch, 4 not cleared.
