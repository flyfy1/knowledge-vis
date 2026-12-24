---
lang: en
---

::: strings
languageLabel: Language
back: ← Knowledge Index
navLabel: Step navigation
catBadge: Earth & Space
stageBadge: Junior High
foot: Contour Lines · Built by Claude Sonnet via Mini Claude Code · static bilingual page
docTitle: "Contour Lines: What They Are and How to Read Them"
pageTitle: Contour Lines
tagline: The rings on a map come from slicing a hill at equal heights and looking straight down: where the rings crowd together, the ground is steep.
:::

## What is a contour line? {#step0 h2=s0t}

::: strings
nav0: 0 Sliced hill
:::

Step 0 · Sliced hill {#s0k .step-kicker i18n=text}

A **contour line** is a line on a map that joins points of equal **elevation**, the height above sea level in metres. Walk along one and you go neither up nor down; cross from one to the next and you climb or drop by a fixed step, the **contour interval**. Reading a contour map comes down to two questions: how close together are the lines, and which way do the heights rise? {#s0a .explain}

::: html step0-2
foH1: "What you see on the map"
foH2: "What the ground does"
fo1: "Lines close together"
fo1a: "Steep slope"
fo2: "Lines far apart"
fo2a: "Gentle slope"
fo3: "Closed rings, heights rising inwards"
fo3a: "A hill; the summit is inside the last ring"
fo4: "Closed rings, heights falling inwards (often with small ticks pointing in)"
fo4a: "A hollow or a crater"
fo5: "V or U shapes pointing uphill"
fo5a: "A valley; a stream may run down it"
fo6: "V or U shapes pointing downhill"
fo6a: "A ridge: high ground running out from a summit"
fo7: "Two sets of rings with a gap between them"
fo7a: "Two summits with a lower pass (a saddle) between"
fo8: "Several lines running into one"
fo8a: "A cliff"
:::

Heights are printed on some lines, and every fifth line is usually drawn thicker. Steps 1 to 4 let you test these rules on made-up hills. {#s0b .explain}

Paper is flat, a hill is 3D — where do the rings come from? {#s0h2 .sub tag=h3 i18n=text}

Imagine slicing the hill with a horizontal plane at height H. Every point where the plane meets the surface is at height H, so that curve is one contour line. Slice at equal height steps, look straight down, and you get rings. Drag “slice height”: the top picture is a side view of the hill, the bottom is the map seen from above, and the contours already cut stay on it. The side view runs through the middle of the main peak, so the small knoll at lower right shows only on the map. {#s0e .explain}

::: html step0-1
s0stage: Top: a side cross-section of the hill and the horizontal slicing plane; bottom: the map from directly above, one contour every 10 m; the orange line is the current slice, the thick white one is 50 m
s0canvas: A side cross-section of the hill and its contour map: as the slicing plane rises, rings appear one by one
s0h: Slice height
s0reset: Put the plane back on the ground
:::

Takeaway: each cut gives one line, and here the cuts are 10 m apart. The terrain is made up; real maps choose the interval to suit scale and terrain (such as 5, 10 or 20 m). {#s0result .readout i18n=text}

::: strings
s0ro: Slice height {h} m: contour lines cut so far: {n} (one every {iv} m); the highest is at {top} m.
s0roNone: Slice height {h} m: no contour line cut yet (there is one every {iv} m).
:::

## Why does crowded contour spacing mean a steep slope? {#step1 h2=s1t}

::: strings
nav1: 1 Spacing = steepness
:::

Step 1 · Spacing = steepness {#s1k .step-kicker i18n=text}

This step asks: how do you read steepness from contour spacing? Neighbouring contours differ by a fixed height (the 10 m interval). If the horizontal distance between them is short, the ground rises 10 m over a short run, so it is steep; a long distance means a gentle slope. The **slope angle** is the angle between the ground and the horizontal. Drag the two sliders to move the probe and read the arrow (uphill), the horizontal gap between neighbouring lines, and the slope angle. {#s1e .explain}

::: html step1-1
s1stage: Map: the orange dot is the probe, the arrow points steepest uphill, and the cyan segment measures the horizontal gap between neighbouring contours here
s1canvas: Contour map of a hill: the probe’s uphill direction and the gap between neighbouring contours at that spot
s1x: Probe left–right
s1y: Probe up–down
:::

Takeaway: the closer the contours, the shorter the gap and the steeper the slope; the sparser, the gentler. Slope comes from a finite difference; the map is 1000 m wide with made-up heights, and the gap idea holds where neighbouring lines run roughly parallel. {#s1result .readout i18n=text}

::: strings
s1roTop: "Probe altitude {z} m: this is the summit. The ground is level here, so there is no neighbouring line to measure to."
s1ro: Probe altitude {z} m; the horizontal gap between neighbouring contours ({iv} m apart) is about {d} m and the slope is about {a}° ({kind}).
s1gentle: gentle slope
s1mid: moderate slope
s1steep: steep slope
s1flat: almost flat, contours very far apart
:::

## Should the contour interval be big or small — can a small knoll be lost? {#step2 h2=s2t}

::: strings
nav2: 2 Interval & detail
:::

Step 2 · Interval & detail {#s2k .step-kicker i18n=text}

This step asks: the larger the interval, what does the map lose? Pick a terrain and drag the interval: a small interval gives many lines and lots of detail but a crowded map; a large one is clean but a bump smaller than one interval (like a knoll) can vanish, unless a line happens to cross it. {#s2e .explain}

::: html step2-1
s2stage: The same terrain drawn with different intervals: numbers are the line’s altitude in metres, every 5th line labelled
s2canvas: Contour map of the chosen terrain: a larger interval gives fewer lines and small bumps disappear
s2ter: Terrain
s2iv: Contour interval
:::

Takeaway: a bump taller than one interval always shows; a lower one shows only if a line happens to cross it. A larger interval gives a more generalised map, a smaller one more detail. Holds for this made-up terrain, drawn from a regular grid, so lines are slightly jagged. {#s2result .readout i18n=text}

::: strings
s2ro: {ter}: highest point about {top} m, interval {iv} m, contour lines drawn: {n}. {note}
s2lost: Note: at this interval no line makes a separate ring around the smaller rise; at most a bulge in the lines hints at it.
s2ok: Note: at this interval the main landforms are all drawn.
:::

What do a summit, a ridge, a valley, a saddle and a basin look like? {#s2h2 .sub tag=h3 i18n=text}

A **ridge** is a raised spine running out from a summit. A **valley** is a trough with higher ground on both sides. A **saddle** is the low point between two summits, shaped like a horse’s saddle. A **basin** is a hollow with higher ground all around. Here they all are on a different made-up upland, with a line every 20 m. Press a button: the map circles the landform and draws a cut through it, the 3-D view marks the same place with a pin, and the profile shows the ground along the cut. Look at the shape first, then go back to the map and check three things: do the lines close, which way do they bend, and do the numbers rise or fall inwards? The 3-D view doubles the heights so that the relief shows. {#s2lf .explain}

::: html step2-2
lfMap: "Contour map (interval 20 m)"
lf3d: "3-D view"
lfLgHi: "selected landform"
lfLgCut: "where the profile runs"
lfLgIdx: "thick: 100 m"
fPeak: "Summit"
fRidge: "Ridge"
fValley: "Valley"
fSaddle: "Saddle"
fBasin: "Basin"
:::

The basin is the one to remember: its rings look just like those of a summit, and only the numbers tell them apart. {#s2lf2 .explain}

::: strings
lfCut: "Profile along the orange line (m)"
rdPeak: "Summit: elevation {h} m. It sits inside the closed 180 m ring; from outside in, the 140, 160 and 180 m rings climb one after another. The profile is high in the middle and low on both sides."
rdRidge: "Ridge: this point is at {h} m. A profile across the ridge is low on both sides and high in the middle; on the map the contours here bulge south-west, toward lower ground. Follow the ridge north-east and it climbs all the way to the summit."
rdValley: "Valley: this point is at {h} m. A profile across the valley is high on both sides and low in the middle; on the map the contours here bulge north, toward higher ground. Follow the valley floor south and it keeps dropping; rainwater leaves the map this way."
rdSaddle: "Saddle: elevation {h} m, between two summits ({p1} m and {p2} m). Along the line joining them it is the lowest point; across that line it is the highest. Each 80 m line rings one summit, while the 60 m line wraps both together."
rdBasin: "Basin: the floor is at {h} m. The 60 m line appears twice here, an inner ring and an outer ring, and the ring of high ground between them is at least {rim} m even at its lowest point, so inside the inner ring is lower still. The profile is low in the middle and high on both sides. Without the numbers it would be hard to tell from a summit."
:::

## Put a drop of water on a slope — which way does it flow? {#step3 h2=s3t}

::: strings
nav3: 3 Where water goes
:::

Step 3 · Where water goes {#s3k .step-kicker i18n=text}

This step asks: which way does water flow over the terrain, and how does that relate to contour lines? Water flows along the **steepest downhill direction**, which is perpendicular to the contours. Pick a terrain, set where the drop starts, press “Release water”, and watch the path cross every contour at a right angle and see where it ends. Where water has cut into the ground and exposed layers of rock, see [[how-rocks-form#ch7|The Rock Cycle, chapter 7]] for how to tell which is older. {#s3e .explain}

::: html step3-1
s3stage: Map: the blue dot is where the drop starts and the blue line is its path (growing as it goes); every step is perpendicular to the contour at that spot
s3canvas: A water path on the map: crossing contours at right angles, from high ground to low
s3ter: Terrain
s3x: Drop left–right
s3y: Drop up–down
s3go: Release water
s3reset: Clear the flow
:::

Takeaway: water follows the steepest downhill direction, perpendicular to the contours, so ridges split flow, valleys collect it, and a basin traps it. Holds for terrain shape only, ignoring soil absorption and volume; the path uses fixed steps down the gradient. {#s3result .readout i18n=text}

::: strings
s3ro0: Set the position, then press “Release water”.
s3roEdge: The water ran from {z0} m down to {z1} m and left the map edge; the path is about {len} m long.
s3roFlat: The water ran from {z0} m down to {z1} m and stopped where the ground is almost level; the path is about {len} m long.
s3roPit: The water ran from {z0} m down to {z1} m and stopped in a hollow (higher all around); the path is about {len} m long.
:::

Rain on a whole landscape: where do the drops meet? {#s3h2 .sub tag=h3 i18n=text}

This is the upland from step 2 again. Drop rain on it with the buttons, or tap anywhere on the map, and follow the blue paths. {#s3rn .explain}

::: html step3-2
lfRain: "Raindrops on the upland (a line every 20 m)"
dSlope: "Slopes around the valley"
dRidge: "Both sides of the ridge"
dBasin: "Rim of the basin"
dClear: "Clear"
q3p: "On a map, the 40, 60 and 80 m lines each bend into a V. The tip of every V points toward the 80 m side. What is there?"
q3a: "A ridge"
q3b: "A valley"
q3c: "A saddle"
q3k: "Check"
:::

::: strings
lr0: "No rain yet. Press a button or tap the map."
lrSlope: "Four drops start on different slopes. They cross the contours, turn into the valley and leave the map at the same place in the south. Land that drains to one valley like this is its drainage basin."
lrRidge: "Two drops start 40 m apart, one on each side of the ridge line. One runs off to the west, the other to the south. The ridge is a divide."
lrBasin: "Both drops run inwards and stop on the floor of the basin at about {h} m. There is no way out, so water would collect here as a pond or lake."
lrTap: "This drop starts at {z0} m, runs {len} m and {end}"
lrEdge: "leaves the map at {z1} m."
lrStop: "stops at {z1} m, where the ground is level or higher all around."
q3ok: "Right. The lines bend toward higher ground, so along any one line the middle of the V is lower than the ground beside it: a valley. On a ridge the tips point downhill."
q3no: "Try the rain again: in the valley, which way do the tips of the lines point, uphill or downhill?"
:::

## Walking a straight route, how much climbing is there in total? {#step4 h2=s4t}

::: strings
nav4: 4 Walk a route
:::

Step 4 · Walk a route {#s4k .step-kicker i18n=text}

This step asks: along a route, how does altitude change and how many metres of ascent add up? The start is fixed at the left-middle of the map; set the direction and length to choose the route, and the profile marks every place the route crosses a contour. Drag “how far along” to see ascent and descent accumulate over the part already walked. {#s4e .explain}

::: html step4-1
s4stage: Top: the map and route (orange line), the dot is the current position; bottom: the route’s altitude profile, yellow dots mark each contour crossing
s4canvas: The route on the map and its altitude profile: each contour crossed adds a point to the profile
s4th: Route direction (0° = right, positive = down)
s4len: Route length
s4p: How far along
:::

Takeaway: the profile is set by where the route crosses each contour; total ascent is not the same as end minus start altitude, since it may climb then drop. Holds for a straight route clipped at the map edge, with the profile from dense sampling. {#s4result .readout i18n=text}

::: strings
s4ro: Route about {len} m long; {p}% walked: altitude {z} m; total ascent {up} m, descent {down} m so far; the whole route peaks at {max} m and crosses {n} contours.
:::

## Explain contour lines to a friend {#step5 h2=s5t h2part=1}

::: strings
nav5: 5 Recap
:::

::: html step5-1
s5k: Step 5 · Recap
s5e: Contours join points of equal altitude: spacing shows steepness, numbers show height, and the direction perpendicular to them is where water flows.
f1t: Where they come from
f1b: A horizontal plane slices the hill and the cut seen from above is the contour; neighbours differ by one interval (step 0).
f2t: Reading them
f2b: Close = steep, far = gentle; the interval sets the smallest relief you can see (steps 1–2).
f3t: Using them
f3b: Water runs across contours at right angles downhill; a route’s crossings draw its profile (steps 3–4).
modelT: Honest model notes
model1: The terrain is a made-up smooth function, not a real mountain; real maps are surveyed and have cliffs and other discontinuities.
model2: Contours come from grid interpolation and look slightly jagged; the water path is fixed-step gradient descent.
model3: The map is 1000 m wide with heights in metres; the slope bands (gentle < 5°, moderate 5–12°, steep > 12°) are this page’s teaching convention.
nextT: Keep going (on this site)
l1: Derivatives · step 0: slope is just a rate of change — the denser the contours, the faster it changes
l2: Gradient Descent · step 0: water runs steepest downhill, the same as the algorithm’s “follow the gradient down”
l3: Coordinate Plane · step 0: a map locates things by (x, y); add altitude and you have a 3D position
:::

## Worked examples: interval, slope and height {#step6 h2=s6t}

::: strings
nav6: 6 Examples
:::

Step 6 · Do the sums {#s6k .step-kicker i18n=text}

What is the contour interval? {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: "Two thick lines are marked 100 m and 150 m, with four thin lines between them."
ex2: "Four thin lines split the 50 m into five equal steps."
ex3: "50 ÷ 5 = <b>10 m</b>. The thin lines are at 110, 120, 130 and 140 m."
:::

How steep is the path? {#s6h2 .sub tag=h3 i18n=text}

::: html step6-2
ex4: "On a 1:25,000 map a path runs straight from the 120 m line to the 170 m line, and the two points are 2 cm apart."
ex5: "On the ground, 2 cm is 2 × 25,000 = 50,000 cm = 500 m. The path climbs 170 − 120 = 50 m."
ex6: "The gradient is 50/500 = <b>10%</b>. As an angle, that is arctan 0.1 ≈ 5.7°."
:::

How high is a point between two lines? {#s6h3 .sub tag=h3 i18n=text}

::: html step6-3
ex7: "A point lies two fifths of the way from the 130 m line to the 140 m line. If the slope is even, its height is about 130 + 0.4 × 10 = <b>134 m</b>."
ex8: "The highest ring on a hill is 150 m and the interval is 10 m, so the summit is between <b>150 m and 160 m</b>. The rings alone cannot say more."
ex9: "On this page: step 1 opens with the probe at about 84 m, where the lines are 40 m apart. The slope is arctan(10/40) ≈ <b>14°</b>."
:::

## Common questions about contour lines {#step7 h2=s7t}

::: strings
nav7: 7 Q&A
:::

Step 7 · Questions {#s7k .step-kicker i18n=text}

Can contour lines cross? {#fq1 .sub tag=h3 i18n=text}

No, not on ordinary ground, because one point cannot have two heights. At a vertical cliff several lines run together, and only an overhang could make them cross. {#fa1 .explain}

How do you tell a valley from a ridge? {#fq2 .sub tag=h3 i18n=text}

Look at the bend and the heights together. In a valley the lines bend towards higher ground; on a ridge they bend towards lower ground. The second map in step 2 has one of each. In step 3, water runs away from the ridge and collects in the low ground. {#fa2 .explain}

What do concave and convex slopes look like? {#fq3 .sub tag=h3 i18n=text}

On a **concave** slope the lines are close together near the top and spread out near the bottom, so it starts steep and flattens out. On a **convex** slope it is the other way round, and from the top you may not see the foot. An **escarpment** is a long steep slope between two gentler areas, so it shows as a band of crowded lines with widely spaced lines on both sides. {#fa3 .explain}

Do neighbouring lines always differ by one interval? {#fq4 .sub tag=h3 i18n=text}

On a single slope, yes. Across a ridge, a valley or a saddle, two neighbouring lines can have the same height, so read the printed numbers before you count. {#fa4 .explain}

Do contour lines appear anywhere except on height maps? {#fq5 .sub tag=h3 i18n=text}

Yes. Weather maps join points of equal pressure (isobars) or equal temperature (isotherms), and the same rule holds: crowded lines mean rapid change. In mathematics, contour lines show where a function takes the same value; [[the-best-under-constraints#ch2|optimisation under constraints]] uses them to find the best point. {#fa5 .explain}

::: strings
terHill: Hill (with a knoll)
terRidge: Ridge
terSaddle: Twin peaks & saddle
terBasin: Crater basin
unitM: m
unitDeg: °
:::
