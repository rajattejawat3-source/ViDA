# FI Finland: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for FI. I did not reuse the researcher's quotes. I opened each page myself and re-extracted the text.
Input:
- `docs/country-verify/fi-research.md` (34 ledger items, finished 10 December 2026).
- The FI items in `docs/verification-ledger.json` (and `.md`). FI-156, 157, 167, 979 and 980 are O and out of scope.
- The current text in `src/others.js` (`FI`), `src/legal.js` (`fi`), `src/oss.js` (PORTALS.FI, PORTAL_CHECK.FI), `src/products.js` (eight FI cells with PR-A records), `src/verified.js` (ITEMS.FI, RECORDS.FI, GV4_7.FI). `src/timeline.js` has no FI node and `src/checklists.js` has no FI item. Both are nothing to check.

All checks were made on **10 December 2026**. Records use `checked: '2026-12-09'` and `ref: 'CV-FI row n'` (row numbers are the research row numbers 1 to 35, as in the research file).

**Method.**
- I opened with curl's default user-agent and read the page text myself:
  - **EC**: https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108884/eInvoicing+in+Finland (200). Footer: "UNVERIFIED Last updated: Oct 19, 2026 21:50". The status table says B2B mandate "PARTIAL"; the text says "There is no business-to-business (B2B) mandate." I use the text.
  - **ACT241**: https://www.finlex.fi/fi/lainsaadanto/2019/241 (200; sections 1 to 5 read)
  - **AVL**: https://www.finlex.fi/fi/lainsaadanto/1993/1501 (200, 6.6 MB of page data)
  - **KPL**: https://www.finlex.fi/fi/lainsaadanto/1997/1336 (200)
  - **OVML**: https://www.finlex.fi/fi/lainsaadanto/2016/768 (200)
  - **VML**: https://www.finlex.fi/fi/lainsaadanto/1995/1558 (200)
- Finlex serves the law text as embedded page data (Next.js). I extracted its text strings with my own script. Quotes below are the page's own words. Sub-section list items lose their numbers in that extraction (see the notes on § 71 and § 85).
- **Blocked hosts, not worked around**: vero.fi, valtiokonttori.fi, vm.fi, valtioneuvosto.fi, eduskunta.fi, dvv.fi, vatupdate.com (proxy refused). EUR-Lex gave a challenge page. TEDB returned HTTP 500 for the researcher; I did not retry. For the blocked hosts I used web-search extracts only (type **S**).
- **S rule.** An S item clears only on a verbatim extract (S-q), or on two independent official extracts that agree (S-p, medium). The search tool paraphrases, so I rate its summaries as S-p at best. I treat a page title returned at the exact URL as S-q for "the page exists and is called X" only.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Focus checks (answers first)

1. **Act 241/2019 § 5 and § 2: CONFIRMED (O).** § 5: "Tämä laki tulee voimaan 1 päivänä huhtikuuta 2019." and "Lain 4 §:ää sovelletaan kuitenkin vasta 1 päivästä huhtikuuta 2020. Lain 3 §:ää sovelletaan muihin hankintayksiköihin kuin valtion keskushallintoviranomaisiin ja yhteishankintayksiköihin 1 päivästä huhtikuuta 2020." § 2 (trader): "tarkoitettua liike- ja ammattitoimintaa harjoittavaa, jonka toiminnan tilikauden liikevaihto on enemmän kuin 10 000 euroa." (the page uses a no-break space in "10 000"). § 4: "Hankintayksiköllä ja elinkeinonharjoittajalla on oikeus saada pyynnöstä lasku toiselta hankintayksiköltä tai elinkeinonharjoittajalta sähköisenä laskuna." So 1 April 2020 is the date of the right to demand an e-invoice (§ 4); 1 April 2019 is the start of the central-government receipt duty (§ 3 with § 5). The threshold is financial-year turnover, and the right is on request.
2. **FI-159 "banks": no support.** No opened official page names banks. The EC page names a "network of eInvoice operators" and Peppol. Banks are removed (row 6).
3. **FI-160 consultation.** The brief says "2-13 March 2026". The correct period is **2 February to 13 March 2026**: the State Treasury page (search extract, S) says the memorandum was published in Lausuntopalvelu on 2 February 2026, the consultation "will last six weeks, until 13 March 2026", and it covers "three types of business documents", not a general mandate. A second search today returned the same page with the same facts (S-p, medium). "General mandate" is dropped.
4. **Small-business limit (FI-988): 20,000 is in force.** The AVL page shows § 3 with "enintään 20 000 euroa" for "kuluvan kalenterivuoden ja sitä edeltäneen kalenterivuoden liikevaihto", and the amendment note on the page reads "muutettu 3 § tuli voimaan 1.1.2025. Aiempi sanamuoto kuuluu:", followed by the old text "tilikauden liikevaihto on enintään 15 000 euroa". Amendment table: "Muutosta 448/2024 edeltävä ajantasainen säädös ... muutt. 3 ja 216 § ... lis. 3 a § ... 1.1.2025". So 20,000 applies since 1 January 2025 (Act 448/2024); 15,000 is the earlier wording.
5. **Rates (FI-986).** § 84: "Suoritettava vero on 25,5 prosenttia veron perusteesta, ellei 85 tai 85 a §:ssä toisin säädetä." § 85(1): "... suoritettava vero on 13,5 prosenttia veron perusteesta", with the note "muutettu johdantokappale tuli voimaan 1.1.2026. Aiempi sanamuoto kuuluu:" and the amendment index naming 1358/2025. § 85 a: "Fyysisellä alustalla olevien tai sähköisesti luovutettavien sanoma- ja aikakauslehtien myynnistä ... vero on 10 prosenttia veron perusteesta." Notes "muutettu 85 a § tuli voimaan 1.1.2026 / 1.1.2025. Aiempi sanamuoto kuuluu:" mark the other 10% texts on the page as earlier wording.
6. **§ 85(1) point numbers (product cells) are confirmed by the page's own notes**: "lisätty 4 kohta" is "henkilökuljetus"; 5 is "majoitustilan tai käyntisataman käyttöoikeuden luovuttaminen"; 6 is the Medicines Act item with "kuukautissuojat, inkontinenssisuojat ja lasten vaipat"; 7 is "fyysisellä alustalla oleva tai sähköisesti luovutettava kirja"; 8 is sport admissions; 9 is "pääsy näytöksiin, teattereihin, sirkuksiin, messuille, huvipuistoihin, ...". Points 1 (ruokatavara, juoma) and 2 (ravintola- ja ateriapalvelut) are the first two items in the list. The §§ 85 and 71 sub-section lists are on the page without their numbers.
7. **§ 71 point 11 (air note).** The page has "henkilökuljetuspalvelu, joka tapahtuu suoraan ulkomaille tai ulkomailta;" in the list under "Veroa ei suoriteta seuraavista myynneistä:" for § 71. The list labels visible on the page are 1) to 5) and 9) to 12) for nine texts, which puts the sentence at point 11. The number comes from that label order, not from a label printed next to the text. The paste text below therefore says "§ 71" and leaves the point number out.
8. **FI-169 (BT-10 / BT-13): REJECTED.** No official Finnish source. EC does not mention it, and neither do Act 241/2019 or the VAT Act. The rule is a Peppol BIS rule, not a Finnish one. Drop the item, or keep it without a record.
9. **Act 768/2016 and Kirjanpitolaki section numbers.**
   - KPL: contents list "9 § Kirjanpitoaineiston säilyttäminen", "10 § Kirjanpitoaineiston säilytysaika" in chapter 2, and the retention paragraphs follow the 9 § text. The numbers come from the contents order. The paragraph text is on the page.
   - OVML: contents "35 § Myöhästymismaksu / 36 § Myöhästymismaksun määrä / 37 § Veronkorotus / 38 § Veronkorotuksen määrä / 39 § Laiminlyöntimaksu". The body text follows that order. The text of 37 refers to "38 §:n 4 momentissa", which fits the order. The body paragraphs carry no section label in the extraction, so 36, 38 and 39 are matched by order. I rate them medium.
   - VML: "22 a § Laiminlyöntimaksu" is in the contents, and AVL § 168 a says "verotusmenettelystä annetun lain 22 a §:ssä". The amount in § 22 a was not on the page.
10. **VAT return deadline (OVML).** The general rule is "Verokauden veroilmoitus on annettava viimeistään verokautta seuraavan kalenterikuukauden yleisenä eräpäivänä". The VAT sentence reads "Arvonlisäverotuksessa verovelvollisen, ... on annettava verokauden veroilmoitus viimeistään verokautta seuraavan toisen kalenterikuukauden yleisenä eräpäivänä." The section number of that sentence is not mapped and is not stated.
11. **Product-rate cells FI-1279 to 1286.** The ledger rows are stale. `src/products.js` already holds O records PR-A rows 34 to 41 (8 December 2026) with the Finlex URL. I re-opened AVL and the rates and points above stand. I add no new records, except for the edited air note (FI-1283, row 32). The notes that cite TEDB (food, restaurant, culture) were not re-seen: TEDB was not retried and the note texts stay as they are.

---

## Results by target file and object

### A. `src/others.js` → `FI`: statuses and timeline

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | FI-163 | `b2c.status` | **CLEARED** (S→O) | EC: "There is no business-to-consumer (B2C) mandate." Table: B2C mandate "NO". ACT241 § 4 gives the right only to contracting entities and traders. | O, EC |
| 2 | FI-164 | `b2g.status` (+ headline) | **CLEARED WITH EDIT** (S→O) | `headline: 'Central government has had to receive EN 16931 e-invoices since 1 April 2019; other contracting entities since 1 April 2020.'` ACT241 § 3 ("Hankintayksikön on otettava vastaan ja käsiteltävä ... sähköisiä laskuja") and § 5 (dates above); EC: "Since 1 April 2019, all central government bodies are required to receive and process structured eInvoices compliant with the European standard EN 16931". The claim "accepts only e-invoices" rests on a State Treasury search summary (S) and is dropped. | O, ACT241 |
| 3 | FI-168 | `timeline[0]` | **CLEARED** (S→O) | ACT241 § 4 and § 5 (focus 1). Text stands: "1 Apr 2020: Business customers can demand an EN 16931 e-invoice." | O, ACT241 |

### B. `src/others.js` → `FI`: B2B and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 5 | FI-158 | `b2b.details[0]` | **CLEARED WITH EDIT** (S→O) | `'A business whose financial-year turnover is above €10,000 may ask another business or a contracting entity to send its invoice as an e-invoice (Act 241/2019, in application from 1 April 2020). The e-invoice must follow EN 16931.'` ACT241 § 2, § 4, § 5; EC: "companies with an annual turnover exceeding EUR 10,000 are entitled to request EN-compliant eInvoices from their suppliers." EN 16931 wording in § 2: "laskua, joka on laadittu, siirretty ja vastaanotettu rakenteisessa sähköisessä muodossa ... ja joka noudattaa sähköisen laskutuksen eurooppalaista standardia". | O, ACT241 |
| 6 | FI-159 | `b2b.details[1]` | **CLEARED WITH EDIT** (S-p, medium) | `'Most invoicing in Finland is already electronic (over 90% of all invoices, according to the State Treasury), mostly through the national e-invoice network; many companies are not yet connected to Peppol.'` Two State Treasury search extracts agree (researcher's, and mine today on the "Unlocking Global Trade Efficiency with Peppol" and e-invoicing landscape pages): "over 90% of Finnish invoices are now electronic", the vast majority through a national network with Finvoice and TEAPPSXML, and "most Finnish companies ... have not connected to Peppol because e-invoices have traditionally been exchanged through the national network". "Banks" is removed (focus 2). Not verbatim; the page text was not seen. | S, https://www.valtiokonttori.fi/en/uutinen/unlocking-global-trade-efficiency-with-peppol/ |
| 7 | FI-160 | `b2b.details[2]` | **CLEARED WITH EDIT** (S-p, medium) | `'The State Treasury consulted from 2 February to 13 March 2026 on an assessment memorandum on legislative options for electronic business documents. No bill for a general B2B e-invoicing mandate has been found.'` Consultation facts: two State Treasury extracts agree (focus 3). "No bill": my reading of the AVL amendment list shows no e-invoicing amendment; EC says "Decisions on how to implement ViDA are likely to be made after April 2027." The sentence says "has been found", which is what was checked. | S, https://www.valtiokonttori.fi/en/uutinen/the-state-treasury-gathers-stakeholder-views-on-the-legislative-impacts-of-electronic-business-documents/ |
| 8 | FI-161 | `b2b.formats` | **CLEARED** (L→O) | EC: "The operators have the possibility to either use format defined by the European standard such as UBL 2.1 and Cross-Industry Invoice (CII) or national formats such as Finvoice 3.0 and TEAPPSXML 3.0 (provided their compliance with the European Standard) or Peppol BIS Billing 3.0." The page describes e-invoicing generally. | O, EC |
| 9 | FI-162 | `b2b.channel` | **CLEARED WITH EDIT** (L→O, medium) | `channel: 'E-invoice operators or Peppol'`. EC names "a network of eInvoice operators" (written for public receipt) and Peppol BIS Billing 3.0 in the format sentence. No opened official page names banks. The operator sentence is about B2G, so the B2B channel is inferred; hence medium. | O, EC |
| 10 | FI-165 | `b2g.formats` | **CLEARED** (L→O) | As row 8. EC also: "Finland applies a national Core Invoice Usage Specification (CIUS)"; "Consolidated eInvoices are not permitted." | O, EC |
| 11 | FI-166 | `b2g.channel` | **CLEARED WITH EDIT** (L→O) | `channel: 'E-invoice operators or Peppol; central government also offers two free portals, Handi and the Basware Supplier Portal'`. EC: "Public authorities at central, regional, and local levels receive eInvoices through a network of eInvoice operators or for central government, via two free platforms provided by the Finnish Government Shared Services Centre for Finance and HR: The Handi service ... The Basware Supplier Portal which requires suppliers to register and be approved by public contracting authorities." | O, EC |

### C. `src/others.js` → `FI`: national field

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 12 | FI-169 | `national[0]` (`peppolRef(['b2g'])`) | **REJECTED** | Focus 8. No official Finnish or Commission page states the BT-10 / BT-13 rule. Remove the field or leave it without a record (as for SK row 15). |

### D. `src/others.js` → `FI`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 13 | FI-170 | `sources[0]` | **CLEARED** (S→O) | Opened, 200; title "eInvoicing in Finland". Footer says "UNVERIFIED"; cite for formats, channels and the B2B/B2C status text only. | O, EC |
| 14 | FI-171 | `sources[1]` | **CLEARED WITH EDIT** (S, title at exact URL) | The search tool returns "Peppol Authority - Valtiokonttori" at exactly this URL. Host refused. Change `type: 'O'` to `type: 'S'`. A State Treasury page says the Peppol authority function moves to PRH on 1 January 2027 (bill before Parliament); the label dates from then. | S, https://www.valtiokonttori.fi/en/services/public-administration-services/the-state-treasury-is-the-finnish-peppol-authority/ |
| 15 | FI-172 | `sources[2]` | **CLEARED WITH EDIT** (S, title at exact URL) | The search tool returns "Invoicing the state - Valtiokonttori" at exactly this URL. Change `type: 'O'` to `type: 'S'`. | S, https://www.valtiokonttori.fi/en/services/government-e-invoices/invoicing-the-state/ |
| 16 | FI-173 | `sources[3]` (VATupdate) | **CLEARED WITH EDIT** (replace) | Vendor newsletter, host refused. Replace with Finlex Act 241/2019 (opened). | O, ACT241 |

Paste-ready FI block (only changed fields; other fields unchanged). `lastReviewed: '2026-12-09'`.

```js
    b2b: { status: 'ondemand', headline: 'A business customer has the right to demand an e-invoice. There is no general mandate and no firm date for one.', details: ['A business whose financial-year turnover is above €10,000 may ask another business or a contracting entity to send its invoice as an e-invoice (Act 241/2019, in application from 1 April 2020). The e-invoice must follow EN 16931.', 'Most invoicing in Finland is already electronic (over 90% of all invoices, according to the State Treasury), mostly through the national e-invoice network; many companies are not yet connected to Peppol.', 'The State Treasury consulted from 2 February to 13 March 2026 on an assessment memorandum on legislative options for electronic business documents. No bill for a general B2B e-invoicing mandate has been found.'], formats: ['Finvoice 3.0', 'TEAPPSXML 3.0', 'Peppol BIS Billing 3.0'], channel: 'E-invoice operators or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'Central government has had to receive EN 16931 e-invoices since 1 April 2019; other contracting entities since 1 April 2020.', details: [], formats: ['Finvoice 3.0', 'TEAPPSXML 3.0', 'Peppol BIS Billing 3.0'], channel: 'E-invoice operators or Peppol; central government also offers two free portals, Handi and the Basware Supplier Portal' },
    national: [], // CV-FI row 12: peppolRef rejected (no official source). Keep peppolRef(['b2g']) without a record if the COO prefers.
    // timeline[0] unchanged (CV-FI row 3)
    sources: [
      { title: 'eInvoicing in Finland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108884/eInvoicing+in+Finland', type: 'O' },
      { title: 'Peppol Authority (State Treasury)', url: 'https://www.valtiokonttori.fi/en/services/public-administration-services/the-state-treasury-is-the-finnish-peppol-authority/', type: 'S' },
      { title: 'Invoicing the state (State Treasury)', url: 'https://www.valtiokonttori.fi/en/services/government-e-invoices/invoicing-the-state/', type: 'S' },
      { title: 'Laki hankintayksiköiden ja elinkeinonharjoittajien sähköisestä laskutuksesta 241/2019 (Finlex)', url: 'https://www.finlex.fi/fi/lainsaadanto/2019/241', type: 'O' },
    ],
```

`ITEMS.FI` keeps its four keys and gains `'b2b.details[1]'`, `'b2b.details[2]'`, `'b2b.formats'`, `'b2b.channel'`, `'b2g.formats'`, `'b2g.channel'`, `'timeline[0]'`, `'sources[0]'`, `'sources[1]'`, `'sources[2]'`, `'sources[3]'` (all have records below). `national[0]` has none. The old `RECORDS.FI['timeline[0]']` (GV4-2, S, no URL) is replaced by CV-FI row 3 through the merge. The simplified-invoice record (GV4_7, FI-167) stands.

### E. `src/timeline.js`, `src/checklists.js`

No FI node and no FI checklist item exist. Nothing to check, nothing to add.

### F. `src/legal.js` → `fi` (MS_TOPICS order: content, deadline, simplified, retention, einvoice, reverse, rates, oss, smallbiz, reporting, penalties)

All rows: `checked: '2026-12-09'`, checkType `'O'` (Finlex opened). `content` (FI-980) and `main` (FI-979) are O already and stand.

| Row | Ledger | Key | Verdict | Evidence |
|---|---|---|---|---|
| 17 | FI-981 | `deadline` | **CLEARED WITH EDIT** (O) | AVL § 209 c: "Tavaran yhteisömyyntiä koskeva lasku on annettava viimeistään tavaran toimituskuukautta seuraavan kalenterikuukauden 15 päivänä." I searched the page for a domestic deadline and found none (absence only). |
| 18 | FI-982 | `simplified` | **CLEARED WITH EDIT** (O) | AVL § 209 f: "Sen estämättä, mitä 209 e §:n 1 momentin 1–10 kohdassa säädetään, seuraavissa laskuissa tarvitsee olla vain jäljempänä 3 momentissa tarkoitetut tiedot:" then "loppusummaltaan enintään 400 euron suuruiset laskut", "vähittäiskaupassa tai muussa siihen rinnastettavassa lähes yksinomaan yksityishenkilöille tapahtuvassa myyntitoiminnassa annettavat laskut", restaurant, meal and passenger-transport invoices, "pysäköintimittareiden ja muiden vastaavien laitteiden tulostamat tositteet". The reduced content list of sub-section 3 was not seen. |
| 19 | FI-983 | `retention` | **CLEARED WITH EDIT** (O, section number medium) | KPL 2 luku 10 §: "Tilinpäätös, toimintakertomus, kirjanpidot, tililuettelo sekä luettelo kirjanpidoista ja aineistoista on säilytettävä vähintään 10 vuotta tilikauden päättymisestä ..." and "tilikauden tositteet, liiketapahtumia koskeva kirjeenvaihto sekä muu kuin 1 momentissa mainittu kirjanpitoaineisto on säilytettävä vähintään kuusi vuotta sen vuoden lopusta, jonka aikana tilikausi on päättynyt ..." AVL § 209 g: "... laskun antamishetkestä laskun säilytysajan loppuun saakka" (authenticity, integrity, legibility). Section number from contents order (focus 9). |
| 20 | FI-984 | `einvoice` | **CLEARED WITH EDIT** (O) | ACT241 §§ 3 to 5 (focus 1); AVL § 209 d: "Edellä 209 b §:ssä tarkoitettu lasku voidaan vastaanottajan suostumuksin antaa sähköisenä." EC: "There is no business-to-business (B2B) mandate." |
| 21 | FI-985 | `reverse` | **CLEARED WITH EDIT** (O) | AVL § 8 b: "Verovelvollinen päästöoikeuden myynnistä on ostaja, jos ostaja on merkitty arvonlisäverovelvollisten rekisteriin."; § 8 c: "Verovelvollinen 31 §:n 3 momentin 1 kohdassa tarkoitettujen rakentamispalvelujen myynnistä sekä työvoiman vuokrauksesta kyseisiä palveluja varten on ostaja, jos: ..."; § 9: "Jos ulkomaalaisella ei ole Suomessa kiinteää toimipaikkaa ... verovelvollinen ulkomaalaisen Suomessa myymistä tavaroista ja palveluista on ostaja."; § 2 names "2 a, 8 a–8 d tai 9 §"; § 209 e: "jos verovelvollinen on 2 a, 8 a–8 d tai 9 §:n ... perusteella ostaja, merkintä "käännetty verovelvollisuus"". Section topics of 8 a and 8 d (gold, scrap) are by the researcher's reading; the 8 a to 8 d range is stated by the page's own cross-references. |
| 22 | FI-986 | `rates` | **CLEARED WITH EDIT** (O) | Focus 5. |
| 23 | FI-987 | `oss` | **CLEARED WITH EDIT** (O) | AVL § 133 d: "... on oikeus käyttää tässä pykälässä ja 133 f–133 j §:ssä tarkoitettua erityisjärjestelmää, jos verovelvollinen myy palveluja muulle kuin elinkeinonharjoittajalle Yhteisössä" (non-Union scheme); the Union scheme "tässä pykälässä ja 133 l–133 q §:ssä" (§ 133 k); the import scheme "133 s–133 z §:ssä ... enintään 150 euron lähetyksiin" (§ 133 r). |
| 24 | FI-988 | `smallbiz` | **CLEARED WITH EDIT** (O) | Focus 4. § 3 a: foreign-seller limit of EUR 100,000 EU turnover (researcher's reading; text "unionissa on enintään 100 000 euroa" is on the page). |
| 25 | FI-989 | `reporting` | **CLEARED WITH EDIT** (O) | AVL § 162: "Verovelvollisen on annettava kultakin kalenterikuukaudelta yhteenvetoilmoitus:"; "Ilmoitus tulee antaa viimeistään kalenterikuukautta seuraavan kuukauden 20 päivänä."; § 164: "Edellä 162 §:ssä tarkoitettu yhteenvetoilmoitus annetaan Verohallinnolle." OVML deadline (focus 10). EC: "Currently there is no real-time reporting system in Finland." The researcher's "digital reporting from 1 July 2030 (Vero)" is a search extract I did not clear; left out. |
| 26 | FI-990 | `penalties` | **CLEARED WITH EDIT** (O, partial, section numbers medium) | OVML (focus 9): "Myöhästymismaksun määrä on kolme euroa jokaiselta veroilmoituksen antamisen määräpäivää seuraavalta päivältä ilmoituksen antamisajankohtaan saakka, kuitenkin enintään 135 euroa. Jos ilmoitus annetaan yli 45 päivää ... lisättynä kahdella prosentilla myöhässä ilmoitetun maksettavan veron määrästä."; "Veronkorotus on 10 prosenttia verovelvollisen vahingoksi määrätystä verosta."; "... vähintään 15 prosenttia ja enintään 50 prosenttia ..."; "Arvioidusta veron määrästä veronkorotus on 25 prosenttia."; "Verohallinto määrää ... enintään 5 000 euron suuruisen laiminlyöntimaksun". AVL § 168 a points to VML § 22 a for summary-statement defaults; the amount was not on the page. No invoice-content penalty found. |

Paste-ready topics for the `fi` entry (replace `topics`; `content` unchanged):

```js
    topics: {
      content: { art: '§ 209 e (mandatory invoice markings; § 209 b is the duty to issue an invoice)', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: GV4, checkType: 'O' },
      deadline: { art: '§ 209 c: invoice for an intra-EU supply of goods by the 15th of the month after the delivery month. No deadline for other invoices found in the VAT Act', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      simplified: { art: '§ 209 f(1): invoices up to EUR 400 in total, retail sales almost only to private persons, restaurant, meal and passenger-transport invoices, and parking-meter printouts need only reduced content', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      retention: { art: 'Kirjanpitolaki 1336/1997, 2 luku 10 §: vouchers (invoices) at least 6 years from the end of the year the financial year ended; ledgers and financial statements at least 10 years from the end of the financial year. VAT Act § 209 g: authenticity, integrity and legibility until the end of the retention period', url: 'https://www.finlex.fi/fi/lainsaadanto/1997/1336', checked: '2026-12-09', checkType: 'O' },
      einvoice: { art: 'Act 241/2019 §§ 3 and 4: contracting entities must receive and process EN 16931 e-invoices (central government from 1 April 2019, others from 1 April 2020); contracting entities and traders with financial-year turnover over EUR 10,000 may ask for an e-invoice (from 1 April 2020). VAT Act § 209 d: any invoice may be issued electronically with the recipient’s consent. No general B2B mandate', url: 'https://www.finlex.fi/fi/lainsaadanto/2019/241', checked: '2026-12-09', checkType: 'O' },
      reverse: { art: '§§ 8 a to 8 d and 9 (buyer liable, among others: emission allowances, construction services, foreign sellers without a fixed establishment); the invoice must carry the mark "käännetty verovelvollisuus" (§ 209 e)', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      rates: { art: '§ 84: 25.5% standard; § 85(1): 13.5% reduced (since 1 January 2026, Act 1358/2025; earlier 14%); § 85 a: 10% for newspapers and periodicals', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      oss: { art: '§§ 133 d to 133 j (non-Union scheme), §§ 133 k to 133 q (Union scheme), §§ 133 r to 133 z (import scheme, consignments up to EUR 150)', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: '§ 3: no VAT liability if turnover in the current and previous calendar year is at most EUR 20,000 (registration at own request possible; in force since 1 January 2025, Act 448/2024); § 3 a: EU turnover limit of EUR 100,000 for sellers established in another member state', url: 'https://www.finlex.fi/fi/lainsaadanto/1993/1501', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'Monthly summary statement for intra-EU supplies, due by the 20th of the following month (§ 162); VAT return by the general due date of the second month after the period (Act 768/2016); no real-time reporting yet (Commission page)', url: 'https://www.finlex.fi/fi/lainsaadanto/2016/768', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'Late VAT return: late-filing fee of EUR 3 a day up to EUR 135, plus 2% of the tax if more than 45 days late (Act 768/2016 § 36); tax increase 10%, 15% to 50% in listed cases, 25% of an estimated amount (§ 38); neglect fee up to EUR 5,000 (§ 39); summary-statement defaults: Act 1558/1995 § 22 a (amount not checked)', url: 'https://www.finlex.fi/fi/lainsaadanto/2016/768', checked: '2026-12-09', checkType: 'O' },
    } },
```

### G. `src/oss.js`, `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 27 | FI-1184 | `PORTALS.FI` | **CLEARED WITH EDIT** (S, title at exact URL; medium) | The search tool lists, from vero.fi, "How to apply for VAT special scheme registration - vero.fi" at `https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/international-commerce/arvonlis%C3%A4veron-erityisj%C3%A4rjestelm%C3%A4t-onestopshop/how-to-apply-for-vat-special-scheme-registration/` and "How to file and pay VAT special scheme returns in MyTax - vero.fi" under the same path. Extract: "When Finland is the Member State of identification, the company can file its registration in MyTax." The landing page at the current `PORTALS.FI` address was not listed; I did not see it. Use the registration page as the portal address; `PORTAL_CHECK.FI` stays `'S'`. Host refused; page text not seen. |

```js
  FI: 'https://www.vero.fi/en/businesses-and-corporations/taxes-and-charges/vat/international-commerce/arvonlis%C3%A4veron-erityisj%C3%A4rjestelm%C3%A4t-onestopshop/how-to-apply-for-vat-special-scheme-registration/',
```

Product cells (all O; AVL opened; focus 6):

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 28 | FI-1279 | `food.FI` | **CLEARED** (O) | § 85(1) 1 "ruokatavara, juoma ja muu sellaisenaan ihmisen nautittavaksi tarkoitettu aine ..." at 13.5%. The TEDB exclusion note was not re-seen. Existing record PR-A row 34 stands; no new record. |
| 29 | FI-1280 | `restaurant.FI` | **CLEARED** (O) | § 85(1) 2 "ravintola- ja ateriapalvelut, lukuun ottamatta 2 momentin 3 kohdassa tarkoitettujen tavaroiden luovutuksia". Sub-section 2 is not on the page. Alcohol note (TEDB) not re-seen. Record PR-A row 35 stands. |
| 30 | FI-1281 | `books.FI` | **CLEARED** (O) | § 85(1) 7 and § 85 a (10%). Record PR-A row 36 stands. |
| 31 | FI-1282 | `medicines.FI` | **CLEARED** (O) | § 85(1) 6. Record PR-A row 37 stands. |
| 32 | FI-1283 | `air.FI` | **CLEARED WITH EDIT** (O) | `FI: { rate: null, basis: '', note: 'Passenger transport (henkilökuljetus) is taxed at 13.5% (§ 85(1) 4). Passenger transport directly to or from abroad is not taxed (§ 71).' },` The cell stays `rate: null`. The TEDB sentence is dropped because it was not re-seen. § 71 point number: focus 7. |
| 33 | FI-1284 | `transport.FI` | **CLEARED** (O) | § 85(1) 4 "henkilökuljetus" at 13.5%. Optional note: "Passenger transport directly to or from abroad is not taxed (§ 71)." (no new record needed if the cell is unchanged). Record PR-A row 39 stands. |
| 34 | FI-1285 | `accommodation.FI` | **CLEARED** (O) | § 85(1) 5 "majoitustilan tai käyntisataman käyttöoikeuden luovuttaminen". Record PR-A row 40 stands. |
| 35 | FI-1286 | `culture.FI` | **CLEARED** (O) | § 85(1) 9 "pääsy näytöksiin, teattereihin, sirkuksiin, messuille, huvipuistoihin, ..."; the page also lists sport admissions at point 8. Amusement-park note: "Edellä 1 momentin 9 kohdassa tarkoitettuna pääsynä pidetään myös pääsyä huvipuistojen ajolaitteisiin". TEDB exemption note not re-seen. Record PR-A row 41 stands. |

Only one product record is added, for the edited note:

```js
  { cat: 'air', state: 'FI', type: 'O', url: FI_AVL, checked: '2026-12-09', ref: 'CV-FI row 32' },
```

---

## H. `src/verified.js` (suggested batch)

```js
// Country verification FI (docs/country-verify/fi-verified.md), checked 9 December 2026.
// O = opened (the Commission page and Finlex); S = search extract (valtiokonttori.fi and vero.fi refuse the proxy).
// The Commission page is flagged UNVERIFIED in its footer: cited only where Finlex gives no text.
const FI_EC = `${EC}467108884/eInvoicing+in+Finland`;
const FI_A241 = 'https://www.finlex.fi/fi/lainsaadanto/2019/241';
const cvfi = (type, url, row) => recAt(type, url, `CV-FI row ${row}`, '2026-12-09');
const CV_FI = { FI: {
  'b2c.status': cvfi('O', FI_EC, 1), 'b2g.status': cvfi('O', FI_A241, 2), 'timeline[0]': cvfi('O', FI_A241, 3),
  'b2b.details[0]': cvfi('O', FI_A241, 5),
  'b2b.details[1]': cvfi('S', 'https://www.valtiokonttori.fi/en/uutinen/unlocking-global-trade-efficiency-with-peppol/', '6 (S-p, as edited)'),
  'b2b.details[2]': cvfi('S', 'https://www.valtiokonttori.fi/en/uutinen/the-state-treasury-gathers-stakeholder-views-on-the-legislative-impacts-of-electronic-business-documents/', '7 (S-p, as edited)'),
  'b2b.formats': cvfi('O', FI_EC, 8), 'b2b.channel': cvfi('O', FI_EC, '9 (as edited)'),
  'b2g.formats': cvfi('O', FI_EC, 10), 'b2g.channel': cvfi('O', FI_EC, '11 (as edited)'),
  'sources[0]': cvfi('O', FI_EC, 13),
  'sources[1]': cvfi('S', 'https://www.valtiokonttori.fi/en/services/public-administration-services/the-state-treasury-is-the-finnish-peppol-authority/', '14 (title at exact URL)'),
  'sources[2]': cvfi('S', 'https://www.valtiokonttori.fi/en/services/government-e-invoices/invoicing-the-state/', '15 (title at exact URL)'),
  'sources[3]': cvfi('O', FI_A241, '16 (as edited)'),
} };
// add CV_FI to the merge list after CV_RO.
```

- Apply each text edit together with its record. `b2b.status` keeps its existing EC record (FI-157, O). `national[0]` has no record (row 12 rejected).
- `STATUS_TYPE.FI` is already `'O'`; set `STATUS_CHECKED.FI = '2026-12-09'`.
- `PORTALS.FI` and `PORTAL_CHECK.FI = 'S'`: section G. Legal rows: section F (inline, no `verified.js` entry). Product record: section G.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| FI-157 | `b2b.status` | Stands. EC text "There is no business-to-business (B2B) mandate." (table says PARTIAL; use the text). |
| FI-167 | `simplified` | Stands. AVL § 209 f: "loppusummaltaan enintään 400 euron suuruiset laskut". |
| FI-979 / 980 | `fi.main`, `fi.content` | Stand. |
| FI-156 | `standardRate` | Stands. AVL § 84: 25.5%. |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 12 | FI-161, 163, 165, 168, 170, 1279, 1280, 1281, 1282, 1284, 1285, 1286 |
| CLEARED WITH EDIT | 21 | FI-158, 159, 160, 162, 164, 166, 171, 172, 173, 981, 982, 983, 984, 985, 986, 987, 988, 989, 990, 1184, 1283 |
| REJECTED | 1 | FI-169 |
| NOT YET CHECKED | 0 | none |

12 + 21 + 1 = 34 in-scope ledger items.

Evidence: 12 cleared are all O. Of the 21 edits, 16 are O (FI-158, 162, 164, 166, 173, 981 to 990, 1283) and 5 are S (FI-159 S-p, 160 S-p, 171 S-q title, 172 S-q title, 1184 S-q title).

**FI verified: 12 cleared (12 O, 0 S), 21 cleared with edit (16 O, 5 S), 1 rejected, 0 still not yet checked.**

Researcher findings I changed:
- FI-164: researcher CONFIRMED → edited; "accepts only e-invoices" dropped (S only); headline now gives the Act's dates.
- FI-158: researcher CONFIRMED → edited ("on request", "financial-year turnover").
- FI-159: researcher CORRECTED (S) → cleared S-p, medium; "mainly over the national network" softened to "mostly through the national e-invoice network".
- FI-160: researcher's replacement kept; "options" is now "legislative options for electronic business documents"; the brief's "2-13 March" is corrected to 2 February to 13 March.
- FI-162: researcher CORRECTED → cleared with edit, medium (the operator sentence is about B2G).
- FI-169: researcher NOT FOUND → REJECTED.
- FI-171 and 172: researcher CONFIRMED (S) → `type: 'O'` on the source line must become `'S'`.
- FI-1184: researcher CONFIRMED (S) → address changed to the registration page that the search tool lists; the landing page was not seen.
- FI-989: the "digital reporting from 1 July 2030 (Vero)" clause left out (search extract only).
- FI-983, 990: section numbers carried as read from contents order; amounts verbatim.
- FI-1283: note edited as the researcher proposed, but "§ 71 point 11" is written as "§ 71" (focus 7).

## Still open

1. **Blocked hosts** (valtiokonttori.fi, vero.fi, vm.fi, eduskunta.fi): upgrade rows 6, 7, 14, 15 and 27 from S to O when the proxy allows; read the "over 90%" sentence on its page.
2. **§ 71 point number** for passenger transport to and from abroad (label not printed next to the text), and the § 85(2) sub-section (not on the page).
3. **OVML section numbers** 36, 38, 39, and the section of the VAT-return deadline sentence; **VML § 22 a** amount.
4. **TEDB notes** in the food, restaurant and culture cells (not re-seen).
5. **Peppol authority** moves from the State Treasury to PRH on 1 January 2027 (S, bill before Parliament): the source label of row 14 will date from then.
6. **Commission page** is flagged "UNVERIFIED" in its footer and its table says B2B "PARTIAL" against its text "no B2B mandate".
