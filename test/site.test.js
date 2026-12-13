const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

test('site build: home, 27 country pages, sitemap, robots, no third-party requests', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'vida-site-test-'));
  execFileSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'build-site.js')], { env: { ...process.env, SITE_OUT: out, SITE_URL: 'https://example.org/guide', SITE_BETA: '0' }, stdio: 'ignore' });
  const home = fs.readFileSync(path.join(out, 'index.html'), 'utf8');
  assert.ok(home.startsWith('<!doctype html>') && home.includes('<html lang="en">'));
  assert.ok(home.includes('rel="canonical" href="https://example.org/guide/"'));
  assert.ok(!home.includes('googleapis'));
  assert.ok(home.includes('"https://example.org/guide/"'), 'copy-link base url');
  const dirs = fs.readdirSync(path.join(out, 'country')).filter((d) => fs.statSync(path.join(out, 'country', d)).isDirectory());
  assert.strictEqual(dirs.length, 27);
  for (const d of dirs) {
    const h = fs.readFileSync(path.join(out, 'country', d, 'index.html'), 'utf8');
    assert.ok(/<h1>E-invoicing in [^<]+<\/h1>/.test(h) && h.includes('not tax or legal advice') && h.includes(`href="https://example.org/guide/country/${d}/"`), d);
    assert.ok(!/<script(?![^>]*ld\+json)/.test(h), `${d} has no scripts besides structured data`);
  }
  const map = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
  // Member states without a cleared official source are left out (builder-d.test.js checks which).
  const loc = (map.match(/<loc>/g) || []).length;
  assert.ok(loc >= 2 + 20 && loc <= 29, String(loc));
  assert.ok(fs.readFileSync(path.join(out, 'robots.txt'), 'utf8').includes('Sitemap: https://example.org/guide/sitemap.xml'));
  assert.ok(fs.existsSync(path.join(out, '404.html')) && fs.existsSync(path.join(out, '.nojekyll')));
});

test('beta build: banner on every page, noindex everywhere, robots.txt disallows all', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'vida-beta-test-'));
  execFileSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'build-site.js')], { env: { ...process.env, SITE_OUT: out, SITE_URL: 'https://example.org/guide', SITE_BETA: '1' }, stdio: 'ignore' });
  const pages = ['index.html', 'country/index.html', 'country/germany/index.html', '404.html'].map((f) => fs.readFileSync(path.join(out, f), 'utf8'));
  for (const h of pages) {
    assert.ok(h.includes('class="betabar"'), 'banner');
    assert.ok(h.includes('<meta name="robots" content="noindex, nofollow">'), 'noindex');
    assert.strictEqual((h.match(/name="robots"/g) || []).length, 1, 'one robots meta per page');
  }
  assert.strictEqual(fs.readFileSync(path.join(out, 'robots.txt'), 'utf8'), 'User-agent: *\nDisallow: /\n');
});

test('Atom feeds: one per member state plus all, only checked changes, valid shape', () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'vida-feed-test-'));
  execFileSync(process.execPath, [path.join(__dirname, '..', 'scripts', 'build-site.js')], { env: { ...process.env, SITE_OUT: out, SITE_URL: 'https://example.org/guide', SITE_BETA: '0' }, stdio: 'ignore' });
  const feeds = fs.readdirSync(path.join(out, 'feeds'));
  assert.strictEqual(feeds.length, 28);
  const all = fs.readFileSync(path.join(out, 'feeds', 'all.atom'), 'utf8');
  assert.ok(all.startsWith('<?xml version="1.0" encoding="utf-8"?>') && all.includes('<feed xmlns="http://www.w3.org/2005/Atom">'));
  assert.ok(all.includes('<link rel="self" type="application/atom+xml" href="https://example.org/guide/feeds/all.atom"/>'));
  const entries = all.match(/<entry>/g) || [];
  const { listCountries, getCountry, isChecked } = require('../src/countries');
  let checked = 0;
  for (const { code } of listCountries()) (getCountry(code).changes || []).forEach((ch, i) => { if (isChecked(code, `changes[${i}]`)) checked++; });
  assert.strictEqual(entries.length, checked);
  const dates = [...all.matchAll(/<entry>[^]*?<updated>([^<]+)<\/updated>/g)].map((m) => m[1]);
  assert.deepStrictEqual(dates, dates.slice().sort().reverse(), 'newest first');
  for (const f of feeds) assert.ok(/<id>https:\/\/example\.org\/guide\/feeds\//.test(fs.readFileSync(path.join(out, 'feeds', f), 'utf8')), f);
  const de = fs.readFileSync(path.join(out, 'country', 'germany', 'index.html'), 'utf8');
  assert.ok(de.includes('feeds/germany.atom'));
});
test('feeds: unchecked changes, bad dates and markup in text are handled', () => {
  const { atom } = require('../src/feeds');
  const x = atom([
    { code: 'XX', country: 'Xland', slug: 'xland', date: '2026-12-01', summary: 'A <b>&</b> change', type: 'O', verified: true },
    { code: 'XX', country: 'Xland', slug: 'xland', date: '2026-12-02', summary: 'Unchecked', type: 'S', verified: false },
    { code: 'XX', country: 'Xland', slug: 'xland', date: 'tomorrow', summary: 'Bad date', verified: true }], { title: 'T', subtitle: 'S', feedUrl: 'https://e/f', pageUrl: 'https://e/', siteUrl: 'https://e/', fallbackUpdated: '2026-01-01' });
  assert.strictEqual((x.match(/<entry>/g) || []).length, 1);
  assert.ok(x.includes('A &lt;b&gt;&amp;&lt;/b&gt; change') && !x.includes('Unchecked') && !x.includes('Bad date'));
  assert.ok(atom([], { title: 'T', subtitle: 'S', feedUrl: 'u', pageUrl: 'p', siteUrl: 's', fallbackUpdated: '2026-01-01' }).includes('<updated>2026-01-01T00:00:00Z</updated>'));
});
