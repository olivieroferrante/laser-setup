// Light in three dimensions. Every part keeps its own flat drawing (the plane where its physics is written);
// a frame says where this plane is in the room. A beam changes from the frame of one part to the frame of the next.
// Coordinates here: x to the right, y towards you, z up; H is the usual height of the beams.
const D = Math.PI / 180; export const H = 70;
export const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], crs = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const L = Math.hypot(...a) || 1; return [a[0] / L, a[1] / L, a[2] / L]; }, along = (p, d, t) => [p[0] + d[0] * t, p[1] + d[1] * t, p[2] + d[2] * t];
export const WORLD = { O: [0, 0, H], X: [1, 0, 0], Y: [0, 1, 0], Z: [0, 0, 1] };
export const is3d = e => (e.z !== undefined && e.z !== H) || !!e.tilt || e.at?.k === 'mask';
const make = (e, C, n, v, w) => { const c = Math.cos(e.a * D), s = Math.sin(e.a * D), X = [0, 1, 2].map(i => c * n[i] - s * v[i]), Y = [0, 1, 2].map(i => s * n[i] + c * v[i]); return { O: [0, 1, 2].map(i => C[i] - e.x * X[i] - e.y * Y[i]), X, Y, Z: w }; };
// the frame of a part: tilt lifts its front, 90 means that it lies flat and looks up
export function frameOf(e) {
  if (e.type === 'siwafer' && e.w3) { const q = v => [v[0], v[2], v[1]], n = q(e.w3.X), w = q(e.w3.Y); return make(e, q(e.w3.p), n, crs(w, n), w); }
  if (!is3d(e)) return WORLD; const c = Math.cos(e.a * D), s = Math.sin(e.a * D), b = (e.tilt || 0) * D, cb = Math.cos(b), sb = Math.sin(b); return make(e, [e.x, e.y, e.z ?? H], [cb * c, cb * s, sb], [-s, c, 0], [-sb * c, -sb * s, cb]);
}
export function world(r) { const F = r.F || WORLD, P = [0, 1, 2].map(i => F.O[i] + r.x * F.X[i] + r.y * F.Y[i] + r.v * F.Z[i]), d = unit([0, 1, 2].map(i => r.dx * F.X[i] + r.dy * F.Y[i] + r.vs * F.Z[i])); return [P, d]; }
const axes = (F, d) => { const h = unit(crs(F.Z, d)); return [h, crs(d, h)]; };
// write the beam r, which is at point P and goes along d, in the frame G
export function into(r, G, P, d) {
  const F = r.F || WORLD; if (F !== G) { const [h, v] = axes(F, d), [a, b] = axes(G, d), J = r.J, k = [dot(a, h), dot(a, v), dot(b, h), dot(b, v)]; r.J = [k[0] * J[0] + k[1] * J[2], k[0] * J[1] + k[1] * J[3], k[2] * J[0] + k[3] * J[2], k[2] * J[1] + k[3] * J[3]]; r.F = G; }
  const q = [P[0] - G.O[0], P[1] - G.O[1], P[2] - G.O[2]], X = dot(d, G.X), Y = dot(d, G.Y), m = Math.hypot(X, Y) || 1e-9; r.x = dot(q, G.X); r.y = dot(q, G.Y); r.v = dot(q, G.Z); r.dx = X / m; r.dy = Y / m; r.vs = dot(d, G.Z) / m; return r;
}
// mirror angles that send a beam from direction d to direction o
export function mirrorFor(d, o, a0) { const n = unit([o[0] - d[0], o[1] - d[1], o[2] - d[2]]), m = Math.hypot(n[0], n[1]); return { a: m < 1e-4 ? a0 : Math.atan2(n[1], n[0]) / D, tilt: Math.asin(Math.max(-1, Math.min(1, n[2]))) / D }; }
// solid things: boxes, in the axes of the part. [x, y, z of the centre, half sizes]
export function solids(e) {
  const p = e.p, b = (x0, x1, y0, y1, z0, z1) => [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2, (x1 - x0) / 2, (y1 - y0) / 2, (z1 - z0) / 2];
  switch (e.type) {
    case 'bridge': return [b(-20, 20, -p.L / 2, p.L / 2, p.h, p.h + 40), ...[-1, 1].map(s => b(-20, 20, s * (p.L / 2 - 20) - 20, s * (p.L / 2 - 20) + 20, 0, p.h))];
    case 'bar': return [b(-p.L / 2, p.L / 2, -20, 20, p.z, p.z + 40)]; case 'post': return [b(-p.d / 2, p.d / 2, -p.d / 2, p.d / 2, 0, p.h)];
    case 'oshelf': return [b(-p.D / 2, p.D / 2, -p.L / 2, p.L / 2, p.h, p.h + 12), ...[-1, 1].flatMap(i => [-1, 1].map(j => b(i * (p.D / 2 - 20) - 20, i * (p.D / 2 - 20) + 20, j * (p.L / 2 - 20) - 20, j * (p.L / 2 - 20) + 20, 0, p.h)))];
    case 'thing': return [b(-p.w / 2, p.w / 2, -p.d / 2, p.d / 2, p.z, p.z + p.h)]; case 'robot': return [b(-55, 55, -55, 55, 0, 150)];
    case 'rack': return [b(-78, 78, -86, 86, 0, 30 + ((p.n || 5) - 1) * (p.gap || 26) + 22)];
    case 'mask': return [b(-92, 92, -92, -73, 0, 34), b(-92, 92, 73, 92, 0, 34), b(-92, -73, -73, 73, 0, 34)];
  } return null;
}
const FACES = [[0, 1, 2], [1, 0, 2], [2, 0, 1]];
export function faces(e) { const c = Math.cos(e.a * D), s = Math.sin(e.a * D), A = [[c, s, 0], [-s, c, 0], [0, 0, 1]], out = []; for (const q of solids(e) || []) { const C = [e.x + q[0] * c - q[1] * s, e.y + q[0] * s + q[1] * c, q[2]]; for (const [i, j, k] of FACES) for (const g of [-1, 1]) out.push({ el: e, tag: 'body', c: along(C, A[i], g * q[3 + i]), n: A[i].map(v => v * g), u: A[j], w: A[k], h: q[3 + j], lo: -q[3 + k], hi: q[3 + k] }); } return out; }
