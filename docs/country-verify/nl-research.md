# NL Netherlands: country research (researcher brief, Research Leader house rules)

Researcher: country researcher for NL. Date of all checks: **8 December 2026**.

**Scope.** All 72 ledger items with `scope` "NL" and state S (27) or L (45) in `docs/verification-ledger.json`. The 10 O items (NL-474 standard rate, NL-482 b2c.status, NL-1367 to NL-1374 product cells) were not re-checked: none of their sources could be reopened (hosts blocked, see below) and nothing seen in this round contradicts them. Current text was read from `src/nl.js`, `src/legal.js` (`nl`), `src/checklists.js` (NL), `src/timeline.js` (`nl-2030`), `src/oss.js` (PORTALS.NL) and `src/products.js`. An extra section, "Pro version facts (Netherlands)", follows the ledger items.

**Method and an important limit.** Every page was requested with curl's default user-agent. **Almost every Dutch official host is blocked for this session**: the egress proxy refused the CONNECT with HTTP 403 for belastingdienst.nl, rijksoverheid.nl, internetconsultatie.nl, logius.nl, forumstandaardisatie.nl, peppolautoriteit.nl, tweedekamer.nl, officielebekendmakingen.nl, open.overheid.nl, ondernemersplein.overheid.nl, business.gov.nl, kvk.nl, rvo.nl, docs.peppol.eu, peppol.org and others. wetten.overheid.nl accepted the tunnel but closed every request without a reply (HTTP/2 PROTOCOL_ERROR, then "Empty reply from server" over HTTP/1.1). EUR-Lex answered 202 (challenge). None of these was worked around. **The only official page opened (type O) is the European Commission page "eInvoicing in The Netherlands"** (tag EC). Everything else is type **S**: taken from search-engine extracts of official pages. Where a search extract is verbatim it is quoted in Dutch; where the search tool returned only a summary of the page it is marked **S (summary)** and the verifier should not treat it as a quote. Vendor and adviser pages seen in results were used as leads only. No personal data was sent.

## Sources (referenced by tag)

| Tag | Page | What it is | Seen |
|---|---|---|---|
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108895/eInvoicing+in+The+Netherlands | Commission, "eInvoicing in The Netherlands" (page modified 19 Oct 2026; footer "Last updated: Oct 20, 2026"; the page carries an "UNVERIFIED" label) | **O**, 8 Dec 2026 |
| RO-0911 | https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven | Rijksoverheid news, 11 Sep 2026 | S (host 403) |
| IC | https://www.internetconsultatie.nl/efactuur/b1 | Consultation page | S (host 403) |
| IC-MvT | https://www.internetconsultatie.nl/efactuur/document/16433 | Draft explanatory memorandum (concept MvT) | S (host 403) |
| VIDA-DOC | https://open.overheid.nl/documenten/a5246626-2785-4518-a367-176896702ae5/file ; https://www.tweedekamer.nl/downloads/document?id=2026D10878 | "ViDA e-facturatie en digitale rapportage" (Ministry of Finance commissioned report) | S (hosts 403) |
| WOB | https://wetten.overheid.nl/BWBR0002629/2026-01-01/0 (and older versions 2017-03-10, 2018-10-01, 2022-01-01) | Wet OB 1968 | S (host closes connection) |
| AWR | https://wetten.overheid.nl/BWBR0002320/2022-01-01 | Algemene wet inzake rijksbelastingen | S |
| HRW | https://wetten.overheid.nl/BWBR0021777 | Handelsregisterwet 2007 | S |
| AB | https://wetten.overheid.nl/BWBR0032919/2019-04-18 | Aanbestedingsbesluit, version of 18 Apr 2019 | S |
| BBBB | https://wetten.overheid.nl/BWBR0038145/2026-11-01/0 ; https://wetten.overheid.nl/BWBR0035935/ | Besluit Bestuurlijke Boeten Belastingdienst; Besluit "Omzetbelasting, administratieve-, facturerings- en andere verplichtingen" | S |
| BD-x | belastingdienst.nl pages named per row | Tax authority guidance | S (host 403) |
| LOG-2017 | https://www.logius.nl/onze-organisatie/logius-rapporteert/jaarverslag-2017/eprocurement-jaarverslag-2017 | Logius annual report 2017 | S |
| LOG-0418 | https://www.logius.nl/actueel/e-facturatie-europees-formaat-verplicht-vanaf-18-april | Logius news | S |
| OP-EF | https://ondernemersplein.overheid.nl/wetten-en-regels/een-e-factuur-versturen-naar-de-overheid/ | Ondernemersplein (government business portal) | S |
| JENV | https://www.rijksoverheid.nl/ministeries/ministerie-van-justitie-en-veiligheid/contact/e-factureren-bij-het-ministerie-van-justitie-en-veiligheid | Ministry of Justice e-invoicing page | S |
| NPA-x | peppolautoriteit.nl pages named per row | Nederlandse Peppolautoriteit | S |
| FS | https://www.forumstandaardisatie.nl/open-standaarden/nlcius and the NLCIUS usage instruction PDF v1.0.2 | Forum Standaardisatie | S |

## Summary of verdicts (ledger items)

| | Count |
|---|---|
| Items in scope | 72 (S 27, L 45) |
| CONFIRMED | 49 |
| CORRECTED | 14 (7 legal rows filled, 1 legal row re-cited, 6 profile/timeline items) |
| NOT FOUND | 7 |
| Not official (vendor lead, kept under "Other sources") | 2 (NL-528, NL-529) |
| Best evidence | O source cited: 19 items (all via the EC page); S only: 46; none: 7 |
| Upgraded to O | S→O: NL-475, NL-497, NL-498, NL-527, NL-532 (and NL-478, NL-485 substance); L→O: NL-476, NL-480, NL-489, NL-490 |

**Key findings (highest risk first)**
1. **Hosts blocked.** Without access to wetten.overheid.nl and belastingdienst.nl no article number could be opened. All article rows below are S and need a verifier with access.
2. **Retention basis (NL-510, NL-533, NL-815).** The 10-year period for immovable property does not come from AWR art. 52. The search extract places it in **art. 34a Wet OB 1968** ("gedurende negen jaren, volgende op het jaar waarin hij het goed is gaan gebruiken"), while AWR art. 52(4) gives the general seven years.
3. **B2B channel (NL-479, NL-481).** No official source says the 2030 mandate "is expected to run over Peppol". The draft MvT leaves the means of delivery to the supplier; only a ministry analysis points to "een facturatienetwerk zoals bijvoorbeeld Peppol".
4. **B2G formats (NL-487).** NLCIUS is not the only accepted format: EC (O) names Peppol BIS 3.0 and SI-UBL 2.0 (and UBL-OHNL, SETU).
5. **Date conflict for NL-486/NL-493.** Logius and the Aanbestedingsbesluit (S) give 18 April 2019; the Commission page (O) says "since 1 November 2019". The guide's 18 April 2019 is kept; the verifier should settle it.
6. **Bill timing (NL-496).** Official wording is "voor de zomer van 2027" (before summer 2027), not "mid 2027".

---

## 1. Statuses

| id | key | Current text | Verdict | URL | Type | Quote (original) [gloss] | Seen |
|---|---|---|---|---|---|---|---|
| NL-475 | b2b.status | B2B planned: No B2B e-invoicing mandate today. The cabinet has decided to make it mandatory from 1 July 2030. | CONFIRMED (S→O) | EC; RO-0911 | O | EC: "There is no business-to-business (B2B) mandate. In the Netherlands eInvoicing is not mandatory for B2B transactions." … "1 July 2030: Mandatory eInvoicing for both cross-border and domestic B2B transactions". RO-0911 (S): "Per 1 juli 2030 wil het kabinet e-facturatie en rapportage invoeren voor bedrijven." [From 1 July 2030 the cabinet wants to introduce e-invoicing and reporting for businesses.] | 8 Dec 2026 |
| NL-485 | b2g.status | B2G mandatory: E-invoicing is mandatory for suppliers to central government, for contracts concluded from 1 January 2017. | CONFIRMED (substance O; date S) | EC; LOG-2017 | O + S | EC: "all suppliers to central government bodies must issue structured eInvoices in accepted formats, such as Peppol BIS 3.0 … and SI-UBL 2.0". LOG-2017 (S): "Per 1 januari 2017 is e-factureren verplicht geworden voor alle leveranciers van de Rijksoverheid bij nieuwe inkoopovereenkomsten." [From 1 Jan 2017 e-invoicing became mandatory for all suppliers of central government under new purchase agreements.] | 8 Dec 2026 |

## 2. Dates, timeline and changes

| id | key | Current text | Verdict | URL | Type | Quote [gloss] | Seen |
|---|---|---|---|---|---|---|---|
| NL-492 | timeline[0] | 1 Jan 2017: E-invoicing mandatory for suppliers under new central government contracts. | CONFIRMED | LOG-2017 | S | See NL-485. Also: "Leveranciers die vóór 1 januari 2017 een overeenkomst zijn aangegaan, kunnen vrijwillig overstappen, in overleg met hun opdrachtgever." [Suppliers with a contract from before 1 Jan 2017 may switch voluntarily.] | 8 Dec 2026 |
| NL-493 | timeline[1] | 18 Apr 2019: All contracting authorities must be able to receive EN 16931 e-invoices. | CONFIRMED (flag: EC says 1 Nov 2019) | LOG-0418; AB | S | LOG-0418: "Alle aanbestedende diensten worden verplicht facturen in het Europese formaat (EN 16931) te kunnen ontvangen en verwerken." [All contracting authorities must be able to receive and process invoices in the European format.] AB (version 2019-04-18): "Aanbestedende diensten en speciale-sectorbedrijven ontvangen en verwerken elektronische facturen". Conflict, EC (O): "since 1 November 2019, all public sector entities are required to receive and process structured eInvoices". | 8 Dec 2026 |
| NL-494 | timeline[2] | 11 Sep 2026: Cabinet decision to mandate B2B e-invoicing and domestic digital reporting. | CONFIRMED | RO-0911; EC | S + O | EC: "On 11 September 2026, the Dutch government announced its decision to introduce mandatory electronic invoicing and digital transaction reporting for businesses." | 8 Dec 2026 |
| NL-495 | timeline[3] | 18 Nov to 16 Dec 2026: Internet consultation on the draft bill. | CONFIRMED | IC | S (summary) | Consultation page metadata as returned: start "18-11-2026", end "16-12-2026", status "Actief". Note: the draft MvT itself still has placeholder consultation dates. | 8 Dec 2026 |
| NL-496 | timeline[4] | Mid 2027: Bill to the Tweede Kamer (planned). | **CORRECTED** | RO-0911; EC | S + O | RO-0911 (S): "Het kabinet wil het wetsvoorstel … voor de zomer van 2027 aanbieden aan de Tweede Kamer." [before summer 2027]. EC: "the formal bill expected to be submitted to Parliament before summer 2027". **Replacement:** date "Before summer 2027", text "Bill to the Tweede Kamer (planned)." | 8 Dec 2026 |
| NL-497 | timeline[5] | 1 Jul 2030 (planned): Mandatory e-invoicing for domestic and cross-border B2B. | CONFIRMED (S→O) | EC | O | "1 July 2030: Mandatory eInvoicing for both cross-border and domestic B2B transactions" | 8 Dec 2026 |
| NL-498 | timeline[6] | 1 Jul 2031 (planned): Digital reporting of domestic B2B transactions. | CONFIRMED (S→O) | EC; IC | O | EC: "1 July 2031: Mandatory digital reporting for domestic Dutch B2B transactions". IC (S): "Daarnaast worden ondernemers per 1 juli 2031 verplicht om hun leveringen en diensten in Nederland aan andere ondernemers digitaal te rapporteren aan de Belastingdienst." | 8 Dec 2026 |
| NL-499 | changes[0] | 2026-11-18: Internet consultation … opens; it runs until 16 December 2026. | CONFIRMED | IC | S (summary) | As NL-495. The `changes[0].type` in src is 'O'; it should be S until the consultation page can be opened. | 8 Dec 2026 |
| NL-500 | changes[1] | 2026-09-11: Cabinet decision: mandatory B2B e-invoicing from 1 July 2030 and domestic digital reporting from 1 July 2031. Not yet law. | CONFIRMED | RO-0911; EC | S + O | RO-0911 (S): "elektronisch factureren (per 1 juli 2030) en rapportage (per 1 juli 2031)". | 8 Dec 2026 |
| NL-778 | timeline nl-2030 | 2030-07-01 [proposed] … announced 11 Sep 2026 … domestic reporting from 1 July 2031. It is not law. | CONFIRMED | EC; RO-0911 | O | As NL-497, NL-498, NL-494. | 8 Dec 2026 |

## 3. Thresholds and article numbers (legal rows and act)

| id | key | Current text | Verdict | URL | Type | Quote [gloss] | Seen |
|---|---|---|---|---|---|---|---|
| NL-811 | nl.main | Wet op de omzetbelasting 1968 … BWBR0002629 <…/2026-01-01/0> | CONFIRMED | WOB | S | Search result title: "wetten.nl - Regeling - Wet op de omzetbelasting 1968 - BWBR0002629" at https://wetten.overheid.nl/BWBR0002629/2026-01-01/0. Could not check whether a later consolidation exists. | 8 Dec 2026 |
| NL-812 | nl.content | art. 35a(1) | CONFIRMED | WOB 2026-01-01 | S (summary) | Extract lists under art. 35a the date of issue (a), "een opeenvolgend nummer, met een of meer reeksen, dat de factuur eenduidig identificeert" (b), the customer's VAT ID (d), quantity and nature of goods / extent and nature of services (f). | 8 Dec 2026 |
| NL-813 | nl.deadline | art. 34g (the 15th day of the month after the supply) | CONFIRMED | WOB 2017-03-10; BD-facturen | S | WOB: "De factuur wordt uitgereikt uiterlijk op de vijftiende dag van de maand volgende op die waarin de goederenlevering of de dienst is verricht." BD: "Stuur uw factuur uiterlijk op de 15e dag na de maand waarin u de goederen of diensten hebt geleverd." Text is from a 2017 version; current wording not seen. | 8 Dec 2026 |
| NL-814 | nl.simplified | art. 35a(2) | **CORRECTED** | WOB 2017-03-10 | S (summary) | Extract: the simplified invoice is permitted by art. 34d (invoices of €100 or less) and its content is in art. 35a(2). **Replacement:** "art. 34d (when allowed: €100 or less); art. 35a(2) (content)". Verifier to confirm the paragraph numbers. | 8 Dec 2026 |
| NL-815 | nl.retention | (Not yet checked) | **CORRECTED** (fill) | AWR; WOB 2026-01-01 | S | AWR art. 52 (S): the data carriers must be kept "gedurende zeven jaren" (the extract gives "zeven jaren" for art. 52(4)). WOB art. 34a (S): the entrepreneur keeps records on immovable property "gedurende negen jaren, volgende op het jaar waarin hij het goed is gaan gebruiken". **Replacement:** "art. 52(4) AWR (7 years); art. 34a Wet OB 1968 (immovable property: 9 years after the year of first use, which the Belastingdienst presents as 10 years)". | 8 Dec 2026 |
| NL-816 | nl.einvoice | (Not yet checked) | **CORRECTED** (fill) | WOB 2022-01-01 | S | "Elektronische facturering wordt toegepast behoudens aanvaarding door de afnemer." [Electronic invoicing is used subject to acceptance by the customer.] Extract places this in art. 35b(1); definition of e-invoice in art. 35d. **Replacement:** "art. 35b(1) (buyer acceptance); art. 35d (definition)". | 8 Dec 2026 |
| NL-817 | nl.reverse | (Not yet checked) | NOT FOUND | WOB 2026-01-01 | S (partial) | Extract shows art. 12(1) (tax due by the supplier) and that art. 12(3) concerns suppliers not established in the Netherlands, but cut off the text. The paragraph for domestic reverse charge (construction, art. 12(2) with Uitvoeringsbesluit art. 24b) was not seen. | 8 Dec 2026 |
| NL-818 | nl.rates | (Not yet checked) | **CORRECTED** (fill) | WOB 2026-01-01 | S (summary) | Extract: art. 9(1) general rate 21%; art. 9(2) 9% for goods and services in Table I (and 0% for Table II). **Replacement:** "art. 9 and Tables I and II". | 8 Dec 2026 |
| NL-819 | nl.oss | (Not yet checked) | **CORRECTED** (fill) | WOB 2026-01-01 | S (summary) | Extract: art. 28s defines the Union scheme ("Unieregeling"); art. 28se covers the tax due under it. **Replacement:** "arts. 28s ff. (Union scheme)". The import scheme article was not seen. | 8 Dec 2026 |
| NL-820 | nl.smallbiz | (Not yet checked) | **CORRECTED** (fill) | WOB; BD-KOR | S | Extracts refer to "de vrijstelling, bedoeld in artikel 25, eerste lid" (KOR) and BD: turnover "maximaal € 20.000". **Replacement:** "art. 25 (small businesses scheme, turnover up to €20,000)". | 8 Dec 2026 |
| NL-821 | nl.reporting | (Not yet checked) | **CORRECTED** (fill) | WOB 2026-01-01 | S (summary) | Extract: art. 37a sets the recapitulative statement ("opgaaf intracommunautaire prestaties"). **Replacement:** "art. 37a (EC Sales List); no domestic transaction reporting until the planned 2031 rules". | 8 Dec 2026 |
| NL-822 | nl.penalties | (Not yet checked) | **CORRECTED** (fill) | BBBB (BWBR0035935) | S | "… laat onverlet dat het niet voldoen aan de wettelijk factuureisen een verzuim van de presterende ondernemer vormt, ter zake waarvan een verzuimboete kan worden opgelegd." [Failing the invoice requirements is a default for which an administrative penalty can be imposed.] The extract ties this to art. 67ca(1)(e) AWR. **Replacement:** "art. 67ca(1)(e) AWR (administrative penalty for invoice defaults)". The maximum amount was not seen. | 8 Dec 2026 |
| NL-491 | simplified | A simplified invoice is allowed up to €100 including VAT. It needs only the issue date, the supplier’s identity, the nature of the goods or services, and the VAT amount. | CONFIRMED | BD-vereenvoudigd | S | "Het factuurbedrag is maximaal € 100 (inclusief btw), of de factuur wijzigt een oorspronkelijke factuur." [Maximum €100 including VAT, or the invoice amends an original invoice.] Content per extract: invoice date, supplier identity, nature of goods/services, VAT amount or data to compute it. Not allowed for intra-EU supplies, distance sales and reverse-charge supplies to another EU country. | 8 Dec 2026 |

## 4. Checklist items

| id | key | Current text | Verdict | URL | Type | Quote [gloss] | Seen |
|---|---|---|---|---|---|---|---|
| NL-532 | nl-1 | Plan for mandatory e-invoicing from 1 July 2030. It is a cabinet decision and not yet law. | CONFIRMED | EC; RO-0911 | O | As NL-497. | 8 Dec 2026 |
| NL-533 | nl-2 | Keep invoices for 7 years (10 years for invoices about immovable property). | CONFIRMED (source line to edit) | BD-bewaren | S | "U bewaart de facturen 7 jaar. Facturen over onroerende zaken bewaart u 10 jaar." [Keep invoices 7 years; invoices about immovable property 10 years.] Source field should cite AWR art. 52 and Wet OB art. 34a (see NL-815). | 8 Dec 2026 |

## 5. Details, national fields and rules

| id | key | Current text | Verdict | URL | Type | Quote [gloss] | Seen |
|---|---|---|---|---|---|---|---|
| NL-476 | b2b.details[0] | Today a paper or PDF invoice … is valid. Sending an e-invoice is voluntary and needs the buyer’s acceptance. | CONFIRMED (L→O) | EC; WOB | O + S | EC: "It is accepted on a voluntary basis; however, the consent of the buyer is required." WOB (S): see NL-816. | 8 Dec 2026 |
| NL-477 | b2b.details[1] | Consultation 18 Nov to 16 Dec 2026: e-invoicing from 1 July 2030 (also domestic, issued within 10 days …) and reporting from 1 July 2031. Bill before summer 2027. | CONFIRMED | IC; IC-MvT; EC | S (summary) + O | IC-MvT (summary): the draft art. 34g requires the invoice by the tenth day after the taxable event, counted in calendar days. EC (O) for 2030/2031 and "before summer 2027". | 8 Dec 2026 |
| NL-478 | b2b.details[2] | KOR businesses with turnover up to €20,000 … exempt … also after July 2030. | CONFIRMED (S→O) | EC; RO-0911 | O | EC: "Businesses participating in the Dutch Small Business Scheme (KOR) with annual turnover of up to EUR 20 000 will remain exempt from both eInvoicing and reporting obligations." RO-0911 (S): "De uitzondering voor deze groep blijft ook na juli 2030 gelden." | 8 Dec 2026 |
| NL-479 | b2b.details[3] | The mandate is expected to run over the Peppol network. If you e-invoice voluntarily now, use NLCIUS (SI-UBL 2.0) or Peppol BIS Billing 3.0. | **CORRECTED** | IC-MvT; VIDA-DOC; EC | S + O | IC-MvT (S): "De ondernemer is vrij om te kiezen op welke wijze zijn factuur aan de klant wordt uitgereikt". VIDA-DOC (S): "… het gebruik van een overheidsportaal beperkt moet worden uitgelegd en verwijst naar een facturatienetwerk zoals bijvoorbeeld Peppol". **Replacement:** "The draft bill does not prescribe a network: the supplier chooses how the invoice reaches the customer. Government analysis points to a network such as Peppol. If you e-invoice voluntarily now, use NLCIUS (SI-UBL 2.0) or Peppol BIS Billing 3.0." | 8 Dec 2026 |
| NL-480 | b2b.formats | NLCIUS / SI-UBL 2.0 (voluntary); Peppol BIS Billing 3.0 (voluntary) | CONFIRMED (L→O) | EC | O | "This customised specification [NLCIUS] … is also applicable to businesses"; "The preferred format is Peppol BIS 3.0". | 8 Dec 2026 |
| NL-481 | b2b.channel | Peppol network (voluntary) | NOT FOUND | — | — | No official statement found on a B2B channel today. EC speaks of Peppol only for B2G. Suggest "Any channel agreed with the buyer (voluntary)". | 8 Dec 2026 |
| NL-483 | b2c.details[0] | A business generally has no obligation to issue a VAT invoice to a private individual; a till receipt is enough. | CONFIRMED | BD-factuurstelsel | S | "Als u goederen of diensten verkoopt aan particulieren bent u meestal niet verplicht om een factuur uit te reiken." [Selling to private individuals you are usually not obliged to issue an invoice.] | 8 Dec 2026 |
| NL-484 | b2c.details[1] | An invoice to a private individual is required for distance sales not reported under OSS and for intra-EU supplies of new means of transport. | CONFIRMED | BD-factuurstelsel; BD-vervoermiddelen | S | "Bij afstandsverkopen … Maakt u gebruik van de Unieregeling? Dan hoeft u geen factuur te geven." BD-vervoermiddelen (summary): an invoice must be issued for a new means of transport supplied to a private individual or business in another EU country. | 8 Dec 2026 |
| NL-486 | b2g.details[0] | All Dutch contracting authorities … since 18 April 2019. Whether a supplier must send them depends on the contract or the authority’s purchasing terms. | CONFIRMED (flag date) | LOG-0418; FS reply; EC | S + O | FS (S): "er worden geen wettelijke verplichtingen opgelegd aan ondernemend Nederland" [no legal obligations are imposed on Dutch businesses]. EC (O): "Businesses supplying goods or services to public authorities are encouraged to issue structured eInvoices". Date conflict: see NL-493. | 8 Dec 2026 |
| NL-487 | b2g.details[1] | The invoice must follow NLCIUS, the Dutch application of EN 16931. A PDF is not an e-invoice. | **CORRECTED** | EC; JENV; LOG | O + S | EC: "structured eInvoices in accepted formats, such as Peppol BIS 3.0 (based on EN 16931 UBL 2.1) and SI-UBL 2.0 (the Dutch variant of EN 16931)". Logius (S): "Een e-factuur is een elektronische factuur in een bestandsformaat (.xml) dat automatisch kan worden verwerkt." **Replacement:** "The invoice must be a structured EN 16931 file, normally Peppol BIS Billing 3.0 or NLCIUS (SI-UBL 2.0). A PDF is not an e-invoice." | 8 Dec 2026 |
| NL-488 | b2g.details[2] | The public buyer is identified by its OIN. | CONFIRMED | NPA-guideline; JENV | S | NPA: "The legal registration identifier for governmental organizations in the Netherlands is their OIN, with scheme identifier 0190." JENV (summary): the OIN is on the purchase order and is needed to send. | 8 Dec 2026 |
| NL-489 | b2g.formats | NLCIUS / SI-UBL 2.0; Peppol BIS Billing 3.0 | CONFIRMED (L→O) | EC | O | As NL-487. EC also lists UBL-OHNL and SETU (HR-XML) for temporary staffing. | 8 Dec 2026 |
| NL-490 | b2g.channel | Peppol, or Digipoort / the government supplier portal | CONFIRMED (L→O) | EC | O | "eInvoices must be issued via Peppol, the Digipoort central gateway, or the manual entry portal (Logius), which is available for low-volume suppliers." | 8 Dec 2026 |
| NL-501 | national[0] | Supplier’s KvK number (BT-30; Handelsregisterwet 2007; NLCIUS): must appear on all outgoing invoices; in NLCIUS KvK (0106) or OIN (0190). | CONFIRMED (basis edit) | HRW; BD-factuureisen; FS PDF v1.0.2 | S | HRW art. 27(1) (summary): registered undertakings state their registration number on outgoing letters, orders, invoices and offers. BD: add "uw KvK-nummer als u ingeschreven bent". FS PDF: "Voor Nederlandse leveranciers (BT-40 = NL) moet in het Registratienummer leverancier ofwel het KvK nummer worden vermeld (BT-30 met Scheme ID = 106), ofwel het OIN nummer (BT-30 met scheme ID = 190)." **Basis edit:** "Handelsregisterwet 2007, art. 27(1); NLCIUS BR-NL-1". | 8 Dec 2026 |
| NL-502 | national[1] | Customer’s KvK number (BT-47; NLCIUS): required when both supplier and customer are Dutch. | NOT FOUND | — | — | Only vendor pages (lead) state this (BR-NL-10). Searched forumstandaardisatie.nl, peppolautoriteit.nl, logius.nl. | 8 Dec 2026 |
| NL-503 | national[2] | Public buyer’s OIN (BT-47; NLCIUS): identifies the government body (scheme 0190) and is used to route the invoice. | CONFIRMED | NPA-guideline; JENV | S | As NL-488. | 8 Dec 2026 |
| NL-504 | national[3] | Buyer reference or order number (BT-10 / BT-13): one of the two must be present. Government bodies usually prescribe which reference to quote. | NOT FOUND (rule) | JENV; RVO | S (second sentence only) | JENV/RVO (summary): the purchase-order number must be on the invoice. The "one of the two" rule is a Peppol rule; docs.peppol.eu is blocked. | 8 Dec 2026 |
| NL-505 | rules[0] | Who must be invoiced: … businesses and legal entities that are not businesses. Private individuals generally no invoice. | CONFIRMED | BD-factuurstelsel | S | "U moet altijd een factuur geven bij de levering van diensten aan een ondernemer of een rechtspersoon die geen ondernemer is." | 8 Dec 2026 |
| NL-506 | rules[1] | Deadline: 15th day of the month after the month of supply. [Art. 34g] | CONFIRMED | WOB; BD | S | As NL-813. | 8 Dec 2026 |
| NL-507 | rules[2] | Reverse charge: no VAT, “btw verlegd”, customer’s VAT ID. | CONFIRMED | BD-verlegging | S | "vermeldt u op de factuur: 'btw verlegd' en het btw-identificatienummer van die afnemer". | 8 Dec 2026 |
| NL-508 | rules[3] | Rates: 21%; 9% for food, non-alcoholic drinks, medicines, books and some services; 0% exports and intra-Community supplies. | CONFIRMED | BD-tarieven | S (summary) | "het algemene btw-tarief van 21% geldt voor alle producten en diensten die niet zijn vrijgesteld"; 9% for food and drink "behalve alcoholhoudende dranken", medicines, books; 0% for export and intra-Community supplies. | 8 Dec 2026 |
| NL-509 | rules[4] | KOR: need not issue invoices. If it does, no VAT and states that the small business scheme applies. | CONFIRMED (wording note) | BD-KOR | S (summary) | Extract: KOR users need not send invoices for VAT; one BD page says to state that an exemption applies, another that the KOR is used. | 8 Dec 2026 |
| NL-510 | rules[5] | Retention: 7 years, 10 for immovable property. [Art. 52 AWR] | **CORRECTED** (law only) | AWR; WOB; BD | S | See NL-815. **Replacement law field:** "Art. 52(4) AWR; art. 34a Wet OB 1968". | 8 Dec 2026 |
| NL-511 | rules[6] | E-invoice or PDF: under current law any electronic format counts if the buyer accepts it. From 2030 only a structured EN 16931 file will count. | **CORRECTED** | WOB; IC-MvT | S | Current law as NL-816. IC-MvT (summary): under the proposed definition a PDF by e-mail is not an e-invoice. **Replacement:** "… Under the draft bill, from 1 July 2030 only a structured EN 16931 file would count as an e-invoice." | 8 Dec 2026 |

## 6. Sector notes and airline

| id | key | Current text | Verdict | URL | Type | Quote [gloss] | Seen |
|---|---|---|---|---|---|---|---|
| NL-512 | airlines.all[0] | Domestic passenger air transport is taxed at 21%. | CONFIRMED | wetten BWBR0013658 | S | "het vervoer van personen in het kader van het binnenlandse vliegverkeer overgebracht naar het algemene BTW-tarief" [domestic air passenger transport moved to the general rate]. Also air.NL O (GV4-6). | 8 Dec 2026 |
| NL-513 | airlines.all[1] | 0% when departure or destination is outside the Netherlands. | CONFIRMED | BD-internationaal personenvervoer | S | "… het 0%-tarief toepassen bij vervoer van personen met schepen en luchtvaartuigen als de plaats van bestemming of de plaats van vertrek buiten Nederland ligt." | 8 Dec 2026 |
| NL-522 | airline | {domesticRate 21, … international 0% …} | CONFIRMED | as NL-512, NL-513 | S | — | 8 Dec 2026 |
| NL-514 | retail.b2c[0] | Shops normally issue a till receipt … up to €100 a simplified invoice is enough. | CONFIRMED | BD-detailhandelaar | S | "Bent u een detailhandelaar? Dan hoeft u alleen een factuur uit te reiken als: uw klant (een ondernemer) hierom vraagt …" | 8 Dec 2026 |
| NL-515 | retail.b2b[0] | Business customer entitled to a full invoice. Up to €100 incl. VAT a simplified invoice or receipt is sufficient. | CONFIRMED | BD-detailhandelaar; BD-bijzondere facturen | S (summary) | €100 or less including VAT a simplified invoice suffices if the buyer can show it was the customer. | 8 Dec 2026 |
| NL-516 | wholesale.b2b[0] | Wholesalers must invoice every supply to a business, including cash-and-carry sales. | NOT FOUND | BD-detailhandelaar (groothandel extract) | — | The BD groothandel extract concerns wholesalers in food, tobacco and dental supplies with 80% business customers; "cash-and-carry" was not found. The general duty to invoice businesses (NL-505) does hold. | 8 Dec 2026 |
| NL-517 | construction.b2b[0] | Subcontracting in construction falls under the reverse charge … “btw verlegd” with contractor’s VAT ID. | CONFIRMED | BD-onderaanneming | S | "… vermeldt u op de factuur: 'btw verlegd' en het btw-identificatienummer van die afnemer"; scope limited to "de sectoren bouw, metaalconstructiebouw … en scheepsbouw" (KG:210:2025:11). | 8 Dec 2026 |
| NL-518 | construction.b2c[0] | Painting, plastering and insulating homes older than two years is taxed at 9% on the labour. | **CORRECTED** (flag) | BD-woningen ouder dan 2 jaar | S (summary) | Summary: 9% covers painting, plastering and wallpapering including preparation and materials; for insulation only the labour. **Replacement:** "Painting, plastering and wallpapering homes older than two years, and the labour for insulating them, are taxed at 9%." Verifier to confirm the materials point verbatim. | 8 Dec 2026 |
| NL-519 | hospitality.all[0] | Food and non-alcoholic drinks 9%; lodging 21% since 1 January 2026. | CONFIRMED | BD-logies news | S | Title: "Vanaf 1 januari 2026: btw-tarief logies omhoog naar 21%". | 8 Dec 2026 |
| NL-520 | ecommerce.b2c[0] | Online sales to Dutch consumers need no VAT invoice … | CONFIRMED | BD-factuurstelsel | S | As NL-483. | 8 Dec 2026 |
| NL-521 | services.b2b[0] | Describe the service and the period … | CONFIRMED (partial) | WOB art. 35a(1)(f),(g) | S (summary) | Invoice must show "omvang en aard van de diensten" and the date of supply where it differs from the issue date. The "period" phrasing is guidance, not law. | 8 Dec 2026 |

## 7. Sources, OSS portal

| id | key | Current text | Verdict | URL | Type | Note | Seen |
|---|---|---|---|---|---|---|---|
| NL-523 | sources[0] | Rijksoverheid 11 Sep 2026 | CONFIRMED (link) | RO-0911 | S | Title and address seen in search results; host 403. | 8 Dec 2026 |
| NL-524 | sources[1] | Internetconsultatie | CONFIRMED (link) | IC | S | As above. | 8 Dec 2026 |
| NL-525 | sources[2] | Logius e-factureren hoe werkt het | CONFIRMED (link) | logius.nl/…/hoe-werkt-het | S | Seen in results. | 8 Dec 2026 |
| NL-526 | sources[3] | Logius Peppol wie doet wat | NOT FOUND | — | — | This address did not appear in any result; logius.nl is blocked. Suggest the NPa page https://www.peppolautoriteit.nl/technische-specificaties (seen, S). | 8 Dec 2026 |
| NL-527 | sources[4] | EC eInvoicing in The Netherlands | CONFIRMED (S→O) | EC | O | Opened. | 8 Dec 2026 |
| NL-528 | sources[5] | Taxlive | Not official (lead) | — | — | Keep under "Other sources". | 8 Dec 2026 |
| NL-529 | sources[6] | Grant Thornton | Not official (lead) | — | — | Keep under "Other sources". | 8 Dec 2026 |
| NL-530 | sources[7] | Forum Standaardisatie NLCIUS usage instruction v1.0.2 | CONFIRMED (official) | FS PDF | S | Result title: "Standaardisatieplatform e-factureren Date: 2018-04 Secretariaat: NEN". Official (Forum Standaardisatie), but dated 2018; can move to official sources. | 8 Dec 2026 |
| NL-531 | sources[8] | Business.gov.nl correspondence | NOT FOUND (host 403) | — | — | Dutch equivalent seen (S): https://ondernemersplein.overheid.nl/wetten-en-regels/regels-voor-bedrijfscorrespondentie/ | 8 Dec 2026 |
| NL-1195 | PORTALS.NL | OSS portal address | CONFIRMED | https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/btw-melden-eenloketsysteem | S | Result title: "Btw melden via het eenloketsysteem (One Stop Shop, OSS)". | 8 Dec 2026 |

---

## Pro version facts (Netherlands)

Same table format. All dates seen: 8 December 2026. Hosts for the primary pages are blocked, so most rows are S.

### P1. Official e-invoice formats, specifications and validators

| # | Claim | URL | O/S | Quote [gloss] | Date seen |
|---|---|---|---|---|---|
| P1.1 | Government bodies accept Peppol BIS 3.0 (preferred) and SI-UBL 2.0 (the Dutch NLCIUS), plus UBL-OHNL and SETU for staffing. | EC | O | "The preferred format is Peppol BIS 3.0 … SI-UBL 2.0 represents the Dutch implementation of NLCIUS, a version of EN 16931 specific to the Netherlands, with older versions set to be phased out." | 8 Dec 2026 |
| P1.2 | NLCIUS is on the government "pas toe of leg uit" list at version 1.0.3, managed by NEN. | https://www.forumstandaardisatie.nl/open-standaarden/nlcius | S (summary) | Page shows "Versie · 1.03"; placed on the list on 25-05-2018. Page is old; a newer version may exist. | 8 Dec 2026 |
| P1.3 | NLCIUS is maintained by the Standaardisatieplatform e-factureren (STPE). Its specification is published on Semantic Treehouse. | https://stpe.semantic-treehouse.nl/ | S (summary; host blocked) | STPE manages NLCIUS and supports implementers. Exact current spec version not seen. | 8 Dec 2026 |
| P1.4 | The Peppolautoriteit publishes the SI-UBL 2 (NLCIUS) and Peppol BIS 3 validation artefacts twice a year. The May 2026 release is mandatory from 17 Aug 2026, with EN 16931 rules version 1.3.16. | https://www.peppolautoriteit.nl/actueel/nieuws/2026/05/22/mei-release-van-si-ubl-2-en-peppol-bis-3-gepubliceerd | S | "The underlying validation rules for European Norm EN-16931 have been updated to version 1.3.16." (summary: verplicht vanaf 17 augustus 2026) | 8 Dec 2026 |
| P1.5 | A November 2026 release of the SI-UBL 2 and Peppol BIS 3 artefacts was announced on 30 Nov 2026. Its mandatory date was not seen. | https://www.peppolautoriteit.nl/ | S | Homepage item "November-release van SI-UBL 2 en Peppol BIS 3 gepubliceerd" dated 30-11-2026. | 8 Dec 2026 |
| P1.6 | Peppol BIS Billing 3.0: current listed version 3.0.21 (published 20 May 2026, mandatory 17 Aug 2026). A hotfix (mandatory 14 Dec 2026) and a next version (mandatory 22 Feb 2027) are announced. | https://docs.peppol.eu/poacc/billing/3.0/release-notes/ ; https://peppol.org/documentation/technical-documentation/post-award-documentation/ | S | "Date of publication: 2026-05-20 Mandatory to use from: 2026-08-17". Hotfix and next version from the OpenPeppol post-award page (summary). OpenPeppol is the international body, not a Dutch authority. | 8 Dec 2026 |
| P1.7 | Official validators: the NPa Peppol Test Tool validates SI-UBL and Peppol BIS documents; Logius runs the "Validatievoorziening" for Digipoort content. | https://test.peppolautoriteit.nl/documentation/nl/components/validate/ ; Logius Digipoort handleiding (nlvalidatie.nl) | S (summary) | Test Tool: Peppol users "kunnen hiermee SI-UBL- en Peppol BIS-documenten valideren"; option "Valideer als een ander formaat". Logius: offline "Validatievoorziening" at nlvalidatie.nl checks the content message only. | 8 Dec 2026 |
| P1.8 | NLCIUS rule BR-NL-1: a Dutch supplier gives its KvK number (scheme 106/0106) or OIN (190/0190) in BT-30. | FS PDF v1.0.2 | S | See NL-501. | 8 Dec 2026 |
| P1.9 | SI-UBL 1.2 has been phased out. | https://www.peppolautoriteit.nl/site/binaries/site-content/collections/documents/2023/07/03/definitieve-uitfasering-si-ubl-1.2-factuurstandaard/… | S (title only) | Title: "Nota Definitieve uitfasering SI-UBL 1.2 factuurstandaard". The end date was not seen in an official extract. | 8 Dec 2026 |

### P2. B2G: how a supplier sends an invoice to a Dutch government body

| # | Claim | URL | O/S | Quote [gloss] | Date seen |
|---|---|---|---|---|---|
| P2.1 | Three routes: Peppol (most common), Digipoort (direct link, high volume), and the free Leveranciersportaal web portal for low volume. | EC | O | "The most common method is through the Peppol network … These invoices are then sent through Digipoort … For businesses with fewer invoices, the Central Government eInvoicing portal is an option. This online portal is simple to use for those who prefer to enter invoices by hand and want to avoid extra costs. … For those sending many invoices, Digipoort can provide a direct link … more than 50 invoices per week". | 8 Dec 2026 |
| P2.2 | The Leveranciersportaal is for suppliers whose software cannot send e-invoices or who invoice the Rijk only occasionally. | OP-EF | S (summary) | Ondernemersplein advises the portal if your accounting package cannot send e-invoices or you invoice central government only occasionally. | 8 Dec 2026 |
| P2.3 | Digipoort connection is free of charge, but a PKIoverheid certificate and system changes cost money. | https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/e-factuur-via-logius | S (summary) | Connection to and use of Digipoort is free; own system changes and a PKIoverheid certificate are not. | 8 Dec 2026 |
| P2.4 | **Can a business upload its own XML in the Leveranciersportaal?** Not established. EC calls it a portal to "enter invoices by hand". No official extract says it accepts an uploaded UBL/XML file. The Digipoort portal manual describes uploading a UBL file as the "Hoofdbestand", but that is the Digipoort channel, not the Leveranciersportaal. | EC; https://www.logius.nl/domeinen/gegevensuitwisseling/digipoort/documentatie/handleiding-digipoort-portaal | O (EC) / S | EC quote in P2.1. Digipoort manual (summary): upload a UBL file as "Hoofdbestand" under "Aanleveren". **Open item.** | 8 Dec 2026 |
| P2.5 | Through Peppol or Digipoort the accepted files are Peppol BIS 3.0 or SI-UBL 2.0 (NLCIUS) XML. A PDF by e-mail is not an e-invoice and is returned. | EC; JENV | O + S | EC as P1.1. JENV (summary): a PDF sent by e-mail is not an e-invoice and is returned. | 8 Dec 2026 |
| P2.6 | The supplier needs the buyer's OIN (on the purchase order) and the purchase-order number. | JENV; RVO | S (summary) | — | 8 Dec 2026 |

### P3. B2B: government portal today; 2030 channel and format decision

| # | Claim | URL | O/S | Quote [gloss] | Date seen |
|---|---|---|---|---|---|
| P3.1 | There is no government portal for B2B invoices today. B2B e-invoicing is voluntary and needs the buyer's consent. | EC | O | "There is no business-to-business (B2B) mandate. … It is accepted on a voluntary basis; however, the consent of the buyer is required." No B2B portal is named on any official page seen. | 8 Dec 2026 |
| P3.2 | No real-time reporting system exists today. | EC | O | "Currently, there is no real-time reporting system in the Netherlands." | 8 Dec 2026 |
| P3.3 | **Channel for 2030: not decided in law.** The draft MvT leaves the delivery route to the supplier (itself, a third party, or a government portal if a member state offers one). | IC-MvT | S | "De ondernemer is vrij om te kiezen op welke wijze zijn factuur aan de klant wordt uitgereikt" [The entrepreneur is free to choose how the invoice is delivered]; "De verantwoordelijkheid voor het op tijd en juist uitreiken van de factuur ligt bij de ondernemer die de prestatie verricht." | 8 Dec 2026 |
| P3.4 | Government analysis points to a network such as Peppol and rules out a clearance model. | VIDA-DOC; IC-MvT | S | "… verwijst naar een facturatienetwerk zoals bijvoorbeeld Peppol"; "Lidstaten hebben aldus per 1 juli 2030 niet (meer) de mogelijkheid om een zogenaamd “clearance model” in te voeren en/of te behouden." | 8 Dec 2026 |
| P3.5 | **Format for 2030:** EN 16931 is the reference. No Dutch CIUS or syntax choice for B2B is published yet. | IC-MvT; VIDA-DOC | S (summary) | MvT ties the e-invoice to EN 16931 (latest version finalised by CEN in 2026). VIDA-DOC recommends one network and format with EN 16931 in UBL or CII. No decision text was found. | 8 Dec 2026 |
| P3.6 | Under the draft, buyer consent is no longer needed and a PDF by e-mail is not an e-invoice. The issue deadline becomes 10 calendar days. | IC-MvT | S (summary) | See NL-477, NL-511. | 8 Dec 2026 |

### P4. Dutch invoice content rules, retention and KvK

| # | Claim | URL | O/S | Quote [gloss] | Date seen |
|---|---|---|---|---|---|
| P4.1 | Art. 35a(1) Wet OB 1968 lists the invoice contents, including date of issue, a sequential number in one or more series, customer VAT ID where relevant, quantity and nature of goods or extent and nature of services, and the date of supply where it differs. | WOB 2026-01-01 | S (summary) | "een opeenvolgend nummer, met een of meer reeksen, dat de factuur eenduidig identificeert" | 8 Dec 2026 |
| P4.2 | Beyond art. 226 VAT Directive, Dutch practice also requires the KvK number on invoices (Handelsregisterwet), and the Belastingdienst lists it among invoice requirements. | HRW art. 27(1); BD-factuureisen | S | BD: "uw KvK-nummer als u ingeschreven bent bij de KVK". HRW (summary): registered undertakings state their registration number on letters, orders, invoices, offers and other announcements, except advertisements. | 8 Dec 2026 |
| P4.3 | Electronic invoicing requires buyer acceptance today (art. 35b(1)). Authenticity, integrity and legibility must be guaranteed. | WOB 2022-01-01 | S | "Elektronische facturering wordt toegepast behoudens aanvaarding door de afnemer." | 8 Dec 2026 |
| P4.4 | Simplified invoice up to €100 including VAT. | BD-vereenvoudigd | S | "Het factuurbedrag is maximaal € 100 (inclusief btw)" | 8 Dec 2026 |
| P4.5 | Reverse charge: "btw verlegd" plus customer VAT ID. | BD-verlegging | S | "vermeldt u op de factuur: 'btw verlegd' en het btw-identificatienummer van die afnemer" | 8 Dec 2026 |
| P4.6 | Retention 7 years (AWR art. 52(4)). | AWR; BD-bewaren | S | "U bewaart de facturen 7 jaar." AWR art. 52 (summary): "zeven jaren". | 8 Dec 2026 |
| P4.7 | Retention 10 years for immovable property (Belastingdienst); legal basis art. 34a Wet OB 1968 ("negen jaren, volgende op het jaar waarin hij het goed is gaan gebruiken"). | BD-bewaren; WOB | S | "Facturen over onroerende zaken bewaart u 10 jaar." | 8 Dec 2026 |
| P4.8 | A missing invoice item can draw an administrative penalty (art. 67ca(1)(e) AWR). | BBBB (BWBR0035935) | S | See NL-822. | 8 Dec 2026 |

**Pro section counts:** 29 rows: 8 rows with an O source (EC), 21 S only; 2 open points (P2.4 XML upload in the Leveranciersportaal; P1.5 mandatory date of the November 2026 release).

---

## Blocked hosts

- **Proxy 403 (CONNECT refused):** www.belastingdienst.nl, www.rijksoverheid.nl, www.internetconsultatie.nl, www.logius.nl, www.forumstandaardisatie.nl, www.peppolautoriteit.nl, stpe.semantic-treehouse.nl, www.tweedekamer.nl, www.officielebekendmakingen.nl, zoek.officielebekendmakingen.nl, open.overheid.nl, repository.overheid.nl, ondernemersplein.overheid.nl, business.gov.nl, www.kvk.nl, www.rvo.nl, docs.peppol.eu, peppol.org, www.peppol.nl, www.digitaleoverheid.nl, www.nen.nl, github.com, single-market-economy.ec.europa.eu.
- **Connection closed without reply:** wetten.overheid.nl (HTTP/2 PROTOCOL_ERROR; "Empty reply from server" over HTTP/1.1).
- **Challenge (202):** eur-lex.europa.eu.

## Items still open

- **NOT FOUND (7):** NL-481 (B2B channel), NL-502 (customer KvK in NLCIUS), NL-504 (BT-10/BT-13 rule), NL-516 (wholesale cash-and-carry), NL-526 (Logius Peppol page), NL-531 (business.gov.nl), NL-817 (reverse-charge article). Vendor sources NL-528 and NL-529 stay "not official".
- **Needs a verifier with access to wetten.overheid.nl:** every article number (NL-812 to NL-822, NL-506, NL-510); in particular art. 34a vs AWR art. 52 for the 10-year period, and the paragraph numbers in NL-814 and NL-816.
- **Date conflict:** NL-486/NL-493 (18 April 2019 per Logius and the Aanbestedingsbesluit vs 1 November 2019 per the Commission page).
- **Summary-only extracts** (not verbatim) on NL-495, NL-499, NL-508, NL-509, NL-515, NL-518, NL-521 and several Pro rows need a verbatim extract (S-q) or a second official source (S-p) before they clear.
- **Pro:** whether the Leveranciersportaal accepts an uploaded XML file (P2.4), and the mandatory date of the November 2026 artefact release (P1.5).
