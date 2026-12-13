// Readiness questionnaire: for a member state and customer type, one question per checklist item ("have you done this?").
// Only items with a saved check keep their date; the others are listed as "date not yet checked". Answers stay in this browser.
const RD = (function () {
  const ANSWERS = [['done', 'Done'], ['todo', 'Not yet'], ['na', 'Does not apply to me'], ['unsure', 'Not sure']];
  const KEY = 'vida.readiness.v1';

  // Pure. items: checklist items from assess(); answers: { itemId: 'done' | 'todo' | 'na' | 'unsure' }.
  // Returns { counts, todo, unsure, done, na, next } where todo and unsure are ordered by checked deadline (soonest first, undated last).
  function summarise(items, answers) {
    const a = answers || {};
    const rows = (items || []).map((i) => ({ ...i, answer: ANSWERS.some((x) => x[0] === a[i.id]) ? a[i.id] : null }));
    const byDate = (x, y) => (x.dateVerified && x.deadline ? (y.dateVerified && y.deadline ? (x.deadline < y.deadline ? -1 : x.deadline > y.deadline ? 1 : 0) : -1) : (y.dateVerified && y.deadline ? 1 : 0));
    const pick = (k) => rows.filter((r) => r.answer === k);
    const todo = pick('todo').sort(byDate), unsure = pick('unsure').sort(byDate);
    const open = todo.concat(unsure).filter((r) => r.dateVerified && r.deadline && r.daysTo != null).sort(byDate);
    return { total: rows.length, answered: rows.filter((r) => r.answer).length, counts: { done: pick('done').length, todo: todo.length, na: pick('na').length, unsure: unsure.length }, todo, unsure, done: pick('done'), na: pick('na'), unanswered: rows.filter((r) => !r.answer), next: open[0] || null };
  }
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const save = (o) => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* storage may be unavailable */ } };
  return { ANSWERS, summarise, load, save };
})();
if (typeof module !== 'undefined') module.exports = { RD };

function initReadiness(opts) {
  const o = opts || {};
  if (typeof $ !== 'function' || !$('rd-state')) return;
  const opt = (list) => list.map((c) => `<option value="${esc(c.code)}">${esc(c.name)}</option>`).join('');
  $('rd-state').innerHTML = opt(o.countries); $('rd-state').value = 'NL';
  let items = [], saved = RD.load(), key = '';
  const scope = () => `${$('rd-state').value}:${$('rd-customer').value}`;
  const day = (d) => (d ? new Date(`${d}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : '');
  const meta = (i) => (i.dateVerified === true ? `${esc(i.who)} · ${i.deadline ? esc(day(i.deadline)) : 'no deadline'} · ${esc(i.status)}${i.daysTo != null ? ` · ${esc(i.daysTo)} ${i.daysTo === 1 ? 'day' : 'days'} to go` : ''}` : `${esc(i.who)} · date not yet checked`);
  function renderQuestions() {
    const answers = saved[key] || {};
    $('rd-questions').innerHTML = items.length ? items.map((i, n) => `<fieldset class="rd-q"><legend><span class="rd-n">${n + 1}</span> ${esc(i.text)}</legend><p class="cmeta">${meta(i)} · Source: ${esc(i.source)}</p>
      <div class="rd-ans">${RD.ANSWERS.map(([v, t]) => `<label><input type="radio" name="rd-${esc(i.id)}" value="${v}" data-id="${esc(i.id)}"${answers[i.id] === v ? ' checked' : ''}> ${t}</label>`).join('')}</div></fieldset>`).join('')
      : '<p class="muted">No checked readiness items for this country and customer type yet.</p>';
  }
  function renderResult() {
    const s = RD.summarise(items, saved[key] || {});
    const list = (arr) => `<ul>${arr.map((r) => `<li>${esc(r.text)} <span class="cmeta">${meta(r)}</span></li>`).join('')}</ul>`;
    $('rd-result').innerHTML = !items.length ? '' : `<section class="card rd-sum"><h3>Your position</h3>
      <p>${s.answered} of ${s.total} answered: ${s.counts.done} done, ${s.counts.todo} to do, ${s.counts.unsure} not sure, ${s.counts.na} not applicable.</p>
      ${s.next ? `<p class="rd-next"><strong>Next deadline:</strong> ${esc(s.next.text)} (${esc(day(s.next.deadline))}, ${s.next.daysTo} ${s.next.daysTo === 1 ? 'day' : 'days'} to go).</p>` : s.counts.todo + s.counts.unsure ? '<p>No checked deadline is ahead of you among the open items.</p>' : ''}
      ${s.todo.length ? `<h4>To do</h4>${list(s.todo)}` : ''}${s.unsure.length ? `<h4>Check these</h4>${list(s.unsure)}` : ''}
      <p class="muted">Dates come only from items with a saved check against an official source; the rest say “date not yet checked”. The list is not complete: other steps may apply to you. Your answers stay in this browser. Pro keeps this for every client company and checks each invoice against it: <a href="#for-accountants">Manual and Pro for accountants</a>.</p></section>`;
  }
  async function load() {
    key = scope();
    $('rd-err').textContent = '';
    try {
      const r = await o.assess({ state: $('rd-state').value, sector: 'services', placeOfSupply: $('rd-state').value, customer: $('rd-customer').value, description: '' });
      items = (r && r.checklist && r.checklist.items) || [];
    } catch (e) { items = []; $('rd-err').textContent = 'Could not load the questions.'; }
    renderQuestions(); renderResult();
  }
  $('rd-state').onchange = load; $('rd-customer').onchange = load;
  $('rd-questions').onchange = (e) => {
    const t = e.target; if (!t || !t.dataset || !t.dataset.id) return;
    saved = RD.load(); saved[key] = { ...(saved[key] || {}), [t.dataset.id]: t.value }; RD.save(saved); renderResult();
  };
  $('rd-clear').onclick = () => { saved = RD.load(); delete saved[key]; RD.save(saved); renderQuestions(); renderResult(); };
  load();
}
