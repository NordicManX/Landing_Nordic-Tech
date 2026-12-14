// Gera os arquivos da logo (SVG + PNG em alta resolução) na pasta /brand.
// Uso: node scripts/build-logo.mjs
import sharp from "sharp";
import { mkdirSync, writeFileSync } from "node:fs";

const out = "brand";
mkdirSync(out, { recursive: true });

const defs = (id) => `
  <defs>
    <linearGradient id="${id}" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
      <stop stop-color="#7dd3fc"/><stop offset="1" stop-color="#6366f1"/>
    </linearGradient>
  </defs>`;

const mark = (id) => `
  <path d="M24 3 42 13.5v21L24 45 6 34.5v-21L24 3Z" stroke="url(#${id})" stroke-width="2.5" stroke-linejoin="round" fill="none"/>
  <path d="M16 33V15l16 18V15" stroke="url(#${id})" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;

// Somente o ícone (quadrado)
const icon = ({ bg } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
  ${defs("g")}
  ${bg ? `<rect width="48" height="48" fill="${bg}"/>` : ""}
  ${mark("g")}
</svg>`;

// Logo horizontal (ícone + "Nordic Tech")
const full = ({ text, bg } = {}) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-8 -8 304 64" width="304" height="64">
  <defs>
    <linearGradient id="g" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
      <stop stop-color="#7dd3fc"/><stop offset="1" stop-color="#6366f1"/>
    </linearGradient>
    <linearGradient id="t" x1="150" y1="0" x2="280" y2="0" gradientUnits="userSpaceOnUse">
      <stop stop-color="#7dd3fc"/><stop offset="1" stop-color="#818cf8"/>
    </linearGradient>
  </defs>
  ${bg ? `<rect x="-8" y="-8" width="304" height="64" fill="${bg}"/>` : ""}
  ${mark("g")}
  <text x="60" y="34" font-family="'Segoe UI','Arial',sans-serif" font-weight="700" font-size="30" letter-spacing="-0.5" fill="${text}">Nordic <tspan fill="url(#t)">Tech</tspan></text>
</svg>`;

const files = {
  "logo-icon.svg": icon(),
  "logo-horizontal-dark-bg.svg": full({ text: "#ffffff" }),
  "logo-horizontal-light-bg.svg": full({ text: "#0a1224" }),
};
for (const [name, svg] of Object.entries(files)) writeFileSync(`${out}/${name}`, svg);

const png = async (svg, name, width) =>
  sharp(Buffer.from(svg), { density: 600 })
    .resize({ width })
    .png()
    .toFile(`${out}/${name}`);

await png(icon(), "logo-icon-4096.png", 4096); // fundo transparente
await png(icon({ bg: "#060b16" }), "logo-icon-dark-4096.png", 4096);
await png(full({ text: "#ffffff" }), "logo-horizontal-dark-bg-4096.png", 4096); // transparente, texto branco
await png(full({ text: "#0a1224" }), "logo-horizontal-light-bg-4096.png", 4096); // transparente, texto escuro
await png(full({ text: "#ffffff", bg: "#060b16" }), "logo-horizontal-with-bg-4096.png", 4096);
console.log("ok");
