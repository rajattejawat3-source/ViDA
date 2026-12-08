# Product-rate cells, batch A: independent verification (8 December 2026)

Verifier report on docs/product-rates-batchA-research.md (80 cells: AT, BG, CY, CZ, DK, EE, FI, FR, GR, HU). I did not do the research. Nothing here is in the app yet. CTO rules 1–6 applied throughout.

**Result: 56 cleared (14 CLEARED, 42 CLEARED WITH EDIT), 24 rejected.** Any change to the proposed wording, even an added citation, counts as an edit.

## Method (all checks 2026-12-08, type O, opened by me)

- **TEDB.** My own POST to `https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch` (all member states, `dateTo` 2026/12/08), HTTP 200, about 5 MB. Saved at `scratchpad/verifyA/dl/vat_resp.json`. Page: https://ec.europa.eu/taxation_customs/tedb/#/vat-search. TEDB notes that member states supply the data.
  - Situation dates in today's data: **2026/07/01** for AT, BG, CZ, DK, EE, FI, FR and HU. **CY and EL only 2026/01/01** (all 33 CY rows and all 65 EL rows).
  - TEDB uses the key "Exempted" for every 0.0 row. AT's own "Exempted" rows say "zero tax rated", so the key alone does not show zero rate or exemption.
- **National law opened today:**
  - **AT:** UStG 1994, RIS "Fassung vom 08.12.2026". I read § 10 (version from 01.07.2026, BGBl. I Nr. 37/2026), § 6(1) Z 3 and Z 5b, § 12(3), Annex 1 (from 01.01.2026) and Annex 3 (from 01.07.2026). https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873
  - **DK:** momsloven LBK nr 209 af 27/02/2024 (status "Valid"), read through retsinformation's own `/xml` rendition: § 13, § 33, §§ 34–36 and § 37.
    - I also opened every amending act that LBK 209 lists, and read the momsloven article of each: LOV 1310/2019, 332/2024, 1473/2024, 1489/2024, 1693/2024, 1694/2024, 1695/2024, 1703/2024, 1783/2025, 763/2026 and 1001/2026. LOV 1001/2026 is the last one listed.
    - Only these change § 13(1), § 33 or § 34 in a way that matters here:
      - 332/2024 adds § 13(1) no. 23 (sales by blind persons).
      - 1693/2024 adds § 34(1) no. 22 (air) and takes air out of § 13(1) no. 15.
      - 1695/2024 changes § 13(1) no. 7 (authors and artists).
      - 1703/2024 changes § 13(1) no. 2 (social care).
      - 1783/2025 changes § 13(1) no. 3 and § 34(1) nos. 7–9.
      - 1001/2026 adds books to § 34(1) no. 18 from 1 July 2027.
    - https://www.retsinformation.dk/eli/lta/2024/209
  - **EE:** Käibemaksuseadus (KMS), RT I 30.06.2026, 129, in force 2026-10-01 to 2026-12-31. `riigiteataja.ee/akt/KMS` serves the same text today. I read the public XML used by the site's own page. I read § 15 (all of subsections 1 to 8) and § 16 (subsections 1 to 4) in full. https://www.riigiteataja.ee/akt/130062026129
  - **FI:** Arvonlisäverolaki 1501/1993, consolidated on Finlex: § 84, § 85(1) items 1–13 (introduction as in 1358/2025), and § 85 a (version 921/2024). § 85(2) is not on the page. https://www.finlex.fi/fi/lainsaadanto/1993/1501
- **Not reachable.** I did not work around any of these:
  - The proxy refused the connection (CONNECT 403) for lex.bg, nap.bg, minfin.bg, parliament.bg, e-sbirka.gov.cz, financnisprava.cz, nav.gov.hu, cylaw.org, mof.gov.cy, tax.gov.cy, et.gr, minfin.gov.gr and opendata.finlex.fi.
  - njt.hu gave an empty reply.
  - www.aade.gr answered 403 "Access Denied" (a bot check). I stopped there.
  - The Commission's VAT-rates page (taxation-customs.ec.europa.eu) only refers to TEDB and has no dated rate document.
  - So **BG, CZ, HU and FR rest on TEDB alone**. No official source confirms that the CY or GR data is current.

---

## 1. Paste-ready cells (CLEARED and CLEARED WITH EDIT)

Each line goes into the `CELLS` category named in the comment. The basis constants are those in src/products.js.

### AT Austria (8 cleared)

```js
/* food */          AT: { rate: null, basis: '', note: 'The item decides. Foods listed in Annex 3 UStG (e.g. milk, yoghurt, butter, fresh hen\'s eggs, fresh and frozen vegetables, certain fruit, rice, wheat flour, pasta, bread) are taxed at 4.9% from 1 July 2026 (§ 10(1a)). Other foods listed in Annex 1 (e.g. meat, fish, dairy products, cereals, bakery products) are taxed at 10% (§ 10(2) Z 1 lit. a). Goods listed in Annex 2, such as livestock and live plants, are taxed at 13%.' },
/* restaurant */    AT: { rate: 10, basis: REDUCED, note: 'Applies to food and drinks listed in Annex 1 UStG (§ 10(2) Z 1 lit. b).' },
/* books */         AT: { rate: 10, basis: REDUCED, note: 'Printed books, newspapers and other periodicals (Annex 1 Z 33 UStG), and electronic publications that do not consist wholly or mainly of video or music content and do not serve advertising purposes (§ 10(2) Z 9).' },
/* medicines */     AT: { rate: 10, basis: REDUCED, note: 'Medicines (Annex 1 Z 34 UStG). Contraceptives and feminine hygiene products are zero-rated (0% with the right to deduct: § 6(1) Z 5b with § 12(3); TEDB: since 1 January 2026).' },
/* air */           AT: { rate: null, basis: '', note: 'Domestic air passenger transport is taxed at 13% (§ 10(3) Z 9 UStG). Cross-border passenger transport by aircraft is zero-rated (0% with the right to deduct: § 6(1) Z 3 lit. d with § 12(3)).' },
/* transport */     AT: { rate: 10, basis: REDUCED, note: 'Passenger transport by all means other than aircraft (§ 10(2) Z 6 UStG). Cross-border passenger transport by rail and ship is zero-rated (0% with the right to deduct: § 6(1) Z 3 lit. d with § 12(3)), except on Lake Constance.' },
/* accommodation */ AT: { rate: 10, basis: REDUCED, note: 'Includes a customary breakfast where its price is included in the accommodation charge (§ 10(2) Z 3 lit. c UStG). Camping pitches are also taxed at 10% (lit. d).' },
/* culture */       AT: { rate: 13, basis: REDUCED, note: 'Theatres, music and singing performances, museums, botanical and zoological gardens and nature parks, unless exempt under § 6(1) Z 24 or 25 UStG (§ 10(3) Z 6). Film screenings and circus performances are also taxed at 13% (§ 10(3) Z 7 and 8).' },
```

### BG Bulgaria (3 cleared)

```js
/* food */          BG: { rate: null, basis: '', note: 'Foods suitable for babies or small children, specialised milk formulas and dietetic foods for special medical purposes intended for infants are taxed at 9%.' },
/* books */         BG: { rate: 9, basis: REDUCED, note: 'Books, newspapers and periodicals on a physical medium or supplied electronically, except publications wholly or mainly for advertising or of video or audio-music content.' },
/* accommodation */ BG: { rate: 9, basis: REDUCED, note: 'Hotels and similar establishments, holiday accommodation and places for camping or caravans.' },
```

### CZ Czechia (6 cleared)

```js
/* food */          CZ: { rate: 12, basis: REDUCED, note: 'Beverages and water are excluded, except selected drinks: milk and liquid milk products and plant-based milk alternatives.' },
/* restaurant */    CZ: { rate: 12, basis: REDUCED, note: 'Serving beverages is excluded, except drinking water and selected drinks (milk and liquid milk products, plant-based milk alternatives).' },
/* medicines */     CZ: { rate: 12, basis: REDUCED },
/* transport */     CZ: { rate: null, basis: '', note: 'Mass land and waterway passenger transport and passenger transport by ski lifts are taxed at 12%.' },
/* accommodation */ CZ: { rate: 12, basis: REDUCED },
/* culture */       CZ: { rate: 12, basis: REDUCED, note: 'Also botanical gardens, nature reserves and national parks.' },
```

### DK Denmark (8 cleared)

```js
/* food */          DK: { rate: 25, basis: STANDARD, note: 'No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
/* restaurant */    DK: { rate: 25, basis: STANDARD, note: 'No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
/* books */         DK: { rate: null, basis: '', note: 'Newspapers, including electronically supplied newspapers, normally published at least once a month are zero-rated (momsloven § 34(1) no. 18). Books, including electronically supplied books: zero-rated from 1 July 2027 (LOV 1001/2026).' },
/* medicines */     DK: { rate: 25, basis: STANDARD, note: 'No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
/* air */           DK: { rate: 0, basis: 'Zero rate (0% with the right to deduct)', note: 'Air passenger transport, transport of passengers\' accompanying belongings and services supplied in connection with it (momsloven § 34(1) no. 22, since 1 January 2025).' },
/* transport */     DK: { rate: null, basis: '', note: 'Passenger transport is exempt (no VAT, no right to deduct) (momsloven § 13(1) no. 15). For transport to or from abroad, the carrier may deduct input VAT (§ 37(8)). The exemption does not cover air transport, which is zero-rated (§ 34(1) no. 22), or commercial bus passenger transport other than scheduled routes; TEDB: tourist buses and similar vehicles are taxed at the standard rate.' },
/* accommodation */ DK: { rate: 25, basis: STANDARD, note: 'Hotel rooms, rooms let for less than 1 month and camping pitches are excluded from the letting exemption (momsloven § 13(1) no. 8). No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
/* culture */       DK: { rate: null, basis: '', note: 'Cultural activities such as libraries, museums and zoos are exempt (no VAT, no right to deduct) (momsloven § 13(1) no. 6). The exemption does not cover cinema and theatre performances, concerts and the like; these are taxed at 25%. No reduced rate for this category in momsloven (LBK 209/2024, as amended up to LOV 1001/2026) § 33 and § 34, read in full on 8 December 2026.' },
```

### EE Estonia (8 cleared)

```js
/* food */          EE: { rate: 24, basis: STANDARD, note: 'No reduced rate for this category in the Value Added Tax Act (KMS, RT I 30.06.2026, 129) § 15, read in full on 8 December 2026.' },
/* restaurant */    EE: { rate: 24, basis: STANDARD, note: 'No reduced rate for this category in the Value Added Tax Act (KMS, RT I 30.06.2026, 129) § 15, read in full on 8 December 2026.' },
/* books */         EE: { rate: 9, basis: REDUCED, note: 'Books and educational literature, physical or electronic (KMS § 15(2) p 1). Press publications, physical or electronic, are also taxed at 9%, except those mainly publishing advertising or private advertisements, or with mainly erotic, pornographic, video or music content (p 5).' },
/* medicines */     EE: { rate: 9, basis: REDUCED, note: 'Medicines named in the list set by regulation, plus contraceptives (KMS § 15(2) p 2).' },
/* air */           EE: { rate: null, basis: '', note: 'Passenger transport in Estonia that is part of an international journey, including passengers\' personal luggage and vehicles, is taxed at 0% (KMS § 15(4) p 13).' },
/* transport */     EE: { rate: null, basis: '', note: 'Passenger transport in Estonia that is part of an international journey is taxed at 0% (KMS § 15(4) p 13). Transport of sick, injured or disabled persons in vehicles adapted for the purpose is exempt (§ 16(1) p 7).' },
/* accommodation */ EE: { rate: 13, basis: REDUCED, note: 'Accommodation, or accommodation with breakfast. Other goods and services supplied with it are excluded (KMS § 15(1¹)).' },
/* culture */       EE: { rate: 24, basis: STANDARD, note: 'No reduced rate for this category in the Value Added Tax Act (KMS, RT I 30.06.2026, 129) § 15, read in full on 8 December 2026.' },
```

### FI Finland (8 cleared)

```js
/* food */          FI: { rate: 13.5, basis: REDUCED, note: 'Live animals and tap water are excluded (TEDB).' },
/* restaurant */    FI: { rate: 13.5, basis: REDUCED, note: 'Alcoholic drinks are excluded (TEDB).' },
/* books */         FI: { rate: 13.5, basis: REDUCED, note: 'Physical and electronic books (§ 85(1) 7). Newspapers and periodicals are taxed at 10% (§ 85 a).' },
/* medicines */     FI: { rate: 13.5, basis: REDUCED, note: 'Medicines within the meaning of the Medicines Act. Also feminine sanitary protection, incontinence products and baby nappies (§ 85(1) 6).' },
/* air */           FI: { rate: null, basis: '', note: 'Passenger transport is taxed at 13.5% (§ 85(1) 4). TEDB describes the reduced rate as applying to domestic transport.' },
/* transport */     FI: { rate: 13.5, basis: REDUCED },
/* accommodation */ FI: { rate: 13.5, basis: REDUCED, note: 'Includes the right to use a guest harbour (§ 85(1) 5).' },
/* culture */       FI: { rate: 13.5, basis: REDUCED, note: 'Includes amusement-park rides. Admission organised by non-profit or public bodies is usually exempt or outside the scope of VAT (TEDB).' },
```

### FR France (8 cleared; rule 6 re-confirmation against today's TEDB)

```js
/* food */          FR: { rate: null, basis: '', note: 'The item decides: foodstuffs are taxed at 5.5% (CGI art. 278-0 bis A, 1°), but confectionery, certain products containing chocolate or cocoa, margarines and vegetable fats, and caviar are taxed at the normal rate of 20%.' },
/* restaurant */    FR: { rate: 10, basis: REDUCED, note: 'Alcoholic drinks are excluded from the 10% rate (CGI art. 279 m).' },
/* books */         FR: { rate: 5.5, basis: REDUCED, note: 'Paper and electronic (CGI art. 278-0 bis A, 3°). Newspapers (art. 298 septies) and periodicals of general interest with a direct connection to current affairs are taxed at 2.1%.' },
/* medicines */     FR: { rate: null, basis: '', note: 'Reimbursed medicines are taxed at 2.1% (CGI art. 281 octies) and non-reimbursed medicines at 10% (art. 278 quater).' },
/* air */           FR: { rate: null, basis: '', note: 'Passenger transport is taxed at 10% (CGI art. 279 b quater). TEDB has no separate row for air transport.' },
/* transport */     FR: { rate: 10, basis: REDUCED },
/* accommodation */ FR: { rate: 10, basis: REDUCED },
/* culture */       FR: { rate: null, basis: '', note: 'Shows, theatres, circuses, concerts, cinemas and zoos are taxed at 5.5% (CGI art. 278-0 bis F, G, L and O). Exhibitions and cultural sites are taxed at 10% (art. 279 b nonies).' },
```

### HU Hungary (7 cleared)

```js
/* food */          HU: { rate: null, basis: '', note: 'The item decides: milk, birds\' eggs, meat of domestic swine, bovines, poultry, sheep and goats (fresh, chilled or frozen) and fish are taxed at 5%. Some dairy and cereal products, such as flavoured milk and cheese-based desserts, are taxed at 18%.' },
/* restaurant */    HU: { rate: 5, basis: REDUCED, note: 'Meals and food in restaurants, and non-alcoholic drinks prepared on site.' },
/* books */         HU: { rate: 5, basis: REDUCED, note: 'Books and sheet music (including on any physical medium), and periodicals and other newspapers published at least once a year.' },
/* medicines */     HU: { rate: 5, basis: REDUCED, note: 'Human medicines only. Veterinary products are taxed at the standard rate.' },
/* transport */     HU: { rate: null, basis: '', note: 'Hop-on hop-off guided city bus tours (scheduled transport) are taxed at 5% if the provider ensures electronic payment.' },
/* accommodation */ HU: { rate: 5, basis: REDUCED },
/* culture */       HU: { rate: null, basis: '', note: 'Entrance to open-air festivals is taxed at 18%.' },
```

---

## 2. Verdict per cleared cell and source record

Verdict key: **C** = CLEARED, **E** = CLEARED WITH EDIT. What changed from Research's proposal:

- **AT:**
  - food E: the Annex 2 sentence now uses TEDB's wording; examples added from Annex 3.
  - restaurant E: the inferred "drinks at 20%" part is removed (rule 4).
  - books E: the scope of the electronic exclusion is corrected to § 10(2) Z 9.
  - medicines E: legal basis added (§ 6(1) Z 5b with § 12(3)).
  - air E: rate 13 becomes null. I opened § 6(1) Z 3 lit. d: cross-border air transport is exempt with the right to deduct (§ 12(3) last sentence, lit. a).
  - transport E: the cross-border rule comes from the law and covers rail and ship, not rail only.
  - accommodation E: wording follows the law.
  - culture E: the "unless exempt" condition applies only to Z 6; zoos are named in the law as zoological gardens.
- **BG:**
  - food E: the inferred "other food 20%" is removed.
  - books E, accommodation E: wording follows the TEDB comment.
- **CZ:**
  - food E: the inferred part is removed.
  - restaurant E: wording follows the TEDB comment.
  - medicines C, accommodation C, culture C.
  - transport E: the inferred taxi part is removed. The cross-border 0% part is also removed, because TEDB's key "Exempted" does not show whether it is a zero rate or an exemption (rule 5).
- **DK:**
  - food, restaurant, medicines E: rule-2 note; the "INFERRED" label is removed.
  - books E: no 25% until 30 June 2027, because the act does not state it (rule 5).
  - air E: exact basis text.
  - transport E: § 37(8) and the air carve-out (LOV 1693/2024) added.
  - accommodation E: rule-2 note added.
  - culture E: rule-2 note added.
- **EE:**
  - food, restaurant, culture E: rule-2 note.
  - books E: exclusion wording follows § 15(2) p 5.
  - medicines E: citation added.
  - air E, transport E: the inferred 24% is removed.
  - accommodation E: citation added.
- **FI:**
  - food E: the process remark about § 85(2) is removed.
  - air E: the process remark is removed.
  - books E, medicines E, accommodation E: § 85 citations added.
  - restaurant, transport, culture C.
- **FR:**
  - food E: "most" and "non-alcoholic drinks" are removed (not stated by TEDB).
  - books E: art. 298 septies is attributed to newspapers only.
  - restaurant, medicines, air, transport, accommodation, culture C. Every quoted TEDB comment is present today, word for word, at situation 2026/07/01.
- **HU:**
  - food E: the inferred 27% is removed and the 5% items are listed as in TEDB.
  - books E: the daily-newspaper 0% is removed (rule 5: key "Exempted" only).
  - transport E, culture E: the inferred 27% is removed.
  - restaurant E: wording follows the TEDB comment.
  - medicines, accommodation C.

```js
const T = 'https://ec.europa.eu/taxation_customs/tedb/#/vat-search';
const AT = 'https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873';
const DK = 'https://www.retsinformation.dk/eli/lta/2024/209';
const EE = 'https://www.riigiteataja.ee/akt/130062026129';
const FI = 'https://www.finlex.fi/fi/lainsaadanto/1993/1501';
const RECORDS = [
  { cat: 'food', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'books', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'medicines', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'air', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'transport', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'culture', state: 'AT', type: 'O', url: AT, checked: '2026-12-08' },
  { cat: 'food', state: 'BG', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'books', state: 'BG', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'BG', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'food', state: 'CZ', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'CZ', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'medicines', state: 'CZ', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'transport', state: 'CZ', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'CZ', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'culture', state: 'CZ', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'food', state: 'DK', type: 'O', url: DK, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'DK', type: 'O', url: DK, checked: '2026-12-08' },
  { cat: 'books', state: 'DK', type: 'O', url: 'https://www.retsinformation.dk/eli/lta/2026/1001', checked: '2026-12-08' },
  { cat: 'medicines', state: 'DK', type: 'O', url: DK, checked: '2026-12-08' },
  { cat: 'air', state: 'DK', type: 'O', url: 'https://www.retsinformation.dk/eli/lta/2024/1693', checked: '2026-12-08' },
  { cat: 'transport', state: 'DK', type: 'O', url: DK, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'DK', type: 'O', url: DK, checked: '2026-12-08' },
  { cat: 'culture', state: 'DK', type: 'O', url: DK, checked: '2026-12-08' },
  { cat: 'food', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'books', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'medicines', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'air', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'transport', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'culture', state: 'EE', type: 'O', url: EE, checked: '2026-12-08' },
  { cat: 'food', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'books', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'medicines', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'air', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'transport', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'culture', state: 'FI', type: 'O', url: FI, checked: '2026-12-08' },
  { cat: 'food', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'books', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'medicines', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'air', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'transport', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'culture', state: 'FR', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'food', state: 'HU', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'restaurant', state: 'HU', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'books', state: 'HU', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'medicines', state: 'HU', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'transport', state: 'HU', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'accommodation', state: 'HU', type: 'O', url: T, checked: '2026-12-08' },
  { cat: 'culture', state: 'HU', type: 'O', url: T, checked: '2026-12-08' },
];
```

Supporting data for the TEDB-based cells (FI, FR and DK also cross-checked): every rate above is in today's TEDB pull at situation 2026/07/01. The AT medicines 10% and transport 10% have **no** TEDB row; they rest on UStG Annex 1 Z 34 and § 10(2) Z 6, which prevail. DK has TEDB rows only for its exemptions (transport, culture).

---

## 3. Rejected cells (24)

| Cell | Reason |
|---|---|
| BG restaurant, BG medicines, BG air, BG transport, BG culture | Rule 1: pure inference ("no TEDB row, so 20%"). ЗДДС not reachable (lex.bg, nap.bg, minfin.bg, parliament.bg refused by proxy). |
| CY food, restaurant, books, medicines, air, transport, accommodation, culture (8) | Rule 3: TEDB shows only situationOn 2026/01/01 for CY. No other official source could be opened (cylaw.org, mof.gov.cy, tax.gov.cy refused). CY air is also a pure inference (rule 1), and the CY food note names a 0% measure "until 31/12/2026" that could not be checked as current. |
| GR food, restaurant, books, medicines, air, transport, accommodation, culture (8) | Rule 3: TEDB (EL) shows only situationOn 2026/01/01. aade.gr returned a bot-check 403 (not worked around); et.gr and minfin.gov.gr refused. |
| CZ books | Rule 5: the only source is TEDB, a 0.0 row with the key "Exempted" and no wording that says zero rate or exemption. The same key covers zero-rated supplies elsewhere in TEDB (AT). The basis cannot be decided, and the VAT Act (e-sbirka.gov.cz) was not reachable. The 12% for newspapers and periodicals is in TEDB and could be offered as a separate fact-only cell once the books basis is settled. |
| CZ air | Domestic flights at 21% is a pure inference (rule 1). The only quoted part is the TEDB 0% "Exempted" row for cross-border transport, and its basis cannot be decided (rule 5). Nothing remains. |
| HU air | Rule 1: pure inference (no TEDB air row; 27% derived). njt.hu not reachable. |

## 4. Points for the team

1. **EE:** the KMS version read is in force until 31 December 2026. The EE cells must be re-checked against the version in force from 1 January 2027.
2. **DK books:** from 1 July 2027 the cell should become `{ rate: 0, basis: 'Zero rate (0% with the right to deduct)' }`. Diary this.
3. **AT:** RIS shows § 10 last changed by BGBl. I Nr. 37/2026 (in force 01.07.2026), and TEDB agrees on 4.9%, 10% and 13%.
4. **FI § 85(2)** is still not on the Finlex page. The food and restaurant exclusions rest on TEDB comments, which the notes cite.
5. **Fact-only cells with no headline rate after the edits:** EE air, CZ transport, HU transport and HU culture now carry only the quoted part. They are correct but partial. The team may prefer to hold them until national law can be opened.
