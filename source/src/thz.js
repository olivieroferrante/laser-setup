import { fft, cx, C } from './optics.js';
// A THz pulse is a real electric field in time. What it meets on its way is a list of filters in frequency.
export const N = 4096, DT = 0.05;                // 205 ps window, 0.05 ps steps
export const DF = 1 / (N * DT);                  // THz
export const THZ_MAT = { 'Silicon': { n: 3.418, a: 0 }, 'Doped silicon': { n: 3.418, a: 0, drude: 1 }, 'Quartz': { n: 2.11, a: 0.1 }, 'Teflon': { n: 1.43, a: 0.4 }, 'Paper': { n: 1.45, a: 6 }, 'Metal film': { n: 1, a: 0, sheet: 1 }, 'Gallium arsenide': { n: 3.6, a: 0.5 }, 'Plain plastic': { n: 1.5, a: 0.6, soft: 1 }, 'Lactose': { n: 1.6, a: 2, lines: [[0.53, 0.022, 1.0], [1.19, 0.04, 0.45], [1.37, 0.045, 1.1]] }, 'Glucose': { n: 1.6, a: 2, lines: [[1.43, 0.05, 1.2], [2.08, 0.09, 1.2]] }, 'Mystery powder': { n: 1.6, a: 2, lines: [[0.53, 0.022, 1.0], [1.19, 0.04, 0.45], [1.37, 0.045, 1.1]] }, 'Mystery plate': { n: 2.42, a: 0.05 } };
const LINES = [[0.557, 1], [0.752, 0.75], [0.988, 0.55], [1.097, 0.9], [1.113, 0.8], [1.163, 0.9], [1.208, 0.45], [1.229, 0.4], [1.411, 0.8], [1.602, 0.6], [1.661, 0.8], [1.670, 0.9], [1.717, 0.8], [1.762, 0.7], [1.797, 0.5], [1.868, 0.6], [1.920, 0.6], [2.164, 0.8], [2.197, 0.6], [2.264, 0.6], [2.344, 0.4], [2.392, 0.4], [2.463, 0.6], [2.640, 0.8], [2.774, 0.8]];
// complex refractive index at f (THz). Doped silicon: Drude carriers added to the lattice.
export function nThz(mat, f) {
  const m = THZ_MAT[mat]; if (!m.drude) return [m.n, m.a * 0.01 * f * 0.3 / (4 * Math.PI) * 4.77];
  const w = 2 * Math.PI * Math.max(f, 0.02), wp = 2 * Math.PI * 1.6, g = 2 * Math.PI * 1.1;                 // plasma frequency (unscreened) and damping
  const eps = cx.sub([m.n * m.n, 0], cx.div([wp * wp * 1, 0], [w * w, g * w]));                             // e^{-iωt}
  return cx.sqrt(eps);
}
const slab = (mat, d, f) => {                    // transmission of a plate with all its internal echoes, relative to the same length of air
  if (THZ_MAT[mat].sheet) return [0.12, 0];
  const Mt = THZ_MAT[mat]; if (Mt.lines || Mt.soft) { const k = 2 * Math.PI * f / (C * 1000); let a = Mt.a * f * f * d * 0.02, ph = (Mt.n - 1) * k * d; for (const [f0, g, q] of Mt.lines || []) { const x = (f - f0) / g, l = q * d * 0.45 / (1 + x * x); a += l; ph -= l * x; } return cx.exp([-a - 0.06, ph]); }
  const n = nThz(mat, f), k = 2 * Math.PI * f / (C * 1000), one = [1, 0];                                    // C*1000 = mm per ps
  const t = cx.div(cx.sc(n, 4), cx.mul(cx.add(n, one), cx.add(n, one))), r = cx.div(cx.sub(n, one), cx.add(n, one)), i = v => [-v[1], v[0]];
  const p = cx.exp(i(cx.sc(cx.sub(n, one), k * d))), rt = cx.mul(cx.mul(r, r), cx.exp(i(cx.sc(n, 2 * k * d))));
  return cx.div(cx.mul(t, p), cx.sub(one, rt));
};
const air = (L, f) => { let a = 0, ph = 0; for (const [f0, s] of LINES) { const g = 0.0045, x = (f - f0) / g; const l = s * L * 0.0035 / (1 + x * x); a += l; ph += l * x; } return cx.exp([-a, -ph]); };
// one single frequency, for a continuous THz laser: share of the power that goes through, and the phase
export const slabCW = (mat, d, f) => { const t = slab(mat, d, f); return [t[0] * t[0] + t[1] * t[1], Math.atan2(t[1], t[0])]; };
export const airCW = (L, f) => { const a = air(L, f); return a[0] * a[0] + a[1] * a[1]; };
const cache = new Map();
export function thzWave(filters) {
  const key = filters.map(f => f.join(':')).join('|'); if (cache.has(key)) return cache.get(key);
  const re = new Float64Array(N), im = new Float64Array(N), t0 = 20;                                         // the peak of an empty path sits at 20 ps
  for (let i = 0; i < N; i++) { const t = i * DT - t0, s = 0.20; re[i] = (1 - (t / s) ** 2 * 0.95) * Math.exp(-(t * t) / (2 * s * s)) - 0.16 * Math.exp(-(((t - 0.75) / 0.42) ** 2)); }
  fft(re, im, false);
  for (let i = 0; i <= N / 2; i++) {
    const f = i * DF; let H = [1, 0]; const roll = Math.exp(-((f / 2.6) ** 4)) * (1 - Math.exp(-((f / 0.22) ** 2)));
    for (const x of filters) H = cx.mul(H, x[0] === 'slab' ? slab(x[1], x[2], f) : x[0] === 'air' ? air(x[1], f) : [1, 0]);
    H = cx.conj(cx.sc(H, roll));                                                                             // fft uses e^{-iωt}: conjugate of the optics convention
    const v = cx.mul([re[i], im[i]], H); re[i] = v[0]; im[i] = v[1]; if (i && i < N / 2) { re[N - i] = v[0]; im[N - i] = -v[1]; }
  }
  fft(re, im, true); const out = { E: re, t0 }; if (cache.size > 60) cache.delete(cache.keys().next().value); cache.set(key, out); return out;
}
export function thzAt(filters, t) { const w = thzWave(filters), x = (t + w.t0) / DT, i = Math.floor(x); if (i < 0 || i >= N - 1) return 0; return w.E[i] + (w.E[i + 1] - w.E[i]) * (x - i); }
export function spectrum(ts, ys) {               // amplitude spectrum of a measured trace (uniform steps in ps)
  const n = 4096, re = new Float64Array(n), im = new Float64Array(n), dt = Math.abs(ts[1] - ts[0]); const m = ys.reduce((a, b) => a + b, 0) / ys.length;
  ys.forEach((y, i) => { const e = Math.min(i, ys.length - 1 - i) / (ys.length * 0.04); re[i] = (y - m) * Math.min(1, e); }); fft(re, im, false);
  const f = [], A = [], ph = []; for (let i = 0; i < n / 2; i++) { f.push(i / (n * dt)); A.push(Math.hypot(re[i], im[i])); ph.push(Math.atan2(im[i], re[i])); } return { f, A, ph };
}
