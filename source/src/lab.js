import { PARTS, isVolt, isSpec, isCam } from './parts.js';
import { evaluate } from './detect.js';
import { tablesOf, measOf, keep, one } from './room.js';
import { EXPERIMENTS } from './experiments.js';
import { clamp, deg } from './optics.js';
import { follow, ride, canRide, freeSlot, inSlot, MZ, slotsOf, attachMotor } from './attach.js';
import { mirrorFor } from './frames.js';
import { halt } from './drive.js';
import { homeOf, lenOf, reach, runs } from './robot.js';
// The state of the lab: what is on the table, how the room is, what the instruments show.
const POSE = ['x', 'y', 'a', 'z', 'tilt'];
const clone = o => JSON.parse(JSON.stringify(o));
const INST = () => ({ open: [], scope: { a: '', b: '', tdiv: 5e-4, va: 0.5, vb: 0.5, ac: false, avg: false }, lock: { a: '', b: '', ref: '', tau: 0.1 }, scan: { el: '', k: '', a: 0, b: 1, n: 200, src: 'dc', d: '' }, cam: { d: '' }, sa: { a: '' }, spec: { d: '', l0: 350, l1: 950 }, meter: { d: '' } });
// a robot always has a pose it can reach, a list of positions and a program
function ready(e) { e.p = { ...PARTS[e.type].def, ...e.p }; for (const [k, a, b] of [['z', 20, 1400], ['tilt', -180, 180]]) if (e[k] !== undefined) { if (!Number.isFinite(+e[k])) delete e[k]; else e[k] = clamp(+e[k], a, b); } if (e.z === 70) delete e.z; if (!e.tilt) delete e.tilt; if (e.type === 'robot') { e.p = { ...PARTS.robot.def, ...e.p }; e.tl = lenOf(e); const q = e.pose; if (!q || !['x', 'y', 'z', 'h', 'e', 'r'].every(k => Number.isFinite(q[k])) || !reach(q, lenOf(e))) e.pose = homeOf(e); if (!Array.isArray(e.pts)) e.pts = []; if (!Array.isArray(e.prog)) e.prog = []; } return e; }
export const lab = {
  results: [],   els: [], env: { lights: false, humid: false, vib: false, eyes: false, tables: one(), meas: [] }, inst: INST(), exp: 'first', sel: null, ev: null, dirty: true, undo: [], redo: [], n: 1, flags: {}, t0: 0, preset: [],
  listeners: new Set(), on(f) { this.listeners.add(f); }, emit(what) { for (const f of this.listeners) f(what); },
  el(id) { return this.els.find(e => e.id === id); },
  snap() { return clone({ auto: this.auto || [], els: this.els.map(({ info, jit, w3, air, sup, base, hold, gw, ...e }) => e), env: this.env, inst: this.inst, exp: this.exp }); },
  mark() { this.undo.push(this.snap()); if (this.undo.length > 80) this.undo.shift(); this.redo.length = 0; },
  restore(s) { runs.clear(); halt(); this.auto = clone(Array.isArray(s.auto) ? s.auto.filter(q => q && typeof q.t === 'string').slice(0, 200) : []); this.els = clone(s.els).map(ready); follow(this.els); this.env = { ...this.env, ...clone(s.env || {}), tables: tablesOf(s.env?.tables), meas: measOf(s.env?.meas) }; const d = INST(); for (const k in d) d[k] = Array.isArray(d[k]) ? s.inst?.[k] ?? d[k] : { ...d[k], ...(s.inst?.[k] || {}) }; this.inst = d; this.exp = s.exp || 'empty'; if (!this.el(this.sel)) this.sel = null; this.dirty = true; this.emit('load'); },
  back() { if (!this.undo.length) return false; this.redo.push(this.snap()); this.restore(this.undo.pop()); return true; },
  forward() { if (!this.redo.length) return false; this.undo.push(this.snap()); this.restore(this.redo.pop()); return true; },
  load(id) {
    const x = EXPERIMENTS.find(e => e.id === id) || EXPERIMENTS[0]; if (this.els.length) this.mark(); this.sel = null; this.flags = {}; this.t0 = performance.now(); this.done = new Set(); this.results = []; this.data = [];
    this.restore({ auto: x.auto, els: x.els.map(e => ({ ...e, p: { ...PARTS[e.type].def, ...e.p } })), env: { lights: false, humid: false, vib: false, eyes: false, ...x.env }, inst: x.inst, exp: x.id }); this.preset = clone(this.els); this.emit('experiment');
  },
  add(type, x, y, a = null) {
    this.mark(); const D = PARTS[type]; let id; do id = type + this.n++; while (this.el(id)); const k = this.els.filter(e => e.type === type).length + 1;
    const e = { id, type, x, y, a: a ?? ({ mirror: 45, bs: 45, dich: 45, chirped: 45, ito: 135, oap: 135, magnet: 135, pbs: 45, grating: 160, retro: 180, piezo: 180, block: 180, card: 180, concave: 180, fibin: 180, oxide: 135, siwafer: 90 }[type] ?? (D.group === 'Detect' ? 180 : 0)), p: { ...D.def }, label: D.name + (k > 1 ? ' ' + k : '') }; ready(e); const on = this.el(this.sel); this.els.push(e); if (type === 'siwafer' && on?.type === 'rack' && freeSlot(this.els, on) >= 0) e.at = { k: 'rack', id: on.id, slot: freeSlot(this.els, on) }; else if (type === 'siwafer' && ['holder', 'mask'].includes(on?.type) && !inSlot(this.els, on.id)) e.at = { k: on.type, id: on.id, slot: 0 }; if (type === 'motor' && on) { e.x = on.x; e.y = on.y; attachMotor(this.els, e); } ride(this.els, e); follow(this.els);
    if (D.det) for (const [i, t] of [['scope', isVolt(e)], ['lock', isVolt(e)], ['cam', isCam(e)], ['spec', isSpec(e)], ['meter', type === 'meter']]) { const q = this.inst[i]; const key = i === 'scope' || i === 'lock' ? 'a' : 'd'; if (t && !this.el(q[key])) { q[key] = id; const op = i === 'lock' ? null : i; if (op && !this.inst.open.includes(op)) this.inst.open.push(op); } }
    if (type === 'chopper' && !this.el(this.inst.lock.ref)) this.inst.lock.ref = id; this.sel = id; this.dirty = true; this.emit('load'); return e;
  },
  remove(id) { this.mark(); this.els.filter(e => e.at?.id === id).forEach((w, i) => { delete w.at; if (w.type === 'siwafer') w.a = 90; delete w.w3; delete w.air; [w.x, w.y] = keep(this.env.tables, w.x + i * 25, w.y, 60); }); this.env.meas = this.env.meas.filter(m => m.a.id !== id && m.b.id !== id); this.els = this.els.filter(e => e.id !== id); if (this.sel === id) this.sel = null; this.dirty = true; this.emit('load'); },
  copy(id) { const e = this.el(id); if (!e) return; const c = this.add(e.type, ...keep(this.env.tables, e.x + 50, e.y + 50, 20), e.a); for (const k of ['up', 'z', 'tilt']) if (e[k]) c[k] = e[k]; c.p = clone(e.p); if (e.type === 'cable') c.p.a = c.p.b = ''; if (e.type === 'robot') { c.pts = clone(e.pts); c.pose = clone(e.pose); } ride(this.els, c); this.dirty = true; this.emit('load'); },
  select(id) { if (this.sel === id) return; this.sel = id; this.emit('select'); },
  // a new angle or place: a part on a slide stays on it as long as it is over its plate
  put(e, k, v) { if (e.at) { const o = this.el(e.at.id); if (k !== 'a' || e.at.k !== 'holder' || !o) return; e = o; } if (k === 'z' || k === 'tilt') { if (v === (k === 'z' ? 70 : 0)) delete e[k]; else e[k] = v; return; } e[k] = v; ride(this.els, e); },
  set(id, k, v) { const e = this.el(id); if (!e) return; if (POSE.includes(k)) this.put(e, k, v); else e.p[k] = v; PARTS[e.type].change?.(e); if (e.type === 'rack' && k === 'n') this.els = this.els.filter(w => !(w.at?.id === id && w.at.slot >= slotsOf(e))); this.dirty = true; this.emit('param'); },
  refresh() { if (this.env.vib) { const t = performance.now() / 1000; this.els.forEach((e, i) => { e.jit = PARTS[e.type].emit ? 0 : 6e-5 * (Math.sin(t * 7.3 + i * 2.1) + 0.7 * Math.sin(t * 17.9 + i * 5.3) + 0.5 * Math.sin(t * 31 + i * 3.7)); }); } else for (const e of this.els) e.jit = 0; this.ev = evaluate(this.els, this.env); this.dirty = false; return this.ev; },
  // angle that sends the first beam arriving on mirror `id` to the part `to`; in space, if one of them is higher or tilted
  aim(id, to) {
    const m = this.el(id), t = this.el(to); if (!m || !t) return false; const mz = m.z ?? 70, tz = t.at?.k === 'mask' ? MZ : t.z ?? 70, near = this.ev.open.beams.filter(q => Math.hypot(q.x2 - m.x, q.y2 - m.y) < 22 && Math.abs(70 + q.r0.v + q.r0.vs * q.L - mz) < 22 && q.L > 5)[0];
    if (near && (Math.abs(near.r0.vs) > 0.05 || Math.abs(mz - tz) > 1)) { const L = Math.hypot(near.r0.dx, near.r0.dy, near.r0.vs), d = [near.r0.dx / L, near.r0.dy / L, near.r0.vs / L], q = [t.x - m.x, t.y - m.y, tz - mz], n = Math.hypot(...q); if (n < 5) return false; this.mark(); const r = mirrorFor(d, q.map(v => v / n), m.a); m.a = +r.a.toFixed(4); if (Math.abs(r.tilt) < 0.01) delete m.tilt; else m.tilt = +r.tilt.toFixed(4); ride(this.els, m); for (const k of ['fine', 'tip']) if (k in m.p) m.p[k] = 0; this.dirty = true; this.emit('param'); return true; } const b = this.ev.open.beams.find(q => Math.hypot(q.x2 - m.x, q.y2 - m.y) < 22 && q.L > 5); if (!b) return false; const d = PARTS[t.type].segs(t).find(s => s.tag === 'det'), f = d ? d.x : 0, tx = t.x + Math.cos(t.a * deg) * f, ty = t.y + Math.sin(t.a * deg) * f;
    this.mark(); let hx = b.x2, hy = b.y2; for (let i = 0; i < 12; i++) { let ox = tx - hx, oy = ty - hy; const n = Math.hypot(ox, oy); ox = ox / n - b.r0.dx; oy = oy / n - b.r0.dy; m.a = Math.atan2(oy, ox) / deg; const c = Math.cos(m.a * deg), s = Math.sin(m.a * deg), q = b.r0.dx * c + b.r0.dy * s, L = ((m.x - b.r0.x) * c + (m.y - b.r0.y) * s) / q; hx = b.r0.x + b.r0.dx * L; hy = b.r0.y + b.r0.dy * L; }
    ride(this.els, m); if ('fine' in m.p) m.p.fine = 0; this.dirty = true; this.emit('param'); return true;
  }
};
const KEY = 'laser-lab-v1';
export const store = {
  get(k, d) { try { const v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { } },
  save() { this.set('-table', { ...lab.snap(), results: (lab.results || []).slice(-24), data: (lab.data || []).slice(-3000), done: [...(lab.done || [])], preset: lab.preset }); },
  pack(s) { return btoa(unescape(encodeURIComponent(JSON.stringify(s)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, unpack(t) { return JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/'))))); }
};
export function validTable(s) { return s && Array.isArray(s.els) && s.els.length < 300 && s.els.every(e => PARTS[e.type] && typeof e.id === 'string' && [e.x, e.y, e.a].every(Number.isFinite) && e.p); }
