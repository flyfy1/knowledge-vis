---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Trigonometry step navigation"
pageTitle: "The Unit Circle and Trig Functions"
tagline: "One point walks round a circle of radius 1, and you can read sin, cos and tan off it."
foot: "The Unit Circle and Trig Functions · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Unit Circle Explained: Sin, Cos, Tan Chart and Graphs"
category: "Mathematical Foundations"
stage: "University"
langLabel: "Language"
c0title: "The arc (one radius per segment) and its straightened length"
c0line: "Straightened arc length, in radii"
c1title: "Unit circle: P = (cos θ, sin θ) (drag P on the picture)"
c2title: "Unit circle and the height sin θ against θ"
c3title: "Where the line through OP meets x = 1"
c3btitle: "tan θ (0° to 360°)"
c4title: "Unit circle: an angle and its three mirror images"
c5title: "Circle of radius A and y = A·sin(ωt + φ), t from 0 to 4π"
c6title: "Two arrows tip to tail, and the two waves with their sum"
:::

## What is the unit circle? {#step0 h2=h0t pre=1}

::: strings
nav0: "Unit circle"
:::

::: html step0-1
k0: "Unit circle"
:::

The **unit circle** is the circle of radius 1 centred at the origin. Start at (1, 0) and turn anticlockwise through an angle θ: the point you reach has coordinates **(cos θ, sin θ)**. The horizontal coordinate is the cosine and the vertical one is the sine. The slope of the line to that point, sin θ ÷ cos θ, is tan θ. {#x0p1 .explain}

Worked example: find sin 150° and cos 150° {#x0h2 .sub tag=h3 i18n=text}

::: html step0-2
x0l3i0: "150° is in the second quadrant, where the horizontal coordinate is negative and the vertical one positive, so cos is negative and sin is positive."
x0l3i1: "The nearest part of the horizontal axis is at 180°, and 180° − 150° = <b>30°</b>. That is the reference angle."
x0l3i2: "cos 30° = √3/2 and sin 30° = 1/2. Put the signs in: <b>cos 150° = −√3/2 ≈ −0.866 and sin 150° = 1/2</b>."
:::

The definition follows <a class="xlink" href="https://openstax.org/books/precalculus-2e/pages/5-2-unit-circle-sine-and-cosine-functions" rel="noopener">OpenStax Precalculus, section 5.2</a>. {#x0p4 .explain}

## Sine is the height, cosine is the horizontal position {#step1 h2=h1t pre=1}

::: strings
nav1: "Sin and cos"
:::

::: html step1-1
k1: "Sin and cos"
:::

Clockwise turns count as negative angles. In the picture P is the point you land on. The cyan segment is the horizontal coordinate, the orange one the vertical; together with the radius OP they form a right triangle with hypotenuse 1, so Pythagoras gives cos²θ + sin²θ = 1 straight away ([[pythagoras#step2|Pythagoras: the jigsaw proof]]). In the second, third and fourth quadrants a segment points the negative way and that coordinate is negative: the definition works for every angle, not just the acute angles of a triangle. {#s1e .explain}

::: html step1-2
c1aria: "Point P on the unit circle and its coordinates"
lgCos: "Horizontal coordinate cos θ"
lgSin: "Vertical coordinate sin θ"
lgP: "Point P"
thetaDeg: "Angle θ (degrees)"
:::

What to try: click 30°, 45° and 60° in turn. The readout gives the exact values 1/2, √2/2 and √3/2, and sin 30° equals cos 60°. Click 90°: the horizontal coordinate is 0. Then click 135°, 210° and 300° and see which coordinate turns negative. Finally drag P all the way round on the picture: cos²θ + sin²θ stays at 1. Sine never leaves the range from −1 to 1; [[reflection-refraction#step3|refraction]] uses this to tell when light cannot get out of water. {#s1hint .hint}

::: strings
quad: "quadrant {q}"
onAxis: "on an axis"
s1readout: "θ = {d} ({where}): cos θ = {c}, sin θ = {s}; cos²θ + sin²θ = {sum}."
:::

## What are radians, and how do you convert degrees? {#step8 h2=h8t pre=1}

::: strings
nav8: "Radians"
:::

::: html step8-1
k8: "Radians"
:::

A full turn is 360° and also 2π radians, so **180° = π radians**. Multiply degrees by π/180 to get radians, and radians by 180/π to get degrees. For example, 60° = 60 × π/180 = π/3, and 3π/4 = 3 × 180°/4 = 135°. {#x8p1 .explain}

Degrees split a turn into 360 parts by convention; radians need no such convention. Draw a circle of radius r centred on the corner of the angle; the angle cuts off an arc of length s. A bigger angle gives a longer arc, and so does a bigger circle. Divide the arc by the radius and s ÷ r depends only on the angle, not on the size of the circle. That ratio is the angle in **radians**: 1 radian is the angle whose arc is exactly one radius long. In the picture the orange arc changes colour after every radius; next to it the same arc is straightened out and measured in radii. {#s0e .explain}

::: html step8-2
c0aria: "Arc on the circle and the straightened arc length"
lgArc: "Arc (each colour segment is one radius long)"
lgRadius: "The two radii"
lgUnit: "Reference circle of radius 1"
thetaRad: "Angle θ (radians)"
radius: "Circle radius r"
play0: "Go once round"
:::

What to try: drag θ to 1. The arc is exactly one radius long, and the readout shows 1 radian is about 57.3°. Then change only the circle radius: the arc length s changes, but s ÷ r and the straightened length do not. Finally press "Go once round": six whole radii fit in one turn with about 0.283 of a radius to spare, so a full turn is 2π ≈ 6.283 radians = 360°. {#s0hint .hint i18n=text}

::: strings
s0readout: "θ = {th} rad = {deg}°. With radius r = {r} the arc is s = r·θ = {s}, and s ÷ r = {th}, which is θ itself; whole radii that fit along the arc: {n}."
:::

## Unit circle chart: 0° to 360° {#step10 h2=h10t pre=1}

::: strings
nav10: "Chart"
:::

::: html step10-1
k10: "Chart"
:::

::: html step10-2
x10t1r0a: "Degrees"
x10t1r0b: "Radians"
x10t1r5e: "undefined"
x10t1r13e: "undefined"
:::

You only need the sines of five angles: for 0°, 30°, 45°, 60° and 90° they are √0/2, √1/2, √2/2, √3/2 and √4/2, that is 0, 1/2, √2/2, √3/2 and 1. Read the list backwards for cos, and divide sin by cos for tan. The signs of the quadrants give you every other row. {#x10p2 .explain}

√2/2 ≈ 0.707, √3/2 ≈ 0.866, √3/3 ≈ 0.577 and √3 ≈ 1.732. {#x10p3 .explain}

## Signs in the four quadrants, and reference angles {#step9 h2=h9t pre=1}

::: strings
nav9: "Quadrants"
:::

::: html step9-1
k9: "Quadrants"
:::

::: html step9-2
x9t1r0a: "Quadrant"
x9t1r0b: "Angles"
x9t1r0f: "Reference angle"
:::

Learn the values from 0° to 90° and the rest follow. For any angle θ, the acute angle between OP and the nearer half of the x-axis is the **reference angle** α (0° to 90°, the cyan arc). The unit circle is symmetric about the x-axis, the y-axis and the origin, so the four mirror points α, 180° − α, 180° + α and 360° − α (grey) have coordinates that differ only in sign: the sizes are always cos α and sin α, and the signs depend on the quadrant. In the first quadrant both coordinates are positive; in the second x is negative; in the third both are negative; in the fourth y is negative. {#s4e .explain}

::: html step9-3
c4aria: "Four mirror-image points on the unit circle"
lgYour: "Your angle θ"
lgMirror: "The other three mirror points"
lgRef: "Reference angle α"
:::

What to try: drag θ slowly from 0° to 360°. The four corners of the grey rectangle are always the same set of mirror images; in the readout the two sizes change only with the reference angle and the signs only with the quadrant. Stop at 150°: the reference angle is 30°, sin 150° = sin 30° = 0.5 and cos 150° = −cos 30°. {#s4hint .hint i18n=text}

::: strings
s4readout: "θ = {d} ({where}), reference angle α = {a}. Sign of sin θ: {ss}; sign of cos θ: {cs}. sin θ = {s} (|sin α| = {sa}), cos θ = {c} (|cos α| = {ca})."
:::

## How does the unit circle draw a sine wave? {#step2 h2=h2t pre=1}

::: strings
nav2: "Sine wave"
:::

::: html step2-1
k2: "Sine wave"
:::

Plot θ across and the height sin θ of P up. Watch the shape that appears. The unit circle and the graph share the same vertical scale, so the height of P carries straight across along the dashed line (on narrow screens the circle sits above the graph, there is no dashed line, and matching coloured dots pair them up). One turn (θ from 0 to 2π) traces the **sine curve**: it rises from 0 to 1 (θ = π/2), returns to 0 (θ = π), falls to −1 (θ = 3π/2) and comes back to 0. A second turn repeats it exactly: the curve has **period** 2π. Switch on "Also draw cos θ" to see the curve traced by the horizontal coordinate. It has exactly the same shape, just shifted left by π/2: cos θ = sin(θ + π/2). {#s2e .explain}

::: html step2-2
c2aria: "Unit circle and sine curve"
lgSinCurve: "sin θ (height of P)"
lgCosCurve: "cos θ (horizontal position of P)"
lgLink: "Height carried across to the graph"
play2: "Go once round and trace the curve"
showCos: "Also draw cos θ"
:::

What to try: press "Go once round and trace the curve" and watch the orange dots. When P is at the top of the circle the curve is at its highest, at the bottom it is at its lowest, and as P passes the far left or right the curve crosses 0. Then switch on "Also draw cos θ" and go round again; compare the peaks: cos peaks at θ = 0, sin at θ = π/2, a gap of π/2. {#s2hint .hint i18n=text}

::: strings
s2progress: "Turned {c}°/{N}°. "
s2readout: "θ = {th} ({deg}°): sin θ = {s}, cos θ = {c}, sin(θ + π/2) = {cs} (the same as cos θ)."
:::

## How is cosine different from sine? {#step3 h2=h3t pre=1}

::: strings
nav3: "Cosine"
:::

::: html step3-1
k3: "Cosine"
:::

The shape is the same; cosine is just a quarter turn ahead. Sine records the height of the point, cosine its horizontal position: **cos θ = sin(θ + 90°)**. When the point is at the top its horizontal position is 0, and when it is furthest right its height is 0. {#x3p1 .explain}

::: html step3-2
:::

Move the sine row one place to the left and you have the cosine row. Switch on “Also draw cos θ” in <a href="#step2">the picture above</a> to see both curves. The same horizontal part also gives the length of a parallel on Earth; see [[latitude-longitude|latitude and longitude]]. {#x3p3 .explain}

## What is tangent, and why is tan 90° undefined? {#step4 h2=h4t pre=1}

::: strings
nav4: "Tangent"
:::

::: html step4-1
k4: "Tangent"
:::

How steep is the radius OP? The steepness of a line is its **slope**: vertical change ÷ horizontal change. OP runs from (0, 0) to (cos θ, sin θ), so its slope is sin θ ÷ cos θ, written **tan θ** (tangent). Geometrically, extend the line through OP until it meets the vertical line x = 1; the height of that meeting point is exactly tan θ (go 1 across and you go up by the slope). When cos θ = 0 (θ = 90°, 270°) OP is vertical, parallel to x = 1, and never meets it; dividing by 0 means nothing, so tan θ is **undefined**. Close to 90° the meeting point shoots very high but is still a finite number; past 90° the line swings to the other side, the meeting point jumps from above to below, and tan θ changes sign. Add a “point at infinity” and the gap at 90° closes; see [[why-you-cannot-divide-by-zero#ch6|Why Can’t You Divide by Zero?, chapter 6]]. {#s3e .explain}

::: html step4-2
c3aria: "Unit circle, line OP and the vertical line x = 1"
c3baria: "Graph of tan θ from 0° to 360°"
lgTan: "tan θ: height of the meeting point"
lgX1: "Vertical line x = 1"
lgPole: "Where tan is undefined"
:::

What to try: click 89.9°, 90° and 90.1° in turn: tan is about 573, then undefined, then about −573. Then click 45° and drag to half a turn later (225°): both are the same line, so tan is 1 both times and tan repeats every 180°. In the graph the dashed verticals mark the undefined angles; the curve breaks there instead of joining up with a vertical stroke. {#s3hint .hint i18n=text}

::: strings
s3readout: "θ = {d}: sin θ = {s}, cos θ = {c}, tan θ = sin θ ÷ cos θ = {tn}."
s3undef: "θ = {d}: cos θ = {c}, sin θ = {s}. OP is vertical, parallel to x = 1, and never meets it; the divisor is 0, so tan θ is undefined."
s3off: " The meeting point is off the picture (see the arrow); that only means it does not fit, not that it is undefined."
:::

One point, three curves {#tqh .sub tag=h3 i18n=text}

Turn the point and watch all three curves being drawn from it. Before you start, guess: between which angles is sine positive while tangent is negative? {#tqb .explain}

::: html step4-3
tqAlt: "The point on the unit circle, and the sine, cosine and tangent curves drawn up to its angle"
tqLab: "Angle θ"
tqGo: "Go once round"
:::

::: strings
tqRo: "θ = {t}: sin θ = {s}, cos θ = {c}, tan θ = {k}."
tqUn: "undefined"
:::

## Amplitude, frequency and phase: y = A·sin(ωt + φ) {#step5 h2=h5t pre=1}

::: strings
nav5: "Amplitude"
:::

::: html step5-1
k5: "Amplitude"
:::

What does each of the three numbers in y = A·sin(ωt + φ) control? Replace the unit circle by a circle of radius A, let the point turn ω radians per unit of time, and start it at angle φ when t = 0; at time t its height is A·sin(ωt + φ). So the **amplitude** A is the radius and sets the highest point; the **angular frequency** ω is the turning speed, and one turn takes 2π ÷ ω, which is the period T; the **phase** φ is the starting point, and a positive φ shifts the whole wave left by φ ÷ ω. The grey dashed line is sin t (A = 1, ω = 1, φ = 0) for comparison; green dots mark every peak, and the first one is at t = (π/2 − φ) ÷ ω, folded back into [0, T) by the period. {#s5e .explain}

::: html step5-2
c5aria: "Circle of radius A and the wave it traces"
lgWave: "A·sin(ωt + φ)"
lgBase: "For comparison: sin t"
lgPeak: "Peaks"
ampA: "Amplitude A"
omega: "Angular frequency ω (radians per unit time)"
phase: "Phase φ"
play5: "Turn from t = 0"
:::

What to try: move one slider at a time. Only A: the peaks rise and fall but stay where they are. Only ω: from 1 to 2 the period shrinks from 2π to π and the peaks in 0 to 4π go from 2 to 4. Only φ: at 90° the whole wave moves left by π/2 and looks like cos. After each change press "Turn from t = 0" to watch the point draw the wave. {#s5hint .hint i18n=text}

Worked example: height on a Ferris wheel {#x5h1 .sub tag=h3 i18n=text}

A wheel has a radius of 60 m, its hub is 70 m above the ground, it turns once in 30 minutes, and you board at the bottom. After t minutes your height is 70 − 60·cos(2πt/30) metres. At 10 minutes you have turned 120°; cos 120° = −1/2, so you are at 70 + 30 = **100 m**. At 15 minutes you are at the top, 130 m. {#x5p2 .explain}

An engine piston follows a sine only roughly. Because the connecting rod has a finite length, the piston spends a little longer near the bottom of its stroke than near the top; the longer the rod, the closer it gets to a sine. In sound, faster turning means a higher frequency and a higher pitch: [[sound-vibration#step2|hear it in Sound and Vibration]], or see the wave itself in [[sound-waves|sound waves]]. {#x5p3 .explain}

How far is a piston from a sine? {#psh .sub tag=h3 i18n=text}

A crank turns in a circle of radius 1 and pushes the piston through a rod. The orange curve is the piston, measured from the middle of its stroke; the dashed one is cos θ. Turn the crank, then make the rod longer. Watch where the gap is largest and how it changes. {#psb .explain}

::: html step5-3
psAlt: "A crank with rod and piston, and the piston position over one turn compared with a cosine"
psTh: "Crank angle θ"
psL: "Rod length (in crank radii)"
psY: "position: piston and cos θ"
:::

::: strings
psRo: "Piston at {p}, cos θ = {c}, gap {d}. The gap is largest at 90° and 270°: {m}. The piston is in the lower half of its stroke for {u}% of the turn."
:::

::: strings
s5readout: "A = {A}, ω = {w}, φ = {phi}: period T = 2π ÷ ω = {T} ({Tpi}), highest point {A}; the first peak is at t = {pk}; number of peaks from 0 to 4π: {n}."
:::

## What do you get when you add two waves? {#step6 h2=h6t pre=1}

::: strings
nav6: "Adding waves"
:::

::: html step6-1
k6: "Adding waves"
:::

What shape is a·cos t + b·sin t? A sine wave is the height of a turning arrow. b·sin t is an arrow of length b at angle t (green); a·cos t = a·sin(t + π/2) is an arrow of length a that always leads it by 90° (cyan). Put the two arrows tip to tail: the combined arrow (white) has a fixed length and turns with them, so the sum is still a sine wave of the same frequency: a·cos t + b·sin t = R·sin(t + φ), where R = √(a² + b²) (the two arrows are at right angles, so Pythagoras applies) and φ is how far the combined arrow leads the green one, with tan φ = a ÷ b. In the graph the thick white line is the sum and the orange dashed line is R·sin(t + φ); they coincide exactly. This is where Fourier analysis starts ([[fourier#step2|Fourier transform: complicated waves are sums of simple ones]]). {#s6e .explain}

::: html step6-2
c6aria: "Two turning arrows tip to tail and their sum"
lgA: "a·cos t"
lgB: "b·sin t"
lgSum: "Their sum"
lgR: "R·sin(t + φ)"
coefA: "cos coefficient a"
coefB: "sin coefficient b"
tSlider: "Time t (radians)"
play6: "Turn the arrows once round"
:::

What to try: by default a = b = 1, so R = √2 ≈ 1.414 and φ = 45°. The sum peaks higher than either part but below 2, because the two parts peak at different times. Press "Turn the arrows once round" and watch the height of the white arrow tip trace the white curve. Then drag a to 0: only sin is left and φ = 0. Finally set a = 1 and b = −1. Now φ = 135°. tan φ = a ÷ b = −1, but φ has to be read from the quadrant the point (b, a) actually lies in (the second), so it is not −45°. {#s6hint .hint i18n=text}

::: strings
s6readout: "a = {a}, b = {b}: R = √(a² + b²) = {R}, φ = {phi}°. Numerically the sum is largest, {mx} (= R), near t = {at}. At the current t = {t}: a·cos t + b·sin t = {y}, R·sin(t + φ) = {yr}."
:::

## Common questions about the unit circle {#step11 h2=h11t pre=1}

::: strings
nav11: "Q&A"
:::

::: html step11-1
k11: "Questions"
:::

Why is the radius 1? {#x11h1 .sub tag=h3 i18n=text}

Because then the coordinates are the sine and cosine themselves, with nothing to divide by. On a circle of radius r the point is (r·cos θ, r·sin θ). {#x11p2 .explain}

Is this the same as opposite over hypotenuse? {#x11h3 .sub tag=h3 i18n=text}

Yes. For an acute angle, the right triangle inside the circle has hypotenuse 1, so opposite ÷ hypotenuse is the height, sin θ, and adjacent ÷ hypotenuse is cos θ. The circle also works for angles beyond 90° and for negative ones. {#x11p4 .explain}

What about negative angles and angles over 360°? {#x11h5 .sub tag=h3 i18n=text}

A negative angle turns clockwise. Whole turns bring you back to the same point, so adding or subtracting 360° changes nothing: sin(−30°) = sin 330° = −1/2, and cos 420° = cos 60° = 1/2. {#x11p6 .explain}

Why does my calculator say sin 30 is not 0.5? {#x11h7 .sub tag=h3 i18n=text}

It is in radian mode: the sine of 30 radians is about −0.988. Switch to degree mode (DEG) and you get 0.5. {#x11p8 .explain}

If sin θ = 1/2, what is θ? {#x11h9 .sub tag=h3 i18n=text}

There are two answers in one turn: the horizontal line at height 1/2 meets the circle at 30° and at 150°. A calculator’s sin⁻¹ gives only 30°; the other one is up to you. {#x11p10 .explain}

## Summary {#step7 h2=h7t pre=1}

::: strings
nav7: "Summary"
:::

::: html step7-1
k7: "Summary"
:::

::: html step7-2
s7fin: "<strong>Definition</strong>: the point at angle θ on the unit circle is (cos θ, sin θ), so cos²θ + sin²θ = 1. <strong>Radians</strong>: arc length ÷ radius, with a full turn being 2π. <strong>Values and signs</strong>: the reference angle gives the size, the quadrant gives the sign. <strong>Graphs</strong>: unroll the height and you get a sine curve of period 2π; cosine is that curve shifted left by π/2. <strong>Tangent</strong>: the slope of the line, undefined at 90° + k·180° and repeating every 180°. <strong>Waves</strong>: amplitude, frequency and phase are the circle’s radius, speed and starting point, and waves of one frequency add up to a wave of that frequency."
formula: "P = (cos θ, sin θ), cos²θ + sin²θ = 1, tan θ = sin θ ÷ cos θ (cos θ ≠ 0)\nA·sin(ωt + φ): period 2π ÷ ω\na·cos t + b·sin t = √(a² + b²)·sin(t + φ), tan φ = a ÷ b"
boundary: "Scope: every number in the pictures is a double-precision calculation; the coordinates at 0°, 90°, 180° and 270° are treated as exact, which is why tan 90° shows as undefined rather than as a huge number. Adding two waves into one only works for two waves of the same frequency; with different frequencies the sum is no longer a single sine wave (which is exactly the situation Fourier analysis deals with)."
linksTitle: "Related pages"
lk1: "Pythagoras: the jigsaw proof behind cos²θ + sin²θ = 1 →"
lk2: "Complex numbers: multiplying by a complex number turns by an angle, rotation in algebra →"
lk3: "Fourier transform: a sine wave is the shadow of a circle →"
lk4: "Fourier transform: complicated waves are sums of simple ones →"
:::
