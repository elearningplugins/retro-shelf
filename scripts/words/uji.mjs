// Parses UJI Pen Characters v2 (data/ujipenchars2.txt from the UCI archive) into letter samples (case folded to 0-25) with writer numbers.
import fs from 'fs';
const lines = fs.readFileSync('data/ujipenchars2.txt', 'utf8').split('\n');
const out = [];
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(/^WORD (\S) \S*_W(\d+)-/);
  if (!m) continue;
  const ch = m[1], writer = Number(m[2]);
  const n = Number(lines[i + 1].trim().split(/\s+/)[1]);
  const strokes = [];
  for (let k = 0; k < n; k++) {
    const nums = lines[i + 2 + k].split('#')[1].trim().split(/\s+/).map(Number);
    const s = [];
    for (let j = 0; j + 1 < nums.length; j += 2) s.push({ x: nums[j], y: nums[j + 1] });
    strokes.push(s);
  }
  if (/[a-zA-Z]/.test(ch)) out.push({ label: ch.toLowerCase().charCodeAt(0) - 97, upper: ch !== ch.toLowerCase(), writer, strokes });
}
fs.writeFileSync('data/uji-letters.json', JSON.stringify(out));
const writers = new Set(out.map(o => o.writer));
console.log(out.length, 'letters from', writers.size, 'writers; per class ~', Math.round(out.length / 26));
