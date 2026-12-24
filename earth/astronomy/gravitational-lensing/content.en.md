---
lang: en
---

::: strings
back: ← Knowledge Index
category: Earth & Space
stage: University
langLabel: Language
navLabel: Step navigation
foot: Built with Claude Sonnet via Mini Claude Code · 由 Claude Sonnet（Mini Claude Code）构建
pageTitle: Gravitational Lensing · When Gravity Bends Light
tagline: A massive object bends the light that passes it. Move the source, the lens and the mass, and read off what we would see.
docTitle: "Gravitational Lens: How Gravity Bends and Magnifies Light"
:::

## What is a gravitational lens? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 Bending of light
:::

::: html step0-1
s0step: "Step 0 · "
s0k: How light bends
:::

A **gravitational lens** is a massive object, such as a star, a galaxy or a cluster of galaxies, whose gravity bends light from something farther away on its way to us. The source behind it can look brighter, shifted, doubled, drawn out into arcs, or spread into a complete **Einstein ring**. The effect is called **gravitational lensing**. It depends on mass, whether or not that mass shines, so astronomers use it to weigh galaxies and dark matter, to find planets, and to see galaxies that would otherwise be too faint. {#s0a .explain}

How much does light grazing the Sun’s edge bend? {#s0h .sub tag=h3 i18n=text}

<b>This step answers: how does mass bend light and by how much?</b> General relativity gives the deflection α = 4GM/(c²b), where b is the closest distance of the ray from the mass. For the Sun (M = 1 M☉) at the limb (b = R☉) α ≈ 1.75 arcseconds, twice what you get from Newtonian gravity alone. The angle is proportional to mass and inversely proportional to distance. The drawing exaggerates the angle so it is visible; the readout gives the true angle in arcseconds. For why it is exactly twice the Newtonian value, see [[how-gravity-bends-time#ch8|General Relativity Explained, chapter 8]]. {#s0e .explain}

::: html step0-2
s0cv: A light ray passing a mass and being deflected (angle exaggerated)
lblLogM: Mass (M☉, log)
lblImpact: Closest distance b (R☉)
:::

## If a background source sits slightly off the line behind the lens, what do we see? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 Two images
:::

::: html step1-1
s1step: "Step 1 · "
s1k: The lens equation and two images
:::

<b>This step answers: why do we see two images?</b> At the lens the light turns by the angle α of step 0. For small angles the geometry gives β = θ − (D<sub>ls</sub>/D<sub>s</sub>)·α, where β is the true direction of the source, θ the direction of an image, D<sub>ls</sub> the distance from lens to source and D<sub>s</sub> from us to the source. For a point mass α is proportional to 1/θ, so in units of the Einstein radius θ<sub>E</sub> this becomes β = θ − 1/θ, which gives two images θ<sub>±</sub> = (β ± √(β² + 4))/2: one on the same side as the source and farther out, one on the opposite side and closer to the lens. When the source is exactly on the line (β = 0) the two images merge into a ring, the Einstein ring. The formula then gives a point source infinite magnification; real sources have a size, so theirs is large but finite. Drag β. {#s1e .explain}

::: html step1-2
s1cv: Sky-plane view: the lens at the centre, the source in green, the two images in orange and the dashed circle as the Einstein ring
lblBeta: Source offset β (θE)
:::

::: html step1-3
q1p: "Guess first, then drag: as β goes from 0.2 to 2.5, what happens to the image inside the circle?"
q1a: "It moves out to the circle and gets brighter"
q1b: "It moves in towards the lens and keeps fading"
q1c: "It stays where it is"
q1check: "Check"
:::

::: strings
q1ok: "Right. At β = 0.2 it sits at 0.90 θE; at β = 2.5 it is only 0.35 θE from the lens and very faint. That is why a source far off the line seems to have one image."
q1no: "Drag β slowly from 0.2 to 2.5 and follow the orange image on the side away from the source."
:::

## How big is the ring, and can we see it? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Ring size
:::

::: html step2-1
s2step: "Step 2 · "
s2k: The Einstein radius
:::

<b>This step answers: what decides the angular radius of the Einstein ring?</b> θ<sub>E</sub> = √(4GM/c² · D<sub>ls</sub>/(D<sub>l</sub>D<sub>s</sub>)) grows with the square root of the mass and depends on how the lens sits between us and the source (D<sub>l</sub> is the distance from us to the lens). The two images are about 2θ<sub>E</sub> apart. A single star in the Milky Way gives θ<sub>E</sub> of about a milliarcsecond, too small for an ordinary telescope to separate the images, so what we usually see is one star brightening; a galaxy or cluster gives arcseconds, so the images can be resolved and stretched into rings and arcs. Pick a scenario and drag the mass and the lens position. Distances are in parsecs: 1 kpc = 3,260 light-years, 1 Mpc = 1,000 kpc. {#s2e .explain}

::: html step2-2
s2cv: The Einstein angular radius on a logarithmic angular scale compared with telescope resolution
sStar: A star in the Milky Way
sGalaxy: A large galaxy
sCluster: A galaxy cluster
lblDlFrac: Lens position (% of the way to the source)
:::

::: strings
lblMass: mass M
lblExag: deflection angle exaggerated; schematic
s0ro: M = {M} M☉, b = {b} R☉: deflection α = 4GM/(c²b) = {a}″; the Newtonian-only estimate is half of that, {n}″.
lblSource: source
lblImgP: image +
lblImgM: image −
lblRing: Einstein ring θE
s1roRing: β ≈ 0: the source is exactly on the line and the two images merge into a full Einstein ring (radius 1 θE).
s1ro: β = {b}: images θ₊ = {p} and θ₋ = {m} (in θE); magnifications μ₊ = {mp} and μ₋ = {mm}, total {tot}.
lblMas: 1 mas
lblAsec: 1 arcsec
lblHst: space-telescope resolution ≈ 0.05″
lblSeeing: ground seeing
lblEin: θE = {v}
axAng: angular scale (log, about 0.3 mas to 300 arcsec)
vResolved: the images can be resolved
vUnresolved: the images cannot be resolved; only a brightening is seen
s2ro: "Distances as for “{sc}”: M = {M}, lens at {Dl}, source at {Ds}: θE = {th}; {res}."
axTimeE: time (tE)
axAmp: total magnification A
s3ro: u₀ = {u0}: peak magnification A = {peak}; at t = {t} tE: u = {u}, A = {A}.
lblSourceExt: source
kRingLike: "a closed ring (the source covers the axis)"
kTouch: "two crescents that meet at their tips (the edge of the source is exactly on the axis)"
kArc: "two stretched arcs, each spanning {deg}°"
kTwo: "two separate images, each spanning {deg}°"
offScale: off the scale
s4ro: β = {b}, source radius ρ = {r}: {kind}.
lblObs: observer
lblLensG: lens galaxy
lblSrc: background source
lblDlDs: lens at {dl} Mpc, source at {ds} Mpc
lblInferred: mass inside the ring ≈ {m}
s5ro: θE = {th}″, lens at {Dl} Mpc, source at {Ds} Mpc: the ring formula gives M ≈ {m}.
:::

## When one star passes in front of another, how does the brightness change? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 Microlensing
:::

::: html step3-1
s3step: "Step 3 · "
s3k: The microlensing light curve
:::

<b>This step answers: how do we detect a lens when the two images cannot be seen?</b> The total magnification of the two images together is A(u) = (u² + 2)/(u√(u² + 4)), where u is the source–lens separation in units of θ<sub>E</sub>, and t<sub>E</sub> is the time the source takes to cross one θ<sub>E</sub>. As the source moves past, u(t) = √(u₀² + (t/t<sub>E</sub>)²), the brightness rises and falls, peaking at about 1/u₀ for small u₀. The smaller the closest approach, the higher the peak. At u = 1 the source is 1.34 times as bright as usual, a common threshold for counting an event. Two signs tell lensing from a star that varies by itself: the curve is symmetric in time, and all colours brighten by the same factor. Drag u₀ and the time. {#s3e .explain}

::: html step3-2
s3cv: Top: the source path and the two images; bottom: the total magnification against time
lblU0: Closest approach u₀
lblT: Time t (tE)
:::

## Why is an extended galaxy stretched into arcs when it is lensed? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Arcs and rings
:::

::: html step4-1
s4step: "Step 4 · "
s4k: Arcs and rings
:::

<b>This step answers: what shape do the images of a real, extended galaxy take?</b> The dashed green circle is the source, its upper half painted cyan and its lower half violet. Every point in it maps through the lens equation into two images: the outer one stretched into an arc, the inner one small and faint. Look at the colours: the outer image keeps cyan on top, while the inner one is upside down, because it is a mirror image. The closer the source is to the axis (small β) the longer the arc: each arc spans the angle that the disc covers as seen from the lens, 2·arcsin(ρ/β). Once the source covers the axis (β < ρ) the two images join into a closed ring, which is even all the way round at β = 0. The larger the source, the thicker the arc. Drag the position and the size. {#s4e .explain}

::: html step4-2
s4cv: The dashed green circle is the source, cyan above and violet below; its two images are arcs or a ring, and the inner image is upside down
lblRho: Source radius ρ (θE)
:::

Three kinds of gravitational lensing {#s4h .sub tag=h3 i18n=text}

::: html step4-3
tyH1: Kind
tyH2: What we see
tyH3: Used for
ty1: "Strong lensing<br>(galaxy or cluster centre)"
ty1a: Separate images, long arcs, rings
ty1b: Weighing the lens; magnifying very distant galaxies
ty2: "Weak lensing<br>(outskirts of clusters, large-scale structure)"
ty2a: Each background galaxy stretched very slightly; it shows only when many are averaged
ty2b: Mapping dark matter
ty3: "Microlensing<br>(a star or planet)"
ty3a: Images too close to separate; one star brightens for a while
ty3b: Finding planets and dark or faint objects
:::

## How do you calculate a gravitational lens? {#step6 h2=s6t pre=1}

::: strings
nav6: Worked example
:::

Worked examples {#s6k .step-kicker i18n=text}

Example 1: starlight grazing the Sun {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: "For the Sun, GM/c² ≈ 1.477 km; its radius is b ≈ 695,700 km"
ex2: "α = 4GM/(c²b) = 4 × 1.477 / 695,700 ≈ 8.49×10⁻⁶ radian"
ex3: "One radian is 206,265 arcseconds, so α ≈ 1.75″"
:::

Eclipse expeditions in 1919 set out to test this value against the Newtonian half of it, by photographing stars next to the darkened Sun. Their results favoured general relativity, and radio measurements have since confirmed it far more precisely. See [[how-science-decides#ch4|What Is Falsifiability?, chapter 4]]. {#s6b .explain}

Example 2: weighing a galaxy from its ring {#s6h2 .sub tag=h3 i18n=text}

Turn the ring formula of step 2 round to get the mass: M = c²/(4G) · θ<sub>E</sub>² · D<sub>l</sub>D<sub>s</sub>/D<sub>ls</sub>. Step 5 lets you try other values. Take θ<sub>E</sub> = 1.5″, D<sub>l</sub> = 1000 Mpc and D<sub>s</sub> = 2000 Mpc. {#s6c .explain}

::: html step6-2
ex4: "In radians, θ<sub>E</sub> = 1.5 / 206,265 ≈ 7.27×10⁻⁶"
ex5: "D<sub>l</sub>D<sub>s</sub>/D<sub>ls</sub> = 1000 × 2000 / 1000 = 2000 Mpc ≈ 6.17×10²⁵ m, and c²/(4G) ≈ 3.37×10²⁶ kg/m"
ex6: "M ≈ 3.37×10²⁶ × (7.27×10⁻⁶)² × 6.17×10²⁵ ≈ 1.1×10⁴² kg, about 5.5×10¹¹ Suns"
:::

Because θ<sub>E</sub> is squared, a ring twice as wide at the same distances means four times the mass. For the same reason a 5% error in the ring radius becomes about a 10% error in the mass. {#s6d .explain}

Example 3: two images of one source {#s6h3 .sub tag=h3 i18n=text}

With the source at β = 0.5 θ<sub>E</sub>, the images are at (0.5 ± √4.25)/2, which is 1.28 and −0.78 θ<sub>E</sub>. They lie 2.06 θ<sub>E</sub> apart, and together they are 2.18 times as bright as the unlensed source. For a source near the axis the two images are always about 2 θ<sub>E</sub> apart, so half their separation is a quick estimate of the ring radius. {#s6e .explain}

## Can we measure the lens’s mass from the size of the ring? {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Weighing
:::

::: html step5-1
s5step: "Step 5 · "
s5k: Finale · weighing with a lens
:::

<b>This step answers: how do you turn a deflection into a mass?</b> Invert the Einstein-radius formula: M = c²/(4G) · θ<sub>E</sub>² · D<sub>l</sub>D<sub>s</sub>/D<sub>ls</sub>. Measure the angular radius of the ring and know the two distances and you get the total mass inside it, whether it shines or not: a gravitational lens weighs everything. Drag the ring radius, the lens distance and the source-distance factor. {#s5e .explain}

::: html step5-2
s5cv: A sketch of the observer, the lensing galaxy and the background source with bent rays (angles exaggerated)
lblTheta: Ring angular radius θE (″)
lblDl: Lens distance (Mpc)
lblFac: Source distance / lens distance
recapTitle: Recap
recap1: Light bends near a mass by α = 4GM/(c²b); the lens equation β = θ − 1/θ gives two images, and a source on the axis forms a ring.
recap2: θE grows with the square root of the mass: milliarcseconds for stars (only a brightening, microlensing), arcseconds for galaxies and clusters (visible arcs and rings).
recap3: Conversely, measuring the ring gives the total mass inside it, whether it shines or not.
modelTitle: Scope and limits of the model
modelText: Model: a point-mass lens, weak field, small angles and a thin lens, with distances subtracted Euclidean-style (an approximation at cosmological distances, where angular-diameter distances must be used). Real galaxy lenses are extended mass distributions that give more images and elliptical rings; the numbers show the order of magnitude and the mechanism.
link0: → Convex Lens Imaging: how an ordinary lens forms images
link1: → Cosmic Expansion: distances and redshift
link2: → Reflection & Refraction: why light bends at an interface
:::

## Questions people ask about gravitational lenses {#step7 h2=s7t pre=1}

::: strings
nav7: Q&A
:::

Questions and common mistakes {#s7k .step-kicker i18n=text}

How does it differ from a glass lens? {#q1 .sub tag=h3 i18n=text}

A [[lens#step0|convex glass lens]] bends light more the farther it passes from the centre, so parallel rays meet at one focus. A gravitational lens does the reverse: rays passing closest are bent most. It has no single focus, which is why a source directly behind it appears as a ring and not as a sharp point. It also bends all colours equally, while glass splits them slightly. {#a1 .explain}

Does a gravitational lens have to be a black hole? {#q2 .sub tag=h3 i18n=text}

No. Any mass bends light, including the Sun and planets, and most known lenses are ordinary galaxies and clusters. Close to a black hole the bending becomes so strong that the formulas on this page fail; [[what-is-a-black-hole#ch7|What a black hole looks like]] covers that case. {#a2 .explain}

What is an Einstein cross? {#q3 .sub tag=h3 i18n=text}

Four images of one distant source arranged around a lensing galaxy. Real galaxies are not perfectly round, and an uneven mass can give four bright images where the point mass on this page gives two. The best-known example is a quasar seen around the centre of a much nearer spiral galaxy. {#a3 .explain}

Where does the extra light come from? {#q4 .sub tag=h3 i18n=text}

No light is created. The lens redirects toward us rays that would have missed us. The image covers more sky at the same surface brightness, so its total brightness is higher. {#a4 .explain}

How does lensing reveal dark matter? {#q5 .sub tag=h3 i18n=text}

Example 2 gives the total mass inside the ring. For galaxies and especially clusters, that is more than the stars and gas can account for. Weak lensing shows how the extra mass is spread out. For how dark matter is weighed this way, see [[what-dark-matter-is#ch4|What Is Dark Matter?, chapter 4]]. {#a5 .explain}

How long does a microlensing event last? {#q6 .sub tag=h3 i18n=text}

For stars in the Milky Way, usually from days to months, depending on the mass of the lens and how fast it crosses the line of sight. A planet beside the lens star can add a short extra spike or dip lasting hours to days. {#a6 .explain}

Could the Sun be our telescope? {#q7 .sub tag=h3 i18n=text}

In principle. Rays grazing the Sun are bent by 1.75″, so they meet at a distance of 695,700 km ÷ 8.49×10⁻⁶ ≈ 8.2×10¹⁰ km, about 550 times the Earth–Sun distance. A telescope would have to go at least that far, well beyond Pluto. From Earth we see only small shifts of stars near the Sun. {#a7 .explain}

Page complete. {#done .readout .success i18n=text}
