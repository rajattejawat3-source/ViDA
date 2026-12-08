// Content cleared in docs/growth-verification-2.md: glossary, Pillar 2 page, Art 226 and Art 222 wording,
// and the items that verification held back (section 2), which must not reach the app.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const G = require('../src/glossary');
const GL = require('../public/glossary.js');
const SR = require('../public/search.js');
const LG = require('../public/legal.js');
const L = require('../src/legal');
const T = require('../src/timeline');
const { routeFromHash } = require('../public/render.js');
const { assess } = require('../src/engine');
const { VIDA_TIMELINE } = require('../src/countries');

const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const walk = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
const bad = /\(M\)|\bmem\b|\(\?\)|\bpattern\b/;
const strings = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') Object.values(o).forEach((v) => strings(v, out)); return out; };
const indexHtml = read('public/index.html');
const view = (id) => {
  const s = indexHtml.indexOf(`<div id="${id}"`);
  const next = indexHtml.indexOf('\n    <div id="view-', s + 10);
  return indexHtml.slice(s, next > 0 ? next : indexHtml.indexOf('<!-- views:end -->'));
};
let built = null;
const builtPage = () => {
  if (built) return built;
  const out = path.join(os.tmpdir(), `vida-r6-build-${process.pid}.html`);
  execFileSync(process.execPath, [path.join(root, 'scripts', 'build-static.js')], { stdio: 'ignore', env: { ...process.env, BUILD_OUT: out } });
  built = fs.readFileSync(out, 'utf8'); fs.rmSync(out, { force: true });
  return built;
};

test('glossary: 30 cleared terms, unique ids, sourced and dated, no unverified markers', () => {
  assert.strictEqual(G.CHECKED, '2026-11-28');
  assert.strictEqual(G.TERMS.length, 30);
  const ids = G.TERMS.map((t) => t.id);
  assert.strictEqual(new Set(ids).size, 30);
  for (const t of G.TERMS) {
    assert.match(t.id, /^[a-z0-9]+(-[a-z0-9]+)*$/, t.id);
    assert.ok(t.term && t.short, t.id);
    assert.ok(t.source && /^https:\/\/[^\s]+$/.test(t.source.url), `${t.id} url`);
    assert.ok(['O', 'P', 'S'].includes(t.source.type), `${t.id} type`);
    assert.ok(t.source.label, `${t.id} label`);
    assert.strictEqual(t.checked, '2026-11-28', t.id);
    if (t.also !== undefined) assert.ok(Array.isArray(t.also) && t.also.every((a) => typeof a === 'string' && a), `${t.id} also`);
  }
  for (const s of strings(G)) assert.ok(!bad.test(s), s);
  // rejected terms stay out
  for (const id of ids) assert.ok(!/call-off|central-vies|chargeable|^facilitate$|e-reporting/.test(id), id);
  assert.ok(!G.TERMS.some((t) => /central vies|chargeable event/i.test(t.term)));
});

test('glossary rendering: A to Z, anchors, source links in a new tab, check date, escaping, filter', () => {
  const r = GL.listHtml(G.TERMS, '');
  assert.strictEqual(r.shown, 30);
  assert.strictEqual((r.html.match(/<li class="gl-item card" id="glossary-/g) || []).length, 30);
  assert.strictEqual((r.html.match(/Checked 28 Nov 2026/g) || []).length, 30);
  assert.strictEqual((r.html.match(/target="_blank" rel="noopener noreferrer"/g) || []).length, 30);
  assert.ok(r.html.indexOf('id="glossary-acceptance"') < r.html.indexOf('id="glossary-verifactu"'));
  assert.ok(r.html.indexOf('id="gl-l-a"') < r.html.indexOf('id="gl-l-z"'));
  assert.ok(!/style=/.test(r.html));
  assert.deepStrictEqual(GL.filterTerms(G.TERMS, 'ec sales list').map((t) => t.id), ['recapitulative-statement']);
  assert.deepStrictEqual(GL.filterTerms(G.TERMS, 'agreee').map((t) => t.id), ['plateforme-agreee']);
  assert.strictEqual(GL.listHtml(G.TERMS, 'zzzz').shown, 0);
  const evil = [{ id: 'x', term: '<img src=x onerror=1>', short: '<b>', checked: '2026-11-28', source: { url: 'javascript:alert(1)', type: 'O', label: '<i>' } },
    { id: 'Bad Id', term: 'Hidden', short: 'x', checked: '2026-11-28', source: {} }, { id: 'nocheck', term: 'Unchecked', short: 'x', source: {} }];
  const e = GL.listHtml(evil, '').html;
  assert.ok(!e.includes('<img') && !e.includes('javascript:') && !e.includes('Hidden') && !e.includes('Unchecked'));
});

test('glossary deep links: route, term target, and the view and wiring exist in both versions', () => {
  for (const [h, r] of [['glossary', 'glossary'], ['#glossary', 'glossary'], ['glossary-peppol', 'glossary'], ['#GLOSSARY-EN-16931', 'glossary'],
    ['glossary-b2g-e-invoicing', 'glossary'], ['glossary-member-state-of-identification', 'glossary'], ['glossary-<script>', 'home'], ['glossaryx', 'home'],
    ['de-wholesale-nl-b2b', 'einvoicing'], ['legal-nl-deadline', 'legal']]) assert.strictEqual(routeFromHash(h), r, h);
  const ids = G.TERMS.map((t) => t.id);
  assert.strictEqual(GL.termTarget('#glossary-peppol', ids), 'peppol');
  assert.strictEqual(GL.termTarget('glossary-b2g-e-invoicing', ids), 'b2g-e-invoicing');
  for (const h of ['glossary', 'glossary-nope', 'glossary-<b>', null, 5, {}, 'glossary-' + 'a'.repeat(200)]) assert.strictEqual(GL.termTarget(h, ids), null, String(h).slice(0, 20));
  const v = view('view-glossary');
  assert.ok(v.includes('<p class="eyebrow">ViDA Updates</p>') && v.includes('<h1 class="hometitle">Glossary</h1>') && v.includes('id="gl-q"') && v.includes('id="gl-list"'));
  assert.ok(indexHtml.includes('data-route="glossary"'));
  assert.ok(indexHtml.indexOf('<script src="glossary.js"></script>') > 0 && indexHtml.indexOf('<script src="glossary.js"></script>') < indexHtml.indexOf('<script src="app.js"></script>'));
  assert.ok(read('server.js').includes("app.get('/api/glossary', auth,"));
  assert.ok(read('public/app.js').includes("api('/api/glossary')") && read('public/app.js').includes('glossary: glossaryUi.goto'));
  const html = builtPage();
  for (const s of ['id="view-glossary"', 'glossary: require(\'glossary\')', 'initGlossary(', 'glossary: glossaryUi.goto', 'data-route="glossary"']) assert.ok(html.includes(s), s);
  assert.ok(html.indexOf('function initUpdates') < html.indexOf('function initGlossary'));
});

test('site search finds glossary terms and opens them by anchor', () => {
  const terms = GL.clean(G.TERMS).map((t) => ({ id: t.id, term: t.term, short: t.short, also: (t.also || []).join(' ') }));
  const idx = SR.buildIndex({ glossary: terms });
  const hit = (q) => SR.runSearch(idx, q).flat.filter((x) => x.type === 'term');
  assert.strictEqual(hit('peppol')[0].route, 'glossary-peppol');
  assert.strictEqual(hit('ec sales list')[0].route, 'glossary-recapitulative-statement');
  assert.strictEqual(hit('qrm')[0].route, 'glossary-qrm');
  assert.ok(SR.runSearch(SR.buildIndex({ routes: ['glossary'], glossary: terms }), 'glossary').flat.some((x) => x.type === 'page' && x.route === 'glossary'));
  assert.ok(read('public/app.js').includes('glossary: terms') && read('scripts/build-static.js').includes('glossary: terms'));
});

test('Pillar 2 page: cleared blocks with sources and dates, held-back blocks and the placeholder are gone', () => {
  const v = view('view-platform');
  assert.ok(v.includes('<p class="eyebrow">ViDA Pillar 2</p>') && v.includes('<h1 class="hometitle">Platform economy</h1>'));
  for (const s of ['Coming soon', 'badge', 'Planned for this section', 'passenger transport platforms', '14a', '242a', 'record-keeping', 'issues the invoice', 'style=', '<script']) assert.ok(!v.includes(s), s);
  for (const s of ['What changes and when', 'Which services', 'Who is a facilitating platform', 'When the platform is not the supplier', 'Member state choices',
    'Related rules', 'Status of the rules', 'Quick check', 'Case T-393/25', 'Considering its position (Revenue)', 'Still being checked']) assert.ok(v.includes(s), s);
  assert.ok(!v.includes('T-394/25'));
  assert.strictEqual((v.match(/Not yet announced/g) || []).length, 52); // 26 member states, two options each
  assert.strictEqual((v.match(/Checked 28 Nov 2026/g) || []).length, 7); // every factual block; the quick check states no facts
  const blank = v.match(/target="_blank"[^>]*/g) || [];
  assert.ok(blank.length >= 7 && blank.every((a) => a.includes('rel="noopener noreferrer"')));
  assert.ok(!/Platforms <span class="soonbadge">/.test(indexHtml));
});

test('Art 226 and Art 222: the content row is checked, requirement bases drop unchecked point numbers, 10-day wording', () => {
  const vat = L.ENTRIES.find((e) => e.id === 'eu-vat-dir');
  assert.strictEqual(vat.topics.content.checked, '2026-11-28');
  assert.ok(vat.topics.content.art.startsWith('Art. 226 (only the listed details are required for VAT purposes on invoices issued under Arts 220 and 221;'));
  assert.ok(LG.lawCompare(L, 'content', ['nl']).eu.some((x) => x.id === 'eu-vat-dir'));
  assert.ok(vat.topics.deadline.art.includes('the 1 July 2028 version not yet checked'));
  const de = L.ENTRIES.find((e) => e.id === 'de');
  // re-opened in the country verification (CV-DE row 61, 8 December 2026)
  assert.strictEqual(de.topics.deadline.checked, '2026-12-08');
  const ten = 'From 1 July 2030 the invoice must be a structured EN 16931 e-invoice, issued no later than 10 days after the chargeable event, and its data reported digitally.';
  for (const customer of ['b2b', 'b2g']) assert.ok(assess({ state: 'NL', sector: 'wholesale', placeOfSupply: 'DE', customer }).verdict.details.includes(ten), customer);
  assert.ok(!read('src/engine.js').includes('within 10 days of the chargeable event'));
  assert.ok(VIDA_TIMELINE[3].text.includes('issued no later than 10 days after the chargeable event') && VIDA_TIMELINE[3].text.includes('recapitulative statements end'));
  for (const [sector, pos] of [['wholesale', 'DE'], ['services', 'DE'], ['wholesale', 'NL']]) {
    const reqs = assess({ state: 'NL', sector, placeOfSupply: pos, customer: 'b2b' }).requirements;
    for (const q of reqs.filter((x) => /226/.test(x.basis))) assert.ok(['Art. 226 VAT Directive', 'Art. 226(4)', 'Art. 226(11a)'].includes(q.basis), `${q.key}: ${q.basis}`);
  }
  assert.strictEqual(assess({ state: 'NL', sector: 'services', placeOfSupply: 'DE', customer: 'b2b' }).requirements.find((q) => q.key === 'exemption').basis, 'Art. 226(11a)');
  const n = T.NODES.find((x) => x.id === 'invoice-rules-2030');
  assert.ok(n.text.includes('which text that is has not yet been checked') && n.checked === '2026-11-28');
});

test('timeline: cleared nodes are in place with their check date; call-off stock is out of the exclusion comment', () => {
  const byId = Object.fromEntries(T.NODES.map((n) => [n.id, n]));
  for (const id of ['einvoice-definition-2030', 'calloff-new-end', 'calloff-end', 'ioss-supplier-liable-2028', 'handling-fee-2026', 'rc-qrm-expiry']) assert.strictEqual(byId[id] && byId[id].checked, '2026-11-28', id);
  assert.strictEqual(byId['ioss-150-proposal'].lane, 'p3');
  assert.strictEqual(byId['rc-qrm-expiry'].status, 'upcoming');
  assert.ok(!/call-off stock dates,/.test(read('src/timeline.js').split('\n').slice(0, 6).join('\n')));
});

test('items held back in growth-verification-2 section 2 do not appear in the app', () => {
  const files = [...walk(path.join(root, 'src')), ...walk(path.join(root, 'public'))];
  const all = files.map((f) => fs.readFileSync(f, 'utf8')).join('\n') + builtPage();
  const banned = [
    'will start operations', 'start operating on 1 July 2030', 'Central VIES replaces', // B15 central VIES start date
    '65 for', 'Senate adopted', 'President’s signature and publication remain', "President's signature and publication remain", // D2 Poland Senate vote
    'COM(2026) 515', '2026/0292', // B10 proposal number
    'T-394/25', 'Nomad Stays', // B21
    '1.3.17', 'code lists 18', // B16 artefacts
    'ST 15586/26', '138(1a)', 'Art. 238', 'Article 238', // B26, B13, B7
    'third BMF letter', 'third letter', '29 October 2026', // B32
    'per declaration line', 'per tariff category', '6% of', // B27
    'Votação', 'Aprovado', // B37
  ];
  for (const b of banned) assert.ok(!all.includes(b), b);
  // Art. 226 point numbers other than 4, 7a and 11a were not seen point by point.
  // 226(11) was then seen verbatim in place-of-supply verification PS-2 (8 December 2026, type O).
  assert.ok(!/226\((?!4\)|7a\)|11a\)|11\))/.test(all.replace(/CELEX:[^"' ]+/g, '')));
});
