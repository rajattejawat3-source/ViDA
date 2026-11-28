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

  // A checked topic row. Unchecked topics are not rows: they are listed once, in one line, by uncheckedHtml.
  function rowHtml(entry, row) {
    if (!row.checked) return '';
    const guide = entry.level === 'ms' && INVOICING.includes(row.key)
      ? `<button type="button" class="secondary lg-open" data-open="${h(entry.code)}">Open in the country guide</button>` : '';
    const rid = `lg-${h(entry.id)}-${h(row.key)}`;
    return `<tr id="${rid}" data-topic="${h(row.key)}" tabindex="-1"><th scope="row">${h(row.label)}</th>`
      + `<td class="lg-art"><span class="lg-sel">${h(row.art)}</span>${row.url ? ` <a href="${h(row.url)}" target="_blank" rel="noopener noreferrer">Open the page</a>` : ''}</td>`
      + `<td><span class="lg-badge ok">${icon('ok')}<span>Checked ${h(shortDate(row.date))}</span></span></td><td>${guide}</td></tr>`;
  }

  // "Not yet checked: Invoice content, Simplified invoices, ... (9)". Each topic name keeps its own id, so a deep link
  // such as #legal-de-deadline still has a target. Only topic labels appear here, never article text.
  function uncheckedHtml(entry, rows) {
    const open = rows.filter((r) => !r.checked);
    if (!open.length) return '';
    return `<p class="lg-unchecked"><span class="lg-unlabel">Not yet checked:</span> `
      + open.map((r) => `<span class="lg-untopic" id="lg-${h(entry.id)}-${h(r.key)}" data-topic="${h(r.key)}" tabindex="-1">${h(r.label)}</span>`).join(', ')
      + ` <span class="lg-uncount">(${open.length})</span></p>`;
  }

  // Pure: progress of a card. Member states count against their 11 topics; EU instruments only count checked topics.
  // pct is rounded to 10% steps for the width classes (no inline styles: the login version runs under a strict CSP).
  function progressOf(entry, rows) {
    const done = rows.filter((r) => r.checked).length;
    if (entry.level !== 'ms') return { done, total: null, pct: null, text: `${done} ${done === 1 ? 'topic' : 'topics'} checked` };
    const total = rows.length;
    const pct = total ? Math.round((done / total) * 10) * 10 : 0;
    return { done, total, pct: done > 0 && pct === 0 ? 10 : pct, text: `${done} of ${total} topics checked` };
  }

  function cardHtml(entry, data) {
    const code = h(entry.code);
    if (entry.pending) {
      return `<article class="lg-card pending" id="lg-${h(entry.id)}" data-id="${h(entry.id)}"><header class="lg-head"><h3 tabindex="-1">${h(entry.name)} <span class="lg-code">${code}</span></h3><span class="lg-chipstatus todo">${icon('todo')}<span>Not yet researched</span></span></header>`
        + '<p class="lg-pending">Not yet researched</p></article>';
    }
    const rows = rowList(entry, data);
    const p = progressOf(entry, rows);
    const bar = p.pct == null ? '' : `<span class="lg-prog" aria-hidden="true"><span class="lg-bar lg-w${p.pct}"></span></span>`;
    const rules = (entry.rules || []).map((r) => citeHtml(r)).join('');
    const am = entry.level === 'ms'
      ? `<div class="lg-block"><h4>Last confirmed amendment</h4><p>${entry.lastAmendment && entry.lastAmendment.checked ? h(entry.lastAmendment.text) : 'Not yet checked'}</p></div>` : '';
    const checked = rows.filter((r) => r.checked);
    const table = checked.length
      ? `<table class="lg-map"><caption class="sr">Checked articles by topic for ${h(entry.name)}</caption><thead><tr><th scope="col">Topic</th><th scope="col">Article</th><th scope="col">State</th><th scope="col"><span class="sr">Guide</span></th></tr></thead><tbody>${checked.map((r) => rowHtml(entry, r)).join('')}</tbody></table>`
      : (rows.length ? '<p class="lg-note">No topic has been checked yet.</p>' : '<p class="lg-note">No topics listed.</p>');
    const mainCite = entry.main && (entry.main.cite || entry.main.title);
    return `<details class="lg-card" id="lg-${h(entry.id)}" data-id="${h(entry.id)}">`
      + '<summary class="lg-head">'
      + `<span class="lg-headmain"><h3 tabindex="-1">${h(entry.name)} <span class="lg-code">${code}</span></h3>`
      + (mainCite ? `<span class="lg-maincite">${h(mainCite)}</span>` : '') + '</span>'
      + `<span class="lg-progress">${bar}<span class="lg-sum">${h(p.text)}</span></span>`
      + '<span class="lg-more"><span class="lg-show">Show articles</span><span class="lg-hide">Hide articles</span></span>'
      + '</summary><div class="lg-body">'
      + `<div class="lg-block"><h4>Article map</h4>${table}${uncheckedHtml(entry, rows)}</div>`
      + `<div class="lg-block"><h4>Main VAT act</h4>${citeHtml(entry.main)}</div>`
      + (rules ? `<div class="lg-block"><h4>Implementing rules</h4>${rules}</div>` : '')
      + `<div class="lg-block"><h4>Language and access</h4><p>${h((entry.lang || []).join(', ') || 'Not recorded')}. ${h(entry.access || '')}</p></div>`
      + am
      + '</div></details>';
  }

  // Order: EU entries as given, then member states by code (AT, BE, BG, CY, ...), researched and pending together.
  function orderEntries(entries) {
    const eu = entries.filter((e) => e.level === 'eu');
    const ms = entries.filter((e) => e.level !== 'eu').slice().sort((a, b) => String(a.code).localeCompare(String(b.code), 'en'));
    return { eu, ms };
  }

  // Chips read "DE Germany" on wide screens; below 720 px CSS hides the name and leaves "DE".
  function jumpChipsHtml(entries) {
    const { ms } = orderEntries(entries);
    const chip = (href, id, code, name, pending) => `<a class="lg-chip${pending ? ' pending' : ''}" href="#${href}" data-go="${href}" data-legal="${h(id)}" aria-label="${h(code)} ${h(name)}${pending ? ', not yet researched' : ''}">${pending ? icon('todo') : ''}<span class="lg-chip-code">${h(code)}</span> <span class="lg-chip-name">${h(name)}</span></a>`;
    return chip('legal-eu', 'eu', 'EU', 'law', false) + ms.map((e) => chip(`legal-${e.id}`, e.id, e.code, e.name, !!e.pending)).join('');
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


  // ---- EU law against national law ----
  // Only rows with `checked` take part, so nothing unverified can be shown or found.
  const checkedRows = (entry, data) => rowList(entry, data).filter((r) => r.checked);

  // One topic: the EU provisions on it, and for each chosen state its article (or "not yet checked").
  // codes: member state ids (up to 4). Unknown ids are ignored.
  function lawCompare(data, topic, codes) {
    const entries = (data && data.ENTRIES) || [];
    const key = (data.TOPICS || []).some((t) => t.key === topic) ? topic : null;
    if (!key) return { topic: null, label: '', eu: [], states: [] };
    const eu = [];
    entries.filter((e) => e.level === 'eu').forEach((e) => {
      checkedRows(e, data).filter((r) => r.key === key).forEach((r) => eu.push({ id: e.id, name: e.name, main: e.main || null, art: r.art, url: r.url, date: r.date }));
    });
    const seen = new Set();
    const states = (Array.isArray(codes) ? codes : []).filter((c) => { if (seen.has(c)) return false; seen.add(c); return true; }).slice(0, 4).map((id) => {
      const e = entries.find((x) => x.id === id && x.level === 'ms');
      if (!e) return null;
      const row = rowList(e, data).find((r) => r.key === key) || { checked: false };
      return { id: e.id, code: e.code, name: e.name, main: e.main || null, checked: !!row.checked, art: row.checked ? row.art : '', url: row.checked ? row.url : null, date: row.checked ? row.date : null };
    }).filter(Boolean);
    return { topic: key, label: topicLabel(data, key), eu, states };
  }

  // Search the checked article rows of every jurisdiction. Matches the article text, the topic name, the instrument name and its citation.
  // Returns { hits: [{ id, name, code, level, topic, label, art, url, date }], total } with at most `limit` hits, EU first.
  function searchArticles(data, q, limit) {
    const text = String(q || '').trim().toLowerCase();
    if (text.length < 2) return { hits: [], total: 0 };
    const hits = [];
    ((data && data.ENTRIES) || []).forEach((e) => {
      const base = `${e.name} ${e.code} ${(e.main && e.main.cite) || ''} ${(e.main && e.main.title) || ''}`.toLowerCase();
      checkedRows(e, data).forEach((r) => {
        if (`${r.label} ${r.art}`.toLowerCase().includes(text) || base.includes(text)) hits.push({ id: e.id, name: e.name, code: e.code, level: e.level, topic: r.key, label: r.label, art: r.art, url: r.url, date: r.date });
      });
    });
    hits.sort((a, b) => (a.level === b.level ? 0 : a.level === 'eu' ? -1 : 1));
    const max = Math.min(Math.max(Math.floor(Number(limit)) || 40, 1), 100);
    return { hits: hits.slice(0, max), total: hits.length };
  }

  const artCell = (x) => (x.checked === false
    ? `<span class="lg-state">${icon('open')}<span>Not yet checked</span></span>`
    : `<span class="lc-art">${h(x.art)}</span>${x.url ? ` <a href="${h(x.url)}" target="_blank" rel="noopener noreferrer">Official text</a>` : ''}${x.date ? `<span class="lc-date">Checked ${h(shortDate(x.date))}</span>` : ''}`);

  function compareHtml(res) {
    if (!res.topic) return '<p class="lg-note">Choose a topic.</p>';
    const euCol = res.eu.length
      ? res.eu.map((x) => `<div class="lc-item"><strong>${h(x.name)}</strong><br>${artCell(x)}</div>`).join('')
      : '<span class="lg-state">' + icon('open') + '<span>No EU provision checked for this topic yet</span></span>';
    if (!res.states.length) return `<div class="lc-grid lc-one"><section class="lc-col lc-eu"><h4>EU law</h4>${euCol}</section></div><p class="lg-note">Pick one or more member states to compare.</p>`;
    const cols = res.states.map((st) => `<section class="lc-col"><h4>${h(st.name)} <span class="lg-code">${h(st.code)}</span></h4>`
      + `<div class="lc-item">${st.main ? `<span class="lc-main">${h(st.main.cite || st.main.title)}</span><br>` : ''}${artCell(st)}</div>`
      + `<p class="lc-links"><a href="#legal-${h(st.id)}-${h(res.topic)}" data-go="legal-${h(st.id)}-${h(res.topic)}">Open in the library</a></p></section>`).join('');
    return `<div class="lc-grid lc-n${res.states.length}"><section class="lc-col lc-eu"><h4>EU law</h4>${euCol}</section>${cols}</div>`;
  }

  function hitsHtml(res, q) {
    if (!res.hits.length) return String(q || '').trim().length < 2 ? '' : '<p class="lg-note">No checked article matches. Articles that have not been checked are not searchable.</p>';
    return `<ul class="lc-hits">${res.hits.map((x) => `<li><div><strong>${h(x.name)}</strong> <span class="lg-code">${h(x.code)}</span> <span class="lc-topic">${h(x.label)}</span></div>`
      + `<div class="lc-art">${h(x.art)}</div><div class="lc-hitlinks"><a href="#legal-${h(x.id)}-${h(x.topic)}" data-go="legal-${h(x.id)}-${h(x.topic)}">Open in the library</a>`
      + `<button type="button" class="secondary lc-use" data-topic="${h(x.topic)}"${x.level === 'ms' ? ` data-state="${h(x.id)}"` : ''}>Compare this topic</button></div></li>`).join('')}</ul>`
      + (res.total > res.hits.length ? `<p class="lg-note">Showing ${res.hits.length} of ${res.total} matches. Narrow the search to see the rest.</p>` : '');
  }

  // ---- shareable law compare state: "lawcmp-<topic>-<id>[-<id>-<id>]" ----
  // Pure. ids are member-state entry ids (1 to 3). Returns null when there is no member state to put in the link.
  function encodeLawCmp(topic, ids) {
    const list = (Array.isArray(ids) ? ids : []).filter(Boolean);
    if (!topic || !list.length) return null;
    return ['lawcmp', topic].concat(list).map((x) => String(x).toLowerCase()).join('-');
  }
  // Pure. Every part must be known: a topic key and 1 to 3 different member-state ids. Otherwise null. Never throws.
  function decodeLawCmp(hash, data) {
    try {
      if (typeof hash !== 'string' || hash.length > 64 || !data || !Array.isArray(data.ENTRIES)) return null;
      const m = /^#?lawcmp-([a-z0-9]+(?:-[a-z0-9]+)+)$/.exec(hash.toLowerCase());
      if (!m) return null;
      const [topic, ...ids] = m[1].split('-');
      if (ids.length < 1 || ids.length > 3 || new Set(ids).size !== ids.length) return null;
      if (!(data.TOPICS || []).some((t) => t.key === topic)) return null;
      const ms = data.ENTRIES.filter((e) => e.level === 'ms' && !e.pending).map((e) => e.id);
      if (!ids.every((id) => ms.includes(id))) return null;
      return { topic, ids };
    } catch (e) { return null; }
  }

  // Pure: what an empty search can offer. Topics with at least one checked row anywhere, and example queries
  // (from `candidates`) that return checked articles today.
  const HINT_QUERIES = ['reverse charge', 'simplified', 'UStG', 'Art. 222', 'retention', '13b'];
  function lawHint(data, candidates) {
    const entries = (data && data.ENTRIES) || [];
    const has = new Set();
    entries.forEach((e) => { if (!e.pending) checkedRows(e, data).forEach((r) => has.add(r.key)); });
    const topics = ((data && data.TOPICS) || []).filter((t) => has.has(t.key)).map((t) => t.label);
    const examples = (Array.isArray(candidates) ? candidates : HINT_QUERIES).filter((q) => searchArticles(data, q, 1).total > 0).slice(0, 3);
    return { topics, examples };
  }
  function hintHtml(hint) {
    if (!hint || !hint.topics.length) return '<p class="lg-note">No article has been checked yet, so there is nothing to search.</p>';
    return `<p class="lc-hinttext">Checked articles exist for these topics: ${hint.topics.map(h).join(', ')}.</p>`
      + (hint.examples.length ? `<p class="lc-hinttext">Try: ${hint.examples.map((q) => `<button type="button" class="link lc-try" data-q="${h(q)}">${h(q)}</button>`).join(', ')}</p>` : '');
  }

  return { lawCompare, searchArticles, compareHtml, hitsHtml, h, shortDate, safeUrl, rowList, citeHtml, rowHtml, uncheckedHtml, progressOf, cardHtml, orderEntries, jumpChipsHtml, filterLibrary, listHtml, encodeLawCmp, decodeLawCmp, lawHint, hintHtml };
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
      // The clipboard is refused: show the text in a box, select it and say how to copy it on this device.
      box.hidden = false; box.focus(); box.select();
      status(btn, typeof copyHintHere === 'function' ? copyHintHere() : 'Press Ctrl+C to copy');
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

  // While a filter is active, matching cards open. With no filter, cards are closed except the deep-linked one.
  let linked = null;
  function applyFilters() {
    const q = $$('lg-q').value, topic = $$('lg-topic').value;
    const active = !!(q.trim() || topic);
    const f = LG.filterLibrary(data, q, topic);
    data.ENTRIES.forEach((e) => {
      const card = $$(`lg-${e.id}`), r = f.cards[e.id];
      if (!card) return;
      card.hidden = !r.show;
      if (card.tagName === 'DETAILS') card.open = active ? r.show : e.id === linked;
      Object.keys(r.rows).forEach((k) => {
        const el = $$(`lg-${e.id}-${k}`);
        if (!el) return;
        if (el.tagName === 'TR') el.hidden = !r.rows[k];
        else el.classList.toggle('lg-match', active && r.rows[k]);
      });
      const table = card.querySelector('.lg-map');
      if (table) table.hidden = !table.querySelector('tbody tr:not([hidden])');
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
  // Opens the card named by the hash, scrolls to it and focuses its heading, or the topic row (#legal-de-deadline).
  function goto(hash) {
    measure();
    if (marked) { marked.classList.remove('lg-hl'); marked = null; }
    const t = legalTarget(hash, ids, topics.map((x) => x.key));
    if (!t) { try { window.scrollTo(0, 0); } catch (e) { /* no scrolling here */ } return; }
    const card = t.id === 'eu' ? $$('lg-eu-h') : $$(`lg-${t.id}`);
    if (!card) return;
    const prev = linked;
    linked = t.id === 'eu' ? null : t.id;
    const filtered = !!($$('lg-q').value.trim() || $$('lg-topic').value);
    if (prev && prev !== linked && !filtered) { const old = $$(`lg-${prev}`); if (old && old.tagName === 'DETAILS') old.open = false; }
    const row = t.topic ? $$(`lg-${t.id}-${t.topic}`) : null;
    if (card.closest('[hidden]') || card.hidden || (row && row.hidden)) { $$('lg-q').value = ''; $$('lg-topic').value = ''; applyFilters(); }
    if (card.tagName === 'DETAILS') card.open = true;
    const head = t.id === 'eu' ? card : card.querySelector('h3');
    if (row) {
      row.classList.add('lg-hl'); marked = row;
      try { row.scrollIntoView({ block: 'center' }); } catch (e) { /* no scrolling here */ }
      try { row.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      return;
    }
    try { card.scrollIntoView({ block: 'start' }); } catch (e) { /* no scrolling here */ }
    if (head) { try { head.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }
  }
  applyFilters();
  return { goto };
}


// EU law against national law: pick a topic and up to three member states, or search the checked articles.
// The comparison is shareable: #lawcmp-deadline-de-nl restores the topic and the member states on load.
function initLawCompare(opts) {
  const o = opts || {};
  const $$ = (id) => document.getElementById(id);
  const out = $$('lc-out');
  if (!out) return;
  const data = o.data;
  if (!data || !Array.isArray(data.ENTRIES)) { out.innerHTML = '<p class="err">The legal library could not be loaded.</p>'; return; }
  const states = data.ENTRIES.filter((e) => e.level === 'ms');
  const sel = ['lc-s1', 'lc-s2', 'lc-s3'];
  $$('lc-topic').innerHTML = data.TOPICS.map((t) => `<option value="${LG.h(t.key)}">${LG.h(t.label)}</option>`).join('');
  sel.forEach((id, i) => { $$(id).innerHTML = `<option value="">${i === 0 ? 'Choose a member state' : 'None'}</option>${states.map((e) => `<option value="${LG.h(e.id)}">${LG.h(e.name)}</option>`).join('')}`; });
  $$('lc-topic').value = 'deadline';
  const chosen = () => sel.map((id) => $$(id).value).filter(Boolean);
  const hashNow = () => LG.encodeLawCmp($$('lc-topic').value, [...new Set(chosen())]) || 'law-compare';
  const render = () => {
    out.innerHTML = LG.compareHtml(LG.lawCompare(data, $$('lc-topic').value, chosen()));
    $$('lc-status').textContent = ''; $$('lc-url').hidden = true;
  };
  // Keeps the address in step with the selects without adding a history entry for every change.
  const remember = () => {
    try { if (location.hash !== `#${hashNow()}` && history.replaceState) history.replaceState(null, '', `#${hashNow()}`); } catch (e) { /* address not settable here */ }
  };
  const fromHash = () => {
    const d = LG.decodeLawCmp(location.hash, data);
    if (!d) return;
    $$('lc-topic').value = d.topic;
    sel.forEach((id, i) => { $$(id).value = d.ids[i] || ''; });
    render();
  };
  const hint = LG.hintHtml(LG.lawHint(data));
  const search = () => {
    const q = $$('lc-q').value;
    $$('lc-hint').innerHTML = q.trim() ? '' : hint;
    $$('lc-hits').innerHTML = LG.hitsHtml(LG.searchArticles(data, q, 40), q);
  };
  ['lc-topic', ...sel].forEach((id) => $$(id).addEventListener('change', () => { render(); remember(); }));
  $$('lc-q').addEventListener('input', search);
  $$('lc-hint').addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.lc-try');
    if (!b) return;
    $$('lc-q').value = b.dataset.q;
    search();
    $$('lc-q').focus();
  });
  $$('lc-copy').addEventListener('click', () => {
    const link = `${typeof shareBase === 'function' ? shareBase() : location.origin + location.pathname}#${hashNow()}`;
    const status = (t) => { $$('lc-status').textContent = t; };
    if (typeof copyText === 'function') copyText(link, $$('lc-url'), status);
  });
  const go = (e) => { const a = e.target.closest && e.target.closest('a[data-go]'); if (a && o.go) { e.preventDefault(); o.go(a.dataset.go); } };
  out.addEventListener('click', go);
  $$('lc-hits').addEventListener('click', (e) => {
    go(e);
    const b = e.target.closest && e.target.closest('.lc-use');
    if (!b) return;
    $$('lc-topic').value = b.dataset.topic;
    if (b.dataset.state && !sel.some((id) => $$(id).value === b.dataset.state)) {
      const free = sel.find((id) => !$$(id).value);
      if (free) $$(free).value = b.dataset.state;
    }
    render(); remember();
    try { out.scrollIntoView({ block: 'nearest' }); } catch (x) { /* no scrolling here */ }
  });
  window.addEventListener('hashchange', fromHash);
  render();
  search();
  fromHash();
}

if (typeof module !== 'undefined') module.exports = Object.assign({}, LG, { legalTarget: (typeof legalTarget === 'function' ? legalTarget : require('./render.js').legalTarget) });
