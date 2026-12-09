const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const T = require('../src/timeline');
const L = require('../src/legal');
const TL = require('../public/timeline.js');
const LG = require('../public/legal.js');
const { routeFromHash, legalTarget } = require('../public/render.js');
const { listCountries } = require('../src/countries');

const ids = L.ENTRIES.map((e) => e.id);
const topicKeys = L.TOPICS.map((t) => t.key);
const EMOJI = /\p{Extended_Pictographic}/u;
const bad = /\(M\)|\bmem\b|\(\?\)|\bpattern\b/;
const strings = (o, out = []) => { if (typeof o === 'string') out.push(o); else if (o && typeof o === 'object') Object.values(o).forEach((v) => strings(v, out)); return out; };

test('timeline data: edges, lanes, statuses, checked', () => {
  const nodeIds = new Set(T.NODES.map((n) => n.id));
  const laneIds = new Set(T.LANES.map((l) => l.id));
  assert.strictEqual(T.NODES.length, 33); // 27 + 6 nodes cleared in growth-verification-2
  for (const n of T.NODES) {
    assert.ok(n.checked, `${n.id} checked`);
    assert.ok(laneIds.has(n.lane), n.id);
    assert.ok(Object.hasOwn(T.STATUSES, n.status), n.id);
    for (const e of n.edges) {
      if (e.to.startsWith('lane:')) assert.ok(laneIds.has(e.to.slice(5)));
      else assert.ok(nodeIds.has(e.to), `${n.id} -> ${e.to}`);
      assert.ok(['legal', 'chronological'].includes(e.kind));
    }
    // An act outside the legal library (e.g. Directive (EU) 2025/1539) is cited without a library link.
    for (const l of n.legal) assert.ok(l.cite && (l.lib === undefined || ids.includes(l.lib)), `${n.id} lib ${l.lib}`);
  }
  assert.ok(T.NODES.some((n) => n.edges.some((e) => e.to === 'lane:ms')));
});

test('data files have no unverified markers and no emoji', () => {
  for (const s of [...strings(T), ...strings(L)]) { assert.ok(!bad.test(s), s); assert.ok(!EMOJI.test(s), s); }
  for (const f of ['public/timeline.js', 'public/legal.js']) assert.ok(!EMOJI.test(fs.readFileSync(path.join(__dirname, '..', f), 'utf8')), f);
});

test('timeline layout: no overlapping boxes, years never narrower than a node, edges resolve', () => {
  for (const vis of [undefined, { lanes: new Set(['ms']) }, { ids: new Set(T.NODES.filter((n) => n.status !== 'proposed').map((n) => n.id)) }]) {
    const lay = TL.layoutTimeline(T.NODES, T.LANES, vis);
    const b = Object.values(lay.nodes);
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) {
      const a = b[i], c = b[j];
      assert.ok(!(a.x < c.x + c.w && c.x < a.x + a.w && a.y < c.y + c.h && c.y < a.y + a.h), `${a.id} overlaps ${c.id}`);
    }
    lay.years.forEach((y) => assert.ok(y.w >= TL.W));
    b.forEach((n) => assert.ok(n.x >= 0 && n.x + n.w <= lay.width));
  }
  const lay = TL.layoutTimeline(T.NODES, T.LANES);
  assert.deepStrictEqual(lay.years.map((y) => y.year), [2025, 2026, 2027, 2028, 2029, 2030, 2031, 2032, 2033, 2034, 2035]);
  const edges = TL.computeEdges(T.NODES, T.LANES, lay);
  assert.ok(edges.some((e) => e.diamond && e.from === 'ms-option-domestic'));
  assert.ok(edges.some((e) => e.diamond && e.from === 'platform-rule-2028'));
  assert.strictEqual(edges.length, T.NODES.reduce((s, n) => s + n.edges.length, 0));
});

test('today marker position for fixed dates', () => {
  const lay = TL.layoutTimeline(T.NODES, T.LANES);
  const y = (n) => lay.years.find((q) => q.year === n);
  assert.deepStrictEqual(TL.todayPosition('2024-06-01', lay), { x: 0, edge: 'before', label: 'Today, 1 June 2024' });
  assert.strictEqual(TL.todayPosition('2040-01-01', lay).edge, 'after');
  assert.strictEqual(TL.todayPosition('2040-01-01', lay).x, lay.width);
  assert.strictEqual(TL.todayPosition('2027-01-01', lay).x, y(2027).x);
  assert.strictEqual(TL.todayPosition('2026-11-18', lay).x, y(2026).x + y(2026).cols * (TL.W + TL.GX));
  assert.strictEqual(TL.todayPosition(new Date(2025, 0, 2), lay).x, y(2025).x);
  assert.strictEqual(TL.todayPosition('2026-11-18', lay).label, 'Today, 18 November 2026');
  assert.strictEqual(TL.todayPosition('garbage', lay), null);
  assert.strictEqual(TL.todayPosition(null, lay), null);
});

test('timeline markup is escaped, and nodes without checked are not rendered', () => {
  const evil = JSON.parse(JSON.stringify(T.NODES[0]));
  evil.title = '<img src=x onerror=1>'; evil.text = '<img src=x onerror=1>'; evil.who = ['<img src=x onerror=1>']; evil.legal = [{ cite: '<img src=x onerror=1>', lib: 'eu-vida-dir' }];
  evil.source = { url: 'javascript:alert(1)', label: '<img src=x onerror=1>', type: 'O', conf: 'high' };
  const html = TL.nodeHtml(evil, T.STATUSES, T.LANES[0]) + TL.panelHtml(evil, { statuses: T.STATUSES, lanes: T.LANES, libIds: ids, countries: {}, byId: {} });
  assert.ok(!html.includes('<img'));
  assert.ok(!html.includes('javascript:'));
  const unchecked = { ...T.NODES[0], id: 'zz', title: 'SECRETNODE', checked: null };
  assert.ok(!TL.chartHtml([unchecked], T.LANES, T.STATUSES, '2026-11-18').includes('SECRETNODE'));
  const chart = TL.chartHtml(T.NODES, T.LANES, T.STATUSES, '2026-11-18');
  assert.strictEqual((chart.match(/class="tl-node /g) || []).length, 33);
  assert.ok(!EMOJI.test(chart));
});

test('panel links to the legal library only for known targets, and member state nodes name the country', () => {
  const n = T.NODES.find((x) => x.id === 'dr-start');
  assert.ok(TL.panelHtml(n, { statuses: T.STATUSES, lanes: T.LANES, libIds: ids, countries: {}, byId: {} }).includes('href="#legal-eu-vida-dir"'));
  assert.ok(!TL.panelHtml(n, { statuses: T.STATUSES, lanes: T.LANES, libIds: [], countries: {}, byId: {} }).includes('href="#legal-'));
  const de = T.NODES.find((x) => x.id === 'de-2027');
  assert.ok(TL.panelHtml(de, { statuses: T.STATUSES, lanes: T.LANES, libIds: ids, countries: { DE: 'Germany' }, byId: {} }).includes('Open Germany in the country guide'));
});

test('legal data: statuses of rows, topics and structure', () => {
  assert.strictEqual(L.ENTRIES.filter((e) => e.level === 'eu').length, 7);
  assert.strictEqual(L.ENTRIES.filter((e) => e.level === 'ms').length, 27);
  assert.strictEqual(L.MS_TOPICS.length, 11);
  for (const e of L.ENTRIES) for (const k of Object.keys(e.topics || {})) assert.ok(topicKeys.includes(k), `${e.id} ${k}`);
});

const partAT = () => { // a fixed copy of Austria with only 3 of 11 topics checked (CV-AT filled all 11 on 9 December 2026)
  const e = JSON.parse(JSON.stringify(L.ENTRIES.find((x) => x.id === 'at')));
  e.topics = { content: e.topics.content, simplified: e.topics.simplified, reverse: e.topics.reverse };
  return e;
};

test('a legal topic row without checked renders no article text', () => {
  const nl = JSON.parse(JSON.stringify(L.ENTRIES.find((e) => e.id === 'nl')));
  nl.topics.deadline = { art: 'art. 99999 SECRETART', url: 'https://example.org/secret' };
  const html = LG.cardHtml(nl, L);
  assert.ok(!html.includes('SECRETART') && !html.includes('99999') && !html.includes('example.org/secret'));
  // A fixed copy of Austria with 3 of 11 topics checked: unchecked topics are one line of names (each keeps its id for
  // deep links).
  const de = LG.cardHtml(partAT(), L);
  assert.match(de, /id="lg-at-content"/);
  assert.match(de, /<p class="lg-unchecked"><span class="lg-unlabel">Not yet checked:<\/span> [^]*id="lg-at-deadline"[^>]*>Invoice issue deadline<\/span>[^]*\(8\)<\/span><\/p>/);
  assert.ok(de.includes('3 of 11 topics checked'));
  assert.strictEqual((de.match(/<tr id=/g) || []).length, 3);
  // EU cards list only their own topics
  const eu = LG.cardHtml(L.ENTRIES.find((e) => e.id === 'eu-vida-reg'), L);
  assert.strictEqual((eu.match(/<tr id=/g) || []).length, 1);
  assert.ok(!eu.includes('Not yet checked'));
  // checked invoicing rows have a guide button, member state cards only (Austria: content and simplified; Netherlands: four since CV-NL added retention)
  assert.strictEqual((de.match(/data-open="AT"/g) || []).length, 2);
  assert.strictEqual((LG.cardHtml(L.ENTRIES.find((e) => e.id === 'nl'), L).match(/data-open="NL"/g) || []).length, 4);
  assert.ok(!LG.cardHtml(L.ENTRIES[0], L).includes('data-open'));
  // pending cards show name and code only
  const pend = LG.cardHtml({ id: 'bg', code: 'BG', name: 'Bulgaria', level: 'ms', pending: true }, L);
  assert.ok(pend.includes('Bulgaria') && pend.includes('Not yet researched') && !pend.includes('<table'));
  // no address -> "not yet checked"; address -> link in new tab
  assert.ok(LG.cardHtml(L.ENTRIES.find((e) => e.id === 'fr'), L).includes('Official address: not yet checked'));
  assert.ok(de.includes('target="_blank" rel="noopener noreferrer"'));
  assert.ok(!/[​-‍­﻿]/.test(LG.listHtml(L)));
  assert.ok(!EMOJI.test(LG.listHtml(L)));
});

test('legal rendering escapes hostile data', () => {
  const e = JSON.parse(JSON.stringify(L.ENTRIES.find((x) => x.id === 'nl')));
  e.name = '<img src=x onerror=1>'; e.main.cite = '<img src=x onerror=1>'; e.main.url = 'javascript:alert(1)'; e.topics.content.art = '<img src=x onerror=1>'; e.rules[0].title = '"><img src=x onerror=1>';
  const html = LG.cardHtml(e, L);
  assert.ok(!html.includes('<img') && !html.includes('javascript:'));
});

test('every member state has a jump chip, EU first, then ordered by code; pending chips are marked', () => {
  const chips = LG.jumpChipsHtml(L.ENTRIES);
  for (const c of listCountries()) assert.ok(chips.includes(`href="#legal-${c.code.toLowerCase()}"`), c.code);
  assert.ok(chips.indexOf('legal-eu"') < chips.indexOf('legal-at"'));
  assert.ok(chips.indexOf('legal-at"') < chips.indexOf('legal-be"'));
  // by code, not by English name: GR before HR (Croatia would sort before Greece), DE before DK, SE before SI
  for (const [a, b] of [['gr', 'hr'], ['de', 'dk'], ['se', 'si'], ['es', 'fi']]) assert.ok(chips.indexOf(`legal-${a}"`) < chips.indexOf(`legal-${b}"`), `${a} < ${b}`);
  assert.strictEqual((chips.match(/class="lg-chip pending"/g) || []).length, 0);
  const withPending = LG.jumpChipsHtml(L.ENTRIES.concat([{ id: 'xx', code: 'XX', name: 'Testland', level: 'ms', pending: true }]));
  assert.ok(withPending.includes('Testland, not yet researched'));
});

test('legal filters: text, topic and unchecked articles are never searchable', () => {
  const f = (q, t) => LG.filterLibrary(L, q, t);
  assert.ok(f('BWBR', '').cards.nl.show && !f('BWBR', '').cards.de.show);
  assert.strictEqual(f('zzz', '').shown, 0);
  assert.strictEqual(f('', '').shown, 34);
  assert.ok(!f('xyzzy', 'smallbiz').cards.bg.show);
  assert.ok(f('deadline', '').cards.de.rows.deadline && !f('deadline', '').cards.de.rows.content);
  assert.ok(f('13b', '').cards.de.show);
});

test('routeFromHash: legal family, scenario hashes, hostile input', () => {
  for (const [h, r] of [['', 'home'], ['home', 'home'], ['legal', 'legal'], ['#legal', 'legal'], ['legal-eu', 'legal'], ['legal-nl', 'legal'], ['legal-nl-deadline', 'legal'], ['legal-<script>', 'legal'], ['LEGAL-NL', 'legal'], ['de-wholesale-nl-b2b', 'einvoicing'], ['legalx', 'home'], ['x'.repeat(10000), 'home'], [null, 'home'], [undefined, 'home'], [5, 'home'], [{}, 'home']]) assert.strictEqual(routeFromHash(h), r, String(h).slice(0, 30));
});

test('legalTarget: known ids and topics pass, hostile input is rejected', () => {
  assert.deepStrictEqual(legalTarget('legal-nl', ids), { id: 'nl', topic: null });
  assert.deepStrictEqual(legalTarget('#legal-nl-deadline', ids), { id: 'nl', topic: 'deadline' });
  assert.deepStrictEqual(legalTarget('legal-eu', ids), { id: 'eu', topic: null });
  assert.deepStrictEqual(legalTarget('legal-eu-vida-dir', ids), { id: 'eu-vida-dir', topic: null });
  assert.deepStrictEqual(legalTarget('legal-eu-vida-dir-oss', ids), { id: 'eu-vida-dir', topic: 'oss' });
  for (const h of ['legal', 'legal-xx', 'legal-nl-nothing', 'legal-<script>', 'legal-nl-<b>', 'legal-' + 'a'.repeat(10000), 'legal-eu-deadline', null, undefined, 5, {}, [], () => 1, 'legal--nl', 'legal-nl-']) assert.strictEqual(legalTarget(h, ids), null, String(h).slice(0, 30));
  assert.strictEqual(legalTarget('legal-nl', null), null);
  assert.strictEqual(legalTarget('legal-nl', 'nl'), null);
});

test('the built page has the new views, filters and data', () => {
  const out = path.join(require('node:os').tmpdir(), `vida-tl-build-${process.pid}.html`);
  require('node:child_process').execFileSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'build-static.js')], { stdio: 'ignore', env: { ...process.env, BUILD_OUT: out } });
  const html = fs.readFileSync(out, 'utf8'); fs.rmSync(out, { force: true });
  for (const id of ['view-legal', 'tl-region', 'tl-panel', 'lg-chips', 'aria-pressed', 'tl-count', 'timeline: require', 'legal: require', 'ms-option-domestic', 'BWBR0002629', 'menu-legal', 'data-section="timeline"', 'class="skiplink"']) assert.ok(html.includes(id), id);
  assert.ok(html.includes('role="region"') && html.includes('tabindex="0"'));
});

test('nextMilestones: soonest first, skips proposed, in-force and past steps', () => {
  const nodes = [
    { id: 'a', title: 'A', date: '2027-01-01', status: 'upcoming' },
    { id: 'b', title: 'B', date: '2026-11-18', status: 'upcoming' },
    { id: 'c', title: 'C', date: '2026-11-17', status: 'upcoming' },
    { id: 'd', title: 'D', date: '2026-12-01', status: 'proposed' },
    { id: 'e', title: 'E', date: '2030-07-01', status: 'in-force' },
    { id: 'f', title: 'F', date: 'bad', status: 'upcoming' },
  ];
  const r = TL.nextMilestones(nodes, new Date(2026, 10, 18), 5);
  assert.deepStrictEqual(r.map((m) => [m.id, m.days]), [['b', 0], ['a', 44]]);
  const same = TL.nextMilestones([{ id: 'x', title: 'X', date: '2027-01-01', status: 'upcoming' }, { id: 'y', title: 'Y', date: '2027-01-01', status: 'upcoming' }], new Date(2026, 10, 18), 3);
  assert.deepStrictEqual(same.map((m) => [m.id, m.more]), [['x', 1]]);
  assert.deepStrictEqual(TL.nextMilestones(null, new Date(), 3), []);
});

test('home map: every member state has exactly one tile, on its own grid cell, with a known status', () => {
  const { mapHtml, MAP_POS } = require('../public/render.js');
  const { b2bMap } = require('../src/countries');
  const data = b2bMap();
  assert.strictEqual(data.length, 27);
  const cells = new Set(Object.values(MAP_POS).map((p) => p.join(',')));
  assert.strictEqual(Object.keys(MAP_POS).length, 27);
  assert.strictEqual(cells.size, 27);
  for (const c of data) assert.ok(MAP_POS[c.code] && ['mandatory', 'phased', 'planned', 'ondemand', 'voluntary'].includes(c.status), c.code);
  const m = mapHtml(data);
  assert.strictEqual((m.tiles.match(/class="mp-tile /g) || []).length, 27);
  assert.ok(!/style=/.test(m.tiles));
  assert.ok(mapHtml([{ code: 'NL', name: '<b>x</b>', status: 'planned', headline: '' }]).tiles.includes('&lt;b&gt;'));
});

test('law compare: EU and national rows side by side, only checked rows, hostile input is safe', () => {
  const r = LG.lawCompare(L, 'deadline', ['de', 'nl', 'xx', 'de', 'eu-vat-dir']);
  assert.strictEqual(r.topic, 'deadline');
  assert.ok(r.eu.length >= 1 && r.eu.every((x) => x.art && x.date));
  assert.deepStrictEqual(r.states.map((s) => s.id), ['de', 'nl']);
  assert.strictEqual(LG.lawCompare(L, 'nope', ['de']).topic, null);
  assert.strictEqual(LG.lawCompare(L, 'deadline', ['a', 'b', 'c', 'd', 'e', 'f']).states.length, 0);
  // an unchecked national row is "not yet checked" and carries no article text
  const d = JSON.parse(JSON.stringify(L));
  d.ENTRIES.find((e) => e.id === 'de').topics.deadline = { art: 'art. 99999 SECRETART', url: 'https://example.org/secret' };
  const st = LG.lawCompare(d, 'deadline', ['de']).states[0];
  assert.ok(!st.checked && st.art === '' && st.url === null);
  const html = LG.compareHtml(LG.lawCompare(d, 'deadline', ['de']));
  assert.ok(!html.includes('SECRETART') && html.includes('Not yet checked'));
  assert.ok(LG.compareHtml(LG.lawCompare(L, 'deadline', [])).includes('Pick one or more member states'));
});

test('law search: finds checked articles, skips unchecked, escapes output, limits hits', () => {
  const s = LG.searchArticles(L, 'reverse charge');
  assert.ok(s.total > 0 && s.hits.every((x) => x.art));
  assert.deepStrictEqual(LG.searchArticles(L, 'a'), { hits: [], total: 0 });
  assert.deepStrictEqual(LG.searchArticles(L, null), { hits: [], total: 0 });
  const d = JSON.parse(JSON.stringify(L));
  d.ENTRIES.find((e) => e.id === 'de').topics.reverse = { art: 'ZZSECRETZZ' };
  assert.strictEqual(LG.searchArticles(d, 'ZZSECRETZZ').total, 0);
  d.ENTRIES.find((e) => e.id === 'de').topics.reverse = { art: '<img src=x onerror=alert(1)>', checked: '2026-11-18' };
  const html = LG.hitsHtml(LG.searchArticles(d, 'onerror'), 'onerror');
  assert.ok(html.includes('&lt;img') && !html.includes('<img'));
  assert.ok(LG.searchArticles(L, 'art', 3).hits.length <= 3);
  assert.ok(LG.hitsHtml({ hits: [], total: 0 }, 'zzz').includes('not searchable'));
});

test('law-compare route is known and sits under the legal menu', () => {
  assert.strictEqual(routeFromHash('law-compare'), 'law-compare');
  assert.strictEqual(routeFromHash('#LAW-COMPARE'), 'law-compare');
  const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');
  assert.ok(html.includes('data-route="law-compare"') && html.includes('id="view-lawcompare"'));
});
