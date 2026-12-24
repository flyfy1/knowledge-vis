---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Lorentz force steps"
pageTitle: "Magnetic Force on a Moving Charge"
tagline: "A charged particle flies into a magnetic field. The field pushes on it, yet its speed does not change; it just keeps turning. Three formulas tell you which way the force points, how big the circle is and how long a lap takes, and they are enough to weigh atoms and build accelerators."
foot: "Magnetic Force · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Magnetic Force on a Moving Charge: F = qvB and r = mv/qB"
category: "Physics & Circuits"
stage: "Senior High"
langLabel: "Language"
c0a: "The particle, its velocity v and the Lorentz force F"
c1a: "Path (equal-scale axes)"
c1b: "Kinetic energy ½mv² over time"
c3a: "Paths of the three particles (equal-scale axes)"
c3b: "Laps the velocity has turned through, over time"
c4a: "Ion source → acceleration → slit → half circle in the field → plate (cm)"
c4b: "Landing spots magnified (mm, centred on the ²¹Ne spot)"
st_extracted: "Extracted: reached R after {n} crossings and {t} μs, with {e} MeV."
st_stalled: "Out of step: the phase slips a little each time, so the proton is sped up, then slowed down, and is brought to rest at crossing {n}; the highest energy on the way was {peak} MeV."
st_limit: "Still short of R after {n} crossings; highest energy {peak} MeV."
:::

## What is the magnetic force on a moving charge, and which way does it point? {#step0 h2=h0t pre=1}

::: strings
nav0: "Direction"
:::

::: html step0-1
k0: "Direction"
:::

A magnetic field pushes a moving charge with the force **F = qvB·sinθ**, where θ is the angle between the velocity and the field; when they are perpendicular, F = qvB (<a class="xlink" href="https://openstax.org/books/university-physics-volume-2/pages/11-2-magnetic-fields-and-lines" rel="noopener">OpenStax</a>). The right-hand rule gives the direction, which is always perpendicular to both the velocity and the field. A charge at rest, or one moving along the field, feels no magnetic force. {#x0p1 .explain}

**Worked example:** a proton enters a 0.50 T field at right angles at 1.0 × 10⁶ m/s: F = 1.60 × 10⁻¹⁹ × 1.0 × 10⁶ × 0.50 = **8.0 × 10⁻¹⁴ N**. {#x0p2 .explain}

Turn the velocity and watch the force {#x0h3 .sub tag=h3 i18n=text}

A **magnetic field** is described by its strength B (in tesla, T). In every diagram on this page B points straight through the screen: × means into the screen, · means out of it ([[magnets#step2|Magnets: iron filings make the field visible]]). The push of a magnetic field on a moving charge is the **Lorentz force**. When the velocity v is perpendicular to B its size is F = qvB, where q is the charge. For the direction, use the **right-hand rule**: point your fingers along v, curl them toward B, and your thumb gives F for a positive charge; for a negative charge the force is reversed. Teaching units here: v = 1, while |q| and B can be changed; the longer the force arrow, the larger the force. {#s0e .explain}

::: html step0-2
s0t: "A charge moves through a magnetic field. Which way does the field push it?"
lgV: "velocity v"
lgF: "Lorentz force F"
lgB: "field B (× into the screen, · out)"
ang0: "Velocity direction (degrees, counter-clockwise from right)"
qs0: "Charge size |q|"
lblB0: "Field B"
qPos: "Positive charge +q"
qNeg: "Negative charge −q"
bIn: "B into the screen ×"
bOut: "B out of the screen ·"
:::

What to try: first drag only the velocity direction. The orange force arrow turns with it and stays at a right angle to the cyan velocity arrow. Then switch only to “Negative charge”: the force flips. Switch back to positive and flip B instead: the force flips again. Flip both the charge and B and the force points the original way. Last, change the sizes: double the charge or the field and the force doubles; with charge 0, a neutral particle, there is no force. {#s0hint .hint i18n=text}

::: strings
cw: "clockwise"
ccw: "counter-clockwise"
s0readout: "v points at {va}°, F at {fa}°: F is v turned 90° {dir}, and the angle between them is {ang}°. Size F = |q|vB = {q} × 1 × {B} = {F}."
s0zero: "|q| = 0: the particle carries no charge, F = |q|vB = 0 × 1 × {B} = 0, so the field does not push it."
:::

## Why does the magnetic force do no work? {#step6 h2=h6t pre=1}

::: strings
nav6: "No work"
:::

::: html step6-1
k6: "No work"
:::

Because it is always perpendicular to the velocity. It has no part along the motion, so it can change the direction of travel but not the speed. {#x6p1 .explain}

A force raises an object’s kinetic energy by doing **work**: in a short time Δt the work is F v cos φ Δt, where φ is the angle between force and velocity. The Lorentz force is always at 90° to the velocity, and cos 90° = 0, so it does no work at all. Kinetic energy ½mv² stays fixed, and so does the speed; only the direction changes. For contrast, switch to an **electric force** qE of fixed direction ([[electric-fields#step4|Electric fields: release a charge and the field accelerates it]]). It does not turn with the velocity, its angle to the velocity is below 90°, it keeps doing positive work, and the particle goes faster and faster. Both runs start at the same point with the same velocity (to the right, speed 1). Teaching units: m = 1, q = +1, B = 1 (into the screen), E = 0.2 (upward). The work is a numerical integral of F·v over time, not a formula. {#s1e .explain}

::: html step6-2
s1t: "The Lorentz force never lets go. Does the particle keep speeding up?"
s1lgB: "path and kinetic energy in the magnetic field"
s1lgE: "path and kinetic energy in the electric field (contrast)"
t1: "Elapsed time t"
fieldB: "Magnetic field B"
fieldE: "Electric field E (contrast)"
play1: "Play from t = 0"
:::

What to try: choose “Magnetic field” and play. The particle draws a circle and the cyan kinetic-energy line below stays flat. Then choose “Electric field” and play: the path bends into a parabola and the pink energy line climbs. Watch the angle in the readout: always 90° in the magnetic field, starting at 90° and shrinking in the electric field. Both traces stay on the chart for comparison. {#s1hint .hint i18n=text}

::: strings
s1lgF: "arrow: force on the particle (magnetic or electric, as chosen)"
s1lgV: "arrow: velocity v"
s1readout: "{field}, t = {t}: speed {v}, kinetic energy {ke}; angle between force and velocity {ang}°; work done by the force so far {w} (change in kinetic energy {dke})."
s1nameB: "Magnetic field"
s1nameE: "Electric field"
:::

## How do you find the radius of a charged particle’s circle? {#step1 h2=h1t pre=1}

::: strings
nav1: "Radius"
:::

::: html step1-1
k1: "Radius"
:::

Use **r = mv/(qB)** (<a class="xlink" href="https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field" rel="noopener">OpenStax</a>). **Worked example:** for the proton above, r = 1.673 × 10⁻²⁷ × 1.0 × 10⁶ ÷ (1.602 × 10⁻¹⁹ × 0.50) ≈ 0.021 m = **2.1 cm**. {#x1p1 .explain}

::: html step1-2
x1t2r0a: "Particle"
x1t2r0b: "Charge"
x1t2r0c: "Force F"
x1t2r0d: "Radius r"
x1t2r0e: "Period T"
x1t2r1a: "Electron"
x1t2r2a: "Proton"
x1t2r3a: "Deuteron"
x1t2r4a: "Alpha particle"
:::

Every particle here enters a 0.50 T field at right angles at 1.0 × 10⁶ m/s. What sets the radius and the period is the ratio of mass to charge, m/q: a deuteron and an alpha particle have almost the same ratio, so their circles are nearly equal. The electron is negative and circles the other way. The period T is the time for one lap; the <a href="#step2">next section</a> explains it. {#x1p3 .explain}

With constant speed and a force always perpendicular to the velocity, the particle is in **uniform circular motion**, which needs a force of size mv²/r pointing at the centre (the **centripetal force**; [[projectile-circular#step3|Projectiles and circular motion: how large the centripetal acceleration is]]). Here the Lorentz force qvB supplies it. Set the two equal: qvB = mv²/r, so **r = mv/(qB)**. Faster means a bigger circle, because the force needed to turn grows as v² while the Lorentz force only grows as v; a stronger B or a larger charge means a smaller circle; more mass means harder to turn. The page does not draw the formula’s circle. It pushes the particle around a full lap by numerical integration (RK4, step 0.002), takes the largest distance from the start point (a diameter) and halves it: that is the **measured radius**, compared with the formula. Teaching units, q = +1, B into the screen. {#s2e .explain}

::: html step1-3
c2a: "Path (equal-scale axes, start at the origin)"
c2b: "Measured radius against mv/(qB)"
s2lgNow: "current path"
s2lgOld: "paths tried before"
s2lgLine: "r = mv/(qB)"
s2lgPts: "measured radius"
v2: "Speed v"
B2: "Field B"
m2: "Mass m"
play2: "Go once around"
clearRec: "Clear record"
:::

What to try: move one slider at a time. Drag only v from 1 to 2: the diameter doubles, with the old circle left in grey. Drag only B from 1 to 2: the circle shrinks to half. Drag only m from 1 to 2: the circle doubles. Each setting adds a white dot to the “measured radius against mv/(qB)” chart, and every dot lands on the same line of slope 1: the measured radius is mv/(qB). {#s2hint .hint i18n=text}

::: strings
s2readout: "v = {v}, B = {B}, m = {m}: formula r = mv/(qB) = {rf}; measured by numerical integration r = {rm} (difference {dev}). Settings recorded: {n}."
:::

## How long does one lap take? Does it depend on speed? {#step2 h2=h2t pre=1}

::: strings
nav2: "Period"
:::

::: html step2-1
k2: "Period"
:::

**T = 2πm/(qB)**, whatever the speed. The proton above takes about **131 nanoseconds** per lap, and at twice the speed it still takes 131 nanoseconds, on a circle twice as big. {#x2p1 .explain}

The **period** T is the time for one full lap. Intuition says the fast particle has a bigger circle and a longer road, so it might come back later. Work it out: T = circumference ÷ speed = 2πr/v = 2π·(mv/qB)/v = **2πm/(qB)**. The speed cancels: the circumference grows in step with the speed. The page launches three particles (q = +1, speeds 0.5, 1 and 1.5) at the same moment from the origin in the same direction, so their circles touch at the start and differ in size. The bottom chart shows how many laps each particle’s velocity direction has turned through (angle turned ÷ 360°) over time, measured by numerical integration. T depends only on m, q and B; this stops being true only near the speed of light (see <a href="#step7">the cyclotron</a>). {#s3e .explain}

::: html step2-2
s3t: "A faster particle runs a bigger circle. Does its lap take longer?"
s3lg1: "v = 0.5"
s3lg2: "v = 1"
s3lg3: "v = 1.5"
s3lgT: "whole multiples of the formula period T"
B3: "Field B"
m3: "Mass m (same for all three)"
t3: "Elapsed time t"
play3: "Play two laps from t = 0"
:::

What to try: press play and watch the three velocity arrows. At every moment they are parallel, so all three have turned through the same angle, and at each whole period all three are back at the origin together. The three lines below lie exactly on top of one another. Double B: the lines steepen together and the period halves. Double m: the period doubles. {#s3hint .hint i18n=text}

::: strings
s3readout: "B = {B}, m = {m}: radii {r1}, {r2}, {r3}; formula T = 2πm/(qB) = {T}.\nMeasured by numerical integration, the three take {T1}, {T2}, {T3} to turn a full lap. At t = {t} all three have turned through {laps} laps."
:::

## Velocity selector: why does only v = E/B go straight? {#step4 h2=h4t pre=1}

::: strings
nav4: "Selector"
:::

::: html step4-1
k4: "Selector"
:::

Add an electric field so that the electric force opposes the magnetic one. When they balance, qE = qvB and the particle goes straight, so **v = E/B** (<a class="xlink" href="https://openstax.org/books/university-physics-volume-2/pages/11-7-applications-of-magnetic-forces-and-fields" rel="noopener">OpenStax</a>), whatever its charge and mass. Too fast and the magnetic force wins; too slow and the electric force wins. Either way the particle bends to one side and is stopped by a barrier. {#x4p1 .explain}

**Worked example:** with E = 2.0 × 10⁴ V/m and B = 0.050 T, the speed that passes is 2.0 × 10⁴ ÷ 0.050 = **4.0 × 10⁵ m/s**. {#x4p2 .explain}

::: html step4-2
s6sel: "Path in crossed fields (entering from the left)"
s6lgPath: "path of the particle"
s6lgB: "magnetic force qvB at the start"
s6lgE: "electric force qE at the start"
v6: "Speed v"
E6: "Electric field E"
:::

Set v to the E/B in the readout and the path becomes straight. Go above and below it to see which way the particle bends, then change E and watch the passing speed move. Off balance, the particle circles and drifts at the same time, along a curve called a cycloid. In the figure q = 1, m = 1, B = 1 (into the screen) and the electric field points down. {#x4p3 .explain}

::: strings
selOk: "the forces balance and it goes straight"
selHigh: "too fast, the magnetic force is larger and it first bends up"
selLow: "too slow, the electric force is larger and it first bends down"
selRead: "The speed that passes straight is E/B = {vs}. Now v = {v}: {kind}. On the way it strays up to {d} from the straight line."
:::

## How does a mass spectrometer weigh atoms? {#step3 h2=h3t pre=1}

::: strings
nav3: "Mass spectrometer"
:::

::: html step3-1
k3: "Mass spectrometer"
:::

Ions with the same energy travel half a circle in a magnetic field. Heavier ones land farther away, so the landing point gives the mass. {#x3p1 .explain}

**Isotopes** of one element have the same number of protons and different numbers of neutrons, so their masses differ ([[atomic-structure#step1|Atomic structure: the proton count fixes the element; neutrons only change the mass]]). A **mass spectrometer** first accelerates positive ions carrying one elementary charge e = 1.602 × 10⁻¹⁹ C from rest through a voltage U. The electric work eU all becomes kinetic energy, eU = ½mv², so v = √(2eU/m). Each ion then passes a slit into a uniform field B at right angles, follows half a circle and strikes a detector plate level with the slit, a distance **x = 2r = (2/B)·√(2mU/e)** from the slit. Heavier ions land farther out, with x proportional to √m; turned around, the landing point gives the mass: m = eB²x²/(8U). The ions here are the three isotopes of neon, ²⁰Ne, ²¹Ne and ²²Ne (real masses, SI units, ignoring the missing electron’s mass). The top drawing is the apparatus at a fixed scale, ruled in centimetres; the bottom strip magnifies the landing spots, ruled in millimetres. {#s4e .explain}

::: html step3-2
s4t: "Isotopes behave almost alike in chemistry. How do you separate and weigh them?"
iso20: "²⁰Ne (19.992 u)"
iso21: "²¹Ne (20.994 u)"
iso22: "²²Ne (21.991 u)"
U4: "Accelerating voltage U (V)"
B4: "Field B (T)"
:::

What to try: first change only U. All the half circles grow together, and so do the gaps between the three spots below (everything scales as √U). Then change only B: all the half circles shrink together (as 1/B). Whatever you do, the gap between the two isotopes stays about 4.9% of the landing distance: the ratio is fixed by the mass ratio through √(21.991/19.992), and U and B only zoom the whole picture in or out. {#s4hint .hint i18n=text}

::: strings
s4readout: "Landing distance x: ²⁰Ne {x0} cm, ²¹Ne {x1} cm, ²²Ne {x2} cm; ²⁰Ne and ²²Ne land {dx} mm apart ({rel} of x).\n²⁰Ne enters the field at {v0} km/s. Working back from the ²²Ne spot: m = eB²x²/(8U) = {mr} u."
:::

## How does a cyclotron turn tens of kilovolts into over ten million eV? {#step7 h2=h7t pre=1}

::: strings
nav7: "Cyclotron"
:::

::: html step7-1
k7: "Cyclotron"
:::

It sends the proton through the same voltage again and again. The magnetic field brings it back every half turn, and half a turn takes the same time at any speed, so a voltage of fixed frequency is always in step. Machines of this kind reach about 30 MeV; beyond that relativity puts them out of step (<a class="xlink" href="https://openstax.org/books/university-physics-volume-2/pages/11-7-applications-of-magnetic-forces-and-fields" rel="noopener">OpenStax</a>). {#x7p1 .explain}

This is where “<a href="#step2">the period does not depend on speed</a>” pays off. A **cyclotron** puts two hollow D-shaped metal boxes (“dees”) in a uniform magnetic field, with a narrow gap between them and an alternating voltage U across the gap. Each time a proton crosses the gap the electric field gives it energy eU; inside a dee the magnetic field carries it half a turn back to the gap. Half a turn takes T/2 = πm/(eB), independent of speed, so if the voltage alternates at the **cyclotron frequency** f_c = eB/(2πm), the voltage has just reversed every time the proton returns, and every crossing speeds it up. As the energy grows the radius r = √(2mE_k)/(eB) grows with it; at the dee edge R the proton is extracted with the maximum kinetic energy **E_max = e²B²R²/(2m)**, which does not depend on U: U only decides how many crossings it takes. One **electronvolt** (eV) is the energy an elementary charge gains through 1 V; 1 MeV = 1.602 × 10⁻¹³ J. The page keeps the books crossing by crossing: R = 0.5 m, protons, a very thin gap with no transit time, no relativity. δ is how far, in percent, the voltage frequency sits above the cyclotron frequency: with δ ≠ 0 each arrival at the gap is a little off the voltage peak, and the offset builds up crossing after crossing. {#s5e .explain}

::: html step7-2
c5a: "The dees and the proton’s path (equal scale)"
c5b: "Kinetic energy (MeV) over time (μs)"
s5lgPath: "this run’s path and energy"
s5lgPrev: "energy curve of the previous setting"
s5lgMax: "extraction energy E_max"
B5: "Field B (T)"
U5: "Gap voltage U (kV)"
d5: "Frequency offset δ (%)"
play5: "Play the acceleration"
end5: "Jump to the result"
:::

What to try: play with δ = 0 first. The path spirals outward lap by lap and the energy in the “kinetic energy over time” chart climbs in a straight line, stopping at E_max. Double U: half the crossings, the same E_max. Raise B: E_max grows as B². Then drag δ to 0.5%: the energy rises and falls again, and the proton stops before reaching the edge (the grey line is the previous run, kept for comparison). The last sentence of the readout gives the size of the relativistic correction: at the default settings the period has stretched by about 1.3% by extraction, nearly 10 times the allowed offset (about 0.13%). That is the main reason a plain cyclotron struggles to push protons higher (later isochronous cyclotrons compensate by letting B rise slightly with radius). {#s5hint .hint i18n=text}

::: strings
correct: "Right. T = 2πm/(qB): double the mass, double the period, half the cyclotron frequency. Keeping the books with the cyclotron’s default settings above, a deuteron is sped up at one crossing and slowed down at the next, and never gets past {peak} MeV (one crossing’s worth, eU). To accelerate deuterons, halve the frequency or double B."
wrong: "Look again: which quantity ignores speed but depends on mass? With twice the mass, which way does the voltage point when the deuteron gets back to the gap?"
s5progress: "Playing: crossing {k}/{n}, {e} MeV."
s5readout: "f_c = {fc} MHz, gap voltage at {frf} MHz (δ = {d}%). {status}\nE_max = e²B²R²/(2m) = {emax} MeV; in step it takes {need} crossings. With these settings |δ| must stay within about {tol}% for extraction. By relativity a proton of {emax} MeV is {g}% heavier, and its cyclotron period is {g}% longer."
:::

## Common questions about the magnetic force {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

Left hand or right hand? {#x8h1 .sub tag=h3 i18n=text}

English-language textbooks mostly use the right hand for a moving charge: fingers along v, curl toward B, thumb along F. Fleming’s left-hand rule, taught for motors, and the left-hand rule in Chinese textbooks give the same direction. Whichever you use, reverse the answer for a negative charge. {#x8p2 .explain}

Is the force on a wire the same thing? {#x8h3 .sub tag=h3 i18n=text}

Yes. The forces on all the moving charges in the wire add up to F = BIL·sinθ, which is what turns an electric motor; see [[how-an-engine-moves-a-car#ch5|how engines and electric motors work]]. The reverse, a wire moving through a field and producing a voltage, is [[electromagnetic-induction#step1|electromagnetic induction]]. {#x8p4 .explain}

What if the velocity is not perpendicular to the field? {#x8h5 .sub tag=h3 i18n=text}

It follows a helix: the part of the velocity across the field makes it circle, and the part along the field carries it steadily forward. Some charged particles spiral along the Earth’s field lines into the upper atmosphere this way and cause auroras (<a class="xlink" href="https://openstax.org/books/university-physics-volume-2/pages/11-3-motion-of-a-charged-particle-in-a-magnetic-field" rel="noopener">OpenStax</a>). In the bright auroras of the night, though, most of the electrons come from the magnetic tail that the solar wind pulls out behind the Earth, not straight from the Sun ([[what-causes-the-northern-lights#ch4|why they don't stream straight in]]). {#x8p6 .explain}

How does the magnetic force differ from the electric force? {#x8h7 .sub tag=h3 i18n=text}

The electric force qE also acts on a charge at rest, points along the field and can speed a particle up. The magnetic force acts only on moving charges, points across the velocity and leaves the speed alone. Many books use “Lorentz force” for the sum of the two, q(E + v × B). See [[electric-fields#step4|electric fields]]. {#x8p8 .explain}

A proton and an alpha particle enter the same field at the same speed. Whose circle is larger? {#x8h9 .sub tag=h3 i18n=text}

The alpha particle’s, about twice as large. The radius is r = mv/(qB), so with the same v and B only the ratio m/q matters: an alpha particle has about 4 times the mass and 2 times the charge of a proton, and 4 ÷ 2 = 2. The size of a track therefore measures m/q, not mass or charge alone. {#x8p10 .explain}

## Summary, formulas and a self-check {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "<strong>Direction</strong>: the force F = qvB, with its direction from the right-hand rule, is always perpendicular to the velocity. <strong>No work</strong>: being perpendicular, it leaves the speed alone and changes only the direction. <strong>Radius</strong>: it serves as the centripetal force, qvB = mv²/r, so r = mv/(qB). <strong>Period</strong>: T = 2πm/(qB) does not depend on speed. <strong>Velocity selector</strong>: add an electric field and only particles with v = E/B go straight. <strong>Mass spectrometer</strong>: ions given the same energy have radii proportional to √m, so the landing point gives the mass. <strong>Cyclotron</strong>: because the period ignores speed, a fixed-frequency voltage can boost a proton over and over; the top energy is set by B and the dee radius."
formula: "F = qvB (v ⊥ B)\nr = mv/(qB)\nT = 2πm/(qB)\nv = E/B (velocity selector)"
boundary: "Scope: this page follows a single charged particle in a uniform magnetic field with its velocity perpendicular to B. If the velocity has a part along B, the force only cares about the perpendicular part, F = qvB·sinθ, and the particle drifts steadily along B while it circles: a helix. Gravity, radiation and interactions between particles are ignored. The figures on direction, work, radius, period and the velocity selector use teaching units; the mass spectrometer and the cyclotron use SI units. The cyclotron is treated non-relativistically, with the size of the relativistic correction shown only for comparison; real machines also deal with gap transit time, field edges and beam focusing."
quizPrompt: "Think: a cyclotron is tuned for protons (B and the frequency stay as they are). Put deuterons in instead (same charge as a proton, about twice the mass). What happens?"
quizA: "They still reach the dee edge, just with half the final energy"
quizB: "Their period doubles, they fall out of step with the voltage and barely get going"
quizC: "Deuterons are heavier, so they accelerate faster"
check: "Check"
linksTitle: "Where to go next"
lk1: "→ Projectiles and circular motion: how large the centripetal acceleration is"
lk2: "→ Electric fields: how an electric force accelerates a charge"
lk3: "→ Electromagnetic induction: changing magnetic flux makes a voltage"
lk4: "→ Special relativity: energy and the speed of light, why fast things are hard to speed up"
:::
