---
lang: en
title: How a Solar Cell Turns Light into Current · A Hands-on Essay
desc: Why is a single-junction silicon cell stuck at around 30 per cent efficiency, while the installed cost of solar plants fell by almost 90 per cent in fourteen years? Starting from photons kicking electrons across the band gap: how a pn junction separates electrons and holes, the I–V curve and the maximum power point, the Shockley–Queisser limit that punishes both small and large gaps, the losses from cell to module to plant, how much a kilowatt of panels makes in a year, and stacking two cells to beat the limit; seven hands-on models, ending at the frontier of efficiency records, perovskite lifetime and the state of the industry.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.ev: {v} eV
u.nm: {v} nm
u.v: {v} V
u.ma: {v} mA/cm²
u.w: {v} W
u.kwh: {v} kWh/kW
u.kwhm2: {v} kWh/m²
u.deg: {v}°
u.yr: {v} yr
u.x: {v}×
u.sun: {v} suns
u.ohm: {v} Ω·cm²
u.wm2: {v} W/m²
u.pyr: {v}% per year
u.never: never
ui.si: Silicon
ui.gaas: GaAs
ui.pvk: Perovskite
ui.ge: Germanium
ui.run: let the tracker start from the high-voltage end
:::

# How a Solar Cell Turns Light into Current {#hero}

::: strings
kicker: Technology · Energy and the Grid · A Hands-on Essay
:::

A sunlit slice of silicon sends out electricity without burning anything and without turning any part.<br>Why can it turn only about a third of the sunlight into electricity at most? {.sub}

The dark blue panel on a roof holds about sixty silicon cells, each roughly the size of a palm. Sunlight falls on it and current flows through the wires; there is no piston, no turbine, and no fuel. Yet the photovoltaic modules sold most widely convert only a little over 20 per cent of the sunlight that hits them into electricity, and the best single silicon cell in a laboratory only passed 28 per cent in 2026. Meanwhile, the installed cost of a kilowatt at a utility-scale solar plant fell by almost 90 per cent between 2010 and 2024, and in 2025 the world installed close to 700 gigawatts in a single year. **Why does efficiency sit where it does, and how can something this "inefficient" be installed everywhere?** Chapter 1 explains how a photon kicks an electron across the band gap. Chapter 2 explains how a pn junction separates electrons and holes, giving the current, the voltage and the I–V curve. Chapter 3 works out the ceiling for a single-junction cell: a gap that is too large or too small both lose. Chapter 4 follows the power from one cell to a whole plant and shows how the losses stack up. Chapter 5 calculates how much a kilowatt of panels makes in a year. Chapter 6 stacks two cells to get past the single-junction limit. Chapter 7 covers the frontier: efficiency records, how long perovskites can last, and where the industry stands in 2026. {.lead}

This essay was written by AI. Every model is a toy scaled down: sunlight is stood in for by a 5,772 K blackbody rather than the real ground spectrum, the cell is a single diode, the sky is represented by a "clear-sky fraction" rather than real clouds, and the numbers are calculated by the code on this page. The sources for constants and facts are listed at the foot of the page. Each chapter ends with a paragraph saying what the model leaves out. Prices are discussed only as facts that have already happened, not as investment advice. {.note}

## Photons kick electrons across the band gap {#ch1}

::: strings
toc: Photons and the band gap
:::

A semiconductor absorbs only photons whose energy exceeds the band gap, and however energetic a photon is, it hands over at most one band gap's worth of energy. Photons with too little energy pass straight through, and the surplus from the others turns into heat within a trillionth of a second. {.law}

Stand on a concrete slab that has been in the sun all day and the soles of your feet get hot: the energy of the sunlight has turned into heat. A photovoltaic cell is meant to do something else: turn the energy of sunlight into the potential energy of electrons instead of into heat first. Whether that can be done, and how much of it, comes down to one number, the **band gap**.

Electrons in a solid can only occupy certain ranges of energy, called bands. In a semiconductor the lower band, the "valence band", is full, and the upper, "conduction band", is empty. Between them lies an energy range that electrons cannot occupy; that range is the band gap (see [[why-atoms-stick-together#ch5|Why Atoms Stick Together, Chapter 5]]). Silicon's band gap is 1.12 electronvolts (eV). When a photon arrives with more energy than the band gap, it can kick one electron from the valence band into the conduction band, leaving behind a positively charged empty site called a **hole**. That electron–hole pair is the raw material of a solar cell. Light arrives in discrete packets, each with energy E = hν, proportional to its frequency, which is the same idea Einstein used to explain the photoelectric effect (see [[photoelectric-effect#step1|The Photoelectric Effect, Step 1]]). The difference is that in the photoelectric effect the electron is knocked out of the metal surface, whereas in the photovoltaic effect the electron is only lifted into the conduction band and stays inside the material.

::: diagram dg-photon keys=dg.photon
cap: Figure 1. Three photons and what happens to them. A photon with less energy than the band gap (red) passes straight through and leaves nothing behind. A photon with exactly the band-gap energy (gold) lifts one electron into the conduction band. A photon with more energy (purple) also lifts only one electron, and the surplus turns within a trillionth of a second into vibrations of the crystal lattice, which is heat. Schematic, not to scale.
aria: Diagram: a band gap separates the valence band from the conduction band. Three photons are shown: one passes through, one just excites an electron, and one excites an electron and the surplus energy turns into heat.
cb: Conduction band
vb: Valence band
gap: Band gap
low: Too little: passes through
ok: Just right: one electron
hi: Too much: one electron + heat
heat: Heat
e: electron
h: hole
:::

The photons in sunlight span a wide range of energies. The surface of the Sun is about 5,772 K, and the light it emits is close to that of a blackbody at that temperature (see [[blackbody-radiation#step5|Blackbody Radiation, Step 5]]). Outside the atmosphere, each square metre receives 1,361 W, a figure called the solar constant (see [[why-the-planet-warms#ch1|A Little CO₂ · Why the Planet Warms, Chapter 1]]). Passing through the atmosphere, part of that is absorbed at specific wavelengths by water vapour, ozone and carbon dioxide. On a clear day at noon, about 1,000 W per square metre reaches the ground; the industry calls this "one sun", and test cells are measured under this intensity. The model below treats sunlight as a 5,772 K blackbody, scaled so its total power is 1,000 W. By energy, the spectrum peaks at {=ch1.peak} eV (about {=ch1.peakNm} nm, in the near-infrared). The real shape of the ground spectrum has been altered by the atmosphere; see [[why-the-sky-is-blue#ch3|Why Is the Sky Blue?, Chapter 3]].

::: lab ch1-model
model.title: Drag the band gap and watch sunlight's energy split into three parts
model.how: The horizontal axis is photon energy, and the area under the curve is the power in sunlight. Drag the band gap, or pick a material: red is the energy carried off by photons that pass through, purple is the energy that turns into heat, and gold is the band-gap energy each absorbed photon hands over.
ctl.eg: Band gap
cv.aria: Curve of sunlight power against photon energy, with a vertical line at the band gap and the area under the curve split into red, purple and gold
cv.x: Photon energy (eV)
cv.y: Power per eV (W/m²)
cv.below: Passes through
cv.therm: Becomes heat
cv.use: Usable
read.nm: Wavelength at the band gap
read.below: Passes through (below the gap)
read.therm: Becomes heat (above the gap)
read.use: Ceiling that remains
say.low: Band gap {eg}: almost every photon can be absorbed, but each hands over only {eg}, and {therm} of the energy becomes heat.
say.mid: Band gap {eg}: {below} of the energy leaks out through low-energy photons, {therm} becomes heat, and at most {use} remains.
say.high: Band gap {eg}: each photon hands over more energy, but too few photons are absorbed, and {below} of the energy passes straight through.
:::

Set the band gap to silicon's 1.12 eV. Photons with wavelengths longer than {=ch1.nmSi} nm do not have enough energy, and they carry off {=ch1.below}% of the sunlight's energy. Of the photons that are absorbed, the part above the band gap, {=ch1.therm}%, turns into heat; this is called thermalisation loss. That leaves only {=ch1.use}%. That is still a ceiling, and the later chapters take off more layer by layer. If you move the band gap down, the red part shrinks and the purple part grows; move it up and the reverse happens. Germanium has a band gap of only 0.67 eV, so it absorbs a lot but each photon hands over little, leaving {=ch1.useGe}%. A wide-gap material of 1.68 eV, the kind used in perovskite tandems, loses {=ch1.belowWide}% of the energy through the bottom of the spectrum if used alone. No single band gap minimises both losses at once; that is half the reason for the limit in Chapter 3.

Silicon has one more drawback: it is an "indirect" band-gap semiconductor. An electron jumping into the conduction band must also borrow or give back a quantum of lattice vibration to conserve momentum, so it absorbs light weakly. Silicon needs a slice more than a hundred micrometres thick to absorb near-infrared light completely, whereas gallium arsenide and perovskites are direct band-gap materials and a few micrometres suffice. But silicon is everywhere in the Earth's crust, and the chip industry has seventy years of purification and processing experience behind it, so silicon has won out. Once an electron has been lifted into the conduction band, it must be separated from its hole by a junction built through doping (for doping itself, see [[why-chips-are-hard#ch1|Why Chips Are Getting Harder to Make, Chapter 1]]). That is Chapter 2.

This model treats sunlight as a blackbody and leaves out atmospheric absorption bands. Real ground spectra (the industry standard is AM1.5G) have several gaps in the near-infrared, which shift the three shares by a few percentage points. It also assumes that every photon above the band gap is absorbed and generates exactly one electron–hole pair. {.take}

## The junction separates electrons and holes: current, voltage and the I–V curve {#ch2}

::: strings
toc: The pn junction and the I–V curve
:::

Light only creates electrons and holes. The built-in field of the pn junction is what separates them and sends them to the two terminals. The current of a cell comes from light, but its voltage is limited by the junction itself: the higher the voltage, the more electrons slip back across on their own. The point where the product of current and voltage is largest is the maximum power point. {.law}

A lit slice of silicon with no junction would have its electrons and holes wander around and recombine, turning the energy into heat, with nothing flowing in the wires. To generate power, electrons must be pushed one way and holes the other. The method is the same as in the diodes inside a chip: one face of the wafer is doped with phosphorus to make an n-type layer, and the other with boron to make a p-type layer. The boundary between them is a pn junction, and inside it is a built-in electric field pointing from the n-side to the p-side (see [[why-chips-are-hard#ch2|Why Chips Are Getting Harder to Make, Chapter 2]]). The field pushes the photo-generated electrons toward the n-side and the holes toward the p-side. Metal contacts on each side draw them out, and current flows in the external wire.

::: diagram dg-junction keys=dg.junction
cap: Figure 2. Cross-section of a crystalline silicon cell (schematic, not to scale). The front is a very thin n-type layer with fine silver fingers; beneath it is more than a hundred micrometres of p-type silicon. Photo-generated electrons and holes diffuse toward the junction, where the built-in field separates them: electrons leave through the front and holes through the back, returning to the cell through an external load.
aria: Diagram: cross-section of a cell, with a thin n-type layer and fingers on top, a p-type silicon wafer below, and the junction between them. Electrons move up, holes move down, and an external load is connected.
sun: Sunlight
grid: Silver fingers
n: n-type layer (very thin)
p: p-type silicon wafer (about 130 µm)
jn: Junction field
back: Back contact
e: electrons up
h: holes down
load: Load
:::

A lit cell behaves like a current source in parallel with a diode. The current source is the photo-generated current J_L, which is proportional to the light intensity. The diode is the pn junction itself. As the voltage V across the cell rises, the junction barrier is lowered, more electrons cross it and recombine with holes, and this reverse current grows exponentially:

J = J_L − J₀ (e^(V/V_T) − 1) {#eq .eq}

At room temperature V_T = kT/q is about 0.0257 V, and J₀ is a very small number that measures how much the junction leaks. Short the cell so that V = 0, and the current is J_L, called the short-circuit current. Open the circuit so that the current is zero, and the voltage rises to V_oc = V_T ln(J_L/J₀ + 1), called the open-circuit voltage. Neither state delivers any power: one has no voltage and the other has no current. The power P = J × V peaks at one point in between, the **maximum power point**. The maximum power divided by the product of short-circuit current and open-circuit voltage is the fill factor, which tells you how "square" the curve is.

Real cells also have two resistances. Current must pass through the silicon, the fingers and the solder ribbons to get out, and that path has a series resistance R_s. The higher the current, the greater the voltage drop, and the power is wasted as heat by Ohm's law (see [[ohms-law#step0|Ohm's Law · Current You Tune by Hand]]). Defects in the junction also let some current take a shortcut around it, which is equivalent to a shunt resistance R_sh in parallel. The smaller it is, the more leaks away.

::: lab ch2-model
model.title: The I–V curve of a silicon cell
model.how: Per square centimetre, with parameters close to today's high-efficiency production silicon cells. Drag the light intensity and the two resistances. Cyan is the current, gold is the power, and the gold dot is the maximum power point.
ctl.g: Light intensity
ctl.rs: Series resistance
ctl.rsh: Shunt resistance
cv.aria: Current and power as functions of voltage, with a gold dot marking the maximum power point
cv.x: Voltage (V)
cv.y: Current (mA/cm²)
cv.p: Power
cv.j: Current
cv.mpp: Maximum power point
read.jsc: Short-circuit current
read.voc: Open-circuit voltage
read.ff: Fill factor
read.eff: Efficiency
say.ok: Maximum power point at {v} and {j}: efficiency {eff}, fill factor {ff}. The curve is square, and neither resistance is getting in the way.
say.rs: Series resistance {rs} tilts the "shoulder" of the curve: the fill factor drops to {ff} and efficiency to {eff}. The higher the current, the heavier this loss (it scales with the square of the current).
say.rsh: A shunt resistance of only {rsh} gives leakage a shortcut across the junction: the fill factor drops to {ff} and efficiency to {eff}. The weaker the light, the more visible this loss becomes.
say.dim: Light intensity {g}: the current falls in proportion to the light, and the open-circuit voltage falls only logarithmically to {voc}, giving an efficiency of {eff}.
:::

With the default parameters (photo-generated current of 41 mA per square centimetre, series resistance of 0.3 Ω·cm², and shunt resistance of 3,000 Ω·cm²), the short-circuit current is {=ch2.jsc} mA/cm², the open-circuit voltage is {=ch2.voc} V, the fill factor is {=ch2.ff}%, and the efficiency is {=ch2.eff}%. If both resistances were ideal (series zero, shunt infinite), the efficiency would be {=ch2.effIdeal}%. Raising the series resistance to 2 Ω·cm² drops the efficiency to {=ch2.rs2}%. When the light weakens, the current falls in proportion but the open-circuit voltage falls only logarithmically. At one tenth of the light (an overcast day), the open-circuit voltage drops only from {=ch2.voc} V to {=ch2.voc100} V, and the efficiency is {=ch2.g100}%.

Each cell produces only about 0.7 V, and a 182-mm square silicon cell can deliver more than 10 A. The voltage is too low and the current too high to use directly, so modules connect dozens of cells in series. That in turn brings the shading problem covered in Chapter 4.

This model is a single-diode model with an ideality factor of 1, at a fixed temperature of 25 °C. A real cell also has a recombination current with an ideality factor close to 2, which matters more at low light. The open-circuit voltage falls by roughly 2 mV for each degree of temperature rise; that effect is covered in Chapter 4. {.take}

## A gap that is too large or too small both lose: the Shockley–Queisser limit {#ch3}

::: strings
toc: The Shockley–Queisser limit
:::

A cell that absorbs light must also emit it. This is detailed balance. Radiative recombination is the one unavoidable form of recombination, and it sets the ceiling on the open-circuit voltage. Put it together with the two spectral losses from Chapter 1, and a single-junction cell in one sun can turn at most about a third of the sunlight into electricity. {.law}

In 1961, William Shockley, one of the inventors of the transistor, and his colleague Hans Queisser asked a question: if a cell were perfect, with no impurities, defects or resistance, what is the highest efficiency it could reach? Their answer rests on a simple argument from physics. When a body is at the same temperature as its surroundings, it must emit as much thermal radiation as it absorbs; otherwise it would heat up or cool down by itself. The ability to absorb light is therefore the same as the ability to emit it. A cell that absorbs sunlight, when it is lit and has a voltage across it, must also emit light: each increase of V_T in voltage multiplies the emitted light by a factor of e. Photons from electron–hole recombination escape, and each escaping photon removes an electron–hole pair. This unavoidable recombination is the smallest possible J₀ in the Chapter 2 equation.

So the losses of an ideal cell fall into four parts. There is the energy that passes through and the energy that becomes heat, from Chapter 1. There is the part of the band-gap energy lost because the open-circuit voltage is below the band gap: each collected electron delivers only qV_oc, not the full gap. And there is the drop from the open-circuit voltage and short-circuit current down to the maximum power point. The first two come from the spectrum, and the last two from thermodynamics: a cell at 300 K radiates to the sky, and the quality of that energy is reduced by the ambient temperature, much as a heat engine is limited by the Carnot efficiency (see [[carnot-cycle#step4|The Carnot Cycle, Step 4]]). Treat the Sun as a 5,772 K source and the ground as a 300 K sink, and the ceiling for any device converting sunlight into work is above 90 per cent. A single-junction cell is far from that ceiling because it has only one band gap.

::: lab ch3-model
model.title: How the ceiling for a perfect cell changes with band gap
model.how: The upper chart shows the efficiency of an ideal single-junction cell as a function of band gap, and the vertical lines mark several materials. The bar underneath splits 100% of the sunlight into five parts. Drag the band gap; then drag the concentration factor to see how the ceiling changes when sunlight is focused.
ctl.eg: Band gap
ctl.x: Concentration
cv.aria: Curve of the ideal cell's efficiency against band gap, with a bar showing the loss breakdown
cv.x: Band gap (eV)
cv.y: Efficiency ceiling
cv.below: Passes through
cv.therm: Becomes heat
cv.vloss: Voltage below gap
cv.ffloss: Maximum power point
cv.eff: Becomes electricity
read.eff: Efficiency ceiling
read.voc: Open-circuit voltage
read.vloss: Voltage below the gap
read.best: Best band gap
say.low: Band gap {eg} is below the optimum: the current is large, the voltage too low, and the efficiency is {eff}.
say.near: Band gap {eg} is close to the optimum: efficiency {eff}, open-circuit voltage {voc}.
say.high: Band gap {eg} is above the optimum: the voltage is high, but too few photons can be absorbed, and the efficiency is {eff}.
:::

Under this blackbody sunlight, the best band gap for one sun is {=ch3.bestEg} eV, with a ceiling of {=ch3.best}%. Silicon's 1.12 eV gives {=ch3.si}%, with an open-circuit voltage of at most {=ch3.siVoc} V. Of the losses, the voltage shortfall below the band gap takes {=ch3.vloss}%, and the maximum power point takes a further {=ch3.ffloss}%. The top of the curve is very flat: from 1.0 to 1.6 eV the ceiling stays above 28%, so silicon, gallium arsenide, cadmium telluride and perovskites all sit in a "good spot". Using the real AM1.5G ground spectrum, the best band gap is near 1.34 eV and the ceiling is about 33% (Rühle 2016, tabulated values). That is a little higher than here, because the atmosphere mainly absorbs low-energy infrared photons. Focusing sunlight by 1,000 times raises the open-circuit voltage by V_T ln 1000, about 0.18 V, and lifts the ceiling to {=ch3.x1000}%. This is how concentrator cells reach higher efficiencies, at the cost of having to track the Sun.

Silicon has one more loss to subtract. In silicon, electrons and holes can recombine not only by emitting light but also by Auger recombination, in which three particles collide and one gives its energy to a third. In indirect silicon this is much stronger than radiative recombination. Including it, the theoretical ceiling for a silicon cell is 29.4% (Richter et al. 2013; still 29.4% after the re-measurement by Niewelt et al. 2022). The best silicon cell as of March 2026 reached 28.1%, a little over a percentage point below the ceiling. That is the answer to the question at the start: **the efficiency of a single-junction silicon cell is stuck at around 30 per cent not because engineering is lagging, but because physics allows no more.** To go higher, you have to change approach; see Chapter 6.

This model assumes that every photon above the band gap is absorbed, that the only recombination is radiative, that the cell emits only from its front face, and that the temperature is 300 K. A real cell with a reflective back mirror can do slightly better, and any non-radiative recombination lowers the voltage. {.take}

## From cell to module to plant: losses stack up layer by layer {#ch4}

::: strings
toc: Modules, shading and system losses
:::

Dozens of cells connected in series are limited by the weakest one: a single leaf can cut the output of the whole string sharply. Bypass diodes limit the loss to one section, but they create more than one peak in the power curve. From cell to grid, the losses continue to stack up, and what reaches the grid is typically only about 80 per cent of the cell efficiency. {.law}

A module usually connects 60 full cells (or 120 half cells) in series, divided into three sections, each with a bypass diode in parallel. The rule for series connections is simple: every cell carries the same current, and the voltages add (see [[series-parallel#step2|Series & Parallel · Splitting and Merging Current, Step 2]]). The problem is current. A shaded cell produces less current, and the whole string's current is capped by it. If more current is forced through it from outside, that cell is reverse-biased: it stops generating and starts consuming power, heats up locally, and becomes a **hot spot**. The bypass diode works like this: when a cell in a section is shaded and the section's voltage drops below zero, the diode conducts and routes the current around that section, so only that section's output is lost.

::: diagram dg-module keys=dg.module
cap: Figure 3. Wiring of a module (schematic). Sixty cells are divided into three segments of twenty cells in series, each with a bypass diode in parallel; the module's two wires go to the inverter. When one cell in the first segment is shaded, that segment's diode conducts and the current bypasses it, so the module keeps only two-thirds of its voltage.
aria: Diagram: three segments of twenty cells in series, each with a diode alongside. One cell in the first segment is dark, and the current bypasses that segment through its diode.
s1: Segment 1: 20 cells
s2: Segment 2
s3: Segment 3: 20 cells
shade: Shaded
bp: Bypass diode
inv: Inverter / tracker
flow: Bypassed
:::

Separately from the modules, a device constantly searches for the maximum power point, called a maximum power point tracker, abbreviated MPPT. It is in essence a DC converter: by changing the duty cycle of its switch with pulse-width modulation, it adjusts the voltage across the module (see [[power-converters#step3|Buck & Boost · Follow the Energy, pulse-width modulation]], as well as the [[power-converters#step4|buck circuit]] and the [[power-converters#step5|boost circuit]]). The most common algorithm is "perturb and observe": nudge the voltage a little; if the power rises, keep going in that direction, and if it falls, turn back. With a single peak, it always climbs to the top. With two peaks, it stops at whichever one it reaches first.

::: lab ch4-model
model.title: One patch of shade and two peaks
model.how: A module with 60 cells, one of which in the first segment is shaded. Drag the shading fraction and toggle the bypass diodes. The gold line is power against voltage, and the gold dot is the true maximum. Press the button to have the perturb-and-observe tracker start from the high-voltage end; cyan shows the path it takes.
ctl.s: One cell shaded
ctl.bp: Bypass diodes
cv.aria: Module power against voltage, which may have two peaks; cyan dots show the path the tracker took
cv.x: Module voltage (V)
cv.y: Power (W)
cv.best: True maximum
cv.po: Tracker stops here
read.p0: Unshaded
read.best: Maximum now
read.po: Found by the tracker
read.heat: Heat in the shaded cell at the maximum
say.clear: Shading {s}: the curve has one peak, the tracker stops at {po}, which is the maximum.
say.found: Shading {s}: the curve has two peaks; this time the peak at the high-voltage end is higher, and the tracker stops at {po}, which is correct.
say.stuck: Shading {s}: the curve has two peaks. The tracker starts from the high-voltage end and stops at {po}, but the true maximum {best} is at the low-voltage end, which it cannot see. If the module operated at that maximum, the shaded cell would be reverse-biased and would heat up by {heat}.
say.nobp: No bypass diodes: the module can deliver at most {best}, and at that maximum the shaded cell is pushed into reverse breakdown, dissipating {heat} in one cell.
:::

Unshaded, the module's maximum power is {=ch4.p0} W. With one cell half-shaded, the curve has two peaks. The high-voltage peak forces the whole string's current down to the level of the shaded cell, and gives only {=ch4.po50} W. The low-voltage peak bypasses the first segment and lets the other two run at full current, giving {=ch4.p50} W. A tracker starting from the high-voltage end stops at the earlier peak, losing more than a tenth of the power. With three-quarters of the cell shaded, the tracker stops at {=ch4.po75} W, while the true maximum is still {=ch4.p50} W. Operating at that maximum, the first segment is bypassed, and the shaded cell is reverse-biased by the other 19 cells in its segment, still dissipating about {=ch4.heat75} W. Without the bypass diode, the shaded cell is driven into reverse breakdown, and about {=ch4.heatNo} W is dissipated in a palm-sized piece of silicon; the module can deliver at most {=ch4.pNo} W. This is how a hot spot burns through the backsheet. Real inverters periodically sweep the voltage across its full range to look for another peak, and some fit a small optimiser to each module.

Apart from shading, a plant has many more losses between cell and grid. The waterfall below uses typical figures chosen for the model; only the temperature term is calculated. With the air at 20 °C and 800 W per square metre of sunlight, the usual nominal operating cell temperature (NOCT) of 45 °C puts the cell at {=ch4.tc} °C, 20 degrees above the test condition. With a power temperature coefficient of −0.35%/°C, this term takes off {=ch4.temp}%.

::: diagram dg-loss keys=dg.loss
cap: Figure 4. What remains at each step from cell to grid (typical values, chosen for the model). The cell is at {=ch4.cell}% under test conditions. Packaged into a module (the gap between cells and frame, glass reflection, ribbon resistance), it is about {=ch4.mod}%. After heating, dust, module mismatch, DC wiring losses, the inverter and the AC side, about {=ch4.ac}% is delivered to the grid. The product of the factors after the module is called the performance ratio, which here is {=ch4.pr}%.
aria: Waterfall chart: cell efficiency falls through module packaging, temperature, dust, mismatch, wiring losses, the inverter and the AC side.
cell: Cell
ctm: Module packaging
temp: Heating
soil: Dust
mm: Mismatch
wire: DC wiring
inv: Inverter
ac: AC side
v.cell: {=ch4.cell}%
v.mod: {=ch4.mod}%
v.ac: {=ch4.ac}%
:::

The wiring and inverter losses are accounted for in the same way as the losses that take electricity from a wall socket to a chip inside a data centre: the square of the current times the resistance (see [[ohms-law#step0|Ohm's Law · Current You Tune by Hand]]), plus the efficiency of each converter stage (see [[power-converters#step0|Buck & Boost · Follow the Energy]]). A plant connects twenty to thirty modules in a string, and takes the DC voltage above a thousand volts so that the same power can be sent with a smaller current. Cell manufacturing shares its roots with chips: wafers are sliced from purified silicon ingots, but photovoltaic wafers are much thinner and cheaper, and far more tolerant of defects. The yield arithmetic is not the same order of magnitude as the chip case, where a single bad spot can scrap an entire die (see [[why-chips-are-hard#ch10|Why Chips Are Getting Harder to Make, Chapter 10]]).

In the module model, each cell is the Chapter 2 diode scaled up to 244 cm², with a reverse breakdown voltage of −18 V and a bypass diode drop of 0.4 V. The model does not include the temperature amplification of hot spots, nor the parallel structure of half-cell modules. The waterfall coefficients are representative orders of magnitude; they vary widely between plants, especially for dust and temperature. {.take}

## How much electricity in a year: insolation, tilt and capacity factor {#ch5}

::: strings
toc: A year's electricity
:::

A kilowatt of solar panels generates, over a year, the solar energy falling on its plane in that year (kWh/m²) multiplied by the performance ratio. In a mid-latitude place with moderate weather, that comes to about 1,300 kWh per kilowatt, equivalent to running at full power for 1,300 hours, or about 15 per cent of the year. The industry calls this the full-load hours, and the ratio is the capacity factor. {.law}

The "watt" rating of a solar module is set under test conditions: 1,000 W per square metre of light at 25 °C. A kilowatt module only comes close to a kilowatt on a clear day when the noon sun shines straight onto it. Mornings, evenings, cloudy days and winter all produce less, and at night the output is zero. To calculate the annual yield, the position of the sun and the weather have to be added up hour by hour.

The position of the sun is set by three angles: the latitude (see [[latitude-longitude#step1|Latitude & Longitude, Step 1]]); the day of the year, which determines where the subsolar point lies between the tropics, a quantity called the solar declination (see [[seasons-orbit#step2|Earth's Orbit & the Seasons, Step 2]]); and the time of day. A panel tilted toward the south faces the sun more squarely. The thicker the atmosphere the light passes through, the more it is absorbed and scattered: the sun overhead passes through one layer of atmosphere, and at 30° above the horizon it passes through two.

::: diagram dg-tilt keys=dg.tilt
cap: Figure 5. The noon sun's height differs between summer and winter, and a panel tilted south makes the sunlight meet it more squarely across the year on average. The annual total is largest when the tilt is close to the local latitude. Lying flat favours summer and suffers in winter; standing upright does the reverse. Schematic, northern hemisphere.
aria: Diagram: a south-facing tilted solar panel. The summer noon sun is high and the winter noon sun is low, and two beams strike the panel at different angles.
sum: Summer solstice, noon
win: Winter solstice, noon
tilt: Tilt
s: S
n: N
gnd: Ground
:::

::: lab ch5-model
model.title: How much electricity a kilowatt of panels makes in a year
model.how: The model computes the sun's position every few days, every ten minutes through the year, then the sunlight on the panel on clear days, and multiplies by a clear-sky fraction and by the Chapter 4 performance ratio. Drag the latitude, the tilt and the clear-sky fraction. The left chart shows annual yield against tilt, with a gold dot at the current tilt; the right shows the output for each month.
ctl.lat: Latitude (N)
ctl.tilt: Tilt
ctl.sky: Clear-sky fraction
cv.aria: Left: annual yield against tilt. Right: bars for the output in each of the twelve months
cv.x: Tilt (degrees)
cv.y: kWh/kW
cv.m: Per month (kWh/kW)
cv.now: Current
read.poa: Solar energy on the panel over a year
read.kwh: Annual yield
read.cf: Capacity factor
read.best: Best tilt
say.flat: Tilt {t} is below the best {b}: more in summer, less in winter; {kwh} a year, capacity factor {cf}.
say.near: Tilt {t} is close to the best: {kwh} a year, equivalent to {h} hours at full power, capacity factor {cf}.
say.steep: Tilt {t} is above the best {b}: winter improves, but the summer sunlight grazes the panel at a shallow angle; {kwh} a year, capacity factor {cf}.
:::

The default settings are latitude 35° N, tilt 30°, and clear-sky fraction 0.64. The panel receives {=ch5.poa} kWh/m² of sunlight over the year. Multiplied by the Chapter 4 performance ratio of {=ch4.pr}%, a kilowatt module produces {=ch5.kwh} kWh a year, a capacity factor of {=ch5.cf}%. This figure matches the 1,300 kWh per kilowatt per year assumed for the toy solar plant in [[how-electricity-is-priced#ch10|How Electricity Is Priced, Chapter 10]]; that chapter uses it to calculate the cost per kilowatt-hour and explains why that cost is not the same as the value of the plant. The best tilt is {=ch5.best}°, a little below the latitude, because summer days are long and diffuse light favours flatter panels. Lying flat yields {=ch5.flat} kWh, while standing against a south-facing wall yields only {=ch5.wall} kWh. For other places: a desert at 25° N with a clear-sky fraction of 0.85 produces {=ch5.desert} kWh a year, a capacity factor of {=ch5.cfDesert}%; northwestern Europe at 52° N with a clear-sky fraction of 0.5 produces only {=ch5.north} kWh, {=ch5.cfNorth}%. The International Renewable Energy Agency's global average capacity factor for utility-scale solar plants was 17% in 2024, slightly up from 15% in 2010. New plants are increasingly sited where the sun is strong and use trackers that follow the Sun, both of which push this figure upward.

A low capacity factor is the main difference between solar and nuclear or coal power. A nuclear plant runs at full power about nine-tenths of the time; solar manages only a little over a tenth, all of it in daylight. When solar supplies a large share of the grid, midday output exceeds demand, and when the Sun sets, net demand rises steeply. That is the "duck curve". Its effect on electricity prices is discussed in [[how-electricity-is-priced#ch6|How Electricity Is Priced, Chapter 6]] (negative midday prices) and [[how-electricity-is-priced#ch7|Chapter 7]] (storage moves midday electricity to the evening). For how the grid handles that steep evening ramp, see [[how-electricity-reaches-you#ch8|chapter 8, "The three hours after sunset", of Where the Power Comes From the Instant You Flip the Switch]]. Solar, with no fuel cost, sits at the front of the merit order in power markets, and the same mechanism pushes down its own selling price; see [[how-electricity-is-priced#ch2|Chapter 2 of the same essay]].

This model calculates only a fixed south-facing panel. For clear skies it uses Meinel's atmospheric transmittance formula, takes diffuse light as one-tenth of direct light, sets the ground albedo at 0.2, and applies the clouds only as a single overall "clear-sky fraction". Real clouds and monsoons make the monthly differences much larger (eastern China is cloudy in summer, so the monthly curve collapses there), and desert dust and high temperatures also change the performance ratio. {.take}

## Stacking to get past the limit {#ch6}

::: strings
toc: Tandems and perovskites
:::

A single band gap can only compromise between passing light through and turning it into heat. Stacking two band gaps lets the wide-gap top cell absorb the high-energy photons and deliver a high voltage, while the narrow-gap bottom cell absorbs what remains. A series tandem also requires that the two cells carry the same current, so the top band gap must be chosen precisely. {.law}

In the loss diagram from Chapter 1, the purple "becomes heat" portion comes from high-energy photons. If you place a wider-gap cell on top of silicon, blue and green light is absorbed first, each photon handing over about 1.7 eV instead of 1.12 eV; red and near-infrared light passes through and is absorbed by the silicon below. This is a **tandem cell**. Space satellites have used three-junction gallium arsenide cells this way for decades, and concentrated sunlight on four-junction cells has produced a laboratory record of 47.6% (see Chapter 7). Such cells are expensive, however, and only space and concentrator plants can afford them.

The hard part is finding a material that is cheap, can be deposited on silicon, and has the right band gap. In 2009, Tsutomu Miyasaka's group in Japan first used a lead halide material with the perovskite crystal structure in a cell, at an efficiency of 3.8%. Little more than a decade later, single-junction perovskite cells rival the best silicon cells. The attraction of perovskites is that the band gap can be tuned: replacing part of the iodine in the recipe with bromine moves the gap continuously from about 1.5 eV to above 1.7 eV, just where a silicon tandem needs it. They can also be coated onto a silicon wafer at low temperature.

::: diagram dg-tandem keys=dg.tandem
cap: Figure 6. A perovskite-on-silicon two-terminal tandem (schematic, not to scale). The top layer is a few hundred nanometres of wide-gap perovskite that absorbs the high-energy photons; beneath it is a silicon cell that absorbs the red and near-infrared light passing through. An interlayer joins the top layer's electrons to the bottom layer's holes, so the two layers are in series: voltages add, and the currents must match.
aria: Diagram: the top perovskite layer absorbs blue and green light, the bottom silicon layer absorbs red and near-infrared light, with an interlayer between them and the two layers connected in series.
sun: Sunlight
pvk: Perovskite, about 1.68 eV
rec: Interlayer
si: Silicon, 1.12 eV
blue: High-energy photons
red: Red, near-IR light
v: Voltages add
j: Currents match
:::

Two layers stacked together, with only two leads, form a two-terminal tandem. It is cheap and easy to install, but the current must be the same in both layers, and the smaller of the two sets the limit. If the top band gap is too low, it absorbs too many photons and leaves too little current for the bottom cell; if it is too high, the top cell is current-limited instead. The alternative is a four-terminal tandem, in which each layer has its own leads and finds its own maximum power point. It avoids current matching, but needs more wiring and more converters.

::: lab ch6-model
model.title: How wide a top band gap to choose
model.how: Two ideal cells stacked together (with the same detailed-balance idealisation as Chapter 3). Drag the top and bottom band gaps. The gold line is the ceiling for a two-terminal series tandem; the cyan line is the ceiling for four terminals each operating separately; the grey dashed line is the ceiling for the bottom cell used alone.
ctl.top: Top band gap
ctl.bot: Bottom band gap
cv.aria: Ceilings for two-terminal and four-terminal tandems against top band gap, two curves, with a gold dot marking the current setting
cv.x: Top band gap (eV)
cv.y: Efficiency ceiling
cv.two: Two-terminal series
cv.four: Four-terminal
cv.single: Bottom cell alone
read.jt: Top-cell current
read.jb: Bottom-cell current
read.e2: Two-terminal tandem
read.e4: Four-terminal tandem
say.top: Top band gap {eg} is too high: the top cell's current {jt} is lower than the bottom's, the whole string is limited by the top, the two-terminal tandem is {e2}, and four terminals can reach {e4}.
say.match: Top band gap {eg}: the two currents are almost equal, the two-terminal tandem is {e2}, close to the four-terminal {e4}.
say.bot: Top band gap {eg} is too low: the top cell absorbs too many photons, the bottom current is only {jb}, the two-terminal tandem is {e2}, and four terminals can reach {e4}.
:::

With the bottom at silicon's 1.12 eV and the top at 1.68 eV (a band gap commonly used in perovskite/silicon tandems today), the top-cell current is {=ch6.jt} mA/cm² and the bottom is {=ch6.jb} mA/cm². The ceiling for the two-terminal tandem is {=ch6.e2}%, and for four terminals {=ch6.e4}%, both far above the {=ch3.si}% of single-junction silicon. In this model, the best top band gap for a two-terminal tandem is {=ch6.bestEg} eV, with a ceiling of {=ch6.best}%. Drop the top band gap to 1.5 eV and the currents mismatch badly: the two-terminal tandem falls to only {=ch6.e150}%, less than a single junction. Tandems made in practice often use a band gap somewhat lower than {=ch6.bestEg} eV, for two reasons: the top layer always lets some light through, and perovskites with a lot of bromine segregate under illumination, so their band gap is unstable.

Tandems are not free: they require more layers, more process steps, and a top layer that lasts as long as the silicon beneath it. Silicon modules are typically warranted for twenty to thirty years; perovskites are sensitive to moisture, heat, and ion migration under light. Whether a tandem is worth it depends on whether its extra efficiency can outlast its extra degradation; see Chapter 7.

Both cells in this model are idealised by detailed balance: the top layer absorbs every photon above its band gap and is perfectly transparent below it. The model ignores photon recycling (light emitted by the top layer and absorbed by the bottom layer) and parasitic absorption in the interlayer. {.take}

## The frontier (December 2026): efficiency records, perovskite lifetime, industry {#ch7}

::: strings
toc: The frontier
:::

Single-junction silicon is approaching its 29.4% ceiling, and tandems in the laboratory have passed 35%. What decides the next step is no longer efficiency alone, but how long new materials last, and whether an industry making 700 gigawatts of modules a year can put them on the production line. {.law}

Is a few percentage points of extra efficiency enough to offset a shorter life? The model below compares a standard silicon module (22% efficiency, 0.4% degradation per year) with a tandem module over thirty years, counting total electricity generated. The figures are chosen for the model and are not the specifications of any product.

::: lab ch7-model
model.title: Higher efficiency, faster degradation
model.how: Drag the tandem module's efficiency and its annual degradation rate. The curves show each year's output from equal-area modules (silicon year one = 100), and the shaded area is the thirty-year total; below, see whether the tandem generates more or less overall.
ctl.e: Tandem module efficiency
ctl.d: Tandem degradation per year
cv.aria: Two curves falling over the years: annual output of the silicon and tandem modules
cv.x: Year
cv.y: Annual output (silicon year 1 = 100)
cv.si: Silicon module
cv.t: Tandem module
read.ratio: Thirty-year output: tandem ÷ silicon
read.be: Break-even degradation rate
read.cross: Tandem overtaken by silicon
read.t80: Tandem drops to 80% after
say.win: Efficiency {e}, degradation {d} per year: over thirty years the tandem generates {r} more electricity. As long as the degradation stays below {be}, the tandem pays.
say.lose: Efficiency {e}, degradation {d} per year: the tandem leads in year one, is overtaken by silicon in year {x}, and over thirty years produces only {r} of the silicon's output.
:::

The default tandem efficiency is 28% with 2% degradation per year. In year one it produces about a quarter more than silicon, but silicon catches up in year {=ch7.cross}, and the thirty-year total is only {=ch7.gain}% higher. The break-even degradation rate is {=ch7.be}% per year. If degradation falls to 1% per year, the tandem generates {=ch7.gain1}% more over thirty years; at 5% per year, it produces only {=ch7.r5}% of the silicon's total. Perovskite papers often report T80, the time to fall to 80% of the initial output: at 0.4% per year, silicon takes {=ch7.t80Si} years, and at 2% per year the tandem takes {=ch7.t80T} years. Laboratory figures such as "retains 95% after a thousand hours of ageing" are far from this twenty-to-thirty-year scale.

The other half of the opening question, price, is not recalculated here. The price of photovoltaic modules falls steadily with cumulative production, following Wright's law, which [[why-some-countries-got-rich#ch7|Why Some Countries Got Rich, Chapter 7]] fits to fifty years of data; lithium batteries follow the same kind of curve (see [[why-batteries-hold-so-little#ch8|Why Batteries Just Can't Hold More Charge, Chapter 8]]). What this essay can add is the physical side. Glass, frames, mounting, land and installation labour are all paid for per unit of area. So each gain in cell efficiency generates more electricity from the same area, and the cheaper the silicon wafer, the more the efficiency is worth. For how the cost of a unit of solar electricity is calculated, and why it is not the same as the value of a plant, see [[how-electricity-is-priced#ch10|How Electricity Is Priced, Chapter 10]].

Each item below is dated and sourced, grouped into three categories: established facts, things built or demonstrated, and claims or plans by particular parties.

### Established {#h.est .sub3}

- Shockley and Queisser calculated the efficiency ceiling for a single-junction cell in 1961 using detailed balance (*Journal of Applied Physics*, vol. 32). The theoretical ceiling for crystalline silicon cells, including Auger recombination, is 29.4% (Richter, Hermle and Glunz, *IEEE Journal of Photovoltaics*, 2013; Niewelt et al., *Solar Energy Materials and Solar Cells*, vol. 235, 2022). {#e1}
- The U.S. National Renewable Energy Laboratory (NREL, now the National Laboratory of the Rockies, NLR) "Best Research-Cell Efficiency Chart" (web page updated 14 August 2026; the newest entry in the attached data table is from April 2026) lists the single-junction crystalline silicon record at 28.1% (LONGi HIBC cell, March 2026, tested by Germany's ISFH; Trina Solar's HBC cell also reached 28.1% that month). The single-junction perovskite record is 28.0% (Hainan University, February 2026), and the perovskite/silicon tandem record is 35.2% (LONGi, February 2026, tested by the EU Joint Research Centre's ESTI). The overall record across all cells is still the four-junction concentrator cell at 47.6%, from Fraunhofer ISE in May 2022. {#e2}
- International Renewable Energy Agency, *Renewable Power Generation Costs in 2024* (published 2025): the global weighted-average total installed cost of utility-scale solar fell from $5,283 per kilowatt in 2010 to $691 in 2024, a fall of 87%. The weighted-average capacity factor rose from 15% to 17%. For why costs fell this way, see [[why-some-countries-got-rich#ch7|Wright's law in Why Some Countries Got Rich, Chapter 7]]; the same curve for batteries is in [[why-batteries-hold-so-little#ch8|Why Batteries Just Can't Hold More Charge, Chapter 8]]; and for how cost per kilowatt-hour is calculated and where its limits lie, see [[how-electricity-is-priced#ch10|How Electricity Is Priced, Chapter 10]]. {#e3}
- Fraunhofer ISE, *Photovoltaics Report* (version of 1 December 2026): global photovoltaic module production in 2025 was about 706 GW, of which about 690 GW was monocrystalline silicon; n-type wafers made up about 86%, and TOPCon was the mainstream technology. The weighted-average efficiency of crystalline silicon modules sold between Q4 2025 and Q3 2026 was 23.3%. The IEA Photovoltaic Power Systems Programme (IEA-PVPS) annual snapshot estimates that about 698 GW was newly installed worldwide in 2025, bringing the cumulative total to about 3 TW. {#e4}

### Built or demonstrated {#h.demo .sub3}

- On 14 July 2026, LONGi announced a perovskite/silicon tandem cell with an efficiency of 35.5% certified by ESTI, without disclosing the active area (reported by pv magazine and PV Tech). The tandem modules from LONGi listed in Green et al.'s 68th edition of *Solar cell efficiency tables* (mid-2026) are 31.4% for a 0.17 m² module, 29.4% for a full-size 1.7 m² module, and 26.4% for the best crystalline silicon module (per pv magazine, 8 June 2026). {#d1}
- On 5 September 2024, Oxford PV announced its first commercial order for perovskite/silicon tandem modules: 72 modules at 24.5% efficiency, produced in Brandenburg, Germany, and sold to an unnamed US customer (PV Tech). {#d2}
- In December 2024, Hanwha Qcells announced a 28.6% two-terminal tandem cell in M10 format, certified by Fraunhofer CalLab. On 16 July 2026 it announced that tandem modules from its German pilot line had passed IEC 61215 and UL 61215 certification from TÜV Rheinland. This is a basic reliability threshold for modules, not a twenty-five-year lifetime (pv magazine). {#d3}

### Claims and plans by particular parties {#h.claim .sub3}

- In June 2026, Oxford PV said its current product has an efficiency of about 25% and a design life of ten years, and plans a 26% product in 2026 and a 27% product with a longer life in 2027 (pv magazine, 18 June 2026). The ten-year life itself illustrates the arithmetic in this chapter's model: perovskite tandems have not yet shown they can last twenty or thirty years as silicon does. {#c1}
- Hanwha Qcells has not published a date for mass production of tandem modules. Korean media reported in 2025 that the target was the first half of 2027, but I saw only a search summary and found no first-hand statement from the company. {#c2}
- Public data on the long-term outdoor degradation of perovskites is scarce. I did not find degradation rates from 2024–2026 for perovskite or tandem modules that had operated outdoors for several years, nor did I verify reports that several Chinese manufacturers had passed IEC 61215 certification for perovskite modules. Until such data exist, "tandems will replace crystalline silicon" remains an assertion, not a fact. {#c3}

## Closing: when you see solar news, ask three questions {#ch8}

::: strings
toc: Closing: three questions
:::

{.qs}
- **Is it about cells, modules, or plants?** A laboratory cell record, the efficiency of a production module and the output of a plant are separated by the layers of losses in Chapter 4, and they often differ by five or six percentage points (Chapters 2 and 4). {#q1}
- **How far is it from the physical ceiling?** The ceiling for single-junction silicon is 29.4%, and the record is 28.1%. Beyond that, the only route is tandems (Chapters 3 and 6). {#q2}
- **How much does it generate in a year, and how long does it last?** A kilowatt of modules produces between 900 and 1,800 kWh a year, depending on latitude and weather. The efficiency of a new material has to be calculated together with its lifetime (Chapters 5 and 7). {#q3}

In one sentence: a silicon wafer turns sunlight into electricity because the band gap "slices" the energy of photons into discrete portions, and the pn junction separates electrons from holes. There is only one band gap, so a single-junction cell reaches at most about 30 per cent. The way forward is either to stack cells, or to make each kilowatt-hour cheaper. {#sum .sum}

::: footer
**Sources.** W. Shockley and H. J. Queisser, "Detailed Balance Limit of Efficiency of p-n Junction Solar Cells," *Journal of Applied Physics* 32, 510 (1961). P. Würfel and U. Würfel, *Physics of Solar Cells* (3rd ed., Wiley-VCH, 2016): band gap and absorption, detailed balance, the diode equation, tandems. S. Rühle, "Tabulated values of the Shockley–Queisser limit for single junction solar cells," *Solar Energy* 130 (2016). A. Richter, M. Hermle and S. W. Glunz, "Reassessment of the Limiting Efficiency for Crystalline Silicon Solar Cells," *IEEE Journal of Photovoltaics* 3(4) (2013); T. Niewelt et al., *Solar Energy Materials and Solar Cells* 235 (2022). J. A. Duffie and W. A. Beckman, *Solar Engineering of Thermal Processes* (4th ed., Wiley, 2013): solar position, declination, extraterrestrial irradiance. A. B. Meinel and M. P. Meinel, *Applied Solar Energy* (1976): clear-sky transmittance formula. F. Kasten and A. T. Young, "Revised optical air mass tables and approximation formula," *Applied Optics* 28 (1989). A. Kojima et al., *Journal of the American Chemical Society* 131 (2009): the first perovskite cell. NLR (formerly NREL), Best Research-Cell Efficiency Chart and its data table (updated 14 August 2026). M. A. Green et al., *Solar cell efficiency tables* (Version 68, 2026). Fraunhofer ISE, *Photovoltaics Report* (1 December 2026). IRENA, *Renewable Power Generation Costs in 2024* (2025). IEA-PVPS, *Snapshot of Global PV Markets 2026*. pv magazine and PV Tech reports on LONGi, Oxford PV and Hanwha Qcells (2024–2026). For item-by-item sources and what was not verified, see BRIEF.md in this page's folder.

**Models.** Chapters 1, 3 and 6: sunlight is a 5,772 K blackbody scaled to 1,000 W per square metre; detailed balance uses the Boltzmann approximation, with the cell at 300 K and emitting only from its front face; the top layer of a tandem absorbs all photons above its band gap. Chapter 2: single-diode model, solved explicitly for the junction voltage, including series and shunt resistance. Chapter 4: 60 cells in three bypassed segments, each cell the Chapter 2 model scaled to 244 cm²; reverse breakdown at −18 V; perturb-and-observe step of 0.5 V, starting from 90% of open-circuit voltage. Chapter 5: common approximations for declination and orbital eccentricity, Kasten–Young air mass, Meinel transmittance, diffuse light taken as one-tenth of direct light, ground albedo 0.2, one point every three days and every ten minutes, Simpson integration. Chapter 7: annual degradation at a fixed rate. All parameters are chosen for the models. This essay was written by Claude (Anthropic's AI).
:::
