# ES Spain: country research (researcher brief, Research Leader house rules)

Researcher: country researcher for ES. Date of all checks: **30 November 2026**. Branch `team-updates-11`.

**Scope.** All 70 ledger items with `scope` "ES" and state S (18) or L (52) in `docs/verification-ledger.json`. The 19 O items (ES-660, 661, 662, 668, 670, 671, 677, 678, 684, 724, 726 and the product cells ES-1415 to 1422) are out of scope and were not re-checked. Current text was read from `src/es.js`, `src/checklists.js` (ES), `src/timeline.js` (`es-2027`), `src/legal.js` (`es`) and `src/oss.js` (PORTALS.ES).

**Method.** Every BOE and Commission page below was opened with curl's default user-agent (type **O**); HTML was converted to text locally. All Agencia Tributaria hosts (sede.agenciatributaria.gob.es, www3.agenciatributaria.gob.es, www.agenciatributaria.es), face.gob.es, the foral hosts and the vendor pages were refused by the network proxy (CONNECT 403); nothing was worked around. For those, official search results were used (type **S**). No personal data was sent. Quotes are verbatim Spanish (or English on the Commission page) with an English gloss in brackets. BOE consolidated texts are informative ("no tiene valor jurídico"); where it matters the original publication was also opened.

## Sources opened (referenced by tag)

| Tag | Page | What it is | Seen |
|---|---|---|---|
| RD238 | https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295 | Real Decreto 238/2026, de 25 de marzo («BOE» núm. 79, de 31 de marzo de 2026), original text | O, 30 Nov 2026 |
| RD238c | https://www.boe.es/eli/es/rd/2026/03/25/238/con | Same, consolidated (last update published 31/03/2026) | O, 30 Nov 2026 |
| HAC | https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587 | Orden HAC/1028/2026, de 2 de octubre («BOE» núm. 247, de 05/10/2026; entrada en vigor 06/10/2026) | O, 30 Nov 2026 |
| RDL43 | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701 | Real Decreto-ley 43/2026, de 24 de noviembre («BOE» núm. 293, de 25 de noviembre de 2026; in force 26/11/2026) | O, 30 Nov 2026 |
| L25 | https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722 | Ley 25/2013 (B2G e-invoicing), consolidated (last update 13/06/2015) | O, 30 Nov 2026 |
| LIVA | https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740 | Ley 37/1992 del IVA, consolidated (last update published 25/11/2026) | O, 30 Nov 2026 |
| RIVA | https://www.boe.es/buscar/act.php?id=BOE-A-1992-28925 | RD 1624/1992, VAT Regulation, consolidated (last update 25/11/2026) | O, 30 Nov 2026 |
| RF | https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696 | RD 1619/2012, Invoicing Regulation, consolidated (last update 31/03/2026) | O, 30 Nov 2026 |
| RSIF | https://www.boe.es/buscar/act.php?id=BOE-A-2023-24840 | RD 1007/2023, invoicing-software regulation (VERI*FACTU), consolidated (last update 25/11/2026) | O, 30 Nov 2026 |
| LGT | https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186 | Ley 58/2003 General Tributaria, consolidated (last update 25/11/2026) | O, 30 Nov 2026 |
| CCOM | https://www.boe.es/buscar/act.php?id=BOE-A-1885-6627 | Código de Comercio, consolidated | O, 30 Nov 2026 |
| L56 | https://www.boe.es/buscar/act.php?id=BOE-A-2007-22440 | Ley 56/2007 (art. 2 bis, B2B e-invoicing), consolidated (last update 21/12/2024) | O, 30 Nov 2026 |
| L18 | https://www.boe.es/buscar/act.php?id=BOE-A-2022-15818 | Ley 18/2022 (Crea y Crece) | O, 30 Nov 2026 |
| RGAT | https://www.boe.es/buscar/act.php?id=BOE-A-2007-15984 | RD 1065/2007 (general tax management regulation), consolidated | O, 30 Nov 2026 |
| RIRPF | https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820 | RD 439/2007, IRPF Regulation, consolidated | O, 30 Nov 2026 |
| O1074 | https://www.boe.es/buscar/act.php?id=BOE-A-2014-6662 | Orden HAP/1074/2014 (FACe and entry points), consolidated (last update 12/07/2016) | O, 30 Nov 2026 |
| O1650 | https://www.boe.es/buscar/doc.php?id=BOE-A-2015-8844 | Orden HAP/1650/2015 (amends HAP/1074/2014) | O, 30 Nov 2026 |
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108901/eInvoicing+in+Spain | Commission page "eInvoicing in Spain" (last updated Oct 19, 2026) | O, 30 Nov 2026 |
| S-CAL | Search result (allowed domains agenciatributaria.gob.es) listing https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html "Agencia Tributaria: Calendario de implantación" | Search extract | S, 30 Nov 2026 |
| S-VF | Search result listing https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html and the AEAT news item of 25 Nov 2026 on RDL 43/2026 | Search extract | S, 30 Nov 2026 |
| S-OSS | Search result listing https://sede.agenciatributaria.gob.es/Sede/en_gb/iva/iva-comercio-electronico/cuestiones-generales.html | Search extract | S, 30 Nov 2026 |
| S-TBAI | Search result (gipuzkoa.eus, araba.eus, batuz.eus) on TicketBAI | Search extract | S, 30 Nov 2026 |

## Summary of verdicts

| | Count |
|---|---|
| Items in scope | 70 (S 18, L 52) |
| CONFIRMED | 37 (S items 15, L items 22) |
| CORRECTED | 30 (S items 3, L items 27, of which 10 are legal rows that were "(Not yet checked)") |
| NOT FOUND | 3 (vendor sources ES-717, ES-718, ES-720: not official, hosts blocked) |
| S upgraded to O | 16 of 18. Still S: ES-709 (AEAT calendar) and ES-1201 (AEAT OSS page); all AEAT hosts refused by the proxy |

**Key findings (highest risk first)**
1. **Status reporting (ES-664).** The guide says the recipient "must report". RD 238/2026 transitional provision 3 makes it voluntary for natural persons and income-attribution entities with volume ≤ €8m for 12 months after their start date (that is, until 6 October 2029, derived). The four-day limit and the separate duty to report payment or rejection to the public solution (art. 12) are missing.
2. **VERI*FACTU wording (ES-682, ES-725, ES-685).** RDL 43/2026 moves the deadline for adapting to the whole invoicing-software regulation (RD 1007/2023), not only to VERI*FACTU; VERI*FACTU is one of the two modes. Exclusion of the Basque Country and Navarre turns on tax domicile (RD 1007/2023 art. 1: it applies to those "con domicilio fiscal en territorio común").
3. **Equivalence surcharge (ES-691, ES-697, ES-699).** RD 1619/2012 art. 16.4 requires **separate invoices** for supplies carrying the surcharge, stating its rate and amount. Retailers in the scheme still charge VAT to customers (LIVA art. 154.Tres); they do not file or pay it.
4. **Retention (ES-694).** The VAT Act article is **165.Uno**, not 164; investment gold is 5 years (art. 140 sexies); the Commercial Code (art. 30) covers books, correspondence, documentation and vouchers.
5. **Recipient NIF (ES-706)** is not required on every B2B invoice; RD 1619/2012 art. 6.1.d lists three cases.
6. **Issue deadline (ES-688).** "before the 16th of the month after the month in which VAT became chargeable", not "month of supply".
7. **Commission page (ES-710)** is official and opens, but its VERIFACTU text ("from 1 January 2027 ... from 1 July 2027") is superseded by RDL 43/2026, and it says "No Business-to-Government (B2G) eInvoicing mandate exists", which differs from Law 25/2013 art. 4 (mandatory for listed entities). Keep the link but do not cite it for these two points.
8. **Small businesses (ES-844, new).** RDL 43/2026 adds an optional annual VAT return scheme for natural persons with volume ≤ €85,000 from 1 January 2027 (LIVA arts. 163 novovicies to 163 duotricies, "No vigente aún"). No SME VAT exemption was found in the VAT Act.

---

## 1. Statuses
No status item is in scope (ES-661, ES-668, ES-671 are O). Note for the COO: EC (O) says "No Business-to-Government (B2G) eInvoicing mandate exists, but since 1 January 2015, all public sector entities are required to receive and process structured eInvoices". The guide's B2G status follows L25 art. 4 (quoted under ES-672), which is the stronger source.

## 2. Dates, thresholds and article numbers

### ES-679 · `timeline[2]`
- **Current:** "6 Oct 2026: Order HAC/1028/2026 on the public e-invoicing solution in force."
- **Verdict: CONFIRMED** (S → O) · **URL:** HAC · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "Publicado en: «BOE» núm. 247, de 05/10/2026. Entrada en vigor: 06/10/2026" and "Esta orden entrará en vigor el día siguiente al de su publicación en el «Boletín Oficial del Estado», dándose inicio al cómputo de los plazos previstos en la disposición final octava de la Ley 18/2022 ... y en las disposiciones transitorias primera a tercera y disposición final cuarta, del Real Decreto 238/2026" [published 5 Oct 2026, in force 6 Oct 2026; the day after publication, starting the periods of RD 238/2026].

### ES-680 · `timeline[3]`
- **Current:** "6 Oct 2027: B2B e-invoicing mandatory for businesses with turnover above €8 million."
- **Verdict: CONFIRMED** (S → O; derived date) · **URL:** RD238 final provision 4; HAC · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (RD238 DF 4.1):** "la aplicación efectiva de este real decreto quedará diferida en los siguientes términos, contados desde la entrada en vigor de la orden ministerial ...: a) Doce meses después, para los empresarios y profesionales cuyo volumen de operaciones, calculado conforme al artículo 121 de la Ley 37/1992 ..., haya excedido de 8 millones de euros durante el año natural inmediato anterior." [effective application deferred, counted from the Order's entry into force: (a) 12 months later for businesses whose volume of operations exceeded €8m in the previous calendar year.] 6 Oct 2026 + 12 months = 6 Oct 2027.
- S-CAL (S) agrees: "exigible a los 12 meses (6 de octubre de 2027), para grandes empresarios y profesionales".
- Optional precision: "volume of operations" (art. 121 VAT Act) rather than "turnover".

### ES-681 · `timeline[4]`
- **Current:** "6 Oct 2028: B2B e-invoicing mandatory for all other businesses."
- **Verdict: CONFIRMED** (S → O; derived date) · **URL:** RD238 DF 4.1.b · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "b) Veinticuatro meses después, para el resto de los empresarios y profesionales." [24 months later for all other businesses.]

### ES-682 · `timeline[5]`
- **Current:** "6 Oct 2028: Invoicing software must be adapted to VERI*FACTU."
- **Verdict: CORRECTED** (S → O) · **URL:** RDL43 final provision 1; RSIF art. 7 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "6 Oct 2028: Invoicing software must comply with the invoicing-software regulation (RD 1007/2023), either as a VERI*FACTU system or as a system that keeps the records itself (derived date: end of the second Real Decreto 238/2026 period)."
- **Quote (RDL43, new DF 4 of RD 1007/2023):** "los obligados tributarios a que se refiere el artículo 3.1 deberán tener adaptados los sistemas informáticos a las características y requisitos establecidos en este reglamento y en su normativa de desarrollo cuando se produzca el transcurso del plazo previsto en la letra b) del apartado 1 de la disposición final cuarta del Real Decreto 238/2026" [taxpayers must have their systems adapted to this regulation when the period in DF 4.1(b) of RD 238/2026 has elapsed.]
- **Quote (RSIF art. 7):** "podrán utilizar una de las dos opciones siguientes: a) Un sistema informático que cumpla los requisitos ... b) La aplicación informática que a tal efecto pueda desarrollar la Administración tributaria." VERI*FACTU is the art. 16 "Sistema de emisión de facturas verificables", a variant of option (a).
- S-VF (S): AEAT note says systems must be adapted "antes del 6 de octubre de 2028".

### ES-683 · `changes[0]`
- **Current:** "2026-11-25: Real Decreto-ley 43/2026 ties the VERI*FACTU software deadline to the end of the second Real Decreto 238/2026 period, that is before 6 October 2028."
- **Verdict: CONFIRMED** (S → O) · **URL:** RDL43 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "«BOE» núm. 293, de 25 de noviembre de 2026" and preamble: "la fecha límite de adaptación coincidirá con el transcurso del último plazo previsto en el Real Decreto 238/2026" [the adaptation deadline will coincide with the end of the last period in RD 238/2026]. In force: "Fecha de entrada en vigor: 26/11/2026". (A Real Decreto-ley still needs validation by the Congress; not checked.)

### ES-776 · timeline node `es-2027`
- **Current:** "2027-10-06 [upcoming] Spain: B2B e-invoicing above €8 million: Under Real Decreto 238/2026, businesses with a volume of operations above €8 million must issue B2B e-invoices from 6 October 2027 (12 months after Order HAC/1028/2026 took effect); all others from 6 October 2028."
- **Verdict: CONFIRMED** (S → O) · **URL:** RD238 DF 4.1; HAC · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** as ES-680 and ES-681. The node's legal cites ("final provision 4.1", "in force 6 October 2026") match.

### ES-841 · legal row `es.reverse`
- **Current:** "art. 84, Uno.2 (operations by non-established persons)"
- **Verdict: CORRECTED** (S → O) · **URL:** LIVA art. 84 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "art. 84, Uno.2.º: letter a) supplies by persons not established in the VAT territory; letters b) to g) gold, scrap and waste, emission allowances, certain real-estate supplies, construction work between developer and contractor (f), and silver, platinum, palladium, mobile phones, consoles, laptops and tablets (g)"
- **Quote:** "2.º Los empresarios o profesionales para quienes se realicen las operaciones sujetas al Impuesto en los supuestos que se indican a continuación: a) Cuando las mismas se efectúen por personas o entidades no establecidas en el territorio de aplicación del Impuesto." [2. Businesses for whom taxable supplies are made, in these cases: (a) where they are made by persons not established in the VAT territory.] Letters b) to g) follow (see ES-700).

### ES-835 · legal main act `es.main`
- **Current:** "Ley 37/1992, de 28 de diciembre, del Impuesto sobre el Valor Añadido BOE-A-1992-28740"
- **Verdict: CONFIRMED** (S → O) · **URL:** LIVA · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** page title "Ley 37/1992, de 28 de diciembre, del Impuesto sobre el Valor Añadido." «BOE» núm. 312, de 29/12/1992; "Última actualización publicada el 25/11/2026" [last update published 25 Nov 2026, i.e. RDL 43/2026].

### ES-676 · `simplified`
- **Current:** "A simplified invoice (factura simplificada) is allowed up to €400 including VAT, and up to €3,000 for retail sales, hospitality, passenger transport and certain other activities."
- **Verdict: CONFIRMED** · **URL:** RF art. 4 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "a) Cuando su importe no exceda de 400 euros, Impuesto sobre el Valor Añadido incluido" and "cuando su importe no exceda de 3.000 euros, Impuesto sobre el Valor Añadido incluido, en las operaciones que se describen a continuación: a) Ventas al por menor ... d) Transportes de personas y sus equipajes. e) Servicios de hostelería y restauración prestados por restaurantes, bares, cafeterías, horchaterías, chocolaterías y establecimientos similares, así como el suministro de bebidas o comidas para consumir en el acto." [up to €400 incl. VAT; up to €3,000 incl. VAT for retail sales, passenger transport, hospitality and restaurant services by restaurants, bars, cafés and similar, and food and drink for immediate consumption, among others.]

## 3. Checklist items

### ES-722 · `es-1`
- **Current:** "Choose a private e-invoicing platform or the tax agency's public solution. (deadline 2027-10-06)"
- **Verdict: CONFIRMED** (S → O) · **URL:** RD238 arts. 5.2 and 6.1; DF 4.1.a · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "La facturación electrónica podrá realizarse mediante plataformas privadas de intercambio de facturas electrónicas, mediante la solución pública de facturación electrónica o mediante la combinación de ambas vías." [e-invoicing may be done through private platforms, the public solution, or both.] Also art. 6.1: without an express agreement "se entenderá que optan por la solución pública de facturación electrónica" [they are deemed to choose the public solution]. Optional addition: art. 6.3 requires a business that receives through a private platform to publish its entry point.

### ES-723 · `es-2`
- **Current:** same text, deadline 2028-10-06.
- **Verdict: CONFIRMED** (S → O) · **URL:** RD238 arts. 5.2, 6.1; DF 4.1.b · **Type:** O · **Seen:** 30 Nov 2026 · **Quote:** as ES-722 and ES-681.

### ES-725 · `es-4`
- **Current:** "Adapt invoicing software to VERI*FACTU. (deadline 2028-10-06)"
- **Verdict: CORRECTED** (S → O) · **URL:** RDL43 DF 1; RSIF arts. 3 and 7 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Adapt invoicing software to the invoicing-software regulation (RD 1007/2023): VERI*FACTU or record-keeping mode. Not needed if you keep your VAT books through SII. (deadline 2028-10-06)"
- **Quote:** as ES-682; RSIF art. 3.3: "El presente Reglamento no se aplicará a los contribuyentes que lleven los libros registros en los términos establecidos en el apartado 6 del artículo 62 del Reglamento del Impuesto sobre el Valor Añadido" [the regulation does not apply to taxpayers keeping their books under art. 62.6 VAT Regulation (SII)].

## 4. Legal rows (all "(Not yet checked)" except es.reverse above)

All CORRECTED: the row is empty, and the replacement text below is what the sources support. Type O, seen 30 Nov 2026.

| Id | Key | Replacement (`art`) | URL | Quote (gloss) |
|---|---|---|---|---|
| ES-836 | es.content | RD 1619/2012 art. 6 (full invoice), art. 7 (simplified invoice; 7.2 data a business recipient may demand); art. 6.5 (QR code and VERI*FACTU legend for invoices from invoicing software) | RF | "Toda factura y sus copias contendrán los datos o requisitos que se citan a continuación" (every invoice must contain the following details) |
| ES-837 | es.deadline | RD 1619/2012 art. 11: at the time of the supply; to a business, before the 16th of the month after the month in which the VAT became chargeable | RF | "las facturas deberán expedirse antes del día 16 del mes siguiente a aquél en que se haya producido el devengo del Impuesto" (before the 16th of the month following the chargeable event) |
| ES-838 | es.simplified | RD 1619/2012 art. 4 (up to €400 incl. VAT; up to €3,000 for listed activities); art. 7 (content) | RF | "cuando su importe no exceda de 400 euros, Impuesto sobre el Valor Añadido incluido" |
| ES-839 | es.retention | VAT Act art. 165.Uno (limitation period; regularisation period plus four years); art. 140 sexies (investment gold, 5 years); RD 1619/2012 art. 19; General Tax Act art. 66 (4 years); Commercial Code art. 30 (6 years) | LIVA; RF; LGT; CCOM | "deberán conservarse, incluso por medios electrónicos, durante el plazo de prescripción del Impuesto" (must be kept for the VAT limitation period) |
| ES-840 | es.einvoice | B2B: Ley 56/2007 art. 2 bis; Real Decreto 238/2026 (arts. 3 to 12, final provision 4); RD 1619/2012 arts. 8 bis, 9 and 10. B2G: Ley 25/2013 arts. 4 to 6 | L56; RD238; RF; L25 | "Todos los empresarios y profesionales deberán expedir, remitir y recibir facturas electrónicas en sus relaciones comerciales con otros empresarios y profesionales." (all businesses must issue, send and receive e-invoices with other businesses) |
| ES-842 | es.rates | VAT Act art. 90.Uno (21%); art. 91.Uno (10%); art. 91.Dos (4%); art. 161 (equivalence surcharge 5.2%, 1.4%, 0.5%, 1.75%) | LIVA | "El Impuesto se exigirá al tipo del 21 por ciento, salvo lo dispuesto en el artículo siguiente." |
| ES-843 | es.oss | VAT Act Title IX chapter XI: arts. 163 septiesdecies to 163 vicies (non-Union scheme), 163 unvicies to 163 quatervicies (Union scheme), 163 quinvicies to 163 octovicies (import scheme) | LIVA | Chapter title "Regímenes especiales aplicables a las ventas a distancia y a determinadas entregas interiores de bienes y prestaciones de servicios." |
| ES-844 | es.smallbiz | No VAT exemption for small businesses found in the VAT Act. From 1 Jan 2027: optional annual-return scheme for natural persons and income-attribution entities with volume of operations up to €85,000 (VAT Act arts. 163 novovicies to 163 duotricies, added by RDL 43/2026) | LIVA | "cuyo volumen de operaciones durante el año natural anterior no haya superado los 85.000 euros" (whose volume in the previous year did not exceed €85,000); marked "Texto añadido, publicado el 25/11/2026, en vigor a partir del 01/01/2027. [No vigente aún]" |
| ES-845 | es.reporting | SII: VAT Regulation art. 62.6 and art. 69 bis (records within four days); invoicing software: RD 1007/2023 (VERI*FACTU); e-invoice status and payment: RD 238/2026 arts. 10 and 12 | RIVA; RSIF; RD238 | "deberán llevarse a través de la Sede electrónica de la Agencia Estatal de Administración Tributaria, mediante el suministro electrónico de los registros de facturación" |
| ES-846 | es.penalties | General Tax Act art. 201 (1% of the operations for invoicing defects; 2%, or €300 per operation, for invoices not issued or kept; 75% for false invoices); art. 201 bis (software: €150,000 per year and type for producers, €50,000 per year for holding uncertified or altered systems); Ley 56/2007 art. 2 bis.9 (warning or up to €10,000 for companies that do not offer consumers e-invoices where obliged) | LGT; L56 | "La sanción consistirá en multa pecuniaria proporcional del uno por ciento del importe del conjunto de las operaciones que hayan originado la infracción." (fine of 1% of the operations concerned) |

## 5. National fields and rules

### ES-685 · `national[0]` VERI*FACTU QR code and legend
- **Current:** "(—; RD 1007/2023): For invoices produced with invoicing software, which must be adapted by the end of the second Real Decreto 238/2026 period, that is before 6 October 2028 (RDL 43/2026). The legend appears when invoice records are sent to the tax agency in real time. Not required for taxpayers on SII or in the Basque Country and Navarre."
- **Verdict: CORRECTED** · **URL:** RF art. 6.5; RSIF arts. 1, 3.3, 16; RDL43 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement note:** "For invoices produced with invoicing software, which must be adapted by the end of the second Real Decreto 238/2026 period (6 October 2028, RDL 43/2026). Every such invoice carries the QR code; the legend “Factura verificable en la sede electrónica de la AEAT” or “VERI*FACTU” appears only when the system sends all invoice records to the tax agency (VERI*FACTU mode). Not required for taxpayers who keep their VAT books through SII, or whose tax domicile is in the Basque Country or Navarre (foral rules apply)." Basis: "RD 1619/2012 art. 6.5; RD 1007/2023".
- **Quote (RF art. 6.5):** "a) La representación gráfica del contenido parcial de la factura mediante un código “QR”. ... b) Estas facturas, sean electrónicas o no, incorporarán además la frase “Factura verificable en la sede electrónica de la AEAT” o “VERI*FACTU” únicamente en aquellos casos en los que el sistema informático realice la remisión de todos los registros de facturación a la Agencia Estatal de Administración Tributaria" [(a) a QR code; (b) the phrase only where the system sends all invoice records to the AEAT.]
- **Quote (RSIF art. 1.3):** "el presente Reglamento será de aplicación a los obligados tributarios ... cuando tengan su domicilio fiscal en territorio común." [for the Basque Country and Navarre, the regulation applies to taxpayers with tax domicile in the common territory.]

### ES-686 · `national[1]` DIR3 codes
- **Current:** "(Facturae AdministrativeCentres; Law 25/2013; Facturae): Accounting office, managing body and processing unit. The administration provides them, usually in the contract."
- **Verdict: CORRECTED** · **URL:** O1074 Annex I; O1650; L25 art. 9.1 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** basis "Law 25/2013 art. 9.1; Order HAP/1074/2014, Annex I"; note "Accounting office (role 01), managing body (02) and processing unit (03), each as its DIR3 directory code; mandatory. The proposing body (04) is optional." Drop "usually in the contract" (not found in any source opened). The Facturae tag name "AdministrativeCentres" could not be read (the BOE HTML strips the tag); keep it only if checked against the Facturae schema.
- **Quote (O1074 Annex I):** "Dentro del documento de factura electrónica será obligatorio, para la correcta remisión de la factura al órgano destinatario final, informar del órgano gestor, la unidad tramitadora y la oficina contable destinatarios. Y opcionalmente, del órgano proponente." and "El código del centro será el código de dicha unidad en el sistema «Directorio Común de Unidades Orgánicas y Oficinas DIR3»" [it is mandatory to state the managing body, processing unit and accounting office; optionally the proposing body. The centre code is the unit's DIR3 code.]

### ES-687 · `rules[0]` Who must be invoiced
- **Verdict: CONFIRMED** · **URL:** RF arts. 2.1 and 4 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "los empresarios o profesionales están obligados a expedir factura y copia de esta por las entregas de bienes y prestaciones de servicios que realicen en el desarrollo de su actividad ... sin más excepciones que las previstas en él." [businesses must invoice all supplies, with no exceptions beyond those in the Regulation.] Simplified invoice: art. 4 (see ES-676).

### ES-688 · `rules[1]` Deadline
- **Current:** "Issue the invoice at the time of supply. Where the customer is a business, it may be issued by the 15th day of the month after the month of supply. [Art. 11 RD 1619/2012]"
- **Verdict: CORRECTED** · **URL:** RF art. 11 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Issue the invoice at the time of supply. Where the customer is a business acting as such, issue it before the 16th day of the month after the month in which the VAT became chargeable. [Art. 11 RD 1619/2012]"
- **Quote:** "1. Las facturas deberán ser expedidas en el momento de realizarse la operación. No obstante, cuando el destinatario de la operación sea un empresario o profesional que actúe como tal, las facturas deberán expedirse antes del día 16 del mes siguiente a aquél en que se haya producido el devengo del Impuesto correspondiente a la citada operación."

### ES-689 · `rules[2]` Mandatory wording
- **Verdict: CONFIRMED** · **URL:** RF art. 6.1 l), m), p) · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "l) ... la mención «facturación por el destinatario». m) En el caso de que el sujeto pasivo del Impuesto sea el adquirente o el destinatario de la operación, la mención «inversión del sujeto pasivo». ... p) En el caso de aplicación del régimen especial del criterio de caja la mención «régimen especial del criterio de caja." (Also n) travel agents and o) second-hand goods, art and antiques.)

### ES-690 · `rules[3]` Rates
- **Verdict: CONFIRMED** · **URL:** LIVA arts. 90 and 91 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "El Impuesto se exigirá al tipo del 21 por ciento"; art. 91.Uno: "Se aplicará el tipo del 10 por ciento" to food (1.1.º), "1.º Los transportes de viajeros y sus equipajes. 2.º Los servicios de hostelería, acampamento y balneario, los de restaurantes"; art. 91.Dos: "Se aplicará el tipo del 4 por ciento" to "a) El pan común ... d) Los quesos. e) Los huevos. f) Las frutas, verduras ...", "2.º Los libros, periódicos y revistas", "3.º Los medicamentos de uso humano".

### ES-691 · `rules[4]` Equivalence surcharge
- **Current:** "Suppliers selling to sole-trader retailers under the recargo de equivalencia add a surcharge (5.2% on 21% goods) and show it separately on the invoice."
- **Verdict: CORRECTED** · **URL:** LIVA arts. 148, 161; RF art. 16.4 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Suppliers selling to retailers under the recargo de equivalencia (natural persons and income-attribution entities) add a surcharge: 5.2% on goods at 21%, 1.4% at 10%, 0.5% at 4%, 1.75% on tobacco. These supplies must be documented on separate invoices that state the surcharge rate and amount."
- **Quote (art. 161):** "1.º Con carácter general, el 5,2 por ciento. 2.º ... artículo 91, apartado uno ..., el 1,4 por ciento. 3.º ... artículo 91, apartado dos ..., el 0,50 por ciento. 4.º ... Labores del Tabaco, el 1,75 por ciento."
- **Quote (RF art. 16.4):** "Los empresarios o profesionales que efectúen entregas de bienes en las que deba repercutirse el recargo de equivalencia deberán, en todo caso, expedir facturas separadas para documentar dichas entregas, consignando en ellas el tipo del recargo que se haya aplicado y su importe." [must issue separate invoices for these supplies, stating the surcharge rate and amount.]

### ES-692 · `rules[5]` Territory
- **Current:** "The Canary Islands, Ceuta and Melilla are outside the VAT territory. The Basque Country and Navarre have their own invoicing systems (such as TicketBAI) in place of VERI*FACTU."
- **Verdict: CORRECTED** · **URL:** LIVA art. 3.Dos.1.º; RSIF art. 1.3; S-TBAI · **Type:** O (first sentence and foral rule); S (TicketBAI) · **Seen:** 30 Nov 2026
- **Replacement:** "The Canary Islands, Ceuta and Melilla are outside the VAT territory. Businesses with their tax domicile in the Basque Country or Navarre follow their foral rules (in the Basque Country, TicketBAI) instead of VERI*FACTU."
- **Quote (LIVA):** "a) ... en el Reino de España, Ceuta y Melilla ... b) En el Reino de España, Canarias" (listed exclusions from "interior del país").
- **Quote (RSIF):** as ES-685. TicketBAI: official foral search extracts (gipuzkoa.eus, araba.eus) describe "Normas Forales que regulan la Obligación TicketBAI" for the Basque provinces; Navarre's system was not found; foral hosts refused (403).

### ES-693 · `rules[6]` SII
- **Current:** "Businesses with turnover above €6 million, VAT groups and monthly-refund taxpayers report invoice records to the tax agency within four working days, and are outside VERI*FACTU."
- **Verdict: CORRECTED** · **URL:** RIVA arts. 62.6, 69 bis, 71.3; RSIF art. 3.3 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Businesses with a monthly VAT period (volume of operations above €6,010,121.04, VAT groups, monthly-refund register, certain fuel tax-warehouse operators), and businesses that opt in, report invoice records to the tax agency within four days excluding weekends and national holidays. They are outside the invoicing-software regulation (VERI*FACTU)."
- **Quote:** art. 62.6: "por los empresarios o profesionales ... que tengan un periodo de liquidación que coincida con el mes natural de acuerdo con lo dispuesto en el artículo 71.3"; art. 71.3: "1.º Aquéllos cuyo volumen de operaciones ... hubiese excedido durante el año natural inmediato anterior de 6.010.121,04 euros. ... 3.º Los comprendidos en el artículo 30 ... 4.º Los que apliquen el régimen especial del grupo de entidades ... 5.º Los titulares de los depósitos fiscales de gasolinas, gasóleos o biocarburantes"; art. 69 bis: "en el plazo de cuatro días naturales desde la expedición de la factura ... se excluirán los sábados, los domingos y los declarados festivos nacionales."

### ES-694 · `rules[7]` Retention
- **Current:** "Keep invoices for 4 years for tax purposes; the Commercial Code requires 6 years for accounting records. Capital goods and investment gold need longer. [Art. 66 General Tax Act; art. 164 VAT Act; art. 19 RD 1619/2012]"
- **Verdict: CORRECTED** · **URL:** LIVA arts. 165.Uno, 140 sexies; LGT art. 66; CCOM art. 30; RF art. 19 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Keep invoices received and copies of invoices issued for the VAT limitation period (4 years). Where the VAT deduction is subject to a regularisation period (capital goods), keep them for that period plus four years. Investment gold: 5 years. The Commercial Code requires businesses to keep books, correspondence, documentation and vouchers for 6 years." Law: "Art. 66 General Tax Act; arts. 165.Uno and 140 sexies VAT Act; art. 19 RD 1619/2012; art. 30 Commercial Code".
- **Quote (LIVA 165.Uno):** "Las facturas recibidas, los justificantes contables y las copias de las facturas expedidas, deberán conservarse, incluso por medios electrónicos, durante el plazo de prescripción del Impuesto. ... deberán conservarse durante el período de regularización correspondiente a dichas cuotas y los cuatro años siguientes."
- **Quote (LGT 66):** "Prescribirán a los cuatro años los siguientes derechos".
- **Quote (CCOM 30):** "Los empresarios conservarán los libros, correspondencia, documentación y justificantes concernientes a su negocio, debidamente ordenados, durante seis años".
- **Quote (LIVA 140 sexies):** "deberán conservar las copias de las facturas ... durante un período de cinco años." Art. 164 VAT Act covers the invoicing duty (164.Uno.3.º), not retention.

## 6. B2B, B2C and B2G details, formats and channels

### ES-663 · `b2b.details[1]`
- **Current:** "Invoices can be exchanged through private e-invoicing platforms or the free public solution run by the tax agency. Platforms must interconnect, and a copy of each invoice goes to the public solution."
- **Verdict: CONFIRMED** · **URL:** RD238 arts. 5, 6.2, 8.1, 11.10 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** art. 5.1 "la solución pública de facturación electrónica ... que será gestionada por la Agencia Estatal de Administración Tributaria"; art. 11.10 "tendrán carácter gratuito para los usuarios"; art. 8.1 "tendrán la obligación de interconectarse con cualquier otra plataforma privada ... cuando así lo solicite uno de sus clientes"; art. 6.2 "estarán obligadas a remitir simultáneamente a su emisión una copia electrónica fiel de cada factura en la sintaxis UBL a la citada solución pública." (Interconnection is on a client's request; platform duties apply 12 months after the Order, DF 4.2.)

### ES-664 · `b2b.details[2]`
- **Current:** "The recipient must report the invoice status, including acceptance or rejection and full payment with its date."
- **Verdict: CORRECTED** · **URL:** RD238 arts. 10, 12, DT 3; S-CAL · **Type:** O (S-CAL S) · **Seen:** 30 Nov 2026
- **Replacement:** "The recipient must tell the issuer of commercial acceptance or rejection and of full payment, with dates, within four calendar days excluding weekends and national holidays, and must report full payment or rejection to the public solution. For natural persons and income-attribution entities with a volume of operations up to €8 million, status reporting is voluntary for the first 12 months of their period (until 6 October 2029, derived)."
- **Quote (art. 10.1, 10.3):** "a) Aceptación o rechazo comercial de la factura y fecha en que se produce. b) Pago efectivo completo de la factura y su fecha efectiva de pago." / "en un plazo máximo de cuatro días naturales, excluyendo sábados, domingos y festivos nacionales".
- **Quote (art. 12.1):** "Es obligatoria la comunicación del pago efectivo completo de las facturas o la comunicación de su rechazo a la solución pública de facturación electrónica".
- **Quote (DT 3):** "se aplicará a los empresarios y profesionales que sean personas físicas o entidades en régimen de atribución de rentas ... cuando hayan transcurrido doce meses desde la fecha en que este real decreto produzca efectos ... Hasta dicha fecha, el suministro de información sobre los estados de factura revestirá carácter voluntario." S-CAL (S) gives "a los 36 meses (6 de octubre de 2029)".

### ES-665 · `b2b.details[3]`
- **Verdict: CONFIRMED** · **URL:** RF arts. 8.1, 9.2 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "Las facturas podrán expedirse por cualquier medio, en papel o en formato electrónico" and "La expedición, transmisión y recepción de la factura electrónica estará condicionada a que su destinatario haya dado su consentimiento, excepto en los supuestos de factura electrónica obligatoria establecidos en el artículo 8 bis." [paper or electronic; an e-invoice needs the recipient's consent except where mandatory.]

### ES-666 · `b2b.formats`
- **Current:** "UBL; UN/CEFACT CII; EDIFACT; Facturae"
- **Verdict: CONFIRMED** · **URL:** RD238 art. 7.1 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "ajustado al modelo semántico de datos EN16931 ... bajo una de las siguientes sintaxis: a) CII. b) UBL, con las adaptaciones que puedan resultar necesarias ... c) Mensaje EDIFACT de factura. d) Mensaje Facturae."

### ES-667 · `b2b.channel`
- **Verdict: CONFIRMED** · **URL:** RD238 arts. 5.2, 11.2 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "los empresarios y profesionales que utilicen la solución pública de facturación electrónica deberán emplear la sintaxis UBL" [users of the public solution must use UBL].

### ES-669 · `b2c.details[0]`
- **Current:** "Spain requires an invoice for sales to consumers too, but a simplified invoice (the till ticket) is normally enough. A consumer can ask for a full invoice."
- **Verdict: CORRECTED** · **URL:** RF arts. 2.1, 2.2.a, 4, 7.3 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Spain requires an invoice for sales to consumers too, but a simplified invoice (the till ticket) is normally enough. A consumer who needs it to exercise a tax right can demand an invoice, or a simplified invoice showing their NIF and address and the VAT amount."
- **Quote:** art. 2.2.a "cualesquiera otras en las que el destinatario así lo exija para el ejercicio de cualquier derecho de naturaleza tributaria"; art. 7.3 "cuando el destinatario de la operación no sea un empresario o profesional y así lo exija para el ejercicio de cualquier derecho de naturaleza tributaria."

### ES-672 · `b2g.details[0]`
- **Verdict: CONFIRMED** · **URL:** L25 arts. 4.1, 5.1, 6 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "estarán obligadas al uso de la factura electrónica y a su presentación a través del punto general de entrada que corresponda" and "deberán tener un formato estructurado y estar firmadas con firma electrónica avanzada basada en un certificado reconocido".

### ES-673 · `b2g.details[1]`
- **Verdict: CONFIRMED** · **URL:** O1074 Annex I; O1650 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote (O1650):** "Se validará que los códigos DIR3 de los tres órganos administrativos que resulta obligatorio identificar en la factura electrónica tengan valor y existan" [the DIR3 codes of the three administrative bodies that must be identified are validated]. See ES-686.

### ES-674 · `b2g.formats`
- **Current:** "Facturae 3.2.x (signed)"
- **Verdict: CONFIRMED** · **URL:** L25 DA 2; O1650 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** L25: "se ajustarán al formato estructurado de la factura electrónica Facturae, versión 3.2, y de firma electrónica conforme a la especificación XMLAdvanced Electronic Signatures (XAdES)"; O1650: "Verificación del cumplimiento del esquema XSD de “Facturae” de la versión correspondiente (3.2 ó 3.2.1)". (Later versions not checked.)

### ES-675 · `b2g.channel`
- **Verdict: CONFIRMED** · **URL:** L25 art. 6.1 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "El Estado, las Comunidades Autónomas y las Entidades locales, dispondrán de un Punto general de entrada de facturas electrónicas ... las Entidades Locales podrán adherirse a la utilización del Punto general de entrada ... que proporcione su Diputación, Comunidad Autónoma o el Estado." O1074 preamble names FACe as the State entry point.

## 7. Requirement notes

### ES-705 · `reqNotes.sellerVat`
- **Verdict: CONFIRMED** · **URL:** RF art. 6.1.d; RGAT art. 25.1 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** RF: "Número de Identificación Fiscal atribuido por la Administración tributaria española o, en su caso, por la de otro Estado miembro"; RGAT: "para las personas o entidades que realicen operaciones intracomunitarias ... el número de identificación será el definido ... al que se antepondrá el prefijo ES".

### ES-706 · `reqNotes.buyerVat`
- **Current:** "Spain requires the recipient’s NIF on every full invoice to a business or professional."
- **Verdict: CORRECTED** · **URL:** RF art. 6.1.d · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Spain requires the recipient’s NIF on a full invoice for an exempt intra-EU supply of goods, where the recipient is liable for the VAT (reverse charge), and for supplies made in Spain by a supplier established there."
- **Quote:** "será obligatoria la consignación del Número de Identificación Fiscal del destinatario en los siguientes casos: 1.º Que se trate de una entrega de bienes destinados a otro Estado miembro que se encuentre exenta conforme al artículo 25 ... 2.º Que se trate de una operación cuyo destinatario sea el sujeto pasivo del Impuesto ... 3.º Que se trate de operaciones que se entiendan realizadas en el territorio de aplicación del Impuesto y el empresario o profesional obligado a la expedición de la factura haya de considerarse establecido en dicho territorio."

### ES-707 · `reqNotes.number`
- **Verdict: CONFIRMED** · **URL:** RF art. 6.1.a · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "será obligatoria, en todo caso, la expedición en series específicas de las facturas siguientes: 1.º Las expedidas por los destinatarios de las operaciones o por terceros ... 2.º Las rectificativas." (Points 3.º to 5.º add three further cases.)

## 8. Sector notes and airline data

### ES-695 · `sectorNotes.airlines.all[0]`
- **Verdict: CONFIRMED** · **URL:** LIVA art. 91.Uno.2.1.º · **Type:** O · **Seen:** 30 Nov 2026 · **Quote:** "1.º Los transportes de viajeros y sus equipajes." (10%)

### ES-696 · `sectorNotes.airlines.all[1]`
- **Verdict: CONFIRMED** · **URL:** LIVA art. 22.Trece · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "Los transportes de viajeros y sus equipajes por vía marítima o aérea procedentes de o con destino a un puerto o aeropuerto situado fuera del ámbito espacial del impuesto. Se entenderán incluidos en este apartado los transportes por vía aérea amparados por un único título de transporte que incluya vuelos de conexión aérea."

### ES-708 · `airline`
- **Verdict: CONFIRMED** · **URL:** LIVA arts. 91.Uno.2.1.º and 22.Trece · **Type:** O · **Seen:** 30 Nov 2026 · **Quote:** as ES-695 and ES-696.

### ES-697 · `sectorNotes.retail.b2c[0]`
- **Current:** "... allowed up to €3,000 including VAT. Many small retailers are under the equivalence surcharge scheme and do not charge VAT in the usual way."
- **Verdict: CORRECTED** · **URL:** RF arts. 4.2.a, 3.1.b; LIVA art. 154 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Retail sales to consumers are documented with a simplified invoice (ticket), allowed up to €3,000 including VAT. Many small retailers are under the equivalence surcharge scheme: they charge VAT to customers at the normal rate but do not file or pay it (their suppliers collect the surcharge), and they need not issue invoices for those sales."
- **Quote:** LIVA 154.Tres "repercutirán a sus clientes la cuota resultante de aplicar el tipo tributario del impuesto"; 154.Dos "no estarán obligados a efectuar la liquidación ni el pago del Impuesto"; RF 3.1.b: no invoice for activities under "el régimen especial del recargo de equivalencia" (except taxable real-estate supplies).

### ES-698 · `sectorNotes.retail.b2b[0]`
- **Verdict: CONFIRMED** · **URL:** RF art. 7.2; RD238 art. 4.1 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** "cuando el destinatario de la operación sea un empresario o profesional y así lo exija, el expedidor de la factura simplificada deberá hacer constar, además ...: a) Número de Identificación Fiscal ... así como el domicilio del destinatario ... b) La cuota tributaria ... por separado." RD238 art. 4.1 uses "facturas simplificadas cualificadas".

### ES-699 · `sectorNotes.wholesale.b2b[0]`
- **Verdict: CORRECTED** · **URL:** RF art. 16.4 · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "If the customer is a retailer under the equivalence surcharge scheme, add the surcharge and issue a separate invoice for these supplies, stating the surcharge rate and amount."
- **Quote:** as ES-691.

### ES-700 · `sectorNotes.construction.b2b[0]`
- **Verdict: CORRECTED** · **URL:** LIVA art. 84.Uno.2.º f) · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Building work (with or without materials) for the urbanisation of land or the construction or rehabilitation of buildings, under a contract made directly between the developer and the contractor, and from subcontractors to the main contractor or other subcontractors, falls under the reverse charge (Article 84.Uno.2.º f of the VAT Act): no VAT is charged and the invoice states “Inversión del sujeto pasivo”. The sample shows a supply where VAT is charged normally."
- **Quote:** "f) Cuando se trate de ejecuciones de obra, con o sin aportación de materiales, así como las cesiones de personal para su realización, consecuencia de contratos directamente formalizados entre el promotor y el contratista que tengan por objeto la urbanización de terrenos o la construcción o rehabilitación de edificaciones. Lo establecido en el párrafo anterior será también de aplicación cuando los destinatarios de las operaciones sean a su vez el contratista principal u otros subcontratistas".

### ES-701 · `sectorNotes.construction.b2c[0]`
- **Verdict: CORRECTED** · **URL:** LIVA art. 91.Uno.2.10.º · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Renovation and repair of homes can qualify for the 10% rate when the customer is a private individual using the home privately (or a community of owners, or the home is let as a main residence), the home was completed at least two years earlier, materials supplied by the contractor do not exceed 40% of the taxable amount, and payment is by card, bank transfer, named cheque or bank deposit."
- **Quote:** "10.º Las ejecuciones de obra de renovación y reparación realizadas en edificios o partes de los mismos destinados a viviendas ... a) Que el destinatario sea persona física, no actúe como empresario o profesional y utilice la vivienda ... para su uso particular. ... La aplicación del tipo reducido queda condicionada a que el importe ... haya sido satisfecho mediante tarjeta de crédito o débito, transferencia bancaria, cheque nominativo o ingreso en cuentas ... b) Que la construcción o rehabilitación de la vivienda ... haya concluido al menos dos años antes ... c) ... su coste no exceda del 40 por ciento de la base imponible".

### ES-702 · `sectorNotes.hospitality.all[0]`
- **Verdict: CORRECTED** · **URL:** LIVA art. 91.Uno.2.2.º; RF art. 4.2.e · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "The sample uses items taxed at 21%. Hotel accommodation and restaurant services are taxed at 10%. Simplified invoices up to €3,000 are allowed for services of restaurants, bars, cafés and similar establishments and for food and drink served for immediate consumption; otherwise the general €400 limit applies."
- **Quote:** LIVA "2.º Los servicios de hostelería, acampamento y balneario, los de restaurantes"; RF 4.2.e as ES-676.

### ES-703 · `sectorNotes.ecommerce.b2c[0]`
- **Verdict: CORRECTED** · **URL:** RF arts. 2.1, 4.1.a, 4.2.a · **Type:** O · **Seen:** 30 Nov 2026
- **Replacement:** "Online sales to Spanish consumers must be invoiced; a simplified invoice is enough up to €400 including VAT, or up to €3,000 for retail sales of goods to consumers."
- **Quote:** "tendrán la consideración de ventas al por menor las entregas de bienes muebles corporales o semovientes en las que el destinatario de la operación no actúe como empresario o profesional, sino como consumidor final de aquellos." [retail sales are supplies of movable goods where the buyer acts as a final consumer.]

### ES-704 · `sectorNotes.services.b2b[0]`
- **Verdict: CONFIRMED** (substance; "usually show" is practice, not law) · **URL:** RIRPF arts. 75.1.c, 95.1; RF art. 6.1 · **Type:** O · **Seen:** 30 Nov 2026
- **Quote:** RIRPF 95.1: "Cuando los rendimientos sean contraprestación de una actividad profesional, se aplicará el tipo de retención del 15 por ciento"; RF 6.1: "sin perjuicio de los que puedan resultar obligatorios a otros efectos y de la posibilidad de incluir cualesquiera otras menciones".

## 9. Sources

| Id | Current | Verdict | Type | Note and quote |
|---|---|---|---|---|
| ES-709 | AEAT Calendario de implantación | **CONFIRMED** (stays S) | S | Host refused (403). Official search result shows the exact URL titled "Agencia Tributaria: Calendario de implantación"; extract: "exigible a los 12 meses (6 de octubre de 2027), para grandes empresarios y profesionales". |
| ES-710 | EC eInvoicing in Spain | **CONFIRMED** (S → O) | O | Page opens: "eInvoicing in Spain ... last updated by Karen GRAY on Oct 19, 2026". Its VERIFACTU dates ("from 1 January 2027 ... from 1 July 2027") are superseded by RDL 43/2026; do not cite it for that. |
| ES-711 | BOE RD 238/2026 (BOE-A-2026-7295) | **CONFIRMED** (S → O) | O | "Real Decreto 238/2026, de 25 de marzo ... «BOE» núm. 79, de 31 de marzo de 2026, páginas 47444 a 47466". |
| ES-712 | BOE Orden HAC/1028/2026 (BOE-A-2026-20587) | **CONFIRMED** (S → O) | O | See ES-679. |
| ES-713 | BOE Ley 25/2013 (BOE-A-2013-13722) | **CONFIRMED** (S → O) | O | «BOE» núm. 311, de 28/12/2013. |
| ES-714 | BOE RDL 43/2026 (BOE-A-2026-24701) | **CONFIRMED** (S → O) | O | See ES-683. |
| ES-715 | BOE RD 238/2026 ELI /con | **CONFIRMED** | O | The ELI address opens the consolidated text ("Última actualización, publicada el 31/03/2026"). A duplicate of ES-711; it can be dropped or marked O. |
| ES-716 | AEAT nota informativa RD facturación (www3 host) | **CORRECTED** | S | www3 host refused. The official search result shows the same file at https://sede.agenciatributaria.gob.es/static_files/Sede/Actualidad/Novedades/2026/Nota_informativa_RD_Facturacion.pdf, titled "Nota informativa RD Facturación electrónica obligatoria". Replace the host; keep as S. |
| ES-717 | Cuatrecasas (law firm) | **NOT FOUND** | — | Not an official source (lead only); host refused. Replace with BOE RD 238/2026 (ES-711). |
| ES-718 | B2Brouter (vendor) | **NOT FOUND** | — | Not official; host refused. Dates covered by RD238 DF 4 and S-CAL. |
| ES-719 | AEAT Orden HAC/1028/2026 page | **CONFIRMED** | S | Official search result shows the exact URL titled "Agencia Tributaria: Novedades de normativa 2026 - Orden HAC/1028/2026, de 2 de octubre, por la que se regula la soluc...". |
| ES-720 | Fieldfisher (law firm) | **NOT FOUND** | — | Not official; host refused. Replace with BOE RDL 43/2026 (ES-714). |
| ES-721 | AEAT nota informativa VERI*FACTU plazo | **CONFIRMED** | S | Official search result shows the exact URL titled "NOTA INFORMATIVA: Ampliación del plazo de adaptación de los sistemas informáticos de facturación ..."; extract: adapted "antes del 6 de octubre de 2028". |
| ES-1201 | PORTALS.ES (AEAT OSS page) | **CONFIRMED** (stays S) | S | Host refused. Official search result shows the exact URL https://sede.agenciatributaria.gob.es/Sede/en_gb/iva/iva-comercio-electronico/cuestiones-generales.html titled ": The special regimes applicable to the provision of services, sales to...". |

## 10. Blocked hosts
- sede.agenciatributaria.gob.es, www3.agenciatributaria.gob.es, www.agenciatributaria.es: proxy CONNECT 403.
- face.gob.es: proxy CONNECT 403.
- www.gipuzkoa.eus, www.navarra.es, hacienda.navarra.es (foral authorities): refused or no answer.
- www.cuatrecasas.com, www.b2brouter.net, www.fieldfisher.com (vendor leads): refused.
- Reachable: www.boe.es (all texts), ec.europa.eu, taxation-customs.ec.europa.eu.

## 11. Items still open
- ES-709, ES-1201, ES-716, ES-719, ES-721: AEAT pages only seen as search extracts; open when AEAT hosts are reachable.
- ES-686: Facturae tag name "AdministrativeCentres" not seen in an opened source (BOE HTML strips the tag); check against the Facturae schema on facturae.gob.es or the BOE PDF.
- ES-692: Navarre's own system not identified; TicketBAI only from foral search extracts (S).
- ES-674: Facturae versions after 3.2.1 not checked.
- ES-683: congressional validation of RDL 43/2026 not checked (Congreso host not tried).
- ES-842: rates checked against the consolidated VAT Act only; temporary rate measures in other acts not searched.
