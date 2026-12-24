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
o2a: The maximum energy of the electrons rises
o3: Light below the threshold
o3a: No electrons, however bright the light
o4: A different metal
o4a: A different threshold; the maximum energy still rises with frequency at the same rate, h
o5: Switching the light on
o5a: Electrons appear at once, even in dim light
:::

If light were only a continuous wave, brighter light should give faster electrons, any colour should work if bright enough, and dim light should need time to build up. None of that is seen. Light that arrives in packets explains every row. Heinrich Hertz noticed the effect in 1887, Philipp Lenard measured it in 1902, and Albert Einstein explained it in 1905 using packets of energy, an idea Max Planck had introduced for [[blackbody-radiation#step5|the glow of hot objects]]. {#s0b .explain}

See it happen: photons in, electrons out {#s0h .sub tag=h3 i18n=text}

Press play: the dots arriving from the left are **photons** (light in packets, with energy E = hf, where h is Planck's constant and f the light frequency), and the metal plate is on the right. When a photon is absorbed and E exceeds the metal's work function φ, one electron is ejected (idealised here as one electron per photon; real yields are far lower). Colour shows frequency, with dim violet/red for beyond the visible range. The metal here is sodium (φ ≈ 2.36 eV). One eV (electronvolt) is the energy an electron gains in crossing 1 V, about 1.6 × 10⁻¹⁹ J. {#s0e .explain}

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
barWave: Wave model: one atom collects φ
barPhoton: Photon model: first electron, on average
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
r1: {metal}: hf = {e} eV, φ = {phi} eV, threshold f₀ = {f0}×10¹⁴ Hz; Eₖ,max = {ke} eV; photocurrent (relative) = {cur}.
nameCs: Cesium
nameNa: Sodium
nameZn: Zinc
:::

Same power, another wavelength {#s1ph .sub tag=h3 i18n=text}

So far the intensity slider has set how many photons arrive. Lamps and lasers are usually rated by **power**, the energy they give each second. At a fixed power, light of a longer wavelength λ comes in smaller packets (hf = hc/λ, where c is the speed of light), so there are more of them. The longest wavelength that still frees electrons is the **threshold wavelength** λ₀ = hc/φ. The curve shows the current from sodium, with one electron for every photon as before. {#s1pe .explain}

::: html step1-3
s1po: Keep the power at 1 mW and go from 200 nm to 520 nm. The current climbs from 161 to 419 µA. Move on to 530 nm and it drops to zero, although even more photons arrive. Now raise or lower the power there. Does anything change?
lLam: Wavelength λ
lP: Light power
:::

::: strings
axI: Current (µA)
axL: Wavelength (nm)
l0: λ₀ = 525 nm
r1pYes: "{p} mW of {lam} nm light: {n} photons per second, each carrying {e} eV, more than sodium's 2.36 eV. Each frees one electron: current {i} µA."
r1pNo: "{p} mW of {lam} nm light: {n} photons per second, but each carries only {e} eV, {gap} eV short of sodium's 2.36 eV: no electrons, current 0."
:::

## Measure Planck's constant from experimental points {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Measure h
:::

::: html step2-1
:::

This step answers: can the photoelectric effect measure h? E<sub>k,max</sub> = hf − φ is a straight line in f: the slope is h and the intercept is −φ. Drag f and press Record to add a "measured" point to the plot (with a fixed small simulated measurement error of ±0.04 eV — this is a simulation, not a real measurement). With enough points, a least-squares line fit gives h from the slope (true value 4.136×10⁻¹⁵ eV·s) and φ from the intercept. The second plot shows current against intensity: above threshold, current is proportional to intensity. {#s2e .explain}

::: html step2-2
s2o: Choose a metal, record at least 4 points at different f above threshold (the more spread out the better), and see whether the fitted h is close to 4.14. Then switch metal and do the same, or let the button measure all three. The lines are shifted but parallel: h does not depend on the metal. Last, clear the data and record just two points close together: the same reading error now throws h much further off.
bAdd: Record a data point (f, max kinetic energy)
bAll: Measure all three metals
bClear: Clear all data points
:::

::: strings
r2: {metal}: points recorded: {n}, of which above threshold: {na}; fit: h ≈ {h}×10⁻¹⁵ eV·s, φ ≈ {phif} eV (true φ = {phi} eV).
r2all: "Slope h for the other metals: "
r2o: "{metal} {h}"
sep: ", "
stop: " (×10⁻¹⁵ eV·s)."
needMore: "{metal}: points recorded: {n}, of which above threshold: {na}. A fit needs at least 2 points above threshold, at different f."
:::

## Stopping voltage: push the electrons back with a retarding voltage {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Stopping voltage
:::

::: html step3-1
:::

This step answers: how can you measure the maximum kinetic energy of the electrons directly? Put a retarding voltage V on the collector: electrons must climb an eV barrier to reach it. When eV just equals E<sub>k,max</sub>, even the fastest electrons fail, the photocurrent drops to zero, and that V is the **stopping voltage** V<sub>s</sub> = E<sub>k,max</sub>/e. With no retarding voltage every electron is collected, and the current stays at its **saturation** value however far V is pushed the other way. This page assumes the electron energies are uniformly distributed from 0 to E<sub>k,max</sub>, so I = I₀(1 − V/V<sub>s</sub>); that is a simplification and real curves are rounder. The upper picture shows ten electrons with energies spread evenly up to E<sub>k,max</sub>. Each climbs the hill set by V as far as its energy allows. The lower picture is the current. After you answer the question below, a grey dashed curve shows the same light at half the intensity. {#s3e .explain}

::: html step3-2
s3o: Set f above threshold and sweep V from negative to positive. The slowest electrons turn back first (pink), so the current falls bit by bit. When the fastest one turns back, the current is zero: V = Vₛ. Raise f and Vₛ moves right. Compare Vₛ with Eₖ,max (the same number when Eₖ,max is in eV).
lV: Retarding voltage V (V)
:::

::: strings
r3: "{metal}: hf = {e} eV, Eₖ,max = {ke} eV, Vₛ = {vs} V. At V = {v} V, {n} of the 10 electrons drawn arrive; photocurrent (relative) = {cur}."
r3none: "{metal}: hf = {e} eV is below φ = {phi} eV. No electrons come out, so the current is zero at every V and there is no stopping voltage to measure."
rowsAria: Ten electrons climbing against the retarding voltage
rowFast: fastest electrons on top
rowMetal: metal
rowColl: collector
rowNone: no electrons
axV: retarding voltage V (V)
:::

::: html step3-3
q3t: Check yourself
q3q: The light on the metal is above the threshold. You halve its brightness. What happens to the stopping voltage Vₛ?
q3o0: It halves too
q3o1: It stays the same
q3o2: It doubles
:::

::: strings
q3no: "Not quite. Look at the two curves above: do they reach zero at different voltages?"
q3why: "Half as many electrons come out each second, so the current halves. The fastest ones still have the energy hf − φ, so the same voltage stops them."
q3curve: " The dashed curve that has now appeared above reaches zero at the same Vₛ."
q3raise: " Raise f above the threshold in the figure and a dashed curve shows it: it reaches zero at the same Vₛ."
q3none: "Not quite. With this metal and frequency no electrons come out. Raise f above the threshold in the figure, then compare the two curves."
:::

How is h really measured? {#s3hh .sub tag=h3 i18n=text}

Step 2 plotted E<sub>k,max</sub> as if it could be read off directly. In the laboratory it comes from the stopping voltage. Filters let through one colour of a mercury lamp at a time, and V<sub>s</sub> is found for each. Dividing E<sub>k,max</sub> = hf − φ by the charge e of an electron gives **V<sub>s</sub> = (h/e)·f − φ/e**. So the plot of V<sub>s</sub> against f is a straight line of slope h/e. Try it above: with sodium, V<sub>s</sub> is 0.95 V at f = 8 and 1.78 V at f = 10. The slope is 0.83 V ÷ (2 × 10¹⁴ Hz) = 4.15 × 10⁻¹⁵ V·s, close to the exact 4.136 × 10⁻¹⁵; the difference comes from rounding. {#s3h .explain}

## Why can't the classical wave model explain it? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Where waves fail
:::

::: html step4-1
:::

This step answers: what would happen if light were a continuous wave? The wave model predicts that brighter light gives faster electrons (not seen in experiment), and that with dim light an atom must **accumulate** enough energy from the wave before releasing an electron. Estimate: an atom has a cross-section of about A = 10⁻¹⁹ m² and receives power P = I·A, so accumulating φ takes t = φ/(I·A). Photon model: the whole piece of metal (take 10⁻⁴ m²) receives I·A<sub>plate</sub>/(hf) photons per second, so the first photon arrives after about hf/(I·A<sub>plate</sub>). The bars below use a logarithmic time axis: each division is a factor of a million. Photons arrive at random, so the blue bar is only the average wait; the white dots are the moments of the first 12 electrons in one random draw. In experiments electrons appear almost immediately: in 1928 Lawrence and Beams found that emission begins less than 3 × 10⁻⁹ s after the light arrives (an upper limit), consistent with the photon model. Sodium at f = 7×10¹⁴ Hz here. {#s4e .explain}

::: html step4-2
s4o: Raise the intensity from 10⁻⁴ to 1 W/m²: watch the orange bar (wave accumulation time) shrink from about 10 hours to about 4 seconds, yet it stays far longer than the blue bar (photon model, at most about 5 × 10⁻¹¹ s). Then draw new random times: the first dot moves about, often well before the average, but never comes near the orange bar's end.
bNew: Draw new random times
lIlog: Intensity I (W/m²)
:::

::: strings
r4: I = {i} W/m²: the wave model needs {tc} s of accumulation per atom; the photon model gives the first electron from the whole plate after {tp} s on average. In this random draw it comes after {t1} s.
dotsPhoton: Photon model: 12 electrons at random
axT: time (s)
:::

## How do you solve a photoelectric effect problem? {#step6 h2=s6t pre=1}

::: strings
nav6: 5 Worked examples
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

E = 1240/700 ≈ 1.77 eV, less than 2.36 eV, so no electrons come out. Zinc (φ ≈ 4.3 eV) needs wavelengths below about 288 nm, so visible light cannot do it and ultraviolet can. Copper (about 4.65 eV, 267 nm) and platinum (about 5.65 eV, 219 nm) need still shorter ultraviolet, which is why ordinary lamps do not knock electrons out of everyday metals. {#s6c .explain}

## Recap and self-check {#step5 h2=s5t pre=1}

::: strings
nav5: 6 Recap & check
:::

::: html step5-1
:::

::: html step5-2
qq: Light below the threshold frequency shines on a metal and you raise its intensity to 10 times. What happens?
qo0: Electrons come out, 10 times as many as before
qo1: Still no electrons
qo2: The electron count stays the same but the energy rises
:::

::: strings
qwhy: One photon has hf < φ, which is not enough to free an electron; more intensity just means more photons that each still fall short (check in step 1).
:::

**Recap**: (1) light comes in photons, E = hf; (2) one photon gives its energy to one electron, E<sub>k,max</sub> = hf − φ, with φ the work function; (3) below the threshold f₀ = φ/h there are no electrons however bright the light; (4) intensity sets only how many electrons (the current), not their maximum energy; (5) V<sub>s</sub> = E<sub>k,max</sub>/e; (6) the slope of the E<sub>k,max</sub>–f line measures h. {#s5e .explain}

::: html step5-3
s5m: "This is an idealised model: one photon frees at most one electron (real quantum efficiency is about 0.1%–10%), electron energies are uniformly distributed (reality is more complex), and temperature, surface condition and the push from electrons already in the gap are ignored. So is the contact potential: a real metal plate and collector have different work functions, and this adds the same voltage to every measured Vₛ. It shifts the line of Vₛ against f but leaves its slope h/e alone. Work functions are common textbook approximations, and tables differ by a few tenths of an eV with the surface and the method (sodium is often given as 2.28 or 2.36, zinc as 4.3); the measurement error in step 2 is added artificially; step 4 is an order-of-magnitude estimate; the animation is a teaching slow-motion and photon or electron speeds are not real."
lk0: Atomic structure: why electrons are bound to atoms and need energy to break free
lk1: Lens: geometric optics, to contrast with light behaving as particles here
lk2: Interference: evidence for the wave nature of light, complementary to the photoelectric effect
:::

## Questions people ask about the photoelectric effect {#step7 h2=s7t pre=1}

::: strings
nav7: 7 Q&A
:::

Questions and common mistakes {#s7k .step-kicker i18n=text}

Does brighter light give faster electrons? {#q1 .sub tag=h3 i18n=text}

No. At a fixed frequency, brighter light means more photons, so more electrons come out each second, but the energy each photon carries is unchanged. Only a higher frequency (a shorter wavelength) raises the maximum energy. One catch when comparing colours: at the same light power, a shorter wavelength means fewer photons per second, so the electrons come out faster but fewer (the second figure of step 1). In a real metal the chance that a photon frees an electron also changes with frequency. {#a1 .explain}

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
