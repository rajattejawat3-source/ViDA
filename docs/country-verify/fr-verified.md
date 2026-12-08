# FR France: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for FR. I shared no notes with the researcher.
Input:
- `docs/country-verify/fr-research.md` (54 ledger items, written 30 November 2026).
- The 54 FR items in `docs/verification-ledger.json` (O 4, S 17, L 33). The four O items were re-checked too.
- The current text in `src/others.js` (FR profile; there is no `src/fr.js`), `src/legal.js` (`fr`), `src/checklists.js` (fr-1 to fr-5), `src/timeline.js` (`fr-2026`), `src/oss.js` (PORTALS.FR), `src/products.js` (FR cells) and `src/verified.js`.

All checks were made on **8 December 2026**.

**Method.**
- I opened every source below myself with curl's default user-agent and did not reuse the researcher's quotes. PDFs were converted with `pdftotext`.
- Type **O** = a page I opened myself. **S** = search extract only. An S item clears only on a verbatim extract (S-q) or on two independent official extracts that agree (S-p, medium).
- For TEDB I sent my own POST (request shape from the gv4 round, `dateTo` 2026/12/08; HTTP 200, about 5 MB). Every FR row has `situationOn` 2026/07/01.
- For the décret link in [REF] I paired the PDF's link rectangles with the text positions myself.
- No bot check, 403 or challenge was worked around. No personal data was sent. I did not edit any code, data or tests, and I ran no state-changing git.

**Current src text vs the research.** The src text has not changed for FR since the research, except `src/products.js`: the eight FR cells now carry the PR-A wording and PR-A records (O, 8 December 2026). I checked those cells against my own TEDB reply (section E).

**One finding affects all legal rows.** [MICRO] (O, "modifié le 18/11/2026"): "Suite à la recodification des dispositions relatives à la TVA au sein du CIBS prévue par l'ordonnance n° 2025-1247 du 17 décembre 2025 et à l'ordonnance n°2026-671 du 27 juillet 2026, cette page mentionne à la fois l'article du Code général des impôts applicable ainsi que le nouvel article prévu au sein du code des impositions des biens et des services dont l'entrée en vigueur est prévue le 1er janvier 2027." [Because VAT is being recodified into the CIBS, the page gives both the CGI article and the new CIBS article; the CIBS is planned to enter into force on 1 January 2027.] Every CGI article cleared below is correct today but is due to be renumbered on 1 January 2027. Only art. 293 B → art. L. 233-3 CIBS was seen on an O page.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| DEC | https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique | 200. "Publié le 16/10/2024, modifié le 26/05/2026" |
| APP | https://www.impots.gouv.fr/japprofondis-mes-connaissances-sur-la-reforme | 200. "Publié le 20/10/2025, modifié le 05/11/2026" |
| FAQD | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/faq---fe_je-decouvre-la-facturation-electronique.pdf | 200 (PDF). "Version du 01/09/2026" |
| FAQA | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/faq---fe_japprofondis-la-facturation-electronique.pdf | 200 (PDF). "Version du 01/09/2026" |
| DATA | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/japprof_donnees-de-facture-a-transmettre-a-ladministration-correspondance-flux_vf.pdf | 200 (PDF). "MAJ août 2026". Table of invoice data under art. 41 septies D, annexe IV CGI, with BT codes |
| GUIDE | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf | 200 (PDF). "Facturation électronique : guide pratique de démarrage au 1er septembre 2026"; PDF created 9 July 2026 |
| FICHE | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/fiches_reforme/fiche-1_f.pdf | 200 (PDF). DGFiP fact sheet |
| CHORUS | https://www.impots.gouv.fr/actualite/chorus-pro-restera-la-plateforme-de-reference-pour-la-facturation-electronique-du-secteur | 200. "Publié le 18/07/2025, modifié le 09/09/2025" |
| PA | https://www.impots.gouv.fr/facturation-electronique-et-plateformes-agreees | 200 |
| REF | https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/facturation-electronique_documentation-juridique.pdf | 200 (PDF, created 31 July 2026). "Réforme de la facturation électronique / Documents de référence" |
| MICRO | https://www.impots.gouv.fr/professionnel/questions/en-tant-que-micro-entrepreneur-puis-je-etre-redevable-de-la-tva | 200. "Publié le 15/04/2019, modifié le 18/11/2026" |
| OSS | https://www.impots.gouv.fr/professionnel/je-minscris-au-service-du-guichet-unique-de-tva | 200. "Publié le 22/04/2021, modifié le 22/03/2024" |
| EC-FR | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108885/eInvoicing+in+France | 200. Footer "UNVERIFIED Last updated: Oct 19, 2026". Used only where a DGFiP page agrees, or for B2G history |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (`dateTo` 2026/12/08); page https://ec.europa.eu/taxation_customs/tedb/#/vat-search | 200 |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.legifrance.gouv.fr | HTTP 403 "Just a moment… Enable JavaScript and cookies to continue" (bot challenge) on LEGIARTI000050811276 and JORFTEXT000054499487 |
| www.economie.gouv.fr | HTTP 403, same challenge (fr-2026 source; Chorus Pro supplier page) |
| bofip.impots.gouv.fr | proxy: no connection (000) |
| portail.chorus-pro.gouv.fr, communaute.chorus-pro.gouv.fr, entreprendre.service-public.gouv.fr | proxy: no connection (000) |

Search extracts were taken (official domains only) for: annexe II art. 242 nonies A (€150 relief), LPF art. L 102 B, CGI art. 283, arts. 298 sexdecies F/G/H, art. 293 B ter, and Chorus Pro service code and commitment number.

## Focus checks (answers first)

1. **Statuses and dates: CLEARED (O).** DEC: "Toutes les entreprises, quelle que soit leur taille, sont concernées par la réforme dès le 1er septembre 2026, car elles doivent toutes être en capacité de recevoir des factures électroniques à compter de cette date … les grandes entreprises et les entreprises de taille intermédiaire devront émettre l'intégralité de leurs factures au format électronique à cette date. Toutefois, les petites et micro-entreprises (cela concerne les auto-entrepreneurs) auront jusqu'au 1er septembre 2027 pour émettre électroniquement leurs factures. La transmission de données à l'administration (e-reporting) suit le même calendrier." [All businesses must be able to receive from 1 September 2026; large and mid-sized businesses must issue all invoices electronically from then; small and micro businesses have until 1 September 2027; e-reporting follows the same timetable.] FAQD Q5.1 says the same and names "Les petites, moyennes et micro-entreprises" for 2027, "au plus tard" [at the latest].
2. **€150 relief (FR-189, FR-862): CLEARED WITH EDIT, S-p.** Légifrance extract of annexe II art. 242 nonies A (as amended by décret 2024-1195): invoices of €150 or less excluding VAT, and invoices of franchise businesses, "peuvent ne pas comporter les mentions énoncées aux 2° et 12° du I du présent article" [may leave out the mentions in points 2° and 12° of I]. The BOFiP extract (BOI-TVA-DECLA-30-20-20-20) agrees and names 2° (VAT identification number) and 12° (exemption reference). This is a relief from two mentions, not a general simplified invoice. The current "simplified invoice allowed up to €150" overstates it.
3. **Retention (FR-863): REJECTED.** BOFiP extracts give six years under LPF art. L 102 B, first paragraph. But a Légifrance search result lists a **later version of art. L 102 B (LEGIARTI000054566874, dated 2029-01-01)**, and its extract speaks of a **ten-year** period, citing a law of 25 June 2026 and an ordonnance of December 2025. I could open neither page, so I cannot say which period applies to which documents, or from when. "Six years" must not be published as checked. `fr.retention` stays "(Not yet checked)". Lead for the next round.
4. **Reverse charge (FR-865): REJECTED.** The extract I got for CGI art. 283, 2 and BOFiP BOI-TVA-DECLA-10-10-20 is an English paraphrase, not a verbatim extract, and the BOFiP versions cite different sub-paragraphs for the invoice mention. That does not meet S-q or S-p. Stays "(Not yet checked)".
5. **Art. 293 B ter (FR-868): not cleared.** One BOFiP extract (BOI-TVA-DECLA-40-15, "Franchise en base européenne") ties 293 B ter to the EU cross-border franchise (prior notification, quarterly reporting). It is a single paraphrased extract. Art. 293 B is cleared (O), and 293 B ter is marked not yet checked.
6. **OSS articles (FR-867): H only.** OSS (O): "… conformément à l'article 298 sexdecies H du code général des impôts." Arts. 298 sexdecies F and G appear only in paraphrased extracts, so they are left out.
7. **Public portal (Pro facts).** No DGFiP page I opened uses "portail public de facturation". The State tools are named in GUIDE Q26 as "l'annuaire, le concentrateur ou le système d'échange". EC-FR's "Highlights" says the build of the public portal was abandoned on 15 October 2024 (section F).

---

## Results by target file and object

`checked = '2026-12-08'`. Record shape for `src/verified.js`: `recAt(type, url, ref, checked)`.

### A. `src/others.js` → `FR` profile

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 1 | FR-175 | `b2b.status` (+ headline) | **CLEARED** (S→O) | DEC (focus 1); FAQD Q5.1: "Depuis le 1er septembre 2026, toutes les entreprises, quelles que soient leur taille et leur forme juridique, ont l'obligation de recevoir des factures sous format électronique, par l'intermédiaire d'une plateforme agréée". | O, DEC, CV-FR row 1 |
| 2 | FR-182 | `b2c.status` | **CLEARED** (O) | EC-FR: "There are no current business-to-consumer (B2C) eInvoicing mandates." DEC: e-reporting "concerne les opérations de ventes et/ou de prestations de service avec des personnes non assujetties par exemple des particuliers" and "suit le même calendrier". | O, DEC, CV-FR row 2 |
| 3 | FR-185 | `b2g.status` | **CLEARED** (O) | EC-FR: "Since 2020, Contractors and subcontractors authorised for direct payment under contracts concluded by the State, local authorities, and public institutions shall submit their invoices electronically, as mandated by Order No. 2014-697 of 26 June 2014". FAQD Q11.1 adds that public bodies have had to receive e-invoices through Chorus Pro since 1 January 2017. | O, EC-FR, CV-FR row 3 |
| 4 | FR-190 | `timeline[0]` | **CLEARED** (O) | As row 3; EC-FR: "B2G eInvoices are transmitted via Chorus Pro." | O, EC-FR, CV-FR row 4 |
| 5 | FR-191 | `timeline[1]` | **CLEARED** (S→O) | DEC (focus 1). | O, DEC, CV-FR row 5 |
| 6 | FR-192 | `timeline[2]` | **CLEARED** (S→O) | DEC (focus 1); FAQA Q3.2: "Les microentreprises, petites et moyennes entreprises auront cette obligation à compter du 1er septembre 2027." | O, DEC, CV-FR row 6 |
| 8 | FR-174 | `standardRate` | **CLEARED** (O) | TEDB STANDARD 20.0, situationOn 2026/07/01. | (RATE_RECORD stays) |
| 9 | FR-189 | `simplified` | **CLEARED WITH EDIT** (S-p) | `simplified: 'Invoices of €150 or less excluding VAT may leave out the VAT identification number and the exemption reference (annexe II CGI, art. 242 nonies A). Franchise businesses have the same relief. There is no general simplified invoice.'` (focus 2) | S, https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050811276, CV-FR row 9 (S-p: Légifrance + BOFiP extracts) |
| 26 | FR-176 | `b2b.details[0]` | **CLEARED** (S→O) | FAQD Q5.1: "Les grandes entreprises (GE) et les entreprises de taille intermédiaire (ETI) doivent également émettre toutes leurs factures sous format électronique." | O, FAQD, CV-FR row 26 |
| 27 | FR-177 | `b2b.details[1]` | **CLEARED** (S→O) | FAQD Q5.1: "… d'émettre leurs factures au format électronique au plus tard le 1er septembre 2027." Optional: "at the latest from"; GUIDE: "possibilité d'entrée volontaire anticipée" [voluntary early entry is possible]. | O, FAQD, CV-FR row 27 |
| 28 | FR-178 | `b2b.details[2]` | **CLEARED** (L→O) | DEC: "Les factures entre entreprises françaises devront être transmises obligatoirement sous un format électronique par l'intermédiaire d'un tiers, appelé plateforme agréée." | O, DEC, CV-FR row 28 |
| 29 | FR-179 | `b2b.details[3]` | **CLEARED** (L→O) | APP: "… enrichies de quatre nouvelles mentions obligatoires … : le numéro SIREN du client ; la mention de la catégorie de l'opération … ; la mention relative à l'option de paiement de la TVA sur les débits le cas échéant ; l'adresse complète de livraison du bien, uniquement si elle est différente de l'adresse de facturation du client." FAQD Q3.4 is the same. | O, APP, CV-FR row 29 |
| 30 | FR-180 | `b2b.formats` | **CLEARED** (L→O) | FICHE: "Les plateformes agréées sont dans l'obligation (réglementaire) de transmettre les factures électroniques selon l'un de ces 3 formats. Deux de ces formats, le format Cross Industry Invoice (CII) et le format Universal Business Language (UBL), sont structurés … Le troisième, Factur-X, est un format mixte". | O, FICHE, CV-FR row 30 |
| 31 | FR-181 | `b2b.channel` | **CLEARED** (L→O) | PA: "Une plateforme agréée est une plateforme immatriculée par l'administration fiscale." | O, PA, CV-FR row 31 |
| 32 | FR-183 | `b2c.details[0]` | **CLEARED WITH EDIT** | `'Daily totals of B2C sales (amount excluding VAT and the VAT, by rate) are sent to the tax authority through an approved platform, at a frequency set by the business’s VAT regime. Payment data are also sent where VAT is due on receipt, for example for services when the business has not opted to pay VAT on debits.'` APP: "Les données à transmettre correspondent aux données cumulées par jour, permettant à l'administration de déterminer les bases HT de l'entreprise réparties par taux de TVA et le montant de TVA correspondant"; "elle transmettra un fichier de données à sa plateforme"; "ni au fil de l'eau, ni quotidiennement mais selon une fréquence déterminée en fonction du régime d'imposition à la TVA"; payment data cover "les opérations dont la TVA est exigible à l'encaissement (par exemple, les prestations de services) quand l'entreprise n'a pas opté pour le paiement de la TVA sur les débits". | O, APP, CV-FR row 32 |
| 33 | FR-184 | `b2c.channel` | **CLEARED** (L→O) | PA: the platform handles "Transmission de données de transactions qui ne font pas l'objet d'une facture électronique à l'administration". | O, PA, CV-FR row 33 |
| 34 | FR-186 | `b2g.details[0]` | **CLEARED WITH EDIT** (S-p) | `'The public body’s SIRET must be quoted. Invoices to the State must also carry the service code and the commitment number; other public bodies may require either, both or neither.'` Extracts of Chorus Pro documentation (AIFE; specifications V4.10 and the guide to the directory of public bodies): State services share one SIRET and are told apart by service code; for the State the service code and the legal commitment number are always required; other public bodies "peuvent exiger le code service et/ou le numéro d'engagement, ou aucun des deux". This agrees with the researcher's economie.gouv.fr extract, which comes from another host. The documents date from 2016 to 2022. | S, https://communaute.chorus-pro.gouv.fr/documentation/guide-de-lecture-de-lannuaire-des-entites-publiques/, CV-FR row 34 (S-p) |
| 35 | FR-187 | `b2g.formats` | **CLEARED** (L→O) | EC-FR: "Chorus Pro supports multiple eInvoicing formats: UBL 2.1, UN/CEFACT CII, and Factur-X"; CHORUS: "(Factur-X, UBL, CII)". | O, CHORUS, CV-FR row 35 |
| 36 | FR-188 | `b2g.channel` | **CLEARED** (L→O) | FAQD Q11.2: "… par l'intermédiaire de Chorus Pro, la plateforme unique des entités publiques." | O, FAQD, CV-FR row 36 |
| 37 | FR-193 | `national[0]` | **CLEARED WITH EDIT** (basis only) | `basis: 'Art. 242 nonies A, annex II CGI (customer SIREN); art. 41 septies D, annex IV CGI (data list)'`. bt, value and note unchanged. DATA: "SIREN de l'entreprise fournisseur … BT-30 VENDEUR - Numéro de SIREN"; "SIREN du client … BT-47 ACHETEUR – Numéro de SIREN", under the heading "données de facture listées à l'article 41 septies D de l'annexe IV au CGI". GUIDE Q10: "L'annuaire a pour objet de permettre l'adressage des factures électroniques vers la plateforme de réception du destinataire." FAQD Q3.4 makes only the customer SIREN a new art. 242 nonies A mention. | O, DATA, CV-FR row 37 |
| 38 | FR-194 | `national[1]` | **CLEARED WITH EDIT** | `bt: 'BT-23 (business process type: codes B, S or M)'`. Basis and note unchanged. DATA: "Mention de la catégorie de l'opération : livraison de biens (LB) / prestations de services (PS) / constituée des deux catégories (LBPS) … BT-23 CONTROLE DU PROCESSUS METIER - Type de processus métier - Cadre de facturation (liste de codes avec racine B/S/M)". BT-22 is wrong. | O, DATA, CV-FR row 38 |
| 39 | FR-195 | `sources[0]` | **CLEARED** (S→O) | Opened, 200 (DEC). | O, DEC, CV-FR row 39 |
| 40 | FR-196 | `sources[1]` | **CLEARED** (S→O) | Opened, 200 (REF). | O, REF, CV-FR row 40 |
| 41 | FR-197 | `sources[2]` | **CLEARED** (identity via REF; the Légifrance page itself answers 403) | REF lists "Décret n° 2026-677 du 27 juillet 2026 relatif à la généralisation de la facturation électronique". That line's link rectangle (y 594.7–611.6) carries `https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054499487`, the same URL as in src. The next line, "Arrêté du 27 juillet 2026", links to JORFTEXT000054499535. | O, REF, CV-FR row 41 (identity and URL via DGFiP list) |
| 42 | FR-198 | `sources[3]` | **CLEARED** (S→O) | Opened, 200. Note that the page carries the label "UNVERIFIED". | O, EC-FR, CV-FR row 42 |
| 43 | FR-199 | `sources[4]` | **REJECTED** | VATupdate is a vendor page. Replace it with GUIDE (see below). | – |
| 44 | FR-200 | `sources[5]` | **REJECTED** | Avalara is a vendor page. Replace it with FAQD (see below). | – |

Paste-ready FR profile keys:

```js
FR: std({
  vatIdExample: 'FR12345678901', suffix: 'SAS', lastReviewed: '2026-12-08',
  simplified: 'Invoices of €150 or less excluding VAT may leave out the VAT identification number and the exemption reference (annexe II CGI, art. 242 nonies A). Franchise businesses have the same relief. There is no general simplified invoice.',
  // b2b unchanged
  b2c: { status: 'phased', headline: 'No e-invoice goes to the consumer, but B2C sales fall under e-reporting on the same timetable.', details: ['Daily totals of B2C sales (amount excluding VAT and the VAT, by rate) are sent to the tax authority through an approved platform, at a frequency set by the business’s VAT regime. Payment data are also sent where VAT is due on receipt, for example for services when the business has not opted to pay VAT on debits.'], formats: [], channel: 'E-reporting through a Plateforme Agréée' },
  b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory for all suppliers since 2020.', details: ['The public body’s SIRET must be quoted. Invoices to the State must also carry the service code and the commitment number; other public bodies may require either, both or neither.'], formats: ['Factur-X', 'UBL', 'CII'], channel: 'Chorus Pro' },
  national: [
    { label: 'Supplier and customer SIREN', value: 'SIREN 123 456 789 / 987 654 321', bt: 'BT-30 / BT-47', basis: 'Art. 242 nonies A, annex II CGI (customer SIREN); art. 41 septies D, annex IV CGI (data list)', note: 'Used to route the invoice through the national directory.', only: ['b2b', 'b2g'] },
    { label: 'Nature of the transaction', value: 'Supply of goods', bt: 'BT-23 (business process type: codes B, S or M)', basis: 'Art. 242 nonies A, annex II CGI', note: 'Goods, services, or both.', only: ['b2b'] },
  ],
  // timeline unchanged
  sources: [
    // sources[0] to [3] unchanged
    { title: 'Facturation électronique: guide pratique de démarrage au 1er septembre 2026 (DGFiP)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf', type: 'O' },
    { title: 'Foire aux questions: je découvre la facturation électronique (DGFiP)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/faq---fe_je-decouvre-la-facturation-electronique.pdf', type: 'O' },
  ],
}),
```

The two new sources[4] and [5] replace the vendor entries. Their records go in the batch under the new indices (rows 43 and 44 are rejected; the replacements rest on GUIDE and FAQD, O).

### B. `src/legal.js` → `fr`

Put `checked: '2026-12-08'` and the `url` and `checkType` below on each row. Refs "CV-FR row 10" to "CV-FR row 20" and "CV-FR row 45".

| Row | Ledger | Key | Verdict | Paste-ready row |
|---|---|---|---|---|
| 45 | FR-859 | `fr.main` | **CLEARED WITH EDIT** (note) | `main: { title: 'Code général des impôts (VAT provisions)', cite: 'CGI', url: null, type: O, note: 'VAT provisions move to the Code des impositions sur les biens et services (CIBS) under ordonnances 2025-1247 and 2026-671; planned entry into force 1 January 2027.', checked: '2026-12-08', checkType: 'O' }`. The CGI identity and the recodification rest on MICRO (O). The url stays null: no Légifrance page could be opened. |
| 10 | FR-860 | `content` | **CLEARED WITH EDIT** (url, date, type) | `content: { art: 'Annexe II, art. 242 nonies A (four new mentions from 1 September 2026 under décret 2022-1299: customer SIREN, category of the transaction, VAT-on-debits option, delivery address if different)', url: '<FAQD>', checked: '2026-12-08', checkType: 'O' }`. FAQD Q3.4: "Le décret n° 2022-1299 du 7 octobre 2022 … modifie l'article 242 nonies A de l'annexe II au Code général des impôts pour rendre obligatoires ces nouvelles mentions à compter du 1er septembre 2026." The Légifrance URL is not opened (403), so FAQD is the url. |
| 11 | FR-861 | `deadline` | **CLEARED WITH EDIT** (fill) | `deadline: { art: 'art. 289, I-3, first paragraph, CGI (invoice issued as soon as the supply of goods or services is made)', url: '<FAQD>', checked: '2026-12-08', checkType: 'O' }`. FAQD Q3.5: "les factures doivent, en principe, être émises dès la réalisation de la livraison de biens ou de la prestation de services (article 289-I.3 alinéa 1 du CGI)." |
| 12 | FR-862 | `simplified` | **CLEARED WITH EDIT** (fill, S-p) | `simplified: { art: 'Annexe II, art. 242 nonies A (invoices of €150 or less excluding VAT, and invoices of franchise businesses, may omit the mentions in points 2° and 12° of I: VAT number and exemption reference)', url: 'https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050811276', checked: '2026-12-08', checkType: 'S' }` (focus 2). |
| 13 | FR-863 | `retention` | **REJECTED** | Keep "(Not yet checked)". Six years (BOFiP extracts) conflicts with a Légifrance extract of a later version of LPF art. L 102 B that speaks of ten years (focus 3). |
| 14 | FR-864 | `einvoice` | **CLEARED WITH EDIT** (fill) | `einvoice: { art: 'art. 289 bis CGI (e-invoices are issued, transmitted and received through an approved platform)', url: '<GUIDE>', checked: '2026-12-08', checkType: 'O' }`. GUIDE: "L'article 289 bis du Code général des impôts (CGI) prévoit que l'émission, la transmission et la réception des factures électroniques s'effectuent en recourant à une plateforme agréée." |
| 15 | FR-865 | `reverse` | **REJECTED** | Keep "(Not yet checked)" (focus 4). |
| 16 | FR-866 | `rates` | **CLEARED WITH EDIT** (fill) | `rates: { art: 'standard rate 20%; art. 278-0 bis (5.5%); art. 279 (10%); arts. 281 octies and 298 septies (2.1%)', url: 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search', checked: '2026-12-08', checkType: 'O' }`. TEDB: STANDARD 20.0 (its comment links BOFiP and gives no article number, so "art. 278" is left out); REDUCED 5.5 "Article 278-0 bis A 3° of the general tax code" (books) and "278-0 bis F, G, L and O" (shows); 10.0 "Article 279 m" (restaurants), "279 b quater" (passenger transport), "279 a" (hotels); 2.1 "article 281 octies" (reimbursed medicines) and "Article 298 septies" (newspapers). |
| 17 | FR-867 | `oss` | **CLEARED WITH EDIT** (fill, H only) | `oss: { art: 'art. 298 sexdecies H CGI (import scheme, IOSS; no intermediary needed where the business is established in a country with an EU mutual assistance agreement); arts. 298 sexdecies F and G not yet checked', url: 'https://www.impots.gouv.fr/professionnel/je-minscris-au-service-du-guichet-unique-de-tva', checked: '2026-12-08', checkType: 'O' }`. OSS: "L'obligation de désignation d'un intermédiaire n'est pas applicable si l'assujetti est établi dans un pays qui a conclu un accord d'assistance mutuelle avec l'Union européenne conformément à l'article 298 sexdecies H du code général des impôts." |
| 18 | FR-868 | `smallbiz` | **CLEARED WITH EDIT** | `smallbiz: { art: 'art. 293 B CGI (from 1 January 2027, planned: art. L. 233-3 CIBS); limits €85,000 (goods, on-site meals, accommodation) and €37,500 (other services), with upper limits of €93,500 and €41,250; art. 293 B ter not yet checked', url: 'https://www.impots.gouv.fr/professionnel/questions/en-tant-que-micro-entrepreneur-puis-je-etre-redevable-de-la-tva', checked: '2026-12-08', checkType: 'O' }`. MICRO: "TVA non applicable, art. 293 B du Code général des impôts (CGI)" ou "TVA non applicable, article L.233-3 du Code des impositions des biens et des services (CIBS)"; "85 000 € (sans dépasser le seuil majoré de 93 500 €) … 37 500 € (sans dépasser le seuil majoré de 41 250 €)". 293 B ter: focus 5. |
| 19 | FR-869 | `reporting` | **CLEARED WITH EDIT** (fill) | `reporting: { art: 'arts. 290 and 290 A CGI (e-reporting of transaction and payment data, same timetable as e-invoicing; non-established businesses under art. 290, II)', url: '<GUIDE>', checked: '2026-12-08', checkType: 'O' }`. GUIDE: "Le non-respect des obligations de transmission de données prévues aux articles 290 et 290 A …"; FAQA Q3.1: "… l'obligation de transmission des données de transaction (e-reporting), prévue au II de l'article 290 du CGI". |
| 20 | FR-870 | `penalties` | **CLEARED WITH EDIT** (fill) | `penalties: { art: 'art. 1737 CGI (€50 per invoice not issued electronically, capped at €15,000 a calendar year; first offence not fined); art. 1737, IV bis (no receiving platform: €500 three months after formal notice, then €1,000 for each further three months); art. 1788 D (e-reporting). Start-up difficulties that are real, documented and corrected are not fined automatically', url: '<GUIDE>', checked: '2026-12-08', checkType: 'O' }`. GUIDE Q29 (articles; "ne seront pas appliquées de manière immédiate, automatique et aveugle"); FAQA Q2.4: "Une amende forfaitaire de 50 € par facture, plafonnée à 15 000 € par année civile, est prévue. La première infraction commise ne sera pas sanctionnée."; Q2.5: "Une amende de 500 € est prévue, trois mois après envoi d'une mise en demeure … porté à 1 000 € après chaque période de trois mois après mise en demeure infructueuse." |

`<FAQD>` and `<GUIDE>` are the full URLs in the tag table. `lastAmendment` and `rules[0]` (décret 2024-1195) are not ledger items and were not re-checked.

### C. `src/checklists.js`, `src/timeline.js`, `src/oss.js`

The source label "Ministry of Economy and Finance" points to economie.gouv.fr, which serves a bot challenge. The same facts are on the DGFiP pages, which I opened.

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 7 | FR-769 | `fr-2026` | **CLEARED WITH EDIT** (source only) | Text unchanged (DEC, focus 1). `source: { label: 'impots.gouv.fr: Je découvre la facturation électronique', url: 'https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique', type: 'O', conf: 'high' }`, `checked: '2026-12-08'`. economie.gouv.fr: 403 challenge. | O, DEC, CV-FR row 7 |
| 21 | FR-201 | `fr-1` | **CLEARED WITH EDIT** (source only) | `source: 'DGFiP (impots.gouv.fr), FAQ Q5.1'`, `check: { type: 'O', url: '<FAQD>', checked: '2026-12-08', ref: 'CV-FR row 21' }`. FAQD Q5.1 (row 1). | O, FAQD |
| 22 | FR-202 | `fr-2` | **CLEARED** (S→O) | APP: "Au 1er septembre 2026, toutes les entreprises quelle que soit leur taille devront être en capacité de recevoir une facture électronique et donc d'avoir choisi une plateforme agréée pour le faire." Source "Art. 289 bis CGI" confirmed by GUIDE (row 14). `check: { type: 'O', url: '<APP>', checked: '2026-12-08', ref: 'CV-FR row 22' }`. | O, APP |
| 23 | FR-203 | `fr-3` | **CLEARED WITH EDIT** (source only) | `source: 'DGFiP (impots.gouv.fr): Je découvre la facturation électronique'`, `check: { type: 'O', url: '<DEC>', checked: '2026-12-08', ref: 'CV-FR row 23' }`. | O, DEC |
| 24 | FR-204 | `fr-4` | **CLEARED WITH EDIT** (source only) | Same source and url as row 23, ref 'CV-FR row 24'. | O, DEC |
| 25 | FR-205 | `fr-5` | **CLEARED WITH EDIT** (source and record) | `source: 'Annexe II CGI, art. 242 nonies A (as amended by décret 2022-1299), mandatory from 1 September 2026; DGFiP FAQ Q3.4'`, `check: { type: 'O', url: '<FAQD>', checked: '2026-12-08', ref: 'CV-FR row 25' }`. Optional text: "… the VAT-on-debits option and, where it differs from the billing address, the delivery address …" (FAQD Q3.4). DATA shows that the delivery address is transmitted to the administration only from 1/09/2027 ("1/09/2027 Adresse de livraison des biens, si différente de l'adresse du client … BT-75 à BT-80"), but it is an invoice mention from 2026. | O, FAQD |
| 46 | FR-1185 | `PORTALS.FR` | **CLEARED** (L→O) | OSS: 200; "Je m'inscris au service du guichet unique de TVA"; "L'inscription à l'OSS-IOSS via votre espace professionnel : une option qui facilite vos obligations déclaratives et de paiement." | O, OSS, CV-FR row 46 |

### D. `src/verified.js` (suggested batch)

```js
// Country verification FR (docs/country-verify/fr-verified.md), checked 8 December 2026. Type O except simplified and
// b2g.details[0] (S-p). Rejected: sources[4] and [5] (vendors, replaced), legal retention and reverse.
const FR_IMP = 'https://www.impots.gouv.fr';
const FR_FE = `${FR_IMP}/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique`;
const FR_DEC = `${FR_IMP}/professionnel/je-decouvre-la-facturation-electronique`;
const FR_APP = `${FR_IMP}/japprofondis-mes-connaissances-sur-la-reforme`;
const FR_FAQD = `${FR_FE}/faq---fe_je-decouvre-la-facturation-electronique.pdf`;
const FR_GUIDE = `${FR_FE}/guide_pratique_facturation_electronique.pdf`;
const FR_DATA = `${FR_FE}/japprof_donnees-de-facture-a-transmettre-a-ladministration-correspondance-flux_vf.pdf`;
const FR_REF = `${FR_FE}/facturation-electronique_documentation-juridique.pdf`;
const FR_PA = `${FR_IMP}/facturation-electronique-et-plateformes-agreees`;
const FR_EC = `${EC}467108885/eInvoicing+in+France`;
const cvfr = (url, row, type = 'O') => recAt(type, url, `CV-FR row ${row}`, '2026-12-08');
const CV_FR = { FR: {
  'b2b.status': cvfr(FR_DEC, 1), 'b2c.status': cvfr(FR_DEC, 2), 'b2g.status': cvfr(FR_EC, 3),
  'timeline[0]': cvfr(FR_EC, 4), 'timeline[1]': cvfr(FR_DEC, 5), 'timeline[2]': cvfr(FR_DEC, 6),
  simplified: cvfr('https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000050811276', '9 (as edited; S-p)', 'S'),
  'b2b.details[0]': cvfr(FR_FAQD, 26), 'b2b.details[1]': cvfr(FR_FAQD, 27), 'b2b.details[2]': cvfr(FR_DEC, 28),
  'b2b.details[3]': cvfr(FR_APP, 29), 'b2b.formats': cvfr(`${FR_FE}/fiches_reforme/fiche-1_f.pdf`, 30), 'b2b.channel': cvfr(FR_PA, 31),
  'b2c.details[0]': cvfr(FR_APP, '32 (as edited)'), 'b2c.channel': cvfr(FR_PA, 33),
  'b2g.details[0]': cvfr('https://communaute.chorus-pro.gouv.fr/documentation/guide-de-lecture-de-lannuaire-des-entites-publiques/', '34 (as edited; S-p)', 'S'),
  'b2g.formats': cvfr(`${FR_IMP}/actualite/chorus-pro-restera-la-plateforme-de-reference-pour-la-facturation-electronique-du-secteur`, 35),
  'b2g.channel': cvfr(FR_FAQD, 36),
  'national[0]': cvfr(FR_DATA, '37 (as edited)'), 'national[1]': cvfr(FR_DATA, '38 (as edited)'),
  'sources[0]': cvfr(FR_DEC, 39), 'sources[1]': cvfr(FR_REF, 40), 'sources[2]': cvfr(FR_REF, '41 (identity and URL via DGFiP list; Légifrance 403)'),
  'sources[3]': cvfr(FR_EC, 42), 'sources[4]': cvfr(FR_GUIDE, '43 (replacement)'), 'sources[5]': cvfr(FR_FAQD, '44 (replacement)'),
} };
// add CV_FR to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_FR]
```

- Apply each text edit together with its record (rows 9, 32, 34, 37, 38, 43, 44).
- Add `STATUS_TYPE.FR = 'O'` and set `STATUS_CHECKED.FR = '2026-12-08'` (rows 1 to 3).
- `ITEMS.FR` can stay. The CV records take precedence for the same keys.
- Legal rows 10 to 20 and 45 carry `checked` in `src/legal.js` itself (section B). Rows 13 and 15 get no record.
- Checklist rows 21 to 25 carry their `check` in `src/checklists.js` (section C). The timeline node row 7 carries its source and `checked` in `src/timeline.js`.
- `PORTALS.FR` (row 46): O, OSS, CV-FR row 46, if the ledger needs a CV ref.

### E. `src/products.js` → `CELLS[category].FR` and the standard rate

The eight cells already carry PR-A records (O, 8 December 2026). I checked each current cell against my own TEDB reply (dateTo 2026/12/08), and each one holds. The ledger state L is stale.

| Row | Ledger | Cell | Verdict | TEDB (category → comment) |
|---|---|---|---|---|
| 47 | FR-1287 | `food.FR` | **CLEARED** | REDUCED 5.5 Foodstuffs → "Confectionery products, certain composite products containing chocolate or cocoa, margarines and vegetable fats, caviar are taxed at the normal rate (article 278-0 bis A. 1° of the general tax code)." |
| 48 | FR-1288 | `restaurant.FR` | **CLEARED** | REDUCED 10.0 Restaurant and catering → "Article 279 m of the general tax code (alcoholic beverages excluded)" |
| 49 | FR-1289 | `books.FR` | **CLEARED** | REDUCED 5.5 books → "Article 278-0 bis A 3°"; 2.1 Newspapers → "Article 298 septies"; 2.1 Periodicals → "Publications of general interest with a direct connection to current affairs" |
| 50 | FR-1290 | `medicines.FR` | **CLEARED** | 2.1 "reimbursed … (article 281 octies)"; 10.0 "non reimbursed … (article 278 quater)" |
| 51 | FR-1291 | `air.FR` | **CLEARED** (fact-only cell) | 10.0 Transport of passengers → "Article 279 b quater". No air-specific row. International flights not checked. |
| 52 | FR-1292 | `transport.FR` | **CLEARED** | as row 51 |
| 53 | FR-1293 | `accommodation.FR` | **CLEARED** | 10.0 Accommodation → "article 279 a of the general tax code" |
| 54 | FR-1294 | `culture.FR` | **CLEARED** | 5.5 → "Shows, theatres, circuses, concerts, cinemas, admission to zoologic parcs, … (article 278-0 bis F, G, L and O …)"; 10.0 → "Admission to exhibitions, sites and installations … (article 279 b nonies …)" |

Record for each, if the ledger needs a CV ref: `{ type: 'O', url: TEDB, checked: '2026-12-08', ref: 'CV-FR row n' }`. The PR-A record may stay. Row 8 (FR-174, standard 20%) is covered by RATE_RECORD. The cells are for mainland France: TEDB also lists 8.5% standard and 2.1% reduced in Martinique, Guadeloupe and Réunion.

---

## F. Pro version facts (France)

Only what the official sources I opened show. All O unless stated.

### F1. Reform dates and who they apply to

| # | Fact | Evidence |
|---|---|---|
| P1.1 | **From 1 September 2026, every business subject to VAT in France must be able to receive e-invoices through an approved platform.** This covers every size and legal form, including franchise businesses and micro-entrepreneurs. Even a business that issues no invoices is covered. | FAQD Q5.1 (row 1). DEC: "y compris les entreprises bénéficiant de la franchise en base … Les micro-entrepreneurs (ou auto-entrepreneurs) sont donc concernés par la réforme. Même une entreprise qui n'émet pas de facture est concernée par la réforme" |
| P1.2 | **From 1 September 2026, large businesses (GE) and mid-sized businesses (ETI) must issue all their domestic B2B invoices electronically and e-report.** | DEC; FAQD Q5.1 (rows 5, 26) |
| P1.3 | **By 1 September 2027 at the latest, small, medium and micro businesses must issue electronically and e-report.** They may start earlier on a voluntary basis. | FAQD Q5.1 "au plus tard le 1er septembre 2027"; FAQA Q3.2; GUIDE "possibilité d'entrée volontaire anticipée" |
| P1.4 | **Size is judged per legal unit (SIREN).** | FAQD Q5.1: "Pour apprécier le critère de la taille des entreprises (unité légale = SIREN) …" |
| P1.5 | **Scope of e-invoicing.** It covers domestic B2B supplies between taxable persons established in France that fall under French invoicing rules. Documents that are not invoices are outside it. | FAQD Q4.1: "… réalisées entre assujettis établis en France et soumises aux règles de facturation françaises … Les documents autres que des factures ne sont pas dans le champ du dispositif" |
| P1.6 | **Businesses not established in France** do not e-invoice, but they e-report on the same timetable by size. Where they are the liable customer (for example intra-Community acquisitions), they e-report from 1 September 2027 whatever their size. | FAQA Q3.1: "Les assujettis non établis en France … ne sont pas concernés par l'obligation de e-invoicing"; Q3.2: "… l'obligation de e-reporting s'applique au 1er septembre 2027, quelle que soit la taille de l'entreprise." |
| P1.7 | **Legal basis.** Art. 289 bis CGI (e-invoicing through an approved platform); arts. 290 and 290 A (e-reporting); start dates under art. 91 of the loi de finances pour 2024. The DGFiP reference list adds: décret 2026-677 and arrêté of 27 July 2026, art. 123 of the loi de finances pour 2026, décret 2024-266, art. 26 LFR 2022, and décret 2022-1299 with its arrêté. | GUIDE; FAQA Q3.2 ("cf. article 91 de la loi de finances pour 2024 n°2023-1322"); REF |
| P1.8 | **The start-up is not a postponement.** Penalties are not applied "de manière immédiate, automatique et aveugle" where a start-up difficulty is real, documented and corrected, but "Le calendrier demeure applicable" [the timetable still applies]. | GUIDE Q29 |
| P1.9 | **Penalties.** €50 per invoice not issued electronically, capped at €15,000 a calendar year, with the first offence not fined (art. 1737). No receiving platform: €500 three months after a formal notice, then €1,000 for each further three months (art. 1737, IV bis). E-reporting: art. 1788 D. | FAQA Q2.4, Q2.5; GUIDE Q29 |

### F2. Approved platforms (plateformes agréées) and the public portal

| # | Fact | Evidence |
|---|---|---|
| P2.1 | **Every e-invoice is issued, transmitted and received through an approved platform** (art. 289 bis CGI). A plain PDF, a scanned paper invoice or an invoice sent by e-mail will no longer comply. | GUIDE; DEC: "la facturation électronique, comme on peut l'entendre aujourd'hui, sous la forme de facture « papier » scannée, de PDF ordinaire, de document envoyé par mail, ne sera plus conforme à la réglementation." |
| P2.2 | **An approved platform is a private company registered (immatriculée) by the tax authority.** A business may choose one or several, and need not use its supplier's or customer's platform. | DEC: "C'est une entreprise privée immatriculée par l'État … vous choisissez la (ou les) plateforme(s) de votre choix. Elle peut être distincte de celle choisie par votre fournisseur ou votre client."; PA: "Une plateforme agréée est une plateforme immatriculée par l'administration fiscale." |
| P2.3 | **What the platform does:** it sends and receives invoices, extracts the invoice data and sends them to the tax authority, sends the transaction data for operations without an e-invoice (e-reporting), and sends payment data. | PA (bullet list, incl. "Transmission de données de transactions qui ne font pas l'objet d'une facture électronique à l'administration ; Transmission des données de paiement pour l'ensemble des opérations"); APP: "C'est votre plateforme agréée qui se chargera d'extraire les données" |
| P2.4 | **The State's role is limited to shared tools.** The State supplies the directory (annuaire), the data concentrator (concentrateur) and the exchange system. The directory routes each invoice to the recipient's platform. The State provides it to the approved platforms and fills it from the information they send. The DGFiP pages I opened offer no State platform where a business can issue invoices. | GUIDE Q26: "un outil mis à disposition par l'État, notamment l'annuaire, le concentrateur ou le système d'échange"; "l'annuaire des destinataires a pour objet de permettre l'adressage des factures électroniques vers les plateformes agréées des destinataires. Il est mis à disposition des plateformes agréées par l'État et alimenté à partir des informations transmises par ces plateformes."; FICHE glossary: "Annuaire des entreprises … base de données centralisée et gérée par l'administration … Chaque entité est répertoriée avec un identifiant unique (SIREN ou SIRET)." |
| P2.5 | **The free public invoicing portal was abandoned** (Commission page only). EC-FR: "On October 15th 2024, French authorities decided to abandon the construction of the Public invoicing portal for companies. The Public platform will be maintained only for private platforms providing data concentrator and central directory services. Therefore, taxpayers in the scope of the B2B mandate will have to choose a private accredited platform." No DGFiP page I opened states the date or uses "portail public de facturation". Treat the date as Commission-sourced: the page is labelled "UNVERIFIED". | EC-FR (O, Commission) |
| P2.6 | **Public buyers (B2G):** Chorus Pro stays the single platform of public bodies. Suppliers may send through an approved platform connected to Chorus Pro (the target set-up) or, for now, keep using Chorus Pro directly (entry, upload, API, EDI). The second route is meant to be temporary. | FAQD Q11.1, Q11.2: "… soit transmettre leurs factures via une plateforme agréée raccordée à Chorus Pro … soit continuer à utiliser les formats actuels de Chorus Pro … Cette seconde modalité a vocation à être provisoire." |

### F3. Base formats

| # | Fact | Evidence |
|---|---|---|
| P3.1 | **Three base formats (socle): UBL, CII and Factur-X.** Approved platforms are required to transmit e-invoices in one of these three formats. UBL and CII are fully structured. Factur-X is a mixed format: a structured XML file plus a readable PDF. | FICHE (row 30); DEC: "respecter un format donné (UBL, CII ou tout format mixte composé d'un fichier de données structurées et d'un fichier image)"; FAQD Q11.2 "un des trois formats du socle" |
| P3.2 | **A supplier cannot impose a format.** All approved platforms offer a shared minimum set of formats, which guarantees interoperability. | FAQA: "un fournisseur ne peut pas vous imposer un format d'échange de facture électronique … Les plateformes agréées proposent un socle minimal de formats commun à l'ensemble des plateformes agréées" |
| P3.3 | **Data mapping:** the DGFiP table maps each mandatory datum to an EN 16931 business term (for example BT-30 and BT-47 SIREN, BT-23 category, BT-8 VAT-on-debits). Format versions, profiles and validation rules were not seen on an official page. | DATA |

### F4. E-reporting

| # | Fact | Evidence |
|---|---|---|
| P4.1 | **Transaction e-reporting covers sales to non-taxable persons (for example consumers) and transactions with operators established abroad** (exports, intra-Community supplies and acquisitions). | DEC: "elle concerne les opérations de ventes et/ou de prestations de service avec des personnes non assujetties par exemple des particuliers, ou des transactions avec des opérateurs établis à l'étranger (exportations, acquisitions et livraisons intracommunautaires…)" |
| P4.2 | **B2C data are daily totals** (amount excluding VAT, by VAT rate, and the VAT). Cross-border B2B data are the same as for an e-invoice, with the foreign VAT number instead of the SIREN. | APP (row 32): "… Les données à transmettre sont identiques à celles transmises dans le cadre de la facturation électronique, à l'exclusion du numéro SIREN de l'entreprise non établie en France." |
| P4.3 | **Payment e-reporting covers transactions where VAT is due on receipt** (for example services when the business has not opted for VAT on debits), whatever the customer, unless the reverse charge applies. The data are the date of receipt and the amount received, by rate. For an e-invoice, they are sent as a "paid" (encaissée) status. | APP: "la date d'encaissement et le montant encaissé réparti par taux de TVA le cas échéant. Si l'opération a donné lieu à une facture électronique, cette donnée sera transmise par l'intermédiaire d'une information qui viendra compléter la facture (statut "encaissée" de la facture)." |
| P4.4 | **Data go through the business's approved platform, at a frequency set by its VAT regime** (not as each invoice is issued, and not daily). Example: franchise or simplified regime (RSI) payment data by the 25th to 30th of the month after the period. | APP: "elle transmettra un fichier de données à sa plateforme … ni au fil de l'eau, ni quotidiennement mais selon une fréquence déterminée en fonction du régime d'imposition à la TVA"; FICHE: "Franchise en base ou régime simplifié d'imposition (RSI) : au plus tard entre le 25 et le 30 du mois suivant la période." |
| P4.5 | **Same timetable as e-invoicing** (GE and ETI from 1 September 2026, others from 1 September 2027). Supplies exempt under arts. 261 to 261 E with no invoicing duty are outside e-reporting. | DEC; APP: "… dispensées de facturation en application des dispositions des articles 261 à 261 E du Code général des impôts, n'entrent pas dans le champ du e-reporting" |
| P4.6 | **Legal basis:** arts. 290 and 290 A CGI; annexe II arts. 242 nonies M to P; annexe IV arts. 41 septies I to P. | GUIDE references |

### F5. New mandatory invoice mentions (from 1 September 2026)

Basis: art. 242 nonies A, annexe II CGI, as amended by décret 2022-1299 (FAQD Q3.4). The existing Code de commerce and CGI mentions are unchanged ("restent identiques").

| # | Mention | Evidence and data mapping (DATA) |
|---|---|---|
| P5.1 | **Customer's SIREN.** | FAQD Q3.4 "le SIREN du client"; DATA "1/09/2026 … SIREN du client BT-47". The supplier's SIREN (BT-30) is also in the transmitted data from 1/09/2026. |
| P5.2 | **Delivery address of the goods, if it differs from the billing address.** | FAQD Q3.4 "l'adresse de livraison des biens, si elle est différente de l'adresse de facturation, le cas échéant"; APP "l'adresse complète de livraison du bien". It is an invoice mention from 2026, but DATA lists its transmission (BT-75 to BT-80) from **1/09/2027**. |
| P5.3 | **Nature (category) of the transaction:** supply of goods, supply of services, or both (two independent supplies). | FAQD Q3.4 "livraison de biens, prestation de service ou double (ie à la fois une livraison et une prestation indépendantes l'une de l'autre)"; DATA "(LB) / (PS) / (LBPS) … BT-23 … (liste de codes avec racine B/S/M)" |
| P5.4 | **The option to pay VAT on debits, where the business has opted.** | FAQD Q3.4 "l'option de paiement de la TVA sur les débits, le cas échéant"; DATA "1/09/2026 Option pour le paiement de la taxe d'après les débits … BT-8 Code de date d'exigibilité de la TVA" |

Pro totals: 26 facts, all from official pages I opened. Only P2.5 rests on the Commission page alone; it is labelled as such.

---

## Count

| Verdict | n | Rows |
|---|---|---|
| CLEARED (no edit) | 30 | 1, 2, 3, 4, 5, 6, 8, 22, 26, 27, 28, 29, 30, 31, 33, 35, 36, 39, 40, 41, 42, 46, 47–54 |
| CLEARED WITH EDIT | 20 | 7, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 23, 24, 25, 32, 34, 37, 38, 45 |
| REJECTED | 4 | 13 (FR-863 retention), 15 (FR-865 reverse charge), 43 (FR-199 vendor), 44 (FR-200 vendor) |
| NOT YET CHECKED | 0 | – |

30 + 20 + 4 = 54 ledger items. 47 of the 50 cleared items rest on O. Three rest on S-p: rows 9, 12 and 34 (FR-189, FR-862, FR-186).

**FR verified: 50 cleared (47 O, 3 S), 20 cleared with edit, 4 rejected, 0 still not yet checked.** (The 50 cleared include the 20 cleared with edit. Rows 17 and 18 clear only part of the cited articles: 298 sexdecies F and G and 293 B ter stay not yet checked inside the row.)

Researcher verdicts I did not follow:
- FR-863 retention: the researcher's "LPF L 102 B (six years)" is rejected. A later Légifrance version of L 102 B speaks of ten years.
- FR-865 reverse charge: the researcher's art. 283, 2 wording is rejected (paraphrase only).
- FR-867 oss: only art. 298 sexdecies H is cleared. F and G are dropped.
- FR-866 rates: "art. 278 CGI (20%)" is not in my TEDB standard row (it links BOFiP), so the article is left out for 20%.
- FR-186: cleared with edit, with the State rule made explicit ("the State always asks for both").

## Still open / watch

1. **LPF art. L 102 B:** check the six-year versus ten-year period, and from when, once Légifrance or BOFiP can be opened (LEGIARTI000054566874, version dated 2029-01-01, cites a law of 25 June 2026).
2. **CIBS renumbering on 1 January 2027:** every cleared CGI article in `legal.js` fr needs its CIBS number. Only 293 B → L. 233-3 CIBS has been seen.
3. **Arts. 283, 298 sexdecies F and G, 293 B ter:** need Légifrance or BOFiP text.
4. **fr.main url:** no CGI or CIBS page can be opened (Légifrance 403).
5. **Public portal date (P2.5):** Commission page only; it carries the label "UNVERIFIED".
6. **FR-1291 air:** international and intra-EU flights not checked.

## Blocked or refused hosts (not worked around)

| Host | Result |
|---|---|
| www.legifrance.gouv.fr | HTTP 403 bot challenge ("Just a moment…") |
| www.economie.gouv.fr | HTTP 403 bot challenge |
| bofip.impots.gouv.fr, portail.chorus-pro.gouv.fr, communaute.chorus-pro.gouv.fr, entreprendre.service-public.gouv.fr | Proxy: no connection |
| www.impots.gouv.fr, ec.europa.eu (digital-building-blocks, TEDB) | Reachable (200) |
