// Genera las tapas ilustradas (SVG) de los libros de demostración.
// Uso:  node scripts/generar-tapas.mjs
// Lee src/data/libros.json y escribe public/covers/<id>.svg
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const books = JSON.parse(readFileSync(new URL('../src/data/libros.json', import.meta.url), 'utf8'));
const outDir = new URL('../public/covers/', import.meta.url);
mkdirSync(outDir, { recursive: true });

const W = 600;
const H = 800;
const FONT = "'Arial Narrow', 'Helvetica Neue', Arial, sans-serif";

// [fondo, figura, acento]
const PALETTES = [
  ['#b9b5ad', '#111110', '#ff4f00'],
  ['#c4532d', '#ece8df', '#111110'],
  ['#ece8df', '#111110', '#ff4f00'],
  ['#111110', '#ece8df', '#ffd23f'],
  ['#1f3a5f', '#ece8df', '#ff4f00'],
  ['#ff4f00', '#111110', '#ece8df'],
  ['#8fa58a', '#111110', '#ece8df'],
  ['#2f4a3a', '#ece8df', '#e8b04a'],
  ['#a86f3d', '#f3e9dc', '#111110'],
  ['#e9cfc3', '#111110', '#8a3b2a'],
  ['#7a2e22', '#ece8df', '#e9cfc3'],
  ['#f6f4ef', '#111110', '#2b59c3'],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function wrap(text, max = 13) {
  const lines = [];
  let line = '';
  for (const word of text.toUpperCase().split(' ')) {
    if (line && (line + ' ' + word).length > max) {
      lines.push(line);
      line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) lines.push(line);
  return lines;
}

// Composiciones: área de dibujo aprox. x 60–540, y 260–660
const ART = [
  // 0 · Arcos en serie
  (f, a) =>
    [0, 1, 2, 3]
      .map((i) => {
        const x = 70 + i * 118;
        return `<path d="M${x} 640 V470 a52 52 0 0 1 104 0 V640" fill="none" stroke="${f}" stroke-width="10"/>`;
      })
      .join('') + `<rect x="306" y="470" width="104" height="170" fill="${a}"/>`,
  // 1 · Grilla porosa
  (f, a) => {
    let s = '';
    for (let r = 0; r < 5; r++)
      for (let c = 0; c < 6; c++) {
        const filled = (r * 7 + c * 3) % 5 !== 0;
        const x = 66 + c * 80;
        const y = 270 + r * 78;
        s += filled
          ? `<rect x="${x}" y="${y}" width="66" height="64" fill="${f}"/>`
          : `<rect x="${x + 4}" y="${y + 4}" width="58" height="56" fill="none" stroke="${a}" stroke-width="6"/>`;
      }
    return s;
  },
  // 2 · Umbral: puerta y escalones
  (f, a) =>
    `<rect x="190" y="250" width="220" height="330" fill="${f}"/>` +
    `<rect x="232" y="292" width="136" height="288" fill="${a}"/>` +
    [0, 1, 2].map((i) => `<rect x="${150 - i * 40}" y="${580 + i * 28}" width="${300 + i * 80}" height="28" fill="${f}" opacity="${1 - i * 0.25}"/>`).join(''),
  // 3 · Diagrama solar
  (f, a) =>
    `<circle cx="300" cy="470" r="96" fill="${a}"/>` +
    Array.from({ length: 12 }, (_, i) => {
      const ang = (Math.PI / 11) * i + Math.PI;
      const x1 = 300 + Math.cos(ang) * 125;
      const y1 = 470 + Math.sin(ang) * 125;
      const x2 = 300 + Math.cos(ang) * 210;
      const y2 = 470 + Math.sin(ang) * 210;
      return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${f}" stroke-width="6"/>`;
    }).join('') +
    `<rect x="40" y="470" width="520" height="190" fill="${PALETTES[3][0]}"/>` +
    `<line x1="40" y1="470" x2="560" y2="470" stroke="${f}" stroke-width="6"/>`,
  // 4 · Casa sobre pilotes y río
  (f, a) =>
    `<path d="M150 420 L300 300 L450 420 Z" fill="${a}"/>` +
    `<rect x="170" y="420" width="260" height="120" fill="${f}"/>` +
    [190, 260, 340, 410].map((x) => `<rect x="${x}" y="540" width="12" height="70" fill="${f}"/>`).join('') +
    [600, 630, 660].map((y, i) => `<path d="M60 ${y} q40 -18 80 0 t80 0 t80 0 t80 0 t80 0 t80 0" fill="none" stroke="${f}" stroke-width="5" opacity="${1 - i * 0.3}"/>`).join(''),
  // 5 · Detalle de encuentro
  (f, a) =>
    `<rect x="110" y="300" width="380" height="110" fill="${f}"/>` +
    `<rect x="245" y="410" width="110" height="250" fill="${f}"/>` +
    `<rect x="215" y="380" width="170" height="60" fill="none" stroke="${a}" stroke-width="8"/>` +
    [250, 300, 350].map((x) => `<circle cx="${x}" cy="410" r="11" fill="${a}"/>`).join(''),
  // 6 · Planta de vivienda
  (f, a) =>
    `<g fill="none" stroke="${f}" stroke-width="8">` +
    `<rect x="80" y="270" width="440" height="380"/>` +
    `<path d="M80 470 H260 M260 270 V560 M260 560 H520 M390 270 V430 M390 430 H520"/>` +
    `</g>` +
    `<rect x="268" y="278" width="114" height="274" fill="${a}" opacity="0.9"/>` +
    `<path d="M150 470 a60 60 0 0 1 60 -60" fill="none" stroke="${f}" stroke-width="4"/>`,
  // 7 · Curvas de nivel
  (f, a) =>
    Array.from({ length: 7 }, (_, i) => {
      const rx = 60 + i * 34;
      const ry = 40 + i * 24;
      return `<ellipse cx="${320 - i * 6}" cy="${470 + i * 4}" rx="${rx}" ry="${ry}" fill="none" stroke="${i === 2 ? a : f}" stroke-width="${i === 2 ? 9 : 5}"/>`;
    }).join(''),
  // 8 · Tablas y vetas
  (f, a) =>
    Array.from({ length: 6 }, (_, i) => {
      const y = 270 + i * 66;
      const off = (i % 2) * 60;
      return (
        `<rect x="${60 + off}" y="${y}" width="${420 - off / 2}" height="54" fill="${f}"/>` +
        `<path d="M${90 + off} ${y + 27} q60 -16 120 0 t120 0" fill="none" stroke="${a}" stroke-width="3" opacity="0.7"/>`
      );
    }).join(''),
  // 9 · Lámpara y ventana
  (f, a) =>
    `<path d="M120 650 V420 a120 120 0 0 1 240 0 V650 Z" fill="${f}"/>` +
    `<line x1="440" y1="250" x2="440" y2="400" stroke="${a}" stroke-width="5"/>` +
    `<circle cx="440" cy="440" r="48" fill="${a}"/>` +
    `<rect x="380" y="600" width="140" height="50" fill="${a}" opacity="0.6"/>`,
  // 10 · Muro de ladrillos
  (f, a) => {
    let s = '';
    for (let r = 0; r < 9; r++) {
      const off = r % 2 ? -50 : 0;
      for (let c = 0; c < 6; c++) {
        const x = 60 + off + c * 100;
        const fill = (r + c) % 7 === 3 ? a : f;
        s += `<rect x="${x}" y="${270 + r * 44}" width="92" height="36" fill="${fill}"/>`;
      }
    }
    return `<clipPath id="wall"><rect x="60" y="270" width="480" height="390"/></clipPath><g clip-path="url(#wall)">${s}</g>`;
  },
  // 11 · Axonometría
  (f, a) =>
    `<g fill="none" stroke="${f}" stroke-width="6" stroke-linejoin="round">` +
    `<path d="M300 280 L470 370 L300 460 L130 370 Z"/>` +
    `<path d="M130 370 V560 L300 650 L470 560 V370 M300 460 V650"/>` +
    `</g>` +
    `<path d="M300 460 L470 370 V560 L300 650 Z" fill="${a}"/>`,
];

for (const [i, book] of books.entries()) {
  const [bg, fg, ac] = PALETTES[i % PALETTES.length];
  const lines = wrap(book.title);
  const titleSize = lines.length > 2 ? 52 : 60;
  const title = lines
    .map((l, n) => `<text x="56" y="${120 + n * titleSize * 0.95}" font-size="${titleSize}">${esc(l)}</text>`)
    .join('');

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${bg}"/>
<rect x="0" y="0" width="18" height="${H}" fill="${fg}" opacity="0.12"/>
<g font-family="${FONT}" fill="${fg}">
<text x="56" y="62" font-size="15" font-weight="700" letter-spacing="3" opacity="0.75">${esc(book.category.toUpperCase())}</text>
<g font-weight="800" letter-spacing="-1">${title}</g>
${ART[i % ART.length](fg, ac)}
<text x="56" y="740" font-size="24" font-weight="400" font-style="italic">${esc(book.author)}</text>
<line x1="56" y1="700" x2="544" y2="700" stroke="${fg}" stroke-width="2" opacity="0.5"/>
</g>
</svg>
`;
  writeFileSync(new URL(`${book.id}.svg`, outDir), svg);
}

console.log(`${books.length} tapas generadas en public/covers/`);
