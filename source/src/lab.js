import { PARTS, isVolt, isSpec } from './parts.js';
import { evaluate } from './detect.js';
import { TABLE } from './trace.js';
import { EXPERIMENTS } from './experiments.js';
import { clamp, deg } from './optics.js';
// The state of the lab: what is on the table, how the room is, what the instruments show.
const clone = o => JSON.parse(JSON.stringify(o));
const INST = () => ({ open: [], scope: { a: '', b: '', tdiv: 5e-4, va: 0.5, vb: 0.5, ac: false, avg: false }, lock: { a: '', b: '', ref: '', tau: 0.1 }, scan: { el: '', k: '', a: 0, b: 1, n: 200, src: 'dc', d: '' }, cam: { d: '' }, sa: { a: '' }, spec: { d: '', l0: 350, l1: 950 }, meter: { d: '' } });
export const lab = {
  els: [], env: { lights: false, humid: false, vib: false, eyes: false }, inst: INST(), exp: 'first', sel: null, ev: null, dirty: true, undo: [], redo: [], n: 1, flags: {}, t0: 0, preset: [],
  listeners: new Set(), on(f) { this.listeners.add(f); }, emit(what) { for (const f of this.listeners) f(what); },
  el(id) { return this.els.find(e => e.id === id); },
  snap() { return clone({ els: this.els.map(({ info, jit, ...e }) => e), env: this.env, inst: this.inst, exp: this.exp }); },
  mark() { this.undo.push(this.snap()); if (this.undo.length > 80) this.undo.shift(); this.redo.length = 0; },
  restore(s) { this.els = clone(s.els); this.env = { ...this.env, ...s.env }; const d = INST(); for (const k in d) d[k] = Array.isArray(d[k]) ? s.inst?.[k] ?? d[k] : { ...d[k], ...(s.inst?.[k] || {}) }; this.inst = d; this.exp = s.exp || 'empty'; if (!this.el(this.sel)) this.sel = null; this.dirty = true; this.emit('load'); },
  back() { if (!this.undo.length) return false; this.redo.push(this.snap()); this.restore(this.undo.pop()); return true; },
  forward() { if (!this.redo.length) return false; this.undo.push(this.snap()); this.restore(this.redo.pop()); return true; },
  load(id) {
    const x = EXPERIMENTS.find(e => e.id === id) || EXPERIMENTS[0]; if (this.els.length) this.mark(); this.sel = null; this.flags = {}; this.t0 = performance.now(); this.done = new Set();
    this.restore({ els: x.els.map(e => ({ ...e, p: { ...PARTS[e.type].def, ...e.p } })), env: { lights: false, humid: false, vib: false, eyes: false, ...x.env }, inst: x.inst, exp: x.id }); this.preset = clone(this.els); this.emit('experiment');
  },
  add(type, x, y, a = null) {
    this.mark(); const D = PARTS[type]; let id; do id = type + this.n++; while (this.el(id)); const k = this.els.filter(e => e.type === type).length + 1;
    const e = { id, type, x, y, a: a ?? ({ mirror: 45, bs: 45, dich: 45, chirped: 45, ito: 135, oap: 135, magnet: 135, pbs: 45, grating: 160, retro: 180, piezo: 180, block: 180, card: 180, concave: 180, fibin: 180, oxide: 135 }[type] ?? (D.group === 'Detect' ? 180 : 0)), p: { ...D.def }, label: D.name + (k > 1 ? ' ' + k : '') }; this.els.push(e);
    if (D.det) for (const [i, t] of [['scope', isVolt(e)], ['lock', isVolt(e)], ['cam', type === 'cam'], ['spec', isSpec(e)], ['meter', type === 'meter']]) { const q = this.inst[i]; const key = i === 'scope' || i === 'lock' ? 'a' : 'd'; if (t && !this.el(q[key])) { q[key] = id; const op = i === 'lock' ? null : i; if (op && !this.inst.open.includes(op)) this.inst.open.push(op); } }
    if (type === 'chopper' && !this.el(this.inst.lock.ref)) this.inst.lock.ref = id; this.sel = id; this.dirty = true; this.emit('load'); return e;
  },
  remove(id) { this.mark(); this.els = this.els.filter(e => e.id !== id); if (this.sel === id) this.sel = null; this.dirty = true; this.emit('load'); },
  copy(id) { const e = this.el(id); if (!e) return; const c = this.add(e.type, clamp(e.x + 50, -TABLE.w / 2 + 20, TABLE.w / 2 - 20), clamp(e.y + 50, -TABLE.h / 2 + 20, TABLE.h / 2 - 20), e.a); c.p = clone(e.p); this.dirty = true; this.emit('load'); },
  select(id) { if (this.sel === id) return; this.sel = id; this.emit('select'); },
  set(id, k, v) { const e = this.el(id); if (!e) return; if (k === 'x' || k === 'y' || k === 'a') e[k] = v; else e.p[k] = v; PARTS[e.type].change?.(e); this.dirty = true; this.emit('param'); },
  refresh() { if (this.env.vib) { const t = performance.now() / 1000; this.els.forEach((e, i) => { e.jit = PARTS[e.type].emit ? 0 : 6e-5 * (Math.sin(t * 7.3 + i * 2.1) + 0.7 * Math.sin(t * 17.9 + i * 5.3) + 0.5 * Math.sin(t * 31 + i * 3.7)); }); } else for (const e of this.els) e.jit = 0; this.ev = evaluate(this.els, this.env); this.dirty = false; return this.ev; },
  // angle that sends the first beam arriving on mirror `id` to the part `to`
  aim(id, to) {
    const m = this.el(id), t = this.el(to); if (!m || !t) return false; const b = this.ev.open.beams.find(q => Math.hypot(q.x2 - m.x, q.y2 - m.y) < 22 && q.L > 5); if (!b) return false; const d = PARTS[t.type].segs(t).find(s => s.tag === 'det'), f = d ? d.x : 0, tx = t.x + Math.cos(t.a * deg) * f, ty = t.y + Math.sin(t.a * deg) * f;
    this.mark(); let hx = b.x2, hy = b.y2; for (let i = 0; i < 12; i++) { let ox = tx - hx, oy = ty - hy; const n = Math.hypot(ox, oy); ox = ox / n - b.r0.dx; oy = oy / n - b.r0.dy; m.a = Math.atan2(oy, ox) / deg; const c = Math.cos(m.a * deg), s = Math.sin(m.a * deg), q = b.r0.dx * c + b.r0.dy * s, L = ((m.x - b.r0.x) * c + (m.y - b.r0.y) * s) / q; hx = b.r0.x + b.r0.dx * L; hy = b.r0.y + b.r0.dy * L; }
    if ('fine' in m.p) m.p.fine = 0; this.dirty = true; this.emit('param'); return true;
  }
};
const KEY = 'laser-lab-v1';
export const store = {
  get(k, d) { try { const v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(KEY + k, JSON.stringify(v)); } catch { } },
  save() { this.set('-table', { ...lab.snap(), done: [...(lab.done || [])], preset: lab.preset }); },
  pack(s) { return btoa(unescape(encodeURIComponent(JSON.stringify(s)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, unpack(t) { return JSON.parse(decodeURIComponent(escape(atob(t.replace(/-/g, '+').replace(/_/g, '/'))))); }
};
export function validTable(s) { return s && Array.isArray(s.els) && s.els.length < 300 && s.els.every(e => PARTS[e.type] && typeof e.id === 'string' && [e.x, e.y, e.a].every(Number.isFinite) && e.p); }
