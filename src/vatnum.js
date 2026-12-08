// VAT identification numbers: an offline FORMAT check only. It says nothing about whether the number is registered;
// only VIES (or the national tax administration) can confirm that. Works in Node and in the browser (window.VATNUM).
(function (root) {
  // Prefixes of the 27 member states (Greece uses EL).
  const PREFIX = ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'EL', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'];
  // Formats per prefix: { re, text, check } where check names the verification record. A prefix is added here only once
  // its format has been checked against an official source (Research, then Growth: docs/vat-number-formats-verified.md).
  const FORMATS = {};

  // Removes spaces, dots and hyphens and uppercases. 'GR' is accepted as typed but reported (VIES uses EL).
  const normalise = (s) => String(s == null ? '' : s).toUpperCase().replace(/[\s.\-]/g, '');

  // Returns { input, normalised, prefix, status, message }: status 'ok' (matches the checked format), 'invalid'
  // (cannot be an EU VAT number, or breaks a checked format), 'unchecked' (prefix known, format not yet checked) or 'empty'.
  function checkVatId(input) {
    const n = normalise(input);
    const base = { input: String(input == null ? '' : input), normalised: n, prefix: null };
    if (!n) return { ...base, status: 'empty', message: '' };
    const p = n.slice(0, 2);
    if (p === 'GR') return { ...base, prefix: 'EL', status: 'invalid', message: 'Greek VAT numbers start with EL, not GR.' };
    if (!PREFIX.includes(p)) return { ...base, status: 'invalid', message: `it does not start with the prefix of a member state (for example DE, FR or EL).` };
    if (!/^[A-Z0-9]+$/.test(n.slice(2)) || n.length < 4) return { ...base, prefix: p, status: 'invalid', message: 'after the prefix it can contain only letters and digits.' };
    const f = FORMATS[p];
    if (!f) return { ...base, prefix: p, status: 'unchecked', message: `the format for ${p} is not yet checked, so only the prefix was checked. Check the number in VIES.` };
    if (!f.re.test(n)) return { ...base, prefix: p, status: 'invalid', message: `it does not match the format for ${p}: ${f.text}.` };
    return { ...base, prefix: p, status: 'ok', message: `the format is right for ${p}. That does not show the number is registered: check it in VIES.` };
  }

  const api = { checkVatId, normalise, PREFIX, FORMATS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VATNUM = api;
})(typeof window !== 'undefined' ? window : this);
