// Who is standing on whom. A part can sit on a slide (el.on), a wafer can be in a shelf, in a holder or on a robot (el.at).
// follow() puts every carried part where its carrier is. It uses only numbers, so it can be tested without graphics.
const D = Math.PI / 180;
export const WR = 75, WY = 95, SLOTS = 5, slotY = i => 30 + i * 26;       // radius of a 6 inch wafer, height of its centre when it stands, slots of a shelf
export const PLATE = [120, 110];                                          // plate of the slide, mm
const cs = a => [Math.cos(a * D), Math.sin(a * D)];
export const toWorld = (o, x, y) => { const [c, s] = cs(o.a); return [o.x + x * c - y * s, o.y + x * s + y * c]; };
export const toLocal = (o, x, y) => { const [c, s] = cs(o.a), u = x - o.x, v = y - o.y; return [u * c + v * s, -u * s + v * c]; };
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const plateX = s => -s.p.L / 2 + s.p.pos;
export const canRide = e => !['slide', 'robot', 'rack', 'siwafer', 'hene', 'green', 'amp', 'qsw', 'fs', 'white', 'spechr', 'post', 'bar', 'bridge', 'oshelf', 'pipe', 'thing'].includes(e.type) && !e.up && e.at?.k !== 'robot';
// direction of the tool (d) and of the face of the wafer (n) from heading, tilt and roll
export function axes(q) { const [ch, sh] = cs(q.h), [ce, se] = cs(q.e), [cr, sr] = cs(q.r), d = [ce * ch, se, ce * sh], u = [-se * ch, ce, -se * sh], v = cross(d, u); return { d, n: [0, 1, 2].map(i => u[i] * cr + v[i] * sr) }; }
export function toolWorld(rb) { const [x, z] = toWorld(rb, rb.pose.x, rb.pose.z); return { x, y: rb.pose.y, z, h: rb.pose.h + rb.a, e: rb.pose.e, r: rb.pose.r }; }
export const toolLocal = (rb, q) => { const [x, z] = toLocal(rb, q.x, q.z); return { x, y: q.y, z, h: q.h - rb.a, e: q.e, r: q.r }; };
export function follow(els) {
  let by = null; const get = id => (by ||= new Map(els.map(e => [e.id, e]))).get(id);
  for (const e of els) if (e.on) { const s = get(e.on.id); if (!s || s.type !== 'slide') { delete e.on; continue; } [e.x, e.y] = toWorld(s, plateX(s) + e.on.x, e.on.y); e.a = s.a + e.on.a; }
  for (const e of els) if (e.type === 'robot') { e.hold = null; e.gw = null; }
  for (const e of els) { let at = e.at, o = at && get(at.id); if (at && !o) { delete e.at; at = null; } if (at?.k === 'robot') { o.hold = e.id; o.gw = at.w ?? null; } if (e.type !== 'siwafer') { if (at?.k !== 'robot') { if (at) delete e.at; if (e.w3) { delete e.w3; delete e.air; } continue; } const t = toolWorld(o), { d, n } = axes(t), U = d.map(v => -v), k = cross(n, U), [c, s] = cs(at.off), X = n.map((v, i) => c * v + s * k[i]), p = [t.x - U[0] * at.gy, t.y - U[1] * at.gy, t.z - U[2] * at.gy]; e.w3 = { p, X, Y: U }; e.x = p[0]; e.y = p[2]; if (Math.hypot(X[0], X[2]) > 0.05) e.a = Math.atan2(X[2], X[0]) / D; e.air = Math.abs(p[1]) > 6 || U[1] < 0.999; continue; }
    if (at?.k === 'rack') { const [c, s] = cs(o.a); e.x = o.x; e.y = o.y; e.a = o.a; e.w3 = { p: [o.x, slotY(at.slot), o.y], X: [0, 1, 0], Y: [c, 0, s] }; }
    else if (at?.k === 'robot') { const t = toolWorld(o), { d, n } = axes(t), cup = at.how === 'cup', f = at.side || 1, X = cup ? d.map(v => -f * v) : n; e.x = t.x; e.y = t.z; e.w3 = { p: [t.x, t.y, t.z], X, Y: cup ? n : d.map(v => -v) }; if (Math.hypot(X[0], X[2]) > 0.05) e.a = Math.atan2(X[2], X[0]) / D; }
    else { if (at) { [e.x, e.y] = toWorld(o, 0, o.p.u); e.a = o.a; } const [c, s] = cs(e.a); e.w3 = { p: [e.x, WY, e.y], X: [c, 0, s], Y: [0, 1, 0] }; } }
}
export function ride(els, e) {                    // after a move: is the part on the plate of a slide?
  if (!canRide(e)) return null; for (const s of els) { if (s.type !== 'slide' || s === e) continue; const [x, y] = toLocal(s, e.x, e.y), u = x - plateX(s); if (Math.abs(u) <= PLATE[0] / 2 && Math.abs(y) <= PLATE[1] / 2) { e.on = { id: s.id, x: u, y, a: e.a - s.a }; return s; } } delete e.on; return null;
}
export const inSlot = (els, id, slot) => els.find(e => e.type === 'siwafer' && e.at?.id === id && (slot == null || e.at.slot === slot));
export const freeSlot = (els, rack) => { for (let i = 0; i < SLOTS; i++) if (!inSlot(els, rack.id, i)) return i; return -1; };
export const firstFull = (els, rack) => { for (let i = 0; i < SLOTS; i++) if (inSlot(els, rack.id, i)) return i; return -1; };
export function dropWafer(els, w, max = 95) {     // a wafer let go near a shelf or a holder goes in
  let best = null; for (const o of els) { if (o.type !== 'rack' && o.type !== 'holder') continue; const d = Math.hypot(o.x - w.x, o.y - w.y); if (d > max || (best && d > best.d)) continue; const s = o.type === 'rack' ? freeSlot(els, o) : inSlot(els, o.id) ? -1 : 0; if (s >= 0) best = { o, s, d }; }
  if (best) w.at = { k: best.o.type, id: best.o.id, slot: best.s }; else delete w.at; return best?.o || null;
}
