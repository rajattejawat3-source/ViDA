# PT Portugal: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for PT. I shared no notes with the researcher and did not read the researcher's saved copies (`pt/*.txt`).
Input:
- `docs/country-verify/pt-research.md` (46 ledger items, finished 9 December 2026).
- The 46 PT items in `docs/verification-ledger.json`. 42 are S or L and in scope. PT-569 (standard rate), PT-570 (b2b.status), PT-575 (b2c.status) and PT-582 (timeline[0]) are O and out of scope; I re-read them in passing (section H) and they stand.
- The current text in `src/others.js` (`PT`), `src/legal.js` (`pt`, and `NO_RECORD` 'pt.einvoice', 'pt.smallbiz'), `src/oss.js` (PORTALS.PT), `src/products.js` (PT has no cells) and `src/verified.js` (STATUS_KEYS.PT, RECORDS.PT from `ec()` and GV4-2, STATUS_CHECKED.PT '2026-11-29'). PT has no entries in `src/checklists.js` or `src/timeline.js`. The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 46). Records use `ref: 'CV-PT row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder.
- **Blocked hosts.** I tried each Portuguese government host once. Refused by the proxy with `CONNECT tunnel failed, response 403`: info.portaldasfinancas.gov.pt, www.portaldasfinancas.gov.pt, files.dre.pt, dre.pt, files.diariodarepublica.pt, app.parlamento.pt (including the bill text, the vote-result PDFs and the voting scripts), debates.parlamento.pt (DAR), www.espap.gov.pt, www.base.gov.pt, www.portugal.gov.pt, www.dgo.gov.pt. **diariodarepublica.pt** answered 200 but serves only an OutSystems JavaScript shell (`window.OutSystemsApp = { basePath: '/dr/' }`), so no law text can be read. I did not fetch site scripts, call internal data services, change the user agent or use another fetcher on any of these hosts. For them I used web-search extracts only (type **S**).
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase search that returns the official page, or a quoted fragment) or on two independent official extracts that agree (S-p, medium). Where only one paraphrase exists, I leave the fact out.
- **The Commission page** (PT_EC) is labelled "NO VERIFICATION" and contradicts itself (see focus 6). I cleared no date on it alone.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| PT_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108897/eInvoicing+in+Portugal | 200. "last updated by Karen GRAY on Oct 19, 2026"; footer "Last updated: Oct 16, 2026 20:23". **Labelled "NO VERIFICATION".** |
| AR_INI | https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352 | 200 (583 KB; it opened at the first try). "Proposta de Lei 110/XVII/2 Orçamento do Estado para 2027". Phases: "2026-10-08 \| Entrada", "Admissão", "Publicação [DAR II série A n.º 15, 2026.10.08 …]"; "2026-11-24 \| Votação final global / Votação em 2026-11-24 na Reunião Plenária n.º 21 / Aprovado / Contra: CH , IL , L , PCP , BE , PAN / Abstenção: PS , JPP / A Favor: PSD , CDS-PP". |
| AR_ART | https://www.parlamento.pt/OrcamentoEstado/Paginas/PesquisaIniciativa110XVII.aspx | 200. "Detalhe da Iniciativa": each article of the bill with its voting status and the start of its approved text (the page truncates each text with "…"). |
| AR_OE | https://www.parlamento.pt/OrcamentoEstado/paginas/oe.aspx | 200. "Orçamento do Estado para 2027 … Proposta de Lei n.º 110/XVII/2.ª - Aprova o Orçamento do Estado para 2027". |
| AR_OCT | https://www.parlamento.pt/Paginas/2026/outubro/Orcamento-do-Estado-para-2026.aspx?n=6 | 200. "A Proposta de Lei n.º 110/XVII/2.ª, que aprova o Orçamento do Estado para 2027, foi entregue ao Presidente da Assembleia da República … no dia 8 de outubro." |
| AR_VOTE | https://www.parlamento.pt/Paginas/2026/novembro/OE2027_debate-votacao-especialidade-final-globa-23-24nov.aspx | 200. "24 de novembro 14h30 \| Plenário — Encerramento e votação final global." (schedule only) |
| AR_COM | https://www.parlamento.pt/sites/COM/XVIILeg/5COFAP/Paginas/OE2027.aspx | 200. Committee page; lists "Resultado das votações - 24-11-2026" (link on app.parlamento.pt, 403). |
| AR_CAL | https://www.parlamento.pt/Documents/2026/outubro/calendario-OE2027.pdf | 200. "II — Apreciação na especialidade (de 29 de outubro a 24 de novembro)". |

Search extracts (type S; hosts refused the proxy). "Exact" means an exact-phrase query returned that official page.

| Tag | URL | What the extract gives |
|---|---|---|
| L73A | https://diariodarepublica.pt/dr/analise-juridica/informacoes-gerais/lei/73-a-2025-993270096 (also https://diariodarepublica.pt/dr/detalhe/lei/73-a-2025-993270096) | DRE analysis: art. 95(3) of Lei 73-A/2025: until 31 December 2026 PDF invoices are accepted and count as e-invoices for all tax purposes. Agrees with OC25101 and AT Newsletter 39 (January 2026). **S-p.** |
| OC25101 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio-Circulado-25101-2026.pdf | AT circular repeating the transitional rule (and that it does not cover printing). |
| OE27 | https://app.parlamento.pt/… (bill text, government PDF) | Quoted fragment: "Até 31 de dezembro de 2027 são aceites faturas em ficheiro PDF, sendo consideradas como faturas eletrónicas para todos os efeitos previstos na legislação fiscal." The same wording as the researcher's [OE27-HTML]. **S-q for the bill as delivered only.** |
| ATCUD_FAQ | https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00883.aspx | Exact: "O código QR apenas é exigível a documentos emitidos por programas informáticos de faturação certificados." Also: certified programs "não podem dispor de funcionalidades que permitam ao utilizador do programa escolher documentos, séries ou tipo de documentos onde possam não incluir o ATCUD ou o Código QR". **S-q.** |
| QR | https://info.portaldasfinancas.gov.pt/pt/destaques/Paginas/Codigo_QR_20201029.aspx | QR code from 01 January 2021; series communication and ATCUD "reprogramada para 01 de janeiro de 2022". |
| ITA | https://info.portaldasfinancas.gov.pt/pt/destaques/Paginas/Inspecao_Tributaria_Aduaneira.aspx | ATCUD validation code mandatory "para todas as faturas e documentos fiscalmente relevantes, a partir de 01 de janeiro de 2023, independentemente do meio através do qual os documentos são emitidos". With QR and ATCUD_FAQ: **S-p.** |
| P195 | https://diariodarepublica.pt/dr/detalhe/portaria/195-2020-140210523 | Portaria 195/2020 regulates art. 7(3) DL 28/2019; format "ATCUD:CódigodeValidação-NúmeroSequencial". |
| DL28 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/diplomas_legislativos/Documents/Decreto_Lei_28_2019.pdf and https://info.portaldasfinancas.gov.pt/pt/apoio_ao_contribuinte/Negocios/Faturacao/Regras_de_faturacao/Documents/FAQ_DL28_2019_2019_10_01.pdf | Art. 4(1): certified software where prior-year turnover above EUR 50,000 ("Tenham tido, no ano civil anterior, um volume de negócios superior a (euro) 50 000"), or billing software is used, or organised accounting applies; AT FAQ: "basta que se verifique uma delas" (any one condition suffices). **S-p.** |
| EFAT_FAQ | https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00978.aspx ("e-Fatura > Emitentes > Comunicação Elementos Faturas") | Exact phrase "até ao dia 05 do mês seguinte" returns this page. With SEAF8 (Despacho SEAF 8/2022, the 12th cut to the 5th by the 2022 budget): **S-p.** Note: the researcher cited faqs-00624; the exact-phrase hit for me is faqs-00978. |
| ESPAP_FAQ | https://www.espap.gov.pt/spfin/FAQ/Paginas/FAQ.aspx; https://www.espap.gov.pt/spfin/onboardingEntidades/Paginas/onboardingEntidades.aspx | Dates in art. 9(3) and (4) DL 111-B/2017 as worded by DL 123/2018: 1 January 2021 for large companies; 1 January 2027 for micro, small and medium-sized enterprises and public bodies as contractors. Two eSPap pages agree; PT_EC Next steps agrees. **S-p.** |
| ESPAP_NORMAS | https://espap.gov.pt/spfin/normas/Paginas/normas.aspx; Portaria 289/2019 (files.diariodarepublica.pt/1s/2019/09/17000/0027700279.pdf) | CIUS-PT data model; Portaria 289/2019 gives eSPap the technical requirements "no cumprimento das normas europeias EN 16931". |
| CIVA36 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva36.aspx | Exact: "sob reserva de aceitação pelo destinatário, ser emitidas por via eletrónica" (n.º 10). N.º 5: dated, sequentially numbered, with listed elements (agrees with AT ruling PIV 22435). N.º 1: "5.º dia útil seguinte ao do momento em que o imposto é devido" in the DRE consolidated text after DL 49/2025 and in the AT FAQ faqs-01010. **One extract labels the AT page's five-day text "Anterior"**; two other official extracts give it as current. |
| CIVA40 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva40.aspx; OC30141 (…/Documents/30141_2013.pdf) | Exact: "Transmissões de bens efetuadas por retalhistas ou vendedores ambulantes a não sujeitos passivos, quando o valor da fatura não for superior a (euro) 1000"; "(euro) 100"; OC30141 "o valor da fatura deve ser considerado sem inclusão do correspondente imposto (IVA)". The extract also reports a new point c) (art. 53 exempt taxpayers) worded by DL 35/2025; its text was not seen. **S-q.** |
| CIVA18 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/pages/iva18.aspx; AT ruling PIV 28176 | 6% List I, 13% List II, 23% others; art. 18(3) lets the Azores and Madeira set lower rates. **S-p.** |
| CIVA52 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva52.aspx; OC 25066/2025 | Exact "durante os 10 anos civis subsequentes"; DL 49/2025 from 1 July 2025 removed the references to books. **S-q.** |
| CIVA41 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva41.aspx | "Até ao dia 20 do 2.º mês seguinte ao trimestre do ano civil" (quarterly); monthly where prior-year turnover is EUR 650,000 or more. Agrees with OC 25069/2025. **S-p.** |
| CIVA53 | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/artigo-53-o-do-civa.aspx; FAQ faqs-01001; AT Newsletter 39 | EUR 15,000 in the previous year; "liquidar IVA na fatura em que vai ultrapassar o volume de negócios de 18 750 €". **S-p.** |
| REV | AT rulings Vinculativa_17822, vinculativa_20470, PIV_28604 (info.portaldasfinancas.gov.pt/…/civa/Documents/) | Art. 2(1)(j) construction services: buyer self-assesses; supplier's invoice must say "IVA - autoliquidação" (art. 36(13)). **S-p.** The researcher's "points i) to m)" was not found. |
| RGIT | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/rgit/Pages/rgit-artigo-128-ordm-ra2021_02.aspx; Lei 7/2021 (diariodarepublica.pt/dr/detalhe/lei/7-2021-158368130) | Art. 128(2): "A falta de utilização de programas ou equipamentos informáticos de faturação certificados" — "coima variável entre 1500 (euro) e 18 750 (euro)". **S-p.** Art. 123 (EUR 150 to 3,750): the AT page carrying it is labelled "Anterior"; **not cleared.** |
| D8632 | https://diariodarepublica.pt/dr/detalhe/despacho/8632-2014-25703782; AT copy …/Despacho_n%C2%BA_8632_2014_03_07.pdf; Portaria 363/2010 | Exact: "AxAx-Processado por programa certificado n.º 0000/AT"; four signature characters (positions 1, 11, 21, 31); art. 6 Portaria 363/2010. **S-q.** |
| LISTAS | https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/c-iva-listas.aspx; rulings PIV_28084, PIV_25769; OC 25018/2024; OC 30219/2020; rulings PIV_29261, PIV_25274 | List I 2.1 books "em qualquer suporte"; 2.5 medicines; 2.14 "Transporte de passageiros, incluindo aluguer de veículos com condutor"; 2.17 room price incl. breakfast if not billed separately; List II 3.1 "Prestações de serviços de alimentação e bebidas, com exclusão das bebidas alcoólicas e refrigerantes" (Lei 82/2023); List I 2.32 admissions, 6% (bullfighting removed in 2020 per OC 30219/2020). |
| OSS | https://www.portaldasfinancas.gov.pt/oss/ | Title "Balcão Único (OSS)" at the exact URL; the page lists "Regime União" and "Regime Extra-União". |
| ESPAP_SPFIN | https://www.espap.gov.pt/spfin/Paginas/spfin.aspx | Title "eSPap - SPFin - Fatura Eletrónica" at the exact src URL. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| info.portaldasfinancas.gov.pt, www.portaldasfinancas.gov.pt | proxy 403 (CIVA, FAQs, circulars, rulings, OSS portal) |
| files.dre.pt, dre.pt, files.diariodarepublica.pt | proxy 403 |
| diariodarepublica.pt | 200 but JavaScript shell only; no law text |
| app.parlamento.pt, debates.parlamento.pt | proxy 403 (bill text, vote-result PDFs, voting scripts, DAR) |
| www.espap.gov.pt, www.base.gov.pt, www.portugal.gov.pt, www.dgo.gov.pt | proxy 403 |
| www.parlamento.pt | **works** (all O parliament evidence) |
| ec.europa.eu | **works** |
| eur-lex.europa.eu | not needed; not tried |

## Focus checks (answers first)

1. **PT-585: the 2027 budget passed (CLEARED, O).** AR_INI: "Votação final global / Votação em 2026-11-24 na Reunião Plenária n.º 21 / Aprovado". The researcher's NOT FOUND is overturned: the initiative page opened at my first try. The published law (Diário da República) was not seen: dre hosts are blocked or serve only a shell. The current src sentence ("Parliament approved … The final text and its publication … have not been checked") is accurate.
2. **PT-573 / PT-584: PDF until 31 Dec 2026; QES not "required" (CLEARED WITH EDIT, S-p).** L73A (DRE), OC25101 and AT Newsletter 39 agree on art. 95(3) Lei 73-A/2025. I found no official text that makes a qualified electronic signature "required" on PDF invoices from any date. PT_EC says "From 1 January 2026, these PDF invoices must include a Qualified Electronic Signature" (Legislation) and "From 2026, PDF invoices will need … a Qualified Electronic Signature" (Summary); both conflict with Lei 73-A/2025 and must not be used. The art. 36(10) CIVA conditions (acceptance; authenticity of origin, integrity of content, legibility) are S-q. I did not re-find the DL 28/2019 art. 12 list of QES / seal / EDI myself, so the paste text cites the conditions without naming QES as an example. The 2027 bill's PDF clause (OE27) is S-q for the bill as delivered; its final wording after the committee stage was not visible (AR_ART tooltips are truncated and no tooltip mentions PDF), so 31 Dec 2027 stays "not confirmed".
3. **PT-578 / PT-580 B2G SME date: 1 January 2027 under current law, but the passed budget touches it (CLEARED WITH EDIT).** ESPAP_FAQ (two eSPap pages) and PT_EC Next steps agree on 1 January 2027 (S-p). PT_EC also says "From 1 January 2025, this requirement has extended to small and medium-sized enterprises (SMEs)"; not used. **New O finding:** AR_ART shows Article 138 of the budget, "Aprovado(a) em Comissão com Alterações": "2 - O regime previsto no n.º 4 do artigo 9.º do Decreto-Lei n.º 111-B/2017, de 31 de agosto, é prorrogado até 31 de dezembro d…" (truncated by the page). So the approved budget does extend the art. 9(4) regime; the end year is cut off and the published law was not seen. The src clause "unless the 2027 budget bill moves this to 1 January 2028" cannot be cleared as worded (no year seen), and it should not be dropped either. Paste text in row 26.
4. **PT-571 / 576 / 583 / 587: ATCUD and QR code (CLEARED WITH EDIT, S-q and S-p).** ATCUD: every invoice and tax-relevant document from 1 January 2023, whatever the means of issue (ITA, ATCUD_FAQ). QR code: only on documents from certified software (ATCUD_FAQ, exact), from 1 January 2021 (QR). "Every invoice must come from certified software" (PT-571) is wrong: art. 4(1) DL 28/2019 sets conditions (DL28, S-p).
5. **PT-572: reporting by the 5th (CLEARED WITH EDIT, S-p), with a warning.** EFAT_FAQ (exact) and SEAF8 agree. PT_EC gives both "by the 12th of each month" and "moved to the 5th"; not used. **Warning (O, not final law):** AR_ART shows a new Article 79.º-A of the budget, "Aprovado(a) em Comissão", whose text reads "2 – A comunicação dos documentos referidos no número anterior deve ser efetuada até ao dia 7 do mês seguinte ao da emissão da fatura, não sendo possível alterar a via da comunicação no decurso do ano civil." The page does not name the amended diploma (DL 198/2012 is on the bill's list of "Diplomas a Modificar", but the link between the two is not shown). If the law is published as approved, the deadline may move to the 7th from 2027. Not in src text until the published law is seen.
6. **The Commission page.** Labelled "NO VERIFICATION". It contradicts itself on: the B2G start ("Since January 2021" vs Highlights "Since 2022"); the SME B2G date ("From 1 January 2025" vs "1 January 2027"); the reporting deadline (12th vs 5th); and it calls the ATCUD "optional" and puts QES on PDFs "From 1 January 2026". It also says the B2G operating model is "managed through Portal BASE" and that the EN standard requires "UBL 2.1 or XML-GS1". I used PT_EC only for the mandate flags (B2B, B2C NO; B2G YES), the B2B "any format … as long as both parties agree", CIUS-PT in UBL and CII, and the FE-AP channel description. Its SAF-T accounting text ("From 2027 … fiscal year 2026") is not used.
7. **PT-574 B2B format (CLEARED WITH EDIT, O).** PT_EC: "they can choose any invoice format they prefer, as long as both parties agree to it". No official page names CIUS-PT for B2B; CIUS-PT is the public-procurement model (ESPAP_NORMAS).
8. **Sources PT-591 to 593.** PT-591's exact URL (AR_INI) opened: keep it, set `type: 'O'`. PT-592 (Fiscal Requirements) and PT-593 (Seres) are vendor pages: replace with EFAT_FAQ and ATCUD_FAQ (S).
9. **Legal rows.** Art. 36(1) five-working-day deadline clears S-p but one extract labels the AT page "Anterior"; recorded as medium. Art. 123 RGIT is not cleared; only art. 128(2) goes in. OSS article not found. pt.einvoice and pt.smallbiz can leave `NO_RECORD`.
10. **Product rates.** Six cells clear on the CIVA lists and AT rulings (S-p). Food and air stay not yet checked.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `PT`: statuses, simplified, timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 3 | PT-577 | `b2g.status` (+ headline) | **CLEARED** (S→O) | PT_EC: "In Portugal, it is mandatory for large businesses to use eInvoicing when dealing with government entities, a requirement in place since January 2021. This will expand to include small and medium-sized enterprises (SMEs) by 1 January 2027"; flag "Business-to-Government (B2G) mandate … YES". "Postponed several times": ESPAP_FAQ (deferrals; S) and AR_ART art. 138(2) (O, focus 3). | O, PT_EC |
| 7 | PT-581 | `simplified` | **CLEARED** (L→S-q) | CIVA40. Optional precision (not counted): `'A simplified invoice is allowed up to €100, or up to €1,000 for goods sold by retailers or street sellers to consumers; the amounts exclude VAT.'` | S, CIVA40 |
| 5 | PT-583 | `timeline[1]` | **CLEARED WITH EDIT** (S-p) | `{ date: '1 Jan 2023', text: 'ATCUD mandatory on all invoices and other tax-relevant documents, whatever the means of issue (Decree-Law 28/2019; Portaria 195/2020). The QR code has been required on documents from certified billing software since 1 January 2021.' }` Focus 4. | S, ITA |
| 6 | PT-584 | `timeline[2]` | **CLEARED WITH EDIT** (S-p) | `{ date: '31 Dec 2026', text: 'End of the rule that accepts PDF invoices as electronic invoices (2026 State Budget, Law 73-A/2025, Article 95(3)). The 2027 budget, approved by Parliament on 24 November 2026, would extend it to 31 December 2027; the published law has not been checked.' }` Focus 1 and 2. The old text ("Qualified electronic signature required on PDF invoices") is not supported. | S, L73A |

### B. `src/others.js` → `PT`: B2B, B2C and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 21 | PT-571 | `b2b.details[0]` | **CLEARED WITH EDIT** (S-q, S-p) | `'Every invoice and other tax-relevant document must carry an ATCUD code, whatever the means of issue. Businesses that meet any one of the conditions of Article 4(1) of Decree-Law 28/2019 (turnover above €50,000 in the previous year, use of billing software, or organised accounting) must use billing software certified by the tax authority. Documents from certified software must also carry a QR code.'` ATCUD_FAQ; DL28 (focus 4). | S, ATCUD_FAQ |
| 22 | PT-572 | `b2b.details[1]` | **CLEARED WITH EDIT** (S-p; channels O) | `'Invoice data must reach the tax authority (e-Fatura) by the 5th day of the following month. It can be sent in real time by web service, or as a SAF-T (PT) file.'` EFAT_FAQ, SEAF8. PT_EC (O): "Data is submitted via an XML file based on the Standard Audit File for Tax (SAF-T(PT)), or in real time through web services if using certified software." Focus 5 warning (possible move to the 7th). | S, EFAT_FAQ |
| 23 | PT-573 | `b2b.details[2]` | **CLEARED WITH EDIT** (S-p; vote O) | `'Until 31 December 2026 PDF invoices are accepted and count as electronic invoices for all tax purposes (2026 State Budget, Law 73-A/2025, Article 95(3)). Otherwise an electronic invoice needs the customer’s acceptance, and the authenticity of its origin, the integrity of its content and its legibility must be guaranteed (VAT Code, Article 36(10)). As delivered, the 2027 budget bill (Proposta de Lei 110/XVII) would accept PDF invoices until 31 December 2027. Parliament approved the budget in the final global vote on 24 November 2026; the final wording of that clause and its publication have not been checked, so this date is not confirmed.'` Focus 1 and 2. "From 1 January 2027 a PDF invoice needs a qualified electronic signature" is removed. | S, L73A |
| 24 | PT-574 | `b2b.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['Any format agreed with the customer (paper, PDF or structured)']`. Focus 7. | O, PT_EC |
| 25 | PT-576 | `b2c.details[0]` | **CLEARED WITH EDIT** (S-q) | `b2c: none(['Invoices and receipts to consumers also need the ATCUD; the QR code is needed when they are issued by certified software.'])` | S, ATCUD_FAQ |
| 26 | PT-578 | `b2g.details[0]` | **CLEARED WITH EDIT** (S-p; budget clause O) | `'Large companies have been in scope since 1 January 2021. Under current law, micro, small and medium-sized enterprises, and public bodies acting as contractors, come into scope on 1 January 2027 (Decree-Law 111-B/2017, Article 9(4)). The 2027 State Budget, approved on 24 November 2026, extends the regime of that Article 9(4) (Article 138(2) as approved in committee); the new date and the published law have not been checked, so the 2027 start may move.'` Focus 3. | O, AR_ART |
| 27 | PT-579 | `b2g.formats` | **CLEARED** (L→O) | PT_EC: "Portugal applies the European eInvoicing standard, EN 16931, through its national version known as CIUS-PT … OASIS UBL CIUS-PT and CEFACT CII CIUS-PT." ESPAP_NORMAS (S). | O, PT_EC |
| 28 | PT-580 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'FE-AP (eSPap) by web service or AS2, the FE-AP Microportal (fewer than 250 invoices a year), or the portal the public body uses; FE-AP is not mandatory for every public body'`. PT_EC: "The eSPap … has developed the FE-AP platform to allow public administrations to receive invoices, yet it is not obligatory … Suppliers can submit CIUS-PT eInvoices to the FE-AP platform using WebServices or AS2 … For those issuing fewer than 250 invoices annually, manual upload via the FE-AP Microportal is an option. Public entities may also use third-party portals". | O, PT_EC |

### C. `src/others.js` → `PT`: national fields

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 29 | PT-587 | `national[0]` | **CLEARED WITH EDIT** (S-p) | `{ label: 'ATCUD code and QR code', value: 'ATCUD: JFX2M8K9-1042', bt: '—', basis: 'Decree-Law 28/2019, art. 7(3); Portaria 195/2020', note: 'The ATCUD is mandatory on every invoice and tax-relevant document, paper or electronic, since 1 January 2023. The QR code is mandatory on documents from certified billing software since 1 January 2021.' }` P195; ITA; QR; ATCUD_FAQ. The example value is illustrative. | S, P195 |
| 30 | PT-588 | `national[1]` | **CLEARED WITH EDIT** (L→S-q) | `{ label: 'Software certification statement', value: 'AxAx-Processado por programa certificado n.º 1234/AT', bt: '—', basis: 'Ordinance 363/2010, art. 6; Despacho 8632/2014', note: 'Four characters of the document signature, a hyphen, then the certificate number of the billing software.' }` D8632. The current note is right; the value gains the four signature characters. | S, D8632 |

### D. `src/others.js` → `PT`: changes and sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 34 | PT-585 | `changes[0]` | **CLEARED** (S→O) | Focus 1. Text stands. Set `type: 'O'` (already) and `source: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352'`. | O, AR_INI |
| 31 | PT-586 | `changes[1]` | **CLEARED WITH EDIT** (S→O for the date) | `{ date: '2026-10-08', summary: '2027 budget bill delivered to Parliament: PDF invoices would still be accepted until 31 December 2027 (‘Até 31 de dezembro de 2027 são aceites faturas em ficheiro PDF’).', type: 'O', source: 'https://www.parlamento.pt/Paginas/2026/outubro/Orcamento-do-Estado-para-2026.aspx?n=6' }` AR_OCT and AR_INI ("2026-10-08 \| Entrada"). Quote OE27 (S-q). | O, AR_OCT |
| 35 | PT-589 | `sources[0]` (eSPap) | **CLEARED WITH EDIT** (S only) | Title at the exact URL (ESPAP_SPFIN); host 403. Change `type: 'O'` to `type: 'S'`. | S, ESPAP_SPFIN |
| 32 | PT-590 | `sources[1]` | **CLEARED** (S→O) | Opened, 200 (focus 6 caveats). | O, PT_EC |
| 36 | PT-591 | `sources[2]` | **CLEARED WITH EDIT** (L→O) | URL opened (AR_INI). `{ title: 'Assembleia da República: Proposta de Lei 110/XVII/2.ª (2027 State Budget), approved in the final global vote on 24 November 2026', url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352', type: 'O' }` | O, AR_INI |
| 37 | PT-592 | `sources[3]` (vendor) | **CLEARED WITH EDIT** (replace) | `{ title: 'e-Fatura: reporting invoice data (Portal das Finanças FAQ)', url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00978.aspx', type: 'S' }` | S, EFAT_FAQ |
| 38 | PT-593 | `sources[4]` (vendor) | **CLEARED WITH EDIT** (replace) | `{ title: 'Séries/ATCUD: scope (Portal das Finanças FAQ)', url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00883.aspx', type: 'S' }` | S, ATCUD_FAQ |

Paste-ready PT block (rows 5, 6, 21 to 26, 28 to 31, 34 to 38; other fields unchanged):

```js
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate; paper or PDF invoices are allowed.', details: ['Every invoice and other tax-relevant document must carry an ATCUD code, whatever the means of issue. Businesses that meet any one of the conditions of Article 4(1) of Decree-Law 28/2019 (turnover above €50,000 in the previous year, use of billing software, or organised accounting) must use billing software certified by the tax authority. Documents from certified software must also carry a QR code.', 'Invoice data must reach the tax authority (e-Fatura) by the 5th day of the following month. It can be sent in real time by web service, or as a SAF-T (PT) file.', 'Until 31 December 2026 PDF invoices are accepted and count as electronic invoices for all tax purposes (2026 State Budget, Law 73-A/2025, Article 95(3)). Otherwise an electronic invoice needs the customer’s acceptance, and the authenticity of its origin, the integrity of its content and its legibility must be guaranteed (VAT Code, Article 36(10)). As delivered, the 2027 budget bill (Proposta de Lei 110/XVII) would accept PDF invoices until 31 December 2027. Parliament approved the budget in the final global vote on 24 November 2026; the final wording of that clause and its publication have not been checked, so this date is not confirmed.'], formats: ['Any format agreed with the customer (paper, PDF or structured)'], channel: null },
    b2c: none(['Invoices and receipts to consumers also need the ATCUD; the QR code is needed when they are issued by certified software.']),
    b2g: { status: 'phased', headline: 'E-invoicing to public bodies is mandatory for large companies; the start for smaller companies has been postponed several times.', details: ['Large companies have been in scope since 1 January 2021. Under current law, micro, small and medium-sized enterprises, and public bodies acting as contractors, come into scope on 1 January 2027 (Decree-Law 111-B/2017, Article 9(4)). The 2027 State Budget, approved on 24 November 2026, extends the regime of that Article 9(4) (Article 138(2) as approved in committee); the new date and the published law have not been checked, so the 2027 start may move.'], formats: ['CIUS-PT (EN 16931)'], channel: 'FE-AP (eSPap) by web service or AS2, the FE-AP Microportal (fewer than 250 invoices a year), or the portal the public body uses; FE-AP is not mandatory for every public body' },
    national: [{ label: 'ATCUD code and QR code', value: 'ATCUD: JFX2M8K9-1042', bt: '—', basis: 'Decree-Law 28/2019, art. 7(3); Portaria 195/2020', note: 'The ATCUD is mandatory on every invoice and tax-relevant document, paper or electronic, since 1 January 2023. The QR code is mandatory on documents from certified billing software since 1 January 2021.' }, { label: 'Software certification statement', value: 'AxAx-Processado por programa certificado n.º 1234/AT', bt: '—', basis: 'Ordinance 363/2010, art. 6; Despacho 8632/2014', note: 'Four characters of the document signature, a hyphen, then the certificate number of the billing software.' }],
    changes: [{ date: '2026-11-24', summary: 'Parliament approved the 2027 budget bill (Proposta de Lei 110/XVII) in the final global vote. The final text and its publication in the Diário da República have not been checked, so the PDF-invoice date of 31 December 2027 is not confirmed.', type: 'O', source: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352' }, { date: '2026-10-08', summary: '2027 budget bill delivered to Parliament: PDF invoices would still be accepted until 31 December 2027 (‘Até 31 de dezembro de 2027 são aceites faturas em ficheiro PDF’).', type: 'O', source: 'https://www.parlamento.pt/Paginas/2026/outubro/Orcamento-do-Estado-para-2026.aspx?n=6' }],
    timeline: [{ date: '1 Jan 2021', text: 'B2G e-invoicing mandatory for large companies.' }, { date: '1 Jan 2023', text: 'ATCUD mandatory on all invoices and other tax-relevant documents, whatever the means of issue (Decree-Law 28/2019; Portaria 195/2020). The QR code has been required on documents from certified billing software since 1 January 2021.' }, { date: '31 Dec 2026', text: 'End of the rule that accepts PDF invoices as electronic invoices (2026 State Budget, Law 73-A/2025, Article 95(3)). The 2027 budget, approved by Parliament on 24 November 2026, would extend it to 31 December 2027; the published law has not been checked.' }],
    sources: [
      { title: 'eSPap: SPFin Fatura Eletrónica', url: 'https://www.espap.gov.pt/spfin/Paginas/spfin.aspx', type: 'S' },
      { title: 'eInvoicing in Portugal (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108897/eInvoicing+in+Portugal', type: 'O' },
      { title: 'Assembleia da República: Proposta de Lei 110/XVII/2.ª (2027 State Budget), approved in the final global vote on 24 November 2026', url: 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352', type: 'O' },
      { title: 'e-Fatura: reporting invoice data (Portal das Finanças FAQ)', url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00978.aspx', type: 'S' },
      { title: 'Séries/ATCUD: scope (Portal das Finanças FAQ)', url: 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages/faqs-00883.aspx', type: 'S' },
    ],
```

Set `lastReviewed: '2026-12-09'` on the PT profile when the block is applied. The timeline date changes from "1 Jan 2027" to "31 Dec 2026"; check any test that looks up PT timeline dates.

### E. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note / paste-ready cell |
|---|---|---|---|---|
| 33 | PT-1197 | `PORTALS.PT` | **CLEARED** (L→S) | Title "Balcão Único (OSS)" at the exact URL (OSS); host 403. No change; `PORTAL_CHECK.PT = 'S'`. |
| 39 | PT-1383 | `food.PT` | **NOT YET CHECKED** | No extract for List I item 1 (foods) seen by me. Leave without a cell. |
| 40 | PT-1384 | `restaurant.PT` | **CLEARED WITH EDIT** (S-p) | `PT: { rate: 13, basis: REDUCED, note: 'List II, item 3.1 of the VAT Code (mainland rate). Alcoholic drinks and soft drinks are excluded and taxed at 23%.' }` OC 25018/2024: "3.1 – Prestações de serviços de alimentação e bebidas, com exclusão das bebidas alcoólicas e refrigerantes" (Lei 82/2023); rulings apply the standard rate to the excluded drinks. |
| 41 | PT-1385 | `books.PT` | **CLEARED WITH EDIT** (S-p) | `PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.1 of the VAT Code (mainland rate); any medium, including digital editions, except publications mainly of video or music.' }` LISTAS; PIV_28084. |
| 42 | PT-1386 | `medicines.PT` | **CLEARED WITH EDIT** (S-p) | `PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.5 of the VAT Code (mainland rate): medicines for therapeutic and preventive purposes only.' }` LISTAS; AT rulings. |
| 43 | PT-1387 | `air.PT` | **NOT YET CHECKED** | No extract on domestic flights or the art. 14 exemption point. |
| 44 | PT-1388 | `transport.PT` | **CLEARED WITH EDIT** (S-p) | `PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.14 of the VAT Code (mainland rate): passenger transport, including hire of vehicles with a driver.' }` "2.14 – Transporte de passageiros, incluindo aluguer de veículos com condutor"; ruling: "6% for services located on the mainland". |
| 45 | PT-1389 | `accommodation.PT` | **CLEARED WITH EDIT** (S-p) | `PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.17 of the VAT Code (mainland rate): hotel-type accommodation, room price only, including breakfast if not billed separately.' }` LISTAS; PIV_25769. |
| 46 | PT-1390 | `culture.PT` | **CLEARED WITH EDIT** (S-p, medium) | `PT: { rate: 6, basis: REDUCED, note: 'List I, item 2.32 of the VAT Code (mainland rate): admission to shows such as song, dance, music, theatre, cinema and circus. Bullfighting has been taxed at 23% since 2020.' }` OC 30219/2020 ("deixou de ter no seu âmbito de aplicação os espetáculos de tauromaquia, os quais passam a estar sujeitos à taxa normal"); rulings PIV_29261 / PIV_25274 give 6% under 2.32. The researcher's note included bullfighting; dropped. |

Product records (append to `RECORDS` in `src/products.js`; all type S, checked '2026-12-09'):
```js
  { cat: 'restaurant', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio_circulado_25018_2024.pdf', checked: '2026-12-09', ref: 'CV-PT row 40' },
  { cat: 'books', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/c-iva-listas.aspx', checked: '2026-12-09', ref: 'CV-PT row 41' },
  { cat: 'medicines', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/c-iva-listas.aspx', checked: '2026-12-09', ref: 'CV-PT row 42' },
  { cat: 'transport', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/c-iva-listas.aspx', checked: '2026-12-09', ref: 'CV-PT row 44' },
  { cat: 'accommodation', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/informacoes_vinculativas/despesa/civa/Documents/PIV_25769.pdf', checked: '2026-12-09', ref: 'CV-PT row 45' },
  { cat: 'culture', state: 'PT', type: 'S', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/legislacao/instrucoes_administrativas/Documents/Oficio_Circulado_30219_2020.pdf', checked: '2026-12-09', ref: 'CV-PT row 46' },
```
Also update the products.js header comment: PT now has six cells (food and air still none).

### F. `src/legal.js` → `pt`

All rows: `checked: '2026-12-09'`, `checkType: 'S'` (every CIVA source is on a blocked host). Rows 10, 13, 15, 16, 19 and 20 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled).

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 9 | PT-1039 | `main` | **CLEARED** (S) | Search title at the exact URL: "Código do IVA - Código do Imposto sobre o Valor Acrescentado". The URL opens only a JavaScript shell. Set `checked: '2026-12-09', checkType: 'S'`. |
| 10 | PT-1040 | `content` | **CLEARED WITH EDIT** (S-p) | `content: { art: 'art. 36, n.º 5 (dated, sequentially numbered, with the listed elements)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva36.aspx', checked: '2026-12-09', checkType: 'S' },` CIVA36; PIV 22435. |
| 11 | PT-1041 | `deadline` | **CLEARED** (S-p, medium) | Text stands. DRE consolidated text (after DL 49/2025, operations from 1 July 2025) and AT FAQ faqs-01010 ("o mais tardar no 5.º dia útil seguinte ao do momento em que o imposto é devido") agree. One extract labelled the AT page's text "Anterior": re-open when info.portaldasfinancas.gov.pt is reachable. Set `checked: '2026-12-09', checkType: 'S'`. |
| 12 | PT-1042 | `simplified` | **CLEARED** (S-q) | Text stands (CIVA40). Not added: the new point c) for art. 53 exempt taxpayers (text not seen). |
| 13 | PT-1043 | `retention` | **CLEARED WITH EDIT** (S-q) | `retention: { art: 'art. 52 (records and supporting documents kept for the next 10 calendar years; wording from Decreto-Lei 49/2025, from 1 July 2025)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva52.aspx', checked: '2026-12-09', checkType: 'S' },` |
| 14 | PT-1044 | `einvoice` | **CLEARED WITH EDIT** (S-q) | `einvoice: { art: "art. 36, n.º 10 (an electronic invoice needs the recipient's acceptance; authenticity of origin, integrity of content and legibility must be guaranteed)", url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva36.aspx', checked: '2026-12-09', checkType: 'S' },` The circular reference is dropped: its search title reads "Oficio Circulado n.º 30211, de 2018-03-15" while a summary gives 15 March 2019 (date unresolved). Remove `'pt.einvoice'` from `NO_RECORD`. |
| 15 | PT-1045 | `reverse` | **CLEARED WITH EDIT** (S-p) | `reverse: { art: "art. 2, n.º 1, al. j) (construction services: the buyer established in Portugal is liable) and the other cases of art. 2, n.º 1; art. 36, n.º 13 (invoice wording 'IVA - autoliquidação')", url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/informacoes_vinculativas/despesa/civa/Documents/Vinculativa_17822.pdf', checked: '2026-12-09', checkType: 'S' },` The researcher's "al. i) to m)" is not used. |
| 16 | PT-1046 | `rates` | **CLEARED WITH EDIT** (S-p) | `rates: { art: 'art. 18 (mainland: 6% List I, 13% List II, 23% other supplies; the Azores and Madeira set lower rates under art. 18(3))', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/pages/iva18.aspx', checked: '2026-12-09', checkType: 'S' },` |
| 17 | PT-1047 | `oss` | **NOT YET CHECKED** | No national article found. Leads: Lei 47/2020 and DL 84/2021 (AT OC 30240/2021 refers to "artigo 4.º do regime" of the Regime de Balcão Único). |
| 18 | PT-1048 | `smallbiz` | **CLEARED** (S-p) | Text stands (CIVA53). Add `checked: '2026-12-09', checkType: 'S'` and remove `'pt.smallbiz'` from `NO_RECORD`. |
| 19 | PT-1049 | `reporting` | **CLEARED WITH EDIT** (S-p) | `reporting: { art: 'art. 41 (periodic VAT return by the 20th of the second month after the month or quarter; monthly from EUR 650,000 prior-year turnover); invoice data reported to the AT (e-Fatura) by the 5th of the following month', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva41.aspx', checked: '2026-12-09', checkType: 'S' },` Focus 5 warning. |
| 20 | PT-1050 | `penalties` | **CLEARED WITH EDIT** (S-p) | `penalties: { art: 'RGIT art. 128(2) (certified billing software not used where required: EUR 1,500 to 18,750; wording from Lei 7/2021)', url: 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/rgit/Pages/rgit-artigo-128-ordm-ra2021_02.aspx', checked: '2026-12-09', checkType: 'S' },` The art. 123 range is left out (page labelled "Anterior"). |

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification PT (docs/country-verify/pt-verified.md), checked 9 December 2026.
// O = opened (parlamento.pt and the Commission page); S = search extract (portaldasfinancas.gov.pt, espap.gov.pt,
// files.diariodarepublica.pt and app.parlamento.pt refuse the proxy; diariodarepublica.pt serves only a JavaScript shell).
const PT_EC = `${EC}467108897/eInvoicing+in+Portugal`;
const PT_AR_INI = 'https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352';
const PT_AR_ART = 'https://www.parlamento.pt/OrcamentoEstado/Paginas/PesquisaIniciativa110XVII.aspx';
const PT_AR_OCT = 'https://www.parlamento.pt/Paginas/2026/outubro/Orcamento-do-Estado-para-2026.aspx?n=6';
const PT_FAQ = 'https://info.portaldasfinancas.gov.pt/pt/apoio_contribuinte/questoes_frequentes/pages';
const PT_L73A = 'https://diariodarepublica.pt/dr/analise-juridica/informacoes-gerais/lei/73-a-2025-993270096';
const PT_ITA = 'https://info.portaldasfinancas.gov.pt/pt/destaques/Paginas/Inspecao_Tributaria_Aduaneira.aspx';
const PT_P195 = 'https://diariodarepublica.pt/dr/detalhe/portaria/195-2020-140210523';
const cvpt = (type, url, row) => recAt(type, url, `CV-PT row ${row}`, '2026-12-09');
const CV_PT = { PT: {
  'b2g.status': cvpt('O', PT_EC, 3), simplified: cvpt('S', 'https://info.portaldasfinancas.gov.pt/pt/informacao_fiscal/codigos_tributarios/civa_rep/Pages/iva40.aspx', 7),
  'timeline[1]': cvpt('S', PT_ITA, '5 (as edited)'), 'timeline[2]': cvpt('S', PT_L73A, '6 (as edited)'),
  'b2b.details[0]': cvpt('S', `${PT_FAQ}/faqs-00883.aspx`, '21 (as edited)'), 'b2b.details[1]': cvpt('S', `${PT_FAQ}/faqs-00978.aspx`, '22 (as edited)'),
  'b2b.details[2]': cvpt('S', PT_L73A, '23 (as edited; vote O on the initiative page)'), 'b2b.formats': cvpt('O', PT_EC, '24 (as edited)'),
  'b2c.details[0]': cvpt('S', `${PT_FAQ}/faqs-00883.aspx`, '25 (as edited)'),
  'b2g.details[0]': cvpt('O', PT_AR_ART, '26 (as edited; 2021 and 2027 dates S-p from eSPap)'),
  'b2g.formats': cvpt('O', PT_EC, 27), 'b2g.channel': cvpt('O', PT_EC, '28 (as edited)'),
  'national[0]': cvpt('S', PT_P195, '29 (as edited)'), 'national[1]': cvpt('S', 'https://diariodarepublica.pt/dr/detalhe/despacho/8632-2014-25703782', '30 (as edited)'),
  'changes[0]': cvpt('O', PT_AR_INI, 34), 'changes[1]': cvpt('O', PT_AR_OCT, '31 (as edited)'),
  'sources[0]': cvpt('S', 'https://www.espap.gov.pt/spfin/Paginas/spfin.aspx', '35 (as edited)'), 'sources[1]': cvpt('O', PT_EC, 32),
  'sources[2]': cvpt('O', PT_AR_INI, '36 (as edited)'), 'sources[3]': cvpt('S', `${PT_FAQ}/faqs-00978.aspx`, '37 (as edited)'),
  'sources[4]': cvpt('S', `${PT_FAQ}/faqs-00883.aspx`, '38 (as edited)'),
} };
// add CV_PT to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_PT]
```

- Apply each text edit together with its record. CV_PT replaces the GV4-2 PT records for `timeline[1]`, `changes[0]` and `changes[1]`; `timeline[0]` (GV4-2, O) is kept.
- `STATUS_TYPE.PT` stays `'O'`; set `STATUS_CHECKED.PT = '2026-12-09'` (row 3; rows 1 and 2 re-read, section H).
- `PORTALS.PT` (row 33): no change; `PORTAL_CHECK.PT` stays `'S'`. Legal rows: section F. Product cells and records: section E.

---

## H. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| PT-570 | `b2b.status` | Stands. PT_EC: "Business-to-Business (B2B) mandate … NO"; "For B2B exchanges, businesses can opt for paper or PDF invoices." |
| PT-575 | `b2c.status` | Stands. PT_EC: "There is no business-to-consumer (B2C) mandate." |
| PT-582 | `timeline[0]` | Stands, but not on PT_EC alone (it says both 2021 and 2022). ESPAP_FAQ: 1 January 2021 for large companies under art. 9(3) DL 111-B/2017 as worded by DL 123/2018 (S). |
| PT-569 | `standardRate` | Stands. CIVA18 (S-p): 23% on the mainland. |

---

## Pro version facts (Portugal)

Only what official sources show. "O" = opened by me; "S-q" = verbatim or exact-phrase search extract; "S-p" = two official extracts that agree. The researcher's details I could not find myself are marked "not cleared" and must not be used.

| # | Fact | Verdict | Exact wording to use / evidence |
|---|---|---|---|
| P1.1 | Who must use certified software | **CLEARED** (S-p) | "Businesses must use billing software certified by the tax authority if any one condition of Decree-Law 28/2019, Article 4(1) is met: turnover above €50,000 in the previous year, use of billing software, or organised accounting." DL28; AT FAQ "basta que se verifique uma delas". |
| P1.2 | Printed certification statement | **CLEARED** (S-q) | "Printed and sent documents show four characters of the document signature (positions 1, 11, 21 and 31), a hyphen and 'Processado por programa certificado n.º [number]/AT'." D8632 ("AxAx-Processado por programa certificado n.º 0000/AT"); documents that cannot be signed use "Emitido por programa certificado n.º". |
| P1.3 | Signature technique and SAF-T export | **Partly cleared** (S, one source) | D8632 extract: RSA signature with SHA-1, base-64, 172 characters, exported to the SAF-T (PT) hash field. One paraphrase only: **not cleared** for the Pro text. |
| P1.4 | Penalty for not using certified software | **CLEARED** (S-p) | "Fine of €1,500 to €18,750 (RGIT, Article 128(2), as amended by Law 7/2021)." **Not cleared:** RGIT art. 123 (EUR 150 to 3,750), page labelled "Anterior". |
| P2.1 | ATCUD | **CLEARED** (S-p) | "Every invoice and tax-relevant document, however issued (cash registers included), must carry the ATCUD (format ATCUD:validation code-sequential number) since 1 January 2023. Certified software may not let users leave it out." ITA; P195; ATCUD_FAQ. **Not cleared:** "at least eight characters" (no extract seen by me). |
| P2.2 | QR code | **CLEARED** (S-q) | "The QR code is required only on documents from certified billing software, since 1 January 2021 (Decree-Law 28/2019, Article 7(3); Portaria 195/2020)." ATCUD_FAQ; QR. Documents pre-printed by authorised printers do not need it (FAQ extract, S, one source: optional). |
| P3.1 | Invoice data reporting (e-Fatura) | **CLEARED** (S-p) | "Invoice data must reach the tax authority by the 5th of the following month (since invoices issued from 1 January 2023), in real time by web service or as a SAF-T (PT) file." EFAT_FAQ; SEAF8; PT_EC (O) for channels; PT_EC (O): "Micro businesses can also input invoice data directly into the tax portal." **Watch:** the 2027 budget's Article 79.º-A as approved in committee says "até ao dia 7 do mês seguinte ao da emissão da fatura" (AR_ART, O; diploma not named; not published). **Not cleared:** the despacho moves to the 8th in April and May 2026 (not found by me). |
| P3.2 | SAF-T (PT) accounting file | **Not cleared** | The researcher's "periods from 2027, filed in 2028" from Lei 73-A/2025 was not re-found in an official extract. Vendor pages claim the 2027 budget moves it again; not used. PT_EC's "fiscal year 2026" is not used. |
| P4.1 | B2G format | **CLEARED** (O; S) | "CIUS-PT, the Portuguese CIUS of EN 16931, in UBL or CII syntax." PT_EC (O); ESPAP_NORMAS and Portaria 289/2019 (S). |
| P4.2 | B2G dates | **CLEARED WITH CHANGE** (S-p; O) | "Large companies since 1 January 2021; micro, small and medium-sized enterprises and public bodies as contractors from 1 January 2027 under Decree-Law 111-B/2017, Article 9(4). The 2027 budget extends the Article 9(4) regime (Article 138(2) as approved in committee); the new date is not yet confirmed." ESPAP_FAQ; AR_ART. The researcher's "No official source seen moves the 2027 date" is overtaken by AR_ART. |
| P4.3 | B2G channel | **CLEARED** (O) | As row 28 (PT_EC). Do not repeat PT_EC's "managed through Portal BASE" as the invoice channel. |
| P5.1 | PDF invoices | **CLEARED** (S-p) | "PDF invoices count as electronic invoices for all tax purposes until 31 December 2026 (Law 73-A/2025, Article 95(3)). The 2027 bill as delivered extends this to 31 December 2027; the budget passed on 24 November 2026, but the final clause and publication are not yet confirmed." L73A, OC25101; OE27 (S-q); AR_INI (O). |
| P5.2 | E-invoice conditions | **CLEARED** (S-q) | "An electronic invoice needs the recipient's acceptance; the recipient may refuse one but cannot demand it. Authenticity of origin, integrity of content and legibility must be guaranteed (VAT Code, Article 36(10))." CIVA36; ruling INFORMACAO_17741 (S). |
| P5.3 | QES "required" | **REJECTED** | No official source makes a qualified electronic signature mandatory on PDF invoices from any date. PT_EC's "From 1 January 2026" statement conflicts with Lei 73-A/2025. **Not cleared:** the DL 28/2019 art. 12 list (QES, qualified seal, EDI) and "other technologies are allowed" (not re-found by me). |

Pro totals: 13 rows: 9 cleared, 1 cleared with change, 2 partly or not cleared (P1.3, P3.2), 1 rejected (P5.3).

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 10 | PT-577, 579, 581, 585, 590, 1039, 1041, 1042, 1048, 1197 |
| CLEARED WITH EDIT | 29 | PT-571, 572, 573, 574, 576, 578, 580, 583, 584, 586, 587, 588, 589, 591, 592, 593, 1040, 1043, 1044, 1045, 1046, 1049, 1050, 1384, 1385, 1386, 1388, 1389, 1390 |
| REJECTED | 0 | – |
| NOT YET CHECKED | 3 | PT-1047 (OSS article), PT-1383 (food), PT-1387 (air) |

10 + 29 + 3 = 42 in-scope ledger items (PT-569, 570, 575, 582 are O and out of scope).

Evidence: of the 10 cleared, 4 are O (PT-577, 579, 585, 590) and 6 are S. Of the 29 edits, 5 are O (PT-574, 578, 580, 586, 591) and 24 are S.

**PT verified: 39 cleared (9 O, 30 S), of which 29 cleared with edit; 0 rejected; 3 still not yet checked.**

(In the DE format: 10 cleared (4 O, 6 S), 29 cleared with edit, 0 rejected, 3 still not yet checked.)

Researcher findings I changed:
- PT-585: NOT FOUND → CLEARED (O). The initiative page opened and shows the final global vote "Aprovado" on 24 November 2026.
- PT-578: the researcher dropped the budget clause; AR_ART shows Article 138(2) of the approved budget extends the regime of art. 9(4) DL 111-B/2017. The paste text keeps a hedged clause instead of deleting it.
- PT-573: the researcher's example list (QES, seal, EDI under DL 28/2019 art. 12) is not re-found; the text cites the art. 36(10) conditions instead.
- PT-571: the art. 4(1) DL 28/2019 conditions are alternatives ("basta que se verifique uma delas"), not cumulative.
- PT-1050: art. 123 range dropped. PT-1045: "al. i) to m)" dropped. PT-1044: the circular dropped (date unresolved).
- PT-1390: bullfighting removed from the culture note (OC 30219/2020). PT-1384: the excluded drinks are alcoholic drinks and soft drinks (Lei 82/2023).
- PT-1383 (food): researcher CORRECTED; I found no extract of my own, so it stays not yet checked.
- PT-592: the e-Fatura FAQ URL is faqs-00978 (the exact-phrase hit), not faqs-00624.

## Still open

1. **Published 2027 budget law** (Diário da República; dre hosts blocked or shell-only): the final PDF clause (PT-573/584/586), the year in Article 138(2) for the B2G SME regime (PT-578), and Article 79.º-A (possible e-Fatura deadline on the 7th; PT-572, PT-1049).
2. **app.parlamento.pt** (proxy 403): the vote-result PDF of 24 November 2026 and the voting scripts would show the final text of Articles 79.º-A and 138.
3. **info.portaldasfinancas.gov.pt** (proxy 403): upgrade all CIVA, FAQ and RGIT rows to O; confirm art. 36(1) is current (one "Anterior" label) and the art. 40(1)(c) wording from DL 35/2025.
4. **PT-1047:** national legal basis of the OSS schemes (leads: Lei 47/2020, DL 84/2021).
5. **PT-1383 / PT-1387:** List I food items; air passenger transport (domestic flights, art. 14 exemption point).
6. **Commission page:** do not quote its QES, ATCUD "optional", "12th", "Since 2022", "From 1 January 2025" (SMEs) or SAF-T accounting sentences (focus 6).
