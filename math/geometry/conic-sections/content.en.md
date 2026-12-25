---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Conic sections steps"
pageTitle: "Conic Sections"
tagline: "Cut a cone with a flat board. Level gives a circle, a slant an ellipse, parallel to the side a parabola, and steeper still a hyperbola. Tilt the board and watch the cut change, draw an ellipse with two pins, line up all four curves with one number, e, and learn to name a curve from its equation."
foot: "Conic Sections · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Conic Sections: Ellipse, Parabola, Hyperbola, Equations"
category: "Mathematical Foundations"
stage: "Senior High"
langLabel: "Language"
k_circle: "a circle"
k_ellipse: "an ellipse"
k_parabola: "a parabola"
k_hyperbola: "a hyperbola"
c0a: "Side view: cone and plane"
c0b: "Face-on: the true shape of the cut"
cmpLess: "The tilt {b}° is shallower than the side’s {s}°: the plane passes through one cone only and the cut closes into a loop."
cmpEq: "The tilt equals the side’s {s}°: the plane runs parallel to one side, so one end of the cut never closes."
cmpMore: "The tilt {b}° is steeper than the side’s {s}°: the plane cuts both cones and the curve splits into two branches."
shapeEll: "Semi-major axis a = {a}, semi-minor axis b = {b} (in grid units; the plane crosses the axis 1.5 above the tip)."
shapeHyp: "One branch on each cone, both running off to infinity."
shapePar: "A single branch running off to infinity in one direction."
c1a: "Side view: two spheres touch cone and plane"
c1b: "Face-on: P and the two foci"
circleNote: "At β = 0 the two foci coincide at the centre and the cut is a circle."
ellNote: "Drag P: one piece grows as the other shrinks, and the sum stays put."
c2sum: "Pins and string: PF₁ + PF₂ = 2a"
c2diff: "Use the difference: |PF₁ − PF₂| = 2a"
eqEll: "x²/{a2} + y²/{b2} = 1"
eqHyp: "x²/{a2} − y²/{b2} = 1"
c3: "Focus and directrix: PF = e · PD"
farBranch: " (P is on the branch beyond the directrix, which keeps the same ratio)"
c4par: "Parabolic mirror y = x²/4, focus (0, 1)"
c4ell: "Elliptical mirror x²/9 + y²/4 = 1, foci (±√5, 0)"
:::

## What are conic sections, and how does a cone give four curves? {#step0 h2=h0t pre=1}

::: strings
nav0: "Cutting a cone"
:::

::: html step0-1
k0: "Cutting a cone"
:::

**Conic sections** are the curves you get by cutting a cone with a plane: the circle, ellipse, parabola and hyperbola. Only the slant of the plane decides which. Shallower than the cone’s side, the cut closes up; parallel to the side, it is a parabola; steeper, the plane meets both halves of the double cone and gives a hyperbola (<a class="xlink" href="https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections" rel="noopener">OpenStax</a>). {#x0p1 .explain}

::: html step0-2
x0t2r0a: "Curve"
x0t2r0b: "The cut"
x0t2r0c: "Eccentricity e"
x0t2r0d: "Standard equation"
x0t2r1a: "Circle"
x0t2r1b: "level"
x0t2r2a: "Ellipse"
x0t2r2b: "shallower than the side"
x0t2r3a: "Parabola"
x0t2r3b: "parallel to the side"
x0t2r4a: "Hyperbola"
x0t2r4b: "steeper than the side"
:::

The cone in the figure is a **double cone**: two cones joined tip to tip, with a vertical line through the middle called the **axis**. Its sides make 60° with the horizontal (so 30° with the axis). A flat board passes through a fixed point on the axis and pivots about it; the angle between the board and the horizontal is the **tilt β**. The left view (on top on narrow screens) looks at everything from the side: the grey shape is the cone, the purple dashes are the edge of the board, and the orange piece is the part of the board inside the cone. The right view (below on narrow screens) turns the board to face you and draws the cut at its true shape (the purple line is the same purple edge). A **parabola** is the open curve you know as the graph of y = ax² ([[parabola#step1|Parabola: how a in y = ax² sets the direction and width]]); a **hyperbola** has two branches, one on each cone. {#s0e .explain}

::: html step0-3
s0t: "How steep must the plane get before the closed loop opens up?"
lgCone: "Double cone (side view)"
lgPlane: "Purple dashes = cutting plane"
lgCutAxis: "Orange = the plane’s piece inside the cone"
lgCurve: "Cyan = the cut seen face-on"
lgEarlier: "Faint = tilts tried earlier"
tilt: "Plane tilt β (angle from horizontal)"
sweepTilt: "Sweep from flat to upright"
:::

What to try: press “Sweep from flat to upright” and watch the faint traces in the face-on view: β = 0 gives a circle; as β grows the circle stretches into an ellipse; at β = 60° one end opens into a parabola; beyond that the curve splits into the two branches of a hyperbola. Then drag β yourself and keep your eye on the orange piece in the side view: below 60° both of its ends meet the cone; at exactly 60° one end runs parallel to the side and never meets it. The readout’s e is below 1, equal to 1 or above 1 in exactly these three cases (for what e means, see “eccentricity” below). The board never passes through the tip; a cut through the tip gives a point or lines. {#s0hint .hint i18n=text}

::: strings
s0readout: "{cmp} The cut is {kind}. Eccentricity e = sin β ÷ sin 60° = {e}. {shape}"
:::

## Why does the cut ellipse have two foci? Dandelin spheres {#step6 h2=h6t pre=1}

::: strings
nav6: "Dandelin spheres"
:::

::: html step6-1
k6: "Dandelin spheres"
:::

Fit two spheres inside the cone, each touching its side and the plane. **The two points where they touch the plane are the foci**, and every point of the ellipse has the same total distance to them. {#x6p1 .explain}

The proof is Germinal Dandelin’s, from 1822 (<a class="xlink" href="https://en.wikipedia.org/wiki/Dandelin_spheres" rel="noopener">source</a>). Drop two spheres into the cone, one below the plane and one above, and inflate each until it just touches the cone’s side (along a circle) and the plane (at a single point). Those two touching points F₁ and F₂ are the ellipse’s **foci**. The proof needs one fact: **all tangent segments from an outside point to a sphere have the same length**. Take any point P on the ellipse. PF₁ is a tangent from P to the small sphere; so is the stretch of the cone’s **generator** (a straight line on the side through the tip) running from P to the small sphere’s contact circle, so the two are equal. Likewise for the big sphere. Therefore PF₁ + PF₂ equals the length of generator between the two contact circles, which does not depend on where P is. Left (top on narrow screens): side view (pink small sphere, green big sphere, dashed contact circles, thick white generator piece between them). Right (below on narrow screens): the ellipse seen face-on. {#s1e .explain}

::: html step6-2
s1t: "Why is an ellipse cut from a cone the same total distance from two fixed points everywhere?"
lgS1: "Small sphere and focus F₁"
lgS2: "Big sphere and focus F₂"
lgGen: "White = generator piece between the contact circles"
lgP: "White dot = point P on the ellipse"
lgPF1: "PF₁"
lgPF2: "PF₂"
lgBar: "Bottom bars: PF₁ + PF₂ vs the white generator piece (same scale)"
pPos: "Position of P on the ellipse (angle round the centre)"
walkP: "Walk P once round the ellipse"
:::

What to try: press “Walk P once round the ellipse” and watch the two-colour bar under the ellipse: pink and green keep trading length, but together they always match the white bar below. Then raise the tilt β: the small sphere shrinks, the big one grows, the foci move and the white generator piece changes length, yet for any one β, the sum always equals it. The figure shows ellipses only (β from 0° to 40°); for a hyperbola the two spheres sit in opposite cones and the difference of distances is what stays fixed. {#s1hint .hint i18n=text}

::: strings
s1readout: "PF₁ = {d1}, PF₂ = {d2}, sum = {sum}. Generator piece L = {L}; major axis 2a = {a2}. Along the generator from P to the two contact circles: {c1} and {c2} (equal to PF₁ and PF₂). {note}"
:::

## How do you draw an ellipse with two pins and a string? {#step2 h2=h2t pre=1}

::: strings
nav2: "Pins and string"
:::

::: html step2-1
k2: "Pins and string"
:::

The fixed sum that the two spheres gave is exactly what a string gives you: pull it tight round two pins with a pencil and go round. The string keeps its length, so the **sum of the distances** to the pins is fixed and the pencil draws an ellipse. A hyperbola keeps the **difference** fixed. {#x2p1 .explain}

Call the pins F₁ and F₂, 2c apart, and the string length 2a. The pencil tip P then always satisfies PF₁ + PF₂ = 2a, and the pins are the foci. Swap “sum” for “difference”, |PF₁ − PF₂| = 2a, and you get the two branches of a hyperbola. To write equations, put the pins on the x-axis at (−c, 0) and (c, 0) with the origin halfway: the ellipse is x²/a² + y²/b² = 1 with b² = a² − c²; the hyperbola is x²/a² − y²/b² = 1 with b² = c² − a². The **eccentricity** is e = c/a: the further apart the pins (the closer c gets to a), the flatter the ellipse. Planets orbit the Sun on ellipses with the Sun at one focus ([[gravity-orbits#step2|Gravity and orbits: why an orbit swings between two distances]]). {#s2e .explain}

::: html step2-2
s2t: "Without a cone, how do you draw an ellipse or a hyperbola straight onto paper?"
lgF1: "Pin F₁ and PF₁"
lgF2: "Pin F₂ and PF₂"
lgPencil: "White dot = pencil tip P"
lgTrail: "Points the pencil has drawn"
modeSum: "Sum of distances = 2a (ellipse)"
modeDiff: "Difference of distances = 2a (hyperbola)"
aSlider: "a (half the string, or half the difference)"
cSlider: "c (half the pin spacing)"
pencilSlider: "How far the pencil has gone along the curve"
drawLoop: "Draw it once"
clearTrail: "Clear the trace"
:::

What to try: press “Draw it once” and watch the trace build up into an ellipse while the readout’s sum stays at 2a. Then drag only c (keep a fixed): as the pins move apart the ellipse flattens and e grows; push c past a and the string is too short to draw anything. Switch to “Difference” and press “Draw it once”: the pencil traces the right branch, then the left, and the absolute difference stays at 2a; a hyperbola needs c > a. Moving a or c, or switching mode, clears the trace. {#s2hint .hint i18n=text}

::: strings
s2progress: "Traced {c}/{N} points. "
s2readSum: "PF₁ = {d1}, PF₂ = {d2}, sum = {s} (string 2a = {a2}). b = {b}, e = c/a = {e}. Equation: {eq}"
s2readDiff: "PF₁ = {d1}, PF₂ = {d2}, absolute difference = {s} (2a = {a2}). b = {b}, e = c/a = {e}. Equation: {eq}"
s2badSum: "Half the string, a = {a}, is not longer than half the pin spacing, c = {c}: the string is used up just reaching from pin to pin and cannot go round. An ellipse needs a > c."
s2badDiff: "Half the difference, a = {a}, is not smaller than half the pin spacing, c = {c}: two sides of a triangle differ by less than the third, so such points can only sit on the x-axis outside the pins (when a = c) or do not exist at all (when a > c). A hyperbola needs a < c."
:::

## What is eccentricity? {#step1 h2=h1t pre=1}

::: strings
nav1: "Eccentricity"
:::

::: html step1-1
k1: "Eccentricity"
:::

**Eccentricity, e,** says how far a curve is from a circle: 0 is a circle, an ellipse gets longer as e nears 1, exactly 1 is a parabola and above 1 a hyperbola. Earth’s orbit has e = 0.017, almost a circle; Mercury’s has 0.206 (<a class="xlink" href="https://nssdc.gsfc.nasa.gov/planetary/factsheet/" rel="noopener">NASA</a>). {#x1p1 .explain}

Pick a fixed point F (the **focus**) and a fixed line (the **directrix**). For any point P in the plane, measure its distance PF to the focus and its distance PD to the directrix (straight across, at right angles). Join every point with **PF = e · PD**: e < 1 gives an ellipse, e = 1 a parabola, e > 1 the two branches of a hyperbola. This e is the **eccentricity**, the same number as sin β ÷ sin 60° when <a href="#step0">cutting the cone</a> and c/a with <a href="#step2">pins and string</a> (this can be proved, though not here). To keep the curves comparable in size we fix one measurement: the distance from F straight up to the curve is always 1.5. The directrix then sits 1.5 ÷ e to the left of F; the smaller e, the further away it is, and as e → 0 it retreats to infinity and the curve becomes a circle centred on F. Fold a point on to a line, and the crease always touches a parabola; see [[how-paper-folds#ch8|How Many Times Can You Fold a Piece of Paper?, chapter 8]]. {#s3e .explain}

::: html step1-2
s3t: "Can one number line up the circle, ellipse, parabola and hyperbola?"
lgF: "Focus F and PF"
lgDir: "Purple dashes = directrix"
lgCurE: "Curve for the current e"
lgSeenE: "Faint = earlier values of e (the parabola, e = 1, in orange)"
lgPD: "PD (P’s perpendicular distance to the directrix)"
eSlider: "Eccentricity e"
thSlider: "Direction of P (angle seen from F)"
sweepE: "Sweep e from 0.2 to 2.0"
clearGhosts: "Clear the faint curves"
:::

What to try: press “Sweep e from 0.2 to 2.0” and watch the faint curves pile up: small e gives a nearly round ellipse, which stretches as e approaches 1; at e = 1 (orange) one end opens into a parabola; beyond that you get a two-branch hyperbola. Then hold one e and drag the direction of P: PF and PD change together, but their ratio stays at e. With e > 1, turn the direction to around 0° and P jumps to the branch beyond the directrix. {#s3hint .hint i18n=text}

::: strings
s3kind: "e = {e}: {kind}. "
s3dir: "The directrix is {d} to the left of F. "
s3readout: "At this point PF = {pf}, PD = {pd}, PF ÷ PD = {ratio}{branch}."
s3circle: "At e = 0 the directrix is at infinity and the curve is the circle of radius {pf} centred on F."
s3inf: "In this direction P runs off to infinity (this is where the curve opens up); try another angle."
:::

## Why does a focus gather light? {#step3 h2=h3t pre=1}

::: strings
nav3: "Focusing light"
:::

::: html step3-1
k3: "Focusing light"
:::

A parabolic mirror sends parallel light to one point; an elliptical one sends light from one focus to the other. A satellite dish uses the first. In an elliptical whispering gallery, a whisper at one focus is heard at the other, thanks to the second (<a class="xlink" href="https://openstax.org/books/calculus-volume-2/pages/7-5-conic-sections" rel="noopener">OpenStax</a>). {#x3p1 .explain}

Make the curve into a mirror. Light bounces off it by the **law of reflection**: the incoming and outgoing rays make equal angles with the normal, the line at right angles to the mirror ([[reflection-refraction#step0|Reflection and refraction: the angle in equals the angle out]]). Each reflected direction here is computed from the mirror’s normal at its landing point. Press “Fire” and each ray carries a pulse moving at the same speed: since every path has the same length, the pulses reach the focus together. {#s4e .explain}

::: html step3-2
s4t: "Why “focus”? How do parabolic and elliptical mirrors gather light at a point?"
lgMirror: "Mirror"
lgIn: "Incoming light"
lgOut: "Reflected light"
lgFoci: "Foci"
lgPulse: "White dots = pulses moving at equal speed"
mirPar: "Parabolic mirror (parallel light)"
mirEll: "Elliptical mirror (from one focus)"
raySlider: "Number of rays"
fire: "Fire light pulses"
:::

What to try: with the parabolic mirror, press “Fire light pulses”: the white dots fall together, each turns at the mirror, and they squeeze into the focus at the same moment. Add more rays: the readout still says they miss the focus by 0 and the shortest and longest paths still match. Switch to the elliptical mirror and do it again: light leaving the left focus in every direction arrives at the right focus all at once. Everyday uses: satellite dishes and torch reflectors are parabolic (run the light backwards and a source at the focus sends out a parallel beam). The figure uses ideal two-dimensional mirrors, ignoring rough surfaces and diffraction. {#s4hint .hint i18n=text}

::: strings
s4progress: "Pulses {p}% of the way. "
s4readPar: "{n} rays falling straight down: the reflected rays miss the focus by at most {miss} (they all pass through it). Path from the purple dashes to the mirror to the focus: shortest {lo}, longest {hi}, both equal to {Y0} + {f}."
s4readEll: "{n} rays leaving F₁: the reflected rays miss F₂ by at most {miss} (they all pass through it). Path F₁ → mirror → F₂: shortest {lo}, longest {hi}, both equal to 2a = {a2}."
:::

## How do you tell a conic from its equation? {#step4 h2=h4t pre=1}

::: strings
nav4: "From the equation"
:::

::: html step4-1
k4: "From the equation"
:::

Take the **discriminant B² − 4AC** of the squared terms Ax² + Bxy + Cy². Below 0 it is an ellipse (a circle if A = C and B = 0), equal to 0 a parabola, above 0 a hyperbola (<a class="xlink" href="https://en.wikipedia.org/wiki/Conic_section" rel="noopener">Wikipedia</a>). A few equations degenerate into a point or lines, or have no graph at all. {#x4p1 .explain}

::: html step4-2
c5q: "Graph of Ax² + Bxy + Cy² + Ey = 1"
lgQ: "Cyan = points that satisfy the equation"
lgQb: "The box: x and y from −4 to 4"
q4p1: "Circle"
q4p2: "Ellipse"
q4p3: "Parabola"
q4p4: "Hyperbola"
q4p5: "Tilted ellipse"
q4A: "A, coefficient of x²"
q4B: "B, coefficient of xy"
q4C: "C, coefficient of y²"
q4E: "E, coefficient of y"
:::

Press “Ellipse”, then drag C slowly past 0. While C is positive the curve is closed; at C = 0 it is two parallel lines; once C is negative it opens into a hyperbola. Then press “Parabola” and drag E to 0 to see it degenerate. The full equation can also have an x term, Dx. It does not enter B² − 4AC, so the test for the family stays the same. It can move the curve and change its size, and it can decide whether the graph is degenerate: y² = 1 is two parallel lines, but y² + x = 1 is a parabola. {#x4p2 .explain}

::: strings
q4ro: "A = {a}, B = {b}, C = {c}, E = {e}: B² − 4AC = {d}, {sign}. The graph is {kind}. {note}"
q4neg: "below 0"
q4zero: "equal to 0"
q4pos: "above 0"
qk_circle: "a circle"
qk_ellipse: "an ellipse"
qk_parabola: "a parabola"
qk_hyperbola: "a hyperbola"
qk_point: "a single point (an ellipse shrunk to nothing)"
qk_cross: "two crossing lines (a degenerate hyperbola)"
qk_parallel: "two parallel lines (a degenerate case)"
qk_line: "one straight line (a degenerate case)"
qk_none: "empty: no real point satisfies the equation"
q4rot: "B is not 0, so the curve’s axes are tilted."
q4out: "The curve lies outside the box."
:::

## Conic sections: worked examples {#step7 h2=h7t pre=1}

::: strings
nav7: "Examples"
:::

::: html step7-1
k7: "Examples"
:::

::: html step7-2
x7l1i0: "<strong>Foci and eccentricity of x²/25 + y²/9 = 1:</strong> a = 5, b = 3, c = √(25 − 9) = 4. The foci are (−4, 0) and (4, 0), e = 4 ÷ 5 = <strong>0.8</strong>, and every point is 2a = 10 in total from the two foci."
x7l1i1: "<strong>The hyperbola x²/9 − y²/16 = 1:</strong> c = √(9 + 16) = 5, e = 5 ÷ 3 ≈ <strong>1.67</strong>, and the asymptotes (the two straight lines the branches get ever closer to) are y = ±(4/3)x. Note the plus sign here and the minus sign for the ellipse."
x7l1i2: "<strong>The focus of a dish:</strong> it is 60 cm across and 9 cm deep, with cross-section y = x²/(4f). At the rim x = 30 and y = 9, so f = 30² ÷ (4 × 9) = <strong>25 cm</strong>: the receiver goes 25 cm in front of the bottom of the dish."
x7l1i3: "<strong>Which curve is x² + xy + y² = 1?</strong> B² − 4AC = 1 − 4 = −3, below 0: an <strong>ellipse</strong>. The xy term tilts it."
:::

## Common questions about conic sections {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

Is a circle an ellipse? {#x8h1 .sub tag=h3 i18n=text}

A circle can be seen as an ellipse whose two foci coincide: a = b and e = 0. Some books count it as a special ellipse, others list it separately. For what is special about circles, see [[circle-angles|inscribed angles]]. {#x8p2 .explain}

Is one branch of a hyperbola a parabola? {#x8h3 .sub tag=h3 i18n=text}

No. A hyperbola gets ever closer to two straight lines, its asymptotes. A parabola has no asymptotes; the farther out you go, the closer its two arms come to being parallel. {#x8p4 .explain}

Where do conic sections turn up in real life? {#x8h5 .sub tag=h3 i18n=text}

The rim of a cup seen at a slant is an ellipse. A thrown ball follows a parabola when air resistance is small. A lamp with a round shade next to a wall throws a hyperbola of light on it, because the wall is parallel to the axis of the cone of light. [[kepler-orbits|Planets’ orbits]] are ellipses with the Sun at one focus. {#x8p6 .explain}

What if the plane goes through the tip of the cone? {#x8h7 .sub tag=h3 i18n=text}

The cut degenerates into a point, a single line or two crossing lines (<a class="xlink" href="https://en.wikipedia.org/wiki/Conic_section" rel="noopener">Wikipedia</a>). {#x8p8 .explain}

How do you graph an equation with an xy term? {#x8h9 .sub tag=h3 i18n=text}

Turn the axes to match the curve and the xy term disappears. Those two directions are the eigenvectors of the coefficient matrix; see [[eigenvectors#step4|eigenvectors: straightening a tilted ellipse]]. {#x8p10 .explain}

## Summary and formulas {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s5fin: "A plane shallower than the cone’s side gives a closed cut (circle, ellipse); parallel to the side, a parabola; steeper than the side, a hyperbola. On an ellipse the <strong>sum</strong> of the distances to the two foci is fixed; on a hyperbola, the <strong>difference</strong>. <strong>PF = e · PD</strong> lines them up by eccentricity: 0 is a circle, below 1 an ellipse, exactly 1 a parabola, above 1 a hyperbola. Given an equation, check the sign of B² − 4AC."
formula: "On the cone: e = sin β ÷ sin(side angle)\nEllipse: PF₁ + PF₂ = 2a, x²/a² + y²/b² = 1, b² = a² − c²\nHyperbola: |PF₁ − PF₂| = 2a, x²/a² − y²/b² = 1, b² = c² − a²\nAll of them: PF = e · PD, e = c/a"
boundary: "Scope: the plane never passes through the cone’s tip, and the cone’s half-angle is fixed at 30°. The two-sphere figure covers ellipses only; the proof for the hyperbola is similar. The mirrors are ideal and two-dimensional; real reflectors are paraboloids of revolution."
linksTitle: "Where to go next"
lk1: "→ Parabola: meet the parabola through y = ax², its direction and width"
lk2: "→ Gravity and orbits: why a planet’s elliptical orbit swings between two distances"
lk3: "→ Reflection and refraction: angle in equals angle out, the basis of focusing"
:::
