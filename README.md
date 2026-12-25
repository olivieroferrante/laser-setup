# Virtual laser lab

An optical table in the browser. You put lasers, mirrors, lenses, crystals and detectors on it, and the light goes where physics says.

**To open it:** double click `index.html`. It works without internet, in Chrome or Safari. Your table is saved by itself in that browser.

## What is in it

- 63 parts, on a 1.5 × 0.9 m table: from the HeNe to the amplified femtosecond laser, fibres, cavities, crystals that make new colours, samples, photomultipliers
- An oscilloscope (from 10 ms down to 1 ns per division), a lock-in amplifier, a spectrum analyser, a beam camera that can count single photons, spectrometers with absorbance and ratio, a power meter, and a scan recorder that makes fits
- 26 guided experiments in five chapters: beams, waves, detectors and noise, short pulses, materials. The steps tick themselves, and some of them ask you for a number that you must measure. Four samples are a mystery
- An empty table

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
- Photodiode: thermal noise, shot noise, 1/f noise, speed limited by the resistor, saturation; lock-in with its time constant

Typical values, chosen by hand, good to learn from but not to cite:

- How strongly the crystals work, and the size of the pump-probe, THz and Kerr signals
- The response times of the films, the shape of the THz pulse, the strength of the water lines, the magnets
- The gain of the titanium-sapphire and of the parametric crystal, the white light in the sapphire, the spectra of the dyes and of the powders

Left out: astigmatism, thick lenses, aberrations, reflections from the faces of lenses, and the heating of the parts.

## Put it on GitHub Pages

Upload `index.html`, `lab.js`, `lab.css`, `icon.svg` and `icon.png` to a repository, then Settings > Pages > Deploy from branch. On the iPhone, open the address and use Share > Add to Home Screen.

## Change it

The readable code is in `source`. In that folder: `npm install`, then `node build.mjs`. The new version appears in `source/dist`.

- `src/parts.js`: every part, with its physics. To add one, copy a similar block here and its drawing in `src/models.js`
- `src/trace.js`: follows the beams. `src/detect.js`: detectors and noise. `src/thz.js`: THz
- `src/experiments.js` and `src/experiments2.js`: the guided experiments
- `test.mjs`: compares the physics with known formulas (`node test.mjs`)
