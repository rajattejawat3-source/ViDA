// VIES (EU Commission VAT number check) lookup, shared by the editor route and the Pro batch check. Only the VAT number is
// sent. VIES limits concurrent requests ("MS_MAX_CONCURRENT_REQ", "SERVER_BUSY"; docs/growth-plan.md, V24), so callers queue.
const { normalise, PREFIX } = require('./vatnum');
const URL_ = 'https://ec.europa.eu/taxation_customs/vies/rest-api/check-vat-number';
const clean = (v) => (typeof v === 'string' && v.trim() && v.trim() !== '---' ? v.replace(/\s*\n\s*/g, ', ').replace(/^, |, $/g, '').trim() : null);
class ViesError extends Error { constructor(msg, status) { super(msg); this.status = status; } }

// Returns { vatId, valid, name, address, requestDate } or throws ViesError (status 400 bad number, 502 VIES unavailable).
async function lookup(vatId) {
  const n = normalise(vatId), cc = n.slice(0, 2), num = n.slice(2);
  if (!PREFIX.includes(cc) || !/^[A-Z0-9+*]{2,12}$/.test(num)) throw new ViesError('Enter a VAT number that starts with a member state prefix, for example DE123456789.', 400);
  try {
    const r = await fetch(URL_, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ countryCode: cc, vatNumber: num }), signal: AbortSignal.timeout(15000) });
    const j = await r.json().catch(() => null);
    if (!r.ok || !j) throw new ViesError('VIES did not answer. Try again later, or check the number on the VIES website.', 502);
    if (j.userError && j.userError !== 'VALID' && j.userError !== 'INVALID') throw new ViesError(`VIES could not check the number now (${String(j.userError).slice(0, 40)}). Try again later.`, 502);
    return { vatId: cc + num, valid: j.valid === true, name: clean(j.name), address: clean(j.address), requestDate: typeof j.requestDate === 'string' ? j.requestDate : null };
  } catch (e) {
    if (e instanceof ViesError) throw e;
    throw new ViesError('VIES did not answer. Try again later, or check the number on the VIES website.', 502);
  }
}
module.exports = { lookup, ViesError };
