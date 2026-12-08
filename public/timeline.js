// ViDA timeline: the landing page flow chart. Pure helpers (layout, today marker, edges, markup) come first,
// then initTimeline() wires them to the page. Data comes from src/timeline.js and src/legal.js.
const TL = (function () {
  const h = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const parseIso = (iso) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso == null ? '' : iso));
    return m && +m[2] >= 1 && +m[2] <= 12 && +m[3] >= 1 && +m[3] <= 31 ? { y: +m[1], m: +m[2], d: +m[3] } : null;
  };
  const shortDate = (iso) => { const p = parseIso(iso); return p ? `${p.d} ${MON[p.m - 1]} ${p.y}` : ''; };
  const longDate = (iso) => { const p = parseIso(iso); return p ? `${p.d} ${MONTH[p.m - 1]} ${p.y}` : ''; };
  const safeUrl = (u) => (typeof u === 'string' && /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : null);
  const laneShort = (lane) => String((lane && lane.name) || '').split(':')[0];

  const BADGE = { 'in-force': 'In force', upcoming: 'Upcoming', optional: 'Optional', proposed: 'Proposed', delayed: 'Delayed' };
  const SRC_TYPE = { O: 'Official source', P: 'Professional firm' };
  const TOOLS = { einvoicing: ['einvoicing', 'Open the country guide'], compare: ['compare', 'Compare countries'], oss: ['oss', 'OSS and IOSS guide'], 'platform-economy': ['platform-economy', 'Platform economy'] };

  // Icons are drawn, not typed, so no status depends on colour or on a font.
  const ICON_PATH = {
    'in-force': '<path d="M3 8.5l3.2 3.2L13 4.5"/>',
    upcoming: '<circle cx="8" cy="8" r="5.5"/><path d="M8 5v3.3l2.2 1.3"/>',
    optional: '<path d="M2.5 8H7M7 8l5.5-4.5M7 8l5.5 4.5"/>',
    proposed: '<circle cx="8" cy="8" r="5.5" stroke-dasharray="2.4 2"/>',
    delayed: '<path d="M6 4v8M10 4v8"/>',
  };
  const icon = (status) => `<svg class="tl-ico" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICON_PATH[status] || ICON_PATH.upcoming}</svg>`;

  // Box sizes (px) of the horizontal chart.
  const W = 192, H = 124, GX = 16, GY = 12, HEAD = 56, LABEL = 28, EMPTY = 28, LANE_PAD = 10;

  const laneOrder = (lanes) => Object.fromEntries(lanes.map((l, i) => [l.id, i]));
  // Date order, then lane order, then id. Tab order and the phone list follow it.
  function sortNodes(nodes, lanes) {
    const li = laneOrder(lanes);
    return nodes.filter((n) => n && n.checked && parseIso(n.date)).slice().sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : (li[a.lane] - li[b.lane]) || (a.id < b.id ? -1 : 1)));
  }

  // Layout of the horizontal chart. The time axis is not linear: a year column is as wide as its number of steps asks
  // (one column of node width for up to four steps, one more for each further four), and never narrower than one node.
  // Steps that share a lane and year are split between the columns by date and stacked in rows, so boxes never overlap.
  // vis: { lanes: Set of lane ids to show or null for all, ids: Set of node ids to show or null for all }.
  function layoutTimeline(nodes, lanes, vis) {
    const v = vis || {};
    const all = sortNodes(nodes, lanes);
    let y0 = 2025, y1 = 2035;
    all.forEach((n) => { const y = parseIso(n.date).y; if (y < y0) y0 = y; if (y > y1) y1 = y; });
    const count = {};
    all.forEach((n) => { const y = parseIso(n.date).y; count[y] = (count[y] || 0) + 1; });
    const years = [], yearAt = {};
    let x = 0;
    for (let y = y0; y <= y1; y++) {
      const cols = Math.max(1, Math.ceil((count[y] || 0) / 4));
      const box = { year: y, x, cols, w: cols * (W + GX), count: count[y] || 0 };
      years.push(box); yearAt[y] = box; x += box.w;
    }
    const nodeShown = (n) => !v.ids || v.ids.has(n.id);
    const pos = {}, laneBox = {}, shownLanes = [];
    let top = HEAD;
    lanes.forEach((l) => {
      if (v.lanes && !v.lanes.has(l.id)) return;
      const mine = all.filter((n) => n.lane === l.id && nodeShown(n));
      const byYear = {};
      mine.forEach((n) => { (byYear[parseIso(n.date).y] = byYear[parseIso(n.date).y] || []).push(n); });
      let rows = 0;
      Object.keys(byYear).forEach((yr) => {
        const list = byYear[yr], Y = yearAt[yr], used = new Array(Y.cols).fill(0);
        list.forEach((n, i) => {
          const c = Math.floor((i * Y.cols) / list.length), r = used[c]++;
          pos[n.id] = { id: n.id, lane: l.id, col: c, row: r, w: W, h: H, x: Y.x + c * (W + GX) + GX / 2, y: top + LABEL + r * (H + GY) };
        });
        rows = Math.max(rows, ...used);
      });
      const hgt = LABEL + (rows ? rows * (H + GY) - GY : EMPTY) + LANE_PAD;
      laneBox[l.id] = { id: l.id, top, h: hgt, rows };
      shownLanes.push(l.id);
      top += hgt;
    });
    return { years, width: x, height: top, nodes: pos, lanes: laneBox, shownLanes };
  }

  // Today marker. today: a Date, or an ISO date string. The marker is drawn at the column gap nearest to the date,
  // so it never cuts through a box. Before the first year it sits at the left edge, after the last year at the right edge.
  function todayPosition(today, layout) {
    let p = null;
    if (today instanceof Date && !isNaN(today)) p = { y: today.getFullYear(), m: today.getMonth() + 1, d: today.getDate() };
    else if (typeof today === 'string') p = parseIso(today);
    if (!p || !layout || !layout.years.length) return null;
    const label = `Today, ${p.d} ${MONTH[p.m - 1]} ${p.y}`;
    const first = layout.years[0], last = layout.years[layout.years.length - 1];
    if (p.y < first.year) return { x: 0, edge: 'before', label };
    if (p.y > last.year) return { x: layout.width, edge: 'after', label };
    const Y = layout.years[p.y - first.year];
    const start = Date.UTC(p.y, 0, 1), end = Date.UTC(p.y + 1, 0, 1);
    const frac = (Date.UTC(p.y, p.m - 1, p.d) - start) / (end - start);
    return { x: Y.x + Math.round(frac * Y.cols) * (W + GX), edge: null, label };
  }

  // Edge geometry between two laid-out boxes. Returns an SVG path.
  function edgePath(a, b, fromDiamond) {
    const f = (n) => Math.round(n * 10) / 10;
    if (b.x >= a.x + a.w + 4) {
      const x1 = a.x + a.w + (fromDiamond ? 20 : 0), y1 = a.y + a.h / 2, x2 = b.x, y2 = b.y + b.h / 2;
      const dx = Math.max(10, Math.min((x2 - x1) / 2, 90));
      return `M${f(x1)} ${f(y1)}C${f(x1 + dx)} ${f(y1)} ${f(x2 - dx)} ${f(y2)} ${f(x2)} ${f(y2)}`;
    }
    if (b.x + b.w > a.x - 4) { // same column: leave from the bottom or top edge
      const down = b.y >= a.y;
      const x1 = a.x + a.w / 2, y1 = down ? a.y + a.h : a.y, x2 = b.x + b.w / 2, y2 = down ? b.y : b.y + b.h;
      const dy = Math.max(6, Math.abs(y2 - y1) / 2);
      return `M${f(x1)} ${f(y1)}C${f(x1)} ${f(down ? y1 + dy : y1 - dy)} ${f(x2)} ${f(down ? y2 - dy : y2 + dy)} ${f(x2)} ${f(y2)}`;
    }
    const x1 = a.x, y1 = a.y + a.h / 2, x2 = b.x + b.w, y2 = b.y + b.h / 2;
    const dx = Math.max(10, Math.min((x1 - x2) / 2, 90));
    return `M${f(x1)} ${f(y1)}C${f(x1 - dx)} ${f(y1)} ${f(x2 + dx)} ${f(y2)} ${f(x2)} ${f(y2)}`;
  }

  // Edges to draw: [{ from, to, kind, d, diamond }]. A target of "lane:ms" leads to the first visible step of that lane.
  // Steps of kind "option" are branch points and get a diamond.
  function computeEdges(nodes, lanes, layout) {
    const out = [];
    const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
    const sorted = sortNodes(nodes, lanes);
    nodes.forEach((n) => {
      (n.edges || []).forEach((e) => {
        const a = layout.nodes[n.id];
        let tid = e.to;
        if (typeof tid === 'string' && tid.startsWith('lane:')) {
          const lane = tid.slice(5);
          const first = sorted.find((m) => m.lane === lane && layout.nodes[m.id]);
          tid = first && first.id;
        }
        const b = tid && byId[tid] && layout.nodes[tid];
        if (!a || !b) return;
        const diamond = n.kind === 'option';
        out.push({ from: n.id, to: tid, kind: e.kind === 'legal' ? 'legal' : 'chronological', d: edgePath(a, b, diamond), diamond });
      });
    });
    return out;
  }

  const nodeLabel = (n, statuses, lane) => `${shortDate(n.date)}, ${n.title}, ${String(statuses[n.status] || n.status).toLowerCase()}, ${laneShort(lane)}${n.unverified ? ', partly not yet checked' : ''}`;

  function nodeHtml(n, statuses, lane) {
    return `<button type="button" class="tl-node lane-${h(n.lane)} st-${h(n.status)}" data-id="${h(n.id)}" data-lane="${h(n.lane)}" aria-expanded="false" aria-controls="tl-panel" aria-label="${h(nodeLabel(n, statuses, lane))}">`
      + `<span class="tl-ndate">${h(shortDate(n.date))}${n.unverified ? ' <span class="tl-nuc" aria-hidden="true">Partly not yet checked</span>' : ''}</span>`
      + `<span class="tl-ntitle">${h(n.title)}</span>`
      + `<span class="tl-nlane">${h(laneShort(lane))}</span>`
      + `<span class="tl-badge st-${h(n.status)}">${icon(n.status)}<span>${h(BADGE[n.status] || n.status)}</span></span>`
      + '</button>';
  }

  // Details panel. ctx: { statuses, lanes, libIds (array of legal entry ids), countries: { code: name }, byId }
  function panelHtml(n, ctx) {
    const c = ctx || {};
    const statuses = c.statuses || {};
    const lane = (c.lanes || []).find((l) => l.id === n.lane);
    const libIds = new Set(c.libIds || []);
    const legal = (n.legal || []).map((l) => `<li><span class="tl-sel">${h(l.cite)}</span>${l.lib && libIds.has(l.lib) ? ` <a class="tl-liblink" href="#legal-${h(l.lib)}" data-go="legal-${h(l.lib)}">Legal library</a>` : ''}</li>`).join('');
    const who = (n.who || []).map((w) => `<li>${h(w)}</li>`).join('');
    const actions = (n.actions || []).map((a) => `<li>${h(a)}</li>`).join('');
    const leads = (n.edges || []).map((e) => {
      const t = String(e.to).startsWith('lane:') ? ((c.lanes || []).find((l) => l.id === String(e.to).slice(5)) || {}).name : (c.byId && c.byId[e.to] || {}).title;
      return t ? `<li>${h(t)} (${e.kind === 'legal' ? 'legal link' : 'next in time'})</li>` : '';
    }).join('');
    const s = n.source;
    const url = s && safeUrl(s.url);
    const cal = n.status !== 'in-force' && n.status !== 'proposed' ? `<p class="tl-cal">${calHtml(`ViDA: ${n.title}`, n.date, `${n.text || ''}\n\nFrom the ViDA Updates timeline. Check the official sources before relying on this date.`)}</p>` : '';
    const source = s
      ? `<p class="tl-source">Source: ${url ? `<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(s.label || url)}</a>` : h(s.label || 'Not recorded')}. ${h(SRC_TYPE[s.type] || 'Source type not recorded')}, confidence ${h(s.conf || 'not recorded')}. Last checked ${h(shortDate(n.checked))}.</p>`
      : `<p class="tl-source">Source: not yet recorded for this step. Last checked ${h(shortDate(n.checked))}.</p>`;
    const name = n.code && c.countries && c.countries[n.code];
    const tools = (n.tools || []).filter((t) => TOOLS[t]).map((t) => {
      const label = t === 'einvoicing' && n.code && name ? `Open ${name} in the country guide` : TOOLS[t][1];
      return `<button type="button" class="secondary tl-tool" data-tool="${h(t)}"${t === 'einvoicing' && n.code ? ` data-code="${h(n.code)}"` : ''}>${h(label)}</button>`;
    }).join('');
    return `<div class="tl-phead"><p class="tl-pdate">${h(longDate(n.date))}</p><button type="button" class="tl-close secondary" id="tl-close">Close</button></div>`
      + `<h3 id="tl-ptitle" tabindex="-1">${h(n.title)}</h3>`
      + `<p class="tl-pmeta"><span class="tl-badge st-${h(n.status)}">${icon(n.status)}<span>${h(statuses[n.status] || n.status)}</span></span> <span class="tl-pillar">${h(lane ? lane.name : '')}</span></p>`
      + `<p>${h(n.text)}</p>`
      // COO audit 1 (R7): the part of the step that has no saved check.
      + (n.unverified ? `<p class="uc-line"><span class="uc">Not yet checked</span> <span>against an official source: ${h(n.unverified)}.</span></p>` : '')
      + (who ? `<h4>Who is affected</h4><ul>${who}</ul>` : '')
      + `<h4>Status</h4><p>${h(statuses[n.status] || n.status)}</p>`
      + `<h4>Legal basis</h4>${legal ? `<ul class="tl-legal">${legal}</ul>` : '<p>None listed.</p>'}`
      + (actions ? `<h4>What to do</h4><ul>${actions}</ul>` : '')
      + (leads ? `<h4>Leads to</h4><ul class="tl-leads">${leads}</ul>` : '')
      + cal + source
      + (tools ? `<div class="tl-tools">${tools}</div>` : '');
  }

  const statusKeys = (statuses) => Object.keys(statuses);
  function controlsHtml(lanes, statuses) {
    const chips = [{ id: '', label: 'All lanes', title: 'Show every lane' }].concat(lanes.map((l) => ({ id: l.id, label: laneShort(l), title: l.name })))
      .map((c, i) => `<button type="button" class="tl-chip" data-lane="${h(c.id)}" aria-pressed="${i === 0 ? 'true' : 'false'}" title="${h(c.title)}">${h(c.label)}</button>`).join('');
    const boxes = statusKeys(statuses).map((k) => `<label class="tl-check st-${h(k)}"><input type="checkbox" data-status="${h(k)}" checked>${icon(k)}<span>${h(statuses[k])}</span></label>`).join('');
    return { chips, boxes };
  }

  // The whole chart as markup: svg layer, lane bands, year heads, today row and steps, in date order (the phone list order).
  function chartHtml(nodes, lanes, statuses, today) {
    const sorted = sortNodes(nodes, lanes);
    const laneBy = Object.fromEntries(lanes.map((l) => [l.id, l]));
    const t = parseIso(typeof today === 'string' ? today : today instanceof Date ? `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}` : '');
    const tIso = t ? `${t.y}-${String(t.m).padStart(2, '0')}-${String(t.d).padStart(2, '0')}` : null;
    const tLabel = t ? `Today, ${t.d} ${MONTH[t.m - 1]} ${t.y}` : '';
    const todayRow = tIso ? `<div class="tl-todayrow" data-today-row><span>${h(tLabel)}</span></div>` : '';
    const parts = [];
    let placed = !tIso, lastYear = null;
    sorted.forEach((n) => {
      const y = parseIso(n.date).y;
      const newYear = y !== lastYear;
      if (!placed && n.date > tIso) {
        if (newYear && t.y < y) { parts.push(todayRow); placed = true; } else if (!newYear) { parts.push(todayRow); placed = true; }
      }
      if (newYear) { parts.push(`<h3 class="tl-yearhead" data-year="${y}">${y}</h3>`); lastYear = y; }
      if (!placed && n.date > tIso) { parts.push(todayRow); placed = true; }
      parts.push(nodeHtml(n, statuses, laneBy[n.lane]));
    });
    if (!placed) parts.push(todayRow);
    const bands = lanes.map((l) => `<div class="tl-band lane-${h(l.id)}" data-lane="${h(l.id)}"><span class="tl-bandlabel">${h(l.name)}</span><span class="tl-bandempty" hidden>No steps match the filters.</span></div>`).join('');
    return `<svg class="tl-svg" aria-hidden="true" focusable="false"><defs>`
      + `<marker id="tl-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5L0 9z" class="tl-arrowhead"/></marker></defs><g class="tl-stripes"></g><line class="tl-todayline" y1="0" y2="0" hidden/><g class="tl-edges"></g></svg>`
      + `<div class="tl-bands">${bands}</div><div class="tl-today" hidden>${h(tLabel)}</div>${parts.join('')}`;
  }

  // The next dated steps that are still ahead: [{ id, title, date, days, status }], soonest first. Proposed and in-force steps are left out.
  function nextMilestones(nodes, today, limit) {
    const t = today instanceof Date ? today : new Date();
    const start = Date.UTC(t.getFullYear(), t.getMonth(), t.getDate());
    return (nodes || []).map((n) => {
      const p = parseIso(n.date);
      return p && n.status !== 'proposed' && n.status !== 'in-force' ? { id: n.id, title: n.title, date: n.date, status: n.status, days: Math.round((Date.UTC(p.y, p.m - 1, p.d) - start) / 86400000) } : null;
    }).filter((m) => m && m.days >= 0).sort((a, b) => a.days - b.days || (a.id < b.id ? -1 : 1))
      .reduce((out, m) => {
        const last = out[out.length - 1];
        if (last && last.days === m.days) { last.more += 1; last.items.push({ id: m.id, title: m.title }); } else out.push(Object.assign({ more: 0, items: [{ id: m.id, title: m.title }] }, m));
        return out;
      }, [])
      .slice(0, Math.max(0, limit || 3));
  }

  // The three ViDA pillars, each told through its own key step on the timeline (verified data only).
  const PILLARS = [
    { lane: 'p1', step: 'dr-start', route: 'einvoicing', cta: 'E-invoicing by country' },
    { lane: 'p2', step: 'platform-rule-2028', also: 'platform-delay-ends', route: 'platform-economy', cta: 'Platform economy' },
    { lane: 'p3', step: 'svr-2028', route: 'oss', cta: 'OSS and IOSS guide' },
  ];
  function pillarsHtml(nodes, lanes, statuses) {
    const byId = Object.fromEntries((nodes || []).filter((n) => n && n.checked).map((n) => [n.id, n]));
    return PILLARS.map((p, i) => {
      const n = byId[p.step];
      const lane = (lanes || []).find((l) => l.id === p.lane);
      if (!n || !lane) return '';
      const name = String(lane.name || '').split(':').slice(1).join(':').trim() || lane.name;
      const also = p.also && byId[p.also] ? `<span class="pl-also">${h(byId[p.also].title)}: <b>${h(shortDate(byId[p.also].date))}</b></span>` : '';
      return `<article class="pl-card lane-${h(p.lane)}"><p class="pl-no">Pillar ${i + 1}</p><h3>${h(name)}</h3>`
        + `<p class="pl-step">${h(n.title)}</p><details class="pl-more"><summary>What changes</summary><p class="pl-text">${h(n.text)}</p></details>`
        + `<p class="pl-when"><span>${h(statuses && statuses[n.status] ? statuses[n.status] : '')}</span><b>${h(shortDate(n.date))}</b></p>${also}`
        + `<p class="pl-actions"><a href="#${h(p.route)}" data-go="${h(p.route)}">${h(p.cta)} <span aria-hidden="true">→</span></a><button type="button" class="link" data-step="${h(n.id)}">Show on the timeline</button></p></article>`;
    }).join('');
  }

  // "Add to calendar" links for an all-day event on an ISO date (Google Calendar and Outlook.com open in a new tab;
  // nothing is downloaded and no personal data is sent). Returns null for an invalid date.
  function calLinks(title, iso, details) {
    const p = parseIso(iso);
    if (!p) return null;
    const d0 = new Date(Date.UTC(p.y, p.m - 1, p.d)), d1 = new Date(Date.UTC(p.y, p.m - 1, p.d + 1));
    const ymd = (d) => d.toISOString().slice(0, 10);
    const t = String(title || '').slice(0, 200), body = String(details || '').slice(0, 1200);
    const q = (o) => Object.keys(o).map((k) => `${k}=${encodeURIComponent(o[k])}`).join('&');
    return {
      google: `https://calendar.google.com/calendar/render?${q({ action: 'TEMPLATE', text: t, dates: `${ymd(d0).replace(/-/g, '')}/${ymd(d1).replace(/-/g, '')}`, details: body })}`,
      outlook: `https://outlook.live.com/calendar/0/deeplink/compose?${q({ path: '/calendar/action/compose', rru: 'addevent', subject: t, startdt: ymd(d0), enddt: ymd(d1), allday: 'true', body })}`,
    };
  }
  const calHtml = (title, iso, details) => {
    const c = calLinks(title, iso, details);
    return c ? `<span class="cal"><span class="cal-l">Add to calendar:</span> <a href="${h(c.google)}" target="_blank" rel="noopener noreferrer">Google</a> <a href="${h(c.outlook)}" target="_blank" rel="noopener noreferrer">Outlook</a></span>` : '';
  };
  // One "Coming up" card per date, listing every step on it.
  function comingUpHtml(list) {
    return (list || []).map((m) => {
      const titles = m.items.map((x) => x.title);
      const calTitle = `ViDA: ${titles[0]}${titles.length > 1 ? ` (+${titles.length - 1} more)` : ''}`;
      const details = `${titles.join('\n')}\n\nFrom the ViDA Updates timeline. Check the official sources before relying on this date.`;
      return `<div class="hn-card"><span class="hn-days">${m.days === 0 ? 'Today' : m.days}</span><span class="hn-unit">${m.days === 0 ? '' : m.days === 1 ? 'day to go' : 'days to go'}</span>`
        + `<div class="hn-body"><span class="hn-date">${h(longDate(m.date))}</span><ul class="hn-steps">${m.items.map((x) => `<li><button type="button" class="hn-step" data-id="${h(x.id)}">${h(x.title)}</button></li>`).join('')}</ul>`
        + `${calHtml(calTitle, m.date, details)}</div></div>`;
    }).join('');
  }

  // ---- Navigation helpers (Phase 1) ----
  // A Date or ISO string as an ISO date (local calendar day for a Date), or null.
  function toIso(today) {
    if (today instanceof Date && !isNaN(today)) return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
    return parseIso(today) ? String(today) : null;
  }
  // Where the chart scrolls to so that x (the today line) sits a third of the way into the visible width.
  function todayScroll(x, width, max) {
    const w = Math.max(0, Number(width) || 0), m = Math.max(0, Number(max) || 0);
    return Math.round(Math.min(m, Math.max(0, (Number(x) || 0) - w / 3)));
  }
  // Years whose column is at least partly in the visible window [left, left + width).
  function yearsInView(years, left, width) {
    const a = Number(left) || 0, b = a + (Number(width) || 0);
    return (years || []).filter((Y) => Y.x < b && Y.x + Y.w > a).map((Y) => Y.year);
  }
  // Only the edges that touch one of the active steps (hovered, focused or selected). ids: an array or Set.
  function activeEdges(edges, ids) {
    const on = ids instanceof Set ? ids : new Set((ids || []).filter(Boolean));
    return (edges || []).filter((e) => on.has(e.from) || on.has(e.to));
  }
  // Ids of the steps dated before today (the phone list folds them into "Earlier steps").
  function pastIds(nodes, today) {
    const t = toIso(today);
    return t ? (nodes || []).filter((n) => n && parseIso(n.date) && n.date < t).map((n) => n.id) : [];
  }
  // The year ruler above the chart: Earlier, one button per year, Today and Later.
  function rulerHtml(years) {
    const ys = (years || []).map((Y) => `<button type="button" class="tl-rbtn tl-ryear" data-year="${h(Y.year)}"><span class="sr">Go to </span>${h(Y.year)}</button>`).join('');
    return `<button type="button" class="tl-rbtn" data-move="earlier"><span aria-hidden="true">← </span>Earlier</button><span class="tl-ryears">${ys}</span>`
      + '<button type="button" class="tl-rbtn tl-rtoday" data-move="today">Today</button><button type="button" class="tl-rbtn" data-move="later">Later<span aria-hidden="true"> →</span></button>';
  }

  return { toIso, todayScroll, yearsInView, activeEdges, pastIds, rulerHtml, calLinks, calHtml, comingUpHtml, pillarsHtml, PILLARS, nextMilestones, h, parseIso, shortDate, longDate, safeUrl, laneShort, sortNodes, layoutTimeline, todayPosition, edgePath, computeEdges, nodeHtml, panelHtml, controlsHtml, chartHtml, nodeLabel, icon, BADGE, W, H, GX, GY, HEAD };
})();

// opts: { data: { LANES, STATUSES, NODES } or null, libIds: [legal entry ids], countries: [{code, name}],
//         openCountry(code), go(route), today (Date, optional) }
function initTimeline(opts) {
  const o = opts || {};
  const $$ = (id) => document.getElementById(id);
  const region = $$('tl-region');
  if (!region) return {};
  const d = o.data;
  if (!d || !Array.isArray(d.NODES)) {
    $$('tl-canvas').innerHTML = '<p class="err">The timeline could not be loaded.</p>';
    return {};
  }
  const lanes = d.LANES, statuses = d.STATUSES;
  const nodes = d.NODES.filter((n) => n && n.checked);
  const today = o.today || new Date();
  const countries = Object.fromEntries((o.countries || []).map((c) => [c.code, c.name]));
  const byId = Object.fromEntries(nodes.map((n) => [n.id, n]));
  const ctx = { statuses, lanes, libIds: o.libIds || [], countries, byId };
  const canvas = $$('tl-canvas'), panel = $$('tl-panel'), count = $$('tl-count');
  const mq = window.matchMedia ? window.matchMedia('(min-width: 720px)') : { matches: true };
  // hover and focus: the step under the pointer and the focused step; with open, they decide which edges are drawn.
  // earlier: whether the phone list shows the steps before today.
  const state = { lane: '', statuses: new Set(Object.keys(statuses)), open: null, hover: null, focus: null, earlier: false };
  let scrolled = false, layout = null, allEdges = [];

  const ctl = TL.controlsHtml(lanes, statuses);
  $$('tl-lanes').innerHTML = ctl.chips;
  $$('tl-statuses').insertAdjacentHTML('beforeend', ctl.boxes);
  canvas.innerHTML = TL.chartHtml(nodes, lanes, statuses, today);
  const btn = {};
  canvas.querySelectorAll('.tl-node').forEach((b) => { btn[b.dataset.id] = b; });
  // Phones: steps before today fold into one "Earlier steps (N)" disclosure at the top, so the list starts at Today.
  const past = new Set(TL.pastIds(nodes, today));
  const earlierBtn = document.createElement('button');
  earlierBtn.type = 'button'; earlierBtn.className = 'tl-earlier'; earlierBtn.setAttribute('aria-expanded', 'false'); earlierBtn.hidden = true;
  canvas.prepend(earlierBtn);
  earlierBtn.addEventListener('click', () => {
    state.earlier = !state.earlier;
    if (!state.earlier && state.open && past.has(state.open)) close(false);
    relayout();
  });
  const ruler = $$('tl-ruler');
  const reduceMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const visibleIds = () => new Set(nodes.filter((n) => state.statuses.has(n.status) && (!state.lane || n.lane === state.lane)).map((n) => n.id));
  const px = (el, props) => { Object.keys(props).forEach((k) => { el.style[k] = props[k] === '' ? '' : `${props[k]}px`; }); };
  const svgEl = (tag, attrs) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.keys(attrs).forEach((k) => e.setAttribute(k, attrs[k])); return e; };

  function relayout() {
    const ids = visibleIds();
    const desk = mq.matches;
    const fold = !desk && !state.earlier;
    const shown = (n) => ids.has(n.id) && !(fold && past.has(n.id));
    nodes.forEach((n) => { btn[n.id].hidden = !shown(n); });
    count.textContent = ids.size === 0 ? 'No steps match these filters.' : `Showing ${ids.size} of ${nodes.length} steps.`;
    canvas.querySelectorAll('.tl-band').forEach((b) => { b.hidden = !!state.lane && b.dataset.lane !== state.lane; });
    canvas.querySelectorAll('.tl-yearhead').forEach((y) => { y.hidden = !nodes.some((n) => shown(n) && n.date.slice(0, 4) === y.dataset.year); });
    const nPast = nodes.filter((n) => ids.has(n.id) && past.has(n.id)).length;
    earlierBtn.hidden = desk || nPast === 0;
    earlierBtn.textContent = `${state.earlier ? 'Hide earlier steps' : 'Earlier steps'} (${nPast})`;
    earlierBtn.setAttribute('aria-expanded', String(state.earlier));
    const tr = canvas.querySelector('[data-today-row]');
    if (ruler) ruler.hidden = !desk;
    if (!desk) {
      canvas.classList.remove('tl-desk');
      px(canvas, { width: '', height: '' });
      nodes.forEach((n) => px(btn[n.id], { left: '', top: '', width: '', height: '' }));
      canvas.querySelectorAll('.tl-band').forEach((b) => px(b, { top: '', height: '' }));
      canvas.querySelectorAll('.tl-yearhead').forEach((y) => px(y, { left: '', width: '', top: '' }));
      const lab0 = canvas.querySelector('.tl-today'); if (lab0) lab0.hidden = true;
      if (tr) tr.hidden = false;
      layout = null;
      return;
    }
    if (tr) tr.hidden = true;
    canvas.classList.add('tl-desk');
    layout = TL.layoutTimeline(nodes, lanes, { lanes: state.lane ? new Set([state.lane]) : null, ids });
    px(canvas, { width: layout.width, height: layout.height });
    nodes.forEach((n) => { const p = layout.nodes[n.id]; if (p) px(btn[n.id], { left: p.x, top: p.y, width: p.w, height: p.h }); });
    canvas.querySelectorAll('.tl-band').forEach((b) => { const l = layout.lanes[b.dataset.lane]; if (l) px(b, { top: l.top, height: l.h }); });
    canvas.querySelectorAll('.tl-band').forEach((b) => { const l = layout.lanes[b.dataset.lane]; b.querySelector('.tl-bandempty').hidden = !(l && l.rows === 0); });
    // years
    canvas.querySelectorAll('.tl-yearhead').forEach((y) => {
      const Y = layout.years.find((q) => String(q.year) === y.dataset.year);
      if (Y) { px(y, { left: Y.x, width: Y.w, top: 28 }); }
    });
    const svg = canvas.querySelector('.tl-svg');
    svg.setAttribute('width', layout.width); svg.setAttribute('height', layout.height);
    const stripes = svg.querySelector('.tl-stripes');
    stripes.textContent = '';
    layout.years.forEach((Y, i) => { if (i % 2 === 0) stripes.appendChild(svgEl('rect', { x: Y.x, y: 0, width: Y.w, height: layout.height, class: 'tl-stripe' })); });
    allEdges = TL.computeEdges(nodes.filter((n) => ids.has(n.id)), lanes, layout);
    drawEdges();
    if (ruler && !ruler.dataset.built) { ruler.innerHTML = TL.rulerHtml(layout.years); ruler.dataset.built = '1'; }
    markRuler();
    const pos = TL.todayPosition(today, layout);
    const line = svg.querySelector('.tl-todayline'), lab = canvas.querySelector('.tl-today');
    if (pos) {
      line.removeAttribute('hidden'); line.setAttribute('x1', pos.x); line.setAttribute('x2', pos.x); line.setAttribute('y2', layout.height);
      lab.hidden = false; lab.textContent = pos.label; lab.classList.toggle('flip', pos.x > layout.width - 200);
      px(lab, { left: pos.x, top: 2 });
      lab.dataset.x = pos.x;
    }
  }

  // Only the edges of the hovered, focused or selected step are drawn; branch-point diamonds always show.
  function drawEdges() {
    if (!layout || !mq.matches) return;
    const g = canvas.querySelector('.tl-edges');
    if (!g) return;
    g.textContent = '';
    const act = new Set([state.hover, state.focus, state.open].filter(Boolean));
    TL.activeEdges(allEdges, act).forEach((e) => {
      const p = svgEl('path', { d: e.d, class: `tl-edge ${e.kind}${state.open && (e.from === state.open || e.to === state.open) ? ' on' : ''}`, 'marker-end': 'url(#tl-arrow)' });
      p.dataset.from = e.from; p.dataset.to = e.to;
      g.appendChild(p);
    });
    allEdges.filter((e) => e.diamond).forEach((e) => {
      if (g.querySelector(`[data-dia="${e.from}"]`)) return;
      const a = layout.nodes[e.from], cx = a.x + a.w + 10, cy = a.y + a.h / 2;
      const dia = svgEl('path', { d: `M${a.x + a.w} ${cy}H${cx - 8}M${cx - 8} ${cy}L${cx} ${cy - 8}L${cx + 8} ${cy}L${cx} ${cy + 8}Z`, class: 'tl-diamond' });
      dia.dataset.dia = e.from; g.appendChild(dia);
    });
  }

  // Year ruler: marks the years in the visible window, and moves the chart.
  function markRuler() {
    if (!ruler || !layout) return;
    const on = new Set(TL.yearsInView(layout.years, region.scrollLeft, region.clientWidth));
    ruler.querySelectorAll('.tl-ryear').forEach((b) => b.classList.toggle('in-view', on.has(+b.dataset.year)));
  }
  function scrollChart(left) {
    const max = Math.max(0, region.scrollWidth - region.clientWidth);
    const x = Math.round(Math.min(max, Math.max(0, left)));
    try { region.scrollTo({ left: x, behavior: reduceMotion() ? 'auto' : 'smooth' }); } catch (e) { region.scrollLeft = x; }
  }
  const todayLeft = () => {
    const pos = layout && TL.todayPosition(today, layout);
    return pos ? TL.todayScroll(pos.x, region.clientWidth, region.scrollWidth - region.clientWidth) : 0;
  };
  if (ruler) {
    ruler.addEventListener('click', (e) => {
      const b = e.target.closest('.tl-rbtn');
      if (!b || !layout) return;
      if (b.dataset.year) { const Y = layout.years.find((q) => String(q.year) === b.dataset.year); if (Y) scrollChart(Y.x); return; }
      const step = region.clientWidth * 0.8;
      if (b.dataset.move === 'earlier') scrollChart(region.scrollLeft - step);
      else if (b.dataset.move === 'later') scrollChart(region.scrollLeft + step);
      else if (b.dataset.move === 'today') scrollChart(todayLeft());
    });
    let raf = 0;
    region.addEventListener('scroll', () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; markRuler(); }); }, { passive: true });
  }

  // On desktop the chart opens with Today about a third of the way in (instant, never animated).
  function scrollToToday() {
    if (scrolled || !mq.matches || !layout || !region.clientWidth) return;
    if (!TL.todayPosition(today, layout)) return;
    scrolled = true;
    region.scrollLeft = todayLeft();
    markRuler();
  }

  // On phones the details open directly under the tapped step; on wider screens they sit beside the chart.
  const wrap = $$('tl-wrap');
  function placePanel(id) {
    if (!mq.matches && id && btn[id]) { if (panel.previousElementSibling !== btn[id]) btn[id].insertAdjacentElement('afterend', panel); }
    else if (panel.parentNode !== wrap) wrap.appendChild(panel);
  }
  function close(focusNode) {
    const id = state.open;
    if (!id) return;
    state.open = null;
    panel.hidden = true; panel.innerHTML = '';
    $$('tl-wrap').classList.remove('open');
    if (btn[id]) { btn[id].setAttribute('aria-expanded', 'false'); if (focusNode) btn[id].focus(); }
    if (mq.matches) relayout();
  }
  function open(id) {
    const n = byId[id];
    if (!n || !btn[id]) return;
    if (state.open && btn[state.open]) btn[state.open].setAttribute('aria-expanded', 'false');
    state.open = id;
    if (!mq.matches && past.has(id) && !state.earlier) { state.earlier = true; relayout(); }
    panel.innerHTML = TL.panelHtml(n, ctx);
    placePanel(id);
    panel.hidden = false;
    $$('tl-wrap').classList.add('open');
    btn[id].setAttribute('aria-expanded', 'true');
    if (mq.matches) relayout();
    const head = $$('tl-ptitle');
    if (head) head.focus({ preventScroll: true });
    try { panel.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } catch (e) { /* no scrolling here */ }
    $$('tl-close').onclick = () => close(true);
    panel.querySelectorAll('[data-go]').forEach((a) => { a.onclick = (e) => { e.preventDefault(); if (o.go) o.go(a.dataset.go); }; });
    panel.querySelectorAll('.tl-tool').forEach((b) => {
      b.onclick = () => {
        if (b.dataset.code && o.openCountry) return o.openCountry(b.dataset.code);
        if (o.go) o.go(b.dataset.tool);
      };
    });
  }

  // Edges follow the pointer and the keyboard focus.
  const nodeId = (t) => { const b = t && t.closest && t.closest('.tl-node'); return b ? b.dataset.id : null; };
  canvas.addEventListener('mouseover', (e) => { const id = nodeId(e.target); if (id !== state.hover) { state.hover = id; drawEdges(); } });
  canvas.addEventListener('mouseleave', () => { if (state.hover) { state.hover = null; drawEdges(); } });
  canvas.addEventListener('focusin', (e) => { const id = nodeId(e.target); if (id !== state.focus) { state.focus = id; drawEdges(); } });
  canvas.addEventListener('focusout', (e) => { if (!nodeId(e.relatedTarget) && state.focus) { state.focus = null; drawEdges(); } });
  canvas.addEventListener('click', (e) => { const b = e.target.closest('.tl-node'); if (b) { if (state.open === b.dataset.id) close(true); else open(b.dataset.id); } });
  // Arrow keys: left and right move along the lane by date, up and down move to the nearest step in the next lane.
  canvas.addEventListener('keydown', (e) => {
    const b = e.target.closest('.tl-node');
    if (!b || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    const ids = visibleIds();
    const order = TL.sortNodes(nodes, lanes).filter((n) => ids.has(n.id));
    const me = byId[b.dataset.id];
    let to = null;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      const inLane = order.filter((n) => n.lane === me.lane), i = inLane.indexOf(me);
      to = inLane[i + (e.key === 'ArrowRight' ? 1 : -1)];
    } else {
      const laneIds = lanes.map((l) => l.id).filter((l) => order.some((n) => n.lane === l));
      const li = laneIds.indexOf(me.lane) + (e.key === 'ArrowDown' ? 1 : -1);
      const cand = order.filter((n) => n.lane === laneIds[li]);
      to = cand.slice().sort((x, y) => Math.abs(Date.parse(x.date) - Date.parse(me.date)) - Math.abs(Date.parse(y.date) - Date.parse(me.date)))[0];
    }
    e.preventDefault();
    if (to && btn[to.id]) btn[to.id].focus();
  });
  $$('tl-wrap').addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.open) { e.preventDefault(); close(true); } });

  $$('tl-lanes').addEventListener('click', (e) => {
    const c = e.target.closest('.tl-chip');
    if (!c) return;
    state.lane = c.dataset.lane;
    $$('tl-lanes').querySelectorAll('.tl-chip').forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
    if (state.open && !visibleIds().has(state.open)) close(false);
    relayout();
  });
  $$('tl-statuses').addEventListener('change', (e) => {
    const k = e.target.dataset && e.target.dataset.status;
    if (!k) return;
    if (e.target.checked) state.statuses.add(k); else state.statuses.delete(k);
    if (state.open && !visibleIds().has(state.open)) close(false);
    relayout();
  });
  if (mq.addEventListener) mq.addEventListener('change', () => { placePanel(state.open); relayout(); });

  relayout();
  const pillars = $$('pillars');
  if (pillars) {
    pillars.innerHTML = TL.pillarsHtml(nodes, lanes, statuses);
    pillars.addEventListener('click', (e) => {
      const a = e.target.closest('[data-go]');
      if (a && o.go) { e.preventDefault(); o.go(a.dataset.go); return; }
      const b = e.target.closest('[data-step]');
      if (b) { open(b.dataset.step); const t = $$('timeline'); if (t) { try { t.scrollIntoView({ block: 'start' }); } catch (x) { /* no scrolling here */ } } }
    });
  }
  const next = $$('hero-next');
  if (next) {
    const list = TL.nextMilestones(nodes, today, 3);
    next.innerHTML = TL.comingUpHtml(list);
    next.hidden = !list.length;
    const heading = $$('hero-next-h'); if (heading) heading.hidden = !list.length;
    next.addEventListener('click', (e) => {
      const b = e.target.closest && e.target.closest('.hn-step');
      if (!b) return;
      open(b.dataset.id);
      const t = $$('timeline'); if (t && t.scrollIntoView) { try { t.scrollIntoView({ block: 'start' }); } catch (x) { /* no scrolling here */ } }
    });
  }
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.hero-stats strong[data-n]').forEach((el) => {
    const end = +el.dataset.n, from = el.dataset.from ? +el.dataset.from : 0;
    if (reduce || !window.requestAnimationFrame || !end) { el.textContent = String(end); return; }
    const t0 = performance.now();
    const step = (now) => { const k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3); el.textContent = String(Math.round(from + (end - from) * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });
  const onShow = () => { relayout(); scrollToToday(); };
  if (typeof viewHooks !== 'undefined') viewHooks.home = onShow;
  return { onShow, relayout, open, close, state };
}

if (typeof module !== 'undefined') module.exports = TL;
