import { deg, advance, wOf } from './optics.js';
import { PARTS } from './parts.js';
import { follow } from './attach.js';
import { airCW } from './thz.js';
import { plugged, send, arrive, fromSource } from './fibre.js';
import { one, exit, tableAt } from './room.js';
import { WORLD, H, dot, along, unit, is3d, frameOf, world, into, solids, faces } from './frames.js';
const ONE = one();
export function segmentsOf(els) {               // every part becomes one or more straight segments on the table
  const out = []; for (const el of els) { if (el.air) continue; const c = Math.cos(el.a * deg), s = Math.sin(el.a * deg), j = el.jit || 0; for (const q of PARTS[el.type].segs(el)) { const a = (el.a + q.a) * deg, x = q.x + j, nx = Math.cos(a), ny = Math.sin(a); out.push({ el, tag: q.tag, r: q.r, x: el.x + x * c - q.y * s, y: el.y + x * s + q.y * c, nx, ny, ux: -ny, uy: nx, h: q.h }); } } return out;
}
// the same segments as plates in the room
function plates(els, segs, frame) {
  const out = []; for (const el of els) if (!el.air && solids(el)) out.push(...faces(el)); for (const q of segs) { const el = q.el; if (solids(el) || el.type === 'siwafer') continue; const F = frame(el), up = F === WORLD || !el.tilt, X = F.X, Y = F.Y, m = (a, b) => [a * X[0] + b * Y[0], a * X[1] + b * Y[1], a * X[2] + b * Y[2]], round = q.tag !== 'body', hh = el.type === 'pipe' ? 20 : Math.min(q.h, 30); out.push({ ...q, F, c: along(m(q.x, q.y), F.O, 1), n: m(q.nx, q.ny), u: m(q.ux, q.uy), w: F.Z, lo: round || el.type === 'pipe' ? -hh : up ? -H : -45, hi: round || el.type === 'pipe' ? hh : 42, round }); }
  for (const el of els) if (el.type === 'siwafer' && el.w3 && el.at?.k !== 'rack') { const F = frame(el), c = Math.cos(el.a * deg), s = Math.sin(el.a * deg), m = (a, b) => [0, 1, 2].map(i => a * F.X[i] + b * F.Y[i]); out.push({ el, tag: 'face', F, x: el.x, y: el.y, nx: c, ny: s, ux: -s, uy: c, c: along(m(el.x, el.y), F.O, 1), n: m(c, s), u: m(-s, c), w: F.Z, h: 75, lo: -75, hi: 75, round: true }); } return out;
}
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
// Follow every beam until it is absorbed or leaves the table.
export function trace(els, env = {}, closed = null) {
  follow(els); for (const e of els) if (['siwafer', 'cable', 'fcoll'].includes(e.type)) e.info = null; const three = env.three || els.some(is3d), Fs = new Map(), frame = el => { let F = Fs.get(el.id); if (!F) Fs.set(el.id, F = frameOf(el)); return F; }, flat = segmentsOf(els), segs = three ? plates(els, flat, frame) : flat, beams = [], dets = new Map(), waiting = new Map(), stack = [], spots = [], lost = []; let cur = null;
  const seen = (r, L, x) => { if (!three) return x; const [P, d] = world(r), Q = along(P, d, L); return { ...x, r0: { ...r, x: P[0], y: P[1], v: P[2] - H, dx: d[0], dy: d[1], vs: d[2] }, x2: Q[0], y2: Q[1] }; };
  const T = { env, els, mem: {}, frame: el => three ? frame(el) : undefined, three, closed: el => !!closed && closed.has(el.id), emit: r => { if (r.P > r.cut && r.P > 1e-19 && r.depth < 60) stack.push(r); }, detect: (el, r, h) => { if (!dets.has(el.id)) dets.set(el.id, []); const P = r.cw && env.humid ? r.P * airCW(r.airL || 0, r.cw) : r.P; dets.get(el.id).push({ r: { ...r, P }, s: h.s, v: r.v, sl: r.dx * h.ux + r.dy * h.uy, sv: r.vs }); },
    send: (r, el, key, how) => send(T, r, el, key, how), port: (el, key, r) => arrive(T, el, key, r), isDet: el => !!PARTS[el.type].det,
    jump: (a, b) => { if (three) { const [P] = world(a), [Q] = world(b), L = Math.hypot(...sub(Q, P)) || 1e-9, d = unit(sub(Q, P)); beams.push({ r0: { ...a, x: P[0], y: P[1], v: P[2] - H, dx: d[0], dy: d[1], vs: d[2] }, x2: Q[0], y2: Q[1], L, n: 1 }); } else beams.push({ r0: { ...a }, x2: b.x, y2: b.y, L: Math.hypot(a.x - b.x, a.y - b.y), n: 1 }); }, inside: (r, L, n) => { beams.push(seen(r, L, { r0: { ...r }, x2: r.x + r.dx * L, y2: r.y + r.dy * L, L, n })); const o = r.opl; advance(r, L); r.opl = o + L * n; r.gl = o + L * n; } };
  for (const el of els) if (PARTS[el.type].emit && !el.off) { const c = plugged(els, el.id); for (const r of PARTS[el.type].emit(el)) { if (c) { send(T, r, el, '', fromSource); continue; } if (three) r.F = frame(el); stack.push(r); } }
  let guard = 0;
  while (guard++ < 9000) {
    if (!stack.length) {                         // all the free beams are done: now the crystals where several beams meet
      let pick = null; for (const [id, w] of waiting) { const m = Math.min(...w.hits.map(x => x.r.gl)); if (!pick || m < pick.m) pick = { id, w, m }; } if (!pick) break;
      waiting.delete(pick.id); PARTS[pick.w.el.type].join(pick.w.hits.map(x => ({ r: { ...x.r, depth: x.r.depth + 1 }, h: x.h })), pick.w.el, T); continue;
    }
    const r = stack.pop(); let L = Infinity, hit = null;
    if (three) {                                  // the beam and the plates in the room
      const [P, d] = world(r); for (const q of segs) { const c = dot(d, q.n); if (Math.abs(c) < 1e-7) continue; const t = dot(sub(q.c, P), q.n) / c; if (t < 1e-3 || t > L) continue; const k = sub(along(P, d, t), q.c), s = dot(k, q.u), w = dot(k, q.w); if (Math.abs(s) > q.h || w < q.lo || w > q.hi || (q.round && (s / q.h) ** 2 + (w / q.hi) ** 2 > 1.0001)) continue; L = t; hit = { q, s, c }; }
      let way = ''; if (!hit) { const m = Math.hypot(d[0], d[1]); L = m > 1e-6 ? exit(env.tables || ONE, { x: P[0], y: P[1], dx: d[0] / m, dy: d[1] / m }) / m : 1e9; if (d[2] > 1e-6) { const k = (1500 - P[2]) / d[2]; if (k < L) { L = k; way = 'up'; } } if (d[2] < -1e-6) { let k = -P[2] / d[2], Q = along(P, d, k); if (!tableAt(env.tables || ONE, Q[0], Q[1])) k = (-760 - P[2]) / d[2]; if (k < L) { L = k; way = 'down'; } } }
      const e = along(P, d, L), r0 = { ...r, x: P[0], y: P[1], v: P[2] - H, dx: d[0], dy: d[1], vs: d[2] }; r.vs = 0; advance(r, L); if (r.mask) r.mask = { ...r.mask, B: r.mask.B + L * r.mask.D }; if (r.kind === 'thz') r.airL = (r.airL || 0) + L; beams.push({ r0, x2: e[0], y2: e[1], L, n: 1, edge: !hit }); if (!hit) { if (r.P > 1e-3 && r.kind !== 'thz') lost.push(Object.assign(r, { way })); continue; }
      const q = hit.q, G = q.F || WORLD; into(r, G, e, d); r.hit3 = [e, q.n];
    } else {
    for (const q of segs) { const c = r.dx * q.nx + r.dy * q.ny; if (Math.abs(c) < 1e-7) continue; const t = ((q.x - r.x) * q.nx + (q.y - r.y) * q.ny) / c; if (t < 1e-3 || t > L) continue; const s = (r.x + r.dx * t - q.x) * q.ux + (r.y + r.dy * t - q.y) * q.uy; if (Math.abs(s) > q.h) continue; L = t; hit = { q, s, c }; }
    let edge = false; if (!hit) { L = exit(env.tables || ONE, r); edge = true; }
    const r0 = { ...r }; advance(r, L); if (r.mask) r.mask = { ...r.mask, B: r.mask.B + L * r.mask.D }; if (r.kind === 'thz') r.airL = (r.airL || 0) + L; beams.push({ r0, x2: r.x, y2: r.y, L, n: 1, edge }); if (edge) { if (r.P > 1e-3 && r.kind !== 'thz') lost.push(r); continue; }
    }
    r.depth++; const q = hit.q, e3 = r.hit3, h = { s: hit.s, cos: hit.c, front: hit.c < 0, tag: q.tag, nx: q.nx, ny: q.ny, ux: q.ux, uy: q.uy }; delete r.hit3; if (q.F && q.nx !== undefined) h.cos = r.dx * q.nx + r.dy * q.ny; spots.push({ s: hit.s, n3: e3?.[1], x: e3 ? e3[0][0] : r.x, y: e3 ? e3[0][1] : r.y, v: e3 ? e3[0][2] - H : r.v, P: r.P, lam: r.lam, slice: r.slice, w: wOf(r), el: q.el, tag: q.tag, nx: q.nx, ny: q.ny, front: h.front });
    if (q.tag === 'body') continue; const D = PARTS[q.el.type];
    if (D.defer) { if (!waiting.has(q.el.id)) waiting.set(q.el.id, { el: q.el, hits: [] }); waiting.get(q.el.id).hits.push({ r: { ...r }, h }); } else D.hit(r, q.el, h, T);
  }
  return { beams, dets, spots, lost };
}
