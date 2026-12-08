# Product rates, batch B: research (IE, LT, LU, LV, MT, PT, RO, SE, SI, SK)

Date: 8 December 2026. Researcher: ViDA Updates research. Status: research only, nothing changed in `src/products.js`. Every cell still needs an independent check before it is cleared.

## Method and sources

- **TEDB (primary, type O).** I sent the VAT Search request to `https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch` myself today (all member states, `dateTo` 2026/12/08), as described in docs/growth-verification-4-batch1.md. HTTP 200, 58 result groups, valid JSON. Page: https://ec.europa.eu/taxation_customs/tedb/#/vat-search. Fields quoted below are `value`, `key`, `situationOn`, `category`, `comments` and the CN/CPA code lists. TEDB data is supplied by the member states.
  - Situation date is **2026/07/01** for IE, LT, LU, LV, MT, RO, SE, SI and SK.
  - **PT: TEDB's latest situation is 2026/01/01**, so it does not meet the "1 July 2026 or later" rule (see open question 1).
- **National law (type O, opened today):**
  - IE: Value-Added Tax Consolidation Act 2010, revised, "Updated to 1 August 2026": https://revisedacts.lawreform.ie/eli/2010/act/31/revised/en/html
  - LV: Pievienotās vērtības nodokļa likums, Latvian consolidated text; the s.42 note shows amendments in force from 01.01.2026: https://likumi.lv/ta/id/253451-pievienotas-vertibas-nodokla-likums. The English translation on likumi.lv says it is outdated ("Translation validity: 01.01.2024.–31.12.2024."), so I did not use it.
  - MT: VAT Act Cap. 406, PDF, amended up to "Act III of 2026 and Legal Notice 75 and 86 of 2026": https://legislation.mt/eli/cap/406/eng/pdf
  - SE: Mervärdesskattelag (2023:200), "Ändrad: t.o.m. SFS 2026:1918": https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/
- **Not reachable (I did not work around any of these):**
  - LT e-seimas.lrs.lt: 403, Cloudflare "Attention Required!" page.
  - LU legilux.public.lu: JavaScript-only app ("disponible qu'avec un navigateur supportant javascript").
  - PT diariodarepublica.pt: "JavaScript is required".
  - RO legislatie.just.ro: no connection (HTTP 000, twice).
  - SI pisrs.si: 407.
  - SK www.slov-lex.sk: redirects to redir.slov-lex.sk, which is not an allowed host.
  - For these six states the cells rest on TEDB only.
- **Type:** every cell is **O** (TEDB data and/or a law text I opened). I used no search extracts, so there are no S cells.
- **Labels:** "TEDB" = the vatSearch response above. "INFERRED" marks a rate taken from the absence of a reduced rate; those cells must not be cleared. "NOT FOUND" means no source I opened gives the rate.
- Basis labels as in products.js: REDUCED, SUPER_REDUCED, STANDARD; plus "zero rate" and "exempt".

---

## IE: Ireland (standard 23%)

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides. Basic foods such as bread, milk, meat, fruit and vegetables are zero-rated. Some bakery products and food supplements are taxed at 13.5%. Certain other foods (e.g. confectionery) are taxed at 23%. Hot food and catering are taxed at 9%. | TEDB | O | 0.0 key "Exempted": "The Zero Rate of VAT applies to the supply of foodstuffs like bread, butter, cheese, cereals, condiments, flour, fruit, herbs, meat, milk, pasta … When supplied in the course of catering or from a vending machine, these foods become liable to the reduced rate. Certain other foods are Standard Rated."; second row: "bakery products, such as cakes, certain biscuits … is liable to VAT at the reduced rate … Food Supplement Products are also subject to the reduced rate." |
| restaurant | 9 | REDUCED | Since 1 July 2026. Alcoholic drinks (Part A of the food and drink table) are excluded. | revisedacts.lawreform.ie (VCA 2010 s.46(1)(cb), Sch. 3 para 3(1)); TEDB | O | s.46(1)(cb): "9 per cent in relation to goods or services of a kind specified in paragraphs 3(1), 3(3) and 13(3) of Schedule 3"; Sch. 3 para 3(1): "The supply of restaurant or catering services, excluding— … (b) the supply of food and drink that falls within Part A of the food and drink table"; Part A: "Beverages chargeable with excise duty specifically charged on spirits, beer, wine, cider…"; TEDB 9.0 restaurant row: "9% VAT from 01/07/2026" |
| books | null | – | The item decides. Printed books, newspapers and audiobooks on physical media are zero-rated, and so is the electronic supply of books, newspapers and audiobooks. Periodicals, brochures and catalogues are taxed at 9%. | revisedacts.lawreform.ie (Sch. 2 paras 9, 9A); TEDB | O | Sch. 2 para 9: "The supply of printed books and booklets, including atlases and newspapers, and audiobooks supplied on physical means of support, but excluding— (a) … periodicals, brochures, catalogues, directories and programmes"; para 9A: "The electronic supply of books, newspapers and audiobooks"; TEDB 9.0: "9% applies to periodicals (in printed form or electronically supplied)" |
| medicines | null | – | The item decides. Medicine for oral use, and non-oral hormone and nicotine replacement therapy, are zero-rated. Other non-oral medicines are taxed at 23%. | revisedacts.lawreform.ie (Sch. 2 para 11(1)); TEDB | O | Sch. 2 para 11(1): "The supply of medicine of a kind used for— (a) human oral consumption, or (b) human non-oral consumption when supplied for the purpose of— (i) hormone replacement therapy, or (ii) nicotine replacement therapy."; TEDB 13.5 row: "Non-oral pharmaceutical products are standard-rated." |
| air | null | exempt | Passenger transport is exempt (VCA 2010, Sch. 1 para 14(3)). | revisedacts.lawreform.ie (Sch. 1 para 14(3)) | O | "Exemptions by derogation in accordance with Article 371 of the VAT Directive. 14. … (3) Transporting passengers and their accompanying baggage." |
| transport | null | exempt | Passenger transport is exempt (Sch. 1 para 14(3)). | as above | O | as above; TEDB has no IE passenger-transport row |
| accommodation | 13.5 | REDUCED | Holiday or guest accommodation in hotels, guesthouses, houses, apartments, caravan parks and camping sites. | revisedacts.lawreform.ie (s.46(1)(c), Sch. 3 para 11); TEDB | O | s.46(1)(c): "13.5 per cent … of a kind specified in Schedule 3"; para 11: "the letting of immovable goods where the letting consists of the provision of holiday or guest accommodation in— (a) a hotel, (b) a guesthouse …"; para 11 is not in the 9% lists (ca)–(cb); TEDB 13.5 accommodation row |
| culture | 13.5 | REDUCED | Cinemas, live theatre and music (dances excluded), museums, exhibitions, fairgrounds and amusement parks. | revisedacts.lawreform.ie (Sch. 3 para 8); TEDB | O | Sch. 3 para 8: "(1) Promotion of, and admission to, showings of cinematographic films. (2) Promotion of, and admission to, live theatrical or musical performances, but excluding— (a) dances … (4) Admission to— (a) exhibitions, of the kind normally held in museums and art galleries"; TEDB 13.5 admission row |

## LT: Lithuania (standard 21%). TEDB only, because e-seimas is blocked by Cloudflare.

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | **21 INFERRED** | STANDARD (inferred) | **Inference:** TEDB lists no LT foodstuffs row, and no law was opened. Do not clear. (The 5% medicines row covers food for special medical purposes and infant preparations.) | TEDB | O (absence) | No REDUCED row with category "Foodstuffs…" for LT; STANDARD 21.0, situationOn 2026/07/01 |
| restaurant | **21 INFERRED** | STANDARD (inferred) | **Inference:** TEDB has no LT restaurant or catering row. Do not clear. | TEDB | O (absence) | No LT row with category "Restaurant and catering services…" |
| books | 5 | REDUCED | Printed and electronic books, newspapers and periodicals. Erotic or violent publications, and publications that do not comply with professional ethics, are excluded from the newspaper and periodical rows. | TEDB | O | 5.0 books row: "Applies for printed and electronic books as well as printed and electronic non-periodical information publications"; 5.0 Newspapers and Periodicals rows: "With the exception of erotic and/or violent publications…" |
| medicines | null | – | 5% applies to medicines fully or partly reimbursed by the Compulsory Health Insurance Fund and to all non-reimbursed prescription medicines. TEDB does not give the rate for non-prescription medicines. | TEDB | O | 5.0: "Applicable for medicaments, medical aids and food products for special medical purposes, fully or partially compensated by the Compulsory Health Insurance Fund … as well as for all non-compensated prescribed medicines" |
| air | null | – | Domestic scheduled flights on established regular routes are taxed at 12%. TEDB does not show how international flights are treated. | TEDB | O | 12.0 passenger-transport row: "Applies only for established domestic regular routes"; CPA list includes "51.10.11 Domestic scheduled air transport services of passengers" |
| transport | null | – | 12% applies only to established domestic regular routes (rail, urban and suburban scheduled road, ferries). TEDB does not cover taxis and non-regular services. | TEDB | O | as above; CPA 49.11.00, 49.12.00, 49.31.21, 50.10.11 … |
| accommodation | 12 | REDUCED | Accommodation as defined in the Law on Tourism. | TEDB | O | 12.0: "In accordance with the procedure laid down in the legislation governing tourism (therein Law on turism)" |
| culture | 12 | REDUCED | Services of non-profit legal entities may be exempt. | TEDB | O | 12.0: "for visiting all types of art and cultural institutions, art and cultural events, other than VAT-exempt services provided by non-profit legal entities" |

## LU: Luxembourg (standard 17%). TEDB only, because legilux needs JavaScript.

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | null | – | Most foodstuffs are taxed at 3%. TEDB lists the qualifying goods by CN code (meat, fish, dairy, eggs, vegetables, fruit, cereals and flour, oils and fats, preparations, non-sweetened water). Goods not on those lists are not shown, so the item decides. | TEDB | O | Several 3.0 rows, key "Super-reduced rate", category "Foodstuffs…"; e.g. one with 131 CN codes "0201, 0202 … 0401 … 0701 … 0801 … 1101 … 1905 10 00 … 2202"; water row: "Waters … not containing added sugar or other sweetening matter nor flavoured" |
| restaurant | 3 | SUPER_REDUCED | Alcoholic drinks are excluded. | TEDB | O | 3.0, category "Restaurant and catering services, excluding services involving alcoholic beverages" |
| books | 3 | SUPER_REDUCED | Paper and electronic. Material with predominantly adult content is excluded. | TEDB | O | 3.0 books row: "Excluding materials with predominately adult content"; CPA 58.11.30 On-line books, 58.13.20 On-line newspapers |
| medicines | 3 | SUPER_REDUCED | Proprietary and ready-made medicinal products, pharmaceutical preparations and contraceptives. | TEDB | O | 3.0: "Proprietary medicinal products, ready-made medicinal products and medicinal products, as defined in Article 1 of the law of 11 April 1983 … Pharmaceutical preparations" |
| air | null | exempt | Transport that leaves or enters Luxembourg is exempt under Art. 371 of the VAT Directive. TEDB's code list for the row does not include air transport (see open question 4). | TEDB | O | 0.0 key "Exempted", category "Transport of passengers…": "Article 371 of 2006/112/EC … Transport within the national territory where the point of departure or/and point of arrival is/are not within the national territory"; CPA 49.1, 49.32.11, 49.39.34 |
| transport | 3 | SUPER_REDUCED | Domestic transport only. Cross-border legs are exempt. | TEDB | O | 3.0: "Point of departure and point of arrival and transport within the national territory"; CPA 49.1 rail, 49.31 urban, 49.32.11 taxi, 49.39 coach |
| accommodation | 3 | SUPER_REDUCED | Hotels, holiday accommodation and camping. | TEDB | O | 3.0 "Transient accommodation of persons and the letting of holiday camps or camping sites"; CPA 55.10, 55.20, 55.30 |
| culture | 3 | SUPER_REDUCED | Live streaming is excluded. | TEDB | O | 3.0 "Granting of access to certain events and premises": "Admission to shows, theatres, circuses, fairs, amusement parks, concerts, museums, zoos, cinemas, exhibitions, conferences … excluding live-streaming" |

## LV: Latvia (standard 21%). TEDB and the VAT Law (Latvian text, in force from 01.01.2026)

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides. 12% applies to fresh fruit, berries and vegetables (Annex 1, not heat-treated, frozen, salted or dried), to bread, milk, poultry meat and eggs (Annex 2), and to specialised infant food. Other food: no reduced rate in s.42. | likumi.lv s.42(3), (16); TEDB | O | s.42(16): "Nodokļa samazināto likmi 12 procentu apmērā piemēro: 1) … svaigie augļi, ogas un dārzeņi … 2) … maize, piens, mājputnu gaļa un olas, kas ir minēti šā likuma 2. pielikumā"; TEDB 12.0: "Certain fresh bread, milk, poultry and eggs." |
| restaurant | **21 INFERRED** | STANDARD (inferred) | **Inference:** s.42 lists no restaurant or catering services, and s.41(1)1 applies 21% "unless otherwise provided". TEDB has no LV restaurant row. Do not clear. | likumi.lv s.41(1), s.42; TEDB | O (absence) | s.41(1)1: "nodokļa standartlikmi 21 procenta apmērā …, ja šajā likumā nav noteikts citādi" |
| books | 5 | REDUCED | Printed and electronic books, newspapers and periodicals, in Latvian, Latgalian, Livonian, or an official language of the EU, EEA, Switzerland, an EU candidate country or the OECD. Erotic or pornographic material, advertising, and mainly audiovisual or music content are excluded. | likumi.lv s.42(5), (7), (8) | O | s.42(5): "Nodokļa samazināto likmi piecu procentu apmērā piemēro grāmatu … piegādei iespieddarba vai elektroniska izdevuma formā …"; (8): "nav piemērojama … ar erotisku un pornogrāfisku raksturu …" |
| medicines | 12 | REDUCED | Medicines registered centrally by the EMA, on the Latvian register, authorised by the State Agency of Medicines, or not requiring registration. | likumi.lv s.42(1) | O | "(1) Nodokļa samazināto likmi 12 procentu apmērā piemēro šādu medikamentu piegādei: 1) medikamentiem, kuri ir reģistrēti saskaņā ar Eiropas Zāļu novērtēšanas aģentūras centralizēto … procedūru; 2) … Latvijas Republikā reģistrēto zāļu sarakstā …" |
| air | null | – | Domestic scheduled passenger transport is taxed at 12%. International routes are taxed at 0%. | likumi.lv s.42(4), s.46(3) | O | s.42(4): "… 12 procentu apmērā piemēro pasažieru un to bagāžas regulāro pārvadājumu pakalpojumiem iekšzemē"; s.46(3): "Nodokļa 0 procentu likmi piemēro pasažieru pārvadājumiem starptautiskajos maršrutos …" |
| transport | null | – | Scheduled domestic transport is taxed at 12% and international routes at 0%. Non-scheduled services such as taxis are not in s.42; 21% for them would be an **inference**. | likumi.lv s.42(4), s.46(3) | O | as above |
| accommodation | 12 | REDUCED | Accommodation in tourist accommodation establishments. | likumi.lv s.42(10) | O | "(10) Nodokļa samazināto likmi 12 procentu apmērā piemēro izmitināšanas pakalpojumiem tūristu mītnēs." |
| culture | null | exempt | Theatre and circus performances, concerts, children's and amateur events, and visits to state-recognised museums, exhibitions, zoos and botanical gardens are exempt. Cinemas are not listed. | likumi.lv s.52(1)17; TEDB | O | s.52(1)17: "šādus kultūras pakalpojumus: a) teātra un cirka izrādes, b) koncertus, c) bērniem paredzētos sarīkojumus … d) valsts atzītu muzeju, bibliotēku, izstāžu, zooloģisko dārzu un botānisko dārzu apmeklējumus …"; TEDB 0.0 "Exempted": "Cultural services. (Section 52, Paragraph 1, Clause 17 …)" |

## MT: Malta (standard 18%). TEDB and VAT Act Cap. 406

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides. Food for human consumption is exempt with credit (in effect 0%), but not food supplied in the course of catering. Some listed confectionery and similar items are taxed at 5%. | legislation.mt Cap. 406, 5th Sch. Part One item 9; 8th Sch. item 3; TEDB | O | Item 9: "The supply of food for human consumption, excluding food supplied in the course of catering."; 8th Sch. item 3 "Consumable goods … 1704.10.11 … 5%"; TEDB 5.0: "Some confectionery & similar items are taxed at the reduced rate of 5%." |
| restaurant | **18 INFERRED** | STANDARD (inferred) | **Inference:** catering is excluded from the food exemption, and the Eighth Schedule (reduced rates) has no restaurant or catering item. TEDB has no MT restaurant row. Do not clear. | legislation.mt Cap. 406, 8th Sch. (items 1–15) | O (absence) | 5th Sch. Part One item 9 "excluding food supplied in the course of catering"; 8th Sch. Table items 1–15 contain no catering item |
| books | 5 | REDUCED | Printed matter in CN Chapter 49 (with exclusions), books on physical media, and e-books and audiobooks. Advertising, and mainly video or music content, are excluded. | legislation.mt 8th Sch. item 5; TEDB | O | "5. Printed matter … (b) Chapter 49 but excluding items falling under CN code 4905.10.00 … (d) audio books, books and similar printed matter … supplied electronically …  5%" |
| medicines | 0 | zero rate (exempt with credit) | Pharmaceutical goods (CN Chapter 30, with exceptions) are exempt with credit. Some medical accessories (e.g. dressings under 3005 and 3006) are taxed at 5%. | legislation.mt 5th Sch. Part One item 10, Part Five para 3; 8th Sch. item 4 | O | "Pharmaceutical goods 10. The supply of pharmaceutical goods."; "'Pharmaceutical goods' means … (a) Chapter 30 except for items falling under sub-headings 3001 and 3002 where the use … is not for therapeutic or prophylactic purposes; 3005 and 3006"; TEDB 0.0 "exempt with credit" |
| air | null | zero rate (exempt with credit) | International passenger transport is exempt with credit. TEDB also says this for international air. Domestic flights are not in the exempt list (see open question 6). | legislation.mt 5th Sch. Part One item 4(1); TEDB | O | "4. (1) The international transport of persons; the transport of luggage and motor vehicles accompanying passengers …"; TEDB: "international air and sea passenger transport" |
| transport | null | – | The item decides. Scheduled bus services, scheduled inter-island sea transport, school and worker transport, and public lifts are exempt with credit. Taxis and other services are not listed; 18% for them would be an **inference**. | legislation.mt 5th Sch. Part One item 11 | O | "11. The supply of: (a) transport by scheduled bus service consisting of trips on scheduled routes; (b) scheduled inter-island sea transport of passengers by authorised carriers …" |
| accommodation | 7 | REDUCED | Only accommodation that must be licensed under the Malta Travel and Tourism Services Act. Where other goods or services are in the price, 80% of the price is taxed at 7%. | legislation.mt 8th Sch. item 1; TEDB | O | "1. Accommodation The letting of or the provision of accommodation in any premises which … is required to be licensed in virtue of the Malta Travel and Tourism Services Act … 7%" |
| culture | 5 | REDUCED | Museums, art exhibitions, concerts and theatres only. Online performances are excluded. | legislation.mt 8th Sch. item 10; TEDB | O | "10. Admission to museums, art exhibitions, concerts and theatres. 5%"; TEDB: "This reduced rate does not extend to online performances …" |

## PT: Portugal, mainland (standard 23%). TEDB only (situationOn 2026/01/01); the official journal needs JavaScript

Mainland rates. TEDB has separate regional rows: 16.0 "Azores Autonomous Region" and 22.0 "Madeira Autonomous Region" (category "Special reduced rate for specific regions"). TEDB does not give the regional reduced rates for the eight categories, so the regional cells are not covered.

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides. Most basic foods are taxed at 6%. Others are taxed at 0%, 13% or 23%. | TEDB | O | 6.0 Foodstuffs row: "Foodstuffs are also taxed at 0%,13% and 23%." (200+ CN codes); 13.0 Foodstuffs row: CN 1104 30 90, 2201 |
| restaurant | 13 | REDUCED | Alcoholic drinks and soft drinks are excluded. | TEDB | O | 13.0: "The reduced rate excludes alcoholic beverages and soft drinks ." |
| books | 6 | REDUCED | Publications that consist mainly of publicity, private advertisements, or obscene or pornographic material are taxed at 23%. | TEDB | O | 6.0: "23% rate applies to books, newspapers and periodicals containing mainly publicity, private advertisements, obscene or pornographic material." |
| medicines | 6 | REDUCED | A few products (e.g. veterinary products and vitamins) are taxed at 23%. | TEDB | O | 6.0: "A few pharmaceutical products taxed at 23% (veterinarian purposes and vitamins, per ex.)" |
| air | null | – | Domestic flights are taxed at 6%. International passenger transport is zero-rated. | TEDB | O | 6.0 passenger-transport row (CPA "51.1 Passenger air transport services"): "International transport of passengers is subject to a zero rate." |
| transport | 6 | REDUCED | International passenger transport is zero-rated. | TEDB | O | as above; CPA 49.1, 49.3, 50.1, 50.3 |
| accommodation | 6 | REDUCED | Breakfast is included in the 6% if not invoiced separately. | TEDB | O | 6.0: "The reduced rate applies only to accommodation including breakfast, if not separately invoiced …" |
| culture | **NOT FOUND** | – | TEDB has no PT admission row, and the CIVA (Lista I) could not be opened. | – | – | No PT row with category "Admission to shows…" |

## RO: Romania (standard 21%). TEDB only, because legislatie.just.ro does not connect

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | 11 | REDUCED | Excluded: alcoholic drinks, non-alcoholic drinks of CN 2202, foods with added sugar of at least 10 g per 100 g (other than infant formula), and food supplements. | TEDB | O | 11.0: "Food, including beverages … except alcoholic beverages, non-alcoholic beverages NC 2202, foods with added sugar, whose total sugar content is at least 10g/100g product, other than milk formula for newborns … food supplements … art. 291 para (2) lett. b) of Fiscal Code" |
| restaurant | 11 | REDUCED | Alcoholic drinks and CN 2202 drinks are excluded. | TEDB | O | 11.0: "applied for restaurant and catering services, excluding alcoholic beverages as well as non-alcoholic beverages, falling within CN codes 2202 … art. 291 para. (2) letter n)" |
| books | 11 | REDUCED | Paper and electronic, including school textbooks, newspapers and magazines. Mainly video, music or advertising content is excluded. | TEDB | O | 11.0: "supply of school textbooks, books, newspapers and magazines, either on physical means of support and/or supplied electronically, except for those which have, wholly or predominantly, video or music audio content and those intended exclusively or mainly for advertising" |
| medicines | 11 | REDUCED | Medicines for human use. | TEDB | O | 11.0: "The reduced TVA rate is applied for the supply of medicines for human use. See art. 291 para. (2) letter a) of the Fiscal Code." |
| air | **NOT FOUND** | – | TEDB has no RO passenger-transport row at any rate. | – | – | No RO row with category "Transport of passengers…" |
| transport | **NOT FOUND** | – | As above. | – | – | as above |
| accommodation | 11 | REDUCED | Hotel and similar accommodation, including camping sites. | TEDB | O | 11.0: "accommodation in the hotel sector or sectors with similar function, including renting of camping sites … art. 291 para. (2) letter m)" |
| culture | null | – | 11% applies to castles, museums, memorial houses, monuments, and zoological and botanical gardens. TEDB does not show the rate for concerts, theatres or cinemas. | TEDB | O | 11.0: "allowing access to castles, museums, memorial houses, historical monuments, architectural and archaeological monuments, zoological and botanical gardens. See art. 291 para. (2) letter h)" |

## SE: Sweden (standard 25%). TEDB and Mervärdesskattelag (2023:200)

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | 6 | REDUCED | Temporary rate: 9 kap. 19 § ceases on 1 January 2028, when 12% returns. Tap water, spirits, wine and strong beer are excluded; bottled water is included. | riksdagen.se ML 9 kap. 19 § and 3 §; TEDB | O | 19 §: "Skatt tas ut med 6 procent … för leverans … av sådana livsmedel som avses i artikel 2 i EU:s livsmedelsförordning, med undantag för 1. vatten … 2. spritdrycker, vin och starköl." The heading is marked "/Rubriken upphör att gälla U:2028-01-01/"; 3 § "/Träder i kraft I:2028-01-01/ … 12 procent" |
| restaurant | 12 | REDUCED | Spirits, wine and strong beer are excluded. | riksdagen.se ML 9 kap. 5 § | O | "Skatt tas ut med 12 procent … för restaurang- och cateringtjänster, med undantag för den del av tjänsten som avser spritdrycker, vin och starköl." |
| books | 6 | REDUCED | Paper and electronic. Products wholly or mainly devoted to advertising are excluded. | riksdagen.se ML 9 kap. 9 §, 13 § | O | 9 §: "6 procent … 1. böcker, broschyrer, häften … 2. tidningar och tidskrifter …"; 13 §: "tillhandahållande på elektronisk väg av sådana produkter som avses i 9–12 §§" |
| medicines | null | – | Supplies of medicines to hospitals and of prescription medicines are exempt with a right to deduct. Other medicines have no reduced rate in 9 kap.; 25% under 9 kap. 2 § is an **inference**. | riksdagen.se ML 10 kap. 13 §, 13 kap. 10 § | O | 10 kap. 13 §: "Från skatteplikt undantas 1. leveranser av läkemedel till sjukhus, 2. leveranser av läkemedel som lämnas ut enligt recept …"; 13 kap. 10 § allows deduction for exempt transactions under "13 § om läkemedel" |
| air | null | – | Domestic flights are taxed at 6%. TEDB says international passenger transport is exempt. Under the Act, a passenger transport is supplied in Sweden only if no part of it takes place in another country. | riksdagen.se ML 9 kap. 8 §, 6 kap. 39 §; TEDB | O | 9 kap. 8 §: "6 procent … för persontransporttjänster"; 6 kap. 39 §: "En persontransporttjänst är tillhandahållen inom landet, om transporten inte till någon del genomförs i ett annat land."; TEDB: "International transports of passengers are exempted." |
| transport | 6 | REDUCED | Transport where the journey is only of minor importance is excluded. International transport is treated as above. | riksdagen.se ML 9 kap. 8 § | O | "Skatt tas ut med 6 procent … för persontransporttjänster, med undantag för sådan transport där resemomentet är av underordnad betydelse." |
| accommodation | 12 | REDUCED | Room letting in hotels and similar businesses, and camping sites. | riksdagen.se ML 9 kap. 4 § | O | "12 procent … för rumsuthyrning i hotellrörelse eller liknande verksamhet samt upplåtelse av campingplatser" |
| culture | 6 | REDUCED | Concerts, circus, theatre, opera, ballet, dance events and zoos. Museum services are 6% unless exempt (publicly run or supported museums). TEDB says cinemas and amusement parks are taxed at 25%. | riksdagen.se ML 9 kap. 14 §, 15 §; TEDB | O | 14 §: "6 procent … 1. tillträde till konserter, cirkus-, teater-, opera- eller balettföreställningar …"; TEDB: "Admission to amusement parks and cinemas are subject to the standard VAT rate." |

## SI: Slovenia (standard 22%). TEDB only, because pisrs.si returns 407

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | 9.5 | REDUCED | Some CN items are excluded, e.g. drinks of CN 2202 with added sugar or sweeteners, and sugar syrups and preparations for making drinks. | TEDB | O | 9.5 Foodstuffs row: "Except: … 2106: ex. sugar syrups and prep. for making bev. … 2202: ex. bev. cont. added sugar or sweeteners" |
| restaurant | 9.5 | REDUCED | Preparation of meals only. Alcoholic and non-alcoholic drinks are excluded. | TEDB | O | 9.5: "Applies to the preparation of meals, supply of alcoholic and non-alcoholic beverages excluded." |
| books | 5 | REDUCED | Paper and electronic. Material with more than 50% advertising, and music, film and games content, are excluded. | TEDB | O | 5.0: "Except: supply of material with more than 50 % of space to advertising and music, films, games … Includes also: electronic provision … to access electronic books, periodicals" |
| medicines | 9.5 | REDUCED | Some exceptions are listed in Art. 49 of the Implementing Rules. | TEDB | O | 9.5 pharmaceutical row, CN 3003, 3004 …: "Except: please see Article 49 of the Rules on the implementation of the Valued Added Tax Act" |
| air | 9.5 | REDUCED | The TEDB row includes CPA 51 air transport but does not say how international flights are treated (open question 5). | TEDB | O | 9.5 "Transport of passengers…", comments None; CPA "51 Air transport services" |
| transport | 9.5 | REDUCED | Rail, other land and water transport. | TEDB | O | same row; CPA "49.1 … 49.3 … 50 Water transport services" |
| accommodation | 9.5 | REDUCED | – | TEDB | O | 9.5; CPA 55.1, 55.2, 55.3, 55.9 |
| culture | 9.5 | REDUCED | – | TEDB | O | 9.5 admission row: "In the VATA-1 … there is only a descriptive name of services"; CPA 90, 91 |

## SK: Slovakia (standard 23%). TEDB only, because slov-lex redirects to a host that is not allowed

| Category | Rate | Basis | Note | Source URL | Type | Exact quote / data field |
|---|---|---|---|---|---|---|
| food | null | – | The item decides. Selected items in Annex 7 (e.g. fresh or chilled meat and fish, milk, butter, bread) are taxed at 5%. Other foods are taxed at 19%. Selected foods with high sugar or salt content are taxed at 23%. | TEDB | O | 5.0: "Only selected items - fresh or chilled meat, live fish, fresh or chilled fish, milk, butter, bread … Annex 7 of Act No. 222/2004"; 19.0: "All foodstuffs except the selected items taxed at 5 % rate and selected foods with increased sugar and salt content." |
| restaurant | 5 | REDUCED | Food only. Non-alcoholic drinks are taxed at 19% and alcoholic drinks at 23%. | TEDB | O | 5.0: "Reduced VAT rate on restaurant and catering services (only food provided)."; 19.0: "(only non-alcoholic beverages). Alcoholic beverages in restaurants to be taxed at a standard rate of 23 %." |
| books | 5 | REDUCED | Printed books, online books, and newspapers appearing at least four times a week. Products with more than 50% advertising are excluded. TEDB does not show the rate for other periodicals. | TEDB | O | 5.0 (category "Newspapers"): "Printed books, brochures, leaflets … except … in which advertising … represent … more than 50%"; CN 4901, "4902 10 00 Appearing at least four times a week"; CPA 58.11.3 On-line books |
| medicines | null | – | 5% applies to the items in the exhaustive list in Annex 7 (CN Chapter 30 among them). TEDB does not give the rate for medicines outside the list. | TEDB | O | 5.0: "Only selected items. Exhaustive list can be found in Annex 7 of Act No. 222/2004 Coll."; CN "30 CHAPTER 30 - PHARMACEUTICAL PRODUCTS" |
| air | **NOT FOUND** | – | TEDB has no SK passenger-transport row. Taking 23% from that absence would be an inference. | – | – | No SK row with category "Transport of passengers…" |
| transport | **NOT FOUND** | – | As above. | – | – | as above |
| accommodation | 5 | REDUCED | Accommodation as defined in Annex 7a (NACE 55). | TEDB | O | 5.0: "Accommodation and similar establishments as defined by NACE 55 code … Annex 7a of Act No. 222/2004 Coll." |
| culture | 5 | REDUCED | Theatre, puppet theatre, opera, ballet, musicals and similar performances, and museums. TEDB does not show the rate for cinemas. | TEDB | O | 5.0: "admission to theatrical performances, puppet theatre shows, opera, ballet, musicals, or other similar cultural performances, and services related to the operation of museums" |

---

## Counts

80 cells (10 states × 8 categories).

| Status | Count | Cells |
|---|---|---|
| Found (rate, or rate null with a sourced note) | **71** | All cells not listed below. All are type O: 0 S. |
| Inferred (flagged; must not be cleared) | **4** | LT food (21), LT restaurant (21), LV restaurant (21), MT restaurant (18) |
| Not found | **5** | PT culture, RO air, RO transport, SK air, SK transport |

Breakdown of the 71 found cells:
- 47 have a numeric rate. MT medicines counts here, at 0 (zero rate, exempt with credit).
- 24 have rate null with a note: either the item decides, or the category is exempt or zero-rated.
- 3 notes also contain a flagged inference about a sub-item that is not listed (LV transport taxis, MT transport taxis, SE non-prescription medicines).
- Found cells resting on TEDB only: all of LT, LU, PT, RO, SI and SK.
- Found cells confirmed in national law: IE (8, with TEDB), LV (7), MT (7), SE (8).

## Open questions

1. **PT situation date.** TEDB's latest PT situation is 2026/01/01, not 1 July 2026 or later. The Diário da República could not be read (JavaScript required). The PT cells need a CIVA (Lista I and II) check before clearing. PT culture is not in TEDB at all.
2. **Six states rest on TEDB only** (LT, LU, PT, RO, SI, SK). Each national law site was blocked or unreachable (Cloudflare, JavaScript-only, no connection, 407, redirect to a host that is not allowed). Can the team allow `redir.slov-lex.sk`, or check these by another approved route?
3. **LT food and restaurant.** TEDB has no rows, so 21% is only an inference. e-seimas (VAT Law art. 19) is behind a Cloudflare check.
4. **LU air.** The TEDB Art. 371 exemption row names rail, taxi and coach CPA codes, not air. Confirm that international flights fall under the same exemption (and whether any domestic air applies). Also, LU food: TEDB lists 3% food by CN code only. Which foods, if any, are at 8% or 17%?
5. **SI air and transport.** The 9.5% row has no comment. How are international passenger flights and journeys treated (exempt or 0%)?
6. **MT air, domestic.** Only international transport is exempt with credit (5th Sch. Part One item 4(1)). Are domestic flights (e.g. Malta–Gozo) taxed at 18%? Not checked.
7. **RO air, transport and culture (concerts, theatres, cinemas).** Not in TEDB. Fiscal Code art. 291 could not be opened.
8. **SK.** No TEDB row for passenger transport. Rates for periodicals other than newspapers, medicines outside Annex 7, and cinema or concert admission are not shown.
9. **Inferred cells** (LT food and restaurant, LV restaurant, MT restaurant). The law texts for LV and MT do support standard-rate treatment, by the general rule (LV s.41(1)1) and the closed list (MT Eighth Schedule). Under the team rule these stay flagged until a source states the rate for restaurants explicitly (e.g. a Revenue or tax-authority rate page).
10. **IE books.** TEDB's zero-rate row includes e-books, and its 9% row says "electronically supplied books". The Act (Sch. 2 para 9A) zero-rates the electronic supply of books, newspapers and audiobooks. I followed the Act; the TEDB 9% comment looks outdated.
11. **SE food.** The 6% rate is temporary: 12% returns on 1 January 2028 (ML 9 kap. 3 § in its future wording). The app should carry an end date, or the note will go stale.
12. **Regional rates.** The PT Azores (16%) and Madeira (22%) rows in TEDB are standard regional rates. Regional reduced rates for the eight categories are not in the TEDB data, so mainland rates only.
