// Invoice editor: the user's own invoice details and lines, recalculated as they type. Nothing typed here is saved or
// put in the share link; it stays in this page. VAT numbers get a format check from the engine (result.check) and, where
// the server is available, a VIES lookup; on the static site the VIES button opens the Commission's VIES page instead.
const ED = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MAX_LINES = 20;
  const VIES_URL = 'https://ec.europa.eu/taxation_customs/vies/#/vat-validation';
  // What a line is: decided automatically from its description, or chosen here (src/supply.js KINDS).
  const KINDS = [['', 'Auto'], ['goods', 'Goods'], ['services', 'Services (general rule)'], ['property', 'Services: immovable property'], ['passenger', 'Passenger transport'], ['event', 'Services: event admission'], ['restaurant', 'Services: restaurant, catering'], ['hire', 'Services: short-term hire of transport'], ['electronic', 'Services: electronic, telecom, broadcasting'], ['exemptgoods', 'VAT-exempt goods (no VAT charged)'], ['exemptservices', 'VAT-exempt services (no VAT charged)']];
  const FIELDS = ['docType', 'format', 'number', 'reference', 'buyerRef', 'issueDate', 'supplyDate', 'dueDate', 'original.number', 'original.issueDate', 'seller.name', 'seller.address', 'seller.vatId', 'seller.endpoint', 'seller.legalId', 'buyer.name', 'buyer.address', 'buyer.vatId', 'buyer.endpoint', 'buyer.legalId', 'exemptReason'];

  // Pure: the edit object from field values ({ 'seller.name': '...' }) and lines ([{ desc, qty, unit, price }]).
  // Returns null when nothing has been typed.
  function editFrom(values, lines) {
    const v = values || {};
    const out = { seller: {}, buyer: {}, original: {}, lines: [] };
    FIELDS.forEach((k) => {
      const val = String(v[k] == null ? '' : v[k]).trim();
      const [a, b] = k.split('.');
      if (b) out[a][b] = val; else out[a] = val;
    });
    out.lines = (lines || []).filter((l) => l && String(l.desc || '').trim()).slice(0, MAX_LINES)
      .map((l) => ({ desc: String(l.desc).trim(), qty: String(l.qty ?? '').trim(), unit: String(l.unit ?? '').trim(), price: String(l.price ?? '').trim(), kind: KINDS.some((k) => k[0] && k[0] === l.kind) ? l.kind : '' }));
    const any = out.lines.length || FIELDS.some((k) => { const [a, b] = k.split('.'); return b ? out[a][b] : out[a]; });
    return any ? out : null;
  }

  // Pure: the field values and lines that reproduce an invoice from the engine (used by "Start from the sample").
  function valuesFrom(inv) {
    if (!inv) return { values: {}, lines: [] };
    const p = (x) => x || {};
    return {
      values: { docType: inv.docType === 'credit' ? 'credit' : '', format: inv.format === 'peppol' ? 'peppol' : '', number: inv.number, reference: inv.payRef && inv.payRef !== inv.number ? inv.payRef : '', buyerRef: inv.buyerRef || '', exemptReason: inv.exemptReason || '', issueDate: inv.issueDate, supplyDate: inv.supplyDate, dueDate: inv.dueDate,
        'original.number': p(inv.original).number || '', 'original.issueDate': p(inv.original).issueDate || '',
        'seller.name': p(inv.seller).name, 'seller.address': p(inv.seller).address, 'seller.vatId': p(inv.seller).vatId || '', 'seller.endpoint': p(inv.seller).endpointRaw || '', 'seller.legalId': p(inv.seller).legalIdRaw || '',
        'buyer.name': p(inv.buyer).name, 'buyer.address': p(inv.buyer).address, 'buyer.vatId': p(inv.buyer).vatId || '', 'buyer.endpoint': p(inv.buyer).endpointRaw || '', 'buyer.legalId': p(inv.buyer).legalIdRaw || '' },
      lines: (inv.lines || []).map((l) => ({ desc: l.desc, qty: String(l.qty), unit: l.unit, price: String(l.price), kind: l.kindHow === 'chosen' ? l.kind : '' })),
    };
  }

  // Pure: the list of problems from result.check, errors first.
  function issuesHtml(check) {
    const list = (check && check.issues) || [];
    if (!list.length) return '<p class="ed-ok">No problems found in the details entered. The VAT numbers have had a format check only.</p>';
    const sorted = list.filter((i) => i.level === 'error').concat(list.filter((i) => i.level !== 'error'));
    return `<ul class="ed-issues">${sorted.map((i) => `<li class="ed-${h(i.level)}"><span class="ed-lvl">${i.level === 'error' ? 'Missing or wrong' : 'Check'}</span> ${h(i.message)}</li>`).join('')}</ul>`;
  }

  // Pure: one VAT-number status line from the engine's format check ({ status, message }) and a VIES answer, if any.
  function vatStatusHtml(fmt, vies) {
    const parts = [];
    if (fmt && fmt.status && fmt.status !== 'empty') {
      const label = { ok: 'Format matches', invalid: 'Format wrong', unchecked: 'Prefix checked only' }[fmt.status] || '';
      parts.push(`<span class="ed-fmt ed-fmt-${h(fmt.status)}">${h(label)}</span>`);
    }
    if (vies && vies.error) parts.push(`<span class="ed-vies ed-vies-err">${h(vies.error)}</span>`);
    else if (vies && vies.vatId) {
      parts.push(vies.valid
        ? `<span class="ed-vies ed-vies-ok">VIES: valid${vies.name ? `, ${h(vies.name)}` : ''}${vies.address ? `, ${h(vies.address)}` : ''}${vies.requestDate ? ` (checked ${h(String(vies.requestDate).slice(0, 10))})` : ''}</span>`
        : `<span class="ed-vies ed-vies-bad">VIES: not valid for cross-border transactions on ${h(String(vies.requestDate || '').slice(0, 10) || 'today')}</span>`);
    }
    return parts.join(' ');
  }

  return { KINDS, h, editFrom, valuesFrom, issuesHtml, vatStatusHtml, MAX_LINES, VIES_URL, FIELDS };
})();

// o: { run(), vies(vatId) -> Promise<{ vatId, valid, name, address, requestDate } | { error }> | null, sample() -> invoice }
function initEditor(o) {
  const box = document.getElementById('editor');
  if (!box) return null;
  const q = (sel) => box.querySelector(sel);
  const field = (k) => q(`[data-f="${k}"]`);
  const body = q('#ed-lines');
  const vies = { seller: null, buyer: null };
  let timer = null, lastCheck = null;

  const lineRow = (l) => `<tr>
    <td><input data-l="desc" maxlength="120" value="${ED.h(l.desc)}" aria-label="Description" placeholder="For example: books"></td>
    <td><input data-l="qty" inputmode="decimal" value="${ED.h(l.qty)}" aria-label="Quantity" placeholder="1"></td>
    <td><input data-l="unit" maxlength="12" value="${ED.h(l.unit)}" aria-label="Unit" placeholder="item"></td>
    <td><input data-l="price" inputmode="decimal" value="${ED.h(l.price)}" aria-label="Unit price excluding VAT" placeholder="0.00"></td>
    <td><select data-l="kind" aria-label="Goods or services">${ED.KINDS.map(([v, n]) => `<option value="${v}"${v === (l.kind || '') ? ' selected' : ''}>${ED.h(n)}</option>`).join('')}</select></td>
    <td><button type="button" class="link ed-del" aria-label="Remove this line">Remove</button></td></tr>`;
  const readLines = () => Array.from(body.querySelectorAll('tr')).map((tr) => {
    const g = (k) => tr.querySelector(`[data-l="${k}"]`).value;
    return { desc: g('desc'), qty: g('qty'), unit: g('unit'), price: g('price'), kind: g('kind') };
  });
  const setLines = (lines) => { body.innerHTML = (lines.length ? lines : [{ desc: '', qty: '', unit: '', price: '', kind: '' }]).map(lineRow).join(''); syncAdd(); };
  const syncAdd = () => { q('#ed-add').disabled = body.querySelectorAll('tr').length >= ED.MAX_LINES; };
  const values = () => Object.fromEntries(ED.FIELDS.map((k) => [k, field(k).value]));
  const edit = () => ED.editFrom(values(), readLines());

  const drawVat = () => ['seller', 'buyer'].forEach((p) => {
    const fmt = lastCheck ? lastCheck[`${p}Vat`] : null;
    q(`#ed-${p}-vat`).innerHTML = ED.vatStatusHtml(fmt, vies[p]);
    q(`#ed-${p}-use`).hidden = !(vies[p] && vies[p].valid && (vies[p].name || vies[p].address));
  });
  const changed = () => { clearTimeout(timer); timer = setTimeout(() => o.run(), 300); };

  // The corrected-invoice fields show only for a credit note.
  const syncDoc = () => { q('#ed-original').hidden = field('docType').value !== 'credit'; };
  box.addEventListener('change', (e) => { if (e.target.dataset.l === 'kind' || e.target.tagName === 'SELECT') { syncDoc(); changed(); } });
  box.addEventListener('input', (e) => {
    const f = e.target.dataset.f;
    if (f === 'seller.vatId') vies.seller = null;
    if (f === 'buyer.vatId') vies.buyer = null;
    changed();
  });
  box.addEventListener('click', async (e) => {
    const t = e.target;
    if (t.classList.contains('ed-del')) { t.closest('tr').remove(); if (!body.querySelector('tr')) setLines([]); syncAdd(); changed(); return; }
    if (t.id === 'ed-add') { body.insertAdjacentHTML('beforeend', lineRow({ desc: '', qty: '', unit: '', price: '', kind: '' })); syncAdd(); body.querySelector('tr:last-child input').focus(); return; }
    if (t.id === 'ed-sample') {
      const v = ED.valuesFrom(await o.sample());
      ED.FIELDS.forEach((k) => { field(k).value = v.values[k] || ''; });
      setLines(v.lines); vies.seller = vies.buyer = null; syncDoc(); o.run(); return;
    }
    if (t.id === 'ed-clear') { ED.FIELDS.forEach((k) => { field(k).value = ''; }); setLines([]); vies.seller = vies.buyer = null; syncDoc(); o.run(); return; }
    const p = t.dataset.vies;
    if (p && o.vies) {
      e.preventDefault();
      const id = field(`${p}.vatId`).value.trim();
      if (!id) { vies[p] = { error: 'Enter the VAT number first.' }; drawVat(); return; }
      t.disabled = true; t.textContent = 'Checking…';
      try { vies[p] = await o.vies(id); } catch (err) { vies[p] = { error: err.message || 'VIES did not answer.' }; }
      t.disabled = false; t.textContent = 'Check in VIES';
      drawVat();
    }
    const u = t.dataset.use;
    if (u && vies[u]) {
      if (vies[u].name) field(`${u}.name`).value = vies[u].name;
      if (vies[u].address) field(`${u}.address`).value = vies[u].address;
      o.run();
    }
  });
  // Static site: the VIES buttons open the Commission's page in a new tab (the browser cannot call VIES directly).
  box.querySelectorAll('[data-vies]').forEach((b) => {
    if (o.vies) return;
    const a = document.createElement('a');
    a.href = ED.VIES_URL; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.className = 'secondary ed-vbtn';
    a.textContent = 'Check in VIES ↗';
    b.replaceWith(a);
  });
  q('#ed-vies-note').textContent = o.vies
    ? 'Check in VIES sends only the VAT number to the European Commission’s VIES service. A valid answer means the number is recorded today as valid in the issuing member state’s (or Northern Ireland’s) database for cross-border transactions within the EU. On its own it does not confirm the customer’s name or address, and it does not in itself give a right to exempt an intra-Community supply from VAT.'
    : 'This version cannot ask VIES directly. Check in VIES opens the European Commission’s VIES page in a new tab, where you enter the number yourself.';
  setLines([]);
  syncDoc();

  return {
    edit,
    // r: the engine result. Shows the problems and the VAT-number statuses for it.
    update(r) {
      const on = !!edit();
      lastCheck = r && r.check;
      q('#ed-issues').innerHTML = on ? ED.issuesHtml(lastCheck) : '<p class="pm">Type your own details or lines above, or start from the sample. The invoice and totals update as you type.</p>';
      drawVat();
      box.hidden = false;
    },
  };
}

if (typeof module !== 'undefined') module.exports = ED;
