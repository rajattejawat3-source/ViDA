# Growth Leader verification 3: official links per member state (29 November 2026)

Scope: independent re-check of docs/research-round-7-official-links.md (92 links: 91 country rows plus the shared Commission hub), the two side findings, the COO's 17 profiles without an official source (coo-operations-1.md C1) and the six timeline nodes without a source (C6).

Method and limits
- WebSearch only, restricted to the official domains of each country and to ec.europa.eu. No page was opened: WebFetch fails for these hosts, and nothing was done to get around a block.
- A link is **CLEARED** only when the exact URL (or the same page ID) appeared in an official search result with the title shown, and the result's extract matches the report's description.
- "Seen" below means a search result, type S. Quotes are search extracts. S-p marks a paraphrased extract.
- All checks dated 2026-11-29. Every cleared link is type 'O'. Open each link once before shipping, because no page was opened directly.

Counts
- Links: 59 CLEARED, 15 CLEARED WITH EDIT, 18 REJECTED (of 92).
- 9 replacement or additional official links were found and cleared (marked "new" in section 1).
- First link chosen for all 27 countries.
- Side findings: (a) CLEARED, a shippable fact; (b) confirmed stale, and it does not change our cleared Spanish dates.
- Profile support (17): 11 SUPPORTED, 5 PARTLY SUPPORTED (DK, EE, FI, MT, RO: headline supported, one date not addressed or contradicted), 1 NOT ADDRESSED (CY). Two timeline dates are CONTRADICTED by the official link: DK "Nov 2028" and EE "2027 (planned): general B2B mandate".
- Timeline nodes (6): 6 now have a cleared official source; es-2027 needs a text edit.

---

## 1. Cleared links per country (paste-ready)

`first: true` marks the one link to show first as "the official source". The order after the first link is a suggestion.

```js
AT: [
  { title: 'e-Rechnung (Unternehmensserviceportal)', url: 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung.html', type: 'O', first: true },
  { title: 'e-Rechnung an die öffentliche Verwaltung (USP)', url: 'https://www.usp.gv.at/themen/steuern-finanzen/umsatzsteuer-ueberblick/weitere-informationen-zur-umsatzsteuer/vorsteuerabzug-und-rechnung/e-rechnung-an-die-oeffentliche-verwaltung.html', type: 'O' },
  { title: 'eInvoicing in Austria (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108876/eInvoicing+in+Austria', type: 'O' },
],
BE: [
  { title: 'Structured electronic invoices between companies are compulsory since 2026 (FPS Finance)', url: 'https://einvoice.belgium.be/en/article/structured-electronic-invoices-between-companies-are-compulsory-2026', type: 'O', first: true },
  { title: 'General questions on the B2B obligation (FPS Finance FAQ)', url: 'https://einvoice.belgium.be/en/FAQ/general-questions-b2b', type: 'O' }, // EDIT: do not cite it for "BOSA is the Peppol Authority" (not seen)
  { title: 'eInvoicing in Belgium (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108877/eInvoicing+in+Belgium', type: 'O' },
],
BG: [
  { title: 'Фактуриране (Национална агенция за приходите)', url: '<NRA URL exactly as in the report>', type: 'O', first: true }, // EDIT: portal URL with a session token; replace with a stable address when opened
  { title: 'eInvoicing in Bulgaria (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/wikis/display/DIGITAL/eInvoicing+in+Bulgaria', type: 'O' }, // EDIT: URL seen; the /pages/467108878 form was not seen
],
HR: [
  { title: 'eRačun (Porezna uprava)', url: 'https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun', type: 'O', first: true },
  { title: 'PEPPOL: cross-border e-invoice exchange (Fina, state agency access point; not the Peppol Authority)', url: 'https://www.fina.hr/digitalizacija-poslovanja/e-racun/peppol-prekogranicna-razmjena-e-racuna', type: 'O' }, // EDIT: description
  { title: 'eInvoicing in Croatia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108879/eInvoicing+in+Croatia', type: 'O' },
],
CY: [
  { title: 'eInvoicing in Cyprus (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing+in+Cyprus', type: 'O', first: true },
  { title: 'VAT Guide: Fill in your VAT Return (Tax Department, 2024)', url: 'https://www.mof.gov.cy/mof/tax/taxdep.nsf/All/EE922E632FCBE26EC2258B71002576D0/$file/ENG-%20%CE%9F%CE%B4%CE%B7%CE%B3%CF%8C%CF%82%20%CE%A6%CE%A0%CE%91.pdf?OpenElement=', type: 'O' }, // EDIT: URL and title as seen (the report's doc ID was not seen; the guide is dated 2024, not 2020)
],
CZ: [
  { title: '2025 Czechia eInvoicing Country Sheet (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/881983570/2025+Czechia+2025+eInvoicing+Country+Sheet', type: 'O', first: true },
  { title: 'eInvoicing in Czech Republic (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/pages/viewpage.action?pageId=905219569', type: 'O' }, // new
  { title: 'Elektronická fakturace: základní informace (Ministerstvo financí)', url: 'https://mfcr.cz/cs/verejny-sektor/elektronicka-fakturace/zakladni-informace', type: 'O' },
  { title: 'Informace GFŘ k fakturaci (2013 guidance)', url: 'https://financnisprava.gov.cz/assets/cs/prilohy/d-seznam-dani/2013_Informace_GFR_k_fakturaci.PDF', type: 'O' }, // EDIT: label it as 2013 guidance
],
DK: [
  { title: 'eInvoicing in Denmark (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108882/eInvoicing+in+Denmark', type: 'O', first: true },
  { title: 'E-fakturering bliver den nye fælles måde at fakturere (Erhvervsstyrelsen)', url: 'https://erhvervsstyrelsen.dk/e-fakturering-bliver-den-nye-faelles-maade-fakturere', type: 'O' }, // new: replaces the rejected ERST page
  { title: 'Strategi for dokumentstandard for e-faktura i Nemhandel (ERST, consultation note, March 2026)', url: 'https://nemhandel.dk/sites/default/files/2026-03/Dokumentstrategi_h%C3%B8ringsnotat_ERST_040326_alirodocs-a_WA.pdf', type: 'O' },
],
EE: [
  { title: 'Issuance of invoices (Estonian Tax and Customs Board)', url: 'https://www.emta.ee/en/business-client/taxes-and-payment/value-added-tax/vat-accounting-and-invoices/issuance-invoices', type: 'O', first: true },
  { title: 'eInvoicing in Estonia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108883/eInvoicing+in+Estonia', type: 'O' },
],
FI: [
  { title: 'eInvoicing in Finland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108884/eInvoicing+in+Finland', type: 'O', first: true },
  { title: 'Peppol Authority (State Treasury)', url: 'https://www.valtiokonttori.fi/en/services/public-administration-services/the-state-treasury-is-the-finnish-peppol-authority/', type: 'O' },
  { title: 'Invoicing the state (State Treasury)', url: 'https://www.valtiokonttori.fi/en/services/government-e-invoices/invoicing-the-state/', type: 'O' }, // new: replaces the rejected page
],
FR: [
  { title: 'Je découvre la facturation électronique (impots.gouv.fr)', url: 'https://www.impots.gouv.fr/professionnel/je-decouvre-la-facturation-electronique', type: 'O', first: true }, // EDIT: the report's "je-passe" page was not seen
  { title: 'Réforme de la facturation électronique: documents de référence (DGFiP)', url: 'https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/facturation-electronique_documentation-juridique.pdf', type: 'O' },
  { title: 'Décret n° 2026-677 du 27 juillet 2026 relatif à la généralisation de la facturation électronique (Légifrance)', url: 'https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000054499487', type: 'O' }, // new
  { title: 'eInvoicing in France (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108885/eInvoicing+in+France', type: 'O' },
],
DE: [
  { title: 'Fragen und Antworten zur Einführung der obligatorischen E-Rechnung (BMF)', url: 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html', type: 'O', first: true },
  { title: 'BMF-Schreiben vom 15. Oktober 2026: obligatorische elektronische Rechnung', url: 'https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf?__blob=publicationFile', type: 'O' }, // EDIT: do not call it the "third" letter; PDF address as seen
  { title: '§ 27 UStG, Allgemeine Übergangsvorschriften (gesetze-im-internet.de)', url: 'https://www.gesetze-im-internet.de/ustg_1980/__27.html', type: 'O' }, // new
  { title: 'Peppol Authority Deutschland: FAQ (KoSIT)', url: 'https://xeinkauf.de/peppol/faq/', type: 'O' },
  { title: 'eInvoicing in Germany (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108886/eInvoicing+in+Germany', type: 'O' },
],
GR: [
  { title: 'ΑΑΔΕ Δελτίο Τύπου 30/09/2026 (new deadlines for mandatory e-invoicing)', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf', type: 'O', first: true },
  { title: 'Mandatory electronic invoicing: frequently asked questions (AADE)', url: 'https://www.aade.gr/en/mandatory-electronic-invoicing-digital-goods-movement-documents-frequently-asked-questions-answers', type: 'O' }, // new
  { title: 'eInvoicing in Greece (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108887/eInvoicing+in+Greece', type: 'O' },
],
HU: [
  { title: 'NAV Online Számla', url: 'https://onlineszamla.nav.gov.hu/', type: 'O', first: true },
  { title: 'Kérdések és válaszok a számlaadat-szolgáltatási kötelezettségről (NAV)', url: 'https://onlineszamla.nav.gov.hu/kerdesek_es_valaszok', type: 'O' },
  { title: 'eInvoicing in Hungary (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108888/eInvoicing+in+Hungary', type: 'O' },
],
IE: [
  { title: 'VAT Modernisation: Implementation of eInvoicing in Ireland (Revenue, 2026)', url: 'https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf', type: 'O', first: true },
  { title: 'Peppol (Revenue): Revenue intends to become the Peppol Authority from 1 January 2027', url: 'https://www.revenue.ie/en/corporate/consultations-and-submissions/modernising-vat/einvoicing/peppol/index.aspx', type: 'O' }, // EDIT: "intends", not "is"
  { title: 'eInvoicing and public bodies (Office of Government Procurement, Peppol Authority until the handover)', url: 'https://ogp.gov.ie/einvoicing/einvoicing-and-public-bodies/', type: 'O' },
  { title: 'eInvoicing in Ireland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108889/eInvoicing+in+Ireland', type: 'O' },
],
IT: [
  { title: "La fattura elettronica e i servizi gratuiti dell'Agenzia (guida, dicembre 2025)", url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/guida_fattura_elettronica_dicembre_2025', type: 'O', first: true },
  { title: 'Specifiche tecniche versione 1.10, utilizzabili dall’11 gennaio 2027 (Agenzia delle Entrate)', url: 'https://www.agenziaentrate.gov.it/portale/specifiche-tecniche-versione-1.10-utilizzabili-dall-11-gennaio-2027', type: 'O' }, // new: the scheda page
  { title: 'Allegato A: specifiche tecniche vers. 1.10', url: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/allegato-a-specifiche-tecniche-vers-1-10', type: 'O' },
  { title: 'PEPPOL Authority: About us (AgID)', url: 'https://peppol.agid.gov.it/en/about-us/', type: 'O' },
  { title: 'eInvoicing in Italy (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108890/eInvoicing+in+Italy', type: 'O' },
],
LV: [
  { title: 'E-rēķini (Valsts ieņēmumu dienests)', url: 'https://www.vid.gov.lv/lv/e-rekini', type: 'O', first: true },
  { title: 'E-rēķinu noformēšanas vadlīnijas (VID, 30.09.2026)', url: 'https://www.vid.gov.lv/lv/media/35808/download', type: 'O' }, // EDIT: URL as seen
  { title: 'eInvoicing in Latvia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108891/eInvoicing+in+Latvia', type: 'O' },
],
LT: [
  { title: 'eInvoicing in Lithuania (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108892/eInvoicing+in+Lithuania', type: 'O', first: true },
  { title: 'Elektroninės sąskaitos faktūros paslauga (VMI)', url: 'https://www.vmi.lt/evmi/elektronines-saskaitos-fakturos-paslauga', type: 'O' },
],
LU: [
  { title: 'Submission of a draft law on e-invoicing between businesses (bill 8815, eFacturation)', url: 'https://efacturation.public.lu/en/actualites/depot-dun-projet-de-loi-sur-la-facturation-electronique-entre-entreprises.html', type: 'O', first: true }, // EDIT: English URL seen
  { title: 'Dossier parlementaire 8815 (Chambre des Députés)', url: 'https://www.chd.lu/fr/dossier/8815', type: 'O' }, // new
  { title: 'eInvoicing in Luxembourg (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108893/eInvoicing+in+Luxembourg', type: 'O' },
],
MT: [
  { title: 'e-Invoicing (Ministry for Finance)', url: 'https://finance.gov.mt/resources/einvoicing/', type: 'O', first: true },
  { title: 'eInvoicing in Malta (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108894/eInvoicing+in+Malta', type: 'O' }, // the report's wikis/display URL was also seen
],
NL: [
  { title: 'Kabinet kiest voor invoering e-facturatie en rapportage voor bedrijven (Rijksoverheid, 11 september 2026)', url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven', type: 'O', first: true }, // new
  { title: 'Internetconsultatie e-facturatie en digitale btw-rapportage', url: 'https://www.internetconsultatie.nl/efactuur/b1', type: 'O' },
  { title: 'E-factureren: hoe werkt het (Logius)', url: 'https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/e-factureren/hoe-werkt-het', type: 'O' },
  { title: 'Peppol: wie doet wat (Logius, for the Nederlandse Peppol Autoriteit)', url: 'https://www.logius.nl/onze-dienstverlening/gegevensuitwisseling/peppol/wie-doet-wat-voor', type: 'O' },
  { title: 'eInvoicing in The Netherlands (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108895/eInvoicing+in+The+Netherlands', type: 'O' },
],
PL: [
  { title: 'Podstawy prawne oraz kluczowe terminy (KSeF, Ministerstwo Finansów)', url: 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/', type: 'O', first: true },
  { title: 'eInvoicing in Poland (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108896/eInvoicing+in+Poland', type: 'O' }, // EDIT: current version describes KSeF from 1 Feb 2026; the wikis/display copy is outdated
],
PT: [
  { title: 'eSPap: SPFin Fatura Eletrónica', url: 'https://www.espap.gov.pt/spfin/Paginas/spfin.aspx', type: 'O', first: true },
  { title: 'eInvoicing in Portugal (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108897/eInvoicing+in+Portugal', type: 'O' },
],
RO: [
  { title: 'eInvoicing in Romania (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108898/eInvoicing+in+Romania', type: 'O', first: true },
  { title: 'Sistemul național privind factura electronică RO e-Factura (Ministerul Finanțelor)', url: 'https://mfinante.gov.ro/static/10/eFactura/PrezentareE-factura.pdf', type: 'O' },
  { title: 'OUG nr. 120/2021 (RO e-Factura), original text (ANAF)', url: 'https://static.anaf.ro/static/10/Anaf/legislatie/OUG_120_2021.pdf', type: 'O' }, // EDIT: original text, amended many times since
  { title: 'Codul fiscal (Portal Legislativ)', url: 'https://legislatie.just.ro/Public/DetaliiDocument/171282', type: 'O' },
],
SK: [
  { title: 'eFaktúra (Finančná správa)', url: 'https://www.financnasprava.sk/sk/podnikatelia/dane/dan-z-pridanej-hodnoty/e-faktura', type: 'O', first: true },
  { title: 'Najčastejšie otázky a odpovede k eFaktúre (FAQ, 20.11.2026)', url: 'https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf', type: 'O' },
  { title: 'eInvoicing in Slovakia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108899/eInvoicing+in+Slovakia', type: 'O' },
],
SI: [
  { title: 'eInvoicing in Slovenia (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108900/eInvoicing+in+Slovenia', type: 'O', first: true },
  { title: 'E-invoicing of budget users (gov.si, UJP)', url: 'https://www.gov.si/en/registries/services/e-invoicing-of-budget-users/', type: 'O' },
  { title: 'Koristni napotki pri izmenjavi e-računov (UJP)', url: 'https://www.gov.si/assets/organi-v-sestavi/UJP/datoteke/teme-projekti/e-racun/koristni-napotki-pri-izmenjavi-eracunov.pdf', type: 'O' }, // note: 60 vs 100 e-invoices/year conflict between UJP pages; do not quote the limit
],
ES: [
  { title: 'Calendario de implantación de la factura electrónica (Agencia Tributaria)', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html', type: 'O', first: true },
  { title: 'eInvoicing in Spain (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108901/eInvoicing+in+Spain', type: 'O' }, // EDIT: still shows superseded VERI*FACTU 2027 dates; label "B2G (FACe) overview"
],
SE: [
  { title: 'eInvoicing in Sweden (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108902/eInvoicing+in+Sweden', type: 'O', first: true },
  { title: 'Information to providers: electronic orders and invoices (Skatteverket)', url: 'https://skatteverket.se/servicelankar/otherlanguages/inenglishengelska/informationtoproviderselectronicordersandinvoices.4.7eada0316ed67d728240f4.html', type: 'O' }, // EDIT: URL as seen ("inenglishengelska")
],
// Shared hub (CLEARED): '2026 eInvoicing Country factsheets', https://ec.europa.eu/digital-building-blocks/sites/spaces/einvoicingCFS/pages/956171270/2026+eInvoicing+Country+factsheets
```

Why each first link was chosen: national tax or finance pages come first where they state the current status. The Commission page comes first where no cleared national page covers the B2B status: CY, CZ, DK, FI, LT, RO, SI and SE. NL leads with the government decision, the most authoritative statement of the 2030 plan.

---

## 2. Rejected

| Country | Link | Reason |
|---|---|---|
| AT | RIS e-Rechnungsverordnung (Gesetzesnummer 20008167) | URL not seen; only the ordinance's citation (BGBl. II Nr. 505/2012) was seen |
| AT | 2026 Austria country sheet (956171272) | URL not seen; use the DIGITAL country page |
| BE | BOSA service catalogue | Not seen; no official extract showed "BOSA ... Peppol authority since March 2016" |
| HR | Zakon o PDV-u, NN 73/2013 | Carry-over, not re-seen, and it is the original 2013 text, not the current consolidation |
| CZ | e-Sbírka 235/2004, version 1.1.2024 to 31.12.2024 | Not seen, and it is a past version |
| DK | ERST "nye krav til registrerede bogføringssystemer ... effektiv og sikker e-fakturering" | URL not seen; replaced by the cleared ERST page in section 1 |
| EE | fin.ee "Nõuded raamatupidamise korraldamiseks ..." | Not seen |
| EE | fin.ee "E-arved" | Not seen |
| FI | Valtiokonttori "e-invoicing-fast-and-safe" | URL and the Section 4 quote not seen; replaced by "Invoicing the state" |
| FR | Légifrance CGI art. 289 (LEGIARTI000048827413) | Carry-over, not re-seen |
| GR | GSIS "e-Public Procurements invoice Providers" | Not seen |
| LT | VMI "Prekių tiekimo ... (78-1, 79, 82, 105, 109 str.)" | Exact URL not seen (its title appeared only inside another page's extract) |
| LT | e-seimas VAT Law TAIS.163423 | Carry-over, not re-seen |
| LU | efacturation.public.lu "Secteur public" | Not seen |
| PL | KSeF "Zakres obowiązkowego KSeF" | Not seen |
| PT | Decreto-Lei 28/2019 (Portal das Finanças PDF) | Not seen |
| SE | Skatteverket "Momslagens regler om fakturering" | Carry-over, not re-seen |
| SE | DIGG "Regler för e-handel och e-faktura" | Not seen. Two extracts state that DIGG is Sweden's Peppol authority, but no dedicated page was cleared. |

Still missing: main VAT act links for BE, BG, CY, CZ (current), FR, HR, LT and SE. Peppol Authority pages are cleared only for DE, FI, IE, IT and NL.

---

## 3. Side findings

**(a) SdI technical specifications 1.10: CLEARED, shippable.**
- The Agenzia delle Entrate page title reads "Specifiche tecniche versione 1.10 utilizzabili dall'11 gennaio 2027" (S).
- The extracts say version 1.10 was published on 20 November 2026 and is usable from 11 January 2027, with backward compatibility guaranteed. It updates the legal references to D.Lgs 10/2026 (in force 1 January 2027) and adds regime RF21. Version 1.9.1 dates from 31 March 2026 (S-p, from the 1.10 changelog).
- 1.9.1 therefore stays current until 11 January 2027.
- it.js timeline, add: `{ date: '20 Nov 2026', text: 'FatturaPA technical specifications version 1.10 published, usable from 11 January 2027.' }`.
- Keep the 1.9.1 line, but change "15 May 2026 ... in use" to "in use until 1.10 applies". The 15 May date was not re-checked.
- Do not ship RF21 or the D.Lgs 10/2026 detail until the PDF is opened.

**(b) Commission Spain page: CONFIRMED stale; no effect on our dates.**
- The Commission's Spain page extract says the VERI*FACTU-linked requirements "now start on 1 January 2027 ... and 1 July 2027".
- The AEAT nota informativa (S-q: "deberán tener adaptados sus SIF antes del 6 de octubre de 2028") and BOE-A-2026-24701 (RDL 43/2026, in force 26/11/2026) supersede that.
- Our cleared Spanish dates stand: VERI*FACTU before 6 October 2028; B2B e-invoicing 6 October 2027 above €8 million and 6 October 2028 for the rest.
- Label the Commission page as a B2G (FACe) overview, and never quote its VERI*FACTU dates.

**Corrections to growth-verification-2:**
- The Rijksoverheid news of 11 September 2026 confirms the Dutch KOR exemption: KOR businesses with turnover up to €20,000 a year are exempt from e-invoicing and reporting, also after July 2030 (S-q). This can now be added to nl.js. Growth verification 2 had held it back.
- The State Treasury notes a planned transfer of Finland's Peppol Authority to PRH (headline only, not cleared).

---

## 4. Profile support table (the 17 profiles without an official source)

| Country | App headline / dates | Verdict | Supporting or contradicting snippet (cleared link) |
|---|---|---|---|
| AT | No B2B mandate; B2G for federal suppliers since 1 Jan 2014 | SUPPORTED | EC: "There are no current Business-to-Business (B2B) or Business-to-Consumer (B2C) eInvoicing mandates." USP: "Vertragspartnerinnen/Vertragspartner des Bundes ... sind seit 1. Jänner 2014 verpflichtet" |
| CY | No B2B mandate, no date announced | NOT ADDRESSED | EC Cyprus extract covers B2G only ("Receiving eInvoices is mandatory for central public bodies"; strategy postponed); no extract on B2B. Keep "not yet checked against an official source". |
| CZ | No B2B mandate; no domestic date before 2030 | SUPPORTED | EC 2025 sheet: "no current B2B or B2C eInvoicing mandates" (the "no date" part is not addressed) |
| DK | No B2B obligation; bookkeeping systems must handle e-invoices; "Nov 2028 (planned): NemHandel BIS 4 mandatory" | PARTLY SUPPORTED, date CONTRADICTED | EC: B2G mandatory since 2005, no B2B mandate. ERST strategy: "Overgangen til Nemhandel BIS 4 sker i løbet af 2028-2029" and "forventes fuldt gennemført medio 2029". Replace the date with "2028 to 2029 (planned): move from OIOUBL to Nemhandel BIS 4, expected complete mid-2029". |
| EE | No mandate; buyer can require e-invoices since 1 Jul 2025; "2027 (planned): general B2B mandate" | PARTLY SUPPORTED, 2027 item CONTRADICTED | EC (current): "Since July 2025 the new universal regime, based on 'buyer's choice' principle, applies"; the 2027 plan it names is "a real-time VAT reporting system ... planned to go live 2027", not a B2B mandate. Remove "2027 (planned): General B2B mandate". The B2G 1 Jul 2019 date is not addressed in my extracts. |
| FI | Customer may demand an e-invoice since 1 Apr 2020; no mandate | PARTLY SUPPORTED | EC: "no B2B or B2C mandate"; companies above EUR 10,000 turnover "are entitled to request eInvoices"; the 1 Apr 2020 date is not addressed (EC gives 1 April 2019 for central government receipt) |
| FR | Started 1 Sep 2026; completes 1 Sep 2027 | SUPPORTED | impots.gouv.fr/economie.gouv.fr: reception for all and issuance for large companies and ETI from 1 September 2026; "obligation d'émettre ... PME et micro-entreprises" from 1 September 2027 |
| GR | Large businesses since 2 Mar 2026; others since 2 Nov 2026; transition to 31 Jan 2027 | SUPPORTED | AADE FAQ: "mandatory as of 02.03.2026"; AADE 30/09/2026: second period moved to 2/11/2026, "Από 2/11/2026 έως 31/1/2027" |
| HU | No general mandate; real-time reporting since 2018, all invoices 2021; energy Jul 2025 | SUPPORTED | EC: no general B2B/B2C mandate; real-time reporting since 2018, extended in 2021; "sector-specific electronic invoicing requirements apply in the electricity and natural gas sectors". The 1 Jul 2025 date appears only in the 2025 EC sheet (S-p). |
| IT | Mandatory through SdI for domestic B2B | SUPPORTED | EC Italy: "all Italian VAT-registered businesses are required to issue and transmit electronic invoices for B2B and B2C transactions via the Sistema di Interscambio (SDI)" since 1 January 2019 |
| LV | B2B mandatory 1 Jan 2028; voluntary until then | SUPPORTED | VID: "līdz 31.12.2027 – brīvprātīgi; no 01.01.2028 – obligāti" |
| LU | No B2B mandate; bill would phase in from 2028; bill 8815 filed 30 Jul 2026 | SUPPORTED | eFacturation/Chambre: bill 8815 filed 30 July 2026; receipt from 1 January 2028, issuing from 1 July 2028 (large and medium) and 1 January 2029 (all) |
| MT | No domestic B2B mandate; "10 Mar 2026 ViDA measures enacted" | PARTLY SUPPORTED | EC Malta: "There are no current B2B or B2C eInvoicing mandates" (2024 sheet); MFIN: no legal requirement to e-invoice public bodies. The 10 Mar 2026 item is NOT ADDRESSED: mark it not yet checked. |
| RO | Mandatory via RO e-Factura for B2B; dates 2022 to 2026 | PARTLY SUPPORTED | EC: B2G 1 Jul 2022, B2B from 1 Jan 2024, B2C January 2025; MF guide: "de la 01.07.2024" invoices go through the national system; 5 working days to transmit. "Upload deadline changed to 5 working days on 1 Jan 2026" is NOT ADDRESSED (the period is seen, the change date is not). |
| SK | B2B e-invoicing and reporting mandatory 1 Jan 2027 | SUPPORTED | Finančná správa: "Od 1. januára 2027 musia eFaktúry v tuzemských transakciách vystavovať tuzemskí platitelia DPH"; transitional scope to 30 June 2030 |
| SI | B2B mandatory 1 Jan 2028; B2G since 2015 | SUPPORTED | EC Slovenia: B2G "mandatory since 2015"; new Act "sets mandatory B2B eInvoicing from 1 January 2028" |
| SE | No B2B mandate; inquiry appointed 5 Feb 2026 | SUPPORTED | EC Sweden: "There is no B2B mandate yet. A government inquiry opened in February 2026" (S-p; the exact day is not in the extract) |

Ship guidance:
- SUPPORTED: attach the first link from section 1 and set type O.
- PARTLY SUPPORTED: ship the supported headline with the official link, and fix or mark "not yet checked" on the dates listed. DK and EE need text changes.
- NOT ADDRESSED (CY): keep the professional source with a "not yet checked against an official source" label (COO decision D3 (a)).

---

## 5. Timeline nodes without sources

| Node | Verdict | Cleared source (paste into `source`) |
|---|---|---|
| pl-2026 | CLEARED | `{ label: 'KSeF: podstawy prawne oraz kluczowe terminy (Ministerstwo Finansów)', url: 'https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/podstawy-prawne-oraz-kluczowe-terminy/', type: 'O', conf: 'high' }`. S-q: issuing "od 1 lutego 2026 r." for 2024 sales above PLN 200 million and "od 1 kwietnia 2026 r." for the others. The smallest taxpayers' 1 January 2027 date is S-p from MF training material: medium. |
| gr-2026 | CLEARED | `{ label: 'AADE press release, 30 September 2026', url: 'https://www.aade.gr/sites/default/files/2026-09/dt_30.09.2026.pdf', type: 'O', conf: 'high' }` plus the AADE FAQ ("mandatory as of 02.03.2026") |
| de-2027 | CLEARED | `{ label: 'BMF: Fragen und Antworten zur E-Rechnung', url: 'https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html', type: 'O', conf: 'high' }`. S-q: the transition extends "bei einem Vorjahresumsatz des Rechnungsausstellers bis 800.000 Euro noch bis zum Ablauf des Jahres 2027"; § 27(38) UStG, previous-calendar-year turnover. |
| de-2028 | CLEARED | Same BMF FAQ, plus https://www.gesetze-im-internet.de/ustg_1980/__27.html. The transition ends at the end of 2027 (S-p). |
| es-2027 | CLEARED WITH EDIT | `{ label: 'Agencia Tributaria: calendario de implantación', url: 'https://sede.agenciatributaria.gob.es/Sede/iva/factura-electronica/calendario-implantacion.html', type: 'O', conf: 'high' }`. New text: "Businesses with a volume of operations above €8 million must issue, send and receive B2B e-invoices from 6 October 2027; all other businesses from 6 October 2028. The dates run from the entry into force of Order HAC/1028/2026 on 6 October 2026." Remove "Under Royal Decree 238/2026": RD 238/2026 was not seen this round and was unverified in verification 1. |
| nl-2030 | CLEARED | `{ label: 'Rijksoverheid: Kabinet kiest voor invoering e-facturatie en rapportage voor bedrijven (11 September 2026)', url: 'https://www.rijksoverheid.nl/actueel/nieuws/2026/09/11/kabinet-kiest-voor-invoering-e-facturatie-en-rapportage-voor-bedrijven', type: 'O', conf: 'high' }`. S-q: "elektronisch factureren (per 1 juli 2030) en rapportage (per 1 juli 2031)". |

All six nodes can keep their "checked" stamp once these sources are attached. Use `checked: '2026-11-29'`. es-2027 also needs the text edit above.
