# NL Netherlands: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for NL. I shared no notes with the researcher.
Input:
- `docs/country-verify/nl-research.md`: 72 ledger items, plus the "Pro version facts (Netherlands)" section with 29 rows.
- The 82 NL items in `docs/verification-ledger.json`. 72 of them are S or L and in scope. The 10 O items were not re-checked: NL-474, NL-482 and NL-1367 to NL-1374.
- The current text in `src/nl.js`, `src/legal.js` (`nl`), `src/checklists.js` (nl-1, nl-2), `src/timeline.js` (`nl-2030`), `src/oss.js` (PORTALS.NL) and `src/verified.js`.

All checks were made on **8 December 2026**.

**Method.**
- I opened every source below myself with curl's default user-agent and did not reuse the researcher's quotes.
- PDFs were converted with `pdftotext`.
- Type **O** = a page I opened myself.
- The owner has now allowed the Dutch hosts. All of them answered except wetten.overheid.nl, which still closes every connection (HTTP/2 `PROTOCOL_ERROR`; over plain HTTP it only redirects back to HTTPS).
- So I did not open any consolidated text on wetten.overheid.nl. I took the article wording from the **Staatsblad acts that inserted it**, on zoek.officielebekendmakingen.nl. I found those acts through the repository.overheid.nl SRU search.
- Where a later amendment may exist, the record says "text as enacted". The 2026 draft bill (O) is used to confirm that the wording is still current where it amends that wording.
- No bot check was worked around. No personal data was sent. I did not edit any code, data or tests, and I ran no state-changing git.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| STB12 | https://zoek.officielebekendmakingen.nl/stb-2012-115.html | 200. Wet van 15 maart 2012 (invoicing rules, Directive 2010/45). It inserts arts. 34b–35 and replaces arts. 35a, 35b and 35d Wet OB 1968. It also replaces art. 67ca(1)(e) AWR. In force 1 Jan 2013. |
| STB98 | https://zoek.officielebekendmakingen.nl/stb-1998-184.html | 200. Wet van 26 maart 1998 (shorter retention periods). It amends art. 52(4) AWR and inserts art. 34a Wet OB 1968. |
| KST98 | https://zoek.officielebekendmakingen.nl/kst-25753-5.html | 200. Nota van wijziging 25 753 nr. 5 (the reasoning for art. 34a). |
| STB07 | https://zoek.officielebekendmakingen.nl/stb-2007-153.html | 200. Handelsregisterwet 2007 as enacted (art. 27). |
| STB18 | https://zoek.officielebekendmakingen.nl/stb-2018-321.html | 200. Amendment to the Aanbestedingsbesluit (new art. 6). Art. III sets entry into force. |
| SRU | https://repository.overheid.nl/sru (queries "behoudens aanvaarding door de afnemer", "gedurende negen jaren", …) | 200 (one query returned 504). Used only to find the acts above. |
| IC | https://www.internetconsultatie.nl/efactuur/b1 | 200. Consultation page: start "18-11-2026", end "16-12-2026", status "Actief". |
| IC-WV | https://www.internetconsultatie.nl/efactuur/document/16432 | 200 (PDF). Draft bill ("Consultatie versie"). |
| IC-MvT | https://www.internetconsultatie.nl/efactuur/document/16433 | 200 (PDF). Draft explanatory memorandum. |
| RO-0911 | https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven | 200. "Nieuwsbericht 11-09-2026". |
| EY | https://www.tweedekamer.nl/downloads/document?id=2026D10878 | 200 (PDF). "ViDA e-facturatie en digitale rapportage", commissioned by the Ministry of Finance and written by **EY Belastingadviseurs BV**, dated 23 January 2026. It is a consultant's report, not a government decision. |
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108895/eInvoicing+in+The+Netherlands | 200. "last updated by Karen GRAY on Oct 19, 2026". The page carries the label "UNVERIFIED". |
| BD-FM | https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw/administratie_bijhouden/facturen_maken/facturen_maken | 200 |
| BD-FE | …/administratie_bijhouden/facturen_maken/factuureisen/factuureisen | 200 |
| BD-WIE | …/administratie_bijhouden/facturen_maken/wie_zijn_verplicht_te_factureren | 200 |
| BD-BEW | …/administratie_bijhouden/facturen_maken/uw_facturen_bewaren | 200 |
| BD-ADM | …/administratie_bijhouden/administratie_bewaren/administratie_bewaren | 200 |
| BD-VF, BD-DH, BD-GH, BD-KORF, BD-VERL, BD-VV | …/factuureisen/aangepaste_regels_facturen/ + `vereenvoudigde_factuur`, `u_bent_detailhandelaar`, `u_hebt_een_groothandel`, `u_maakt_gebruik_van_de_kleineondernemersregeling`, `u_maakt_gebruik_van_de_verleggingsregeling`, `u-levert-nieuwe-of-bijna-nieuwe-vervoermiddelen/u_levert_nieuwe_of_bijna_nieuwe_vervoermiddelen` | 200 |
| BD-TAR, BD-G9, BD-D9, BD-D0, BD-G0, BD-VOED, BD-PV, BD-IPV, BD-WON, BD-ISO, BD-SCH, BD-KAMP | …/zakelijk/btw/tarieven_en_vrijstellingen (+ goederen_9_btw/goederen_met_9_btw, diensten_9_btw/diensten_met_9_btw, diensten_met_0_btw/…, goederen_0_btw/…, goederen_9_btw/voedingsmiddelen/voedingsmiddelen, diensten_9_btw/personenvervoer, diensten_met_0_btw/internationaal_personenvervoer, diensten_9_btw/werkzaamheden_aan_woningen (+ /isoleren_van_woningen, /schilderen), diensten_9_btw/kampeergelegenheid_bieden) | 200 |
| BD-WBV | …/zakelijk/btw/btw_berekenen_aan_uw_klanten/waarover_btw_berekenen/verleggingsregeling/wanneer_btw_verleggen | 200. Links the Wet OB 1968 to `wetten.overheid.nl/BWBR0002629/`. |
| BD-KOR | …/zakelijk/btw/hoe_werkt_de_btw/kleineondernemersregeling/kleineondernemersregeling | 200 |
| BD-OSS | https://www.belastingdienst.nl/wps/wcm/connect/nl/btw/content/btw-melden-eenloketsysteem | 200. Title "Btw melden via het eenloketsysteem (One Stop Shop, OSS)". |
| LOG-HW | https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/hoe-werkt-het | 200 |
| LOG-PEP | https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/peppol/wie-doet-wat-voor | 200 |
| LOG-0418 | https://www.logius.nl/actueel/e-facturatie-europees-formaat-verplicht-vanaf-18-april | 200 |
| LOG-VIA | https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/e-factuur-via-logius | 200 |
| LOG-2017 | https://www.logius.nl/onze-organisatie/logius-rapporteert/jaarverslag-2017/eprocurement-jaarverslag-2017 | 200 |
| LOG-DPP | https://www.logius.nl/domeinen/gegevensuitwisseling/digipoort/documentatie/handleiding-digipoort-portaal | 200 |
| OP-EF | https://ondernemersplein.overheid.nl/wetten-en-regels/een-e-factuur-versturen-naar-de-overheid/ | 200 |
| OP-FAC | https://ondernemersplein.overheid.nl/wetten-en-regels/facturen-maken-en-versturen/ | 200 |
| OP-BC | https://ondernemersplein.overheid.nl/wetten-en-regels/regels-voor-bedrijfscorrespondentie/ | 200 |
| JENV | https://www.rijksoverheid.nl/ministeries/ministerie-van-justitie-en-veiligheid/contact/e-factureren-bij-het-ministerie-van-justitie-en-veiligheid | 200 |
| NPA | https://www.peppolautoriteit.nl/ | 200 |
| NPA-TS | https://www.peppolautoriteit.nl/technische-specificaties | 200 |
| NPA-05 | https://www.peppolautoriteit.nl/actueel/nieuws/2026/05/22/mei-release-van-si-ubl-2-en-peppol-bis-3-gepubliceerd | 200 |
| NPA-11 | https://www.peppolautoriteit.nl/actueel/nieuws/2026/11/30/november-release-van-si-ubl-2-en-peppol-bis-3-gepubliceerd | 200 |
| NPA-UF | https://www.peppolautoriteit.nl/documenten/publicaties/2023/07/03/definitieve-uitfasering-si-ubl-1.2-factuurstandaard (and its PDF) | 200 |
| NPA-TT | https://test.peppolautoriteit.nl/documentation/nl/components/validate/ | 200 |
| FS | https://www.forumstandaardisatie.nl/open-standaarden/nlcius | 200 |
| FS-PDF | https://www.forumstandaardisatie.nl/sites/default/files/Downloads/Bijlagen%20OS/NLCIUS/E-Factureren-Gebruiksinstructie-voor-de-basisfactuur-v1.0.2.pdf | 200 (PDF). "Standaardisatieplatform e-factureren, Date: 2018-04, Secretariaat: NEN". |
| PEP-RN | https://docs.peppol.eu/poacc/billing/3.0/release-notes/ | 200 (OpenPeppol, the owner of the specification) |
| PEP-Q4 | https://docs.peppol.eu/poacc/billing/3.0/2026-Q4/release-notes/ | 200 |
| PEP-R | https://docs.peppol.eu/poacc/billing/3.0/rules/ubl-peppol/ | 200 |

## Focus checks (answers first)

1. **The article numbers, with verbatim quotes (all O, "text as enacted").**
   - **Art. 34a Wet OB 1968.**
     - STB98 art. V: "De ondernemer is verplicht boeken, bescheiden en andere gegevensdragers of de inhoud daarvan – zulks ter keuze van de inspecteur – betreffende onroerende zaken en rechten waaraan deze zijn onderworpen gedurende negen jaren, volgende op het jaar waarin hij het goed is gaan bezigen, te bewaren." [The entrepreneur must keep the records on immovable property and rights in it for nine years following the year in which he started to use the asset.]
     - KST98 explains that the nine years follow the revision period for deducted VAT.
     - The researcher's extract reads "gebruiken" where the act reads "bezigen". This is probably a later drafting change. The consolidated text could not be opened.
     - The Belastingdienst counts this as **10 years**. BD-ADM: "Gegevens over onroerende zaken en rechten op onroerende zaken moet u 10 jaar bewaren." [Data on immovable property must be kept 10 years.]
   - **Art. 52(4) AWR.** STB98 art. III: "In de Algemene wet inzake rijksbelastingen komen in artikel 52, vierde lid, de woorden «tien jaren» te luiden: zeven jaren." [In art. 52(4) AWR, "ten years" becomes "seven years".] STB12 art. 34b begins "Onverminderd het bepaalde in artikel 52 van de Algemene wet inzake rijksbelastingen …" [Without prejudice to art. 52 AWR …].
   - **Art. 34d.** STB12: "1. In de volgende gevallen kan worden volstaan met een vereenvoudigde factuur: a. wanneer het bedrag van de factuur niet hoger is dan € 100; b. wanneer de uitgereikte factuur een document of bericht is dat overeenkomstig artikel 34f als factuur geldt." [A simplified invoice is enough (a) where the invoice amount is not above €100, or (b) where it is a document amending an earlier invoice.]
   - **Art. 35a.**
     - STB12, art. 35a(1) begins: "Op de factuur zijn de volgende vermeldingen verplicht: a. de datum van uitreiking van de factuur; b. een opeenvolgend nummer, met één of meer reeksen, waardoor de factuur eenduidig wordt geïdentificeerd; …"
     - Art. 35a(1) continues to "f. de hoeveelheid en de aard van de geleverde goederen of de omvang en de aard van de verrichte diensten" and "m. wanneer de afnemer tot voldoening van de belasting is gehouden, de vermelding «btw verlegd»".
     - Art. 35a(2): "Op een vereenvoudigde factuur zijn de volgende vermeldingen verplicht: a. de datum van uitreiking …; b. de identiteit van de ondernemer …; c. de aard van de geleverde goederen of de verrichte diensten; d. het te betalen bedrag van de belasting of de gegevens aan de hand waarvan dat bedrag kan worden berekend".
     - IC-WV amends "artikel 35a, eerste lid" (new points r–t). This confirms that the numbering is current.
   - **Art. 35b.**
     - STB12: "1. Elektronische facturering wordt toegepast behoudens aanvaarding door de afnemer. 2. De authenticiteit van de herkomst, de integriteit van de inhoud, en de leesbaarheid van de factuur … worden … tot het einde van de bewaartermijn gewaarborgd." [E-invoicing requires the buyer's acceptance; authenticity, integrity and legibility must be guaranteed until the end of the retention period.]
     - Art. 35d: "«elektronische factuur», een factuur die de bij of krachtens deze wet voorgeschreven gegevens bevat, welke in elektronisch formaat is verstrekt en ontvangen."
     - IC-WV E: "Het eerste lid vervalt" [the first paragraph is repealed]. IC-MvT: "het vervallen van artikel 35b, eerste lid, Wet OB 1968". Both confirm that art. 35b(1) is the current acceptance rule.
   - **Art. 34g.** STB12: "De factuur wordt uitgereikt uiterlijk op de vijftiende dag van de maand volgende op die waarin de goederenlevering of de dienst is verricht." [The invoice is issued no later than the 15th day of the month after the supply.] IC-WV B: "In artikel 34g wordt "vijftiende" vervangen door "tiende"". This confirms that the current text still says the 15th.
   - **Art. 67ca(1)(e) AWR.** STB12 art. II: "In de Algemene wet inzake rijksbelastingen wordt artikel 67ca, eerste lid, onderdeel e, vervangen door: e. de artikelen 34c, eerste lid, 34e, 34g en 35a, eerste en tweede lid, van de Wet op de omzetbelasting 1968, of." [Art. 67ca(1)(e) AWR is replaced: it now refers to arts. 34c(1), 34e, 34g and 35a(1)–(2) Wet OB 1968.] The penalty amount was not checked.
   - **Art. 27 Handelsregisterwet 2007.** STB07: "1. De volgende in het handelsregister ingeschreven ondernemingen of rechtspersonen zorgen ervoor dat op alle van die onderneming of die rechtspersoon uitgaande brieven, orders, facturen, offertes en andere aankondigingen, met uitzondering van reclames, is vermeld onder welk nummer deze in het handelsregister is ingeschreven". [Registered undertakings and legal persons must state their trade-register number on all outgoing letters, orders, invoices, offers and other announcements, except advertisements.] Art. 27(3) allows exemptions by ministerial regulation.
   - **Not confirmed:** whether any of these articles was reworded after enactment, because the consolidated text on wetten.overheid.nl could not be opened. The 2026 draft bill (IC-WV) cites arts. 34g, 35, 35a(1), 35b(1)–(5), 35d and 37a in their current numbering.
2. **B2G receiving date: 18 April 2019 (O). The Commission's "1 November 2019" is not supported.**
   - STB18 art. III: "Dit besluit treedt in werking met ingang van 18 april 2019." [This decree enters into force on 18 April 2019.] New art. 6(1) Aanbestedingsbesluit: "Aanbestedende diensten en speciale-sectorbedrijven ontvangen en verwerken elektronische facturen …" [Contracting authorities and special-sector entities receive and process electronic invoices …].
   - The explanatory note rules out a later date for sub-central bodies: "Gekozen is geen gebruik te maken van deze mogelijkheid, en de verplichting voor alle aanbestedende diensten 18 maanden na publicatie van de Europese norm te laten gelden" [We chose not to use this option and to apply the obligation to all contracting authorities 18 months after the standard was published].
   - LOG-0418 agrees: "Overheidsorganisaties moeten per 18 april 2019 elektronische facturen in Europees formaat kunnen ontvangen en verwerken." [Public bodies must be able to receive and process e-invoices in the European format from 18 April 2019.]
   - The EC page ("since 1 November 2019") gives no Dutch source and is labelled "UNVERIFIED". **Keep 18 April 2019.**
   - STB18 also limits the scope: the obligation covers contracts within the EU procurement directives, "boven de geldende Europese drempelbedragen" [above the applicable EU thresholds]. It also confirms that suppliers are not obliged by the decree: "Het indienen van e-facturen kan door aanbestedende diensten … ook verplicht gesteld worden. Dit volgt echter niet uit dit besluit." [Contracting authorities may also require e-invoices to be submitted, but that does not follow from this decree.]
3. **Does the 2030 mandate fix a channel or a format? It fixes the format, not the channel (O, draft only).**
   - **Format.** IC-WV draft art. 2a(1)(z) defines the invoice as "een elektronische factuur … die ten minste wat de in artikel 37a bedoelde gegevens betreft, is uitgereikt, doorgezonden en ontvangen in een gestructureerd elektronisch formaat … en voldoet aan de Europese norm voor elektronische facturering en de lijst van syntaxen ervan op grond van Richtlijn 2014/55/EU" [an electronic invoice issued, sent and received, at least for the art. 37a data, in a structured electronic format that meets the European standard and its list of syntaxes under Directive 2014/55/EU].
     - IC-MvT: "Op grond van dit uitvoeringsbesluit zijn op dit moment alleen UBL en UN/CEFACT CII toegestaan." [Under this implementing decision only UBL and UN/CEFACT CII are allowed at present.]
     - IC-MvT: "Een PDF die per e-mail wordt verzonden is geen elektronische factuur" [A PDF sent by e-mail is not an e-invoice]. Hybrid invoices are allowed. Extensions require agreement between supplier and buyer.
     - No Dutch CIUS for B2B is set.
   - **Channel.** IC-MvT: "De ondernemer is vrij om te kiezen op welke wijze zijn factuur aan de klant wordt uitgereikt: zelf, via derden of via een overheidsportaal indien deze door een lidstaat beschikbaar is gesteld." [The entrepreneur is free to choose how the invoice is delivered: himself, through third parties, or through a government portal if a member state provides one.]
     - IC-MvT also: "Het kabinet is voornemens om nader onderzoek te doen naar de (wettelijke) borging van de betrouwbaarheid, veiligheid en autonomie van de infrastructuur in 2030." [The cabinet intends to research further how to secure, in law, the reliability, security and autonomy of the infrastructure in 2030.]
     - Peppol is recommended only by the EY report: "De aanbeveling is dan ook om … één uniforme infrastructuur te kiezen, namelijk Peppol." [The recommendation is to choose one uniform infrastructure, namely Peppol.]
4. **Can a business upload XML in the Leveranciersportaal? Not established. Every official page I opened describes manual entry only.**
   - EC: "This online portal is simple to use for those who prefer to enter invoices by hand".
   - LOG-VIA: "Sinds 29 augustus 2022 kunt u ook e-facturen sturen via het Leveranciersportaal Rijksoverheid. Wilt u uw facturen niet handmatig invoeren? … Dan kunt u ook rechtstreeks aansluiten op Digipoort" [Since 29 August 2022 you can also send e-invoices through the Leveranciersportaal. Don't want to enter invoices by hand? Then you can connect directly to Digipoort.]
   - OP-EF: the portal is for when "het niet via uw boekhoudpakket [kan] of stuurt u maar af en toe een factuur aan de Rijksoverheid" [you cannot send through your accounting package, or you invoice central government only occasionally].
   - The portal itself (leveranciersportaal.rijksinkopen.nl) and the Helpdesk e-factureren (www.helpdesk-efactureren.nl) are not on the allowed list. The proxy refused both, so I did not open them.
   - A browser upload of a UBL file does exist on the **Digipoort Portaal**, which is a different channel. LOG-DPP: "Het tabblad 'Aanleveren' geeft de mogelijkheid om UBL- en XBRL- documenten (berichten) direct aan te leveren bij Digipoort." [The 'Aanleveren' tab lets you deliver UBL and XBRL documents directly to Digipoort.] It needs a PKIoverheid certificate.
   - **Do not claim an XML upload for the Leveranciersportaal.**
5. **`src/nl.js` changes[0].type: the researcher's point that it should be S is REJECTED.** I opened IC (O). It shows "Startdatum consultatie 18-11-2026", "Einddatum consultatie 16-12-2026" and "Status Actief", and the summary of changes[0] matches. **Keep `type: 'O'`.** The record is in section A, row 25.

---

## Results by target file and object

`CHECKED = '2026-12-08'` below. Record shape for `src/verified.js`: `{ type, url, checked, ref }`. Every cleared record is type O. `BD` = `https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw`.

### A. `src/nl.js`: profile

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url, ref) |
|---|---|---|---|---|---|
| 1 | NL-475 | `b2b.status` (+ headline) | **CLEARED** | EC: "There is no business-to-business (B2B) mandate." RO-0911: "Per 1 juli 2030 wil het kabinet e-facturatie en rapportage invoeren voor bedrijven." [From 1 July 2030 the cabinet wants to introduce e-invoicing and reporting for businesses.] | O, RO-0911, CV-NL row 1 |
| 2 | NL-476 | `b2b.details[0]` | **CLEARED** | STB12 art. 35b(1) (focus 1). BD-FM: "Een digitale factuur moet voldoen aan een extra voorwaarde: uw afnemer moet ermee akkoord gaan dat u digitaal factureert." [A digital invoice has one extra condition: your customer must agree to it.] BD-FM: "U bepaalt zelf of u uw facturen op papier of digitaal verstuurt." [You decide yourself whether to send invoices on paper or digitally.] | O, BD-FM, CV-NL row 2 (art. 35b(1) per Stb. 2012, 115) |
| 3 | NL-477 | `b2b.details[1]` | **CLEARED** | IC: "De termijn voor het uitreiken van een factuur wordt verkort tot uiterlijk tien dagen na het belastbare feit." [The invoice deadline is cut to at most ten days after the taxable event.] IC: "van 18 november tot en met 16 december 2026". IC-MvT: "De tiendaagse periode betreft kalenderdagen." [The ten days are calendar days.] RO-0911: "voor de zomer van 2027" [before summer 2027]. | O, IC, CV-NL row 3 |
| 4 | NL-478 | `b2b.details[2]` | **CLEARED** | RO-0911: "Nederlandse bedrijven binnen de kleineondernemersregeling (KOR), met een omzet van maximaal € 20.000,- per kalenderjaar, zijn vrijgesteld van e-facturatie en -rapportage. De uitzondering voor deze groep blijft ook na juli 2030 gelden." [KOR businesses with turnover of up to €20,000 a year are exempt from e-invoicing and reporting; the exception continues after July 2030.] | O, RO-0911, CV-NL row 4 |
| 5 | NL-479 | `b2b.details[3]` | **CLEARED WITH EDIT** | `'The draft bill does not prescribe a network: the supplier may send the invoice itself, through a third party, or through a government portal if one is offered. A report commissioned by the Ministry of Finance (EY, January 2026) recommends Peppol. If you e-invoice voluntarily now, use NLCIUS (SI-UBL 2.0) or Peppol BIS Billing 3.0.'` Sources: IC-MvT and EY (focus 3). | O, IC, CV-NL row 5 (IC-MvT art. I B; EY) |
| 6 | NL-480 | `b2b.formats` | **CLEARED** | EC: NLCIUS "is also applicable to businesses"; "The preferred format is Peppol BIS 3.0". NPA-TS lists "Peppol BIS Billing 3.0" and "SI-UBL 2.0" as mandatory message standards on Peppol. | O, EC, CV-NL row 6 |
| 7 | NL-481 | `b2b.channel` | **CLEARED WITH EDIT** | `'Any electronic channel the buyer accepts (voluntary), for example Peppol'`. BD-FM (row 2); OP-FAC: "Uw klant moet hiermee wel akkoord gaan en is niet verplicht om een e-factuur te accepteren." [Your customer must agree and is not obliged to accept an e-invoice.] No official page names a B2B channel today. | O, OP-FAC, CV-NL row 7 |
| 8 | NL-483 | `b2c.details[0]` | **CLEARED** | BD-WIE: "Verkoopt u goederen of diensten aan particulieren? Dan bent u niet verplicht een factuur uit te reiken, met uitzondering van de volgende situaties" [Selling to private individuals you need not issue an invoice, except in the following situations]. | O, BD-WIE, CV-NL row 8 |
| 9 | NL-484 | `b2c.details[1]` | **CLEARED WITH EDIT** | `'An invoice to a private individual is always required for intra-EU supplies of new means of transport. For distance sales outside the One Stop Shop the invoicing rules of the country where the VAT is due apply.'` BD-VV: "Als u een nieuw of bijna nieuw vervoermiddel levert aan een particulier of een ondernemer uit een ander EU-land, bent u verplicht om een factuur uit te reiken." [If you supply a new or nearly new means of transport to a private individual or business in another EU country, you must issue an invoice.] BD-WIE: "U gebruikt de Unieregeling en/of de Invoerregeling niet. Dan gelden de regels voor facturering van het land waar u btw moet betalen." [If you do not use the Union or Import scheme, the invoicing rules of the country where you owe VAT apply.] | O, BD-WIE, CV-NL row 9 |
| 10 | NL-485 | `b2g.status` (+ headline) | **CLEARED** | LOG-2017: "Per 1 januari 2017 is e-factureren verplicht geworden voor alle leveranciers van de Rijksoverheid bij nieuwe inkoopovereenkomsten." [From 1 Jan 2017 e-invoicing became mandatory for all suppliers to central government under new purchase agreements.] Also LOG-0418 and JENV ("Dit staat in de inkoopvoorwaarden van de Rijksoverheid" [This is in central government's purchasing terms]). | O, LOG-2017, CV-NL row 10 |
| 11 | NL-486 | `b2g.details[0]` | **CLEARED WITH EDIT** | `'All Dutch contracting authorities, including municipalities and provinces, have had to be able to receive and process EN 16931 e-invoices since 18 April 2019 for contracts above the EU procurement thresholds. Whether a supplier must send them depends on the contract or the authority’s purchasing terms.'` Source: STB18 (focus 2). | O, https://zoek.officielebekendmakingen.nl/stb-2018-321.html, CV-NL row 11 |
| 12 | NL-487 | `b2g.details[1]` | **CLEARED WITH EDIT** | `'The invoice must be a structured EN 16931 file, normally Peppol BIS Billing 3.0 or NLCIUS (SI-UBL 2.0). A PDF is not an e-invoice.'` EC: "accepted formats, such as Peppol BIS 3.0 … and SI-UBL 2.0". LOG-HW: "Facturen die per e-mail worden gestuurd, bijvoorbeeld als pdf, zijn geen e-facturen." [Invoices sent by e-mail, for example as a PDF, are not e-invoices.] | O, EC, CV-NL row 12 |
| 13 | NL-488 | `b2g.details[2]` | **CLEARED** | JENV: "De Rijksoverheid maakt gebruik van een Organisatie-identificatienummer (OIN). Het OIN is het digitale adres voor uw e-factuur. … Het OIN staat op de inkooporder." [Central government uses the OIN, the digital address for your e-invoice; it is on the purchase order.] | O, JENV, CV-NL row 13 |
| 14 | NL-489 | `b2g.formats` | **CLEARED** | EC as row 12. NPA-TS as row 6. | O, EC, CV-NL row 14 |
| 15 | NL-490 | `b2g.channel` | **CLEARED** | EC: "eInvoices must be issued via Peppol, the Digipoort central gateway, or the manual entry portal (Logius)". LOG-HW: "Vaak gaat dit via een e-factuurportaal van Peppol … Maar e-factureren kan ook via het Leveranciersportaal van de Rijksoverheid." [Often this goes through a Peppol e-invoice portal; it can also go through the central government Leveranciersportaal.] | O, LOG-HW, CV-NL row 15 |
| 16 | NL-491 | `simplified` | **CLEARED** | STB12 arts. 34d(1)(a) and 35a(2) (focus 1). BD-VF: "het factuurbedrag is maximaal € 100 (inclusief btw)" [the invoice amount is at most €100 including VAT]. | O, BD-VF, CV-NL row 16 (arts. 34d, 35a(2)) |
| 17 | NL-492 | `timeline[0]` | **CLEARED** | LOG-2017 (row 10). | O, LOG-2017, CV-NL row 17 |
| 18 | NL-493 | `timeline[1]` | **CLEARED** | STB18 art. III (focus 2). | O, https://zoek.officielebekendmakingen.nl/stb-2018-321.html, CV-NL row 18 |
| 19 | NL-494 | `timeline[2]` | **CLEARED** | RO-0911 "Nieuwsbericht 11-09-2026". EC: "On 11 September 2026, the Dutch government announced its decision …". | O, RO-0911, CV-NL row 19 |
| 20 | NL-495 | `timeline[3]` | **CLEARED** | IC (focus 5). | O, IC, CV-NL row 20 |
| 21 | NL-496 | `timeline[4]` | **CLEARED WITH EDIT** | `{ date: 'Before summer 2027', text: 'Bill to the Tweede Kamer (planned).' }` RO-0911: "Het kabinet wil het wetsvoorstel vervolgens voor de zomer van 2027 aanbieden aan de Tweede Kamer." [The cabinet then wants to submit the bill to the Tweede Kamer before summer 2027.] | O, RO-0911, CV-NL row 21 |
| 22 | NL-497 | `timeline[5]` | **CLEARED** | IC: "Nederland maakt daarbij gebruik van de mogelijkheid om e-facturatie ook voor binnenlandse transacties tussen ondernemers per 1 juli 2030 verplicht te stellen." [The Netherlands will also make e-invoicing mandatory for domestic B2B transactions from 1 July 2030.] IC-WV art. IV: in force "met ingang van 1 juli 2030". | O, IC, CV-NL row 22 |
| 23 | NL-498 | `timeline[6]` | **CLEARED** | IC: "Daarnaast worden ondernemers per 1 juli 2031 verplicht om hun leveringen en diensten in Nederland aan andere ondernemers digitaal te rapporteren aan de Belastingdienst." [From 1 July 2031 businesses must also report their domestic B2B supplies digitally to the Belastingdienst.] | O, IC, CV-NL row 23 |
| 24 | NL-499 | `changes[0]` | **CLEARED** (keep `type: 'O'`) | IC (focus 5). | O, IC, CV-NL row 24 |
| 25 | NL-500 | `changes[1]` | **CLEARED** | RO-0911: "elektronisch factureren (per 1 juli 2030) en rapportage (per 1 juli 2031)". Optional: set `type: 'O'` and `source:` RO-0911 (now opened). | O, RO-0911, CV-NL row 25 |
| 26 | NL-501 | `national[0]` | **CLEARED WITH EDIT** | `basis: 'Handelsregisterwet 2007, art. 27(1); NLCIUS BR-NL-1'`, `note: 'A business registered in the trade register must show its KvK number on all outgoing invoices. In an NLCIUS e-invoice a Dutch supplier must give its KvK number (scheme 0106) or OIN (scheme 0190).'` STB07 art. 27(1) (focus 1). FS-PDF BR-NL-1: "Voor Nederlandse leveranciers (BT-40 = NL) moet in het Registratienummer leverancier ofwel het KvK nummer worden vermeld (BT-30 met Scheme ID = 106), ofwel het OIN nummer (BT-30 met scheme ID = 190)." [Dutch suppliers must give either the KvK number or the OIN in BT-30.] BD-FE: "als u bij de KVK bent ingeschreven: uw KVK-nummer" [if registered with the KvK: your KvK number]. | O, https://zoek.officielebekendmakingen.nl/stb-2007-153.html, CV-NL row 26 |
| 27 | NL-502 | `national[1]` | **CLEARED WITH EDIT** (was NOT FOUND) | `basis: 'NLCIUS BR-NL-10'`, `note: 'Required in NLCIUS when both supplier and customer are Dutch: the customer’s KvK number (scheme 0106) or OIN (scheme 0190).'` FS-PDF BR-NL-10: "Indien de leverancier in Nederland is gevestigd (BT-40 = NL) moet voor Nederlandse afnemers (BT-55 = NL) in het Registratienummer afnemer ofwel het KvK nummer worden vermeld (BT-47 met Scheme ID = 106), ofwel het OIN nummer (BT-47 met scheme ID = 190)." [A Dutch supplier must give either the KvK number or the OIN of a Dutch customer in BT-47.] Peppol BIS (PEP-R) NL-R-005 says the same. | O, FS-PDF, CV-NL row 27 |
| 28 | NL-503 | `national[2]` | **CLEARED** | NPA-TS: "Het OIN is verplicht voor rijksoverheden, provincies en gemeenten." [The OIN is mandatory for central government, provinces and municipalities.] and "NL:OIN (0190)". JENV (row 13). | O, NPA-TS, CV-NL row 28 |
| 29 | NL-504 | `national[3]` | **CLEARED WITH EDIT** (was NOT FOUND) | `basis: 'NLCIUS BR-NL-2; Peppol BIS rule PEPPOL-EN16931-R003'`, `note: 'One of the two must be present.'` The second sentence ("Government bodies usually prescribe …") has no official source, so it is dropped. FS-PDF BR-NL-2: "Voor Nederlandse leveranciers (BT-40 = NL) moet de factuur óf het Inkoopordernummer (BT-13) bevatten, óf de Referentie afnemer (BT-10), óf beide." [The invoice must contain the purchase order number (BT-13), the buyer reference (BT-10), or both.] PEP-R: "A buyer reference or purchase order reference MUST be provided." | O, FS-PDF, CV-NL row 29 |
| 30 | NL-505 | `rules[0]` | **CLEARED** | BD-WIE: "U maakt een factuur op voor alle goederen en diensten die u levert aan andere ondernemers. Ook rechtspersonen die geen ondernemer zijn (ook buitenlandse), stuurt u een factuur." [You invoice all supplies to other businesses, and also to legal entities that are not businesses.] STB12 art. 34c(1)(a). | O, BD-WIE, CV-NL row 30 |
| 31 | NL-506 | `rules[1]` | **CLEARED** | STB12 art. 34g (focus 1). BD-FM: "U verstuurt de factuur uiterlijk op de 15e dag van de maand die volgt op de maand waarin u hebt geleverd." [Send the invoice by the 15th day of the month after the month of supply.] | O, BD-FM, CV-NL row 31 (art. 34g) |
| 32 | NL-507 | `rules[2]` | **CLEARED** | BD-VERL: "rekent u geen btw, maar vermeldt u op de factuur: 'btw verlegd' en het btw-identificatienummer van die afnemer" [charge no VAT; state 'btw verlegd' and the customer's VAT ID]. STB12 art. 35a(1)(m). | O, BD-VERL, CV-NL row 32 |
| 33 | NL-508 | `rules[3]` | **CLEARED** | BD-TAR: "Het algemene btw-tarief is 21%." BD-G9 lists "voedingsmiddelen", "geneesmiddelen en hulpmiddelen" and "boeken en periodieken" [food, medicines and aids, books and periodicals]. BD-VOED: "dranken (niet-alcoholhoudend)" [non-alcoholic drinks]. BD-G0: "goederen die u levert aan het buitenland" [goods supplied abroad]. | O, BD-TAR, CV-NL row 33 |
| 34 | NL-509 | `rules[4]` | **CLEARED** | BD-KORF: "U bent niet verplicht om een factuur uit te reiken. Als u dit toch doet, vermeldt u op de factuur dat u gebruik maakt van de kleineondernemersregeling. U zet geen btw op de factuur." [You need not issue an invoice. If you do, state that you use the small businesses scheme and show no VAT.] | O, BD-KORF, CV-NL row 34 |
| 35 | NL-510 | `rules[5]` | **CLEARED WITH EDIT** | `law: 'Art. 52(4) AWR; art. 34a Wet OB 1968'`. The text stays. BD-BEW: "U bewaart de facturen 7 jaar. Facturen over onroerende zaken bewaart u 10 jaar." [Keep invoices 7 years; invoices about immovable property 10 years.] STB98 (focus 1). | O, BD-BEW, CV-NL row 35 |
| 36 | NL-511 | `rules[6]` | **CLEARED WITH EDIT** | `'Under current Dutch law any electronic format counts if the buyer accepts it. Under the draft bill, from 1 July 2030 only a structured EN 16931 file would count as an e-invoice; a PDF sent by e-mail would not.'` STB12 arts. 35b(1) and 35d; IC-WV art. I A; IC-MvT (focus 3). | O, IC, CV-NL row 36 |
| 37 | NL-512 | `sectorNotes.airlines.all[0]` | **CLEARED** | BD-PV: "Ander binnenlands luchtvervoer valt onder het 21%-tarief." [Other domestic air transport is taxed at 21%.] The 9% applies only to "binnenlandse vluchten met ambulance- of traumahelikopters" [domestic ambulance or trauma helicopter flights]. | O, BD-PV, CV-NL row 37 |
| 38 | NL-513 | `sectorNotes.airlines.all[1]` | **CLEARED** | BD-IPV: "U kunt het 0%-tarief toepassen bij vervoer van personen met schepen en luchtvaartuigen als de plaats van bestemming of de plaats van vertrek buiten Nederland ligt." [The 0% rate applies to passenger transport by ship or aircraft when the destination or departure is outside the Netherlands.] | O, BD-IPV, CV-NL row 38 |
| 39 | NL-522 | `airline` | **CLEARED** | As rows 37 and 38. | O, BD-PV, CV-NL row 39 |
| 40 | NL-514 | `sectorNotes.retail.b2c[0]` | **CLEARED** | BD-DH: "Bent u een detailhandelaar? Dan hoeft u alleen een factuur uit te reiken als: uw klant (een ondernemer) hierom vraagt [of] u weet of moet weten dat uw klant ondernemer is" [A retailer need only invoice if the business customer asks for it, or if the retailer knows or should know the customer is a business]. BD-VF (€100). | O, BD-DH, CV-NL row 40 |
| 41 | NL-515 | `sectorNotes.retail.b2b[0]` | **CLEARED WITH EDIT** | `'A shop must issue an invoice when a business customer asks for one, or when it knows or should know that the customer is a business. Up to €100 including VAT a simplified invoice is enough.'` Sources: BD-DH and BD-VF. | O, BD-DH, CV-NL row 41 |
| 42 | NL-516 | `sectorNotes.wholesale.b2b[0]` | **CLEARED WITH EDIT** (was NOT FOUND) | `'Wholesalers must invoice every supply to a business. Wholesalers of food, tobacco products or dental supplies with at least 80% business customers must also invoice sales to private individuals.'` BD-WIE: "U bent een groothandel in levensmiddelen, tabaksproducten, tandheelkundige grondstoffen of (onderdelen van) tandtechnische werken en ten minste 80% van uw afnemers is ondernemer." [You are a wholesaler of food, tobacco products, dental raw materials or dental-technical work, and at least 80% of your customers are businesses.] STB12 art. 34e. "Cash-and-carry" appears on no official page, so it is dropped. | O, BD-WIE, CV-NL row 42 |
| 43 | NL-517 | `sectorNotes.construction.b2b[0]` | **CLEARED** | BD-WBV: "onderaanneming en personeel uitlenen in de sectoren bouw, scheepsbouw, schoonmaakbedrijven en hoveniers" [subcontracting and staff hire in construction, shipbuilding, cleaning and gardening]. BD-VERL (row 32). | O, BD-WBV, CV-NL row 43 |
| 44 | NL-518 | `sectorNotes.construction.b2c[0]` | **CLEARED WITH EDIT** | `'Insulating, painting, plastering and wallpapering homes older than two years is taxed at 9%. For insulation only the labour qualifies; the insulation materials are taxed at 21%.'` BD-WON: "Het isoleren, schilderen, stukadoren en behangen van woningen die ouder zijn dan 2 jaar valt onder het 9%-tarief." [Insulating, painting, plastering and wallpapering homes older than 2 years is at 9%.] BD-ISO: "Materiaalkosten 21% btw … De (isolatie)materialen vallen onder het 21%-tarief" [Material costs 21%; insulation materials fall under 21%]. BD-SCH: painting at 9% includes "de gebruikte materialen" [the materials used]. | O, BD-WON, CV-NL row 44 |
| 45 | NL-519 | `sectorNotes.hospitality.all[0]` | **CLEARED** (the date part is S) | BD-VOED: "Eten en drinken (niet-alcoholhoudend) in horecabedrijven valt onder het 9%-tarief." [Food and non-alcoholic drinks in hospitality are at 9%.] BD-D9's full list of 9% services no longer includes lodging; only "aanbieden van kampeergelegenheid" [providing camping facilities] remains (BD-KAMP), so lodging falls under the general 21% (BD-TAR). The start date of 1 January 2026 was not seen on an opened page. | O, BD-D9, CV-NL row 45 (date S) |
| 46 | NL-520 | `sectorNotes.ecommerce.b2c[0]` | **CLEARED** | BD-WIE (row 8). For OSS users: "Dit betekent dat u voor de btw geen factuur hoeft te sturen." [This means you need not send an invoice for VAT purposes.] | O, BD-WIE, CV-NL row 46 |
| 47 | NL-521 | `sectorNotes.services.b2b[0]` | **CLEARED WITH EDIT** | `'Describe the nature and extent of the service, and give the date of supply (or the period covered) where it differs from the invoice date.'` STB12 art. 35a(1)(f) "de omvang en de aard van de verrichte diensten" [the extent and nature of the services] and (g) the date of supply "voor zover die datum vastgesteld is en verschilt van de uitreikingsdatum" [where fixed and different from the issue date]. BD-FE example: "1 massage van 1 uur" [one one-hour massage]. | O, https://zoek.officielebekendmakingen.nl/stb-2012-115.html, CV-NL row 47 |
| 48 | NL-523 | `sources[0]` | **CLEARED** | Opened (RO-0911). | O, RO-0911, CV-NL row 48 |
| 49 | NL-524 | `sources[1]` | **CLEARED** | Opened (IC). | O, IC, CV-NL row 49 |
| 50 | NL-525 | `sources[2]` | **CLEARED** | Opened (LOG-HW). | O, LOG-HW, CV-NL row 50 |
| 51 | NL-526 | `sources[3]` | **CLEARED** (was NOT FOUND) | Opened (LOG-PEP). "De uitvoering van de werkzaamheden van de Nederlandse Peppolautoriteit ligt in handen van Logius." [Logius carries out the work of the Nederlandse Peppolautoriteit.] | O, LOG-PEP, CV-NL row 51 |
| 52 | NL-527 | `sources[4]` | **CLEARED** | Opened (EC). Note: the page is labelled "UNVERIFIED", and its 1 November 2019 date is wrong (focus 2). | O, EC, CV-NL row 52 |
| 53 | NL-528 | `sources[5]` (Taxlive) | **REJECTED** as an official source | Vendor page. Keep it under "Other sources" without `type`, or remove it. RO-0911 and IC cover the same facts. | — |
| 54 | NL-529 | `sources[6]` (Grant Thornton) | **REJECTED** as an official source | Adviser page. As row 53. | — |
| 55 | NL-530 | `sources[7]` | **CLEARED** | Opened (FS-PDF). Add `type: 'O'`. Suggested title: `'Forum Standaardisatie: NLCIUS usage instruction for the basic invoice (STPE/NEN, 2018)'`. Also update the URL to the `www.` host as linked from FS. | O, FS-PDF, CV-NL row 55 |
| 56 | NL-531 | `sources[8]` | **CLEARED WITH EDIT** | business.gov.nl was not on the allowed list. Replace with `{ title: 'Ondernemersplein: regels voor bedrijfscorrespondentie', url: 'https://ondernemersplein.overheid.nl/wetten-en-regels/regels-voor-bedrijfscorrespondentie/', type: 'O' }`. OP-BC: "U vermeldt altijd uw: handelsnaam, KVK-nummer" [Always state your trade name and KvK number]. It links the Handelsregisterwet 2007 (BWBR0021777). | O, OP-BC, CV-NL row 56 |

### B. `src/legal.js` → `nl`

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 57 | NL-811 | `nl.main` | **CLEARED** (identity) | BD-WBV links "Wet op de omzetbelasting 1968" to `wetten.overheid.nl/BWBR0002629/`. The 2026-01-01 consolidation could not be opened (wetten.overheid.nl closes the connection), so `lastAmendment` stays unverified. | O, BD-WBV, CV-NL row 57 (cite only) |
| 58 | NL-812 | `nl.content` | **CLEARED** | art. 35a(1), quoted in focus 1. IC-WV D amends "Artikel 35a … eerste lid", which confirms the current numbering. | O, https://zoek.officielebekendmakingen.nl/stb-2012-115.html, CV-NL row 58 |
| 59 | NL-813 | `nl.deadline` | **CLEARED** | art. 34g, quoted in focus 1. IC-WV B confirms that "vijftiende" is still the current wording. | O, same STB12 url, CV-NL row 59 |
| 60 | NL-814 | `nl.simplified` | **CLEARED WITH EDIT** | `art: 'art. 34d(1) (when allowed: €100 or less, or an amending document); art. 35a(2) (content)'` | O, same STB12 url, CV-NL row 60 |
| 61 | NL-815 | `nl.retention` | **CLEARED WITH EDIT** (fill) | `art: 'art. 52(4) AWR (7 years); art. 34a Wet OB 1968 (immovable property: nine years after the year of first use, which the Belastingdienst gives as 10 years)'` | O, https://zoek.officielebekendmakingen.nl/stb-1998-184.html, CV-NL row 61 |
| 62 | NL-816 | `nl.einvoice` | **CLEARED WITH EDIT** (fill) | `art: 'art. 35b(1) (buyer acceptance); art. 35b(2) (authenticity, integrity, legibility); art. 35d (definition)'` | O, same STB12 url, CV-NL row 62 |
| 63 | NL-817 | `nl.reverse` | **CLEARED WITH EDIT** (fill; was NOT FOUND) | `art: 'art. 12 (reverse charge; paragraphs 2 to 4 shift the VAT to the customer)'`. IC-MvT: "De verlegging van de verschuldigdheid is geregeld artikel 12, Wet OB 1968 voor zover de plaats van de prestatie in Nederland ligt." [The shift of liability is governed by art. 12 Wet OB 1968 where the supply takes place in the Netherlands.] IC-MvT on draft art. 37a(1)(d): "op grond van artikel 12, derde of vierde lid … of op grond van artikel 12, tweede lid … de tot voldoening van de btw gehouden persoon is" [is liable for the VAT under art. 12(3) or (4) … or under art. 12(2)]. The paragraph-by-paragraph scope of art. 12 was not opened. | O, IC, CV-NL row 63 |
| 64 | NL-818 | `nl.rates` | **NOT YET CHECKED** | Art. 9 and the Tables could not be opened. Belastingdienst pages give the rates but not the article. Keep "(Not yet checked)". | — |
| 65 | NL-819 | `nl.oss` | **NOT YET CHECKED** | Art. 28s ff. not opened. | — |
| 66 | NL-820 | `nl.smallbiz` | **NOT YET CHECKED** | BD-KOR (O) confirms "niet meer dan € 20.000 per kalenderjaar" [not more than €20,000 per calendar year], but not the article number (art. 25). | — |
| 67 | NL-821 | `nl.reporting` | **CLEARED WITH EDIT** (fill) | `art: 'art. 37a (EC Sales List, "opgaaf ICP"); no domestic transaction reporting until the planned 2031 rules'`. IC-MvT: "Het huidige artikel 37a Wet OB 1968 ziet erop dat een ondernemer verplicht is een lijst per tijdvak op te stellen (de zogeheten ‘opgaaf ICP’) …" [The current art. 37a requires a list per period, the so-called 'opgaaf ICP'.] | O, IC, CV-NL row 67 |
| 68 | NL-822 | `nl.penalties` | **CLEARED WITH EDIT** (fill) | `art: 'art. 67ca(1)(e) AWR (administrative penalty for breaches of arts. 34c(1), 34e, 34g and 35a(1)–(2) Wet OB 1968)'`. STB12 art. II (focus 1). The maximum amount was not checked. | O, same STB12 url, CV-NL row 68 |

### C. `src/checklists.js`, `src/timeline.js`, `src/oss.js`

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 69 | NL-532 | `nl-1` | **CLEARED** | RO-0911 and IC (rows 1 and 22). Suggested source label: `'Rijksoverheid, 11 September 2026; internet consultation (draft bill)'`. | O, RO-0911, CV-NL row 69 |
| 70 | NL-533 | `nl-2` | **CLEARED WITH EDIT** (source only) | `source: 'Art. 52(4) AWR; art. 34a Wet OB 1968; Belastingdienst, Uw facturen bewaren'`, `check: { type: 'O', url: BD-BEW, checked: '2026-12-08', ref: 'CV-NL row 70' }`. Text unchanged. | O, BD-BEW, CV-NL row 70 |
| 71 | NL-778 | `nl-2030` | **CLEARED** | RO-0911 (source type O as stated). IC for 1 July 2031. | O, RO-0911, CV-NL row 71 |
| 72 | NL-1195 | `PORTALS.NL` | **CLEARED** | BD-OSS opened; title "Btw melden via het eenloketsysteem (One Stop Shop, OSS) \| Belastingdienst". | O, BD-OSS, CV-NL row 72 |

### D. `src/verified.js` (suggested batch)

```js
// Country verification NL (docs/country-verify/nl-verified.md), checked 8 December 2026, type O.
const BD_NL = 'https://www.belastingdienst.nl/wps/wcm/connect/bldcontentnl/belastingdienst/zakelijk/btw';
const NL_RO = 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven';
const NL_IC = 'https://www.internetconsultatie.nl/efactuur/b1';
const NL_EC = 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108895/eInvoicing+in+The+Netherlands';
const NL_STB12 = 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html';
const NL_STB18 = 'https://zoek.officielebekendmakingen.nl/stb-2018-321.html';
const NL_LOG17 = 'https://www.logius.nl/onze-organisatie/logius-rapporteert/jaarverslag-2017/eprocurement-jaarverslag-2017';
const NL_FSPDF = 'https://www.forumstandaardisatie.nl/sites/default/files/Downloads/Bijlagen%20OS/NLCIUS/E-Factureren-Gebruiksinstructie-voor-de-basisfactuur-v1.0.2.pdf';
const BD_FAC = `${BD_NL}/administratie_bijhouden/facturen_maken`;
const BD_AR = `${BD_FAC}/factuureisen/aangepaste_regels_facturen`;
const cvnl = (url, row) => recAt('O', url, `CV-NL row ${row}`, '2026-12-08');
const CV_NL = { NL: {
  'b2b.status': cvnl(NL_RO, 1), 'b2b.details[0]': cvnl(`${BD_FAC}/facturen_maken`, 2), 'b2b.details[1]': cvnl(NL_IC, 3),
  'b2b.details[2]': cvnl(NL_RO, 4), 'b2b.details[3]': cvnl(NL_IC, 5), 'b2b.formats': cvnl(NL_EC, 6),
  'b2b.channel': cvnl('https://ondernemersplein.overheid.nl/wetten-en-regels/facturen-maken-en-versturen/', 7),
  'b2c.details[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 8), 'b2c.details[1]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 9),
  'b2g.status': cvnl(NL_LOG17, 10), 'b2g.details[0]': cvnl(NL_STB18, 11), 'b2g.details[1]': cvnl(NL_EC, 12),
  'b2g.details[2]': cvnl('https://www.rijksoverheid.nl/ministeries/ministerie-van-justitie-en-veiligheid/contact/e-factureren-bij-het-ministerie-van-justitie-en-veiligheid', 13),
  'b2g.formats': cvnl(NL_EC, 14), 'b2g.channel': cvnl('https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/hoe-werkt-het', 15),
  simplified: cvnl(`${BD_AR}/vereenvoudigde_factuur`, 16),
  'timeline[0]': cvnl(NL_LOG17, 17), 'timeline[1]': cvnl(NL_STB18, 18), 'timeline[2]': cvnl(NL_RO, 19), 'timeline[3]': cvnl(NL_IC, 20),
  'timeline[4]': cvnl(NL_RO, 21), 'timeline[5]': cvnl(NL_IC, 22), 'timeline[6]': cvnl(NL_IC, 23),
  'changes[0]': cvnl(NL_IC, 24), 'changes[1]': cvnl(NL_RO, 25),
  'national[0]': cvnl('https://zoek.officielebekendmakingen.nl/stb-2007-153.html', 26), 'national[1]': cvnl(NL_FSPDF, 27),
  'national[2]': cvnl('https://www.peppolautoriteit.nl/technische-specificaties', 28), 'national[3]': cvnl(NL_FSPDF, 29),
  'rules[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 30), 'rules[1]': cvnl(`${BD_FAC}/facturen_maken`, 31),
  'rules[2]': cvnl(`${BD_AR}/u_maakt_gebruik_van_de_verleggingsregeling`, 32), 'rules[3]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen`, 33),
  'rules[4]': cvnl(`${BD_AR}/u_maakt_gebruik_van_de_kleineondernemersregeling`, 34), 'rules[5]': cvnl(`${BD_FAC}/uw_facturen_bewaren`, 35),
  'rules[6]': cvnl(NL_IC, 36),
  'sectorNotes.airlines.all[0]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/personenvervoer`, 37),
  'sectorNotes.airlines.all[1]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_met_0_btw/internationaal_personenvervoer`, 38),
  airline: cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/personenvervoer`, 39),
  'sectorNotes.retail.b2c[0]': cvnl(`${BD_AR}/u_bent_detailhandelaar`, 40), 'sectorNotes.retail.b2b[0]': cvnl(`${BD_AR}/u_bent_detailhandelaar`, 41),
  'sectorNotes.wholesale.b2b[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 42),
  'sectorNotes.construction.b2b[0]': cvnl(`${BD_NL}/btw_berekenen_aan_uw_klanten/waarover_btw_berekenen/verleggingsregeling/wanneer_btw_verleggen`, 43),
  'sectorNotes.construction.b2c[0]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/werkzaamheden_aan_woningen`, 44),
  'sectorNotes.hospitality.all[0]': cvnl(`${BD_NL}/tarieven_en_vrijstellingen/diensten_9_btw/diensten_met_9_btw`, '45 (lodging date S)'),
  'sectorNotes.ecommerce.b2c[0]': cvnl(`${BD_FAC}/wie_zijn_verplicht_te_factureren`, 46),
  'sectorNotes.services.b2b[0]': cvnl(NL_STB12, 47),
  'sources[0]': cvnl(NL_RO, 48), 'sources[1]': cvnl(NL_IC, 49), 'sources[2]': cvnl('https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/hoe-werkt-het', 50),
  'sources[3]': cvnl('https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/peppol/wie-doet-wat-voor', 51), 'sources[4]': cvnl(NL_EC, 52),
  'sources[7]': cvnl(NL_FSPDF, 55), 'sources[8]': cvnl('https://ondernemersplein.overheid.nl/wetten-en-regels/regels-voor-bedrijfscorrespondentie/', 56),
} };
// add CV_NL to the merge list: [GV4_2, GV4_7, CV_BE, CV_HR, CV_PL, CV_MT, CV_NL]
```

Apply each text edit together with its record. This covers the edited rows 5, 7, 9, 11, 12, 21, 26, 27, 29, 35, 36, 41, 42, 44, 47 and 56.

The legal topic rows (57–68) carry `checked` in `src/legal.js` itself. Set `checked: '2026-12-08'` and add `url: 'https://zoek.officielebekendmakingen.nl/stb-2012-115.html'` (rows 58–60, 62, 68), `url: 'https://zoek.officielebekendmakingen.nl/stb-1998-184.html'` (row 61) or `url: 'https://www.internetconsultatie.nl/efactuur/document/16433'` (rows 63, 67). Leave `nl.rates`, `nl.oss` and `nl.smallbiz` as "(Not yet checked)".

Add `STATUS_TYPE.NL = 'O'` and set `STATUS_CHECKED.NL = '2026-12-08'`. Rows 1 and 10 are O.

---

## Pro version facts (Netherlands): row by row

| # | Verdict | Exact wording to use / evidence (all O unless stated) |
|---|---|---|
| P1.1 | **CLEARED** | EC: "The preferred format is Peppol BIS 3.0 … Other accepted formats include UBL-OHNL … SI-UBL 2.0 represents the Dutch implementation of NLCIUS … For temporary staff hiring, the SETU (HR – XML) standard is used". |
| P1.2 | **CLEARED WITH CHANGE** | "NLCIUS is on Forum Standaardisatie's mandatory ('pas toe of leg uit') list, version 1.03, maintained by NEN (normcommissie e-facturatie), listed by decision of 25 May 2018. It applies to e-invoices sent to Dutch government bodies and (semi-)public institutions." FS: "Versie 1.03"; "Beheerorganisatie NEN (normcommissie e-facturatie)"; "Datum van besluit 25-05-2018"; "NLCIUS moet worden toegepast op de verzending van elektronische facturen … welke zijn bestemd voor Nederlandse overheden en instellingen uit de (semi-)publieke sector" [NLCIUS must be applied to e-invoices sent to Dutch government bodies and (semi-)public institutions]. |
| P1.3 | **CLEARED WITH CHANGE** | "NLCIUS is maintained by NEN; the 2018 usage instruction was issued by the Standaardisatieplatform e-factureren (STPE) with NEN as secretariat. Forum Standaardisatie links the specification on Semantic Treehouse." FS-PDF cover: "Standaardisatieplatform e-factureren … Secretariaat: NEN". stpe.semantic-treehouse.nl itself was not opened (not on the allowed list). |
| P1.4 | **CLEARED** | NPA-05: "Voor beide validatie-artefacten geldt dat ze vanaf 17 augustus 2026 verplicht zijn." [Both sets of validation artefacts are mandatory from 17 August 2026.] Also: "De onderliggende validatie-regels voor Europese Norm EN-16931 zijn geüpdatet naar versie 1.3.16." [The underlying EN 16931 validation rules are updated to version 1.3.16.] |
| P1.5 | **CLEARED WITH CHANGE** (open point settled) | "The November 2026 release (published 30 Nov 2026) is mandatory from 22 February 2027. It adds format checks on KvK, Dutch VAT, OIN and KvK establishment numbers (warnings in SI-UBL 2, errors in Peppol BIS 3) and moves to EN 16931 rules version 1.3.17." NPA-11: "Voor beide validatie-artefacten geldt dat ze vanaf 22 februari 2027 verplicht zijn." [Both are mandatory from 22 February 2027.] Also: "er formaat-controles zijn toegevoegd op KVK-, BTW, OIN, en KVK-vestigingsnummers. Vooralsnog zijn het waarschuwingen" [format checks have been added on KvK, VAT, OIN and KvK establishment numbers; for now they are warnings]. |
| P1.6 | **CLEARED WITH CHANGE** | "Peppol BIS Billing 3.0.21: published 2026-05-20, mandatory from 2026-08-17. A hotfix 3.0.22 was released on 2026-10-28. The next version, 3.1.0, was published on 2026-11-23 and is mandatory from 2027-02-22." Sources: PEP-RN and PEP-Q4 ("Version 3.1.0 … Date of publication: 2026-11-23 Mandatory to use from: 2027-02-22"). The researcher's "hotfix mandatory 14 Dec 2026" is **not** supported: no mandatory date is shown for 3.0.22. Note that OpenPeppol is the international owner of the specification, not a Dutch authority. |
| P1.7 | **CLEARED WITH CHANGE** | "Official validator: the NPa Peppol Test Tool validates an uploaded XML document against the official validation artefacts, and can validate a document as another format (for example SI-UBL 2.0 against Peppol BIS 3)." NPA-TT: "Hier kun je documenten direct uploaden om ze te valideren tegen de officiele validatie-artefacts." [Here you can upload documents to validate them against the official artefacts.] Also: "Zo kun je bijvoorbeeld een SI-UBL 2.0 document valideren volgens de regels van Peppol BIS 3." [For example, you can validate an SI-UBL 2.0 document against the Peppol BIS 3 rules.] Drop the Logius "Validatievoorziening / nlvalidatie.nl" claim: not opened. |
| P1.8 | **CLEARED** | FS-PDF BR-NL-1 (row 26). Peppol BIS NL-R-003: "For suppliers in the Netherlands, the legal entity identifier MUST be either a KVK or OIN number (schemeID 0106 or 0190)". |
| P1.9 | **CLEARED WITH CHANGE** | "SI-UBL 1.2 stopped being a mandatory standard on Peppol on 1 July 2022. In a policy note of 3 July 2023 the NPa asked the Ministry of the Interior to approve its final removal from the Peppol network from 1 January 2024." NPA-UF PDF: "heeft de Nederlandse Peppolautoriteit besloten om per 1 juli 2022 de SI-UBL 1.2 niet meer als verplichte standaard … op te nemen" [the NPa decided that from 1 July 2022 SI-UBL 1.2 is no longer a mandatory standard]. Also: "zal de ondersteuning van de SI-UBL 1.2 standaard uit het Peppol netwerk verwijderen per 1 januari 2024" [will remove support for SI-UBL 1.2 from the Peppol network from 1 January 2024]. The Ministry's approval itself was not seen. |
| P2.1 | **CLEARED** | EC quote as researcher (re-opened). LOG-HW and LOG-VIA confirm the three routes: Peppol, the Leveranciersportaal Rijksoverheid ("Sinds 29 augustus 2022" [since 29 August 2022]) and a direct Digipoort connection. |
| P2.2 | **CLEARED** | OP-EF: "Kan het niet via uw boekhoudpakket of stuurt u maar af en toe een factuur aan de Rijksoverheid? Dan kunt het Leveranciersportaal gebruiken." [If you cannot send through your accounting package, or invoice central government only occasionally, you can use the Leveranciersportaal.] |
| P2.3 | **CLEARED** | LOG-VIA: "De aansluiting op Digipoort en het gebruik ervan zijn gratis. … Ook de aanvraag van een PKIoverheid-certificaat kost geld (verplicht voor Digipoort)." [Connecting to and using Digipoort is free; a PKIoverheid certificate, required for Digipoort, costs money.] |
| P2.4 | **CLEARED WITH CHANGE** (open point: not established) | "Official pages describe the Leveranciersportaal as a portal for entering invoices by hand; none says it accepts an uploaded XML/UBL file. A browser upload of a UBL file is possible on the Digipoort Portaal, which needs a PKIoverheid certificate." Evidence in focus 4. The portal and helpdesk hosts were refused by the proxy. |
| P2.5 | **CLEARED** | EC as P1.1. JENV: "Een pdf/e-mail is geen e-factuur en wordt teruggestuurd." [A PDF or e-mail is not an e-invoice and is returned.] |
| P2.6 | **CLEARED WITH CHANGE** | "The supplier needs the buyer's OIN, which is on the purchase order, and must quote the purchase-order number (BT-13) or the buyer reference (BT-10)." Sources: JENV (OIN) and FS-PDF BR-NL-2. The RVO page was not opened. |
| P3.1 | **CLEARED** | EC (re-opened). OP-FAC: "Uw klant moet hiermee wel akkoord gaan" [Your customer must agree]. |
| P3.2 | **CLEARED** | EC: "Currently, there is no real-time reporting system in the Netherlands." |
| P3.3 | **CLEARED** | IC-MvT quote in focus 3. Also: "De verantwoordelijkheid voor het op tijd en juist uitreiken van de factuur ligt bij de ondernemer die de prestatie verricht" [Responsibility for issuing the invoice correctly and on time lies with the entrepreneur who makes the supply]. |
| P3.4 | **CLEARED WITH CHANGE** | "A report commissioned by the Ministry of Finance (EY, 23 January 2026) recommends Peppol as the single infrastructure and notes that from 1 July 2030 member states can no longer introduce or keep a clearance model. The cabinet has not chosen a network; it plans further research on the infrastructure." Both quotes are in EY, not IC-MvT. EY: "Lidstaten hebben aldus per 1 juli 2030 niet (meer) de mogelijkheid om een zogenaamd “clearance model” in te voeren en/of te behouden" [From 1 July 2030 member states can no longer introduce or keep a clearance model]. The cabinet position is in IC-MvT (focus 3). |
| P3.5 | **CLEARED WITH CHANGE** | "Format for 2030 (draft): a structured e-invoice meeting EN 16931 and a syntax on the EU list under Directive 2014/55/EU (currently UBL or UN/CEFACT CII), structured at least for the data that must be reported. Hybrid invoices (structured data plus a PDF) are allowed. No Dutch CIUS for B2B is set." Sources: IC-WV art. I A and IC-MvT (focus 3). IC-MvT: "Het is dus mogelijk om zogenoemde hybride facturen uit te reiken" [So hybrid invoices may be issued]. |
| P3.6 | **CLEARED** | IC-MvT: "Tegelijk met deze verplichting vervalt het instemmingsvereiste van de afnemer" [With this obligation, the buyer-consent requirement ends]. Also IC-MvT on the PDF (focus 3) and "De tiendaagse periode betreft kalenderdagen" [the ten days are calendar days]. |
| P4.1 | **CLEARED** | STB12 art. 35a(1) (focus 1); BD-FE. |
| P4.2 | **CLEARED WITH CHANGE** | "The KvK number is required by company law (Handelsregisterwet 2007, art. 27(1)), not by the VAT Directive; the Belastingdienst lists it among invoice requirements for businesses registered with the KvK." Sources: STB07 art. 27(1) (focus 1) and BD-FE "als u bij de KVK bent ingeschreven: uw KVK-nummer" [if you are registered with the KvK: your KvK number]. |
| P4.3 | **CLEARED** | STB12 art. 35b(1)–(2) (focus 1); BD-FM. |
| P4.4 | **CLEARED** | STB12 art. 34d(1)(a); BD-VF. |
| P4.5 | **CLEARED** | STB12 art. 35a(1)(m); BD-VERL. |
| P4.6 | **CLEARED** | STB98 art. III; BD-BEW. |
| P4.7 | **CLEARED WITH CHANGE** | "Retention 10 years for immovable property (Belastingdienst). Legal basis: art. 34a Wet OB 1968: nine years following the year in which the business started to use the property (as enacted: 'gedurende negen jaren, volgende op het jaar waarin hij het goed is gaan bezigen')." Source: STB98. BD-ADM and BD-BEW also give **10 years for supplies under the OSS Union or Import scheme**: "Hebt u gekozen voor de Unieregeling of de Invoerregeling … Dan geldt … een bewaarplicht van 10 jaar." [If you chose the Union or Import scheme, a 10-year retention duty applies to those supplies.] Consider adding this to the retention rule. |
| P4.8 | **CLEARED WITH CHANGE** | "A missing or late invoice, or missing invoice details, is a default for which an administrative penalty can be imposed under art. 67ca(1)(e) AWR (arts. 34c(1), 34e, 34g and 35a(1)–(2) Wet OB 1968)." Source: STB12 art. II. The maximum amount and the BBBB were not opened (wetten.overheid.nl). |

**Pro section:** 29 rows. 16 cleared, 13 cleared with change, 0 rejected. Both open points are settled: P1.5 (22 February 2027) and P2.4 (not established; do not claim an upload).

---

## Count

**NL verified: 67 cleared (67 O, 0 S), 23 cleared with edit, 2 rejected, 3 still not yet checked.**
- The 67 cleared include the 23 cleared with edit.
- Rejected: NL-528 and NL-529, both vendor sources.
- Not yet checked: NL-818, NL-819 and NL-820, the article numbers for rates, OSS and KOR.
- Row 45 (NL-519) rests on O, except for the start date of the lodging rate (S).
- Article wording is "as enacted" (Staatsblad 1998, 2007, 2012), because the consolidated texts on wetten.overheid.nl could not be opened.

The researcher's verdicts I overturned:
- NL-502, NL-504, NL-516, NL-526 and NL-817: NOT FOUND → cleared.
- NL-481: NOT FOUND → cleared with edit.
- changes[0] "should be S": rejected.
- The EC date "1 November 2019": rejected in favour of 18 April 2019.
- P1.6 "hotfix mandatory 14 Dec 2026": not supported.
- P3.4: both quotes are from the EY report, not the draft MvT.

## Still open / watch

1. **wetten.overheid.nl** still closes every connection. When it opens, confirm the current wording of arts. 34a ("gebruiken" vs "bezigen"), 34d, 35a, 35b and 67ca AWR. Also fill `nl.rates` (art. 9), `nl.oss` (art. 28s ff.) and `nl.smallbiz` (art. 25).
2. **Leveranciersportaal XML upload:** leveranciersportaal.rijksinkopen.nl and www.helpdesk-efactureren.nl would need to be allowed to settle it.
3. **Lodging at 21% from 1 January 2026:** the date needs an opened source, such as the Belastingplan 2025 in the Staatsblad.
4. **Consultation closes 16 December 2026.** Re-check the IC page and the bill timing ("voor de zomer van 2027") after that date.
5. **EC page:** it carries the label "UNVERIFIED" and a wrong B2G date. Do not use it as the only source for dates.

## Blocked or refused hosts (not worked around)

| Host | Result |
|---|---|
| wetten.overheid.nl | Tunnel accepted, then HTTP/2 `PROTOCOL_ERROR`. Over plain HTTP it answers 302 back to HTTPS. Still not usable. |
| repository.officiele-overheidspublicaties.nl | Proxy 403 (not on the allowed list) |
| leveranciersportaal.rijksinkopen.nl, www.helpdesk-efactureren.nl | Proxy refused the connection (not on the allowed list) |
| repository.overheid.nl (SRU) | Works, but slow; one query returned 504 |
| www.belastingdienst.nl, www.rijksoverheid.nl, www.logius.nl, www.peppolautoriteit.nl, test.peppolautoriteit.nl, www.forumstandaardisatie.nl, www.internetconsultatie.nl, zoek.officielebekendmakingen.nl, www.tweedekamer.nl, ondernemersplein.overheid.nl, docs.peppol.eu | All reachable (200) |
| www.kvk.nl | Reachable; the two guessed invoice pages returned 404 and were not needed |
