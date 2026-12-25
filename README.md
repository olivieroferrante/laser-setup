# Virtual laser lab

An optical table in the browser. You put lasers, mirrors, lenses, crystals and detectors on it, and the light goes where physics says.

**To open it:** double click `index.html`. It works without internet, in Chrome or Safari. Your table is saved by itself in that browser.

## What is in it

- 68 parts, on a 1.5 × 0.9 m table: from the HeNe to the amplified femtosecond laser, fibres, cavities, crystals that make new colours, samples, photomultipliers, and now 6 inch silicon wafers, wafer shelves, a robot arm and a long slide that carries other parts
- An oscilloscope (from 10 ms down to 1 ns per division), a lock-in amplifier, a spectrum analyser, a beam camera that can count single photons, spectrometers with absorbance and ratio, a power meter, and a scan recorder that makes fits
- 29 guided experiments in six chapters: beams, waves, detectors and noise, short pulses, materials, wafers and robots. The steps tick themselves, and some of them ask you for a number that you must measure. Four samples are a mystery
- An empty table

## Wafers and robots

- **Wafer shelf:** click it and choose what is in each of the five slots: bare silicon, gold, bismuth, GaAs, other films, or three unknown wafers.
- **Silicon wafer:** 150 mm, with the long flat at the bottom and the short one on the left. Drag it near a shelf or a holder and it goes in. If a shelf or a holder is selected, a click on the wafer in the parts puts it there.
- **Robot arm:** drag the yellow ball on its hand (flat) and the cone (up and down), or use the sliders. Save positions and go back to them. The program is a list of steps: take, put, start the scan, move a slide, go to a position, vacuum, wait. "Write it for me" makes the usual one.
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

Left out: astigmatism, thick lenses, aberrations, reflections from the faces of lenses, and the heating of the parts. The robot does not feel the other parts: its arm can pass through them.

## Put it on GitHub Pages

Upload `index.html`, `lab.js`, `lab.css`, `icon.svg` and `icon.png` to a repository, then Settings > Pages > Deploy from branch. On the iPhone, open the address and use Share > Add to Home Screen.

## Change it

The readable code is in `source`. In that folder: `npm install`, then `node build.mjs`. The new version appears in `source/dist`.

- `src/parts.js`: every part, with its physics. To add one, copy a similar block here and its drawing in `src/models.js`
- `src/trace.js`: follows the beams. `src/detect.js`: detectors and noise. `src/thz.js`: THz
- `src/robot.js`: joints, movements and program of the arm. `src/attach.js`: which part stands on which. `src/robotui.js`: its panel
- `src/experiments.js`, `src/experiments2.js`, `src/experiments3.js`: the guided experiments
- `test.mjs`: compares the physics with known formulas (`node test.mjs`). `testr.mjs` does the same for the robot and the slide
