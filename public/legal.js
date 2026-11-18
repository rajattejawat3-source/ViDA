// Legal library: pure rendering and filtering helpers, then initLegal() wires them to the page.
// Data comes from src/legal.js. A topic row without `checked` never shows its article text, not even in a tooltip.
const LG = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shortDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ''; };
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : null);
  const SRC = { O: 'Official source', P: 'Professional firm' };
  const INVOICING = ['content', 'deadline', 'simplified', 'einvoice'];

  const icon = (kind) => (kind === 'ok'
    ? '<svg class="lg-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 8.5l3.2 3.2L13 4.5"/></svg>'
    : '<svg class="lg-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true" focusable="false"><circle cx="8" cy="8" r="5.5"/></svg>');

  const topicLabel = (data, key) => ((data.TOPICS || []).find((t) => t.key === key) || {}).label || key;

  // Rows of the article map, in display order. Member states always list the 11 MS_TOPICS; EU instruments list only
  // the topics they have data for. A row is "checked" only when its data carries `checked`.
  function rowList(entry, data) {
    const topics = entry.topics || {};
    const order = (data.TOPICS || []).map((t) => t.key);
    const keys = entry.level === 'eu' ? order.filter((k) => Object.hasOwn(topics, k)) : (data.MS_TOPICS || []);
    return keys.map((key) => {
      const item = Object.hasOwn(topics, key) ? topics[key] : null;
      const checked = !!(item && item.checked);
      return { key, label: topicLabel(data, key), checked, art: checked ? String(item.art == null ? '' : item.art) : '', url: checked ? safeUrl(item.url) : null, date: checked ? item.checked : null };
    });
  }

  const copyBtn = (text, what) => `<button type="button" class="secondary lg-copy" data-copy="${h(text)}" aria-label="Copy citation: ${h(text)}">${h(what || 'Copy citation')}</button>`;

  // One citation block: title, selectable citation, copy button, address.
  function citeHtml(item, label) {
    if (!item) return '';
    const url = safeUrl(item.url);
    const addr = url
      ? `<p class="lg-addr">Official address: <a class="lg-sel lg-url" href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(url)}</a></p>`
      : '<p class="lg-addr">Official address: not yet checked</p>';
    return `<div class="lg-cite">`
      + (label ? `<h5>${h(label)}</h5>` : '')
      + `<p class="lg-title">${h(item.title)}</p>`
      + `<p class="lg-citeline"><span class="lg-sel lg-citetext">${h(item.cite)}</span> ${copyBtn(item.cite)}${item.checked ? '' : ' <span class="lg-tag">Not yet checked</span>'}<span class="lg-copied" role="status" aria-live="polite"></span></p>`
      + `<input class="lg-fallback" readonly hidden aria-label="Citation to copy" value="${h(item.cite)}">`
      + addr
      + (item.note ? `<p class="lg-note">${h(item.note)}</p>` : '')
      + (item.type ? `<p class="lg-src">${h(SRC[item.type] || 'Source type not recorded')}</p>` : '')
      + '</div>';
  }

  function rowHtml(entry, row) {
    const guide = entry.level === 'ms' && INVOICING.includes(row.key)
      ? `<button type="button" class="secondary lg-open" data-open="${h(entry.code)}">Open in the country guide</button>` : '';
    const rid = `lg-${h(entry.id)}-${h(row.key)}`;
    if (!row.checked) {
      return `<tr id="${rid}" data-topic="${h(row.key)}" class="unchecked"><th scope="row">${h(row.label)}</th>`
        + `<td class="lg-art muted">Not yet checked</td>`
        + `<td><span class="lg-badge todo">${icon('todo')}<span>Not yet checked</span></span></td><td>${guide}</td></tr>`;
    }
    return `<tr id="${rid}" data-topic="${h(row.key)}"><th scope="row">${h(row.label)}</th>`
      + `<td class="lg-art"><span class="lg-sel">${h(row.art)}</span>${row.url ? ` <a href="${h(row.url)}" target="_blank" rel="noopener noreferrer">Open the page</a>` : ''}</td>`
      + `<td><span class="lg-badge ok">${icon('ok')}<span>Checked ${h(shortDate(row.date))}</span></span></td><td>${guide}</td></tr>`;
  }

  function cardHtml(entry, data) {
    const code = h(entry.code);
    if (entry.pending) {
      return `<article class="lg-card pending" id="lg-${h(entry.id)}" data-id="${h(entry.id)}"><header class="lg-head"><h3 tabindex="-1">${h(entry.name)} <span class="lg-code">${code}</span></h3><span class="lg-chipstatus todo">${icon('todo')}<span>Not yet researched</span></span></header>`
        + '<p class="lg-pending">Not yet researched</p></article>';
    }
    const rows = rowList(entry, data);
    const done = rows.filter((r) => r.checked).length;
    const summary = entry.level === 'ms' ? `${done} of ${rows.length} topics checked` : `${done} ${done === 1 ? 'topic' : 'topics'} checked`;
    const rules = (entry.rules || []).map((r) => citeHtml(r)).join('');
    const am = entry.level === 'ms'
      ? `<div class="lg-block"><h4>Last confirmed amendment</h4><p>${entry.lastAmendment && entry.lastAmendment.checked ? h(entry.lastAmendment.text) : 'Not yet checked'}</p></div>` : '';
    const table = rows.length
      ? `<table class="lg-map"><caption class="sr">Article map by topic for ${h(entry.name)}</caption><thead><tr><th scope="col">Topic</th><th scope="col">Article</th><th scope="col">State</th><th scope="col"><span class="sr">Guide</span></th></tr></thead><tbody>${rows.map((r) => rowHtml(entry, r)).join('')}</tbody></table>`
      : '<p class="lg-note">No topics listed.</p>';
    return `<article class="lg-card" id="lg-${h(entry.id)}" data-id="${h(entry.id)}">`
      + `<header class="lg-head"><h3 tabindex="-1">${h(entry.name)} <span class="lg-code">${code}</span></h3><span class="lg-chipstatus ok">${icon('ok')}<span>Researched</span></span><span class="lg-sum">${h(summary)}</span></header>`
      + `<div class="lg-block"><h4>Main VAT act</h4>${citeHtml(entry.main)}</div>`
      + (rules ? `<div class="lg-block"><h4>Implementing rules</h4>${rules}</div>` : '')
      + `<div class="lg-block"><h4>Language and access</h4><p>${h((entry.lang || []).join(', ') || 'Not recorded')}. ${h(entry.access || '')}</p></div>`
      + am
      + `<div class="lg-block"><h4>Article map</h4>${table}</div>`
      + '</article>';
  }

  // Order: EU entries as given, then member states A to Z by English name (researched and pending together).
  function orderEntries(entries) {
    const eu = entries.filter((e) => e.level === 'eu');
    const ms = entries.filter((e) => e.level !== 'eu').slice().sort((a, b) => a.name.localeCompare(b.name, 'en'));
    return { eu, ms };
  }

  function jumpChipsHtml(entries) {
    const { ms } = orderEntries(entries);
    const chip = (href, id, label, name, pending) => `<a class="lg-chip${pending ? ' pending' : ''}" href="#${href}" data-go="${href}" data-legal="${h(id)}" title="${h(name)}${pending ? ', not yet researched' : ''}" aria-label="${h(name)}${pending ? ', not yet researched' : ''}">${pending ? icon('todo') : ''}<span>${h(label)}</span></a>`;
    return chip('legal-eu', 'eu', 'EU', 'EU law', false) + ms.map((e) => chip(`legal-${e.id}`, e.id, e.code, e.name, !!e.pending)).join('');
  }

  // Filtering. Returns { cards: { id: { show, rows: { key: bool } } }, further: bool, shown, total }.
  function filterLibrary(data, q, topic) {
    const text = String(q || '').trim().toLowerCase();
    const cards = {};
    let shown = 0;
    data.ENTRIES.forEach((e) => {
      const rows = e.pending ? [] : rowList(e, data);
      const base = [e.name, e.code, e.main && e.main.cite, e.main && e.main.title].concat((e.rules || []).map((r) => `${r.cite} ${r.title}`)).join(' ').toLowerCase();
      const cardHit = !text || base.includes(text);
      const vis = {};
      let n = 0;
      rows.forEach((r) => {
        const rowText = `${r.label} ${r.art}`.toLowerCase();
        vis[r.key] = (!topic || r.key === topic) && (cardHit || rowText.includes(text));
        if (vis[r.key]) n++;
      });
      const show = n > 0 || (rows.length === 0 && !topic && cardHit);
      if (show) shown++;
      cards[e.id] = { show, rows: vis };
    });
    const further = !topic && (data.EU_FURTHER || []).some((t) => !text || String(t).toLowerCase().includes(text));
    return { cards, further, shown, total: data.ENTRIES.length };
  }

  function listHtml(data) {
    const { eu, ms } = orderEntries(data.ENTRIES);
    const further = (data.EU_FURTHER || []).length
      ? `<details class="lg-further" id="lg-further"><summary>Further EU instruments (not yet checked)</summary><ul>${data.EU_FURTHER.map((t) => `<li>${h(t)}</li>`).join('')}</ul></details>` : '';
    return `<section class="lg-group" id="lg-eu" aria-labelledby="lg-eu-h"><h2 id="lg-eu-h" tabindex="-1">EU law</h2>${eu.map((e) => cardHtml(e, data)).join('')}${further}</section>`
      + `<section class="lg-group" id="lg-ms" aria-labelledby="lg-ms-h"><h2 id="lg-ms-h" tabindex="-1">Member states</h2>${ms.map((e) => cardHtml(e, data)).join('')}</section>`;
  }

  return { h, shortDate, safeUrl, rowList, citeHtml, rowHtml, cardHtml, orderEntries, jumpChipsHtml, filterLibrary, listHtml };
})();

// opts: { data: { TOPICS, MS_TOPICS, EU_FURTHER, ENTRIES } or null, openCountry(code), go(route) }
// Returns { goto(hash) }: scrolls to the card or row named by a legal hash, or to the top of the view.
function initLegal(opts) {
  const o = opts || {};
  const $$ = (id) => document.getElementById(id);
  const root = $$('lg-list');
  if (!root) return { goto() {} };
  const data = o.data;
  if (!data || !Array.isArray(data.ENTRIES)) {
    root.innerHTML = '<p class="err">The legal library could not be loaded.</p>';
    return { goto() {} };
  }
  const topics = data.TOPICS || [];
  const ids = data.ENTRIES.map((e) => e.id).concat(['eu']);
  $$('lg-chips').innerHTML = LG.jumpChipsHtml(data.ENTRIES);
  $$('lg-topic').innerHTML = `<option value="">All topics</option>${topics.map((t) => `<option value="${LG.h(t.key)}">${LG.h(t.label)}</option>`).join('')}`;
  root.innerHTML = LG.listHtml(data);

  const status = (el, t) => { const s = el.closest('.lg-citeline').querySelector('.lg-copied'); if (s) s.textContent = t; };
  const copy = async (btn) => {
    const text = btn.dataset.copy || '';
    const box = btn.closest('.lg-cite').querySelector('.lg-fallback');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
      await navigator.clipboard.writeText(text);
      box.hidden = true;
      status(btn, 'Copied');
    } catch (e) {
      // The clipboard is refused: show the text in a box and select it so Ctrl+C copies exactly the citation.
      box.hidden = false; box.focus(); box.select();
      status(btn, 'Press Ctrl+C to copy');
    }
  };
  root.addEventListener('click', (e) => {
    const c = e.target.closest('.lg-copy');
    if (c) return copy(c);
    const op = e.target.closest('.lg-open');
    if (op && o.openCountry) o.openCountry(op.dataset.open);
  });
  $$('lg-chips').addEventListener('click', (e) => {
    const a = e.target.closest('a[data-go]');
    if (a) { e.preventDefault(); if (o.go) o.go(a.dataset.go); }
  });

  function applyFilters() {
    const q = $$('lg-q').value, topic = $$('lg-topic').value;
    const f = LG.filterLibrary(data, q, topic);
    data.ENTRIES.forEach((e) => {
      const card = $$(`lg-${e.id}`), r = f.cards[e.id];
      if (!card) return;
      card.hidden = !r.show;
      Object.keys(r.rows).forEach((k) => { const tr = $$(`lg-${e.id}-${k}`); if (tr) tr.hidden = !r.rows[k]; });
    });
    $$('lg-further').hidden = !f.further;
    ['eu', 'ms'].forEach((g) => { const sec = $$(`lg-${g}`); sec.hidden = !sec.querySelector('.lg-card:not([hidden]), details:not([hidden])'); });
    $$('lg-empty').hidden = f.shown > 0 || f.further;
    $$('lg-count').textContent = f.shown > 0 ? `Showing ${f.shown} of ${f.total} jurisdictions.` : 'No jurisdiction matches.';
    $$('lg-chips').querySelectorAll('a[data-legal]').forEach((a) => { const r = f.cards[a.dataset.legal]; a.classList.toggle('dim', !!r && !r.show); });
  }
  $$('lg-q').addEventListener('input', applyFilters);
  $$('lg-topic').addEventListener('change', applyFilters);
  $$('lg-clear').addEventListener('click', () => { $$('lg-q').value = ''; $$('lg-topic').value = ''; applyFilters(); $$('lg-q').focus(); });

  const measure = () => {
    const root = document.documentElement;
    const top = document.querySelector('.top'), bar = $$('lg-chips');
    try {
      root.style.setProperty('--hdr-h', `${top ? top.offsetHeight : 49}px`);
      root.style.setProperty('--bar-h', `${bar && bar.offsetHeight ? bar.offsetHeight : 48}px`);
    } catch (e) { /* styles not settable here */ }
  };
  window.addEventListener('resize', measure);

  let marked = null;
  function goto(hash) {
    measure();
    if (marked) { marked.classList.remove('lg-hl'); marked = null; }
    const t = legalTarget(hash, ids, topics.map((x) => x.key));
    if (!t) { try { window.scrollTo(0, 0); } catch (e) { /* no scrolling here */ } return; }
    const card = t.id === 'eu' ? $$('lg-eu-h') : $$(`lg-${t.id}`);
    if (!card) return;
    if (card.closest('[hidden]') || card.hidden) { $$('lg-q').value = ''; $$('lg-topic').value = ''; applyFilters(); }
    const row = t.topic ? $$(`lg-${t.id}-${t.topic}`) : null;
    if (row && row.hidden) { $$('lg-q').value = ''; $$('lg-topic').value = ''; applyFilters(); }
    const head = t.id === 'eu' ? card : card.querySelector('h3');
    try { (t.id === 'eu' ? card : card).scrollIntoView({ block: 'start' }); } catch (e) { /* no scrolling here */ }
    if (head) head.focus({ preventScroll: true });
    if (row) {
      row.classList.add('lg-hl'); marked = row;
      try { row.scrollIntoView({ block: 'center' }); } catch (e) { /* no scrolling here */ }
    }
  }
  applyFilters();
  return { goto };
}

if (typeof module !== 'undefined') module.exports = Object.assign({}, LG, { legalTarget: (typeof legalTarget === 'function' ? legalTarget : require('./render.js').legalTarget) });
