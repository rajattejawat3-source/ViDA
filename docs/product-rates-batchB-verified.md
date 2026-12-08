# Product rates, batch B: independent verification (IE, LT, LU, LV, MT, PT, RO, SE, SI, SK)

Date: 8 December 2026. Verifier: independent check of docs/product-rates-batchB-research.md. I did not do the research. Nothing in `src/products.js` was changed.

## Result

**80 cells: 63 cleared (47 CLEARED, 16 CLEARED WITH EDIT), 17 rejected.**

| State | Cleared | With edit (included in cleared) | Rejected |
|---|---|---|---|
| IE | 8 | 5 (restaurant, books, medicines; air and transport format only) | 0 |
| LT | 6 | 0 | 2 (food, restaurant) |
| LU | 7 | 1 (transport) | 1 (air) |
| LV | 7 | 2 (transport; culture format only) | 1 (restaurant) |
| MT | 7 | 3 (medicines, air, transport) | 1 (restaurant) |
| PT | 0 | 0 | 8 (all) |
| RO | 6 | 0 | 2 (air, transport) |
| SE | 8 | 3 (food, medicines, transport) | 0 |
| SI | 8 | 2 (air, transport) | 0 |
| SK | 6 | 0 | 2 (air, transport) |

CLEARED WITH EDIT cells (16): IE restaurant, IE books, IE medicines, IE air, IE transport; LU transport; LV transport, LV culture; MT medicines, MT air, MT transport; SE food, SE medicines, SE transport; SI air, SI transport. Three of these are format-only: IE air and IE transport (basis "exempt" becomes `''` and the citation is written out) and LV culture (basis "exempt" becomes `''`). The full list with reasons is in section 3.

## Method

- **TEDB (type O):** I sent my own VAT Search request today: POST `https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch`, all member states (1–28, 30), `dateFrom` null, `dateTo` 2026/12/08. HTTP 200, valid JSON, 58 result groups. Every row for IE, LT, LU, LV, MT, RO, SE, SI and SK shows `situationOn` **2026/07/01**. Every PT row shows **2026/01/01**. Page: https://ec.europa.eu/taxation_customs/tedb/#/vat-search
- **National law opened today (type O, curl with the default user agent):**
  - IE: VAT Consolidation Act 2010, revised, "Updated to 1 August 2026" (HTTP 200). s.46(1)(cb) note F106: "Substituted (1.07.2026) by Finance Act 2025 (18/2025), s. 71".
  - LV: Pievienotās vērtības nodokļa likums, likumi.lv (HTTP 200), status "spēkā esošs"; s.42 note "… 03.12.2025. likumu, kas stājas spēkā 01.01.2026".
  - MT: VAT Act Cap. 406 PDF (HTTP 200), amended up to "Act III of 2026 and Legal Notice 75 and 86 of 2026"; Eighth Schedule last amended "III.2026.71".
  - SE: Mervärdesskattelag (2023:200), riksdagen.se (HTTP 200), "Ändrad: t.o.m. SFS 2026:1918".
- **Not reachable (no workaround tried):** e-seimas.lrs.lt (HTTP 403, Cloudflare page); diariodarepublica.pt (returns only "JavaScript is required"); info.portaldasfinancas.gov.pt and pgdlisboa.pt (proxy refused, HTTP 403); vmi.lt, vid.gov.lv, cfr.gov.mt, mfsr.sk, static.anaf.ro, fu.gov.si, pfr.gov.lu (no connection, HTTP 000). So LT, LU, RO, SI and SK rest on TEDB only, and no source states the rate for the inferred cells.
- No search extracts were used. Every cleared cell is type O.
- Basis: the products.js constants `REDUCED`, `SUPER_REDUCED`, `STANDARD`; `''` for cells with rate null, and for zero-rated or exempt cells, as in the existing CELLS.

---

## 1. Paste-ready CELLS blocks (cleared cells only)

### IE (VAT Consolidation Act 2010, updated to 1 August 2026, and TEDB)

```js
food: {
  IE: { rate: null, basis: '', note: 'The item decides. Basic foods such as bread, milk, meat, fruit and vegetables are zero-rated. Some bakery products and food supplements are taxed at 13.5%. Certain other foods (e.g. confectionery) are taxed at 23%. Hot food and catering are taxed at 9%.' },
},
restaurant: {
  IE: { rate: 9, basis: REDUCED, note: 'Since 1 July 2026. Excluded: alcoholic drinks, and drinking water, soft drinks and similar cold drinks. Fruit juices, tea and coffee are not excluded.' },
},
books: {
  IE: { rate: null, basis: '', note: 'The item decides. Printed books, newspapers and audiobooks on physical media are zero-rated. The electronic supply of books (e-books), newspapers and audiobooks is also zero-rated under the VAT Consolidation Act 2010 (Sch. 2 para 9A). Periodicals, brochures and catalogues are taxed at 9%.' },
},
medicines: {
  IE: { rate: null, basis: '', note: 'The item decides. Medicine for human oral use, and non-oral hormone and nicotine replacement therapy, are zero-rated. Non-oral contraceptive products are taxed at 13.5%. Other non-oral medicines are taxed at 23%.' },
},
air: {
  IE: { rate: null, basis: '', note: 'Passenger transport is exempt (VAT Consolidation Act 2010, Sch. 1 para 14(3)).' },
},
transport: {
  IE: { rate: null, basis: '', note: 'Passenger transport is exempt (VAT Consolidation Act 2010, Sch. 1 para 14(3)).' },
},
accommodation: {
  IE: { rate: 13.5, basis: REDUCED, note: 'Holiday or guest accommodation in hotels, guesthouses, houses, apartments, caravan parks and camping sites.' },
},
culture: {
  IE: { rate: 13.5, basis: REDUCED, note: 'Cinemas, live theatre and music (dances excluded), museums, exhibitions, fairgrounds and amusement parks.' },
},
```

### LT (TEDB only, situation 2026/07/01)

```js
books: {
  LT: { rate: 5, basis: REDUCED, note: 'Printed and electronic books, newspapers and periodicals. Erotic or violent publications, and publications that do not comply with professional ethics, are excluded from the newspaper and periodical rows.' },
},
medicines: {
  LT: { rate: null, basis: '', note: '5% applies to medicines fully or partly reimbursed by the Compulsory Health Insurance Fund and to all non-reimbursed prescription medicines. TEDB does not give the rate for non-prescription medicines.' },
},
air: {
  LT: { rate: null, basis: '', note: 'Domestic scheduled flights on established regular routes are taxed at 12%. TEDB does not show how international flights are treated.' },
},
transport: {
  LT: { rate: null, basis: '', note: '12% applies only to established domestic regular routes (rail, urban and suburban scheduled road, ferries). TEDB does not cover taxis and non-regular services.' },
},
accommodation: {
  LT: { rate: 12, basis: REDUCED, note: 'Accommodation as defined in the Law on Tourism.' },
},
culture: {
  LT: { rate: 12, basis: REDUCED, note: 'Services of non-profit legal entities may be exempt.' },
},
```

### LU (TEDB only, situation 2026/07/01)

```js
food: {
  LU: { rate: null, basis: '', note: 'Most foodstuffs are taxed at 3%. TEDB lists the qualifying goods by CN code (meat, fish, dairy, eggs, vegetables, fruit, cereals and flour, oils and fats, preparations, non-sweetened water). Goods not on those lists are not shown, so the item decides.' },
},
restaurant: {
  LU: { rate: 3, basis: SUPER_REDUCED, note: 'Alcoholic drinks are excluded.' },
},
books: {
  LU: { rate: 3, basis: SUPER_REDUCED, note: 'Paper and electronic. Material with predominantly adult content is excluded.' },
},
medicines: {
  LU: { rate: 3, basis: SUPER_REDUCED, note: 'Proprietary and ready-made medicinal products, pharmaceutical preparations and contraceptives.' },
},
transport: {
  LU: { rate: 3, basis: SUPER_REDUCED, note: 'Applies where departure and arrival are both in Luxembourg. For rail, taxi and coach journeys that start or end outside Luxembourg, the part within Luxembourg is exempt.' },
},
accommodation: {
  LU: { rate: 3, basis: SUPER_REDUCED, note: 'Hotels, holiday accommodation and camping.' },
},
culture: {
  LU: { rate: 3, basis: SUPER_REDUCED, note: 'Live streaming is excluded.' },
},
```

### LV (VAT Law, consolidated text in force from 01.01.2026, and TEDB)

```js
food: {
  LV: { rate: null, basis: '', note: 'The item decides. 12% applies to fresh fruit, berries and vegetables (Annex 1, not heat-treated, frozen, salted or dried), to bread, milk, poultry meat and eggs (Annex 2), and to specialised infant food. Other food: no reduced rate in s.42.' },
},
books: {
  LV: { rate: 5, basis: REDUCED, note: 'Printed and electronic books, newspapers and periodicals, in Latvian, Latgalian, Livonian, or an official language of the EU, EEA, Switzerland, an EU candidate country or the OECD. Erotic or pornographic material, advertising, and mainly audiovisual or music content are excluded.' },
},
medicines: {
  LV: { rate: 12, basis: REDUCED, note: 'Medicines registered centrally by the EMA, on the Latvian register, authorised by the State Agency of Medicines, or not requiring registration.' },
},
air: {
  LV: { rate: null, basis: '', note: 'Domestic scheduled passenger transport is taxed at 12%. International routes are taxed at 0%.' },
},
transport: {
  LV: { rate: null, basis: '', note: 'Scheduled domestic passenger transport is taxed at 12% (s.42(4)) and international routes at 0% (s.46(3)). The rate for non-scheduled services such as taxis has not been source-checked.' },
},
accommodation: {
  LV: { rate: 12, basis: REDUCED, note: 'Accommodation in tourist accommodation establishments.' },
},
culture: {
  LV: { rate: null, basis: '', note: 'Theatre and circus performances, concerts, children\'s and amateur events, and visits to state-recognised museums, exhibitions, zoos and botanical gardens are exempt. Cinemas are not listed.' },
},
```

### MT (VAT Act Cap. 406, amended to Act III of 2026, and TEDB)

```js
food: {
  MT: { rate: null, basis: '', note: 'The item decides. Food for human consumption is exempt with credit (in effect 0%), but not food supplied in the course of catering. Some listed confectionery and similar items are taxed at 5%.' },
},
books: {
  MT: { rate: 5, basis: REDUCED, note: 'Printed matter in CN Chapter 49 (with exclusions), books on physical media, and e-books and audiobooks. Advertising, and mainly video or music content, are excluded.' },
},
medicines: {
  MT: { rate: 0, basis: '', note: 'Pharmaceutical goods (mainly CN Chapter 30) are exempt with credit, in effect 0%. Some medical accessories, such as goods under CN 3005 and 3006, are taxed at 5%.' },
},
air: {
  MT: { rate: null, basis: '', note: 'International passenger transport is exempt with credit (in effect 0%). Domestic flights are not in the exempt list; their rate has not been source-checked.' },
},
transport: {
  MT: { rate: null, basis: '', note: 'The item decides. Scheduled bus services, scheduled inter-island sea transport, school and worker transport, and public lifts are exempt with credit (in effect 0%). The rate for taxis and other services has not been source-checked.' },
},
accommodation: {
  MT: { rate: 7, basis: REDUCED, note: 'Only accommodation that must be licensed under the Malta Travel and Tourism Services Act. Where other goods or services are in the price, 80% of the price is taxed at 7%.' },
},
culture: {
  MT: { rate: 5, basis: REDUCED, note: 'Museums, art exhibitions, concerts and theatres only. Online performances are excluded.' },
},
```

### PT

No cleared cells (see section 2).

### RO (TEDB only, situation 2026/07/01)

```js
food: {
  RO: { rate: 11, basis: REDUCED, note: 'Excluded: alcoholic drinks, non-alcoholic drinks of CN 2202, foods with added sugar of at least 10 g per 100 g (other than infant formula), and food supplements.' },
},
restaurant: {
  RO: { rate: 11, basis: REDUCED, note: 'Alcoholic drinks and CN 2202 drinks are excluded.' },
},
books: {
  RO: { rate: 11, basis: REDUCED, note: 'Paper and electronic, including school textbooks, newspapers and magazines. Mainly video, music or advertising content is excluded.' },
},
medicines: {
  RO: { rate: 11, basis: REDUCED, note: 'Medicines for human use.' },
},
accommodation: {
  RO: { rate: 11, basis: REDUCED, note: 'Hotel and similar accommodation, including camping sites.' },
},
culture: {
  RO: { rate: null, basis: '', note: '11% applies to castles, museums, memorial houses, monuments, and zoological and botanical gardens. TEDB does not show the rate for concerts, theatres or cinemas.' },
},
```

### SE (Mervärdesskattelag 2023:200, amended to SFS 2026:1918, and TEDB)

```js
food: {
  SE: { rate: 6, basis: REDUCED, note: 'Temporary rate: 6% until 31 December 2027; from 1 January 2028 food is taxed at 12% (ML 9 kap. 19 § and 3 §). Tap water, spirits, wine and strong beer are excluded; bottled water is included.' },
},
restaurant: {
  SE: { rate: 12, basis: REDUCED, note: 'Spirits, wine and strong beer are excluded.' },
},
books: {
  SE: { rate: 6, basis: REDUCED, note: 'Paper and electronic. Products wholly or mainly devoted to advertising are excluded.' },
},
medicines: {
  SE: { rate: null, basis: '', note: 'Supplies of medicines to hospitals and of prescription medicines are exempt with a right to deduct (ML 10 kap. 13 §, 13 kap. 10 §). The rate for other medicines has not been source-checked.' },
},
air: {
  SE: { rate: null, basis: '', note: 'Domestic flights are taxed at 6%. International passenger transport is exempt. A passenger transport counts as supplied in Sweden only if no part of it takes place in another country.' },
},
transport: {
  SE: { rate: 6, basis: REDUCED, note: 'Transport where the journey is only of minor importance is excluded. International passenger transport is exempt.' },
},
accommodation: {
  SE: { rate: 12, basis: REDUCED, note: 'Room letting in hotels and similar businesses, and camping sites.' },
},
culture: {
  SE: { rate: 6, basis: REDUCED, note: 'Concerts, circus, theatre, opera, ballet, dance events and zoos. Museum services are 6% unless exempt (publicly run or supported museums). Cinemas and amusement parks are taxed at 25%.' },
},
```

### SI (TEDB only, situation 2026/07/01)

```js
food: {
  SI: { rate: 9.5, basis: REDUCED, note: 'Some CN items are excluded, e.g. drinks of CN 2202 with added sugar or sweeteners, and sugar syrups and preparations for making drinks.' },
},
restaurant: {
  SI: { rate: 9.5, basis: REDUCED, note: 'Preparation of meals only. Alcoholic and non-alcoholic drinks are excluded.' },
},
books: {
  SI: { rate: 5, basis: REDUCED, note: 'Paper and electronic. Material with more than 50% advertising, and music, film and games content, are excluded.' },
},
medicines: {
  SI: { rate: 9.5, basis: REDUCED, note: 'Some exceptions are listed in Art. 49 of the Implementing Rules.' },
},
air: {
  SI: { rate: null, basis: '', note: 'TEDB lists air transport under the 9.5% passenger-transport rate. The treatment of international flights has not been source-checked.' },
},
transport: {
  SI: { rate: 9.5, basis: REDUCED, note: 'Rail, other land and water transport. The treatment of international journeys has not been source-checked.' },
},
accommodation: {
  SI: { rate: 9.5, basis: REDUCED },
},
culture: {
  SI: { rate: 9.5, basis: REDUCED },
},
```

### SK (TEDB only, situation 2026/07/01)

```js
food: {
  SK: { rate: null, basis: '', note: 'The item decides. Selected items in Annex 7 (e.g. fresh or chilled meat and fish, milk, butter, bread) are taxed at 5%. Other foods are taxed at 19%. Selected foods with high sugar or salt content are taxed at 23%.' },
},
restaurant: {
  SK: { rate: 5, basis: REDUCED, note: 'Food only. Non-alcoholic drinks are taxed at 19% and alcoholic drinks at 23%.' },
},
books: {
  SK: { rate: 5, basis: REDUCED, note: 'Printed books, online books, and newspapers appearing at least four times a week. Products with more than 50% advertising are excluded. TEDB does not show the rate for other periodicals.' },
},
medicines: {
  SK: { rate: null, basis: '', note: '5% applies to the items in the exhaustive list in Annex 7 (CN Chapter 30 among them). TEDB does not give the rate for medicines outside the list.' },
},
accommodation: {
  SK: { rate: 5, basis: REDUCED, note: 'Accommodation as defined in Annex 7a (NACE 55).' },
},
culture: {
  SK: { rate: 5, basis: REDUCED, note: 'Theatre, puppet theatre, opera, ballet, musicals and similar performances, and museums. TEDB does not show the rate for cinemas.' },
},
```

### Record list (63 cleared cells)

```js
const TEDB = 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search';
const IE_ACT = 'https://revisedacts.lawreform.ie/eli/2010/act/31/revised/en/html';
const LV_LAW = 'https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums';
const MT_ACT = 'https://legislation.mt/eli/cap/406/eng/pdf';
const SE_ML = 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/';

const RECORDS = [
  // IE: Act opened; TEDB also checked for every IE cell (food, medicines 23%, restaurant date)
  { cat: 'food', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  { cat: 'books', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  { cat: 'medicines', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  { cat: 'air', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  { cat: 'transport', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  { cat: 'culture', state: 'IE', type: 'O', url: IE_ACT, checked: '2026-12-08' },
  // LT: TEDB only
  { cat: 'books', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'medicines', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'air', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'transport', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'culture', state: 'LT', type: 'O', url: TEDB, checked: '2026-12-08' },
  // LU: TEDB only
  { cat: 'food', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'books', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'medicines', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'transport', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'culture', state: 'LU', type: 'O', url: TEDB, checked: '2026-12-08' },
  // LV: law opened; TEDB agrees
  { cat: 'food', state: 'LV', type: 'O', url: LV_LAW, checked: '2026-12-08' },
  { cat: 'books', state: 'LV', type: 'O', url: LV_LAW, checked: '2026-12-08' },
  { cat: 'medicines', state: 'LV', type: 'O', url: LV_LAW, checked: '2026-12-08' },
  { cat: 'air', state: 'LV', type: 'O', url: LV_LAW, checked: '2026-12-08' },
  { cat: 'transport', state: 'LV', type: 'O', url: LV_LAW, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'LV', type: 'O', url: LV_LAW, checked: '2026-12-08' },
  { cat: 'culture', state: 'LV', type: 'O', url: LV_LAW, checked: '2026-12-08' },
  // MT: Act opened; TEDB agrees (culture "online performances" exclusion is from TEDB)
  { cat: 'food', state: 'MT', type: 'O', url: MT_ACT, checked: '2026-12-08' },
  { cat: 'books', state: 'MT', type: 'O', url: MT_ACT, checked: '2026-12-08' },
  { cat: 'medicines', state: 'MT', type: 'O', url: MT_ACT, checked: '2026-12-08' },
  { cat: 'air', state: 'MT', type: 'O', url: MT_ACT, checked: '2026-12-08' },
  { cat: 'transport', state: 'MT', type: 'O', url: MT_ACT, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'MT', type: 'O', url: MT_ACT, checked: '2026-12-08' },
  { cat: 'culture', state: 'MT', type: 'O', url: MT_ACT, checked: '2026-12-08' },
  // RO: TEDB only
  { cat: 'food', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'books', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'medicines', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'culture', state: 'RO', type: 'O', url: TEDB, checked: '2026-12-08' },
  // SE: Act opened; TEDB also used for "international passenger transport is exempt" and "cinemas and amusement parks 25%"
  { cat: 'food', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  { cat: 'books', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  { cat: 'medicines', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  { cat: 'air', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  { cat: 'transport', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  { cat: 'culture', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-08' },
  // SI: TEDB only
  { cat: 'food', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'books', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'medicines', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'air', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'transport', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'culture', state: 'SI', type: 'O', url: TEDB, checked: '2026-12-08' },
  // SK: TEDB only
  { cat: 'food', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'books', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'medicines', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08' },
  { cat: 'culture', state: 'SK', type: 'O', url: TEDB, checked: '2026-12-08' },
];
```

---

## 2. Rejected cells (17)

| Cell | Research value | Reason |
|---|---|---|
| food LT | 21 (inferred) | Inferred from the absence of a TEDB row. No source states the rate. e-seimas returns a Cloudflare 403 and vmi.lt does not connect. |
| restaurant LT | 21 (inferred) | Same as above. TEDB has no LT restaurant row. |
| air LU | null, "exempt" | TEDB's Art. 371 exemption row lists only rail (49.1), taxi (49.32.11) and coach (49.39.34) CPA codes, and the 3% row lists no air code either. No source I opened states how flights are taxed, so the note would apply a land-transport exemption to air. |
| restaurant LV | 21 (inferred) | Inferred from s.41(1)1 "ja šajā likumā nav noteikts citādi" and the absence of catering from s.42. No source states the rate for restaurants. vid.gov.lv does not connect. |
| restaurant MT | 18 (inferred) | Inferred: catering is excluded from the food exemption (5th Sch. Part One item 9) and the Eighth Schedule has no catering item. No source states the rate. cfr.gov.mt does not connect. |
| food PT | null, note | TEDB situation is 2026/01/01. No other official source confirms the rates are still current: diariodarepublica.pt needs JavaScript, and portaldasfinancas.gov.pt and pgdlisboa.pt are refused by the proxy. |
| restaurant PT | 13 | As food PT. |
| books PT | 6 | As food PT. |
| medicines PT | 6 | As food PT. |
| air PT | null, note | As food PT. |
| transport PT | 6 | As food PT. |
| accommodation PT | 6 | As food PT. |
| culture PT | not found | No PT admission row in TEDB, and the CIVA could not be opened. |
| air RO | not found | No RO passenger-transport row in TEDB; the Fiscal Code (static.anaf.ro, legislatie.just.ro) could not be opened. |
| transport RO | not found | As air RO. |
| air SK | not found | No SK passenger-transport row in TEDB; slov-lex and mfsr.sk could not be opened. 23% from absence would be an inference. |
| transport SK | not found | As air SK. |

---

## 3. Edits made to Research's cells, with evidence

1. **restaurant IE** (CLEARED WITH EDIT). Research said only alcoholic drinks are excluded. Sch. 3 para 3(1) also excludes "(c) the supply of food and drink that falls within column (1) of Part E of the food and drink table, but not including juices extracted from fruit". Part E column (1): "(a) drinking water, juice extracted from, and other drinkable products derived from fruit, vegetables, plants, grains, seeds, or pulses, and syrups, concentrates … (b) beverages other than those specified in Part A or B" (Part B = tea, coffee, cocoa in drinkable form). 9% confirmed: s.46(1)(cb), substituted 1.07.2026 by Finance Act 2025 s.71; TEDB "9% VAT from 01/07/2026".
2. **books IE** (CLEARED WITH EDIT). Followed the Act: Sch. 2 para 9A "The electronic supply of books, newspapers and audiobooks" is zero-rated (s.46(1)(b)). The note now names the Act. TEDB's own 0% row also lists "e-books"; its 9% comment on "electronically supplied books" conflicts with the Act and is not used. Periodicals: Sch. 3 paras 7(a) and 7A, 9% under s.46(1)(ca).
3. **medicines IE** (CLEARED WITH EDIT). Added: "Non-oral contraceptive products are taxed at 13.5%" (Sch. 3 para 5; TEDB 13.5 row). Sch. 2 para 11(1) confirmed. The 23% for other non-oral medicines rests on TEDB: "Non-oral pharmaceutical products are standard-rated."
4. **air IE, transport IE** (CLEARED WITH EDIT, format only). Basis "exempt" becomes `''`; the citation is written out. Sch. 1 para 14(3): "Transporting passengers and their accompanying baggage."
5. **transport LU** (CLEARED WITH EDIT). The note now follows the two TEDB comments: 3% row "Point of departure and point of arrival and transport within the national territory"; exempt row "Transport within the national territory where the point of departure or/and point of arrival is/are not within the national territory" (CPA rail, taxi, coach only).
6. **transport LV** (CLEARED WITH EDIT). The flagged inference about taxis (21%) is removed and replaced with "has not been source-checked". s.42(4) and s.46(3) confirmed.
7. **culture LV** (format only). Basis "exempt" becomes `''`. s.52(1)17 confirmed.
8. **medicines MT** (CLEARED WITH EDIT). Rate 0 kept; basis `''`, and the note says "exempt with credit, in effect 0%". 5th Sch. Part One ("Exemptions with credit") item 10; Part Five para 3(a) "Chapter 30 except for items falling under sub-headings 3001 and 3002 where the use … is not for therapeutic or prophylactic purposes; 3005 and 3006"; 8th Sch. item 4(b) "3005 and 3006" at 5%. "Dressings" replaced by the CN codes.
9. **air MT** (CLEARED WITH EDIT). The reference to an open question is removed. 5th Sch. Part One item 4(1) "The international transport of persons" confirmed. Domestic flights are not in item 4 or item 11, so their rate is marked "not source-checked".
10. **transport MT** (CLEARED WITH EDIT). The taxi inference (18%) is removed and replaced with "has not been source-checked". Item 11(a)–(e) confirmed.
11. **food SE** (CLEARED WITH EDIT). The note now states the end date. 9 kap. 19 §: "Skatt tas ut med 6 procent …", heading "/Rubriken upphör att gälla U:2028-01-01/", "/Ny beteckning 9 kap. 3 § U:2028-01-01/"; 3 § "/Träder i kraft I:2028-01-01/ Skatt tas ut med 12 procent … livsmedel". So: 6% until 31 December 2027, 12% from 1 January 2028.
12. **medicines SE** (CLEARED WITH EDIT). The 25% inference is removed. 10 kap. 13 § (hospital and prescription supplies exempt) and 13 kap. 10 § ("- 13 § om läkemedel", deduction allowed) confirmed.
13. **transport SE** (CLEARED WITH EDIT). "Treated as above" is replaced with the TEDB statement "International transports of passengers are exempted." 9 kap. 8 § confirmed.
14. **air SI** (CLEARED WITH EDIT). Rate 9.5 becomes null with a note. The TEDB 9.5% row has CPA "51 Air transport services" but no comment, so showing 9.5% for an international flight is not supported.
15. **transport SI** (CLEARED WITH EDIT). 9.5% kept; the note adds that the treatment of international journeys is not source-checked.

Cells cleared as Research wrote them were each matched against my own TEDB response and, for IE, LV, MT and SE, against the law text quoted in the research file. All quoted passages were found in the texts I downloaded today.

## 4. Points for the coordinator

- **PT** stays unverified until a current official CIVA text (Lista I/II) can be read, or TEDB publishes a PT situation of 1 July 2026 or later. Regional (Azores 16%, Madeira 22%) rates are standard regional rates only.
- **SE food:** the 6% cell goes stale on 1 January 2028. It needs a scheduled change to 12% or an end-date field.
- **IE books vs TEDB:** the Act zero-rates e-books; TEDB's 9% comment conflicts with this. The Act prevails.
- **TEDB-only states** (LT, LU, RO, SI, SK): every law site was blocked or did not connect. Their cells rest on member-state-supplied TEDB data at 2026/07/01.
