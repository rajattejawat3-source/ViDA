// COO audit 1 (R9): nothing unverified may look checked. Every class D item of docs/coo-unverified-audit-1.json must be
// shown with a "Not yet checked" marker, reworded to cleared text, or removed; the wordings the audit removed must not
// come back. The list is read from the audit file, so a new audit file (or a new D row) is picked up without code
// changes; only items whose text was changed on purpose are listed here, in REWORDED.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const audit = require('../docs/coo-unverified-audit-1.json');
const { getCountry, listCountries, hubData, b2bMap } = require('../src/countries');
const { assess } = require('../src/engine');
const { assessOss } = require('../src/oss');
const { classify } = require('../src/products');
const T = require('../src/timeline');
const L = require('../src/legal');
const HUB = require('../public/hub.js');
const R = require('../public/render.js');

const read = (f) => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const UC = '<span class="uc">Not yet checked</span>';
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const D = [...audit.items, ...audit.extra].filter((i) => i.cls === 'D');
const codes = listCountries().map((c) => c.code);

// D items whose text was changed on purpose to cleared wording or removed (R1, R2, R8). `gone`: text that must not be
// shown any more anywhere in the profile, checklist, timeline, OSS or legal data.
const REWORDED = {
  'ES.b2b.status': { gone: ['enacted (Royal Decree 238/2026)'] },
  'ES.b2b.details[1]': { gone: ['published in the BOE on 5 October 2026 and took effect'] },
  'ES.timeline[1]': { gone: ['Royal Decree 238/2026 on mandatory B2B e-invoicing in force'] },
  'FI.b2b.status': { gone: ['since 1 April 2020'] },
  'RO.b2b.details[1]': { gone: ['(the rule since 1 January 2026)'] },
  'SE.timeline[1]': { gone: ['5 Feb 2026', '5 February 2026'] },
  'checklists.es-3': { gone: ['Attach a PDF to each e-invoice for 12 months', 'transitional provision 2'] },
  'timeline.customs-flat-duty': { gone: ['category of item', 'tariff subheading'] },
  'oss.js UPCOMING[0]': { gone: ['category of item', 'tariff subheading'] },
};
// Wordings removed by the audit that must not reappear in what the app shows (sources lists are titles, not claims).
const GONE = ['Royal Decree 238/2026', 'RD 238/2026', 'PDF to each e-invoice for 12 months', 'since 1 April 2020', '5 February 2026',
  'category of item', 'tariff subheading', 'per item category', 'the rule since 1 January 2026'];

// Everything the app shows from the data, minus source titles and code comments.
function shownText() {
  const out = [];
  const walk = (v) => {
    if (typeof v === 'string') out.push(v);
    else if (Array.isArray(v)) v.forEach(walk);
    else if (v && typeof v === 'object') Object.keys(v).forEach((k) => { if (k !== 'sources') walk(v[k]); });
  };
  codes.forEach((c) => walk(getCountry(c)));
  walk(require('../src/checklists'));
  walk(T.NODES);
  walk(L.ENTRIES.map((e) => ({ ...e, main: e.main && { ...e.main, url: '' } })));
  walk(assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'yes', home: 'DE', dest: 'NL' }));
  return out.join('\n');
}

const mode = (where) => /^([A-Z]{2})\.(b2b|b2c|b2g)\./.exec(where);
// The current profile item for an audit "where", found by its audit text (indices move when items are removed).
function findProfileItem(it) {
  const cc = it.where.slice(0, 2), c = getCountry(cc), p = hubData(cc);
  if (it.area === 'profile-status') {
    const m = mode(it.where), hl = it.text.split(' — ').slice(1).join(' — ');
    return c[m[2]].headline === hl ? { kind: 'status', verified: p[m[2]].verified, html: HUB.hubHtml(p, {}), text: hl, key: m[2] } : null;
  }
  if (it.area === 'profile-detail') {
    for (const k of ['b2b', 'b2c', 'b2g']) {
      const i = p[k].details.indexOf(it.text);
      if (i >= 0) return { kind: 'detail', verified: p[k].detailsVerified[i], html: HUB.hubHtml(p, {}), text: it.text };
    }
    return null;
  }
  if (it.area === 'profile-timeline') {
    const t = p.timeline.find((x) => `${x.date}: ${x.text}` === it.text);
    return t ? { kind: 'timeline', verified: t.verified, html: HUB.hubHtml(p, {}), text: t.text } : null;
  }
  if (it.area === 'profile-change') {
    const x = p.changes.find((y) => `${y.date}: ${y.summary}` === it.text);
    return x ? { kind: 'change', verified: x.verified, html: HUB.hubHtml(p, {}), text: x.summary } : null;
  }
  if (it.area === 'profile-simplified') return c.simplified === it.text ? { kind: 'simplified', verified: p.simplifiedVerified, text: it.text } : null;
  return { kind: it.area }; // national fields, rules, sector notes, airline: no record for any of them
}

test('R9: the audit file is readable and lists the class D rows', () => {
  assert.ok(D.length >= 200, String(D.length));
  for (const it of D) assert.ok(it.where && it.text, JSON.stringify(it).slice(0, 80));
});

test('R9: every class D profile item is marked "Not yet checked" where it is shown, or was reworded on purpose', () => {
  for (const it of D.filter((x) => /^profile-/.test(x.area))) {
    const f = findProfileItem(it);
    if (!f) {
      assert.ok(REWORDED[it.where], `${it.where}: text changed but not listed in REWORDED`);
      continue;
    }
    if (f.verified !== undefined) assert.notStrictEqual(f.verified, true, `${it.where} must not count as checked`);
    if (f.kind === 'detail' || f.kind === 'timeline' || f.kind === 'change') assert.ok(f.html.includes(`${esc(f.text)} ${UC}`), `${it.where}: marker on the member-state page`);
    if (f.kind === 'status') {
      const row = HUB.statusRows([hubData(it.where.slice(0, 2))], [], '2026-11-29')[0];
      assert.ok(HUB.statusTableHtml([row], null, {}).includes(UC), `${it.where}: marker in the status table`);
      assert.ok(f.html.includes(UC), `${it.where}: marker on the member-state page`);
    }
  }
});

test('R9: guide, invoice and map carry the markers for statuses, rates, codes, national fields and notes', () => {
  for (const code of codes) {
    const p = hubData(code);
    assert.strictEqual(p.rateVerified, false, code);
    assert.ok(HUB.hubHtml(p, {}).includes(`Standard rate <b>${esc(p.standardRate)}%</b> ${UC}`), `${code}: rate marker`);
    const r = assess({ state: code, sector: 'retail', placeOfSupply: code, customer: 'b2c' });
    assert.strictEqual(r.invoice.rateVerified, false, code);
    assert.ok(r.requirements.every((q) => q.codeVerified === false), `${code}: EN 16931 codes`);
    assert.ok(r.requirements.filter((q) => q.scope === 'national').every((q) => q.verified === false), `${code}: national fields`);
    assert.strictEqual(r.notes.length, r.notesVerified.length);
    for (const k of ['b2b', 'b2c', 'b2g']) {
      const g = assess({ state: code, sector: 'wholesale', placeOfSupply: code, customer: k });
      assert.strictEqual(g.verdict.verified, p[k].verified, `${code} ${k}`);
      assert.deepStrictEqual(g.verdict.detailsVerified, p[k].detailsVerified, `${code} ${k}`);
    }
  }
  // sector notes have no record
  const es = assess({ state: 'ES', sector: 'hospitality', placeOfSupply: 'ES', customer: 'b2c' });
  const i = es.notes.findIndex((n) => n.startsWith('The sample uses items taxed at 21%'));
  assert.ok(i >= 0 && es.notesVerified[i] === false);
  // the map marks every unchecked B2B status, Cyprus included (R6)
  const map = b2bMap();
  assert.strictEqual(map.find((c) => c.code === 'CY').verified, false);
  const tiles = R.mapHtml(map).tiles;
  for (const c of map.filter((x) => !x.verified)) assert.ok(new RegExp(`mp-uc" data-code="${c.code}"[^>]*not yet checked against an official source`).test(tiles), c.code);
  // renderers: the markers exist in the code paths for rules, invoice rate, codes, checklist dates and OSS answers
  const src = read('public/render.js');
  for (const s of ["ucLine('These rules, rates and legal bases", 'inv.rateVerified === true', "ucTag('Code not yet checked')", "ucTag('Date not yet checked')", 'o.verified === true ? \'\' : ucLine(']) assert.ok(src.includes(s), s);
});

test('R9: engine lines without a record (Art. 48 and 148, EUR 10,000, IT/PL/FR cross-border) are marked', () => {
  const line = (r, start) => { const i = r.verdict.details.findIndex((d) => d.startsWith(start)); return i >= 0 ? r.verdict.detailsVerified[i] : 'missing'; };
  assert.strictEqual(line(assess({ state: 'IT', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b' }), 'Italy already requires'), false);
  assert.strictEqual(line(assess({ state: 'PL', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b' }), 'Poland:'), false);
  assert.strictEqual(line(assess({ state: 'FR', sector: 'wholesale', placeOfSupply: 'DE', customer: 'b2b' }), 'France:'), false);
  assert.strictEqual(line(assess({ state: 'DE', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c' }), 'VAT is due in'), false);
  const air = assess({ state: 'NL', sector: 'airlines', placeOfSupply: 'NL', customer: 'b2c' });
  assert.strictEqual(air.notesVerified[air.notes.findIndex((n) => n.includes('Art. 148'))], false);
});

test('R9: checklists, timeline steps, legal library, OSS and product cells follow the audit', () => {
  for (const it of D.filter((x) => x.area === 'checklist')) {
    const id = it.where.replace('checklists.', ''), cc = id.slice(0, 2).toUpperCase();
    const all = require('../src/checklists')[cc] || [];
    const item = all.find((x) => x.id === id);
    if (!item) { assert.ok(REWORDED[it.where], `${id} removed but not listed`); continue; }
    assert.notStrictEqual(item.checked, true, id);
    assert.strictEqual(item.deadline, null, `${id} keeps no deadline`);
    for (const k of ['b2b', 'b2g', 'b2c']) {
      const r = assess({ state: cc, sector: 'services', placeOfSupply: cc, customer: k, today: '2026-11-29' });
      const shown = r.checklist && r.checklist.items.find((x) => x.id === id);
      if (shown) assert.ok(shown.dateVerified === false && shown.deadline === null && shown.status === null, id);
    }
  }
  for (const it of D.filter((x) => x.area === 'timeline')) {
    const n = T.NODES.find((x) => `timeline.${x.id}` === it.where);
    if (REWORDED[it.where]) continue;
    assert.ok(n && n.unverified, `${it.where} names its unchecked part`);
    assert.ok(/Not yet checked/.test(require('../public/timeline.js').panelHtml(n, { statuses: T.STATUSES, lanes: T.LANES })), it.where);
  }
  for (const it of D.filter((x) => x.area === 'legal-row' || x.area === 'legal-main')) {
    const [id, part] = it.where.replace('legal.', '').split('.');
    const e = L.ENTRIES.find((x) => x.id === id);
    assert.ok(e, id);
    const item = part === 'main' ? e.main : e.topics[part];
    assert.ok(item && !item.checked, `${it.where} is shown as not yet checked`);
  }
  for (const it of D.filter((x) => x.area === 'legal-further')) assert.ok(L.EU_FURTHER.includes(it.text), it.where);
  assert.ok(read('public/legal.js').includes('Further EU instruments (not yet checked)'));
  const o = assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'yes', home: 'DE', dest: 'NL' });
  assert.ok(o.outcomes.every((x) => x.verified === false && x.rate.includes('(not yet checked)')));
  assert.ok(read('public/render.js').includes('<code>${esc(o.portal.url)}</code> ${ucTag()}'));
  for (const d of ['food', 'restaurant', 'books', 'hotel']) for (const st of ['NL', 'DE', 'ES', 'IT']) {
    for (const m of classify(d, st).matches) assert.strictEqual(m.checked, false, `${d} ${st}`);
  }
});

test('R9: removed wordings do not come back, and no "Last reviewed" stamp is left', () => {
  const text = shownText();
  const gone = [...GONE, ...Object.values(REWORDED).flatMap((x) => x.gone)];
  for (const s of gone) assert.ok(!text.includes(s), `"${s}" is shown again`);
  assert.ok(text.includes('€3 applies per item'));
  for (const f of ['public/render.js', 'public/hub.js', 'scripts/build-site.js']) assert.ok(!/Last reviewed/.test(read(f)), f);
  assert.ok(R.profileStamp('2026-11-17', '2026-11-29').startsWith('Profile drafted 17 Nov 2026 · official B2B status checked 29 Nov 2026 (search extract)'));
  assert.ok(R.profileStamp('2026-11-17', null).endsWith('official B2B status not yet checked'));
});
