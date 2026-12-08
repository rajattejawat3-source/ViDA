# Place of supply, VAT categories and invoice wording by line: verification

Verification date: 2026-12-08. Verifier: Growth Leader, working independently of Research. Input: `docs/place-of-supply-research.md`. Rules checked: `src/supply.js`, `RULES` and the `rule` and `note` strings in `treat()`. No code was changed and nothing was committed.

Rule applied: an item is CLEARED only if I confirmed it myself. Type O means I opened the source. Type S means I only had a search extract. Anything I could not confirm is REJECTED or marked "not confirmed".

## Sources

### Opened (O)

| # | Source | URL | Notes |
|---|---|---|---|
| A | Commission services working paper, "VAT Directive (Council Directive 2006/112/EC) including all amendments already adopted, with the inclusion of the Proposal on arrangements for the Definitive VAT system", dated 10 July 2018 | https://taxation-customs.ec.europa.eu/document/download/f0fd8a90-9997-484f-920a-9084ecf294e0_en (same file: https://taxation-customs.ec.europa.eu/system/files/2018-07/vat_directive_with_details_for_the_definitive_system_en.pdf) | English text of Arts 2, 31 to 59c, 194, 196, 219a and 226, as adopted by July 2018. **Caveat:** the paper marks proposal text in grey, and that highlighting is lost when the text is extracted. Proposal wording visible in it: "Union" for "Community", "[…]" deletions, and Art 219a(2)(a)(iii). Where those could matter I say so. Amendments after July 2018 are not in it (see sources E and F). |
| B | Commission explanatory notes, VAT invoicing rules (Directive 2010/45/EU), document B-1, 05/10/2011 | https://taxation-customs.ec.europa.eu/system/files/2016-09/explanatory_notes_en.pdf | Verbatim Art 219a (2010/45 version), plus the Commission's annex table on which member state's rules apply. |
| C | Commission explanatory notes, "2020 Quick Fixes" (Directive (EU) 2018/1910), published December 2019 | https://taxation-customs.ec.europa.eu/system/files/2021-08/explanatory_notes_2020_quick_fixes_en.pdf | Verbatim Art 138(1), 138(1a) and 262 as amended from 1 Jan 2020; Art 40 paraphrase. |
| D | Commission explanatory notes, services connected with immovable property, 26/10/2015 | https://taxation-customs.ec.europa.eu/system/files/2016-09/explanatory_notes_new_en.pdf | Verbatim Art 47 (annex). |
| E | Directive (EU) 2025/516 (ViDA), Official Journal L of 25.3.2025, **Spanish language version** (equally authentic), as reproduced by BOE | https://www.boe.es/doue/2025/516/L00001-00028.pdf (record https://www.boe.es/buscar/doc.php?id=DOUE-L-2025-80487) | Full list of amended articles with dates: 1 Jan 2027, 1 Jul 2028, 1 Jul 2029, 1 Jul 2030. Quotes below are in Spanish, with my translation. |
| F | Directive (EU) 2022/542, Spanish text, BOE record DOUE-L-2022-80541 | https://www.boe.es/buscar/doc.php?id=DOUE-L-2022-80541 | Art 53 second paragraph and Art 54(1) second subparagraph (virtual events); "Aplicable desde el 1 de enero de 2025". |
| G | CEN/TC 434 EN 16931 validation artefacts, v1.3.17 (2026-10-09), maintained and published by the Commission (DIGITAL) at the request of CEN/TC 434 | abstract rules: https://raw.githubusercontent.com/ConnectingEurope/eInvoicing-EN16931/master/ubl/schematron/abstract/EN16931-model.sch ; UBL tests: https://raw.githubusercontent.com/ConnectingEurope/eInvoicing-EN16931/master/ubl/schematron/UBL/EN16931-UBL-model.sch ; README: https://raw.githubusercontent.com/ConnectingEurope/eInvoicing-EN16931/master/README.md | Full text and executable tests of BR-AE-01 to 10, BR-IC-01 to 12, BR-O-*, BR-B-*. The README calls them "Official Schematron eInvoicing-EN16931 artefacts for CEN/TC 434". |
| H | Commission page "Registry of supporting artefacts to implement EN16931" (last updated Oct 26, 2026) | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108974/Registry+of+supporting+artefacts+to+implement+EN16931 | "DIGITAL has by request from CEN/TC434, taken on the responsibility of maintaining and publishing these validation artefacts"; lists v1.3.17 as the latest. The page heading reads "…to implement the **2017 version** of the European standard". |
| I | EN 16931 code lists v18, used from 2026-11-15 (registry attachment) | https://ec.europa.eu/digital-building-blocks/sites/download/attachments/467108974/EN16931%20code%20lists%20values%20v18%20-%20used%20from%202026-11-15.xlsx?version=1&modificationDate=1791822221113&api=v2 | Sheet 5305: "AE / VAT Reverse charge / VAT reverse charge"; "K / VAT exempt for EEA intra-community supply of goods and services / VAT exempt for intra community supply of goods". Sheet VATEX: "VATEX-EU-AE / Reverse charge / Only use with VAT category code AE"; "VATEX-EU-IC / Intra-community supply / Only use with VAT category code K". |
| J | Orden HAC/1028/2026, BOE-A-2026-20587 (re-opened today) | https://www.boe.es/buscar/act.php?id=BOE-A-2026-20587 | Reproduces the semantic model (BTs and BGs) but **contains no BR-xx business rules**. Its list L4 has no K code at all (S, Z, E, AE, O, G, L, M, N, D, F). It is of no use for the mixing question. |

### Could not be opened (not worked around)

- EUR-Lex (all URLs): HTTP 202 with an empty body (bot challenge).
- curia.europa.eu, infocuria, op.europa.eu, publications.europa.eu, legislation.gov.uk, vat-one-stop-shop.ec.europa.eu, revenue.ie, belastingdienst.nl, gesetze-im-internet.de: refused by the session's network or not resolvable. These hosts would have to be allowed in the session's network settings.
- **The consolidated 14.04.2025 text was therefore not opened.** Wording below comes from source A (July 2018 text), with later changes checked one by one in sources C, E and F. Source E lists every ViDA amendment, so "no ViDA change" statements below are type O.

### Not done

I wrote a small test that would build UBL invoices (K+AE, K+S, and controls K+O and K twice) and run them through the official v1.3.17 XSLT. The environment's permission check denied running it, and I did not work around that. The PS-12 conclusion rests on the rule text and the published test expressions (source G), not on a test run.

---

## Records

### PS-1 `domestic`: CLEARED WITH CHANGE (O, source A)

- App: basis `Art. 2, 31 and 45 VAT Directive (supply within one member state)`; rule `Supplied in ${supplier.name}: ${supplier.name} VAT`.
- Checked: Art 2(1)(a) and (c): "the supply of goods for consideration within the territory of a Member State by a taxable person acting as such" and "the supply of services for consideration within the territory of a Member State by a taxable person acting as such" (A). Art 31 covers only goods that are **not** dispatched or transported. Art 32 covers goods with transport: "the place where the goods are located at the time when dispatch or transport of the goods to the customer begins". Art 45 is the **B2C** services rule. A domestic B2B service rests on Art 44.
- The rule string is correct. The basis is incomplete.
- **Use:** basis `Art. 2(1)(a) and (c), 31 and 32 (goods), 44 and 45 (services) VAT Directive (supply within one member state)`.
- Caveat (out of scope, no wording change): domestic reverse charge (Art 194 and 199, national lists) is not modelled. From 1 July 2028 Art 194 becomes mandatory for non-established suppliers that are not VAT-registered there (see PS-8).

### PS-2 `goods-b2b`: CLEARED WITH CHANGE (O, sources C, A, I, G)

- Art 138(1), verbatim (C): "Member States shall exempt the supply of goods dispatched or transported to a destination outside their respective territory but within the Community, by or on behalf of the vendor or the person acquiring the goods, where the following conditions are met: (a) the goods are supplied to another taxable person, or to a non-taxable legal person acting as such in a Member State other than that in which dispatch or transport of the goods begins; (b) the taxable person or non-taxable legal person for whom the supply is made is identified for VAT purposes in a Member State other than that in which the dispatch or transport of the goods begins and has indicated this VAT identification number to the supplier." (The wording is "**this** VAT identification number".)
- Art 138(1a), verbatim (C): "The exemption provided for in paragraph 1 shall not apply where the supplier has not complied with the obligation provided for in Articles 262 and 263 to submit a recapitulative statement or the recapitulative statement submitted by him does not set out the correct information concerning this supply as required under Article 264, unless the supplier can duly justify his shortcoming to the satisfaction of the competent authorities."
- Acquisition (C, paraphrase of Art 40 by the Commission): the customer makes "an intra-Community acquisition of goods in [the] Member State where dispatch or transport of the goods ends".
- Art 226(11), verbatim (A): "in the case of an exemption, reference to the applicable provision of this Directive, or to the corresponding national provision, or any other reference indicating that the supply of goods or services is exempt".
- Category K (I): semantic-model name "VAT exempt for intra community supply of goods". EN 16931 also requires (G): the Seller VAT identifier (BT-31) or the tax representative's (BT-63), and the Buyer VAT identifier (BT-48) (BR-IC-02); VAT rate 0 (BR-IC-05); "the Actual delivery date (BT-72) or the Invoicing period (BG-14) shall not be blank" (BR-IC-11); "the Deliver to country code (BT-80) shall not be blank" (BR-IC-12); and exemption reason code VATEX-EU-IC or the text "Intra-community supply" (BR-IC-10).
- The rule string is CLEARED as is.
- **Use, mention:** `Exempt intra-Community supply of goods (Art. 138(1) Directive 2006/112/EC)`.
- **Use, note:** `The exemption applies only if the customer is a taxable person (or a non-taxable legal person acting as such) identified for VAT in a member state other than the one where transport begins, has given that VAT number to the supplier, and the goods are dispatched or transported to another member state. The supply must be correctly reported in the recapitulative statement; otherwise the exemption is lost unless the supplier can duly justify the shortcoming.`
- **Use, basis:** `Art. 40, 138(1) and (1a), 226(11) and 262(1)(a) VAT Directive`.
- ViDA (E, O): from 1 July 2030 Art 138(1a) refers to digital reporting of intra-Community transactions instead of the recapitulative statement ("comunicar los datos sobre las operaciones intracomunitarias"). The note will need a date limit before then.

### PS-3 `goods-b2c`: CLEARED WITH CHANGE (O, sources A and E; current Art 33 lettering S)

- Art 33 (A, 2017/2455 wording): "The place of supply of intra-[Community] distance sales of goods shall be deemed to be the place where the goods are located at the time when dispatch or transport of the goods to the customer ends." The current numbering is point (a) (Research, S); source E (O) calls it "artículo 33, letra a)". The rule string is CLEARED.
- Art 59c (A): the derogation needs **all** of the following. (a) The supplier is established (or has his permanent address or usually resides) only in one member state. (b) It covers services under Art 58 to non-taxable persons in other member states and goods dispatched or transported to another member state. (c) The total value excluding VAT "does not in the current calendar year exceed EUR 10 000 … nor did it do so in the course of the preceding calendar year". 59c(2): once the threshold is exceeded, the destination rules "shall apply as of that time". 59c(3): the supplier may opt for destination taxation, binding for two calendar years.
- ViDA from **1 January 2027** (E, O): 59c(1)(b) is replaced, so only goods dispatched "desde el Estado miembro a que se refiere la letra a)" (from the supplier's own member state) count. New 59c(3): "Se considerará que la opción … ha sido ejercida por sujetos pasivos inscritos en el régimen especial establecido en el título XII, capítulo 6, sección 3" (a supplier registered in the Union OSS is deemed to have opted for destination taxation).
- The note is REJECTED as worded: "a year of EU cross-border sales" leaves out the services, the preceding year and the one-establishment condition, and it misses the 2027 change.
- **Use, note:** `If the supplier is established only in ${supplier.name} and its total distance sales of goods and telecommunications, broadcasting and electronic services to consumers in other member states stayed within EUR 10,000 (excluding VAT) both last year and so far this year, the sale is taxed in ${supplier.name} instead, unless the supplier has opted for taxation in ${customerState.name}. Once the threshold is passed, ${customerState.name} VAT applies from then on, declared through the Union OSS or a registration in ${customerState.name}. From 1 January 2027 only goods dispatched from ${supplier.name} count, and a supplier registered in the Union OSS is treated as having opted.`
- **Use, basis:** `Art. 33(a) and 59c VAT Directive`.

### PS-4 `services-b2b` (also used for `electronic` B2B): CLEARED WITH CHANGE (O, sources A, C, G, I)

- Art 44, verbatim (A): "The place of supply of services to a taxable person acting as such shall be the place where that person has established his business. However, if those services are provided to a fixed establishment of the taxable person located in a place other than the place where he has established his business, the place of supply of those services shall be the place where that fixed establishment is located. …"
- Art 196, verbatim (A): "VAT shall be payable by any taxable person, or non-taxable legal person identified for VAT purposes, to whom the services referred to in Article 44 are supplied, if the services are supplied by a taxable person not established within the territory of the Member State." ViDA does not amend Art 196 (E, O).
- Art 226(11a), verbatim (A): "where the customer is liable for the payment of the VAT, the mention 'Reverse charge'". ViDA keeps the mention from 1 July 2030 and adds "operación triangular" for Art 197 cases (E, O).
- Art 262(1)(c), verbatim (C): "the taxable persons, and the non-taxable legal persons identified for VAT purposes, to whom he has supplied services other than services that are exempted from VAT in the Member State where the transaction is taxable and for which the recipient is liable to pay the tax pursuant to Article 196." So exempt services are excluded.
- Category AE (I, G): code list "AE / VAT reverse charge"; VATEX-EU-AE "Reverse charge", "Only use with VAT category code AE". None of the BR-AE rules limits AE to domestic reverse charge. The informal guidance's "domestic" is one use case, not a restriction. AE for cross-border Art 196 services: **CLEARED (O)**. EN 16931 also needs the seller VAT ID (BT-31 or BT-32 or BT-63) and the buyer VAT ID (BT-48) or buyer legal registration ID (BT-47) (BR-AE-02), rate 0 (BR-AE-05), and VATEX-EU-AE or the text "Reverse charge" (BR-AE-10). K is for goods only (I: "intra community supply of goods"), so "never K" for services is right.
- Rule strings and the mention `Reverse charge`: CLEARED.
- **Use, note (services):** `Not an exemption: the service is taxed in the customer’s state, and the customer pays that VAT. The supply goes in the recapitulative statement, unless the service is exempt in ${customerState.name}.`
- **Use, note (electronic B2B):** `Not an exemption: the customer pays the VAT of its own state. The supply goes in the recapitulative statement, unless the service is exempt in ${customerState.name}.`
- Optional addition (cleared, PS-13): `The invoice follows ${supplier.name}’s invoicing rules.`

### PS-5 `services-b2c`: CLEARED (O, source A)

- Art 45, verbatim (A): "The place of supply of services to a non-taxable person shall be the place where the supplier has established his business. However, if those services are provided from a fixed establishment of the supplier located in a place other than the place where he has established his business, the place of supply of those services shall be the place where that fixed establishment is located. …" Not amended by ViDA (E).
- Rule `General rule for consumers: taxed in ${supplier.name}, where the supplier is established` and basis `Art. 45 VAT Directive`: CLEARED as they stand. (Customers outside the EU, Art 59, are out of scope.)

### PS-6 `electronic-b2c`: CLEARED WITH CHANGE (O, sources A and E)

- Art 58(1) (A): "The place of supply of the following services to a non-taxable person shall be the place where that person is established, has his permanent address or usually resides: (a) telecommunications services; (b) radio and television broadcasting services; (c) electronically supplied services, in particular those referred to in Annex II."
- The rule string says "where the customer lives". That is narrower than the text.
- **Use, rule:** `Electronic, telecommunications or broadcasting service to a consumer: taxed in ${customerState.name}, where the customer is established, has a permanent address or usually resides`.
- The note has the same defects as PS-3.
- **Use, note:** `If the supplier is established only in ${supplier.name} and its total of these services and distance sales of goods to consumers in other member states stayed within EUR 10,000 (excluding VAT) both last year and so far this year, ${supplier.name} VAT applies instead, unless the supplier has opted for taxation in ${customerState.name}. Once the threshold is passed, ${customerState.name} VAT applies from then on, declared through the Union OSS or a registration in ${customerState.name}. From 1 January 2027 a supplier registered in the Union OSS is treated as having opted.`
- Basis `Art. 58 and 59c VAT Directive`: CLEARED.

### PS-7 `passenger`: CLEARED WITH CHANGE (O, source A)

- Art 48, verbatim (A): "The place of supply of passenger transport shall be the place where the transport takes place, proportionate to the distances covered." It applies to all customers. Not amended by ViDA (E). The rule string is CLEARED.
- The note is accurate about the sample's simplification, but it does not say what the law requires.
- **Use, note:** `The sample charges ${supplier.name} VAT as if the whole journey took place there. Where the journey crosses borders, each member state taxes the part of the price for the distance covered in its territory.`
- Caveat for the CTO (no app wording): from 1 July 2028 the mandatory Art 194 (PS-8) can make a VAT-registered business customer liable for the foreign legs.

### PS-8 `property`: CLEARED WITH CHANGE (O, sources D, A, B, C and E)

- Art 47, verbatim (D, A): "The place of supply of services connected with immovable property, including the services of experts and estate agents, the provision of accommodation in the hotel sector or in sectors with a similar function, such as holiday camps or sites developed for use as camping sites, the granting of rights to use immovable property and services for the preparation and coordination of construction work, such as the services of architects and of firms providing on-site supervision, shall be the place where the immovable property is located." Not amended by ViDA (E). The rule string is CLEARED. "(taken to be …)" is the app's stated assumption.
- Art 194, current (A): "Where the taxable supply of services is carried out by a taxable person who is not established in the Member State in which the VAT is due, Member States may provide that the person liable for payment of VAT is the person to whom […] the services are supplied." (The "[…]" is a deletion proposed in 2018. The adopted text reads "goods or services".) So customer liability is **optional** per member state today. That confirms "depends on X's rules".
- ViDA, Art 194 replaced from **1 July 2028** (E, O; my translation): where the supply is made by a taxable person "que no esté establecido, ni identificado a efectos del IVA … en el Estado miembro en el que sea deudor del IVA", the person liable "será la persona a quien se han … prestado los servicios, si esa persona ya está identificada a efectos del IVA en dicho Estado miembro". Member states may still go further for non-established suppliers.
- ViDA, Art 262(1)(c) replaced from **1 July 2028** (E, O): it then also covers supplies "respecto de los cuales el destinatario es el deudor del impuesto, de conformidad con el artículo 194, en la medida en que el destinatario esté identificado a efectos del IVA, o con arreglo al artículo 196". So the line "It does not go in the recapitulative statement" stops being true on 1 July 2028 where the customer pays.
- Art 219a: see PS-13. The note's invoicing sentence is CLEARED. The Commission's own table (B) gives "Services connected with immovable property (property in Member State C, no reverse charge) … Point (1)", and for "Customer liable to pay the VAT under Article 194" it gives "Point (2)(a)".
- **Use, B2B note (shared by property, event, restaurant and hire; keep the hire suffix):** `Not an exemption and not the general reverse charge. ${customerState.name} VAT applies. Until 30 June 2028, whether the supplier registers there or ${customerState.name} makes the customer pay the VAT depends on ${customerState.name}’s rules. From 1 July 2028 the customer must pay it if the supplier is neither established nor VAT-registered in ${customerState.name} and the customer is VAT-registered there. The invoice follows ${customerState.name}’s invoicing rules, or the supplier’s own state’s rules where the customer pays the VAT. It goes in the recapitulative statement only from 1 July 2028, and only where the customer pays the VAT.`
- **Use, B2C note:** `${customerState.name} VAT applies; the supplier declares it through a registration in ${customerState.name} or, where it applies, the Union OSS.` (The current scope of the Union OSS, Arts 369a ff, was not opened in its current wording; ViDA (E) confirms that the scheme in Title XII, Chapter 6, Section 3 exists.)
- **Use, basis:** `Art. 47 VAT Directive (with Art. 194, 219a and 262)`.

### PS-9 `event`: CLEARED WITH CHANGE (O, sources A and F)

- Art 53 (A): "The place of supply of services in respect of admission to cultural, artistic, sporting, scientific, educational, entertainment or similar events, such as fairs and exhibitions, and of ancillary services related to the admission, supplied to a taxable person, shall be the place where those events actually take place." Second paragraph from 1 Jan 2025 (F, Spanish; my translation): "This Article shall not apply to admission to the events referred to in the first paragraph where the attendance is virtual." ("El presente artículo no se aplicará al acceso a las manifestaciones a que se refiere el párrafo primero cuando la asistencia sea virtual.")
- Art 54(1) (A): "The place of supply of services and ancillary services, relating to cultural, artistic, sporting, scientific, educational, entertainment or similar activities, such as fairs and exhibitions, including the supply of services of the organisers of such activities, supplied to a non-taxable person shall be the place where those activities actually take place." Second subparagraph from 1 Jan 2025 (F; my translation): where the activities "are streamed or otherwise made virtually available", the place is where the non-taxable person is established, has his permanent address or usually resides.
- Problem: for a business customer Art 53 covers **admission only**, with physical attendance. Other event services to a business (organising, stand services) and virtual attendance fall under Art 44, so AE and reverse charge apply. The kind's name covers more than that.
- **Use, rule (B2B):** `Admission to an event for a business customer: taxed where the event actually takes place (taken to be ${customerState.name})`. The B2C rule may keep the current wording.
- **Use, note (B2B):** prefix the PS-8 B2B note with `Covers admission (and services ancillary to admission) with physical attendance only; virtual attendance and other event services to a business customer follow the general rule (reverse charge).`
- **Use, note (B2C):** append to the PS-8 B2C note `If the activity is streamed or otherwise offered virtually, it is taxed where the consumer is established, has a permanent address or usually resides.`
- Basis `Art. 53 (business customers) and 54 (consumers) VAT Directive`: CLEARED.

### PS-10 `restaurant`: CLEARED WITH CHANGE (O, source A)

- Art 55, verbatim (A): "The place of supply of restaurant and catering services other than those physically carried out on board ships, aircraft or trains during the section of a passenger transport operation effected within the [Community], shall be the place where the services are physically carried out." Not amended by ViDA (E).
- The rule string and basis are CLEARED.
- Change: the B2B note becomes the PS-8 B2B note (dated Art 194 and Art 262 wording). Optionally add `On board ships, aircraft or trains during intra-Community passenger transport, Art. 57 applies instead.`

### PS-11 `hire`: CLEARED WITH CHANGE (O, source A)

- Art 56(1), verbatim (A): "The place of short-term hiring of a means of transport shall be the place where the means of transport is actually put at the disposal of the customer." Art 56(3): "'short-term' shall mean the continuous possession or use of the means of transport throughout a period of not more than thirty days and, in the case of vessels, not more than 90 days." Art 56(2): long-term hire to a non-taxable person, "the place where the customer is established, has his permanent address or usually resides", with a pleasure-boat exception. Not amended by ViDA (E).
- **Use, rule:** `Short-term hire of a means of transport (up to 30 days; vessels 90 days): taxed where the means of transport is actually put at the customer’s disposal (taken to be ${customerState.name})`.
- **Use, B2B note:** the PS-8 B2B note, then `Long-term hire follows other rules.`
- **Use, B2C note:** the PS-8 B2C note, then `Long-term hire to a consumer is taxed where the customer is established, has a permanent address or usually resides (pleasure boats: special rule).`
- Basis `Art. 56 VAT Directive`: CLEARED.

### PS-12 EN 16931: can one invoice have a K line and an AE line? ALLOWED under the published EN 16931 rules (O, sources G, H, I). Research's "forbidden" reading is REJECTED. 2026 edition: not confirmed.

- BR-AE-01, verbatim (G): "An Invoice that contains an Invoice line (BG-25), a Document level allowance (BG-20) or a Document level charge (BG-21) where the VAT category code (BT-151, BT-95 or BT-102) is "Reverse charge" shall contain in the VAT Breakdown (BG-23) exactly one VAT category code (BT-118) equal with "VAT reverse charge"."
- BR-IC-01, verbatim (G): "An Invoice that contains an Invoice line (BG-25), a Document level allowance (BG-20) or a Document level charge (BG-21) where the VAT category code (BT-151, BT-95 or BT-102) is "Intra-community supply" shall contain in the VAT breakdown (BG-23) exactly one VAT category code (BT-118) equal with "Intra-community supply"."
- Executable UBL test (G), BR-AE-01: if any `AE` category exists, then `count(cac:TaxTotal/cac:TaxSubtotal/cac:TaxCategory[…]/cbc:ID[.='AE']) = 1`. BR-IC-01 is the same test for `K`. Neither test looks at any other category.
- So these rules require **exactly one VAT breakdown group per category**. They do **not** require "all or none of the lines". Rules that do forbid mixing exist only for other categories:
  - BR-O-11 (G): "An Invoice that contains a VAT breakdown group (BG-23) with a VAT category code (BT-118) "Not subject to VAT" shall not contain other VAT breakdown groups (BG-23)." BR-O-12 to BR-O-14 apply the same to lines, allowances and charges.
  - BR-B-02 (G): "Split payment" lines shall not sit with "Standard rated" lines.
  - No AE or IC rule says "shall not contain" anything else. I searched every "shall not contain" rule in the file.
- Conclusion: **an invoice with a K goods line and an AE services line is allowed** by the EN 16931 core business rules as published in the official validation artefacts v1.3.17 (2026-10-09). The invoice must then carry:
  - two BG-23 groups, one K and one AE, each with tax amount 0 (BR-IC-09, BR-AE-09);
  - VATEX-EU-IC on the K group and VATEX-EU-AE on the AE group, or the texts "Intra-community supply" and "Reverse charge" (BR-IC-10, BR-AE-10);
  - the seller VAT ID and the buyer VAT ID, BT-48 (BR-IC-02; BR-AE-02 also accepts BT-47);
  - an actual delivery date or invoicing period (BR-IC-11);
  - a deliver-to country code (BR-IC-12).
- The Commission's "Technical guidance for tax codes" (2024) paraphrases BR-IC-1 and BR-AE-1 as "all or none of the lines … shall be taxed as IC/AE". That does **not** match the rule text, and the document disclaims being the Commission's view. Do not rely on it for this point.
- Limits:
  - Registry page H says the artefacts implement "the 2017 version" of EN 16931. I found no official reproduction of the BR rules of **EN 16931-1:2026**. Orden HAC/1028/2026 (J) reproduces BTs and BGs only, with no business rules, and its Spanish code list L4 has no K. Whether the 2026 edition changed BR-AE-01 or BR-IC-01: **not confirmed**.
  - National CIUS rules (XRechnung, Peppol BIS, and others) may add restrictions. Not checked: their hosts were unreachable.
  - The test run was not done (see "Not done").

### PS-13 Art 219a: which member state's invoicing rules apply: CONFIRMED (O, sources B and A; OSS limb S)

- Art 219a, verbatim (B, 2010/45 text): "(1) Invoicing shall be subject to the rules applying in the Member State in which the supply of goods or services is deemed to be made, in accordance with the provisions of Title V. (2) By way of derogation from point (1), invoicing shall be subject to the rules applying in the Member State in which the supplier has established his business or has a fixed establishment from which the supply is made or, in the absence of such place of establishment or fixed establishment, the Member State where the supplier has his permanent address or usually resides, where: (a) the supplier is not established in the Member State in which the supply of goods or services is deemed to be made, in accordance with the provisions of Title V, or his establishment in that Member State does not intervene in the supply within the meaning of Article 192a, and the person liable for the payment of the VAT is the person to whom the goods or services are supplied. However where the customer issues the invoice (self-billing), point (1) shall apply. (b) the supply of goods or services is deemed not to be made within the Community …"
- Source A (2018) shows the later restructured text, with the same substance: paragraph 2(a)(i) and (ii), plus 2(b) "the rules applying in the Member State where the supplier making use of one of the special schemes referred to in Chapter 6 of Title XII is identified". ViDA does not amend Art 219a (E, O). Point 2(a)(iii) in source A is 2018 proposal text, not law.
- **(a) Reverse-charged B2B service** (Art 44 and 196): the **supplier's** member state's rules (Art 219a(2)(a)). Exception: if the customer self-bills, the rules of the member state where the supply is taxed apply. The Commission's table (B) confirms it: "Cross-border B2B supply of services, 44 and 196 … Member State of application A [supplier] … Point (2)(a)"; with customer-issued invoice: "B … Point (1)".
- **(b) Supply taxed in another member state where the supplier is liable:** the rules of the member state **where the supply is taxed** (Art 219a(1)). Table (B): "Services connected with immovable property (property in Member State C, no reverse charge) … C … Point (1)"; "Distance sales … B … Point (1)". Exception: where the supplier uses the OSS or IOSS for the supply, the rules of the member state of identification apply (Art 219a(2)(b)). That limb is type S only: source A cannot separate adopted from proposed text, and the Commission's e-commerce notes were a search extract only.
- **Use, wording:** `Invoicing follows the rules of the member state where the supply is taxed. Where the customer pays the VAT under the reverse charge and the supplier is not established there, the supplier's own member state's rules apply, unless the customer issues the invoice. Where the supplier declares the supply through the OSS, the rules of the member state where it is registered for the OSS apply.`

### PS-14 Claim: Art 47, 48, 53, 55 and 56(1) services are not covered by Art 196 and not in the recapitulative statement: CONFIRMED until 30 June 2028; CHANGES from 1 July 2028 (O, sources A, C and E)

- Art 196 applies only to "the services referred to in Article 44" (A, verbatim, PS-4). Arts 47, 48, 53, 55 and 56(1) are particular rules in Section 3, separate from Art 44 (A). So Art 196 does not apply to them. **Confirmed (O).**
- Art 262(1)(c) (C, verbatim, in force from 1 Jan 2020) lists only services "for which the recipient is liable to pay the tax pursuant to Article 196". So these services are not in the statement, even where a member state makes the customer liable under Art 194. **Confirmed (O) until 30 June 2028.**
- Exceptions now: virtual attendance at an event (Art 53 second paragraph, F) falls back to Art 44, so Art 196 and the statement apply. Long-term hire to a business is Art 44, not Art 56(1).
- **From 1 July 2028** (E, O): new Art 262(1)(c) adds supplies where the recipient is liable under Art 194 "en la medida en que el destinatario esté identificado a efectos del IVA". New Art 194 makes such a customer liable whenever the supplier is neither established nor VAT-identified in the taxing state. These services will then be reported whenever the customer pays the VAT. **From 1 July 2030** (E) the recapitulative statement becomes digital reporting under a new Art 262, covering Arts 194, 195, 196 and 197.
- **Use, wording:** `Not in the recapitulative statement until 30 June 2028 (Art. 262(1)(c) covers only Art. 196 services). From 1 July 2028 it must be reported where the customer pays the VAT under Art. 194.`

---

## Summary

| Id | Item | Verdict | Type |
|---|---|---|---|
| PS-1 | domestic | CLEARED WITH CHANGE (basis) | O |
| PS-2 | goods-b2b | CLEARED WITH CHANGE (mention, note, basis) | O |
| PS-3 | goods-b2c | CLEARED WITH CHANGE (note rewritten, 2027 change) | O (Art 33 lettering S) |
| PS-4 | services-b2b / electronic B2B | CLEARED WITH CHANGE (note: exempt services); AE cleared | O |
| PS-5 | services-b2c | CLEARED | O |
| PS-6 | electronic-b2c | CLEARED WITH CHANGE (rule, note) | O |
| PS-7 | passenger | CLEARED WITH CHANGE (note) | O |
| PS-8 | property | CLEARED WITH CHANGE (B2B note dated for ViDA 2028; B2C note) | O |
| PS-9 | event | CLEARED WITH CHANGE (B2B is admission only; virtual) | O |
| PS-10 | restaurant | CLEARED WITH CHANGE (B2B note) | O |
| PS-11 | hire | CLEARED WITH CHANGE (rule, notes) | O |
| PS-12 | K and AE on one invoice | ALLOWED under the EN 16931 rules in the official artefacts (2017 edition); 2026 edition not confirmed; "forbidden" REJECTED | O |
| PS-13 | Art 219a | CONFIRMED: (a) supplier's state; (b) state where taxed (OSS limb S) | O / S |
| PS-14 | Art 196 and 262 claim | CONFIRMED until 30 Jun 2028; changes 1 Jul 2028 | O |

`verified` in `RULES` can be set to true for the PS-5 rule now. For the other rules, set it once the listed wording changes are applied. Copies of the sources opened today are in the scratchpad (`/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/ps/dl/`). They are not part of the repo.
