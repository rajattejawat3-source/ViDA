# Growth Leader verification 4, batch 6: product-rate cells (30 November 2026)

Scope: an independent re-check of docs/research-round-8-batch6.md, which covers the 29 cells in src/products.js CELLS. National law prevails over TEDB.

## Method

**TEDB (type O):** my own VAT Search response from batch 1, covering all member states, dateTo 2026/11/29, situation 2026/07/01. Saved at `scratchpad/gv4/vat_resp.json`. I filtered it by programme for DE, ES, IT and NL.

**National law opened today (type O):**
- **ES:** Ley 37/1992 del IVA, consolidated text, "Última actualización publicada el 25/11/2026", art. 91. https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740
- **DE:** UStG § 12 and the full act. The Stand line reads "zuletzt geändert durch Art. 5 G v. 29.6.2026 I Nr. 197". https://www.gesetze-im-internet.de/ustg_1980/__12.html. gesetze-im-internet.de answered today.

**Not reachable:** NL Wet OB Tabel I (wetten.overheid.nl). The NL cells rest on TEDB.

All checks are dated 2026-11-30.

## Counts (29 cells)

- **CLEARED:** 23.
- **CLEARED WITH EDIT:** 6:
  - NL restaurant, NL transport, NL accommodation: a note is relabelled.
  - IT restaurant: a note is relabelled.
  - DE air: citation added.
  - DE accommodation: note reworded to the law.
- **Not cleared:** 0.
- **Parts relabelled "not yet checked":** 4 (section 2).

**Changes from Research:**
- The three conflicts the coordinator flagged are all **resolved in the app's favour by national law (O)**:
  - ES medicines 4%
  - ES books 4%, also digital
  - DE restaurant 7%
- Research's "not found" for the DE air note is now cleared (UStG § 26(3)).
- The ES food 4% item list is now cleared from Ley 37/1992.

---

## Focus conflicts

### ES medicines 4% (app) vs TEDB "Pharmaceutical products" 10%: the app is right

Ley 37/1992 art. 91.Dos.1.3.º (4%): "Los medicamentos de uso humano, así como las formas galénicas, fórmulas magistrales y preparados oficinales."

TEDB's 10% row is the 10% category in art. 91.Uno.1:
- 5.º "Los medicamentos de uso veterinario."
- 6.º a): "Los productos farmacéuticos comprendidos en el Capítulo 30 … distintos de los incluidos en el número 5.º … y de aquellos a los que les resulte de aplicación el tipo impositivo establecido en el número 3.º del apartado dos.1".

So human medicines are 4%; veterinary medicines and other Chapter 30 products are 10%. The TEDB row's own comment also mentions a 4% rate for contraception and sanitary protection.

**CLEARED (O):** ES medicines 4%. Suggested note: "Medicines for human use. Veterinary medicines and other pharmaceutical products are taxed at 10%."

### ES books 4%, also digital: the app is right

Art. 91.Dos.1.2.º: "Los libros, periódicos y revistas, incluso cuando tengan la consideración de servicios prestados por vía electrónica, que no contengan única o fundamentalmente publicidad y no consistan íntegra o predominantemente en contenidos de vídeo o música audible …"

**CLEARED (O)**, including the note "The rate also applies to digital versions."

### DE restaurant 7%, drinks 19%: the app is right

UStG § 12(2) no. 15: "die Restaurant- und Verpflegungsdienstleistungen, mit Ausnahme der Abgabe von Getränken."

TEDB has no row for it, because the situation date is 2026/07/01 and TEDB has not been updated. National law prevails.

**CLEARED (O)**, including the note "Drinks are taxed at 19%".

---

## 1. Cleared items (paste-ready, src/products.js SOURCES)

Every cell takes `checked: '2026-11-30'` and `sourceType: 'O'`. TEDB means https://ec.europa.eu/taxation_customs/tedb/#/vat-search (situation 2026/07/01).

| Cell | Rate or note | Source and quote |
|---|---|---|
| food NL | 9 | TEDB REDUCED 9.0 "Foodstuffs"; "Tabel I prov. a.1" |
| food DE | note (Annex 2: 7%, others 19%) | TEDB 7.0: "Annex 2 of the German VAT Act contains a list of goods falling under the reduced rate of 7%"; UStG § 12(2) no. 1 |
| food IT | note (4% basics, 10% meat, eggs, fish, honey) | TEDB 4.0: "Fresh milk …", "bread … ordinary bakery products"; TEDB 10.0: "Poultry eggs in shell", "Fresh fish …", "Natural honey", meat rows |
| food ES | note (basic natural foods 4%) | Ley 37/1992 art. 91.Dos.1.1.º: bread, bread flour, milk, cheese, eggs, fruit, vegetables, legumes, tubers and cereals "que tengan la condición de productos naturales", olive oils |
| restaurant DE | 7 (drinks 19%) | UStG § 12(2) no. 15, quoted above |
| restaurant ES | 10 | Art. 91.Uno.2.2.º "los de restaurantes y, en general, el suministro de comidas y bebidas para consumir en el acto"; TEDB 10.0 |
| books NL / DE / IT | 9 / 7 / 4 | TEDB rows as Research quoted (O) |
| books ES | 4 (also digital) | Art. 91.Dos.1.2.º |
| medicines NL / IT | 9 / 10 | TEDB rows as Research quoted (O) |
| medicines ES | 4 | Art. 91.Dos.1.3.º |
| air NL | 21 (standard) | TEDB: no reduced row for air transport |
| air ES | 10 | Art. 91.Uno.2.1.º "Los transportes de viajeros y sus equipajes"; TEDB 10.0 |
| air IT | 10 | TEDB 10.0 "Transport of passengers" |
| transport ES | 10 | Art. 91.Uno.2.1.º; TEDB 10.0 |
| transport IT | 10 | TEDB 10.0. Optional: TEDB also has a 5.0 passenger-transport row. |
| transport DE | note | UStG § 12(2) no. 10: rail ("im Schienenbahnverkehr") with no distance limit; buses, taxis, cable cars and ferries "innerhalb einer Gemeinde oder … nicht mehr als 50 Kilometer" |
| accommodation ES | 10 | Art. 91.Uno.2.2.º "Los servicios de hostelería, acampamento y balneario"; TEDB 10.0 |
| culture NL | 9 | TEDB "Tabel I prov. b.14 to b.15" |
| culture DE | 7 | UStG § 12(2) no. 7 a): "die Eintrittsberechtigung für Theater, Konzerte und Museen" |
| culture ES | 10 | Art. 91.Uno.2.6.º: "La entrada a bibliotecas, … museos, … teatros, circos, … conciertos" |

## 2. Parts not found or rejected: relabel "not yet checked"

1. **restaurant NL, note "Drinks containing alcohol are taxed at 21%":** the TEDB comment covers food only, and Tabel I could not be opened. Keep the 9%.
2. **restaurant IT, note "Item 121 of the Italian rate table":** the Tabella A item number is not in TEDB. Keep the 10%.
3. **transport NL, note "Hiring a bus with a driver is taxed at 21%":** the TEDB comment says "private bus transport" at 9%. That may contradict the note, so do not show it until Tabel I b.9 is opened. Keep the 9%.
4. **accommodation NL, the date "since 1 January 2026":** the 21% is supported by absence. TEDB at 2026/07/01 shows only camping at 9%, but no TEDB row gives the date. Show "21%" without the date, or keep the date labelled "not yet checked".

## 3. Wording corrections

1. **air DE** (CLEARED WITH EDIT, O): "Special rules apply to international air passenger transport (§ 26(3) UStG: the tax may be reduced or waived where no invoice shows VAT separately)."
   - Quote: "dass die Steuer für grenzüberschreitende Beförderungen von Personen im Luftverkehr niedriger festgesetzt oder ganz oder zum Teil erlassen wird, soweit der Unternehmer keine Rechnungen mit gesondertem Ausweis der Steuer (§ 14 Abs. 4) erteilt hat"
2. **accommodation DE** (CLEARED WITH EDIT, O): "7% for short-term accommodation (§ 12(2) no. 11 UStG). Services not directly part of the letting, even if included in the price, are taxed at 19%."
   - The examples "parking or sauna" are not in the law; drop them or mark them as examples.
   - Quote: "Satz 1 gilt nicht für Leistungen, die nicht unmittelbar der Vermietung dienen, auch wenn diese Leistungen mit dem Entgelt für die Vermietung abgegolten sind"
3. **medicines ES:** optionally add "Veterinary medicines and other pharmaceutical products: 10% (art. 91.Uno.1.5.º–6.º)".
4. **transport DE:** the app's note "For other cases the rate has not been source-checked" can now become "Other passenger transport: 19% (standard rate)". This follows from § 12(2) no. 10 listing only these cases; it is a derived statement.
