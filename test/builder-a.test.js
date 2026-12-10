// Builder A: country guide defaults and dates, copy fallback text, compare and law compare sharing, legal library cards.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const R = require('../public/render.js');
const LG = require('../public/legal.js');
const L = require('../src/legal');
const { assess, meta, compare } = require('../src/engine');
const { listCountries } = require('../src/countries');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const ALLOWED = { sectors: meta().sectors.map((s) => s.id), customers: meta().customerTypes.map((t) => t.id), countries: listCountries().map((c) => c.code) };

test('fmtDate: short form for tables, long form for sentences, other text unchanged', () => {
  assert.strictEqual(R.fmtDate('2026-11-17'), '17 Nov 2026');
  assert.strictEqual(R.fmtDate('2026-11-17', true), '17 November 2026');
  assert.strictEqual(R.fmtDate('2027-01-01'), '1 Jan 2027');
  assert.strictEqual(R.fmtDate('Initial draft'), 'Initial draft');
  assert.strictEqual(R.fmtDate('2026-13-01'), '2026-13-01');
  for (const x of [null, undefined, '']) assert.strictEqual(R.fmtDate(x), '');
});

test('copyHint: Cmd+C on a Mac, tap and hold on phones and tablets, Ctrl+C otherwise', () => {
  const mac = { platform: 'MacIntel', maxTouchPoints: 0, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120 Safari/537.36' };
  const ipad = { platform: 'MacIntel', maxTouchPoints: 5, userAgent: mac.userAgent };
  const iphone = { platform: 'iPhone', maxTouchPoints: 5, userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile/15E148' };
  const android = { platform: 'Linux armv8l', maxTouchPoints: 5, userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 8) Mobile Safari/537.36' };
  const win = { platform: 'Win32', maxTouchPoints: 10, userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120' };
  const linux = { platform: 'Linux x86_64', maxTouchPoints: 0, userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Chrome/120' };
  assert.strictEqual(R.copyHint(mac), 'Press Cmd+C to copy');
  assert.strictEqual(R.copyHint({ userAgentData: { platform: 'macOS', mobile: false } }), 'Press Cmd+C to copy');
  for (const n of [ipad, iphone, android, { userAgentData: { platform: 'Android', mobile: true } }]) assert.strictEqual(R.copyHint(n), 'Tap and hold the text, then choose Copy');
  for (const n of [win, linux, {}, null, undefined]) assert.strictEqual(R.copyHint(n), 'Press Ctrl+C to copy');
});

test('copy fallbacks use the device hint, never a fixed "Press Ctrl+C"', () => {
  for (const f of ['public/render.js', 'public/legal.js']) assert.ok(!/status\([^)]*'Press Ctrl\+C to copy'\)/.test(read(f).replace("typeof copyHintHere === 'function' ? copyHintHere() : 'Press Ctrl+C to copy'", '')), f);
});

test('country guide: B2B wholesale is the default and the sector no longer overwrites the customer', () => {
  for (const f of ['public/app.js', 'scripts/build-static.js']) {
    const s = read(f);
    assert.ok(/\$\('sector'\)\.value = 'wholesale'; \$\('customer'\)\.value = 'b2b'/.test(s), f);
    assert.ok(/\$\('state'\)\.value = 'NL'; \$\('pos'\)\.value = 'NL'/.test(s), f);
    assert.ok(!/defaultCustomer/.test(s), f);
    assert.ok(!/\$\('sector'\)\.onchange/.test(s), f);
  }
});

test('country guide: the result heading can take focus, and dates are not ISO', () => {
  const s = read('public/render.js');
  assert.ok(s.includes('<h2 id="result-h" tabindex="-1">'));
  assert.ok(/head\.focus\(\{ preventScroll: true \}\)/.test(s));
  // Sweden: a profile not yet in a country verification (Finland was until CV-FI, 9 December 2026).
  const r = assess({ state: 'SE', sector: 'wholesale', placeOfSupply: 'NL', customer: 'b2b' });
  // COO audit 1 (R5): the profile date is the drafting date, and the stamp says what was checked.
  assert.ok(R.summaryText(r, '').includes('Profile drafted 17 November 2026 · official B2B status and key dates checked 29 November 2026 (partly from search extracts)'));
});

test('sample invoice line: description first, then qty, price, VAT and net, all escaped', () => {
  const html = R.invoiceLineHtml({ currency: 'EUR', rate: 21 })({ desc: '<b>Paper</b>', qty: 3, unit: 'pallet', price: 410, net: 1230 });
  assert.match(html, /^<tr><td class="ln-d">&lt;b&gt;Paper&lt;\/b&gt;<\/td><td class="r ln-q">3 pallet<\/td><td class="r ln-p">.*<\/td><td class="r ln-v"><span class="ln-k">VAT <\/span>21%<\/td><td class="r ln-n"><span class="ln-k">Net <\/span>EUR 1,230.00<\/td><\/tr>$/);
  assert.ok(!html.includes('style='));
  const css = read('public/styles.css');
  assert.ok(css.includes('/* Builder A: legal library, compare, country guide */'));
  assert.ok(/@media \(max-width: 520px\)[^]*\.lines \.ln-k \{ display: inline; \}/.test(css));
});

test('compare hash: round trip, validation and hostile input', () => {
  const sel = { sector: 'wholesale', customer: 'b2b', codes: ['DE', 'NL', 'FR'] };
  assert.strictEqual(R.encodeCmp(sel), 'cmp-wholesale-b2b-de-nl-fr');
  assert.deepStrictEqual(R.decodeCmp('#cmp-wholesale-b2b-de-nl-fr', ALLOWED), sel);
  assert.deepStrictEqual(R.decodeCmp('CMP-WHOLESALE-B2B-DE-NL', ALLOWED), { sector: 'wholesale', customer: 'b2b', codes: ['DE', 'NL'] });
  assert.deepStrictEqual(R.decodeCmp('cmp-retail-b2c-at-be-bg-cy', ALLOWED).codes, ['AT', 'BE', 'BG', 'CY']);
  for (const bad of ['cmp-wholesale-b2b-de', 'cmp-wholesale-b2b-de-nl-fr-it-es', 'cmp-foo-b2b-de-nl', 'cmp-wholesale-b2x-de-nl', 'cmp-wholesale-b2b-de-xx', 'cmp-wholesale-b2b-de-de',
    'cmp-wholesale-b2b-deu-nl', 'cmp-wholesale-b2b-de-nl-', 'cmp--b2b-de-nl', 'cmp-wholesale-b2b-de-<b>', 'cmp-wholesale-b2b-dé-nl', 'cmp-' + 'a'.repeat(100), 'cmp-__proto__-b2b-de-nl',
    'compare', 'de-wholesale-nl-b2b', null, undefined, 5, {}, []]) {
    assert.strictEqual(R.decodeCmp(bad, ALLOWED), null, String(bad).slice(0, 40));
  }
  assert.strictEqual(R.decodeCmp('cmp-wholesale-b2b-de-nl', null), null);
});

test('routes: cmp- and lawcmp- are tested before the scenario pattern', () => {
  assert.strictEqual(R.routeFromHash('#cmp-wholesale-b2b-de-nl-fr'), 'compare');
  assert.strictEqual(R.routeFromHash('cmp-a-b-c'), 'compare'); // four parts: still compare, never e-invoicing
  assert.strictEqual(R.routeFromHash('#lawcmp-deadline-de-nl'), 'law-compare');
  assert.strictEqual(R.routeFromHash('LAWCMP-DEADLINE-DE'), 'law-compare');
  assert.strictEqual(R.routeFromHash('cmp-<b>'), 'home');
  assert.strictEqual(R.routeFromHash('lawcmp-é'), 'home');
  assert.strictEqual(R.routeFromHash('de-wholesale-nl-b2b'), 'einvoicing');
  assert.strictEqual(R.routeFromHash('legal-de-deadline'), 'legal');
  assert.strictEqual(R.routeFromHash('compare'), 'compare');
});

test('compare markup: coloured status pill, a card per country with the same rows, no ISO dates, escaped', () => {
  const res = compare({ sector: 'wholesale', customer: 'b2b', description: '' }, ['DE', 'NL', 'FR']);
  const m = R.cmpMarkup(res, 'Wholesale · B2B');
  assert.strictEqual((m.cards.match(/<article class="cmpcard">/g) || []).length, 3);
  assert.strictEqual((m.cards.match(/<dt>/g) || []).length, 3 * 8);
  assert.strictEqual((m.table.match(/<th scope="row">/g) || []).length, 8);
  assert.ok(m.table.includes('class="hb-pill cmp-pill mp-phased"') && m.cards.includes('class="hb-pill cmp-pill mp-phased"'));
  assert.strictEqual((m.cards.match(/data-open=/g) || []).length, 3);
  assert.ok(!/\b\d{4}-\d{2}-\d{2}\b/.test(m.table + m.cards));
  // DE, NL and FR were re-checked in the country verifications of 8 December 2026.
  assert.ok(m.table.includes('8 Dec 2026'));
  assert.ok(!/style=/.test(m.table + m.cards));
  const hostile = R.cmpMarkup({ rows: [{ ok: true, code: '"><b>', name: '<img src=x>', status: 'nope', headline: '<i>', formats: ['<u>'], channel: '', lastReviewed: '<s>', sourceCount: 1 }] }, '<x>');
  assert.ok(!/<img|<i>|<u>|<s>|<b>|<x>/.test(hostile.table + hostile.cards));
  assert.ok(hostile.table.includes('mp-unknown'));
  for (const s of ['mandatory', 'phased', 'planned', 'ondemand', 'voluntary']) assert.ok(read('public/styles.css').includes(`--mp-${s}`));
});

test('compare markup and wiring: share bar, cards container, open full result carries the compared selection', () => {
  const html = read('public/index.html');
  for (const id of ['id="cmpshare"', 'id="cmpcopy"', 'id="cmpurl"', 'id="cmpcards"', 'id="lc-copy"', 'id="lc-url"', 'id="lc-hint"']) assert.ok(html.includes(id), id);
  const s = read('public/render.js');
  assert.ok(/openFullResult = \(code\) => \{\s*if \(lastCmpSel\) \{ \$\('sector'\)\.value = lastCmpSel\.sector; \$\('customer'\)\.value = lastCmpSel\.customer; \}/.test(s));
  assert.ok(s.includes("$('cmp-sector').value = 'wholesale'; $('cmp-customer').value = 'b2b';"));
});

test('law compare hash: round trip, validation and hostile input', () => {
  assert.strictEqual(LG.encodeLawCmp('deadline', ['de', 'nl']), 'lawcmp-deadline-de-nl');
  assert.strictEqual(LG.encodeLawCmp('deadline', []), null);
  assert.strictEqual(LG.encodeLawCmp('', ['de']), null);
  assert.deepStrictEqual(LG.decodeLawCmp('#lawcmp-deadline-de-nl', L), { topic: 'deadline', ids: ['de', 'nl'] });
  assert.deepStrictEqual(LG.decodeLawCmp('lawcmp-reverse-at', L), { topic: 'reverse', ids: ['at'] });
  assert.deepStrictEqual(LG.decodeLawCmp('LAWCMP-CONTENT-NL-DE-FR', L), { topic: 'content', ids: ['nl', 'de', 'fr'] });
  for (const bad of ['lawcmp-deadline', 'lawcmp-deadline-de-nl-fr-it', 'lawcmp-nope-de', 'lawcmp-deadline-xx', 'lawcmp-deadline-de-de', 'lawcmp-deadline-eu-vat-dir',
    'lawcmp-deadline-<b>', 'lawcmp-' + 'a'.repeat(100), 'lawcmp-__proto__-de', 'law-compare', null, undefined, 5, {}]) {
    assert.strictEqual(LG.decodeLawCmp(bad, L), null, String(bad).slice(0, 40));
  }
  assert.strictEqual(LG.decodeLawCmp('lawcmp-deadline-de', null), null);
});

test('law compare hint: topics with a checked row and example queries that return results', () => {
  const hint = LG.lawHint(L);
  assert.ok(hint.topics.length > 0 && hint.topics.length <= L.TOPICS.length);
  assert.ok(hint.topics.includes('Reverse charge'));
  assert.ok(hint.examples.length >= 2 && hint.examples.length <= 3);
  for (const q of hint.examples) assert.ok(LG.searchArticles(L, q).total > 0, q);
  // 'KSeF' now finds the Polish rows (country verification PL), so two queries without results are used
  assert.deepStrictEqual(LG.lawHint(L, ['ZZNOPE', 'QQNOPE']).examples, []);
  // a topic whose only rows are unchecked is not offered
  const d = JSON.parse(JSON.stringify(L));
  d.ENTRIES.forEach((e) => { if (e.topics) Object.values(e.topics).forEach((t) => { if (t) delete t.checked; }); });
  assert.deepStrictEqual(LG.lawHint(d).topics, []);
  assert.ok(LG.hintHtml(LG.lawHint(d)).includes('nothing to search'));
  const html = LG.hintHtml({ topics: ['<b>'], examples: ['"><img>'] });
  assert.ok(!html.includes('<b>') && !html.includes('<img'));
});

const partAT = () => { // a fixed copy of Austria with only 3 of 11 topics checked (CV-AT filled all 11 on 9 December 2026)
  const e = JSON.parse(JSON.stringify(L.ENTRIES.find((x) => x.id === 'at')));
  e.topics = { content: e.topics.content, simplified: e.topics.simplified, reverse: e.topics.reverse };
  return e;
};

test('legal card: collapsed details with summary, progress, show articles, checked rows first, one unchecked line', () => {
  // A fixed copy of Austria with 3 of 11 topics checked (real countries fill up as they are verified).
  const de = LG.cardHtml(partAT(), L);
  assert.ok(de.startsWith('<details class="lg-card" id="lg-at"'));
  assert.ok(!/<details[^>]* open/.test(de));
  const summary = de.slice(de.indexOf('<summary'), de.indexOf('</summary>'));
  assert.ok(summary.includes('Austria') && summary.includes('AT') && summary.includes('BGBl. 663/1994') && summary.includes('3 of 11 topics checked') && summary.includes('Show articles'));
  assert.ok(summary.includes('class="lg-bar lg-w30"'), '3 of 11 rounds to 30%');
  assert.ok(!de.includes('Researched'));
  assert.ok(!/style=/.test(LG.listHtml(L)));
  // checked rows are in the table, before the single unchecked line
  assert.ok(de.indexOf('id="lg-at-reverse"') < de.indexOf('class="lg-unchecked"'));
  assert.strictEqual((de.match(/Not yet checked:/g) || []).length, 1);
  assert.ok(de.includes('(8)</span></p>'));
  assert.ok(!de.includes('lg-art muted'));
  // EU cards: "n topics checked", no bar
  const eu = LG.cardHtml(L.ENTRIES.find((e) => e.id === 'eu-vat-dir'), L);
  const euChecked = LG.rowList(L.ENTRIES.find((e) => e.id === 'eu-vat-dir'), L).filter((r) => r.checked).length;
  assert.ok(eu.includes(`${euChecked} topics checked`) && !eu.includes('class="lg-prog"'));
  // a state with nothing checked (Poland was until the country verification; Cyprus still is)
  // A fixed copy of Cyprus with no topic checked (real countries fill up as they are verified; CY has three since CV-CY).
  const plE = JSON.parse(JSON.stringify(L.ENTRIES.find((e) => e.id === 'cy')));
  plE.topics = {};
  const pl = LG.cardHtml(plE, L);
  assert.ok(pl.includes('0 of 11 topics checked') && pl.includes('lg-w0') && pl.includes('No topic has been checked yet') && pl.includes('(11)'));
});

test('progressOf rounds to 10% steps and never shows an empty bar for a checked topic', () => {
  const rows = (n, of) => Array.from({ length: of }, (_, i) => ({ checked: i < n }));
  assert.deepStrictEqual(LG.progressOf({ level: 'ms' }, rows(1, 11)), { done: 1, total: 11, pct: 10, text: '1 of 11 topics checked' });
  assert.strictEqual(LG.progressOf({ level: 'ms' }, rows(4, 11)).pct, 40);
  assert.strictEqual(LG.progressOf({ level: 'ms' }, rows(11, 11)).pct, 100);
  assert.strictEqual(LG.progressOf({ level: 'ms' }, rows(0, 11)).pct, 0);
  assert.strictEqual(LG.progressOf({ level: 'ms' }, rows(1, 200)).pct, 10);
  assert.strictEqual(LG.progressOf({ level: 'eu' }, rows(1, 1)).text, '1 topic checked');
  assert.strictEqual(LG.progressOf({ level: 'eu' }, rows(1, 1)).pct, null);
});

test('legal: an unchecked topic never shows its article text, not even in a title attribute', () => {
  const d = JSON.parse(JSON.stringify(L.ENTRIES.find((e) => e.id === 'de')));
  d.topics.deadline = { art: 'art. 99999 SECRETART', url: 'https://example.org/secret', note: 'SECRETNOTE' };
  const html = LG.cardHtml(d, L);
  assert.ok(!html.includes('SECRETART') && !html.includes('99999') && !html.includes('example.org/secret') && !html.includes('SECRETNOTE'));
  assert.ok(html.includes('id="lg-de-deadline"'));
  assert.ok(!/<span class="lg-untopic"[^>]*title=/.test(html));
  assert.strictEqual(LG.uncheckedHtml(d, LG.rowList(d, L).map((r) => ({ ...r, checked: true }))), '');
});

test('legal jump chips: EU first, then by code, code and name in separate spans', () => {
  const chips = LG.jumpChipsHtml(L.ENTRIES);
  const order = [...chips.matchAll(/data-legal="([^"]+)"/g)].map((m) => m[1]);
  assert.strictEqual(order[0], 'eu');
  const codes = order.slice(1).map((id) => L.ENTRIES.find((e) => e.id === id).code);
  assert.deepStrictEqual(codes, codes.slice().sort());
  assert.ok(chips.includes('<span class="lg-chip-code">DE</span> <span class="lg-chip-name">Germany</span>'));
  assert.ok(chips.includes('aria-label="DE Germany"'));
  assert.ok(/@media \(max-width: 719px\) \{ \.lg-chip-name \{ display: none; \} \}/.test(read('public/styles.css')));
  // the library lists member states in the same order as the chips
  const list = LG.listHtml(L);
  const cards = [...list.matchAll(/<details class="lg-card" id="lg-([a-z]{2})"/g)].map((m) => m[1]);
  assert.deepStrictEqual(cards, order.slice(1));
});

test('legal filters still report unchecked topics by label, which the page marks rather than hides', () => {
  const f = LG.filterLibrary(L, '', 'deadline');
  assert.ok(f.cards.de.show && f.cards.de.rows.deadline);
  const s = read('public/legal.js');
  assert.ok(s.includes("card.open = active ? r.show : e.id === linked;"));
  assert.ok(s.includes("el.classList.toggle('lg-match', active && r.rows[k])"));
});

test('the static build carries the new compare, law compare and legal pieces', () => {
  const out = path.join(require('node:os').tmpdir(), `vida-builder-a-${process.pid}.html`);
  require('node:child_process').execFileSync(process.execPath, [path.join(root, 'scripts', 'build-static.js')], { stdio: 'ignore', env: { ...process.env, BUILD_OUT: out } });
  const html = fs.readFileSync(out, 'utf8'); fs.rmSync(out, { force: true });
  for (const s of ['id="cmpcards"', 'id="cmpcopy"', 'id="lc-copy"', 'function decodeCmp', 'function copyHint', 'decodeLawCmp', 'lg-chip-name', 'Builder A: legal library']) assert.ok(html.includes(s), s);
  assert.ok(!/ on[a-z]+="/.test(html.slice(html.indexOf('<main'), html.indexOf('<script>'))));
});
