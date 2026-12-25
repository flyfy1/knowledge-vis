---
lang: en
---

::: strings
docTitle: "Enzymes: How They Work, What Affects Them, Enzyme Units"
pageTitle: Enzymes · Catalysts of the Living World
tagline: An enzyme pulls substrates together in a pocket of the right shape so reactions run fast at body temperature: from lock-and-key fit to saturation, temperature, pH and inhibitors.
:::

## An enzyme accepts only a substrate of the right shape {#step0 h2=s0t pre=1}

::: strings
nav0: 0 Lock and key
:::

::: html step0-1
:::

This step answers: how does an enzyme "choose" which reaction to catalyse? Nearly all enzymes are proteins (a few are RNA), and each has a fixed-shape pocket, the **active site**. Only a molecule of matching shape (the **substrate**) fits in; together they form an **enzyme–substrate complex**. The substrate is turned into a **product** and released, and the enzyme is unchanged and can be used again at once. This is the lock-and-key model (simplified here), and taking only one kind of substrate is called **specificity**. The three grey shapes are enzymes and the notch is the active site; the floating shapes are substrates. Press play: substrates move at random, and one that meets a free enzyme and has the right shape is converted. During contact, in every time step the relative chance of binding is 100% for a matching substrate, 15% for a similar one and 0 for a wrong shape (several tries are possible during one contact, so the measured rate ratio need not equal the chance ratio). {#s0e .explain}

::: html step0-2
s0o: Pick each of the three substrates in turn, play for a while, and compare "products" and "rate" in the readout: the matching shape gives the most products and the wrong shape none; switching substrate clears the count so the comparison is fair.
sMatch: Substrate: matching shape (triangle)
sNear: Substrate: similar shape (trapezoid)
sMiss: Substrate: wrong shape (circle)
bPlay: Play / Pause
bReset: Reset: clear the product count
:::

::: strings
relAct: relative activity
r0: Substrate: {kind} (relative binding chance {p}%); ran {t} s, products: {n}; rate over the last 8 s {rate} per s.
kMatch: matching shape
kNear: similar shape
kMiss: wrong shape
:::

How many times faster? {#s0h2 .sub tag=h3 i18n=text}

An enzyme lowers the **activation energy** Eₐ, the energy that molecules need before they can react. With a barrier of 110 kJ/mol, half of a reactant would be used up in about 2.7 days at 37 °C; with 70 kJ/mol, in about 0.04 s (for a typical 10¹³ attempts per second). The rule behind it: lowering the barrier by ΔEₐ multiplies the rate by e^(ΔEₐ/RT), where T is the absolute temperature and R = 8.314 J/(mol·K). At 37 °C every 6 kJ/mol or so of lowering gives another factor of 10, so 40 kJ/mol gives about 5 million. The heat released by the reaction does not change ([[activation-energy#step3|Activation energy]]). {#s0x .explain}

## Saturation: when every enzyme is busy, more substrate does not speed things up {#step1 h2=s1t pre=1}

::: strings
nav1: 1 Saturation
:::

::: html step1-1
:::

This step answers: does more substrate always mean a faster reaction? At low substrate concentration [S] (in mM, millimoles per litre) most enzymes are empty, and more substrate means more binding, so the rate rises with [S]; but each enzyme handles one substrate at a time, and once all enzymes are occupied (**saturation**) the rate tops out at the **maximum rate** Vmax (proportional to the amount of enzyme). Michaelis–Menten equation: v = Vmax·[S]/(Kₘ + [S]). Kₘ is the substrate concentration at which the rate is half of Vmax; a smaller Kₘ means the enzyme binds its substrate more readily. The 10 enzyme icons below are shaded by the occupied fraction [S]/(Kₘ + [S]). A little rennet, an enzyme, sets a whole pot of milk; see [[how-cheese-is-made#ch2|How Is Cheese Made?, chapter 2]]. {#s1e .explain}

::: html step1-2
s1o: Move [S] from 0 to 10: the curve is steep and then flat while the enzyme icons fill up; set [S] equal to Kₘ and the rate is exactly half of Vmax; double the amount of enzyme and the whole curve doubles in height, but the half-way position (Kₘ) stays. The grey line marks Vmax, the green dashed line Kₘ.
lS: Substrate concentration [S] (mM)
lKm: Michaelis constant Kₘ (mM)
lE: Amount of enzyme [E] (relative)
:::

::: strings
r1: [S] = {s} mM, Kₘ = {km} mM, Vmax = {vmax}: v = {v} ({pct}% of Vmax); about {occ}/10 of the enzymes are occupied.
:::

## Temperature: faster at first, then a collapse from denaturation {#step2 h2=s2t pre=1}

::: strings
nav2: 2 Temperature
:::

::: html step2-1
:::

This step answers: why does warming first speed an enzyme up and then stop it? Warming makes molecules collide harder, so the reaction itself speeds up (about 2× per 10 °C, see the activation-energy lesson); but an enzyme is a protein, and at high temperature it **denatures** (its three-dimensional structure is destroyed, the active site is deformed, usually for good). The two curves are multiplied: the grey dashed line is "speed-up only", the cyan line is the fraction of enzyme still folded (half denatured at 50 °C here), and the orange line is their product, the activity curve, whose peak is the **optimum temperature**. Here it falls at about 46 °C, which follows from the assumed 50 °C midpoint. Real enzymes differ, and a longer test gives a lower optimum, because more of the enzyme denatures while you measure. For how enzymes in flour make sugar for yeast, see [[how-bread-rises#ch4|How Dough Becomes Bread, chapter 4]]. For why the enzymes of microbes can hardly take plastic apart, see [[what-plastic-is#ch7|What Is Plastic Made Of?, chapter 7]]. Heat also explains why fresh pineapple ruins jello and canned pineapple doesn’t; see [[why-jam-sets#ch8|Why Does Jam Set?, chapter 8]]. {#s2e .explain}

Does cooling bring a cooked enzyme back? Set the temperature to 60 °C and press “Hold at T, return to 37 °C, measure”. The green dot is the activity measured back at 37 °C, drawn above the highest temperature the tube has seen. In this model unfolded enzyme never refolds, so what heat has taken away stays lost. Cold is different: it only slows the enzyme, and warming brings the speed back. Try 5 °C with a fresh tube. {#s2cool .explain}

Real tubes differ in three ways. Time counts: ten minutes at 60 °C destroy more enzyme than ten seconds, and a second heating destroys more again, while this model looks only at the highest temperature. Some small enzymes, such as ribonuclease A, can fold back when they cool. And enzymes from hot-spring microbes, such as the Taq polymerase used in PCR, still work above 70 °C. {#s2real .explain}

::: html step2-2
bHeat: "Hold at T, return to 37 °C, measure"
bFresh: "Fresh tube"
s2o: Drag the temperature from 0 to 80 °C: activity rises, then falls abruptly past the optimum; compare with the optimum in the readout; between 37 °C and 45 °C notice how activity changes with temperature.
lT: Temperature T (°C)
:::

::: strings
r2: T = {t} °C: speed-up factor {rate} (relative to 37 °C), folded fraction {fold}%, activity {act} ({pct}% of the maximum); optimum temperature about {topt} °C.
:::

::: strings
cool0: "Fresh tube: not treated yet."
cool1: "Heated to {t} °C at most, then cooled: at 37 °C it works at {p}% of the speed of a fresh tube."
cool2: "Never above {t} °C, then brought to 37 °C: it works as fast as a fresh tube. The lower temperature slowed it but destroyed nothing."
cool3: "Kept at 37 °C, the temperature we measure at: in this model nothing is lost, and it works as fast as a fresh tube."
:::

## pH: each enzyme has its own optimum {#step3 h2=s3t pre=1}

::: strings
nav3: 3 pH
:::

::: html step3-1
:::

This step answers: why does a stomach enzyme stop working in the small intestine? In the simple picture used here, two groups in the active site matter: one must have lost its H⁺ and the other must have kept it. In too acidic a solution the first cannot let go; in too alkaline a solution the second cannot hold on. Stronger acid or base also spoils the shape of the whole enzyme. This page uses a simple two-step ionisation: activity = 1/(1 + 10^(pK₁ − pH) + 10^(pH − pK₂)), highest midway between pK₁ and pK₂. Here pK₁ is the pH at which half of the molecules have lost the first H⁺, and pK₂ the same for the second. The readout gives the activity as a share of the enzyme’s own best. The three enzymes have different optima: pepsin about 2, salivary amylase about 7 and trypsin about 8. The acid in lemon juice slows an enzyme in apples in the same way; see [[why-onions-make-you-cry#ch8|Why Do Onions Make You Cry?, chapter 8]]. For what stomach acid does besides switching pepsin on, see [[how-digestion-works#ch3|How Does Digestion Work?, chapter 3]]. {#s3e .explain}

::: html step3-2
s3o: Choose pepsin and move pH from 2 to 8; then choose trypsin and do the same: see where each peak is. The thick curve is the enzyme you chose; the thin grey ones are the other two. For comparison: the stomach is at about pH 2, the mouth at about 6.8, and the small intestine between about 6 and 8, rising along the way.
lPh: Solution pH
ePepsin: Pepsin (stomach)
eAmylase: Salivary amylase (mouth)
eTrypsin: Trypsin (small intestine)
:::

::: strings
r3: {enz}: pH = {ph}, relative activity {act}%; optimum pH about {opt}.
nPepsin: pepsin
nAmylase: salivary amylase
nTrypsin: trypsin
:::

## Inhibitors: competitive and non-competitive {#step4 h2=s4t pre=1}

::: strings
nav4: 4 Inhibitors
:::

::: html step4-1
:::

This step answers: how do inhibitors slow an enzyme, and can more substrate "rescue" it? An **inhibitor** is a molecule that binds an enzyme and slows it; many drugs and poisons work this way. A **competitive inhibitor** looks like the substrate and competes for the active site: the apparent Kₘ grows (Kₘ,app = Kₘ(1 + [I]/Kᵢ)) while Vmax is unchanged, so enough substrate pushes it out. A **non-competitive inhibitor** binds elsewhere and disables part of the enzyme: Vmax falls (Vmax,app = Vmax/(1 + [I]/Kᵢ)) while Kₘ is unchanged, and adding substrate cannot fix it. **Kᵢ** says how strong the inhibitor is: at [I] = Kᵢ, a non-competitive inhibitor halves Vmax and a competitive one doubles the apparent Kₘ. This page takes Vmax = 1, Kₘ = 1 mM and Kᵢ = 2 mM. Grey is no inhibitor, colour is with inhibitor, and the dot marks the current [S]. {#s4e .explain}

::: html step4-2
s4o: Choose the competitive inhibitor, set [I] to 10 and raise [S] to 20: does the curve approach the uninhibited one? Look at the 20 enzyme molecules below it: which ones get their seats back? Switch to non-competitive and do the same.
lI: Inhibitor concentration [I] (mM)
iComp: Competitive inhibitor
iNon: Non-competitive inhibitor
:::

::: strings
r4: "{kind}, [I] = {i} mM: Vmax,app = {vm}, Kₘ,app = {kma}; at [S] = {s} mM v = {v} (without inhibitor {v0}). {res}"
s4c2: "20 enzyme molecules, average picture"
lgE: "free"
lgS: "working: holds substrate"
lgI: "blocked by inhibitor"
res0: "No inhibitor yet."
resC: "To get back 90% of the uninhibited rate, [S] must reach {x} mM."
resN: "However much substrate you add, the rate stays at {x}% of the uninhibited one."
kComp: competitive inhibition
kNonc: non-competitive inhibition
:::

## What is an enzyme unit? {#step6 h2=s6t}

::: strings
nav6: Enzyme units
:::

MEASURING ENZYME ACTIVITY {#s6k .step-kicker i18n=text}

One **enzyme unit (U)** is the amount of enzyme that converts 1 micromole (µmol) of substrate per minute under stated conditions. It measures activity, not mass: the same milligram of enzyme gives fewer units at the wrong temperature or pH. {#s6a .explain}

The SI unit is the **katal**: 1 mol of substrate per second. Since 1 µmol per minute is 1/60 µmol per second, 1 U ≈ 16.67 nanokatals. {#s6b .explain}

Worked example: units, U/mL and U/mg {#s6h .sub tag=h3 i18n=text}

::: html step6-1
ex1: "50 µL of an enzyme solution converts 0.6 µmol of substrate in 5 minutes."
ex2: "Activity: 0.6/5 = <b>0.12 U</b>."
ex3: "Per millilitre: 0.12 U/0.050 mL = <b>2.4 U/mL</b>."
ex4: "If the solution holds 0.2 mg of protein per mL, the <b>specific activity</b> is 2.4/0.2 = <b>12 U/mg</b>. It rises as other proteins are removed."
:::

Two cautions. Measure while plenty of substrate is left, so that the rate is steady (step 1 shows why it falls when substrate runs short). And check the label: some products define their own unit, with a different substrate, temperature or time. {#s6c .explain}



## Recap and self-check {#step5 h2=s5t pre=1}

::: strings
nav5: 5 Recap & check
:::

::: html step5-1
:::

**Recap**: (1) an enzyme's active site accepts only a substrate of matching shape, and the enzyme is unchanged afterwards; (2) v = Vmax[S]/(Kₘ + [S]): with plenty of substrate the enzymes saturate and the rate has a ceiling; (3) temperature: speed-up times denaturation gives an optimum; (4) each enzyme has an optimum pH; (5) competitive inhibition can be overcome by a high substrate concentration, non-competitive inhibition cannot. {#s5e .explain}

::: html step5-2
qq: "The substrate concentration is 4 times Kₘ. You double it. What happens to the rate?"
qo0: It doubles
qo1: It rises by about 11%
qo2: It does not change at all
s5m: This is a teaching model: lock-and-key fit ignores induced fit and conformational change; the Michaelis–Menten equation assumes a single substrate and steady state; the temperature curve is the simple product "speed-up × native fraction" with the 50 °C denaturation midpoint as an illustrative value; the pH curve uses a simplified two-step ionisation formula; inhibitors are simple reversible binders and Kᵢ is an example value; the simulation in step 0 uses random contacts and binding chances, so the numbers fluctuate; real enzymes have allosteric regulation, cofactors and multi-substrate reactions.
lk0: Activation energy: a catalyst lowers the barrier, and an enzyme is the biological catalyst
lk1: Reaction rates: catalysts and concentration seen as particle collisions
lk2: Acid–base equilibrium: pH changes the ionisation of groups
:::

::: strings
qwhy: "At [S] = 4Kₘ, v = 4/5 = 80% of Vmax; at 8Kₘ, v = 8/9, about 89%. 89 ÷ 80 ≈ 1.11. Most enzymes were busy already, so the extra substrate can use only the few that were free."
:::
