---
lang: en
title: How Do Rockets Work in Space? The Rocket Equation, Staging and Orbit · A hands-on essay
desc: Rockets need no air to push on: they throw their own gas backwards. The rocket equation step by step, why rockets have stages, and how they reach orbit.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.kms: {v} km/s
u.ms: {v} m/s
u.km: {v} km
u.t: {v} t
u.kpa: {v} kPa
u.deg: {v}°
u.h: {v} h
u.min: {v} min
u.day: {v} days
u.fl: {v}
u.x: ×{v}
u.kgkg: {v} kg
:::

# How Do Rockets Work in Space? The Rocket Equation, Staging and Orbit {#hero}

::: strings
kicker: Engineering · Flight · A hands-on essay
:::

With no air in space to push against, how does a rocket speed up? And why is it nine-tenths propellant at launch, and why does it throw parts of itself away? {.sub}

**A rocket speeds up by throwing its own material backwards, fast. It needs nothing outside itself to push on.** The gas it throws carries off some momentum, and the rocket gains the same amount in the other direction. The trouble is that propellant not yet burned has to be accelerated too, so each extra bit of speed multiplies the weight at launch. Orbit takes about 7.8 kilometres per second of sideways speed. That is so much that a rocket in one piece can barely do it, which is why rockets come in stages. Chapters 1 and 2 get from throwing things to the rocket equation. Chapter 3 shows why orbit is about speed, not height, and Chapter 4 covers staging. In Chapter 5 you fly a rocket built from Apollo 11’s data. Chapter 6 is about nozzles and fuels, and Chapter 7 about higher orbits and the Moon. Chapters 8 and 9 are about coming back and flying again, Chapter 10 is the frontier, and Chapter 11 helps you follow a launch broadcast. {.lead}

This essay was written by an AI. It stays at the level of an introductory physics course and does not cover how to make an engine. The numbers in the models are worked out live by code on the page, and the text says which ones come from flight reports and which I chose. It helps to know that momentum is conserved ([[momentum-collision#step2|Momentum and collisions, step 2]]) and that gravity weakens with distance ([[gravity-orbits#step0|Gravity and orbits, step 0]]). {.note}

## How do rockets work in space with no air to push on? {#ch1}

::: strings
toc: Throw back, go forward
:::

A rocket pushes on the gas it carries. Throw some mass backwards and you move forwards; whether there is air outside makes no difference to that. {.law}

Imagine sitting on a very slippery cart with a few heavy sandbags in your lap. Hurl one backwards and the cart moves forwards. The bag does not have to hit a wall behind you. By the time it leaves your hands, you are already moving. This is [[newton-laws#step4|action and reaction]]: you push the bag, and the bag pushes you.

What a rocket throws is gas. The hot gas in the combustion chamber presses in every direction. The pushes on the two sides cancel. At the front there is a wall, but at the back there is an opening. The push on the front wall has nothing to balance it, so the rocket is shoved forwards by its own gas.

::: diagram dg-push keys=dg.push
cap: Figure 1. Where thrust comes from. The pressure on the two sides cancels; the pressure on the front wall does not. In a real engine the sloping wall of the nozzle takes part of the push as well (Chapter 6). Schematic, not to scale.
aria: A chamber closed on the left and open on the right. Arrows push outwards on the top, bottom and left walls; the top and bottom arrows are equally long. There is no wall on the right, and gas streams out. A large arrow outside on the left shows the rocket moving left.
wall: front wall
side: sides cancel
open: open end
gas: gas leaves
go: rocket goes
:::

A common mistake is to think that the exhaust pushes against the air. If that were so, a rocket would be useless in space. In fact air only gets in the way. The pressure outside the nozzle cancels part of the thrust, so the same engine pushes harder in a vacuum (Chapter 6). It is a plane’s jet engine that needs air, because it takes in outside air and speeds it up backwards (<a href="../why-planes-fly/#ch8">Why planes fly, Chapter 8</a>).

How, then, does a rocket burn anything without oxygen? It brings its own. The [[combustion-triangle#step3|oxidiser that burning needs]] rides in a second tank, often as liquid oxygen. That is one reason rockets are so heavy.

Does it matter whether you throw everything in one go or in many small pieces? Try it.

::: lab ch1-model
model.title: Throw the same mass in more pieces
model.how: A cart at rest in space, with no gravity and no air. It throws part of its mass backwards in equal pieces, and each piece leaves at the same speed as seen from the cart. Drag the number of throws from 1 to 50 and watch the steps close in on the gold curve. Then change the mass ratio. Every step is an exact momentum balance.
ctl.n: Number of throws
ctl.r: Mass ratio (start ÷ end)
ctl.c: Speed of each throw
cv.aria: Mass left along the bottom, shrinking from one hundred per cent at the left; the cart’s speed up the side. Cyan steps show the speed after each throw. The gold curve is the limit of endlessly fine throws, and the steps always stay below it
cv.x: mass left (share of the start)
cv.y: cart’s speed (km/s)
cv.step: piece by piece
cv.lim: steady stream
read.v: Final speed
read.lim: Limit for a steady stream
read.sh: Share of the limit
read.th: Mass thrown
say.few: With only {n} throws you reach <em>{v} km/s</em>. Mass goes overboard in big lumps, before it has helped to push what remains.
say.many: With {n} throws you reach <em>{v} km/s</em>, close to the {l} km/s of a steady stream.
say.over: With {n} throws you reach <em>{v} km/s</em>, close to the {l} km/s of a steady stream and faster than the throwing speed of {c} km/s. No law is broken: each piece only has to go slower than the cart, not backwards as seen by an onlooker.
:::

In the default case the cart throws away two-thirds of its mass at 3 kilometres per second. All at once gives {=ch1.v1} km/s. Five throws give {=ch1.v5}, a hundred give {=ch1.v100}, and finer still levels off at {=ch1.lim}. Small pieces win because the later ones have already been sped up by the earlier ones, and the less there is left on the cart, the more each piece does for it. A rocket’s exhaust is this, in countless tiny throws.

There are no outside forces here. At launch a real rocket has to spend part of its thrust every second just holding up its own weight. Chapter 5 works out that bill. {.take}

## What is the rocket equation, and where does it come from? {#ch2}

::: strings
toc: The rocket equation
:::

How much speed a rocket can gain depends on two things only: how fast the gas leaves, and how many times lighter the rocket gets. Speed goes up by adding, while mass goes down by multiplying. {.law}

Earning 1% a year on your savings is not the same as earning 100 dollars a year. A rocket’s mass behaves like the first: each step takes a share of what is left at that moment. Hold on to that, and school algebra is enough to derive the rocket equation.

- **Step 1: throw away 1% of the current mass.** Call the speed of the gas relative to the rocket c. Before the throw the rocket is at rest, so the total momentum is zero. The 1% leaves at speed c as seen from the rocket. For the total to stay zero, the rocket must gain exactly 1% of c. (In full: 99% of the mass times the rocket’s speed v, plus 1% times v − c, equals zero, so v = 0.01c.) {#s1}
- **Step 2: throw away 1% of what is left.** Ride along with the rocket and it is at rest again, so the same thing happens again and the speed rises by another 0.01c. Each throw **adds** the same speed and **multiplies** the mass by the same 0.99. {#s2}
- **Step 3: count the throws.** How many does it take to halve the mass? Multiply 0.99 by itself {=ch2.k2} times and you get about 0.5, so the speed has risen by about 0.69c. Getting down to a tenth takes {=ch2.k10} throws, or about 2.29c. {#s3}
- **Step 4: cut finer.** Throw 0.1% at a time, then 0.01%. There are more throws, each adding less, and the totals settle on two fixed numbers: {=ch2.ln2} and {=ch2.ln10}. These are the natural logarithms of 2 and 10. {#s4}

Turning multiplication into addition is exactly what [[exponents-logarithms#step3|logarithms]] do, and changing by a share of what is left is where the base [[exponents-logarithms#step5|e]] comes from. So:

**Speed gained = exhaust speed × ln(starting mass ÷ final mass)**

This is the **rocket equation**, also called the Tsiolkovsky equation. The fraction in brackets is the **mass ratio**, and the speed gained is usually written Δv (“delta-v”). Check it against Chapter 1: 3 × ln 3 = {=ch1.lim} km/s, where the gold line ended.

::: diagram dg-halve keys=dg.halve
cap: Figure 2. Each halving of the mass adds the same speed. The bars are drawn to scale by mass, with an exhaust speed of 3 km/s, so each step adds {=ch2.d2} km/s. Later steps cost little mass. Read it the other way and each further step of speed doubles what you must have at launch.
aria: Four horizontal bars, one hundred, fifty, twenty-five and twelve and a half units long, labelled with speed zero, plus one step, plus two steps and plus three steps.
m0: 100 t
m1: 50 t
m2: 25 t
m3: 12.5 t
v0: start
v1: +2.08 km/s
v2: +4.16 km/s
v3: +6.24 km/s
:::

Used backwards, the equation shows its teeth. Borrow a result from later chapters: getting from the ground to low orbit takes about 9.3 km/s of delta-v. With an exhaust speed of 3.3 km/s, the mass ratio must be e to the power 9.3 ÷ 3.3, about {=ch2.r}. That makes {=ch2.p}% of the launch weight propellant. With a faster exhaust, 4.3 km/s, the ratio drops to {=ch2.rh}, and it is still {=ch2.ph}% propellant. Exhaust speed sits in the exponent, which is why raising it is worth so much.

The same logarithm governs how far a plane can fly (<a href="../why-planes-fly/#ch9">Why planes fly, Chapter 9</a>), and for the same reason: it gets lighter as it burns fuel.

The equation gives the speed gained when no outside force acts. It does not depend on how strong the thrust is or how quickly the propellant burns. Nor does it tell you whether the rocket can leave the ground. For that, thrust has to beat weight. {.take}

## Is getting to orbit about height or speed? {#ch3}

::: strings
toc: Orbit is sideways speed
:::

What matters for orbit is not going high but going sideways fast enough: so fast that as you fall, the ground curves away beneath you at the same rate. {.law}

Throw a stone level from a high place; the faster you throw, the farther it lands. The Earth is round, so for every 7.9 kilometres the stone travels, the ground drops {=ch3.fall} metres below a straight line. And anything you let go of falls 4.9 metres in its first second. So a stone moving sideways at 7.9 kilometres a second keeps falling and never lands. (You can throw it yourself in [[gravity-orbits#step1|Gravity and orbits, step 1]].)

That speed is easy to work out. Going round a circle of radius r takes an acceleration of v² ÷ r towards the centre, and near the ground gravity supplies g. Set the two equal and v = √(g r). With 9.82 m/s² and 6,371 kilometres, that is {=ch3.v1} km/s, sometimes called the **first cosmic velocity**. Higher up gravity is weaker and the speed needed is a little lower. At 400 kilometres it is {=ch3.v400} km/s, about {=ch3.kmh} kilometres an hour, or one lap every {=ch3.min} minutes.

What would it take just to get to 400 kilometres? Ignoring the air, a launch straight up at {=ch3.hop} km/s would do. You would reach the top, then fall back the way you came. Here is the difference in energy per kilogram:

::: diagram dg-energy keys=dg.energy
cap: Figure 3. Energy needed per kilogram, drawn to scale. Rising to 400 kilometres takes {=ch3.eh} megajoules; reaching orbital speed there takes another {=ch3.eo}. Height is only about {=ch3.sh}% of the total.
aria: Two horizontal bars. The upper one is short, the energy to rise to four hundred kilometres. The lower one is the same short piece followed by a speed part eight times as long.
hop: Just reach 400 km
orb: Stay in orbit at 400 km
h: height
v: sideways speed
:::

That is why a rocket begins to lean over within seconds of launch and spends most of the flight going nearly level. It goes up first mainly to get out of the thick air.

### Why do astronauts float? {#h.float .sub3}

There is plenty of gravity at a space station. At 400 kilometres it is still {=ch3.g}% as strong as on the ground. Astronauts float because they and the station are falling together, at the same rate, so neither presses on the other. In a lift with a snapped cable, a bathroom scale would read zero ([[newton-laws#step5|Newton’s laws, step 5]]) for exactly the same reason. The station simply moves sideways fast enough never to reach the bottom.

The Earth’s rotation helps a little. At the equator the ground moves east at {=ch3.eq} metres a second, so the closer the launch site is to the equator, and the more nearly east the rocket goes, the more speed it gets for free.

This treats the Earth as an airless sphere. To leave the Earth for good takes √2 times the first cosmic velocity, about {=ch3.esc} km/s; see [[gravity-orbits#step2|Gravity and orbits, step 2]]. {.take}

## Why do rockets have stages? {#ch4}

::: strings
toc: Why rockets have stages
:::

Empty tanks and engines you no longer need are dead weight that still costs fuel to accelerate. Drop them, and what remains is a fresh, smaller rocket. {.law}

If you set out up a mountain with ten bottles of water, would you carry the empties all the way to the top? A rocket’s bottles are its tanks and engines.

Work it through for a 100-tonne rocket. The target is 9.3 km/s, the exhaust speed is 3.3 km/s, and structure makes up 8% of structure and propellant together. (I chose that 8%; a textbook range for expendable liquid-fuel rockets is about 7%–10%.)

- **All in one piece.** It has to burn {=ch4.p1} tonnes, which leaves only {=ch4.l1}. But the tanks and engines for that much propellant weigh {=ch4.d1} tonnes on their own. Never mind a payload: the rocket cannot even lift itself to orbit. {#g1}
- **Two stages, half the speed each.** The first burns {=ch4.p2a} tonnes, then drops {=ch4.d2a} tonnes of empty shell, leaving {=ch4.l2a}. Those {=ch4.l2a} tonnes are a new, small rocket. Do the same again in the same proportions and {=ch4.pay2} tonnes of payload are left. {#g2}

::: diagram dg-stage keys=dg.stage
cap: Figure 4. The same 100 tonnes, the same engines and materials, drawn to scale by mass. In one piece, the structure (red) weighs more than is allowed to be left. In two stages, a small green payload squeezes in at the end.
aria: Two horizontal bars. The upper one is almost all propellant, and its red structure runs past the limit. The lower one shows first-stage propellant, first-stage structure, second-stage propellant and second-stage structure, with a small green payload at the right end.
one: One stage
two: Two stages
over: 2.2 t too heavy to work
prop: propellant
dry: structure
pay: payload 3.2 t
:::

::: lab ch4-model
model.title: Split a rocket into stages
model.how: Every stage has the same exhaust speed and the same share of structure, and the delta-v is split equally, which keeps the formula simple. Go from one stage to four and watch the payload. Then raise the exhaust speed to 4.3 and see whether the one-stage rocket comes back to life. Finally raise the structure share to 12% and see how fragile it is.
n.lbl: Stages
n.1: One
n.2: Two
n.3: Three
n.4: Four
ctl.v: Delta-v needed
ctl.c: Exhaust speed
ctl.e: Share of structure
cv.aria1: Delta-v needed along the bottom, payload as a share of launch weight up the side, with one curve each for one to four stages. All fall as the target rises. The one-stage curve reaches zero first, and more stages reach zero later
cv.aria2: One horizontal bar showing the propellant and structure of each stage from left to right, with the payload at the right end
cv.x: delta-v needed (km/s)
cv.y: payload share
cv.s: {n}-stage
cv.prop: propellant
cv.dry: structure
cv.pay: payload
read.pay: Payload share
read.prop: Propellant share
read.dry: Structure, whole rocket
read.per: Launch weight per kg of payload
read.lim: Top speed with no payload
say.zero: With these settings a {n}-stage rocket <em>cannot carry any payload</em>. Even empty, it gains at most {l} km/s.
say.ok: Payload is <em>{p}%</em> of the launch weight. Each kilogram delivered needs {k} kilograms on the pad.
:::

Two things to notice. First, the gain from staging soon tails off: {=ch4.pay2}% with two stages, {=ch4.pay3}% with three, {=ch4.pay4}% with four. Each extra stage means another separation, another set of engines and another thing to go wrong, so most rockets have two or three. Second, no law of physics forbids reaching orbit in one stage. With an exhaust speed of 4.3 km/s the model allows {=ch4.h1}% payload, but let the structure share go from 8% to 12% and nothing is left. (The fuel that reaches 4.3 km/s in a vacuum is liquid hydrogen, which is so bulky that its tanks tend to be heavier.)

A real example: according to a China News Service report of December 2019, the Long March 5 weighs about 870 tonnes at launch, more than nine-tenths of it propellant, and lifts 25 tonnes to low Earth orbit. That is about 2.9%, of the same order as the model’s two-stage rocket, though its engines and layout are different. Its stages are not simply stacked. Boosters are strapped alongside the core and burn with it from the start, and the first to run dry is dropped first. The idea is the same: don’t carry empty bottles.

All the stages in the model are alike, which is not the best split for a real rocket. Upper stages often have faster exhaust, and the delta-v is not shared equally. {.take}

## How does a rocket get to orbit, and what slows it down? {#ch5}

::: strings
toc: The climb: gravity and air
:::

As long as a rocket is climbing, part of its thrust is spent fighting its weight and never becomes speed. The sooner it can safely turn level, the less it wastes. Turn too soon and it dives back into the air. {.law}

Run up a down escalator and staying in place already takes effort. A rocket going straight up is in that position: every second, gravity takes about 9.8 m/s from its speed.

::: diagram dg-climb keys=dg.climb
cap: Figure 5. Three moments in the climb. Thrust is gold, weight red, air drag cyan. At first the weight works directly against the thrust. The more level the flight, the more the weight only bends the path and the less it slows the rocket. Schematic, not to scale.
aria: A curve rises straight up from the lower left and bends over to the right until nearly level. Three points on it each carry arrows for thrust and weight; the second also has a drag arrow pointing backwards.
a: lift-off
b: peak air load
c: nearly level
thr: thrust
wgt: weight
drg: drag
:::

The turn itself is clever. Soon after lift-off the rocket leans over very slightly, then lets its own weight bend the path, keeping its nose pointed along the direction of flight so that it never flies broadside to the wind. This is a **gravity turn**. Rockets are vulnerable to sideways air loads, so lower stages fly more or less this way.

The rocket below uses Apollo 11’s numbers. The weights as each stage lights, the flow rates, the exhaust speeds and the engine times come from the flight evaluation report that NASA’s Marshall Space Flight Center published in 1969. I made one correction: the report’s second-stage flow includes gas that is fed back into the tanks and stays on board, so I count 0.8% less leaving, which matches its weighings, and keep the thrust the same. **The rest I chose.** The drag curve is my own rough one. The steering is mine too: the nose starts to tilt at 12 seconds and becomes level at about the time the real rocket reached orbit, and I picked the angles so that the first stage shuts down at its true height (66 kilometres) and the flight ends in a nearly circular orbit about 190 kilometres up. Matching those two targets proves nothing. The numbers I did not aim for are the test. So that you can steer with sliders, the first stage does not fly a true gravity turn. Its nose tilts at a steady rate, which differs somewhat from the real flight.

::: lab ch5-model
model.title: Fly a rocket into orbit
model.how: The nose angle is measured up from the horizon, so 90° is straight up. The first stage tilts evenly from vertical to the first angle; the second and third stages go evenly from the second angle to the third. The engine cuts off at the orbital speed for the height reached. Watch the default flight, try the other three buttons, then look for a path that saves more propellant without falling back.
pre.lbl: Try a path
pre.def: Close to Apollo 11
pre.up: Straight up
pre.flat: Turn too soon
pre.steep: Turn too late
ctl.tilt: Nose angle, end of stage 1
ctl.up: Nose angle, start of stage 2
ctl.end: Nose angle, late in stage 3
cv.aria1: Distance along the ground across the bottom, height up the side. The gold curve is the model’s path; red dots are Apollo 11’s measured positions. With the default settings the curve passes close to the dots
cv.aria2: One horizontal bar showing how the total from the rocket equation divides into speed gained, gravity loss, steering loss, air drag and pressure loss
cv.x: distance from the pad (km)
cv.y: height (km)
cv.mod: model
cv.act: Apollo 11, measured
cv.total: the engines supply {v} m/s
cv.got: gained
cv.grav: gravity
cv.steer: steering
cv.air: drag
cv.press: pressure
cv.none: no orbit, so no account to draw
read.v: Speed, with Earth’s spin
read.z: Height
read.grav: Lost to gravity
read.drag: Lost to drag
read.steer: Lost to steering
read.left: Stage 3 propellant left
say.orbit: In orbit: lowest point {p} km, highest {a} km. The third stage has <em>{l} t</em> of propellant left.
say.low: Fast enough, but the low point of this orbit is at {p} km, inside the atmosphere or below the ground. <em>It won’t complete a lap.</em>
say.short: Out of propellant at {v} km/s. It will coast up to about {a} km, <em>then fall back</em>.
say.fell: It turned too soon. At {t} s it has sunk back below 60 km, into the air. <em>No orbit.</em>
:::

The default flight reaches orbit in {=ch5.t} seconds. The three stages supply {=ch5.id} m/s between them. Gravity takes {=ch5.gr}. Another {=ch5.st} goes on steering, when the thrust is not lined up with the motion; that figure belongs to this simplified way of turning. Air pressure on the nozzles low down costs {=ch5.pr}, and air drag only {=ch5.dr}. That leaves {=ch5.v} m/s relative to the ground. Add about {=ch5.rot} from the Earth’s rotation and you have {=ch5.vi} m/s. This is where the 9.3 km/s of Chapter 2 comes from: an orbital speed of 7.8, less the Earth’s spin, plus almost 1.9 of losses.

The great enemy is gravity, not air. This rocket is so big and heavy that drag matters little to it; a small rocket suffers more. One textbook gives typical ranges of 1–2 km/s for gravity loss and 0.05–0.15 km/s for drag.

Press “Straight up” and the gravity loss becomes {=ch5.upg} m/s. The rocket coasts to about {=ch5.upz} kilometres, some fifteen times higher than the space station, and falls back all the same. **Height does not buy you an orbit.**

### How accurate is the model? {#h.test .sub3}

Here is the model against the flight report. Engine flows and the times engines start and stop come from the report, except for the final cut-off. Speeds, distances and the moment of reaching orbit are the model’s own. The first speed below is relative to the ground. The next two are seen from outside, with the Earth’s spin included:

- At first-stage shutdown, speed relative to the ground was 2,393 m/s; the model gives {=ch5.v1}. Distance from the pad was 94 kilometres; the model gives {=ch5.x1}. {#t1}
- When the second stage’s centre engine shut down, the rocket was doing 5,708 m/s, spin included; the model gives {=ch5.v2}. It was 180 kilometres up; the model gives {=ch5.z2}. But my choice of angles already fixes the height at both ends, so a fair match in between is no surprise. {#t2}
- At the end of the second stage it was doing 6,916 m/s, spin included; the model gives {=ch5.v3}. The heights were 187 and {=ch5.z3} kilometres. {#t3}
- It reached orbit at 699 seconds; the model says {=ch5.t}. It then weighed 135.2 tonnes; the model says {=ch5.m}. That is really the same test as the time, since a longer burn leaves a lighter rocket. By then it was 2,634 kilometres from the pad; the model, a few seconds late, says {=ch5.xo}. {#t4}
- One weaker spot: dynamic pressure, the push of the oncoming air, peaked at 83 seconds and 35.2 kPa. The model says {=ch5.tq} seconds and {=ch5.q} kPa, six seconds early and a tenth too high. The real rocket did not tilt in my straight line at low altitude. I have not adjusted the drag or the angles to hide this. {#t5}

What do the matches show? If I move either of the first two angles by 2 degrees, the orbit changes a good deal, but these speeds change by less than 1% and the time of reaching orbit by about 7 seconds. So they test the bookkeeping of thrust, weight and gravity. They do not show that my steering is right.

The model treats the rocket as a point moving in a plane, uses the 1976 standard atmosphere and constant engine flows, and simplifies the few seconds of coasting between stages. It shows where the speed goes. It is no tool for designing or steering a real flight. {.take}

## Why are rocket nozzles bell-shaped? {#ch6}

::: strings
toc: Nozzles, specific impulse, fuels
:::

A nozzle turns hot, disorderly gas into a cold, orderly jet. The more the gas expands, the faster it leaves. But where there is air outside, expanding too far lets the outside pressure hold you back. {.law}

Blow up a balloon and let it go: air rushes from the neck and the balloon darts about. There is no bell behind the neck, so the escaping air goes on spreading sideways, and that part of the push is wasted. A nozzle’s bell is there to catch it.

Molecules in the chamber fly about in all directions, and temperature measures how violently ([[kinetic-theory#step1|Kinetic theory, step 1]]). The gas first squeezes through the narrowest part, the throat, where it reaches the local speed of sound. Past the throat the passage widens, and the gas keeps expanding, cools, and goes supersonic. [[thermodynamics#step2|Gas that expands without taking in heat cools down]], and here the lost heat becomes orderly motion backwards. As the gas spreads it presses on the sloping wall, and so pushes the bell forwards.

::: diagram dg-nozzle keys=dg.nozzle
cap: Figure 6. One nozzle at three heights. Low down, outside pressure squeezes the jet inwards. At one particular height the pressures match and the jet runs straight. Higher still, the jet goes on spreading after it leaves, a sign that a bigger bell would have helped. Schematic, not to scale.
aria: Three identical bell-shaped nozzles side by side. The jet from the first narrows, the second runs straight, and the third spreads outwards.
low: Low down
mid: Just right
high: High up
lo2: squeezed in
mi2: balanced
hi2: still spreading
:::

::: lab ch6-model
model.title: One nozzle, from the ground to space
model.how: The area ratio is the exit area of the nozzle divided by the area of its throat. This is the textbook case of an ideal gas flowing without friction in one dimension; I set the gas’s properties and a chamber pressure of about 70 atmospheres. On the ground, drag the area ratio from 2 to 200. Then go up to 40 kilometres and do it again. Gold is your nozzle. Green is the ceiling you would reach by swapping in the best nozzle at every height.
ctl.e: Area ratio
ctl.h: Height
cv.aria: Height along the bottom, thrust up the side, with a nozzle of area ratio sixteen at ground level counted as one hundred. The gold line, the chosen nozzle, starts lower and levels off high up. The green dashed line is the ceiling set by the best nozzle at each height
cv.x: height (km)
cv.y: thrust (ratio 16 on the ground = 100)
cv.you: your nozzle
cv.best: best at each height
read.pe: Pressure at the exit
read.pa: Pressure outside
read.f: Thrust
read.fv: Same nozzle in a vacuum
read.b: Best area ratio here
big: over 200
say.sep: Pressure at the exit is only {r}% of the pressure outside. A real jet would now <em>tear away from the wall</em> and shake violently, so the thrust computed here can’t be trusted.
say.over: The exit pressure is below the pressure outside, and the jet is squeezed inwards. <em>The bell is too big.</em>
say.match: The pressures inside and outside are about equal. At this height the bell is <em>just right</em>.
say.under: The exit pressure is still above the pressure outside, so the gas goes on spreading after it leaves. <em>A bigger bell</em> would gain a little more.
:::

The best area ratio is about {=ch6.b0} on the ground, {=ch6.b10} at 10 kilometres and {=ch6.b20} at 20. In a vacuum bigger is always better, until the bell itself gets too heavy or too long. So first stages have short nozzles and upper stages have big bells.

Real engines can test this. The F-1, used on the Saturn V’s first stage, had an area ratio of 16. The model says its thrust at sea level should be {=ch6.f1}% of its thrust in a vacuum, and the figures in Apollo 11’s flight report also give 87%. The RS-25, used on the Space Shuttle and SLS, has a ratio of 69. The model gives {=ch6.rs}%, and the maker’s published thrusts give 82%.

### What is specific impulse, and why do some rockets burn hydrogen? {#h.isp .sub3}

Engineers state exhaust speed as **specific impulse**, in seconds. Multiply it by 9.8 and you have the exhaust speed in metres per second. The F-1 managed about 265 seconds at sea level, or {=ch6.jet} km/s.

At the same temperature, [[kinetic-theory#step4|lighter molecules move faster]]. Burning hydrogen with oxygen gives an exhaust of steam and leftover hydrogen, far lighter than the gas from burning kerosene. In Apollo 11’s data, the kerosene first stage reached about 2.98 km/s in a vacuum, and the hydrogen second and third stages 4.15 and 4.20.

The price is that liquid hydrogen is very bulky, needs huge tanks and must be kept extremely cold. A common pairing is therefore a dense, high-thrust fuel below and hydrogen above, and kerosene, methane and hydrogen each have their own trade-offs. Solid propellant makes for a simple motor with plenty of thrust, but its specific impulse is generally lower, it cannot be readily throttled, and once lit it normally burns to the end.

The model ignores cooling, incomplete burning and friction along the wall. Those are what make a real engine hard to build, and they are outside the scope of this essay. {.take}

## How do rockets reach higher orbits and the Moon? {#ch7}

::: strings
toc: Changing orbit, going to the Moon
:::

Speed up in orbit and what rises is the far side of the orbit. So moving to a higher circle takes two burns: one to raise the far side, and another when you get there. {.law}

Give a swing a push at its lowest point, and it is the high point at the other end that rises. Orbits are similar. Speed up at one place and the gain in height shows half a lap later. Go all the way round and you come back to the place where you burned.

The half-ellipse that joins two circles is called a **Hohmann transfer**. It is the cheapest way to do the job with two burns. (When the target is very far out, a long detour with three burns can be cheaper still.)

::: lab ch7-model
model.title: Two burns to a new orbit
model.how: Start from a circular orbit 190 kilometres up. The orbit’s plane does not change, and each burn is treated as instantaneous. Drag the target height and see what the two burns cost. Then drag “Along the way” and watch the craft slow down as it climbs. The Earth and the orbits are drawn to scale.
pre.lbl: Target
pre.iss: 400 km
pre.geo: Geostationary
pre.moon: As far as the Moon
ctl.h: Target height
ctl.p: Along the way (0 = just after burn 1)
cv.aria1: The Earth in the middle, the starting orbit around it, the target orbit outside, and a gold half-ellipse joining them with a dot for the craft
cv.aria2: Target height along the bottom on a logarithmic scale, with three curves: first burn, second burn and total. Very far out the total dips slightly
cv.x: target height (km, log scale)
cv.y: delta-v (km/s)
cv.b1: burn 1
cv.b2: burn 2
cv.sum: total
read.d1: First burn
read.d2: Second burn
read.sum: Total
read.t: Travel time
read.v: Craft’s speed now
read.f: Mass burned (hydrogen stage)
say.line: It goes from {a} km/s to {b}, coasts uphill, and arrives with only <em>{c}</em>. The second burn brings it to {d}, the orbital speed there.
:::

Geostationary orbit, 35,786 kilometres up and in step with the Earth’s rotation, takes {=ch7.d1} plus {=ch7.d2}, a total of {=ch7.sum} km/s, and {=ch7.hr} hours of travel. Even a hydrogen upper stage has to burn {=ch7.fuel}% of the mass that reached low orbit. That is why the same rocket delivers much less to a high orbit. The Long March 5 can take 25 tonnes to low orbit but 14 to a geostationary transfer orbit (first burn only; the satellite does the second itself).

One result looks backwards. Both burns speed the craft up, yet it ends up slower, going from {=ch7.v1} to {=ch7.v2} km/s. The added energy, and some of the original kinetic energy too, went into the climb. Where the craft is fast and where it is slow along the way follows [[kepler-orbits#step2|Kepler’s second law]].

The first burn for the Moon is not much bigger than the one for geostationary orbit. At the height where Apollo 11’s second burn ended, 321 kilometres, the model says a craft needs {=ch7.tli} km/s to reach the Moon’s distance. The flight report’s measured speed is 10.84 km/s. They are almost the same, and nothing was tuned for this test. The window is narrow: at that height, {=ch7.half} km/s gets you only half-way to the Moon, and {=ch7.esc} leaves the Earth for good.

The model leaves out the Moon’s gravity. It puts the trip at {=ch7.mday} days, but Apollo 11 entered lunar orbit about 73 hours after its burn, because it left slightly faster than the cheapest path requires and because the Moon pulled it in at the end. Real launch sites are not on the equator either, and turning the plane of an orbit costs extra propellant. {.take}

## Why do spacecraft get so hot on re-entry? {#ch8}

::: strings
toc: Coming back: speed into heat
:::

All the speed won on the way up has to be given back on the way down. The easiest thing is to give it to the air, and the trick is to leave the heat in the air and keep it out of the craft. {.law}

Rub your hands and they warm up, as motion turns into heat ([[mechanical-energy#step2|Mechanical energy, step 2]]). Each kilogram in low orbit carries about {=ch8.leo} megajoules of kinetic energy, around {=ch8.tnt} times what the same mass of TNT releases. Coming back from the Moon is faster: Apollo 11 met the atmosphere at {=ch8.v} km/s, with {=ch8.moon} megajoules per kilogram.

Leaving orbit takes little effort. At 400 kilometres, slowing by about {=ch8.deo} m/s lowers the far side of the orbit to 60 kilometres, and the air does the rest. Things in orbit are not up there because they have “left gravity behind”, and they do not drop when the engine stops.

Most of the heat does not come from friction. The air ahead of the craft cannot get out of the way in time. It is squeezed violently into a shock wave, and [[thermodynamics#step2|squeezing makes the air extremely hot]]. NASA puts it this way: friction plays a part, but the main source is the air compressed by the shock wave.

Intuition says a returning craft should be sharp and streamlined. In 1951 H. Julian Allen, at what is now NASA’s Ames Research Center, reached the opposite conclusion: **make it blunt**. A blunt front holds the shock wave away from the surface, and most of the heat flows past with the air.

::: diagram dg-blunt keys=dg.blunt
cap: Figure 7. Sharp and blunt. The shock wave hugs a sharp nose, so heat gets in easily. A blunt front pushes it away, and most of the hot air flows off to the sides. Schematic, not to scale.
aria: On the left a sharp cone flies downwards with shock lines close along both sides. On the right a blunt-bottomed capsule flies downwards behind a curved shock wave that stands clear of the surface, with arrows showing hot air flowing off to both sides.
sharp: Sharp
blunt: Blunt
s2: shock hugs it
b2: shock held off
hot: hot air leaves
:::

How well does it work? A NASA history gives Allen’s result as a round figure: a blunt shape sends about 90% of the heat off through the shock wave. How much reaches a particular craft depends on its size, speed and path. Part of what does reach it is [[blackbody-radiation#step0|radiated away]] by the glowing surface, and a heat shield like Apollo’s carries off more by slowly charring and wearing away.

Angle matters too. Apollo 11’s deceleration peaked at 6.56 g. Even if it had held that all the way, stopping would have taken about {=ch8.stop} kilometres. So a craft has to come in at a slant, almost skimming the atmosphere. Too steep, and the forces and heating are too much. Too shallow, and it slows too little and flies back out.

A first stage has it far easier. In the model of Chapter 5 it separates at {=ch5.v1} m/s, with only about {=ch8.bst}% of the kinetic energy per kilogram that it would have in orbit. That is why first stages were recovered before upper stages.

This chapter has no model of heat flow. Designing a real heat shield means dealing with chemistry behind the shock, with radiation, and with material that chars and wears away. {.take}

## How do reusable rockets land, and do they save money? {#ch9}

::: strings
toc: Landing and reuse
:::

Reuse spreads the cost of a stage over many flights. In return each flight carries less, and the stage needs work in between. The first few flights save most; after that, the parts still thrown away set the price. {.law}

Paper cups are cheap, but if you drink coffee every day it pays to wash a mug. If you drink one cup a year, buying a mug and a dishwasher makes no sense.

Landing is Chapter 2’s equation again. The first stage holds back some propellant. After separation it turns around, fires its engines to slow down before it meets thick air, steers with grid fins, and fires once more so that its speed reaches almost zero just as it reaches the ground. That propellant and the landing gear could otherwise have been speed for the payload. Keeping a tall stick upright from below is the problem of the [[inverted-pendulum#step6|inverted pendulum]].

::: diagram dg-return keys=dg.return
cap: Figure 8. How a first stage usually comes back. Gold marks the times when engines are firing. On some missions it first flies back towards the launch site; on others it lands on a platform downrange. Schematic, not to scale.
aria: An arc rises from the lower left to a peak and comes down at the lower right. Separation and the turn are marked near the peak, then an entry burn on the way down, then grid fins, and finally the landing burn at the ground.
sep: separate, turn
entry: entry burn
fins: grid fins steer
land: landing burn
up: upper stage goes on
:::

::: lab ch9-model
model.title: How many flights to break even?
model.how: Call the cost of one launch of the throw-away version 100 and its payload 1. The four settings are yours. The text below says where the defaults come from; they are not any company’s accounts. Drag the number of flights first. Then set the payload given up to 40% and see where break-even goes.
ctl.s: First stage’s share of cost
ctl.l: Payload given up
ctl.f: Refurbishing (share of a new stage)
ctl.n: Flights per first stage
cv.aria: Number of flights along the bottom, cost per kilogram up the side. The gold curve starts above the level line at one hundred, soon drops below it, then flattens towards a green dashed line that marks the floor
cv.x: flights per first stage
cv.y: cost per kg (throw-away = 100)
cv.you: reused
cv.old: throw-away
cv.floor: floor
read.l: Cost per launch
read.k: Cost per kilogram
read.e: Cheaper from flight number
read.fl: Floor, endless flights
never: never
say.good: With {n} flights, a kilogram costs <em>{k}%</em> of the throw-away price. However many you fly, it won’t go below {f}%.
say.bad: With {n} flights, a kilogram costs <em>{k}%</em> of the throw-away price. It gets cheaper only from flight {e}.
say.never: With these settings <em>no number of flights pays off</em>: the saving on hardware can’t make up for the lost payload and the refurbishing.
:::

Where the defaults come from: that the first stage is about 60% of the cost, and refurbishing less than 10%, are statements by SpaceX’s Elon Musk in 2018 and 2020. They are **the maker’s own claims**, not audited accounts. Other rockets will differ: an engineer in charge of China’s Zhuque-3 puts its first stage at about 70% of the cost, also a maker’s claim. The 24% of payload given up is my estimate. SpaceX lists 22.8 tonnes to low orbit as the Falcon 9’s maximum with nothing recovered, and in January 2023 it reported a record load of 17.4 tonnes on a flight that did recover the first stage. Those two figures are not for exactly the same orbit, so 24% is rough. Musk himself said only “less than 40%”.

With those numbers, a single flight costs more than throwing the rocket away ({=ch9.r1}). The second just about breaks even ({=ch9.r2}), and by the tenth it is down to {=ch9.r10}. Forty flights give only {=ch9.r40}, not far from the floor of {=ch9.fl}. The reason is simple. By then about {=ch9.up}% of each launch’s cost is the upper stage and everything else still used up each time. The natural next step is to get the upper stage back as well, and that is exactly the hard case from Chapter 8.

The result is sensitive to the assumptions, and the makers disagree. In 2020 United Launch Alliance, a rival that did not reuse its rockets, was quoted as saying it takes about ten flights to pay off. Musk answered that two is roughly even and three is clearly ahead. The model agrees with him here partly because it uses his inputs. If 40% of the payload is given up, it takes until flight {=ch9.e40}. Make refurbishing dearer still and it may never pay.

Cost is not price, and the model leaves out development and launch rate. With only a few launches a year, an idle factory and its staff eat up the savings. Making more of something also makes each one cheaper (the [[why-some-countries-got-rich#ch7|learning curve]]), and that helps throw-away rockets too. {.take}

## Where are rockets now? (December 2026) {#ch10}

::: strings
toc: The frontier
:::

As of December 2026, flying a first stage again is routine for one rocket and new for others. A whole orbital rocket has just been recovered for the first time, but not yet flown again. Passing propellant between two large ships in orbit has not been tried. {.law}

This chapter is current to 23 December 2026 and sorted by strength of evidence. If you are reading much later, check the latest news first.

### Established {#h.est .sub3}

- **First stages fly again and again.** On 25 August 2026 one Falcon 9 first stage made its 37th flight, the most I could find for any. On 19 April 2026 a New Glenn first stage flew and landed for the second time, with new engines, though the upper stage left its satellite in the wrong orbit. {#e1}
- **There are far more launches.** The astronomer Jonathan McDowell counts 329 attempts to reach orbit worldwide in 2025, of which 321 succeeded, the most of any year in his records. Other trackers define a launch differently and get slightly different totals. {#e2}
- **Electric propulsion.** Accelerating ions with an electric field gives a specific impulse of roughly 1,500–4,000 seconds, several times that of a chemical rocket. The thrust is tiny, so it works only as a slow, steady push once you are already in orbit. {#e3}

### Demonstrated, and still moving {#h.demo .sub3}

- **Different ways to land.** On 10 July 2026 hooks on the first stage of a Long March 10B caught a net on a platform at sea, the first recovery of an orbital rocket’s first stage in China. On 19 August the first stage of Zhuque-3, a privately developed rocket, landed upright on its legs in Gansu, which Chinese official media reported as a success. A fire then broke out at its base, and some reports say the stage later fell over. Both makers say they plan to refly recovered stages. By 23 December I had found no report that either had. {#d1}
- **Recovering the whole rocket.** On Starship’s 15th test flight, in November 2026, the upper stage circled the Earth 14 times and was caught by the launch tower, a first, but the booster was lost. On the 16th, the tower caught the booster on 21 December and the upper stage a day later. SpaceX calls this the first full recovery of an orbital rocket. Neither stage has flown again yet, and doing that quickly and cheaply has not been shown. {#d2}
- **People around the Moon.** From 1 to 10 April 2026 Artemis II carried four astronauts around the Moon and back. It did not land. {#d3}

### Planned or claimed {#h.claim .sub3}

- **Refuelling in orbit.** This is a loophole in the rocket equation: refill the tanks in orbit and the mass ratio starts again from scratch. It is central to several plans for heavy Moon landings and for Mars. As of its 16th test flight, in December 2026, Starship had not tried it between two ships. SpaceX says it will try in 2027. {#c1}
- **People on the Moon.** NASA plans for Artemis III to practise docking with lunar landers in Earth orbit in 2027, with landings from 2028. China plans two launches, one for the lander and one for the crew, which would meet in lunar orbit, with a first landing before 2030. These are plans, and dates move. {#c2}
- **Launches dozens of times cheaper.** Claims like this depend on a very high launch rate and very cheap refurbishing. Try Chapter 9’s lab and see how many things have to go right at once. {#c3}

This chapter will date first. It does not list every country’s or company’s projects, and it does not rank them. {.take}

## What should you watch for in a rocket launch? {#ch11}

::: strings
toc: Watching a launch
:::

Every call-out in a launch broadcast is one of these chapters happening. Watch the speed, not only the height. {.law}

{.qs}
- **It leaves slowly.** At lift-off Apollo 11’s thrust was only about {=ch5.tw} times its weight, and only the extra fifth went into speeding up. As propellant burns away the rocket gets lighter and accelerates harder (Chapter 2). {#q1}
- **“Max Q”.** The air is still fairly thick and the rocket is already fast, so the air presses on it hardest, often a little over a minute after launch. Some rockets throttle down for it. Then the air thins and the load falls (Chapter 5). {#q2}
- **Main engine cut-off and separation.** An empty bottle goes overboard (Chapter 4). Look at the speed: at this point Apollo 11 had only about three-tenths of orbital speed. The upper stages do the rest. {#q3}
- **Fairing separation.** The nose cone is useful only in air. Above the thick atmosphere it is dead weight, and the sooner it goes the better. {#q4}
- **The height stops rising, or even dips.** Nothing is wrong. The rocket is building up speed sideways (Chapter 3). {#q5}
- **About 28,000 kilometres an hour, and the upper stage cuts off.** It is in orbit. Some broadcasts show speed relative to the ground, which can read more than a thousand kilometres an hour lower. {#q6}
- **Later, another burn.** To reach a high orbit it first coasts to the right place, then raises the far side (Chapter 7). {#q7}
- **The first stage comes home.** An entry burn, then grid fins, then a landing burn (Chapter 9). {#q8}
- **Reading the spec sheet.** Payload divided by launch weight is usually just a few per cent for low orbit. And don’t compare one rocket’s low-orbit figure with another’s transfer-orbit figure (Chapters 4 and 7). {#q9}

In one sentence: a rocket speeds up by throwing its own material backwards, and since it must also carry the fuel it has not yet burned, speed gets dearer by multiples; orbit needs that speed sideways, so the rocket sheds its empty shells on the way, and on the way home it gives the speed back to the air. {#sum .sum}

::: footer
**Sources** (opened and checked on 2026-12-23 unless noted). Apollo 11’s weights, thrust, flow rates, times and trajectory: NASA Marshall Space Flight Center, *Saturn V Launch Vehicle Flight Evaluation Report, AS-506*, MPR-SAT-FE-69-9 (1969), and the ascent and entry tables of SP-4029, *Apollo by the Numbers*. Typical ascent losses, structure shares and specific impulses: Embry-Riddle Aeronautical University’s open textbook *Introduction to Aerospace Flight Vehicles*. Thrust, specific impulse and the rocket equation: NASA Glenn Research Center, *Beginner’s Guide to Aeronautics*. Floating: NASA, *What Is Microgravity?* F-1 and solid motors: Purdue University’s propulsion pages. RS-25: L3Harris data sheet (maker’s figures). Blunt bodies and shock heating: NASA Ames Research Center, *There and Back Again*; the 90% figure: NASA SP-4209, *The Partnership* (1978), chapter 3. Time to lunar orbit: NSSDCA 1969-059A.

Long March 5: China News Service, 27 December 2019. Falcon 9 payload with recovery: Spaceflight Now, 26 January 2023; without: SpaceX’s Falcon 9 page (archived copy of 1 January 2024) and its *Capabilities & Services* sheet, which says the figures are for a fully expendable rocket (maker’s figures). Cost statements: Inverse, 2020, reporting Elon Musk’s remarks of 2018 and 2020 and ULA’s estimate; Zhuque-3: Xinhua, 19 August 2026 (all makers’ claims). Landing steps: Inverse, 2017. The 37th flight: Space.com, August 2026. New Glenn: SatNews, 19 April 2026, and RTHK, 20 April 2026. Launch counts: Jonathan’s Space Report. Long March 10B: Scientific American, July 2026. Zhuque-3: Spaceflight Now and Xinhua, 19 August 2026; reports that it fell: Venture Atlas, 24 August 2026. Starship: AIAA’s Aerospace America and Aerospace Global News, November 2026; Spaceflight Now, 22 December 2026. Electric propulsion: NASA papers on ion and Hall thrusters, seen only as search extracts. Artemis II and III: NASA. China’s crewed lunar plan: CGTN, 1 November 2026; the 2030 target: China’s crewed space programme, press conference of 30 October 2025, reported by The Paper.

**Models.** Chapter 1: momentum conserved throw by throw. Chapter 4: the rocket equation with identical stages. Chapter 5: a point mass in a plane, with the 1976 standard atmosphere turning with the Earth, integrated by a fourth-order Runge–Kutta method; the drag coefficients, the three nose angles and the timing of the tilt are mine. Chapter 6: one-dimensional isentropic nozzle flow, with a ratio of specific heats of 1.2 and a chamber pressure of 7 MPa (my settings). Chapter 7: two instantaneous burns between circular orbits. Chapter 9: simple algebra on cost and payload.

Written by Claude Code (claude-opus-5-6). For understanding only, not engineering, investment or safety advice.
:::
