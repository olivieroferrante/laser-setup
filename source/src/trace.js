import { deg, advance, wOf } from './optics.js';
import { PARTS } from './parts.js';
import { follow } from './attach.js';
export const TABLE = { w: 1500, h: 900 };
const EPS = 1e-6;
export function segmentsOf(els) {               // every part becomes one or more straight segments on the table
  const out = []; for (const el of els) { const c = Math.cos(el.a * deg), s = Math.sin(el.a * deg), j = el.jit || 0; for (const q of PARTS[el.type].segs(el)) { const a = (el.a + q.a) * deg, x = q.x + j, nx = Math.cos(a), ny = Math.sin(a); out.push({ el, tag: q.tag, x: el.x + x * c - q.y * s, y: el.y + x * s + q.y * c, nx, ny, ux: -ny, uy: nx, h: q.h }); } } return out;
}
// Follow every beam until it is absorbed or leaves the table.
export function trace(els, env = {}, closed = null) {
  follow(els); for (const e of els) if (e.type === 'siwafer') e.info = null; const segs = segmentsOf(els), beams = [], dets = new Map(), waiting = new Map(), stack = [], spots = [], lost = []; let cur = null;
  const T = { env, els, mem: {}, closed: el => !!closed && closed.has(el.id), emit: r => { if (r.P > r.cut && r.P > 1e-19 && r.depth < 60) stack.push(r); }, detect: (el, r, h) => { if (!dets.has(el.id)) dets.set(el.id, []); dets.get(el.id).push({ r: { ...r }, s: h.s, v: r.v, sl: r.dx * h.ux + r.dy * h.uy, sv: r.vs }); },
    jump: (a, b) => beams.push({ r0: { ...a }, x2: b.x, y2: b.y, L: Math.hypot(a.x - b.x, a.y - b.y), n: 1 }), inside: (r, L, n) => { beams.push({ r0: { ...r }, x2: r.x + r.dx * L, y2: r.y + r.dy * L, L, n }); const o = r.opl; advance(r, L); r.opl = o + L * n; r.gl = o + L * n; } };
  for (const el of els) if (PARTS[el.type].emit && !el.off) for (const r of PARTS[el.type].emit(el)) stack.push(r);
  let guard = 0;
  while (guard++ < 5000) {
    if (!stack.length) {                         // all the free beams are done: now the crystals where several beams meet
      let pick = null; for (const [id, w] of waiting) { const m = Math.min(...w.hits.map(x => x.r.gl)); if (!pick || m < pick.m) pick = { id, w, m }; } if (!pick) break;
      waiting.delete(pick.id); PARTS[pick.w.el.type].join(pick.w.hits.map(x => ({ r: { ...x.r, depth: x.r.depth + 1 }, h: x.h })), pick.w.el, T); continue;
    }
    const r = stack.pop(); let L = Infinity, hit = null;
    for (const q of segs) { const c = r.dx * q.nx + r.dy * q.ny; if (Math.abs(c) < 1e-7) continue; const t = ((q.x - r.x) * q.nx + (q.y - r.y) * q.ny) / c; if (t < 1e-3 || t > L) continue; const s = (r.x + r.dx * t - q.x) * q.ux + (r.y + r.dy * t - q.y) * q.uy; if (Math.abs(s) > q.h) continue; L = t; hit = { q, s, c }; }
    let edge = false; if (!hit) { const tx = r.dx > EPS ? (TABLE.w / 2 - r.x) / r.dx : r.dx < -EPS ? (-TABLE.w / 2 - r.x) / r.dx : 1e9, ty = r.dy > EPS ? (TABLE.h / 2 - r.y) / r.dy : r.dy < -EPS ? (-TABLE.h / 2 - r.y) / r.dy : 1e9; L = Math.max(0, Math.min(tx, ty)); edge = true; }
    const r0 = { ...r }; advance(r, L); if (r.mask) r.mask = { ...r.mask, B: r.mask.B + L * r.mask.D }; if (r.kind === 'thz') r.airL = (r.airL || 0) + L; beams.push({ r0, x2: r.x, y2: r.y, L, n: 1, edge }); if (edge) { if (r.P > 1e-3 && r.kind !== 'thz') lost.push(r); continue; }
    r.depth++; const q = hit.q, h = { s: hit.s, cos: hit.c, front: hit.c < 0, tag: q.tag, nx: q.nx, ny: q.ny, ux: q.ux, uy: q.uy }; spots.push({ x: r.x, y: r.y, v: r.v, P: r.P, lam: r.lam, w: wOf(r), el: q.el, tag: q.tag, nx: q.nx, ny: q.ny, front: h.front });
    if (q.tag === 'body') continue; const D = PARTS[q.el.type];
    if (D.defer) { if (!waiting.has(q.el.id)) waiting.set(q.el.id, { el: q.el, hits: [] }); waiting.get(q.el.id).hits.push({ r: { ...r }, h }); } else D.hit(r, q.el, h, T);
  }
  return { beams, dets, spots, lost };
}
