// Builder D: cleared official links (growth-verification-3), corrections, brand and legal notice, self-hosted fonts,
// sitemap exclusions, honest method text, data-driven review dates and the stale-date guard.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const { listCountries, getCountry, hubData, hubAll } = require('../src/countries');
const T = require('../src/timeline');
const L = require('../src/legal');
const G = require('../src/glossary');
const HUB = require('../public/hub.js');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

// The paste-ready block of growth-verification-3 section 1, with the Bulgarian portal address taken from the report.
function clearedLinks() {
  const doc = read('docs/growth-verification-3.md');
  const start = doc.indexOf('```js') + 5;
  const block = doc.slice(start, doc.indexOf('```', start));
  const bg = /\| BG \| tax \| Фактуриране \(НАП\) \| (\S+) \|/.exec(read('docs/research-round-7-official-links.md'))[1];
  // eslint-disable-next-line no-eval
  return eval(`({${block.replace("'<NRA URL exactly as in the report>'", JSON.stringify(bg))}})`);
}

// Addresses Growth opened in growth-verification-4 (src/verified.js records): these may also carry type O.
const gv4Urls = () => {
  const V = require('../src/verified');
  return new Set(Object.values(V.RECORDS).flatMap((r) => Object.values(r).map((x) => x.url)).filter(Boolean));
};

// Pages a country verifier opened (the "Pages I opened" table of docs/country-verify/<cc>-verified.md): type O as well.
const cvOpened = () => {
  const dir = path.join(root, 'docs', 'country-verify');
  const urls = new Set();
  fs.readdirSync(dir).filter((f) => /-verified\.md$/.test(f)).forEach((f) => {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    const m = /^#+ (?:Pages|Sources) I opened.*$/m.exec(t);
    if (!m) return;
    const rest = t.slice(m.index + m[0].length);
    const next = /^#+ /m.exec(rest);
    const sec = next ? rest.slice(0, next.index) : rest;
    (sec.match(/https:\/\/[^\s|)]+/g) || []).forEach((u) => urls.add(u));
  });
  return urls;
};
// Titles a country verification corrected (CV-BE rows 36 and 37: the site is FPS BOSA's, not FPS Finance's).
const RETITLED = {
  BE: ['Structured electronic invoices between companies are compulsory since 2026 (FPS BOSA e-invoicing site)', 'General questions on the B2B obligation (FPS BOSA e-invoicing FAQ)'],
  // CV-IT row 70: the re-issued Allegato A of 24 November 2026 (url with the final underscore).
  IT: [undefined, undefined, 'Allegato A: specifiche tecniche vers. 1.10 (aggiornate al 24 novembre 2026)'],
  // CV-SE rows 6 to 8: the real titles of the two search-extract pages; vatcalc is replaced by Lag 2018:1277.
  SE: [undefined, 'Information to providers (Skatteverket)', 'Regeringen: Moderniserad och brottsförebyggande hantering av mervärdesskatt (Dir. 2026:9)', 'Lag (2018:1277) om elektroniska fakturor till följd av offentlig upphandling (Riksdagen)'],
  // CV-LT row 20: the Banqup blog is replaced by the NBFC SABIS page.
  LT: [undefined, undefined, 'SABIS (Nacionalinis bendrųjų funkcijų centras)'],
  // CV-CY row 20: the year is dropped from the title (the cover date rests on one search summary).
  CY: [undefined, 'VAT Guide: Fill in your VAT Return (Tax Department)'],
  // CV-DK row 34: the nemhandel.dk copy of the Erhvervsstyrelsen page (the erhvervsstyrelsen.dk address was not returned by search).
  DK: [undefined, 'E-fakturering bliver den nye fælles måde at fakturere (Nemhandel, Erhvervsstyrelsen)'],
  // CV-EE row 12: the title of the EMTA page itself.
  EE: ['VAT accounting and invoices: issuance of invoices (Estonian Tax and Customs Board)'],
};
// GV3 links a country verification did not keep as O: kept in place but no longer type O (CV-HR row 19: the Fina Peppol
// page; CV-MT row 10: finance.gov.mt shows a bot check, so the page was never opened; CV-ES row 41: the AEAT calendar was
// seen only as a search extract).
// AT: CV-AT rows 26 and 27, usp.gv.at refuses the proxy (search extract only).
// CV-IT row 70: the Allegato A link moved to the re-issued file of 24 November 2026.
// CZ: CV-CZ row 32, the current Commission page (467108881) replaces the August 2025 pageId=905219569.
const MOVED = { LT: { 2: 'https://nbfc.lrv.lt/lt/sabis/' }, CY: { 0: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108880/eInvoicing+in+Cyprus' }, BG: { 1: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108878/eInvoicing+in+Bulgaria', 2: 'https://www.parliament.bg/bg/parliamentarycommittees/3793/reports/24711' }, DK: { 1: 'https://nemhandel.dk/e-fakturering-bliver-den-nye-faelles-maade-fakturere' }, CZ: { 1: 'https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108881/eInvoicing+in+Czech+Republic', 2: 'https://www.mfcr.cz/cs/verejny-sektor/elektronicka-fakturace/zakladni-informace' }, IT: { 2: 'https://www.agenziaentrate.gov.it/portale/documents/d/guest/allegato-a-specifiche-tecniche-vers-1-10_' } };
// IT: CV-IT row 71, peppol.agid.gov.it refuses the proxy (search result only).
const REJECTED_LINKS = { HR: [1], MT: [0], ES: [0], DE: [3], AT: [0, 1], IT: [3], PT: [0], HU: [0, 1], GR: [0, 1], SK: [0, 1], CZ: [2, 3], IE: [0, 1, 2], RO: [1, 2, 3], LU: [0, 1], LV: [0, 1], SI: [1, 2], EE: [0], FI: [1, 2], DK: [1, 2], BG: [0, 2], CY: [1], LT: [1, 2], SE: [1, 2] }; // EE: CV-EE row 12, emta.ee refuses the proxy; PT: CV-PT row 35, espap.gov.pt refuses the proxy; HU: CV-HU rows 12 and 13, NAV hosts refuse the proxy; GR: CV-GR rows 42 and 43, aade.gr returns 403; SK: CV-SK rows 37 and 38, financnasprava.sk refuses the proxy; CZ: CV-CZ rows 33 and 34 (www. address), Czech hosts refuse the proxy; IE: CV-IE rows 11 to 13, revenue.ie and ogp.gov.ie refuse the proxy; RO: CV-RO rows 34 to 36, Romanian hosts refuse the proxy; LU: CV-LU rows 13 and 14, Luxembourg hosts refuse the proxy; LV: CV-LV rows 21 and 22, vid.gov.lv refuses the proxy; SI: CV-SI rows 31 and 32, gov.si refuses the proxy
 // DE: CV-DE row 74, xeinkauf.de refused by the proxy

test('D-1: every cleared official link is in its profile, as type O, in the cleared order with the chosen first link first', () => {
  const cleared = clearedLinks();
  const gv4 = gv4Urls();
  const cv = cvOpened();
  assert.strictEqual(Object.keys(cleared).length, 27);
  for (const [code, links] of Object.entries(cleared)) {
    const src = getCountry(code).sources;
    assert.ok(links[0].first, code);
    links.forEach((l, i) => {
      assert.strictEqual(src[i].title, (RETITLED[code] && RETITLED[code][i]) || l.title, `${code} ${i}`);
      assert.strictEqual(src[i].url, (MOVED[code] && MOVED[code][i]) || l.url, `${code} ${i}`);
      assert.strictEqual(src[i].type, (REJECTED_LINKS[code] || []).includes(i) ? undefined : 'O', `${code} ${i}`);
    });
    // Only links with a verification record carry type O (GV3 cleared links, or an address opened in GV4 or a country
    // verification), and no link
    // appears twice.
    src.filter((s) => s.type === 'O').forEach((s) => assert.ok(links.some((l) => l.url === s.url) || gv4.has(s.url) || cv.has(s.url), `${code} ${s.url}`));
    assert.strictEqual(new Set(src.map((s) => s.url)).size, src.length, code);
    assert.deepStrictEqual(hubData(code).sources.slice(0, links.length).map((s) => s.type), links.map((l, i) => ((REJECTED_LINKS[code] || []).includes(i) ? null : 'O')));
  }
});

test('D-1: no rejected link from growth-verification-3 section 2 is in the profiles', () => {
  const all = JSON.stringify(listCountries().map((c) => getCountry(c.code).sources));
  for (const bad of ['956171272', 'LEGIARTI000048827413', 'TAIS.163423', 'e-invoicing-fast-and-safe', 'e-arved', 'zakres-obowiazkowego', 'Momslagens', 'digg.se', 'secteur-public', 'e-public-procurements', '/dir/2004/235']) {
    assert.ok(!all.toLowerCase().includes(bad.toLowerCase()), bad);
  }
});

test('D-1: the member-state page lists profile official links first, then checked acts, then other sources', () => {
  const p = hubData('DE');
  const entry = L.ENTRIES.find((e) => e.id === 'de');
  const html = HUB.hubHtml(p, { law: { entry, rows: [] } });
  const iOff = html.indexOf('>Official<');
  const iFirst = html.indexOf('Fragen und Antworten zur Einführung der obligatorischen E-Rechnung (BMF)');
  const iAct = entry.main && entry.main.checked ? html.indexOf(entry.main.title, html.indexOf('hb-sources')) : -1;
  const iOther = html.indexOf('Other sources (not yet verified as official)');
  assert.ok(iOff > 0 && iFirst > iOff && iOther > iFirst, 'official before the rest');
  if (iAct > 0) assert.ok(iAct > iFirst && iAct < iOther, 'acts after the profile links');
  // Cyprus: growth-verification-4 batch 1 (row 8) opened the Commission page, so the "not addressed" label is gone.
  assert.ok(!HUB.hubHtml(hubData('CY'), {}).includes('B2B status not yet checked against an official source.'));
  assert.strictEqual(hubData('CY').b2b.verified, true);
  assert.ok(!HUB.hubHtml(hubData('AT'), {}).includes('not yet checked against an official source'));
});

test('D-2: corrections cleared in growth-verification-3', () => {
  const text = (code) => JSON.stringify(getCountry(code));
  assert.ok(!text('DK').includes('Nov 2028') && !text('DK').includes('November 2028'));
  assert.ok(getCountry('DK').timeline.some((t) => t.date === '2029 (planned)' && t.text === 'Move from OIOUBL to Nemhandel BIS 4, expected complete by 2029.')); // CV-DK row 7: "2028 to 2029" and "mid-2029" were never cleared
  assert.ok(!text('EE').includes('General B2B mandate') && !/mandatory for all VAT payers from 2027/.test(text('EE')));
  assert.ok(text('EE').includes('real-time VAT reporting system'));
  const it = getCountry('IT');
  assert.ok(it.timeline.some((t) => t.date === '20 Nov 2026' && t.text === 'FatturaPA technical specifications version 1.10 published, usable from 11 January 2027.'));
  // growth-verification-4 batch 2 opened the 1.10 specification (O): the 1.9.1 entry now names both versions and RF21.
  // CV-IT (focus 12): RF21 is the flat-rate scheme of art. 86 of D.Lgs. 117/2017.
  assert.ok(it.timeline.some((t) => t.date === '31 Mar 2026' && t.text.includes('replaced by version 1.10 (dated 20 Nov 2026; adds regime RF21, the flat-rate scheme of art. 86 of D.Lgs. 117/2017)')));
  // CV-IT opened D.Lgs. 10/2026 on the Gazzetta Ufficiale, so it is now cited; the Fisco7 "15 May 2026" claim is gone.
  assert.ok(!text('IT').includes('15 May 2026'));
  assert.ok(getCountry('NL').b2b.details.some((d) => d.includes('KOR businesses with turnover up to €20,000 a year are exempt from e-invoicing and reporting, also after July 2030')));
  assert.strictEqual(getCountry('DK').lastReviewed, '2026-12-09'); // CV-DK
  assert.strictEqual(getCountry('EE').lastReviewed, '2026-12-09'); // CV-EE
  assert.strictEqual(getCountry('IT').lastReviewed, '2026-12-09'); // CV-IT
  // NL was re-checked in the country verification (CV-NL, 8 December 2026).
  assert.strictEqual(getCountry('NL').lastReviewed, '2026-12-08');
  // The six timeline nodes now cite a cleared official source.
  for (const id of ['pl-2026', 'de-2027', 'de-2028', 'es-2027', 'nl-2030']) {
    const n = T.NODES.find((x) => x.id === id);
    assert.ok(n.source && n.source.type === 'O' && /^https:\/\//.test(n.source.url), id);
    // checked 29 Nov 2026 in GV3, or later in a country verification (pl-2026: CV-PL row 33)
    assert.ok(n.checked === '2026-11-29' || (['2026-11-30', '2026-12-08'].includes(n.checked) && /^CV-[A-Z]{2} /.test(n.verifiedBy || '')), id);
  }
  // CV-GR row 7: the AADE release was only ever seen as a search extract (aade.gr returns 403), so the node is S.
  const gr = T.NODES.find((x) => x.id === 'gr-2026');
  assert.ok(gr.source.type === 'S' && gr.checked === '2026-12-09' && /^CV-GR row 7/.test(gr.verifiedBy));
  const es = T.NODES.find((x) => x.id === 'es-2027');
  // growth-verification-4 batch 1 (row 40) opened Real Decreto 238/2026 on BOE, so the node cites it again.
  assert.ok(es.text.startsWith('Under Real Decreto 238/2026') && es.text.includes('Order HAC/1028/2026'));
  assert.ok(es.source.url.endsWith('id=BOE-A-2026-7295'));
  assert.ok(T.NODES.every((n) => n.source), 'no timeline node without a source');
});

test('D-3: brand in footers and meta, the owner named only on the legal notice', () => {
  const R = require('../public/render.js');
  assert.strictEqual(R.routeFromHash('#legal-notice'), 'legal-notice');
  assert.strictEqual(R.VIEW_IDS['legal-notice'], 'view-legal-notice');
  assert.strictEqual(R.viewTitle('legal-notice'), 'Legal notice · ViDA Updates');
  assert.strictEqual(R.routeFromHash('#legal-nl'), 'legal', 'the legal library family still routes');
  const html = read('public/index.html');
  const v = html.slice(html.indexOf('id="view-legal-notice"'), html.indexOf('id="view-privacy"'));
  const paras = v.match(/<p>[^<]*<\/p>/g);
  assert.deepStrictEqual(paras, ['<p>Publisher: Rajat Tejawat.</p>', '<p>ViDA Updates is working guidance for VAT professionals, not legal advice.</p>', "<p>Contact details will be added when the site's own domain is set up.</p>"]);
  assert.ok(html.includes('<a href="#legal-notice">Legal notice</a>'));
  // Nowhere else in the app, the scripts or the data.
  const rest = html.replace(v, '');
  const files = [rest, ...['public', 'scripts', 'src'].flatMap((d) => fs.readdirSync(path.join(root, d)).filter((f) => /\.(js|html|css)$/.test(f)).map((f) => (d === 'public' && f === 'index.html' ? '' : read(`${d}/${f}`))))];
  for (const f of files) assert.ok(!/Tejawat/.test(f));
});

// One static build and one site build shared by the tests below.
let built = null, site = null;
const builtPage = () => {
  if (built === null) {
    const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'vida-d-')), 'page.html');
    execFileSync(process.execPath, [path.join(root, 'scripts', 'build-static.js')], { env: { ...process.env, BUILD_OUT: out }, stdio: 'ignore' });
    built = fs.readFileSync(out, 'utf8');
  }
  return built;
};
const siteDir = () => {
  if (site === null) {
    site = fs.mkdtempSync(path.join(os.tmpdir(), 'vida-d-site-'));
    execFileSync(process.execPath, [path.join(root, 'scripts', 'build-site.js')], { env: { ...process.env, SITE_OUT: site, SITE_URL: 'https://example.org/guide', SITE_BETA: '0' }, stdio: 'ignore' });
  }
  return site;
};

test('D-4: fonts are self-hosted; the built page and the site never ask Google for fonts', () => {
  const F = require('../scripts/fonts');
  assert.strictEqual(F.FONTS.length, 8);
  const pkg = JSON.parse(read('package.json'));
  for (const name of ['@fontsource/inter', '@fontsource/space-grotesk', '@fontsource/ibm-plex-mono']) assert.ok(/^\d+\.\d+\.\d+$/.test(pkg.dependencies[name]), `${name} pinned`);
  const css = read('public/styles.css');
  const block = css.slice(css.indexOf('/* fonts:start */'), css.indexOf('/* fonts:end */'));
  for (const f of F.FONTS) {
    // the login version's copy is the package file, byte for byte, and its rule points at it
    assert.ok(fs.readFileSync(path.join(root, 'public', 'fonts', f.file)).equals(fs.readFileSync(F.packageFile(f))), f.file);
    assert.ok(block.includes(F.fontFace(f, `fonts/${f.file}`)), f.file);
  }
  const html = builtPage();
  assert.ok(!html.includes('fonts.googleapis') && !html.includes('fonts.gstatic'));
  assert.strictEqual((html.match(/src: url\(data:font\/woff2;base64,/g) || []).length, 8);
  assert.ok(!html.includes('url(fonts/') && !html.includes('fonts:start'), 'no rule asks for files the page does not have');
  assert.ok((html.match(/font-display: swap/g) || []).length >= 8);
  const files = [path.join(siteDir(), 'index.html'), ...fs.readdirSync(path.join(siteDir(), 'country')).filter((d) => d !== 'index.html').map((d) => path.join(siteDir(), 'country', d, 'index.html'))];
  for (const f of files) { const t = fs.readFileSync(f, 'utf8'); assert.ok(!t.includes('fonts.googleapis') && !t.includes('fonts.gstatic'), f); }
});

test('D-5: member states without a cleared official source stay out of the sitemap and are marked noindex', () => {
  const slug = (name) => name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const unverified = listCountries().filter((c) => { const p = getCountry(c.code); return !p.sources.some((s) => s.type === 'O') || p.officialSupport === 'not-addressed'; });
  // Cyprus left this list with growth-verification-4 batch 1 (row 8).
  assert.ok(!unverified.some((c) => c.code === 'CY'));
  const map = fs.readFileSync(path.join(siteDir(), 'sitemap.xml'), 'utf8');
  assert.strictEqual((map.match(/<loc>/g) || []).length, 2 + 27 - unverified.length);
  for (const c of listCountries()) {
    const out = unverified.some((u) => u.code === c.code);
    const page = fs.readFileSync(path.join(siteDir(), 'country', slug(c.name), 'index.html'), 'utf8');
    assert.strictEqual(map.includes(`/country/${slug(c.name)}/</loc>`), !out, c.code);
    assert.strictEqual(page.includes('<meta name="robots" content="noindex">'), out, c.code);
  }
  assert.ok(!fs.readFileSync(path.join(siteDir(), 'index.html'), 'utf8').includes('noindex'));
});

test('D-6: How we check says how checks were made so far', () => {
  const html = read('public/index.html');
  const v = html.slice(html.indexOf('id="view-method"'), html.indexOf('id="view-lawcompare"'));
  const i = v.indexOf('<h2>How a fact gets in</h2>'), j = v.indexOf('<h2>What the labels mean</h2>');
  assert.ok(v.slice(i, j).includes('<p>So far most checks were made against search-engine extracts of official pages, because several official sites block automated reading; a person is now opening each source to confirm the wording.</p>'));
});

test('D-7: the footer date is the latest checked date in the loaded data, from one pure helper used by both versions', () => {
  const R = require('../public/render.js');
  const data = { timeline: T, legal: L, glossary: G, hub: hubAll() };
  // The Austria country verification checked legal-library rows on 9 December 2026.
  assert.strictEqual(R.latestChecked(data), '2026-12-09');
  assert.strictEqual(R.footLine(R.latestChecked(data)), 'Content last checked on 9 Dec 2026. Maintained by ViDA Updates.');
  // pure and defensive; a profile's drafting date (lastReviewed) is not a check and is ignored (COO audit 1)
  assert.strictEqual(R.latestChecked({ timeline: { NODES: [{ checked: '2026-11-18' }, { checked: null }, { checked: 'soon' }] }, hub: [{ statusChecked: '2026-11-20', lastReviewed: '2026-12-01' }], legal: { ENTRIES: [{ rows: { a: { checked: '2026-11-19' } } }] } }), '2026-11-20');
  assert.strictEqual(R.latestChecked({ glossary: { TERMS: [{ checked: '2026-13-01' }] } }), null);
  assert.strictEqual(R.latestChecked(null), null);
  assert.strictEqual(R.footLine(null), 'Maintained by ViDA Updates.');
  // no fixed date is left in the code, and both versions pass the computed date to the router
  assert.ok(!read('public/render.js').includes('Content last checked on 17 November 2026'));
  assert.ok(read('public/app.js').includes('initRouter({ lastChecked: latestChecked({ timeline, legal, glossary, hub })'));
  assert.ok(read('scripts/build-static.js').includes('initRouter({ lastChecked: latestChecked({ timeline: g.timeline, legal: g.legal, glossary: g.glossary, hub: g.hub })'));
});

// D-8 (COO item 3 / C7): stored statuses and sentences go stale on their dates. This guard fails the run as soon as
// one does, so the cut-over release cannot be forgotten. VIDA_TODAY=YYYY-MM-DD checks another day (for example 2027-01-01).
const TODAY = /^\d{4}-\d{2}-\d{2}$/.test(process.env.VIDA_TODAY || '') ? process.env.VIDA_TODAY : new Date().toISOString().slice(0, 10);

test('D-8: no timeline step dated before today is still "upcoming"', () => {
  const stale = T.NODES.filter((n) => n.status === 'upcoming' && n.date < TODAY).map((n) => `${n.id} (${n.date})`);
  assert.deepStrictEqual(stale, [], `update the status of: ${stale.join(', ')}`);
});

test('D-8: no profile still says "until 31 December 2026" after that date', () => {
  if (TODAY <= '2026-12-31') return;
  const stale = [];
  for (const c of listCountries()) {
    const p = getCountry(c.code);
    (p.timeline || []).forEach((t) => { if (/until 31 December 2026/.test(t.text)) stale.push(`${c.code} timeline: ${t.text}`); });
    (p.changes || []).forEach((x) => { if (/until 31 December 2026/.test(x.summary)) stale.push(`${c.code} change: ${x.summary}`); });
  }
  assert.deepStrictEqual(stale, []);
});
