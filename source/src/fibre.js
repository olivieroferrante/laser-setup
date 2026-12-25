// Fibre cables. A cable is a part with two ends; each end can be plugged in a port of another part.
// Light goes into the core, travels in the glass and comes out of the other end. Only numbers here, no graphics.
import { deg, clamp, lmm, wOf, focusQ, through, overlap1, nGlass, ngGlass, gvd, jphase, retarder, tauOf } from './optics.js';
import { frameOf, H } from './frames.js';
// radius of the core (mm) and numerical aperture. Single mode: the radius of the mode at 780 nm
export const CORES = { 'Single mode': { sm: 1, w: 2.5e-3, col: 0xf2c200 }, 'Polarisation keeping': { sm: 1, pm: 1, w: 2.5e-3, col: 0x2f7fd8 }, 'Multimode 50 µm': { a: 0.025, na: 0.22, col: 0xe87722 }, 'Multimode 200 µm': { a: 0.1, na: 0.22, col: 0x1fa3a3 }, 'Multimode 600 µm': { a: 0.3, na: 0.22, col: 0x6b7480 } };
export const GLASS2 = ['High-OH (UV, visible)', 'Low-OH (visible, infrared)'];
const g = (l, c, w) => Math.exp(-(((l - c) / w) ** 2));
// loss in dB for each metre: water in the glass absorbs in the infrared, dry glass absorbs in the ultraviolet
export const loss = (glass, l) => glass === GLASS2[0] ? 0.01 + 0.03 * (400 / l) ** 4 + 0.07 * g(l, 724, 10) + 0.12 * g(l, 880, 14) + 1.0 * g(l, 945, 16) : 0.008 + 0.25 * Math.exp(-(l - 350) / 28) + 0.012 * g(l, 945, 16);
// where the ports are, in the axes of the part: key, name, x, y, height over the beam, direction in which the cable leaves
export const PORTS = { lamp: [['', 'Light out', 62, 0, 0, 0]], led: [['', 'Light out', 24, 0, 0, 0]], diode: [['', 'Light out', 38, 0, 0, 0]], white: [['', 'Light out', 66, 0, 0, 0]], fcoll: [['', 'Fibre', -16, 0, 0, 180]], fsplit: [['c', 'Common end', -34, 0, -52, 180], ['1', 'Arm 1', 34, -11, -52, 0], ['2', 'Arm 2', 34, 11, -52, 0]],
  spec: [['', 'Light in', 43, 0, 0, 0]], spechr: [['', 'Light in', 73, 0, 0, 0]], pd: [['', 'Light in', 16, 0, 0, 0]], fast: [['', 'Light in', 14, 0, 0, 0]], apd: [['', 'Light in', 16, 0, 0, 0]], pmt: [['', 'Light in', 32, 0, 0, 0]], meter: [['', 'Light in', 12, 0, 0, 0]] };
export const portsOf = e => PORTS[e?.type] || [];
export const split = s => { const i = String(s || '').lastIndexOf(':'); return i < 0 ? null : [s.slice(0, i), s.slice(i + 1)]; };
export const portAt = (e, key) => { const q = portsOf(e).find(p => p[0] === key); if (!q) return null; const [, , x, y, z, a] = q, F = frameOf(e), c = Math.cos(e.a * deg), s = Math.sin(e.a * deg), X = e.x + x * c - y * s, Y = e.y + x * s + y * c, A = (e.a + a) * deg, u = Math.cos(A), v = Math.sin(A); return { p: [0, 1, 2].map(i => F.O[i] + X * F.X[i] + Y * F.Y[i] + z * F.Z[i]), d: [0, 1, 2].map(i => u * F.X[i] + v * F.Y[i]) }; };
// the cable in a port, and what is at its other end
export function plugged(els, id, key = '') { const k = id + ':' + key; for (const c of els) if (c.type === 'cable') { if (c.p.a === k) return { c, end: 'a', to: c.p.b }; if (c.p.b === k) return { c, end: 'b', to: c.p.a }; } return null; }
export function plug(els, c, end, to) { if (to) for (const o of els) if (o.type === 'cable') for (const k of ['a', 'b']) if (o.p[k] === to && !(o === c && k === end)) o.p[k] = ''; c.p[end] = to || ''; }
export function tidy(els) { let ids = null; for (const c of els) if (c.type === 'cable') for (const k of ['a', 'b']) if (c.p[k]) { ids ||= new Map(els.map(e => [e.id, e])); const s = split(c.p[k]), o = s && ids.get(s[0]); if (!o || !portsOf(o).some(p => p[0] === s[1])) c.p[k] = ''; } }
export function reach(els, c) { const [A, B] = ['a', 'b'].map(k => { const s = split(c.p[k]), o = s && els.find(e => e.id === s[0]); return o ? portAt(o, s[1]).p : null; }); return A && B ? Math.hypot(A[0] - B[0], A[1] - B[1], A[2] - B[2]) + 60 : 0; }   // mm needed, with a little room for the bends

// share of a beam that enters a core. s, v: distance from the axis on the lens; sl, sv: slope; f: focal length for this colour, d: from the lens to the core
export function couple(r, s, v, sl, sv, core, f, d) {
  const b = { z: r.z, zR: r.zR, lam: r.lam, m2: r.m2 }; const open = through(Math.min(5.5, 0.6 * f), s, v, wOf(r)); focusQ(b, f); b.z += d; const l1 = sl - s / f, l2 = sv - v / f, x = s + l1 * d, y = v + l2 * d, w = wOf(b), th = (r.m2 || 1) * lmm(r.lam) / (Math.PI * w0(b));
  if (!core.sm) return 0.92 * open * through(core.a, x, y, w) * through(core.na, l1, l2, th);
  const wm = core.w * r.lam / 780, tm = lmm(r.lam) / (Math.PI * wm); if ((r.m2 || 1) < 1.5) { const m = { z: 0, zR: Math.PI * wm * wm / lmm(r.lam), lam: r.lam }, a = overlap1({ ...b, m2: 1 }, x, l1, m, 0, 0), c = overlap1({ ...b, m2: 1 }, y, l2, m, 0, 0); return 0.92 * open * (a[0] ** 2 + a[1] ** 2) * (c[0] ** 2 + c[1] ** 2); }
  const k = (p, q) => 2 / Math.sqrt((w * w / (wm * wm) + 1) * (th * th / (tm * tm) + 1)) * Math.exp(-2 * p * p / (w * w + wm * wm) - 2 * q * q / (th * th + tm * tm)); return 0.92 * open * k(x, l1) * k(y, l2);
}
const w0 = b => Math.sqrt((b.m2 || 1) * lmm(b.lam) * b.zR / Math.PI);
// the light at the end of a core
export function mouth(r, core) { r.z = 0; if (core.sm) { const w = core.w * r.lam / 780; r.zR = Math.PI * w * w / lmm(r.lam); r.m2 = 1; } else { const w = 0.85 * core.a, t = 0.85 * core.na; r.zR = w / t; r.m2 = Math.PI * w * t / lmm(r.lam); } return r; }
const lens = (el, l) => el.p.k === 'Mirror (all colours)' ? el.p.f : el.p.f * (nGlass('BK7', 588) - 1) / (nGlass('BK7', l) - 1);
// the core sits where the colour you choose is in focus
const seat = el => lens(el, el.p.l0);
export function collIn(r, el, h) { const c = CORES[h.type]; return couple(r, h.s, r.v, r.dx * h.ux + r.dy * h.uy + (el.p.fine || 0) * 1e-3, r.vs + (el.p.tip || 0) * 1e-3, c, lens(el, r.lam), seat(el)); }
export function collOut(r, el, F) {
  const f = lens(el, r.lam); r.z += seat(el); focusQ(r, f); const a = (el.a + (el.p.fine || 0) * 1e-3 / deg) * deg; r.dx = Math.cos(a); r.dy = Math.sin(a); r.vs = (el.p.tip || 0) * 1e-3; r.x = el.x + r.dx * 14; r.y = el.y + r.dy * 14; r.v = 0; r.mask = null; if (F) r.F = F; else delete r.F; return r;
}
// a source with a cable: how much of its light goes in
export function fromSource(r, core) { const m = r.m2 || 1; if (m < 1.5) return core.sm ? 0.6 : 0.9; const f = clamp(wOf(r) / (0.8 * (core.na || 0.13)), 8, 40); return couple(r, 0, 0, 0, 0, core, f, f); }
const hash = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 100003; return h / 100003; };
// light enters the cable in a port and arrives at the other end
export function send(T, r, el, key, how) {
  const q = plugged(T.els, el.id, key); if (!q || r.kind === 'thz' || r.depth > 50) return null; const c = q.c, core = CORES[c.p.type] || CORES['Single mode'], eta = how(r, core, c.p.type), o = { ...r, J: r.J.slice(), P: r.P * eta, depth: r.depth + 1 }; if (eta < 0.01) o.cut = r.cut * Math.max(eta, 1e-7); const I = c.info ||= { in: 0, out: 0, rgb: [] }; I.in += o.P; if (!(o.P > o.cut)) return eta;
  const L = c.p.L * 1000, n = nGlass('Fused silica', r.lam), ng = ngGlass('Fused silica', r.lam); o.P *= 10 ** (-loss(c.p.glass, r.lam) * c.p.L / 10); o.opl += n * L; o.gl += ng * L; I.out += o.P; I.rgb.push([r.lam, o.P]);
  if (r.tau) { o.gdd += gvd('Fused silica', r.lam) * L; if (!core.sm) { const t = core.na ** 2 / (2 * n) * L / 2.99792458e-4, now = tauOf(o); o.gdd = r.tau * Math.sqrt(Math.max(0, (now * now + t * t) - r.tau * r.tau)) / (4 * Math.LN2); } }     // each path in a wide core has its own length
  const s = split(q.to), to = s && T.els.find(e => e.id === s[0]); if (!to) return eta; mouth(o, core); const arrive = x => T.port(to, s[1], x);
  if (core.pm) { o.J = retarder(o.J, 0, 2 * Math.PI * L / 3.2 * (780 / r.lam) + 3 * hash(c.id)); arrive(o); }
  else if (core.sm) { o.J = retarder(retarder(o.J, Math.PI * hash(c.id), 1 + 4 * hash(c.id + 'x')), Math.PI * hash(c.id + 'y'), 1 + 3 * hash(c.id + 'z')); arrive(o); }
  else if (o.un) arrive(o); else { o.un = 1; o.P /= 2; arrive({ ...o, J: [1, 0, 0, 0], coh: o.coh + 'p' }); arrive({ ...o, J: [0, 0, 1, 0], coh: o.coh + 'q' }); }
  return eta;
}
// what happens at a port when light comes out of a cable there
export function arrive(T, el, key, r) {
  if (el.type === 'fcoll') { const o = collOut(r, el, T.frame(el)); el.info = { ...(el.info || {}), out: (el.info?.out || 0) + o.P }; T.emit(o); return; }
  if (el.type === 'fsplit') { const half = (k, i) => send(T, { ...r, P: r.P * 0.47, J: i ? jphase(r.J, Math.PI / 2) : r.J.slice() }, el, k, () => 1); if (key === 'c') { half('1', 0); half('2', 1); } else half('c', key === '2'); return; }
  if (T.isDet(el)) { const a = el.a * deg; r.x = el.x; r.y = el.y; r.v = r.vs = 0; r.dx = -Math.cos(a); r.dy = -Math.sin(a); r.z = 0; r.m2 = 1; r.zR = Math.PI * 0.25 / lmm(r.lam); r.F = T.frame(el); T.detect(el, r, { s: 0, ux: 0, uy: 0 }); }
}
// ---------- the lamps: power for each nm, any scale
const planck = (l, t) => 1 / (l ** 5 * (Math.exp(1.4388e7 / (l * t)) - 1));
export const LAMPS = { 'Halogen': l => planck(l, 2900) / planck(1000, 2900), 'Halogen and deuterium': l => planck(l, 2900) / planck(1000, 2900) + 0.22 * Math.exp(-(l - 340) / 90) + 0.12 * g(l, 656, 5), 'Xenon': l => planck(l, 6000) / planck(500, 6000) + 0.9 * g(l, 825, 9) + 0.6 * g(l, 883, 9) + 0.45 * g(l, 917, 9) + 0.6 * g(l, 980, 10), 'White LED': l => 0.9 * g(l, 452, 14) + g(l, 560, 68) + 1e-4 };
export const SLICE = 12, FIRST = 344, NS = 64;
void H;
