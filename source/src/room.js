// The room: how many tables, how big, and where. Pure numbers, so it can be tested without graphics.
// A table is { id, name, x, y (its centre), w, h, a (angle) }, in mm. All the tables have the same height: the beams must pass.
import { toWorld, toLocal } from './attach.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), D = Math.PI / 180;
export const FAR = 8000, SMALL = 300, BIG = 5000, MAXT = 12;
export const one = () => [{ id: 'T1', name: 'Table 1', x: 0, y: 0, w: 1500, h: 900, a: 0 }];
export function tablesOf(l) {                      // whatever comes from a file or a link becomes a good list
  if (!Array.isArray(l) || !l.length) return one(); const seen = new Set(), n = (v, d, a, b) => Number.isFinite(+v) ? clamp(+v, a, b) : d;
  return l.slice(0, MAXT).filter(t => t && typeof t === 'object').map((t, i) => { let id = String(t.id || 'T' + (i + 1)).slice(0, 12); while (seen.has(id)) id += 'b'; seen.add(id); return { id, name: String(t.name || 'Table ' + (i + 1)).slice(0, 18), x: n(t.x, 0, -FAR, FAR), y: n(t.y, 0, -FAR, FAR), w: n(t.w, 1500, SMALL, BIG), h: n(t.h, 900, SMALL, BIG), a: n(t.a, 0, -360, 360) }; });
}
export const corners = t => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => toWorld(t, i * t.w / 2, j * t.h / 2));
export function bounds(ts) { let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const t of ts) for (const [x, y] of corners(t)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } return { x0, x1, y0, y1, w: x1 - x0, h: y1 - y0, x: (x0 + x1) / 2, y: (y0 + y1) / 2 }; }
export const inside = (t, x, y, m = 0) => { const [u, v] = toLocal(t, x, y); return Math.abs(u) <= t.w / 2 + m && Math.abs(v) <= t.h / 2 + m; };
export const tableAt = (ts, x, y, m = 0) => ts.find(t => inside(t, x, y, m)) || null;
export const nearest = (ts, x, y) => tableAt(ts, x, y) || ts.reduce((a, t) => { const [u, v] = toLocal(t, x, y), d = Math.hypot(Math.max(0, Math.abs(u) - t.w / 2), Math.max(0, Math.abs(v) - t.h / 2)); return !a || d < a.d ? { t, d } : a; }, null).t;
export const keep = (ts, x, y, m = 12) => { const b = bounds(ts); return [clamp(x, b.x0 + m, b.x1 - m), clamp(y, b.y0 + m, b.y1 - m)]; };
// holes every 25 mm, counted from the middle of the table; half a hole is allowed
export function snap(ts, x, y, s = 12.5) { const t = tableAt(ts, x, y, 1) || { x: 0, y: 0, a: 0 }, [u, v] = toLocal(t, x, y), [X, Y] = toWorld(t, Math.round(u / s) * s, Math.round(v / s) * s); return [+X.toFixed(4), +Y.toFixed(4)]; }
// distance from the front left corner of its table: to the right, and towards the back
export function fromCorner(ts, x, y) { const t = tableAt(ts, x, y, 1); if (!t) return null; const [u, v] = toLocal(t, x, y); return { t, right: u + t.w / 2, back: t.h / 2 - v }; }
// how far a beam goes before it is over nothing: it may cross from one table to the next. spans: [from, to, table]
export function along(ts, r) {
  const out = []; for (const t of ts) { const c = Math.cos(t.a * D), s = Math.sin(t.a * D), [x, y] = toLocal(t, r.x, r.y), dx = r.dx * c + r.dy * s, dy = -r.dx * s + r.dy * c; let a = -1e9, b = 1e9; for (const [p, d, w] of [[x, dx, t.w / 2], [y, dy, t.h / 2]]) { if (Math.abs(d) < 1e-9) { if (Math.abs(p) > w) b = -1; continue; } const u = (-w - p) / d, v = (w - p) / d; a = Math.max(a, Math.min(u, v)); b = Math.min(b, Math.max(u, v)); } if (b > 0 && b > a) out.push([Math.max(0, a), b, t]); } return out.sort((a, b) => a[0] - b[0]);
}
export const exit = (ts, r) => { const s = along(ts, r); return s.length ? Math.max(...s.map(q => q[1])) : 300; };
// free space between two tables, 0 if they touch; -1 if one is over the other
export function between(a, b) { return apart(corners(a), corners(b)); }
export function apart(P, Q) {                      // distance between two convex shapes
  let over = true; for (const S of [P, Q]) for (let i = 0; i < S.length && over; i++) { const [x0, y0] = S[i], [x1, y1] = S[(i + 1) % S.length], nx = y1 - y0, ny = x0 - x1, f = K => K.map(([x, y]) => x * nx + y * ny), p = f(P), q = f(Q), L = Math.hypot(nx, ny) || 1; if (Math.min(...p) >= Math.max(...q) - 1e-3 * L || Math.min(...q) >= Math.max(...p) - 1e-3 * L) over = false; } if (over) return -1;
  let d = 1e9; for (const [S, R] of [[P, Q], [Q, P]]) for (const [x, y] of S) for (let i = 0; i < R.length; i++) { const [a, b] = R[i], [c, e] = R[(i + 1) % R.length], dx = c - a, dy = e - b, t = clamp(((x - a) * dx + (y - b) * dy) / (dx * dx + dy * dy || 1), 0, 1); d = Math.min(d, Math.hypot(x - a - t * dx, y - b - t * dy)); } return d < 0.01 ? 0 : d;
}
// put table t on one side of table o with some free space between them
export function beside(t, o, side, gap) { const [i, j] = { right: [1, 0], left: [-1, 0], front: [0, 1], behind: [0, -1] }[side]; t.a = o.a; [t.x, t.y] = toWorld(o, i * (o.w / 2 + gap + t.w / 2), j * (o.h / 2 + gap + t.h / 2) + (i ? (o.h - t.h) / 2 : 0)); }
// ---------- the meter: every end is a point, or a part that can move
export const end = (els, p) => { const e = p.id && els.find(q => q.id === p.id); return e ? { x: e.x, y: e.y, e } : { x: p.x, y: p.y, e: null }; };
export function measure(els, m, size) {
  const a = end(els, m.a), b = end(els, m.b), dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy), q = { a, b, L, dx: Math.abs(dx), dy: Math.abs(dy), ns: L / 299.792458, ang: Math.atan2(-dy, dx) / D };
  if (a.e && b.e && a.e !== b.e) { const f = e => { const [w, h] = size(e); return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => toWorld(e, i * w / 2, j * h / 2)); }; q.free = apart(f(a.e), f(b.e)); } return q;
}
export const measOf = l => (Array.isArray(l) ? l : []).filter(m => m && [m.a, m.b].every(p => p && (typeof p.id === 'string' || (Number.isFinite(p.x) && Number.isFinite(p.y))))).slice(0, 60);
// ---------- what holds a part that hangs, at the point x, y: height of the lowest thing over it
export function holdAt(els, x, y, min = 145) {
  let h = null; for (const e of els) { const [u, v] = toLocal(e, x, y), p = e.p; let z = null; if (e.type === 'bridge' && Math.abs(u) <= 45 && Math.abs(v) <= p.L / 2) z = p.h; if (e.type === 'bar' && Math.abs(v) <= 45 && Math.abs(u) <= p.L / 2) z = p.z; if (e.type === 'oshelf' && Math.abs(u) <= p.D / 2 && Math.abs(v) <= p.L / 2) z = p.h; if (z !== null && z >= min && (h === null || z < h)) h = z; } return h;
}
// is a bar held? every end region needs a post, a bridge or a shelf that arrives right under it
export function barHeld(els, b) { if (b.p.z < 1) return true; const ok = s => els.some(e => { if (e === b) return false; const [u, v] = toLocal(b, e.x, e.y), near = Math.abs(v) < 45 && u * s > -1 && Math.abs(u) <= b.p.L / 2 + 5; if (e.type === 'post') return near && Math.abs(e.p.h - b.p.z) < 2; if (e.type === 'thing') return near && Math.abs(e.p.z + e.p.h - b.p.z) < 2; for (const k of [0.35, 0.7, 0.98]) { const [x, y] = toWorld(b, s * k * b.p.L / 2, 0), [p, q] = toLocal(e, x, y); if (e.type === 'oshelf' && Math.abs(p) <= e.p.D / 2 && Math.abs(q) <= e.p.L / 2 && Math.abs(e.p.h + 12 - b.p.z) < 2) return true; if (e.type === 'bridge' && Math.abs(p) <= 25 && Math.abs(q) <= e.p.L / 2 && Math.abs(e.p.h + 40 - b.p.z) < 2) return true; if (e.type === 'bar' && Math.abs(q) <= 25 && Math.abs(p) <= e.p.L / 2 && Math.abs(e.p.z + 40 - b.p.z) < 2) return true; } return false; }); return ok(1) && ok(-1); }

// ---------- where the foot of a part is: under it, or beside it if the part is tilted like on a right angle clamp
export function footOf(e) { const b = (e.tilt || 0) * D, z = e.z ?? 70, k = e.up ? -1 : 1, off = k * 70 * Math.sin(b); return { x: e.x + off * Math.cos(e.a * D), y: e.y + off * Math.sin(e.a * D), z: z - k * 70 * Math.cos(b) }; }
// the highest thing under a height at a point: the table (0), a shelf, a box, a bar
export function floorAt(els, x, y, z, not) { let h = 0; for (const e of els) { if (e === not) continue; const p = e.p, [u, v] = toLocal(e, x, y); let t = null; if (e.type === 'oshelf' && Math.abs(u) <= p.D / 2 && Math.abs(v) <= p.L / 2) t = p.h + 12; if (e.type === 'thing' && Math.abs(u) <= p.w / 2 && Math.abs(v) <= p.d / 2) t = p.z + p.h; if (e.type === 'bar' && Math.abs(u) <= p.L / 2 && Math.abs(v) <= 20) t = p.z + 40; if (e.type === 'bridge' && Math.abs(u) <= 20 && Math.abs(v) <= p.L / 2) t = p.h + 40; if (t !== null && t <= z + 1 && t > h) h = t; } return h; }
