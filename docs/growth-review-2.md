# Growth review 2: product walk, benchmark and feature plan (28 November 2026)

Scope: the published build `dist/vida-guide.html` (built 27 November 2026 from commit 3754d26), walked as a VAT professional would use it; a benchmark against comparable resources; ranked feature, visual and UX recommendations for the paused launch.

Method:
- Playwright 1.63 (Chromium), file:// open of the build, 1280 x 800 and 390 x 844, light and dark (`colorScheme`), plus a reduced-motion pass. 110 screenshots of the build and 25 of HEAD (see the last point below).
- Screenshots: `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/growth2/shots/` (scratch space: copy any you want to keep into `docs/screens/`). Names: `<view>-<width>-<scheme>.png` is a full page, `fold-...` is the first screen, `job-...` is a step in a task walk.
- The build has no doctype, so a direct file:// open renders in quirks mode. Layout findings were re-checked in a copy wrapped in a standard document, as the viewer serves it; all findings below hold in both.
- No console errors and no sideways page scroll in any view at 390 px.
- The source moved on during the review, but `dist/` was not rebuilt. Two commits landed: 9298e0a (site-wide search, member-state pages and index, new visual identity, pillar strip) and b03f52f (stale library legend removed).
  - I built HEAD into scratch only (`BUILD_OUT`; no tracked file touched) and re-ran the key checks.
  - Items marked **Fixed in source** or **Partly fixed in source** no longer reproduce, or reproduce only in part, in that build. Everything else still reproduces at HEAD.
  - HEAD screenshots: `.../growth2/shots-head/` (names start with `head-`).

## A. What works well

- The promise is clear and the hero looks finished: "Every ViDA deadline, rule and law, in one place", good type pairing (Space Grotesk and Inter), and countdown cards that make time concrete (`fold-home-1280-light.png`).
- The sample invoice is the product's best idea. Numbered markers tie each field to its requirement, the Article 226 point, the EN 16931 field code and the local-language term (for example "Umsatzsteuer-Identifikationsnummer"). Desktop shows invoice and requirements side by side (`scenario-de-wholesale-nl-b2b-1280-light.png`).
- The "verified only" stance shows: "Not yet checked" states, check dates, "Official" and "Professional firm" tags in the change log, and source, confidence and last-checked lines in timeline details (`job-timeline-panel-1280-light.png`).
- Legal deep links work. `#legal-de-deadline` scrolls to the Germany card, focuses its heading and highlights the row; citations copy with a fallback field; official addresses are visible URLs (`job-deeplink-legal-de-deadline-1280-light.png`).
- Comparing EU and national law at article level is distinctive. None of the free resources in the benchmark below offers it in this form.
- The tile map is compact, readable and accessible: glyph plus colour plus legend counts, keyboard focus and descriptive labels (`job-map-hover-de-1280-light.png`).
- The timeline separates lanes, uses icons for status (not colour alone), has filters with live counts and a "Today" marker, and switches to a year list on phones (`home-390-dark.png`).
- Reduced motion is honoured (hero drift, node entrance and count-up all stop), dark mode is coherent, and the focus ring is visible (`job-focus-ring-1280-light.png`).
- Pending law is labelled honestly in the change logs: "Not yet law" for Poland and the Netherlands, "not confirmed" for Portugal (`compare-1280-light.png`, `home-1280-light.png`).
- The OSS guide asks only the questions that change the answer.

## B. Friction found

Severity: High = blocks or misleads a core task; Medium = slows it down or erodes trust; Low = polish.

### Job 1: find a country's rules

- **B1 [High] A map tile opens the wrong answer.** The map shows B2B status (Germany: "Phased in"), but clicking a tile opens Germany, Retail, Consumer (B2C), whose verdict reads "Not mandatory: no e-invoicing mandate for sales to consumers". The verdict contradicts the tile the user just clicked. `job-map-hover-de-1280-light.png`, `job-map-click-de-result-1280-light.png`. **Fixed in source:** tiles open the member-state page (`head-map-click-de-1280-light.png`).
- **B2 [High] The country guide opens on its least useful answer.** The default is Netherlands, Retail, B2C, which says "No e-invoicing mandate for sales to consumers". Reaching Germany B2B takes four select changes and a button. Changing the sector also silently overwrites a customer type already chosen. `fold-einvoicing-1280-light.png`.
- **B3 [High] Nowhere shows everything about one country.** Status by customer type, dates, checklist, law citations and changes are spread across the guide, compare, the legal library and the home change log. `einvoicing-1280-light.png`, `legal-de-1280-light.png`. **Partly fixed in source:** `#country-de` gathers B2B, B2C and B2G status, key dates, timeline steps, checked law and sources (`head-country-de-1280-light.png`). It still lacks the checklist and any calendar or share action, and Germany's sources are still two vendor pages.
- **B4 [Medium] Standard profiles are thin and checklists can look broken.** 23 of 27 countries have no national rules section. Readiness checklists exist for 8 countries, and Netherlands retail B2C shows a one-item checklist ("Keep invoices for 7 years"). `einvoicing-1280-light.png`, `scenario-pl-wholesale-pl-b2b-1280-light.png`.
- **B5 [Medium] Sources are mostly firms and vendors.** 22 of 27 B2B country results link no official source; they cite vatcalc, KPMG, VATupdate, Fonoa, Taxually and similar. Source type is not labelled. Poland's checklist cites "KSeF official guidance (Ministry of Finance)", but its source list links only KPMG and Taxually. `scenario-pl-wholesale-pl-b2b-1280-light.png`.
- **B6 [Medium] Country timelines are out of order and partly stale.** National items run to 2031, then EU items restart at 2025. The Netherlands still shows "Autumn 2026: public consultation (planned)" on 28 November. `einvoicing-1280-light.png`.

### Job 2: find a deadline

- **B7 [High] The desktop timeline hides the future.** The chart is 2,704 px wide in a 1,146 px window and opens at 2025. 7 of 27 steps are not fully visible, including all five 2030 and 2035 steps, among them the headline "1 Jul 2030: EU e-invoicing". The sideways scrollbar sits at the bottom of a 1,548 px tall region, below the fold. There are no arrows and no year jump. Empty years 2031 to 2034 take about 830 px. Year headings scroll out of view. `job-timeline-1280-light-viewport.png`, `job-timeline-scrolled-right-1280-light.png`.
- **B8 [Medium] Timeline lines clutter the chart.** Long faint edges cross lanes and boxes, one arrow runs through the "Pillar 1" label, and the Pillar 1 lane is about 300 px tall with one visible box. `job-timeline-1280-light-viewport.png`, `job-timeline-1280-dark-viewport.png`.
- **B9 [High] On phones, details open at the end of the list.** Tapping a 2025 step opens its details after the 2035 step, 3,172 px down the page. Reading three steps takes six long scrolls. The phone legend still says "time runs left to right ... solid lines are legal links", but the phone shows a vertical list with no lines. `job-timeline-panel-390-light.png`, `home-390-light.png`. Still open in source (3,171 px).
- **B10 [Medium] "Coming up" hides steps that share a date.** The 1 Jan 2027 card leads with "OSS and IOSS clarifications apply". It hides "Germany: issuing for businesses above €800,000" and Slovakia behind "and 2 more steps", which cannot be opened. `fold-home-1280-light.png`, `job-comingup-click-1280-dark.png`.
- **B11 [Medium] No date can go into a calendar.** Timeline steps, checklist deadlines and countdown cards have no calendar action. `job-timeline-panel-1280-light.png`.
- **B12 [Low] The phone list starts with 11 past steps before "Today".** `home-390-dark.png`.

### Job 3: find a law article

- **B13 [High] The legal library is a wall.** The page is 30,700 px tall on desktop and 51,000 to 55,700 px on a phone. Every card is fully expanded. 236 of 311 article rows (76%) say "Not yet checked", twice per row (article column and state column). `legal-1280-light.png`, `legal-390-light.png`, `job-deeplink-legal-pl-390-dark.png`.
- **B14 [Medium] Labels contradict themselves.** Every card wears a green "Researched" badge, including Poland, Cyprus and Greece at "0 of 11 topics checked". The legend "Chips with a hollow mark are not yet researched" is stale: no chip has one. The jump chips show codes sorted by English name (HR after BG, DE after FR, ES after SI), so scanning by code fails. `fold-legal-1280-light.png`, `job-deeplink-legal-pl-390-dark.png`. **Partly fixed in source:** the stale legend is gone (b03f52f); the 34 "Researched" badges and the chip order remain.
- **B15 [High] The article the guide cites most cannot be found.** Every sample requirement cites "Art. 226(...) VAT Directive", but Article 226 is not in the library. Searching "226", "Art. 226" or "KSeF" in Compare EU and national law returns nothing. Requirement bases do not link to the library. `job-lawcompare-search-art226-1280-light.png`, `scenario-de-wholesale-nl-b2b-1280-light.png`. Still open in source: the new header search also returns "Nothing found" for "226".
- **B16 [High] Sections disagree, which undercuts the house rule. These are for the Research Leader:**
  - **Article 222 date mapping.** The country guide verdict says "From 1 July 2030 the invoice must be ... issued within 10 days of the chargeable event" (`src/engine.js` line 75 and the EU timeline in `src/countries.js` line 22). The timeline step for the same date says which Article 222 version applies from which date "is not yet confirmed". `scenario-de-wholesale-nl-b2b-1280-light.png`, `job-timeline-panel-art222-1280-light.png`.
  - **Call-off stock.** The OSS guide states "Existing arrangements end on 30 June 2029" (`src/oss.js` line 51). The timeline data excludes call-off dates as not cleared. `oss-1280-light.png`.
  - **German invoice deadline.** The country guide gives "within six months ... Basis: Section 14(2) UStG" (`src/de.js` line 77). The library's Germany deadline row says "Not yet checked". `scenario-de-wholesale-nl-b2b-1280-light.png`, `job-deeplink-legal-de-deadline-1280-light.png`.
  - **Article 226** is shown as the basis of every requirement but was left unverified in growth verification 1.
  - **Footer date.** The footer says "Content last checked on 17 November 2026", while the change log has an entry dated 24 November 2026. `home-1280-light.png`.

### Job 4: compare countries

- **B17 [Medium] Compare opens on Retail, B2C**, so three of four columns read "Not mandatory" and "None". `compare-1280-light.png`.
- **B18 [High] "Open full result" ignores the comparison.** After comparing Wholesale B2B, "Open full result" for Poland opens Poland, Retail, B2C. `job-compare-b2b-de-fr-pl-be-1280-light.png`.
- **B19 [High] Compare does not work on a phone.** The table is 540 to 720 px wide inside a 320 px box. One country is visible, headlines are cut mid-word and nothing hints at further columns. `compare-390-dark.png`, `job-compare-b2b-390-light.png`.
- **B20 [Medium] Compare cannot be shared or traced.** The address stays `#compare`. Sources are counted ("2 sources") but not linked. "Depth: Standard profile" is internal jargon. Differences are not highlighted. `job-compare-b2b-de-fr-pl-be-1280-light.png`.

### Job 5: understand jargon

- **B21 [High] 24 specialist terms appear with no help.** They include OSS, IOSS, KSeF, SdI, DRR, EN 16931, UBL, CII, Peppol, XRechnung, ZUGFeRD, Factur-X, FatturaPA, FA(3), Plateforme Agréée, B2G, BT codes, deemed supplier, chargeable event, member state of identification and consumption state. The page has no glossary, `abbr` or tooltip; only BT codes get a one-line hint. `job-compare-b2b-de-fr-pl-be-1280-light.png`, `oss-1280-light.png`.

### Job 6: share a result

- **B22 [High] Only the country guide can be shared.** Compare, OSS, law compare and timeline steps keep no state in the address. Legal rows have deep links but no "Copy link" button. `compare-1280-light.png`, `job-timeline-panel-1280-light.png`.
- **B23 [Medium] The copy fallback gives the wrong instruction.** When the clipboard is refused, which is likely in the sandboxed viewer, the message is "Press Ctrl+C to copy", which is wrong on phones and Macs. This applies to the link, the summary and citations. `job-copylink-refused-390-light.png`, `job-copycitation-refused-390-light.png`.
- **B24 [Medium] "Copy summary" is too thin to send to a client.** It gives status, headline, format, channel and review date, with no requirements, legal basis or sources. `job-copysummary-refused-390-light.png`.
- **B25 [Low] A full-width box above every result shows the raw share address.** `fold-einvoicing-1280-light.png`.

### Job 7: use it on a phone

- **B26 [High] The sample invoice table is clipped.** The invoice content is 443 px wide inside a 356 px card; the Net column is hidden with no scroll cue. `job-invoice-table-390-wrapped-light.png`, `scenario-de-wholesale-nl-b2b-390-light.png`.
- **B27 [Medium] Tapping a numbered marker loses your place.** It jumps to the requirement list stacked below the invoice, with no way back. `scenario-de-wholesale-nl-b2b-390-light.png`.
- **B28 [Medium] Pages are very long, with no in-page navigation or "back to top".** Home is 7,180 px, a country result 6,800 to 7,150 px and the legal library over 51,000 px. `home-390-dark.png`, `legal-390-light.png`.

### Across the site: navigation, accessibility, look

- **B29 [Medium] Menus add steps and miss key tools.** Three of five top menus (Timeline, OSS / IOSS, Platform economy) are drop-downs with one item, so each costs an extra hover or click. There is no search, no "What's new" and no theme switch. The phone menu is a long list and its button does not change to "Close". `job-nav-legal-menu-1280-light.png`, `job-nav-phone-menu-390-dark.png`. **Partly fixed in source:** the header has a search field with a "/" shortcut (`head-fold-home-1280-light.png`), but four of six menus (Timeline, Countries, OSS / IOSS, Platforms) are now one-item drop-downs.
- **B30 [Medium] Page structure and keyboard paths are weak.** The country guide, compare and OSS views have no h1 (they start at h2 or h3). The document title never changes from "ViDA E-Invoicing Guide". There is no skip link. Reaching the cards below the timeline takes about 80 Tab presses, because every map tile and every step is its own tab stop. **Partly fixed in source:** every view now has an h1; the fixed document title and the missing skip link remain.
- **B31 [Medium] Dark-mode map tiles fail contrast.** White 15 px bold codes reach 3.57:1 on green, 3.52:1 on orange and 4.44:1 on grey, against a 4.5:1 minimum. Light mode passes. `home-1280-dark.png`.
- **B32 [Low] Outside the hero, the site looks the same everywhere.** The OSS result is one grey box of label and value text with plain-text sources. Verdict, compare and OSS each style status differently. Dates appear as "2026-11-17", "17 Nov 2026" and "17 November 2026" on one screen. `oss-1280-light.png`, `compare-1280-light.png`.
- **B33 [Low] The Platform economy page ignores verified material the site already holds.** It is a placeholder, while three Pillar 2 timeline steps and the checked Article 28a exist elsewhere. `platform-1280-dark.png`.

## C. Benchmark

Method limit: WebSearch only. WebFetch could not reach taxation-customs.ec.europa.eu, ec.europa.eu or kpmg.com from this session because they are not on the network allowlist. Features are as the search results describe them for the URLs listed; I did not open the pages.

| Resource | URL | Notable features | What we lack |
|---|---|---|---|
| European Commission, VAT in the Digital Age | https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en ; https://taxation-customs.ec.europa.eu/news/vat-digital-age-implementation-strategy-support-businesses-and-member-states-2025-09-24_en ; https://taxation-customs.ec.europa.eu/news/vat-digital-age-2026-work-programme-available-2026-05-22_en | Official overview of the three pillars and the roll-out to 2035; links to the legal acts and impact assessments; implementation strategy (September 2025) and 2026 work programme (May 2026) | Nothing on the Commission's implementation work (strategy, work programme, explanatory notes, technical specifications) |
| European Commission, eInvoicing Country Factsheets | https://ec.europa.eu/digital-building-blocks/sites/display/DIGITAL/eInvoicing+Country+Factsheets+for+each+Member+State+and+other+countries ; https://single-market-economy.ec.europa.eu/news/discover-2025-einvoicing-country-factsheets-2025-07-10_en | One sheet per member state (plus EEA) on legal framework, B2G/B2B/B2C, operating model, CIUS, real-time reporting; "VERIFIED" label when national representatives approved the sheet; 2025 edition added B2B legislation | Operating model, CIUS and B2G detail per country; no link from our country pages to the official sheet |
| Revenue (Ireland), ViDA and eInvoicing pages | https://www.revenue.ie/en/corporate/consultations-and-submissions/modernising-vat/einvoicing/introduction/vida/vida-implementation-timeline.aspx ; https://www.revenue.ie/en/corporate/consultations-and-submissions/modernising-vat/einvoicing/software-providers/index.aspx | National ViDA timeline, implementation phases, a dedicated page for software providers (EN 16931-1, Peppol, digital reporting) | Starting points by role (for example software vendors); links to each member state's official e-invoicing hub |
| IBFD Tax Research Platform and ViDA dossier; Blue J with IBFD | https://www.ibfd.org/tax-research-platform ; https://research.ibfd.org/home/content/vat-digital-age-vida ; https://www.ibfd.org/news/blue-j-and-ibfd-unveil-ai-platform-instant-cross-border-tax-research | Country surveys up to in-depth country analyses; ViDA dossier with commentary; conversational AI over IBFD content, which Blue J says answers with inline citations and a source list; paid | Expert commentary and Q&A. Our edge: free, a check date on each fact, official addresses |
| EY global e-invoicing developments tracker | https://www.ey.com/en_gl/technical/tax-guides/e-invoicing-developments-tracker ; https://taxnews.ey.com/news/2026-1952-eys-global-einvoicing-developments-tracker-30-september-2026 | Status table per jurisdiction for B2G, B2B and B2C plus a "horizon scanning" column; frequent dated editions (described as weekly) with a PDF | One matrix of all 27 by B2B, B2C and B2G with the next step and an "as of" date |
| KPMG e-invoicing and digital reporting global tracker | https://kpmg.com/xx/en/our-insights/ai-and-technology/kpmg-electronic-invoicing-and-digital-reporting-global-tracker.html ; https://kpmg.com/us/en/capabilities-services/tax-services/indirect-tax/e-invoicing-and-digital-reporting-services.html | Monitoring of developments worldwide; a country-by-country developments timeline (PDF); KPMG US materials describe a regularly updated e-invoicing calendar of developments | Calendar view and calendar export |
| Sovos regulatory analysis, mandates page, TaxScapes, Taxapedia | https://sovos.com/blog/pagetypes/mandates ; https://sovos.com/sovos-taxscapes/q1-2026/ ; https://sovos.com/taxapedia | Dated updates filterable by topic, region and year; mandates page stated "as of" a date; quarterly digest (Q1 2026: 152 European updates across 15 countries); a reference library | A filterable what's-new feed and a periodic digest |
| EDICOM | https://edicomgroup.com/global-compliance ; https://edicomgroup.com/einvoicing-europe | Global e-invoicing map by country status; compliance calendar of key dates and enforcement deadlines with personalised alerts; country pages | Personal alerts and a deadline calendar |
| ONESOURCE Pagero (Thomson Reuters) | https://europe.thomsonreuters.com/solutions/onesource/e-invoicing/europe ; https://pagero.github.io/country-compliance | Described as a regulatory atlas with country overviews, country compliance reports and a compliance monitor for updates; 80+ countries | A printable "country report" and a change monitor |
| Avalara VATlive | https://www.avalara.com/eu/en/learn/guides/digitisation-of-tax-reporting/e-invoicing-global-tracker.html ; https://www.avalara.com/vatlive/en/global-e-invoicing-guides.html ; https://www.avalara.com/vatlive/en/about-us/newsletter.html | Country-by-country tracker with reporting format, basis and implementation-date columns; country guides; EMEA newsletter | Newsletter or digest; a one-line "format, basis, date" summary per country |
| vatcalc | https://www.vatcalc.com/global/live-vat-gst-transaction-e-invoicing-global-tracker/ ; https://www.vatcalc.com/eu/eu-vat-in-the-digital-age-vida-timetable-update/ | Live global tracker; ViDA timetable; newsletter. The search results showed dates that differ between its own pages | Newsletter. Our edge: one checked date per fact |
| VATupdate | https://www.vatupdate.com/2026/10/28/vida-implementation-single-eu-vat-registration-in-the-member-states/ ; https://www.vatupdate.com/2026/06/15/vida-implementation-platform-economy-in-the-member-states/ ; https://www.vatupdate.com/wp-content/uploads/2026/10/2026-10-03-Einvoicing-newsletter.pdf ; https://www.vatupdate.com/2023/07/24/e-invoicing-glossary-all-terms-you-must-know | ViDA implementation trackers by member state (single VAT registration, platform economy), for example counts of states with a bill and with no draft; weekly e-invoicing newsletter; country profiles; glossary; podcasts. Its trackers corrected a transposition deadline between editions | ViDA transposition status per member state; weekly digest; glossary |
| Forvis Mazars ViDA e-invoicing regulations hub | https://www.forvismazars.com/pl/en/insights/blog/articles-opinions/vida-e-invoicing-regulations-hub | EU-level view plus country implementation details; shows where national rules go beyond the EU baseline; country pages; e-invoicing cheat sheet | A per-country "national extras versus the EU baseline" summary (our law compare covers checked articles only) |
| Fonoa | https://fonoa.com/products/e-invoicing ; https://www.fonoa.com/resources/blog/e-invoicing-glossary-all-terms-you-must-know | Country guides with e-invoicing and digital reporting sections; e-invoicing glossary | Glossary |
| E-invoice validators (ecosio, Mediaatelier, easybill) | https://ecosio.com/en/peppol-e-invoice-xml-document-validator/ ; https://www.mediaatelier.com/en-BE/Tools/EInvoiceValidator/ ; https://www.easybill.de/en/e-invoice-validator/ | Free checks of UBL and CII, Peppol BIS, XRechnung, ZUGFeRD/Factur-X; Mediaatelier checks in the browser against XSD and business rules; KoSIT named as the XRechnung reference | Any check of an invoice against the requirements we show (our UBL sample says it was not validated) |
| OpenPeppol | https://peppol.org/members/peppol-authorities/ ; https://peppol.org/learn-more/country-profiles/france/ | List of Peppol Authorities; country profiles for about 20 countries | The Peppol Authority and network facts for each member state |
| EU Taxes in Europe Database and Your Europe | https://taxation-customs.ec.europa.eu/vat-rates_en ; https://www.europa.eu/youreurope/business/taxation/vat/vat-rules-rates | Official VAT rates by member state; the Taxes in Europe Database filters by product category (data supplied by member states, not a legal reference) | Rates beyond our 8 product categories: link out rather than rebuild |
| AI tax research (CoCounsel Tax) | https://tax.thomsonreuters.com/en/products/cocounsel-tax.html | AI research over Checkpoint and government sources with full citations; paid | Q&A, worth doing only if it is grounded in our verified data |

What would make the ViDA Guide distinctive:
1. **Verified, or it says so.** Show a check date and source type on every fact, with official addresses. The Commission labels whole factsheets; trackers give tables without provenance; vendors sell. None of the free resources benchmarked shows verification per fact.
2. **The scenario engine.** A sample invoice with numbered requirements tied to Article 226, EN 16931 and national fields. Extend it to "what changes on this invoice on 1 January 2027 or 1 July 2030".
3. **Article-level comparison of EU and national law.** It is unique once Article 226 and the deadline rows are checked.
4. **A verified ViDA transposition tracker** built on official gazettes and parliaments. Demand is proven by VATupdate's trackers; their corrections between editions show the value of verification.
5. **A free, vendor-neutral deadline calendar feed** of verified dates.

## D. Feature recommendations

Ranked by value to VAT professionals against effort. Effort: S = up to 2 builder days; M = 3 to 10 days; L = more than 2 weeks or a new research stream. "+R" means the Research team must verify content first.

| # | Feature | Why it matters | Effort | Before launch? |
|---|---|---|---|---|
| 1 | Journey fixes: "Open full result" keeps the compared sector and customer; B2B wholesale as the default in guide and compare, and the sector no longer overwrites the customer; "Coming up" lists every step on its date; phone timeline details open inline; copy fallback text by platform; honest badges and phone legend; one date format; footer date from the data | Fixes B2, B9, B10, B14, B17, B18, B23 and B32 (B1 is already fixed in source): the moments where the site contradicts itself or stalls | S | Yes |
| 2 | Member-state pages: rebuild `dist/` and finish them. They landed in source (9298e0a) but are not in the published build | "Everything about Germany" is the most common question, and the page now exists (`head-country-de-1280-light.png`). Still missing: the readiness checklist, recent changes, calendar and share actions, sources grouped with official first, and a button into that country's B2B guide scenario (B3) | S to M | Yes |
| 3 | Site-wide search: rebuild and finish. It landed in source but is not in the published build | It already finds native names, EL, KSeF, Peppol, deadline rows and the 2030 steps. Still missing: an honest answer for "226" and "Art. 226" (today "Nothing found"), glossary entries, and a full-screen sheet on phones (B15) | S | Yes |
| 4 | Trust layer: a "How we check" page; one verification stamp component ("Checked 18 Nov 2026, Official source" or "Not yet checked"); sources grouped Official, Professional firm, Vendor or news, official first; "No official source linked yet" flag; a "Suggest a correction" link per item | Trust is the product's edge (C). Exposes B5 and B16 instead of hiding them | S, +R | Yes |
| 5 | Add to calendar on every ISO-dated item. Google Calendar and Outlook.com links work in the sandbox. Add an .ics file on the static site, through the viewer's `downloads` capability where granted, and a subscribable `calendar.ics` built by `scripts/build-site.js` | Deadlines drive the work (B11). A calendar subscription doubles as a passive change alert | S | Yes |
| 6 | Accessibility and navigation pass: a document title per view (every view has an h1 in source); skip link; one tab stop each for map and timeline (arrow keys inside, as the timeline already supports); dark-mode tile contrast; the four one-item menus become plain links; phone legend; focus on the result heading after "Show requirements" | B29, B30 and B31; also a public-sector buyer requirement | S | Yes |
| 7 | Shareable state everywhere: hashes for compare, OSS, law compare and timeline steps; a "Copy link" button on legal rows and hub sections; a summary with requirements, basis, sources and check date; `navigator.share` on phones where allowed | Advisers forward results to clients and colleagues (B22, B24) | S to M | Yes |
| 8 | What's new: one dated feed of country changes, new timeline steps and library checks, filtered by country, topic and source type, with "new since your last visit" kept in localStorage behind try/catch; Atom feed on the static site | Gives professionals a reason to return each week (benchmark: Sovos, VATupdate, Avalara) | M | Yes |
| 9 | Glossary with jargon tooltips: 25 to 30 core terms with definitions sourced to the Directive, EN 16931 or official pages; a term button opens a popover (a bottom sheet on phones); `#glossary` and `#glossary-<id>` pages; search already expects glossary data | In-house teams and software vendors meet 24 unexplained terms (B21) | M, +R | Yes (core set) |
| 10 | Legal library clean-up: cards collapsed to a summary with a progress meter; checked rows first; unchecked topics grouped in one line; honest badges; chips ordered by code; requirement "Basis" lines link to checked rows | Turns a 51,000 px wall into a scannable index (B13, B14, B15) | S to M | Yes |
| 11 | Phone pass for the core tools: compare as one card per country (or a country switcher); invoice lines stacked below 520 px; a numbered marker opens a bottom sheet; OSS questions as a stepper; sticky section chips and "back to top" on long pages | Phone use is a core job, and compare and the sample invoice fail at 390 px today (B19, B26, B27, B28) | M | Yes |
| 12 | Timeline that opens on today: year ruler with "Earlier", "Today" and "Later" controls; empty years collapsed; edges only for the hovered or selected step; phone list opens at "Today" with past steps collapsed | B7, B8, B9 and B12; the 2030 step must be one click away | M | Yes |
| 13 | Starting points by role: adviser, in-house tax, software vendor, platform operator. Each is a curated page of dates, tools, checklists and law (vendor: EN 16931, UBL, CIUS, Peppol, national formats; platform: Article 28a and the 2028 to 2030 dates) | Orientation for first visits; Revenue Ireland runs a software-provider page | S (curation) | Yes (three roles; platform role once Pillar 2 content exists) |
| 14 | Job-based start on home ("Find a country's rules", "Find a deadline", "Find a law article", "Compare countries") and a first-visit hint strip that can be dismissed | Onboarding without a tour; maps to the tasks tested here | S | Yes |
| 15 | All-27 status matrix (B2B, B2C and B2G status, next dated step), sortable and filterable, as a view of the member-state index that is now in source | The EY and Avalara format, with our check dates | S | Yes |
| 16 | Platform economy page built from verified pieces now: the three Pillar 2 steps, Article 28a, member state options. The full guide comes later | Removes a dead end (B33) | S now, L later (+R) | Yes (verified pieces) |
| 17 | Official links per country: the tax authority's e-invoicing page, the Commission factsheet, the Peppol Authority where one exists, rates in the Taxes in Europe Database | The primary sources professionals expect (C) | S, +R | Yes, once checked |
| 18 | Readiness checklists v2: EU-level ViDA checklists by role (1 Jan 2027 OSS/IOSS changes, 1 Jul 2028 single VAT registration and platforms, 1 Jul 2030 e-invoicing and digital reporting); more countries; a progress count; a "pending change" flag when a change-log entry affects an item (Poland penalties) | High value but research-heavy (B4) | M to L, +R | Later (presentation fixes now) |
| 19 | "What changes on date X": compare a scenario today, at 1 Jan 2027 and at 1 Jul 2030; a map "as of" switch (Today, 2027, 2028, 2030) | Distinctive; needs status-by-date data in structured form | M | Later |
| 20 | ViDA transposition tracker: status per member state against the Article 2, 3 and 5 deadlines, with official gazette or parliament links | Distinctive and timely (Article 2 transposition is due 31 Dec 2026) | L, +R | Later (start the research now) |
| 21 | Watchlist and alerts: follow countries or topics. In the claude.ai viewer use `db` and `user` (signed-in viewers); on the static site use the Atom and calendar feeds; email digest later | Pushes changes to people | M to L | Later |
| 22 | Invoice checker: paste or pick a UBL file, read it in the browser with no upload, and mark which numbered requirements are present or missing for the chosen scenario. Never says "valid"; links to official validators (KoSIT for XRechnung) | Useful to software vendors and in-house teams; full EN 16931 rule validation is out of scope | M (presence check); L (business rules) | Later |
| 23 | AI "Ask the guide", grounded: answers only from verified items (member-state data, checked law rows, timeline steps, glossary), shown as the cited items' own text with check dates; dates and numbers come from the data, not the model; "not covered yet" otherwise. Only where the claude.ai viewer grants `sample` (hidden on the static site and login version until a server exists). Ship after a 50-question test set reaches 100% valid citations | Saves time, but accuracy beats novelty; worth it only once search, member-state pages and glossary exist to ground it | M (viewer); L (server) | Later |
| 24 | Open data on the static site: JSON of the timeline, statuses and checked citations | Vendors and in-house tools reuse it; builds links to the site | S to M | Later |
| 25 | Static site fixes: country pages link to that country's member-state page or scenario, not the site root (`scripts/build-site.js`, the "Open the interactive guide" link, from code reading); a social preview image | Search-engine visitors land on the right place | S | Before public launch |

## E. Visual and UX recommendations

All of these keep to the constraints. Styling uses classes only (no style attributes); computed positions use CSSOM as the timeline already does; icons are inline SVG with `currentColor`; there are no new external requests. Each view must work in light, dark and reduced motion, and at 390 px with no sideways scroll.

### E1. One visual system
- **One set of status colour tokens** (`--st-mandatory`, `--st-phased`, `--st-planned`, `--st-ondemand`, `--st-voluntary`, `--st-proposed`), used by map tiles, verdict cards, compare cells, timeline badges and hub pills. Pair each token with one SVG icon from the timeline set: tick, clock, split arrow, dashed circle, pause. Today each section styles status its own way (`compare-1280-light.png`, `oss-1280-light.png`).
- **One verification stamp component** with two states only: "Checked 18 Nov 2026 · Official source" and "Not yet checked". Use it in requirements, rules, timeline, OSS, compare, library and hub.
- **One date format:** "17 Nov 2026" in tables and "17 November 2026" in sentences. Use `font-variant-numeric: tabular-nums` for dates and amounts. Never ISO in the UI (B32).
- **Section identity:** a small line icon and an eyebrow label per section ("COUNTRY GUIDE · GERMANY"). Icons: calendar (timeline), document (e-invoicing), map pin (member states), arrows between flags (OSS), people and building (platforms), scales (law). A light lane-tinted header band on cards breaks the all-white look without new colours.
- **Type:** h1 32/40 desktop and 26/32 phone; body 16/26 with a 70ch measure for long text (the OSS result runs edge to edge at 1280 px); labels 13/20.

### E2. Header and navigation (`job-nav-legal-menu-1280-light.png`, `job-nav-phone-menu-390-dark.png`, `head-fold-home-1280-light.png`)
- **Desktop:** Timeline (link), Countries (link to the member-state index), E-invoicing (menu: Country guide, Compare, Product VAT), OSS / IOSS (link), Platforms (link with "Soon"), Legal library (menu), then the search field already in source (`/` shortcut) and "What's new" with a count of items since the last visit.
- **Phone:** a search icon beside "Menu"; the menu becomes a full-height sheet with search on top; the button reads "Close" while open.

### E3. Home (`fold-home-1280-light.png`, `head-home-1280-light.png`)
- **Hero:** keep the new navy design from source but cut its height by about a third. Replace the static numbers (27, 3, 2030, 34) with live, verified ones computed from the data: "6 member states mandate B2B today", "N steps in the next 90 days", "Last update 24 Nov 2026", "75 article references checked". Put four job chips under the search.
- **Coming up:** one card per date listing every step, each opening its step, with "Add to calendar" on the card (B10). This is still "and 2 more steps" in source.
- **Order:** Coming up, role starting points (four cards with icons), pillar strip, map, timeline, What's new (latest five, "See all"). The source already dropped the duplicate section cards.

### E4. Map (`job-map-hover-de-1280-light.png`, `home-390-dark.png`)
- **Tiles:** code, SVG status icon, and the year of the next dated step in small text ("DE ◐ 27"). A tile opens the member-state page.
- **Preview card:** on hover or focus, anchor a card beside the tile (name, B2B headline, next date, "Open Germany"). On touch, the first tap shows the preview and the second opens the page, replacing the caption at the bottom (B1).
- **Dark mode:** dark ink `#0f131b` on the mandatory and phased tiles (5.2:1 and 5.3:1); darken voluntary to about `#5a6680` with white (5.8:1); add a 1 px lighter outline. Re-run the contrast test from the 18 November review (B31).
- **Later:** an "as of" switch (Today, 1 Jan 2027, 1 Jan 2028, 1 Jul 2030) once status-by-date data exists.

### E5. Timeline (`job-timeline-1280-light-viewport.png`, `job-timeline-scrolled-right-1280-light.png`, `job-timeline-panel-390-light.png`)
- **Desktop navigation:**
  - On load, place "Today" a third of the way in.
  - Add a year ruler that sticks to the top of the chart region: years are buttons and the current window is highlighted. Add "Earlier", "Today" and "Later" buttons.
  - Collapse runs of empty years into one 48 px "2031 to 2034" gap.
- **Desktop edges:** hide all edges by default. Draw only the edges of the hovered or selected step, and keep the "Leads to" list in the panel (B8).
- **Desktop columns:** add a compact "Earlier steps (11)" column toggle so 2025 and 2026 history can shrink.
- **Phone:**
  - Start with a "Today" divider at the top. Show upcoming steps first; past steps sit in a collapsed "Earlier steps (11)" group.
  - A tap expands the details under the step as an accordion; reuse the panel markup.
  - The legend reads "Steps are listed by date. Tap a step for details." (B9, B12)

### E6. Country guide (`fold-einvoicing-1280-light.png`, `scenario-de-wholesale-nl-b2b-1280-light.png`, `scenario-de-wholesale-nl-b2b-390-light.png`)
- **Heading and selector:** an h1 summary, "Germany → Netherlands · Wholesale · B2B", with the status pill. After the first result, collapse the selector into a summary bar with "Change" (sticky on desktop). Changing a select marks the old result as outdated until it is re-run.
- **Verdict card:** large status icon and colour band. Key facts: Format, Channel, From (date), Sources ("3 sources, 1 official"). Show the verification stamp.
- **In-page navigation:** a chip bar for Verdict, Checklist, Sample invoice, Rules, Dates and Sources, sticky on phones (B28).
- **Invoice on phones:** below 520 px, invoice lines become stacked rows (description, then quantity x price, VAT and net). A tapped marker opens a bottom sheet with the requirement and "Next" and "Previous", instead of jumping down the page (B26, B27).
- **Dates and sources:** one chronological list tagged "EU" or with the country code. Past "planned" items are flagged "Date passed: being checked". Sources are grouped by type, official first.
- **Sharing:** replace the always-visible address box with one "Share" button that opens a popover holding the link, "Copy" and "Copy summary" (B25).

### E7. Compare (`compare-1280-light.png`, `job-compare-b2b-390-light.png`)
- **Desktop:** B2B by default. Status cells take the status colour and icon. Add a "Show differences only" toggle. The row header column and the country headers are sticky.
- **Phone:** one card per country with the same rows, or two columns with a country switcher and "1 of 4" counter. Do not use a 720 px table in a 320 px box (B19).
- **Links:** "Open full result" carries the compared sector and customer. Sources expand to links.

### E8. OSS / IOSS (`oss-1280-light.png`, `oss-390-light.png`)
- **Result:** a verdict card like the country guide, with "Union OSS" large and three key facts in a row (who accounts, where to register, when to file and pay). Details sit below in a disclosure. Sources are links.
- **Questions on phones:** a stepper, one question per screen, with the answer summary building at the top.
- **Upcoming changes:** a small vertical mini-timeline with status icons and calendar actions.

### E9. Legal library and law compare (`legal-1280-light.png`, `job-deeplink-legal-pl-390-dark.png`, `job-lawcompare-search-art226-1280-light.png`)
- **Card summary:** name, code, main act citation, a progress meter ("2 of 11 checked") and "Show articles". Use `details` and `summary` (no script needed, CSP-safe), opened automatically by a deep link.
- **Rows:** checked rows first, then one line: "Not yet checked: Invoice content, Simplified invoices, ... (9)". Remove the duplicate "Not yet checked" cell. Drop the "Researched" badge, or rename it to "Main act identified".
- **Chips:** show "DE Germany" on desktop and codes only on phones, ordered by code. The stale legend is already gone in source.
- **Law compare:** an empty search suggests what is searchable (topics and checked acts) and links "not yet checked" topics to "Suggest a source".

### E10. Motion, dark mode, accessibility
- **Motion:** add a short fade (120 ms) on view change and on expanding details, both off under reduced motion. Run the count-up once per session. Let the hero drift run one cycle, not forever.
- **Keyboard:** each widget is one tab stop with arrow keys inside (map tiles in grid order; the timeline already has arrows). Add a skip link. Give every view its own document title ("Germany B2B · Country guide · ViDA Guide"); the h1s are already in source. Use a 44 px minimum touch target (map tiles are exactly 44 px; keep them there).
- **Copy fallback text** by platform: "Press Ctrl+C", "Press Cmd+C" or "Tap and hold, then Copy" (B23).

## F. Top 8 to build now, in order

1. **Journey fixes and quick accessibility wins (S).**
   - "Open full result" keeps the compared sector and customer.
   - B2B wholesale is the default in the guide and compare; changing the sector no longer overwrites the customer.
   - "Coming up" lists every step on its date.
   - Phone timeline details open inline.
   - Platform-aware copy fallback; honest library badges; phone legend; one date format; footer date from the data.
   - Document title per view; skip link; dark-mode tile contrast; the four one-item menus become links.

   Done when B2, B9, B10, B14, B17, B18, B23, B29, B30 and B31 no longer reproduce at 390 and 1280 px in both themes.
2. **Ship and finish the member-state pages and search (S to M).**
   - Rebuild `dist/` so the source fixes reach the published page (map tile target, h1s, search, member-state pages, new look).
   - Member-state page: add the readiness checklist, recent changes, calendar and share actions, sources grouped with official first, and a button into that country's B2B guide scenario.
   - Search: an honest answer for "226" (the requirement view plus a "not yet checked" library note); a full-screen sheet on phones.

   Done when "everything about Germany" takes one click from home, the map or search, and each of the seven tasks in section B can start from search.
3. **Trust layer and legal library clean-up (S to M, plus Research).**
   - Product: a "How we check" page, the verification stamp component, sources grouped by type (official first), "Suggest a correction".
   - Legal library (D10): cards collapsed to a summary with a progress meter, checked rows first, unchecked topics in one line, honest badges, chips ordered by code.
   - Research: resolve the B16 contradictions (Article 222 mapping, call-off stock, German deadline, Article 226) and B5 (official source per country).
4. **Dates you can act on (S to M).**
   - "Add to calendar" (Google and Outlook links everywhere; .ics where allowed) and a `calendar.ics` feed on the static site.
   - Timeline opens at today, with the year ruler, edges only on focus and collapsed empty years.

   Done when the 1 Jul 2030 step is one click from load on desktop.
5. **Share everything (S to M).** Hashes for compare, OSS, law compare and timeline steps; "Copy link" on legal rows and member-state sections; a richer summary with requirements, basis, sources and check date. Done when any screen can be reopened from a pasted link.
6. **Phone pass for the core tools (M).** Compare as cards; invoice lines stacked so the Net column shows; marker bottom sheet; OSS stepper; sticky section chips. Done when compare, the sample invoice and OSS work at 390 px with no hidden columns and no long jumps (B19, B26, B27, B28).
7. **What's new (M).** One feed of dated changes with filters and "new since your last visit"; a header count; an Atom feed on the static site.
8. **Glossary with tooltips (M, plus Research).** The 24 terms found in B21 first, each defined from a cited official source with a check date; tooltips on first use per view; fills the glossary slot the search already has.

Next, once these ship: role starting points and job-based start (D13, D14); the all-27 matrix and official links per country (D15, D17); the Platform economy page from verified pieces (D16); research for the transposition tracker (D20); readiness checklists v2 (D18); then the grounded AI assistant (D23) and the invoice checker (D22).
