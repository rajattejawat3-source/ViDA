# ViDA Updates

A guide for VAT professionals to the EU's VAT in the Digital Age (ViDA) rules. Maintained by Rajat Tejawat.
Content is working guidance, not legal advice. Every country profile shows when it was last checked against sources.

## What it does

- **E-invoicing (country guide).** Pick the member state of the business, sector, place of supply and customer type
  (business, consumer or public body). The guide shows whether e-invoicing is mandatory, the format and channel,
  and a sample invoice with every requirement numbered and tied to Article 226 of the VAT Directive, its EN 16931
  field code and any national fields. It also gives an illustrative UBL file, a timeline and sources.
  - All 27 member states. Full profiles (local terms, sector notes, national invoicing rules with their legal basis)
    for the Netherlands, Germany, Spain and Italy; standard profiles for the other 23.
  - Sectors: retail, wholesale, manufacturing, professional services, construction, e-commerce, hospitality, airlines.
  - Readiness checklist for NL, DE, ES, IT, FR, PL, RO and GR, built only from officially sourced steps.
  - Product VAT treatment: an optional product description is matched to source-checked rates (8 categories, mainly
    NL, DE, ES and IT). Unchecked combinations say so instead of guessing.
  - Shareable scenario links and a copyable summary.
- **Compare countries.** Two to four member states side by side, with a next milestone and a dated change log.
- **OSS / IOSS guide.** Which scheme applies to sales to consumers in other EU countries (Union OSS, non-Union OSS,
  IOSS, own member state below EUR 10,000, imports above EUR 150, marketplaces), with returns, invoice consequence,
  destination rate and upcoming changes.
- **Platform economy (ViDA Pillar 2).** Placeholder page; coming soon.

The app ships in two forms built from the same code:

- **Published page**: `dist/vida-guide.html`, a single self-contained page with no login (the live version).
- **Login version**: an invite-only Express server with email and password accounts (not hosted yet).

## Layout

- `src/countries.js`: EU list, standard VAT rates, EU ViDA timeline, profile registry
- `src/nl.js`, `de.js`, `es.js`, `it.js`: full country profiles (plain data)
- `src/others.js`: standard profiles for the other 23 member states
- `src/engine.js`: turns a selection into verdict, requirements, sample invoice, checklist and notes; compare; recent changes
- `src/products.js`: product description classifier and its source-checked rate table
- `src/checklists.js`: readiness checklist items
- `src/oss.js`: OSS / IOSS decision rules, texts, upcoming changes and portal addresses
- `public/`: user interface (`render.js` is shared by both forms; `index.html` holds the markup both use)
- `server.js`, `src/db.js`, `scripts/invite.js`: login version
- `scripts/build-static.js`: builds the published page
- `test/engine.test.js`: test suite (`node --test`)
- `docs/`: research notes and reviews; nothing in `docs/` is shown in the app

## Commands

```bash
npm install
npm test                                        # run the test suite (does not touch dist/)
npm run build                                   # rebuild dist/vida-guide.html
npm start                                       # login version on http://localhost:3000
npm run invite -- someone@example.com --admin   # create an invite link for the login version
```

The build embeds the published page's address so that "Copy link" works. Set `PUBLIC_URL` to override it
(an empty value disables it) and `BUILD_OUT` to write the page somewhere else.

Requires Node 22.13 or later.

## How content changes

1. Research: findings with sources, split into implementable (official text found) and needs verification.
2. Verification: an independent re-check; only cleared items go forward.
3. Implementation and review: code changes, tests and a browser check before publishing.

Unverified points are left out of the app or labelled as such (for example "not source-checked").
