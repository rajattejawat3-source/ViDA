# SE Sweden: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for SE. I did not read the researcher's saved copies (`scratchpad/se/`). I opened every source below myself.
Input:
- `docs/country-verify/se-research.md` (30 ledger items, finished 10 December 2026).
- The SE items in `docs/verification-ledger.json` (30 are S or L and in scope; SE-727, 733, 734 are O and out of scope, re-read in section I).
- The current text in `src/others.js` (`SE`), `src/legal.js` (`se`), `src/oss.js` (PORTALS.SE), `src/products.js` (eight SE cells, PR-B records of 2026-12-08), `src/verified.js`. SE has no entry in `src/checklists.js` and no node in `src/timeline.js`.

All checks were made on **10 December 2026**. Row numbers are the research row numbers (1 to 30). Records use `ref: 'CV-SE row n'` and `checked: '2026-12-09'` as instructed.

**Method.**
- Opened with curl's default user-agent, converted to text in my own scratchpad (`scratchpad/sev/`). The TEDB request is my own.
- **Blocked hosts.** regeringen.se, www.skatteverket.se and www.vatcalc.com: `CONNECT tunnel failed, 403`. I did not try data.riksdagen.se, digg.se, lagrummet.se, esv.se or vat-one-stop-shop.ec.europa.eu again (known refused). I changed no user agent and used no other fetcher. For blocked hosts I used web-search extracts only (type **S**).
- **S rule.** An S item clears only on a verbatim extract (S-q) or on two independent official extracts that agree (S-p). A search tool summary alone clears nothing.
- No personal data was sent. I edited no code, data, tests or README, and ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108902/eInvoicing+in+Sweden | 200 (169 KB). "Created by Warren Vercruysse, last updated by Karen GRAY on Oct 19, 2026"; footer "VERIFIED Last updated: Oct 14, 2026 18:23". |
| ML | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/ | 200 (1.7 MB). "Mervärdesskattelag (2023:200)", "Ändrad: t.o.m. SFS 2026:1918". Chapters read: 2, 6, 9, 10, 13, 16, 17, 22. Future-dated provisions are marked `/Träder i kraft I:2027-01-01/`, `I:2028-01-01/` in the text. |
| E-LAG | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/ | 200. The address in the research (`…till-foljd-av_sfs-2018-1277/`) answers **308** and redirects to this one (no "foljd-av" in the slug). Use the redirected address. "Ändrad: t.o.m. SFS 2023:212". |
| SFL | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/skatteforfarandelag-20111244_sfs-2011-1244/ | 200 (2.6 MB). Chapters read: 35, 48, 49, 56 (3 § only). |
| BFL | https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/ | 200. 7 kap. 2 § read. |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page https://ec.europa.eu/taxation_customs/tedb/#/vat-search) | My own request: all member states, `dateTo` 2026/12/10. HTTP 200, 5.0 MB, 58 result groups. SE: STANDARD 25.0; REDUCED 6.0 (8 rows) and 12.0 (11 rows); all `situationOn` 2026/07/01. |

Search extracts (type S; hosts refuse the proxy):

| Tag | URL | What the search gives |
|---|---|---|
| DIR | https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269 | Listed at the exact URL, title "Moderniserad och brottsförebyggande hantering av mervärdesskatt - Regeringen.se". A press release at regeringen.se (…/pressmeddelanden/2026/02/ny-utredning-om-modernare-momsregler-och-battre-verktyg-mot-momsbedragerier/) is listed in the same search. Summary (tool text) gives 30 November 2027. |
| SKV_PROV | https://skatteverket.se/servicelankar/otherlanguages/inenglishengelska/informationtoproviderselectronicordersandinvoices.4.7eada0316ed67d728240f4.html | Listed at the exact URL of `src` for an exact-title query, title "Information to providers". A second copy is listed under …/inenglish/ecommerceelectronicordersandinvoices.4.7eada… |
| SKV_OSS | skatteverket.se, title "Apply to report distance sales through One Stop Shop (OSS)" | The query returned the title at **a third address** (see row 22). |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| www.regeringen.se | proxy 403 (curl code 000) |
| www.skatteverket.se | proxy 403 |
| www.vatcalc.com | proxy 403 |
| ec.europa.eu (Digital Building Blocks, TEDB), www.riksdagen.se (Acts) | **work** |

## Focus checks (answers first)

1. **SE-735 (CLEARED WITH EDIT, O).** E-LAG, Övergångsbestämmelser: "1. Denna lag träder i kraft den 1 april 2019. 2. Bestämmelserna i 4 och 7 §§ gäller inte fakturor som har utfärdats till följd av offentliga upphandlingar som påbörjats före ikraftträdandet." So the supplier duty (4 §) and the order power (7 §) turn on procurements **started** before or from 1 April 2019, not on contracts entered into. EC: the Act "applies to invoices issued as a result of procurement under the Public Procurement Act, the Utilities Procurement Act, the Concessions Act, and the Defense and Security Procurement Act, regardless of contract value." The 5 § duty to receive has no transition rule. Replacement text in section B.
2. **Legal rows (SE-1077, 1080, 1081, 1082, 1083, 1085, 1086).** Each `art` text was checked against the Act text I opened (ML to SFS 2026:1918, SFL 2011:1244, BFL). Six are CLEARED WITH EDIT as the researcher drafted them with small changes; none is rejected. Details in section G.
3. **Product cells SE-1423 to 1430.** Records already exist in `src/products.js` (PR-B rows 42 to 49, 2026-12-08, O). I did not add a second set: section F gives the same eight lines with the CV ref to **replace** them. Food 6% until 31 December 2027 and 12% from 1 January 2028 is confirmed (ML 9 kap. 19 § "Ny beteckning 9 kap. 3 § U:2028-01-01"; 3 § "Träder i kraft I:2028-01-01", 12 procent). All eight cells stand; only culture gets an optional wording edit.
4. **OSS wording change from 1 January 2027 (SE-1083).** ML 22 kap. 1, 3 and 5 § carry two versions: `Upphör att gälla U:2027-01-01` and `Träder i kraft I:2027-01-01` (Lag 2026:1918); 22 kap. 4 a § is new from 1 January 2027 (electricity, gas, heat and cooling count as union distance sales). The chapter and section numbers in the `art` text do not change.
5. **SE-743 (CLEARED WITH EDIT, S).** The exact URL of `src` is listed by an exact-title search, but its title is "Information to providers", not "Information to providers: electronic orders and invoices". Host 403, page not opened. `type: 'O'` in `src` is wrong: change to `S` and fix the title.
6. **SE-744 (CLEARED WITH EDIT, S).** regeringen.se blocked. The exact URL is listed with the title "Moderniserad och brottsförebyggande hantering av mervärdesskatt"; EC (O) independently gives Dir. 2026:9, 5 February 2026 and the 30 November 2027 report date. Add the title and `type: 'S'`.
7. **SE-745 (REJECTED).** vatcalc is a vendor page on a refused host. Remove it (replacement offered in section D).
8. **SE-732 (B2B Peppol channel).** No official page opened says Peppol is a B2B channel. EC says only: "Sweden uses a decentralised model based on the Peppol eDelivery network" in the public-sector context and that SFTI "recommends Peppol for the public sector and its suppliers". The current text is not cleared; a replacement the sources do support is in section B.
9. **SE-741 (REJECTED).** BT-10 / BT-13 is a Peppol BIS rule, not Swedish law. EC (opened) does not mention it; ML 17 kap. 24 § (invoice content) has no buyer reference. No official page I opened states it.
10. **SE-1202 (NOT YET CHECKED).** Search shows **three** different addresses for the Skatteverket OSS application page: (a) `src/oss.js`: `…/declaringtaxesbusinesses/vat/applytoreportdistancesalesthroughonestopshoposs.4.1997e70d1848dabbac92128.html`; (b) the researcher's search result: `…/declaringtaxesbusinesses/vatdeclarations/applytoreportdistancesalesthroughonestopshoposs.4.1997e…`; (c) my search result: `https://www.skatteverket.se/servicelankar/otherlanguages/inenglishengelska/businessesandemployers/startingandrunningaswedishbusiness/declaringtaxesbusinesses/vat/reportvatunderthespecialschemesoss.4.1997e70d1848dabbac92128.html` with the title "Apply to report distance sales through One Stop Shop (OSS)". The host is blocked, so I could not open any of them. Three answers disagree (and (c) has a different page slug and `inenglishengelska` instead of `englishengelska`), so none is cleared. I did not guess. No change to `PORTALS.SE`.

---

## Results by target file and object

`CHECKED = '2026-12-09'`.

### A. `src/others.js` → `SE`: statuses and timeline

| Row | Ledger | Key | Verdict | Evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | SE-728 | `b2b.status` (+ headline) | **CLEARED** (S to O) | EC: "There are no business-to-business (B2B) or business-to-consumer (B2C) eInvoicing mandates. See Highlights section for the ongoing ViDA inquiry."; table "Business-to-Business (B2B) mandate … NO / Currently under investigation"; "On 5 February 2026, the Government appointed an inquiry (Dir. 2026:9) to propose how ViDA … should be implemented in Swedish law, and to assess whether eInvoicing and digital reporting should also be required for domestic transactions." "Voluntary" is supported by ML 17 kap. 20 § (row 9). | O, EC |
| 2 | SE-740 | `timeline[1]` | **CLEARED** (S to O) | EC: "On 5 February 2026, the Government appointed an inquiry (Dir. 2026:9)". Replaces the S record on regeringen.se. | O, EC |
| 3 | SE-729 | `b2b.details[0]` | **CLEARED** (L to O) | EC "Next steps": "The ViDA inquiry (Dir. 2026:9) will report to the Government by 30 November 2027". | O, EC |

### B. `src/others.js` → `SE`: B2B, B2C and B2G

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record |
|---|---|---|---|---|---|
| 9 | SE-730 | `b2b.details[1]` | **CLEARED WITH EDIT** (L to O) | `'Paper and electronic invoices are both valid. An e-invoice may be issued only if the recipient approves.'` ML 2 kap. 9 §: "Med faktura avses dokument eller meddelande i pappersform eller i elektronisk form"; 10 §: "Med elektronisk faktura avses en faktura enligt 9 § som utfärdas och tas emot i ett elektroniskt format."; 17 kap. 20 §: "Elektronisk faktura får utfärdas bara om mottagaren godkänner det." The word "PDF" appears in no source; dropped. | O, ML |
| 10 | SE-731 | `b2b.formats` | **CLEARED WITH EDIT** (L to O) | `formats: ['Electronic format the recipient accepts (Peppol BIS Billing 3.0 is the national EN 16931 CIUS)']` EC: "Sweden uses Peppol BIS Billing 3.0 as the Core Invoice Usage Specification (CIUS). No national-specific adaptations are applied."; ML 2 kap. 10 § and 17 kap. 20 § (any "elektroniskt format", with recipient approval). No source requires Peppol for B2B. | O, EC |
| 11 | SE-732 | `b2b.channel` | **CLEARED WITH EDIT** (current text rejected; replacement O) | Current "Peppol (voluntary)" is not supported (focus 8). Replace with `channel: 'No channel is prescribed (Peppol is used in public procurement)'`. EC: "Sweden uses a decentralised model based on the Peppol eDelivery network … Service providers operate access points on behalf of public sector organisations and suppliers."; ML 17 kap. 20 to 21 § set no channel for e-invoices. | O, EC |
| 4 | SE-735 | `b2g.details[0]` | **CLEARED WITH EDIT** (L to O) | `'Applies to invoices from public procurement started on or after that date, whatever the contract value.'` Focus 1. | O, E-LAG |
| 12 | SE-736 | `b2g.formats` | **CLEARED WITH EDIT** (L to O) | `formats: ['EN 16931 (Peppol BIS Billing 3.0 is the national CIUS; the parties may agree another standard)']` E-LAG 4 §: supplier invoices "ska vara elektroniska fakturor som överensstämmer med den europeiska standard för elektronisk fakturering som Europeiska kommissionen har hänvisat till …"; "Trots första stycket får leverantören och den upphandlande myndigheten eller enheten ingå avtal om att en annan standard för elektronisk fakturering ska användas." 5 §: buyers must receive and process EN 16931 invoices. EC: "All central government agencies must be able to send and receive eInvoices in Peppol BIS Billing 3 format via Peppol". | O, E-LAG |
| 13 | SE-737 | `b2g.channel` | **CLEARED** (L to O) | EC: "There is no central platform. Strategic decision in the public sector to use decentralised Peppol technical infrastructure"; "All contracting authorities and entities must be registered in the Peppol SMP (regulation MDFFS 2019:1, in force since 1 December 2019)". | O, EC |
| 14 | SE-741 | `national[0]` (`peppolRef`) | **REJECTED** | Focus 9. Remove it or leave without a record. | none |

### C. `src/others.js` → `SE`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 5 | SE-742 | `sources[0]` | **CLEARED** (S to O) | Opened, 200, title "eInvoicing in Sweden". | O, EC |
| 6 | SE-743 | `sources[1]` | **CLEARED WITH EDIT** (S, exact URL listed; medium) | Focus 5. `{ title: 'Information to providers (Skatteverket)', url: 'https://skatteverket.se/servicelankar/otherlanguages/inenglishengelska/informationtoproviderselectronicordersandinvoices.4.7eada0316ed67d728240f4.html', type: 'S' }` | S, same url |
| 7 | SE-744 | `sources[2]` | **CLEARED WITH EDIT** (S, title at exact URL; content O on EC) | `{ title: 'Regeringen: Moderniserad och brottsförebyggande hantering av mervärdesskatt (Dir. 2026:9)', url: 'https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269', type: 'S' }` | S, same url |
| 8 | SE-745 | `sources[3]` | **REJECTED** (vendor) | Replace with the Act the profile rests on: `{ title: 'Lag (2018:1277) om elektroniska fakturor till följd av offentlig upphandling (Riksdagen)', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/', type: 'O' }` (E-LAG). The old vatcalc entry has no record. | O, E-LAG (new entry) |

Paste-ready SE block (rows 9, 10, 11, 4, 12, 6, 7, 8; other fields unchanged; `national[0]` left as is, row 14):

```js
  SE: std({
    vatIdExample: 'SE123456789001', currency: 'SEK', suffix: 'AB', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed up to SEK 4,000 including VAT.',
    b2b: { status: 'voluntary', headline: 'No B2B e-invoicing mandate. A government inquiry into e-invoicing and reporting was appointed in February 2026.', details: ['The inquiry (Dir. 2026:9) reports by 30 November 2027.', 'Paper and electronic invoices are both valid. An e-invoice may be issued only if the recipient approves.'], formats: ['Electronic format the recipient accepts (Peppol BIS Billing 3.0 is the national EN 16931 CIUS)'], channel: 'No channel is prescribed (Peppol is used in public procurement)' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies has been mandatory since 1 April 2019.', details: ['Applies to invoices from public procurement started on or after that date, whatever the contract value.'], formats: ['EN 16931 (Peppol BIS Billing 3.0 is the national CIUS; the parties may agree another standard)'], channel: 'Peppol' },
    national: [peppolRef(['b2g'])], // CV-SE row 14: rejected (no official source for BT-10 / BT-13); no record. Remove if the COO prefers.
    timeline: [{ date: '1 Apr 2019', text: 'B2G e-invoicing mandatory.' }, { date: '5 Feb 2026', text: 'Government inquiry into e-invoicing appointed.' }],
    sources: [
      { title: 'eInvoicing in Sweden (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108902/eInvoicing+in+Sweden', type: 'O' },
      { title: 'Information to providers (Skatteverket)', url: 'https://skatteverket.se/servicelankar/otherlanguages/inenglishengelska/informationtoproviderselectronicordersandinvoices.4.7eada0316ed67d728240f4.html', type: 'S' },
      { title: 'Regeringen: Moderniserad och brottsförebyggande hantering av mervärdesskatt (Dir. 2026:9)', url: 'https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269', type: 'S' },
      { title: 'Lag (2018:1277) om elektroniska fakturor till följd av offentlig upphandling (Riksdagen)', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/', type: 'O' },
    ],
  }),
```

`b2g.headline` and `timeline[0]` (1 April 2019) are the O items SE-734 and SE-739 and stand (section I).

### D. `src/timeline.js`

No SE node exists. Nothing to add.

### E. `src/checklists.js`

No SE-specific entry. Nothing to change.

### F. `src/oss.js` and `src/products.js`

| Row | Ledger | Key | Verdict | Note |
|---|---|---|---|---|
| 22 | SE-1202 | `PORTALS.SE` | **NOT YET CHECKED** | Focus 10. No change. `PORTAL_CHECK.SE` stays `'S'`. |
| 23 | SE-1423 | `food.SE` | **CLEARED** (O) | ML 9 kap. 19 §: "Skatt tas ut med 6 procent … för leverans, unionsinternt förvärv och import av sådana livsmedel som avses i artikel 2 i EU:s livsmedelsförordning, med undantag för 1. vatten … 2. spritdrycker, vin och starköl. Skatt ska dock tas ut med 6 procent … för … vatten som tappats på flaskor"; heading "/Rubriken upphör att gälla U:2028-01-01/"; "19 § /Ny beteckning 9 kap. 3 § U:2028-01-01/"; 3 §: "/Träder i kraft I:2028-01-01/ Skatt tas ut med 12 procent … livsmedel" (Lag 2026:119). TEDB 6.0 "Foodstuffs (including beverages but excluding alcoholic beverages) …". Both `until: '2027-12-31'` and `from: '2028-01-01'` cells stand. |
| 24 | SE-1424 | `restaurant.SE` | **CLEARED** (O) | ML 9 kap. 5 §: "Skatt tas ut med 12 procent … för restaurang- och cateringtjänster, med undantag för den del av tjänsten som avser spritdrycker, vin och starköl." TEDB 12.0 "Restaurant and catering services … Excluding alcoholic beverages". |
| 25 | SE-1425 | `books.SE` | **CLEARED** (O) | ML 9 kap. 9 §: books, newspapers and periodicals 6%, "under förutsättning att varorna inte helt eller huvudsakligen är ägnade åt reklam"; 13 §: electronic supplies of such products, not products "helt eller huvudsakligen" of advertising, moving image or audible music. Optional precision (not counted): add "Electronic products that are mainly moving image or audible music are excluded." |
| 26 | SE-1426 | `medicines.SE` | **CLEARED** (O) | ML 10 kap. 13 §: "Från skatteplikt undantas 1. leveranser av läkemedel till sjukhus, 2. leveranser av läkemedel som lämnas ut enligt recept"; 13 kap. 10 § list of exempt transactions with a right to deduct includes "13 § om läkemedel". TEDB has no medicines row; the cell keeps `rate: null`. |
| 27 | SE-1427 | `air.SE` | **CLEARED** (O) | ML 9 kap. 8 §: "6 procent … för persontransporttjänster, med undantag för sådan transport där resemomentet är av underordnad betydelse"; 6 kap. 39 §: "En persontransporttjänst är tillhandahållen inom landet, om transporten inte till någon del genomförs i ett annat land." TEDB: "Domestic transports of passengers are subject to the reduced rate … International transports of passengers are exempted." The Act has no carve-out for air transport; "domestic flights" follows from the general rule. The exemption of international transport rests on the TEDB comment. |
| 28 | SE-1428 | `transport.SE` | **CLEARED** (O) | As row 27. |
| 29 | SE-1429 | `accommodation.SE` | **CLEARED** (O) | ML 9 kap. 4 §: "12 procent … för rumsuthyrning i hotellrörelse eller liknande verksamhet samt upplåtelse av campingplatser och motsvarande i campingverksamhet." |
| 30 | SE-1430 | `culture.SE` | **CLEARED WITH EDIT** (O) | ML 9 kap. 14 §: 6% for admission to concerts, circus, theatre, opera, ballet and similar performances; dance events; "tillträde till och förevisning av djurparker och förevisning av naturområden utanför tätort samt av nationalparker, naturreservat, nationalstadsparker och Natura 2000-områden. Lag (2026:841)" (shown without a future-date marker). 15 §: museum and library services in 10 kap. 30 § 2 and 4 that are not exempt. 10 kap. 30 § 4: museum exhibitions exempt where run or continuously supported by the public. TEDB: "Admission to amusement parks and cinemas are subject to the standard VAT rate." New note: `'Concerts, circus, theatre, opera, ballet, dance events, zoos, and display of nature areas outside towns, national parks and nature reserves (9 kap. 14 §, as amended by Lag 2026:841). Museum services are 6% unless exempt (publicly run or supported museums). Cinemas and amusement parks are taxed at 25%.'` |

Product records: the eight cells already carry PR-B records (2026-12-08, `SE_ML`, O). Replace those eight lines (157 to 164 of `RECORDS`) with the lines below (not an addition). `TEDB` is the TEDB constant already used in that file; if it is not defined there use `https://ec.europa.eu/taxation_customs/tedb/#/vat-search`.

```js
  { cat: 'food', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 23' },
  { cat: 'restaurant', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 24' },
  { cat: 'books', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 25' },
  { cat: 'medicines', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 26' },
  { cat: 'air', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 27' },
  { cat: 'transport', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 28' },
  { cat: 'accommodation', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 29' },
  { cat: 'culture', state: 'SE', type: 'O', url: SE_ML, checked: '2026-12-09', ref: 'CV-SE row 30' },
```

### G. `src/legal.js` → `se`

All topic rows: `checked: '2026-12-09'`, `checkType: 'O'`, `url` = the ML address (SE `main`) unless stated. Rows 1077, 1080, 1081, 1082, 1083, 1085 and 1086 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled). Existing topics (`content`, `simplified`, `retention`, `smallbiz`) are O items out of scope; I re-read 17 kap. 24 to 26 §, 28 § area and BFL 7 kap. 2 § (section I) and they stand.

| Row | Ledger | Key | Verdict | Evidence |
|---|---|---|---|---|
| 15 | SE-1077 | `deadline` | **CLEARED WITH EDIT** (O) | ML 17 kap. 16 §: "Faktura för bygg- eller anläggningstjänster … ska utfärdas senast vid utgången av den andra kalendermånaden efter den månad då tjänsterna tillhandahållits eller varorna levererats."; 17 §: intra-EU exempt goods (10 kap. 42 §) "senast den femtonde dagen i den månad som följer på den månad då den beskattningsgrundande händelsen … inträffar"; 18 §: same for services in the periodic summary (35 kap. 2 § första stycket 2 SFL). 19 § summary invoices must respect 16 to 18 §§. 17 kap. contains no general deadline for other invoices (read 10 to 19 §§). |
| 16 | SE-1080 | `einvoice` | **CLEARED WITH EDIT** (O) | ML 17 kap. 20 §; E-LAG 4 and 5 §§ and Övergångsbestämmelser (1 April 2019). |
| 17 | SE-1081 | `reverse` | **CLEARED WITH EDIT** (O) | ML 17 kap. 24 § point 14: "när förvärvaren är skyldig att betala mervärdesskatten, uppgiften omvänd betalningsskyldighet". 16 kap.: 6 § (services related to Swedish real estate, non-established supplier), 8 § (electricity, gas, heat, cooling), 9 § (6 kap. 33 § services), 10 § (three-party trade), 11 § (investment gold), 12 § (raw and semi-finished gold), 13 § (construction), 14 § (waste and scrap), 15 § (emission allowances), 16 § (mobile phones, integrated circuits, consoles, tablets, laptops: "överstiger 100 000 kronor" in one invoice). |
| 18 | SE-1082 | `rates` | **CLEARED WITH EDIT** (O) | ML 9 kap. 2 § "25 procent … om inte annat följer av 4-19 §§"; 12% in 3 to 7 § region as read (4 § hotels and camping, 5 § restaurant and catering, 6 § art, 7 § repairs; 3 § food from 1 January 2028); 6% in 8 to 19 §§ (8 § passenger transport, 9 § books and newspapers, 14 § admissions, 18 § sport, 19 § food until 31 December 2027). From 1 January 2028 (Lag 2026:119) 2 § refers to "3-18 §§". |
| 19 | SE-1083 | `oss` | **CLEARED WITH EDIT** (O; chapter and sections) | ML 22 kap. 3 § (non-Union scheme), 4 § (Union scheme), 5 § (import scheme, "högst 150 euro"); identification decisions 9 to 31 §§; declaration and payment 34 to 44 §§. Focus 4. |
| 20 | SE-1085 | `reporting` | **CLEARED WITH EDIT** (O) | SFL 35 kap. 2 §: periodic summary of intra-EU goods and of services where the buyer owes the VAT; 3 §: monthly for goods, quarterly for services ("Om uppgifter ska lämnas avseende både varor och tjänster … för varje kalendermånad"); 9 §: "senast 1. den 25 i månaden efter … om den lämnas elektroniskt, eller 2. den 20 … i andra fall". EC: "There is currently no real-time reporting system in Sweden. Under ViDA, digital reporting based on eInvoicing will apply to intra-EU B2B transactions from 1 July 2030." |
| 21 | SE-1086 | `penalties` | **CLEARED WITH EDIT** (O; general rules) | ML 16 kap. 23 §: "Den som felaktigt debiterar mervärdesskatt på en faktura eller liknande handling är betalningsskyldig till staten för beloppet." SFL 49 kap. 4 § (surcharge on an incorrect statement), 5 § (when a statement is incorrect), 11 §: "Skattetillägg på annan skatt är 20 procent av den skatt som, om den oriktiga uppgiften hade godtagits, inte skulle ha bestämts …" (40% is for final tax and supplementary tax; 56 kap. 3 § lists income-tax-type taxes, not VAT). SFL 48 kap. 1 § and 6 §: late periodic summary "periodisk sammanställning 1 250 kronor". No penalty specific to invoice content found. |

Paste-ready topic lines (MS_TOPICS order: content, deadline, simplified, retention, einvoice, reverse, rates, oss, smallbiz, reporting, penalties). `ML_URL` is the `main.url`; `content`, `simplified`, `retention` and `smallbiz` stay as they are.

```js
      deadline: { art: '17 kap. 16 § (construction services: by the end of the second calendar month after the month of supply); 17 § and 18 § (intra-EU exempt supplies of goods, and services reported in the periodic summary: by the 15th day of the month after the chargeable event). No general deadline for other invoices in 17 kap.', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/', checked: '2026-12-09', checkType: 'O' },
      einvoice: { art: '17 kap. 20 § (an e-invoice may be issued only if the recipient approves); Lag (2018:1277) 4 and 5 §§ (public procurement: supplier invoices must be e-invoices conforming to the European standard, buyers must receive and process them; in force 1 April 2019)', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/', checked: '2026-12-09', checkType: 'O' },
      reverse: { art: '17 kap. 24 § point 14 (state "omvänd betalningsskyldighet"); domestic reverse charge in 16 kap. 10 to 16 §§: three-party trade (10 §), investment gold (11 §) and raw gold (12 §), construction services (13 §), waste and scrap (14 §), emission allowances (15 §), mobile phones, integrated circuits, consoles, tablets and laptops above SEK 100,000 per invoice (16 §); non-established suppliers in 6 to 9 §§', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/', checked: '2026-12-09', checkType: 'O' },
      rates: { art: '9 kap. 2 § (25%); 12% under 3 to 7 §§ (hotel rooms and camping, restaurant and catering, art, repairs; food from 1 January 2028); 6% under 8 to 19 §§ (passenger transport, books and newspapers, admissions, sport; food until 31 December 2027). From 1 January 2028 food moves to 3 § at 12% (Lag 2026:119)', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/', checked: '2026-12-09', checkType: 'O' },
      oss: { art: '22 kap. 3 to 5 §§ (non-Union scheme, Union scheme, import scheme); identification decisions 9 to 31 §§; declaration and payment 34 to 44 §§. Amended from 1 January 2027 by Lag (2026:1918)', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'No real-time reporting. Skatteförfarandelagen 35 kap. 2, 3 and 9 §§: periodic summary (periodisk sammanställning) of intra-EU supplies, monthly for goods and quarterly for services, due on the 25th of the following month if filed electronically (otherwise the 20th). Digital reporting for intra-EU B2B transactions under ViDA from 1 July 2030', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/skatteforfarandelag-20111244_sfs-2011-1244/', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'ML 16 kap. 23 § (VAT wrongly charged on an invoice is payable to the State); Skatteförfarandelagen 49 kap. 4, 5 and 11 §§ (skattetillägg of 20% of the tax understated through an incorrect statement); 48 kap. 1 and 6 §§ (förseningsavgift SEK 1,250 for a late periodic summary). No penalty specific to invoice content found', url: 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/skatteforfarandelag-20111244_sfs-2011-1244/', checked: '2026-12-09', checkType: 'O' },
```

Optional `rules` entries, if the COO wants Lag 2018:1277 and the SFL listed beside the BFL (O, checked '2026-12-09', URLs as in the tables above): `{ title: 'Lag (2018:1277) om elektroniska fakturor till följd av offentlig upphandling', cite: 'SFS 2018:1277', url: <E-LAG>, type: O, checked: '2026-12-09' }` and `{ title: 'Skatteförfarandelag (2011:1244)', cite: 'SFS 2011:1244', url: <SFL>, type: O, checked: '2026-12-09' }`. `lastAmendment` stays `null`; the ML page shows "t.o.m. SFS 2026:1918", which may be given as the amendment status.

---

## H. `src/verified.js` (suggested batch)

```js
// Country verification SE (docs/country-verify/se-verified.md), checked 9 December 2026.
// O = opened (the Commission page, TEDB, the Acts on riksdagen.se); S = search extract (regeringen.se and skatteverket.se refuse the proxy).
const SE_EC = `${EC}467108902/eInvoicing+in+Sweden`;
const SE_ELAG = 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20181277-om-elektroniska-fakturor-till_sfs-2018-1277/';
const SE_ML_URL = 'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/mervardesskattelag-2023200_sfs-2023-200/';
const SE_DIR = 'https://www.regeringen.se/rattsliga-dokument/kommittedirektiv/2026/02/dir.-20269';
const SE_PROV = 'https://skatteverket.se/servicelankar/otherlanguages/inenglishengelska/informationtoproviderselectronicordersandinvoices.4.7eada0316ed67d728240f4.html';
const cvse = (type, url, row) => recAt(type, url, `CV-SE row ${row}`, '2026-12-09');
const CV_SE = { SE: {
  'b2b.status': cvse('O', SE_EC, 1), 'timeline[1]': cvse('O', SE_EC, 2),
  'b2b.details[0]': cvse('O', SE_EC, 3), 'b2g.details[0]': cvse('O', SE_ELAG, '4 (as edited)'),
  'sources[0]': cvse('O', SE_EC, 5), 'sources[1]': cvse('S', SE_PROV, '6 (as edited)'),
  'sources[2]': cvse('S', SE_DIR, '7 (as edited)'), 'sources[3]': cvse('O', SE_ELAG, '8 (replaces vatcalc)'),
  'b2b.details[1]': cvse('O', SE_ML_URL, '9 (as edited)'), 'b2b.formats': cvse('O', SE_EC, '10 (as edited)'),
  'b2b.channel': cvse('O', SE_EC, '11 (as edited)'), 'b2g.formats': cvse('O', SE_ELAG, '12 (as edited)'),
  'b2g.channel': cvse('O', SE_EC, 13),
} };
// add CV_SE to the merge list after CV_SK
```

- Apply each text edit together with its record. No record for `national[0]` (row 14, rejected) or the removed vatcalc source.
- `ITEMS.SE` (`b2b.status`, `timeline[1]`) can stay; CV_SE carries O records for both. The S record `RECORDS.SE['timeline[1]']` on regeringen.se is replaced by the O record above.
- Set `STATUS_TYPE.SE = 'O'` and `STATUS_CHECKED.SE = '2026-12-09'` (row 1).
- `PORTALS.SE` (row 22): no change. Legal rows: section G. Product records: section F. `RECORDS.SE.simplified` (GV4-7 C SE) and `b2c.status`, `b2g.status` (GV4-1) stay.

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| SE-727 | `standardRate` | Stands. TEDB: STANDARD "25.0", `situationOn` 2026/07/01; ML 9 kap. 2 §. |
| SE-733 | `b2c.status` | Stands. EC: "Business-to-Consumers (B2C) mandate … NO". |
| SE-734 | `b2g.status` | Stands. EC: "Since 1 April 2019, The Act on electronic invoicing in public procurement (2018:1277) requires suppliers to send eInvoices compliant with EN 16931 …". |
| SE-738, SE-1078 | `simplified` | Stands. ML 17 kap. 26 §: "fakturans totalbelopp inte överstiger 4 000 kronor inklusive mervärdesskatt"; or trade practice (2.); or credit-note-type documents (3.); or small-business exemption (4.). |
| SE-1076 | `content` | Stands. 17 kap. 24 § (17 points); 25 §: points 9 to 11 may be omitted where the buyer owes the VAT. |
| SE-1079 | `retention` | Stands. BFL 7 kap. 2 §: "bevaras fram till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades". |
| SE-739 | `timeline[0]` | Stands. E-LAG: "träder i kraft den 1 april 2019". |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 12 | SE-728, 729, 737, 740, 742, 1423, 1424, 1425, 1426, 1427, 1428, 1429 |
| CLEARED WITH EDIT | 15 | SE-730, 731, 732, 735, 736, 743, 744, 1077, 1080, 1081, 1082, 1083, 1085, 1086, 1430 |
| REJECTED | 2 | SE-741, 745 |
| NOT YET CHECKED | 1 | SE-1202 (OSS portal address) |

12 + 15 + 2 + 1 = 30 in-scope ledger items.

Evidence: all 12 cleared without edit are O. Of the 15 edits, 13 are O (SE-730, 731, 732, 735, 736, 1077, 1080, 1081, 1082, 1083, 1085, 1086, 1430) and 2 are S (SE-743, 744, title at exact URL).

**SE verified: 27 cleared (25 O, 2 S), 15 cleared with edit, 2 rejected, 1 still not yet checked.** (The 27 cleared include the 15 edits; "15 cleared with edit" is a subset.)

Researcher findings I changed:
- SE-731: researcher CONFIRMED "Peppol BIS Billing 3.0 (voluntary)" for B2B; no source requires or names Peppol for B2B, so I edit it.
- SE-732: researcher NOT FOUND; I clear a replacement text that the Act and EC support.
- SE-736: researcher CONFIRMED; edited to name EN 16931 first and the parties' right to agree another standard (E-LAG 4 §).
- SE-730: "PDF" dropped (not in any source), as the researcher noted.
- SE-743: researcher NOT FOUND; my exact-title search lists the `src` URL, so S with a corrected title and type.
- SE-744: researcher S unopened; cleared as S (title at exact URL; content O on EC), with the real title.
- SE-1081: researcher listed "non-established suppliers 6 to 9 §§" and "investment gold (11, 12 §§)"; I split 11 § (investment gold) and 12 § (raw gold) and added 10 § (three-party trade).
- SE-1082: researcher's 12% range "4 to 7 §§" is right for the current text; I add the 3 § food rule from 2028 and the 2028 numbering.
- SE-1086: the 20% is shown as "tax other than final tax and supplementary tax" based on SFL 49 kap. 11 § and 56 kap. 3 §; the wording avoids a claim about invoice errors.
- SE-1202: researcher gave two addresses; search gives a third. Not cleared.
- The E-LAG URL in the research redirects (308); the canonical address is in the tables.

## Still open

1. **SE-1202 (OSS portal):** three disagreeing addresses; skatteverket.se refuses the proxy. Needs the page opened.
2. **Skatteverket and regeringen.se pages (SE-743, 744):** S only; upgrade to O if the hosts open.
3. **Not covered by the ledger:** the SEK 99,680 threshold is in ML 6 kap. 62 §, unchanged text 2026 and 2027 (O, seen); not in any profile text.
4. **Not re-checked this round:** 18 kap. (SEK 120,000 small-business limit, SE-1084 is O) and 17 kap. 31 to 37 §§ (retention of invoices, platform records).

---

## Pro version facts (Sweden)

Only what the sources I opened show. "O" = opened by me.

| # | Fact | Verdict | Wording / evidence |
|---|---|---|---|
| P1.1 | Mandates | **CLEARED** (O) | "There are no B2B or B2C e-invoicing mandates in Sweden; a government inquiry (Dir. 2026:9, 5 February 2026) assesses domestic e-invoicing and digital reporting and reports by 30 November 2027." EC. |
| P1.2 | Public procurement | **CLEARED** (O) | "Suppliers must send EN 16931 e-invoices to contracting authorities and entities, which must receive and process them (Lag 2018:1277, in force 1 April 2019; for procurements started from that date). The parties may agree another standard." E-LAG 4, 5 § and transition rule 2; EC "regardless of contract value". |
| P1.3 | Network | **CLEARED** (O) | "No central platform: a decentralised Peppol network; Peppol BIS Billing 3 is the CIUS, used as is. From 1 July 2026 the National Agency for Public Procurement (Upphandlingsmyndigheten) is the Peppol Authority." EC. |
| P2.1 | E-invoice needs consent | **CLEARED** (O) | "An e-invoice may be issued only if the recipient approves." ML 17 kap. 20 §. |
| P2.2 | Invoice deadlines | **CLEARED** (O) | Construction services: end of the second month after the month of supply (16 §); intra-EU exempt goods and periodic-summary services: 15th of the next month (17, 18 §§). No general deadline in 17 kap. |
| P2.3 | Reverse charge | **CLEARED** (O) | State "omvänd betalningsskyldighet" (17 kap. 24 § p. 14); domestic cases in 16 kap. 10 to 16 §§ (row 17). |
| P3.1 | Periodic summary | **CLEARED** (O) | Monthly for goods, quarterly for services; due the 25th (electronic) or 20th; SEK 1,250 late fee. SFL 35 kap. 3, 9 §§; 48 kap. 6 §. |
| P3.2 | Retention | **CLEARED** (O) | "Until the end of the seventh year after the calendar year in which the financial year ended." BFL 7 kap. 2 §. |
| P3.3 | Penalties | **CLEARED** (O, general) | VAT wrongly charged on an invoice is payable (ML 16 kap. 23 §); skattetillägg 20% (SFL 49 kap. 11 §). No invoice-content penalty found. |
| P3.4 | Food rate | **CLEARED** (O) | 6% to 31 December 2027, 12% from 1 January 2028 (ML 9 kap. 19 §, 3 §). |

Pro totals: 10 rows, 10 cleared, 0 not cleared.
