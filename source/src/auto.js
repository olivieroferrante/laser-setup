// The computer of the lab. One list of steps for all the motors, the instruments and the robots.
// It knows nothing about the screen: what it needs from the lab arrives in `w` (the wires).
//  w.read(src) one value now           w.unit(src)             w.go(d, k, v) starts a motor     w.moving(d, k)
//  w.set(d, k, v) at once              w.pos(d, k)             w.scan(step) starts a scan, gives an error or null
//  w.scanBusy()  w.scanEnd() -> {x,y}  w.robot(step) -> error  w.robotBusy(id) w.robotError()   w.left(rack) wafers still there
//  w.wafer() name of the wafer in the beam                     w.name(d, k) -> {label, unit}    w.power(d, on)
export const STEPS = { move: 'Move', meas: 'Measure', scan: 'Scan', find: 'Look for', until: 'Wait for a value', robot: 'Robot', wait: 'Wait', power: 'Turn on or off', for: 'Repeat', if: 'Only if', end: 'End' };
export const isBlock = s => s.t === 'for' || s.t === 'if';
export function depths(P) { let d = 0; return P.map(s => { if (s.t === 'end') d = Math.max(0, d - 1); const v = d; if (isBlock(s)) d++; return v; }); }
export function endOf(P, i) { let d = 0; for (let j = i; j < P.length; j++) { if (isBlock(P[j])) d++; if (P[j].t === 'end' && --d === 0) return j; } return -1; }
export function check(P, w) {                      // a sentence if the list can't run
  let d = 0; for (let i = 0; i < P.length; i++) { const s = P[i], n = `Step ${i + 1}: `; if (isBlock(s)) d++; if (s.t === 'end' && --d < 0) return n + 'this End closes nothing.'; if (['move', 'scan', 'find'].includes(s.t) || (s.t === 'for' && s.kind === 'dev')) if (!w.name(s.d, s.k)) return n + 'choose what to move.'; if (['meas', 'scan', 'find', 'until', 'if'].includes(s.t) && !w.unit(s.src)) return n + 'choose the instrument to read.'; if (s.t === 'robot' && !w.robotIs(s.d)) return n + 'choose the robot.'; if (s.t === 'for' && s.kind === 'rack' && w.left(s.o) === null) return n + 'choose the shelf.'; }
  return d > 0 ? 'A Repeat or an Only if has no End.' : null;
}
export const A = { run: null };
export function start(P, w, done) { if (!P.length) return 'The program is empty. Add a step first.'; const m = check(P, w); if (m) return m; A.run = { P: JSON.parse(JSON.stringify(P)), w, done, i: 0, stack: [], c: null, rows: [], lab: 0, n: 0, last: null }; return null; }
export function stop(why, ok) { const r = A.run; if (!r) return; A.run = null; r.done?.(why, !!ok, r); }
const cmp = (v, op, x) => op === '<' ? v < x : v > x, mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const at = (s, i) => s.n < 2 ? s.a : s.a + (s.b - s.a) * i / (s.n - 1);
export function step(dt) {
  const r = A.run; if (!r || r.pause) return; const { w, P } = r, t0 = performance.now(); let g = 0; const next = () => { r.c = null; r.i++; }, fail = m => stop(`Step ${r.i + 1}: ${m}`);
  while (A.run === r && g++ < 400 && performance.now() - t0 < 11) {
    if (r.i >= P.length) { stop('The program is finished.', true); return; } const s = P[r.i], c = r.c ||= { t: 0, new: true }; const first = c.new; c.new = false; if (first) r.show?.(r.i);
    if (s.t === 'move') { if (first) { w.go(s.d, s.k, s.rel ? w.pos(s.d, s.k) + +s.v : +s.v); if (s.free) { next(); continue; } } if (w.moving(s.d, s.k)) return; next(); continue; }
    if (s.t === 'wait') { c.t += dt; dt = 0; if (c.t < +s.s) return; next(); continue; }
    if (s.t === 'power') { w.power(s.d, s.v !== 'off'); next(); return; }
    if (s.t === 'meas') { if (first) { c.a = []; c.q = 1; } c.q += dt * 60; dt = 0; const n = Math.max(1, Math.min(5000, Math.round(s.n || 1))); while (c.a.length < n && c.q >= 1 && performance.now() - t0 < 11) { c.a.push(w.read(s.src)); c.q--; if (n > 60) c.q += n / 60 - 1; } if (c.a.length < n) return; const y = mean(c.a), sd = Math.sqrt(mean(c.a.map(v => (v - y) ** 2)) / Math.max(1, n - 1) * (n > 1 ? 1 : 0)); r.last = y; row(r, { name: s.name || 'Signal', y, sd, unit: w.unit(s.src) }); r.lab += n * w.cost(s.src); next(); return; }
    if (s.t === 'scan') { if (first) { const m = w.scan(s); if (m) return fail(m); return; } if (w.scanBusy()) return; if (!c.res) { c.res = w.scanEnd(s, tags(r)); if (!c.res) return fail('the scan was stopped.'); r.lab += c.res.x.length * w.cost(s.src); if (s.then === 'max' || s.then === 'min') { const { x, y } = c.res; let b = 0; for (let i = 1; i < y.length; i++) if (s.then === 'max' ? y[i] > y[b] : y[i] < y[b]) b = i; r.last = y[b]; row(r, { name: (s.then === 'max' ? 'Maximum' : 'Minimum') + ' of the scan', y: y[b], sd: 0, unit: w.unit(s.src), found: x[b], fu: w.name(s.d, s.k).unit }); w.go(s.d, s.k, x[b]); } return; } if (w.moving(s.d, s.k)) return; next(); continue; }
    if (s.t === 'find') {                          // look in steps, then finer and finer around the best place
      const lim = s.goal === 'above' || s.goal === 'below'; if (first) { c.xs = []; c.lv = 0; const a = +s.a, b = +s.b, N = lim ? 200 : 60; for (let i = 0; i <= N; i++) c.xs.push(a + (b - a) * i / N); c.j = 0; c.best = null; }
      if (c.end) { if (w.moving(s.d, s.k)) return; next(); continue; } if (c.j < c.xs.length) { const x = c.xs[c.j++]; w.set(s.d, s.k, x); let y = 0; const N = c.lv ? 6 : 2; for (let i = 0; i < N; i++) y += w.read(s.src) / N; r.lab += N * w.cost(s.src); if (lim ? cmp(y, s.goal === 'below' ? '<' : '>', +s.v) : !c.best || (s.goal === 'min' ? y < c.best.y : y > c.best.y)) { c.best = { x, y }; if (lim) c.j = c.xs.length; } if (c.j % 3 === 0) return; continue; }
      if (!c.best) return fail(`the signal never goes ${s.goal === 'below' ? 'below' : 'above'} ${s.v}. The program has stopped.`); if (!lim && c.lv < 2) { c.lv++; const d = Math.abs(+s.b - +s.a) / 60 / 8 ** (c.lv - 1), lo = Math.min(+s.a, +s.b), hi = Math.max(+s.a, +s.b), x0 = c.best.x; c.best = null; c.xs = []; for (let i = -10; i <= 10; i++) { const x = x0 + d * i / 8; if (x >= lo && x <= hi) c.xs.push(x); } c.j = 0; continue; }
      const b = c.best; r.last = b.y; row(r, { name: { max: 'Maximum', min: 'Minimum', above: 'Above ' + s.v, below: 'Below ' + s.v }[s.goal], y: b.y, sd: 0, unit: w.unit(s.src), found: b.x, fu: w.name(s.d, s.k).unit }); w.go(s.d, s.k, b.x); c.end = 1; return; }
    if (s.t === 'until') { c.t += dt; dt = 0; const y = w.read(s.src); r.last = y; if (cmp(y, s.op, +s.v)) { next(); return; } if (c.t > (+s.max || 60)) return fail(`the value did not arrive in ${+s.max || 60} seconds.`); return; }
    if (s.t === 'robot') { if (first) { const m = w.robot(s); if (m) { if (m.startsWith('EMPTY') && r.stack.some(q => P[q.i].kind === 'rack')) { stop('All the wafers are done.', true); return; } return fail(m.replace('EMPTY ', '')); } return; } if (w.robotBusy(s.d)) return; const m = w.robotError(); if (m) return fail(m); next(); continue; }
    if (s.t === 'if') { const y = w.read(s.src); r.last = y; if (cmp(y, s.op, +s.v)) { r.stack.push({ i: r.i, if: 1 }); next(); } else { r.i = endOf(P, r.i) + 1; r.c = null; } continue; }
    if (s.t === 'for') {
      let q = r.stack.at(-1); if (!q || q.i !== r.i) { q = { i: r.i, j: 0 }; r.stack.push(q); c.go = 0; } const more = s.kind === 'rack' ? w.left(s.o) > 0 && q.j < 60 : q.j < Math.max(1, Math.round(s.n || 1)); if (!more) { r.stack.pop(); r.i = endOf(P, r.i) + 1; r.c = null; continue; }
      if (s.kind === 'dev') { if (!c.go) { c.go = 1; q.v = at({ a: +s.a, b: +s.b, n: Math.round(s.n) }, q.j); w.go(s.d, s.k, q.v); } if (w.moving(s.d, s.k)) return; } next(); continue; }
    if (s.t === 'end') { const q = r.stack.at(-1); if (!q) { next(); continue; } if (q.if) { r.stack.pop(); next(); continue; } q.j++; r.i = q.i; r.c = null; continue; }
    next();
  }
}
// where every loop is now: this becomes the x of the graphs
function tags(r) { return r.stack.filter(q => !q.if).map(q => { const s = r.P[q.i]; if (s.kind === 'dev') { const n = r.w.name(s.d, s.k); return { id: s.d + '.' + s.k, label: n.label, unit: n.unit, v: q.v }; } return s.kind === 'rack' ? { id: 'wafer', label: 'Wafer', unit: '', v: q.j + 1, s: r.w.wafer() } : { id: 'n' + q.i, label: 'Repetition', unit: '', v: q.j + 1 }; }); }
function row(r, o) { const wafer = r.w.wafer(); r.rows.push({ ...o, at: tags(r), ...(wafer ? { wafer } : {}) }); if (r.rows.length > 20000) r.rows.shift(); r.n++; r.w.changed?.(); }

// ---------- what to draw: points, a line, or a map
export function shape(rows, name) {
  const R = rows.filter(q => q.name === name); if (!R.length) return null; const L = R[0].at, vary = L.map((l, i) => ({ ...l, i, n: new Set(R.map(q => q.at[i]?.v)).size })).filter(l => l.n > 1); if (vary.length >= 2) { const [Y, X] = vary.slice(-2), xs = [...new Set(R.map(q => q.at[X.i].v))].sort((a, b) => a - b), ys = [...new Set(R.map(q => q.at[Y.i].v))].sort((a, b) => a - b), Z = ys.map(() => xs.map(() => null)); for (const q of R) Z[ys.indexOf(q.at[Y.i].v)][xs.indexOf(q.at[X.i].v)] = q.y; return { kind: 'map', X, Y, xs, ys, Z, unit: R[0].unit, n: R.length }; }
  if (vary.length === 1) { const X = vary[0]; return { kind: 'line', X, x: R.map(q => q.at[X.i].v), y: R.map(q => q.y), sd: R.map(q => q.sd), names: R.map(q => q.at[X.i].s || ''), unit: R[0].unit, n: R.length }; } return { kind: 'line', X: { label: 'Measure', unit: '' }, x: R.map((_, i) => i + 1), y: R.map(q => q.y), sd: R.map(q => q.sd), names: R.map(q => q.wafer || ''), unit: R[0].unit, n: R.length };
}
export function csv(rows) { const H = []; for (const r of rows) for (const a of r.at) { const h = `${a.label}${a.unit ? ` (${a.unit})` : ''}`; if (!H.includes(h)) H.push(h); } const q = s => `"${String(s ?? '').replace(/"/g, '""')}"`; return ['Measure', ...H, 'Value', 'Error', 'Unit', 'Found at', 'Wafer'].map(q).join(',') + '\n' + rows.map(r => [q(r.name), ...H.map(h => { const a = r.at.find(a => `${a.label}${a.unit ? ` (${a.unit})` : ''}` === h); return a ? a.v : ''; }), r.y, r.sd, q(r.unit), r.found ?? '', q(r.wafer)].join(',')).join('\n'); }
