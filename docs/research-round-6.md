# Research round 6: ViDA coverage audit, gaps and verified facts (28 November 2026)

Status: Research Leader report, NOT yet verified by the Growth Leader. Nothing here is in the app.

Method and limits
- Read: src/timeline.js, legal.js, countries.js, nl.js, de.js, es.js, it.js, others.js, oss.js, checklists.js, products.js, public/index.html, public/legal.js and every file in docs/. The built page was opened with Playwright to check the "Compare EU and national law" view and the Platform view. It has 27 timeline nodes. EU rows exist only for deadline, summary, einvoice, oss, smallbiz, platforms, reporting and standard. "No EU provision checked" shows for content, simplified, retention, reverse, rates and penalties.
- Blocked: WebFetch returns ENOTFOUND for eur-lex.europa.eu and taxation-customs.ec.europa.eu, so I stopped using WebFetch. curl reaches only www.parlamento.pt and podatki.gov.pl. EUR-Lex returns an empty 202 page, app.parlamento.pt returns 403 from the proxy, and every other official host checked failed to connect (about 100 hosts, list in the scratch notes). Nothing was done to get around a block.
- As a result almost every item is type S: a search-engine extract of an official page. Quoted text is the extract as returned and is not checked against the page. Spot-check on the URL before shipping any wording. O means a page I read myself (only parlamento.pt). P means a professional firm. M means from memory: never shipped, and listed only in section C.
- Every item was checked on 2026-11-28 unless marked otherwise. Confidence: high (H), medium (Med) or low (L).

## A. Coverage audit

| # | Aspect | Covered now? Where | Gap | Priority |
|---|---|---|---|---|
| 1 | Package adoption, OJ and entry into force | Yes: timeline.js nodes adoption, oj-publication, entry-into-force | The transposition step of 30 Jun 2029 (Art 6(4), Article 4) is missing. The optional early application of Art 1 points 2-3 from 14 Apr 2025 (Art 6(1)) is not cited | M |
| 2 | Domestic e-invoicing option from 14 Apr 2025 (Art 218 paragraph; Art 232 acceptance option) | Thin: node ms-option-domestic (no article); countries.js VIDA_TIMELINE[0]; legal.js eu-vida-dir einvoice row says only "Art. 5" | Article basis, exact scope ("other than those referred to in Article 262") and the acceptance nuance (an option for member states, not automatic) | H |
| 3 | New e-invoice definition (Art 217, from 1 Jul 2030) | No | Definition text, hybrid-invoice recital, link to Dir 2014/55/EU | H |
| 4 | E-invoice as default; paper only for non-reported transactions (Art 218 replaced 1 Jul 2030) | No | Date is confirmed, exact wording is not (C3) | M |
| 5 | Removal of buyer acceptance for EN 16931 e-invoices (Art 232, 1 Jul 2030) | Only a general line in countries.js | Wording and date | H |
| 6 | Invoice content additions (Art 226 pts 4, 7a, 11a, 16, 17) | No | Staged dates 2027, 2028 and 2030; point 16 (corrected invoice); point 17 unresolved | H |
| 7 | Issuance deadlines (Art 222 two versions) | Node invoice-rules-2030 says the version-to-date mapping is unconfirmed | 10-day rule from 1 Jul 2030 now supported (B11); the 2028 version is still an inference (C1) | H |
| 8 | Summary invoices (Art 223) | Node and legal row (paraphrase) | Exact 2030 wording and the fraud-sector exclusion | L |
| 9 | Intra-EU digital reporting replacing recapitulative statements (Arts 262-264, 138(1a)) | Thin: node dr-start | Reporting timing (issuer at issue, recipient within 5 days); end of recapitulative statements; exemption tied to reporting | H |
| 10 | Domestic reporting systems and convergence (Arts 271a, 271b; 2035; 2033 evaluation) | Node alignment-2035 | Art 271a/271b content; interim evaluation by 31 Mar 2033 | M |
| 11 | Commission implementing acts and technical work (DRR act, central VIES acts, OSS acts) | No | Impl Reg (EU) 2026/1869 (adopted); 2026 work programme; DRR act status (C5) | M |
| 12 | EN 16931 updates | legal.js eu-en16931 shows only the 2017 reference (Decision 2017/1870) | EN 16931-1:2026 published; validation artefacts 1.3.17 effective 15 Nov 2026; no new reference decision found (C6) | H |
| 13 | Reg (EU) 2025/517 and central VIES | Legal row with staged dates | The Commission states central VIES starts operations on 1 Jul 2030 (B15); 10-year retention | M |
| 14 | Deduction conditional on an e-invoice (Art 168 option) | No | Wording not seen (C3) | L |
| 15 | Pillar 2 deemed-supplier rule (Art 28a) | Timeline nodes platform-rule-2028 and platform-delay-ends; view-platform is a "Coming soon" placeholder | Scope, VAT-ID exception, SME-scheme option, facilitation rules, dates, invoicing | H |
| 16 | Short-term accommodation treated like the hotel sector (Art 135(2), 30 nights) | No | New subparagraph from 1 Jul 2028 | M |
| 17 | Member-state choices on the platform rule (delay to 2030, SME exclusion) | No | Tracker; IE "considering its position"; others not found (C11) | M |
| 18 | Court challenges to the platform rules (T-393/25, T-394/25) | No | Both dismissed as inadmissible on 21 Jan 2026 | L |
| 19 | OSS/IOSS clarifications 1 Jan 2027 | Node clarifications-2027; oss.js UPCOMING | Energy (gas, electricity, heating, cooling) via the Union OSS from 1 Jan 2027; OSS IT release on 1 Jan 2027 | H |
| 20 | Single VAT registration 1 Jul 2028: OSS scope and mandatory reverse charge (Art 194) | Thin: node svr-2028 ("wider OSS") | Scope list; mandatory reverse charge for non-established suppliers | H |
| 21 | Transfer of own goods (TOOG) scheme | No | New OSS module from Jul 2028; Impl Reg (EU) 2026/1869 | M |
| 22 | End of call-off stock | oss.js UPCOMING (30 Jun 2028 and 2029); left out of the timeline as unverified | Both dates now supported by the Directive recital (B24) | M |
| 23 | IOSS: incentivised IOSS / import-VAT liability of supplier or platform (Dir (EU) 2025/1539, 1 Jul 2028) | No | Not mentioned anywhere | H |
| 24 | IOSS EUR 150 removal proposal | Node ioss-150-proposal (lane p2); oss.js | Status unchanged (Parliament not yet consulted). Add excise exclusion and Council document numbers. The node belongs in lane p3 | L |
| 25 | Customs low-value parcel measures | EUR 3 duty node; legal eu-customs-reg | EUR 2 handling fee from 1 Nov 2026 (Del Reg 2026/2152); customs reform Reg (EU) 2026/2108; non-EU platforms as importers | H |
| 26 | Optional domestic reverse charge and QRM (Arts 199a, 199b) expiring 31 Dec 2026 | No | Expiry; proposal COM(2026) 515 to extend to 30 Jun 2030 (status C7) | M |
| 27 | "Compare EU and national law": EU rows for content, simplified, retention, reverse charge, e-invoice | Missing (verified in the built page) | Article numbers and wording in B2-B9 | H |
| 28 | EU rows for VAT rates and penalties | Missing | Article numbers only from memory (C25) | L |
| 29 | EU instruments list (EU_FURTHER) | 7 older instruments | Add Dir (EU) 2025/1539, Impl Reg (EU) 2026/1869, Reg (EU) 2026/2108, Del Reg (EU) 2026/2152, Dir (EU) 2022/890 | M |
| 30 | National status, 27 member states | Profiles and timeline | Outdated: ES, PL, BE, NL, BG, EE (section D). New: DE BMF letter, IE Revenue 2026 paper, SK FAQ, HR | H |
| 31 | National transposition of the Art 2 measures due 31 Dec 2026 | No | Tracker (ES bill in Congress, IT AG 436, NL bill, LT, MT, SK, SI) (C13) | M |
| 32 | Official sources in profiles | Many vendor blogs (DE, IE, HR, BE, BG, EE) | Replace with B29-B38 | M |
| 33 | "ViDA in 5 minutes" overview | Only a pillar list on the platform page | Outline in E2 | M |
| 34 | Glossary | No | Terms in E3 | M |

## B. IMPLEMENTABLE (official text seen, mostly via search extract)

Format: facts / quote / URL / type, confidence / where it belongs.

### EU, Pillar 1 and general

B1. Transposition and application of Directive (EU) 2025/516, Art 6
- Facts: Art 6(1): member states may apply Art 1 points 2 and 3 from 14 Apr 2025 and must inform the Commission. Art 6(2): Art 2 adopted by 31 Dec 2026, applied from 1 Jan 2027. Art 6(3): Art 3 by 30 Jun 2028, from 1 Jul 2028. Art 6(4): Art 4 by 30 Jun 2029, from 1 Jul 2029. Art 6(5): Art 5 by 30 Jun 2030, from 1 Jul 2030. Article 5 is headed "Amendments to Directive 2006/112/EC with effect from 1 July 2030".
- Quote: "Member States may apply the laws, regulations and administrative provisions regarding Article 1, points 2 and 3 from 14 April 2025. They shall immediately inform the Commission thereof."
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, H (6(1), 6(2), 6(5)), Med-H (6(4))
- Where: timeline.js node entry-into-force text (add 30 June 2029); legal.js eu-vida-dir main.note.

B2. Domestic e-invoicing option and acceptance option, from 14 Apr 2025 (Art 1 points 2 and 3)
- Facts: Art 1 point 2 adds a paragraph to Art 218 and point 3 adds one to Art 232. The EUR-Lex amendment tables date both 14/04/2025. Under the Art 218 paragraph, member states may require their established taxable persons to issue e-invoices for domestic supplies, other than Art 262 (intra-EU) supplies. A member state using that option may provide that the recipient's acceptance is not needed. The acceptance waiver is an option, not automatic.
- Quotes: "require taxable persons established within their territory to issue electronic invoices for supplies of goods and services within their territory, other than those referred to in Article 262"; "may provide that the use of electronic invoices issued by taxable persons established within their territory is not to be subject to the acceptance of the recipient established in their territory"; table: "article 232 unnumbered paragraph | 14/04/2025"; Dutch table: "toevoeging artikel 218 alinea 14/04/2025".
- URL: https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng ; https://eur-lex.europa.eu/legal-content/NL/ALL/?uri=CELEX%3A32025L0516 | S, Med-H (wording from extracts)
- Where: timeline.js ms-option-domestic text and legal array; legal.js eu-vat-dir topics.einvoice (new row); eu-vida-dir topics.einvoice (add "Art. 1, points 2 and 3, from 14 April 2025 (Art. 6(1))"); countries.js VIDA_TIMELINE[0] wording (see D14).

B3. New definition of "electronic invoice", Art 217, from 1 Jul 2030
- Quote: "'electronic invoice' means an invoice that contains the information required by this Directive, and which, at least in relation to the data referred to in Articles 262 and 271b, has been issued, transmitted and received in a structured electronic format which allows for its automated and electronic processing." Table: "32025L0516 | Modified by | article 217 | 01/07/2030". Recital: hybrid invoices are covered "if such invoices include all the data to be reported in a structured format". The old text was "issued and received in any electronic format".
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A32025L0516 ; https://eur-lex.europa.eu/eli/dir/2006/112/2025-04-14/eng | S, H
- Where: legal.js eu-vat-dir topics.einvoice; new timeline node p1 2030-07-01 "E-invoice redefined as structured data"; glossary.

B4. No acceptance needed for EN 16931 e-invoices, Art 232, from 1 Jul 2030
- Quote: "The issuance, to a taxable person or a non-taxable legal person, of an electronic invoice which complies with the European standard on electronic invoicing and the list of its syntaxes pursuant to Directive 2014/55/EU shall not be subject to acceptance by the recipient." Table: "article 232 | 01/07/2030". Other formats still need acceptance. A member state using the Art 218(3) option may waive acceptance for other standards for recipients established in its territory.
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, H
- Where: legal.js eu-vat-dir topics.einvoice; timeline node p1 2030 (can be merged with B3).

B5. Current Art 232 and Art 233 (for the Compare view)
- Quotes: "The use of an electronic invoice shall be subject to acceptance by the recipient." (pre-2030 text; extract from a legislation.gov.uk copy, so confirm on EUR-Lex). Art 233: "The authenticity of the origin, the integrity of the content and the legibility of an invoice, whether on paper or in electronic form, shall be ensured from the point in time of issue until the end of the period for storage of the invoice."
- URL: https://eur-lex.europa.eu/eli/dir/2006/112/2025-04-14/eng | S, H (233), Med (232 current wording)
- Where: legal.js eu-vat-dir topics.einvoice.

B6. Invoice content, Art 226: current rule and ViDA changes
- Facts: Art 226 lists the mandatory details for invoices under Arts 220 and 221. Barlis (C-516/14): only the listed details are required for VAT purposes. ViDA changes, by EUR-Lex table: point 7a ("Cash accounting" mention) from 01/01/2027; point 4 (customer VAT ID) from 01/07/2028; point 11a ("Reverse charge" mention) and new points 16 and 17 from 01/07/2030. Point 16: for a corrective invoice under Art 219, the sequential number identifying the corrected invoice. Point 17 is unresolved (C2).
- Quotes: "Without prejudice to the particular provisions laid down in this Directive, only the following details are required for VAT purposes on invoices issued pursuant to Articles 220 and 221"; table: "article 226 point 4; Date of effect: 01/07/2028", "article 226 point 7a | 01/01/2027", "article 226 point 11a | 01/07/2030".
- URL: https://eur-lex.europa.eu/eli/dir/2006/112/2025-04-14/eng ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, H (dates), Med (point 16 wording)
- Where: legal.js eu-vat-dir topics.content (new row: "Art. 226 (points 4, 7a, 11a amended; 16 and 17 added in stages 2027 to 2030)"); timeline p1 nodes 2027-01-01, 2028-07-01 and 2030-07-01, or one node with three dates.

B7. Simplified invoices, Arts 220a, 226b and 238
- Facts: Member states must allow a simplified invoice up to EUR 100 (or the national equivalent), for documents treated as invoices under Art 219, and, since the 2025 consolidation, where the supplier uses the Art 284 small-enterprise exemption. Simplified invoices are not allowed for Art 220(1) points (2) and (3) (intra-EU distance sales and Art 138 supplies). Minimum content under Art 226b: date of issue, supplier identification, type of goods or services, and the VAT amount or the information to calculate it. Art 238 lets member states, after consulting the VAT Committee, allow the Art 226b content for amounts above EUR 100 and up to EUR 400.
- Quotes: "Member States shall allow taxable persons to issue a simplified invoice where the taxable person is benefitting from the exemption for small enterprises provided for in Article 284"; "The simplified arrangements provided for in paragraph 1 shall not be applied where invoices are required to be issued pursuant to points (2) and (3) of Article 220(1)"; Art 238: "only the information required pursuant to Article 226b shall be entered on invoices ... higher than EUR 100 but not higher than EUR 400".
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250101 ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32010L0045 | S, H (220a), Med (EUR 400 seen in 2019-2020 consolidations)
- Where: legal.js eu-vat-dir topics.simplified.

B8. Retention, Arts 244, 245 and 247
- Quotes: Art 244: "Every taxable person shall ensure that copies of the invoices issued by himself, or by his customer or, in his name and on his behalf, by a third party, and all the invoices which he has received, are stored." Art 247(1): "Each Member State shall determine the period throughout which taxable persons must ensure the storage of invoices relating to the supply of goods or services in its territory and invoices received by taxable persons established in its territory." Art 247(2): may require storage "in the original form in which they were sent or made available, whether paper or electronic" and that "the data guaranteeing the authenticity of the origin of the invoices and the integrity of their content, as provided for in Article 233, also be stored by electronic means". Art 245: the taxable person chooses the place of storage, if the invoices are available without undue delay (extract paraphrase).
- URL: https://eur-lex.europa.eu/eli/dir/2006/112/2022-07-01 | S, H
- Where: legal.js eu-vat-dir topics.retention ("Arts. 244 to 247: the storage period is set by each member state").

B9. Reverse charge, Arts 196, 199, 199a and 199b (current) and Art 194 (from 1 Jul 2028)
- Quotes: Art 196: "VAT shall be payable by any taxable person, or non-taxable legal person identified for VAT purposes, to whom the services referred to in Article 44 are supplied, if the services are supplied by a taxable person not established within the territory of the Member State." Art 199(1) is an optional closed list (points (a) to (g), including construction work); Marcu (C-392/16) bars use outside the list. Dir 2022/890: Art 199a "Until 31 December 2026"; Art 199b "shall apply until 31 December 2026". Art 194 from 1 Jul 2028: the reverse charge becomes mandatory where a supplier not established and not identified in that member state supplies a customer identified there; member states may go further: "Member States may, in accordance with the conditions which they lay down, provide that the person liable for payment of VAT is to be the person to whom the goods or services are supplied". Margin-scheme dealers are excluded. EUR-Lex table: Art 194 01/07/2028.
- URL: https://eur-lex.europa.eu/eli/dir/2006/112/2022-07-01 ; https://eur-lex.europa.eu/eli/dir/2022/890/oj/eng ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, H (196, 199a/b), Med-H (194 paraphrase)
- Where: legal.js eu-vat-dir topics.reverse; eu-vida-dir topics.reverse ("Art. 3: mandatory reverse charge, Art 194, from 1 July 2028"); timeline p3 node 2028-07-01; oss.js UPCOMING.

B10. Proposal to extend Arts 199a and 199b to 30 Jun 2030 (not law)
- Facts: Commission proposal COM(2026) 515, procedure 2026/0292 (CNS), adopted 1 Oct 2026; Council ST 13970/26 of 2 Oct 2026. It moves both end dates to 30 Jun 2030, to bridge to digital reporting from 1 Jul 2030. EESC opinion 21-22 Oct 2026 (ST 14823/26). No adoption found as of 28 Nov.
- Quote: the measures "should stay in place until such system is in place as from 1 July 2030" (extract).
- URL: https://taxation-customs.ec.europa.eu/news/commission-proposes-extending-key-anti-vat-fraud-tools-until-june-2030-2026-10-09_en ; https://data.consilium.europa.eu/doc/document/ST-13970-2026-INIT/en/pdf | S, H (proposal), unknown (adoption)
- Where: timeline.js new node, lane all, 2026-12-31, status "proposed", title "Optional reverse charge and QRM end unless extended"; legal.js reverse row note.

B11. Issue deadline: 10 days from 1 Jul 2030 (Art 222)
- Facts: the Finnish Tax Administration states the 10-day rule applies from 1 Jul 2030. The Directive recital sets 10 days after the chargeable event for cross-border invoices. The EUR-Lex table dates "paragraph 1" of Art 222 to 01/07/2030.
- Quotes: Vero: "Electronic invoicing and transaction-specific reporting of VAT will become mandatory in cross-border EU sales as of 1 July 2030. The use of VAT Recapitulative Statements will end." Seller: issue and report "within 10 days of the sales transaction or the receipt of an advance payment". Recital: "the deadline for the issuance of an invoice for cross-border transactions should be set at 10 days after the chargeable event has taken place".
- URL: https://www.vero.fi/en/About-us/newsroom/changes-in-taxation/vida-is-a-legislative-package-for-modernising-value-added-taxation/ ; https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, Med-H
- Where: timeline.js invoice-rules-2030 text (state the 10-day rule for 2030; keep the 2028 version out, see C1); legal.js eu-vat-dir topics.deadline.

B12. Summary invoices, Art 223 (2030 text)
- Quote: "Member States shall allow taxable persons to issue summary invoices which detail several separate supplies of goods or services provided that VAT on the supplies mentioned in the summary invoice becomes chargeable during the same calendar month." "For supplies of goods or services referred to in Article 222, summary invoices shall be issued no later than 10 days following the end of the calendar month to which the summary invoice refers." Member states may exclude summary invoices in certain fraud-sensitive sectors.
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, H
- Where: legal.js eu-vat-dir topics.summary (replace the paraphrase); timeline invoice-rules-2030.

B13. Intra-EU digital reporting, Arts 262-264 and 138(1a), from 1 Jul 2030
- Quotes: "The data referred to in Article 264 shall be transmitted for each individual transaction referred to in Article 262(1), points (a) and (c), by the taxable persons obliged to issue an invoice relating to the transactions referred to in those points, at the time when the invoice is issued or should have been issued." "... points (b) and (d), by the taxable persons to whom an invoice relating to transactions referred to in those points has to be issued, no later than 5 days after the invoice is received." Art 138(1a): the exemption does not apply where the supplier failed to report the Arts 262/263 data, unless it can "duly justify any shortcomings to the satisfaction of the competent authorities" (extract). Recapitulative statements end (Vero, B11). Vero also says member states can leave purchase invoices out of mandatory reporting.
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, H (263), Med (138(1a) wording)
- Where: timeline.js dr-start text; new node p1 2030-07-01 "Recapitulative statements end"; legal.js eu-vat-dir topics.reporting.

B14. Domestic reporting, Arts 271a and 271b; 2035 and 2033
- Quotes: "Member States may require that taxable persons established or identified for VAT purposes in their territory send electronically to their tax authorities data on the supplies of goods and services". The issuer transmits "at the time when the invoice is issued or should have been issued". "Member States shall allow for the transmission of data from electronic invoices which comply with the European standard on electronic invoicing and the list of its syntaxes pursuant to Directive 2014/55/EU." Existing systems: "by 1 January 2035, in so far as domestic electronic invoicing and reporting are concerned". Interim evaluation to the Council "By 31 March 2033" (article number not seen).
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, H
- Where: timeline.js alignment-2035 text; new node p1 2033-03-31 "Commission interim evaluation" (status upcoming); legal.js eu-vat-dir topics.reporting.

B15. Regulation (EU) 2025/517 and central VIES
- Facts: Art 4 applies from 1 Jul 2030 and Art 5 from 1 Jul 2032 (confirms legal.js). Data in central VIES is kept 10 years. Eurofisc systems (TNA, CESOP) get direct access (recital 14). The Commission's proposal COM(2025) 685 of 14 Nov 2025 (EPPO and OLAF access, 2025/0348 (CNS)) states central VIES starts operating on 1 Jul 2030.
- Quote: "legal provisions are adapted as of 1 July 2030 to accommodate for the central VIES, which will start operations at that moment and will replace the legacy VIES".
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202500517 ; https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex%3A52025PC0685 | S, Med-H. The 1 Jul 2030 start comes from the Commission's own statement. Growth previously blocked it; it is re-submitted here on this new official basis.
- Where: timeline.js new node p1 2030-07-01 "Central VIES replaces VIES" (source: COM(2025) 685); legal.js eu-vida-reg main.note.

B16. EN 16931-1:2026
- Facts: Commission news of 30 Mar 2026: CEN approved the revision; definitive text available 18 Mar 2026; 17 national standards bodies voted for it unanimously; the Commission will publish the new reference with a transition phase. Commission standards page: version 2026 published in May 2026; the 2017 version is withdrawn but stays compliant during migration. Registry: validation artefacts 1.3.17 published 12 Oct 2026, code lists 18.0, effective 15 Nov 2026.
- Quote: "the new CEN reference is EN 16931-1:2026".
- URL: https://ec.europa.eu/newsroom/digital/items/930407/en ; https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108661/European+Standard+and+Specifications ; https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108974/Registry+of+supporting+artefacts+to+implement+EN16931 | S, H (approval), Med (publication month)
- Where: legal.js eu-en16931 main.note ("EN 16931-1:2026 published; Decision 2017/1870 still cites the 2017 edition, see C6"); timeline node p1 2026-03-30 "Revised EN 16931 approved" (status in-force).

### EU, Pillar 2 (platform economy)

B17. Art 28a deemed supplier (from 1 Jul 2028; member states may delay to 1 Jan 2030)
- Facts: a platform facilitating short-term accommodation rental or passenger transport by road is deemed to receive and supply the service, unless the provider gave it a VAT ID. Member states may exclude suppliers under the small-enterprise scheme. Commission notes say a member state using this option informs the VAT Committee (extract).
- Quotes: "unless the person providing those services has provided to the taxable person facilitating the supply their identification number for VAT purposes"; "Notwithstanding paragraph 1 of this Article, Member States may exclude from the scope of that paragraph supplies of short-term accommodation rental services or passenger transport services by road". Commission ViDA page: "From 1 July 2028: deemed supplier measure for short-term accommodation rental and passenger transport platforms (Member States can delay implementation until 1 January 2030)."
- URL: https://eur-lex.europa.eu/eli/dir/2025/516/oj ; https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en | S, H (scope, dates), Med (SME-option wording)
- Where: public/index.html view-platform; timeline.js platform-rule-2028 text (add the SME option); legal.js eu-vat-dir topics.platforms.

B18. Short-term accommodation like the hotel sector, Art 135(2) (from 1 Jul 2028)
- Quotes: recital: "such a rental service should be considered to have a similar function to the hotel sector if it is uninterrupted, provided to the same person and for a maximum of 30 nights"; "Member States should have the possibility to make short-term accommodation rental services subject to certain criteria, conditions and limitations in accordance with their national laws." Table: "article 135 paragraph 2 unnumbered paragraph | 01/07/2028" (the German table shows another date; see C10).
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 | S, Med-H
- Where: view-platform; new timeline node p2 2028-07-01 (or a sentence in platform-rule-2028); glossary "short-term accommodation".

B19. Implementing Regulation (EU) 2025/518 (from 1 Jul 2028)
- Facts: defines "facilitation". A platform is not liable for VAT it could not reasonably have known was wrong. Platforms that only process payments or list services are carved out. Cost-sharing transport is excluded.
- Quote: "Article 28a of Directive 2006/112/EC shall not apply to a taxable person who provides the means by which the cost of passenger transport services by road can be shared".
- URL: https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=OJ:L_202500518 | S, Med-H
- Where: view-platform ("Who is a facilitating platform"); legal.js eu-vida-impl topics.platforms.

B20. Revenue (Ireland) on the platform rule
- Quotes: from July 2028 platforms "will be treated as the actual service provider for VAT purposes when they facilitate short-term accommodation or road passenger transport services"; member states may delay to January 2030 and may "exclude small businesses eligible for the special scheme for small enterprises (SME scheme)"; Ireland "is currently considering its position on these issues"; "passenger transport in Ireland is exempt from VAT".
- URL: https://www.revenue.ie/en/vat/vida-vat-modernisation/digital-age-vida.aspx | S, H
- Where: view-platform member-state choices table (IE row); others.js IE b2b.details (optional).

B21. Court challenges dismissed
- Facts: T-393/25 (Pro.Loca.Tur. v Council) and T-394/25 (Nomad Stays v Council) sought annulment of Art 3(3)(a) of Dir 2025/516 (Art 135(2)) and Art 1(8) of Impl Reg 2025/518. Both were dismissed as inadmissible by orders of 21 Jan 2026 (no direct and individual concern).
- Quote: "Order of the General Court (Tenth Chamber) of 21 January 2026 in Case T-393/25".
- URL: https://eur-lex.europa.eu/eli/C/2025/4184/oj ; CELEX 62025TO0393(01) | S, Med-H
- Where: view-platform ("Status of the rules"); low priority.

### EU, Pillar 3 (single VAT registration) and e-commerce imports

B22. 1 Jan 2027: energy via the Union OSS and the first OSS release
- Quotes: Revenue: "the OSS will be expanded to include: gas, electricity, heating, cooling supplies from January 2027". Vero: "In consumer sales of electricity and other energy commodities, however, they will be applied as of 1 January 2027." OSS Guide (July 2026, dated 24 Jul 2026): until 30 Jun 2028, B2C supplies of gas, electricity, heating or cooling (including the "group of 4") are treated as intra-Community distance sales for the Union OSS. Implementation strategy: first OSS system release 1 Jan 2027, second 1 Jul 2028.
- URL: https://www.revenue.ie/en/vat/vida-vat-modernisation/vida-implementation-timeline.aspx ; https://vat-one-stop-shop.ec.europa.eu/document/download/55f4ec9d-83e6-4942-9e8d-11d44c243087_en?filename=OSS+Guidelines_revised_1Jan2027_0.pdf | S, H (date), Med (guide mechanics)
- Where: timeline.js clarifications-2027 text; oss.js UPCOMING item for 1 January 2027.

B23. 1 Jul 2028: OSS extension, mandatory reverse charge, TOOG scheme
- Quotes: Commission: "Extension of the OSS schemes and the mandatory reverse charge for non-identified suppliers". Vero lists goods sold locally by sellers not established in the member state of consumption, supplies with installation or assembly, and energy. Revenue: "from July 2028 businesses can report intra-EU movements of their own goods through a new special OSS module". Commission: "Commission Implementing Regulation (EU) 2026/1869 introduces the new transfer of own goods scheme under the Single VAT Registration (SVR) pillar". Adopted 27 Jul 2026; amends Impl Reg (EU) 2020/194.
- URL: https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en ; https://www.revenue.ie/en/vat/vida-vat-modernisation/digital-age-vida.aspx ; https://vat-one-stop-shop.ec.europa.eu/commission-implementing-regulation-eu-20261869-2026-07-28_en ; https://eur-lex.europa.eu/eli/reg_impl/2026/1869 | S, H (dates), Med (scope list)
- Where: timeline.js svr-2028 text, or new p3 nodes "Mandatory reverse charge" and "Transfer of own goods scheme"; oss.js UPCOMING; legal.js new EU entry "eu-oss-impl-2026" (Impl Reg 2026/1869) or EU_FURTHER.

B24. End of call-off stock
- Quotes (recitals): "set an end date of 30 June 2028" for new arrangements; arrangements already started keep their conditions, including the 12-month limit; the arrangements "cease to apply on 30 June 2029". Art 17a(2)(a) refers to goods dispatched "on or before 30 June 2028". EUR-Lex table: Art 262(2) (call-off stock listing) deleted from 1 Jul 2029.
- URL: https://eur-lex.europa.eu/eli/dir/2025/516/oj | S, Med-H. This resolves the conflict noted in growth-verification-1: oss.js already says 30 Jun 2029.
- Where: timeline.js new p3 nodes 2028-06-30 and 2029-06-30; remove "call-off stock dates" from the exclusion comment at the top of timeline.js.

B25. Incentivised IOSS: Council Directive (EU) 2025/1539 (from 1 Jul 2028)
- Facts: adopted 18 Jul 2025, OJ L 2025/1539 of 25 Jul 2025. From 1 Jul 2028 the supplier or deemed supplier (Art 14a(1) platform) is liable for import VAT on eligible distance sales of imported goods. The special arrangements that made the customer liable are removed. Member states may let the customer pay if the supplier fails, without prejudice to civil-law recovery. This replaced the "mandatory IOSS" that was taken out of ViDA: suppliers and platforms become liable for import VAT if they do not use the IOSS.
- Quote: "the supplier or the deemed supplier ... becomes the person liable for import VAT" (extract); Council: "Under it, suppliers and platforms become liable for import VAT if they do not use the IOSS."
- URL: https://eur-lex.europa.eu/eli/dir/2025/1539/oj/eng ; https://www.boe.es/doue/2025/1539/L00001-00004.pdf (OJ mirror); https://data.consilium.europa.eu/doc/document/ST-8569-2025-INIT/en/pdf | S, H
- Where: timeline.js new node p3 2028-07-01 "Sellers and platforms liable for import VAT"; oss.js UPCOMING; oss.js outcome note for import-le150; legal.js new EU entry "eu-ioss-dir".

B26. IOSS EUR 150 removal: status update (still not law)
- Facts: Council ST 15179/26 ('A' item note, 4 Nov 2026; file 2023/0158 (CNS)); ST 15179/26 ADD 1 (Netherlands statement); ST 15586/26 (minutes of the 9 Nov 2026 ECOFIN: general approach reached, Parliament invited to give an opinion). Excise goods stay excluded. No Parliament opinion found.
- Quotes: "the EUR 150 limit should be deleted"; "Products subject to excise duty would remain excluded from the scheme."; "The European Parliament will now be consulted on the new rules, ahead of their formal adoption by the Council."
- URL: https://data.consilium.europa.eu/doc/document/ST-15179-2026-INIT/en/pdf ; https://www.consilium.europa.eu/en/press/press-releases/2026/11/09/taxation-council-approves-further-vat-simplification-rules-for-online-sales/ | S, H
- Where: timeline.js ioss-150-proposal text (excise exclusion) and lane (see D12); oss.js UPCOMING.

B27. Customs reform and the EUR 2 handling fee (customs, not VAT)
- Facts: Regulation (EU) 2026/2108 (Union Customs Code reform). Council final approval 3 Sep 2026; the Commission gives 16 Sep 2026 as the adoption date. It creates an EU customs authority and data hub, treats non-EU platforms selling to EU consumers as the importer, and sets fines up to 6% of annual import value. Delegated Regulation (EU) 2026/2152, published 22 Oct 2026, applies from 1 Nov 2026. Once the data hub operates, normal tariffs replace the EUR 3 duty.
- Quote: "Article 1 sets the fee laid down in Article 20(2) of Regulation (EU) 2026/2108 at EUR 2 per item."
- URL: https://www.consilium.europa.eu/en/press/press-releases/2026/09/03/eu-customs-council-greenlights-landmark-reform/ ; https://taxation-customs.ec.europa.eu/customs/eu-customs-reform_en ; https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng | S, H (acts and dates), Med (counting unit, see C9)
- Where: timeline.js new node lane all 2026-11-01 "EUR 2 customs handling fee" (status in-force); oss.js UPCOMING; legal.js eu-customs-reg note or new entries.

B28. E-commerce schemes in figures (context)
- Facts: more than EUR 125 billion collected through the OSS/IOSS since 2021, about EUR 38 billion in 2025 (+17%), more than 193,000 businesses registered by the end of 2025.
- URL: https://taxation-customs.ec.europa.eu/news/eu-vat-rules-e-commerce-five-years-more-eur125-billion-vat-revenue-2026-09-03_en | S, H
- Where: OSS view intro (optional).

### National (official sources)

B29. ES: VERI*FACTU deferred by law to 6 Oct 2028
- Facts: Real Decreto-ley 43/2026, de 24 de noviembre, BOE-A-2026-24701, BOE núm. 293 of 25 Nov 2026, in force 26 Nov 2026. Invoicing software (SIF) must be adapted "before 6 October 2028". This replaces the 1 Jan 2027 and 1 Jul 2027 dates of RDL 15/2025 and aligns with the second B2B e-invoicing phase.
- Quote (AEAT summary): "debiendo estar adaptados antes del 6 de octubre de 2028".
- URL: https://www.boe.es/buscar/doc.php?id=BOE-A-2026-24701 ; https://sede.agenciatributaria.gob.es/Sede/todas-noticias/2026/noviembre/25/medidas-tributarias-introducidas-real-decreto-432026.html | S, H
- Where: es.js b2c.details, national[0].note, timeline, changes, sources; checklists.js es-4 and es-5 (see D1).

B30. BE: e-reporting bill filed
- Facts: bill DOC 56 1846/001 of 27 Oct 2026. New Art 53quinquies VAT Code with e-reporting from 1 Jan 2028 (to 30 Jun 2030 in this form). It replaces the annual client listing for those in scope and may extend to non-established VAT-registered persons from 1 Jul 2030. Not adopted.
- URL: https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf | S, H (filing), Med (content)
- Where: others.js BE b2b.details[4] and timeline; changes entry 2026-10-27 (type O).

B31. NL: consultation open
- Facts: internet consultation on the e-invoicing and digital VAT reporting bill runs from 18 Nov to 16 Dec 2026. E-invoicing from 1 Jul 2030 and domestic reporting from 1 Jul 2031. KOR businesses (turnover up to EUR 20,000) are exempt. The bill goes to the House before summer 2027.
- URL: https://www.internetconsultatie.nl/efactuur/b1 ; https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven | S, H (dates), Med (KOR detail)
- Where: nl.js b2b.details[1], timeline ("Autumn 2026" entry), changes (2026-11-18), sources; timeline.js nl-2030 text.

B32. DE: third BMF letter on mandatory e-invoicing, 15 Oct 2026
- Facts: complements the letters of 15 Oct 2024 and 15 Oct 2025. Advance or partial-payment invoices issued before the issuer's switch need not be e-invoices. Gross-price EN 16931 invoices issued until 31 Dec 2027 may show totals per rate. Corrections must also be e-invoices. Issuing an "other invoice" instead of an e-invoice is not an administrative offence under § 26a UStG. FAQ updated 29 Oct 2026. The 2027 and 2028 dates are unchanged.
- URL: https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.html | S, H
- Where: de.js sources (replace vendor blogs); optional b2b.details line on § 26a.

B33. IE: Revenue 2026 update
- Facts: Phase One on 1 Nov 2028 covers VAT-registered businesses managed by the Large Corporates Division on 1 Jan 2027 and established (or with a fixed establishment) in Ireland, about 2,400. All businesses must be able to receive from that date. Revenue becomes Peppol Authority from 1 Jan 2027. Business identifiers are issued in 2027 (the VAT number for VAT-registered businesses). Draft VAT Modernisation Regulations make Peppol the default network. Finance Bill (No. 2) 2026 amendments take effect 1 Jan 2027 with no obligation starting that day.
- Quote: "a VAT-registered business whose tax affairs are managed by Revenue's Large Corporates Division on 1 January 2027, and established, or has a fixed establishment, in Ireland."
- URL: https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf ; https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx | S, H
- Where: others.js IE b2b.details and sources (replace vatcalc).

B34. SK: amendment still in parliament (20 Nov 2026)
- Quote: "V Národnej rade SR je aktuálne v schvaľovacom procese novela zákona č. 222/2004 Z. z. o dani z pridanej hodnoty, ktorej prijatie sa predpokladá v novembri."
- URL: https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf | S, H
- Where: legal.js sk topics.einvoice url (newer FAQ); others.js SK b2b.details[2] (status of the penalty-waiver bill: still a bill).

B35. HR: 1 Jan 2027 extension confirmed
- Quote: "Od 1. siječnja 2027. godine obveza izdavanja i fiskalizacije izdavanja eRačuna širi se i na porezne obveznike izvan sustava PDV-a." The free MIKROeRAČUN application is offered to eligible taxpayers outside the VAT system.
- URL: https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun | S, H
- Where: timeline.js hr-2026 source (now null); others.js HR sources.

B36. PL: Sejm passage, official print
- Facts: Senate print 922: the law passed by the Sejm at its 68th sitting on 6 Nov 2026 (VAT Act amendments). It enters into force 31 Dec 2026. The Senate vote is in C14 (news only).
- URL: https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf | S, H
- Where: others.js PL changes source (currently null).

B37. PT: final global vote
- Facts: bill page read directly. "Votação final global ... Votação em 2026-11-24 na Reunião Plenária n.º 21 ... Aprovado" (for: PSD, CDS-PP; abstained: PS, JPP; against: CH, IL, L, PCP, BE, PAN). No final text or Assembly decree is listed yet.
- URL: https://www.parlamento.pt/ActividadeParlamentar/Paginas/DetalheIniciativa.aspx?BID=377352 | O, H
- Where: others.js PT changes (already correct; add party breakdown only if wanted).

B38. FR: roll-out confirmed
- Facts: the reform entered into force on 1 Sep 2026 (receive for all; issue for large and mid-sized). SMEs and micro-enterprises issue from 1 Sep 2027. No change needed.
- URL: https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises | S, H
- Where: fr-2026 node source (now null).

## C. NEEDS VERIFICATION

C1. Art 222, 2028 version. The second version (15th day of the following month, covering Art 138 supplies and Arts 194 and 196) is most likely the one dated 01/07/2028, because the Art 194 reverse charge becomes mandatory then. This is an inference: no source maps text to date. Check the OJ text on EUR-Lex (Article 3 versus Article 5 of Dir 2025/516).
C2. Art 226 point 17 content. Leads conflict: the 2022 proposal had an IBAN; Parliament proposed "any other identifier"; NWB says supplier bank or virtual account numbers from 1 Jul 2030; a vendor says 2028. Also check the exact new wording of points 4, 7a and 11a. Source: the OJ text of Dir 2025/516.
C3. Art 218 2030 wording (e-invoice default; paper only for transactions outside Chapter 6 reporting); the Art 168 option making deduction conditional on an e-invoice (seen only in a mixed-up extract); Art 178(a) link. Source: the OJ text.
C4. Whether ViDA changes Arts 220a, 226b or 238 for transactions reported under Art 262. Not seen.
C5. Implementing acts. The Commission work programme (22 May 2026; https://taxation-customs.ec.europa.eu/document/download/c6153542-8b34-4308-b7e4-9e65e55eb79d_en?filename=ViDA+implementation-Work+program.pdf) planned a DRR implementing regulation around Q3 2026 (a vendor says under Art 263(4)), two central VIES acts, and Commission explanatory notes on the platform rule by December 2026. Adoption of none was found. Check EUR-Lex and the Commission ViDA page.
C6. EN 16931 reference. No Commission implementing decision replacing Decision 2017/1870 with EN 16931-1:2026 was found. Syntax bindings UBL 2.5 and CII D25A (CEN vote mid-2026) are vendor claims only. Length of the migration period unknown.
C7. COM(2026) 515 (Arts 199a/199b to 30 Jun 2030): Council adoption and OJ publication before 31 Dec 2026. Poland's pending law also extends domestic reverse charge categories (reported, not read).
C8. IOSS EUR 150: Parliament opinion and formal Council adoption; final application date (1 Jul 2028 in the general approach).
C9. Handling fee counting unit: "per item" in the Regulation extract; per declaration line (KPMG) or per tariff category (Garrigues). Also check the mandatory product identifier from 1 Nov 2026 for consignments up to EUR 150 (P only).
C10. Art 28a full wording: whether the provider must also declare it will charge VAT (recital 28), and the platform record-keeping rule (Art 242a, mem). The Art 135(2) application date conflicts in the German consolidated table. Planned Commission report dates on the platform rule (2027 or 2033) are not confirmed.
C11. Member-state choices on the platform rule (apply 1 Jul 2028 or delay; SME exclusion). Only Ireland ("considering") is official. Spain's reported request to apply early (Meijburg, 2025) and the vatupdate tracker of 15 Jun 2026 are leads only.
C12. Union OSS scope from 1 Jul 2028: whether margin-scheme goods and supplies on board ships, aircraft and trains are included. Articles of the TOOG scheme; contents of Impl Reg 2026/1869. The Commission promises a new OSS guide for 2028.
C13. Transposition of the Art 2 measures due 31 Dec 2026: ES bill (Council of Ministers 16 Jun 2026, La Moncloa; still in Congress); IT draft decree AG 436 (consultation 22 Jun-6 Jul 2026, FiscoOggi); NL bill on single VAT registration (26 Mar 2026); LT law XV-1036 (vendor); MT Budget Measures Implementation Act 2026 (vendor); LU bill 8812 (content unknown). A per-country tracker needs official texts.
C14. PL: news sources (gazetaprawna.pl, infor.pl, pulshr.pl, portalsamorzadowy.pl) report that the Senate adopted the KSeF penalty-deferral law without amendments on 26 Nov 2026 (65 for, 26 against), so it goes to the President. Confirm on senat.gov.pl (403 from here), then check the President's signature and Dz.U. publication. The current-law sentence stays until publication.
C15. PT: final budget text (PDF invoices accepted until 31 Dec 2027; SME B2G date) and its publication in the Diário da República. app.parlamento.pt is blocked from here.
C16. BG: bill submitted 5 Nov 2026 (EY, P); first reading 12 Nov 2026 and second reading on 27 Nov (BTA, state news agency). Structured e-invoicing from 1 Jul 2028 and penalties from 1 Jan 2029 (EY). Registration threshold EUR 60,000 (2027), 70,000 (2028) and 75,000 (2029) (BTA). Confirm on parliament.bg and in Държавен вестник.
C17. SK: outcome of parliamentary print 1454 (grace period 1 Jan to 30 Jun 2027; vendor leads) and its publication in the Collection of Laws.
C18. LT: PwC Lithuania (P) says mandatory e-invoices are planned from 2028; not law. Law XV-1036 (2026) amending the VAT Act from 1 Jan 2027 comes from a vendor only.
C19. HU: NAV ViDA implementation concept (consultation 21 Nov 2025; updates 31 Mar and 3 Jul 2026) describes a future mandatory EN 16931 XML model with no date. Official NAV document not seen.
C20. SI: ZIERDED chapter 4 (rules for e-address providers) applies from 1 Apr 2027. The UJP list of providers is due 1 Oct 2027 (Art 26). The adopted law has no reporting to FURS. All from secondary sources; check uradni-list.si 85/2025.
C21. EE: no bill found for a 2027 general mandate (only ministry intent). Check Riigikogu and Riigi Teataja.
C22. LV: B2G start (2025 per VID, 2026 per Saeima) and the scope of "data to VID within 5 working days from 1 Jan 2026".
C23. ES: RDL 43/2026 must be validated by Congress (from memory: within 30 days under art. 86 of the Constitution). Details of the new voluntary annual VAT regime from 1 Jan 2027 (one source says EUR 85,000; not confirmed).
C24. BE: the Royal Decree setting the e-reporting dataset and deadlines (expected 2027).
C25. EU rows for VAT rates and penalties: from memory, Arts 96-99 and Annex III (as amended by Dir (EU) 2022/542) for rates. Invoice penalties are national, not set by the Directive. Not verified; do not ship.
C26. 1 Jan 2027 clarifications detail: Art 14a(2) "group of four", IOSS changes. The OSS Guide (24 Jul 2026) and the revised explanatory notes are the sources to read when reachable.
C27. HR: KPD code list update from 1 Jan 2027 (secondary sources only).

## D. Outdated or wrong content on the site

D1. ES, VERI*FACTU (outdated, high). es.js b2c.details[1] ("a delay to October 2028 has been announced but is not yet law"), es.js national[0].note, es.js timeline entries "1 Jan 2027" and "1 Jul 2027", checklists.js es-4 (2027-01-01) and es-5 (2027-07-01), and the source "Legal Today: nueva prórroga ... hasta 2027". Evidence B29: RDL 43/2026 (BOE 25 Nov 2026) requires adapted software "before 6 October 2028". Fix: a single date, 2028-10-06; add a changes entry for 2026-11-25 (type O).
D2. PL, KSeF penalties (likely outdated, medium). others.js PL b2b.details ("The Senate and the President must still act") and changes. News leads (C14) say the Senate adopted the law unchanged on 26 Nov 2026. After official confirmation: "Only the President's signature and publication remain." Keep pl-5 until publication.
D3. BE, e-reporting (outdated, high). others.js BE b2b.details[4] says the draft is "approved by the Council of Ministers on 18 July 2026 and is not yet enacted". Evidence B30: bill filed in the Chamber on 27 Oct 2026 (DOC 56 1846/001). Add the filing and the end of the client listing. This also clears the "27 October" item that review-2026-11-18 left unconfirmed.
D4. NL, consultation (outdated, high). nl.js b2b.details[1] ("goes to consultation in autumn 2026") and timeline "Autumn 2026 ... (planned)". Evidence B31: open 18 Nov to 16 Dec 2026.
D5. BG, draft law (outdated, medium). others.js BG b2b.details[0], b2g details, timeline "1 Jan 2028 (draft)". Evidence C16 (EY taxnews 2026-2421, P; BTA): the bill was submitted on 5 Nov 2026 and passed first reading on 12 Nov 2026, with e-invoicing from 1 Jul 2028. Fix wording to "a bill in parliament would apply from 1 July 2028; not yet law".
D6. EE, headline (overstated, low). others.js EE b2b.headline: "A general mandate is planned for 2027." No bill found as of 28 Nov 2026 (C21). Soften to "The government has proposed a mandate; no bill has been filed."
D7. timeline.js entry-into-force text lists the deadlines 31 Dec 2026, 30 Jun 2028 and 30 Jun 2030 but omits 30 Jun 2029 (Art 6(4); Art 4 applies from 1 Jul 2029). Evidence B1.
D8. timeline.js invoice-rules-2030: "Which version applies from which date is not yet confirmed." For 2030 this is now supported (10 days; B11). Keep the 2028 version unmapped (C1).
D9. legal.js eu-vida-dir topics.einvoice "Art. 5 (application from 1 July 2030)" is incomplete. Add Art 1 points 2-3, from 14 Apr 2025 (B2).
D10. legal.js eu-en16931 presents EN 16931-1:2017 as the standard. EN 16931-1:2026 was published in 2026 and the 2017 edition is withdrawn (B16). Decision 2017/1870 still stands as the OJ reference until replaced (C6). Update the note, not the citation.
D11. oss.js UPCOMING is missing three things: the EUR 2 handling fee from 1 Nov 2026 (B27), energy via the Union OSS from 1 Jan 2027 (B22) and the import-VAT liability under Directive 2025/1539 from 1 Jul 2028 (B25).
D12. timeline.js ioss-150-proposal sits in lane p2 (Platform economy). The Commission treats the IOSS under Pillar 3, single VAT registration (B23, B26). Move it to p3.
D13. public/index.html view-platform says "passenger transport platforms". Art 28a covers passenger transport by road only (B17; Revenue: "road passenger transport"). Also replace the placeholder (E1).
D14. countries.js VIDA_TIMELINE[0]: "the buyer's acceptance is no longer needed where a mandate applies". Under Art 1 point 3 this is a member-state option. Suggested: "member states that mandate e-invoicing may waive the buyer's acceptance". Entry [3] (10 days from 1 Jul 2030) is now supported (B11).
D15. Weak sourcing (not wrong): DE profile sources are vendor blogs (add B32); IE sources vatcalc (add B33); HR and FR timeline nodes have source null (B35, B38); SK legal row links the FAQ of 6 Jul 2026 (newer, B34).
D16. The timeline.js header comment lists "call-off stock dates" and "central VIES dates" as excluded. Both now have official bases (B24, B15) for Growth to re-assess.
D17. PT: no change needed. The app correctly says the final text is unchecked (B37). Re-check after publication.

## E. Suggested new content blocks

E1. Pillar 2 page (replaces the placeholder in view-platform)
1. What changes and when: Art 28a; from 1 Jul 2028; member states may delay to 1 Jan 2030 (B17).
2. Which services: short-term accommodation rental (uninterrupted, same person, max 30 nights; national criteria possible; Art 135(2) treats it like the hotel sector) (B18); passenger transport by road only (B17, B20).
3. Who is the deemed supplier: a platform that "facilitates" (Impl Reg 2025/518). Not: payment-only or listing-only services; cost-sharing transport (B19).
4. When the platform is not the deemed supplier: the provider gave its VAT ID (B17). Member-state option to exclude SME-scheme suppliers (B17, B20).
5. Member-state choices table (delay? SME exclusion? short-term criteria?), each cell "not yet announced" unless sourced (IE: considering) (C11).
6. Consequences: who charges VAT and invoices the guest; records the platform must keep (C10, not shipped until verified).
7. Related rules: Art 14a (goods platforms, since 2021); the incentivised IOSS from 1 Jul 2028 (B25); the EUR 150 proposal (B26).
8. Status: the General Court dismissed the challenges as inadmissible (B21).
9. Quick check (questions only, no verdict until rows are verified): do you facilitate? accommodation of 30 nights or less, or road transport? VAT ID given? SME-scheme supplier, and has the state excluded those? Which state, and has it delayed?
10. Sources: EUR-Lex 2025/516 and 2025/518; Commission ViDA page; Revenue.

E2. "ViDA in 5 minutes" (overview page or home section)
1. What ViDA is: three acts adopted 11 Mar 2025, published 25 Mar 2025, in force 14 Apr 2025 (existing nodes); applied in five steps: 2025, 2027, 2028, 2029 and 2030, then 2035 (B1).
2. Pillar 1, e-invoicing and digital reporting. Now: member states may mandate domestic e-invoicing and waive acceptance (B2). From 1 Jul 2030: e-invoice redefined as structured EN 16931 data (B3, B4); issue within 10 days (B11); seller reports at issue, buyer within 5 days; recapitulative statements end; the intra-EU exemption depends on reporting (B13); central VIES (B15). By 2035: national systems converge (B14). Standard: EN 16931-1:2026 (B16).
3. Pillar 2, platform economy: deemed supplier for short-term accommodation and road transport from 1 Jul 2028, or 2030 at the latest (B17-B20).
4. Pillar 3, single VAT registration. 1 Jan 2027: OSS clarifications and energy in the Union OSS (B22). 1 Jul 2028: wider OSS, mandatory reverse charge for non-established suppliers, transfer-of-own-goods scheme (B23); call-off stock ends (B24); sellers and platforms liable for import VAT outside the IOSS (B25). Proposed: no EUR 150 limit (B26).
5. Next to ViDA: customs duty EUR 3 and handling fee EUR 2 (B27); reverse-charge options ending 31 Dec 2026 unless extended (B9, B10).
6. What to do now, by role: e-invoice issuers, buyers, platforms, online sellers, tax teams (one line each, linked to the existing tools).
7. Key-dates table (generated from timeline.js).

E3. Glossary (plain English; source tied)
- Electronic invoice (from 1 Jul 2030): an invoice whose reportable data is issued, sent and received in a structured format that software can process; a PDF alone does not qualify. Art 217 (B3).
- EN 16931: the European standard data model for e-invoices; current edition EN 16931-1:2026. Commission news (B16).
- Acceptance (of an e-invoice): the buyer's agreement to receive e-invoices; not needed for EN 16931 invoices to businesses from 1 Jul 2030. Art 232 (B4).
- Digital reporting (DRR): sending each intra-EU B2B transaction's data to the tax authority, replacing the recapitulative statement. Art 263 (B13); Vero (B11).
- Recapitulative statement (EC Sales List): today's periodic list of intra-EU supplies; ends on 1 Jul 2030. Vero (B11).
- Central VIES: the EU system that will hold and match intra-EU reporting data. Reg 2025/517; COM(2025) 685 (B15).
- Summary invoice: one invoice for several supplies in the same month. Art 223 (B12).
- Simplified invoice: a shorter invoice allowed up to EUR 100 and in other listed cases. Arts 220a, 226b (B7).
- Deemed supplier: a platform treated for VAT as if it had bought and resold the service it facilitates. Art 28a (B17).
- Short-term accommodation: uninterrupted letting to the same person for up to 30 nights. Art 135(2) recital (B18).
- Facilitate (platform): to enable a supply through an electronic interface, as defined in Impl Reg 2025/518 (B19).
- Single VAT registration (SVR): measures so that a business needs one registration, mainly through a wider OSS. Commission ViDA page (B23).
- One Stop Shop (OSS): one return in one member state for B2C sales in other member states. OSS Guide (B22).
- Import One Stop Shop (IOSS): the same for low-value imported goods, today up to EUR 150. Council (B26).
- Transfer of own goods (TOOG) scheme: a new OSS module from Jul 2028 for moving your own stock between member states. Revenue; Impl Reg 2026/1869 (B23).
- Call-off stock: stock moved to a known customer's member state before sale; no new arrangements after 30 Jun 2028. Dir 2025/516 recitals (B24).
- Reverse charge: the customer, not the supplier, accounts for the VAT. Arts 194, 196 (B9).
- Quick Reaction Mechanism (QRM): emergency reverse charge against sudden fraud, Art 199b; expires 31 Dec 2026 unless extended (B9, B10).
- Handling fee: EUR 2 customs charge per item on e-commerce imports from 1 Nov 2026; customs, not VAT. Del Reg 2026/2152 (B27).
- VERI*FACTU: Spanish rules for invoicing software; adaptation due before 6 Oct 2028. RDL 43/2026 (B29).
- E-reporting (Belgium): near real-time reporting of invoice data planned from 1 Jan 2028; a bill, not law. DOC 56 1846/001 (B30).
