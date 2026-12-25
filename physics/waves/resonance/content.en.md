---
lang: en
---

::: strings
pageTitle: Resonance · Push in Time and a Small Force Goes a Long Way
back: ← Knowledge Index
navLabel: Resonance step navigation
tagline: Anyone who has pushed a swing knows the trick: you don’t push hard, you push at the moment it comes back, and it goes higher and higher. This page works that out with a block on a spring: what sets its own rhythm, how friction makes it stop, why the same small push builds a big swing when its rhythm matches the spring’s, and what finally caps that swing.
nav0: 0 Its own beat
nav1: 1 Damping
nav2: 2 Pushing
nav3: 3 The curve
nav4: 4 Energy
nav5: 5 Wrap-up
:::

## Left alone, what rhythm does a block on a spring swing to? {#step0 h2=s0t}

Step 0 · Hands off {#s0k .step-kicker i18n=text}

This step asks: once you let go, how long does one back-and-forth take, and what decides it? A block of mass m sits on a frictionless surface, attached to a spring. The **spring constant** k is the pull needed to stretch the spring by 1 m, in N/m. Pull the block out 10 cm and let go: the spring force −kx always points back to the rest position (x is the displacement from rest), so by Newton’s second law ma = −kx (<a class="xlink" href="../../../physics/mechanics/newton-laws/#step0">→ Newton’s laws, step 0: how force sets acceleration</a>) and the block swings back and forth. The time for one full swing is the **period** T; the number of swings per second is the **frequency** f = 1/T, in Hz. The frequency it swings at with no friction and no push is its **natural frequency** f₀, and it depends only on m and k: T = 2π√(m/k). The curve below comes from a numerical simulation (one step every 0.002 s); the period is measured off the curve and then compared with the formula.<br><br>**Where the period formula comes from**: let the displacement be x = A cos(ω₀t), where A is the amplitude and ω₀ = 2πf₀ is in radians per second. The derivative of cos is −sin and the next one is −cos, and each time a factor ω₀ comes out, so the acceleration is −ω₀²x. Putting that into ma = −kx gives mω₀² = k, so ω₀ = √(k/m). One full turn of 2π radians takes T = 2π/ω₀ = 2π√(m/k). For example, with m = 1 kg and k = 40 N/m, ω₀ = √40 ≈ 6.32 rad/s and T ≈ 6.28 ÷ 6.32 ≈ 0.99 s. {#s0e .explain}

::: html step0-1
s0lgNow: this run’s displacement x(t)
s0lgOld: earlier runs (for comparison)
s0lgCross: moments it crosses 0 going up
mLabel: Block mass m (kg)
kLabel: Spring constant k (N/m)
release: Pull out 10 cm and let go
:::

What to try: press “let go” once; the white dots mark each upward crossing of 0, and the gap between neighbours is one period. Keep k fixed and drag m from 1 kg to 4 kg, then let go again: the grey line is the previous run, and the new curve is visibly slower, with twice the period (4 times m, twice √m). Then keep m and raise k: a stiffer spring swings faster. {#s0hint .hint i18n=text}

::: strings
cSpring: Top view: block and spring (x drawn to scale)
c0b: Displacement x (cm) vs time t (s)
s0readout: m = {m} kg, k = {k} N/m: measured period {Tm} s (mean gap between upward zero crossings on the curve); formula 2π√(m/k) = {Tf} s; natural frequency f₀ = 1/T = {f} Hz.
:::

## How does friction bring the swinging to a stop? {#step1 h2=s1t}

Step 1 · Add friction {#s1k .step-kicker i18n=text}

::: html step1-1
s1wT: Work it out: what fixes γ and ω′
s1wB: <p>The derivatives of x = e^(−γt) cos(ω′t) are<br>velocity v = e^(−γt)·(−γ cos ω′t − ω′ sin ω′t)<br>acceleration a = e^(−γt)·((γ² − ω′²) cos ω′t + 2γω′ sin ω′t)</p><p>Put them into ma = −kx − bv and cancel e^(−γt). For this to hold at every moment, the numbers in front of cos must match, and so must those in front of sin:</p><p>sin: 2mγω′ = bω′, so γ = b/2m.<br>cos: m(γ² − ω′²) = −k + bγ. With b = 2mγ this gives ω′² = k/m − γ².</p><p>At ω′² = 0, k/m = (b/2m)², so b = 2√(mk). For m = 1 kg and k = 40 N/m that is about 12.6 N·s/m.</p>
s1lgX: displacement x(t)
s1lgEnv: decay envelope ±10 cm·e^(−bt/2m)
s1lgPeak: top of each swing
bLabel: Damping coefficient b (N·s/m)
:::

What to try: start at b = 0 and drag right one notch at a time. The curve always hugs the dashed envelope, and the envelope gets steeper; the readout’s “kept per swing” keeps falling. Notice that for b up to 1.6 the period changes by less than 1%: friction mainly shrinks the swing, not its rhythm (with much more friction the swinging does slow down noticeably). At the last two notches (critical and beyond) the curve no longer crosses 0. {#s1hint .hint i18n=text}

::: strings
s1e: This step asks: real oscillations always die out, so how does friction change the motion? Give the block a drag force opposite to its velocity and proportional to it: f = −bv. The **damping coefficient** b is in N·s/m; bigger means stronger drag. m = 1 kg and k = 40 N/m stay fixed (natural frequency about 1.007 Hz). Drag turns mechanical energy into heat all the time, so each swing is smaller than the last, and each swing keeps the same fraction of the one before. The amplitude therefore shrinks along an exponential curve (dashed, 10 cm × e^(−bt/2m)); this is a **damped oscillation**. The ripples beside a corner of a 3D print are a dying vibration of this kind; see <a class="xlink" href="../../../engineering/making/why-3d-prints-fail/#ch8">How 3D Printing Works, chapter 8</a>. A ship pushed over and let go rolls to and fro as well; see <a class="xlink" href="../../../engineering/ships/why-ships-float/#ch5">Why Do Ships Float?, chapter 5</a>. A cartoon tail also swings to and fro, because each part starts a little later; see <a class="xlink" href="../../../arts/film/how-animation-works/#ch6">How Does Animation Work?, chapter 6</a>. Once b reaches 2√(mk) ≈ {bc} N·s/m (**critical damping**) or more, the block never crosses the rest position again; it just creeps back.<br><br>**Where the envelope and the critical value come from**: try x = e^(−γt) cos(ω′t). The first half makes the swing smaller, and γ says how fast; the second half makes it go to and fro, and ω′ is the angular frequency with drag. Putting it into ma = −kx − bv requires γ = b/2m and ω′² = k/m − γ² (the steps are in the closed part below). When ω′² reaches 0 there is no more to-and-fro, and that happens at b = 2√(mk). For example, at b = 0.4 N·s/m, γ = 0.2 per second; one swing takes about 0.99 s, and e^(−0.2 × 0.99) ≈ 82% of the amplitude is left.
c1b: Displacement x (cm) vs time t (s), m = 1 kg, k = 40 N/m
bCritTag: " (critical)"
s1readUnder: b = {b} N·s/m: each swing keeps {rm}% of the previous amplitude (measured between neighbouring tops); the formula e^(−bT/2m) gives {rf}%. The amplitude halves in {th} s.
s1readFree: b = 0: no friction. Each swing keeps {rm}% of the amplitude, and it never stops.
s1readOver: b = {b} N·s/m, at or above the critical {bc}: the block never crosses the rest position (zero crossings: {n}); it only creeps back.
:::

## Push it with a force that goes back and forth. How big does the swing end up? {#step2 h2=s2t}

Step 2 · Push it periodically {#s2k .step-kicker i18n=text}

::: html step2-1
s2lgX: displacement x(t)
s2lgF: push F(t)
s2lgA: steady amplitude ±A from the formula
s2lgOld: previous run (for comparison)
rLabel: Frequency ratio r = Ω/ω₀ (push frequency ÷ natural frequency)
push: Push from rest (50 s at 5× speed)
reset: Stop and clear
:::

What to try: keep r = 0.8 and press once. For the first few seconds the amplitude wobbles (the transient), then it settles against the dashed lines. Now set r = 1.0 and press again: with the same 1 N push the swing builds to about 40 cm, roughly 16 times the static displacement; the grey line is the previous run, so you can compare directly. Then try r = 1.5: pushing too fast, the swing ends up smaller than the static displacement. {#s2hint .hint i18n=text}

::: strings
s2e: This step asks: if you push the spring periodically, how big does the swing settle, and how does that depend on your timing? The push is F = F₀cos(Ωt), with F₀ = 1 N fixed; only its frequency changes. The **frequency ratio** r = Ω/ω₀ says how many times faster than the natural frequency you push, so r = 1 means pushing exactly on its own beat (ω = 2πf is the angular frequency; the ratio is the same as for f). The damping is b = 0.4 N·s/m. The block starts at rest. The first stretch is the **transient**: the block’s own swing and the one the push forces on it are mixed together, and the amplitude wobbles. Friction slowly wears the block’s own part away (every 2m/b = 5 s about 37% of it is left). What remains swings at the push’s frequency with a fixed amplitude: the **steady state** (a forced oscillation). People tapping to a beat are a little like this too: if the two speeds differ too much, they cannot lock together; see <a class="xlink" href="../../../arts/music/why-rhythm-moves-us/#ch7">Rhythm, Time Signatures and Syncopation, chapter 7</a>. For comparison, the same 1 N pressed steadily would stretch the spring by only F₀/k = {xs} cm, the **static displacement**.<br><br>The 37% comes from the envelope of the last step: at t = 2m/b, e^(−bt/2m) = e⁻¹ ≈ 0.37. The static displacement comes from spring force = push: kx = F₀.
c2b: Displacement x (cm) vs time t (s)
s2idle: r = {r}: press “push from rest” to run the simulation.
s2run: r = {r}: simulated {t}/50 s.
s2done: r = {r}: largest displacement over the last 3 push cycles {Am} cm (measured); formula steady amplitude A = {Af} cm; that is {ratio} times the static displacement of {xs} cm. {old}
s2old: The grey line is the previous run, r = {r}, steady amplitude {A} cm.
:::

## As the push frequency changes, how does the steady amplitude change, and what does friction do to it? {#step3 h2=s3t}

Step 3 · The resonance curve {#s3k .step-kicker i18n=text}

This step asks: join up the steady amplitude for every frequency ratio r; what shape do you get? That line is the **resonance curve** (**steady amplitude**: the amplitude once the transient has died away). In theory A = F₀ / √((k − mΩ²)² + (bΩ)²). For r well below 1 you push slowly and the swing is close to the static displacement, 2.5 cm. For r well above 1 you push too fast, the block can’t keep up, and the swing shrinks toward 0. Near r = 1, k − mΩ² is almost 0, only the friction term is left in the denominator, and the amplitude shoots up: that is **resonance**. The peak is roughly Q times the static displacement, where Q = mω₀/b is the **quality factor**: less friction, bigger Q, a taller and narrower peak. Every dot is an amplitude measured after running the simulation into its steady state; the curve is the formula. Bays have a rhythm of their own as well, which is how the Bay of Fundy gets its huge tides; see <a class="xlink" href="../../../earth/astronomy/what-causes-tides/#ch7">What Causes Tides, chapter 7</a>. So do buildings; for which ones an earthquake shakes hardest, see <a class="xlink" href="../../../engineering/structures/how-buildings-survive-earthquakes/#ch2">How Do Buildings Withstand Earthquakes?, chapter 2</a>. Planets have resonances too, and one of them keeps Pluto clear of Neptune; see <a class="xlink" href="../../../earth/astronomy/how-the-solar-system-formed/#ch6">How Did the Solar System Form?, chapter 6</a>.<br><br>**Where the root comes from**: Ω is the angular frequency of the push (rad/s), Ω = r·ω₀. A to-and-fro motion of amplitude A and angular frequency Ω has a largest speed of ΩA and a largest acceleration of Ω²A. The push has to deal with two things at once. One goes with the displacement: the spring pulls back with kA, while the to-and-fro acceleration needs mΩ²A; what is left is (k − mΩ²)A. The other goes with the velocity: the drag bΩA. When the displacement is largest the velocity is 0, and the other way round, so the two are a quarter of a cycle apart. They can’t simply be added; they combine like the two short sides of a right-angled triangle: F₀² = ((k − mΩ²)A)² + (bΩA)². Solve for A and you have the formula above.<br>**With numbers** (m = 1 kg, k = 40 N/m, b = 0.4 N·s/m, F₀ = 1 N): at r = 0.8, Ω ≈ 5.06 rad/s, k − mΩ² = 40 − 25.6 = 14.4 and bΩ ≈ 2.02. Together √(14.4² + 2.02²) ≈ 14.5 N/m, so A = 1 ÷ 14.5 ≈ 0.069 m = 6.9 cm. At r = 1, Ω ≈ 6.32 rad/s, the first part is 0 and only bΩ ≈ 2.53 is left: A = 1 ÷ 2.53 ≈ 0.395 m = 39.5 cm. {#s3e .explain}

::: html step3-1
s3wT: Work it out: how high the peak is, how wide, and where
s3wB: <p>**The height is Q times**. At r = 1, A = F₀/(bω₀). Dividing by the static displacement F₀/k gives k/(bω₀); since k = mω₀², this is mω₀/b, which is Q. For b = 0.4, Q ≈ 6.32 ÷ 0.4 ≈ 15.8.</p><p>**The width is about 1/Q**. The amplitude is down to 1/√2 ≈ 0.71 of the peak where the two parts under the root are equally large. Near r = 1, k − mΩ² = k(1 − r²) ≈ 2k(1 − r). Setting this equal to bω₀ gives 1 − r ≈ bω₀/2k = 1/(2Q). There is that much on each side of the peak, 1/Q together. For b = 0.4 that is about 0.063.</p><p>**The position**. The amplitude is largest where the denominator is smallest. With u = Ω², the root contains (k − mu)² + b²u. Setting its derivative with respect to u to 0 gives −2m(k − mu) + b² = 0, so u = k/m − b²/2m². Divide by ω₀² = k/m: r² = 1 − b²/2mk. For b = 0.4, r ≈ 0.999; for b = 1.6, r ≈ 0.984.</p>
bChoose: Damping b:
sweep: Sweep r from 0.2 to 2.0
clearDots: Clear measured dots
:::

What to try: keep b = 0.4 and drag r or press sweep; each r leaves a measured dot, and the dots land on the curve. Then switch to b = 0.2 and sweep again: the peak doubles in height and halves in width. Switch to b = 1.6: a low, broad peak whose top also slides a little to the left. Far from the peak (r < 0.5 or r > 1.5) the curves almost coincide: there friction hardly matters, and the swing is set by the spring (pushing slowly) or by inertia (pushing fast). {#s3hint .hint i18n=text}

::: strings
c3: Steady amplitude A (cm) vs frequency ratio r
s3lgCurve: formula curves (bold = current b)
s3lgDot: simulated (colour = b)
s3readout: {prog}b = {b} N·s/m, r = {r}: steady amplitude measured {Am} cm · formula {Af} cm. This curve peaks at r = {pr} with {pA} cm, {ratio} times the 2.5 cm static displacement; Q = mω₀/b = {Q}. Peak width Δr = {dr} (the stretch where the amplitude is at least 0.71 of the peak), close to 1/Q = {iq}.
s3progress: "sweep {c}/{N} · "
:::

## Why does the same 1 N push build a big swing when it is on the beat? {#step4 h2=s4t}

Step 4 · The energy books {#s4k .step-kicker i18n=text}

This step asks: over one cycle, does the push only feed energy in, or does it take some back too? The push delivers **power** P = F·v (force times velocity, in W, i.e. J/s). When force and velocity point the same way, P > 0 and the push is feeding the block energy; when they point opposite ways, P < 0 and the push is taking energy back. The “push F and velocity v” chart shows F and v over one steady cycle (each scaled to ±1 by its own maximum); the “power of the push” chart shows P, with green area for positive work and pink for negative. In the steady state, the net work done by the push over a cycle exactly equals the energy friction burns (friction’s power is bv²). The **phase lag** φ says how far the displacement trails the push, with one whole cycle counted as 360°. b = 0.4 N·s/m.<br><br>**Where P = F·v comes from**: work is force times distance; divide by the time taken and the distance becomes a speed. The drag bv times the speed v is bv². {#s4e .explain}

::: html step4-1
s4lgF: push F (÷ 1 N)
s4lgV: velocity v (÷ its maximum)
s4lgPos: positive work: energy in
s4lgNeg: negative work: energy taken back
:::

What to try: drag r to 0.5. On the “push F and velocity v” chart the peaks are about a quarter cycle apart; on the “power of the push” chart the green and pink areas are almost equal, so the net work and the swing are both small. Drag slowly to 1.0: the peaks of F and v line up, the pink disappears, the push is feeding energy in at every instant, and φ is exactly 90°. Drag on to 1.5 and large pink areas come back. Why does the swing stop growing at some size instead of forever? The energy fed in per cycle grows roughly in proportion to the amplitude A, while the energy friction burns grows as A²; A grows until the two are equal. {#s4hint .hint i18n=text}

::: strings
c4a: Push F and velocity v over one cycle (each scaled to ±1)
c4b: Power of the push P = F·v (W)
s4readout: r = {r}: this cycle the push does {Wp} J of positive work and {Wn} J of negative work, {W} J net; friction burns {Wd} J (the same); steady amplitude {A} cm; the displacement trails the push by φ = {phi}°.
:::

## Resonance: push on the natural beat and energy only flows in {#step5 h2=s5t}

Step 5 · Wrap-up {#s5k .step-kicker i18n=text}

::: html step5-1
s5fin: The thread, step by step. **Step 0**: the spring has its own natural frequency, T = 2π√(m/k), set only by the mass and the spring constant. **Step 1**: friction shrinks each swing by the same fraction and, while it is light, barely changes the rhythm; beyond critical damping there is no swinging at all. **Step 2**: under a periodic push there is a transient first, and once friction has worn it away a steady swing at the push’s frequency remains. **Step 3**: the steady swing is largest when the push frequency is near the natural frequency, about Q times the static displacement, and less friction means a taller, narrower peak. **Step 4**: at resonance push and velocity always point the same way, so the push only feeds energy in; the swing grows until what goes in equals what friction burns.
formula: "T = 2π√(m/k)\nA = F₀ / √((k − mΩ²)² + (bΩ)²)\nQ = mω₀ / b ≈ peak ÷ static displacement"
boundary: Scope: this page uses one block, a linear spring (force proportional to stretch) and drag proportional to velocity. Real bridges, buildings and instruments have many natural frequencies, and springs stop being linear at large amplitudes, where these formulas are only approximate. The peak position r = √(1 − b²/2mk) is close to 1 only for light damping. Steps 1–4 use m = 1 kg and k = 40 N/m; steps 2–4 use F₀ = 1 N. The animations are sped up (5× in step 2), and the simulation step is 0.002 s.
quiz: Cut the damping coefficient from 0.4 N·s/m to 0.2 N·s/m and keep everything else. How many times taller is the resonance peak?
quizA: about 1.4 times (√2)
quizB: about 2 times
quizC: about 4 times
check: Check
linksTitle: Where to go next
lk1: → Standing waves, step 4: a string has a whole ladder of natural frequencies, and the one you push on sets its shape
lk2: → Frequency response, step 5: the same resonance curve in circuits and signals is a band-pass, and Q is read off the bandwidth
lk3: → Newton’s laws, step 0: how force sets acceleration; every step of this page’s simulation uses it
lk4: → Interference, step 3: when two overlapping waves strengthen each other
:::

::: strings
correct: Right. At resonance k − mΩ² is almost 0, so the amplitude is about F₀/(bω₀), inversely proportional to b. From the formula, the ratio of the peak heights is {ratio}. Go back to step 3 and sweep with b = 0.2 to see it.
wrong: Think again: at resonance only the friction term bΩ is left in the denominator. Halve b, and what happens to the denominator? You can go back to step 3 and compare the peaks for b = 0.4 and b = 0.2.
:::
