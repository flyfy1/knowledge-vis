---
lang: en
title: How Electricity Gets to Your House: Grid, High Voltage, Blackouts
desc: The grid stores no electricity: every second, what is generated has to equal what is used. Nine models you can push, from rotor inertia and frequency, governors and the dispatch queue, to why lines run at hundreds of thousands of volts, transformers and three-phase power, the evening duck curve, storage, and how a blackout spreads line by line.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
common.replay: Replay
unit.mw: {v} MW
unit.gw: {v} GW
unit.s: {v} s
unit.hz: {v} Hz
unit.hzs: {v} Hz/s
unit.mj: {v} MJ
unit.never: not reached within 20 s
unit.at: {f} Hz · {t} s
unit.pct: {v}%
unit.gwh: {v} GW/h
unit.clock: {h}:{m}
unit.now: {c} · {d} GW
unit.out: {m} min · {w} Hz
unit.low: below 47.5
unit.high: above 52.5
unit.kv: {v} kV
unit.a: {v} A
unit.km: {v} km
unit.ohm: {v} Ω
unit.v: {v} V
unit.ratio: {a} : {b}
unit.kw: {v} kW
unit.ii: {a} A · {b} A
unit.deg: {v}°
unit.vals: {a} · {b} · {c}
unit.hour: {h}:00
unit.gwat: {v} GW · {h}:00
unit.gwh2: {v} GWh
unit.times: ×{v}
unit.arrow: {a} → {b} GW
unit.inout: {a} · {b} GWh
bus.A: A
bus.B: B
bus.C: C
bus.X: X
bus.Y: Y
bus.Z: Z
unit.lines: {v} lines
unit.load: ×{v} · {mw} MW
:::

# Where the Power Comes From the Instant You Flip the Switch {#hero}

::: strings
kicker: Technology principles · Energy · a long read you can play with
:::

The light came on.<br>But who supplied the extra power that instant, from where, and how did it get to you? {.sub}

You flip the switch, and the light is on before you notice. No one knew you wanted light, and no warehouse is holding that power for you. This essay asks just one question: **where does the extra power come from at that moment?** The answer has layers. In the first second it comes from the spin of every generator turning hundreds of kilometres away; a few seconds later, the plant governors open the steam valves wider; a few minutes later, automatic generation control pulls the frequency back to where it belongs; after that, come the units the dispatcher scheduled hours earlier. It travels on high-voltage lines of hundreds of thousands of volts, through several transformers, and reaches your home from one of the three wires. Below are nine models, each one draggable. {.lead}

This page was written by an AI. Each model is a simplification made to show one mechanism: **single-bus models (the whole grid has one frequency) and DC power-flow approximations, not models of any national grid**. The page states which numbers come from the models and which are measured or specified values taken from agency reports and textbooks (sources are listed at the end, with ranges where a range is given). This page only covers how electricity is physically balanced and delivered; for how the price is set, see [[how-electricity-is-priced]]. It also does not discuss which energy source to choose. {.note}

## There is no warehouse in the wires {#ch1}

::: strings
toc: There is no warehouse in the wires
:::

The grid stores no electricity: every second, the power generated must equal the power used that second. Any gap is borrowed first from the rotation of the generator rotors. {.law}

A water supply has a water tower, and a supermarket has a warehouse, but a power line has neither. A transmission line is like a taut belt: when the power plant end pulls, power appears at your end, and nothing can be stockpiled in between. The moment you flip the switch, total demand rises a little, yet no generator was told in advance. So where does that first bit of extra power come from?

The answer is rotation. The big generators on the grid all turn in step (at 50 revolutions per second in China and Europe, and 60 in North America), and their rotors are large, heavy steel parts. A generator turns motion into current through [[electromagnetic-induction#step1|electromagnetic induction]]. When demand rises, the current in the coils grows, the [[magnetic-force#step8|magnetic force on the current]] drags the rotor back harder, the rotor slows a little, and its [[mechanical-energy#step1|kinetic energy]] turns into electricity. As it slows, **frequency** falls. So frequency is the grid's ledger: when generation is too high it rises, and when demand is too high it falls.

::: lab ch1-model
model.title: A 30 GW grid suddenly loses a chunk
model.how: All automatic regulation is switched off here; only the rotors' inertia and the load's own small "give" remain. Drag the "gap" (say a 1000 MW unit tripping, or that many appliances switched on at once), then drag "rotational inertia H" to see how fast frequency falls and whether it reaches the red under-frequency load-shedding line within 20 seconds.
model.aria: Frequency falling over time, seconds on the horizontal axis and hertz on the vertical
leg.f: Grid frequency
leg.ufls: 48.8 Hz: UK first stage of under-frequency load shedding
ctl.dp: Gap
ctl.h: Rotational inertia H
read.rocof: Initial fall per second
read.f1: Frequency after 1 s
read.cross: Reaches 48.8 Hz
read.drawn: Energy drawn from the rotors in the first second
cv.x: s →
cv.y: Frequency (Hz)
say.cross: At the start, frequency falls *{rocof} Hz* per second and reaches 48.8 Hz after {t} s. If nothing else acts, it keeps sliding until it settles at {settle} Hz: by then the load, consuming less as motors slow, has covered the gap. A real grid never gets that far; the governors in Chapter 2 and the load shedding in Chapter 10 act first.
say.safe: At the start, frequency falls *{rocof} Hz* per second and settles at {settle} Hz without touching the load-shedding line: the gap is only {pct}% of the grid, and the load's own give is enough. Drag the gap larger, or the inertia smaller, and watch how fast it falls.
:::

This model is the simplest form of the **swing equation** from power-system textbooks: the rate of change of rotor kinetic energy equals mechanical power input to the generator minus electrical power output. H is the inertia constant, in seconds: the kinetic energy stored in the grid's rotors is enough to supply rated power for this many seconds. A report from the US National Renewable Energy Laboratory (NREL) gives H between 2 and 7 seconds for typical plants. With the default H = 4 s and a 30 GW grid, the rotors store 4 × 30,000 = 120,000 MJ (about 120 GJ) of kinetic energy. A 1000 MW loss makes frequency fall about 0.21 Hz per second at the start, and it reaches 48.8 Hz after about 10.2 s. Halve H to 2 s and it takes only about 5.1 s. The "swing" in the name comes from several generators: in a real grid, each unit's rotor angle sways against the others, like masses joined by springs ([[resonance#step0|spring oscillator]]), and the sway dies away through [[resonance#step1|damping]]. If a periodic disturbance happens to match the rhythm of that sway, the sway grows; that is [[frequency-response#step5|resonance]]. This single-bus model merges all the units into one machine, so only the overall fall is visible.

What about the moment you switch on a light? A 2 kW electric kettle on the same grid makes frequency fall only about 4 × 10⁻⁷ Hz per second at the start, which no meter can see. The principle is the same: the kettle's first sip of power is borrowed from the rotors of every turning generator hundreds of kilometres away.

This model treats the whole grid as one point with one frequency. In a real grid, places near a fault sway first, and frequency differs from place to place by a few seconds. The load's "give" coefficient D is set to 1 (NREL: a 1% fall in frequency reduces load by 1% to 2%). Solar and wind connect through power electronics and do not carry this rotational inertia unless they are specially controlled to imitate it; this matters again in Chapters 8 and 10. {.take}

## Governors: opening the valves within seconds {#ch2}

::: strings
toc: Governors: opening the valves within seconds
:::

Frequency is one gauge shared across the whole grid. Every generator watches it: when frequency is low, it generates more, in proportion to how far it has dropped. {.law}

Inertia can hold for only a few seconds. What fills the gap is the **governor** on each generator. The old governor was a pair of flyballs: when speed drops, the centrifugal force shrinks, the balls fall inward, a lever opens the steam (or water) valve, more steam flows in, and more power is produced. Nobody phones anyone; hundreds of units across the grid each watch their own speed and together share out the gap. This is the simplest [[inverted-pendulum#step2|feedback control]]: measure the error, and adjust the input in proportion to it.

The rule is called **droop**. A 5% droop means that for every 5% fall in frequency (2.5 Hz), the unit increases its output by 100% of its rating. NERC's (North American Electric Reliability Corporation) September 2023 primary frequency control guideline, in its recommended settings for the Eastern Interconnection, says most units should be set to no more than 5% droop (no more than 4% for combined-cycle gas turbines). This rule lets each unit share in proportion to its capacity without fighting the others.

::: diagram dg-droop keys=dg.droop
cap: Figure 1 · Droop is a sloping line. The horizontal axis is how much more output a unit delivers than usual; the vertical axis is frequency. A 5%-droop unit (gold) raises output by 20% for every 0.5 Hz drop, reaching full output at 47.5 Hz; a 10%-droop unit (orange dashed) raises only half as much at the same frequency. All units see the same frequency, so each shares the gap according to its slope.
aria: Schematic: two lines sloping down to the right from 50 Hz. The 5% droop line reaches 47.5 Hz at 100% output; the 10% droop line reaches 47.5 Hz at 50% output.
hz: Frequency
x: Extra output (share of rated output)
r5: 5% droop
r10: 10% droop
note: Lower frequency, more output
:::

::: lab ch2-model
model.title: The same grid, now with governors
model.how: Still the Chapter 1 model, but now the governors are switched on. The grey dashed line is Chapter 1 with no governors. Drag the gap, the droop and the "reserve" (how much more output all units can still add), then tick "automatic generation control" to see whether frequency can return to 50 Hz. The horizontal axis is stretched to two minutes.
model.aria: Frequency over time with governors; seconds on the horizontal axis and hertz on the vertical
leg.f: With governors
leg.nogov: Without governors (Chapter 1)
ctl.droop: Droop
ctl.res: Reserve
ctl.agc: Automatic generation control (secondary frequency control)
read.nadir: Lowest point
read.end: After two minutes
read.gov: Extra output from units
read.use: Reserve used
cv.x: s →
cv.y: Frequency (Hz)
say.ok: The governors catch the fall at about {tn} s, bottoming at *{nadir} Hz*, then settle at {end} Hz. The gap is covered by {gov} MW of extra output from the units plus the load's give. Frequency does not return to 50 Hz; that is the cost of droop, since units keep producing more only while frequency stays low. Tick "automatic generation control" to see who fills that last bit.
say.agc: Automatic generation control is slowly raising each unit's output target, and frequency has recovered from the low of {nadir} Hz to *{end} Hz*. The governors stop the fall within seconds; automatic generation control brings frequency back within minutes.
say.short: The gap of {dp} MW is more than the {res} MW of reserve can cover. Every unit is at its limit, and frequency stops at *{end} Hz*. {line}
say.shortagc: The gap of {dp} MW is more than the {res} MW of reserve can cover, and automatic generation control cannot rescue it either, since the reserve is all it can call on. Frequency stops at *{end} Hz*. {line}
say.line.below: This is already below the 48.8 Hz load-shedding line; only the Chapter 10 remedy is left, which is to cut off some customers.
say.line.above: Still above the load-shedding line, but losing one more unit would leave no margin.
:::

By default (a 1000 MW gap, 5% droop, 1500 MW of reserve), frequency reaches its lowest point of 49.75 Hz at about 3.9 s, then settles at 49.92 Hz, with the units adding about 952 MW in total. Compare Chapter 1's 48.33 Hz without governors. Set droop to 10% and the units react more lazily, settling at 49.85 Hz. The last 0.08 Hz of error is removed by **automatic generation control** (AGC, also called secondary frequency control): the dispatch computer keeps adding to unit targets in proportion to the error. In this model it brings frequency back to 49.99 Hz in about 85 s; that speed is my own tuning, and real grids usually take minutes. In control terms, droop is the proportional term, which acts only while error exists, so a residual always remains; automatic generation control is the integral term, accumulating the error until it reaches zero ([[pid-control#step1|PID control]] covers exactly this split of duties). The shape, overshooting down to 49.75 and then recovering to 49.92, is how a damped system responds to a step ([[step-response#step2|step response]]).

The reserve is the key. Drag the reserve down to 250 MW, and with a 1000 MW gap frequency settles at 48.75 Hz, touching the line. This is what happened in the UK blackout of 9 August 2019. According to Ofgem's investigation report, after a lightning strike more than 1130 MW of generation was lost within about 1 second, and further units then tripped. Frequency fell below 48.8 Hz, triggering the first stage of under-frequency load shedding, which disconnected 892 MW of net demand (about 4% of national demand at the time; the first stage is set at 5% of winter peak demand). About 1.15 million customers lost power. Frequency returned to 50 Hz within 5 minutes, and supply was fully restored within 45 minutes. For lightning strikes and lightning rods, see [[how-lightning-forms#ch8|How Does Lightning Form?, chapter 8]].

The governor and steam turbine use a textbook reheat-turbine model (governor 0.2 s, reheat 7 s, high-pressure section 30%, typical Kundur parameters); hydro and gas turbines respond differently. The speed of automatic generation control is my own tuning. Real governors have a deadband (they do not act on very small deviations); there is none here. {.take}

## You play grid operator for a day {#ch3}

::: strings
toc: You play grid operator for a day
:::

Demand rises and falls through the day, and nobody announces it in advance. The operator's job is to make generation ramp up one step ahead of demand. {.law}

Chapter 2 was about seconds. But demand changes a great deal across a day: lowest before dawn, highest in the evening when people get home, cook and run air conditioners. Governors can absorb only a small deviation. Once reserve is used up, frequency falls, so someone has to plan ahead: which unit starts at what time, and how much more each hour. That is **dispatch**.

The demand curve below is real data: California's grid (CAISO) total demand on 16 July 2024, hourly averages, from 24.8 GW in the early morning to 36.9 GW at 7 p.m.

::: diagram dg-time keys=dg.time
cap: Figure 2 · Who fills the gap depends on the timescale (schematic; the horizontal axis is logarithmic, and the start and end times of each layer vary between grids). In the first seconds the rotors' inertia acts; over seconds to minutes, governors act; over tens of seconds to more than ten minutes, automatic generation control brings frequency back to its set point; after that come the units the operator scheduled in advance. Each layer pays back the one before it.
aria: Schematic: a logarithmic timeline from 1 second to 1 day, with four horizontal bars for inertia, governors, automatic generation control and dispatch, each overlapping the next
inertia: Inertia: rotor energy (Ch. 1)
gov: Governors: primary response (Ch. 2)
agc: Automatic generation control (Ch. 2)
sched: Scheduled units (Ch. 3)
s1: 1 s
s10: 10 s
m1: 1 min
m10: 10 min
h1: 1 h
d1: 1 day
axis: Time since the fault or load change
:::

::: lab ch3-model
model.title: One day of demand, and you schedule the generation
model.how: Press "start the day" to compress a day into about 96 seconds. Drag the "generation schedule" so the gold generation follows the grey demand; each unit can only ramp up or down by its "ramp rate" per hour. The cyan line below is frequency, and the green band is ±0.2 Hz. If the deviation exceeds about 1 GW, the reserve is used up and frequency drops sharply. If you would rather not steer by hand, tick "auto".
model.aria: Daily demand and generation curves, with frequency below
leg.load: Demand (CAISO measured)
leg.gen: Your generation
leg.f: Frequency
leg.band: ±0.2 Hz
ctl.target: Generation schedule
ctl.ramp: Ramp rate
ctl.day: Which day
day.july: Demand on 16 July
day.net: Net demand on 14 April (Chapter 8)
ctl.auto: Automatic tracking
btn.run: Start the day
btn.hour: Advance 1 hour
btn.reset: Start over
read.now: Now · demand
read.gap: Generation − demand
read.f: Frequency
read.out: Time out of band · worst
btn.pause: Pause
btn.resume: Resume
cv.x: Time
cv.gw: GW
cv.hz: Hz
say.ready: It is midnight, demand is {d} GW, and generation is just keeping up. Press "start the day", or step forward an hour at a time.
say.inband.more: {c}: generation exceeds demand by {gap} GW. Governors can still handle it; frequency *{f} Hz*, within ±0.2 Hz.
say.inband.less: {c}: generation is {gap} GW short of demand. Governors can still handle it; frequency *{f} Hz*, within ±0.2 Hz.
say.low: {c}: generation is {gap} GW short of demand, more than the roughly 1 GW of reserve; frequency has dropped to *{f}* Hz. Drag the generation schedule up.
say.high: {c}: generation exceeds demand by {gap} GW; governors have already pushed output to the limit, and frequency has risen to *{f}* Hz. Drag the generation schedule down.
say.edge.more: {c}: generation exceeds demand by {gap} GW; governors are already at their limit. Frequency is *{f} Hz*, and any more would take it outside ±0.2 Hz.
say.edge.less: {c}: generation is {gap} GW short of demand; reserve is used up. Frequency is *{f} Hz*, and any less would take it outside ±0.2 Hz.
say.crashlow: {c}: generation is {gap} GW short of demand, and frequency is already below 47.5 Hz. Real grids start shedding load at 48.8 Hz (Chapter 10). Drag the generation schedule up quickly.
say.crashhigh: {c}: generation exceeds demand by {gap} GW, and frequency is already above 52.5 Hz; a real grid would trip generators. Drag the generation schedule down quickly.
say.donegood: The day is over: frequency was out of band for *0 min*, with the worst point at {w} Hz. Units can ramp up to {r} GW per hour, which is enough to follow this day.
say.donebad: The day is over: frequency was out of band for *{m} min*, and the worst was {w} Hz. {why}
say.donecrash: The day is over: frequency was out of band for *{m} min*, and at its worst it went outside 47.5 to 52.5 Hz. A real grid would have shed load or tripped generators before that. {why}
say.why.ramp: At the steepest point of the day, demand must rise by {need} GW per hour, but units can ramp at most {r} GW per hour, and automatic tracking cannot keep up either.
say.why.manual: Under the same ramp rate, automatic tracking would be out of band for {auto} min; the difference lies in when you start pulling.
:::

Try it and you will see that the hard part is not the small hours but the afternoon into evening. On 16 July the steepest climb in demand is about 1.9 GW per hour. In this model, if units can ramp 2 GW per hour, "automatic tracking" keeps frequency in band all day; at 1.5 GW per hour, it is out of band for 66 minutes. When playing by hand, you will find you have to pull **early**, because generation takes time to catch up with the target. Real dispatch splits the job into layers: the day before, units are scheduled to start and stop (unit commitment); a few minutes to an hour ahead, adjustments are made; and in the last seconds, Chapter 2's governors and automatic generation control take over. When reserve gets tight, market prices jump too, which is another chain: [[how-electricity-is-priced#ch4|scarcity pricing]].

Try again with "14 April net demand" in place of "which day". This curve is covered in detail in Chapter 8; for now, just the result. At the same ramp rate of 4 GW per hour, automatic tracking is out of band for 150 minutes, because evening net demand climbs by about 6.9 GW per hour. You need a ramp rate of 6 GW per hour before it stays in band again.

Here frequency is taken from the Chapter 2 model's value after a few seconds, since changes across a day are much slower than the governors. The 35 GW grid size, 1 GW of reserve and the ramp limits are set by me to make the point clear; they are not California's actual parameters. If frequency falls below 48.8 Hz, a real grid would shed load (Chapter 10), so values below 47.5 are simply written as "below 47.5". {.take}

## Why go up to hundreds of kilovolts {#ch4}

::: strings
toc: Why go up to hundreds of kilovolts
:::

To deliver the same power, doubling the voltage halves the current, and the power burned in the line falls to one quarter. {.law}

Electricity travels from the power plant to the city over tens to thousands of kilometres of aluminium conductor. Aluminium has resistance, so the current heats it, and that power is simply wasted. The heating power is **I²R**: the current squared times the resistance.

The power to be delivered is P = voltage × current ([[power-converters#step0|voltage, current and power]]). For a given power, the higher the voltage, the smaller the current, and losses scale with the **square** of the current. Put together, line loss as a share of the power sent is P × R ÷ V²: double the voltage and losses fall to a quarter.

::: diagram dg-ladder keys=dg.ladder
cap: Figure 3 · The voltage ladder from power plant to home (schematic, using voltage levels common in China; they differ between countries and grids). The generator output is first stepped up to hundreds of kilovolts for the long haul, then stepped down on entering the city, the neighbourhood and the building. A transformer (the two circles in the figure) sits between each level.
aria: Schematic: five boxes from top to bottom, for the generator, long-distance transmission, the city substation, neighbourhood distribution and the home. Voltage steps down from hundreds of kilovolts to 220 V.
gen: Generator output
vgen: 10–20 kV
up: Step-up transformer
tx: Long-distance (Ch. 4)
vtx: 500 kV / UHV
down: Step-down transformer
city: City substation
vcity: 220 / 110 kV
dist: Neighbourhood (Ch. 5 model)
vdist: 10 kV
home: Your socket (Ch. 6)
vhome: 380 / 220 V
:::

::: lab ch4-model
model.title: A three-phase line, sending 500 MW over 100 km
model.how: Drag the voltage and watch the point move along the loss curve (the horizontal axis is logarithmic). Then drag the power sent and the distance. Resistance is computed for one common steel-cored aluminium conductor per phase (about 0.08 ohm per km).
model.aria: Line loss as a share of power sent, as a function of voltage
ctl.v: Voltage
ctl.p: Power sent
ctl.l: Distance
read.i: Current in each conductor
read.loss: Lost in the line
read.share: Share of power delivered
read.r: Resistance per phase
cv.x: Voltage (kV, logarithmic scale)
cv.y: Line loss share
say.fine: At {v} kV, each conductor carries only {i} A, and {loss} MW is lost in the line, *{share}%* of the power. Try stepping the voltage down one level.
say.mid: At {v} kV, each conductor carries {i} A, and {loss} MW is lost in the line, *{share}%*: for every 100 parts of power sent, about {round} parts are lost on the way.
say.bad: At {v} kV, {loss} MW would be lost in the line, *{share}%*; this line can hardly deliver any power. Besides, a current of {i} A already exceeds what one conductor can take in heating.
say.absurd: At {v} kV, the line would lose *{times} times* the power delivered. This is not "large losses" but power that cannot get through at all. That is why the 220 V in your home cannot be run directly from the power plant.
:::

By default (500 MW, 100 km), at 220 kV the line loss is about 8.3%; raise the voltage to 500 kV and it drops to about 1.6%; lower it to 110 kV and about 33% is lost. Stretch the distance to 1000 km and 500 kV still loses about 16%, while 1000 kV loses only about 4%. That is the logic of UHV (ultra-high voltage). According to the US Energy Information Administration (EIA), total transmission and distribution losses in the United States averaged about 5% over 2018 to 2022. Voltages of 110 kV and above are generally counted as transmission voltages, and long-distance transmission mostly runs between 115 and 1200 kV.

The higher the voltage, the harder the insulation: towers must be taller, lines must sit farther apart and farther from the ground, and substations cost more. So the grid has several levels: long-distance transmission at hundreds of kilovolts, stepped down to the 100-kV class in the city, to 10 kV in the neighbourhood, and finally to the 220 V in your home. Between each level sits the transformer of the next chapter. For the basic relations among resistance, current and voltage, see the [[ohms-law#step0|Ohm's law]] page. Note that the R in line loss is the resistance of the line itself, and it is [[series-parallel#step2|in series]] with the users: current passes through the whole line before it reaches your home, so line loss is calculated as I²R. Some people use V²/R to conclude that higher voltage means greater loss. The mistake is treating the transmission voltage as the voltage across the line; only a small drop falls across that resistance.

This is a resistive simplification: it assumes unity power factor and a fixed receiving-end voltage, and it ignores line reactance, corona loss, voltage drop and transformer losses. Real high-voltage lines usually have 2 to 4 conductors per phase in parallel (bundled conductors), so their resistance is lower than shown here. Conductor resistance is taken from Southwire's product table (Drake 795 kcmil-class conductor: about 0.066 to 0.068 ohm/km DC at 20 °C, about 0.082 ohm/km AC at 75 °C). {.take}

## The transformer, and why AC won {#ch5}

::: strings
toc: The transformer, and why AC won
:::

A transformer responds only to changing current: alternating current can be stepped up or down at will, direct current cannot. This decided the power-transmission contest of more than a century ago. {.law}

A transformer is two coils wound on one iron core. Alternating current in one coil makes the magnetic field in the core go back and forth; the changing field passes through the other coil and induces a voltage there (Faraday's law of induction; the [[electromagnetic-induction#step1|electromagnetic induction]] page lets you try it hands-on). The voltage ratio between the two sides equals the turns ratio. Each coil is itself an [[power-converters#step1|inductor]], which responds only to changing current. Once direct current is connected and steady, the flux in the core stops changing, and the secondary induces no voltage.

In the late 1880s, Edison promoted direct current, and Westinghouse used Tesla's alternating-current patents to compete with him, in what became known as the "War of the Currents". According to the US Department of Energy, DC's trouble is that it is "not easily converted to higher or lower voltages", whereas AC can do this with a transformer. In 1893 Westinghouse won the lighting contract for the Chicago World's Fair, and on 16 November 1896 alternating current from Niagara Falls lit up Buffalo.

::: diagram dg-xfmr keys=dg.xfmr
cap: Figure 4 · The structure of a transformer (schematic): a closed iron core, with the primary winding, which has more turns, on the left (gold), and the secondary, with fewer turns, on the right (purple). AC on the primary makes the flux in the core go back and forth (cyan dashed), and the flux passing through the secondary winding induces a voltage there; the voltage ratio of the two sides equals the turns ratio. With DC, the flux stays at one value and stops changing, so the secondary has no voltage.
aria: Schematic: a square iron core, with a coil on the left connected to an AC source and a coil on the right connected to the load. Dashed arrows around the core show the magnetic flux.
flux: Flux in the core going back and forth
n1: Primary, N₁ turns
v1: AC supply V₁
n2: Secondary, N₂ turns
core: Iron core
dc: On DC the flux stops changing: V₂ = 0
:::

::: lab ch5-model
model.title: An ideal transformer
model.how: The primary is connected to 10 kV (a common distribution voltage in China). Drag the turns ratio to see the secondary voltage, and drag the power drawn by the load to see the currents on both sides. Then switch the source to DC and see what is left on the secondary.
model.aria: Voltage waveforms of primary and secondary
leg.v1: Primary voltage (scaled to each peak)
leg.v2: Secondary voltage (scaled to each peak)
ctl.src: Source
src.ac: AC 50 Hz
src.dc: DC
ctl.ratio: Turns ratio, primary:secondary
ctl.p: Load on the secondary
read.v1: Primary voltage
read.v2: Secondary voltage
read.i: Primary current · secondary current
read.p: Primary in = secondary out
cv.x: Time (two cycles, 40 ms)
cv.y1: Primary
cv.y2: Secondary
cv.switch: Switch on
say.down: Turns ratio {ratio}: the secondary voltage is 1/{n} of the primary, about *{v2} V*. Power is unchanged, so the secondary current is {n} times the primary: the primary needs only {i1} A, and the secondary {i2} A. Stepping down means trading a large current for a low voltage.
say.up: Turns ratio {ratio}: the secondary voltage is {n} times the primary, about *{v2} V*, and the secondary current is only 1/{n} of the primary. This is what a step-up transformer at a power plant's output does: a high voltage in exchange for a small current, which reduces the line losses from Chapter 4.
say.same: Turns ratio 1 : 1: both sides have the same voltage and current; the transformer serves only as isolation.
say.dc: Switch to DC: at the instant of connection the field goes from nothing to something, and the secondary flickers. After that the field no longer changes, so *the secondary voltage is 0*. Only the coil's own resistance restrains the primary current, and a real transformer would overheat. This is why direct current could not be stepped up for transmission a century ago.
:::

This model is an **ideal transformer**: V₂/V₁ = N₂/N₁, I₁/I₂ = N₂/N₁, and power in equals power out. The default 26 : 1 steps 10 kV down to about 385 V. With 100 kW drawn on the secondary, the primary carries only about 10 A and the secondary about 260 A. China's low-voltage distribution is 220/380 V (national standard GB/T 156): 220 V is one phase conductor to neutral, and 380 V is between two phase conductors. The next chapter shows why these two figures differ by √3.

Alternating current won, but direct current has not disappeared. Today's power electronics can convert AC to DC and back in "converter stations", giving **high-voltage direct current** (HVDC) transmission. It is used over extremely long distances, for undersea cables, and for linking grids that are not synchronised. The same US Department of Energy article notes that companies are now using HVDC for long-distance transmission. When we say "AC won", we mean the contest of the late nineteenth century and the stretch that delivers power to your home today.

Past the socket, the story turns back to DC. Phone chargers and laptop power supplies no longer use heavy mains-frequency transformers; instead, switching circuits interrupt the current tens of thousands of times a second, and inductors and capacitors smooth it out. These are the [[power-converters#step4|buck (step-down)]] and [[power-converters#step5|boost (step-up)]] circuits. For the chain that steps 220 V AC down to the roughly 1 V a CPU needs, see [[how-power-reaches-the-cpu#ch1|the power chain from socket to chip]]; for how much each stage loses, see [[how-power-reaches-the-cpu#ch3|power-supply efficiency and 80 PLUS]]; for data centres moving distribution to 48 V or even 800 V DC, see [[how-power-reaches-the-cpu#ch10|data-centre power supply]].

The ideal transformer has no losses, no leakage flux, and a core that never saturates. Real large power transformers are very efficient but still have iron and copper losses. I have not found a reliable efficiency figure for this page, so I do not give one. {.take}

## Why three wires are enough {#ch6}

::: strings
toc: Why three wires are enough
:::

Three AC currents 120° apart sum to zero at every instant, and the total power they deliver is the same at every instant. {.law}

Look up at high-voltage lines and you will often see them in threes. The generator has three sets of coils, staggered by 120°, producing three equal alternating currents whose beats are offset by a third of a cycle: phases A, B and C. Why three phases, and why 120°?

Single-phase AC power comes in pulses: when the voltage crosses zero, the power is zero too, and it drops to zero 100 times a second (twice 50 Hz). That is harmless for a light bulb, but for a large motor it means the torque shakes in pulses. Three phases behave differently, and you can add them up yourself.

::: diagram dg-phasor keys=dg.phasor
cap: Figure 5 · The three phases drawn as three equal arrows 120° apart (phasors). They rotate together around the centre, and the projection of each arrow onto the vertical axis is that phase's voltage at this moment. On the right, the three arrows are placed head to tail: they return exactly to the start, so the sum of the three phases is 0 at every instant.
aria: Schematic: on the left, three arrows A, B and C in a circle, 120 degrees apart; on the right, the same three arrows placed end to end form a closed triangle
left: Three arrows 120° apart
right: Head to tail
sum: Closes up: sum = 0
:::

::: lab ch6-model
model.title: Three-phase power: add it yourself
model.how: Drag "moment" to see the three curves' values at that instant, and their sum (the white dashed line). Below, the green line is the total three-phase power (feeding three identical resistors). Then drag "phase spacing" to change from 120° to 90°, 60° or 0°.
model.aria1: Three-phase voltages against phase angle, and their sum
model.aria2: Total three-phase power against phase angle
leg.a: Phase A
leg.b: Phase B
leg.c: Phase C
leg.sum: Sum of the three phases
leg.p: Total power
ctl.phi: Phase spacing
ctl.t: Moment (phase angle)
read.vals: At this moment, A · B · C
read.sum: Sum at this moment
read.ripple: Fluctuation of total power
read.line: Voltage between two phases ÷ one phase
cv.x: Phase angle (degrees)
cv.y: Voltage (peak = 1)
cv.p: Total power
say.120: Spacing 120°: at this moment {a} + {b} + {c} = *{s}*. At any moment you pick, it is 0, so the three wires form loops for one another and need no dedicated return conductor. Total power is a straight line, with 0% fluctuation.
say.60: Spacing 60°: total power is again a straight line (fluctuation {rip}%), but the sum of the three phases is no longer zero. At this moment it is {s}, peaking at {nmax}, and a return conductor is needed to carry it. Only 120° has both properties.
say.zero: Spacing 0°: the three phases coincide, equal to one phase made three times thicker. Total power fluctuates by {rip}%, dropping to zero twice in each cycle. The sum of the three phases peaks at {nmax} and must be carried entirely by the return conductor.
say.other: Spacing {phi}°: total power fluctuates ({rip}%), the sum of the three phases at this moment is {s}, peaking at {nmax}, and a return conductor is needed to carry it.
:::

This rests on two identities: sin²θ + sin²(θ − 120°) + sin²(θ − 240°) = 3/2, and sinθ + sin(θ − 120°) + sin(θ − 240°) = 0. The first says total three-phase power is constant. The second says that when the three currents are balanced, the currents returning to the source sum to zero, so three wires are enough (low-voltage distribution usually also carries a neutral wire for the small unbalanced current). For a single phase, total power swings between 0 and twice its average, a fluctuation of 200%. Interestingly, at 60° total power is also constant, but the sum of the three phases is not zero.

A more intuitive view is to draw each phase as an arrow rotating around a centre: the projection of the arrow onto the vertical axis is the voltage at that moment (a point on the [[trigonometry#step1|unit circle]] projects out a [[trigonometry#step2|sine]]). Three equal arrows 120° apart, placed head to tail, form a closed triangle, so their sum is zero. Electrical engineers write these arrows as complex numbers, where multiplying by a unit-magnitude complex number rotates it by an angle ([[complex-numbers#step4|complex numbers and rotation]]); these are called phasors.

The voltage between two phases is 2·sin(spacing/2) times one phase, which at 120° is exactly √3 ≈ 1.732. So China's 220 V (phase to neutral) and 380 V (phase to phase) low-voltage distribution are the same system: 220 × 1.732 ≈ 381. Factory three-phase motors run at 380 V, while your home socket takes 220 V from one phase.

Here the three-phase load is perfectly balanced and purely resistive. Real household loads are not balanced, so current flows on the neutral wire; loads such as motors also have a phase difference (power factor), which this page does not cover. For how three-phase current turns a motor, see [[how-an-engine-moves-a-car#ch5|How Car Engines and Electric Motors Work, chapter 5]]. {.take}

## Who generates: a queue already set {#ch7}

::: strings
toc: Who generates: a queue already set
:::

You decide how much is used; the queue decides who generates it. The cheapest unit to add one more unit of energy goes first, and fast-responding units wait behind to absorb changes. {.law}

In Chapter 3 you decided only "how much in total". But the grid has hundreds of units, and the extra cost (mostly fuel) of each one differs. Wind and solar burn no fuel; nuclear fuel is cheap but unsuited to frequent ramping; coal and gas are priced by fuel cost; and the most expensive are the gas peaking units that run only at demand peaks. When dispatching, most grids call units roughly in order of this cost, from low to high, until enough are running. This is the **merit order**.

This page looks only at the physical consequences of that queue. The units at the front that cannot ramp down (nuclear, and combined heat and power plants that must run) form a **floor of output**: if wind and solar push net demand below that line, the surplus must be curtailed (Chapter 8). The evening ramp (Chapter 8) and sudden gaps (the reserve of Chapter 2) fall on units that respond quickly. Gas peakers at the back of the queue can start within minutes. Hydropower is cheap and sits near the front, but its gates can open and close to ramp up and down, and it is a main provider of ramping.

How the price comes out of this queue is explained in a whole essay on this site, [[how-electricity-is-priced]], with models you can drag: [[how-electricity-is-priced#ch2|merit order and marginal pricing]] (why the cost of the last unit sets everyone's price), [[how-electricity-is-priced#ch4|scarcity pricing]] (why prices soar when reserve is tight), [[how-electricity-is-priced#ch6|negative prices]], [[how-electricity-is-priced#ch7|storage arbitrage]], and [[how-electricity-is-priced#ch8|missing money and capacity payments]] (how units that run only a few dozen hours a year survive).

Real dispatch also accounts for start-up costs, minimum output, ramp limits and transmission congestion, and market rules differ between countries. From here on, this page covers only how electricity is physically balanced and delivered; prices are left to that essay. {.take}

## The three hours after sunset {#ch8}

::: strings
toc: The three hours after sunset
:::

Solar shaves off the middle of the day, but the evening peak does not shrink at all. What is left for other units to cover within a few hours gets steeper. {.law}

What the operator really has to plan is not total demand but **net demand**: demand minus the power that wind and solar are producing at this moment. Wind and solar cannot be called on demand, so the other units must pick up the rest.

Below is measured data for California on 14 April 2024, a clear Sunday: demand, solar and wind, as hourly averages. The midday net demand sinks, and the evening climbs back steeply. The outline looks like a duck, hence the **duck curve**.

::: lab ch8-model
model.title: A day in California: what doubling solar does
model.how: Drag "solar scale". ×1 is the day's measured output, ×0 assumes no solar, and ×2 doubles the installed capacity (scaling the same sunshine shape). Watch the midday low, the evening high and the steepest three-hour ramp. The red dashed line is the floor of output that cannot be lowered in this model (the Chapter 7 line, set here at 3 GW); power below it must be curtailed.
model.aria: Daily demand, solar and net demand curves
leg.demand: Demand (measured)
leg.solar: Solar
leg.net: Net demand
leg.floor: Floor of output
ctl.k: Solar scale
ctl.wind: Subtract wind
read.min: Midday low
read.max: Evening high
read.ramp: Steepest three-hour ramp
read.curt: Wind and solar curtailed
cv.x: Time
cv.y: GW
say.none: With no solar, net demand stays between {min} and {max} GW, and the steepest three hours climb only {ramp} GW. This is how the old grid looked.
say.dip: Solar ×{k}: midday net demand sinks to {min} GW, while at {th}:00 in the evening it is still {max} GW. The three hours starting at {tr}:00 must climb *{ramp} GW*, and other units must take up that stretch around sunset.
say.curt: Solar ×{k}: midday net demand is pushed to {min} GW, below the floor of output, so {curt} GWh of wind and solar power must be curtailed over the day. Yet the peak at {th}:00 is still {max} GW, and the three-hour ramp becomes *{ramp} GW*. There is too much power at midday with nowhere to go, while the evening ramp grows steeper.
:::

On the day's measured data (×1, wind subtracted), the midday low is about 0.63 GW, around 2 p.m., and the evening peak at 8 p.m. is about 20.0 GW. From 4 p.m. to 7 p.m., the ramp is about 16.1 GW in three hours. With no solar, the steepest three hours of the same day would climb at most about 4.8 GW. Doubling solar makes midday net demand negative (−12.4 GW), and the ramp rises to about 27.4 GW, while the evening peak stays at 20.0 GW. That number does not move here: more solar cannot replace 8 p.m. When there is so much midday power that it must be curtailed, market prices fall to zero or even below, and that is the price side of the story, see [[how-electricity-is-priced#ch6|negative prices]].

Now back to [[#ch3|Chapter 3]]: swap "which day" for "14 April net demand" and play operator again. The hardest stretch is exactly these three evening hours. That is also why the evening needs fast-ramping gas units, hydropower, or the storage of the next chapter. California's batteries were built for precisely this stretch. According to EIA, there was about 0.2 GW in 2018 and 4.9 GW in April 2023. According to the California Energy Commission's announcement of 7 August 2026, batteries in the state had reached 21,112 MW, of which about 16,000 MW is utility-scale; the rest are plants outside the state serving the California grid, and customer-side batteries.

CAISO's "demand" is the load the grid must supply. According to CAISO's page, it excludes batteries being charged and the pumps of pumped storage, so the real load on the grid at midday is higher than shown here. Rooftop solar that is self-consumed does not pass through the grid and so should not be in this number, but CAISO's page does not say so explicitly. "Solar ×2" only scales the day's generation shape; it is not a forecast. The 3 GW floor of output is a set value. {.take}

## Moving midday power to the evening {#ch9}

::: strings
toc: Moving midday power to the evening
:::

Storage generates nothing. It only shifts electricity in time, and every shift costs a loss. {.law}

Chapter 1 said the grid stores no electricity. Storage adds a warehouse to the grid: at midday, when power is plentiful, cheap, or about to be curtailed, charge a battery or pump water uphill; in the evening, release it.

A warehouse has three numbers: how fast it can take in and let out (power, in GW), how much it can hold in total (energy, in GWh), and what share of the energy put in can be taken back out (**round-trip efficiency**). According to EIA's 2019 data, the monthly average round-trip efficiency is about 82% for US utility-scale batteries and about 79% for pumped storage.

::: lab ch9-model
model.title: Add a warehouse to the day from Chapter 8
model.how: Uses the measured net demand (×1) from Chapter 8. Drag the storage power, energy and round-trip efficiency. The battery charges between 8 a.m. and 4 p.m. (green), first absorbing the power that would be curtailed, then filling the lowest hours. The rest of the time it discharges (orange), shaving the highest hours.
model.aria: Net demand curves before and after storage, plus charging and discharging
leg.before: Before storage
leg.after: After storage
leg.chg: Charging
leg.dis: Discharging
ctl.p: Power
ctl.e: Energy
ctl.eta: Round-trip efficiency
read.peak: Evening peak, before → after
read.ramp: Three-hour ramp, before → after
read.in: Charged in · discharged out
read.lost: Lost on the way
cv.x: Time
cv.y: GW
say.none: No storage: evening peak {peak} GW, and {curt} GWh curtailed at midday. Drag power and energy to add a warehouse.
say.energy: The warehouse is full: it can release {out} GWh in a day, cutting the evening peak from {peak} to *{after} GW*. To cut more, add energy (GWh); adding power alone does not help. It takes in {inn} and loses {lost} GWh.
say.power: The warehouse is not full; power is the limit. At most {p} GW can be released per hour, cutting the evening peak to *{after} GW*. More power is needed to cut further.
say.flat: Storage is now large enough to flatten the night and evening into a horizontal line at *{after} GW*. Cutting further is impossible, because the power available to charge in daylight is also limited. It takes in {inn} and loses {lost} GWh.
:::

With the default 5 GW and 20 GWh (roughly 4 hours of battery; the power is similar to California's 4.9 GW in April 2023, and by 2026 California's batteries were three or four times that), and an 80% round-trip efficiency, the evening peak drops from 20.0 to about 15.8 GW. The three-hour ramp falls from 16.1 to about 12.6, and all of the 9.2 GWh of midday curtailment is absorbed. To release 20 GWh, you must charge 25 GWh and lose 5 GWh on the way. Drag the efficiency to 60%, and the evening peak is cut just as much, but about 33.3 GWh must be charged, losing 13.3. On days when midday power is so plentiful that it would be curtailed, efficiency determines how much midday power gets absorbed, not how much of the evening peak can be cut.

Storage comes in many forms. Batteries respond quickly and suit a few hours; pumped storage has large capacity and has been used for decades; there is also compressed air, thermal storage and more. What they share is the three-number model of this chapter: power, energy and efficiency. For what goes on inside a battery, see the battery chapter of [[inside-a-phone#battery|ten principles inside a phone]]; for why a cell can hold only so much, see [[why-batteries-hold-so-little#ch2|specific capacity and energy density]]; for why charging faster does more harm, see [[why-batteries-hold-so-little#ch5|constant-current, constant-voltage charging]]. For how storage earns money in the market, and why the more is installed the less each unit earns, see [[how-electricity-is-priced#ch7|storage arbitrage]].

This model assumes tomorrow is identical to this day, and that the operator knows the whole day's curve in advance. Round-trip efficiency here is a fixed number; real efficiency varies with charge and discharge rate, temperature and ageing. The 82% and 79% are 2019 US averages for the fleet, and a single plant may be higher or lower; the slider ends (60% and 95%) are only there to show sensitivity, not a range I found. The fast frequency response of Chapter 2, which storage can also provide, is not modelled. {.take}

## How a blackout happens {#ch10}

::: strings
toc: How a blackout happens
:::

The grid is designed to survive the loss of any single element. A blackout is rarely one fault; it is the first fault pushing power onto other lines, which then overload and trip one after another. {.law}

As Chapter 2 said, when reserve is insufficient, frequency keeps falling. When it crosses a threshold, the grid deliberately disconnects some customers (**under-frequency load shedding**), trading a small outage for everyone else staying on. The UK's first stage is at 48.8 Hz and sheds about 5% of load by design. Most US regions start at 59.5 Hz (60 Hz grids), and Texas at 59.3 Hz (NREL). If frequency keeps falling, generators' own protection disconnects them from the grid, and then the whole system goes dark.

The other danger comes from the lines. Power in a network does not go where the dispatcher wishes; it divides according to physics, and the path with lower impedance takes more. When a line breaks, the power it carried is instantly pushed onto the others. If those are overloaded as a result, protection devices disconnect them after seconds to minutes, and the pushing continues. This is a **cascading failure**. In the financial crisis, one institution's collapse dragged down the next ([[how-a-crisis-spreads#ch7|contagion]]), and the two look alike; but that is only an analogy. In the grid, what drives the failure is Kirchhoff's laws, not who owes whom money.

::: diagram dg-ufls keys=dg.ufls
cap: Figure 6 · As frequency falls, the grid's pre-arranged gates (scale not to scale). 49.8 Hz is the lower limit of normal operating deviation under the Chinese standard GB/T 15945 (±0.2 Hz, from an excerpt on the standard's website). 48.8 Hz is the first stage of UK under-frequency load shedding. Further load is shed for every further 0.2 Hz fall, and generator protection trips at 47.5 Hz. The further steps are the setting of this chapter's model, not a requirement of any one grid.
aria: Schematic: a vertical frequency scale from 50 Hz downward, marking the 49.8 Hz lower limit of normal deviation, the 48.8 Hz first stage of under-frequency load shedding, a further stage every 0.2 Hz, and generator protection at 47.5 Hz
hz: Hz
nom: Nominal frequency
band: ±0.2 Hz: China's normal band
st1: UK first load-shedding stage
more: Another batch per 0.2 Hz
trip: Generators trip (this page's model)
:::

::: lab ch10-model
model.title: A small grid you can overload
model.how: Three plants (A, B, C), three cities (X, Y, Z), seven lines. Line colour shows the load: green is normal, gold is near the limit, and red is overloaded (it trips if it stays overloaded for 4 seconds). Pick a fault and press "cause fault". Under the default load, any single fault is survived; drag the load up and try again. The lower chart shows frequency in the three cities.
model.aria1: Six-node grid, with line colour showing loading
leg.ok: Normal
leg.hot: Near limit
leg.over: Overloaded
leg.open: Disconnected
model.aria2: Frequency in three cities over time
leg.fx: City X frequency
leg.fy: City Y frequency
leg.fz: City Z frequency
ctl.event: Fault
ev.genA: Plant A trips
ev.l2: B–X line disconnected
ev.l5: C–Z line disconnected
ev.l6: X–Y line disconnected
ctl.load: Total load
ctl.ufls: Under-frequency load shedding
btn.go: Cause fault
btn.reset: Reset
read.f: Lowest frequency
read.shed: Load shed
read.dark: Load blacked out
read.lines: Lines disconnected
cv.x: s →
cv.y: Hz
cv.dark: Blackout
say.ready: Total load is {mw} MW, and all seven lines are within their limits. Pick a fault and press "cause fault".
say.running: At {t} s…
say.calm: Survived: the lowest frequency was {f} Hz, no load was shed, and no line exceeded its limit for long. {note}
say.calmhot: Survived: the lowest frequency was {f} Hz, and no load was shed. A line briefly exceeded its limit, but not for 4 seconds, so it did not trip. {note}
say.calmline: The power carried by the disconnected line is shared among the other lines, and all of them stay within their limits.
say.calmgen: The governors of plants B and C caught the gap left by A.
say.shed: Frequency bottomed at *{f} Hz*, and under-frequency load shedding cut {shed} MW ({pct}% of load), keeping the other customers on. In the UK's 2019 event, the grid did exactly this.
say.partial: Cascading failure: {n} lines disconnected one after another, and the grid split into several pieces. {dark} MW of load went dark, a further {shed} MW was shed, and in the end *{served}%* of the load still has power.
say.black: Whole-grid collapse: all customers lost power. {shed} MW was shed first by under-frequency load shedding, and the remaining {dark} MW blacked out later. {why}
say.black0: Whole-grid collapse: {dark} MW of load all lost power. {why}
say.why.deficit: The gap was too large. Even the last stage of load shedding could not cover it, so frequency fell to 47.5 Hz, and generator protection disconnected the generators themselves.
say.why.cascade: After one line disconnected, its power was pushed onto neighbouring lines, which overloaded and tripped 4 seconds later, splitting the grid into pieces. The piece with customers did not have enough generation, and even the last stage of load shedding could not make up the difference. Frequency fell to 47.5 Hz, and protection disconnected the remaining units.
say.why.noufls: Without under-frequency load shedding, frequency fell all the way to 47.5 Hz, and generator protection disconnected the generators. Turn "under-frequency load shedding" back on and try again.
:::

At the default load (1800 MW) this small grid is "N−1 secure": if any one plant or any one line fails, the rest can cope. When plant A trips, frequency bottoms at 48.80 Hz, just touching the first stage, which sheds 90 MW (5%); the other customers are unaffected. Raise the load to ×1.1 (1980 MW) and disconnect the B–X line: B's power is pushed onto B–Y and X–Y, which both overload and trip together 4 seconds later, isolating B. X, Y and Z are left with only plants A and C. Load shedding through the fifth stage (495 MW in total) is not enough, so frequency falls to 47.5 Hz, A and C are also disconnected by protection, and all 1980 MW of customers lose power. At ×1.2, plant A tripping can be survived with load shedding (216 MW shed); with load shedding switched off, everything goes dark.

This is why grids keep margins that look wasteful in normal times: reserve units (Chapter 2), lines running below full load, and relays that shed load automatically are all there for those few seconds. The more solar and wind there is, the less rotational inertia there is (Chapter 1), and frequency falls faster. Grids today therefore require them to provide "synthetic inertia" and fast frequency response through power electronics, or else to keep some synchronous units running. Real blackout investigation reports often run to hundreds of pages, with different causes; this model demonstrates only one of the most common chains.

Power flow uses a DC approximation: only active power is computed, voltage and reactive power are ignored, and each "island" has one frequency. Tripping a line after 4 seconds of overload is there so you can see it; real thermal protection usually takes tens of seconds to tens of minutes, and processes such as voltage collapse and loss of synchronism are not modelled. The first stage of load shedding at 48.8 Hz and its 5% come from the UK. The further 5% for each additional 0.2 Hz fall, and generator protection at 47.5 Hz, are schematic values. I set the line limits so that with load ×1.05, no element overloads when any other one trips. The 6 s governor response time is also a schematic value. For how a solar storm can black out a grid, see [[what-causes-the-northern-lights#ch8|What Causes the Northern Lights?, chapter 8]]. {.take}

## Next time you flip the switch {#ch11}

::: strings
toc: Next time you flip the switch
:::

When you flip the switch, no one knows, yet the whole grid feels it: first the rotors slow a fraction, then the valves, the dispatch and the market respond, one layer after another. {.law}

Back to the opening question. At that moment, the power comes in the first second from the kinetic energy of all the turning generators across the grid (Chapter 1). A few seconds later it comes from the valves governors have opened (Chapter 2), and a few minutes later from output arranged by the operator and automatic generation control (Chapter 3). It rides high-voltage lines (Chapter 4), passes several transformers (Chapter 5), and enters your home from one of the three phases (Chapter 6). Which unit is generating is decided by the queue (Chapter 7), and that queue is being rewritten by the sun and the wind (Chapters 8 and 9). When you see electricity news in future, you can start with three questions.

{.plain .qs}
1. **Who is filling the gap at this moment?** Is it rotational inertia, the governors, automatic generation control, or units the operator started in advance? Each layer works on a different timescale: seconds, minutes, hours. {#q1}
2. **How far does the power travel, and at what voltage?** Line losses follow the square of the current; long distances need high voltage, or HVDC. {#q2}
3. **How steep is the evening ramp, and who takes it?** Solar shaves off the middle of the day, and the evening peak does not shrink at all. What takes the ramp is units that can ramp quickly, and storage. (How this hour's price is set is another question; see [[how-electricity-is-priced#ch2|merit order and marginal pricing]].) {#q3}

With these three questions you can read common phrases yourself:

- "Wind and solar curtailment": at midday, wind and solar are so plentiful that they push net demand below the floor of output, and the surplus power has nowhere to go (Chapters 7 and 8). The negative prices that often appear in the market at the same time are covered in [[how-electricity-is-priced#ch6|negative prices]]. {#w1}
- "Grid frequency anomaly", "under-frequency load shedding": the gap has exceeded the reserve (Chapters 2 and 10). {#w2}
- "UHV", "West-to-East Power Transmission": long distance, so high voltage pulls line losses down (Chapters 4 and 5). {#w3}

The grid is a machine with *no warehouse*: every second, generation and demand must be equal. Frequency is its ledger, and the rotors are its last loose change. The generator farthest from you is also turning in step with the switch in your home. {#sum .sum tag=div}

Related pages: [[how-electricity-is-priced]] (the price side of the same grid) · [[electromagnetic-induction|electromagnetic induction]] (the principle behind generators and transformers) · [[ohms-law|Ohm's law]] · [[power-converters|buck and boost converters]] (how DC is converted in voltage) · [[how-power-reaches-the-cpu]] (the stretch after the socket) · [[carnot-cycle|Carnot cycle]] (the efficiency limit of thermal power plants) · [[inside-a-phone|ten principles inside a phone]] {#links style="margin-top:2em"}

::: footer
**About this page.** Written by Claude Code (claude-opus-5-5) in November 2026. In December 2026, another Claude Code (claude-opus-5-5) session converted it to the site template, checked the sources, added the diagrams, and handed the pricing chapter over to [[how-electricity-is-priced]]. All models are in the page's models.js and can be checked line by line. Numbers marked as coming from "the model" are computed by these models and fixed by the tests in the page's directory; numbers that were looked up have their sources listed below.

**Model sources.** Swing equation, droop governors, reheat turbine and automatic generation control: P. Kundur, *Power System Stability and Control* (1994), chapters 9 and 11; A. Bergen &amp; V. Vittal, *Power Systems Analysis*. Line loss P²R/V², the ideal transformer and the three-phase identities: standard results from electrical textbooks. Storage: dispatch by power, energy and round-trip efficiency. Cascading failure: DC power-flow approximation plus a single-bus frequency model.

**Data looked up.**

Inertia constant H of 2–7 s, load "give" of 1–2, and the US under-frequency threshold of 59.5 Hz (Texas 59.3): P. Denholm et al., *Inertia and the Power Grid: A Guide Without the Spin*, NREL/TP-6A20-73856, May 2020.

Droop no more than 5% (combined-cycle gas turbines no more than 4%): NERC, *Reliability Guideline: Primary Frequency Control*, September 2023 edition, Table 4.2.

Chinese grid frequency deviation limit of ±0.2 Hz (may be relaxed to ±0.5 Hz when the system is small): GB/T 15945-2008. I saw only excerpts on the standards website and did not open the standard itself. Low-voltage 220/380 V: GB/T 156-2017, again seen only as excerpts.

UK blackout of 9 August 2019: Ofgem, *9 August 2019 power outage report*, 3 January 2020.

US transmission and distribution losses of about 5% (2018–2022): EIA, FAQ "How much electricity is lost in transmission and distribution in the United States?", updated November 2023. Transmission voltages of 110 kV and above, and long-distance lines of 115–1200 kV: Wikipedia, "Electric power transmission".

Conductor resistance: Southwire product specification table (Drake 795 kcmil).

War of the currents, Niagara, HVDC: US Department of Energy, *The War of the Currents: AC vs. DC Power*.

Demand, solar and wind curves: CAISO Today's Outlook historical data, 16 July 2024 and 14 April 2024, hourly averages of 5-minute values. "Demand" excludes batteries being charged and pumped-storage pumps (per the notes on CAISO's Today's Outlook page).

Storage round-trip efficiency of 82% (batteries) and 79% (pumped storage), 2019; California batteries at 4.9 GW (April 2023): EIA Today in Energy, 12 February 2021 and 21 June 2023. California batteries at 21,112 MW: California Energy Commission (CEC) press release, 7 August 2026.

Grid scale, reserve, ramp rates and the small-grid parameters are schematic values, marked as such in the text. This page does not discuss energy policy.
:::
