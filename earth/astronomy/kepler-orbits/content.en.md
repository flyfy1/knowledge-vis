---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Kepler orbits steps"
pageTitle: "Kepler Orbits and Kepler’s Three Laws"
tagline: "A planet circles a star. How close does it get, and how far? When does it move fastest? How long is one lap? And how can we tell it is there from hundreds of light years away?"
foot: "Kepler Orbits · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Kepler Orbits: Kepler’s Three Laws with Worked Examples"
category: "Earth & Space"
stage: "University"
langLabel: "Language"
:::

## What are Kepler’s three laws? {#step7 h2=h7t pre=1}

::: strings
nav7: "Three laws"
:::

::: html step7-1
k7: "Three laws"
:::

Kepler’s three laws describe how planets move round the Sun. The first two were published in 1609 and the third in 1619 (<a class="xlink" href="https://science.nasa.gov/solar-system/orbits-and-keplers-laws/" rel="noopener">NASA</a>). An orbit shaped by the gravity of one central body alone is called a **Kepler orbit**. {#x7p1 .explain}

::: html step7-2
x7l2i0: "<strong>First law (ellipses)</strong>: each planet’s orbit is an ellipse with the Sun at one focus."
x7l2i1: "<strong>Second law (areas)</strong>: the line from the Sun to the planet sweeps out equal areas in equal times, so the planet moves faster when it is closer."
x7l2i2: "<strong>Third law (periods)</strong>: the square of the period is proportional to the cube of the semi-major axis. Round the Sun, with T in years and a in astronomical units (AU), T² = a³."
:::

**Worked example (Mars):** a = 1.524 AU (half the long axis of the ellipse) and e = 0.093 (the eccentricity: how far the ellipse is from a circle). The period is T = √(1.524³) = √3.540 ≈ **1.881 years, about 687 days**. The closest distance is 1.524 × (1 − 0.093) ≈ 1.382 AU and the farthest 1.524 × (1 + 0.093) ≈ 1.666 AU, and speeds at these two points go inversely with distance, so Mars moves 1.093 ÷ 0.907 ≈ 1.21 times as fast at its closest as at its farthest. {#x7p3 .explain}

## First law: the ellipse, perihelion and aphelion {#step0 h2=h0t pre=1}

::: strings
nav0: "Ellipse"
:::

::: html step0-1
k0: "Ellipse"
:::

Kepler’s first law says the orbit is an **ellipse** with the star at one **focus**; the other focus is empty. Two numbers describe the ellipse: the **semi-major axis a** (half the longest diameter, the orbit’s size) and the **eccentricity e** (the distance c from centre to focus divided by a, its flatness; e = 0 is a circle, values near 1 are very elongated). Distances are in **AU** (astronomical units, about 149.6 million km, the mean Earth–Sun distance). The plot fixes a = 1 AU and changes only e. For every point on an ellipse the distances to the two foci add up to 2a ([[conic-sections#step2|Conic sections: drawing an ellipse with string and two pins]]), and that gives the nearest point, **perihelion**, at a(1 − e) and the farthest, **aphelion**, at a(1 + e). {#s0e .explain}

::: html step0-2
c0: "Orbital plane (star at one focus, a = 1 AU)"
s0lgOrbit: "Elliptical orbit"
s0lgR1: "r₁: P to the star"
s0lgR2: "r₂: P to the empty focus"
s0lgC: "Focus to centre c = a·e"
eSlider: "Eccentricity e"
pSlider: "Position of point P on the ellipse (parameter angle, degrees)"
preEarth: "Earth 0.017"
preMars: "Mars 0.093"
preMercury: "Mercury 0.206"
preHalley: "Halley’s comet 0.967"
:::

What to try: first drag only the position of P. The orange r₁ and green r₂ trade length, and their sum in the readout stays at 2.000 AU. Then drag only e (or press the four presets): the star (yellow dot) moves away from the centre and perihelion closes in on it. Earth’s e is only 0.017, so its nearest and farthest distances differ by about 3% and the orbit looks like a circle. Earth passes perihelion in early January, in the northern winter, so the seasons are not caused by distance ([[seasons-orbit#step0|Seasons: is Earth closest to the Sun in the northern summer?]]). {#s0hint .hint}

::: strings
lbStar: "Star"
lbEmpty: "Empty focus"
lbPeri: "Perihelion"
lbApo: "Aphelion"
lbCenter: "Centre"
s0readout: "e = {e}: perihelion a(1 − e) = {rp} AU, aphelion a(1 + e) = {ra} AU, far/near = {ratio}×; semi-minor axis b = a√(1 − e²) = {b} AU. Point P: r₁ = {r1} AU, r₂ = {r2} AU, r₁ + r₂ = {sum} AU = 2a."
:::

## Second law: why equal areas in equal times? {#step1 h2=h1t pre=1}

::: strings
nav1: "Areas"
:::

::: html step1-1
k1: "Areas"
:::

Cut one lap into 12 equal stretches of time, and see how far the planet moves in each and how much area the star–planet line sweeps. Kepler’s second law says the line sweeps **equal areas in equal times**. The reason: gravity always points straight at the star, so it has no sideways pull that could change the planet’s angular momentum (mass × distance × sideways speed). This is called **conservation of angular momentum**: when the distance shrinks, the sideways speed grows to match. The area swept per unit time is exactly half the angular momentum divided by the planet’s mass, so it stays constant. The page finds the position at each time from **Kepler’s equation** M = E − e·sin E (the second law written as a formula): M, the mean anomaly, is 2π × time elapsed ÷ period, and E is the parameter angle of P in the <a href="#step0">ellipse plot</a>. The shaded areas are then measured separately, polygon by polygon. The same conservation of angular momentum made a cloud of gas collapse into a flat disc; see [[how-the-solar-system-formed#ch2|How Did the Solar System Form?, chapter 2]]. For the same rule in spinning tops and skaters, see [[why-things-keep-spinning#ch1|Torque, Moment of Inertia and Angular Momentum, chapter 1]]. {#s1e .explain}

::: html step1-2
c1: "Every slice takes the same time: 1/12 of a period"
s1lgSlice: "Swept sector (alternating colours)"
s1lgDot: "Position every 1/12 period"
s1lgPlanet: "Planet"
playSlices: "Run one lap in equal times"
showSlices: "Show all"
:::

What to try: set e to 0 (a circle) and press “Run one lap in equal times”: the 12 white dots are evenly spaced. Drag e to 0.6 and run it again: the dots spread out near perihelion (fast) and bunch up near aphelion (slow), yet every sector has the same area. Near the star the sectors are short and wide; far away they are long and thin. {#s1hint .hint i18n=text}

::: strings
s1progress: "{c}/12 slices done · "
s1readout: "{prog}e = {e}: every measured sector is {share}% of the ellipse (= 1/12). Longest arc / shortest arc = {arcRatio}×."
:::

## Orbital speed: how much faster at perihelion? {#step2 h2=h2t pre=1}

::: strings
nav2: "Speed"
:::

::: html step2-1
k2: "Speed"
:::

Knowing the orbit and the planet’s present distance r from the star is enough to work out its present speed v. Energy conservation gives the **vis-viva equation**: **v² = GM (2/r − 1/a)**. G is the gravitational constant and M the star’s mass; together GM measures how strong the star’s pull is (the Sun’s value here). The closer in (smaller r), the faster; the speed depends only on r and a, not on which side of the orbit the planet is on. At perihelion and aphelion the velocity is exactly perpendicular to the star–planet line, so <a href="#step1">angular momentum conservation</a> gives a simpler ratio: **v<sub>peri</sub> / v<sub>aph</sub> = r<sub>aph</sub> / r<sub>peri</sub> = (1 + e)/(1 − e)** ([[gravity-orbits#step3|Gravity and orbits: why it moves faster near the centre]]). The example is still a = 1 AU around the Sun. {#s2e .explain}

::: html step2-2
c2a: "Velocity arrow on the orbit (length ∝ speed)"
c2b: "Speed v (km/s) against time t/T"
s2lgPlanet: "Planet and velocity arrow"
s2lgTrace: "v(t) so far"
s2lgFull: "v(t) over the full lap"
qSlider: "Time t / T (fraction of a lap since perihelion)"
playOrbit: "Play one lap"
:::

What to try: keep e = 0.5 and drag time t/T up from 0. In the orbit plot the arrow is longest at perihelion and shortest at aphelion; the speed plot draws the v(t) you have covered as a solid line. Note that the peak and the trough have different shapes: the peak near perihelion is narrow and steep (the fast part is brief) and the trough near aphelion is wide and flat (the slow part lasts). Then change e: at e = 0 the speed stays at 29.78 km/s, Earth’s mean orbital speed. {#s2hint .hint i18n=text}

::: strings
s2readout: "t/T = {q}: r = {r} AU, v = {v} km/s (vis-viva). Perihelion {vp} km/s, aphelion {va} km/s, ratio {vr} = aphelion distance ÷ perihelion distance = {rr}. A circular orbit with the same a moves at {vc} km/s."
:::

## Third law: how does the period depend on the orbit’s size? {#step3 h2=h3t pre=1}

::: strings
nav3: "Period"
:::

::: html step3-1
k3: "Period"
:::

Kepler’s third law says **T² ∝ a³**. Around the Sun, measuring T in years and a in AU, the constant is exactly 1: **T = √(a³) years**. The precise form is T = 2π√(a³/GM): it contains a but not e ([[gravity-orbits#step4|Gravity and orbits: bigger orbits take longer]]). In the orbit plot two planets leave perihelion together: cyan follows a circle of radius a, orange an ellipse with the same a and eccentricity e. The period plot uses **log scales** (equal steps multiply by the same factor: 10 per grid step upwards, about 3 across): a across, T up; the line is T = √(a³) and the dots are the measured periods of the eight planets and Halley’s comet. Stars in the outer parts of galaxies do not follow this rule; see [[what-dark-matter-is#ch2|What Is Dark Matter?, chapter 2]]. For why Kepler’s earlier, beautiful theory was wrong, see [[is-math-invented-or-discovered#ch10|Is Math Invented or Discovered?, chapter 10]]. {#s3e .explain}

::: html step3-2
c3a: "Same a: circle (cyan) and ellipse (orange)"
c3b: "Period T (years) vs semi-major axis a (AU), log scales"
s3lgCirc: "Circular orbit"
s3lgEll: "Ellipse with the same a"
s3lgLaw: "T = √(a³)"
s3lgBody: "Measured periods"
aSlider: "Semi-major axis a (AU, log scale)"
e3Slider: "Eccentricity e of the orange orbit"
playLaps: "Run both for two laps"
:::

What to try: press “Run both for two laps”. Orange pulls ahead near perihelion and cyan catches up near aphelion, and at the end of every lap the two are back at the start together (same count). Drag e to 0.9 and run again: same result. Finally drag a: the white ring in the period plot slides along the line; with a twice as large, T is about 2.83 times longer (√(2³)); 4 times as large, 8 times longer (√(4³) = 8). {#s3hint .hint i18n=text}

::: strings
pause: "Pause"
b_mercury: "Mercury"
b_venus: "Venus"
b_earth: "Earth"
b_mars: "Mars"
b_jupiter: "Jupiter"
b_saturn: "Saturn"
b_uranus: "Uranus"
b_neptune: "Neptune"
b_halley: "Halley"
s3laps: "Laps done: cyan {c} · orange {e}"
s3lapProgress: "{lap} laps run · "
s3readout: "{prog}a = {a} AU: T = √(a³) = {T} years ({d} days), the same for both orbits. The animation squeezes one lap into 6 s. Halley’s comet has e = 0.967 and a = 17.83 AU; the formula gives {th} years, the measured period is about 75.3."
:::

## Orbit data for the eight planets {#step8 h2=h8t pre=1}

::: strings
nav8: "Planet table"
:::

::: html step8-1
k8: "Planet table"
:::

::: html step8-2
x8t1r0a: "Planet"
x8t1r0b: "Semi-major axis a (AU)"
x8t1r0c: "Eccentricity e"
x8t1r0d: "Closest (AU)"
x8t1r0e: "Farthest (AU)"
x8t1r0f: "Period √(a³) (years)"
x8t1r1a: "Mercury"
x8t1r2a: "Venus"
x8t1r3a: "Earth"
x8t1r4a: "Mars"
x8t1r5a: "Jupiter"
x8t1r6a: "Saturn"
x8t1r7a: "Uranus"
x8t1r8a: "Neptune"
:::

a and e are from <a class="xlink" href="https://ssd.jpl.nasa.gov/planets/approx_pos.html" rel="noopener">NASA’s Jet Propulsion Laboratory</a>, rounded; the last three columns are a(1 − e), a(1 + e) and √(a³). The periods agree with the measured ones to within 0.2%. Mercury’s orbit is the most elongated, Venus’s the roundest. {#x8p2 .explain}

## Transits: how much starlight does a planet block? {#step4 h2=h4t pre=1}

::: strings
nav4: "Transit"
:::

::: html step4-1
k4: "Transit"
:::

We cannot see a distant planet itself, but when it passes between its star and us (a **transit**) it hides a small patch of the star’s face. The fraction hidden is the fraction of light lost, called the **transit depth**. Treating the star as a uniformly bright disc (ignoring the darker rim, “limb darkening”), the depth once the planet is fully on the disc is (planet radius Rp ÷ star radius R★)². The duration depends on how fast the planet moves along its orbit: the closer the orbit, the shorter the period (see <a href="#step3">period</a>) and the quicker it crosses. Here the star is the Sun, the orbit is circular and the planet crosses the centre of the disc. Rp is in **Earth radii R⊕** (about 6371 km); Jupiter is about 11.2 R⊕. The lower plot is the **light curve**: hours from mid-transit across, the change in brightness from the unblocked star (0 = nothing blocked, downwards = dimmer). {#s4e .explain}

::: html step4-2
c4b: "Light curve: brightness drop vs time (hours)"
s4lgStar: "Stellar disc"
s4lgPlanet: "Planet"
s4lgCurve: "Light curve so far"
s4lgFull: "Full curve"
rpSlider: "Planet radius Rp (Earth radii R⊕)"
a4Slider: "Orbit radius a (AU, log scale)"
xSlider: "Planet position (in star radii, 0 = centre)"
sweep4: "Send the planet across"
:::

What to try: press “Send the planet across” and watch the light curve: the brightness slopes down as the planet enters the disc, stays flat while it is fully on, and climbs back as it leaves. Then change only Rp: the depth of the flat bottom goes as Rp² (double the radius, four times the depth; the vertical axis rescales, so read the number). Finally change only a: the depth stays put but the duration stretches with a (roughly as √a). An Earth-size planet at 1 AU gives about 84 ppm (parts per million) for about 13 hours; a Jupiter-size one about 1%. {#s4hint .hint i18n=text}

::: strings
c4a: "The star seen from Earth (planet drawn to scale)"
s4readout: "Rp = {rp} R⊕, a = {a} AU: period {P} days; depth (Rp/R★)² = {depth}; total duration {dur} hours. Now {dt} hours from mid-transit, brightness down by {f}."
s4axis: "vertical axis rescales with the depth"
:::

## Why do most planetary systems never show a transit? {#step5 h2=h5t pre=1}

::: strings
nav5: "Alignment"
:::

::: html step5-1
k5: "Alignment"
:::

Seen from afar, the angle between the orbital plane and our line of sight is described by the **inclination i**: at i = 90° we see the orbit exactly edge-on. As the planet passes in front of the star, its closest approach to the centre of the disc on the sky, in star radii, is the **impact parameter b = (a/R★)·cos i**. Whenever b < 1 + Rp/R★ the planet’s disc touches the star and a transit happens. So the further out the orbit, the smaller the tilt away from 90° that makes the planet miss. For orbits facing random directions (cos i spread evenly between 0 and 1), the fraction that transit is about **(R★ + Rp)/a**. The planet here is Jupiter-size (11.2 R⊕), the star is still the Sun, the orbit circular. For whether the planetary systems found in this way look like ours, see [[how-the-solar-system-formed#ch10|How Did the Solar System Form?, chapter 10]]. {#s5e .explain}

::: html step5-2
c5a: "Seen from Earth: the planet’s path"
c5r: "Transits (%) against number of orbits placed"
c5b: "Randomly oriented orbits: cos i (0 to 1)"
s5lgStar: "Stellar disc"
s5lgTrack: "Planet path (closest approach to the centre = b)"
s5lgBand: "Transit range cos i < (R★+Rp)/a"
s5lgHit: "Transits"
s5lgMiss: "Misses"
iSlider: "Inclination i (degrees)"
a5Slider: "Orbit radius a (AU, log scale)"
drawMany: "Place 500 random orbits"
clearMany: "Clear"
:::

What to try: keep a = 0.05 AU and drag i down from 90°. In the sky view the path moves from the middle of the disc to its edge and then off it; below 84.1° there is no transit. Then pull a out to 1 AU: the window shrinks to about 0.29°. Finally press “Place 500 random orbits” a few times: each dot in the cos i strip is one random orientation, those inside the orange band transit, and the running fraction settles towards the formula. Changing a clears the experiment. {#s5hint .hint i18n=text}

::: strings
s5yes: "a transit happens"
s5no: "no transit (it passes beside the disc)"
s5readout: "a = {a} AU, i = {i}°: b = {b}, {verdict}. A transit needs i > {imin}°. With random orientations the fraction that transit is (R★+Rp)/a = {p}%; {sim}"
s5sim: "{n} placed so far, {h} transit ({f}%)."
s5nosim: "press “Place 500 random orbits” to run the experiment."
:::

## Common questions about Kepler orbits {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

Do Kepler’s laws work for moons and satellites? {#x9h1 .sub tag=h3 i18n=text}

Yes. Only the constant in the third law changes to that of the central body: T² = 4π²a³/(GM), with M the mass of Earth or Jupiter. Satellites of the same body can be compared with one another; see [[gravity-orbits|gravity and orbits]]. {#x9p2 .explain}

Why don’t planets fall into the Sun? {#x9h3 .sub tag=h3 i18n=text}

They are falling towards the Sun all the time, but they also move sideways fast enough that the fall keeps bending round into an orbit. With nothing to slow them down, that sideways motion is not used up. {#x9p4 .explain}

Are all orbits ellipses? {#x9h5 .sub tag=h3 i18n=text}

No. At exactly escape speed the path is a parabola, and faster still it is a hyperbola, so the body passes only once. A circle is an ellipse with e = 0. See [[conic-sections|conic sections]]. {#x9p6 .explain}

When are Kepler’s laws not exact? {#x9h7 .sub tag=h3 i18n=text}

When other bodies pull too, or very close to a large mass. The planets tug on one another, so their orbits slowly change, and a small part of the shift of Mercury’s perihelion needs general relativity. Near a [[what-is-a-black-hole|black hole]] the difference is large. {#x9p8 .explain}

What does the Kepler telescope have to do with Kepler’s laws? {#x9h9 .sub tag=h3 i18n=text}

It was named after him. It worked from 2009 to 2018, and for the first four years it watched one patch of sky with about 150,000 stars for the tiny dips made by transiting planets. The time between dips is the period, and with the star’s mass the third law then gives the size of the orbit (<a class="xlink" href="https://science.nasa.gov/exoplanets/how-we-find-and-characterize/" rel="noopener">NASA</a>). {#x9p10 .explain}

## Summary and formulas {#step6 h2=h6t pre=1}

::: strings
nav6: "Summary"
:::

::: html step6-1
k6: "Summary"
:::

::: html step6-2
s6fin: "<strong>Ellipse</strong>: the star is at a focus; perihelion and aphelion sit at a(1 ∓ e). <strong>Areas</strong>: equal areas in equal times (angular momentum is conserved), so the planet is fast when close. <strong>Speed</strong>: vis-viva, which depends only on r and a; the perihelion-to-aphelion speed ratio is (1 + e)/(1 − e). <strong>Period</strong>: depends only on a, T² ∝ a³. <strong>Transit</strong>: the depth is about (Rp/R★)², the duration set by the orbital speed. <strong>Alignment</strong>: only nearly edge-on orbits transit; with random orientations the chance is about (R★ + Rp)/a, so a planet at 1 AU has only about a 0.5% chance of being found this way."
formula: "r = a(1 − e·cos E)   M = E − e·sin E\nv² = GM (2/r − 1/a)\nT = 2π √(a³/GM)\ndepth ≈ (Rp/R★)²   P ≈ (R★ + Rp)/a"
boundary: "Scope: the two-body problem, with the planet’s mass negligible next to the star’s; no tugs from other planets and no relativistic corrections (such as Mercury’s perihelion precession). Measured periods are standard reference values. The transit steps assume a circular orbit, a uniformly bright stellar disc (real stars are darker at the rim, which rounds the bottom of the light curve) and a Sun-like star; on an eccentric orbit the duration also depends on where along the orbit the transit falls. The experiment with 500 random orbits is a simulation, not observational data."
linksTitle: "Where to go next"
lk1: "→ Gravity and orbits: why an orbit swings between two radii"
lk2: "→ Conic sections: one number (eccentricity) tells circle, ellipse, parabola and hyperbola apart"
lk3: "→ Seasons: is Earth closest to the Sun in the northern summer?"
lk4: "→ Blackbody radiation: in which band a star shines brightest"
:::
