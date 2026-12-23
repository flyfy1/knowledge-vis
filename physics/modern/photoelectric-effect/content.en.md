---
lang: en
---

::: strings
docTitle: "Photoelectric Effect: Definition, Equation and Examples"
pageTitle: The Photoelectric Effect · Light Comes in Packets
tagline: Light on a metal: below a threshold frequency no electrons come out however bright it is; above it, the electrons' maximum energy follows only the frequency, and brightness sets only how many.
:::

## What is the photoelectric effect? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 What it is
:::

::: html step0-1
:::

The **photoelectric effect** is the release of electrons from a material, usually a metal, when light shines on it. Electrons come out only if the frequency of the light is above a threshold that depends on the metal. The fastest of them leave with kinetic energy **E<sub>k,max</sub> = hf − φ**, where hf is the energy of one packet of light and φ, the work function, is the least energy needed to pull an electron out. {#s0a .explain}

::: html step0-3
oH1: If you change
oH2: What happens
o1: Brighter light, above the threshold
o1a: More electrons each second; their maximum energy stays the same
o2: Higher frequency
o2a: A higher maximum energy for each electron
o3: Light below the threshold
o3a: No electrons, however bright the light
o4: A different metal
o4a: A different threshold; the maximum energy still rises with frequency at the same rate, h
o5: Switching the light on
o5a: Electrons appear at once, even in dim light
:::

If light were only a continuous wave, brighter light should give faster electrons, any colour should work if bright enough, and dim light should need time to build up. None of that is seen. Light that arrives in packets explains every row. Heinrich Hertz noticed the effect in 1887, Philipp Lenard measured it in 1902, and Albert Einstein explained it in 1905 using packets of energy, an idea Max Planck had introduced for [[blackbody-radiation#step5|the glow of hot objects]]. {#s0b .explain}

See it happen: photons in, electrons out {#s0h .sub tag=h3 i18n=text}

Press play: the dots arriving from the left are **photons** (light in packets, with energy E = hf, where h is Planck's constant and f the light frequency), and the metal plate is on the right. When a photon is absorbed and E exceeds the metal's **work function** φ (the least energy needed to pull an electron out), one electron is ejected (idealised here as one electron per photon; real yields are far lower). Colour shows frequency, with dim violet/red for beyond the visible range. The metal here is sodium (φ ≈ 2.36 eV). {#s0e .explain}

::: html step0-2
s0o: First set f low (about 4) and play: photons keep arriving but no electrons leave; then raise f to 8 and replay: each photon frees one electron; raise the intensity and watch the electron count grow faster.
lF: Light frequency f (×10¹⁴ Hz)
lI: Intensity (photon arrival rate)
bPlay: Play / Pause
bReset: Reset: clear photons, electrons and counts
:::

::: strings
r0: Photon energy hf = {e} eV, work function φ = {phi} eV: {res}; {np} photons arrived, {ne} electrons ejected; maximum electron kinetic energy {ke} eV.
lIshort: intensity
barWave: Wave model: time for one atom to accumulate φ
barPhoton: Photon model: time to the first electron from the whole plate
resYes: hf > φ, electrons can be ejected
resNo: hf < φ, no electrons
:::

## One photon gives its energy to one electron: the energy ledger {#step1 h2=s1t pre=1}

::: strings
nav1: 1 Energy ledger
:::

::: html step1-1
:::

This step answers: where does a photon's energy go? One photon hands all of its energy hf to one electron; φ of it is spent escaping the metal and the rest becomes kinetic energy: **E<sub>k,max</sub> = hf − φ** (the maximum, for electrons leaving from the surface). If hf < φ one photon is not enough and the electron stays; several photons cannot pool their energy. The frequency where hf = φ is the **threshold frequency** f₀ = φ/h. In the figure the cyan bar is hf, the orange line is φ, the green part is the leftover kinetic energy; the meter on the right shows the photocurrent (the number of electrons), proportional to intensity. {#s1e .explain}

::: html step1-2
s1o: Choose sodium and raise f slowly from 3: the moment the bar top passes the orange line, kinetic energy and current appear. Then push the intensity to the maximum while keeping f below threshold: the current stays zero. Switch to zinc: where does the threshold move?
mCs: Cesium Cs (φ≈2.14 eV)
mNa: Sodium Na (φ≈2.36 eV)
mZn: Zinc Zn (φ≈4.3 eV)
:::

::: strings
r1: {metal}: hf = {e} eV, φ = {phi} eV, threshold f₀ = {f0}×10¹⁴ Hz; E_k,max = {ke} eV; photocurrent (relative) = {cur}.
nameCs: Cesium
nameNa: Sodium
nameZn: Zinc
:::

## Measure Planck's constant from experimental points {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Measure h
:::

::: html step2-1
:::

This step answers: can the photoelectric effect measure h? E<sub>k,max</sub> = hf − φ is a straight line in f: the slope is h and the intercept is −φ. Drag f and press Record to add a "measured" point to the plot (with a fixed small simulated measurement error of ±0.04 eV — this is a simulation, not a real measurement). With enough points, a least-squares line fit gives h from the slope (true value 4.136×10⁻¹⁵ eV·s) and φ from the intercept. The right plot shows current against intensity: above threshold, current is proportional to intensity. {#s2e .explain}

::: html step2-2
s2o: Choose a metal and record at least 4 points at different f above threshold (the more spread out the better), and see whether the fitted h is close to 4.14; switch metal: the slope stays the same (h does not depend on the metal) and the intercept changes. Then clear the data and record just two points close together: the same reading error now throws h much further off.
bAdd: Record a data point (f, max kinetic energy)
bClear: Clear all data points
:::

::: strings
r2: {metal}: {n} points recorded ({na} above threshold); fit: h ≈ {h}×10⁻¹⁵ eV·s, φ ≈ {phif} eV (true φ = {phi} eV).
needMore: at least 2 points above threshold are needed for a fit
:::

## Stopping voltage: push the electrons back with a retarding voltage {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Stopping voltage
:::

::: html step3-1
:::

This step answers: how can you measure the maximum kinetic energy of the electrons directly? Put a retarding voltage V on the collector: electrons must climb an eV barrier to reach it. When eV just equals E<sub>k,max</sub>, even the fastest electrons fail, the photocurrent drops to zero, and that V is the **stopping voltage** V<sub>s</sub> = E<sub>k,max</sub>/e. With no retarding voltage every electron is collected, and the current stays at its **saturation** value however far V is pushed the other way. This page assumes the electron energies are uniformly distributed from 0 to E<sub>k,max</sub>, so I = I₀(1 − V/V<sub>s</sub>); that is a simplification and real curves are rounder. The grey dashed curve is half the intensity: intensity changes the current, not V<sub>s</sub>. {#s3e .explain}

::: html step3-2
s3o: Choose a metal, set f above threshold and sweep V from negative to positive: the current reaches zero at V = V_s; raise f and V_s moves right; compare V_s with E_k,max (the same number when E_k,max is in eV).
lV: Retarding voltage V (V)
:::

::: strings
r3: {metal}: hf = {e} eV, E_k,max = {ke} eV, V_s = {vs} V; current V = {v} V, photocurrent (relative) = {cur}.
:::

## Why can't the classical wave model explain it? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Where waves fail
:::

::: html step4-1
:::

This step answers: what would happen if light were a continuous wave? The wave model predicts that brighter light gives faster electrons (not seen in experiment), and that with dim light an atom must **accumulate** enough energy from the wave before releasing an electron. Estimate: an atom has a cross-section of about A = 10⁻¹⁹ m² and receives power P = I·A, so accumulating φ takes t = φ/(I·A). Photon model: the whole piece of metal (take 10⁻⁴ m²) receives I·A<sub>plate</sub>/(hf) photons per second, so the first photon arrives after about hf/(I·A<sub>plate</sub>). The bars below use a logarithmic time axis (seconds). In experiments electrons appear almost immediately: in 1928 Lawrence and Beams found that emission begins less than 3 × 10⁻⁹ s after the light arrives (an upper limit), consistent with the photon model. Sodium at f = 7×10¹⁴ Hz here. {#s4e .explain}

::: html step4-2
s4o: Raise the intensity from 10⁻⁴ to 1 W/m²: watch the orange bar (wave accumulation time) shrink from hours to the order of a second, yet it stays far longer than the blue bar (photon model, at most about 5 × 10⁻¹¹ s).
lIlog: Intensity I (order of magnitude 10^x W/m²)
:::

::: strings
r4: I = {i} W/m²: the wave model needs {tc} s of accumulation per atom; the photon model gives the first electron from the whole plate after about {tp} s.
:::

## How do you solve a photoelectric effect problem? {#step6 h2=s6t pre=1}

::: strings
nav6: Worked example
:::

Worked examples {#s6k .step-kicker i18n=text}

Three facts are enough: a photon’s energy is E = hf = hc/λ; hc ≈ 1240 eV·nm, so E in eV is 1240 divided by the wavelength in nm; and 1 eV = 1.602 × 10⁻¹⁹ J. {#s6a .explain}

Example 1: violet light of 400 nm on sodium (φ = 2.36 eV) {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: "Photon energy: E = 1240/400 = 3.10 eV. This is more than 2.36 eV, so electrons come out."
ex2: "Maximum kinetic energy: E<sub>k,max</sub> = 3.10 − 2.36 = 0.74 eV ≈ 1.19 × 10⁻¹⁹ J."
ex3: "Stopping voltage: V<sub>s</sub> = 0.74 V. An energy of 0.74 eV is what an electron loses in crossing 0.74 V."
ex4: "Fastest electrons: v = √(2E<sub>k,max</sub>/m) ≈ 5.1 × 10⁵ m/s, with m = 9.11 × 10⁻³¹ kg."
ex5: "Threshold: f₀ = φ/h ≈ 5.7 × 10¹⁴ Hz, a wavelength of 1240/2.36 ≈ 525 nm, which is green."
:::

A wavelength of 400 nm is a frequency of about 7.5 × 10¹⁴ Hz. Choose sodium and set f to 7.5 in step 1 or step 3 to see the same numbers. {#s6b .explain}

Example 2: red light of 700 nm on sodium {#s6h2 .sub tag=h3 i18n=text}

E = 1240/700 ≈ 1.77 eV, less than 2.36 eV, so no electrons come out. Making the red light ten times brighter sends ten times as many photons, and each one still falls short. Zinc (φ ≈ 4.3 eV) needs wavelengths below about 288 nm, so visible light cannot do it and ultraviolet can. Copper (about 4.65 eV, 267 nm) and platinum (about 5.65 eV, 219 nm) need still shorter ultraviolet, which is why ordinary lamps do not knock electrons out of everyday metals. {#s6c .explain}

## Recap and self-check {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Recap & check
:::

::: html step5-1
:::

**Recap**: (1) light comes in photons, E = hf; (2) one photon gives its energy to one electron, E<sub>k,max</sub> = hf − φ, with φ the work function; (3) below the threshold f₀ = φ/h there are no electrons however bright the light; (4) intensity sets only how many electrons (the current), not their maximum energy; (5) V<sub>s</sub> = E<sub>k,max</sub>/e; (6) the slope of the E<sub>k,max</sub>–f line measures h. {#s5e .explain}

::: html step5-2
qq: Light below the threshold frequency shines on a metal and you raise its intensity to 10 times. What happens?
qo0: Electrons come out, 10 times as many as before
qo1: Still no electrons
qo2: The electron count stays the same but the energy rises
s5m: This is an idealised model: one photon frees at most one electron (real quantum efficiency is about 0.1%–10%), electron energies are uniformly distributed (reality is more complex), and contact potentials, temperature, surface condition and space charge are ignored. Work functions are common textbook approximations, and tables differ by a few tenths of an eV with the surface and the method (sodium is often given as 2.28 or 2.36, zinc as 4.3); the measurement error in step 2 is added artificially; step 4 is an order-of-magnitude estimate; the animation is a teaching slow-motion and photon or electron speeds are not real.
lk0: Atomic structure: why electrons are bound to atoms and need energy to break free
lk1: Lens: geometric optics, to contrast with light behaving as particles here
lk2: Interference: evidence for the wave nature of light, complementary to the photoelectric effect
:::

::: strings
qwhy: One photon has hf < φ, which is not enough to free an electron; more intensity just means more photons that each still fall short (check in step 1).
:::

## Questions people ask about the photoelectric effect {#step7 h2=s7t pre=1}

::: strings
nav7: Q&A
:::

Questions and common mistakes {#s7k .step-kicker i18n=text}

Does brighter light give faster electrons? {#q1 .sub tag=h3 i18n=text}

No. At a fixed frequency, brighter light means more photons, so more electrons come out each second, but the energy each photon carries is unchanged. Only a higher frequency (a shorter wavelength) raises the maximum energy. One catch when comparing colours: at the same light power, a shorter wavelength means more energy per photon and so fewer photons per second. With one electron per photon, as on this page, the electrons come out faster but fewer. In a real metal the chance that a photon frees an electron also changes with frequency. {#a1 .explain}

Why does the equation give a maximum energy and not one energy? {#q2 .sub tag=h3 i18n=text}

The work function is the least energy needed to escape. Electrons that start deeper in the metal, or collide on the way out, lose more than that and leave with less kinetic energy. {#a2 .explain}

Can two photons team up to free one electron? {#q3 .sub tag=h3 i18n=text}

In ordinary light this is so rare that it can be ignored, which is why the threshold is sharp. In the very intense light of a pulsed laser an electron can absorb two or more photons almost at once, and electrons do then appear below the usual threshold. {#a3 .explain}

Does it prove that light is made of particles? {#q4 .sub tag=h3 i18n=text}

It shows that light gives up its energy in packets of hf. Light still spreads and interferes like a wave, and [[double-slit#step2|the double-slit experiment]] shows both sides at once. Later experiments with single photons made the case for light quanta stronger than this effect does alone. {#a4 .explain}

Is this how solar panels work? {#q5 .sub tag=h3 i18n=text}

It is a close relative. In [[how-a-solar-cell-works#ch1|a solar cell]] a photon also has to exceed an energy threshold, but the electron stays inside the semiconductor and is lifted across the band gap. In the photoelectric effect it leaves the material altogether. {#a5 .explain}

Where is it used? {#q6 .sub tag=h3 i18n=text}

Photomultiplier tubes use it to detect very faint light, down to single photons. Photoelectron spectroscopy measures the energies of the released electrons to find out which elements a surface contains and how they are bonded. {#a6 .explain}

Did Einstein win the Nobel Prize for this? {#q7 .sub tag=h3 i18n=text}

Yes. His 1921 prize was given for his services to theoretical physics and especially for the law of the photoelectric effect, not for relativity. Robert Millikan’s careful measurements, published in 1916, had confirmed the straight line of step 2. {#a7 .explain}
