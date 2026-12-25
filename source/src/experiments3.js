// Experiments with wafers, the long slide and the robot.
const P = (type, id, x, y, a = 0, p = {}, label = id, o = {}) => ({ type, id, x, y, a, p, label, ...o });
const W = (id, film, k, at, slot = 0) => P('siwafer', id, 0, 0, 0, { film }, id, { at: { k, id: at, slot } });
// pump and probe on a standing wafer; the probe goes there and back on the slide
export const OPTICS = (pos = 100) => [P('fs', 'laser', -580, 150, 0, { P: 500, tau: 80 }, 'fs laser'), P('bs', 'BS', -380, 150, 135, { R: 2 }, '2% probe'),
  P('mirror', 'M1', -380, 350, 315), P('slide', 'slide', -115, 323, 0, { L: 200, pos }, 'Long slide'), P('mirror', 'M2', -115 + pos - 100, 350, 225, {}, 'M2', { on: { id: 'slide', x: 0, y: 27, a: 225 } }), P('mirror', 'M3', -115 + pos - 100, 275, 135, {}, 'M3', { on: { id: 'slide', x: 0, y: -48, a: 135 } }), P('mirror', 'M4', -330, 275, -45), P('mirror', 'M5', -330, 12.5, 45),
  P('chopper', 'chop', -100, 150, 0, { f: 1370 }, 'Chopper'), P('mirror', 'M6', 137.5, 150, 225), P('mirror', 'M7', 137.5, 80, 135), P('mirror', 'M8', -265, 80, -45), P('mirror', 'M9', -265, -12.5, 45),
  P('lens', 'L1', 110, 0, 0, { f: 150 }, 'f = 150'), P('holder', 'holder', 260, 0, 200, {}, 'Holder'), P('pd', 'PD', 58, -200.6, 44.8, { R: 1e3 }, 'PD probe'), P('block', 'dump', 68, -135.6, 35.2, {}, 'Dump'), P('block', 'dump2', 420, 0, 180, {}, 'Dump')];
const SCAN = (a, b, n = 160) => ({ el: 'slide', k: 'pos', a, b, n, src: 'lock', d: 'PD', ps: 1, zero: 100 });
export const ROBOTS = [
  { id: 'arm', g: 'robots', name: 'First steps with the robot', time: '7 min', tag: 'Take and put, no laser',
    intro: 'A robot arm, two shelves, a few 6 inch silicon wafers and a lens. Select the robot, then click things: it offers to take them, and to put them where you click. It changes its tool by itself.',
    els: [P('rack', 'in', -460, 0, 0, {}, 'Shelf 1'), P('rack', 'out', 460, 0, 180, {}, 'Shelf 2'), P('robot', 'robot', 0, 0, 90, {}, 'Robot'), P('lens', 'lens', -150, 325, 0, { f: 100 }, 'Lens'), W('W1', 'Bare silicon', 'rack', 'in', 0), W('W2', 'Gold', 'rack', 'in', 1), W('W3', 'Bismuth', 'rack', 'in', 2)],
    inst: { open: [] },
    steps: [
      { t: 'Click <b>Shelf 1</b>. In its panel choose what to put in slot 4 (GaAs, for example). A new wafer appears.', ok: c => c.has('siwafer') && c.flag.slot },
      { t: 'Select the <b>Robot</b>. Now click a wafer in Shelf 1 and choose <b>Take</b>. Then click Shelf 2 and choose <b>Put</b>.', hint: 'The panel of the robot has the same orders as buttons, under “What can it do now?”.', ok: c => c.flag.rtake && c.flag.rput },
      { t: 'With the robot selected, click the <b>Lens</b> and let the robot take it. Then click another place on the table. Look at the hand: it changed its tool.', ok: c => c.moved('lens') && !c.at('lens') && c.el('robot').p.tool === 'Gripping hand' },
      { t: 'Drag the yellow ball of the hand towards something. When a green circle appears, let go: the robot does the rest. In the panel you choose the tool and its size.', hint: 'Hold Alt while you drag if you only want to move the hand.', ok: c => c.flag.hand },
      { t: 'Now a program. Press <b>Write it for me</b>: two steps appear, take from Shelf 1 and put in Shelf 2. Press <b>Run</b>.', hint: 'Press Record, and every order that you give becomes a step of the program.', ok: c => c.flag.run && ['W1', 'W2', 'W3'].every(w => c.at(w)?.id === 'out') },
      { t: 'Change the program so that it brings all the wafers back to Shelf 1, and run it.', hint: 'Swap the two shelves in the menus of the two steps.', ok: c => ['W1', 'W2', 'W3'].every(w => c.at(w)?.id === 'in') && c.flag.program }],
    see: 'The arm has six joints: three bring the wrist to a point, three turn the hand. The program computes the angles of the joints from the place you ask for. This is called inverse kinematics. A wafer is held with vacuum by a fork or a cup, because fingers would scratch it. A mount is held by fingers, because it has no flat face.', course: null },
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
    see: 'A machine like this measures all night with the same alignment for every wafer, so small differences between samples become visible. The weak point is the position: if a wafer stands half a millimetre further back, time zero moves by a few picoseconds. That is why each curve must show its own time zero.', course: 'Semiconductor Photonics' },
  { id: 'plan', g: 'build', name: 'Plan a real setup on two tables', time: '8 min', tag: 'Tables, meter, bars, build plan',
    intro: 'Before you build a setup, try it here. The laser is on one table and the experiment on another. You choose the size and the place of the tables, measure, hold a lens from above, and check that everything fits.',
    env: { tables: [{ id: 'T1', name: 'Laser table', x: -700, y: 0, w: 1200, h: 900, a: 0 }, { id: 'T2', name: 'Experiment', x: 1000, y: 0, w: 1500, h: 900, a: 0 }] },
    els: [P('hene', 'laser', -1000, 100, 0, {}, 'HeNe'), P('mirror', 'M1', -400, 100, 225), P('mirror', 'M2', -400, -100, 45), P('iris', 'I1', 350, -100, 0, { d: 6 }, 'Iris'), P('lens', 'L1', 700, -100, 0, { f: 200 }, 'f = 200'), P('thing', 'cryo', 900, -100, 0, { w: 160, d: 160, h: 60, c: 'Blue' }, 'Cryostat base'), P('thing', 'box', 850, 25, 0, { w: 220, d: 150, h: 90, c: 'White' }, 'Controller'), P('meter', 'meter', 1300, -100, 180, {}, 'Power meter')],
    inst: { open: [] },
    steps: [
      { t: 'Open the tab <b>Room</b>. The laser table is far from the other: in <b>Put it</b> choose to the left of Experiment, with a space of 150 mm, and press <b>Place</b>. The parts move with their table.', hint: 'You can also press Move the tables with the mouse, and drag. First open the Laser table in the list.', ok: c => c.gap() >= 0 && c.gap() <= 200 },
      { t: 'Press <b>Measure</b>, click mirror <b>M2</b> and then the <b>lens</b>. You read the distance, the free space and the time of the light.', ok: c => c.env.meas.length > 0 },
      { t: 'Look at <b>Does it fit?</b>. The controller and the cryostat are in the same place. Move the controller until the message goes away.', hint: 'Click the message to go there. With the buttons at the top right you move a part by steps you choose.', ok: c => c.flag.fits && c.time > 3 },
      { t: 'Hold the lens from above. Click it, and in <b>Held from</b> choose above, upside down. Then press <b>Add a bridge over it</b>.', ok: c => c.el('L1').up && c.el('L1').sup > 0 },
      { t: 'Put a <b>beam pipe</b> between the two tables, on the beam, so nobody walks into the light. Then in the Room tab open the <b>build plan</b>.', hint: 'The pipe is in Parts, under Bars and objects. Make it as long as the space.', ok: c => c.has('pipe') && c.flag.plan }],
    see: 'The plan gives every part a number, its hole on the table and its angle. Print it and take it to the lab. What the simulation does not know: cables, how much the bars bend and vibrate, the weight, and how much room your hands need to turn the knobs. Leave at least 50 mm around what you must touch.', course: null }
];
