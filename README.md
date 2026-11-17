# ViDA E-Invoicing Guide

Shows, for each of the 27 EU member states, whether e-invoicing is mandatory for a given
business sector, place of supply and customer type, with a sample invoice that marks every
requirement (Article 226 VAT Directive, EN 16931 field codes and national fields).

Content is working guidance for VAT professionals, not legal advice.

## Layout

- `src/countries.js` – EU list, VAT rates, ViDA timeline, profile registry
- `src/nl.js`, `de.js`, `es.js`, `it.js` – full country profiles (plain data)
- `src/others.js` – standard profiles for the other 23 member states
- `src/engine.js` – turns a selection into verdict, requirements and sample invoice
- `public/` – user interface (`render.js` is shared by both versions)
- `server.js`, `src/db.js` – invite-only login version (Express, built-in SQLite)
- `scripts/build-static.js` – builds `dist/vida-guide.html`, the single-file no-login page

## Commands

```bash
npm install
npm start                                       # login version on http://localhost:3000
npm run invite -- someone@example.com --admin   # create an invite link
npm run build                                   # rebuild dist/vida-guide.html
```

Requires Node 22.13 or later.
