---
lang: en
---

::: strings
back: ← Knowledge Index
category: Mathematical Foundations
stage: Junior High
langLabel: Language
navLabel: Step navigation
foot: Built with Claude Sonnet via Mini Claude Code · 由 Claude Sonnet（Mini Claude Code）构建
pageTitle: Solid Geometry · Turn It, Then Cut It
tagline: View a cube from different angles, then slice it with a plane and watch the cross-section go from triangle to hexagon; see how surface area and volume scale and whether a net folds back into a cube.
:::

## What is solid geometry? {#step0 h2=s0t pre=1}

::: strings
nav0: 0 Points, lines, faces
:::

::: html step0-1
s0step: "STEP 0 · "
s0k: The skeleton of a solid
:::

**Solid geometry** is the geometry of three-dimensional shapes: cubes, prisms, pyramids, cylinders, cones and spheres. Plane geometry works with flat figures; solid geometry adds the third dimension. Its everyday questions are how much a shape holds (its **volume**), how much covers it (its **surface area**), what shape a cut through it makes (its **cross-section**) and how it unfolds (its **net**). {#s0a .explain}

::: html step0-3
foH1: "Solid"
foH2: "Volume"
foH3: "Surface area"
fo1: "Cube<br>(edge a)"
fo1a: "a³"
fo1b: "6a²"
fo2: "Cuboid<br>(l × w × h)"
fo2a: "lwh"
fo2b: "2(lw + lh + wh)"
fo3: "Prism<br>(base area B, base perimeter P)"
fo3a: "Bh"
fo3b: "2B + Ph"
fo4: "Cylinder<br>(radius r)"
fo4a: "πr²h"
fo4b: "2πr² + 2πrh"
fo5: "Pyramid<br>(base area B)"
fo5a: "⅓Bh"
fo5b: "B + the areas of the triangular faces"
fo6: "Cone<br>(radius r)"
fo6a: "⅓πr²h"
fo6b: "πr² + πrs, with slant height s = √(r² + h²)"
fo7: "Sphere<br>(radius r)"
fo7a: "(4/3)πr³"
fo7b: "4πr²"
:::

Here h is the height measured at right angles to the base. The cylinder and cone are upright ones, and the prism’s sides stand at right angles to its base. {#s0b .hint i18n=text}

Count vertices, edges and faces: what do you notice? {#s0h .sub tag=h3 i18n=text}

This step asks: is there a common pattern in a solid’s “skeleton”? A **vertex** (V) is a point where edges meet, an **edge** (E) is a segment where two faces meet, and a **face** (F) is a flat piece. Pick a solid and drag the two sliders to view it from different directions (left–right, up–down, so you can see its “back”). **What to do:** a cube has V = 8, E = 12, F = 6; a square pyramid 5, 8, 5; a triangular prism 6, 9, 5. The readout computes V − E + F, which is 2 for all three of these — **Euler’s formula**, true for solids with flat faces and no dents or holes (**convex polyhedra**). {#s0e .explain}

::: html step0-2
s0cv: A translucent solid: cyan lines are edges, the sliders change the viewing direction
n_cube: Cube
n_pyr: Square pyramid
n_prism: Triangular prism
n_cut: Cube with a corner cut off
n_frame: Picture frame
yawL: Turn left–right (°)
pitchL: Tilt up–down (°)
:::

::: strings
s0ro: {name}: V = {V}, E = {E}, F = {F}; V − E + F = {euler}.
:::

Now pick the cube with a corner cut off and count again. The cut adds 2 vertices, 3 edges and 1 face, and 2 − 3 + 1 = 0, so the total stays 2. Then pick the picture frame, made of four bars with mitred corners. Its hole changes the total: V − E + F = 0. {#s0f .explain}

## Scale length, width and height by k: what happens to surface area and volume? {#step1 h2=s1t pre=1}

::: strings
nav1: 1 Surface area and volume
:::

::: html step1-1
s1step: "STEP 1 · "
s1k: Doubling the size
:::

This step asks: how do area and volume change when a solid is scaled up? A cuboid’s **volume** is V = length × width × height and its **surface area** is S = 2(lw + lh + wh). If every dimension is scaled by k, each area is a product of two lengths so S grows by k²; the volume is a product of three lengths so V grows by k³. In the chart on the right, violet and orange bars are the original and scaled surface areas S and S′, and cyan and green are the original and scaled volumes V and V′. **What to do:** change the dimensions, then drag the scale factor k: at k = 2, S′ = 4S and V′ = 8V. This is why big animals shed heat less easily than small ones: volume grows faster than surface. {#s1e .explain}

::: html step1-2
s1cv: Left: the cuboid; right: surface area (violet → orange) and volume (cyan → green) before and after scaling by k
lL: Length
wL: Width
hL: Height
kL: Scale factor k
:::

::: strings
boxTitle: length {l} × width {w} × height {h}
s1ro: {l}×{w}×{h}: S = {A0}, V = {V0}; scaled by k = {k}, S′ = {A} (×{ra}, k² = {k2}) and V′ = {V} (×{rv}, k³ = {k3}).
:::

Paint a cube, then cut it up: which pieces have paint? {#s1paintH .sub tag=h3 i18n=text}

Take a cube with edge n, paint its outside, and cut it into n × n × n small cubes with edge 1. The painted pieces lie on the surface; the pieces without paint are hidden inside. The color of a piece shows how many of its faces are painted. {#s1paint .explain}

::: html step1-3
s1cvb: A painted cube cut into small cubes, colored by the number of painted faces
pt3: 3 painted faces
pt2: 2 painted faces
pt1: 1 painted face
pt0: no paint
nL: Edge n of the big cube
gapL: Pull the pieces apart
:::

::: strings
s1bro: "n = {n}: {all} pieces, and a surface of {S} unit squares. Painted on 3 faces: {c3}; on 2: {c2}; on 1: {c1}; no paint: {c0} ({share}%)."
:::

**What to do:** pull the pieces apart to see inside, then drag n from 2 to 8. There are always 8 corner pieces, with 12(n − 2) along the edges, 6(n − 2)² in the middle of the faces and (n − 2)³ without paint. From n = 4 to n = 8 the surface grows 4 times, from 96 to 384 unit squares, but the volume grows 8 times, from 64 to 512 pieces. So the share without paint rises from 12.5% to about 42%. {#s1paintHint .explain}

## Cut once: what shape is the cut face? {#step2 h2=s2t pre=1}

::: strings
nav2: 2 One slice
:::

::: html step2-1
s2step: "STEP 2 · "
s2k: Slicing a cube with a plane
:::

This step asks: what shapes can a plane cut out of a cube? A **cross-section** is the flat figure where a plane meets a solid. Three ways to cut: parallel to a face (always a square), slanting through along an edge (a rectangle), and perpendicular to a space diagonal (a small triangle at a corner, growing larger and becoming a **regular hexagon** in the middle, then shrinking back to a small triangle at the far end). A **space diagonal** joins two opposite corners through the inside of the cube. The **normal** of a plane is the direction at right angles to it; (1,1,1) points along a space diagonal. The orange region is the section and the “position” slider pushes the plane along its normal from one end to the other. You also see the section face-on, in its true shape, and a graph of its area. **What to do:** pick the space-diagonal cut and move the position slowly: the number of sides goes 3 → 6 → 3, changing one third and two thirds of the way along, and the area peaks at the midpoint (3√3/4 ≈ 1.30). {#s2e .explain}

::: html step2-2
s2cv: The cube and the section made by a plane (orange), the section face-on, and its area at each position
plF: Parallel to a face
plD: Slanted along an edge (normal (1,1,0))
plB: Perpendicular to the space diagonal (normal (1,1,1))
posL: Position of the plane (0 to 1)
:::

::: strings
sideName: {n} sides: {name}
noSec: the plane just grazes the cube, no area
sh_none: none
sh_tri: triangle
sh_square: square
sh_rect: rectangle
sh_quad: general quadrilateral
sh_pent: pentagon
sh_hex: hexagon
sh_hexReg: regular hexagon
sh_other: other
s2none: "Normal ({nx}, {ny}, {nz}), position {pos}: the plane just grazes the cube, so there is no section."
s2ro: Normal ({nx}, {ny}, {nz}), position {pos}: the section has {sides} sides ({name}) and area {area}.
trueShape: True shape
areaCurve: Area by position
:::

**Compare the three graphs.** Parallel to a face, the area is 1 everywhere. Slanted along an edge, one side of the rectangle is always 1 and the other grows and shrinks, so the area peaks in the middle at √2 ≈ 1.41. Perpendicular to the space diagonal, the triangle has grown to about 0.87 when it reaches three corners of the cube, one third of the way along; there the hexagon begins. {#s2curve .explain}

## How many sides can a section of a cube have, and which counts occur? {#step3 h2=s3t pre=1}

::: strings
nav3: 3 How many sides can it have
:::

::: html step3-1
s3step: "STEP 3 · "
s3k: More ways to cut
:::

This step asks: how many sides can a plane section of a cube have, and is there a limit? Two sliders turn the plane’s direction (normal (x, y, 1)) and a third pushes its position. **What to do:** try to find a **triangle, quadrilateral, pentagon and hexagon**: the four boxes at the bottom light up as you find each (only positions away from the two ends count). The hexagon is the hardest to meet: tilt the plane in both directions (x = 1 and y = 1 works best) and keep the position near the middle. “Clear the record” starts the search again. {#s3e .explain}

::: html step3-2
s3cv: Cutting a cube with a tilted plane: the four boxes below record the side counts you have found
clearFound: Clear the record
nxL: x component of the normal
nyL: y component of the normal
:::

::: strings
sidesK: {k} sides
s3none: "Normal ({nx}, {ny}, 1), position {pos}: the plane just grazes the cube, so there is no section; found {got}/{tot}: {list}."
s3ro: Normal ({nx}, {ny}, 1), position {pos}: {sides} sides ({name}); found {got}/{tot}: {list}.
:::

**Why is there never a seventh side?** Every side of the section lies on a face of the cube, one face can give only one side, and a cube has 6 faces. In the same way, a section of any other convex solid with flat faces never has more sides than the solid has faces. It may have fewer: an octahedron has 8 faces, but its sections have at most 6 sides. {#s3why .explain}

## Why is a pyramid’s volume one third of base area times height? {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Volume of a pyramid
:::

::: html step4-1
s4step: "STEP 4 · "
s4k: Where volume comes from
:::

This step asks: how do we get the volume of a pyramid? Cut the pyramid into k thin slices along its height and treat each slice as a thin block: the farther from the tip (the closer to the base) the larger the cross-section; at height y the section is a square of side (1 − y/H), area (1 − y/H)² (a 1×1 square base and height H). Adding “area × thickness” over the slices estimates the volume. **What to do:** raise the number of slices k: the blue staircase hugs the orange curve ever more closely and the estimate approaches H/3; at k = 50 it is almost exact. So a pyramid holds a third of the prism with the same base and height. The number of blocks in the Great Pyramid is estimated this way; see [[how-the-pyramids-were-built#ch1|How Were the Pyramids Built?, chapter 1]]. {#s4e .explain}

::: html step4-2
s4cv: Left: cross-section area of each slice (blue staircase) and the exact curve (orange); right: the pyramid and its slices from the side
slicesL: Number of slices k
heightL: Pyramid height H
offL: Push the tip sideways
:::

::: strings
areaAxis: cross-section area
heightAxis: height
pyrLab: base 1×1, height H
s4small: less than 0.001
s4ro: k = {k}, H = {H}: estimated volume {est}; exact H/3 = {exact}; error {err}; the prism of the same base and height has volume {box}, the estimate is {ratio} of it.
:::

No adding up: split a cube into three {#s4h .sub tag=h3 i18n=text}

When the height equals the base edge, you can see the third directly. Pick one corner of a cube; three of the faces do not touch it. Take each of those faces as a base and the chosen corner as the tip, and the cube splits into exactly three pyramids. Any one can be turned to match another, so their volumes are equal: one third each. **Drag the slider** to pull the pieces apart and push them back. {#s4f .explain}

::: html step4-3
s4cvb: A cube split into three identical pyramids that share one corner as their tip; the slider pulls them apart
pullL: Pull the pieces apart
:::

::: strings
s4bro: "Each piece stands on one face of the cube: base area 1, height 1, volume {v}. Together they make {sum}, the volume of the cube."
:::

These pyramids have their tips over a corner of the base, and still hold one third. Slide the tip sideways, parallel to the base, and the section at every height only slides along with it. Its area does not change, so neither does the volume (**Cavalieri’s principle**). Try it in the first picture of this step: “Push the tip sideways” moves every slice, and the estimate stays the same. If the height differs from the base edge, stretch the whole pyramid along its height: the volume grows by the same factor, and the third survives. {#s4g .explain}

## Does this net fold into a cube? {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Nets
:::

::: html step5-1
s5step: "STEP 5 · "
s5k: Nets
:::

This step asks: how can you tell whether a flat figure is a net of a cube? A cube net is six connected squares. A test: imagine rolling a cube across the grid; whenever it lands on a new cell its bottom face is printed on that cell. If the six cells receive six different faces the net folds into a cube; if two cells get the same face (or a face is never printed) it does not. A cube has exactly 11 different nets; all of them are here, mixed with 5 shapes that fail. **What to do:** look at the shape, choose “folds” or “does not fold” and press Check. Then drag the slider to fold it: the orange square stays flat and the others rise. “Next” shows another shape and “Start over” zeroes the score. {#s5e .explain}

::: html step5-2
s5cv: A figure of six squares that folds up along its edges after you check your answer
foldYes: Folds into a cube
foldNo: Does not fold
chk5: Check
nx5: Next
rs5: Start over
foldL: Fold it up (after Check)
:::

**Signs that a shape fails:** five or more squares in one row (going round a cube takes only four, so the fifth lands on the first), or four squares in a 2 × 2 block (only three faces meet at a corner of a cube). A shape can fail without either sign: when four squares are in a row, the other two must be on opposite sides of it. Still other shapes fail as well; rolling always decides. A 2 × 2 block cannot fold unless one of its edges is cut, so the picture lets that edge open. {#s5quick .explain}

::: html step5-3
recapTitle: Recap
recap1: A solid is made of vertices, edges and faces, and convex polyhedra satisfy V − E + F = 2; scaling by k multiplies surface area by k² and volume by k³.
recap2: A plane section of a cube has 3, 4, 5 or 6 sides; perpendicular to the space diagonal it goes triangle → regular hexagon → triangle from end to end.
recap3: A pyramid’s volume is one third of the prism with the same base and height (visible by adding slices); whether a net folds into a cube can be tested by “rolling and printing”.
modelTitle: Scope and limits of this model
modelText: Scope: solids with flat faces, orthographic projection (no perspective), exact intersection points for the plane section of a cube; the volume estimate is a midpoint slicing approximation; the net test only applies to six-square figures, and paper thickness is ignored when they fold; V − E + F = 2 holds for convex polyhedra, and the frame shows that a hole can change it. The 3D on screen is a 2D projection and the translucency is only a sketch.
link1: → Three views: looking at a solid from front, side and top
link2: → Space diagonal: how its length is found
link3: → Perimeter and area: how two dimensions “square up”
:::

## How do you find the volume and surface area of a solid? {#step6 h2=s6t pre=1}

::: strings
nav6: 6 Worked examples
:::

Worked examples {#s6k .step-kicker i18n=text}

Example 1: a 3 × 2 × 2 box {#s6h1 .sub tag=h3 i18n=text}

::: html step6-1
ex1: "Volume: 3 × 2 × 2 = 12"
ex2: "Surface area: 2 × (3×2 + 3×2 + 2×2) = 2 × 16 = 32"
ex3: "Double every edge (k = 2): surface area 32 × 2² = 128 and volume 12 × 2³ = 96"
:::

This is the box step 1 opens with; set k = 2 there to see the last line. {#s6a .explain}

Example 2: a pyramid with a 6 × 6 square base and height 4 {#s6h2 .sub tag=h3 i18n=text}

::: html step6-2
ex4: "Volume: ⅓ × 6² × 4 = 48"
ex5: "Slant height, from the tip to the middle of a base edge: √(3² + 4²) = 5"
ex6: "One triangular face: ½ × 6 × 5 = 15; four of them make 60"
ex7: "Surface area: 36 + 60 = 96"
:::

The slant height runs along a sloping face, so it is longer than the height. Use the height for volume and the slant height for the faces. {#s6b .explain}

Example 3: a cylinder, a sphere and a cone that share a radius of 3 {#s6h3 .sub tag=h3 i18n=text}

::: html step6-3
ex8: "Cylinder: π × 3² × 6 = 54π ≈ 169.6"
ex9: "Sphere: (4/3) × π × 3³ = 36π ≈ 113.1"
ex10: "Cone: ⅓ × π × 3² × 6 = 18π ≈ 56.5"
ex11: "Cone : sphere : cylinder = 1 : 2 : 3"
:::

The cylinder and the cone are 6 high, the same as the sphere’s diameter, so the sphere fits exactly inside the cylinder. {#s6c .explain}

## Questions people ask about solid geometry {#step7 h2=s7t pre=1}

::: strings
nav7: 7 Q&A
:::

Questions and common mistakes {#s7k .step-kicker i18n=text}

Is a cylinder or a sphere a polyhedron? {#q1 .sub tag=h3 i18n=text}

No. A **polyhedron** has only flat faces, like a cube, a prism or a pyramid. A cylinder, a cone and a sphere have curved surfaces. The rule V − E + F = 2 in step 0 is about polyhedra. {#a1 .explain}

Why do a pyramid and a cone have a factor of one third? {#q2 .sub tag=h3 i18n=text}

Their cross-sections shrink to a point as you climb. Halfway up, the section has half the width and only a quarter of the area. Adding all the slices gives one third of base area × height, as step 4 shows for a square base. The same sum works for any base shape, circles included. {#a2 .explain}

If the volume doubles, how much longer are the edges? {#q3 .sub tag=h3 i18n=text}

Only about 26%. Volume grows as k³, so k³ = 2 gives k ≈ 1.26. [[similarity-scaling#step2|Similarity and scaling, step 2]] builds the same rule from small cubes. {#a3 .explain}

What is the longest straight line inside a box? {#q4 .sub tag=h3 i18n=text}

The space diagonal, √(l² + w² + h²). For the 3 × 2 × 2 box it is √17 ≈ 4.12. [[space-diagonal#step1|Space diagonal, step 1]] finds it with two right triangles. {#a4 .explain}

Can a plane cut a cube in a regular pentagon? {#q5 .sub tag=h3 i18n=text}

No. A cube can be cut in a pentagon, but that section crosses five of the six faces, so it meets two pairs of opposite faces. Opposite faces are parallel and give parallel sides, while no two sides of a regular pentagon are parallel. {#a5 .explain}

How do you show a solid on flat paper? {#q6 .sub tag=h3 i18n=text}

Draw it from the front, the side and above. [[three-views#step1|Three views, step 1]] lets you build a stack of blocks and compare the three drawings. {#a6 .explain}

Page complete. {#done .readout .success i18n=text}

::: strings
whyYes: its six squares cover six different faces, so it folds into a cube
whyNo: folded to 90°, pink squares share a face, so at least one other face of the cube stays open
s5fold: Drag the slider to fold it.
s5ro: Shape {n} of {N}: choose an answer, then check. Score {score}/{tot}.
s5roOk: Correct: {why}. Score {score}/{tot}.
s5roNo: Not quite: {why}. Score {score}/{tot}.
docTitle: "Solid Geometry: 3D Shapes, Volume and Surface Area"
:::
