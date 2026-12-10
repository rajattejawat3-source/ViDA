// COO audit 1 (R9): nothing unverified may look checked. Every class D item of docs/coo-unverified-audit-1.json must be
// shown with a "Not yet checked" marker, reworded to cleared text, or removed; the wordings the audit removed must not
// come back. The list is read from the audit file, so a new audit file (or a new D row) is picked up without code
// changes; only items whose text was changed on purpose are listed here, in REWORDED. An item may show without a marker
// only when src/verified.js holds a record for it from a later Growth check (growth-verification-4 batch 1: an opened
// page, type O, with its address and date).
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
const V = require('../src/verified');
const ISO = /^\d{4}-\d{2}-\d{2}$/;
// A later record that lets an audit D item show without a marker.
// type 'O' (opened) or 'S' (search extract), a check date and the report reference; the address where the report gives one.
const okRecord = (x) => !!x && (x.type === 'O' || x.type === 'S') && ISO.test(x.checked) && typeof x.ref === 'string' && /^(GV4|CV-[A-Z]{2})[- ]/.test(x.ref)
  && (x.url === null || /^https:\/\//.test(x.url)) && (x.type === 'S' || x.url !== null || /\(/.test(x.ref));
const hasRecord = (cc, key) => okRecord(V.record(cc, key));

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
  'FI.b2b.status': { gone: ['e-invoicing since 1 April 2020'] },
  // growth-verification-4 batch 1 wordings (row 42)
  'ES.b2g.status': { gone: ['has been mandatory since 15 January 2015 (Law 25/2013).'] },
  'ES.b2g.details[0]': { gone: ['Each administration may exempt invoices of €5,000 or less'] },
  'RO.b2b.details[1]': { gone: ['(the rule since 1 January 2026)'] },
  'checklists.es-3': { gone: ['Attach a PDF to each e-invoice for 12 months.'] },
  // growth-verification-4 batch 2: the 'item' of Art. 5(78) UCC, not the bare "per item" nor "per category"
  'timeline.customs-flat-duty': { gone: ['category of item', 'tariff subheading', 'A flat customs duty of €3 applies per item'] },
  'oss.js UPCOMING[0]': { gone: ['category of item', 'tariff subheading', 'A flat customs duty of €3 applies per item'] },
  // growth-verification-4 batch 2 wordings that replace audit D text
  'IT.timeline[5]': { gone: ['15 May 2026'] },
  'ES.changes[1]': { gone: ['B2B e-invoicing applies from 6 October 2027 for businesses with turnover above €8 million and from 6 October 2028 for all others.'] },
  'PT.changes[1]': { gone: ['delivered to parliament, would keep accepting PDF invoices'] },
  // CV-PT rows 26, 21, 22 and 25: reworded on search extracts and the opened budget pages.
  'PT.b2g.details[0]': { gone: ['unless the 2027 budget bill moves this to 1 January 2028'] },
  // CV-SK row 6: the "still in parliament" text was rejected; the replacement is not cleared and stays "Not yet checked".
  // CV-RO row 6: the small-taxpayer relaxation had no official source and was removed.
  'RO.b2b.details[2]': { gone: ['small taxpayers was relaxed until 1 July 2026'] },
  // CV-LU row 11: the €100 limit includes VAT and does not cover supplies involving another member state.
  'LU.simplified': { gone: [] },
  // CV-SI row 3: the "later than earlier drafts" clause had no official source; chapter 4 (1 April 2027) is now stated.
  'SI.b2b.details[0]': { gone: ['later than earlier drafts'] },
  'FI.b2b.details[1]': { gone: ['sent through banks'] },
  'BG.b2g.details[1]': { gone: ['would make e-invoicing to public bodies mandatory from 1 January 2028'] },
  'EE.b2b.details[0]': { gone: ['the supplier must send an EN 16931 e-invoice'] },
  'SK.b2b.details[2]': { gone: ['still in parliament'] },
  'PT.timeline[2]': { gone: ['Qualified electronic signature required on PDF invoices'] },
  // growth-verification-4 batch 7, part C: simplified limits reworded to the law
  'EE.simplified': { gone: ['A simplified invoice is allowed up to €160 excluding VAT.'] },
  'LV.simplified': { gone: [] },
  // country verification BE (CV-BE row 12): the simplified limit is EUR 100, not EUR 125
  'BE.simplified': { gone: ['allowed up to €125 excluding VAT'] },
  // country verification HR (CV-HR row 3)
  // country verification NL (CV-NL row 11): adds EN 16931 and the EU-threshold scope
  'NL.b2g.details[0]': { gone: [] },
  // CV-IT row 8: the limit does not apply to flat-rate or EU-franchise suppliers; the text is now O.
  'IT.simplified': { gone: ['is allowed up to €400 including VAT. It is also'] },
  // country verification FR (CV-FR row 9): no general simplified invoice; only two mentions may be left out
  'FR.simplified': { gone: ['A simplified invoice is allowed up to €150 excluding VAT.'] },
  'HR.b2b.details[0]': { gone: ['Businesses not registered for VAT must receive them since 2026 and issue them from 1 January 2027.'] },
};
// Wordings removed by the audit that must not reappear in what the app shows (sources lists are titles, not claims).
// Real Decreto 238/2026 may be cited again since growth-verification-4 batch 1 opened it on BOE.
const GONE = ['PDF to each e-invoice for 12 months', 'e-invoicing since 1 April 2020', '5 February 2026',
  'category of item', 'tariff subheading', 'per item category', 'the rule since 1 January 2026',
  // growth-verification-4 batch 1, section 2: parts not found on the opened pages
  'fully phased in by March 2024', 'phased in between 2023 and 2025', 'using KSeF for them is optional', 'no date has been announced',
  'transposition bill has lapsed'];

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
    return c[m[2]].headline === hl ? { kind: 'status', verified: p[m[2]].verified, html: HUB.hubHtml(p, {}), text: hl, key: `${m[2]}.status` } : null;
  }
  if (it.area === 'profile-detail') {
    for (const k of ['b2b', 'b2c', 'b2g']) {
      const i = p[k].details.indexOf(it.text);
      if (i >= 0) return { kind: 'detail', verified: p[k].detailsVerified[i], html: HUB.hubHtml(p, {}), text: it.text, key: `${k}.details[${i}]` };
    }
    return null;
  }
  if (it.area === 'profile-timeline') {
    const t = p.timeline.find((x) => `${x.date}: ${x.text}` === it.text);
    const i = p.timeline.indexOf(t);
    return t ? { kind: 'timeline', verified: t.verified, html: HUB.hubHtml(p, {}), text: t.text, key: `timeline[${i}]` } : null;
  }
  if (it.area === 'profile-change') {
    const x = p.changes.find((y) => `${y.date}: ${y.summary}` === it.text);
    return x ? { kind: 'change', verified: x.verified, html: HUB.hubHtml(p, {}), text: x.summary, key: `changes[${p.changes.indexOf(x)}]` } : null;
  }
  if (it.area === 'profile-simplified') return c.simplified === it.text ? { kind: 'simplified', verified: p.simplifiedVerified, text: it.text, key: 'simplified' } : null;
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
    const cc = it.where.slice(0, 2);
    if (f.verified === true) {
      // Cleared later: only with a GV4 record, and then without a marker.
      assert.ok(f.key && hasRecord(cc, f.key), `${it.where} shows as checked without a record`);
      if (f.kind === 'status') {
        const row = HUB.statusRows([hubData(cc)], [], '2026-11-29')[0];
        assert.strictEqual(row[`${f.key.slice(0, 3)}Verified`], true, `${it.where}: no marker in the status table`);
      }
      continue;
    }
    if (f.kind === 'detail' || f.kind === 'timeline' || f.kind === 'change') assert.ok(f.html.includes(`${esc(f.text)} ${UC}`), `${it.where}: marker on the member-state page`);
    if (f.kind === 'status') {
      const row = HUB.statusRows([hubData(it.where.slice(0, 2))], [], '2026-11-29')[0];
      assert.ok(HUB.statusTableHtml([row], null, {}).includes(UC), `${it.where}: marker in the status table`);
      assert.ok(f.html.includes(UC), `${it.where}: marker on the member-state page`);
    }
  }
});

test('R9: guide, invoice and map carry the markers for statuses, rates, codes, national fields and notes', () => {
  // Standard rates: all 27 checked against the TEDB (GV4-1 section 1.6), so no rate marker; product and airline rates keep it.
  assert.ok(V.RATE_RECORD.type === 'O' && V.RATE_RECORD.source === 'TEDB' && ISO.test(V.RATE_RECORD.checked));
  for (const code of codes) {
    const p = hubData(code);
    assert.strictEqual(p.rateVerified, true, code);
    assert.ok(HUB.hubHtml(p, {}).includes(`Standard rate <b>${esc(p.standardRate)}%</b><span`), `${code}: no rate marker`);
    const r = assess({ state: code, sector: 'retail', placeOfSupply: code, customer: 'b2c' });
    assert.strictEqual(r.invoice.rateVerified, true, code);
    // growth-verification-4 batch 5: the 27 EN 16931 codes are checked (BT-72 type S); national field codes are not
    assert.ok(r.requirements.filter((q) => q.scope !== 'national').every((q) => q.codeVerified === true && ['O', 'S'].includes(q.codeCheck)), `${code}: EN 16931 codes`);
    assert.ok(r.requirements.filter((q) => q.scope === 'national').every((q) => q.codeVerified === false), `${code}: national codes`);
    // National fields are checked only where a country verification filed a record for them (CV-NL rows 26 to 29).
    const nat = getCountry(code).national || [];
    assert.ok(r.requirements.filter((q) => q.scope === 'national').every((q) => q.verified === V.isChecked(code, `national[${nat.findIndex((f) => f.label === q.label)}]`)), `${code}: national fields`);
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
  // product cells cleared in growth-verification-4 batch 6; airline domestic rates from the profiles are not
  assert.strictEqual(assess({ state: 'NL', sector: 'retail', placeOfSupply: 'NL', customer: 'b2c', description: 'books' }).invoice.rateVerified, true, 'product cell');
  assert.strictEqual(assess({ state: 'ES', sector: 'airlines', placeOfSupply: 'ES', customer: 'b2c' }).invoice.rateVerified, false, 'airline rate');
  // the map marks every unchecked B2B status (R6)
  const map = b2bMap();
  const tiles = R.mapHtml(map).tiles;
  for (const c of map.filter((x) => !x.verified)) assert.ok(new RegExp(`mp-uc" data-code="${c.code}"[^>]*not yet checked against an official source`).test(tiles), c.code);
  // renderers: the markers exist in the code paths for rules, invoice rate, codes, checklist dates and OSS answers
  const src = read('public/render.js');
  for (const s of ["ucLine('These rules, rates and legal bases", 'inv.rateVerified === true', "ucTag('Date not yet checked')", 'o.verified === true ? \'\' : ucLine(']) assert.ok(src.includes(s), s);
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
    if (item.checked === true) {
      // Cleared later: only with its record (growth-verification-4 batch 2).
      assert.ok(okRecord(item.check), `${id} is checked without a record`);
      continue;
    }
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
    if (n && !n.unverified) { assert.ok(n.verifiedBy && /^(GV4|CV-[A-Z]{2})[- ]/.test(n.verifiedBy), `${it.where} is shown as checked without a record`); continue; }
    assert.ok(n && n.unverified, `${it.where} names its unchecked part`);
    assert.ok(/Not yet checked/.test(require('../public/timeline.js').panelHtml(n, { statuses: T.STATUSES, lanes: T.LANES })), it.where);
  }
  for (const it of D.filter((x) => x.area === 'legal-row' || x.area === 'legal-main')) {
    const [id, part] = it.where.replace('legal.', '').split('.');
    const e = L.ENTRIES.find((x) => x.id === id);
    assert.ok(e, id);
    const item = part === 'main' ? e.main : e.topics[part];
    assert.ok(item, it.where);
    if (L.NO_RECORD.includes(`${id}.${part}`)) assert.ok(!item.checked, `${it.where} is shown as not yet checked`);
    // otherwise cleared in growth-verification-4 batch 3 or 7, with its date and check type
    else assert.ok(ISO.test(item.checked) && item.checked >= '2026-11-30' && ['O', 'S'].includes(item.checkType), `${it.where} is checked without a GV4 record`);
  }
  for (const it of D.filter((x) => x.area === 'legal-further')) assert.ok(L.EU_FURTHER.includes(it.text), it.where);
  assert.ok(read('public/legal.js').includes('Further EU instruments (not yet checked)'));
  const o = assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'yes', home: 'DE', dest: 'NL' });
  // growth-verification-4 batch 4: rule texts cleared; the two unconfirmed clauses are gone; 10 portals stay unchecked (BE, HR, NL and FR cleared in country verifications)
  const OSS = require('../src/oss');
  assert.ok(o.outcomes.every((x) => x.verified === true && !/not yet checked|not source-checked/.test(x.rate)));
  const allOss = JSON.stringify(o);
  assert.ok(!allOss.includes('cannot be filed before the quarter ends') && !allOss.includes('even after leaving the scheme'));
  assert.ok((read('src/oss.js').match(/'Commission[^']*OSS Guide[^']*'/g) || []).every((x) => x.includes('(search extract)')), 'OSS Guide sources say search extract');
  const unchecked = Object.keys(OSS.PORTALS).filter((c) => !OSS.PORTAL_CHECK[c]).sort();
  // BE was seen with its official title in the country verification (CV-BE row 41, S)
  assert.deepStrictEqual(unchecked, ['DE', 'HU', 'MT', 'PT', 'SK']);
  for (const c of unchecked) assert.strictEqual(assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'yes', home: c, dest: 'NL' }).outcomes[0].portal.checkType, null, c);
  assert.ok(read('public/render.js').includes("<code>${esc(o.portal.url)}</code>${o.portal.checkType ? '' : ` ${ucTag()}`}"));
  for (const d of ['food', 'restaurant', 'books', 'hotel']) for (const st of ['NL', 'DE', 'ES', 'IT']) {
    for (const m of classify(d, st).matches) assert.strictEqual(m.checked, !/not yet source-checked/.test(m.rateLabel), `${d} ${st}`);
  }
  // the four notes batch 6 could not confirm stay marked
  const note = (d, st) => classify(d, st).matches[0];
  for (const [d, st] of [['restaurant', 'NL'], ['restaurant', 'IT'], ['bus ticket', 'NL'], ['hotel', 'NL']]) assert.strictEqual(note(d, st).noteChecked, false, `${d} ${st}`);
  assert.ok(note('flight', 'DE').note.includes('§ 26(3) UStG') && note('hotel', 'DE').noteChecked && !note('hotel', 'DE').note.includes('sauna'));
  assert.ok(note('medicine', 'ES').rate === 4 && note('book', 'ES').rate === 4 && note('restaurant', 'DE').rate === 7 && note('restaurant', 'DE').note === 'Drinks are taxed at 19%.');
});

test('R9: removed wordings do not come back, and no "Last reviewed" stamp is left', () => {
  const text = shownText();
  const gone = [...GONE, ...Object.values(REWORDED).flatMap((x) => x.gone)];
  for (const s of gone) assert.ok(!text.includes(s), `"${s}" is shown again`);
  // the customs duty carries the Art. 5(78) UCC definition of an item everywhere it is shown (GV4-2)
  const def = 'all goods in the consignment with the same tariff classification (and description and origin), not each unit';
  assert.ok(T.NODES.find((n) => n.id === 'customs-flat-duty').text.includes(def));
  assert.ok(require('../src/oss').assessOss({ supplier: 'eu', what: 'goods-eu-stock', customer: 'consumer', over10k: 'yes', home: 'DE', dest: 'NL' }).upcoming[0].text.includes(def));
  assert.ok(L.ENTRIES.find((e) => e.id === 'eu-customs-reg').main.note.includes('same tariff classification (and description and origin), not each unit (Art. 5(78)'));
  for (const f of ['public/render.js', 'public/hub.js', 'scripts/build-site.js']) assert.ok(!/Last reviewed/.test(read(f)), f);
  assert.ok(R.profileStamp('2026-11-17', '2026-11-29').startsWith('Profile drafted 17 Nov 2026 · official B2B status checked 29 Nov 2026 (search extract)'));
  assert.ok(R.profileStamp('2026-11-17', null).endsWith('official B2B status not yet checked'));
});

test('GV4-1: the parts the report could not confirm stay "Not yet checked"', () => {
  const tl = (cc, date) => hubData(cc).timeline.find((t) => t.date === date);
  // batch 2 later cleared BE Mar 2024 (reworded), FI 1 Apr 2020 (S), IT Jun 2014 (day dropped) and NL 1 Jan 2017 / 18 Apr 2019
  for (const [cc, date] of [['BE', 'Mar 2024'], ['FI', '1 Apr 2020'], ['IT', 'Jun 2014'], ['NL', '1 Jan 2017'], ['NL', '18 Apr 2019']]) {
    const t = tl(cc, date);
    assert.ok(t && t.verified === true, `${cc} ${date}`);
  }
  assert.ok(!tl('IT', '6 Jun 2014'));
  // still not confirmed (GV4-2 section 2). GR 2023 to 2025 was cleared later (CV-GR row 2, Commission page opened).
  // PT 1 Jan 2027 (the qualified-signature line) was removed in CV-PT row 6.
  // BG: the "2028 (bill)" node was reworded and is now cleared as a search extract (CV-BG row 6).
  assert.ok(!tl('BG', '2028 (bill)') && tl('BG', '2028 (proposed)'));
  assert.ok(tl('GR', '2023–2025').verified && hasRecord('GR', 'timeline[0]'));
  // PL 16 Sep 2026: cleared later in the country verification (CV-PL row 21, Ministry page opened)
  assert.ok(hubData('PL').changes.find((c) => c.date === '2026-09-16').verified && hasRecord('PL', 'changes[1]'));
  const detail = (cc, k, part) => { const m = hubData(cc)[k]; const i = m.details.findIndex((d) => d.includes(part)); return i >= 0 ? m.detailsVerified[i] : 'missing'; };
  assert.strictEqual(detail('NL', 'b2g', '18 April 2019'), true);
  // PT ATCUD and QR code: reworded and cleared (S) in CV-PT row 21.
  assert.strictEqual(detail('PT', 'b2b', 'must carry an ATCUD code, whatever the means of issue'), true);
  assert.strictEqual(detail('CY', 'b2b', 'No date has been found'), 'missing'); // CV-CY row 2: reworded, the 1 July 2030 date is gone
  assert.ok(!JSON.stringify(getCountry('LT')).includes('2028'), 'no Lithuanian 2028 target date');
  assert.ok(!JSON.stringify(getCountry('GR').b2g).includes('2025'));
  const pl = hubData('PL').b2c;
  assert.ok(pl.verified && !pl.headline.includes('optional'));
  // Spain: the derived dates are presented as "that is"
  assert.ok(hubData('ES').b2b.details[0].includes('that is from 6 October 2027 and 6 October 2028'));
  // batches 3 and 7: the Malta deadline is the 15th of the following month (Twelfth Schedule), never "31 days"
  const mt = L.ENTRIES.find((e) => e.id === 'mt').topics.deadline;
  assert.ok(mt.art.includes('by the 15th day of the month following the chargeable event') && !/31 days/.test(JSON.stringify(L.ENTRIES)) && mt.checkType === 'O');
  assert.strictEqual(L.ENTRIES.find((e) => e.id === 'ie').topics.retention.art.slice(0, 8), 's. 84(3)');
  assert.ok(L.ENTRIES.find((e) => e.id === 'lv').topics.content.art.startsWith('art. 125(1)'));
  // stamps: an opened page drops "(search extract)"; with every key date checked the stamp says so (GV4-2 onwards)
  assert.ok(HUB.stamp(hubData('CY')).endsWith('official B2B status checked 9 Dec 2026'));
  assert.ok(HUB.stamp(hubData('LT')).endsWith('official B2B status and key dates checked 9 Dec 2026 (partly from search extracts)'));
  assert.ok(HUB.stamp(hubData('FI')).endsWith('official B2B status and key dates checked 9 Dec 2026')); // CV-FI
  // DE: every key fact opened in the country verification (CV-DE, 8 December 2026)
  assert.ok(HUB.stamp(hubData('DE')).endsWith('official B2B status and key dates checked 8 Dec 2026'));
  // GR: every key date has a record since CV-GR (9 December 2026); the second phase rests on search extracts.
  assert.ok(HUB.stamp(hubData('GR')).endsWith('official B2B status and key dates checked 9 Dec 2026 (partly from search extracts)'));
  // NL: every key fact opened in the country verification (CV-NL, 8 December 2026)
  assert.ok(HUB.stamp(hubData('NL')).endsWith('official B2B status and key dates checked 8 Dec 2026'));
  // the BOE texts opened for Spain are listed as official sources
  const es = HUB.hubHtml(hubData('ES'), {});
  const off = es.slice(es.indexOf('<h3 class="hb-srch">Official</h3>'), es.indexOf('Other sources'));
  for (const id of ['BOE-A-2026-7295', 'BOE-A-2026-20587', 'BOE-A-2013-13722', 'BOE-A-2026-24701']) assert.ok(off.includes(id), id);
});

test('CV-BE: cleared items carry their record, rejected ones keep "Not yet checked" (docs/country-verify/be-verified.md)', () => {
  const p = hubData('BE');
  assert.ok(p.b2b.verified && p.b2g.verified && p.b2c.verified && p.b2b.detailsVerified.every(Boolean) && p.b2g.detailsVerified.every(Boolean));
  assert.ok(p.b2b.formatsVerified && p.b2b.channelVerified && p.b2g.formatsVerified && p.b2g.channelVerified);
  assert.ok(p.timeline.every((t) => t.verified) && p.changes.every((c) => c.verified) && p.simplifiedVerified);
  for (const k of ['b2b.status', 'b2g.details[1]', 'national[0]', 'changes[0]']) assert.ok(hasRecord('BE', k), k);
  // rejected: BE-28 (interim wording), BE-39 (BT-10 / BT-13), legal main, deadline, retention (7 or 10 years), oss
  assert.strictEqual(p.b2c.detailsVerified[0], false);
  assert.ok(p.b2c.details[0].includes('for example for vehicles') && !p.b2c.details[0].includes('building work'));
  assert.ok(HUB.hubHtml(p, {}).includes(`${esc(p.b2c.details[0])} ${UC}`));
  const nat = assess({ state: 'BE', sector: 'wholesale', placeOfSupply: 'BE', customer: 'b2b' }).requirements.filter((q) => q.scope === 'national');
  assert.deepStrictEqual(nat.map((q) => [q.bt, q.verified, q.codeVerified]), [['BT-30', true, false], ['BT-10 / BT-13', false, false]]);
  const be = L.ENTRIES.find((e) => e.id === 'be');
  for (const t of ['deadline', 'retention', 'oss']) assert.ok(!be.topics[t] || !be.topics[t].checked, t);
  assert.ok(!be.main.checked);
  for (const t of ['einvoice', 'content', 'simplified', 'reverse', 'rates', 'smallbiz', 'reporting', 'penalties']) assert.ok(['O', 'S'].includes(be.topics[t].checkType), t);
  // the Chamber bill was never opened: type S; the vendor source is gone; no committee report of 20 November
  const c = getCountry('BE');
  assert.strictEqual(c.changes[0].type, 'S');
  assert.strictEqual(c.sources.find((s) => s.url.includes('dekamer.be')).type, 'S');
  assert.ok(!JSON.stringify(c).includes('taxually') && !JSON.stringify(c).includes('committee report') && !JSON.stringify(c).includes('exempt at federal level'));
  assert.ok(c.simplified.includes('€100 excluding VAT'));
});

test('CV-HR: cleared items carry their record, the rejected Fina link is not official (docs/country-verify/hr-verified.md)', () => {
  const p = hubData('HR');
  assert.ok(p.b2b.verified && p.b2c.verified && p.b2g.verified && p.b2b.detailsVerified.every(Boolean) && p.b2c.detailsVerified.every(Boolean));
  assert.ok(p.b2b.formatsVerified && p.b2b.channelVerified && p.b2g.formatsVerified && p.b2g.channelVerified && p.timeline.every((t) => t.verified));
  assert.ok(!p.b2b.formats.join(' ').includes('CII'), 'CII not found for B2B');
  const c = getCountry('HR');
  assert.strictEqual(c.national[0].value, 'KPD 55.10.00');
  const nat = assess({ state: 'HR', sector: 'wholesale', placeOfSupply: 'HR', customer: 'b2b' }).requirements.filter((q) => q.scope === 'national');
  assert.ok(nat[0].verified && !nat[0].codeVerified);
  // HR-83: the Fina Peppol page stays not yet checked, so it is not listed as official
  const fina = c.sources.find((s) => s.url.includes('fina.hr'));
  assert.ok(fina && fina.type !== 'O');
  const html = HUB.hubHtml(p, {});
  assert.ok(html.indexOf('fina.hr') > html.indexOf('Other sources'));
  assert.ok(!JSON.stringify(c.sources).includes('fonoa') && !JSON.stringify(c.sources).includes('vatupdate'));
  // legal: deadline is art. 78(3); every topic checked (O)
  const hr = L.ENTRIES.find((e) => e.id === 'hr');
  assert.ok(hr.topics.deadline.art.startsWith('art. 78(3)') && hr.main.checkType === 'O');
  for (const t of ['content', 'deadline', 'simplified', 'retention', 'reverse', 'rates', 'oss', 'smallbiz', 'reporting', 'penalties']) assert.strictEqual(hr.topics[t].checkType, 'O', t);
  // transport cells: rate null, no 25% (CV-HR rows 41 and 42)
  for (const d of ['flight', 'bus ticket']) {
    const m = classify(d, 'HR').matches[0];
    assert.ok(m.rate === null && !/25%/.test(m.note) && m.note.includes('art. 43(2)'), d);
  }
  assert.strictEqual(require('../src/oss').PORTAL_CHECK.HR, 'O');
  assert.ok(hasRecord('HR', 'national[0]') && hasRecord('HR', 'b2g.channel') && !hasRecord('HR', 'sources[1]'));
});

test('CV-PL: cleared items carry their record; penalties stay current law from 1 January 2027 (docs/country-verify/pl-verified.md)', () => {
  const p = hubData('PL');
  for (const k of ['b2b', 'b2c', 'b2g']) assert.ok(p[k].verified && p[k].detailsVerified.every(Boolean) && p[k].formatsVerified && p[k].channelVerified, k);
  assert.ok(p.timeline.every((t) => t.verified) && p.changes.every((c) => c.verified) && p.simplifiedVerified);
  const c = getCountry('PL');
  // penalties: current law from 1 January 2027; the deferral is not yet in force; no "awaiting the President"
  const pl5 = require('../src/checklists').PL.find((i) => i.id === 'pl-5');
  assert.ok(pl5.text.includes('apply from 1 January 2027 under current law') && pl5.text.includes('it is not yet in force') && !/awaiting the President/i.test(pl5.text));
  assert.strictEqual(pl5.check.type, 'S');
  assert.ok(c.b2b.details[3].startsWith('Penalties for KSeF errors apply from 1 January 2027'));
  // changes: [0] type S (Senate PDF never opened, substance on the 16 November Ministry page); [1] cites the 16 September page (O)
  assert.strictEqual(c.changes[0].type, 'S');
  assert.strictEqual(V.record('PL', 'changes[0]').url, 'https://www.gov.pl/web/finanse/ostatni-etap-wdrozenia-ksef-zmiany-od-1-stycznia-2027-r');
  assert.deepStrictEqual([c.changes[1].type, c.changes[1].source], ['O', 'https://www.gov.pl/web/finanse/przedluzenie-odroczenia-kar-za-bledy-w-stosowaniu-ksef-do-konca-2027-r']);
  assert.ok(!JSON.stringify(c.sources).includes('kpmg') && !JSON.stringify(c.sources).includes('taxually'));
  const nat = assess({ state: 'PL', sector: 'wholesale', placeOfSupply: 'PL', customer: 'b2b' }).requirements.filter((q) => q.scope === 'national');
  assert.ok(nat.every((q) => q.verified) && nat[1].basis.includes('art. 106e ust. 1 pkt 18a'));
  const pl = L.ENTRIES.find((e) => e.id === 'pl');
  assert.ok(pl.main.cite.startsWith('Dz.U. 2026 poz. 1263') && pl.topics.oss.art.includes('138a–138h') && pl.topics.penalties.art.includes('not yet in force'));
  assert.strictEqual(Object.keys(pl.topics).length, 11);
  assert.ok(classify('flight', 'PL').matches[0].rate === null && classify('food', 'PL').matches[0].note.includes('Annex 10'));
  assert.ok(require('../src/checklists').PL.filter((i) => i.id !== 'pl-5').every((i) => i.check && i.check.type === 'O'));
});

test('CV-MT: cleared items carry their record; unopened and rejected sources are not type O (docs/country-verify/mt-verified.md)', () => {
  const V = require('../src/verified.js');
  const mt = require('../src/others.js').MT;
  ['b2b.status', 'b2b.details[0]', 'b2b.details[1]', 'b2c.status', 'b2g.status', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'simplified', 'sources[1]']
    .forEach((k) => { const r = V.record('MT', k); assert.ok(r && r.type === 'O' && r.checked === '2026-12-08' && /^CV-MT row \d+$/.test(r.ref), k); });
  assert.strictEqual(V.record('MT', 'sources[0]'), null);
  assert.strictEqual(mt.sources[0].type, undefined);
  assert.ok(!mt.sources.some((s) => /fiskaly/i.test(s.url)), 'vendor source removed (CV-MT row 12)');
  assert.deepStrictEqual(mt.b2g.formats, ['EN 16931 (Peppol BIS Billing 3.0, UBL)']);
  assert.ok(!mt.b2g.details.join(' ').includes('Individual authorities'), 'unsourced receiveOnly sentence not shown for MT');
  const lib = require('../src/legal.js').ENTRIES.find((e) => e.code === 'MT');
  ['simplified', 'retention', 'einvoice', 'rates', 'oss', 'smallbiz', 'reporting', 'penalties'].forEach((k) => assert.strictEqual(lib.topics[k].checkType, 'O', k));
  assert.ok(lib.topics.penalties.art.includes('knowingly'), 'art. 77(g) requires knowledge');
  // MT-1360: cleared at 18% on the closed-list basis by owner decision (9 December 2026).
  assert.strictEqual(require('../src/products.js').CELLS.restaurant.MT.rate, 18);
});

test('CV-NL: cleared items carry their record; vendor pages and unopened articles stay unchecked (docs/country-verify/nl-verified.md)', () => {
  const V = require('../src/verified.js');
  const nl = getCountry('NL');
  for (const k of ['b2b.status', 'b2g.details[0]', 'national[0]', 'national[1]', 'timeline[4]', 'changes[1]', 'sources[7]', 'sources[8]']) {
    const r = V.record('NL', k);
    assert.ok(r && r.type === 'O' && r.checked === '2026-12-08' && r.ref.startsWith('CV-NL row'), k);
  }
  assert.strictEqual(V.statusType('NL'), 'O');
  // rows 53 and 54: vendor and adviser pages carry no type
  assert.ok(nl.sources.filter((s) => /taxlive|grantthornton/.test(s.url)).every((s) => !s.type));
  assert.ok(!nl.sources.some((s) => s.url.includes('business.gov.nl')));
  // focus 2: 18 April 2019, above the EU thresholds; never the Commission's 1 November 2019
  assert.ok(nl.b2g.details[0].includes('since 18 April 2019 for contracts above the EU procurement thresholds'));
  assert.ok(!JSON.stringify(nl).includes('1 November 2019'));
  // focus 3: no claim that the mandate runs over Peppol; focus 4: no XML upload claimed for the Leveranciersportaal
  assert.ok(!JSON.stringify(nl).includes('expected to run over the Peppol network'));
  assert.ok(!/Leveranciersportaal[^"]*(upload|XML)/i.test(JSON.stringify(nl)));
  const lib = L.ENTRIES.find((e) => e.id === 'nl').topics;
  for (const k of ['rates', 'oss', 'smallbiz']) assert.ok(!lib[k] || !lib[k].checked, `${k} stays not yet checked (rows 64 to 66)`);
  assert.ok(lib.retention.art.includes('art. 34a') && lib.penalties.art.includes('67ca'));
});

test('CV-FR: cleared items carry their record; vendor sources replaced; retention and reverse stay unchecked (docs/country-verify/fr-verified.md)', () => {
  const V = require('../src/verified.js');
  const fr = getCountry('FR');
  for (const k of ['b2b.status', 'b2c.details[0]', 'national[1]', 'sources[4]', 'sources[5]']) assert.strictEqual(V.record('FR', k).type, 'O', k);
  for (const k of ['simplified', 'b2g.details[0]']) assert.strictEqual(V.record('FR', k).type, 'S', `${k} (S-p)`);
  assert.ok(!fr.sources.some((s) => /vatupdate|avalara/.test(s.url)));
  assert.ok(fr.national.find((n) => n.label === 'Nature of the transaction').bt.startsWith('BT-23'));
  assert.ok(!JSON.stringify(require('../src/timeline').NODES.find((n) => n.id === 'fr-2026')).includes('economie.gouv.fr'));
  const lib = L.ENTRIES.find((e) => e.id === 'fr').topics;
  assert.ok(!lib.retention && !lib.reverse, 'rows 13 and 15 rejected');
  assert.ok(lib.oss.art.includes('F and G not yet checked') && lib.smallbiz.art.includes('293 B ter not yet checked'));
});

test('CV-ES: cleared items carry their record; non-official sources removed; corrected wordings in place (docs/country-verify/es-verified.md)', () => {
  const V = require('../src/verified.js');
  const es = getCountry('ES');
  for (const k of ['b2b.details[2]', 'national[1]', 'rules[7]', 'reqNotes.buyerVat', 'sources[6]']) assert.strictEqual(V.record('ES', k).type, 'O', k);
  for (const k of ['sources[0]', 'sources[7]', 'sources[8]', 'sources[9]']) assert.strictEqual(V.record('ES', k).type, 'S', k);
  assert.ok(!es.sources.some((s) => /cuatrecasas|b2brouter|fieldfisher|www3\./.test(s.url)));
  assert.strictEqual(es.sources.length, 10);
  assert.ok(es.b2b.details[2].includes('within four calendar days'));
  assert.ok(es.b2b.details[0].includes('businesses above €8 million must attach a PDF copy'));
  assert.ok(!JSON.stringify(es).includes('in real time') && !JSON.stringify(es).includes('art. 164 VAT Act'));
  const lib = L.ENTRIES.find((e) => e.id === 'es').topics;
  assert.ok(lib.reverse.art.includes('g) silver') && lib.oss.art.includes('section 1 common rules (art. 163 septiesdecies)'));
});

test('CV-DE: cleared items carry their record; BMF-only points are S; ZRE and unsourced phrases are gone (docs/country-verify/de-verified.md)', () => {
  const V = require('../src/verified.js');
  const de = getCountry('DE');
  for (const k of ['b2b.status', 'b2g.channel', 'national[2]', 'rules[0]', 'reqNotes.payment', 'sources[5]']) assert.strictEqual(V.record('DE', k).type, 'O', k);
  for (const k of ['b2b.details[5]', 'b2b.details[6]', 'b2b.formats', 'national[1]', 'rules[7]']) assert.strictEqual(V.record('DE', k).type, 'S', `${k} (BMF bot check)`);
  const t = JSON.stringify(de);
  for (const gone of ['ZRE', 'Several states also oblige', 'ZUGFeRD does not require it', 'almost always above', 'most webshops', 'even when it is the same as the invoice date']) assert.ok(!t.includes(gone), gone);
  assert.ok(de.b2c.details[0].includes('distance sales of goods into Germany'));
  assert.strictEqual(V.record('DE', 'sources[3]'), null);
  // DE-1298: cleared at 19% on the closed-list basis by owner decision (9 December 2026).
  assert.strictEqual(require('../src/products.js').CELLS.medicines.DE.rate, 19);
  const lib = L.ENTRIES.find((e) => e.id === 'de').topics;
  assert.strictEqual(Object.values(lib).filter((x) => x.checkType === 'O').length, 11);
});

test('CV-AT: cleared items carry their record; USP pages are S; the law-firm source and "rejected" are gone (docs/country-verify/at-verified.md)', () => {
  const V = require('../src/verified.js');
  const at = getCountry('AT');
  for (const k of ['b2b.status', 'b2c.status', 'b2g.status', 'simplified', 'b2g.details[1]', 'b2g.formats', 'national[0]', 'sources[3]', 'sources[4]']) assert.strictEqual(V.record('AT', k).type, 'O', k);
  for (const k of ['sources[0]', 'sources[1]']) assert.strictEqual(V.record('AT', k).type, 'S', `${k} (usp.gv.at refuses the proxy)`);
  assert.strictEqual(V.statusType('AT'), 'O');
  const t = JSON.stringify(at);
  for (const gone of ['eversheds', 'is rejected', 'Federal e-invoicing rules', 'Peppol BIS Billing 3.0']) assert.ok(!t.toLowerCase().includes(gone.toLowerCase()), gone);
  assert.strictEqual(at.lastReviewed, '2026-12-09');
  assert.strictEqual(at.national[0].basis, 'e-Rechnungsverordnung § 4(1) Z 2');
  const lib = L.ENTRIES.find((e) => e.id === 'at');
  assert.strictEqual(Object.values(lib.topics).filter((x) => x.checkType === 'O' && x.checked === '2026-12-09').length, 11);
  assert.strictEqual(lib.main.checkType, 'O');
});

test('CV-IT: cleared items carry their record; the holiday rule is corrected; Fisco7 and "10 years" are gone (docs/country-verify/it-verified.md)', () => {
  const V = require('../src/verified.js');
  const it = getCountry('IT');
  for (const k of ['b2b.status', 'b2c.status', 'simplified', 'rules[1]', 'rules[3]', 'national[3]', 'reqNotes.rate', 'sources[2]', 'sources[5]']) assert.strictEqual(V.record('IT', k).type, 'O', k);
  assert.strictEqual(V.record('IT', 'sources[3]').type, 'S', 'peppol.agid.gov.it refuses the proxy');
  assert.strictEqual(V.statusType('IT'), 'O');
  const t = JSON.stringify(it);
  for (const gone of ['fisco7', 'Keep invoices for 10 years', 'moves to the next working day', 'or N6 for reverse charge', '5% and 4% for basic foodstuffs']) assert.ok(!t.toLowerCase().includes(gone.toLowerCase()), gone);
  const c = require('../src/checklists.js');
  assert.ok(JSON.stringify(c).includes('The deadline is not extended when the 12th day falls on a Saturday or public holiday.'));
  const lib = L.ENTRIES.find((e) => e.id === 'it');
  assert.strictEqual(Object.values(lib.topics).filter((x) => x.checkType === 'O' && x.checked === '2026-12-09').length, 11);
  assert.ok(Object.values(lib.topics).every((x) => x.art.includes('D.Lgs. 10/2026') || x.art.includes('D.Lgs. 127/2015')));
});

test('CV-PT: cleared items carry their record; blocked hosts give S; the signature rule and vendor sources are gone (docs/country-verify/pt-verified.md)', () => {
  const V = require('../src/verified.js');
  const pt = getCountry('PT');
  for (const k of ['b2g.status', 'b2b.formats', 'b2g.channel', 'changes[0]', 'changes[1]', 'sources[2]']) assert.strictEqual(V.record('PT', k).type, 'O', k);
  for (const k of ['simplified', 'b2b.details[0]', 'b2b.details[1]', 'b2b.details[2]', 'national[0]', 'sources[0]', 'sources[3]']) assert.strictEqual(V.record('PT', k).type, 'S', `${k} (blocked host)`);
  const t = JSON.stringify(pt);
  for (const gone of ['qualified electronic signature', 'fiscal-requirements', 'groupseres', 'CIUS-PT (voluntary)', 'moves this to 1 January 2028']) assert.ok(!t.includes(gone), gone);
  assert.strictEqual(pt.lastReviewed, '2026-12-09');
  const P = require('../src/products.js');
  assert.deepStrictEqual(['food', 'air'].map((c) => Object.hasOwn(P.CELLS[c], 'PT')), [false, false]);
  assert.strictEqual(P.CELLS.restaurant.PT.rate, 13);
  const lib = L.ENTRIES.find((e) => e.id === 'pt').topics;
  assert.ok(!lib.oss, 'OSS article not yet checked');
  assert.strictEqual(Object.values(lib).filter((x) => x.checkType === 'S' && x.checked === '2026-12-09').length, 10);
});

test('CV-HU: cleared items carry their record; NAV pages are S; vendor sources are gone (docs/country-verify/hu-verified.md)', () => {
  const V = require('../src/verified.js');
  const hu = getCountry('HU');
  for (const k of ['b2b.status', 'b2b.details[0]', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[2]']) assert.strictEqual(V.record('HU', k).type, 'O', k);
  for (const k of ['national[0]', 'sources[0]', 'sources[3]']) assert.strictEqual(V.record('HU', k).type, 'S', `${k} (NAV refuses the proxy)`);
  assert.strictEqual(V.record('HU', 'sources[1]'), null, 'CV-HU row 13 not yet checked');
  const t = JSON.stringify(hu);
  for (const gone of ['vatcalc', 'banqup', 'whatever the amount', 'B2B invoices since 2018']) assert.ok(!t.toLowerCase().includes(gone.toLowerCase()), gone);
  assert.strictEqual(hu.sources.length, 4);
  assert.ok(hu.b2g.formats[0].includes('UBL 2.1 or CII'));
  assert.strictEqual(hu.lastReviewed, '2026-12-09');
  const lib = L.ENTRIES.find((e) => e.id === 'hu').topics;
  for (const k of ['simplified', 'retention', 'reverse', 'oss', 'penalties']) assert.ok(!lib[k], `${k} not yet checked`);
});

test('CV-GR: cleared items carry their record; aade.gr pages are S; vendor sources are gone (docs/country-verify/gr-verified.md)', () => {
  const V = require('../src/verified.js');
  const gr = getCountry('GR');
  for (const k of ['timeline[0]', 'timeline[1]', 'b2b.formats', 'b2g.formats', 'b2g.channel', 'national[0]', 'sources[2]']) assert.strictEqual(V.record('GR', k).type, 'O', k);
  for (const k of ['b2b.status', 'timeline[2]', 'timeline[3]', 'changes[0]', 'sources[0]', 'sources[1]', 'sources[3]', 'sources[4]', 'sources[5]']) assert.strictEqual(V.record('GR', k).type, 'S', `${k} (aade.gr returns 403)`);
  assert.strictEqual(V.statusType('GR'), 'S', 'the 2 November 2026 start rests on search extracts');
  const t = JSON.stringify(gr);
  for (const gone of ['kpmg', 'comarch', 'taxheaven', 'n.5144_2024.pdf']) assert.ok(!t.toLowerCase().includes(gone), gone);
  assert.ok(gr.sources.every((s) => s.type === undefined || s.type === 'O'), 'no S type on a profile source');
  assert.deepStrictEqual(gr.b2g.formats, ['EN 16931 (Peppol BIS Billing 3.0)']);
  assert.strictEqual(gr.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'gr');
  assert.ok(!JSON.stringify(e).includes('n.5144_2024.pdf'));
  for (const k of ['reverse', 'oss']) assert.ok(!e.topics[k], `${k} not yet checked`);
  for (const k of ['rates', 'reporting']) assert.strictEqual(e.topics[k].checkType, 'O', k);
  assert.ok(e.topics.simplified.art.startsWith('art. 10 ν. 4308/2014'));
});

test('CV-SK: cleared items carry their record; rejected text stays "Not yet checked"; vendor sources are gone (docs/country-verify/sk-verified.md)', () => {
  const V = require('../src/verified.js');
  const sk = getCountry('SK');
  for (const k of ['b2b.status', 'b2g.status', 'timeline[0]', 'timeline[1]', 'b2b.details[0]', 'b2b.details[1]', 'b2b.formats', 'b2g.channel', 'sources[2]', 'sources[3]']) assert.strictEqual(V.record('SK', k).type, 'O', k);
  for (const k of ['b2c.details[0]', 'sources[0]', 'sources[1]', 'sources[4]']) assert.strictEqual(V.record('SK', k).type, 'S', `${k} (financnasprava.sk refuses the proxy)`);
  // row 6 (grace period) and row 15 (BT-10 / BT-13) were rejected: no record, so they show "Not yet checked"
  for (const k of ['b2b.details[2]', 'national[0]']) assert.strictEqual(V.record('SK', k), null, k);
  assert.strictEqual(hubData('SK').b2b.detailsVerified[2], false);
  assert.strictEqual(sk.b2b.details.length, 3, 'row 9: the paper and PDF sentence is removed');
  const t = JSON.stringify(sk);
  for (const gone of ['vatupdate', 'kpmg', 'still in parliament', '30 June 2027', '28 June 2027', 'sole traders']) assert.ok(!t.toLowerCase().includes(gone.toLowerCase()), gone);
  assert.ok(sk.b2c.details[0].includes('Act 384/2025'));
  assert.strictEqual(V.statusType('SK'), 'O');
  assert.strictEqual(sk.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'sk');
  assert.strictEqual(e.main.checkType, 'O');
  for (const k of ['oss', 'penalties']) assert.ok(!e.topics[k], `${k} not yet checked`);
});

test('CV-CZ: cleared items carry their record; data boxes, not Peppol, for B2G; vendor source gone (docs/country-verify/cz-verified.md)', () => {
  const V = require('../src/verified.js');
  const P = require('../src/products.js');
  const cz = getCountry('CZ');
  for (const k of ['b2b.status', 'b2c.status', 'b2b.details[1]', 'b2b.formats', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[0]', 'sources[1]']) assert.strictEqual(V.record('CZ', k).type, 'O', k);
  for (const k of ['simplified', 'b2b.details[0]', 'sources[2]', 'sources[3]', 'sources[4]']) assert.strictEqual(V.record('CZ', k).type, 'S', `${k} (Czech hosts refuse the proxy)`);
  assert.ok(!/e-Sb/.test(V.record('CZ', 'simplified').ref), 'e-Sbírka is a lead only');
  assert.ok(cz.b2g.channel.includes('data boxes') && !JSON.stringify(cz.b2g).includes('Peppol'));
  const t = JSON.stringify(cz);
  for (const gone of ['fonoa', 'pageId=905219569', 'widely used']) assert.ok(!t.toLowerCase().includes(gone.toLowerCase()), gone);
  assert.strictEqual(cz.lastReviewed, '2026-12-09');
  assert.strictEqual(V.statusType('CZ'), 'O');
  assert.deepStrictEqual([P.CELLS.books.CZ.rate, P.CELLS.air.CZ.rate], [0, null]);
  const e = L.ENTRIES.find((x) => x.id === 'cz');
  assert.strictEqual(e.main.url, null);
  assert.strictEqual(Object.keys(e.topics).length, 11);
  assert.ok(!JSON.stringify(e).includes('e-sbirka.gov.cz'));
});

test('CV-IE: cleared items carry their record; Revenue pages are S; B2G is Ireland-specific (docs/country-verify/ie-verified.md)', () => {
  const V = require('../src/verified.js');
  const P = require('../src/products.js');
  const ie = getCountry('IE');
  for (const k of ['b2b.status', 'timeline[0]', 'timeline[1]', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[3]']) assert.strictEqual(V.record('IE', k).type, 'O', k);
  for (const k of ['b2b.details[0]', 'b2b.formats', 'b2b.channel', 'sources[0]', 'sources[1]', 'sources[2]', 'sources[4]']) assert.strictEqual(V.record('IE', k).type, 'S', `${k} (revenue.ie refuses the proxy)`);
  assert.ok(ie.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(ie.sources[4].title.includes('10 February 2026'));
  assert.ok(ie.b2g.channel.startsWith('Peppol eDelivery') && ie.b2g.details[0].includes('S.I. No. 258 of 2019'));
  assert.ok(!ie.b2g.details.join(' ').includes('may still require'));
  assert.strictEqual(ie.lastReviewed, '2026-12-09');
  assert.strictEqual(V.statusType('IE'), 'O');
  const n = T.NODES.find((x) => x.id === 'ie-2028');
  assert.ok(n.source.type === 'S' && n.checked === '2026-12-09' && /^CV-IE row 5/.test(n.verifiedBy));
  assert.ok(P.CELLS.books.IE.note.includes('catalogues and directories are taxed at 13.5%'));
  const e = L.ENTRIES.find((x) => x.id === 'ie');
  assert.strictEqual(Object.keys(e.topics).length, 11);
  assert.ok(e.topics.oss.art.startsWith('Part 10, Chapter 2'));
});

test('CV-RO: cleared items carry their record; deadline and CNP rules cite national sources, not the Commission page (docs/country-verify/ro-verified.md)', () => {
  const V = require('../src/verified.js');
  const ro = getCountry('RO');
  for (const k of ['b2b.status', 'b2c.status', 'b2g.status', 'b2b.formats', 'timeline[0]', 'timeline[1]', 'timeline[3]', 'sources[0]']) assert.strictEqual(V.record('RO', k).type, 'O', k);
  const EC = 'ec.europa.eu';
  for (const k of ['b2b.details[1]', 'timeline[4]', 'b2c.details[0]']) { const r = V.record('RO', k); assert.ok(r.type === 'S' && !r.url.includes(EC), `${k} must not cite the out-of-date Commission page`); }
  assert.strictEqual(ro.b2b.details.length, 2, 'row 6: the small-taxpayer line is removed');
  const t = JSON.stringify(ro);
  for (const gone of ['fiscal-requirements', 'sovos', 'vatcalc', 'relaxed until 1 July 2026', 'optional again']) assert.ok(!t.toLowerCase().includes(gone), gone);
  assert.ok(ro.b2c.details[0].startsWith('Law 88/2026 (Monitorul Oficial 459 of 29 May 2026)'));
  assert.ok(ro.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.strictEqual(V.statusType('RO'), 'O');
  assert.strictEqual(ro.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'ro');
  assert.ok(!e.topics.retention, 'retention not yet checked (5 or 10 years)');
  assert.strictEqual(e.topics.rates.checkType, 'O');
});

test('CV-LU: cleared items carry their record; large and medium businesses from July 2028; vendor sources gone (docs/country-verify/lu-verified.md)', () => {
  const V = require('../src/verified.js');
  const lu = getCountry('LU');
  for (const k of ['b2b.status', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[2]']) assert.strictEqual(V.record('LU', k).type, 'O', k);
  for (const k of ['b2b.details[0]', 'b2b.channel', 'simplified', 'timeline[1]', 'changes[0]', 'sources[0]', 'sources[1]', 'sources[3]', 'sources[4]']) assert.strictEqual(V.record('LU', k).type, 'S', k);
  for (const k of ['b2b.formats', 'national[0]']) assert.strictEqual(V.record('LU', k), null, `${k} not yet checked or rejected`);
  const t = JSON.stringify(lu);
  for (const gone of ['kpmg', 'taxnews.ey.com']) assert.ok(!t.toLowerCase().includes(gone), gone);
  assert.ok(lu.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(lu.b2g.channel.includes('MyGuichet.lu'));
  const n = T.NODES.find((x) => x.id === 'lu-2028');
  assert.ok(n.text.includes('large and medium-sized businesses issue from 1 July 2028') && n.source.type === 'O' && /^CV-LU row 5/.test(n.verifiedBy));
  assert.strictEqual(V.statusType('LU'), 'O');
  assert.deepStrictEqual(L.NO_RECORD, []);
  const e = L.ENTRIES.find((x) => x.id === 'lu');
  assert.ok(e.main.checked && !e.topics.oss);
  assert.ok(e.topics.penalties.art.includes('EUR 250 to EUR 10,000'));
});

test('CV-LV: B2G starts 1 January 2025; channels follow Cabinet Regulations 749 and 154; Edicom and Marosa gone (docs/country-verify/lv-verified.md)', () => {
  const V = require('../src/verified.js');
  const lv = getCountry('LV');
  for (const k of ['b2b.status', 'b2g.status', 'timeline[0]', 'timeline[1]', 'b2b.details[0]', 'b2b.formats', 'b2b.channel', 'b2g.formats', 'b2g.channel', 'sources[2]', 'sources[3]', 'sources[4]']) assert.strictEqual(V.record('LV', k).type, 'O', k);
  for (const k of ['sources[0]', 'sources[1]']) assert.strictEqual(V.record('LV', k).type, 'S', `${k} (vid.gov.lv refuses the proxy)`);
  assert.strictEqual(V.record('LV', 'national[0]'), null, 'row 20 not yet checked');
  assert.ok(lv.b2g.headline.includes('since 1 January 2025'));
  assert.strictEqual(lv.timeline[0].date, '1 Jan 2025');
  assert.ok(lv.b2g.channel.includes('e-address') && lv.b2b.channel.includes('e-address'));
  const t = JSON.stringify(lv);
  for (const gone of ['edicom', 'marosa']) assert.ok(!t.toLowerCase().includes(gone), gone);
  assert.ok(lv.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.strictEqual(V.statusType('LV'), 'O');
  assert.strictEqual(lv.lastReviewed, '2026-12-09');
  const n = T.NODES.find((x) => x.id === 'lv-2028');
  assert.ok(n.text.includes('Invoices to budget institutions have had to be structured e-invoices since 1 January 2025') && n.source.url.includes('361104') && n.checked === '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'lv');
  assert.strictEqual(Object.keys(e.topics).length, 11);
  assert.ok(e.topics.rates.art.includes('transitional provision 48'));
  assert.ok(!Object.hasOwn(require('../src/products.js').CELLS.restaurant, 'LV'), 'restaurant LV waits for the owner (closed-list rule not yet extended)');
});

test('CV-SI: cleared items carry their record; ZIERDED dates from the Gazette; vendor sources gone; penalties and deadline stay "Not yet checked" (docs/country-verify/si-verified.md)', () => {
  const V = require('../src/verified.js');
  const si = getCountry('SI');
  for (const k of ['b2b.status', 'b2g.status', 'timeline[1]', 'b2b.formats', 'b2b.channel', 'b2g.formats', 'b2g.channel', 'sources[0]']) assert.strictEqual(V.record('SI', k).type, 'O', k);
  for (const k of ['b2b.details[0]', 'simplified', 'sources[1]', 'sources[2]', 'sources[3]', 'sources[4]']) assert.strictEqual(V.record('SI', k).type, 'S', `${k} (Slovenian hosts refuse the proxy)`);
  const t = JSON.stringify(si);
  for (const gone of ['kpmg', 'sharedserviceslink', 'later than earlier drafts']) assert.ok(!t.toLowerCase().includes(gone), gone);
  assert.ok(si.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(si.b2b.channel.includes('not by e-mail') && si.b2b.formats.includes('e-SLOG'));
  assert.strictEqual(V.statusType('SI'), 'O');
  assert.strictEqual(si.lastReviewed, '2026-12-09');
  const n = T.NODES.find((x) => x.id === 'si-2028');
  assert.ok(n.text.includes('1 April 2027') && n.source.type === 'S' && !n.unverified && /^CV-SI row 3/.test(n.verifiedBy));
  const e = L.ENTRIES.find((x) => x.id === 'si');
  for (const k of ['deadline', 'penalties']) assert.ok(!e.topics[k], `${k} not yet checked`);
  assert.ok(!JSON.stringify(e).includes('1,000') && e.topics.rates.checkType === 'O');
  assert.strictEqual(e.topics.einvoice.checkType, 'S', 'pisrs.si was never opened');
});

test('CV-EE: cleared items carry their record; UBL or CII and Banqup gone; legal rows filled from the current KMS version (docs/country-verify/ee-verified.md)', () => {
  const V = require('../src/verified.js');
  const ee = getCountry('EE');
  for (const k of ['b2b.status', 'b2b.details[0]', 'b2b.details[1]', 'b2b.formats', 'b2b.channel', 'b2g.formats', 'b2g.channel', 'simplified', 'sources[1]', 'sources[2]']) assert.strictEqual(V.record('EE', k).type, 'O', k);
  assert.strictEqual(V.record('EE', 'sources[0]').type, 'S', 'emta.ee refuses the proxy');
  const t = JSON.stringify(ee);
  for (const gone of ['banqup', 'UBL or CII', 'Estonian e-invoice standard']) assert.ok(!t.includes(gone), gone);
  assert.deepStrictEqual(ee.b2b.formats, ['EN 16931']);
  assert.ok(ee.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(!V.record('EE', 'national[0]'), 'row 11 rejected: no record');
  assert.strictEqual(V.statusType('EE'), 'O');
  assert.strictEqual(ee.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'ee');
  assert.ok(e.main.url.endsWith('130062026129') && !JSON.stringify(e).includes('130122025021'));
  assert.ok(e.topics.retention.art.includes('§ 36') && !e.topics.retention.art.includes('§ 37'));
  for (const k of ['content', 'deadline', 'simplified', 'retention', 'einvoice', 'reverse', 'rates', 'oss', 'smallbiz', 'reporting', 'penalties']) assert.strictEqual(e.topics[k].checkType, 'O', k);
  assert.ok(!e.topics.simplified.art.includes('till receipt'));
});

test('CV-FI: cleared items carry their record; banks and VATupdate gone; legal rows from Finlex; BT-10 rule rejected (docs/country-verify/fi-verified.md)', () => {
  const V = require('../src/verified.js');
  const fi = getCountry('FI');
  for (const k of ['b2c.status', 'b2g.status', 'timeline[0]', 'b2b.details[0]', 'b2b.formats', 'b2b.channel', 'b2g.formats', 'b2g.channel', 'sources[0]', 'sources[3]']) assert.strictEqual(V.record('FI', k).type, 'O', k);
  for (const k of ['b2b.details[1]', 'b2b.details[2]', 'sources[1]', 'sources[2]']) assert.strictEqual(V.record('FI', k).type, 'S', `${k} (valtiokonttori.fi refuses the proxy)`);
  const t = JSON.stringify(fi);
  for (const gone of ['vatupdate', 'through banks', 'accepts only e-invoices', 'Banks, e-invoice']) assert.ok(!t.includes(gone), gone);
  assert.ok(fi.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(fi.b2b.details[2].includes('2 February to 13 March 2026') && fi.b2g.channel.includes('Handi'));
  assert.ok(!V.record('FI', 'national[0]'), 'row 12 rejected: no record');
  assert.strictEqual(V.statusType('FI'), 'O');
  assert.strictEqual(fi.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'fi');
  for (const k of ['deadline', 'simplified', 'retention', 'einvoice', 'reverse', 'rates', 'oss', 'smallbiz', 'reporting', 'penalties']) assert.strictEqual(e.topics[k].checkType, 'O', k);
  assert.ok(e.topics.rates.art.includes('25.5%') && e.topics.smallbiz.art.includes('20,000'));
});

test('CV-DK: cleared items carry their record; 2005 date, vendor links and BT-49 label gone; legal rows from retsinformation.dk; domestic deadline stays unchecked (docs/country-verify/dk-verified.md)', () => {
  const V = require('../src/verified.js');
  const dk = getCountry('DK');
  for (const k of ['b2b.status', 'b2b.details[0]', 'b2b.details[1]', 'b2b.formats', 'b2b.channel', 'b2g.status', 'b2g.formats', 'b2g.channel', 'simplified', 'timeline[0]', 'timeline[2]', 'sources[0]']) assert.strictEqual(V.record('DK', k).type, 'O', k);
  for (const k of ['b2b.details[2]', 'sources[1]', 'sources[2]']) assert.strictEqual(V.record('DK', k).type, 'S', `${k} (nemhandel.dk refuses the proxy)`);
  const t = JSON.stringify(dk);
  for (const gone of ['fiscal-requirements', 'truecommerce', 'BT-49', '1 Feb 2005', 'since 2005', 'mid-2029', 'OIOUBL 2.1', 'register their customers']) assert.ok(!t.includes(gone), gone);
  assert.ok(dk.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(dk.b2b.details[1].includes('From 1 March 2027') && dk.b2b.details[1].includes('MitID'));
  assert.strictEqual(V.statusType('DK'), 'O');
  assert.strictEqual(dk.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'dk');
  for (const k of ['content', 'deadline', 'simplified', 'reverse', 'rates', 'oss', 'smallbiz', 'reporting', 'penalties']) assert.strictEqual(e.topics[k].checkType, 'O', k);
  assert.ok(e.topics.deadline.art.includes('domestic supplies is not yet checked') && e.topics.smallbiz.art.includes('Lov 1693/2024'));
  assert.ok(!JSON.stringify(e).includes('350,000') || e.topics.smallbiz.art.length > 0);
});

test('CV-BG: cleared items carry their record; the bill has no start date; vatcalc and the public-body 2028 line gone; uncleared legal rows stay unchecked (docs/country-verify/bg-verified.md)', () => {
  const V = require('../src/verified.js');
  const bg = getCountry('BG');
  for (const k of ['b2b.status', 'b2b.details[1]', 'b2b.details[4]', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[1]']) assert.strictEqual(V.record('BG', k).type, 'O', k);
  for (const k of ['b2b.details[0]', 'b2b.details[3]', 'b2c.details[0]', 'timeline[1]', 'sources[0]', 'sources[2]']) assert.strictEqual(V.record('BG', k).type, 'S', `${k} (Bulgarian hosts refuse the proxy)`);
  const t = JSON.stringify(bg);
  for (const gone of ['vatcalc', '1 July 2028', '52-602-01-60', 'real-time reporting', 'every 5 minutes', 'UBL or CII', 'Peppol or the authority']) assert.ok(!t.includes(gone), gone);
  assert.ok(bg.b2b.details[0].includes('start date is not yet confirmed') && bg.b2g.formats[0].startsWith('EN 16931'));
  assert.ok(bg.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.strictEqual(V.statusType('BG'), 'O');
  assert.strictEqual(bg.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'bg');
  for (const k of ['simplified', 'retention', 'einvoice', 'reporting', 'penalties']) assert.ok(!e.topics[k], `${k} not yet checked`);
  for (const k of ['content', 'deadline', 'reverse', 'rates', 'oss', 'smallbiz']) assert.strictEqual(e.topics[k].checkType, 'S', k);
  assert.ok(!JSON.stringify(e).includes('113(4)') && !JSON.stringify(e).includes('75 000'));
});

test('CV-CY: cleared items carry their record; Fonoa, UBL or CII, PDF and the 2030 date gone; seven product cells from TEDB; most legal rows stay unchecked (docs/country-verify/cy-verified.md)', () => {
  const V = require('../src/verified.js');
  const cy = getCountry('CY');
  for (const k of ['b2g.status', 'b2b.details[0]', 'b2b.details[1]', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[0]', 'sources[2]']) assert.strictEqual(V.record('CY', k).type, 'O', k);
  assert.strictEqual(V.record('CY', 'sources[1]').type, 'S', 'mof.gov.cy refuses the proxy');
  const t = JSON.stringify(cy);
  for (const gone of ['fonoa', 'UBL or CII', 'PDF', '1 July 2030', 'No date has been found']) assert.ok(!t.includes(gone), gone);
  assert.ok(cy.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.strictEqual(cy.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'cy');
  for (const k of ['content', 'deadline', 'simplified', 'retention', 'reverse', 'oss', 'smallbiz', 'penalties']) assert.ok(!e.topics[k], `${k} not yet checked`);
  for (const k of ['einvoice', 'rates', 'reporting']) assert.strictEqual(e.topics[k].checkType, 'O', k);
  assert.ok(!JSON.stringify(e).includes('15,600') && !JSON.stringify(e).includes('art. 43'));
  const P = require('../src/products.js');
  assert.ok(['food', 'restaurant', 'books', 'medicines', 'transport', 'accommodation', 'culture'].every((c) => Object.hasOwn(P.CELLS[c], 'CY')) && !Object.hasOwn(P.CELLS.air, 'CY'));
});

test('CV-LT: cleared items carry their record; PDF, Banqup and the SABIS 1 July date gone; BT-10 rule rejected; four legal rows stay unchecked (docs/country-verify/lt-verified.md)', () => {
  const V = require('../src/verified.js');
  const lt = getCountry('LT');
  for (const k of ['b2g.formats', 'b2g.channel', 'sources[0]']) assert.strictEqual(V.record('LT', k).type, 'O', k);
  for (const k of ['b2b.details[0]', 'b2b.details[1]', 'b2g.status', 'timeline[1]', 'sources[1]', 'sources[2]']) assert.strictEqual(V.record('LT', k).type, 'S', k);
  const t = JSON.stringify(lt);
  for (const gone of ['banqup', 'PDF', 'since 1 July 2024', 'monthly']) assert.ok(!t.includes(gone), gone);
  assert.ok(lt.b2g.headline.includes('since 1 September 2024') && lt.b2b.details[0].includes('prior consent'));
  assert.ok(lt.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(!V.record('LT', 'national[0]'), 'row 13 rejected: no record');
  assert.strictEqual(lt.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'lt');
  for (const k of ['deadline', 'oss', 'penalties']) assert.ok(!e.topics[k], `${k} not yet checked`);
  assert.ok(!JSON.stringify(e).includes('5 March 2002') && e.topics.rates.checkType === 'O' && e.topics.rates.art.includes('21%'));
});

test('CV-SE: cleared items carry their record; vatcalc and PDF gone; procurement rule says "started on or after"; seven legal rows filled from riksdagen.se (docs/country-verify/se-verified.md)', () => {
  const V = require('../src/verified.js');
  const se = getCountry('SE');
  for (const k of ['b2b.status', 'timeline[1]', 'b2b.details[0]', 'b2b.details[1]', 'b2b.formats', 'b2b.channel', 'b2g.details[0]', 'b2g.formats', 'b2g.channel', 'sources[0]', 'sources[3]']) assert.strictEqual(V.record('SE', k).type, 'O', k);
  for (const k of ['sources[1]', 'sources[2]']) assert.strictEqual(V.record('SE', k).type, 'S', `${k} (skatteverket.se and regeringen.se refuse the proxy)`);
  const t = JSON.stringify(se);
  for (const gone of ['vatcalc', 'PDF', 'entered into from that date', 'Peppol (voluntary)']) assert.ok(!t.includes(gone), gone);
  assert.ok(se.b2g.details[0].includes('started on or after') && se.sources.every((s) => s.type === undefined || s.type === 'O'));
  assert.ok(!V.record('SE', 'national[0]'), 'row 14 rejected: no record');
  assert.strictEqual(V.statusType('SE'), 'O');
  assert.strictEqual(se.lastReviewed, '2026-12-09');
  const e = L.ENTRIES.find((x) => x.id === 'se');
  for (const k of ['deadline', 'einvoice', 'reverse', 'rates', 'oss', 'reporting', 'penalties']) assert.strictEqual(e.topics[k].checkType, 'O', k);
  assert.ok(e.topics.penalties.art.includes('No penalty specific to invoice content'));
});
