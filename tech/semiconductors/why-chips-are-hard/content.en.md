---
lang: en
---

::: strings
doc.title: Why Chips Are Getting Harder to Make · An Interactive Essay
doc.desc: From electrons in silicon to 2 nm, high-NA EUV and backside power: ten draggable models that show what holds back transistor density, performance per watt, cost per good die and lithographic resolution.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Technology Principles · Semiconductors · An Interactive Essay {#hero.kicker .kicker tag=div i18n=text}
:::

# Why Chips Are Getting Harder to Make {#hero.title}

::: prose hero-2
From silicon that can be made to conduct,<br>to a fab that costs more than ten billion dollars {#hero.sub .sub}

For fifty years, chips have become faster, more efficient and cheaper every few years, as if that were a law of nature. It is not. Each step meant someone getting around a physical or economic wall. This essay asks only one question: **why is it getting harder to make a faster chip?** I start with why silicon can be made into a switch, then climb one level at a time: diodes, transistors, the rules for shrinking, lithography, node names, the shape of the transistor, wires, yield and cost, and finally stop where the industry actually stands in 2026. Each of the first ten chapters opens with a diagram that shows what the thing looks like, then gives a draggable model that uses the formulas the field really uses, at a smaller scale. {#hero.lead .lead}

This page was written by an AI. The models are the standard ones from textbooks (sources are given after each chapter and at the foot of the page), but they are simplified. The numbers they produce are outputs of the models, not measurements from any production line. Wherever a figure is measured or published by a company, I say where it comes from and when. The last chapter is the part that goes out of date: every item carries a date and is marked as in production, demonstrated, or a company claim. Nothing on this page is investment advice. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: When Silicon Conducts
ch2.title: The pn Junction: A Gate That Opens One Way
ch3.title: The Transistor: A Switch Controlled by Voltage
ch4.title: Shrinking Was Once Free
ch5.title: Printing Lines Finer Than the Light That Prints Them
ch6.title: EUV (Extreme Ultraviolet): Why One Scanner Is So Hard to Build
ch7.title: There Is No 3 Nanometre in “3 nm”
ch8.title: Changing the Shape of the Transistor
ch9.title: Wires Become the Bottleneck
ch10.title: Yield and Cost: Why Big Chips Are Expensive
ch11.title: Where the Frontier Is (as of November 2026)
ch12.title: How to Read a Chip News Story
:::

## Before the Formulas: Five Small Tools {#tools.title}

::: prose tools
There are formulas in this essay. They need ordinary arithmetic, square roots and the five things below, not much more. Around each one I say what question it answers, what every letter is, and how it works out step by step with real numbers. You do not have to study anything first: start with chapter 1, and open this list when something trips you up. {#tools.p0}
:::

::: strings
tools.open: Open the five: very large and small numbers, the electron volt, kelvin and kT, e to the minus x, ln
:::

::: prose tools-list
{.sym compact=1}
- **Very large and very small numbers.** 10¹⁶ is a 1 followed by 16 zeros, and 10⁻⁹ is one billionth. The small letters in front of units are short forms of the same thing: k (kilo) is 10³, M (mega) is 10⁶, G (giga) is 10⁹; m (milli) is 10⁻³, µ (micro) is 10⁻⁶, n (nano) is 10⁻⁹, p (pico) is 10⁻¹², f (femto) is 10⁻¹⁵. So 1 nm (nanometre) is a billionth of a metre, and 1 mV (millivolt) is a thousandth of a volt. {#tools.l1}
- **The electron volt (eV).** A very small amount of energy: what one electron gains when a voltage of 1 volt pushes it across, equal to 1.602×10⁻¹⁹ joules. It is the handy unit for a single electron or a single photon, because the numbers stay readable. {#tools.l2}
- **Kelvin (K) and kT.** Temperature in kelvin is the Celsius temperature plus 273, so 300 K is about 27 °C, which this page treats as “room temperature”. The hotter something is, the harder its atoms jiggle. How much energy is one typical share of that jiggling? It is kT: k is Boltzmann's constant, 8.617×10⁻⁵ electron volts per kelvin, and multiplied by 300 it gives 0.02585 electron volts. {#tools.l3}
- **e<sup>−x</sup>: one more cut for every step.** e is about 2.718. Each time x grows by 1, e<sup>−x</sup> falls to 1/2.718 of what it was, about 37%; each time x grows by 2.303, it falls to a tenth. So x only has to reach 20.7 for one billionth to be left. Anything where “a little more means the same cut again” is written this way, and is called **exponential**. {#tools.l4}
- **ln: the question asked backwards.** ln y asks “e to what power gives y?” and is called the natural logarithm. For example, ln 10 = 2.303. It turns multiplying into adding: ln 100 = ln 10 + ln 10 = 4.605. {#tools.l5}
:::

::: prose ch1
Pure silicon barely conducts. Add a tiny amount of impurity and its conductivity can rise several hundred thousand times. Every chip rests on being able to decide, on purpose, where current flows. {#ch1.law .law}

Copper has plenty of electrons that can move at any time, so it always conducts. Glass has none, so it never does. Silicon sits between the two: its electrons are held in chemical bonds between atoms, and to break free one needs about 1.12 electron volts of energy, called the **band gap**. A freed electron can move, and the gap it leaves behind, a **hole**, can move too. Both carry current. {#ch1.p1}

An electron volt (eV) is a very small amount of energy: what one electron gains when 1 volt pushes it across. It is the right size of unit for a single electron. {#ch1.ev}
:::

::: prose ch1-hole
### Why an Empty Place Can Carry Current {#ch1.hole.t .sub3}

An electron leaves and an empty place stays behind. There is nothing in it, so how can it move? Picture a full row of chairs with just one chair empty. The person to its right shifts over and sits down, so now their old chair is empty; then the next person to the right shifts over. Each person has moved only one chair to the left, yet what you see is an “empty chair” travelling right along the row. The chairs did not move, the people did. But “the empty place moved five chairs right” is shorter than “five people each moved one chair left”. {#ch1.hole.p1}

Silicon works the same way. Neighbouring bonds are identical, so an electron in the next bond needs almost no extra energy to hop into the empty place, and the empty place can travel on step by step. Connect a battery and the negatively charged electrons are pulled towards the positive terminal, so the empty place heads towards the negative one. {#ch1.hole.p2}

The empty place also carries a charge. A piece of silicon starts out neutral: the positive charge of the nuclei exactly cancels the negative charge of the electrons. Wherever one electron is missing, one unit of positive charge is left uncancelled. Wherever the empty place goes, that positive charge shows up with it. Positive charge moving towards the negative terminal is a current, and it is in the same direction as the current of electrons moving the other way. So physicists simply treat the empty place as a particle with a positive charge, and that is a **hole**. The reverse is worth noticing too: with no empty place at all, every chair is taken, nobody can shift, and those electrons carry no current. {#ch1.hole.p3}
:::

::: prose ch1-2
### How Many Electrons Break Free {#ch1.count.t .sub3}

In a piece of pure silicon at room temperature, how many electrons manage to break free? You can estimate it the way you would estimate the audience upstairs in a theatre: **number of seats × the chance that each seat is taken**. Electrons held in bonds are like people downstairs, and that floor is called the **valence band**. Freed electrons are like people upstairs, and that floor is called the **conduction band**. Between the two floors there are no seats at all, and that empty stretch is the band gap. Physics calls a “seat” a **state**, and each state holds at most one electron. Chance first, then seats. To get upstairs, an electron needs enough energy to cross the gap. {#ch1.count.p1}

This energy comes from heat. The atoms jiggle all the time, and once in a while an electron gets a share large enough to take it upstairs. At temperature T, the probability that a state of energy E holds an electron is given by the **Fermi–Dirac distribution**: {#ch1.p2}

f(E) = 1 ÷ (1 + e<sup>(E−E<sub>F</sub>)/kT</sup>) {#ch1.count.eq1 .eq}

{.sym compact=1}
- f(E): the chance that this seat holds an electron, a number between 0 and 1, with no unit. {#ch1.count.s1}
- E: the energy of this seat, in electron volts. The higher the seat, the harder it is to reach. {#ch1.count.s2}
- E<sub>F</sub>: the **Fermi level**, a dividing line in energy, also in electron volts. A seat exactly on the line is taken half the time; seats below it are mostly taken, and seats above it are mostly empty. In pure silicon the line sits almost exactly in the middle of the band gap. {#ch1.count.s3}
- k and T: Boltzmann's constant and the temperature in kelvin. Multiplied together, kT is one share of thermal jiggling. {#ch1.count.s4}
- e: a fixed number, about 2.718. e<sup>x</sup> means x of them multiplied together, so each time x grows by 1 you multiply by 2.718 once more. (More in <a href="#tools">Five Small Tools</a>.) {#ch1.count.s5}

Only one ratio in the formula really matters, (E−E<sub>F</sub>)/kT: how many shares of heat this seat lies above the line. Try a few values. At 0 shares, e⁰ = 1 and the chance is 1 ÷ (1+1) = 50%. At 1 share it is 1 ÷ (1+2.718) = 27%, at 3 shares 4.7%, and at 5 shares 0.67%. The 1 in the denominator keeps the chance from going above 1, because two electrons cannot sit in one seat. Many shares up, that 1 can be ignored, and what is left is the **Boltzmann factor** e<sup>−(E−E<sub>F</sub>)/kT</sup>: each extra share of heat multiplies the chance by 1/2.718 once more. Why repeated multiplying? Borrowing two shares of heat from the surroundings is like having the luck of borrowing one share twice in a row, so the two chances multiply. {#ch1.count.p2}

At room temperature kT is only 0.026 electron volts. The seats of the conduction band start at the top of the gap, and in pure silicon the line is in the middle of the gap, so even the lowest seat upstairs is half a band gap above the line. More exactly the gap is 1.1245 electron volts wide, and 1.1245 ÷ 2 = 0.562 electron volts, which is about 22 kT (0.562 ÷ 0.02585 = 21.75). The chance is e<sup>−21.75</sup> = 3.6×10⁻¹⁰, or one electron for roughly every 2.8 billion seats. The probability is tiny, but not zero. {#ch1.count.p3}

Now the seats. The effective number of seats per cubic centimetre near the bottom of the conduction band is written N<sub>c</sub>, and for silicon at 300 K it is 2.86×10¹⁹. Near the top of the valence band it is N<sub>v</sub>, 2.66×10¹⁹. (The seats are really spread over a stretch of energy; “effective” means how many there would be if they were all gathered at the edge.) Multiplying seats by chance gives one formula for electrons and one for holes. A hole is an empty seat downstairs, so its chance depends on how far the seat lies below the line: {#ch1.count.p4}

n = N<sub>c</sub> · e<sup>−(E<sub>c</sub>−E<sub>F</sub>)/kT</sup><br>p = N<sub>v</sub> · e<sup>−(E<sub>F</sub>−E<sub>v</sub>)/kT</sup> {#ch1.count.eq2 .eq}

Here n and p are the numbers of electrons and holes per cubic centimetre, E<sub>c</sub> is the energy at the bottom of the conduction band, and E<sub>v</sub> is the energy at the top of the valence band. {#ch1.count.p5}
:::

::: prose ch1-two
### Where the 2 in the Formula Comes From {#ch1.two.t .sub3}

Both formulas above need the exact position of the line E<sub>F</sub>. There is a way around that, and three steps give the number of carriers in a piece of pure silicon: {#ch1.two.p1}

{.plain .steps compact=1}
1. Multiply n by p. The two distances in the exponents add up, E<sub>F</sub> cancels exactly, and what remains is E<sub>c</sub>−E<sub>v</sub>, the whole band gap E<sub>g</sub>: n·p = N<sub>c</sub>N<sub>v</sub>·e<sup>−E<sub>g</sub>/kT</sup>. {#ch1.two.s1}
2. In pure silicon every electron that breaks free leaves one hole, so n and p must be equal. That shared number is called the **intrinsic carrier density**, written n<sub>i</sub>. A “carrier” is anything that can move and take charge with it, so electrons and holes both count; “intrinsic” means the silicon's own, with no help from impurities. {#ch1.two.s2}
3. So n<sub>i</sub> × n<sub>i</sub> = N<sub>c</sub>N<sub>v</sub>·e<sup>−E<sub>g</sub>/kT</sup>. Take the square root of both sides: {#ch1.two.s3}

n<sub>i</sub> = √(N<sub>c</sub>N<sub>v</sub>) · e<sup>−E<sub>g</sub>/2kT</sup> {#ch1.two.eq .eq}

The 2 comes from the square root: e<sup>−E<sub>g</sub>/2kT</sup> multiplied by itself is exactly e<sup>−E<sub>g</sub>/kT</sup>. In plain words, paying the energy of one whole band gap buys a **pair** of carriers, one electron and one hole, so each of them costs half. √(N<sub>c</sub>N<sub>v</sub>) works the same way: the two floors have different numbers of seats, and this is a kind of average of the two. {#ch1.two.p2}

Put in the numbers. √(2.86×10¹⁹ × 2.66×10¹⁹) = 2.76×10¹⁹. E<sub>g</sub>/2kT is the 21.75 from before, and e<sup>−21.75</sup> = 3.585×10⁻¹⁰. Multiply the two and n<sub>i</sub> = 9.9×10⁹ per cubic centimetre. When the temperature rises, kT grows, 21.75 shrinks, and n<sub>i</sub> climbs fast. The wider the band gap, the smaller n<sub>i</sub>; wide enough, and the material is an insulator. {#ch1.two.p3}

For how temperature relates to jiggling, see <a href="../../../physics/thermal/kinetic-theory/">The Microscopic Picture of Gas Pressure</a>; for why energy comes in packets, see <a href="../../../physics/modern/quantum-basics/">Quantum Basics</a>. {#ch1.two.p4}
:::

::: prose ch1-dope
### Doping: Swapping One Atom in Millions {#ch1.dope.t .sub3}

A silicon atom has 4 electrons in its outer layer, exactly enough for one bond with each of its four neighbours. Swap one silicon atom for phosphorus, which has 5 outer electrons: 4 go into bonds, and the fifth has no bond to sit in. Room-temperature heat is enough to set it free, and it leaves no hole behind. Silicon treated this way is called **n-type** (n for negative). Swap in boron instead: it has only 3, so one of the four bonds is short of an electron, and that is a ready-made hole. This is **p-type** (p for positive). {#ch1.dope.p1}

What doping moves is the line E<sub>F</sub>. But E<sub>F</sub> already cancelled in step 1 above, so **n·p = n<sub>i</sub>²** still holds in doped silicon: more of one means proportionally less of the other. With 10¹⁶ phosphorus atoms per cubic centimetre there are 10¹⁶ electrons, and only (9.9×10⁹)² ÷ 10¹⁶ ≈ 9.8×10³ holes, fewer than ten thousand. Chapter 2 will use this relation. {#ch1.dope.p2}
:::

::: strings
dg.hole.cap: Figure 1. How a hole moves (schematic: only one row of bonds is drawn). The four rows are four moments in time, and each cell is a place for an electron in a bond. At each step the electron to the right of the empty place moves one cell left, so the empty place moves one cell right. The positive terminal is on the left and the negative one on the right.
dg.hole.aria: Schematic of one row of bonds at four moments. Every cell holds an electron except one empty cell. At each step the electron to the right of the empty cell hops left into it, so the empty cell moves one place right, from the third cell to the sixth. The positive terminal is marked on the left and the negative terminal on the right.
dg.hole.time: Time runs downwards
dg.hole.e: Filled dots are electrons: one at a time hops one cell left (towards +)
dg.hole.h: The red ring is the empty place, the hole: it seems to travel right (towards −)
dg.seats.cap: Figure 2. Seats × chance (schematic: energies are to scale, but there are far too many seats to draw, so only a few are shown). In pure silicon the Fermi level is in the middle of the band gap, half a gap from either side. Both results are about 10¹⁰; the exact 9.9×10⁹ comes from the three steps below.
dg.seats.aria: Energy diagram. At the top is the conduction band, where very few seats hold an electron. At the bottom is the valence band, where almost every seat is taken and very few are empty. Between them is the band gap with no seats, 1.1245 electron volts wide. The Fermi level is in the middle, 0.562 electron volts from either side, which is 21.75 kT.
dg.seats.c: Conduction band: {N} seats
dg.seats.c2: × chance {f} ≈ 10¹⁰ electrons
dg.seats.v: Valence band: {N} seats
dg.seats.v2: × chance of empty {f} ≈ 10¹⁰ holes
dg.seats.half: Half the gap: {e} eV = {k} kT
dg.seats.ef: Fermi level EF
dg.seats.none: Band gap: no seats
dg.lattice.cap: Figure 3. A single impurity atom in a silicon crystal (schematic: real silicon is three-dimensional, with four neighbours per atom, and is flattened here into a plane). Phosphorus has one more valence electron than silicon. The extra electron is in no bond, so it can move freely. Boron has one fewer, leaving a gap in one bond into which a neighbouring electron can hop, which amounts to the gap moving.
:::

::: prose ch1-3
### How Many Electrons Silicon Has to Conduct With {#ch1.model.title}

Drag the temperature and the doping concentration, and choose phosphorus (extra electrons, n-type) or boron (extra holes, p-type). The upper plot is the band diagram: the closer the Fermi level E<sub>F</sub> (gold line) is to the bottom of the conduction band E<sub>c</sub>, the more electrons there are; E<sub>v</sub> is the top of the valence band. The curve on the right is the Fermi–Dirac distribution. The lower plot shows electron and hole densities against temperature, and the vertical line marks the temperature you chose. {#ch1.model.how .how}

The “intrinsic level” in the readouts is where the Fermi level sits in pure silicon, almost exactly mid-gap. Phosphorus pushes the Fermi level up and the reading is positive; boron pulls it down and the reading is negative. {#ch1.model.how2 .how}
:::

::: strings
ch1.model.aria: Above: silicon band diagram and Fermi–Dirac distribution. Below: log plot of electron and hole densities against temperature
ch1.leg.n: Electrons n
ch1.leg.p: Holes p
ch1.leg.ni: Intrinsic density nᵢ
ch1.ctl.T: Temperature
ch1.ctl.N: Doping concentration
ch1.ctl.type: Dopant type
ch1.type.n: Phosphorus (n-type)
ch1.type.p: Boron (p-type)
ch1.read.n: Electron density (per cm³)
ch1.read.p: Hole density (per cm³)
ch1.read.ef: Fermi level relative to intrinsic level
ch1.read.rho: Resistivity (mobility at 300 K)
:::

::: prose ch1-4
At 300 K the model gives an intrinsic density of 9.9×10⁹ per cm³ (measured values in the literature lie between 9.65×10⁹ and 1.0×10¹⁰). Pure silicon's resistivity at this point is about 3.5×10⁵ Ω·cm. Add 10¹⁶ per cm³ of phosphorus, about one dopant atom for every 5 million silicon atoms, and the resistivity falls to 0.56 Ω·cm, **a drop of about 600,000 times**. That is what semiconductor means: whether a material conducts is decided by a very small amount of impurity, placed where you want it. {#ch1.p3}

**Resistivity** ρ says how strongly a material resists current. It is the resistance of a cube 1 centimetre on a side, measured from one face to the opposite face, in Ω·cm (ohm-centimetres). {#ch1.rho.p0}

Temperature is the other lever. Near room temperature, every rise of about 9 K doubles the intrinsic density. In silicon doped at 10¹⁶, thermal carriers match the dopant supply at about 649 K (about 376 °C), and past that point the doping no longer controls anything. Chips run far below this, but the exponential comes back in chapter 3 in the form of leakage. {#ch1.p4}
:::

::: strings
ch1.work: Work it out: the two resistivities, and where 9 K and 649 K come from
:::

::: prose ch1-work
The more carriers there are and the faster they move, the less the material resists, so both go in the denominator: {#ch1.rho.p1}

ρ = 1 ÷ [q · (n·μ<sub>n</sub> + p·μ<sub>p</sub>)] {#ch1.rho.eq .eq}

q is the charge of one electron, 1.602×10⁻¹⁹ coulombs; n and p are the numbers of electrons and holes per cubic centimetre; μ is the **mobility**, how fast a carrier moves for the same electric field, in cm²/(V·s). In pure silicon μ<sub>n</sub> is 1330 for electrons and μ<sub>p</sub> is 495 for holes, so ρ = 1 ÷ [1.602×10⁻¹⁹ × 9.9×10⁹ × (1330+495)] ≈ 3.5×10⁵. With 10¹⁶ phosphorus atoms added, the impurities slow the electrons a little and μ<sub>n</sub> falls to 1107, but there are a million times more of them: ρ = 1 ÷ [1.602×10⁻¹⁹ × 10¹⁶ × 1107] = 0.56. The holes are too few to matter. {#ch1.rho.p2}

“Doubles every 9 K” and “649 K” both come from the same n<sub>i</sub> formula with a different temperature put in. At 309 K, n<sub>i</sub> is 2.0×10¹⁰, about twice its value at 300 K. At 649 K three things have changed together: the effective number of seats grows as the 1.5th power of T, to 3.2 times as many; the band gap narrows to 1.015 electron volts; and kT rises to 0.0559 electron volts. So E<sub>g</sub>/2kT falls from 21.75 to 9.07, and n<sub>i</sub> rises to 1.0×10¹⁶, as many as the phosphorus atoms added. {#ch1.rho.p3}

If you check n<sub>i</sub> yourself, use 1.1245 for E<sub>g</sub> and 0.02585 for kT. Round them first to 1.12 and 0.026 and you get 1.2×10¹⁰: the exponential magnifies tiny differences. {#ch1.rho.p4}
:::

::: prose ch1-5
Simplifications: all impurities are assumed to be ionised (not true below about 100 K); band-gap narrowing at heavy doping is ignored; mobility is the empirical Caughey–Thomas (1967) fit at 300 K and does not vary with temperature; the band gap E<sub>g</sub>(T) uses the Varshni formula. N<sub>c</sub> and N<sub>v</sub> are taken at 300 K as 2.86×10¹⁹ and 2.66×10¹⁹ per cm³, the pair given by Sze and Lee, Semiconductor Devices: Physics and Technology, 3rd edition. The same book lists an intrinsic density of 9.65×10⁹; the formula on this page gives 9.9×10⁹, about 2% higher. Textbooks and databases do not agree on these two numbers: Green (1990) gives N<sub>v</sub> as 3.1×10¹⁹, and the Ioffe Institute database gives 3.2×10¹⁹ and 1.8×10¹⁹, which put into the same formula give 8.6×10⁹. {#ch1.limit .take}

What the names above mean: the Varshni formula is an empirical formula fitted to measurements, E<sub>g</sub>(T) = 1.17 − 4.73×10⁻⁴ × T² ÷ (T+636), in electron volts; it gives 1.1245 at 300 K, and the gap narrows as the temperature rises. The Caughey–Thomas fit is the curve that says how mobility falls as impurities are added. “Ionised” means that the impurity atom has already given up its electron (phosphorus) or taken one in (boron). {#ch1.gloss .take}
:::

::: strings
ch1.unit.ev: {v} eV
ch1.unit.rho: {v} Ω·cm
ch1.unit.T: {k} K ({c} °C)
ch1.unit.none: undoped
ch1.unit.N: {v} /cm³
ch1.cv.E: Energy
ch1.cv.Ec: Conduction Ec
ch1.cv.Ev: Valence Ev
ch1.cv.Ef: Fermi EF
ch1.cv.f: f(E)
ch1.cv.T: Temperature (K)
ch1.cv.dens: Density (/cm³)
ch1.say.intrinsic: Undoped: electrons and holes are equal in number, both <em>{ni}</em> per cm³, all from thermal excitation. A cubic centimetre of silicon holds 5×10²² atoms, so on average there is one free electron for every {per} atoms.
ch1.say.extrinsic.n: With {N} per cm³ of phosphorus, on average one impurity atom sits among every {per} silicon atoms. Yet the electron density already equals the impurity density, {x} times the intrinsic density of {ni}. Who carries the current is your choice, not the temperature's.
ch1.say.extrinsic.p: With {N} per cm³ of boron, on average one impurity atom sits among every {per} silicon atoms. Yet the hole density already equals the impurity density, {x} times the intrinsic density of {ni}. Who carries the current is your choice, not the temperature's.
ch1.say.near: At {T} K the temperature is close to this silicon's “intrinsic temperature” of {Ti} K. Thermally generated carriers are about to match what the impurities supply, and the doping is starting to lose control.
ch1.say.hot: At {T} K the temperature is above the intrinsic temperature of {Ti} K. Thermal excitation now makes more electrons and holes than the impurities do, and the difference between n-type and p-type is disappearing. At this temperature a chip is no longer a chip.
:::

::: prose ch2
Join p-type and n-type silicon and a voltage wall forms at the boundary by itself. Each rise of about 60 millivolts in the forward bias multiplies the current crossing the wall by ten. {#ch2.law .law}

The n-type side has many electrons, the p-type side has many holes. Once they are joined, electrons diffuse into the p region and holes diffuse into the n region, and they cancel each other at the boundary. That leaves a layer with no free carriers, only fixed charged impurity ions, called the **depletion region**. These ions create an electric field that pushes later carriers back, until diffusion and field balance. The voltage that corresponds to this field is the **built-in potential**, written V<sub>bi</sub> (bi for built-in). {#ch2.p1}

Diffusion needs nobody to push. One side is crowded and the other is empty, and everybody wanders at random, so more of them cross from the crowded side than come back from the empty one. {#ch2.diff}
:::

::: prose ch2-wall
### How High the Wall Is {#ch2.wall.t .sub3}

How high must the wall be for the two sides to balance? Count heads again. The n side has 10¹⁶ electrons per cubic centimetre. The p side is doped with 10¹⁷ boron atoms, so by n·p = n<sub>i</sub>² from chapter 1 it has only 9.8×10¹⁹ ÷ 10¹⁷ ≈ 980 electrons. The two sides differ by a factor of ten trillion (10¹³). The wall must be high enough that only one electron in ten trillion gets over it from the n side; then the traffic both ways is equal. {#ch2.wall.p1}

To climb a wall of V volts, an electron must pay an energy qV, and the fraction that can climb it is the Boltzmann factor from chapter 1, e<sup>−qV/kT</sup>. The n side has N<sub>D</sub> electrons and the p side has n<sub>i</sub>² ÷ N<sub>A</sub>; divide the first by the second and the ratio of the crowds is N<sub>A</sub>N<sub>D</sub> ÷ n<sub>i</sub>². Let the wall exactly make up for that ratio, then use ln to work back to the voltage (ln asks “e to what power gives this number?”): {#ch2.wall.p2}

e<sup>qV<sub>bi</sub>/kT</sup> = N<sub>A</sub>N<sub>D</sub> / n<sub>i</sub>²<br>V<sub>bi</sub> = (kT/q) · ln(N<sub>A</sub>N<sub>D</sub> / n<sub>i</sub>²) {#ch2.wall.eq .eq}

{.sym compact=1}
- V<sub>bi</sub>: the built-in potential, that is, the height of the wall, in volts. {#ch2.wall.s1}
- kT/q: one share of heat turned into a voltage. q is the charge of one electron. An electron climbing 1 volt pays exactly 1 electron volt, so when kT = 0.02585 electron volts, kT/q is 0.02585 volts: the same number in another unit. {#ch2.wall.s2}
- N<sub>A</sub>: boron atoms per cubic centimetre on the p side. A stands for acceptor, an atom that takes an electron in. {#ch2.wall.s3}
- N<sub>D</sub>: phosphorus atoms per cubic centimetre on the n side. D stands for donor, an atom that gives an electron away. {#ch2.wall.s4}
- n<sub>i</sub>: the intrinsic carrier density of chapter 1, 9.9×10⁹ per cubic centimetre at 300 K. {#ch2.wall.s5}

Work it through with 10¹⁷ on the p side and 10¹⁶ on the n side: {#ch2.wall.p3}

{.plain .steps compact=1}
1. Multiply the two dopings: 10¹⁷ × 10¹⁶ = 10³³. {#ch2.wall.c1}
2. Square n<sub>i</sub>: (9.887×10⁹)² = 9.78×10¹⁹. {#ch2.wall.c2}
3. Divide, to get the ratio of the two crowds: 10³³ ÷ 9.78×10¹⁹ = 1.023×10¹³. {#ch2.wall.c3}
4. Ask what power of e gives that: ln(1.023×10¹³) = 29.96. So the wall is 29.96 shares of heat high. {#ch2.wall.c4}
5. Each share is worth 0.02585 volts: 29.96 × 0.02585 = 0.774 volts. {#ch2.wall.c5}

Why does it look like this? The two dopings are multiplied because each side does its part: the more doping, the larger the ratio of the crowds. We divide by n<sub>i</sub>² because it sets how many there were on the sparse side to begin with; when the temperature rises, n<sub>i</sub> grows, the gap between the crowds narrows, and the wall actually gets lower. We take a logarithm because every extra share of heat in height cuts the number of climbers once more: multiplying the crowd only adds to the height. Make the doping on one side ten times heavier and the wall rises by just ln 10 × 0.02585 = 0.0595 volts, about 60 millivolts. {#ch2.wall.p4}
:::

::: prose ch2-2
### What a Voltage Does to It {#ch2.diode.t .sub3}

Apply a forward voltage and the wall gets lower, and the carriers that get over it grow as the Boltzmann factor e<sup>qV/kT</sup>. Apply a reverse voltage and the wall gets higher, and almost no current flows. This is the **Shockley diode equation** I = I<sub>s</sub>(e<sup>qV/kT</sup> − 1). To picture the field in the depletion region, compare it with the page on <a href="../../../physics/electromagnetism/electric-fields/">Electric Fields</a>. {#ch2.p2}

{.sym compact=1}
- I: the current through the junction, in amperes. V: the applied voltage, positive for forward. {#ch2.diode.s1}
- e<sup>qV/kT</sup>: the applied voltage lowers the wall by V volts, and this is how many times more carriers get over. {#ch2.diode.s2}
- − 1: the share that flows back from the other side at the same time. With no voltage, e⁰ − 1 = 0: traffic both ways is equal, and there is no current. {#ch2.diode.s3}
- I<sub>s</sub>: the **saturation current**, the small leakage left in reverse, set by doping, area and n<sub>i</sub>². For the default junction of the model below it is 5.7×10⁻¹⁶ amperes. {#ch2.diode.s4}

Try two values. Forward 0.6 volts: 0.6 ÷ 0.02585 = 23.2 shares of heat, e<sup>23.2</sup> ≈ 1.2×10¹⁰, and multiplied by I<sub>s</sub> that is about 6.9×10⁻⁶ amperes, or 6.9 microamperes. Reverse 2 volts: e<sup>−77</sup> is so small that it counts as 0, only −1 is left in the bracket, and the current is −I<sub>s</sub>, however much more reverse voltage you add. The same junction differs by a factor of ten billion between its two directions. {#ch2.diode.p1}
:::

::: strings
dg.junction.cap: Figure 4. A pn junction with no applied voltage (the depletion region's width on each side is drawn in the ratio the model below gives for the default doping; the rest is schematic). Open circles are holes and filled dots are electrons. The circled − and + are fixed impurity ions that have lost their carriers. The two sides carry equal total charge, so the more lightly doped n side depletes more widely.
:::

::: prose ch2-3
### A Silicon pn Junction {#ch2.model.title}

Drag the doping on each side and the applied voltage (positive is forward). The upper plot is the band energy across the junction, with the depletion region in grey. The lower plot is the absolute value of the current against voltage (log scale), and the gold dot marks the present voltage. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Above: pn-junction band energies and depletion region. Below: log plot of diode current against voltage
ch2.ctl.na: p-side doping N<sub>A</sub>
ch2.ctl.nd: n-side doping N<sub>D</sub>
ch2.ctl.v: Applied voltage
ch2.read.vbi: Built-in potential
ch2.read.w: Depletion width
ch2.read.e: Peak field
ch2.read.i: Current (junction 100 µm on a side)
:::

::: prose ch2-4
With the default doping (10¹⁷ on the p side, 10¹⁶ per cm³ on the n side), the built-in potential is 0.774 V and the depletion width at zero bias is 332 nm. Apply a 2 V reverse bias and it widens to 628 nm. At room temperature the forward current needs an extra ln10·kT/q = **59.5 millivolts** to grow tenfold, and at 350 K this becomes 69.4 millivolts. The number has nothing to do with doping, area or material details. It comes only from the Boltzmann factor. {#ch2.p3}

### Where the 60 Millivolts Come From {#ch2.calc.t .sub3}

For ten times the current you need e<sup>qV/kT</sup> = 10, that is, qV/kT = ln 10 = 2.303, so V = 2.303 × 25.85 millivolts = 59.5 millivolts. {#ch2.calc.p1}

Remember this 60 millivolts. In the next chapter it returns under the name “subthreshold swing,” and it is why supply voltages have stopped falling over the past two decades. {#ch2.p4}
:::

::: strings
ch2.work: Work it out: why the depletion region is 332 nanometres wide
:::

::: prose ch2-work
The wall is built from charged impurity ions, and this formula answers: how wide must the depletion region be to build a wall that high? {#ch2.calc.p2}

W = √[2 · ε<sub>si</sub> · V<sub>wall</sub> · (N<sub>A</sub>+N<sub>D</sub>) ÷ (q · N<sub>A</sub> · N<sub>D</sub>)] {#ch2.calc.eq .eq}

W is the width, in centimetres. V<sub>wall</sub> is the present height of the wall, the built-in potential minus the applied voltage. N<sub>A</sub>, N<sub>D</sub> and q are as above. ε<sub>si</sub> is the **permittivity** of silicon, which says how strong a field a given charge can hold up inside it (the larger it is, the weaker the field): 1.036×10⁻¹² farads per centimetre. {#ch2.calc.p3}

{.plain .steps compact=1}
1. The first part: 2 × 1.036×10⁻¹² × 0.774 = 1.60×10⁻¹². {#ch2.calc.c1}
2. The second part: (10¹⁷+10¹⁶) ÷ (1.602×10⁻¹⁹ × 10³³) = 686.6. {#ch2.calc.c2}
3. Multiplied, 1.10×10⁻⁹. The square root is 3.32×10⁻⁵ centimetres, which is 332 nanometres. {#ch2.calc.c3}
4. At 2 volts reverse the wall is 0.774 + 2 = 2.774 volts, 3.58 times as high, but the width grows only √3.58 = 1.89 times, to 628 nanometres. {#ch2.calc.c4}

Why a square root? A wider depletion region holds more charge, so its field is stronger, and the path across it is longer too. Voltage is field times distance, so the height of the wall goes up as the square of the width. Turned around, the width is the square root of the height. The “peak field” in the readouts is 2 × wall height ÷ width; with no applied voltage it is about 47 kV/cm, or 47,000 volts per centimetre. {#ch2.calc.p4}
:::

::: prose ch2-5
The model is an abrupt junction with the depletion approximation and an ideal diode: recombination current in the depletion region, high injection and series resistance are not included. The minority-carrier lifetime is taken as 1 µs and affects only the size of I<sub>s</sub>, not the 60 millivolt slope. {#ch2.limit .take}

What the names mean: an “abrupt junction” is one where the doping switches from p to n in a single step. The “depletion approximation” treats the depletion region as having no carriers at all. “Minority carriers” are electrons on the p side and holes on the n side, few in number, and their “lifetime” is how long they last on average before being cancelled. “High injection” is a current so large that the minority is no longer a minority. {#ch2.gloss .take}
:::

::: strings
ch2.unit.v: {v} V
ch2.unit.nm: {v} nm
ch2.unit.um: {v} µm
ch2.unit.kvcm: {v} kV/cm
ch2.cv.x: Position
ch2.cv.E: Electron energy
ch2.cv.p: p region
ch2.cv.n: n region
ch2.cv.v: Voltage (V)
ch2.cv.i: |Current| (A)
ch2.say.fwd: Forward {v} V: the wall drops from {vbi} V to {vb} V, and the current is {i}. Another 60 millivolts or so and the current will be ten times larger.
ch2.say.flat: Forward {v} V is close to or above the built-in potential of {vbi} V: the wall is almost flattened. The ideal diode equation gives {i} here, but in a real junction series resistance and high-injection effects limit the current, so it does not keep rising as this formula says.
ch2.say.zero: No applied voltage: diffusion and the field balance exactly, so there is no net current. The wall is {vbi} V high and the depletion region is {w} wide.
ch2.say.rev: Reverse {v} V: the wall rises to {vb} V, the depletion region widens to {w}, and only a leakage current of {i} remains. The gate is shut, but not sealed.
:::

::: prose ch3
A transistor does not switch off all at once. Each drop of one swing in gate voltage cuts the leakage only tenfold, and at room temperature that swing cannot be smaller than 60 millivolts. {#ch3.law .law}

A MOSFET (metal–oxide–semiconductor field-effect transistor) is the junction of chapter 2 with a gate added: an electrode on top of a very thin insulating layer. When the gate voltage exceeds the **threshold voltage** V<sub>t</sub>, the silicon surface under the gate inverts, a conducting channel forms between source and drain, and the switch turns on. <a href="../../../computing/systems/switches-that-compute/#ch1">How a Pile of Switches Learned to Do Arithmetic</a> explains that connecting switches like this makes any logic possible. This chapter looks only at how good one switch is. {#ch3.p1}

How can the gate control the current through an insulating layer? A positive gate voltage pulls the negatively charged electrons in the silicon towards the surface and pushes the positively charged holes away. When the voltage is high enough, electrons outnumber holes in a thin layer at the surface, and the surface of p-type silicon behaves like n-type. That is what “inverts” means. “Field effect” says exactly this: the electric field does the work, and no current has to cross the insulator. The **source** is the end the electrons leave from, the **drain** is the end they arrive at, and the t in V<sub>t</sub> stands for threshold. {#ch3.gate}
:::

::: prose ch3-2
### The Little Current That Will Not Switch Off {#ch3.swing.t .sub3}

A good switch needs two things: a large current when on (I<sub>on</sub>, which sets speed) and a small current when off (I<sub>off</sub>, which sets standby power draw). The trouble is that below V<sub>t</sub> the current does not drop to zero at once. It decays exponentially, like a diode: the number of electrons that get over the source-side barrier is still set by the Boltzmann factor. Each reduction of the gate voltage by S = n·(kT/q)·ln10 cuts the current tenfold. S is called the **subthreshold swing**. n ≥ 1 describes how completely the gate controls the channel potential; with n = 1, S is the 59.5 millivolts of chapter 2. {#ch3.p2}

The question this formula answers is: how many millivolts must the gate voltage drop for the leakage to fall to a tenth? Each of the three factors has one job: {#ch3.swing.p1}

{.sym compact=1}
- kT/q: one share of heat turned into a voltage, 25.85 millivolts at 300 K. Once the temperature is set, so is this. {#ch3.swing.s1}
- ln 10 = 2.303: for the current to fall to a tenth, the wall must rise by 2.303 shares of heat. This is mathematics and cannot be changed. {#ch3.swing.s2}
- n: the **control factor**, with no unit. The gate works through an insulator, and only part of its voltage reaches the channel. n = 1.2 means the gate must change by 1.2 millivolts for the wall in the channel to change by 1. If all of it reached the channel, n would be 1, and that is the best possible. (It has nothing to do with the n for electron density in chapter 1.) {#ch3.swing.s3}

Multiply the three: 1.2 × 25.85 × 2.303 = 71.4 millivolts; for n = 1 it is 1 × 25.85 × 2.303 = 59.5 millivolts. n cannot be less than 1 and ln 10 is fixed, so the only thing left to change is the temperature. That is the whole reason the swing “cannot be smaller than 60 millivolts”. {#ch3.swing.p2}
:::

::: strings
dg.mosfet.cap: Figure 5. Cross-section of an n-channel MOSFET (schematic, not to scale). The gate sits on an insulating oxide layer, and the voltage on it changes the potential of the silicon surface beneath. Below threshold, source and drain are separated by p-type silicon, which is two back-to-back pn junctions. Above threshold, electrons gather at the surface and connect source and drain.
:::

::: prose ch3-3
### The Transfer Characteristic of One Transistor {#ch3.model.title}

Drag the threshold voltage, supply voltage, temperature and the control factor n. The curve is drain current against gate voltage, on a log scale. Straight sections are the subthreshold region, and their slope is set by S. The red dot on the left is the off state (gate at 0), and the gold dot on the right is the on state (gate at the supply voltage). {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Log plot of transistor drain current against gate voltage, marking the off and on currents
ch3.ctl.vt: Threshold voltage V<sub>t</sub>
ch3.ctl.vdd: Supply voltage V<sub>DD</sub>
ch3.ctl.T: Temperature
ch3.ctl.n: Control factor n
ch3.read.s: Subthreshold swing
ch3.read.ion: On current I<sub>on</sub>
ch3.read.ioff: Off current I<sub>off</sub>
ch3.read.ratio: On/off ratio
:::

::: prose ch3-4
Two things first. All currents are per micrometre of gate width, in µA/µm (microamperes per micrometre). V<sub>DD</sub> is the supply voltage. {#ch3.calc.p1}

By default (V<sub>t</sub> = 0.3 V, n = 1.2, room temperature), the swing is 71 mV/decade, the off current is about 1.0 nA/µm, the on current is 844 µA/µm, and the on/off ratio is 8.4×10⁵. Now try saving power. Dynamic power is proportional to the square of the voltage. Drop V<sub>DD</sub> from 0.75 V to 0.45 V and the on current falls to 100 µA/µm, under an eighth of the original. Gate delay is roughly proportional to C·V/I, so the gate becomes about 5 times slower. To win the speed back you must lower V<sub>t</sub>, but lowering V<sub>t</sub> from 0.3 V to 0.2 V raises the off-state leakage 24 times. {#ch3.p3}

This is the deadlock. If you set a budget for off-state leakage, say 1 nA per micrometre, V<sub>t</sub> cannot go below about 0.30 V. Even with perfect gate control and n = 1, it cannot go below about 0.25 V. If V<sub>t</sub> cannot fall, V<sub>DD</sub> cannot fall either, because the on state needs headroom above V<sub>t</sub>. This floor comes from kT/q. It is thermodynamic, not a sign that the process is not good enough. At 350 K, the same transistor's leakage becomes 5.4 times larger. {#ch3.p4}
:::

::: strings
ch3.work: Work it out: on, off, delay and the 0.30 V
:::

::: prose ch3-work
{.sym compact=1}
- **Off.** Extend the straight part of the curve up to the threshold and it reads 16 µA/µm there. Taking the gate from 0.3 V down to 0 covers 300 ÷ 71.4 = 4.2 swings. Each swing divides by 10, so altogether we divide by 10<sup>4.2</sup>, about 16,000: 16 µA ÷ 16,000 = 1.0 nA. {#ch3.calc.s1}
- **On.** Above threshold the current is about β·(V<sub>DD</sub>−V<sub>t</sub>)² ÷ 2n. The further above, the more electrons there are and the harder they are pushed; the two multiply, hence the square. β is a scale chosen for this page, 0.01 A/V². 0.01 × 0.45² ÷ 2.4 = 844 µA/µm. With V<sub>DD</sub> at 0.45 V this formula gives 94 and the model gives 100: the model joins the two parts of the curve smoothly near the threshold, so they differ slightly. {#ch3.calc.s2}
- **Dynamic power.** Every time the switch flips, the small capacitor formed by the gate has to be charged, and the energy is proportional to C·V². C is the **capacitance**, how much charge is stored for each volt. (0.45 ÷ 0.75)² = 0.36, so switching takes 36% of the energy. {#ch3.calc.s3}
- **Delay.** The charge to be moved is C·V, and the current I is how much is moved per second, so the time is C·V ÷ I. The voltage falls to 0.6 times and the current to 100 ÷ 844 = 0.119 times, so the time becomes 0.6 ÷ 0.119 ≈ 5 times. {#ch3.calc.s4}
- **Leakage 24 times larger.** V<sub>t</sub> is 100 millivolts lower, which is 100 ÷ 71.4 = 1.4 swings, and 10<sup>1.4</sup> ≈ 25. The model gives 24; the difference again comes from the bend near the threshold. {#ch3.calc.s5}

Here is where 0.30 V comes from. Going from 16 µA down to 1 nA means dividing by 16,000, which is 4.2 factors of ten at 71.4 millivolts each: 4.2 × 71.4 = 300 millivolts. With n = 1 the straight part reads 13.4 µA at the threshold, which needs 4.13 factors of ten, and 4.13 × 59.5 = 246 millivolts. At 350 K the swing widens to 83 millivolts, the same 0.3 V covers only 3.6 swings, and the leakage is more than 5 times larger. {#ch3.calc.p2}
:::

::: prose ch3-5
The model is the EKV interpolation (Enz, Krummenacher and Vittoz, 1995): long channel, saturation region, with no velocity saturation and no short-channel effects (those are added in chapter 8). β is set to a value that puts the on current in the hundreds of microamperes per micrometre. It is an illustrative scale that changes only the absolute current, not the on/off ratio or the swing. Devices that try to get around the 60 millivolt limit (tunnelling transistors, negative-capacitance transistors) are still under research. {#ch3.limit .take}

What the names mean: EKV is the initials of the three authors' surnames; the formula uses one smooth curve to join the exponential part below threshold to the square-law part above it. “Velocity saturation” is when the field is so strong that pushing harder no longer makes the electrons go faster. {#ch3.gloss .take}
:::

::: strings
ch3.unit.mvdec: {v} mV/decade
ch3.unit.ua: {v} µA/µm
ch3.unit.na: {v} nA/µm
ch3.unit.pa: {v} pA/µm
ch3.unit.k: {v} K
ch3.cv.vg: Gate voltage (V)
ch3.cv.id: Drain current (A/µm)
ch3.cv.on: On
ch3.cv.off: Off
ch3.say.ok: On/off ratio {r}: the on current is this many times the off current, which is enough for a switch. (This page takes 10⁵ as the pass mark; the value is illustrative.) Swing {s} mV/decade, {ideal}
ch3.say.leaky: The on/off ratio is only {r}, below this page's pass mark of 10⁵. Either the threshold is too close to 0, or the supply voltage leaves too little headroom for “on”: going from off to on crosses only {dec} decades.
ch3.say.ideal: which is already the theoretical limit at room temperature.
ch3.say.nonideal: a little worse than the n = 1 limit of {lim}: the gate does not fully control the channel.
:::

::: prose ch4
When all dimensions and voltages shrink together, transistors get faster, use less power and pack more densely, while power per unit area stays the same. Once voltage stops shrinking, that free lunch is over. {#ch4.law .law}

In 1974, Robert Dennard and colleagues at IBM wrote a table. Divide a transistor's length, width, oxide thickness and voltage by κ, and multiply the doping by κ. Then each transistor's capacitance becomes 1/κ, its delay 1/κ and its power 1/κ², while κ² times as many transistors fit in the same area. Multiply it out and **power density stays constant**. This is called **Dennard scaling**. For the next three decades each generation shrank dimensions to about 0.7 times (κ = √2). With chip area unchanged, the transistor count doubled and the clock rose about 40%, and heat was not a problem. {#ch4.p1}

κ (the Greek letter kappa) is the shrink factor: κ = 1.41 means every side becomes 1 ÷ 1.41 ≈ 0.71 of what it was. Every entry in the table follows in one step: {#ch4.table.p1}

{.sym compact=1}
- **Capacitance C** is proportional to area ÷ insulator thickness. The area becomes 1/κ² and the thickness 1/κ, and dividing gives 1/κ. {#ch4.table.s1}
- **Delay** is C·V ÷ I (chapter 3). C, V and I each become 1/κ, and the result is also 1/κ. {#ch4.table.s2}
- **Frequency f** is how many times the switch flips per second. With a shorter delay it can become κ times higher. {#ch4.table.s3}
- **Power per transistor** is proportional to C·V²·f: (1/κ) × (1/κ²) × κ = 1/κ². {#ch4.table.s4}
- **Power per unit area** is the power of each times how many there are: (1/κ²) × κ² = 1, unchanged. {#ch4.table.s5}

Put in κ = 1.41 for one generation: capacitance 0.71 times, V² 0.5 times, frequency 1.41 times, and the three multiplied give 0.5 times. The same area holds twice as many transistors, and 0.5 × 2 = 1. Why must the doping be multiplied by κ? Because the depletion region has to get thinner too. The width formula of chapter 2 goes roughly as √(voltage ÷ doping): the voltage becomes 1/κ and the doping κ, dividing gives 1/κ², and the square root is exactly 1/κ. {#ch4.table.p2}
:::

::: prose ch4-2
One row of the table is easy to overlook: the voltage must also be divided by κ. Chapter 3 showed why voltage cannot fall. The model below puts the chapter 3 transistor into Dennard's table and shows what each of three choices does. {#ch4.p2}
:::

::: strings
dg.hill.cap: Figure 6. Switching off means raising the wall (schematic: heights are not to scale). Electrons start from the source on the left and must get over the wall to reach the drain on the right. Each rise of about 60 millivolts in the channel's wall leaves only a tenth of the electrons getting over.
dg.hill.aria: Two schematic diagrams. On the left is the source, on the right the lower drain, with a wall between them. In the first, ten electrons get over the wall. In the second, the wall is 60 millivolts higher and only one electron gets over.
dg.hill.a: Higher gate voltage: a lower wall
dg.hill.b: Gate voltage reduced: wall {v} mV higher
dg.hill.s: Source
dg.hill.d: Drain
dg.hill.na: 10 get over
dg.hill.nb: 1 gets over
dg.scaling.cap: Figure 7. One generation of Dennard scaling (the two transistors are drawn at the ratio 1/κ ≈ 0.71 used in the model below; the oxide is exaggerated in both).
:::

::: prose ch4-3
### Shrinking Generation by Generation: How Power Density Changes {#ch4.model.title}

Drag the “generation”. Each generation multiplies every dimension by 0.71. Choose one of three voltage strategies, then decide whether the clock keeps rising. The upper plot shows power per unit area relative to generation 0 (log scale): blue is switching power and red is leakage. The lower plot is the clock frequency of real processors from 1971 to 2021. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Above: stacked plot of power density against process generation. Below: scatter plot of processor clock frequency by year
ch4.leg.dyn: Switching power
ch4.leg.leak: Leakage
ch4.leg.data: Real processors (compiled by Rupp)
ch4.ctl.gen: Generation
ch4.ctl.mode: Voltage strategy
ch4.mode.dennard: Dennard scaling (V and V<sub>t</sub> both shrink)
ch4.mode.fixed: Voltage held fixed
ch4.mode.real: Shrink to 1 V, then stop (schematic)
ch4.ctl.freq: Clock rises about 41% per generation
ch4.read.L: Feature size
ch4.read.v: Voltage / threshold
ch4.read.f: Clock frequency
ch4.read.pd: Power density (relative to generation 0)
ch4.read.leak: Share of which is leakage
:::

::: prose ch4-4
Choose “Dennard scaling” and let the clock rise, and power density stays flat for the first three generations. But the threshold is also shrinking. By generation 5 (about 180 nm), leakage makes up 63% of total power and power density is 2.7 times higher; by generation 6 it is 10.9 times. Choose “voltage held fixed” and, as the clock rises, power density doubles every generation, reaching 256 times at generation 8. {#ch4.p3}

What actually happened was the third strategy. Voltage shrank to about 1 V and stopped there, with the threshold staying near 0.3 V. If the clock still rose, power density at generation 8 would be 10.7 times higher; if the clock did not rise, it stays roughly at its original level. The real data in the plot below is the trace this choice left behind. In this data, the highest clock of processors before 2000 was under 540 MHz, it reached 3.65 GHz in 2000–2005, and from then until 2021 the top clock was only 4.7 GHz. The industry turned the extra transistors into several cores, larger caches and dedicated circuits. The term “dark silicon” (transistors that cannot all be powered on at once) appeared at this time. {#ch4.p4}
:::

::: strings
ch4.work: Work it out: 256 times, 10.7 times, and why leakage explodes
:::

::: prose ch4-work
Both sets of factors given above can be worked out by hand. With the voltage held fixed, each generation makes the capacitance per unit area κ times larger (1/κ for each, κ² as many), V² stays the same and the frequency is κ times higher, which together is κ² = 2 times. Eight generations give 2⁸ = 256. Leakage follows the swing of chapter 3. By generation 5 the threshold is 0.75 ÷ 5.66 = 0.13 V, which is 0.62 V below where it started. With n taken as 1.4 here, the swing is 83 millivolts, so 0.62 V is 7.4 swings. That alone makes each transistor leak about 25 million times more, and leakage goes from negligible to the largest part of the bill. {#ch4.calc.p1}

The 10.7 at generation 8 can be done by hand too. Sizes are 1/16 of the start, so the capacitance per unit area is 16 times larger. The voltage goes from 5 V to 1 V, so V² is 0.04 times. The frequency is 16 times higher. 16 × 0.04 × 16 = 10.24, and adding 0.43 for leakage gives 10.7. If the clock does not rise it is 16 × 0.04 = 0.64, plus 0.43 for leakage, about 1.07. {#ch4.calc.p2}
:::

::: prose ch4-5
The model's generation 0 uses 1 µm, 5 V, a threshold of 0.75 V and 25 MHz. These are round integers chosen to set the ratio of leakage to switching power at the starting point; they are not the specifications of any chip. “Shrink to 1 V, then stop” is a schematic of history, not generation-by-generation data. The frequency data come from Karl Rupp's 50 Years of Microprocessor Trend Data (CC BY 4.0; data before 2010 were collected by Horowitz and colleagues), with each point being one processor. High-κ metal gates, FinFETs and the other measures added after 2007 to hold down leakage are not in the model. {#ch4.limit .take}

What the names mean: “high-κ metal gates” use different materials for the gate and its insulator, and a FinFET (fin field-effect transistor) stands the channel on its edge; both are in chapter 8. (The κ in “high-κ” is a dielectric constant, not the shrink factor used here.) MHz is a million times per second, GHz a billion. CC BY 4.0 is an open licence: anyone may use the data if they credit the author. {#ch4.gloss .take}
:::

::: strings
ch4.unit.nm: {v} nm
ch4.unit.um: {v} µm
ch4.unit.vv: {v} / {t} V
ch4.unit.mhz: {v} MHz
ch4.unit.ghz: {v} GHz
ch4.unit.x: ×{v}
ch4.cv.gen: Generation
ch4.cv.pd: Power density (relative)
ch4.cv.year: Year
ch4.cv.f: Clock frequency (MHz)
ch4.say.start: Generation 0: the starting point, size {L}, voltage {V} V. Drag the generation to the right to see how power per unit area changes.
ch4.say.flat: Generation {g}, size {L}: the voltage has shrunk with it to {V} V, and power per unit area is {x} times that of generation 0, nearly unchanged. This is the “free lunch” of Dennard scaling.
ch4.say.leak: Generation {g}, size {L}: the threshold has dropped to {vt} V, leakage is already {share} of total power, and power density is {x} times higher. If you keep shrinking by Dennard's table, switches that can no longer turn off will burn the chip.
ch4.say.hot: Generation {g}, size {L}: the voltage did not shrink with it, and power per unit area has risen to {x} times. With chip area unchanged, heat removal would have to rise by the same factor, which cannot be done.
ch4.say.fixedcool: Generation {g}, size {L}: the voltage did not shrink. Even if the clock does not rise, power per unit area is {x} times that of generation 0, because more capacitance is packed into the same area.
ch4.say.stall: Generation {g}, size {L}: the voltage has stopped at {V} V and no longer falls, yet the clock keeps rising, and power density is {x} times higher. This is the “power wall” that processors ran into around 2005.
ch4.say.cool: Generation {g}, size {L}: the clock no longer rises. Power density is {x} times that of generation 0, and leakage is {share} of the total. The cost: the extra transistors no longer make a single core faster, so they become more cores.
ch4.say.realleak: Generation {g}, size {L}: the clock no longer rises, and switching power is held down. But leakage grows with the number of transistors and has reached {share}, so power density is {x} times that of generation 0. Real processes push this down with high-κ gate dielectrics and FinFETs, which the model does not include.
:::

::: prose ch5
The finest line a set of optics can print is a factor k₁ times the wavelength λ of the light, divided by the lens's numerical aperture NA (how steeply slanted the light it can collect is). The physical floor for k₁ is 0.25, so to go finer you must use a shorter wavelength, a larger numerical aperture, or split one layer's pattern across several exposures. {#ch5.law .law}

Chip patterns are made by a kind of photography: light passes through a mask carrying the pattern, a lens reduces it fourfold, and it is projected onto silicon coated with photoresist. Where the light lands, the resist changes, and after development the pattern remains. The problem is that light diffracts: after passing through a very narrow opening it no longer goes only straight ahead, but spreads out. A row of evenly spaced lines splits the light into a few beams with fixed directions. This is the same effect as <a href="../../../physics/waves/interference/">Interference</a> and <a href="../../../physics/modern/double-slit/">The Double-Slit Experiment</a>. {#ch5.p1}
:::

::: prose ch5-orders
### Which Way Those Beams Go {#ch5.ord.t .sub3}

Each opening acts like a small lamp and sends light in every direction. Look at the light two neighbouring openings send out along the same slanted direction: one of the two has to travel a little further. If that extra distance is exactly one wavelength, or two, or three whole wavelengths, the two waves arrive crest on crest, the light from all the openings adds up in that direction, and you get a bright beam. In other directions the openings are out of step, and their light cancels almost completely. The figure shows that the extra distance equals P·sinθ, so the condition for a bright beam is: {#ch5.ord.p1}

P · sinθ = m · λ<br>sinθ = m · λ / P {#ch5.ord.eq .eq}

{.sym compact=1}
- P: the **period**, the total width of one line plus one gap, in nanometres. {#ch5.ord.s1}
- λ: the wavelength of the light, the distance from one crest to the next, in nanometres. {#ch5.ord.s2}
- θ: the angle between this beam and straight ahead. sinθ (the sine) is “distance gone sideways ÷ total distance gone”: 0 for straight ahead, 1 for fully sideways, and never more than 1. {#ch5.ord.s3}
- m: the **diffraction order**, how many whole wavelengths further: 0, ±1, ±2 and so on, with the sign saying which side. m = 0 is the beam that goes straight through, called the zeroth order. {#ch5.ord.s4}

Try three periods with 193 nm light in air: {#ch5.ord.p2}

{.plain .steps compact=1}
1. P = 400 nm: for the first order sinθ = 193 ÷ 400 = 0.48, tilted 29 degrees; the second is 0.965, tilted 75 degrees; the third would need 1.45, more than 1, so it does not exist. {#ch5.ord.c1}
2. P = 250 nm: the first order is 193 ÷ 250 = 0.77, tilted 51 degrees; the second no longer exists. {#ch5.ord.c2}
3. P = 150 nm: even the first order would need 1.29, so it is gone, and only the straight zeroth order is left. {#ch5.ord.c3}

The pattern: **the denser the lines, the wider the light spreads**. P is in the denominator. The closer the openings are, the steeper the light must slant to make up one extra wavelength. (P and the angles here are those on the wafer side, after the reduction. The pattern on the mask is four times larger and spreads the light less there; as the lens shrinks the picture, the angles grow to match.) {#ch5.ord.p3}
:::

::: prose ch5-2
### How Slanted a Beam the Lens Can Catch {#ch5.na.t .sub3}

A lens catches light only up to a certain angle; anything steeper misses its edge. The number that measures this is the **numerical aperture** (NA; it has nothing to do with the doping N<sub>A</sub> of chapter 2): {#ch5.na.p1}

NA = n · sinθ<sub>max</sub> {#ch5.na.eq .eq}

θ<sub>max</sub> is the steepest angle the lens can catch. Here n is the **refractive index** of whatever fills the space between lens and wafer, meaning how many times slower light travels in it: 1 for air, about 1.44 for water. NA has no unit. In air or vacuum, NA 0.33 corresponds to 19 degrees and 0.93 to 68 degrees; sinθ cannot go above 1, so neither can NA. Fill the space with water, and 1.35 ÷ 1.44 = 0.94 corresponds to 70 degrees, which can be done. Light slows down in water and its wavelength shortens to 193 ÷ 1.44 = 134 nm, and that is why it can print finer lines. By convention the wavelength is still written as 193, and the 1.44 is counted in NA. {#ch5.na.p2}

The lens collects only light whose sinθ is no larger than the **numerical aperture** NA (through water, it is 1.44 × sinθ that is compared). If it collects only the zeroth order, the image is a uniform glow and nothing prints. At least one first-order beam must also be collected, so that two beams interfere and bright and dark fringes appear. This is Abbe's theory of imaging. {#ch5.p2}

Why can one beam not print anything? A single beam is a flat wave that lands on the wafer equally bright everywhere, and it holds no information about where the lines are. Two beams from different directions meet crest on crest in some places and out of step in others, and only then is there light and dark. {#ch5.na.p3}
:::

::: prose ch5-floor
### Where the Floor of 0.25 Comes From {#ch5.floor.t .sub3}

Now we can ask: how dense can the lines of one exposure be? {#ch5.floor.p1}

{.plain .steps compact=1}
1. **Light from straight above.** The zeroth order goes through the centre of the lens, and the first order must land inside its edge: λ/P ≤ NA. So the smallest period P is λ/NA. {#ch5.floor.c1}
2. **Slanted light.** Let the zeroth order come in along one edge of the lens, and the first order can swing all the way to the other edge. The room between the two beams grows from NA to 2·NA: λ/P ≤ 2·NA. So the smallest P is λ/(2·NA). Each beam is now at its own edge; any denser, and one of them falls out and only a uniform glow is left. {#ch5.floor.c2}
3. **The line is half a period.** One line plus an equal gap is one period, so the finest line is λ/(4·NA), which is 0.25 × λ/NA. {#ch5.floor.c3}

Replace 0.25 by a factor k₁ that can be larger or smaller, and you have **Rayleigh's formula**: {#ch5.floor.p2}

CD = k₁ · λ / NA {#ch5.floor.eq .eq}

{.sym compact=1}
- CD: the **critical dimension**, the finest line width that can be printed, which is half a period, in nanometres. {#ch5.floor.s1}
- λ: the wavelength, in nanometres. NA: the numerical aperture, no unit. {#ch5.floor.s2}
- k₁: no unit; it says how close you are to the limit. With light from straight above the least possible is 0.5, with slanted light 0.25, and real machines stay a little above 0.25. (The “conventional” illumination in the model below comes from a source with some width, so part of its light is already slanted, and it reaches about 0.35.) {#ch5.floor.s3}

The limits of three machines. A 193 nm immersion scanner, with water between lens and wafer: 0.25 × 193 ÷ 1.35 = 35.7 nm. EUV: 0.25 × 13.5 ÷ 0.33 = 10.2 nm. High-NA EUV: 0.25 × 13.5 ÷ 0.55 = 6.1 nm. The wavelength is on top, so shorter means finer. NA is underneath, so catching steeper light means finer. The formula also works backwards, to see how close a line is to the limit: for a 37.9 nm line, k₁ = 37.9 × 1.35 ÷ 193 = 0.265. {#ch5.floor.p3}
:::

::: strings
dg.orders.cap: Figure 8. How far the first order is tilted (to scale, wavelength 193 nm). Three openings send light in the same direction. Red marks how much further the light from the left opening travels than the light from the middle one: exactly one wavelength. Shrink the period from 400 to 250 nm, and to make up the same extra length the light has to slant more steeply.
dg.orders.aria: Two schematic diagrams drawn to scale. Three evenly spaced openings in a mask send out parallel light, slanting downwards, and the paths of neighbouring beams differ by exactly one wavelength. In the first the period is 400 nm and the light is tilted 29 degrees; in the second the period is 250 nm and it is tilted 51 degrees.
dg.orders.t: Period {p} nm: tilted {a} degrees
dg.orders.p: P
dg.orders.x: One λ further
dg.orders.sin: sinθ = {l} ÷ {p} = {s}
dg.abbe.cap: Figure 9. Which diffracted beams the lens collects (schematic; angles not to scale). The denser the lines, the farther the ±1 orders are deflected. Once they fall outside the lens, the wafer is left with uniform light. With oblique illumination, the 0 order and the −1 order each take one side of the lens, so the same lens can print a period as small as half of what it could before. Dashed lines are light the lens does not collect.
:::

::: prose ch5-3
### The Aerial Image of a Set of Evenly Spaced Lines {#ch5.model.title}

Choose the lithography tool and the illumination, drag the line period you want to print, and decide how many exposures to split it into. The middle plot shows the light intensity from one exposure on the silicon (Abbe imaging, summing over each point of the source), with the red dashed line marking the development threshold. The lower plot shows the lines that finally remain on the silicon, with different colours for different exposures. When split into several exposures, each one keeps only a line as wide as the target line width (with the threshold raised to match), and the exposures are offset and stacked together. {#ch5.model.how .how}

The top plot shows the lens collecting light. The cyan stretch is what the lens can catch, from −NA to +NA. The three bars are the −1, 0 and +1 orders; they have a width because the source is not a point. Dipole illumination is the same on both sides, so only the right-hand pole is drawn. Gold is the part that is caught and grey is the part that is lost. Drag the period smaller and the ±1 orders move out to the sides; however much gold is left on them is how much light can meet the zeroth order and make fringes. {#ch5.model.how2 .how}

**Contrast** is (brightest − darkest) ÷ (brightest + darkest): 1 is pure light and dark, 0 is completely uniform. In the scanner names, KrF and ArF are the gases used in the laser, krypton fluoride and argon fluoride. EUV is extreme ultraviolet light, the subject of the next chapter. {#ch5.model.how3 .how}
:::

::: strings
ch5.model.aria: Above: the diffraction orders the lens catches. Middle: light intensity from the mask lines after the projection lens. Below: the lines finally printed
ch5.ctl.tool: Scanner
ch5.tool.krf: KrF 248 nm, NA 0.93
ch5.tool.arf: ArF 193 nm, NA 0.93
ch5.tool.arfi: ArF immersion 193 nm, NA 1.35
ch5.tool.euv: EUV 13.5 nm, NA 0.33
ch5.tool.hna: High-NA EUV 13.5 nm, NA 0.55
ch5.ctl.illum: Illumination
ch5.illum.on: Conventional
ch5.illum.dipole: Off-axis (dipole)
ch5.ctl.split: Split
ch5.split.1: One exposure
ch5.split.2: Two exposures
ch5.split.4: Four exposures
ch5.ctl.pitch: Target period
ch5.read.hp: Half-pitch (line width)
ch5.read.k1: k₁ per exposure
ch5.read.c: Contrast per exposure
ch5.read.lim: Single-exposure limit of this tool (model)
:::

::: prose ch5-4
In the model, an ArF immersion scanner (NA 1.35) under dipole illumination has its contrast fall below this page's threshold at a half-pitch of 37.9 nm, which corresponds to k₁ = 0.265. That agrees with ASML's “≤ 38 nm” rating for the NXT:2150i. (The threshold is my own choice, so this shows only that the order of magnitude is right, not an independent check.) Conventional illumination (a disc source, σ ≤ 0.6) reaches only a half-pitch of about 50 nm. The theoretical floor k₁ = 0.25 corresponds to 35.7 nm, the end of the road for 193 nm light. Immersion means filling the gap between lens and wafer with a layer of water, whose refractive index is about 1.44. That lets NA exceed 1, so the lens can collect light at steeper angles. {#ch5.p3}

σ (the Greek letter sigma) says how slanted the source is: 0 is straight above, and 1 puts the zeroth order right at the edge of the lens. A real patch of light has a width and cannot sit entirely at the edge, so the model's limit is 0.265 and never reaches 0.25. {#ch5.sigma}

But the transistors of chapters 1 to 4 keep shrinking. In the “3 nm” node of 2022, the tightest metal period is about 24 nm (see chapter 7). A single ArF immersion exposure can print only a 76 nm period. Splitting into two gives 48 nm per exposure, still not enough; splitting into four gives 96 nm per exposure, which can be printed. This is called **multiple patterning**. The 7 nm generation was made this way, and the cost is that one layer becomes many process steps. EUV reduces λ from 193 nm to 13.5 nm, and in the model a single exposure reaches a period of about 21.7 nm. However, the 2025 edition of the International Roadmap for Devices and Systems (IRDS) notes that the 24 nm level in practice is still mostly “EUV printing a 46 nm period, then one more double-patterning step”, because of the photoresist (see the next chapter). High-NA EUV raises NA from 0.33 to 0.55, and the model gives a single-exposure limit of 6.5 nm for the half-pitch. But depth of focus varies as λ/NA². At the same wavelength, going from NA 0.33 to 0.55 leaves only 36% of the original depth of focus: the wafer must be flatter and the resist thinner. {#ch5.p4}

**Why does splitting make it printable?** Split in two, each exposure prints only lines 1, 3, 5 and so on, so the period of one exposure is 2 × 24 = 48 nm. Split in four, each prints every fourth line, and the period is 4 × 24 = 96 nm, which is more than 76, so it prints. {#ch5.calc.p2}

**Depth of focus** is how far the wafer can be from the best position with the picture still sharp. NA appears twice in λ/NA²: once because steeper light spreads apart faster away from focus, and once because the lines are finer and can stand less blur. For the ratio alone, 13.5 ÷ 0.33² = 124 and 13.5 ÷ 0.55² = 44.6, and the second is 36% of the first. {#ch5.calc.p3}
:::

::: strings
ch5.work: Work it out on the plot: the contrast of 0.66 at an 80 nm period
:::

::: prose ch5-work
Set the model back to its default 80 nm period and one exposure, and follow it on the top plot: λ/P = 193 ÷ 80 = 2.41. The zeroth order sits in the right-hand pole, at about 0.95 to 1.28. Shift it left by 2.41 and you have the −1 order, at −1.47 to −1.13. The left edge of the lens is at −1.35, so 65% of the −1 order is caught. The brightest point of the image is 0.523 and the darkest 0.109, so the contrast is 0.414 ÷ 0.632 = 0.66. {#ch5.calc.p1}
:::

::: prose ch5-5
The model is scalar Abbe imaging with a thin mask and a one-dimensional source. It has no polarisation, no three-dimensional mask effects, no resist diffusion and no stochastic effects, and the illumination shapes are schematic. “Can print” means a contrast threshold of 0.3, an empirical value I chose. The extent of the two sources (conventional σ ≤ 0.6, dipole σ 0.7 to 0.95) is also my choice, and the model's printing limit moves with these three numbers. The resolutions ASML quotes for its EUV tools (13 nm at 0.33 NA, 8 nm at 0.55 NA) are looser than the model's optical limit. The gap comes from the resist and from the photon noise in the next chapter. {#ch5.limit .take}

What the names mean: the “aerial image” is the pattern of light and dark that the photoresist sees. “Scalar” means ignoring which way the light vibrates (its polarisation). A “thin mask” treats the mask as a sheet with no thickness. NXT:2150i is a model of ASML immersion scanner. {#ch5.gloss .take}
:::

::: strings
ch5.unit.nm: {v} nm
ch5.unit.x: {v}
ch5.cv.x: Position on wafer (nm)
ch5.cv.I: Intensity
ch5.cv.th: Threshold
ch5.cv.wafer: Printed lines
ch5.cv.none: Cannot print
ch5.cv.lens: What the lens catches
ch5.cv.ord: Order {m}
ch5.cv.dir: n·sinθ
ch5.say.ok: Period per exposure {ep} nm, k₁ = {k1}, contrast {c}: it prints. {splitNote}
ch5.say.weak: Period per exposure {ep} nm, k₁ = {k1}, but the contrast is only {c}: the light and dark differ too little, and the resist cannot tell where to keep material. Try off-axis illumination, more exposures, or a machine with a shorter wavelength.
ch5.say.dark: Period per exposure {ep} nm is smaller than the limit at which this tool can collect first-order diffracted light. The image plane has only uniform light, and nothing prints. Split into more exposures, or switch to a machine with a shorter wavelength and a larger numerical aperture.
ch5.split.note2: The cost is that this layer is done twice (or with a self-aligned sidewall process), doubling the steps and the overlay error.
ch5.split.note4: The cost is a quadruple pattern: the same layer needs several more rounds of deposition and etching, and each round adds overlay error and cost.
:::

::: prose ch6
Light at 13.5 nm is absorbed by almost every material, so it must travel through vacuum and be carried by mirrors. Each mirror reflects only about 70% of it, so only a few percent reaches the wafer. {#ch6.law .law}

### How Much Energy One Photon Has {#ch6.photon.t .sub3}

Light hands over its energy in packets, and one packet is a **photon**. How large a packet is depends only on the wavelength: {#ch6.photon.p1}

E = h · c / λ {#ch6.photon.eq .eq}

{.sym compact=1}
- E: the energy of one photon, first in joules, then converted to electron volts. {#ch6.photon.s1}
- h: **Planck's constant**, 6.626×10⁻³⁴ joule-seconds. It is an exchange rate: for every extra vibration per second, one photon carries this much more energy. {#ch6.photon.s2}
- c: the speed of light, 2.998×10⁸ metres per second. {#ch6.photon.s3}
- λ: the wavelength, here 13.5 nanometres, which is 1.35×10⁻⁸ metres. {#ch6.photon.s4}

{.plain .steps compact=1}
1. The speed of light divided by the wavelength is the number of vibrations per second: 2.998×10⁸ ÷ 1.35×10⁻⁸ = 2.22×10¹⁶. {#ch6.photon.c1}
2. Multiply by h to get the energy of one photon: 6.626×10⁻³⁴ × 2.22×10¹⁶ = 1.471×10⁻¹⁷ joules. {#ch6.photon.c2}
3. Divide by 1.602×10⁻¹⁹ to turn it into electron volts: 91.8. {#ch6.photon.c3}

Why divide by the wavelength? The shorter the wavelength, the more vibrations per second, and the larger each packet: half the wavelength means twice the energy. A common shortcut is to work out h·c once, as 1239.8 electron volt-nanometres: 1239.8 ÷ 13.5 = 91.8, and 1239.8 ÷ 193 = 6.42. {#ch6.photon.p2}

Why does this number matter? A photon of green light has only about 2.25 electron volts. That is not enough to move the electrons in glass, so the light passes straight through. But for an atom of any element, knocking off the outermost electron takes less than 25 electron volts. (Helium holds on tightest, and it needs 24.6.) 91.8 is far above that, so such a photon can knock electrons out of almost anything it meets. It hands over its energy and is gone, and that is absorption. There is a second consequence: with larger packets, the same amount of energy comes in fewer of them, which will matter when we get to exposure. {#ch6.photon.p3}

Light at a wavelength of 13.5 nm has a photon energy of hc/λ = 91.8 electron volts, 14.3 times that of a 193 nm photon (6.42 electron volts). Such photons are absorbed by air, glass and almost any material, so lenses cannot be used. The whole light path must be in vacuum, with mirrors. An ordinary mirror cannot reflect this light. Instead, molybdenum and silicon are deposited alternately as a multilayer of about fifty pairs, a hundred layers or so, each only a few nanometres thick, so that the light reflected from each interface adds in phase. Mirrors of this kind measure 68% to 70% reflectivity at 13.5 nm (Lawrence Livermore National Laboratory reached 70.0% in 2001 with 50 pairs of layers), and the theoretical limit of an ideal structure is often quoted as about 75%. For the photon energy calculation, compare <a href="../../../physics/modern/photoelectric-effect/">The Photoelectric Effect</a>. {#ch6.p1}

### How a Hundred Layers Make One Mirror {#ch6.mirror.t .sub3}

Each interface reflects only a little light. For the reflections to add up, they must be crest on crest, which is called “in phase”. Light reflected from the next pair of layers travels further than light from the pair above, there and back, by twice the thickness of one pair. If that extra path is exactly one wavelength, the crests line up again: 2 × thickness = 13.5 nm, so one pair is about 6.75 nm thick (real layers differ slightly, because of refraction and because the light comes in at a slant). Fifty pairs together are still only about 0.34 micrometres. If the wavelength is slightly off, the deeper layers fall further and further out of step and cancel, so a mirror like this works only for a narrow band of wavelengths. {#ch6.mirror.p1}
:::

::: prose ch6-2
The light source also needs a workaround. A stream of molten tin droplets about 25 micrometres across flies through a vacuum chamber at 50,000 per second. Each drop is first flattened by a weak laser, then struck by a strong carbon dioxide laser, turning it into plasma at about 200,000 °C. The plasma emits 13.5 nm light, which a collector mirror gathers. Tin also contaminates the collector mirror: a deposit only a few nanometres thick can ruin it. {#ch6.p2}
:::

::: strings
dg.mirror.cap: Figure 10. A small part of a multilayer mirror (schematic: the angle is exaggerated, refraction is not drawn, and only four pairs are shown). Red marks the extra path of the second beam, there and back. It is exactly one wavelength, so the two reflected beams are crest on crest and add up to something brighter.
dg.mirror.aria: Schematic of alternating layers of molybdenum and silicon. A beam comes in at a slant from above; part of it reflects from the surface of the first pair and part from the surface of the second pair. The second beam travels further by twice the thickness of one pair, about 13.5 nm, exactly one wavelength.
dg.mirror.mo: Molybdenum
dg.mirror.si: Silicon
dg.mirror.in: Light coming in
dg.mirror.out: Two reflections: in phase, they add up
dg.mirror.d: One pair: about {d} nm
dg.mirror.x: There and back: 2 × {d} = {l} nm further, exactly one wavelength
dg.euvpath.cap: Figure 11. The path of EUV light from source to wafer (schematic: mirror positions and shapes are not real. The reflection count is the model's default of 11; the chapter's note explains how it is counted). The gold percentages are the fraction remaining with 70% reflectivity per mirror, matching the model. The mask is itself a mirror, and the pattern sits on its reflective layer.
:::

::: prose ch6-3
### Light From the Source to the Wafer {#ch6.model.title}

Drag the number of reflections (the mask counts too, since it is also a mirror), the reflectivity of each mirror, the source power and the exposure dose. The upper plot shows the power remaining after the light has been reflected along the path (log scale). The lower plot is a 10×10 grid of resist cells. The cell size can be changed (set it to about one line width), and each cell's brightness is the number of photons that randomly landed in it. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Above: stepped plot of optical power falling with each reflection. Below: random distribution of photon counts on the resist
ch6.ctl.mirrors: Reflections
ch6.ctl.R: Reflectivity per mirror
ch6.ctl.P: Source power
ch6.ctl.dose: Exposure dose
ch6.ctl.px: Cell size
ch6.btn.reroll: Expose again
ch6.read.t: Fraction reaching the wafer
ch6.read.pw: Power reaching the wafer
ch6.read.sec: Mirror losses only: seconds per wafer exposure
ch6.read.ph: Photons per cell / relative fluctuation
:::

::: prose ch6-4
At the default values (11 reflections, 70% per mirror, 250 W, 20 mJ/cm²) only **2.0%** of the light reaches the wafer, so a 250 W source is left with about 4.9 W. Counting this loss alone, exposing a wafer to 20 mJ/cm² takes 2.9 seconds, an upper limit of about 1,259 wafers an hour. ASML quotes the NXE:3400C throughput as more than 170 wafers an hour at 20 mJ/cm². The difference is made up of losses other than the mirrors (the illumination system, the absorber on the mask, the pellicle) and the time for wafer motion and alignment, which the model does not count. {#ch6.p3}

The **dose** (mJ/cm², millijoules per square centimetre) is how much light energy each square centimetre of resist must receive. The mirror losses multiply one after another, so a small difference in the mirrors is magnified: take each one from 70% down to 65%, and after 11 reflections only 0.9% is left, less than half as much. {#ch6.calc.p2}

Why not simply use a lower dose? Set the dose to 30 mJ/cm² and see the plot below: a 13 nm square cell receives on average about 3,446 EUV photons, with Poisson fluctuation of about 1.7%. At the same dose, 193 nm light on a 38 nm square cell gives about 420,000 photons. Each EUV photon carries much more energy, so the same energy delivers fewer photons and the randomness is greater. (This is the statistics of <a href="../../../probability/stochastic/poisson-process/">The Poisson Process</a>.) The smaller the line width, the smaller the cell and the fewer the photons. The IRDS roadmap therefore says that random defects and line-edge roughness are harder problems than resolution. So source power has become the key to output: ASML's 2025 annual report says it demonstrated a 1,000 W EUV source in April 2025. {#ch6.p4}
:::

::: strings
ch6.work: Work it out: 2.0%, 2.9 seconds and 3,446 photons
:::

::: prose ch6-work
First, how much light is left and how long one wafer takes: {#ch6.calc.p1}

{.plain .steps compact=1}
1. Each reflection leaves 0.7, and 11 in a row means 0.7 multiplied 11 times: 0.7¹¹ = 0.0198, about 2.0%. {#ch6.calc.c1}
2. 250 watts × 0.0198 = 4.94 watts. A watt is one joule per second. {#ch6.calc.c2}
3. A dose of 20 mJ/cm² is 0.020 joules for each square centimetre. A 300 mm wafer has a radius of 15 cm and an area of π × 15² = 707 square centimetres, so the whole wafer needs 0.020 × 707 = 14.1 joules. {#ch6.calc.c3}
4. 14.1 ÷ 4.94 = 2.86 seconds. An hour has 3,600 seconds, and 3,600 ÷ 2.86 ≈ 1,259 wafers. {#ch6.calc.c4}

Then, how many photons land in one cell: {#ch6.calc.p3}

{.plain .steps compact=1}
1. A 13 nm square cell has an area of 1.69×10⁻¹² square centimetres. Multiply by 0.030 joules per square centimetre, and 5.07×10⁻¹⁴ joules land in it. {#ch6.calc.d1}
2. Divide by 1.4714×10⁻¹⁷ joules per photon: about 3,446 photons. {#ch6.calc.d2}
3. Photons land one by one, at random. When N land on average, the count varies from cell to cell by about √N, which as a share of the average is √N ÷ N = 1/√N: √3,446 = 58.7, and 58.7 ÷ 3,446 = 1.7%. {#ch6.calc.d3}

Change to 193 nm light and a 38 nm cell: the area is 8.5 times larger and each photon carries 14.3 times less energy, so there are 8.5 × 14.3 ≈ 122 times as many photons, about 420,000, and the variation is only 0.15%. The square root also sets the price: to halve the variation, you need four times the dose. {#ch6.calc.p4}
:::

::: prose ch6-5
The model counts only reflection losses and photon numbers. The 11 reflections is my illustrative count: 1 collector mirror, 3 in the illumination system, 1 mask bounce and 6 in the projection optics. The literature gives six projection mirrors and at least two illumination mirrors; the exact number in the illumination system differs between machine generations. Photon counts are of incident photons: the resist's absorbed fraction and secondary electrons are not included. {#ch6.limit .take}

What the names mean: “secondary electrons” are electrons knocked loose by the electrons the photons knocked out, and they drive much of the chemistry in the resist. NXE:3400C is a model of ASML EUV scanner. The “pellicle” is an extremely thin film that keeps dust off the mask, and the light passes through it twice, in and out. {#ch6.gloss .take}
:::

::: strings
ch6.unit.pct: {v}%
ch6.unit.w: {v} W
ch6.unit.s: {v} s
ch6.unit.mj: {v} mJ/cm²
ch6.unit.ph: {n} / {v}%
ch6.unit.nm: {v} nm
ch6.cv.step: Reflection number
ch6.cv.p: Remaining power (W)
ch6.cv.src: Source
ch6.cv.wafer: Wafer
ch6.say.main: After {m} reflections only {t} is left: a {P} W source delivers just {pw} W to the wafer. Counting mirror losses alone, exposing a 300 mm wafer to {dose} mJ/cm² takes {sec} seconds, which is at most {wph} wafers an hour. Each {px} nm square cell receives on average {n} photons, and neighbouring cells differ by about {noise}.
ch6.say.noisy: After {m} reflections only {t} is left. Each {px} nm square cell receives on average only {n} photons, and neighbouring cells differ by about {noise}: some cells will be underexposed, leaving bridges or broken lines. Holding down this randomness requires a higher dose, and a higher dose means fewer wafers an hour.
ch6.scale: Colour shows how far each cell's photon count deviates from the average. Darkest to brightest corresponds to {v}.
:::

::: prose ch7
A node name no longer matches any single dimension. What matters is the gate pitch, the metal pitch and the height of the standard cell, which multiply together to set how many transistors fit in each square millimetre. {#ch7.law .law}

Before the 1990s, a node name roughly equalled the transistor's gate length. Later the gate length shrank more slowly, but the names kept going down at the old pace of 0.7 per generation, and became labels. The device roadmap IRDS, published by the IEEE (Institute of Electrical and Electronics Engineers), changed the notation outright: the 2022 generation is called “G48M24”, meaning a contacted gate pitch (CPP) of 48 nm and a tightest metal pitch (minimum metal pitch, MMP) of 24 nm. The market name is “3 nm”. {#ch7.p1}

“Pitch” is the same thing as the period in chapter 5: from the centre of one line to the centre of the next. It matters more than the width of the line itself, because the gaps between lines take up room too. CPP is short for contacted poly pitch; “poly” is polycrystalline silicon, which gates used to be made of. {#ch7.pitch}
:::

::: prose ch7-2
Chip logic is built from standard cells. A two-input NAND gate (four transistors; <a href="../../../computing/systems/switches-that-compute/#ch2">why that is enough</a>) is 3 gate pitches wide and as tall as a number of metal tracks, so cell height = number of tracks × metal pitch. Multiply the area and you have the density. {#ch7.p2}

Written as a formula, the question is “how many transistors fit in one square millimetre?” {#ch7.dens.p1}

density = 4 ÷ (3 × CPP × tracks × MMP) {#ch7.dens.eq .eq}

4 is the number of transistors in one NAND gate. 3 × CPP is the width of the cell (two gates, plus one pitch to separate it from its neighbour). Tracks × MMP is its height. NAND is short for NOT-AND: the output is 0 when both inputs are 1, and 1 in every other case. Work it through for the “3 nm” generation with 6 tracks: {#ch7.dens.p2}

{.plain .steps compact=1}
1. Width 3 × 48 = 144 nm, height 6 × 24 = 144 nm, area 144 × 144 = 20,736 square nanometres. {#ch7.dens.c1}
2. Shared by 4 transistors, that is 20,736 ÷ 4 = 5,184 square nanometres each, the same as a square √5,184 = 72 nm on a side. {#ch7.dens.c2}
3. One square millimetre is 10¹² square nanometres, and 10¹² ÷ 5,184 = 1.929×10⁸, or 192.9 million. {#ch7.dens.c3}

The industry's unit is MTr/mm², **million** transistors per square millimetre, so this is written 192.9 MTr/mm². The pitches are in the denominator: shrink both to 0.7 times, and the area becomes 0.49 times and the density roughly doubles. {#ch7.dens.p3}
:::

::: strings
dg.cell.cap: Figure 12. The two-input NAND cell of the IRDS “3 nm” generation (G48M24, 6 tracks), drawn to scale from the model below. The gold vertical bars are gates and the purple horizontal bars are metal tracks.
:::

::: prose ch7-3
### How Much Room One NAND Gate Takes {#ch7.model.title}

Choose a node, or drag the gate pitch, metal pitch, number of tracks and number of device layers yourself. The drawing shows the NAND gate cell to scale (vertical lines are gates, horizontal lines are metal tracks). The red bar under the cell is as long as the node name. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Standard two-input NAND cell drawn to scale, with a comparison against the length of the node name
ch7.ctl.preset: Node
ch7.preset.intel14: Intel 14 nm (measured)
ch7.preset.intel10: Intel 10 nm (measured)
ch7.preset.g48m24: “3 nm” G48M24
ch7.preset.g45m20: “2.1 nm” G45M20
ch7.preset.g42m16: “1.5 nm” G42M16
ch7.preset.g40m16t2: “1.0 nm” two-layer stack
ch7.ctl.cpp: Gate pitch
ch7.ctl.mmp: Metal pitch
ch7.ctl.tracks: Cell height (tracks)
ch7.ctl.tiers: Device layers
ch7.read.area: NAND gate area
ch7.read.d: NAND gate transistor density
ch7.read.side: Side of the square each transistor gets
ch7.read.ratio: Gate pitch ÷ node name
:::

::: prose ch7-4
To check the model against Intel's 10 nm: gate pitch 54 nm, cell height 272 nm (7.56 tracks at a 36 nm metal pitch). The model gives a NAND density of 90.8 MTr/mm², and Intel's published NAND figure is 90.78. Its gate pitch is 5.4 times the name. For IRDS's “3 nm” (taking 6 tracks), the model gives 192.9 MTr/mm², and the gate pitch is 16 times the name. The square each transistor gets is about 72 nm on a side, more than twenty times the name. {#ch7.p3}

The model shows what has been driving density. Over these years the gate pitch has come down only from 54 to 48, 45 and 42 nm, and very slowly (the next chapter explains why gate length is hard to shrink further). So engineers have worked on the cell height (fewer fins per transistor, moving power lines to the back, see chapter 11), and on stacking n-type and p-type transistors on top of each other (CFET, complementary field-effect transistor). On the roadmap, the “1.0 nm” generation is a two-layer device, which doubles density at the same pitch: the model gives 833 MTr/mm². {#ch7.p4}
:::

::: strings
ch7.work: Work it out: 90.8 and 833
:::

::: prose ch7-work
Intel 10 nm: width 3 × 54 = 162, height 272, area 44,064 square nanometres, and 4 ÷ 44,064 × 10¹² = 9.08×10⁷, or 90.8 MTr/mm². “1.0 nm”: gate pitch 40, metal pitch 16 and 5 tracks give an area of 120 × 80 = 9,600 square nanometres. Two layers hold 8 transistors, and 8 ÷ 9,600 × 10¹² = 8.33×10⁸, or 833 MTr/mm². {#ch7.dens.p4}
:::

::: prose ch7-5
This is a model of the NAND gate's geometry only. Intel's 2017 density metric is 0.6 × NAND density + 0.4 × scan flip-flop density, which gives 100.8 MTr/mm² for Intel 10 nm. A whole chip has a lower average density because of caches, analogue circuits and routing gaps. The track counts for the IRDS generations (6, 6, 5, 5) are my assumptions; the roadmap itself gives the pitches. The cell width for Intel 14 nm is taken as 4 gate pitches (it has no single-diffusion break), which is also my assumption. {#ch7.limit .take}

What the names mean: a “scan flip-flop” is a cell that stores one bit and makes the chip easier to test, and it is much larger than a NAND gate. A “single-diffusion break” leaves only one gate pitch empty between neighbouring cells; without it two are needed, which is why the width is then 4 pitches. {#ch7.gloss .take}
:::

::: strings
ch7.unit.nm2: {v} nm²
ch7.unit.mtr: {v} MTr/mm²
ch7.unit.nm: {v} nm
ch7.unit.x: {v} times
ch7.unit.tracks: {v} tracks
ch7.unit.tiers: {v}
ch7.cv.name: Length of the node name
ch7.cv.cell: NAND cell
ch7.cv.custom: (custom)
ch7.say.named: {name}: the gate pitch is {ratio} times the name, so each transistor gets on average a square {side} nm on a side. NAND density {d} MTr/mm².
ch7.say.custom: Custom geometry: NAND density {d} MTr/mm², with each transistor getting on average a square {side} nm on a side.
:::

::: prose ch8
The gate has to hold the channel, and the channel must be at least five or six times its “natural length” long. Wrapping the gate around one side, then three, then all four sides shortens the natural length, and that is what lets transistors keep shrinking. {#ch8.law .law}

The transistor of chapter 3 is a long-channel device: only the gate sets the potential in the channel. Make the channel short and the drain's electric field reaches in from the side and helps pull the barrier down. Two bad things follow: the threshold falls when the drain voltage is high (called **drain-induced barrier lowering**, DIBL), and the subthreshold swing gets worse. Off-state leakage rises sharply as a result. {#ch8.p1}
:::

::: prose ch8-2
How far this influence reaches is set by a **natural length** λ = √(ε<sub>si</sub>·t<sub>si</sub>·t<sub>ox</sub> / (N·ε<sub>ox</sub>)), where t<sub>si</sub> is the thickness of the silicon channel, t<sub>ox</sub> is the equivalent thickness of the gate dielectric, and N is the number of sides from which the gate surrounds the channel. The drain's influence decays with channel length L as e<sup>−L/2λ</sup>. A planar transistor has one gate face (N = 1). In May 2011 Intel announced that on its 22 nm process it would stand the channel up as a fin, so the gate wraps three sides (FinFET, which Intel called Tri-Gate, N ≈ 3). That was its first entry into a production process. From 2022, Samsung, and later TSMC and Intel, switched to nanosheets, thin sheets lying flat with the gate wrapping all four sides (gate-all-around, GAA, N ≈ 4). {#ch8.p2}

### Working Out the Natural Length {#ch8.nat.t .sub3}

The question the natural length answers is: how far into the channel can the drain's influence reach? {#ch8.nat.p1}

{.sym compact=1}
- λ: the natural length, in nanometres. (It is not the wavelength λ of chapter 5; the two only share a letter.) {#ch8.nat.s1}
- t<sub>si</sub> and t<sub>ox</sub>: the thickness of the silicon channel and of the gate dielectric, in nanometres. The “gate dielectric” is the insulating layer between gate and channel. {#ch8.nat.s2}
- ε<sub>si</sub> and ε<sub>ox</sub>: the permittivities (chapter 2) of silicon and silicon dioxide, 11.7 and 3.9 times that of vacuum. Their ratio is exactly 3. {#ch8.nat.s3}
- N: how many sides of the channel the gate covers, no unit. {#ch8.nat.s4}

Why the square root? Two thicknesses multiplied give “square nanometres”, and only the square root turns that back into a length. The thinner the channel and the dielectric, the closer the gate is to every part of the channel, and the less the drain can reach in. N is in the denominator: the more sides covered, the shorter λ. Put in the three structures: {#ch8.nat.p2}

{.plain .steps compact=1}
1. Planar: √(3 × 10 × 1.0 ÷ 1) = √30 = 5.5 nm. {#ch8.nat.c1}
2. Fin: √(3 × 6 × 0.9 ÷ 3) = √5.4 = 2.3 nm. {#ch8.nat.c2}
3. Nanosheet: √(3 × 5 × 0.9 ÷ 4) = √3.375 = 1.8 nm. {#ch8.nat.c3}

Now the decay e<sup>−L/2λ</sup>. L is the channel length, and for every extra 2λ of it only 37% of the drain's influence is left. When L is 6 times λ, e<sup>−3</sup> is about 5%, which is where “five or six times” at the start of the chapter comes from. {#ch8.nat.p3}
:::

::: strings
dg.shapes.cap: Figure 13. Cross-sections of three transistors perpendicular to the current (schematic; not to scale). Gold is the gate and cyan is the channel. A very thin gate dielectric lies between gate and channel and is not drawn. Current flows perpendicular to the page.
:::

::: prose ch8-3
### How Short the Channel Can Be While the Gate Still Holds {#ch8.model.title}

Choose a structure, and drag the channel length, channel thickness and gate-dielectric thickness. The upper plot is a schematic cross-section. The lower plot shows the swing of the three structures against channel length, with the vertical line at the length you chose and the dashed line at the 60 mV limit. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Above: cross-sections of planar, fin and gate-all-around transistors. Below: subthreshold swing against channel length
ch8.leg.planar: Planar
ch8.leg.finfet: FinFET
ch8.leg.gaa: GAA
ch8.ctl.shape: Structure
ch8.shape.planar: Planar
ch8.shape.finfet: FinFET
ch8.shape.gaa: Gate-all-around (GAA)
ch8.ctl.L: Channel length
ch8.ctl.tsi: Channel thickness
ch8.ctl.tox: Equivalent gate-dielectric thickness
ch8.read.lam: Natural length λ
ch8.read.ratio: L / λ
ch8.read.s: Subthreshold swing
ch8.read.dibl: DIBL
ch8.read.leak: Off-state leakage (relative to long channel)
:::

::: prose ch8-4
Take a 10 nm channel thickness (the depletion depth of a planar transistor) and a 1.0 nm equivalent dielectric. A planar transistor with a 20 nm channel has a swing of 135 mV/decade, DIBL of 213 mV/V, and off-state leakage about 690 times that of a long channel. This is why planar transistors stopped around 20 nm. Switch to a 6 nm-wide fin (dielectric 0.9 nm), and λ falls from 5.5 nm to 2.3 nm; a 16 nm channel then has a swing of 64 mV/decade and DIBL of 34 mV/V. A 5 nm-thick gate-all-around nanosheet still has 65 mV/decade at a 12 nm channel. {#ch8.p3}

Why not make the dielectric thinner still? When the gate dielectric is only a nanometre or two thick, electrons <a href="../../../physics/modern/quantum-tunneling/">tunnel</a> straight through it. That is why, from 2007, silicon dioxide was replaced by hafnium oxide, which has a higher dielectric constant: physically thicker, electrically thinner. Why not make the fin thinner? In a few nanometres of silicon, mobility and size variations get worse. So the step after gate-all-around is not to make a single transistor shorter, but to stack n-type on top of p-type (CFET), which saves half the area. {#ch8.p4}
:::

::: strings
ch8.work: Work it out: 135, 213 and 690 times
:::

::: prose ch8-work
The four numbers for the 20 nm planar transistor, step by step: {#ch8.calc.p1}

{.plain .steps compact=1}
1. L/2λ = 20 ÷ (2 × 5.48) = 1.83, and e<sup>−1.83</sup> = 0.161. The formula has a smaller second term, 2e<sup>−L/λ</sup> = 0.052, and the two add up to 0.213. {#ch8.calc.c1}
2. This page takes that directly as the DIBL: for every extra volt on the drain the threshold falls by 0.213 volts, written 213 mV/V. With 0.75 V on the drain it falls by 160 millivolts, from 0.30 V to 0.14 V. {#ch8.calc.c2}
3. Swing: for a long channel it is 1.3 × 59.5 = 77.4 millivolts, and it must be divided by 1 − 2 × 0.213 = 0.574, which gives 135 millivolts. {#ch8.calc.c3}
4. Leakage: from the threshold down to a gate voltage of 0 there used to be 300 ÷ 77.4 = 3.88 swings, and now there are only 140 ÷ 135 = 1.04. That is 2.84 fewer, so the leakage is 10<sup>2.84</sup> ≈ 690 times larger. {#ch8.calc.c4}

The fin works the same way: 16 ÷ (2 × 2.32) = 3.44, the two terms are 0.032 and 0.002, and they add up to 0.034. So the DIBL is 34 mV/V and the swing is 59.5 ÷ (1 − 0.068) = 64 millivolts. {#ch8.calc.p2}
:::

::: prose ch8-5
The natural length uses Colinge's (2004) multi-gate formula, and N = 1, 3 and 4 are approximations. The short-channel factor e<sup>−L/2λ</sup> + 2e<sup>−L/λ</sup> comes from the threshold model of Liu and colleagues (1993), the form that the BSIM model uses. This page takes that factor directly as DIBL (coefficient 1), then computes the swing with S = S<sub>long</sub>/(1 − 2θ). It is a simplification: the trends and orders of magnitude are right, but the numbers are not those of any particular production line. The long-channel swing uses n = 1.3 for planar and n = 1 for fully depleted fins and nanosheets. Real devices also have source and drain dopant diffusion, quantum confinement and parasitic resistance, which the model leaves out. {#ch8.limit .take}

What the names mean: θ is the sum of the two terms above. S<sub>long</sub> is the swing when the channel is very long. BSIM (Berkeley Short-channel IGFET Model; an IGFET, insulated-gate field-effect transistor, is the same thing as a MOSFET) is the set of transistor formulas that chip-design software commonly uses. “Quantum confinement” is what happens when silicon is only a few nanometres thin: the energy levels of its electrons are squeezed upwards. {#ch8.gloss .take}
:::

::: strings
ch8.unit.nm: {v} nm
ch8.unit.mv: {v} mV/dec
ch8.unit.mvv: {v} mV/V
ch8.unit.x: {v} times
ch8.unit.lost: Cannot be switched off
ch8.cv.L: Channel length (nm)
ch8.cv.S: Swing (mV/decade)
ch8.cv.gate: Gate
ch8.cv.ch: Channel
ch8.say.good: L is {r} times λ, and the gate holds well: swing {s}, DIBL {dibl} mV/V, off-state leakage {leak} times that of a long channel.
ch8.say.marginal: L is only {r} times λ: the swing has worsened to {s}, DIBL is {dibl} mV/V, and the 0.75 V drain voltage has lowered the threshold by about {dvt} mV. Off-state leakage is {leak} times that of a long channel.
ch8.say.lost: L is only {r} times λ: the drain's electric field now crosses the whole channel, and the gate cannot shut it off. This geometry cannot make a switch.
:::

::: prose ch9
Shrinking transistors get faster, but shrinking wires get slower. When the cross-section gets small, resistance climbs as the square of the shrinkage, and scattering from surfaces and grain boundaries pushes copper's resistivity up sharply below about 20 nm. {#ch9.law .law}

A chip has more than a dozen layers of metal wire. The bottom few layers are the finest, and they connect neighbouring transistors. A wire's resistance is R = ρL/(width × height). Its capacitance is about 0.2 fF per micrometre (a common rule of thumb) and hardly changes with size. The delay of a signal travelling along a wire is about 0.38·r·c·L²: it is proportional to the square of the length and inversely proportional to the cross-section. (<a href="../../../physics/circuits/ohms-law/">Ohm’s Law</a>) {#ch9.p1}

The letters in these two formulas: {#ch9.sym.p1}

{.sym compact=1}
- R: the resistance of the whole wire, in ohms (Ω). ρ: the resistivity, how strongly the material itself resists current (chapter 1). L: the length of the wire. {#ch9.sym.s1}
- width × height: the cross-section. A longer path is harder to get through and a larger cross-section is easier, so L is on top and the cross-section is underneath. Halve both the width and the height and only a quarter of the cross-section is left, so the resistance is 4 times larger; that is the “square” at the start of the chapter. {#ch9.sym.s2}
- r: resistance per micrometre. c: capacitance per micrometre, because a wire also has to be charged before the voltage at its far end changes. 1 femtofarad (fF) is 10⁻¹⁵ farads. {#ch9.sym.s3}
- L²: twice the length means twice the charge to deliver and twice the resistance in the way, so the time is 4 times longer. {#ch9.sym.s4}
- 0.38: resistance and capacitance are spread along the whole wire, and the near part is charged through only a short stretch of resistance, so the time is shorter than R times C. 0.38 is for the moment when the far end reaches half its final voltage. {#ch9.sym.s5}
:::

::: prose ch9-2
Worse, when the line width approaches the **mean free path** of electrons (about 40 nm for copper), electrons hit the sidewalls and grain boundaries so often that the resistivity itself rises. Copper also diffuses into the surrounding insulator, so it must be lined with a barrier. The barrier barely conducts, yet it takes up several nanometres. Ruthenium's mean free path is only about 6.6 nm. Its bulk resistivity is more than four times copper's, but it is less sensitive to size, and it can do without a barrier. {#ch9.p2}
:::

::: strings
dg.wires.cap: Figure 14. Wires on a chip. The first panel shows the layers (schematic): the layers closer to the transistors are thinner. The second shows the cross-section of the bottom wire at 24 nm pitch, drawn to scale; the dimensions and the conducting share come from the model below (barrier at its default of 2 nm).
:::

::: prose ch9-3
### How Much Resistance the Thinnest Wire Has {#ch9.model.title}

Drag the metal pitch (the line width is half the pitch and the height is twice the width), the thickness of copper's barrier layer, and the wire length. The upper plot is a cross-section: gold is conductor, grey is barrier. The lower plot shows the resistance per micrometre of the two metals against pitch (log scale), with the vertical line at the pitch you chose. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Above: cross-sections of copper and ruthenium wires. Below: log plot of resistance per micrometre against metal pitch
ch9.cv.cu: Copper
ch9.cv.ru: Ruthenium
ch9.ctl.pitch: Metal pitch
ch9.ctl.bar: Copper barrier thickness
ch9.ctl.len: Wire length
ch9.read.cu: Copper: resistance per micrometre
ch9.read.ru: Ruthenium: resistance per micrometre
ch9.read.share: Share of a copper wire's cross-section that actually conducts
ch9.read.delay: RC delay of this wire (copper / ruthenium)
:::

::: prose ch9-4
With a 2 nm barrier and a 24 nm pitch (the tightest metal of the “3 nm” node), a copper wire has about 816 Ω per micrometre, and ruthenium about 466 Ω. A 100 µm copper wire has a delay of about 620 ps, longer than one clock period at 4 GHz. That is why the finest bottom wires serve only to connect neighbours within a few micrometres. Long-distance signals travel on much thicker upper wires, and repeater amplifiers are inserted along the way. {#ch9.p3}

Delay goes as the square of the length, so short wires are no problem at all: 5 micrometres is 1/20 of 100 micrometres, and the delay is only 1/400, about 1.6 picoseconds. {#ch9.calc.p2}

With these settings, ruthenium beats copper below a pitch of about 39 nm. Reduce the barrier to zero and the crossover retreats to about 11 nm. So copper loses to ruthenium mainly because of the barrier. A trade-press report from August 2025 (SemiEngineering) gives the figure: at line widths of 17 nm or less, ruthenium conducts better than copper. The industry is already acting: Intel used cobalt in the bottom two layers of its 10 nm process, and imec reported in June 2025 ruthenium lines at a 16 nm pitch, etched directly. Wires are also one of the motives for backside power: the power lines move to the back of the wafer, leaving the fine wires on the front entirely for signals. {#ch9.p4}
:::

::: strings
ch9.work: Work it out: 816 ohms and 620 picoseconds
:::

::: prose ch9-work
Where 816 ohms and 620 picoseconds come from: {#ch9.calc.p1}

{.plain .steps compact=1}
1. The line is 12 nm wide and 24 nm high. Copper gives up 2 nm to the barrier on both sides and at the bottom, leaving 8 × 22 = 176 square nanometres. {#ch9.calc.c1}
2. If the resistivity were still that of a large piece of copper, 1.68 µΩ·cm, one micrometre would have 95 Ω. But in a line this fine the model's resistivity is 14.4 µΩ·cm, about 8.6 times higher, so it is 816 Ω. {#ch9.calc.c2}
3. Ruthenium needs no barrier, so its cross-section is 12 × 24 = 288 square nanometres. Its resistivity rises only from 7.1 to 13.4 µΩ·cm, about 1.9 times, which gives 466 Ω. {#ch9.calc.c3}
4. For 100 micrometres of copper the total resistance is 81,600 Ω and the total capacitance 0.2 × 100 = 20 fF. Multiplied, that is 1.63×10⁻⁹ seconds, and times 0.38 it is 6.2×10⁻¹⁰ seconds, or 620 picoseconds. One clock period at 4 GHz is 1 second ÷ 4 billion = 250 picoseconds. {#ch9.calc.c4}
:::

::: prose ch9-5
Resistivity uses the approximation of Mayadas–Shatzkes grain-boundary scattering plus Fuchs–Sondheimer surface scattering (Steinhögl and colleagues, 2005), with grain size set equal to the line width. The grain-boundary reflection coefficient is taken as 0.4 with fully diffuse surfaces, the same for both metals, with no fit made metal by metal. The literature fits for copper wires range from 0.22 to 0.5 (with different surface parameters, the same data can be fitted equally well by several sets), and for ruthenium it is 0.40 to 0.45. So the position of the crossover is only accurate to an order of magnitude. Copper's bulk resistivity is 1.68 µΩ·cm with a mean free path of 39.9 nm; ruthenium's is 7.1 µΩ·cm and about 6.6 nm. Capacitance uses the rule of thumb 0.2 fF/µm, and the delay does not include the resistance of the driving transistor. {#ch9.limit .take}

What the names mean: “grain boundaries” are the borders between the small crystals that copper is made of, and a reflection coefficient of 0.4 means four in ten electrons bounce back from them. “Fully diffuse surfaces” means that an electron hitting a side wall leaves in a completely random direction. imec is a microelectronics research centre in Belgium. {#ch9.gloss .take}
:::

::: strings
ch9.unit.ohm: {v} Ω/µm
ch9.unit.kohm: {v} kΩ/µm
ch9.unit.pct: {v}%
ch9.unit.ps: {a} ps / {b} ps
ch9.unit.ns: {a} ns / {b} ns
ch9.unit.nm: {v} nm
ch9.unit.um: {v} µm
ch9.cv.p: Metal pitch (nm)
ch9.cv.r: Resistance per micrometre (Ω/µm)
ch9.say.cu: Pitch {p} nm: {share} of the copper wire's cross-section is conductor, giving {cu}. Ruthenium is at {ru}, so copper still wins. A {len} µm wire has a delay of {d}, and one clock period at 4 GHz is 250 ps.
ch9.say.ru: Pitch {p} nm, already below the crossover of {x} nm for these settings: ruthenium is at {ru}, lower than copper's {cu}. A {len} µm wire has a delay of {d}, and one clock period at 4 GHz is 250 ps.
ch9.say.nocu: Pitch {p} nm: the line is only {w} nm wide, and the {b} nm barrier on each side already fills the space, so a copper wire cannot be made. Ruthenium needs no barrier and comes to {ru}.
:::

::: prose ch10
Defects land on the silicon at random, so the probability that a chip escapes every defect falls exponentially with its area. Double the area and the cost of each good chip more than doubles. {#ch10.law .law}

A 300 mm silicon wafer goes through more than a thousand process steps and takes months to come out of the fab. The fab itself is extremely expensive: in March 2025 TSMC announced a further $100 billion of investment in the United States, for three fabs, two advanced packaging plants and an R&D centre, bringing its total US investment to $165 billion (a company announcement). Random particles and defects always land on it, on average D₀ per square centimetre. If the defects are independent and uniform, the number landing on a chip of area A follows a Poisson distribution, and the probability of none at all is Y = e<sup>−A·D₀</sup> (<a href="../../../probability/stochastic/poisson-process/">The Poisson Process</a>). Real defects cluster, and the Murphy model takes this into account, giving Y = ((1 − e<sup>−AD₀</sup>)/(AD₀))². Under this model, large chips yield slightly better. {#ch10.p1}

### What the Yield Formula Says {#ch10.yield.t .sub3}

Y is the **yield**, the share of chips that are good. A is the area of a chip in square centimetres, and D₀ is the defect density, the average number of defects per square centimetre. Multiplied, A·D₀ is the average number of defects per chip. 600 square millimetres is 6 square centimetres, so with D₀ = 0.1 the average is 6 × 0.1 = 0.6. {#ch10.yield.p1}

An average of 0.6 does not mean that every chip gets one. The chance of getting none is e<sup>−0.6</sup> = 0.549, or 54.9%. Why e again? Think of the chip as two halves. Both must be free of defects, so the two chances are **multiplied**; cut it finer still, and it is many chances multiplied together, which is exactly what e<sup>−x</sup> does. Doubling the area is like needing two 600 square millimetre chips to be clean at once: 0.549 × 0.549 = 0.301, so only 30.1% is left. {#ch10.yield.p2}

The Murphy model (proposed by B. T. Murphy in 1964) with the same 0.6 gives (1 − 0.549) ÷ 0.6 = 0.752, and squared that is 56.5%, a little above 54.9%. The reason is that when defects cluster, some spots take several hits and others stay cleaner. {#ch10.yield.p3}
:::

::: prose ch10-2
The other side is geometry: squares placed on a round wafer always leave some at the edge that do not fit. The number of chips that can be cut from one wafer is about πr²/A − πd/√(2A). The bigger the chip, the more edge is wasted. {#ch10.p2}

r is the radius of the wafer, 150 mm, d is its diameter, 300 mm, and A here is in square millimetres. For a 600 square millimetre chip: {#ch10.gross.p1}

{.plain .steps compact=1}
1. The first term is wafer area ÷ chip area: 70,686 ÷ 600 = 117.8 chips, the number if nothing were wasted. {#ch10.gross.c1}
2. The second estimates how many are lost at the edge: the circumference π × 300 = 942 mm, divided by the diagonal of a chip, √(2 × 600) = 34.6 mm, gives 27.2 chips. (A square of area A has a diagonal of exactly √(2A).) {#ch10.gross.c2}
3. 117.8 − 27.2 = 90.6 chips. This is an average estimate, so it need not be a whole number. {#ch10.gross.c3}

Last comes the cost: {#ch10.gross.p2}

cost per good chip = wafer price ÷ (chips per wafer × yield) {#ch10.gross.eq .eq}

The prices are 2020 estimates by CSET (Center for Security and Emerging Technology, at Georgetown University in the United States). Yield is in the denominator: halve it, and each good chip costs twice as much. {#ch10.gross.p3}
:::

::: strings
dg.package.cap: Figure 15. Side view of one large chip and of chiplets (schematic; not to scale). Chiplets are tested individually first, and bad ones (marked with a red cross) are not mounted. The good ones are bonded side by side on a silicon interposer, which connects them through fine wires inside it, and the whole assembly is then mounted on a package substrate.
:::

::: prose ch10-3
### How Many Good Chips One Wafer Yields {#ch10.model.title}

Drag the chip area and the defect density, choose the wafer price and the yield model, and try splitting a large chip into smaller chiplets. The picture shows one 300 mm wafer: green is good chips, red is those hit by a defect (white dots). Press “Scatter defects again” to get a new set of random defects. {#ch10.model.how .how}
:::

::: strings
ch10.model.aria: Schematic of a 300 mm wafer marking good chips, bad chips and the positions of random defects
ch10.ctl.area: Chip area
ch10.ctl.d0: Defect density D₀
ch10.ctl.model: Yield model
ch10.model.poisson: Poisson
ch10.model.murphy: Murphy
ch10.ctl.wafer: Wafer price (CSET 2020 estimate)
ch10.wafer.n28: 28 nm
ch10.wafer.n16: 16/12 nm
ch10.wafer.n7: 7 nm
ch10.wafer.n5: 5 nm
ch10.ctl.k: Split into chiplets
ch10.k.1: Whole chip
ch10.k.2: 2 pieces
ch10.k.4: 4 pieces
ch10.k.8: 8 pieces
ch10.btn.reroll: Scatter defects again
ch10.read.gross: Chips that fit on one wafer
ch10.read.y: Yield (model / this scatter)
ch10.read.good: Good chips
ch10.read.cost: Cost per usable chip
:::

::: prose ch10-4
Take a 600 mm² chip as an example (the AI chip assumed in the CSET report has this area). On a 5 nm wafer at the CSET estimate of $16,988, about 90.6 chips fit on a wafer. With D₀ = 0.1, the Poisson yield is 54.9% and each good chip costs about $342. Raise D₀ to 0.2, and the yield is 30.1% and the cost rises to $623. At the same defect density, a 100 mm² phone chip has a yield of 81.9%. There is also a hard ceiling on area: an exposure field is 26 × 33 mm, which is 858 mm². The high-NA EUV field is only half that. {#ch10.p3}

This is the logic of chiplets and advanced packaging. Split an 800 mm² design into four pieces of 220 mm² each (including a 10% interconnect overhead), and at D₀ = 0.2 the cost per set falls from about $1,299 to about $397. Each small piece can be tested before assembly, so a bad one means scrapping only a small piece. The price is the wiring between chiplets: packaging technologies such as silicon interposers and hybrid bonding must bring the bandwidth between chiplets close to that inside a single chip. This is what technologies like CoWoS in chapter 11 are doing. {#ch10.p4}
:::

::: strings
ch10.work: Work it out: $342, $623, $397 and $1,299
:::

::: prose ch10-work
Put into the cost formula: with D₀ = 0.1, 16,988 ÷ (90.6 × 0.549) = 16,988 ÷ 49.7 ≈ $342. With D₀ = 0.2 the average number of defects is 6 × 0.2 = 1.2, the yield is e<sup>−1.2</sup> = 0.301, and 16,988 ÷ (90.6 × 0.3012) ≈ $623. 100 square millimetres is only 1 square centimetre, so the average is 0.2 defects, and e<sup>−0.2</sup> = 81.9%. {#ch10.calc.p1}

The $397, step by step: {#ch10.calc.p2}

{.plain .steps compact=1}
1. Each piece is 800 ÷ 4 × 1.1 = 220 square millimetres, and 276.4 of them fit on a wafer. {#ch10.calc.c1}
2. The average number of defects is 2.2 × 0.2 = 0.44, so the yield is e<sup>−0.44</sup> = 64.4%. {#ch10.calc.c2}
3. Each good piece costs 16,988 ÷ (276.4 × 0.644) = $95.4, and four cost $382. {#ch10.calc.c3}
4. Each bond works 99% of the time, so all four work 0.99⁴ = 96.1% of the time, and 382 ÷ 0.961 ≈ $397. {#ch10.calc.c4}

As one whole chip: 64.8 fit on a wafer, the average number of defects is 8 × 0.2 = 1.6, the yield is 20.2%, and only about 13 are good, at about $1,299 each. This counts only the cost of the wafer, not packaging or testing. {#ch10.calc.p3}
:::

::: prose ch10-5
The model excludes the edge exclusion zone, the scribe lanes and test costs. The 10% area overhead for chiplets and the 99% success rate per bond are my assumptions. The wafer prices are 2020 foundry selling prices estimated by CSET (Khan and Mann, 2020) from depreciation and cost models; they are not prices published by TSMC, and today's prices differ. Fabs rarely publish defect densities, so the range of the slider is only illustrative. {#ch10.limit .take}

What the names mean: a “silicon interposer” is a piece of silicon with wires but no transistors, placed under the chiplets. “Hybrid bonding” joins the copper contacts of two chips directly, face to face. CoWoS is a TSMC packaging technology, short for Chip on Wafer on Substrate: the chips are mounted on a silicon interposer first, and that on the substrate. “Scribe lanes” are the gaps that the saw removes. {#ch10.gloss .take}
:::

::: strings
ch10.unit.mm2: {v} mm²
ch10.unit.d0: {v} /cm²
ch10.unit.n: {v} chips
ch10.unit.pct: {a}% / {b}%
ch10.unit.usd: ${v}
ch10.unit.piece: {k} × {a} mm²
ch10.say.one: A {a} mm² chip: {gross} fit on a wafer, the model yield is {y}, so about {good} are good. At ${price} per wafer, each good chip costs ${cost}. This random scatter of defects ruined {dead} of them.
ch10.say.chip: Split into {k} pieces of {piece} mm² each (including 10% interconnect overhead), each piece has a yield of {y}. Testing good pieces before assembly, the cost of one usable set is about ${cost}; making it as one whole chip costs ${mono}.
ch10.say.reticle: {a} mm² is already close to the largest area one exposure can cover (26 × 33 = 858 mm²). Any larger chip can only be made in pieces.
:::

::: prose ch11
Every item below is dated and sourced. Green marks what is already in production or shipping, blue marks what has been demonstrated but not yet put into production, and gold marks company plans or claims, which should be read as claims. {#ch11.law .law}

The facts in this chapter will go out of date. In November 2026 I checked company announcements, standards-body roadmaps and industry press, and I wrote in only what I could trace to a primary source, with the URLs and access dates kept in BRIEF.md. At the level of numbers, the regularities are those of the first ten chapters: density depends on pitch and cell height, speed on swing and wires, cost on area and defects. {#ch11.p1}

Abbreviations you will meet below: a **GPU** is a graphics processing unit, now also the main kind of chip for AI; **HBM** is high-bandwidth memory, several memory chips stacked in a pile; **DUV** is deep ultraviolet light, the 248 and 193 nm of chapter 5; **NA** is numerical aperture (chapter 5); **CFET** is the stacked complementary transistor (chapter 7); **IEDM** is the International Electron Devices Meeting. A “tape-out” is sending a finished design to the fab to be made. “Reticle” is another word for mask, and “5.5 reticles” means 5.5 times the largest area of one exposure, 858 mm². TB/s is trillions of bytes per second. The A in 18A, A16 and A14 comes from ångström, 0.1 nm, and like “3 nm” it is only a name. {#ch11.gloss}
:::

::: strings
ch11.filter: Filter
ch11.f.all: All
ch11.f.prod: In production
ch11.f.demo: Demonstrated
ch11.f.claim: Company claim
dg.bspdn.cap: Figure 16. Front-side and backside power delivery (schematic; not to scale). In the traditional approach, power and signal lines both sit above the transistors, and the power must pass through more than a dozen metal layers to reach them. Backside power grinds the silicon thin and brings power up from below, leaving all the upper fine wires for signals.
dg.lattice.aria: Two schematic diagrams: silicon atoms arranged in a grid, with bonds between neighbours. In the first, one silicon atom has been replaced by phosphorus, leaving a free electron beside it. In the second, one silicon atom has been replaced by boron, leaving a missing electron in a bond beside it, which is a hole.
dg.lattice.n: Phosphorus doping: n-type
dg.lattice.p: Boron doping: p-type
dg.lattice.e: Extra electron, free to move
dg.lattice.h: Missing electron in a bond: a hole
dg.junction.aria: Schematic of a pn junction: the p region on one side has many holes, the n region on the other has many electrons, and between them is a depletion region with no free carriers. The p side is about 30 nm wide and the n side about 302 nm. The built-in field in the depletion region points from the n region to the p region.
dg.junction.p: p region
dg.junction.dep: Depletion region
dg.junction.n: n region
dg.junction.xp: p side {v} nm
dg.junction.xn: n side {v} nm
dg.junction.field: Built-in field: pushes electrons back to the n region and holes back to the p region
dg.mosfet.aria: Two cross-sections of a MOSFET: n-type source and drain regions sit in a p-type substrate, with the gate above them, separated by oxide. In the first, the gate voltage is below threshold and there is no channel between source and drain. In the second, the gate voltage is above threshold, an electron channel forms under the oxide, and electrons flow from source to drain.
dg.mos.off: Off: gate below threshold
dg.mos.on: On: gate above threshold
dg.mos.g: Gate
dg.mos.s: Source
dg.mos.d: Drain
dg.mos.ox: Oxide
dg.mos.ch: Channel: electrons flow from source to drain
dg.mos.nch: No channel, only a little leakage
dg.mos.sub: p-type substrate
dg.scaling.aria: Two transistor cross-sections: the second is the first with every dimension scaled to about 0.71 times, so the gate length goes from L to L/κ.
dg.scale.before: Before shrinking
dg.scale.after: All dimensions and voltages divided by κ (κ = {k} in the figure)
dg.scale.a: Gate length L, gate width, oxide thickness, junction depth, and voltage V
dg.scale.b: Each transistor's capacitance and delay become 1/κ, and its power 1/κ². κ² times as many transistors fit in the same area, so power per unit area stays the same
dg.abbe.aria: Three light-path diagrams: light goes down through the mask, splits into the 0 and plus or minus 1 diffraction orders, and passes through the lens onto the wafer. In the first, the lines are widely spaced, all three beams enter the lens, and fringes appear on the wafer. In the second, the lines are too dense, the ±1 orders fall outside the lens, and the wafer is uniform. In the third, the illumination is tilted, the 0 and −1 orders enter the lens, and fringes return on the wafer.
dg.abbe.a: Lines widely spaced: all three beams enter the lens
dg.abbe.b: Lines too dense: ±1 orders fall outside the lens
dg.abbe.c: Oblique light: 0 and −1 orders enter the lens
dg.abbe.mask: Mask
dg.abbe.lens: Lens
dg.abbe.wafer: Wafer
dg.abbe.ra: Interference prints lines
dg.abbe.rb: One beam only: uniform glow
dg.abbe.rc: Two beams interfere: lines return
dg.euvpath.aria: EUV light-path diagram: light from the tin plasma passes in turn through the collector mirror, three illumination mirrors, the mask and six projection mirrors, with eleven reflections in all before reaching the wafer. The whole path is in vacuum, and each reflection keeps about 70%, so only about 2% is left at the end.
dg.euv.vac: Entire light path in vacuum
dg.euv.src: Tin plasma emits 13.5 nm light
dg.euv.col: Collector mirror
dg.euv.ill: Illumination
dg.euv.mask: Mask
dg.euv.proj: Projection optics (six mirrors)
dg.euv.wafer: Wafer
dg.euv.rem: Light left
dg.euv.pct: {v}%
dg.cell.aria: NAND standard cell drawn to scale: three vertical gates and six horizontal metal tracks, with a cell width of 144 nm and a height of 144 nm. Beside it, a short red line at the same scale marks 3 nm.
dg.cell.w: A: cell width = 3 × gate pitch = {w} nm
dg.cell.cpp: B: gate pitch (CPP) = {cpp} nm
dg.cell.mmp: C: metal pitch (MMP) = {mmp} nm
dg.cell.h: D: cell height = {tr} tracks × {mmp} nm = {h} nm
dg.cell.name: E: at the same scale, “{name} nm” is only this long
dg.shapes.aria: Three cross-section diagrams: a planar transistor has its gate on top of the channel only; a FinFET channel is an upright fin, with the gate wrapping three sides; a gate-all-around transistor has several thin sheets lying flat, with the gate wrapping four sides.
dg.shape.planar: Planar: gate covers 1 side
dg.shape.finfet: FinFET: gate wraps 3 sides
dg.shape.gaa: GAA: gate wraps all 4 sides
dg.shape.gate: Gate
dg.shape.ch: Channel
dg.shape.sub: Substrate
dg.wires.aria: Two schematic diagrams: the first shows the wire layers above the transistors, getting wider and thicker higher up. The second shows the cross-section of a copper wire and a ruthenium wire at 24 nm pitch. The copper wire has a 2 nm barrier along its sides and bottom, and only about 61% of its cross-section conducts; the ruthenium wire needs no barrier.
dg.wire.stack: Wire layers (schematic)
dg.wire.top: Top layers: thick, for long runs and power
dg.wire.mid: Middle layers
dg.wire.low: Bottom few layers: finest, connect nearby transistors only
dg.wire.fet: Transistors
dg.wire.dim: Pitch {p} nm: line width {w} nm, height {h} nm
dg.wire.cu: Copper
dg.wire.ru: Ruthenium
dg.wire.bar: Grey: {b} nm barrier. Only {v}% conducts
dg.wire.nobar: No barrier: all of it conducts
dg.package.aria: Two side-view schematics: the first shows one large chip mounted directly on a package substrate. The second shows four small chiplets side by side on a silicon interposer, with the interposer mounted on the package substrate, and a bad chiplet marked with a cross beside them that was not mounted.
dg.pkg.mono: Whole chip: one defect scraps the whole chip
dg.pkg.chiplet: Chiplets: test first, then assemble
dg.pkg.sub: Package substrate
dg.pkg.die: One large chip
dg.pkg.int: Silicon interposer
dg.pkg.chip: Chiplet
dg.bspdn.aria: Two cross-section diagrams: in the first, power and signal lines are both above the transistors, with thick silicon below. In the second, only signal lines sit above the transistors, the silicon has been thinned, and power lines run through the silicon from the back to the transistors.
dg.bs.front: Traditional: power and signal both run on top
dg.bs.back: Backside power: power enters from the back of the silicon
dg.bs.fet: Transistors
dg.bs.si: Silicon
dg.bs.sig: Signal wires
dg.bs.pwr: Power wires
:::

::: prose ch11-2
**Problems not yet solved**, following the earlier chapters: voltage cannot fall, so gains in performance per watt come mainly from architecture and dedicated circuits rather than from the transistor itself (chapters 3 and 4). EUV's random defects and the trade-off between dose and throughput (chapter 6). The resistance of the finest bottom wires (chapter 9). And the yield and reticle-size limits of large chips, which push designs to be split into chiplets and reassembled with advanced packaging (chapter 10). For the next step to succeed, three things are needed: CFET must be produced in volume at an acceptable yield; high-NA EUV must reach a throughput and cost that beat multiple patterning; and the chiplet interconnect in a package must approach on-chip wires in bandwidth and power. {#ch11.p2}
:::

::: strings
ch11.kind.prod: In production
ch11.kind.demo: Demonstrated
ch11.kind.claim: Claim / plan
ch11.asof: As of {d}
ch11.src: "Source: "
ch11.date: {y}-{m}
:::

::: prose ch12
When you see “a new generation of process”, first ask for four numbers: density, performance per watt, cost per good chip and lithographic resolution. Then ask what limits each of them. {#ch12.law .law}

You can now take apart a news story yourself. The four quantities below are the ones this field really compares, and each corresponds to a chapter above: {#ch12.p1}

{.fom compact=1}
- **Transistor density** (MTr/mm²): set by gate pitch × cell height (chapter 7), and limited by lithographic resolution (chapter 5) and gate control (chapter 8). Check whether it is a NAND-gate density, a weighted index, or the average over a whole chip. {#ch12.fom1}
- **Performance per watt**: power ∝ C·V²·f plus leakage, and the voltage is held back by 60 mV/decade (chapter 3). So progress increasingly comes from capacitance (shorter wires, backside power) and from architecture. A company's percentage usually means one of two things, “same power, higher speed” or “same speed, lower power”, and the two cannot be added together. {#ch12.fom2}
- **Cost per good chip**: wafer price ÷ (chips per wafer × yield) (chapter 10). A new process has more expensive wafers, and the larger the area, the more the yield matters. {#ch12.fom3}
- **Lithographic resolution**: k₁·λ/NA (chapter 5), which in practice is also limited by photon noise (chapter 6). Whether a layer is printed with a single exposure or with multiple patterning decides how many process steps that layer needs. {#ch12.fom4}

In case you have forgotten the letters above: ∝ is read “is proportional to”, so when the right side doubles, the left side doubles too. C is capacitance, V is voltage and f is how many times a switch flips per second, with the voltage counting squared (chapters 3 and 4). MTr/mm² is millions of transistors per square millimetre (chapter 7). k₁ says how close you are to the optical limit, λ is the wavelength of the light, and NA is how slanted a beam the lens can catch (chapter 5). {#ch12.sym}

When you read an announcement, you can ask these questions in order: {#ch12.p2}

{.plain .qs compact=1}
1. What are the gate pitch and metal pitch of this node? The number of nanometres in the name tells you nothing on its own. {#ch12.q1}
2. Is the performance gain at the same power or at the same speed? Against which generation is it measured? {#ch12.q2}
3. Is this in production, demonstrated, or only planned? What is the evidence of production (shipping products, the share of revenue in financial reports)? {#ch12.q3}
4. How big is the chip? Is it one die or several chiplets joined together? What packaging connects them? {#ch12.q4}

Put in one sentence: chips are getting harder to make because things that used to be *free* have become things you must pay for, one by one. Voltage is held back by *heat*, line width by *light*, wires by the *mean free path of electrons*, and area by *defects*. Each new process pays to get past one of these. {#ch12.sum .sum tag=div}

Related pages on this site: <a href="../../../computing/systems/switches-that-compute/">How a Pile of Switches Learned to Do Arithmetic</a> (how switches turn into computers), <a href="../../devices/inside-a-phone/">Ten Ideas Inside One Phone</a>, <a href="../../../physics/modern/quantum-tunneling/">Quantum Tunnelling</a>, and <a href="../../../physics/optics/lens/">The Convex Lens</a>. {#ch12.links style="margin-top:2em"}
:::

::: prose footer
Why Chips Are Getting Harder to Make · <a href="../../../">knowledge.integ.life</a><br>Models used in this page: intrinsic and doped carrier densities under non-degenerate statistics (Sze and Ng, Physics of Semiconductor Devices, 3rd ed., chapter 1; Caughey–Thomas mobility); the depletion approximation for an abrupt pn junction and the Shockley ideal diode equation (same book, chapter 2); the EKV transistor model (Enz, Krummenacher and Vittoz, 1995); Dennard scaling (Dennard et al., 1974); Abbe imaging and the Rayleigh criterion (Mack, Fundamental Principles of Optical Lithography, chapter 2); photon counting and Poisson noise; the area of standard NAND cells; the natural length of multi-gate transistors (Colinge, 2004) and the short-channel threshold model (Liu et al., 1993); the Mayadas–Shatzkes and Fuchs–Sondheimer size effects (Steinhögl et al., 2005) and distributed RC delay; the gross die formula (de Vries, 2005) and the Poisson and Murphy yield models.<br>Sources of data and facts: Karl Rupp, 50 Years of Microprocessor Trend Data (CC BY 4.0); ASML product pages and its 2025 annual report; the IRDS 2022 and 2025 lithography chapters; press releases from Intel, TSMC, Samsung, NVIDIA and imec; CSET (Khan and Mann, 2020); reports in IEEE Spectrum, SemiEngineering, TechInsights and The Register. The URL and access date for each item are given in BRIEF.md in this page's directory. {#footer .wrap tag=div}
:::

::: strings
fr.n2: <strong>TSMC N2 (2 nm class)</strong> entered volume production on schedule in the fourth quarter of 2025. It is TSMC's first generation of nanosheet (gate-all-around) transistors. At its April 2026 technology symposium, TSMC said it had received more than 20 customer tape-outs. N2 has no backside power.
fr.i18a: <strong>Intel 18A</strong>: Intel said in October 2025 that the first model of its first 18A product, the Panther Lake processor, would ship before the end of that year. The Register reported in early January 2026 that laptops with it would go on sale from 27 January at the earliest. It is Intel's first process to use gate-all-around transistors (RibbonFET) and backside power (PowerVia) together. Intel says it offers up to 15% more performance per watt than Intel 3, and 30% higher density (company figures).
fr.sf3: <strong>Samsung</strong> announced on 30 June 2022 that it had begun production on a 3 nm process, the first time the industry used gate-all-around transistors in volume production (Samsung calls them MBCFET).
fr.sf2: <strong>Samsung 2 nm</strong>: the product page for the Exynos 2600 mobile processor states that it uses a 2 nm gate-all-around process. Yield figures have come only from press reports and Samsung has not published them, so they are not given here.
fr.hna: <strong>High-NA EUV</strong> (NA 0.55, resolution 8 nm): the production model EXE:5200B is rated at 175 wafers an hour (50 mJ/cm²). ASML confirmed revenue for four 0.55 NA systems in 2025. In September 2026 at Semicon Taiwan, ASML's product lead said that 10 high-NA systems were running at four customers, with 3 more shipping or being installed. The EXE:5200B reaches 135 wafers an hour in acceptance testing. Fleet availability was 84% in July, with a target of 90% by the fourth quarter of 2026 (a company statement, as reported by Bits&Chips).
fr.hnaprod: <strong>When high NA goes into volume production</strong>: the IRDS 2025 roadmap projects first production use in 2027 (a roadmap forecast, not a fact). ASML's 2025 annual report also says it expects the EXE platform to start supporting high-volume manufacturing in 2027 (a company expectation). Its exposure field is only half that of current EUV, so large chips must be stitched or split.
fr.src1kw: <strong>EUV source power</strong>: ASML's annual report says it demonstrated the first 1,000 W EUV source in April 2025 (a demonstration, not a specification of a production model). The NXE:3800E in service is rated at more than 220 wafers an hour at 30 mJ/cm².
fr.bspdn: <strong>Backside power delivery</strong>: the power lines move from above the transistors to the back of the wafer. That leaves all the fine metal on the front for signals and shortens the power path. PowerVia, used on Intel 18A, is one such scheme.
fr.a16: <strong>TSMC A16</strong> (nanosheets plus a backside “super power rail”): earlier announced for production in the second half of 2026. The roadmap presented at the April 2026 symposium puts it in 2027 (as reported by SemiEngineering).
fr.a14: <strong>TSMC A14</strong>: announced in April 2025, planned for production in 2028. The company says that, compared with N2, it offers up to 15% higher speed at the same power, or up to 30% lower power at the same speed, and more than 20% higher logic density (company claims).
fr.a13: <strong>TSMC A13 and A12</strong>: announced in April 2026, both planned for production in 2029. A12 includes backside power (company plan).
fr.cfet: <strong>CFET (n and p transistors stacked one above the other)</strong>: at IEDM 2024, TSMC reported a monolithic CFET inverter working at a 48 nm gate pitch. imec's earlier roadmap put CFET into mainstream production around 2032, at the A5 node. All of this is still at the research stage.
fr.cowos: <strong>Advanced packaging</strong>: in April 2026 TSMC said it is producing CoWoS packages at 5.5 times the reticle area, and plans to reach 14 times the reticle by 2028, holding about 10 large compute chips and 20 HBM memory stacks (a plan).
fr.blackwell: <strong>Large chips built from two dies</strong>: NVIDIA's Blackwell GPU, announced in March 2024, is made of two dies, each at the reticle limit, with 208 billion transistors in total, a 10 TB/s link between the dies, and TSMC's custom 4NP process. When one chip cannot be made larger, make two and join them.
fr.ru: <strong>New wire metal</strong>: in June 2025 imec reported ruthenium lines at a 16 nm pitch, etched directly, with an average resistance as low as 656 Ω/µm. At 18–22 nm pitch, yield across the wafer was above 90% (research-line results).
fr.smic: <strong>A route without EUV</strong>: TechInsights analysed Huawei's Kirin 9030 in December 2025, confirmed that it uses SMIC's N+3 process, and judged its scaling clearly weaker than TSMC's or Samsung's 5 nm. Such processes are widely believed to rely on DUV multiple patterning (chapter 5), but the process details have not been disclosed officially.
fr.rapidus: <strong>Rapidus</strong> (Japan) announced in July 2025 that its plant in Hokkaido had begun prototyping 2 nm gate-all-around chips, with a target of volume production in 2027 (a company plan).
common.na: —
:::
