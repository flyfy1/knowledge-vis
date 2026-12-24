---
lang: en
title: How Car Engines and Electric Motors Work: Gas vs Electric · A hands-on essay
desc: How a gas (petrol) engine and an electric motor make torque, why only one needs a gearbox, where the energy goes over 100 km, and which is cleaner.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.kjkg: {v} kJ/kg
u.k: {v} K
u.bar: {v} bar
u.rpm: {v} rpm
u.nm: {v} N·m
u.kw: {v} kW
u.kmh: {v} km/h
u.kg: {v} kg
u.kn: {v} kN
u.s: {v} s
u.kwh: {v} kWh
u.kwhb: {v} kWh
u.l: {v} L
u.gkwh: {v} g/kWh
u.gkm: {v} g/km
u.min: {v} min
u.km: {v} km
:::

# How Car Engines and Electric Motors Work: Gas vs Electric {#hero}

::: strings
kicker: How technology works · Vehicles · A hands-on essay
:::

Over the same hundred kilometres, why does a petrol car need a gearbox and waste more than 70% of its energy, when an electric car doesn’t? {.sub}

**An engine burns petrol (gas, in American English) to make heat, then gets work out of the heat. A motor turns the wheels directly, with current and magnets.** Turning heat into work has a ceiling that no design can get round, and an engine comes near its own best only over a narrow range of speed and load. So a petrol car needs a gearbox to suit the engine, and only about 12%–30% of the energy in the petrol ends up pushing the car along. A motor skips the heat. It pulls hard from a standstill, and it can run backwards as a generator when the car slows. But that is only the account from the tank or the socket to the wheels. Electricity has to be made too, and a coal or gas power station also throws away much of its heat. Chapters 1 to 4 cover the engine and gearbox, and Chapter 5 the motor. Chapters 6 and 7 write down where the energy goes over a hundred kilometres. Chapter 8 follows it back to the oil well and the power station. Chapter 9 is about charging, Chapter 10 about the frontier, and Chapter 11 shows you how to read a spec sheet. {.lead}

This essay was written by an AI. The numbers in the models are worked out live by code on the page. Where a parameter comes from a published test, or is one I picked to make a point, the text says so at that spot. The cars in the examples are there as data, not as buying advice. It helps to know that an expanding gas does work and that squeezing a gas quickly heats it ([[thermodynamics#step1|the first law of thermodynamics]] and [[thermodynamics#step2|adiabatic compression]]), and that friction turns motion into heat ([[mechanical-energy#step2|Mechanical energy, step 2]]). {.note}

## How does a four-stroke engine turn petrol into rotation? {#ch1}

::: strings
toc: Four strokes: petrol into rotation
:::

Squeeze the gas first, then light it, and let it push the piston while it is hot and crowded. The push out gives back more work than the squeeze cost, and the difference is the engine’s output. {.law}

Pump up a bicycle tyre and you have to lean on the handle; let go, and the handle springs back. If the air in the pump were suddenly heated at the bottom of the stroke, it would spring back much harder than you had pushed. That is what an engine does, dozens of times a second.

One cylinder takes four strokes, and two turns of the crankshaft, to finish a round. **Intake**: the piston goes down and draws in air and petrol. **Compression**: the piston comes up and squeezes the mixture to a small fraction of its volume. **Power**: the spark plug fires and the burning gas drives the piston down. **Exhaust**: the piston comes up and pushes the burnt gas out. The connecting rod and crankshaft turn this up-and-down into rotation, just as your legs and the pedals do on a bicycle.

::: diagram dg-strokes keys=dg.strokes
cap: Figure 1. The four strokes. Only the third gives anything out; the other three are carried by the momentum of the crankshaft and by the other cylinders. The yellow dot is the crank pin, showing how far round the crankshaft is. Schematic, not to scale.
aria: Four cylinders side by side. In the first the piston moves down as gas enters from above; in the second it moves up, compressing the gas; in the third there is a spark and the piston is driven down; in the fourth it moves up as exhaust leaves at the top. Below each cylinder is a crankshaft circle.
in: Intake
co: Squeeze
po: Power
ex: Exhaust
:::

Only one stroke in four does the pushing, so cars usually have several cylinders firing in turn. A four-cylinder engine at 2,000 rpm has {=ch1.fires} power strokes a second, which is why it sounds like a hum.

To see how much work one round gives, plot the pressure in the cylinder against its volume. This is a **p–V diagram**. When a gas expands, the area under its curve is the work it does ([[carnot-cycle#step0|step 0 of the Carnot cycle lesson]]). During compression you move left along the lower line, doing work on the gas. After the spark the pressure jumps, and you move right along the upper line while the gas does work for you. The area between the two lines is the net work of the round.

::: diagram dg-loop keys=dg.loop
cap: Figure 2. The loop that one round traces on a p–V diagram. The compression is drawn milder than in a real engine to keep the shape visible; a real loop is taller and thinner. Schematic, not to scale.
aria: Pressure against volume. A lower line rises from right to left, compression. A vertical line at the left end goes up, burning. An upper line falls from left to right, the power stroke. A vertical line at the right end goes down, heat thrown away. The area enclosed is the net work.
p: pressure
v: volume
burn: spark: heat in
push: work out
comp: work spent
work: net work
out: heat leaves
:::

The vertical line on the right holds the main point of this chapter. When the piston reaches the bottom, the gas is still hot and still above outside pressure, but the cylinder has run out of length. All the engine can do is open the exhaust valve and let it go. That heat never gets a chance to push the piston.

The loop here is the idealised one, called the **Otto cycle**. Real burning takes time, the cylinder walls carry heat away, and moving gas in and out takes effort, so the real loop is rounder and smaller. {.take}

## Why can’t a petrol engine be more efficient? {#ch2}

::: strings
toc: Compression ratio and the ceiling
:::

The harder you squeeze, the further the gas can expand, and the more work you get from the same heat. Squeeze too hard and the mixture goes off by itself before the flame arrives, so the compression ratio cannot keep rising. {.law}

The **compression ratio** is the cylinder’s volume with the piston at the bottom, divided by its volume with the piston at the top. A ratio of 13 squeezes 13 parts of volume into 1. The higher the ratio, the further the hot gas expands, the cooler it is when released, and the less heat is lost. In the ideal cycle, compression multiplies the gas’s absolute temperature by r^(γ−1), and expansion divides it by the same number. So the heat thrown away at the bottom is exactly 1 ÷ r^(γ−1) of the heat put in at the spark, and all the rest has become work:

**Efficiency = 1 − 1 ÷ r^(γ−1)**

Here r is the compression ratio and γ is the gas’s adiabatic index, which sets how fast it heats up when squeezed. It is about 1.4 for cold air and lower for hot burnt gas. With cold air, a ratio of 8 gives {=ch2.e8}%, 10 gives {=ch2.e10}% and 13 gives {=ch2.e13}%.

::: lab ch2-model
model.title: Set up an ideal engine
model.how: This is the textbook cycle, with no friction, no heat lost to the walls, and instant burning. First drag the compression ratio and watch the yellow area and the heat thrown away. Then change the heat added: the temperature and the work change, but the efficiency does not. Finally switch to hot gas and see how far the ceiling drops. The red dot in the lower chart is a real engine, measured on a test bench.
gas.lbl: Gas
gas.cold: Cold air, γ = 1.4
gas.hot: Hot burnt gas, γ ≈ 1.3
ctl.r: Compression ratio
ctl.q: Heat added per kg of gas
cv.aria1: Pressure against volume for the ideal Otto cycle. Four lines enclose a sharp-cornered loop whose area is the net work
cv.aria2: Efficiency rising with compression ratio and flattening out. The red dot, the best efficiency measured on a real engine, sits far below the curve
cv.x: volume (share of the largest)
cv.y: pressure (MPa)
cv.burn: heat in
cv.push: work out
cv.comp: squeeze
cv.out: heat out
cv.x2: compression ratio
cv.y2: efficiency
cv.meas: measured best 39.8% (ratio 13)
cv.ideal: ideal (dashed: other gas)
read.eta: Ideal efficiency
read.carnot: Carnot limit, same hot and cold
read.w: Work obtained
read.out: Heat thrown away
read.t2: Temperature after squeezing
read.t3: Temperature after burning
say.low: At a ratio of only {r}, the gas is released before it has expanded much, and <em>{w} of the heat</em> leaves with the exhaust.
say.mid: At a ratio of {r} the ideal efficiency is <em>{e}</em>. After squeezing, before any spark, the gas is already at {t2} K.
say.high: Efficiency reaches <em>{e}</em>, but the gas is at {t2} K before the spark. A petrol mixture that hot is likely to go off before the flame gets there.
:::

Two things stand out. The curve keeps getting flatter: going from 8 to 13 adds about 8 percentage points, and going from 13 to 18 adds only a little over 4. Meanwhile the temperature before the spark keeps climbing. At a ratio of 13, squeezing alone takes the gas to {=ch2.t2} K, about {=ch2.t2c} °C. If the mixture lights itself before the flame reaches it, that is **knock**, and it can wreck a piston. The octane number of petrol measures how well it resists knock. A diesel engine squeezes plain air and injects the fuel only when it is needed, so it escapes this limit and can use higher ratios.

Does this agree with [[carnot-cycle#step4|the ceiling set by the Carnot cycle]]? It does, and neatly. Between the hottest temperature here ({=ch2.t3} K) and the coldest (300 K), a Carnot engine could reach {=ch2.ca}%. The Otto cycle falls well short, because its heat is not all added at the hottest temperature. But put the temperature at the end of compression into the Carnot formula as the hot side, and you get exactly the Otto efficiency. That lesson’s “car-engine scale” example uses 900 K and 300 K and gets 67%, the same as an ideal Otto cycle with a ratio of {=ch2.r900}. That too is a ceiling, not the efficiency of a real car. (The lesson uses a monatomic gas, with γ of 5/3; here we use air.)

How well does a real engine do? The US Environmental Protection Agency put a 2018 2.5-litre petrol engine with a ratio of 13 on a test bench. Its best efficiency was **39.8%**, the highest the agency had then measured for a petrol engine of its kind outside a hybrid. At that ratio the ideal formula gives {=ch2.e13}%. Use the hot-gas value of 1.3 for γ and it drops to {=ch2.h13}%. The rest of the gap is heat lost to the walls, the time that burning takes, and friction.

So the first big loss is settled here. Even at its happiest, a very good petrol engine throws away six-tenths of its energy, and most of the time it is not at its happiest.

The model keeps the gas’s properties fixed, and I chose the heat added, so its temperatures come out too high; use it only to see why efficiency follows the compression ratio. Real engines may also close the intake valve late, so that the gas expands further than it was squeezed (often called the Atkinson or Miller cycle). That saves some of the waste heat without making knock more likely. {.take}

## What is the difference between torque and horsepower? {#ch3}

::: strings
toc: Torque and power
:::

Torque is how hard each push is. Power is how hard times how fast. The strength of a push depends on how much air the cylinder takes in, and breathing is easiest at one particular speed, so the torque curve is high in the middle and lower at both ends. {.law}

When you turn a bolt with a spanner, your force times the length of the spanner is the **torque**, measured in newton-metres. An engine gives its crankshaft the same kind of twist. **Power** is the work done each second, which is torque times rotation speed. In everyday units:

**Power (kW) = torque (N·m) × speed (rpm) ÷ 9549**

One horsepower is about three-quarters of a kilowatt. It is just another unit of power.

A petrol engine burns air and fuel in a fixed proportion. Adding more fuel is easy; getting more air is the hard part. So at full throttle, the strength of each push depends almost entirely on how much air the cylinder has taken in. When the engine turns slowly, the incoming air has little momentum and some of it slips back. When it turns fast, the intake valve is open too briefly to fill the cylinder. Somewhere in between is best. Take away friction, which grows with speed, and you have the familiar curve with a gentle hump.

::: lab ch3-model
model.title: Take a full-throttle torque curve apart
model.how: The breathing and friction curves are illustrative shapes that I chose. I adjusted them so that the default engine meets two published ratings of one 2.5-litre engine, 249 N·m at 4,800 rpm and 151 kW at 6,600 rpm. Drag the engine speed and watch the three parts. Then move the speed of best breathing to its lowest and highest, and see low-speed torque trade against peak power.
ctl.n: Engine speed
ctl.n0: Speed of best breathing
ctl.fr: Friction (against default)
cv.aria: Engine speed along the bottom. The cyan torque curve is slightly humped and falls at high speed. The gold power curve keeps rising until close to maximum speed. The dashed line is the default engine’s torque
cv.x: engine speed (rpm)
cv.y: torque (N·m) / power (kW)
cv.t: torque
cv.p: power
cv.d: default torque
read.ve: How full the cylinder gets
read.ind: Push from the gas (mean pressure)
read.fr: Taken by friction
read.t: Torque now
read.p: Power now
read.pk: Speed of peak torque
say.line: Peak torque <em>{tm} N·m</em> (at {nt} rpm), peak power <em>{pm} kW</em> (at {np} rpm). At 1,500 rpm there is {t15} N·m.
:::

At 3,000 rpm the default engine has {=ch3.t3} N·m but only {=ch3.p3} kW, less than half its peak power. The formula says why: the twist is about the same, but at a lower speed less work gets done each second. To accelerate hard, an engine first has to spin up.

Move the speed of best breathing to 3,500 and torque at 1,500 rpm rises from {=ch3.t15} to {=ch3.lo15} N·m, while peak power falls from 151 to {=ch3.loP} kW. Fixed intake pipes and valves can suit only one range of speeds. Variable valve timing and turbocharging are ways of widening the curve.

One more limit lies off the edge of the chart. Below a few hundred rpm an engine cannot run at all; the effort of the next compression stalls it. **It cannot start pushing from zero.** Much of the next chapter’s gearbox exists because of that.

The model shows full throttle only. In ordinary driving you press the pedal lightly, the throttle blocks the intake, and the pistons have to work to suck air past it. Efficiency then falls far below the best value in Chapter 2. We will see the effect in the energy account in Chapter 6. {.take}

## Why do petrol cars need gears? {#ch4}

::: strings
toc: The gearbox
:::

Gears cannot create power. They can only trade speed for force. An engine’s useful range of speeds is so narrow that several gears have to take turns, or the car could either pull away or cruise fast, but not both. {.law}

Riding a bicycle uphill, you change to a low gear: your feet go round many times for one turn of the wheel, but every push is manageable. On the flat you change up, and your feet turn slowly while the bike goes fast. Cars do the same. It is the same bargain as [[lever-pulley#step2|a lever that saves force and costs distance]]. Ignoring losses, multiply the force and you divide the speed by the same number, so the power stays put.

::: diagram dg-gears keys=dg.gears
cap: Figure 3. A small gear driving a large one turns it slowly with a strong twist, good for pulling away. Gears of nearly equal size turn fast with a weaker twist, good for cruising. Schematic, not to scale.
aria: On the left a small gear drives a much larger one, labelled low gear. On the right two gears of similar size, labelled high gear.
low: Low gear
high: High gear
eng: engine
whl: wheels
lowr: strong, slow
highr: weak, fast
:::

In one real eight-speed gearbox, first gear together with the differential multiplies the engine’s torque by {=ch4.r1}, and eighth by only {=ch4.r8}. Below, the engine from Chapter 3 is connected to those gears, to see how hard the tyres can push back on the road.

::: lab ch4-model
model.title: Eight gears against one motor
model.how: Two powertrains in the same car. One is Chapter 3’s 2.5-litre engine with its own eight gears (ratios from a published bench test); the other is a 160 kW, 340 N·m motor with a single fixed reduction. The car’s weight, the grip limit of the tyres (half the weight), the time per gear change (0.2 s) and the losses in the gears are my settings. Start with all eight gears, then keep only first, then only eighth, and finally switch to the motor.
mode.lbl: Driven by
mode.eight: Eight gears
mode.first: First only
mode.top: Eighth only
mode.motor: Motor
ctl.v: Road speed
ctl.m: Car’s mass
cv.aria1: Road speed along the bottom, driving force at the wheels up the side. Eight short gold curves step down from top left to bottom right, one for each gear. The cyan motor curve is flat, then falls, staying above every gear except first. The red road resistance rises slowly, and a violet dashed line marks the grip limit
cv.aria2: Speed against time under full acceleration from rest, one curve for the chosen powertrain and one for comparison
cv.x: road speed (km/h)
cv.y: force at the wheels (kN)
cv.eng: engine, each gear
cv.mot: motor
cv.road: road load
cv.grip: grip limit
cv.x2: time (s)
cv.y2: speed (km/h)
read.f: Most force available now
read.gear: Gear in use
read.n: Shaft speed
read.road: Resistance on the flat
read.t: 0 to 100 km/h
read.cmp: The other powertrain
gearn: gear {n}
one: single speed
over: past maximum speed
slip: clutch slipping
never: never gets there
say.eight: Each gear covers one stretch of speeds, and together they cover enough. Full acceleration to 100 km/h takes about <em>{t} s</em>, and uses only the first two gears.
say.first: It pulls away hard, but at <em>{v} km/h</em> the engine can turn no faster.
say.top: It can go fast, but it pulls away with a small fraction of first gear’s force and needs <em>{t} s</em> to reach 100 km/h.
say.motor: One ratio covers the whole range and reaches 100 km/h in about <em>{t} s</em>. The same car with the engine and eight gears takes about {e} s.
:::

At 30 km/h, first gear offers {=ch4.f1} kilonewtons and eighth only {=ch4.f8}. (The grip limit is about {=ch4.grip}; anything first gear offers beyond that only spins the wheels.) But first gear runs out of engine speed at {=ch4.v1} km/h, and second at {=ch4.v2} km/h. With first gear alone you could not join a motorway. With eighth alone you would need {=ch4.tTop} seconds to reach 100 km/h, and a moderate hill would defeat you.

What, then, are third to eighth for? Saving fuel. At a steady 110 km/h on the flat, the road resists with only about {=ch4.road110} newtons, or {=ch4.kw110} kW, so no great force is needed. Third gear could hold that speed, with the engine at {=ch4.n3} rpm; eighth does it at {=ch4.n8}. For the same power, turning slowly with a firm push loses less to friction and to sucking in air.

Since an engine cannot start from zero, there also has to be a clutch or a torque converter ahead of the gears, so that the engine can run while the wheels catch up. The model simplifies that stage by using the torque at 1,500 rpm.

Applied to a real 160 kW electric car, with a test weight of about 1.9 tonnes, the same calculation gives {=ch4.leaf} seconds; the maker quotes 6.9. The model is about half a second slow. So use these times to compare one set-up with another, not to check an advertisement. Real electric cars are usually heavier too, so comparing at equal weight flatters them. A train’s wheels are fixed in pairs to one axle, with no differential; for how it turns, see [[how-trains-stay-on-track#ch3|How Do Trains Stay on the Track?, chapter 3]]. For the gears of a bicycle, see [[why-bicycles-stay-upright#ch7|How Do Bicycles Stay Upright?, chapter 7]]. {.take}

## How does an electric motor work, and why is its torque instant? {#ch5}

::: strings
toc: How a motor makes torque
:::

A motor’s force comes from current and magnets, and does not depend on how fast it is turning, so it can give nearly full torque from a standstill. At higher speed the voltage it generates itself pushes back against the supply, and only then does the force fall. {.law}

Hold two magnets near each other and you feel them push or pull without anything moving. A motor makes that force keep going round in a circle.

Start with one wire. A current is moving charge, and charge moving through a magnetic field is pushed sideways ([[magnetic-force#step0|the magnetic force on a moving charge]]). On a wire at right angles to the field, the force is **field strength × current × length of wire**, and it points at right angles to both the wire and the field. Bend the wire into a loop. The current goes out along one side and back along the other, so one side is pushed up and the other down, and together they twist the loop. That twist is torque. Double the current and you double the force (a little less once the iron core nears magnetic saturation).

A car’s motor is built the other way round: the coils are fixed on the outside and the magnets sit on the rotor inside. However hard the magnets push the coils, the coils push the magnets back just as hard, so it is the rotor that gets twisted. This is a permanent-magnet synchronous motor, the commonest kind in electric cars. Some cars use induction motors instead, or replace the rotor’s magnets with powered coils, but there too two magnetic fields twist against each other. Try it on the 340 N·m motor from Chapter 4. If its rotor had a radius of 8 centimetres (a round figure of mine), the forces along its rim would add up to about {=ch5.rim} newtons, enough to lift over 400 kilograms.

But with a steady current the rotor would never complete a turn. Like a compass needle, it would swing into line with the coils’ field and stop. Lined up, there is no twist at all; the twist is greatest when the two fields are 90° apart:

::: diagram dg-lead keys=dg.lead
cap: Figure 4. The green arrow is the field made by the coils, the red arrow the rotor’s magnet. Torque is proportional to the sine of the angle between them, and the gold bars are drawn to that rule. Only the force between magnets and coils is counted, not the extra torque that comes from the shape of the iron.
aria: Three circles. In the first the two arrows are lined up and the torque is zero. In the second they are forty-five degrees apart and torque is about seventy per cent of its maximum. In the third they are ninety degrees apart and torque is greatest.
a0: lined up
a45: 45° apart
a90: 90° apart
t0: no twist
t45: about 70%
t90: strongest
coil: coils’ field
mag: rotor magnet
:::

So the coils’ field has to rotate too, always staying ahead of the rotor. This is done by feeding three sets of coils with [[how-electricity-reaches-you#ch6|three-phase alternating current, each phase a third of a cycle behind the last]]. As the current in one set fades, the next is building, and the combined field travels round the ring. The controller always knows where the rotor is and keeps the field about 90° ahead of it, so the twist stays at full strength. (Most real car motors bury the magnets inside the iron, and the shape of the iron adds some torque of its own, called reluctance torque. The best angle is then somewhat more than 90°. That extra share is left out here.)

::: diagram dg-motor keys=dg.motor
cap: Figure 5. Cross-section of a permanent-magnet synchronous motor. The three colours are the three phases. As their currents rise and fall in turn, the field travels round the ring and the rotor follows. One pair of magnetic poles is drawn; car motors have several. Schematic, not to scale.
aria: Cross-section of a motor. Six coils in three colours sit round the outside, with a two-coloured magnet on the rotor in the middle. A green arrow shows the magnetic field going round.
st: stator coils
st2: three phases
ro: rotor magnet
ro2: to the wheels
fld: moving field
fld2: drags the rotor
:::

There is no compression, no spark and no minimum speed: with the rotor standing still, current can still flow and the field can still twist. An inverter chops the battery’s direct current into three-phase alternating current and controls its size and timing. That is what changes when you press the pedal.

So why does the force fall at speed? Because magnets sweeping past the coils change the magnetic flux through them, and that induces a voltage ([[electromagnetic-induction#step1|electromagnetic induction]]) that opposes the supply. It is called the **back-EMF**, and it grows with speed. At some speed it uses up the battery’s voltage and no more current can be forced in. To go faster still, the controller sends an extra current that weakens the magnetic field. That buys speed at the cost of torque. The curve therefore has two parts. In the first, current is the limit and torque is flat. In the second, voltage and power are the limit, so torque falls in inverse proportion to speed and power stays roughly level.

::: diagram dg-mcurve keys=dg.mcurve
cap: Figure 6. The motor from Chapter 4, drawn from the model’s numbers: a level 340 N·m to about 4,500 rpm, then a constant 160 kW up to about 10,600 rpm (worked out from the published top speed of 157 km/h). In a real motor, power also sags a little at high speed.
aria: Motor speed along the bottom. The cyan torque line is flat and then falls; the gold power line rises and then levels off. A dashed line marks where the two parts meet.
t: torque
p: power
x: motor speed
cur: current limit
vol: voltage limit
:::

Go back to the lab in Chapter 4 and switch to the motor. It gives {=ch5.f0} kilonewtons at the wheels from rest, stays level to {=ch5.vb} km/h, then falls gently. Apart from the short stretch of first gear, this one line lies above everything the engine’s gears can do. That is why electric cars don’t need a multi-speed gearbox. They do have gears, but only one fixed reduction. At 130 km/h the motor is already turning at {=ch5.n130} rpm, which it can stand.

This also corrects a common claim. Electric cars are not quick off the line because a motor always has more force. Look at the far left of the chart: the engine’s first gear is actually higher, and beyond what the tyres can grip, while the motor sits just under that limit. In the first instant the two are about equal. The motor’s advantage is that its force is there at once, with no gear changes and no waiting for the engine to spin up.

Efficiency differs as well. Oak Ridge National Laboratory in the US took apart and tested the drive system of a 2012 production electric car. The motor’s peak efficiency was above 97%, and the inverter’s above 99% at high speed. With no heat stage, the ceiling of Chapter 2 does not apply.

Holding a large force makes a motor hot, so peak torque is usually available only briefly, and at low speed and light load a motor falls short of its best efficiency. A few electric cars do have two gears, to combine very hard launches with very high top speeds. {.take}

## Where does a car’s energy go over 100 km? {#ch6}

::: strings
toc: The account for 100 km
:::

Moving similar cars takes similar work at the wheels. Nearly all the difference between petrol and electric arises before the energy reaches the wheels. {.law}

Think of pushing a shopping trolley. Rolling it takes a little effort. Going fast means shoving air aside. And each time you stop, the effort of getting it moving is wasted and has to be spent again. A car has the same three items: **rolling** (including drag in the bearings), **air** and **brakes**. Everything else is spent by the powertrain on itself.

We can work this out from public data. For each model it tests, the US Environmental Protection Agency publishes the car’s resistance coefficients and test weight, and it also publishes the second-by-second speed of the test drive. Add up the force needed against resistance and for acceleration, second by second, and you have the work done at the wheels. Compare that with the measured fuel or electricity, and you know how much the powertrain used.

::: lab ch6-model
model.title: An energy ledger for every 100 kilometres
model.how: Three powertrains in the same body, with resistance coefficients from a small SUV. The electric version is 283 kg heavier, as in the real test weights. “City” and “Highway” are the agency’s two standard drives, with no air conditioning. Look at the lengths of the three bars, then change the route. Finally choose “Steady” and drag the speed. The powertrains are straight-line models with only two to four parameters, each set from the test results of a single car; the text below says how accurate they are.
pt.lbl: Powertrain
pt.petrol: Petrol
pt.hybrid: Hybrid
pt.ev: Electric
prof.lbl: Route
prof.city: City
prof.hwy: Highway
prof.steady: Steady
ctl.v: Steady speed
ctl.load: Extra load
ctl.drag: Air drag (against default)
ctl.regen: Recover energy when braking (hybrid and electric)
cv.aria1: Three stacked horizontal bars for the energy used per 100 kilometres by a petrol, a hybrid and an electric car, each split into rolling, air, brakes and powertrain loss. The petrol bar is longest and is mostly powertrain loss
cv.aria2: Energy per 100 kilometres against steady speed for the three cars. The petrol curve is lowest in the middle; the electric curve rises all the way
cv.x: steady speed (km/h)
cv.y: energy per 100 km (kWh)
leg.roll: Rolling and bearings
leg.air: Air resistance
leg.brake: Heat in the brakes
leg.loss: Powertrain loss
read.in: Energy from tank or socket
read.pos: Work done at the wheels
read.sh: Share that reaches the wheels
read.brake: Turned to heat by braking
read.loss: Lost in the powertrain
read.l: As litres of petrol
say.petrol: It uses <em>{i} kWh</em> of petrol, but does only {w} kWh of work at the wheels. {l} kWh turns to heat before getting that far.
say.hybrid: It uses <em>{i} kWh</em> of petrol and does {w} kWh of work at the wheels. {b} kWh still ends up as heat in the brakes.
say.ev: It takes <em>{i} kWh</em> from the socket and does {w} kWh of work at the wheels, part of it with energy recovered in braking and used again.
:::

Start with the work at the wheels: {=ch6.wC} kWh in the city and {=ch6.wH} kWh on the highway, the same for petrol and hybrid. The heavier electric car needs {=ch6.wCe} and {=ch6.wHe}. There is not much in it. (A litre of petrol holds about {=ch6.kwhL} kWh of energy.)

Now look at the energy paid for that work:

::: diagram dg-led keys=dg.led
cap: Figure 7. The same body in city driving, per 100 km. Lengths are drawn from the model: petrol {=ch6.pC} kWh, hybrid {=ch6.hC} kWh, electric {=ch6.eC} kWh from the socket. This counts from the tank and the socket only; losses in power stations and refineries come in Chapter 8.
aria: Three stacked horizontal bars. The petrol bar is longest and mostly grey powertrain loss; the hybrid bar is a little over half as long; the electric bar is the shortest.
petrol: Petrol
hybrid: Hybrid
ev: Electric
roll: rolling
air: air
brake: brake heat
loss: powertrain loss
:::

The petrol car uses {=ch6.pC} kWh in the city and {=ch6.pH} on the highway, and only {=ch6.shC}% and {=ch6.shH}% of that reaches the wheels, to be spent on rolling, air and brakes. The US government’s fueleconomy.gov gives a range of 12%–30%, depending on the drive. For hybrids it gives 24%–38%, and the model gives {=ch6.shhC}% and {=ch6.shhH}%. For electric cars, counted from the socket and counting recovered energy only once, it gives 60%–66% in the city and 71%–73% on the highway; the model gives {=ch6.seC}% and {=ch6.seH}%. For both petrol and electric cars, the model’s highway figure is a little above the published range.

Didn’t Chapter 2 say a good petrol engine reaches nearly 40%? The trouble is that it spends most of its time with little to do. The petrol car’s data fit a straight line: **fuel power = a fixed overhead + a part proportional to power at the wheels**. The proportional part corresponds to {=ch6.marg}%. That is not the engine’s overall efficiency. It says only how much extra petrol an extra unit of work at the wheels costs, which is why it can be higher than 39.8%. The real drag on the total is the overhead, about {=ch6.idle} kW, close to {=ch6.idleL} litre of petrol every hour, spent on the engine’s own friction, on drawing in air, and on starting from cold. Town driving is slow, so a hundred kilometres takes {=ch6.hC2} hours, and the overhead alone comes to {=ch6.idC} kWh. On the highway it takes {=ch6.hH2} hours and {=ch6.idH} kWh. **Petrol cars are thirsty in town above all because the engine is running with little to do.**

This also explains why hybrids save fuel. When the car is slow or stopped, a hybrid switches its engine off and drives on the motor. When it does run the engine, it gives it more to do and stores the surplus in the battery.

How accurate is the model? Each of the three sets of parameters comes from one car, so of course it fits those three, and that proves nothing. The real test is the other cars in the agency’s 2025 list: {=ch6.np} petrol, {=ch6.nh} hybrid and {=ch6.ne} electric versions (up to 200 horsepower and a test weight of about 1.8 tonnes for cars with engines, up to about 2.4 tonnes for electric ones). Four-fifths of the errors fall between {=ch6.ipLo}% and {=ch6.ipHi}% for petrol, {=ch6.ihLo}% and {=ch6.ihHi}% for hybrids, and {=ch6.ieLo}% and {=ch6.ieHi}% for electric cars. The worst cases come out {=ch6.ipW}%, {=ch6.ihW}% and {=ch6.ieW}% too low. More powerful petrol cars are not included, and the model underestimates them by more. So it is good enough to show why the three powertrains differ so much, but not to compare two similar cars. {#p.err}

These are laboratory figures, at a comfortable temperature with the air conditioning off, and they are lower than on real roads. The International Council on Clean Transportation (ICCT) puts real-world petrol consumption in Europe about 21% above the WLTP test, and real-world electricity use about 25% above. Hard cold widens the gap. An electric car has little waste heat to warm the cabin, and in very cold city driving auxiliaries can take more than 40% of the energy, according to fueleconomy.gov. “Rolling” here comes from fitting a resistance curve, so it includes bearings and other drag as well as the tyres. {.take}

## How does regenerative braking work, and why does range drop on the motorway? {#ch7}

::: strings
toc: Brakes and wind
:::

Every stop turns the energy of the moving car into heat. Air resistance is a force that grows with the square of speed. Much of the first can be recovered; none of the second can. {.law}

A 1.7-tonne car at 50 km/h carries about {=ch7.ke} watt-hours of kinetic energy. Stop it with ordinary brakes and all of it becomes heat in the discs ([[mechanical-energy#step5|why doubling your speed makes the braking distance four times as long]]). Then the lights change, and you pay for it again.

On Chapter 6’s city drive this is no small matter. Of the {=ch6.wC} kWh of work the petrol car does at its wheels in a hundred kilometres, {=ch7.neg} kWh, or {=ch7.negS}%, is later removed by braking. On the highway drive it is only {=ch7.negH}%.

A motor can run in reverse. Let the car push the wheels and the wheels turn the motor, and it becomes a generator. An induced current always opposes the motion that causes it ([[electromagnetic-induction#step2|Lenz’s law]]), so generating electricity also slows the car. This is **regenerative braking**. When an electric car slows noticeably as you lift off the pedal, this is what you are feeling.

::: diagram dg-hyb keys=dg.hyb
cap: Figure 8. One common hybrid layout. The engine can drive the wheels directly or charge the battery. The motor draws on the battery to drive the car, and sends energy back when the car slows. Take away the engine and you have an electric car. Schematic; makers connect the parts in different ways.
aria: Four boxes, engine, battery, motor and wheels. Gold arrows run from the engine to the wheels and to the battery, cyan arrows from the battery through the motor to the wheels, and green arrows from the wheels back through the motor to the battery.
eng: Engine
bat: Battery
mot: Motor
whl: Wheels
drive: direct drive
rec: recovered
chg: charging
:::

Untick “Recover energy when braking” in the Chapter 6 lab. In the city the electric car goes from {=ch7.eYes} to {=ch7.eNo} kWh, and the hybrid from {=ch7.hYes} to {=ch7.hNo} kWh. In proportion, the hybrid gains less, because its battery and motor are small and cannot catch as much.

Recovery is not free. Energy is lost on the way from the wheels to the battery, and again on the way back. When you brake very hard, or the battery is full, the friction brakes still have to help. With the model’s parameters, about {=ch7.rt}% of the energy of braking comes back to push the car again. So driving smoothly still beats rushing and recovering: the cheapest energy is the energy that never passed through the brakes.

On the motorway the opponent is the wind. A car has to push aside a stretch of air every second. Go twice as fast and you hit twice as much air and must shove each bit twice as quickly, so **the force is four times as large**. Over the same hundred kilometres, the energy spent on air is also four times as large: {=ch7.air50} kWh at 50 km/h and {=ch7.air100} kWh at 100. Power multiplies by speed once more, which makes it eight times. By 110 km/h, air takes {=ch7.airS}% of the work at the wheels.

Set the lab to “Steady” and drag from 90 to 130 km/h:

- The electric car goes from {=ch7.e90} to {=ch7.e130} kWh per 100 km, {=ch7.eX}% more, and saves {=ch7.min} minutes. {#v1}
- The petrol car uses {=ch7.pX}% more. It rises less, but not because the car is more efficient: going faster spreads the fixed overhead over more distance. {#v2}
- The petrol car’s curve is lowest in the middle, at about {=ch7.pBest} km/h. The electric car has very little overhead, so in the model slower is thriftier all the way down to about 25 km/h. A real car also has to run its heating, cooling and electronics, so crawling along costs energy too. {#v3}

That is why an electric car’s range shrinks so visibly on the motorway, while a petrol car is thirstiest in town.

Above the top speed of the highway test (about 96 km/h), the curves for the two cars with engines simply extend the straight line. They leave out the extra friction of higher engine speeds, so real consumption would be higher still. At steady motorway speeds the model also caps the hybrid at the petrol car’s line, so it is never worse. In a headwind, the speed that counts for drag is the car’s speed relative to the air. {.take}

## Are electric cars really cleaner if the electricity comes from coal? {#ch8}

::: strings
toc: Back to the well and the power station
:::

An electric car moves the burning from the car to the power station. Whether that is cleaner depends on how the electricity is made. On most of today’s grids it is; on a grid that burns almost nothing but coal, it may not be. {.law}

Comparing only socket and tank is unfair to the petrol car. A power station that burns fuel is a heat engine as well, under the same kind of ceiling as in Chapter 2. In US Energy Information Administration data for 2025, combined-cycle gas units turned on average {=ch8.gas}% of their fuel’s heat into electricity when tested at full load, and coal units {=ch8.coalE}%. In everyday running, at part load, they do somewhat worse.

So there are three ways of counting, and they need keeping apart. **Tank-to-wheel** looks only at the car. **Well-to-wheel** adds drilling, refining, generating and transmission. **Life-cycle** also adds making the car and its battery, and scrapping them. Chapter 6 was the first kind. The model in this chapter is the second.

::: diagram dg-chain keys=dg.chain
cap: Figure 9. The two energy chains. Look only at the car, and an electric one emits nothing. Count the whole chain, and petrol gains drilling and refining, while electricity gains generation and transmission. Schematic.
aria: Two rows of boxes. The upper row is well, refinery, transport and car; the lower row is fuel, power plant, grid and car. Lines underneath mark which part is upstream and which is the tailpipe.
oil: Petrol
ele: Electricity
w1: Well
w2: Refinery
w3: Delivery
w4: Car
e1: Fuel
e2: Plant
e3: Grid
e4: Car
up: upstream
tail: tailpipe
all: all of it is upstream
:::

Energy first. In Chapter 6 the electric car took {=ch6.eH} kWh from the socket on the highway drive. If all of that came from gas plants, with 6% lost in transmission, they would burn {=ch8.gH} kWh of gas. Coal plants would burn {=ch8.cH} kWh of coal. On the same drive the petrol car burns {=ch6.pH} kWh of petrol and the hybrid {=ch6.hH}. **On the highway, an electric car run on gas power uses about as much fuel as a hybrid, and one run on coal power uses more than the petrol car.** In the city they separate: {=ch8.gC} kWh of gas against {=ch6.pC} kWh of petrol. (Power-station efficiency is based here on the fuel’s higher heating value and petrol on its lower one, which counts against electricity. On the same basis the gas figures would be about a tenth lower and the coal figure about a twentieth lower, and both conclusions would stand. Energy used in refining, and in extracting gas and coal, is left out.)

The real advantage lies elsewhere: electricity can be made without burning anything. So now compare greenhouse gases.

::: lab ch8-model
model.title: Emissions per kilometre depend on the grid
model.how: The default consumption figures are the ICCT’s real-world estimates for medium-sized cars sold in Europe in 2023, with charging losses included. Grid figures are for 2025, with another 6% lost in transmission. Burning petrol emits 73.4 g per megajoule, and extraction and refining add 19.9 g (CO₂ equivalent). Pick a grid, or drag its carbon intensity, and see when the cyan line crosses the gold and the red. Making the car and the battery is not included.
grid.lbl: Pick a grid
grid.nor: Norway
grid.eu: EU
grid.us: US
grid.world: World average
grid.china: China
grid.india: India
grid.coal: All coal
ctl.g: Carbon intensity of the grid
ctl.p: Petrol car, per 100 km
ctl.h: Hybrid, per 100 km
ctl.e: Electric car, per 100 km
cv.aria1: The grid’s emissions per kilowatt-hour along the bottom, emissions per kilometre up the side. Petrol and hybrid are level lines. The electric car is a sloping line from zero that crosses the hybrid line and then the petrol line at high carbon intensity
cv.x: grid carbon intensity (g CO₂e/kWh)
cv.y: emissions per km (g CO₂e)
cv.p: petrol (dashed: tailpipe)
cv.h: hybrid
cv.e: electric
read.p: Petrol car
read.h: Hybrid
read.e: Electric car
read.beh: Break-even grid, hybrid
read.bep: Break-even grid, petrol
read.tail: Petrol, tailpipe only
say.low: On this grid the electric car causes <em>{e} g</em> per kilometre, less than the hybrid’s {h} g and the petrol car’s {p} g.
say.mid: The electric car causes <em>{e} g</em> per kilometre, less than the petrol car’s {p} g but more than the hybrid’s {h} g.
say.high: The electric car causes <em>{e} g</em> per kilometre, more than the petrol car’s {p} g.
:::

The petrol car comes to {=ch8.p} grams per kilometre: {=ch8.tail} from the tailpipe and {=ch8.up} before the petrol reaches the pump. The hybrid comes to {=ch8.h}. On the world’s average electricity in 2025 (458 g per kWh), the electric car comes to {=ch8.e}. In the EU it is {=ch8.eu}, in China {=ch8.cn} and in India {=ch8.in}. On coal power alone it would be {=ch8.coal}, more than petrol.

The electric car breaks even with the hybrid at about {=ch8.beH} g per kWh, and with the petrol car at about {=ch8.beP}. Most countries’ averages are below both. But regions and hours of the day can differ a lot, and the extra unit of electricity that one more electric car draws need not be an average one.

Making the battery causes emissions too. For the EU, the ICCT estimates that building an electric car emits about 40% more than building a petrol car, and that about 17,000 km of driving makes up for it. Counting manufacture, maintenance and a grid that gets cleaner over the years, medium-sized cars sold in the EU in 2025 come to about 235 g per kilometre over their lives for petrol, 188 g for a hybrid and 63 g for electric. On a grid that leans more on coal, the gap would be much smaller and the payback longer.

The grid figures are from Ember, are life-cycle estimates, and are national averages over a year. The default consumption figures stand only for medium-sized cars in Europe; move the sliders to match your own case. How to put a price on these emissions is the subject of [[what-carbon-should-cost#ch1|another essay]]. {.take}

## Why does EV charging slow down after 80%? {#ch9}

::: strings
toc: The slow end of charging
:::

Forcing a large current into a nearly full battery damages it, so the charger has to keep turning the current down. The last fifth often takes longer than the three-fifths before it. {.law}

Think of people filling a cinema. The first ones sit anywhere; the last few dozen have to hunt for a seat. Lithium ions squeezing into graphite are in the same position. The voltage reaches its limit first, and from then on the current can only be let down gradually. This is called constant current, then constant voltage. [[why-batteries-hold-so-little#ch5|Chapter 5 of the battery essay]] works out why, starting from a single particle, and what goes wrong if you force it. In its model, charging at 1C (the current that would fill the battery in an hour) takes 53 minutes to reach 80% and 103 minutes to fill up.

In a car, the maker slows things down even earlier, to look after temperature and battery life. The result is a power curve that is level at first and then falls. In August 2025 the British magazine Auto Express tested ten cars at the same charging site and timed nine of them from 80% to full. That last 20% took 15 to 74 minutes, and in seven of the nine it took longer than the 60% added before it. Two did far better, at about a quarter of an hour, so this is no fixed law: the battery and its control strategy can improve it a good deal.

::: lab ch9-model
model.title: On a long trip, how full should you charge?
model.how: I simplified the power curve: level at first, then past a “knee” a straight line down to 12 kW. The defaults are set to resemble a 78 kWh car in the test above. Every stop starts at 10% and costs another 6 minutes for leaving and rejoining the road (my assumption). Energy use comes from Chapter 6’s steady-speed model. Drag the charging target and see where total time is lowest in the lower chart; then raise the peak power and see which way the lowest point moves.
ctl.s1: Charge up to
ctl.peak: Peak power
ctl.knee: Charge level where power starts to fall
ctl.kwh: Battery capacity
ctl.v: Motorway speed
cv.aria1: Charge level along the bottom, charging power up the side. The curve is level, then falls in a straight line after the knee. The part from 10% to the target is shaded
cv.aria2: The charging target along the bottom, and total time per 100 kilometres, driving plus charging, up the side. The curve is lowest in the middle: charging too little or too much is slower. A green dot marks the fastest choice
cv.x: charge level
cv.y: charging power (kW)
cv.x2: charge up to
cv.y2: total time per 100 km (min)
read.t: From 10% to the target
read.last: From 80% to 100%
read.avg: Average power
read.km: Distance gained per stop
read.tot: Total time per 100 km
read.best: Fastest target overall
say.line: Charging to {s} takes <em>{m} min</em> and buys {km} km. For total time, the fastest target is <em>{b}</em>; your choice costs {x} min more per 100 km.
:::

The default car takes {=ch9.t80} minutes from 10% to 80%, and another {=ch9.t100} to reach 100%. Check that against the measurement: the real car took 27 minutes to add 60% from 16%, and the model says {=ch9.m1}; its last 20% took 28 minutes, and the model says {=ch9.t100}. That is within about a tenth, good enough for so simple a curve.

So on a long trip it is quickest to leave at about {=ch9.best}% and stop more often. Going to 80% costs only {=ch9.x80} minutes more per 100 km, hardly any difference. Insisting on a full battery costs {=ch9.x100} minutes more per 100 km. Raise the peak to 250 kW and the first part shrinks to {=ch9.t250} minutes, but the last fifth still takes {=ch9.t250b}. **More peak power does not rescue the end of the charge.**

Charging slowly at home overnight is a different matter. The power is so much lower that the battery copes easily, and you will hardly notice any slowing at the end.

Real curves often come down in steps, and they shift with battery temperature; a cold car can be much slower. The model leaves out queues and chargers that cannot deliver enough power. {.take}

## What is next for engines and electric cars? (2026) {#ch10}

::: strings
toc: The frontier
:::

Engines are still creeping towards the ideal cycle. On the electric side, motors are already close to as good as they can be, and the hard problems are the battery, charging, and where the electricity comes from. {.law}

The items below are sorted by strength of evidence, from sources available on 23 December 2026. Where a figure is the maker’s own, I call it a claim.

### Established {#h.est .sub3}

- **Engines built for hybrids.** If the engine works only where it is efficient, and is switched off or helped by the motor the rest of the time, designers can use higher compression and a longer expansion stroke. The account in Chapter 6 shows why this works: what it mostly saves is the fixed overhead. {#e1}
- **Efficient electric drive.** A production motor of 2012 already peaked above 97%. What remains to be saved is the last few per cent; there is more to gain in weight, in cost and in using less rare-earth metal. {#e2}

### Demonstrated, and still moving {#h.demo .sub3}

- **A petrol engine at 45%.** A Honda technical paper of 2015 reports a research engine that reached 45.2% on regular petrol, with a compression ratio of 17 and a large share of exhaust gas recirculated. That is one best operating point, not an average over a hundred kilometres, and it is not a production engine. {#d1}

### Claimed by makers, or still contested {#h.claim .sub3}

- **A production petrol engine at 48%.** In April 2026 Geely claimed a peak thermal efficiency of 48.41% for its hybrid engine, with a compression ratio of 15.5. I found no published independent test report. {#c4}
- **Charging in minutes.** In March 2026 BYD claimed that its new battery, on a 1,500 kW charger, goes from 10% to 70% in 5 minutes and to 97% in 9. I found no independent test. If it holds up, it shortens the very stretch that Chapter 9 found hardest. It asks a lot of the grid as well: 1,500 kW is more than nine times the peak power of the motor in Chapter 4. {#c5}
- **All-solid-state batteries.** Toyota is aiming to have them in cars in 2027 or 2028. CATL said in October 2026 that it was making trial cells of 20 amp-hours, with small-scale production in 2027 and mass production only around 2030. These are plans, not products you can buy. For what makes them hard, see [[why-batteries-hold-so-little#ch9|Chapter 9 of the battery essay]]. {#c1}
- **E-fuels.** Make hydrogen with clean electricity, combine it with carbon dioxide into petrol, and existing cars can burn it. The price is energy: studies cited by the ICCT put it at about 2 units of electricity for each unit of fuel. By Chapter 6’s highway figures, a petrol car would then need {=ch10.ef} kWh of electricity for a hundred kilometres, about {=ch10.efx} times as much as an electric car. E-fuels are more likely to go where batteries are hard to fit, such as long-haul aircraft and ships. {#c2}
- **Hybrid or fully electric?** Chapter 8 shows that the answer depends on the grid, the distance driven and the access to charging, and on how fast the grid gets cleaner. That mixes facts with forecasts. When you read a flat verdict, first look for the electricity it assumes. {#c3}

This is not a list of every company’s progress, and I have not checked the makers’ test conditions. This chapter will date faster than the others. {.take}

## How do you read a car’s spec sheet? {#ch11}

::: strings
toc: Reading a spec sheet
:::

Every number on a spec sheet is one point from an earlier chapter. Ask what conditions it was measured under, and only then compare it with another car’s. {.law}

{.qs}
- **The speed quoted after peak torque.** An engine’s sheet might say “249 N·m @ 4,800 rpm”, meaning you have to spin it that fast to get it. A motor with a single figure usually has it from near standstill. You cannot compare the two torques directly, because the gearing comes in between; compare the force at the wheels (Chapter 4). {#q1}
- **Power and torque check each other.** Torque × rpm ÷ 9549 = kilowatts. A 340 N·m motor reaches 160 kW at about 4,500 rpm, and beyond that power is what counts (Chapter 5). For motorway speed and overtaking, look at power; for the feel of a light press on the pedal, look at torque. {#q2}
- **Compression ratio.** Higher usually means more efficient, and fussier about octane (Chapter 2). “Thermal efficiency 4x%” is one best operating point; for real driving look at the fuel consumption. {#q3}
- **Consumption, and the test behind it.** Results from WLTP, the US EPA and China’s CLTC cannot be compared with one another, and real driving often uses more. Compare within one standard. If you do a lot of motorway driving, look for a measured figure at a steady 120 km/h (Chapter 7). {#q4}
- **Converting petrol and electricity.** A litre of petrol is about {=ch6.kwhL} kWh. A 78 kWh battery holds only as much as {=ch6.eq} litres of petrol, yet it can take a car several hundred kilometres, thanks to the account in Chapter 6. It also weighs far more than {=ch6.eq} litres of petrol, for the reasons in [[why-batteries-hold-so-little#ch2|the battery essay’s chapter on energy per kilogram]]. {#q5}
- **Fast charging: look past the peak.** Ask how many minutes it takes from 10% to 80%, then at what temperature and on what charger (Chapter 9). {#q6}
- **Weight and drag.** If you mostly drive in town, weight matters, because you push it up to speed again and again. On the motorway, drag matters. A roof box adds drag: according to fueleconomy.gov, a large, blunt one can cut the distance per litre by 10%–25% at 105–120 km/h, so take it off when it is empty. Soft tyres add rolling resistance. {#q7}

In one sentence: an engine has to turn fuel into heat and then get work out of the heat, most of what it wastes is gone before the wheels, and a gearbox is there to keep it near a good speed; a motor skips the heat, and leaves the hard problems to the battery and the power station. {#sum .sum}

::: footer
**Sources** (opened and checked on 2026-12-23 unless noted). Engine: Kargul et al., SAE 2019-01-0249 (US EPA bench test of a 2018 2.5-litre A25A-FKS engine). Gear ratios: SAE 2020-01-1286 (EPA, UB80E). Motor: T. Burress, Oak Ridge National Laboratory, 2013, on the 2012 Nissan LEAF; power, torque and the 6.9 s in Chapters 4 and 5 are from Nissan Australia’s MY23 LEAF e+ specification sheet, and the reduction ratio from the EPA test list. The motor’s maximum speed is worked out from the published top speed. Resistance coefficients, test weights, fuel and electricity use: US EPA test car lists for 2025 and 2026 (Hyundai Kona petrol and electric, Kia Niro hybrid and electric, Toyota Corolla and Corolla Cross, Honda Civic hybrid, Nissan LEAF). Speed traces: EPA UDDS and HWFET; city results for cars with engines are from the FTP, which is the UDDS plus a repeat of its first part with a warm engine. For electric cars the test lists’ consumption column sometimes holds kWh per 100 miles and sometimes MPGe; the cars used in the text were checked against fueleconomy.gov’s unadjusted figures. Ranges for where the energy goes, very cold weather, octane, roof boxes and tyre pressure: fueleconomy.gov (the site was down that day; I read the Internet Archive’s copies from 2025).

Real-world consumption, fuel emission factors and life-cycle results: ICCT, *Life-cycle greenhouse gas emissions from passenger cars in the European Union: A 2025 update*. Grid carbon intensity: Ember, via Our World in Data (2025); the 1,023 g per kWh for all coal is from UNECE (2022), as given in the ICCT report. Power-station heat rates: US Energy Information Administration, *Electric Power Annual*, table 8.2 (2025). Charging test: Auto Express, 5 August 2025. Frontier: Honda R&D Technical Review, vol. 27 no. 2; DieselNet, 13 April 2026 (Geely); CarNewsChina, 5 March 2026 (BYD); Electrek, 28 October 2026 (CATL, Toyota).

**Models.** Chapter 2: air-standard Otto cycle starting at 300 K and 100 kPa. Chapter 3: a balance of mean effective pressures with illustrative breathing and friction curves. Chapters 4 and 5: full acceleration computed in small time steps. Chapters 6 and 7: resistance A + Bv + Cv² plus inertia, added up along the speed trace, with linear powertrain models set from one car each (Kia Niro hybrid, Kia Niro electric, Hyundai Kona petrol). Chapter 8: consumption times emission factors. Chapter 9: level then falling power, integrated over charge.

Written by Claude Code (claude-opus-5-6) and independently reviewed by a separate Claude Code (claude-opus-5-6) session on 2026-12-23. For understanding only, not advice on buying, modifying or repairing a car.
:::
