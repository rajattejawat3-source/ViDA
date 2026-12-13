// Invoice checker view: reads the text (typed, pasted or opened from a file) and shows what check() finds. Nothing leaves the page.
function initChecker(opts) {
  const o = opts || {};
  const run = $('chk-run'); if (!run) return;
  const level = { error: 'Fix', warning: 'Look at' };
  const money = (v, c) => (v == null ? 'not stated' : `${Number(v).toFixed(2)} ${c || ''}`.trim());
  function show(text) {
    const r = o.check(text);
    if (!r.ok) { $('chk-out').innerHTML = `<p class="err" role="alert">${esc(r.error)}</p>`; return; }
    const s = r.summary, errs = r.issues.filter((i) => i.level === 'error'), warns = r.issues.filter((i) => i.level === 'warning');
    const head = errs.length ? `${errs.length} problem${errs.length === 1 ? '' : 's'} to fix${warns.length ? `, ${warns.length} to look at` : ''}.`
      : warns.length ? `No errors found in these checks; ${warns.length} point${warns.length === 1 ? '' : 's'} to look at.` : 'No problems found in these checks.';
    $('chk-out').innerHTML = `<div class="chk-sum"><strong>${esc(s.type)} ${esc(s.number || '(no number)')}</strong>, ${esc(s.issueDate || 'no date')} · ${esc(s.format)}<br>
      ${esc(s.seller.name || 'Supplier not named')} (${esc(s.seller.vatId || 'no VAT number')}) to ${esc(s.buyer.name || 'customer not named')} (${esc(s.buyer.vatId || 'no VAT number')})<br>
      ${s.lines} line${s.lines === 1 ? '' : 's'} · net ${esc(money(s.net, s.currency))} · VAT ${esc(money(s.vat, s.currency))} · total ${esc(money(s.total, s.currency))}</div>
      <p class="chk-head ${errs.length ? 'bad' : 'good'}">${esc(head)}</p>
      ${r.issues.map((i) => `<div class="issue ${i.level}"><strong>${level[i.level]}:</strong> ${esc(i.message)}</div>`).join('')}
      <p class="chk-note">Only the form of the VAT numbers was checked, not whether they are registered (use VIES for that). This check is not a validation against the official rules.${s.seller.country && o.openCountry ? ` <a href="#country-${esc(String(s.seller.country).toLowerCase())}">Open the guide for ${esc(s.seller.country)}</a>.` : ''}</p>`;
  }
  run.onclick = () => show($('chk-text').value);
  $('chk-clear').onclick = () => { $('chk-text').value = ''; $('chk-out').innerHTML = ''; $('chk-file').value = ''; };
  $('chk-file').onchange = () => {
    const f = $('chk-file').files[0]; if (!f) return;
    if (f.size > 2 * 1024 * 1024) { $('chk-out').innerHTML = '<p class="err" role="alert">The file is larger than 2 MB, which is more than an invoice needs.</p>'; return; }
    const rd = new FileReader();
    rd.onload = () => { $('chk-text').value = String(rd.result); show($('chk-text').value); };
    rd.readAsText(f);
  };
}
if (typeof module !== 'undefined') module.exports = { initChecker };
