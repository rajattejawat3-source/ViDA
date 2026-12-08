// VAT identification numbers: an offline FORMAT check only. It says nothing about whether the number is registered;
// only VIES (or the national tax administration) can confirm that. Works in Node and in the browser (window.VATNUM).
(function (root) {
  // Prefixes of the 27 member states (Greece uses EL) and Northern Ireland (XI), as VIES lists them.
  const PREFIX = ['XI', 'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'EL', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE'];
  // Formats per prefix: { re, text, check }. Source: VIES FAQ Q11 table (European Commission), opened by Research and
  // independently by Growth, all 28 rows cleared (docs/vat-number-formats-verified.md, records VF-xx). text is the format
  // as written there; in it 9 = digit, X = letter or digit, S = letter, digit, + or *, L = letter.
  const FORMATS = {
    AT: { re: /^ATU[0-9]{8}$/, text: 'ATU99999999', check: 'VF-AT' },
    BE: { re: /^BE[01][0-9]{9}$/, text: 'BE0999999999 / BE1999999999', check: 'VF-BE' },
    BG: { re: /^BG[0-9]{9,10}$/, text: 'BG999999999 or BG9999999999', check: 'VF-BG' },
    HR: { re: /^HR[0-9]{11}$/, text: 'HR99999999999', check: 'VF-HR' },
    CY: { re: /^CY[0-9]{8}[A-Z]$/, text: 'CY99999999L', check: 'VF-CY' },
    CZ: { re: /^CZ[0-9]{8,10}$/, text: 'CZ99999999 or CZ999999999 or CZ9999999999', check: 'VF-CZ' },
    DK: { re: /^DK[0-9]{8}$/, text: 'DK99 99 99 99', check: 'VF-DK' },
    EE: { re: /^EE[0-9]{9}$/, text: 'EE999999999', check: 'VF-EE' },
    FI: { re: /^FI[0-9]{8}$/, text: 'FI99999999', check: 'VF-FI' },
    FR: { re: /^FR[0-9A-Z]{2}[0-9]{9}$/, text: 'FRXX 999999999', check: 'VF-FR' },
    DE: { re: /^DE[0-9]{9}$/, text: 'DE999999999', check: 'VF-DE' },
    EL: { re: /^EL[0-9]{9}$/, text: 'EL999999999', check: 'VF-EL' },
    HU: { re: /^HU[0-9]{8}$/, text: 'HU99999999', check: 'VF-HU' },
    IE: { re: /^IE(?:[0-9][0-9A-Z+*][0-9]{5}[A-Z]|[0-9]{7}[A-Z]{2})$/, text: 'IE9S99999L / IE9999999LL', check: 'VF-IE' },
    IT: { re: /^IT[0-9]{11}$/, text: 'IT99999999999', check: 'VF-IT' },
    LV: { re: /^LV[0-9]{11}$/, text: 'LV99999999999', check: 'VF-LV' },
    LT: { re: /^LT(?:[0-9]{9}|[0-9]{12})$/, text: 'LT999999999 or LT999999999999', check: 'VF-LT' },
    LU: { re: /^LU[0-9]{8}$/, text: 'LU99999999', check: 'VF-LU' },
    MT: { re: /^MT[0-9]{8}$/, text: 'MT99999999', check: 'VF-MT' },
    NL: { re: /^NL[0-9A-Z+*]{12}$/, text: 'NLSSSSSSSSSSSS', check: 'VF-NL' },
    PL: { re: /^PL[0-9]{10}$/, text: 'PL9999999999', check: 'VF-PL' },
    PT: { re: /^PT[0-9]{9}$/, text: 'PT999999999', check: 'VF-PT' },
    RO: { re: /^RO[0-9]{2,10}$/, text: 'RO999999999 (the source also says: 1 block of minimum 2 digits and maximum 10 digits)', check: 'VF-RO' },
    SK: { re: /^SK[0-9]{10}$/, text: 'SK9999999999', check: 'VF-SK' },
    SI: { re: /^SI[0-9]{8}$/, text: 'SI99999999', check: 'VF-SI' },
    ES: { re: /^ES(?:[A-Z][0-9]{7}[0-9A-Z]|[0-9]{8}[A-Z])$/, text: 'ESX9999999X', check: 'VF-ES' },
    SE: { re: /^SE[0-9]{12}$/, text: 'SE999999999999', check: 'VF-SE' },
    XI: { re: /^XI(?:[0-9]{9}|[0-9]{12}|GD[0-9]{3}|HA[0-9]{3})$/, text: 'XI999 9999 99 or XI999 9999 99 999 or XIGD999 or XIHA999', check: 'VF-XI' },
  };
  const LEGEND = '9 = digit, X = letter or digit, S = letter, digit, + or *, L = letter';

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
    if (!PREFIX.includes(p)) return { ...base, status: 'invalid', message: `it does not start with the prefix of a member state or Northern Ireland (for example DE, FR, EL or XI).` };
    if (!/^[A-Z0-9+*]+$/.test(n.slice(2)) || n.length < 4) return { ...base, prefix: p, status: 'invalid', message: 'after the prefix it can contain only letters, digits, + and *.' };
    const f = FORMATS[p];
    if (!f) return { ...base, prefix: p, status: 'unchecked', message: `the format for ${p} is not yet checked, so only the prefix was checked. Check the number in VIES.` };
    if (!f.re.test(n)) return { ...base, prefix: p, status: 'invalid', message: `it does not match the format for ${p}: ${f.text} (${LEGEND}).` };
    return { ...base, prefix: p, status: 'ok', message: `the format is right for ${p}. That does not show the number is registered: check it in VIES.` };
  }

  const api = { checkVatId, normalise, PREFIX, FORMATS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.VATNUM = api;
})(typeof window !== 'undefined' ? window : this);
