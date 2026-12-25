---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Polygon angle sum steps"
pageTitle: "Interior and Exterior Angles of a Polygon"
tagline: "The interior angles of an n-sided polygon add up to (n − 2) × 180°, and the exterior angles always make 360°. Tear a triangle’s corners off, cut polygons apart and walk round the edge to see why, then use the formula to find sides and lay tiles."
foot: "Polygon Angles · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Interior Angles of a Polygon: Sum Formula, Table, Examples"
category: "Mathematical Foundations"
stage: "Junior High"
langLabel: "Language"
straight: "a straight line"
c2a: "{n}-gon"
c2b: "Angle sum against n (dots = values you tried)"
:::

## What is the sum of the interior angles of a polygon? {#step2 h2=h2t pre=1}

::: strings
nav2: "Sum formula"
:::

::: html step2-1
k2: "Sum formula"
:::

**The interior angles of an n-sided polygon add up to (n − 2) × 180°**, and the exterior angles add up to 360° (<a class="xlink" href="https://en.wikipedia.org/wiki/Internal_and_external_angles" rel="noopener">Wikipedia</a>). From one corner you can cut an n-gon into n − 2 triangles, and each triangle’s angles add up to 180°. {#x2p1 .explain}

**Example:** the angles of a hexagon add up to (6 − 2) × 180° = 4 × 180° = **720°**. In a regular hexagon each one is 720° ÷ 6 = **120°**. The angles round a single point decide whether a crease pattern folds flat; see [[how-paper-folds#ch6|How Many Times Can You Fold a Piece of Paper?, chapter 6]]. {#x2p2 .explain}

Cut one up and see where the formula comes from {#x2h3 .sub tag=h3 i18n=text}

An **n-gon** is a closed shape with n sides and n corners. The idea is to cut it into triangles, because <a href="#step0">a triangle’s angles</a> add up to 180°. Every polygon in this figure is **convex**: every interior angle is below 180°, so nothing is dented inwards. Cut one: from a single corner, draw the **diagonals** (segments joining two corners that are not neighbours). An n-gon has n − 3 of them from one corner, which cut it into n − 2 triangles; together the triangles’ angles make up exactly the polygon’s angles, so the sum is (n − 2) × 180°. Cut two: join one inside point to every corner, giving n triangles. Their angles include the full turn of 360° around that inside point, which is not part of any polygon angle, so subtract it: n × 180° − 360°. Simplify either one and you get the same expression. {#s2e .explain}

::: html step2-2
s2t: "What do the interior angles of an n-sided polygon add up to?"
nSides: "n (number of sides)"
cutVertex: "Cut from one corner"
cutCentre: "Cut from an inside point"
cutPlay: "Make the cuts one by one"
reshape: "New shape"
:::

What to watch: keep “Cut from one corner”, press “Make the cuts one by one” and count the triangles — always two fewer than n. Then drag n; the graph logs every n you try, and the dots all lie on one straight line: each extra side adds 180°. Press “New shape”: every angle changes, the sum does not. Last, switch to “Cut from an inside point” and compare the two calculations. {#s2hint .hint i18n=text}

::: strings
s2prog: "{k}/{K} cuts made · "
s2list: "Each angle: {list}. "
s2rV: "Diagonals from corner 1: {d}. Triangles: {t}. {t} × 180° = {f}°. The {n} angles measured from the coordinates add up to {m}°."
s2rC: "An inside point cuts it into {n} triangles: {n} × 180° = {big}°. The {o}° turn around the middle is not a polygon angle; take it off and {f}° is left. The {n} angles measured from the coordinates add up to {m}°."
:::

## How big is each angle of a regular polygon, and how do you find the number of sides? {#step5 h2=h5t pre=1}

::: strings
nav5: "Angle table"
:::

::: html step5-1
k5: "Angle table"
:::

A **regular polygon** has all its sides equal and all its interior angles equal. An **exterior angle** is the angle between one side extended and the next side; with the interior angle it makes a straight line (<a href="#step3">all the exterior angles add up to 360°</a>). In a regular n-gon **each interior angle is (n − 2) × 180° ÷ n** and each exterior angle is 360° ÷ n. The two add up to 180°. {#x5p1 .explain}

::: html step5-2
x5t2r0a: "Regular polygon"
x5t2r0b: "Sides n"
x5t2r0c: "Interior sum"
x5t2r0d: "Each interior"
x5t2r0e: "Each exterior"
x5t2r1a: "Triangle"
x5t2r2a: "Square"
x5t2r3a: "Pentagon"
x5t2r4a: "Hexagon"
x5t2r5a: "Heptagon"
x5t2r6a: "Octagon"
x5t2r7a: "Nonagon"
x5t2r8a: "Decagon"
x5t2r9a: "Dodecagon"
:::

Find the number of sides from an angle {#x5h3 .sub tag=h3 i18n=text}

Find the exterior angle first: 180° − interior. The exterior angles add up to 360°, so **n = 360 ÷ (180 − interior)**, with the angle in degrees. If that is not a whole number, no such regular polygon exists. {#x5p6 .explain}

::: html step5-3
x5l4i0: "<strong>Each interior angle is 156°:</strong> exterior = 180° − 156° = 24°, so the number of sides is 360 ÷ 24 = <strong>15</strong>."
x5l4i1: "<strong>The interior angles add up to 1440°:</strong> n − 2 = 1440 ÷ 180 = 8, so n = <strong>10</strong>."
x5l4i2: "<strong>Can each interior angle be 100°?</strong> The exterior angle is 80° and 360 ÷ 80 = 4.5, not a whole number, so <strong>no regular polygon has this angle</strong>."
:::

::: html step5-4
c7a: "Equal angles all the way round: does the walk meet its start?"
a7l: "Each interior angle"
:::

::: strings
s7yes: "Interior angle {a}°, exterior angle {e}°: 360 ÷ {e} = {q}, a regular polygon with {k} sides."
s7no: "Interior angle {a}°, exterior angle {e}°: 360 ÷ {e} {eq} {q}, not a whole number. After {k} sides you are not back at the start (orange dot), and one more side (dashed pink) goes past it. No such regular polygon exists."
:::

What to watch: drag right from 100° and see which angles meet the start exactly. 60°, 90°, 108°, 120°, 135°, 140°, 144° and 150° do; most of those between do not. Then go to 178°: each turn is only 2°, so it takes 180 sides to get round. {#x5p7 .hint i18n=text}

::: html step5-5
quizPrompt: "Think: each interior angle of a regular polygon is 162°. How many sides does it have?"
quizA: "18"
quizB: "20"
quizC: "24"
check: "Check"
:::

A regular pentagon also hides the golden ratio, between its diagonal and its side; see [[is-the-golden-ratio-real#ch4|the golden ratio]]. {#x5p5 .explain}

## What do the angles of a triangle add up to? Tear them off and see {#step0 h2=h0t pre=1}

::: strings
nav0: "Triangle"
:::

::: html step0-1
k0: "Triangle"
:::

The three angles of any triangle add up to **180°** (<a class="xlink" href="https://openstax.org/books/prealgebra-2e/pages/9-3-use-properties-of-angles-triangles-and-the-pythagorean-theorem" rel="noopener">OpenStax</a>). Two angles therefore give you the third: if two are 50° and 60°, the last is 180° − 50° − 60° = **70°**. {#x0p1 .explain}

A triangle has three **interior angles**: at each corner, the angle between the two sides that opens towards the inside of the shape. Call them α (at A), β (at B) and γ (at C). Angles are measured in **degrees**: a full turn is 360°, a half turn 180°. A half-turn angle has its two arms pointing in opposite directions along one line; it is called a **straight angle** ([[clock-angles#step0|Clock angles: how a 360° turn is shared between the hands]]). The base AB stays put; two sliders move corner C. All three angles are computed from the corner coordinates, not read off a protractor. {#s0e .explain}

::: html step0-2
c0a: "Triangle ABC"
c0b: "Triangles you tried: angles laid end to end"
lgA: "α (at A)"
lgB: "β (at B)"
lgC: "γ (at C)"
cx: "Corner C, left–right"
cy: "Corner C, height"
tear: "Tear off the corners and join them"
:::

What to watch: drag only “Corner C, left–right” first and see the angles trade off: when some grow, others shrink. Each time you let go, the log adds a row, and the three coloured pieces end at the 180° line every time. Then press “Tear off the corners”: the three wedges slide down to one point and close up into a half disc. Change the shape and tear again. This is measuring, not proving; for the reason it is always 180°, see the parallel-line proof further down. {#s0hint .hint i18n=text}

::: strings
untear: "Put the corners back"
s0readout: "α = {a}°, β = {b}°, γ = {c}°; the three angles add up to {s}°."
s0hist: "Triangles logged: {k}. Their angle sums range from {lo}° to {hi}°."
s0torn: "The corners now meet at one point: α, γ and β side by side, and the two outer edges form one straight line — together they make a straight angle."
:::

## How do you prove that a triangle’s angles add up to 180°? {#step6 h2=h6t pre=1}

::: strings
nav6: "Proof"
:::

::: html step6-1
k6: "Proof"
:::

Measuring can be off, and it only covers the triangles you tried. A line through one corner, parallel to the opposite side, proves it for every triangle. {#x6p1 .explain}

Draw the line ℓ through corner C **parallel** to the base AB (parallel: two lines in a plane that never meet). We use one fact you have met before: when a third line cuts across two parallel lines, the two angles at the ends of the “Z” it makes are equal. They are called **alternate angles**. Side CA is such a crossing line, so the angle it makes with ℓ at C equals the angle it makes with AB at A — that is α, the triangle’s angle at A. Side CB gives β the same way. So at C, along the line ℓ, three angles sit side by side: α, γ, β. Together they fill a straight angle on ℓ: 180°. Press “Next stroke” to draw it one stroke at a time. Off the flat plane this parallel line fails; see [[is-math-invented-or-discovered#ch4|Is Math Invented or Discovered?, chapter 4]]. {#s1e .explain}

::: html step6-2
c1a: "Line ℓ through C, parallel to AB"
next: "Next stroke"
restart: "Start over"
:::

What to watch: press “Next stroke” three times and look for the new line or angle each time, then read the line below. Once it is all drawn, move C with the sliders: ℓ slides along with C, its left and right angles stay equal to α and β, and the three angles always fill a straight line. The proof rests on “alternate angles between parallel lines are equal”, which holds only on a flat plane (the summary shows what happens on a sphere). {#s1hint .hint i18n=text}

::: strings
s1st0: "Nothing drawn yet: just the triangle, with α = {a}°, β = {b}°, γ = {c}°."
s1st1: "Stroke 1/3: line ℓ through C, parallel to AB."
s1st2: "Stroke 2/3: the angle between ℓ (left) and CA is {l}°, and α at A is {a}° — equal, the alternate angles at the two ends of the cyan Z."
s1st3: "Stroke 3/3: the angle between ℓ (right) and CB is {r}°, equal to β. Three angles sit side by side at C: {l}° + {c}° + {r}° = {s}°, exactly filling one side of line ℓ — a straight angle."
:::

## What do the angles of a quadrilateral add up to? {#step1 h2=h1t pre=1}

::: strings
nav1: "Quadrilateral"
:::

::: html step1-1
k1: "Quadrilateral"
:::

**360°.** One diagonal splits a quadrilateral into two triangles, and 2 × 180° = 360°. A rectangle shows it at a glance: four right angles, 4 × 90° = 360°. Set n to 4 in <a href="#step2">the cutting figure of “Sum formula”</a> to see one diagonal make two triangles. {#x1p1 .explain}

::: html step1-2
x1l2i0: "<strong>The fourth angle:</strong> if three angles are 80°, 95° and 110°, the fourth is 360° − 285° = <strong>75°</strong>."
x1l2i1: "<strong>Parallelogram:</strong> if one angle is 70°, the opposite one is 70° too, and the other two are (360° − 140°) ÷ 2 = <strong>110°</strong> each."
x1l2i2: "<strong>Angles in a ratio:</strong> if the four are in the ratio 1 : 2 : 3 : 4, one part is 360° ÷ 10 = 36°, and the angles are <strong>36°, 72°, 108° and 144°</strong>."
:::

## Why do the exterior angles always add up to 360°? {#step3 h2=h3t pre=1}

::: strings
nav3: "Exterior angles"
:::

::: html step3-1
k3: "Exterior angles"
:::

Because walking once round the edge turns you through exactly one full turn. Take one exterior angle at each corner and they add up to **360°**, however many sides there are. In a regular 12-gon each one is 360° ÷ 12 = 30°. {#x3p1 .explain}

Walk along the sides of a polygon until you are back at the start. At each corner you swing from your old heading onto the next side; that swing is the corner’s **exterior angle**: the angle between one side extended (the dashed line) and the next side. The exterior and interior angles together make a straight line, so exterior = 180° − interior. On a convex polygon every turn is to the left and less than a half turn, and after one lap your heading is back where it began, so the turns add up to exactly one full turn, 360° ([[symmetry-rotation#step2|Symmetry: how far a shape turns before it matches itself]]). Add up the n equations “interior + exterior = 180°”: angle sum + 360° = n × 180°, the same formula again. {#s3e .explain}

::: html step3-2
c3a: "Dashes: side extended · wedges: exterior angles"
c3b: "Each turn laid after the last"
walkOne: "Walk one side"
walkAll: "Walk the whole lap"
regular3b: "Regular polygon"
walkReset: "Back to the start"
:::

What to watch: press “Walk one side” a few times. The arrow walks to the next corner and turns; that corner’s exterior angle appears, and a piece of the same colour joins the disc. Then press “Walk the whole lap” and watch the disc close up. Try “New shape” or another n and walk again: the exterior angles all differ, the disc always closes exactly once. Last, press “Regular polygon” and walk again: all the exterior angles are the same, 360° ÷ n each. {#s3hint .hint i18n=text}

::: strings
start: "start"
s3readout: "Walked {k}/{n} sides; turned {s}° in total at {k} {w}."
cornerOne: "corner"
cornerMany: "corners"
s3done: "Back at the start, facing the same way: the {n} exterior angles add up to {s}°, one full turn. At every corner interior = 180° − exterior, so the angle sum = {n} × 180° − 360° = {f}° (measured: {m}°)."
:::

## Does the formula work for concave polygons? {#step4 h2=h4t pre=1}

::: strings
nav4: "Concave"
:::

::: html step4-1
k4: "Concave"
:::

Yes, as long as no sides cross. The five angles of a dented pentagon still add up to 540°, with the dented one over 180°. {#x4p1 .explain}

Push one corner inwards and you get a **concave polygon**: one interior angle is over 180°, so the shape has a dent. An angle over 180° is called a **reflex angle**. Use the walking view: the exterior angle is the turn you make at a corner. At the dented corner you turn **right**, so count that turn as negative; everywhere else you still turn left. As long as no two sides cross (a **simple polygon**), the left and right turns net out to one full turn, 360°, and the angle sum is still (n − 2) × 180°. Shapes whose sides cross, such as a five-pointed star, are outside that rule. {#s4e .explain}

::: html step4-2
s4t: "If the polygon is dented inwards, does the formula still hold?"
c4b: "Turns added up; right turns go backwards"
push: "Push corner 1 inwards"
shapeDent: "Dented pentagon"
shapeStar: "Five-pointed star"
walkLap: "Walk one lap"
:::

What to watch: drag “Push corner 1 inwards” slowly to the right. The angle at corner 1 grows, turns pink once it passes 180°, and the angle sum in the readout stays at 540° throughout. Press “Walk one lap” and watch the disc step backwards at the pink corner, then still stop at 360°. Then pick “Five-pointed star” and walk it: the disc goes round twice. {#s4hint .hint i18n=text}

::: strings
sep: ", "
c4dent: "Pentagon: pink = an angle over 180°"
c4star: "Star: the five sides cross each other"
s4prog: "{k}/5 corners passed · "
s4rConvex: "The five angles: {list}; sum = {s}°. Every angle is still below 180° — a convex pentagon, where each corner is a left turn; net turn {t}°."
s4rDent: "The five angles: {list}; sum = {s}°. Corner 1 is {r}°, over 180°; there you turn right by {x}° (counted as −{x}°), the other four corners are left turns, and the net turn is still {t}°."
s4rStar: "The star’s sides cross, so it is not a simple polygon. Walking its five sides you turn left by {e}° at every point, {t}° in all — two full turns. The five point angles add up to {s}°, not (5 − 2) × 180° = 540°. The formula is only for simple polygons."
:::

## Which regular polygons can tile a floor? {#step7 h2=h7t pre=1}

::: strings
nav7: "Tiling"
:::

::: html step7-1
k7: "Tiling"
:::

With one kind of regular polygon, **only triangles, squares and hexagons** can. The angles that meet at a point must make exactly 360°. 60°, 90° and 120° divide 360° evenly; the pentagon’s 108° does not. Would any four-sided shape do? See [[which-shapes-tile-a-floor#ch2|What Is a Tessellation?, chapter 2]]. {#x7p1 .explain}

For tiles meeting at one point to close up, “360° ÷ one interior angle” has to be a whole number. The picture puts tile after tile round the middle point until one more would overlap; the pink wedge is the gap that is left, and the dashed outline is the next tile that does not fit. {#s5e .explain}

::: html step7-2
s5t: "Can tiles of one regular polygon cover a floor without gaps?"
nRegular: "n of the regular n-gon"
place: "Place the tiles one by one"
:::

What to watch: drag n from 3 to 12 and notice when the pink gap disappears. Only n = 3, 4 and 6 close up: six triangles, four squares or three hexagons (the cells of a honeycomb are hexagons). From n = 7 on, each angle is over 120°, so two tiles fall short of a full turn and three overshoot — it never closes again. {#s5hint .hint i18n=text}

::: strings
correct: "Right. Exterior angle = 180° − 162° = 18°, and 360° ÷ 18° = 20, so it has 20 sides."
wrong: "Not quite. Work out one exterior angle first (180° − interior), then remember that, walking once round, the exterior angles add up to exactly 360°."
gapLbl: "gap {g}°"
c5a: "Regular {n}-gons sharing one corner"
s5prog: "{k}/{K} tiles placed · "
s5readout: "Each angle of a regular {n}-gon = ({n} − 2) × 180° ÷ {n} = {a}°. 360° ÷ {a}° {eq} {q}, so {fit} tiles fit: "
s5fit: "they close up exactly — this tile covers a floor."
s5gap: "a {g}° gap is left, and one more tile would overlap by {o}° — no tiling."
:::

## Common questions about polygon angles {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

How many diagonals does a polygon have? {#x8h1 .sub tag=h3 i18n=text}

n(n − 3) ÷ 2. Each corner has n − 3 of them, but every diagonal gets counted from both ends. A hexagon has 6 × 3 ÷ 2 = 9. {#x8p2 .explain}

What does an exterior angle of a triangle equal? {#x8h3 .sub tag=h3 i18n=text}

The sum of the two interior angles it does not touch. With angles of 50°, 60° and 70°, the exterior angle next to 70° is 180° − 70° = 110° = 50° + 60°. {#x8p4 .explain}

Can a triangle have two right angles, or two obtuse ones? {#x8h5 .sub tag=h3 i18n=text}

No. Two right angles already use up 180° and leave nothing for the third; two obtuse angles go over 180°. {#x8p6 .explain}

If the number of sides doubles, does the angle sum double? {#x8h7 .sub tag=h3 i18n=text}

No, work it out again. A quadrilateral has 360°, an octagon has (8 − 2) × 180° = 1080°, three times as much. Each extra side adds 180°. {#x8p8 .explain}

What do the five points of a star add up to? {#x8h9 .sub tag=h3 i18n=text}

180°. The sides of a five-pointed star cross, so the pentagon’s 540° does not apply. Choose the star in <a href="#step4">the concave figure</a> to see it. {#x8p10 .explain}

## Summary: three routes, one formula {#step9 h2=h9t pre=1}

::: strings
nav9: "Summary"
:::

::: html step9-1
k9: "Summary"
:::

::: html step9-2
s6fin: "Triangle: draw the line through one corner parallel to the opposite side, and the three angles fill a straight angle — 180°. n-gon: cut it into n − 2 triangles; or cut it into n from an inside point and remove the turn in the middle; or walk round it, where the exterior angles make one 360° turn. All three routes land on the same result."
formula: "α + β + γ = 180°\nangle sum = (n − 2) × 180°\nexterior sum = 360°"
boundary: "Where it applies: simple polygons in a flat plane (no sides crossing), convex or concave, with right turns at dents counted as negative exterior angles. It fails for shapes whose sides cross, like the star. It also fails on curved surfaces: on a globe, walk from the North Pole down two meridians to the equator and join them along the equator. Meridians meet the equator at right angles, so the two bottom angles already make 180°, and the angle at the pole pushes the total past 180° — a sphere has no equal alternate angles between parallel lines."
linksTitle: "Where to next"
lk1: "→ Inscribed angles: a triangle’s exterior angle and an isosceles triangle prove the inscribed angle is half the central one"
lk2: "→ Symmetry and rotation: a regular n-gon matches itself after turning 360° ÷ n"
lk3: "→ Clock angles: reading the angle between the two hands"
lk4: "→ Pythagorean theorem: another proof by cutting a shape up and rearranging it"
:::
