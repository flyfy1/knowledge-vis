---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Seismic waves steps"
pageTitle: "Seismic Waves"
tagline: "The deepest hole ever drilled goes down about 12 km, yet the centre of the Earth is 6371 km below us. Earthquakes reach it: one sends out fast P waves, slower S waves, and surface waves that run along the ground. The gap between them tells you how far away it was. The way they bend and vanish measured a core nobody has visited."
foot: "Seismic Waves · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Seismic Waves: P, S and L Waves, and What They Reveal"
category: "Earth & Space"
stage: "High School"
langLabel: "Language"
:::

## What are seismic waves? P, S and surface waves {#step0 h2=s0t pre=1}

::: strings
nav0: "P & S waves"
:::

::: html step0-1
s0k: "The S − P gap"
:::

**Seismic waves** are vibrations that travel through the Earth and along its surface, set off by earthquakes, volcanoes or explosions. Those that cross the interior are body waves: the **P wave** is fastest and arrives first, the **S wave** is slower and arrives second. **Surface waves** (older books call them L waves) run along the ground, arrive last, and usually shake it the most. {#s0a .explain}

Types of seismic waves {#wth .sub tag=h3 i18n=text}

::: html step0-3
wt0a: "Wave"
wt0b: "How the ground moves"
wt0c: "Arrival and speed"
wt0d: "Crosses liquids?"
wt1a: "P (primary, compressional)"
wt1b: "Squeezed and stretched along the direction of travel"
wt1c: "1st; about 4–7 km/s in the crust"
wt1d: "Yes"
wt2a: "S (secondary, shear)"
wt2b: "Sheared across the direction of travel"
wt2c: "2nd; about 2–5 km/s in the crust"
wt2d: "No"
wt3a: "Love (surface)"
wt3b: "Side to side, horizontally"
wt3c: "After S"
wt3d: "No"
wt4a: "Rayleigh (surface)"
wt4b: "A rolling motion, up–down and back–forth"
wt4c: "Usually last, a little slower than S"
wt4d: "Runs along the surface of solids"
:::

P and S speeds are from <a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/17-2-speed-of-sound" rel="noopener">OpenStax University Physics</a>; the surface-wave motions are described by <a class="xlink" href="https://www.mtu.edu/geo/community/seismology/learn/seismology-study/surface-wave/" rel="noopener">Michigan Tech</a>. The more rigid the rock, the faster the waves. {#wtn .explain}

From the time gap to the distance {#sph .sub tag=h3 i18n=text}

From one seismogram recorded at one station, can we tell how far away the source was? We use typical crustal speeds v_P = 6.0 km/s and v_S = 3.5 km/s. Over a distance d, P takes d/v_P seconds and S takes d/v_S, and the difference is the **S − P time**: d·(1/v_S − 1/v_P). Turned round, d = (S − P) × 8.4 km/s: each second of gap means about 8.4 km. It is the same idea as counting seconds between lightning and thunder ([[sound-waves#step4|Sound waves: distance from the lightning–thunder gap]]). {#s0e .explain}

::: html step0-2
c0a: "Cross-section: P (fast) and S (slow) wavefronts"
c0b: "Seismogram at the station (illustrative, seconds)"
s0lgP: "P wave"
s0lgS: "S wave"
s0lgSP: "S − P gap"
s0lgSt: "station"
d0Slider: "Source-to-station distance d (km)"
play0: "Send from the source (replay)"
:::

What to try: press “Send from the source” and watch the cyan P front sweep past the station first, with the orange S front arriving later; the seismogram draws both wave trains as they come in. Then drag d: the S − P gap (green) is proportional to d, so doubling d doubles the gap; 100 km gives about 11.9 s. The seismogram’s shape is only illustrative; its arrival times are computed from the speeds. {#s0hint .hint i18n=text}

::: strings
s0readout: "d = {d} km: P arrives after {tp} s, S after {ts} s, so S − P = {sp} s. Working back: {sp} × 8.4 ≈ {back} km. {prog}"
s0prog: "({t} s elapsed)"
:::

## How do three stations locate an epicentre? {#step1 h2=s1t pre=1}

::: strings
nav1: "Epicentre"
:::

::: html step1-1
s1k: "Locating the epicentre"
:::

One station gives a distance but no direction, so how do we pin down the **epicentre** (the point on the surface directly above the source)? Draw a circle round each station with its computed distance as the radius; the epicentre must lie on every circle. Two circles usually cross at two points, which leaves a choice; a third station’s circle settles it. The map is a flat 400 km × 400 km square with stations A, B and C, and each S − P is computed from the true epicentre with the speeds given above. Real readings carry errors: you can set station B’s clock off by δ seconds and watch the three circles stop meeting at one point. Then we use a **least-squares** estimate: the point whose distances to the three stations differ least from the three radii, in the sense of the smallest sum of squared differences. {#s1e .explain}

::: html step1-2
c1a: "Map (km): the three stations’ distance circles"
s1lgSt: "stations"
s1lgCirc: "distance circles"
s1lgTrue: "true epicentre"
s1lgEst: "estimated epicentre"
ex1: "True epicentre x (km)"
ey1: "True epicentre y (km)"
dl1: "Station B clock error δ (s)"
:::

What to try: keep δ = 0 and drag the epicentre’s x and y: the three circles always meet at the red true epicentre, and the estimate sits right on it. Then drag δ to +2: B’s circle grows, the three circles enclose a small triangle, and the estimate (white cross) lands inside it, about 15 km off (with the epicentre at (180, 200)). Each second of error is about 8.4 km of radius. {#s1hint .hint i18n=text}

::: strings
s1readout: "S − P: A {a} s, B {b} s, C {c} s → radii {ra}, {rb}, {rc} km. The least-squares estimate is ({x}, {y}), {miss} km from the true epicentre; the circles miss the estimate by {rms} km on average (root mean square)."
:::

## How do you read a seismogram to find the distance? {#step5 h2=s8t}

::: strings
nav5: "Read a trace"
:::

Practice · reading a seismogram {#s8k .step-kicker i18n=text}

Find the moment the first small wiggles begin: that is the P wave. Then find where they suddenly grow: that is the S wave. Multiply the gap by 8.4 km/s to get the distance. For how the waves push a building once they arrive, see [[how-buildings-survive-earthquakes#ch1|How Do Buildings Withstand Earthquakes?, chapter 1]]. {#s8e .explain}

::: html step5-1
wr1: "In the first lab, set d = 200 km: P begins at 33 s and S begins at 57 s."
wr2: "S − P = 57 − 33 = <b>24 s</b>."
wr3: "Distance ≈ 24 × 8.4 ≈ <b>200 km</b>. One station gives the distance but not the direction, which is why you need <a href=\"#step1\">three</a>."
:::

Now you try. These traces have no labels, and the time axis is marked every 10 s. Drag the slider to your distance; within 8% counts as correct. {#s8p .explain}

::: html step5-2
c8t: "Seismogram (illustrative, seconds)"
g8L: "My distance estimate (km)"
chk8L: "Check"
nx8L: "Next trace"
:::

::: strings
s8ro: "Your estimate: {g} km, which means S − P = {lag} s."
s8ok: "Correct. The distance is {d} km (S − P = {lag} s), and your {g} km is within 8%."
s8no: "Not quite. The distance is {d} km (S − P = {lag} s); you said {g} km."
:::

## One more unit of magnitude: how much more energy? {#step4 h2=s7t}

::: strings
nav4: "Magnitude"
:::

Magnitude and energy {#s7k .step-kicker i18n=text}

Each whole unit of magnitude means **10 times** the amplitude on a seismogram and about **32 times** the energy (<a class="xlink" href="https://www.usgs.gov/programs/earthquake-hazards/earthquake-magnitude-energy-release-and-shaking-intensity" rel="noopener">the US Geological Survey</a>). Two units mean about 1000 times the energy. Magnitude is a logarithm, and energy is estimated with the empirical formula E ≈ 10^(1.5M + 4.8) joules, where 10^1.5 ≈ 31.6. More on the scale: [[what-magnitude-means|what earthquake magnitude means]]. {#s7e .explain}

::: html step4-1
mg0a: "Magnitude"
mg0b: "Amplitude (magnitude 5 = 1)"
mg0c: "Energy (joules)"
mg0d: "TNT equivalent"
mg1a: "5"
mg1b: "1"
mg1c: "2.0 × 10¹²"
mg1d: "480 tonnes"
mg2a: "6"
mg2b: "10"
mg2c: "6.3 × 10¹³"
mg2d: "15,000 tonnes"
mg3a: "7"
mg3b: "100"
mg3c: "2.0 × 10¹⁵"
mg3d: "480,000 tonnes"
mg4a: "8"
mg4b: "1000"
mg4c: "6.3 × 10¹⁶"
mg4d: "15 million tonnes"
mg5a: "9"
mg5b: "10,000"
mg5c: "2.0 × 10¹⁸"
mg5d: "480 million tonnes"
:::

This is the energy carried off as seismic waves. How hard a given place shakes also depends on its distance, the depth of the source and how soft the ground is. That is **intensity**: an earthquake has one magnitude but a different intensity at each place. {#s7p .explain}

## Why do seismic waves bend inside the Earth? {#step2 h2=s2t pre=1}

::: strings
nav2: "Bending rays"
:::

::: html step2-1
s2k: "Bending rays"
:::

If wave speed increases with depth, does a ray launched downwards at a slant travel in a straight line? No. Just as with light crossing between materials ([[reflection-refraction#step2|Reflection and refraction: why light turns at an interface]]), the wave refracts at every boundary so that sin i / v stays the same everywhere (i is the ray’s angle from the vertical, v the layer’s speed). That invariant is called the **ray parameter**. Entering a faster layer makes sin i larger and the ray flatter; at the layer where it would need sin i ≥ 1 it cannot enter and turns back up. We use 6 layers, 8 km each, with speeds from 4.0 to 8.0 km/s; in the real Earth speed changes smoothly, and the ray becomes a smooth arc. {#s2e .explain}

::: html step2-2
c2a: "Layered cross-section (distance km across, depth km down)"
s2lgRay: "current ray"
s2lgFan: "other take-off angles"
s2lgLayer: "brighter blue = faster layer"
i2Slider: "Take-off angle i₀ (from the vertical, degrees)"
:::

What to try: drag i₀ slowly from 80° down to 10°. The steeper the ray (smaller i₀), the deeper it gets; with every layer crossed the angle in the readout grows, yet sin i / v never changes. Below 30° the ray gets through all 6 layers. Thin grey rays show other take-off angles for comparison. {#s2hint .hint i18n=text}

::: strings
s2readout: "i₀ = {i}°: sin i / v = {q} (the same in every layer). Angle in each layer: {angles}. {fate}"
s2turn: "Layer {k} ({v} km/s) would need sin i ≥ 1, so the ray cannot enter: it turns back at {z} km depth and reaches the surface again {x} km away."
s2pass: "It passes through all 6 layers (48 km deep); deeper parts are not drawn here."
:::

## The P-wave shadow zone: why does one stretch of ground get no direct P waves? {#step3 h2=s3t pre=1}

::: strings
nav3: "Shadow zone"
:::

::: html step3-1
s3k: "The shadow zone"
:::

Send many P rays from one source into the Earth. Where do they come back up? Distance between two places on the surface is given as the **epicentral distance** Δ: the angle the two points make at the Earth’s centre (0° to 180°). The Earth is cut into 10 km thick spherical shells, each with a speed from a simplified Earth model, and rays are traced shell by shell keeping r·sin i / v fixed (the same rule as in flat layers, in its spherical form). The **core** extends 3480 km out from the centre (the **core–mantle boundary** is 2891 km down). The outer core is liquid, and P waves drop there from about 13.7 km/s to about 8.1 km/s. Entering a slower layer bends a ray towards the normal (the line at right angles to the boundary), pulling it towards the centre, so over a range of Δ no direct P wave reaches the surface: the **P-wave shadow zone**. In 1913 Gutenberg used the shadow zone to fix the depth of the core–mantle boundary; in 1936 Lehmann explained faint P waves inside the shadow by an **inner core**, later shown to be solid. S waves do not enter the outer core at all, which is the evidence that it is liquid (see <a href="#step6">the S-wave shadow zone</a>). {#s3e .explain}

::: html step3-2
c3a: "P rays in a slice of the Earth (source at the top, right half only)"
s3lgRay: "highlighted ray"
s3lgMantle: "rays through the mantle only"
s3lgCore: "rays through the core"
s3lgShadow: "shadow zone"
modeNo: "Suppose there were no core"
modeOuter: "Liquid outer core only"
modeFull: "Outer core + solid inner core"
i3Slider: "Take-off angle of the highlighted ray i₀ (degrees)"
:::

What to try: first click “Suppose there were no core”: rays fill the whole half-circle and P waves reach every point. Then click “Liquid outer core only”: rays that hit the core–mantle boundary get pulled towards the centre and a red shadow zone appears on the surface, 97°–141° in this model (textbooks often quote about 104°–140°, and weak waves diffracted along the boundary blur its edge). Finally click “Outer core + solid inner core”: faster speeds in the inner core send some rays back into the inner part of the shadow (from 114°). Drag i₀ to follow a single ray. {#s3hint .hint i18n=text}

::: strings
s3readout: "{mode}: {shadow} Highlighted ray i₀ = {i}°: lands at Δ = {d}° after {t} minutes, reaching {z} km deep; it {via}."
s3noShadow: "no shadow zone, P waves arrive everywhere from 0° to 180°."
s3shadow: "shadow zone from {a}° to {b}°, where no P wave arrives at all."
s3shadowWeak: "direct P vanishes beyond {a}°; waves through the inner core return from {b}°, and those through the outer core only from {c}°."
s3viaMantle: "stays in the mantle"
s3viaCore: "passes through the core"
s3viaDeep: "passes close to the centre"
:::

## The S-wave shadow zone: how do we know the outer core is liquid? {#step6 h2=s4t pre=1}

::: strings
nav6: "S & travel times"
:::

::: html step6-1
s4k: "S waves and travel times"
:::

Can S waves cross the core? S waves travel by shearing rock sideways, and a liquid cannot resist shear, so an S wave stops at the liquid outer core (it can convert into a P wave and carry on, but this page does not follow conversions). As a result direct S waves only reach about 101°, and everything beyond is the S-wave shadow, far larger than the P shadow. That is the main evidence that the outer core is liquid. The **travel-time curves** below show how long each wave takes to reach epicentral distance Δ: P, S, and P waves through the core (labelled PKP, K for the core). The farther away, the larger S − P, which can be used to judge distance here too. {#s4e .explain}

::: html step6-2
c4a: "S rays: they stop at the liquid outer core"
c4b: "Travel times (Δ in degrees across, minutes up)"
s4lgS: "S rays / S travel time"
s4lgP: "P travel time"
s4lgPKP: "PKP travel time (through the core)"
s4lgSt: "station"
st4Slider: "Station’s epicentral distance Δ (degrees)"
:::

What to try: drag the station from 10° to 180°. In the travel-time chart the orange S curve breaks off at about 101°; the cyan P curve stops at about 97°, and the green PKP only starts at about 114°. The readout lists every wave that reaches the station; S − P grows from about 1.8 minutes at 10° to about 11 minutes at 90°. {#s4hint .hint i18n=text}

Travel times: how long the waves take {#tth .sub tag=h3 i18n=text}

::: html step6-3
tt0a: "Distance"
tt0b: "Along the ground"
tt0c: "P arrives"
tt0d: "S arrives"
tt0e: "S − P"
tt1a: "30°"
tt1b: "3336 km"
tt1c: "6.1 min"
tt1d: "11.2 min"
tt1e: "5.1 min"
tt2a: "60°"
tt2b: "6672 km"
tt2c: "10.2 min"
tt2d: "18.7 min"
tt2e: "8.5 min"
tt3a: "90°"
tt3b: "10008 km"
tt3c: "13.1 min"
tt3d: "24.2 min"
tt3e: "11.1 min"
tt4a: "120°"
tt4b: "13343 km"
tt4c: "no direct P; through the core 19.1 min"
tt4d: "none"
tt4e: "–"
tt5a: "180°"
tt5b: "20015 km"
tt5c: "through the centre 20.4 min"
tt5d: "none"
tt5e: "–"
:::

These figures come from the simplified model on this page, with the source at the surface. A P wave crosses the whole Earth in about 20 minutes. {#ttp .explain}

::: strings
s4readout: "Δ = {d}° (about {km} km along the surface): {list}"
s4arrP: "P arrives at {t} min"
s4arrPKP: "PKP at {t} min"
s4arrS: "S at {t} min"
s4sp: "S − P = {t} min"
s4none: "no direct or core-crossing P wave arrives (P shadow zone)"
s4noS: "no S wave (S shadow zone)"
:::

## How does the shadow zone measure the core? {#step7 h2=s5t pre=1}

::: strings
nav7: "Sizing the core"
:::

::: html step7-1
s5k: "Sizing the core"
:::

If we did not know the core’s size, could we infer it from where the shadow zone starts? The idea: assume a core radius, trace rays through the model, work out the Δ where direct P disappears, compare with observation, and adjust until they match. This is called **inversion**. The bigger the core, the sooner rays hit it and the earlier the shadow begins. The “observation” here is simulated: the shadow start of 97.2° computed from the same speed model with the real core radius of 3480 km. Mantle speeds carry on with depth, and speeds inside the core are rescaled in proportion to its radius. {#s5e .explain}

::: html step7-2
c5a: "Slice of the Earth: assumed core and P rays"
c5b: "Shadow start Δ (degrees) against the assumed core radius (km)"
s5lgModel: "shadow start from the model"
s5lgObs: "simulated observation 97.2°"
s5lgRay: "in the slice: rays through the core (blue: through the mantle only)"
s5lgNow: "current assumption"
rc5Slider: "Assumed core radius (km)"
:::

What to try: drag the radius to 2500 km: with a small core, rays travel farther before meeting it, and the shadow only starts at 124°. Drag to 4500 km: the shadow moves in to about 70°. The shadow-start curve falls all the way and crosses the 97.2° dashed line just once, at a radius of about 3480 km, about 2891 km deep. Because the curve is monotonic, each shadow start corresponds to just one core size. {#s5hint .hint i18n=text}

::: strings
s5readout: "Assumed core radius {rc} km (core–mantle boundary {depth} km down): the shadow begins at {d}°, {diff} the observed 97.2°. {verdict}"
s5early: "{x}° before"
s5late: "{x}° after"
s5same: "only {x}° from"
s5match: "That matches: the inferred core radius is about 3480 km, as seismology finds."
s5more: "The core needs to be {dir}."
s5bigger: "bigger"
s5smaller: "smaller"
:::

## Common questions about seismic waves {#step9 h2=s9t}

::: strings
nav9: "Q&A"
:::

Questions {#s9k .step-kicker i18n=text}

What are L waves? {#fq1 .sub tag=h3 i18n=text}

L stands for “long” waves, an older name for surface waves: Love waves and Rayleigh waves. Some books use it for Love waves only. They travel along the ground, have longer periods than body waves, and arrive last. {#fa1 .explain}

Which seismic waves do the most damage? {#fq2 .sub tag=h3 i18n=text}

Usually surface waves and S waves. Their amplitudes are larger than the P wave’s, and they shake the ground sideways, which buildings resist poorly. Surface waves are strongest in shallow earthquakes and weak in very deep ones. {#fa2 .explain}

How does earthquake early warning gain time? {#fq3 .sub tag=h3 i18n=text}

The P wave comes first but is weaker. Stations near the source detect it and send an alert by radio or internet, far faster than the S wave travels. At 100 km the S wave takes about 29 s to arrive; subtract a few seconds for detection and sending, and the rest is warning time. Places very close to the source get almost none. {#fa3 .explain}

Why can’t S waves travel through liquids? {#fq4 .sub tag=h3 i18n=text}

An S wave relies on the material resisting a sideways shear and springing back. A sheared liquid just flows; nothing pulls it back. {#fa4 .explain}

Are seismic waves the same as sound waves? {#fq5 .sub tag=h3 i18n=text}

A P wave is the same kind of wave as [[sound-waves|sound]]: squeezes and stretches passed along. Where it enters the air it is sometimes heard as a low rumble. S waves are transverse, and air and water cannot carry them. {#fa5 .explain}

## Summary {#step8 h2=s6t pre=1}

::: strings
nav8: "Summary"
:::

::: html step8-1
s6k: "Summary"
:::

::: html step8-2
s6fin: "P is fast and S is slow, so the S − P time gives the distance, about 8.4 km per second; the distance circles of three stations meet at the epicentre. Speed grows with depth, sin i / v stays fixed, and rays curve back up to the surface. The liquid outer core abruptly slows P waves, pulls rays toward the centre and leaves a P shadow zone; the inner core sends some waves back into it. S waves cannot cross liquid and vanish beyond 101°, which shows the outer core is liquid. The start of the shadow shifts steadily with core size, and working back gives a core radius of about 3480 km."
formula: "d = (S − P) / (1/v_S − 1/v_P) ≈ 8.4 km/s × (S − P)\nsin i / v = constant (layers); r·sin i / v = constant (shells)\nShadow start: the direct P ray that just grazes the core"
boundary: "Scope: the sections on the time gap and the epicentre use constant crustal speeds and a flat map with the source at the surface; the section on bending uses a simplified 6-layer model; the sections on shadow zones and the core use a simplified spherically symmetric speed model (with breaks at 400 km and 670 km) and follow transmitted rays only, with no reflections, diffraction or P–S conversions, so the shadow edges are “hard” where real seismograms show weak diffracted waves. The seismogram’s waveform is illustrative, not a recording."
linksTitle: "Where to go next"
lk1: "→ Sound waves: what actually moves when a wave travels"
lk2: "→ Reflection and refraction: why refraction bends towards the normal"
lk3: "→ Plate tectonics: the Earth’s outer shell is not one piece"
lk4: "→ Sound waves: distance from the lightning–thunder gap"
:::
