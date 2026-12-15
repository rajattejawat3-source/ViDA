// Pro screen: companies, drafts, posted invoices, credit notes, Peppol file. Talks to /api/pro (src/pro.js).
// Everything shown comes from the server; the page decides nothing about VAT.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KINDS = [['', 'Auto'], ['goods', 'Goods'], ['services', 'Services (general rule)'], ['exemptgoods', 'VAT-exempt goods (no VAT charged)'], ['exemptservices', 'VAT-exempt services (no VAT charged)']];
let kor = {}, countries = {}, companyId = null, draftId = null, meta = null, editing = false;

async function api(path, method, body) {
  const res = await fetch(path, { method: method || 'GET', headers: body ? { 'Content-Type': 'application/json' } : undefined, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (res.status === 401) { location.href = '/'; throw new Error('Not signed in.'); }
  if (res.status === 404 && !data.error) throw new Error('The server does not know this action. It is probably still running an older version: stop it with Ctrl + C, run npm start again, then reload this page.');
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong.'), { status: res.status, issues: data.issues, needsTest: data.needsTest });
  return data;
}
const say = (t, ok) => { $('msg').textContent = t || ''; $('msg').className = ok ? 'okmsg' : 'err'; };
const base = () => `/api/pro/companies/${companyId}`;
const money = (v, cur) => (v == null ? '' : `${Number(v).toFixed(2)} ${cur || ''}`);
const today = () => new Date().toISOString().slice(0, 10);

function tab(name) {
  ['list', 'new', 'cust', 'vida', 'sl', 'log'].forEach((t) => { $(`pane-${t}`).hidden = t !== name; $(`tab-${t}`).setAttribute('aria-pressed', String(t === name)); });
  say('');
  if (name === 'list') loadList(); if (name === 'log') loadLog(); if (name === 'cust') loadCust(); if (name === 'vida') loadVida();
}

// ---- companies ----
async function loadCompanies(select) {
  const list = await api('/api/pro/companies');
  list.forEach((c) => { countries[c.id] = c.country; kor[c.id] = !!c.kor; });
  $('co').innerHTML = list.length ? list.map((c) => `<option value="${c.id}">${esc(c.name)} (${esc(c.vatId)})</option>`).join('') : '<option value="">No company yet</option>';
  if (select) $('co').value = String(select);
  companyId = $('co').value ? Number($('co').value) : null;
  $('work').hidden = !companyId;
  $('newco').hidden = !!companyId; editing = false; $('editco').hidden = !companyId;
  if (companyId) { resetForm(); tab('list'); }
}
$('co').onchange = () => { companyId = Number($('co').value); resetForm(); tab('list'); };
function formMode(edit) {
  editing = edit;
  $('co-submit').textContent = edit ? 'Save changes' : 'Create company';
  $('co-cancel').hidden = !edit;
  $('co-note').hidden = !edit;
  if (!edit) { $('co-note').textContent = ''; ['country', 'invoicePrefix', 'creditPrefix'].forEach((n) => { $('newco').elements[n].disabled = false; }); }
}
$('newco-toggle').onclick = () => { formMode(false); $('newco').reset(); $('newco').hidden = !$('newco').hidden; };
$('editco').onclick = async () => {
  try {
    const c = await api(base());
    const f = $('newco').elements;
    ['name', 'country', 'vatId', 'address', 'iban', 'endpoint', 'legalId', 'invoicePrefix', 'creditPrefix'].forEach((n) => { f[n].value = c[n] || ''; });
    f.kor.checked = !!c.kor;
    ['country', 'invoicePrefix', 'creditPrefix'].forEach((n) => { f[n].disabled = c.locked; });
    formMode(true);
    $('co-note').textContent = c.locked ? 'The country and the number prefixes cannot be changed because invoices have been posted. Posted invoices keep the details they were issued with; drafts use the new details when you post them.' : 'Drafts and new invoices use these details. Posted invoices keep the details they were issued with.';
    $('newco').hidden = false; say('');
  } catch (err) { say(err.message); }
};
$('co-cancel').onclick = () => { formMode(false); $('newco').reset(); $('newco').hidden = true; };
$('newco').onsubmit = async (e) => {
  e.preventDefault();
  try {
    const b = Object.fromEntries(new FormData(e.target).entries()); b.kor = b.kor === 'true';
    if (editing) {
      await api(base(), 'PUT', b);
      formMode(false); e.target.reset(); await loadCompanies(companyId); $('newco').hidden = true; say('Company details saved.', true);
      return;
    }
    const r = await api('/api/pro/companies', 'POST', b);
    e.target.reset(); await loadCompanies(r.id); $('newco').hidden = true;
  } catch (err) { say(err.message); }
};

// ---- list ----
async function loadList() {
  const rows = await api(`${base()}/invoices`);
  $('empty').hidden = rows.length > 0;
  $('rows').innerHTML = rows.map((r) => {
    const label = r.number || '(draft)';
    const acts = r.status === 'draft'
      ? `<button type="button" data-a="post" data-id="${r.id}">Post</button> <button type="button" class="sec" data-a="open" data-id="${r.id}">Edit</button> <button type="button" class="sec" data-a="del" data-id="${r.id}">Delete</button>`
      : `<a href="${base()}/invoices/${r.id}/xml">Peppol file</a>${r.docType === 'invoice' && r.status === 'posted' ? ` <button type="button" class="sec" data-a="credit" data-id="${r.id}" data-n="${esc(r.number)}">Credit note</button>` : ''}`;
    return `<tr><td>${esc(label)}${r.docType === 'credit' ? ' <span class="muted">(credit note)</span>' : ''}</td><td><span class="st ${r.status}">${r.status}</span></td><td>${esc(r.issueDate || '')}</td><td>${esc(r.buyerName || '')}</td><td class="num">${money(r.gross, r.currency)}</td><td>${acts}</td></tr>`;
  }).join('');
}
$('rows').onclick = async (e) => {
  const b = e.target.closest('button[data-a]'); if (!b) return;
  const id = Number(b.dataset.id);
  try {
    if (b.dataset.a === 'open') { const d = await api(`${base()}/invoices/${id}`); fill(JSON.parse(d.input)); draftId = id; $('form-title').textContent = 'Edit draft'; tab('new'); }
    else if (b.dataset.a === 'del') { if (confirm('Delete this draft?')) { await api(`${base()}/invoices/${id}`, 'DELETE'); loadList(); } }
    else if (b.dataset.a === 'post') {
      if (!confirm('Post this invoice? It gets the next number and cannot be changed afterwards.')) return;
      try { const r = await api(`${base()}/invoices/${id}/post`, 'POST'); say(`Posted as ${r.number}.`, true); loadList(); }
      catch (err) { if (!err.issues && !err.needsTest) throw err; const d = await api(`${base()}/invoices/${id}`); fill(JSON.parse(d.input)); draftId = id; $('form-title').textContent = 'Edit draft'; tab('new'); say(err.message); showIssues(err.issues); setTested(false); }
    }
    else if (b.dataset.a === 'credit') {
      if (!confirm(`Issue a credit note for the whole of ${b.dataset.n}? It gets its own number and cannot be undone.`)) return;
      const r = await api(`${base()}/invoices/${id}/credit`, 'POST'); say(`Credit note ${r.number} issued.`, true); loadList();
    }
  } catch (err) { say(err.message); showIssues(err.issues); }
};

// ---- form ----
function lineRow(l) {
  const d = document.createElement('div'); d.className = 'lrow';
  d.innerHTML = `<input aria-label="Description" placeholder="Description" maxlength="120" value="${esc(l.desc)}"><input aria-label="Quantity" inputmode="decimal" placeholder="Qty" value="${esc(l.qty)}"><input aria-label="Unit" placeholder="Unit" maxlength="12" value="${esc(l.unit)}"><input aria-label="Unit price excluding VAT" inputmode="decimal" placeholder="Price" value="${esc(l.price)}"><select aria-label="Goods or services">${KINDS.map(([v, t]) => `<option value="${v}"${v === (l.kind || '') ? ' selected' : ''}>${t}</option>`).join('')}</select><button type="button" class="sec" aria-label="Remove line">×</button>`;
  d.querySelector('button').onclick = () => { d.remove(); };
  $('lines').appendChild(d);
}
$('addline').onclick = () => lineRow({ qty: '1', unit: 'item' });
function setTested(v) { $('post').disabled = !v; $('post').title = v ? '' : 'Run the Peppol test first'; }
function resetForm() {
  setTested(false);
  draftId = null; $('form-title').textContent = 'New invoice'; $('lines').innerHTML = ''; $('issues').innerHTML = '';
  ['bname', 'baddr', 'bvat', 'bend', 'blegal', 'buyerRef', 'exemptReason', 'supplyDate', 'dueDate'].forEach((k) => { $(`f-${k}`).value = ''; });
  $('f-issueDate').value = today(); $('f-customer').value = 'b2b'; $('f-sector').value = 'services';
  if (countries[companyId]) $('f-pos').value = countries[companyId];
  lineRow({ qty: '1', unit: 'item' });
}
function collect() {
  const lines = [...$('lines').children].map((r) => { const [d, q, u, p, k] = r.querySelectorAll('input,select'); return { desc: d.value, qty: q.value, unit: u.value, price: p.value, kind: k.value }; }).filter((l) => l.desc.trim());
  return { sector: $('f-sector').value, placeOfSupply: $('f-pos').value, customer: $('f-customer').value, edit: {
    issueDate: $('f-issueDate').value, supplyDate: $('f-supplyDate').value, dueDate: $('f-dueDate').value, buyerRef: $('f-buyerRef').value, exemptReason: $('f-exemptReason').value,
    buyer: { name: $('f-bname').value, address: $('f-baddr').value, vatId: $('f-bvat').value, endpoint: $('f-bend').value, legalId: $('f-blegal').value }, lines } };
}
function fill(i) {
  setTested(false);
  const e = i.edit || {}, b = e.buyer || {};
  $('lines').innerHTML = ''; $('issues').innerHTML = '';
  $('f-customer').value = i.customer || 'b2b'; $('f-sector').value = i.sector || 'services'; if (i.placeOfSupply) $('f-pos').value = i.placeOfSupply;
  $('f-issueDate').value = e.issueDate || ''; $('f-supplyDate').value = e.supplyDate || ''; $('f-dueDate').value = e.dueDate || ''; $('f-buyerRef').value = e.buyerRef || ''; $('f-exemptReason').value = e.exemptReason || '';
  $('f-bname').value = b.name || ''; $('f-baddr').value = b.address || ''; $('f-bvat').value = b.vatId || ''; $('f-bend').value = b.endpoint || ''; $('f-blegal').value = b.legalId || '';
  (e.lines && e.lines.length ? e.lines : [{ qty: '1', unit: 'item' }]).forEach(lineRow);
}
function showIssues(issues, okText) {
  const list = issues || [];
  $('issues').innerHTML = list.length ? list.map((i) => `<div class="issue ${i.level}"><strong>${i.level === 'error' ? 'Fix' : 'Look at'}:</strong> ${esc(i.message)}</div>`).join('') : (okText ? `<div class="issue ok">${esc(okText)}</div>` : '');
}
async function save() { const body = collect(); const r = draftId ? await api(`${base()}/invoices/${draftId}`, 'PUT', body) : await api(`${base()}/invoices`, 'POST', body); draftId = r.id; return r.id; }
$('tab-list').onclick = () => tab('list'); $('tab-sl').onclick = () => tab('sl'); $('tab-vida').onclick = () => tab('vida'); $('tab-cust').onclick = () => tab('cust'); $('tab-log').onclick = () => tab('log');
$('tab-new').onclick = () => { resetForm(); tab('new'); };
$('cancel').onclick = () => tab('list');
$('check').onclick = async () => {
  try { const r = await api(`${base()}/check`, 'POST', collect()); const errs = r.issues.filter((i) => i.level === 'error').length; showIssues(r.issues, 'No problems found. This checks the details only, not whether the customer’s Peppol address is registered.'); say(errs ? `${errs} problem(s) must be fixed before posting.` : ''); }
  catch (err) { say(err.message); }
};
$('pane-new').onsubmit = async (e) => { e.preventDefault(); try { await save(); say('Draft saved.', true); tab('list'); } catch (err) { say(err.message); } };
$('pane-new').addEventListener('input', () => setTested(false));
$('pane-new').addEventListener('change', () => setTested(false));
$('ptest').onclick = async () => {
  try {
    const id = await save();
    const r = await api(`${base()}/invoices/${id}/peppol-test`, 'POST');
    showIssues(r.issues, 'Peppol test passed. You can post this invoice now.');
    setTested(r.passed);
    say(r.passed ? 'Peppol test passed. This is our own test, not the official Peppol validation.' : 'Peppol test not passed. Fix the points below, then test again.', r.passed);
  } catch (err) { setTested(false); say(err.message); showIssues(err.issues); }
};
$('post').onclick = async () => {
  try {
    const id = await save();
    if (!confirm('Post this invoice? It gets the next number and cannot be changed afterwards.')) return;
    const r = await api(`${base()}/invoices/${id}/post`, 'POST'); resetForm(); tab('list'); say(`Posted as ${r.number}.`, true);
  } catch (err) { if (err.needsTest) setTested(false); say(err.message); showIssues(err.issues); }
};

async function loadLog() {
  const ev = await api(`${base()}/events`);
  $('log').innerHTML = ev.map((e) => `<li>${esc(new Date(e.at).toLocaleString())}: ${esc(e.action)}${e.detail ? ` <span class="muted">${esc(e.detail)}</span>` : ''}</li>`).join('') || '<li class="muted">Nothing logged yet.</li>';
}

(async function start() {
  try {
    const me = await api('/api/me'); $('useremail').textContent = me.email;
    meta = await api('/api/meta');
    const opt = (list, v, t) => list.map((o) => `<option value="${esc(o[v])}">${esc(o[t])}</option>`).join('');
    $('co-country').innerHTML = opt(meta.countries.filter((c) => c.live), 'code', 'name');
    $('f-pos').innerHTML = opt(meta.countries, 'code', 'name');
    $('f-sector').innerHTML = opt(meta.sectors, 'id', 'name');
    await loadCompanies();
    resetForm();
  } catch (err) { say(err.message); }
})();

// ---- customers and the batch VIES check ----
let poll = null;
async function loadCust() {
  clearTimeout(poll);
  const r = await api(`${base()}/customers`);
  $('custempty').hidden = r.customers.length > 0;
  $('viesall').disabled = r.running || !r.customers.length;
  $('viesstate').textContent = r.running ? 'Checking… this takes a moment per number.' : '';
  $('custrows').innerHTML = r.customers.map((c) => {
    const v = c.vies;
    const res = !v ? '<span class="muted">not checked</span>'
      : v.status === 'valid' ? `<span class="st posted">valid</span> ${esc(v.name || '')} <span class="muted">${esc(new Date(v.checkedAt).toLocaleDateString())}</span>`
      : v.status === 'invalid' ? `<span class="st credited">not registered</span> <span class="muted">${esc(new Date(v.checkedAt).toLocaleDateString())}</span>`
      : `<span class="st draft">VIES did not answer</span> <span class="muted">${esc(new Date(v.checkedAt).toLocaleDateString())}; try again later</span>`;
    const fmt = c.format === 'ok' ? 'ok' : esc(c.formatMessage || c.format);
    return `<tr><td>${esc(c.vatId)}</td><td>${esc(c.name || '')}${c.attention ? ' <span class="st credited">needs attention</span>' : ''}</td><td class="num">${c.invoices}</td><td>${fmt}</td><td>${res}</td></tr>`;
  }).join('');
  if (r.running) poll = setTimeout(loadCust, 3000);
}
$('viesall').onclick = async () => { try { await api(`${base()}/customers/check`, 'POST'); loadCust(); } catch (err) { say(err.message); } };

// ---- ViDA 2030 flags ----
async function loadVida() {
  const r = await api(`${base()}/vida-flags`);
  const left = Math.ceil((Date.parse(r.starts) - Date.now()) / 86400000);
  $('vida-intro').textContent = `Your posted invoices against the rules that apply to intra-EU B2B invoices from ${r.starts} (${left > 0 ? `${left} days away` : 'now in force'}). Nothing here is a requirement today. Each flag names its rule and shows the type of source (O: an official page was opened; S: a search extract only) and the date it was checked.${r.summary.invoices ? ` ${r.summary.action} of ${r.summary.invoices} invoice(s) would need action.` : ''}`;
  const lbl = { ok: 'fine', action: 'would need action', info: 'to know', na: 'not applicable' };
  $('vida').innerHTML = r.items.map((it) => `<h3>${esc(it.number)} <span class="muted">${esc(it.buyerName || '')}, ${esc(it.issueDate || '')}</span></h3>` + it.flags.map((f) => `<div class="issue ${f.level === 'action' ? 'error' : f.level === 'ok' ? 'ok' : f.level === 'info' ? 'warning' : ''}"><strong>${esc(f.title)}</strong> <span class="muted">(${lbl[f.level]})</span><br>${esc(f.text)}<br><span class="muted">Rule: ${f.source ? `<a href="${esc(f.source.url)}" target="_blank" rel="noopener">${esc(f.source.label)}</a>, source type ${esc(f.source.type)}` : 'no source on record'}; checked ${esc(f.checked || 'not yet')}${f.unverified ? `. Not yet checked: ${esc(f.unverified)}` : ''}</span></div>`).join('')).join('') || '<p class="muted">No posted invoices yet.</p>';
}

// ---- EC Sales List draft ----
const iso = (d) => d.toISOString().slice(0, 10);
function setPeriod(from, to) { $('sl-from').value = iso(from); $('sl-to').value = iso(to); }
$('sl-lm').onclick = () => { const n = new Date(); setPeriod(new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth() - 1, 1)), new Date(Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), 0))); loadSl(); };
$('sl-lq').onclick = () => { const n = new Date(), q = Math.floor(n.getUTCMonth() / 3); setPeriod(new Date(Date.UTC(n.getUTCFullYear(), (q - 1) * 3, 1)), new Date(Date.UTC(n.getUTCFullYear(), q * 3, 0))); loadSl(); };
$('sl-run').onclick = () => loadSl();
$('co').addEventListener('change', () => { $('sl-info').innerHTML = ''; $('sl-out').innerHTML = ''; });
async function loadSl() {
  const from = $('sl-from').value, to = $('sl-to').value, q = `from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`;
  $('sl-csv').hidden = true;
  try {
    const { draft, supplier, profile } = await api(`${base()}/sales-list?${q}`);
    $('sl-info').innerHTML = `<div class="proflag"><strong>Draft only, not a file for the tax portal.</strong> ${esc(profile.title)}.${profile.kor ? `<br><strong>Small business scheme (KOR):</strong> ${esc(profile.kor)}` : ''}</div>`
      + (profile.checked.length ? `<details open><summary>What is checked</summary><ul>${profile.checked.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>` : '')
      + `<details open><summary>Not yet checked</summary><ul>${profile.notChecked.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></details>`;
    const vies = (v) => (!v ? 'not checked' : v.status === 'valid' ? 'valid' : v.status === 'invalid' ? 'NOT registered' : 'VIES did not answer');
    $('sl-out').innerHTML = `<h3>${esc(supplier.name)} (${esc(supplier.vatId)}), ${esc(draft.from)} to ${esc(draft.to)}</h3>` + (draft.rows.length ? `<table class="ptable"><thead><tr><th>Customer VAT number</th><th>Name</th><th class="num">Goods (EUR)</th><th class="num">Services (EUR)</th><th>VIES</th><th>Documents</th></tr></thead><tbody>${draft.rows.map((r) => `<tr><td>${esc(r.vatId)}</td><td>${esc(r.name || '')}</td><td class="num">${r.goods.toFixed(2)}</td><td class="num">${r.services.toFixed(2)}</td><td>${vies(r.vies)}</td><td>${esc(r.documents.join(', '))}</td></tr>`).join('')}</tbody><tfoot><tr><th colspan="2">Total</th><th class="num">${draft.totals.goods.toFixed(2)}</th><th class="num">${draft.totals.services.toFixed(2)}</th><th colspan="2"></th></tr></tfoot></table>` : '<p class="muted">No intra-EU supplies of goods or reverse-charged services to customers in other member states in this period.</p>')
      + `<p class="muted">Goods = exempt intra-Community supplies (category K). Services = reverse-charged supplies (category AE) to a customer with a VAT number from another member state. Credit notes are deducted in the period they were issued. Only euro amounts are counted.</p>`
      + (draft.excluded.length ? `<div class="issue warning"><strong>Left out:</strong><ul>${draft.excluded.map((x) => `<li>${esc(x.number)}: ${esc(x.reason)}</li>`).join('')}</ul></div>` : '');
    $('sl-csv').href = `${base()}/sales-list.csv?${q}`; $('sl-csv').hidden = false; say('');
  } catch (err) { say(err.message); }
}
