---
lang: en
---

::: strings
docTitle: "Linear Map (Linear Transformation): Matrix and Examples"
back: ← Knowledge Index
pageTitle: 2D Linear Maps · How Basis Vectors Carry a Plane
tagline: Treat every point as a combination of two basis vectors. Drag the matrix and watch the grid stretch, shear, or flip; the determinant reports the area change and shows when a whole plane collapses to a line.
provenance: A self-contained lesson on 2D real matrices, basis vectors, determinants, and invertibility. Displayed values are rounded; calculations keep floating-point precision.
foot: knowledge.integ.life · 2D Linear Maps 二维线性变换
:::

## What is a linear map, or linear transformation? {#step0 h2=s0t}

::: strings
nav0: 0 Warp the Grid
:::

Step 0 · Hook {#s0k .step-kicker i18n=text}

A **linear map**, or **linear transformation**, is a rule T that moves vectors and keeps two things intact: T(u + v) = T(u) + T(v), and T(ku) = kT(u) for any number k. In the plane, every such rule is multiplication by a 2 × 2 matrix. Its first column is where (1, 0) lands and its second column is where (0, 1) lands. {#s0a .explain}

The last column below gives the determinant: how many times larger every area becomes, with a minus sign if the plane is flipped over. Step 2 shows why. {#s0det .explain}

::: html step0-3
mtH1: "Map"
mtH2: "Matrix, row by row"
mtH3: "Determinant"
mt1: "Identity (nothing moves)"
mt1a: "[[1, 0], [0, 1]]"
mt1b: "1"
mt2: "Scaling by k"
mt2a: "[[k, 0], [0, k]]"
mt2b: "k²"
mt3: "Rotation by θ, counterclockwise"
mt3a: "[[cos θ, −sin θ], [sin θ, cos θ]]"
mt3b: "1"
mt4: "Reflection in the x-axis"
mt4a: "[[1, 0], [0, −1]]"
mt4b: "−1"
mt5: "Horizontal shear by k"
mt5a: "[[1, k], [0, 1]]"
mt5b: "1"
mt6: "Projection onto the x-axis"
mt6a: "[[1, 0], [0, 0]]"
mt6b: "0"
:::

Four numbers move the whole plane {#s0h .sub tag=h3 i18n=text}

A matrix **A** does not need a rule for every point: once we know where the basis vectors **e₁=(1,0)** and **e₂=(0,1)** go, every grid point is determined. Drag the four entries and watch the grid, the two basis arrows, and the unit square move together. The grid lines stay parallel and evenly spaced, so a matrix alone cannot draw far things smaller; see [[how-perspective-works#ch4|How Does Perspective Work?, chapter 4]]. {#s0e .explain}

::: html step0-1
gridAria: A 2D grid and transformed basis vectors
pIdentity: Identity
pShear: Shear
pFlip: Flip
pRotate: Rotate 45°
pStretch: Stretch
pReset: Example
:::

Watch orange Ae₁ and pink Ae₂: they are the two direction rulers of the map. Every point is built from them. Next we write that ledger explicitly. {#s0hint .hint}

Which rules are linear? Test three {#s0ruleH .sub tag=h3 i18n=text}

All three rules below start with the matrix [[1.2, 0.5], [−0.3, 1]]. The second then shifts everything by (0.8, 0.5); the third bends the plane a little. The inputs are fixed: u = (1, 0.5) and v = (0.5, 1). To add T(u) and T(v), put the two arrows head to tail; a white ring marks the result. If a rule is linear, every solid dot sits inside the ring of its own color. {#s0rule .explain}

::: html step0-4
ruleAria: The grid under the chosen rule, with T(u + v) compared with T(u) + T(v), and T(ku) with kT(u)
ruleLgUV: T(u) and T(v)
ruleLgSum: "dot: T(u + v)"
ruleLgSum2: "ring: T(u) + T(v)"
ruleLgK: "pink dot: T(ku); pink ring: kT(u)"
ruleMatrix: Matrix only
ruleShift: Matrix, then shift
ruleBend: Matrix, then bend
ruleKL: "k, the number that multiplies u"
:::

::: strings
ruleRo: "T sends (0, 0) to ({ox}, {oy}). From white dot to white ring: {g1}. From pink dot to pink ring at k = {k}: {g2}. {verdict}"
ruleYes: Both conditions hold, so this rule is linear.
ruleShiftNo: The grid lines are still straight, but the white dot misses its ring, so this rule is not linear.
ruleBendNo: The origin has not moved, but the white dot misses its ring, so this rule is not linear.
:::

What to try: with the matrix only, drag k; both dots stay in their rings. Add the shift: the white dot misses by 0.94, the length of the shift, and the pink dot fits only at k = 1. Now bend instead: the origin stays put, yet the white dot still misses. A fixed origin is necessary, but it is not enough. {#s0ruleHint .hint}

::: html step0-2
start: Start exploring ↓
:::

## Every point is a combination of two basis vectors {#step1 h2=s1t}

::: strings
nav1: 1 Keep the Basis Ledger
:::

Step 1 · The Ledger {#s1k .step-kicker i18n=text}

Choose p=(x,y). The green point walks x copies of e₁, then y copies of e₂; the orange point is A applied to it. The coefficients x and y do not get recomputed: the same ledger with two new basis vectors gives a new position. {#s1e .explain}

::: html step1-1
basisAria: An input point decomposed in basis vectors and its transformed point
xLab: x: copies of e₁
yLab: y: copies of e₂
:::

That is linearity: A(xe₁+ye₂)=xAe₁+yAe₂. Knowing where the basis vectors go tells us where the whole plane goes; the origin stays at the origin because there is no translation. With A = [[a, b], [c, d]], this gives the rule for multiplying: Ap = x·(a, c) + y·(b, d) = (ax + by, cx + dy). {#s1hint .hint}

## The determinant is a signed area scale {#step2 h2=s2t}

::: strings
nav2: 2 Determinant = Area
:::

Step 2 · Determinant {#s2k .step-kicker i18n=text}

The unit square becomes a parallelogram. **det A=ad−bc** gives its signed area: the absolute value is the area scale, and a negative sign means the orientation flipped. {#s2e .explain}

::: html step2-1
detAria: The unit square and its transformed parallelogram
areaLabel: Unit square → transformed parallelogram
detPositive: Positive: det > 0
detNegative: Flip: det < 0
detZero: Zero area: det = 0
:::

Area is not a visual guess: it is fixed exactly by the parallelogram spanned by the output basis vectors. det=2 doubles area; det=−1 keeps area but reverses orientation. {#s2hint .hint}

When does the determinant change sign? {#s2swH .sub tag=h3 i18n=text}

Here Ae₁ is fixed: length 1.4, pointing at 30°. Swing Ae₂, of length 1.2, round the origin; θ is the direction it points in. The dashed letter F is the original, and the solid one is its image. {#s2sw .explain}

::: html step2-2
swingAria: The image of the unit square and of a letter F as Ae₂ turns, beside a graph of det A against θ
swingL: "θ, the direction of Ae₂"
:::

::: strings
swingA: Unit square and letter F after A
swingB: det A against θ
swingRo: "θ = {th}°: det A = {det}, so every area is multiplied by {abs}. {state}"
swingPos: Orientation is kept.
swingNeg: The plane is flipped, and the F is a mirror image.
swingZero: Ae₁ and Ae₂ lie on one line, and the square is flattened to a segment.
:::

What to try: turn θ slowly past 210°. The square gets thinner, is flat at exactly 210°, and opens again with the F reversed. So det A does not jump from plus to minus: it passes through 0, at 30° and at 210°, whenever the arrows line up. It is largest, 1.4 × 1.2 = 1.68, when they are at right angles. {#s2swHint .hint}

## det = 0: the plane is pressed into a line {#step3 h2=s3t}

::: strings
nav3: 3 Invertible or Collapsed
:::

Step 3 · Invertibility {#s3k .step-kicker i18n=text}

When det=0, the two output basis vectors lie on one line and the unit square has area 0. (If all four entries are 0, everything lands on the origin.) Many different inputs land on one output, so the input cannot be recovered uniquely. An inverse matrix exists only when det≠0, because its formula divides by det A: A⁻¹ = (1/det A)·[[d, −b], [−c, a]]. {#s3e .explain}

::: html step3-1
inverseAria: A grid for invertible and singular matrices
invertBtn: Try the inverse
invertReset: Clear
invCard1H: det ≠ 0
invCard1: The output basis vectors are independent; each result has one input and an inverse exists.
invCard2H: det = 0
invCard2: The output basis vectors lie on one line; information is flattened and inputs can collide.
:::

Treat “can we run it backwards?” as a geometry question first: did the grid get flattened? The determinant is the single-number answer to that question. {#s3hint .hint}

When the determinant is close to 0 but not 0, running backwards works in theory and is unreliable in practice. Take [[1, 1.8], [0.5, 1]]: its determinant is only 0.1 and its inverse is [[10, −18], [−5, 10]]. Mismeasure the second output coordinate by 0.01 and the recovered point moves by (−0.18, 0.10). Systems of equations have the same trouble: the closer two lines are to parallel, the less stable their crossing point; see [[simultaneous-equations#step4|simultaneous equations, step 4]]. {#s3near .explain}

How much does a small error grow? {#s3labH .sub tag=h3 i18n=text}

The matrix here is A = [[1, s], [0.5, 1]], so det A = 1 − 0.5s; s = 1.8 is the example above. The small circle round Ap stands for a measuring error of up to 0.1. Sent back by A⁻¹, it becomes the orange shape round p: the true starting point could be anywhere inside. {#s3lab .explain}

::: html step3-2
nearAria: An error circle around Ap and the shape it becomes when A is undone
nearL: "s, the top right entry of A"
:::

::: strings
nearA: "Before A: where p could have been"
nearB: "After A: Ap, with an error of up to 0.1"
nearRo: "s = {s}: det A = {det}, A⁻¹ = [[{a}, {b}], [{c}, {d}]]. The recovered point can be off by up to {far}, which is {g} times the error in Ap."
nearZero: "s = {s}: det A = 0, so there is no inverse. All points on the pink line, which runs through p in the direction ({nx}, {ny}), land on the same Ap."
:::

What to try: drag s from 0 towards 2. The error in Ap never changes, but the recovered point can be off by 0.13 at s = 0, 0.36 at s = 1 and 2.34 at s = 1.8. At s = 2 a whole line of points lands on Ap. Beyond 2 an inverse exists again, and the plane is flipped. {#s3labHint .hint}

## A then B: order really changes the result {#step4 h2=s4t}

::: strings
nav4: 4 Composition & Quiz
:::

Step 4 · Composition & Quiz {#s4k .step-kicker i18n=text}

For two matrices, the rightmost map acts first: **BAp** means A then B. In general AB≠BA; the same point lands somewhere else. Here A is your matrix from step 0, B starts as [[0.80, −0.30], [0.45, 1.10]], and p = (1.25, 0.80). You can also make B a turn of 90° or 180°. {#s4e .explain}

::: html step4-1
composeAria: Compare A then B with the reverse order
orderAB: A → B
orderBA: B → A
bExample: "B: the example"
bQuarter: "B: turn 90°"
bHalf: "B: turn 180°"
:::

::: strings
orderSame: With these two matrices, AB = BA.
quizOk: "Correct: ad − bc = 2 × (−1) − 1 × 0.5 = −2.5. Areas become 2.5 times as large, and the plane is flipped."
quizPlus: "That is ad + bc. The formula subtracts: ad − bc."
quizSize: "2.5 is how many times larger areas become. The determinant also has a sign: work out ad − bc again."
:::

What to try: switch between the two orders for each B. With the 180° turn the end points always agree, whatever A you set in step 0, because turning by 180° just multiplies every vector by −1. With the 90° turn they usually differ. {#s4hint .hint}

::: html step4-2
quizH: "Quick check: what is det A for A = [[2, 1], [0.5, −1]]?"
quizA: "2.5"
quizB: "−1.5"
quizC: "−2.5"
final1H: A matrix is a rule
final1: Once we know where the two basis vectors go, the action of a linear map on the entire plane is fixed.
final2H: The determinant is the ledger
final2: It records area scale and orientation; when it is zero, the ledger reports lost information.
final3H: Next: eigen-directions
final3: Many matrices leave some directions on their own line, so vectors there are only stretched, shrunk or reversed. Those are [[eigenvectors#step1|eigenvectors]]. The example matrix on this page has none; the Flip preset has two such directions.
:::

From a grid to a line, linear algebra keeps doing one thing: choose a basis, track where it goes, and let algebra keep the geometric ledger. {#finale .finale}

## How do you work with a linear transformation? {#step5 h2=s5t}

::: strings
nav5: 5 Worked examples
:::

Step 5 · Worked examples {#s5k .step-kicker i18n=text}

Example 1: apply A = [[1.2, 0.35], [−0.2, 0.8]] to p = (1.5, 0.8) {#s5h1 .sub tag=h3 i18n=text}

::: html step5-1
ex1: "First coordinate: 1.2 × 1.5 + 0.35 × 0.8 = 1.80 + 0.28 = 2.08"
ex2: "Second coordinate: −0.2 × 1.5 + 0.8 × 0.8 = −0.30 + 0.64 = 0.34"
ex3: "So Ap = (2.08, 0.34), the readout step 1 opens with"
:::

Example 2: undo the same map {#s5h2 .sub tag=h3 i18n=text}

::: html step5-2
ex4: "det A = 1.2 × 0.8 − 0.35 × (−0.2) = 0.96 + 0.07 = 1.03"
ex5: "A⁻¹ = (1/1.03) × [[0.8, −0.35], [0.2, 1.2]] ≈ [[0.78, −0.34], [0.19, 1.17]]"
ex6: "Check: A⁻¹ takes (2.08, 0.34) back to (1.5, 0.8)"
:::

Example 3: find the matrix of a 90° counterclockwise turn {#s5h3 .sub tag=h3 i18n=text}

::: html step5-3
ex7: "(1, 0) turns to (0, 1): that is the first column"
ex8: "(0, 1) turns to (−1, 0): that is the second column"
ex9: "The matrix is [[0, −1], [1, 0]]. It sends (2, 1) to (−1, 2)"
:::

Example 4: swap the order, with B = [[0.8, −0.3], [0.45, 1.1]] and p = (1.25, 0.8) {#s5h4 .sub tag=h3 i18n=text}

::: html step5-4
ex10: "A then B: Ap = (1.78, 0.39), then B(Ap) ≈ (1.31, 1.23)"
ex11: "B then A: Bp = (0.76, 1.4425), then A(Bp) ≈ (1.42, 1.00)"
ex12: "The two end points are about 0.25 apart, so BA and AB are different maps"
:::

The end points differ, but the area factor does not. A multiplies areas by 1.03 and B by 0.8 × 1.1 − (−0.3) × 0.45 = 1.015; one after the other, in either order, they give 1.03 × 1.015 ≈ 1.05. As a formula: det(AB) = det(BA) = det A × det B. {#s5det .explain}

## Questions people ask about linear transformations {#step6 h2=s6t}

::: strings
nav6: 6 Q&A
:::

Step 6 · Questions and common mistakes {#s6k .step-kicker i18n=text}

Is a linear map the same as a linear transformation? {#q1 .sub tag=h3 i18n=text}

Usually yes. Some books keep “transformation” for a map from a space to itself, such as the plane to the plane, and use “map” for the general case. {#a1 .explain}

How do I check whether a rule is linear? {#q2 .sub tag=h3 i18n=text}

Test both conditions: T(u + v) = T(u) + T(v) and T(ku) = kT(u). A quick first test is the origin. If T(0) is not 0, the rule is not linear. Passing that test alone proves nothing: (x, y) → (x², y) keeps the origin but is not linear. Step 0 has three rules to test. {#a2 .explain}

Is moving everything 2 to the right linear? {#q3 .sub tag=h3 i18n=text}

No. It sends (0, 0) to (2, 0). A shift like this, alone or after a linear map, is called **affine**. Computer graphics handles it with a 3 × 3 matrix and an extra coordinate equal to 1. {#a3 .explain}

Is y = mx + b linear in this sense? {#q4 .sub tag=h3 i18n=text}

Only when b = 0. Its graph is a straight line for any b, but adding b breaks T(ku) = kT(u). {#a4 .explain}

What gets lost when the determinant is 0? {#q5 .sub tag=h3 i18n=text}

Different points land together. The step 2 preset [[1, 1], [2, 2]] sends (1, 0) and (0, 1) both to (1, 2), and squeezes the plane onto the line y = 2x. From the result alone you cannot tell which point you started from. {#a5 .explain}

Can every matrix be broken into simpler moves? {#q6 .sub tag=h3 i18n=text}

Yes: a rotation, a stretch along two perpendicular axes, and another rotation, where a reflection may take the place of a rotation. [[how-much-is-in-a-table#ch1|How Much Is Really in a Big Table, chapter 1]] explains this. For adding and scaling arrows, see [[vectors#step2|vectors, step 2]]. {#a6 .explain}

::: strings
inv: invertible
singular: singular
:::
