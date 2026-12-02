const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const SR = require('../public/search.js');
const HUB = require('../public/hub.js');
const LG = require('../public/legal.js');
const TL = require('../public/timeline.js');
const T = require('../src/timeline');
const L = require('../src/legal');
const { listCountries, hubData, hubAll } = require('../src/countries');
const { routeFromHash } = require('../public/render.js');

const index = () => SR.buildIndex({ countries: listCountries(), hub: hubAll(), timeline: T, articles: SR.articlesFrom(L, LG.rowList) });

test('hub data: one entry per member state, plain fields only, Greece uses the EL prefix', () => {
  const all = hubAll();
  assert.strictEqual(all.length, 27);
  for (const p of all) {
    assert.ok(p.code && p.name && p.b2b && p.b2c && p.b2g, p.code);
    for (const k of ['b2b', 'b2c', 'b2g']) assert.ok(['mandatory', 'phased', 'planned', 'ondemand', 'voluntary'].includes(p[k].status), `${p.code} ${k}`);
    assert.ok(!('rules' in p) && !('sample' in p), 'no rule or sample detail');
  }
  assert.strictEqual(hubData('GR').vatPrefix, 'EL');
  assert.strictEqual(hubData('DE').vatPrefix, 'DE');
  assert.strictEqual(hubData('XX'), null);
});

test('search: finds countries by name, own name, VAT prefix and national system names', () => {
  const idx = index();
  const first = (q) => SR.runSearch(idx, q).flat[0];
  assert.strictEqual(first('deutschland').title, 'Germany');
  assert.strictEqual(first('el').title, 'Greece');
  assert.strictEqual(first('poland').route, 'country-pl');
  assert.ok(SR.runSearch(idx, 'ksef').flat.some((x) => x.title === 'Poland'));
  assert.strictEqual(first('platform').route, 'platform-economy');
  assert.strictEqual(first('oss').route, 'oss');
  assert.ok(SR.runSearch(idx, '2028').flat.slice(0, 3).every((x) => x.type === 'step' && x.date.startsWith('2028')));
});

test('search: short words only match whole codes and word starts; empty and hostile queries are safe', () => {
  const idx = index();
  assert.ok(!SR.runSearch(idx, 'oss').flat.some((x) => x.title === 'Glossary'), '"oss" must not match inside "Glossary"');
  for (const q of ['', ' ', 'a', null, undefined, 5, {}]) assert.deepStrictEqual(SR.runSearch(idx, q), { groups: [], flat: [], total: 0 });
  assert.ok(SR.runSearch(idx, 'vat', 6).flat.length <= 6);
  assert.deepStrictEqual(SR.runSearch(null, 'germany'), { groups: [], flat: [], total: 0 });
  const html = SR.resultsHtml(SR.runSearch(SR.buildIndex({ countries: [{ code: 'NL', name: '<img src=x onerror=alert(1)>' }] }), 'onerror'), 'onerror');
  assert.ok(html.includes('&lt;img') && !html.includes('<img'));
  assert.ok(SR.resultsHtml({ groups: [], flat: [], total: 0 }, '<b>zz</b>').includes('&lt;b&gt;'));
});

test('search: unchecked law articles are never indexed', () => {
  const d = JSON.parse(JSON.stringify(L));
  d.ENTRIES.find((e) => e.id === 'de').topics.retention = { art: 'ZZUNCHECKEDZZ' };
  const idx = SR.buildIndex({ articles: SR.articlesFrom(d, LG.rowList) });
  assert.strictEqual(SR.runSearch(idx, 'zzuncheckedzz').total, 0);
  d.ENTRIES.find((e) => e.id === 'de').topics.retention = { art: 'ZZCHECKEDZZ', checked: '2026-11-18' };
  assert.strictEqual(SR.runSearch(SR.buildIndex({ articles: SR.articlesFrom(d, LG.rowList) }), 'zzcheckedzz').total, 1);
  assert.deepStrictEqual(SR.articlesFrom(null, LG.rowList), []);
});

test('search: pages are limited to routes that exist', () => {
  const idx = SR.buildIndex({ routes: ['home', 'oss'] });
  assert.deepStrictEqual(idx.map((x) => x.route).sort(), ['home', 'oss']);
});

test('country routes: hashes map to the member-state views; hostile input is safe', () => {
  for (const [h, r] of [['country-de', 'country'], ['#COUNTRY-PL', 'country'], ['countries', 'countries'], ['country', 'countries'], ['country-xyz', 'home'], ['country-d', 'home'], ['country-<x>', 'home']]) assert.strictEqual(routeFromHash(h), r, h);
  const codes = hubAll().map((p) => p.code);
  assert.strictEqual(HUB.hubTarget('#country-de', codes), 'DE');
  assert.strictEqual(HUB.hubTarget('country-gr', codes), 'GR');
  for (const bad of ['#country-xx', '#country-', 'country-dee', '#country-de-x', null, 5, 'x'.repeat(100)]) assert.strictEqual(HUB.hubTarget(bad, codes), null, String(bad));
});

test('country page: all sections render, law shows only checked rows, everything is escaped', () => {
  const p = hubData('DE');
  const entry = L.ENTRIES.find((e) => e.id === 'de');
  const rows = LG.rowList(entry, L).filter((r) => r.checked);
  const html = HUB.hubHtml(p, { steps: T.NODES.filter((n) => n.code === 'DE'), statuses: T.STATUSES, law: { entry, rows }, prev: hubData('DK'), next: hubData('EE') });
  for (const s of ['Germany', 'Business to business', 'Business to consumer', 'Business to government', 'Key dates', 'On the ViDA timeline', 'Law', 'Sources', 'country-dk', 'country-ee', 'legal-de']) assert.ok(html.includes(s), s);
  assert.strictEqual((html.match(/class="hb-law"/g) || []).length, 1);
  assert.strictEqual((html.match(/<li><a href="#legal-de-/g) || []).length, rows.length);
  const evil = JSON.parse(JSON.stringify(p));
  evil.name = '<script>x</script>';
  evil.sources = [{ title: 'bad', url: 'javascript:alert(1)' }, { title: '<b>t</b>', url: 'https://example.org/"onmouseover="x' }];
  evil.b2b.details = ['<img src=x onerror=1>'];
  const e = HUB.hubHtml(evil, {});
  assert.ok(!e.includes('<script>') && !e.includes('<img') && !e.includes('javascript:') && !e.includes('href="https://example.org/"onmouseover'));
  assert.ok(HUB.hubHtml(null).includes('could not be found'));
});

test('member-state index: filters by status and text', () => {
  const all = hubAll();
  assert.strictEqual(HUB.countriesHtml(all, '', '').shown, 27);
  const mandatory = all.filter((p) => p.b2b.status === 'mandatory').length;
  assert.strictEqual(HUB.countriesHtml(all, 'mandatory', '').shown, mandatory);
  assert.strictEqual(HUB.countriesHtml(all, '', 'germ').shown, 1);
  assert.strictEqual(HUB.countriesHtml(all, '', 'zzz').shown, 0);
  assert.ok(HUB.statusChips(all).includes('aria-pressed="true"'));
});

test('pillars: three cards from verified timeline steps only', () => {
  const html = TL.pillarsHtml(T.NODES, T.LANES, T.STATUSES);
  assert.strictEqual((html.match(/class="pl-card /g) || []).length, 3);
  for (const s of ['1 Jul 2030', '1 Jul 2028', '1 Jan 2030', 'Single VAT registration', 'Platform economy']) assert.ok(html.includes(s), s);
  const unchecked = T.NODES.map((n) => (n.id === 'svr-2028' ? { ...n, checked: null } : n));
  assert.strictEqual((TL.pillarsHtml(unchecked, T.LANES, T.STATUSES).match(/class="pl-card /g) || []).length, 2);
});

test('static build carries search, member-state views and hub data', () => {
  const out = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'vida-hub-')), 'page.html');
  execFileSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'build-static.js')], { env: { ...process.env, BUILD_OUT: out }, stdio: 'ignore' });
  const html = fs.readFileSync(out, 'utf8');
  for (const s of ['id="sitesearch"', 'id="ss-q"', 'id="view-countries"', 'id="view-country"', 'hub: require(\'countries\').hubAll()', 'initSearch(', 'initHub(', 'id="pillars"']) assert.ok(html.includes(s), s);
  assert.ok(!/<div id="sitesearch"[^>]*hidden/.test(html) || html.includes('box.hidden = false'), 'search is shown by script');
});

test('coming up: one card per date with every step, and calendar links that carry no personal data', () => {
  const list = TL.nextMilestones(T.NODES, new Date(2026, 10, 28), 3);
  assert.ok(list.every((m) => m.items.length === m.more + 1));
  const html = TL.comingUpHtml(list);
  assert.strictEqual((html.match(/class="hn-card"/g) || []).length, list.length);
  assert.strictEqual((html.match(/class="hn-step"/g) || []).length, list.reduce((n, m) => n + m.items.length, 0));
  const c = TL.calLinks('ViDA: <b>x</b> & y', '2027-01-01', 'line');
  assert.ok(c.google.startsWith('https://calendar.google.com/calendar/render?') && c.google.includes('dates=20270101%2F20270102'));
  assert.ok(c.outlook.startsWith('https://outlook.live.com/calendar/0/deeplink/compose?') && c.outlook.includes('startdt=2027-01-01') && c.outlook.includes('enddt=2027-01-02'));
  assert.strictEqual(TL.calLinks('x', '2027-13-40'), null);
  assert.ok(!TL.calHtml('<script>', '2027-01-01', '').includes('<script>'));
  assert.ok(TL.calHtml('x', '2028-12-31', '').includes('20281231%2F20290101'), 'next day crosses the year');
});

test("what's new: dated feed of changes and library checks, filters, new since last visit, escaping", () => {
  const UP = require('../public/updates.js');
  const items = UP.feedItems(hubAll(), L, LG.rowList);
  assert.ok(items.length > 0 && items.every((x) => /^\d{4}-\d{2}-\d{2}$/.test(x.date)));
  for (let i = 1; i < items.length; i++) assert.ok(items[i - 1].date >= items[i].date, 'newest first');
  assert.ok(items.some((x) => x.kind === 'change') && items.some((x) => x.kind === 'library'));
  const pt = UP.feedHtml(items, { code: 'PT' }, null);
  assert.ok(pt.shown >= 1 && pt.fresh === 0 && !pt.html.includes('up-new'));
  const all = UP.feedHtml(items, {}, '2026-11-20');
  assert.strictEqual(all.fresh, items.filter((x) => x.date > '2026-11-20').length);
  assert.strictEqual(UP.feedHtml(items, {}, 'not-a-date').fresh, 0);
  const evil = UP.feedHtml([{ kind: 'change', date: '2026-01-01', code: 'XX', name: '<b>x</b>', text: '<script>1</script>', route: 'country-xx' }], {}, null);
  assert.ok(!evil.html.includes('<script>') && !evil.html.includes('<b>x'));
  // unchecked library rows never appear
  const d = JSON.parse(JSON.stringify(L));
  d.ENTRIES.find((e) => e.id === 'de').topics.rates = { art: 'ZZHIDDENZZ' };
  assert.ok(!JSON.stringify(UP.feedItems([], d, LG.rowList)).includes('ZZHIDDENZZ'));
});

test('country page: official sources first, honest flag when none, calendar dates parsed strictly', () => {
  assert.strictEqual(HUB.isoFromShort('1 Jan 2027'), '2027-01-01');
  assert.strictEqual(HUB.isoFromShort('31 Feb 2027'), null);
  assert.strictEqual(HUB.isoFromShort('Q3 2027'), null);
  const p = hubData('DE');
  const entry = L.ENTRIES.find((e) => e.id === 'de');
  const html = HUB.hubHtml(p, { law: { entry, rows: [] } });
  const iOff = html.indexOf('>Official<'), iOther = html.indexOf('Other sources (not yet verified as official)');
  assert.ok(iOff > 0 && (iOther === -1 || iOff < iOther));
  // A profile with no official (type 'O') source and no checked act keeps the honest flag.
  const bare = { ...p, sources: p.sources.filter((s) => s.type !== 'O') };
  assert.ok(HUB.hubHtml(bare, {}).includes('No official source linked yet.'));
  assert.ok(!HUB.hubHtml(p, {}).includes('No official source linked yet.'));
  assert.ok(html.includes('data-hub="copy"') && html.includes('Open the B2B country guide'));
});

test('new views are routed and titled', () => {
  const { viewTitle } = require('../public/render.js');
  assert.strictEqual(routeFromHash('whats-new'), 'whats-new');
  assert.strictEqual(routeFromHash('how-we-check'), 'how-we-check');
  assert.strictEqual(viewTitle('how-we-check'), 'How we check · ViDA Updates');
  assert.strictEqual(viewTitle('nope'), 'ViDA timeline · ViDA Updates');
});

// ---- D-9: search quality ----
test('search: spelling variants, plurals and case all find the same things', () => {
  const idx = index();
  const ids = (q) => SR.runSearch(idx, q, 50, 50).flat.map((x) => x.route + (x.step || '')).sort().join();
  const ei = ids('e-invoicing');
  assert.ok(ei.length > 0);
  assert.strictEqual(ids('e invoicing'), ei);
  assert.strictEqual(ids('einvoicing'), ei);
  assert.strictEqual(ids('E-Invoicing'), ei);
  assert.ok(SR.runSearch(idx, 'invoices').total >= SR.runSearch(idx, 'invoice').total * 0.9 && SR.runSearch(idx, 'invoices').total > 0);
  const inv = new Set(SR.runSearch(idx, 'invoice', 50, 50).flat.map((x) => x.title));
  assert.ok(SR.runSearch(idx, 'invoices', 50, 50).flat.some((x) => inv.has(x.title)));
  assert.strictEqual(ids('B2B'), ids('b2b'));
  assert.ok(SR.runSearch(idx, 'b2b').total > 0);
  assert.ok(SR.runSearch(idx, 'reverse-charge').total > 0 && ids('reverse-charge') === ids('reverse charge'));
});

test('search: a country plus a topic finds that country\'s checked article first, or its page when there is none', () => {
  const idx = index();
  const first = (q) => SR.runSearch(idx, q).flat[0];
  assert.strictEqual(first('germany deadline').route, 'legal-de-deadline');
  assert.strictEqual(first('deutschland reverse charge').route, 'legal-de-reverse');
  assert.strictEqual(first('nl content').route, 'legal-nl-content');
  // no checked article on the topic: the member-state page comes first
  const plRows = SR.articlesFrom(L, LG.rowList).filter((a) => a.code === 'PL' && a.topic === 'reverse');
  assert.strictEqual(first('poland reverse charge').route, plRows.length ? 'legal-pl-reverse' : 'country-pl');
  const nlRet = SR.articlesFrom(L, LG.rowList).some((a) => a.code === 'NL' && a.topic === 'retention');
  assert.strictEqual(first('nl retention').route, nlRet ? 'legal-nl-retention' : 'country-nl');
  // a code counts only as the first or last word
  const mid = SR.runSearch(idx, 'rates at import').flat[0];
  assert.ok(!mid || mid.route !== 'country-at');
  assert.strictEqual(first('retention at').route, SR.articlesFrom(L, LG.rowList).some((a) => a.code === 'AT' && a.topic === 'retention') ? 'legal-at-retention' : 'country-at');
});

test('search: a country plus a year lists that country\'s steps in that year first', () => {
  const idx = index();
  const top = SR.runSearch(idx, 'germany 2027').flat;
  assert.strictEqual(top[0].type, 'step');
  assert.ok(top[0].date.startsWith('2027') && T.NODES.find((n) => n.id === top[0].step).code === 'DE');
  const es = SR.runSearch(idx, 'spain 2027').flat[0];
  assert.strictEqual(es.step, 'es-2027');
});

test('search: "Did you mean" offers the closest country or page name within two letters, and only when it finds something', () => {
  const idx = index();
  assert.strictEqual(SR.runSearch(idx, 'germny').suggest, 'Germany');
  assert.strictEqual(SR.runSearch(idx, 'privcy').suggest, 'Privacy');
  assert.strictEqual(SR.runSearch(idx, 'germny 2027').suggest, 'Germany 2027');
  assert.strictEqual(SR.runSearch(idx, 'zzzzqqqq').suggest, undefined);
  assert.strictEqual(SR.runSearch(idx, 'germany').suggest, undefined, 'no suggestion when something matches');
  const html = SR.resultsHtml(SR.runSearch(idx, 'germny'), 'germny');
  assert.ok(html.includes('Did you mean <button type="button" class="ss-dym" data-q="Germany">Germany</button>?'));
  assert.strictEqual(SR.distance('germny', 'germany', 2), 1);
  assert.strictEqual(SR.distance('abc', 'xyzxyz', 2), 3);
  // results for the hero box get their own option ids
  const two = SR.resultsHtml(SR.runSearch(idx, 'germany'), 'germany', 'hs-opt');
  assert.ok(two.includes('id="hs-opt-0"') && !two.includes('id="ss-opt-'));
  assert.ok(SR.resultsHtml(SR.runSearch(idx, 'germany'), 'germany', '"><x').includes('id="ss-opt-0"'), 'a bad prefix falls back');
});
