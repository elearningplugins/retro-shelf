// Packs trained weights into words-model.json for digits.js: float32 in training order, base64.
import fs from 'fs';
const b = fs.readFileSync(process.argv[2] || 'best.bin');
fs.writeFileSync('../../words-model.json', JSON.stringify({ layers: [[8, 40], [80, 56]], classes: 27, step: 0.22, weights: b.toString('base64') }));
