// Phase 1 (Builder C): role starting points, home shortcuts, status table, timeline navigation, glossary pop-ups,
// phone helpers, privacy page, social image. Pure helpers and routing; the built page is checked for wiring.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const R = require('../public/render.js');
const RO = require('../public/roles.js');
const HUB = require('../public/hub.js');
const TL = require('../public/timeline.js');
const GP = require('../public/termpop.js');
const SR = require('../public/search.js');
const LG = require('../public/legal.js');
const T = require('../src/timeline');
const G = require('../src/glossary');
const L = require('../src/legal');
const { hubAll } = require('../src/countries');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
let built = null;
const builtPage = () => {
  if (built) return built;
  const out = path.join(os.tmpdir(), `vida-phase1-${process.pid}.html`);
  execFileSync(process.execPath, [path.join(root, 'scripts', 'build-static.js')], { stdio: 'ignore', env: { ...process.env, BUILD_OUT: out } });
  built = fs.readFileSync(out, 'utf8'); fs.rmSync(out, { force: true });
  return built;
};

test('routing: role pages and privacy have their own hashes; role routes share one view', () => {
  for (const r of ['for-advisers', 'for-in-house', 'for-software', 'for-platforms', 'privacy']) {
    assert.strictEqual(R.routeFromHash(`#${r}`), r);
    assert.strictEqual(R.routeFromHash(`#${r.toUpperCase()}`), r);
    assert.ok(R.ROUTES.includes(r));
    assert.ok(R.viewTitle(r).endsWith(' · ViDA Guide') && !R.viewTitle(r).startsWith('ViDA timeline'), r);
  }
  for (const r of R.ROLE_ROUTES) assert.strictEqual(R.VIEW_IDS[r], 'view-roles');
  assert.strictEqual(R.VIEW_IDS.privacy, 'view-privacy');
  assert.strictEqual(R.viewTitle('for-software'), 'For software vendors · ViDA Guide');
  // nothing else moved: scenarios, glossary terms and unknown hashes route as before
  assert.strictEqual(R.routeFromHash('#nl-wholesale-nl-b2b'), 'einvoicing');
  assert.strictEqual(R.routeFromHash('#glossary-b2g-e-invoicing'), 'glossary');
  assert.strictEqual(R.routeFromHash('#for-anyone'), 'home');
  assert.strictEqual(R.routeFromHash('#timeline'), 'home');
  // every route has a view and a nav section entry
  for (const r of R.ROUTES) { assert.ok(R.VIEW_IDS[r], r); assert.ok(r in R.NAV_SECTION, r); }
});

const ctx = () => ({ nodes: T.NODES, statuses: T.STATUSES, hub: hubAll(), legal: L, rowList: LG.rowList, terms: G.TERMS });

test('roles: every curated link resolves to existing, checked data (no typos, nothing unchecked)', () => {
  const nodeIds = new Set(T.NODES.filter((n) => n.checked).map((n) => n.id));
  const termIds = new Set(G.TERMS.filter((t) => t.checked).map((t) => t.id));
  assert.strictEqual(RO.ROLES.length, 4);
  for (const role of RO.ROLES) {
    for (const id of role.steps) assert.ok(nodeIds.has(id), `${role.route} step ${id}`);
    for (const id of role.terms) assert.ok(termIds.has(id), `${role.route} term ${id}`);
    for (const p of role.pages) assert.ok(RO.PAGES[p] && (R.ROUTES.includes(p) || /^legal-/.test(p)), `${role.route} page ${p}`);
    const l = RO.roleLinks(role, ctx());
    assert.strictEqual(l.steps.length, role.steps.length, `${role.route}: all steps shown`);
    assert.strictEqual(l.law.length, role.law.length, `${role.route}: every law row is checked`);
    assert.strictEqual(l.terms.length, role.terms.length);
    // step dates and titles come from the timeline data, in date order
    l.steps.forEach((s) => { const n = T.NODES.find((x) => x.id === s.id); assert.strictEqual(s.title, n.title); assert.strictEqual(s.date, n.date); });
    assert.deepStrictEqual(l.steps.map((s) => s.date), l.steps.map((s) => s.date).slice().sort());
  }
  // software vendors: EN 16931 and the e-invoice formats; platform operators: the Pillar 2 page and its steps
  const sw = RO.roleLinks(RO.roleFor('for-software'), ctx());
  for (const id of ['en-16931', 'ubl-cii', 'peppol', 'xrechnung', 'ksef', 'fa3', 'sdi', 'verifactu']) assert.ok(sw.terms.some((t) => t.id === id), id);
  assert.ok(sw.law.some((x) => x.hash === 'legal-eu-en16931-standard'));
  const pf = RO.roleLinks(RO.roleFor('#for-platforms'), ctx());
  assert.ok(pf.pages.some((p) => p.route === 'platform-economy'));
  for (const id of T.NODES.filter((n) => n.lane === 'p2' && n.checked).map((n) => n.id)) assert.ok(pf.steps.some((s) => s.id === id), id);
  // advisers: member states listed are exactly those with B2B mandatory or phased in, per the data
  const ad = RO.roleLinks(RO.roleFor('for-advisers'), ctx());
  assert.deepStrictEqual(ad.countries.map((c) => c.code).sort(), hubAll().filter((p) => ['mandatory', 'phased'].includes(p.b2b.status)).map((p) => p.code).sort());
});

test('roles: unknown, unchecked and hostile items are dropped and markup is escaped', () => {
  const role = { route: 'for-x', name: 'X <b>', intro: '<img src=x onerror=1>', steps: ['dr-start', 'nope'], pages: ['oss', 'evil'], countries: ['DE', 'ZZ'],
    law: [['eu-vat-dir', 'rates'], ['nl', 'content'], ['missing', 'content']], terms: ['oss', 'nope'] };
  const nodes = T.NODES.concat([{ id: 'secret', date: '2027-01-01', title: 'SECRET', checked: null }]);
  const l = RO.roleLinks(Object.assign({}, role, { steps: ['dr-start', 'nope', 'secret'] }), Object.assign(ctx(), { nodes }));
  assert.deepStrictEqual(l.steps.map((s) => s.id), ['dr-start']);
  assert.deepStrictEqual(l.pages.map((p) => p.route), ['oss']);
  assert.deepStrictEqual(l.countries.map((c) => c.code), ['DE']);
  assert.deepStrictEqual(l.law.map((x) => x.hash), ['legal-nl-content']); // VAT rates is not a checked row
  assert.deepStrictEqual(l.terms.map((t) => t.id), ['oss']);
  const html = RO.roleHtml(role, ctx());
  assert.ok(!html.includes('<img') && !html.includes('<b>'));
  assert.ok(RO.roleHtml(null, ctx()).includes('could not be found'));
  for (const r of RO.ROLES) {
    const page = RO.roleHtml(r, ctx());
    assert.strictEqual((page.match(/<h1/g) || []).length, 1);
    assert.ok(page.includes(`href="#${r.route}" data-go="${r.route}" aria-current="page"`));
    assert.ok(!/style=/.test(page));
  }
  const cards = RO.roleCardsHtml();
  assert.strictEqual((cards.match(/class="ro-card"/g) || []).length, 4);
  for (const r of R.ROLE_ROUTES) assert.ok(cards.includes(`href="#${r}"`));
});

test('status table: one row per member state, next dated step from the timeline, sorting', () => {
  const rows = HUB.statusRows(hubAll(), T.NODES, '2026-11-29');
  assert.strictEqual(rows.length, 27);
  const de = rows.find((r) => r.code === 'DE');
  assert.deepStrictEqual([de.b2b, de.b2c, de.b2g], ['phased', 'voluntary', 'mandatory']);
  assert.strictEqual(de.next.id, 'de-2027'); // the earliest German step dated today or later
  assert.strictEqual(rows.find((r) => r.code === 'BE').next, null); // Belgium's step is in the past
  assert.strictEqual(HUB.statusRows(hubAll(), T.NODES, '2027-06-01').find((r) => r.code === 'DE').next.id, 'de-2028');
  // unchecked steps never count
  const extra = T.NODES.concat([{ id: 'x', code: 'AT', date: '2027-02-01', title: 'X', status: 'upcoming', checked: null }]);
  assert.strictEqual(HUB.statusRows(hubAll(), extra, '2026-11-29').find((r) => r.code === 'AT').next, null);

  const byName = HUB.sortStatusRows(rows, 'name', 'ascending').map((r) => r.name);
  assert.deepStrictEqual(byName, byName.slice().sort((a, b) => a.localeCompare(b, 'en')));
  assert.deepStrictEqual(HUB.sortStatusRows(rows, 'name', 'descending').map((r) => r.name), byName.slice().reverse());
  const b2b = HUB.sortStatusRows(rows, 'b2b', 'ascending');
  assert.strictEqual(b2b[0].b2b, 'mandatory'); assert.strictEqual(b2b[b2b.length - 1].b2b, 'voluntary');
  const next = HUB.sortStatusRows(rows, 'next', 'ascending');
  assert.ok(next[0].next.date <= next[1].next.date);
  assert.strictEqual(next[next.length - 1].next, null);
  assert.strictEqual(HUB.sortStatusRows(rows, 'next', 'descending')[rows.length - 1].next, null, 'none stays last when descending');
  assert.deepStrictEqual(HUB.sortStatusRows(rows, 'bogus').map((r) => r.name), byName);

  const html = HUB.statusTableHtml(HUB.sortStatusRows(rows, 'b2c', 'descending'), { key: 'b2c', dir: 'descending' }, T.STATUSES);
  assert.strictEqual((html.match(/<tr>/g) || []).length, 28);
  assert.strictEqual((html.match(/aria-sort=/g) || []).length, 1);
  assert.ok(html.includes('aria-sort="descending"><button type="button" class="st-sort" data-sort="b2c">'));
  assert.strictEqual((html.match(/<button type="button" class="st-sort"/g) || []).length, 5);
  assert.ok(html.includes('class="hb-pill mp-phased"') && html.includes('None on the timeline'));
  assert.ok(html.includes('data-step="de-2027"') && html.includes('href="#country-de"'));
  const evil = HUB.statusTableHtml([{ code: 'XX', name: '<img src=x>', b2b: '"><x', b2c: '', b2g: '', next: { id: '"x', title: '<b>', date: '2027-01-01', status: 'upcoming' } }], null, T.STATUSES);
  assert.ok(!evil.includes('<img') && !evil.includes('<b>') && !evil.includes('"><x'));
  assert.ok(HUB.statusTableHtml([], null, {}).includes('No member state matches.'));
  // the shared filter is the one the cards use
  assert.strictEqual(HUB.filterList(hubAll(), 'mandatory', '').length, HUB.countriesHtml(hubAll(), 'mandatory', '').shown);
});

test('timeline: Today a third of the way in, years in view, edges of the active step only, past steps', () => {
  assert.strictEqual(TL.todayScroll(1200, 900, 5000), 900);
  assert.strictEqual(TL.todayScroll(100, 900, 5000), 0);
  assert.strictEqual(TL.todayScroll(9000, 900, 5000), 5000);
  assert.strictEqual(TL.todayScroll('x', 900, 5000), 0);
  const lay = TL.layoutTimeline(T.NODES, T.LANES);
  const y = (n) => lay.years.find((q) => q.year === n);
  assert.deepStrictEqual(TL.yearsInView(lay.years, y(2027).x, y(2027).w), [2027]);
  assert.deepStrictEqual(TL.yearsInView(lay.years, y(2027).x - 1, y(2027).w + 2), [2026, 2027, 2028]);
  assert.deepStrictEqual(TL.yearsInView(lay.years, lay.width + 10, 100), []);
  const edges = TL.computeEdges(T.NODES, T.LANES, lay);
  assert.deepStrictEqual(TL.activeEdges(edges, []), []);
  const eif = TL.activeEdges(edges, ['entry-into-force']);
  assert.ok(eif.length >= 4 && eif.every((e) => e.from === 'entry-into-force' || e.to === 'entry-into-force'));
  assert.strictEqual(TL.activeEdges(edges, new Set(['entry-into-force', null])).length, eif.length);
  const past = TL.pastIds(T.NODES, '2026-11-29');
  assert.ok(past.includes('adoption') && past.includes('handling-fee-2026') && !past.includes('rc-qrm-expiry'));
  assert.strictEqual(past.length, T.NODES.filter((n) => n.date < '2026-11-29').length);
  assert.deepStrictEqual(TL.pastIds(T.NODES, 'garbage'), []);
  assert.strictEqual(TL.toIso(new Date(2026, 10, 29)), '2026-11-29');
  assert.strictEqual(TL.toIso('2026-11-29'), '2026-11-29');
  assert.strictEqual(TL.toIso('29/11/2026'), null);
  const ruler = TL.rulerHtml(lay.years);
  assert.strictEqual((ruler.match(/data-year=/g) || []).length, lay.years.length);
  for (const m of ['earlier', 'today', 'later']) assert.ok(ruler.includes(`data-move="${m}"`), m);
  assert.strictEqual((ruler.match(/<button type="button"/g) || []).length, lay.years.length + 3);
});

test('timeline panel: the "Leads to" list is visible now that edges show on demand', () => {
  const n = T.NODES.find((x) => x.id === 'entry-into-force');
  const byId = Object.fromEntries(T.NODES.map((x) => [x.id, x]));
  const html = TL.panelHtml(n, { statuses: T.STATUSES, lanes: T.LANES, libIds: [], countries: {}, byId });
  assert.ok(html.includes('<h4>Leads to</h4><ul class="tl-leads">'));
  assert.ok(html.includes('Single VAT registration starts (legal link)'));
});

test('glossary pop-ups: names, word boundaries, first occurrence, longest match, never unchecked terms', () => {
  assert.deepStrictEqual(GP.termNames({ term: 'Digital reporting (DRR)', also: ['DRR', 'Digital reporting requirements'] }), ['Digital reporting (DRR)', 'Digital reporting', 'DRR', 'Digital reporting requirements']);
  assert.deepStrictEqual(GP.termNames({ term: 'FA(3)' }), ['FA(3)']);
  assert.deepStrictEqual(GP.termNames({ term: 'Business term (BT) code', also: ['BT'] }), ['Business term (BT) code', 'Business term code', 'BT']);
  const m = GP.buildMatchers(G.TERMS);
  const used = new Set();
  const text = 'The IOSS and the OSS. Peppol, peppol and PEPPOL. Losses are not OSS. EN 16931 and e-invoices; an e-invoice.';
  const hits = GP.findMatches(text, m, used);
  const words = hits.map((x) => text.slice(x.start, x.end));
  assert.deepStrictEqual(words, ['IOSS', 'OSS', 'Peppol', 'EN 16931', 'e-invoice']);
  assert.strictEqual(hits.find((x) => text.slice(x.start, x.end) === 'e-invoice').start, text.lastIndexOf('e-invoice')); // "e-invoices" is not a match
  assert.ok(used.has('peppol') && used.has('ioss'));
  assert.deepStrictEqual(GP.findMatches('Peppol again', m, used), [], 'first occurrence only, across text nodes');
  // the longest name wins where names overlap
  const imp = GP.findMatches('Import One Stop Shop (IOSS) rules', m, new Set());
  assert.strictEqual(imp[0].id, 'ioss');
  assert.ok(!imp.some((x) => x.id === 'oss'));
  // case-insensitive, but two-letter abbreviations only in capitals
  assert.deepStrictEqual(GP.findMatches('reverse CHARGE', m, new Set()).map((x) => x.id), ['reverse-charge']);
  assert.deepStrictEqual(GP.findMatches('a bt field, then BT-27', m, new Set()).map((x) => x.id), ['business-term']);
  assert.strictEqual(GP.findMatches('a bt field, then BT-27', m, new Set())[0].start, 17);
  assert.deepStrictEqual(GP.findMatches('VERI*FACTU and FA(3)', m, new Set()).map((x) => x.id), ['verifactu', 'fa3']);
  // unchecked or malformed terms never match
  const bad = GP.buildMatchers([{ id: 'zz', term: 'Zebra', short: 'x', checked: null }, { id: 'Bad Id', term: 'Yak', short: 'x', checked: '2026-01-01' }]);
  assert.deepStrictEqual(bad, []);
  assert.deepStrictEqual(GP.findMatches('', m, new Set()), []);
  // the popover shows the cleared definition, its check date and the glossary link, escaped
  const t = G.TERMS.find((x) => x.id === 'peppol');
  const pop = GP.popHtml(t);
  assert.ok(pop.includes(t.short.replace(/&/g, '&amp;').replace(/'/g, '&#39;')) && pop.includes('Checked 28 Nov 2026') && pop.includes('href="#glossary-peppol"'));
  assert.ok(!GP.popHtml({ id: 'x', term: '<img src=x>', short: '<b>', checked: '2026-11-28' }).includes('<img'));
  // links, buttons, headings, code and the paper invoice are never marked
  for (const sel of ['a', 'button', 'h1', 'h2', 'h3', 'code', 'pre', 'label', '.invoice']) assert.ok(GP.SKIP.split(', ').includes(sel), sel);
});

test('phone helpers: requirement neighbours and the OSS stepper position', () => {
  assert.deepStrictEqual(R.reqNeighbors(['1', '2', '3'], '2'), { pos: 2, total: 3, prev: 1, next: 3 });
  assert.deepStrictEqual(R.reqNeighbors([1, 2, 3], 1), { pos: 1, total: 3, prev: null, next: 2 });
  assert.deepStrictEqual(R.reqNeighbors([1, 2, 3], 3), { pos: 3, total: 3, prev: 2, next: null });
  assert.strictEqual(R.reqNeighbors([1, 2], 9), null);
  assert.strictEqual(R.reqNeighbors(null, 1), null);
  assert.deepStrictEqual(R.ossStepView(5, 0), { index: 0, first: true, last: false, count: 5 });
  assert.deepStrictEqual(R.ossStepView(5, 4), { index: 4, first: false, last: true, count: 5 });
  assert.deepStrictEqual(R.ossStepView(3, 7), { index: 2, first: false, last: true, count: 3 });
  assert.deepStrictEqual(R.ossStepView(3, -2), { index: 0, first: true, last: false, count: 3 });
  assert.deepStrictEqual(R.ossStepView(0, 0), { index: 0, first: true, last: true, count: 0 });
});

test('search: role pages and Privacy are found by their keywords', () => {
  const idx = SR.buildIndex({ routes: R.ROUTES });
  const top = (q) => SR.runSearch(idx, q, 5, 5).flat.map((x) => x.route);
  assert.strictEqual(top('privacy')[0], 'privacy');
  assert.strictEqual(top('cookies')[0], 'privacy');
  assert.strictEqual(top('software vendor')[0], 'for-software');
  assert.strictEqual(top('adviser')[0], 'for-advisers');
  assert.strictEqual(top('in-house')[0], 'for-in-house');
  assert.strictEqual(top('marketplace operator')[0], 'for-platforms');
  for (const p of SR.PAGES) assert.ok(R.ROUTES.includes(p.route), p.route);
});

test('markup: hero search, role cards, toggle, ruler, OSS stepper, privacy page and footer link; no inline styles or scripts', () => {
  const html = read('public/index.html');
  // D-9: the hero has one search box instead of the shortcut chips and quick-link cards.
  const hero = html.slice(html.indexOf('<section class="hero"'), html.indexOf('</section>', html.indexOf('<section class="hero"')));
  for (const gone of ['hero-jobs', 'hero-job', 'hero-links', 'hero-card', 'data-jump']) assert.ok(!html.includes(gone), gone);
  for (const s of ['id="hero-search"', '<label for="hs-q" class="hs-label">Search the guide</label>', 'id="hs-q"', 'aria-controls="hs-results"', 'id="hs-results"',
    'placeholder="Search a country, deadline, law article or term — e.g. Germany 2027, KSeF, reverse charge"', 'hero-kicker', 'id="hero-title"', 'hero-lead', 'hero-stats', 'id="hero-next"']) assert.ok(hero.includes(s), s);
  for (const s of ['id="ro-cards"', 'Start here by role', 'id="hb-view"', 'data-view="table"', 'id="hb-table"', 'id="tl-ruler"',
    'id="oss-steps"', 'id="oss-back"', 'id="oss-next"', 'id="oss-sum"', 'id="view-roles"', 'id="ro-out"', 'id="view-privacy"', '<a href="#how-we-check">How we check</a> · <a href="#privacy">Privacy</a>',
    '<script src="roles.js"></script>', '<script src="termpop.js"></script>']) assert.ok(html.includes(s), s);
  assert.ok(!/\sstyle=/.test(html), 'no inline style attributes');
  assert.ok(!/<script(?![^>]*\bsrc=)[^>]*>/.test(html), 'no inline scripts');
  // the privacy page states the agreed facts and makes no other promise
  const priv = html.slice(html.indexOf('id="view-privacy"'), html.indexOf('<!-- views:end -->'));
  for (const s of ['no cookies and no analytics', 'last visit', 'checklist ticks', 'never leave your device', 'Google Calendar and Outlook', 'their own privacy terms', 'email address', 'scrypt hash', 'session cookie']) assert.ok(priv.includes(s), s);
  assert.ok(!/\b(guarantee|warrant|liab|terms of use)/i.test(priv));
  // new scripts carry no inline style assignments other than computed positions (CSSOM)
  for (const f of ['public/roles.js', 'public/termpop.js']) assert.ok(!/style="/.test(read(f)), f);
  // one Builder C block in the stylesheet, colours from tokens only
  const css = read('public/styles.css');
  assert.strictEqual((css.match(/\/\* Builder C: Phase 1 \*\//g) || []).length, 1);
  const block = css.slice(css.indexOf('/* Builder C: Phase 1 */'));
  assert.ok(!/#[0-9a-fA-F]{3,6}\b|rgba?\(/.test(block), 'no literal colours in the Builder C block');
  assert.ok(block.includes('prefers-reduced-motion'));
  // the terms draft is clearly marked as a draft for legal review
  assert.ok(read('docs/terms-draft.md').startsWith('# Draft for legal review — not in use'));
});

test('static build wires roles, glossary pop-ups and the new views', () => {
  const html = builtPage();
  for (const s of ['const RO = (function', 'const GP = (function', 'initRoles({ timeline: g.timeline', 'initTermPop({ data: g.glossary', 'id="view-roles"', 'id="view-privacy"', 'href="#privacy">Privacy</a>', 'id="tl-ruler"', 'id="hb-table"']) assert.ok(html.includes(s), s);
  const app = read('public/app.js');
  assert.ok(app.includes('initRoles({ timeline, hub, legal') && app.includes('initTermPop({ data: glossary'));
});

test('site build: social image copied, og:image and summary_large_image with the SITE_URL address', () => {
  const png = fs.readFileSync(path.join(root, 'public', 'og.png'));
  assert.strictEqual(png.toString('hex', 0, 8), '89504e470d0a1a0a');
  assert.strictEqual(png.readUInt32BE(16), 1200);
  assert.strictEqual(png.readUInt32BE(20), 630);
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'vida-phase1-site-'));
  execFileSync(process.execPath, [path.join(root, 'scripts', 'build-site.js')], { env: { ...process.env, SITE_OUT: out, SITE_URL: 'https://example.org/guide' }, stdio: 'ignore' });
  assert.ok(fs.existsSync(path.join(out, 'og.png')));
  for (const f of ['index.html', 'country/index.html', 'country/germany/index.html']) {
    const h = fs.readFileSync(path.join(out, f), 'utf8');
    assert.ok(h.includes('<meta property="og:image" content="https://example.org/guide/og.png">'), f);
    assert.ok(h.includes('<meta name="twitter:card" content="summary_large_image">'), f);
    assert.ok(h.includes('<meta name="twitter:image" content="https://example.org/guide/og.png">'), f);
  }
  fs.rmSync(out, { recursive: true, force: true });
  assert.ok(!builtPage().includes('og.png'), 'the artifact build does not use the image');
});
