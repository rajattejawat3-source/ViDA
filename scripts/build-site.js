// Builds the public website into site/: the guide as a normal web page, one static page per member state
// (for search engines and for readers without JavaScript), sitemap.xml, robots.txt and 404.html.
// SITE_URL sets the address the site is published at (default: GitHub Pages). Run: npm run build:site
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const { listCountries, getCountry, hubData, isChecked } = require('../src/countries');
const { atom } = require('../src/feeds');

const root = path.join(__dirname, '..');
const siteUrl = (process.env.SITE_URL || 'https://rajattejawat3-source.github.io/ViDA/').replace(/\/?$/, '/');
const outDir = process.env.SITE_OUT ? path.resolve(process.env.SITE_OUT) : path.join(root, 'site');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slug = (name) => name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const TITLE = 'ViDA Updates: e-invoicing, OSS and VAT law for all 27 EU member states';
const DESC = 'VAT in the Digital Age (ViDA) timeline, e-invoicing requirements by EU member state, OSS and IOSS guide, and a library of VAT law citations. Maintained by ViDA Updates.';
const ICON = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="7" fill="#1d3c9e"/><text x="16" y="21.5" font-size="14" font-weight="700" text-anchor="middle" fill="#fff" font-family="Arial,sans-serif">ViDA</text></svg>')}`;

// 1. the app, built as a fragment with copy-link pointing at the site address
const tmp = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'vida-site-')), 'app.html');
execFileSync(process.execPath, [path.join(__dirname, 'build-static.js')], { env: { ...process.env, PUBLIC_URL: siteUrl, BUILD_OUT: tmp }, stdio: 'ignore' });
const fragment = fs.readFileSync(tmp, 'utf8');
const cut = fragment.indexOf('<header class="top">');
if (cut < 0) throw new Error('unexpected app markup');
const headBits = fragment.slice(0, cut).replace(/<title>[^<]*<\/title>\s*/, '').replace(/<meta name="claude:[^>]*>\s*/, '').replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>\s*/, ''); // no third-party font request (fonts are inlined by build-static.js): visitors' addresses stay private
const bodyBits = fragment.slice(cut);

// The social-sharing image (public/og.png, 1200 x 630, rendered by scripts/og-image.js) is copied to the site root.
const OG_IMAGE = `${siteUrl}og.png`;
const OG_ALT = 'ViDA Updates: Every ViDA deadline, rule and law, in one place';
const social = (url, title, desc) => `<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${esc(url)}">
<meta property="og:type" content="website"><meta property="og:site_name" content="ViDA Updates"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${esc(url)}">
<meta property="og:image" content="${esc(OG_IMAGE)}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(OG_ALT)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${esc(OG_IMAGE)}"><meta name="twitter:image:alt" content="${esc(OG_ALT)}">
<link rel="icon" href="${ICON}">`;

// Beta (owner decision, 8 Dec 2026): a visible banner on every page, and search engines kept out (noindex on every page,
// robots.txt disallows everything) until the launch checklist is done. Build with SITE_BETA=0 for the full launch.
const BETA = process.env.SITE_BETA ? process.env.SITE_BETA !== '0' : true;
const BETA_TEXT = 'Beta: ViDA Updates is still being checked country by country. Anything marked "not yet checked" has not been confirmed against an official source. Open the official source before relying on a date.';
const BETA_META = BETA ? '<meta name="robots" content="noindex, nofollow">\n' : '';
const BETA_BAR = BETA ? `<p class="betabar" role="note"><b>Beta</b> ${esc(BETA_TEXT.replace(/^Beta: /, ''))}</p>` : '';
const BETA_CSS = '.betabar{margin:0;padding:8px max(16px,env(safe-area-inset-left,0px));background:#f2b632;color:#0e1f4d;font:500 13px/1.45 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:center}.betabar b{margin-right:6px;text-transform:uppercase;letter-spacing:.06em}';

const jsonLd = (obj) => `<script type="application/ld+json">${JSON.stringify(obj).replace(/</g, '\\u003c')}</script>`;

const home = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(TITLE)}</title>
${social(siteUrl, TITLE, DESC)}
${jsonLd({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'ViDA Updates', url: siteUrl, description: DESC, inLanguage: 'en' })}
${BETA_META}${BETA ? `<style>${BETA_CSS}</style>\n` : ''}${headBits}</head><body>
${BETA ? bodyBits.replace('</header>', `</header>\n${BETA_BAR}`) : bodyBits}
<noscript><p style="padding:16px">This guide needs JavaScript. Static pages for each member state are available from the <a href="${siteUrl}country/">country index</a>.</p></noscript>
</body></html>
`;

// 2. one static page per member state, from the same verified profile data
const STATUS = { mandatory: 'Mandatory', phased: 'Phased in', planned: 'Planned', voluntary: 'Voluntary', ondemand: 'On request', none: 'No requirement' };
const countries = listCountries().map((c) => ({ ...c, slug: slug(c.name), p: getCountry(c.code) })).filter((c) => c.p);
// Owner decision D3: a member state without a cleared official source (no source of type 'O', or official links that do not
// address its headline) keeps its page but is left out of the sitemap and marked noindex until it is verified.
const unverified = (p) => !(p.sources || []).some((s) => s && s.type === 'O') || p.officialSupport === 'not-addressed';
const NOINDEX = '<meta name="robots" content="noindex">\n';
const CSS = `:root{--bg:#f3f5f9;--card:#fff;--ink:#172036;--muted:#566179;--line:#dce1ea;--brand:#1d3c9e}
@media(prefers-color-scheme:dark){:root{--bg:#10141c;--card:#19202c;--ink:#e6e9f0;--muted:#9ba6ba;--line:#2d3647;--brand:#86a0f7}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
header,main,footer{max-width:820px;margin:0 auto;padding:16px}header a{font-weight:700;text-decoration:none}a{color:var(--brand)}
h1{font-size:30px;line-height:1.2;margin:8px 0 6px}h2{font-size:19px;margin:24px 0 6px}.lead{color:var(--muted);margin:0 0 12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:14px 16px;margin:12px 0}.badge{display:inline-block;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:.05em;padding:2px 9px;border-radius:99px;border:1px solid currentColor;color:var(--brand)}
ul{padding-left:20px}footer{color:var(--muted);font-size:14px}.cta{display:inline-block;margin:12px 0;padding:10px 16px;border-radius:8px;background:var(--brand);color:var(--bg);font-weight:700;text-decoration:none}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:8px;list-style:none;padding:0}.grid a{display:block;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--card);text-decoration:none}`;
const DISCLAIMER = 'Information only, not tax or legal advice. Check the official sources linked on each page before relying on anything here.';
const shell = (url, title, desc, bodyHtml, extra = '') => `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${social(url, title, desc)}
${BETA ? BETA_META + extra.replace(NOINDEX, '') : extra}<style>${CSS}${BETA ? BETA_CSS : ''}</style></head><body>
<header><a href="${siteUrl}">ViDA Updates</a> &nbsp;/&nbsp; <a href="${siteUrl}country/">Countries</a></header>
${BETA_BAR}
<main>${bodyHtml}</main>
<footer><p>${esc(DISCLAIMER)}</p><p>Maintained by ViDA Updates. Check dates reflect search extracts of official pages, not a personal sign-off. <a href="${siteUrl}#legal-notice">Legal notice</a></p></footer>
</body></html>
`;
// COO audit 1: anything without a saved check says so in plain text (m is hubData's mode, with verified flags).
const NYC = ' (not yet checked)';
const nyc = (verified) => (verified === true ? '' : NYC);
const mode = (label, m) => (m && m.headline ? `<div class="card"><h2>${esc(label)}</h2><p><span class="badge">${esc(STATUS[m.status] || m.status)}</span>${esc(nyc(m.verified))}</p><p>${esc(m.headline)}</p>${(m.details || []).length ? `<ul>${m.details.map((d, i) => `<li>${esc(d + nyc((m.detailsVerified || [])[i]))}</li>`).join('')}</ul>` : ''}${(m.formats || []).length ? `<p><strong>Formats:</strong> ${esc(m.formats.join(', ') + nyc(m.formatsVerified))}</p>` : ''}${m.channel ? `<p><strong>Channel:</strong> ${esc(m.channel + nyc(m.channelVerified))}</p>` : ''}</div>` : '');
const countryPage = (c) => {
  const p = c.p, url = `${siteUrl}country/${c.slug}/`, hd = hubData(c.code);
  const b2b = p.b2b || {};
  const title = `E-invoicing in ${c.name}: B2B, B2C and B2G requirements | ViDA Updates`;
  const desc = `${c.name}: ${b2b.headline || 'e-invoicing requirements'} Timeline, formats and official sources.`.slice(0, 300);
  const tl = hd.timeline.length ? `<h2>Key dates</h2><ul>${hd.timeline.map((t) => `<li><strong>${esc(t.date)}</strong>: ${esc(t.text + nyc(t.verified))}</li>`).join('')}</ul>` : '';
  const src = (p.sources || []).length ? `<h2>Sources</h2><ul>${p.sources.map((s) => `<li><a href="${esc(s.url)}" rel="noopener noreferrer" target="_blank">${esc(s.title)}</a></li>`).join('')}</ul>` : '';
  const body = `<h1>E-invoicing in ${esc(c.name)}</h1>
<p class="lead">${esc(b2b.headline || '')}</p>
<p>${esc(`${hd.lastReviewed ? `Profile drafted ${hd.lastReviewed}` : 'Initial draft'} · ${require('../public/hub.js').stamp(hd).split(' · ').slice(1).join(' · ')}. Items marked “not yet checked” have no saved check against an official source.`)}</p>
${mode('Business to business (B2B)', hd.b2b)}${mode('Business to consumer (B2C)', hd.b2c)}${mode('Business to government (B2G)', hd.b2g)}${tl}${src}
<p><a class="cta" href="${siteUrl}#legal-${c.code.toLowerCase()}">VAT law citations for ${esc(c.name)}</a></p>
<p><a href="${siteUrl}#country-${c.code.toLowerCase()}">Open ${esc(c.name)} in the interactive guide</a> for key dates, law citations, the sample invoice and the numbered requirements.</p>
<p><a href="${siteUrl}feeds/${c.slug}.atom" rel="alternate" type="application/atom+xml">Subscribe to changes in ${esc(c.name)} (Atom feed)</a>. Only changes with a saved check are listed.</p>`;
  return shell(url, title, desc, body, (unverified(p) ? NOINDEX : '') + jsonLd({ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url, inLanguage: 'en', isPartOf: { '@type': 'WebSite', name: 'ViDA Updates', url: siteUrl } }));
};
const indexPage = shell(`${siteUrl}country/`, 'E-invoicing requirements by EU member state | ViDA Updates', 'E-invoicing requirements for each of the 27 EU member states.',
  `<h1>E-invoicing by EU member state</h1><p class="lead">B2B, B2C and B2G requirements for all 27 member states, with key dates and official sources.</p><ul class="grid">${countries.map((c) => `<li><a href="${siteUrl}country/${c.slug}/">${esc(c.name)}</a></li>`).join('')}</ul><p><a href="${siteUrl}feeds/all.atom" rel="alternate" type="application/atom+xml">Subscribe to all changes (Atom feed)</a>, or use the feed on a country page. Only changes with a saved check are listed.</p>`);

// 3. write everything
fs.rmSync(outDir, { recursive: true, force: true });
const write = (rel, text) => { const f = path.join(outDir, rel); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, text); };
write('index.html', home);
write('country/index.html', indexPage);
countries.forEach((c) => write(`country/${c.slug}/index.html`, countryPage(c)));
// 4. Atom feeds of the checked changes: one per member state and one for all
const changeEntries = countries.flatMap((c) => (c.p.changes || []).map((ch, i) => ({ code: c.code, country: c.name, slug: c.slug, date: ch.date, summary: ch.summary, type: ch.type, verified: isChecked(c.code, `changes[${i}]`) })));
const feedDay = new Date().toISOString().slice(0, 10);
countries.forEach((c) => write(`feeds/${c.slug}.atom`, atom(changeEntries.filter((e) => e.code === c.code), { title: `ViDA Updates: ${c.name}`, subtitle: `Checked changes to e-invoicing and VAT rules in ${c.name}`, feedUrl: `${siteUrl}feeds/${c.slug}.atom`, pageUrl: `${siteUrl}country/${c.slug}/`, siteUrl, fallbackUpdated: c.p.lastReviewed || feedDay })));
write('feeds/all.atom', atom(changeEntries, { title: 'ViDA Updates: all member states', subtitle: 'Checked changes to e-invoicing and VAT rules, newest first', feedUrl: `${siteUrl}feeds/all.atom`, pageUrl: `${siteUrl}country/`, siteUrl, fallbackUpdated: feedDay }));
write('404.html', shell(`${siteUrl}404.html`, 'Page not found | ViDA Updates', 'Page not found.', `<h1>Page not found</h1><p><a href="${siteUrl}">Go to the ViDA Updates</a></p>`));
const day = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[siteUrl, `${siteUrl}country/`, ...countries.filter((c) => !unverified(c.p)).map((c) => `${siteUrl}country/${c.slug}/`)].map((u) => `  <url><loc>${esc(u)}</loc><lastmod>${day}</lastmod></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', BETA ? 'User-agent: *\nDisallow: /\n' : `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}sitemap.xml\n`);
write('.nojekyll', '');
fs.copyFileSync(path.join(root, 'public', 'og.png'), path.join(outDir, 'og.png'));
console.log('built site/', countries.length, 'country pages for', siteUrl);
