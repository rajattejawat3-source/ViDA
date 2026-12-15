const test = require('node:test');
const assert = require('node:assert');
const { assess } = require('../src/engine');
const { kindOf, treat, RULES, KINDS } = require('../src/supply');
const { treatmentHtml } = require('../public/render.js');

const xb = { state: 'NL', placeOfSupply: 'DE' };
const lines = (o) => assess(o).invoice.lines.map((l) => [l.desc, l.kind, l.category, l.rate]);

test('owner case: consulting to a business in another member state is a reverse-charged service, never an exempt supply', () => {
  for (const sector of ['services', 'wholesale', 'retail', 'manufacturing']) {
    const r = assess({ ...xb, sector, customer: 'b2b', description: 'VAT consulting' });
    const l = r.invoice.lines[0];
    assert.deepStrictEqual([l.kind, l.category, l.rate, l.charged, l.payer], ['services', 'AE', 0, false, 'customer'], sector);
    assert.ok(!/exempt/i.test(r.invoice.exemptionText), sector);
    assert.match(l.treatment.note, /^Not an exemption/);
  }
});

test('goods and services on one invoice: each line its own category, the breakdown and the UBL split by category', () => {
  const r = assess({ ...xb, sector: 'services', customer: 'b2b', description: 'tax advice, books' });
  assert.deepStrictEqual(r.invoice.lines.map((l) => [l.kind, l.category]), [['services', 'AE'], ['goods', 'K']]);
  assert.strictEqual(r.invoice.mixedNature, true);
  assert.deepStrictEqual(r.invoice.breakdown.map((g) => g.category).sort(), ['AE', 'K']);
  assert.strictEqual(r.invoice.mentions.length, 2);
  assert.ok(r.requirements.find((q) => q.key === 'exemption').label.includes('Reverse charge'));
  assert.strictEqual((r.xml.match(/<cac:TaxSubtotal>/g) || []).length, 2);
  assert.ok(r.xml.includes('<cbc:ID>K</cbc:ID>') && r.xml.includes('<cbc:ID>AE</cbc:ID>'));
  assert.ok(r.notes.some((n) => n.startsWith('This invoice has both goods and services')));
});

test('consumers abroad: services at the supplier’s rate, goods and electronic services at the destination rate, place-bound services where performed', () => {
  assert.deepStrictEqual(lines({ ...xb, sector: 'services', customer: 'b2c', description: 'tax advice, books, software subscription, hotel stay, car hire, dinner' }), [
    ['tax advice', 'services', 'S', 21], ['books', 'goods', 'S', 7], ['software subscription', 'electronic', 'S', 19],
    ['hotel stay', 'property', 'S', 7], ['car hire', 'hire', 'S', 19], ['dinner', 'restaurant', 'S', 7],
  ].map((x) => x));
});

test('place-bound services to businesses abroad are taxed there, not reverse-charged under the general rule', () => {
  const r = assess({ ...xb, sector: 'services', customer: 'b2b', description: 'conference ticket, renovation, car hire' });
  assert.ok(r.invoice.lines.every((l) => l.category === 'S' && l.rate === 19 && l.taxState === 'DE'));
  assert.ok(r.invoice.lines.every((l) => /Not an exemption and not the general reverse charge/.test(l.treatment.note)));
});

test('domestic supplies: every kind is taxed in the supplier’s state', () => {
  const r = assess({ state: 'NL', placeOfSupply: 'NL', sector: 'services', customer: 'b2b', description: 'consulting, books, conference ticket' });
  assert.ok(r.invoice.lines.every((l) => l.treatment.ruleId === 'domestic' && l.category === 'S'));
  assert.deepStrictEqual(r.invoice.lines.map((l) => l.rate), [21, 9, 21]);
});

test('the editor can set what a line is; Auto uses category, keywords, then the sector', () => {
  const r = assess({ ...xb, sector: 'wholesale', customer: 'b2b', edit: { lines: [{ desc: 'Widget', kind: 'services' }, { desc: 'Widget' }, { desc: 'Widget', kind: 'nonsense' }] } });
  assert.deepStrictEqual(r.invoice.lines.map((l) => [l.kind, l.kindHow]), [['services', 'chosen'], ['goods', 'sector'], ['goods', 'sector']]);
  assert.strictEqual(kindOf('books', 'services', 'books', null).how, 'category');
  assert.deepStrictEqual([kindOf('VAT compliance retainer', 'retail', null, null).kind, kindOf('VAT compliance retainer', 'retail', null, null).how], ['services', 'keyword']);
  assert.strictEqual(kindOf('apples', 'services', null, null).kind, 'services'); // no category given: the sector decides
  assert.strictEqual(kindOf('application form', 'retail', null, null).kind, 'goods'); // no partial-word matches
});

test('every rule names its articles and carries its Growth record (PS-1 to PS-11)', () => {
  const ctx = (customer, crossBorder) => ({ customer, crossBorder, supplier: { code: 'NL', name: 'Netherlands' }, customerState: { code: 'DE', name: 'Germany' } });
  // The exempt kinds are chosen by the user and carry no Growth record (the app does not check the exemption): see test/exempt.test.js.
  for (const k of Object.keys(KINDS).filter((x) => !x.startsWith('exempt'))) for (const c of ['b2b', 'b2c']) for (const x of [true, false]) {
    const t = treat(k, ctx(c, x));
    assert.ok(Object.hasOwn(RULES, t.ruleId), `${k} ${c} ${x}`);
    assert.strictEqual(t.verified, RULES[t.ruleId].verified === true);
    assert.match(t.basis, /^Art\. /);
  }
  for (const [id, r] of Object.entries(RULES)) { assert.strictEqual(r.verified, true, id); assert.match(String(r.check), /^PS-([1-9]|1[01])$/, id); }
  const doc = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'docs', 'place-of-supply-verified.md'), 'utf8');
  for (const r of Object.values(RULES)) assert.ok(doc.includes(`### ${r.check} `), r.check);
  const html = treatmentHtml(assess({ ...xb, sector: 'services', customer: 'b2b', description: '<b>consulting</b>' }).invoice);
  assert.ok(html.includes('&lt;b&gt;consulting') && !html.includes('<b>consulting'));
});

test('editor check: a cross-border B2B invoice with a customer VAT number from the supplier’s own state is flagged', () => {
  const r = assess({ ...xb, sector: 'services', customer: 'b2b', edit: { buyer: { name: 'X', address: 'Y', vatId: 'NL004495445B01' } } });
  assert.ok(r.check.issues.some((i) => /from Netherlands, the supplier’s own member state/.test(i.message)));
});

test('K and AE on one invoice: allowed by EN 16931 (PS-12), with what the invoice then needs; UBL carries the exemption codes and the deliver-to country', () => {
  const r = assess({ ...xb, sector: 'services', customer: 'b2b', description: 'tax advice, books' });
  const i = r.notes.findIndex((n) => n.includes('category K') && n.includes('category AE'));
  assert.ok(i >= 0);
  assert.strictEqual(r.notesVerified[i], true);
  assert.match(r.notes[i], /allow both on one invoice/);
  assert.ok(r.xml.includes('VATEX-EU-IC') && r.xml.includes('VATEX-EU-AE'));
  assert.match(r.xml, /<cac:DeliveryLocation><cac:Address><cac:Country><cbc:IdentificationCode>DE</);
  assert.ok(!assess({ ...xb, sector: 'services', customer: 'b2b', description: 'tax advice' }).notes.some((n) => n.includes('category K')));
});

test('concise result: at-a-glance facts and folded sections', () => {
  const { glance, fold } = require('../public/render.js');
  const r = assess({ ...xb, sector: 'services', customer: 'b2b', description: 'tax advice, books' });
  const g = glance(r, '2026-12-08');
  assert.strictEqual(g.vat, 'reverse charge + exempt goods');
  assert.match(g.total, /200\.00/);
  assert.ok(g.next === null || /\d{4}$/.test(g.next.date));
  const d = assess({ state: 'NL', placeOfSupply: 'NL', sector: 'retail', customer: 'b2c', description: 'books, chair' });
  assert.strictEqual(glance(d, '2026-12-08').vat, '9% and 21%');
  assert.strictEqual(fold('T', 'h', ''), '');
  assert.ok(fold('<T>', 'h', '<p>x</p>').includes('&lt;T&gt;'));
});

test('Growth wording (PS): event admission for business, hire periods, dated 2028 change, threshold with services', () => {
  const ev = assess({ ...xb, sector: 'services', customer: 'b2b', description: 'conference ticket' }).invoice.lines[0].treatment;
  assert.match(ev.rule, /^Admission to an event for a business customer/);
  assert.match(ev.note, /virtual attendance and other event services to a business customer follow the general rule/);
  assert.match(ev.note, /From 1 July 2028 the customer must pay it/);
  const hire = assess({ ...xb, sector: 'services', customer: 'b2c', description: 'car hire' }).invoice.lines[0].treatment;
  assert.match(hire.rule, /up to 30 days; vessels 90 days/);
  const g = assess({ ...xb, sector: 'retail', customer: 'b2c', description: 'books' }).invoice.lines[0].treatment;
  assert.match(g.note, /both last year and so far this year/);
  assert.match(g.note, /From 1 January 2027 only goods dispatched from Netherlands count/);
  const k = assess({ ...xb, sector: 'retail', customer: 'b2b', description: 'books' }).invoice;
  assert.strictEqual(k.mentions[0], 'Exempt intra-Community supply of goods (Art. 138(1) Directive 2006/112/EC)');
});

test('Manual and Pro split: Manual label in the header, Pro page routed and linked, no data collection on it', () => {
  const R = require('../public/render.js');
  const html = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'public', 'index.html'), 'utf8');
  assert.ok(html.includes('<span class="edition">Manual</span>'));
  assert.strictEqual(R.routeFromHash('#pro'), 'pro');
  assert.strictEqual(R.VIEW_IDS.pro, 'view-pro');
  assert.ok(html.includes('<a href="#pro">Pro (in development)</a>'));
  const pro = html.slice(html.indexOf('id="view-pro"'), html.indexOf('id="view-legal-notice"'));
  assert.ok(pro.includes('Malta first, then the Netherlands'));
  assert.ok(!/<form|<input|mailto:/.test(pro));
});
