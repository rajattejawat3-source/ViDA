const test = require('node:test');
const assert = require('node:assert');
const { RD } = require('../public/readiness.js');
const { assess } = require('../src/engine');

const items = () => assess({ state: 'DE', sector: 'services', placeOfSupply: 'DE', customer: 'b2b', description: '', today: '2026-12-13' }).checklist.items;

test('readiness: the questions are the checked checklist items; open items are ordered by checked deadline', () => {
  const it = items();
  assert.ok(it.length >= 3);
  const ans = {}; it.forEach((i) => { ans[i.id] = 'todo'; });
  const s = RD.summarise(it, ans);
  assert.equal(s.answered, it.length); assert.equal(s.counts.todo, it.length);
  const dated = s.todo.filter((r) => r.dateVerified && r.deadline);
  assert.deepEqual(dated.map((r) => r.deadline), dated.map((r) => r.deadline).slice().sort());
  assert.ok(s.next === null || s.next.daysTo > 0, 'next deadline is ahead of today');
});
test('readiness: answers are counted, unknown values are ignored, "done" and "na" never become open items', () => {
  const it = items();
  const s = RD.summarise(it, { [it[0].id]: 'done', [it[1].id]: 'na', [it[2].id]: 'unsure', bogus: 'done', [it[3] ? it[3].id : 'x']: 'nonsense' });
  assert.equal(s.counts.done, 1); assert.equal(s.counts.na, 1); assert.equal(s.counts.unsure, 1); assert.equal(s.counts.todo, 0);
  assert.equal(s.unanswered.length, it.length - 3);
  assert.ok(![...s.todo, ...s.unsure].some((r) => r.answer === 'done' || r.answer === 'na'));
});
test('readiness: an item without a saved check is never given a deadline or a next-deadline slot', () => {
  const fake = [{ id: 'a', text: 'A', who: 'x', dateVerified: false, deadline: null, daysTo: null }, { id: 'b', text: 'B', who: 'x', dateVerified: true, deadline: '2027-01-01', daysTo: 19, status: 'Upcoming' }];
  const s = RD.summarise(fake, { a: 'todo', b: 'todo' });
  assert.equal(s.next.id, 'b'); assert.equal(s.todo[0].id, 'b'); assert.equal(s.todo[1].id, 'a');
});
