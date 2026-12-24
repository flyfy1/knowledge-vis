---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Doppler effect steps"
pageTitle: "The Doppler Effect"
tagline: "An ambulance siren sounds high as it comes and low once it has passed, yet the speaker on the roof never changes its note. Count how many wave crests reach your ear each second and every plus and minus in the formula makes sense. The same count lets an echo measure speed."
foot: "Doppler Effect · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Doppler Effect: Formula, Examples and Why Sirens Drop"
category: "Physics & Circuits"
stage: "Senior High"
langLabel: "Language"
c0a: "Top view: circles are crests; L is you"
c0b: "When crests reach you (ms)"
c1a: "Top view: source drives right"
c1b: "When crests reach A (ms)"
c1c: "When crests reach B (ms)"
c2top: "Source drives at s toward still you"
c2bot: "Still source, you run at s toward it"
c2strip: "When crests reach you (ms)"
c3a: "Top view: car now vs. where the sound left it"
c3b: "Heard frequency (Hz) vs time t (s)"
c4b: "Sensor: crests sent (µs)"
c4c: "Sensor: echo crests received (µs)"
:::

## What is the Doppler effect? {#step0 h2=h0t pre=1}

::: strings
nav0: "What it is"
:::

::: html step0-1
k0: "What it is"
:::

The **Doppler effect** is a change in the frequency you observe because the source or the observer is moving (<a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect" rel="noopener">OpenStax</a>). **Moving closer raises it; moving apart lowers it.** The source itself has not changed. What changes is how many wave crests, the points where the air is squeezed most, reach you each second. Light and other waves do it too. {#x0p1 .explain}

**Example:** an ambulance drives at 20 m/s (72 km/h) with a 700 Hz siren; sound travels at 340 m/s. Coming towards you it sounds at 700 × 340 ÷ (340 − 20) ≈ **744 Hz**, going away at 700 × 340 ÷ (340 + 20) ≈ **661 Hz**, about a whole tone lower. {#x0p2 .explain}

Start with a source at rest: count the crests {#x0h3 .sub tag=h3 i18n=text}

A still loudspeaker plays a note of frequency f, and you stand 3 m away. Sound is a pattern of squeezed and stretched air spreading outward; the most squeezed part of each layer is a **crest**, and each circle in the picture is where one crest has got to. The **frequency** f is how many crests the source sends out per second (in Hz), and the time between two of them is the **period** T = 1/f. Once released, every crest runs outward through the air at the **speed of sound**, c ≈ 340 m/s, so neighbouring circles are one **wavelength** apart: λ = c·T = c/f ([[sound-waves#step1|Sound is a wave: one period on the scope, one wavelength on the floor]]). The pitch you hear is set by how many crests reach your ear each second. {#s0e .explain}

::: html step0-2
s0t: "With the source standing still, how many crests reach your ear each second?"
s0lgSrc: "source"
s0lgRing: "crest"
s0lgL: "L: you (still, 3 m away)"
s0lgTick: "one crest arrives"
fSlider: "Source frequency f (Hz)"
play: "Play in slow motion"
:::

What to try: drag only the frequency and watch the circle spacing (double f, half the gap) and the ticks below crowd together. Then press “Play in slow motion”: the circles grow one by one and each time one sweeps over L a new tick appears. The animation runs about 300 times slower than real life. {#s0hint .hint i18n=text}

::: strings
s0readout: "The source releases a crest every T = {T} ms, so crests sit λ = c/f = {lam} m apart in the air. In the {win} ms shown, {n} crests reach you, a measured {dt} ms apart: {fh} per second, exactly the frequency the source plays."
:::

## What is the Doppler effect formula? {#step8 h2=h8t pre=1}

::: strings
nav8: "Formula"
:::

::: html step8-1
k8: "Formula"
:::

**f′ = f · (c ± u) ÷ (c ∓ v)**, where c is the speed of sound, u the listener’s speed, v the source’s speed and f the source’s frequency. Use the upper signs for moving closer and the lower signs for moving apart (<a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect" rel="noopener">OpenStax</a>). If in doubt, check the result: closer must come out higher, apart must come out lower. {#x8p1 .explain}

::: html step8-2
x8t2r0a: "Who moves"
x8t2r0b: "Formula"
x8t2r0c: "Heard for 500 Hz at 34 m/s"
x8t2r1a: "Source approaches"
x8t2r2a: "Source moves away"
x8t2r3a: "Listener approaches"
x8t2r4a: "Listener moves away"
:::

Find the speed from the two pitches {#x8h3 .sub tag=h3 i18n=text}

You hear 480 Hz as a car approaches and 420 Hz after it has passed. Divide one formula by the other and f drops out: v = c × (f₁ − f₂) ÷ (f₁ + f₂) = 340 × 60 ÷ 900 ≈ **22.7 m/s**, about 82 km/h. You never need to know the horn’s real frequency. {#x8p4 .explain}

## Why is the pitch higher in front of a moving source and lower behind? {#step1 h2=h1t pre=1}

::: strings
nav1: "Moving source"
:::

::: html step1-1
k1: "Moving source"
:::

As the source moves forward, the crests ahead of it crowd together and the ones behind spread out. The crests themselves travel no faster, so the smaller the gap, the more of them arrive each second. {#x1p1 .explain}

The source moves right at speed v. A stands still ahead of it and B stands still behind. The key fact: once a crest leaves the source, it just runs through the air at c and ignores whatever the source does next. During one period T (the time between two releases) the last crest travels c·T, but the source also moves v·T, so the next crest starts from further forward. Ahead of the source, neighbouring crests (neighbouring circles) end up only **λ<sub>ahead</sub> = (c − v)·T** apart; behind it they are stretched to **λ<sub>behind</sub> = (c + v)·T**. The crests still travel at c, so the time between arrivals is spacing ÷ c, and A hears **f<sub>ahead</sub> = f·c/(c − v)** while B hears **f<sub>behind</sub> = f·c/(c + v)**. The source plays 440 Hz throughout. {#s1e .explain}

::: html step1-2
s1t: "The source drives to the right. Do A, in front, and B, behind, hear the same note?"
s1lgPath: "path of the source"
s1lgA: "A: still listener ahead"
s1lgB: "B: still listener behind"
vSlider: "Source speed v (m/s)"
:::

What to try: start with v at 0, where both rows of ticks are equally dense. Raise v slowly: on the right of the top view the circles bunch up, on the left they spread out; A’s ticks crowd, B’s thin out. Press “Play in slow motion” to see the source drop crests as it goes: every circle is centred on the spot where the source was when that crest left. v goes up to 200 m/s, about 0.6 times the speed of sound. {#s1hint .hint i18n=text}

::: strings
playing: "Playing…"
s1readout: "A (ahead): crests {la} m apart, arriving every {ta} ms → hears {fa} Hz (formula f·c/(c − v) = {faf} Hz). B (behind): {lb} m apart, every {tb} ms → hears {fb} Hz (formula f·c/(c + v) = {fbf} Hz)."
:::

## Is moving towards the source the same as the source moving towards you? {#step6 h2=h6t pre=1}

::: strings
nav6: "Moving listener"
:::

::: html step6-1
k6: "Moving listener"
:::

Not quite. A moving source changes the gap between crests; a moving listener changes how fast they are met. Far below the speed of sound the two answers almost agree; at higher speeds a moving source raises the pitch more. {#x6p1 .explain}

Top lane: the source drives at speed s toward you while you stand still. It squeezes the crest spacing in the air to (c − s)·T, so **f′ = f·c/(c − s)**. Bottom lane: the source stands still and you run into the sound at the same speed s. The crests in the air are still one ordinary wavelength λ = c/f apart; nothing about them changed. What changes is how fast you meet them: they come at c, you go at s, so you close in at c + s, and **f′ = f·(c + s)/c**. Both answers come from the same rule, spacing in the air ÷ closing speed relative to the air. The air carries the sound, and it is the air that tells the two cases apart. A negative s means moving apart. The same kind of shift in light shows how fast a galaxy turns; see [[what-dark-matter-is#ch2|What Is Dark Matter?, chapter 2]]. {#s2e .explain}

::: html step6-2
c2a: "Top: source drives toward still you   Bottom: still source, you run toward it"
c2b: "Heard ÷ emitted frequency against s/c"
s2lgCrest: "crest (rightward ones only)"
s2lgSrc: "source"
s2lgL: "you"
s2lgA: "source moves: c/(c − s)"
s2lgB: "you move: (c + s)/c"
sSlider: "Speed s (m/s, positive = closing in)"
:::

What to try: drag s to +100 m/s and compare the lanes. In the top lane the crests are visibly closer; in the bottom lane the spacing is unchanged, but you are charging into them. Both tick rows get denser, the top one more so. Then drag to −100 and both thin out. In the “Heard ÷ emitted frequency” chart the two curves almost coincide near s = 0 (for s much smaller than c, 1/(1 − s/c) ≈ 1 + s/c) and peel apart as s grows. {#s2hint .hint i18n=text}

::: strings
s2readout: "Source moving: crests {la} m apart, measured {ma} Hz (formula {fa} Hz). You moving: {lb} m apart, measured {mb} Hz (formula {fb} Hz). Difference: {diff} Hz."
:::

## What if the motion is at an angle? Only the part along the line counts {#step2 h2=h2t pre=1}

::: strings
nav2: "At an angle"
:::

::: html step2-1
k2: "At an angle"
:::

Multiply the speed by cos θ and use the same formula: **f′ = f ÷ (1 − (v/c) · cos θ)**. θ is the angle, at the moment the sound leaves, between the source’s motion and the line from the source to the listener. Only the part of the velocity along that line changes the crest spacing: in one period T the source gets v·cosθ·T closer to you. {#x2p1 .explain}

::: html step2-3
cA1: "White circle: the crest reaching you now, sent from the grey dot"
cA2: "f′ ÷ f against the angle θ"
sAlgS: "where the source is now (moving right)"
sAlgL: "you"
sAlgC: "crests sent just before or after"
sAth: "Angle θ"
sAbe: "Speed of the source v"
:::

Drag θ slowly from 0° to 180°: you walk half way round the source, the crests go from crowded to stretched, and the pitch falls all the way. Only at 90° is it unchanged. Then raise v: the whole curve gets steeper, but the point at 90° stays put. {#sAhint .hint i18n=text}

::: strings
sAro: "θ = {th}°, v = {be}c: f′ ÷ f = 1 ÷ (1 − {be} × {co}) = {r}, {kind}."
sAhigh: "higher than what was sent"
sAlow: "lower than what was sent"
sAsame: "the same as what was sent"
:::

::: html step2-2
x2t2r0a: "Angle θ"
x2t2r0b: "Where the listener is"
x2t2r0c: "f′ ÷ f for v = 0.1c"
x2t2r1b: "straight ahead"
x2t2r2b: "ahead, to the side"
x2t2r3b: "directly to the side"
x2t2r4b: "behind, to the side"
x2t2r5b: "straight behind"
:::

## How does the pitch change as a car passes? {#step3 h2=h3t pre=1}

::: strings
nav3: "A car passes"
:::

::: html step3-1
k3: "A car passes"
:::

It slides from a steady high note to a steady low one. While the car is still far off the pitch barely changes; most of the change happens in the moment it goes by. The closer you stand to the road, the faster the slide. {#x3p1 .explain}

The car passes along a straight road d metres away from you. The formula is the one from the <a href="#step2">last section</a>, f′ = f/(1 − v·cosθ/c), but now θ keeps changing. With θ near 0 (far away, heading in) this is the f·c/(c − v) of a car <a href="#step1">coming straight at you</a>; at θ = 90° (car right beside you) there is no approach at all and f′ = f. One fact is easy to miss: the sound you hear **now** left the car **a little earlier**, from further back, because sound takes time to travel. So it is the position and angle at the **moment of emission** that count. The horn plays 440 Hz. {#s3e .explain}

::: html step3-2
s3t: "As a car passes, does the pitch jump down, or slide?"
s3lgNow: "car now"
s3lgThen: "car when it sent what you hear now"
s3lgYou: "you"
s3lgCurve: "heard frequency"
s3lgRef: "440 Hz and the two limits"
v3Slider: "Car speed v (m/s)"
d3Slider: "Your distance from the road d (m)"
t3Slider: "Now, t (s; at t = 0 the car is right in front of you)"
drive: "Drive the car past"
:::

What to try: press “Drive the car past” and watch the graph trace an S: a flat high note in the distance, a slide as it nears, a flat low note as it leaves. Then drag only d from 5 to 100: the two dashed limits stay put (they depend on v alone) while the slide in the middle gets gentler; with a large d, the 6 seconds shown are too short for the curve to reach them. Finally drag only v: the ends move apart. The orange vertical line is t = 0, car right in front of you, and you are still hearing more than 440 Hz there. The purple dashed line marks the moment you hear exactly 440 Hz. {#s3hint .hint i18n=text}

::: strings
s3readout: "t = {t} s: the car is at x = {xc} m. The sound reaching you now left it at t = {te} s from x = {xe} m ({lag} s in flight), when its velocity made θ = {th}° with the line to you, so f′ = 440/(1 − v·cosθ/c) = {f} Hz. Far off it tends to {fmax} Hz on the way in and {fmin} Hz on the way out; you hear exactly 440 Hz at t = d/c = {tz} s, not at t = 0 when the car is in front of you."
:::

## How do radar and ultrasound measure speed? {#step7 h2=h7t pre=1}

::: strings
nav7: "Speed from an echo"
:::

::: html step7-1
k7: "Speed from an echo"
:::

Send out a wave of known frequency and listen to how much higher the echo comes back. The difference is almost proportional to the speed: **v ≈ c × Δf ÷ (2f)**. A 24.15 GHz traffic radar sees a shift of about 4830 Hz from a car at 30 m/s (<a class="xlink" href="https://en.wikipedia.org/wiki/Doppler_effect" rel="noopener">Wikipedia</a>). {#x7p1 .explain}

A fixed sensor sends sound of frequency f, a cart approaching at speed u reflects it, and the echo comes back. Work it out in two legs, each a case you have already met. Leg one: the cart is a **listener running into the sound**, so it receives f·(c + u)/c. Leg two: the cart sends that sound back and is now a **source driving toward the sensor**, which multiplies by c/(c − u). Together: **f<sub>echo</sub> = f·(c + u)/(c − u)**. The sensor mixes the echo with its own signal and hears it swell and fade Δf = f<sub>echo</sub> − f times a second, the **beat frequency** ([[sound-waves#step2|Sound is a wave: why two close notes swell and fade]]). When u is much smaller than c, Δf ≈ 2u·f/c, so u ≈ c·Δf/(2f). Here the sensor uses 40 kHz ultrasound and c = 340 m/s. {#s4e .explain}

::: html step7-2
c4a: "Sensor (left) and cart (right)"
c4d: "Beat Δf (Hz) vs cart speed u (m/s)"
s4lgOut: "crests sent"
s4lgBack: "echo crests"
s4lgExact: "exact f(c + u)/(c − u) − f"
s4lgApprox: "approximation 2uf/c"
uSlider: "Cart speed u (m/s)"
:::

What to try: start with u at 0, where the two tick rows match and Δf = 0. Raise u: the echo crests (orange) sit closer together than the outgoing ones (cyan), and the echo’s row of ticks gets denser. In the same time more crests come back than went out; the surplus per second is Δf. In the “Beat Δf vs cart speed u” chart, the dashed approximation hugs the solid exact curve at small u and falls behind as u grows. The strip uses the true speed ratio (u/c up to about 0.12); only time is slowed. {#s4hint .hint i18n=text}

::: strings
s4still: "The cart is standing still: the echo has the same frequency, {fe} Hz."
s4readout: "Echo {fe} Hz, Δf = {beat} Hz above what was sent; the approximation 2uf/c = {ap} Hz is {err}% low. Back from Δf: u = c·Δf/(2f + Δf) = {uback} m/s. At the same speed a traffic radar (24.15 GHz microwaves, wave speed now the speed of light, 3×10⁸ m/s) sees Δf = {rb} Hz, and the approximation is off by only {rerr}."
:::

**Doctors measure blood flow this way.** A probe sends 5 MHz ultrasound, blood flows at 0.5 m/s at 60° to the beam, and sound travels at about 1540 m/s in tissue. The echo makes a round trip, so the shift doubles: 2 × 5,000,000 × 0.5 × cos 60° ÷ 1540 ≈ **1620 Hz**, a sound you can hear. At right angles to the flow, cos 90° = 0 and nothing is measured. See [[how-we-see-inside-the-body#ch4|how we see inside the body]]; weather radar finds [[how-weather-is-forecast#ch4|the speed of raindrops]] the same way. For why radar struggles to see far and measure high speeds at once, see [[how-radar-works#ch5|How Does Radar Work?, chapter 5]]. {#x2p3 .explain}

## What if the source is faster than sound? Mach cones and sonic booms {#step4 h2=h4t pre=1}

::: strings
nav4: "Faster than sound"
:::

::: html step4-1
k4: "Faster than sound"
:::

The source leaves its own sound behind. The crests pile up into a **Mach cone**, and you hear a **sonic boom** as the cone sweeps past. Its half-angle obeys sin α = c ÷ v, so at twice the speed of sound α = **30°**. {#x4p1 .explain}

Speed is measured as a **Mach number**, M = v/c, so M = 1 means exactly the speed of sound. The crests ahead are (c − v)·T = (1 − M)·λ apart, with λ the wavelength of a still source. The closer M gets to 1, the tighter they pack; at M = 1 every crest piles up right at the nose; above 1 the source runs ahead of all of them, and someone in front hears nothing until it arrives. The circles then share a pair of tangent lines that form the Mach cone. A time t after a crest leaves, its radius is c·t while the source has gone v·t, so the cone’s half-angle α obeys **sin α = c/v = 1/M**. When the cone sweeps over you, a great many crests arrive almost together. {#s5e .explain}

::: html step4-2
c5a: "Top view: source drives right"
s5lgCone: "Mach cone (when M > 1)"
mSlider: "Mach number M = v/c"
:::

What to try: start at M = 0.5 and work up to 2.5, pressing “Play in slow motion” as you go. Below 1 the circles nest, dense in front and sparse behind; at exactly 1 they all touch at the right-hand end; above 1 they cross each other and the white lines outside are the Mach cone, sharper as M grows. Only the geometry is shown; a real shock wave (air violently compressed and heated) is far more complicated. {#s5hint .hint i18n=text}

::: strings
s5sub: "M = {M} (v = {v} m/s): slower than sound. Crests ahead are squeezed to (1 − M)λ = {sp}λ, and the sound still reaches people in front before the source does."
s5sonic: "M = 1 (v = {v} m/s): every crest reaches the front together with the source and they all stack at the nose; the spacing ahead is 0 and the denominator of f·c/(c − v) hits zero."
s5super: "M = {M} (v = {v} m/s): every crest falls behind the source, and their common tangents form the Mach cone with half-angle α = arcsin(1/M) = {a}°. Outside the cone, ahead and to the sides, nothing can be heard yet."
:::

## Common questions about the Doppler effect {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

Does the pitch keep rising as a car gets closer? {#x9h1 .sub tag=h3 i18n=text}

No. For a car at steady speed the pitch is high from the start and only ever falls. What grows is the loudness, which is easily mistaken for a rising pitch. {#x9p2 .explain}

Does the driver hear a change? {#x9h3 .sub tag=h3 i18n=text}

No. The driver moves along with the horn, so the two neither approach nor separate, and the note stays the horn’s own (<a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/17-7-the-doppler-effect" rel="noopener">OpenStax</a>). {#x9p4 .explain}

Does light have a Doppler effect? What is redshift? {#x9h5 .sub tag=h3 i18n=text}

Yes. When a light source moves away its frequency drops towards the red end, a **redshift**; when it approaches there is a **blueshift**. Astronomers use this to measure the speed of stars and to find planets (<a class="xlink" href="https://en.wikipedia.org/wiki/Doppler_effect" rel="noopener">Wikipedia</a>). Light needs no air, and near its own speed you need the formula from [[relativity|relativity]]. {#x9p6 .explain}

Does wind change the pitch? {#x9h7 .sub tag=h3 i18n=text}

Not if both source and listener stand still. A steady wind carries the crests along faster or slower, but as many arrive each second as were sent. {#x9p8 .explain}

Who discovered the Doppler effect? {#x9h9 .sub tag=h3 i18n=text}

The Austrian physicist Christian Doppler proposed it in 1842 to explain the colours of double stars, and Buys Ballot in the Netherlands tested it with sound in 1845 (<a class="xlink" href="https://en.wikipedia.org/wiki/Doppler_effect" rel="noopener">Wikipedia</a>). {#x9p10 .explain}

## Summary and quiz {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary and quiz"
:::

::: html step5-1
k5: "Summary and quiz"
:::

::: html step5-2
s6fin: "<strong>The frequency you hear is the number of crests reaching your ear each second.</strong> A moving source changes how far apart the crests sit in the air; a moving listener changes how quickly it meets them. Put both together:"
formula: "f′ = f·(c + u_L)/(c − v_S)"
formulaNote: "u_L: the listener’s speed toward the source; v_S: the source’s speed toward the listener (both relative to the air, components along the line between them). This is the formula with ± from before: when they move apart, count the speed as negative."
boundary: "Where this holds: the speed of sound c is set by still air (in wind, measure speeds relative to the air); the source is slower than sound (v < c); use only the velocity components along the line of sight, taken at the moment of emission. Light has no air-like medium, so its Doppler effect needs relativity, but at speeds far below light the answers agree to many digits."
q2prompt: "A source drives towards you at half the speed of sound. How many times the original frequency do you hear?"
q2a: "1.5 times"
q2b: "2 times"
q2c: "0.5 times"
quizPrompt: "Think: a car sounding 500 Hz drives toward you at 68 m/s and you hear about 625 Hz. If instead the car is parked and you move toward it at 68 m/s, what do you hear?"
quizA: "Still 625 Hz: the relative speed is the same"
quizB: "600 Hz: the wavelength in the air is unchanged, you just meet crests faster"
quizC: "500 Hz: the source is not moving, so nothing changes"
check: "Check"
linksTitle: "Where to go next"
lk1: "→ Sound is a wave: converting between period and wavelength"
lk2: "→ Sound is a wave: beats, what a speed sensor really hears"
lk3: "→ Interference: every point of a wave just vibrates in place"
:::

::: strings
correct: "Right. With the car parked, crests sit c/f = 0.68 m apart in the air; moving in at 68 m/s you close at 408 m/s and meet 408 ÷ 0.68 = 600 crests a second. A moving source shortens the spacing itself, which is why that case comes out higher."
q2right: "Right. c ÷ (c − 0.5c) = 2: the crests ahead are only half as far apart."
q2wrong: "Think again: by the time the next crest leaves, the source has followed the last one for half a wavelength. How much spacing is left ahead?"
wrong: "Think again: when the listener moves, does the crest spacing in the air change? What does change?"
:::
