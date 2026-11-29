// Self-hosted fonts (owner decision D6): the latin subset of the weights the guide uses, from the pinned
// @fontsource packages. The login version serves copies from public/fonts/ (see the "fonts:start" block in
// public/styles.css); the static build inlines them as data: URIs, so no page asks a third party for a font.
const fs = require('node:fs');
const path = require('node:path');

const LATIN = 'U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD';
const FONTS = [
  ['Inter', 'inter', [400, 500, 600, 700]],
  ['Space Grotesk', 'space-grotesk', [500, 700]],
  ['IBM Plex Mono', 'ibm-plex-mono', [500, 600]],
].flatMap(([family, pkg, weights]) => weights.map((weight) => ({ family, pkg, weight, file: `${pkg}-latin-${weight}-normal.woff2` })));

const packageFile = (f) => path.join(path.dirname(require.resolve(`@fontsource/${f.pkg}/package.json`)), 'files', f.file);
const fontFace = (f, src) => `@font-face { font-family: "${f.family}"; font-style: normal; font-weight: ${f.weight}; font-display: swap; src: url(${src}) format("woff2"); unicode-range: ${LATIN}; }`;
// For the static build: every face with its file inlined.
const inlineFontCss = () => FONTS.map((f) => fontFace(f, `data:font/woff2;base64,${fs.readFileSync(packageFile(f)).toString('base64')}`)).join('\n');

module.exports = { FONTS, LATIN, packageFile, fontFace, inlineFontCss };
