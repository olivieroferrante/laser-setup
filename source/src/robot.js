import { WR, WY, slotsOf, slotY, MZ, axes, toWorld, toLocal, toolWorld, toolLocal, inSlot, freeSlot, firstFull, follow, ride, canRide, carries, plateOf } from './attach.js';
import { bulk } from './size.js';
// The robot arm: six joints. Three bring the wrist to a point, three turn the tool. "Pose" is always the working point of the tool.
export const ARM = 250, SHY = 150, TOOL = 130;    // length of each link, height of the shoulder, length of the usual fork
const D = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t, wrap = a => ((a + 180) % 360 + 360) % 360 - 180;
export const TOOLS = ['Fork', 'Suction cup', 'Gripping hand'], HOW = { Fork: 'fork', 'Suction cup': 'cup', 'Gripping hand': 'hand' };
// from the wrist to the working point: centre of the wafer, rim of the cup, a little above the tips of the fingers
export const lenOf = (rb, tool = rb.p?.tool) => { const p = rb.p || {}; return tool === 'Suction cup' ? 46 + (p.cl ?? 40) : tool === 'Gripping hand' ? 40 + (p.gl ?? 60) : p.fl ?? TOOL; };
export const HOME = { x: 300, y: 260, z: 0, h: 0, e: 0, r: 0 }, homeOf = rb => ({ ...HOME, x: 170 + lenOf(rb) });
export function ik(q, T = TOOL) {                  // q in the frame of the robot, T length of the tool
  const { d, n } = axes(q), w = [q.x - d[0] * T, q.y - d[1] * T, q.z - d[2] * T], r = Math.hypot(w[0], w[2]), y = w[1] - SHY, L = Math.hypot(r, y), ok = L <= 2 * ARM - 3 && L >= 75 && r >= 50 && w[1] > 14 && q.y > 5, l = Math.min(2 * ARM - 1, Math.max(20, L));
  const b = Math.acos(l / (2 * ARM)), g = Math.atan2(y, r); return { ok, yaw: Math.atan2(w[2], w[0]), t1: g + b, t2: g - b, w, d, n };
}
export const reach = (q, T) => ik(q, T).ok;
// the wrist stays where it is when the tool changes or gets longer
export function fitTool(rb) { const L = lenOf(rb); if (rb.pose && rb.tl !== undefined && rb.tl !== L) { const { d } = axes(rb.pose), k = L - rb.tl; rb.pose = { ...rb.pose, x: rb.pose.x + d[0] * k, y: rb.pose.y + d[1] * k, z: rb.pose.z + d[2] * k }; if (!reach(rb.pose, L)) rb.pose = homeOf(rb); } rb.tl = L; }
// a movement between two poses. "arc" turns around the base like a real arm; "line" goes straight.
function between(a, b, t, kind, T) {
  const s = t * t * (3 - 2 * t), o = { y: lerp(a.y, b.y, s), h: a.h + wrap(b.h - a.h) * s, e: lerp(a.e, b.e, s), r: a.r + wrap(b.r - a.r) * s }; if (kind === 'line') return { ...o, x: lerp(a.x, b.x, s), z: lerp(a.z, b.z, s) };
  // follow the wrist, which must never go over the base
  const W = q => { const { d } = axes(q); return [q.x - d[0] * T, q.z - d[2] * T]; }, A = W(a), B = W(b), ra = Math.hypot(...A), rb = Math.hypot(...B), pa = Math.atan2(A[1], A[0]) / D, pb = pa + wrap(Math.atan2(B[1], B[0]) / D - pa), p = lerp(pa, pb, s) * D, R = lerp(ra, rb, s), hy = Math.max(o.y, 0), { d } = axes(o);
  return { ...o, y: hy, x: Math.cos(p) * R + d[0] * T, z: Math.sin(p) * R + d[2] * T };
}
const dist = (a, b) => Math.max(Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z), 2.2 * Math.max(Math.abs(wrap(a.h - b.h)), Math.abs(a.e - b.e), Math.abs(wrap(a.r - b.r))));

// ---------- which tool can take what
export const held = (els, rb) => els.find(e => e.at?.k === 'robot' && e.at.id === rb.id);
const topOf = e => (e.p.z || 0) + e.p.h, width = e => Math.min(...bulk(e));
// a sentence if this tool can't take this part, otherwise null
export function cant(rb, e, tool) {
  const p = rb.p, wafer = e.type === 'siwafer'; if (!wafer && !canRide(e) && e.type !== 'thing') return `${e.label} is too heavy, or it is fixed.`; if (['holder', 'mask', 'motor'].includes(e.type)) return `${e.label} is fixed.`; if (e.up) return `${e.label} hangs from above. The robot takes only what stands on the table.`;
  if (tool === 'Fork') return !wafer ? 'The fork takes only wafers.' : p.fw > 120 ? 'The fork is too wide for the shelf and for the holder. Make it narrower than 120 mm.' : null;
  if (tool === 'Suction cup') { if (wafer) return e.at?.k === 'rack' ? 'The suction cup does not fit between the wafers of a shelf. Use the fork.' : p.cd > 130 ? 'The suction cup is wider than the flat part of the wafer.' : null; if (e.type !== 'thing') return 'The suction cup needs a flat face. Use the gripping hand.'; return p.cd > width(e) ? `The suction cup is ${p.cd} mm wide, and the top of ${e.label} only ${width(e)} mm.` : null; }
  if (wafer) return 'Fingers would break or scratch a wafer. Use the fork or the suction cup.'; if (width(e) > p.go) return `${e.label} is ${width(e)} mm wide, and the hand opens to ${p.go} mm. Give it a larger opening.`; if (e.type === 'thing' && topOf(e) < 25) return `${e.label} is too low for the fingers.`; return null;
}
export function toolFor(rb, e) { const now = rb.p.tool; let why = cant(rb, e, now); if (!why) return { tool: now }; if (rb.p.swap === 'No') return { why }; let own = null; for (const t of e.type === 'siwafer' ? ['Fork', 'Suction cup'] : ['Gripping hand', 'Suction cup']) { const w = cant(rb, e, t); if (!w) return { tool: t }; own ||= w; } return { why: own }; }

// ---------- where to go for each place: poses far, near, there, and out again
// up: how much it lifts. Far from the base it lifts less, and so it arrives further
const UPS = [170, 125, 85, 55], first = (rb, tool, f) => { let v; for (const u of UPS) { v = f(u); if (can(rb, v, tool)) return v; } return v; };
const visit = (rb, o, slot, tool, side) => first(rb, tool, u => visit1(rb, o, slot, tool, side, u));
function visit1(rb, o, slot, tool, side = 1, lift = 170) {      // a wafer in a shelf, in a holder, or standing on the table
  const L = q => toolLocal(rb, q), c = Math.cos(o.a * D), s = Math.sin(o.a * D);
  if (o.type === 'rack') { const y = slotY(slot, o), top = Math.max(245, slotY(slotsOf(o) - 1, o) + 70), g = Math.min(6, (o.p.gap || 26) / 2 - 7), at = (f, dy, up = 0) => L({ x: o.x + c * f, y: up || y + dy, z: o.y + s * f, h: o.a + 180, e: 0, r: 0 }); return { high: at(190, 0, top), low: [at(190, -g), at(0, -g)], there: at(0, 0), up: [at(0, g), at(190, g)] }; }
  if (o.type === 'mask') { if (tool === 'Suction cup') { const at = y => L({ x: o.x, y, z: o.y, h: o.a, e: -90, r: 0 }); return { high: at(MZ + lift), low: [], there: at(MZ + 0.6), up: [at(MZ + lift)] }; } const at = (f, y) => L({ x: o.x + c * f, y, z: o.y + s * f, h: o.a + 180, e: 0, r: 0 }); return { high: at(205, MZ + lift), low: [at(205, MZ - 8), at(0, MZ - 8)], there: at(0, MZ), up: [at(0, MZ + lift)] }; }
  const [hx, hz] = o.type === 'holder' ? toWorld(o, 0, o.p.u) : [o.x, o.y];
  if (tool === 'Suction cup') { const at = (f, y) => L({ x: hx + c * f * side, y, z: hz + s * f * side, h: o.a + (side > 0 ? 180 : 0), e: 0, r: 0 }); return { high: at(60, WY + lift - 20), low: [at(60, WY)], there: at(0.6, WY), up: [at(0.6, WY + 6), at(0.6, WY + lift - 20)] }; }
  const at = (f, y) => L({ x: hx + c * f, y, z: hz + s * f, h: o.a, e: -90, r: 0 }); return { high: at(-14, WY + lift), low: [at(-14, WY)], there: at(0, WY), up: [at(0, WY + 6), at(0, WY + lift)] };
}
const over = (rb, x, z, h, gy, tool) => first(rb, tool, u => over1(rb, x, z, h, gy, u));
const over1 = (rb, x, z, h, gy, u) => { const at = y => toolLocal(rb, { x, y, z, h, e: -90, r: 0 }); return { high: at(gy + u), low: [], there: at(gy), up: [at(gy + u)] }; };   // from above, for mounts and boxes
const all = v => [v.high, ...v.low, v.there, ...v.up], can = (rb, v, tool) => all(v).every(q => reach(q, lenOf(rb, tool)));
export const canServe = (rb, o, slot = 0) => can(rb, visit(rb, o, slot, 'Fork'), 'Fork');
const gripY = (e, tool) => e.type !== 'thing' ? 78 : tool === 'Suction cup' ? topOf(e) : Math.max(10, topOf(e) - Math.min(18, topOf(e) / 2));
const FAR = (nm, rack) => `${nm} is out of reach: too far from the robot, too near to its base${rack ? ', or its open side looks the wrong way' : ''}.`;
// how to take part e: { v, tool, at } or { why }
const flat = e => e.at?.k === 'mask';
export function takeWay(rb, e, els) {
  const home = e.at && els?.find(q => q.id === e.at.id);
  const t = toolFor(rb, e); if (t.why) return t; const rack = e.at?.k === 'rack' && e.at; if (e.at?.k === 'robot') return { why: `Another robot holds ${e.label}.` };
  if (e.type === 'siwafer') { const tools = t.tool === 'Fork' || rb.p.swap === 'No' || rack ? [t.tool] : [t.tool, 'Fork']; for (const tool of tools) for (const side of tool === 'Fork' || flat(e) ? [1] : [1, -1]) { const o = home && home.type !== 'holder' ? home : rack ? { type: 'rack', p: {}, ...wherePlace(e) } : flat(e) ? { type: 'mask', ...wherePlace(e) } : { type: 'spot', x: e.x, y: e.y, a: e.a }, v = visit(rb, o, rack ? rack.slot : 0, tool, side); if (can(rb, v, tool)) return { v, tool, at: { how: HOW[tool], side } }; } return { why: FAR(rack ? 'The shelf' : e.label, rack) }; }
  const [a, b] = bulk(e), h0 = e.a + (a <= b ? 90 : 0), now = toolWorld(rb).h, h = Math.abs(wrap(h0 - now)) <= 90 ? h0 : h0 + 180, gy = gripY(e, t.tool), v = over(rb, e.x, e.y, h, gy, t.tool); return can(rb, v, t.tool) ? { v, tool: t.tool, at: { how: HOW[t.tool], off: wrap(e.a - h), gy, a0: e.a, w: Math.min(a, b) } } : { why: FAR(e.label) };
}
const wherePlace = e => ({ x: e.x, y: e.y, a: e.a });
// how to put what it holds: o is a shelf, a holder, or a spot { x, y, a? } on the table
export function putWay(rb, w, o, slot = 0) {
  const tool = rb.p.tool; if (w.type !== 'siwafer') { if (['rack', 'holder', 'mask'].includes(o.type)) return { why: 'Only wafers go there.' }; const a = o.a ?? w.at.a0 ?? w.a, v = over(rb, o.x, o.y, a - w.at.off, w.at.gy, tool); return can(rb, v, tool) ? { v, release: null, x: o.x, y: o.y, a: wrap(a) } : { why: FAR('That point') }; }
  if (o.type === 'rack') { if (w.at.how === 'cup') return { why: 'The suction cup does not fit into the shelf. Put the wafer in the holder or on the table, then take it with the fork.' }; const v = visit(rb, o, slot, tool); return can(rb, v, tool) ? { v, release: { k: 'rack', id: o.id, slot }, rack: 1 } : { why: FAR(o.label, 1) }; }
  if (o.type === 'mask') { if (w.at.how === 'cup' && w.at.side === -1) return { why: 'The cup holds the wafer from its back. Put it down and take it again from the front.' }; const v = visit(rb, o, 0, tool); return can(rb, v, tool) ? { v, release: { k: 'mask', id: o.id, slot: 0 }, rack: tool === 'Fork' ? 1 : 0, mask: 1 } : { why: FAR(o.label, 1) }; }
  const side = w.at.side || 1; if (o.type === 'holder') { const v = visit(rb, o, 0, tool, side); return can(rb, v, tool) ? { v, release: { k: 'holder', id: o.id, slot: 0 } } : { why: FAR(o.label) }; }
  const az = Math.atan2(o.y - rb.y, o.x - rb.x) / D, tryA = o.a !== undefined ? [o.a] : [90, az + 180, az + 90, az - 90, az, az + 135, az - 135]; for (const a of tryA) { const v = visit(rb, { type: 'spot', x: o.x, y: o.y, a }, 0, tool, side); if (can(rb, v, tool)) return { v, release: null, x: o.x, y: o.y, a: wrap(a) }; } return { why: FAR('That point') };
}

// ---------- the program
export const STEPS = { take: 'Take', put: 'Put', scan: 'Start the scan', slide: 'Move a slide', goto: 'Go to a position', vac: 'Close or open the hand', wait: 'Wait' };
export const runs = new Map();
const line = to => ({ m: 'line', to }), arc = to => ({ m: 'arc', to });
// turns one step into movements and actions; gives back a sentence if it can't be done
export function plan(els, rb, s) {
  const o = els.find(e => e.id === s.o), nm = o?.label || 'this place', w = held(els, rb), next = s.n === 'next' || s.n == null;
  if (s.t === 'take') {
    if (!o) return 'Choose what to take, or from where.'; if (w) return `The robot already holds ${w.label}. Put it somewhere first.`; let e = o; if (o.type === 'rack') { const i = next ? firstFull(els, o) : +s.n; e = i < 0 ? null : inSlot(els, o.id, i); if (!e) return next ? `EMPTY There are no wafers in ${nm}.` : `Slot ${i + 1} of ${nm} is empty.`; } if (o.type === 'holder' || o.type === 'mask') { e = inSlot(els, o.id); if (!e) return `EMPTY There is no wafer in ${nm}.`; }
    const k = takeWay(rb, e, els); if (k.why) return k.why; const { v } = k; return [...(k.tool !== rb.p.tool ? [{ tool: k.tool }] : []), arc(v.high), ...v.low.map(line), line(v.there), { grab: e.id, at: k.at }, ...v.up.map(line), ...(e.at?.k === 'rack' ? [line({ ...v.high })] : [])];
  }
  if (s.t === 'put') {
    if (!w) return 'The robot holds nothing.'; const spot = !s.o || s.o === 'spot'; if (spot && !Number.isFinite(s.x)) return 'Choose where to put it.'; if (!spot && !o) return 'Choose where to put it.';
    let i = 0; if (o?.type === 'rack') { i = next ? freeSlot(els, o) : +s.n; if (i < 0) return `${nm} is full.`; if (inSlot(els, o.id, i)) return `Slot ${i + 1} of ${nm} is already taken.`; } if ((o?.type === 'holder' || o?.type === 'mask') && inSlot(els, o.id)) return `There is already a wafer in ${nm}.`;
    const k = putWay(rb, w, spot ? { type: 'spot', x: s.x, y: s.y, a: s.a } : o, i); if (k.why) return k.why; const { v } = k, up = v.up.slice().reverse(), lo = v.low.slice().reverse(); return [arc(k.rack && !k.mask ? v.high : up[0]), ...up.map(line), line(v.there), { release: k.release, x: k.x, y: k.y, a: k.a }, ...lo.map(line), line(v.high)];
  }
  if (s.t === 'goto') { const p = (rb.pts || []).find(q => q.name === s.pt); if (!p) return 'Choose one of the saved positions.'; if (!reach(p.q, lenOf(rb))) return `With this tool the robot can't reach ${s.pt}.`; return [{ m: s.straight ? 'line' : 'arc', to: { ...p.q } }]; }
  if (s.t === 'slide') { if (o?.type !== 'slide') return 'Choose which slide to move.'; return [{ set: o.id, to: Math.min(o.p.L, Math.max(0, +s.v || 0)) }]; }
  if (s.t === 'vac') return [{ vac: s.on !== false }]; if (s.t === 'wait') return [{ wait: Math.max(0, +s.s || 0) }]; if (s.t === 'scan') return [{ scan: 1 }]; return 'Unknown step.';
}
// ---------- what is near the hand, and what could it do?
// a list of { step, label, d }: d is the distance from the tool. With `max` only what is that near.
export function options(els, rb, max = 1e9) {
  const t = toolWorld(rb), w = held(els, rb), out = [], add = (step, label, p) => { const d = Math.hypot(p[0] - t.x, (p[1] - t.y) * 0.7, p[2] - t.z); if (d <= max) out.push({ step, label, d, p }); };
  if (!w) for (const e of els) { if (e === rb || e.at?.k === 'robot') continue; const wafer = e.type === 'siwafer'; if (Math.hypot(e.x - rb.x, e.y - rb.y) > 760) continue; const k = takeWay(rb, e, els); if (k.why) continue; const at = wafer && e.at, pl = at && els.find(o => o.id === at.id); add(pl ? { t: 'take', o: pl.id, ...(at.k === 'rack' ? { n: firstFull(els, pl) === at.slot ? 'next' : at.slot } : {}) } : { t: 'take', o: e.id }, `Take ${e.label}${pl ? ` from ${pl.label}` : ''}`, wafer ? e.w3.p : [e.x, gripY(e, k.tool), e.y]); }
  else for (const o of els) { if (w.type !== 'siwafer') { if (carries(o) && canRide({ ...w, at: null })) { const u = plateOf(o), [x, z] = toWorld(o, u.x, u.y); if (!putWay(rb, w, { type: 'spot', x, y: z }).why && !els.some(q => q.on?.id === o.id)) add({ t: 'put', o: 'spot', x: Math.round(x * 10) / 10, y: Math.round(z * 10) / 10 }, `Put it on ${o.label}`, [x, w.at.gy, z]); } continue; }
    if (o.type === 'holder' && !inSlot(els, o.id) && !putWay(rb, w, o).why) { const [x, z] = toWorld(o, 0, o.p.u); add({ t: 'put', o: o.id }, `Put it in ${o.label}`, [x, WY, z]); }
    if (o.type === 'mask' && !inSlot(els, o.id) && !putWay(rb, w, o).why) add({ t: 'put', o: o.id }, `Put it in ${o.label}`, [o.x, MZ, o.y]);
    if (o.type === 'rack') { let b = -1; for (let i = 0; i < slotsOf(o); i++) if (!inSlot(els, o.id, i) && (b < 0 || Math.abs(slotY(i, o) - t.y) < Math.abs(slotY(b, o) - t.y))) b = i; if (b >= 0 && !putWay(rb, w, o, b).why) add({ t: 'put', o: o.id, n: max < 1e8 ? b : 'next' }, max < 1e8 ? `Put it in ${o.label}, slot ${b + 1}` : `Put it in ${o.label}`, [o.x, slotY(b, o), o.y]); } }
  return out.sort((a, b) => a.d - b.d);
}
export const here = (els, rb) => { const w = held(els, rb), t = toolWorld(rb), g = v => Math.round(v / 12.5) * 12.5, s = { t: 'put', o: 'spot', x: g(t.x), y: g(t.z) }; return w && !putWay(rb, w, { type: 'spot', x: s.x, y: s.y }).why ? { step: s, label: 'Put it on the table, here below' } : null; };
// close or open the hand exactly where it is
export function vacuum(els, rb, on) {
  const w = held(els, rb), t = toolWorld(rb), { d, n } = axes(t);
  if (on) { if (w) return null; let b = null; for (const e of els) { if (e.at?.k === 'robot' || cant(rb, e, rb.p.tool)) continue; const k = takeWay(rb, e, els); if (k.why || k.tool !== rb.p.tool) continue; const q = toolWorld({ ...rb, pose: k.v.there }), z = axes(q), m = Math.hypot(q.x - t.x, q.y - t.y, q.z - t.z), al = z.d[0] * d[0] + z.d[1] * d[1] + z.d[2] * d[2]; if (m < 26 && al > 0.94 && (!b || m < b.m)) b = { e, k, m }; } if (!b) return 'There is nothing right at the hand. Bring it nearer, or use one of the buttons above.'; b.e.at = { k: 'robot', id: rb.id, ...b.k.at }; if (b.e.type !== 'siwafer') delete b.e.on; return null; }
  if (!w) return null; if (w.type === 'siwafer') { const X = w.w3.X, p = w.w3.p; for (const o of els) { if (o.type === 'rack' && w.at.how !== 'cup') for (let i = 0; i < slotsOf(o); i++) if (!inSlot(els, o.id, i) && X[1] > 0.94 && Math.hypot(o.x - p[0], slotY(i, o) - p[1], o.y - p[2]) < 22) { w.at = { k: 'rack', id: o.id, slot: i }; return null; } if (o.type === 'mask' && !inSlot(els, o.id) && X[1] > 0.94 && Math.hypot(o.x - p[0], MZ - p[1], o.y - p[2]) < 24) { w.at = { k: 'mask', id: o.id, slot: 0 }; return null; } if (o.type === 'holder' && !inSlot(els, o.id)) { const [x, z] = toWorld(o, 0, o.p.u); if (Math.hypot(x - p[0], WY - p[1], z - p[2]) < 26 && Math.abs(X[0] * Math.cos(o.a * D) + X[2] * Math.sin(o.a * D)) > 0.94) { w.at = { k: 'holder', id: o.id, slot: 0 }; return null; } } } if (Math.abs(p[1] - WY) < 14 && Math.abs(X[1]) < 0.2) { delete w.at; return null; } return 'Here the wafer would fall. Bring it into a shelf, into a holder, or down to the table.'; }
  if (Math.abs(w.w3.p[1]) < 14 && w.w3.Y[1] > 0.95) { delete w.at; delete w.w3; delete w.air; ride(els, w); return null; } return 'Here it would fall. Bring it down to the table first.';
}

// hooks: { scanStart(): error or null, scanBusy(), scanDone(wafer label), changed(), said(text) }
export function start(els, rb, hooks, only = null) { if (!rb.prog?.length && !only) return 'The program is empty. Add a step first.'; rb.tl = lenOf(rb); runs.set(rb.id, { els, i: 0, q: [], hooks, only, n: 0, t: 0, from: null }); return null; }
export function stop(id, why) { const r = runs.get(id); if (!r) return; runs.delete(id); r.hooks.changed?.(); r.hooks.ended?.(id, why, r); }
export function go(els, rb, to, hooks, kind = 'arc') { runs.set(rb.id, { els, i: 0, q: [{ m: kind, to }], hooks, only: [], n: 0, t: 0, from: null }); }
export function step(els, dt) {                    // called at every frame; true if something moved
  let any = false; for (const [id, r] of [...runs]) {
    const rb = els.find(e => e.id === id); if (!rb || r.els !== els) { runs.delete(id); r.hooks.ended?.(id); continue; } if (r.pause) continue; any = true; let left = dt, guard = 0;
    while (left > 0 && runs.has(id) && guard++ < 40) {
      const c = r.q[0], T = lenOf(rb);
      if (!c) { const P = r.only || rb.prog; if (r.i >= P.length) { if (!r.only && rb.p.rep !== 'Once' && P.some(s => s.t === 'take' && els.find(e => e.id === s.o)?.type === 'rack' && (s.n === 'next' || s.n == null)) && r.n < 60) { r.i = 0; r.n++; } else { r.good = 1; stop(id, r.only ? null : 'The program is finished.'); break; } } follow(els); const s = P[r.i], pl = plan(els, rb, s); if (typeof pl === 'string') { const done = pl.startsWith('EMPTY') && r.n > 0; stop(id, done ? 'All the wafers are done.' : pl.replace('EMPTY ', '')); break; } r.q = pl; r.now = r.i; r.i++; r.hooks.step?.(id); continue; }
      if (c.m) { if (!r.from) { r.from = { ...rb.pose }; r.T = Math.max(0.12, dist(r.from, c.to) / (420 * (rb.p.speed || 1))); r.t = 0; if (c.m === 'arc') { let bad = false; for (let k = 1; k <= 12; k++) if (!reach(between(r.from, c.to, k / 12, 'arc', T), T)) bad = true; if (bad) { r.q.unshift({ m: 'line', to: { ...r.from, y: Math.max(r.from.y, 245) } }); if (r.lift || !reach(r.q[0].to, T)) { r.q.shift(); } r.lift = !r.lift; r.from = null; if (r.lift) continue; r.from = { ...rb.pose }; r.T = Math.max(0.12, dist(r.from, c.to) / (420 * (rb.p.speed || 1))); r.t = 0; } } }
        const use = Math.min(left, r.T - r.t); r.t += use; left -= use; rb.pose = r.t >= r.T - 1e-9 ? { ...c.to } : between(r.from, c.to, r.t / r.T, c.m, T); if (r.t >= r.T - 1e-9) { rb.pose.h = wrap(rb.pose.h); r.q.shift(); r.from = null; } continue; }
      if (c.tool) { c.w = (c.w ?? 0.5) - left; left = 0; if (c.w <= 0) { rb.tl = T; rb.p.tool = c.tool; fitTool(rb); r.q.shift(); r.hooks.changed?.(); } continue; }
      if (c.grab) { const w = els.find(e => e.id === c.grab); if (w) { w.at = { k: 'robot', id, ...c.at }; if (w.on) delete w.on; } r.q.shift(); r.hooks.changed?.(); continue; }
      if ('release' in c) { const w = held(els, rb); if (w) { if (c.release) w.at = c.release; else { delete w.at; delete w.w3; delete w.air; w.x = c.x; w.y = c.y; w.a = c.a; ride(els, w); } } r.q.shift(); r.hooks.changed?.(); continue; }
      if ('vac' in c) { follow(els); const m = vacuum(els, rb, c.vac); r.q.shift(); r.hooks.changed?.(); if (m) stop(id, m); continue; }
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
void WR; void toLocal;
