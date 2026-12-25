// Experiments with wafers, the long slide and the robot.
const P = (type, id, x, y, a = 0, p = {}, label = id, o = {}) => ({ type, id, x, y, a, p, label, ...o });
const W = (id, film, k, at, slot = 0) => P('siwafer', id, 0, 0, 0, { film }, id, { at: { k, id: at, slot } });
// pump and probe on a standing wafer; the probe goes there and back on the slide
export const OPTICS = (pos = 100) => [P('fs', 'laser', -580, 150, 0, { P: 500, tau: 80 }, 'fs laser'), P('bs', 'BS', -380, 150, 135, { R: 2 }, '2% probe'),
  P('mirror', 'M1', -380, 350, 315), P('slide', 'slide', -155, 312.5, 0, { L: 200, pos }, 'Long slide'), P('mirror', 'M2', -155 + pos - 100, 350, 225, {}, 'M2', { on: { id: 'slide', x: 0, y: 37.5, a: 225 } }), P('mirror', 'M3', -155 + pos - 100, 275, 135, {}, 'M3', { on: { id: 'slide', x: 0, y: -37.5, a: 135 } }), P('mirror', 'M4', -330, 275, -45), P('mirror', 'M5', -330, 12.5, 45),
  P('chopper', 'chop', -100, 150, 0, { f: 1370 }, 'Chopper'), P('mirror', 'M6', 100, 150, 225), P('mirror', 'M7', 100, 80, 135), P('mirror', 'M8', -262.5, 80, -45), P('mirror', 'M9', -262.5, -12.5, 45),
  P('lens', 'L1', 110, 0, 0, { f: 150 }, 'f = 150'), P('holder', 'holder', 260, 0, 200, {}, 'Holder'), P('pd', 'PD', 68, -190, 44.8, { R: 1e3 }, 'PD probe'), P('block', 'dump', 56, -144, 35.2, {}, 'Dump'), P('block', 'dump2', 420, 0, 180, {}, 'Dump')];
const SCAN = (a, b, n = 160) => ({ el: 'slide', k: 'pos', a, b, n, src: 'lock', d: 'PD', ps: 1, zero: 100 });
export const ROBOTS = [
  { id: 'arm', g: 'robots', name: 'First steps with the robot', time: '6 min', tag: 'Move wafers, no laser',
    intro: 'A robot arm, two shelves, a few 6 inch silicon wafers. Learn to choose what is in a shelf, to move the arm by hand, to save a position, and then to let it work alone.',
    els: [P('rack', 'in', -460, 0, 0, {}, 'Shelf 1'), P('rack', 'out', 460, 0, 180, {}, 'Shelf 2'), P('robot', 'robot', 0, 0, 90, {}, 'Robot'), W('W1', 'Bare silicon', 'rack', 'in', 0), W('W2', 'Gold', 'rack', 'in', 1), W('W3', 'Bismuth', 'rack', 'in', 2)],
    inst: { open: [] },
    steps: [
      { t: 'Click <b>Shelf 1</b>. In its panel choose what to put in slot 4 (GaAs, for example). A new wafer appears.', ok: c => c.has('siwafer') && c.flag.slot },
      { t: 'Click the <b>Robot</b>. Drag the yellow ball on its hand to move it flat, and the cone to move it up and down.', hint: 'The sliders in the panel do the same, and they also turn the hand.', ok: c => c.flag.hand },
      { t: 'In the panel press <b>Save this position</b>. Then move the arm away and press <b>Go</b>: it comes back alone.', ok: c => c.flag.saved && c.flag.went && c.el('robot').pts?.some(p => ['x', 'y', 'z'].every(k => Math.abs(p.q[k] - c.el('robot').pose[k]) < 0.5)) },
      { t: 'Now the program. Press <b>Write it for me</b>: two steps appear, take from Shelf 1 and put in Shelf 2. Press <b>Run</b>.', hint: 'You can also build it yourself with Add a step.', ok: c => c.flag.run && ['W1', 'W2', 'W3'].every(w => c.at(w)?.id === 'out') },
      { t: 'Change the program so that it brings all the wafers back to Shelf 1, and run it.', hint: 'Swap the two shelves in the menus of the two steps.', ok: c => ['W1', 'W2', 'W3'].every(w => c.at(w)?.id === 'in') && c.flag.program }],
    see: 'The arm has six joints: three bring the wrist to a point, three turn the hand. The program computes the angles of the joints from the place you ask for. This is called inverse kinematics. The hand holds the wafer from below with vacuum, so nothing touches the polished face.', course: null },
  { id: 'slide', g: 'robots', name: 'A delay with the long slide', time: '6 min', tag: 'Pump-probe on a wafer',
    intro: 'A normal delay stage moves by a few centimetres. Here two mirrors stand on a slide with 200 mm of travel: the probe goes there and back, so you can wait up to about 1.3 nanoseconds between pump and probe.',
    els: [...OPTICS(100), W('W1', 'GaAs', 'holder', 'holder')],
    inst: { open: ['lock', 'scan'], lock: { a: 'PD', ref: 'chop', tau: 0.1 }, scan: SCAN(99.7, 101.8, 180) },
    steps: [
      { t: 'Click the <b>Long slide</b> and move its position. The two mirrors M2 and M3 move with it, and the beam does not move sideways.', hint: 'The beam goes in and comes back parallel to the slide. If it were tilted, it would walk away from the sample.', ok: c => c.on('M2') === 'slide' && Math.abs(c.p('slide', 'pos') - 100) > 3 },
      { t: 'Start the scan. It moves the slide by 2 mm around time zero: 14 ps in all.', ok: c => c.scan?.done && c.scan.el === 'slide' && Math.max(...c.scan.y.map(Math.abs)) > 0 },
      { t: 'The signal does not go back to zero: something slower is still there. Scan again from 98 to 180 mm, with 300 points.', hint: 'Write the numbers in the recorder: from 98, to 180.', ok: c => c.scan?.done && c.scan.el === 'slide' && Math.abs(c.scan.q.b - c.scan.q.a) > 50 },
      { t: 'How long does the slow part live? Move the pointer on the curve: find the time after which it has fallen to 37% of its value just after the fast part.', ask: { unit: 'ps', ok: v => v > 65 && v < 125, yes: 'Right: about 90 ps. The electrons and the holes of this GaAs film recombine in that time.', no: 'Not yet. Take the height a few picoseconds after zero, multiply it by 0.37, and look where the curve crosses that height.' } },
      { t: 'Take any other part, a filter or an iris, and put it on the plate of the slide. Its panel says “Stands on: Long slide”.', ok: c => c.riders?.('slide') > 2 }],
    see: '1 mm of slide is 2 mm of path, and light needs 6.67 ps for it. 200 mm are 1.33 ns. In a real lab the difficult part is that the beam must stay on the same point of the sample along the whole travel: a slide that is not straight gives a false decay.', course: 'Solid State Physics, Semiconductor Photonics' },
  { id: 'batch', g: 'robots', name: 'The robot measures the wafers', time: '10 min', tag: 'An automatic pump-probe',
    intro: 'Five wafers wait on a shelf. The robot takes one, puts it in the beam, the recorder scans the delay, the robot puts it on the other shelf and takes the next. You only read the curves. One wafer has no name.',
    els: [...OPTICS(100), P('robot', 'robot', 220, -250, 90, {}, 'Robot'), P('rack', 'in', -230, -250, 0, {}, 'To measure'), P('rack', 'out', 655, -250, 180, {}, 'Measured'), W('W1', 'Bare silicon', 'rack', 'in', 0), W('W2', 'Gold', 'rack', 'in', 1), W('W3', 'Bismuth', 'rack', 'in', 2), W('W4', 'GaAs', 'rack', 'in', 3), W('W5', 'Unknown A', 'rack', 'in', 4)],
    inst: { open: ['scan', 'robot'], lock: { a: 'PD', ref: 'chop', tau: 0.1 }, scan: SCAN(99.8, 101.2, 140) },
    steps: [
      { t: 'Click the <b>Robot</b> and press <b>Write it for me</b>. Read the five steps: take, put, scan, take, put.', ok: c => c.el('robot').prog?.length >= 5 },
      { t: 'Press <b>Run</b>. Choose a higher <b>Speed</b> if you don’t want to wait. A curve appears in <b>Wafer results</b> after each scan.', ok: c => c.results.length >= 1 },
      { t: 'Wait until all five wafers are on the second shelf.', ok: c => c.results.length >= 5 && ['W1', 'W2', 'W3', 'W4', 'W5'].every(w => c.at(w)?.id === 'out') },
      { t: 'Compare the curve of W5 with the others. What is on it?', ask: { opts: ['Bare silicon', 'Gold', 'Bismuth', 'GaAs'], ok: v => v === 'Bismuth', yes: 'Right. The oscillation at 2.93 THz is the signature of bismuth: its atoms swing together.', no: 'Not that one. Look at the shape in the first picoseconds.' } },
      { t: 'Your turn: fill the first shelf again with wafers you choose, change the program or the scan, and run it.', hint: 'First empty the second shelf: choose <b>empty</b> in its slots. Unknown B and Unknown C are two more riddles.', ok: c => c.results.length >= 6 }],
    see: 'A machine like this measures all night with the same alignment for every wafer, so small differences between samples become visible. The weak point is the position: if a wafer stands half a millimetre further back, time zero moves by a few picoseconds. That is why each curve must show its own time zero.', course: 'Semiconductor Photonics' }
];
