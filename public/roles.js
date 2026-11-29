// Role starting points (#for-advisers, #for-in-house, #for-software, #for-platforms): short curated pages made only of
// links into content the guide already holds. Every date, title and status shown comes from the data passed in
// (timeline steps, member-state data, checked legal rows, glossary terms); an item the data does not hold is left out.
// Pure helpers come first (tested in Node); initRoles() wires the #view-roles view.
const RO = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shortDate = (iso) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '')); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ''; };

  // Pages of the guide, with the descriptions the menus already use.
  const PAGES = {
    countries: ['Member states', 'Status, key dates and law for each of the 27'],
    einvoicing: ['Country guide', 'Requirements by member state, sector and customer'],
    compare: ['Compare countries', 'Two to four countries side by side, with a change log'],
    oss: ['OSS and IOSS guide', 'Which scheme applies to sales to consumers'],
    'platform-economy': ['Platform economy', 'ViDA Pillar 2: platforms as deemed suppliers'],
    legal: ['Legal library', 'VAT law citations, official addresses and article maps'],
    'law-compare': ['Compare EU and national law', 'Search checked articles and put them side by side'],
    'legal-eu': ['EU law', 'The VAT Directive, the ViDA acts and related instruments'],
    glossary: ['Glossary', 'ViDA and e-invoicing terms in plain English, with sources'],
    'whats-new': ["What's new", 'Every dated change in the guide, newest first'],
  };

  // Each role: steps (timeline ids), pages (routes), countries (codes, or a status filter on B2B), law ([entry id, topic]), terms (glossary ids).
  const ROLES = [
    { route: 'for-advisers', name: 'Tax advisers', card: 'Dates, country rules, comparisons and the law, for advising clients',
      intro: 'Starting points for advising clients across member states: the dates to watch, each country\'s rules, side-by-side comparisons and the law behind them.',
      steps: ['rc-qrm-expiry', 'clarifications-2027', 'de-2027', 'es-2027', 'svr-2028', 'platform-rule-2028', 'dr-start'],
      pages: ['countries', 'einvoicing', 'compare', 'oss', 'law-compare', 'whats-new'],
      b2b: ['mandatory', 'phased'],
      law: [['eu-vat-dir', 'content'], ['eu-vat-dir', 'deadline'], ['eu-vat-dir', 'reverse'], ['eu-vida-dir', 'einvoice'], ['eu-vida-dir', 'reporting']],
      terms: ['reverse-charge', 'qrm', 'digital-reporting', 'single-vat-registration', 'oss', 'member-state-of-identification'] },
    { route: 'for-in-house', name: 'In-house tax teams', card: 'The rules where you trade, the dates that change your invoicing, the law to check',
      intro: 'Starting points for an in-house tax team: the rules for the member states you trade in, the dates that change your invoicing, and the law to check.',
      steps: ['clarifications-2027', 'de-2027', 'es-2027', 'calloff-new-end', 'svr-2028', 'ioss-supplier-liable-2028', 'dr-start', 'invoice-rules-2030'],
      pages: ['einvoicing', 'countries', 'compare', 'oss', 'legal', 'glossary'],
      law: [['eu-vat-dir', 'content'], ['eu-vat-dir', 'deadline'], ['eu-vat-dir', 'simplified'], ['eu-vat-dir', 'summary'], ['eu-vat-dir', 'retention'], ['eu-vida-dir', 'reporting']],
      terms: ['summary-invoice', 'simplified-invoice', 'recapitulative-statement', 'transfer-of-own-goods', 'acceptance', 'electronic-invoice'] },
    { route: 'for-software', name: 'Software vendors', card: 'EN 16931, e-invoice formats and channels, and when requirements change',
      intro: 'Starting points for e-invoicing software teams: the EN 16931 standard, the national formats and channels, and the dates when the requirements change.',
      steps: ['be-2026', 'pl-2026', 'de-2027', 'es-2027', 'de-2028', 'einvoice-definition-2030', 'dr-start', 'invoice-rules-2030', 'alignment-2035'],
      pages: ['einvoicing', 'countries', 'compare', 'legal'],
      countries: ['BE', 'DE', 'ES', 'FR', 'IT', 'PL'],
      law: [['eu-en16931', 'standard'], ['eu-vat-dir', 'einvoice'], ['eu-vida-dir', 'einvoice'], ['eu-vida-reg', 'reporting']],
      terms: ['en-16931', 'business-term', 'ubl-cii', 'electronic-invoice', 'peppol', 'xrechnung', 'zugferd-factur-x', 'ksef', 'fa3', 'sdi', 'plateforme-agreee', 'verifactu', 'b2g-e-invoicing'] },
    { route: 'for-platforms', name: 'Platform operators', card: 'The ViDA platform rules, their dates and the related OSS and IOSS changes',
      intro: 'Starting points for platform operators: the ViDA platform rules (Pillar 2), their dates on the timeline, and the related OSS and IOSS changes.',
      steps: ['platform-rule-2028', 'platform-delay-ends', 'ioss-supplier-liable-2028', 'svr-2028', 'ioss-150-proposal'],
      pages: ['platform-economy', 'oss', 'legal-eu', 'glossary'],
      law: [['eu-vida-dir', 'platforms'], ['eu-vida-impl', 'platforms'], ['eu-vat-dir', 'platforms'], ['eu-vida-dir', 'oss']],
      terms: ['deemed-supplier', 'facilitating-platform', 'short-term-accommodation', 'ioss', 'oss', 'handling-fee'] },
  ];
  const byRoute = Object.fromEntries(ROLES.map((r) => [r.route, r]));
  const roleFor = (route) => byRoute[String(route || '').replace(/^#/, '').toLowerCase()] || null;

  // Pure: the links of one role, resolved against the data. Anything the data does not hold (an unknown or unchecked
  // step, an unchecked law row, a term that is not cleared) is dropped. ctx: { nodes, statuses, hub, legal, rowList, terms }
  function roleLinks(role, ctx) {
    const c = ctx || {};
    const nodes = Object.fromEntries((c.nodes || []).filter((n) => n && n.checked).map((n) => [n.id, n]));
    const steps = (role.steps || []).map((id) => nodes[id]).filter(Boolean).sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0))
      .map((n) => ({ id: n.id, title: n.title, date: n.date, status: (c.statuses || {})[n.status] || n.status }));
    const pages = (role.pages || []).filter((p) => PAGES[p]).map((p) => ({ route: p, title: PAGES[p][0], sub: PAGES[p][1] }));
    const hub = (c.hub || []).filter(Boolean);
    const hubBy = Object.fromEntries(hub.map((p) => [p.code, p]));
    let countries = [];
    if (role.b2b) countries = hub.filter((p) => p.b2b && role.b2b.includes(p.b2b.status));
    else if (role.countries) countries = role.countries.map((code) => hubBy[code]).filter(Boolean);
    countries = countries.map((p) => ({ code: p.code, name: p.name }));
    const entries = c.legal && Array.isArray(c.legal.ENTRIES) ? c.legal.ENTRIES : [];
    const law = [];
    (role.law || []).forEach(([id, topic]) => {
      const e = entries.find((x) => x.id === id);
      if (!e || e.pending || typeof c.rowList !== 'function') return;
      const row = c.rowList(e, c.legal).find((r) => r.key === topic && r.checked);
      if (row) law.push({ hash: `legal-${e.id}-${row.key}`, title: `${e.name}: ${row.label}`, art: row.art || '' });
    });
    const termsBy = Object.fromEntries((c.terms || []).filter((t) => t && t.id && t.checked).map((t) => [t.id, t]));
    const terms = (role.terms || []).map((id) => termsBy[id]).filter(Boolean).map((t) => ({ id: t.id, term: t.term }));
    return { steps, pages, countries, law, terms };
  }

  const ARROW = '<span aria-hidden="true">→</span>';
  // Pure: the page for one role.
  function roleHtml(role, ctx) {
    if (!role) return '<p class="err">This page could not be found.</p>';
    const l = roleLinks(role, ctx);
    const sec = (id, title, body) => (body ? `<section class="ro-sec card" aria-labelledby="ro-${id}-h"><h2 id="ro-${id}-h">${h(title)}</h2>${body}</section>` : '');
    const steps = l.steps.length ? `<ul class="ro-steps">${l.steps.map((s) => `<li><a class="ro-step" href="#home" data-step="${h(s.id)}"><span class="hb-date">${h(shortDate(s.date))}</span><span class="ro-st">${h(s.title)}</span><span class="hb-stepst">${h(s.status)}</span></a></li>`).join('')}</ul>` : '';
    const pages = l.pages.length ? `<ul class="ro-links">${l.pages.map((p) => `<li><a href="#${h(p.route)}" data-go="${h(p.route)}"><span class="ro-lt">${h(p.title)} ${ARROW}</span><span class="ro-ld">${h(p.sub)}</span></a></li>`).join('')}</ul>` : '';
    const countries = l.countries.length ? `<p class="ro-note">${role.b2b ? 'Member states where B2B e-invoicing is mandatory or being phased in, according to the guide\'s data.' : 'Member-state pages with each country\'s status, key dates, law and sources.'}</p><ul class="ro-chips">${l.countries.map((c) => `<li><a href="#country-${h(c.code.toLowerCase())}" data-go="country-${h(c.code.toLowerCase())}"><span class="hb-code">${h(c.code)}</span> ${h(c.name)}</a></li>`).join('')}</ul>` : '';
    const law = l.law.length ? `<ul class="ro-links">${l.law.map((x) => `<li><a href="#${h(x.hash)}" data-go="${h(x.hash)}"><span class="ro-lt">${h(x.title)} ${ARROW}</span><span class="ro-ld hb-cite">${h(x.art)}</span></a></li>`).join('')}</ul>` : '';
    const terms = l.terms.length ? `<ul class="ro-chips">${l.terms.map((t) => `<li><a href="#glossary-${h(t.id)}" data-go="glossary-${h(t.id)}">${h(t.term)}</a></li>`).join('')}</ul>` : '';
    const others = ROLES.map((r) => `<li><a href="#${h(r.route)}" data-go="${h(r.route)}"${r === role ? ' aria-current="page"' : ''}>${h(r.name)}</a></li>`).join('');
    return `<p class="eyebrow">Start here by role</p><h1 class="hometitle ro-title">For ${h(role.name.toLowerCase())}</h1>`
      + `<p class="lead ro-intro">${h(role.intro)}</p>`
      + `<nav class="ro-switch" aria-label="Other roles"><ul>${others}</ul></nav>`
      + `<div class="ro-grid">`
      + sec('dates', 'Dates to watch', steps ? `<p class="ro-note">Steps on the ViDA timeline. Select one to open it.</p>${steps}` : '')
      + sec('tools', 'Tools in the guide', pages)
      + sec('countries', 'Member states', countries)
      + sec('law', 'Law in the legal library', law ? `<p class="ro-note">Articles checked against the official text.</p>${law}` : '')
      + sec('terms', 'Terms in the glossary', terms)
      + '</div>';
  }

  // Pure: the four cards in the home page's "Start here by role" row.
  function roleCardsHtml() {
    return ROLES.map((r) => `<a class="ro-card" href="#${h(r.route)}" data-go="${h(r.route)}"><span class="ro-ct">${h(r.name)}</span><span class="ro-cd">${h(r.card)}</span></a>`).join('');
  }

  return { ROLES, PAGES, roleFor, roleLinks, roleHtml, roleCardsHtml };
})();

// o: { timeline: { NODES, STATUSES }, hub, legal, rowList, glossary: { TERMS }, go(route), openStep(id) }
function initRoles(o) {
  const $$ = (id) => document.getElementById(id);
  const out = $$('ro-out'), cards = $$('ro-cards');
  const tl = (o && o.timeline) || {};
  const ctx = { nodes: tl.NODES || [], statuses: tl.STATUSES || {}, hub: (o && o.hub) || [], legal: o && o.legal, rowList: o && o.rowList, terms: (o && o.glossary && o.glossary.TERMS) || [] };
  const click = (e) => {
    const s = e.target.closest && e.target.closest('[data-step]');
    if (s) {
      e.preventDefault();
      if (o.go) o.go('home');
      const t = $$('timeline');
      if (t) { try { t.scrollIntoView({ block: 'start' }); } catch (x) { /* no scrolling here */ } }
      if (o.openStep) o.openStep(s.dataset.step);
      return;
    }
    const a = e.target.closest && e.target.closest('[data-go]');
    if (a && o.go) { e.preventDefault(); o.go(a.dataset.go); }
  };
  if (cards) { cards.innerHTML = RO.roleCardsHtml(); cards.addEventListener('click', click); }
  if (!out) return {};
  out.addEventListener('click', click);
  const show = (route) => {
    out.innerHTML = RO.roleHtml(RO.roleFor(route), ctx);
  };
  if (typeof viewHooks !== 'undefined') RO.ROLES.forEach((r) => { viewHooks[r.route] = () => show(r.route); });
  return { show };
}

if (typeof module !== 'undefined') module.exports = RO;
