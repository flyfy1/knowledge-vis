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
ch6.title: EUV: Why One Scanner Is So Hard to Build
ch7.title: There Is No 3 Nanometre in “3 nm”
ch8.title: Changing the Shape of the Transistor
ch9.title: Wires Become the Bottleneck
ch10.title: Yield and Cost: Why Big Chips Are Expensive
ch11.title: Where the Frontier Is (as of November 2026)
ch12.title: How to Read a Chip News Story
:::

::: prose ch1
Pure silicon barely conducts. Add a tiny amount of impurity and its conductivity can rise several hundred thousand times. Every chip rests on being able to decide, on purpose, where current flows. {#ch1.law .law}

Copper has plenty of electrons that can move at any time, so it always conducts. Glass has none, so it never does. Silicon sits between the two: its electrons are held in chemical bonds between atoms, and to break free one needs about 1.12 electron volts of energy, called the **band gap**. A freed electron can move, and the gap it leaves behind, a **hole**, can move too. Both carry current. {#ch1.p1}
:::

::: prose ch1-2
This energy comes from heat. At temperature T, the probability that a state is occupied by an electron is given by the **Fermi–Dirac distribution** f(E) = 1/(1 + e<sup>(E−E<sub>F</sub>)/kT</sup>). When an energy lies many kT above the Fermi level E<sub>F</sub>, this is almost the Boltzmann factor e<sup>−(E−E<sub>F</sub>)/kT</sup>. At room temperature kT is only 0.026 electron volts, so reaching half the band gap takes about 22 kT. The probability is tiny, but not zero. Multiply it by the number of states in the conduction band that can hold an electron, and you get the intrinsic carrier density n<sub>i</sub> = √(N<sub>c</sub>N<sub>v</sub>)·e<sup>−E<sub>g</sub>/2kT</sup>. For where the Boltzmann factor comes from, see <a href="../../../physics/thermal/kinetic-theory/">The Microscopic Picture of Gas Pressure</a>; for why energy comes in packets, see <a href="../../../physics/modern/quantum-basics/">Quantum Basics</a>. {#ch1.p2}
:::

::: strings
dg.lattice.cap: Figure 1. A single impurity atom in a silicon crystal (schematic: real silicon is three-dimensional, with four neighbours per atom, and is flattened here into a plane). Phosphorus has one more valence electron than silicon. The extra electron is in no bond, so it can move freely. Boron has one fewer, leaving a gap in one bond into which a neighbouring electron can hop, which amounts to the gap moving.
:::

::: prose ch1-3
### How Many Electrons Silicon Has to Conduct With {#ch1.model.title}

Drag the temperature and the doping concentration, and choose phosphorus (extra electrons, n-type) or boron (extra holes, p-type). The upper plot is the band diagram: the closer the Fermi level E<sub>F</sub> (gold line) is to the bottom of the conduction band E<sub>c</sub>, the more electrons there are; E<sub>v</sub> is the top of the valence band. The curve on the right is the Fermi–Dirac distribution. The lower plot shows electron and hole densities against temperature, and the vertical line marks the temperature you chose. {#ch1.model.how .how}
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

Temperature is the other lever. Near room temperature, every rise of about 9 K doubles the intrinsic density. In silicon doped at 10¹⁶, thermal carriers match the dopant supply at about 649 K (about 376 °C), and past that point the doping no longer controls anything. Chips run far below this, but the exponential comes back in chapter 3 in the form of leakage. {#ch1.p4}
:::

::: prose ch1-5
Simplifications: all impurities are assumed to be ionised (not true below about 100 K); band-gap narrowing at heavy doping is ignored; mobility is the empirical Caughey–Thomas (1967) fit at 300 K and does not vary with temperature; the band gap E<sub>g</sub>(T) uses the Varshni formula. N<sub>c</sub> and N<sub>v</sub> are taken at 300 K as 2.86×10¹⁹ and 2.66×10¹⁹ per cm³, the pair given by Sze and Lee, Semiconductor Devices: Physics and Technology, 3rd edition. The same book lists an intrinsic density of 9.65×10⁹; the formula on this page gives 9.9×10⁹, about 2% higher. Textbooks and databases do not agree on these two numbers: Green (1990) gives N<sub>v</sub> as 3.1×10¹⁹, and the Ioffe Institute database gives 3.2×10¹⁹ and 1.8×10¹⁹, which put into the same formula give 8.6×10⁹. {#ch1.limit .take}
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

The n-type side has many electrons, the p-type side has many holes. Once they are joined, electrons diffuse into the p region and holes diffuse into the n region, and they cancel each other at the boundary. That leaves a layer with no free carriers, only fixed charged impurity ions, called the **depletion region**. These ions create an electric field that pushes later carriers back, until diffusion and field balance. The voltage that corresponds to this field is the **built-in potential** V<sub>bi</sub> = (kT/q)·ln(N<sub>A</sub>N<sub>D</sub>/n<sub>i</sub>²), which brings back n<sub>i</sub> from chapter 1. {#ch2.p1}
:::

::: prose ch2-2
Apply a forward voltage and the wall gets lower, and the carriers that get over it grow as the Boltzmann factor e<sup>qV/kT</sup>. Apply a reverse voltage and the wall gets higher, and almost no current flows. This is the **Shockley diode equation** I = I<sub>s</sub>(e<sup>qV/kT</sup> − 1). To picture the field in the depletion region, compare it with the page on <a href="../../../physics/electromagnetism/electric-fields/">Electric Fields</a>. {#ch2.p2}
:::

::: strings
dg.junction.cap: Figure 2. A pn junction with no applied voltage (the depletion region's width on each side is drawn in the ratio the model below gives for the default doping; the rest is schematic). Open circles are holes and filled dots are electrons. The circled − and + are fixed impurity ions that have lost their carriers. The two sides carry equal total charge, so the more lightly doped n side depletes more widely.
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

Remember this 60 millivolts. In the next chapter it returns under the name “subthreshold swing,” and it is why supply voltages have stopped falling over the past two decades. {#ch2.p4}
:::

::: prose ch2-5
The model is an abrupt junction with the depletion approximation and an ideal diode: recombination current in the depletion region, high injection and series resistance are not included. The minority-carrier lifetime is taken as 1 µs and affects only the size of I<sub>s</sub>, not the 60 millivolt slope. {#ch2.limit .take}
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

A MOSFET is the junction of chapter 2 with a gate added: an electrode on top of a very thin insulating layer. When the gate voltage exceeds the **threshold voltage** V<sub>t</sub>, the silicon surface under the gate inverts, a conducting channel forms between source and drain, and the switch turns on. <a href="../../../computing/systems/switches-that-compute/#ch1">How a Pile of Switches Learned to Do Arithmetic</a> explains that connecting switches like this makes any logic possible. This chapter looks only at how good one switch is. {#ch3.p1}
:::

::: prose ch3-2
A good switch needs two things: a large current when on (I<sub>on</sub>, which sets speed) and a small current when off (I<sub>off</sub>, which sets standby power draw). The trouble is that below V<sub>t</sub> the current does not drop to zero at once. It decays exponentially, like a diode: the number of electrons that get over the source-side barrier is still set by the Boltzmann factor. Each reduction of the gate voltage by S = n·(kT/q)·ln10 cuts the current tenfold. S is called the **subthreshold swing**. n ≥ 1 describes how completely the gate controls the channel potential; with n = 1, S is the 59.5 millivolts of chapter 2. {#ch3.p2}
:::

::: strings
dg.mosfet.cap: Figure 3. Cross-section of an n-channel MOSFET (schematic, not to scale). The gate sits on an insulating oxide layer, and the voltage on it changes the potential of the silicon surface beneath. Below threshold, source and drain are separated by p-type silicon, which is two back-to-back pn junctions. Above threshold, electrons gather at the surface and connect source and drain.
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
By default (V<sub>t</sub> = 0.3 V, n = 1.2, room temperature), the swing is 71 mV/decade, the off current is about 1.0 nA/µm, the on current is 844 µA/µm, and the on/off ratio is 8.4×10⁵. Now try saving power. Dynamic power is proportional to the square of the voltage. Drop V<sub>DD</sub> from 0.75 V to 0.45 V and the on current falls to 100 µA/µm, under an eighth of the original. Gate delay is roughly proportional to C·V/I, so the gate becomes about 5 times slower. To win the speed back you must lower V<sub>t</sub>, but lowering V<sub>t</sub> from 0.3 V to 0.2 V raises the off-state leakage 24 times. {#ch3.p3}

This is the deadlock. If you set a budget for off-state leakage, say 1 nA per micrometre, V<sub>t</sub> cannot go below about 0.30 V. Even with perfect gate control and n = 1, it cannot go below about 0.25 V. If V<sub>t</sub> cannot fall, V<sub>DD</sub> cannot fall either, because the on state needs headroom above V<sub>t</sub>. This floor comes from kT/q. It is thermodynamic, not a sign that the process is not good enough. At 350 K, the same transistor's leakage becomes 5.4 times larger. {#ch3.p4}
:::

::: prose ch3-5
The model is the EKV interpolation (Enz, Krummenacher and Vittoz, 1995): long channel, saturation region, with no velocity saturation and no short-channel effects (those are added in chapter 8). β is set to a value that puts the on current in the hundreds of microamperes per micrometre. It is an illustrative scale that changes only the absolute current, not the on/off ratio or the swing. Devices that try to get around the 60 millivolt limit (tunnelling transistors, negative-capacitance transistors) are still under research. {#ch3.limit .take}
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
:::

::: prose ch4-2
One row of the table is easy to overlook: the voltage must also be divided by κ. Chapter 3 showed why voltage cannot fall. The model below puts the chapter 3 transistor into Dennard's table and shows what each of three choices does. {#ch4.p2}
:::

::: strings
dg.scaling.cap: Figure 4. One generation of Dennard scaling (the two transistors are drawn at the ratio 1/κ ≈ 0.71 used in the model below; the oxide is exaggerated in both).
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

::: prose ch4-5
The model's generation 0 uses 1 µm, 5 V, a threshold of 0.75 V and 25 MHz. These are round integers chosen to set the ratio of leakage to switching power at the starting point; they are not the specifications of any chip. “Shrink to 1 V, then stop” is a schematic of history, not generation-by-generation data. The frequency data come from Karl Rupp's 50 Years of Microprocessor Trend Data (CC BY 4.0; data before 2010 were collected by Horowitz and colleagues), with each point being one processor. High-κ metal gates, FinFETs and the other measures added after 2007 to hold down leakage are not in the model. {#ch4.limit .take}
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
The finest line a set of optics can print is k₁·λ/NA. The physical floor for k₁ is 0.25, so to go finer you must use a shorter wavelength, a larger numerical aperture, or split one layer's pattern across several exposures. {#ch5.law .law}

Chip patterns are made by a kind of photography: light passes through a mask carrying the pattern, a lens reduces it fourfold, and it is projected onto silicon coated with photoresist. Where the light lands, the resist changes, and after development the pattern remains. The problem is that light diffracts. A row of evenly spaced lines (period P) splits the light into beams whose directions satisfy sinθ = mλ/P, where m is the diffraction order. This is the same effect as <a href="../../../physics/waves/interference/">Interference</a> and <a href="../../../physics/modern/double-slit/">The Double-Slit Experiment</a>. {#ch5.p1}
:::

::: prose ch5-2
The lens collects only light whose sinθ is no larger than the **numerical aperture** NA. If it collects only the zeroth order, the image is a uniform glow and nothing prints. At least one first-order beam must also be collected, so that two beams interfere and bright and dark fringes appear. This is Abbe's theory of imaging, and it is the origin of Rayleigh's formula CD = k₁·λ/NA. With oblique illumination, the zeroth and first orders can be placed on opposite sides of the pupil, and the smallest period can then reach λ/(2NA), that is, a half-pitch with k₁ = 0.25. {#ch5.p2}
:::

::: strings
dg.abbe.cap: Figure 5. Which diffracted beams the lens collects (schematic; angles not to scale). The denser the lines, the farther the ±1 orders are deflected. Once they fall outside the lens, the wafer is left with uniform light. With oblique illumination, the 0 order and the −1 order each take one side of the lens, so the same lens can print a period as small as half of what it could before. Dashed lines are light the lens does not collect.
:::

::: prose ch5-3
### The Aerial Image of a Set of Evenly Spaced Lines {#ch5.model.title}

Choose the lithography tool and the illumination, drag the line period you want to print, and decide how many exposures to split it into. The upper plot shows the light intensity from one exposure on the silicon (Abbe imaging, summing over each point of the source), with the red dashed line marking the development threshold. The lower plot shows the lines that finally remain on the silicon, with different colours for different exposures. When split into several exposures, each one keeps only a line as wide as the target line width (with the threshold raised to match), and the exposures are offset and stacked together. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Above: light intensity from the mask lines after the projection lens. Below: the lines finally printed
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

But the transistors of chapters 1 to 4 keep shrinking. In the “3 nm” node of 2022, the tightest metal period is about 24 nm (see chapter 7). A single ArF immersion exposure can print only a 76 nm period. Splitting into two gives 48 nm per exposure, still not enough; splitting into four gives 96 nm per exposure, which can be printed. This is called **multiple patterning**. The 7 nm generation was made this way, and the cost is that one layer becomes many process steps. EUV reduces λ from 193 nm to 13.5 nm, and in the model a single exposure reaches a period of about 21.7 nm. However, IRDS 2025 notes that the 24 nm level in practice is still mostly “EUV printing a 46 nm period, then one more double-patterning step”, because of the photoresist (see the next chapter). High-NA EUV raises NA from 0.33 to 0.55, and the model gives a single-exposure limit of 6.5 nm for the half-pitch. But depth of focus varies as λ/NA². At the same wavelength, going from NA 0.33 to 0.55 leaves only 36% of the original depth of focus: the wafer must be flatter and the resist thinner. {#ch5.p4}
:::

::: prose ch5-5
The model is scalar Abbe imaging with a thin mask and a one-dimensional source. It has no polarisation, no three-dimensional mask effects, no resist diffusion and no stochastic effects, and the illumination shapes are schematic. “Can print” means a contrast threshold of 0.3, an empirical value I chose. The extent of the two sources (conventional σ ≤ 0.6, dipole σ 0.7 to 0.95) is also my choice, and the model's printing limit moves with these three numbers. The resolutions ASML quotes for its EUV tools (13 nm at 0.33 NA, 8 nm at 0.55 NA) are looser than the model's optical limit. The gap comes from the resist and from the photon noise in the next chapter. {#ch5.limit .take}
:::

::: strings
ch5.unit.nm: {v} nm
ch5.unit.x: {v}
ch5.cv.x: Position on wafer (nm)
ch5.cv.I: Intensity
ch5.cv.th: Threshold
ch5.cv.wafer: Printed lines
ch5.cv.none: Cannot print
ch5.say.ok: Period per exposure {ep} nm, k₁ = {k1}, contrast {c}: it prints. {splitNote}
ch5.say.weak: Period per exposure {ep} nm, k₁ = {k1}, but the contrast is only {c}: the light and dark differ too little, and the resist cannot tell where to keep material. Try off-axis illumination, more exposures, or a machine with a shorter wavelength.
ch5.say.dark: Period per exposure {ep} nm is smaller than the limit at which this tool can collect first-order diffracted light. The image plane has only uniform light, and nothing prints. Split into more exposures, or switch to a machine with a shorter wavelength and a larger numerical aperture.
ch5.split.note2: The cost is that this layer is done twice (or with a self-aligned sidewall process), doubling the steps and the overlay error.
ch5.split.note4: The cost is a quadruple pattern: the same layer needs several more rounds of deposition and etching, and each round adds overlay error and cost.
:::

::: prose ch6
Light at 13.5 nm is absorbed by almost every material, so it must travel through vacuum and be carried by mirrors. Each mirror reflects only about 70% of it, so only a few percent reaches the wafer. {#ch6.law .law}

Light at a wavelength of 13.5 nm has a photon energy of hc/λ = 91.8 electron volts, 14.3 times that of a 193 nm photon (6.42 electron volts). Such photons are absorbed by air, glass and almost any material, so lenses cannot be used. The whole light path must be in vacuum, with mirrors. An ordinary mirror cannot reflect this light. Instead, molybdenum and silicon are deposited alternately as a multilayer of about fifty pairs, a hundred layers or so, each only a few nanometres thick, so that the light reflected from each interface adds in phase. Mirrors of this kind measure 68% to 70% reflectivity at 13.5 nm (Lawrence Livermore National Laboratory reached 70.0% in 2001 with 50 pairs of layers), and the theoretical limit of an ideal structure is often quoted as about 75%. For the photon energy calculation, compare <a href="../../../physics/modern/photoelectric-effect/">The Photoelectric Effect</a>. {#ch6.p1}
:::

::: prose ch6-2
The light source also needs a workaround. A stream of molten tin droplets about 25 micrometres across flies through a vacuum chamber at 50,000 per second. Each drop is first flattened by a weak laser, then struck by a strong carbon dioxide laser, turning it into plasma at about 200,000 °C. The plasma emits 13.5 nm light, which a collector mirror gathers. Tin also contaminates the collector mirror: a deposit only a few nanometres thick can ruin it. {#ch6.p2}
:::

::: strings
dg.euvpath.cap: Figure 6. The path of EUV light from source to wafer (schematic: mirror positions and shapes are not real. The reflection count is the model's default of 11; the chapter's note explains how it is counted). The gold percentages are the fraction remaining with 70% reflectivity per mirror, matching the model. The mask is itself a mirror, and the pattern sits on its reflective layer.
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

Why not simply use a lower dose? Set the dose to 30 mJ/cm² and see the plot below: a 13 nm square cell receives on average about 3,446 EUV photons, with Poisson fluctuation of about 1.7%. At the same dose, 193 nm light on a 38 nm square cell gives about 420,000 photons. Each EUV photon carries much more energy, so the same energy delivers fewer photons and the randomness is greater. (This is the statistics of <a href="../../../probability/stochastic/poisson-process/">The Poisson Process</a>.) The smaller the line width, the smaller the cell and the fewer the photons. The IRDS roadmap therefore says that random defects and line-edge roughness are harder problems than resolution. So source power has become the key to output: ASML's 2025 annual report says it demonstrated a 1,000 W EUV source in April 2025. {#ch6.p4}
:::

::: prose ch6-5
The model counts only reflection losses and photon numbers. The 11 reflections is my illustrative count: 1 collector mirror, 3 in the illumination system, 1 mask bounce and 6 in the projection optics. The literature gives six projection mirrors and at least two illumination mirrors; the exact number in the illumination system differs between machine generations. Photon counts are of incident photons: the resist's absorbed fraction and secondary electrons are not included. {#ch6.limit .take}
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

Before the 1990s, a node name roughly equalled the transistor's gate length. Later the gate length shrank more slowly, but the names kept going down at the old pace of 0.7 per generation, and became labels. The IEEE device roadmap, IRDS, changed the notation outright: the 2022 generation is called “G48M24”, meaning a contacted gate pitch (CPP) of 48 nm and a tightest metal pitch (MMP) of 24 nm. The market name is “3 nm”. {#ch7.p1}
:::

::: prose ch7-2
Chip logic is built from standard cells. A two-input NAND gate (four transistors; <a href="../../../computing/systems/switches-that-compute/#ch2">why that is enough</a>) is 3 gate pitches wide and as tall as a number of metal tracks, so cell height = number of tracks × metal pitch. Multiply the area and you have the density. {#ch7.p2}
:::

::: strings
dg.cell.cap: Figure 7. The two-input NAND cell of the IRDS “3 nm” generation (G48M24, 6 tracks), drawn to scale from the model below. The gold vertical bars are gates and the purple horizontal bars are metal tracks.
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

The model shows what has been driving density. Over these years the gate pitch has come down only from 54 to 48, 45 and 42 nm, and very slowly (the next chapter explains why gate length is hard to shrink further). So engineers have worked on the cell height (fewer fins per transistor, moving power lines to the back, see chapter 11), and on stacking n-type and p-type transistors on top of each other (CFET). On the roadmap, the “1.0 nm” generation is a two-layer device, which doubles density at the same pitch: the model gives 833 MTr/mm². {#ch7.p4}
:::

::: prose ch7-5
This is a model of the NAND gate's geometry only. Intel's 2017 density metric is 0.6 × NAND density + 0.4 × scan flip-flop density, which gives 100.8 MTr/mm² for Intel 10 nm. A whole chip has a lower average density because of caches, analogue circuits and routing gaps. The track counts for the IRDS generations (6, 6, 5, 5) are my assumptions; the roadmap itself gives the pitches. The cell width for Intel 14 nm is taken as 4 gate pitches (it has no single-diffusion break), which is also my assumption. {#ch7.limit .take}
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
:::

::: strings
dg.shapes.cap: Figure 8. Cross-sections of three transistors perpendicular to the current (schematic; not to scale). Gold is the gate and cyan is the channel. A very thin gate dielectric lies between gate and channel and is not drawn. Current flows perpendicular to the page.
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

::: prose ch8-5
The natural length uses Colinge's (2004) multi-gate formula, and N = 1, 3 and 4 are approximations. The short-channel factor e<sup>−L/2λ</sup> + 2e<sup>−L/λ</sup> comes from the threshold model of Liu and colleagues (1993), the form that the BSIM model uses. This page takes that factor directly as DIBL (coefficient 1), then computes the swing with S = S<sub>long</sub>/(1 − 2θ). It is a simplification: the trends and orders of magnitude are right, but the numbers are not those of any particular production line. The long-channel swing uses n = 1.3 for planar and n = 1 for fully depleted fins and nanosheets. Real devices also have source and drain dopant diffusion, quantum confinement and parasitic resistance, which the model leaves out. {#ch8.limit .take}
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
:::

::: prose ch9-2
Worse, when the line width approaches the **mean free path** of electrons (about 40 nm for copper), electrons hit the sidewalls and grain boundaries so often that the resistivity itself rises. Copper also diffuses into the surrounding insulator, so it must be lined with a barrier. The barrier barely conducts, yet it takes up several nanometres. Ruthenium's mean free path is only about 6.6 nm. Its bulk resistivity is more than four times copper's, but it is less sensitive to size, and it can do without a barrier. {#ch9.p2}
:::

::: strings
dg.wires.cap: Figure 9. Wires on a chip. The first panel shows the layers (schematic): the layers closer to the transistors are thinner. The second shows the cross-section of the bottom wire at 24 nm pitch, drawn to scale; the dimensions and the conducting share come from the model below (barrier at its default of 2 nm).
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

With these settings, ruthenium beats copper below a pitch of about 39 nm. Reduce the barrier to zero and the crossover retreats to about 11 nm. So copper loses to ruthenium mainly because of the barrier. A trade-press report from August 2025 (SemiEngineering) gives the figure: at line widths of 17 nm or less, ruthenium conducts better than copper. The industry is already acting: Intel used cobalt in the bottom two layers of its 10 nm process, and imec reported in June 2025 ruthenium lines at a 16 nm pitch, etched directly. Wires are also one of the motives for backside power: the power lines move to the back of the wafer, leaving the fine wires on the front entirely for signals. {#ch9.p4}
:::

::: prose ch9-5
Resistivity uses the approximation of Mayadas–Shatzkes grain-boundary scattering plus Fuchs–Sondheimer surface scattering (Steinhögl and colleagues, 2005), with grain size set equal to the line width. The grain-boundary reflection coefficient is taken as 0.4 with fully diffuse surfaces, the same for both metals, with no fit made metal by metal. The literature fits for copper wires range from 0.22 to 0.5 (with different surface parameters, the same data can be fitted equally well by several sets), and for ruthenium it is 0.40 to 0.45. So the position of the crossover is only accurate to an order of magnitude. Copper's bulk resistivity is 1.68 µΩ·cm with a mean free path of 39.9 nm; ruthenium's is 7.1 µΩ·cm and about 6.6 nm. Capacitance uses the rule of thumb 0.2 fF/µm, and the delay does not include the resistance of the driving transistor. {#ch9.limit .take}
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

A 300 mm silicon wafer goes through thousands of process steps and takes months to come out of the fab. The fab itself is extremely expensive: in March 2025 TSMC announced a further $100 billion of investment in the United States, for three fabs, two advanced packaging plants and an R&D centre, bringing its total US investment to $165 billion (a company announcement). Random particles and defects always land on it, on average D₀ per square centimetre. If the defects are independent and uniform, the number landing on a chip of area A follows a Poisson distribution, and the probability of none at all is Y = e<sup>−A·D₀</sup> (<a href="../../../probability/stochastic/poisson-process/">The Poisson Process</a>). Real defects cluster, and the Murphy model takes this into account, giving Y = ((1 − e<sup>−AD₀</sup>)/(AD₀))². Under this model, large chips yield slightly better. {#ch10.p1}
:::

::: prose ch10-2
The other side is geometry: squares placed on a round wafer always leave some at the edge that do not fit. The number of chips that can be cut from one wafer is about πr²/A − πd/√(2A). The bigger the chip, the more edge is wasted. {#ch10.p2}
:::

::: strings
dg.package.cap: Figure 10. Side view of one large chip and of chiplets (schematic; not to scale). Chiplets are tested individually first, and bad ones (marked with a red cross) are not mounted. The good ones are bonded side by side on a silicon interposer, which connects them through fine wires inside it, and the whole assembly is then mounted on a package substrate.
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

::: prose ch10-5
The model excludes the edge exclusion zone, the scribe lanes and test costs. The 10% area overhead for chiplets and the 99% success rate per bond are my assumptions. The wafer prices are 2020 foundry selling prices estimated by CSET (Khan and Mann, 2020) from depreciation and cost models; they are not prices published by TSMC, and today's prices differ. Fabs rarely publish defect densities, so the range of the slider is only illustrative. {#ch10.limit .take}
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
:::

::: strings
ch11.filter: Filter
ch11.f.all: All
ch11.f.prod: In production
ch11.f.demo: Demonstrated
ch11.f.claim: Company claim
dg.bspdn.cap: Figure 11. Front-side and backside power delivery (schematic; not to scale). In the traditional approach, power and signal lines both sit above the transistors, and the power must pass through more than a dozen metal layers to reach them. Backside power grinds the silicon thin and brings power up from below, leaving all the upper fine wires for signals.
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
