---
lang: en
title: How a Heat Pump Moves Heat · A Hands-on Essay
desc: How can one unit of electricity deliver three or four units of heat without breaking energy conservation? Starting from the heat a liquid takes to evaporate: why a refrigerant boils at tens of degrees below zero at low pressure, how compression, condensation, throttling and evaporation make one loop, why the coefficient of performance has a Carnot ceiling, why heat is harder to move when it is colder outside, how much heat a house loses in a year, whether a heat pump or a gas boiler costs less to run, and the refrigerant's own climate bill; seven hands-on models, ending at the frontier of cold-climate field data, industrial high-temperature heat pumps and using a house as a battery.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.c: {v} °C
u.k: {v} K
u.bar: {v} bar
u.kjkg: {v} kJ/kg
u.kw: {v} kW
u.kwh: {v} kWh
u.wk: {v} W/K
u.pct: {v}%
u.x: {v} times
u.h: {v} h
u.yuan: RMB {v}
u.yuankwh: RMB {v} per kWh
u.kgco2: {v} kg
u.kgco2y: {v} kg per year
u.tco2: {v} t
u.m2: {v} m²
u.dd: {v} degree-days
u.yuanm3: RMB {v} per m³
u.pyr: {v}% per year
u.grid: {v} kg/kWh
u.dash: —
ui.old: old house
ui.code: code-compliant
ui.passive: passive house
ui.std: standard unit
ui.cc: cold-climate unit
ui.light: light
ui.medium: medium
ui.heavy: heavy
ui.r410a: R-410A
ui.r32: R-32
ui.r290: R-290 (propane)
ui.r22: R-22
:::

# How a Heat Pump Moves Heat {#hero}

::: strings
kicker: Technology · the machine at home · a long essay you can work through hands-on
:::

An electric heater uses one kWh of electricity and gives back at most one kWh of heat.<br>A heat pump uses one kWh of electricity and delivers three or four kWh of heat. Where do the extra few kWh come from? {.sub}

In winter, an electric heater takes in 1 kW of electricity and puts out 1 kW of heat, not a watt more: that is conservation of energy. But the outdoor unit of an air conditioner hanging on the wall eats the same 1 kW of electricity and can push 3 kW, even 4 kW, of heat into the room. A refrigerator is stranger still: it makes the inside cold while its back is hot, and it gives off more heat than the electricity it consumes. **How can one kWh of electricity deliver three or four kWh of heat without breaking conservation of energy?** The answer: a heat pump does not *make* heat, it *moves* it, carrying heat that is already in the outdoor air into a warmer room. Chapter 1 introduces the carrier: a liquid that boils at tens of degrees below zero. Chapter 2 links compression, condensation, throttling and evaporation into one loop. Chapter 3 works out how much heat one kWh can move at most, and how far real machines fall short of that ceiling. Chapter 4 looks at why moving heat gets harder as it gets colder outside. Chapter 5 works out how much heat a house loses in a year, and whether a heat pump or a gas boiler is cheaper to run. Chapter 6 works out the refrigerant's own greenhouse bill. Chapter 7 is the frontier: measured performance in cold climates, high-temperature industrial heat pumps, and using a house as a heat battery. {.lead}

This essay was written by AI. Every model is a toy scale model: the refrigerant's properties are replaced by two or three approximate formulas instead of a full property table, the house is a box, prices are only examples, and the numbers are computed by the code on the page; sources for constants and facts are at the end of the page. Each chapter ends with a paragraph saying what its model leaves out. Electricity and gas prices are used only to demonstrate the arithmetic, not as purchase advice. {.note}

## Evaporation absorbs heat, condensation releases it {#ch1}

::: strings
toc: Evaporation absorbs heat, condensation releases it
:::

Turning a liquid into a gas takes in a large amount of heat, and turning the gas back into a liquid gives that heat up again; the temperature at which a liquid boils depends on pressure. A heat pump uses pressure control to make the same liquid boil in the cold place and condense in the warm place. {.law}

You come out of a swimming pool and the wind makes you shiver. The water on your skin is evaporating, and evaporation takes heat, which it draws from your skin. Turning one kilogram of water at 100 °C into steam at 100 °C takes in 2,257 kJ, while heating one kilogram of liquid water by one degree takes only 4.18 kJ: turning the same kilogram into gas takes {=ch1.ratio} times as much heat as warming it by one degree. Heat that changes the state without changing the temperature is called **latent heat**. When a soap bubble freezes, the heat released as ice forms is this same kind of heat, and it decides how fast the ice crystals grow (see [[frozen-bubble#step0|Frozen Soap Bubbles · Ice in a Thin Film, step 0]]).

Why is latent heat so large? In a liquid the molecules sit close together and pull on each other through intermolecular forces: dispersion and dipole forces, and in water also hydrogen bonds (see [[why-atoms-stick-together#ch7|Why Atoms Stick Together, chapter 7]]). Turning into a gas means pulling each molecule away from its neighbours, and that "demolition fee" is the latent heat. Temperature is only how violently the molecules jiggle (see [[particles-states#step1|Particles & States · Temperature Is How Wildly They Move, step 1]]); the energy spent pulling them apart does not make them move faster, so the temperature stays the same.

::: diagram dg-move keys=dg.move
cap: Figure 1. The skeleton of a heat pump: a liquid boils on the cold side (the evaporator), absorbing heat there; the gas it becomes is compressed to high pressure by the compressor and sent to the hot side (the condenser), where it condenses and releases heat. In a refrigerator the cold side is the food compartment; in air conditioning on cooling it is the room; in winter heating it is the outdoor air. Schematic, not to scale.
aria: Schematic: on the left is the cold side, where the liquid boils and absorbs heat; on the right is the hot side, where the gas condenses and releases heat; in the middle is the compressor, which does work using electricity
cold: cold side
hot: hot side
boil: boils, takes heat
cond: condenses, heat out
comp: compressor
elec: electricity
qin: heat taken in
qout: heat released
:::

Evaporating is not enough. A swimming pool's water evaporates and is gone; to keep moving heat, the vapour has to turn back into liquid and then evaporate again. This step depends on another fact: **the boiling point of a liquid changes with pressure**. On a high plateau water boils below 90 °C; in a pressure cooker it has to reach 120 °C before it boils. The vapour molecules above the liquid keep striking its surface (pressure is the average force of these impacts per unit area; see [[pressure#step0|Pressure, step 0]] and [[kinetic-theory#step0|The Microscopic Picture of Gas Pressure · A Ledger of Wall Hits, step 0]]); the harder the outside pressure presses, the more vigorously the liquid's molecules must move to break free.

The liquid inside a heat pump is called a **refrigerant**. Household heat pumps increasingly use propane, designated R-290. At one atmosphere it boils at about −42 °C: poured on your hand, it boils at once and can frostbite you. Sealed in a pipe at {=ch1.p0} bar, its boiling point rises to 0 °C; compressed to {=ch1.p40} bar, its boiling point rises to 40 °C. So here is the trick: in the outdoor coil, keep it at low pressure, and it boils below 0 °C, drawing heat from the winter air; in the indoor coil, keep it at high pressure, and it condenses at 40 °C, handing its heat to the radiator water or the room air.

::: lab ch1-model
model.title: Pressure sets the boiling point: the same liquid has a different boiling point at each pressure
model.how: Drag the pressure. The blue line is the boiling curve of water; the gold line is that of propane (R-290); the horizontal dashed line is the pressure you choose, and the two dots are the boiling points at that pressure.
ctl.p: Pressure
cv.aria: Two curves of saturation pressure against temperature for water and propane; the vertical axis is logarithmic, and a horizontal dashed line marks the chosen pressure
cv.x: Temperature (°C)
cv.y: Pressure (bar, log scale)
cv.water: Water
cv.r290: Propane R-290
read.tw: Water boils at this pressure at
read.tp: Propane boils at
read.l: Latent heat of propane
read.k: Equal to heating one kilogram of water by
say.low: Pressure {p}: propane boils at {tp}, so the winter air outside is warmer than it and it can draw heat from the air. This side is the heat pump's outdoor unit.
say.mid: Pressure {p}: propane boils at {tp}; water would have to reach {tw}.
say.high: Pressure {p}: propane has to reach {tp} to boil; here it condenses, and the heat it releases is enough to heat the radiator water to 30–40 °C. This side is the indoor condenser.
:::

At 0 °C, one kilogram of propane absorbs {=ch1.L0} kJ when it evaporates, equivalent to heating one kilogram of water by {=ch1.K0} degrees. Pull the pressure down to near 1 bar, and propane boils at {=ch1.atm} °C while water would have to reach 100 °C; at 0.5 bar water boils at {=ch1.w05} °C, which is what happens on a high plateau. The two lines have the same shape, both rising as pressure rises, but propane's intermolecular forces are much weaker, so its whole line sits more than a hundred degrees further toward low temperatures. Choosing a refrigerant starts with where its line falls: the pressure on the cold side must not be too low (below one atmosphere, outside air leaks in), and the pressure on the hot side must not be too high (the pipes and compressor have to withstand it).

This model draws the boiling curve with the Clausius–Clapeyron equation, assumes that latent heat does not change with temperature, and fixes its parameters from only two points in measured tables; between −30 °C and 60 °C it differs from the propane property tables of the US National Institute of Standards and Technology (NIST) by less than 2%. Propane's latent heat uses the Watson empirical formula, which shrinks as the temperature approaches the critical temperature of 96.7 °C. {.take}

## Compression, condensation, throttling, evaporation: one full turn {#ch2}

::: strings
toc: One full turn: the vapour-compression cycle
:::

The compressor squeezes low-pressure gas into hot high-pressure gas, the condenser lets it condense and release heat, the expansion valve drops the liquid's pressure and temperature, and the evaporator lets it boil and absorb heat before it returns to the compressor. These four steps form a loop; each turn, the refrigerant carries a portion of heat away from the cold side and hands it over on the hot side, together with the work the compressor has done. {.law}

Refrigerators, air conditioners and heat pumps all use this one cycle, called the **vapour-compression cycle**: four components joined into a closed circuit.

::: diagram dg-loop keys=dg.loop
cap: Figure 2. The four components and four state points of the vapour-compression cycle (schematic). 1→2: the compressor squeezes low-pressure vapour into hot high-pressure vapour. 2→3: in the condenser the vapour first cools and then condenses, releasing heat. 3→4: the expansion valve drops the high-pressure liquid suddenly; part of it flashes into vapour and the temperature falls sharply. 4→1: in the evaporator the remaining liquid boils, absorbing heat. In winter heating, the condenser is indoors and the evaporator outdoors; in summer cooling, a four-way valve reverses the direction.
aria: Schematic: four components form a ring; the condenser is at the top, the compressor on the right, the evaporator at the bottom and the expansion valve on the left; arrows show the flow of refrigerant and the four state points
comp: compressor
cond: condenser (hot side)
valve: expansion valve
evap: evaporator (cold side)
p1: 1 low-pressure gas
p2: 2 hot gas
p3: 3 high-pressure liquid
p4: 4 mixture
qh: releases heat qₕ
qc: absorbs heat q꜀
w: electricity → work w
hi: high pressure
lo: low pressure
:::

Engineers draw this cycle on a **pressure–enthalpy diagram** (p–h diagram). Enthalpy is the energy each kilogram of refrigerant carries (strictly, internal energy plus pressure times volume, which in steady flow is the figure to record in the ledger). The diagram has a "dome": the left boundary is the state that is entirely liquid, the right boundary is entirely gas, and inside the dome is a liquid-vapour mixture. Boiling and condensation both move along a horizontal line inside the dome: pressure and temperature stay put while enthalpy changes, and the stretch of change is the latent heat.

The first law of thermodynamics is a simple ledger here: in steady running, when each kilogram of refrigerant enters and leaves a component, the change in enthalpy equals the heat it absorbs or releases there, or the work it receives (see [[thermodynamics#step1|Thermodynamics · Track Energy Through a Gas, step 1]]). So on the p–h diagram, the heat absorbed in the evaporator, the work done by the compressor and the heat released in the condenser are all lengths along the horizontal axis that can be read directly.

::: lab ch2-model
model.title: Turning the loop yourself: running a heat pump on the pressure–enthalpy diagram
model.how: Drag the evaporating temperature (the temperature at which it boils in the outdoor coil) and the condensing temperature (the temperature at which it releases heat indoors), then drag the compressor efficiency. The grey dome is the liquid-vapour region of propane; the gold quadrilateral is this loop. The three bars below show lengths: cyan is the heat absorbed in the evaporator, red is the compressor's work, and the two together make the heat released in the condenser.
ctl.te: Evaporating temperature
ctl.tc: Condensing temperature
ctl.eta: Compressor isentropic efficiency
cv.aria: Pressure–enthalpy diagram: the grey dome is the liquid-vapour region of propane; the gold quadrilateral marks the four state points of the vapour-compression cycle; the horizontal bars below show heat absorbed, work done and heat released
cv.x: Specific enthalpy h (kJ/kg)
cv.y: Pressure (bar, log scale)
cv.liq: liquid
cv.vap: vapour
cv.mix: liquid-vapour mix
cv.qe: heat absorbed
cv.w: work
read.p: Low / high pressure
read.ratio: Compression ratio
read.qe: Heat absorbed per kg
read.w: Work per kg
read.qc: Heat released per kg
read.cop: Heating COP
read.t2: Discharge temperature
say.ok: Evaporating {te}, condensing {tc}: compression ratio {r}, heat absorbed {qe} per kg, compressor work {w}, heat released {qc}. One unit of electricity yields <em>{cop}</em> units of heat.
say.hard: Evaporating {te}, condensing {tc}: the two ends differ by {dt}, the compression ratio reaches {r}, the work grows, and one unit of electricity yields only <em>{cop}</em> units of heat; the discharge temperature is {t2}, and the compressor's lubricating oil starts to suffer.
say.bad: The two ends differ by only {dt}: one unit of electricity yields <em>{cop}</em> units of heat, but there is almost no temperature difference across the coils to use, so the heat exchangers must be made very large before heat can flow through them.
:::

The default loop runs evaporating at 0 °C and condensing at 40 °C, roughly what happens when the outside is 7–8 °C and the heat pump supplies underfloor heating. Low pressure {=ch2.pe} bar, high pressure {=ch2.pc} bar, compression ratio {=ch2.ratio}. Each kilogram of propane absorbs {=ch2.qe} kJ in the evaporator, the compressor does {=ch2.w} kJ of work, and the condenser releases {=ch2.qc} kJ, exactly the sum of the first two. Divide the heat released by the work done, {=ch2.cop}: this is the heating **coefficient of performance** (COP), an energy efficiency ratio. When used for cooling, what is useful is the heat taken in, so the COP is {=ch2.copC}, exactly 1 less than for heating, because the work itself also becomes heat, which in cooling mode is dumped outdoors.

Look closely at the expansion valve. High-pressure liquid passes through a narrow gap, the pressure drops sharply, and part of the liquid boils on the spot, using its own latent heat to cool the rest down to the evaporating temperature. It does no work and exchanges no heat with the surroundings, so the enthalpy stays the same and on the diagram it is a vertical line. The cost: {=ch2.x4}% of what enters the evaporator is already vapour, and that part can no longer absorb heat. This vertical line is energy wasted in the loop; large chillers recover some of it with an expander or an economiser.

Compressor efficiency is visible too. An ideal compression with no friction and no leaks, called isentropic compression, would need only {=ch2.wIs} kJ, and the COP would be {=ch2.copIs}. A real scroll or rotary compressor has an isentropic efficiency of 60–70%; the extra work becomes extra temperature rise in the gas, so the discharge temperature climbs from {=ch2.t2s} °C to {=ch2.t2} °C. Pull the evaporating temperature down to −10 °C and the condensing temperature up to 50 °C, and the compression ratio becomes {=ch2.ratio2}, with the COP falling to {=ch2.cop2}.

This model treats the evaporator outlet as saturated vapour and the condenser outlet as saturated liquid, with no superheat and no subcooling; the specific heats of liquid and of superheated vapour are taken as constants; there is no pressure drop in the pipes, and the electricity for fans and pumps is not counted. A real p–h diagram needs a full equation of state; the dome shape here is an approximation, within a few percent of the property tables between −30 °C and 60 °C. {.take}

## Moving heat beats making it: COP and its ceiling {#ch3}

::: strings
toc: COP and the Carnot ceiling
:::

Heat delivered by a heat pump = the electricity it consumes + the heat it draws from the cold side; energy is conserved. The second law of thermodynamics sets a ceiling on moving heat: between the outdoor temperature T꜀ and the delivery temperature Tₕ (both in kelvin), one unit of work delivers at most Tₕ/(Tₕ − T꜀) units of heat. The closer the two temperatures, the higher the ceiling. {.law}

Let us finish answering the question at the start. A COP of 4 means: one kWh of electricity enters the compressor, three kWh of heat are moved from the outdoor air, and together four kWh are delivered into the house. An electric heater has a COP of 1: it simply turns electricity into heat (for the difference between power and energy see [[power-converters#step0|Buck & Boost · Follow the Energy, step 0]]). A gas boiler turns the chemical energy of fuel into heat, and the best condensing boilers reach only a little over 90%. The extra part of a heat pump's output is not created from nothing: at 0 °C the outdoor air is still 273 K above absolute zero, so it holds a great deal of heat, but its temperature is too low for that heat to flow into a 20 °C room by itself.

::: diagram dg-ledger keys=dg.ledger
cap: Figure 3. The energy ledger of a heat pump with a COP of 4: one unit of electricity, plus three units of heat moved from the outdoor air, equals four units of heat delivered into the house. The entropy ledger must balance too: the heat removed from outdoors carries away entropy Q꜀/T꜀, and the heat delivered indoors brings in entropy Qₕ/Tₕ, which cannot be smaller than the former. Schematic.
aria: Schematic: the outdoor air on the left supplies 3 units of heat, the electricity grid above supplies 1 unit of electricity, and the room on the right receives 4 units of heat
out: outdoor air
in: indoors (warm)
e: 1 unit of electricity
q3: 3 units of heat
q4: 4 units of heat
hp: heat pump
ent: entropy: Qₕ/Tₕ ≥ Q꜀/T꜀
:::

Why can the COP not be 100? Because heat by itself only flows from hot to cold. Moving it the other way is like pumping water uphill: it needs work. The height of the ceiling can be worked out with the entropy ledger, which was explained in [[which-way-reactions-go#ch1|Which Way a Reaction Goes, and How Far, chapter 1]]; what "entropy" counts is explained in [[which-way-reactions-go#ch2|chapter 2 of the same essay]]. The heat pump returns to its original state after each turn, so its own entropy does not change; the outdoors loses heat Q꜀, so its entropy drops by Q꜀/T꜀; the house gains Qₕ, so its entropy rises by Qₕ/Tₕ. The total entropy must not decrease, so Qₕ/Tₕ ≥ Q꜀/T꜀. Adding energy conservation, Qₕ = Q꜀ + W, and eliminating Q꜀ gives:

COP = Qₕ / W ≤ Tₕ / (Tₕ − T꜀) {#eq .eq}

This is the coefficient of performance of a Carnot cycle run in reverse (see [[carnot-cycle#step5|The Carnot Cycle · The Ceiling on Heat-Engine Efficiency, step 5]]); run forward, the same cycle gives the efficiency ceiling of a heat engine, 1 − T꜀/Tₕ ([[carnot-cycle#step4|same lesson, step 4]]). The two formulas are two sides of one inequality: a heat engine takes work out of a temperature difference, while a heat pump spends work to create one.

::: lab ch3-model
model.title: Outdoor and flow temperatures decide how much heat one kWh can move
model.how: Drag the outdoor temperature and the flow temperature (underfloor heating is about 35 °C; old radiators need 55 °C or more). The grey line is the Carnot ceiling; the cyan line is the idealised propane heat pump of chapter 2 (with a few degrees of temperature difference across each coil); the gold line is the average performance of real air-source heat pumps, fitted to manufacturers' data. Where the temperature difference exceeds 60 degrees, the line is drawn dashed, because it is only extrapolation there.
ctl.tout: Outdoor temperature
ctl.tflow: Flow temperature
cv.aria: Three curves of heating COP against outdoor temperature: the Carnot ceiling, the idealised cycle and the fit to real machines, with the current outdoor temperature marked
cv.x: Outdoor temperature (°C)
cv.y: Heating COP
cv.carnot: Carnot ceiling
cv.cycle: idealised cycle
cv.real: real machines (fit)
read.carnot: Carnot ceiling
read.cycle: idealised cycle
read.real: real machines
read.eta: Real ÷ Carnot
say.ok: Outdoor {to}, flow {tf}: Carnot ceiling {c}; a real machine reaches about <em>{r}</em>, which is {e} of the ceiling. The gap comes from the temperature differences across the coils, losses in the compressor, and the electricity for fans and pumps.
say.out: Outdoor {to}, flow {tf}: a temperature difference of {dt}, which is beyond normal operating conditions; the gold line is only an extrapolation, so read it as a trend.
:::

Outdoors at 7 °C with 35 °C flow (underfloor heating): Carnot ceiling {=ch3.c735}, idealised cycle {=ch3.y735}, real-machine average {=ch3.r735}. At the same 7 °C, with 55 °C for old radiators, the real value drops to {=ch3.r755}; at −7 °C outdoors with 55 °C flow, only {=ch3.rm755} is left. A real machine reaches roughly 40% of the Carnot ceiling: the coils need temperature differences for heat to flow, so the compressor actually has to span a larger gap than the one between outdoors and the flow; and the compressor, motor, fans, pumps and defrosting each take a bit off.

The most practical conclusion of this chapter: **lowering the flow temperature beats everything else.** For the same house, by enlarging the radiators or switching to underfloor heating, dropping the flow temperature from 55 °C to 35 °C saves {=ch3.save}% of the electricity for the same heat, according to the gold line. What flow temperature you need depends on how fast the house leaks heat; that is chapter 5.

Cooling is the same thing with the useful side switched: an air conditioner's COP is the heat removed divided by the electricity, and its ceiling is T꜀/(Tₕ − T꜀). Data centres are among the largest "refrigerators" in the world: the chip power and temperature walls (see [[how-power-reaches-the-cpu#ch9|How Power Reaches the CPU, chapter 9]]) ultimately require the cooling system to carry heat out of the building; the losses saved by delivering power at 800 V DC instead of 48 V ([[how-power-reaches-the-cpu#ch10|same essay, chapter 10]]) must also be counted alongside the part that cooling consumes. Liquid cooling lets the coolant reach 30–40 °C, which shrinks the temperature gap the chiller has to span, and often the compressor is switched off altogether, with outdoor air doing the heat rejection directly.

The gold line is a quadratic fit by Ruhnau, Hirth and Praktiknjo (2019) to manufacturers' data: COP = 6.08 − 0.09ΔT + 0.0005ΔT², where ΔT is the flow temperature minus the outdoor temperature (the fit by Staffell et al. (2012) is similar). It represents an average fixed-speed machine under rated conditions, without defrosting or start-stop losses; different models can differ by 20–30%, and at very large or very small temperature differences it is only extrapolation. The cyan line uses the chapter 2 model, with the evaporator 6 degrees below the outdoor temperature, the condenser 5 degrees above the flow temperature, and compressor isentropic efficiency 0.7. {.take}

## Moving heat gets harder as it gets colder outside {#ch4}

::: strings
toc: Moving heat gets harder as it gets colder outside
:::

The colder it is outside, the more heat a house needs, while the heat pump can deliver less and less, and each unit of electricity moves less heat. The two lines cross at some temperature, called the balance point; colder than that, a backup heat source such as electric resistance heating must make up the difference. The job of a cold-climate unit is to push that balance point lower. {.law}

An air-source heat pump rated at 8 kW: the "8 kW" is measured at 7 °C outdoors. As it gets colder outside, the evaporating temperature falls with it, the propane pressure in the evaporator drops and the vapour gets thinner: each compressor turn draws in less refrigerant mass, and so moves less heat. At the same time the line from chapter 3 slopes down: the bigger the temperature difference, the lower the COP. The house's demand moves in the opposite direction: the colder it is outside, the faster it leaks heat.

::: lab ch4-model
model.title: Balance point: is the heat pump enough?
model.how: Drag the outdoor temperature, or switch the unit type. The red line is the heat a house needs (designed to need 8 kW at −15 °C); the blue line is the most a standard unit can deliver; the gold line is that of a cold-climate unit; both units are rated 8 kW at 7 °C. The part the heat pump cannot cover is supplied by electric resistance heating.
ctl.t: Outdoor temperature
ctl.kind: Unit type
cv.aria: Curves of a house's heat demand and the maximum heating output of two heat pumps against outdoor temperature, marking the two balance points and the current temperature
cv.x: Outdoor temperature (°C)
cv.y: kW
cv.need: heat the house needs
cv.std: standard unit
cv.cc: cold-climate unit
cv.bal: balance point
read.need: House needs
read.hp: Heat pump gives
read.backup: Electric heating covers
read.eff: Combined COP
say.ok: Outdoor {t}: the house needs {d}; the heat pump alone is enough, the compressor runs at reduced speed, COP {c}.
say.backup: Outdoor {t}: the house needs {d}; the heat pump gives at most {hp}, the remaining {b} is covered by electric heating, and the combined COP falls to <em>{e}</em>.
say.off: Outdoor {t}: below this machine's operating limit, the compressor stops and all {d} comes from electric heating; COP is 1.
:::

In this model the balance point of the standard unit is {=ch4.balS} °C, and that of the cold-climate unit {=ch4.balC} °C. At the −15 °C design condition the house needs {=ch4.d15} kW; the standard unit can only deliver {=ch4.capS15} kW, with a combined COP of {=ch4.effS15}; the cold-climate unit delivers {=ch4.capC15} kW, with a combined COP of {=ch4.effC15}. At −20 °C the two combined COPs are {=ch4.effS20} and {=ch4.effC20}. Even on the coldest days, a heat pump is no worse than an electric heater: at worst it is equal to one.

Cold-climate units rely on several things: vapour injection (feeding a stream of gas from the intermediate pressure into the compressor, like two-stage compression), an inverter compressor that spins faster on cold days, and larger outdoor coils. The other nuisance is **frost**. The outdoor coil is several degrees colder than the air, and the moisture in the air most readily frosts on that coil near 0 °C; the frost blocks the fins and the heat cannot get through. Every so often the machine has to reverse the cycle and use indoor heat to melt the frost, and for those few minutes it takes heat instead of supplying it.

::: diagram dg-frost keys=dg.frost
cap: Figure 4. Frost and defrosting (schematic). Around 0 °C, when the air is humid, frost forms most readily on a coil a few degrees colder than the air. During defrosting the four-way valve reverses the cycle: hot gas flows into the outdoor coil and melts the frost, while the indoor coil temporarily becomes the evaporator and takes heat from the room.
aria: Schematic: on the left, normal heating with frost on the outdoor coil; on the right, defrosting, with the four-way valve reversed and hot gas flowing into the outdoor coil
heat: heating
frost: coil frosted
defrost: defrost: run in reverse
hot: hot gas
valve: four-way valve
air: humid cold air
:::

Starting and stopping the heat pump is also a control problem. Old fixed-speed machines can only be on or off, switching according to the thermostat's limits: on when the room drops to 19.5 °C, off when it rises to 20.5 °C. The dead band in the middle prevents frequent starts and stops, the same reason a phone keeps hysteresis when it switches between two base stations (see [[inside-a-phone#handover|Ten Ideas Inside One Phone, handover]]). An inverter machine sets its speed from the difference between room and setpoint: a continuous feedback loop (see [[inverted-pendulum#step2|Feedback & Control · Why the Two-Wheeled Bot Never Falls, step 2]]), commonly a PID controller ([[pid-control#step1|Feedback Control · See the Error, Then Act, step 1]]). The benefit of inverters is not only smoothness: at lower compressor speed the temperature difference across the coils shrinks, so the COP is higher. This is the opposite of a CPU: lowering a chip's frequency and voltage saves power, and sometimes "sprint and then sleep" is cheaper ([[how-power-reaches-the-cpu#ch7|How Power Reaches the CPU, chapter 7]]); but a heat pump is almost always cheapest running slowly and continuously, because its losses come mainly from temperature differences, not from standby.

The two heating-output curves in this model are straight lines picked to match the rough shapes of manufacturers' sample data: the standard unit loses 2.5% of its rated output for every degree of cooling and stops at −20 °C; the cold-climate unit loses 0.6% per degree and stops at −30 °C. COP uses the fit from chapter 3, with the flow fixed at 45 °C; defrosting is not calculated. The house's demand rises linearly from 16 °C (with the room at 20 °C, heat from people and appliances covers the first 4 degrees). {.take}

## How much heat a house loses {#ch5}

::: strings
toc: How much heat a house loses
:::

The rate at which a house loses heat equals the heat transfer coefficient of each part multiplied by its area, plus air leakage, combined into one number UA (watts per kelvin). The heat needed over a year is roughly UA multiplied by the heating degree-days; the maximum power to design for is UA multiplied by the largest indoor–outdoor temperature difference. {.law}

How big a heat pump to buy, and how much it costs to run in a year, depends first on how much heat the house leaks. Heat flows out through walls, roof, floor and windows; the rate for each part is proportional to its area and temperature difference, and the proportionality constant is the heat transfer coefficient U, in watts per square metre per kelvin. An old solid brick wall has a U of about 1.5; an outer wall built to today's northern energy-efficiency standards is about 0.45; a passive-house wall has to reach 0.15 or below. Windows are always the weakest link. In addition, cold air enters through door and window gaps while warm air escapes; this is air leakage: replacing one house-volume of air each hour carries away 0.34 Wh of heat per cubic metre per kelvin.

::: diagram dg-house keys=dg.house
cap: Figure 5. Where a house's heat leaks (schematic). The heat leaking through each part = U × area × indoor–outdoor temperature difference; air leakage = 0.34 × air changes per hour × house volume × temperature difference. Add these up and divide by the temperature difference to get UA.
aria: Schematic: a cross-section of a two-storey house, with arrows pointing outward from the walls, roof, floor, windows and door gaps, marking the five routes of heat loss
wall: wall
roof: roof
floor: floor
win: window
air: air leakage
in: indoors 20 °C
out: outdoors
:::

The annual heat need is measured in "heating degree-days". Each day, the number of degrees by which that day's mean outdoor temperature falls below 18 °C is recorded as degree-days, and these are summed over a whole heating season. Beijing is about 2,700 degree-days, Harbin about 5,000, and Shanghai about 1,500. Annual heat = UA × degree-days × 24 hours.

::: lab ch5-model
model.title: How much heat a house needs in a year, and what a heat pump and a gas boiler each cost
model.how: Choose a house type, drag the floor area and heating degree-days, then drag the electricity price, the gas price and the heat pump's annual average COP (seasonal performance factor). The bar at top shows where the house's heat leaks; the two bars below show a year's heating bill. The gas boiler efficiency is taken as 90%, and one cubic metre of natural gas is taken as 10 kWh of heat.
ctl.level: House
ctl.area: Floor area
ctl.hdd: Heating degree-days
ctl.elec: Electricity price
ctl.gas: Natural gas price
ctl.scop: Heat pump annual average COP
cv.aria: Two groups of horizontal bars: the top shows the five parts through which the house leaks heat; the bottom shows a year's heating cost for a gas boiler and a heat pump
cv.loss: Where heat leaks (W/K)
cv.cost: Annual heating cost
cv.wall: wall
cv.roof: roof
cv.floor: floor
cv.win: window
cv.air: air leakage
cv.gas: gas boiler
cv.hp: heat pump
read.ua: Heat loss coefficient UA
read.design: Power needed at −12 °C
read.annual: Heat needed in a year
read.gas: Gas boiler, one year
read.hp: Heat pump, one year
read.be: The heat pump is cheaper below this electricity price
say.hp: This house needs {q} in a year; the heat pump saves <em>{s}</em> a year compared with the gas boiler. As long as the electricity price is below {be}, the heat pump is cheaper.
say.gas: This house needs {q} in a year; at these prices the gas boiler is cheaper by <em>{s}</em> a year. The electricity price must fall below {be} before the heat pump pays off.
:::

The default is a 100 m², two-storey house built to energy-efficiency standards, in Beijing: UA about {=ch5.ua} W/K, needs {=ch5.design} kW at −12 °C, and needs {=ch5.annual} kWh of heat a year, which is {=ch5.perM2} kWh per square metre. An old house of the same size would need {=ch5.old} kWh ({=ch5.oldM2} per square metre); a passive house needs only {=ch5.passive} kWh ({=ch5.passiveM2} per square metre). In the code-compliant house, air leakage accounts for {=ch5.airShare}% and windows for {=ch5.winShare}%: once the walls are done, what is left is the windows and the gaps.

The money side is simple. The gas boiler burns {=ch5.gasM3} cubic metres of natural gas a year; at RMB 2.6 per cubic metre that is RMB {=ch5.gasCost}. A heat pump with an annual average COP of 3 uses {=ch5.hpKwh} kWh of electricity; at RMB 0.5 per kWh that is RMB {=ch5.hpCost}. Which is cheaper depends on just one ratio: how many times dearer a kWh of electricity is than a kWh of heat from gas. The heat pump's annual COP divided by the boiler efficiency gives the largest ratio it can tolerate, here {=ch5.beRatio}; at these prices electricity is only {=ch5.ratio} times as dear as gas, so the heat pump is cheaper. Put another way, the heat pump pays off when electricity is below RMB {=ch5.elecBE} per kWh. In many parts of Europe electricity costs more than three times as much as gas, so the sums are much tighter; chapter 7 gives the actual UK figures for the end of 2026.

Two things are not in this model. First, the less heat a house leaks, the smaller the radiators can be and the lower the flow temperature needed to deliver enough heat, and the higher the heat pump's COP (chapter 3): insulate first, then fit a heat pump, and the two effects add up. Second, a heat pump runs on electricity, whose price changes within a single day, sometimes even going negative; that is chapter 7.

The house in this model is a two-storey box, with windows taking 20% of the floor area. It ignores heat from sunlight and from people and appliances (the degree-days use an 18 °C base, which already roughly subtracts these), and it ignores thermal bridges at floor and wall corners. The degree-day figures for each city are approximate. The annual average COP is a number you drag directly, not one calculated by the earlier models. Prices are examples only. {.take}

## The refrigerant's ledger: ozone and global warming {#ch6}

::: strings
toc: The refrigerant's ledger
:::

A refrigerant has no climate effect as long as it does not leak, but it always leaks a little, and it is often not recovered when the equipment is scrapped. One kilogram of R-410A released to the atmosphere has, over a hundred years, a warming effect equal to more than two tonnes of carbon dioxide. That is why refrigerants have been replaced in generations: first ones that do not harm the ozone layer, then ones that do not strongly absorb infrared. {.law}

The earliest refrigerators used ammonia, sulphur dioxide and methyl chloride, which were toxic; a leak could kill people. From the 1930s they switched to chlorofluorocarbons (CFCs, such as R-12), which were non-toxic and non-flammable and were used for half a century, until it was found that they drifted into the stratosphere and destroyed the ozone layer. The 1987 Montreal Protocol banned them. Their successors were the hydrogen-containing HCFCs (such as R-22, common in air conditioners), followed by HFCs, which contain no chlorine and do not harm the ozone layer (such as R-410A and R-134a).

But HFCs have another problem: they are strong greenhouse gases. Carbon dioxide and water vapour absorb infrared in bands that are already nearly saturated in the atmosphere, so adding a little more CO₂ adds forcing only logarithmically (see [[why-the-planet-warms#ch4|A Little CO₂ · Why the Planet Warms, chapter 4]]). Between 8 and 13 micrometres there is an "atmospheric window", through which most of the ground's infrared would otherwise leak straight into space; the carbon–fluorine bonds of fluorinated molecules absorb right inside this window. Their concentrations in the atmosphere are only tens to a little over a hundred parts per trillion, far from saturation, so each additional molecule adds forcing in a linear increment. That is why one molecule can count as thousands of carbon dioxide molecules. How "a layer that only blocks infrared" warms the ground is explained in [[why-the-planet-warms#ch2|A Little CO₂ · Why the Planet Warms, chapter 2]].

::: diagram dg-window keys=dg.window
cap: Figure 6. The atmospheric window (schematic, not to scale). The absorption bands of carbon dioxide and water vapour (grey) are already nearly saturated in the atmosphere, so infrared from the ground leaks out through the 8–13 μm window. The absorption band of fluorinated refrigerants (red) falls right inside the window, at very low concentrations, so every extra molecule adds forcing.
aria: Schematic: the horizontal axis is wavelength; the grey carbon dioxide and water vapour absorption bands sit on either side, with the atmospheric window in between, and the red absorption band of fluorinated gases falls inside the window
co2: CO₂
h2o: water vapour
win: window, 8–13 μm
hfc: carbon–fluorine bond
wl: wavelength →
earth: infrared from the ground
:::

The measure of this is the **global warming potential** (GWP): the cumulative radiative forcing over one hundred years caused by one kilogram of a gas, as a multiple of the forcing from one kilogram of carbon dioxide. Using the IPCC Fourth Assessment Report values adopted under the Kigali Amendment, R-410A is 2,088, R-32 is 675 and R-134a is 1,430 (the Sixth Assessment Report's newer values are slightly higher: R-410A about 2,260, R-32 771). Propane R-290 is not controlled by the amendment; it breaks down in the atmosphere within days to weeks and its GWP is below 1, though older tables often list 3, which is what this page uses. Carbon dioxide R-744 is 1 by definition.

::: lab ch6-model
model.title: How much of the emission reduction the leaked refrigerant eats up
model.how: Choose a refrigerant, and drag the annual leak rate and the grid emissions per kWh. The three bars below show the yearly CO₂: red is the gas boiler, cyan is the heat pump's electricity, and the gold overlaid on cyan is the leaked refrigerant. The default is the house from chapter 5, with a 2 kg charge, used for 15 years, and 30% leaked at end of life.
ctl.ref: Refrigerant
ctl.leak: Annual leakage
ctl.grid: Grid emissions
cv.aria: Three horizontal bars: the yearly emissions of the gas boiler, the yearly emissions of the heat pump's electricity, and the yearly emissions of the heat pump's electricity plus refrigerant leakage
cv.gas: gas boiler
cv.hp: heat pump electricity
cv.ref: refrigerant leakage
cv.unit: kg CO₂ equivalent per year
read.ref: Refrigerant per year
read.avoid: Emissions avoided per year by switching to a heat pump
read.share: Eaten by leakage
read.net: Net reduction over 15 years
say.small: {name}: leakage amounts to {r} per year, eating only {s} of the reduction.
say.big: {name}: leakage amounts to {r} per year and eats <em>{s}</em> of the reduction. Switching to a refrigerant with a low GWP makes this share almost zero.
say.none: The grid emits {g} per kWh; the heat pump's electricity already emits no less than the gas boiler, so however clean the refrigerant, no reduction is possible.
:::

The default R-410A machine loses {=ch6.lost} kg of refrigerant over 15 years, equivalent to {=ch6.life} kg of carbon dioxide, or {=ch6.perYear} kg per year. With 0.57 kg of CO₂ per kWh (the national grid factor of 0.5703 that China's Ministry of Ecology and Environment set in 2023 for corporate carbon accounting; on the ministry's published basis the 2023 national average had already fallen to about 0.53), this heat pump saves only {=ch6.avoided} kg a year compared with a gas boiler, and leakage eats {=ch6.share}% of that saving. With R-32, leakage eats {=ch6.shareR32}%; with propane, it is {=ch6.perYearR290} kg per year, which is negligible. If the grid emits more than {=ch6.gridBE} kg per kWh, this heat pump is no cleaner than a gas boiler; the cleaner the grid, the bigger the heat pump's advantage. When grid emissions fall to 0.3 kg per kWh, the saving is {=ch6.avoided03} kg a year.

Propane's cost is that it is flammable. So household heat pumps that use propane are mostly built as "monobloc" units: the whole refrigerant circuit is sealed inside the outdoor unit, and only hot water goes indoors; the charge is also capped, and larger machines are more restricted. Carbon dioxide, R-744, is non-flammable and has a GWP of 1, but its critical temperature is only 31 °C, so on the hot side it never condenses; it has to work at more than a hundred atmospheres, which makes it better suited to heating water. Japan's "Eco Cute" water heaters have used it for more than twenty years.

The leak rates and end-of-life losses in this model are examples, and real differences are large: monobloc machines are sealed before they leave the factory and almost never leak, while field-brazed multi-split systems can leak 10% a year. The grid emissions are an annual average; the marginal emissions on a winter evening can be much higher. Gas emissions count only combustion (0.202 kg per kWh), not the methane lost in extraction and transport. {.take}

## Where the frontier is (December 2026): cold-climate field data, industrial high-temperature heat pumps, and houses as batteries {#ch7}

::: strings
toc: Where the frontier is
:::

There is no secret left in how a heat pump works; the frontier lies in three places: how much a heat pump can really deliver on a real winter day at −20 to −30 °C, whether it can also supply industrial steam at over a hundred degrees, and whether hundreds of millions of heat pumps can take orders from the grid, running more when electricity is cheap and resting when it is expensive. {.law}

Take the last of these first. A heat pump runs on electricity, and the electricity price changes within the day (see [[how-electricity-is-priced#ch2|How Electricity Is Priced, chapter 2]]): at midday, when solar output is high, prices in some markets fall to zero or even below, and in the evening, when the sun has set and everyone is cooking, the price is at its highest of the day ([[how-electricity-is-priced#ch6|same essay, chapter 6]]). Storage stations earn money by buying low and selling high ([[how-electricity-is-priced#ch7|same essay, chapter 7]]). A house can itself be a "heat battery": walls, floors and furniture store heat. When electricity is cheap, heat the house a couple of degrees above normal; when it is expensive, switch the heat pump off and let the house cool slowly.

::: lab ch7-model
model.title: Switch the heat pump off: how long can the house hold out?
model.how: The room is first heated to 22 °C, then the heat pump is switched off. Choose the house's insulation and how "heavy" it is, and drag the outdoor temperature and how much cooling you can accept. The curve shows the room temperature falling over time; the dashed line is the lowest temperature you can accept.
ctl.level: Insulation
ctl.mass: House heat capacity
ctl.tout: Outdoor temperature
ctl.drop: Acceptable drop
cv.aria: Curve of room temperature falling over time after the heat pump is switched off; a horizontal dashed line marks the lowest acceptable temperature
cv.x: Hours after switch-off
cv.y: Room temperature (°C)
cv.floor: lowest acceptable temperature
read.tau: Time constant
read.hours: Can hold out for
read.banked: Heat stored
read.elec: Electricity shifted
say.short: Can hold out for only <em>{h}</em>: this house leaks heat fast and stores little, so it cannot ride out a full evening peak.
say.long: Can hold out for <em>{h}</em>: enough to get through the most expensive hours of the evening, shifting {e} of electricity.
:::

For a house built to energy-efficiency standards with medium heat capacity, outdoors at 0 °C, allowing a drop from 22 °C to 20 °C: time constant {=ch7.tau} hours; it can hold out for {=ch7.hours} hours, equivalent to having stored {=ch7.banked} kWh of heat in advance, and shifting {=ch7.elec} kWh of electricity. The same house built heavier can hold out for {=ch7.heavy} hours; an old house only for {=ch7.old} hours; a heavy passive house for {=ch7.passiveHeavy} hours, so it can go almost all night without heating. Insulation does more than save electricity: it also makes the timing of the heat pump's electricity use movable.

Each item below gives its date and source, and falls into one of three groups: facts already established, things built or demonstrated, and claims or plans put forward by one party.

### Established {#h.est .sub3}

- International Energy Agency, *The Future of Heat Pumps* (30 November 2022): in 2021 about one-tenth of the world's building heating was supplied by heat pumps; sales that year grew by almost 15%, with about 1,000 GW installed. The report states that heat pumps are three to five times as efficient as gas boilers, and that worldwide heating emits about 4 billion tonnes of carbon dioxide a year. {#e1}
- The Kigali Amendment to the Montreal Protocol was adopted on 15 October 2016 and entered into force on 1 January 2019; it phases down HFCs on the basis of the GWP values of the IPCC Fourth Assessment Report. Developed countries use 2011–2013 as their baseline: a 10% cut in 2019, 40% in 2024 and 85% in 2036. The first group of developing countries, including China, freezes consumption in 2024, cuts 10% in 2029, 30% in 2035 and 80% in 2045. The amendment entered into force for China on 15 September 2021 (UN depositary notification C.N.184.2021). {#e2}
- The EU's new F-gas regulation, (EU) 2024/573, sets a 2050 end to placing HFCs on the market. According to the European Commission's explanatory page (a summary of Annex IV), monobloc heat pumps of 12 kW and below may no longer use fluorinated refrigerants with a GWP of 150 or more from 2027, and from 2032 may not use fluorinated refrigerants at all (except where safety requires it). Split systems are phased by category: split air-to-water units of 12 kW and below must be under GWP 150 from 2027, split units above 12 kW under GWP 750 from 2029, and small split units must largely stop using fluorinated refrigerants from 2035. I read the Commission's summary, not the original text of Annex IV. {#e3}
- UK Ofgem energy price cap (direct debit, national average): for October–December 2026, electricity is 26.32 pence per kWh and gas 7.97 pence, so electricity is {=ch7.ukRatio} times the price of gas. Using the method of chapter 5, a heat pump's annual COP must exceed {=ch7.ukScop} to beat a gas boiler of 90% efficiency. The cap for January–March 2027 is 32.69 pence for electricity and 10.96 pence for gas. {#e4}

### Built or demonstrated {#h.demo .sub3}

- The UK "Electrification of Heat" demonstration project (run by the Energy Systems Catapult with government funding) installed 742 heat pumps in many types of British homes and metered each one. The interim report gives a median seasonal performance factor of 2.80 for air-source heat pumps, and a median of 2.44 over the coldest days of the year (Energy Systems Catapult, 2023). That is slightly below the UK break-even value of {=ch7.ukScop} worked out above from October–December 2026 prices, and slightly above the break-even at January–March 2027 prices (about {=ch7.ukScop27}): in the UK, whether a heat pump is cheaper or dearer than gas depends on how well it is installed, and on that quarter's prices. {#d1}
- Gibb, Rosenow, Lowes and Hewitt, in *Joule* (September 2023, vol. 7, issue 9), summarise measurements of about 550 heat pumps in several countries: at outdoor temperatures between −10 °C and 5 °C the average COP is about 2.7; in the coldest climates, cold-climate units still reach a COP of 1.5 to 2, that is, one and a half to two times an electric heater. I read these figures from the article's abstract and secondary reports, not the full text. {#d2}
- In Esbjerg, Denmark, from around November 2024 a heat pump that uses carbon dioxide as its working fluid and draws heat from seawater began supplying district heating, with a total heating capacity of about 70 MW. It replaced a coal-fired combined heat and power plant whose closure, first set for 2023, was postponed by the energy crisis until the end of August 2024 (MAN Energy Solutions press release, 28 November 2024; pv magazine, 29 November 2024). {#d3}
- Industrial steam: the US company AtmosZero installed a pilot heat pump that draws heat from air and produces steam at a brewery in Colorado; according to Canary Media's report, the steam can reach 165 °C. Skyven's system near Dallas is reported to heat steam to 215 °C. Both temperature figures come from media reports only. {#d4}

### Claims and plans {#h.claim .sub3}

- The IEA's 2022 report finds that by 2030 heat pumps could supply almost one-fifth of global heating (under the announced-pledges scenario), cutting about 500 million tonnes of CO₂ a year; this is a scenario, not a forecast. Since then European sales have first fallen and then risen: the European Heat Pump Association states that in 2025, 21 countries sold about 2.9 million units, up 13%. I have only read this figure on the association's website, and have not verified the size of the decline in the two earlier years. {#c1}
- Manufacturers of industrial high-temperature heat pumps commonly claim that their next generation can reach 200 °C (AtmosZero, Heaten and others); steam used in food and beverage, paper and chemicals is mostly between 100 and 200 °C. How high these machines can go, and how much COP remains, depends on the measured results of demonstration projects. {#c2}
- The US Department of Energy's "Residential Cold Climate Heat Pump Technology Challenge", launched in November 2021, ended up with eight manufacturers taking part (Bosch, Carrier, Daikin, Johnson Controls, Lennox, Midea, Rheem and Trane); in 2024 the department said all eight prototypes had passed the laboratory phase and that more than twenty prototypes were being field-tested in the US and Canada, and the manufacturers said production would start from autumn 2024. I have not found unit-by-unit public field test data. {#c3}

## Wrap-up: when you see heat pump news, ask three questions {#ch8}

::: strings
toc: Wrap-up: ask three questions
:::

{.qs}
- **At what temperature was the COP measured?** The same machine can differ by a factor of two between 7 °C outdoors feeding underfloor heating and −7 °C feeding radiators (chapter 3). Only the seasonal performance factor averaged over the year is the basis for the electricity bill. {#q1}
- **What happens on the coldest days?** Look at the balance point and the backup heating, and look at measured performance at low temperatures rather than rated figures (chapter 4). {#q2}
- **Whether it saves money and cuts emissions depends on the house, the electricity price and the grid.** First check how much heat the house leaks, then how many times dearer electricity is than gas, then where the electricity comes from (chapters 5 and 6). {#q3}

In one sentence: a heat pump does not make heat. It makes a liquid boil in the cold place and condense in the warm place, spending a unit of work to move several units of heat from cold to hot. How many units it can move is set by the temperature difference between the two ends, with the ceiling given by Carnot; the rest depends on the house and the grid. {#sum .sum}

::: footer
**Sources.** Y. A. Çengel and M. A. Boles, *Thermodynamics: An Engineering Approach* (9th ed., McGraw-Hill, 2019): the vapour-compression cycle, the p–h diagram, the reversed Carnot cycle. ASHRAE Handbook—Fundamentals (2021): heat transfer coefficients, infiltration, degree-day method. NIST Chemistry WebBook, Thermophysical Properties of Fluid Systems (saturation properties of propane, R-32 and water; read December 2026). O. Ruhnau, L. Hirth and A. Praktiknjo, *Time series of heat demand and heat pump efficiency for energy system modeling*, Scientific Data 6:189 (2019); I. Staffell et al., *A review of domestic heat pumps*, Energy &amp; Environmental Science 5, 9291 (2012). EN ISO 13790:2008 Table 12: classes of building internal heat capacity. GWP values of the IPCC Fourth Assessment Report (2007); the Kigali Amendment to the Montreal Protocol (2016) and the European fluorocarbon producers' association's summary of its phase-down schedule. EU Regulation (EU) 2024/573 and the European Commission's explanatory page on stationary air conditioning and heat pumps. IEA, *The Future of Heat Pumps* (30 November 2022). Ofgem energy price cap unit-rate page (read December 2026). Energy Systems Catapult, *Electrification of Heat* interim performance report (2023). D. Gibb et al., *Coming in from the cold: heat pump efficiency at low temperatures*, Joule 7(9), 1939–1942 (2023). MAN Energy Solutions press release (28 November 2024); Canary Media reports on AtmosZero and Skyven. For each source, and for the points not yet verified, see BRIEF.md in this page's directory.

**Models.** Chapter 1: the Clausius–Clapeyron equation, with B taken as a constant (fixed for propane from NIST's 0 °C and 40 °C points, and for water from its latent heat at 100 °C); propane's latent heat from the Watson formula h_fg ∝ (T_critical − T)^0.38. Chapter 2: saturated vapour enters the compressor and saturated liquid leaves the condenser; isentropic compression is found from s = s_sat + c_p ln(T/T_sat) at the outlet, then divided by the isentropic efficiency; specific heats of liquid 2.68 and of superheated vapour 2.10 kJ/(kg·K). Chapter 3: the evaporator is 6 degrees below the outdoor temperature, and the condenser 5 degrees above the flow temperature. Chapter 4: the demand rises linearly from 16 °C, reaching 8 kW at −15 °C; both machines' heating outputs are straight lines, with flow at 45 °C. Chapter 5: two-storey box, windows at 20% of the floor area, volumetric heat capacity of air 0.34 Wh/(m³·K). Chapter 6: leakage at a fixed annual fraction plus end-of-life losses; burning natural gas emits 0.202 kg CO₂ per kWh. Chapter 7: single-node house, time constant = heat capacity ÷ UA. All parameters were chosen for the model. This essay was written by Claude (Anthropic's AI).
:::
