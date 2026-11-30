# Growth Leader verification 4, batch 2: dated items (29 November 2026)

Scope: independent re-check of docs/research-round-8-batch2.md, covering timeline nodes, profile key dates, change-log entries and checklist deadlines. Poland comes first.

**Row count.** Research's header says 60 items. Its tables have 58 distinct rows:
- Poland: 2
- Timeline: 3
- Profile key dates and change log: 41
- Checklists: 12

pl-5 appears twice, once in the Poland section and once as a cross-reference in the checklist table. I verified all 58 rows. If the audit file really lists 60, the 2 missing rows were never researched and stay "not yet checked".

## Method

**Same rules as batch 1:**
- O means I opened the page myself.
- S means search extract only. S-q is a verbatim quote and S-p is a paraphrase.
- P means a professional firm. It is never sole proof.
- V means vendor or news. It is never proof.
- National law prevails over Commission summary pages.
- Scratch copies are in `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/gv4/` (folders `ec/`, `nat/`, `b2/`).

**Opened (O) this batch:**
- Commission eInvoicing country pages (the same 26 copies as batch 1).
- Commission customs news of 8 Jun 2026.
- Commission "Customs Guidance on EUR 3 customs duty" (PDF).
- BMF FAQ E-Rechnung.
- ERechV overview page, which includes § 11 (batch 1).
- BOE pages: RD 238/2026, Ley 25/2013, Orden HAC/1028/2026.
- Agenzia delle Entrate documents:
  - Risposta 129/2020
  - SdI technical specifications 1.10
  - Circolare 32/E of 5 Dec 2023
  - Guide "L'imposta di bollo sulle fatture elettroniche" (June 2026)

**Not reachable today (not worked around).** These hosts returned curl status 000 or a proxy 403:
- www.gov.pl and ksef.podatki.gov.pl
- legislation.mt and regeringen.se
- belastingdienst.nl, logius.nl, zoek.officielebekendmakingen.nl and rijksoverheid.nl
- aade.gr, static.anaf.ro, efactuur.belgium.be, dekamer.be and economie.gouv.fr

The following were also unavailable:
- senat.gov.pl and sejm.gov.pl: bot-check.
- eur-lex.europa.eu: empty 202.
- gesetze-im-internet.de: connection resets.

Items from these hosts rest on S (my own search extracts or Research's extracts) and are labelled S.

All checks are dated **2026-11-29**.

## Addendum (30 Nov 2026)

After the owner approved access to the national legislation databases, I re-opened two items:
- **DK.changes[0]:** retsinformation.dk XML. Upgraded from CLEARED WITH EDIT to CLEARED, type O.
- **MT.timeline[0]:** legislation.mt. Upgraded from S to O.

DK 2005 (BEK 991/2004) stays S. The retsinformation record shows only its metadata (issued 7 Oct 2004, now historic), not the 1 Feb 2005 date. The counts below include these changes.

## Counts (58 rows)

**By verdict:**
- CLEARED: 39
- CLEARED WITH EDIT: 17
- NOT CLEARED, relabel "not yet checked": 2. These are BG.timeline[1], because only P supports it, and PT.timeline[2].

**Partly cleared:** 8 cleared rows also have a part to relabel "not yet checked" (section 2). The 2 not-cleared rows are listed there too.

**Research's NOT FOUND list:**
- Now found and cleared (7 of 10):
  - BG SAF-T
  - DK 2005
  - PT ATCUD 2023
  - it-1 and it-3 (both now O)
  - PT 8 Oct PDF rule: substance only
  - DK order: issue date and effective date (O, addendum of 30 Nov)
- Still not found: PT QES 2027, si-2028 chapter 4, and the PL 16 Sep date.

**By source type:**
- O: 37 cleared rows rest on pages I opened (DK.changes[0] and MT.timeline[0] were upgraded in the 30 Nov addendum).
- S: 19 rest on search extracts, mainly from the blocked national hosts above.
- No row rests on P or V alone.

**Reversal of batch 1.** NL.timeline[0] (1 Jan 2017) and NL.timeline[1] (18 Apr 2019) are now CLEARED from national sources (S). In batch 1, row 33 I had relabelled them against the Commission page, which gives "1 November 2019". National law prevails, so the batch 1 relabel note for these two dates is withdrawn.

---

## Answers to the four focus questions

### (1) Poland pl-5

**Current law (keep):** "Penalties for KSeF errors (art. 106ni) apply from 1 January 2027." Source: Ministry of Finance / KSeF FAQ (S).

**Add only what an official source supports:** "A law deferring these penalties to 1 January 2028 was passed by the Sejm on 6 November 2026 (Senate print no. 922). It is not yet in force."
- Source: Senate print 922 (S, round 6). The page is bot-checked today.

**Do NOT add "passed parliament, awaiting the President".**
- The Senate vote on 26 Nov and "trafi teraz do podpisu prezydenta" come from a news extract (pulshr.pl, V). No official page was reachable.
- Caution: the VAT act that the President signed on 13 Nov is a different act (print 3074). Do not cite it for the deferral.
- Re-check senat.gov.pl and the Dz.U. when reachable. If they confirm, upgrade the wording to "passed by parliament on 26 Nov 2026; awaiting the President's signature".

### (2) EUR 3 customs duty: "per item" or "per category (tariff subheading)"

**Decision:** neither bare phrase is precise. Use the legal definition.

Official text (O):
- Commission "Customs Guidance on EUR 3 customs duty", section 5.2: "Article 5(78) nUCC defines the 'item' as: one or more goods in a consignment sharing the same tariff classification, description and, where provided for as part of the data requirements applicable to the relevant customs declaration …, origin."
- The same guidance lists "item [Article 5(78) nUCC]" among the provisions that apply from 20 September 2026.
- Commission news, 8 Jun 2026: "The duty applies per item in a consignment, based on tariff classification (not quantity)". Example: "5 T-shirts — €3 (1 item)".

**Paste-ready wording:** "€3 customs duty per item in consignments of up to €150, until 1 July 2028. An 'item' is all goods in the consignment with the same tariff classification (and description and origin), not each unit: five identical T-shirts are one item."

- "Per item" alone (GV1, restored by the builder) is the official word, but it misleads readers who count units.
- "Per category of item (tariff subheading)" captures the meaning, but it is not the legal term, and "subheading" is narrower than the legal test, which also covers description and origin.

**URLs:**
- Guidance: https://taxation-customs.ec.europa.eu/document/download/053e5b4e-f0be-4f20-9a23-3e3b659a6676_en?filename=Customs+Guidance+on+EUR+3+customs+duty.pdf
- News: https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en

### (3) National law against Commission pages

- **NL, 18 Apr 2019:** CLEARED.
  - Sources: Besluit van 6 september 2018 (Stb. 2018, 321) and Logius ("verplicht vanaf 18 april"), S.
  - The Commission's "since 1 November 2019" is overridden.
  - **NL, 1 Jan 2017:** CLEARED (Logius, S).
- **ES, 15 Jan 2015:** CLEARED (O). Ley 25/2013, final provision: "salvo el artículo 4, que entrará en vigor el 15 de enero de 2015".

### (4) Research's NOT FOUND list

| Item | Result | Source | Type |
|---|---|---|---|
| BG SAF-T | FOUND. Edit (section 3). | NRA SAF-T documents page; MoF report on the VAT Act amendment | S |
| DK 2005 | FOUND. BEK no. 991 of 2004 (under Act 1203/2003 on public payments) required B2G invoices in OIOXML from 1 Feb 2005. | https://www.retsinformation.dk/eli/lta/2004/991 | S |
| DK order date | FOUND (addendum, 30 Nov). BEK nr. 811 of 22 Sep 2026, published in Lovtidende A on 28 Sep 2026. § 2(1): "Bekendtgørelsen træder i kraft den 29. september 2026." Some items apply later: § 1 no. 6 from 1 Mar 2027 and no. 7 from 1 Jan 2028. | https://www.retsinformation.dk/eli/lta/2026/811 | O |
| PT ATCUD 2023 | FOUND. Portaria 195/2020, art. 4: ATCUD mandatory on all invoices from 1 Jan 2023. QR code required on documents from certified software. | https://diariodarepublica.pt/dr/detalhe/portaria/195-2020-140210523 ; AT FAQ | S |
| PT QES 2027 | NOT FOUND | – | – |
| PT 8 Oct bill text | Substance FOUND: "até 31 de dezembro de 2027 são aceites faturas em ficheiro PDF" (OE2027 bill text on the parliament site). The 8 Oct date is not confirmed. Keep "bill". | https://app.parlamento.pt/OE2027/HTML/OrcamentoEstado2027.html | S |
| it-1 | FOUND | Circolare 32/E of 5 Dec 2023 | O |
| it-3 | FOUND | AdE stamp duty guide, June 2026 | O |

---

## 1. Cleared items (paste-ready)

Every item below takes `checked: '2026-11-29'` plus the `sourceType` shown. "EC XX" means the Commission country page whose URL is listed in batch 1, section 1.

### src/checklists.js

- **pl-5** (CLEARED WITH EDIT, S):
  - Text: "Check invoices before sending them. Penalties for KSeF errors (art. 106ni) apply from 1 January 2027 under current law. A law deferring them to 1 January 2028 passed the Sejm on 6 November 2026 (Senate print no. 922); it is not yet in force."
  - Source: https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf
  - Re-check daily.
- **de-4** (CLEARED, S): keep invoices 8 years (§ 14b(1) UStG, as amended by BEG IV).
  - Source: BMF letter of 8 Jul 2025 changing the UStAE: https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2025-07-08-aenderungen-UStAE.pdf?__blob=publicationFile&v=3
- **de-5** (CLEARED, O): deadline 2020-11-27.
  - Quote: ERechV § 11(3), "§ 3 Absatz 1 tritt am 27. November 2020 in Kraft."
  - Source: https://www.gesetze-im-internet.de/erechv/BJNR355500017.html (opened in batch 1)
  - The Leitweg-ID part rests on ERechV § 5 (round 5, S).
- **es-3** (CLEARED WITH EDIT, O):
  - Text: "From 6 Oct 2027 (turnover above €8 million), attach a legible PDF copy to each e-invoice for 12 months, unless the recipient expressly accepts the original format."
  - Source: RD 238/2026, transitional provision 2: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295
- **es-6** (CLEARED, O): Facturae 3.2 with an advanced electronic signature, through FACe, from 2015-01-15.
  - Source: Ley 25/2013, art. 4, art. 5 and DA 2: https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722
- **fr-5** (CLEARED WITH EDIT, S):
  - Content and date (1 Sep 2026: customer SIREN, operation category, VAT-on-debits option, delivery address if different) are cleared from economie.gouv.fr.
  - Replace the legal citation "Art. 242 nonies A, annex II CGI" with "not yet checked" (section 2).
- **gr-3** (CLEARED, S): from 1 Feb 2027, invoices only through a certified provider or AADE timologio / myDATAapp.
  - Sources: https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf and A.1197/2026
- **it-1** (CLEARED, O): every domestic invoice as FatturaPA through SdI. Flat-rate taxpayers: from 1 Jul 2022 if revenue exceeded €25,000; all of them from 1 Jan 2024.
  - Quote: "a decorrere dal 1° gennaio 2024, per tutti i soggetti che adottano il forfetario"
  - Source: https://www.agenziaentrate.gov.it/portale/documents/20143/5718712/Circolare_n_32_Regime+forfetario_05_12_2023.pdf/23d1370d-6bba-0eb7-70b8-d1d24d5a1c0f
- **it-2** (CLEARED, O): immediate invoice to SdI within 12 days of the transaction; if the 12th day is a public holiday, by the first working day after.
  - Source: https://www.agenziaentrate.gov.it/portale/documents/20143/2471145/Risposta+n.+129+del+14+maggio+2020.pdf/864c1fd5-ff7b-532e-5e3e-3e29ea62d436
- **it-3** (CLEARED, O): €2 stamp duty on VAT-exempt or out-of-scope e-invoices above €77.47.
  - Quotes: "maggiore di 77,47 euro"; "viene determinato un importo dovuto di 2 euro"
  - Source: https://www.agenziaentrate.gov.it/portale/documents/d/guest/l-imposta_di_bollo_sulle_fatture_elettronichegiugno2026
- **it-4** (CLEARED WITH EDIT, O): date 2015-03-31 for all public administrations cleared (EC IT). Relabel CIG, CUP and split payment "not yet checked" (section 2).
- **nl-2** (CLEARED, S): keep invoices 7 years (art. 52 AWR); invoices about immovable property 10 years.
  - Source: Belastingdienst "Uw facturen bewaren"
- **ro-1** (CLEARED, S): send B2B invoices to RO e-Factura within 5 working days, from 1 Jan 2026.
  - Legal basis: OUG 89/2025 (MO 1203 of 24.12.2025)
  - Sources: the ANAF notice and https://legislatie.just.ro/Public/DetaliiDocument/305817

### src/timeline.js

- **customs-flat-duty** (CLEARED WITH EDIT, O): use the wording in focus answer (2).
- **hr-2026** (CLEARED, O): text as is (EC HR).
- **si-2028** (CLEARED WITH EDIT, O): "ZIERDED: mandatory B2B e-invoicing from 1 January 2028" (EC SI). Relabel the chapter 4 part (1 Apr 2027) "not yet checked".

### Profile key dates (src/others.js, de.js, it.js, nl.js, es.js and the per-country profile objects)

**BE**
- **BE.timeline[0]** (CLEARED WITH EDIT, S):
  - Text: "Mar 2024: B2G e-invoicing mandatory for public contracts published from 1 March 2024 with an estimated value above €3,000 (above €30,000 since 1 May 2023)."
  - Basis: KB of 9 March 2022.
  - Sources: https://efactuur.belgium.be/nl/news/algemene-verplichting-elektronisch-factureren-aan-de-overheid and https://einvoice.belgium.be/en/article/e-invoicing-government
- **BE.timeline[2]** (CLEARED, S): "2028 (planned): near real-time e-reporting".
  - Bill DOC 56 1846/001, filed 27 Oct 2026, not adopted.
  - Source: https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf

**BG**
- **BG.timeline[0]** (CLEARED WITH EDIT, S): wording in section 3.

**DE**
- **DE.timeline[0]** (CLEARED, O): 27 Nov 2020, ERechV § 11(3) (see de-5).
- **DE.timeline[2]** (CLEARED WITH EDIT, O):
  - Text: "31 Dec 2026: End of the general transition period for paper and PDF invoices. Extended to 31 Dec 2027 for issuers with prior-year turnover up to €800,000 and for EDI invoices."
  - Source: https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html

**DK**
- **DK.timeline[0]** (CLEARED, S): "2005: B2G e-invoicing mandatory (OIOXML, from 1 Feb 2005)".
  - Source: https://www.retsinformation.dk/eli/lta/2004/991
- **DK.timeline[1]** (CLEARED, O): EC DK.
- **DK.changes[0]** (CLEARED, O; addendum 30 Nov): "2026-09-29: Order 811/2026 took effect" is correct as shown.
  - Quote: "Bekendtgørelsen træder i kraft den 29. september 2026."
  - Optional addition: "some requirements apply from 1 Mar 2027 and 1 Jan 2028".
  - Source: https://www.retsinformation.dk/eli/lta/2026/811 (XML: …/811/xml)

**EE**
- **EE.timeline[0]** (CLEARED, O): EC EE.

**ES**
- **ES.timeline[0]** (CLEARED, O): Ley 25/2013. National law; consistent with EC ES ("FACe").
- **ES.timeline[1]** (CLEARED, O): 20 Apr 2026.
  - Derived: BOE no. 79 of 31 Mar 2026, plus final provision 4 (20 days after publication).
  - Label it "in force 20 days after publication on 31 Mar 2026", or keep the date with `derived: true`.
- **ES.changes[1]** (CLEARED, O): Order HAC/1028/2026, BOE no. 247 of 5 Oct 2026, in force 6 Oct 2026.
  - 6 Oct 2027 and 6 Oct 2028 are derived from RD 238/2026 final provision 4.1 a and b (12 and 24 months).
  - Source: https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587

**FI**
- **FI.timeline[0]** (CLEARED, S for the date, O for the content):
  - Date: Act 241/2019 in force 1.4.2020 (State Treasury extract).
  - Content: EC FI.

**FR**
- **FR.timeline[0]** (CLEARED, O): EC FR.

**GR**
- **GR.timeline[0]** (CLEARED, O): EC GR.

**HR**
- **HR.timeline[0]** and **HR.timeline[1]** (CLEARED, O): EC HR.

**HU**
- **HU.timeline[0]** (CLEARED WITH EDIT, O): "2018: Real-time invoice reporting starts." Drop "1 Jul".
- **HU.timeline[1]** and **HU.timeline[2]** (CLEARED, O): EC HU.

**IT**
- **IT.timeline[0]** (CLEARED WITH EDIT, O): "Jun 2014: B2G e-invoicing mandatory for all central government authorities." Drop the day and the list of bodies.
- **IT.timeline[1]** (CLEARED, O): EC IT.
- **IT.timeline[3]** (CLEARED WITH EDIT, O): "1 Jul 2022: flat-rate taxpayers with revenue above €25,000 brought into e-invoicing."
  - Sources: EC IT and Circolare 32/E.
  - Relabel the cross-border part "not yet checked".
- **IT.timeline[5]** (CLEARED WITH EDIT, O): wording in section 3.

**LT**
- **LT.timeline[0]** (CLEARED, O): EC LT.
- **LT.timeline[1]** (CLEARED WITH EDIT, O): "Jul 2024: SABIS replaces eSąskaita for B2G." The page gives the month only.

**LU**
- **LU.timeline[0]** (CLEARED, O): EC LU.

**MT**
- **MT.timeline[0]** (CLEARED, O; addendum 30 Nov): Act III of 2026, "Budget Measures Implementation Act, 2026, Government Gazette of Malta No. 21,599 – 10.03.2026". The act amends Cap. 406.
  - The 1 Jan 2027 start rests on the MTCA notes (S).
  - Source: https://legislation.mt/eli/act/2026/3/eng

**NL**
- **NL.timeline[0]** (CLEARED, S): 1 Jan 2017, Logius.
- **NL.timeline[1]** (CLEARED, S): 18 Apr 2019.
  - Sources: Stb. 2018, 321 (https://zoek.officielebekendmakingen.nl/stb-2018-321.html) and Logius (https://www.logius.nl/actueel/e-facturatie-europees-formaat-verplicht-vanaf-18-april).
  - National law prevails.
- **NL.timeline[4]** (CLEARED, S): "Mid 2027 (planned)", per Rijksoverheid, 11 Sep 2026.

**PT**
- **PT.timeline[0]** (CLEARED, O): 1 Jan 2021 B2G for large companies (EC PT).
  - The same page also says "Since 2022 …", so the page contradicts itself.
  - Optional note: "Commission summary; national schedule not re-checked".
- **PT.timeline[1]** (CLEARED WITH EDIT, S): "1 Jan 2023: ATCUD mandatory on all invoices (Portaria 195/2020). QR code required on invoices from certified software."
- **PT.changes[0]** (CLEARED, S for me; O for Research on 28 Nov): OE2027 final global vote, 24 Nov 2026, "Aprovado".
  - Source: https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352
- **PT.changes[1]** (CLEARED WITH EDIT, S): "2027 budget bill: PDF invoices would still be accepted until 31 December 2027 ('até 31 de dezembro de 2027 são aceites faturas em ficheiro PDF')."
  - Keep "bill" until the law is published in the Diário da República.
  - The date 8 Oct is "not yet checked".

**RO**
- **RO.timeline[4]** (CLEARED, S): as for ro-1.

**SE**
- **SE.timeline[0]** (CLEARED, O): EC SE, Law 2018:1277.
- **SE.timeline[1]** (CLEARED, S): Dir. 2026:9, decided 5 Feb 2026.
  - Source: https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269

**SI**
- **SI.timeline[0]** (CLEARED, O): EC SI.

---

## 2. Parts not found or rejected: relabel "not yet checked"

1. **PL.changes[1]:** the date 2026-09-16. The substance stays: "MoF draft act deferring KSeF penalties; not yet law". Use "Sep 2026 (date not yet checked)" or drop the day.
2. **pl-5:** "Senate adopted / awaiting the President". Only V supports it. Do not ship it.
3. **si-2028:** "chapter 4 applies from 1 April 2027".
4. **BG.timeline[1]:** "1 Jul 2028 (bill)". Only P (EY) and a news agency support it. Keep the existing "2028 (bill)" label marked "not yet checked". NOT CLEARED.
5. (withdrawn in the addendum: DK.changes[0] effective date now cleared, O.)
6. **HU.timeline[0]:** the day "1 Jul".
7. **IT.timeline[0]:** the day "6" and the list "ministries, tax agencies and social security bodies".
8. **IT.timeline[3]:** "cross-border data reported through SdI".
9. **IT.timeline[5]:** "15 May 2026" and the date version 1.10 applies from. The 11 Jan 2027 application date was seen only on the AdE scheda page (GV3, S). Ship it only as "announced".
10. **PT.timeline[2]:** "1 Jan 2027: qualified electronic signature on PDF invoices". NOT CLEARED; the whole item is "not yet checked".
11. **PT.changes[1]:** the date "2026-10-08".
12. **it-4:** office code, CIG, CUP and split payment.
13. **fr-5:** the legal citation "Art. 242 nonies A, annex II CGI". An extract points to art. 242 nonies J and its data annex. Légifrance is blocked.
14. **BE b2g.details** (side note, not one of the 58 rows): "Contracts below €3,000 … exempt at federal level". An extract says federal authorities apply the duty below €3,000 too. Relabel it "not yet checked" for batch 7.

## 3. Wording corrections

1. **customs-flat-duty:** "€3 customs duty per item in consignments of up to €150, until 1 July 2028. An 'item' is all goods in the consignment with the same tariff classification (and description and origin), not each unit: five identical T-shirts are one item." (O, Art. 5(78) nUCC via the Commission guidance)
2. **pl-5:** add "A law deferring them to 1 January 2028 passed the Sejm on 6 November 2026 (Senate print no. 922); it is not yet in force." (S)
3. **BE.timeline[0]:** "Mar 2024: B2G e-invoicing mandatory for public contracts published from 1 March 2024 with an estimated value above €3,000 (above €30,000 since 1 May 2023)." (S)
4. **BG.timeline[0]** (replaces "2026–2029: SAF-T reporting phased in"): "From 1 Jan 2026: SAF-T reporting for large taxpayers; other businesses phased in later (official documents give 2028 or 2030)." (S)
5. **IT.timeline[5]:** "FatturaPA technical specifications 1.9.1 (dated 31 Mar 2026), replaced by version 1.10 (dated 20 Nov 2026; adds regime RF21 for flat-rate taxpayers)." (O)
   - Quote: "1.10 20/11/2026 Introdotti riferimenti normativi relativi al D.Lgs 10/2026. Aggiunto nuovo regime fiscale RF21 per forfetari."
6. **DE.timeline[2]:** add "Extended to 31 Dec 2027 for issuers with prior-year turnover up to €800,000 and for EDI invoices." (O)
7. **NL.timeline[0] and [1]:** restore 1 Jan 2017 and 18 Apr 2019 as cleared. This withdraws the batch 1 row 33 relabel for these dates. Optional note: "The Commission summary page gives 1 Nov 2019; national law gives 18 Apr 2019."
8. **ES.timeline[1] and ES.changes[1]:** mark 20 Apr 2026, 6 Oct 2027 and 6 Oct 2028 as derived dates (calculated from the published periods), not printed dates.
9. **es-3:** add the exception "unless the recipient expressly accepts the original format".
10. **PT.timeline[1]:** "ATCUD mandatory on all invoices; QR code on invoices from certified software" (not "ATCUD and QR code on all invoices").
11. **HU.timeline[0], IT.timeline[0], LT.timeline[1]:** reduce to the precision the source gives: "2018", "Jun 2014" and "Jul 2024".
