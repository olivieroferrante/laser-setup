// Motors: they need time to arrive, and they arrive with a small error. Pure numbers.
import { motorOf, turnKey } from './attach.js';
export const MOTORS = { slide: { pos: ['mm', 'sp', 'pr'] }, retro: { pos: ['mm', 'sp', 'pr'] }, piezo: { pz: ['µm', null, null, 40, 0.002] }, xy: { px: ['mm', 'sp', 'pr'], py: ['mm', 'sp', 'pr'] }, motor: { v: ['°', 'sp', 'pr'] } };
const get = (e, k) => ['a', 'z', 'tilt'].includes(k) ? e[k] ?? (k === 'z' ? 70 : 0) : e.p[k];
export const speedOf = (e, k) => { const m = MOTORS[e.type]?.[k]; return m ? m[1] ? e.p[m[1]] : m[3] : 0; }, errorOf = (e, k) => { const m = MOTORS[e.type]?.[k]; return m ? m[2] ? e.p[m[2]] : m[4] : 0; };
// if a motor sits on the part, the order goes to the motor
export function real(els, id, k) { const e = els.find(q => q.id === id), m = e && motorOf(els, id); return m && turnKey(e) === k ? { e: m, k: 'v' } : e ? { e, k } : null; }
export const moves = new Map();
let seed = 7; const noise = () => { let s = 0; for (let i = 0; i < 6; i++) { seed = (seed * 16807) % 2147483647; s += seed / 2147483647; } return (s - 3) * 1.41; };
export function go(els, id, k, to, set) { const r = real(els, id, k); if (!r || !Number.isFinite(to)) return null; const key = r.e.id + ':' + r.k; if (!speedOf(r.e, r.k)) { set(r.e, r.k, to); moves.delete(key); return null; } moves.set(key, { id: r.e.id, k: r.k, to }); return key; }
export const moving = (els, id, k) => { const r = real(els, id, k); return !!r && moves.has(r.e.id + ':' + r.k); };
export const halt = id => { for (const [q, m] of moves) if (!id || m.id === id) moves.delete(q); };
// one tick; set(e, k, value) writes the position. True if something moved
export function step(els, dt, set) {
  let any = false; for (const [q, m] of [...moves]) { const e = els.find(x => x.id === m.id); if (!e) { moves.delete(q); continue; } any = true; const v = get(e, m.k), d = m.to - v, u = speedOf(e, m.k) * dt; if (Math.abs(d) <= u) { moves.delete(q); set(e, m.k, +(m.to + noise() * errorOf(e, m.k)).toFixed(5)); } else set(e, m.k, v + Math.sign(d) * u); }
  for (const e of els) if (e.type === 'motor' && e.p.spin === 'Turns without stopping' && ![...moves.values()].some(m => m.id === e.id)) { any = true; let v = e.p.v + e.p.sp * dt; if (v > 180) v -= 360; set(e, 'v', v); } return any;
}
