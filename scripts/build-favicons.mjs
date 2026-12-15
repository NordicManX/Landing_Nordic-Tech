// Gera os ícones da aba do navegador (favicon) em src/app.
// Uso: node scripts/build-favicons.mjs
import sharp from "sharp";
import { writeFileSync } from "node:fs";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="48" height="48">
  <defs>
    <linearGradient id="g" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
      <stop stop-color="#7dd3fc"/><stop offset="1" stop-color="#6366f1"/>
    </linearGradient>
  </defs>
  <rect width="48" height="48" rx="11" fill="#060b16"/>
  <path d="M24 5 40 14.2v19.6L24 43 8 33.8V14.2L24 5Z" stroke="url(#g)" stroke-width="3" stroke-linejoin="round" fill="none"/>
  <path d="M17 32V16l14 16V16" stroke="url(#g)" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
</svg>`;

writeFileSync("src/app/icon.svg", svg);

const png = (size) => sharp(Buffer.from(svg), { density: 1200 }).resize(size, size).png().toBuffer();

writeFileSync("src/app/icon.png", await png(512));
writeFileSync("src/app/apple-icon.png", await png(180));

// favicon.ico com PNGs embutidos (16, 32 e 48 px)
const sizes = [16, 32, 48];
const images = await Promise.all(sizes.map(png));
const header = Buffer.alloc(6);
header.writeUInt16LE(0, 0);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(sizes.length, 4);
let offset = 6 + 16 * sizes.length;
const entries = images.map((img, i) => {
  const e = Buffer.alloc(16);
  e.writeUInt8(sizes[i], 0);
  e.writeUInt8(sizes[i], 1);
  e.writeUInt16LE(1, 4);
  e.writeUInt16LE(32, 6);
  e.writeUInt32LE(img.length, 8);
  e.writeUInt32LE(offset, 12);
  offset += img.length;
  return e;
});
writeFileSync("src/app/favicon.ico", Buffer.concat([header, ...entries, ...images]));
console.log("ok");
