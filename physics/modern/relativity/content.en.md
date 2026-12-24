---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Special relativity steps"
pageTitle: "Special Relativity and Time Dilation"
tagline: "However you yourself are moving, you measure the same speed of light. Accept that, and moving clocks must run slow, “at the same time” depends on who is asking, and speeds can no longer add up past light. Start from one light clock and draw each consequence."
foot: "Special Relativity and Time Dilation · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Special Relativity and Time Dilation, Explained Visually"
category: "Physics & Circuits"
stage: "University"
langLabel: "Language"
c0a: "Clock at rest (ground view)"
c0b: "Clock moving right at β (ground view)"
c1: "Spacetime (c = 1): x across, ct up, in light-seconds"
c2strip: "The car as the ground sees it at time t"
c2: "Spacetime (c = 1): x across, ct up, in light-seconds"
c3: "Surviving fraction (up) · fall in km, ground (across)"
c3g: "Ground view: 15 km of air, the muon’s clock runs γ times slow"
c3m: "Muon view: the air rushes in, squashed to {h} km"
c4: "Spacetime (c = 1): x / light-years, ct / years"
c4bars: "Years on each twin’s own clock"
barEarth: "Earth"
barShip: "Ship"
c5: "Speed measured from the ground u (units of c)   w across"
c6: "Speed β   kinetic energy K / MeV across (log scale)"
:::

## What is special relativity, and why do moving clocks run slow? {#step0 h2=h0t pre=1}

::: strings
nav0: "Time dilation"
:::

::: html step0-1
k0: "Time dilation"
:::

Special relativity rests on two postulates: for all observers moving steadily in a straight line, **the laws of physics are the same**, and so is **the speed of light** in a vacuum (<a class="xlink" href="https://openstax.org/books/university-physics-volume-3/pages/5-1-invariance-of-physical-laws" rel="noopener">OpenStax</a>). **Time dilation** follows at once: a clock moving at speed v runs slow by the factor γ = 1/√(1 − v²/c²). {#x0p1 .explain}

**Worked example:** a ship flies at 0.8c, so γ = 1/√(1 − 0.64) = 1/0.6 ≈ 1.67. While 60 minutes pass on the ground, the ship’s clock counts only 60 × 0.6 = **36 minutes**. {#x0p2 .explain}

Work it out with a light clock {#x0h3 .sub tag=h3 i18n=text}

A **light clock** is the simplest clock there is: two mirrors a distance L apart, with one round trip of light counting as one “tick”. Below are two identical light clocks (L = 15 cm, so one tick takes 1 ns at rest); one stays put and one moves right at speed v, both drawn as seen from the ground. **β** = v/c is the speed as a fraction of light speed. Light in the moving clock has to travel on a slant: still L vertically, but it must also keep up with the mirrors sideways. Same speed, longer path, so each tick takes longer. Pythagoras gives: tick duration = γ × the tick at rest, where **γ** = 1/√(1 − β²) is the Lorentz factor, always ≥ 1. Nothing here depends on how a light clock is built: any clock riding along must slow down with it, or someone on board could compare the two clocks and work out their own speed. {#s0e .explain}

::: html step0-2
s0t: "If light has the same speed for everyone, how fast does a moving clock run?"
lg0Rest: "Light clock at rest"
lg0Move: "Moving light clock"
lg0Trail: "Path the light has travelled"
sBeta: "Speed β = v/c"
play: "Play"
resetCount: "Restart the count"
:::

What to try: with β = 0 press “Play”: the two clocks tick together. Now drag β to 0.6: the light in the moving clock traces a zigzag of slanted lines (the trail stays on screen), its count falls behind, and the ratio of the counts closes in on γ = 1.25. The closer β gets to 1, the flatter and longer the slants, and the moving clock nearly stops. The animation is slowed down: a real tick lasts 1 ns. Changing β restarts the count. {#s0hint .hint i18n=text}

::: strings
pause: "Pause"
s0readout: "β = {b}: γ = {g}. The resting clock ticks every {t0} ns; seen from the ground the moving clock ticks every {t1} ns. Each tick the moving clock drifts {drift} cm to the right, and each slanted leg of light is {diag} cm long (still 15 cm vertically). Count: resting clock {n0} ticks, moving clock {n1} (ratio {ratio})."
:::

## How much does time slow down at each speed? {#step8 h2=h8t pre=1}

::: strings
nav8: "Table of γ"
:::

::: html step8-1
k8: "Table of γ"
:::

::: html step8-2
x8t1r0a: "Speed v/c"
x8t1r0c: "Moving clock, per 60 min at rest"
x8t1r0d: "A 1 m ruler shrinks to"
x8t1r1c: "59.7 min"
x8t1r2c: "52.0 min"
x8t1r3c: "48.0 min"
x8t1r4c: "36.0 min"
x8t1r5c: "30.0 min"
x8t1r6c: "26.2 min"
x8t1r7c: "8.5 min"
x8t1r8c: "2.7 min"
:::

At everyday speeds the effect is tiny: on a 10-hour flight at 250 m/s, speed alone puts the clock on board about 12.5 nanoseconds behind. In 1971 Hafele and Keating flew atomic clocks round the world on airliners, and the differences they measured agreed with relativity, speed and gravity together (<a class="xlink" href="https://openstax.org/books/university-physics-volume-3/pages/5-3-time-dilation" rel="noopener">OpenStax, section 5.3</a>). {#x8p2 .explain}

## Spacetime diagram: how do two observers record one event? {#step1 h2=h1t pre=1}

::: strings
nav1: "Spacetime"
:::

::: html step1-1
k1: "Spacetime"
:::

An **event** is something that happens at one place and one time, such as a lamp flashing. A ground observer and an observer moving at β give the same event different coordinates. A **spacetime diagram** has position x across and ct up (time multiplied by the speed of light, in the same unit as x); here distance is in light-seconds and time in seconds, so c = 1 ([[velocity-vt#step0|Velocity–time: how a position–time graph records a race]]). An object’s whole history is a line, its **world line**: something at rest is vertical, light runs at 45° (yellow dashed). The moving observer uses their own world line as the time axis ct′, which leans towards the light line; their line of “same moment” (the x′ axis) leans towards it by the same amount. The **Lorentz transformation** converts between them: x′ = γ(x − β·ct), ct′ = γ(ct − β·x). One quantity comes out the same for both, the **spacetime interval** s² = (ct)² − x². With s² &gt; 0 the separation is timelike (light has time to get from one event to the other, so one can cause the other); with s² &lt; 0 it is spacelike (not even light can make it). {#s1e .explain}

::: html step1-2
s1t: "Two observers, one event: what coordinates does each write down?"
lg1Ground: "Ground coordinate grid"
lg1Move: "Moving observer’s ct′ and x′ axes and grid"
lg1Light: "Light world lines (45°)"
lg1Hyp: "Points with the same interval (hyperbola)"
lg1B: "Event B"
sBeta1: "Moving observer’s speed β"
sX: "Event B position x (light-seconds)"
sCt: "Event B time ct (light-seconds)"
:::

What to try: put B at (1, 3) and drag β. The cyan grid closes and opens like scissors and B’s readings ct′ and x′ change, yet B stays on the same white hyperbola and s² in the readout does not budge. Then move B below the light line, say to (3, 1): now dragging β makes ct′ flip sign around 0, so which event came first has no single answer. {#s1hint .hint i18n=text}

::: strings
kindTime: "timelike: every observer agrees that B happens after the event at the origin."
kindSpace: "spacelike: the order depends on the observer: the sign of ct′ changes with β."
kindLight: "lightlike: B sits exactly on a light ray from the origin."
s1readout: "Event B: ground coordinates (x, ct) = ({x}, {ct}); the moving observer (β = {b}, γ = {g}) writes (x′, ct′) = ({xp}, {ctp}). Interval s² = {s1} (ground) = {s2} (moving), {kind}"
:::

## Relativity of simultaneity: is “at the same time” the same for all? {#step2 h2=h2t pre=1}

::: strings
nav2: "Simultaneity"
:::

::: html step2-1
k2: "Simultaneity"
:::

A train car (L = 4 light-seconds long by its own measure) moves right at β, and a lamp at its middle flashes. The passengers say: the light goes the same distance at the same speed both ways, so it reaches the rear and the front at the same time. The ground sees something else. The strip at the top shows the car as the ground sees it at time t; the spacetime diagram below records the whole history. The two cyan lines are the world lines of the rear and the front, and the yellow dashed lines are the two flashes of light. Light catches the rear at A and the front at B. From the ground, the rear runs into its light, so A happens first; the front runs away from its light, which needs longer to catch up, so B comes Δt = γβL later. (The ground measures the car as only L/γ long; that is length contraction, which comes back in the <a href="#step3">next section</a>.) The passengers’ line of “same moment” is the slanted line through A and B (cyan dashed), so for them A and B are simultaneous; for the ground the line of “same moment” is horizontal. Nobody is wrong: **simultaneity is relative**, it depends on how the observer moves. {#s2e .explain}

::: html step2-2
s2t: "A lamp flashes in the middle of a train car. Does the light reach both ends at once?"
lg2Car: "World lines of the rear and front"
lg2Light: "The two flashes"
lg2Arr: "Where the light arrived (ring in the strip)"
lg2Lamp: "World line of the lamp (thin dots)"
lg2Now: "Passengers’ “same moment” line (through A, B)"
lg2Ground: "The ground’s “now” (horizontal)"
sBeta2: "Car speed β"
sT2: "Ground time t (s)"
:::

What to try: keep β = 0 and drag the ground time t (or press “Play”): both flashes reach the ends together, and A and B sit on one horizontal line. Then drag β to 0.6 and sweep t from 0 again: in the strip the rear hits its light first and the forward flash takes a good while longer to catch the front; in the diagram A is lower than B, yet both lie on one slanted cyan dashed line, the passengers’ “same moment”. {#s2hint .hint i18n=text}

::: strings
stBoth: "both flashes are still on their way."
stRear: "the backward flash has reached the rear; the forward one is still chasing the front."
stDone: "both flashes have arrived."
s2readout: "β = {b}, γ = {g}. From the ground: the car is {Lg} light-seconds long; light catches the rear (A) at t = {tA} s and the front (B) at t = {tB} s, {dt} s apart = γβL. On board: A and B both happen at ct′ = {tp} s, simultaneously. Current ground time t = {t} s: {status}"
:::

## Why do muons reach the ground? Evidence for time dilation {#step3 h2=h3t pre=1}

::: strings
nav3: "Muons"
:::

::: html step3-1
k3: "Muons"
:::

Cosmic rays make **muons** (charged particles about 207 times heavier than electrons) some 15 km up. A muon at rest has a **mean lifetime** τ = 2.2 µs: every τ, the number still around drops to 1/e ≈ 37%. Even at light speed τ is only enough for 659 m, yet detectors on the ground keep counting plenty of muons (about one per square centimetre per minute at sea level). The top plot shows the surviving fraction against distance fallen: the orange dashed line ignores relativity, the cyan line includes it. The ground’s explanation: the muon’s clock runs γ times slow, so its mean lifetime becomes γτ. The muon’s own explanation: its clock is perfectly normal, but the atmosphere rushing at it is squashed to 15 km/γ. That is **length contraction**: a moving object is shorter by a factor γ along its motion. The bars below show both views, and both give exactly the same surviving fraction. {#s3e .explain}

::: html step3-2
s3t: "Muons live only 2.2 microseconds on average. How do they reach the ground?"
lg3Cl: "Without relativity"
lg3Rel: "With relativity"
lg3Atm: "Atmosphere to cross (length in each view)"
sBeta3: "Muon speed β"
:::

What to try: drag the speed to 0.9 first: the cyan line also drops towards 0 quickly. Then ease it towards 0.9995: the cyan line flattens out, while the orange dashed line stays glued to 0 (the readout stays between about 10⁻¹¹ and 10⁻¹⁰). In the bars below, the atmosphere stays the same length in the ground view and shrinks in the muon view; in the readout the two views always give the same surviving fraction. {#s3hint .hint i18n=text}

::: strings
s3readout: "β = {b}, γ = {g}. Flight time: {tg} µs on the ground’s clock, {tm} µs on the muon’s own clock. Fraction reaching the ground: without relativity {pc}; ground view (lifetime γτ = {gt} µs) {pg}; muon view ({hm} km of air) {pm}."
:::

## The twin paradox: why is the traveller younger? {#step6 h2=h6t pre=1}

::: strings
nav6: "Twins"
:::

::: html step6-1
k6: "Twins"
:::

Because only the ship turns round, so the two histories are not alike. For a trip at 0.8c to a star 4 light-years away and back, 2 × 4 ÷ 0.8 = **10 years** pass on Earth and 10 × 0.6 = **6 years** on the ship, because at 0.8c clocks run at 0.6 of the normal rate. That is a trip to the future; for whether anyone could go back, see [[is-time-travel-possible#ch3|Is Time Travel Possible?, chapter 3]]. {#x6p1 .explain}

Of two twins, one stays on Earth and one flies at speed β to a point D light-years away and turns straight round. How much has each aged when they meet again? The time ticked off by a clock carried along a world line is its **proper time**: add up √((Δct)² − (Δx)²) over every little piece. Earth’s world line is vertical, so its proper time is just ct; the ship’s is a bent line, and each leg’s proper time is only 1/γ of the ground time. Each tick mark is one year on that twin’s own clock. The outward and return legs are two different inertial frames (frames that feel no force and move in a straight line at constant speed), each with its own “same moment” line (cyan dashed). At the turn, the ship’s “same moment” sweeps over a long stretch of Earth’s world line in an instant, and that stretch is where the difference hides. {#s4e .explain}

::: html step6-2
s4t: "A round trip to a star a few light-years away: who comes back younger?"
lg4Earth: "Earth (one mark per year)"
lg4Ship: "Ship (one mark per year)"
lg4Now: "Ship’s “same moment” just before and after turning"
lg4Light: "Light lines (45°)"
sD: "Distance D (light-years)"
playTrip: "Play the trip"
showAll: "Show the whole trip"
:::

What to try: with the defaults β = 0.8, D = 4 press “Play the trip”. The tick marks on the ship’s bent line are spaced wider than on Earth’s vertical line; at the reunion the ship has 6 marks and Earth 10. Then look at the two cyan dashed lines: where they cross Earth’s line they are far apart, and that gap is the Earth time skipped at the turn. Then drag β: the closer to 1, the bigger the difference. {#s4hint .hint i18n=text}

::: strings
s4readout: "On Earth {te} years pass; on the ship {tt} years, about {diff} fewer. The books balance: on the way out the traveller ages {leg} years and reckons that Earth’s clock runs γ times slow, so only {earthLeg} years pass there, and the same on the way back; at the turn the “same moment” line jumps along Earth’s world line from year {nowOut} to year {nowIn}, skipping {jump} years. {earthLeg} × 2 + {jump} ≈ {te} years, matching Earth’s own clock."
s4progress: "Trip progress: Earth time {t} / {te} years."
:::

## What is 0.6c plus 0.6c? {#step4 h2=h4t pre=1}

::: strings
nav4: "Adding speeds"
:::

::: html step4-1
k4: "Adding speeds"
:::

Not 1.2c, but (0.6 + 0.6)/(1 + 0.6 × 0.6) = 1.2/1.36 ≈ **0.882c**. {#x4p1 .explain}

A ship flies at v relative to the ground and launches a probe forward at w relative to the ship. What speed u does the ground measure for the probe? Everyday experience says u = v + w. The Lorentz transformation gives **u = (v + w)/(1 + vw/c²)**. The plot has w across and u up (both in units of c): the orange dashed line simply adds, the cyan line is relativity. When v and w are both much smaller than c the denominator is about 1 and the two agree; when w = c (the ship sends out light), u is exactly c whatever v is, which is just the constancy of light speed (compare [[doppler-effect#step1|Doppler effect: sound doesn’t pick up the source’s speed either; a moving source only changes the spacing of the wavefronts]]). This page leaves gravity out; for how gravity slows time and bends space, see [[how-gravity-bends-time#ch3|General Relativity Explained, chapter 3]]. Entangled particles match however far apart they are; for whether that beats light, see [[what-entanglement-is#ch8|Quantum Entanglement Explained, chapter 8]]. {#s5e .explain}

::: html step4-2
s5t: "Launch a probe forward from a moving ship. Can the speeds add up past light?"
lg5Naive: "Simple sum v + w"
lg5Rel: "Relativity (v + w)/(1 + vw)"
lg5Limit: "Light speed u = 1"
lg5Trail: "Values of w you tried"
sV: "Ship speed v (in units of c)"
sW: "Probe speed relative to the ship, w"
:::

What to try: set both v and w to 0.05: the two lines practically coincide, differing only in the fourth decimal place (at everyday speeds plain adding is plenty accurate). Then set v to 0.6 and drag w from 0 all the way to 1: the orange dashed line crosses u = 1 early on, the cyan line bends over and touches 1 exactly at w = 1. Any v does the same. {#s5hint .hint i18n=text}

::: strings
over: " (faster than light)"
s5readout: "v = {v}c, w = {w}c: simply adding gives {naive}c{over}; relativity gives u = {u}c, {diff}c less than the simple sum."
:::

## Why can’t anything with mass reach the speed of light? {#step5 h2=h5t pre=1}

::: strings
nav5: "Energy"
:::

::: html step5-1
k5: "Energy"
:::

An accelerator keeps adding **kinetic energy** K, the energy of motion, to an electron. Newtonian mechanics says K = ½mv², so speed can grow without limit, and v reaches c at K = 0.255 MeV ([[mechanical-energy#step5|Mechanical energy: kinetic energy grows with the square of speed]]). In relativity the kinetic energy is K = (γ − 1)mc², where mc² is the electron’s **rest energy**, 0.511 MeV (1 MeV is what one electron gains across a million volts). As β → 1, γ → ∞: it would take infinite energy. The plot has kinetic energy K across (log scale, ×10 per grid line) and speed β up: orange dashed is Newton’s prediction, cyan is relativity. In 1964 Bertozzi timed electrons of 0.5–15 MeV over a flight path, and their speeds crept up to light speed along the cyan line instead of shooting past it along the orange one. {#s6e .explain}

::: html step5-2
s6t: "Keep giving an electron energy. Can it be pushed past light speed?"
lg6Cl: "Newton ½mv²"
lg6Rel: "Relativity (γ − 1)mc²"
lg6Limit: "Light speed β = 1"
lg6Now: "Current energy"
sK: "Electron kinetic energy K (MeV, log scale)"
:::

What to try: start at 0.01 MeV and drag right. At first the two lines nearly coincide (under 2% apart). By 0.1 MeV they already differ by more than 10%; at 0.255 MeV Newton’s prediction hits β = 1 and then runs into impossible territory, while the cyan line hugs 1 ever more closely without ever reaching it. {#s6hint .hint i18n=text}

::: strings
s6readout: "K = {K} MeV = {km} mc²: relativity gives β = {br} (γ = {g}); Newton gives β = {bc}{over}. Ten times more energy ({K10} MeV) only takes the relativistic β to {b10}."
:::

## Common questions about special relativity {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

Does the traveller feel time slowing down? {#x9h1 .sub tag=h3 i18n=text}

No. The clocks, heartbeats and thoughts on board all keep the same step, so everything seems normal. The slowing shows only in comparison with someone else’s clocks. {#x9p2 .explain}

I see your clock run slow and you see mine run slow. Is that a contradiction? {#x9h3 .sub tag=h3 i18n=text}

No. To compare two distant clocks you must first agree on “the same moment”, and the two of you do not. You can compare them directly only when you meet again, and by then at least one of you has turned round; see <a href="#step6">the twins</a>. {#x9p4 .explain}

What is the difference between special and general relativity? {#x9h5 .sub tag=h3 i18n=text}

Special relativity covers space and time without gravity. General relativity adds gravity as the curvature of spacetime, and clocks run slower the closer they are to a large mass; see [[what-is-a-black-hole|what a black hole is]] and [[gravitational-lensing|gravitational lensing]]. {#x9p6 .explain}

Where does E = mc² fit in? {#x9h7 .sub tag=h3 i18n=text}

The total energy is γmc². At rest γ = 1, which leaves the rest energy mc²; the extra (γ − 1)mc² is the kinetic energy. The energy released in nuclear reactions comes from a drop in rest energy; see [[how-a-reactor-stays-critical|how a reactor stays critical]]. {#x9p8 .explain}

## Summary {#step7 h2=h7t pre=1}

::: strings
nav7: "Summary"
:::

::: html step7-1
k7: "Summary"
:::

::: html step7-2
s7fin: "<strong>Time dilation</strong>: light speed is constant, so moving clocks run slow by γ = 1/√(1 − β²). <strong>Spacetime diagram</strong>: coordinates depend on the observer, the interval s² does not. <strong>Simultaneity</strong>: the line of “same moment” tilts, so it depends on who is asking. <strong>Length contraction</strong>: the ground says the muon’s clock is slow, the muon says the trip is short, and both get the same number. <strong>Twins</strong>: the one who turns round comes back younger. <strong>Speeds</strong> do not simply add; light speed is the ceiling. <strong>Energy</strong>: the closer to light speed, the dearer each bit of speed, heading to infinity."
gps: "An everyday example: GPS satellites orbit at about 3.87 km/s. By special relativity alone their clocks fall behind ground clocks by about 7 µs a day; weaker gravity up there makes them gain about 45 µs, so in total they run fast by about 38 µs a day (<a class=\"xlink\" href=\"https://www.astronomy.ohio-state.edu/pogge.1/Ast162/Unit5/gps.html\" rel=\"noopener\">Ohio State University</a>; a finer calculation gives 38.6). Uncorrected, the error in the measured distances would grow by about 11 km a day, which is 38.6 µs times the speed of light. How far the position moves depends on whether all the clocks drift alike: a few centimetres if they do, several kilometres after a day if they don’t; see <a href=\"../../../tech/networks/how-gps-finds-you/#ch7\">How Does GPS Work, chapter 7</a>."
formula: "γ = 1 / √(1 − β²)\nx′ = γ(x − β·ct), ct′ = γ(ct − β·x)\nu = (v + w) / (1 + vw/c²)\nK = (γ − 1)mc²"
boundary: "Scope: special relativity deals with inertial observers, and this page uses a single space dimension. The twin’s turn is idealised as instant; the acceleration during the turn does not change the result, because proper time depends only on the world line. The muons have one speed and a 15 km production height, with no energy loss or speed spread. The satellite speed is for a circular orbit of radius 26 560 km; the effect of gravity belongs to general relativity and is only quoted here."
linksTitle: "Where to go next"
lk1: "→ Velocity–time: the position–time graph, ancestor of the spacetime diagram"
lk2: "→ Doppler effect: wave speed doesn’t add the source’s speed; a moving source only changes the wavefront spacing"
lk3: "→ Mechanical energy: at low speed ½mv² still does the job"
lk4: "→ Projectiles and circular motion: how orbit height sets a satellite’s speed"
:::
