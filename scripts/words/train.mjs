// Trains the word reader on words built from UJI writers 1-50 with 8 worker threads and Adam, checking word accuracy on writers 51-60 and keeping the best weights: node train.mjs 12000, then node export.mjs best.bin.
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';
import fs from 'fs';
import { initParams, forward, backward, ctc, features, decode, NPARAM, K } from './online.mjs';
import { rng, pickText, writeWord, label, TRAIN_WRITERS, TEST_WRITERS } from './data.mjs';
const STEP = 0.22, PER_WORKER = 4, WORKERS = 8;
if (isMainThread) {
  const steps = Number(process.argv[2] || 20000);
  const resume = process.argv[3];
  const Pbuf = new SharedArrayBuffer(NPARAM * 4), P = new Float32Array(Pbuf);
  P.set(resume ? new Float32Array(fs.readFileSync(resume).buffer.slice(0)) : initParams(11));
  const m = new Float32Array(NPARAM), v = new Float32Array(NPARAM);
  // Fixed held-out words from writers 51-60, written with the same variety as training.
  const tr = rng(424242), test = [];
  while (test.length < 600) { const t = pickText(tr); const s = writeWord(t, tr, TEST_WRITERS); if (s) test.push({ t: t.toLowerCase(), f: features(s, STEP) }); }
  const evalTest = () => { let ok = 0, errs = 0, chars = 0; for (const s of test) { const o = forward(P, s.f); const d = decode(o.logits, o.T); if (d === s.t) ok++; errs += lev(d, s.t); chars += s.t.length; } return { acc: ok / test.length, cer: errs / chars }; };
  const workers = Array.from({ length: WORKERS }, (_, i) => new Worker(new URL(import.meta.url), { workerData: { Pbuf, seed: 1000 + i * 7919 + (resume ? 99991 : 0) } }));
  let best = -1, lossAvg = 0, t0 = Date.now();
  const run = async () => {
    for (let step = 1; step <= steps; step++) {
      const res = await Promise.all(workers.map((w) => new Promise((ok) => { w.once('message', ok); w.postMessage('go'); })));
      const G = new Float32Array(NPARAM); let loss = 0, n = 0;
      for (const r of res) { const g = new Float32Array(r.g); for (let i = 0; i < NPARAM; i++) G[i] += g[i]; loss += r.loss; n += r.n; }
      let norm = 0; for (let i = 0; i < NPARAM; i++) { G[i] /= n; norm += G[i] * G[i]; } norm = Math.sqrt(norm);
      const clip = norm > 5 ? 5 / norm : 1;
      const lr = 2e-3 * Math.min(1, step / 300) * (step > steps * 0.6 ? 0.3 : 1) * (step > steps * 0.85 ? 0.3 : 1);
      const b1 = 0.9, b2 = 0.999;
      for (let i = 0; i < NPARAM; i++) { const g = G[i] * clip; m[i] = b1 * m[i] + (1 - b1) * g; v[i] = b2 * v[i] + (1 - b2) * g * g; P[i] -= lr * (m[i] / (1 - b1 ** step)) / (Math.sqrt(v[i] / (1 - b2 ** step)) + 1e-8); }
      lossAvg = lossAvg ? 0.98 * lossAvg + 0.02 * (loss / n) : loss / n;
      if (step % 100 === 0) console.log(`step ${step} loss ${lossAvg.toFixed(3)} ${((Date.now() - t0) / step / 1000).toFixed(2)} s/step`);
      if (step % 1000 === 0 || step === steps) {
        const e = evalTest(); console.log(`EVAL step ${step}: held-out word accuracy ${(100 * e.acc).toFixed(1)}%, character error ${(100 * e.cer).toFixed(1)}%`);
        fs.writeFileSync('last.bin', Buffer.from(P.buffer.slice(0)));
        if (e.acc > best) { best = e.acc; fs.writeFileSync('best.bin', Buffer.from(P.buffer.slice(0))); console.log('  saved best'); }
      }
    }
    workers.forEach((w) => w.terminate());
  };
  run();
} else {
  const P = new Float32Array(workerData.Pbuf); const r = rng(workerData.seed);
  parentPort.on('message', () => {
    const G = new Float32Array(NPARAM); let loss = 0, n = 0;
    while (n < PER_WORKER) {
      let t, s;
      t = pickText(r); s = writeWord(t, r, TRAIN_WRITERS);
      if (!s) continue;
      const f = features(s, STEP); if (!f) continue;
      const o = forward(P, f); const d = new Float32Array(o.T * K); const l = ctc(o.logits, o.T, label(t), d);
      if (!isFinite(l)) continue;
      backward(P, G, o, d); loss += l; n++;
    }
    parentPort.postMessage({ g: G.buffer, loss, n }, [G.buffer]);
  });
}
function lev(a, b) { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return d[a.length][b.length]; }
