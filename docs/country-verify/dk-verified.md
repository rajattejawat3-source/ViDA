# DK Denmark: independent verification (verifier brief, Growth house rules)

Verifier: independent verifier for DK. I did not read the researcher's saved copies in the scratchpad. I re-opened every O source myself.
Input:
- `docs/country-verify/dk-research.md` (37 in-scope ledger items, finished 10 December 2026).
- The DK items in `docs/verification-ledger.json` (DK-115 to DK-137, DK-955 to DK-966, DK-1182, DK-1263 to DK-1270). DK-115, 122, 129, 131, 955, 959, 960 are O and out of scope; I re-read the ones that touch this work in passing (section I).
- The current text in `src/others.js` (`DK`), `src/legal.js` (`dk`; `MS_TOPICS` order), `src/products.js` (DK cells), `src/oss.js` (`PORTALS.DK`), `src/verified.js`. `src/timeline.js` has no DK node (only a comment) and `src/checklists.js` has no DK items; nothing to verify there.

Checked on **10 December 2026**; records carry `checked '2026-12-09'` as the brief says. Row numbers are the research row numbers (1 to 37). Records use `ref: 'CV-DK row n'`.

**Method.**
- Opened with curl's default user-agent (type **O**): retsinformation.dk XML and PDF, ec.europa.eu (Commission page; TEDB REST API). I converted them to text in my own scratchpad folder (`scratchpad/dkv/`).
- Blocked hosts: I tried erhvervsstyrelsen.dk, nemhandel.dk and skat.dk once each (proxy 403, "connect_rejected") and did not retry or work round them. No other blocked host was tried. For them I used web-search extracts only (type **S**). A search summary is the search tool's own paraphrase; only text it marks as a quotation counts as an extract.
- **S rule.** An S item clears only on a verbatim extract (S-q) or on two independent official extracts that agree (S-p, medium). Vendor, adviser, press and Wikipedia pages were leads only.
- No personal data was sent. I edited no code, data, tests or README, ran no state-changing git and no build.

## Pages I opened (tags used below)

| Tag | URL | Result |
|---|---|---|
| DK_EC | https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108882/eInvoicing+in+Denmark | 200 (171 KB). Stamp "UNVERIFIED", "Last updated: Oct 19, 2026 21:50". |
| TEDB | POST https://ec.europa.eu/taxation_customs/tedb/rest-api/vatSearch (page …/tedb/#/vat-search); my own request, `selectedMemberStates` [7] (= DK), dateTo 2026/12/10 | 200. DK: STANDARD 25.0, `situationOn` 2026/07/01; seven "Exempted" 0.0 rows (passenger transport, charity, authors and artists, cultural admission, sport admission, funerals; see section F). No food, restaurant, medicine, accommodation or book row. |
| MOMS | https://www.retsinformation.dk/api/pdf/241297 | 200. "Udskriftsdato: torsdag den 10. december 2026", "LBK nr 209 af 27/02/2024 (Gældende)". Header lists later changes: Lov 332/2024, 1473, 1489, 1693, 1694, 1695, 1703/2024, 1783/2025, 763/2026, 1001/2026. The print still shows the old text of § 48 and does not merge them. |
| MBEK | https://www.retsinformation.dk/eli/lta/2023/1435 (XML) | 200. BEK 1435 of 29/11/2023, "Valid". The four later amending orders (BEK 1075/2024, 1158/2024, 518/2025, 850/2025; opened) touch only momsloven section numbers in their own text and none of §§ 58, 59, 60, 66, 68, 92. |
| BOG | https://www.retsinformation.dk/eli/lta/2022/700 (XML) | 200. Lov 700/2022, "Valid", text as given on 24 May 2022 (last-change stamp 2025-03-25). |
| B811 | https://www.retsinformation.dk/eli/lta/2026/811 | 200. BEK 811 of 22/09/2026, "Valid". |
| B97 | https://www.retsinformation.dk/eli/lta/2023/97 | 200. BEK 97/2023 as issued. |
| B1811 | https://www.retsinformation.dk/eli/lta/2023/1811 | 200. |
| L1764 | https://www.retsinformation.dk/eli/lta/2023/1764 | 200. |
| B206 | https://www.retsinformation.dk/eli/lta/2011/206 | 200. BEK 206/2011, "Valid" (changed 2023-12-30). |
| B354 | https://www.retsinformation.dk/eli/lta/2010/354 | 200. BEK 354/2010 "Valid" (OIOUBL order). |
| B991 | https://www.retsinformation.dk/eli/lta/2004/991 | 200, metadata only ("Historic"; no body text). |
| B1342, B297, B1383, B1643 | …/2023/1342, …/2025/297, …/2023/1383, …/2023/1643 | 200. |
| L332, L1693, L1695, L1001, L1473, L1489, L1694, L1703, L1783, L763 | …/2024/332, …/2024/1693, …/2024/1695, …/2026/1001, …/2024/1473, …/2024/1489, …/2024/1694, …/2024/1703, …/2025/1783, …/2026/763 | 200. |

Search extracts (S; hosts refuse the proxy):

| Tag | URL | What the extract gives |
|---|---|---|
| NH_EF | https://nemhandel.dk/e-fakturering-bliver-den-nye-faelles-maade-fakturere | Returned for my exact-phrase query ("automatisk tilmelde alle de slutkunder …"), title "E-fakturering bliver den nye fælles måde at fakturere". The erhvervsstyrelsen.dk address in `sources[1]` was **not** returned. Same sentence quoted: "Dette krav ændres fra den 1. marts 2027 til, at udbyderne automatisk skal tilmelde alle de slutkunder, der bruger deres system til Nemhandelsregistret." |
| ES_NYE | https://erhvervsstyrelsen.dk/vejledning-nye-krav-til-registrerede-bogfoeringssystemer-effektiv-og-sikker-e-fakturering | Listed; per the search summary it gives the same 1 March 2027 date for the MitID validation and the four-week opt-out. |
| ERST_MAR | https://nemhandel.dk/sites/default/files/2026-03/Dokumentstrategi_h%C3%B8ringsnotat_ERST_040326_alirodocs-a_WA.pdf | Listed at the exact URL, title "Strategi for dokumentstandard for e-faktura i Nemhandel". Summary: OIOUBL 2.1 kept until the move to Peppol BIS 4; transition "2028-2029", expected complete mid-2029. The phrase "medio 2029" was **not** returned as a quotation, so it is a paraphrase here. |
| NH_3 | https://nemhandel.dk/oioubl-30-aflyses-tillmeld-dig-til-naeste-nemhandelsforum-24-februar-i-koebenhavn-0 | Returned for my exact-phrase query "OIOUBL 3.0 aflyses"; title "OIOUBL 3.0 aflyses - tilmeld dig til næste Nemhandelsforum 24. februar i København". **S-q** (title). |
| SKAT_OSS | https://skat.dk/en-us/businesses/vat/vat-on-international-trade/vat-on-sales-to-private-individuals/sales-to-private-consumers-in-the-eu/vat-one-stop-shop/register-your-business-for-vat-one-stop-shop | Returned first, title "VAT One Stop Shop". Summary: registration with MitID; effective on the first day of the calendar quarter after submission. |

## Blocked for me (not worked around)

| Host | Result |
|---|---|
| erhvervsstyrelsen.dk, nemhandel.dk, skat.dk | proxy 403 (one attempt each) |
| erst.dk, digst.dk, info.skat.dk, skm.dk, ft.dk, fiscal-requirements.com | listed as refused in the brief; not tried |
| retsinformation.dk, ec.europa.eu | **work** (historic orders return metadata only) |

## Focus checks (answers first)

1. **BEK 811/2026 dates (row 3, CLEARED WITH EDIT, O).** § 2: "Stk. 1. Bekendtgørelsen træder i kraft den 29. september 2026. Stk. 2. § 1, nr. 6 træder i kraft den 1. marts 2027. Stk. 3. § 1, nr. 7 træder i kraft den 1. januar 2028." § 1 nr. 6 inserts § 5 a: the provider "skal sikre identiteten på de kunder og slutkunder, der anvender systemet, ved at: 1) Bekræfte identiteten af alle nye kunder og slutkunder, som er registreret i CVR, ved krav om legitimation med MitID ved første login. 2) … alle eksisterende …". Bilag 2 pt 6: "Når en ny slutkunde har bekræftet sin identitet med MitID i systemet, skal systemet ved automatisk opslag kontrollere, om den pågældende slutkunde er tilmeldt e-fakturering … Systemet eller udbyderen skal herefter orientere de slutkunder, som ikke allerede er tilmeldt …, om at de vil blive tilmeldt, medmindre de inden for fire uger aktivt tilkendegiver, at de ikke ønsker at blive tilmeldt." and "… skal inden for fire uger efter udløbet af svarfristen håndtere tilmeldingen". Pt 7 repeats this for existing customers "efter implementeringen af kravet om identitetsbekræftelse". So the law ties the registration step to the MitID check, and the check starts on 1 March 2027. The sentence "automatically register all end customers from 1 March 2027" is the guidance wording (NH_EF, ES_NYE: S; the quoted sentence is on one page and the date agrees on the second: S-p, medium). **The edited text below uses only the O wording**, so it clears as O. The date 29 September 2026 is correct (O).
2. **Bilag 2 names no format (row 2, O).** BEK 811 § 1 nr. 17 replaces Bilag 2 from 29 September 2026. The new text: "Det digitale standard bogføringssystem skal understøtte automatisk fremsendelse og modtagelse af e-faktura igennem den fælles digitale infrastruktur, som defineret i lov nr. 1764 af 28. december 2023 …" and pt 2 "i alle de netværk i den fælles digitale infrastruktur som understøtter disse dokumenter". "OIOUBL" and "Peppol BIS" appear in BEK 97/2023 as issued ("e-faktura via Nemhandel i OIOUBL-format", "Peppol BIS-format"), not in the replacement. BEK 1811/2023 § 3(1) defines the infrastructure: "består af følgende netværk … 1) nemhandel, og 2) peppol." The current text "registered … able to handle e-invoices in OIOUBL and Peppol BIS" is therefore out of date, and "registered" is too strong (see 3).
3. **Bookkeeping Act § 16 scope (row 2, O).** § 16(1): the duty applies to firms that must file an annual report under the Annual Accounts Act § 3(1), "eller hvor nettoomsætningen i 2 på hinanden følgende indkomstår overstiger 300.000 kr."; § 16(2): the system must be "registreret efter § 20, stk. 1" or, if not registered, meet § 15 and its rules. Not every business must use a *registered* system. In force: BEK 1342/2023 § 1 (financial years from 1 July 2024 with a registered system, from 1 January 2025 with an unregistered one; annual-report firms) and BEK 297/2025 § 1-2 (the DKK 300,000 firms, from the first financial year from 1 January 2026). I read the Act as issued on 24 May 2022 (last-change stamp 25 March 2025); a later change to § 16 is not excluded, so the scope is O at medium.
4. **DKK 3,000 (row 14, O).** MBEK § 66(1): "En virksomhed kan over den enkelte leverance udstede en forenklet faktura …, hvis virksomheden i det enkelte tilfælde leverer varer eller ydelser for højst 3.000 kr." It is a per-delivery limit for any business. "Mainly to consumers" is § 66(2) (a duty to use simplified invoices) and § 66(5) adds the full-invoice cases (ligningslovens § 8 V, or services to a private consumer of DKK 5,000 or more). The current sentence joins them wrongly.
5. **§ 48 repealed (row 21, O) and a correction to the researcher.** Lov 332/2024 § 1 nr. 22: "§ 48 ophæves.", in force 1 January 2025 (§ 2(2): "§ 1, nr. 1, 2, 4-12, 19-23 og 27-29"). But the new Chapter 17 a, including § 71 e, was in Lov 332/2024 § 1 **nr. 28**, and Lov 1693/2024 **§ 3** repeals that nr. 28 ("1. § 1, nr. 28, ophæves. 2. I § 2, stk. 2, ændres »og 27-29,« til: », 27 og 29,«"). The chapter is re-inserted by **Lov 1693/2024 § 1 nr. 5** (in force 1 January 2025, § 4). Its § 71 e(1): "… fritaget fra registreringspligten efter § 47, stk. 1, og for at betale afgift, når den årlige omsætning her i landet, der kan henføres til disse afgiftspligtige leverancer, ikke overstiger 50.000 kr., jf. dog stk. 3, 4 og 8." So the threshold is still DKK 50,000, but the source act is Lov 1693/2024, and the artists' first-sale limit in § 71 e(2) is **DKK 350,000**, not 300,000 (the research quoted the repealed Lov 332/2024 text). The `MBEK § 92(1)` still says "momslovens §§ 48 og 50": a cross-reference not updated; do not cite it for the threshold.
6. **B2G "1 Feb 2005" (row 6, REJECTED).** No page I could open states it. B991 (the 2004 order) is metadata only. B206 § 14(2) repeals it from 17 March 2011. BEK 354/2010 (O) says "OIOUBL er en teknisk videreudvikling af standarden OIOXML elektronisk regning", "Offentlige myndigheder … skal fra og med 1. maj 2011 sende og modtage regninger udarbejdet i OIOUBL-standarden" and "Indtil 1. maj 2011 skal offentlige myndigheder kunne modtage regninger udarbejdet i OIOXML-standarden". The string "den 1. februar 2005" occurs there only as an example date in field descriptions of the OIOXML annex, not as a mandate date. A web search gave non-official pages and a paraphrase only. Do not state 2005 or 1 February 2005.
7. **Commission page out of date (O).** DK_EC says "OIOUBL 3.0, mandatory since 15 November 2025" and cites "Bekendtgørelse nr. 346 af 15/03/2019" for B2G. NH_3 (S-q on title) shows OIOUBL 3.0 was cancelled, and BEK 1643/2023 § 1-2 (O) repeals BEK 346/2019 from 1 January 2024. I cite DK_EC only for: "no business-to-business (B2B) mandate"; "no business-to-consumer (B2C) mandate"; B2G mandate "YES"; OIOUBL "based on UBL 2.1 and supports Peppol BIS Billing 3.0"; "Denmark will phase out their national format, OIOUBL and transition to their new CIUS, NemHandel BIS 4 by 2029"; and "GLN/EAN numbers" as recipient identifiers. The page also carries the stamp "UNVERIFIED", so these are medium.
8. **`sources[1]` and `[2]` typed 'O'.** Never opened. `sources[1]` URL (erhvervsstyrelsen.dk) was not returned by search; the nemhandel.dk copy was. Both become type 'S' (rows 34, 35).
9. **Products: air and books.** Air passenger transport is zero-rated from 1 January 2025 (Lov 1693/2024 § 1 nr. 2 inserts § 34(1) nr. 22; nr. 1 excludes air from the § 13(1) nr. 15 exemption; § 4 in force 1 January 2025). `products.js` shows that correctly for air and in the transport note. **Books:** the dated entry for books until 30 June 2027 has `rate: null, basis: ''`, so before July 2027 the app says no rate while the Act has no book exemption (Chapter 7 holds only § 33). It should say 25% (row 27, paste-ready). From 1 July 2027 zero rate (Lov 1001/2026 § 1 and § 2; O) is shown correctly.

---

## Results by target file and object

### A. `src/others.js` → `DK`: statuses, details, formats, channels

| Row | Ledger | Key | Verdict | Paste-ready text / evidence | Record (type, url) |
|---|---|---|---|---|---|
| 1 | DK-116 | `b2b.status` (+ headline) | **CLEARED** (S→O) | DK_EC: "There is no business-to-business (B2B) mandate. However, under the 2022 Bookkeeping Act, businesses must ensure their systems are capable of sending and receiving eInvoices"; BOG § 15(1) nr 3: "Understøtte automatisering af administrative processer, herunder ved automatisk fremsendelse og modtagelse af e-fakturer"; MBEK § 68(4): "En virksomhed kan kun udstede elektroniske fakturaer til en modtager, der accepterer dette." Sending is voluntary. BOG § 18 only lets the minister make e-invoice registration a duty ("Erhvervsministeren kan … fastsætte regler om, at virksomheder … skal registrere deres transaktioner vedrørende køb og salg med e-fakturaer"); I found no order using it. | O, DK_EC |
| 2 | DK-117 | `b2b.details[0]` | **CLEARED WITH EDIT** (L→O) | `'Businesses that must file an annual report, or whose net turnover exceeds DKK 300,000 in two consecutive years, must use a digital bookkeeping system: either one registered with the Danish Business Authority or one that meets the requirements of the Bookkeeping Act. Registered standard systems must support automatic sending and receiving of e-invoices through the shared digital infrastructure (the Nemhandel and Peppol networks).'` Focus checks 2 and 3. BOG § 16(1)-(2); B811 Bilag 2 pt 1-2; B1811 § 3(1). | O, B811 |
| 3 | DK-118 | `b2b.details[1]` | **CLEARED WITH EDIT** (L→O) | `'Order 811/2026 took effect on 29 September 2026. From 1 March 2027 providers of registered bookkeeping systems must check customers’ identity with MitID. After a customer has confirmed its identity, a provider must tell any customer not yet registered for e-invoicing that it will be registered in Nemhandel unless it objects within four weeks, and must complete the registration within four weeks after that deadline. Sending e-invoices stays voluntary.'` Focus check 1. The guidance wording ("automatically register all end customers from 1 March 2027") is S-p only and is not used. | O, B811 |
| 4 | DK-119 | `b2b.details[2]` | **CLEARED WITH EDIT** (S→S-q + O) | `'OIOUBL 3.0 has been cancelled. Planned: OIOUBL is phased out in favour of Nemhandel BIS 4 (based on Peppol BIS 4) by 2029.'` Cancellation: NH_3, exact-phrase result with title "OIOUBL 3.0 aflyses …" (S-q). "By 2029": DK_EC (O): "Denmark will phase out their national format, OIOUBL and transition to their new CIUS, NemHandel BIS 4 by 2029." Dropped: "in early 2026" (no date seen on an official page) and "mid-2029" (the phrase "medio 2029" was not returned as a quotation; ERST_MAR summary only) and "2028 to 2029" (see row 7). | S, NH_3 |
| 5 | DK-123 | `b2g.status` (+ headline) | **CLEARED WITH EDIT** (S→O) | Status stays `mandatory`. `headline: 'E-invoicing to public bodies is mandatory: bills to public authorities must be sent so that they are received electronically (Order 206/2011), and public bodies receive them through the shared digital infrastructure (Nemhandel and Peppol).'` B206 § 5(1): "Regninger til offentlige myndigheder skal sendes, så de modtages elektronisk i et format, der er læseligt for den offentlige myndighed og umiddelbart kan indlæses i myndighedens fakturahåndterings- eller økonomisystem."; L1764 § 5(1): "Ved udveksling af elektroniske dokumenter og e-handel skal organer inden for den offentlige forvaltning anvende den fælles digitale infrastruktur, hvis den konkrete anvendelse understøttes af infrastrukturen."; DK_EC: B2G "YES". "Since 2005" removed (row 6). | O, B206 |
| 6 | DK-128 | `timeline[0]` | **REJECTED** | Focus check 6. "2005 … from 1 Feb 2005" is not on any page I could open. **Optional replacement (not a clearance of the old text; verifier-written, O):** `{ date: '2011', text: 'B2G: bills to public authorities must be sent electronically (Order 206/2011, in force 17 March 2011). Public authorities send and receive OIOUBL from 1 May 2011.' }` B206 § 5(1), § 14(1); B354 § 1(3). BEK 991/2004 (metadata only) shows an earlier order existed, so do not call 2011 the first mandate. | replacement only: O, B206 |
| 7 | DK-130 | `timeline[2]` | **CLEARED WITH EDIT** (S→O) | `{ date: '2029 (planned)', text: 'Move from OIOUBL to Nemhandel BIS 4, expected complete by 2029.' }` DK_EC "by 2029". The 2028 start and "mid-2029" are S only (ERST_MAR summary and the Erhvervsstyrelsen guidance summary agree on 2028-2029, but neither was returned as a quotation), so they are not stated. If the owners want "2028 to 2029", it is S-p (medium) only. | O, DK_EC |
| 8 | DK-120 | `b2b.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['OIOUBL (based on UBL 2.1) or Peppol BIS Billing 3.0 (voluntary)']` DK_EC: "The OIOUBL is a standard based on UBL 2.1 and supports Peppol BIS Billing 3.0"; "The country also supports Peppol BIS Billing 3.0". The label "OIOUBL 2.1" is S only (ERST_MAR summary). "Voluntary": MBEK § 68(4), row 1. Bilag 2 no longer names formats (focus check 2). | O, DK_EC |
| 9 | DK-121 | `b2b.channel` | **CLEARED** (L→O) | B1811 § 3(1): "består af følgende netværk til udveksling af forretningsdokumenter … 1) nemhandel, og 2) peppol."; B811 Bilag 2 pt 2 "i alle de netværk i den fælles digitale infrastruktur". | O, B1811 |
| 10 | DK-124 | `b2g.details[0]` | **CLEARED** (L→O) | B206 § 3(1) nr 1: "Myndighedens EAN-lokationsnummer."; § 4(1): a bill must "referere myndighedens oplysninger efter § 3, stk. 1, nr. 1 og 2"; DK_EC: "recipient identifiers (e.g. CVR, P, SE, GLN/EAN numbers)". | O, B206 |
| 11 | DK-125 | `b2g.formats` | **CLEARED WITH EDIT** (L→O) | `formats: ['OIOUBL (based on UBL 2.1)', 'Peppol BIS Billing 3.0']` DK_EC as row 8; B206 § 5(2): authorities "skal kunne modtage regninger udarbejdet i overensstemmelse med bekendtgørelse om information i og transport af OIOUBL elektronisk regning" (BEK 354/2010, Valid, B354). "2.1" as a version label is S only. | O, DK_EC |
| 12 | DK-126 | `b2g.channel` | **CLEARED** (L→O) | B1811 § 6(1): public bodies that use the infrastructure "skal være tilsluttet alle de inkluderede netværk"; § 6(2): they must treat shipments "ens, uanset hvilket netværk afsender vælger"; § 7(1): the business may choose the network. | O, B1811 |
| 13 | DK-132 | `national[0]` | **CLEARED WITH EDIT** (L→O) | Drop `bt: 'BT-49'`: the label is in no Danish text I opened and the EN 16931 text was not opened. `national: [{ label: 'Public buyer’s EAN/GLN number', value: '5798000012345', basis: 'Order 206/2011 § 3(1), § 4(1)', note: 'Routes the invoice to the right public body.', structuredOnly: true, only: ['b2g'] }]` B206 § 3(1) nr 1, § 4(1) (EAN-lokationsnummer; "GLN/EAN" from DK_EC). The `bt` field is optional in `engine.js`. | O, B206 |
| 14 | DK-127 | `simplified` | **CLEARED WITH EDIT** (L→O) | `simplified: 'A simplified invoice is allowed for a delivery of up to DKK 3,000. A business that sells only or mainly to private consumers must issue simplified invoices, and a VAT-registered buyer may ask for a full invoice. Services to a private consumer of DKK 5,000 or more need a full invoice.'` MBEK § 66(1), (2), (5). Focus check 4. | O, MBEK |

Paste-ready DK block for `src/others.js` (changed fields only; unchanged `vatIdExample`, `currency`, `suffix`, `b2c: none()` stay as they are):

```js
  DK: std({
    vatIdExample: 'DK12345678', currency: 'DKK', suffix: 'ApS', lastReviewed: '2026-12-09',
    simplified: 'A simplified invoice is allowed for a delivery of up to DKK 3,000. A business that sells only or mainly to private consumers must issue simplified invoices, and a VAT-registered buyer may ask for a full invoice. Services to a private consumer of DKK 5,000 or more need a full invoice.',
    b2b: { status: 'voluntary', headline: 'No obligation to send B2B e-invoices, but the Bookkeeping Act requires a digital bookkeeping system that can send and receive them.', details: ['Businesses that must file an annual report, or whose net turnover exceeds DKK 300,000 in two consecutive years, must use a digital bookkeeping system: either one registered with the Danish Business Authority or one that meets the requirements of the Bookkeeping Act. Registered standard systems must support automatic sending and receiving of e-invoices through the shared digital infrastructure (the Nemhandel and Peppol networks).', 'Order 811/2026 took effect on 29 September 2026. From 1 March 2027 providers of registered bookkeeping systems must check customers’ identity with MitID. After a customer has confirmed its identity, a provider must tell any customer not yet registered for e-invoicing that it will be registered in Nemhandel unless it objects within four weeks, and must complete the registration within four weeks after that deadline. Sending e-invoices stays voluntary.', 'OIOUBL 3.0 has been cancelled. Planned: OIOUBL is phased out in favour of Nemhandel BIS 4 (based on Peppol BIS 4) by 2029.'], formats: ['OIOUBL (based on UBL 2.1) or Peppol BIS Billing 3.0 (voluntary)'], channel: 'NemHandel or Peppol' },
    b2c: none(),
    b2g: { status: 'mandatory', headline: 'E-invoicing to public bodies is mandatory: bills to public authorities must be sent so that they are received electronically (Order 206/2011), and public bodies receive them through the shared digital infrastructure (Nemhandel and Peppol).', details: ['The public buyer is identified by its EAN/GLN location number.'], formats: ['OIOUBL (based on UBL 2.1)', 'Peppol BIS Billing 3.0'], channel: 'NemHandel or Peppol' },
    national: [{ label: 'Public buyer’s EAN/GLN number', value: '5798000012345', basis: 'Order 206/2011 § 3(1), § 4(1)', note: 'Routes the invoice to the right public body.', structuredOnly: true, only: ['b2g'] }],
    timeline: [{ date: '2011', text: 'B2G: bills to public authorities must be sent electronically (Order 206/2011, in force 17 March 2011). Public authorities send and receive OIOUBL from 1 May 2011.' }, { date: '2024–2026', text: 'Digital bookkeeping requirements phased in.' }, { date: '2029 (planned)', text: 'Move from OIOUBL to Nemhandel BIS 4, expected complete by 2029.' }],
    changes: [{ date: '2026-09-29', summary: 'Order 811/2026 took effect. From 1 March 2027 providers of registered bookkeeping systems must check customers’ identity with MitID, and then tell customers not yet registered for e-invoicing that they will be registered in Nemhandel unless they object within four weeks.', type: 'P', source: null }],
    sources: [
      { title: 'eInvoicing in Denmark (European Commission)', url: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108882/eInvoicing+in+Denmark', type: 'O' },
      { title: 'E-fakturering bliver den nye fælles måde at fakturere (Nemhandel, Erhvervsstyrelsen)', url: 'https://nemhandel.dk/e-fakturering-bliver-den-nye-faelles-maade-fakturere', type: 'S' },
      { title: 'Strategi for dokumentstandard for e-faktura i Nemhandel (ERST, consultation note, March 2026)', url: 'https://nemhandel.dk/sites/default/files/2026-03/Dokumentstrategi_h%C3%B8ringsnotat_ERST_040326_alirodocs-a_WA.pdf', type: 'S' },
    ],
  }),
```

Notes on the block:
- `timeline[0]` is the optional verifier replacement of row 6; if the owners prefer, drop the node instead (the 2005 text must go either way). The `timeline[1]` text "2024–2026" (DK-129, O) is unchanged.
- `changes[0]` (DK-131, O, out of scope) carried the same loose sentence as DK-118 and is reworded the same way; its existing record (`GV4-2 DK.changes[0]`, O, B811) still supports the date.
- The two non-official links (rows 36, 37) are removed; the app then no longer shows "Other sources". Their facts are covered by rows 4 and 34.

### B. `src/others.js` → `DK`: sources

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 33 | DK-133 | `sources[0]` | **CLEARED** (S→O) | Opened, 200. Cite it only for the points in focus check 7. | O, DK_EC |
| 34 | DK-134 | `sources[1]` | **CLEARED WITH EDIT** (S) | The erhvervsstyrelsen.dk address was not returned by search; the nemhandel.dk copy was, for an exact-phrase query, with the title "E-fakturering bliver den nye fælles måde at fakturere". Use the nemhandel.dk URL and `type: 'S'` (host refuses the proxy). | S, NH_EF |
| 35 | DK-135 | `sources[2]` | **CLEARED WITH EDIT** (S) | Listed at the exact URL, title "Strategi for dokumentstandard for e-faktura i Nemhandel"; host refuses the proxy. Change `type: 'O'` to `type: 'S'`. A second note of 18 May 2026 was seen only as a snippet; not used. | S, ERST_MAR |
| 36 | DK-136 | `sources[3]` | **REJECTED** | Fiscal Requirements news page: non-official, host refused, not opened. Remove. | none |
| 37 | DK-137 | `sources[4]` | **REJECTED** | TrueCommerce vendor blog: non-official, not opened. Remove. | none |

### C. `src/timeline.js` and `src/checklists.js`

No DK timeline node and no DK checklist items exist; nothing was verified or cleared. The DK key dates are in `DK.timeline` (section A). `research-vida-timeline` listed "DK BIS 4 Nov 2028"; the opened sources support only "by 2029", so do not add a DK node with a 2028 date.

### D. `src/oss.js`

| Row | Ledger | Key | Verdict | Note | Record |
|---|---|---|---|---|---|
| 24 | DK-1182 | `PORTALS.DK` | **CLEARED** (S, host blocked) | SKAT_OSS: listed first for my search at the exact URL, title "VAT One Stop Shop". `PORTAL_CHECK.DK` stays `'S'`. | S, SKAT_OSS (kept in oss.js, no verified.js record needed) |

### E. `src/legal.js` → `dk`

All topics `checked: '2026-12-09'`, `checkType: 'O'`. Rows 15 to 23 were "(Not yet checked)", so each is **CLEARED WITH EDIT** (filled). `retention` (DK-959) and `einvoice` (DK-960) are O and stay as they are.

| Row | Ledger | Key | Verdict | Evidence in short |
|---|---|---|---|---|
| 15 | DK-956 | `content` | CLEARED WITH EDIT (O) | MBEK § 58(1) nr 1-9 (opened); MOMS § 52 a(1): "Enhver afgiftspligtig person skal for levering af varer eller ydelser udstede en faktura til aftageren (kunden)." |
| 16 | DK-957 | `deadline` | CLEARED WITH EDIT (O; intra-EU only) | MOMS § 52 b(1)-(2): by "den 15. i måneden, der følger efter måneden, hvori leveringen har fundet sted"; § 52 a(1) 2nd sentence (separate invoice for a part-payment). I searched MBEK and § 52 a for "senest" with "faktura" and found no domestic issue deadline; the domestic rule is not confirmed. |
| 17 | DK-958 | `simplified` | CLEARED WITH EDIT (O) | MBEK § 66(1)-(3), (5); "afgiften udgør 20 pct. af det samlede omsætningsbeløb". |
| 18 | DK-961 | `reverse` | CLEARED WITH EDIT (O) | MOMS § 46(1) nr 1-12 (the research said nr 1-11; nr 12 is "§ 21 c, stk. 4"-services, added to the numbering by Lov 332/2024 § 1 nr 25 which refers to "nr. 6-12"); MBEK § 59 (nr 1-3 and 5; the order has no § 59(2)) and § 60 (nr 4 and 6-12). The research cited "§ 59(2) nr. 3"; the order has numbered points in one paragraph, so the cite is "§ 59 nr. 3". |
| 19 | DK-962 | `rates` | CLEARED WITH EDIT (O) | MOMS § 33 "Afgiften udgør 25 pct. af afgiftsgrundlaget." (Chapter 7 holds only § 33); § 34 (zero rate, with deduction), § 13 (exemptions); TEDB DK STANDARD 25.0; Lov 1693/2024 § 1 nr 2 (air, 1 Jan 2025); Lov 1001/2026 (books, 1 Jul 2027). |
| 20 | DK-963 | `oss` | CLEARED WITH EDIT (O) | MOMS Chapter 16 "Særordninger …" starts at § 66 (definitions: EU-ordning, Ikke-EU-ordning, Importordning) and ends at § 66 y (opened); § 66 e: notify the start "elektronisk til told- og skatteforvaltningen"; § 66 g: "Afgiftsperioden er kalenderkvartalet"; return "inden udgangen af den måned, der følger efter udgangen af den afgiftsperiode"; § 66 l: "forsendelser med en reel værdi, der ikke overstiger 150 euro". |
| 21 | DK-964 | `smallbiz` | CLEARED WITH EDIT (O) | Focus check 5: § 48 repealed (Lov 332/2024 § 1 nr 22); § 71 e(1) from Lov 1693/2024 § 1 nr 5. § 49(2): "Registrering efter stk. 1 skal omfatte en periode på mindst 2 kalenderår." (§ 49 now refers to § 71 e per Lov 332/2024 nr 23). |
| 22 | DK-965 | `reporting` | CLEARED WITH EDIT (O) | MOMS § 57(2)-(4) (no amendment found in the eleven acts I opened; § 57 hits in Lov 1694/2024 are the Skatteforvaltningsloven's); MBEK § 100(1): EU sales "senest den 25. i måneden efter angivelsesperiodens udløb". |
| 23 | DK-966 | `penalties` | CLEARED WITH EDIT (O) | MOMS § 81(1) (lists §§ 52 a, 52 b, 52 c, 57), § 81(3)-(4), § 77. § 77 covers daily fines for failing to follow orders under listed sections (§ 47(8)-(9), § 55 c, § 55 d, § 74(5), § 75(9)); it is not an invoice-error penalty, so the line says so. The Bookkeeping Act's penalties were not read. |

Paste-ready lines (in `MS_TOPICS` order: `content`, `deadline`, `simplified`, `retention`, `einvoice`, `reverse`, `rates`, `oss`, `smallbiz`, `reporting`, `penalties`). `GV4` is the constant already used by the `retention` and `einvoice` lines; the new lines use the literal date.

```js
    main: { title: 'Bekendtgørelse af lov om merværdiafgift (momsloven)', cite: 'LBK nr. 209 af 27/02/2024', url: 'https://www.retsinformation.dk/api/pdf/241297', type: O, note: 'Shown as in force (Gældende) in a print of 10 December 2026; amended since by Lov 332/2024 (which repealed § 48), LOV 1473, 1489, 1693 (which inserted § 34(1) no. 22 and Chapter 17 a, including § 71 e) 1694, 1695 and 1703 of December 2024, Lov 1783 of 29/12/2025, LOV 763 of 08/09/2026 and LOV 1001 of 17/11/2026. The print does not show these changes in the text.', checked: GV4, checkType: 'O' },
    topics: {
      content: { art: 'Momsbekendtgørelsen (BEK 1435/2023) § 58(1) nr. 1-9 (invoice content: date, serial number, seller’s registration number, names and addresses, quantity and kind, date of supply, taxable amount and unit price, rate, VAT amount); duty to issue an invoice: momsloven § 52 a(1)', url: 'https://www.retsinformation.dk/eli/lta/2023/1435', checked: '2026-12-09', checkType: 'O' },
      deadline: { art: 'Momsloven § 52 b: by the 15th of the month after the supply for intra-EU supplies of goods (§ 34(1) nr. 1-4) and for services to another EU country where the customer owes the VAT; § 52 a(1): a separate invoice for a payment made before the supply is complete. The rule for domestic supplies is not yet checked', url: 'https://www.retsinformation.dk/api/pdf/241297', checked: '2026-12-09', checkType: 'O' },
      simplified: { art: 'Momsbekendtgørelsen § 66(1): simplified invoice for a delivery of up to DKK 3,000 (date, serial number, seller’s registration number, name and address, quantity and kind, total and VAT amount; the VAT may be given as 20% of the total); § 66(2): required for sellers only or mainly to private consumers; § 66(3): a till receipt may be used; § 66(5): a full invoice for services of DKK 5,000 or more to a private consumer', url: 'https://www.retsinformation.dk/eli/lta/2023/1435', checked: '2026-12-09', checkType: 'O' },
      retention: /* unchanged */,
      einvoice: /* unchanged */,
      reverse: { art: 'Momsloven § 46(1) nr. 1-12 (the buyer owes the VAT in the listed cases, including services from suppliers not established in Denmark (nr. 3), CO2 allowances (nr. 6), scrap metal (nr. 7), mobile phones (nr. 8), integrated circuits (nr. 9) and game consoles, tablets and laptops (nr. 10)); invoice wording: momsbekendtgørelsen § 59 nr. 3 and § 60, "omvendt betalingspligt, køber afregner momsen" or "reverse charge, buyer settles the VAT"', url: 'https://www.retsinformation.dk/api/pdf/241297', checked: '2026-12-09', checkType: 'O' },
      rates: { art: 'Momsloven § 33: 25% (the only rate; no reduced rate); § 34: zero rate with the right to deduct (air passenger transport from 1 January 2025, § 34(1) nr. 22; books from 1 July 2027, § 34(1) nr. 18 as amended by LOV 1001/2026); § 13: exemptions without the right to deduct', url: 'https://www.retsinformation.dk/api/pdf/241297', checked: '2026-12-09', checkType: 'O' },
      oss: { art: 'Momsloven Chapter 16, §§ 66 to 66 y (Union scheme, non-Union scheme and import scheme); registration to start under the Union scheme: § 66 e; quarterly return, filed by the end of the month after the quarter: § 66 g; import scheme only for consignments of up to EUR 150: § 66 l', url: 'https://www.retsinformation.dk/api/pdf/241297', checked: '2026-12-09', checkType: 'O' },
      smallbiz: { art: 'Momsloven § 71 e(1) (from 1 January 2025, inserted by Lov 1693/2024 § 1 nr. 5; § 48 repealed by Lov 332/2024 § 1 nr. 22): no registration and no VAT while annual domestic turnover does not exceed DKK 50,000 (subject to § 71 e(3), (4) and (8)); voluntary registration under § 49, for at least 2 calendar years', url: 'https://www.retsinformation.dk/eli/lta/2024/1693', checked: '2026-12-09', checkType: 'O' },
      reporting: { art: 'Momsloven § 57(2)-(4): monthly return above DKK 50 million of annual taxable supplies (due the 25th of the next month); quarterly above DKK 5 million up to 50 million and half-yearly up to DKK 5 million (due the 1st of the third month after the period); EU sales: momsbekendtgørelsen § 100(1), by the 25th of the month after the period', url: 'https://www.retsinformation.dk/api/pdf/241297', checked: '2026-12-09', checkType: 'O' },
      penalties: { art: 'Momsloven § 81(1): a fine for intentional or grossly negligent breach of, among others, §§ 52 a, 52 b, 52 c and 57; § 81(3)-(4): a fine or up to 1 year 6 months in prison for tax evasion or for deliberately issuing a false invoice in business (a fine if grossly negligent); § 77: daily fines of at least DKK 1,000 per day for not following certain orders (e.g. under § 47(8)-(9), § 74(5), § 75(9)). The Act sets no fixed amounts for invoice errors. The Bookkeeping Act’s penalties are not checked', url: 'https://www.retsinformation.dk/api/pdf/241297', checked: '2026-12-09', checkType: 'O' },
    },
```

(`main` is DK-955, O and out of scope: the note is updated only to add the facts I checked in focus check 5; `main.checked` is unchanged.) The `lastAmendment: null` field stays.

### F. `src/products.js` (DK cells)

TEDB (O, `situationOn` 2026/07/01): DK has STANDARD 25.0 and seven "Exempted" 0.0 rows; no food, restaurant, medicine, accommodation or book row. Comments (O): "Taxis, scheduled busses, trains and air transport are exempted"; "Passenger transport in tourist busses and similar vehicles (CPA 49.39.32, 49.39.33, 49.39.34) are subject to VAT in Denmark (Standard rate)"; for admission: "The exemption does not cover radio and television broadcasts, movie display and theatre performances, concerts, etc." The law is the main source (MOMS, with the amending acts). Rates for food, restaurant, medicines and accommodation are **inferred** from the absence of any other rate (Chapter 7 holds only § 33; I searched the print for "fødevare", "levnedsmiddel", "bøger", "medicin", "hotel" and found no rate or exemption outside § 13, § 34 and § 42). The existing cell notes say so ("No reduced rate for this category in momsloven … § 33 and § 34").

| Row | Ledger | Key | Verdict | Evidence |
|---|---|---|---|---|
| 25 | DK-1263 | `food.DK` | **CLEARED** (O, inferred) | § 33; no food row in § 13 or § 34; TEDB has none. Cell stands (25%, STANDARD). |
| 26 | DK-1264 | `restaurant.DK` | **CLEARED** (O, inferred) | As row 25. Cell stands. |
| 27 | DK-1265 | `books.DK` | **CLEARED WITH EDIT** (O) | Lov 1001/2026 § 1 nr 1: "I § 34, stk. 1, nr. 18, indsættes efter »månedligt«: », og levering af bøger, herunder elektronisk leverede bøger«."; § 2: "Loven træder i kraft den 1. juli 2027." Until then § 33 (25%) applies and § 34(1) nr 18 covers newspapers only ("aviser … mindst ét nummer månedligt"). The first dated entry has no rate; paste-ready below. |
| 28 | DK-1266 | `medicines.DK` | **CLEARED** (O, inferred) | § 13(1) nr 1 "Hospitalsbehandling og lægevirksomhed …" covers treatment, not the sale of medicines; no medicine row in § 13 or § 34. Cell stands. |
| 29 | DK-1267 | `air.DK` | **CLEARED** (O) | Lov 1693/2024 § 1 nr 2: "Passagerbefordring med fly og transport af passagerers medførte ejendele samt levering af ydelser i forbindelse med passagerbefordringen." (§ 34(1) nr 22), § 4 in force 1 January 2025; nr 1 adds "personbefordring med fly og" to the exclusion in § 13(1) nr 15. Lov 1783/2025 § 1 cites "§ 34, stk. 1, nr. 18 og 22" (the number exists). Cell stands (0%, ZERO). |
| 30 | DK-1268 | `transport.DK` | **CLEARED** (O) | MOMS § 13(1) nr 15 (text above, with the air exclusion from Lov 1693/2024 and "anden erhvervsmæssig passagerkørsel med bus end rutekørsel" excluded); TEDB comments. Cell stands. |
| 31 | DK-1269 | `accommodation.DK` | **CLEARED** (O) | § 13(1) nr 8 excludes "udlejning af værelser i hoteller og lign., udlejning af værelser i virksomheder, der udlejer for kortere tidsrum end 1 måned, udlejning af camping-, parkerings- og reklameplads". Cell stands. |
| 32 | DK-1270 | `culture.DK` | **CLEARED** (O) | § 13(1) nr 6: "Kulturelle aktiviteter, herunder biblioteker, museer, zoologiske haver og lign. … Fritagelsen omfatter dog ikke radio- og fjernsynsudsendelser, biograf- og teaterforestillinger, koncerter og lign." Cell stands. |

Paste-ready for row 27 (replace the first of the two dated entries only; the second, from 2027-07-01, stands):

```js
    DK: [
      { ...{ rate: 25, basis: STANDARD, note: 'Books are taxed at 25% until 30 June 2027 (momsloven § 33). Newspapers, including electronically supplied newspapers, normally published at least once a month are zero-rated (momsloven § 34(1) no. 18). Books, including electronically supplied books, are zero-rated from 1 July 2027 (LOV 1001/2026).' }, until: '2027-06-30' },
      { rate: 0, basis: ZERO, note: 'Books, including electronically supplied books, are zero-rated from 1 July 2027 (momsloven § 34(1) no. 18 as amended by LOV 1001/2026). Newspapers, including electronically supplied newspapers, normally published at least once a month are zero-rated (§ 34(1) no. 18).', from: '2027-07-01' },
    ],
```

The air cell (0% from 1 January 2025) and the transport note need no change.

---

## G. `src/verified.js` (suggested batch)

```js
// Country verification DK (docs/country-verify/dk-verified.md), checked 9 December 2026.
// O = opened (retsinformation.dk, the Commission page, TEDB); S = search extract (nemhandel.dk and skat.dk refuse the proxy).
const DK_EC = `${EC}467108882/eInvoicing+in+Denmark`;
const DK_RI = 'https://www.retsinformation.dk/eli/lta/';
const DK_NH_3 = 'https://nemhandel.dk/oioubl-30-aflyses-tillmeld-dig-til-naeste-nemhandelsforum-24-februar-i-koebenhavn-0';
const DK_NH_EF = 'https://nemhandel.dk/e-fakturering-bliver-den-nye-faelles-maade-fakturere';
const DK_ERST = 'https://nemhandel.dk/sites/default/files/2026-03/Dokumentstrategi_h%C3%B8ringsnotat_ERST_040326_alirodocs-a_WA.pdf';
const cvdk = (type, url, row) => recAt(type, url, `CV-DK row ${row}`, '2026-12-09');
const CV_DK = { DK: {
  'b2b.status': cvdk('O', DK_EC, 1),
  'b2b.details[0]': cvdk('O', `${DK_RI}2026/811`, '2 (as edited)'),
  'b2b.details[1]': cvdk('O', `${DK_RI}2026/811`, '3 (as edited; the 1 March 2027 date is the MitID check, § 2(2))'),
  'b2b.details[2]': cvdk('S', DK_NH_3, '4 (as edited; "cancelled" S-q on the title; "by 2029" O on the Commission page)'),
  'b2b.formats': cvdk('O', DK_EC, '8 (as edited)'),
  'b2b.channel': cvdk('O', `${DK_RI}2023/1811`, 9),
  'b2g.status': cvdk('O', `${DK_RI}2011/206`, '5 (as edited)'),
  'b2g.details[0]': cvdk('O', `${DK_RI}2011/206`, 10),
  'b2g.formats': cvdk('O', DK_EC, '11 (as edited)'),
  'b2g.channel': cvdk('O', `${DK_RI}2023/1811`, 12),
  'national[0]': cvdk('O', `${DK_RI}2011/206`, '13 (as edited; BT-49 label dropped)'),
  'simplified': cvdk('O', `${DK_RI}2023/1435`, '14 (as edited)'),
  'timeline[0]': cvdk('O', `${DK_RI}2011/206`, '6 (replacement text; the 2005 text is rejected)'),
  'timeline[2]': cvdk('O', DK_EC, '7 (as edited)'),
  'sources[0]': cvdk('O', DK_EC, 33),
  'sources[1]': cvdk('S', DK_NH_EF, '34 (as edited)'),
  'sources[2]': cvdk('S', DK_ERST, '35 (as edited)'),
} };
// add CV_DK to the merge list. 'changes[0]' keeps its GV4-2 record (O, BEK 811/2026).
// Remove the old DK entries 'timeline[0]' (GV4-2, S) once CV_DK carries the replacement; ITEMS.DK ['b2b.status','b2b.details[2]','b2g.status','timeline[2]'] can stay.
```

Products (add to the product `RECORDS`, or keep the PR-A lines and add these as the later check; type O, checked `'2026-12-09'`):

```js
  { cat: 'food', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-09', ref: 'CV-DK row 25' },
  { cat: 'restaurant', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-09', ref: 'CV-DK row 26' },
  { cat: 'books', state: 'DK', type: 'O', url: DK_LOV_1001, checked: '2026-12-09', ref: 'CV-DK row 27 (as edited)' },
  { cat: 'medicines', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-09', ref: 'CV-DK row 28' },
  { cat: 'air', state: 'DK', type: 'O', url: DK_LOV_1693, checked: '2026-12-09', ref: 'CV-DK row 29' },
  { cat: 'transport', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-09', ref: 'CV-DK row 30' },
  { cat: 'accommodation', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-09', ref: 'CV-DK row 31' },
  { cat: 'culture', state: 'DK', type: 'O', url: DK_MOMSL, checked: '2026-12-09', ref: 'CV-DK row 32' },
```

Other records: legal topics carry `checked` and `checkType` inline (section E). `PORTALS.DK` (row 24): no change, `PORTAL_CHECK.DK` stays `'S'`.

- Apply each text edit together with its record. No record for the rejected `sources[3]` and `sources[4]` (removed) or for the old 2005 `timeline[0]` text.
- Set `STATUS_CHECKED.DK` only if the COO wants it to move: `b2b.status`, `b2g.status` (rows 1, 5) are O on 2026-12-09; `STATUS_CHECKED.DK` is now `'2026-11-29'`. `b2c.status` (DK-122, O) was re-read in passing (section I).

---

## I. O items re-read in passing (out of scope)

| Ledger | Key | Result |
|---|---|---|
| DK-115 | `standardRate` | Stands. TEDB: DK STANDARD "25.0", `situationOn` 2026/07/01; MOMS § 33. |
| DK-122 | `b2c.status` | Stands. DK_EC: "There is no business-to-consumer (B2C) mandate." |
| DK-129 | `timeline[1]` | Stands (BEK 1342/2023 § 1-2, BEK 1383/2023, BEK 297/2025 § 2 "1. januar 2026", BEK 97/2023 as issued; all opened). |
| DK-131 | `changes[0]` | The date 29 September 2026 stands (B811 § 2(1)); the sentence "From 1 March 2027 … register their customers … unless the customer opts out" is loose in the same way as DK-118; reworded in the block (section A). |
| DK-955 | `dk.main` | Stands. The print I opened is dated 10 December 2026 and lists the amending acts the note names. Note text added: § 48 repealed, § 71 e inserted by Lov 1693/2024. |
| DK-959 | `dk.retention` | Stands: BOG § 12 (opened, as issued). Compare MBEK § 92(1): VAT records 5 years after the end of the financial year; retail till rolls 1 year after the annual accounts are signed; business property 10 years (§ 92(3)). |
| DK-960 | `dk.einvoice` | Stands: BOG § 15(1) nr 3 (opened). |

---

## Count

| Verdict | n | Ledger ids |
|---|---|---|
| CLEARED (no edit) | 13 | DK-116, 121, 124, 126, 133, 1182, 1263, 1264, 1266, 1267, 1268, 1269, 1270 |
| CLEARED WITH EDIT | 21 | DK-117, 118, 119, 120, 123, 125, 127, 130, 132, 134, 135, 956, 957, 958, 961, 962, 963, 964, 965, 966, 1265 |
| REJECTED | 3 | DK-128, 136, 137 |
| NOT YET CHECKED | 0 | – |

13 + 21 + 3 = 37 in-scope ledger items.

Evidence: of the 13 cleared, 12 are O (DK-116, 121, 124, 126, 133 and the seven product cells) and 1 is S (DK-1182). Of the 21 edits, 18 are O and 3 are S (DK-119 on the NH_3 title with "by 2029" O; DK-134; DK-135).

**DK verified: 34 cleared (30 O, 4 S), 21 cleared with edit, 3 rejected, 0 still not yet checked.**

(The 34 cleared include the 21 cleared with edit, as in the SK file.)

Changes from the researcher's verdicts:
- DK-117: researcher CORRECTED with "300,000" scope; I kept it and worded "the Nemhandel and Peppol networks" from B1811 § 3(1) rather than the "registered" duty for all.
- DK-118: researcher CORRECTED (small); I cleared on the O law text only. The guidance sentence stays S-p and is not used.
- DK-119 and DK-130: researcher CONFIRMED with "mid-2029" and "2028 start"; I clear only "by 2029" (O) and the cancellation (S-q on the title); "mid-2029" and "2028" are paraphrase-only in my searches.
- DK-123: researcher CORRECTED, same direction; "since 2005" removed.
- DK-128: researcher NOT FOUND; I reject and offer an O replacement (2011).
- DK-132: researcher CONFIRMED the EAN part; I drop the unproved `BT-49` label.
- DK-125 and DK-120: "2.1" is not clearable as an OIOUBL version; reworded to "based on UBL 2.1" (O).
- DK-961: § 46(1) has nr 1-12 (research said 1-11) and the invoice cite is § 59 nr. 3 (no § 59(2)).
- DK-964: threshold source act is Lov 1693/2024 § 1 nr 5, not Lov 332/2024; the artists' limit is DKK 350,000, not 300,000.
- DK-966: § 77 daily fines apply only to listed orders, not to invoice errors; wording narrowed.
- DK-1265: books cell needs an explicit 25% before 1 July 2027.
- DK-134: URL changed to the nemhandel.dk copy (the erhvervsstyrelsen.dk address was not returned).

## Still open

1. **Domestic invoice issue deadline (DK-957):** not in the Act or Order; skat.dk / info.skat.dk (Den juridiske vejledning) are blocked.
2. **1 March 2027 guidance wording, the 2028 start and "medio 2029":** need erhvervsstyrelsen.dk or nemhandel.dk pages opened (blocked); an exact-phrase search for "medio 2029" did not return it as a quotation.
3. **B2G first mandate date:** BEK 991/2004 and 1075/2004 are metadata only on retsinformation.dk; the full text or an Økonomistyrelsen / Digitaliseringsstyrelsen page is needed to date the first mandate.
4. **OIOUBL version label "2.1"** and the **BT-49** label: no opened official text.
5. **Bookkeeping Act penalties** (and a later change to § 16 after 25 March 2025): not read.
6. **TEDB** has no DK rows for food, restaurant, medicines, accommodation or books; those cells rest on the Act (inferred), as before.
7. **`MBEK § 92(1)`** still says "momslovens §§ 48 og 50" (stale cross-reference after the repeal); not an app error, but do not cite it for the threshold.
