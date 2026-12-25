---
lang: en
title: How Much Is Really in a Big Table? · A Hands-on Essay
desc: A table with a thousand rows and a thousand columns can often be described with a few dozen numbers. Why? Starting from the singular value decomposition: every matrix is a rotation, a stretch and another rotation; dropping the small stretches gives the best low-rank approximation; principal components, least squares and the pseudoinverse are the same tool used three ways; recommender systems use it to fill in a table that is mostly blank; and pure noise has singular values of its own, so you need to know where the noise floor is. Then the frontier: randomised SVD, how large a rank LoRA needs, and how many dimensions embeddings really use. Seven hands-on models, one of them the Mona Lisa.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.deg: {v}°
u.n: {v} numbers
u.none: —
btn.again: Draw again
btn.reset: Reset
:::

# How Much Is Really in a Big Table? {#hero}

::: strings
kicker: Mathematics · Linear algebra · a hands-on essay
:::

A table with a thousand rows and a thousand columns holds a million numbers.<br>Why can a few dozen numbers often describe it? {.sub}

A photo is a table: each cell is the brightness of one pixel. A shopping site's ratings form a table: the rows are users and the columns are products. Ten years of daily returns on five hundred stocks, the context statistics of every word in a language, a block of weights in a large model: all of these are tables. They look huge, but the information that is really independent in them is often much smaller: rows repeat one another, and columns repeat one another. This essay asks only one question: **how much information is really in a table, how do you find it, and how do you know that what you found is not noise?** Chapter 1 shows that every matrix can be split into "rotate, stretch, rotate again", where the stretch sizes are called singular values. Chapter 2 proves that keeping only the largest stretches gives the best approximation of a given size. Chapters 3 and 4 are two older uses of the same tool: the principal directions of data, and the best answer to an equation system with more equations than unknowns. Chapter 5 fills in a table that is mostly blank. Chapter 6 shows that pure noise also has singular values, and that they line up in a band whose width can be computed in advance. Chapter 7 covers the research frontier. {.lead}

Prerequisites: for how vectors and matrices move the plane, see [[linear-transform#step0|2D Linear Transformations]]; the determinant as an area scale factor is in [[linear-transform#step2|step 2 of the same lesson]]; for eigenvectors, see [[eigenvectors#step1|Eigenvalues and Eigenvectors]]. For variance, see [[what-standard-deviation-means#ch4|Standard Deviation vs Variance, chapter 4]]; for the normal distribution, see [[central-limit-theorem#step2|step 2 of the Central Limit Theorem lesson]]. The essay was written with AI. Every model is a real algorithm from a textbook or paper, just at a small scale; the last paragraph of each chapter says what the model leaves out. The numbers about the models, and the parts of the diagrams drawn to scale, are computed by this page's model code and checked by tests. The numbers in Chapter 7 come from the sources cited there. The figure in Chapter 2 is Leonardo da Vinci's *Mona Lisa* (public domain, from Wikimedia Commons), reduced to 96 × 64 grey values. {.note}

## Every Matrix Is a Rotation, a Stretch and a Rotation {#ch1}

::: strings
toc: Rotate, stretch, rotate again
:::

Any matrix A can be written as A = UΣVᵀ: first rotate (Vᵀ), then stretch along two perpendicular axes by some factors (Σ), and finally rotate again (U). The stretch factors are called singular values and are listed from largest to smallest. The rank of the matrix is the number of them that are not zero. {.law}

Apply a 2 × 2 matrix to the unit circle and the circle becomes an ellipse (we saw how the whole grid is carried away in [[linear-transform#step0|2D Linear Transformations]]). The ellipse has a long axis and a short axis, and they are perpendicular. The length of the semi-major axis is the first singular value σ₁; the semi-minor axis is σ₂. Which two input directions land on these two axes? Another pair of perpendicular directions, called the right singular vectors v₁ and v₂; the directions they land on are the left singular vectors u₁ and u₂. So Av₁ = σ₁u₁ and Av₂ = σ₂u₂. In matrix form, AV = UΣ, that is:

A = U Σ Vᵀ  The columns of U and V are each pairwise perpendicular and have length 1; Σ = diag(σ₁, σ₂, …), σ₁ ≥ σ₂ ≥ … ≥ 0 {#eq .formula}

**How to read this line.** The notation [[3, 0], [4, 5]] lists a table row by row: first row 3, 0; second row 4, 5. To multiply two tables, take row i of the left one and column j of the right one, multiply their numbers in pairs and add up; that is entry (i, j) of the result. The small raised ᵀ means "transpose": swap rows and columns, so that the first column becomes the first row. The two columns of U are u₁ and u₂; the two columns of V are v₁ and v₂. diag(σ₁, σ₂, …) is a table with numbers on the diagonal and 0 everywhere else; it multiplies the first coordinate by σ₁ and the second by σ₂. σ is the small Greek letter sigma, Σ the capital one. In this chapter and Chapter 3 the capital Σ is the name of that table. In Chapters 4 and 5 a Σ will stand in front of an expression, and there it means something else: "add up all the terms that follow". {#read}

**How AV = UΣ becomes A = UΣVᵀ.** Multiply both sides by Vᵀ on the right: AVVᵀ = UΣVᵀ. V turns the plane, and Vᵀ turns it back exactly, so together VVᵀ does nothing and only A is left on the left-hand side. They cancel because the columns have length 1 and are perpendicular: a column multiplied with itself, in pairs and added, gives 1; with any other column it gives 0. {#undo}

**Check it on one matrix.** Take A = [[3, 0], [4, 5]]. The algorithm says that v₁ points along (1, 1) and v₂ along (−1, 1), two perpendicular directions. Send them through A: {#w1}

<span class="st">A times (1, 1): (3×1 + 0×1, 4×1 + 5×1) = (3, 9)</span> <span class="st">length goes from √(1 + 1) = √2 to √(9 + 81) = √90, a factor σ₁ = √90 / √2 = √45 ≈ 6.708</span> <span class="st">A times (−1, 1): (−3 + 0, −4 + 5) = (−3, 1)</span> <span class="st">length goes from √2 to √(9 + 1) = √10, a factor σ₂ = √10 / √2 = √5 ≈ 2.236</span> {#w1calc .formula}

The two directions that come out, (3, 9) and (−3, 1), are perpendicular as well: 3 × (−3) + 9 × 1 = 0 (two arrows are perpendicular when the products of their coordinates add up to 0). A perpendicular pair goes in, a perpendicular pair comes out, each multiplied by its own factor: that is everything the decomposition says. {#w1end}

This is not special to 2 × 2. Any matrix with m rows and n columns, square or not, invertible or not, has such a decomposition: there is a set of perpendicular directions in the input space that the matrix sends to another set of perpendicular directions in the output space, each multiplied by a factor. Beltrami and Jordan proved this separately in the 1870s; in 1965 Golub and Kahan gave a way to compute it stably on a computer, and every numerical library now has it. This decomposition is called the **singular value decomposition**, SVD for short, and the short form is used from here on. {#p2}

::: diagram dg-svd keys=dg.svd
cap: Fig. 1. The three steps for the matrix A = [[3, 0], [4, 5]]: first rotate the unit circle by {=ch1.angV} (the circle is still a circle at this step; only the gold and cyan radii have been turned onto the coordinate axes), then stretch along the two axes by {=ch1.s1} and {=ch1.s2}, and finally rotate the whole ellipse into its place. Drawn from this page's model.
aria: Diagram: four small panels from left to right: the unit circle, the circle after the first rotation, the ellipse after stretching, and the ellipse in its final position, with two perpendicular radii marked throughout
in: unit circle
rot1: rotate Vᵀ
str: stretch Σ
rot2: rotate U
:::

Why not just use eigenvectors? [[eigenvectors#step1|Eigenvectors]] are the directions that are only stretched and not turned. They make sense only for square matrices, they are generally not perpendicular, and sometimes they have no real solutions at all. Singular vectors ask a different question: they do not require the output direction to match the input direction, only that the inputs be perpendicular and the outputs be perpendicular too. For symmetric matrices the two questions give the same answer (the singular values are the absolute values of the eigenvalues); for non-symmetric ones the difference is large. The shear matrix [[1, 1], [0, 1]] has both eigenvalues equal to 1, so it seems not to stretch anything at all. Its singular values are {=ch1.shear1} and {=ch1.shear2}: the golden ratio and its reciprocal. It does stretch one direction and squash another. {#p3}

::: lab ch1-model
model.title: What a 2 × 2 matrix does to the unit circle
model.how: Drag the four sliders to set the matrix [[a, b], [c, d]]. The grey circle is the unit circle, and the gold curve is the transformed ellipse. The dashed arrows are the right singular vectors v₁ and v₂ (the input directions), and the solid arrows are σ₁u₁ and σ₂u₂ (where they are sent). The buttons below show only the first few of the three steps.
ctl.a: a (top left)
ctl.b: b (top right)
ctl.c: c (bottom left)
ctl.d: d (bottom right)
st.label: Stop after step
st.0: none
st.1: rotate Vᵀ
st.2: then stretch Σ
st.3: then rotate U
btn.shear: shear [[1,1],[0,1]]
btn.flip: with reflection [[1,2],[2,1]]
cv.aria: The unit circle on a coordinate plane and the ellipse the matrix turns it into, with singular-vector arrows
leg.c: unit circle
leg.e: transformed
leg.v: input direction v
leg.u: output σu
read.s1: σ₁
read.s2: σ₂
read.det: σ₁σ₂ and |det A|
read.cond: σ₁ / σ₂
say.ok: Long axis {s1}, short axis {s2}. The area is scaled by σ₁σ₂ = {p}, exactly the absolute value of the determinant {d}: the two rotations do not change area, only the stretch does.
say.refl: The determinant is {d}, which is negative: this matrix flips the plane over. The flip sits in U (U is a reflection rather than a rotation). The singular values are still {s1} and {s2}, and they are still never negative.
say.sing: σ₂ = 0: the whole plane is squashed onto a line, so the rank is 1. The ellipse degenerates into a segment whose half-length is {s1}; the determinant is 0.
:::

The default matrix is [[3, 0], [4, 5]]: σ₁ = {=ch1.s1}, σ₂ = {=ch1.s2}, and their product is {=ch1.det}, exactly the determinant. This is the general rule: the two rotations do not change area, so |det A| = σ₁σ₂⋯σₙ ([[linear-transform#step2|the determinant is an area scale factor]]). When the determinant is negative, one of the three steps is a reflection; a mirror flip does not change the size of the stretch, so singular values are never negative. σ₁/σ₂ is called the condition number; here it is {=ch1.cond}. It tells you how much more strongly the matrix stretches some directions than others, and Chapter 4 shows why that matters. {#p4}

The determinant is top left × bottom right − top right × bottom left, here 3 × 5 − 0 × 4 = 15. On the other side, σ₁σ₂ = √45 × √5 = √225 = 15, the same number. The bars in |det A| mean: drop a minus sign and look only at the size. {#det}

Writing the three steps differently gives the form this essay really uses: {#p5}

A = σ₁ u₁v₁ᵀ + σ₂ u₂v₂ᵀ + ⋯ + σᵣ uᵣvᵣᵀ {#eq2 .formula}

Each term uᵢvᵢᵀ is a "rank-1 table": a column of numbers times a row of numbers, where entry (i, j) equals the i-th number of u times the j-th number of v. It is the simplest possible table: every row is just a multiple of the same row. Any table is a stack of several rank-1 tables, each with a weight σ. Here r is the number of nonzero singular values, which is the rank of the matrix: how many genuinely independent rows (or columns) the table has. {#p6}

Split [[3, 0], [4, 5]] in this way. u₁ is (1, 3) shrunk to length 1, that is (1, 3)/√10, and v₁ is (1, 1)/√2. A column times a row is one multiplication per cell: {#w2}

<span class="st">u₁v₁ᵀ = <span class="nb">[[1×1, 1×1], [3×1, 3×1]]</span> / √20 = <span class="nb">[[1, 1], [3, 3]]</span> / √20</span> <span class="st">first layer: times σ₁ = √45, and √45 / √20 = 1.5, so <span class="nb">[[1.5, 1.5], [4.5, 4.5]]</span></span> <span class="st">second layer: u₂ = (−3, 1)/√10, v₂ = (−1, 1)/√2, σ₂ / √20 = √5 / √20 = 0.5, so <span class="nb">[[1.5, −1.5], [−0.5, 0.5]]</span></span> <span class="st">the two layers added: <span class="nb">[[3, 0], [4, 5]]</span></span> {#w2calc .formula}

Why does a product of three tables turn into a sum of layers? Because Σ has numbers only on its diagonal: when the product is multiplied out, u₁ meets only σ₁ and v₁, and u₂ meets only σ₂ and v₂. Nothing crosses over. {#w2why}

::: diagram dg-layers keys=dg.layers
cap: Small figure: the same split. The second layer is much "lighter" than the first, so the first layer alone already looks a little like the original table. The numbers in the cells are computed from this page's model.
aria: Diagram: a two-by-two table 3, 0, 4, 5 equals a first layer 1.5, 1.5, 4.5, 4.5 plus a second layer 1.5, minus 1.5, minus 0.5, 0.5
a: table A
l1: layer 1: σ₁u₁v₁ᵀ
l2: layer 2: σ₂u₂v₂ᵀ
:::

::: diagram dg-outer keys=dg.outer
cap: Fig. 2. A 6 × 8 table, split into a sum of rank-1 tables, each formed by a column times a row, each with a weight σᵢ, from largest to smallest. Shading shows the values in the cells (schematic).
aria: Diagram: a large grid of cells equals a sum of several striped grids, each formed by one column multiplied by one row, each preceded by a weight that gets smaller
eq: =
a: a table
l1: σ₁ × column × row
l2: σ₂ × …
more: + ⋯
:::

Limits of the model: it draws only 2 × 2. The geometry of a large matrix is the same idea in higher dimensions: the unit sphere becomes an "ellipsoid", and each singular value is one of its semi-axes. The slider step is 0.5, so you cannot see the moment in a continuous change when the singular vectors suddenly turn by 90° (when two singular values are equal, the directions are not unique). {.take}

## Cut the Small Stretches: The Best Low-Rank Approximation {#ch2}

::: strings
toc: The best low-rank approximation
:::

Keep only the largest k singular values, replace the rest with zero, and the resulting rank-k matrix is the closest of all rank-k matrices to the original table; the squared error is exactly the sum of the squares of the singular values that were thrown away. This is the Eckart–Young theorem (1936). {.law}

The formula in the previous chapter says a table is r rank-1 tables stacked with weights σ₁ ≥ σ₂ ≥ ⋯. If the later σ are small, the later layers contribute almost nothing to the whole table, so dropping them barely changes it. The intuition is right, and it can be proved to be the best way to drop them: in the sense of the sum of squared cell differences (the Frobenius norm), no rank-k matrix is closer than the truncated SVD. Eckart and Young proved this in 1936 in a psychometrics journal, to compress a large table of test scores into a few "factors".

‖A − Aₖ‖² = σₖ₊₁² + σₖ₊₂² + ⋯ + σᵣ²  Aₖ = σ₁u₁v₁ᵀ + ⋯ + σₖuₖvₖᵀ {#eq .formula}

**The symbols.** A is the original table, Aₖ the approximation that keeps only the first k layers, and A − Aₖ says how far off each cell is. The double bars with a square, ‖ ‖², mean: square every cell of the table and add them all up, which is the "sum of squared cell differences" above. σₖ₊₁ is the first singular value that is thrown away, and σᵣ is the last one that is not zero. {#read}

**A check.** Use the table split in Chapter 1 and keep only the first layer (k = 1). What is missing is the second layer, [[1.5, −1.5], [−0.5, 0.5]]: {#w1}

<span class="st">four cells squared and added: 2.25 + 2.25 + 0.25 + 0.25 = 5, and σ₂² = (√5)² = 5</span> <span class="st">the whole original table: 9 + 0 + 16 + 25 = 50, and σ₁² + σ₂² = 45 + 5 = 50</span> {#w1calc .formula}

So 5 out of 50 is lost. The "relative error" in the readout below is this fraction with a square root taken: √(5 / 50) ≈ 31.6%. The root brings a squared quantity back to the same scale as the numbers in the cells. Any other way of cutting does worse. Keep only the second row, for example, [[0, 0], [4, 5]]: its rank is also 1, but the error is 3² = 9, more than 5. {#w1end}

Why are there no cross terms in the error? Because different layers are perpendicular: multiply matching cells of the two layers and add, and you get 1.5 × 1.5 − 1.5 × 1.5 − 4.5 × 0.5 + 4.5 × 0.5 = 0. So the squares simply add, just as the squares of the two short sides of a right triangle do ([[pythagoras#step1|the Pythagorean theorem]]). {#why}

How many numbers does a rank-k approximation need to store? k columns of u (m numbers each), k rows of v (n numbers each), and k values of σ: in total k(m + n + 1), against m × n for the original table. The figure below is a table of 96 rows and 64 columns, 6,144 numbers between 0 and 255, which happens to be a picture too. {#p2}

For k = 10 that is 10 × (96 + 64 + 1) = 1,610 numbers, about a quarter of 6,144. For k = 38 it is 38 × 161 = 6,118, still a small saving; k = 39 needs 6,279, more than the original. A "log scale" on a vertical axis means that each equal step up multiplies the value by a fixed factor, here 10 per labelled step, instead of adding a fixed amount. {#store}

::: lab ch2-model
model.title: The rank of the Mona Lisa
model.how: On the left is the original table; on the right is the approximation that keeps only the first k singular values. Drag k and see when the picture becomes recognisable and when it is nearly indistinguishable from the original. The first line chart below shows all 64 singular values (log scale on the vertical axis); the second shows how the relative error falls as k grows. Switch to "random noise", a table of the same size where each cell is a random number from 0 to 255, and drag k again.
ctl.k: Number of singular values kept k
src.label: Table contents
src.img: Mona Lisa
src.noise: random noise
cv.aria: Two small grey images side by side: the original and the rank-k approximation; below, a line chart of singular values from largest to smallest, with a vertical line marking k
sp.aria: Line chart: singular values from largest to smallest, log vertical axis, a vertical line marking the current k
sp.x: index i →
sp.y: ↑ singular value σᵢ (log)
er.aria: Line chart: relative error falls as the number of kept singular values k rises, a dot marking the current k
er.x: number kept k →
er.y: ↑ relative error (%)
img.o: original
img.k: rank k
read.err: relative error
read.store: numbers to store
read.share: of the original
read.eff: effective rank
say.ok: Keeping {k} singular values, the relative error is {e}, and you store only {s} numbers, {p} of the original. The {r} discarded layers add up to only {e}.
say.over: Keeping {k} requires storing {s} numbers, already more than the original 6,144: once k is above 38, storing the factors separately takes more space. The error is {e}.
say.noise: Random noise: keeping {k} singular values still leaves an error of {e}. Apart from the first (the average brightness of the whole table), the noise singular values fall very slowly, with no cliff, so dropping any layer costs about the same.
:::

In the picture the singular values fall quickly: the first is {=ch2.s1}, and the tenth is down to {=ch2.s10}. Keeping k = 10 layers gives a relative error of {=ch2.e10}, needs {=ch2.st10} numbers, {=ch2.sh10} of the original; the error falls below 10% at k = {=ch2.k10}, and below 5% at k = {=ch2.k5}. Noise is completely different: keeping 10 layers still leaves an error of {=ch2.ne10}, and getting below 10% needs {=ch2.nk10} layers, three quarters of all 64. The noise singular values also fall, from {=ch2.ns2} at the second to {=ch2.nsl} at the last, but very smoothly, with no cliff. Chapter 6 shows that the width of this slope can be computed in advance. {#p3}

::: diagram dg-spectrum keys=dg.spectrum
cap: Fig. 3. Singular values (log vertical axis) of two tables of the same size: the picture's curve is steep at first and then keeps falling; noise is a gentle slope after the first value, with no cliff. Drawn from this page's model.
aria: Diagram: two singular-value curves, one falling steadily from a high start, the other with a very high first point and the rest almost a flat horizontal line
img: Mona Lisa
noise: random noise
x: index →
y: ↑ σ (log)
:::

This is the answer to the chapter's question: **how much information a table holds is set by how fast its singular values fall.** If they fall quickly, the rows are highly similar and a few layers are enough; if they stay flat, every layer matters equally and there is no shortcut. The "effective rank" in the readout compresses this into one number: normalise the singular values into a set of proportions, take the entropy, and exponentiate (the definition of Roy and Vetterli, 2007). For the picture the effective rank is {=ch2.eff}; for noise it is {=ch2.neff}; the maximum is 64. {#p4}

Small numbers make the effective rank clear. If two singular values are equal, each has a share of one half; the entropy is −(0.5 ln 0.5 + 0.5 ln 0.5) = 0.693, and e^0.693 = 2: both layers are in use. With the 6.708 and 2.236 of Chapter 1 the shares are 0.75 and 0.25, the entropy is −(0.75 ln 0.75 + 0.25 ln 0.25) = 0.562, and e^0.562 ≈ 1.75: more than one layer, fewer than two. Here ln is the natural logarithm ([[what-is-eulers-number#ch4|what that is]]); the minus sign is there because the logarithm of a number below 1 is negative. Entropy here measures how evenly the total is spread. {#eff}

One thing is easy to get wrong: JPEG (the picture format of the Joint Photographic Experts Group) does not compress images with SVD. It replaces small blocks with a basis of cosines (a fixed basis, so it need not be recomputed for each image) and stores the high-frequency coefficients, which the eye is insensitive to, very coarsely. DSC (Display Stream Compression) and 4:2:0 (colour stored only once for every 2 × 2 pixels) on the screen link are also "change the basis, drop what the eye does not notice" ([[how-pixels-reach-a-screen#ch7|Chapter 7 of How Pixels Reach a Screen]]). SVD gives the best basis for this one table, at the cost of having to store the basis too. Compression on a phone has another route: guess first, and store only the parts where the guess was wrong ([[inside-a-phone#compress|Ten Ideas Inside One Phone]]). What these methods have in common: real-world tables have structure, and the structure is what can be stored less. {#p5}

Limits of the model: the error is measured by the sum of squared cell differences, which is not the same as how the eye judges "looks like"; the eye is more sensitive to edges than to large areas of brightness. The picture is only 96 × 64; for large images the singular values usually fall more slowly, though the curve has a similar shape. The random noise uses a uniform distribution and a fixed random seed. JPEG doesn’t work out patterns for each picture; all pictures share the same 64. See [[how-jpeg-shrinks-a-photo#ch3|How Does JPEG Compression Work?, chapter 3]]. {.take}

## The Principal Directions of Data {#ch3}

::: strings
toc: The principal directions of data
:::

Take a cloud of data points, subtract the mean, and arrange them as a table. Its right singular vectors are the directions in which the data are spread out most; they are called the principal components. The square of each singular value divided by n − 1 is the variance of the data along that direction. Principal component analysis is just an SVD of this table, keeping the first few directions. {.law}

[[eigenvectors#step5|Step 5 of Eigenvalues and Eigenvectors]] already turned one axis: the direction in which the data have the largest variance when projected is the largest eigenvector of the covariance matrix, and that is the definition of principal component analysis (PCA). This chapter takes three more steps: it is the same thing as the SVD; it is sensitive to units and outliers; and in high dimensions it is the first choice for dimensionality reduction.

First, the same thing. Take n points (each with p coordinates), subtract the mean, and arrange them as an n × p table X. The covariance matrix is C = XᵀX / (n − 1). Substitute X = UΣVᵀ:

First, what C is: a p × p table that answers the question "how do these columns vary together?" On its diagonal stands the variance of each column; every other cell is the covariance of two columns, positive when they tend to be high together and low together, negative when one is high while the other is low. The division is by n − 1 and not by n because the mean was computed from the same data; see [[what-standard-deviation-means#ch5|chapter 5 of the essay on standard deviation]]. The substitution takes three steps: {#steps}

<span class="st">Xᵀ = V Σ Uᵀ  (a transpose reverses the order of a product; Σ stays the same when rows and columns are swapped)</span> <span class="st">XᵀX = V Σ (Uᵀ U) Σ Vᵀ = V Σ² Vᵀ  (the columns of U are perpendicular and have length 1, so UᵀU cancels)</span> <span class="st">then divide by n − 1:</span> {#stepcalc .formula}

C = V (Σ² / (n − 1)) Vᵀ {#eq .formula}

**Three points by hand.** Take (1, 2), (−2, −1) and (1, −1). Each column already adds up to 0, so the mean is subtracted; n = 3, so divide by 2. {#w1}

<span class="st">squares of the first column 1 + 4 + 1 = 6, of the second 4 + 1 + 1 = 6, products of the two 2 + 2 − 1 = 3</span> <span class="st">C = <span class="nb">[[6, 3], [3, 6]]</span> / 2 = <span class="nb">[[3, 1.5], [1.5, 3]]</span></span> <span class="st">C times (1, 1) = (4.5, 4.5) = 4.5 × (1, 1)</span> <span class="st">C times (−1, 1) = (−1.5, 1.5) = 1.5 × (−1, 1)</span> {#w1calc .formula}

So the two principal directions are (1, 1) and (−1, 1), and the variances along them are 4.5 and 1.5 (λ₁ and λ₂ in the readout below). The first direction explains 4.5 / (4.5 + 1.5) = 75% of the variance. Now the same from the SVD side: decompose this X with three rows and two columns and you get σ₁² = 9 and σ₂² = 3; divided by n − 1 = 2 they are 4.5 and 1.5 again. {#w1end}

So the eigenvectors of C are the right singular vectors v of X, and the eigenvalues are σ² / (n − 1); you never need to compute C first. Real software works this way too: an SVD applied directly to X is more accurate than forming XᵀX first, because squaring also squares the condition number (Chapter 4). The left singular vector u multiplied by σ gives each point's new coordinates along the principal direction. {#p3}

::: diagram dg-pca keys=dg.pca
cap: Fig. 4. The 40 points in this chapter's model (after subtracting the mean), with the first principal component (gold) and the second (cyan). The projection of each point onto the first component (thin line) keeps most of the variance; what is discarded is the short piece in the perpendicular direction. Drawn from this page's model.
aria: Diagram: a cloud of points stretched along a slant, a gold long axis through it, a cyan short axis perpendicular to it, and a few points with thin lines projecting onto the long axis
pc1: first component
pc2: second component
:::

::: lab ch3-model
model.title: Drag the data points and watch the principal direction turn
model.how: 40 points are generated from a fixed random seed. Drag any point with the mouse or your finger (dragging it far away makes it an outlier). The buttons above change the units: multiply the horizontal coordinate by 10 (for example, from metres to decimetres), or first standardise each of the two columns (subtract the mean and divide by the standard deviation) and then run PCA. The gold line is the first principal component and the cyan line is the second, drawn with lengths proportional to their standard deviations.
u.label: horizontal units
u.raw: as is
u.x10: horizontal × 10
u.std: standardise both columns
cv.aria: Scatter plot with the first and second principal component axes; the points can be dragged
read.ang: direction of the first principal component
read.share: variance it explains
read.l: the two variances λ₁ / λ₂
say.raw: The first principal component points toward {a} and explains {s} of the variance. If you drop the second direction, each point can be remembered by one number, and the variance lost is {r}.
say.x10: Changing only the unit of the horizontal axis to a smaller one turns the first principal component to {a}, which now "explains" {s} of the variance: part of the "principal direction" that PCA finds is chosen by the units.
say.std: After standardising, both columns have variance 1; the first principal component points toward {a} and explains {s}. When two variables have different units and scales, this is usually what you should do first.
:::

For the default point cloud, the first principal component points toward {=ch3.ang} and explains {=ch3.sh} of the variance. Multiply only the horizontal coordinate by 10, and it turns to {=ch3.angx}, "explaining" {=ch3.shx}, although the data have not changed, only the units. Standardise both columns, and the result becomes {=ch3.angs} and {=ch3.shs}. Drag any one point far away and the principal direction is pulled toward it: variance is a square, so a point ten times farther from the centre contributes a hundred times as much to the variance. {#p4}

These are the two common traps of PCA. In real applications, one use is "a few directions explain many variables": dozens of maturities of interest rates move together every day, and the first three principal components (level, slope and curvature) explain most of the movement; see [[what-the-yield-curve-says#ch8|Chapter 8 of What the Yield Curve Says]]. The first principal component of stock returns is roughly "the whole market", and factor models start from there ([[what-a-stock-is-worth#ch7|Chapter 7 of What a Stock Is Worth]]). Another use is drawing: projecting hundreds of dimensions of [[embeddings#step0|word vectors]] onto the first two principal components lets you see on paper which words cluster together. When each point has several hundred dimensions, the first few principal directions often account for more than half the variance. That is dimensionality reduction: a few coordinates replace the original several hundred. The error ellipse in the [[kalman#step5|Kalman filter]] is also the principal directions of a covariance matrix. {#p5}

Limits of the model: with only two dimensions, "dimensionality reduction" just goes from two numbers to one. PCA finds the straight direction of greatest variance; if the data spread along a curved line, it will use several directions to approximate it. It also looks only at variance, not at which direction is useful for what you want to predict. {.take}

## When There Are More Equations Than Unknowns {#ch4}

::: strings
toc: More equations than unknowns
:::

When there are more equations than unknowns, there is generally no exact solution. The least-squares answer is the perpendicular projection of b onto the plane spanned by the columns of A: the residual is perpendicular to every column. Written with the SVD, this is the pseudoinverse A⁺ = VΣ⁺Uᵀ, where Σ⁺ replaces each nonzero σ by 1/σ. A very small σ becomes a very large 1/σ, which is why the solution gets amplified by noise. {.law}

Ten points, and we want a line y = a + bx through them. Each point gives one equation: ten equations, two unknowns, so in general no line passes through all ten points. In matrix form: A is a 10 × 2 table (the first column is all 1s, the second is x), the unknowns are (a, b), and the right-hand side is the ten values of y. The places Ax can reach form the plane spanned by the two columns of A; b generally does not lie in that plane.

Which point in the plane is closest to b? Drop a perpendicular from b to the plane; its foot p is the answer. The residual r = b − p is then perpendicular to the plane, which means it is perpendicular to every column of A: Aᵀ(b − Ax) = 0. This gives the normal equations:

AᵀA x̂ = Aᵀb  ‖b‖² = ‖Ax̂‖² + ‖r‖² {#eq .formula}

**The symbols.** x̂ is read "x hat"; the hat marks it as an estimated best answer, here the pair (a, b). The b on the right-hand side is the column of observed values; it only happens to share its letter with the slope b of the line. Each row of Aᵀ is a column of A, so "Aᵀ times the residual is 0" says that the residual, multiplied in pairs with each column and added up, gives 0: it is perpendicular to every one of them. ‖b‖² is a column of numbers squared one by one and added. {#read}

The last equation in the box is the [[pythagoras#step1|Pythagorean theorem]]: b, the projection and the residual form a right triangle. "Minimise the sum of squared residuals" and "perpendicular projection" are the same thing. Legendre published it in 1805; Gauss said he had been using it since 1795, and in 1801 used it to compute the orbit of the dwarf planet Ceres from a few dozen days of observations. Least squares as a statistical method (correlation coefficients, regression lines, R²) is covered in [[regression-correlation#step1|Regression & Correlation]]; this chapter covers only its geometry and what the SVD adds. {#p3}

**Three points, solved.** Take (0, 1), (1, 1) and (2, 4). The three equations are a = 1, a + b = 1 and a + 2b = 4. The first two demand a = 1 and b = 0, and then the third says 1 = 4, so no line satisfies all three. The normal equations press them into two: the first is the three equations simply added (the first column of A is all 1s), the second is each equation multiplied by its own x and then added (the second column of A is x). {#w1}

<span class="st">3a + 3b = 1 + 1 + 4 = 6</span> <span class="st">3a + 5b = 0×1 + 1×1 + 2×4 = 9</span> <span class="st">subtract the first from the second: 2b = 3, b = 1.5, a = 0.5</span> {#w1calc .formula}

The line is y = 0.5 + 1.5x. At the three points it gives 0.5, 2 and 3.5, so the residuals are 0.5, −1 and 0.5. Two checks. Perpendicular: 0.5 − 1 + 0.5 = 0, and multiplied by x first, 0 − 1 + 1 = 0. Pythagoras: observed values 1 + 1 + 16 = 18, fitted values 0.25 + 4 + 12.25 = 16.5, residuals 0.25 + 1 + 0.25 = 1.5, and 18 = 16.5 + 1.5. Another line that looks reasonable, y = 1 + x, has residuals 0, −1 and 1, with squares adding up to 2, more than 1.5. {#w1end}

::: diagram dg-three keys=dg.three
cap: Small figure: these three points and their least-squares line y = 0.5 + 1.5x. The red pieces are the residuals, with their sizes: the two outer points lie 0.5 above the line, the middle one 1 below it, and they cancel exactly. Drawn to scale.
aria: Diagram: the three points (0, 1), (1, 1) and (2, 4) and a line of slope 1.5; the three vertical residuals have lengths 0.5, 1 and 0.5
line: y = 0.5 + 1.5x
:::

::: diagram dg-proj keys=dg.proj
cap: Fig. 5. Least squares is a perpendicular projection: b is not in the plane spanned by the columns of A; the point p = Ax̂ on the plane closest to it is the foot of the perpendicular, and the residual r is perpendicular to the plane (schematic).
aria: Diagram: a tilted plane, a vector b off the plane, its foot p on the plane, and the perpendicular residual from p to b
b: b (observed)
p: p = Ax̂
r: r (residual)
plane: plane spanned by A's columns
:::

::: lab ch4-model
model.title: Drag one point and see how far the line is pulled
model.how: Nine grey points are fixed, and the gold point can be dragged (or use the two sliders below). The gold line is the least-squares line through all ten points; the grey dashed line is the line fitted to the nine grey points alone. Put the gold point at the far right and drag it down, then put it in the middle and drag it down, and compare how far the line moves.
ctl.x: gold point's x coordinate
ctl.y: gold point's y coordinate
cv.aria: Scatter plot with ten points and two fitted lines; the gold point can be dragged; residuals are drawn as vertical lines
leg.all: line through all ten points
leg.nine: nine grey points only
read.b: slope b
read.b9: without the gold point
read.lev: leverage of the gold point
read.rss: sum of squared residuals
say.far: The gold point is at x = {x}, with leverage {h}: it is far from the average x, so the line pivots around the middle, and this single point pulls the slope from {b9} to {b}.
say.mid: The gold point is at x = {x}, but its leverage is only {h}: it sits in the middle and mainly shifts the whole line up or down. The slope is {b}, close to the {b9} without it.
:::

By default the gold point is at (10, 2), much lower than the trend of the other nine points. The slope fitted to the nine points alone is {=ch4.b9}; with the gold point added, the slope drops to {=ch4.b}. The same low point placed in the middle at x = 5.5 changes the slope only to {=ch4.bm}. The difference is the "leverage": a point at either end has leverage {=ch4.lev}, while one in the middle has {=ch4.levm}. Leverage is a diagonal entry of the projection matrix A(AᵀA)⁻¹Aᵀ; it says how much this point's own y contributes to its own fitted value. {#p4}

Where that matrix comes from: multiply both sides of the normal equations by (AᵀA)⁻¹ (the raised ⁻¹ is the "inverse", which cancels the AᵀA in front of x̂) and you get x̂ = (AᵀA)⁻¹Aᵀb; multiply by A as well, and you have the table that turns the observed values b into the fitted values Ax̂. For a straight line its diagonal entries have a simple form: 1/n plus this point's share of all the squared distances from the average x. The ten points have x from 1 to 10, with average 5.5, and their squared distances add up to 82.5. For the point at x = 10: 1/10 + 4.5² / 82.5 = 0.1 + 0.245 = 0.345, about 0.35. The farther from the centre, the larger the second part. {#lev}

The SVD adds two things here. First, the solution can be written directly: x̂ = A⁺b = Σ (uᵢᵀb / σᵢ) vᵢ. Split b along each u direction, divide by the stretch in that direction, and map back along v. When there is no exact solution it gives the least-squares solution; when the solution is not unique (more unknowns than equations), it picks the shortest of all solutions. This A⁺ is the Moore–Penrose pseudoinverse (Moore 1920, Penrose 1955). {#p5}

**Why the formula looks like this.** A = UΣVᵀ rotates, stretches and rotates again. To go back, undo the three steps in reverse order: rotate back with Uᵀ, divide by the stretch factors, rotate back with V. Hence A⁺ = VΣ⁺Uᵀ. The Σ in front of the bracket here means "add up the results for every direction i"; uᵢᵀb is uᵢ and b multiplied in pairs and added, which is how far b reaches in the direction uᵢ. Take A = [[3, 0], [4, 5]] from Chapter 1 again, with b = (0, 10): {#pinv}

<span class="st">direction 1: u₁ᵀb = (1×0 + 3×10) / √10 = 9.487; divided by σ₁ = 6.708: 1.414; times v₁ = (1, 1)/√2: (1, 1)</span> <span class="st">direction 2: u₂ᵀb = (−3×0 + 1×10) / √10 = 3.162; divided by σ₂ = 2.236: 1.414; times v₂ = (−1, 1)/√2: (−1, 1)</span> <span class="st">added: x̂ = (0, 2). Put back in: A times (0, 2) = (0, 10), which is b</span> {#pinvcalc .formula}

Second, it shows when the answer cannot be trusted. Dividing by σᵢ, if σᵢ is tiny, means multiplying by a very large number. The matrix [[1, 1], [1, 1.01]] has two almost identical columns: σ₁ = {=ch4.cs1}, σ₂ is only {=ch4.cs2}, and the condition number is about {=ch4.cond}. With right-hand side (2, 2.01) the solution is (1, 1); change the second number to 2.02, a shift of only 0.01, and the solution jumps to ({=ch4.j1}, {=ch4.j2}). An error of 0.01 in the data has been amplified about a hundredfold. In regression this is called multicollinearity: two explanatory variables are nearly the same, so their individual coefficients cannot be separated. The usual remedy is ridge regression: replace 1/σ by σ/(σ² + λ), which barely changes when σ is large and no longer explodes when σ is small. For the example above with λ = 0.01, the solution is ({=ch4.r1}, {=ch4.r2}), almost unaffected by that 0.01 shift, at the cost of a little bias. {#p6}

**Why it jumps so far.** Written as two equations it is easy to see: x₁ + x₂ = 2 and x₁ + 1.01x₂ = 2.01. Subtract, and only 0.01x₂ = 0.01 is left, so x₂ = 1. Change the right-hand side to 2.02 and the subtraction gives 0.01x₂ = 0.02, so x₂ becomes 2. The whole answer rests on a difference of 0.01, and the error of 0.01 in the data is just as large. The λ of ridge regression is a small positive number that you choose. This is how it treats the two directions: {#ridge}

<span class="st">large σ₁ = 2.005: 1/σ₁ = 0.499, replaced by σ₁/(σ₁² + 0.01) = 0.498, almost unchanged</span> <span class="st">small σ₂ = 0.0049875 (rounded to 0.0050 above): 1/σ₂ = 200.5, replaced by σ₂/(σ₂² + 0.01) = 0.498, no longer explosive</span> <span class="st">the shift of 0.01 on the right-hand side has a part of 0.00705 along direction 2: × 200.5 it is 1.41, the jump from (1, 1) to (0, 2); × 0.498 it is only 0.0035</span> {#ridgecalc .formula}

That 0.498 comes out twice is a coincidence of this example: λ = 0.01 happens to equal σ₁σ₂. With λ = 0.001 the first direction would stay at 0.499 and the second would be 4.87. {#ridgeend}

[[kalman#step2|The Kalman filter]] can be seen as least squares that is updated as data arrive. As Chapter 3 noted, computing AᵀA and then solving the normal equations squares the condition number, so numerical libraries usually solve least squares with a QR decomposition or an SVD. A QR decomposition splits A into a product of two tables: the columns of Q are perpendicular with length 1, and R has numbers only in its upper right triangle, so the unknowns can be worked out one at a time from the last row upwards, without ever forming AᵀA. {#p7}

Limits of the model: it fits only a straight line, and it assumes the errors are all in y. Outliers are not only points pulled far away: a point can have high leverage and still lie exactly on the trend, in which case it does not change the line but makes the estimate look more precise. Fitting methods that are insensitive to outliers (least absolute deviations, which does not square the errors; the Huber loss, which squares small errors and takes only the size of large ones) are not covered here. {.take}

## Filling In a Table That Is Mostly Blank {#ch5}

::: strings
toc: Filling in a table that is mostly blank
:::

A rating table that is mostly empty is, if there are only a few "tastes" behind it, approximately a low-rank table: it can be written as "users × tastes" times "tastes × products". Fit these two small tables using only the visible cells, multiply them back together, and the blanks are filled. The condition for this to work is that the number of visible cells is clearly larger than the degrees of freedom of the two small tables. {.law}

A video site has hundreds of thousands of users and tens of thousands of films, and each person has seen and rated only a few dozen of them. Over 99% of this table is empty. To recommend a film to you is to guess what would go into the blanks in your row. On 2 October 2006, Netflix released {=ch5.nfR} million ratings ({=ch5.nfU} thousand users, {=ch5.nfM} films, with roughly {=ch5.nfFill} of the cells filled) and offered a prize of one million dollars: whoever could reduce the prediction error of its in-house system, Cinematch, by 10% would receive it.

The most useful idea is that human tastes have few dimensions. If each person can be described by k numbers (how much they like action, how much they like comedy, and so on), and each film is described by k numbers too (how much action it has, how much comedy, and so on), then a rating is approximately the inner product of those two sets of numbers. The whole table is then an m × k table times a k × n table, and its rank is at most k.

R ≈ μ + U Vᵀ  Minimise Σ (rᵢⱼ − μ − uᵢ·vⱼ)² + λ(‖U‖² + ‖V‖²), summed over the visible cells only {#eq .formula}

**The symbols.** rᵢⱼ is the rating user i gave film j, and R is the whole rating table. μ (mu) is the average of all visible ratings. uᵢ is the list of k numbers for user i and vⱼ the list for film j; uᵢ·vⱼ is their inner product, multiplied in pairs and added. U and V here are just two small tables whose columns need not be perpendicular, unlike the U and V of Chapter 1, and Σ means "add up over every visible cell". ‖U‖² and ‖V‖² are the sums of the squares of all the numbers in the two small tables, and λ (lambda) is a weight chosen for them, 1 in the model. {#read}

**Guess one cell.** These numbers are invented: average rating μ = 3.5; one person's two numbers are (1.0, −0.5), meaning they like action and slightly dislike comedy; one film's two numbers are (0.8, 0.4), much action and some comedy. {#w1}

<span class="st">prediction = 3.5 + 1.0×0.8 + (−0.5)×0.4 = 3.5 + 0.8 − 0.2 = 4.1</span> <span class="st">if the actual rating is 4.5, the error of this cell is 0.4, and it adds 0.4² = 0.16 to the total</span> {#w1calc .formula}

**What the λ term prevents.** Suppose someone has rated only one film, with 5 stars, 1.5 above the average, and that film's single number is 0.1. Without the λ term, hitting 1.5 exactly requires a user number of 1.5 / 0.1 = 15; for a film whose number is 1 the prediction would then be 3.5 + 15 = 18.5 stars, which is absurd. With λ = 1 a large number has its own cost, the cheapest choice is 0.1 × 1.5 / (0.1² + 1) ≈ 0.15 (the σ/(σ² + λ) of ridge regression in Chapter 4, with 0.1 in place of σ), and the prediction is about 3.65. With little data, the guess stays near the average. {#lam}

::: diagram dg-factor keys=dg.factor
cap: Fig. 6. An m × n rating table (mostly blank) approximated as the product of an m × k table and a k × n table. The two small tables contain only k(m + n) numbers in total, so as long as enough cells are visible, they can be pinned down (schematic).
aria: Diagram: a large rectangle full of blanks approximately equals a tall narrow rectangle multiplied by a short wide rectangle
r: rating table m × n
u: users m × k
v: items k × n
blank: blank = not rated
:::

Note that this is not the algorithm of Chapter 2. The SVD needs a full table. If you first fill the blanks with 0 or with averages and then run an SVD, you are assuming that "not rated" means "rated the average", and you fit many false data points along with the real ones. Here the error is computed only on the visible cells, using alternating least squares: first fix the small film table and solve, for each user, a tiny least-squares problem for their k numbers (Chapter 4, with the ridge term λ); then fix the user table and solve for each film's k numbers; repeat dozens of times. Each step never increases the objective. {#p3}

::: lab ch5-model
model.title: Completing a 20 × 16 rating table
model.how: This table is generated by a true rank-2 "taste model" with noise of standard deviation 0.25 added. Drag "visible fraction" and choose the rank k used for fitting. The left panel shows the visible cells (grey is blank); the right panel shows the whole table after filling in. The readout compares three ways of guessing the blanks: alternating least squares, each film's average rating, and filling with averages followed by a truncated SVD.
ctl.f: visible fraction of cells
k.label: rank k used for fitting
cv.aria: Two heatmaps side by side: on the left the observed table with blanks, on the right the completed table
pan.obs: observed
pan.fill: filled in
read.rmse: error of alternating least squares
read.base: average rating only
read.naive: fill with average, then SVD
read.dof: visible cells / degrees of freedom
say.ok: {o} cells are visible, {x} the {d} degrees of freedom. The error on the blanks is {e}, much smaller than the {b} from using only average ratings. The noise itself is 0.25, and going lower would mean fitting the noise.
say.weak: Only {o} cells are visible, {x} the {d} degrees of freedom. The data are not enough to pin down the two small tables, and the error of {e} is about the same as the {b} from average ratings.
:::

By default half of the cells are visible ({=ch5.obs} cells), and the fit uses rank 2: the error on the blanks is {=ch5.e50}, using each film's average rating gives {=ch5.b50}, and filling with averages and then truncating an SVD gives {=ch5.n50}. When the visible fraction drops to 20%, the error rises to {=ch5.e20}, about the same as the average-rating guess of {=ch5.b20}: here the visible cells ({=ch5.obs20} of them) are fewer than the degrees of freedom of the two small tables, k(m + n − k) = {=ch5.dof}, so there is not enough information to pin them down. {#p4}

Why is a k subtracted in the degrees of freedom? The two small tables hold k(m + n) = 2 × (20 + 16) = 72 numbers, but some changes leave no trace: double one of the users' numbers for every user, halve the matching number for every film, and the product is exactly the same table. There are k × k = 4 such empty changes, so 72 − 4 = 68 numbers really have to be settled by the data. The full table has 20 × 16 = 320 cells; half of them is 160, and 20% is 64. {#dof}

Candès and Recht (a preprint first posted in 2008, formally published in 2009) proved a stronger result: if the table really is low-rank, its information is not concentrated in a few rows or columns, and the blanks are placed at random, then for an n × n table of rank r, observing about C·n¹·²·r·log n cells (C a constant) is enough to recover the table **exactly**. Later work pushed the threshold closer to the degrees of freedom themselves. The method is to choose, among all tables consistent with the observations, the one with the smallest sum of singular values (nuclear-norm minimisation). The winning team of the Netflix Prize, BellKor's Pragmatic Chaos, collected its prize on 21 September 2009, with a test-set error of {=ch5.nfWin}, {=ch5.nfImp} lower than Cinematch's {=ch5.nfCine}. Their model was a blend of several hundred predictors, whose heaviest component was this kind of matrix factorisation, plus corrections such as "this user rates generously", "this film is generally rated highly" and "tastes drift over time" (the survey by Koren, Bell and Volinsky, 2009). The error here is the root-mean-square error: how many stars each prediction is off, squared, averaged, then the square root taken; (0.9525 − 0.8567) / 0.9525 is the reduction. The log in the theorem is a logarithm, which grows very slowly: when n goes from 1,000 to 10,000 the number of cells becomes 100 times as large, but by this formula the number that must be seen becomes only about 21 times as large, so the bigger the table, the smaller the share that is needed. {#p5}

Limits of the model: the table is small, its true rank is known to be 2, and the blanks are completely random. In the real world the blanks are not random (people rate the films they would watch), ratings are a weak signal (whether someone watched a film and for how long are often more useful), and recommender systems today mostly use neural networks, of which matrix factorisation is a baseline and one component. At the default proportion, raising the rank to 3 or 4 makes the error go up rather than down: the extra dimensions are fitting noise. {.take}

## Noise Has Singular Values Too {#ch6}

::: strings
toc: The singular values of noise
:::

A table of pure noise also has singular values, and they are not zero: they line up in a band whose width can be computed in advance. For n rows and p columns of noise with variance 1, the eigenvalues of the sample covariance lie between (1 − √γ)² and (1 + √γ)², where γ = p/n. A real signal direction must have strength above √γ to emerge from this band; weaker than that, as long as the ratio of p to n stays the same, it looks just like noise. {.law}

Chapter 2's noise already gave a hint: for a random table, the singular values form a gentle slope and are not zero. The principal components of Chapter 3 and the tastes of Chapter 5 were estimated from data. The question is: among the large directions you estimated, which are real and which are just noise that happened to line up?

Take an n × p table in which each cell is an independent [[central-limit-theorem#step2|standard normal]] random number, and compute the sample covariance S = XᵀX / n. The true covariance is the identity matrix, so every direction has variance 1 and the eigenvalues of S "should" all be near 1. But when p and n are of the same order, that is not what happens. In 1967 Marchenko and Pastur proved that as n and p grow together with γ = p/n fixed, the distribution of eigenvalues converges to a definite curve:

λ± = (1 ± √γ)² {#eq2 .formula}

**The symbols.** This line is really two formulas: with the minus sign it gives λ₋, the left end of the band, with the plus sign λ₊, the right end. In this chapter λ is an eigenvalue, the variance estimated along some direction; it has nothing to do with the weight λ of the last chapter. γ (gamma) = p/n is the number of variables divided by the number of observations. The division here is by n and not n − 1, because the mean is known to be 0 and need not be estimated. {#read}

<span class="st">80 variables, 320 observations: γ = 80 / 320 = 0.25, √γ = 0.5</span> <span class="st">left end (1 − 0.5)² = 0.25, right end (1 + 0.5)² = 2.25</span> {#w1calc .formula}

**Why it has this form.** In an n × p table of pure noise the largest singular value is about √n + √p and the smallest about √n − √p. A variance is a squared singular value divided by n (Chapter 3), so (√n ± √p)² / n = (1 ± √(p/n))². With n = 320 and p = 80: (17.89 + 8.94)² / 320 = 2.25. Double the data (n = 640), and γ is halved and the band shrinks to 0.42 to 1.83; with endless data γ goes to 0 and the band shrinks to a point, the true variance 1. {#why}

When γ = {=ch6.g1} (for example 80 variables and 320 observations), the eigenvalues of pure noise spread from {=ch6.lo1} to {=ch6.hi1}: the largest direction is overestimated by more than a factor of two, and the smallest is underestimated to a quarter. {#p3}

::: diagram dg-mp keys=dg.mp
cap: Fig. 7. The eigenvalue distribution of the sample covariance of pure noise (the Marchenko–Pastur curve), for γ = 0.25 and γ = 0.5. The true variances are all 1 (dashed vertical line), but the estimates spread over a whole range; the larger γ is, the wider the spread. Drawn from the formula in this page's model.
aria: Diagram: two arch-shaped density curves, one narrow and one wide, with a vertical dashed line in the middle marking the true variance of 1
g1: γ = 0.25
g2: γ = 0.5
one: true variance = 1
x: eigenvalue →
:::

The formula of the two arches is written here; you can skip it without losing the thread: {#dens}

Density ρ(x) = √((λ₊ − x)(x − λ₋)) / (2πγx), for x between λ₋ and λ₊ {#eq .formula}

ρ (rho) says how crowded the eigenvalues are near x. The two brackets make it fall to exactly 0 at both ends of the band; the 2πγ below the line makes the area under the whole curve equal to 1; and the division by x pushes the arch to the left. For γ = 0.25 and x = 1: √(1.25 × 0.75) / (2π × 0.25 × 1) = 0.968 / 1.571 = 0.62. A strip of width 0.1 around 1 therefore holds about 6% of the eigenvalues, some 5 out of 80. {#densread}

Now bury a signal in the noise: let the variance along the first coordinate direction be 1 + θ, and 1 for the rest. Can this direction be detected? Baik, Ben Arous and Péché (2005) found a phase transition: when θ ≤ √γ, the largest sample eigenvalue still sticks to the edge of the noise band, and its eigenvector is almost unrelated to the true direction; when θ > √γ, it jumps out of the band, to the position (1 + θ)(1 + γ/θ), and the squared cosine of the angle between its eigenvector and the true direction is (1 − γ/θ²) / (1 + γ/θ) (Paul, 2007). {#p4}

θ (theta) is the extra variance of the signal, on top of the noise. The squared cosine of the angle is a scale from 0 to 1: 1 means the estimated direction coincides with the true one, 0 means they are perpendicular and unrelated. Take θ = 1.5 and γ = 0.25: {#spike}

<span class="st">position: (1 + 1.5) × (1 + 0.25/1.5) = 2.5 × 1.167 = 2.92</span> <span class="st">squared cosine: (1 − 0.25/2.25) / (1 + 0.25/1.5) = 0.889 / 1.167 = 0.76, an angle of about 29°</span> <span class="st">at the threshold θ = 0.5: (1 + 0.5) × (1 + 0.5) = 2.25, exactly the right end of the band</span> {#spikecalc .formula}

The true variance is 2.5 and the estimate 2.92: visible, but pushed up by the noise. The direction is roughly right, and still 29° off. {#spikeend}

::: lab ch6-model
model.title: The band of noise and a signal buried inside it
model.how: Each time, draw an n × 80 random table whose variance along the first coordinate direction is 1 + θ. The bars are a histogram of the 80 sample covariance eigenvalues; the white line is the Marchenko–Pastur curve; the cyan vertical line is the right edge of the band; the red dot is the largest eigenvalue. Drag θ and see when it leaves the band.
ctl.th: signal strength θ
n.label: number of observations n
n.320: n = 320 (γ = 0.25)
n.160: n = 160 (γ = 0.5)
cv.aria: Histogram: the distribution of sample eigenvalues, the theoretical density curve, the position of the band's right edge and of the largest eigenvalue
cv.x: eigenvalue →
cv.y: ↑ density
leg.h: sample eigenvalues
leg.mp: theoretical curve
leg.edge: right edge of the band
leg.top: largest eigenvalue
read.top: largest eigenvalue (simulated)
read.pred: theoretical position
read.edge: right edge of the band
read.ov: how well the eigenvector aligns with the true direction
say.seen: θ = {t} is above the threshold √γ = {g}: the largest eigenvalue {l} has jumped out of the band (edge {e}), and the squared cosine between its eigenvector and the true direction is {o} (theory {op}).
say.hidden: θ = {t} is below the threshold √γ = {g}: the largest eigenvalue {l} still sticks to the edge of the band (edge {e}), and the squared cosine with the true direction is only {o}, which means nothing has been found.
:::

By default θ = 1.5 and n = 320: the simulated largest eigenvalue is {=ch6.top}, the theoretical value {=ch6.pred}, and the squared cosine between its eigenvector and the true direction is {=ch6.ov} (theory {=ch6.opred}). Lower θ to 0.3, below the threshold √γ = 0.5, and the largest eigenvalue {=ch6.tlow} sticks near the band edge {=ch6.hi1}, with a squared cosine of only {=ch6.olow}. In a finite table, the largest eigenvalue wanders above and below the theoretical edge (this draw happens to land a little above it; "Draw again" shows that it often falls inside), and the transition is smeared into a gradual one at finite n. {#p5}

This has direct consequences in finance. To estimate the covariance matrix of N stocks from T days of data, γ = N/T. For five hundred stocks with about four years of daily data (around a thousand days), γ = {=ch6.gS}, and the eigenvalues of pure noise spread from {=ch6.loS} to {=ch6.hiS}: for the smallest directions, the estimated risk is more than ten times smaller than the true risk. Mean–variance optimisation ([[how-much-risk-is-worth-taking#ch2|Chapter 2 of How Much Risk Is Worth Taking]]) loves exactly the directions that look least risky, so it piles money onto noise. That is one source of the instability of optimal portfolios discussed in [[how-much-risk-is-worth-taking#ch6|Chapter 6 of the same essay]]. In 1999 Laloux, Cizeau, Bouchaud and Potters compared the eigenvalue distribution of the sample correlation matrix of S&P 500 stocks with the Marchenko–Pastur curve and found a very good match, with only a few large eigenvalues (the first roughly "the whole market") outside the band. A common remedy is to flatten the eigenvalues inside the band, or shrink them toward their mean, and trust only the ones that stick out. **This section describes only the mechanism of estimation error and is not investment advice.** Why diversification is useful in itself is covered in [[diversification#step1|Diversification]]. {#p6}

The arithmetic: γ = 500 / 1,000 = 0.5, √γ = 0.7071, (1 − 0.7071)² = 0.0858, (1 + 0.7071)² = 2.91. The true variance is 1; an estimate of 0.0858 is too small by a factor of 1 / 0.0858 ≈ 11.7. {#fin}

The same threshold answers the question left open in Chapters 2 and 3: how many singular values or principal components to keep? One principle is to keep only those that rise above the noise band. For an m × n pure-noise table with noise standard deviation σ in each cell, the largest singular value is about σ(√m + √n). Gavish and Donoho (2014) showed that, under a common error criterion, the optimal hard threshold for a square matrix is (4/√3)·√n·σ ≈ 2.309·√n·σ, and when the noise level is unknown, 2.858 times the median singular value. {#p7}

Note that in this paragraph the σ without an index is the standard deviation of the noise in each cell, not a singular value. A hard threshold is a clean cut: every layer whose singular value is above it stays whole, every layer below it goes. For a 100 × 100 table with σ = 1, the largest singular value of the noise is about √100 + √100 = 20, and the threshold is 2.309 × 10 ≈ 23.1. It lies a little above 20 because the direction of a layer that has only just emerged is estimated so badly that keeping it adds more error than dropping it. {#thr}

Limits of the model: the noise is independent and identically distributed normal, whereas real data have heavy tails and autocorrelation, which change the shape of the band. The table has only 80 columns; the theory is the limit as both n and p go to infinity, so the simulated and theoretical values differ slightly. "Draw again" lets you see how large that difference is. Only one signal direction is buried. {.take}

## Where the Frontier Is: December 2026 {#ch7}

::: strings
toc: Where the frontier is
:::

The mathematics of the first six chapters is settled. What is changing is scale and use: tables are now too large to compute a full SVD, so random projections are used to approximate it; the weights of large models are huge matrices, and people argue about how large the rank of a fine-tuning "change" needs to be; and text and image embeddings have thousands of dimensions, of which only some are really used. {.law}

Each claim below is sourced (checked on 2 December 2026) and falls into one of three categories: <span class="tag h">Established</span> a mathematical result, or data you can check directly; <span class="tag m">Demonstrated</span> results from public experiments, which may change with other settings; <span class="tag l">Claimed by a party</span> a claim by one party, with the party named.

### Too Big for a Full SVD: Randomisation {#h.rand .sub3}

A full SVD costs roughly m·n·min(m, n) operations; for a table with a million rows and ten thousand columns that is about 10¹⁴ multiplications. Yet we often need only the first k. The idea of randomised SVD is simple: multiply A by k + p random vectors; the k + p resulting vectors almost certainly span the space where A's "main part" lives; then do an exact SVD in that small space. If the result is not accurate enough, first multiply by AAᵀ a few times ("power iterations"), which pushes the large singular values further apart from the small ones. This is the same idea as "multiply a hundred times and the principal direction emerges" in [[eigenvectors#step3|step 3 of Eigenvalues and Eigenvectors]], and it is also the method [[pagerank#step2|PageRank]] uses to find the largest eigenvector.

::: diagram dg-rsvd keys=dg.rsvd
cap: Fig. 8. The four steps of randomised SVD: probe A with a random matrix Ω, orthonormalise the k + p probed directions into Q, compress A into a small table with only k + p rows, B = QᵀA, and then run an exact SVD on the small table (schematic).
aria: Diagram: a large rectangle A multiplied by a narrow rectangle Ω gives a narrow rectangle Y, orthonormalised into Q; Qᵀ multiplied by A gives a flat small rectangle B; the last step is labelled as the SVD of the small table
a: A (big table)
om: Ω (random)
q: Q = orthonormalise(AΩ)
b: B = QᵀA (small)
s: SVD of B
:::

::: lab ch7-model
model.title: How accurate randomised SVD can be
model.how: Still the 96 × 64 picture from Chapter 2. Set the number of singular values k you want, the number of extra probe directions p, and the number of power iterations q. The gold dots are the exact singular values, and the cyan circles are the values estimated by the randomised algorithm. The readout is the ratio of the errors of the two rank-k approximations; 1× means it is as good as the exact one.
ctl.k: number wanted k
ctl.p: extra probe directions p
q.label: power iterations q
cv.aria: Scatter plot: the first k singular values, exact and randomised estimates compared, log vertical axis
cv.x: index i →
cv.y: ↑ σᵢ (log)
leg.ex: exact
leg.rs: randomised
read.err: error of randomised
read.opt: error of exact truncation
read.ratio: ratio of the two
read.pass: passes over the whole table
say.ok: Reading the whole table only {n} times, the error of the rank-{k} approximation is {e}, {r} the optimum.
say.rough: The error of the rank-{k} approximation is {e}, {r} the optimum: without power iterations, the "noise" from the small singular values leaks into the probed directions. Try adding one power iteration or probing a few more directions.
:::

By default k = 10, p = 5 and q = 1: the error is {=ch7.r1} times that of the optimal truncation, practically indistinguishable. Without power iterations (q = 0) it is {=ch7.r0} times. This picture has only 64 columns, so it shows no real time saving; on a table with a million rows, the randomised algorithm needs to read the whole table only 2q + 2 times, and each pass multiplies by just k + p vectors.

How to count 2q + 2: multiplying A by the random vectors reads the table once; each power iteration multiplies by Aᵀ and then by A, two passes, so q iterations make 2q; computing the small table B = QᵀA at the end is one more. With q = 1 that is 4 passes. {#passes}

- <span class="tag h">Established</span> Halko, Martinsson and Tropp (*SIAM Review*, vol. 53, no. 2, 2011) systematically presented this family of algorithms and their expected error bounds: probing a few extra directions (p between 5 and 10) makes the probed space, with high probability, almost as good as the optimal one; when singular values fall slowly, add one or two power iterations. The PCA documentation of scikit-learn, a widely used Python library for machine learning, states that when the data are larger than 500 × 500 and the number of components requested is below 80% of the smaller dimension, the randomised solver is used by default (unless there are fewer than 1,000 features and more than 10 times as many samples, in which case it first switches to an eigendecomposition of the covariance matrix) (checked 2 December 2026). {#e1}
- <span class="tag h">Established</span> Gavish and Donoho (arXiv:1305.5870, first posted May 2013, last revised June 2014): when the noise level σ is known, the optimal singular-value hard threshold for an n × n table is (4/√3)√n·σ ≈ 2.309√n·σ; when unknown, it is 2.858 times the median singular value. The "keep only what rises above the noise band" of Chapter 6 gets a concrete number. {#e2}

### Fine-Tuning Large Models: How Large the Rank of a Change Must Be {#h.lora .sub3}

A layer of a large model contains several weight matrices of several thousand by several thousand. Fine-tuning changes them, and changing them all would require storing a new matrix of the same size. The approach of LoRA (low-rank adaptation) is to freeze the original matrix W and learn only a low-rank change ΔW = BA, where B is d × r and A is r × d, with r typically between 1 and a few dozen. With d = 4,096 and r = 8, for example, the original matrix has 4,096 × 4,096 = 16,777,216 numbers, while B and A together have 2 × 4,096 × 8 = 65,536, 1/256 of that. Why this works and how it is used in training is covered in [[what-a-frontier-model-takes#ch7|Chapter 7 of What It Takes to Build and Run a Frontier Large Language Model]]; quantisation is another way to make weights smaller, covered in [[what-a-frontier-model-takes#ch9|Chapter 9 of the same essay]]. {#p4}

- <span class="tag m">Demonstrated</span> The LoRA paper by Edward Hu and colleagues (arXiv:2106.09685, first posted 17 June 2021): on GPT-3 175B (a language model with 175 billion parameters), compared with full fine-tuning with Adam (a widely used training algorithm), the number of trainable parameters falls to about one ten-thousandth and the memory requirement to about one third. Section 7.2 of the paper reports that when adapting both W_q and W_v of attention (the query and value weight matrices) on WikiSQL (turning questions into database queries) and MultiNLI (judging whether one sentence follows from another), rank r = 1 was already enough, and cautions that this may not hold for every task (for example, tasks that differ from the pretraining language). {#e3}
- <span class="tag m">Demonstrated</span> Aghajanyan, Zettlemoyer and Gupta (arXiv:2012.13255, 22 December 2020): restricting the fine-tuning of RoBERTa (a language model that reads text but does not write it) to a random 200-dimensional projected subspace still reached about 90% of full fine-tuning performance on the MRPC task (Microsoft Research Paraphrase Corpus: do two sentences mean the same?). They called this the "intrinsic dimension": only a few directions really need to move during fine-tuning. {#e4}
- <span class="tag l">Claimed by a party</span> Biderman et al., "LoRA Learns Less and Forgets Less" (*Transactions on Machine Learning Research*, August 2024), compared continued training in two domains, code and mathematics, and reported that full fine-tuning learned weight changes with a rank 10 to 100 times higher than typical LoRA configurations, which they offered as an explanation for the gap between the two on those tasks. How large the rank should be depends on how far what you want to learn is from the pretraining; this is still being argued over. {#e5}

"Fast weights" and linear attention in models also store things using low-rank matrices: a d × d state matrix is a sum of many rank-1 outer products, and when too many are stored they interfere with one another; see [[how-hybrid-attention-remembers#ch2|Chapter 2]] and [[how-hybrid-attention-remembers#ch3|Chapter 3]] of How Hybrid Attention Models Remember. {#p5}

### How Many Dimensions Do Embeddings Really Use {#h.emb .sub3}

A [[how-a-chatbot-writes#ch4|word vector]] or text embedding often has between one thousand and three thousand dimensions. The effective rank of Chapter 2 and the principal components of Chapter 3 ask the same question here: are all these dimensions being used? {#p6}

- <span class="tag m">Demonstrated</span> "Matryoshka Representation Learning" by Kusupati et al. (arXiv:2205.13147, first posted May 2022, presented at the machine learning conference NeurIPS 2022): training requires that the first 8, 16, 32, … dimensions of a vector each be usable on their own. On ImageNet-1K classification (sorting photos into a thousand classes), at the same accuracy the embedding could be made about one-fourteenth of its original size. {#e6}
- <span class="tag l">Claimed by a party</span> When OpenAI launched the text-embedding-3 series on 25 January 2024, it stated that text-embedding-3-large (up to 3,072 dimensions), truncated to 256 dimensions, still outperformed its previous-generation text-embedding-ada-002 (1,536 dimensions) on MTEB, the Massive Text Embedding Benchmark. This is the vendor's own claim, on a benchmark it chose. {#e7}

### Open Questions {#h.open .sub3}

- Could the rank needed for fine-tuning be estimated from the task itself before training, rather than found by trial and error? {#o1}
- The band of Chapter 6 assumes independent, identically distributed noise. When noise has structure (in stock returns, gene expression or neural network activations), how the threshold for "rising out of the band" should change is what random matrix theory is currently working on. {#o2}
- Is the low effective dimension of embeddings a sign that high dimensions are wasted, or do the small directions hold details that a few tasks need? How far one can truncate without harming specific uses can currently only be tested case by case. {#o3}

The facts in this chapter are all sourced and will go out of date; for papers the authors' own text is authoritative, and for vendor claims the vendor's own text. {.take}

::: footer
**Models and sources.** Singular value decomposition: Beltrami 1873, Jordan 1874; stable algorithm: Golub & Kahan, *SIAM J. Numer. Anal.* 1965; this page computes it with one-sided Jacobi rotations (Hestenes 1958; Demmel & Veselić 1992). Best low-rank approximation: Eckart & Young, "The approximation of one matrix by another of lower rank", *Psychometrika* 1936. Principal components: Pearson 1901, Hotelling 1933. Least squares: Legendre 1805, Gauss 1809; pseudoinverse: Moore 1920, Penrose 1955. Matrix factorisation for recommendation: Koren, Bell & Volinsky, "Matrix factorization techniques for recommender systems", *IEEE Computer* 2009; exact completion: Candès & Recht, *Foundations of Computational Mathematics* 2009. Random matrices: Marchenko & Pastur 1967; Baik, Ben Arous & Péché, *Annals of Probability* 2005; Paul, *Statistica Sinica* 2007; Laloux, Cizeau, Bouchaud & Potters, *Physical Review Letters* 83, 1467 (1999). Randomised SVD: Halko, Martinsson & Tropp, "Finding structure with randomness", *SIAM Review* 2011. Effective rank: Roy & Vetterli 2007. The Netflix Prize figures are taken from the Wikipedia entry "Netflix Prize" (checked 2 December 2026). {#sources}

**Pictures.** The pictures in Chapters 2 and 7 are Leonardo da Vinci's *Mona Lisa*, public domain, Wikimedia Commons file "Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg", reduced to a 96 × 64 grey table. {#img}

**About this page.** This essay was written with AI. All models are computed live in the browser, the numbers are produced by the model code on the page and checked by tests. Chapter 6 describes only the mechanism of estimation error and is not investment advice. {#ai}
:::
