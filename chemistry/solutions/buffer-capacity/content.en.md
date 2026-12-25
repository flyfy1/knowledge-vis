---
lang: en
---

::: strings
docTitle: "Buffer Solutions: How They Work, pH Formula and Examples"
back: ← Knowledge Index
pageTitle: Buffer Solutions
tagline: A weak acid and its conjugate base work together: neutralize an incoming push first, then let pH move a little.
navLabel: Step navigation
foot: Buffer Solutions · Resist Acid–Base Pushes
acid: acid
base: base
cvBuffer: buffer
cvWater: water
cvAcidEnd: acid 0.18 mol/L
cvBaseEnd: base 0.18 mol/L
cvDelta: ΔpH after adding {dose} mol/L acid
cvDeltaBase: ΔpH after adding {dose} mol/L base
cvDilute: dilute, 0.02 mol/L
cvConc: concentrated, 0.50 mol/L
:::

## What is a buffer solution, and what catches the added acid? {#step0 h2=s0t}

::: strings
nav0: 0 See resistance
:::

STEP 0 · DYNAMIC BUFFER {#s0k .step-kicker i18n=text}

A **buffer solution** is one whose pH changes very little when a small amount of acid or base is added. It contains a weak acid and its conjugate base, both in useful amounts, for example acetic acid and sodium acetate. The **conjugate base** is what is left of the acid once it has given up its H⁺; here it is acetate. Below, HA stands for the acid and A⁻ for its conjugate base. {#s0a .explain}

Compare it with plain water. Add 0.01 mol of strong acid to 1 L of pure water and the pH drops from 7 to 2. Add the same acid to the buffer below, with 0.05 mol/L each of HA and A⁻, and the pH only moves from 4.80 to 4.62. {#s0b .explain}

A buffer contains **HA ⇌ H⁺ + A⁻**. Add acid and A⁻ catches H⁺ to become HA; add base and HA gives up H⁺. Each button adds 0.01 mol/L—watch pH and the two inventories change. Press the same button five times and the buffer runs out. {#s0e .explain}

::: html step0-1
canvasLabel: Buffer particle and pH visual
addAcid: Add acid H⁺
addBase: Add base OH⁻
reset: Reset this step
:::

::: strings
s0ro: pH {pH} · HA {ha}% · A⁻ {a}% · acid neutralized {acid} · base neutralized {base}
s0acid: A⁻ catches the acid; pH moves a little.
s0base: HA catches the base; pH moves a little.
s0acidOut: The A⁻ is used up. Nothing is left to catch the acid, so pH drops fast.
s0baseOut: The HA is used up. Nothing is left to catch the base, so pH climbs fast.
s0acidXs: This acid only neutralizes strong base left over from before. The buffer has not recovered yet.
s0baseXs: This base only neutralizes strong acid left over from before. The buffer has not recovered yet.
:::

## pH reads a ratio, not “how strong” the acid is {#step1 h2=s1t}

::: strings
nav1: 1 Ratio sets pH
:::

STEP 1 · HENDERSON–HASSELBALCH {#s1k .step-kicker i18n=text}

At fixed temperature, **pH = pKa + log([A⁻]/[HA])**. The pKa is a fixed number for each acid, lower for a stronger one; the ratio sets the current pH. Move both controls and see what changes. {#s1e .explain}

The formula comes from the weak-acid equilibrium Ka = [H⁺][A⁻]/[HA]: take −log of both sides and rearrange. At a ratio of 1, pH = pKa, and each tenfold increase in the ratio adds 1 to the pH. It needs both HA and A⁻ to be far more plentiful than the H⁺ and OH⁻ in the solution. {#s1d .explain}

::: html step1-1
pKaLab: pKa
ratioLab: [A⁻]/[HA] ratio
:::

::: strings
s1ro: pH {pH} · pKa {pka} · A⁻/HA = {ratio} · HA {ha}% / A⁻ {a}%
s1feedback: Misconception check: dilution changes HA and A⁻ together, so an unchanged ratio leaves pH nearly unchanged; it mainly changes how much outside acid/base the buffer can absorb.
:::

## The buffer region is flat, not frozen {#step2 h2=s2t}

::: strings
nav2: 2 Add acid/base
:::

STEP 2 · TITRATION CURVE {#s2k .step-kicker i18n=text}

Add strong acid or base along the x-axis and compare a 0.1 mol/L buffer with unbuffered water that starts at the same pH. The curves come from neutralization and equilibrium at each equivalent: a buffer delays the steep pH jump, but too much input still exhausts it. {#s2e .explain}

::: html step2-1
curveLabel: Buffer and water titration curves
acidLab: cumulative acid (mol/L)
baseLab: cumulative base (mol/L)
:::

::: strings
s2ro: base minus acid added {net} mol/L · buffer pH {buffer} · water pH {water}
s2feedback: Misconception check: a buffer does not lock pH forever; once HA or A⁻ is nearly exhausted, the curve leaves the buffer region and steepens.
:::

## Same ratio, higher concentration can take a bigger push {#step3 h2=s3t}

::: strings
nav3: 3 Capacity is inventory
:::

STEP 3 · BUFFER CAPACITY {#s3k .step-kicker i18n=text}

Move total concentration C. Every dot is a buffer with the same pKa and starting ratio, so all of them start at the same pH; the orange one is yours. A more concentrated buffer has more HA/A⁻ inventory, so the same push changes pH less. {#s3e .explain}

**Buffer capacity** can be measured as the moles of strong acid or base per litre that shift the pH by 1. Starting from a 1:1 ratio, A⁻ is 1/2 of the total; when the pH has dropped by 1 the ratio is 1:10 and A⁻ is only 1/11. The acid needed is therefore about 0.41 × C, and doubling the total concentration doubles the capacity. {#s3c .explain}

::: html step3-1
capacityLabel: Buffer-capacity comparison
concLab: total buffer concentration C (mol/L)
:::

::: strings
s3ro: C = {c} mol/L · pH after {dose} mol/L acid {pH} · initial pH {initial} · ΔpH {delta}
s3roBase: C = {c} mol/L · pH after {dose} mol/L base {pH} · initial pH {initial} · ΔpH {delta}
s3feedback: Misconception check: capacity is not the pH number; it is the inventory that keeps pH from moving when acid/base arrives.
:::

At which pH is a buffer strongest? {#s3h2 .sub tag=h3 i18n=text}

So far every buffer started at 1:1. Now change the ratio. The height of the curve is the **buffer index β**: how many moles of strong base per litre it would take to raise the pH by 1 if the titration curve of step 2 kept the slope it has at this pH. A flat titration curve means a large β. {#s3b .explain}

::: html step3-2
bxA: "Buffer index against pH, with the chosen buffer marked"
bxR: "starting ratio [A⁻]/[HA]"
bxC: "total concentration C (mol/L)"
:::

What to try: move the ratio away from 1 in both directions. The curve is highest at pH = pKa, and at a ratio of 10 or 0.1 only a third of that is left. Compare the acid and the base the buffer can take: each side has its own weak direction. Then set the ratio to 0.01 and lower C. The filled dot, the true pH, moves away from the hollow one, which marks the pH from the ratio formula, because H⁺ is no longer scarce beside A⁻. At low C the curve also climbs at the left edge: there the free H⁺ of the acid solution itself resists the change. {#s3bh .explain}

::: strings
bxP: "pKa"
bxT: "buffer index β (mol/L)"
bxRo: "Ratio {r}, C = {c} mol/L: true pH {ph}, ratio formula {hh}. β = {b} mol/L, {s}% of the value at pH = pKa. To move the pH down by 1 takes {a} mol/L of strong acid; to move it up by 1 takes {k} mol/L of strong base."
:::

## Separate three ideas and buffers make sense {#step4 h2=s4t}

::: strings
nav4: 4 Wrap-up
:::

STEP 4 · WRAP-UP {#s4k .step-kicker i18n=text}

The **ratio** sets current pH; **pKa** describes the acid identity; **total concentration** sets how much outside acid/base can be neutralized. Buffering is strongest near pH ≈ pKa, when both HA and A⁻ have useful inventory. Saliva contains buffers too; see [[why-teeth-decay#ch4|What Causes Cavities?, chapter 4]]. {#s4e .explain}

::: html step4-1
modelTitle: Model assumptions
modelBody: This lesson uses ideal concentrations and a fixed temperature of 25 °C. Step 1 uses the Henderson–Hasselbalch formula; once acid or base is added, pH comes from a full charge balance that includes the ionization of water. Activities and volume change are left out, and real titrations need both.
linkAcid: → Acid–base equilibrium: Ka, dilution, and common ion
linkEq: → Chemical equilibrium: the new balance after a push
:::

## Worked examples: make a buffer, then add acid {#step5 h2=s5t}

::: strings
nav5: 5 Examples
:::

STEP 5 · EXAMPLES {#s5k .step-kicker i18n=text}

0.10 mol/L acetic acid with 0.20 mol/L sodium acetate {#s5h1 .sub tag=h3 i18n=text}

::: html step5-1
ex1: "Acetic acid has pKa 4.76, so pH = 4.76 + log(0.20/0.10) = 4.76 + 0.30 = <b>5.06</b>."
ex2: "Add 0.01 mol of strong acid to 1 L: A⁻ becomes 0.19 mol and HA becomes 0.11 mol."
ex3: "The new pH is 4.76 + log(0.19/0.11) ≈ <b>5.00</b>, a drop of only 0.06."
:::

Which pair should you choose? Look at the pKa {#s5h2 .sub tag=h3 i18n=text}

A pair is useful over roughly **pKa ± 1**, which means ratios from 0.1 to 10. The pH you want should lie in that range, the closer to the pKa the better. {#s5r .explain}

::: html step5-2
pbH1: "Pair"
pbH2: "pKa (25 °C)"
pbH3: "Useful range"
pb1: "Acetic acid / acetate"
pb2: "Dihydrogen phosphate / hydrogen phosphate"
pb3: "Ammonium / ammonia"
:::

For a phosphate buffer at pH 7.40, the ratio is 10^(7.40 − 7.21) ≈ **1.5**: about 1.5 times as much HPO₄²⁻ as H₂PO₄⁻. That is the ideal, dilute result. Dissolved ions lower the effective pKa: from 7.20 at extreme dilution to about 6.8 when the phosphate totals 0.1 mol/L (<a class="xlink" href="https://www.chem.fsu.edu/chemlab/Mastering/PhosphateBuffers.htm" rel="noopener">Florida State University table</a>, calculated from Green's 1933 measurements). At 6.8 the same pH needs a ratio of about 4, so choose the pKa for your concentration and check the finished buffer with a pH meter. {#s5p .explain}

Why is the pH of blood 7.4? {#s5h3 .sub tag=h3 i18n=text}

::: html step5-3
ex4: "Blood is buffered by dissolved CO₂ (carbonic acid) and bicarbonate, HCO₃⁻, with an apparent pKa of about 6.1 at body temperature."
ex5: "Normal arterial plasma holds about 1.2 mmol/L of dissolved CO₂ and 24 mmol/L of HCO₃⁻ (reference range about 22–28), a ratio of 20. <a class=\"xlink\" href=\"https://acutecaretesting.org/en/articles/parameters-that-reflect-the-carbon-dioxide-content-of-blood\" rel=\"noopener\">Source: Higgins, 2008</a>."
ex6: "pH = 6.1 + log 20 ≈ <b>7.40</b>. The ratio is far from 1, yet this buffer works well because the lungs breathe out extra CO₂ and the kidneys adjust HCO₃⁻. The beakers on this page have no such supply."
:::

## Common questions about buffer solutions {#step6 h2=s6t}

::: strings
nav6: 6 Q&A
:::

STEP 6 · QUESTIONS {#s6k .step-kicker i18n=text}

Does adding water change the pH of a buffer? {#fq1 .sub tag=h3 i18n=text}

Hardly, because the ratio stays the same. Dilute a 1:1 acetate buffer from 0.1 to 0.001 mol/L and the pH only goes from 4.76 to about 4.79; at 0.0001 mol/L it is about 4.96. The capacity, however, falls with the concentration: at one tenth of the concentration, about one tenth of the acid or base is enough to shift the pH by 1. (Below about 0.001 mol/L this simple rule fails, because the free H⁺ itself is no longer negligible.) {#fa1 .explain}

When is the Henderson–Hasselbalch equation inaccurate? {#fq2 .sub tag=h3 i18n=text}

When HA or A⁻ is so scarce that it is comparable to the H⁺ or OH⁻ in the solution. For an acetate buffer with a total of 0.1 mol/L and a ratio of 0.01, the formula gives 2.76, while the full charge balance gives about 3.05. {#fa2 .explain}

Does a buffer resist acid and base equally well? {#fq3 .sub tag=h3 i18n=text}

Only near a 1:1 ratio. At a ratio of 10 there is plenty of A⁻ and little HA: lowering the pH by 1 still takes about 0.41 × C of strong acid, but raising it by 1 takes only about 0.08 × C of strong base. If you only need protection against acid, starting on the A⁻ side is a good choice; if either may come, 1:1 is the safe one. {#fa3 .explain}

Can hydrochloric acid and sodium chloride make a buffer? {#fq4 .sub tag=h3 i18n=text}

No. Hydrochloric acid is a strong acid: it splits completely in water, and chloride has almost no tendency to take H⁺ back. A buffer needs a weak acid with its conjugate base, or a weak base with its conjugate acid. {#fa4 .explain}

How is a buffer related to a titration curve? {#fq5 .sub tag=h3 i18n=text}

When a weak acid is titrated with a strong base, the curve has a gentle stretch in the middle. That is the buffer region, and halfway along it HA and A⁻ are equal, so pH = pKa. [[titration-curves#step2|Titration curves]] shows it. {#fa5 .explain}
