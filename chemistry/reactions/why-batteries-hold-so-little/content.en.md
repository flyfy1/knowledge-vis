---
lang: en
---

::: strings
doc.title: Why Batteries Just Can't Hold More Charge · An Interactive Essay
doc.desc: Starting from half-reactions, the Faraday constant and the Nernst equation, we work all the way through a cell's energy density, fast charging, thermal runaway, aging and cost, and end with the 2026 frontier: every step has a model you can push around.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Chemistry · Chemical Reactions · An Interactive Essay {#hero.kicker .kicker tag=div i18n=text}
:::

# Why Batteries Just Can't Hold More Charge {#hero.title}

::: prose hero-2
Phones charge once a day, electric cars have to stop and charge every few hundred kilometres,<br>and charging always slows down toward the end {#hero.sub .sub}

Over the past thirty-odd years, the energy a lithium battery stores per kilogram has only a bit more than doubled, while the price of a cell fell to about 1% of its 1991 value by 2023. Why does energy rise so slowly? Why does the last stretch of fast charging drag? Why do batteries catch fire and wear out? This essay starts from two half-reactions and builds up one level at a time: **chemistry sets the ceiling, diffusion and resistance set the speed, heat and side reactions set how safe and how long-lived a cell is, and production volume sets the price.** Each chapter has a model you can push around, using the equations this field actually uses, scaled down. After reading, you should be able to tell which numbers in a battery news story matter, and which claims nobody has verified yet. {#hero.lead .lead}

This page was written by an AI. The models are scaled-down versions of standard models from textbooks and papers; the sources are given in each chapter and in the footer. Some parameters are chosen so that the shapes look right, and the page says so beside them. **A number a model computes is the model's output, not a measurement of any particular battery**; numbers marked “measured” or with a citation come from the literature. Each fact in the frontier chapter is dated, and the facts will go out of date. This page is not investment or purchase advice. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Electrons Are Forced Around a Detour
ch2.title: Why Lithium, and the Mass That Does Nothing
ch3.title: Voltage Curves: Flat or Sloped
ch4.title: Lithium Can't Squeeze In: Diffusion
ch5.title: Why the Last 20% Is So Slow
ch6.title: Thermal Runaway: Heat Outruns Cooling
ch7.title: Why Batteries Age
ch8.title: The Line Along Which Prices Fall
ch9.title: Where the Frontier Is (as of November 2026)
ch10.title: Next Time You Read Battery News
:::

::: prose ch1
The voltage of a battery is the difference in how eagerly the two half-reactions want electrons; the energy each electron carries equals that voltage. {#ch1.law .law}

Put a piece of zinc into copper sulfate solution, and copper deposits directly onto the zinc and the solution heats up: the zinc hands its electrons to the copper ions, and the energy turns into heat. A battery does one thing: **it keeps the two half-reactions apart**. Zinc loses electrons on one side (*Zn → Zn²⁺ + 2e⁻*), and copper ions gain electrons on the other (*Cu²⁺ + 2e⁻ → Cu*). Electrons cannot pass through the solution in the middle, so they must take the external wire, powering your light bulb or phone on the way. Ions move inside and electrons move outside; both paths must be open at the same time for the reaction to run. How a galvanic cell is put together and which way the electrons flow is shown step by step on the site's <a href="../electrochemistry/#step0">Electrochemistry</a> page, so it is not repeated here. {#ch1.p1}

Each half-reaction has a **standard electrode potential** E°, measured against the same reference (the standard hydrogen electrode). The more negative the potential, the more readily the half-reaction gives up electrons; the more positive, the more readily it accepts them. Pair two half-reactions, and the cell voltage is the difference between them. Voltage times charge is energy, so the maximum work per mole of electrons is: {#ch1.p2}

E<sub>cell</sub> = E°<sub>cathode</sub> − E°<sub>anode</sub>&emsp;&emsp;ΔG = −nFE&emsp;(F = 96 485 C/mol, the Faraday constant) {#ch1.eq .eq}

{.work}
- **Symbol by symbol.** E is the voltage, in volts (V). The small raised circle reads “standard”: the value measured at agreed concentrations and pressure. ΔG (“delta G”) is the change in free energy of the reaction, in joules; however far below zero it goes, that is the most work the reaction can do (why this is the quantity to watch: [[which-way-reactions-go#ch4|“Which Way a Reaction Goes”, chapter 4]]). n is how many moles of electrons are transferred. F is the charge of one mole of electrons: 1.602×10⁻¹⁹ coulombs for one electron, times the 6.022×10²³ in a mole, is 96 485 coulombs. {#ch1.k1}
- **Why a product, and why a minus sign.** One volt means “one joule carried out by each coulomb”, so the charge nF times the voltage E is an energy. The minus sign says whose account it is: whatever work the battery does on the outside, the free energy inside falls by the same amount. A positive voltage means a negative ΔG, a reaction that goes by itself. {#ch1.k2}
- **One cell, worked through.** The cell of chapters 5 and 6 delivers 5 Ah (ampere-hours: a current of 5 amperes for one hour); take 3.6 V as its average voltage. 5 amperes for 3600 seconds is 18 000 coulombs, or 18 000 ÷ 96 485 ≈ 0.187 mole of electrons, and −ΔG = 0.187 × 96 485 × 3.6 ≈ 65 000 joules, 65 kJ. Battery people take a shorter way: 5 Ah × 3.6 V = 18 Wh (watt-hours; 1 Wh = 3600 joules). {#ch1.k3}
:::

::: strings
dg.cell.cap: Figure 1. The skeleton of one battery (schematic, not to scale). The two half-reactions are kept apart on either side: electrons cannot pass through the electrolyte and must take the external wire, pushing the load on the way; ions pass through the separator inside and balance the charge. Both paths must be open for the reaction to run.
:::

::: prose ch1-2
### Potential ladder: pick two half-reactions and read the drop between them {#ch1.model.title}

The vertical axis is potential against the standard hydrogen electrode. Pick an anode (the side that gives up electrons) and a cathode (the side that accepts them); the gap between them is the cell voltage. The blue band is the range where water is stable at neutral (pH 7). The water-couple values in the table are standard-state (acidic) values: an anode below the band's lower edge can reduce water to hydrogen, and a cathode above its upper edge can oxidize water to oxygen. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Potential ladder: electrode potentials arranged in a column; the gap between the chosen anode and cathode is the cell voltage, and the stable window of water is marked
ch1.leg.anode: Anode
ch1.leg.cathode: Cathode
ch1.leg.water: Water stability window (pH 7)
ch1.ctl.anode: Anode
ch1.ctl.cathode: Cathode
ch1.read.E: Cell voltage
ch1.read.G: ΔG per mole of electrons
ch1.read.ev: Energy per electron
ch1.read.water: Relation to water
:::

::: prose ch1-3
Push the ladder around and three things show up. The classic zinc–copper cell is only **1.10 V**, doing 106 kJ of work per mole of electrons. The lead–acid battery in a car is **2.04 V**, already above water's 1.23 V window: it works because hydrogen and oxygen evolution on lead are very slow, a kinetic fluke, and at the end of charging it still gasses. Lithium sits at the very bottom of the table (−3.04 V), and paired with lithium cobalt oxide it gives **3.90 V**, 376 kJ per mole of electrons, more than three times the zinc–copper value. {#ch1.p3}

The cost is that voltages this high cannot be held by any water-based electrolyte: the cell must use carbonate organic solvents with a lithium salt. Organic solvents burn, which sets up chapter 6. Two more details recur later on. First, a real lithium-ion negative electrode is not lithium metal but graphite with lithium inserted; on average it sits only 0.18 V above lithium, so it loses almost no voltage. Second, the positive electrode does not have a single potential either, but a curve that changes with how much lithium it holds; chapter 3 covers this. {#ch1.p4}

Limits of the model: for the water-based couples in the table, the values are standard electrode potentials (OpenStax Chemistry 2e, Appendix L). The “potential” of an intercalation electrode is its average over the working range, computed from the measured open-circuit voltage curves in chapter 3 and converted to the hydrogen scale with Li⁺/Li = −3.04 V. Lithium cobalt oxide is taken as about 3.9 V (against lithium). ΔG = −nFE is the reversible limit; in a real discharge some energy always turns into heat, which chapter 5 calculates. The water window is drawn at its neutral (pH 7) position, while the H and O couples in the table are acidic standard-state values, so they do not land exactly on the band's two edges. As pH changes, the band's upper and lower edges shift together (about 59 mV per pH unit); its width stays 1.23 V. The window in lead–acid sulfuric acid sits higher overall, but still cannot fit the 2.04 V. {#ch1.limit .take}
:::

::: strings
ch1.water.ok: Inside the window
ch1.water.low: The anode reduces water
ch1.water.high: The cathode oxidizes water
ch1.water.both: Both ends outside the window
ch1.cv.axis: Potential vs hydrogen electrode (V)
ch1.cv.window: Water window 1.23 V
ch1.el.li: Lithium Li⁺/Li
ch1.el.graphite: Graphite LiC₆
ch1.el.zn: Zinc Zn²⁺/Zn
ch1.el.pb: Lead PbSO₄/Pb
ch1.el.h2: Hydrogen H⁺/H₂
ch1.el.cu: Copper Cu²⁺/Cu
ch1.el.lfp: LFP (LiFePO₄)
ch1.el.nmc: NMC811
ch1.el.ag: Silver Ag⁺/Ag
ch1.el.lco: LCO (LiCoO₂)
ch1.el.o2: Oxygen O₂/H₂O
ch1.el.pbo2: PbO₂/PbSO₄
ch1.unit.V: {v} V
ch1.unit.kJ: {v} kJ
ch1.unit.eV: {v} eV
ch1.say.same: The anode and the cathode picked the same half-reaction, so there is no gap: the voltage is 0 and nothing happens.
ch1.say.rev: The “anode” you picked sits <em>{E} V</em> above the “cathode”, so electrons would run the other way: if you really connected a wire, {a} would be the side that accepts electrons. Try swapping the two choices.
ch1.say.inside: {a} with {c}: voltage <em>{E} V</em>, at most {G} kJ of work per mole of electrons. Both electrodes lie inside water's stability window, so using water as the electrolyte is fine, but the voltage tops out here.
ch1.say.low: {a} with {c}: voltage <em>{E} V</em>. The anode lies below water's window, so thermodynamically it can reduce water to hydrogen. Whether that is usable depends on how slow this reaction is at the electrode surface.
ch1.say.high: {a} with {c}: voltage <em>{E} V</em>. The cathode lies above water's window, so thermodynamically it can oxidize water to oxygen. Whether that is usable depends on how slow this reaction is at the electrode surface.
ch1.say.both: {a} with {c}: voltage <em>{E} V</em>, {G} kJ per mole of electrons, far above water's 1.23 V window, so both sides would split water. This pair can only work in a water-free organic electrolyte.
:::

::: prose ch2
How much charge an electrode can store per gram is set by the Faraday constant divided by the molar mass; and in a real cell, only a little over half of the material actually takes part in the reaction. {#ch2.law .law}

How much charge a battery can store depends first on one thing: how much material has to be carried along for each electron exchanged. One mole of electrons carries 96 485 coulombs, which in everyday units is 26.8 Ah. So the **theoretical specific capacity** of a material, per gram, is: {#ch2.p1}

Q = nF / (3.6·M)&emsp;mAh/g&emsp;&emsp;(n: electrons exchanged per formula unit, M: molar mass in g/mol) {#ch2.eq .eq}

{.work}
- **Symbol by symbol.** Q is the charge one gram of material can give, in milliampere-hours per gram (mAh/g). n and M are explained beside the formula; a “formula unit” is the group of atoms the chemical formula writes out. F is again the 96 485 coulombs in one mole of electrons. The 3.6 only converts units: 1 mAh = 0.001 ampere × 3600 seconds = 3.6 coulombs. {#ch2.k1}
- **Why a division.** nF is the charge one mole of the material gives, M is what that mole weighs, and the quotient is the charge per gram. The heavier the atoms each electron drags along, the larger M and the smaller Q. {#ch2.k2}
- **Worked for lithium.** A lithium atom gives one electron, so n = 1, and one mole weighs 6.94 g: 96 485 ÷ (3.6 × 6.94) ≈ 3862. Graphite needs six carbons (6 × 12.01 ≈ 72.07 g) to hold one lithium: 96 485 ÷ (3.6 × 72.07) ≈ 372. {#ch2.k3}

Lithium's molar mass is only 6.94, which gives **3862 mAh/g**, higher than any anode material in practical use, and its potential is the most negative on the whole table. Six carbon atoms in graphite hold one lithium (LiC₆), giving only 372 mAh/g; one silicon atom can hold 3.75 lithium atoms (Li₁₅Si₄), giving 3579 mAh/g, close to lithium itself. The positive electrodes are much heavier: 274 mAh/g for lithium cobalt oxide, 276 for NMC811 (a layered oxide of nickel, manganese and cobalt mixed 8:1:1) and 170 for lithium iron phosphate (LFP), because each lithium has to be carried along with a transition-metal atom and two to four oxygen atoms. In a cell the two electrodes are connected in series, so the charge has to pass through both, and the total capacity is found by adding reciprocals (1/Q = 1/Q<sub>cathode</sub> + 1/Q<sub>anode</sub>); multiplying by the average voltage gives the theoretical specific energy. The model below starts from this theoretical value and adds, one by one, the things a real cell cannot do without. {#ch2.p2}

**“Adding reciprocals”, worked through for NMC811 and graphite.** To pass 1 Ah (1000 mAh), the positive side needs 1000 ÷ 275.5 ≈ 3.630 g and the negative side 1000 ÷ 371.9 ≈ 2.689 g. Neither can be left out, so the masses add: 6.319 g. That is all the reciprocals mean: 1/Q is “weight needed per unit of charge”. The average voltage between the two is 3.694 V, so these 6.319 g carry 1 Ah × 3.694 V = 3.694 Wh, which is 3.694 ÷ 0.006319 ≈ 585 Wh per kilogram. {#ch2.k4 .work}
:::

::: strings
dg.stack.cap: Figure 2. A thin stack repeated throughout a cell, drawn to scale (data from the LG M50 cell, Chen et al. 2020; the foils are coated on both sides, and only one side is drawn here). Only the active particles in the two coating layers store charge. The two foils, the separator, the electrolyte soaked into the pores, and the outer can are the mass the model below adds step by step.
:::

::: prose ch2-2
### From theoretical value to a cell: how much each step costs {#ch2.model.title}

Each row is one step: first convert to the capacity the material can reversibly insert and extract, then add the binder and conductive additive, the extra negative-electrode margin, the aluminum and copper foils, the separator, the electrolyte, and finally the can, cap and insulators. Areal capacity is the capacity per square centimetre of electrode: the thicker the coating, the less foil and separator per Ah. The green band is the range for mass-produced cells given by Frith et al. (2023) (NMC/NCA small cylindrical cells 245–270 Wh/kg, LFP 160–200 Wh/kg; LCO is not drawn); the red dashed line is a 4680 cell measured by teardown. NCA is a layered oxide of nickel, cobalt and aluminum, a close relative of NMC. 4680, 2170 (also written 21700) and 18650 are sizes of cylindrical cells: the first two digits are the diameter and the next ones the length, in millimeters, so a 4680 is 46 across and 80 long. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Waterfall chart: starting from the theoretical specific energy, subtract each inactive mass item in turn to get the cell's specific energy
ch2.leg.step: Specific energy after each step
ch2.leg.real: Mass-produced cell range (Frith et al. 2023)
ch2.leg.4680: Tesla 4680 measured (Ank et al. 2023)
ch2.ctl.cathode: Cathode
mat.lco: Lithium cobalt oxide
mat.nmc: NMC811
mat.lfp: Lithium iron phosphate
ch2.ctl.anode: Anode
mat.graphite: Graphite
mat.blend: Graphite + 10% silicon
mat.silicon: Silicon
mat.li: Lithium metal
ch2.ctl.areal: Areal capacity
ch2.read.theory: Theoretical specific energy
ch2.read.cell: Cell specific energy (model)
ch2.read.share: Share kept
ch2.read.active: Active material share of cell mass
:::

::: prose ch2-3
The default NMC811-on-graphite cell has a theoretical value of **585 Wh/kg**; by the time it becomes a cell, only **267 Wh/kg** is left, about 46%. In this model cell, the active positive and negative materials make up only 57% of the total mass. The last two steps use the weighing of one mass-produced cell, which stands for that one design in that one year and not for cells in general: in 2018 Ricardo took apart one Panasonic 2170 cylindrical cell from a 2018 Tesla Model 3; of its 68.6 g, the steel can, cap and insulators total 13.1 g, or **19.1%**, and the electrolyte is 6.13 g, or 1.28 g per Ah. The foil and separator thicknesses come from the teardown parameters of the LG M50 cell. Put the model's mass shares next to this weighing: positive coating 38% vs 38%, negative coating 22% vs 22%, electrolyte 9% vs 9%, aluminum foil 3% vs 3%; the model's copper foil is a little high (8% vs 6%) and its separator a little low (1% vs 2%). The 267 falls inside Frith et al.'s 245–270 Wh/kg range for mass-produced small cylindrical cells, and the LG M50 datasheet also gives about 267 Wh/kg; the Panasonic cell that was taken apart measured 255 Wh/kg. Switch to LFP and the theoretical value drops to 373, and the cell to 207 Wh/kg: the positive electrode cannot get any lighter, and its voltage is half a volt lower. {#ch2.p3}

**From 585 to 267, every step puts something more on the scale.** One ampere-hour always carries 3.694 Wh; only the mass changes. With the theoretical capacities the two materials weigh 6.32 g; with the capacity that can really go in and out, 7.86 g; with binder, conductive additive and the extra negative material, 8.30 g; with foils and separator, 9.93 g; with electrolyte, 11.21 g; with the housing, 13.86 g. 3.694 ÷ 0.01386 ≈ 267 Wh/kg. {#ch2.k5 .work}

Drag the areal capacity slider and you see the other end of this road: from 1 mAh/cm² to 8 mAh/cm², the cell goes from 169 to 282 Wh/kg. The thicker the coating, the less foil and separator it takes, but the ions must pass through a thicker electrode and charge more slowly; that is the business of chapters 4 and 5. Swapping the anode also has a ceiling: replacing graphite with lithium metal nearly doubles the theoretical value, but the cell only rises from 267 to 363 Wh/kg, because the positive electrode is still the heaviest part. Over more than thirty years, mass-produced cells have gone from about 120 Wh/kg for Sony's 1991 cell to more than 270 Wh/kg today (Frith et al. 2023), and most of that more-than-doubling comes from squeezing down the mass that does nothing, as described above. {#ch2.p4}

Limits of the model: it counts mass only, not volume (Wh/L). For the active materials, the reversible capacities are typical literature values (LCO about 140, NMC811 about 200, LFP about 160, graphite about 350, silicon about 2000 mAh/g); the silicon mean potential of 0.4 V, the two-fold margin on lithium-metal anodes and the 96% active-material fraction are this page's assumptions. The 19.1% housing share and 1.28 g of electrolyte per Ah come only from one 2170 cylindrical cell (one design, one cell, 2018). The source is a teardown report by the consultancy Ricardo, not a peer-reviewed paper, and this page read it from a copy on a third-party website: the original was not found at the publisher, and no second weighing was found to compare it with. The model has to agree with this weighing on electrolyte and housing, because those two items are taken from it; only the coatings and foils are an independent comparison. Pouch and large prismatic cells differ in proportion (Frith et al. list one VW ID.3 pouch cell, with 1 g of electrolyte per Ah), and this page has no weighing data for them, so LFP and the other anodes use the same proportions. The 207 that the model gives for LFP is a little above Frith et al.'s 160–200 Wh/kg. The measured Tesla 4680 cell is 232.5 Wh/kg (Ank et al. 2023), below the model's value for the default cell; the paper's explanation is that first-generation designs are conservative: a can wall 0.5 mm thick, thicker than the common 18650 and 21700, and about 13% of the interior volume left empty. {#ch2.limit .take}
:::

::: strings
ch2.unit.whkg: {v} Wh/kg
ch2.unit.areal: {v} mAh/cm²
ch2.step.theory: Theory (all material reacts)
ch2.step.usable: Reversibly usable capacity
ch2.step.binder: Add binder and conductive additive
ch2.step.excess: Add negative-electrode margin
ch2.step.foils: Add aluminum and copper foils
ch2.step.separator: Add separator
ch2.step.electrolyte: Add electrolyte
ch2.step.housing: Add can, cap and so on
ch2.say.graphite: {c} paired with {a}: theoretically {th} Wh/kg, and in the cell only <em>{cell} Wh/kg</em> is left, so {pct}% is kept. The step that loses the most is “{big}”, which costs {drop} Wh/kg.
ch2.say.newanode: {c} paired with {a}: theoretically {th} Wh/kg, in the cell <em>{cell} Wh/kg</em>, which is {gain} Wh/kg more than the same cathode paired with graphite. This counts only weight: the difficulty with {a} anodes is not in weight but in the volume change during charging and in cycle life, and the model does not compute those.
ch2.say.thin: At an areal capacity of only {q} mAh/cm², the same copper foil, aluminum foil and separator are spread over very little charge, and the cell reaches just <em>{cell} Wh/kg</em>. Power cells are deliberately coated this thin: the ions have a short path and the cell discharges quickly, but it stores less.
:::

::: prose ch3
The electrode potential changes with how much lithium is inserted, and the shape of that change is set by how lithium ions interact: if the attraction is strong enough, the curve collapses into a plateau. {#ch3.law .law}

Both the positive and negative electrodes of a lithium-ion battery are “hosts”: lithium ions slip into vacant sites in the crystal lattice, and electrons enter the host at the same time. How much lithium the host already holds (the insertion fraction x) sets the potential. The simplest model is the lattice gas: N sites, each either empty or occupied by a lithium, with one average interaction energy Ω between lithium atoms. Writing the free energy and differentiating with respect to x gives a generalized form of the **Nernst equation**: {#ch3.p1}

E(x) = E⁰ − (RT/F)·[ ln( x / (1−x) ) + w·(1 − 2x) ]&emsp;&emsp;w = Ω / RT {#ch3.eq .eq}

{.work}
- **Symbol by symbol.** E(x) is the potential when a fraction x of the sites is filled with lithium. E⁰ is the potential at exactly half full (x = 0.5), where both terms in the bracket are 0. ln is the natural logarithm. R = 8.314 J/(mol·K) is the gas constant and T the absolute temperature in kelvin (K); 25 °C is 298.15 K. RT is the yardstick for the thermal energy of one mole of particles. Divide it by F, the charge of one mole of electrons, and it becomes a voltage: 8.314 × 298.15 ÷ 96 485 ≈ 0.0257 V, or 25.7 mV. Ω says how strongly lithium likes to clump, in the same unit as RT, and w is how many times larger than RT it is. {#ch3.k1}
- **What “differentiating with respect to x” did.** The free energy per mole of sites (divided by RT) has two parts. The number of ways to arrange lithium and vacancies gives x ln x + (1 − x) ln(1 − x); the cost of lithium sitting next to vacancies gives w·x·(1 − x). Differentiating asks: push in a tiny bit more lithium, and how much does each part rise? The answers are ln( x / (1−x) ) and w·(1 − 2x), the two terms in the bracket. The more the free energy rises as a lithium goes in, the less energy its electron can deliver, hence the minus sign; dividing by F turns joules into volts. The same free-energy curve is drawn in [[which-way-reactions-go#ch10|“Which Way a Reaction Goes”, chapter 10]]. {#ch3.k2}
- **With numbers, w = 0.** At x = 0.9, ln(0.9 ÷ 0.1) = ln 9 ≈ 2.197, so the potential is 25.7 × 2.197 ≈ 56.5 mV below E⁰; at x = 0.1 it is 56.5 mV above. {#ch3.k3}
- **Now w = 3.** At x = 0.9 the bracket is 2.197 + 3 × (1 − 1.8) = 2.197 − 2.4 = −0.203, so the potential is 5.2 mV above E⁰, and at x = 0.1 it is 5.2 mV below. The fuller places now have the higher potential, so lithium moves from the emptier places to the fuller ones. An even spread cannot last, and the material splits into two phases. {#ch3.k4}
- **Why the border is 2.** At the halfway point, each extra 0.01 of x raises the first term by 0.04 and lowers the second by 0.02 × w. At w = 2 the two cancel exactly and the curve goes flat there. At w = 0 nothing cancels: 0.1 more of x lowers the potential by 25.7 × 0.4 ≈ 10.3 mV, the “midpoint slope” that the model below reads out. {#ch3.k5}

The first term is entropy: the fewer vacancies there are, the harder it is to squeeze in one more lithium, and the potential drops. With no interaction (w = 0), this is the textbook Nernst equation (step 2 on the <a href="../electrochemistry/#step2">Electrochemistry</a> page). The second term is the interaction. When w is greater than 2, lithium ions “prefer to clump together”: the material splits into a lithium-rich phase and a lithium-poor phase that coexist, and the curve collapses into a horizontal line over that stretch. Lithium iron phosphate behaves this way. {#ch3.p2}
:::

::: strings
dg.host.cap: Figure 3. Two hosts that each hold half their lithium (schematic). Circles are the sites in the lattice where lithium can sit; filled ones already hold lithium. When lithium is spread evenly, each addition changes the state of the whole block a little, and the potential changes with it. When the material splits into two phases, the added lithium only pushes the boundary of the lithium-rich region forward; the two phases themselves do not change, so the potential stays the same.
:::

::: prose ch3-2
### Lattice-gas model: turn up the interaction {#ch3.model.title}

w is the ratio of the interaction energy to RT. The dashed line is the single-phase solution (when w > 2 it has an unstable “doubling back” section); the gold curve is what is actually seen at equilibrium: inside the two-phase range the potential is locked onto a plateau (Maxwell equal-area construction). {#ch3.model.how .how}
:::

::: strings
ch3.model.aria1: Lattice-gas model: potential against the lithium insertion fraction; when the interaction exceeds the critical value, a plateau appears
ch3.leg.eq: Equilibrium curve
ch3.leg.single: Single-phase solution
ch3.ctl.w: Interaction w
ch3.read.slope: Mid-point slope (per 10% lithium inserted)
ch3.read.plateau: Two-phase range
:::

::: prose ch3-3
### Open-circuit voltage curves of two real cells {#ch3.model2.title}

These are the voltage curves of two real cells with no current flowing, plotted against state of charge (SoC): NMC811 on graphite (LG M50, fitted to Chen et al. 2020) and LFP on graphite (the Prada 2013 parameter set in PyBaMM, with the positive curve from Afshar et al. 2017). Battery management systems often estimate remaining charge from voltage, so a voltage measurement error is set here, and you can see how large a charge error it becomes. {#ch3.model2.how .how}
:::

::: strings
ch3.model.aria2: Two open-circuit voltage curves: the NMC cell's voltage rises smoothly with charge, while the LFP cell's is almost flat through the middle
ch3.leg.nmc: NMC811 / graphite
ch3.leg.lfp: LFP / graphite
ch3.ctl.soc: State of charge
ch3.ctl.err: Voltage error
ch3.read.nmcSlope: NMC slope
ch3.read.nmcErr: NMC charge error
ch3.read.lfpSlope: LFP slope
ch3.read.lfpErr: LFP charge error
:::

::: prose ch3-4
In the lattice-gas model, at w = 0 the potential falls 10.3 mV for each 10% of lithium inserted at the midpoint; with w raised to 3, the material splits into two phases between x = 0.071 and 0.929, and the potential becomes a plateau. Real materials are more complicated, but this is exactly the dividing line between the two classes of positive electrode. NMC-type layered oxides form a **solid solution**, with lithium spread evenly through the host, and the voltage changes smoothly with charge. Lithium iron phosphate is a **two-phase reaction**, with LiFePO₄ and FePO₄ coexisting, and its voltage plateau is extremely flat. {#ch3.p3}

The plateau is good news for users: the output voltage stays steady. For battery management it is a headache. At 50% charge, the NMC cell's open-circuit voltage changes 8.9 mV per 1% of charge, while the LFP cell changes only 0.47 mV. If the voltmeter is off by just 5 mV, the NMC charge estimate is off by ±0.6%, but the LFP one is off by ±10.6%. So the remaining charge of an LFP car depends more on “coulomb counting” (integrating the current over time), and the battery has to be fully charged every so often so that the steep slopes at the two ends of the curve can recalibrate the estimate. The plateau also hides one thing: when a battery ages, you can hardly see it in the voltage. {#ch3.p4}

Both errors are “voltage error ÷ slope of the curve”: 5 mV ÷ 8.9 mV per 1% of charge ≈ 0.6%, and 5 ÷ 0.47 ≈ 10.6%. The flatter the curve, the more charge the same voltage error covers. {#ch3.k6 .work}

Limits of the model: the lattice-gas model uses a single average interaction; real graphite forms several “stages”, and its curve shows several small steps (visible in real curves). The open-circuit voltage curves are fitted formulas from two public parameter sets. The charge error is computed only from the slope of the open-circuit voltage, without temperature, hysteresis or current-induced deviations, so the real error is larger. This page does not take a literature value for LFP's w; the slider is used only to look at the shape. {#ch3.limit .take}
:::

::: strings
ch3.read.none: None
ch3.unit.mv10: {v} mV
ch3.unit.mvpct: {v} mV/%
ch3.unit.pm: ±{v}%
ch3.unit.pmOver: over ±{v}%
ch3.unit.mv: {v} mV
ch3.unit.range: {a}–{b}
ch3.cv.x: Lithium insertion fraction x
ch3.cv.y: E − E⁰ (mV)
ch3.cv2.x: State of charge SoC
ch3.cv2.y: Open-circuit voltage (V)
ch3.say.single: w = {w}: the interaction is not yet strong enough, so the curve is a continuous slope; at the midpoint the potential drops <em>{s} mV</em> for each extra 10% of lithium inserted. Measure the voltage and you can read off x.
ch3.say.critical: w = {w}, right near the critical value of 2: the slope at the midpoint is almost zero. The curve has just been flattened here, and a little more would split it into two phases.
ch3.say.split: w = {w}: between x = {a} and {b} the material splits into two coexisting phases. Across this stretch the potential is locked to one value, and it <em>covers {pct}% of the whole range</em>. On the plateau, the voltage barely tells you how much lithium is inside.
ch3.say.lfpworse: At {s}% state of charge, a {e} mV voltage error means a {en} charge error for the NMC cell, but <em>{el}</em> for the LFP cell, {ratio} times as large.
ch3.say.similar: At {s}% state of charge, both curves have enough slope: a {e} mV voltage error gives {en} for NMC and {el} for LFP. Where LFP is hard to read charge from is the middle.
:::

::: prose ch4
Lithium moves inside a solid particle by diffusion, and the time to fill a particle is proportional to the square of its radius and inversely proportional to the diffusion coefficient. {#ch4.law .law}

After lithium ions reach the particle surface from the electrolyte, they must keep going into the particle, and they do this by diffusion driven by a concentration difference. In a spherical particle this follows the spherical-coordinate form of **Fick's second law**: {#ch4.p1}

∂c/∂t = D · (1/r²) · ∂/∂r ( r² ∂c/∂r ) {#ch4.eq .eq}

{.work}
- **As one sentence.** Think of the particle as an onion, thin shell around thin shell. In each shell, the rate at which lithium builds up = what flows in from outside − what flows on toward the center, divided by the volume of the shell. {#ch4.k1}
- **Symbol by symbol.** c is the concentration of lithium, t the time, r the distance from the center. ∂c/∂t reads “how much the concentration of this shell changes per second”, and ∂c/∂r “how much the concentration changes a small step further out”: the steeper the difference, the faster the flow. D is the diffusion coefficient, in m²/s, and says how fast lithium gets around in this solid. The r² is there because shells further out have more area, in proportion to r². {#ch4.k2}

The model below solves this equation. To understand a battery you need only the yardstick for time that it contains, called the characteristic time: {#ch4.k3}

τ = R² / D&emsp;&emsp;(τ, “tau”, in seconds; R: radius of the particle, in meters) {#ch4.eq2 .eq}

{.work}
- **Why a square.** Lithium does not march straight in through the lattice; it wanders, one step in, one step out. Wandering like this, four times as many steps take it only twice as far on average ([[random-walks#ch2|why random walks give a square root]]), so twice the distance takes four times as long. {#ch4.k4}
- **With numbers.** For the graphite particles of the LG M50 cell, R = 5.86 µm and D = 3.3×10⁻¹⁴ m²/s: τ = (5.86×10⁻⁶)² ÷ (3.3×10⁻¹⁴) ≈ 1041 seconds, about 17 minutes. Half the radius gives about 4.3 minutes. {#ch4.k5}

Lithium keeps arriving at the surface, and the inside slowly catches up by diffusion. If you charge too fast, the surface fills up first (the insertion fraction reaches 1) while the centre is still empty. At that point the particle is “full” and nothing more can go in, even if on average it holds only part of its capacity. The site's <a href="../../../biology/cells/membrane-transport/">Membrane Transport</a> page explains the basic picture of diffusion. The key relation here is τ = R²/D: halve the radius, and the time falls to a quarter. {#ch4.p2}
:::

::: strings
dg.particle.cap: Figure 4. A cut electrode particle during fast charging (schematic). The brighter the color, the more lithium that layer holds. Lithium can only enter from the surface and then diffuses inward. If you charge too fast, the surface fills first while the inside is still empty, and the particle “cannot take any more”.
:::

::: prose ch4-2
### Constant-current charging of one particle {#ch4.model.title}

The curve shows the lithium fraction inside the particle from the centre (left) to the surface (right), advancing over time. It stops when the surface reaches 1, and then the fraction of the particle that has been filled is calculated. A graphite particle takes up lithium when the cell charges. NMC811 and LFP are positive-electrode materials and take up lithium when the cell discharges, so for those two the calculation describes a discharge at the same rate. The C-rate is the charging speed: 1C fills in one hour, 2C in half an hour. The numerical method is finite volumes with implicit Euler (one concentration per layer). Parameters are taken from the LG M50 cell (Chen et al. 2020) and a set of nano-LFP parameters (Prada et al. 2013). {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Lithium concentration inside a spherical particle as a function of radius, changing with charging time
ch4.leg.profile: Lithium fraction inside the particle
ch4.leg.full: Surface full (x = 1)
ch4.ctl.mat: Material
ch4.mat.graphite: Graphite
ch4.mat.nmc: NMC811
ch4.mat.lfp: Nano LFP
ch4.ctl.size: Particle size
ch4.ctl.c: Charging rate
common.replay: Replay
ch4.read.tau: Diffusion time τ = R²/D
ch4.read.t: Time charged
ch4.read.fill: Share of particle filled
ch4.read.r: Particle radius
:::

::: prose ch4-3
The graphite particles in LG M50 have a radius of about 5.9 µm, so τ = 17 minutes; in this single-particle model, at 10C (the rate that fills in six minutes) it still takes in 92%. NMC811 particles are smaller, but diffusion is much slower (D is eight times smaller), so τ is close to 1.9 hours: at 2C it takes in 89%, and at 4C only 68%. LFP's diffusion coefficient is thousands of times smaller than graphite's, so on D alone it should be the slowest. In industry the fix is to make the particles tens of nanometres across: shrinking the radius by more than a hundredfold cuts the time by more than ten thousandfold, so τ is only 7 minutes. {#ch4.p3}

**If τ is 17 minutes, how can a six-minute charge still fill 92%?** Because τ measures how long it takes to even out inside and outside, not how long it takes to fill. In a ball charged at a steady rate, after the first minute or two the surface stays ahead of the average by τ ÷ (15 × the time to fill). 15 = 3 × 5: the 3 is there because a ball has 3 ÷ radius times as much surface as volume; the 5 because the lithium rises along a parabola from the center to the surface, and the surface is then ahead of the average by one fifth of “slope at the surface × radius”. Battery models use this approximation often (Subramanian et al. 2005; PyBaMM calls it the “quadratic profile”), and it agrees with the shell-by-shell solution above. At 10C the time to fill is 360 seconds, and 1041 ÷ (15 × 360) ≈ 0.19: the surface is ahead by 19% of the usable capacity. Graphite's usable range ends at x = 0.90, which leaves about 11% of room below x = 1, so what is missing at the end is 19% − 11% = 8%. {#ch4.k6 .work}

This is the most common trade-off in battery design: the smaller the particles and the thinner the electrodes, the faster the charging, but the more surface there is for side reactions (chapter 7), and the harder it is to pack particles densely, so less is stored per unit volume (chapter 2). Fast-charging and long-range cells often use the same chemistry; the difference lies in these dimensions. {#ch4.p4}

Limits of the model: a single spherical particle, a constant diffusion coefficient and a constant surface flux; the concentration gradient in the electrolyte and the particle-size distribution are not computed. The diffusion coefficient of real graphite changes strongly with lithium content, and values in the literature can differ by several orders of magnitude. LFP is a two-phase reaction, so describing it with single-phase diffusion is only an approximation. The fill fraction here is an upper limit for one particle; the next chapter puts it into a whole cell. {#ch4.limit .take}
:::

::: strings
ch4.unit.size: ×{v}
ch4.unit.c: {v}C
ch4.unit.min: {v} min
ch4.unit.s: {v} s
ch4.unit.h: {v} h
ch4.unit.um: {v} µm
ch4.unit.nm: {v} nm
ch4.cv.x: From centre to surface r/R
ch4.cv.y: Lithium fraction
ch4.say.run: Charging…
ch4.say.full: At {c}, this particle fills completely. Its diffusion time τ is {tau}, shorter than the {tf} needed to fill it, so the inside keeps up with the surface.
ch4.say.fullslow: At {c}, this particle still fills completely, even though its diffusion time τ ({tau}) is longer than the {tf} this C-rate gives. τ only sets the order of magnitude: the surface has to run well ahead of the average before it reaches 1, and here it has not yet. Speed up a little more and it will not fill.
ch4.say.cut: At {c}, the surface is full after {t}, and the particle takes in only <em>{fill}%</em>. The diffusion time τ is {tau}, while this C-rate allows only {tf}: the inside cannot keep up.
:::

::: prose ch5
The larger the current, the further the terminal voltage strays from the open-circuit voltage. The charger can only watch the upper voltage limit, so the closer to full, the smaller the current. {#ch5.law .law}

A real battery can be treated as an open-circuit voltage that changes with charge, in series with several kinds of “resistance”. There is the ohmic resistance of the electrolyte and current collectors (a voltage loss IR; step 4 of the <a href="../../../physics/circuits/ohms-law/#step4">Ohm’s Law</a> page covers the internal resistance of a cell). There is the extra push a reaction needs at the electrode surface, called overpotential, described by the Butler–Volmer equation. And there is the diffusion from the previous chapter: the surface of a particle fills faster than its interior, so the surface potential reaches the limit first. While charging: {#ch5.p1}

V = U<sub>cathode</sub>(y<sub>surface</sub>) − U<sub>anode</sub>(x<sub>surface</sub>) + η<sub>cathode</sub> + η<sub>anode</sub> + I·R {#ch5.eq .eq}

{.work}
- **Symbol by symbol.** V is the terminal voltage the charger sees. U is the potential of an electrode with no current, the curves of chapter 3; x and y say how full of lithium the negative and the positive electrode are, and “surface” means the outermost layer of a particle. The first two terms, subtracted, are the open-circuit voltage, only read at the surface values, so the “surface fills first” of the last chapter is already in there. η (“eta”) is the overpotential: the extra voltage needed to push lithium across the surface at this speed. I is the current in amperes, and R here is the resistance in ohms. {#ch5.k1}
- **Why a sum.** These hurdles stand one behind the other on the same path. The same current has to cross each of them, and each asks for its own share of voltage. While charging, every share adds; while discharging, every share is taken off. {#ch5.k2}
- **Added up one by one, in millivolts.** The model cell below, at 25 °C, 35% charged, at 1C (5 amperes): open-circuit voltage 3599; particle surfaces fuller than the inside, plus 79; the reaction at the positive electrode, plus 14, and at the negative, plus 81; the resistance, 0.02 ohm × 5 amperes, plus 100. Together 3873 mV, with 327 mV to go to the 4.2 V limit. {#ch5.k3}
- **Twice the current.** At 2C (10 amperes), also 35% charged: 4124 mV in all, only 76 mV below the limit. The open-circuit voltage has not changed; everything that grew is a loss (Figure 5b shows each part). {#ch5.k4}

How the overpotential depends on the current is given by the Butler–Volmer equation: {#ch5.k5}

η = (2RT/F)·arsinh( j / 2j₀ )&emsp;&emsp;(here R is the gas constant of chapter 3) {#ch5.eq2 .eq}

{.work}
- **The symbols.** j is the current through each square meter of particle surface. j₀ is called the exchange current: even with no charging or discharging, lithium keeps crossing in and out, equally in both directions, and j₀ is the size of that traffic. The larger it is, the easier the hurdle. 2RT/F is 51.4 mV at 25 °C. arsinh (inverse hyperbolic sine, a key on scientific calculators) is about equal to the number itself when the number is small; for large numbers it behaves like a logarithm and rises ever more slowly. {#ch5.k6}
- **Worked once.** The 81 mV above: negative electrode, 1C, j is 2.30 times 2j₀, arsinh 2.30 ≈ 1.57, and 51.4 × 1.57 ≈ 81. At 2C the bracket holds 4.54 (not quite double, because j₀ also shifts a little with the lithium at the surface), arsinh 4.54 ≈ 2.22, and the result is 114 mV. {#ch5.k7}
- **Why it looks like this.** Each bit of extra voltage lets exponentially more lithium across. Ask it the other way round, “how much more voltage for twice the current?”, and the answer is a logarithm, so the cost rose by only 40%. The resistance gives no such discount: twice the current, twice the I·R. {#ch5.k8}

Lithium-ion charging is usually constant current–constant voltage (CC–CV): first charge at a fixed current until the terminal voltage reaches the upper limit (here 4.2 V); then hold 4.2 V and let the current fall by itself until it drops to C/20 (a small current that would need twenty hours to fill the cell, here 5 ÷ 20 = 0.25 ampere), which counts as full. The larger the current, the bigger every loss, and the sooner the terminal voltage reaches 4.2 V; the constant-current stage then ends earlier, and the rest is a slow grind in the constant-voltage stage. {#ch5.p2}
:::

::: strings
dg.volt.cap: Figure 5. The terminal voltage the charger sees is three things stacked together (schematic). The last two grow with current, so the larger the current, the closer the terminal voltage gets to the limit; once it reaches the limit, the charger can only lower the current.
dg.mv.cap: Figure 5b. The terminal voltage of the same model cell at 35% charge, taken apart (drawn to scale; the axis starts at 3.5 V; the numbers are millivolts). The open-circuit part is the same length in both rows. With twice the current all three losses grow, and only a sliver is left below the 4.2 V limit.
dg.mv.aria: Two stacked horizontal bars showing the parts of the terminal voltage when charging at 1C and at 2C. The open-circuit voltage is the same; at 2C the three losses are longer and the total is closer to the 4.2 V limit
dg.mv.row1: 1C (5 amperes): total {v} mV
dg.mv.row2: 2C (10 amperes): total {v} mV
dg.mv.rest: open-circuit voltage
dg.mv.surface: surface fuller than inside (diffusion)
dg.mv.eta: overpotentials η on both sides
dg.mv.ir: resistance I·R
dg.mv.max: limit {v} V
:::

::: prose ch5-2
### Single-particle model: constant-current constant-voltage charging of a 5 Ah cell {#ch5.model.title}

This is the “single particle model” (SPM) widely used in battery research: the positive and negative electrodes are each represented by one typical particle, diffusion is solved inside each particle, the surface uses Butler–Volmer kinetics, and an ohmic resistance is put in series. Parameters come from the LG M50 cell (Chen et al. 2020), and the diffusion and reaction rates vary with temperature following the Arrhenius relation. The upper plot shows state of charge and current; the lower plot shows the terminal voltage. The particle-size slider scales the radii of both particles together. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Constant-current constant-voltage charging: state of charge rises over time, the current falls gradually during the constant-voltage stage, and the terminal voltage rises to 4.2 V and then holds
ch5.leg.soc: State of charge
ch5.leg.i: Current
ch5.leg.v: Terminal voltage
ch5.leg.cv: Switch to CV
ch5.ctl.c: Charging rate
ch5.ctl.t: Temperature
ch5.ctl.r: Particle size
ch5.btn.go: Replay
ch5.read.sw: State of charge at switch to CV
ch5.read.t80: Time to 80%
ch5.read.end: Time to full (C/20)
ch5.read.phi: Lowest anode surface potential
ch5.read.heat: Peak ohmic heating I²R
:::

::: prose ch5-3
At 25 °C and 1C, the model switches to constant voltage at 66%, reaches 80% in 53 minutes and full in 103 minutes. At 2C, reaching 80% takes 36 minutes; at 6C the constant-current stage hits the limit at only 3%, and it still takes 31 minutes to reach 80%, barely faster. **Beyond a certain rate, raising the current only makes the voltage hit the limit sooner**. So real fast charging depends on cutting the “resistance”: smaller particles, thinner electrodes, better electrolytes and higher temperature. Shrinking the particles to a quarter of their size brings 80% at 2C down to 25 minutes. {#ch5.p3}

Temperature is another thread. At 0 °C, reaching 80% at 2C takes 74 minutes; at −10 °C the anode surface potential falls below 0 V, and there is a risk of lithium plating. This is why electric cars charge more slowly in winter, and why battery management systems warm the battery first (the <a href="../../../tech/devices/inside-a-phone/#battery">Ten Ideas Inside One Phone</a> page mentions the voltage drop of cold batteries). Heating also matters: ohmic heating is proportional to the square of the current, 0.5 W at 1C and 8.0 W at 4C, which is 16 times as much. The heat has to be released, otherwise you land in the situation of the next chapter. For why charging at a fast charger slows after about 80%, see <a href="../../../tech/vehicles/how-an-engine-moves-a-car/#ch9">How Car Engines and Electric Motors Work, chapter 9</a>. {#ch5.p4}

Limits of the model: the single-particle model ignores concentration and potential differences in the electrolyte, so at high current and low temperature it underestimates overpotential and the risk of lithium plating (the more complete model in the literature is the Doyle–Fuller–Newman model). The ohmic resistance of 0.02 Ω and its temperature coefficient are this page's assumptions, taken only to the right order of magnitude. Battery temperature is held constant during each charge; the temperature rise from the cell's own heating is not computed. {#ch5.limit .take}
:::

::: strings
ch5.unit.min: {v} min
ch5.unit.pct: {v}%
ch5.unit.mv: {v} mV
ch5.unit.w: {v} W
ch5.unit.c: {v}C
ch5.unit.t: {v} °C
ch5.unit.r: ×{v}
ch5.cv.t: Time (minutes)
ch5.cv.soc: Charge %
ch5.cv.i: Current (C)
ch5.cv.v: Terminal voltage (V)
ch5.say.run: Charging…
ch5.say.normal: {c}, {T} °C: the constant-current stage reaches 4.2 V at {sw}%; {t80} minutes to 80%, {end} minutes to full. The last 20% takes <em>{last} minutes</em>, {lastPct}% of the whole run.
ch5.say.cvmost: {c}, {T} °C: the constant-current stage reaches 4.2 V at only {sw}%, and after that <em>almost everything is constant voltage</em>. Reaching 80% takes {t80} minutes, and full takes {end} minutes. Raising the rate further saves less and less time.
ch5.say.plating: {c}, {T} °C: the anode surface potential drops to <em>{phi} mV</em>, below 0 V against lithium. At this point lithium ions are more likely to deposit directly on the graphite surface as lithium metal than to slip into the graphite. This is lithium plating: it permanently loses capacity and, in severe cases, grows lithium dendrites.
ch5.say.instant: {c}, {T} °C: as soon as the current is applied, the terminal voltage goes above 4.2 V, so <em>there is no constant-current stage</em>: the whole process is constant voltage, with the current falling gradually. Reaching 80% takes {t80} minutes, and full takes {end} minutes.
ch5.say.noeighty: {c}, {T} °C: under these conditions the model stops at the C/20 cut-off with only <em>{soc}%</em> charged, short of 80%. Low temperature and large particles push the voltage up to 4.2 V very early, and the remaining charge can only be squeezed in at a slower current.
:::

::: prose ch6
Heat release grows exponentially with temperature, while cooling grows roughly linearly with the temperature difference. If heat release overtakes cooling before the reactants run out, the temperature cannot stop climbing. {#ch6.law .law}

The materials in a battery react with each other at high temperature: the protective film on the negative electrode (the SEI, or solid electrolyte interphase; chapter 7 explains it) decomposes, lithiated graphite reacts with the electrolyte, the positive electrode releases oxygen, and the electrolyte burns. Each reaction's rate follows the <a href="../activation-energy/#step2">Arrhenius law</a>, so a 10-degree rise in temperature can double the rate. The heat released raises the temperature further. Cooling works through convection and radiation at the surface. This is the picture Semenov used in the late 1920s when he studied thermal explosions: {#ch6.p1}

m·c<sub>p</sub> × warming per second = heat from the reactions − heat taken by the air − heat radiated away&emsp;&emsp;(every term is a power, in watts) {#ch6.eq .eq}

{.work}
- **The left side: how hard the cell is to warm.** m is the mass of the cell, 68.74 g; c<sub>p</sub> is its specific heat, 928 joules to warm one kilogram by 1 °C. Multiplied, the whole cell needs about 64 joules for each 1 °C: with 1 watt left over on the right, the cell warms by about 1 °C a minute. {#ch6.k1}
- **Heat from the reactions** = ΔH · k₀ · e<sup>−E/RT</sup> · what is left of the reactants. ΔH is the heat released if this batch reacts completely. e<sup>−E/RT</sup> is the small share of collisions hard enough to get over the energy threshold E (R is the gas constant, T the absolute temperature). k₀ is how many tries there are per second. The model has two reactions; each is worked out and the two are added. For the first, ΔH = 3508 joules, k₀ = 1.124×10¹⁴ per second and E = 135.1 kJ/mol; with the cell at 140 °C (413.15 K) the exponent is −39.33, and the product is about 3.3 watts. {#ch6.k2}
- **Heat taken by the air** = h · S · (T − T<sub>ambient</sub>). S is the outer surface area of the cell, about 0.00496 square meters; h says how many joules a second the air takes from each square meter for each degree of difference, here 5 to 6. This term rises almost in a straight line with the difference. {#ch6.k3}
- **Heat radiated away** = ε · σ · S · (T⁴ − T<sub>ambient</sub>⁴). Every warm thing sends out infrared, in proportion to the fourth power of its absolute temperature ([[blackbody-radiation|blackbody radiation]]). σ is a fixed constant, 5.67×10⁻⁸ W/(m²·K⁴), and ε = 0.8 says this surface radiates eight tenths of what an ideal one would. {#ch6.k4}

**Both sides together, oven at 128 °C, reactants still untouched.** Cell at 140 °C: 3.94 watts released (3.28 + 0.66 from the two reactions), 0.32 taken by the air, 0.73 radiated, 2.89 watts left over, warming of about 2.7 °C a minute. Cell at 150 °C: 9.93 watts released, 0.68 taken by the air, 1.39 radiated, 7.86 watts left over, about 7.4 °C a minute. Only 10 °C hotter, and the heat released is 2.5 times as large while the heat lost is only about twice as large: the exponential outruns the straight line. {#ch6.k5 .work}

The model below comes from the simplified thermal-runaway model that Chen et al. published in 2021 in the Journal of The Electrochemical Society: a 21700 cell (5 Ah) is placed in an oven, and the behavior is described by just two Arrhenius reactions. The first stage is the SEI and the negative electrode; the second is the positive electrode with the electrolyte. The paper calibrated the parameters against experimental data and reports a critical oven temperature for this cell between 127 and 128 °C. {#ch6.p2}
:::

::: strings
dg.temps.cap: Figure 6. Three temperatures of a fully charged 21700 cell as it is slowly heated in a calorimeter (drawn to temperature scale; averages from Ohneseit et al. 2023). There is more than a hundred degrees between starting to self-heat and complete runaway; within that stretch, what is being contested is whether heat release or cooling is faster.
:::

::: prose ch6-2
### Put the cell in an oven {#ch6.model.title}

The figure above is a Semenov diagram. The red line is the heat-release power of the battery's reactions at each temperature (log scale), the blue line is the power it loses to the oven, and the white circle is the cell's temperature now. Where the red line is above the blue, the cell keeps heating. The reactants of the first-stage reaction (SEI decomposition) get used up, so the red line sinks. If the temperature is already high enough that the second-stage reaction takes over before the first one runs out, the red line can never fall back below the blue. The lower figure shows the cell temperature over time (the oven heats the cell from 20 °C). “Extra heating” can stand in for an internal short or for heating from a high current. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria1: Semenov diagram: two curves of heat-release power and cooling power against temperature, and their intersection
ch6.leg.gen: Reaction heat release
ch6.leg.loss: Heat loss (less extra heating)
ch6.model.aria2: Cell temperature against time
ch6.ctl.amb: Oven temperature
ch6.ctl.cool: Cooling capacity
ch6.ctl.p: Extra heating
ch6.btn.go: Replay
ch6.read.crit: Critical oven temperature
ch6.read.peak: Peak temperature
ch6.read.time: Time to runaway
:::

::: prose ch6-3
With the default natural-convection cooling, the model gives a critical oven temperature of **127 °C**, consistent with the 127–128 °C the paper reports: with the oven at 126 °C the cell peaks at only 158 °C, while at 128 °C it runs away after 62 minutes, peaking at 734 °C. Near the critical point the curve is very steep: one degree decides whether the temperature can climb to where the second-stage reaction takes over before the first-stage reactants are used up, and the outcome is one or the other. Raising the cooling capacity fourfold (say, by adding a liquid cooling plate) raises the critical temperature only to 135.5 °C, because the exponential always eventually catches up with the linear term. Adding a steady 2 W of heat inside the cell (say, from a slight internal short) brings the critical oven temperature down to 105 °C. {#ch6.p3}

The chemistry makes a big difference. Ohneseit et al. (2023) used the same accelerating calorimetry method to compare fully charged LFP and NMC cells. The onset of self-heating is 124.4 °C for LFP and 85.5 °C for NMC; the onset of violent thermal runaway is 256.3 °C for LFP and 198.0 °C for NMC; the peak temperature after runaway is 498.6 °C for LFP, 93 K lower than NMC's 591.6 °C. These are averages over a few cells, and individual cells scatter. The cause lies in the positive electrode: layered oxides release oxygen at high temperature, and that oxygen feeds the burning of the electrolyte, whereas the phosphorus–oxygen bond in LFP holds oxygen very tightly. This is one reason LFP has gained the upper hand in grid storage and in a growing number of electric cars; the cost is the energy density computed in chapter 2. {#ch6.p4}

Limits of the model: the whole cell is treated as one temperature (in reality there are temperature gradients inside), there are only two reactions, and venting, jetting and the fire itself are not computed. All parameters come from the tables in the Chen et al. (2021) paper. For convection at the outer surface it uses the laminar natural-convection formula for a vertical cylinder, with a surface emissivity of 0.8. It describes only one kind of abuse, external heating; overcharge, nail penetration and crushing follow different paths. {#ch6.limit .take}
:::

::: strings
ch6.read.none: No runaway
ch6.unit.c: {v} °C
ch6.unit.x: ×{v}
ch6.unit.w: {v} W
ch6.unit.min: {v} min
ch6.cv.T: Cell temperature (°C)
ch6.cv.P: Power (W)
ch6.cv.t: Time (minutes)
ch6.say.run: The cell is heating up…
ch6.say.safe: Oven {amb} °C: the cell's own reaction heat pushes it up to a peak of {Tpk} °C. After the first-stage reactants are used up, it falls back toward the oven temperature. The critical oven temperature is {crit} °C, still <em>{gap} °C</em> below it.
ch6.say.close: Oven {amb} °C, only <em>{gap} °C</em> from the critical point: the cell's own reaction heat pushes it to {Tpk} °C, the first-stage reactants run out first, and cooling just wins. One or two degrees higher and the outcome is completely different.
ch6.say.edge: Oven {amb} °C, almost exactly on the critical value of {crit} °C: the cell's own reaction heat pushes it to <em>{Tpk} °C</em>, and the first-stage reactants run out just in time, so there is no runaway. One degree higher and the outcome is completely different.
ch6.say.runawayfloor: With this much extra heating, the critical oven temperature has already dropped below 80 °C (the model did not search lower). An oven at {amb} °C is far above it: the cell passes 300 °C at {tRun} minutes, <em>peaking at {Tpk} °C</em>.
ch6.say.runaway: An oven at {amb} °C is above the critical value of {crit} °C: heat release overwhelms cooling altogether, the cell passes 300 °C at {tRun} minutes, <em>peaking at {Tpk} °C</em>. The heating after that is measured in seconds.
:::

::: prose ch7
The protective film on the negative electrode keeps thickening slowly, and each bit of growth uses up a bit of lithium. The thicker it gets, the slower it grows, so capacity loss roughly grows with the square root of time. {#ch7.law .law}

The potential of a graphite negative electrode (about 0.1 V against lithium) lies below the lower stability limit of the electrolyte, so on the first charge the electrolyte decomposes on the graphite surface and forms a solid electrolyte interphase (SEI). This film lets lithium ions through but blocks electrons, so the decomposition stops; this is the precondition for a lithium battery to work at all. But it is not perfect: solvent molecules can still slowly pass through the film and keep reacting on its inner side, the film keeps thickening, and each reaction permanently locks in some lithium. If the rate is limited by diffusion through the film, the film thickness L satisfies dL/dt ∝ 1/L, so: {#ch7.p1}

L ∝ √t&emsp;→&emsp;capacity loss ∝ √t&emsp;&emsp;(calendar aging: the cell ages even when it is left unused) {#ch7.eq .eq}

{.work}
- **Symbol by symbol.** L is the thickness of the film and t the time; dL/dt reads “how much thicker the film gets per day”, and ∝ reads “is proportional to”. {#ch7.k1}
- **From “the thicker, the slower” to a square root.** dL/dt ∝ 1/L says: twice the thickness, half the growth. So “thickness × daily growth” is a number that never changes. Picture a square with sides of length L. When the sides grow a little, the area gains two thin strips, 2 × L × that little bit. Since that product is the same every day, the area L² gains the same amount every day: L² ∝ t, and taking the square root of both sides, L ∝ √t. {#ch7.k2}
- **Once with numbers.** Suppose this term takes 3% of the capacity in the first year (a number chosen to make the sums easy). After 4 years it is 3% × √4 = 6%, and after 9 years 9%. The first year costs 3%; the whole of the 25th year costs only 3% × (√25 − √24) ≈ 0.3%. {#ch7.k3}

Cycling brings another kind of damage: particles swell and shrink as they charge and discharge, the surface cracks and exposes new surface, which grows new SEI; fast charging at low temperature causes lithium plating (chapter 5); at high voltage the structure of the positive electrode changes and transition metals dissolve. The semi-empirical models used in engineering take their form from the physics above, and their coefficients are fitted to a large number of aging experiments. {#ch7.p2}
:::

::: strings
dg.sei.cap: Figure 7. The interphase film (SEI) on a graphite particle, new and after years of use (schematic, not to scale; a real film is only nanometres thick). The film lets lithium ions through and blocks electrons, so the electrolyte no longer decomposes in bulk. But solvent molecules can still slowly seep through to the inside, decompose there, thicken the film, and lock in a little lithium each time. The thicker the film, the slower the seepage.
dg.cell.aria: Schematic of a battery: the anode and cathode sit in electrolyte with a separator between them; electrons travel through the external wire past the load, and ions travel through the electrolyte inside
dg.cell.anode: Anode
dg.cell.cathode: Cathode
dg.cell.load: Load
dg.cell.e: Electrons e⁻ →
dg.cell.ion: Ions go inside
dg.cell.ely: Electrolyte
dg.cell.sep: Separator
dg.cell.ox: Anode: gives up electrons (oxidation)
dg.cell.red: Cathode: accepts electrons (reduction)
dg.stack.aria: One repeating layer of a cell: aluminum foil, cathode coating, separator, anode coating, copper foil, with thicknesses drawn to scale
dg.stack.al: Aluminum foil {t} µm
dg.stack.cathode: Cathode coating {t} µm
dg.stack.sep: Separator {t} µm
dg.stack.anode: Anode coating {t} µm
dg.stack.cu: Copper foil {t} µm
dg.stack.note: On charge, lithium ions move from the cathode coating through the separator into the anode coating; electrons leave the aluminum foil and flow through the external circuit into the copper foil.
dg.host.aria: Two ways lithium can sit in a host lattice: spread evenly as a solid solution, or as a lithium-rich region and a lithium-poor region coexisting as two phases
dg.host.solid: Solid solution: potential slopes
dg.host.two: Two phases: flat plateau
dg.host.one: One phase throughout
dg.host.rich: Lithium-rich phase
dg.host.poor: Lithium-poor phase
dg.particle.aria: Cross-section of a spherical electrode particle: lithium enters from the surface, the surface fills first, and the centre is still empty
dg.particle.in: Lithium arrives from the electrolyte
dg.particle.surf: Surface layer: fills first
dg.particle.core: Centre: still empty
dg.particle.r: Radius R: the distance diffusion must cover, time about R²/D
dg.volt.aria: What makes up the terminal voltage during charging: the open-circuit voltage plus reaction overpotential and ohmic drop, which together equal the voltage the charger sees, and which must not exceed the limit
dg.volt.ocv: Open-circuit voltage
dg.volt.eta: Overpotential η
dg.volt.ir: Ohmic drop I·R
dg.volt.v: Terminal voltage
dg.volt.ocvNote: Depends on surface fill (chapters 3, 4)
dg.volt.etaNote: Extra voltage to drive the surface reaction; higher at higher current
dg.volt.irNote: Electrolyte and conductor resistance, proportional to current
dg.volt.vNote: Must not exceed {v} V
dg.temps.aria: Three key temperatures of two fully charged cells on a temperature axis: onset of self-heating, thermal-runaway onset and peak temperature. The NMC cell's first two temperatures are lower than the LFP cell's, and its peak is higher
dg.temps.nmc: NMC cell
dg.temps.lfp: LFP cell
dg.temps.onset: Starts self-heating
dg.temps.tr: Thermal-runaway onset
dg.temps.max: Peak temperature
dg.temps.unit: °C
dg.sei.aria: Cross-section of the film on a graphite surface: a new battery's film is thin, and after several years it is thicker; lithium ions get through, electrons are blocked, and solvent slowly seeps in
dg.sei.new: New battery: thin film
dg.sei.old: After years: thicker, grows slower
dg.sei.gr: Graphite
dg.sei.ely: Electrolyte
dg.sei.film: Interphase film SEI
dg.sei.li: Li⁺ passes
dg.sei.e: e⁻ blocked
dg.sei.solv: Solvent seeps in
:::

::: prose ch7-2
### A fitted aging model {#ch7.model.title}

This uses the whole-cell aging model of Schmalstieg et al. (2014) for an NMC/graphite 18650 cell (2.15 Ah), implemented as in BLAST-Lite, the open-source tool of the US National Renewable Energy Laboratory (NREL). Capacity = 1 − α·t<sup>0.75</sup> − β·√(cumulative charge throughput): α varies with voltage (that is, the mean state of charge) and temperature, and β varies with voltage and depth of cycle. The time exponent 0.75 is a fitted result, between pure diffusion's 0.5 and linear. **This is a fit for a 2014 cell and does not show how long today's batteries will last**; the dashed part lies outside the range of data used for the fit. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Remaining capacity falling over the years, split into calendar aging and cycle aging
ch7.leg.total: Remaining capacity
ch7.leg.cal: Calendar aging only
ch7.leg.cyc: Cycle aging only
ch7.leg.eol: 80% (a common end-of-life point)
ch7.ctl.t: Temperature
ch7.ctl.soc: Mean state of charge
ch7.ctl.dod: Depth of each cycle
ch7.ctl.n: Cycles per day
ch7.read.q10: Remaining capacity after 10 years
ch7.read.y80: Time to fall to 80%
ch7.read.cal: 10-year calendar loss
ch7.read.cyc: 10-year cycle loss
:::

::: prose ch7-3
Under the default conditions (25 °C, mean state of charge 50%, one 50%-depth cycle a day), this 2014 cell has 61% left after 10 years, of which calendar aging accounts for 14% and cycle aging for 25%, and it reaches 80% in 3.2 years. Temperature has the largest effect: the same use at 35 °C leaves only 45% after 10 years. State of charge matters too: stored for 10 years at 25 °C, the calendar loss is 8.4% at a 10% mean charge and 24.8% at 100%. This is why phones and electric cars offer a “stop at 80%” option: a high charge level means a high positive-electrode potential and a low negative-electrode potential, and side reactions on both sides run faster. Stored without use, it takes 17 years to fall to 80%. {#ch7.p3}

**Where the 14% and the 25% come from.** Under the default conditions α ≈ 0.000300 and β ≈ 0.00283, with t in days and the charge throughput in ampere-hours. Ten years are 3650 days, 3650<sup>0.75</sup> ≈ 470, and 0.000300 × 470 ≈ 14%. Half a cell in and half a cell out each day makes 2.15 Ah, or 7848 Ah in ten years; its square root is about 88.6, and 0.00283 × 88.6 ≈ 25%. 1 − 14% − 25% = 61%. {#ch7.k4 .work}

Note that 25 °C is already outside this model's fitted temperature range (35–50 °C), so the default curve is itself an extrapolation. The cycling term was measured only at 35 °C, and the model does not vary it with temperature. Today's LFP grid-storage cells are often rated for several thousand to tens of thousands of cycles, far better than this old cell, but the structure of aging is the same: **square-root calendar aging plus cycle aging that grows with cumulative charge throughput**, with temperature and state of charge as the two biggest knobs. {#ch7.p4}

Limits of the model: it is an empirical fit, valid only for that one cell and its test conditions. It lumps many aging mechanisms into two terms, so it cannot compute lithium plating or the sudden late-life “cliff” in capacity. Outside the fitted range the model gives unreasonable numbers, so the page draws remaining capacity below 70% as a dashed line. The NREL implementation notes say the original data show a cliff-like inflection at large cycle depths, which the fit did not handle. The 70% line is this page's assumption: how far the original paper's tests went in capacity has not been checked on this page. {#ch7.limit .take}
:::

::: strings
ch7.read.never: Not within 60 years
ch7.unit.pct: {v}%
ch7.unit.y: {v} years
ch7.unit.c: {v} °C
ch7.unit.n: {v} per day
ch7.cv.x: Years
ch7.cv.y: Remaining capacity %
ch7.cv.fit: Beyond the fitted range
ch7.say.cal: {T} °C, mean state of charge {s}%: after 10 years {q}% is left, and the loss is larger from <em>calendar aging</em> ({cal}%) than from cycle aging ({cyc}%). Even if it is left unused, the battery ages when the charge level and temperature are high.
ch7.say.cyc: Cycles per day: {n}, each {d}% deep, at {T} °C, mean state of charge {s}%: after 10 years {q}% is left, and the loss comes mainly from <em>cycle aging</em> ({cyc}%, calendar {cal}%).
ch7.say.storage: No cycling, just storage: {T} °C, mean state of charge {s}%. After 10 years {q}% is left, and all of the loss is calendar aging. Falling to 80% takes {y80}.
ch7.say.never: Under these conditions the model does not fall to 80% within 60 years. That is far beyond the range of the fitted data, so do not treat it as a prediction.
ch7.note.temp: {T} °C is outside the temperature range the model was fitted over (35–50 °C), so this curve is an extrapolation.
ch7.note.floor: The part of the curve below 70% remaining capacity (dashed) lies beyond the fitted data; read the trend only, not the specific numbers.
:::

::: prose ch8
Each time cumulative output doubles, the unit price falls by a roughly fixed proportion. This is the learning curve, or Wright's law. {#ch8.law .law}

The earlier chapters set out the physical and chemical limits, but price follows a different rule. In 1936, T. P. Wright noticed that each doubling of aircraft production cut the labor hours per plane by a fixed proportion. Many technologies show this pattern: solar power, wind power, lithium batteries. Written as a formula: {#ch8.p1}

Price = a · (cumulative output)<sup>b</sup>&emsp;&emsp;learning rate LR = 1 − 2<sup>b</sup> {#ch8.eq .eq}

{.work}
- **Symbol by symbol.** a is the price when cumulative output is 1 unit, the starting point the fit gives; b is the fitted exponent. It is negative, so the price falls as output grows. {#ch8.k1}
- **Why the learning rate is 1 − 2<sup>b</sup>.** Double the output, and (2 × output)<sup>b</sup> = 2<sup>b</sup> × output<sup>b</sup>: wherever the doubling starts, the price is multiplied by the same 2<sup>b</sup>. If 2<sup>b</sup> is what is left, then 1 − 2<sup>b</sup> is what has come off. {#ch8.k2}
- **One doubling, worked through.** With b = −0.313, 2<sup>−0.313</sup> ≈ 0.805: each doubling leaves 80.5% of the price, a fall of 19.5%. {#ch8.k3}
:::

::: prose ch8-2
### Lithium-ion cell price against cumulative output {#ch8.model.title}

Both axes are logarithmic. The dots are the actual prices of lithium-ion cells from 1991 to 2023 (in 2024 US dollars per kWh) against global cumulative output (GWh). The data were compiled by Rupert Way (2026), building on Ziegler and Trancik (2021) and combining BloombergNEF and Avicenne data; they are published by Our World in Data. Choose a starting year, and the model fits a straight line in log coordinates by least squares; the slope is b. Extending the dashed line is an extrapolation of “if this line keeps holding”, not a forecast. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Scatter of lithium-battery prices falling against cumulative output on log axes, with a fitted straight line
ch8.leg.data: Actual price by year
ch8.leg.fit: Fitted line
ch8.leg.ext: Extrapolated at the same slope
ch8.ctl.from: Start year of the fit
ch8.ctl.ext: Extrapolate output to
ch8.read.lr: Learning rate (price drop per doubling)
ch8.read.r2: Goodness of fit R²
ch8.read.fit: Fitted line in 2023
ch8.read.ext: Extrapolated price
:::

::: prose ch8-3
Fitting all the data gives a learning rate of 19.5%; fitting from 1998 gives 29.1% (R² = 0.97), over a period in which cumulative output doubled 10.5 times (about 1,500-fold). Different starting years give learning rates from about 20% to just over 30%, which is one reason learning-rate figures in the literature often disagree, so compare them by fitting window. This curve only describes how prices fell in the past, not why: factory scale, yield, thicker electrodes coated faster, and the shift of positive electrodes from cobalt toward nickel and iron are all folded into one b. {#ch8.p2}

**Checking the 29.1%.** Each doubling leaves 70.9%, and 10.5 doublings leave 0.709<sup>10.5</sup> ≈ 2.7%: the fitted line falls from about $3,500 in 1998 to about $94 in 2023 (the actual price in 2023 was $111). R² says how close the points lie to the line: 1 means all of them are on it, 0 means the line explains nothing. {#ch8.k4 .work}

Where does the price go? According to the International Energy Agency's (IEA) Global EV Outlook 2026, based on average cell production costs in China in 2024, cathode material makes up about 40–50% of an NMC cell and 25–30% of an LFP cell, the largest single cost. That is why the prices of lithium, nickel and cobalt show up directly in battery prices: the uptick in 2022 was the lithium price spike. BloombergNEF's (BNEF) annual survey puts the average battery-pack price in 2025 at $108/kWh (see the next chapter), which includes the housing, management system and assembly beyond the cell. {#ch8.p3}

Limits of the model: ordinary least squares fits a straight line in log coordinates, treating each year as one equally weighted point; it is not a causal model. Early price data come from a few products, so their uncertainty is large. The 2024 price point ($78/kWh) has no matching cumulative-output data, so it is not drawn in the chart. {#ch8.limit .take}
:::

::: strings
ch8.unit.year: {v}
ch8.unit.ext: ×{v}
ch8.unit.usd: ${v}/kWh
ch8.unit.pct: {v}%
ch8.read.noext: No extrapolation
ch8.cv.x: Cumulative output (GWh)
ch8.cv.y: Cell price ($/kWh)
ch8.say.all: Fitted on all the data ({from}–2023): each doubling of cumulative output cuts the price by <em>{lr}%</em>, in line with the roughly 20% reported by Ziegler and Trancik. Early output was tiny and the data points are sparse, so R² is only {r2}.
ch8.say.normal: Fitted from {from} to 2023: each doubling cuts the price by <em>{lr}%</em>, R² = {r2}. The learning rate changes with the starting year, so this number itself is very sensitive to the fitting window.
ch8.say.weak: Using only data from {from} onward: learning rate {lr}%, but R² is only {r2}, and the points have drifted off the line (raw-material price rises in 2021–2022 pushed prices back up). A slope fitted over such a short window is not very reliable.
ch8.say.ext: {base} If this line keeps holding, then when cumulative output is {x} times its 2023 level (about {q} GWh), the cell price would be about <em>${p}/kWh</em>. This only extends the straight line; raw-material prices, demand and process technology could all push it off course.
:::

::: prose ch9
When comparing batteries, first ask for five numbers: energy per kilogram, energy per liter, charging rate, cycle life and price per kWh; then ask one more question about safety. For any breakthrough in one of these, check what the others have paid. {#ch9.law .law}

Below are the facts that could be found as of November 2026, in three categories. <span class="tag est">Established</span> means data measured or compiled by independent bodies, as well as regulations and standards that have been published. <span class="tag demo">Demonstrated</span> means there is physical product: samples delivered to customers, product already shipping, or results published in peer-reviewed papers, though not yet tested by large-scale production; where the performance figures come only from the company itself, the entry says so. <span class="tag claim">Claimed</span> means statements published by the interested party itself, for which this page found no public independent test data; the entry names who made the statement. Every entry is dated. Sources are given at the end of the page and in the “facts that will go stale” section of BRIEF.md. {#ch9.p1}

The chart puts these numbers on the same specific-energy (Wh/kg) axis as the output of the chapter 2 model. Mind what is being compared: a cell and a battery pack differ a lot (a pack adds housing, cooling and management systems), and a small lab cell and a mass-produced large cell also differ a lot. {#ch9.key}
:::

::: prose ch9-2
### Specific energy (Wh/kg): established, demonstrated, claimed, and this page's model {#ch9.model.title}

Each row is one category of source, and each dot is one published value. The “model” row shows the four combinations from chapter 2 (areal capacity 5 mAh/cm²): LFP on graphite, NMC811 on graphite, NMC811 on silicon, and NMC811 on lithium metal. Pick one and the chart highlights it (entries without a specific-energy value are not on the chart); below, you get its source and date. Mind that this single axis holds several very different things: mass-produced large cells, cells in small-batch shipments, and pouch cells in the lab. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Chart comparing cell specific energy, arranged by source category
ch9.leg.est: Established
ch9.leg.demo: Demonstrated
ch9.leg.claim: Claimed
ch9.leg.model: This page's model (chapter 2)
ch9.ctl.pick: Which entry to view
:::

### Established {#ch9.h.est}

### Demonstrated {#ch9.h.demo}

### Claimed (the interested party's statement, no public independent test data) {#ch9.h.claim}

::: prose ch9-3
### The lithium floor: the least lithium per kilowatt-hour {#ch9.model2.title}

Each electron corresponds to one lithium atom. One kilowatt-hour = 3.6×10⁶ J; dividing by the voltage gives the charge, and dividing by F gives the moles of lithium. This is the absolute floor if every lithium atom takes part in cycling. In real cells, some lithium in the positive electrode cannot be extracted, and the lithium salt in the electrolyte also contains lithium, so the actual amount is larger. Once at 3.7 V: 3.6×10⁶ ÷ 3.7 ≈ 973,000 coulombs, ÷ 96 485 ≈ 10.08 moles, at 6.94 g of lithium per mole, about 70 g. TWh is terawatt-hours; 1 TWh is a billion kilowatt-hours. {#ch9.model2.how .how}
:::

::: strings
ch9.ctl.v: Average cell voltage
ch9.read.kg: Minimum lithium per kWh
ch9.read.twh: Energy upper limit for lithium used in batteries, 2025
ch9.read.res: Upper limit for all reserves
:::

::: prose ch9-4
Taken together, the picture is plainer than the headlines. The specific energy of mass-produced cells is still around 250–270 Wh/kg (about 267 for the M50, 232.5 measured for the 4680), in line with the chapter 2 model. What has improved more over the past few years is **price** and **system-level design**. An LFP cell is only about 160 Wh/kg, but once modules are dropped and the cells are assembled directly into packs, the pack's energy density has caught up, and it is cheaper and more heat-tolerant. In 2025 the average LFP pack price was $81/kWh, more than a third cheaper than the $128 of NMC packs. {#ch9.p2}

Silicon anodes and solid-state batteries aim at the anode term in chapter 2. The figures companies have published (ProLogium says 381 Wh/kg, and Amprius's shipping cells are rated at 450 Wh/kg) are above those of graphite cells. In the lab, the lithium-metal pouch cell reported in February 2026 by Nankai University and others in Nature exceeds 700 Wh/kg. Chapter 2 showed that replacing only the anode with lithium metal, with the positive electrode and everything else unchanged, brings the cell to about 363 Wh/kg; going higher means also changing the positive electrode and cutting the electrolyte and other mass that does no work. The hard part of mass production is not the first cell but cost, yield and performance after thousands of cycles, and independent data on most of these are scarce at present. On fast charging, the claims of “over 80% in a few minutes” all come from manufacturers' launch events. Chapter 5 explains what this needs: lower resistance, better thermal management, and a grid that can supply megawatt power to the charging station. {#ch9.p3}

**Open questions**: (1) how much silicon can be added to an anode without sacrificing life; (2) whether a solid electrolyte's interface can stay in contact through thousands of cycles, and whether it can be mass-produced at an acceptable cost (according to EVTank's industry statistics, the “solid-state batteries” shipped in 2025 were all still hybrid solid–liquid batteries containing some liquid); (3) whether sodium-ion batteries can replace LFP in grid storage and low-priced cars at lower cost; (4) recycling: the IEA estimates that most EV batteries will not retire for about 15 years, and until then recycled material can cover only a small part of demand. **Where there is disagreement**: whether the learning curve can keep going at its past slope. Some argue that raw-material costs already make up the bulk of the price, so price declines will slow, which is exactly what BNEF forecasts for 2026; others argue that LFP and sodium-ion will get around raw-material constraints. This page does not judge which side is right. {#ch9.p4}

The numbers in this chapter will go out of date. The source and the date each entry was opened are listed in the “facts that will go stale” section of BRIEF.md, and the values are collected in the FRONTIER data block in models.js, so an update only needs changes there. Performance a manufacturer publishes is measured under conditions the manufacturer chooses, and it cannot be compared directly with measurements from an independent lab. {#ch9.limit .take}
:::

::: strings
ch9.row.est: Established
ch9.row.demo: Demonstrated
ch9.row.claim: Claimed
ch9.row.model: Model
ch9.cv.x: Cell specific energy (Wh/kg)
ch9.asof: as of {d}
ch9.month: {mn} {y}
ch9.yearonly: {y}
ch9.spec: Product spec sheet
ch9.say.pick: <strong>{name}</strong> ({asof}): {text}
ch9.unit.v: {v} V
ch9.unit.kg: {v} kg
ch9.unit.twh: {v} TWh
ch9.say.li: At {V} V, one kWh needs at least <em>{kg} kg</em> of lithium. Even if every atom were put to use, the share of 2025 global lithium output that went into batteries could make at most about {twh} TWh of batteries. In the same year, electric-car batteries alone used about {ev} TWh, not counting storage and consumer electronics. The upper limit is only {ratio} times that one source of demand, and real cells use more lithium per kWh than the floor, so lithium output has to rise along with battery output.
:::

::: prose ch10
A battery breakthrough counts as information only when it says which layer it refers to, what it costs, and who measured it. {#ch10.law .law}

When you come across a headline like “new battery doubles energy”, “full in five minutes” or “never catches fire”, you can put five questions to it, drawing on the previous nine chapters: {#ch10.p1}

{.plain .qs}
1. **Is it the material, the cell or the pack?** The theoretical value of a material and a real cell differ by more than a factor of two (chapter 2), and going from cell to pack takes off more again. Is the figure per kilogram or per liter? {#ch10.q1}
2. **Under what conditions was it measured?** How fast it was charged and discharged, at what temperature, how deep the cycles went, and how many cycles were run (chapters 5 and 7). Data from a small lab cell are not the same as data from a large cell. {#ch10.q2}
3. **What did the other numbers pay?** Energy density, power, life, safety and cost always trade off: thinner electrodes charge faster but store less (chapter 4), and a higher voltage stores more but ages faster (chapter 7). {#ch10.q3}
4. **Who measured it?** Has it been measured by an independent body and put into production, or was it published by the developer itself? (the three categories in chapter 9) {#ch10.q4}
5. **Can it be built cheaply?** Where do the raw materials come from, and how much is needed (the lithium floor in chapter 9)? Can existing production lines be used (the learning curve in chapter 8 depends precisely on scale)? {#ch10.q5}

Behind these questions there is one picture: voltage is set by the gap between two half-reactions, capacity by the weight of the atoms each electron has to carry, speed by diffusion and resistance, safety by the race between heat release and cooling, life by the interface film that slowly thickens, and price by output. Each has a physical boundary that cannot be moved, and a large margin of engineering that can still be squeezed. {#ch10.p2}

A battery cannot hold more charge *first because every electron has to carry a whole atom and its host along with it*; second, because more than 40% of the mass in a cell takes no part in the reaction. *To charge faster, you have to reckon with diffusion, resistance and heat*; to last longer, you have to reckon with that slowly thickening film. Over thirty years, the energy of mass-produced cells has only a bit more than doubled, while the price of a cell has fallen to about 1% of its 1991 level: *what has kept falling all the way is the cost*. {#ch10.sum .sum tag=div}

Related pages on this site: <a href="../electrochemistry/">Electrochemistry (galvanic cells, the Nernst equation, Faraday's law)</a> · <a href="../activation-energy/">Activation Energy</a> · <a href="../reaction-rates/">Reaction Rates</a> · <a href="../chemical-equilibrium/">Chemical Equilibrium</a> · <a href="../../../physics/circuits/ohms-law/">Ohm’s Law</a> · <a href="../../../physics/thermal/thermodynamics/">Thermodynamics</a> · <a href="../../../tech/devices/inside-a-phone/#battery">Ten Ideas Inside One Phone</a> · <a href="../../../math/algebra/exponents-logarithms/">Exponentials &amp; Logarithms</a> {#ch10.links style="margin-top:2em"}
:::

::: prose footer
<p>**Sources** (opened 11 November 2026, rechecked 18 November 2026): standard electrode potentials: OpenStax Chemistry 2e, Appendix L. Open-circuit voltages and single-particle model parameters: Chen et al., J. Electrochem. Soc. 167 (2020) 080534 (via the PyBaMM parameter sets Chen2020 and OKane2022); lithium iron phosphate: Afshar et al. 2017 (arXiv:1709.03970) and the PyBaMM Prada2013 parameter set. Theory-to-cell teardown and mass-production ranges: Frith, Lacey, Ulissi, Nat. Commun. 14 (2023) 420 and its supplement. 4680 teardown: Ank et al., J. Electrochem. Soc. 170 (2023) 120536. Weighing of a 2170 cell: Ricardo, “2018MY Tesla Model 3 Battery Cell Teardown Analysis Report” (2018; a consultancy report, not peer reviewed; read from a copy on a third-party website). Thermal-runaway model: Chen H. et al., “A simplified mathematical model for heating-induced thermal runaway of lithium-ion batteries”, J. Electrochem. Soc. (2021). LFP and NMC calorimetry comparison: Ohneseit et al., Batteries 9 (2023) 237. Aging model: Schmalstieg et al., J. Power Sources 257 (2014) 325, as implemented in NREL BLAST-Lite. Learning-curve data: Our World in Data, Rupert Way (2026), based on Ziegler &amp; Trancik, Energy Environ. Sci. 14 (2021) 1635. Frontier: BNEF 2025 battery price survey, IEA Global EV Outlook 2026, USGS Mineral Commodity Summaries 2026, EU regulation 2023/1542, China's national standard “Solid-state batteries for electric vehicles, Part 1: terminology and classification” (from press reports; its number and start date could not be verified), Nature 651 (2026) 383–389, and company announcements; see BRIEF.md.</p><p>This page was written by an AI (Claude) and is awaiting human review. The models are scaled-down standard models, not measurements of any particular product.</p> {#footer .wrap tag=div}
:::

::: strings
ft.minsec: {m} min {s} s
ft.name.pack2025: Average battery-pack price (BNEF)
ft.name.iea2026: Global EV batteries (IEA)
ft.name.tesla4680: Tesla 4680 cell teardown
ft.name.m50: LG M50 21700 cell
ft.name.ctpLfp: LFP CTP cell
ft.name.lfpSafety: Thermal runaway, LFP vs NMC
ft.name.usgs2026: Lithium production and reserves (USGS)
ft.name.euReg: EU battery regulation
ft.name.prologium: ProLogium Gen 3.5 solid-state lithium cell (company data)
ft.name.qs: QuantumScape QSE-5
ft.name.amprius450: Amprius silicon-anode cell (shipping)
ft.name.form: Form Energy iron–air storage
ft.name.shenxing3: CATL Shenxing third generation
ft.name.blade2: BYD Blade Battery 2.0
ft.name.amprius500: Amprius SiCore 500
ft.name.naxtra: CATL Naxtra sodium-ion battery and sodium-ion cars
ft.name.ssbPlans: Automakers' all-solid-state battery timetables
ft.name.bnef2026: 2026 battery-pack price outlook
ft.name.ssStandard: China's solid-state battery classification standard
ft.name.lab700: Lab lithium-metal cell (Nature, 2026)
ft.ssStandard: In 2026 China drew up a recommended national standard, “Solid-state batteries for electric vehicles, Part 1: terminology and classification”. According to press reports, it sorts cells into three classes by the mass fraction of liquid electrolyte. Above {liquidAbove}% is a liquid battery; {solidBelow}%–{liquidAbove}% is a “hybrid solid–liquid” battery; below {solidBelow}%, with a mass loss of no more than <strong>{lossMax}%</strong> after {hours} hours of vacuum drying at {tempC} °C, it counts as all-solid-state. Reports disagree on the standard's number and start date. Trade press gives GB/T 43568-2026, in force from 1 July 2026. Securities Daily, in September 2026 and citing China's national standards platform, gives GB/T 48093.1-2026, published 28 August 2026 and in force from 1 January 2028. This page could not open the official platform on 18 November 2026 (the site was under maintenance) and has not checked the text of the standard, so both versions are given. The mass-loss test appears in reports on the consultation draft; the {liquidAbove}% and {solidBelow}% lines appear only in trade press.
ft.lab700: In February 2026, Nankai University and the Shanghai Institute of Space Power-Sources published in Nature (651, 383–389) a lithium-metal pouch cell that uses a fluorinated hydrocarbon solvent as its electrolyte. It exceeds <strong>{whkg} Wh/kg</strong> at room temperature, and at {coldC} °C it still holds about {coldWhkg} Wh/kg. These are the authors' measurements on a lab cell. The abstract and press releases this page read give no cycle life or cell capacity (the full paper was not read); cycle life, safety and cost are still hurdles before mass production.
ft.pack2025: BNEF's annual survey: in 2025 the global average price of lithium-ion battery packs was <strong>${price}/kWh</strong>; LFP packs ${priceLfp}, NMC packs ${priceNmc}, and stationary storage ${priceStationary}/kWh.
ft.iea2026: IEA, Global EV Outlook 2026: in 2025, demand for batteries in electric vehicles was about <strong>{evTWh} TWh</strong>, and LFP made up more than half of it (over {lfpShare}%); global battery manufacturing capacity exceeds {capacityTWh} TWh.
ft.tesla4680: Ank et al. took apart and measured a Tesla 4680 cylindrical cell (J. Electrochem. Soc., 2023): <strong>{whkg} Wh/kg</strong>, {whl} Wh/L.
ft.m50: LG 21700 M50 cell specification: about <strong>{whkg} Wh/kg</strong>, {whl} Wh/L; this is the parameter source for the models in chapters 2 and 5.
ft.ctpLfp: Frith et al. (Nature Communications, 2023): an LFP cell for cell-to-pack (CTP) assembly is about <strong>{whkg} Wh/kg</strong> and {whl} Wh/L; once assembled into a pack it is about {packWhkg} Wh/kg and {packWhl} Wh/L. The paper's supplement gives the range for this type of cell as {bandLo}–{bandHi} Wh/kg.
ft.lfpSafety: Accelerating-calorimetry tests by Ohneseit et al. (Batteries, 2023), fully charged: LFP's self-heating onset is {lfpOnset} °C and its thermal-runaway onset <strong>{lfpTR} °C</strong>; for NMC they are {nmcOnset} °C and <strong>{nmcTR} °C</strong>.
ft.usgs2026: US Geological Survey, Mineral Commodity Summaries 2026: global lithium production in 2025 was about <strong>{liProdT} tonnes</strong> (excluding the US); reserves are about {liReservesMt} million tonnes; batteries account for about {batteryShare}% of use.
ft.euReg: EU battery regulation (2023/1542): the lithium recovery rate from waste batteries must reach <strong>{li2027}%</strong> by the end of 2027 and {li2031}% by the end of 2031; from August 2031, new batteries must contain a set share of recycled cobalt, lithium and nickel.
ft.prologium: ProLogium announced in September 2026 that its Gen 3.5 cell had started mass production. It says its large {ah} Ah cell reaches <strong>{whkg} Wh/kg</strong> and {whl} Wh/L, with an initial capacity of {gwh} GWh at its Taoyuan plant. The company says TÜV Rheinland checked the energy-density data, and UL Solutions measured a mass loss after vacuum heating of less than {lossPct}% using the method of China's solid-state battery classification standard. Neither report has been published, and cycle life and cost have not been announced, so this is listed as the company's claim.
ft.qs: QuantumScape says its Eagle Line was inaugurated in February 2026 and is sending QSE-5 B-samples to automakers. The <strong>{whl} Wh/L</strong> is the company's own published measurement; this page found no third-party test data, so it is listed as the company's claim.
ft.amprius450: Amprius is shipping silicon-anode cells, rated by the company at <strong>{whkg} Wh/kg</strong>, mainly for drones and aviation; their price and cycle life cannot be compared directly with automotive cells.
ft.form: Form Energy's iron–air storage project with Great River Energy in the US state of Minnesota: {mw} MW / {mwh} MWh (about {hours} hours of discharge). As of October 2026 it is not yet in commercial operation, with a target of end-2026 or 2027. Its energy per kilogram is very low; what it competes on is cost per kWh.
ft.shenxing3: CATL says its third-generation Shenxing LFP battery can charge from {from}% to {to}% in <strong>{minStr}</strong> (a claim made at the launch event).
ft.blade2: BYD says its Blade Battery 2.0, with {kw} kW “flash charging”, goes from {from}% to {to}% in <strong>{minutes} minutes</strong> (a claim made at the launch event).
ft.amprius500: Amprius has announced the SiCore <strong>{whkg} Wh/kg</strong> cell, saying deliveries begin in Q4 2026.
ft.naxtra: CATL says its sodium-ion battery Naxtra reaches <strong>{whkg} Wh/kg</strong> (the IEA cites the same figure). In February 2026 it and Changan released the first mass-produced passenger car with a sodium battery, planned for launch mid-year; in June CATL said it expects {carsLo}–{carsHi} cars to be fitted with sodium batteries over the year. As of November 2026, this page has found no independent count of deliveries.
ft.ssbPlans: Automaker plans summarized by the IEA: Toyota plans its first all-solid-state battery vehicle no later than 2028; BYD plans to start selling its first all-solid-state battery vehicles in 2027 and to mass-produce them from 2030. The IEA expects this type of battery to stay limited to premium models until the first half of the 2030s. These are plans, not facts that have already happened.
ft.bnef2026: BloombergNEF expects the average battery-pack price in 2026 to be about <strong>${price}/kWh</strong>, with the decline slowing (BNEF's own forecast).
:::
