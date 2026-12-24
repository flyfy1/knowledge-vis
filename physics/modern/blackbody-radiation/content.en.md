---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Blackbody radiation steps"
pageTitle: "Blackbody Radiation"
tagline: "A blacksmith judges the forge by its colour, and an astronomer reads a star’s surface temperature from its light. Both use one curve: how much energy a hot object radiates at each wavelength. Its peak, its area and its tail give the laws of Wien, Stefan and Planck."
foot: "Blackbody Radiation · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Blackbody Radiation: Planck’s Law, Wien’s Law and the Curve"
category: "Physics & Circuits"
stage: "Senior High"
langLabel: "Language"
pre_ember: "Embers {T} K"
pre_bulb: "Bulb filament {T} K"
pre_sun: "Sun’s surface {T} K"
pre_sirius: "Sirius {T} K"
pre_body: "Human body {T} K"
c0a: "Colour you would see (brightness equalised)"
c0b: "Spectrum ÷ its peak · log wavelength axis"
whereVis: "inside the visible band"
whereIr: "in the infrared, invisible to us"
whereUv: "in the ultraviolet, invisible to us"
heatProgress: "Heating… {T} K"
c1title: "Spectral exitance M, kW/(m²·nm) · wavelength, nm"
c2a: "Spectrum ÷ its own peak · log wavelength axis"
c2b: "Peak wavelength λpeak against temperature T (log–log)"
c3a: "Total power M_tot (W/m²) vs T (K), log–log"
c3b: "Spectra at T and 2T · λ in μm · 2T peak = 1"
c4title: "Exitance, kW/(m²·nm) · wavelength, μm · log–log"
c5a: "Energy ladder (up: energy/kT, across: chance)"
c5b: "Average energy ÷ kT vs x = hν/kT (log x)"
:::

## What is blackbody radiation, and why does hot iron go from red to white? {#step0 h2=h0t pre=1}

::: strings
nav0: "Colour"
:::

::: html step0-1
k0: "Colour"
:::

A **blackbody** is an ideal object that absorbs all the electromagnetic radiation falling on it (<a class="xlink" href="https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation" rel="noopener">OpenStax</a>). **Blackbody radiation** is what it gives off because it is warm: the spectrum depends only on temperature, not on material or shape. A hotter body is brighter at every wavelength, and its strongest part moves to shorter waves, so the colour goes from dull red through orange and white to bluish white. {#x0p1 .explain}

**Worked example:** the Sun’s surface is at about 5772 K. The wavelength it emits most strongly (the peak wavelength) is Wien’s constant ÷ temperature: 2.898 × 10⁻³ ÷ 5772 ≈ 5.02 × 10⁻⁷ m = **502 nm**, in the visible range. The power from each square metre is Stefan’s constant × temperature to the fourth: 5.67 × 10⁻⁸ × 5772⁴ ≈ **6.3 × 10⁷ W**, about 63 MW. The two formulas are explained under <a href="#step2">the peak</a> and <a href="#step3">total power</a>. {#x0p2 .explain}

Drag the temperature and watch colour and spectrum {#x0h3 .sub tag=h3 i18n=text}

Every object constantly radiates electromagnetic waves. **Visible light** is just the band our eyes detect, wavelengths of about 380–750 nm (1 nm is a billionth of a metre); longer waves are **infrared**, shorter ones **ultraviolet**. The surface of a star and hot iron come fairly close to a blackbody; a tungsten filament less so. Temperature is in kelvin (K = °C + 273.15). Iron melts at about 1811 K (1538 °C), so higher temperatures belong to filaments and stars. The top row shows the colour your eye would see (brightness equalised, so only colour is compared), with a strip lining up the colours from 500 to 10,000 K. The bottom row is the **spectrum**: wavelength across (log scale, each major division is ×10), and up the side the strength at that wavelength as a fraction of the highest point. The white dashed line marks the wavelength of strongest emission, the **peak wavelength** λpeak. {#s0e .explain}

::: html step0-2
s0t: "Why does iron go from dull red to white as it heats up?"
s0lgVis: "Visible part (coloured by wavelength)"
s0lgUv: "Ultraviolet part (invisible)"
s0lgIr: "Infrared part (invisible)"
s0lgPeak: "Peak wavelength λpeak"
tempLabel: "Temperature T"
heat: "Heat it: 500 K → 10,000 K"
:::

What to watch: press “Heat it” or drag the temperature slowly to the right, and keep an eye on the white dashed line in the bottom row as it marches left, towards short waves. Now watch the coloured visible band. When it is cold, the band is a thin tail on the left of the curve and the eye only gets the red end, so the iron looks dull red. As it heats, the peak moves into the visible band, every colour is present and the glow looks white; hotter still, the blue-violet side wins and it turns bluish white. Finally compare the visible share in the readout at 1000 K and at 5772 K. The visible power differs far more: it grows tens of millions of times. The figure equalises brightness; real iron is much dimmer when it is cooler. {#s0hint .hint i18n=text}

::: strings
s0readout: "T = {T} K ({C} °C): the strongest emission is at λpeak = {peak}, {where}. Visible light (380–750 nm) carries only {share} of all the radiation, or {vis}."
:::

## Planck’s law: what does the blackbody radiation curve look like? {#step1 h2=h1t pre=1}

::: strings
nav1: "The curve"
:::

::: html step1-1
k1: "The curve"
:::

The figure above showed only the shape. To see actual amounts, the vertical axis is now **spectral exitance** M(λ, T): the energy leaving one square metre of surface each second within a 1 nm slice of wavelength, in kW/(m²·nm). Wavelength λ runs across in nm, on an ordinary linear scale that stops at 3000 nm. The curve is **Planck’s law**: M = 2πhc²/λ⁵ · 1/(e^(hc/λkT) − 1), where h is Planck’s constant, c the speed of light and k Boltzmann’s constant; where it comes from is shown under <a href="#step5">energy in lumps</a>. The area under the curve adds up all wavelengths, so it is the total energy radiated per square metre per second. The curve is continuous: it has no gaps and no sudden cut-off at the red or the violet end. {#s1e .explain}

::: html step1-2
s1t: "How much energy does a blackbody radiate at each wavelength?"
s1lgNow: "Spectrum at this temperature"
s1lgVis: "Its visible part"
s1lgRef: "Reference: 3000 / 4500 / 6000 K"
yFixed: "Fixed axis (compare sizes)"
yAuto: "Axis follows (see the shape)"
:::

What to watch: keep “Fixed axis” and drag the temperature from 1500 K to 6500 K. The curve grows taller and its top slides left. The two multiples in the readout grow at different rates: the peak height goes as T⁵, the total area as T⁴ (the section on <a href="#step3">doubling the temperature</a> explains why). Then switch to “Axis follows” to enlarge the cool curves: at 1500 K the top sits near 2000 nm and the visible band only grazes its left edge. The grey dashed curves are 3000, 4500 and 6000 K for reference. {#s1hint .hint}

::: strings
s1readout: "T = {T} K: the curve peaks at λ = {peak} with height {pv} kW/(m²·nm), {r5} times the 3000 K peak. The total area (including the long-wave part beyond the right edge) is {tot}, {r4} times the 3000 K value; visible light is {share} of it."
:::

## Wien’s law: how do you find the peak wavelength from the temperature? {#step2 h2=h2t pre=1}

::: strings
nav2: "The peak"
:::

::: html step2-1
k2: "The peak"
:::

Divide the constant b ≈ 2.898 × 10⁻³ m·K by the temperature in kelvin. It works backwards too: a star whose spectrum peaks at 400 nm has a surface at about 2.898 × 10⁻³ ÷ 4.00 × 10⁻⁷ ≈ **7,200 K**. For how astronomers sort stars by colour and brightness, see [[how-stars-live-and-die#ch4|how stars live and die]]. {#x2p1 .explain}

**Wien’s displacement law**: λpeak = b / T, where b ≈ 2.898 mm·K is a constant. λpeak is **inversely proportional** to T: their product is fixed, so doubling the temperature halves the peak wavelength ([[inverse-proportion#step2|Inverse proportion: what the graph of two quantities with a fixed product looks like]]). The top panel divides every spectrum by its own highest point and plots it against a log wavelength axis: curves for different temperatures have exactly the same shape and are just shifted sideways. The bottom panel puts temperature T (K) across and the peak wavelength (μm; 1 μm = 1000 nm) up the side, both on log scales, so the inverse proportion shows up as a straight line sloping down; the faint coloured stripe marks the visible band. The orange line is the formula b/T, and the white dots come from searching each spectrum numerically for its highest point. The two are computed independently. {#s2e .explain}

::: html step2-2
s2t: "Where do a person, a filament, the Sun and Sirius each shine brightest?"
s2lgNow: "Current temperature"
s2lgHist: "Temperatures you tried"
s2lgCurve: "Wien’s formula b/T"
s2lgDot: "Peak found numerically"
clearTrail: "Clear record"
check: "Check"
:::

What to watch: click the five presets in turn. Each click adds a grey curve on top and a white dot below. Top: the five curves are identical, only shifted. Bottom: every dot lands on the orange line, and of the five presets only the Sun’s dot falls inside the coloured stripe. {#s2hint .hint i18n=text}

::: html step2-3
quizPrompt: "Quick check: human skin is about 310 K (37 °C). Roughly where is its strongest emission?"
quizA: "About 0.5 μm — visible, just too dim to notice"
quizB: "About 9 μm — mid-infrared, exactly what thermal cameras see"
quizC: "About 0.3 mm — already microwaves"
:::

::: strings
correct: "Right. b/T = 2.898 mm·K ÷ 310 K ≈ 9.3 μm, more than 12 times the longest visible wavelength."
wrong: "Try the sum again: λpeak = b/T = 2.898 mm·K ÷ 310 K — or drag the slider to about 310 K and read it off."
s2readout: "T = {T} K: the numerically located peak is at λ = {num}; Wien’s formula b/T gives {wien}, a relative difference of {err}. λpeak × T = {prod} mm·K, the same at every temperature. Temperatures recorded: {n}."
:::

## Peak wavelength and power at different temperatures: a table {#step7 h2=h7t pre=1}

::: strings
nav7: "Table"
:::

::: html step7-1
k7: "Table"
:::

::: html step7-2
x7t1r0a: "Object"
x7t1r0b: "Temperature"
x7t1r0c: "Peak wavelength"
x7t1r0d: "Band"
x7t1r0e: "Radiated per m²"
x7t1r0f: "Visible share"
x7t1r1a: "Cosmic microwave background"
x7t1r1d: "microwave"
x7t1r1f: "practically 0"
x7t1r2a: "Human body"
x7t1r2d: "infrared"
x7t1r2f: "practically 0"
x7t1r3a: "Embers"
x7t1r3d: "infrared"
x7t1r4a: "Bulb filament"
x7t1r4d: "infrared"
x7t1r5a: "Sun’s surface"
x7t1r5d: "visible"
x7t1r6a: "Sirius"
x7t1r6d: "ultraviolet"
:::

Every row treats the object as an ideal blackbody (emissivity 1), with 380–750 nm as visible. The last column shows why filament bulbs waste power: nearly all their radiation is infrared; see [[what-colour-is#ch6|the colour of light sources and colour temperature]]. The temperature of the cosmic microwave background is from <a class="xlink" href="https://en.wikipedia.org/wiki/Cosmic_microwave_background" rel="noopener">Wikipedia</a>; its spectrum fits a blackbody so well that the two cannot be told apart within the error bars. {#x7p2 .explain}

## Stefan–Boltzmann law: double the temperature, how much more power? {#step3 h2=h3t pre=1}

::: strings
nav3: "Total power"
:::

::: html step3-1
k3: "Total power"
:::

It becomes 2⁴ = **16 times** as large. {#x3p1 .explain}

The total radiated per square metre per second, M_tot, is the area under the <a href="#step1">radiation curve</a>. Adding it up over every wavelength gives the **Stefan–Boltzmann law**: M_tot = σT⁴ with σ ≈ 5.67 × 10⁻⁸ W/(m²·K⁴). Why the fourth power? Double the temperature and the peak gets 2⁵ = 32 times taller while the curve becomes half as wide (it bunches up towards short waves); area ≈ height × width grows 32 ÷ 2 = 16 = 2⁴ times. The top panel uses log scales on both axes (neighbouring power lines are ×100 apart), which turns σT⁴ into a straight line: multiply the temperature by 10 and the power goes up by 10⁴. The white dots are areas found by chopping the spectrum into thousands of thin slices and adding them up (**numerical integration**), without using the formula. Below, cyan is the spectrum at T and pink the spectrum at 2T, scaled so the pink peak is 1. {#s3e .explain}

::: html step3-2
s3t: "Double the temperature: how many times more energy goes out each second?"
s3lgLaw: "Formula σT⁴"
s3lgDot: "Area by numerical integration"
s3lgT: "Spectrum at T"
s3lg2T: "Spectrum at 2T"
sweep3: "Sweep 200 K → 5000 K"
:::

What to watch: press “Sweep 200 K → 5000 K” and watch the white dots land one by one on the orange line, with progress in the readout. Then drag the temperature yourself: in the top panel the pink path runs across from T to 2T and then straight up, climbing exactly 16 times. In the bottom panel the cyan curve looks tiny because its area is just 1/16 of the pink one. {#s3hint .hint i18n=text}

A warm object also absorbs radiation from its surroundings, and the net loss is the difference: a surface at 310 K radiates 524 W per square metre and a room at 293 K (20 °C) sends back 418 W, so it loses about **106 W** on balance. {#x3p2 .explain}

::: strings
s3readout: "{prog}T = {T} K: formula σT⁴ = {law}; numerical integration = {num}, relative difference {err}. At {T2} K the total becomes {law2}, {ratio} times as much (= 2⁴)."
s3progress: "{k}/{N} temperatures computed. "
:::

## The ultraviolet catastrophe: why did classical physics fail? {#step4 h2=h4t pre=1}

::: strings
nav4: "UV catastrophe"
:::

::: html step4-1
k4: "UV catastrophe"
:::

The classical **Rayleigh–Jeans law** argues like this. The electromagnetic field inside a hot body can vibrate in many different patterns, each called a **mode**; the shorter the wavelength, the more modes fit into the same space, so the number of modes per unit wavelength goes as 1/λ⁴. Classical statistics hands every mode an average energy kT, the typical thermal energy at temperature T ([[kinetic-theory#step1|Kinetic theory: temperature is a reading of average kinetic energy]]). Multiply the two and M_classical = 2πckT/λ⁴. At long wavelengths this sits right on Planck’s curve, but as λ shrinks it grows without limit; summed over all wavelengths it is infinite, as if every warm object should instantly pour out unlimited ultraviolet. That absurd prediction is the **ultraviolet catastrophe**. Both axes are logarithmic (each major division on the vertical axis is ×100). {#s4e .explain}

::: html step4-2
s4t: "Why couldn’t physics before 1900 produce this curve?"
s4lgP: "Planck (matches experiment)"
s4lgRJ: "Classical: Rayleigh–Jeans"
s4lgGap: "Excess predicted classically"
s4lgVis: "Visible band"
lamLabel: "Wavelength λ"
:::

What to watch: drag the wavelength all the way right (long waves): classical ÷ Planck is close to 1 and the two lines touch. Then drag steadily left: the pink line keeps rising, the cyan curve turns over after its peak and falls, and the ratio climbs into the thousands and beyond. Change the temperature: both lines shift up and down, and the point where they part moves too — the cooler the body, the longer the wavelength at which classical physics breaks. {#s4hint .hint i18n=text}

::: strings
s4small: "T = {T} K, λ = {lam}: classical ÷ Planck = {ratio}. The classical law is within 5% only for λ > {valid}. Adding the classical curve from λ out to infinitely long waves gives only {tail}, {mult} times Planck’s total σT⁴ — and every tenfold cut in λ multiplies that by another 1000."
s4readout: "T = {T} K, λ = {lam}: classical ÷ Planck = {ratio}. The classical law is within 5% only for λ > {valid}. Adding the classical curve from λ out to infinitely long waves already gives {tail}, {mult} times Planck’s total σT⁴ — and every tenfold cut in λ multiplies that by another 1000."
:::

## Planck’s quanta: why does the curve fall at short wavelengths? {#step5 h2=h5t pre=1}

::: strings
nav5: "Quanta"
:::

::: html step5-1
k5: "Quanta"
:::

Planck kept “modes ∝ 1/λ⁴” and changed only how much energy a mode may hold. A vibration of frequency ν can have energy 0, hν, 2hν, 3hν … — whole lumps only, where one lump hν = hc/λ is called a **quantum** of energy (for light it was later named the photon; [[photoelectric-effect#step1|Photoelectric effect: one photon hands its whole hν to one electron]]). Thermal motion shares out energy by the Boltzmann rule: the chance of holding n lumps is proportional to e^(−n·x), where x = hν/kT says how many times the typical thermal energy kT one lump costs. When x is small (long waves) a lump is cheap and the average energy returns to the classical kT. When x is large (short waves) even one lump is hard to come by, the mode is nearly always empty, and the average energy hν/(eˣ − 1) falls to zero exponentially. Multiply this average by the number of modes and you get exactly <a href="#step1">Planck’s law</a>. {#s5e .explain}

::: html step5-2
s5t: "What did Planck change to bring the short-wave end down?"
s5lgBar: "Chance of sitting on level n"
s5lgKT: "Typical thermal energy kT"
s5lgQ: "Quantum: average energy ÷ kT"
s5lgC: "Classical: always 1"
:::

What to watch: hold the temperature and drag the wavelength from right to left. In the top panel the horizontal lines are the energies this mode may have (the spacing is one lump hν), each cyan bar is the chance of sitting on that level, and the orange line is the average energy. At long waves the ladder is dense, the chances spread out and the orange line sits at 1 kT; at short waves the rungs are farther apart than kT, almost all the probability piles onto level 0 and the orange line sinks to the floor. Below, the white dot slides down the orange curve from 1 towards 0 while the classical pink line stays at 1. {#s5hint .hint i18n=text}

::: strings
s5readout: "λ = {lam}, T = {T} K: one lump hν = {hv} eV, typical thermal energy kT = {kT} eV, so x = hν/kT = {x}. The chance this mode holds at least one lump, e⁻ˣ, is {p1}; its average energy is {mean} kT (classical physics says always 1 kT). So the radiation at this wavelength is the classical value × {mean}."
:::

## Common questions about blackbody radiation {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

Does a blackbody look black? {#x8h1 .sub tag=h3 i18n=text}

Not always. “Black” means that it reflects nothing. At room temperature it gives off only infrared and does look black; at a thousand kelvin or more it glows by itself. Even the Sun is roughly a blackbody. {#x8p2 .explain}

The Sun peaks near green, so why does it not look green? {#x8h3 .sub tag=h3 i18n=text}

Because the light on both sides of the peak is strong too. Red, green and blue all arrive, and the eye adds them up to white: seen from space, the Sun is white (<a class="xlink" href="https://en.wikipedia.org/wiki/Sun" rel="noopener">Wikipedia</a>). For how the eye turns a spectrum into a colour, see [[what-colour-is|what colour is]]. {#x8p4 .explain}

Do people glow too? {#x8h5 .sub tag=h3 i18n=text}

Yes, but almost entirely in infrared around 9 μm, which eyes cannot see and thermal cameras can. The Earth also sheds its heat to space as infrared, and greenhouse gases hold back part of it; see [[why-the-planet-warms|why the planet warms]]. {#x8p6 .explain}

How far are real objects from a blackbody? {#x8h7 .sub tag=h3 i18n=text}

The gap is described by the emissivity ε, between 0 and 1, and the total power becomes εσT⁴. At the same temperature, an object with a low emissivity radiates less. Emissivity also changes with wavelength, so a temperature judged by colour alone is somewhat off. {#x8p8 .explain}

Who named the ultraviolet catastrophe? {#x8h9 .sub tag=h3 i18n=text}

Paul Ehrenfest, in 1911 (<a class="xlink" href="https://en.wikipedia.org/wiki/Ultraviolet_catastrophe" rel="noopener">Wikipedia</a>), more than ten years after Planck found the right formula in 1900. {#x8p10 .explain}

## Summary: the three laws as formulas {#step6 h2=h6t pre=1}

::: strings
nav6: "Summary"
:::

::: html step6-1
k6: "Summary"
:::

::: html step6-2
s6fin: "Everything here used one ideal object, the <strong>blackbody</strong>, whose light depends only on its temperature. The curve’s peak tells you the temperature (Wien: λpeak = b/T). The area under it tells you how fast the object sheds energy (Stefan–Boltzmann: M_tot = σT⁴). And explaining why the curve falls at short wavelengths forced physics to accept that energy is exchanged in lumps of hν (Planck)."
formula: "λpeak = b/T, b ≈ 2.898 mm·K\nM_tot = σT⁴, σ ≈ 5.67 × 10⁻⁸ W/(m²·K⁴)\nM(λ, T) = (2πc/λ⁴) · kT · x/(eˣ − 1), x = hc/(λkT)"
boundary: "Where this holds: the page models an ideal blackbody with emissivity 1. Real objects have emissivity below 1 that also changes with wavelength (polished metals and tungsten filaments both do), and stellar spectra carry absorption lines on top. Display colours are computed from a fitted form of the CIE 1931 colour-matching functions with brightness equalised; a screen cannot show the real brightness differences anyway. Exitance is summed over all directions and given per unit wavelength; per unit frequency the peak lands somewhere else."
linksTitle: "Where to go next"
lk5: "→ Quantum basics: probability amplitudes and measurement"
lk1: "→ Photoelectric effect: the energy ledger when one photon gives hν to one electron"
lk2: "→ Kinetic theory: temperature as a reading of average kinetic energy — where kT comes from"
lk3: "→ Climate energy balance: how much heat Earth sheds to space sets its balance temperature"
lk4: "→ Inverse proportion: the graph behind Wien’s λpeak·T = constant"
:::
