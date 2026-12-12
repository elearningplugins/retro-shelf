// Makes handwritten words from real UJI Pen letters (one writer per word), with spacing, slant, size and stroke-order changes, for training and testing the word reader.
import fs from 'fs';
const DIR = process.env.UJI_DIR || 'data';
const uji = JSON.parse(fs.readFileSync(`${DIR}/uji-letters.json`, 'utf8'));
const clean = (w) => w.trim();
const names = fs.readFileSync('/usr/share/dict/propernames', 'utf8').split('\n').map(clean).filter((w) => /^[A-Za-z]{2,10}$/.test(w));
const words = fs.readFileSync('/usr/share/dict/words', 'utf8').split('\n').map(clean).filter((w) => /^[a-z]{2,10}$/.test(w));
const byWriter = new Map();
for (const u of uji) { const key = `${u.writer}|${u.label}|${u.upper ? 1 : 0}`; if (!byWriter.has(key)) byWriter.set(key, []); byWriter.get(key).push(u); }
const ASC = new Set('bdfhklt'), DESC = new Set('gpqy');

export function rng(seed) { let s = seed % 2147483647 || 1; return () => { s = (s * 16807) % 2147483647; return s / 2147483647; }; }

/** A word's text: a name, a dictionary word or random letters, then Capitalized, lower or UPPER case. */
export function pickText(r) {
  const u = r();
  let t = u < 0.3 ? names[Math.floor(r() * names.length)] : u < 0.9 ? words[Math.floor(r() * words.length)] : Array.from({ length: 1 + Math.floor(r() * 7) }, () => String.fromCharCode(97 + Math.floor(r() * 26))).join('');
  t = t.toLowerCase();
  const c = r();
  return c < 0.5 ? t[0].toUpperCase() + t.slice(1) : c < 0.85 ? t : t.toUpperCase();
}

/** Strokes for a text written by one writer (from the allowed range), or null when that writer lacks a letter. */
export function writeWord(text, r, writers, aug = true) {
  const writer = writers[Math.floor(r() * writers.length)];
  const jr = (a, b) => (aug ? a + (b - a) * r() : (a + b) / 2);
  const strokes = [], later = [];
  const gapBase = aug ? jr(-0.08, 0.4) : 0.2;
  let x = 0;
  for (const ch of text) {
    const low = ch.toLowerCase(), upper = ch !== low;
    const pool = byWriter.get(`${writer}|${low.charCodeAt(0) - 97}|${upper ? 1 : 0}`);
    if (!pool) return null;
    const s = pool[Math.floor(r() * pool.length)];
    const pts = s.strokes.flat();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const p of pts) { x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); }
    let top, bottom;
    if (upper || ASC.has(low)) { top = -1; bottom = 0; } else if (DESC.has(low)) { top = -0.55; bottom = 0.4; } else if (low === 'j') { top = -0.8; bottom = 0.4; } else if (low === 'i') { top = -0.8; bottom = 0; } else { top = -0.55; bottom = 0; }
    const size = jr(0.9, 1.1), base = jr(-0.05, 0.05);
    const k = ((bottom - top) * size) / Math.max(1e-6, y1 - y0);
    const w = (x1 - x0) * k;
    for (const st of s.strokes) {
      const mapped = st.map((p) => ({ x: x + (p.x - x0) * k, y: base + top * size + (p.y - y0) * k }));
      const sh = Math.max(...st.map((p) => p.y)) - Math.min(...st.map((p) => p.y));
      // Dots on i and j are sometimes added after the whole word, as people often do.
      if (aug && (low === 'i' || low === 'j') && sh * k < 0.2 && r() < 0.3) later.push(mapped); else strokes.push(mapped);
    }
    x += w + gapBase + jr(-0.06, 0.06);
  }
  strokes.push(...later);
  if (!aug) return strokes;
  const shear = jr(-0.35, 0.25), rot = jr(-0.1, 0.1), sy = jr(0.9, 1.1), c = Math.cos(rot), sn = Math.sin(rot), jit = jr(0, 0.015);
  return strokes.map((st) => st.map((p) => { const xx = p.x - p.y * shear, yy = p.y * sy; return { x: xx * c - yy * sn + jr(-jit, jit), y: xx * sn + yy * c + jr(-jit, jit) }; }));
}

export const label = (text) => [...text.toLowerCase()].map((ch) => ch.charCodeAt(0) - 97);
export const TRAIN_WRITERS = Array.from({ length: 50 }, (_, i) => i + 1);
export const TEST_WRITERS = Array.from({ length: 10 }, (_, i) => i + 51);
