async function api(path, body) {
  const res = await fetch(path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined);
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong.'), { status: res.status });
  return data;
}

// ---------- auth ----------
// Accounts are by invitation: an invite link (?invite=token) opens the "set password" form.
let inviteToken = new URLSearchParams(location.search).get('invite');
function setMode(invitedEmail) {
  const reg = !!invitedEmail;
  $('authtitle').textContent = reg ? 'Accept your invitation' : 'Sign in';
  $('authsubmit').textContent = reg ? 'Create account' : 'Sign in';
  $('pwlabel').textContent = reg ? 'Choose a password (at least 8 characters)' : 'Password';
  $('password').autocomplete = reg ? 'new-password' : 'current-password';
  $('email').readOnly = reg;
  if (reg) $('email').value = invitedEmail;
  $('authfoot').hidden = reg;
  $('autherr').textContent = '';
}
$('authform').onsubmit = async (e) => {
  e.preventDefault();
  try {
    const u = inviteToken
      ? await api('/api/register', { token: inviteToken, password: $('password').value })
      : await api('/api/login', { email: $('email').value, password: $('password').value });
    $('password').value = '';
    if (inviteToken) { inviteToken = null; history.replaceState(null, '', location.pathname); }
    showApp(u);
  } catch (err) { $('autherr').textContent = err.message; }
};
$('logout').onclick = async () => { await api('/api/logout', {}); showAuth(); };

function showAuth() {
  setMode(null);
  $('app').hidden = true; $('userbox').hidden = true; $('mainnav').hidden = true; $('auth').hidden = false;
  setResult(''); $('invites').hidden = true;
}

// ---------- invites (administrators) ----------
async function loadInvites() {
  const list = await api('/api/invites');
  $('invitebody').innerHTML = list.length ? list.map((i) => `<tr><td>${esc(i.email)}${i.isAdmin ? ' <span class="tag">admin</span>' : ''}</td><td>${esc(i.status)}</td>
    <td>${new Date(i.created).toLocaleDateString('en-GB')}</td><td>${i.status === 'accepted' ? '' : `<button class="link" data-revoke="${i.id}">Revoke</button>`}</td></tr>`).join('')
    : '<tr><td colspan="4">No invites yet.</td></tr>';
  document.querySelectorAll('[data-revoke]').forEach((b) => {
    b.onclick = async () => { await fetch(`/api/invites/${b.dataset.revoke}`, { method: 'DELETE' }); loadInvites(); };
  });
}
$('openinvites').onclick = () => { $('invites').hidden = !$('invites').hidden; if (!$('invites').hidden) loadInvites(); };
$('inviteform').onsubmit = async (e) => {
  e.preventDefault();
  $('inviteerr').textContent = ''; $('invitelink').hidden = true;
  try {
    const r = await api('/api/invites', { email: $('inviteemail').value, admin: $('inviteadmin').checked });
    $('invitefor').textContent = r.email;
    $('inviteurl').value = location.origin + r.link;
    $('invitelink').hidden = false;
    $('inviteemail').value = ''; $('inviteadmin').checked = false;
    loadInvites();
  } catch (err) { $('inviteerr').textContent = err.message; }
};
$('copyinvite').onclick = async () => {
  $('inviteurl').select();
  try { await navigator.clipboard.writeText($('inviteurl').value); $('copyinvite').textContent = 'Copied'; } catch { document.execCommand('copy'); }
  setTimeout(() => { $('copyinvite').textContent = 'Copy'; }, 1500);
};

let metaData, share, router;
async function showApp(user) {
  $('auth').hidden = true; $('app').hidden = false; $('userbox').hidden = false; $('mainnav').hidden = false;
  $('useremail').textContent = user.email;
  $('openinvites').hidden = !user.isAdmin;
  if (!metaData) {
    metaData = await api('/api/meta');
    const opts = (list, label) => list.map((o) => `<option value="${esc(o.code || o.id)}">${esc(label(o))}</option>`).join('');
    $('state').innerHTML = opts(metaData.countries.filter((c) => c.live), (c) => c.name);
    $('pos').innerHTML = opts(metaData.countries, (c) => c.name);
    $('sector').innerHTML = opts(metaData.sectors, (s) => s.name);
    $('customer').innerHTML = opts(metaData.customerTypes, (t) => t.name);
    // Default: a Dutch wholesaler selling to businesses (B2B). Changing the sector keeps the chosen customer.
    $('state').value = 'NL'; $('pos').value = 'NL'; $('sector').value = 'wholesale'; $('customer').value = 'b2b';
    $('state').onchange = () => { $('pos').value = $('state').value; };
    share = initShare({
      allowed: { states: metaData.countries.map((c) => c.code), sectors: metaData.sectors.map((s) => s.id), customers: metaData.customerTypes.map((t) => t.id) },
      run: showResult,
    });
    initCompare({
      countries: metaData.countries.filter((c) => c.live),
      compare: (sel, codes) => api('/api/compare', { ...sel, codes }),
      open: async (code) => { $('state').value = code; $('pos').value = code; await showResult(true); router.show('einvoicing'); },
    });
    initOss({
      countries: metaData.countries,
      assess: (sel) => api('/api/oss', sel),
    });
    initChecker({ check: window.CHK.check, openCountry: true });
    initReadiness({ countries: metaData.countries.filter((c) => c.live), assess: (sel) => api('/api/assess', sel) });
    initHome({ recentChanges: () => api('/api/recent-changes') });
    const openCountry = async (code) => { $('state').value = code; $('pos').value = code; await showResult(true); router.show('einvoicing'); };
    const go = (r) => router.go(r);
    api('/api/map').then((data) => initMap({ data, openCountry, go })).catch(() => initMap({ data: [], openCountry, go }));
    const [timeline, legal, hub, glossary] = await Promise.all([api('/api/timeline').catch(() => null), api('/api/legal').catch(() => null), api('/api/hub').catch(() => []), api('/api/glossary').catch(() => null)]);
    const tlUi = initTimeline({ data: timeline, libIds: legal ? legal.ENTRIES.map((e) => e.id) : [], countries: metaData.countries, openCountry, go });
    const openStep = (id) => { if (tlUi && tlUi.open) tlUi.open(id); };
    const legalUi = initLegal({ data: legal, openCountry, go });
    initLawCompare({ data: legal, go });
    const hubUi = initHub({ hub, timeline, legal, rowList: LG.rowList, openCountry, go, openStep });
    initUpdates({ hub, legal, rowList: LG.rowList, go });
    const glossaryUi = initGlossary({ data: glossary });
    initRoles({ timeline, hub, legal, rowList: LG.rowList, glossary, go, openStep });
    initTermPop({ data: glossary, go });
    const terms = GL.clean(glossary && glossary.TERMS).map((t) => ({ id: t.id, term: t.term, short: t.short, also: (t.also || []).join(' ') }));
    initSearch({ go, openStep, getIndex: () => SR.buildIndex({ routes: ROUTES, countries: metaData.countries, hub, timeline, articles: SR.articlesFrom(legal, LG.rowList), glossary: terms }) });
    router = initRouter({ lastChecked: latestChecked({ timeline, legal, glossary, hub }), run: showResult, skipDefault: () => share.scenario(), legal: legalUi.goto, country: hubUi.goto, glossary: glossaryUi.goto });
    share.start();
  }
  router.start();
}

// ---------- result ----------
const selection = () => ({ state: $('state').value, sector: $('sector').value, placeOfSupply: $('pos').value, customer: $('customer').value, description: $('product').value, vatMode: $('vatmode').value });
// Invoice editor: the server version can ask VIES through /api/vies.
const editor = initEditor({
  run: () => showResult(true),
  vies: (vatId) => api('/api/vies', { vatId }).catch((err) => ({ error: err.message })),
  sample: async () => (await api('/api/assess', selection())).invoice,
});
async function showResult(noScroll) {
  try {
    const r = await api('/api/assess', { ...selection(), edit: editor ? editor.edit() : null });
    render(r, noScroll);
    if (editor) editor.update(r);
    share.after();
  } catch (err) {
    if (err.status === 401) return showAuth();
    setResult(`<p class="err">${esc(err.message)}</p>`);
  }
}
$('selector').onsubmit = (e) => { e.preventDefault(); showResult(false); };

(async () => {
  if (inviteToken) {
    await fetch('/api/logout', { method: 'POST' });
    showAuth();
    try { setMode((await api(`/api/invite/${encodeURIComponent(inviteToken)}`)).email); }
    catch (err) { inviteToken = null; $('autherr').textContent = err.message; }
    return;
  }
  api('/api/me').then(showApp).catch(showAuth);
})();
