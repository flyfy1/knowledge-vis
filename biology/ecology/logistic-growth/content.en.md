---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Population growth lesson steps"
pageTitle: "Population Growth: S-Curve and J-Curve"
tagline: "A bacterium that divides every 20 minutes would, in under two days, leave descendants heavier than the Earth. That never happens. What puts the brakes on, and bends the J-curve into an S?"
foot: "Population Growth: S-Curve and J-Curve · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "S-Shaped Growth Curve: Logistic vs Exponential (J-Curve)"
category: "Biology"
stage: "Senior High"
langLabel: "Language"
c0lin: "Bacteria (linear axis) · across: generation"
c0log: "Bacteria (log axis: equal steps = equal factors) · across: generation"
c1title: "Population N · across: time (hours)"
c1btitle: "Per-capita growth rate (per hour) · across: N"
c2title: "Population N · across: time (hours)"
c2btitle: "Per-capita growth rate (per hour) · across: N"
c3title: "Population N · across: time (hours)"
c3btitle: "Newcomers per hour dN/dt · across: N"
c4title: "Population N · across: time (hours)"
c4btitle: "Direction: dN/dt · across: N"
c5title: "Yeast (relative units) · across: time (hours)"
c6title: "N / K · across: generation"
c6btitle: "Cobweb · across Nₜ/K, up Nₜ₊₁/K"
:::

## S-curve or J-curve: what is the difference? {#step8 h2=h8t pre=1}

::: strings
nav8: "S and J"
:::

::: html step8-1
k8: "S and J"
:::

A **J-curve** is exponential growth: resources are unlimited, each individual keeps adding at the same rate, written r, and the more there are, the faster the total climbs, without end. An **S-curve** is logistic growth: resources are limited, crowding slows growth, and the population levels off near the **carrying capacity K**. Below, N is the number of individuals, N₀ the number at the start, and dN/dt how fast the total grows. {#x8p1 .explain}

::: html step8-2
x8t2r0b: "J-curve (exponential)"
x8t2r0c: "S-curve (logistic)"
x8t2r1a: "Resources"
x8t2r1b: "unlimited"
x8t2r1c: "limited"
x8t2r2a: "Equation"
x8t2r3a: "Growth rate per individual"
x8t2r3b: "always r"
x8t2r3c: "falls from r to 0"
x8t2r4a: "Fastest growth"
x8t2r4b: "later is always faster"
x8t2r4c: "at N = K/2"
x8t2r5a: "In the end"
x8t2r5b: "grows without limit (never lasts)"
x8t2r5c: "settles near K"
x8t2r6a: "Examples"
x8t2r6b: "freshly seeded bacteria, a newly arrived species"
x8t2r6c: "yeast in a test tube"
:::

Worked example: both start at 10. How many after 6 hours? {#x8h3 .sub tag=h3 i18n=text}

Take r = 0.5 per hour and K = 600. J-curve: N = N₀·e<sup>rt</sup> = 10·e<sup>0.5 × 6</sup> = 10 × 20.09 ≈ **201**. S-curve: N = K ÷ (1 + ((K − N₀)/N₀)·e<sup>−rt</sup>) = 600 ÷ (1 + 59·e⁻³) = 600 ÷ 3.94 ≈ **152**. Not far apart yet. By 12 hours the J-curve is at 4034 and the S-curve at 523, already close to its ceiling. {#x8p4 .explain}

The phases of an S-curve {#x8h5 .sub tag=h3 i18n=text}

::: html step8-3
x8t6r0a: "N as a share of K"
x8t6r0b: "Rate per individual, share of r"
x8t6r0c: "Total growth, share of its maximum"
x8t6r0d: "Phase"
x8t6r1d: "nearly exponential"
x8t6r2d: "speeding up"
x8t6r3d: "fastest: the curve is steepest here (inflection point)"
x8t6r4d: "slowing down"
x8t6r5d: "near the plateau"
x8t6r6d: "balance"
:::

Definitions and examples follow <a class="xlink" href="https://openstax.org/books/biology-2e/pages/45-3-environmental-limits-to-population-growth" rel="noopener">OpenStax Biology, section 45.3</a>; the percentages come from 1 − N/K and 4(N/K)(1 − N/K). Wild populations usually fluctuate around K rather than stopping dead on it. {#x8p7 .explain}

## How fast is growth with no limits? Doubling bacteria {#step0 h2=h0t pre=1}

::: strings
nav0: "Doubling"
:::

::: html step0-1
k0: "Doubling"
:::

In warm, nutrient-rich broth E. coli divides about every 20 minutes, one cell becoming two. Each round of division is a **generation**, so generation g holds 2<sup>g</sup> cells: 1, 2, 4, 8, … a [[sequences-series#step2|geometric sequence with ratio 2 (→ Sequences & Series)]]. One E. coli cell weighs about 1 picogram (10<sup>−12</sup> g). Place a bet, then drag the generations slider below. {#s0e .explain}

::: html step0-2
q0: "Your bet: starting from one bacterium, about how much do its descendants weigh after one day (72 generations)?"
q0a: "about 1 gram"
q0b: "about 1 tonne"
q0c: "about 5000 tonnes"
check: "Check"
c0a: "Bar chart of bacteria count by generation"
gens: "Generations g (20 minutes each)"
logScale: "Log axis"
play0: "Play from generation 0 to 144"
:::

What to try: drag the slider on the linear axis first. Whichever generation you pick, only the last few bars are visible and the rest hug the floor, because each bar is twice the one before. Then press “Log axis”, where equal heights mean equal factors (every gap between neighbouring ticks is the same factor), so bars that ×2 every generation line up along a straight slope. The mass comparison in the readout passes a person, a blue whale and a pyramid, and overtakes the Earth at generation 133 (about 44.3 hours). Real populations must therefore be braked somewhere. {#s0hint .hint i18n=text}

::: strings
fb0right: "Right. 2⁷² ≈ {N} cells; at 1 picogram each that is about {mass}."
fb0wrong: "Far heavier than your bet: 2⁷² ≈ {N} cells; at 1 picogram each that is about {mass}."
fb0none: "Choose an answer first."
cmpObj: "Already heavier than {obj}."
cmpEarth: "Already {x} times the mass of the Earth."
o_human: "an adult human (about 60 kg)"
o_whale: "a blue whale (about 150 t)"
o_pyramid: "the Great Pyramid (about 6 million t)"
o_earth: "the Earth"
unit_g: "{v} g"
unit_kg: "{v} kg"
unit_t: "{v} t"
s0readout: "Generation {g} ({h} h): number of bacteria {N}, total mass about {mass}. {cmp}"
:::

## The growth rate r and the doubling time {#step1 h2=h1t pre=1}

::: strings
nav1: "Rate r"
:::

::: html step1-1
k1: "Rate r"
:::

Most populations do not double in neat generations; births and deaths happen all the time. What describes growth then is the **intrinsic growth rate r**: with unlimited resources, the average net number of newcomers each individual adds per hour (birth rate minus death rate). The whole population then gains r·N per hour, written dN/dt = rN, whose solution N(t) = N₀e<sup>rt</sup> is called **exponential growth**. The time to double is always ln2 ÷ r, however many individuals there are ([[exponents-logarithms#step2|Exponents & Logarithms: logarithms give the doubling time]]). The key quantity for this whole page is the **per-capita growth rate** (dN/dt) ÷ N, the average number of newcomers per individual per hour; in the exponential model it always equals r. In the two charts below, the one titled "Population N" shows growth from N₀ = 10, and the one titled "Per-capita growth rate" plots that quantity against N. For why the base here is e, see [[what-is-eulers-number#ch3|What Is Euler's Number (e)?, chapter 3]]. {#s1e .explain}

::: html step1-2
c1a: "Exponential growth curve"
c1b: "Per-capita growth rate against population size"
lgExp: "exponential growth N₀eʳᵗ"
lgDoubling: "each doubling"
lgPrevR: "r values you tried before"
rSlider: "Intrinsic growth rate r (per hour)"
:::

What to try: drag r and watch the spacing of the white dots (each doubling) in the chart titled "Population N": doubling r halves the spacing, and the spacing is the same all along the curve. Then look at the "Per-capita growth rate" chart: whatever N is, it is a flat line, which is exactly why exponential growth never stops. The grey dashed curves keep the r values you tried earlier, for comparison. {#s1hint .hint i18n=text}

::: strings
s1readout: "r = {r}: doubling time ln2 ÷ r = {td} h; growing from 10 to 1000 (×100) takes ln100 ÷ r = {t100} h. Whether N is 10 or 1000, the per-capita growth rate is {r}."
:::

## Logistic growth: how does the carrying capacity K make an S? {#step2 h2=h2t pre=1}

::: strings
nav2: "Capacity K"
:::

::: html step2-1
k2: "Capacity K"
:::

When food and space run short, the simplest assumption is that the more crowded it gets, the less each individual adds: the per-capita growth rate starts at r when N is small and falls in a straight line, reaching 0 at N = **K**. K is the **carrying capacity**, the largest population the environment can sustain in the long run. As a formula, per-capita growth rate = r(1 − N/K), so dN/dt = rN(1 − N/K), the **logistic equation**. The chart titled "Population N" draws it alongside exponential growth with the same r and the same start N₀ = 10; the chart titled "Per-capita growth rate" shows the brake itself: a straight line falling from r to 0. Similar equations have been used for two languages competing for speakers; see [[how-a-home-language-gets-lost#ch9|Can You Forget Your Native Language?, chapter 9]]. {#s2e .explain}

::: html step2-2
c2a: "Logistic and exponential growth compared"
c2b: "Per-capita growth rate of both models against N"
lgLog: "logistic growth"
lgExpSame: "exponential growth, same r and start"
lgK: "carrying capacity K"
kSlider: "Carrying capacity K"
tSlider: "Time t (hours)"
play2: "Play from t = 0 to 24 hours"
:::

What to try: press "Play" and watch both charts together. Early on N is far below K, the dot in the per-capita chart sits almost at height r, and the two growth curves coincide. When N reaches half of K the per-capita rate is down to half, and the cyan curve falls visibly below the orange dashed one. Near K the per-capita rate approaches 0 and the curve levels off. So the S shape is not drawn on separately; it follows directly from the per-capita rate sinking to 0. Then drag K: it only changes where the curve finally levels off, while the early stretch barely moves. {#s2hint .hint i18n=text}

::: strings
lt001: "less than 0.001"
s2tiny: "t = {t} h: logistic model N = {nl}; exponential model with the same r: N = {ne}. Per-capita growth rate now r(1 − N/K): {pc}, under 1% of r."
s2readout: "t = {t} h: logistic model N = {nl}; exponential model with the same r: N = {ne}. Per-capita growth rate now r(1 − N/K) = {pc}, only {pct}% of r."
:::

## Why is growth fastest at K/2? {#step6 h2=h6t pre=1}

::: strings
nav6: "Fastest at K/2"
:::

::: html step6-1
k6: "Fastest at K/2"
:::

Keep two quantities apart. The per-capita rate r(1 − N/K) is largest at the start, but the whole population's gain per hour, dN/dt = rN(1 − N/K), multiplies it by N. When N is small each individual adds a lot but there are few of them; near K there are many, but each adds almost nothing. Both ends are slow. As a function of N, dN/dt is a downward parabola with its peak at **N = K/2** and maximum rK/4; that is where the S-curve is steepest, a point called the **inflection point**. The charts below fix r = 0.5 per hour, K = 600, N₀ = 10. Sewage plants keep a tankful of bacteria growing to eat the waste; see [[where-wastewater-goes#ch5|How Sewage Treatment and Septic Tanks Work, chapter 5]]. {#s3e .explain}

::: html step6-2
c3a: "S-curve with its tangent"
c3b: "Growth speed dN/dt against N (a parabola)"
lgTangent: "tangent now (slope = dN/dt)"
lgParab: "dN/dt = rN(1 − N/K)"
play3: "Play along the curve"
:::

What to try: press "Play along the curve" and watch the orange tangent in the chart titled "Population N" steepen and then flatten, while the dot in the other chart climbs the parabola to its top and slides back down. The two dots reach "steepest" and "highest" at the same moment, marked by the vertical dashed line. Application: the fisheries idea of "maximum sustainable yield" keeps a fish stock near K/2 and takes at most rK/4 a year. But r and K are hard to estimate and conditions change, and fisheries managed along these lines have still collapsed; Canada's Newfoundland cod fishery, for example, was shut down in 1992. {#s3hint .hint i18n=text}

::: strings
s3readout: "t = {t} h: N = {n}, newcomers per hour dN/dt = {g} (the tangent's slope). Fastest at N = K/2 = {half}, t ≈ {ts} h, with rK/4 = {pk} newcomers per hour."
:::

## What happens if a population is above K? {#step3 h2=h3t pre=1}

::: strings
nav3: "Above K"
:::

::: html step3-1
k3: "Above K"
:::

Suppose the population starts above K, say a herd of deer moved onto a smaller range. When N > K, 1 − N/K is negative, so the per-capita growth rate is negative and the population shrinks. So K is not a wall that blocks growth but an **equilibrium** (a value where dN/dt = 0), and one that pulls the population back from either side: a **stable equilibrium**, or attractor. N = 0 is also an equilibrium, but an **unstable** one: a single individual is enough for the population to move away from 0. The chart titled "Direction" plots dN/dt against N: where the curve is above the axis N increases (arrows point right); where it is below, N decreases (arrows point left). The charts below keep r = 0.5 and K = 600. The spread of a new technology is often drawn as an S-curve too, but its ceiling is hard to guess in advance; see [[why-inventions-spread-slowly#ch9|The Technology Adoption Curve, chapter 9]]. {#s4e .explain}

::: html step3-2
c4a: "Growth paths from different starting sizes"
c4b: "dN/dt against N with the direction of change"
lgBelow: "path starting below K"
lgAbove: "path starting above K"
lgStart: "current start"
lgStable: "stable equilibrium K"
lgUnstable: "unstable equilibrium 0"
n0Slider: "Starting size N₀"
add4: "Start from here"
clear4: "Clear all paths"
:::

What to try: one path already starts at 1000 (above K). Drag the start to 50, 300, 600 and 900 and press "Start from here" each time. Every path heads for K = 600: those below rise, those above fall, and the one starting exactly at 600 is a flat line. Then try a start of 0: it does not move. In the "Direction" chart each path's start corresponds to a point on the axis, and the arrows tell you which way it will go. {#s4hint .hint i18n=text}

K itself can move. When food, climate or taxes change, the ceiling rises or falls with them, and a population can climb and then drop; see [[why-dynasties-cycle#ch2|why dynasties rise and fall]]. {#x3p1 .explain}

::: strings
s4readout: "{list}."
s4empty: "No paths yet: pick a start and press “Start from here”."
s4item: "start {n0} → {n} after 24 h"
s4sep: "; "
s4zero: "start 0 → stays 0 (no individuals, no growth)"
:::

## Do real populations grow in an S? Yeast data {#step7 h2=h7t pre=1}

::: strings
nav7: "Real data"
:::

::: html step7-1
k7: "Real data"
:::

The white dots below are a yeast culture experiment published by Carlson in 1913 and tabulated by Pearl in 1927: the amount of yeast in the culture, measured every hour for 18 hours (in the original's relative units). The curve's starting value is fixed at the first measurement, 9.6; you set r and K. Fit quality is judged by the **residuals** (measurement minus model, the pink vertical lines). Squaring all the residuals and adding them up gives the **sum of squared residuals**, and smaller is better; the r and K that make it smallest are the **least-squares** estimates. {#s5e .explain}

::: html step7-2
c5a: "Yeast data with a logistic fit"
lgData: "Carlson's measurements"
lgModel: "your logistic curve"
lgResid: "residual"
lgExpFit: "exponential fitted to the first 7 hours"
fit5: "Fit automatically (least squares)"
exp5: "Compare: exponential model"
:::

What to try: drag only K first, so the level where the curve flattens matches the last few dots; then drag r to line up the steep middle stretch. Watch the pink lines shrink and the sum of squares drop. Then press "Fit automatically" and compare with your attempt. Finally switch on "Compare: exponential model": it tracks the first few hours well, then shoots off the chart. A good fit only shows that this curve describes these data; why the yeast stopped growing (nutrients used up, alcohol building up) is not in the model. {#s5hint .hint i18n=text}

::: strings
s5readout: "r = {r} per hour, K = {K}: sum of squared residuals {sse}, root-mean-square error {rms} (roughly how far a typical point is off). {best}"
s5best: "This is the slider setting closest to the least-squares optimum."
s5notbest: "The least-squares optimum is r ≈ {rb}, K ≈ {kb}, with RMS error {rmsb}."
s5exp: " Fitted to the first 7 hours, the exponential gives r = {re} and predicts {pe} at hour 18, against {obs} measured."
:::

## What if the growth rate is too high? Cycles and chaos {#step4 h2=h4t pre=1}

::: strings
nav4: "High r"
:::

::: html step4-1
k4: "High r"
:::

Above, everything changed smoothly; if a population breeds only once a year (as many insects do), the model works generation by generation: N<sub>t+1</sub> = N<sub>t</sub> + rN<sub>t</sub>(1 − N<sub>t</sub>/K). The difference is a **lag**: each generation's increase is set by how crowded the previous one was, and it is added all at once, so it can jump straight past K. Below, N is measured in units of K (1 on the vertical axis means K), starting at 0.05K. The chart titled "Cobweb" has this generation across and the next one up: the green parabola is the rule, and bouncing from the diagonal to the parabola and back to the diagonal steps through the generations one by one. In 1976 the ecologist Robert May showed that this simple rule turns [[chaos-threebody#step0|chaotic (→ Chaos and the Three-Body Problem: tiny differences, huge outcomes)]] once r is large enough. Note that r here is not quite the r used above: there it was a continuous rate (growth e<sup>rt</sup>, doubling time ln 2 ÷ r), here it means "multiply by up to 1 + r each generation". {#s6e .explain}

::: html step4-2
c6a: "Population computed generation by generation"
c6b: "Cobweb: this generation → next"
lgSeries: "N/K each generation"
lgMap: "the rule"
lgDiag: "diagonal Nₜ₊₁ = Nₜ"
lgCobweb: "generation-by-generation path"
rDisc: "Growth rate per generation r"
p6a: "r = 0.8"
p6b: "r = 1.8"
p6c: "r = 2.2"
p6d: "r = 2.8"
:::

What to try: press the four buttons r = 0.8, 1.8, 2.2 and 2.8 in turn, then drag slowly yourself. In the cobweb, for r ≤ 1 the path climbs like a staircase to the crossing point; between 1 and 2 it spirals around the crossing and closes in; beyond 2 the spiral no longer closes, first hopping between 2 values, from about 2.45 between 4, and beyond about 2.57 turning chaotic. Past r = 3 the model breaks: one generation overshoots K so far that the next comes out negative, which no real population can be. The classification in the readout is computed from the tail of the run after 3000 generations. This shows that "a generation-by-generation model with large r" can produce wild swings all by itself; this fits species whose generations do not overlap. Where generations overlap and births go on all the time, such jumps are mostly an artefact of counting in steps. Real swings may also come from predators or weather, and this page cannot tell those apart. {#s6hint .hint i18n=text}

::: strings
k_monotone: "it approaches K steadily without overshooting (true for all r ≤ 1)."
k_damped: "it overshoots K, then swings back and forth with shrinking swings and settles at K (1 < r ≤ 2)."
k_cycle: "it no longer settles at K but cycles between {p} values."
k_chaos: "it jumps irregularly and never repeats: this is chaos. Start a hair's breadth away and within a few dozen generations the path is completely different."
k_crash: "the model breaks down: generation {g} comes out negative. Real populations cannot go below zero, so the rule no longer describes anything here."
s6readout: "r = {r}: {kind}"
:::

## Common questions about population growth {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

Is K the maximum a population can ever reach? {#x9h1 .sub tag=h3 i18n=text}

No. K is the number the environment can support in the long run. A population can overshoot it for a while and then fall back through hunger or disease. {#x9p2 .explain}

If the growth rate falls, is the population shrinking? {#x9h3 .sub tag=h3 i18n=text}

No. As long as the rate is positive the population is still growing, only more slowly. It shrinks when the rate turns negative. {#x9p4 .explain}

Is world population a J-curve or an S-curve? {#x9h5 .sub tag=h3 i18n=text}

It looked like a J for the first half of the 20th century; since the 1960s the growth rate has been falling. That is not from hitting a fixed K, but mainly from people having fewer children; see [[why-fewer-babies|why people have fewer babies]]. So do not use the logistic formula to predict a ceiling for humanity. {#x9p6 .explain}

Where else do S-curves appear? {#x9h7 .sub tag=h3 i18n=text}

Wherever things spread faster the more there are, and slower the less is left: a new word catching on ([[how-languages-change#ch4|why languages change]]), yeast in dough ([[how-bread-rises#ch4|how dough becomes bread]]), a new product being adopted. Bacteria on meat follow this curve too; see [[why-food-goes-bad#ch2|Why Does Food Spoil?, chapter 2]]. {#x9p8 .explain}

## Summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s7fin: "<strong>J-curve</strong>: with no limits the per-capita growth rate stays at r, and the doubling time ln2 ÷ r never changes. <strong>S-curve</strong>: with limited resources the per-capita rate falls in a straight line to 0, so dN/dt = rN(1 − N/K). <strong>Fastest</strong>: the population as a whole grows fastest at N = K/2, adding rK/4 per hour. <strong>K</strong> is a stable equilibrium that pulls the population back from both sides. <strong>Real data</strong>: yeast is described well with r ≈ 0.54 per hour and K ≈ 664. <strong>Bred generation by generation</strong>, r above 1 overshoots K, above 2 keeps oscillating, and larger still turns chaotic."
formula: "dN/dt = rN(1 − N/K)\nN(t) = K / (1 + ((K − N₀)/N₀)·e⁻ʳᵗ)"
boundary: "Model limits: the logistic equation assumes the per-capita rate falls in a straight line with N, reacts to crowding instantly, keeps r and K fixed over time, and involves a single species. Real populations have age structure, predators and competitors, seasons and random swings, and K itself shifts with the environment. The doubling bacteria are an idealised calculation; the yeast fit shows only that the curve describes these data, not why growth stopped; the oscillations at high r come from the lag built into the generation-by-generation model."
linksTitle: "Where to go next"
lk1: "→ Exponents & Logarithms: why the doubling time is ln2 ÷ r"
lk2: "→ Sequences & Series: geometric sequences, the discrete form of doubling"
lk3: "→ Population Ecology: add a predator and the curves start to swing"
lk4: "→ Chaos and the Three-Body Problem: tiny differences, huge outcomes"
:::
