// Units everywhere: mm, W, nm (wavelength), fs, fs².  Angles in radians inside the engine.
export const C = 2.99792458e-4;                 // speed of light, mm/fs
export const deg = Math.PI / 180;
export const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export function erf(x) { const s = x < 0 ? -1 : 1; x = Math.abs(x); if (x > 6) return s; const t = 1 / (1 + 0.3275911 * x); return s * (1 - (((((1.061405429 * t - 1.453152027) * t) + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-x * x)); }

// ---- complex numbers as [re, im]
export const cx = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1]], sub: (a, b) => [a[0] - b[0], a[1] - b[1]],
  mul: (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]],
  div: (a, b) => { const d = b[0] * b[0] + b[1] * b[1]; return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d]; },
  conj: a => [a[0], -a[1]], sc: (a, k) => [a[0] * k, a[1] * k], abs: a => Math.hypot(a[0], a[1]),
  exp: a => { const e = Math.exp(a[0]); return [e * Math.cos(a[1]), e * Math.sin(a[1])]; },
  sqrt: a => { const r = Math.hypot(a[0], a[1]), s = Math.sqrt(Math.max(0, (r + a[0]) / 2)), t = Math.sqrt(Math.max(0, (r - a[0]) / 2)); return [s, a[1] < 0 ? -t : t]; }
};

// ---- glasses: Sellmeier coefficients (wavelength in µm)
const SELL = {
  'Fused silica': [0.6961663, 0.4079426, 0.8974794, 0.0684043 ** 2, 0.1162414 ** 2, 9.896161 ** 2],
  'BK7': [1.03961212, 0.231792344, 1.01046945, 0.00600069867, 0.0200179144, 103.560653],
  'SF11': [1.73759695, 0.313747346, 1.89878101, 0.013188707, 0.0623068142, 155.23629],
  'SF10': [1.62153902, 0.256287842, 1.64447552, 0.0122241457, 0.0595736775, 147.468793],
  'CaF2': [0.5675888, 0.4710914, 3.8484723, 0.050263605 ** 2, 0.1003909 ** 2, 34.64904 ** 2],
  'Sapphire': [1.4313493, 0.65054713, 5.3414021, 0.0726631 ** 2, 0.1193242 ** 2, 18.028251 ** 2]
};
export const GLASSES = Object.keys(SELL);
export function nGlass(g, lam) { const s = SELL[g], L = clamp(lam / 1000, 0.33, 2.4) ** 2; return Math.sqrt(1 + s[0] * L / (L - s[3]) + s[1] * L / (L - s[4]) + s[2] * L / (L - s[5])); }
export function ngGlass(g, lam) { const h = 1; return nGlass(g, lam) - lam * (nGlass(g, lam + h) - nGlass(g, lam - h)) / (2 * h); }
export function gvd(g, lam) {                   // fs² per mm
  const h = 4, d2 = (nGlass(g, lam + h) - 2 * nGlass(g, lam) + nGlass(g, lam - h)) / (h * h);  // 1/nm²
  const l = lam * 1e-6;                          // mm
  return l ** 3 / (2 * Math.PI * C * C) * d2 * 1e12;
}

// ---- Gaussian beams.  A beam carries z (distance after its waist) and zR (Rayleigh range), both in mm.
// m2 says how many times faster than a perfect beam it opens (1 for a laser, hundreds for a lamp).
export const lmm = lam => lam * 1e-6;
export const wOf = b => Math.sqrt((b.m2 || 1) * lmm(b.lam) * (b.z * b.z + b.zR * b.zR) / (Math.PI * b.zR));
export const w0Of = b => Math.sqrt((b.m2 || 1) * lmm(b.lam) * b.zR / Math.PI);
export const ROf = b => Math.abs(b.z) < 1e-9 ? Infinity : (b.z * b.z + b.zR * b.zR) / b.z;
export function focusQ(b, f) {                  // thin lens or curved mirror of focal length f
  const d = b.z * b.z + b.zR * b.zR, re = b.z / d - 1 / f, im = b.zR / d;   // 1/q = 1/R + i λ/πw²
  const n = re * re + im * im; b.z = re / n; b.zR = im / n;
}
export function advance(b, L) {                 // free space
  b.gouy += Math.atan((b.z + L) / b.zR) - Math.atan(b.z / b.zR);
  b.x += b.dx * L; b.y += b.dy * L; b.v += b.vs * L; b.z += L; const p = L * (1 + b.vs * b.vs / 2); b.opl += p; b.gl += p;
}
export const tauOf = b => b.tau ? b.tau * Math.sqrt(1 + (4 * Math.LN2 * b.gdd / (b.tau * b.tau)) ** 2) : 0;

// One transverse direction of the overlap ∫u1 u2* dx of two normalised Gaussian beams,
// each with centre d and slope t. Returns a complex number; 1 for identical beams.
export function overlap1(b1, d1, t1, b2, d2, t2) {
  const k = 2 * Math.PI / lmm(b1.lam), A1 = b1.z * b1.z + b1.zR * b1.zR, A2 = b2.z * b2.z + b2.zR * b2.zR;
  const q1 = [b1.z / A1, b1.zR / A1], q2 = [b2.z / A2, b2.zR / A2];
  const a1 = [-k * q1[1] / 2, k * q1[0] / 2], a2 = [-k * q2[1] / 2, -k * q2[0] / 2];     // i k/(2q), and the conjugate for beam 2
  const D = d2 - d1, A = cx.add(a1, a2), B = cx.add([0, k * (t1 - t2)], cx.sc(a2, -2 * D)), E = cx.add(cx.sc(a2, D * D), [0, k * t2 * D]);
  const w1 = wOf(b1), w2 = wOf(b2), N = Math.sqrt(2 / (Math.PI * w1 * w2));
  const s = cx.sqrt(cx.div([Math.PI, 0], cx.sc(A, -1))), ex = cx.exp(cx.sub(E, cx.div(cx.mul(B, B), cx.sc(A, 4))));
  return cx.sc(cx.mul(s, ex), N);
}
export const PHI = b => 2 * Math.PI / lmm(b.lam) * b.opl - b.gouy;

// Coherence between two arrivals of the same light: how much the fringes survive a delay (and a different chirp)
export function gammaOf(a, b) {
  if (a.coh !== b.coh || Math.abs(a.lam - b.lam) > 1e-6) return [0, 0];
  const dL = a.gl - b.gl;
  if (!a.tau) return [Math.exp(-((dL / a.lc) ** 2)), 0];
  const dt = dL / C, A = [a.tau * a.tau / (4 * Math.LN2), -(a.gdd - b.gdd) / 2], A0 = a.tau * a.tau / (4 * Math.LN2);
  return cx.mul(cx.sqrt(cx.div([A0, 0], A)), cx.exp(cx.div([-dt * dt / 4, 0], A)));
}
export const jdot = (a, b) => [a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3], a[1] * b[0] - a[0] * b[1] + a[3] * b[2] - a[2] * b[3]];

// ---- polarisation: J = [Ex re, Ex im, Ey re, Ey im]; x is in the plane of the table, y is vertical. |J| = 1.
export const jmul = (J, m) => {                 // m: 2×2 complex matrix [[a,b],[c,d]]
  const x = [J[0], J[1]], y = [J[2], J[3]], X = cx.add(cx.mul(m[0][0], x), cx.mul(m[0][1], y)), Y = cx.add(cx.mul(m[1][0], x), cx.mul(m[1][1], y));
  return [X[0], X[1], Y[0], Y[1]];
};
export const jrot = (J, t) => { const c = Math.cos(t), s = Math.sin(t); return [c * J[0] - s * J[2], c * J[1] - s * J[3], s * J[0] + c * J[2], s * J[1] + c * J[3]]; };
export const retarder = (J, t, G) => {          // axis at angle t, retardance G
  const c = Math.cos(t), s = Math.sin(t), p = [Math.cos(G / 2), -Math.sin(G / 2)], m = cx.conj(p);
  return jmul(J, [[cx.add(cx.sc(p, c * c), cx.sc(m, s * s)), cx.sc(cx.sub(p, m), c * s)], [cx.sc(cx.sub(p, m), c * s), cx.add(cx.sc(p, s * s), cx.sc(m, c * c))]]);
};
export const jnorm = J => Math.hypot(J[0], J[1], J[2], J[3]);
export const jphase = (J, a) => { const c = Math.cos(a), s = Math.sin(a); return [J[0] * c - J[1] * s, J[0] * s + J[1] * c, J[2] * c - J[3] * s, J[2] * s + J[3] * c]; };

// share of a beam (centre r, radius w) that goes through an opening of radius a
export function through(a, s, v, w) {
  const h = a * 0.886, k = Math.SQRT2 / w;
  return 0.25 * (erf(k * (h - s)) + erf(k * (h + s))) * (erf(k * (h - v)) + erf(k * (h + v)));
}

// ---- visible colour of a wavelength (for the screen). Invisible light gets a false colour.
export function lamRGB(l) {
  if (l > 20000) return [0.28, 0.85, 0.80];     // THz
  if (l > 760) return l > 1000 ? [0.62, 0.10, 0.22] : [0.92, 0.10, 0.10];
  if (l < 385) return [0.52, 0.28, 1.0];
  let r = 0, g = 0, b = 0;
  if (l < 440) { r = (440 - l) / 60 * 0.75; b = 1; g = 0.05; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; } else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 632) { r = 1; g = ((632 - l) / 52) ** 1.2 * 0.95; } else { r = 1; } if (r === 1 && g < 0.06) { g = 0.05; b = 0.03; }
  return [r, g, b];
}
export const invisible = l => l > 760 || l < 385;

// ---- small FFT (radix 2, in place)
export function fft(re, im, inv) {
  const n = re.length; for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]];[im[i], im[j]] = [im[j], im[i]]; } }
  for (let len = 2; len <= n; len <<= 1) { const a = (inv ? 1 : -1) * 2 * Math.PI / len, h = len >> 1; for (let k = 0; k < h; k++) { const wr = Math.cos(a * k), wi = Math.sin(a * k); for (let i = k; i < n; i += len) { const j = i + h, x = re[j] * wr - im[j] * wi, y = re[j] * wi + im[j] * wr; re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y; } } }
  if (inv) for (let i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
}
