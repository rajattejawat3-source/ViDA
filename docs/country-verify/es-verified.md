# ES Spain: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for ES. Input: `docs/country-verify/es-research.md` (70 ledger items, state S 18 and L 52), the ES items in `docs/verification-ledger.json`, and the current text in `src/es.js`, `src/legal.js` (`es`), `src/checklists.js` (ES), `src/timeline.js` (`es-2027`), `src/oss.js` (PORTALS.ES) and `src/products.js`. All checks were made on **8 December 2026**.

**Current text.** I read the current text in src/ rather than the research quotes. Since 30 November, no commit has changed the ES text in these files: the only later commits that touch them are MT, NL and product-cell commits. So the "current" text in the research is still the live text. The 19 O items (ES-660, 661, 662, 668, 670, 671, 677, 678, 684, 724, 726 and product cells ES-1415 to 1422) are out of scope and were not re-checked.

**Method.** I re-opened every BOE and Commission source myself with curl's default user-agent and converted the HTML to text locally. I did not reuse the researcher's quotes: every quote below comes from my own copy. Type **O** = a page I opened myself. For the Agencia Tributaria (AEAT) and foral pages, which the proxy refuses, I used official search results (type **S**). AEAT items clear only where the title is shown verbatim (S-q) or where two official extracts agree (S-p). No personal data was sent. I did not edit any code, data or tests, and I ran no state-changing git. I did not use WebFetch or any other route to reach a refused host.

**Verdict words.** I use **CLEARED**, **CLEARED WITH EDIT** (paste-ready text given) and **REJECTED**.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| RD238 | https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295 | 200. Real Decreto 238/2026, «BOE» núm. 79, de 31 de marzo de 2026, págs. 47444 a 47466 |
| RD238c | https://www.boe.es/eli/es/rd/2026/03/25/238/con | 200. Consolidated text of the same |
| HAC | https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587 | 200. Orden HAC/1028/2026: «BOE» núm. 247, de 05/10/2026; "Entrada en vigor: 06/10/2026" |
| RDL43 | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701 | 200. Real Decreto-ley 43/2026, «BOE» núm. 293, de 25 de noviembre de 2026; "Fecha de entrada en vigor: 26/11/2026" |
| L25 | https://www.boe.es/buscar/act.php?id=BOE-A-2013-13722 | 200. Ley 25/2013, consolidated |
| L18 | https://www.boe.es/buscar/act.php?id=BOE-A-2022-15818 | 200. Ley 18/2022 (Crea y Crece) |
| L56 | https://www.boe.es/buscar/act.php?id=BOE-A-2007-22440 | 200. Ley 56/2007, consolidated (art. 2 bis) |
| LIVA | https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740 | 200. Ley 37/1992 (VAT Act); "Última actualización publicada el 25/11/2026" |
| RIVA | https://www.boe.es/buscar/act.php?id=BOE-A-1992-28925 | 200. RD 1624/1992 (VAT Regulation) |
| RF | https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696 | 200. RD 1619/2012 (Invoicing Regulation); "Última actualización publicada el 31/03/2026" |
| RSIF | https://www.boe.es/buscar/act.php?id=BOE-A-2023-24840 | 200. RD 1007/2023 (invoicing-software regulation, VERI*FACTU); last update 25/11/2026 |
| LGT | https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186 | 200. Ley 58/2003 General Tributaria |
| CCOM | https://www.boe.es/buscar/act.php?id=BOE-A-1885-6627 | 200. Código de Comercio |
| RGAT | https://www.boe.es/buscar/act.php?id=BOE-A-2007-15984 | 200. RD 1065/2007 |
| RIRPF | https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820 | 200. RD 439/2007 |
| O1074 | https://www.boe.es/buscar/act.php?id=BOE-A-2014-6662 | 200. Orden HAP/1074/2014 (FACe), consolidated (last update 12/07/2016) |
| O1074p | https://www.boe.es/boe/dias/2014/06/25/pdfs/BOE-A-2014-6662.pdf | 200 (PDF). Original publication; used for the Facturae tag in Annex I |
| O1650 | https://www.boe.es/buscar/doc.php?id=BOE-A-2015-8844 | 200. Orden HAP/1650/2015 |
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108901/eInvoicing+in+Spain | 200. "last updated by Karen GRAY on Oct 19, 2026" |

Search extracts (type S, official domains only):

| Tag | What the official result shows (verbatim title or text) |
|---|---|
| S-CAL | sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html, title "Agencia Tributaria: Calendario de implantación"; extract "A los 24 meses (06/10/2028): Resto de empresarios y profesionales: obligación de expedir, remitir y recibir factura electrónica" and "a los 36 meses (6 de octubre de 2029)". |
| S-HAC | sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/novedades-normativa-2026/orden-hac-1028-2026-2-electronica.html, title "Agencia Tributaria: Novedades de normativa 2026 - Orden HAC/1028/2026, de 2 de octubre, por la que se regula la soluc..."; extract "El día 5 de octubre se ha publicado en BOE la Orden HAC/1028/2026". |
| S-NOTA | sede.agenciatributaria.gob.es/static_files/Sede/Actualidad/Novedades/2026/Nota_informativa_RD_Facturacion.pdf, title "Nota informativa RD Facturación electrónica obligatoria". |
| S-VF | sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html, title ": NOTA INFORMATIVA: Ampliación del plazo de adaptación de los sistemas informáticos de facturación ..."; extract "antes del 6 de octubre de 2028". |
| S-OSS | sede.agenciatributaria.gob.es/Sede/en_gb/iva/iva-comercio-electronico/cuestiones-generales.html, title "Tax Agency: The special regimes applicable to the provision of services, sales to...". |
| S-TBAI | gipuzkoa.eus, title "Texto vigente 1 Normas Forales que regulan la Obligación TicketBAI"; web.araba.eus, title "1 TICKETBAI: CONCEPTOS BÁSICOS PARA EMPEZAR A FACTURAR". Two foral authorities agree (S-p). |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| sede.agenciatributaria.gob.es, www3.agenciatributaria.gob.es, www.agenciatributaria.es | `curl: (56) CONNECT tunnel failed, response 403` |
| face.gob.es, www.facturae.gob.es | `CONNECT tunnel failed, response 403` |
| www.congreso.es | `CONNECT tunnel failed, response 403` |
| www.gipuzkoa.eus, www.navarra.es | `CONNECT tunnel failed, response 403` |
| Vendor leads (cuatrecasas.com, b2brouter.net, fieldfisher.com) | not tried; not official sources |
| eur-lex.europa.eu | not tried (programme-wide 202 challenge) |

## Focus checks (answers first)

1. **Status reporting (ES-664): CLEARED WITH EDIT (O).** The current text "The recipient must report the invoice status" is too short and in part wrong in time:
   - RD238 art. 10.1: the recipient must tell the **issuer** "a) Aceptación o rechazo comercial de la factura y fecha en que se produce. b) Pago efectivo completo de la factura y su fecha efectiva de pago." Art. 10.3: "en un plazo máximo de cuatro días naturales, excluyendo sábados, domingos y festivos nacionales".
   - RD238 art. 12.1 adds a separate duty to the **public solution**: "Es obligatoria la comunicación del pago efectivo completo de las facturas o la comunicación de su rechazo a la solución pública de facturación electrónica". Art. 12.3: 4 days, and "Asimismo, deberán informar la fecha de vencimiento del plazo de pago." In the absence of rejection, "se presumirá que las facturas son aceptadas".
   - RD238 DT 3: for natural persons and income-attribution entities with a volume of operations up to €8m, arts. 10 and 12 apply only "cuando hayan transcurrido doce meses desde la fecha en que este real decreto produzca efectos para los sujetos a que se refiere la disposición final cuarta, apartado 1, letra b). Hasta dicha fecha, el suministro de información sobre los estados de factura revestirá carácter voluntario." That is 6 October 2029 (derived). S-CAL agrees ("a los 36 meses (6 de octubre de 2029)").
2. **VERI*FACTU wording (ES-682, 683, 685, 725): CLEARED WITH EDIT (O).**
   - RDL43 DF 1 rewrites DF 4 of RD 1007/2023. Taxpayers "deberán tener adaptados los sistemas informáticos a las características y requisitos establecidos en este reglamento ... cuando se produzca el transcurso del plazo previsto en la letra b) del apartado 1 de la disposición final cuarta del Real Decreto 238/2026". So the deadline is for the **whole** regulation, not only for VERI*FACTU.
   - RSIF art. 7 offers two options: "a) Un sistema informático que cumpla los requisitos ... b) La aplicación informática que a tal efecto pueda desarrollar la Administración tributaria."
   - VERI*FACTU (art. 16) is a system of type (a) that sends all records to the AEAT; the AEAT application (b) also counts as VERI*FACTU (art. 16.4).
3. **Equivalence surcharge (ES-691, 697, 699): CLEARED WITH EDIT (O).** RF art. 16.4: "deberán, en todo caso, expedir facturas separadas para documentar dichas entregas, consignando en ellas el tipo del recargo que se haya aplicado y su importe." The current "show it separately on the invoice" or "as a separate line next to the VAT" misses the **separate invoice**. LIVA art. 154.Tres: retailers "repercutirán a sus clientes la cuota resultante de aplicar el tipo tributario del impuesto"; 154.Dos: they "no estarán obligados a efectuar la liquidación ni el pago del Impuesto". So "do not charge VAT in the usual way" is wrong. LIVA art. 148.Uno: the scheme covers "comerciantes minoristas que sean personas físicas o entidades en régimen de atribución de rentas", which is wider than "sole-trader".
4. **Retention (ES-694): CLEARED WITH EDIT (O).** The VAT Act article is **165.Uno**: "deberán conservarse, incluso por medios electrónicos, durante el plazo de prescripción del Impuesto" (capital goods: "durante el período de regularización correspondiente a dichas cuotas y los cuatro años siguientes"). Art. 164 is the list of taxpayer duties (164.Uno.3.º "Expedir y entregar factura"). Investment gold, art. 140 sexies: "durante un período de cinco años". LGT art. 66: "Prescribirán a los cuatro años". CCOM art. 30.1: "Los empresarios conservarán los libros, correspondencia, documentación y justificantes concernientes a su negocio, debidamente ordenados, durante seis años".
5. **Facturae tag (ES-686): CLEARED WITH EDIT (O).** Searching the BOE HTML finds no "AdministrativeCentres", because the tag is stripped. The original BOE PDF (O1074p, Annex I) reads: "Las unidades deberán ir codificadas bajo la etiqueta de centros administrativos del «<BuyerParty>» de la factura", with columns "RoleTypeCode" and "CentreCode": 01 Oficina Contable (Obligatorio), 02 Órgano Gestor (Obligatorio), 03 Unidad Tramitadora (Obligatorio), 04 Órgano proponente (Opcional). It continues: "El código del centro <CentreCode> será el código de dicha unidad en el sistema «Directorio Común de Unidades Orgánicas y Oficinas DIR3»". The XML example in the PDF is an image, so the container element name "AdministrativeCentres" is still not seen in an official source. Use the wording proven above.
6. **Commission page (ES-710): CLEARED as a link only (O).** It opens. Two statements on it must not be cited:
   - "Businesses subject to Corporate Income Tax must comply from 1 January 2027 and all other taxpayers ... from 1 July 2027". RDL43 has superseded this.
   - "No Business-to-Government (B2G) eInvoicing mandate exists". This conflicts with L25 art. 4.1 ("estarán obligadas al uso de la factura electrónica ... las entidades siguientes: a) Sociedades anónimas; b) Sociedades de responsabilidad limitada; ...").
7. **Vendor sources (ES-717, 718, 720): REJECTED.** They are not official. Every claim they support is covered by RD238, HAC and RDL43 (O).

---

## Results by target file and object

`CHECKED = '2026-12-08'`. Record shape for `src/verified.js`: `recAt(type, url, ref, checked)`. Rows 1 to 70 follow the order below.

### A. `src/es.js`: profile

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, tag) |
|---|---|---|---|---|---|
| 1 | ES-663 | `b2b.details[1]` | **CLEARED** | RD238 art. 5.1 "será gestionada por la Agencia Estatal de Administración Tributaria"; 11.10 "tendrán carácter gratuito para los usuarios"; 8.1 "obligación de interconectarse con cualquier otra plataforma privada ... cuando así lo solicite uno de sus clientes"; 6.2 "remitir simultáneamente a su emisión una copia electrónica fiel de cada factura en la sintaxis UBL a la citada solución pública". | O, RD238 |
| 2 | ES-664 | `b2b.details[2]` | **CLEARED WITH EDIT** | `'The recipient must tell the issuer of commercial acceptance or rejection and of full payment, with their dates, within four calendar days (excluding weekends and national holidays), and must report full payment or rejection, and the payment due date, to the public solution; invoices not rejected are presumed accepted. For natural persons and income-attribution entities with a volume of operations up to €8 million, status reporting is voluntary until 6 October 2029 (derived: 12 months after their start date).'` Focus check 1. | O, RD238 |
| 3 | ES-665 | `b2b.details[3]` | **CLEARED** | RF art. 8.1 "Las facturas podrán expedirse por cualquier medio, en papel o en formato electrónico"; 9.2 "condicionada a que su destinatario haya dado su consentimiento, excepto en los supuestos de factura electrónica obligatoria establecidos en el artículo 8 bis". | O, RF |
| 4 | ES-666 | `b2b.formats` | **CLEARED** | RD238 art. 7.1 "ajustado al modelo semántico de datos EN16931 ... bajo una de las siguientes sintaxis: a) CII. b) UBL ... c) Mensaje EDIFACT de factura. d) Mensaje Facturae." | O, RD238 |
| 5 | ES-667 | `b2b.channel` | **CLEARED** | RD238 art. 11.2 "deberán emplear la sintaxis UBL"; HAC art. 3.1 "bajo la sintaxis UBL (Universal Business Language)". | O, RD238 |
| 6 | ES-669 | `b2c.details[0]` | **CLEARED WITH EDIT** | `'Spain requires an invoice for sales to consumers too, but a simplified invoice (the till ticket) is normally enough. A consumer who needs it to exercise a tax right can demand an invoice, or a simplified invoice that also shows their tax number (NIF) and address and the VAT amount.'` RF art. 2.2.a "cualesquiera otras en las que el destinatario así lo exija para el ejercicio de cualquier derecho de naturaleza tributaria"; 7.3. The current "can ask for a full invoice" has no condition. | O, RF |
| 7 | ES-672 | `b2g.details[0]` | **CLEARED** | L25 art. 4.1 (above); art. 5.1 "formato estructurado y estar firmadas con firma electrónica avanzada basada en un certificado reconocido" (art. 5.2 also admits an advanced electronic seal); DA 2 "Facturae, versión 3.2, y de firma electrónica conforme a la especificación XMLAdvanced Electronic Signatures (XAdES)". | O, L25 |
| 8 | ES-673 | `b2g.details[1]` | **CLEARED** | O1650: "Se validará que los códigos DIR3 de los tres órganos administrativos que resulta obligatorio identificar en la factura electrónica tengan valor y existan". | O, O1650 |
| 9 | ES-674 | `b2g.formats` | **CLEARED** | O1650: "Verificación del cumplimiento del esquema XSD de “Facturaeˮ de la versión correspondiente (3.2 ó 3.2.1)". | O, O1650 |
| 10 | ES-675 | `b2g.channel` | **CLEARED** | L25 art. 6.1 "las Entidades Locales podrán adherirse a la utilización del Punto general de entrada ... que proporcione su Diputación, Comunidad Autónoma o el Estado"; O1074 preamble "pone en funcionamiento el servicio FACe, Punto General de Entrada de Facturas Electrónicas de la Administración General del Estado". | O, L25 |
| 11 | ES-676 | `simplified` | **CLEARED** | RF art. 4.1.a "Cuando su importe no exceda de 400 euros, Impuesto sobre el Valor Añadido incluido"; 4.2 "cuando su importe no exceda de 3.000 euros ... a) Ventas al por menor ... d) Transportes de personas y sus equipajes. e) Servicios de hostelería y restauración prestados por restaurantes, bares, cafeterías ...". | O, RF |
| 12 | ES-679 | `timeline[2]` | **CLEARED** (S→O) | HAC: "Entrada en vigor: 06/10/2026"; disposición final única "entrará en vigor el día siguiente al de su publicación". | O, HAC |
| 13 | ES-680 | `timeline[3]` | **CLEARED** (S→O, derived) | RD238 DF 4.1: "contados desde la entrada en vigor de la orden ministerial ...: a) Doce meses después, para los empresarios y profesionales cuyo volumen de operaciones ... haya excedido de 8 millones de euros durante el año natural inmediato anterior." 6 Oct 2026 + 12 months. Optional: "volume of operations" in place of "turnover". | O, RD238 |
| 14 | ES-681 | `timeline[4]` | **CLEARED** (S→O, derived) | RD238 DF 4.1 "b) Veinticuatro meses después, para el resto de los empresarios y profesionales." | O, RD238 |
| 15 | ES-682 | `timeline[5]` | **CLEARED WITH EDIT** (S→O) | `{ date: '6 Oct 2028', text: 'Invoicing software must comply with the invoicing-software regulation (RD 1007/2023), as a VERI*FACTU system or as a system that keeps the records itself (derived date: end of the second Real Decreto 238/2026 period).' }` Focus check 2. | O, RDL43 |
| 16 | ES-683 | `changes[0]` | **CLEARED WITH EDIT** (S→O) | `summary: 'Real Decreto-ley 43/2026 ties the deadline for adapting invoicing software to RD 1007/2023 (including VERI*FACTU) to the end of the second Real Decreto 238/2026 period, that is 6 October 2028.'` RDL43 preamble "la fecha límite de adaptación coincidirá con el transcurso del último plazo previsto en el Real Decreto 238/2026". Validation by the Cortes not checked (see Still open). | O, RDL43 |
| 17 | ES-685 | `national[0]` | **CLEARED WITH EDIT** | `basis: 'RD 1619/2012 art. 6.5; RD 1007/2023'`, `note: 'For invoices produced with invoicing software, which must be adapted by 6 October 2028 (end of the second Real Decreto 238/2026 period, RDL 43/2026). Every such invoice carries the QR code; the legend “Factura verificable en la sede electrónica de la AEAT” or “VERI*FACTU” appears only when the system sends all invoice records to the tax agency. Not required for taxpayers who keep their VAT books through SII, or whose tax domicile is in the Basque Country or Navarre (foral rules apply).'` RF 6.5 a) "código “QR”"; b) "únicamente en aquellos casos en los que el sistema informático realice la remisión de todos los registros de facturación"; RSIF 3.3 (SII); 1.3 "cuando tengan su domicilio fiscal en territorio común". "In real time" is not the law's wording. | O, RF |
| 18 | ES-686 | `national[1]` | **CLEARED WITH EDIT** | `bt: 'Facturae BuyerParty administrative centres (RoleTypeCode 01–03, CentreCode)'`, `basis: 'Law 25/2013 art. 9.1; Order HAP/1074/2014, Annex I'`, `note: 'Accounting office (role 01), managing body (02) and processing unit (03), each with its DIR3 code; all three are mandatory. The proposing body (04) is optional.'` Focus check 5. "Usually in the contract" has no source. | O, O1074 (PDF) |
| 19 | ES-687 | `rules[0]` | **CLEARED** | RF art. 2.1 "están obligados a expedir factura ... sin más excepciones que las previstas en él"; arts. 3 and 4. | O, RF |
| 20 | ES-688 | `rules[1]` | **CLEARED WITH EDIT** | `text: 'Issue the invoice at the time of supply. Where the customer is a business acting as such, issue it before the 16th day of the month after the month in which the VAT became chargeable.'` RF art. 11.1 "antes del día 16 del mes siguiente a aquél en que se haya producido el devengo del Impuesto". | O, RF |
| 21 | ES-689 | `rules[2]` | **CLEARED** | RF art. 6.1 l) «facturación por el destinatario», m) «inversión del sujeto pasivo», p) «régimen especial del criterio de caja». | O, RF |
| 22 | ES-690 | `rules[3]` | **CLEARED** | LIVA 90.Uno "al tipo del 21 por ciento"; 91.Uno "tipo del 10 por ciento" (1.1.º food; 2.1.º "Los transportes de viajeros y sus equipajes"; 2.2.º "Los servicios de hostelería, acampamento y balneario, los de restaurantes"); 91.Dos "tipo del 4 por ciento" (pan, leche, quesos, huevos, frutas ...; 2.º libros; 3.º medicamentos). Temporary rate acts not searched (Still open). | O, LIVA |
| 23 | ES-691 | `rules[4]` | **CLEARED WITH EDIT** | `text: 'Suppliers selling to retailers under the recargo de equivalencia (natural persons and income-attribution entities) add a surcharge: 5.2% on goods at 21%, 1.4% at 10%, 0.5% at 4%, 1.75% on tobacco. These supplies must be invoiced on separate invoices that state the surcharge rate and amount.'`, `law: 'Arts. 148 and 161 VAT Act; art. 16.4 RD 1619/2012'`. LIVA 161: "1.º Con carácter general, el 5,2 por ciento. 2.º ... el 1,4 por ciento. 3.º ... el 0,50 por ciento. 4.º ... Labores del Tabaco, el 1,75 por ciento." | O, LIVA |
| 24 | ES-692 | `rules[5]` | **CLEARED WITH EDIT** | `text: 'The Canary Islands, Ceuta and Melilla are outside the VAT territory. Businesses with their tax domicile in the Basque Country or Navarre follow their foral rules (in the Basque Country, TicketBAI) instead of VERI*FACTU.'` LIVA 3.Dos.1.º a) "en el Reino de España, Ceuta y Melilla"; b) "En el Reino de España, Canarias"; RSIF 1.3 (O); TicketBAI S-TBAI (S-p). No Navarre system was found in force (NaTicket is only a project in an official extract), so Navarre is not named. | O, RSIF |
| 25 | ES-693 | `rules[6]` | **CLEARED WITH EDIT** | `text: 'Businesses with a monthly VAT period (volume of operations above €6,010,121.04, VAT groups, the monthly-refund register, certain fuel tax-warehouse operators), and businesses that opt in, keep their VAT books on the tax agency’s site (SII): invoices issued are reported within four days, excluding weekends and national holidays (eight days if issued by the customer or a third party). They are outside the invoicing-software regulation (VERI*FACTU).'`, `law: 'Arts. 62.6, 69 bis and 71.3 VAT Regulation; art. 3.3 RD 1007/2023'`. RIVA 71.3.1.º "6.010.121,04 euros"; 62.6 second para. "podrán optar"; 69 bis.1.a "cuatro días naturales ... ocho días naturales"; "se excluirán los sábados, los domingos y los declarados festivos nacionales". | O, RIVA |
| 26 | ES-694 | `rules[7]` | **CLEARED WITH EDIT** | `text: 'Keep invoices received and copies of invoices issued for the VAT limitation period (4 years). For purchases whose VAT deduction is subject to a regularisation period (capital goods), keep them for that period plus four years. Investment gold: 5 years. The Commercial Code requires businesses to keep books, correspondence, documentation and vouchers for 6 years.'`, `law: 'Art. 66 General Tax Act; arts. 165.Uno and 140 sexies VAT Act; art. 19 RD 1619/2012; art. 30 Commercial Code'`. Focus check 4. | O, LIVA |
| 27 | ES-695 | `sectorNotes.airlines.all[0]` | **CLEARED** | LIVA 91.Uno.2.1.º "Los transportes de viajeros y sus equipajes." | O, LIVA |
| 28 | ES-696 | `sectorNotes.airlines.all[1]` | **CLEARED** | LIVA 22.Trece "Los transportes de viajeros y sus equipajes por vía marítima o aérea procedentes de o con destino a un puerto o aeropuerto situado fuera del ámbito espacial del impuesto. Se entenderán incluidos en este apartado los transportes por vía aérea amparados por un único título de transporte que incluya vuelos de conexión aérea." | O, LIVA |
| 29 | ES-708 | `airline` | **CLEARED** | Rows 27 and 28. | O, LIVA |
| 30 | ES-697 | `sectorNotes.retail.b2c[0]` | **CLEARED WITH EDIT** | `'Retail sales to consumers are documented with a simplified invoice (ticket), allowed up to €3,000 including VAT. Many small retailers are under the equivalence surcharge scheme: they charge VAT to customers at the normal rate but do not file or pay it (their suppliers collect the surcharge), and they need not issue invoices for those sales unless the customer is a business or demands one.'` LIVA 154.Dos and Tres; RF 3.1.b "No existirá obligación de expedir factura, salvo en los supuestos contenidos en el apartado 2 del artículo 2 ... b) Las realizadas ... a las que sea de aplicación el régimen especial del recargo de equivalencia." I added the art. 2.2 exception, which the research text left out. | O, LIVA |
| 31 | ES-698 | `sectorNotes.retail.b2b[0]` | **CLEARED** | RF 7.2 "cuando el destinatario de la operación sea un empresario o profesional y así lo exija ... a) Número de Identificación Fiscal ... así como el domicilio del destinatario ... b) La cuota tributaria ... por separado"; RD238 art. 4.1 "facturas simplificadas cualificadas". | O, RF |
| 32 | ES-699 | `sectorNotes.wholesale.b2b[0]` | **CLEARED WITH EDIT** | `'If the customer is a retailer under the equivalence surcharge scheme, add the surcharge and invoice these supplies on a separate invoice that states the surcharge rate and amount.'` RF 16.4. | O, RF |
| 33 | ES-700 | `sectorNotes.construction.b2b[0]` | **CLEARED WITH EDIT** | `'Building work (with or without materials) for the urbanisation of land or the construction or rehabilitation of buildings, contracted directly between the developer and the contractor, and from subcontractors to the main contractor or other subcontractors, falls under the reverse charge (Article 84.Uno.2.º f of the VAT Act): no VAT is charged and the invoice states “Inversión del sujeto pasivo”. The sample shows a supply where VAT is charged normally.'` LIVA 84.Uno.2.º f) "ejecuciones de obra, con o sin aportación de materiales ... consecuencia de contratos directamente formalizados entre el promotor y el contratista que tengan por objeto la urbanización de terrenos o la construcción o rehabilitación de edificaciones ... cuando los destinatarios de las operaciones sean a su vez el contratista principal u otros subcontratistas". The law says "rehabilitación", not general "renovation". | O, LIVA |
| 34 | ES-701 | `sectorNotes.construction.b2c[0]` | **CLEARED WITH EDIT** | `'Renovation and repair of homes can qualify for the 10% rate when the customer is a private individual using the home privately (or a community of owners, or the home is let as a main residence), the home was completed at least two years earlier, materials supplied by the contractor cost no more than 40% of the taxable amount, and payment is by card, bank transfer, named cheque or bank deposit.'` LIVA 91.Uno.2.10.º a) to c), verbatim in my copy. | O, LIVA |
| 35 | ES-702 | `sectorNotes.hospitality.all[0]` | **CLEARED WITH EDIT** | `'The sample uses items taxed at 21%. Hotel accommodation and restaurant services are taxed at 10%. Simplified invoices up to €3,000 are allowed for services of restaurants, bars, cafés and similar establishments and for food and drink served for immediate consumption; otherwise the general €400 limit applies.'` LIVA 91.Uno.2.2.º; RF 4.2.e. | O, LIVA |
| 36 | ES-703 | `sectorNotes.ecommerce.b2c[0]` | **CLEARED WITH EDIT** | `'Online sales to Spanish consumers must be invoiced; a simplified invoice is enough up to €400 including VAT, or up to €3,000 for retail sales of goods to consumers.'` RF 4.2.a "tendrán la consideración de ventas al por menor las entregas de bienes muebles corporales o semovientes en las que el destinatario de la operación no actúe como empresario o profesional". | O, RF |
| 37 | ES-704 | `sectorNotes.services.b2b[0]` | **CLEARED** | RIRPF 95.1 "se aplicará el tipo de retención del 15 por ciento sobre los ingresos íntegros satisfechos"; RF 6.1 "sin perjuicio de los que puedan resultar obligatorios a otros efectos". "Usually" is practice, not a legal claim. | O, RIRPF |
| 38 | ES-705 | `reqNotes.sellerVat` | **CLEARED** | RF 6.1.d; RGAT 25.1 "al que se antepondrá el prefijo ES". | O, RGAT |
| 39 | ES-706 | `reqNotes.buyerVat` | **CLEARED WITH EDIT** | `'Spain requires the recipient’s NIF on a full invoice for an exempt intra-EU supply of goods, where the recipient is liable for the VAT (reverse charge), and for supplies made in Spain by a supplier established there.'` RF 6.1.d "será obligatoria la consignación del Número de Identificación Fiscal del destinatario en los siguientes casos: 1.º ... 2.º ... 3.º ...". | O, RF |
| 40 | ES-707 | `reqNotes.number` | **CLEARED** | RF 6.1.a "será obligatoria, en todo caso, la expedición en series específicas de las facturas siguientes: 1.º Las expedidas por los destinatarios ... o por terceros ... 2.º Las rectificativas." (3.º to 5.º add three cases; the note is not exhaustive but is correct.) | O, RF |
| 41 | ES-709 | `sources[0]` | **CLEARED** (stays S) | S-CAL: title verbatim; dates agree with RD238 (O). Change the entry's `type: 'O'` to `type: 'S'`: nobody has opened the page. | S, S-CAL |
| 42 | ES-710 | `sources[1]` | **CLEARED** (S→O, link only) | Focus check 6. | O, EC |
| 43 | ES-711 | `sources[2]` | **CLEARED** (S→O) | Opened. | O, RD238 |
| 44 | ES-712 | `sources[3]` | **CLEARED** (S→O) | Opened. | O, HAC |
| 45 | ES-713 | `sources[4]` | **CLEARED** (S→O) | Opened. | O, L25 |
| 46 | ES-714 | `sources[5]` | **CLEARED** (S→O) | Opened. | O, RDL43 |
| 47 | ES-715 | `sources[6]` | **CLEARED** | Opened (consolidated). Add `type: 'O'`. | O, RD238c |
| 48 | ES-716 | `sources[7]` | **CLEARED WITH EDIT** (S) | `{ title: 'Agencia Tributaria: nota informativa sobre el RD de facturación electrónica obligatoria', url: 'https://sede.agenciatributaria.gob.es/static_files/Sede/Actualidad/Novedades/2026/Nota_informativa_RD_Facturacion.pdf', type: 'S' }` S-NOTA shows the file on the sede host with the title verbatim; the www3 address was not seen. | S, S-NOTA |
| 49 | ES-717 | `sources[8]` | **REJECTED** | Cuatrecasas (law firm), not official. Remove. RD238 (row 43) covers it. | – |
| 50 | ES-718 | `sources[9]` | **REJECTED** | B2Brouter (vendor), not official. Remove. | – |
| 51 | ES-719 | `sources[10]` | **CLEARED** (S) | S-HAC: title verbatim. Add `type: 'S'`. | S, S-HAC |
| 52 | ES-720 | `sources[11]` | **REJECTED** | Fieldfisher (law firm), not official. Remove. RDL43 (row 46) covers it. | – |
| 53 | ES-721 | `sources[12]` | **CLEARED** (S) | S-VF: title verbatim; "antes del 6 de octubre de 2028" agrees with RDL43 (O). Add `type: 'S'`. | S, S-VF |

Also set `lastReviewed: '2026-12-08'` on the ES profile.

**Source indices.** Once rows 49, 50 and 52 are removed, `sources[10]` becomes `sources[8]` and `sources[12]` becomes `sources[9]`. The batch in section D uses the **new** indices.

**Watch (O item, outside this scope).** `b2b.details[0]` says "For the first 12 months, e-invoices must be accompanied by a PDF." RD238 DT 2 limits this to businesses above €8 million, and only "salvo cuando el destinatario de las facturas electrónicas acepte voluntaria y expresamente recibirlas en su formato original". Checklist `es-3` already says this correctly. Suggested: `'... For their first 12 months, businesses above €8 million must attach a PDF copy to each e-invoice unless the recipient expressly accepts the original format.'`

### B. `src/legal.js` → `es`

The rows below are type O and come from texts I opened myself. Use `checked: '2026-12-08'` and `checkType: 'O'` on every row. Each topic below other than `reverse` was "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled). `reverse` is corrected.

| Row | Ledger | Key | Verdict | Paste-ready row |
|---|---|---|---|---|
| 54 | ES-835 | `main` | **CLEARED** (S→O) | Title as now; LIVA opened ("Última actualización publicada el 25/11/2026"). Add `checkType: 'O'`. Optional: `lastAmendment: { text: 'Real Decreto-ley 43/2026 (BOE 25 November 2026)', checked: '2026-12-08' }`. |
| 55 | ES-836 | `content` | **CLEARED WITH EDIT** | `content: { art: 'RD 1619/2012 art. 6 (full invoice) and art. 7 (simplified invoice; 7.2 extra details a business customer may demand); art. 6.5 (QR code, and the VERI*FACTU legend where records are sent to the tax agency)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', checked: '2026-12-08', checkType: 'O' }` |
| 56 | ES-837 | `deadline` | **CLEARED WITH EDIT** | `deadline: { art: 'RD 1619/2012 art. 11 (at the time of the supply; to a business, before the 16th of the month after the month in which the VAT became chargeable)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', checked: '2026-12-08', checkType: 'O' }` |
| 57 | ES-838 | `simplified` | **CLEARED WITH EDIT** | `simplified: { art: 'RD 1619/2012 art. 4 (up to €400 including VAT; up to €3,000 for the activities listed in 4.2; not for the supplies in 4.4) and art. 7 (content)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', checked: '2026-12-08', checkType: 'O' }` |
| 58 | ES-839 | `retention` | **CLEARED WITH EDIT** | `retention: { art: 'VAT Act art. 165.Uno (VAT limitation period; capital goods: regularisation period plus four years); art. 140 sexies (investment gold, 5 years); RD 1619/2012 art. 19; General Tax Act art. 66 (4 years); Commercial Code art. 30 (6 years)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' }` |
| 59 | ES-840 | `einvoice` | **CLEARED WITH EDIT** | `einvoice: { art: 'B2B: Ley 56/2007 art. 2 bis (as amended by Ley 18/2022 art. 12); Real Decreto 238/2026 (arts. 3 to 12; final provision 4: from 6 October 2027 above €8 million, 6 October 2028 for all others); RD 1619/2012 arts. 8 bis and 9. B2G: Ley 25/2013 arts. 4 to 6', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295', checked: '2026-12-08', checkType: 'O' }` |
| 60 | ES-841 | `reverse` | **CLEARED WITH EDIT** (S→O) | `reverse: { art: 'art. 84.Uno.2.º: a) supplies by persons not established in the VAT territory (exceptions a′ to e′); b) gold; c) scrap and waste; d) emission allowances; e) certain real-estate supplies; f) building work between developer and contractor and to subcontractors; g) silver, platinum, palladium, and mobile phones, consoles, laptops and tablets', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' }`. The current "(operations by non-established persons)" covers letter a) only. |
| 61 | ES-842 | `rates` | **CLEARED WITH EDIT** | `rates: { art: 'art. 90.Uno (21%); art. 91.Uno (10%); art. 91.Dos (4%); art. 161 (equivalence surcharge 5.2%, 1.4%, 0.5%, 1.75%)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' }` |
| 62 | ES-843 | `oss` | **CLEARED WITH EDIT** (research ranges corrected) | `oss: { art: 'Title IX chapter XI: section 1 common rules (art. 163 septiesdecies); section 2 non-Union scheme (arts. 163 octiesdecies to 163 vicies); section 3 Union scheme (arts. 163 unvicies to 163 quatervicies); section 4 import scheme (arts. 163 quinvicies to 163 octovicies)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' }`. The research put septiesdecies in the non-Union scheme; it is "Sección 1.ª Disposiciones comunes". |
| 63 | ES-844 | `smallbiz` | **CLEARED WITH EDIT** | `smallbiz: { art: 'No VAT exemption for small businesses in the VAT Act. From 1 January 2027: optional annual-return scheme for natural persons and income-attribution entities with a volume of operations up to €85,000 (arts. 163 novovicies to 163 duotricies, added by Real Decreto-ley 43/2026)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740', checked: '2026-12-08', checkType: 'O' }`. LIVA: "Texto añadido, publicado el 25/11/2026, en vigor a partir del 01/01/2027. [No vigente aún]"; 163 novovicies.Uno "no haya superado los 85.000 euros". A search of the Act for "franquicia" finds only travellers' allowances and other states' franchise schemes. |
| 64 | ES-845 | `reporting` | **CLEARED WITH EDIT** | `reporting: { art: 'SII: VAT Regulation arts. 62.6 and 69 bis (invoice records within four days); invoicing software: RD 1007/2023 (VERI*FACTU optional sending, arts. 15 and 16); e-invoice status and payment to the public solution: RD 238/2026 arts. 10 and 12', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-1992-28925', checked: '2026-12-08', checkType: 'O' }` |
| 65 | ES-846 | `penalties` | **CLEARED WITH EDIT** | `penalties: { art: 'General Tax Act art. 201 (1% of the operations for invoicing defects; 2%, or €300 per operation, for invoices not issued or kept; 75% for false invoices; +100% for substantial breach); art. 201 bis (invoicing software: €150,000 per year and system type for producers, €1,000 per uncertified system sold, €50,000 per year for holding uncertified or altered systems); Ley 56/2007 art. 2 bis.9 (warning or fine up to €10,000)', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186', checked: '2026-12-08', checkType: 'O' }`. LGT 201.2.a "multa pecuniaria proporcional del uno por ciento"; 201.2.b "dos por ciento ... 300 euros por cada operación"; 201.3 "75 por ciento"; 201.5 "incrementando la cuantía resultante en un 100 por ciento"; 201 bis.4 "150.000 euros ... 1.000 euros ... 50.000 euros". |

Optional rule row: `{ title: 'Real Decreto 1619/2012 (Invoicing Regulation)', cite: 'BOE-A-2012-14696', url: 'https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696', type: O, checked: '2026-12-08' }`.

### C. `src/checklists.js`, `src/timeline.js`, `src/oss.js`

| Row | Ledger | Key | Verdict | Paste-ready text / evidence |
|---|---|---|---|---|
| 66 | ES-722 | `es-1` | **CLEARED WITH EDIT** (source only; S→O) | Text unchanged. `source: 'Real Decreto 238/2026, arts. 5.2 and 6.1 and final provision 4.1(a)'`, `check: { type: 'O', url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295', checked: '2026-12-08', ref: 'CV-ES row 66' }`. RD238 5.2 "mediante plataformas privadas ..., mediante la solución pública ... o mediante la combinación de ambas vías"; 6.1 "se entenderá que optan por la solución pública". The current source (AEAT calendar) was seen only as S. |
| 67 | ES-723 | `es-2` | **CLEARED WITH EDIT** (source only; S→O) | As row 66, with `source: 'Real Decreto 238/2026, arts. 5.2 and 6.1 and final provision 4.1(b)'` and ref 'CV-ES row 67'. |
| 68 | ES-725 | `es-4` | **CLEARED WITH EDIT** (S→O) | `text: 'Adapt invoicing software to the invoicing-software regulation (RD 1007/2023): VERI*FACTU or record-keeping mode. Not needed if you keep your VAT books through SII.'`, `source: 'Real Decreto-ley 43/2026, final provision 1; RD 1007/2023 arts. 3 and 7'`, `check: { type: 'O', url: 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701', checked: '2026-12-08', ref: 'CV-ES row 68' }`. Deadline 2028-10-06 unchanged. |
| 69 | ES-776 | `es-2027` | **CLEARED** (S→O) | RD238 DF 4.1 a) and b); HAC entry into force. Text, legal cites and source (type O) as they stand. Optional: `checked: '2026-12-08'`. |
| 70 | ES-1201 | `PORTALS.ES` | **CLEARED** (stays S) | S-OSS: exact URL, title verbatim. `PORTAL_CHECK.ES` stays `'S'`. |

### D. `src/verified.js` (suggested batch)

```js
// Country verification ES (docs/country-verify/es-verified.md), checked 8 December 2026. Type O except the four AEAT
// source rows (S: official search extract, title verbatim; the AEAT hosts refuse the proxy).
const CV_ES_DATE = '2026-12-08';
const ES_BOE = 'https://www.boe.es/buscar/act.php?id=';
const ES_RD238 = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-7295';
const ES_HAC = `${ES_BOE}BOE-A-2026-20587`;
const ES_RDL43 = 'https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701';
const ES_L25 = `${ES_BOE}BOE-A-2013-13722`;
const ES_LIVA = `${ES_BOE}BOE-A-1992-28740`;
const ES_RIVA = `${ES_BOE}BOE-A-1992-28925`;
const ES_RF = `${ES_BOE}BOE-A-2012-14696`;
const ES_RSIF = `${ES_BOE}BOE-A-2023-24840`;
const ES_O1650 = 'https://www.boe.es/buscar/doc.php?id=BOE-A-2015-8844';
const ES_EC = `${EC}467108901/eInvoicing+in+Spain`;
const AEAT = 'https://sede.agenciatributaria.gob.es';
const cves = (url, row, type = 'O') => recAt(type, url, `CV-ES row ${row}`, CV_ES_DATE);
const CV_ES = { ES: {
  'b2b.details[1]': cves(ES_RD238, 1), 'b2b.details[2]': cves(ES_RD238, '2 (as edited)'), 'b2b.details[3]': cves(ES_RF, 3),
  'b2b.formats': cves(ES_RD238, 4), 'b2b.channel': cves(ES_RD238, 5), 'b2c.details[0]': cves(ES_RF, '6 (as edited)'),
  'b2g.details[0]': cves(ES_L25, 7), 'b2g.details[1]': cves(ES_O1650, 8), 'b2g.formats': cves(ES_O1650, 9), 'b2g.channel': cves(ES_L25, 10),
  simplified: cves(ES_RF, 11),
  'timeline[2]': cves(ES_HAC, 12), 'timeline[3]': cves(ES_RD238, '13 (derived date)'), 'timeline[4]': cves(ES_RD238, '14 (derived date)'),
  'timeline[5]': cves(ES_RDL43, '15 (as edited; derived date)'), 'changes[0]': cves(ES_RDL43, '16 (as edited)'),
  'national[0]': cves(ES_RF, '17 (as edited)'), 'national[1]': cves('https://www.boe.es/boe/dias/2014/06/25/pdfs/BOE-A-2014-6662.pdf', '18 (as edited)'),
  'rules[0]': cves(ES_RF, 19), 'rules[1]': cves(ES_RF, '20 (as edited)'), 'rules[2]': cves(ES_RF, 21), 'rules[3]': cves(ES_LIVA, 22),
  'rules[4]': cves(ES_LIVA, '23 (as edited)'), 'rules[5]': cves(ES_RSIF, '24 (as edited; TicketBAI S-p)'), 'rules[6]': cves(ES_RIVA, '25 (as edited)'),
  'rules[7]': cves(ES_LIVA, '26 (as edited)'),
  'sectorNotes.airlines.all[0]': cves(ES_LIVA, 27), 'sectorNotes.airlines.all[1]': cves(ES_LIVA, 28), airline: cves(ES_LIVA, 29),
  'sectorNotes.retail.b2c[0]': cves(ES_LIVA, '30 (as edited)'), 'sectorNotes.retail.b2b[0]': cves(ES_RF, 31),
  'sectorNotes.wholesale.b2b[0]': cves(ES_RF, '32 (as edited)'), 'sectorNotes.construction.b2b[0]': cves(ES_LIVA, '33 (as edited)'),
  'sectorNotes.construction.b2c[0]': cves(ES_LIVA, '34 (as edited)'), 'sectorNotes.hospitality.all[0]': cves(ES_LIVA, '35 (as edited)'),
  'sectorNotes.ecommerce.b2c[0]': cves(ES_RF, '36 (as edited)'), 'sectorNotes.services.b2b[0]': cves(`${ES_BOE}BOE-A-2007-6820`, 37),
  'reqNotes.sellerVat': cves(`${ES_BOE}BOE-A-2007-15984`, 38), 'reqNotes.buyerVat': cves(ES_RF, '39 (as edited)'), 'reqNotes.number': cves(ES_RF, 40),
  'sources[0]': cves(`${AEAT}/Sede/iva/factura-electronica/calendario-implantacion.html`, 41, 'S'),
  'sources[1]': cves(ES_EC, '42 (link only)'), 'sources[2]': cves(ES_RD238, 43), 'sources[3]': cves(ES_HAC, 44), 'sources[4]': cves(ES_L25, 45),
  'sources[5]': cves(ES_RDL43, 46), 'sources[6]': cves('https://www.boe.es/eli/es/rd/2026/03/25/238/con', 47),
  'sources[7]': cves(`${AEAT}/static_files/Sede/Actualidad/Novedades/2026/Nota_informativa_RD_Facturacion.pdf`, '48 (as edited)', 'S'),
  // indices after removing the three vendor entries (rows 49, 50, 52): old [10] -> [8], old [12] -> [9]
  'sources[8]': cves(`${AEAT}/Sede/iva/novedades-iva/novedades-normativa-2026/orden-hac-1028-2026-2-electronica.html`, 51, 'S'),
  'sources[9]': cves(`${AEAT}/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html`, 53, 'S'),
} };
// add CV_ES to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL, CV_ES]
```

- Apply each text edit together with its record. The edited rows are 2, 6, 15, 16, 17, 18, 20, 23, 24, 25, 26, 30, 32, 33, 34, 35, 36, 39 and 48.
- Set the `sources[0]` entry to `type: 'S'`. Add `type: 'O'` to `sources[6]` and `type: 'S'` to the old `sources[10]` and `[12]`. Remove the old `sources[8]`, `[9]` and `[11]`.
- The legal rows (54 to 65) carry `checked` and `checkType` in `src/legal.js` itself (section B).
- The checklist rows (66 to 68) carry their `check` inline (section C).
- `PORTALS.ES` (row 70): no change. `es-2027` (row 69): no record needed (the node's own source is O).
- The existing GV4-1/GV4-2 ES records stay.

---

## Pro version facts (Spain)

These rows are not ledger items. They cover only what the official sources I opened (O) or the official extracts (S) show. Dates marked "derived" are computed from a period in the law. They are not stated as dates in the law.

### P1. B2B e-invoicing: Ley 18/2022 and Real Decreto 238/2026

| # | Fact | Source |
|---|---|---|
| P1.1 | Ley 18/2022 (Crea y Crece), «BOE» núm. 234, de 29/09/2022, art. 12 rewrote Ley 56/2007 art. 2 bis: "Todos los empresarios y profesionales deberán expedir, remitir y recibir facturas electrónicas en sus relaciones comerciales con otros empresarios y profesionales. El destinatario y el emisor de las facturas electrónicas deberán proporcionar información sobre los estados de la factura." | O, L56 art. 2 bis.1; L18 |
| P1.2 | L18 DF 8: art. 12 takes effect "para los empresarios y profesionales cuya facturación anual sea superior a ocho millones de euros, al año de aprobarse el desarrollo reglamentario. Para el resto ... a los dos años", and "La entrada en vigor del artículo 12 está supeditada a la obtención de la excepción comunitaria a los artículos 218 y 232 de la Directiva 2006/112/CE". No opened source says whether or how that condition was met. RD238's preamble only says it is "coherentes con ... la recientemente aprobada Directiva 2025/516/UE del Consejo, de 11 de marzo de 2025". | O, L18; RD238 |
| P1.3 | The implementing regulation is Real Decreto 238/2026, de 25 de marzo («BOE» núm. 79, 31 March 2026). In force "a los veinte días de su publicación"; the RF consolidation marks art. 8 bis "en vigor a partir del 20/04/2026". | O, RD238 DF 4.1; RF |
| P1.4 | Effective application is counted from Orden HAC/1028/2026 (in force 6 October 2026): **6 October 2027** for a volume of operations above €8m in the previous calendar year, and **6 October 2028** for all others (derived). AEAT extract agrees: "A los 24 meses (06/10/2028): Resto de empresarios y profesionales". | O, RD238 DF 4.1; HAC; S-CAL |
| P1.5 | Status reporting (arts. 10 and 12) for natural persons and income-attribution entities up to €8m: voluntary until **6 October 2029** (derived). | O, RD238 DT 3; S-CAL |
| P1.6 | Above €8m: for the first 12 months, attach a PDF "que asegure su legibilidad", unless the recipient "acepte voluntaria y expresamente recibirlas en su formato original". The PDF is not sent to the public solution. | O, RD238 DT 2 |
| P1.7 | Private-platform duties (faithful copy, interconnection, requirements) apply 12 months after the Order: **6 October 2027** (derived). | O, RD238 DF 4.2 |
| P1.8 | The public solution must be available "al menos dos meses antes de la primera aplicación efectiva", that is by 6 August 2027 at the latest (derived). | O, RD238 DA 5; HAC DA 2 |
| P1.9 | Scope: B2B invoices to a business with its seat, permanent establishment or domicile in Spain (art. 3.1). Simplified invoices are excluded unless "cualificadas" (art. 7.2 RF) (art. 4.1). Also excluded: the electricity and gas market operators, and IATA clearing (CASS, BSP, SIS-ICH) (DA 2). Basque Country and Navarre: agreements between the foral authorities and the AEAT (DA 3). | O, RD238 |
| P1.10 | Every e-invoice needs a unique code that includes "el número de identificación fiscal del emisor; el número y serie de la factura y la fecha de expedición". | O, RD238 art. 7.5 |
| P1.11 | Recipient duties: art. 10 (to the issuer: acceptance or rejection, full payment, 4 days) and art. 12 (to the public solution: full payment or rejection and the due date, 4 days; no rejection means presumed accepted). | O, RD238 |

### P2. VERI*FACTU (invoicing-software regulation, RD 1007/2023)

| # | Fact | Source |
|---|---|---|
| P2.1 | It covers corporate taxpayers, IRPF taxpayers with economic activities, non-residents with a permanent establishment and income-attribution entities that use invoicing software, "aunque solo los usen para una parte de su actividad". It also covers software producers and sellers. | O, RSIF art. 3.1–3.2 |
| P2.2 | It does not apply to SII taxpayers ("libros registros en los términos establecidos en el apartado 6 del artículo 62" RIVA), or to taxpayers with tax domicile in the Basque Country or Navarre. | O, RSIF arts. 3.3, 1.3 |
| P2.3 | Two options (art. 7): (a) a compliant system of one's own or a third party's, or (b) the AEAT's application. A type (a) system that sends all records to the AEAT "de forma continuada, segura, correcta, íntegra, automática, consecutiva, instantánea y fehaciente" is a "Sistema VERI*FACTU". It is presumed compliant by design, needs only the hash (no signature on records), and the choice lasts at least to the end of the calendar year of the first sending. The AEAT application counts as VERI*FACTU. | O, RSIF arts. 7, 16 |
| P2.4 | A non-VERI*FACTU system may still send its records voluntarily (art. 15). Records: "registro de facturación de alta" (art. 10), "de anulación" (art. 11), hash and electronic signature (art. 12), and the producer's "declaración responsable" (art. 13). | O, RSIF |
| P2.5 | Every invoice from such software carries a QR code. The legend "Factura verificable en la sede electrónica de la AEAT" or "VERI*FACTU" appears only where all records are sent to the AEAT. | O, RF art. 6.5 (and 7.5 for simplified invoices) |
| P2.6 | Dates (text as amended by RDL 43/2026, in force 26/11/2026): taxpayers must be adapted when the RD238 DF 4.1(b) period ends, that is **6 October 2028** (derived; S-VF: "antes del 6 de octubre de 2028"). Producers must offer adapted products, and the AEAT service "para la recepción de los registros de facturación remitidos por los Sistemas de emisión de facturas verificables" must be available, within nine months of the ministerial order under DF 3. That order was not opened; an AEAT search title refers to an "Orden Ministerial por la que se regulan los Sistemas Informáticos de Facturación y VERI*FACTU" (news of 28 October 2024, S, title only). The RSIF history also shows earlier changes by RD 254/2025 and RDL 15/2025. | O, RSIF DF 4; RDL43 DF 1 |
| P2.7 | A recipient (business or consumer) may send the QR data to the AEAT to check that the issuer sent the record. | O, RSIF art. 17 |
| P2.8 | Penalties: LGT art. 201 bis (row 65). | O, LGT |

### P3. FACe (B2G)

| # | Fact | Source |
|---|---|---|
| P3.1 | Mandatory e-invoicing to public administrations since **15 January 2015** ("El artículo 4 ... entrará en vigor el 15 de enero de 2015") for SA, SL, foreign entities, permanent establishments, UTEs and listed funds. Administrations may exempt invoices up to €5,000. FACe excludes invoices "por importe de hasta 5.000 euros" from mandatory presentation. | O, L25 art. 4.1, DF 8; O1074 DA 1.4 |
| P3.2 | FACe is the State's general entry point. Regions and local bodies run their own or join FACe (L25 art. 6.1). FACe is managed by the Dirección General de Modernización Administrativa (not the AEAT). | O, L25; O1074 preamble, DA 1.2 |
| P3.3 | Submission is either "Individualmente, por medio de un portal web" with a recognised certificate, or "mediante un sistema de comunicación establecido por interfaces de servicios web" signed with the supplier's or its provider's certificate. A test environment is promised (DA 1.3). | O, O1074 |
| P3.4 | Format: Facturae 3.2 with XAdES (L25 DA 2), with XSD validation for 3.2 or 3.2.1 (O1650). The three DIR3 units go in the BuyerParty administrative centres (RoleTypeCode 01–03; 04 optional). | O, L25; O1650; O1074p |
| P3.5 | face.gob.es itself was not seen (proxy 403). The EC page also names "FACe FACeB2B" as the operating model (O, EC), but no Spanish legal text I opened mentions FACeB2B. | O, EC |

### P4. Formats

| # | Fact | Source |
|---|---|---|
| P4.1 | B2B: EN 16931 semantic model in one of four syntaxes: CII, UBL ("con las adaptaciones que puedan resultar necesarias"), EDIFACT invoice message, Facturae. CII and UBL are as listed in Commission Implementing Decision (EU) 2017/1870 (art. 2 definitions). | O, RD238 arts. 2, 7.1 |
| P4.2 | Public solution: UBL only (art. 11.2; HAC art. 3.1), technical specifications "en la Sede electrónica de la Agencia Estatal de Administración Tributaria" (not seen). No embedded files (HAC arts. 3.6, 4.4). Faithful copies from private platforms: UBL (RD238 art. 6.2). Status messages: UBL (HAC art. 7.3). | O, RD238; HAC |
| P4.3 | Private platforms must convert between all four syntaxes (art. 7.2, 13.1.d), sign with an advanced electronic signature (7.3), use AS2 or AS4 (13.1.b) and hold ISO/IEC 27001 or equivalent (13.1.a). Between two private platforms, the parties' agreed syntax applies; otherwise the public solution's (7.4). | O, RD238 |
| P4.4 | B2G: Facturae 3.2 / 3.2.1, signed (P3.4). | O, L25; O1650 |

### P5. Does any AEAT service accept invoice records or uploads, and in what form?

| # | Fact | Source |
|---|---|---|
| P5.1 | **Public e-invoicing solution (SPFE, run by the AEAT).** Issuing: "mediante la utilización del formulario de generación de facturas electrónicas", one invoice at a time. Interconnection and faithful copies: "mediante los servicios web", validated for syntax and semantics, with a response listing accepted and rejected items (HAC art. 5). Status and payment: web services or a form (art. 8). Retrieval of received invoices: automated access for platforms (art. 9). Search and download: web services or form (art. 10). | O, HAC |
| P5.2 | SPFE access: a certificate valid at the AEAT sede; the forms also accept Cl@ve; third parties need a power of attorney in the AEAT register (HAC art. 11). Free of charge (RD238 art. 11.10). The AEAT form produces invoices that are "verificables conforme al artículo 6.5.b)" RF (RD238 DA 1.2). | O, HAC; RD238 |
| P5.3 | Whether the SPFE is live now: not seen. The AEAT hosts are blocked. An AEAT search result is titled "Agencia Tributaria: Solución Pública de Facturación Electrónica (SPFE)" (news, 7 October 2026; S, title only). The EC page says "the Public platform is live from August 2027" (O, Commission text, not law). The law requires it by two months before 6 October 2027 (P1.8). | S; O, EC |
| P5.4 | **VERI*FACTU records:** VERI*FACTU systems send every invoice record (alta/anulación, with hash) to the AEAT sede electronically. Other systems may send voluntarily (RSIF arts. 15, 16). The format is set by the DF 3 order (not opened). | O, RSIF |
| P5.5 | **SII:** businesses on a monthly VAT period, and those who opt in, keep their VAT books at the AEAT sede "mediante un servicio web o, en su caso, a través de un formulario electrónico", within four days (excluding weekends and national holidays). These are invoice **records**, not invoice files. | O, RIVA arts. 62.6, 69 bis |
| P5.6 | **Recipient QR check:** a route on the AEAT sede or app receives QR data from invoice recipients (RSIF art. 17). | O, RSIF |
| P5.7 | FACe (B2G) is not an AEAT service (P3.2). | O, O1074 |

Pro rows: 36 facts. 31 rest on O evidence alone. 5 also use or rely on S or non-legal evidence: P1.4 and P1.5 (S-CAL agrees with O), P2.6 (DF 3 order title S), P3.5 (FACeB2B, EC only) and P5.3 (S and EC).

---

## Count

| Verdict | n | Rows |
|---|---|---|
| CLEARED (no edit) | 34 | 1, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 19, 21, 22, 27, 28, 29, 31, 37, 38, 40, 41, 42, 43, 44, 45, 46, 47, 51, 53, 54, 69, 70 |
| CLEARED WITH EDIT | 33 | 2, 6, 15, 16, 17, 18, 20, 23, 24, 25, 26, 30, 32, 33, 34, 35, 36, 39, 48, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68 |
| REJECTED | 3 | 49 (ES-717), 50 (ES-718), 52 (ES-720): vendor or law-firm sources |
| NOT YET CHECKED | 0 | – |

34 + 33 + 3 = 70 ledger items.

- The 34 cleared items: 30 rest on O evidence and 4 on S (rows 41, 51, 53, 70, the AEAT pages).
- The cleared-with-edit rows rest on O, except row 48 (S, AEAT address).
- S→O upgrades: ES-679, 680, 681, 682, 683, 710, 711, 712, 713, 714, 722, 723, 725, 776, 835 and 841.

**ES verified: 34 cleared (30 O, 4 S), 33 cleared with edit, 3 rejected, 0 still not yet checked.**

## Still open

1. **AEAT pages** (rows 41, 48, 51, 53, 70): seen only as official search extracts. Open them when the AEAT hosts reach the proxy, and upgrade to O.
2. **RDL 43/2026 validation:** a decree-law needs validation by the Congress (or its Diputación Permanente; RDL43 notes the Cortes were dissolved by RD 806/2026, with elections on 29 November 2026). A BOE title search for "convalidación Real Decreto-ley 43/2026" found nothing. congreso.es is blocked. If the decree-law is not validated, rows 15, 16, 17, 63 and 68 and Pro P2.6 change.
3. **EU derogation condition (Pro P1.2):** L18 DF 8 makes art. 12 depend on an EU derogation from arts. 218 and 232 of the VAT Directive. No opened source says how this was settled (EUR-Lex not tried).
4. **Facturae container tag:** "AdministrativeCentres" is not seen in an official text (the BOE example is an image; facturae.gob.es is blocked). Row 18 uses the wording that is proven.
5. **VERI*FACTU DF 3 order and SPFE technical specifications:** not opened.
6. **Rates (row 22, 61):** checked against the consolidated VAT Act only; temporary rate measures in other acts were not searched.
7. **Navarre:** no own invoicing-software system in force was found (NaTicket is a project in an official extract), so row 24 names only TicketBAI.
