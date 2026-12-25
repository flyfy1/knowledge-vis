---
lang: en
title: Which Way a Reaction Goes, and How Far · A Hands-on Essay
desc: Ice melts by itself and iron rusts by itself, yet nitrogen and hydrogen need heat and pressure to become ammonia. What decides whether a reaction goes, and how far? This essay starts from counting arrangements: entropy, the Boltzmann factor, Gibbs free energy, chemical potential, the equilibrium constant, why a catalyst does not move the end point, why carbon smelts iron but not aluminium, why an ammonia converter is hot and pressurised, and how far green ammonia, water electrolysis and direct air capture are from their thermodynamic minimum. Twelve hands-on models, with data from the NIST thermochemical tables.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.K: {v} K
u.C: {v} °C
u.KC: {k} K ({c} °C)
u.bar: {v} bar
u.kJ: {v} kJ/mol
u.JK: {v} J/(mol·K)
u.V: {v} V
u.eV: {v} eV
u.meV: {v} meV
u.x: {v} times
u.ppm: {v} ppm
u.kWhkg: {v} kWh/kg
u.kWht: {v} kWh/t
u.GJt: {v} GJ/t
u.ps: {v} times per second
u.us: {v} µs
u.ms: {v} ms
u.s: {v} s
u.min: {v} min
u.h: {v} h
u.d: {v} d
u.y: {v} y
u.none: sign unchanged
u.p10: 10<sup>{v}</sup>
:::

# Which Way a Reaction Goes, and How Far {#hero}

::: strings
kicker: Chemistry · Thermodynamics · a long essay to work through by hand
:::

Ice melts on its own, iron rusts on its own, yet nitrogen and hydrogen need high heat and pressure before they become ammonia.<br>Who decides whether a reaction happens, and how far it gets? {.sub}

Leave a block of ice on the table and it melts by itself; leave water on the table and it does not freeze by itself. Iron left in the air rusts, and the rust does not turn back into iron by itself. The air is full of nitrogen, but turning it into fertiliser takes a hot, pressurised factory. This essay asks only one question: **what decides whether a reaction happens on its own, how far it goes, and how fast?** The answer has three parts, and the ladder is built one rung at a time. First, counting arrangements gives entropy (chapters 1–3). Then entropy is turned into a quantity that needs only the reacting system itself, the Gibbs free energy, and its share per substance, the chemical potential (chapters 4–6). Next, "how fast" is taken on its own (chapter 7). Finally, all of this is used to look at iron smelting, batteries, ammonia synthesis, phase separation in materials, and today's green ammonia, water electrolysis and carbon capture from air (chapters 8–11). {.lead}

You need little background: how to use [[exponents-logarithms#step2|exponentials and logarithms]], and what temperature, pressure and the mole are. Related pages on this site are [[chemical-equilibrium#step0|Chemical Equilibrium]], [[activation-energy]], [[reaction-rates]], [[electrochemistry]] and [[thermodynamics]]. This essay does not repeat them; it spells out the thread that runs underneath all of them. Each model is a scaled-down version of something real: the formulas are the textbook ones, and the data are measured values from the NIST tables. This essay was written by AI; the last paragraph of each chapter says what the model leaves out. {.note}

## Energy is not the judge {#ch1}

::: strings
toc: Energy is not the judge
:::

Whether a process happens on its own depends not on whether it releases or absorbs heat, but on whether the entropy of the system and its surroundings, added together, increases. {.law}

Many people learn chemistry with the impression that things always move toward lower energy, so exothermic reactions happen and endothermic ones do not. The instant cold pack used for sports injuries overturns that. Squeeze the inner water pouch, and the ammonium nitrate dissolves in the water and the bag turns cold at once. This dissolution draws heat from its surroundings, yet it happens as soon as you squeeze. Ice melting on a table is the same: each mole of ice takes {=ch1.iceH} kJ of heat from its surroundings, and it melts anyway.

Energy is of course conserved, but conservation says only that the total stays the same, not which way things go. The quantity that sets the direction is another one: **entropy**. The next chapter explains what it really is; for now, treat it as an account book. The second law of thermodynamics says that a process happens on its own if and only if the entropy of the system and its surroundings, added together, increases.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 1. The entropy ledger has two entries, one for the system and one for the surroundings. The surroundings are a large heat reservoir at temperature T; when it gives up heat q, its entropy falls by q/T (schematic, not to scale).
aria: Schematic: the system sits inside a large heat reservoir that is the surroundings; heat flows from the surroundings into the system; the system's entropy change is ΔS, the surroundings' entropy change is minus ΔH over T, and their sum is the total entropy change
surr: Surroundings: large reservoir at T
sys: System
sysS: ΔS (system)
heat: Heat q = ΔH
surrS: ΔS (surroundings) = −ΔH / T
surrWhy: Giving up heat lowers entropy
total: ΔS (total) = ΔS (system) − ΔH / T
:::

When ice melts, water molecules go from neat rows to wandering everywhere, so the system's entropy rises by {=ch1.iceS} J/K per mole. At the same time the surroundings supply {=ch1.iceH} kJ of heat, so their entropy falls by that heat divided by the temperature. The key is the division by temperature: the same amount of heat taken from a cold surrounding costs it more entropy than taken from a warm one. So at a higher temperature the surroundings pay less, and the system's side of the account wins.

::: lab ch1-model
model.title: Keep the entropy account: one line for the system, one for the surroundings
model.how: Pick an endothermic process and drag the temperature. The gold line is the system's entropy change (it does not vary with temperature); the cyan line is the surroundings' entropy change (−ΔH/T, more negative the colder it is); the green line is their sum. Wherever the green line crosses zero, the process can just happen.
ctl.p: Process
p.ice: Ice melting
p.vap: Water evaporating to 1 bar steam
p.lime: Limestone decomposition
ctl.t: Temperature
cv.aria: Chart of the entropy changes of the system, the surroundings and the total against temperature, with the current temperature marked
cv.x: Temperature (K) →
cv.y: Entropy change J/(mol·K)
cv.zero: 0
lg.sys: System entropy change
lg.surr: Surroundings entropy change
lg.tot: Total entropy change
read.t: Temperature
read.sys: System
read.surr: Surroundings
read.tot: Total
say.goes: At {T}, the system gains {sys} while the surroundings lose {surr}; the total, <em>{tot}</em>, is positive, so this process happens on its own even though it absorbs heat.
say.stays: At {T}, the system gains {sys} but the surroundings lose {surr}; the total, <em>{tot}</em>, is negative, so this process does not happen on its own and the reverse one does.
say.even: At {T}, the two entries nearly balance. This is the dividing point ({Tx}), where neither direction has the upper hand.
:::

Drag the ice temperature to −10 °C: the surroundings lose {=ch1.iceSurrCold} J/K, more than the {=ch1.iceS} gained by the system, so the total is {=ch1.iceTotCold}; the ice does not melt, and water would freeze instead. Drag it to +10 °C: the surroundings lose only {=ch1.iceSurrWarm}, the total is +{=ch1.iceTotWarm}, and the ice melts. The temperature at which the two entries balance is the melting point, 273.15 K. Switch to limestone (CaCO<sub>3</sub> → CaO + CO<sub>2</sub>): it absorbs far more heat and only flips at about {=ch1.limeT} K, which is why lime and cement are made in a kiln.

**Where these numbers come from.** Add 273.15 to a Celsius temperature and you have the absolute temperature, in kelvin (K). −10 °C is 263.15 K: the surroundings lose "heat ÷ temperature" = 6010 joules ÷ 263.15 K ≈ 22.8 J/K, the system gains only 22.0, and the total is −0.8. +10 °C is 283.15 K: 6010 ÷ 283.15 ≈ 21.2, and the total is +0.8. J/K, "joules per kelvin", is the unit of entropy. In the model, ΔH ("delta H") is the heat the system takes from its surroundings and ΔS is the system's change of entropy. Limestone takes 179.17 kJ of heat per mole and gains 160.185 J/K, so its two entries balance at 179,170 ÷ 160.185 ≈ 1,119 K. {#ch1.k1 .work}

Why exothermic processes often happen is clear now too: they hand heat to the surroundings, which raises the surroundings' entropy. Releasing heat is one way to increase the total entropy, not the only way.

This model treats ΔH and ΔS as constants taken from table values at 298 K (for ice, at its melting point). So the calculated dividing point for evaporating water is {=ch1.vapT} K, not the measured 373.15 K; for limestone the calculation gives {=ch1.limeC} °C, while the industrial decomposition temperature is around 900 °C. The gap comes from heat capacity, which chapter 9 adds back. For how limestone becomes cement after it breaks down in a kiln, see [[why-concrete-hardens#ch2|Why Does Concrete Harden?, chapter 2]]. {.take}

## Entropy is counting arrangements {#ch2}

::: strings
toc: Entropy is counting arrangements
:::

Entropy is the logarithm of the number of arrangements: S = k ln W. Systems always move toward the state with the most arrangements, for one reason: that state takes up almost all the possibilities. {.law}

Toss four balls at random into a box with a dashed line down the middle. All four on the left: 1 way. Three on the left and one on the right: 4 ways (which ball is on the right). Two on each side: 6 ways. In total there are 16 ways to toss them, each equally likely. So the chance of seeing an even split is 6/16, and the chance of seeing all four on the left is 1/16. No force pushes the balls toward an even split; an even split just has more arrangements. Counting these arrangements uses [[counting-permutations#step3|permutations and combinations]]; the phrase "each equally likely" turns counting into [[probability-frequency#step0|probability]]; and with more balls the distribution narrows into the bell curve of [[binomial-normal#step3|the binomial becoming normal]].

::: diagram dg-count keys=dg.count
cap: Figure 2. The {=ch2.w4} arrangements of four balls across two halves, grouped into five by how many are on the left. Bar heights are drawn to the number of arrangements.
aria: Schematic: four balls split between the left and right halves of a box; the number of arrangements with 0 to 4 balls on the left is 1, 4, 6, 4 and 1
top: Left : right
bottom: Arrangements W per group
:::

With four balls the difference is only a factor of six. With 100 balls, the chance of "all on the left" is {=ch2.p100}; with one mole of gas molecules the number is too small to write down. So when you open a bottle of perfume, the scent spreads through the room and does not gather itself back into the bottle. Going back violates no law of mechanics; it simply has too few arrangements, and you would wait longer than the age of the universe.

Boltzmann wrote this as a formula: **S = k ln W**. W is the number of arrangements, and k is Boltzmann's constant. The logarithm is there because when two systems are put together their arrangements multiply, while we want their entropies to add. If one mole each of two gases are mixed, each molecule now has twice as many places to be, and the entropy rises by 2R ln 2, which is R ln 2 = {=ch2.rln2} J/K per mole of gas. This is the **entropy of mixing**, which chapter 5 needs.

{.work}
- **Symbol by symbol.** S is the entropy. ln is the natural logarithm; it asks "e (about 2.718) to what power gives this number?" k = 1.381×10⁻²³ J/K, a tiny number because it is counted per molecule. Multiply it by the 6.022×10²³ molecules in a mole and it becomes the gas constant R = 8.314 J/(mol·K). k and R are the same yardstick, one for a single molecule, one for a mole. {#ch2.k1}
- **Worked for four balls.** All on the left: W = 1, ln 1 = 0, entropy 0. Two on each side: W = 6, ln 6 ≈ 1.792, S ≈ 2.47×10⁻²³ J/K. Now put a second box of balls beside the first: together they have 6 × 6 = 36 arrangements, and ln 36 ≈ 3.584, exactly twice 1.792. Arrangements multiply, entropies add; that is what the logarithm is for. {#ch2.k2}
- **R ln 2 comes about the same way.** Twice as many places for each molecule multiplies the arrangements by 2; for a mole of molecules that is 6.022×10²³ factors of 2. The logarithm turns the multiplication into a sum, 6.022×10²³ × ln 2, and multiplying by k gives R ln 2 = 8.314 × 0.693 ≈ 5.76 J/K. {#ch2.k3}

Energy can also be counted as arrangements. Treat a solid as a row of tiny springs, with energy coming in packets (quanta) and any packet able to sit on any spring. Sharing q packets among N springs can be done in (q + N − 1)! / [q! (N − 1)!] ways: three springs sharing three packets give {=ch2.w33} arrangements. This model is called the **Einstein solid**. Put two such solids next to each other, let energy pass back and forth, and see what happens.

The exclamation mark reads "factorial": multiply all the way down to 1, so 5! = 5 × 4 × 3 × 2 × 1 = 120. You can draw where the formula comes from. Make the 3 packets 3 dots and put 2 dividers between the 3 springs, 5 places in a row; the number of arrangements is the number of ways to choose which 3 of the 5 places hold dots. Put in the numbers: 5! ÷ (3! × 2!) = 120 ÷ (6 × 2) = 10. {#ch2.k4 .work}

::: lab ch2-model
model.title: Two solids share a pile of energy
model.how: A has N<sub>A</sub> oscillators and B has N<sub>B</sub>; there are q packets of energy in total, all of them in A at the start. At each step the model picks two oscillators at random and moves one packet from one to the other, favouring neither side. The cyan curve is the probability computed from the arrangement counts; the gold line is where the simulation is now.
ctl.a: Oscillators in A
ctl.b: Oscillators in B
ctl.q: Energy packets
ctl.go: Restart
cv.aria: Chart of the probability distribution of the number of energy packets in A, with the simulation's current position
cv.x: Energy packets in A →
cv.y: Probability
cv.now: Now
read.w: Total arrangements
read.mode: Most likely: A holds
read.now: Simulation now: A holds
read.all: Chance that all the energy returns to A
say.run: Energy is flowing from A to B: A still holds {now} packets, and the most likely number is {mode}. Nothing is pushing it; there are simply many more arrangements with less energy in A.
say.eq: A holds {now} packets, wobbling around the most likely {mode} (a normal wobble of about ±{sd}). The energy per oscillator on average is about the same on both sides, which is equal temperature. The chance that all the energy happens to return to A is {all}.
:::

However you set it, the energy ends up near "the same average on each oscillator". This is heat flowing from hot to cold, and it is also the definition of temperature: two systems exchange energy until moving one more packet changes the arrangement count by the same fraction on either side. In formula, 1/T = dS/dE: something at a lower temperature gains a lot of entropy from one packet of energy. More oscillators make the peak narrower and the chance of straying from it smaller; with the default settings, the chance that all the energy returns to A is {=ch2.pAll}.

**1/T = dS/dE as a sentence:** dE is a little extra energy, dS the little extra entropy it brings, and their quotient is "how much the entropy rises per joule". At 300 K it rises by 1 ÷ 300 ≈ 0.00333 J/K per joule; at 400 K by only 1 ÷ 400 = 0.00250 J/K. Let 1 joule flow from a 400 K side to a 300 K side: one side loses 0.00250, the other gains 0.00333, and the total rises by 0.00083 J/K. Flowing the other way, the total would have to fall, so heat goes only toward the colder side. That is what the temperature in the denominator says. {#ch2.k5 .work}

The [[entropy#step2|information entropy]] on this site is the entropy of information theory, the "average surprise". The two share one mathematics: both are −Σ p ln p, which reduces to ln W when every arrangement is equally likely, and both take the logarithm of a count. The difference is that the entropy here is multiplied by k, has units, and is tied to energy and temperature, so heat can be converted into it; information entropy is a pure number measuring uncertainty about a message. [[entropy#step5|Cross-entropy]] is also this logarithm, and measures the extra cost of guessing with the wrong probabilities. [[thermodynamics#step3|The efficiency limit in the thermodynamics lesson]] and the [[carnot-cycle#step4|Carnot cycle]] treat the second law from the viewpoint of heat engines. Entropy from counting can also pull directly: when a rubber band is stretched, the polymer chains have fewer arrangements, and it springs back when released; see [[why-atoms-stick-together#ch8|polymer chains and entropic elasticity]].

In this model every oscillator's energy packet has the same size, and packets move from one oscillator to another at random. Real solids have many vibration frequencies, but the logic of counting arrangements is the same. {.take}

## The cost of borrowing energy from the surroundings: the Boltzmann factor {#ch3}

::: strings
toc: The Boltzmann factor
:::

When a small system borrows energy ε from surroundings at temperature T, the surroundings' arrangement count is multiplied by e<sup>−ε/kT</sup>. So the chance of being in a high-energy state is this factor. {.law}

The air on a mountain top is thinner than at its foot. Air molecules need energy to climb, and that energy has to be borrowed from the thermal motion of the surroundings. Fewer molecules can afford to borrow it, so fewer are up high. How many fewer? For each equal height step, the fraction lost is fixed. This "fixed fraction" is not special to air; it comes from the counting of the previous chapter.

::: diagram dg-bath keys=dg.bath
cap: Figure 3. The small system has only a few energy levels; the surroundings are a very large heat reservoir. When the small system steps up one level, the reservoir gives up one packet of energy and its arrangement count falls. The fraction it falls by is the relative chance of the small system being on the upper level (schematic).
aria: Schematic: on the left, a small system with three energy levels; on the right, a large reservoir; energy ε flows from the reservoir to the small system, and the reservoir's arrangement count is multiplied by e to the power minus ε over kT
sys: Small system
bath: Reservoir: many oscillators
less: One packet fewer, so fewer arrangements
take: Borrow ε
factor: Upper ÷ lower = e^(−ε/kT)
:::

The derivation takes three steps. First, the chance of the small system being in a given state is proportional to how many arrangements the reservoir has at that moment (the small system itself has only one). Second, when the small system takes energy ε, the reservoir's entropy falls by ε/T, which is 1/T = dS/dE from the previous chapter. Third, entropy is k ln W, so the reservoir's arrangement count is multiplied by e<sup>−ε/kT</sup>. This is the **Boltzmann factor**. The model below does not use the formula; it counts directly. It treats one of the solids from the previous chapter as the reservoir, keeps only one oscillator on the other side, and asks how likely that single oscillator is to hold 0, 1, 2, … packets of energy.

{.work}
- **The third step written out.** Say the reservoir had W arrangements and has W′ after lending ε. Its entropy fell by ε/T, so k ln W′ − k ln W = −ε/T. Divide by k and join the two logarithms: ln( W′/W ) = −ε/(kT). Undo the logarithm: W′/W = e<sup>−ε/kT</sup>. {#ch3.k1}
- **The symbols.** ε is the energy one molecule borrows, T the absolute temperature, k the Boltzmann constant of the last chapter. k × T is itself an energy, roughly what one molecule has in hand from thermal motion. So ε/kT is a number without units: how many times the money in hand is this loan? {#ch3.k2}
- **With numbers.** Borrow one kT and the chance is 1 ÷ 2.718 ≈ 37%; borrow two and it is 37% of 37%, about 13.5%; borrow ten and it is about 4.5 in 100,000. Every further kT multiplies by 0.37 once more, which is why this is an exponential and not a straight line. At a higher temperature kT is larger, the same ε looks smaller, and the chance rises. {#ch3.k3}

::: lab ch3-model
model.title: Counted chances, compared with e<sup>−ε/kT</sup>
model.how: The small system is one oscillator and the reservoir is N oscillators. Drag the size of the reservoir and the average number of energy packets per reservoir oscillator (this sets the temperature). Gold dots are the chances obtained by counting the reservoir's arrangements one by one; the cyan line is what the Boltzmann factor gives. The vertical axis is logarithmic, so an exponential law is a straight line.
ctl.n: Oscillators in the reservoir
ctl.u: Average packets per reservoir oscillator
cv.aria: Chart of the chance that the small system holds n packets of energy, the counted points and the line the Boltzmann factor gives
cv.x: Energy packets held by the small system n →
cv.y: Probability (log scale)
lg.exact: From counting arrangements
lg.boltz: Boltzmann factor
read.kt: kT (in units of one energy packet)
read.r1: Counted: one more packet multiplies the chance by
read.rb: Formula: e<sup>−ε/kT</sup>
read.err: Largest difference between the two
say.small: The reservoir has only {N} oscillators, which is too small. When the small system takes one more packet, the reservoir visibly gets colder, and the counted points fall off faster than the line, by up to {err}.
say.close: The reservoir has {N} oscillators, and each counted level's chance differs from the formula by at most {err}. The bigger the reservoir, the harder the two are to tell apart: one more packet of energy multiplies the chance by {rb}.
:::

With a large reservoir the gold points fall on the line. The slope of this line depends only on temperature, not on what the reservoir is made of, which is why the word "temperature" means something. With this factor we can answer a question that comes up everywhere: for two states separated by an energy ΔE, how many molecules sit in each?

::: lab ch3-pop keys=ch3.pop
model.title: Two levels, and how many sit on each
model.how: Drag the energy gap between the two levels and the temperature. The curve is the fraction on the upper level as the temperature changes; the gold dot is the current temperature. First see how big kT is, then see how many times kT the gap is.
ctl.e: Energy gap ΔE
ctl.t: Temperature
cv.aria: Chart of the fraction on the upper level against temperature, with the current temperature marked
cv.x: Temperature (K) →
cv.y: Fraction on the upper level (log scale)
read.kt: kT
read.x: ΔE is
read.r: Upper ÷ lower
read.one: that is, one molecule in every
say.hot: ΔE is only {x} times kT, so thermal motion can pay it easily: the upper level is well populated (upper ÷ lower = {r}), and the smaller ΔE gets, the closer the two levels come to half and half.
say.mid: ΔE is {x} times kT: the upper level has some occupants, but not many; upper ÷ lower = <em>{r}</em>. A small change in temperature changes this number a lot.
say.frozen: ΔE is {x} times kT: upper ÷ lower is only <em>{r}</em>, and roughly one in every {one} is up there. At this temperature the upper level is effectively frozen out.
:::

At room temperature (300 K), kT is {=ch3.kT300} meV, or RT = {=ch3.RT300} kJ/mol per mole. Remember this number: set an energy in chemistry against it and you know whether thermal motion can afford it. An energy gap of 0.5 eV (about {=ch3.half} kJ/mol) gives an upper-to-lower ratio of {=ch3.r300} at 300 K; heating to 600 K raises it to {=ch3.r600}, a factor of {=ch3.rX} more. The temperature only doubled.

**How these numbers are worked out.** An eV (electronvolt) is the energy one electron gains across 1 volt, 1.602×10⁻¹⁹ joules; a meV is a thousandth of that. Times the number of particles in a mole, 1 eV is 96.5 kJ per mole. 0.5 eV = 500 meV, which at 300 K is 500 ÷ 25.85 ≈ 19.34 times kT, and e<sup>−19.34</sup> ≈ 4.0×10⁻⁹. At 600 K kT is twice as large, so only 9.67 times kT is needed, and e<sup>−9.67</sup> ≈ 6.3×10⁻⁵. The exponent was only halved, yet the result differs more than ten-thousandfold. That is how exponentials behave. {#ch3.k4 .work}

This factor keeps coming back. It is the equilibrium constant of chapter 6 and the reaction rate of chapter 7; it sets how many electrons in a semiconductor are thermally lifted into conducting states; and it is the Nernst equation in [[why-batteries-hold-so-little#ch3|Why Batteries Just Can't Hold More Charge]], which makes battery voltage depend on concentration. The distribution of gas molecular speeds ([[kinetic-theory#step3|the kinetic theory of gases]]) is also this factor. In stars, two nuclei must get over the [[why-fusion-is-hard#ch2|Coulomb barrier]], and they rely on the small fast tail of this same exponential ([[why-fusion-is-hard#ch3|the Gamow peak]]).

The second model has only two levels, with one state per level. Real molecules have many levels, and higher levels often have more states (more arrangements); then the ratio must also be multiplied by the ratio of state counts. That is exactly the ΔS term of the next chapter. {.take}

## Turning total entropy into a system-only quantity: Gibbs free energy ΔG {#ch4}

::: strings
toc: Gibbs free energy ΔG
:::

At constant temperature and pressure, ΔG = ΔH − TΔS below zero is the same as the total entropy of the system and surroundings increasing. It is the second law written so that only the system's own quantities appear. {.law}

The ledger in chapter 1 has two entries, one for the system and one for the surroundings. The surroundings are the whole laboratory and the whole atmosphere, which cannot be counted molecule by molecule. But that entry is simple: it just gives or takes heat ΔH, so its entropy change is −ΔH/T. The total entropy change is therefore ΔS − ΔH/T, which uses only two quantities of the system itself. Multiply both sides by −T:

−T × ΔS (total) = ΔH − TΔS.

The American physicist Gibbs gave the right-hand side a name in the 1870s; today it is the change in **Gibbs free energy**, written **ΔG**. A total entropy increase means ΔG is below zero. It introduces no new physics; it simply folds the surroundings' entry in, so a chemist need only look up the system's ΔH (enthalpy change, the heat absorbed or released at constant pressure) and ΔS (entropy change) to judge direction. ΔG has units of energy, but it is not energy stored in the system: it is the total entropy change multiplied by −T.

**Limestone, worked twice.** ΔH = 179.17 kJ/mol and ΔS = 160.185 J/K. Tables give ΔH in kilojoules and ΔS in joules, so make them match first: 0.160185 kJ/K. At 300 K: 179.17 − 300 × 0.160185 = 179.17 − 48.06 ≈ +131.1 kJ/mol; it does not go by itself. At 1,200 K: 179.17 − 1,200 × 0.160185 = 179.17 − 192.22 ≈ −13.05 kJ/mol; it goes. The temperature multiplies ΔS, so the hotter it is, the louder the entropy term speaks. Why "below zero" and not "above"? We multiplied by −T, and multiplying by a negative number turns "greater than" into "less than". {#ch4.k1 .work}

From here on you will see ΔG°, ΔH° and ΔS°. The small raised circle reads "standard" and means that every gas is taken at 1 bar, about one atmosphere. {#ch4.k2 .work}

Each of the two quantities can be positive or negative, which gives four cases.

::: diagram dg-quad keys=dg.quad
cap: Figure 4. The four sign combinations of ΔH and ΔS, each with a real reaction as an example. The left column releases heat and the right column absorbs it; the top row raises entropy and the bottom row lowers it.
aria: Schematic: four boxes by the sign of enthalpy and entropy change. Releasing heat with entropy rising always goes; absorbing heat with entropy falling never goes on its own; releasing heat with entropy falling goes only when cold; absorbing heat with entropy rising goes only when hot
exo: Exothermic ΔH < 0
endo: Endothermic ΔH > 0
alwaysS: Entropy rises ΔS > 0
always: Goes at any temperature
hotS: Entropy rises ΔS > 0
hot: Goes when hot
coldS: Entropy falls ΔS < 0
cold: Goes when cold
neverS: Entropy falls ΔS < 0
never: Never goes on its own
:::

The diagram below plots ten real reactions as points on the plane of their ΔH and ΔS. ΔG = 0 is a straight line through the origin, ΔH = TΔS, and temperature is its slope: as temperature rises, the line turns and sweeps past some points, and the reactions those points represent change direction.

::: lab ch4-model
model.title: Ten real reactions, and a line that turns with temperature
model.how: Drag the temperature and watch the ΔG = 0 line turn. The green side of the line is where ΔG is below zero (happens on its own); the other side does not. Click a reaction to see its numbers. Each reaction is computed for one mole as written, with every substance in its standard state (gases at 1 bar).
ctl.r: Reaction
ctl.t: Temperature
cv.aria: Chart with enthalpy change on the horizontal axis and entropy change on the vertical axis, ten reactions as points; the line through the origin, where the free energy change is zero, turns with temperature
cv.x: ΔH° (kJ/mol) →
cv.y: ΔS° J/(mol·K)
cv.line: ΔG° = 0
cv.go: Goes on its own
read.h: ΔH°
read.s: ΔS°
read.g: ΔG° at this temperature
read.st: Total entropy change, −ΔG°/T
read.x: Temperature where the sign changes
say.always: This reaction releases heat and increases entropy, so both entries are in its favour. ΔG° is below zero at every temperature, and right now it is {g}.
say.never: This reaction absorbs heat and decreases entropy, so both entries work against it. ΔG° is above zero at every temperature, and right now it is {g}; it does not happen on its own and needs something to push it (chapter 8).
say.coldOk: This reaction releases heat but decreases entropy. At {T}, the entropy the surroundings receive still outweighs what the system loses, so ΔG° = <em>{g}</em> and it happens. Above {Tx} it reverses.
say.coldNo: This reaction releases heat but decreases entropy. At {T}, already above {Tx}, the entropy the system loses outweighs the benefit of releasing heat: ΔG° = <em>{g}</em>, so the reverse direction is the one that happens.
say.hotOk: This reaction absorbs heat but increases entropy. At {T}, already above {Tx}, the entropy term wins: ΔG° = <em>{g}</em>, and it happens.
say.hotNo: This reaction absorbs heat but increases entropy. At {T}, TΔS does not yet cover the heat it must absorb: ΔG° = <em>{g}</em>, so it does not happen. It has to be heated above {Tx}.
:::

Limestone at 300 K has a ΔG° of +{=ch4.lime300} kJ/mol and does not budge; above {=ch1.limeT} K it turns negative. Ammonia synthesis (reaction 3) is the opposite: it releases heat, but four gas molecules become two, so entropy falls, and it is only "willing" to go below {=ch4.nh3T} K ({=ch4.nh3C} °C). Chapter 9 turns this into a major headache. Ozone and nitrogen dioxide formation (reactions 9 and 10) sit in the bottom right corner and never go on their own at any temperature; they exist in the atmosphere because sunlight and lightning push them.

The little circle in "ΔG° below zero" matters: it means every substance is in its standard state (each gas at 1 bar). In real reactions the amounts of each substance change, and ΔG changes with them; the next chapter covers this. The lines here are also straight, because ΔH° and ΔS° are treated as constants; real values change slowly with temperature (chapter 9). The data come from the NIST-JANAF tables in the NIST Chemistry WebBook and CODATA key values; the two numbers for calcium carbonate are taken from the CRC Handbook. {.take}

## Each substance's share: chemical potential {#ch5}

::: strings
toc: Chemical potential and extent of reaction
:::

The chemical potential of a substance is how much the free energy rises per extra mole of that substance. The more dilute a substance, the lower its chemical potential. The reaction carries G downhill until it reaches the bottom of the valley, and the bottom is equilibrium. {.law}

Looking only at ΔG° from the last chapter, a reaction either goes all the way or not at all. Real reactions rarely behave like this. Brown nitrogen dioxide gas always contains some colourless dinitrogen tetroxide, with both present and neither winning outright ([[chemical-equilibrium#step0|Chemical Equilibrium]] on this site demonstrates the state where the numbers stay constant while the molecules keep moving). Why does it stop halfway?

It is the mixing entropy of chapter 2. In pure N<sub>2</sub>O<sub>4</sub>, as soon as even a little turns into NO<sub>2</sub>, the two kinds of molecules mix and the number of arrangements rises sharply. This benefit is especially large at the start (the slope of x ln x is infinite as x approaches 0), so no reaction can stay completely still; likewise, none goes all the way to nothing left.

x is the share of one kind of molecule; write out the entropy of mixing from chapter 2, multiply by −T, and the term it adds to G is RT·x ln x, which is negative. The "infinite slope" can be seen in numbers: the slope of x ln x is ln x + 1. At x = 0.01 it is −3.6, at x = 0.0001 it is −8.2; the closer x is to 0, the steeper, without end. {#ch5.k1 .work}

To make this exact, G has to be divided among the substances. The change in G per extra mole of one substance is called that substance's **chemical potential**, written μ. For an ideal gas,

μ = μ° + RT ln(p / p°),

where p is the gas's own partial pressure and p° is 1 bar. The first term is the substance's value in its standard state (the ΔG° of the last chapter is built by adding and subtracting these). The second term is the entropy of dilution: the lower the partial pressure, the more places the molecules have relative to one another, and the lower μ. Substances always flow from higher μ to lower μ, from the high-μ form to the low-μ form. For a substance, μ plays the role that temperature plays for heat and pressure plays for volume.

{.work}
- **Partial pressure** is the total pressure times the share of this gas: if it makes up three tenths of a 1 bar mixture, its partial pressure is 0.3 bar. Dividing by p° only removes the unit, because a logarithm can be taken only of a plain number. {#ch5.k2}
- **With numbers.** At 25 °C, RT = 8.314 × 298.15 ≈ 2,479 J/mol = 2.479 kJ/mol. At exactly 1 bar, ln 1 = 0 and μ is μ°. At 0.5 bar the second term is 2.479 × ln 0.5 ≈ −1.72 kJ/mol; at 0.1 bar it is 2.479 × ln 0.1 ≈ −5.71 kJ/mol. {#ch5.k3}
- **Why a logarithm.** Each halving of the pressure gives every molecule twice the room, adds the R ln 2 of chapter 2 to the entropy, and lowers μ by another 1.72 kJ/mol. From 1 to 0.5 it is that much, and from 0.02 to 0.01 it is again that much. "Multiply once, add one share" is exactly what a logarithm does. {#ch5.k4}

::: diagram dg-mu keys=dg.mu
cap: Figure 5. Chemical potential drawn as height. Before reaction, one mole of N<sub>2</sub>O<sub>4</sub> has a higher chemical potential than the two moles of NO<sub>2</sub> it can become, so matter flows downhill. As NO<sub>2</sub> increases and N<sub>2</sub>O<sub>4</sub> decreases, the two sides move until they are level (schematic, not to scale).
aria: Schematic: before reaction, the dinitrogen tetroxide side has the higher chemical potential and the nitrogen dioxide side the lower, with an arrow from high to low; at equilibrium the two sides are level
before: Not yet at equilibrium
after: Equilibrium
high: μ high
low: μ low
same: Level
:::

One number records how far the reaction has gone: the **extent of reaction** ξ. Starting from one mole of N<sub>2</sub>O<sub>4</sub>, ξ = 0 means nothing has changed, and ξ = 1 means it has all become NO<sub>2</sub>. Multiply each gas's μ by its amount and add them up, and you get the G of the whole system. Plot it against ξ:

::: lab ch5-model
model.title: N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub>: G against extent of reaction
model.how: The gold curve is the system's G; the grey dashed line is the G one would have if the two gases did not mix (a straight line). The gap between them is entirely mixing entropy. The green dot is the bottom of the valley, which is equilibrium. Drag the third slider to place the system at any extent and look at the slope there: negative means the reaction goes forward, positive means it goes back. Then drag temperature and pressure to see where the bottom moves.
ctl.t: Temperature
ctl.p: Total pressure
ctl.x: Place the system at extent ξ =
cv.aria: Chart of Gibbs free energy against extent of reaction, a curve with one lowest point; a straight line shows the unmixed case; the chosen extent and its tangent are marked
cv.x: Extent of reaction ξ →
cv.y: G (kJ, relative to pure N₂O₄)
cv.eq: Equilibrium
cv.you: Your position
lg.g: System G
lg.pure: If not mixed
lg.min: Bottom of valley: equilibrium
read.k: Equilibrium constant K
read.xe: Extent at equilibrium
read.y: NO₂ fraction at equilibrium
read.q: Your Q
read.s: Your slope Δ<sub>r</sub>G
say.fwd: You placed the system at ξ = {xi}. Here Q = {Q}, which is less than K = {K}, and the slope is <em>{s}</em>: G is still falling, so the reaction goes right, until ξ = {xe}.
say.back: You placed the system at ξ = {xi}. Here Q = {Q}, which is greater than K = {K}, and the slope is <em>{s}</em>: going right would raise G, so the reaction runs back to the left, to ξ = {xe}.
say.at: You placed the system at ξ = {xi}, almost exactly at the bottom of the valley (ξ = {xe}). Q and K are equal and the slope is zero; neither direction offers any gain. This is equilibrium.
:::

At 298 K and 1 bar, this reaction's ΔG° is +{=ch5.dG} kJ/mol, positive, so by the previous chapter's rule it "does not happen". But the bottom of the curve sits at ξ = {=ch5.xi}: {=ch5.xiPct} of the N<sub>2</sub>O<sub>4</sub> has decomposed, and {=ch5.yPct} of the gas is NO<sub>2</sub>. The bottom is {=ch5.gmin} kJ lower than the start, and this comes entirely from mixing entropy. A positive ΔG° only means the bottom sits toward the left; it does not mean the reaction will not run.

**Where the 32% comes from.** At ξ = 0.19, 1 − 0.19 = 0.81 mole of N<sub>2</sub>O<sub>4</sub> is left and there are 2 × 0.19 = 0.38 mole of NO<sub>2</sub> (one splits into two), 1.19 moles in all. 0.38 ÷ 1.19 ≈ 32%. {#ch5.k5 .work}

Raise the pressure from 1 bar to 10 bar and the bottom moves back to ξ = {=ch5.xi10}; lower it to 0.1 bar and it moves forward to {=ch5.xi01}. Raise the temperature to 350 K and the bottom goes to {=ch5.xi350}. Equilibrium is nudged and shifts in the direction that undoes the nudge. This is **Le Chatelier's principle**, which the next chapter gives a quantitative form.

Here both gases are treated as ideal, and ΔH° and ΔS° are fixed at their 298 K values. The error is small across 250–400 K; N<sub>2</sub>O<sub>4</sub> liquefies below 294 K, and that case needs a separate calculation. In liquids and solutions the chemical potential has the same form, with concentrations or "activities" in place of partial pressures. For why salt water has to get colder before it freezes, see [[why-salt-melts-ice#ch3|Why Does Salt Melt Ice?, chapter 3]]. {.take}

## Q, K and which way equilibrium shifts {#ch6}

::: strings
toc: Q, K and equilibrium shifts
:::

The driving force is Δ<sub>r</sub>G = ΔG° + RT ln Q. When it is zero, Q is the equilibrium constant, K = e<sup>−ΔG°/RT</sup>: another Boltzmann factor. {.law}

The slope of the curve in the last chapter is how much G changes per small step of the reaction. Substituting the chemical potentials of each substance gives the most useful equation in this essay:

Δ<sub>r</sub>G = ΔG° + RT ln Q.

**Q is called the reaction quotient**: multiply the partial pressures of the products (in bar), each raised to its stoichiometric coefficient, and divide by those of the reactants. For N<sub>2</sub>O<sub>4</sub> ⇌ 2NO<sub>2</sub>, Q = p(NO<sub>2</sub>)² / p(N<sub>2</sub>O<sub>4</sub>). ΔG° is the reaction's own temperament; RT ln Q is its present circumstance. When little product has formed, Q is small and ln Q is a large negative number, so even a reluctant reaction moves forward a little.

{.work}
- **Where the equation comes from.** Each small step forward makes two shares of NO<sub>2</sub> and uses up one of N<sub>2</sub>O<sub>4</sub>, so G changes by 2 μ(NO<sub>2</sub>) − μ(N<sub>2</sub>O<sub>4</sub>). Put in μ = μ° + RT ln p from the last chapter. The terms with the small circle combine into ΔG°, and what remains is RT × [ 2 ln p(NO<sub>2</sub>) − ln p(N<sub>2</sub>O<sub>4</sub>) ]. The 2 in front of a logarithm can move inside as a square, and subtracting logarithms is dividing, so the bracket is ln Q. That is why the coefficients of the equation become powers in Q. {#ch6.k1}
- **Both gases at 1 bar.** Q = 1² ÷ 1 = 1, ln 1 = 0, Δ<sub>r</sub>G = +4.74 kJ/mol, positive: it runs back. {#ch6.k2}
- **NO<sub>2</sub> at only 0.1 bar, N<sub>2</sub>O<sub>4</sub> at 0.9 bar.** Q = 0.1² ÷ 0.9 ≈ 0.0111, ln Q ≈ −4.50, Δ<sub>r</sub>G = 4.74 + 2.479 × (−4.50) ≈ −6.4 kJ/mol, negative: it runs forward. The same reaction in different circumstances goes in different directions. {#ch6.k3}

It stops where the slope is zero. The value of Q at that point is the **equilibrium constant** K, from 0 = ΔG° + RT ln K, so K = e<sup>−ΔG°/RT</sup>. The driving force can therefore also be written Δ<sub>r</sub>G = RT ln(Q/K): if Q is less than K the reaction goes right, and if Q is greater than K it goes left. The three sentences of the last chapter's explanation are exactly this. Each decrease of ΔG° by {=ch6.decade} kJ/mol (at room temperature) makes K ten times larger.

{.work}
- **K, worked once.** ΔG° ÷ RT = 4.735 ÷ 2.479 ≈ 1.91, and K = e<sup>−1.91</sup> ≈ 0.148. {#ch6.k4}
- **Checked against the bottom of the valley.** At the bottom, NO<sub>2</sub> has 0.318 bar of the 1 bar and N<sub>2</sub>O<sub>4</sub> has 0.682 bar: 0.318² ÷ 0.682 ≈ 0.148. One comes from energies in a table, the other from the lowest point of a curve, and they are the same number. {#ch6.k5}
- **Where "ten times" comes from.** e to the power 2.303 is 10, so each change of ΔG° by 2.303 × 2.479 ≈ 5.71 kJ/mol multiplies or divides K by 10. {#ch6.k6}

Le Chatelier's principle is now a consequence. Add pressure to the decomposition of N<sub>2</sub>O<sub>4</sub>: all partial pressures double together, the numerator of Q is squared, so Q doubles while K does not change. Q is now greater than K, and the reaction runs back toward the side with fewer molecules. Add product and Q grows, so the reaction runs back. Remove product and Q falls, so it keeps going forward; industry often uses this trick to drag a reluctant reaction along. Only a change in temperature changes K itself. Substituting ΔG° = ΔH° − TΔS° gives

ln K = −ΔH°/(RT) + ΔS°/R.

Plotting ln K against 1/T gives a straight line with slope −ΔH°/R. This is the **van 't Hoff equation**. For an endothermic reaction (ΔH° greater than zero), raising the temperature makes K larger; for an exothermic one, raising the temperature makes K smaller.

**N<sub>2</sub>O<sub>4</sub> → 2NO<sub>2</sub> again, at two temperatures.** ΔH° = 57.12 kJ/mol = 57,120 J/mol and ΔS° = 175.7 J/(mol·K). The second term does not depend on temperature: 175.7 ÷ 8.314 ≈ 21.13. At 298.15 K the first term is 57,120 ÷ (8.314 × 298.15) ≈ 23.04, so ln K = −23.04 + 21.13 = −1.91, the same as above. At 350 K the first term shrinks to 19.63, ln K = 1.50 and K ≈ 4.5. Some fifty degrees warmer, and K is about 30 times larger. The temperature is in the denominator: warming makes 1/T smaller, and with it the amount an endothermic reaction has to subtract. {#ch6.k7 .work}

::: lab ch6-model
model.title: How temperature changes K
model.how: Three reactions' ln K plotted against 1000/T as three straight lines (note the horizontal axis: moving right means colder). Pick a reaction and drag the temperature. The dot beside the ammonia line is K computed without treating ΔH° as constant, using full heat-capacity data; compare it with the straight line to see how far the line deviates.
ctl.r: Reaction
ctl.t: Temperature
cv.aria: Chart of the logarithm of the equilibrium constant against reciprocal temperature for three reactions, three straight lines, with the current temperature marked
cv.x: 1000 / T (1/K)   ← hot          cold →
cv.y: log₁₀ K
cv.k1: K = 1
cv.full: Full data
read.k: K at this temperature
read.h: ΔH°
read.sl: Slope of the line, −ΔH°/R
read.t1: Temperature where K = 1
say.endo: This reaction is endothermic (ΔH° = {h}). Raising the temperature makes K larger: at {T}, K = <em>{K}</em>. Above {T1}, K is greater than 1 and the products dominate.
say.exo: This reaction is exothermic (ΔH° = {h}). Raising the temperature makes K smaller: at {T}, the straight line gives K = <em>{K}</em>, while full data give {Kfull}. Only below {T1} is K greater than 1.
:::

At 298 K, the K for ammonia is {=ch6.nh3K298}; at 700 K it is only {=ch6.nh3K700}. Raising the temperature by 400 degrees drops it by ten orders of magnitude. This value uses full data; the straight line gives {=ch6.nh3K700line} at 700 K, which is {=ch6.nh3off} times too high. The straight line runs high because ΔH° itself changes with temperature (at 700 K it is {=ch6.nh3H700} kJ/mol, not the {=ch6.nh3H298} of 298 K). Over a range of a hundred or two degrees a straight line is fine; across several hundred degrees, full data are needed, which is what chapter 9 does.

The [[acid-base-equilibrium]] and [[dissolution-saturation]] pages on this site show the same K in solutions.

Q uses partial pressures, which holds only for ideal gases; high-pressure gases and concentrated solutions need fugacities and activities in place of partial pressures and concentrations. K has no units because each partial pressure is divided by 1 bar. {.take}

## How fast is a separate question {#ch7}

::: strings
toc: How fast is a separate question
:::

ΔG says where the end point is, not how long it takes to get there. The rate is set by the highest hill on the path; a catalyst lowers the hill and leaves the end point where it was. {.law}

Diamond turns into graphite at room temperature: ΔG° is −2.9 kJ/mol (CRC Handbook value), which is negative. So diamond "should" turn into graphite, yet no one has seen the diamond in a ring go black. Hydrogen and oxygen mixed together have a ΔG° of {=ch7.h2o} kJ/mol for forming water, strongly negative, yet this mixture can sit quietly for years until a spark arrives. Thermodynamics says they want to react; it does not say they can react quickly.

They cannot, because there is a hill in the path. Atoms must rearrange, and first the old bonds must be stretched. The half-broken, half-formed state in between has high energy and is called the **transition state**. How many molecules can climb up there? Again, a Boltzmann factor. Write the height of the hill as ΔG<sup>‡</sup>; the rate constant is

k = (k<sub>B</sub>T / h) × e<sup>−ΔG‡/RT</sup>.

This is the **Eyring equation**. The prefactor k<sub>B</sub>T/h is about {=ch7.pref} per second at room temperature, and can be read as how many times per second a molecule "tries"; the exponential is the fraction of tries that succeed. It is the same thing as the older empirical **Arrhenius equation** k = A e<sup>−Ea/RT</sup> (the [[activation-energy]] and [[reaction-rates]] pages on this site cover activation energy and collisions).

{.work}
- **First, two different k's.** The k on the left, without a subscript, is the rate constant, in units of "per second": k = 0.06 per second means that about 6% of the molecules cross in each second. The k<sub>B</sub> on the right is Boltzmann's constant (written k in the earlier chapters). h is Planck's constant, 6.626×10⁻³⁴ joule-seconds; it turns an energy into "times per second". The double dagger on ΔG<sup>‡</sup> means "from the start to the top of the hill". {#ch7.k1}
- **Worked once.** Hill 80 kJ/mol, 298 K: 6.21×10¹² tries a second; the exponent is 80,000 ÷ (8.314 × 298) ≈ 32.29 and e<sup>−32.29</sup> ≈ 9.5×10⁻¹⁵, about one success in a hundred trillion tries; multiplied, k ≈ 0.059 per second. {#ch7.k2}
- **Why a product.** Tries × the share that succeed = successes per second. Warming makes the same hill look lower, so a larger share succeeds. {#ch7.k3}
- **The two letters in the Arrhenius equation.** A and E<sub>a</sub> (the activation energy) are both obtained by fitting experiments. E<sub>a</sub> is roughly the "energy" (enthalpy) part of the hill; the entropy part of the hill goes into A, together with the tries per second. {#ch7.k4}

::: diagram dg-barrier keys=dg.barrier
cap: Figure 6. Energy along the reaction path. The red line is the path without a catalyst; the violet dashed line is the path with a catalyst. Both paths start and end at the same height (schematic, not to scale).
aria: Schematic: energy rises along the reaction path to the transition state, then falls to the products; the catalyst path has a lower peak, but the reactants and products stay at the same height
react: Reactants
prod: Products
ts: Transition state
cat: Path with catalyst
same: Same ends, same ΔG°, so K is unchanged
:::

A catalyst gives the reaction a different path with a lower hill. It lowers both the forward and the reverse hill by the same amount, so both directions speed up together by the same factor, and K is unchanged. The model below has 400 molecules, each moving between A and B at the rate the Eyring equation gives.

::: lab ch7-model
model.title: A ⇌ B: 400 molecules, one hill
model.how: The small picture on top shows energy levels, drawn to scale. Below it is the fraction of B over time, shown only for the first 60 seconds; the dashed line is the fraction at equilibrium. Drag the height of the hill and how much the catalyst removes, and watch whether the curve speeds up or slows down, and whether the dashed line moves. Then drag ΔG° to see how the dashed line moves.
ctl.b: Hill height ΔG<sup>‡</sup>
ctl.c: Catalyst removes
ctl.g: Reaction ΔG°
ctl.t: Temperature
ctl.go: Restart
cvp.aria: Chart of the energy levels of A, the transition state and B, with the path with and without a catalyst
cv.aria: Chart of the fraction of B over time, with a dashed line at the equilibrium fraction
cv.x: Time (s) →
cv.y: Fraction of B
cv.eq: Equilibrium
cv.a: A
cv.b: B
cv.ts: Transition state
cv.cat: With catalyst
read.kf: Rate constant for A → B
read.half: Time to go halfway
read.sp: Catalyst speeds it up by
read.k: K
read.xe: Fraction of B at equilibrium
read.now: Simulated fraction of B now
say.fast: The hill is only {b} high, so halfway takes just {half}. It reaches equilibrium in a blink, with B at {xe}.
say.mid: The hill is {b} high: halfway takes {half}. Over 60 seconds you can watch it climb toward equilibrium, and B ends at {xe}.
say.slow: The hill is {b} high: halfway takes <em>{half}</em>. Within 60 seconds you can barely see anything move, but the end point is unchanged, still B at {xe}. Thermodynamics allows it; kinetics does not let it through.
:::

At the default settings the hill is 80 kJ/mol high, and halfway takes {=ch7.half} seconds. Let a catalyst remove 10 kJ/mol and it is {=ch7.cat10} times faster; every {=ch6.decade} kJ/mol removed makes it ten times faster. The dashed line does not move. Raise the hill to 100 kJ/mol and halfway takes {=ch7.half100} hours, and the curve sits flat on the floor. All three cases have exactly the same ΔG°.

**Where the 9 seconds come from.** In the model B lies 3 kJ/mol below A, so the hill on the way back is 83 kJ/mol, and the same sum gives k ≈ 0.018 per second. Both directions work at closing the gap, so the rates add: 0.059 + 0.018 ≈ 0.077 per second. The gap to equilibrium shrinks exponentially and is halved when the exponent reaches ln 2 ≈ 0.693, so the time is 0.693 ÷ 0.077 ≈ 9 seconds. {#ch7.k5 .work}

The biological catalysts are enzymes ([[enzymes]]). An enzyme cannot make a reaction with ΔG greater than zero happen; it only makes a reaction that would happen anyway fast enough at body temperature. To make a "will not happen" reaction happen, you need the method of the next chapter.

The model treats the reaction as a single step with one hill, with each molecule independent. Real reactions often involve several steps, and catalyst surfaces have limited sites. The Eyring equation may carry a transmission factor close to 1; here it is taken as 1. {.take}

## Pulling uphill reactions along: coupling {#ch8}

::: strings
toc: Coupling: ATP, batteries and iron smelting
:::

ΔG values can be added. An uphill reaction, tied to a downhill reaction that is more downhill, makes the combination downhill, so it happens. {.law}

Water does not flow uphill on its own, but a water wheel can lift some water if more water flows downhill. Chemistry works the same way. Life, batteries and metallurgy all use this trick; only the way of "tying" them differs.

**In the cell: ATP.** The cell needs to attach a phosphate group to glucose. This step has a ΔG°′ of +{=ch8.glu} kJ/mol (a textbook value; the prime marks the standard state for biochemistry, pH 7) and does not go on its own. The cell ties it to the hydrolysis of ATP. ATP hydrolysis has a ΔG°′ of {=ch8.atp0} kJ/mol, but the value in the cell is more negative, for the reason in chapter 6, RT ln Q: the cell keeps far more ATP than ADP. Taking ATP at 10 times ADP, phosphate at 10 millimolar and 37 °C, the value comes out to {=ch8.atp} kJ/mol. A measured example: E. coli growing aerobically has −47.7 kJ/mol (Tran and Unden, 1998). Plants pay an even larger uphill bill to turn carbon dioxide and water into sugar, and the money comes from sunlight; see [[photosynthesis#step1|photosynthesis]].

**The value in the cell, worked through.** ATP (adenosine triphosphate) is split by water into ADP (adenosine diphosphate) and phosphate, so Q = [ADP] × [phosphate] ÷ [ATP], where square brackets mean concentrations in moles per liter. ADP ÷ ATP = 0.1 and phosphate is 10 millimolar = 0.01, so Q = 0.1 × 0.01 = 0.001 and ln 0.001 ≈ −6.91. 37 °C is 310.15 K, where RT ≈ 2.579 kJ/mol; the product is −17.8. So ΔG = −30.5 − 17.8 = −48.3 kJ/mol. Add the +13.8 of the glucose step and the total is −34.5 kJ/mol: downhill. {#ch8.k1 .work}

::: diagram dg-couple keys=dg.couple
cap: Figure 7. Adding ΔG. Attaching phosphate to glucose is uphill; ATP hydrolysis is downhill and more so; the enzyme ties the two into one reaction, and together the result is downhill. Bar heights are drawn to kJ/mol; the numbers come from the page's model.
aria: Schematic: three bars. The free-energy change of phosphorylating glucose is positive, the hydrolysis of ATP is negative and larger, and their sum is negative
up: Glucose + Pi
up2: Uphill
upV: +{=ch8.glu}
atp: ATP hydrolysis
atp2: Value in cells
atpV: {=ch8.atp}
net: Tied together
net2: Downhill
netV: {=ch8.net}
:::

Tying is not just putting two reactions in the same test tube. An enzyme (hexokinase) transfers the phosphate group from ATP directly onto glucose; the two steps become one reaction, so they either happen together or not at all.

**In a battery: electrons travel along a wire.** Split a reaction into two halves, one giving up electrons and the other receiving them, and connect them with a wire. The downhill ΔG then becomes a voltage (see [[electrochemistry]]):

ΔG = −nFE.

Here n is the number of electrons transferred per mole of reaction, F is the charge of one mole of electrons (the Faraday constant, {=ch8.F} C/mol), and E is the voltage. For hydrogen and oxygen forming liquid water, ΔG° is {=ch8.h2g} kJ per mole of hydrogen, with 2 electrons transferred, so the upper limit of the voltage of a hydrogen fuel cell is {=ch8.erev} V. Conversely, applying a voltage higher than this splits water: electricity pushes the uphill reaction up. [[why-batteries-hold-so-little#ch1|Why Batteries Just Can't Hold More Charge]] starts from this equation to explain battery voltage and capacity.

**Where 1.23 volts comes from.** E = −ΔG ÷ (nF) = 237,140 ÷ (2 × 96,485) ≈ 1.229 V. One volt is one joule carried by each coulomb, so energy divided by charge is voltage. The minus sign says that the battery gives electricity out when the free energy of the reaction goes down. {#ch8.k2 .work}

**In the furnace: make carbon compete for oxygen.** Most metals in ores are oxides. To get the metal, the oxygen has to be taken away, which is uphill. The method is to find something that wants oxygen more. The diagram below is the 1944 version by the metallurgist Ellingham: each oxidation is written as consuming one mole of O<sub>2</sub>, and ΔG° is plotted against temperature. Whichever line is lower wants oxygen more, and can take it from the one above.

::: lab ch8-model
model.title: Who wins the oxygen? The Ellingham diagram
model.how: Four lines rising to the right are the oxidation of four metals; the grey line is carbon burning to CO, which falls. Pick a metal and drag the temperature. Where the grey line falls below the metal's line, carbon can take the oxygen away from that metal. The two readings at the lower right show the other route: without carbon, how high a voltage is needed to split the oxide with electricity.
ctl.m: Metal
m.oxCu: Copper
m.oxFe: Iron
m.oxSi: Silicon
m.oxAl: Aluminium
ctl.t: Temperature
cv.aria: Chart of the standard free energy changes of oxidation of four metal oxides and of carbon against temperature, with the current temperature marked
cv.x: Temperature (K) →
cv.y: ΔG° (kJ per mol O₂)
read.g: ΔG° of the metal's oxidation
read.c: ΔG° of 2C + O₂ → 2CO
read.net: ΔG° of reduction by carbon
read.x: The two lines cross at
read.v: Minimum voltage for electrolysis
read.vc: With a carbon anode
say.win: At {T}, the carbon line is {d} below the {m} line, so carbon wins the oxygen, and ΔG° for oxide + carbon → metal + CO is <em>{net}</em>. The crossing point is at {Tx}.
say.lose: At {T}, the {m} line is {d} below the carbon line. {m} holds onto oxygen more tightly, carbon cannot take it, and ΔG° is <em>+{net}</em>. The lines cross only at {Tx}. If you do not want to heat to that point, use electricity: at least {v}.
:::

Why does the carbon line fall? 2C + O<sub>2</sub> → 2CO turns one mole of gas into two, so ΔS° is positive, and the higher the temperature, the more negative −TΔS becomes. Oxidation of metals consumes gas, so ΔS° is negative and their lines slope upward. One line goes down and the others up, so they must cross eventually. Iron's crossing is at {=ch8.feT} K ({=ch8.feC} °C), which an ordinary furnace can reach, which is why people have been smelting iron for some three thousand years (in a blast furnace the CO also does real work; that is not broken down here). Silicon needs {=ch8.siT} K. Aluminium needs {=ch8.alT} K, above two thousand degrees, by which point aluminium is close to boiling and would form carbides with the carbon, so this route fails.

**How a crossing is worked out.** Both lines are ΔG° = ΔH° − TΔS°, per mole of O<sub>2</sub>, in kJ. Iron: −544.1 + 0.1383 × T. Carbon: −221.1 − 0.1787 × T. They cross where the two are equal: 544.1 − 221.1 = (0.1383 + 0.1787) × T, so T = 323.0 ÷ 0.3170 ≈ 1,019 K. In plain words, iron starts 323 kJ ahead, and carbon catches up by 0.317 kJ with every degree. {#ch8.k3 .work}

So aluminium is made by electrolysis. In an electrolytic cell at 960 °C, splitting alumina into aluminium and oxygen needs at least {=ch8.alV} V. In practice the carbon is used as the anode, letting the carbon take the oxygen away and burn to CO<sub>2</sub>, and this downhill help lowers the minimum voltage to {=ch8.alVc} V. This is a double coupling of electricity and carbon. Aluminium became an everyday metal only once cheap electricity was available, in 1886, and the reason is on this diagram.

**How the two voltages are worked out.** An O<sub>2</sub> molecule has two oxygen atoms, and in alumina each holds 2 extra electrons, so each mole of O<sub>2</sub> means moving n = 4 moles of electrons. At 960 °C the climb per mole of O<sub>2</sub> is 859.5 kJ: 859,500 ÷ (4 × 96,485) ≈ 2.23 V. Carbon taking up the same oxygen goes 397.1 kJ downhill, which leaves 859.5 − 397.1 = 462.4 kJ: 462,400 ÷ 385,940 ≈ 1.20 V. {#ch8.k4 .work}

The lines on the Ellingham diagram are straight here, using ΔH° and ΔS° at 298 K, and the kinks where metals melt or boil are not drawn. The crossing temperatures are therefore accurate only to a few tens of degrees; on a real diagram the aluminium–carbon crossing is a little over two thousand degrees, and the conclusion stands. The "minimum voltage" for electrolysis is a thermodynamic lower limit; real cells must also overcome resistance and the barriers at the electrodes (textbook aluminium cells run at around 4 V). For why the energy of ATP is not “stored in a bond”, see [[how-cells-make-energy#ch2|Cellular Respiration Explained, chapter 2]]. When a kiln is short of oxygen, the same glaze turns another colour; see [[how-porcelain-is-made#ch9|How Is Porcelain Made?, chapter 9]]. {.take}

## Ammonia synthesis: neither hot nor cold works {#ch9}

::: strings
toc: Ammonia synthesis: neither hot nor cold works
:::

Ammonia synthesis releases heat and reduces the number of gas molecules, so thermodynamics wants it cold and pressurised; but when it is cold, it does not move. The conditions in the factory are the result of bargaining between equilibrium and rate. {.law}

Four-fifths of the air is nitrogen, yet crops often lack nitrogen. The two nitrogen atoms in an N<sub>2</sub> molecule are joined by a triple bond, which is extremely hard to break. In 1909 Haber synthesised ammonia from nitrogen and hydrogen in the laboratory, and Bosch scaled it up to a factory; the first plant started in 1913 at Oppau in Germany. Today about seven tenths of the world's ammonia goes into fertiliser (IEA, 2021).

N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>, and the previous chapters have already mapped out its behaviour. At room temperature ΔG° is {=ch9.dG298} kJ/mol and K = {=ch6.nh3K298}, so thermodynamically a 1 bar mixture of nitrogen and hydrogen at room temperature should convert {=ch9.y298} into ammonia. But without a catalyst it does not move in ten thousand years, because the triple bond has to be broken first (chapter 7). An iron catalyst helps, but it still needs above four hundred degrees to be fast enough. And heating ruins K (chapter 6): at 450 °C, K is only {=ch9.K723}, and at 1 bar the equilibrium ammonia is only {=ch9.y723p1}.

What remains to adjust is pressure. Four gas molecules become two, so pressure favours the product: in Q, pressure enters to the power of minus two. At 200 bar and 450 °C, the equilibrium ammonia is {=ch9.y723p200}. That is still only the equilibrium ceiling; gas has limited time in the catalyst bed, so the ceiling is not reached. The factory's answer is not to aim for complete conversion in one pass. Let the gas pass the catalyst, cool it to condense the ammonia out as a liquid, and send the unreacted gas back for another pass.

**Where the "power of minus two" comes from.** For this reaction Q = p(NH<sub>3</sub>)² ÷ [ p(N<sub>2</sub>) × p(H<sub>2</sub>)³ ]. Keep the shares of the gases and raise the total pressure 200-fold: the top is multiplied by 200², the bottom by 200 × 200³ = 200⁴, so Q becomes 1/200² = 1/40,000 of what it was. K has not changed; if the gas was at equilibrium before, Q is now far below K, and the reaction goes on toward ammonia. At equilibrium the 200 bar are about 37.3 bar nitrogen, 112.0 bar hydrogen and 50.7 bar ammonia: 50.7² ÷ (37.3 × 112.0³) ≈ 4.9×10⁻⁵, which is K at 450 °C. {#ch9.k1 .work}

::: diagram dg-loop keys=dg.loop
cap: Figure 8. The ammonia loop. Each pass through the reactor turns only a small part into ammonia; the ammonia is condensed out (chapter 6: removing product lowers Q), and the remaining gas is recycled (schematic).
aria: Schematic: a nitrogen and hydrogen feed enters a compressor and then a reactor with an iron catalyst; a condenser separates liquid ammonia, and unreacted gas is recycled back to just after the compressor
feed: Feed
feed2: N₂ + 3H₂
comp: Compressor
comp2: Raised to 100–200 bar
react: Reactor
react2: Iron catalyst, 400–500 °C
cond: Condenser
cond2: Ammonia becomes liquid
out: Liquid ammonia
rec: Unreacted gas sent back
recN: Recycle
recN2: back
:::

Now you run the plant. The equilibrium uses NIST's full heat-capacity data; the rate uses the **Temkin–Pyzhev equation**, proposed in 1940 and still used in industry, which describes the synthesis rate on iron catalysts: the forward rate is proportional to p(N<sub>2</sub>) p(H<sub>2</sub>)<sup>1.5</sup> / p(NH<sub>3</sub>), and the reverse rate is proportional to p(NH<sub>3</sub>) / p(H<sub>2</sub>)<sup>1.5</sup>.

**How to read the two expressions.** More nitrogen and hydrogen make the forward direction faster; the power 1.5 means that twice the partial pressure of hydrogen gives 2<sup>1.5</sup> ≈ 2.83 times the rate. Why ammonia stands in the denominator of the forward rate, in outline: the slowest step is nitrogen splitting into atoms on the iron surface, and the more ammonia there is, the more of that surface is already covered with nitrogen atoms and the harder it is for new nitrogen to find a free place. The powers also have to agree with the equilibrium: forward divided by reverse is p(N<sub>2</sub>) p(H<sub>2</sub>)³ / p(NH<sub>3</sub>)², which is 1/Q. Each expression has a rate constant in front, and the forward one is K times the reverse one; so when the two directions are equally fast, K × 1/Q = 1, that is, Q = K. {#ch9.k2 .work}

::: lab ch9-model
model.title: Run an ammonia reactor
model.how: The cyan line is the fraction of ammonia in the gas at equilibrium, falling steadily as temperature rises. The gold line is the fraction actually leaving after one pass through the catalyst bed: too slow at low temperature, held down by equilibrium at high temperature, with a peak in between. Drag the temperature to find the peak, then change the pressure and the amount of catalyst to see where the peak moves.
ctl.t: Reactor temperature
ctl.p: Pressure
ctl.b: Amount of catalyst (relative to gas flow)
cv.aria: Chart of the ammonia fraction at equilibrium and after one pass through the reactor against temperature, with the current temperature marked
cv.x: Temperature (°C) →
cv.y: Ammonia fraction
lg.eq: Equilibrium ceiling
lg.out: After one pass
read.k: K
read.eq: Equilibrium ceiling
read.out: Ammonia at outlet
read.app: Share of the equilibrium reached
read.best: Best temperature for this bed
say.kin: {T}, {p}: equilibrium would allow ammonia up to {eq}, but the reaction on the catalyst is too slow, and one pass only gets to <em>{out}</em>. Here the rate decides, and heating would help. The best temperature is {best}, where the outlet can reach {bestOut}.
say.mid: {T}, {p}: ammonia at the outlet is <em>{out}</em>, which is {app} of the equilibrium ceiling ({eq}). It is not far from the peak: the best is {best}, with an outlet of {bestOut}.
say.eq: {T}, {p}: the reaction is fast enough that the outlet is already close to the equilibrium ceiling, <em>{out}</em>. Here equilibrium decides, and more heat only lowers it. The best temperature is {best}, where the outlet can reach {bestOut}.
:::

At the default setting (200 bar, catalyst amount 1), the best temperature is {=ch9.best} °C, with ammonia at the outlet of {=ch9.bestOut}, while the equilibrium ceiling at that temperature is {=ch9.bestEq}. Raise the catalyst to 10 times, and the peak moves to {=ch9.best10} °C and {=ch9.bestOut10}: better and more catalyst let you work at lower temperatures, closer to the cold that thermodynamics wants. This is why people have been looking for better ammonia catalysts for more than a century. Published data give real factory conditions as 300–500 °C and 150–250 bar, with about 15% of the gas converted to ammonia per pass (Wikipedia, "Haber process", consulted November 2026), which matches the picture the model gives.

The cost is energy. The energy stored in ammonia (lower heating value) is {=ch9.lhv} GJ per tonne. The IEA's 2021 roadmap gives an average of about {=ch9.avg} GJ per tonne worldwide, and about {=ch9.bat} GJ for the best natural-gas plants. Global ammonia synthesis uses about {=ch9.ej} EJ, around {=ch9.share}% of final energy consumption, with direct emissions of about {=ch9.co2} million tonnes of CO<sub>2</sub>. Most of this is not in the synthesis step but in making the hydrogen: more than seven tenths of ammonia uses natural gas to make hydrogen, and both the energy in the hydrogen and the carbon emitted come from the gas.

The units: 1 GJ (gigajoule) is a billion joules, about 278 kWh, and 1 EJ (exajoule) is a billion GJ. The lower heating value is the heat a fuel gives when burned, with the water formed leaving as steam, so without the extra heat that condensing it would give. Final energy consumption is the energy actually delivered to and used in factories, vehicles and homes. {#ch9.k3 .work}

The model's equilibrium treats the gas as ideal. At one or two hundred bar real gases deviate, and textbooks note that measured equilibrium ammonia is slightly higher than the ideal-gas prediction. The activation energy of the rate equation is taken from Dyson and Simon's 1968 paper (about {=ch9.ea} kJ/mol); the prefactor was tuned by hand, chosen so that "catalyst amount 1" corresponds to a reasonable bed size. So the shape of the gold line, and how it moves with pressure and catalyst amount, are credible, but the absolute numbers are only of the right order. The model also assumes the whole bed is at one temperature; a real reactor, heated by the reaction, is cooled in stages. {.take}

## To mix or not: phase separation {#ch10}

::: strings
toc: To mix or not: phase separation
:::

Mixing entropy always pushes two substances to mix. If contact between their molecules has a cost, that cost pushes the other way. When the cost wins, the middle of the G curve bulges into a hump, and the mixture separates into two phases. {.law}

Oil and water do not mix; shake them and they separate into two layers after a while. Alcohol and water mix in any proportion. The difference is not the mixing entropy, which is about the same for both. The difference is how much extra it costs when molecules of the two kinds touch.

For many pairs of liquids that cost is energy: the molecules attract each other less than they attract their own kind. **Oil and water are different.** Near room temperature the cost is mainly entropy. Water molecules hold on to each other by hydrogen bonds, a fairly strong attraction with a fixed direction. An oil molecule offers no such bond. Around a single small one, water can still keep nearly all its bonds to other water, but only by turning in fewer ways ([[why-atoms-stick-together#ch7|the hydrophobic effect]]). This is not the mixing entropy, which counts where the molecules are; it counts how the water molecules can be turned and linked. Take butane, a small oil-like molecule (kept liquid under pressure). Leave the mixing entropy out and count only the cost: for one mole moved from liquid butane into water at about 25 °C, it is about 25 kJ of G. The enthalpy part is about −3 kJ, which on its own would favour mixing; the entropy part, −TΔS, is about +28 kJ. In much hotter water the two swap roles: the entropy cost shrinks and the energy cost takes over.

The simplest model is the **regular solution**. Molecules A and B mix at random, with A making up a fraction x. The mixing entropy is the same as in chapter 2; each A–B neighbour adds a small cost, in total proportional to x(1 − x). The model puts that whole cost into one number. In a real liquid the number is an **effective free-energy cost**: it can contain energy and also entropy, such as the arrangements that water loses. The free energy of mixing per mole is

ΔG<sub>mix</sub> / RT = x ln x + (1 − x) ln(1 − x) + χ x (1 − x).

χ is that number, per mole, divided by RT. If the cost itself stays the same, as in the lab below, χ grows as the temperature falls. The first two terms form a downward bowl; the third term is an upward arch. When χ is less than 2, the bowl wins and every proportion mixes uniformly. When χ is greater than 2, the middle arches up and the curve has two valleys. A mixture lying between the two valleys can then split into two portions, one sitting in the left valley and the other in the right; the total G lies on the common tangent of the two valleys, lower than without splitting. This line is the **common tangent**, and its two touching points give the compositions of the two coexisting phases.

{.work}
- **Watch the hump rise.** Compare the middle, x = 0.5, with a point beside it, x = 0.4. The first two terms are 2 × 0.5 × ln 0.5 ≈ −0.693 in the middle and −0.673 beside it; the third is χ × 0.25 and χ × 0.24. With χ = 1.5 the middle is at −0.318 and its neighbour at −0.313: the middle is lower, the bottom of a bowl. With χ = 2.5 the middle is at −0.068 and its neighbour at −0.073: now the middle is higher, a hump. {#ch10.k1}
- **Why the border is exactly 2.** Look at how strongly the curve bends in the middle. The first two terms bend by 1/x + 1/(1 − x), which at 0.5 is 2 + 2 = 4, upward; the third bends by −2χ, downward. Together that is 4 − 2χ, which vanishes at χ = 2. {#ch10.k2}
- **χ and temperature.** With a fixed cost, χ goes as one over the temperature. The critical temperature T<sub>c</sub> is where χ = 2; at 0.8 T<sub>c</sub>, χ = 2 ÷ 0.8 = 2.5. {#ch10.k3}

The common tangent expresses the sentence from chapter 5: each substance has equal chemical potential in both phases. The tangent at any point on the curve has intercepts at the two ends equal to the two substances' chemical potentials; two phases sharing one tangent means their chemical potentials are equal.

::: lab ch10-model
model.title: One free-energy curve, one phase diagram
model.how: The lab gives A–B contact one effective free-energy cost and keeps it the same at every temperature. That is a fair picture of simple liquids and some alloys, not of oil and water, where the cost itself changes with temperature. The first plot is the mixing free-energy curve at this temperature; the second is the phase diagram. Inside the cyan line the mixture separates into two phases; inside the purple dashed line even small composition fluctuations grow by themselves. Drag the temperature (with the critical temperature as 1) and the total composition. Watch when the curve bulges into a hump, and once the gold dot falls inside the cyan line, see which two phases the system splits into along the common tangent and how much of each there is.
ctl.t: Temperature T / T<sub>c</sub>
ctl.x: Overall fraction of A
cvg.aria: Chart of mixing free energy against composition, with two valleys and a common tangent at low temperature
cvd.aria: Chart of temperature against composition as a phase diagram, with the coexistence curve and the spinodal, marking the current state
cvg.x: Fraction of A x →
cvg.y: ΔG / RT
cvg.tan: Common tangent
cvd.x: Fraction of A x →
cvd.y: T / Tc
cvd.one: One phase
cvd.two: Two phases
read.chi: χ
read.bin: Coexisting phases
read.spin: Range of instability
read.frac: Fraction of the A-rich phase
read.drop: G lowered by separating
say.one: T is {t} times T<sub>c</sub>, and χ = {chi} is below 2. The mixing entropy wins, the curve is a bowl, and every proportion is a single uniform phase.
say.out: χ = {chi}, and the middle of the curve has already bulged up, but the overall composition {x} sits outside the two valleys (the coexistence points are at {b1} and {b2}). It is still one uniform phase here.
say.meta: The overall composition {x} lies inside the coexistence range. Splitting into two phases, with A at {b1} and {b2}, is more favourable: G falls by {drop} RT, and the A-rich phase makes up {f}. But the curve here still bends upward, so small fluctuations die out on their own; a large enough nucleus must form before separation can happen. This is called metastable.
say.spin: The overall composition {x} lies inside the spinodal range ({s1} to {s2}). The curve bends downward, so any small fluctuation in composition grows by itself, and the mixture immediately splits into two phases, with A at {b1} and {b2}; the A-rich phase makes up {f}, and G falls by {drop} RT.
:::

The critical point is at χ = 2, x = 0.5. Lower the temperature to 0.8 times T<sub>c</sub>, and χ = {=ch10.chi}; the coexisting phases have A at {=ch10.b1} and {=ch10.b2}. These two numbers depend only on temperature, not on how much A you started with; the overall composition only sets how much of each phase there is (the lever rule).

This picture is everywhere in materials: age hardening of alloys, polymer blends, the membrane-free "droplets" in cells. All are free-energy curves with a hump. Batteries use it too. Some electrode materials, when charged or discharged, do not change composition continuously but split into a "full" phase and an "empty" phase, one growing while the other shrinks. As long as the two phases coexist, lithium's chemical potential is pinned on the common tangent and so the voltage stays still, which is why a discharge curve has a flat section. In simple liquids the sign of χ comes from which attractions between molecules are stronger; see [[why-atoms-stick-together#ch7|intermolecular forces]]. When a protein folds, its oil-like parts hide inside, and near room temperature the entropy of the water around them is a large part of the balance; see [[why-atoms-stick-together#ch9|protein folding and the HP model]].

The regular solution assumes the two molecules are the same size and mix at random, so its phase diagram is symmetric left to right. Real phase diagrams are mostly asymmetric, and χ often varies with temperature and composition. For oil and water a constant cost would get the effect of temperature wrong. The entropy account above is for single oil molecules in water; at the surface of a whole drop, water cannot keep all its hydrogen bonds, and the cost is mostly the energy of the lost ones. "Inside the spinodal, separation happens at once" means there is no barrier thermodynamically; how fast it happens still depends on how fast molecules diffuse. For why shaken salad dressing separates again, see [[why-oil-and-water-dont-mix#ch1|Why Don't Oil and Water Mix?, chapter 1]]. {.take}

## Where the frontier is (November 2026) {#ch11}

::: strings
toc: Where the frontier is (November 2026)
:::

Thermodynamics sets a minimum energy price for each conversion. How far today's large projects are from that price, and where the gap lies, is the first question to ask about them. {.law}

The ideas of the previous ten chapters are now being applied to several very large projects: making ammonia without burning natural gas, splitting water with electricity to make hydrogen, pulling carbon dioxide back out of the air, and turning carbon dioxide back into fuel with electricity. What they share is that the reaction itself is uphill and must be pushed with electricity, and electricity has a price. So the number everyone in the field reports is **how much electricity is used per unit of product**, and how many times the thermodynamic lower limit that is. The lower limit can be computed with the formulas above.

::: diagram dg-volt keys=dg.volt
cap: Figure 9. Three voltages for water electrolysis, drawn to scale. The reversible voltage corresponds to ΔG; the thermoneutral voltage corresponds to ΔH, above which the cell does not need to draw heat from outside; the third bar is the 2022 proton-exchange-membrane stack from the US Department of Energy ({=ch11.doeStack} kWh per kg of hydrogen), converted to voltage.
aria: Schematic: three horizontal bars comparing the reversible voltage, the thermoneutral voltage and the actual stack voltage for water electrolysis
rev: Reversible voltage (ΔG)
revV: {=ch8.erev} V
tn: Thermoneutral voltage (ΔH)
tnV: {=ch11.etn} V
real: 2022 electrolysis stack
realV: {=ch11.ereal} V
:::

::: lab ch11-model
model.title: How far from the thermodynamic limit
model.how: The top half is water electrolysis: drag the voltage of each cell to see how much electricity each kilogram of hydrogen takes. The bottom half separates pure carbon dioxide from a mixed gas: drag the CO₂ concentration to see the minimum work needed (the curve), then drag the actual energy use to see what fraction of the limit it is.
ctl.v: Cell voltage
ctl.x: CO₂ concentration in the gas
ctl.e: Actual energy use
cv.aria: Chart of the minimum work to separate carbon dioxide from a mixed gas against concentration, with air and flue gas marked
cv.x: CO₂ concentration (log scale) →
cv.y: Minimum work kJ/mol
cv.air: Air
cv.flue: Flue gas
read.kwh: Electricity per kg of hydrogen
read.hhv: Efficiency (higher heating value basis)
read.lhv: Efficiency (lower heating value basis)
read.heat: Extra energy released as heat
read.w: Minimum work
read.wt: Per tonne of CO₂
read.eff: Limit ÷ actual
sayE.low: Voltage {v}, below the thermoneutral voltage {tn}: the electricity does not supply the full ΔH, so the cell has to take heat from its surroundings. Electricity per kg of hydrogen: {kwh}. The limit is {rev}, which corresponds to {min}.
sayE.high: Voltage {v}: electricity per kg of hydrogen is <em>{kwh}</em>, which is {x} times the thermodynamic limit ({min}). The part above the thermoneutral voltage, {heat}, becomes waste heat.
sayD.t: Concentration {c}: separating one mole of CO₂ needs at least {w}, or <em>{wt}</em> per tonne. Each tenfold dilution adds only {dec} to the limit. If the actual energy use is {e}, the thermodynamic limit is only {eff} of it.
:::

Drag the concentration to air's {=ch11.ppm} ppm and the minimum work is {=ch11.w} kJ/mol, or {=ch11.wt} kWh per tonne of carbon dioxide. At the 12% of a power plant's flue gas it is {=ch11.wFlue} kJ/mol. Air is nearly three hundred times more dilute than flue gas, yet the limit is only 3.7 times as high, because the limit depends on the logarithm of concentration. Real gaps are much bigger, and the reason is engineering rather than thermodynamics: moving enormous volumes of air through a sorbent, then heating the sorbent to drive the carbon dioxide out. How much this recovered carbon matters in the large carbon cycle is covered in [[carbon-cycle#step2|the carbon cycle]].

**How these numbers are worked out.** Carbon dioxide in air has a partial pressure of 0.000425 bar, and it is to be collected as pure gas at 1 bar. By chapter 5, μ has to be raised by RT ln(1 ÷ 0.000425) = 2.479 × 7.763 ≈ 19.24 kJ/mol, and that is the minimum work (only a very small part is taken, so the concentration of the air stays the same). Per tonne: 1,000,000 g ÷ 44.01 ≈ 22,722 moles, times 19.24 kJ is about 437,000 kJ, and divided by 3,600 that is 121 kWh. Flue gas: 2.479 × ln(1 ÷ 0.12) = 2.479 × 2.120 ≈ 5.3 kJ/mol. The concentrations differ 282-fold, the two logarithms only by 7.763 ÷ 2.120 ≈ 3.7. {#ch11.k1 .work}

Below, today's situation is sorted into three categories. Each item carries a date; sources and access dates are in this page's folder, in BRIEF.md.

### Established {#h.est .sub3}

- Splitting water into hydrogen and oxygen needs at least {=ch11.minKwh} kWh of electricity per kg of hydrogen at 25 °C (corresponding to {=ch8.erev} V). If the cell does not draw heat from its surroundings, it needs {=ch11.hhvKwh} kWh ({=ch11.etn} V). This is ΔG = −nFE from chapter 8, which no electrolyser can avoid. {#e1}

- **How that number is worked out.** 1 kg of hydrogen is 1,000 ÷ 2.016 ≈ 496 moles, and each needs 2 moles of electrons, so the charge is 496 × 2 × 96,485 ≈ 9.57×10⁷ coulombs. Times 1.229 V that is 1.176×10⁸ joules, and divided by 3.6×10⁶ (the joules in 1 kWh) about 32.7 kWh. The 1.48 V comes from using ΔH = 285.8 kJ/mol in place of ΔG: the heat that could have come from the surroundings is then paid for in electricity too. {#e1k}
- Nitrogen plus hydrogen to ammonia has a negative ΔG° at room temperature ({=ch9.dG298} kJ/mol). The synthesis step itself needs no energy input; what is missing is hydrogen and a good enough catalyst. So the energy budget of "green ammonia" is almost entirely the budget of making hydrogen. {#e2}
- Separating carbon dioxide from air at {=ch11.ppm} ppm needs a minimum work of about {=ch11.w} kJ/mol, or about {=ch11.wt} kWh per tonne. {#e3}
- A catalyst does not change equilibrium, only the rate (chapter 7). Looking for a new catalyst means looking for a path with a lower hill that leads only to the desired product. {#e4}

### Demonstrated {#h.demo .sub3}

- **Scale of water electrolysis.** The IEA's *Global Hydrogen Review 2026*: worldwide electrolyser capacity doubled in 2025 to more than {=ch11.gw} GW; low-emission hydrogen output in 2025 was close to 1 million tonnes, while global hydrogen demand is above 100 million tonnes. {#d1}
- **Efficiency of water electrolysis.** The US Department of Energy hydrogen program's technical targets page: for proton-exchange-membrane electrolysis, the 2022 status was {=ch11.doeStack} kWh per kg of hydrogen for the stack and {=ch11.doeSys} kWh for the whole system. The latter is {=ch11.doeX} times the thermodynamic limit. {#d2}
- **Green ammonia plants.** In July 2025 Envision announced that a green-hydrogen-to-ammonia project in Chifeng, Inner Mongolia, had started, with an annual output of {=ch11.envision} tonnes, powered by wind and solar that are not grid-connected (company announcement, reported by trade media). Saudi Arabia's NEOM project is designed for {=ch11.neom} million tonnes a year; an August 2026 report says the plant has been built and is being commissioned. {#d3}
- **Carbon capture from air.** Climeworks' Mammoth plant in Iceland started in 2024, with a design capacity of {=ch11.mammoth} tonnes per year (Canary Media, 4 June 2024). Occidental's Stratos plant in Texas has a design capacity of {=ch11.stratos} tonnes a year. It was originally due to start at the end of 2024 and has been pushed back repeatedly. According to the transcript of the CEO's remarks on the third-quarter 2026 earnings call (November 2026), it has captured more than two thousand tonnes during trial operation, with full operation expected around the end of the year. {#d4}
- **Carbon dioxide electrolysis.** On 10 June 2026 Twelve announced that its AirPlant One plant in Moses Lake, Washington, had begun operation, producing aviation fuel from carbon dioxide, water and electricity (company announcement). {#d5}
- **Using computation to find catalysts.** OCx24, published in November 2024 by Meta, the University of Toronto and others: {=ch11.ocSamples} catalyst samples were synthesised, {=ch11.ocTested} electrodes were tested, and a machine-learning model was used for {=ch11.ocRelax} million surface-adsorption calculations, which were then matched against experiments. For the hydrogen evolution reaction, the model ranked platinum near the top without having seen any platinum experimental data (arXiv:2411.11783). {#d6}

### Claims, targets and disputes {#h.claim .sub3}

- **Making ammonia directly from nitrogen with electricity.** This is the holy grail of ammonia synthesis: no high temperature or pressure, and no prior hydrogen production. The difficulty lies in chapter 7: in water, electrons more readily go to make hydrogen than to break the triple bond of N<sub>2</sub>. The field has been burned before; many early "successes" were later found to have measured ammonia from contamination, and since 2019 the standards require isotope-labelled nitrogen as a control. The route currently accepted as reliable uses lithium as a mediator. A paper in *Science* in February 2026 reported that at a current density of {=ch11.liJ} mA per cm², {=ch11.liFE}% of the electrons went into making ammonia, with an energy efficiency of {=ch11.liEE}%; during {=ch11.liH} hours of continuous operation the fraction held at about {=ch11.liFE40}% before it began to decline. These figures come from the paper's abstract (*Science*, vol. 391, no. 6786); I have not read the full text and have not seen an independent replication. It is still far from the thousands of hours industry needs. {#c1}
- **Electrolysis targets.** The US Department of Energy's 2026 target for proton-exchange-membrane electrolysis systems is {=ch11.doeTarget} kWh per kg of hydrogen, with an ultimate target of {=ch11.doeUlt} kWh. These are targets, not current status. {#c2}
- **Energy use of air capture.** Climeworks says its third-generation technology halves both the energy and the cost per tonne. Canary Media, which reported this in June 2024, states that the result has not been independently verified, and the company has not published the actual energy use of its plant. Figures in public circulation are of the order of one to two thousand kilowatt-hours per tonne, roughly ten or more times the limit; the model's default uses this order of magnitude and is not a verified measured value. {#c3}
- **Carbon dioxide to fuel.** Making fuel from carbon dioxide and water must at least return the energy released when it burns; that is the lower limit. Companies publish product certifications and emission-reduction ratios. I have not found an independently verified figure for the electricity use of the full process. {#c4}
- **How far computational catalyst discovery can go.** The OCx24 authors themselves note that for carbon dioxide reduction, the agreement between calculated metrics and experiment is weaker than for hydrogen evolution. The model can quickly screen out bad candidates, but it is still some way from directly "computing out" a good catalyst. {#c5}

When reading news of this kind, the model in this chapter offers a yardstick: first compute the thermodynamic lower limit, then see how many times it the reported number is, then ask where the surplus goes. A technology two times over the limit has little room left to improve and competes on the price of equipment; one more than ten times over leaves much more engineering room, but there may also be reasons it cannot be bypassed. This does not predict who will succeed, and it is not investment advice.

## Closing: four questions to ask about any reaction {#ch12}

::: strings
toc: Closing: four questions
:::

Direction, limit, speed and cost are four different questions, and each is governed by its own quantity. {.law}

When you read a headline about a "new process", "new catalyst" or "new battery", or simply want to understand a change in the kitchen or in the body, ask these four questions in order.

{.qs}
- **Will it happen on its own?** Look at ΔG, not at whether heat is released (chapters 1 and 4). ΔG has two terms, and temperature decides which one dominates: an endothermic process that increases entropy goes when it is hot enough; an exothermic process that decreases entropy goes only when it is cold enough. {#q1}
- **How far will it go?** No reaction runs to completion. Equilibrium sits where Q = K (chapters 5 and 6). To go further, you can remove products, change the pressure, or change the temperature to shift K itself; a catalyst cannot help with this. {#q2}
- **How fast?** That is a separate question, governed by how high the hill is, not by ΔG (chapter 7). Many things that are "thermodynamically possible" sit still for ten thousand years; a catalyst addresses only this one question. {#q3}
- **If it will not happen on its own, what pushes it, and what does it cost?** Downhill reactions, electricity and light can all push (chapter 8). The minimum cost is ΔG; the multiple of that which is actually paid is the first yardstick of a technology (chapter 11). {#q4}

The twelve chapters in one paragraph: {#sum.lead}

The world moves toward more arrangements. <em>Entropy</em> counts arrangements; borrowing energy from the surroundings is paid for with the <em>Boltzmann factor</em>; when the surroundings are brought into the account, the criterion becomes <em>ΔG = ΔH − TΔS</em>; splitting it across substances gives the <em>chemical potential</em>, and substances flow from high chemical potential to low until they are level, which is <em>equilibrium</em>, K = e<sup>−ΔG°/RT</sup>. How fast is worked out separately, from the height of the <em>hill</em>. A reaction that will not happen on its own can be <em>tied</em> to a reaction that does move, or to electricity. {#sum.body .sum}

::: footer
Data sources: standard enthalpies of formation and standard entropies at 298.15 K for each substance, and the heat-capacity equations for nitrogen, hydrogen and ammonia (Shomate coefficients), are taken from the NIST-JANAF thermochemical tables, fourth edition (Chase, 1998), held in the NIST Chemistry WebBook (webbook.nist.gov), and from the CODATA Key Values (Cox, Wagman and Medvedev, 1984). The enthalpy of melting of ice, and the data for calcium carbonate and diamond, are from the CRC Handbook of Chemistry and Physics. The equilibrium constant for ammonia was checked point by point against the free energy of formation of ammonia in the JANAF tables. Industry figures come from the IEA's *Ammonia Technology Roadmap* (2021) and *Global Hydrogen Review 2026*, the US Department of Energy hydrogen program's technical targets page, and the sources listed for each item in chapter 11. URLs and access dates (18 November 2026) are recorded in BRIEF.md in this page's folder. {#sources}

Oil and water in chapter 10: the butane values are from Tanford, *The Hydrophobic Effect*, as tabulated in <a href="https://employees.csbsju.edu/hjakubowski/classes/ch331/lipidstruct/LS_1D2_Intro_Hydrophobic_Effect.html" rel="noopener">Biochemistry Online</a>. The table gives the step from water to liquid butane, so the signs are reversed here, and kcal are converted to kJ; the swap of roles in hot water, and the difference between single molecules and large surfaces, follow <a href="https://arxiv.org/abs/physics/0307109" rel="noopener">Ashbaugh and Pratt</a>. {#sources10}

Models: the entropy ledger (Clausius inequality); the Einstein solid's arrangement count and a microcanonical random walk; the Boltzmann distribution obtained directly from reservoir counting; ΔG° = ΔH° − TΔS°; G(ξ) for an ideal-gas mixture; the van 't Hoff equation; the Eyring equation and two-state stochastic dynamics; the Ellingham diagram and ΔG = −nFE; ammonia equilibrium from the Shomate equations and the Temkin–Pyzhev rate equation (activation energy from Dyson and Simon, 1968; prefactor tuned); the regular-solution model; and the minimum separation work for an ideal mixture. Textbooks for reference: Atkins, *Physical Chemistry*; Schroeder, *An Introduction to Thermal Physics*; Dill and Bromberg, *Molecular Driving Forces*. {#models}

This essay was written by AI. The models are simplifications, and each chapter's end notes what was left out; the facts in chapter 11 will go stale, so go by the dates noted. {#ai}
:::
