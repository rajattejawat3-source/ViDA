// Peppol BIS Billing 3.0 identifiers, shared by the invoice editor (server) and the invoice checker (browser).
(function (root) {
// Peppol BIS Billing 3.0 (May 2026 release), opened on docs.peppol.eu on 9 December 2026 (docs/peppol-bis-check.md).
const PEPPOL = {
  customization: 'urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0', // PEPPOL-EN16931-R004
  profile: 'urn:fdc:peppol.eu:2017:poacc:billing:01:1.0', // cbc:ProfileID default value
  // Electronic Address Scheme (EAS) code list (rule PEPPOL-EN16931-CL008).
  eas: ['0002', '0007', '0009', '0060', '0088', '0096', '0097', '0106', '0130', '0135', '0142', '0151', '0158', '0183', '0184', '0188', '0190', '0191', '0192', '0195', '0196', '0198', '0199', '0200', '0201', '0204', '0208', '0209', '0210', '0211', '0216', '0218', '0221', '0225', '0230', '0235', '0240', '0242', '0244', '0245', '0246', '0248', '9910', '9913', '9914', '9915', '9918', '9919', '9920', '9922', '9923', '9924', '9925', '9926', '9927', '9928', '9929', '9930', '9931', '9932', '9933', '9934', '9935', '9936', '9937', '9938', '9939', '9940', '9941', '9942', '9943', '9944', '9945', '9946', '9947', '9948', '9949', '9950', '9951', '9952', '9953', '9957', '9959'],
};
const api = { PEPPOL };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PEPPOLIDS = api;
})(typeof window !== 'undefined' ? window : this);
