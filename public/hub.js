// Member states: an index of all 27 (#countries) and one page per member state (#country-de) that gathers
// everything the guide holds about it: e-invoicing status by customer type, key dates, ViDA timeline steps,
// checked law citations, recent changes and sources. Pure markup helpers first (tested in Node), then initHub().
const HUB = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shortDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : String(iso || ''); };
  const NOT_ADDRESSED = 'B2B status not yet checked against an official source.';
  // COO audit 1: the marker for anything shown without a saved check (verified !== true), as in the country guide.
  const UC = '<span class="uc">Not yet checked</span>';
  const ucIf = (verified) => (verified === true ? '' : ` ${UC}`);
  // What the profile date stands for: the drafting date, and the date the B2B status was checked (search extract).
  // When the B2B status and every key date are checked, it says so, with the evidence of all of them together.
  const evidence = (t) => (t === 'O' ? '' : t === 'mixed' ? ' (partly from search extracts)' : ' (search extract)');
  const stamp = (p) => `${p.lastReviewed ? `Profile drafted ${shortDate(p.lastReviewed)}` : 'Initial draft'} · ${!p.statusChecked ? 'official B2B status not yet checked'
    : p.datesChecked ? `official B2B status and key dates checked ${shortDate(p.checkDate || p.statusChecked)}${evidence(p.checkType)}`
      : `official B2B status checked ${shortDate(p.statusChecked)}${evidence(p.statusType === 'O' ? 'O' : 'S')}`}`;
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : null);
  const clip = (s, n) => { const t = String(s || ''); return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t; };
  const STATUS = { mandatory: 'Mandatory', phased: 'Phased in', planned: 'Planned', ondemand: 'On request', voluntary: 'Voluntary' };
  const STATUS_ORDER = ['mandatory', 'phased', 'planned', 'ondemand', 'voluntary'];
  const MODES = [['b2b', 'Business to business', 'B2B'], ['b2c', 'Business to consumer', 'B2C'], ['b2g', 'Business to government', 'B2G']];
  const pill = (status) => `<span class="hb-pill mp-${h(STATUS[status] ? status : 'unknown')}">${h(STATUS[status] || 'Not classified')}</span>`;
  // Key dates in the profiles are written "1 Jan 2027"; this reads them back to ISO for calendar links (null if not a full date).
  const MON_IDX = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };
  function isoFromShort(text) {
    const m = /^(\d{1,2}) ([A-Za-z]{3})[a-z]* (\d{4})$/.exec(String(text || '').trim());
    if (!m || !MON_IDX[m[2].toLowerCase()]) return null;
    const d = +m[1], mo = MON_IDX[m[2].toLowerCase()], y = +m[3];
    const dt = new Date(Date.UTC(y, mo - 1, d));
    return dt.getUTCDate() === d ? `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}` : null;
  }
  const calFor = (title, iso, details) => (typeof TL !== 'undefined' && TL.calHtml ? TL.calHtml(title, iso, details) : '');
  const ext = (url, text) => { const u = safeUrl(url); return u ? `<a href="${h(u)}" target="_blank" rel="noopener noreferrer">${h(text)}</a>` : h(text); };

  // The member state code from a hash such as "#country-de". Returns the upper-case code if it is one of `codes`, else null.
  function hubTarget(hash, codes) {
    if (typeof hash !== 'string' || hash.length > 20 || !Array.isArray(codes)) return null;
    const m = /^#?country-([a-z]{2})$/.exec(hash.toLowerCase());
    if (!m) return null;
    const code = m[1].toUpperCase();
    return codes.includes(code) ? code : null;
  }

  function modeHtml(key, long, short, m, skipHead) {
    if (!m) return '';
    // Statuses, details, formats and channels carry their own flags (verified only with a record).
    const details = (m.details || []).length ? `<ul class="hb-details">${m.details.map((d, i) => `<li>${h(d)}${ucIf((m.detailsVerified || [])[i])}</li>`).join('')}</ul>` : '';
    const facts = [(m.formats || []).length ? `<div><dt>Formats</dt><dd>${h(m.formats.join(', '))}${ucIf(m.formatsVerified)}</dd></div>` : '', m.channel ? `<div><dt>Channel</dt><dd>${h(m.channel)}${ucIf(m.channelVerified)}</dd></div>` : ''].join('');
    return `<section class="hb-mode" aria-labelledby="hb-${key}-h"><header><span class="hb-modekey">${h(short)}</span><span class="hb-pillwrap">${pill(m.status)}${ucIf(m.verified)}</span></header>`
      + `<h3 id="hb-${key}-h">${h(long)}</h3>${skipHead ? '' : `<p class="hb-modehead">${h(m.headline)}</p>`}${details}${facts ? `<dl class="hb-facts">${facts}</dl>` : ''}</section>`;
  }

  // p: hubData for one member state. ctx: { steps: timeline nodes for it, statuses, law: { entry, rows } or null, prev, next: { code, name } }
  function hubHtml(p, ctx) {
    if (!p) return '<p class="err">This member state could not be found.</p>';
    const c = ctx || {};
    const code = h(p.code), lower = h(String(p.code).toLowerCase());
    const facts = [`VAT number prefix <b>${h(p.vatPrefix)}</b>`, `Standard rate <b>${h(p.standardRate)}%</b>${ucIf(p.rateVerified)}`, h(stamp(p))];
    const head = `<header class="hb-head"><p class="hb-eyebrow">Member state · ${code}</p><h1 class="hb-name" tabindex="-1">${h(p.name)}</h1>`
      + `<p class="hb-lead">${h((p.b2b && p.b2b.headline) || '')}${p.b2b ? ucIf(p.b2b.verified) : ''}</p><p class="hb-meta">${facts.join('<span aria-hidden="true"> · </span>')}</p>`
      + `<div class="hb-actions"><button type="button" class="primary" data-hub="guide" data-code="${code}">Open the B2B country guide</button>`
      + `<button type="button" class="secondary" data-hub="copy" data-code="${lower}">Copy link</button>`
      + `<a class="hb-link" href="#legal-${lower}" data-go="legal-${lower}">Law citations</a>`
      + `<a class="hb-link" href="#compare" data-go="compare">Compare countries</a>`
      + `<a class="hb-link" href="#law-compare" data-go="law-compare">Compare EU and national law</a></div>`
      + `<p class="hb-copied" role="status" aria-live="polite"></p><input class="hb-copybox" readonly hidden aria-label="Link to this page"></header>`;
    // The B2B headline already opens the page, so its card starts with the detail.
    const modes = `<div class="hb-modes">${MODES.map(([k, long, short]) => modeHtml(k, long, short, p[k], k === 'b2b' && !!(p.b2b && p.b2b.headline))).join('')}</div>`;
    const dates = (p.timeline || []).length
      ? `<section class="hb-sec"><h2>Key dates</h2><ol class="hb-dates">${p.timeline.map((t) => {
        // A date without a saved check gets no calendar link (COO audit 1, R8).
        const iso = isoFromShort(t.date), future = iso && (!c.today || iso >= c.today) && t.verified === true;
        const cal = future ? calFor(`${p.name}: ${t.text}`.slice(0, 180), iso, `${t.text}\n\nFrom the ViDA Guide (${p.name}). Check the official sources before relying on this date.`) : '';
        return `<li><span class="hb-date">${h(t.date)}</span><span>${h(t.text)}${ucIf(t.verified)}${cal ? `<br>${cal}` : ''}</span></li>`;
      }).join('')}</ol></section>` : '';
    const steps = (c.steps || []).length
      ? `<section class="hb-sec"><h2>On the ViDA timeline</h2><ul class="hb-steps">${c.steps.map((n) => `<li><button type="button" class="hb-step st-${h(n.status)}" data-step="${h(n.id)}"><span class="hb-date">${h(shortDate(n.date))}</span><span class="hb-steptitle">${h(n.title)}${n.unverified ? ' <span class="uc">Partly not yet checked</span>' : ''}</span><span class="hb-stepst">${h((c.statuses || {})[n.status] || n.status)}</span></button></li>`).join('')}</ul></section>` : '';
    let law = '';
    if (c.law && c.law.entry) {
      const e = c.law.entry, rows = c.law.rows || [];
      const main = e.main && e.main.checked ? `<p class="hb-act"><b>${h(e.main.title)}</b> <span class="hb-cite">${h(e.main.cite || '')}</span> ${safeUrl(e.main.url) ? ext(e.main.url, 'Official text') : ''}</p>` : `<p class="hb-act">${h((e.main && e.main.title) || e.name)}</p>`;
      const list = rows.length ? `<ul class="hb-law">${rows.map((r) => `<li><a href="#legal-${h(e.id)}-${h(r.key)}" data-go="legal-${h(e.id)}-${h(r.key)}">${h(r.label)}</a><span class="hb-cite">${h(r.art)}</span></li>`).join('')}</ul>` : '<p class="hb-none">No article has been checked yet for this member state.</p>';
      law = `<section class="hb-sec"><h2>Law</h2>${main}<p class="hb-count">${rows.length} ${rows.length === 1 ? 'topic' : 'topics'} checked against the official text.</p>${list}</section>`;
    }
    const changes = (p.changes || []).length
      ? `<section class="hb-sec"><h2>Recent changes</h2><ul class="hb-changes">${p.changes.map((x) => `<li><span class="hb-date">${h(shortDate(x.date))}</span><span>${h(x.summary)}${ucIf(x.verified)}</span></li>`).join('')}</ul></section>` : '';
    // Official sources first: the profile's cleared official links (type 'O', the chosen first link first), then the checked
    // main act and implementing rules from the legal library; then everything else.
    const official = [];
    (p.sources || []).forEach((s) => { if (s && s.type === 'O' && safeUrl(s.url) && !official.some((o) => o.url === s.url)) official.push({ title: s.title, url: s.url }); });
    if (c.law && c.law.entry) {
      const e = c.law.entry;
      [e.main].concat(e.rules || []).forEach((r) => { if (r && r.checked && safeUrl(r.url) && !official.some((o) => o.url === r.url)) official.push({ title: `${r.title}${r.cite ? ` (${r.cite})` : ''}`, url: r.url }); });
    }
    const others = (p.sources || []).filter((s) => !official.some((o) => o.url === s.url));
    const sources = `<section class="hb-sec"><h2>Sources</h2>`
      + `<h3 class="hb-srch">Official</h3>${p.officialSupport === 'not-addressed' ? `<p class="hb-none">${h(NOT_ADDRESSED)}</p>` : ''}${official.length ? `<ul class="hb-sources">${official.map((s) => `<li>${ext(s.url, s.title)}</li>`).join('')}</ul>` : '<p class="hb-none">No official source linked yet.</p>'}`
      + (others.length ? `<h3 class="hb-srch">Other sources (not yet verified as official)</h3><ul class="hb-sources">${others.map((s) => `<li>${ext(s.url, s.title)}</li>`).join('')}</ul>` : '')
      + '</section>';
    const pager = (c.prev || c.next) ? `<nav class="hb-pager" aria-label="Other member states">${c.prev ? `<a href="#country-${h(c.prev.code.toLowerCase())}" data-go="country-${h(c.prev.code.toLowerCase())}"><span aria-hidden="true">←</span> ${h(c.prev.name)}</a>` : '<span></span>'}<a href="#countries" data-go="countries">All member states</a>${c.next ? `<a href="#country-${h(c.next.code.toLowerCase())}" data-go="country-${h(c.next.code.toLowerCase())}">${h(c.next.name)} <span aria-hidden="true">→</span></a>` : '<span></span>'}</nav>` : '';
    return `<article class="hb" data-code="${code}">${head}${modes}<div class="hb-cols"><div>${dates}${steps}</div><div>${law}${changes}</div></div>${sources}${pager}</article>`;
  }

  // The member states that pass the B2B status filter and the text filter (shared by the cards and the status table).
  function filterList(list, status, q) {
    const text = String(q || '').trim().toLowerCase();
    return (list || []).filter(Boolean).filter((p) => (!status || (p.b2b && p.b2b.status === status))
      && (!text || `${p.name} ${p.code} ${p.vatPrefix} ${(p.b2b && p.b2b.headline) || ''}`.toLowerCase().includes(text)));
  }

  // Cards for the member-state index, filtered by B2B status and text. Returns { html, shown }.
  function countriesHtml(list, status, q) {
    const rows = filterList(list, status, q);
    const html = rows.map((p) => {
      const lower = h(String(p.code).toLowerCase());
      return `<li><a class="hb-card" href="#country-${lower}" data-go="country-${lower}"><span class="hb-cardtop"><span class="hb-cardname">${h(p.name)}</span><span class="hb-code">${h(p.code)}</span></span>`
        + `${pill(p.b2b && p.b2b.status)}${p.b2b && p.b2b.verified !== true ? UC : ''}<span class="hb-cardhead">${h(clip(p.b2b && p.b2b.headline, 150))}</span></a></li>`;
    }).join('');
    return { html, shown: rows.length };
  }

  const statusChips = (list) => {
    const n = (s) => (list || []).filter((p) => p && p.b2b && p.b2b.status === s).length;
    return `<button type="button" class="hb-chip" data-status="" aria-pressed="true">All <b>${(list || []).length}</b></button>`
      + STATUS_ORDER.map((s) => `<button type="button" class="hb-chip" data-status="${s}" aria-pressed="false"><span class="hb-dot mp-${s}" aria-hidden="true"></span>${h(STATUS[s])} <b>${n(s)}</b></button>`).join('');
  };

  // ---- Status table: all member states with B2B, B2C and B2G status and the next dated step on the ViDA timeline ----
  const ISO = /^\d{4}-\d{2}-\d{2}$/;
  // Pure: one row per member state. nodes: timeline steps (checked ones with a country code count); today: ISO date.
  // The next step is the earliest one dated today or later; null when the timeline has none for that country.
  function statusRows(list, nodes, today) {
    const t = ISO.test(String(today || '')) ? today : '0000-00-00';
    const steps = (nodes || []).filter((n) => n && n.checked && n.code && ISO.test(n.date || '') && n.date >= t)
      .slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : a.id < b.id ? -1 : 1));
    return (list || []).filter(Boolean).map((p) => {
      const n = steps.find((x) => x.code === p.code);
      // b2bVerified etc.: the status has a saved check; otherwise the table marks it "Not yet checked" (COO audit 1, R6).
      return { code: p.code, name: p.name, b2b: (p.b2b && p.b2b.status) || '', b2c: (p.b2c && p.b2c.status) || '', b2g: (p.b2g && p.b2g.status) || '',
        b2bVerified: !!(p.b2b && p.b2b.verified === true), b2cVerified: !!(p.b2c && p.b2c.verified === true), b2gVerified: !!(p.b2g && p.b2g.verified === true),
        next: n ? { id: n.id, title: n.title, date: n.date, status: n.status, unverified: n.unverified || null } : null };
    });
  }
  const SORT_KEYS = ['name', 'b2b', 'b2c', 'b2g', 'next'];
  // Pure: sorts a copy of the rows. Statuses follow STATUS_ORDER (unclassified last); the next step sorts by date,
  // with "none" last in both directions; ties fall back to the name.
  function sortStatusRows(rows, key, dir) {
    const k = SORT_KEYS.includes(key) ? key : 'name';
    const sign = dir === 'descending' ? -1 : 1;
    const rank = (s) => { const i = STATUS_ORDER.indexOf(s); return i < 0 ? STATUS_ORDER.length : i; };
    const byName = (a, b) => String(a.name).localeCompare(String(b.name), 'en');
    return (rows || []).slice().sort((a, b) => {
      if (k === 'name') return sign * byName(a, b);
      if (k === 'next') {
        if (!a.next || !b.next) return (a.next ? -1 : b.next ? 1 : 0) || byName(a, b);
        return sign * (a.next.date < b.next.date ? -1 : a.next.date > b.next.date ? 1 : 0) || byName(a, b);
      }
      return sign * (rank(a[k]) - rank(b[k])) || byName(a, b);
    });
  }
  // Pure: the table. sort: { key, dir }; statuses: the timeline's status labels. Column headings are buttons; the sorted
  // column carries aria-sort.
  // A status cell: the pill, and "Not yet checked" beside it when the status has no saved check.
  const cell = (status, verified) => `<span class="st-cell">${pill(status)}${ucIf(verified)}</span>`;
  function statusTableHtml(rows, sort, statuses) {
    const s = sort && SORT_KEYS.includes(sort.key) ? sort : { key: 'name', dir: 'ascending' };
    const down = s.dir === 'descending';
    const cols = [['name', 'Member state'], ['b2b', 'B2B'], ['b2c', 'B2C'], ['b2g', 'B2G'], ['next', 'Next dated step']];
    const head = cols.map(([k, label]) => {
      const on = s.key === k;
      return `<th scope="col"${on ? ` aria-sort="${down ? 'descending' : 'ascending'}"` : ''}><button type="button" class="st-sort" data-sort="${k}">${h(label)}<span class="st-arrow${on ? (down ? ' st-down' : ' st-up') : ''}" aria-hidden="true"></span></button></th>`;
    }).join('');
    const body = (rows || []).map((r) => {
      const lower = h(String(r.code).toLowerCase());
      const next = r.next
        ? `<a href="#home" class="st-step" data-step="${h(r.next.id)}"><span class="hb-date">${h(shortDate(r.next.date))}</span> <span class="st-steptitle">${h(r.next.title)}</span></a>${statuses && statuses[r.next.status] ? ` <span class="hb-stepst">${h(statuses[r.next.status])}</span>` : ''}${r.next.unverified ? ' <span class="uc">Partly not yet checked</span>' : ''}`
        : '<span class="hb-none">None on the timeline</span>';
      return `<tr><th scope="row"><a href="#country-${lower}" data-go="country-${lower}">${h(r.name)}</a> <span class="hb-code">${h(r.code)}</span></th>`
        + `<td data-label="B2B">${cell(r.b2b, r.b2bVerified)}</td><td data-label="B2C">${cell(r.b2c, r.b2cVerified)}</td><td data-label="B2G">${cell(r.b2g, r.b2gVerified)}</td><td data-label="Next dated step">${next}</td></tr>`;
    }).join('');
    return '<table class="st-table"><caption class="sr">E-invoicing status of the member states by customer type, with the next dated step on the ViDA timeline. "Not yet checked" marks a status with no saved check against an official source. Select a column heading to sort.</caption>'
      + `<thead><tr>${head}</tr></thead><tbody>${body || '<tr><td colspan="5">No member state matches.</td></tr>'}</tbody></table>`;
  }

  return { h, UC, stamp, isoFromShort, hubTarget, hubHtml, countriesHtml, filterList, statusChips, statusRows, sortStatusRows, statusTableHtml, STATUS, STATUS_ORDER };
})();

// o: { hub: [hubData] for all member states, timeline: { NODES, STATUSES }, legal: library data, rowList: LG.rowList,
//      openCountry(code), go(route), openStep(id) }. Returns { goto(hash) } for the router.
function initHub(o) {
  const $$ = (id) => document.getElementById(id);
  const out = $$('hb-out'), grid = $$('hb-grid');
  const list = (o && Array.isArray(o.hub) ? o.hub : []).filter(Boolean);
  const byCode = Object.fromEntries(list.map((p) => [p.code, p]));
  const codes = list.map((p) => p.code);
  const tl = (o && o.timeline) || {};
  const nodes = (tl.NODES || []).filter((n) => n && n.checked && n.code);
  const legal = o && o.legal;
  const click = (e) => {
    const a = e.target.closest && e.target.closest('[data-go]');
    if (a && o.go) { e.preventDefault(); o.go(a.dataset.go); return; }
    const g = e.target.closest && e.target.closest('[data-hub="guide"]');
    if (g && o.openCountry) {
      // Open the business-to-business scenario for that country, the case the page leads with.
      const sec = $$('sector'), cus = $$('customer');
      if (sec && sec.querySelector('option[value="wholesale"]')) sec.value = 'wholesale';
      if (cus && cus.querySelector('option[value="b2b"]')) cus.value = 'b2b';
      o.openCountry(g.dataset.code); return;
    }
    const cp = e.target.closest && e.target.closest('[data-hub="copy"]');
    if (cp) { copyLink(cp); return; }
    const s = e.target.closest && e.target.closest('[data-step]');
    if (s && o.go) {
      e.preventDefault();
      o.go('home');
      const t = $$('timeline');
      if (t) { try { t.scrollIntoView({ block: 'start' }); } catch (x) { /* no scrolling here */ } }
      if (o.openStep) o.openStep(s.dataset.step);
    }
  };
  async function copyLink(btn) {
    const base = (typeof window !== 'undefined' && window.VIDA_BASE_URL) || `${location.origin}${location.pathname}`;
    const url = `${base}#country-${btn.dataset.code}`;
    const head = btn.closest('.hb-head'), note = head.querySelector('.hb-copied'), box = head.querySelector('.hb-copybox');
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) throw new Error('no clipboard');
      await navigator.clipboard.writeText(url);
      box.hidden = true; note.textContent = 'Link copied.';
    } catch (err) {
      box.value = url; box.hidden = false; box.focus(); box.select();
      note.textContent = 'Copy the selected link.';
    }
  }
  if (out) out.addEventListener('click', click);

  // Member-state index
  if (grid) {
    const chips = $$('hb-chips'), q = $$('hb-q'), count = $$('hb-count');
    let status = '';
    chips.innerHTML = HUB.statusChips(list);
    // Cards or the sortable status table; the same filters apply to both.
    const table = $$('hb-table'), viewBox = $$('hb-view');
    let view = 'cards', sort = { key: 'name', dir: 'ascending' };
    const allRows = HUB.statusRows(list, tl.NODES || [], new Date().toISOString().slice(0, 10));
    const drawTable = (focusKey) => {
      if (!table) return;
      const shown = new Set(HUB.filterList(list, status, q.value).map((p) => p.code));
      table.innerHTML = HUB.statusTableHtml(HUB.sortStatusRows(allRows.filter((r) => shown.has(r.code)), sort.key, sort.dir), sort, tl.STATUSES || {});
      if (focusKey) { const b = table.querySelector(`[data-sort="${focusKey}"]`); if (b) b.focus(); }
    };
    const draw = () => {
      const r = HUB.countriesHtml(list, status, q.value);
      grid.innerHTML = r.html;
      if (view === 'table') drawTable();
      count.textContent = r.shown === list.length ? `All ${list.length} member states.` : r.shown ? `Showing ${r.shown} of ${list.length} member states.` : 'No member state matches.';
    };
    chips.addEventListener('click', (e) => {
      const b = e.target.closest('.hb-chip');
      if (!b) return;
      status = b.dataset.status;
      chips.querySelectorAll('.hb-chip').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      draw();
    });
    q.addEventListener('input', draw);
    grid.addEventListener('click', click);
    if (viewBox && table) {
      viewBox.addEventListener('click', (e) => {
        const b = e.target.closest('[data-view]');
        if (!b) return;
        view = b.dataset.view === 'table' ? 'table' : 'cards';
        viewBox.querySelectorAll('[data-view]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
        grid.hidden = view === 'table'; table.hidden = view !== 'table';
        if (view === 'table') drawTable();
      });
      table.addEventListener('click', (e) => {
        const b = e.target.closest && e.target.closest('[data-sort]');
        if (b) {
          const k = b.dataset.sort;
          sort = { key: k, dir: sort.key === k && sort.dir === 'ascending' ? 'descending' : 'ascending' };
          drawTable(k);
          return;
        }
        click(e);
      });
    }
    draw();
  }

  function goto(hash) {
    if (!out) return;
    const code = HUB.hubTarget(hash, codes);
    if (!code) { out.innerHTML = '<p class="err">This member state could not be found. <a href="#countries" data-go="countries">See all member states</a>.</p>'; return; }
    const i = codes.indexOf(code);
    const entry = legal && Array.isArray(legal.ENTRIES) ? legal.ENTRIES.find((e) => e.level === 'ms' && e.id === code.toLowerCase()) : null;
    const rows = entry && o.rowList ? o.rowList(entry, legal).filter((r) => r.checked) : [];
    out.innerHTML = HUB.hubHtml(byCode[code], {
      steps: nodes.filter((n) => n.code === code).sort((a, b) => (a.date < b.date ? -1 : 1)),
      statuses: tl.STATUSES || {},
      today: new Date().toISOString().slice(0, 10),
      law: entry ? { entry, rows } : null,
      prev: i > 0 ? byCode[codes[i - 1]] : null,
      next: i < codes.length - 1 ? byCode[codes[i + 1]] : null,
    });
    if (typeof glossMark === 'function') glossMark(out);
    try { document.title = `${byCode[code].name} · Member states · ViDA Guide`; } catch (e) { /* title not settable */ }
    const head = out.querySelector('.hb-name');
    if (head) { try { head.focus({ preventScroll: true }); } catch (e) { head.focus(); } }
  }
  return { goto };
}

if (typeof module !== 'undefined') module.exports = HUB;
