# Virtual laser lab

An optical table in the browser. You put lasers, mirrors, lenses, crystals and detectors on it, and the light goes where physics says.

**To open it:** double click `index.html`. It works without internet, in Chrome or Safari. Your table is saved by itself in that browser.

## What is in it

- 85 parts, on as many tables as you want (up to 12, each with its size and its place): from the HeNe to the amplified femtosecond laser, fibres, cavities, crystals that make new colours, samples, photomultipliers, and now 6 inch silicon wafers, wafer shelves, a robot arm and a long slide that carries other parts
- An oscilloscope (from 10 ms down to 1 ns per division), a lock-in amplifier, a spectrum analyser, a beam camera that can count single photons, spectrometers with absorbance and ratio, a power meter, and a scan recorder that makes fits
- 36 guided experiments in nine chapters: beams, waves, detectors and noise, short pulses, materials, wafers and robots, motors and computer, fibres with a lamp and a THz laser, and how to prepare a real setup. The steps tick themselves, and some of them ask you for a number that you must measure. Four samples are a mystery
- An empty table

## Prepare a real setup

Open the tab **Room** on the left (on the phone, at the bottom).

- **Tables:** choose how many, their size, their place and their angle. "Put it" places a table next to another with the space you want. You can also move them with the mouse, and what stands on them follows. All the tables have the same height. The light goes from one to the other.
- **Meter** (key M): click two points or two parts. You read the distance, the free space between the parts and the time of the light. A measure between parts follows them when they move.
- **Does it fit?** It looks at the real shapes and tells you which parts touch, which stick out of a table, what hangs from nothing, and where light crosses open air between two tables.
- **Build plan:** a drawing to scale with every part numbered, and the list with hole, distances and angle. You can print it or save it.
- **Bars and objects**, in the parts: bridge, metal bar, steel post, shelf above, beam pipe, and "Any object", a box with the size you want.
- **Upside down:** in the panel of a part, "Held from: above". It hangs from the bridge, bar or shelf that is over it. The optics are drawn like in a mirror, so the light does the same as before.

## Light in space

Every small part has a **height** and a **tilt**, in its panel. "45° up" on a mirror sends the beam up, "45° down" sends it down, "Flat" puts a lens, a filter, a detector in a vertical beam. A post appears by itself from the table, or a rod from the bar above. "Aim at…" works in space too. The polarisation turns with the beam, as it does in a real periscope.

## Lamp, fibre cables, THz laser

- **White lamp:** halogen, halogen with deuterium, xenon or white LED. All colours, no polarisation, a beam that opens fast.
- **Fibre cable:** a cable with two ends. Select it and click the first part, then the second; or choose the two ends in its panel. It goes in the White lamp, LED, Laser diode, White laser, Fibre collimator, Fibre splitter, spectrometers, photodiodes and Power meter. You choose the core (single mode, polarisation keeping, 50, 200, 600 µm), the glass (High-OH or Low-OH) and the length.
- **THz laser:** one frequency, continuous. With it: THz lens, Wire grid, THz camera. The Pyroelectric detector and the Power meter see it too.

## Motors and computer

- **Motors:** the XY stage, the long slide, the delay stage, and the Rotation motor, that you drag onto a polariser, a wave plate or any other part. Each has a speed and a precision. In the panel: write a position and press Go.
- **Tab Program** (key X): one list of steps for the whole lab. Move (to a position, and wait until it arrives), Measure (as many points as you want, with name and error), Scan, Look for (a maximum, a minimum, or the point where the signal goes above or below a value), Wait for a value, Robot, Wait, Turn on or off, Repeat (some times, for many positions, for every wafer of a shelf), Only if.
- **Program graph:** a line, or a map if there are two Repeat, one inside the other. You can save values and picture.
- **Wafer mask:** the wafer lies flat in it and cannot move. Put it on the XY stage. **Wafer shelf:** from 1 to 25 slots.

## Moving around

- The buttons at the top right move the view, the selected part (by steps from 0.1 to 100 mm) or the hand of the robot. Key C shows or hides them.
- Key B closes the left panel. Key V hides all the panels. With nothing selected, the arrows slide the view, and with Shift they turn it. + and − go nearer and further.

## Wafers and robots

- **Wafer shelf:** click it and choose what is in each of the five slots: bare silicon, gold, bismuth, GaAs, other films, or three unknown wafers.
- **Silicon wafer:** 150 mm, with the long flat at the bottom and the short one on the left. Drag it near a shelf or a holder and it goes in. If a shelf or a holder is selected, a click on the wafer in the parts puts it there.
- **Robot arm:** select it, then click a wafer or a part: it offers to take it. Click a shelf, a holder or the table: it offers to put it there. You can also drag the yellow ball of its hand near something: when a green circle appears, let go and it does the rest (hold Alt to only move the hand).
- **Tools of the robot:** a fork (wafers, also in the shelves), a suction cup (wafers that stand free or in the holder, and flat tops), a gripping hand (mirrors, lenses, small boxes). You choose their size, and the robot changes tool by itself.
- **Program of the robot:** press Record, and every order becomes a step. Or build the list by hand, or press "Write it for me".
- **Long slide:** drag any part onto its plate, and it travels with it. In the scan recorder choose the slide, its position, and "Show as time".
- **Wafer results:** one curve for each wafer, and a file with all of them.

**Useful to know:** point at a beam to read it. Hold Alt while you drag to place a part freely. In the panel of a mirror, "Aim at…" turns it for you. In the menu ⋯ you find the lights, vibrations, humid air, and "Bump into the table", which misaligns all the mirrors.

## What is real and what is simplified

Computed from the formulas:

- Gaussian beams through lenses and mirrors, width, curvature, path length to a fraction of a wavelength
- Interference with coherence length, tilt and curvature of the waves; polarisation with Jones vectors
- Pulses: stretching in glass (Sellmeier formulas), autocorrelation from the electric field of the two copies
- Diffraction from slits (far field), and photons that arrive one at a time with the right probability
- Fabry-Perot cavity with the modes of the laser; light that enters a fibre (overlap of the two waves)
- Colour of a thin oxide film on silicon (Fresnel formulas)
- THz through a plate: refraction, absorption, echoes, all in frequency
- The six angles of the robot arm for each point (inverse kinematics), and the delay made by the slide with the parts that stand on it
- Photodiode: thermal noise, shot noise, 1/f noise, speed limited by the resistor, saturation; lock-in with its time constant

Typical values, chosen by hand, good to learn from but not to cite:

- How strongly the crystals work, and the size of the pump-probe, THz and Kerr signals
- How much light each wafer reflects, and the response times of the films, the shape of the THz pulse, the strength of the water lines, the magnets
- The gain of the titanium-sapphire and of the parametric crystal, the white light in the sapphire, the spectra of the dyes and of the powders

Left out: astigmatism, thick lenses, aberrations, reflections from the faces of lenses, and the heating of the parts. The posts and the mounts do not stop the light (but "Does it fit?" tells you if a post stands in the beam). The robot does not feel the other parts: its arm can pass through them. The check "Does it fit?" does not know cables, weight, how much bars bend, or the room your hands need.

## Put it on GitHub Pages

Upload `index.html`, `lab.js`, `lab.css`, `icon.svg` and `icon.png` to a repository, then Settings > Pages > Deploy from branch. On the iPhone, open the address and use Share > Add to Home Screen.

## Change it

The readable code is in `source`. In that folder: `npm install`, then `node build.mjs`. The new version appears in `source/dist`.

- `src/parts.js`: every part, with its physics. To add one, copy a similar block here and its drawing in `src/models.js`
- `src/trace.js`: follows the beams. `src/detect.js`: detectors and noise. `src/thz.js`: THz
- `src/robot.js`: joints, movements and program of the arm. `src/attach.js`: which part stands on which. `src/robotui.js`: its panel
- `src/fibre.js`: fibre cables and lamps, `src/drape.js`: how a cable hangs, `src/experiments4.js`: their guided experiments
- `src/frames.js`: height and tilt, light in space. `src/auto.js`: the program of the computer, `src/autoui.js`: its tab. `src/drive.js`: the motors
- `src/room.js`: tables, meter, what holds what. `src/roomui.js`: the tab Room and the build plan. `src/size.js`: size of every part
- `src/experiments.js`, `src/experiments2.js`, `src/experiments3.js`: the guided experiments
- `test.mjs`: compares the physics with known formulas (`node test.mjs`). `testr.mjs` does the same for the robot and the slide, `testm.mjs` for the tables and the meter, `test3.mjs` for the light in space, `testa.mjs` for the program and the motors, `testf.mjs` for lamp, fibres and THz laser
