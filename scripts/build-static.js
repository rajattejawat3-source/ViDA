// Builds dist/vida-guide.html: a single-file, no-login version of the guide
// that runs entirely in the browser (same rules and rendering as the server app).
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const read = (f) => fs.readFileSync(path.join(root, f), 'utf8');

const tokens = `
/* Layout: selector bar on top, verdict, then sample invoice beside its numbered requirements. */
:root {
  --bg: #f3f5f9; --card: #ffffff; --ink: #172036; --muted: #566179; --line: #dce1ea;
  --brand: #1d3c9e; --brand-ink: #ffffff; --hl: #fff1bf; --err: #b93225;
  --ok: #0c744a; --warn: #9a5600; --info: #1d3c9e; --grey: #566179;
  --paper: #ffffff; --paper-ink: #172036; --paper-muted: #566179; --paper-line: #dce1ea; --paper-warn: #9a5600;
  --mk: #1d3c9e; --mk-ink: #ffffff; --mk-hl: #d97706; --mk-ring: #fde68a;
  --font-body: Inter, system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  --font-head: "Space Grotesk", Inter, system-ui, sans-serif;
}
@media (prefers-color-scheme: dark) { :root:not([data-theme="light"]) { DARK } }
:root[data-theme="dark"] { DARK }
`.replace(/DARK/g, `--bg: #10141c; --card: #19202c; --ink: #e6e9f0; --muted: #9ba6ba; --line: #2d3647;
  --brand: #86a0f7; --brand-ink: #0f131b; --hl: #4a3f12; --err: #ff8a7a;
  --ok: #52d3a2; --warn: #f1b45e; --info: #86a0f7; --grey: #9ba6ba; --mk-ring: #7a5a10; color-scheme: dark;`);

let css = read('public/styles.css');
css = css.slice(css.indexOf('* { box-sizing'));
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

const mods = ['nl', 'de', 'es', 'it', 'others', 'countries', 'products', 'checklists', 'engine', 'oss'].map((m) => `M[${JSON.stringify(m)}] = function (module, exports, require) {\n${read(`src/${m}.js`)}\n};`).join('\n');
const base = JSON.stringify(process.env.PUBLIC_URL || '').replace(/</g, '\\u003c');
const js = `
window.VIDA_BASE_URL = ${base};
(function () {
var M = {}, C = {};
function require(n) { n = n.replace('./', ''); if (!C[n]) { var m = { exports: {} }; C[n] = m; M[n](m, m.exports, require); } return C[n].exports; }
${mods}
window.guide = { countries: require('countries').listCountries(), meta: require('engine').meta(), assess: require('engine').assess, compare: require('engine').compare, assessOss: require('oss').assessOss };
})();
${read('public/render.js')}
(function () {
  var g = window.guide;
  var opts = function (list, label) { return list.map(function (o) { return '<option value="' + esc(o.code || o.id) + '">' + esc(label(o)) + '</option>'; }).join(''); };
  $('state').innerHTML = opts(g.countries.filter(function (c) { return c.live; }), function (c) { return c.name; });
  $('pos').innerHTML = opts(g.countries, function (c) { return c.name; });
  $('sector').innerHTML = opts(g.meta.sectors, function (s) { return s.name; });
  $('customer').innerHTML = opts(g.meta.customerTypes, function (t) { return t.name; });
  $('state').value = 'NL'; $('pos').value = 'NL'; $('sector').value = 'retail'; $('customer').value = 'b2c';
  $('state').onchange = function () { $('pos').value = $('state').value; };
  $('sector').onchange = function () { $('customer').value = g.meta.sectors.find(function (s) { return s.id === $('sector').value; }).defaultCustomer; };
  var share;
  function show(noScroll) {
    var r = g.assess({ state: $('state').value, sector: $('sector').value, placeOfSupply: $('pos').value, customer: $('customer').value, description: $('product').value });
    if (!r) return;
    render(r, noScroll);
    share.after();
  }
  $('selector').onsubmit = function (e) { e.preventDefault(); show(false); };
  share = initShare({
    allowed: { states: g.countries.map(function (c) { return c.code; }), sectors: g.meta.sectors.map(function (s) { return s.id; }), customers: g.meta.customerTypes.map(function (t) { return t.id; }) },
    run: show,
  });
  initCompare({
    countries: g.countries,
    compare: function (sel, codes) { return g.compare(sel, codes); },
    open: function (code) { $('state').value = code; $('pos').value = code; show(false); }
  });
  initOss({
    countries: g.countries,
    assess: function (sel) { return g.assessOss(sel); }
  });
  // No hash: show the default selection. A partial or invalid hash fills what is valid and shows nothing.
  if (!location.hash || location.hash === '#') show(true); else share.start();
})();
`;

const html = `<title>ViDA E-Invoicing Guide</title>
<meta name="claude:viewport-fit-sides" content="cover">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;700&display=swap">
<style>${tokens}${css}</style>
<header class="top"><div class="brand"><span class="logo">ViDA</span> E-Invoicing Guide</div></header>
<main id="app">
  <p class="intro">Choose the member state of the business, its sector, the place of supply and the type of customer. The guide shows whether e-invoicing is mandatory and a sample invoice with every requirement marked.</p>
  <form id="selector" class="card selector">
    <label>Member state of the business <select id="state"></select></label>
    <label>Business sector <select id="sector"></select></label>
    <label>Place of supply <select id="pos"></select></label>
    <label>Customer <select id="customer"></select></label>
    <label class="wide">Product or service description (optional) <input type="text" id="product" maxlength="200" autocomplete="off" placeholder="For example: hotel stay, restaurant meal, books"></label>
    <button type="submit" class="primary">Show requirements</button>
  </form>
  <div class="cmpbar"><button type="button" id="comparebtn" class="secondary" aria-controls="compare">Compare countries</button><button type="button" id="ossbtn" class="secondary" aria-controls="oss">OSS / IOSS guide</button></div>
  <section id="compare" class="card" hidden>
    <h3>Compare member states</h3>
    <div class="cmpsel">
      <label>Country 1 <select id="cmp1"></select></label>
      <label>Country 2 <select id="cmp2"></select></label>
      <label>Country 3 <select id="cmp3"></select></label>
      <label>Country 4 <select id="cmp4"></select></label>
      <button type="button" id="cmprun" class="primary">Compare</button>
    </div>
    <p id="cmperr" class="err" role="alert"></p>
    <p class="cmpnote">Each column shows a domestic supply in that country.</p>
    <div id="cmpwrap" class="cmpwrap"><table id="cmptable"></table></div>
    <h4 class="cmphead">Recent changes</h4>
    <ul id="cmplog" class="timeline"></ul>
  </section>
  <section id="oss" class="card" hidden>
    <h3>OSS and IOSS guide</h3>
    <p class="cmpnote">Find out which VAT scheme applies to sales to consumers in other EU countries. The guide covers the main cases only.</p>
    <div class="osssel">
      <label>Where is the supplier established? <select id="oss-supplier"><option value="eu">In an EU member state</option><option value="non-eu">Outside the EU</option></select></label>
      <label>Member state where the supplier is established <select id="oss-home"></select></label>
      <label>What is sold? <select id="oss-what"><option value="goods-eu-stock">Goods dispatched from EU stock to another member state</option><option value="import-le150">Goods imported in consignments of up to €150</option><option value="import-gt150">Goods imported above €150</option><option value="services-tbe">Telecommunications, broadcasting or electronic services</option><option value="services-other">Other services</option><option value="marketplace">Goods sold through a marketplace</option></select></label>
      <label>Who is the customer? <select id="oss-customer"><option value="consumer">Consumer</option><option value="business">Business</option></select></label>
      <label>Are the supplier's EU-wide cross-border sales to consumers above €10,000 a year? <select id="oss-over10k"><option value="">Choose</option><option value="yes">Yes</option><option value="no">No</option><option value="unsure">Not sure</option></select></label>
      <label>Member state of the customer <select id="oss-dest"></select></label>
      <button type="button" id="oss-run" class="primary">Show result</button>
    </div>
    <p id="oss-err" class="err" role="alert"></p>
    <div id="oss-result"></div>
  </section>
  <div id="sharebar" class="sharebar" hidden>
    <button type="button" id="copylink" class="primary">Copy link</button>
    <button type="button" id="copysummary" class="secondary">Copy summary</button>
    <input id="shareurl" readonly aria-label="Link to this scenario">
    <span id="sharestatus" class="sharestatus" aria-live="polite"></span>
    <textarea id="summarybox" class="summarybox" readonly hidden rows="7" aria-label="Summary to copy"></textarea>
  </div>
  <div id="result"></div>
  <p class="disclaimer">Working guidance for VAT professionals, not legal advice. Rules change often; check the primary sources before relying on a date or format.</p>
</main>
<script>${js.replace(/<\/script/g, '<\\/script')}</script>
`;
fs.mkdirSync(path.join(root, 'dist'), { recursive: true });
fs.writeFileSync(path.join(root, 'dist', 'vida-guide.html'), html);
console.log('built dist/vida-guide.html', (html.length / 1024).toFixed(0) + ' KB');
