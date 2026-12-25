// The drawing of a fibre cable: from one port down to the table, around in a coil, and up to the other port.
import * as T from 'three';
import { CORES, portAt, split } from './fibre.js';
import { deg } from './optics.js';
const V = (x, y, z) => new T.Vector3(x, y, z), R = 36, mat = new T.MeshStandardMaterial({ color: 0xb9bec4, metalness: 0.9, roughness: 0.3 }), boot = new T.MeshStandardMaterial({ color: 0x17191d, roughness: 0.7 });
const nut = new T.CylinderGeometry(4.6, 4.6, 9, 20), tail = new T.CylinderGeometry(1.6, 3.2, 16, 14);
const plugEnd = (p, d) => { const g = new T.Group(), a = new T.Mesh(nut, mat), b = new T.Mesh(tail, boot); a.position.y = 3; b.position.y = 15; g.add(a, b); g.position.copy(p); g.quaternion.setFromUnitVectors(V(0, 1, 0), d); for (const m of [a, b]) m.castShadow = true; return g; };
export function drape(g, el, els) {
  const u = g.userData, end = (k, s) => { const q = split(el.p[k]), o = q && els.find(e => e.id === q[0]), P = o && portAt(o, q[1]); if (P) return { p: V(P.p[0], P.p[2], P.p[1]), d: V(P.d[0], P.d[2], P.d[1]) }; const a = (el.a + s) * deg; return { p: V(el.x + Math.cos(a) * 88, 5, el.y + Math.sin(a) * 88), d: V(-Math.cos(a), 0, -Math.sin(a)), free: 1 }; };
  const A = end('a', 180), B = end('b', 0), far = A.p.distanceTo(B.p), n = Math.max(1, Math.min(5, Math.round((el.p.L * 1000 - far) / 900))), key = [...A.p, ...A.d, ...B.p, ...B.d, el.x, el.y, el.a, n, el.p.type].map(v => typeof v === 'number' ? v.toFixed(1) : v).join(); if (u.dk === key) return; u.dk = key;
  if (u.tube) { u.tube.geometry.dispose(); u.tube.material.dispose(); u.drape.removeFromParent(); } const G = u.drape = new T.Group(), pts = [], c = V(el.x, 0, el.y);
  const lead = E => { if (E.free) return [E.p, E.p.clone().addScaledVector(E.d, 24)]; const h = E.p.y, f = E.d.clone().setY(0); if (f.length() < 0.1) f.set(1, 0, 0); f.normalize(); const q = E.p.clone().addScaledVector(E.d, 24), out = [E.p, q]; if (h > 25) { out.push(q.clone().addScaledVector(f, 18).setY(h * 0.62), q.clone().addScaledVector(f, 30).setY(Math.min(22, h * 0.25))); } out.push(q.clone().addScaledVector(f, h > 25 ? 46 : 14).setY(4)); return out; };
  const LA = lead(A), LB = lead(B).reverse(), pa = LA.at(-1), pb = LB[0], ta = Math.atan2(pa.z - c.z, pa.x - c.x) + 0.9; let tb = Math.atan2(pb.z - c.z, pb.x - c.x) - 0.9; while (tb < ta) tb += 2 * Math.PI; const total = tb - ta + 2 * Math.PI * (n - 1) , m = Math.ceil(total / 0.5);
  pts.push(...LA); for (let i = 0; i <= m; i++) { const t = ta + total * i / m, r = R + 3 * Math.sin(i * 1.7); pts.push(V(c.x + r * Math.cos(t), 3 + 2.4 * i / 12.6, c.z + r * Math.sin(t))); } pts.push(...LB);
  const curve = new T.CatmullRomCurve3(pts, false, 'centripetal'), tube = u.tube = new T.Mesh(new T.TubeGeometry(curve, Math.min(420, 60 + m * 10), 1.7, 7), new T.MeshStandardMaterial({ color: (CORES[el.p.type] || CORES['Single mode']).col, roughness: 0.55 })); tube.castShadow = true; G.add(tube, plugEnd(A.p, A.d), plugEnd(B.p, B.d));
  g.updateMatrix(); G.matrixAutoUpdate = false; G.matrix.copy(g.matrix).invert(); g.add(G); u.lit = undefined;
}
// a little of the light escapes from the side of the glass
export function glow(g, el, colour) { const t = g.userData.tube; if (!t) return; const c = [0, 0, 0]; for (const [l, P] of el.info?.rgb || []) { if (l > 760 || l < 385) continue; const k = colour(l); for (let i = 0; i < 3; i++) c[i] += k[i] * P; } const m = Math.max(...c), P = el.info?.out || 0, s = m > 0 ? Math.min(0.24, Math.max(0, 0.05 * (Math.log10(P) + 6.5))) / m : 0; t.material.emissive.setRGB(c[0] * s, c[1] * s, c[2] * s); }
