// What's new: one dated feed of member-state changes and legal-library checks, newest first,
// filtered by member state and kind, with "new since your last visit" kept in this browser only.
const UP = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const iso = (s) => (/^\d{4}-\d{2}-\d{2}$/.test(String(s || '')) ? String(s) : null);
  const shortDate = (d) => { const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(d || '')); return m ? `${+m[3]} ${MON[+m[2] - 1]} ${m[1]}` : ''; };
  const KINDS = { change: 'Member-state change', library: 'Legal library check' };
  const SRC = { O: 'Official source', S: 'Official source (search extract)', P: 'Professional firm' };

  // hub: [hubData]; legal: library data; rowList: LG.rowList. Returns [{ kind, date, code, name, text, route, src }], newest first.
  function feedItems(hub, legal, rowList) {
    const out = [];
    (hub || []).filter(Boolean).forEach((p) => (p.changes || []).forEach((c) => {
      if (iso(c.date)) out.push({ kind: 'change', date: c.date, code: p.code, name: p.name, text: c.summary, route: `country-${p.code.toLowerCase()}`, src: SRC[c.type] || null, verified: c.verified === true });
    }));
    if (legal && Array.isArray(legal.ENTRIES) && typeof rowList === 'function') {
      legal.ENTRIES.forEach((e) => {
        const byDate = {};
        rowList(e, legal).filter((r) => r.checked && iso(r.date)).forEach((r) => { (byDate[r.date] = byDate[r.date] || []).push(r.label); });
        Object.keys(byDate).forEach((d) => {
          const labels = byDate[d];
          out.push({ kind: 'library', date: d, code: e.level === 'eu' ? 'EU' : e.code, name: e.name,
            text: `${labels.length} ${labels.length === 1 ? 'article reference' : 'article references'} checked against the official text: ${labels.join(', ')}.`,
            route: `legal-${e.id}`, src: 'Official source' });
        });
      });
    }
    return out.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.name.localeCompare(b.name)));
  }

  // filter: { code, kind }; lastVisit: ISO date or null. Returns { html, shown, fresh }.
  function feedHtml(items, filter, lastVisit) {
    const f = filter || {};
    const rows = (items || []).filter((x) => (!f.code || x.code === f.code) && (!f.kind || x.kind === f.kind));
    const last = iso(lastVisit);
    let fresh = 0;
    const html = rows.map((x) => {
      const isNew = !!last && x.date > last;
      if (isNew) fresh++;
      return `<li class="up-item up-${h(x.kind)}"><span class="up-date">${h(shortDate(x.date))}</span><div class="up-body">`
        + `<p class="up-meta"><span class="up-code">${h(x.code)}</span> ${h(x.name)} · ${h(KINDS[x.kind])}${x.src ? ` · ${h(x.src)}` : ''}${isNew ? ' <span class="up-new">New</span>' : ''}</p>`
        + `<p class="up-text">${h(x.text)}${x.kind === 'change' && x.verified !== true ? ' <span class="uc">Not yet checked</span>' : ''}</p><a class="up-link" href="#${h(x.route)}" data-go="${h(x.route)}">${x.kind === 'library' ? 'Open in the library' : `Open ${h(x.name)}`} <span aria-hidden="true">→</span></a></div></li>`;
    }).join('');
    return { html, shown: rows.length, fresh };
  }

  return { h, shortDate, feedItems, feedHtml, KINDS };
})();

// o: { hub, legal, rowList, go(route) }
function initUpdates(o) {
  const $$ = (id) => document.getElementById(id);
  const list = $$('up-list');
  if (!list) return;
  const items = UP.feedItems(o && o.hub, o && o.legal, o && o.rowList);
  const codeSel = $$('up-code'), kindSel = $$('up-kind'), count = $$('up-count');
  const codes = Array.from(new Map(items.map((x) => [x.code, x.name])).entries()).sort((a, b) => (a[0] === 'EU' ? -1 : b[0] === 'EU' ? 1 : a[1].localeCompare(b[1])));
  codeSel.innerHTML = `<option value="">All</option>${codes.map(([c, n]) => `<option value="${UP.h(c)}">${UP.h(n)}</option>`).join('')}`;
  kindSel.innerHTML = `<option value="">All</option>${Object.keys(UP.KINDS).map((k) => `<option value="${k}">${UP.h(UP.KINDS[k])}</option>`).join('')}`;
  // The date of the previous visit is kept only in this browser; without storage nothing is marked new.
  let last = null;
  try { last = localStorage.getItem('vida-last-visit'); localStorage.setItem('vida-last-visit', new Date().toISOString().slice(0, 10)); } catch (e) { last = null; }
  const draw = () => {
    const r = UP.feedHtml(items, { code: codeSel.value, kind: kindSel.value }, last);
    list.innerHTML = r.html;
    count.textContent = `${r.shown} ${r.shown === 1 ? 'item' : 'items'}${last ? `, ${r.fresh} new since your last visit on ${UP.h(UP.shortDate(last))}` : ''}.`;
  };
  codeSel.addEventListener('change', draw);
  kindSel.addEventListener('change', draw);
  list.addEventListener('click', (e) => { const a = e.target.closest('[data-go]'); if (a && o.go) { e.preventDefault(); o.go(a.dataset.go); } });
  draw();
}

if (typeof module !== 'undefined') module.exports = UP;
