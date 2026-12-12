/** Handwritten digit reader: a small MNIST-trained CNN run in plain JS, plus stroke grouping so multi-digit answers work */
(function () {
  let net = null;
  /** Retro Shelf also loads a 26-letter model of the same shape, kept apart from the digit one. */
  let letterNet = null;
  /** A word reader that follows the pen's path, for letters written close or joined, where splitting into letters fails. */
  let wordNet = null;

  function b64ToInt8(s) {
    const bin = atob(s), out = new Int8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = (bin.charCodeAt(i) << 24) >> 24;
    return out;
  }

  /** Expands int8 weights with per-output-channel scales back to floats */
  function tensor(t) {
    if (t.f) return Float32Array.from(t.f);
    const q = b64ToInt8(t.q), per = q.length / t.shape[0], out = new Float32Array(q.length);
    for (let o = 0; o < t.shape[0]; o++) for (let i = 0; i < per; i++) out[o * per + i] = q[o * per + i] * t.scale[o];
    return out;
  }

  async function loadLetters(url) {
    const m = await (await fetch(url)).json();
    const out = {};
    for (const k in m) out[k] = { w: tensor(m[k]), shape: m[k].shape };
    letterNet = out;
  }

  /** Loads the word reader: float32 weights for two two-way LSTM layers and the output layer, packed in training order. */
  async function loadWords(url) {
    const m = await (await fetch(url)).json();
    const bin = atob(m.weights), bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const all = new Float32Array(bytes.buffer), w = {};
    let at = 0;
    const take = (n) => { const a = all.subarray(at, at + n); at += n; return a; };
    m.layers.forEach(([inp, hid], li) => { for (const d of ['f', 'r']) w[`${li}${d}`] = { x: take(4 * hid * inp), h: take(4 * hid * hid), b: take(4 * hid), inp, hid }; });
    const last = m.layers[m.layers.length - 1][1] * 2;
    w.ow = take(m.classes * last); w.ob = take(m.classes);
    wordNet = { w, layers: m.layers.length, classes: m.classes, out: last, step: m.step };
  }

  async function load(url) {
    const m = await (await fetch(url)).json();
    net = {};
    for (const k in m) net[k] = { w: tensor(m[k]), shape: m[k].shape };
    window.__digitNet = net;
  }

  /** 5x5 convolution with padding 2, then ReLU and 2x2 max-pool; input is padded once so the inner loop has no bounds checks */
  function convReluPool(input, C, H, W, wt, bias) {
    const O = wt.shape[0], K = 5, PW = W + 4, PH = H + 4, w = wt.w, b = bias.w;
    const pad = new Float32Array(C * PH * PW);
    for (let c = 0; c < C; c++) for (let y = 0; y < H; y++) pad.set(input.subarray((c * H + y) * W, (c * H + y + 1) * W), (c * PH + y + 2) * PW + 2);
    const conv = new Float32Array(O * H * W);
    for (let o = 0; o < O; o++) {
      const ob = o * H * W;
      conv.fill(b[o], ob, ob + H * W);
      for (let c = 0; c < C; c++) {
        const pb = c * PH * PW, wb = (o * C + c) * K * K;
        for (let ky = 0; ky < K; ky++) for (let kx = 0; kx < K; kx++) {
          const wv = w[wb + ky * K + kx];
          if (wv === 0) continue;
          for (let y = 0; y < H; y++) {
            const row = pb + (y + ky) * PW + kx, out = ob + y * W;
            for (let x = 0; x < W; x++) conv[out + x] += pad[row + x] * wv;
          }
        }
      }
    }
    const h = H >> 1, wd = W >> 1, out = new Float32Array(O * h * wd);
    for (let o = 0; o < O; o++) for (let y = 0; y < h; y++) for (let x = 0; x < wd; x++) {
      const i = (o * H + 2 * y) * W + 2 * x;
      const m = Math.max(conv[i], conv[i + 1], conv[i + W], conv[i + W + 1]);
      out[(o * h + y) * wd + x] = m > 0 ? m : 0;
    }
    return out;
  }

  function linear(input, wt, bias, relu) {
    const [O, I] = wt.shape, out = new Float32Array(O);
    for (let o = 0; o < O; o++) {
      let s = bias.w[o];
      for (let i = 0; i < I; i++) s += input[i] * wt.w[o * I + i];
      out[o] = relu && s < 0 ? 0 : s;
    }
    return out;
  }

  /** Returns class probabilities for a 28x28 Float32Array with ink near 1 on a 0 background */
  function classify(img, model) {
    const net = model || window.__digitNet;
    let x = convReluPool(img, 1, 28, 28, net['c1.weight'], net['c1.bias']);
    x = convReluPool(x, net['c2.weight'].shape[1], 14, 14, net['c2.weight'], net['c2.bias']);
    x = linear(x, net['f1.weight'], net['f1.bias'], true);
    const z = linear(x, net['f2.weight'], net['f2.bias'], false);
    const m = Math.max(...z), e = z.map(v => Math.exp(v - m)), t = e.reduce((a, b) => a + b, 0);
    return Array.from(e, v => v / t);
  }

  /** Draws one digit's strokes into 28x28 the MNIST way: fit to a 20px box, then center on the ink's center of mass */
  function rasterize(strokes) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const s of strokes) for (const p of s) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
    const LW = 2.6, span = Math.max(x1 - x0, y1 - y0, 1), sc = (20 - LW) / span;
    const c = document.createElement('canvas'); c.width = c.height = 28;
    const g = c.getContext('2d', { willReadFrequently: true });
    function draw(ox, oy) {
      g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, 28, 28);
      g.strokeStyle = '#fff'; g.fillStyle = '#fff'; g.lineWidth = LW; g.lineCap = 'round'; g.lineJoin = 'round';
      for (const s of strokes) {
        const px = p => (p.x - (x0 + x1) / 2) * sc + 14 + ox, py = p => (p.y - (y0 + y1) / 2) * sc + 14 + oy;
        if (s.length === 1) { g.beginPath(); g.arc(px(s[0]), py(s[0]), LW / 2, 0, Math.PI * 2); g.fill(); continue; }
        g.beginPath(); g.moveTo(px(s[0]), py(s[0]));
        for (let i = 1; i < s.length; i++) g.lineTo(px(s[i]), py(s[i]));
        g.stroke();
      }
      const d = g.getImageData(0, 0, 28, 28).data, img = new Float32Array(784);
      for (let i = 0; i < 784; i++) img[i] = d[i * 4] / 255;
      return img;
    }
    let img = draw(0, 0), m = 0, cx = 0, cy = 0;
    for (let y = 0; y < 28; y++) for (let x = 0; x < 28; x++) { const v = img[y * 28 + x]; m += v; cx += v * x; cy += v * y; }
    if (m > 0) img = draw(Math.round(14 - cx / m), Math.round(14 - cy / m));
    return img;
  }

  /** Smallest distance between any two points of two strokes (strokes are short, so the brute-force pass is cheap) */
  function minDist(p, q) {
    const thin = s => (s.length <= 48 ? s : s.filter((_, i) => i % Math.ceil(s.length / 48) === 0 || i === s.length - 1));
    const P = thin(p), Q = thin(q);
    let best = Infinity;
    for (const a of P) for (const b of Q) { const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2; if (d < best) best = d; }
    return Math.sqrt(best);
  }

  /** Splits strokes into digits: strokes merge when they overlap sideways, nearly touch, or one is a small mark next to the other */
  function groupStrokes(strokes, opt = {}) {
    const touch = opt.touch ?? 0, small = opt.small ?? 0.3, smallReach = opt.smallReach ?? 0.15;
    const items = strokes.filter(s => s.length).map(s => {
      let a = Infinity, b = -Infinity, t = Infinity, u = -Infinity;
      for (const p of s) { a = Math.min(a, p.x); b = Math.max(b, p.x); t = Math.min(t, p.y); u = Math.max(u, p.y); }
      return { s, a, b, t, u };
    });
    if (!items.length) return [];
    const H = Math.max(1, Math.max(...items.map(i => i.u)) - Math.min(...items.map(i => i.t)));
    const parent = items.map((_, i) => i);
    const find = i => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    const join = (i, j) => { parent[find(i)] = find(j); };
    for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
      const p = items[i], q = items[j];
      const ov = Math.min(p.b, q.b) - Math.max(p.a, q.a);
      const narrow = Math.max(1, Math.min(p.b - p.a, q.b - q.a));
      const pm = (p.a + p.b) / 2, qm = (q.a + q.b) / 2;
      if (ov > narrow * 0.3 || (pm >= q.a && pm <= q.b) || (qm >= p.a && qm <= p.b)) { join(i, j); continue; }
      const d = minDist(p.s, q.s);
      if (d < touch * H) { join(i, j); continue; }
      const size = it => Math.max(it.b - it.a, it.u - it.t);
      if (Math.min(size(p), size(q)) < small * H && d < smallReach * H) join(i, j);
    }
    const map = new Map();
    items.forEach((it, i) => {
      const r = find(i);
      if (!map.has(r)) map.set(r, { strokes: [], a: Infinity, b: -Infinity });
      const g = map.get(r); g.strokes.push(it.s); g.a = Math.min(g.a, it.a); g.b = Math.max(g.b, it.b);
    });
    return [...map.values()].sort((p, q) => p.a - q.a);
  }

  /** Reads a list of strokes as a number; confidence is the weakest digit's probability */
  function read(strokes, opt) {
    if (!net) return null;
    const groups = groupStrokes(strokes, opt);
    if (!groups.length) return null;
    let text = '', confidence = 1;
    for (const g of groups) {
      const p = classify(rasterize(g.strokes));
      let best = 0;
      for (let i = 1; i < 10; i++) if (p[i] > p[best]) best = i;
      text += best; confidence = Math.min(confidence, p[best]);
    }
    return { text, value: +text, confidence, digits: groups.length };
  }

  /** Folds dots (the tops of i and j) into the character whose middle is nearest across, instead of reading them as characters of their own. */
  function joinDots(groups) {
    const box = (g) => { let t = Infinity, u = -Infinity; for (const s of g.strokes) for (const p of s) { t = Math.min(t, p.y); u = Math.max(u, p.y); } return { t, u }; };
    const boxes = groups.map(box);
    const H = Math.max(1, Math.max(...boxes.map((b) => b.u)) - Math.min(...boxes.map((b) => b.t)));
    const dot = (g, i) => Math.max(g.b - g.a, boxes[i].u - boxes[i].t) < 0.25 * H;
    const keep = groups.filter((g, i) => !dot(g, i));
    if (!keep.length) return groups;
    groups.forEach((g, i) => {
      if (!dot(g, i)) return;
      const mid = (g.a + g.b) / 2;
      const host = keep.reduce((best, k) => (Math.abs((k.a + k.b) / 2 - mid) < Math.abs((best.a + best.b) / 2 - mid) ? k : best));
      host.strokes.push(...g.strokes); host.a = Math.min(host.a, g.a); host.b = Math.max(host.b, g.b);
    });
    return keep;
  }

  /** Joins a lone downstroke to the round shape just left of it, as fingers write a, d, g and q: when it is about as tall as the shape (a), or nearly touches it (d, g, q); a taller l after an o stays apart. */
  function joinStems(groups) {
    const box = (g) => { let t = Infinity, u = -Infinity; for (const s of g.strokes) for (const p of s) { t = Math.min(t, p.y); u = Math.max(u, p.y); } return { t, u, h: Math.max(1, u - t), w: g.b - g.a }; };
    const out = [];
    for (const g of groups) {
      const prev = out[out.length - 1];
      if (prev && g.strokes.length === 1) {
        const pb = box(prev), gb = box(g);
        const stem = gb.w < gb.h * 0.3, round = pb.w > pb.h * 0.5, gap = g.a - prev.b;
        const sameHeight = Math.abs(gb.t - pb.t) < pb.h * 0.3 && Math.abs(gb.u - pb.u) < pb.h * 0.35;
        if (stem && round && (gap < pb.h * 0.12 || (gap < pb.h * 0.35 && sameHeight))) {
          prev.strokes.push(...g.strokes); prev.b = Math.max(prev.b, g.b);
          continue;
        }
      }
      out.push(g);
    }
    return out;
  }

  /** The letter-by-letter reading is kept only when no two letters overlap and each is read with at least this probability; on 600 held-out words this read 73.0% right, against 71.3% for the word reader alone and 45.0% for letters alone. */
  const SURE = 0.9;

  /** Reads strokes as a word: letters clearly apart and surely read go one at a time (dots and a, d, g, q stems joined to their letters); anything else goes to the word reader. */
  function readLetters(strokes, opt) {
    if (!letterNet) return '';
    const groups = joinStems(joinDots(groupStrokes(strokes, opt)));
    let text = '', sure = 1;
    for (const g of groups) {
      const pl = classify(rasterize(g.strokes), letterNet);
      let best = 0; for (let i = 1; i < pl.length; i++) if (pl[i] > pl[best]) best = i;
      text += String.fromCharCode(97 + best); sure = Math.min(sure, pl[best]);
    }
    if (wordNet && (minGap(groups) < 0 || sure < SURE)) { const t = readTrace(strokes); if (t) return t; }
    return text;
  }

  /** Smallest gap between neighbouring groups as a share of the writing's height (Infinity for one group). */
  function minGap(groups) {
    let t = Infinity, u = -Infinity;
    for (const g of groups) for (const s of g.strokes) for (const p of s) { t = Math.min(t, p.y); u = Math.max(u, p.y); }
    const H = Math.max(1, u - t);
    let m = Infinity;
    for (let i = 1; i < groups.length; i++) m = Math.min(m, (groups[i].a - groups[i - 1].b) / H);
    return m;
  }

  /** Turns strokes into per-point features for the word reader: resampled evenly, centred on the ink and scaled by its vertical spread. */
  function wordFeatures(strokes, step) {
    let len = 0, sx = 0, sy = 0, syy = 0;
    for (const st of strokes) for (let i = 1; i < st.length; i++) { const a = st[i - 1], b = st[i]; const l = Math.hypot(b.x - a.x, b.y - a.y); len += l; sx += (a.x + b.x) * l / 2; sy += (a.y + b.y) * l / 2; syy += (a.y * a.y + b.y * b.y + a.y * b.y) * l / 3; }
    const pts = strokes.flat();
    if (!pts.length) return null;
    let cx, cy, sd;
    if (len > 0) { cx = sx / len; cy = sy / len; sd = Math.sqrt(Math.max(1e-12, syy / len - cy * cy)); } else { cx = pts[0].x; cy = pts[0].y; sd = 1; }
    const xs = pts.map((p) => p.x);
    sd = Math.max(sd, (Math.max(...xs) - Math.min(...xs)) / 40, 1e-6);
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
    const T = seq.length, f = new Float32Array(T * 8);
    for (let t = 0; t < T; t++) {
      const p = seq[t], p1 = seq[Math.min(T - 1, t + 1)], p2 = seq[Math.min(T - 1, t + 2)];
      f.set([p[0], p[1], p1[0] - p[0], p1[1] - p[1], p2[0] - p[0], p2[1] - p[1], 1 - p[2], p[2]], t * 8);
    }
    return { f, T };
  }

  const sig = (v) => 1 / (1 + Math.exp(-v));
  /** One direction of an LSTM over x [T x inp]; row t+1 of the result is the output at step t. */
  function lstm(L, x, T, reverse) {
    const { inp, hid } = L, h = new Float32Array((T + 1) * hid), c = new Float32Array(hid), g = new Float32Array(4 * hid);
    for (let s = 0; s < T; s++) {
      const t = reverse ? T - 1 - s : s, hp = s * hid, xo = t * inp;
      for (let j = 0; j < 4 * hid; j++) { let v = L.b[j]; const xr = j * inp, hr = j * hid; for (let i = 0; i < inp; i++) v += L.x[xr + i] * x[xo + i]; for (let i = 0; i < hid; i++) v += L.h[hr + i] * h[hp + i]; g[j] = v; }
      for (let j = 0; j < hid; j++) { c[j] = sig(g[hid + j]) * c[j] + sig(g[j]) * Math.tanh(g[2 * hid + j]); h[hp + hid + j] = sig(g[3 * hid + j]) * Math.tanh(c[j]); }
    }
    return h;
  }

  /** Reads strokes as one word by following the pen: two two-way LSTM layers, each followed by averaging time steps in pairs, then greedy CTC decoding. */
  function readTrace(strokes) {
    if (!wordNet) return '';
    const feat = wordFeatures(strokes, wordNet.step);
    if (!feat) return '';
    let x = feat.f, T = feat.T;
    for (let li = 0; li < wordNet.layers; li++) {
      const F = wordNet.w[`${li}f`], R = wordNet.w[`${li}r`], hid = F.hid, wd = 2 * hid;
      const hf = lstm(F, x, T, false), hr = lstm(R, x, T, true), y = new Float32Array(T * wd);
      for (let t = 0; t < T; t++) for (let i = 0; i < hid; i++) { y[t * wd + i] = hf[(t + 1) * hid + i]; y[t * wd + hid + i] = hr[(T - t) * hid + i]; }
      const T2 = Math.ceil(T / 2), o = new Float32Array(T2 * wd);
      for (let t = 0; t < T2; t++) { const a = 2 * t, b = Math.min(T - 1, a + 1); for (let i = 0; i < wd; i++) o[t * wd + i] = a === b ? y[a * wd + i] : (y[a * wd + i] + y[b * wd + i]) / 2; }
      x = o; T = T2;
    }
    const K = wordNet.classes, W = wordNet.out, blank = K - 1;
    let text = '', prev = -1;
    for (let t = 0; t < T; t++) {
      let best = 0, m = -Infinity;
      for (let k = 0; k < K; k++) { let s = wordNet.w.ob[k]; const r = k * W, o = t * W; for (let i = 0; i < W; i++) s += wordNet.w.ow[r + i] * x[o + i]; if (s > m) { m = s; best = k; } }
      if (best !== prev && best !== blank) text += String.fromCharCode(97 + best);
      prev = best;
    }
    return text;
  }

  /** Reads strokes with both models: per character the digit and letter guesses with their probabilities, plus the letters' runner-up guesses for correcting. */
  function readBoth(strokes, opt) {
    if (!net || !letterNet) return null;
    const groups = joinDots(groupStrokes(strokes, opt));
    if (!groups.length) return null;
    return groups.map((g) => {
      const img = rasterize(g.strokes);
      const pd = classify(img, net), pl = classify(img, letterNet);
      let d = 0; for (let i = 1; i < 10; i++) if (pd[i] > pd[d]) d = i;
      const ranked = pl.map((p, i) => [String.fromCharCode(97 + i), p]).sort((a, b) => b[1] - a[1]);
      return { digit: String(d), digitP: pd[d], letter: ranked[0][0], letterP: ranked[0][1], alternatives: ranked.slice(1, 4).map((r) => r[0]), a: g.a, b: g.b };
    });
  }

  window.Digits = { load, loadLetters, loadWords, read, readBoth, readLetters, readTrace, shape: (strokes, opt) => { const g = joinStems(joinDots(groupStrokes(strokes, opt))); return { groups: g.length, gap: minGap(g) }; }, wordsReady: () => !!wordNet, classify, rasterize, groupStrokes, ready: () => !!net, lettersReady: () => !!letterNet };
})();
