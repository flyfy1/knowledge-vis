---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Taylor series steps"
pageTitle: "Taylor Series"
tagline: "How can sin 2 and e^0.3 be found with only adding and multiplying? One way: at one point, make a polynomial agree with the function in value, slope and bend. Here is where the coefficients come from, how accurate a given number of terms is, and how far from the point it can work."
foot: "Taylor Series · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Taylor Series Formula: Examples, Common Series and Error"
category: "Mathematical Foundations"
stage: "University"
langLabel: "Language"
fn_exp: "eˣ"
fn_sin: "sin x"
fn_cos: "cos x"
fn_ln1p: "ln(1+x)"
fn_geo: "1/(1−x)"
stripHit: "term {j}: {j}!·c{jb}"
stripZero: "term {j}: 0"
c5b: "terms needed N (relative error ≤ 10⁻⁶)"
:::

## What is a Taylor series, and how do you use the formula? {#step0 h2=h0t pre=1}

::: strings
nav0: "Formula"
:::

::: html step0-1
k0: "Formula"
:::

A **Taylor series** writes a function as a polynomial. Near a point a, f(x) = f(a) + f′(a)(x − a) + f″(a)/2!·(x − a)² + …, and the k-th coefficient is **f⁽ᵏ⁾(a)/k!** (k! is k factorial, 1·2·…·k, and f⁽ᵏ⁾ is the k-th derivative). With a = 0 it is also called a **Maclaurin series** (<a class="xlink" href="https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series" rel="noopener">OpenStax</a>). Keep only the first few terms and you have an approximation. {#x0p1 .explain}

**Worked example: sin 0.5.** The series of sin x is x − x³/3! + x⁵/5! − …, which gives 0.5 − 0.020833 + 0.000260 = **0.479427**. The true value is 0.479426, so three terms are right to five decimal places. {#x0p2 .explain}

Add terms to sin x one by one {#x0h3 .sub tag=h3 i18n=text}

Pₙ is the polynomial that matches sin x at 0 up to the n-th derivative; for its coefficients see <a href="#step3">the coefficient rule</a>. To say how far from 0 it can be used, take one concrete yardstick: the **usable range** is the largest r such that the error |sin x − Pₙ(x)| stays below 0.01 for every |x| ≤ r (error: the gap between true and approximate value at the same x). The pale green band is that range; every degree you try leaves a grey trace for comparison. For using the same idea to work out many digits of e, see [[what-is-eulers-number#ch5|What Is Euler's Number (e)?, chapter 5]]. {#s2e .explain}

::: html step0-2
c2a: "sin x and the Taylor polynomial Pₙ(x)"
lgSin: "sin x"
lgPn: "current Pₙ(x)"
lgOld: "lower degrees tried"
lgWin: "range where error < 0.01"
nSlider: "degree n"
play2: "Add terms from n = 0 to 15"
clear2: "Clear grey traces"
:::

What to try: press “Add terms from n = 0 to 15”, or drag n up from 1. Each new odd degree pushes the band out by roughly 0.65–0.75 on each side (±0.39 at n = 1, ±5.50 at n = 15); even degrees change nothing. Outside the band Pₙ shoots off the plot: the top power always overwhelms the bounded sin x eventually. So any fixed n is good only on a finite stretch, but the stretch grows with n, and for sin x it has no upper limit. {#s2hint .hint i18n=text}

::: strings
s2readout: "{prog}n = {n}: for |x| ≤ {r}, Pₙ stays within 0.01 of sin x everywhere. At x = 1.5: Pₙ = {v}, sin 1.5 = {sv}, error {e}. {same}"
s2progress: "degree {c}/{N} · "
s2same: "sin x has no even-degree terms, so P{nb} and P{mb} are the same polynomial."
:::

## Taylor series of common functions: a table {#step1 h2=h1t pre=1}

::: strings
nav1: "Common series"
:::

::: html step1-1
k1: "Common series"
:::

::: html step1-2
x1t1r0a: "Function"
x1t1r0b: "Series about 0"
x1t1r0c: "Where it converges"
x1t1r1c: "every x"
x1t1r2c: "every x"
x1t1r3c: "every x"
:::

“Converges” means that adding more terms brings the sum closer to the true value; see <a href="#step2">radius of convergence</a>. Series and intervals are from <a class="xlink" href="https://openstax.org/books/calculus-volume-2/pages/6-4-working-with-taylor-series" rel="noopener">OpenStax</a>. In the last row, if r is a whole number (0, 1, 2, …) the series is finite and holds for every x. For another centre, replace x by x − a and take the derivatives at a: about 1, for example, ln x = (x − 1) − (x − 1)²/2 + …. {#x1p2 .explain}

## How do you find the coefficients, and why divide by k!? {#step3 h2=h3t pre=1}

::: strings
nav3: "Coefficients"
:::

::: html step3-1
k3: "Coefficients"
:::

Differentiate k times, put in the centre, divide by k!. The k! is there because differentiating xᵏ k times produces a factor of k!, which has to be cancelled. {#x3p1 .explain}

Differentiate P(x) = c₀ + c₁x + … + c₈x⁸ k times and set x = 0. Terms of degree below k have already become 0; terms of degree above k still carry a factor of x, so they vanish at 0 too; only cₖxᵏ leaves a constant, **k!·cₖ** (with 0! = 1). For that to equal the function’s k-th derivative f⁽ᵏ⁾(0), the only choice is **cₖ = f⁽ᵏ⁾(0) / k!**. The polynomial built this way is the **degree-n Taylor polynomial** Pₙ of f at 0; keep adding terms forever and you get the **Taylor series**. The bars show c₀ to c₈; the row of tiles below lists what each term leaves at 0 after k derivatives. {#s1e .explain}

::: html step3-2
fnPick: "Choose a function"
c1a: "Taylor coefficients cₖ = f⁽ᵏ⁾(0)/k!"
lgC1: "coefficient cₖ"
lgK1: "selected k"
kSlider: "number of derivatives k"
:::

What to try: pick eˣ and drag k. Every derivative is 1, so the coefficients are 1/k! and the bars collapse fast. Switch to sin x: the derivatives cycle 0, 1, 0, −1, so every even bar is zero and the odd ones alternate in sign. ln(1+x) has coefficients ±1/k, shrinking far more slowly, and 1/(1−x) has every coefficient equal to 1, not shrinking at all. Coefficients that collapse like 1/k! give a series that works for every x; the last two shrink too slowly, and both series have <a href="#step2">radius of convergence</a> 1. {#s1hint .hint}

::: strings
s1readout: "{fn}: f⁽{ks}⁾(0) = {d} and {k}! = {kf}, so c{kb} = {d} ÷ {kf} {eq} {c}."
:::

## Why does matching one more derivative improve the fit? {#step7 h2=h7t pre=1}

::: strings
nav7: "Order of error"
:::

::: html step7-1
k7: "Order of error"
:::

Each extra derivative you match puts another factor of x into the error. Match n of them and the error is roughly proportional to xⁿ⁺¹, so halving x divides it by about 2ⁿ⁺¹. Try it by placing a parabola yourself. {#x7p1 .explain}

Approximate eˣ with a quadratic **P(x) = c₀ + c₁x + c₂x²**, and try to make the error shrink as fast as possible as x approaches 0. Here **error** means |eˣ − P(x)|, the gap between true and approximate value at the same x; smaller is better. At 0, eˣ has value 1, slope 1 (first derivative: how steep the curve is) and second derivative 1 (how fast the slope itself changes) ([[derivative#step2|Derivative: a slope at every point]]). P has value c₀, slope c₁ and second derivative 2c₂ there. One plot shows both curves. The error plot puts the distance h from 0 across and the error at h up the side, both on log scales (one step is ×10 across and ×100 up). On those axes an error of roughly C·hᵖ is a straight line of slope p, and **p is called the order of the error**: the larger p, the faster the error drops as h shrinks. {#s0e .explain}

::: html step7-2
c0a: "eˣ and your parabola P(x)"
c0b: "error |eʰ − P(h)| vs h (log scales)"
lgF0: "eˣ"
lgP0: "your P(x)"
lgRef0: "reference slopes 1, 2, 3"
c0s: "constant c₀ (P’s value at 0)"
c1s: "linear c₁ (P’s slope at 0)"
c2s: "quadratic c₂ (half of P″(0))"
match0: "Match derivatives: c₀ = 1, c₁ = 1, c₂ = 1/2"
:::

What to try: keep c₀ = 1 and drag c₁ from 0.5 to 1. The error line steepens from slope ≈ 1 to ≈ 2 and the ratio goes from about 2 to about 4. Then set c₂ to 0.5: slope ≈ 3, ratio ≈ 8. Conversely, if the value is off (c₀ ≠ 1) the error line goes flat: shrinking h no longer shrinks the error. Each extra derivative you match adds one to p. {#s0hint .hint i18n=text}

::: strings
s0readout: "Gaps at 0: value {d0}, slope {d1}, second derivative {d2}  |  error at h = 0.1: {e1}, at h = 0.2: {e2}, ratio {ratio}  |  slope of the error plot ≈ {slope}, order p = {order} (error roughly ∝ hᵖ)"
:::

## How do you bound the error? The Lagrange remainder {#step6 h2=h6t pre=1}

::: strings
nav6: "Error bound"
:::

::: html step6-1
k6: "Error bound"
:::

The error is at most **M·|x − a|ⁿ⁺¹/(n+1)!**, where M caps the size of the (n+1)-th derivative between a and x (<a class="xlink" href="https://openstax.org/books/calculus-volume-2/pages/6-3-taylor-and-maclaurin-series" rel="noopener">OpenStax</a>). **Example:** compute sin 0.5 as x − x³/6. That is also the degree-4 polynomial, so the error is at most 0.5⁵/5! ≈ 0.00026, and the actual error is about 0.00026 too. {#x6p1 .explain}

The error |sin x − Pₙ(x)| is the gap between the true value and the degree-n Taylor polynomial, and it can be capped using only x and n. Taylor’s theorem with the **Lagrange remainder** says the error equals f⁽ⁿ⁺¹⁾(ξ)·xⁿ⁺¹/(n+1)! for some ξ between 0 and x. Every derivative of sin lies between −1 and 1, so **error ≤ |x|ⁿ⁺¹ / (n+1)!**. That is an **error bound**: a guarantee the error is no larger, though the actual error can be far smaller. The plot puts the degree n across and the error up the side on a log scale (neighbouring grid lines are ×10⁵ apart). {#s3e .explain}

::: html step6-2
c3a: "sin x at a chosen x: actual error and bound (log scale)"
lgAct: "actual error"
lgBound: "bound |x|ⁿ⁺¹/(n+1)!"
lgTol: "target 10⁻⁶"
xSlider3: "evaluation point x"
:::

What to try: drag only x. For x < 2 the orange line falls from the start; at x = 2 the first step is flat; for x > 2 it first rises and then falls. Neighbouring points differ by the factor x/(n+2), so the bound keeps growing while n + 2 is below x, and only once n + 2 passes x does the factorial win. Until rounding error takes over, the white dots sit below the orange line. They drop only every other step because sin has no even-degree terms, so Pₙ and Pₙ₊₁ are sometimes the same polynomial. Unless x is large, the dots finally level off below 10⁻¹⁴: that is the computer’s rounding error, not the truncation error of leaving terms out, so the orange line keeps falling while the dots stop; errors that come out exactly 0 are drawn on the bottom edge. {#s3hint .hint i18n=text}

::: strings
s3readout: "x = {x}: the bound guarantees error < 10⁻⁶ once n ≥ {nb}; the actual error is already below 10⁻⁶ at n = {na}. Every white dot above 10⁻¹³ sits below the orange line (actual ≤ bound)."
:::

## Where does a Taylor series converge? The radius of convergence {#step2 h2=h2t pre=1}

::: strings
nav2: "Radius"
:::

::: html step2-1
k2: "Radius"
:::

It is the distance from the centre to the nearest bad point (singularity). For 1/(1−x) that is x = 1, so about 0 the radius is 1, and beyond it more terms make things worse. eˣ, sin x and cos x have no bad points and converge for every x. {#x2p1 .explain}

Start with four functions. The lower plot shows the error on a log scale (neighbouring lines are a factor 10⁴ apart); pink dashed lines mark the ends of the range where the series converges. {#x2p2 .explain}

::: html step2-3
c6a: "The function and its degree-n Taylor polynomial"
c6b: "Error |f(x) − Pₙ(x)| (log scale)"
lgF6: "function"
lgP6: "degree-n Taylor polynomial; below: its error"
lgR6: "ends of the range of convergence"
nSlider6: "Degree n"
aSlider6: "Centre a"
:::

What to try: choose 1/(1−x) and drag n from 4 to 20. Between the dashed lines the whole error curve sinks; outside them it rises. The dashed lines are where the direction flips. Switch to sin x: no dashed lines, and the error sinks everywhere. Back to 1/(1−x), move the centre a: the bad point x = 1 stays put, and the closer you are to it, the narrower the range. {#x2p3 .hint i18n=text}

::: strings
s6readout: "Centre a = {a}, radius of convergence {R}, range {lo} to {hi}. n = {n}: error {e1} at x = {x1} (inside), {e2} at x = {x2} (outside)."
s6readoutInf: "Centre a = {a}: converges for every x. n = {n}: error {e1} at x = {x1}, {e2} at x = {x2}."
:::

A function can have a radius of convergence without a bad point on the real line {#x2h4 .sub tag=h3 i18n=text}

The **radius of convergence** R says how far from the centre this works: the series converges where |x − a| < R and diverges (terms keep growing) where |x − a| > R. Here the centre a is adjustable too: the polynomial becomes Σ cₖ(x − a)ᵏ with cₖ = f⁽ᵏ⁾(a)/k!. On the real line 1/(1+x²) has no breaks at all, but let x be a **complex number** (a point in the plane: real part across, imaginary part up) and the denominator 1 + x² is zero at x = ±i ([[complex-numbers#step1|Complex numbers: numbers as points in the plane]]). A theorem of complex analysis says R is the distance from the centre to the nearest such **singularity** (a point where the function is undefined or blows up), so R = √(1 + a²). The second plot is the complex plane and the green disc is where the series converges; the stretch it cuts out of the real axis is exactly the green band in the first plot. {#s4e .explain}

::: html step2-2
c4a: "On the real line: 1/(1+x²) and its degree-n Taylor polynomial"
c4b: "Complex plane: centre a, singularities ±i, disc"
lgLor: "1/(1+x²)"
lgPn4: "degree-n Taylor polynomial about a"
lgDisk: "convergence region |x − a| < R"
lgPole: "singularities ±i"
lgSmp: "sample points inside and outside, used in the readout"
aSlider: "centre a"
nSlider4: "degree n"
:::

What to try: keep a = 0 and drag n from 0 to 40. Inside the band (−1 to 1) the cyan curve settles onto the white one; outside it whips up and down and drifts further away, and the readout shows the inside error falling while the outside error grows. Then drag a to 2: the disc grows (radius √5 ≈ 2.24) and the green band widens and shifts right. Nothing on the real line explains this; the reason lives in the complex plane. {#s4hint .hint i18n=text}

::: html step2-4
quizPrompt: "Quick check: expand 1/(1−x) about a = −1 instead. Where does the series converge?"
quizA: "−1 < x < 1"
quizB: "−3 < x < 1"
quizC: "every x"
check: "Check"
:::

::: strings
correct: "Right. The only singularity is x = 1, at distance 2 from the centre −1, so it converges for −3 < x < 1."
wrong: "Look again: find the bad point of 1/(1−x), then measure how far it is from the centre −1."
s4readout: "Centre a = {a}: the nearest singularities ±i are R = √(1+a²) = {R} away, so the interval of convergence is ({lo}, {hi}). At n = {n}: inside, at x = a + 0.8R = {xin}, the error is {ein}; outside, at x = a + 1.2R = {xout}, it is {eout}."
:::

## How many terms do you need to compute eˣ? {#step4 h2=h4t pre=1}

::: strings
nav4: "Computing eˣ"
:::

::: html step4-1
k4: "Computing eˣ"
:::

The larger x is, the more terms it takes. Negative x is harder still, because large positive and negative terms almost cancel. {#x4p1 .explain}

The Taylor series of eˣ is 1 + x + x²/2! + x³/3! + … (the k-th term is xᵏ/k!). Here it is added up directly until the **relative error** is ≤ 10⁻⁶. Relative error = |partial sum − eˣ| ÷ eˣ, the error as a fraction of the true value; smaller is better. A **partial sum** is what you get after adding only the first N terms. Each bar on top is one term xᵏ/k! (cyan positive, pink negative); the lower plot records the number of terms N needed for every x you try. {#s5e .explain}

::: html step4-2
c5a: "each term xᵏ/k! (k = 0…29)"
lgTerm: "positive term"
lgNeg: "negative term"
lgCut: "left of the orange dashes: enough terms"
lgN: "terms needed at each x tried"
xSlider5: "evaluation point x"
sweep5: "Sweep x from −5 to 5"
:::

::: html step4-3
:::

::: strings
s5readout: "{prog}x = {x}: terms added: {N}; the relative error is {rel} ≤ 10⁻⁶ (eˣ = {ex}, partial sum {S}). The largest term is {maxT}. {neg}"
s5progress: "tried {c}/{N} values of x · "
s5neg: "Positive and negative terms cancel here: the largest term is {ratio} times the answer, and rounding errors get magnified by that factor. A steadier method computes e^{ax} first ({Npos} terms) and takes the reciprocal."
s5hint: "What to try: press sweep, or drag x by hand. As |x| grows the bars first rise (xᵏ growing) and then fall (k! catching up), and more terms are needed; between x = ±5 the positive side needs at most {nPos5} terms and the negative side at most {nNeg5}. For x < 0 the bars alternate in sign and the big terms almost cancel, which is exactly why the negative side costs more terms."
:::

## Taylor series or Fourier series: what is the difference? {#step5 h2=h5t pre=1}

::: strings
nav5: "vs Fourier"
:::

::: html step5-1
k5: "vs Fourier"
:::

::: html step5-2
x5t1r0b: "Taylor series"
x5t1r0c: "Fourier series"
x5t1r1a: "Built from"
x5t1r1b: "powers 1, x, x², …"
x5t1r1c: "sines and cosines"
x5t1r2a: "Coefficients from"
x5t1r2b: "derivatives at one point"
x5t1r2c: "integrals over an interval"
x5t1r3a: "Accurate"
x5t1r3b: "near the centre, worse further away"
x5t1r3c: "on average over the whole interval"
x5t1r4a: "Needs"
x5t1r4b: "derivatives of every order at the centre"
x5t1r4c: "corners and jumps are allowed"
x5t1r5a: "Typical use"
x5t1r5b: "computing values, small-angle formulas, error analysis"
x5t1r5c: "sound, images, periodic signals"
:::

Take 1/(1+x²). Its degree-10 Taylor polynomial about 0 is off by only about 0.0002 at x = 0.5, yet at x = 2 it gives −819, where the true value is 0.2. Compare the two methods with the sliders below. {#x5p1 .explain}

::: html step5-3
c7a: "Two approximations of 1/(1+x²) from −π to π"
lgLor7: "1/(1+x²)"
lgT7: "Taylor polynomial"
lgF7: "Fourier partial sum"
ntSlider: "Degree of the Taylor polynomial"
nfSlider: "Number of cosine terms (Fourier)"
:::

First raise the Taylor degree: the middle gets better and better, while everything beyond |x| = 1 goes wild. Then add Fourier terms: the whole range improves together, though the middle never gets as exact as Taylor’s. {#x5p3 .hint i18n=text}

::: strings
s7readout: "At x = {x} (true value {tv}): error {te} for the degree-{n} Taylor polynomial, {fe} for the Fourier sum with cosine terms: {m}. Taylor’s error at x = 0.3 is {c}; Fourier’s largest error over the whole range is {w}."
:::

 For Fourier’s way, see [[fourier|the Fourier transform]]. {#x5p2 .explain}

## Common questions about Taylor series {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

What is the difference between a Taylor and a Maclaurin series? {#x8h1 .sub tag=h3 i18n=text}

A Maclaurin series is a Taylor series whose centre is 0. That is the only difference. {#x8p2 .explain}

What is the difference between a Taylor polynomial and a Taylor series? {#x8h3 .sub tag=h3 i18n=text}

A Taylor polynomial stops after finitely many terms and is an approximation; the Taylor series is the sum of infinitely many. {#x8p4 .explain}

Why does physics replace sin x by x? {#x8h5 .sub tag=h3 i18n=text}

It is the degree-1 Taylor polynomial, called the small-angle approximation, with the angle in radians. The relative error is about 0.17% at x = 0.1 (about 5.7°) and about 4% at x = 0.5 (about 29°). The usual formula for the period of a pendulum relies on it. {#x8p6 .explain}

Do calculators really use Taylor series for sin? {#x8h7 .sub tag=h3 i18n=text}

The idea is close, but they usually do not use it as it stands. A common way is to use the period to bring the angle into a small range and then apply a polynomial with specially tuned coefficients, which spreads the error evenly; another is CORDIC, which needs only additions and shifts. {#x8p8 .explain}

Does every smooth function equal its Taylor series? {#x8h9 .sub tag=h3 i18n=text}

No. For e^(−1/x²), set to 0 at 0, every derivative at 0 is 0, so its series is 0 everywhere and agrees with the function only at x = 0. {#x8p10 .explain}

## Summary and formulas {#step9 h2=h9t pre=1}

::: strings
nav9: "Summary"
:::

::: html step9-1
k9: "Summary"
:::

::: html step9-2
s6fin: "Recap: matching value, slope and bend raises the order of the error <a href=\"#step7\">one step at a time</a>; the only way to match the k-th derivative is <a href=\"#step3\">cₖ = f⁽ᵏ⁾(a)/k!</a>; for sin x a <a href=\"#step0\">higher degree widens the usable range</a>, and the <a href=\"#step6\">Lagrange remainder</a> tells you how many terms to add without knowing the answer; but how far the series reaches is set by <a href=\"#step2\">the nearest singularity in the complex plane</a>; and when you compute with it, watch for <a href=\"#step4\">cancellation between positive and negative terms</a>."
formula: "Pₙ(x) = Σₖ₌₀ⁿ f⁽ᵏ⁾(a)/k! · (x − a)ᵏ\n|f(x) − Pₙ(x)| ≤ max|f⁽ⁿ⁺¹⁾| · |x − a|ⁿ⁺¹ / (n+1)!\nradius R = distance from the centre to the nearest singularity"
boundary: "Where this holds: the coefficient rule needs f to have enough derivatives at a; the remainder estimate needs a cap on f⁽ⁿ⁺¹⁾. Converging is not the same as converging to f: e^(−1/x²) (set to 0 at x = 0) has every derivative equal to 0 at 0, so its series converges everywhere to 0, which is not the function. A Taylor approximation is local: it is accurate near one point. To approximate evenly across a whole interval, Fourier series or other methods are often the better tool."
linksTitle: "Where to go next"
lk1: "Derivative: a slope at every point (the f⁽ᵏ⁾ behind each cₖ) →"
lk2: "Newton’s method: root-finding with a tangent, the degree-1 Taylor polynomial →"
lk3: "Limits: the ε–N definition for sequences (what “converges” means precisely) →"
lk4: "Fourier transform: the spectrum view (global approximation, the counterpart to Taylor’s local one) →"
lk5: "Exponents and logarithms (where eˣ and ln x come from) →"
:::
