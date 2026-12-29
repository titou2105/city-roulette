// Dessine les icônes de l'app (US-2.3) : un dé penché, face cinq, dans l'accent du thème.
// À relancer après un changement d'accent : npm run icons. Aucune dépendance : Node seul.
import { writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';

import { themes } from '../src/theme/theme.ts';

type Color = [red: number, green: number, blue: number];
/** Couleur du point, ou null s'il est transparent. */
type Painter = (x: number, y: number) => Color | null;

const ACCENT = hexToRgb(themes.light.colors.accent);
const WHITE: Color = [255, 255, 255];
const TILT = (-12 * Math.PI) / 180;
// Chaque pixel est la moyenne de 4 × 4 points : les bords sont lisses.
const SAMPLES = 4;

function hexToRgb(hex: string): Color {
  return [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16)) as Color;
}

/** Quelle partie du dé se trouve en ce point ? Repère : l'image va de -0,5 à 0,5, dé au centre. */
function diePartAt(x: number, y: number, dieSize: number): 'body' | 'pip' | null {
  // On tourne le point plutôt que le dé, puis on ramène le dé à une taille de 1.
  const u = (x * Math.cos(TILT) + y * Math.sin(TILT)) / dieSize;
  const v = (y * Math.cos(TILT) - x * Math.sin(TILT)) / dieSize;

  const cornerRadius = 0.22;
  const dx = Math.max(Math.abs(u) - (0.5 - cornerRadius), 0);
  const dy = Math.max(Math.abs(v) - (0.5 - cornerRadius), 0);
  if (Math.hypot(dx, dy) > cornerRadius) return null;

  const pipRadius = 0.095;
  const isCenterPip = Math.hypot(u, v) < pipRadius;
  const isCornerPip = Math.hypot(Math.abs(u) - 0.25, Math.abs(v) - 0.25) < pipRadius;
  return isCenterPip || isCornerPip ? 'pip' : 'body';
}

/** Dé blanc ; `background` = null laisse le fond et les points transparents. */
function die(dieSize: number, background: Color | null, pips: Color | null = ACCENT): Painter {
  return (x, y) => {
    const part = diePartAt(x, y, dieSize);
    if (part === 'body') return WHITE;
    return part === 'pip' ? pips : background;
  };
}

function render(size: number, paint: Painter): Buffer {
  const pixels = Buffer.alloc(size * size * 4);
  for (let row = 0; row < size; row++) {
    for (let column = 0; column < size; column++) {
      const sum = [0, 0, 0];
      let covered = 0;
      for (let sample = 0; sample < SAMPLES * SAMPLES; sample++) {
        const x = (column + ((sample % SAMPLES) + 0.5) / SAMPLES) / size - 0.5;
        const y = (row + (Math.floor(sample / SAMPLES) + 0.5) / SAMPLES) / size - 0.5;
        const color = paint(x, y);
        if (!color) continue;
        covered++;
        color.forEach((channel, index) => (sum[index] += channel));
      }
      if (covered === 0) continue;
      const offset = (row * size + column) * 4;
      sum.forEach((total, index) => (pixels[offset + index] = Math.round(total / covered)));
      pixels[offset + 3] = Math.round((255 * covered) / (SAMPLES * SAMPLES));
    }
  }
  return pixels;
}

function crc32(data: Buffer): number {
  let crc = ~0;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
  }
  return ~crc >>> 0;
}

function pngChunk(type: string, data: Buffer): Buffer {
  const body = Buffer.concat([Buffer.from(type), data]);
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4);
  checksum.writeUInt32BE(crc32(body));
  return Buffer.concat([length, body, checksum]);
}

function encodePng(size: number, pixels: Buffer): Buffer {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(size, 0);
  header.writeUInt32BE(size, 4);
  header.set([8, 6], 8); // 8 bits par couleur, rouge-vert-bleu-transparence
  // Chaque ligne commence par un octet « filtre » : 0 = aucun.
  const rowLength = size * 4;
  const lines = Array.from({ length: size }, (_, row) =>
    Buffer.concat([Buffer.from([0]), pixels.subarray(row * rowLength, (row + 1) * rowLength)]),
  );
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', header),
    pngChunk('IDAT', deflateSync(Buffer.concat(lines), { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

const ICONS: Record<string, { size: number; paint: Painter }> = {
  'icon.png': { size: 1024, paint: die(0.56, ACCENT) },
  'favicon.png': { size: 48, paint: die(0.72, ACCENT) },
  'logo.png': { size: 256, paint: die(0.6, ACCENT) },
  'splash-icon.png': { size: 512, paint: die(0.8, null) },
  // Android recadre l'icône (rond, carré arrondi…) : le dé reste dans la zone centrale garantie.
  'android-icon-foreground.png': { size: 512, paint: die(0.42, null) },
  // Icône à thème : Android la recolore, d'où des points percés plutôt que colorés.
  'android-icon-monochrome.png': { size: 432, paint: die(0.42, null, null) },
};

for (const [name, { size, paint }] of Object.entries(ICONS)) {
  writeFileSync(new URL(`../assets/images/${name}`, import.meta.url), encodePng(size, render(size, paint)));
  console.log(`✓ assets/images/${name}`);
}
