# COO operations report 1: product review, spot-check sheet, operating model and launch plan (29 November 2026)

Author: COO (head of operations). Status: for the owner's decision; no code, data, tests or README were changed.

Scope and method
- Read: README.md; docs/growth-review-2.md, research-round-6.md, growth-verification-1.md and -2.md, review-2026-11-18.md and the headers of every other research note; src/, public/, scripts/, server.js, test/ and .github/workflows/pages.yml (read only).
- Ran: `node --test` (116 of 116 pass); read-only Node queries over src/ data (sources per profile, checked rows in legal.js, timeline nodes without a source); the live keeper scheduled task's settings and last run.
- Walked `dist/vida-guide.html` (built 29 Nov 08:21) with Playwright: 12 views at 1280 px light and 390 px dark. Screenshots and measurements are in `/tmp/claude-0/-home-user-vida/e7b52d1a-affb-5e05-8e9f-8c3e6395eac3/scratchpad/coo/` (`<view>-<width>-<scheme>.png`, `walk.json`). The scratchpad is temporary: copy any you want to keep into `docs/screens/`.
- No web searches were made. Facts in section 2 are taken from the verification reports, not re-checked here.

Headline: the product is strong and the tests are green. The main launch risks are not about features. (1) The site promises more verification than the records show. (2) Every "checked" fact rests on a search-engine extract that no person has opened. (3) Nothing is prepared for 1 January 2027, when about a dozen stored statuses and sentences go out of date. (4) Users have no way to report an error.

---

## 1. Product review: areas of improvement

Priority: **P0** = before launch; **P1** = within a month; **P2** = later. Items already in Phase 1 are listed only where the way they are scoped carries a risk (marked "Phase 1 scope risk").

### 1.1 Content quality and accuracy risk

| # | Problem | Evidence | Impact | Owner | Pri |
|---|---|---|---|---|---|
| C1 | **The public "How we check" page promises more than the records support.** It says vendor blogs are "never the only proof for a date, a threshold" and that "only items that pass both steps are published". But 17 of 27 country profiles link no official source at all (AT, CY, CZ, DK, EE, FI, FR, GR, HU, IT, LV, LU, MT, RO, SK, SI, SE). Italy, a "full profile", cites three firm and blog sites only. | `how-we-check-1280-light.png`; `src/others.js`, `src/it.js` `sources` (Node query of `getCountry().sources`) | Misleading users and the owner's professional reputation; a liability argument if someone relies on it | Research + Growth (facts); CTO (labels) | P0 |
| C2 | **Phase 1 scope risk: "official links for the 22 profiles".** Adding a link does not verify the headline, dates and thresholds that came from vendors. | Same as C1 | A vendor-sourced date would look officially sourced | Research → Growth: re-verify each profile's headline, dates and thresholds against the new link; anything not re-verified is labelled "Professional/vendor source, not yet checked against an official source" | P0 |
| C3 | **Part of the verification record is missing.** Growth reports exist only for 18 Nov (timeline, EU law, national law batch 1) and 28 Nov (round 6). There is no saved verification for research rounds 3 to 5, the OSS/IOSS research, or national law batches 2 and 3. Yet `src/legal.js` shows 69 rows as "checked 2026-11-18" across 27 jurisdictions (for example EE 4, LV 4, PT 4, SE 4, SI 4). GV1 refers to "an earlier OSS verification" that is not in `docs/`. | `git log -- docs`; Node count of `legal.js` ENTRIES topics by `checked` date | A fact cannot be traced back to who checked it, against which source, on which day | Growth: rebuild a verification ledger (one row per shipped fact: id, file/object, URL, type S/O, verifier, date). Rows that cannot be traced revert to "Not yet checked". | P0 |
| C4 | **"Checked" means "seen in a search extract".** No team member has opened EUR-Lex or the Commission pages (blocked in the research environment). The label says "Compared with the source on that date". | GV1 and GV2 method notes; research-round-6 "Blocked" | Silent errors in quoted wording, article numbers and dates | Owner or human reviewer: work through the section 2 sheet. CTO: change the label wording until the sheet is done. Owner decision D8: open network access for Research. | P0 |
| C5 | **Review dates are stale and hard-coded.** Every profile has `lastReviewed: 2026-11-17`, although ES, BE, NL, IE, SK, HR, PL, BG, EE and DE changed on 25 to 28 Nov. The footer "Content last checked on 17 November 2026" is a literal in `public/render.js` lines 516 and 759. | `country-de-1280-light.png` ("Last reviewed 17 Nov 2026"); footer in every view (`walk.json`) | Users cannot tell what is current. Contradicts the change log. | CTO/Builder: derive dates from the data. Growth: set the date per profile. | P0 |
| C6 | **Six timeline steps carry a "checked" stamp but have no source:** `pl-2026`, `gr-2026`, `de-2027`, `de-2028`, `es-2027`, `nl-2030`. `de-2027` and `es-2027` are on the home "Coming up" cards. GV1 listed RD 238/2026 (behind `es-2027`) as UNVERIFIED. | `src/timeline.js` (Node query: `source === null`); `home-1280-light.png` | The most visible dates are the least traceable | Research → Growth: official source per node, or render as not yet checked | P0 |
| C7 | **Nothing handles the 1 January 2027 cut-over.** Statuses are stored, not computed: 18 nodes say `upcoming`, including `rc-qrm-expiry` (31 Dec), `clarifications-2027`, `de-2027` and `sk-2027`. Text such as "Until 31 December 2026 any supplier may still issue paper invoices" (`src/de.js` line 22) and "applies until 31 December 2026" (`src/glossary.js` line 48, `src/legal.js` line 42, `src/timeline.js` line 65) goes stale. The Arts 199a/199b extension may or may not be adopted by then. | `src/timeline.js` status counts; grep for "31 December 2026" | On 1 Jan the guide is wrong in a dozen places on the day professionals check it most | CTO: a cut-over release prepared by 18 Dec. Research: outcome of the 199a/199b extension, PL, SK and ES RDL validation by 21 Dec. Owner: approval by 23 Dec. Publish on 1 Jan. Add a test that fails when an `upcoming` node's date is before the build date. | P0 |
| C8 | **Standard VAT rates have no source or check date.** The `EU` table in `src/countries.js` feeds every sample invoice. The OSS guide marks DK, SK and RO "not source-checked" (`src/oss.js` line 9), but the e-invoicing sample does not. | `src/countries.js` lines 8 to 16; review-2026-11-18 "Known gaps" | A wrong rate on a sample invoice is the most visible possible error | Research → Growth: 27 rates against TEDB and national sources, with a check date; mark unchecked rates in the samples | P0 |
| C9 | **The EN 16931 field codes on the sample invoice were never verified.** BT-1, BT-2, BT-72, BT-27/BG-5, BT-31, BT-44/BG-8, BT-48, BT-129/153, BT-146, BT-119/152, BT-116, BT-117/110 and BT-120/121 appear in no verification report; only the BT concept is cleared (glossary). | `src/engine.js` lines 133 to 145; no match in GV1 or GV2 | The flagship feature could teach a wrong mapping to software vendors | Growth, with a human holding EN 16931-1 | P1 |
| C10 | **Two different BMF letters are cited for Germany:** `de.js` cites the letter of 15 Oct 2026 (file `2026-10-15-obligatorische-elektronische-rechnung.pdf`); `glossary.js` line 91 cites 15 Oct 2025 (file `2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf`). GV1 left "2025 versus 2026" open. Both letters may exist. | grep `BMF_Schreiben` | A wrong date for a key German source | Human spot-check (section 2, item 33) | P0 (via sheet) |
| C11 | **The static country pages drop all trust labels.** `scripts/build-site.js` `countryPage()` prints headline, details, dates and sources with no check stamp, no source type and no "not yet checked" marker. Every page's sitemap `lastmod` is the build day. | `scripts/build-site.js` lines 63 to 80 and 99 | Search visitors land on the page that shows the least provenance | CTO/Builder | P0 (before public launch) |
| C12 | **Phase 1 scope risk: the 27-state status table** will show statuses that, for 17 countries, come from vendor sources. It needs a source-type and check-date column. Glossary pop-ups must use only the 30 cleared terms (GV2 rejects "chargeable event", "call-off stock" and others). | C1; GV2 section 4 | The table would make unverified statuses look authoritative | CTO/Builder; Growth signs off the table | P0 |
| C13 | Readiness checklists exist for 8 countries only; standard profiles have no national rules (B4 in growth-review-2). | growth-review-2 B4 | Thin pages for 19 countries | Research (+Growth) | P2 |

### 1.2 User experience

| # | Problem | Evidence | Impact | Owner | Pri |
|---|---|---|---|---|---|
| U1 | **Users cannot report an error.** There is no "Suggest a correction" link, contact or address anywhere (no `mailto`, form or issue link in `public/`). | grep of `public/` | Errors found by users never reach us; the incident process has no intake | Owner (choose the channel, D10); Builder (link on every item) | P0 |
| U2 | **Phase 1 scope risk: "phone polish".** It must include compare on a phone (B19: one column visible in a 320 px box) and the clipped invoice table (B26: Net column hidden). These are High-severity findings in growth-review-2 and are not named in Phase 1. | growth-review-2 B19, B26; `compare-390-dark.png`, `einvoicing-390-dark.png` | Two core tools fail at 390 px | CTO/Builder; Growth accepts at 390 px | P0 |
| U3 | Pages are long on phones: home 8,935 px, country guide 8,342 px, member states 4,677 px at 390 px. | `walk.json` | Hard to find things on a phone | Builder (in-page chips, back to top) | P1 |
| U4 | The legal library is still mostly "Not yet checked" rows; the D10 clean-up (collapsed cards, checked rows first) is not in Phase 1. | growth-review-2 B13, B14; `legal-390-dark.png` | Looks unfinished to first visitors | Builder | P1 |
| U5 | Compare, OSS and law compare keep no state in the address; "Copy summary" is too thin for a client (B22, B24). | growth-review-2 | Advisers cannot forward results | Builder | P1 |

### 1.3 Performance

| # | Problem | Evidence | Impact | Owner | Pri |
|---|---|---|---|---|---|
| F1 | The page is one 463 KB HTML file with all data inline, and it grows with every research round. There is no size budget. | `wc -c dist/vida-guide.html` | Slow first load on mobile as content grows | CTO: size budget test (for example 600 KB) | P2 |
| F2 | The published page loads three font families from Google (2 hosts, render-blocking stylesheet). | `walk.json` `hosts-1280` | Slower first paint; privacy (S1) | CTO | P0 (with S1) |

### 1.4 Accessibility

| # | Problem | Evidence | Impact | Owner | Pri |
|---|---|---|---|---|---|
| A1 | The published file has no doctype, so it renders in quirks mode (`document.compatMode` is "BackCompat" in every view). | `walk.json` | Layout can differ by browser; accessibility tools assume standards mode | CTO (check how the artifact viewer wraps it; the static site already adds a doctype) | P1 |
| A2 | There is no automated accessibility check in CI and no screen-reader test with a person. | `.github/workflows/pages.yml` runs tests and the build only | Regressions go unseen; public-sector users expect it | CTO: axe check in the test run (dev only). Human tester: one NVDA or VoiceOver pass before launch. | P1 |
| A3 | There is no accessibility statement. | No page | Expected by public-sector readers | Owner + Builder | P2 |

### 1.5 Security and privacy

| # | Problem | Evidence | Impact | Owner | Pri |
|---|---|---|---|---|---|
| S1 | **The published page sends every visitor's IP address to Google Fonts.** The static site build strips the font link for this reason (`build-site.js` line 24), but `dist/vida-guide.html` keeps it. EU data-protection authorities and courts have treated Google-hosted fonts loaded without consent as a GDPR issue. | `walk.json` (fonts.googleapis.com, fonts.gstatic.com) | Privacy complaint risk; the Phase 1 privacy notice would have to disclose it | CTO: self-host or use system fonts in both builds (D6) | P0 |
| S2 | **Phase 1 scope risk: the privacy notice** must cover what the site really does: localStorage for checklist ticks and "last visit" (`public/render.js` line 68, `public/updates.js` line 63); the host's server logs (GitHub Pages or claude.ai); Google Fonts if kept; and no cookies and no analytics. The disclaimer must match the "How we check" wording (C1, C4). | as cited | A notice that does not match the site is itself a compliance problem | Owner + legal reviewer (human); Builder | P0 |
| S3 | **The owner's full name is in every footer**, in the static site's meta description (`build-site.js` line 16), in the README, and in the default GitHub Pages address (personal account name). | footer in `walk.json`; `scripts/build-site.js` lines 11 and 16 | Personal exposure; also the question of a legal notice (imprint) | Owner (D2) | P0 |
| S4 | The static site has no Content-Security-Policy. GitHub Pages cannot set headers, so it needs a meta CSP with script hashes. | `scripts/build-site.js` `shell()` and `home` | Weaker defence if a data string ever escapes | CTO | P1 |
| S5 | The login version (not hosted) has these issues. (a) Sign-in reveals whether an email exists: no hash is computed for an unknown email. (b) Throttling is per IP only, with no `trust proxy`, so behind a proxy all users share one IP. (c) There is no password change or reset. (d) Its CSP blocks the Google fonts the page asks for. | `server.js` lines 43 to 77; `src/db.js` | Matters only if it is hosted | CTO, after D7 | P2 |
| S6 | Dependencies are not checked: no `npm audit` and no Dependabot. There is one runtime dependency (express 5). | `package.json`, workflow | Low today | CTO | P2 |

### 1.6 Maintainability

| # | Problem | Evidence | Impact | Owner | Pri |
|---|---|---|---|---|---|
| M1 | Facts carry inconsistent metadata. Some have `checked` and `source {type, conf}`, some only `checked`, profiles only `lastReviewed`, and the standard rates nothing. Tests cannot enforce "no fact without a source". | `src/timeline.js`, `src/legal.js`, `src/others.js`, `src/countries.js` | The house rule depends on memory | CTO: one per-fact provenance shape (`checked`, `sourceType` S/O/P, `url`, `ledgerId`) plus a test that every rendered fact has one | P1 |
| M2 | The README is stale. It says Platform economy is a placeholder and omits the timeline, legal library, glossary, search, member-state pages and `build:site`. | `README.md` | New agents start from a wrong picture | Builder (after owner OK) | P1 |
| M3 | Official links are never checked for reachability (also noted 18 Nov). | review-2026-11-18 "Known gaps" | Dead official links erode trust | CTO: monthly link check in CI | P1 |
| M4 | Review evidence lives in temporary scratch folders (growth2 shots, these shots). `docs/screens/` holds 13 images from 27 Nov. | growth-review-2 method | Evidence is lost when scratch space is cleaned | COO: per-review evidence folder rule | P2 |
| M5 | There are 13 local branches (team-updates-1 to 8, builder-a, law-compare, launch-site, live-keeper-2026-11-27). | `git branch -a` | Confusion about what is merged | CTO: prune merged branches after owner OK | P2 |

### 1.7 Operations

| # | Problem | Evidence | Impact | Owner | Pri |
|---|---|---|---|---|---|
| O1 | **The live keeper bypasses the two-person rule.** Its prompt lets one agent research, judge and edit `src/` (step 3) with no Growth check. | Scheduled task "ViDA Guide live keeper", step 3 | Unverified content can reach a branch the owner then merges | COO: rewrite the keeper prompt so it proposes changes and Growth verifies them before any data change (D9) | P0 |
| O2 | **The keeper's watch list is out of date.** It was set on 18 Nov. It misses the ES RDL 43/2026 validation by Congress (C23), the Arts 199a/199b extension before 31 Dec (C7), the BE bill DOC 56 1846 (D3), the NL consultation closing 16 Dec, the BG bill (C16), the PL Senate and President steps (C14; Senate deadline 5 Dec), the Commission implementing acts (C5), the EN 16931 reference decision (C6), PT publication (C15) and SK print 1454 (C17). | Scheduled task prompt step 2; research-round-6 section C | Changes are missed during the busiest month | COO (D9) | P0 (next run Mon 30 Nov 10:17 UTC) |
| O3 | **The keeper's last run (23 Nov) took 27 seconds.** That is too short for `npm ci`, the tests, the build and a Playwright check, so the health check probably did not run. It still reported "succeeded". | Scheduled task `last_run` (10:17:40 to 10:18:06) | False assurance | CTO: read that run's transcript; COO: require the report to quote the test count and build hash | P0 |
| O4 | The owner is the only human and the only approver, with no fallback when the owner is away. | Working rules | A wrong date could stay live for days | Owner (D5) | P0 |
| O5 | There is no single list of open legal items (research C1 to C27, GV2 "not cleared"), each with an owner and a re-check date. | research-round-6 section C; GV2 section 2 | Items fall through between rounds | COO: an open-items register (`docs/open-items.md`, one row per item) | P1 |

---

## 2. Human spot-check sheet for launch

The sheet lists every shipped fact that rests only on a search extract (type S, which is every item in GV1 and GV2) or that Growth asked to spot-check (marked **GS**). Order: imminent dates first, then other dates and thresholds, then wording and article numbers, then national citations. For each item, open the URL, find the passage, and fill in Result: **OK**, **Wrong** (write the correct text and the URL used) or **Not found**. One "Wrong" on items 1 to 30 is a launch blocker. Estimate: 6 to 8 hours for a VAT professional.

| # | Fact as shown in the app | Where it appears | Official URL to open | What to confirm | Result |
|---|---|---|---|---|---|
| 1 | Optional reverse charge (Art 199a) and QRM (Art 199b) apply until 31 Dec 2026; the Commission announced an extension that is not adopted | timeline `rc-qrm-expiry` (home "Coming up", 32 days); legal `eu-vat-dir.reverse`; glossary "QRM" | https://eur-lex.europa.eu/eli/dir/2022/890/oj ; https://data.consilium.europa.eu/doc/document/ST-14648-2026-INIT/en/pdf | "until 31 December 2026" for both articles; **also whether an extension was adopted after 19 Oct 2026** | |
| 2 | ViDA application dates: options from 14 Apr 2025; transposition 31 Dec 2026 (from 1 Jan 2027), 30 Jun 2028 (from 1 Jul 2028), 30 Jun 2029 (from 1 Jul 2029), 30 Jun 2030 (from 1 Jul 2030) | timeline `entry-into-force`; legal `eu-vida-dir.main.note` | https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng (Art 6) | Each date pair, and that Art 1 points 2 and 3 may apply from 14 Apr 2025 | |
| 3 | Adopted 11 Mar 2025, OJ 25 Mar 2025, in force 14 Apr 2025 (Dir 2025/516, Reg 2025/517, Impl Reg 2025/518) | timeline `adoption`, `oj-publication`, `entry-into-force` | https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng ; https://eur-lex.europa.eu/eli/reg/2025/517/oj/eng ; https://eur-lex.europa.eu/eli/reg_impl/2025/518/oj/eng | The three dates on each act | |
| 4 | Germany: businesses with 2026 turnover above €800,000 issue e-invoices from 1 Jan 2027; all from 1 Jan 2028 | timeline `de-2027`, `de-2028` (no source; home "Coming up"); `src/de.js` b2b | https://www.gesetze-im-internet.de/ustg_1980/__27.html (transitional rules) ; BMF letter (item 33) | €800,000, "previous year" basis, and both dates | |
| 5 | Slovakia: transitional period 1 Jan 2027 to 30 Jun 2030; all must be able to receive from 1 Jan 2027; 10-day issuing from 1 Jul 2030; the amendment is still in parliament (FAQ 20 Nov 2026) | timeline `sk-2027`; `src/others.js` SK; legal `sk.einvoice` | https://www.financnasprava.sk/_img/pfsedit/Dokumenty_PFS/Zverejnovanie_dok/Aktualne/DPH/2026/2026.11.20_009_DPH_2026_IM_FAQ_eFakt.pdf | Each date and the "still in parliament" status | |
| 6 | From 1 Jan 2027: OSS/IOSS clarifications; gas, electricity, heating and cooling to consumers treated as intra-EU distance sales for the Union OSS until 30 Jun 2028; OSS open to B2C e-charging | timeline `clarifications-2027`; `src/oss.js` UPCOMING; `countries.js` VIDA_TIMELINE[1] | https://vat-one-stop-shop.ec.europa.eu/document/download/55f4ec9d-83e6-4942-9e8d-11d44c243087_en?filename=OSS+Guidelines_revised_1Jan2027_0.pdf ; https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en | Both dates and the energy and e-charging wording | |
| 7 | Croatia: from 1 Jan 2027 businesses outside the VAT system must also issue and fiscalise eRačun; free MIKROeRAČUN app | timeline `hr-2026`; `src/others.js` HR | https://porezna.gov.hr/fiskalizacija/bezgotovinski-racuni/eracun | Date and scope | |
| 8 | Poland: the Sejm passed the law on 6 Nov 2026 (Senate print 922) deferring art. 106ni penalties to 1 Jan 2028; the Senate and the President must still act | `src/others.js` PL details and changes; checklist `pl-5` | https://www.senat.gov.pl/download/gfx/senat/pl/senatdruki/14864/druk/922.pdf | Print number and date; **whether the Senate adopted it on 26 Nov (C14)** | |
| 9 | Spain: VERI*FACTU software deadline 6 Oct 2028 (RDL 43/2026, BOE 25 Nov 2026, in force 26 Nov 2026) | `src/es.js` b2c.details[1], timeline, changes; `src/checklists.js` es-4 | https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701 ; https://sede.agenciatributaria.gob.es/Sede/iva/sistemas-informaticos-facturacion-verifactu/nota-informativa-ampliacion-plazo-adaptacion-facturacion.html | The date, the BOE number and the in-force date; note the Congress validation deadline (C23) | |
| 10 | Spain: B2B e-invoicing from 6 Oct 2027 above €8 million turnover, others from 6 Oct 2028 (RD 238/2026; Order HAC/1028/2026 of 5 Oct 2026) **GS: GV1 listed RD 238/2026 as unverified** | timeline `es-2027` (no source; home "Coming up"); `src/es.js` b2b | https://www.boe.es/eli/es/rd/2026/03/25/238/con | Both dates, the €8m threshold, and the Order's date | |
| 11 | €2 per item customs handling fee on distance-sale imports from 1 Nov 2026; not VAT | timeline `handling-fee-2026`; `src/oss.js`; glossary | https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng | €2, "per item" (the Spanish text says "per category of item", C9) and the date | |
| 12 | €3 customs duty per item in consignments up to €150, from 1 Jul 2026 until 1 Jul 2028; readiness assessment by 1 Dec 2027 | timeline `customs-flat-duty`; legal `eu-customs-reg` | https://eur-lex.europa.eu/eli/reg/2026/382/oj | Amount, threshold and the three dates | |
| 13 | 10-day issuing rule from 1 Jul 2030 for Art 138 and Arts 194 to 197 supplies (advance payments: 10 days from receipt); the 1 Jul 2028 version of Art 222 "not yet checked" | timeline `invoice-rules-2030`; `src/engine.js` line 75; VIDA_TIMELINE[3]; legal `eu-vat-dir.deadline` | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 (Art 3 versus Art 5) ; https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:02006L0112-20250414 | Which Art 222 text Art 5 (2030) contains; **also record the Art 3 (2028) text: this resolves open item C1** | |
| 14 | Summary invoices for Art 222 supplies: no later than 10 days after the end of the month | timeline `invoice-rules-2030`; legal `eu-vat-dir.summary`; glossary | Same OJ (Art 223) | "10 days following the end of the calendar month" | |
| 15 | Digital reporting from 1 Jul 2030: supplier at issue, customer within 5 days; recapitulative statements end | timeline `dr-start`; legal `eu-vat-dir.reporting`; glossary "DRR", "Recapitulative statement" | Same OJ (Art 263) ; https://www.vero.fi/en/About-us/newsroom/changes-in-taxation/vida-is-a-legislative-package-for-modernising-value-added-taxation/ | Both deadlines and the end of recapitulative statements | |
| 16 | Domestic systems aligned by 1 Jan 2035; interim report by 31 Mar 2033 (Art 271c) | timeline `alignment-2035`; legal `eu-vat-dir.reporting` | Same OJ | Both dates and the article number | |
| 17 | Platform rule from 1 Jul 2028; member states may delay to 1 Jan 2030 and exclude small-enterprise-scheme providers; accommodation up to 30 nights treated like hotels **GS: the "declares it will account for the VAT" condition** | timeline `platform-rule-2028`, `platform-delay-ends`; `public/index.html` view-platform blocks 1, 2, 4, 5, 9; legal `eu-vat-dir.platforms`; glossary | Same OJ (Art 28a, Art 135(2), recitals) ; https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en ; https://www.revenue.ie/en/vat/vida-vat-modernisation/digital-age-vida.aspx | Dates, the 30 nights, the SME option, and whether the declaration condition is in Art 28a itself | |
| 18 | Call-off stock: only goods dispatched on or before 30 Jun 2028; the rule (Art 17a) ceases on 30 Jun 2029 **GS: verbatim seen only on a mirror; Med** | timeline `calloff-new-end`, `calloff-end`; `src/oss.js` UPCOMING | https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng | Both dates and "shall cease to apply" | |
| 19 | From 1 Jul 2028 the supplier or deemed-supplier platform is liable for import VAT (Dir 2025/1539 of 18 Jul 2025); non-IOSS non-EU suppliers need a tax representative unless a mutual-assistance agreement applies | timeline `ioss-supplier-liable-2028`; `src/oss.js`; legal `EU_FURTHER`; view-platform block 7 | https://eur-lex.europa.eu/eli/dir/2025/1539/oj/eng | Date, adoption date, and the tax-representative condition | |
| 20 | 1 Jul 2028: OSS extended; mandatory reverse charge for non-identified suppliers; transfer of own goods scheme (Impl Reg 2026/1869 adopted 27 Jul 2026) | timeline `svr-2028`; `src/oss.js`; glossary "SVR", "Transfer of own goods" | https://vat-one-stop-shop.ec.europa.eu/commission-implementing-regulation-eu-20261869-2026-07-28_en | Adoption date and the 1 Jan 2027 / 1 Jul 2028 split | |
| 21 | IOSS €150 removal: Council general approach 9 Nov 2026; would apply from 1 Jul 2028; review by 1 Dec 2030; excise goods excluded; not law | timeline `ioss-150-proposal`; `src/oss.js` | https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en ; https://www.consilium.europa.eu/en/press/press-releases/2026/11/09/taxation-council-approves-further-vat-simplification-rules-for-online-sales/ | Dates, the excise exclusion and "not law" | |
| 22 | Reg 2025/517 applies in stages: Art 2 1 Jul 2028, Art 3 1 Jul 2029, Art 4 1 Jul 2030, Art 5 1 Jul 2032 | legal `eu-vida-reg` | https://eur-lex.europa.eu/eli/reg/2025/517/oj/eng | Each stage date | |
| 23 | Impl Reg 2025/518 applies from 1 Jul 2028, except Art 1 points 2 to 7 (from entry into force) | legal `eu-vida-impl` | https://eur-lex.europa.eu/eli/reg_impl/2025/518/oj/eng | The application article | |
| 24 | Small-enterprise cap €85,000; overshoot up to 10% keeps the exemption; €100,000 limit on the 25% option; applies from 1 Jan 2025 | legal `eu-sme-dir`, `eu-vat-dir.smallbiz` | https://eur-lex.europa.eu/eli/dir/2020/285/oj/eng | Each figure | |
| 25 | Simplified invoice allowed up to €100 (Art 220a); minimum content (Art 226b) | legal `eu-vat-dir.simplified`; glossary | https://eur-lex.europa.eu/eli/dir/2006/112/2025-03-20/eng | €100 and the article numbers | |
| 26 | Germany: § 19 UStG €25,000 prior year and €100,000 current year | legal `de.smallbiz` | https://www.gesetze-im-internet.de/ustg_1980/__19.html | Both figures | |
| 27 | Germany: invoice within six months to a business (§ 14(2)); by the 15th of the following month for intra-EU supplies and § 3a(2) services (§ 14a(1) and (3)) | `src/de.js` rules "Deadline"; legal `de.deadline` | https://www.gesetze-im-internet.de/ustg_1980/__14.html ; https://www.gesetze-im-internet.de/ustg_1980/__14a.html | Both rules and paragraph numbers | |
| 28 | Netherlands: consultation 18 Nov to 16 Dec 2026; e-invoicing from 1 Jul 2030 (also domestic, within 10 days); domestic reporting from 1 Jul 2031; bill before summer 2027 | `src/nl.js` b2b.details[1], timeline, changes; timeline `nl-2030` (no source) | https://www.internetconsultatie.nl/efactuur/b1 | All four dates and the 10 days | |
| 29 | Ireland: phase 1 on 1 Nov 2028 (about 2,400 large corporates; all must receive; Peppol default); phase 2 on 1 Nov 2029; phase 3 on 1 Jul 2030; Revenue Peppol Authority from 1 Jan 2027 | timeline `ie-2028`; `src/others.js` IE | https://www.revenue.ie/en/corporate/documents/consultations/einvoicing/implementation-einvoice-2026.pdf ; https://www.revenue.ie/en/corporate/press-office/press-releases/2026/pr-021026-phase-one-vat-modernisation.aspx | Dates and the 2,400 figure | |
| 30 | Belgium: e-reporting bill DOC 56 1846/001 filed 27 Oct 2026, planned from 1 Jan 2028, abolishes the client listing; committee report 20 Nov 2026; mandatory B2B under art 53 §2bis from 1 Jan 2026 via Peppol | `src/others.js` BE; timeline `be-2026`; legal `be.einvoice` | https://www.dekamer.be/flwb/pdf/56/1846/56K1846001.pdf ; https://einvoice.belgium.be/en/article/when-e-invoicing-mandatory | Filing date, 2028 date, committee report date, art 53 §2bis | |
| 31 | Latvia: Saeima adopted on 5 Jun 2025; structured e-invoices for all companies from 1 Jan 2028; budget-institution suppliers since 1 Jan 2026 | timeline `lv-2028` | https://www.saeima.lv/lv/aktualitates/saeimas-zinas/24961-/34793-obligatie-e-rekini-visiem-uznemumiem-bus-jaievies-no-2028-gada | All three dates | |
| 32 | Luxembourg: bill 8815 filed 30 Jul 2026, in committee; receive 1 Jan 2028, large issue 1 Jul 2028, others 1 Jan 2029 | timeline `lu-2028` | https://www.chd.lu/fr/dossier/8815 | Dates and status | |
| 33 | Germany: BMF letter of 15 Oct 2026 (issuing another invoice type is not an offence under § 26a UStG) versus the glossary's BMF letter of 15 Oct 2025 **GS: GV1 left the date open** | `src/de.js` sources and details; `src/glossary.js` line 91 (ZUGFeRD) | https://www.bundesfinanzministerium.de/Content/DE/Downloads/BMF_Schreiben/Steuerarten/Umsatzsteuer/Umsatzsteuer-Anwendungserlass/2026-10-15-obligatorische-elektronische-rechnung.pdf ; …/2025-10-15-einfuehrung-obligatorische-e-rechnung.pdf | That both files open, their dates, and which one supports each statement | |
| 34 | Slovenia: ZIERDED (Uradni list RS 85/2025, adopted 23 Oct 2025) applies from 1 Jan 2028, chapter 4 from 1 Apr 2027 **GS: GV1 "partly confirmed, being verified"** | timeline `si-2028`; legal `si` | https://pisrs.si/pregledPredpisa?id=ZAKO9033 | Gazette number, adoption date and both dates | |
| 35 | France: all businesses receive from 1 Sep 2026, large and mid-sized issue; SMEs issue from 1 Sep 2027 | timeline `fr-2026` | https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises | Both dates and the size split | |
| 36 | Bulgaria: a bill passed first reading in Nov 2026; mandatory e-invoicing and real-time reporting from 2028; not law | `src/others.js` BG | https://www.parliament.bg/bg/news/ID/6670 | Reading stage; **whether the second reading on 27 Nov happened (C16)** | |
| 37 | Portugal: 2027 budget approved in the final global vote on 24 Nov 2026; final text not yet checked **GS: B37 not independently verified** | `src/others.js` PT; change log | https://www.parlamento.pt (budget page for Proposta de Lei 110/XVII) | The vote result and date | |
| 38 | Estonia: no B2B mandate; the government has announced plans; no law checked | `src/others.js` EE headline | https://www.riigikogu.ee (search for a VAT or accounting act bill) | That no bill has been filed | |
| 39 | Domestic e-invoicing option without derogation ("other than … Article 262"); member states may waive the buyer's acceptance (S-p) | timeline `ms-option-domestic`; VIDA_TIMELINE[0]; legal `eu-vida-dir.einvoice` | https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=OJ%3AL_202500516 (Art 1 points 2 and 3) | Scope wording, and that the acceptance waiver is an option | |
| 40 | From 1 Jul 2030 an e-invoice is structured data (Art 217); no acceptance needed for EN 16931 e-invoices to businesses (Art 232, paraphrase S-p) | timeline `einvoice-definition-2030`; legal `eu-vat-dir.einvoice`; glossary "Electronic invoice", "Acceptance" | Same OJ (Art 5) | Definition text and the Art 232 meaning | |
| 41 | Art 226: "only the following details are required …"; point 4 (customer VAT ID) changes 1 Jul 2028; point 7a changes 1 Jan 2027; requirement lines cite "Art. 226(4)" and "Art. 226(11a)" | `src/engine.js` lines 133 to 145; legal `eu-vat-dir.content` | https://eur-lex.europa.eu/eli/dir/2006/112/2025-04-14/eng | That points 4 and 11a match these requirements, and the two change dates | |
| 42 | Impl Reg 2025/518: Art 9 excludes payment-only, listing-only, redirect-only and road cost-sharing services; Art 9c: VAT number given once **GS: Art 9c number** | legal `eu-vida-impl.platforms`; view-platform blocks 3 and 4; glossary "Facilitating platform" | https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ%3AL_202500518 | Article numbers 9 and 9c and the exclusions | |
| 43 | EN 16931-1:2026 approved by CEN on 30 Mar 2026, published May 2026; the 2017 edition withdrawn but compliant during migration; Decision 2017/1870 still references 2017 | legal `eu-en16931.main.note`; glossary "EN 16931" | https://ec.europa.eu/newsroom/digital/items/930407/en ; https://eur-lex.europa.eu/eli/dec_impl/2017/1870/oj/eng | Dates and the "still references 2017" statement | |
| 44 | Since July 2021 more than €125 billion collected through OSS and IOSS; more than 193,000 businesses registered by end 2025 | `public/index.html` line 300 | https://taxation-customs.ec.europa.eu/news/eu-vat-rules-e-commerce-five-years-more-eur125-billion-vat-revenue-2026-09-03_en | Both figures | |
| 45 | General Court dismissed case T-393/25 as inadmissible on 21 Jan 2026 (ECLI:EU:T:2026:45) | view-platform block 8 | https://curia.europa.eu (search case T-393/25) | Date, outcome and ECLI | |
| 46 | Retention: every taxable person stores invoices; each member state sets the period (Arts 244 to 247) | legal `eu-vat-dir.retention` | https://eur-lex.europa.eu/eli/dir/2006/112/2025-04-14/eng | Article range and Art 247(1) | |
| 47 | Art 196 reverse charge for Art 44 services from a non-established supplier | legal `eu-vat-dir.reverse`; glossary "Reverse charge" | https://eur-lex.europa.eu/eli/dir/2006/112/2022-07-01 | Article and wording | |
| 48 | Netherlands: Wet OB BWBR0002629, art 34g (by the 15th of the following month), art 35a(1) and (2) | legal `nl` | https://wetten.overheid.nl/BWBR0002629/2026-01-01/0 | Article numbers and the 15th-day rule | |
| 49 | Austria: § 11(6) UStG simplified invoices up to €400; § 19 reverse charge | legal `at` | https://www.ris.bka.gv.at (UStG 1994, current version) | €400 and paragraph numbers | |
| 50 | France: decree 2024-1195 (franchise businesses in annexe II art 242 nonies A, from 1 Jan 2025) | legal `fr` | https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050806529 | Subject and date | |
| 51 | Spain art 84.Uno.2 Ley 37/1992; Italy art 17 sixth paragraph DPR 633/1972 (reverse charge) | legal `es.reverse`, `it.reverse` | https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740 ; Revenue Agency DPR 633/1972 PDF (URL in legal `it.main`) | Article references and the IT text's consolidation date | |
| 52 | Poland: consolidated VAT Act Dz.U. 2025 poz. 775 | legal `pl.main` | https://eli.gov.pl/eli/DU/2004/535 | Whether a newer consolidation exists (GV1 hint: "as of 26 Aug 2026") | |
| 53 | Glossary national terms: KSeF (an invoice counts as issued on the day sent to KSeF); FA(3) mandatory since 1 Feb 2026; SdI (an invoice not sent through it counts as not issued); Plateforme agréée; XRechnung as a CIUS; ZUGFeRD/Factur-X (structured data prevails) | `src/glossary.js` | https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/faktura-ustrukturyzowana-i-struktura-logiczna-fa/ ; https://www.fatturapa.gov.it/it/sistemainterscambio/cose-il-sdi/ ; impots.gouv.fr fiche 1-f ; https://www.e-rechnung-bund.de/faq-e-rechnung/faq-xrechnung/ | The date and each one-sentence definition | |

Count: **53 items** (items 1 to 30 are dates and thresholds; 7 are Growth-flagged spot-checks marked GS).

---

## 3. Operating model

### 3.1 RACI

R = does the work, A = accountable (one per row), C = consulted, I = informed.

| Activity | Owner | COO | Research | Growth | CTO | Builders | Live keeper | Human VAT reviewer (to hire) | Legal/privacy reviewer (contract) |
|---|---|---|---|---|---|---|---|---|---|
| Priorities, roadmap, weekly plan | C | **A/R** | C | C | C | I | I | I | I |
| Finding facts with official sources | I | I | **A/R** | C | I | – | R (watch list only, proposes) | C | – |
| Independent verification | I | I | C | **A/R** | I | – | – | R (spot-checks, sign-off of S-only facts) | – |
| Verification ledger and open-items register | I | A | R | **R** | C | – | R (updates re-check dates) | C | – |
| Implementing content and features | I | I | C | C | **A** | R | – | – | – |
| Code review, tests, preview build | I | I | – | C (content check) | **A/R** | R | – | – | – |
| Product review and acceptance (UX, phone, accessibility) | I | C | – | **A/R** | C | C | – | – | – |
| Merge to main and publishing | **A** | R (prepares the release note) | – | C | R | – | – | – | – |
| Terms, privacy, disclaimer, legal notice | **A** | R | – | C | C | R | – | C | R |
| Incident handling (wrong fact live) | I (S2+), C (S1) | **A** | R | R | R | R | – | C | – |
| Weekly report to the owner | I | **A/R** | C | C | C | – | R (input) | – | – |

Human roles still needed:
1. **VAT reviewer:** a second VAT professional, part-time. Signs off the spot-check sheet, then about 2 hours a week on S-only facts.
2. **Legal/privacy reviewer:** a one-off review of terms, privacy, disclaimer and legal notice before launch.
3. **Accessibility tester:** a one-off screen-reader and keyboard test before launch, then each quarter.

### 3.2 Weekly cadence (all times UTC)

| When | What | Who | Output |
|---|---|---|---|
| Mon 10:17 | Live keeper run: health (tests, build, Playwright), watch-list check on official sources only. It **proposes**; it does not change data. | Live keeper | Keeper report, including test count and build hash |
| Mon 12:00 | Triage: keeper report, user reports, open-items register; set the week's plan (max 5 content items, max 3 build items) | COO | Weekly plan in `docs/ops/week-YYYY-WW.md` |
| Mon to Tue | Research on the planned items; anything with a deadline under 14 days goes first | Research | Research note |
| Wed | Independent verification; facts that rest on extracts only go to the human reviewer queue | Growth | Verification note and ledger rows |
| Thu | Implement on a branch; tests; preview build; Growth content check of the preview | CTO, Builders, Growth | Branch and preview |
| Fri 12:00 | Release note to the owner: what changes, evidence, risks, screenshots; the owner approves or rejects | COO prepares, owner decides | Approved merge |
| Fri afternoon | Merge, publish, post-publish smoke check, "What's new" entry | CTO | Live release |

Exceptions: deadlines inside 7 days and S1 incidents skip the weekly cycle (see 3.5).

### 3.3 Definitions

**Verified** (a fact may show a "Checked <date>" stamp) when all five hold:
1. Research recorded the source URL, source type (O, P or V), the exact supporting text and the date.
2. Growth independently re-found it on an official source. A search extract counts only if it quotes the fact verbatim (S-q), or if two independent official extracts agree (S-p, medium).
3. Dates, thresholds, amounts and article numbers come from an official text, never from memory or P/V alone.
4. It has a row in the verification ledger.
5. Until a person has opened the page, an S-only fact is labelled as checked against an extract. It becomes fully verified once the human reviewer marks it OK.

**Done** (a change may be released) when all of these hold:
1. Every new or changed fact is verified (or shown as "Not yet checked").
2. Tests pass, including the provenance and date-staleness tests once they exist.
3. Builders and Growth checked the preview at 1280 and 390 px, in light and dark, with no console errors and no sideways scroll.
4. Accessibility checks pass.
5. Review dates are updated.
6. The README and "What's new" are updated where relevant.
7. The owner approved the merge.

### 3.4 Release process

1. Work on a branch: `feature/<topic>`, `content/<yyyy-mm-dd>-<topic>` or `hotfix/<id>`, never on main.
2. Run `npm test` on the branch. CI should run the tests and `build:site` on every push to a branch, not only on manual deploy.
3. Build a preview into scratch (`BUILD_OUT`/`SITE_OUT`), never into `dist/`. Builders and Growth walk it and save screenshots to `docs/screens/<release>/`.
4. The COO sends a release note to the owner: changes, sources, risks and preview link. The owner approves.
5. Merge to main. CTO rebuilds `dist/` from main only.
6. Publish: the artifact URL now; GitHub Pages by manual workflow run after launch.
7. Smoke check on the live page within 1 hour; add the entry to "What's new"; tag the release (`release-YYYY-MM-DD`).
8. Rollback: republish the previous tag's build.

### 3.5 Incident process (example: a wrong date is found live)

| Severity | Definition | Fix within | Approval |
|---|---|---|---|
| S1 | A wrong date, threshold, rate, legal status (law versus bill) or article on a live page | Same day: mitigation within 4 working hours, fix within 24 hours | Owner. If the owner cannot be reached within 4 hours, COO + CTO may publish a **removal or "under review" label only** (never new facts). The owner reviews afterwards (D5). |
| S2 | An outdated or ambiguous statement, broken official link, or missing label | 5 working days | Normal weekly release |
| S3 | Typo, layout or cosmetic issue | Next weekly release | Normal |

Steps:
1. **Intake.** The report arrives (user correction link, keeper or team). The COO logs it in `docs/incidents.md` with time, item, reporter channel and severity.
2. **Contain (S1).** CTO hotfix branch: replace the fact with "Under review: this date is being re-checked (since <date>)", or remove it. Publish after approval per the table.
3. **Fix.** Research finds the correct official source. Growth verifies. CTO ships the corrected fact on a hotfix branch, with the owner's approval.
4. **Tell users.** A "Correction" entry in "What's new" (old text, new text, date, source). A "Corrected <date>" note on the item for 30 days. The Atom feed and calendar feed are updated. A reporter who left contact details gets a reply.
5. **Learn.** Within 5 days: root cause (research, verification, implementation or staleness), and a test or rule that prevents a repeat. Recorded in `docs/incidents.md`.

### 3.6 KPIs for launch (no third-party trackers)

| KPI | Target | How it is measured |
|---|---|---|
| Share of shown facts with an official source | 100% of dates and thresholds; at least 90% overall by 31 Jan | Script over `src/` provenance fields (needs M1); run in CI and quoted in the weekly report |
| Share of S-only facts confirmed by a person | 100% of the 30 dates/thresholds at launch; all 53 by 31 Dec | Spot-check sheet and ledger |
| Median age of "checked" dates; facts older than 30 days | Median under 21 days; 0 time-sensitive facts older than 30 days | Same script |
| Stale statuses (`upcoming` with a past date) | 0 | CI test (C7) |
| Time to correct (S1) | Mitigation under 4 hours; fix under 24 hours | `docs/incidents.md` timestamps |
| User reports received and closed | All answered within 5 working days | Correction inbox or issue list |
| Broken official links | 0 for more than 7 days | Monthly link-check job |
| Weekly release cadence | 1 approved release per week | Git tags |
| Reach (once on a domain) | Trend only | Search Console impressions and clicks (no script on the page); feed fetch counts from server logs if the host provides them; no cookies, no analytics script |

---

## 4. Phase 1 launch checklist

| # | Item | Owner | Due | Status |
|---|---|---|---|---|
| L1 | Spot-check sheet items 1 to 30 done with no unresolved "Wrong" (items 31 to 53 by 31 Dec) | Owner / human VAT reviewer | 6 Dec | Open |
| L2 | "How we check" and disclaimer wording match reality (extract-based checks; vendor-sourced profiles labelled) | Growth (text), Builder | 4 Dec | Open |
| L3 | Profile source labels: every profile shows its source type; vendor-only profiles carry "not yet checked against an official source" | Research, Growth, Builder | 11 Dec | Open (Research adding links) |
| L4 | Official source on the 6 unsourced timeline steps, or relabelled | Research → Growth → CTO | 4 Dec | Open |
| L5 | Review dates from data (profile `lastReviewed`, footer) | Builder | 4 Dec | Open |
| L6 | Standard VAT rates verified with check dates | Research → Growth | 11 Dec | Open |
| L7 | Verification ledger rebuilt for all shipped facts; untraceable rows revert to "Not yet checked" | Growth | 11 Dec | Open |
| L8 | 1 Jan 2027 cut-over release prepared, approved and scheduled; staleness test added | CTO, Research, Owner | Prepared 18 Dec; approved 23 Dec | Open |
| L9 | Terms, privacy notice (fonts, localStorage, host logs) and disclaimer; legal notice per D2 | Owner, legal reviewer, Builder | 11 Dec | In progress (Phase 1) |
| L10 | Google Fonts removed or self-hosted in the published page | CTO | 4 Dec | Open |
| L11 | "Report an error" link on every fact, routed to the D10 channel | Builder | 11 Dec | Open |
| L12 | Role starting points, home shortcuts, 27-state table (with source and check columns), timeline on today, glossary pop-ups (cleared terms only), social image | Builder | per CTO plan | In progress |
| L13 | Phone polish including compare (B19) and the invoice table (B26) | Builder; Growth accepts | 11 Dec | In progress (scope to confirm) |
| L14 | Static site: trust labels on country pages, real `lastmod`, meta CSP, doctype in the published page | CTO | 11 Dec | Open |
| L15 | Accessibility: automated check plus one human screen-reader pass | CTO; accessibility tester | 14 Dec | Open |
| L16 | Live keeper rewritten (propose-only, Growth verifies, new watch list, health evidence in report) | COO (prompt), owner (approve) | Before Mon 30 Nov 10:17 if approved today, else 7 Dec | Open |
| L17 | Domain, hosting, legal notice, correction mailbox | Owner | 11 Dec | Open (owner) |
| L18 | Incident log, open-items register and release-note template in `docs/` | COO | 4 Dec | Open |
| L19 | Final preview walk at 1280 and 390 px, light and dark; 0 console errors; tests green | CTO, Growth | Launch −2 days | Open |
| L20 | Owner go decision recorded | Owner | Launch −1 day | Open |

### Go/no-go (all must be "go")

| # | Criterion | No-go if |
|---|---|---|
| G1 | Spot-check items 1 to 30 | Any item "Wrong" and not yet fixed, or not checked |
| G2 | Honest trust wording | "How we check" or the disclaimer claims more than the ledger shows |
| G3 | No fact without a source | Any date or threshold shown as checked without an official source |
| G4 | Dates current | Any `upcoming` item dated in the past, or the 1 Jan cut-over not scheduled |
| G5 | Legal pages live | Terms, privacy, disclaimer or legal notice missing, or the privacy notice does not match actual data flows |
| G6 | Privacy | Any third-party request on page load that the privacy notice does not disclose |
| G7 | Error reporting | No working correction channel |
| G8 | Quality | Tests fail; console errors; sideways scroll at 390 px; compare or the sample invoice unusable at 390 px |
| G9 | Operations | Keeper not in propose-only mode; no named fallback approver for S1 (D5) |
| G10 | Owner sign-off | Not recorded |

---

## 5. Decisions needed from the owner

| # | Question | Options | Recommendation |
|---|---|---|---|
| D1 | **When do we launch?** | (a) As soon as Phase 1 is done, possibly before 1 Jan. (b) After the 1 Jan cut-over release, target week of 4 Jan 2027. (c) Fixed date regardless. | **(b)**: launching just before a dozen statuses flip doubles the risk; 1 Jan is also our first big "news" moment. |
| D2 | **Whose name is on the site?** | (a) Your full name in every footer and meta tag (today). (b) The "ViDA Guide" brand in footers, with your name only on a legal-notice page. (c) Brand only. | **(b)**: it keeps a named responsible person (credibility, and a legal notice may be required where you are established) without putting your name on every page and search snippet. |
| D3 | **How do we launch the 17 profiles with no official source?** | (a) Launch all 27 with clear "professional/vendor source, not yet checked against an official source" labels. (b) Launch only officially sourced countries; others "coming soon". (c) Delay launch until all 27 are re-verified. | **(a)**, plus their static pages are excluded from the sitemap until verified. Honest labels keep coverage without overstating. |
| D4 | **Who does the human spot-check?** | (a) You, all 53 items. (b) You do items 1 to 30 this week; a contracted VAT reviewer does the rest and the weekly S-only queue. (c) Contract it all. | **(b)**: about 3 to 4 hours of your time now; the reviewer becomes the permanent second pair of eyes. |
| D5 | **May COO + CTO act on an S1 error when you cannot be reached within 4 hours?** | (a) No: always wait for you. (b) Yes, but only to remove a fact or label it "under review", never to publish new facts; you review afterwards. (c) Yes, including corrected facts verified by Growth. | **(b)**. |
| D6 | **Fonts** | (a) Keep Google Fonts and disclose them. (b) Self-host the three fonts. (c) System fonts. | **(b)**: same look, no third-party request, simpler privacy notice. |
| D7 | **The login version** | (a) Retire it. (b) Keep it in the repo but unhosted (today), with no further work. (c) Host it. | **(b)** until there is a reason (for example paid features); the static site covers launch. |
| D8 | **Give Research and Growth network access to official sites** (EUR-Lex, Commission, national journals) so that pages can be opened, not only searched? | (a) Yes: an environment change you approve. (b) No: keep relying on extracts plus human spot-checks. | **(a)**: it cuts the human spot-check load and the accuracy risk at the root. |
| D9 | **Approve the live keeper rewrite?** Propose-only (no data edits); Growth verifies its proposals; new watch list (O2); report must show test count, build hash and the run's evidence; an extra run on 2 Jan 2027. | (a) Approve as described. (b) Pause the keeper until launch. (c) Keep it as is. | **(a)**, before the next run (Mon 30 Nov 10:17 UTC) if possible. |
| D10 | **How do users report errors?** | (a) A dedicated mailbox on the new domain (not your personal email). (b) GitHub issues (needs a GitHub account; public). (c) A form on a host with a backend. | **(a)** now, linked from every fact as "Report an error"; consider (b) later for public transparency. |
| D11 | **Domain and hosting** | (a) GitHub Pages under the personal account address. (b) GitHub Pages with a custom domain. (c) Another static host on a custom domain with access logs. | **(b)** for launch (no change to the pipeline); revisit (c) if you want first-party traffic numbers. |
| D12 | **Measuring use** | (a) No analytics; Search Console only. (b) A self-hosted, cookieless counter on our own domain. (c) A third-party analytics script. | **(a)** at launch; consider (b) after launch, disclosed in the privacy notice. Never (c). |
