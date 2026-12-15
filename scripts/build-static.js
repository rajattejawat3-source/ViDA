// Builds dist/vida-guide.html: a single-file, no-login version of the guide
// that runs entirely in the browser (same rules and rendering as the server app).
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const { inlineFontCss } = require('./fonts');

const tokens = `
/* Layout: selector bar on top, verdict, then sample invoice beside its numbered requirements. */
:root {
  --bg: #f3f5f9; --card: #ffffff; --ink: #172036; --muted: #566179; --line: #dce1ea;
  --brand: #1d3c9e; --brand-ink: #ffffff; --hl: #fff1bf; --err: #b93225;
  --ok: #0c744a; --warn: #9a5600; --info: #1d3c9e; --grey: #566179;
  --shadow: 0 8px 24px rgba(23, 32, 54, .12);
  --paper: #ffffff; --paper-ink: #172036; --paper-muted: #566179; --paper-line: #dce1ea; --paper-warn: #9a5600;
  --mk: #1d3c9e; --mk-ink: #ffffff; --mk-hl: #d97706; --mk-ring: #fde68a;
  --font-body: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-head: "Space Grotesk", Inter, system-ui, sans-serif;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { DARK } }
:root[data-theme="dark"] { DARK }
`.replace(/DARK/g, `--bg: #10141c; --card: #19202c; --ink: #e6e9f0; --muted: #9ba6ba; --line: #2d3647;
  --brand: #86a0f7; --brand-ink: #0f131b; --hl: #4a3f12; --err: #ff8a7a;
  --ok: #52d3a2; --warn: #f1b45e; --info: #86a0f7; --grey: #9ba6ba; --mk-ring: #7a5a10; --shadow: none; color-scheme: dark;`);

let css = read('public/styles.css');
css = css.slice(css.indexOf('* { box-sizing'));
// The login version's @font-face rules point at fonts/ files this page does not have: drop them; the same faces are inlined below.
const fontsStart = css.indexOf('/* fonts:start */'), fontsEnd = css.indexOf('/* fonts:end */');
if (fontsStart < 0 || fontsEnd < fontsStart) throw new Error('font block markers missing in public/styles.css');
css = css.slice(0, fontsStart) + css.slice(fontsEnd + '/* fonts:end */'.length);
const map = { '#fff': 'var(--paper)', '#1a2233': 'var(--paper-ink)', '#5d6779': 'var(--paper-muted)', '#dfe3ea': 'var(--paper-line)', '#b9c0cc': 'var(--paper-line)',
  '#a45c00': 'var(--paper-warn)', '#1f3fa8': 'var(--mk)', '#d97706': 'var(--mk-hl)', '#fde68a': 'var(--mk-ring)', '#c0392b': 'var(--err)' };
css = css.replace(/#[0-9a-fA-F]{3,6}\b/g, (h) => map[h] || h)
  .replace('.mk { ', '.mk { color: var(--mk-ink) !important; ');
css += `
body { font-family: var(--font-body); }
h1, h2, h3, .brand, .inv-title { font-family: var(--font-head); text-wrap: balance; }
main, .top { padding-left: max(16px, env(safe-area-inset-left, 0px)); padding-right: max(16px, env(safe-area-inset-right, 0px)); }
.print { display: none; }
.intro { color: var(--muted); max-width: 65ch; margin: 16px 0 0; }
@media (prefers-reduced-motion: reduce) { * { scroll-behavior: auto !important; } }
`;

const mods = ['nl', 'de', 'es', 'it', 'others', 'verified', 'countries', 'products', 'checklists', 'vatnum', 'peppol', 'invoice-check', 'supply', 'invoice-edit', 'engine', 'oss', 'timeline', 'legal', 'glossary'].map((m) => `M[${JSON.stringify(m)}] = function (module, exports, require) {\n${read(`src/${m}.js`)}\n};`).join('\n');
// The published page's address, used by "Copy link". Override with PUBLIC_URL (an empty value disables it).
const DEFAULT_PUBLIC_URL = 'https://claude.ai/artifact/Jdfz2m1g7BGTuk2qkVUvfy';
const publicUrl = process.env.PUBLIC_URL !== undefined ? process.env.PUBLIC_URL : DEFAULT_PUBLIC_URL;
const base = JSON.stringify(publicUrl).replace(/</g, '\\u003c');
const js = `
window.VIDA_BASE_URL = ${base};
(function () {
var M = {}, C = {};
function require(n) { n = n.replace('./', ''); if (!C[n]) { var m = { exports: {} }; C[n] = m; M[n](m, m.exports, require); } return C[n].exports; }
${mods}
window.guide = { check: require('invoice-check').check, countries: require('countries').listCountries(), map: require('countries').b2bMap(), hub: require('countries').hubAll(), meta: require('engine').meta(), assess: require('engine').assess, compare: require('engine').compare, recentChanges: require('engine').recentChanges, assessOss: require('oss').assessOss, timeline: require('timeline'), legal: require('legal'), glossary: require('glossary') };
})();
${read('public/render.js')}
${read('public/editor.js')}
${read('public/checker.js')}
${read('public/readiness.js')}
${read('public/timeline.js')}
${read('public/legal.js')}
${read('public/search.js')}
${read('public/hub.js')}
${read('public/updates.js')}
${read('public/glossary.js')}
${read('public/roles.js')}
${read('public/termpop.js')}
(function () {
  var g = window.guide;
  var opts = function (list, label) { return list.map(function (o) { return '<option value="' + esc(o.code || o.id) + '">' + esc(label(o)) + '</option>'; }).join(''); };
  $('state').innerHTML = opts(g.countries.filter(function (c) { return c.live; }), function (c) { return c.name; });
  $('pos').innerHTML = opts(g.countries, function (c) { return c.name; });
  $('sector').innerHTML = opts(g.meta.sectors, function (s) { return s.name; });
  $('customer').innerHTML = opts(g.meta.customerTypes, function (t) { return t.name; });
  // Default: a Dutch wholesaler selling to businesses (B2B). Changing the sector keeps the chosen customer.
  $('state').value = 'NL'; $('pos').value = 'NL'; $('sector').value = 'wholesale'; $('customer').value = 'b2b';
  $('state').onchange = function () { $('pos').value = $('state').value; };
  var share, router, editor;
  var sel = function () { return { state: $('state').value, sector: $('sector').value, placeOfSupply: $('pos').value, customer: $('customer').value, description: $('product').value, vatMode: $('vatmode').value }; };
  function show(noScroll) {
    var input = sel();
    input.edit = editor ? editor.edit() : null;
    var r = g.assess(input);
    if (!r) return;
    render(r, noScroll);
    if (editor) editor.update(r);
    share.after();
  }
  editor = initEditor({ run: function () { show(true); }, vies: null, sample: function () { var r = g.assess(sel()); return r && r.invoice; } });
  $('selector').onsubmit = function (e) { e.preventDefault(); show(false); };
  share = initShare({
    allowed: { states: g.countries.map(function (c) { return c.code; }), sectors: g.meta.sectors.map(function (s) { return s.id; }), customers: g.meta.customerTypes.map(function (t) { return t.id; }) },
    run: show,
  });
  initCompare({
    countries: g.countries,
    compare: function (sel, codes) { return g.compare(sel, codes); },
    open: function (code) { $('state').value = code; $('pos').value = code; show(true); router.show('einvoicing'); }
  });
  initOss({
    countries: g.countries,
    assess: function (sel) { return g.assessOss(sel); }
  });
  initChecker({ check: g.check, openCountry: true });
  initReadiness({ countries: g.countries.filter(function (c) { return c.live; }), assess: function (sel) { return Promise.resolve(g.assess(sel)); } });
  initHome({ recentChanges: g.recentChanges });
  var go = function (r) { router.go(r); };
  initMap({ data: g.map, go: go, openCountry: function (code) { $('state').value = code; $('pos').value = code; show(true); router.show('einvoicing'); } });
  var openCountry = function (code) { $('state').value = code; $('pos').value = code; show(true); router.show('einvoicing'); };
  var tlUi = initTimeline({ data: g.timeline, libIds: g.legal.ENTRIES.map(function (e) { return e.id; }), countries: g.countries, openCountry: openCountry, go: go });
  var openStep = function (id) { if (tlUi && tlUi.open) tlUi.open(id); };
  var legalUi = initLegal({ data: g.legal, openCountry: openCountry, go: go });
  initLawCompare({ data: g.legal, go: go });
  var hubUi = initHub({ hub: g.hub, timeline: g.timeline, legal: g.legal, rowList: LG.rowList, openCountry: openCountry, go: go, openStep: openStep });
  initUpdates({ hub: g.hub, legal: g.legal, rowList: LG.rowList, go: go });
  var glossaryUi = initGlossary({ data: g.glossary });
  initRoles({ timeline: g.timeline, hub: g.hub, legal: g.legal, rowList: LG.rowList, glossary: g.glossary, go: go, openStep: openStep });
  initTermPop({ data: g.glossary, go: go });
  var terms = GL.clean(g.glossary.TERMS).map(function (t) { return { id: t.id, term: t.term, short: t.short, also: (t.also || []).join(' ') }; });
  initSearch({ go: go, openStep: openStep, getIndex: function () { return SR.buildIndex({ routes: ROUTES, countries: g.countries, hub: g.hub, timeline: g.timeline, articles: SR.articlesFrom(g.legal, LG.rowList), glossary: terms }); } });
  router = initRouter({ lastChecked: latestChecked({ timeline: g.timeline, legal: g.legal, glossary: g.glossary, hub: g.hub }), run: show, skipDefault: function () { return share.scenario(); }, legal: legalUi.goto, country: hubUi.goto, glossary: glossaryUi.goto });
  // A complete scenario hash is rendered by the share code. Nothing is rendered on load otherwise,
  // until the e-invoicing view opens.
  share.start();
  router.start();
})();
`;

const index = read('public/index.html');
const between = (a, b) => index.slice(index.indexOf(a) + a.length, index.indexOf(b));
// PRO_URL is where Pro sign-in lives; without it the links open the Pro information page.
const proHref = process.env.PRO_URL ? process.env.PRO_URL.replace(/"/g, '') : '#pro';
const navMarkup = between('<!-- nav:start -->', '<!-- nav:end -->').replace('aria-label="Main" hidden>', 'aria-label="Main">').replace(/href="pro\.html"/g, `href="${proHref}"`);
const viewsMarkup = between('<!-- views:start -->', '<!-- views:end -->').replace(/href="pro\.html"/g, `href="${proHref}"`);
const disclaimer = index.slice(index.indexOf('<p class="disclaimer">'), index.indexOf('</p>', index.indexOf('<p class="disclaimer">')) + 4);

const html = `<title>ViDA Updates</title>
<meta name="claude:viewport-fit-sides" content="cover">
<style>${inlineFontCss()}
${tokens}${css}</style>
<header class="top">${navMarkup}</header>
<main id="app">
${viewsMarkup}
  ${disclaimer}
</main>
<script>${js.replace(/<\/script/g, '<\\/script')}</script>
`;
// BUILD_OUT lets tests build elsewhere so they never overwrite the deployable page.
const out = process.env.BUILD_OUT ? path.resolve(process.env.BUILD_OUT) : path.join(root, 'dist', 'vida-guide.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log('built', path.relative(root, out) || out, (html.length / 1024).toFixed(0) + ' KB');
