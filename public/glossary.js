// Glossary: ViDA and e-invoicing terms in plain English, A to Z, each tied to the official source it was checked against.
// Pure helpers come first (tested in Node); initGlossary() wires the #glossary view. Data comes from src/glossary.js.
const GL = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const fold = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const shortDate = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || '')); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ''; };
  const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  const SRC = { O: 'Official source', P: 'Professional firm', S: 'Official page, search extract' };
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : null);
  const alsoList = (t) => (Array.isArray(t.also) ? t.also : t.also ? [t.also] : []).map(String);

  // Only well-formed, checked terms are shown, sorted A to Z by term.
  function clean(terms) {
    return (Array.isArray(terms) ? terms : [])
      .filter((t) => t && typeof t.id === 'string' && ID.test(t.id) && t.term && t.short && t.checked)
      .slice()
      .sort((a, b) => fold(a.term).localeCompare(fold(b.term), 'en'));
  }
  const letterOf = (t) => { const c = fold(t.term).charAt(0).toUpperCase(); return /[A-Z]/.test(c) ? c : '#'; };

  function filterTerms(terms, query) {
    const q = fold(query).replace(/\s+/g, ' ').trim();
    const list = clean(terms);
    if (!q) return list;
    return list.filter((t) => fold(`${t.term} ${alsoList(t).join(' ')} ${t.short}`).includes(q));
  }

  // Pure: reads a glossary hash. Returns the term id when it names a known term, otherwise null. Never throws.
  function termTarget(hash, ids) {
    try {
      if (typeof hash !== 'string' || hash.length > 80 || !Array.isArray(ids)) return null;
      const m = /^#?glossary-([a-z0-9]+(?:-[a-z0-9]+)*)$/.exec(hash.toLowerCase());
      return m && ids.includes(m[1]) ? m[1] : null;
    } catch (e) { return null; }
  }

  function termHtml(t) {
    const s = t.source || {};
    const url = safeUrl(s.url);
    const also = alsoList(t);
    const link = url ? `<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(s.label || 'Source')}</a>` : '';
    return `<li class="gl-item card" id="glossary-${h(t.id)}" tabindex="-1">`
      + `<h3 class="gl-term">${h(t.term)}</h3>`
      + (also.length ? `<p class="gl-also">Also: ${h(also.join(', '))}</p>` : '')
      + `<p class="gl-def">${h(t.short)}</p>`
      + `<p class="gl-src">${link ? `Source: ${link}` : 'Source not yet checked'}${SRC[s.type] ? ` · ${h(SRC[s.type])}` : ''} · <span class="hb-date">Checked ${h(shortDate(t.checked))}</span></p></li>`;
  }

  // Returns { html, shown }: letter sections, each with its terms.
  function listHtml(terms, query) {
    const list = filterTerms(terms, query);
    const groups = [];
    list.forEach((t) => { const L = letterOf(t); const g = groups[groups.length - 1]; if (g && g.L === L) g.items.push(t); else groups.push({ L, items: [t] }); });
    const html = groups.map((g) => `<section class="gl-letter" aria-labelledby="gl-l-${h(g.L === '#' ? 'num' : g.L.toLowerCase())}">`
      + `<h2 class="gl-lh" id="gl-l-${h(g.L === '#' ? 'num' : g.L.toLowerCase())}">${h(g.L)}</h2><ul class="gl-list">${g.items.map(termHtml).join('')}</ul></section>`).join('');
    return { html, shown: list.length };
  }

  return { h, fold, shortDate, clean, filterTerms, termTarget, termHtml, listHtml };
})();

// o: { data: { CHECKED, TERMS } or null }. Returns { goto(hash) } for the router.
function initGlossary(o) {
  const $$ = (id) => document.getElementById(id);
  const list = $$('gl-list'), input = $$('gl-q'), count = $$('gl-count');
  if (!list || !input) return { goto() {} };
  const terms = (o && o.data && o.data.TERMS) || [];
  const ids = GL.clean(terms).map((t) => t.id);
  const draw = () => {
    const r = GL.listHtml(terms, input.value);
    list.innerHTML = r.html || '<p class="lg-note">No term matches. Clear the filter to see all terms.</p>';
    if (count) count.textContent = `${r.shown} of ${ids.length} ${ids.length === 1 ? 'term' : 'terms'}`;
  };
  input.addEventListener('input', draw);
  draw();
  return {
    goto(hash) {
      const id = GL.termTarget(hash, ids);
      if (!id) return;
      if (!document.getElementById(`glossary-${id}`)) { input.value = ''; draw(); }
      const el = document.getElementById(`glossary-${id}`);
      if (!el) return;
      list.querySelectorAll('.gl-item.on').forEach((x) => x.classList.remove('on'));
      el.classList.add('on');
      try { el.scrollIntoView({ block: 'start' }); el.focus({ preventScroll: true }); } catch (e) { /* not in a browser */ }
    },
  };
}

if (typeof module !== 'undefined') module.exports = GL;
