const path = require('node:path');
const crypto = require('node:crypto');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(process.env.DB_PATH || path.join(__dirname, '..', 'data', 'app.db'));
db.exec(`
  CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, email TEXT UNIQUE NOT NULL, pw TEXT NOT NULL, is_admin INTEGER NOT NULL DEFAULT 0, created TEXT NOT NULL);
  CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires INTEGER NOT NULL);
  CREATE TABLE IF NOT EXISTS invites (id INTEGER PRIMARY KEY, token TEXT UNIQUE NOT NULL, email TEXT NOT NULL, is_admin INTEGER NOT NULL DEFAULT 0,
    invited_by TEXT, created INTEGER NOT NULL, expires INTEGER NOT NULL, used_at INTEGER);
`);

const INVITE_MS = 14 * 24 * 3600 * 1000;
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const validEmail = (e) => typeof e === 'string' && e.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);

// Creates (or replaces) a pending invite. Only the hash of the token is stored;
// the plain token is returned once, to be put in the invite link.
function createInvite(email, { admin = false, invitedBy = null } = {}) {
  email = String(email || '').trim().toLowerCase();
  if (!validEmail(email)) return { error: 'Enter a valid email address.' };
  if (db.prepare('SELECT 1 FROM users WHERE email = ?').get(email)) return { error: 'This person already has an account.' };
  db.prepare('DELETE FROM invites WHERE email = ? AND used_at IS NULL').run(email);
  const token = crypto.randomBytes(24).toString('hex');
  const now = Date.now();
  db.prepare('INSERT INTO invites (token, email, is_admin, invited_by, created, expires) VALUES (?, ?, ?, ?, ?, ?)')
    .run(sha(token), email, admin ? 1 : 0, invitedBy, now, now + INVITE_MS);
  return { email, link: `/?invite=${token}`, expires: now + INVITE_MS };
}

function findInvite(token) {
  if (typeof token !== 'string' || !/^[a-f0-9]{48}$/.test(token)) return null;
  const inv = db.prepare('SELECT * FROM invites WHERE token = ?').get(sha(token));
  return inv && !inv.used_at && inv.expires > Date.now() ? inv : null;
}

module.exports = { db, sha, createInvite, findInvite };
