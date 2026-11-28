// Génère les icônes PNG de l'application (sans dépendance externe).
// Usage : node tools/make-icons.mjs
import { writeFileSync, mkdirSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
};

const mix = (a, b, t) => a + (b - a) * t;
const clamp = (x) => Math.max(0, Math.min(1, x));

// Couleur d'un point (u,v dans [0,1]) : fond sombre, anneau dégradé, 3 barres montantes.
function shade(u, v, maskable) {
  const bg = [15, 14, 26];
  let col = [...bg];
  const cx = u - 0.5, cy = v - 0.5;
  const r = Math.hypot(cx, cy);
  const scale = maskable ? 0.78 : 1; // zone sûre pour les icônes "maskable"
  const R = 0.36 * scale, W = 0.045 * scale;
  // dégradé violet -> cyan selon l'angle
  const t = (Math.atan2(cy, cx) + Math.PI) / (2 * Math.PI);
  const grad = [mix(139, 34, t), mix(92, 211, t), mix(246, 238, t)];
  if (Math.abs(r - R) < W) col = grad;
  // barres
  const bars = [
    { x: -0.14, h: 0.12 },
    { x: 0.0, h: 0.2 },
    { x: 0.14, h: 0.28 },
  ];
  for (const b of bars) {
    const bx = b.x * scale, bw = 0.045 * scale, base = 0.15 * scale, top = base - b.h * scale;
    if (Math.abs(cx - bx) < bw && cy < base && cy > top) {
      const tt = clamp((base - cy) / (0.3 * scale));
      col = [mix(250, 253, tt), mix(204, 224, tt), mix(21, 71, tt)];
    }
  }
  return col;
}

function png(size, maskable = false) {
  const ss = 3; // suréchantillonnage pour l'anticrénelage
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0;
    for (let x = 0; x < size; x++) {
      let acc = [0, 0, 0];
      for (let sy = 0; sy < ss; sy++) for (let sx = 0; sx < ss; sx++) {
        const c = shade((x + (sx + 0.5) / ss) / size, (y + (sy + 0.5) / ss) / size, maskable);
        acc = acc.map((a, i) => a + c[i]);
      }
      const o = y * (size * 4 + 1) + 1 + x * 4;
      raw[o] = acc[0] / (ss * ss); raw[o + 1] = acc[1] / (ss * ss); raw[o + 2] = acc[2] / (ss * ss); raw[o + 3] = 255;
    }
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw)),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}

const out = new URL('../app/icons/', import.meta.url);
mkdirSync(out, { recursive: true });
writeFileSync(new URL('icon-192.png', out), png(192));
writeFileSync(new URL('icon-512.png', out), png(512));
writeFileSync(new URL('icon-maskable-512.png', out), png(512, true));
writeFileSync(new URL('apple-touch-icon.png', out), png(180));
console.log('Icônes générées dans app/icons/');
