import { wOf } from './optics.js';
const P = (type, id, x, y, a = 0, p = {}, label = id) => ({ type, id, x, y, a, p, label });
const near = (v, t, d) => Math.abs(v - t) <= d;
// angle of a mirror at `at` that sends light coming from `a` towards `b`
export const via = (a, at, b) => { const u = [at[0] - a[0], at[1] - a[1]], v = [b[0] - at[0], b[1] - at[1]], n = Math.hypot(...u), m = Math.hypot(...v); return Math.atan2(v[1] / m - u[1] / n, v[0] / m - u[0] / n) * 180 / Math.PI; };
const THZ = wafer => [P('fs', 'laser', -560, -350, 0, { P: 600, tau: 100 }, 'fs laser'), P('bs', 'BS', -350, -350, 135, { R: 95 }, '95% pump'), P('retro', 'delay', -337.5, -37.5, -90, { pos: 50 }, 'Delay'), P('mirror', 'M1', -325, -200, 45), P('chopper', 'chop', -250, -200, 0, { f: 1370 }, 'Chopper'), P('lens', 'L1', -150, -200, 0, { f: 100 }, 'f = 100'), P('emitter', 'emitter', -50, -200, 0, {}, 'Emitter'), P('oap', 'P1', 0, -200, 135, { f: 50 }), P('wafer', 'sample', 0, -112.5, 90, wafer, 'Pellet'), P('oap', 'P2', 0, -25, -45, { f: 150 }), P('ito', 'ITO', 75, -25, 135, {}, 'ITO'), P('mirror', 'M2', 275, -350, 135), P('mirror', 'M3', 275, -250, 225), P('mirror', 'M4', 75, -250, 45), P('lens', 'L2', 75, -100, 90, { f: 150 }, 'f = 150'), P('eo', 'crystal', 75, 50, 90, {}, 'Detector'), P('qwp', 'QWP', 75, 125, 90, { t: 45 }, 'λ/4'), P('pbs', 'PBS', 75, 200, -45, {}, 'Cube'), P('pd', 'A', 75, 325, 270, { R: 1e3 }, 'A'), P('pd', 'B', 225, 200, 180, { R: 1e3 }, 'B')];
const C0 = [0, 0], F0 = [-450, 250], A1 = [300, -500 / 3], B1 = [-300, -160], D1 = [300, 160], E1 = [-150, 350], Z1 = [105, -245];
export const MORE = [
  // ---------- beams
  { id: 'isolator', g: 'beams', name: 'A one-way street for light', time: '4 min',
    intro: 'Light reflected back into a laser disturbs it, and can even destroy it. An isolator lets light go out and does not let it come back. It works because of a crystal in a magnet, the Faraday rotator. Here the mirror at the end sends everything back.',
    els: [P('hene', 'laser', -450, 0, 0, { pol: 0, P: 2 }, 'HeNe'), P('bs', 'BS', -225, 0, 45, { R: 50 }, '50:50'), P('pol', 'P1', -100, 0, 0, { t: 0 }, 'Polariser 1'), P('faraday', 'FR', 0, 0, 0, { t: 0 }, 'Faraday'), P('pol', 'P2', 100, 0, 0, { t: 0 }, 'Polariser 2'), P('mirror', 'M', 225, 0, 180, {}, 'Mirror'), P('meter', 'back', -225, 200, 270, {}, 'Comes back')],
    inst: { open: ['meter'], meter: { d: 'back' } },
    steps: [
      { t: 'The magnet is off (rotation 0°). Read how much light comes back.', ok: c => c.time > 4 },
      { t: 'Set the rotation of <b>Faraday</b> to 45°. Now polariser 2 stops half of the light: turn it to 45° too.', ok: c => near(c.p('FR', 't'), 45, 1) && near(c.p('P2', 't'), 45, 1) },
      { t: 'Look at the meter: less than 1% of the light comes back, although it goes out as before.', hint: 'Going back, the Faraday turns the light by another 45° in the same sense: 90° in all. Polariser 1 stops it.', ok: c => c.P('back') < 1.2e-5 && c.hits('back').length > 0 },
      { t: 'Try the wrong sign: polariser 2 at −45°. Now light cannot even go out.', ok: c => near(c.p('P2', 't'), -45, 1) },
      { t: 'Put it back at 45°, and use a <b>Half-wave plate</b> at 22.5° in place of the Faraday. It turns by 45° too, but coming back it undoes what it did.', ok: c => !c.has('faraday') && c.has('hwp') && c.P('back') > 1e-4 }],
    see: 'A wave plate, a lens, a mirror: light can always go back the way it came. Only a magnet breaks this rule, because the magnetic field does not care where the light is going.', course: null },
  { id: 'fibre', g: 'beams', name: 'Put light into a fibre', time: '6 min', tag: 'A game of patience',
    intro: 'The core of a single-mode fibre is 5 µm wide, one tenth of a hair. The light must arrive there centred, straight and with the right size. Two mirrors, four knobs, and a lot of patience: every optics student has lost an afternoon on this.',
    els: [P('hene', 'laser', -500, 100, 0, { P: 2 }, 'HeNe'), P('mirror', 'M1', -175, 100, 135, { fine: 3.1, tip: -2.4 }), P('mirror', 'M2', -175, 275, -45, { fine: 0.9, tip: -1.2 }), P('objective', 'obj', 0, 275, 0, { m: 20 }, '20×'), P('fibin', 'in', 9, 275, 180, { type: 'Multimode', pos: 0.12 }, 'Fibre in'), P('fibout', 'out', 175, 100, 0, {}, 'Fibre out'), P('meter', 'meter', 375, 100, 180, {}, 'Power')],
    inst: { open: ['meter'], meter: { d: 'meter' } },
    steps: [
      { t: 'Start easy: the fibre is <b>multimode</b>, with a wide core. Turn the knobs of M1 and M2 until at least 60% of the light goes in.', hint: 'Always the same dance: turn one knob to the maximum, then the other. Horizontal and vertical are independent. The panel of the fibre input shows the percentage.', ok: c => c.el('in').info?.eta > 0.6 },
      { t: 'Now the real one: change the core of the fibre input to <b>Single mode</b>.', ok: c => c.p('in', 'type') === 'Single mode' },
      { t: 'Get 10%. Knobs of M2 first, they move the spot; use small steps.', ok: c => c.p('in', 'type') === 'Single mode' && c.el('in').info?.eta > 0.1 },
      { t: 'Move the <b>Slide</b> of the fibre until the tip is exactly in the focus, and touch the knobs again. Get more than 65%.', ok: c => c.p('in', 'type') === 'Single mode' && c.el('in').info?.eta > 0.65 },
      { t: 'Open the menu ⋯ and choose <b>Bump into the table</b>. You know what to do.', ok: c => c.p('in', 'type') === 'Single mode' && c.el('in').info?.eta > 0.5 && c.flag.bump }],
    see: 'What enters is not decided by the core like a hole, but by how similar the spot is to the wave that the fibre can carry: position, angle and width. With a 40× objective the spot would be smaller, and not necessarily better.', course: null },

  // ---------- waves
  { id: 'slits', g: 'waves', name: 'Two slits, one photon at a time', time: '5 min', tag: 'The most beautiful experiment',
    intro: 'Behind two slits light makes bands, because two waves add and cancel. So far, waves. But then you take away almost all the light, until the photons arrive one by one, each alone in the lab. And the bands come back.',
    els: [P('hene', 'laser', -600, 0, 0, { P: 2 }, 'HeNe'), P('nd', 'ND', -400, 0, 0, { od: 0 }, 'Grey filter'), P('slits', 'slits', -300, 0, 0, { n: 2, a: 40, d: 200 }, 'Two slits'), P('cam', 'cam', 500, 0, 180, {}, 'Camera')],
    inst: { open: ['cam'], cam: { d: 'cam' } },
    steps: [
      { t: 'Look at the camera. The bands are 2.5 mm apart: wavelength × distance ÷ distance between the slits.', ok: c => c.time > 5 },
      { t: 'Put the slits at 400 µm from each other. The bands become twice as narrow.', ok: c => near(c.p('slits', 'd'), 400, 5) },
      { t: 'Go back to 200 µm, then try <b>1</b> slit, and then <b>6</b>. More slits make the bright lines thinner: this is how a grating is born.', ok: c => c.p('slits', 'n') === 6 },
      { t: 'Two slits again. Set the grey filter to <b>OD 11</b> and the camera to <b>One photon at a time</b>. The first ones seem to fall anywhere.', ok: c => c.p('slits', 'n') === 2 && c.p('ND', 'od') >= 10.5 && c.p('cam', 'mode') !== 'Picture' && c.photons > 20 },
      { t: 'Wait until 5000 photons have arrived.', ok: c => c.p('slits', 'n') === 2 && c.photons > 5000 && c.p('ND', 'od') >= 10.5 }],
    see: 'Each photon is found in one point, and yet each one “knows” about both slits: with one slit closed it would fall also where now it never falls. The wave is not made by many photons together. It is the probability of each one.', course: 'Semiconductor Photonics, chapter 3' },
  { id: 'coherence', g: 'waves', name: 'A lamp that interferes', time: '4 min',
    intro: 'The same interferometer as before, but with an LED. Its light stays in step for only a few micrometres, so there are fringes only when the two arms are equal within that distance. This is a disadvantage that became an instrument: it is how the eye doctor sees the layers of your retina.',
    els: [P('led', 'laser', -400, 0, 0, { lam: 520, dl: 30, P: 1.5 }, 'LED'), P('bs', 'BS', 0, 0, 45, {}, '50:50'), P('mirror', 'M1', 200, 0, 180), P('piezo', 'M2', 0, -200, 90, {}, 'M2 piezo'), P('pd', 'PD', 0, 200, 270, { R: 1e4 }, 'PD')],
    inst: { open: ['scan'], scan: { el: 'M2', k: 'pz', a: -8, b: 8, n: 1600, src: 'dc', d: 'PD', fast: 1 } },
    steps: [
      { t: 'Start the scan. A small packet of fringes, and nothing on the two sides.', ok: c => c.scan && c.scan.el === 'M2' && c.scan.done },
      { t: 'Press <b>Spectrum</b>. The computer turns the fringes into the colours of the LED: you have built a Fourier spectrometer.', ok: c => c.flag.fft },
      { t: 'Point at the peak and read it, in 1/µm. One fringe is half a wavelength, so the wavelength is 2 divided by that number. How much is it?', ask: { unit: 'nm', ok: v => near(v, 520, 14), no: 'Not yet. For example 4.00 per µm would be 2/4.00 = 0.500 µm = 500 nm.' } },
      { t: 'Make the LED three times narrower: width <b>10 nm</b>. Scan again: the packet is three times longer.', ok: c => near(c.p('laser', 'dl'), 10, 1) && c.scan && c.scan.done && c.scan.src.dl <= 11 }],
    see: 'Coherence length and width of the spectrum are the same thing seen from two sides: λ²/Δλ. For 30 nm it is 9 µm of path, for a HeNe it is tens of centimetres.', course: null },
  { id: 'fabry', g: 'waves', name: 'The hidden notes of a laser', time: '5 min',
    intro: 'A HeNe looks like one pure colour, but it plays three notes at the same time, so near that no spectrometer separates them. A Fabry-Perot cavity can: it lets light through only when a whole number of half waves fits between its mirrors.',
    els: [P('hene', 'laser', -425, 0, 0, { P: 2 }, 'HeNe'), P('etalon', 'FP', -50, 0, 0, { d: 50, R: 98.5 }, 'Fabry-Perot'), P('pd', 'PD', 225, 0, 180, { R: 1e4 }, 'PD')],
    inst: { open: ['scan'], scan: { el: 'FP', k: 'pz', a: 0, b: 0.7, n: 1500, src: 'dc', d: 'PD', fast: 1 } },
    steps: [
      { t: 'Start the scan: the piezo moves one mirror by 0.7 µm. You see a group of three peaks, and then the same group again.', ok: c => c.scan && c.scan.el === 'FP' && c.scan.done },
      { t: 'The group repeats every half wavelength (0.316 µm), which for a cavity of 50 mm means 2998 MHz. Press on a peak, move to the next one, read Δ, and compute the distance between two neighbours in MHz.', hint: 'Δ ÷ 0.3164 × 2998.', ask: { unit: 'MHz', ok: v => near(v, 687, 45), no: 'Not yet. Measure between two peaks of the same group: Δ is about 0.07 µm.' } },
      { t: 'Those are the modes of the laser: c/2L with L the length of its tube. From 687 MHz, how long is the tube?', hint: 'L = c/(2 × 687 MHz) = 3·10⁸ / 1.374·10⁹ m.', ask: { unit: 'cm', ok: v => near(v, 21.8, 1), no: 'Not yet: L = c / (2 × 687 MHz), in centimetres.' } },
      { t: 'Use worse mirrors: reflection <b>90%</b>. Scan again. The peaks melt into one.', ok: c => near(c.p('FP', 'R'), 90, 1.5) && c.scan && c.scan.done && c.scan.src.R < 92 }],
    see: 'Better mirrors, thinner peaks: the number of bounces is what counts, and it is called finesse. Two such mirrors with a medium that amplifies in between are a laser.', course: 'Semiconductor Photonics, chapter 8' },

  // ---------- detectors
  { id: 'noise', g: 'detect', name: 'Listen to the noise', time: '4 min',
    intro: 'The spectrum analyser shows how much noise there is at each frequency. It is the map you need before choosing where to put your signal.',
    els: [P('diode', 'laser', -350, 0, 0, { lam: 650, P: 1 }, 'Diode 650'), P('nd', 'ND', -175, 0, 0, { od: 4 }, 'OD 4'), P('chopper', 'chop', -50, 0, 0, { f: 130 }, 'Chopper'), P('pd', 'PD', 150, 0, 180, { R: 1e6 }, 'PD')],
    env: { lights: true }, inst: { open: ['sa', 'lock'], sa: { a: 'PD' }, lock: { a: 'PD', ref: 'chop', tau: 0.1 } },
    steps: [
      { t: 'Find the lamps: a line at 100 Hz, and its multiples. Then find the chopper, at 130 Hz.', ok: c => c.time > 8 },
      { t: 'The chopper is too near to the lamps. Move it above 1000 Hz, where nobody disturbs it. Watch S/N on the lock-in.', ok: c => c.p('chop', 'f') > 1000 && c.p('chop', 'f') % 50 > 4 },
      { t: 'Switch off the <b>lights</b> of the room. The lines disappear, and the floor goes down too: also the steady light of the lamps made noise.', ok: c => !c.env.lights },
      { t: 'Now the floor is the thermal noise of the resistor. Put <b>10 MΩ</b>: the noise grows by √10, the signal by 10.', hint: 'But look on the right: the photodiode has become slow, and the curve falls.', ok: c => c.p('PD', 'R') === 1e7 },
      { t: 'How many nV/√Hz does a 1 MΩ resistor give at room temperature?', hint: 'The root of 4kTR. One kΩ gives 4 nV/√Hz, and it goes with the square root.', ask: { unit: 'nV/√Hz', ok: v => near(v, 127, 9), no: 'Not yet: 4 nV/√Hz × √1000.' } }],
    see: 'On the left the 1/f noise, in the middle the lines of the mains, on the right the end of the bandwidth. The good place is a quiet valley: a few kHz, far from every multiple of 50 Hz.', course: 'Photonics and Radiometry, chapter 6. Electronics from zero, chapter 10' },
  { id: 'faint', g: 'detect', name: 'The faintest light', time: '4 min',
    intro: 'Five picowatts: ten million photons per second, a star seen by naked eye. A photodiode must add its own amplifier, which makes noise. A photomultiplier multiplies the electrons before the noise can arrive.',
    els: [P('diode', 'laser', -450, 0, 0, { lam: 500, P: 1 }, 'Diode 500'), P('nd', 'ND', -300, 0, 0, { od: 8 }, 'OD 8'), P('chopper', 'chop', -175, 0, 0, { f: 370 }, 'Chopper'), P('bs', 'BS', -25, 0, 45, {}, '50:50'), P('pmt', 'PMT', 225, 0, 180, { kv: 800, R: 1e4 }, 'PMT'), P('pd', 'PD', -25, -200, 90, { R: 1e7 }, 'Photodiode')],
    inst: { open: ['lock', 'scope'], scope: { a: 'PMT', b: 'PD', tdiv: 1e-3, va: 0.001, vb: 0.001 }, lock: { a: 'PD', ref: 'chop', tau: 0.1 } },
    steps: [
      { t: 'Read S/N on the lock-in with the photodiode as input.', ok: c => c.time > 5 },
      { t: 'Change <b>Input A</b> to the PMT. Same light, much better S/N.', ok: c => c.inst.lock.a === 'PMT' },
      { t: 'Raise the high voltage to 1000 V. The signal grows five times, but S/N stays the same: now the noise is that of the photons themselves.', ok: c => c.p('PMT', 'kv') >= 990 },
      { t: 'Do the thing you must never do: switch on the <b>lights</b> with the PMT open.', ok: c => c.env.lights },
      { t: 'Lights off. Change the colour of the laser to <b>900 nm</b>: now the PMT is blind, and the photodiode wins.', ok: c => !c.env.lights && c.p('laser', 'lam') >= 880 }],
    see: 'Lots of light: photodiode. Very little light, visible: photomultiplier. In between, or in the near infrared: avalanche photodiode. Try it: it is on the shelf.', course: 'Photonics and Radiometry, chapters 8 and 10' },

  // ---------- pulses
  { id: 'speed', g: 'pulses', name: 'Measure the speed of light', time: '4 min',
    intro: 'Galileo tried with two lanterns on two hills. You have a pulse of 100 femtoseconds, a photodiode that answers in a fifth of a nanosecond, and a table: it is enough.',
    els: [P('fs', 'laser', -550, 0, 0, { P: 4, tau: 100 }, 'fs laser'), P('bs', 'BS', -300, 0, 45, {}, '50:50'), P('fast', 'near', -112, 0, 180, {}, 'Near'), P('mirror', 'M1', -300, -350, 45), P('mirror', 'M2', 600, -350, 135), P('mirror', 'M3', 600, 300, 225), P('fast', 'far', 0, 300, 0, {}, 'Far')],
    inst: { open: ['scope'], scope: { a: 'near', b: 'far', tdiv: 2e-9, va: 0.5, vb: 0.5 } },
    steps: [
      { t: 'The yellow pulse goes straight to the near photodiode, the blue one makes the long tour. The laser gives one every 12.5 ns.', ok: c => c.time > 5 },
      { t: 'On the scope press on the yellow peak and move to the first blue one. How long is the delay?', ask: { unit: 'ns', ok: v => near(v, 7.67, 0.35), no: 'Not yet. Press on the first yellow peak, then move to the blue peak that follows, and read Δt.' } },
      { t: 'The long way is <b>2.300 m</b> longer. So the speed of light is…', ask: { unit: '× 10⁸ m/s', ok: v => near(v, 3, 0.15), no: 'Not yet: 2.300 m divided by the delay in seconds.' } },
      { t: 'Move the mirrors M2 and M3 to the left by 150 mm. The path becomes 300 mm shorter: how much earlier does the pulse arrive?', hint: 'Light travels 30 cm in one nanosecond. It is the most useful number of an ultrafast lab.', ok: c => near(c.el('M2').x, 450, 8) && near(c.el('M3').x, 450, 8) }],
    see: 'One nanosecond is 30 cm, one picosecond 0.3 mm, one femtosecond 0.3 µm. So a slide that moves by micrometres is a clock with femtosecond precision.', course: null },
  { id: 'amplify', g: 'pulses', name: 'Amplify a pulse', time: '5 min',
    intro: 'Titanium-sapphire is a pink crystal. A green laser fills it with energy, and the red pulse that crosses it takes the energy away. One crossing is not enough, so the beam is sent through three times: a multipass amplifier, like those inside the big lasers.',
    els: [P('fs', 'laser', F0[0], F0[1], Math.atan2(-F0[1], -F0[0]) * 57.29578, { P: 5, tau: 100 }, 'fs laser'), P('green', 'pump', -560, 0, 0, { P: 0 }, 'Green pump'), P('tisa', 'TiSa', 0, 0, 0, {}, 'Ti:sapphire'), P('block', 'dump', 200, 0, 180, {}, 'Dump'),
      P('mirror', 'M1', ...A1, via(F0, A1, B1)), P('mirror', 'M2', ...B1, via(A1, B1, C0)), P('mirror', 'M3', ...D1, via(B1, D1, E1)), P('mirror', 'M4', ...E1, via(D1, E1, C0)), P('meter', 'meter', ...Z1, Math.atan2(-Z1[1], -Z1[0]) * 57.29578, {}, 'Amplified')],
    inst: { open: ['meter', 'scan'], meter: { d: 'meter' }, scan: { el: 'pump', k: 'P', a: 0, b: 6000, n: 60, src: 'dc', d: 'meter' } },
    steps: [
      { t: 'Follow the red beam: it crosses the crystal three times, always from another side. With the pump off, about 5 mW arrive.', ok: c => c.time > 6 },
      { t: 'Give power to the <b>green pump</b>: 5 W. Look at the meter.', ok: c => c.p('pump', 'P') >= 4900 && c.P('meter') > 0.05 },
      { t: 'Scan the pump from 0 to 6 W. The curve bends upwards: the gain is an exponential.', ok: c => c.scan && c.scan.el === 'pump' && c.scan.done },
      { t: 'Now put a strong seed: <b>500 mW</b> from the fs laser. You take out much more energy, but it is multiplied by a much smaller number.', ok: c => c.p('laser', 'P') >= 480 && c.p('pump', 'P') >= 4900 },
      { t: 'Move the mirror M4 a little (its knobs) and see how the third crossing is lost: the red and the green must overlap in the crystal.', ok: c => Math.abs(c.p('M4', 'fine')) > 3 || Math.abs(c.p('M4', 'tip')) > 3 }],
    see: 'Small seed: the gain is large and the crystal remains full. Large seed: it empties the crystal, and the gain saturates. A real amplifier does the first at the beginning and the second at the end. The pulse is stretched before and compressed after, or it would destroy the crystal: that trick was worth a Nobel prize.', course: 'Semiconductor Photonics, chapter 8' },
  { id: 'opa', g: 'pulses', name: 'Any colour you want', time: '8 min', tag: 'For experts',
    intro: 'Lasers have the colour that nature gave them. This machine takes a red pulse and gives you the colour you ask for. One part becomes white light in a sapphire plate, the other becomes blue in a BBO, and in the last crystal the blue gives its energy to the colour you choose. But only if the two pulses arrive together.',
    els: [P('amp', 'laser', -575, -200, 0, { P: 600, tau: 50 }, 'Amplified fs'), P('bs', 'BS', -375, -200, 135, { R: 5 }, '5%'), P('nd', 'ND', -375, -150, 90, { od: 3 }, 'Grey filter'), P('lens', 'LA', -375, -100, 90, { f: 100 }, 'f = 100'), P('wlg', 'WL', -375, 0, 90, {}, 'Sapphire'), P('lens', 'LB', -375, 100, 90, { f: 100 }, 'f = 100 '), P('piezo', 'MW', -375, 200, -45, { pos: 0 }, 'M stage'),
      P('bbo', 'BBO', -250, -200, 0, {}, 'BBO'), P('dich', 'D1', -125, -200, 135, { cut: 600 }, 'Dichroic 1'), P('block', 'dump', 50, -200, 180, {}, 'Dump'), P('glass', 'G', -125, -50, 90, { g: 'Fused silica', d: 2 }, 'Glass'), P('dich', 'D2', -125, 200, -45, { cut: 425 }, 'Dichroic 2'), P('block', 'dump2', -125, 325, 270, {}, 'Dump'),
      P('opa', 'OPA', 0, 200, 0, { lam: 600 }, 'OPA'), P('edge', 'F1', 100, 200, 0, { m: 'Longer waves', c: 430 }, '> 430'), P('edge', 'F2', 175, 200, 0, { m: 'Shorter waves', c: 765 }, '< 765'), P('bs', 'BS2', 262.5, 200, 45, {}, '50:50'), P('meter', 'meter', 262.5, 25, 90, {}, 'Power'), P('spec', 'spec', 425, 200, 180, {}, 'Spectrum')],
    inst: { open: ['spec', 'scan'], spec: { d: 'spec' }, scan: { el: 'MW', k: 'pos', a: -0.3, b: 0.3, n: 240, src: 'dc', d: 'meter' }, meter: { d: 'meter' } },
    steps: [
      { t: 'Make white light: open the <b>grey filter</b> slowly, until the spectrum lights up. Not too much, or the sapphire burns.', hint: 'Between OD 1.5 and OD 1.', ok: c => c.el('WL').info?.state === 'white' },
      { t: 'The blue is ready. Now find when the two pulses arrive together: scan the <b>M stage</b> from −0.3 to 0.3 mm and record the power.', ok: c => c.scan && c.scan.el === 'MW' && c.scan.done },
      { t: 'Put the stage at the position of the peak. A strong yellow beam appears.', hint: 'Point at the peak in the recorder, read the position, and write it in the panel of M stage.', ok: c => c.el('OPA').info?.out > 5e-3 },
      { t: 'Now play: turn the <b>OPA</b> crystal to 680 nm. The beam becomes red.', ok: c => c.el('OPA').info?.out > 2e-3 && c.p('OPA', 'lam') >= 665 },
      { t: 'Ask for green, <b>520 nm</b>. Almost nothing comes. Move the M stage by one or two hundredths of a millimetre and the green appears.', hint: 'In the glass red runs faster than green, so each colour arrives at its own time. The panel of the OPA tells you who is late.', ok: c => c.el('OPA').info?.out > 4e-3 && c.p('OPA', 'lam') <= 535 }],
    see: 'One photon at 400 nm breaks into two: 600 and 1200 nm, for example. The sum of their energies is always the same. This is an optical parametric amplifier, and every ultrafast lab has one.', course: null },

  // ---------- materials
  { id: 'bottle', g: 'matter', name: 'How much dye is in the bottle?', time: '4 min',
    intro: 'White light goes through a coloured liquid and some colours do not come out. From how much is missing you know how much dye there is, without opening the bottle. This is the most common measurement in all the laboratories of the world.',
    els: [P('white', 'laser', -400, 0, 0, {}, 'White'), P('cuvette', 'bottle', -100, 0, 0, { dye: 'Blue dye', c: 0 }, 'Bottle'), P('spec', 'spec', 175, 0, 180, {}, 'Spectrometer')],
    inst: { open: ['spec'], spec: { d: 'spec', l0: 400, l1: 720 } },
    steps: [
      { t: 'The bottle contains only water (concentration 0). Press <b>Set reference</b>, then <b>Absorbance</b>.', ok: c => c.flag.ref && c.inst.spec.mode === 'abs' },
      { t: 'Put 10 µM of blue dye. Point at the peak: at which wavelength is it?', ask: { unit: 'nm', ok: v => near(v, 664, 6) } },
      { t: 'Now the unknown: choose <b>Mystery bottle</b>. Same dye, unknown concentration. How many µM?', hint: 'The absorbance is proportional to the concentration. At 10 µM the peak was about 0.77.', ask: { unit: 'µM', ok: v => near(v, 6.2, 0.3), no: 'Not yet: peak of the mystery ÷ peak at 10 µM × 10.' } },
      { t: 'Try the <b>gold nanoparticles</b>: red, although gold is yellow. Then <b>Fluorescein</b> with the spectrometer on one side: the light that comes out there is new light.', hint: 'Turn the spectrometer and put it above or below the bottle. Press Absorbance again to go back to the plain spectrum.', ok: c => c.p('bottle', 'dye') === 'Fluorescein' && c.hits('spec').some(h => h.r.lam === 520) && !c.hits('spec').some(h => h.r.lam === 415) }],
    see: 'Absorbance is a logarithm: 1 means that one tenth of the light comes out, 2 one hundredth. With the logarithm, two bottles in a row simply add: this is the law of Beer and Lambert.', course: null },
  { id: 'oxide', g: 'matter', name: 'The thickness of a colour', time: '5 min', tag: 'White-light reflectance, like at RARA',
    intro: 'A silicon chip covered with 300 nm of glass is blue, with 200 nm it is gold. The light reflected on top and the light reflected below interfere, and the colour tells the thickness. No ruler could measure it.',
    els: [P('white', 'laser', -400, -50, 0, { pol: 90 }, 'White'), P('oxide', 'chip', 0, -50, 135, { s: 'Known thickness', d: 0 }, 'Chip'), P('spec', 'spec', 0, 175, 270, {}, 'Spectrometer')],
    inst: { open: ['spec'], spec: { d: 'spec', l0: 405, l1: 705 } },
    steps: [
      { t: 'The chip is bare silicon (0 nm). Press <b>Set reference</b> and then <b>Ratio</b>: a flat line at 1.', ok: c => c.flag.ref && c.inst.spec.mode === 'ratio' },
      { t: 'Put 300 nm of oxide, then go slowly up to 800 nm. The hollow moves to the red, and new ones arrive from the blue.', ok: c => c.p('chip', 'd') >= 780 },
      { t: 'Choose <b>Mystery chip</b> and press <b>Hold curve</b>: the grey line stays on the screen.', ok: c => c.p('chip', 's') === 'Mystery chip' && c.held },
      { t: 'Go back to <b>Known thickness</b> and change it until your curve lies on the grey one. How many nanometres?', hint: 'It is between 350 and 500 nm. Look where the lowest point is.', ask: { unit: 'nm', ok: v => near(v, 412, 12), no: 'Not yet. When the two lines are the same, read the thickness in the panel.' } }],
    see: 'You have just done a fit by hand. The computer of a real instrument does the same: it changes the thickness in the formula until the calculated curve lies on the measured one.', course: 'Photonics and Radiometry, chapter 11' },
  { id: 'powder', g: 'matter', name: 'Name that powder', time: '5 min', tag: 'THz fingerprints',
    intro: 'Two white powders that look the same. In THz light they are very different, because each molecule has its own slow vibrations. The same idea is used to look inside envelopes without opening them.',
    els: THZ({ m: 'Plain plastic', d: 2 }), inst: { open: ['scan'], lock: { a: 'A', b: 'B', ref: 'chop', tau: 0.1 }, scan: { el: 'delay', k: 'pos', a: 50.5, b: 46, n: 500, src: 'lock', d: 'A', ps: 1, flip: 1 } },
    steps: [
      { t: 'In the beam there is a pellet of plain plastic. Scan, then press <b>Keep</b>: it is your reference.', ok: c => c.flag.keep },
      { t: 'Change the material of the <b>Pellet</b> to <b>Mystery powder</b> and scan again. After the wave, the molecules go on ringing.', ok: c => c.p('sample', 'm') === 'Mystery powder' && c.scan && c.scan.done && c.scan.src.m === 'Mystery powder' },
      { t: 'Press <b>Spectrum</b>. The missing frequencies are the fingerprint. Where is the lowest one?', ask: { unit: 'THz', ok: v => near(v, 0.53, 0.05), no: 'Not yet: compare with the grey curve, and look below 1 THz.' } },
      { t: 'On the shelf of materials there are Lactose and Glucose. Which one is it?', hint: 'Measure them and compare, or remember: lactose has a famous line at 0.53 THz.', ask: { opts: ['Glucose', 'Lactose'], ok: v => v === 'Lactose', yes: 'Right: it was milk sugar.', no: 'No. Scan the other one and compare the holes.' } }],
    see: 'The lines come from whole molecules that swing in the crystal, so they also change when the crystal changes. This is why THz is used to check the pills in a pharmacy factory.', course: null }
];
