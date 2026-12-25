import { clamp, C, cx, wOf, ROf, lmm, overlap1, PHI, gammaOf, jdot, jphase, through, tauOf } from './optics.js';
import { PARTS, isVolt } from './parts.js';
import { trace } from './trace.js';
const Q = 1.602e-19, KT = 1.38e-23 * 295;
// A/W of the photodiode
export function responsivity(m, l) { const p = m === 'InGaAs' ? [[850, 0.1], [900, 0.3], [1000, 0.65], [1100, 0.75], [1700, 1]] : [[350, 0.1], [400, 0.18], [450, 0.25], [500, 0.31], [600, 0.42], [700, 0.5], [800, 0.57], [900, 0.62], [980, 0.6], [1050, 0.3], [1100, 0.05], [1150, 0]]; if (l < p[0][0]) return l < p[0][0] - 60 ? 0 : p[0][1] * 0.3; for (let i = 1; i < p.length; i++) if (l <= p[i][0]) return p[i - 1][1] + (p[i][1] - p[i - 1][1]) * (l - p[i - 1][0]) / (p[i][0] - p[i - 1][0]); return 0; }
// total light on a detector of radius a, with the interference between beams of the same source
export function collect(hits, a, weight = () => 1) {
  let I = 0; const n = hits.length, T = hits.map(h => through(a, h.s, h.v, wOf(h.r)));
  for (let i = 0; i < n; i++) I += hits[i].r.P * T[i] * weight(hits[i].r.lam);
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const A = hits[i], B = hits[j]; const g = gammaOf(A.r, B.r); if (cx.abs(g) < 1e-6) continue;
    const o = cx.mul(overlap1(A.r, A.s, A.sl, B.r, B.s, B.sl), overlap1(A.r, A.v, A.sv, B.r, B.v, B.sv)), ph = PHI(A.r) - PHI(B.r);
    const z = cx.mul(cx.mul(cx.mul(g, o), jdot(A.r.J, B.r.J)), [Math.cos(ph), Math.sin(ph)]); I += 2 * Math.sqrt(A.r.P * B.r.P * T[i] * T[j]) * z[0] * weight(A.r.lam);
  } return Math.max(0, I);
}
// picture on the camera: returns intensity on a W×H grid, W/mm²
// the colours of a lamp that fall on the same place count as one beam
const merge = hits => { if (!hits.some(h => h.r.slice)) return hits; const M = new Map(), out = []; for (const h of hits) { if (!h.r.slice) { out.push(h); continue; } const k = [h.s, h.v, wOf(h.r)].map(v => Math.round(v * 10)).join(); let q = M.get(k); if (!q) { M.set(k, q = { ...h, r: { ...h.r, P: 0, coh: 'lamp' + k } }); out.push(q); } q.r.P += h.r.P; } return out; };
export function image(hits, half, W, H) {
  hits = merge(hits);
  const out = new Float32Array(W * H), px = 2 * half / W, b = hits.slice().sort((x, y) => y.r.P - x.r.P).slice(0, 5).map(h => { const w = wOf(h.r), R = ROf(h.r), k = 2 * Math.PI / lmm(h.r.lam); return { ...h, w, R, k, A: Math.sqrt(2 * h.r.P / Math.PI) / w, ph: PHI(h.r) }; }), pairs = [];
  for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) { const g = cx.mul(gammaOf(b[i].r, b[j].r), jdot(b[i].r.J, b[j].r.J)); if (cx.abs(g) > 1e-4) pairs.push([i, j, g]); }
  if (b[0]?.r.mask) { const q = b[0], m = q.r.mask, B = Math.max(1e-3, Math.abs(m.B)), l = lmm(q.r.lam), sc = Math.PI / (l * B), col = new Float64Array(W), wy = Math.hypot(m.h, l * B / (Math.PI * m.h) * 1.1); for (let x = 0; x < W; x++) { let s = 0; for (let j = 0; j < 5; j++) { const X = (x + (j + 0.5) / 5 - W / 2) * px - q.s, u = sc * m.a * X, v = sc * m.d * X, e = Math.abs(u) < 1e-6 ? 1 : (Math.sin(u) / u) ** 2, sv = Math.sin(v), g = Math.abs(sv) < 1e-6 ? 1 : (Math.sin(m.n * v) / (m.n * sv)) ** 2; s += e * g / 5; } col[x] = s; } const A = q.r.P * m.n * m.a / (l * B) * Math.SQRT2 / (Math.sqrt(Math.PI) * wy); for (let y = 0; y < H; y++) { const Y = (H / 2 - y - 0.5) * px - q.v, g = A * Math.exp(-2 * Y * Y / (wy * wy)); for (let x = 0; x < W; x++) out[y * W + x] = g * col[x]; } return out; }
  const n = b.length, am = new Float64Array(n), ph = new Float64Array(n);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const X = (x + 0.5 - W / 2) * px, Y = (H / 2 - y - 0.5) * px; let I = 0;
    for (let i = 0; i < n; i++) { const q = b[i], dx = X - q.s, dy = Y - q.v, r2 = dx * dx + dy * dy; am[i] = q.A * Math.exp(-r2 / (q.w * q.w)); ph[i] = q.ph + q.k * (r2 / (2 * q.R) + q.sl * dx + q.sv * dy); I += am[i] * am[i]; }
    for (const [i, j, g] of pairs) { const p = ph[i] - ph[j]; I += 2 * am[i] * am[j] * (g[0] * Math.cos(p) - g[1] * Math.sin(p)); } out[y * W + x] = I;
  } return out;
}
export function spectrumOf(hits, l0, l1, n, res = 0.9) {
  const S = new Float64Array(n), G = new Map(); for (const h of hits) { const k = h.r.coh; if (!G.has(k)) G.set(k, []); G.get(k).push(h); }
  for (const g of G.values()) { const r = g[0].r, w0 = 2 * Math.PI * C / lmm(r.lam);          // rad/fs
    for (let i = 0; i < n; i++) { const l = l0 + (l1 - l0) * (i + 0.5) / n; if (!r.tau || r.bw === 10) { const s = r.bw ? Math.hypot(r.bw * (r.bw === 10 || r.slice ? 0.9 : 0.6), res) : res; const e = Math.exp(-(((l - r.lam) / s) ** 2)); if (e > 1e-9) for (const h of g) S[i] += h.r.P * e / s; continue; }
      if (r.tau > 1e5) { const e = Math.exp(-(((l - r.lam) / res) ** 2)); for (const h of g) S[i] += h.r.P * e / res; continue; } const dw = 2 * Math.PI * C / lmm(l) - w0, e = Math.exp(-(dw * dw) * r.tau * r.tau / (4 * Math.LN2)); if (e < 1e-9) continue; let re = 0, im = 0;
      for (const h of g) { const p = PHI(h.r) + dw * (h.r.gl - r.gl) / C + h.r.gdd / 2 * dw * dw, a = Math.sqrt(h.r.P * e); re += a * Math.cos(p); im += a * Math.sin(p); } S[i] += (re * re + im * im) * r.tau / 40; } }
  return S;
}

// ---------- electronics of the detectors that give a voltage
const S_PMT = l => l > 850 || l < 300 ? 0 : l < 420 ? 0.06 + 0.02 * (l - 300) / 120 : 0.08 * Math.exp(-(((l - 420) / 190) ** 2));
export const multiply = el => el.type === 'apd' ? el.p.M : el.type === 'pmt' ? 1e6 * (el.p.kv / 1000) ** 7 : 1;
export const volts = (el, l) => { const G = el.p.G || 1; if (el.type === 'pyro') return 2e3 * G; const s = el.type === 'pmt' ? S_PMT(l) : responsivity(el.p.m || 'Silicon', l); return s * multiply(el) * el.p.R * G; };   // V per W
export const pdBand = el => { const b = PARTS[el.type].band || Math.min(1 / (2 * Math.PI * el.p.R * 5e-12), 2e7); return el.p.lp ? 1 / Math.hypot(1 / b, 1 / el.p.lp) : b; };              // 5 pF across the feedback resistor
export function noiseDensity(el, V, f, env, Vr = V) {  // V²/Hz at the output. Vr: the part of the signal that feels the noise of the laser
  const G = el.p.G || 1, roll = 1 / (1 + (f / pdBand(el)) ** 2), fl = 1 + 300 / Math.max(f, 0.05), rin = 1e-13 * (1 + 4000 / Math.max(f, 0.05)); if (el.type === 'pyro') return (9e-14 * fl + rin * Vr * Vr / (G * G)) * roll * G * G;
  const R = el.p.R, M = multiply(el), F = el.type === 'apd' ? 0.03 * M + 0.97 * (2 - 1 / M) : el.type === 'pmt' ? 1.3 : 1, dark = el.type === 'pmt' ? 2e-16 : el.type === 'apd' ? 2e-12 : 1e-11, I = Math.abs(V) / (R * G * M) + dark + (env.lights ? 4e-7 * (el.type === 'pmt' ? 0.15 : 1) : 0);
  return ((4 * KT * R + 2 * Q * I * M * M * F * R * R) * roll + 1.2e-8 ** 2 * fl) * G * G + rin * Vr * Vr * roll;
}
export const ambient = (el, env) => !env.lights || el.type === 'pyro' ? 0 : 4e-7 * (el.type === 'pmt' ? 0.15 : 1) * multiply(el) * el.p.R * (el.p.G || 1);            // the lamps of the room, flickering at 100 Hz

// The state of the whole table: one ray trace for every open/closed combination of the choppers.
export function evaluate(els, env) {
  const ch = els.filter(e => e.type === 'chopper').slice(0, 2), states = [];
  for (let m = 0; m < (1 << ch.length); m++) { const closed = new Set(ch.filter((_, i) => !(m >> i & 1)).map(e => e.id)); states.push({ m, T: trace(els, env, closed) }); }
  const open = states[states.length - 1].T, det = {};
  for (const el of els) { const D = PARTS[el.type]; if (!D.det) continue; const w = D.volt ? l => volts(el, l) : () => 1; det[el.id] = { el, v: states.map(s => { const h = s.T.dets.get(el.id) || []; return h.length ? collect(h, D.det, w) : 0; }), hits: open.dets.get(el.id) || [] }; }
  return { open, det, choppers: ch, states };
}
const sat = v => clamp(v, -10, 10);
// average value on a detector (V for photodiodes, W for the others)
export const dcOf = (ev, id, env) => { const d = ev.det[id]; if (!d) return 0; const m = d.v.reduce((a, b) => a + b, 0) / d.v.length; return isVolt(d.el) ? sat(m + (env ? ambient(d.el, env) : 0)) : m; };
// rms of the first harmonic at the frequency of chopper c (what the lock-in shows), before noise. 100% duty 50 square wave.
export function lockSignal(ev, id, c, env) {
  const d = ev.det[id], i = ev.choppers.findIndex(x => x.id === c); if (!d || i < 0) return { X: 0, V: 0 }; let on = 0, off = 0, n = d.v.length / 2; const amb = ambient(d.el, env);
  d.v.forEach((v, m) => { const y = sat(v + amb); if (m >> i & 1) on += y / n; else off += y / n; });
  const f = ev.choppers[i].p.f, roll = 1 / Math.sqrt(1 + (f / pdBand(d.el)) ** 2); return { X: (on - off) * Math.SQRT2 / Math.PI * roll, V: (on + off) / 2, f };
}
// everything the lock-in needs: signal A (or A−B) and the rms noise after its filter
export function lockMeasure(ev, q, env) {
  const A = ev.det[q.a], a = lockSignal(ev, q.a, q.ref, env); if (!A || !isVolt(A.el) || !a.f) return null; const B = q.b && isVolt(ev.det[q.b]?.el) ? ev.det[q.b] : null, b = B ? lockSignal(ev, q.b, q.ref, env) : { X: 0, V: 0 };
  const S = noiseDensity(A.el, a.V, a.f, env, a.V - b.V) + (B ? noiseDensity(B.el, b.V, a.f, env, 0) : 0); return { X: a.X - b.X, s: Math.sqrt(S / (4 * q.tau)), pick: Math.abs(pickup(A, env, a.f, q.tau) - (B ? pickup(B, env, a.f, q.tau) : 0)), f: a.f, V: a.V };
}
export function pickup(d, env, f, tau) {        // 50 Hz of the mains and 100 Hz of the lamps, if the reference is too close to them
  let a = 0; const lp = x => 1 / (1 + (2 * Math.PI * tau * x) ** 2); for (const [f0, A] of [[50, 2e-4], [100, 0.35 * ambient(d.el, env)], [150, 7e-5], [200, 0.1 * ambient(d.el, env)]]) a += A / Math.SQRT2 * lp(f - f0); return a;
}
