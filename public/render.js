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
const MAINTAINER = 'ViDA Updates';
const REVIEW_NOTE = 'Anything marked "Not yet checked" has no saved check against an official source yet. Checks so far rest on search extracts of official pages.';
// COO audit 1: one marker for anything shown without a saved check against an official source.
const UC = 'Not yet checked';
const ucTag = (label) => `<span class="uc">${esc(label || UC)}</span>`;
// "<marker> <what>": a line naming what is not yet checked.
const ucLine = (what) => `<p class="uc-line">${ucTag()} <span>${esc(what)}</span></p>`;
const ucIf = (verified, label) => (verified === true ? '' : ` ${ucTag(label)}`);
// Pure: what the profile date stands for. drafted: the profile's lastReviewed (the date it was drafted or last edited,
// not a check); statusChecked: the date Growth checked the B2B status, or null; type: 'O' when Growth opened the official
// page itself, otherwise the check rests on a search extract. dates: { datesChecked, checkType, checkDate } from the profile:
// when the B2B status and every key date are checked, the stamp says so, with the evidence of all of them together.
const evidence = (t) => (t === 'O' ? '' : t === 'mixed' ? ' (partly from search extracts)' : ' (search extract)');
function profileStamp(drafted, statusChecked, long, type, dates) {
  const d = drafted ? `Profile drafted ${fmtDate(drafted, long)}` : 'Initial draft';
  if (!statusChecked) return `${d} · official B2B status not yet checked`;
  if (dates && dates.datesChecked) return `${d} · official B2B status and key dates checked ${fmtDate(dates.checkDate || statusChecked, long)}${evidence(dates.checkType)}`;
  return `${d} · official B2B status checked ${fmtDate(statusChecked, long)}${evidence(type === 'O' ? 'O' : 'S')}`;
}
const CHECK_KEY = 'vida-checks';
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const longDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || ''); return m ? `${+m[3]} ${MONTH_NAMES[+m[2] - 1]} ${m[1]}` : 'No set date'; };
// Pure: one date style for the UI. "17 Nov 2026" in tables and facts, "17 November 2026" (long) in sentences.
// Anything that is not an ISO date is returned unchanged, so free text such as "Initial draft" still shows.
function fmtDate(iso, long) {
  const s = iso == null ? '' : String(iso);
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m || +m[2] < 1 || +m[2] > 12) return s;
  const month = MONTH_NAMES[+m[2] - 1];
  return `${+m[3]} ${long ? month : month.slice(0, 3)} ${m[1]}`;
}

// Pure: the latest review date found in the loaded data, as an ISO date, or null. data: { timeline, legal, glossary, hub }.
// Every `checked` or `statusChecked` value that is an ISO date counts (timeline steps, legal rows, glossary terms, profile
// status checks). A profile's lastReviewed is the date it was drafted, not a check, so it does not count (COO audit 1).
function latestChecked(data) {
  let best = null;
  const seen = new Set();
  const walk = (v, depth) => {
    if (!v || typeof v !== 'object' || depth > 8 || seen.has(v)) return;
    seen.add(v);
    if (Array.isArray(v)) { v.forEach((x) => walk(x, depth + 1)); return; }
    Object.keys(v).forEach((k) => {
      const x = v[k];
      if ((k === 'checked' || k === 'statusChecked') && typeof x === 'string') {
        const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(x);
        if (m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31 && (!best || x > best)) best = x;
      } else walk(x, depth + 1);
    });
  };
  const d = data || {};
  ['timeline', 'legal', 'glossary', 'hub'].forEach((k) => walk(d[k], 0));
  return best;
}
// The view footer line, from latestChecked(); set once by initRouter and reused by the OSS result.
let contentChecked = null;
const footLine = (iso) => (iso ? `Content last checked on ${fmtDate(iso)}. Maintained by ${MAINTAINER}.` : `Maintained by ${MAINTAINER}.`);

// Pure: what to tell the reader when the clipboard is refused and the text is shown selected instead.
// nav: { userAgent, platform, maxTouchPoints, userAgentData } (navigator, or a stand-in in tests).
// iPadOS reports itself as a Mac, so a "Mac" with a touch screen counts as a tablet.
function copyHint(nav) {
  const n = nav || {};
  const ua = String(n.userAgent || '');
  const platform = String((n.userAgentData && n.userAgentData.platform) || n.platform || '');
  const touchPoints = Number(n.maxTouchPoints) || 0;
  const mobile = !!(n.userAgentData && n.userAgentData.mobile) || /Android|iPhone|iPad|iPod|Mobile|Silk|Kindle/i.test(ua);
  const mac = /Mac/i.test(platform) || /Macintosh|Mac OS X/i.test(ua);
  if (mobile || (mac && touchPoints > 1)) return 'Tap and hold the text, then choose Copy';
  if (mac) return 'Press Cmd+C to copy';
  return 'Press Ctrl+C to copy';
}
const copyHintHere = () => { try { return copyHint(typeof navigator !== 'undefined' ? navigator : {}); } catch (e) { return 'Press Ctrl+C to copy'; } };

// The address "Copy link" buttons point at: the published page (static build) or this server.
const shareBase = () => (typeof window !== 'undefined' && window.VIDA_BASE_URL) || (location.origin + location.pathname);

// Copies text. If the clipboard is refused, shows the text in `box`, selects it and tells the reader how to copy it.
async function copyText(text, box, status) {
  try {
    if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
    await navigator.clipboard.writeText(text);
    status('Copied');
    return true;
  } catch (e) {
    if (box) { box.value = text; box.hidden = false; try { box.focus({ preventScroll: true }); } catch (x) { /* ignore */ } box.select(); }
    status(copyHintHere());
    return false;
  }
}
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
        <span class="ctext">${esc(i.text)}${i.textChecked === false ? ` ${ucTag('Details not yet checked')}` : ''}</span>
        <span class="cmeta">${i.dateVerified === true
    ? `${esc(i.who)} · ${esc(longDate(i.deadline))} · ${esc(i.status)}${i.daysTo != null ? ` · ${esc(i.daysTo)} ${i.daysTo === 1 ? 'day' : 'days'} to go` : ''}`
    : `${esc(i.who)} · ${ucTag('Date not yet checked')}`}</span>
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

// Pure: one sample invoice line. The labels in .ln-k are shown only below 520 px, where each line is
// stacked as the description, then quantity x price, VAT and net (the column headers then sit above as a key).
// Short tag for a line's treatment: goods or services, and no VAT where the customer pays it or the supply is exempt.
const KIND_TAG = { exemptgoods: 'Goods', exemptservices: 'Services', goods: 'Goods', services: 'Services', property: 'Services, property', passenger: 'Passenger transport', event: 'Services, event', restaurant: 'Services, restaurant', hire: 'Services, hire', electronic: 'Services, electronic' };
const CAT_TAG = { E: 'VAT exempt', K: 'exempt intra-Community supply', AE: 'reverse charge' };
const lineTag = (l) => (l.kind ? `${KIND_TAG[l.kind] || l.kind}${CAT_TAG[l.category] ? ` · ${CAT_TAG[l.category]}` : ''}${l.charged && l.taxState ? ` · ${l.taxState} VAT` : ''}` : '');
const invoiceLineHtml = (inv) => (l) => `<tr><td class="ln-d">${esc(l.desc)}${l.kind ? `<span class="ln-kind">${esc(lineTag(l))}</span>` : ''}${l.rateNote && l.rateSource !== 'product' ? `<span class="ln-why">${esc(l.rateNote)}</span>` : ''}</td>`
  + `<td class="r ln-q">${esc(l.qty)} ${esc(l.unit)}</td>`
  + `<td class="r ln-p"><span class="ln-k" aria-hidden="true">× </span>${esc(money(l.price, inv.currency))}</td>`
  + `<td class="r ln-v"><span class="ln-k">VAT </span>${esc(l.rate == null ? inv.rate : l.rate)}%</td>`
  + `<td class="r ln-n"><span class="ln-k">Net </span>${esc(money(l.net, inv.currency))}</td></tr>`;

// Pure: '2 fields missing or wrong, 1 to check.' from the editor's issue list.
const edCount = (issues) => {
  const e = issues.filter((i) => i.level === 'error').length, w = issues.length - e;
  return [e ? `${e} ${e === 1 ? 'field' : 'fields'} missing or wrong` : '', w ? `${w} to check` : ''].filter(Boolean).join(', ') + '.';
};

// Pure: the "VAT treatment by line" card: each line's kind (goods or services), place-of-supply rule, VAT category,
// who pays, articles and caveat. Rules without a Growth record are marked "not yet checked".
const WHO = { none: 'No VAT is charged', supplier: 'The supplier charges the VAT', customer: 'The customer accounts for the VAT' };
function treatmentHtml(inv) {
  const ls = (inv.lines || []).filter((l) => l.treatment);
  if (!ls.length) return '';
  return `<section class="card treat">
    <h3>VAT treatment by line</h3>
    <p class="pm">Each line is treated as goods or services and follows its own place-of-supply rule.${inv.mixedNature ? ' This invoice has both.' : ''} In the editor you can change what a line is.</p>
    <ol class="treat-list">${ls.map((l) => `<li>
      <p class="treat-h"><span class="pn">${esc(l.desc)}</span> <span class="treat-kind">${esc(l.kindName)}${l.kindHow === 'sector' ? ' (from the sector)' : l.kindHow === 'chosen' ? ' (your choice)' : ''}</span></p>
      <p>${esc(l.treatment.rule)}.${l.treatment.verified === true ? '' : ` ${ucTag()}`}</p>
      <p class="pm">${esc(WHO[l.payer] || '')}${l.category === 'S' ? ` · ${esc(l.rate)}%` : ` · no VAT on the invoice (category ${esc(l.category)})`}${l.mention ? ` · invoice wording: “${esc(l.mention)}”` : ''} · ${esc(l.treatment.basis)}</p>
      ${l.treatment.note ? `<p class="pm">${esc(l.treatment.note)}</p>` : ''}
    </li>`).join('')}</ol>
  </section>`;
}

// Pure: a folded section. The section keeps its own markup (and its own first heading, hidden inside the fold).
const fold = (title, hint, inner, open) => (inner ? `<details class="fold"${open ? ' open' : ''}><summary><span class="fold-t">${esc(title)}</span>${hint ? `<span class="fold-h">${esc(hint)}</span>` : ''}</summary>${inner}</details>` : '');

// Pure: the four facts at the top of a result: e-invoicing status, VAT on this invoice, total due and the next
// checked date (only dates with a saved check, in the future of `today`).
const TL_MON = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
function glance(r, today) {
  const inv = r.invoice;
  const charged = (inv.breakdown || []).filter((g) => g.category === 'S' || g.category == null);
  const rates = [...new Set(charged.map((g) => g.rate))].sort((a, b) => a - b);
  const none = (inv.breakdown || []).filter((g) => g.category === 'K' || g.category === 'AE' || g.category === 'E').map((g) => (g.category === 'K' ? 'exempt goods' : g.category === 'E' ? 'VAT exempt' : 'reverse charge'));
  const vat = [rates.length ? `${rates.join('% and ')}%` : '', ...none].filter(Boolean).join(' + ') || '—';
  const now = today || new Date().toISOString().slice(0, 10);
  const iso = (d) => { const m = /^(\d{1,2}) ([A-Z][a-z]{2}) (\d{4})$/.exec(String(d).trim()); return m && Object.hasOwn(TL_MON, m[2]) ? `${m[3]}-${String(TL_MON[m[2]] + 1).padStart(2, '0')}-${m[1].padStart(2, '0')}` : null; };
  const next = (r.timeline || []).filter((t) => t.verified === true && iso(t.date) && iso(t.date) > now).sort((a, b) => (iso(a.date) < iso(b.date) ? -1 : 1))[0] || null;
  return { status: STATUS[r.verdict.status] || r.verdict.status, vat, total: money(inv.gross, inv.currency), next: next ? { date: next.date, text: next.text, scope: next.scope } : null };
}

function render(r, noScroll) {
  const inv = r.invoice, v = r.verdict;
  const num = Object.fromEntries(r.requirements.map((q) => [q.key, q.n]));
  const mk = (key) => (num[key] ? `<button class="mk" data-n="${num[key]}" aria-label="Requirement ${num[key]}">${num[key]}</button>` : '');
  const national = r.requirements.filter((q) => q.scope === 'national');
  const s = r.selection;
  const g = glance(r);
  const productHtml = r.product && r.product.input ? `<section class="card products">
    <h3>Product treatment</h3>
    <p class="pm">Description entered: ${esc(r.product.input)}${r.product.country ? ` · rates for ${esc(r.product.country)}` : ''}</p>
    ${r.product.items && r.product.items.length > 1 ? `<ul class="pitems">${r.product.items.map((it) => `<li><span class="pn">${esc(it.input)}</span><span class="pr">${it.matches.length === 1 ? esc(`${it.matches[0].name}: ${it.matches[0].rateLabel}`) : it.matches.length ? 'More than one category matched' : 'No category matched'}</span></li>`).join('')}</ul>` : ''}
    ${r.product.matches.length ? `<ul>${r.product.matches.map((m) => `<li>
      <span class="pn">${esc(m.name)}</span><span class="pr">${esc(m.rateLabel)}${m.checked === true || /not yet/i.test(m.rateLabel) ? '' : ` ${ucTag()}`}</span>
      ${m.basis ? `<div class="pm">${esc(m.basis)}</div>` : ''}
      ${m.note ? `<div class="pm">${esc(m.note)}${m.noteChecked === false ? ` ${ucTag()}` : ''}</div>` : ''}
      ${m.source ? `<div class="pm"><a href="${esc(m.source.url)}" target="_blank" rel="noopener noreferrer">${esc(m.source.title)}</a></div>` : ''}
    </li>`).join('')}</ul>` : `<p>${esc(r.product.message)}</p>`}
  </section>` : '';

  setResult(`
  <section class="card verdict st-${esc(v.status)}">
    <div class="crumbs">${esc(s.state)} · ${esc(s.sector)} · supplied in ${esc(s.placeOfSupply)} · ${esc(s.customer)}</div>
    <span class="badge">${esc(STATUS[v.status])}</span>
    <h2 id="result-h" tabindex="-1">${esc(v.headline)}</h2>
    ${v.verified === true ? '' : ucLine('This status and headline, against an official source.')}
    <dl class="glance">
      <div><dt>VAT on this invoice</dt><dd>${esc(g.vat)}</dd></div>
      <div><dt>Total due</dt><dd>${esc(g.total)}</dd></div>
      <div><dt>Next date</dt><dd>${g.next ? `${esc(g.next.date)}<span class="gl-sub">${esc(g.next.scope)}</span>` : 'None checked'}</dd></div>
    </dl>
    ${v.details.length ? `<ul class="vd">${v.details.slice(0, 2).map((d, i) => `<li>${esc(d)}${ucIf((v.detailsVerified || [])[i])}</li>`).join('')}</ul>` : ''}
    ${v.details.length > 2 ? `<details class="more"><summary>${v.details.length - 2} more ${v.details.length - 2 === 1 ? 'point' : 'points'}</summary><ul class="vd">${v.details.slice(2).map((d, i) => `<li>${esc(d)}${ucIf((v.detailsVerified || [])[i + 2])}</li>`).join('')}</ul></details>` : ''}
    <details class="more"><summary>Format, channel and notes${r.notes.length ? ` (${r.notes.length})` : ''}</summary>
    <dl class="facts">
      ${v.formats && v.formats.length ? `<div><dt>Format</dt><dd>${v.formats.map(esc).join('<br>')}${ucIf(v.formatsVerified)}</dd></div>` : ''}
      ${v.channel ? `<div><dt>Channel</dt><dd>${esc(v.channel)}${ucIf(v.channelVerified === undefined ? v.formatsVerified : v.channelVerified)}</dd></div>` : ''}
      <div><dt>Profile</dt><dd>${esc(profileStamp(r.lastReviewed, r.statusChecked, false, r.statusType, r))}</dd></div>
      <div><dt>Maintained by</dt><dd>${esc(MAINTAINER)}</dd></div>
    </dl>
    <p class="pm">${esc(REVIEW_NOTE)}</p>
    ${r.notes.map((n, i) => `<p class="note">${esc(n)}${ucIf((r.notesVerified || [])[i])}</p>`).join('')}
    </details>
  </section>

  <div class="tabs" role="tablist">
    <button role="tab" class="tab on" data-tab="visual">Sample invoice</button>
    ${r.xml ? `<button role="tab" class="tab" data-tab="xml">${inv.format === 'peppol' ? 'Peppol file (UBL)' : r.nativeFormat ? 'EN 16931 view (UBL)' : 'Structured file (UBL)'}</button>` : ''}
    <button class="link print" id="print">Print</button>
  </div>

  <div class="split" id="tab-visual">
    <section class="invoice" aria-label="Sample invoice">
      <div class="inv-head">
        <div>
          <div class="inv-title">${inv.docType === 'credit' ? 'CREDIT NOTE' : 'INVOICE'}</div>
          <div class="sample">${inv.edited ? 'Your details: not saved anywhere' : 'Sample: fictitious data'}</div>
        </div>
        <table class="inv-meta">
          <tr><th>${inv.docType === 'credit' ? 'Credit note no.' : 'Invoice no.'}</th><td>${esc(inv.number)} ${mk('number')}</td></tr>
          ${inv.original && inv.original.number ? `<tr><th>Corrects invoice</th><td>${esc(inv.original.number)}${inv.original.issueDate ? ` of ${esc(fmtDate(inv.original.issueDate))}` : ''}</td></tr>` : ''}
          <tr><th>Issue date</th><td>${esc(fmtDate(inv.issueDate))} ${mk('issueDate')}</td></tr>
          <tr><th>Supply date</th><td>${esc(fmtDate(inv.supplyDate))} ${mk('supplyDate')}</td></tr>
          <tr><th>Due date</th><td>${esc(fmtDate(inv.dueDate))}</td></tr>
          ${num.spec ? `<tr><th>Type / currency</th><td>${esc(inv.typeCode || 380)} / ${esc(inv.currency)} ${mk('spec')}</td></tr>` : ''}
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
        <tbody>${inv.lines.map(invoiceLineHtml(inv)).join('')}</tbody>
      </table>
      <table class="totals">
        ${(inv.breakdown || [{ rate: inv.rate, net: inv.net, vat: inv.vat }]).map((g, i) => `<tr><th>Taxable amount${CAT_TAG[g.category] ? `, ${esc(CAT_TAG[g.category])}` : ''} at ${esc(g.rate)}% ${i ? '' : mk('taxable')}</th><td>${money(g.net, inv.currency)}</td></tr>
        <tr><th>VAT${CAT_TAG[g.category] ? `, ${esc(CAT_TAG[g.category])}` : ''} at ${esc(g.rate)}% ${i ? '' : mk('vatAmount')}</th><td>${money(g.vat, inv.currency)}</td></tr>`).join('')}
        ${inv.breakdown && inv.breakdown.length > 1 ? `<tr><th>Total VAT</th><td>${money(inv.vat, inv.currency)}</td></tr>` : ''}
        <tr class="grand"><th>Total due ${mk('totals')}</th><td>${money(inv.gross, inv.currency)}</td></tr>
      </table>
      ${inv.rateVerified === true ? '' : `<p class="inv-note inv-uc">VAT rate ${esc(inv.rate == null ? (inv.lines.filter((l) => !l.rateVerified).map((l) => `${l.rate}%`)[0] || '') : inv.rate)}%: ${ucTag()}</p>`.replace('%%', '%')}
      ${r.check && r.check.issues.length ? `<p class="inv-note inv-uc">${esc(edCount(r.check.issues))} See “Edit the invoice” above.</p>` : ''}
      ${(inv.mentions || (inv.exemptionText ? [inv.exemptionText] : [])).map((m, i) => `<p class="inv-note">${esc(m)} ${i ? '' : mk('exemption')}</p>`).join('')}
      <p class="inv-note">Payment by credit transfer to IBAN ${esc(inv.iban)}, reference ${esc(inv.payRef)} ${mk('payment')}</p>
      ${national.length ? `<div class="inv-national"><h4>National fields</h4>${national.map((q) => `<p>${esc(q.label)}: <strong>${esc(q.value)}</strong> ${mk(q.key)}</p>`).join('')}</div>` : ''}
    </section>

    <section class="reqs" aria-label="Requirements">
      <details class="reqfold"${typeof matchMedia === 'function' && phoneMq().matches ? '' : ' open'}><summary><h3>Requirements on this invoice <span class="reqcount">${r.requirements.length}</span></h3></summary>
      <ol>${r.requirements.map((q) => `
        <li id="req-${q.n}" data-n="${q.n}">
          <span class="n">${q.n}</span>
          <div>
            <div class="rl">${esc(q.label)}${q.verified === false ? ` ${ucTag()}` : ''}</div>
            ${q.local ? `<div class="loc" lang="${esc(r.lang)}">${esc(q.local)}</div>` : ''}
            <div class="rm"><span class="tag t-${esc(q.scope)}">${esc(SCOPE[q.scope])}</span> ${esc(q.basis)} · <code>${esc(q.bt)}</code>${q.verified !== false && q.codeVerified !== true ? ` ${ucTag('Code not yet checked')}` : ''}</div>
            ${q.note ? `<div class="rn">${esc(q.note)}${q.verified !== false && q.noteVerified === false ? ` ${ucTag()}` : ''}</div>` : ''}
          </div>
        </li>`).join('')}</ol>
      <p class="hint">Codes such as BT-1 are the field identifiers in the EN 16931 e-invoice standard. They were checked on 30 November 2026 against the EN 16931-1:2026 semantic model as reproduced in the Spanish B2B specification (Orden HAC/1028/2026); BT-72 against a search extract of the German federal mapping.</p>
      </details>
    </section>
  </div>

  ${r.xml ? `<section id="tab-xml" class="card xml" hidden>
    ${r.nativeFormat ? `<p class="note">${esc(r.nativeFormat)}</p>` : ''}
    ${inv.format === 'peppol'
    ? `<p>Peppol-ready ${inv.docType === 'credit' ? 'credit note' : 'invoice'} in UBL syntax, with the Peppol BIS Billing 3.0 identifiers checked on docs.peppol.eu on 9 December 2026 and the field codes as comments. It has not been run through the official Peppol validator, and country rules (for example NLCIUS or XRechnung) are not applied. Send it through your Peppol access point.</p>`
    : `<p>Illustrative EN 16931 ${inv.docType === 'credit' ? 'credit note' : 'invoice'} in UBL syntax with the field codes as comments. It has not been run through a validator, and national formats (for example FatturaPA or FA(3)) use a different structure.</p>`}
    <p><button type="button" class="secondary" id="xml-dl">Download the XML file</button></p>
    ${ucLine('The comment codes BT-9, BT-10, BG-4, BG-7, BT-106, BT-118, BT-126, BT-131 and BT-151, against EN 16931; the specification identifier shown is the 2017 one, and the 2026 model uses urn:cen.eu:en16931:2026.')}
    <pre><code>${esc(r.xml)}</code></pre>
  </section>` : ''}

  <div class="folds">
  ${fold('VAT treatment by line', `${inv.lines.length} ${inv.lines.length === 1 ? 'line' : 'lines'}${inv.mixedNature ? ', goods and services' : ''}: where each is taxed and who pays`, treatmentHtml(inv))}
  ${fold('Product rates', r.product && r.product.country ? `Rate categories looked up for ${r.product.country}` : '', productHtml)}
  ${fold(`Readiness checklist${r.checklist ? ` for ${s.state}` : ''}`, r.checklist && r.checklist.items ? `${r.checklist.items.length} ${r.checklist.items.length === 1 ? 'step' : 'steps'}, ticks saved in this browser` : '', checklistHtml(r))}
  ${fold(r.rulesTitle || 'National invoicing rules', r.rules.length ? `${r.rules.length} rules` : '', r.rules.length ? `<section class="card">
    <h3>${esc(r.rulesTitle)}</h3>
    ${ucLine('These rules, rates and legal bases, against an official source.')}
    <dl class="rules">${r.rules.map((x) => `<div><dt>${esc(x.title)}</dt><dd>${esc(x.text)}${x.law ? `<span class="law">Basis: ${esc(x.law)}</span>` : ''}</dd></div>`).join('')}</dl>
  </section>` : '')}
  ${fold('Timeline and sources', `${r.timeline.length} dates${r.sources.length ? `, ${r.sources.length} official sources` : ''}`, `<section class="card">
    <h3>Timeline</h3>
    <ul class="timeline">${r.timeline.map((t) => `<li><span class="when">${esc(t.date)}</span><span class="who">${esc(t.scope)}</span><span>${esc(t.text)}${ucIf(t.verified)}</span></li>`).join('')}</ul>
    ${r.sources.length ? `<h3>Sources</h3><ul class="sources">${r.sources.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a></li>`).join('')}</ul>` : ''}
  </section>`)}
  </div>`, true);
  lastResult = r;

  bindChecklist(r);

  // marker <-> requirement highlighting
  const focus = (n, scroll) => {
    document.querySelectorAll('.hl').forEach((el) => el.classList.remove('hl'));
    document.querySelectorAll(`[data-n="${n}"]`).forEach((el) => el.classList.add('hl'));
    if (scroll) $(`req-${n}`).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  // Below 720 px a tapped marker opens a bottom sheet with that requirement instead of jumping down the page.
  document.querySelectorAll('.mk').forEach((b) => {
    b.onclick = () => {
      if (phoneMq().matches) { focus(b.dataset.n, false); openReqSheet(b.dataset.n, b, (n) => focus(n, false)); } else focus(b.dataset.n, true);
    };
  });
  closeReqSheet(false);
  if (typeof glossMark === 'function') glossMark($('result'));
  document.querySelectorAll('.reqs li').forEach((li) => { li.onclick = () => focus(li.dataset.n, false); });
  document.querySelectorAll('.tab').forEach((t) => {
    t.onclick = () => {
      document.querySelectorAll('.tab').forEach((o) => o.classList.toggle('on', o === t));
      $('tab-visual').hidden = t.dataset.tab !== 'visual';
      if ($('tab-xml')) $('tab-xml').hidden = t.dataset.tab !== 'xml';
    };
  });
  $('print').onclick = () => window.print();
  // The file is made in the browser from the text shown; nothing is sent anywhere.
  if ($('xml-dl')) $('xml-dl').onclick = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([r.xml], { type: 'application/xml' }));
    a.download = `${String(r.invoice.number || 'invoice').replace(/[^A-Za-z0-9._-]+/g, '_')}.xml`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  // After "Show requirements": bring the result to the top of the window and move keyboard focus to its heading.
  // preventScroll keeps the focus call from scrolling the heading past the share bar.
  if (!noScroll) {
    let reduce = false;
    try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* no media queries here */ }
    try { $('result').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); } catch (e) { /* no scrolling here */ }
    const head = $('result-h');
    if (head) { try { head.focus({ preventScroll: true }); } catch (e) { head.focus(); } }
  }
}

// ---------- phones: requirement bottom sheet for the sample invoice markers ----------
const phoneMq = () => (typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(max-width: 719px)') : { matches: false });
// Pure: where requirement n sits in the list of requirement numbers, and its neighbours (null at either end).
function reqNeighbors(list, n) {
  const ns = (Array.isArray(list) ? list : []).map(Number);
  const i = ns.indexOf(Number(n));
  if (i < 0) return null;
  return { pos: i + 1, total: ns.length, prev: i > 0 ? ns[i - 1] : null, next: i < ns.length - 1 ? ns[i + 1] : null };
}
let reqSheet = null;
function closeReqSheet(refocus) {
  if (!reqSheet || reqSheet.el.hidden) return;
  const s = reqSheet;
  s.el.hidden = true; s.el.innerHTML = '';
  if (s.owner) { s.owner.setAttribute('aria-expanded', 'false'); if (refocus && s.owner.isConnected) s.owner.focus(); }
  s.owner = null;
}
function openReqSheet(n, marker, onShow) {
  if (!reqSheet) {
    const el = document.createElement('div');
    el.id = 'req-sheet'; el.className = 'p1-sheet req-sheet'; el.hidden = true; el.tabIndex = -1;
    el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'false'); el.setAttribute('aria-labelledby', 'req-sheet-h');
    document.body.appendChild(el);
    reqSheet = { el, owner: null, show: null };
    el.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sheet]');
      if (!b) return;
      e.stopPropagation(); // the content is redrawn, so the outside-click check below would no longer find the button
      if (b.dataset.sheet === 'close') closeReqSheet(true); else reqSheet.show(b.dataset.n, b.dataset.dir);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !el.hidden) { e.preventDefault(); closeReqSheet(true); } });
    document.addEventListener('click', (e) => {
      if (el.hidden || el.contains(e.target) || (e.target.closest && e.target.closest('.mk'))) return;
      closeReqSheet(!(e.target.closest && e.target.closest('a, button, input, select, textarea, [tabindex]')));
    });
    window.addEventListener('hashchange', () => closeReqSheet(false));
  }
  const s = reqSheet;
  s.show = (num, fromNav) => {
    const ns = [...document.querySelectorAll('.reqs li[data-n]')].map((li) => li.dataset.n);
    const nb = reqNeighbors(ns, num), li = $(`req-${num}`);
    if (!nb || !li) return;
    const body = li.querySelector('div');
    s.el.innerHTML = `<div class="gp-head"><p class="gp-term" id="req-sheet-h">Requirement ${esc(num)} <span class="pm">(${nb.pos} of ${nb.total})</span></p><button type="button" class="gp-close" data-sheet="close" aria-label="Close">×</button></div>`
      + `<div class="req-sheet-body">${body ? body.innerHTML : ''}</div>`
      + `<div class="req-sheet-nav"><button type="button" class="secondary" data-sheet="nav" data-dir="prev" data-n="${esc(nb.prev || '')}"${nb.prev ? '' : ' disabled'}>Previous</button>`
      + `<button type="button" class="secondary" data-sheet="nav" data-dir="next" data-n="${esc(nb.next || '')}"${nb.next ? '' : ' disabled'}>Next</button></div>`;
    const mk = document.querySelector(`.invoice .mk[data-n="${num}"]`);
    if (mk && mk !== s.owner) { if (s.owner) s.owner.setAttribute('aria-expanded', 'false'); s.owner = mk; mk.setAttribute('aria-controls', 'req-sheet'); mk.setAttribute('aria-expanded', 'true'); }
    if (onShow) onShow(num);
    if (fromNav) {
      // Keep focus on the button that was used, or on the other one when the end of the list is reached.
      const btns = [...s.el.querySelectorAll('[data-sheet="nav"]')].filter((b) => !b.disabled);
      const keep = btns.find((b) => b.dataset.dir === fromNav) || btns[0];
      if (keep) keep.focus(); else s.el.focus();
    }
  };
  if (s.owner && s.owner !== marker) s.owner.setAttribute('aria-expanded', 'false');
  s.owner = marker;
  marker.setAttribute('aria-controls', 'req-sheet'); marker.setAttribute('aria-expanded', 'true');
  s.el.hidden = false;
  s.show(n, false);
  try { s.el.focus({ preventScroll: true }); } catch (e) { s.el.focus(); }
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
  if (STATUS[v.status]) lines.push(`Status: ${STATUS[v.status]}${v.verified === true ? '' : ' (not yet checked)'}`);
  if (v.headline) lines.push(`Headline: ${v.headline}`);
  if (Array.isArray(v.formats) && v.formats.length) lines.push(`Format: ${v.formats.join('; ')}`);
  if (v.channel) lines.push(`Channel: ${v.channel}`);
  lines.push(profileStamp(res.lastReviewed, res.statusChecked, true, res.statusType, res));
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
  const link = () => `${shareBase()}#${encodeSel(current())}`;
  const status = (t) => { $('sharestatus').textContent = t; };
  const apply = (d) => { for (const k of keys) if (d[k]) $(fields[k]).value = d[k]; };
  const same = (d) => { const c = current(); return keys.every((k) => String(d[k]) === String(c[k])); };

  const fromHash = (initial) => {
    // Other views' hashes (cmp-..., lawcmp-..., legal-...) also split on hyphens: never read parts of them as a scenario.
    if (routeFromHash(location.hash) !== 'einvoicing') return;
    const d = decodeSel(location.hash, opts.allowed);
    if (!keys.every((k) => d[k])) { apply(d); return; }
    if (!initial && lastResult && same(d)) return;
    apply(d);
    opts.run(true);
  };

  // If the clipboard is refused, the text is shown selected with a device-specific instruction (copyHint).
  $('copylink').onclick = () => { $('summarybox').hidden = true; copyText(link(), $('shareurl'), status); };
  $('copysummary').onclick = () => {
    if (!lastResult) return;
    copyText(summaryText(lastResult, $('shareurl').value || link()), $('summarybox'), status);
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
const FLAG = { old: 'Drafted more than 90 days ago', unreviewed: 'Initial draft, not yet source-checked' };
// S: an official source seen only in a search extract (for example the Belgian Chamber bill, CV-BE row 7).
const SOURCE_TYPE = { O: 'Official', S: 'Official (search extract)', P: 'Professional firm' };
let openFullResult = () => {};
const viewHooks = {};

// Pure: the compare state as a hash, "cmp-<sector>-<customer>-<cc>[-<cc>...]" with 2 to 4 lower-case country codes.
function encodeCmp(sel) {
  const s = sel || {};
  return ['cmp', s.sector, s.customer].concat(Array.isArray(s.codes) ? s.codes : []).map((x) => String(x == null ? '' : x).toLowerCase()).join('-');
}

// Pure: reads a compare hash. allowed: { sectors, customers, countries } (ids and codes). Every part must be allowed,
// the codes must be 2 to 4 different member states; otherwise null. Never throws.
function decodeCmp(hash, allowed) {
  try {
    if (typeof hash !== 'string' || hash.length > 64) return null;
    const m = /^#?cmp-([a-z0-9]+(?:-[a-z0-9]+)+)$/.exec(hash.toLowerCase());
    if (!m) return null;
    const parts = m[1].split('-');
    if (parts.length < 4 || parts.length > 6) return null;
    const al = allowed || {};
    const list = (a) => (Array.isArray(a) ? a.map((x) => String(x).toLowerCase()) : []);
    const [sector, customer, ...cc] = parts;
    if (!list(al.sectors).includes(sector) || !list(al.customers).includes(customer)) return null;
    const countries = list(al.countries);
    if (!cc.every((c) => /^[a-z]{2}$/.test(c) && countries.includes(c)) || new Set(cc).size !== cc.length) return null;
    return { sector, customer, codes: cc.map((c) => c.toUpperCase()) };
  } catch (e) { return null; }
}

// Pure: the compare result as a table (wide screens) and as one card per country (phones). Both carry the same rows;
// CSS shows one of them. Status is a coloured pill with its label.
const CMP_ROWS = [
  ['Status', (r) => `<span class="hb-pill cmp-pill mp-${esc(STATUS[r.status] && r.status !== 'unknown' ? r.status : 'unknown')}">${esc(STATUS[r.status] || 'No data')}</span>${ucIf(r.verified)}`],
  ['Headline', (r) => esc(r.headline)],
  ['Format', (r) => (r.formats && r.formats.length ? r.formats.map(esc).join('<br>') : 'None')],
  ['Channel', (r) => esc(r.channel || 'None')],
  ['Next milestone', (r) => esc(r.nextText || 'No later dated step')],
  ['Depth', (r) => (r.depth === 'standard' ? 'Standard profile' : 'Full profile')],
  ['Profile', (r) => `${esc(profileStamp(r.lastReviewed, r.statusChecked, false, r.statusType, r))}${FLAG[r.flag] ? ` <span class="flag">${esc(FLAG[r.flag])}</span>` : ''}`],
  ['Sources', (r) => (r.sourceCount === 1 ? '1 source' : `${esc(r.sourceCount)} sources`)],
];
function cmpMarkup(res, caption) {
  const rows = (res && Array.isArray(res.rows)) ? res.rows : [];
  const none = '<span class="pm">No data</span>';
  const val = (r, fn) => (r.ok ? fn(r) : none);
  const openBtn = (r) => `<button type="button" class="link" data-open="${esc(r.code)}">Open full result</button>`;
  const table = `
    <caption>${esc(caption || '')}</caption>
    <thead><tr><td></td>${rows.map((r) => `<th scope="col"><div class="cn">${esc(r.name)}</div>${openBtn(r)}</th>`).join('')}</tr></thead>
    <tbody>${CMP_ROWS.map(([label, fn]) => `<tr${label === 'Status' ? ' class="cmp-strow"' : ''}><th scope="row">${esc(label)}</th>${rows.map((r) => `<td>${val(r, fn)}</td>`).join('')}</tr>`).join('')}</tbody>`;
  const cards = rows.map((r) => `<article class="cmpcard"><h3 class="cmpcard-h">${esc(r.name)}</h3>`
    + `<dl class="cmpcard-dl">${CMP_ROWS.map(([label, fn]) => `<div><dt>${esc(label)}</dt><dd>${val(r, fn)}</dd></div>`).join('')}</dl>`
    + `${openBtn(r)}</article>`).join('');
  return { table, cards };
}

// sel: { sector, customer, codes } of the comparison that produced `result`; "Open full result" carries it to the guide.
let lastCmpSel = null;
function renderCompare(result, sel) {
  const res = result || {};
  $('cmperr').textContent = res.error ? String(res.error) : '';
  const bar = $('cmpshare');
  if (res.error || !Array.isArray(res.rows)) {
    $('cmptable').innerHTML = ''; $('cmplog').innerHTML = '';
    if ($('cmpcards')) $('cmpcards').innerHTML = '';
    if (bar) bar.hidden = true;
    return;
  }
  lastCmpSel = sel || null;
  const sectorName = $('cmp-sector').selectedOptions[0] ? $('cmp-sector').selectedOptions[0].textContent : '';
  const customerName = $('cmp-customer').selectedOptions[0] ? $('cmp-customer').selectedOptions[0].textContent : '';
  const m = cmpMarkup(res, [sectorName, customerName].filter(Boolean).join(' · '));
  $('cmptable').innerHTML = m.table;
  if ($('cmpcards')) $('cmpcards').innerHTML = m.cards;
  document.querySelectorAll('#cmptable [data-open], #cmpcards [data-open]').forEach((b) => { b.onclick = () => openFullResult(b.dataset.open); });
  if (bar) { bar.hidden = false; $('cmpstatus').textContent = ''; $('cmpurl').hidden = true; }
  const log = res.log || [];
  $('cmplog').innerHTML = log.length
    ? log.map((c) => `<li><span class="when">${esc(fmtDate(c.date))}</span><span class="who">${esc(c.country)}</span><span>${esc(c.summary)} <span class="stype" title="Source type">${esc(SOURCE_TYPE[c.type] || '')}</span>${ucIf(c.verified)}</span></li>`).join('')
    : '<li>No dated changes recorded for these countries.</li>';
}

// opts: { countries: [{code, name}], compare(sel, codes) -> result or promise, open(code) }
// The compare state lives in the hash (#cmp-wholesale-b2b-de-nl-fr): opening such a link fills the selects and runs the comparison.
function initCompare(opts) {
  const ids = ['cmp1', 'cmp2', 'cmp3', 'cmp4'];
  const all = opts.countries.map((c) => `<option value="${esc(c.code)}">${esc(c.name)}</option>`).join('');
  ids.forEach((id, i) => { $(id).innerHTML = (i >= 2 ? '<option value="">None</option>' : '') + all; });
  $('cmp3').value = ''; $('cmp4').value = '';
  // "Open full result" opens the country guide with the sector and customer that were compared.
  openFullResult = (code) => {
    if (lastCmpSel) { $('sector').value = lastCmpSel.sector; $('customer').value = lastCmpSel.customer; }
    opts.open(code);
  };
  // The compare view has its own sector and customer selects, preset from the e-invoicing ones each time it opens.
  $('cmp-sector').innerHTML = $('sector').innerHTML;
  $('cmp-customer').innerHTML = $('customer').innerHTML;
  $('cmp-sector').value = 'wholesale'; $('cmp-customer').value = 'b2b';
  const values = (id) => [...$(id).options].map((o) => o.value).filter(Boolean);
  const allowed = () => ({ sectors: values('cmp-sector'), customers: values('cmp-customer'), countries: opts.countries.map((c) => c.code) });
  let applied = null;

  const run = async () => {
    const codes = [...new Set(ids.map((id) => $(id).value).filter(Boolean))];
    if (codes.length < 2) return renderCompare({ error: 'Choose at least two different member states.' });
    const sel = { sector: $('cmp-sector').value, customer: $('cmp-customer').value, codes };
    try {
      renderCompare(await opts.compare({ state: codes[0], sector: sel.sector, customer: sel.customer, description: '' }, codes), sel);
    } catch (e) { return renderCompare({ error: e.message || 'Something went wrong.' }); }
    applied = encodeCmp(sel);
    try { if (location.hash !== `#${applied}`) location.hash = applied; } catch (e) { /* hash not settable here */ }
  };
  // Returns true when the hash is a valid comparison (already shown or now being run).
  const fromHash = () => {
    const d = decodeCmp(location.hash, allowed());
    if (!d) return false;
    if (encodeCmp(d) === applied) return true;
    applied = encodeCmp(d);
    $('cmp-sector').value = d.sector; $('cmp-customer').value = d.customer;
    ids.forEach((id, i) => { $(id).value = d.codes[i] || ''; });
    run();
    return true;
  };
  viewHooks.compare = () => {
    if (fromHash()) return;
    $('cmp-sector').value = $('sector').value;
    $('cmp-customer').value = $('customer').value;
    $('cmp1').value = $('state').value;
    if ($('cmp2').value === $('cmp1').value) $('cmp2').value = [...$('cmp2').options].find((o) => o.value && o.value !== $('cmp1').value).value;
  };
  window.addEventListener('hashchange', () => { if (routeFromHash(location.hash) === 'compare') fromHash(); });
  $('cmprun').onclick = run;
  const status = (t) => { $('cmpstatus').textContent = t; };
  if ($('cmpcopy')) $('cmpcopy').onclick = () => { if (lastCmpSel) copyText(`${shareBase()}#${encodeCmp(lastCmpSel)}`, $('cmpurl'), status); };
}

// ---------- OSS and IOSS guide ----------
const OSS_ROWS = [['regime', 'Scheme'], ['who', 'Who accounts for the VAT'], ['register', 'Registration'], ['ret', 'Return and payment'], ['invoice', 'Invoice'], ['rate', 'Rate']];
const OSS_BADGE = { 'In force': 'ok', Upcoming: 'info', Proposed: 'warn' };
// What was done with each portal address (growth-verification-4 batch 4).
const OSS_PORTAL_NOTE = {
  O: 'The maintainer opened this page on 30 November 2026.',
  S: 'This exact address was seen in an official search result on 30 November 2026; the page itself was not opened.',
  none: 'Copied from the tax authority\'s pages as found in search results. The maintainer has not opened it or seen this exact address in a result. Check it before relying on it.',
};

function ossOutcomeHtml(o) {
  const rows = OSS_ROWS.map(([k, label]) => `<div data-row="${k}"><dt>${esc(label)}</dt><dd>${esc(o[k])}</dd></div>`).join('');
  const notes = (o.notes || []).length ? `<ul class="oss-notes">${o.notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : '';
  const sources = (o.sources || []).map((s) => `<p class="oss-src">Source: ${esc(s)}</p>`).join('');
  let portal = '';
  if (o.portal) {
    portal = o.portal.url
      ? `<p class="oss-portal">Official page of the tax authority (${esc(o.portal.name)}): <code>${esc(o.portal.url)}</code>${o.portal.checkType ? '' : ` ${ucTag()}`}</p><p class="oss-fn">${esc(OSS_PORTAL_NOTE[o.portal.checkType] || OSS_PORTAL_NOTE.none)}</p>`
      : `<p class="oss-portal">No official page address has been found yet for ${esc(o.portal.name)}.</p>`;
  }
  const uc = o.verified === true ? '' : ucLine('The scheme, return dates, limits and periods in this answer, against an official source.');
  return `<article class="oss-outcome">${uc}<dl class="oss-rows">${rows}</dl>${notes}${sources}${portal}</article>`;
}

function renderOss(result) {
  const res = result || {};
  $('oss-err').textContent = res.error ? String(res.error) : '';
  if (res.error || !Array.isArray(res.outcomes)) { $('oss-result').innerHTML = ''; return; }
  const lead = (res.notes || []).map((n) => `<p class="oss-lead">${esc(n)}</p>`).join('');
  const upcoming = (res.upcoming || []).map((u) => `<li><div class="oss-when"><span class="oss-date">${esc(u.date)}</span> <span class="badge oss-st-${OSS_BADGE[u.status] || 'info'}">${esc(u.status)}</span></div><p>${esc(u.text)}</p><p class="oss-src">Source: ${esc(u.source)}</p></li>`).join('');
  $('oss-result').innerHTML = `${lead}${res.outcomes.map(ossOutcomeHtml).join('')}
    <section class="card oss-upcoming"><h3>Upcoming changes</h3><ul>${upcoming}</ul></section>
    <p class="oss-foot">${esc(footLine(contentChecked))} National deadlines for other cases, penalties, opt-in periods and reduced rates are not covered yet.</p>`;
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
  initOssStepper();
}

// Pure: the stepper's position among `count` questions, clamped, with whether it is the first or the last one.
function ossStepView(count, index) {
  const n = Math.max(0, Math.floor(Number(count)) || 0);
  const i = n ? Math.min(n - 1, Math.max(0, Math.floor(Number(index)) || 0)) : 0;
  return { index: i, first: i === 0, last: n === 0 || i === n - 1, count: n };
}

// Below 720 px the OSS questions become a stepper: one question at a time with Back and Next, and a summary of the
// answers so far. It shows and hides the same labels and selects, so the questions' own logic (sync) is unchanged.
function initOssStepper() {
  const box = document.querySelector('#oss .osssel'), steps = $('oss-steps'), run = $('oss-run');
  if (!box || !steps || !run) return;
  const mq = phoneMq();
  let at = 0;
  const questions = () => [...box.querySelectorAll(':scope > label')].filter((l) => !l.hidden);
  const qText = (l) => String((l.childNodes[0] && l.childNodes[0].textContent) || '').trim();
  const draw = (focus) => {
    const on = !!mq.matches;
    box.classList.toggle('oss-stepper', on);
    steps.hidden = !on;
    if (!on) { box.querySelectorAll('.oss-off').forEach((el) => el.classList.remove('oss-off')); return; }
    const qs = questions();
    const v = ossStepView(qs.length, at);
    at = v.index;
    qs.forEach((l, i) => l.classList.toggle('oss-off', i !== at));
    $('oss-stepno').textContent = `Question ${at + 1} of ${qs.length}`;
    $('oss-back').hidden = v.first;
    $('oss-next').hidden = v.last;
    run.classList.toggle('oss-off', !v.last);
    $('oss-sum').innerHTML = qs.slice(0, at).map((l) => {
      const sel = l.querySelector('select');
      const opt = sel && sel.selectedOptions[0];
      return `<div><dt>${esc(qText(l))}</dt><dd>${esc(opt ? opt.textContent : '')}</dd></div>`;
    }).join('') || '<div><dd>None yet.</dd></div>';
    if (focus) { const sel = qs[at] && qs[at].querySelector('select'); if (sel) sel.focus(); else if (v.last) run.focus(); }
  };
  box.addEventListener('change', () => draw(false));
  $('oss-next').addEventListener('click', () => { at += 1; draw(true); });
  $('oss-back').addEventListener('click', () => { at -= 1; draw(true); });
  if (mq.addEventListener) mq.addEventListener('change', () => draw(false));
  draw(false);
}


// ---------- views, routing and navigation ----------
// The four role starting points share one view (view-roles); each has its own hash.
const ROLE_ROUTES = ['for-advisers', 'for-in-house', 'for-software', 'for-platforms'];
const ROUTES = ['home', 'einvoicing', 'compare', 'oss', 'platform-economy', 'legal', 'law-compare', 'countries', 'country', 'whats-new', 'how-we-check', 'glossary', 'privacy', 'legal-notice', 'pro', 'checker', 'readiness', 'for-accountants'].concat(ROLE_ROUTES);
const VIEW_IDS = Object.assign({ home: 'view-home', einvoicing: 'view-einvoicing', compare: 'view-compare', oss: 'view-oss', 'platform-economy': 'view-platform', legal: 'view-legal', 'law-compare': 'view-lawcompare', countries: 'view-countries', country: 'view-country', 'whats-new': 'view-updates', 'how-we-check': 'view-method', glossary: 'view-glossary', privacy: 'view-privacy', 'legal-notice': 'view-legal-notice', pro: 'view-pro', checker: 'view-checker', readiness: 'view-readiness', 'for-accountants': 'view-accountants' },
  Object.fromEntries(ROLE_ROUTES.map((r) => [r, 'view-roles'])));
const NAV_SECTION = Object.assign({ home: 'timeline', einvoicing: 'einvoicing', compare: 'einvoicing', oss: 'oss', 'platform-economy': 'platform', legal: 'legal', 'law-compare': 'legal', countries: 'countries', country: 'countries', 'whats-new': 'timeline', 'how-we-check': '', glossary: 'legal', privacy: '', 'legal-notice': '', pro: '', checker: 'einvoicing', readiness: 'einvoicing', 'for-accountants': '' },
  Object.fromEntries(ROLE_ROUTES.map((r) => [r, ''])));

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
    // Shared states of compare (cmp-...) and law compare (lawcmp-...) come first: they also split on hyphens
    // and would otherwise be read as a scenario. Their parts are checked by decodeCmp and LG.decodeLawCmp.
    if (/^cmp-[a-z0-9-]+$/.test(h)) return 'compare';
    if (/^lawcmp-[a-z0-9-]+$/.test(h)) return 'law-compare';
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
    ? items.map((c) => `<li><span class="when">${esc(c.date)}</span><span class="who">${esc(c.country)}</span><span>${esc(c.summary)} <span class="stype" title="Source type">${esc(SOURCE_TYPE[c.type] || '')}</span>${ucIf(c.verified)}</span></li>`).join('')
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
    // A status without a saved check carries a dotted ring and says so (COO audit 1, R6).
    const uc = c.verified === false;
    return `<button type="button" class="mp-tile mp-c${col} mp-r${row} mp-${esc(st.id)}${uc ? ' mp-uc' : ''}" data-code="${esc(c.code)}" aria-label="${esc(c.name)}, B2B e-invoicing: ${esc(st.label.toLowerCase())}${uc ? ', not yet checked against an official source' : ''}. Open the member state page"><span class="mp-code">${esc(c.code)}</span><span class="mp-glyph" aria-hidden="true">${st.glyph}</span>${uc ? '<span class="mp-ucmark" aria-hidden="true">?</span>' : ''}</button>`;
  }).join('');
  const unchecked = (data || []).filter((c) => MAP_POS[c.code] && c.verified === false).length;
  const counts = {};
  (data || []).forEach((c) => { counts[c.status] = (counts[c.status] || 0) + 1; });
  const legend = MAP_STATUS.map((m) => `<li class="mp-key mp-${m.id}"><span class="mp-swatch" aria-hidden="true">${m.glyph}</span>${esc(m.label)} <strong>${counts[m.id] || 0}</strong></li>`).join('')
    + (unchecked ? `<li class="mp-key mp-ukey"><span class="mp-ucmark" aria-hidden="true">?</span>Status not yet checked against an official source <strong>${unchecked}</strong></li>` : '');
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
  const show = (code) => { const c = byCode[code]; if (c && cap) cap.textContent = `${c.headline ? `${c.name}: ${c.headline}` : c.name}${c.verified === false ? ' (B2B status not yet checked against an official source)' : ''}`; };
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
  legal: 'Legal library', 'law-compare': 'Compare EU and national law', countries: 'Member states', country: 'Member states', 'whats-new': "What's new", 'how-we-check': 'How we check', glossary: 'Glossary',
  privacy: 'Privacy', 'legal-notice': 'Legal notice', pro: 'ViDA Updates Pro', checker: 'Invoice checker', readiness: 'Readiness check', 'for-accountants': 'For accountants', 'for-advisers': 'For tax advisers', 'for-in-house': 'For in-house tax teams', 'for-software': 'For software vendors', 'for-platforms': 'For platform operators' };
const viewTitle = (route) => `${VIEW_TITLES[route] || 'ViDA timeline'} · ViDA Updates`;

// opts: { lastChecked: ISO date for the view footers (latestChecked()), run(noScroll): renders the current e-invoicing selection, skipDefault(): true when the hash names a scenario that is rendered elsewhere,
//         legal(hash): scrolls the legal view to the card named by the hash, glossary(hash): scrolls to the term named by the hash }
// Returns { go, show, start }. Call start() after the selects are filled (and again after each sign-in).
function initRouter(opts) {
  const o = opts || {};
  let current = null, started = false;
  contentChecked = o.lastChecked || null;
  document.querySelectorAll('.viewfoot').forEach((el) => { el.textContent = footLine(contentChecked); });

  const show = (route) => {
    const changed = route !== current;
    current = route;
    // Several routes can share a view (the role pages), so each view is shown when it belongs to the route.
    new Set(Object.values(VIEW_IDS)).forEach((id) => { const v = $(id); if (v) v.hidden = id !== VIEW_IDS[route]; });
    try { document.title = viewTitle(route); } catch (e) { /* title not settable */ }
    document.body.dataset.view = route; // lets the header hide its search box where the page has its own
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

if (typeof module !== 'undefined') module.exports = { glance, fold, treatmentHtml, lineTag, edCount, latestChecked, footLine, profileStamp, encodeSel, decodeSel, summaryText, ossNeeds, routeFromHash, legalTarget, mapHtml, MAP_POS, fmtDate, copyHint, invoiceLineHtml, encodeCmp, decodeCmp, cmpMarkup, viewTitle, reqNeighbors, ossStepView, ROUTES, VIEW_IDS, NAV_SECTION, ROLE_ROUTES };
