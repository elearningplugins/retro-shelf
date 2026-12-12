// Word reader from the pen trace: TAP's point features (position, first and second differences, pen up/down) into two two-way LSTM layers with time pooling, trained with CTC as in the Keras handwriting example.
export const NF = 8, H1 = 40, H2 = 56, K = 27, BLANK = 26;
export const SIZES = {};
for (const [name, inp, hid] of [['a', NF, H1], ['b', 2 * H1, H2]]) for (const d of ['f', 'r']) { SIZES[`${name}${d}x`] = 4 * hid * inp; SIZES[`${name}${d}h`] = 4 * hid * hid; SIZES[`${name}${d}b`] = 4 * hid; }
SIZES.ow = K * 2 * H2; SIZES.ob = K;
export const OFF = {};
export let NPARAM = 0;
for (const [k, n] of Object.entries(SIZES)) { OFF[k] = NPARAM; NPARAM += n; }
const sub = (P, k) => P.subarray(OFF[k], OFF[k] + SIZES[k]);

/** Turns strokes into per-point features: resampled evenly, centred on the ink and scaled by its vertical spread so tiny and large writing look alike. */
export function features(strokes, step = 0.12) {
  let len = 0, sx = 0, sy = 0, syy = 0;
  for (const st of strokes) for (let i = 1; i < st.length; i++) { const a = st[i - 1], b = st[i]; const l = Math.hypot(b.x - a.x, b.y - a.y); len += l; sx += (a.x + b.x) * l / 2; sy += (a.y + b.y) * l / 2; syy += (a.y * a.y + b.y * b.y + a.y * b.y) * l / 3; }
  const pts = strokes.flat();
  if (!pts.length) return null;
  let cx, cy, sd;
  if (len > 0) { cx = sx / len; cy = sy / len; sd = Math.sqrt(Math.max(1e-12, syy / len - cy * cy)); } else { cx = pts[0].x; cy = pts[0].y; sd = 1; }
  // A flat word (all dashes) has almost no vertical spread, so its width keeps the scale sensible.
  const xs = pts.map((p) => p.x), width = Math.max(...xs) - Math.min(...xs);
  sd = Math.max(sd, width / 40, 1e-6);
  const seq = [];
  for (const st of strokes) {
    const n = st.map((p) => ({ x: (p.x - cx) / sd, y: (p.y - cy) / sd }));
    const out = [n[0]];
    let carry = 0;
    for (let i = 1; i < n.length; i++) {
      const a = n[i - 1], b = n[i]; const l = Math.hypot(b.x - a.x, b.y - a.y); if (!l) continue;
      let d = step - carry;
      while (d <= l) { out.push({ x: a.x + (b.x - a.x) * d / l, y: a.y + (b.y - a.y) * d / l }); d += step; }
      carry = l - (d - step);
    }
    if (n.length > 1) { const last = n[n.length - 1], prev = out[out.length - 1]; if (Math.hypot(last.x - prev.x, last.y - prev.y) > step * 0.3) out.push(last); }
    out.forEach((p, i) => seq.push([p.x, p.y, i === out.length - 1 ? 1 : 0]));
  }
  const T = seq.length, f = new Float32Array(T * NF);
  for (let t = 0; t < T; t++) {
    const p = seq[t], p1 = seq[Math.min(T - 1, t + 1)], p2 = seq[Math.min(T - 1, t + 2)];
    f.set([p[0], p[1], p1[0] - p[0], p1[1] - p[1], p2[0] - p[0], p2[1] - p[1], 1 - p[2], p[2]], t * NF);
  }
  return { f, T };
}

const sig = (v) => 1 / (1 + Math.exp(-v));
/** One direction of an LSTM over x [T x inp]; returns the cache for the backward pass, with outputs in h (row t+1 is the output at step t). */
function lstmDir(P, pre, x, T, inp, hid, reverse) {
  const wx = sub(P, pre + 'x'), wh = sub(P, pre + 'h'), b = sub(P, pre + 'b');
  const h = new Float32Array((T + 1) * hid), c = new Float32Array((T + 1) * hid), g = new Float32Array(T * 4 * hid);
  for (let s = 0; s < T; s++) {
    const t = reverse ? T - 1 - s : s; const hp = s * hid; const gg = g.subarray(s * 4 * hid, (s + 1) * 4 * hid);
    for (let j = 0; j < 4 * hid; j++) { let v = b[j]; const xr = j * inp, hr = j * hid, xo = t * inp; for (let i = 0; i < inp; i++) v += wx[xr + i] * x[xo + i]; for (let i = 0; i < hid; i++) v += wh[hr + i] * h[hp + i]; gg[j] = v; }
    for (let j = 0; j < hid; j++) {
      const ig = sig(gg[j]), fg = sig(gg[hid + j]), cg = Math.tanh(gg[2 * hid + j]), og = sig(gg[3 * hid + j]);
      gg[j] = ig; gg[hid + j] = fg; gg[2 * hid + j] = cg; gg[3 * hid + j] = og;
      const cn = fg * c[hp + j] + ig * cg; c[hp + hid + j] = cn; h[hp + hid + j] = og * Math.tanh(cn);
    }
  }
  return { h, c, g, T, inp, hid, reverse, x, pre };
}
function lstmDirBack(P, G, L, dh, dx) {
  const { h, c, g, T, inp, hid, reverse, x, pre } = L;
  const wx = sub(P, pre + 'x'), wh = sub(P, pre + 'h'), gwx = sub(G, pre + 'x'), gwh = sub(G, pre + 'h'), gb = sub(G, pre + 'b');
  const dc = new Float32Array(hid), dz = new Float32Array(4 * hid);
  for (let s = T - 1; s >= 0; s--) {
    const t = reverse ? T - 1 - s : s; const hp = s * hid; const gg = g.subarray(s * 4 * hid, (s + 1) * 4 * hid);
    for (let j = 0; j < hid; j++) {
      const ig = gg[j], fg = gg[hid + j], cg = gg[2 * hid + j], og = gg[3 * hid + j], tc = Math.tanh(c[hp + hid + j]);
      const dhv = dh[hp + hid + j], dcv = dc[j] + dhv * og * (1 - tc * tc);
      dz[3 * hid + j] = dhv * tc * og * (1 - og); dz[j] = dcv * cg * ig * (1 - ig); dz[hid + j] = dcv * c[hp + j] * fg * (1 - fg); dz[2 * hid + j] = dcv * ig * (1 - cg * cg);
      dc[j] = dcv * fg;
    }
    for (let j = 0; j < 4 * hid; j++) {
      const v = dz[j]; if (v === 0) continue; gb[j] += v; const xr = j * inp, hr = j * hid, xo = t * inp;
      for (let i = 0; i < inp; i++) { gwx[xr + i] += v * x[xo + i]; if (dx) dx[xo + i] += v * wx[xr + i]; }
      for (let i = 0; i < hid; i++) { gwh[hr + i] += v * h[hp + i]; dh[hp + i] += v * wh[hr + i]; }
    }
  }
}
/** Two-way LSTM layer: output [T x 2hid], forward half first. */
function biLstm(P, name, x, T, inp, hid) {
  const F = lstmDir(P, name + 'f', x, T, inp, hid, false), R = lstmDir(P, name + 'r', x, T, inp, hid, true);
  const y = new Float32Array(T * 2 * hid);
  for (let t = 0; t < T; t++) for (let i = 0; i < hid; i++) { y[t * 2 * hid + i] = F.h[(t + 1) * hid + i]; y[t * 2 * hid + hid + i] = R.h[(T - t) * hid + i]; }
  return { F, R, y, T, hid };
}
function biLstmBack(P, G, L, dy, dx) {
  const { F, R, T, hid } = L; const dhF = new Float32Array((T + 1) * hid), dhR = new Float32Array((T + 1) * hid);
  for (let t = 0; t < T; t++) for (let i = 0; i < hid; i++) { dhF[(t + 1) * hid + i] = dy[t * 2 * hid + i]; dhR[(T - t) * hid + i] = dy[t * 2 * hid + hid + i]; }
  lstmDirBack(P, G, F, dhF, dx); lstmDirBack(P, G, R, dhR, dx);
}
/** Averages neighbouring time steps in pairs (the last one alone when T is odd). */
function pool(y, T, w) { const T2 = Math.ceil(T / 2), o = new Float32Array(T2 * w); for (let t = 0; t < T2; t++) { const a = 2 * t, b = Math.min(T - 1, 2 * t + 1), k = a === b ? 1 : 0.5; for (let i = 0; i < w; i++) o[t * w + i] = (y[a * w + i] + (a === b ? 0 : y[b * w + i])) * k; } return { o, T2 }; }
function poolBack(d, T, w) { const T2 = Math.ceil(T / 2), dy = new Float32Array(T * w); for (let t = 0; t < T2; t++) { const a = 2 * t, b = Math.min(T - 1, 2 * t + 1); if (a === b) { for (let i = 0; i < w; i++) dy[a * w + i] = d[t * w + i]; } else for (let i = 0; i < w; i++) { dy[a * w + i] = d[t * w + i] * 0.5; dy[b * w + i] = d[t * w + i] * 0.5; } } return dy; }

/** Runs the reader on features; returns logits [T4 x 27] and the cache. */
export function forward(P, feat) {
  const A = biLstm(P, 'a', feat.f, feat.T, NF, H1);
  const p1 = pool(A.y, feat.T, 2 * H1);
  const B = biLstm(P, 'b', p1.o, p1.T2, 2 * H1, H2);
  const p2 = pool(B.y, p1.T2, 2 * H2);
  const T4 = p2.T2, ow = sub(P, 'ow'), ob = sub(P, 'ob'), logits = new Float32Array(T4 * K);
  for (let t = 0; t < T4; t++) for (let k = 0; k < K; k++) { let s = ob[k]; const r = k * 2 * H2, o = t * 2 * H2; for (let i = 0; i < 2 * H2; i++) s += ow[r + i] * p2.o[o + i]; logits[t * K + k] = s; }
  return { logits, T: T4, cache: { A, p1, B, p2, feat } };
}
export function backward(P, G, out, dlogits) {
  const { A, p1, B, p2, feat } = out.cache; const T4 = out.T, ow = sub(P, 'ow'), gow = sub(G, 'ow'), gob = sub(G, 'ob');
  const d2 = new Float32Array(T4 * 2 * H2);
  for (let t = 0; t < T4; t++) for (let k = 0; k < K; k++) { const g = dlogits[t * K + k]; if (!g) continue; gob[k] += g; const r = k * 2 * H2, o = t * 2 * H2; for (let i = 0; i < 2 * H2; i++) { gow[r + i] += g * p2.o[o + i]; d2[o + i] += g * ow[r + i]; } }
  const dB = poolBack(d2, p1.T2, 2 * H2);
  const dp1 = new Float32Array(p1.T2 * 2 * H1);
  biLstmBack(P, G, B, dB, dp1);
  const dA = poolBack(dp1, feat.T, 2 * H1);
  biLstmBack(P, G, A, dA, null);
}

const logAdd = (a, b) => (a === -Infinity ? b : b === -Infinity ? a : Math.max(a, b) + Math.log1p(Math.exp(-Math.abs(a - b))));
/** CTC loss for letter indexes; fills dlogits with its gradient. Infinity when the word is too long for the trace. */
export function ctc(logits, T, label, dlogits) {
  const lp = new Float64Array(T * K);
  for (let t = 0; t < T; t++) { let m = -Infinity; for (let k = 0; k < K; k++) m = Math.max(m, logits[t * K + k]); let s = 0; for (let k = 0; k < K; k++) s += Math.exp(logits[t * K + k] - m); const lz = m + Math.log(s); for (let k = 0; k < K; k++) lp[t * K + k] = logits[t * K + k] - lz; }
  const S = 2 * label.length + 1, ext = new Int32Array(S); for (let s = 0; s < S; s++) ext[s] = s % 2 ? label[(s - 1) / 2] : BLANK;
  const A = new Float64Array(T * S).fill(-Infinity), B = new Float64Array(T * S).fill(-Infinity);
  A[0] = lp[ext[0]]; if (S > 1) A[1] = lp[ext[1]];
  for (let t = 1; t < T; t++) for (let s = 0; s < S; s++) { let v = A[(t - 1) * S + s]; if (s > 0) v = logAdd(v, A[(t - 1) * S + s - 1]); if (s > 1 && ext[s] !== BLANK && ext[s] !== ext[s - 2]) v = logAdd(v, A[(t - 1) * S + s - 2]); A[t * S + s] = v + lp[t * K + ext[s]]; }
  B[(T - 1) * S + S - 1] = 0; if (S > 1) B[(T - 1) * S + S - 2] = 0;
  for (let t = T - 2; t >= 0; t--) for (let s = 0; s < S; s++) { let v = B[(t + 1) * S + s] + lp[(t + 1) * K + ext[s]]; if (s + 1 < S) v = logAdd(v, B[(t + 1) * S + s + 1] + lp[(t + 1) * K + ext[s + 1]]); if (s + 2 < S && ext[s + 2] !== BLANK && ext[s + 2] !== ext[s]) v = logAdd(v, B[(t + 1) * S + s + 2] + lp[(t + 1) * K + ext[s + 2]]); B[t * S + s] = v; }
  const logP = S > 1 ? logAdd(A[(T - 1) * S + S - 1], A[(T - 1) * S + S - 2]) : A[(T - 1) * S];
  if (!isFinite(logP)) { dlogits.fill(0); return Infinity; }
  for (let t = 0; t < T; t++) { const occ = new Float64Array(K).fill(-Infinity); for (let s = 0; s < S; s++) occ[ext[s]] = logAdd(occ[ext[s]], A[t * S + s] + B[t * S + s]); for (let k = 0; k < K; k++) dlogits[t * K + k] = Math.exp(lp[t * K + k]) - Math.exp(occ[k] - logP); }
  return -logP;
}
/** Greedy decoding: best class per step, repeats merged, blanks dropped. */
export function decode(logits, T) {
  const out = []; let prev = -1;
  for (let t = 0; t < T; t++) { let best = 0, m = -Infinity; for (let k = 0; k < K; k++) if (logits[t * K + k] > m) { m = logits[t * K + k]; best = k; } if (best !== prev && best !== BLANK) out.push(best); prev = best; }
  return out.map((k) => String.fromCharCode(97 + k)).join('');
}
export function initParams(seed = 1) {
  let s = seed; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
  const P = new Float32Array(NPARAM);
  for (const [name, inp, hid] of [['a', NF, H1], ['b', 2 * H1, H2]]) for (const d of ['f', 'r']) {
    const x = sub(P, `${name}${d}x`), h = sub(P, `${name}${d}h`), b = sub(P, `${name}${d}b`);
    for (let i = 0; i < x.length; i++) x[i] = gauss() * Math.sqrt(1 / inp); for (let i = 0; i < h.length; i++) h[i] = gauss() * Math.sqrt(1 / hid); for (let j = hid; j < 2 * hid; j++) b[j] = 1;
  }
  const ow = sub(P, 'ow'); for (let i = 0; i < ow.length; i++) ow[i] = gauss() * Math.sqrt(1 / (2 * H2)) * 0.5;
  return P;
}
