---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Activation energy steps"
pageTitle: "Activation Energy"
tagline: "Mix hydrogen and oxygen at room temperature and nothing visible happens for a very long time; add a spark and it explodes, even though making water releases a lot of energy. An energy hill stands in the way. Measure it, count how many collisions make it over, and see what temperature and catalysts change."
foot: "Activation Energy · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Activation Energy: Definition, Diagram and Arrhenius Equation"
category: "Chemistry"
stage: "Senior High"
langLabel: "Language"
c0top: "Three atoms: A moves in, B–C stretches and breaks"
c0bot: "Potential energy (kJ/mol) along the reaction"
kindExo: "exothermic"
kindEndo: "endothermic"
kindZero: "thermoneutral"
c1top: "Energy of each of the last 40 collisions (kJ/mol)"
c1bot: "All collisions so far, grouped in 0.5 kJ/mol bins"
c2: "Average wait for one collision with E ≥ Eₐ, per molecule (300 K)"
ref1s: "1 second"
ref1y: "1 year"
refU: "Age of the universe"
unit_ns: "ns"
unit_us: "μs"
unit_ms: "ms"
unit_s: "s"
unit_min: "min"
unit_h: "h"
unit_d: "days"
unit_yr: "years"
unit_kyr: "thousand years"
unit_Myr: "million years"
unit_Gyr: "billion years"
noteFast: "Under a second: reactions like this go as soon as the reactants are mixed at room temperature."
noteMid: "Seconds to months: you can watch it creep along at room temperature."
noteSlow: "Over a year: at room temperature nothing seems to happen; it needs heat or a catalyst."
noteNever: "That is {u} times the age of the universe: at room temperature it simply does not happen."
c3top: "Before and after heating"
barMean: "Average collision energy RT"
barFrac: "Share of collisions with E ≥ Eₐ, p"
c3bot: "k(T + ΔT) ÷ k(T) as Eₐ changes (log scale)"
c4top: "Potential energy along both routes (kJ/mol)"
c4bot: "Share of products (time in seconds, log scale)"
c5top: "The hill: forward climbs Eₐ, reverse climbs Eₐ′"
c5bot: "Rate constant k vs temperature (per second, log scale)"
whoF: "the forward (endothermic) direction gains more, so equilibrium shifts toward the products"
whoR: "the reverse (endothermic) direction gains more, so equilibrium shifts toward the reactants"
whoEq: "with ΔH = 0 both gain by the same factor and equilibrium stays put"
whoNone: "still at 300 K — drag the temperature slider to see how each side changes"
:::

## What is activation energy, and why must even an exothermic reaction climb? {#step0 h2=h0t pre=1}

::: strings
nav0: "The hill"
:::

::: html step0-1
k0: "The hill"
:::

**Activation energy, Eₐ,** is the minimum energy a collision between reactants needs in order to form products (<a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory" rel="noopener">OpenStax</a>), usually given in kJ/mol. On an energy diagram it is the height from the reactants up to the highest point, the transition state. The height difference between reactants and products is something else: the reaction enthalpy ΔH. {#x0p1 .explain}

**Worked example:** the forward reaction has Eₐ = 80 kJ/mol and ΔH = −40 kJ/mol (exothermic). The reverse reaction starts from the lower products and must climb Eₐ − ΔH = 80 − (−40) = **120 kJ/mol**. {#x0p2 .explain}

Walk along the reaction {#x0h3 .sub tag=h3 i18n=text}

Take the simplest kind of reaction, A + B–C → A–B + C, where atom A pushes C away from B. The top panel shows the three atoms. The bottom panel plots their **potential energy** (kJ/mol, measured from the reactants) against the **reaction coordinate**, which runs from “A far away, B–C intact” to “A–B bonded, C leaving”. Halfway there is an awkward moment: the old B–C bond is stretched and weak, the new A–B bond is not yet formed, and each is only half there (dashed). That is the transition state, the highest point of the curve. ΔH is counted as products minus reactants, so it is negative when heat is released. {#s0e .explain}

::: html step0-2
s0t: "If the products sit lower, why don’t the reactants just slide down?"
s0lgCurve: "Energy profile"
s0lgTrail: "Ground covered"
s0lgDot: "Where you are"
s0lgPartial: "Dashed bond: half formed"
xiSlider: "Reaction coordinate ξ (0 = reactants, 1 = products)"
eaSlider0: "Activation energy Eₐ (kJ/mol)"
dhSlider: "Reaction enthalpy ΔH (kJ/mol)"
play0: "Run the whole reaction"
:::

What to watch: first drag only the reaction coordinate (or press “Run the whole reaction”) and see in the top panel which bond breaks and which forms, while the dot in the bottom panel climbs to the summit and slides down. Then drag only Eₐ: the summit moves, both plateaus stay put. Finally drag ΔH: the right plateau moves, and so does the reverse climb Eₐ′. However negative ΔH gets, the dot still has to get over Eₐ first. {#s0hint .hint i18n=text}

::: strings
s0readout: "Reaction coordinate ξ = {xi}: energy {E} kJ/mol relative to the reactants. The forward reaction must first climb Eₐ = {Ea} kJ/mol, then drops to ΔH = {dH} kJ/mol ({kind}). Going backwards from the products, the climb is Eₐ′ = Eₐ − ΔH = {Ear} kJ/mol."
:::

## How do you calculate activation energy with the Arrhenius equation? {#step7 h2=h7t pre=1}

::: strings
nav7: "Calculate it"
:::

::: html step7-1
k7: "Calculate it"
:::

The **rate constant k** says how fast a reaction runs at a given concentration. Measure it at two temperatures and use the two-point form of the Arrhenius equation k = A·e^(−Eₐ/RT), where A is a constant for the reaction: **Eₐ = R · ln(k₂/k₁) ÷ (1/T₁ − 1/T₂)**. Temperatures are in kelvin and R = 8.314 J/(mol·K). Here are measured values for the breakdown of hydrogen iodide, 2HI → H₂ + I₂ (<a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory" rel="noopener">OpenStax</a>). {#x7p1 .explain}

::: html step7-2
x7t2r0b: "k (L/(mol·s))"
:::

::: html step7-3
x7l3i0: "Take the first and last rows: ln(k₂/k₁) = −3.23 − (−14.86) = 11.63."
x7l3i1: "1/T₁ − 1/T₂ = 1/555 − 1/781 ≈ 5.214 × 10⁻⁴ K⁻¹."
x7l3i2: "Eₐ = 8.314 × 11.63 ÷ (5.214 × 10⁻⁴) ≈ 1.85 × 10⁵ J/mol = <strong>185 kJ/mol</strong>. The textbook keeps two significant figures and writes 180 kJ/mol."
:::

With data at several temperatures, plot ln k against 1/T: the points fall on a straight line with slope −Eₐ/R and intercept ln A. Fitting all the points is more reliable than using two. The usual mistakes are temperatures in °C and forgetting to convert J to kJ. {#x7p4 .explain}

Try it: find an unknown activation energy {#x7h5 .sub tag=h3 i18n=text}

::: html step7-4
c7plot: "ln k against 1000/T (hot on the left)"
s7lgPt: "your measurements"
s7lgFit: "line fitted to them"
s7lgTrue: "true line"
s7lgNow: "temperature chosen now"
rxLabel7: "Unknown reaction, number"
tLabel7: "Temperature T (K)"
add7b: "Measure k at this temperature"
clear7b: "Clear the points"
show7b: "Show the true value"
:::

What to try: measure at 300 K and at 305 K and read the fitted Eₐ; then press “Show the true value”. Each measurement carries an error of up to 5%, and with two temperatures so close together that small error tilts the line a lot. Clear the points and measure at 300, 340, 380 and 420 K: the fit now lands within a few kJ/mol. Then try reactions 2 and 3: the steeper the line, the higher the activation energy. {#s7hint .hint i18n=text}

::: strings
s7none: "No measurements yet."
s7last: "At {T} K: k = {k} s⁻¹, ln k = {lk}."
s7need: "Measure at a second temperature to get a slope."
s7fit: "{n} points: slope {slope} K, so Eₐ = −slope × 0.008314 ≈ {Ea} kJ/mol."
s7true: "True value: {Ea} kJ/mol."
s7gap: " "
:::

## How many collisions have enough energy? {#step1 h2=h1t pre=1}

::: strings
nav1: "Collisions"
:::

::: html step1-1
k1: "Collisions"
:::

The share is **e^(−Eₐ/RT)**. It grows when the temperature rises or when Eₐ is lower. {#x1p1 .explain}

A reaction needs two molecules to collide, and what decides whether they get over the hill is the kinetic energy of the **head-on part** of the impact (along the line joining their centres). Call it the collision energy E. Molecular motion is random, but at temperature T the collision energies follow a definite distribution: gentle hits are the most common, harder ones are rarer, and every extra **RT** of energy cuts their share to 1/e (e ≈ 2.718). RT is the gas constant R = 8.314 J/(mol·K) times the temperature — about 2.49 kJ/mol at 300 K, the natural energy scale of thermal motion. From that distribution the share of collisions with E ≥ Eₐ comes out as exactly **p = e^(−Eₐ/RT)**. (The hump-shaped curve in textbooks is the kinetic energy of single molecules, [[kinetic-theory#step3|kinetic theory: the speed distribution]]; the head-on collision energy follows the steadily falling curve used here.) So that the lottery produces visible winners, the thresholds here are very low (1–15 kJ/mol); real ones come in the <a href="#step6">next section</a>. {#s1e .explain}

::: html step1-2
s1t: "Molecules collide at random — how many collisions make it over the hill?"
s1lgWin: "E ≥ Eₐ: gets over"
s1lgLose: "E < Eₐ: falls back"
s1lgTheory: "Predicted distribution (scaled to the count)"
s1lgEa: "Threshold Eₐ"
eaSlider1: "Threshold Eₐ (kJ/mol, kept low for the demo)"
run1: "Play 200 collisions slowly"
bulk1: "Fast-forward 2000"
clear1: "Clear the record"
:::

What to watch: press “Play 200 collisions slowly” and see each new bar in the top panel come out green or grey while the bins below grow. Fast-forward a few times and the measured share closes in on the prediction (more collisions, closer match). Then leave the record alone and drag only Eₐ: not a single collision changes — the threshold just moves and re-sorts winners from losers. Each RT ≈ 2.49 kJ/mol you add to the threshold divides the winning share by e. {#s1hint .hint i18n=text}

::: strings
s1progress: "Playing {c}/{n}. "
s1empty: "No collisions yet: press “Play 200 collisions slowly” to start the lottery (300 K). Predicted share e^(−Eₐ/RT) = {theo}."
s1readout: "{prog}{N} collisions simulated at 300 K; {s} of them had E ≥ Eₐ = {Ea} kJ/mol. Measured share {meas}; predicted e^(−Eₐ/RT) = {theo}."
:::

## Activation energy of 50 or 100 kJ/mol: how different is the speed? {#step6 h2=h6t pre=1}

::: strings
nav6: "The wait"
:::

::: html step6-1
k6: "The wait"
:::

About **500 million times** at room temperature: e^(50 ÷ 2.494) ≈ 5 × 10⁸. The hill only doubles, but the wait goes from a fraction of a second to more than a year. {#x6p1 .explain}

Real activation energies run from a few tens to a couple of hundred kJ/mol. That makes the winning share p = e^(−Eₐ/RT) astonishingly small. But the share alone is not enough; you also need to know how often collisions happen. In a gas at room temperature and one atmosphere, each molecule is hit billions of times a second; we take **Z = 5×10⁹ per second** (an order-of-magnitude estimate). That gives Z·p hard-enough collisions per second, so the **average wait = 1/(Z·p)**. Below, Eₐ runs along the bottom and that wait runs up the side (seconds, log scale: neighbouring grid lines differ by a factor of 10⁶). Because p is an exponential, it plots as a straight line: at 300 K every extra RT·ln10 ≈ 5.74 kJ/mol of Eₐ makes the wait ten times longer. {#s2e .explain}

::: html step6-2
s2t: "With Eₐ at 50 or 100 kJ/mol, does a hard-enough collision ever come along?"
s2lgLine: "Wait 1/(Z·p)"
s2lgHist: "Eₐ values you tried"
s2lgRef: "Time markers"
eaSlider2: "Activation energy Eₐ (kJ/mol)"
:::

What to watch: start at Eₐ = 50 and move the slider right one notch (5 kJ/mol) at a time; the dot climbs along the line and the wait grows about 7-fold. Every extra 5.7 kJ/mol makes it tenfold. Then compare Eₐ = 50 with 100: the hill only doubles, but the wait goes from about 102 ms to about 1.6 years. White dots remember the values you tried. {#s2hint .hint i18n=text}

::: strings
s2readout: "Eₐ = {Ea} kJ/mol: winning share p = {p}; hard-enough collisions per second Z·p = {zp}; average wait {wait}. {note}"
:::

## Why can a 10-degree rise double the reaction rate? {#step2 h2=h2t pre=1}

::: strings
nav2: "Heating"
:::

::: html step2-1
k2: "Heating"
:::

Because heating multiplies the small share of very energetic collisions, even though the average energy rises by only 3%. **Worked example:** with Eₐ = 50 kJ/mol, going from 300 K to 310 K multiplies the rate constant by e^[(50,000 ÷ 8.314)(1/300 − 1/310)] ≈ **1.9**. {#x2p1 .explain}

In the <a href="#step1">distribution of collision energies</a> the average collision energy is exactly RT (R is the gas constant), so it grows only in proportion to temperature: 300 K → 310 K adds just 3.3%. The winning share p = e^(−Eₐ/RT), though, sits in the far tail. Make RT slightly bigger and the exponent −Eₐ/RT shrinks by a chunk, so p grows by a factor. At fixed concentrations the **rate constant k** (how fast the reaction runs per unit concentration) is proportional to p, so k grows by the same factor (we ignore the small rise in collision frequency: about 1.7% from 300 K to 310 K). The top half compares average energy and winning share before and after heating (each pair is scaled to its longer bar); the bottom half plots, against Eₐ, how many times larger k becomes (log scale) ([[reaction-rates#step2|reaction rates: temperature seen through particles]]). {#s3e .explain}

::: html step2-2
s3t: "Ten kelvin adds only 3% to the average energy — so why can the rate double?"
s3lgT: "Temperature T"
s3lgT2: "Temperature T + ΔT"
s3lgCurve: "Rate factor"
s3lgHist: "Eₐ values you tried"
s3lgTwo: "×2 reference"
tSlider3: "Starting temperature T (K)"
dtSlider3: "Temperature rise ΔT (K)"
eaSlider3: "Activation energy Eₐ (kJ/mol)"
quizPrompt: "Quick check: near 300 K, heating by 10 K makes a reaction three times faster. Use the plot above: roughly what is Eₐ?"
quizA: "About 30 kJ/mol"
quizB: "About 85 kJ/mol"
quizC: "About 150 kJ/mol"
check: "Check"
:::

What to watch: keep T = 300 K and ΔT = 10 K, drag only Eₐ, and follow the dot along the line in the bottom half until k is exactly ×2. Then set the starting temperature to 450 K and repeat: the same 10 K now buys a smaller factor. “Ten degrees doubles the rate” is a rough rule for room temperature and Eₐ near 50 kJ/mol, not a law. {#s3hint .hint i18n=text}

::: strings
correct: "Right. At 300 K, Eₐ ≈ 85 kJ/mol makes e^(−Eₐ/RT) three times larger after a 10 K rise; larger Eₐ gives a bigger factor for the same heating."
wrong: "Drag Eₐ again (keeping 300 K and ΔT = 10 K): what is Eₐ when the readout says k becomes 3 times larger?"
s3readout: "{T} K → {T2} K: average collision energy ×{mr} ({m1} → {m2} kJ/mol); at Eₐ = {Ea} kJ/mol the winning share goes {p1} → {p2}, so k becomes {r} times larger."
:::

## How does a catalyst lower the activation energy? {#step3 h2=h3t pre=1}

::: strings
nav3: "Catalysts"
:::

::: html step3-1
k3: "Catalysts"
:::

It opens another route with a lower highest point. The energies of reactants and products stay the same, so the reaction gets faster and the equilibrium does not move. In living things most catalysts are [[enzymes|enzymes]]. {#x3p1 .explain}

A catalyst takes part in the reaction and comes out unchanged. It opens a different route: first it binds the reactant to form an **intermediate**, which then breaks down into products (green line in the top panel: two lower hills). The new route’s highest point is ΔEₐ lower (simplification: a route’s speed is set by its highest point alone), while the start and end levels have not moved, so ΔH (the reaction enthalpy, products minus reactants) is unchanged. Write the rate constant as **k = A·e^(−Eₐ/RT)**: e^(−Eₐ/RT) is the share of hard-enough collisions, and **A, the pre-exponential factor**, turns that share into a rate per second; here both routes use the same A = 10¹³ per second. Lower Eₐ by ΔEₐ and k is multiplied by e^(ΔEₐ/RT) — the same factor for the forward and the reverse reaction. The bottom panel follows the share of products after the reactant is put in the vessel (time on a log scale: neighbouring grid lines differ by 100×) ([[reaction-rates#step4|reaction rates: catalysts seen through collisions]]). Set-up: one-step reaction reactant ⇌ product, Eₐ = 100 kJ/mol, ΔH = −8 kJ/mol, 300 K. The hotter it is, the less the same catalyst gains: with ΔEₐ = 20 kJ/mol the factor is about 3000 at 300 K and about 400 at 400 K. {#s4e .explain}

::: html step3-2
s4t: "A catalyst speeds things up — which part of the hill does it change?"
s4lgNo: "No catalyst"
s4lgCat: "With catalyst"
s4lgEq: "Share at equilibrium"
s4lgNow: "Current time"
dropSlider: "Catalysed route lowers the summit by ΔEₐ (kJ/mol)"
run4: "Start the clock at t = 0"
:::

What to watch: press “Start the clock at t = 0” and see which curve rises first and whether both end on the same dashed line. Then drag ΔEₐ: the green summit in the top panel drops, and the green curve below slides left as a whole. On a log time axis, “N times faster” is a fixed sideways shift; shape and end point stay the same. At ΔEₐ = 0 both routes peak at the same height and the two curves coincide. {#s4hint .hint i18n=text}

::: strings
s4progress: "Clock running: t = {t} s. "
s4readout: "{prog}The catalyst multiplies k by e^(ΔEₐ/RT) = {f}. Half-time (time to reach half the equilibrium share): {h0} without the catalyst, {h1} with it. Product share at equilibrium: {x0} without, {x1} with — the same."
:::

## What is the activation energy of the reverse reaction? {#step4 h2=h4t pre=1}

::: strings
nav4: "Both ways"
:::

::: html step4-1
k4: "Both ways"
:::

It is **Eₐ′ = Eₐ − ΔH**. The higher the climb, the more a rise in temperature speeds it up, so heating always favours the endothermic direction. {#x4p1 .explain}

Both rate constants follow k = A·e^(−activation energy/RT) (A is the pre-exponential factor, the same 10¹³ per second for both). Their ratio **K = k_f / k_r = e^(−ΔH/RT)** sets the ratio of products to reactants at equilibrium; in this simple model K depends only on ΔH and temperature, not on how tall the hill is. The bottom half plots k (per second, log scale) against temperature: the steeper a line, the more that direction responds to heat, and its steepness is proportional to the activation energy it has to climb ([[chemical-equilibrium#step3|chemical equilibrium: which way equilibrium moves with temperature]]). {#s5e .explain}

::: html step4-2
s5t: "The same hill climbed from both sides — which direction gains more from heating?"
s5lgF: "k_f: forward"
s5lgR: "k_r: reverse"
s5lgNow: "Values at the current temperature"
s5lgBase: "Values at 300 K"
eaSlider5: "Eₐ (forward activation energy, kJ/mol)"
tSlider5: "Temperature T (K)"
:::

What to watch: keep ΔH = −30 (exothermic) and drag the temperature. Both lines rise, but the orange one (reverse, the taller climb) is steeper, so K falls and equilibrium shifts toward the reactants. Now drag ΔH to a positive (endothermic) value: the cyan line becomes the steeper one. Finally drag only Eₐ: both lines move up or down together and the vertical gap between them (that gap is K) stays the same. The height of the hill sets the speed, not the destination. {#s5hint .hint i18n=text}

::: strings
s5readout300: "T = {T} K: k_f = {kf} /s, k_r = {kr} /s, K = k_f/k_r = {K} (Eₐ′ = {Ear} kJ/mol). Drag the temperature above 300 K to see how each side changes."
s5readout: "T = {T} K: k_f = {kf} /s, k_r = {kr} /s, K = k_f/k_r = {K} (Eₐ′ = {Ear} kJ/mol). From 300 K to {T} K: k_f ×{gf}, k_r ×{gr}; {who}."
:::

## Common questions about activation energy {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

Does raising the temperature lower the activation energy? {#x8h1 .sub tag=h3 i18n=text}

Generally not. The hill stays about the same height; what changes is the share of collisions with enough energy to get over it. A catalyst is what lowers the barrier, by opening another route. {#x8p2 .explain}

Does activation energy tell you whether a reaction will happen? {#x8h3 .sub tag=h3 i18n=text}

It decides only how fast. Whether a reaction is spontaneous depends on the change in Gibbs free energy, which has nothing to do with the activation energy (<a class="xlink" href="https://en.wikipedia.org/wiki/Activation_energy" rel="noopener">Wikipedia</a>); see [[which-way-reactions-go#ch7|which way reactions go: speed is a separate question]]. {#x8p4 .explain}

Can activation energy be zero or negative? {#x8h5 .sub tag=h3 i18n=text}

Yes. Some reactions have no hill at all and get slower when heated, so the formula gives a negative Eₐ; some reactions with several steps behave this way too (<a class="xlink" href="https://en.wikipedia.org/wiki/Activation_energy" rel="noopener">Wikipedia</a>). {#x8p6 .explain}

What does the spark do when you light gas? {#x8h7 .sub tag=h3 i18n=text}

It gives a small group of molecules enough energy to start. The heat they release then lifts their neighbours over the hill, and the reaction keeps itself going; see [[combustion-triangle|the fire triangle]]. {#x8p8 .explain}

Who came up with activation energy? {#x8h9 .sub tag=h3 i18n=text}

The Swedish scientist Svante Arrhenius, in 1889 (<a class="xlink" href="https://en.wikipedia.org/wiki/Activation_energy" rel="noopener">Wikipedia</a>). {#x8p10 .explain}

## Summary and formulas {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "The energy hill explains why a reaction that pays off in energy can still be slow: it must pass through the highest-energy transition state first. The share of collisions with E ≥ Eₐ is <strong>e^(−Eₐ/RT)</strong>, and multiplying by the collision rate gives the reaction rate. So:<br>• at 300 K, every extra 5.74 kJ/mol of Eₐ makes the reaction ten times slower;<br>• heating fattens the tail of the distribution, and the bigger Eₐ, the stronger the effect;<br>• a catalyst opens a lower route, speeds both directions by the same factor and leaves the end point alone;<br>• the equilibrium ratio K = e^(−ΔH/RT) is set by the height difference between the two ends, not by the hill."
formula: "p = e^(−Eₐ/RT)\nk = A·e^(−Eₐ/RT)\nK = k_f / k_r = e^(−ΔH/RT)"
boundary: "Where this holds: one-step reactions in the simple collision model (no collision orientation, no quantum tunnelling, A treated as independent of temperature). K = e^(−ΔH/RT) assumes the same A in both directions and ignores entropy; real equilibrium constants also depend on ΔS. The numbers in the figures come from that model, not from measurements on a particular reaction (the hydrogen iodide table is the exception); Z = 5×10⁹ per second and A = 10¹³ per second are order-of-magnitude assumptions."
linksTitle: "Where to next"
lk1: "Reaction rates: a hit is not always a success — counting good collisions →"
lk2: "Reaction rates: a catalyst lowers the bar →"
lk3: "Chemical equilibrium: which way equilibrium moves when temperature changes →"
lk4: "Kinetic theory: collisions shuffle speeds into a skewed bell →"
:::
