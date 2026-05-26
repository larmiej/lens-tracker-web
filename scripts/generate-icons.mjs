// Generate PWA icons matching the iOS app's spec:
// Blue gradient background + white contact lens + green/blue progress arc.
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, "..", "public", "icons");
await mkdir(OUT, { recursive: true });

const PRIMARY = "#0A7AFF";
const DEEP = "#0051D5";
const GREEN = "#34C759";

function svg(size, { maskable = false } = {}) {
  // Maskable icons need a safe zone (inner 80%). We shrink artwork to ~70% of canvas.
  const scale = maskable ? 0.7 : 0.86;
  const cx = size / 2;
  const cy = size / 2;
  const lensR = (size * scale) / 2;
  const ringR = lensR * 0.92;
  const ringW = size * 0.06;

  // 75% progress arc — start at top, sweep clockwise.
  const startAngle = -Math.PI / 2;
  const endAngle = startAngle + Math.PI * 2 * 0.75;
  const x1 = cx + ringR * Math.cos(startAngle);
  const y1 = cy + ringR * Math.sin(startAngle);
  const x2 = cx + ringR * Math.cos(endAngle);
  const y2 = cy + ringR * Math.sin(endAngle);
  const largeArc = 1;

  return `
<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="${PRIMARY}"/>
      <stop offset="100%" stop-color="${DEEP}"/>
    </linearGradient>
    <linearGradient id="arc" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${GREEN}"/>
      <stop offset="100%" stop-color="#9CECFF"/>
    </linearGradient>
  </defs>
  <rect width="${size}" height="${size}" rx="${size * 0.22}" fill="url(#bg)"/>
  <circle cx="${cx}" cy="${cy}" r="${lensR * 0.55}" fill="#ffffff" opacity="0.95"/>
  <circle cx="${cx}" cy="${cy}" r="${lensR * 0.55}" fill="none" stroke="${PRIMARY}" stroke-width="${size * 0.012}" opacity="0.25"/>
  <circle cx="${cx}" cy="${cy}" r="${ringR}" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="${ringW}"/>
  <path d="M ${x1} ${y1} A ${ringR} ${ringR} 0 ${largeArc} 1 ${x2} ${y2}" fill="none" stroke="url(#arc)" stroke-width="${ringW}" stroke-linecap="round"/>
</svg>`;
}

const targets = [
  { size: 192, name: "icon-192.png" },
  { size: 256, name: "icon-256.png" },
  { size: 384, name: "icon-384.png" },
  { size: 512, name: "icon-512.png" },
  { size: 192, name: "maskable-192.png", maskable: true },
  { size: 512, name: "maskable-512.png", maskable: true },
  { size: 180, name: "apple-touch-icon.png" },
  { size: 32, name: "favicon-32.png" },
];

for (const t of targets) {
  const buf = Buffer.from(svg(t.size, { maskable: t.maskable }));
  await sharp(buf).png().toFile(resolve(OUT, t.name));
  console.log("wrote", t.name);
}

console.log("Done generating icons in", OUT);
