// Shared by the server app and the static build.
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const STATUS = { mandatory: 'Mandatory', phased: 'Being phased in', planned: 'Not yet mandatory', voluntary: 'Not mandatory', ondemand: 'Mandatory on request', unknown: 'Not reviewed' };
const SCOPE = { vat: 'VAT Directive', en16931: 'E-invoice standard', national: 'National', vida2030: 'ViDA 2030' };
const money = (n, cur) => `${cur} ${n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

function render(r, noScroll) {
  const inv = r.invoice, v = r.verdict;
  const num = Object.fromEntries(r.requirements.map((q) => [q.key, q.n]));
  const mk = (key) => (num[key] ? `<button class="mk" data-n="${num[key]}" aria-label="Requirement ${num[key]}">${num[key]}</button>` : '');
  const national = r.requirements.filter((q) => q.scope === 'national');
  const s = r.selection;

  $('result').innerHTML = `
  <section class="card verdict st-${esc(v.status)}">
    <div class="crumbs">${esc(s.state)} · ${esc(s.sector)} · supplied in ${esc(s.placeOfSupply)} · ${esc(s.customer)}</div>
    <span class="badge">${esc(STATUS[v.status])}</span>
    <h2>${esc(v.headline)}</h2>
    ${v.details.length ? `<ul>${v.details.map((d) => `<li>${esc(d)}</li>`).join('')}</ul>` : ''}
    <dl class="facts">
      ${v.formats && v.formats.length ? `<div><dt>Format</dt><dd>${v.formats.map(esc).join('<br>')}</dd></div>` : ''}
      ${v.channel ? `<div><dt>Channel</dt><dd>${esc(v.channel)}</dd></div>` : ''}
      <div><dt>Last reviewed</dt><dd>${esc(r.lastReviewed || 'Initial draft, not yet source-checked')}</dd></div>
    </dl>
    ${r.notes.map((n) => `<p class="note">${esc(n)}</p>`).join('')}
  </section>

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
    <dl class="rules">${r.rules.map((x) => `<div><dt>${esc(x.title)}</dt><dd>${esc(x.text)}</dd></div>`).join('')}</dl>
  </section>` : ''}

  <section class="card">
    <h3>Timeline</h3>
    <ul class="timeline">${r.timeline.map((t) => `<li><span class="when">${esc(t.date)}</span><span class="who">${esc(t.scope)}</span><span>${esc(t.text)}</span></li>`).join('')}</ul>
    ${r.sources.length ? `<h3>Sources</h3><ul class="sources">${r.sources.map((x) => `<li><a href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">${esc(x.title)}</a></li>`).join('')}</ul>` : ''}
  </section>`;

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

