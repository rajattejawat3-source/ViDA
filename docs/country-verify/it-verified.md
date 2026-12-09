# IT Italy: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for IT. I shared no notes with the researcher.
Input:
- `docs/country-verify/it-research.md` (75 ledger items, written 8 and 9 December 2026).
- The 92 IT items in `docs/verification-ledger.json`. 75 of them are S (13) or L (62) and in scope. The 17 O items (IT-336, 350, 357, 358, 360, 362, 403 to 406, 1190, 1327 to 1332) are out of scope. Two of them carry an error that the in-scope work exposes, so I give paste-ready fixes for them without counting them: checklist **it-2** (IT-404) and **timeline[5]** (IT-362).
- The current text in `src/it.js`, `src/legal.js` (`it`), `src/checklists.js` (IT), `src/oss.js` (PORTALS.IT), `src/products.js` (IT cells) and `src/verified.js` (ITEMS.IT, RECORDS.IT, STATUS_CHECKED.IT). The src text has not changed since the research quotes it.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 75). Records use `ref: 'CV-IT row n'`.

**Method.**
- I downloaded every source below myself with curl's default user-agent and converted it to text in my own scratchpad folder. I did not read the researcher's saved copies (`it/*.txt`).
- For the Testo unico IVA I did not use the researcher's per-article GU pages. I opened the **full Supplemento ordinario n. 4 PDF** from the Gazzetta Ufficiale (one file, all 171 articles and Tables A to D) and read the articles there.
- **Blocked hosts.** I tried each host the researcher named once. All were refused by the proxy with `curl: (56) CONNECT tunnel failed, response 403`: www.normattiva.it, def.finanze.it, www.fatturapa.gov.it, www.agid.gov.it, peppol.agid.gov.it, www.indicepa.gov.it and www.mef.gov.it. www.isprambiente.gov.it (a public body's supplier notice on the office code) did not answer either. I did not work around any refusal. www.agenziaentrate.gov.it, www.gazzettaufficiale.it and ec.europa.eu opened normally.
- Two web searches, for official extracts on the 10-year retention rule and the IPA office code, found only non-official pages. None of them is used as evidence.
- No personal data was sent. I edited no code, data, tests or README, ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| GUIDA | https://www.agenziaentrate.gov.it/portale/documents/d/guest/guida_fattura_elettronica_dicembre_2025 | 200, PDF. "La fattura elettronica e i servizi gratuiti dell'Agenzia delle Entrate – DICEMBRE 2025" |
| ST110 | https://www.agenziaentrate.gov.it/portale/documents/d/guest/allegato-a-specifiche-tecniche-vers-1-10_ | 200, PDF, 192 pages, created 24 Nov 2026. "Allegato A – Specifiche tecniche Versione 1.10". This is the file the SCHEDA page links. |
| ST110-old | https://www.agenziaentrate.gov.it/portale/documents/d/guest/allegato-a-specifiche-tecniche-vers-1-10 (no final underscore; the URL in src) | 200, PDF, 191 pages, created 13 Nov 2026. An earlier 1.10 file. (The research has the page counts the other way round.) |
| SCHEDA | https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.10-utilizzabili-dall-11-gennaio-2027 | 200. "Specifiche tecniche versione 1.10 – utilizzabili dall'11 gennaio 2027"; "Allegato A - Specifiche tecniche vers 1.10.pdf – (aggiornate al 24 novembre 2026)"; still links "allegato-a-specifiche-tecniche-vers-1-9-1" |
| MOTIVI | https://www.agenziaentrate.gov.it/portale/documents/d/guest/motivi_dell_aggiornamento_20novembre2026 | 200, PDF. "Fatture elettroniche – Elenco aggiornamenti delle specifiche tecniche" |
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108890/eInvoicing+in+Italy | 200. "last updated by Karen GRAY on Oct 19, 2026"; labelled **"VERIFIED"** |
| TUIVA | https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg | 200. "DECRETO LEGISLATIVO 19 gennaio 2026, n. 10 – Testo unico delle disposizioni legislative in materia di imposta sul valore aggiunto … (GU Serie Generale n.24 del 30-01-2026 - Suppl. Ordinario n. 4) … Entrata in vigore del provvedimento: 31/01/2026". The page offers an "Avviso di rettifica / Errata corrige" tab, not followed up. |
| TUIVA-SO | https://www.gazzettaufficiale.it/eli/gu/2026/01/30/24/so/4/sg/pdf | 200, PDF. The whole supplement: the act as published (originario). Every Testo unico quote below comes from this file. Not a consolidated text: later amendments, if any, were not seen (Normattiva blocked). |
| DPR | https://www.agenziaentrate.gov.it/portale/documents/180690/1186737/DPr+633_1972_DPr+633_1972.pdf/7b12ef83-1253-4a08-35b4-43fd1f55d339?t=1509972360812 | 200, PDF created 20 May 2015. **Stale:** art. 16 reads "L'aliquota dell'imposta e' stabilita nella misura del ventuno per cento", art. 21(4) "La fattura e' emessa al momento dell'effettuazione dell'operazione", and Table A has no 5% part. Used only for provisions that the Testo unico headings and the agency texts show are unchanged. |
| R129 | https://www.agenziaentrate.gov.it/portale/documents/20143/2471145/Risposta+n.+129+del+14+maggio+2020.pdf/864c1fd5-ff7b-532e-5e3e-3e29ea62d436 | 200. Risposta n. 129 (14 May 2020) |
| R103 | https://www.agenziaentrate.gov.it/portale/documents/20143/6101204/Risposta+n.+103_2024.pdf/0ba65758-2c84-667e-f90e-c22b8508898d | 200. Risposta n. 103/2024 |
| BOLLO | https://www.agenziaentrate.gov.it/portale/documents/d/guest/l-imposta_di_bollo_sulle_fatture_elettronichegiugno2026 | 200. Stamp-duty guide, June 2026 |
| C32 | https://www.agenziaentrate.gov.it/portale/documents/20143/5718712/Circolare_n_32_Regime+forfetario_05_12_2023.pdf/23d1370d-6bba-0eb7-70b8-d1d24d5a1c0f | 200. Circolare 32/E, 5 December 2023 |
| OSS | https://www.agenziaentrate.gov.it/portale/regime-opzionale-oss/regime-oss-ue | 200. "Chi può accedere al regime OSS UE" |

## Blocked for me (not worked around)

| Host | Result | Effect |
|---|---|---|
| www.normattiva.it | proxy 403 | No consolidated DPR 633/1972, DPR 600/1973 art. 22, art. 2220 Civil Code, D.Lgs. 127/2015, D.Lgs. 471/1997 or later amendments to D.Lgs. 10/2026 |
| def.finanze.it, www.mef.gov.it | proxy 403 | No ministerial decree raising the simplified limit to €400 |
| www.fatturapa.gov.it | proxy 403 | No B2G rules site (DM 55/2013 specifications, Peppol) |
| www.agid.gov.it, peppol.agid.gov.it | proxy 403 | IT-398 stays S |
| www.indicepa.gov.it | proxy 403 | IPA clause in IT-366 not seen |
| www.isprambiente.gov.it | no answer | Not used |

---

## Focus checks (answers first)

1. **Testo unico IVA: how legal rows cite (decision).** TUIVA art. 171: "Le disposizioni del presente testo unico si applicano a decorrere dal 1° gennaio 2027." Art. 170(1)(a): "A decorrere dalla data indicata dall'articolo 171, sono abrogate … articoli da 1 a 17, da 17-ter a 27, 30, 30-bis, 30-ter, 32, da 34 a 36-bis, da 38 a 39, … da 67 a 74-octies, … del decreto del Presidente della Repubblica 26 ottobre 1972, n. 633, e le allegate tabelle A, B e C". Art. 170(1) also repeals "articolo 1, commi 80, 209, 210, 211, 212, 213 e 214, della legge 24 dicembre 2007, n. 244", "articoli 25 e 42 del decreto-legge 24 aprile 2014, n. 66" and provisions of "decreto legislativo 5 agosto 2015, n. 127". Each Testo unico article carries a heading naming the provision it replaces, for example art. 72 "(articolo 21 decreto del Presidente della Repubblica 26 ottobre 1972, n. 633)".
   **Decision:**
   - **legal.js rows:** one `art` string with both, current first: `'art. 21(4) DPR 633/1972 (to 31 December 2026); art. 72(4) D.Lgs. 10/2026 (from 1 January 2027) …'`. `url` = TUIVA (opened; its headings prove the old-to-new mapping), `checkType: 'O'`. Today's article numbers rest on those headings plus GUIDA and R129, which cite the DPR articles in force. Do not use the 2015 DPR PDF as the evidence for current wording.
   - **legal.js main:** keep DPR 633/1972 as the main act until 31 December 2026. Add the Testo unico as a `rules` entry and as `lastAmendment` now (section F). On 1 January 2027 swap the main act to D.Lgs. 10/2026.
   - **it.js:** keep today's citations in the visible text now (they are right for 23 more days). Section H holds a paste-ready re-cite list for 1 January 2027, so the swap is one pass. The two places where users act on the rule today (rules[1] law, national[3] basis) already carry both numbers in the edits below.
2. **Holiday rule (IT-373, checklist it-2): src is wrong.** R129: the taxpayer sent on 13 January 2020 "essendo il 12 gennaio 2020 un giorno festivo"; the Agency answers "l'obbligo di emissione della fattura (analogica o elettronica) non è riconducibile tra gli adempimenti cui si applica la disposizione di cui all'articolo 7, lettera h), del decreto-legge n. 70 del 2011, secondo cui «… che scadono il sabato o in un giorno festivo sono sempre rinviati al primo giorno lavorativo successivo»", and the late invoice "è punibile con la sanzione «da euro 250 a euro 2.000»". Checklist it-2 states the opposite and cites R129 as its O source. Fixes: row 34 and section D.
3. **Simplified invoice (IT-356): the Act says €100, SdI applies €400.** DPR art. 21-bis(1) (and TUIVA art. 73(1)): "la fattura di ammontare complessivo non superiore a cento euro"; (3) the Minister "può innalzare fino a quattrocento euro il limite". ST110 check 00460: "nelle fatture semplificate il valore dell'elemento <Importo> … non può eccedere il limite di euro 400, salvo il caso in cui la fattura sia emessa in regime forfettario (RF19 …) o in regime transfrontaliero di Franchigia IVA (RF20 …)". Version 1.4.2 (20/05/2019): "innalzamento del limite dell'importo totale da 100 a 400 euro". The ministerial decree itself was not opened (MEF blocked), so the €400 rests on the Agency's own SdI check. "Including VAT" holds: art. 21-bis(1)(g) lists "ammontare del corrispettivo complessivo e dell'imposta incorporata".
4. **Rates (IT-375): 5% is not the basic-food rate.** TUIVA art. 34(2): "L'aliquota è ridotta al 4, al 5 e al 10 per cento per le operazioni che hanno per oggetto i beni e i servizi elencati, rispettivamente, nella parte II, nella parte III e nella parte IV della tabella A". Part II (4%) starts "1) latte fresco …", has "13) paste alimentari; crackers e fette biscottate; pane …" and "16) giornali e notiziari quotidiani, … libri, periodici". Part III (5%) is a short list: social-cooperative services, "basilico, rosmarino e salvia, freschi", "trasporto urbano di persone effettuate mediante mezzi di trasporto abilitati ad eseguire servizi di trasporto marittimo, lacuale, fluviale e lagunare", medical devices, "tartufi freschi", winter-sport courses, live horses, and art objects. The Testo unico is a consolidation of the law in force, so the same split applies today. The 2015 DPR PDF predates the 5% part and cannot show today's number for it ("Part II-bis" was not seen).
5. **N6 (IT-391).** ST110 1.6.1: "Indicata la data di fine validità per i codici Natura N2, N3 e N6". Appendix 1: "per le fatture ordinarie non sono più utilizzabili i codici N2, N3 e N6". Plain "N6" is wrong; N6.1 to N6.9 are the codes.
6. **Recipient code (IT-364).** ST110 § 2.1.1: "‘0000000’, nei casi di fattura destinata ad un soggetto che riceve tramite PEC e questa sia stata indicata nel campo PECDestinatario; ‘0000000’, nei casi di fattura destinata ad un soggetto per il quale non si conosce il canale telematico". GUIDA p. 6 says the same ("inserendo il valore “0000000” e valorizzando il campo “PEC Destinatario”"). The src note misses the PEC case.
7. **CIG and CUP (IT-367).** TUIVA art. 75 (heading "articolo 25 decreto-legge 24 aprile 2014, n. 66"): (1)(a) CIG "tranne i casi di esclusione … previsti dalla determinazione … 7 luglio 2011, n. 4 … e i casi di esclusione dall'obbligo di tracciabilità di cui alla legge 13 agosto 2010, n. 136, previsti dalla tabella 1 allegata al decreto-legge 24 aprile 2014, n. 66"; (b) CUP "in caso di fatture relative a opere pubbliche, interventi di manutenzione straordinaria, interventi finanziati da contributi comunitari e ove previsto ai sensi dell'articolo 11 della legge 16 gennaio 2003, n. 3"; (3) "Le pubbliche amministrazioni non possono procedere al pagamento delle fatture elettroniche che non riportano i codici CIG e CUP". The duty comes from art. 25 DL 66/2014, not Law 136/2010; the CUP is wider than public works.
8. **Retention "10 years" (IT-378): not found.** DPR art. 39 and TUIVA art. 95(3): documents "devono essere conservati a norma dell'articolo 22 del decreto del Presidente della Repubblica 29 settembre 1973, n. 600. Le fatture elettroniche sono conservate in modalità elettronica". Art. 22 DPR 600/1973 and art. 2220 Civil Code sit on Normattiva (blocked). The only "10 years" on an opened page is EC: "the public authority processes it … and stores it digitally for 10 years", which is about public bodies, not suppliers. A search found only non-official pages. The number is dropped until opened.
9. **Allegato A URL (IT-397).** SCHEDA links the file with the final underscore, dated 24 November 2026. The src URL (no underscore) opens an earlier 1.10 file of 13 November. Point src at the underscore file.
10. **Fisco7 (IT-400): remove.** MOTIVI lists "20 novembre 2026" (1.10) directly after "31 marzo 2026" (1.9.1), with nothing in May 2026. A "new layout from 15 May 2026" is not in the official list.
11. **Main act (IT-847).** See focus 1. The PDF behind the cite is a 2015 consolidation that shows a 21% standard rate and no 12-day rule; the note must say so.
12. **timeline[5] RF21 (IT-362, outside scope).** MOTIVI and ST110's change log say "Aggiunto nuovo regime fiscale RF21 per forfetari", but the code list reads "RF21 Regime forfetario di cui all'art. 86 del Decreto Legislativo n. 117 del 3 luglio 2017", which is a different scheme from the ordinary forfettario (RF19). "Adds regime RF21 for flat-rate taxpayers" reads as if RF21 replaced RF19. Fix in section A.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/it.js`: statuses, simplified, timeline, B2B/B2C/B2G details, formats, channels

| Row | Ledger | Key | Verdict | Evidence / paste-ready text | Record |
|---|---|---|---|---|---|
| 1 | IT-337 | `b2b.status` (+ headline) | **CLEARED** (S→O) | GUIDA p. 1: "Dal 1° gennaio 2019 tutte le fatture emesse, a seguito di cessioni di beni e prestazioni di servizi effettuate tra soggetti residenti o stabiliti in Italia, potranno essere solo fatture elettroniche." p. 14: "Le fatture elettroniche vanno sempre inviate ai propri clienti attraverso il SdI (Sistema di Interscambio), altrimenti sono considerate non emesse." EC: "Italy has a mandatory Business-to-Business (B2B) and Business-to-Consumer (B2C) eInvoicing regime in place." | O, GUIDA |
| 2 | IT-345 | `b2c.status` | **CLEARED** (S→O) | GUIDA p. 1: the duty applies "sia nel caso in cui la cessione/prestazione è effettuata da un soggetto Iva verso un consumatore finale (operazioni B2C …)". EC: "As of January 2019, business-to-consumer (B2C) eInvoicing is mandatory." | O, GUIDA |
| 3 | IT-359 | `timeline[2]` | **CLEARED** (S→O) | GUIDA p. 1 (row 1). TUIVA art. 77(14): "le disposizioni di cui al presente articolo si applicano alle fatture emesse a partire dal 1° gennaio 2019." | O, GUIDA |
| 4 | IT-361 | `timeline[4]` | **CLEARED** (S→O) | C32: "a decorrere dal 1° gennaio 2024, per tutti i soggetti che adottano il" forfetario. EC: "As of January 2024, the turnover-related exclusion from the obligation was removed." | O, C32 |
| 5 | IT-363 | `timeline[6]` | **CLEARED** (S→O) | MOTIVI: "20 novembre 2026 Fattura elettronica – pubblicazione dei documenti, in italiano e in inglese, Allegato A - Specifiche tecniche (versione 1.10)". SCHEDA: "Documentazione utilizzabile dall' 11 gennaio 2027". | O, MOTIVI |
| 6 | IT-341 | `b2b.details[3]` | **CLEARED** (S→O) | ST110 version table: "1.9.1 31/03/2026 Introdotto nuovo controllo sulla fattura con codice 00327"; "1.10 20/11/2026 Introdotti riferimenti normativi relativi al D.Lgs 10/2026." SCHEDA still links the 1.9.1 file. | O, SCHEDA |
| 7 | IT-338 | `b2b.details[0]` | **CLEARED** (L→O) | GUIDA p. 3: "Sono obbligati ad emettere la fattura elettronica tutti i soggetti, residenti o stabiliti in Italia, titolari di partita Iva …". C32 as row 4. | O, GUIDA |
| 8 | IT-356 | `simplified` | **CLEARED WITH EDIT** | `simplified: 'A simplified invoice (fattura semplificata) is allowed up to a total of €400 including VAT. The limit does not apply to flat-rate (forfettario) suppliers or to suppliers under the EU cross-border franchise. It is also an e-invoice (format FSM10) and goes through SdI.',` Focus 3. FSM10: SCHEDA "Schema_VFSM10_v1.0.3.xsd". | O, ST110 |
| 11 | IT-339 | `b2b.details[1]` | **CLEARED** (L→O) | GUIDA p. 5: "Se la fattura viene predisposta ed inviata al cliente in forma diversa da quella XML ovvero con modalità diverse dal Sistema di Interscambio … tale fattura si considera non emessa"; p. 15: "il SdI … esegue alcuni controlli e, se tali controlli sono superati, trasmette il file all'indirizzo telematico presente nella fattura." | O, GUIDA |
| 12 | IT-340 | `b2b.details[2]` | **CLEARED** (L→O) | R103: the rejection does not make the invoice late "laddove il problema che vi ha dato corso venga corretto nei cinque giorni successivi alla ricezione del messaggio che dà conto dello scarto stesso"; resent "con la data ed il numero del documento originario". ST110 § 1.6: "La ricevuta di scarto viene recapitata … entro 5 giorni dalla corretta ricezione del file". | O, R103 |
| 13 | IT-342 | `b2b.details[4]` | **CLEARED** (L→O) | GUIDA p. 6: "il fornitore dovrà rilasciare al suo cliente una copia informatica o analogica della fattura elettronica, ricordandogli che la fattura originale è quella elettronica"; p. 9: "tale file potrà essere anche visualizzato e salvato in formato PDF, ma occorre ricordarsi che il file da inviare al SdI è quello XML." | O, GUIDA |
| 14 | IT-343 | `b2b.formats` | **CLEARED** (L→O) | ST110 § 2.1.1: "FormatoTrasmissione: … Va sempre valorizzato con “FPR12”." § 4: "FPR12 Formato di Trasmissione fattura verso privati". | O, ST110 |
| 15 | IT-348 | `b2c.formats` | **CLEARED** (L→O) | As row 14. | O, ST110 |
| 16 | IT-354 | `b2g.formats` | **CLEARED** (L→O) | ST110 check 00427: "<CodiceDestinatario> di 7 caratteri a fronte di 1.1.3 <FormatoTrasmissione> con valore FPA12 o … di 6 caratteri a fronte di … FPR12"; XSD `<xs:enumeration value="FPA12">`. EC: "The national XML format, FatturaPA, … is mandatory for all B2G transactions." | O, ST110 |
| 17 | IT-344 | `b2b.channel` | **CLEARED** (L→O) | GUIDA p. 14: "a) un servizio online presente nel portale “Fatture e Corrispettivi” … c) una PEC … all'indirizzo “sdi01@pec.fatturapa.it” d) un canale telematico (SFTP o Web Service) preventivamente attivato con il SdI." | O, GUIDA |
| 18 | IT-349 | `b2c.channel` | **CLEARED** (L→O) | TUIVA art. 77(3): "sono emesse esclusivamente fatture elettroniche utilizzando il Sistema di interscambio". | O, TUIVA |
| 19 | IT-355 | `b2g.channel` | **CLEARED** (L→O) | TUIVA art. 74(3) (heading "articolo 1, commi da 209 a 214, legge 24 dicembre 2007, n. 244"): "La trasmissione delle fatture elettroniche avviene attraverso il Sistema di interscambio". EC: "All suppliers to public administrations are required to issue and transmit eInvoices via the Sistema di Interscambio (SDI) platform". | O, TUIVA |
| 20 | IT-346 | `b2c.details[0]` | **CLEARED** (L→O) | DPR art. 22 = TUIVA art. 81(1): "L'emissione della fattura non è obbligatoria, se non è richiesta dal cliente non oltre il momento di effettuazione dell'operazione: a) per le cessioni di beni effettuate da commercianti al minuto …". TUIVA art. 82(1) (heading "articolo 2 decreto legislativo 5 agosto 2015, n. 127"): "memorizzano elettronicamente e trasmettono telematicamente all'Agenzia delle entrate i dati relativi ai corrispettivi giornalieri." | O, TUIVA |
| 21 | IT-347 | `b2c.details[1]` | **CLEARED** (L→O) | GUIDA p. 6: "inserendo il valore “0000000” se il cliente è un consumatore finale". TUIVA art. 77(3): "Le fatture elettroniche emesse nei confronti dei consumatori finali sono rese disponibili a questi ultimi dai servizi telematici dell'Agenzia delle entrate; una copia della fattura elettronica ovvero in formato analogico sarà messa a disposizione direttamente da chi emette la fattura. È comunque facoltà dei consumatori rinunciare alla copia". | O, GUIDA |
| 22 | IT-351 | `b2g.details[0]` | **CLEARED** (L→O) | TUIVA art. 74(2): "non possono accettare le fatture emesse o trasmesse in forma cartacea né possono procedere ad alcun pagamento, nemmeno parziale, sino all'invio in forma elettronica." (3) as row 19. | O, TUIVA |
| 23 | IT-352 | `b2g.details[1]` | **CLEARED WITH EDIT** | `'The invoice must carry the six-character code of the receiving public office and, where they apply, the tender code (CIG) and the project code (CUP). A public body may not pay an invoice that lacks them.'` Six characters: 00427 (row 16). CIG/CUP: focus 7. The name "Codice Univoco Ufficio" is on no page I could open (indicepa, fatturapa, agid blocked), so it leaves the sentence; it may stay as the field's `local` label (row 27). | O, TUIVA |
| 24 | IT-353 | `b2g.details[2]` | **CLEARED** (L→O) | TUIVA art. 65(1) (heading "articolo 17-ter decreto del Presidente della Repubblica 26 ottobre 1972, n. 633"): for public administrations "l'imposta è in ogni caso versata dai medesimi"; (3): until "la misura speciale di deroga rilasciata dal Consiglio dell'Unione europea". ST110: "S scissione dei pagamenti". | O, TUIVA |

### B. `src/it.js`: national fields

| Row | Ledger | Key | Verdict | Evidence / paste-ready text | Record |
|---|---|---|---|---|---|
| 25 | IT-364 | `national[0]` | **CLEARED WITH EDIT** | `note: 'The seven-character code tells SdI where to deliver the invoice. Enter 0000000 if the customer receives by certified email (then fill PECDestinatario) or has given neither a code nor a PEC address.'` Focus 6. | O, ST110 |
| 26 | IT-365 | `national[1]` | **CLEARED** (L→O) | GUIDA p. 6 (row 21); ST110 § 2: customer's "codice fiscale" where not acting in business. | O, GUIDA |
| 27 | IT-366 | `national[2]` | **CLEARED WITH EDIT** | `note: 'The six-character code of the receiving public office. With format FPA12 the recipient code must have six characters.'` 00427 (row 16). The IPA clause is not on any page I could open (indicepa.gov.it 403). `local: 'Codice Univoco Ufficio'` stays as a field label only; the record does not cover the name. | O, ST110 |
| 28 | IT-367 | `national[3]` | **CLEARED WITH EDIT** | `basis: 'Art. 25 DL 66/2014 (art. 75 D.Lgs. 10/2026 from 1 January 2027); FatturaPA', note: 'The CIG is required unless the contract is excluded from payment traceability under Law 136/2010. The CUP is required for public works, extraordinary maintenance, EU-funded projects and other projects that need one. A public body may not pay an invoice that lacks them.'` Focus 7. | O, TUIVA |
| 29 | IT-368 | `national[4]` | **CLEARED** (L→O) | ST110 § 4: "I IVA ad esigibilità immediata", "S scissione dei pagamenti", and D for deferred. Basis art. 17-ter confirmed by the heading of TUIVA art. 65 (row 24). | O, ST110 |
| 30 | IT-369 | `national[5]` | **CLEARED** (L→O) | ST110 § 4: "RF19 Regime forfetario (Artt. 232-243, D.Lgs. 117/2026)". | O, ST110 |
| 31 | IT-370 | `national[6]` | **CLEARED** (L→O) | ST110: "IscrizioneREA (gli elementi indicati di seguito devono essere obbligatoriamente valorizzati nei soli casi di società soggette al vincolo dell'iscrizione nel registro delle imprese ai sensi dell'art. 2250 del codice civile)". | O, ST110 |
| 32 | IT-371 | `national[7]` | **CLEARED** (L→O) | BOLLO: "determinato un importo dovuto di 2 euro"; "la somma degli importi delle operazioni presenti risulta maggiore di 77,47 euro"; Natura "N2.1 e N2.2 (operazioni non soggette a Iva) ‒ N3.5 e N3.6 (operazioni non imponibili Iva) ‒ N4 (operazioni esenti Iva)"; flag "campo “Bollo virtuale”"; "articolo 15 del Dpr n. 642/1972". | O, BOLLO |

### C. `src/it.js`: rules, sector notes, requirement notes, airline

| Row | Ledger | Key | Verdict | Evidence / paste-ready text | Record |
|---|---|---|---|---|---|
| 33 | IT-372 | `rules[0]` | **CLEARED** (L→O) | TUIVA art. 72(1): "Per ciascuna operazione imponibile il soggetto che effettua la cessione del bene o la prestazione del servizio emette fattura"; art. 81(1)(a), (b): retail and "prestazioni alberghiere e le somministrazioni di alimenti e bevande effettuate dai pubblici esercizi". Same text in DPR art. 22. | O, TUIVA |
| 34 | IT-373 | `rules[1]` | **CLEARED WITH EDIT** | `{ title: 'Deadline', text: 'Send an immediate invoice to SdI within 12 days of the supply. A deferred invoice covering a month’s deliveries, backed by delivery notes, can be sent by the 15th day of the following month. The 12 days are not extended when the last day falls on a Saturday or public holiday (Revenue Agency Risposta 129/2020).', law: 'Art. 21(4) DPR 633/1972 (art. 72(4) D.Lgs. 10/2026 from 1 January 2027)' },` Focus 2. R129 quotes art. 21(4): "entro dodici giorni dall'effettuazione dell'operazione determinata ai sensi dell'articolo 6". GUIDA p. 3: "fattura (elettronica) differita” entro il giorno 15 del mese successivo … articolo 21, comma 4 lett. a), del Dpr n. 633/72". TUIVA art. 72(4): "La fattura è emessa entro dodici giorni dall'effettuazione dell'operazione"; (a) "entro il giorno 15 del mese successivo". | O, R129 |
| 35 | IT-374 | `rules[2]` | **CLEARED** (L→O) | DPR art. 17: "con l'annotazione «inversione contabile»"; ST110: "N6.1 inversione contabile – cessione di rottami …" to "N6.9 inversione contabile – altri casi". | O, ST110 |
| 36 | IT-375 | `rules[3]` | **CLEARED WITH EDIT** | `{ title: 'Rates', text: '22% standard; 10% for hotels, restaurants, passenger transport and some food and building work; 4% for basic foodstuffs (such as fresh milk, bread and vegetables), books and newspapers; 5% for a short list (such as some fresh herbs, social-cooperative services and urban transport by water).' },` Focus 4. 22%: TUIVA art. 34(1) "nella misura del 22 per cento"; 10%: Part IV nos. 101, 102, 112, 121. | O, TUIVA |
| 37 | IT-376 | `rules[4]` | **CLEARED** (L→O) | ST110 § 2.1.1: "‘XXXXXXX’, in caso di fattura emessa verso soggetti non stabiliti in Italia, e inviata al Sistema di Interscambio al fine di trasmettere i dati ex comma 4 dell'articolo 77 del D.Lgs. 10/2026"; TD17, TD18, TD19 in the TipoDocumento list (§ 3.2). TUIVA art. 77(4): from 1 July 2022 "i dati … sono trasmessi telematicamente utilizzando il Sistema di interscambio". | O, ST110 |
| 38 | IT-377 | `rules[5]` | **CLEARED** (L→O) | GUIDA p. 12: "Il forfettario deve obbligatoriamente indicare in fattura il riferimento normativo da cui scaturisce la non indicazione dell'Iva"; p. 13: "nel valore dell'importo totale del documento devono essere ricompresi anche i 2 euro dell'imposta di bollo." | O, GUIDA |
| 39 | IT-378 | `rules[6]` | **CLEARED WITH EDIT** | `{ title: 'Retention', text: 'Keep invoices as art. 39 DPR 633/1972 and art. 22 DPR 600/1973 require. Issuer and recipient must both keep e-invoices in compliant electronic preservation (conservazione a norma); the tax agency offers a free service.' },` Focus 8. GUIDA p. 21: "Per legge (art. 39 del Dpr n. 633/1972) sia chi emette sia chi riceve una fattura elettronica è obbligato a conservarla a norma"; "L'Agenzia delle entrate mette tuttavia a disposizione, gratuitamente, un servizio di conservazione a norma per tutte le fatture elettroniche emesse e ricevute". "10 years" dropped. | O, GUIDA |
| 40 | IT-379 | `sectorNotes.airlines.all[0]` | **CLEARED** (L→O) | DPR Table A Part III: "127-novies) prestazioni di trasporto di persone e dei rispettivi bagagli al seguito, escluse quelle esenti a norma dell'articolo 10, numero 14)". TUIVA Part IV "112) prestazioni di trasporto di persone e dei rispettivi bagagli al seguito" (10%). | O, TUIVA |
| 41 | IT-380 | `sectorNotes.airlines.all[1]` | **CLEARED** (L→O) | DPR art. 9 = TUIVA art. 49(1)(a): "i trasporti di persone eseguiti in parte nel territorio dello Stato e in parte in territorio estero in dipendenza di unico contratto" are "non imponibili". | O, TUIVA |
| 42 | IT-394 | `airline` | **CLEARED** (L→O) | Rows 40 and 41. | O, TUIVA |
| 43 | IT-381 | `sectorNotes.retail.b2c[0]` | **CLEARED** (L→O) | TUIVA art. 82(1) (row 20); SCHEDA lists "Corrispettivi da Registratori telematici". | O, TUIVA |
| 44 | IT-382 | `sectorNotes.retail.b2b[0]` | **CLEARED** (L→O) | TUIVA art. 81(3) (DPR art. 22): "Gli imprenditori che acquistano beni che formano oggetto dell'attività propria dell'impresa da commercianti al minuto … sono obbligati a richiederla"; art. 77(3) (row 18). | O, TUIVA |
| 45 | IT-383 | `sectorNotes.wholesale.b2b[0]` | **CLEARED** (L→O) | ST110: "TD24 Fattura differita di cui all'art. 72, comma 4, lett. a)". | O, ST110 |
| 46 | IT-384 | `sectorNotes.construction.b2b[0]` | **CLEARED** (L→O) | DPR art. 17: "Le disposizioni di cui al quinto comma si applicano anche: a) … settore edile da soggetti subappaltatori …; a-ter) alle prestazioni di servizi di pulizia, di demolizione, di installazione di impianti e di completamento relative ad edifici". ST110: "N6.3 inversione contabile – subappalto nel settore edile"; "N6.7 inversione contabile – prestazioni comparto edile". | O, ST110 |
| 47 | IT-385 | `sectorNotes.construction.b2c[0]` | **CLEARED** (L→O) | DPR Part III "127-quaterdecies) prestazioni di servizi dipendenti da contratti di appalto relativi alla costruzione di case di abitazione …"; TUIVA Part IV "121) prestazioni aventi per oggetto interventi di recupero del patrimonio edilizio … realizzati su fabbricati a prevalente destinazione abitativa privata". | O, TUIVA |
| 48 | IT-386 | `sectorNotes.hospitality.all[0]` | **CLEARED** (L→O) | TUIVA Part IV "101) prestazioni rese ai clienti alloggiati nelle strutture ricettive …"; "102) somministrazioni di alimenti e bevande …". DPR Part III nos. 120, 121. | O, TUIVA |
| 49 | IT-387 | `sectorNotes.ecommerce.b2c[0]` | **CLEARED** (L→O) | TUIVA art. 81(1)(a): retail sales "per corrispondenza" need no invoice unless asked. | O, TUIVA |
| 50 | IT-388 | `sectorNotes.services.b2b[0]` | **CLEARED** (L→O) | ST110: "DatiRitenuta (i seguenti elementi vanno valorizzati nei casi in …", "DatiCassaPrevidenziale (i seguenti elementi vanno valorizzati …". GUIDA p. 9: "inserimento del campo relativo alla ritenuta d'imposta ovvero della cassa previdenziale". | O, ST110 |
| 51 | IT-389 | `reqNotes.issueDate` | **CLEARED** (L→O) | R129: "nel documento deve essere indicata la data dell'operazione mentre la data di emissione è valorizzata direttamente dallo SdI all'atto della trasmissione del file al sistema." | O, R129 |
| 52 | IT-390 | `reqNotes.buyerVat` | **CLEARED** (L→O) | TUIVA art. 72(2)(f) (DPR art. 21(2)): "numero di partita IVA del soggetto cessionario o committente … nel caso in cui il cessionario o committente … non agisce nell'esercizio d'impresa, arte o professione, codice fiscale". | O, TUIVA |
| 53 | IT-391 | `reqNotes.rate` | **CLEARED WITH EDIT** | `rate: 'Where no VAT is charged, the XML must give a Natura code explaining why, for example N3.2 for intra-EU supplies or an N6.x code (N6.1 to N6.9) for reverse charge. The plain codes N2, N3 and N6 are no longer accepted.',` Focus 5. ST110: "N3.2 non imponibili - cessioni intraunionali". | O, ST110 |
| 54 | IT-392 | `reqNotes.spec` | **CLEARED** (L→O) | ST110: "TD01 Fattura", "TD04 Nota di Credito", "Divisa: tipo di valuta utilizzata per l'indicazione degli importi."; FPR12/FPA12 rows 14, 16. | O, ST110 |
| 55 | IT-393 | `reqNotes.payment` | **CLEARED** (L→O) | ST110 XSD: `<xs:element name="DatiPagamento" type="DatiPagamentoType" minOccurs="0" maxOccurs="unbounded" />`; "MP05 bonifico". | O, ST110 |

### D. Outside the ledger scope, fixes the in-scope work requires

**Checklist it-2 (`src/checklists.js`, IT-404).** Replace the line with:

```js
    { id: 'it-2', text: 'Send an immediate invoice to SdI within 12 days of the transaction. The deadline is not extended when the 12th day falls on a Saturday or public holiday.', who: 'All businesses', scope: 'all', deadline: null, checked: true, check: { type: 'O', url: 'https://www.agenziaentrate.gov.it/portale/documents/20143/2471145/Risposta+n.+129+del+14+maggio+2020.pdf/864c1fd5-ff7b-532e-5e3e-3e29ea62d436', checked: '2026-12-09', ref: 'CV-IT focus 2 (it-2 as edited)' }, source: 'Art. 21(4) DPR 633/1972; Revenue Agency Risposta 129/2020' },
```

Evidence: focus 2. The old text says the opposite of its own O source.

**timeline[5] (`src/it.js`, IT-362).** Replace with:

```js
    { date: '31 Mar 2026', text: 'FatturaPA technical specifications 1.9.1 (dated 31 Mar 2026), replaced by version 1.10 (dated 20 Nov 2026; adds regime RF21, the flat-rate scheme of art. 86 of D.Lgs. 117/2017).' },
```

Evidence: focus 12. The existing record `RECORDS.IT['timeline[5]']` (GV4-2, url null) is replaced by the CV_IT record in section G, which names ST110.

**Optional, checklist it-4 (IT-406, `textChecked: false`).** The text "Quote the office code, the CIG and CUP codes where they apply, and apply split payment." is now supported by TUIVA arts. 75 and 65 (rows 23, 24, 28). If wanted: `textChecked: true`, `source: 'Art. 25 DL 66/2014; art. 17-ter DPR 633/1972 (arts. 75 and 65 D.Lgs. 10/2026 from 1 January 2027)'`, check `{ type: 'O', url: TUIVA, checked: '2026-12-09', ref: 'CV-IT rows 24 and 28 (it-4 text)' }`. Not counted.

### E. `src/it.js`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 68 | IT-395 | `sources[0]` | **CLEARED** (S→O) | Opened, 200; title page "LA FATTURA ELETTRONICA E I SERVIZI GRATUITI DELL'AGENZIA DELLE ENTRATE (DICEMBRE 2025)". | O, GUIDA |
| 69 | IT-396 | `sources[1]` | **CLEARED** (S→O) | Opened, 200; title as in src. | O, SCHEDA |
| 70 | IT-397 | `sources[2]` | **CLEARED WITH EDIT** | Focus 9. `{ title: 'Allegato A: specifiche tecniche vers. 1.10 (aggiornate al 24 novembre 2026)', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/allegato-a-specifiche-tecniche-vers-1-10_', type: 'O' },` | O, ST110 |
| 71 | IT-398 | `sources[3]` | **CLEARED WITH EDIT** (S only) | Host 403 for me. A web search lists the exact URL with the title "about us", and agid.gov.it's "PEPPOL Authority" pages in the same results describe AgID as Italy's PEPPOL Authority (S-p, medium; search summaries, not verbatim). Change `type: 'O'` to `type: 'S'`. Nobody has opened this page. | S, peppol.agid.gov.it/en/about-us/ |
| 72 | IT-399 | `sources[4]` | **CLEARED** (S→O) | Opened, 200; labelled "VERIFIED". | O, EC |
| 73 | IT-400 | `sources[5]` | **CLEARED WITH EDIT** (replace) | Focus 10: remove Fisco7. Put the Testo unico in its slot so the later indices do not move: `{ title: 'Decreto legislativo 19 gennaio 2026, n. 10: Testo unico IVA (applies from 1 January 2027; Gazzetta Ufficiale)', url: 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg', type: 'O' },` | O, TUIVA |
| 74 | IT-401 | `sources[6]` | **REJECTED** | Press page, not official; not opened and not used. Keep it under "Other sources (not yet verified as official)" with no type, or drop it. No record. |
| 75 | IT-402 | `sources[7]` | **REJECTED** | Vendor page; as row 74. |

Paste-ready IT block for the changed fields (rows 8, 23, 25, 27, 28, 34, 36, 39, 53, 70, 71, 73; timeline[5] from section D; other fields unchanged):

```js
  simplified: 'A simplified invoice (fattura semplificata) is allowed up to a total of €400 including VAT. The limit does not apply to flat-rate (forfettario) suppliers or to suppliers under the EU cross-border franchise. It is also an e-invoice (format FSM10) and goes through SdI.',
  // b2g.details:
      'The invoice must carry the six-character code of the receiving public office and, where they apply, the tender code (CIG) and the project code (CUP). A public body may not pay an invoice that lacks them.',
  // reqNotes:
    rate: 'Where no VAT is charged, the XML must give a Natura code explaining why, for example N3.2 for intra-EU supplies or an N6.x code (N6.1 to N6.9) for reverse charge. The plain codes N2, N3 and N6 are no longer accepted.',
  // national[0], [2], [3]:
    { label: 'Recipient code or certified email address', value: 'ABC1234', bt: 'CodiceDestinatario / PECDestinatario', basis: 'FatturaPA', note: 'The seven-character code tells SdI where to deliver the invoice. Enter 0000000 if the customer receives by certified email (then fill PECDestinatario) or has given neither a code nor a PEC address.', only: ['b2b'], local: 'Codice destinatario o PEC' },
    { label: 'Office code of the public body', value: 'UFABCD', bt: 'CodiceDestinatario (6 characters)', basis: 'FatturaPA', note: 'The six-character code of the receiving public office. With format FPA12 the recipient code must have six characters.', only: ['b2g'], local: 'Codice Univoco Ufficio' },
    { label: 'Tender and project codes', value: 'CIG 1234567ABC · CUP J11B21000010001', bt: 'CodiceCIG / CodiceCUP', basis: 'Art. 25 DL 66/2014 (art. 75 D.Lgs. 10/2026 from 1 January 2027); FatturaPA', note: 'The CIG is required unless the contract is excluded from payment traceability under Law 136/2010. The CUP is required for public works, extraordinary maintenance, EU-funded projects and other projects that need one. A public body may not pay an invoice that lacks them.', only: ['b2g'], local: 'CIG e CUP' },
  // rules[1], [3], [6]:
    { title: 'Deadline', text: 'Send an immediate invoice to SdI within 12 days of the supply. A deferred invoice covering a month’s deliveries, backed by delivery notes, can be sent by the 15th day of the following month. The 12 days are not extended when the last day falls on a Saturday or public holiday (Revenue Agency Risposta 129/2020).', law: 'Art. 21(4) DPR 633/1972 (art. 72(4) D.Lgs. 10/2026 from 1 January 2027)' },
    { title: 'Rates', text: '22% standard; 10% for hotels, restaurants, passenger transport and some food and building work; 4% for basic foodstuffs (such as fresh milk, bread and vegetables), books and newspapers; 5% for a short list (such as some fresh herbs, social-cooperative services and urban transport by water).' },
    { title: 'Retention', text: 'Keep invoices as art. 39 DPR 633/1972 and art. 22 DPR 600/1973 require. Issuer and recipient must both keep e-invoices in compliant electronic preservation (conservazione a norma); the tax agency offers a free service.' },
  // timeline[5]:
    { date: '31 Mar 2026', text: 'FatturaPA technical specifications 1.9.1 (dated 31 Mar 2026), replaced by version 1.10 (dated 20 Nov 2026; adds regime RF21, the flat-rate scheme of art. 86 of D.Lgs. 117/2017).' },
  // sources[2], [3], [5]:
    { title: 'Allegato A: specifiche tecniche vers. 1.10 (aggiornate al 24 novembre 2026)', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/allegato-a-specifiche-tecniche-vers-1-10_', type: 'O' },
    { title: 'PEPPOL Authority: About us (AgID)', url: 'https://peppol.agid.gov.it/en/about-us/', type: 'S' },
    { title: 'Decreto legislativo 19 gennaio 2026, n. 10: Testo unico IVA (applies from 1 January 2027; Gazzetta Ufficiale)', url: 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg', type: 'O' },
```

Set `lastReviewed: '2026-12-09'` when the block is applied. The file header comment ("check against DPR 633/1972 …") can add "and, from 1 January 2027, D.Lgs. 10/2026".

### F. `src/legal.js` → `it`

All filled rows: `url` = TUIVA unless stated, `checked: '2026-12-09'`, `checkType: 'O'`. Rows 56 to 65 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled). Citation format: focus 1.

| Row | Ledger | Key | Verdict | Paste-ready line / evidence |
|---|---|---|---|---|
| 10 | IT-847 | `main` | **CLEARED WITH EDIT** | Title and cite right (DPR PDF opens: "Decreto del Presidente della Repubblica del 26 ottobre 1972 n. 633"). `note: 'Revenue Agency PDF of a 2015 consolidation: it still shows a 21% standard rate and predates the 12-day invoice rule. From 1 January 2027 most of the decree is repealed (art. 170 D.Lgs. 10/2026) and replaced by the Testo unico IVA, D.Lgs. 19 January 2026 n. 10 (GU n. 24 of 30 January 2026, S.O. n. 4).', checked: '2026-12-09', checkType: 'O'`. Add `rules: [{ title: 'Testo unico IVA (applies from 1 January 2027)', cite: 'D.Lgs. 10/2026', url: 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg', type: O, checked: '2026-12-09' }]` and `lastAmendment: { text: 'D.Lgs. 19 January 2026 n. 10, Testo unico IVA: in force 31 January 2026, applies from 1 January 2027; repeals most of DPR 633/1972 from that date', checked: '2026-12-09' }`. On 1 January 2027 make D.Lgs. 10/2026 the main act. |
| 9 | IT-853 | `reverse` | **CLEARED WITH EDIT** | `reverse: { art: 'art. 17, sixth paragraph, DPR 633/1972 (to 31 December 2026); art. 64(6) D.Lgs. 10/2026 (from 1 January 2027)', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` DPR art. 17 quote in row 46; TUIVA art. 64 (heading "articolo 17 decreto del Presidente della Repubblica …") (6): "Le disposizioni di cui al comma 5 si applicano anche: a) … rese nel settore edile da soggetti subappaltatori …; c) alle prestazioni di servizi di pulizia, di demolizione, di installazione di impianti e di completamento relative a edifici". Note: DPR letter a-ter becomes letter c. |
| 56 | IT-848 | `content` | **CLEARED WITH EDIT** | `content: { art: 'art. 21(2) DPR 633/1972 (to 31 December 2026); art. 72(2) D.Lgs. 10/2026 (from 1 January 2027); simplified invoice art. 21-bis (art. 73)', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` TUIVA art. 72(2): "La fattura contiene le seguenti indicazioni: a) data di emissione; b) numero progressivo che la identifichi in modo univoco; …". R129 cites "comma 2, lettera g-bis" of art. 21 for today. |
| 57 | IT-849 | `deadline` | **CLEARED WITH EDIT** | `deadline: { art: 'art. 21(4) DPR 633/1972 (to 31 December 2026): within 12 days of the supply; deferred invoice by the 15th of the following month; not extended for Saturdays or holidays (Risposta 129/2020); art. 72(4) D.Lgs. 10/2026 (from 1 January 2027)', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` Row 34. |
| 58 | IT-850 | `simplified` | **CLEARED WITH EDIT** | `simplified: { art: 'art. 21-bis DPR 633/1972 (to 31 December 2026); art. 73 D.Lgs. 10/2026 (from 1 January 2027): €100 in the Act, which lets the Minister raise it to €400; SdI applies €400 (check 00460), with no limit for flat-rate and EU-franchise suppliers', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` Focus 3. |
| 59 | IT-851 | `retention` | **CLEARED WITH EDIT** | `retention: { art: 'art. 39 DPR 633/1972 (to 31 December 2026); art. 95(3) D.Lgs. 10/2026 (from 1 January 2027): kept as art. 22 DPR 600/1973 requires; e-invoices in electronic preservation under the decree adopted under art. 21(5) of the CAD (D.Lgs. 82/2005)', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` TUIVA art. 95(3) quoted in focus 8. The retention period itself is not stated (Normattiva blocked). |
| 60 | IT-852 | `einvoice` | **CLEARED WITH EDIT** | `einvoice: { art: 'B2B and B2C through SdI since 1 January 2019: art. 1 D.Lgs. 127/2015 (as amended by Law 205/2017, art. 1(916–919)); B2G: art. 1(209–214) Law 244/2007 and DM 55/2013; arts. 77 and 74 D.Lgs. 10/2026 (from 1 January 2027)', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` Art. 77 heading "(articolo 1 decreto legislativo 5 agosto 2015, n. 127; articolo 1, commi 916, 917, 918 e 919, legge 27 dicembre 2017, n. 205)"; art. 77(2) names "3 aprile 2013, n. 55"; art. 74 heading (row 19); art. 77(10): otherwise "la fattura si intende non emessa". The researcher's "art. 1(3)" paragraph is not in any heading I saw, so the text cites art. 1 without the paragraph. |
| 61 | IT-854 | `rates` | **CLEARED WITH EDIT** | `rates: { art: 'art. 16 and Table A DPR 633/1972 (to 31 December 2026); art. 34 and Table A, Parts II (4%), III (5%) and IV (10%), D.Lgs. 10/2026 (from 1 January 2027); 22% standard', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` Focus 4. Today's part number for the 5% list ("II-bis") was not seen, so the line gives no part numbers for the DPR. |
| 62 | IT-855 | `oss` | **CLEARED WITH EDIT** | `oss: { art: 'arts. 74-quinquies (non-Union scheme), 74-sexies (Union scheme) and 74-sexies.1 (import scheme) DPR 633/1972 (to 31 December 2026); arts. 149, 150 and 151 D.Lgs. 10/2026 (from 1 January 2027)', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` Headings: art. 149 "Regime speciale per i servizi resi da soggetti non UE (articolo 74-quinquies …)"; art. 150 "… vendite a distanza intraunionali di beni … (articolo 74-sexies …)"; art. 151 "Regime speciale per la vendita a distanza di beni importati … (articolo 74-sexies.1 …)". OSS: "Per accedere al nuovo regime Regime opzionale OSS (One Stop Shop) è necessario registrarsi mediante le funzionalità presenti nell'area riservata". |
| 63 | IT-856 | `smallbiz` | **CLEARED WITH EDIT** | `smallbiz: { art: 'Flat-rate regime: art. 1(54–89) Law 190/2014; EU cross-border franchise: arts. 70-terdecies to 70-duovicies DPR 633/1972 (to 31 December 2026); arts. 157 and 158–167 D.Lgs. 10/2026 (from 1 January 2027). Thresholds not checked', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` Art. 157: "applicano … il regime di cui all'articolo 1, commi da 54 a 89, della legge 23 dicembre 2014, n. 190"; art. 158 heading "(articolo 70-terdecies …)"; art. 167 "Cessazione del regime di franchigia (articolo 70–duovicies …)". |
| 64 | IT-857 | `reporting` | **CLEARED WITH EDIT** | `reporting: { art: 'Cross-border transaction data through SdI (since 1 July 2022) under art. 1 D.Lgs. 127/2015; daily takings sent electronically under art. 2 D.Lgs. 127/2015; arts. 77(4) and 82 D.Lgs. 10/2026 (from 1 January 2027)', url: TUIVA, checked: '2026-12-09', checkType: 'O' },` Art. 77(4): "Con riferimento alle operazioni effettuate a partire dal 1° luglio 2022, i dati … sono trasmessi telematicamente utilizzando il Sistema di interscambio"; art. 82 heading "(articolo 2 decreto legislativo 5 agosto 2015, n. 127 …)". The researcher's "3-bis" is not in an opened text and is left out. |
| 65 | IT-858 | `penalties` | **CLEARED WITH EDIT** (cite only) | `penalties: { art: 'Invoice not issued, or issued other than through SdI: art. 6 D.Lgs. 471/1997 (Revenue Agency guide, December 2025); art. 77(10) D.Lgs. 10/2026 refers to art. 31 of the sanctions code, D.Lgs. 173/2024 (from 1 January 2027)', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/guida_fattura_elettronica_dicembre_2025', checked: '2026-12-09', checkType: 'O' },` GUIDA p. 5: "tale fattura si considera non emessa, con conseguenti sanzioni (di cui all'art. 6 del Dlgs n. 471/1997)"; TUIVA art. 77(10): "si applicano le sanzioni previste dall'articolo 31 del testo unico delle sanzioni tributarie amministrative e penali, di cui al decreto legislativo 5 novembre 2024, n. 173". No amounts: R129's figures are the 2020 wording, and whether D.Lgs. 173/2024 already applies today could not be checked (Normattiva blocked). |

### G. `src/products.js`

| Row | Ledger | Key | Verdict | Paste-ready cell and record |
|---|---|---|---|---|
| 66 | IT-1333 | `accommodation.IT` | **CLEARED WITH EDIT** (filled) | `IT: { rate: 10, basis: REDUCED, note: 'Table A Part III no. 120 DPR 633/1972 (Part IV no. 101 D.Lgs. 10/2026 from 1 January 2027).' },` DPR "120) prestazioni rese ai clienti alloggiati nelle strutture ricettive di cui all'articolo 6 della legge 17 maggio 1983, n. 217" (Part III = "ALIQUOTA DEL 10%"); TUIVA Part IV "101) prestazioni rese ai clienti alloggiati nelle strutture ricettive di cui all'allegato 1 del decreto legislativo 23 maggio 2011, n. 79". Record: `{ cat: 'accommodation', state: 'IT', type: 'O', url: IT_TUIVA, checked: '2026-12-09', ref: 'CV-IT row 66' }` |
| 67 | IT-1334 | `culture.IT` | **CLEARED WITH EDIT** (filled) | `IT: { rate: 10, basis: REDUCED, note: 'Theatre, opera, ballet, concerts and circus: Table A Part III no. 123 DPR 633/1972 (Part IV no. 104 D.Lgs. 10/2026 from 1 January 2027). Museum entry was not checked.' },` DPR "123) spettacoli teatrali di qualsiasi tipo, compresi opere liriche, balletto, prosa, operetta, commedia musicale, rivista; concerti vocali e strumentali; attivita' circensi …"; TUIVA Part IV "104)" same words. Record: `{ cat: 'culture', state: 'IT', type: 'O', url: IT_TUIVA, checked: '2026-12-09', ref: 'CV-IT row 67' }` |

---

## H. `src/verified.js` (suggested batch)

```js
// Country verification IT (docs/country-verify/it-verified.md), checked 9 December 2026.
// O = opened (agenziaentrate.gov.it, gazzettaufficiale.it, the Commission page); S = search result only
// (peppol.agid.gov.it refuses the proxy: row 71).
const IT_AE = 'https://www.agenziaentrate.gov.it/portale/documents/';
const IT_GUIDA = `${IT_AE}d/guest/guida_fattura_elettronica_dicembre_2025`;
const IT_ST110 = `${IT_AE}d/guest/allegato-a-specifiche-tecniche-vers-1-10_`;
const IT_SCHEDA = 'https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.10-utilizzabili-dall-11-gennaio-2027';
const IT_MOTIVI = `${IT_AE}d/guest/motivi_dell_aggiornamento_20novembre2026`;
const IT_TUIVA = 'https://www.gazzettaufficiale.it/eli/id/2026/01/30/26G00022/sg';
const IT_R129 = `${IT_AE}20143/2471145/Risposta+n.+129+del+14+maggio+2020.pdf/864c1fd5-ff7b-532e-5e3e-3e29ea62d436`;
const IT_R103 = `${IT_AE}20143/6101204/Risposta+n.+103_2024.pdf/0ba65758-2c84-667e-f90e-c22b8508898d`;
const IT_BOLLO = `${IT_AE}d/guest/l-imposta_di_bollo_sulle_fatture_elettronichegiugno2026`;
const IT_C32 = `${IT_AE}20143/5718712/Circolare_n_32_Regime+forfetario_05_12_2023.pdf/23d1370d-6bba-0eb7-70b8-d1d24d5a1c0f`;
const IT_EC = `${EC}467108890/eInvoicing+in+Italy`;
const cvit = (type, url, row) => recAt(type, url, `CV-IT row ${row}`, '2026-12-09');
const CV_IT = { IT: {
  'b2b.status': cvit('O', IT_GUIDA, 1), 'b2c.status': cvit('O', IT_GUIDA, 2),
  'timeline[2]': cvit('O', IT_GUIDA, 3), 'timeline[4]': cvit('O', IT_C32, 4), 'timeline[6]': cvit('O', IT_MOTIVI, 5),
  'timeline[5]': cvit('O', IT_ST110, 'focus 12 (timeline[5] as edited)'),
  simplified: cvit('O', IT_ST110, '8 (as edited)'),
  'b2b.details[0]': cvit('O', IT_GUIDA, 7), 'b2b.details[1]': cvit('O', IT_GUIDA, 11), 'b2b.details[2]': cvit('O', IT_R103, 12),
  'b2b.details[3]': cvit('O', IT_SCHEDA, 6), 'b2b.details[4]': cvit('O', IT_GUIDA, 13),
  'b2b.formats': cvit('O', IT_ST110, 14), 'b2b.channel': cvit('O', IT_GUIDA, 17),
  'b2c.details[0]': cvit('O', IT_TUIVA, 20), 'b2c.details[1]': cvit('O', IT_GUIDA, 21),
  'b2c.formats': cvit('O', IT_ST110, 15), 'b2c.channel': cvit('O', IT_TUIVA, 18),
  'b2g.details[0]': cvit('O', IT_TUIVA, 22), 'b2g.details[1]': cvit('O', IT_TUIVA, '23 (as edited)'), 'b2g.details[2]': cvit('O', IT_TUIVA, 24),
  'b2g.formats': cvit('O', IT_ST110, 16), 'b2g.channel': cvit('O', IT_TUIVA, 19),
  'national[0]': cvit('O', IT_ST110, '25 (as edited)'), 'national[1]': cvit('O', IT_GUIDA, 26),
  'national[2]': cvit('O', IT_ST110, '27 (as edited; "Codice Univoco Ufficio" is a label only)'),
  'national[3]': cvit('O', IT_TUIVA, '28 (as edited)'), 'national[4]': cvit('O', IT_ST110, 29), 'national[5]': cvit('O', IT_ST110, 30),
  'national[6]': cvit('O', IT_ST110, 31), 'national[7]': cvit('O', IT_BOLLO, 32),
  'rules[0]': cvit('O', IT_TUIVA, 33), 'rules[1]': cvit('O', IT_R129, '34 (as edited)'), 'rules[2]': cvit('O', IT_ST110, 35),
  'rules[3]': cvit('O', IT_TUIVA, '36 (as edited)'), 'rules[4]': cvit('O', IT_ST110, 37), 'rules[5]': cvit('O', IT_GUIDA, 38),
  'rules[6]': cvit('O', IT_GUIDA, '39 (as edited; retention period not stated)'),
  'sectorNotes.airlines.all[0]': cvit('O', IT_TUIVA, 40), 'sectorNotes.airlines.all[1]': cvit('O', IT_TUIVA, 41), airline: cvit('O', IT_TUIVA, 42),
  'sectorNotes.retail.b2c[0]': cvit('O', IT_TUIVA, 43), 'sectorNotes.retail.b2b[0]': cvit('O', IT_TUIVA, 44),
  'sectorNotes.wholesale.b2b[0]': cvit('O', IT_ST110, 45), 'sectorNotes.construction.b2b[0]': cvit('O', IT_ST110, 46),
  'sectorNotes.construction.b2c[0]': cvit('O', IT_TUIVA, 47), 'sectorNotes.hospitality.all[0]': cvit('O', IT_TUIVA, 48),
  'sectorNotes.ecommerce.b2c[0]': cvit('O', IT_TUIVA, 49), 'sectorNotes.services.b2b[0]': cvit('O', IT_ST110, 50),
  'reqNotes.issueDate': cvit('O', IT_R129, 51), 'reqNotes.buyerVat': cvit('O', IT_TUIVA, 52), 'reqNotes.rate': cvit('O', IT_ST110, '53 (as edited)'),
  'reqNotes.spec': cvit('O', IT_ST110, 54), 'reqNotes.payment': cvit('O', IT_ST110, 55),
  'sources[0]': cvit('O', IT_GUIDA, 68), 'sources[1]': cvit('O', IT_SCHEDA, 69), 'sources[2]': cvit('O', IT_ST110, '70 (as edited)'),
  'sources[3]': cvit('S', 'https://peppol.agid.gov.it/en/about-us/', '71 (as edited; type S)'), 'sources[4]': cvit('O', IT_EC, 72),
  'sources[5]': cvit('O', IT_TUIVA, '73 (as edited: Fisco7 replaced)'),
} };
// add CV_IT to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT]
```

- Apply each text edit together with its record (rows 8, 23, 25, 27, 28, 34, 36, 39, 53, 70, 71, 73, and timeline[5]). Legal rows 9, 10 and 56 to 65 are in `src/legal.js` (section F). Product cells and their records are in section G.
- Add `STATUS_TYPE.IT = 'O'` and set `STATUS_CHECKED.IT = '2026-12-09'` (rows 1 and 2; b2g.status already has GV4-1 row 25).
- The S keys in `ITEMS.IT` can stay; the CV_IT records take over for the same keys.
- `PORTALS.IT` (IT-1190) is O and out of scope. I opened the page (OSS row 62), and it still answers with the same title. No change.

### 1 January 2027 re-cite list for `src/it.js` (prepared, not to apply before that date)

From TUIVA headings: art. 21 → 72, 21-bis → 73, 17 → 64, 17-ter → 65, 22 → 81, 39 → 95, 9 → 49, 16 → 34; Table A Part III (10%) → Part IV.

| Key | Today | From 1 January 2027 |
|---|---|---|
| `national[4].basis` | Art. 17-ter DPR 633/1972 | Art. 65 D.Lgs. 10/2026 |
| `rules[1].law` | Art. 21(4) DPR 633/1972 (art. 72(4) … from 1 January 2027) | Art. 72(4) D.Lgs. 10/2026 |
| `rules[6].text` | art. 39 DPR 633/1972 | art. 95(3) D.Lgs. 10/2026 |
| `airline.domesticBasis`, `sectorNotes.airlines.all[0]` | Table A Part III no. 127-novies | Table A Part IV no. 112 D.Lgs. 10/2026 |
| `airline.international`, `sectorNotes.airlines.all[1]` | art. 9 DPR 633/1972 | art. 49(1)(a) D.Lgs. 10/2026 |
| `sectorNotes.construction.b2b[0]` | Art. 17(6) DPR 633/1972 | Art. 64(6)(a) and (c) D.Lgs. 10/2026 |
| `national[3].basis` | Art. 25 DL 66/2014 (art. 75 …) | Art. 75 D.Lgs. 10/2026 |
| checklists it-2, it-4 sources | Art. 21(4); art. 17-ter DPR 633/1972 | Arts. 72(4); 65 D.Lgs. 10/2026 |
| legal.js `it` | DPR first | D.Lgs. 10/2026 as main act; drop the "(to 31 December 2026)" halves |

Each changed text needs a fresh record when this pass is made (the verified.js header rule).

---

## Pro version facts (Italy)

Only what the official sources show. "O" = opened by me. Researcher points I could not open myself are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | SdI channels | **CLEARED** (O) | "Invoices reach SdI by certified email (PEC), web service (SdICoop), SFTP (SdIFtp) or upload in the Agency's “Fatture e Corrispettivi” service. A single invoice file may not exceed 5 MB." ST110 § 1.3.1: "un sistema di posta elettronica certificata …; un sistema di cooperazione applicativa … “web service” … “servizio SdICoop”; un sistema di trasmissione dati tra terminali remoti basato su protocollo SFTP …; … “Fatture e corrispettivi”."; "Il singolo file fattura non può superare la dimensione di 5MB." |
| P1.2 | PEC details | **CLEARED** (O) | "The first PEC goes to sdi01@pec.fatturapa.it; SdI answers with the address to use next. A message may hold several files, up to 30 MB. The PEC receipt proves transmission, not that the invoice was issued." ST110: "l'indirizzo sdi01@pec.fatturapa.it. Con il primo messaggio … utilizzare per i successivi invii"; "Il messaggio con relativi allegati non deve superare la dimensione di 30 megabyte"; "l'avvenuta trasmissione del file al SdI ma non la correttezza e quindi" the issue of the invoice. |
| P1.3 | Web service and SFTP | **CLEARED** (O) | "Both need accreditation. Web service: HTTPS over TLS 1.2. SFTP suits intermediaries acting as concentration nodes; supports up to 150 MB; the server is polled ordinarily every 10 minutes. Delivery to a receiving web-service channel is retried up to 6 times over three days." ST110: "protocollo HTTPS come trasporto su canale cifrato TLS 1.2"; "soggetti intermediari che si configurano come nodi di concentrazione e di smistamento"; "150 megabyte"; "ordinariamente ogni 10 minuti"; "un massimo di 6 tentativi di trasmissione distribuiti in tre giorni". |
| P1.4 | Web access | **CLEARED** (O) | ST110: access with "credenziali Fisconline o Entratel" or "un'identità SPID". GUIDA p. 14 also lists the agency's web procedure and "l'App FatturAE". |
| P1.5 | Peppol for B2G | **Not cleared** | peppol.agid.gov.it, www.agid.gov.it and www.fatturapa.gov.it refused the proxy. Opened official text says only: EC "When a business sends an invoice in the European format, SDI automatically converts it into Italy's national format, called FatturaPA. It then forwards both the original and the converted invoice, along with a summary report, to the public authorities." Use that sentence; say nothing about Peppol access points. |
| P1.6 | SdI derogation | **CLEARED** (O) | EC: "Decision (EU) 2024/3150 … allows Italy to continue using Sistema di Interscambio (SDI) for other three years, until 31 December 2027." |
| P2.1 | Current specification | **CLEARED** (O) | "In use today: Allegato A version 1.9.1 (31 March 2026). Version 1.10 (20 November 2026; documents updated 24 November 2026) is usable from 11 January 2027 and brings the D.Lgs. 10/2026 references, the new regime code RF21 and new references for RF13 and RF19. New schemas: Schema_VFPR12_v1.2.4.xsd and Schema_VFSM10_v1.0.3.xsd." MOTIVI, SCHEDA, ST110 (rows 5, 6). |
| P2.2 | B2G rules | **CLEARED** (O) | ST110 § 1: the private-party specification derives from "allegato B del DM 55 del 3 aprile 2013; a tale documento si rimanda per le regole tecniche di colloquio con il SdI in caso di fatturazione elettronica nei confronti della Pubblica Amministrazione." |
| P3.1 | File naming | **CLEARED** (O) | "File name: country code + transmitter's tax ID (11 to 16 characters for IT) + underscore + a progressive of up to 5 alphanumeric characters, e.g. ITAAABBB99T99X999W_00001.xml. A bad or reused name is rejected (errors 00001, 00002)." ST110 § 1.2.2: "11 caratteri (minimo) e 16 caratteri (massimo) nel caso di codice paese" IT; "alfanumerica di lunghezza massima di 5 caratteri"; "underscore (“_”), codice ASCII 95"; "Es.: ITAAABBB99T99X999W_00001.xml"; "00001 (nome file non valido), 00002 (nome file duplicato)". |
| P3.2 | Signatures | **CLEARED** (O) | ST110 § 1.2.1: "CAdES Baseline B" or "XAdES Baseline B"; XML signature only "“enveloped”". GUIDA p. 16: "Per tutte le fatture elettroniche inviate a soggetti Iva o consumatori finali, il SdI accetta anche file non firmati digitalmente." So: "A signature is optional for B2B and B2C invoices; if used, CAdES or XAdES Baseline B (XAdES enveloped only)." |
| P4.1 | Timing | **CLEARED** (O) | "Immediate invoice within 12 days of the supply (art. 21(4) DPR 633/1972; art. 72(4) D.Lgs. 10/2026 from 2027); no extension for Saturdays or holidays (Risposta 129/2020). Deferred invoice by the 15th of the next month. SdI takes from a few minutes up to 5 days; a rejection arrives within 5 days; an invoice corrected and resent within 5 days of the rejection, with the same number and date, counts as issued on time (Risposta 103/2024). Cross-border data: sales within the invoice deadlines, purchases by the 15th of the following month." GUIDA p. 15 "da pochi minuti ad un massimo di 5 giorni"; ST110 § 1.6; R103; TUIVA art. 77(4)(a), (b). |
| P5.1 | Conservazione | **CLEARED** (O), period **not cleared** | "Issuer and recipient must keep e-invoices in compliant electronic preservation (art. 39 DPR 633/1972; art. 95(3) D.Lgs. 10/2026 from 2027), as art. 22 DPR 600/1973 requires; the Agency offers a free preservation service. From 2027, art. 77(11) D.Lgs. 10/2026 treats the preservation duty as met for invoices sent through SdI and stored by the Agency, on terms set by a Director's decision." TUIVA art. 77(11): "si intendono soddisfatti per tutte le fatture elettroniche … trasmessi attraverso il Sistema di interscambio … e memorizzati dall'Agenzia delle entrate"; "I tempi e le modalità di applicazione … sono stabiliti con apposito provvedimento del direttore". The period (10 years) is **not cleared** (focus 8). |
| P5.2 | Agency storage | **CLEARED** (O) | TUIVA art. 77(7): SdI files "sono memorizzati fino al 31 dicembre dell'ottavo anno successivo a quello di presentazione della dichiarazione di riferimento" for control purposes. This is the Agency's storage, not the taxpayer's archive. |

Pro totals: 13 rows: 12 cleared (P5.1 without the retention period), 1 not cleared (Peppol, P1.5), 0 rejected.

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 47 | IT-337, 338, 339, 340, 341, 342, 343, 344, 345, 346, 347, 348, 349, 351, 353, 354, 355, 359, 361, 363, 365, 368, 369, 370, 371, 372, 374, 376, 377, 379, 380, 381, 382, 383, 384, 385, 386, 387, 388, 389, 390, 392, 393, 394, 395, 396, 399 |
| CLEARED WITH EDIT | 26 | IT-352, 356, 364, 366, 367, 373, 375, 378, 391, 397, 398, 400, 847, 848, 849, 850, 851, 852, 853, 854, 855, 856, 857, 858, 1333, 1334 |
| REJECTED | 2 | IT-401, IT-402 (non-official; not verifiable as official sources) |
| NOT YET CHECKED | 0 | – |

47 + 26 + 2 = 75 in-scope ledger items.

Evidence: of the 73 cleared, 72 carry an O record and 1 is S (IT-398, AgID host blocked; the edit sets its type to S).

**IT verified: 73 cleared (72 O, 1 S), 26 cleared with edit, 2 rejected, 0 still not yet checked.**

Researcher findings I changed:
- IT-352: researcher CONFIRMED; I edit it. "Codice Univoco Ufficio" is on no page I could open, and "for public contracts, the CIG and CUP" understates the CUP rule and the payment bar.
- IT-853: researcher CONFIRMED with an optional addition; I count it as an edit because every IT legal row now cites both numbers (focus 1), and the 2027 letter is (c), not a-ter.
- IT-852 and IT-857: the paragraph numbers "art. 1(3)" and "art. 1(3-bis)" D.Lgs. 127/2015 are dropped; the Testo unico headings cite art. 1 only.
- IT-854: no DPR part numbers today ("II-bis" not seen).
- IT-858: the 2027 sentence no longer suggests D.Lgs. 173/2024 starts only in 2027; its start date is open.
- IT-401 and IT-402: researcher NOT FOUND; I record them as REJECTED.
- IT-397: the page counts in the research are swapped (the underscore file has 192 pages, created 24 November; the src file 191 pages, 13 November).
- IT-375: Part III (5%) also lists live horses and art objects; the paste text keeps "such as".
- timeline[5] (outside scope): RF21 is the art. 86 D.Lgs. 117/2017 scheme. I name the act only, because "Third-Sector Code" is not on an opened page.

## Still open

1. **www.normattiva.it** (proxy 403): art. 22 DPR 600/1973 and art. 2220 Civil Code for the retention period (IT-378, IT-851); current art. 6 D.Lgs. 471/1997 and the start of D.Lgs. 173/2024 (IT-858); any amendment to D.Lgs. 10/2026 before 1 January 2027; today's Table A part number for the 5% list.
2. **def.finanze.it / www.mef.gov.it** (proxy 403): the ministerial decree that raised the simplified-invoice limit to €400 (IT-356, IT-850).
3. **www.indicepa.gov.it, www.fatturapa.gov.it** (proxy 403): the IPA source of the office code and the name "Codice Univoco Ufficio" (IT-366, IT-352).
4. **peppol.agid.gov.it, www.agid.gov.it** (proxy 403): open IT-398 to upgrade it to O; Peppol routing to public bodies (P1.5).
5. **GU "Avviso di rettifica / Errata corrige"** tab on the D.Lgs. 10/2026 page: not followed up; a correction notice could change wording quoted here.
6. **1 January 2027 re-cite pass** (section H) for it.js, legal.js and checklists.js.
