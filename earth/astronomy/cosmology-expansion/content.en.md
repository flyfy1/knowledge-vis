---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Cosmic expansion steps"
pageTitle: "Cosmic Expansion · Every Distance Grows by the Same Factor"
tagline: "Astronomers see that the farther away a galaxy is, the more its spectrum is shifted to the red and the faster it recedes. That is not galaxies flying out from some centre; it is every distance between galaxies growing by the same factor. Over seven steps you will start from that one sentence, derive Hubble’s law, measure H₀ from noisy simulated data, watch light waves stretch into redshift, work out the age of the universe, and finally sort out how many different things “how far away” can mean."
foot: "Cosmic Expansion · Made with Claude Code (written by claude-opus-5-5, merged and extended by claude-opus-5-6)"
docTitle: "Cosmic Expansion: Hubble’s Law, Redshift and the Age of the Universe"
category: "Earth & Space"
stage: "University"
langLabel: "Language"
:::

## What does it mean that the universe is expanding? {#step7 h2=s7t pre=1}

::: strings
nav7: "The answer first"
:::

The answer first {#s7k .step-kicker i18n=text}

Cosmic expansion means that **the distance between any two galaxies grows by the same factor**, not that galaxies are flying away from some centre. That factor is the **scale factor** a(t), set to a = 1 today. Three formulas tie the observations together: distance **d = a·χ** (χ is the “comoving coordinate”, a label that travels with the expansion), recession speed **v = H₀·d** (Hubble’s law) and wavelength **1 + z = 1/a_emit** (redshift). So the more distant a galaxy, the faster it recedes and the more its light is stretched — and the expansion has no centre: from every galaxy it looks as though everyone else is moving away. {#s7e .explain}

The numbers in one place (this page teaches with H₀ = 70 km/s/Mpc, matter fraction Ωm = 0.3, dark energy ΩΛ = 0.7 and flat space; Mpc is a megaparsec, Gyr a billion years, Gly a billion light-years): {#s7f .explain}

::: html step7-1
t7r0a: "Quantity"
t7r0b: "Value used here"
t7r0c: "What it means"
t7r1a: "Hubble constant H₀"
t7r1b: "70 km/s/Mpc"
t7r1c: "Every extra megaparsec (3.26 million light-years) adds 70 km/s of recession"
t7r2a: "Hubble time 1/H₀"
t7r2b: "13.97 Gyr"
t7r2c: "The age the universe would have at a constant rate; the real age can be smaller or larger, depending on the history (step 4)"
t7r3a: "Age of the universe"
t7r3b: "13.47 Gyr"
t7r3c: "From integrating the Ωm = 0.3 history (measured: about 13.8 billion years)"
t7r4a: "Hubble distance c/H₀"
t7r4b: "4,283 Mpc ≈ 13.97 Gly"
t7r4c: "Where the recession speed equals c, at redshift z ≈ 1.46"
t7r5a: "Deceleration parameter q₀"
t7r5b: "−0.55"
t7r5c: "Negative means accelerating today; the turn is at a ≈ 0.60 (z ≈ 0.67)"
:::

Measurements of H₀ still disagree: from the cosmic microwave background, and assuming the standard model of cosmology, the Planck satellite gets 67.4 ± 0.5 km/s/Mpc (Planck 2018 results VI, A&A 641, A6). The SH0ES team, measuring outwards step by step with Cepheids and supernovae, gets 73.04 ± 1.04, about 5 sigma away (Riess et al., 2022); a combination by many teams, published in 2026, gives 73.50 ± 0.81 (H0DN, A&A 708, A166). Some results fall in between: Freedman et al. (2025), using red giant stars instead, get about 70.4, with a combined error of about ±1.9. Whether the trouble lies in the measurements or in the model is not known. The round 70 on this page is for teaching, not a best fit. {#s7n .hint}

## If every distance is multiplied by the same number, does the view depend on which galaxy you stand on? {#step0 h2=s0t}

::: strings
nav0: "0 Scale factor"
:::

Step 0 · One factor {#s0k .step-kicker i18n=text}

This step asks: what exactly does “the universe is expanding” mean, and does the expansion have a centre? On large scales (hundreds of millions of light-years and up) the universe looks much the same everywhere and in every direction (**homogeneous and isotropic**). In such a universe expansion can take only one form: the distance between any two galaxies is multiplied by the same time-dependent number a(t), the **scale factor**, with a = 1 today by convention. Label each galaxy by its position today, χ (“chi”), its **comoving coordinate**, like a grid printed on a balloon that does not change as the balloon inflates. The actual distance between two galaxies at any moment is then **d = a · χ**. Distances are in Mpc (megaparsecs, about 3.26 million light-years). The map always keeps your chosen “home” galaxy at the centre: open rings are positions at a = 1, filled dots are positions at the current a. {#s0e .explain}

::: html step0-1
s0lgHome: "home galaxy"
s0lgMarked: "marked galaxies A, B, C"
s0lgNow: "current position"
s0lgRef: "position at a = 1"
aSlider: "Scale factor a"
homeBtn: "Pick another home galaxy"
homeTip: "or click a galaxy on the map"
c0a: "Centred on the home galaxy (rings: positions at a = 1)"
s0readout: "Home galaxy ({home}), a from 1 to {a}: to A {dA1} → {dA} Mpc, to B {dB1} → {dB} Mpc, to C {dC1} → {dC} Mpc. All three distances scale by {a}, whatever their direction or length."
:::

What to try: drag a and watch every galaxy spread out from the home galaxy at the centre (or close in for a < 1); each filled dot leaves its ring along a straight line from the centre. Then press “Pick another home galaxy” or click a different galaxy: the map recentres, yet the view is the same “everyone is moving away from me”, and all three distances still scale by a. Expansion has no centre; every galaxy can claim to be at the middle. The map shows only a patch; the lattice goes on forever in every direction, with no edge. {#s0hint .hint}

## If every distance grows by the same factor, why do farther galaxies recede faster? {#step1 h2=s1t}

::: strings
nav1: "1 Hubble’s law"
:::

Step 1 · Speed {#s1k .step-kicker i18n=text}

This step asks: starting from d = a · χ, how is a galaxy’s recession speed related to its distance? χ stays fixed and only a changes, so the speed is v = dd/dt = (da/dt) · χ = (da/dt ÷ a) · d. The bracketed quantity is the same for every galaxy; call it **H = (da/dt)/a**, the **Hubble parameter**, and its value today H₀, the **Hubble constant**. So **v = H₀ · d**: recession speed is proportional to distance. That is **Hubble’s law**. The reason is step 0 again: every distance grows by the same percentage each second, so a longer distance gains more in absolute terms. H₀ is measured in km/s/Mpc: for each extra Mpc of distance, the speed goes up by that many km/s. Measured values sit around 67–73; this page uses 70. 1/H₀ has units of time and is called the **Hubble time**, about 14 billion years for H₀ = 70. Distances to far galaxies are often measured with exploding white dwarfs (type Ia supernovae); see [[how-stars-live-and-die#ch8|How Stars Live and Die]]. {#s1e .explain}

::: html step1-1
s1lgHome: "home galaxy"
s1lgArrow: "velocity arrows"
s1lgPts: "every galaxy in view"
s1lgLine: "v = H₀ · d"
H0: "Hubble constant H₀ (km/s/Mpc)"
c1a: "Recession seen from the home galaxy (arrow length ∝ speed)"
c1b: "Recession speed v (km/s) vs distance d (Mpc)"
s1readout: "Home galaxy ({home}), H₀ = {H}: A at {dA} Mpc recedes at {vA} km/s; B at {dB} Mpc at {vB} km/s; C at {dC} Mpc at {vC} km/s. For all three, v ÷ d = {H} km/s/Mpc. Hubble time 1/H₀ = {tH} Gyr (billion years)."
:::

What to try: in the upper map every arrow points away from the centre, and the farther galaxies carry longer arrows. The lower chart plots each galaxy in view as a point, distance across and speed up: they all sit on one straight line through the origin, whose slope is H₀. Drag H₀ and the arrows grow or shrink together while the line tilts. Then switch home galaxy: the map recentres and the points in the lower chart land on the very same line. {#s1hint .hint}

## Galaxies also jostle on their own; how do you pull H₀ out of the data? {#step2 h2=s2t}

::: strings
nav2: "2 Measuring H₀"
:::

Step 2 · Real data {#s2k .step-kicker i18n=text}

This step asks: besides riding the expansion, real galaxies are tugged around by their neighbours’ gravity, giving them **peculiar velocities** of typically a few hundred km/s in random directions. The measured speed is H₀·d plus that peculiar motion. Can a handful of nearby galaxies pin down H₀? This is **simulated data**: true H₀ = 70, 40 galaxies spread evenly in distance from 2 Mpc out to the “farthest distance”, peculiar velocities drawn at random with mean 0 and standard deviation 300 km/s (and distances assumed exact). The slope comes from **least squares through the origin**, H = Σ(v·d) ÷ Σ(d²): the line through the origin that minimises the sum of squared vertical misses ([[regression-correlation#step1|regression and correlation]], how least squares picks a line). Peculiar motions stay at a few hundred km/s while recession grows with distance, so the farther the sample reaches, the smaller their share. {#s2e .explain}

::: html step2-1
s2lgPts: "simulated galaxies"
s2lgTrue: "truth v = 70d"
s2lgFit: "fitted line"
s2lgBand: "expected error (±1σ)"
s2lgHist: "your measurements"
dmax: "Farthest distance in the sample (Mpc)"
reroll2: "New simulated sample"
clear2: "Clear results"
c2a: "Hubble diagram: measured speed v (km/s) vs distance d (Mpc)"
c2b: "Fitted H₀ vs farthest distance in the sample (Mpc)"
s2readout: "Sample {s}/6 · out to {dmax} Mpc: fitted H₀ = {h} km/s/Mpc (truth 70, off by {e}%). At {dmax} Mpc the recession speed is {vmax} km/s, so 300 km/s of peculiar motion is only {pct}% of it; expected error about ±{sig} km/s/Mpc."
:::

What to try: set the farthest distance to 10 Mpc. The points scatter wildly and the orange fit pulls away from the dashed truth; press “New simulated sample” a few times and the lower chart collects scattered results at that distance. Then drag the farthest distance past 200 Mpc and repeat: the points hug the line and the results crowd into a narrow band. Across this page’s six samples, the error reaches 6% at 20 Mpc but stays under 1% at 200 Mpc. That is why astronomers anchor H₀ on distant galaxies (together with reliable distance measurements). {#s2hint .hint}

## Light that has crossed expanding space for billions of years: what wavelength does it arrive with? {#step3 h2=s3t}

::: strings
nav3: "3 Redshift"
:::

Step 3 · Redshift {#s3k .step-kicker i18n=text}

This step asks: why is light from distant galaxies reddened, and by how much? While light is on its way, space keeps expanding, and the spacing between wave crests stretches along with a, just like the distances between galaxies. So light emitted when the scale factor was a_emit and received today (a = 1) arrives stretched: **λ_obs = λ_emit ÷ a_emit**. Astronomers measure the stretch with the **redshift** z: **1 + z = λ_obs ÷ λ_emit = 1 ÷ a_emit**. z = 1 means distances in the universe were half today’s when the light set out. This has nothing to do with the speeds in step 1: redshift records how many times space stretched while the light was in transit, not a Doppler shift from a source running away ([[doppler-effect#step1|the Doppler effect]], how a moving source bunches and spreads its wavefronts). Only for z much smaller than 1 is cz roughly the recession speed. {#s3e .explain}

::: html step3-1
s3lgWave: "light wave (now)"
s3lgStart: "as emitted"
s3lgRest: "rest wavelength 656.3 nm"
s3lgObs: "current wavelength"
s3lgVis: "visible light 380–750 nm"
aEmit: "Scale factor when the light left, a_emit"
play3: "Follow the light home"
c3a: "Light in transit (ticks: comoving grid)"
c3b: "Hα line position (nm, log scale)"
s3readout: "a_emit = {ae} → 1 + z = {opz}, z = {z}. The hydrogen-alpha line at 656.3 nm arrives at {lobs} nm{vis}. In the Ωm = 0.3 model (step 4) this light spent {tl} Gyr in transit. Forcing v = cz would give {cz}c, which is a fair estimate only while z is small."
s3prog: "Light in transit: a = {a} now, wavelength already {l} nm · "
visIn: ", still visible"
visOut: ", now infrared and invisible to the eye"
:::

What to try: set a_emit to 0.5 and press “Follow the light home”. The comoving ticks spread apart and the crest spacing grows in proportion; the faint wave shows it as emitted. In the lower chart the pink line travels from 656 nm to 1313 nm. Then drag a_emit to 0.1: z = 9 and the wavelength grows tenfold. The lower axis is logarithmic, so multiplying the wavelength by the same factor always moves the pink line the same distance. {#s3hint .hint}

## Has the expansion always run at the same pace? How old is the universe? {#step4 h2=s4t}

::: strings
nav4: "4 Expansion history"
:::

Step 4 · Expansion history {#s4k .step-kicker i18n=text}

This step asks: how does a(t) change with time, and what is the age of the universe? The expansion rate is set by what the universe contains, through the **Friedmann equation**: **H² = H₀² · (Ωm / a³ + ΩΛ)**. Ωm is today’s share of the total energy density in matter (dark matter included); matter thins out, so its density falls as 1/a³. ΩΛ is the share of **dark energy** (here the simplest version, a cosmological constant), whose density stays fixed as space grows. The page assumes flat space, so Ωm + ΩΛ = 1; observations give about 0.3 and 0.7, and radiation is neglected. Matter’s gravity **slows** the expansion and dark energy **speeds it up**. Their ratio changes with a, so the universe decelerates early and accelerates later, switching where Ωm/a³ = 2ΩΛ. Integrating from a = 0 (the Big Bang) to a = 1 gives the **age of the universe**. What the term that speeds the expansion up — dark energy — actually is: [[what-dark-matter-is#ch11|What Is Dark Matter, and How Is It Different from Dark Energy]]. {#s4e .explain}

::: html step4-1
s4lgCurve: "current Ωm"
s4lgOld: "Ωm values you tried"
s4lgNow: "today (a = 1)"
s4lgAcc: "switch from slowing to speeding up"
Om: "Matter share Ωm (ΩΛ = 1 − Ωm)"
c4a: "Scale factor a vs cosmic time (Gyr since the Big Bang)"
c4b: "Expansion rate da/dt (per Gyr)"
s4readout: "Ωm = {Om}, ΩΛ = {OL}: the universe is {age} Gyr old, {ratio} × the Hubble time 1/H₀ = {tH} Gyr. Deceleration parameter q₀ = {q0} (negative means accelerating today). {acc}"
s4acc: "The switch to acceleration came at a = {a} (z = {z}, {t} Gyr after the Big Bang)."
s4accFuture: "Acceleration only begins at a = {a}, in the future."
s4accNever: "With no dark energy, the expansion slows forever."
:::

What to try: start at Ωm = 0.3. The upper curve rises steeply at first, bends over (slowing) and later curls up again (speeding up); the lower rate curve falls and then rises (falling means slowing, rising means speeding up), with the green dot at its minimum, the switch-over. Now drag Ωm to 1 (no dark energy): the curve keeps bending down and the age drops to 2/3 of 1/H₀, about 9.3 Gyr, younger than the oldest known stars, which is one reason dark energy is taken seriously. Faint lines keep earlier curves; at a = 1 they all share the same slope (H₀), but “today” lands at a different age for each. {#s4hint .hint}

## When a galaxy is said to be “X billion light-years away”, which distance is meant? {#step5 h2=s5t}

::: strings
nav5: "5 Three distances"
:::

Step 5 · Three distances {#s5k .step-kicker i18n=text}

This step asks: since space grows while the light is travelling, how many answers are there to “how far away is that galaxy”? Take a galaxy at redshift z (Ωm = 0.3, H₀ = 70). The **light-travel distance** counts how many years the light was on its way and calls it that many light-years (lookback time times the speed of light); news stories usually quote this one. The **comoving distance** is the actual separation now, today: χ = c·∫dz / H(z). Every stretch the light has crossed keeps growing behind it, so this is larger than the light-travel distance. The **distance at emission** is how far the galaxy was when the light left, χ ÷ (1 + z). Finally, today’s recession speed v = H₀ · χ exceeds the speed of light once χ passes c/H₀ (the **Hubble distance**, about 14 billion light-years). Relativity is safe: nothing overtakes the light right next to it; space itself is growing. {#s5e .explain}

::: html step5-1
s5lgCo: "comoving (separation today)"
s5lgLt: "light-travel (time in transit)"
s5lgEm: "distance at emission"
s5lgH: "Hubble distance c/H₀"
zSlider: "Redshift z"
c5a: "Distance (Gly, billion light-years) vs redshift z"
s5readout: "z = {z}: the light travelled for {lt} Gyr, a light-travel distance of {lt} Gly; today the galaxy is {co} Gly away (comoving distance); when the light left it was only {em} Gly away. Its recession speed today is {v}c{vNote}."
s5vNote: ", faster than light, yet it never overtakes any light locally"
:::

What to try: drag z up from 0. At first the three curves almost coincide (nearby, space has had little time to grow). By z = 1, today’s distance of 10.8 Gly is already about 1.4 times the 7.7 Gly light-travel distance. Keep going: the green distance-at-emission peaks near z ≈ 1.6 at about 5.7 Gly and then shrinks. More distant galaxies were closer to us when their light left; space was smaller then, and the light needed a long time to make headway against the expansion. Beyond z = 1.46, today’s recession speed is faster than light. {#s5hint .hint}

## Worked example: a galaxy has redshift 0.1 — how far away is it? {#step8 h2=s8t}

::: strings
nav8: "Worked example"
:::

Worked example {#s8k .step-kicker i18n=text}

Only one thing is measured: how far the spectral lines moved. Hydrogen’s Hα line sits at 656.3 nm at rest; in this galaxy’s light it arrives at 721.9 nm. **Step one**, the redshift: z = (721.9 − 656.3)/656.3 = 0.100. **Step two**, the scale factor when the light left: 1 + z = 1/a_emit, so a_emit = 1/1.1 = 0.909 — every distance in the universe was 0.909 of what it is now. **Step three**, the distance: nearby, cz ≈ v = H₀d works, so v ≈ 0.1 × 300,000 = 30,000 km/s and d ≈ 30,000 ÷ 70 ≈ 429 Mpc ≈ 1.4 billion light-years. Integrating this page’s full model instead, the separation today is 418 Mpc (1.36 billion light-years), and the light was on its way for 1.30 billion years. {#s8e .explain}

The same galaxy, three answers to “how far” (Ωm = 0.3, H₀ = 70): {#s8f .explain}

::: html step8-1
t8r0a: "Which distance"
t8r0b: "At z = 0.1"
t8r0c: "The question it answers"
t8r1a: "Light-travel distance"
t8r1b: "1.30 Gly"
t8r1c: "How long the light was on its way (the figure news stories quote)"
t8r2a: "Comoving distance (today)"
t8r2b: "1.36 Gly (418 Mpc)"
t8r2c: "How far apart we are right now"
t8r3a: "Distance at emission"
t8r3b: "1.24 Gly"
t8r3c: "How far away it was when the light left"
t8r4a: "Recession speed today"
t8r4b: "0.10c ≈ 29,300 km/s"
t8r4c: "v = H₀ × comoving distance"
:::

At small z the three distances are nearly equal and the cz shortcut is good enough. Past about z = 0.1 they separate more and more, and v = cz drifts off: at z = 1 it gives c, while the recession speed today in this page’s model is 0.77c; at z = 3 it gives 3c against 1.48c. Steps 3 to 5 are about exactly that. {#s8n .hint}

## Common questions about cosmic expansion {#step9 h2=s9t}

::: strings
nav9: "Q&A"
:::

Q&A {#s9k .step-kicker i18n=text}

Where is the centre of the expansion? {#s9q1 .sub tag=h3 i18n=text}

There is none. Nor was the Big Bang an explosion at one point in space: it happened everywhere at once. Step 0 lets you check it: switch the reference galaxy and the view is still “everything is moving away from me”, with all three distances growing by the same a. The picture shows one patch; the grid runs on in every direction, with no edge and no outside. {#s9a1 .explain}

What is the universe expanding into? {#s9q7 .sub tag=h3 i18n=text}

It does not need anything to expand into. Expansion means that distances inside get longer: you can tell that a has grown by measuring inside the universe alone, and general relativity describes it without any larger space around it. The universe may be infinite; double every gap in an infinite grid and it has expanded without taking anyone else’s room. Whether there is anything else, no observation can say at present. {#s9a7 .explain}

What does the balloon picture get wrong? {#s9q8 .sub tag=h3 i18n=text}

In that picture only the **surface** of the balloon is the universe: the surface has no centre, and every dot sees the others move away. Three things mislead. First, a balloon has a middle inside it and a room around it; neither counts in the picture. Second, dots drawn on it swell too, and real galaxies do not; coins glued to the balloon are closer. Third, its surface is curved and finite, while space as measured is flat within the errors and may be infinite. {#s9a8 .explain}

If the universe grows, do the Earth, the Solar System and atoms grow too? {#s9q2 .sub tag=h3 i18n=text}

No. Galaxies, stars and atoms are held together by their own gravity or by electromagnetic forces, and their size is set by that balance. Nothing inside them is moving apart; it is not that they expand and are held back. Expansion shows up only above the scale of galaxy clusters: a cluster itself spans a few million to ten million light-years or more, and only beyond that do galaxies move apart with the expansion. {#s9a2 .explain}

Can galaxies recede faster than light? Doesn’t that break relativity? {#s9q3 .sub tag=h3 i18n=text}

They can, and it does not. v = H₀·χ grows with distance, so beyond the Hubble distance c/H₀ (13.97 billion light-years in this page’s model, redshift z ≈ 1.46) today’s recession speed exceeds c. What relativity forbids is overtaking light where you are: those galaxies pass no light locally; the space between us and them is getting longer. We can still see such galaxies: one at z = 10 recedes at 2.2c today. Its light was at first carried away from us by the expansion, then reached a region receding slower than light, and only from there got closer to us. The dashed line in step 5 is the Hubble distance. {#s9a3 .explain}

How old is the universe, and how does expansion give an age? {#s9q4 .sub tag=h3 i18n=text}

The Hubble time 1/H₀ gives the rough figure: 13.97 Gyr for H₀ = 70. The real age depends on the expansion history: matter slows the expansion, which makes the age smaller than that; dark energy speeds it up, which makes the age larger, and below about Ωm = 0.26 it even exceeds the Hubble time. This page’s model (Ωm = 0.3) gives 13.47 Gyr; put in Planck’s H₀ = 67.4 and Ωm = 0.315 and the same formula gives 13.80 Gyr, the usual 13.8 billion years. Without dark energy (Ωm = 1) the age would be 9.31 Gyr, younger than the oldest known stars (HD 140283, for example: 14.5 ± 0.8 billion years in a 2013 study using a Hubble distance, 12 ± 0.5 when it was worked out again in 2021), one of the reasons dark energy is taken seriously. Step 4 lets you drag that parameter. {#s9a4 .explain}

Is the expansion speeding up or slowing down? {#s9q5 .sub tag=h3 i18n=text}

It slowed down first and speeds up now. Matter is thinned out by the expansion (its density falls as 1/a³) while dark energy, if it is a cosmological constant, keeps the same density, so it wins in the end. In this page’s model (Ωm = 0.3) the turn happens at a scale factor a ≈ 0.60, that is redshift z ≈ 0.67, some 7 billion years after the Big Bang; today’s deceleration parameter is q₀ = −0.55, and a negative value means acceleration. Whether dark energy really is constant is not settled: in March 2025 the DESI galaxy survey, combined with the microwave background, preferred a dark energy that changes with time, at 3.1σ, or 2.8 to 4.2σ with supernovae added, depending on the sample. Physicists usually wait for 5σ before they say “discovery”. The page linked in step 4 has what happened next. {#s9a5 .explain}

Is cosmological redshift the same as the Doppler effect? {#s9q6 .sub tag=h3 i18n=text}

Not the same thing. A Doppler redshift comes from a source moving relative to us; a cosmological redshift comes from space itself stretching while the light is in flight: 1 + z = 1/a_emit depends only on the scale factor when the light left, not on how fast the galaxy was moving at that moment. Nearby the two are numerically close, which is why they get confused; [[doppler-effect#step1|the Doppler effect]] covers the motion kind on its own. {#s9a6 .explain}

## One factor a(t) explains every observation here {#step6 h2=s6t}

::: strings
nav6: "6 Wrap-up"
:::

Step 6 · Wrap-up {#s6k .step-kicker i18n=text}

The thread, step by step. **Step 0**: uniform expansion multiplies every distance by the same a(t), and has no centre. **Step 1**: that alone gives v = H₀d with H₀ = (da/dt)/a. **Step 2**: peculiar velocities scramble nearby measurements; the farther the sample, the better H₀ is pinned down. **Step 3**: light waves stretch with space, 1 + z = 1/a_emit. **Step 4**: matter slows the expansion and dark energy speeds it up; with Ωm = 0.3 the universe is about 13.5 Gyr old. **Step 5**: light-travel distance, today’s distance and distance at emission are three different things. {#s6fin .explain}

::: html step6-1
formula: "d = a · χ\nv = H₀ · d,  H = (da/dt)/a\n1 + z = 1 / a_emit\nH² = H₀² (Ωm/a³ + ΩΛ)"
:::

::: html step6-2
quizPrompt: "Quiz: which description of cosmic expansion is the accurate one?"
quizA: All galaxies blew out of one centre, with the debris flying in every direction
quizB: On large scales every distance between galaxies stretches by the same a(t)
quizC: Distant galaxies look red only because they themselves move fast
quizCheck: Check
quizOk: Right. a(t) multiplies every distance: there is no centre, and nothing has to fly through space.
quizBadA: No. An explosion would have a centre and an edge; in step 0, switch the galaxy you watch from — each one finds itself at the centre.
quizBadC: No. Cosmological redshift comes from space stretching on the way, 1 + z = 1/a at emission, whatever the galaxy was doing at the time. See step 3 and the Q&A.
quizPick: Pick an answer first.
:::

Scope: the universe on this page is homogeneous, isotropic and spatially flat, holding only matter and a cosmological constant; radiation is neglected (for z ≤ 10 it changes distances and ages by less than 0.1%). Galaxies, stars and atoms are held together by their own gravity or electromagnetism and do not grow with the expansion, which shows up only on scales beyond galaxy clusters. Step 2 uses simulated data with exact distances; real measurements also fight distance errors, and different methods still disagree on H₀ (about 67 versus about 73). The round values H₀ = 70 and Ωm = 0.3 are for explanation, not the latest precise fit. {#s6bound .hint}

Where to next: [[doppler-effect#step1|the Doppler effect]] (redshift from motion), [[regression-correlation#step1|regression and correlation, step 1]] (how least squares fixes a line), [[gravitational-lensing#step2|gravitational lensing, step 2]] (sizing an Einstein ring with cosmological distances), [[relativity#step0|special relativity]] (what it means that every observer measures the same speed of light). {#s6links .explain}
