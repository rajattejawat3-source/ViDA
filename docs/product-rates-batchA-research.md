# Product-rate cells, batch A: AT, BG, CY, CZ, DK, EE, FI, FR, GR, HU (8 December 2026)

Status: researcher report, NOT verified by the Growth Leader. Nothing here is in the app.
Scope: 80 cells (8 categories x 10 states) for src/products.js CELLS. The format is `{ rate, basis, note }`. In the tables, the basis column uses the constants in products.js: REDUCED, SUPER_REDUCED and STANDARD. "zero rate" and "exempt" are written out. When the rate is null, the note carries the facts.

## Method

- **TEDB (type O).** On 2026-12-08 I sent my own POST to `https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch`. It is the same request body as gv4/vat_req.json, with "dateTo" set to 2026/12/08. The reply was HTTP 200 (about 5 MB). It is saved at `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/batchA/dl/vat_resp.json`, with one dump per state in `batchA/<CC>.txt` (Greece is `GR.txt`; TEDB uses the code `EL`). Page: https://ec.europa.eu/taxation_customs/tedb/#/vat-search. TEDB notes that member states supply the data.
  - **Situation dates:** 2026/07/01 for AT, BG, CZ, DK, EE, FI, FR and HU. **CY and EL show only 2026/01/01.** That is earlier than the required 1 July 2026, so every CY and GR cell carries this caveat (see open questions).
  - The quotes below are TEDB fields: `category` → `comments`, with the rate `value` and the `key` (for example "Reduced rate", "Super-reduced rate", "Exempted"). TEDB uses the key "Exempted" for 0.0 rows, which may be a zero rate (exempt with deduction) or an exemption.
- **National law opened today (type O):**
  - **AT:** UStG 1994, RIS "Fassung vom 08.12.2026". § 10 and Annexes 1 and 3: https://www.ris.bka.gv.at/GeltendeFassung.wxe?Abfrage=Bundesnormen&Gesetzesnummer=10004873
  - **DK:** momsloven LBK nr 209 af 27/02/2024 (https://www.retsinformation.dk/eli/lta/2024/209), plus two amending acts:
    - LOV nr 1693 af 30/12/2024 (zero rate on air passenger transport): https://www.retsinformation.dk/eli/lta/2024/1693
    - LOV nr 1001 af 17/11/2026 (zero rate on books from 1 July 2027): https://www.retsinformation.dk/eli/lta/2026/1001
    - These were read through the sites' own `/xml` renditions of the same ELI URLs.
  - **EE:** Käibemaksuseadus (KMS), consolidated text RT I 30.06.2026, 129. It is in force from 2026-10-01 to 2026-12-31. https://www.riigiteataja.ee/akt/130062026129. The text was read through the site's public XML (`/public-api/api/v1/akt/130062026129/blob-xml`), which the site's own page uses.
  - **FI:** Arvonlisäverolaki 1501/1993, consolidated. §§ 84, 85 (as amended by 1358/2025, in force 1.1.2026) and 85 a: https://www.finlex.fi/fi/lainsaadanto/1993/1501
- **Not reachable (nothing used from them):**
  - www.e-sbirka.cz redirects to e-sbirka.gov.cz, which gave no connection (proxy).
  - njt.hu gave no connection.
  - www.aade.gr answered "Access Denied" (Akamai 403). I stopped there and did not try to get around it.
  - impots.gouv.fr: there is no VAT-rate page (404s). Légifrance is not on the allowed list.
  - The BG hosts (lex.bg, nap.bg, minfin.bg, parliament.bg) and CY hosts (cylaw.org, mof.gov.cy, law.gov.cy) gave no connection.
  - So **BG, CY, CZ, GR and HU rest on TEDB alone**, and so does **FR** (as in fr-research.md).
- **No search engine was used.** Every cell is type **O**. There are no type S cells.
- **Flags:**
  - **INFERRED:** the rate comes from the absence of any reduced or zero rate for the item, in TEDB and (where the law was opened) in the rate provision. It is never a quoted rate. Inferred cells must not be cleared.
  - **inferred part:** a cell whose main rate is quoted, but whose note contains a derived "standard rate" statement. That part must be shown as "not yet checked" or verified separately.

---

## AT Austria (TEDB situation 2026/07/01; UStG opened)

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides. Foods listed in Annex 3 UStG (e.g. milk, yoghurt, butter, fresh hen's eggs, fresh and frozen vegetables, certain fruit, rice, wheat flour) are taxed at 4.9% from 1 July 2026. Other foods listed in Annex 1 (e.g. meat, fish, dairy, cereals, bakery products) are taxed at 10%. Some agricultural goods in Annex 2 are taxed at 13%. | RIS UStG § 10(1a), (2) Z 1 lit. a, Annex 1 and Annex 3; TEDB | O | § 10(1a): "Die Steuer ermäßigt sich auf 4,9% für die Lieferungen und die Einfuhr der in Anlage 3 aufgezählten Gegenstände." § 10(2) Z 1 lit. a: 10% for "die Lieferungen und die Einfuhr der in der Anlage 1 aufgezählten Gegenstände". Annex 3: "Verzeichnis der dem Steuersatz von 4,9% unterliegenden Gegenstände 1. Milch … 2. Joghurt … 3. Butter … 4. Eier, frisch von Hühnern … 5. Gemüse, frisch oder gekühlt …". TEDB Super-reduced 4.9 Foodstuffs → "From July 1, 2026, the tax rate of 4.9% applies to the foodstuffs listed in Annex 3 …"; Reduced 10.0 → "Annex 1 … list of goods falling under the reduced rate of 10% such as meal, fish, cereals, edible vegetable oils". |
| restaurant | 10 | REDUCED | Food and drinks listed in Annex 1 (§ 10(2) Z 1 lit. b). Drinks not in Annex 1 fall under the 20% standard rate (**inferred part**: derived from § 10(1)). | RIS § 10(2) Z 1 lit. b; TEDB | O | "b) die Abgabe von in der Anlage 1 genannten Speisen und Getränken im Rahmen einer sonstigen Leistung (Restaurationsumsätze)". TEDB Reduced 10.0 "Restaurant and catering services …" (no comment). |
| books | 10 | REDUCED | Printed books, newspapers and periodicals (Annex 1 Z 33) and electronic publications (§ 10(2) Z 9), unless mainly video, music or advertising. | RIS § 10(2) Z 1 lit. a, Z 9, Annex 1 Z 33; TEDB | O | Annex 1 Z 33: "a) Bücher, Broschüren und ähnliche Drucke … b) Zeitungen und andere periodische Druckschriften …". § 10(2) Z 9: "elektronische Publikationen im Sinne der Anlage 1 Z 33 …, die nicht vollständig oder im Wesentlichen aus Video- oder Musikinhalten bestehen bzw. Werbezwecken dienen". TEDB Reduced 10.0 books, Newspapers, Periodicals. |
| medicines | 10 | REDUCED | Contraceptives and feminine hygiene products are zero-rated from 1 January 2026 (TEDB). | RIS Annex 1 Z 34; TEDB | O | Annex 1 (10% list): "34. Arzneimittel." TEDB has **no** 10% pharmaceutical row; its only row is "Exempted" 0.0 → "From January 1, 2026, the supply of chemical, hormonal and mechanical contraceptives and of all kinds of feminine hygiene products are zero tax rated." The 10% rests on the law. |
| air | 13 | REDUCED | Air passenger transport, unless the § 6(1) Z 3 exemption applies (the cross-border scope was not opened). | RIS § 10(3) Z 9; TEDB | O | "9. die Beförderung von Personen mit Luftverkehrsfahrzeugen, soweit nicht § 6 Abs. 1 Z 3 anzuwenden ist." TEDB Reduced 13.0 Transport of passengers → "domestic transport of passengers by aircrafts". |
| transport | 10 | REDUCED | All modes other than air (§ 10(2) Z 6). The Austrian section of cross-border rail passenger transport is zero-rated (TEDB). | RIS § 10(2) Z 6; TEDB | O | "6. die Beförderung von Personen mit Verkehrsmitteln aller Art, soweit nicht § 6 Abs. 1 Z 3 oder § 10 Abs. 3 Z 9 anzuwenden ist." TEDB "Exempted" 0.0 → "The Austrian section of the journey in cross-border rail passenger transport is zero tax rated." TEDB has no 10% transport row: national law prevails. |
| accommodation | 10 | REDUCED | Includes a customary breakfast in the room price. Camping at 10% too. | RIS § 10(2) Z 3 lit. c–d; TEDB | O | "c) die Beherbergung in eingerichteten Wohn- und Schlafräumen und die regelmäßig damit verbundenen Nebenleistungen (einschließlich Beheizung), wobei als Nebenleistung auch die Verabreichung eines ortsüblichen Frühstücks anzusehen ist …". TEDB Reduced 10.0 Accommodation. |
| culture | 13 | REDUCED | Theatres, concerts, museums, zoos, botanical gardens, cinemas and circuses, unless exempt under § 6(1) Z 24 or 25. | RIS § 10(3) Z 6–8; TEDB | O | "6. folgende Leistungen, sofern sie nicht unter § 6 Abs. 1 Z 24 oder 25 fallen: a) … Betrieb eines Theaters … b) die Musik- und Gesangsaufführungen … c) … Betrieb eines Museums, eines botanischen oder eines zoologischen Gartens …; 7. die Filmvorführungen; 8. die Zirkusvorführungen". TEDB 13.0 → "if not exempted: theaters, concerts, museums, zoos or botanical gardens". |

## BG Bulgaria (TEDB situation 2026/07/01; national law not reachable)

TEDB lists only five BG reduced-rate rows. Standard rate: 20.0.

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | null | – | Foods for babies and small children (including specialised milk formulas) are taxed at 9%. **INFERRED:** other food at 20%, because TEDB lists no other reduced rate. | TEDB | O | Reduced 9.0 Foodstuffs → "The reduced rate is applicable for supply of foods suitable for babies or small children." Another 9.0 row → "specialised milk formulas … and dietetic foods for special medical purposes intended for infants." |
| restaurant | 20 | STANDARD | **INFERRED** (no restaurant row in TEDB). | TEDB | O | No "Restaurant and catering services" row for BG. |
| books | 9 | REDUCED | Physical and electronic books, newspapers and periodicals, except publications mainly of advertising, video or music. | TEDB | O | Reduced 9.0 → "The supply of books on a physical medium or by electronic means, or both (including textbooks …), periodicals like newspapers and magazines …". |
| medicines | 20 | STANDARD | **INFERRED.** The only 9% row in the pharmaceutical category is for baby diapers. | TEDB | O | Reduced 9.0 Pharmaceutical products → "The reduced rate is applicable for supply of baby diapers and similar baby hygiene items." No medicines row. |
| air | 20 | STANDARD | **INFERRED** (no passenger-transport row). International flights were not checked. | TEDB | O | No "Transport of passengers" row for BG. |
| transport | 20 | STANDARD | **INFERRED** (no passenger-transport row). | TEDB | O | As above. |
| accommodation | 9 | REDUCED | Hotels and similar, holiday accommodation, camping and caravan sites. | TEDB | O | Reduced 9.0 → "The supply of accommodation services provided in hotels and similar establishments, including the provision of holiday accommodation and the rental of places for camping or caravans …". |
| culture | 20 | STANDARD | **INFERRED** (no admission row). | TEDB | O | No "Admission to shows …" row for BG. |

## CY Cyprus (TEDB situation **2026/01/01 only**; national law not reachable)

Standard rate: 19.0 (situationOn 2026/01/01).

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | null | – | Foodstuffs are taxed at 5%. Baby milk and fresh vegetables and fruit are taxed at 0% until 31 December 2026 (TEDB). | TEDB | O | Reduced 5.0 Foodstuffs → "The sale of: baby milk, baby diapers, adult diapers, women hygiene products, fresh vegetable and fruits are liable at 0% until 31/12/2026". |
| restaurant | 9 | REDUCED | – | TEDB | O | Reduced 9.0 "Restaurant and catering services …" → "Until 31/8/2022 was 5% - from 1/9/2022 is 9%". |
| books | 3 | SUPER_REDUCED | Books, newspapers and periodicals (tariff codes 49.01–49.05). TEDB shows no e-book row. | TEDB | O | Super-reduced 3.0 Books → "Books under tariff code 49.01-49.05 Audio books for persons with disability under tariff code 85.23"; Newspapers, Periodicals 3.0 → "under tariff code 49.01-49.05". |
| medicines | 5 | REDUCED | – | TEDB | O | Reduced 5.0 "Pharmaceutical products …" (the comment covers only past 0% measures that have now expired). |
| air | 19 | STANDARD | **INFERRED.** The passenger-transport rows name buses and taxis only. International flights were not checked. | TEDB | O | 5.0 → "City and rural buses"; 9.0 → "Urban/suburban/rural taxi Touristic/excursion/intercity buses". No air mention. |
| transport | null | – | City and rural buses are taxed at 5%. Taxis and tourist, excursion and intercity buses are taxed at 9%. Other modes (e.g. ferries) are not shown (not checked). | TEDB | O | As above. |
| accommodation | 9 | REDUCED | – | TEDB | O | Reduced 9.0 Accommodation → "Until 31/8/2022 was 5% - from 1/9/2022 is 9%". |
| culture | 5 | REDUCED | The first 140 theatre and circus performances are taxed at 3%. Admission organised by non-profit organisations can be exempt. | TEDB | O | Reduced 5.0 "Admission to shows …"; Super-reduced 3.0 → "140 first theatre and circus performances"; "Exempted" 0.0 → "When organized by non-profit organizations and does not distort competition …". |

## CZ Czechia (TEDB situation 2026/07/01; e-Sbírka not reachable)

Standard rate: 21.0 ("Art. 47 of the VAT Act").

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | 12 | REDUCED | Drinks are excluded, except milk, liquid milk products and plant-based milk alternatives. **Inferred part:** excluded drinks at 21%. | TEDB | O | Reduced 12.0 Foodstuffs → "… Excl. beverages and water, this does not apply to selected drinks (milk and liquid milk products, plant-based milk alternatives …)". |
| restaurant | 12 | REDUCED | Serving drinks is excluded, except drinking water and the selected milk drinks. | TEDB | O | Reduced 12.0 → "Restaurant and catering services except serving beverages other than drinking water and selected drinks; serving drinking water and selected drinks." |
| books | 0 | zero rate | Includes audio recordings and e-books; excludes publications with more than 50% advertising or mainly video or music. Newspapers and periodicals are taxed at 12%. TEDB key "Exempted": confirm zero rate or exemption in the VAT Act. | TEDB | O | "Exempted" 0.0 books row → "Supply, including on loan by libraries, of books, picture books … It also applies to electronic versions (e-books, etc.)." Reduced 12.0 Periodicals → "newspapers, magazines and periodicals … It also applies to electronic versions." |
| medicines | 12 | REDUCED | – | TEDB | O | Reduced 12.0 → "… pharmaceutical products - intended for medical services, disease prevention and treatment for medical purposes only; radiopharmaceuticals, vaccines, medicaments …". |
| air | null | – | Cross-border passenger transport is listed at 0% ("Exempted"). **INFERRED:** domestic flights at 21%, because no air or reduced row covers them. | TEDB | O | "Exempted" 0.0 Transport of passengers → "The cross-border transport services of passengers and their luggage." The 12% row covers "Mass land and waterway transport" only. |
| transport | null | – | Mass land and waterway passenger transport and ski lifts are taxed at 12%. Cross-border passenger transport is taxed at 0%. **Inferred part:** taxis and other transport that is not mass transport, at 21%. | TEDB | O | Reduced 12.0 → "Mass land and waterway transport services of passengers and their luggage and passenger transport services by ski lifts." |
| accommodation | 12 | REDUCED | – | TEDB | O | Reduced 12.0 → "Accommodation services." |
| culture | 12 | REDUCED | Also botanical gardens, nature reserves and national parks. | TEDB | O | Reduced 12.0 → "Admission to shows, theatres, circuses, amusement parks, concerts, museums, zoos, cinemas, exhibitions and similar cultural events and facilities, botanical gardens …". |

## DK Denmark (TEDB situation 2026/07/01; momsloven opened)

Denmark has one rate: momsloven § 33: "Afgiften udgør 25 pct. af afgiftsgrundlaget." The zero-rated supplies are listed in § 34(1) and the exemptions in § 13(1).

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | 25 | STANDARD | **INFERRED** (law-supported): § 33 is the only rate, and neither § 34(1) nor § 13(1) names food. | retsinformation LBK 209/2024 § 33, § 34; TEDB | O | § 33 quoted above. The § 34(1) list (items 1–21, plus 22 since 2025) has no food item. TEDB has no DK food row. |
| restaurant | 25 | STANDARD | **INFERRED** (law-supported), on the same basis as food. | as above | O | No restaurant item in § 34(1) or § 13(1); no TEDB row. |
| books | null | – | Newspapers issued at least monthly (including electronic) are zero-rated. Books (including e-books) become zero-rated from 1 July 2027. **INFERRED part:** books at 25% until then. | LBK 209 § 34(1) no. 18; LOV 1001/2026 | O | § 34(1) no. 18: "Levering af aviser, herunder aviser leveret elektronisk, som normalt udkommer med mindst ét nummer månedligt." LOV 1001/2026 § 1: "I § 34, stk. 1, nr. 18, indsættes efter »månedligt«: », og levering af bøger, herunder elektronisk leverede bøger«." § 2: "Loven træder i kraft den 1. juli 2027." |
| medicines | 25 | STANDARD | **INFERRED** (law-supported): there is no medicines item in § 34(1) or § 13(1). | as food | O | No TEDB pharmaceutical row for DK. |
| air | 0 | zero rate | Air passenger transport and services connected to it (§ 34(1) no. 22, since 1 January 2025). | LOV 1693/2024 | O | "I § 34, stk. 1, indsættes som nr. 22: 22) Passagerbefordring med fly og transport af passagerers medførte ejendele samt levering af ydelser i forbindelse med passagerbefordringen." "§ 4 Loven træder i kraft den 1. januar 2025." TEDB "Exempted" 0.0 → "Taxis, scheduled busses, trains and air transport are exempted." |
| transport | null | – | Passenger transport is exempt (§ 13(1) no. 15). Commercial bus passenger transport other than scheduled routes (e.g. tourist buses) is taxable at 25%. | LBK 209 § 13(1) no. 15; TEDB | O | "15) Personbefordring. Fritagelsen omfatter dog ikke anden erhvervsmæssig passagerkørsel med bus end rutekørsel." TEDB → "Passenger transport in tourist busses and similar vehicles … are subject to VAT in Denmark (Standard rate)." |
| accommodation | 25 | STANDARD | Hotel rooms and short lets of rooms (under 1 month) are excluded from the property-letting exemption, so they are taxed at the single 25% rate. | LBK 209 § 13(1) no. 8, § 33 | O | "Fritagelsen omfatter dog ikke udlejning af værelser i hoteller og lign., udlejning af værelser i virksomheder, der udlejer for kortere tidsrum end 1 måned, udlejning af camping-…plads". |
| culture | null | – | Libraries, museums, zoos and similar are exempt (§ 13(1) no. 6). Cinema, theatre and concerts are not covered by the exemption and are taxed at 25%. | LBK 209 § 13(1) no. 6; TEDB | O | "6) Kulturelle aktiviteter, herunder biblioteker, museer, zoologiske haver og lign. … Fritagelsen omfatter dog ikke radio- og fjernsynsudsendelser, biograf- og teaterforestillinger, koncerter og lign." |

## EE Estonia (TEDB situation 2026/07/01; KMS opened, version 1.10.2026–31.12.2026)

KMS § 15(1): "Käibemaksumäär on 24 protsenti maksustatavast väärtusest, välja arvatud käesoleva paragrahvi lõigetes 1¹–4 sätestatud juhtudel." I read all of § 15 and § 16(1)–(2).

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | 24 | STANDARD | **INFERRED** (law-supported): food is not in § 15(1¹)–(4). | riigiteataja KMS § 15; TEDB | O | § 15(1) quoted above; § 15(2) lists only books, medicines and press. No TEDB food row. |
| restaurant | 24 | STANDARD | **INFERRED** (law-supported). | as above | O | Not in § 15; no TEDB row. |
| books | 9 | REDUCED | Books and educational literature, physical or electronic. Press publications are also taxed at 9%, except those mainly of advertising, erotic or pornographic content, or video or music. | KMS § 15(2) p 1, 5; TEDB | O | "Käibemaksumäär on 9 protsenti …: 1) raamat ja õppekirjandus, nii füüsilisel kandjal kui ka elektrooniline …; 5) ajakirjandusväljaanne, nii füüsilisel kandjal kui ka elektrooniline, välja arvatud peamiselt reklaami …". TEDB 9.0 → "Books and educational literature, both on a physical medium and electronically." |
| medicines | 9 | REDUCED | Medicines named in the list set by regulation, plus contraceptives. | KMS § 15(2) p 2; TEDB | O | "2) määrusega kehtestatud nimekirjas nimetatud ravim, rasestumisvastane vahend …". TEDB 9.0 → "This reduced rate applies only to medicinal products within the meaning of Medicinal Products Act." |
| air | null | – | **INFERRED:** 24% for domestic flights (no reduced rate). Passenger transport in Estonia that is part of an international journey is zero-rated (§ 15(4) p 13). | KMS § 15(4) p 13 | O | "13) käesoleva seaduse § 10 lõike 2 punktis 3 nimetatud reisijateveo teenus, kaasa arvatud reisijate isikliku pagasi … vedu, kui Eestis osutatav reisijateveo teenus on rahvusvahelise reisi osa". |
| transport | null | – | **INFERRED:** 24% (no reduced rate and no exemption in § 16). Zero rate when the service is part of an international journey (§ 15(4) p 13). Transport of sick, injured or disabled persons in adapted vehicles is exempt (§ 16(1) p 7). | KMS § 15(4) p 13, § 16(1) p 7 | O | § 16(1) p 7: "haige, vigastatu või puudega inimese vedu selleks kohandatud sõidukiga …". No TEDB transport row. |
| accommodation | 13 | REDUCED | Accommodation, or accommodation with breakfast. Other goods and services supplied with it are excluded. | KMS § 15(1¹); TEDB | O | "Käibemaksumäär on 13 protsenti majutuse või majutuse koos hommikusöögiga maksustatavast väärtusest, välja arvatud selle teenusega kaasneva kauba või teenuse puhul." TEDB 13.0 matches. |
| culture | 24 | STANDARD | **INFERRED** (law-supported): there is no reduced rate in § 15 and no cultural exemption was found in § 16. | KMS § 15, § 16; TEDB | O | No TEDB admission row for EE. |

## FI Finland (TEDB situation 2026/07/01; Arvonlisäverolaki opened)

§ 84: "Suoritettava vero on 25,5 prosenttia veron perusteesta, ellei 85 tai 85 a §:ssä toisin säädetä." § 85(1), changed by 1358/2025 and in force 1.1.2026: "… suoritettava vero on 13,5 prosenttia veron perusteesta:" (TEDB also shows 13.5).

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | 13.5 | REDUCED | Excludes live animals and tap water (TEDB). The § 85(2) exclusion list could not be extracted from the page. | Finlex § 85(1) 1; TEDB | O | "1) ruokatavara, juoma ja muu sellaisenaan ihmisen nautittavaksi tarkoitettu aine … (elintarvike)". TEDB 13.5 → "Excluding live animals and tap water." |
| restaurant | 13.5 | REDUCED | Alcoholic drinks are excluded (TEDB). | Finlex § 85(1) 2; TEDB | O | "2) ravintola- ja ateriapalvelut, lukuun ottamatta 2 momentin 3 kohdassa tarkoitettujen tavaroiden luovutuksia". TEDB 13.5 → "Excluding alcoholic beverages." |
| books | 13.5 | REDUCED | Physical and electronic books. Newspapers and periodicals are taxed at 10% (§ 85 a). | Finlex § 85(1) 7, § 85 a; TEDB | O | "7) fyysisellä alustalla oleva tai sähköisesti luovutettava kirja". § 85 a: "Fyysisellä alustalla olevien tai sähköisesti luovutettavien sanoma- ja aikakauslehtien myynnistä … vero on 10 prosenttia". |
| medicines | 13.5 | REDUCED | Medicines within the meaning of the Medicines Act. Also feminine sanitary protection, incontinence products and baby nappies. | Finlex § 85(1) 6; TEDB | O | "6) lääkelaissa (395/1987) tarkoitettu lääke, … sekä kuukautissuojat, inkontinenssisuojat ja lasten vaipat". |
| air | null | – | Passenger transport is taxed at 13.5% (§ 85(1) 4). TEDB describes it as "Domestic transport". International flights were not checked. | Finlex § 85(1) 4; TEDB | O | "4) henkilökuljetus". TEDB 13.5 → "Domestic transport. In class 96.03.12 only carriage of corpses included." |
| transport | 13.5 | REDUCED | – | Finlex § 85(1) 4; TEDB | O | As above. |
| accommodation | 13.5 | REDUCED | Includes the right to use a guest harbour. | Finlex § 85(1) 5; TEDB | O | "5) majoitustilan tai käyntisataman käyttöoikeuden luovuttaminen". |
| culture | 13.5 | REDUCED | Includes amusement-park rides. Admission organised by non-profit or public bodies is usually exempt or outside the scope of VAT (TEDB). | Finlex § 85(1) 9; TEDB | O | "9) pääsy näytöksiin, teattereihin, sirkuksiin, messuille, huvipuistoihin, konsertteihin, museoihin, eläintarhoihin, elokuvateattereihin, näyttelyihin …". TEDB → "Usually exempted or out of the scope of VAT if organized by non-profit making organizations or public bodies." |

## FR France (TEDB situation 2026/07/01; re-check of docs/country-verify/fr-research.md section 7)

All eight proposed cells (FR-1287 to FR-1294) were re-checked against today's TEDB pull. Every quoted comment is still present, word for word, with the same rate. No change is proposed. The CGI was not opened (Légifrance is not allowed and impots.gouv.fr has no rate page), so the cells rest on TEDB alone. Standard rate: 20.0.

| Category | Rate | Basis | Note (proposed, from fr-research) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides: most foodstuffs and non-alcoholic drinks are taxed at 5.5% (CGI art. 278-0 bis A, 1°). Confectionery, certain chocolate and cocoa products, margarines and vegetable fats, and caviar are taxed at the standard 20%. | TEDB | O | 5.5 Foodstuffs → "Confectionery products, certain composite products containing chocolate or cocoa, margarines and vegetable fats, caviar are taxed at the normal rate (article 278-0 bis A. 1° of the general tax code)." |
| restaurant | 10 | REDUCED | Alcoholic drinks are excluded from the 10% rate (CGI art. 279 m). | TEDB | O | 10.0 → "Article 279 m of the general tax code (alcoholic beverages excluded)". |
| books | 5.5 | REDUCED | Paper and electronic (CGI art. 278-0 bis A, 3°). Newspapers and some periodicals are taxed at 2.1% (art. 298 septies). | TEDB | O | 5.5 → "Article 278-0 bis A 3° of the general tax code"; 2.1 Newspapers → "Article 298 septies of the general tax code"; 2.1 Periodicals → "Publications of general interest with a direct connection to current affairs". |
| medicines | null | – | Reimbursed medicines are taxed at 2.1% (CGI art. 281 octies) and non-reimbursed medicines at 10% (art. 278 quater). | TEDB | O | 2.1 → "For reimbursed pharmaceutical products (article 281 octies …)"; 10.0 → "For non reimbursed pharmaceutical products (article 278 quater …)". |
| air | null | – | Passenger transport is taxed at 10% (CGI art. 279 b quater). TEDB has no separate row for air transport. | TEDB | O | 10.0 Transport of passengers → "Article 279 b quater of the general tax code". International flights were not checked. |
| transport | 10 | REDUCED | – | TEDB | O | As above. |
| accommodation | 10 | REDUCED | – | TEDB | O | 10.0 → "article 279 a of the general tax code". |
| culture | null | – | Shows, theatres, circuses, concerts, cinemas and zoos are taxed at 5.5% (CGI art. 278-0 bis F, G, L and O). Exhibitions and cultural sites are taxed at 10% (art. 279 b nonies). | TEDB | O | 5.5 → "Shows, theatres, circuses, concerts, cinemas, admission to zoologic parcs … (article 278-0 bis F, G, L and O …)"; 10.0 → "Admission to exhibitions, sites and installations of a cultural, recreational, educational or professional nature (article 279 b nonies …)". |

## GR Greece (TEDB situation **2026/01/01 only**, code EL; aade.gr denied access)

Standard rate: 24.0.

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides: TEDB lists foodstuffs at 13% (by tariff heading, with exclusions such as caviar) and some items at 6%. **Inferred part:** foods not listed at 24%. | TEDB | O | Several Reduced 13.0 Foodstuffs rows, e.g. "For tariff heading 1604 excluded caviar"; "For tariff heading 2202 reduced rate applies only on non-alcoholic beverages …". The 6.0 Foodstuffs rows cover mainly animal feed and residues. |
| restaurant | 13 | REDUCED | Excludes night clubs. Alcoholic drinks are taxed at 24% in all cases. | TEDB | O | 13.0 → "The reduced rate (RR) applies to restaurant and catering services, excluding night clubs. … The standard rate still applies to alcoholic beverages IN ANY CASE …". |
| books | 6 | REDUCED | Books, children's books, printed music, audio or visual editions and online audiovisual books. Printed newspapers and periodicals are also taxed at 6%. | TEDB | O | 6.0 → "Reduced rate applies only on books and books for children of tariff headings 4901 and 4903 …"; 6.0 → "On line publications of audiovisual books"; 6.0 Newspapers → "… newspapers and periodicals printed … of tariff heading 4902". |
| medicines | 6 | REDUCED | Medicaments for human use (CN 3003, 3004) and human vaccines. TEDB also has a 13.0 pharmaceutical row with no comment. | TEDB | O | 6.0 → "Reduced rate applies only on medicaments for human medicine of tariff heading 3003 and 3004 and vaccines and immunological products for human medicine of tariff heading 3002". |
| air | null | – | Passenger transport is taxed at 13% (TEDB category level). There is no air-specific row. International flights were not checked. | TEDB | O | 13.0 Transport of passengers → "The reduced rate applies ONLY to transport of passengers and their luggage." |
| transport | 13 | REDUCED | – | TEDB | O | As above. |
| accommodation | 13 | REDUCED | Short-term lets (Airbnb type) are included only for legal entities, or for natural persons letting at least 3 properties. Otherwise they are exempt. | TEDB | O | 13.0 → "… also the short-term accommodation (airbnb type) is included, only in the case where the lessor is (a) a legal entity or (b) natural person, who shall supply at least 3 immovable properties … In ALL other cases … this service is VAT exempted." |
| culture | null | – | Cinemas, theatre plays and concerts are taxed at 6%. Zoos are taxed at 13%. Museums and exhibitions are not shown in TEDB (not checked). | TEDB | O | 6.0 → "The reduced rate applies on admission to cinemas"; 6.0 → "… admission to theatres' plays and to concerts"; 13.0 → "The reduced rate applies on admission to zoos". |

## HU Hungary (TEDB situation 2026/07/01; njt.hu not reachable)

Standard rate: 27.0.

| Category | Rate | Basis | Note (proposed) | Source URL | Type | Exact quote or data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides: basic foods such as milk, eggs, fresh meat (pork, beef, poultry, lamb, goat) and fish are taxed at 5%. Some dairy and cereal products (e.g. flavoured milk, cheese-based desserts) are taxed at 18%. **Inferred part:** other food at 27%. | TEDB | O | 5.0 rows → "Milk (excluding mother's milk)", "Birds' eggs, in shell, fresh", "Meat of domestic swine, fresh, chilled or frozen", "Fish suitable for human consumption …"; 18.0 rows → "Cereals, flour, starch or milk products (excluding the products under the rate 5%)", "Flavored milk". |
| restaurant | 5 | REDUCED | Meals and non-alcoholic drinks prepared on site. | TEDB | O | 5.0 → "in restaurants meals and food, and supply of non-alcoholic beverages prepared on site". |
| books | 5 | REDUCED | Books, sheet music, and periodicals published at least once a year. Daily newspapers (published at least four times a week) are at 0% (TEDB key "Exempted"). | TEDB | O | 5.0 → "Books (including books reproduced on any form of physical support or medium)"; 5.0 → "Periodicals, other newspapers (journals published at least once in a year)"; "Exempted" 0.0 Newspapers → "Daily newspapers (journals published at least four times in a week)". |
| medicines | 5 | REDUCED | Human medicines only. Veterinary products are taxed at the standard rate. | TEDB | O | 5.0 → "human medical products, but the standard rate is applicable to products for veterinary purposes". |
| air | 27 | STANDARD | **INFERRED** (no air row). International flights were not checked. | TEDB | O | The only passenger-transport row is the 5% hop-on hop-off bus. |
| transport | null | – | Hop-on hop-off guided city bus tours are taxed at 5% if paid electronically. **INFERRED:** other passenger transport at 27%. | TEDB | O | 5.0 → "'Hop on hop off' guided city tour by bus (scheduled transport) The reduced rate is subject to a condition: the service provider shall ensure electronic payment." |
| accommodation | 5 | REDUCED | – | TEDB | O | 5.0 "Accommodation provided in hotels and similar establishments …" (no comment). |
| culture | null | – | Entrance to open-air festivals is taxed at 18%. **INFERRED:** other cultural admission at 27%; possible exemptions were not checked. | TEDB | O | 18.0 Admission to shows … → "entrance to open-air festival". |

---

## Counts (80 cells)

- **Found, quoted (type O): 60.** AT 8, BG 2, CY 7, CZ 7, DK 4, EE 3, FI 8, FR 8, GR 8, HU 5.
  - **7 of these have a note part that must be labelled "not yet checked":**
    - Inferred standard-rate parts (5): AT restaurant (drinks 20%), CZ food (drinks 21%), CZ transport (taxis 21%), GR food (other food 24%), HU food (other food 27%).
    - Items not shown in TEDB (2): CY transport (ferries), GR culture (museums, exhibitions).
  - **15 of these (CY 7, GR 8) rest on TEDB situationOn 2026/01/01**, which is below the brief's 1 July 2026 bar (open question 1).
- **INFERRED (rate from absence; do not clear): 20.**
  - BG: food, restaurant, medicines, air, transport, culture (6).
  - CY: air (1).
  - CZ: air (1).
  - DK: food, restaurant, medicines, books (4). These are law-supported: § 33 sets a single 25% rate and § 34 has no such item.
  - EE: food, restaurant, air, transport, culture (5). These are law-supported: § 15 read in full.
  - HU: air, transport, culture (3).
- **Not found: 0.**
- **Type S: 0.** Every cell rests on TEDB data I pulled today and/or national law I opened today.

## Open questions

1. **CY and GR situation date.** TEDB shows only situationOn 2026/01/01 for CY and EL, against the required 1 July 2026 or later. The national sources (aade.gr: Akamai "Access Denied"; cylaw.org, mof.gov.cy: no connection) could not be opened. Should the 15 CY and GR cells wait, or be accepted with a dated caveat?
2. **BG, CZ, HU: TEDB only.** e-sbirka (it redirects to e-sbirka.gov.cz), njt.hu and the BG hosts gave no connection. In particular:
   - CZ books 0%: the TEDB key is "Exempted". Is this a zero rate with deduction or an exemption?
   - CZ taxis: are they "mass transport"?
   - HU daily newspapers: is the 0% a zero rate or an exemption?
   - BG restaurant, medicines and transport: no TEDB row. Confirm 20% in ЗДДС art. 66.
3. **AT § 6(1) Z 3:** the cross-border passenger-transport exemption that § 10(2) Z 6 and § 10(3) Z 9 refer to was not opened, so its scope for international flights is unconfirmed.
4. **AT medicines and transport:** TEDB has no 10% row for either. The 10% rests on UStG Annex 1 Z 34 and § 10(2) Z 6 (opened). Flag the TEDB gap, as was done for the DE restaurant.
5. **DK consolidation:** LBK 209/2024 was amended later. I opened LOV 1693/2024 and LOV 1001/2026; LOV 1001 says the act was "ændret senest ved § 3 i lov nr. 763 af 8. september 2026". Lov 763/2026 and any other later acts were not opened.
6. **DK books:** zero rate from 1 July 2027 (LOV 1001/2026). Should the cell carry this future change, or a dated note?
7. **EE:** the KMS version opened is valid only until 31 December 2026. A later version was not checked.
8. **FI § 85(2)** (the exclusions from the food rate, e.g. alcohol, tobacco, tap water) could not be extracted from the Finlex page. The food and restaurant exclusions rest on TEDB comments.
9. **International flights** for BG, CY, CZ, EE, FI, FR, GR and HU: exemption or zero-rate treatment was not checked (only DK and AT are partly covered by law).
10. **GR culture (museums, exhibitions)** and **CY ferries:** no TEDB row was found, so they are "not checked".
11. **Basis constants:** products.js has no constant for "zero rate" or "exempt". DK air 0, CZ books 0 and the DK transport and culture notes need a decision on how to label them.
