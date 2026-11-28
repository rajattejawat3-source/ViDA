// Shared by the server app and the static build.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STATUS = { mandatory: 'Mandatory', phased: 'Being phased in', planned: 'Not yet mandatory', voluntary: 'Not mandatory', ondemand: 'Mandatory on request', unknown: 'Not reviewed' };
const SCOPE = { vat: 'VAT Directive', en16931: 'E-invoice standard', national: 'National', vida2030: 'ViDA 2030' };
const money = (n, cur) => `${cur} ${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// The share bar lives in the page markup. It is parked before #result while #result is rewritten,
// then moved back in as its first child so the rewrite never destroys it.
let lastResult = null;
function setResult(html, showBar) {
  const bar = $('sharebar');
  if (bar) { bar.hidden = true; $('result').before(bar); }
  $('result').innerHTML = html;
  if (bar && showBar) { $('result').prepend(bar); bar.hidden = false; }
}

// ---------- readiness checklist (ticks are kept in this browser only; storage may be unavailable) ----------
const MAINTAINER = 'Rajat Tejawat';
const REVIEW_NOTE = 'Review dates show when the content was last checked against sources.';
const CHECK_KEY = 'vida-checks';
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? `${+m[3]} ${MONTH_NAMES[+m[2] - 1]} ${m[1]}` : 'No set date'; };
function readChecks() {
  try { const o = JSON.parse(localStorage.getItem(CHECK_KEY)); return o && typeof o === 'object' && !Array.isArray(o) ? o : {}; } catch (e) { return {}; }
}
function writeChecks(o) {
  try { localStorage.setItem(CHECK_KEY, JSON.stringify(o)); } catch (e) { /* storage unavailable: ticks last until the next render */ }
}
function checklistHtml(r) {
  if (!r.checklist || !r.checklist.items || !r.checklist.items.length) return '';
  const ticks = readChecks();
  return `<section class="card checklist">
    <h3>Readiness checklist for ${esc(r.selection.state)}</h3>
    <p class="pm">Tick items off as you complete them. Ticks are saved in this browser only. Steps other than those listed may apply.</p>
    <ul>${r.checklist.items.map((i) => `<li>
      <input type="checkbox" id="chk-${esc(i.id)}" data-id="${esc(i.id)}"${ticks[i.id] === true ? ' checked' : ''}>
      <label for="chk-${esc(i.id)}">
        <span class="ctext">${esc(i.text)}</span>
        <span class="cmeta">${esc(i.who)} · ${esc(longDate(i.deadline))} · ${esc(i.status)}${i.daysTo != null ? ` · ${esc(i.daysTo)} ${i.daysTo === 1 ? 'day' : 'days'} to go` : ''}</span>
        <span class="cmeta">Source: ${esc(i.source)}</span>
      </label>
    </li>`).join('')}</ul>
    <button type="button" class="clearticks">Clear ticks</button>
  </section>`;
}
function bindChecklist(r) {
  if (!r.checklist) return;
  const boxes = Array.from(document.querySelectorAll('.checklist input[type=checkbox]'));
  // Ticks are kept in memory too, so they hold for this page view even when storage throws.
  const mem = readChecks();
  boxes.forEach((b) => {
    b.onchange = () => {
      const o = Object.assign(readChecks(), mem);
      if (b.checked) o[b.dataset.id] = true; else delete o[b.dataset.id];
      Object.keys(mem).forEach((k) => delete mem[k]);
      Object.assign(mem, o);
      writeChecks(o);
    };
  });
  const clear = document.querySelector('.clearticks');
  if (clear) clear.onclick = () => {
    const ids = boxes.map((b) => b.dataset.id);
    const o = readChecks();
    ids.forEach((id) => { delete o[id]; delete mem[id]; });
    writeChecks(o);
    boxes.forEach((b) => { b.checked = false; });
  };
}

function render(r, noScroll) {
  const inv = r.invoice, v = r.verdict;
  const num = Object.fromEntries(r.requirements.map((q) => [q.key, q.n]));
  const mk = (key) => (num[key] ? `<button class="mk" data-n="${num[key]}" aria-label="Requirement ${num[key]}">${num[key]}</button>` : '');
  const national = r.requirements.filter((q) => q.scope === 'national');
  const s = r.selection;

  setResult(`
  <section class="card verdict st-${esc(v.status)}">
    <div class="crumbs">${esc(s.state)} · ${esc(s.sector)} · supplied in ${esc(s.placeOfSupply)} · ${esc(s.customer)}</div>
    <span class="badge">${esc(STATUS[v.status])}</span>
    <h2>${esc(v.headline)}</h2>
    ${v.details.length ? `<ul>${v.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
    <dl class="facts">
      ${v.formats && v.formats.length ? `<div><dt>Format</dt><dd>${v.formats.map(esc).join('<br>')}</dd></div>` : ''}
      ${v.channel ? `<div><dt>Channel</dt><dd>${esc(v.channel)}</dd></div>` : ''}
      <div><dt>Last reviewed</dt><dd>${esc(r.lastReviewed || 'Initial draft, not yet source-checked')}</dd></div>
      <div><dt>Maintained by</dt><dd>${esc(MAINTAINER)}</dd></div>
    </dl>
    <p class="pm">${esc(REVIEW_NOTE)}</p>
    ${r.notes.map((n) => `<p class="note">${esc(n)}</p>`).join('')}
  </section>

  ${checklistHtml(r)}

  ${r.product && r.product.input ? `<section class="card products">
    <h3>Product treatment</h3>
    <p class="pm">Description entered: ${esc(r.product.input)}</p>
    ${r.product.matches.length ? `<ul>${r.product.matches.map((m) => `<li>
      <span class="pn">${esc(m.name)}</span><span class="pr">${esc(m.rateLabel)}</span>
      ${m.basis ? `<div class="pm">${esc(m.basis)}</div>` : ''}
      ${m.note ? `<div class="pm">${esc(m.note)}</div>` : ''}
      ${m.source ? `<div class="pm"><a href="${esc(m.source.url)}" target="_blank" rel="noopener noreferrer">${esc(m.source.title)}</a></div>` : ''}
    </li>`).join('')}</ul>` : `<p>${esc(r.product.message)}</p>`}
  </section>` : ''}

  <div class="tabs" role="tablist">
    <button role="tab" class="tab on" data-tab="visual">Sample invoice</button>
    ${r.xml ? `<button role="tab" class="tab" data-tab="xml">${r.nativeFormat ? 'EN 16931 view (UBL)' : 'Structured file (UBL)'}</button>` : ''}
    <button class="link print" id="print">Print</button>
  </div>

  <div class="split" id="tab-visual">
    <section class="invoice" aria-label="Sample invoice">
      <div class="inv-head">
        <div>
          <div class="inv-title">INVOICE</div>
          <div class="sample">Sample: fictitious data</div>
        </div>
        <table class="inv-meta">
          <tr><th>Invoice no.</th><td>${esc(inv.number)} ${mk('number')}</td></tr>
          <tr><th>Issue date</th><td>${esc(inv.issueDate)} ${mk('issueDate')}</td></tr>
          <tr><th>Supply date</th><td>${esc(inv.supplyDate)} ${mk('supplyDate')}</td></tr>
          <tr><th>Due date</th><td>${esc(inv.dueDate)}</td></tr>
          ${num.spec ? `<tr><th>Type / currency</th><td>380 / ${esc(inv.currency)} ${mk('spec')}</td></tr>` : ''}
        </table>
      </div>
      <div class="parties">
        <div>
          <h4>Supplier</h4>
          <p><strong>${esc(inv.seller.name)}</strong><br>${esc(inv.seller.address)} ${mk('seller')}</p>
          <p>VAT ID: ${esc(inv.seller.vatId)} ${mk('sellerVat')}</p>
        </div>
        <div>
          <h4>Customer</h4>
          <p><strong>${esc(inv.buyer.name)}</strong><br>${esc(inv.buyer.address)} ${mk('buyer')}</p>
          ${inv.buyer.vatId ? `<p>VAT ID: ${esc(inv.buyer.vatId)} ${mk('buyerVat')}</p>` : ''}
        </div>
      </div>
      <table class="lines">
        <thead><tr><th>Description ${mk('lines')}</th><th class="r">Qty</th><th class="r">Unit price ${mk('price')}</th><th class="r">VAT ${mk('rate')}</th><th class="r">Net</th></tr></thead>
        <tbody>${inv.lines.map((l) => `<tr><td>${esc(l.desc)}</td><td class="r">${l.qty} ${esc(l.unit)}</td><td class="r">${money(l.price, inv.currency)}</td><td class="r">${inv.rate}%</td><td class="r">${money(l.net, inv.currency)}</td></tr>`).join('')}</tbody>
      </table>
      <table class="totals">
        <tr><th>Taxable amount at ${inv.rate}% ${mk('taxable')}</th><td>${money(inv.net, inv.currency)}</td></tr>
        <tr><th>VAT ${mk('vatAmount')}</th><td>${money(inv.vat, inv.currency)}</td></tr>
        <tr class="grand"><th>Total due ${mk('totals')}</th><td>${money(inv.gross, inv.currency)}</td></tr>
      </table>
      ${inv.exemptionText ? `<p class="inv-note">${esc(inv.exemptionText)} ${mk('exemption')}</p>` : ''}
      <p class="inv-note">Payment by credit transfer to IBAN ${esc(inv.iban)}, reference ${esc(inv.payRef)} ${mk('payment')}</p>
      ${national.length ? `<div class="inv-national"><h4>National fields</h4>${national.map((q) => `<p>${esc(q.label)}: <strong>${esc(q.value)}</strong> ${mk(q.key)}</p>`).join('')}</div>` : ''}
    </section>

    <section class="reqs" aria-label="Requirements">
      <h3>Requirements on this invoice</h3>
      <ol>${r.requirements.map((q) => `
        <li id="req-${q.n}" data-n="${q.n}">
          <span class="n">${q.n}</span>
          <div>
            <div class="rl">${esc(q.label)}</div>
            ${q.local ? `<div class="loc" lang="${esc(r.lang)}">${esc(q.local)}</div>` : ''}
            <div class="rm"><span class="tag t-${esc(q.scope)}">${esc(SCOPE[q.scope])}</span> ${esc(q.basis)} · <code>${esc(q.bt)}</code></div>
            ${q.note ? `<div class="rn">${esc(q.note)}</div>` : ''}
          </div>
        </li>`).join('')}</ol>
      <p class="hint">Codes such as BT-1 are the field identifiers in the EN 16931 e-invoice standard.</p>
    </section>
  </div>

  ${r.xml ? `<section id="tab-xml" class="card xml" hidden>
    ${r.nativeFormat ? `<p class="note">${esc(r.nativeFormat)}</p>` : ''}
    <p>Illustrative EN 16931 invoice in UBL syntax with the field codes as comments. It has not been run through a validator, and national formats (for example FatturaPA or FA(3)) use a different structure.</p>
    <pre><code>${esc(r.xml)}</code></pre>
  </section>` : ''}

  ${r.rules.length ? `<section class="card">
    <h3>${esc(r.rulesTitle)}</h3>
    <dl class="rules">${r.rules.map((x) => `<div><dt>${esc(x.title)}</dt><dd>${esc(x.text)}${x.law ? `<span class="law">Basis: ${esc(x.law)}</span>` : ''}</dd></div>`).join('')}</dl>
  </section>` : ''}

  <section class="card">
    <h3>Timeline</h3>
    <ul class="timeline">${r.timeline.map((t) => `<li><span class="when">${esc(t.date)}</span><span class="who">${esc(t.scope)}</span><span>${esc(t.text)}</span></li>`).join('')}</ul>
    ${r.sources.length ? `<h3>Sources</h3><ul class="sources">${r.sources.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a></li>`).join('')}</ul>` : ''}
  </section>`, true);
  lastResult = r;

  bindChecklist(r);

  // marker <-> requirement highlighting
  const focus = (n, scroll) => {
    document.querySelectorAll('.hl').forEach((el) => el.classList.remove('hl'));
    document.querySelectorAll(`[data-n="${n}"]`).forEach((el) => el.classList.add('hl'));
    if (scroll) $(`req-${n}`).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  document.querySelectorAll('.mk').forEach((b) => { b.onclick = () => focus(b.dataset.n, true); });
  document.querySelectorAll('.reqs li').forEach((li) => { li.onclick = () => focus(li.dataset.n, false); });
  document.querySelectorAll('.tab').forEach((t) => {
    t.onclick = () => {
      document.querySelectorAll('.tab').forEach((o) => o.classList.toggle('on', o === t));
      $('tab-visual').hidden = t.dataset.tab !== 'visual';
      if ($('tab-xml')) $('tab-xml').hidden = t.dataset.tab !== 'xml';
    };
  });
  $('print').onclick = () => window.print();
  if (!noScroll) $('result').scrollIntoView({ behavior: 'smooth' });
}

// ---------- shareable scenario link (pure functions, no DOM access) ----------
function encodeSel(sel) {
  const s = sel || {};
  return [s.state, s.sector, s.placeOfSupply, s.customer].map((x) => String(x == null ? '' : x).toLowerCase()).join('-');
}

function decodeSel(hash, allowed) {
  const out = {};
  try {
    if (typeof hash !== 'string' || hash.length > 64) return out;
    const parts = hash.replace(/^#/, '').toLowerCase().split('-');
    if (parts.length !== 4) return out;
    const al = allowed || {};
    const list = (a) => (Array.isArray(a) ? a.map((x) => String(x).toLowerCase()) : []);
    const states = list(al.states), sectors = list(al.sectors), customers = list(al.customers);
    if (states.includes(parts[0])) out.state = parts[0].toUpperCase();
    if (sectors.includes(parts[1])) out.sector = parts[1];
    if (states.includes(parts[2])) out.placeOfSupply = parts[2].toUpperCase();
    if (customers.includes(parts[3])) out.customer = parts[3];
  } catch (e) { return {}; }
  return out;
}

const DISCLAIMER = 'Working guidance for VAT professionals, not legal advice. Rules change often; check the primary sources before relying on a date or format.';

function summaryText(r, url) {
  const res = r || {}, s = res.selection || {}, v = res.verdict || {};
  const lines = [];
  lines.push([s.state, s.sector, s.placeOfSupply ? `supplied in ${s.placeOfSupply}` : '', s.customer].filter(Boolean).join(' · '));
  if (STATUS[v.status]) lines.push(`Status: ${STATUS[v.status]}`);
  if (v.headline) lines.push(`Headline: ${v.headline}`);
  if (Array.isArray(v.formats) && v.formats.length) lines.push(`Format: ${v.formats.join('; ')}`);
  if (v.channel) lines.push(`Channel: ${v.channel}`);
  lines.push(`Last reviewed: ${res.lastReviewed || 'Initial draft, not yet source-checked'}`);
  lines.push(`Maintained by ${MAINTAINER}. ${REVIEW_NOTE}`);
  if (url) lines.push(`Link: ${url}`);
  lines.push('', DISCLAIMER);
  return lines.join('\n');
}

// ---------- share wiring, used by the static page and the login app ----------
// opts: { allowed: {states, sectors, customers}, run(noScroll): renders the current selects }
function initShare(opts) {
  const fields = { state: 'state', sector: 'sector', placeOfSupply: 'pos', customer: 'customer' };
  const keys = Object.keys(fields);
  const current = () => ({ state: $('state').value, sector: $('sector').value, placeOfSupply: $('pos').value, customer: $('customer').value });
  const base = () => (typeof window !== 'undefined' && window.VIDA_BASE_URL) || (location.origin + location.pathname);
  const link = () => `${base()}#${encodeSel(current())}`;
  const status = (t) => { $('sharestatus').textContent = t; };
  const apply = (d) => { for (const k of keys) if (d[k]) $(fields[k]).value = d[k]; };
  const same = (d) => { const c = current(); return keys.every((k) => String(d[k]) === String(c[k])); };

  const fromHash = (initial) => {
    const d = decodeSel(location.hash, opts.allowed);
    if (!keys.every((k) => d[k])) { apply(d); return; }
    if (!initial && lastResult && same(d)) return;
    apply(d);
    opts.run(true);
  };

  // If the clipboard is refused, show the text in a box and select it so Ctrl+C copies exactly what was asked for.
  const copy = async (text, box) => {
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
      await navigator.clipboard.writeText(text);
      status('Copied');
    } catch (e) {
      box.hidden = false;
      box.select();
      status('Press Ctrl+C to copy');
    }
  };
  $('copylink').onclick = () => { $('summarybox').hidden = true; $('shareurl').value = link(); copy($('shareurl').value, $('shareurl')); };
  $('copysummary').onclick = () => {
    if (!lastResult) return;
    $('summarybox').value = summaryText(lastResult, $('shareurl').value || link());
    copy($('summarybox').value, $('summarybox'));
  };
  window.addEventListener('hashchange', () => fromHash(false));

  return {
    // Call once, after the selects are filled.
    start() { fromHash(true); },
    // True when the current hash is a complete scenario, which this module renders by itself.
    scenario() { const d = decodeSel(location.hash, opts.allowed); return keys.every((k) => d[k]); },
    // Call after every successful render.
    after() {
      const h = encodeSel(current());
      $('shareurl').value = link();
      status(''); $('summarybox').hidden = true;
      try { if (location.hash !== `#${h}`) location.hash = h; } catch (e) { /* hash not settable here */ }
    },
  };
}

// ---------- compare member states ----------
const FLAG = { old: 'Review older than 90 days', unreviewed: 'Initial draft, not yet source-checked' };
const SOURCE_TYPE = { O: 'Official', P: 'Professional firm' };
let openFullResult = () => {};
const viewHooks = {};

function renderCompare(result) {
  const res = result || {};
  $('cmperr').textContent = res.error ? String(res.error) : '';
  if (res.error || !Array.isArray(res.rows)) { $('cmptable').innerHTML = ''; $('cmplog').innerHTML = ''; return; }
  const rows = res.rows;
  const none = '<span class="pm">No data</span>';
  const cell = (fn) => rows.map((r) => `<td>${r.ok ? fn(r) : none}</td>`).join('');
  const line = (label, fn) => `<tr><th scope="row">${esc(label)}</th>${cell(fn)}</tr>`;
  const sectorName = $('cmp-sector').selectedOptions[0] ? $('cmp-sector').selectedOptions[0].textContent : '';
  const customerName = $('cmp-customer').selectedOptions[0] ? $('cmp-customer').selectedOptions[0].textContent : '';
  $('cmptable').innerHTML = `
    <caption>${esc([sectorName, customerName].filter(Boolean).join(' · '))}</caption>
    <thead><tr><td></td>${rows.map((r) => `<th scope="col"><div class="cn">${esc(r.name)}</div><button type="button" class="link" data-open="${esc(r.code)}">Open full result</button></th>`).join('')}</tr></thead>
    <tbody>
      ${line('Status', (r) => `<span class="badge st-${esc(r.status)}">${esc(STATUS[r.status] || 'No data')}</span>`)}
      ${line('Headline', (r) => esc(r.headline))}
      ${line('Format', (r) => (r.formats.length ? r.formats.map(esc).join('<br>') : 'None'))}
      ${line('Channel', (r) => esc(r.channel || 'None'))}
      ${line('Next milestone', (r) => esc(r.nextText || 'No later dated step'))}
      ${line('Depth', (r) => (r.depth === 'standard' ? 'Standard profile' : 'Full profile'))}
      ${line('Last reviewed', (r) => `${r.lastReviewed ? esc(r.lastReviewed) : ''}${FLAG[r.flag] ? ` <span class="flag">${esc(FLAG[r.flag])}</span>` : ''}`)}
      ${line('Sources', (r) => (r.sourceCount === 1 ? '1 source' : `${esc(r.sourceCount)} sources`))}
    </tbody>`;
  document.querySelectorAll('#cmptable [data-open]').forEach((b) => { b.onclick = () => openFullResult(b.dataset.open); });
  const log = res.log || [];
  $('cmplog').innerHTML = log.length
    ? log.map((c) => `<li><span class="when">${esc(c.date)}</span><span class="who">${esc(c.country)}</span><span>${esc(c.summary)} <span class="stype" title="Source type">${esc(SOURCE_TYPE[c.type] || '')}</span></span></li>`).join('')
    : '<li>No dated changes recorded for these countries.</li>';
}

// opts: { countries: [{code, name}], compare(sel, codes) -> result or promise, open(code) }
function initCompare(opts) {
  const ids = ['cmp1', 'cmp2', 'cmp3', 'cmp4'];
  const all = opts.countries.map((c) => `<option value="${esc(c.code)}">${esc(c.name)}</option>`).join('');
  ids.forEach((id, i) => { $(id).innerHTML = (i >= 2 ? '<option value="">None</option>' : '') + all; });
  $('cmp3').value = ''; $('cmp4').value = '';
  openFullResult = (code) => opts.open(code);
  // The compare view has its own sector and customer selects, preset from the e-invoicing ones each time it opens.
  $('cmp-sector').innerHTML = $('sector').innerHTML;
  $('cmp-customer').innerHTML = $('customer').innerHTML;
  viewHooks.compare = () => {
    $('cmp-sector').value = $('sector').value;
    $('cmp-customer').value = $('customer').value;
    $('cmp1').value = $('state').value;
    if ($('cmp2').value === $('cmp1').value) $('cmp2').value = [...$('cmp2').options].find((o) => o.value && o.value !== $('cmp1').value).value;
  };
  $('cmprun').onclick = async () => {
    const codes = [...new Set(ids.map((id) => $(id).value).filter(Boolean))];
    if (codes.length < 2) return renderCompare({ error: 'Choose at least two different member states.' });
    try {
      renderCompare(await opts.compare({ state: codes[0], sector: $('cmp-sector').value, customer: $('cmp-customer').value, description: '' }, codes));
    } catch (e) { renderCompare({ error: e.message || 'Something went wrong.' }); }
  };
}

// ---------- OSS and IOSS guide ----------
const OSS_ROWS = [['regime', 'Scheme'], ['who', 'Who accounts for the VAT'], ['register', 'Registration'], ['ret', 'Return and payment'], ['invoice', 'Invoice'], ['rate', 'Rate']];
const OSS_BADGE = { 'In force': 'ok', Upcoming: 'info', Proposed: 'warn' };
const OSS_PORTAL_NOTE = 'Addresses are copied from the tax authorities\' pages as found in search results. They have not been opened by the maintainer. Check them before relying on them.';

function ossOutcomeHtml(o) {
  const rows = OSS_ROWS.map(([k, label]) => `<div data-row="${k}"><dt>${esc(label)}</dt><dd>${esc(o[k])}</dd></div>`).join('');
  const notes = (o.notes || []).length ? `<ul class="oss-notes">${o.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '';
  const sources = (o.sources || []).map((s) => `<p class="oss-src">Source: ${esc(s)}</p>`).join('');
  let portal = '';
  if (o.portal) {
    portal = o.portal.url
      ? `<p class="oss-portal">Official page of the tax authority (${esc(o.portal.name)}): <code>${esc(o.portal.url)}</code></p><p class="oss-fn">${esc(OSS_PORTAL_NOTE)}</p>`
      : `<p class="oss-portal">No official page address has been found yet for ${esc(o.portal.name)}.</p>`;
  }
  return `<article class="oss-outcome"><dl class="oss-rows">${rows}</dl>${notes}${sources}${portal}</article>`;
}

function renderOss(result) {
  const res = result || {};
  $('oss-err').textContent = res.error ? String(res.error) : '';
  if (res.error || !Array.isArray(res.outcomes)) { $('oss-result').innerHTML = ''; return; }
  const lead = (res.notes || []).map((n) => `<p class="oss-lead">${esc(n)}</p>`).join('');
  const upcoming = (res.upcoming || []).map((u) => `<li><div class="oss-when"><span class="oss-date">${esc(u.date)}</span> <span class="badge oss-st-${OSS_BADGE[u.status] || 'info'}">${esc(u.status)}</span></div><p>${esc(u.text)}</p><p class="oss-src">Source: ${esc(u.source)}</p></li>`).join('');
  $('oss-result').innerHTML = `${lead}${res.outcomes.map(ossOutcomeHtml).join('')}
    <section class="card oss-upcoming"><h3>Upcoming changes</h3><ul>${upcoming}</ul></section>
    <p class="oss-foot">Content last checked on 17 November 2026. Maintained by ${esc(MAINTAINER)}. National deadlines for other cases, penalties, opt-in periods and reduced rates are not covered yet.</p>`;
}

// opts: { countries: [{code, name}], assess(input) -> result or promise }
// Mirrors needs() in src/oss.js: which questions can change the answer.
function ossNeeds(supplier, what, customer, over10k) {
  const consumer = customer === 'consumer';
  const eu = supplier === 'eu';
  const goodsOrTbe = what === 'goods-eu-stock' || what === 'services-tbe';
  const limit = consumer && eu && goodsOrTbe;
  const home = consumer && eu && (goodsOrTbe || what === 'import-le150');
  const belowLimit = limit && over10k === 'no';
  const dest = consumer && !belowLimit && (what === 'import-le150' || what === 'services-tbe' || (what === 'goods-eu-stock' && eu));
  return { limit, home, dest };
}

function initOss(opts) {
  const all = opts.countries.map((c) => `<option value="${esc(c.code)}">${esc(c.name)}</option>`).join('');
  $('oss-home').innerHTML = all;
  $('oss-dest').innerHTML = `<option value="">Choose</option>${all}`;
  const wrap = (id) => $(id).closest('label');
  const sync = () => {
    const n = ossNeeds($('oss-supplier').value, $('oss-what').value, $('oss-customer').value, $('oss-over10k').value);
    wrap('oss-home').hidden = !n.home;
    wrap('oss-over10k').hidden = !n.limit;
    wrap('oss-dest').hidden = !n.dest;
  };
  ['oss-supplier', 'oss-what', 'oss-customer', 'oss-over10k'].forEach((id) => { $(id).onchange = sync; });
  sync();
  viewHooks.oss = () => { $('oss-home').value = $('state').value; };
  $('oss-run').onclick = async () => {
    const v = (id) => $(id).value;
    try {
      renderOss(await opts.assess({ supplier: v('oss-supplier'), what: v('oss-what'), customer: v('oss-customer'), over10k: v('oss-over10k'), dest: v('oss-dest'), home: v('oss-home') }));
    } catch (e) { renderOss({ error: e.message || 'Something went wrong.' }); }
  };
}


// ---------- views, routing and navigation ----------
const ROUTES = ['home', 'einvoicing', 'compare', 'oss', 'platform-economy', 'legal', 'law-compare', 'countries', 'country', 'whats-new', 'how-we-check', 'glossary'];
const VIEW_IDS = { home: 'view-home', einvoicing: 'view-einvoicing', compare: 'view-compare', oss: 'view-oss', 'platform-economy': 'view-platform', legal: 'view-legal', 'law-compare': 'view-lawcompare', countries: 'view-countries', country: 'view-country', 'whats-new': 'view-updates', 'how-we-check': 'view-method', glossary: 'view-glossary' };
const NAV_SECTION = { home: 'timeline', einvoicing: 'einvoicing', compare: 'einvoicing', oss: 'oss', 'platform-economy': 'platform', legal: 'legal', 'law-compare': 'legal', countries: 'countries', country: 'countries', 'whats-new': 'timeline', 'how-we-check': '', glossary: 'legal' };

// Pure: maps a location hash to a view name. Anything unknown, hostile or not a string is home.
// The legal family (legal, legal-eu, legal-nl, legal-nl-deadline, and any other legal-...) is tested before the
// scenario pattern, which also splits on hyphens, and always opens the legal view. Glossary terms (glossary-<id>) are
// tested before the scenario pattern too, since an id such as b2g-e-invoicing has four parts with the prefix.
const GLOSSARY_HASH = /^glossary-[a-z0-9]+(-[a-z0-9]+)*$/;
function routeFromHash(hash) {
  try {
    if (typeof hash !== 'string' || hash.length > 64) return 'home';
    const h = hash.replace(/^#/, '').toLowerCase();
    if (h === 'country') return 'countries';
    if (ROUTES.includes(h)) return h;
    if (h.startsWith('legal-')) return 'legal';
    if (/^country-[a-z]{2}$/.test(h)) return 'country';
    if (GLOSSARY_HASH.test(h)) return 'glossary';
    if (/^[a-z0-9]+-[a-z0-9]+-[a-z0-9]+-[a-z0-9]+$/.test(h)) return 'einvoicing';
  } catch (e) { /* fall through */ }
  return 'home';
}

// Pure: reads a legal library hash. Returns { id, topic } for a known entry (and optional topic row), or null.
// ids: entry ids from the library data ('eu' always names the EU group). topics: topic keys, defaults to the library's own.
// Never throws; anything unknown, hostile or over-long gives null.
function legalTarget(hash, ids, topics) {
  try {
    if (typeof hash !== 'string' || hash.length > 80 || !Array.isArray(ids)) return null;
    const m = /^#?legal-([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(hash.toLowerCase());
    if (!m) return null;
    const rest = m[1];
    if (rest === 'eu') return { id: 'eu', topic: null };
    let keys = topics;
    if (!Array.isArray(keys)) {
      if (typeof window !== 'undefined' && window.guide && window.guide.legal) keys = window.guide.legal.TOPICS;
      else if (typeof require === 'function') keys = require('../src/legal').TOPICS;
    }
    keys = (Array.isArray(keys) ? keys : []).map((t) => (t && typeof t === 'object' ? t.key : t));
    const known = ids.filter((x) => typeof x === 'string').sort((a, b) => b.length - a.length);
    for (const id of known) {
      if (rest === id) return { id, topic: null };
      if (rest.startsWith(`${id}-`) && keys.includes(rest.slice(id.length + 1))) return { id, topic: rest.slice(id.length + 1) };
    }
  } catch (e) { /* fall through */ }
  return null;
}

function renderRecent(list) {
  const el = $('homelog');
  if (!el) return;
  const items = Array.isArray(list) ? list : [];
  el.innerHTML = items.length
    ? items.map((c) => `<li><span class="when">${esc(c.date)}</span><span class="who">${esc(c.country)}</span><span>${esc(c.summary)} <span class="stype" title="Source type">${esc(SOURCE_TYPE[c.type] || '')}</span></span></li>`).join('')
    : '<li>No dated changes recorded.</li>';
}

// opts: { recentChanges(limit) -> list or promise }
// EU tile map on the home page: one tile per member state, coloured by B2B e-invoicing status. Tiles are placed on a grid
// by class (no inline styles, the login version has a strict content security policy).
const MAP_POS = { SE: [4, 0], FI: [5, 0], DK: [3, 1], EE: [6, 1], IE: [0, 2], NL: [2, 2], DE: [3, 2], PL: [4, 2], LT: [5, 2], LV: [6, 2], BE: [2, 3], CZ: [3, 3], SK: [4, 3], HU: [5, 3], RO: [6, 3], FR: [1, 4], LU: [2, 4], AT: [3, 4], SI: [4, 4], HR: [5, 4], BG: [6, 4], PT: [0, 5], ES: [1, 5], IT: [3, 5], GR: [5, 5], CY: [7, 5], MT: [4, 6] };
const MAP_STATUS = [
  { id: 'mandatory', label: 'Mandatory', glyph: '●' },
  { id: 'phased', label: 'Phased in', glyph: '◐' },
  { id: 'planned', label: 'Planned', glyph: '○' },
  { id: 'ondemand', label: 'On request', glyph: '◇' },
  { id: 'voluntary', label: 'Voluntary', glyph: '–' },
];
function mapHtml(data) {
  const byId = Object.fromEntries(MAP_STATUS.map((m) => [m.id, m]));
  const tiles = (data || []).filter((c) => MAP_POS[c.code]).map((c) => {
    const st = byId[c.status] || { id: 'unknown', label: 'Not classified', glyph: '?' };
    const [col, row] = MAP_POS[c.code];
    return `<button type="button" class="mp-tile mp-c${col} mp-r${row} mp-${esc(st.id)}" data-code="${esc(c.code)}" aria-label="${esc(c.name)}, B2B e-invoicing: ${esc(st.label.toLowerCase())}. Open the member state page"><span class="mp-code">${esc(c.code)}</span><span class="mp-glyph" aria-hidden="true">${st.glyph}</span></button>`;
  }).join('');
  const counts = {};
  (data || []).forEach((c) => { counts[c.status] = (counts[c.status] || 0) + 1; });
  const legend = MAP_STATUS.map((m) => `<li class="mp-key mp-${m.id}"><span class="mp-swatch" aria-hidden="true">${m.glyph}</span>${esc(m.label)} <strong>${counts[m.id] || 0}</strong></li>`).join('');
  return { tiles, legend };
}
function initMap(opts) {
  const grid = $('map-grid');
  if (!grid) return;
  const data = (opts && opts.data) || [];
  const sec = $('map');
  if (!data.length) { if (sec) sec.hidden = true; return; }
  const m = mapHtml(data);
  grid.innerHTML = m.tiles;
  $('map-legend').innerHTML = m.legend;
  const cap = $('map-caption'), byCode = Object.fromEntries(data.map((c) => [c.code, c]));
  const show = (code) => { const c = byCode[code]; if (c && cap) cap.textContent = c.headline ? `${c.name}: ${c.headline}` : c.name; };
  grid.addEventListener('mouseover', (e) => { const b = e.target.closest && e.target.closest('.mp-tile'); if (b) show(b.dataset.code); });
  grid.addEventListener('focusin', (e) => { const b = e.target.closest && e.target.closest('.mp-tile'); if (b) show(b.dataset.code); });
  // A tile opens that member state's page when the page exists (opts.go), otherwise its country guide.
  grid.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.mp-tile');
    if (!b) return;
    if (opts.go) opts.go(`country-${b.dataset.code.toLowerCase()}`); else if (opts.openCountry) opts.openCountry(b.dataset.code);
  });
}

function initHome(opts) {
  Promise.resolve().then(() => opts.recentChanges(5)).then(renderRecent).catch(() => renderRecent([]));
}

// Top navigation: hover (mouse), click, tap and keyboard all open the section menus.
function initNav(go) {
  const nav = $('mainnav');
  if (!nav) return;
  const items = [...nav.querySelectorAll('.navitem')].filter((li) => li.querySelector('.navmenu'));
  const toggle = $('navtoggle'), list = $('navlist');
  const mq = window.matchMedia ? window.matchMedia('(max-width: 960px)') : { matches: false };
  const btn = (li) => li.querySelector('.navbtn');
  const entries = (li) => [...li.querySelectorAll('.menuitem')];
  const timers = new Map();
  const setOpen = (li, on, byHover) => {
    clearTimeout(timers.get(li));
    li.classList.toggle('open', on);
    li.dataset.by = on && byHover ? 'hover' : '';
    if (!mq.matches) btn(li).setAttribute('aria-expanded', String(on));
  };
  const closeAll = (except) => items.forEach((li) => { if (li !== except) setOpen(li, false); });
  const closeList = () => { list.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.textContent = 'Menu'; };
  const applyMode = () => {
    closeAll(); closeList();
    items.forEach((li) => {
      if (mq.matches) { btn(li).tabIndex = -1; btn(li).setAttribute('aria-expanded', 'true'); }
      else { btn(li).removeAttribute('tabindex'); btn(li).setAttribute('aria-expanded', 'false'); }
    });
  };
  applyMode();
  if (mq.addEventListener) mq.addEventListener('change', applyMode);

  items.forEach((li, i) => {
    const b = btn(li);
    li.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse' || mq.matches) return;
      clearTimeout(timers.get(li));
      closeAll(li);
      if (!li.classList.contains('open')) setOpen(li, true, true);
    });
    li.addEventListener('pointerleave', (e) => {
      if (e.pointerType !== 'mouse' || mq.matches) return;
      timers.set(li, setTimeout(() => { if (li.dataset.by === 'hover') setOpen(li, false); }, 180));
    });
    b.addEventListener('click', () => {
      if (mq.matches) return;
      if (li.classList.contains('open') && li.dataset.by === 'hover') { li.dataset.by = ''; return; }
      const on = !li.classList.contains('open');
      closeAll(li);
      setOpen(li, on, false);
    });
    b.addEventListener('keydown', (e) => {
      if (mq.matches) return;
      if (e.key === 'ArrowDown') { e.preventDefault(); closeAll(li); setOpen(li, true, false); entries(li)[0].focus(); }
      else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        e.preventDefault();
        const next = items[(i + (e.key === 'ArrowRight' ? 1 : items.length - 1)) % items.length];
        btn(next).focus();
      }
    });
    entries(li).forEach((a, j, all) => {
      a.addEventListener('keydown', (e) => {
        const to = { ArrowDown: all[j + 1] || all[0], ArrowUp: all[j - 1] || all[all.length - 1], Home: all[0], End: all[all.length - 1] }[e.key];
        if (to) { e.preventDefault(); to.focus(); }
      });
      a.addEventListener('click', (e) => { e.preventDefault(); closeAll(); closeList(); go(a.dataset.route, a.dataset.focus); });
    });
    li.addEventListener('focusout', (e) => { if (!mq.matches && !li.contains(e.relatedTarget)) setOpen(li, false); });
  });

  // Single-link items close the phone menu when chosen (the router handles the navigation).
  nav.querySelectorAll('.navlink').forEach((a) => a.addEventListener('click', () => { closeAll(); closeList(); }));
  toggle.addEventListener('click', () => {
    const on = !list.classList.contains('open');
    list.classList.toggle('open', on);
    toggle.setAttribute('aria-expanded', String(on));
    toggle.textContent = on ? 'Close' : 'Menu';
  });
  document.addEventListener('click', (e) => { if (!nav.contains(e.target)) { closeAll(); closeList(); } });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const open = items.find((li) => li.classList.contains('open'));
    if (open) { const b = btn(open); closeAll(); b.focus(); }
    else if (list.classList.contains('open')) { closeList(); toggle.focus(); }
  });
}

// The browser tab title for each view; the member-state page sets its own.
const VIEW_TITLES = { home: 'ViDA timeline', einvoicing: 'Country guide', compare: 'Compare countries', oss: 'OSS and IOSS guide', 'platform-economy': 'Platform economy',
  legal: 'Legal library', 'law-compare': 'Compare EU and national law', countries: 'Member states', country: 'Member states', 'whats-new': "What's new", 'how-we-check': 'How we check', glossary: 'Glossary' };
const viewTitle = (route) => `${VIEW_TITLES[route] || 'ViDA timeline'} · ViDA Guide`;

// opts: { run(noScroll): renders the current e-invoicing selection, skipDefault(): true when the hash names a scenario that is rendered elsewhere,
//         legal(hash): scrolls the legal view to the card named by the hash, glossary(hash): scrolls to the term named by the hash }
// Returns { go, show, start }. Call start() after the selects are filled (and again after each sign-in).
function initRouter(opts) {
  const o = opts || {};
  let current = null, started = false;
  document.querySelectorAll('.viewfoot').forEach((el) => { el.textContent = `Content last checked on 17 November 2026. Maintained by ${MAINTAINER}.`; });

  const show = (route) => {
    const changed = route !== current;
    current = route;
    ROUTES.forEach((r) => { const v = $(VIEW_IDS[r]); if (v) v.hidden = r !== route; });
    try { document.title = viewTitle(route); } catch (e) { /* title not settable */ }
    document.querySelectorAll('.navbtn').forEach((b) => {
      if (b.dataset.section === NAV_SECTION[route]) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    });
    if (changed) {
      try { window.scrollTo(0, 0); } catch (e) { /* no scrolling here */ }
      if (viewHooks[route]) viewHooks[route]();
      if (route === 'einvoicing' && o.run && !$('result').innerHTML.trim() && !(o.skipDefault && o.skipDefault())) o.run(true);
    }
    // The legal view reads the full hash each time (legal-nl, legal-nl-deadline), so it runs even when the view did not change.
    if (route === 'legal' && o.legal) o.legal(location.hash);
    if (route === 'country' && o.country) o.country(location.hash);
    if (route === 'glossary' && o.glossary) o.glossary(location.hash);
  };
  const go = (route, focusId) => {
    const r = String(route);
    const view = r === 'country' ? 'countries' : ROUTES.includes(r) ? r : /^legal-[a-z0-9]+(-[a-z0-9]+)*$/.test(r) ? 'legal' : /^country-[a-z]{2}$/.test(r) ? 'country' : GLOSSARY_HASH.test(r) ? 'glossary' : null;
    if (!view) return;
    try { if (location.hash !== `#${route}`) location.hash = route; } catch (e) { /* hash not settable here */ }
    show(view);
    const el = focusId && $(focusId);
    if (el) el.focus();
  };
  document.querySelectorAll('[data-route]:not(.menuitem)').forEach((el) => {
    el.addEventListener('click', (e) => { e.preventDefault(); go(el.dataset.route, el.dataset.focus); });
  });
  initNav(go);
  const skip = document.querySelector('[data-skip]');
  if (skip) skip.addEventListener('click', (e) => {
    e.preventDefault();
    const view = $(VIEW_IDS[current]) || $('app');
    const target = view && (view.querySelector('h1') || view);
    if (target) { if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1'); target.focus(); }
  });
  window.addEventListener('hashchange', () => { if (started) show(routeFromHash(location.hash)); });
  return { go, show, start() { started = true; current = null; show(routeFromHash(location.hash)); } };
}

if (typeof module !== 'undefined') module.exports = { encodeSel, decodeSel, summaryText, ossNeeds, routeFromHash, legalTarget, mapHtml, MAP_POS, viewTitle };
