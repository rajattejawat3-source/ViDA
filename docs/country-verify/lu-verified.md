# LU Luxembourg: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for LU. I shared no notes with the researcher and did not read the researcher's saved copies (`lu/ec.html`, `lu/ec.txt`, `lu/req.json`, `lu/tedb.json`, `lu/LU.txt`).
Input:
- `docs/country-verify/lu-research.md` (38 ledger items, finished 9 December 2026).
- The 42 LU items in `docs/verification-ledger.json`. 38 are S or L and in scope. LU-440 (standard rate), LU-445 (b2c.status), LU-446 (b2g.status) and LU-451 (timeline[0]) are O and out of scope; I re-read them in passing (section I).
- The current text in `src/others.js` (`LU`), `src/legal.js` (`lu`, and `NO_RECORD` 'lu.main'), `src/timeline.js` (`lu-2028`), `src/oss.js` (PORTALS.LU; no PORTAL_CHECK.LU), `src/products.js` (seven LU cells with PR-B records; no air cell) and `src/verified.js` (ITEMS.LU, RECORDS.LU from `ec()` rows 30 and 31 and GV4-2 `timeline[0]`, STATUS_CHECKED.LU '2026-11-29', no STATUS_TYPE.LU). LU has no entries in `src/checklists.js`. The src text is the text the research quotes.

All checks were made on **9 December 2026**. Row numbers below are the research row numbers (1 to 38). Records use `ref: 'CV-LU row n'`.

**Method.**
- I opened every O source below myself with curl's default user-agent and converted the HTML to text in my own scratchpad folder (`scratchpad/luv/`). The TEDB request is my own (body built from the TEDB app's own search form).
- **Blocked hosts.** I tried each Luxembourg government host once. Refused by the proxy with `CONNECT tunnel failed, response 403`: efacturation.public.lu, www.chd.lu, wdocs-pub.chd.lu, pfi.public.lu, guichet.public.lu, gouvernement.lu and impotsindirects.public.lu. **legilux.public.lu** reset the first connection; a second try gave HTTP 200 with a JavaScript shell only ("Merci d'avoir rejoint le site du Journal Officiel; celui-ci n'est disponible qu'avec un navigateur supportant javascript"). **eur-lex.europa.eu** gave HTTP 202 with an empty body (challenge); not used. I did not change the user agent, call any back-end API of these hosts, or use another fetcher. For them I used web-search extracts only (type **S**), limited to efacturation.public.lu, chd.lu, wdocs-pub.chd.lu, gouvernement.lu, legilux.public.lu, pfi.public.lu and guichet.public.lu.
- **S rule.** An S item clears only on a verbatim extract (S-q: an exact-phrase search that returns the official page, or a quoted fragment of it) or on two independent official extracts that agree (S-p, medium). Many extracts are summaries written by the search tool; one summary alone clears nothing. KPMG and EY (the current `sources[3]` and `[4]`) were not opened or used, not even as leads: the official pages were found directly.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| LU_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108893/eInvoicing+in+Luxembourg | 200 (169 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED / Last updated: Oct 16, 2026 19:32". Links to http://legilux.public.lu/eli/etat/leg/loi/2019/05/16/a345/jo (law of 16 May 2019), https://legilux.public.lu/eli/etat/leg/loi/2021/12/13/a869/jo ("Subsequent amendments") and https://guichet.public.lu/en/entreprises/commerce/marches-publics/facturation/emission-facture-electronique-marche-public-contrat-concession.html. |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | My own request: member states 1–28 and 30, `dateTo` 2026/12/09. HTTP 200, 5.0 MB, 58 result groups. **91 LU rows, all `situationOn` 2026/07/01**: STANDARD 17.0 (comment "Art. 39(3) of VAT law"); 3.0 "Super-reduced rate" (45 rows); 8.0 (29 rows); 14.0 (15 rows); one 0.0 "Exempted" row (passenger transport, Art. 371). No LU row lists a CPA 51 (air transport) code. |
| LEGILUX | https://legilux.public.lu/eli/etat/leg/loi/2019/05/16/a345/jo | 200, JavaScript shell only (`<title>Legilux</title>`). No act text. |

Search extracts (type S; all hosts refuse the proxy or serve a shell). "Exact" means an exact-phrase query returned that official page.

| Tag | URL | What the extract gives |
|---|---|---|
| EF / EF_FR | https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html; FR …/fr/actualites/… | **Exact** title query "Submission of a draft law on e-invoicing between businesses" returns the EN URL (title "Submission of a draft law on e-invoicing between businesses - E-facturation - Luxembourg"). FR title "Dépôt d’un projet de loi sur la facturation électronique entre entreprises - E-facturation - Luxembourg"; returned for the exact phrase "grandes et moyennes entreprises" + "1er juillet 2028". Summaries (several queries agree): bill 8815 filed on 30 July 2026 by the Finance Minister after Government Council approval on 17 July 2026; receive and process from 1 January 2028; large and medium issue from 1 July 2028, all from 1 January 2029; reuses the Peppol network; alternative technical solutions under conditions. |
| CHD | https://www.chd.lu/fr/dossier/8815 (title "Dossiers parlementaires"; EN …/en/dossier/8815 "Dossier Législatif") | Quoted fragments: "Projet de loi modifiant : 1. la loi du 16 mai 2019 relative à la facturation électronique dans le cadre des marchés publics et des contrats de concession"; "Dernière mise à jour · 12.10.2026". Summaries: filed 30 July 2026 by Gilles Roth; in committee (Commission des Finances); an opinion of the Bar Council dated 12 October 2026. An extended search for a Council of State opinion, committee report or vote found none. |
| CHD_N | https://www.chd.lu/en/node/3878 (title "Trois nouveaux projets de loi : TVA, facturation électronique obligatoire et fiscalité des opérateurs de plateformes") | Quoted: "Le député Laurent Mosar a été nommé rapporteur du projet de loi 8815". Summary: issue from 1 July 2028 for "grandes" and 1 January 2029 for small businesses (the Chamber's shorthand; see focus 1). |
| DEPOT | https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8815/20260730_Depot.pdf (title "LE GOUVERNEMENT DU GRAND-DUCHÉ DE LUXEMBOURG Le Premier ministre") | Returned for the exact phrase "recevoir et traiter des factures électroniques" + "1er janvier 2028". Summaries: reception from 1 January 2028; Peppol reused; transitional reception solutions from 1 January 2028 to 1 January 2029; EN 16931 reference as published in the OJ. |
| GOV | https://gouvernement.lu/fr/actualites/toutes_actualites/communiques/2026/07-juillet/17-conseil-gouvernement1.html (also the `gouvernement2024+fr+…` form) | Title "Résumé des travaux du 17 juillet 2026 - Le gouvernement luxembourgeois". Summary: Government Council approved the bill. |
| GU_SA / GU_TR | https://guichet.public.lu/efacture-saisie (title "Saisie manuelle d’une facture ou note de crédit électronique dans le cadre d’un marché public ou d’un contrat de concession - Guichet.lu - Luxembourg"); https://guichet.public.lu/fr/entreprises/gestion-juridique-comptabilite/marche-public-concession/facturation/transmission-facture-electronique-marche-public-contrat-concession.html (title "Transmission d’une facture ou note de crédit électronique déjà conforme …") | Titles exact. Summary: Peppol, or one of two MyGuichet.lu forms; email not allowed; form without authentication needs a one-time code and an attached order form. |
| PFI_FACT | https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html (title "Que doivent contenir les factures? - Professionnel - Portail de la fiscalité indirecte - Luxembourg") | **Exact** "ne porte pas sur des opérations impliquant un autre Etat membre" + "100 EUR" returns it (and GU_FACT). **Exact** "un numéro séquentiel, basé sur une ou plusieurs séries, qui identifie la facture de façon unique" returns it, LTVA23 and the 2013 law. Quoted: "mention "Autoliquidation" en cas d'une livraison de biens ou d'une prestation de services pour laquelle l'acquéreur respectivement le preneur est le redevable de la taxe". |
| GU_FACT | https://guichet.public.lu/fr/entreprises/gestion-juridique-comptabilite/facturation/encaissement/facture.html (title "Facture - Guichet.lu - Luxembourg") | Quoted reduced list for invoices up to €100 including VAT: "la date d'émission ; le nom et l'adresse du fournisseur ; la quantité et la nature des biens livrés ; le prix taxe comprise ; le montant de la TVA". Summary: "auto-liquidation" mention. |
| LTVA26 | https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2026-01-01.pdf (title "LOI modifiée DU 12 FEVRIER 1979 concernant la taxe sur la valeur ajoutée (TVA)"); page https://pfi.public.lu/fr/publications/textes-de-loi/tva010126.html (title "TVA - loi - texte coordonné au 01.01.2026 — Portail de la fiscalité indirecte - Luxembourg") | Listed at the exact URL in five queries. **Exact** "délai visé à l'article 63, paragraphe 5" returns LTVA26 (and the 2015, 2018, 2020, 2021, 2023 and 2024 texts). |
| PFI_LOI | https://pfi.public.lu/fr/professionnel/tva/tava-textes-loi.html (title "TVA - Les textes de loi - Professionnel - Portail de la fiscalité indirecte - Luxembourg") | **Exact** "Le seul texte coordonné officiel de la loi a été publié en 1979" returns it. Quoted: the hosted texts "ne sont pas des textes officiels et ne sont mis à disposition par l'administration qu'à titre informatif". **S-q.** |
| LTVA23 | https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2023-01-01.pdf (title "Loi TVA texte coordonné") | **Exact** "facture simplifiée" + "taxe comprise, n'est pas supérieur à cent euros" returns it (also the 2013 law and the 2018 text). **Exact** "pendant une période de dix ans à partir de leur date d'émission" returns it (also the 2013 law and PFI_OBL). **Exact** "62 à 66bis" + "amende fiscale de 250 à 10.000 euros par infraction" returns it (also the 2018 text). |
| LTVA18 | https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/Loi-TVA-2018-08-01.pdf (title "Loi TVA au 1er août 2018") | **Exact** "au plus tard le quinzième jour du mois qui suit celui au cours duquel" returns it (and the 2007–2012 texts and AED circular 812 of 1 December 2022). |
| L2013 | https://legilux.public.lu/eli/etat/leg/loi/2013/03/29/n3/jo (title "Loi du 29 mars 2013 - portant transposition -... - Legilux") | Returned by the simplified-invoice, sequential-number, retention and "Autoliquidation" phrases. |
| PFI_OBL | https://pfi.public.lu/fr/professionnel/tva/lancement-activite-economique/obligations-assujetti.html (title "Obligations de l'assujetti - …") | Returned by the exact retention phrase. |
| PFI_SME | https://pfi.public.lu/fr/professionnel/tva/sme.html (title "SME - Le régime de franchise des petites entreprises - …"); FAQ https://pfi.public.lu/dam-assets/pdf/tva/sme/faq-fr.pdf | Quoted: "Les factures émises pour des livraisons de biens et des prestations de services imposables au Luxembourg doivent inclure la mention suivante" ("TVA non applicable – Article 57bis de la loi modifiée du 12 février 1979"); EU threshold "son chiffre d'affaires total réalisé dans tous les États membres ne doit pas dépasser le seuil de 100 000 euros". Summary: national threshold raised from €35,000 to €50,000 on 1 January 2025 with a 10% tolerance. LTVA26 still cites "le régime particulier des petites entreprises prévu à l'article 57bis, paragraphe 1er". **S-p.** |
| GU_DECL | https://guichet.public.lu/fr/entreprises/creation-developpement/obligations-fiscales-sociales/impots/inscription-tva.html; https://guichet.public.lu/fr/entreprises/fiscalite/notions-fiscales/principes-echeances/calendrier-fiscal.html; https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/declarations-tva.html; eCDF https://guichet.public.lu/fr/entreprises/fiscalite/impots-benefices/tva/inscriptions/inscription-acces-ecdf.html (title "Système eCDF - Guichet.lu - Luxembourg - etat.lu") | Two guichet pages agree (summaries): annual up to €112,000; quarterly plus annual from €112,000 to €620,000; monthly plus annual above €620,000. PFI and guichet summaries: returns filed through eCDF. **S-p.** |
| PFI_OSS | https://pfi.public.lu/fr/professionnel/tva/oss.html | Listed at the exact URL in two queries, title "Guichet unique (OSS) - Professionnel - Portail de la fiscalité indirecte - Luxembourg". Sub-pages oss2.html ("Les différents régimes du « Guichet unique »") and oss3.html ("Le Luxembourg comme Etat membre d’identification"). |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| efacturation.public.lu, pfi.public.lu, guichet.public.lu, impotsindirects.public.lu | proxy 403 |
| www.chd.lu, wdocs-pub.chd.lu | proxy 403 |
| gouvernement.lu | proxy 403 |
| legilux.public.lu | first try connection reset; second try 200, JavaScript shell only |
| eur-lex.europa.eu | HTTP 202, empty body (challenge); not used |
| ec.europa.eu (Digital Building Blocks, TEDB) | **works** |

## Focus checks (answers first)

1. **lu-2028 (LU-775): "large businesses" → "large and medium-sized businesses" (CLEARED WITH EDIT, O).** LU_EC (O, VERIFIED, 16 October 2026), in both the B2B section and Next steps: "From 1 January 2028 it will become mandatory for all businesses established in Luxembourg to receive and process eInvoices. On 1 July 2028 Large and medium businesses will be required to issue eInvoices and on 1 January 2029 this obligation will extend to remaining businesses." EF (FR title returned for the exact phrase "grandes et moyennes entreprises" + "1er juillet 2028") agrees. Only the Chamber's news item CHD_N says "grandes" / "petites"; it is a press summary and LU_EC and EF prevail. The node's current source (chd.lu dossier, `type: 'O'`) was never opened; replace it with LU_EC (O). "In committee" rests on CHD (S, two summaries plus the rapporteur fragment in CHD_N).
2. **B2G channel (LU-449): Peppol or MyGuichet.lu web forms (CLEARED WITH EDIT, O).** LU_EC: "Economic operators can submit eInvoices automatically through Peppol by renting an access point, setting up their own, or using Peppol-ready invoicing software, such as an ERP system. Alternatively, economic operators can manually submit invoices or upload compliant eInvoices via web forms on the national portal guichet.lu". The two forms are GU_SA and GU_TR (titles exact). Email is not a channel (GU_SA summary only; not added).
3. **Simplified invoice (LU-450, LU-1114): €100 including VAT; not where another member state is involved (CLEARED WITH EDIT, S-q).** Exact phrase "taxe comprise, n'est pas supérieur à cent euros" returns LTVA23, the 2018 text and L2013; exact phrase "ne porte pas sur des opérations impliquant un autre Etat membre" + "100 EUR" returns PFI_FACT and GU_FACT. The article and paragraph number did not appear in any extract and are not stated.
4. **Bill 8815 status: still in committee; not law.** CHD: "Dernière mise à jour · 12.10.2026"; in committee before the Commission des Finances; Laurent Mosar rapporteur (CHD_N, quoted). My extended search (chd.lu, wdocs-pub.chd.lu, conseil-etat.public.lu, efacturation.public.lu, gouvernement.lu) found no Council of State opinion, committee report or vote. "It is not yet law" / "It is not law" stand (S-p).
5. **KPMG and EY (LU-458, LU-459): replaced, not dropped.** `sources[3]` → CHD_N (the Chamber's news item on the three bills); `sources[4]` → DEPOT (the bill as filed). Both S (hosts 403), so no `type`.
6. **sources[0], sources[1] and changes[0] marked O though never opened.** EF and CHD refuse the proxy; I saw their titles at the exact URLs only. Drop `type: 'O'` from both sources (comment added); `changes[0]` becomes `type: 'S'` with EF as its source (the S-p evidence is EF + CHD + GOV).
7. **LU-454 BT-10/BT-13 national field (REJECTED).** No Luxembourg or Commission page I saw states that one of buyer reference or order reference must be present. LU_EC says only "Peppol CIUS is used, but no specific, national CIUS." The rule is OpenPeppol's (PEPPOL-EN16931-R003), not an official LU source. Same outcome as BE-39 and SK-637: leave it without a record, or remove it.
8. **legal 'lu.main' can leave NO_RECORD** (S-q): title at the exact URL in five searches; the note "the only official coordinated text dates from 1979" is now verbatim on PFI_LOI. Record with `checkType: 'S'`.

---

## Results by target file and object

`CHECKED = '2026-12-09'`. Short names as in the tables above.

### A. `src/others.js` → `LU`: statuses, dates and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | LU-441 | `b2b.status` (+ headline) | **CLEARED** (S→O) | LU_EC: "Business-to-Business (B2B) mandate … NO"; "There is no business-to-business (B2B) mandate."; "From 1 January 2028 it will become mandatory for all businesses established in Luxembourg to receive and process eInvoices." "A bill": LU_EC "Luxembourg anticipates finalising new draft legislation"; bill 8815 in focus 4. | O, LU_EC |
| 2 | LU-442 | `b2b.details[0]` | **CLEARED** (dates O; bill number, filing date and "not yet law" S-p) | Text stands. Dates: LU_EC (focus 1). Bill 8815 filed 30 July 2026: EF, CHD and GOV summaries agree; CHD quoted title "Projet de loi modifiant : 1. la loi du 16 mai 2019 …". | S, EF |
| 3 | LU-452 | `timeline[1]` | **CLEARED** (S-p) | As row 2: EF, CHD, GOV (Council approval 17 July 2026, filing 30 July 2026). | S, CHD |
| 4 | LU-453 | `changes[0]` | **CLEARED WITH EDIT** (S-p) | Text stands; `type: 'O', source: null` → `type: 'S', source: 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html'` (focus 6). | S, EF |
| 6 | LU-447 | `b2g.details[0]` | **CLEARED** (L→O) | LU_EC: "Subsequent amendments dated 13 December 2021 introduced deadlines for businesses to align with the mandate: large companies by 18 May 2022, medium-sized companies by 18 October 2022, and small or newly established businesses by 18 March 2023." Optional precision (not counted): `'Phased in by company size: large companies from 18 May 2022, medium-sized from 18 October 2022, small and new businesses from 18 March 2023 (law of 16 May 2019 as amended on 13 December 2021).'` | O, LU_EC |

### B. `src/others.js` → `LU`: B2B, B2G and simplified

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 9 | LU-443 | `b2b.formats` | **NOT YET CHECKED** | No official text names a B2B format under the bill. One summary of DEPOT says EN 16931 as published in the OJ; one summary is not enough. LU_EC's Peppol BIS Billing 3.0 sentence describes today's (voluntary) network use, not the bill. Leave the text; no record. If a change is wanted once DEPOT is read: `'EN 16931 (expected; bill 8815)'`. | none |
| 10 | LU-444 | `b2b.channel` | **CLEARED WITH EDIT** (S-p) | `channel: 'Peppol (expected; the bill also allows other technical solutions under conditions)'`. EF and DEPOT summaries agree in three separate queries: the bill reuses the Peppol network used for public procurement and allows alternative technical solutions under conditions (DEPOT: transitional reception solutions from 1 January 2028 to 1 January 2029). The French wording was not seen verbatim. | S, EF |
| 7 | LU-448 | `b2g.formats` | **CLEARED** (L→O) | LU_EC: "This is facilitated through Peppol BIS Billing 3.0"; "Each eInvoice must conform to either the XML UBL … or XML UN/CEFACT CII … formats"; "Peppol CIUS is used, but no specific, national CIUS." | O, LU_EC |
| 8 | LU-449 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'Peppol, or the MyGuichet.lu web forms (manual entry or upload of a compliant file)'`. Focus 2. | O, LU_EC |
| 11 | LU-450 | `simplified` | **CLEARED WITH EDIT** (L→S-q) | `simplified: 'A simplified invoice is allowed up to €100 including VAT, but not for supplies involving another EU member state.'` Focus 3. | S, PFI_FACT |

### C. `src/others.js` → `LU`: national field

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 12 | LU-454 | `national[0]` (`peppolRef`) | **REJECTED** | Focus 7. No record. The B2G data-model lead (BT-13 "Référence de la commande") does not say one of BT-10/BT-13 is required. |

### D. `src/others.js` → `LU`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 13 | LU-455 | `sources[0]` | **CLEARED WITH EDIT** (S-q, title) | Exact title query returns the URL (EF); host 403. Drop `type: 'O'`. | S, EF |
| 14 | LU-456 | `sources[1]` | **CLEARED WITH EDIT** (S) | Title "Dossiers parlementaires" at the exact URL; quoted "Dernière mise à jour · 12.10.2026" (CHD); host 403. Drop `type: 'O'`. | S, CHD |
| 15 | LU-457 | `sources[2]` | **CLEARED** (S→O) | Opened, 200; footer "VERIFIED". | O, LU_EC |
| 16 | LU-458 | `sources[3]` (KPMG) | **CLEARED WITH EDIT** (replace) | Adviser page; replace with `{ title: 'Trois nouveaux projets de loi : TVA, facturation électronique obligatoire et fiscalité des opérateurs de plateformes (Chambre des Députés)', url: 'https://www.chd.lu/en/node/3878' }` (CHD_N, title at exact URL). | S, CHD_N |
| 17 | LU-459 | `sources[4]` (EY) | **CLEARED WITH EDIT** (replace) | Adviser page; replace with `{ title: 'Projet de loi 8815, dépôt du 30 juillet 2026 (Chambre des Députés)', url: 'https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8815/20260730_Depot.pdf' }` (DEPOT, listed at the exact URL with the 8815 dossier). | S, DEPOT |

Paste-ready LU block (only the changed fields; `vatIdExample`, `suffix`, `b2c`, `timeline`, `b2b.status`, `b2b.headline`, `b2b.details`, `b2b.formats` and `b2g` other than `channel` unchanged):

```js
    // Country verification LU (docs/country-verify/lu-verified.md, 9 December 2026): wording below as cleared.
    lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to €100 including VAT, but not for supplies involving another EU member state.',
    b2b: { status: 'planned', headline: 'No B2B e-invoicing mandate today. A bill would phase one in from 2028.', details: ['Bill 8815 was filed on 30 July 2026. As drafted, all businesses must be able to receive e-invoices from 1 January 2028; large and medium-sized businesses issue from 1 July 2028 and the rest from 1 January 2029. It is not yet law.'], formats: ['Peppol BIS Billing 3.0 (expected)'], channel: 'Peppol (expected; the bill also allows other technical solutions under conditions)' },
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory for all suppliers since 18 March 2023.', details: ['Phased in by company size from May 2022.'], formats: ['Peppol BIS Billing 3.0'], channel: 'Peppol, or the MyGuichet.lu web forms (manual entry or upload of a compliant file)' },
    national: [peppolRef(['b2g'])], // CV-LU row 12: rejected (no official LU source for the BT-10/BT-13 rule); no record. Remove if the COO prefers.
    changes: [{ date: '2026-07-30', summary: 'Bill 8815 on mandatory B2B e-invoicing filed in parliament. Not yet law.', type: 'S', source: 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html' }],
    // CV-LU rows 13, 14, 16 and 17: efacturation.public.lu, chd.lu and wdocs-pub.chd.lu refuse the proxy, so these pages
    // were seen only as search extracts (titles at the exact URLs) and carry no type.
    sources: [
      { title: 'Submission of a draft law on e-invoicing between businesses (bill 8815, eFacturation)', url: 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html' },
      { title: 'Dossier parlementaire 8815 (Chambre des Députés)', url: 'https://www.chd.lu/fr/dossier/8815' },
      { title: 'eInvoicing in Luxembourg (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108893/eInvoicing+in+Luxembourg', type: 'O' },
      { title: 'Trois nouveaux projets de loi : TVA, facturation électronique obligatoire et fiscalité des opérateurs de plateformes (Chambre des Députés)', url: 'https://www.chd.lu/en/node/3878' },
      { title: 'Projet de loi 8815, dépôt du 30 juillet 2026 (Chambre des Députés)', url: 'https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8815/20260730_Depot.pdf' },
    ],
```

`b2b.formats` (row 9) is unchanged and gets no record. No index moves.

### E. `src/timeline.js` → `lu-2028`

| Row | Ledger | Key | Verdict | Paste-ready |
|---|---|---|---|---|
| 5 | LU-775 | `lu-2028` | **CLEARED WITH EDIT** (S→O; "in committee" S-p) | `text: 'Bill 8815 was filed on 30 July 2026 and is in committee. As drafted, all businesses must be able to receive e-invoices from 1 January 2028, large and medium-sized businesses issue from 1 July 2028 and the rest from 1 January 2029. It is not law.'`, `source: { url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108893/eInvoicing+in+Luxembourg', type: 'O', conf: 'high', label: 'European Commission: eInvoicing in Luxembourg' }, checked: '2026-12-09', verifiedBy: 'CV-LU row 5 (dates O on the Commission page; bill 8815 and committee status S-p, chd.lu)'`. Focus 1. |

### F. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 30 | LU-1193 | `PORTALS.LU` | **CLEARED** (S, title at exact URL; medium) | URL stands. Add `LU: 'S'` to `PORTAL_CHECK`. PFI_OSS listed at the exact URL with title "Guichet unique (OSS) - Professionnel - Portail de la fiscalité indirecte - Luxembourg" in two queries; host 403; page text not seen. |
| 31 | LU-1351 | `food.LU` | **CLEARED** (O) | TEDB 3.0 "Super-reduced rate", "Foodstuffs (including beverages but excluding alcoholic beverages) for human and animal consumption; …", 131 CN codes from 0201; separate rows for live fish, fats and oils, infusions, agricultural salt and "Waters, including natural or artificial mineral waters and aerated waters, not containing added sugar or other sweetening matter nor flavoured". `rate: null` and the note stand. |
| 32 | LU-1352 | `restaurant.LU` | **CLEARED** (O) | 3.0, "Restaurant and catering services, excluding services involving alcoholic beverages", CPA 56.1, 56.2. |
| 33 | LU-1353 | `books.LU` | **CLEARED** (O) | 3.0, "Supply, including on loan by libraries, of books, newspapers and periodicals either on physical means of support or supplied electronically or both …", comment "Excluding materials with predominately adult content", CPA 58.11.30 …, CN 4901–4905. |
| 34 | LU-1354 | `medicines.LU` | **CLEARED** (O) | 3.0, comment "- Proprietary medicinal products, ready-made medicinal products and medicinal products, as defined in Article 1 of the law of 11 April 1983 … - Pharmaceutical preparations / - Products used for contraception, other than those classifiable in 4014 10 00", CPA 21.20.1. (Veterinary medical products are also listed; the cell need not mention them.) |
| 35 | LU-1355 | `air.LU` | **NOT YET CHECKED** | No LU row lists a CPA 51 code; the 3% passenger-transport row covers CPA 49.x only. The act could not be read. No cell. |
| 36 | LU-1356 | `transport.LU` | **CLEARED** (O) | 3.0, comment "Point of departure and point of arrival and transport within the national territory", CPA 49.1, 49.31, 49.32.11, 49.39.1, 49.39.12, 49.39.2, 49.39.33, 49.39.34; 0.0 "Exempted", "Article 371 of 2006/112/EC … Transport within the national territory where the point of departure or/and point of arrival is/are not within the national territory", CPA 49.1, 49.32.11, 49.39.34. |
| 37 | LU-1357 | `accommodation.LU` | **CLEARED** (O) | 3.0, "Accommodation provided in hotels and similar establishments, including the provision of holiday accommodation and the letting of places on camping or caravan sites", CPA 55.10, 55.20, 55.30. |
| 38 | LU-1358 | `culture.LU` | **CLEARED** (O) | 3.0, "Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas, exhibitions, conferences and similar cultural events and facilities, excluding live-streaming of those events or visits or both". |

The seven cells are right as they stand; no cell text changes. Product records (replace the PR-B lines 126 to 132 in `RECORDS`, or keep PR-B and add these as the later check; all type O, checked '2026-12-09'):
```js
  { cat: 'food', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-LU row 31' },
  { cat: 'restaurant', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-LU row 32' },
  { cat: 'books', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-LU row 33' },
  { cat: 'medicines', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-LU row 34' },
  { cat: 'transport', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-LU row 36' },
  { cat: 'accommodation', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-LU row 37' },
  { cat: 'culture', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-09', ref: 'CV-LU row 38' },
```

### G. `src/legal.js` → `lu`

All topic rows: `checked: '2026-12-09'`. Rows 20 to 29 (except 26) were "(Not yet checked)", so each cleared one is **CLEARED WITH EDIT** (filled). Article and paragraph numbers are stated only where a verbatim extract shows them.

| Row | Ledger | Key | Verdict | Paste-ready line |
|---|---|---|---|---|
| 18 | LU-1111 | `main` | **CLEARED** (S-q; title and note) | `main: { title: 'Loi modifiée du 12 février 1979 concernant la taxe sur la valeur ajoutée', cite: 'Loi TVA 1979', url: 'https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2026-01-01.pdf', type: O, note: 'Informational coordinated text of 1 January 2026; the administration says the only official coordinated text dates from 1979.', checked: '2026-12-09', checkType: 'S' },` LTVA26 (title at exact URL, five queries); PFI_LOI (exact). **Remove `'lu.main'` from `NO_RECORD`** (the array is then empty; keep the comment or drop the block). |
| 19 | LU-1112 | `content` | **CLEARED WITH EDIT** (S-q; article number dropped) | `content: { art: 'Invoice content: issue date and a sequential number, based on one or more series, that identifies the invoice uniquely, plus the other mentions listed by the AED (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html', checked: '2026-12-09', checkType: 'S' },` PFI_FACT, LTVA23, L2013 (exact phrase). "Art. 62(3)" appears only in summaries; one summary says the 2013 law moved a cross-reference from art. 62(3) to art. 63(8), so the number is left out. |
| 20 | LU-1113 | `deadline` | **CLEARED WITH EDIT** (S-q; 2026 cross-reference, wording from the 2018 text) | `deadline: { art: 'art. 63(5): by the 15th day of the month after the supply; for a down payment, no later than its receipt', url: 'https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2026-01-01.pdf', checked: '2026-12-09', checkType: 'S' },` LTVA26 (exact "délai visé à l'article 63, paragraphe 5"); LTVA18 (exact "au plus tard le quinzième jour du mois qui suit celui au cours duquel"). The down-payment limb is in summaries of both the 2018 and 2023 texts (S-p). |
| 21 | LU-1114 | `simplified` | **CLEARED WITH EDIT** (S-q) | `simplified: { art: 'Simplified invoice allowed where the total including VAT is not more than EUR 100; not for supplies involving another member state (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html', checked: '2026-12-09', checkType: 'S' },` Focus 3. |
| 22 | LU-1115 | `retention` | **CLEARED WITH EDIT** (S-q) | `retention: { art: 'Invoices kept for 10 years from their date of issue (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/lancement-activite-economique/obligations-assujetti.html', checked: '2026-12-09', checkType: 'S' },` Exact phrase returns LTVA23, L2013, PFI_OBL. |
| 23 | LU-1116 | `einvoice` | **CLEARED WITH EDIT** (O) | `einvoice: { art: 'Law of 16 May 2019 on e-invoicing in public procurement and concession contracts, as amended on 13 December 2021: B2G e-invoices (EN 16931) mandatory for all suppliers since 18 March 2023. No B2B mandate; bill 8815 (filed 30 July 2026) is not law.', url: 'https://legilux.public.lu/eli/etat/leg/loi/2019/05/16/a345/jo', checked: '2026-12-09', checkType: 'O' },` LU_EC (law title, 13 December 2021 amendments, 18 March 2023, EN 16931; it links both Legilux ELIs). The Legilux page itself is a JavaScript shell; the O evidence is the Commission page. Bill status: focus 4 (S-p). The researcher's Mémorial numbers and the RGD naming Peppol are left out (summary only). |
| 24 | LU-1117 | `reverse` | **CLEARED WITH EDIT** (S-p) | `reverse: { art: 'Invoice carries the words "Autoliquidation" when the customer is liable for the tax (article not confirmed in the current text)', url: 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html', checked: '2026-12-09', checkType: 'S' },` PFI_FACT (quoted), GU_FACT and L2013 summaries agree. |
| 25 | LU-1118 | `rates` | **CLEARED WITH EDIT** (O) | `rates: { art: 'art. 39(3): 17% standard; reduced rates 14%, 8% and 3%', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-09', checkType: 'O' },` TEDB (situation 2026/07/01; STANDARD comment "Art. 39(3) of VAT law"). The annexes for the reduced rates were not seen; left out. |
| 26 | LU-1119 | `oss` | **NOT YET CHECKED** | One summary places the schemes in chapter VIII, section 5 (sub-sections 1 to 3) and art. 56quinquies(3); no verbatim extract and no second source. |
| 27 | LU-1120 | `smallbiz` | **CLEARED WITH EDIT** (S-p) | `smallbiz: { art: 'art. 57bis: small-business exemption with a national turnover threshold of EUR 50,000 from 1 January 2025 (Union threshold EUR 100,000 for the cross-border scheme); invoices say "TVA non applicable – Article 57bis de la loi modifiée du 12 février 1979" (paragraph numbers not confirmed)', url: 'https://pfi.public.lu/fr/professionnel/tva/sme.html', checked: '2026-12-09', checkType: 'S' },` PFI_SME; FAQ; LTVA26 cross-reference. The 10% tolerance (€55,000) is in summaries only; left out. |
| 28 | LU-1121 | `reporting` | **CLEARED WITH EDIT** (no real-time O; periods S-p) | `reporting: { art: 'VAT returns through eCDF: monthly above EUR 620,000 turnover, quarterly from EUR 112,000 to EUR 620,000, annual only up to EUR 112,000, plus an annual return. No real-time or e-invoice reporting (articles not confirmed)', url: 'https://guichet.public.lu/fr/entreprises/fiscalite/notions-fiscales/principes-echeances/calendrier-fiscal.html', checked: '2026-12-09', checkType: 'S' },` GU_DECL; LU_EC: "There is no real-time digital reporting requirement for VAT in Luxembourg." |
| 29 | LU-1122 | `penalties` | **CLEARED WITH EDIT** (S-q; 2023 text) | `penalties: { art: 'Breaches of the invoicing rules (arts. 62 to 66bis) can be fined EUR 250 to EUR 10,000 per offence (2023 coordinated text; the penalty article and the 2026 text not confirmed)', url: 'https://pfi.public.lu/dam-assets/pdf/legislation/tva/loi/loi-tva-2023-01-01.pdf', checked: '2026-12-09', checkType: 'S' },` LTVA23 and LTVA18 (exact "62 à 66bis" + "amende fiscale de 250 à 10.000 euros par infraction"). Summaries disagree on the article (77 or 66bis); not stated. The researcher's €50–5,000 is the 2012 text and is out of date. |

Not ledger items (suggested, not counted): `lastAmendment` could read "Coordinated text of 1 January 2026, last amended by the law of 20 December 2024" (one PFI_LOI summary fragment, "en dernier lieu par la loi du 20 décembre 2024"; not cleared). `rules` could take the law of 16 May 2019 (ELI linked from LU_EC).

---

## H. `src/verified.js` (suggested batch)

```js
// Country verification LU (docs/country-verify/lu-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB); S = search extract (efacturation.public.lu, pfi.public.lu, guichet.public.lu,
// chd.lu, wdocs-pub.chd.lu and gouvernement.lu refuse the proxy; legilux.public.lu serves only a JavaScript shell).
const LU_EC = `${EC}467108893/eInvoicing+in+Luxembourg`;
const LU_EF = 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html';
const LU_CHD = 'https://www.chd.lu/fr/dossier/8815';
const LU_FACT = 'https://pfi.public.lu/fr/professionnel/tva/en-cours-activite-economique/que-doivent-contenir-factures.html';
const cvlu = (type, url, row) => recAt(type, url, `CV-LU row ${row}`, '2026-12-09');
const CV_LU = { LU: {
  'b2b.status': cvlu('O', LU_EC, 1),
  'b2b.details[0]': cvlu('S', LU_EF, '2 (dates O on the Commission page; bill 8815 and filing S-p)'),
  'b2b.channel': cvlu('S', LU_EF, '10 (as edited; S-p)'),
  'simplified': cvlu('S', LU_FACT, '11 (as edited; S-q)'),
  'b2g.details[0]': cvlu('O', LU_EC, 6), 'b2g.formats': cvlu('O', LU_EC, 7), 'b2g.channel': cvlu('O', LU_EC, '8 (as edited)'),
  'timeline[1]': cvlu('S', LU_CHD, '3 (S-p)'),
  'changes[0]': cvlu('S', LU_EF, '4 (as edited; S-p)'),
  'sources[0]': cvlu('S', LU_EF, '13 (as edited)'), 'sources[1]': cvlu('S', LU_CHD, '14 (as edited)'), 'sources[2]': cvlu('O', LU_EC, 15),
  'sources[3]': cvlu('S', 'https://www.chd.lu/en/node/3878', '16 (as edited)'),
  'sources[4]': cvlu('S', 'https://wdocs-pub.chd.lu/docs/Dossiers_parlementaires/8815/20260730_Depot.pdf', '17 (as edited)'),
} };
// add CV_LU to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR, CV_ES, CV_DE, CV_AT, CV_IT, CV_PT, CV_HU, CV_GR, CV_SK, CV_CZ, CV_IE, CV_RO, CV_LU]
```

- Apply each text edit together with its record. No record for `b2b.formats` (row 9, not yet checked) or `national[0]` (row 12, rejected). `RECORDS.LU['b2c.status']`, `['b2g.status']` (GV4-1 rows 30, 31) and `['timeline[0]']` (GV4-2) are kept.
- `ITEMS.LU` (`b2b.status`, `b2b.details[0]`, `timeline[1]`, `changes[0]`) can stay; CV_LU now carries records for all four.
- **STATUS_TYPE.LU: yes, set `LU: 'O'`** (row 1 cleared on LU_EC, opened), and `STATUS_CHECKED.LU = '2026-12-09'`.
- **PORTAL_CHECK.LU: yes, `LU: 'S'`** (row 30; title at the exact URL, page not opened). Not 'O'.
- Timeline node: section E. Legal rows and NO_RECORD: section G. Product records: section F.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| LU-440 | `standardRate` | Stands. TEDB: STANDARD 17.0, "Art. 39(3) of VAT law", `situationOn` 2026/07/01. |
| LU-445 | `b2c.status` | Stands. LU_EC: "There is no business-to-consumer (B2C) mandate." |
| LU-446 | `b2g.status` | Stands. LU_EC: "Since 18 March 2023, all Luxembourg or foreign economic operators must issue compliant eInvoices to Luxembourg public sector bodies in the context of public procurement contracts." |
| LU-451 | `timeline[0]` | Stands. As LU-446. |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 15 | LU-441, 442, 447, 448, 452, 457, 1111, 1193, 1351, 1352, 1353, 1354, 1356, 1357, 1358 |
| CLEARED WITH EDIT | 19 | LU-444, 449, 450, 453, 455, 456, 458, 459, 775, 1112, 1113, 1114, 1115, 1116, 1117, 1118, 1120, 1121, 1122 |
| REJECTED | 1 | LU-454 |
| NOT YET CHECKED | 3 | LU-443 (b2b.formats), 1119 (OSS articles), 1355 (air) |

15 + 19 + 1 + 3 = 38 in-scope ledger items (LU-440, 445, 446 and 451 are O and out of scope).

Evidence: of the 15 cleared, 11 are O (LU-441, 447, 448, 457 and the seven product cells) and 4 are S (LU-442, 452, 1111, 1193). Of the 19 edits, 4 are O (LU-449, 775, 1116, 1118) and 15 are S.

**LU verified: 34 cleared (15 O, 19 S), 19 cleared with edit, 1 rejected, 3 still not yet checked.**

Researcher findings I changed:
- LU-443: researcher NOT FOUND → NOT YET CHECKED (text kept, no record).
- LU-454: researcher NOT FOUND → REJECTED (no official LU source).
- LU-1112: researcher CONFIRMED "art. 62(3)" → the article number is dropped (summary-only; possible renumbering in 2013).
- LU-1122: researcher NOT FOUND → cleared with edit on the 2023 text (€250–10,000 per offence, exact phrase); the article is not stated.
- LU-1118: annex letters (A, B, C) and art. 40 dropped (summary only).
- LU-1120: the €55,000 tolerance dropped from the legal row (summary only).
- LU-1116: Mémorial numbers and the RGD of 13 December 2021 dropped (summary only); URL set to the Legilux ELI linked from the Commission page.
- LU-1111: researcher CONFIRMED but with the note unseen → note now verbatim (PFI_LOI); 'lu.main' can leave NO_RECORD.
- LU-458 / 459: researcher offered "replace or drop" → replaced with CHD_N and DEPOT (no `type`).
- LU-775: source changed from the unopened chd.lu dossier (`type: 'O'`) to the Commission page (O).

## Still open

1. **Luxembourg hosts** (efacturation.public.lu, pfi.public.lu, guichet.public.lu, chd.lu, wdocs-pub.chd.lu, gouvernement.lu: proxy 403; legilux.public.lu: JavaScript shell): upgrade every S row to O, starting with the 2026 coordinated loi TVA (article numbers for content, simplified invoice, retention, reverse charge, penalties and OSS) and the bill text (DEPOT) for the B2B format (LU-443).
2. **Bill 8815:** re-check the chd.lu dossier before each release (last update seen 12 October 2026; no Council of State opinion or vote found).
3. **OSS articles (LU-1119)** and **air transport (LU-1355):** not found.
4. **lastAmendment:** "law of 20 December 2024" seen in one summary only.
5. **CHD_N wording:** the Chamber's news says "grandes" / "petites" for the two issue dates; the Commission page and eFacturation say large and medium / all others. Do not cite CHD_N for the 1 July 2028 scope.
