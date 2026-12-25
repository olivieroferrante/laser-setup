import { WR, WY, SLOTS, slotY, axes, toWorld, toLocal, toolWorld, toolLocal, inSlot, freeSlot, firstFull, follow } from './attach.js';
// The robot arm: six joints. Three bring the wrist to a point, three turn the tool.
export const ARM = 250, SHY = 150, TOOL = 130;    // length of each link, height of the shoulder, from the wrist to the centre of the wafer
const D = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t, wrap = a => ((a + 180) % 360 + 360) % 360 - 180;
export const HOME = { x: 300, y: 260, z: 0, h: 0, e: 0, r: 0 };
export function ik(q) {                            // q in the frame of the robot
  const { d, n } = axes(q), w = [q.x - d[0] * TOOL, q.y - d[1] * TOOL, q.z - d[2] * TOOL], r = Math.hypot(w[0], w[2]), y = w[1] - SHY, L = Math.hypot(r, y), ok = L <= 2 * ARM - 3 && L >= 75 && r >= 50 && w[1] > 14 && q.y > 12, l = Math.min(2 * ARM - 1, Math.max(20, L));
  const b = Math.acos(l / (2 * ARM)), g = Math.atan2(y, r); return { ok, yaw: Math.atan2(w[2], w[0]), t1: g + b, t2: g - b, w, d, n };
}
export const reach = q => ik(q).ok;
// a movement between two poses. "arc" turns around the base like a real arm; "line" goes straight.
function between(a, b, t, kind) {
  const s = t * t * (3 - 2 * t), o = { y: lerp(a.y, b.y, s), h: a.h + wrap(b.h - a.h) * s, e: lerp(a.e, b.e, s), r: a.r + wrap(b.r - a.r) * s }; if (kind === 'line') return { ...o, x: lerp(a.x, b.x, s), z: lerp(a.z, b.z, s) };
  // follow the wrist, which must never go over the base
  const W = q => { const { d } = axes(q); return [q.x - d[0] * TOOL, q.z - d[2] * TOOL]; }, A = W(a), B = W(b), ra = Math.hypot(...A), rb = Math.hypot(...B), pa = Math.atan2(A[1], A[0]) / D, pb = pa + wrap(Math.atan2(B[1], B[0]) / D - pa), p = lerp(pa, pb, s) * D, R = lerp(ra, rb, s), hy = Math.max(o.y, 0), { d } = axes(o);
  return { ...o, y: hy, x: Math.cos(p) * R + d[0] * TOOL, z: Math.sin(p) * R + d[2] * TOOL };
}
const dist = (a, b) => Math.max(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z), 2.2 * Math.max(Math.abs(wrap(a.h - b.h)), Math.abs(a.e - b.e), Math.abs(wrap(a.r - b.r))));

// ---------- where to go for each place
function visit(rb, o, slot) {                      // poses of the tool to serve a slot: far, near, there, and out again
  const L = q => toolLocal(rb, q);
  if (o.type === 'rack') { const c = Math.cos(o.a * D), s = Math.sin(o.a * D), y = slotY(slot), at = (f, dy, up = 0) => L({ x: o.x + c * f, y: up || y + dy, z: o.y + s * f, h: o.a + 180, e: 0, r: 0 }); return { high: at(190, 0, 245), low: [at(190, -6), at(0, -6)], there: at(0, 0), up: [at(0, 6), at(190, 6)] }; }
  const [hx, hz] = toWorld(o, 0, o.p.u), c = Math.cos(o.a * D), s = Math.sin(o.a * D), at = (f, y) => L({ x: hx + c * f, y, z: hz + s * f, h: o.a, e: -90, r: 0 }); return { high: at(-14, WY + 175), low: [at(-14, WY)], there: at(0, WY), up: [at(0, WY + 6), at(0, WY + 175)] };
}
export const canServe = (rb, o, slot = 0) => { const v = visit(rb, o, slot); return [v.high, ...v.low, v.there, ...v.up].every(reach); };

// ---------- the program
export const STEPS = { take: 'Take a wafer', put: 'Put the wafer', scan: 'Start the scan', slide: 'Move a slide', goto: 'Go to a position', vac: 'Vacuum', wait: 'Wait' };
export const runs = new Map();
const line = (rb, to) => ({ m: 'line', to }), arc = to => ({ m: 'arc', to });
export function held(els, rb) { return els.find(e => e.type === 'siwafer' && e.at?.k === 'robot' && e.at.id === rb.id); }
// turns one step into movements and actions; gives back a sentence if it can't be done
export function plan(els, rb, s) {
  const o = els.find(e => e.id === s.o), nm = o?.label || 'this place', w = held(els, rb);
  if (s.t === 'take') { if (!o) return 'Choose where to take the wafer.'; if (w) return `The robot already holds ${w.label}. Put it somewhere first.`; const i = o.type === 'rack' ? (s.n === 'next' || s.n == null ? firstFull(els, o) : +s.n) : 0; if (i < 0 || !inSlot(els, o.id, o.type === 'rack' ? i : null)) return s.n === 'next' || s.n == null ? `EMPTY There are no wafers in ${nm}.` : `Slot ${i + 1} of ${nm} is empty.`; if (!canServe(rb, o, i)) return `The robot can't reach ${nm}. Move it nearer, or turn its opening towards the robot.`; const v = visit(rb, o, i); return [arc(v.high), ...v.low.map(q => line(rb, q)), line(rb, v.there), { grab: inSlot(els, o.id, o.type === 'rack' ? i : null).id }, ...v.up.map(q => line(rb, q)), line(rb, { ...v.high })]; }
  if (s.t === 'put') { if (!o) return 'Choose where to put the wafer.'; if (!w) return 'The robot holds no wafer.'; const i = o.type === 'rack' ? (s.n === 'next' || s.n == null ? freeSlot(els, o) : +s.n) : 0; if (i < 0) return `${nm} is full.`; if (inSlot(els, o.id, o.type === 'rack' ? i : null)) return o.type === 'rack' ? `Slot ${i + 1} of ${nm} is already taken.` : `There is already a wafer in ${nm}.`; if (!canServe(rb, o, i)) return `The robot can't reach ${nm}. Move it nearer, or turn its opening towards the robot.`; const v = visit(rb, o, i), up = v.up.slice().reverse(), lo = v.low.slice().reverse(); return [arc(o.type === 'rack' ? v.high : up[0]), ...up.map(q => line(rb, q)), line(rb, v.there), { release: { k: o.type, id: o.id, slot: i } }, ...lo.map(q => line(rb, q)), line(rb, v.high)]; }
  if (s.t === 'goto') { const p = (rb.pts || []).find(q => q.name === s.pt); if (!p) return 'Choose one of the saved positions.'; return [{ m: s.straight ? 'line' : 'arc', to: { ...p.q } }]; }
  if (s.t === 'slide') { if (o?.type !== 'slide') return 'Choose which slide to move.'; return [{ set: o.id, to: Math.min(o.p.L, Math.max(0, +s.v || 0)) }]; }
  if (s.t === 'vac') return [{ vac: s.on !== false }]; if (s.t === 'wait') return [{ wait: Math.max(0, +s.s || 0) }]; if (s.t === 'scan') return [{ scan: 1 }]; return 'Unknown step.';
}
export function nearWafer(els, rb) { const t = toolWorld(rb); let b = null; for (const e of els) { if (e.type !== 'siwafer' || e.at?.k === 'robot' || !e.w3) continue; const d = Math.hypot(e.w3.p[0] - t.x, e.w3.p[1] - t.y, e.w3.p[2] - t.z), n = axes(t).n, al = n[0] * e.w3.X[0] + n[1] * e.w3.X[1] + n[2] * e.w3.X[2]; if (d < 24 && al > 0.94 && (!b || d < b.d)) b = { e, d }; } return b?.e || null; }
export function nearPlace(els, rb) { const t = toolWorld(rb), n = axes(t).n; for (const o of els) { if (o.type === 'rack') for (let i = 0; i < SLOTS; i++) { if (!inSlot(els, o.id, i) && n[1] > 0.94 && Math.hypot(o.x - t.x, slotY(i) - t.y, o.y - t.z) < 22) return { k: 'rack', id: o.id, slot: i }; } if (o.type === 'holder' && !inSlot(els, o.id)) { const [x, z] = toWorld(o, 0, o.p.u); if (Math.hypot(x - t.x, WY - t.y, z - t.z) < 26 && n[0] * Math.cos(o.a * D) + n[2] * Math.sin(o.a * D) > 0.94) return { k: 'holder', id: o.id, slot: 0 }; } } return null; }
export function vacuum(els, rb, on) { const w = held(els, rb); if (on) { if (w) return null; const e = nearWafer(els, rb); if (!e) return 'There is no wafer under the tool.'; e.at = { k: 'robot', id: rb.id }; return null; } if (!w) return null; const p = nearPlace(els, rb); if (!p) return 'Here the wafer would fall. Bring it into a shelf or into a holder.'; w.at = p; return null; }

// hooks: { scanStart(): error or null, scanBusy(), scanDone(wafer label), changed(), said(text) }
export function start(els, rb, hooks, only = null) { if (!rb.prog?.length && !only) return 'The program is empty. Add a step first.'; runs.set(rb.id, { els, i: 0, q: [], hooks, only, n: 0, t: 0, from: null }); return null; }
export function stop(id, why) { const r = runs.get(id); if (!r) return; runs.delete(id); r.hooks.changed?.(); r.hooks.ended?.(id, why); }
export function go(els, rb, to, hooks, kind = 'arc') { runs.set(rb.id, { els, i: 0, q: [{ m: kind, to }], hooks, only: [], n: 0, t: 0, from: null }); }
export function step(els, dt) {                    // called at every frame; true if something moved
  let any = false; for (const [id, r] of [...runs]) {
    const rb = els.find(e => e.id === id); if (!rb || r.els !== els) { runs.delete(id); r.hooks.ended?.(id); continue; } if (r.pause) continue; any = true; let left = dt, guard = 0;
    while (left > 0 && runs.has(id) && guard++ < 40) {
      const c = r.q[0];
      if (!c) { const P = r.only || rb.prog; if (r.i >= P.length) { if (!r.only && rb.p.rep !== 'Once' && P.some(s => s.t === 'take' && (s.n === 'next' || s.n == null)) && r.n < 60) { r.i = 0; r.n++; } else { stop(id, r.only ? null : 'The program is finished.'); break; } } const s = P[r.i], pl = plan(els, rb, s); if (typeof pl === 'string') { const done = pl.startsWith('EMPTY') && r.n > 0; stop(id, done ? 'All the wafers are done.' : pl.replace('EMPTY ', '')); break; } r.q = pl; r.now = r.i; r.i++; r.hooks.step?.(id); continue; }
      if (c.m) { if (!r.from) { r.from = { ...rb.pose }; r.T = Math.max(0.12, dist(r.from, c.to) / (420 * (rb.p.speed || 1))); r.t = 0; if (c.m === 'arc') { let bad = false; for (let k = 1; k <= 12; k++) if (!reach(between(r.from, c.to, k / 12, 'arc'))) bad = true; if (bad) { r.q.unshift({ m: 'line', to: { ...r.from, y: Math.max(r.from.y, 245) } }); if (r.lift || !reach(r.q[0].to)) { r.q.shift(); } r.lift = !r.lift; r.from = null; if (r.lift) continue; r.from = { ...rb.pose }; r.T = Math.max(0.12, dist(r.from, c.to) / (420 * (rb.p.speed || 1))); r.t = 0; } } }
        const use = Math.min(left, r.T - r.t); r.t += use; left -= use; rb.pose = r.t >= r.T - 1e-9 ? { ...c.to } : between(r.from, c.to, r.t / r.T, c.m); if (r.t >= r.T - 1e-9) { rb.pose.h = wrap(rb.pose.h); r.q.shift(); r.from = null; } continue; }
      if (c.grab) { const w = els.find(e => e.id === c.grab); if (w) w.at = { k: 'robot', id }; r.q.shift(); r.hooks.changed?.(); continue; }
      if (c.release) { const w = held(els, rb); if (w) w.at = c.release; r.q.shift(); r.hooks.changed?.(); continue; }
      if ('vac' in c) { const m = vacuum(els, rb, c.vac); r.q.shift(); r.hooks.changed?.(); if (m) stop(id, m); continue; }
      if (c.set) { const o = els.find(e => e.id === c.set); if (!o) { r.q.shift(); continue; } const d = c.to - o.p.pos, u = Math.min(left, Math.abs(d) / 120); left -= u; o.p.pos = Math.abs(d) <= u * 120 + 1e-9 ? c.to : o.p.pos + Math.sign(d) * u * 120; if (o.p.pos === c.to) r.q.shift(); continue; }
      if ('wait' in c) { const u = Math.min(left, c.wait); c.wait -= u; left -= u; if (c.wait <= 0) r.q.shift(); continue; }
      if (c.scan) { if (!c.on) { const m = r.hooks.scanStart(); if (m) { stop(id, m); break; } c.on = 1; left = 0; } else if (r.hooks.scanBusy()) left = 0; else { r.q.shift(); const m = r.hooks.scanDone(); if (m) stop(id, m); } continue; }
      r.q.shift();
    }
  }
  if (any) follow(els); return any;
}
// take from the first shelf, measure in the holder, put in the second shelf
export function autoProgram(els, rb) {
  const near = t => els.filter(e => e.type === t && canServe(rb, e)).sort((a, b) => Math.hypot(a.x - rb.x, a.y - rb.y) - Math.hypot(b.x - rb.x, b.y - rb.y)), R = near('rack').sort((a, b) => +!inSlot(els, a.id) - +!inSlot(els, b.id)), H = near('holder')[0]; if (R.length < 2 && !(R.length && H)) return 'The robot needs two shelves within reach, with the opening towards it.'; const A = R[0], B = R[1] || R[0];
  rb.prog = [{ t: 'take', o: A.id, n: 'next' }, ...(H ? [{ t: 'put', o: H.id }, { t: 'scan' }, { t: 'take', o: H.id }] : []), { t: 'put', o: B.id, n: 'next' }]; rb.p.rep = 'Until the shelf is empty'; return null;
}
