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
    { route: 'checker', title: 'Invoice checker', sub: 'Check a UBL e-invoice file in your browser', kw: 'validate xml ubl peppol check invoice file credit note errors' },
    { route: 'readiness', title: 'Readiness check', sub: 'Answer a few questions and see what is left to do', kw: 'readiness questionnaire checklist deadlines preparation' },
    { route: 'for-accountants', title: 'For accountants: Manual and Pro', sub: 'What the free Manual does and what Pro adds', kw: 'accountant bookkeeper clients pro manual invoicing' },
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

  // Folded text with hyphens, dashes and slashes read as spaces.
  const norm = (s) => fold(s).replace(/[-‐‑–—_/]+/g, ' ').replace(/\s+/g, ' ').trim();
  const item = (type, title, sub, route, text, extra) => {
    const titleF = norm(title), textF = norm(`${title} ${text || ''}`);
    return Object.assign({ type, title, sub: sub || '', route, titleF, textF, titleS: titleF.replace(/ /g, ''), textS: textF.replace(/ /g, '') }, extra || {});
  };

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
      idx.push(item('country', c.name, sub, `country-${String(c.code).toLowerCase()}`, words, { code: c.code, cc: c.code, codes: [fold(c.code), fold(p.vatPrefix || c.code)] }));
    });
    const tl = s.timeline || {};
    const lanes = Object.fromEntries((tl.LANES || []).map((l) => [l.id, String(l.name || l.id).split(':')[0]]));
    (tl.NODES || []).filter((n) => n && n.checked).forEach((n) => {
      const sub = [shortDate(n.date), lanes[n.lane], tl.STATUSES && tl.STATUSES[n.status]].filter(Boolean).join(' · ');
      idx.push(item('step', n.title, sub, 'home', `${n.text || ''} ${(n.who || []).join(' ')} ${n.code || ''} ${n.date || ''}`, { step: n.id, date: n.date, cc: n.code || null }));
    });
    (s.glossary || []).forEach((g) => idx.push(item('term', g.term, clip(g.short, 120), `glossary-${g.id}`, `${g.also || ''} ${g.short || ''}`)));
    (s.articles || []).forEach((a) => idx.push(item('article', `${a.name}: ${a.label}`, clip(a.art, 120), `legal-${a.id}-${a.topic}`, `${a.code} ${a.cite} ${a.art} ${a.topic}`, { cc: a.code })));
    return idx;
  }

  function score(it, tokens, q) {
    let total = 0;
    for (const t of tokens) {
      const s = tokenScore(it, t);
      if (!s) return 0;
      total += s;
    }
    if (it.titleF === q) total += 50;
    return total + BONUS[it.type];
  }

  // Spelling variants: hyphens, slashes and spaces are the same ("e-invoicing", "e invoicing", "einvoicing",
  // see norm and tokensOf), and a simple plural also finds the singular ("invoices" finds "invoice", see stem).
  function tokensOf(q) {
    const raw = q.split(' ').filter(Boolean);
    const out = [];
    for (let i = 0; i < raw.length; i++) {
      // A lone letter joins the next word: "e invoicing" and "e-invoicing" are searched as "einvoicing".
      if (raw[i].length === 1 && /[a-z]/.test(raw[i]) && i + 1 < raw.length) { out.push(raw[i] + raw[i + 1]); i++; } else out.push(raw[i]);
    }
    return out.slice(0, 6);
  }
  function stem(t) {
    if (t.length <= 3) return t;
    if (t.length > 5 && /ies$/.test(t)) return `${t.slice(0, -3)}y`;
    if (/(s|x|ch|sh)es$/.test(t)) return t.slice(0, -2);
    if (/[^s]s$/.test(t)) return t.slice(0, -1);
    return t;
  }
  function tokenScore(it, tok) {
    let best = 0;
    for (const t of tok === stem(tok) ? [tok] : [tok, stem(tok)]) {
      let s = 0;
      const short = t.length <= 3; // "el", "oss": only codes and word starts, never letters inside words
      if (it.titleF.startsWith(t)) s = 30;
      else if (it.titleF.includes(` ${t}`)) s = 20;
      else if (!short && it.titleF.includes(t)) s = 12;
      else if (short ? (it.textF.startsWith(t) || it.textF.includes(` ${t}`)) : it.textF.includes(t)) s = 5;
      else if (t.length >= 6 && it.titleS.includes(t)) s = 12; // "einvoicing" in "E-invoicing ..."
      else if (t.length >= 6 && it.textS.includes(t)) s = 5;
      if (it.codes && it.codes.includes(t)) s = Math.max(s, 60);
      if (it.date && /^\d{4}$/.test(t) && it.date.startsWith(t)) s = Math.max(s, 40); // a year finds that year's steps first
      best = Math.max(best, s);
    }
    return best;
  }

  // Country names, own names and codes, read from the index. Codes count only as the first or last word,
  // so "vat at import" is not a search for Austria.
  function countryWords(index) {
    const names = [], codes = {};
    index.forEach((it) => {
      if (it.type !== 'country' || !it.code) return;
      names.push([it.titleF, it.code]);
      norm(ALIASES[it.code] || '').split(' ').filter((w) => w.length >= 4 && w !== 'republic').forEach((w) => names.push([w, it.code]));
      (it.codes || []).forEach((c) => { codes[c] = it.code; });
    });
    if (names.some(([, c]) => c === 'CZ')) names.push(['czech republic', 'CZ']);
    return { names: names.sort((a, b) => b[0].length - a[0].length), codes };
  }
  // A country plus other words ("germany deadline", "nl retention", "germany 2027"): { code, rest } or null.
  function countryQuery(index, q, tokens) {
    if (tokens.length < 2) return null;
    const { names, codes } = countryWords(index);
    for (const [name, code] of names) {
      if (!` ${q} `.includes(` ${name} `)) continue;
      const rest = tokensOf(` ${q} `.replace(` ${name} `, ' ').trim());
      return rest.length ? { code, rest } : null;
    }
    const last = tokens.length - 1;
    for (const i of [0, last]) if (codes[tokens[i]]) return { code: codes[tokens[i]], rest: tokens.filter((_, j) => j !== i) };
    return null;
  }
  // That country's items come first: a checked law article on the topic, then its timeline steps in a named year,
  // then its member-state page, which is always offered.
  function countryScore(it, cq) {
    if (it.cc !== cq.code) return 0;
    if (it.type === 'country') return 1000 + cq.rest.reduce((n, t) => n + tokenScore(it, t), 0);
    let s = 0;
    for (const t of cq.rest) { const x = tokenScore(it, t); if (!x) return 0; s += x; }
    const year = cq.rest.some((t) => /^\d{4}$/.test(t) && it.date && it.date.startsWith(t));
    return s + (it.type === 'article' ? 2000 : it.type === 'step' && year ? 3000 : 500);
  }

  // Levenshtein distance, stopping early above `max`.
  function distance(a, b, max) {
    if (Math.abs(a.length - b.length) > max) return max + 1;
    let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
    for (let i = 1; i <= a.length; i++) {
      const cur = [i];
      let low = i;
      for (let j = 1; j <= b.length; j++) {
        cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
        low = Math.min(low, cur[j]);
      }
      if (low > max) return max + 1;
      prev = cur;
    }
    return prev[b.length];
  }
  // "Did you mean ...?": the closest country or page name within one letter (short words) or two letters.
  function suggestFor(index, q, tokens) {
    const names = index.filter((it) => it.type === 'country' || it.type === 'page').map((it) => it.title);
    const near = (word) => {
      const max = word.length >= 5 ? 2 : 1;
      let best = null, bestD = max + 1;
      names.forEach((n) => { const d = distance(word, norm(n), max); if (d < bestD && d > 0) { best = n; bestD = d; } });
      return best ? { name: best, d: bestD } : null;
    };
    if (q.length >= 3) { const whole = near(q); if (whole) return whole.name; }
    let pick = null;
    tokens.forEach((t, i) => { if (t.length >= 4 && !/^\d+$/.test(t)) { const n = near(t); if (n && (!pick || n.d < pick.d)) pick = { i, ...n }; } });
    if (!pick) return null;
    return tokens.map((t, i) => (i === pick.i ? pick.name : t)).join(' ');
  }

  function hitsFor(index, q, tokens) {
    const cq = countryQuery(index, q, tokens);
    return index.map((it) => ({ it, s: (cq && countryScore(it, cq)) || score(it, tokens, q) })).filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s || a.it.title.localeCompare(b.it.title));
  }

  // Returns { groups: [{ type, label, items }], flat, total } and, when nothing matches, `suggest` (a query to try instead).
  // At most `perGroup` per type and `limit` overall.
  function runSearch(index, query, limit, perGroup) {
    const q = norm(query);
    const empty = { groups: [], flat: [], total: 0 };
    if (q.length < 2 || !Array.isArray(index)) return empty;
    const tokens = tokensOf(q);
    const hits = hitsFor(index, q, tokens);
    if (!hits.length) {
      const suggest = suggestFor(index, q, tokens);
      return suggest && hitsFor(index, norm(suggest), tokensOf(norm(suggest))).length ? { ...empty, suggest } : empty;
    }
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

  // prefix keeps option ids unique when more than one search box is on the page.
  function resultsHtml(res, query, prefix) {
    const pre = /^[a-z][a-z0-9-]*$/.test(String(prefix || '')) ? prefix : 'ss-opt';
    if (!res.flat.length) {
      if (String(query || '').trim().length < 2) return '';
      const dym = res.suggest ? ` Did you mean <button type="button" class="ss-dym" data-q="${h(res.suggest)}">${h(res.suggest)}</button>?` : ' Try a country, a date, a topic such as “reverse charge”, or a term such as “DRR”.';
      return `<p class="ss-none">Nothing found for “${h(clip(query, 40))}”.${dym}</p>`;
    }
    let i = 0;
    return res.groups.map((g) => `<div class="ss-group" role="presentation"><p class="ss-glabel" role="presentation">${h(g.label)}</p>`
      + g.items.map((it) => {
        const id = `${pre}-${i++}`;
        return `<a role="option" id="${id}" class="ss-opt ss-${h(it.type)}" href="#${h(it.route)}" data-route="${h(it.route)}"${it.step ? ` data-step="${h(it.step)}"` : ''} aria-selected="false">`
          + `<span class="ss-t">${h(it.title)}</span>${it.sub ? `<span class="ss-s">${h(it.sub)}</span>` : ''}</a>`;
      }).join('') + '</div>').join('')
      + (res.total > res.flat.length ? `<p class="ss-more">${res.total - res.flat.length} more matches. Add a word to narrow the search.</p>` : '');
  }

  return { h, fold, norm, buildIndex, runSearch, resultsHtml, articlesFrom, distance, PAGES, ALIASES };
})();

// Search boxes: the header box (#sitesearch) and the home hero box (#hero-search) share one index and one results UI.
// o.getIndex() returns the index (built once data has loaded), o.go(route) navigates, o.openStep(id) opens a timeline step.
// "/" focuses the hero box on the home view and the header box elsewhere, from anywhere except a text field.
function initSearch(o) {
  let index = null;
  const getIndex = () => { if (!index) index = o.getIndex ? o.getIndex() : []; return index; };
  function bind(box, input, list, prefix) {
    if (!box || !input || !list) return null;
    box.hidden = false;
    let active = -1;
    const opts = () => Array.from(list.querySelectorAll('.ss-opt'));
    const setActive = (n) => {
      const all = opts();
      active = all.length ? (n + all.length) % all.length : -1;
      all.forEach((el, i) => el.setAttribute('aria-selected', i === active ? 'true' : 'false'));
      if (active >= 0) { input.setAttribute('aria-activedescendant', all[active].id); all[active].scrollIntoView({ block: 'nearest' }); } else input.removeAttribute('aria-activedescendant');
    };
    const open = (on) => { list.hidden = !on; input.setAttribute('aria-expanded', on ? 'true' : 'false'); box.classList.toggle('open', on); };
    const run = () => {
      const q = input.value;
      const res = SR.runSearch(getIndex(), q, 14, 5);
      list.innerHTML = SR.resultsHtml(res, q, prefix);
      active = -1; input.removeAttribute('aria-activedescendant');
      open(q.trim().length >= 2);
    };
    const retry = (q) => { input.value = q; input.focus(); run(); };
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
      else if (e.key === 'Enter') {
        const all = opts();
        if (all.length) { e.preventDefault(); choose(all[active >= 0 ? active : 0]); return; }
        const dym = list.querySelector('.ss-dym');
        if (dym) { e.preventDefault(); retry(dym.dataset.q); }
      }
      else if (e.key === 'Escape') { if (!list.hidden) { e.preventDefault(); open(false); } else { input.value = ''; input.blur(); } }
    });
    list.addEventListener('mousedown', (e) => { if (e.target.closest('.ss-opt')) e.preventDefault(); }); // keep focus until click
    list.addEventListener('click', (e) => {
      const dym = e.target.closest('.ss-dym');
      if (dym) { e.preventDefault(); retry(dym.dataset.q); return; }
      const el = e.target.closest('.ss-opt'); if (el) { e.preventDefault(); choose(el); }
    });
    // A click on "Did you mean" re-renders the list, so its target is no longer in the page by now: keep the list open.
    document.addEventListener('click', (e) => { if (e.target.isConnected && !box.contains(e.target)) open(false); });
    return { input, refresh() { if (!list.hidden) run(); } };
  }
  const $id = (id) => document.getElementById(id);
  const header = bind($id('sitesearch'), $id('ss-q'), $id('ss-results'), 'ss-opt');
  const hero = bind($id('hero-search'), $id('hs-q'), $id('hs-results'), 'hs-opt');
  const boxes = [header, hero].filter(Boolean);
  if (!boxes.length) return { refresh() {} };
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey) return;
    const t = e.target, tag = t && t.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (t && t.isContentEditable)) return;
    // The hero box is visible only on the home view.
    const target = hero && hero.input.getClientRects().length ? hero : header;
    if (!target) return;
    e.preventDefault(); target.input.focus();
  });
  const toggle = $id('ss-toggle'), box = $id('sitesearch');
  if (toggle && box && header) toggle.addEventListener('click', () => { const on = !box.classList.contains('show'); box.classList.toggle('show', on); toggle.setAttribute('aria-expanded', on ? 'true' : 'false'); if (on) header.input.focus(); });
  return { refresh() { index = null; boxes.forEach((b) => b.refresh()); } };
}

if (typeof module !== 'undefined') module.exports = SR;
