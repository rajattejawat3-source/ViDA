const path = require('node:path');
const crypto = require('node:crypto');
const express = require('express');
const { db, sha, createInvite, findInvite } = require('./src/db');
const { listCountries } = require('./src/countries');
const { assess, meta, compare, recentChanges } = require('./src/engine');
const { assessOss } = require('./src/oss');

const PORT = process.env.PORT || 3000;
const SESSION_MS = 7 * 24 * 3600 * 1000;
const hashPw = (pw, salt = crypto.randomBytes(16).toString('hex')) =>
  `${salt}:${crypto.scryptSync(pw, salt, 64).toString('hex')}`;
function checkPw(pw, stored) {
  const [salt, hash] = stored.split(':');
  const a = Buffer.from(hash, 'hex');
  const b = crypto.scryptSync(pw, salt, 64);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}

const app = express();
app.disable('x-powered-by');
app.use((req, res, next) => {
  res.set({ 'X-Content-Type-Options': 'nosniff', 'X-Frame-Options': 'DENY', 'Content-Security-Policy': "default-src 'self'", 'Referrer-Policy': 'no-referrer' });
  next();
});
app.use(express.json({ limit: '10kb' }));

const sid = (req) => (/(?:^|;\s*)sid=([a-f0-9]{64})/.exec(req.headers.cookie || '') || [])[1];
function currentUser(req) {
  const token = sid(req);
  if (!token) return null;
  const row = db.prepare('SELECT u.id, u.email, u.is_admin, s.expires FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?').get(sha(token));
  return row && row.expires > Date.now() ? row : null;
}
function startSession(res, userId) {
  const token = crypto.randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions (token, user_id, expires) VALUES (?, ?, ?)').run(sha(token), userId, Date.now() + SESSION_MS);
  const secure = process.env.NODE_ENV === 'production' ? '; Secure' : '';
  res.set('Set-Cookie', `sid=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${SESSION_MS / 1000}${secure}`);
}

// Simple per-IP throttle on the sign-in and invite endpoints: 10 attempts per 10 minutes.
const attempts = new Map();
function throttle(req, res, next) {
  const now = Date.now();
  const list = (attempts.get(req.ip) || []).filter((t) => now - t < 600000);
  if (list.length >= 10) return res.status(429).json({ error: 'Too many attempts. Try again in a few minutes.' });
  list.push(now);
  attempts.set(req.ip, list);
  next();
}

// ---- accounts: by invitation only ----
app.get('/api/invite/:token', throttle, (req, res) => {
  const inv = findInvite(req.params.token);
  if (!inv) return res.status(404).json({ error: 'This invite link is not valid or has expired. Ask for a new one.' });
  res.json({ email: inv.email });
});

app.post('/api/register', throttle, (req, res) => {
  const inv = findInvite(req.body?.token);
  if (!inv) return res.status(403).json({ error: 'This invite link is not valid or has expired. Ask for a new one.' });
  const password = req.body?.password;
  if (typeof password !== 'string' || password.length < 8 || password.length > 200) return res.status(400).json({ error: 'Password must be at least 8 characters.' });
  if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(inv.email)) return res.status(409).json({ error: 'An account with this email already exists. Sign in instead.' });
  const info = db.prepare('INSERT INTO users (email, pw, is_admin, created) VALUES (?, ?, ?, ?)').run(inv.email, hashPw(password), inv.is_admin, new Date().toISOString());
  db.prepare('UPDATE invites SET used_at = ? WHERE id = ?').run(Date.now(), inv.id);
  startSession(res, Number(info.lastInsertRowid));
  res.json({ email: inv.email, isAdmin: !!inv.is_admin });
});

app.post('/api/login', throttle, (req, res) => {
  const email = String(req.body?.email || '').trim().toLowerCase();
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !checkPw(String(req.body?.password || ''), user.pw)) return res.status(401).json({ error: 'Email or password is incorrect.' });
  startSession(res, user.id);
  res.json({ email, isAdmin: !!user.is_admin });
});

app.post('/api/logout', (req, res) => {
  if (sid(req)) db.prepare('DELETE FROM sessions WHERE token = ?').run(sha(sid(req)));
  res.set('Set-Cookie', 'sid=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0');
  res.json({ ok: true });
});

app.get('/api/me', (req, res) => {
  const u = currentUser(req);
  if (!u) return res.status(401).json({ error: 'Not signed in.' });
  res.json({ email: u.email, isAdmin: !!u.is_admin });
});

function auth(req, res, next) {
  req.user = currentUser(req);
  return req.user ? next() : res.status(401).json({ error: 'Not signed in.' });
}
const admin = (req, res, next) => auth(req, res, () => (req.user.is_admin ? next() : res.status(403).json({ error: 'Only an administrator can manage invites.' })));

// ---- invites (administrators) ----
app.get('/api/invites', admin, (req, res) => {
  const now = Date.now();
  res.json(db.prepare('SELECT id, email, is_admin, created, expires, used_at FROM invites ORDER BY created DESC').all()
    .map((i) => ({ id: i.id, email: i.email, isAdmin: !!i.is_admin, created: i.created, status: i.used_at ? 'accepted' : i.expires < now ? 'expired' : 'pending' })));
});
app.post('/api/invites', admin, (req, res) => {
  const r = createInvite(req.body?.email, { admin: req.body?.admin === true, invitedBy: req.user.email });
  if (r.error) return res.status(400).json({ error: r.error });
  res.json(r);
});
app.delete('/api/invites/:id', admin, (req, res) => {
  db.prepare('DELETE FROM invites WHERE id = ? AND used_at IS NULL').run(Number(req.params.id));
  res.json({ ok: true });
});

// ---- guide ----
app.get('/api/meta', auth, (req, res) => res.json({ countries: listCountries(), ...meta() }));
app.get('/api/map', auth, (req, res) => res.json(require('./src/countries').b2bMap()));
app.get('/api/hub', auth, (req, res) => res.json(require('./src/countries').hubAll()));
app.get('/api/timeline', auth, (req, res) => res.json(require('./src/timeline')));
app.get('/api/legal', auth, (req, res) => res.json(require('./src/legal')));
app.get('/api/glossary', auth, (req, res) => res.json(require('./src/glossary')));
app.get('/api/recent-changes', auth, (req, res) => res.json(recentChanges(5)));
app.post('/api/assess', auth, (req, res) => {
  const b = req.body || {};
  const result = assess({ state: String(b.state), sector: String(b.sector), placeOfSupply: String(b.placeOfSupply), customer: String(b.customer), description: String(b.description || '').slice(0, 200), vatMode: ['exemptgoods', 'exemptservices'].includes(b.vatMode) ? b.vatMode : '', edit: b.edit && typeof b.edit === 'object' ? b.edit : null });
  if (!result) return res.status(400).json({ error: 'Invalid selection.' });
  res.json(result);
});

// VIES check of one VAT number, through the European Commission's VIES REST service. The browser cannot call VIES
// itself (VIES sends no CORS headers), so the server asks on its behalf. Only the number is sent; nothing is stored.
// VIES lookups have their own limit (30 per 10 minutes per IP), separate from the sign-in throttle.
const viesHits = new Map();
function viesLimit(req, res, next) {
  const now = Date.now();
  const list = (viesHits.get(req.ip) || []).filter((t) => now - t < 600000);
  if (list.length >= 30) return res.status(429).json({ error: 'Too many VIES checks. Try again in a few minutes.' });
  list.push(now);
  viesHits.set(req.ip, list);
  next();
}
app.post('/api/vies', auth, viesLimit, async (req, res) => {
  const { lookup, ViesError } = require('./src/vies');
  try { res.json(await lookup((req.body || {}).vatId)); }
  catch (e) { if (e instanceof ViesError) res.status(e.status).json({ error: e.message }); else throw e; }
});

app.post('/api/compare', auth, (req, res) => {
  const b = req.body || {};
  const known = new Set(listCountries().map((c) => c.code));
  const m = meta();
  const codes = b.codes;
  const valid = typeof b.state === 'string' && known.has(b.state)
    && m.sectors.some((x) => x.id === b.sector) && m.customerTypes.some((x) => x.id === b.customer)
    && Array.isArray(codes) && codes.length >= 2 && codes.length <= 4 && codes.every((c) => typeof c === 'string' && known.has(c));
  if (!valid) return res.status(400).json({ error: 'Invalid selection.' });
  const result = compare({ state: b.state, sector: b.sector, customer: b.customer, description: String(b.description || '').slice(0, 200) }, codes);
  if (result.error) return res.status(400).json(result);
  res.json(result);
});

app.post('/api/oss', auth, (req, res) => {
  const result = assessOss(req.body);
  if (result.error) return res.status(400).json(result);
  res.json(result);
});

// ---- Pro (first phase): companies, posted invoices, credit notes, Peppol file. See src/pro.js ----
const pro = require('./src/pro');
const proJson = express.json({ limit: '60kb' });
const proRoute = (fn) => (req, res) => {
  try { const r = fn(req); if (r && r.__xml) { res.type('application/xml').set('Content-Disposition', `attachment; filename="${String(r.number).replace(/[^\w.-]/g, '_')}.xml"`).send(r.xml); } else res.json(r === undefined ? { ok: true } : r); }
  catch (e) { if (e instanceof pro.ProError) res.status(e.status).json({ error: e.message, issues: e.issues, needsTest: e.needsTest }); else throw e; }
};
app.get('/api/pro/companies', auth, proRoute((req) => pro.listCompanies(req.user.id)));
app.post('/api/pro/companies', auth, proJson, proRoute((req) => ({ id: pro.createCompany(req.user.id, req.body || {}) })));
app.get('/api/pro/companies/:c', auth, proRoute((req) => pro.companyDetails(req.user.id, req.params.c)));
app.put('/api/pro/companies/:c', auth, proJson, proRoute((req) => pro.updateCompany(req.user.id, req.params.c, req.body || {})));
app.get('/api/pro/companies/:c/invoices', auth, proRoute((req) => pro.list(req.user.id, req.params.c)));
app.post('/api/pro/companies/:c/check', auth, proJson, proRoute((req) => { const co = req.params.c; const r = pro.selfCheck(pro.company(req.user.id, co), req.body || {}); return { issues: r.issues }; }));
app.post('/api/pro/companies/:c/invoices', auth, proJson, proRoute((req) => ({ id: pro.saveDraft(req.user.id, req.params.c, req.body, null) })));
app.put('/api/pro/companies/:c/invoices/:i', auth, proJson, proRoute((req) => ({ id: pro.saveDraft(req.user.id, req.params.c, req.body, req.params.i) })));
app.delete('/api/pro/companies/:c/invoices/:i', auth, proRoute((req) => pro.discard(req.user.id, req.params.c, req.params.i)));
app.post('/api/pro/companies/:c/invoices/:i/peppol-test', auth, proRoute((req) => pro.peppolTest(req.user.id, req.params.c, req.params.i)));
app.post('/api/pro/companies/:c/invoices/:i/post', auth, proRoute((req) => pro.post(req.user.id, req.params.c, req.params.i)));
app.post('/api/pro/companies/:c/invoices/:i/credit', auth, proRoute((req) => pro.credit(req.user.id, req.params.c, req.params.i)));
app.get('/api/pro/companies/:c/invoices/:i', auth, proRoute((req) => pro.get(req.user.id, req.params.c, req.params.i)));
app.get('/api/pro/companies/:c/invoices/:i/xml', auth, proRoute((req) => ({ __xml: true, ...pro.xml(req.user.id, req.params.c, req.params.i) })));
app.get('/api/pro/companies/:c/customers', auth, proRoute((req) => pro.customers(req.user.id, req.params.c)));
app.post('/api/pro/companies/:c/customers/check', auth, proRoute((req) => pro.startViesBatch(req.user.id, req.params.c)));
app.get('/api/pro/companies/:c/vida-flags', auth, proRoute((req) => pro.vidaFlags(req.user.id, req.params.c)));
app.get('/api/pro/companies/:c/sales-list', auth, proRoute((req) => pro.salesList(req.user.id, req.params.c, req.query.from, req.query.to)));
app.get('/api/pro/companies/:c/sales-list.csv', auth, (req, res) => {
  try { const r = pro.salesListCsv(req.user.id, req.params.c, req.query.from, req.query.to); res.type('text/csv').set('Content-Disposition', `attachment; filename="${r.name}.csv"`).send(r.csv); }
  catch (e) { if (e instanceof pro.ProError) res.status(e.status).json({ error: e.message }); else throw e; }
});
app.get('/api/pro/companies/:c/events', auth, proRoute((req) => pro.events(req.user.id, req.params.c)));

// Browser copies of the pure modules the invoice checker uses; only these three files are served from src/.
app.get('/shared/:f', (req, res, next) => (['vatnum.js', 'peppol.js', 'invoice-check.js'].includes(req.params.f) ? res.sendFile(path.join(__dirname, 'src', req.params.f)) : next()));
app.use(express.static(path.join(__dirname, 'public')));

// Final error handler: always answer with JSON, never a stack trace.
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);
  const badJson = err && (err.type === 'entity.parse.failed' || err instanceof SyntaxError);
  if (!badJson) console.error(err);
  res.status(badJson ? 400 : 500).json({ error: badJson ? 'The request body is not valid JSON.' : 'Something went wrong. Try again.' });
});

// Hourly cleanup of expired sessions and stale throttle entries.
setInterval(() => {
  const now = Date.now();
  db.prepare('DELETE FROM sessions WHERE expires < ?').run(now);
  for (const [ip, list] of attempts) {
    const fresh = list.filter((t) => now - t < 600000);
    if (fresh.length) attempts.set(ip, fresh); else attempts.delete(ip);
  }
}, 3600000).unref();

app.listen(PORT, () => console.log(`ViDA e-invoicing guide running on http://localhost:${PORT}`));
