// Verification record per member-state profile (COO audit 1, docs/coo-unverified-audit-1.md and .json).
// A profile item counts as checked only when a saved Growth verification note covers that exact fact (class B in the
// audit: seen in an official search extract). Everything else on a profile is shown "Not yet checked". Add a key only
// when Growth files a record for it; remove it when the text changes.
// Keys: "b2b.status" (status and headline), "b2b.details[0]", "simplified", "timeline[0]", "changes[0]". Formats,
// channels, national fields, rules, sector notes, requirement notes, airline data and standard rates have no record yet.
// The R1 wordings from growth-verification-3 (ES headline and first B2B detail, FI headline, RO upload period, SE month)
// are included: they repeat the cleared text.
const ITEMS = {
  AT: ['b2b.status', 'b2c.status', 'b2g.status', 'simplified', 'timeline[0]'],
  BE: ['b2b.status', 'b2b.details[4]', 'timeline[1]', 'changes[0]'],
  BG: ['b2b.status', 'b2b.details[0]'],
  CY: ['b2g.status'],
  CZ: ['b2b.status', 'b2c.status'],
  DE: ['b2b.status', 'b2b.details[2]', 'b2b.details[3]', 'b2b.details[6]', 'timeline[1]', 'timeline[3]', 'timeline[4]'],
  DK: ['b2b.status', 'b2b.details[2]', 'b2g.status', 'timeline[2]'],
  EE: ['b2b.status', 'timeline[1]', 'timeline[2]'],
  ES: ['b2c.details[1]', 'timeline[1]', 'timeline[2]', 'timeline[3]', 'timeline[4]', 'changes[0]', 'b2b.status', 'b2b.details[0]'],
  FI: ['b2b.details[0]', 'b2c.status', 'b2g.status', 'b2b.status'],
  FR: ['b2b.status', 'b2b.details[0]', 'b2b.details[1]', 'timeline[1]', 'timeline[2]'],
  GR: ['b2b.status', 'timeline[1]', 'timeline[2]', 'timeline[3]', 'changes[0]'],
  HR: ['b2b.details[3]', 'timeline[2]'],
  HU: ['b2b.status'],
  IE: ['b2b.status', 'b2b.details[0]', 'timeline[0]', 'timeline[1]'],
  IT: ['b2b.status', 'b2b.details[3]', 'b2c.status', 'timeline[2]', 'timeline[4]', 'timeline[6]'],
  LU: ['b2b.status', 'b2b.details[0]', 'timeline[1]', 'changes[0]'],
  LV: ['b2b.status', 'b2g.status', 'timeline[0]', 'timeline[1]'],
  MT: ['b2b.status', 'b2c.status', 'b2g.status'],
  NL: ['b2b.status', 'b2b.details[1]', 'b2b.details[2]', 'simplified', 'timeline[2]', 'timeline[3]', 'timeline[5]', 'timeline[6]', 'changes[0]', 'changes[1]'],
  PL: ['b2b.status', 'b2b.details[4]', 'b2b.details[5]', 'timeline[0]', 'timeline[1]', 'timeline[2]', 'changes[0]'],
  PT: ['b2g.status'],
  RO: ['b2b.status', 'b2b.details[0]', 'b2c.status', 'b2g.status', 'timeline[0]', 'timeline[1]', 'timeline[2]', 'timeline[3]', 'b2b.details[1]'],
  SE: ['b2b.status', 'timeline[1]'],
  SI: ['b2b.status', 'b2g.status', 'timeline[1]'],
  SK: ['b2b.status', 'b2g.status', 'timeline[0]', 'timeline[1]'],
};

// The date of the Growth note that checked the B2B status shown in the profile headline (search extract; no page was
// opened). null: the B2B status has no saved check (HR, LT, PT; CY is "not addressed").
const STATUS_CHECKED = {
  AT: '2026-11-29',
  BE: '2026-11-29',
  BG: '2026-11-28',
  CY: null,
  CZ: '2026-11-29',
  DE: '2026-11-29',
  DK: '2026-11-29',
  EE: '2026-11-29',
  ES: '2026-11-29',
  FI: '2026-11-29',
  FR: '2026-11-29',
  GR: '2026-11-29',
  HR: null,
  HU: '2026-11-29',
  IE: '2026-11-28',
  IT: '2026-11-29',
  LT: null,
  LU: '2026-11-29',
  LV: '2026-11-29',
  MT: '2026-11-29',
  NL: '2026-11-29',
  PL: '2026-11-29',
  PT: null,
  RO: '2026-11-29',
  SE: '2026-11-29',
  SI: '2026-11-29',
  SK: '2026-11-29',
};

const has = (list, key) => Array.isArray(list) && list.includes(key);
// True when the profile item has a saved check.
function isChecked(code, key) { return Object.hasOwn(ITEMS, code) && has(ITEMS[code], key); }
const statusChecked = (code) => (Object.hasOwn(STATUS_CHECKED, code) ? STATUS_CHECKED[code] : null);

module.exports = { ITEMS, STATUS_CHECKED, isChecked, statusChecked };
