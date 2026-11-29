// Glossary pop-ups: in the country guide result, the member-state page and the Platform economy page, the first
// occurrence of each glossary term becomes a button that opens a small popover with the term's cleared one-line
// definition, its check date and a link to its glossary entry. Below 720 px the popover is a bottom sheet.
// Pure matching helpers first (tested in Node); initTermPop() wires the DOM. Data: src/glossary.js (cleared terms only).
const GP = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shortDate = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || '')); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ''; };
  const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  // Pure: the names a term is found by: the term itself, the term without its bracketed notes ("Digital reporting
  // (DRR)" also as "Digital reporting"), and its `also` names. Names shorter than two letters are dropped.
  function termNames(t) {
    const out = [];
    const add = (n) => { const s = String(n || '').replace(/\s+/g, ' ').trim(); if (s.length >= 2 && !out.some((x) => x.toLowerCase() === s.toLowerCase())) out.push(s); };
    add(t && t.term);
    add(String((t && t.term) || '').replace(/\s+\([^)]*\)/g, ''));
    (Array.isArray(t && t.also) ? t.also : t && t.also ? [t.also] : []).forEach(add);
    return out;
  }

  // Pure: one matcher per name, longest names first. Matching is case-insensitive on word boundaries (a letter or digit
  // may not touch either end). Two-letter names (BT, PA) are abbreviations, so they match in capitals only.
  function buildMatchers(terms) {
    const list = [];
    (Array.isArray(terms) ? terms : []).filter((t) => t && typeof t.id === 'string' && ID.test(t.id) && t.term && t.short && t.checked).forEach((t) => {
      termNames(t).forEach((name) => {
        const body = reEsc(name).replace(/ /g, '\\s+');
        list.push({ id: t.id, name, re: new RegExp(`(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}])`, name.length <= 2 ? 'gu' : 'giu') });
      });
    });
    return list.sort((a, b) => b.name.length - a.name.length);
  }

  // Pure: the matches to mark in one piece of text: [{ start, end, id }] in text order, never overlapping, at most one per
  // term, and none for ids already in `used` (a Set, updated in place so the next text node skips them).
  function findMatches(text, matchers, used) {
    const s = String(text || '');
    const done = used instanceof Set ? used : new Set();
    if (!s.trim()) return [];
    const cand = [];
    (matchers || []).forEach((m) => {
      if (done.has(m.id)) return;
      m.re.lastIndex = 0;
      let r;
      while ((r = m.re.exec(s))) { cand.push({ start: r.index, end: r.index + r[0].length, id: m.id }); if (!r[0].length) m.re.lastIndex += 1; }
    });
    cand.sort((a, b) => a.start - b.start || (b.end - b.start) - (a.end - a.start));
    const out = [];
    cand.forEach((c) => {
      if (done.has(c.id) || out.some((o) => c.start < o.end && o.start < c.end)) return;
      out.push(c); done.add(c.id);
    });
    return out.sort((a, b) => a.start - b.start);
  }

  // Pure: the popover's content for one term.
  function popHtml(t) {
    if (!t) return '';
    return `<div class="gp-head"><p class="gp-term" id="gp-title">${h(t.term)}</p><button type="button" class="gp-close" data-gp-close aria-label="Close">×</button></div>`
      + `<p class="gp-def">${h(t.short)}</p>`
      + `<p class="gp-meta"><span class="hb-date">Checked ${h(shortDate(t.checked))}</span> · <a href="#glossary-${h(t.id)}" data-gp-go="glossary-${h(t.id)}">Open in the glossary</a></p>`;
  }

  // Elements whose text is never marked: links, buttons, headings, form controls, code and the paper invoice.
  const SKIP = 'a, button, h1, h2, h3, h4, h5, h6, label, select, option, textarea, input, code, pre, summary, svg, script, style, .invoice, .gp-pop, [data-no-gloss]';

  return { termNames, buildMatchers, findMatches, popHtml, SKIP, shortDate };
})();

// The function the views call after drawing (render(), the member-state page). Set by initTermPop().
let glossMarkImpl = null;
function glossMark(root) { if (glossMarkImpl) glossMarkImpl(root); }

// o: { data: { TERMS } or null, go(route) }
function initTermPop(o) {
  const terms = ((o && o.data && o.data.TERMS) || []).filter((t) => t && t.checked);
  const byId = Object.fromEntries(terms.map((t) => [t.id, t]));
  const matchers = GP.buildMatchers(terms);
  if (!matchers.length || typeof document === 'undefined') return {};
  const mq = window.matchMedia ? window.matchMedia('(max-width: 719px)') : { matches: false };
  const pop = document.createElement('div');
  pop.id = 'gp-pop'; pop.className = 'gp-pop'; pop.hidden = true;
  pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-modal', 'false'); pop.setAttribute('aria-labelledby', 'gp-title'); pop.tabIndex = -1;
  document.body.appendChild(pop);
  let owner = null;

  function mark(root) {
    if (!root || !root.ownerDocument) return;
    if (root.dataset && root.dataset.glossed === '1' && root.querySelector('.gp-term-btn')) return;
    const used = new Set();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentElement && !n.parentElement.closest(GP.SKIP) && n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT),
    });
    const texts = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) texts.push(n);
    texts.forEach((node) => {
      const text = node.nodeValue;
      const hits = GP.findMatches(text, matchers, used);
      if (!hits.length) return;
      const frag = document.createDocumentFragment();
      let at = 0;
      hits.forEach((m) => {
        if (m.start > at) frag.appendChild(document.createTextNode(text.slice(at, m.start)));
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'gp-term-btn'; b.dataset.term = m.id;
        b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'gp-pop'); b.setAttribute('aria-haspopup', 'dialog');
        b.textContent = text.slice(m.start, m.end);
        frag.appendChild(b);
        at = m.end;
      });
      if (at < text.length) frag.appendChild(document.createTextNode(text.slice(at)));
      node.parentNode.replaceChild(frag, node);
    });
    if (root.dataset) root.dataset.glossed = '1';
  }

  function place() {
    if (!owner || pop.hidden) return;
    const sheet = mq.matches;
    pop.classList.toggle('gp-sheet', sheet);
    if (sheet) { pop.style.left = ''; pop.style.top = ''; return; }
    const r = owner.getBoundingClientRect();
    const w = pop.offsetWidth, vw = document.documentElement.clientWidth;
    const left = Math.max(8, Math.min(r.left + window.scrollX, window.scrollX + vw - w - 8));
    pop.style.left = `${Math.round(left)}px`;
    pop.style.top = `${Math.round(r.bottom + window.scrollY + 6)}px`;
  }
  function close(refocus) {
    if (!owner) return;
    const b = owner;
    owner = null;
    pop.hidden = true; pop.innerHTML = '';
    b.setAttribute('aria-expanded', 'false');
    if (refocus && b.isConnected) b.focus();
  }
  function open(b) {
    const t = byId[b.dataset.term];
    if (!t) return;
    if (owner) close(false);
    owner = b;
    pop.innerHTML = GP.popHtml(t);
    pop.hidden = false;
    b.setAttribute('aria-expanded', 'true');
    place();
    try { pop.focus({ preventScroll: true }); } catch (e) { pop.focus(); }
  }

  document.addEventListener('click', (e) => {
    const b = e.target.closest && e.target.closest('.gp-term-btn');
    if (b) { if (owner === b) close(true); else open(b); return; }
    if (!owner) return;
    if (pop.contains(e.target)) {
      if (e.target.closest('[data-gp-close]')) { close(true); return; }
      const a = e.target.closest('[data-gp-go]');
      if (a) { e.preventDefault(); close(false); if (o.go) o.go(a.dataset.gpGo); }
      return;
    }
    // A click outside closes it; focus goes back to the term unless the click landed on something focusable.
    const focusable = e.target.closest && e.target.closest('a, button, input, select, textarea, [tabindex]');
    close(!focusable);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && owner) { e.preventDefault(); close(true); } });
  pop.addEventListener('focusout', (e) => { if (owner && e.relatedTarget && !pop.contains(e.relatedTarget) && e.relatedTarget !== owner) close(false); });
  window.addEventListener('resize', place);
  window.addEventListener('hashchange', () => close(false));

  glossMarkImpl = mark;
  const pf = document.getElementById('view-platform');
  if (pf) mark(pf);
  return { mark, close };
}

if (typeof module !== 'undefined') module.exports = GP;
