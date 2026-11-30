# Research round 8, batch 6: product-rate cells (30 November 2026)

Status: Research Leader report, NOT yet verified by the Growth Leader. Nothing here is in the app.
Scope: the 29 cleared cells in src/products.js CELLS (class D).

Method
- Source: the Commission's Taxes in Europe Database (TEDB), VAT Search, all member states, "To" = 2026/11/29. This is the same opened run as batch 1 (type O): https://ec.europa.eu/taxation_customs/tedb/#/vat-search. The response was saved as research6/vat_resp.json in the scratchpad.
- TEDB lists reduced rates by Annex III category, with member-state comments. Situation date is 2026/07/01 for all rows used here. The data is supplied by the member states.
- A cell is CONFIRMED when the TEDB category and the app's item agree. NOT FOUND means TEDB does not show that item at that rate.
- Checked 29 to 30 Nov 2026.

| Category | CC | App cell | TEDB evidence (exact) | Verdict |
|---|---|---|---|---|
| food | NL | 9 | REDUCED 9.0, "Foodstuffs …"; comment "Tabel I prov. a.1: foodstuff for human consumption …" | CONFIRMED |
| food | DE | note: Annex 2 items 7%, others 19% | REDUCED 7.0, "Foodstuffs …"; comment "Annex 2 of the German VAT Act contains a list of goods falling under the reduced rate of 7% such as live animals, meat, milk and so on." | CONFIRMED |
| food | IT | note: 4% basic, 10% meat/eggs/fish/honey; item decides | REDUCED 4.0, 5.0 and 10.0 rows under "Foodstuffs …" | CONFIRMED that 4/5/10 exist. Which items fall under which rate was not checked. |
| food | ES | note: basic natural foods 4%; other rates | REDUCED 10.0 "Foodstuffs …"; 4.0 under "Exemptions and super-reduced rates (Article 105a(1) …)" with comment "-" | CONFIRMED that 10% applies to foodstuffs and a 4% super-reduced rate exists. The 4% item list is NOT FOUND in TEDB. |
| restaurant | NL | 9 (alcohol 21%) | REDUCED 9.0 "Restaurant and catering services …"; comment "Tabel I prov. b.12: serving out foodstuffs for human consumption, for use on site …" | CONFIRMED |
| restaurant | DE | 7 (drinks 19%) | No restaurant/catering row for DE in TEDB at 2026/07/01 | NOT FOUND. TEDB does not show the 2026 restaurant reduction; keep "not yet checked" or use the UStG § 12 text when reachable. |
| restaurant | ES | 10 | REDUCED 10.0 "Restaurant and catering services …" | CONFIRMED |
| restaurant | IT | 10 | REDUCED 10.0 "Restaurant and catering services …" | CONFIRMED |
| books | NL | 9 | REDUCED 9.0 "Supply … of books, newspapers and periodicals …"; comment "Tabel I prov. a.30, b.2, b.21: digital or physical supplies …" | CONFIRMED |
| books | DE | 7 | REDUCED 7.0 books row; comment "… such as printed books, music, maps and so on" | CONFIRMED |
| books | IT | 4 (super-reduced) | REDUCED 4.0 "Supply … of books, newspapers and periodicals …" | CONFIRMED |
| books | ES | 4 (also digital) | only the generic 4.0 "Exemptions and super-reduced rates (Article 105a(1) …)" row | NOT FOUND (item not shown) |
| medicines | NL | 9 | REDUCED 9.0 "Pharmaceutical products …"; comment "Tabel I prov. a.6: medicines as referred to in article 1-1-B of the 'Geneesmiddelenwet' …" | CONFIRMED |
| medicines | IT | 10 | REDUCED 10.0 "Pharmaceutical products …"; comment "Medicines ready for human or veterinary use, including homeopathic products …" | CONFIRMED |
| medicines | ES | 4 | REDUCED 10.0 "Pharmaceutical products …"; 4% item not shown | NOT FOUND for 4%. TEDB shows 10% for pharmaceutical products; the 4% for medicines for human use may sit under the generic super-reduced row. Check Ley 37/1992 art. 91 (BOE is reachable). |
| air | NL | 21 (standard) | no reduced row for air transport (the NL passenger transport comment lists bus, public transport and taxi only) | CONFIRMED by absence (standard rate applies) |
| air | ES | 10 | REDUCED 10.0 "Transport of passengers and their accompanying luggage" | CONFIRMED (category level) |
| air | IT | 10 | REDUCED 10.0 "Transport of passengers …" (IT also has a 5.0 row) | CONFIRMED (category level) |
| air | DE | note: special rules for international flights | – | NOT FOUND (not a rate; TEDB does not address it) |
| transport | NL | 9; bus hire 21% | REDUCED 9.0; comment "Tabel I prov. b.9: private bus transport; public transport and taxi transport as referred to in Article 1 of the 'Wet personenvervoer 2000' …" | CONFIRMED for 9%. The "bus hire with driver 21%" note is NOT FOUND (the comment mentions "private bus transport" at 9%; check the full Tabel I b.9 wording). |
| transport | ES | 10 | REDUCED 10.0 "Transport of passengers …" | CONFIRMED |
| transport | IT | 10 | REDUCED 10.0 and 5.0 "Transport of passengers …" | CONFIRMED for 10%. A 5% row also exists; note it. |
| transport | DE | note: rail 7%; local up to 50 km 7% | REDUCED 7.0; comment "Reduced rate on local transport (within a local community or if the transport distance does not exceed 50 km) and rail-bound transport." | CONFIRMED |
| accommodation | ES | 10 | REDUCED 10.0 "Accommodation provided in hotels …" | CONFIRMED |
| accommodation | NL | 21 since 1 Jan 2026 | the only NL accommodation row is REDUCED 9.0 with comment "Tabel I prov. b.10: providing the opportunity to camp …" (camping only) | CONFIRMED by absence for hotels (only camping stays at 9%) |
| accommodation | DE | 7; ancillary services 19% | REDUCED 7.0; comment "Only for short-term accommodation." | CONFIRMED for 7%. The ancillary-services note is not in TEDB. |
| culture | NL | 9 | REDUCED 9.0 "Admission to shows …"; comment "Tabel I prov. b.14 to b.15: granting (physical) access to circusses; zoos; public museums … music and stage performances …" | CONFIRMED |
| culture | DE | 7 | REDUCED 7.0; comment "Reduced rate only on admissions to theatres, concerts and museums, as well as circus performances …" | CONFIRMED |
| culture | ES | 10 | REDUCED 10.0 "Admission to shows, theatres … museums …" | CONFIRMED |

## Counts (29 cells)
- CONFIRMED: 23. This includes 2 confirmed by absence (NL air, NL accommodation) and 3 confirmed only at category level or partly (IT food, ES food, NL transport).
- NOT FOUND: 5 (DE restaurant 7%, ES books 4%, ES medicines 4%, DE air note, and the ES food 4% item list counted with ES food). The NL bus-hire note is not found but counted under NL transport.
- All type O (TEDB opened).

Flag: DE restaurant 7% is not in TEDB's 2026/07/01 situation. Either TEDB has not been updated or the rate is recorded elsewhere. Do not treat the absence as proof against the app; open § 12 UStG when gesetze-im-internet.de is reachable.
