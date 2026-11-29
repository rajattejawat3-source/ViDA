// Site-wide search: one index over pages, member states, ViDA timeline steps, glossary terms and checked law articles.
// Pure helpers come first (tested in Node); initSearch() wires the header search box.
// Only data the page already shows is indexed, so search can never surface unverified text.
const SR = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fold = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shortDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ''; };
  const clip = (s, n) => { const t = String(s || ''); return t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t; };

  const LABELS = { country: 'Member states', page: 'Pages', step: 'ViDA timeline', term: 'Glossary', article: 'Law articles' };
  const ORDER = ['country', 'page', 'step', 'term', 'article'];
  const BONUS = { country: 6, page: 4, term: 3, step: 2, article: 0 };
  const STATUS = { mandatory: 'Mandatory', phased: 'Phased in', planned: 'Planned', ondemand: 'On request', voluntary: 'Voluntary' };
  // Names people also search by: the country's own name(s); Greece's VAT number prefix is EL.
  const ALIASES = {
    AT: 'Österreich', BE: 'België Belgique Belgien', BG: 'България', CY: 'Κύπρος', CZ: 'Česko Czech Republic', DE: 'Deutschland',
    DK: 'Danmark', EE: 'Eesti', ES: 'España', FI: 'Suomi', GR: 'Hellas Ελλάδα EL', HR: 'Hrvatska', HU: 'Magyarország', IE: 'Éire',
    IT: 'Italia', LT: 'Lietuva', LU: 'Lëtzebuerg', LV: 'Latvija', NL: 'Nederland Holland', PL: 'Polska', RO: 'România',
    SE: 'Sverige', SI: 'Slovenija', SK: 'Slovensko',
  };
  const PAGES = [
    { route: 'home', title: 'ViDA timeline', sub: 'Every ViDA step from 2025 to 2035', kw: 'overview home deadlines dates flow chart pillars' },
    { route: 'countries', title: 'Member states', sub: 'All 27 member states at a glance', kw: 'countries map status overview' },
    { route: 'einvoicing', title: 'Country guide', sub: 'Requirements by member state, sector and customer', kw: 'sample invoice requirements e-invoicing checklist product vat rate' },
    { route: 'compare', title: 'Compare countries', sub: 'Two to four member states side by side', kw: 'comparison side by side change log' },
    { route: 'oss', title: 'OSS and IOSS guide', sub: 'Which scheme applies to sales to consumers', kw: 'one stop shop import distance sales union non-union' },
    { route: 'platform-economy', title: 'Platform economy', sub: 'ViDA Pillar 2: platforms as deemed suppliers', kw: 'pillar 2 deemed supplier accommodation transport platforms' },
    { route: 'legal', title: 'Legal library', sub: 'Citations and official addresses by jurisdiction', kw: 'law citations articles directive regulation acts' },
    { route: 'law-compare', title: 'Compare EU and national law', sub: 'Search checked articles side by side', kw: 'articles compare directive national law' },
    { route: 'glossary', title: 'Glossary', sub: 'ViDA and e-invoicing terms in plain English', kw: 'terms definitions jargon abbreviations' },
    { route: 'whats-new', title: "What's new", sub: 'Every dated change in the guide, newest first', kw: 'updates changes news recent latest feed' },
    { route: 'how-we-check', title: 'How we check', sub: 'Sources, verification and what the labels mean', kw: 'method methodology sources verification trust checked labels' },
    { route: 'privacy', title: 'Privacy', sub: 'What the guide keeps about you, and where it goes', kw: 'privacy cookies analytics tracking data storage localstorage personal data gdpr login session email' },
    { route: 'legal-notice', title: 'Legal notice', sub: 'Who publishes the guide', kw: 'publisher imprint impressum about legal notice' },
    { route: 'for-advisers', title: 'For tax advisers', sub: 'Start here: dates, country rules, comparisons and the law', kw: 'role adviser advisor consultant accountant firm practitioner clients start here' },
    { route: 'for-in-house', title: 'For in-house tax teams', sub: 'Start here: rules where you trade, dates and the law to check', kw: 'role in-house inhouse corporate tax team department finance compliance start here' },
    { route: 'for-software', title: 'For software vendors', sub: 'Start here: EN 16931, e-invoice formats and dates', kw: 'role software vendor developer erp provider integrator en 16931 ubl cii peppol xrechnung ksef formats start here' },
    { route: 'for-platforms', title: 'For platform operators', sub: 'Start here: the ViDA platform rules and their dates', kw: 'role platform operator marketplace accommodation rental transport deemed supplier pillar 2 start here' },
  ];

  const item = (type, title, sub, route, text, extra) => Object.assign({ type, title, sub: sub || '', route, titleF: fold(title), textF: fold(`${title} ${text || ''}`) }, extra || {});

  // Flattens the legal library into checked article rows. rowList is LG.rowList (it hides unchecked text).
  function articlesFrom(legal, rowList) {
    if (!legal || !Array.isArray(legal.ENTRIES) || typeof rowList !== 'function') return [];
    const out = [];
    legal.ENTRIES.forEach((e) => {
      if (e.pending) return;
      rowList(e, legal).filter((r) => r.checked).forEach((r) => out.push({ id: e.id, name: e.name, code: e.code, cite: (e.main && e.main.cite) || '', topic: r.key, label: r.label, art: r.art }));
    });
    return out;
  }

  // src: { routes, countries:[{code,name}], hub:[hubData], timeline:{NODES,LANES,STATUSES}, articles:[...], glossary:[{id,term,short,also}] }
  function buildIndex(src) {
    const s = src || {};
    const routes = Array.isArray(s.routes) ? s.routes : null;
    const idx = [];
    PAGES.filter((p) => !routes || routes.includes(p.route)).forEach((p) => idx.push(item('page', p.title, p.sub, p.route, p.kw)));
    const hub = Object.fromEntries((s.hub || []).filter(Boolean).map((c) => [c.code, c]));
    (s.countries || []).forEach((c) => {
      const p = hub[c.code] || {};
      const b2b = p.b2b || {};
      const words = [c.code, p.vatPrefix, ALIASES[c.code], b2b.headline, (b2b.formats || []).join(' '), b2b.channel, (b2b.details || []).join(' '),
        p.b2g && p.b2g.channel, p.b2g && (p.b2g.formats || []).join(' ')].filter(Boolean).join(' ');
      const sub = [STATUS[b2b.status] ? `B2B: ${STATUS[b2b.status]}` : '', clip(b2b.headline, 110)].filter(Boolean).join(' · ');
      idx.push(item('country', c.name, sub, `country-${String(c.code).toLowerCase()}`, words, { code: c.code, codes: [fold(c.code), fold(p.vatPrefix || c.code)] }));
    });
    const tl = s.timeline || {};
    const lanes = Object.fromEntries((tl.LANES || []).map((l) => [l.id, String(l.name || l.id).split(':')[0]]));
    (tl.NODES || []).filter((n) => n && n.checked).forEach((n) => {
      const sub = [shortDate(n.date), lanes[n.lane], tl.STATUSES && tl.STATUSES[n.status]].filter(Boolean).join(' · ');
      idx.push(item('step', n.title, sub, 'home', `${n.text || ''} ${(n.who || []).join(' ')} ${n.code || ''} ${n.date || ''}`, { step: n.id, date: n.date }));
    });
    (s.glossary || []).forEach((g) => idx.push(item('term', g.term, clip(g.short, 120), `glossary-${g.id}`, `${g.also || ''} ${g.short || ''}`)));
    (s.articles || []).forEach((a) => idx.push(item('article', `${a.name}: ${a.label}`, clip(a.art, 120), `legal-${a.id}-${a.topic}`, `${a.code} ${a.cite} ${a.art}`)));
    return idx;
  }

  function score(it, tokens, q) {
    let total = 0;
    for (const t of tokens) {
      let s = 0;
      const short = t.length <= 3; // "el", "oss": only codes and word starts, never letters inside words
      if (it.titleF.startsWith(t)) s = 30;
      else if (it.titleF.includes(` ${t}`)) s = 20;
      else if (!short && it.titleF.includes(t)) s = 12;
      else if (short ? (it.textF.startsWith(t) || it.textF.includes(` ${t}`)) : it.textF.includes(t)) s = 5;
      if (it.codes && it.codes.includes(t)) s = Math.max(s, 60);
      if (it.date && /^\d{4}$/.test(t) && it.date.startsWith(t)) s = Math.max(s, 40); // a year finds that year's steps first
      if (!s) return 0;
      total += s;
    }
    if (it.titleF === q) total += 50;
    return total + BONUS[it.type];
  }

  // Returns { groups: [{ type, label, items }], flat, total }. At most `perGroup` per type and `limit` overall.
  function runSearch(index, query, limit, perGroup) {
    const q = fold(query).replace(/\s+/g, ' ').trim();
    const empty = { groups: [], flat: [], total: 0 };
    if (q.length < 2 || !Array.isArray(index)) return empty;
    const tokens = q.split(' ').filter((t) => t.length > 0).slice(0, 6);
    const hits = index.map((it) => ({ it, s: score(it, tokens, q) })).filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.it.title.localeCompare(b.it.title));
    const max = Math.min(Math.max(Math.floor(Number(limit)) || 12, 1), 50), per = Math.max(Math.floor(Number(perGroup)) || 5, 1);
    // Groups follow their best match, so "platform" lists the Platform economy page before countries that mention platforms.
    const groups = [];
    ORDER.forEach((type) => {
      const mine = hits.filter((x) => x.it.type === type);
      if (mine.length) groups.push({ type, label: LABELS[type], best: mine[0].s, items: mine.slice(0, per).map((x) => x.it) });
    });
    groups.sort((a, b) => b.best - a.best || ORDER.indexOf(a.type) - ORDER.indexOf(b.type));
    // Trim to the overall limit, keeping the group order.
    let left = max;
    groups.forEach((g) => { g.items = g.items.slice(0, Math.max(left, 0)); left -= g.items.length; });
    const kept = groups.filter((g) => g.items.length).map((g) => ({ type: g.type, label: g.label, items: g.items }));
    return { groups: kept, flat: kept.flatMap((g) => g.items), total: hits.length };
  }

  function resultsHtml(res, query) {
    if (!res.flat.length) return String(query || '').trim().length < 2 ? '' : `<p class="ss-none">Nothing found for “${h(clip(query, 40))}”. Try a country, a date, a topic such as “reverse charge”, or a term such as “DRR”.</p>`;
    let i = 0;
    return res.groups.map((g) => `<div class="ss-group" role="presentation"><p class="ss-glabel" role="presentation">${h(g.label)}</p>`
      + g.items.map((it) => {
        const id = `ss-opt-${i++}`;
        return `<a role="option" id="${id}" class="ss-opt ss-${h(it.type)}" href="#${h(it.route)}" data-route="${h(it.route)}"${it.step ? ` data-step="${h(it.step)}"` : ''} aria-selected="false">`
          + `<span class="ss-t">${h(it.title)}</span>${it.sub ? `<span class="ss-s">${h(it.sub)}</span>` : ''}</a>`;
      }).join('') + '</div>').join('')
      + (res.total > res.flat.length ? `<p class="ss-more">${res.total - res.flat.length} more matches. Add a word to narrow the search.</p>` : '');
  }

  return { h, fold, buildIndex, runSearch, resultsHtml, articlesFrom, PAGES, ALIASES };
})();

// Header search box. o.getIndex() returns the index (built once data has loaded), o.go(route) navigates,
// o.openStep(id) opens a timeline step. "/" focuses the box from anywhere except a text field.
function initSearch(o) {
  const box = document.getElementById('sitesearch');
  const input = document.getElementById('ss-q');
  const list = document.getElementById('ss-results');
  if (!box || !input || !list) return { refresh() {} };
  box.hidden = false;
  let index = null, active = -1;
  const opts = () => Array.from(list.querySelectorAll('.ss-opt'));
  const setActive = (n) => {
    const all = opts();
    active = all.length ? (n + all.length) % all.length : -1;
    all.forEach((el, i) => el.setAttribute('aria-selected', i === active ? 'true' : 'false'));
    if (active >= 0) { input.setAttribute('aria-activedescendant', all[active].id); all[active].scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant');
  };
  const open = (on) => { list.hidden = !on; input.setAttribute('aria-expanded', on ? 'true' : 'false'); box.classList.toggle('open', on); };
  const run = () => {
    if (!index) index = o.getIndex ? o.getIndex() : [];
    const q = input.value;
    const res = SR.runSearch(index, q, 14, 5);
    list.innerHTML = SR.resultsHtml(res, q);
    active = -1; input.removeAttribute('aria-activedescendant');
    open(q.trim().length >= 2);
  };
  const choose = (el) => {
    if (!el) return;
    const route = el.dataset.route, step = el.dataset.step;
    open(false); input.value = ''; input.blur();
    if (o.go) o.go(route);
    if (step && o.openStep) o.openStep(step);
  };
  input.addEventListener('input', run);
  input.addEventListener('focus', () => { if (input.value.trim().length >= 2) run(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (list.hidden) run(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') { const all = opts(); if (all.length) { e.preventDefault(); choose(all[active >= 0 ? active : 0]); } }
    else if (e.key === 'Escape') { if (!list.hidden) { e.preventDefault(); open(false); } else { input.value = ''; input.blur(); } }
  });
  list.addEventListener('mousedown', (e) => { if (e.target.closest('.ss-opt')) e.preventDefault(); }); // keep focus until click
  list.addEventListener('click', (e) => { const el = e.target.closest('.ss-opt'); if (el) { e.preventDefault(); choose(el); } });
  document.addEventListener('click', (e) => { if (!box.contains(e.target)) open(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    e.preventDefault(); input.focus();
  });
  const toggle = document.getElementById('ss-toggle');
  if (toggle) toggle.addEventListener('click', () => { const on = !box.classList.contains('show'); box.classList.toggle('show', on); toggle.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) input.focus(); });
  return { refresh() { index = null; if (!list.hidden) run(); } };
}

if (typeof module !== 'undefined') module.exports = SR;
