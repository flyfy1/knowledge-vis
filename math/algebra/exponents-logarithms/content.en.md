---
lang: en
---

::: strings
pageTitle: Exponentials & Logarithms · Doubling and the Reverse Question
back: ← Knowledge Index
navLabel: Exponentials and logarithms steps
tagline: Two dishes of cells: one gains 3 cells an hour, the other doubles every hour. How far apart are they after a day? And backwards: if a colony has grown sixfold, how long did that take? The first answer is an exponential, the second a logarithm. Over six steps you will see that a logarithm simply counts how many times you multiplied — which is why it turns multiplication into addition.
nav0: 0 Add or multiply
nav1: 1 Exponential function
nav2: 2 The reverse question
nav3: 3 The log ruler
nav4: 4 Log scale
nav5: 5 Check · Wrap-up
:::

## Adding 3 an hour vs. doubling every hour: who wins, and by how much? {#step0 h2=s0t}

Step 0 · Two kinds of growth {#s0k .step-kicker i18n=text}

This step asks: both dishes start with a single cell. Dish A **gains 3 cells** every hour; in dish B every cell splits in two each hour, so the count is **multiplied by 2**. After t hours A holds 1 + 3t cells and B holds 2<sup>t</sup> (2 multiplied by itself t times). Which dish has more, and by how much? In the bar chart the horizontal axis is the hour t and the vertical axis is the number of cells; the vertical scale stretches with your t so the tallest bar always fits. Growth like B’s — **the same factor** applied over each equal stretch of time — is called **exponential growth**; growth like A’s, adding the same amount each time, is linear. A sheet folded 42 times would be thicker than the distance to the Moon, yet a real sheet stops after a few folds; see <a class="xlink" href="../../../arts/visual/how-paper-folds/#ch3">How Many Times Can You Fold a Piece of Paper?, chapter 3</a>. {#s0e .explain}

::: html step0-1
s0lgA: Dish A: +3 per hour
s0lgB: Dish B: ×2 per hour
hourSlider: Look at hour t
play0: Play from 0 to 24 hours
:::

What to watch: drag t to 3 and then 4 and find the hour in the table where B overtakes A; then drag to 24. A’s bars flatten into a line along the floor — A did not shrink, the vertical axis was stretched to fit B. Every row of the table adds 3 for A and multiplies by 2 for B: that is the whole difference. {#s0hint .hint i18n=text}

::: strings
c0title: Number of cells (vertical scale stretches with t)
c0A: A: +3
c0B: B: ×2
c0over: B pulls ahead
thHour: Hour t
thA: Dish A
thdA: A vs. last hour
thB: Dish B
thrB: B vs. last hour
s0readout: Hour {t}: A = 1 + 3×{t} = {A}, B = {Bx} = {B}. {lead}
leadA: A is still ahead, by {d} cells.
leadTie: The dishes are level.
leadB: B leads, with {ratio} times as many cells as A. B has been ahead ever since hour {over}.
playing: (playing {t}/24)
:::

## What does the curve look like when the factor isn’t 2 and time isn’t a whole number? {#step1 h2=s1t}

Step 1 · The exponential function {#s1k .step-kicker i18n=text}

This step asks: draw “multiply by a for every unit of x” as a continuous curve, <strong>y = a<sup>x</sup></strong>. That is the **exponential function**; a is the **base** (the factor applied per unit) and x the **exponent** (how many units have passed). Fractional x still makes sense: the factor for half a unit, applied twice, has to give a, so a<sup>0.5</sup> = √a. Negative x means going backwards: each unit back divides by a, so a<sup>−1</sup> = 1/a. And x = 0 means “no multiplications yet”, so a<sup>0</sup> = 1 for every base. We keep a > 0: with a negative base, values like a<sup>0.5</sup> do not exist among the real numbers. The horizontal axis is x and the vertical axis is y = a<sup>x</sup>; the orange step goes from x to x + 1 and shows the height being multiplied by a. {#s1e .explain}

::: html step1-1
s1lgCurve: Current curve y = aˣ
s1lgGhost: Bases you tried earlier
s1lgStep: From x to x + 1: multiplied by a
baseSlider: Base a
xSlider: Exponent x (probe)
clearGhosts: Clear earlier curves
:::

What to watch: set x to 0.5 and press a = 2 to read 2^0.5 ≈ 1.414 and what one more factor of 2 gives. Then drag only the base a: every curve, including the grey earlier ones, passes through the same point (0, 1) and stays above the horizontal axis. As a crosses 1, rising turns into falling. {#s1hint .hint i18n=text}

::: strings
c1title: y = aˣ (x across, y up)
s1readout: a = {a}, x = {x}: {p0} ≈ {y}; one more unit to the right, {p1} ≈ {y1}, exactly {ratio} times as much. {trend}
trendUp: a > 1: each unit of x multiplies y by more than 1, so the curve keeps rising, faster and faster.
trendDown: 0 < a < 1: each unit of x multiplies y by less than 1, so the curve falls towards 0 without ever reaching it. That is decay — a drug cleared from the body at a fixed percentage per hour, for instance.
trendFlat: a = 1: multiplying by 1 changes nothing, so y stays at 1 — a flat line. That is why an exponential function needs a ≠ 1.
:::

## 2 to what power makes 6 — and how do you find that power? {#step2 h2=s2t}

Step 2 · The reverse question {#s2k .step-kicker i18n=text}

This step asks: so far we chose the exponent and got a result. Now turn it round: given the result, find the exponent. 2 to what power is 8? Three, because 2 × 2 × 2 = 8. That “what power” has a name, the **logarithm**: <strong>log<sub>2</sub> 8 = 3</strong>, read “log base 2 of 8”. In general the x with a<sup>x</sup> = y is written <strong>log<sub>a</sub> y</strong>: a is still the base (the factor you keep multiplying by) and y is the **argument** (the value you want to reach), so the logarithm counts how many factors of a it takes to get to y. It needs a > 0, a ≠ 1 and y > 0: multiplying positive numbers never gives zero or a negative, so log<sub>2</sub>(−4) has no real answer. The horizontal axis is x and the vertical axis y; the orange line is the target y, and where it meets the curve, dropping straight down to the axis gives the logarithm. {#s2e .explain}

::: html step2-1
s2lgCurve: Curve y = aˣ
s2lgTarget: Target height y and its x
s2lgBand: Interval the answer is trapped in so far; short ticks on the axis are the x values tried (green = too small, red = too big)
baseGroup: Choose the base
baseLabel: Base a:
targetSlider: Target y (the argument)
presetLabel: Handy targets:
bisect: Close in on the exponent
:::

What to watch: press the presets 8 and 32 and read two whole-number answers; switch to base 3 and drag the target near 81 (or check log₃81 = 4 in the readout). Then press preset 6 and “Close in on the exponent”: the orange interval halves each time, every x tried leaves a tick on the axis, and the ticks home in on 2.585. Finally press 1/8 and watch the logarithm turn negative. {#s2hint .hint i18n=text}

::: strings
c2title: From a target height y back to the exponent x
s2readoutExact: {L} {y} = {x}: {a} multiplied by itself {x} times is exactly {y} — an exact whole-number answer.
s2readoutExactNeg: {L} {y} = {x}: a negative exponent means dividing back, {y} = 1 ÷ {pabs}, exactly.
s2readout: {L} {y} ≈ {x} (to 3 decimals). It is not a whole number: {Plo} = {plo} < {y} < {phi} = {Phi}, so the answer lies between {lo} and {hi}. Its exact name is simply {L} {y}.
guess0: Whole-number bracket: {Plo} = {plo} < {y} < {phi} = {Phi}, so the answer is in [{lo}, {hi}].
guessBig: Try {mid}: {Pmid} ≈ {p}, more than {y}, so the answer is in [{lo}, {mid}].
guessSmall: Try {mid}: {Pmid} ≈ {p}, less than {y}, so the answer is in [{mid}, {hi}].
guessEnd: After {k} halvings the interval is {w} wide, centred on {mid}; the true value {L} {y} ≈ {x}.
guessExact: {y} is a whole-number power of {a}; there is nothing to close in on.
bisectProgress: Halved {k}/{N} times.
:::

## Why does a logarithm turn multiplication into addition? {#step3 h2=s3t}

Step 3 · The log ruler {#s3k .step-kicker i18n=text}

This step asks: log<sub>2</sub> m counts how many factors of 2 take you from 1 to m (that count is the logarithm). Multiply up to m, then keep going up to m × n, and the total count is the two counts added: <strong>log<sub>2</sub>(m × n) = log<sub>2</sub> m + log<sub>2</sub> n</strong>. Place every number v at a distance log<sub>2</sub> v from the start and you get a **log ruler**: 1, 2, 4, 8, … sit evenly spaced, each gap meaning “one more factor of 2”. On this ruler, multiplying two numbers means laying their two lengths end to end. Likewise, multiplying m by itself k times lays the same length down k times: <strong>log<sub>2</sub>(m<sup>k</sup>) = k × log<sub>2</sub> m</strong>. Before calculators, people multiplied by sliding two such rulers against each other — the slide rule. {#s3e .explain}

::: html step3-1
s3lgM: A length log₂ m
s3lgN: Followed by a length log₂ n
s3lgK: The length log₂ m laid down k times
kSlider: Lower ruler: m multiplied k times
:::

What to watch: first set n = 1 — the cyan length shrinks to nothing (multiplying by 1 does nothing, log₂1 = 0). Set n = 2 and the cyan length is exactly one gap. Pick powers of 2 for both m and n (say 8 and 4) and both lengths are whole gaps. Finally drag k and watch the green chain grow one copy at a time. {#s3hint .hint i18n=text}

::: strings
c3top: Top: m × n is two lengths added on the log ruler
c3bot: Bottom: mᵏ is one length laid down k times
s3readout: log₂ {m} + log₂ {n} ≈ {lm} + {ln} = {sum}, landing on {psum} = {mn}, which is {m} × {n}. Below: {k} × log₂ {m} ≈ {kl}, landing on {pk} = {mk}{off}.
offRuler: " (past the ruler’s end at 1024, so the arrow is cut off)"
:::

## How can one chart show both 2 and 16 million clearly? {#step4 h2=s4t}

Step 4 · Log scale {#s4k .step-kicker i18n=text}

This step asks: back in step 0, once dish B got large, dish A was flattened into a line. The fix is a **log scale**: equal distances on the vertical axis stand for equal **factors** rather than equal differences — it is the log ruler of the last step, stood on its end. On a log scale, exponential growth y = r<sup>t</sup> becomes a straight line, because every hour multiplies by r and so climbs the same log r. The slider sets the hourly growth factor r; the chart marks each moment the count doubles, and the time between doublings is the **doubling time** T, with r<sup>T</sup> = 2, i.e. T = log<sub>r</sub> 2. The axis can be labelled in powers of 2 or powers of 10: the line itself does not move, only the ruler you read it with changes (**change of base**). For why the logarithm to base e is called “natural”, see <a class="xlink" href="../../../math/calculus/what-is-eulers-number/#ch4">What Is Euler’s Number (e)?, chapter 4</a>. {#s4e .explain}

::: html step4-1
s4lgExp: Exponential growth y = rᵗ
s4lgLin: Dish A from step 0, 1 + 3t
s4lgDbl: Each doubling
rSlider: Hourly growth factor r
axisGroup: Vertical scale
axisLabel: Vertical axis:
axLin: Ordinary scale
axLog: Log scale
tickGroup: Which base labels the ticks
tickLabel: Label ticks in:
tk2: powers of 2
tk10: powers of 10
:::

What to watch: on the ordinary scale, drag r down from 2 and dish A’s orange line rises off the floor. Switch to the log scale: the cyan curve becomes a straight line and the white dots sit evenly spaced, one doubling every T hours. Toggle between powers of 2 and powers of 10 — the line stays put, only the tick numbers change. Finally set r near 1.07 and compare T with the rule of 72. {#s4hint .hint i18n=text}

::: strings
c4titleLin: Ordinary scale: equal distance = equal difference
c4titleLog: Log scale: equal distance = equal factor
c4x: hour t
s4readout: r = {r}: doubling time T (where {r}ᵀ = 2) ≈ {T} hours (the rule of 72 estimates {r72} hours{note}). After 24 hours y = {r}²⁴ ≈ {y24}; log₂ y ≈ {l2}, log₁₀ y ≈ {l10}, and their ratio {ratio} = log₂ 10 does not depend on r.
r72good: , very close while r is near 1
r72bad: , and it drifts further off the further r is from 1 — it is only meant for small growth rates
:::

## Three questions, answered by counting multiplications {#step5 h2=s5t}

Step 5 · Check and wrap-up {#s5k .step-kicker i18n=text}

This step asks: can you use what you found? Each question can be checked on one of the earlier charts; press “Check answers” and each answer comes back with the reason it is right or wrong. {#s5e .explain}

::: html step5-1
q1: ① What is log₂(1/8)? (Hint: how many times do you divide 1 by 2 to reach 1/8?)
q1a: 3
q1b: −3
q1c: 1/3
q2: ② A culture multiplies by 3 every hour. How many hours until it is 81 times its starting size?
q2a: 27 hours
q2b: 4 hours
q2c: 78 hours
q3: ③ 2¹⁰ = 1024 ≈ 1000. Roughly how big is 2²⁰?
q3a: about 2,000
q3b: about 20,000
q3c: about a million
check: Check answers
s5fin: The thread, step by step. **Step 0**: adding the same amount is linear growth, multiplying by the same factor is exponential growth, and the second always leaves the first far behind in the end. **Step 1**: every y = a<sup>x</sup> passes through (0, 1), rising when a > 1 and falling when 0 < a < 1. **Step 2**: asking “how many factors of a reach y?” gives log<sub>a</sub> y — a definite number even when it is not whole. **Step 3**: a logarithm counts multiplications, so products become sums and powers become products. **Step 4**: a log scale straightens exponential growth, and logarithms in different bases differ only by a fixed factor. A logarithm also decides how much fuel a rocket needs; see <a class="xlink" href="../../../engineering/flight/how-rockets-reach-orbit/#ch2">How Do Rockets Work in Space?, chapter 2</a>.
formula: "aˣ = y  ⟺  x = logₐ y\nlogₐ(m·n) = logₐ m + logₐ n\nlogₐ(mᵏ) = k · logₐ m"
boundary: Scope: base a > 0 with a ≠ 1, argument y > 0. The cells on this page are an idealised model: a real dish runs short of space and food, and growth stops being a fixed factor per hour. The rule of 72 is only an approximation for r near 1; the readouts show the exact value alongside it.
linksTitle: Where to go next
lk1: → Linear functions, step 0: adding the same height for every step is dish A’s straight line
lk2: → Sequences & series, step 2: geometric sequences are dish B’s hourly counts
lk3: → Compound interest, step 2: the rule of 72, a quick estimate of doubling time
lk4: → Entropy, step 1: pricing surprise with a logarithm, −log₂ p
:::

::: strings
q1ok: Right: 1 ÷ 2 ÷ 2 ÷ 2 = 1/8 — three divisions back, so log₂(1/8) = {v}. A negative logarithm means the argument lies between 0 and 1.
q1no: Not quite: {pick} is wrong. 3 is log₂8; reaching 1/8 takes three divisions by 2 back from 1, and going backwards counts as negative, so the answer is {v}.
q2ok: Right: 3 × 3 × 3 × 3 = 81, so log₃81 = {v} and it takes {v} hours.
q2no: Not quite: {pick} treats the growth as adding or dividing. 81 = 3⁴ — four factors of 3 — so log₃81 = {v}.
q3ok: Right: 2²⁰ = 2¹⁰ × 2¹⁰ ≈ 1000 × 1000 = a million (exactly {v}). Adding exponents means multiplying the numbers — the log ruler of step 3.
q3no: Not quite: {pick} doubles the result instead of doubling the exponent. 2²⁰ = 2¹⁰ × 2¹⁰ ≈ 1000 × 1000, about a million (exactly {v}).
q0: No answer picked yet.
:::
