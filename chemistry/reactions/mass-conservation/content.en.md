---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Mass conservation steps"
pageTitle: "The Law of Conservation of Mass"
tagline: "Wood burns down to a little ash, yet a magnesium ribbon gets heavier. Is mass really conserved? Place a bet, take the reactions apart atom by atom, then settle the account on a balance: every change in the reading can be traced to a gas coming or going."
foot: "Conservation of Mass · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Law of Conservation of Mass: Definition, Examples and Math"
category: "Chemistry"
stage: "Junior High"
langLabel: "Language"
c0scene: "Stoppered flask · progress {p}%"
c0bar: "Inside the flask (g)"
c1top: "Before: {eq}"
c1bot: "After: {eq}"
elH: "Hydrogen H"
elC: "Carbon C"
elO: "Oxygen O"
elMg: "Magnesium Mg"
elCl: "Chlorine Cl"
elCa: "Calcium Ca"
row: "{el}: {l} before, {r} after{mark}"
coef: "Coefficient of {sp}"
c2bars: "Atoms of each element (first bar = before, second = after)"
c2beam: "Balance: total mass of each side (relative)"
panL: "Before {m}"
panR: "After {m}"
vBalanced: "Every kind of atom matches → balanced, and the balance is level."
vMassOnly: "The balance is level, yet the atoms do not match element by element ({bad}) — equal mass does not prove the equation is balanced."
vNot: "The counts differ for {bad} → not balanced, and the balance tips."
c3scene: "{mode} · progress {p}%"
c3plot: "Balance reading (g) against reaction progress"
modeSealed: "Sealed"
modeOpen: "Open"
c4scene: "Crucible + magnesium · progress {p}%"
c4plot: "Mass (g) against reaction progress"
:::

## What is the law of conservation of mass? {#step0 h2=h0t pre=1}

::: strings
nav0: "The law"
:::

::: html step0-1
k0: "The law"
:::

**The law of conservation of mass:** in a chemical reaction, the total mass of the substances that react equals the total mass of the substances formed. The reason is that atoms are neither created nor destroyed in a chemical change; they are only rearranged (<a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/2-1-early-ideas-in-atomic-theory" rel="noopener">OpenStax</a>). {#x0p1 .explain}

**Example:** 4 g of hydrogen and 32 g of oxygen react completely to give 4 + 32 = **36 g** of water. The two sides agree only if you count every substance, gases included. {#x0p2 .explain}

A stoppered flask: place a bet, then weigh {#x0h3 .sub tag=h3 i18n=text}

The flask with its stopper weighs 150 g. Inside are 10 g of marble chips (mostly calcium carbonate, CaCO₃; treated here as pure) and 100 g of dilute hydrochloric acid (7.3 g of it hydrogen chloride, HCl, the rest water). When they meet, carbon dioxide (CO₂) fizzes out and calcium chloride (CaCl₂) and water form. The flask stays stoppered: nothing gets in, nothing gets out. **Reaction progress** is the fraction of the calcium carbonate used up: 0% means not started, 100% means all gone. The picture shows the flask on a balance; next to it, the “inside the flask” bar gives each substance’s mass as a coloured block, in grams (g). Place your bet, then drag the slider or press “Start the reaction”. {#s0e .explain}

::: html step0-2
betPrompt: "Your bet: after the reaction, the balance reading will —"
betUp: "go up"
betDown: "go down"
betSame: "stay the same"
betBtn: "Place bet"
s0t: "Marble and acid react inside a stoppered flask. Once the fizzing stops, does the reading change?"
lgCaCO3: "Calcium carbonate CaCO₃"
lgHCl: "Hydrogen chloride HCl (dissolved)"
lgWater: "Water H₂O"
lgCaCl2: "Calcium chloride CaCl₂"
lgCO2: "Carbon dioxide CO₂"
progress: "Reaction progress"
run: "Start the reaction"
reset: "Back to 0%"
:::

What to watch: drag the progress slider and keep an eye on two things — the colours inside the bar swap over (grey calcium carbonate shrinks, green calcium chloride and cyan carbon dioxide grow) while the bar’s total height stays put; and the balance reading does not move. {#s0hint .hint i18n=text}

::: strings
betDone: "Bet placed: {bet}. Now run the reaction."
betPick: "Pick an answer first."
betNone: "no bet yet"
s0readout: "Progress {p}%: calcium carbonate {caco3} g, hydrogen chloride {hcl} g, water {water} g, calcium chloride {cacl2} g, carbon dioxide {co2} g — {sum} g in all; with the 150 g flask the balance reads {reading} g (it started at {r0} g)."
s0verdict: "You bet “{bet}”. The sealed flask reads {r0} g from start to finish: no change. The calcium carbonate and hydrogen chloride are gone and calcium chloride, water and carbon dioxide have appeared — the substances changed, the total mass did not. Why? The next section takes the reaction apart into atoms."
:::

## Why is mass conserved? Count the atoms {#step1 h2=h1t pre=1}

::: strings
nav1: "Count atoms"
:::

::: html step1-1
k1: "Count atoms"
:::

In a reaction **the kinds of atom, the number of each and the mass of each stay the same**. What changes is how they are joined, so the substances change. The number of molecules can change too: 2 H₂ and 1 O₂ are 3 molecules, but they form only 2 H₂O. {#x1p1 .explain}

Substances are made of particles such as **molecules**, and molecules are made of **atoms**. A **chemical equation** puts the reactants on the left and the products on the right; the number in front of a formula is its **coefficient** — how many molecules — and a small number at the bottom right of an element tells how many of that atom one molecule holds ([[molecules-atoms#step0|Molecules & atoms: how to read a formula]]). The top row shows the molecules before the reaction, the bottom row the molecules after; each ball is one atom, coloured by element, and a cluster of touching balls is one molecule. Drag “regrouping” and follow each atom from the top row to its place in the bottom row. {#s1e .explain}

::: html step1-2
rxHydrogen: "Hydrogen burns"
rxCarbon: "Carbon burns"
rxMethane: "Methane burns"
rxMarble: "Marble + acid"
s1t: "The substances before and after are completely different. What about the atoms?"
regroup: "Regrouping"
play1: "Play the regrouping"
:::

What to watch: pick “Hydrogen burns” and drag from 0 to 100%. Two hydrogen molecules and one oxygen molecule come apart, and the 4 hydrogen atoms and 2 oxygen atoms regroup as 2 water molecules. Then switch to “Marble + acid” and follow the calcium atom and the two chlorine atoms to the molecule they end up in. {#s1hint .hint i18n=text}

::: strings
s1readout: "{eq}: {rows}. The molecules break up and the atoms change partners, but the count of every kind of atom comes out exactly the same."
:::

## If both sides weigh the same, is the equation balanced? {#step2 h2=h2t pre=1}

::: strings
nav2: "Balancing"
:::

::: html step2-1
k2: "Balancing"
:::

Not necessarily. If every kind of atom matches, the masses must match. The reverse can fail: the masses can agree while the atoms do not, so you balance an equation by counting atoms. {#x2p1 .explain}

Every kind of atom has a fixed mass; school chemistry compares them with **relative atomic masses**: H 1, C 12, O 16 (ratios, so no unit). A molecule’s relative mass is the sum over its atoms — H₂O = 2 × 1 + 16 = 18. The total mass of one side of an equation is each coefficient times that molecule’s relative mass, added up. Choosing coefficients so that every kind of atom matches on both sides is called **balancing** the equation ([[equation-balancing#step1|Balancing equations: where to start]]). The upper chart counts each kind of atom, with two bars per element — the first before, the second after; the lower picture is a balance carrying each side’s total mass, and the heavier side sinks. {#s2e .explain}

::: html step2-2
s2t: "If both sides have the same atoms, must the masses match? And the other way round?"
lgBefore: "Before"
lgAfter: "After"
:::

What to watch: choose “Hydrogen burns” and start at 1, 1, 1. First set water to 2 so the oxygen matches (now hydrogen is off); then set hydrogen to 2 and watch the balance level out. Then switch to “Methane burns” and try 3, 1, 1, 2: the balance is level, yet carbon is 3 against 1. Matching atoms guarantee matching mass, but not the other way round — so balance an equation by counting atoms, not by weighing. {#s2hint .hint i18n=text}

::: strings
s2readout: "{eq}: {rows}; total mass: {mL} before, {mR} after. {verdict}"
:::

## How do you calculate with conservation of mass? {#step6 h2=h6t pre=1}

::: strings
nav6: "Calculate"
:::

::: html step6-1
k6: "Calculate"
:::

The reactants and the products have the same total mass, so take the known masses away from that total and what is left is the unknown one. This assumes nothing is left over and no gas has been missed. {#x6p1 .explain}

::: html step6-2
x6l2i0: "<strong>Oxygen used:</strong> 11.2 g of iron turns completely into iron oxide, Fe₂O₃, with a mass of 16.0 g. Oxygen = 16.0 − 11.2 = <strong>4.8 g</strong>."
x6l2i1: "<strong>Gas that escaped:</strong> 10 g of calcium carbonate reacts exactly with 100 g of dilute acid and leaves 105.6 g of solution. Carbon dioxide = 10 + 100 − 105.6 = <strong>4.4 g</strong>."
x6l2i2: "<strong>Only one mass known? Use the mass ratio from the equation:</strong> CaCO₃ : CO₂ = 100 : 44, so 25 g of calcium carbonate gives 25 × 44 ÷ 100 = <strong>11 g</strong> of carbon dioxide."
:::

Both sides of six reactions, weighed {#x6h3 .sub tag=h3 i18n=text}

::: html step6-3
x6t4r0a: "Reaction"
x6t4r0b: "Reactants"
x6t4r0c: "Products"
x6t4r0d: "Total"
:::

Each number is a coefficient times the relative mass, in the order of the equation (H 1, C 12, O 16, Mg 24, Cl 35.5, Ca 40, Fe 56). Read them as grams or any other unit of mass. For where the coefficients come from, see [[equation-balancing#step1|how to balance chemical equations]]. {#x6p5 .explain}

## Why does an open container get lighter? {#step3 h2=h3t pre=1}

::: strings
nav3: "Lighter"
:::

::: html step3-1
k3: "Lighter"
:::

Because gas made in the reaction leaves, and the balance no longer carries it. No mass has vanished: **what stays + what left = what you started with**. Wood, paper and candles get lighter for the same reason: the carbon dioxide and water vapour they make drift off into the air. {#x3p1 .explain}

This is <a href="#step0">the first experiment</a> again: the same 10 g of marble and 100 g of dilute acid in a 150 g container — this time without a stopper. Model assumption: every bit of carbon dioxide leaves the moment it forms, and everything else stays in the cup (in a real experiment a little CO₂ stays dissolved and a little water evaporates). The lower chart (beside the scene on wide screens) plots the balance reading in grams against reaction progress; the sealed and open runs each leave their own trace. {#s3e .explain}

::: html step3-2
sealed: "Sealed (stoppered)"
open: "Open (no stopper)"
s3t: "Run the same reaction in an open beaker and the reading drops. Where does the missing mass go?"
lgSealed: "Sealed run"
lgOpen: "Open run"
:::

What to watch: choose “Sealed” and press “Start the reaction” — it leaves a flat line. Then choose “Open” and press it again: the new trace heads down. At 100%, compare the two lines: they differ by 4.4 g, exactly the mass of carbon dioxide produced. {#s3hint .hint i18n=text}

::: strings
s3readoutOpen: "Open, progress {p}%: the balance reads {r} g, {drop} g below the start; the carbon dioxide made so far is exactly {co2} g, and all of it has flown off. Ledger: {r} + {co2} = {r0} g."
s3readoutSealed: "Sealed, progress {p}%: the balance reads {r} g, unchanged; the {co2} g of carbon dioxide made so far is still in the flask."
:::

## Why do burning magnesium and rusting iron get heavier? {#step4 h2=h4t pre=1}

::: strings
nav4: "Heavier"
:::

::: html step4-1
k4: "Heavier"
:::

Because oxygen from the air joins the solid. The gain equals the oxygen taken in: 2.4 g of magnesium combines with 1.6 g of oxygen to give 4.0 g of magnesium oxide. Rusting iron does the same, much more slowly. It also needs water, so real rust contains water as well. Rust takes up more room than iron and can split concrete; see [[why-concrete-hardens#ch8|Why Does Concrete Harden?, chapter 8]]. {#x4p1 .explain}

A 2.4 g ribbon of magnesium sits in a 20 g crucible and is lit in air: 2Mg + O₂ → 2MgO, giving white magnesium oxide. The oxygen that reacts comes from the air and was never on the balance. Model assumption: all the magnesium oxide stays in the crucible (in a real experiment some escapes as white smoke, so the result can even read low). The lower chart (beside the scene on wide screens) plots mass in grams against reaction progress — the fraction of magnesium burnt: the orange line is the solid in the crucible, the dashed cyan line is “solid + the oxygen still in the air that is about to react”. {#s4e .explain}

::: html step4-2
s4t: "A magnesium ribbon burns in air to a white powder. Why is it heavier afterwards?"
lgSolid: "Solid in the crucible"
lgLedger: "Solid + oxygen yet to react"
lgOxygen: "Oxygen taken in from the air"
burn: "Light the ribbon"
:::

What to watch: press “Light the ribbon”. The orange line climbs from 2.4 g while the dashed cyan line stays level at 4 g; the gap between them is the oxygen that has not come in yet, and it closes when the burning ends. {#s4hint .hint i18n=text}

::: strings
s4readout: "Progress {p}%: solid {solid} g (magnesium {mg} g + magnesium oxide {mgo} g); oxygen taken in from the air {o2} g; balance reading {reading} g. Ledger: {solid} − {o2} = {mg0} g, exactly the magnesium you started with."
s4bet: "Back to your first bet: you said “{bet}”. Three set-ups, three answers — sealed flask: unchanged ({r0} g); open cup: {drop} g lighter (the carbon dioxide left); magnesium: {gain} g heavier (oxygen came in). Not one atom was created or lost; all that changed was which substances the balance was weighing."
:::

## Common questions about conservation of mass {#step7 h2=h7t pre=1}

::: strings
nav7: "Q&A"
:::

::: html step7-1
k7: "Questions"
:::

Who discovered the law of conservation of mass? {#x7h1 .sub tag=h3 i18n=text}

It is usually credited to the French chemist Antoine Lavoisier. In the 1770s his careful weighing showed that burning means combining with oxygen, and he made the law widely known. Mikhail Lomonosov in Russia had stated it in 1756 (<a class="xlink" href="https://en.wikipedia.org/wiki/Conservation_of_mass" rel="noopener">Wikipedia</a>). {#x7p2 .explain}

Is mass conserved when ice melts or water evaporates? {#x7h3 .sub tag=h3 i18n=text}

Yes. The law covers physical changes too (<a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/1-2-phases-and-classification-of-matter" rel="noopener">OpenStax</a>): 100 g of ice melts into 100 g of water. A drying cup gets lighter because the vapour leaves it. {#x7p4 .explain}

Are volume and the number of molecules conserved too? {#x7h5 .sub tag=h3 i18n=text}

Not in general. Two volumes of hydrogen and one of oxygen give only two volumes of steam at the same temperature and pressure, and three molecules become two. What is conserved is the total mass and the number of each kind of atom. {#x7p6 .explain}

If a balloon catches the gas, does the reading stay exactly the same? {#x7h7 .sub tag=h3 i18n=text}

The mass is all there, but the balance reads low, because the swelling balloon gets [[buoyancy-archimedes|buoyancy]] from the air. The 4.4 g of carbon dioxide in the experiment above fills about 2.4 L at 20 °C and pushes aside about 2.9 g of air, so the reading drops by about 2.9 g. A rigid sealed flask keeps the reading steady, but only with small amounts: 4.4 g of the gas squeezed into the space above the liquid would reach several times normal air pressure and could blow out the stopper or burst the glass. The stoppered flask on this page is a thought experiment, not a recipe. {#x7p8 .explain}

Does E = mc² break the law? {#x7h9 .sub tag=h3 i18n=text}

Strictly, a reaction that gives off energy loses a tiny bit of mass, but in chemistry it is far too small to weigh. Making 18 g of water releases about 286 kJ, which corresponds to 286,000 ÷ (3 × 10⁸)² ≈ 3 × 10⁻¹² kg, about three billionths of a gram. Nuclear reactions release far more energy, and there the change cannot be ignored; see [[why-fusion-is-hard|why fusion is hard]]. {#x7p10 .explain}

## Summary: atoms only change partners {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s5fin: "A chemical reaction only makes atoms <strong>change partners</strong>: the number of each kind of atom stays the same and each atom keeps its mass, so the total mass of the substances that react equals the total mass of the substances formed — the <strong>law of conservation of mass</strong>. If the reading on a balance changes, something must have crossed onto or off the balance: gas leaving an open cup, or oxygen joining from the air in a fire."
formula: "every element matches ⇒ both sides weigh the same (not the reverse)\nopen-cup reading + gas that escaped = original total"
boundary: "Where this model stops: masses use relative atomic masses in ideal proportions, and assume the reaction goes to completion and the gas leaves or enters in full. Real experiments have errors — a little CO₂ stays dissolved, water evaporates, burning magnesium gives off white smoke, and a balloon on the flask lowers the reading through the air’s buoyancy. Conservation of mass is an account kept in atoms; it does not promise the balance never wavers by a division. Calcium carbonate and calcium chloride are made of ions; each is drawn as one formula’s worth of balls."
linksTitle: "Where to next"
lk1: "→ Molecules & atoms: when molecules regroup, can atoms appear or vanish?"
lk2: "→ Balancing equations: why an equation has to balance"
lk3: "→ Atomic structure: the proton count decides which element an atom is"
lk4: "→ Fire triangle: cover a candle and the flame dies when there is too little oxygen"
:::
