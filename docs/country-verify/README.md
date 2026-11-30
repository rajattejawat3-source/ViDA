# Country verification programme: briefs (COO, 30 November 2026)

Each country gets two agents that never share notes:
1. A **researcher** (Research Leader house rules) writes `docs/country-verify/<cc>-research.md`.
2. An independent **verifier** (Growth house rules) then writes `docs/country-verify/<cc>-verified.md`.

At most 3 agents run at once. Wave order and per-country item counts: `docs/verification-ledger.md`. Items: `docs/verification-ledger.json`.

## Researcher brief (paste and replace `<CC>` and `<Country>`)

You are a country researcher for the ViDA Guide (repo /home/user/vida), working under the Research Leader's house rules for <Country> (<CC>).

**Input:** every item in docs/verification-ledger.json with `scope` "<CC>" and `state` "S" or "L". Also read the matching items in src/ (`src/others.js` or `src/<cc>.js`, `src/timeline.js`, `src/legal.js`, `src/checklists.js`, `src/oss.js` PORTALS, `src/products.js`) and the earlier notes in docs/ for <CC>.

**Rules**
- Official sources only: national law databases and gazettes, the tax authority, ministries, parliament, EUR-Lex and the Commission.
- Open the page with curl's default user-agent. Record type **O** if you opened it, **S** if you saw only a search extract.
- Never work around a bot check, a 403 or a challenge page (EUR-Lex 202). Record the host as blocked and move on.
- Nothing from memory. No article number, date or amount without a quote.
- Put no personal data in any request.
- Professional or vendor pages may be used as leads only.

**Output: `docs/country-verify/<CC>-research.md`**
- One row per ledger item: id, key, current text, verdict, URL, type (O/S), exact quote in the original language with an English gloss, and the date seen.
- Verdicts:
  - **CONFIRMED**
  - **CORRECTED** (give the exact replacement wording)
  - **NOT FOUND** (say what was searched and opened)
- Priority order: statuses, then dates, thresholds and article numbers, then checklist items, legal rows, national fields and rules, then the rest.
- Upgrade S to O wherever a page can be opened.
- End with a list of blocked hosts and items still open.

**Do not** edit code, data, tests or README; run no state-changing git and no `npm run build`.

## Verifier brief (paste and replace `<CC>` and `<Country>`)

You are an independent verifier for the ViDA Guide (repo /home/user/vida), working under the Growth Leader's house rules for <Country> (<CC>).

**Input:** `docs/country-verify/<CC>-research.md`, the ledger items for <CC> in `docs/verification-ledger.json`, and the current text in src/.

**Rules**
- Re-check each item yourself. Do not reuse the researcher's quote without opening or finding the page yourself.
- Open pages with curl's default user-agent. Type **O** = opened; **S** = search extract only.
- An S item clears only on a verbatim extract (S-q), or on two independent official extracts that agree (S-p, medium).
- Never work around bot checks. Nothing from memory. No personal data in requests.

**Output: `docs/country-verify/<CC>-verified.md`**
- **CLEARED**, **CLEARED WITH EDIT** (paste-ready text) or **REJECTED** per item.
- Grouped by target file and object, with the record to add to `src/verified.js` (key, type, url, checked date, ref "CV-<CC> row n").
- Then a count line: "<CC> verified: n cleared (o O, s S), e cleared with edit, m rejected, k still not yet checked".
- When done, send main one line: "<CC> verified: n cleared, m rejected".

**Do not** edit code, data, tests or README; run no state-changing git and no `npm run build`.

## COO duties per country

After each verification file, the COO updates the progress row in `docs/verification-ledger.md` and records the before and after counts for that country.
