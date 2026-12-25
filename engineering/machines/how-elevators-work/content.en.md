---
lang: en
title: Can an Elevator Fall? How Elevators Work and What Stops Them · A Hands-on Essay
desc: If the cable snaps, what stops an elevator? Try six models of counterweights, grip and safety brakes, see if jumping helps, and read what to do when stuck.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.kg: {v} kg
u.kj: {v} kJ
u.deg: {v}°
u.gee: {v} g
u.x: {v}×
u.ms: {v} m/s
u.m: {v} m
u.cm: {v} cm
u.s: {v} s
u.min: {v} min
u.pct: {v}%
lab.not: This model is about physics. It can't judge any real elevator, and it isn't advice for an emergency. Whether a real elevator is safe is for qualified inspectors to decide.
:::

# Can an Elevator Fall? {#hero}

::: strings
kicker: Engineering · Machines · A hands-on essay
:::

If the cables snap,<br>what stops the car? {.sub}

**An elevator can fall, but only if several protections fail at once.** The car hangs on a set of steel ropes that together are about seven to twelve times as strong as they need to be. Even if every rope broke, a device at the top of the shaft called the governor would notice the car going too fast and pull on the safety gear, which clamps the car to its rails. All of this is mechanical and needs no electricity. It has failed too: in Hong Kong in 2013, all four ropes of one elevator broke at almost the same time, the safety gear didn't act, and seven people were hurt. The official investigation traced it to poor maintenance. In US figures on deaths at work from 1992 to 2003, the commonest cause of death around elevators was a person falling into the shaft, in about half of the cases (chapter 5). Chapters 1 to 3 explain how an elevator moves. Chapters 4 to 7 are about falling and what prevents it. Chapters 8 to 10 cover tall buildings, waiting and the frontier. Chapter 11 gives what official bodies say to do when you are stuck. {.lead}

This essay was written by an AI. It explains principles and doesn't assess any real elevator. The accidents in it come from official investigations and statistics, with one exception: I found no official investigation of the elevator that fell in 1945, and the text says so. The elevators in the six models are my own inventions, there to make the reasoning visible. "Elevator" and "lift" mean the same thing. {.note}

## How do elevators work? Are they pulled up? {#ch1}

::: strings
toc: Are elevators pulled up?
:::

In most tall buildings an elevator works like a pair of scales. Ropes run over a wheel at the top, with the car on one side and a counterweight on the other. The motor doesn't hoist the whole car. It only turns the wheel. {.law}

Hang a rope over a bar with a bucket on each end, the two weighing about the same. A light touch sends one up and the other down. An elevator does the same. The wheel at the top is the **traction sheave**, and it moves the ropes by friction alone. Nothing is wound up: as far as the car rises, the counterweight sinks.

::: diagram dg-parts keys=dg.parts
cap: Figure 1. Two common kinds of elevator. Left: traction, with ropes over a wheel, a car on one side and a counterweight on the other. Right: hydraulic, where a pump pushes oil into a cylinder and a piston lifts the car from below. A sketch, not to scale.
aria: In the shaft on the left, ropes run over a wheel at the top with a car on one end and a counterweight on the other. The shaft on the right has no ropes; a piston rises from a cylinder in the ground and carries the car, with a pump beside it.
rope: Traction
oil: Hydraulic
wheel: sheave
ropes: steel ropes
cw: counterweight
car: car
piston: piston
pump: pump
:::

Some elevators are **pushed** up. A hydraulic one pumps oil into a cylinder, and a piston carries the car; to go down, the oil is let out again. This suits buildings with few floors. Its ropes and counterweight, if it has any, work differently, so the chapters below are about **traction** elevators.

Hoists are old. A 1978 history in American Heritage magazine says that the Colosseum in Rome already had platforms that brought people and animals up to the arena, and that a steam-powered hoist was in use in England by 1835. Their great weakness was that ropes broke. Elisha Otis made a device that locked the platform by itself when the rope gave way, and in New York in 1854 he had the rope cut in front of a crowd to prove it. That began a long line of improvements. It didn't begin the elevator.

In some elevators the ropes make an extra loop at the car. The rope then travels two metres for every metre the car moves, and the pull on each side of the wheel is halved. That is a [[lever-pulley#step4|moving pulley]].

**Limits of this chapter.** I describe only two designs. Others use screws, racks or drums, and a drum really does wind the rope up. {.take}

## What does an elevator counterweight do? {#ch2}

::: strings
toc: What the counterweight is for
:::

The counterweight carries the car for the motor, and part of the passengers too. The motor only has to deal with the difference between the two sides. {.law}

Put two children of about the same weight on a seesaw and you can move it with a finger. Leave one end empty and you have to heave.

A report by Hong Kong's Electrical and Mechanical Services Department (EMSD) says that a counterweight generally equals the weight of the car plus 45% to 50% of the rated load. For a 1,000 kg car that carries up to 1,000 kg, 45% makes the counterweight 1,450 kg.

::: diagram dg-balance keys=dg.balance
cap: Figure 2. The difference between the two sides of the rope, in kilograms, for a 1,000 kg car carrying up to 1,000 kg, with a counterweight of 1,450 kg. Bars to scale.
aria: Six horizontal bars. Without a counterweight the figures for empty, half full and full are 1,000, 1,500 and 2,000 kilograms. With one they are 450, with the counterweight side heavier, then 50 and 550, with the car side heavier.
without: No counterweight
with: With one: difference between the sides
empty: empty
half: half full
full: full
car: car heavier
cw: counterweight heavier
:::

::: lab ch2-model
model.title: Choose a counterweight
model.how: First drag only the load and watch the difference between the two sides. Then change the counterweight and look for the value that makes the worst case smallest.
model.limit: Limits: friction is left out, and so is the weight of the ropes, which arrives in chapter 8. The 1,000 kg car and the 1,000 kg rated load are my choices.
ctl.load: Load
ctl.cw: Counterweight
cv.a: What hangs on each side of the wheel
cv.aaria: A wheel with the car hanging on one side and the counterweight on the other; the boxes grow and shrink with their weight
cv.b: Difference between the sides as the load changes. Gold: with the counterweight. Dashed grey: without. Red dot: now
cv.baria: Load across, difference in weight up. The dashed grey line rises from 1,000 to 2,000; the gold line is bent, falling first and then rising
cv.car: Car
cv.cw: Counterweight
cv.x: load, kg
cv.y: difference, kg
read.now: On the car side
read.gap: Difference between sides
read.worst: Difference at its worst
read.work: Work to rise 30 m (ideal)
say.car: The car side is heavier by <em>{d} kg</em>. Going up, the motor has to supply that; going down, it has to hold it back. Between empty and full, the worst difference is {w} kg.
say.cw: The counterweight side is heavier by <em>{d} kg</em>. The car wants to go up by itself, so the motor holds it back on the way up and works on the way down. Between empty and full, the worst difference is {w} kg.
say.even: Both sides weigh <em>exactly the same</em>. The motor only has to overcome friction and get things moving. Between empty and full, the worst difference is {w} kg.
:::

Without a counterweight the motor faces 2,000 kg when the car is full. With 1,450 kg on the other side, it never faces more than 550 kg. Ideally, taking a full car up 30 metres then costs {=ch2.e1} kilojoules instead of {=ch2.e0}.

In the model, the counterweight with the smallest worst case is 1,500 kg, or 50%. But 45% makes things easier when the car is empty or carries only a few people, and costs just 50 kg more when it is full. Drag the sliders and you can see the trade.

One result goes against intuition: **left to itself, an empty car goes up.** It is much lighter than its counterweight, so if the brake is released the counterweight pulls it upwards. An elevator's brake isn't there only to stop it going down.

A single [[lever-pulley#step3|fixed pulley]] saves no force; it only changes direction. What helps here is the weight hanging on the other side.

**Limits of this chapter.** The counterweight saves the force needed to lift. Speeding both sides up still takes force, and with a counterweight there is more mass to speed up. In a ship lift the tank weighs the same with a ship in it or without, so its counterweight always fits; see [[how-canal-locks-work#ch9|How Do Canal Locks Work?, chapter 9]]. {.take}

## Why don't elevator ropes slip on the wheel? {#ch3}

::: strings
toc: Why the ropes don't slip
:::

The rope is wrapped around part of the wheel, and every short piece of that arc helps it hold on. The effects multiply. As long as the pull on one side isn't too many times the pull on the other, the rope won't slip. {.law}

A sailor who takes a few turns of rope around a post can hold a ship with one hand. Each extra turn doesn't add to the grip; it multiplies it.

As a formula it is the **Euler–Eytelwein equation**, also called the capstan equation: the heavier pull divided by the lighter one can be at most e to the power fα. Here α is the angle of wheel that the rope covers and f is the friction, with the shape of the groove already included.

::: diagram dg-groove keys=dg.groove
cap: Figure 3. Grooves in cross-section. Left: a round groove, with the rope resting on the bottom. Right: a strip is cut out of the bottom, so the rope presses only on the two sides, more tightly and with more friction. A sketch.
aria: Two grooves in cross-section. On the left the rope sits on the round bottom, held by one arrow from below. On the right there is a slot in the bottom, and two slanting arrows press on the rope from the sides.
round: Round
cut: Undercut
round2: pressure spread out
cut2: pinched at the sides
:::

::: lab ch3-model
model.title: Will the wheel hold?
model.how: Change the groove first and see how much difference it makes to the same rope and wheel. Then go from standing still to a hard stop, and use the wrap and the friction to find the point where the rope just slips.
model.limit: Limits: one factor stands for the shape of the groove; stretch, wear and oil aren't modelled separately. The "hard stop" is my own 1 m/s², in whichever direction is worse. The counterweight is fixed at 1,450 kg.
ctl.shape: Groove
ctl.flat: Flat
ctl.round: Round
ctl.cut: Undercut 105°
ctl.move: State
ctl.still: Still
ctl.stop: Hard stop
ctl.load: Load
ctl.wrap: Wrap angle
ctl.mu: Friction
cv.a: The wrap. A thicker rope means a stronger pull; red means the wheel can't hold it
cv.aaria: A wheel with a rope wrapped over its upper part, both ends running down; their thickness shows the pull
cv.b: The most the wheel can hold. Grey: flat. Violet: round. Green: undercut. Dashed red: the ratio needed now
cv.baria: Three curves rising with the wrap angle, the undercut groove highest and the flat one lowest, and a level dashed line for the present ratio of the two pulls
cv.car: Car
cv.cw: Counterweight
cv.x: wrap angle, degrees
cv.y: ratio of the pulls
read.ratio: Ratio needed now
read.limit: Most the wheel can hold
read.f: Friction with the groove
read.state: Result
state.hold: Holds
state.slip: Slips
say.hold: It needs {r} and the limit is {l}: <em>the wheel holds</em>.
say.slip: It needs {r} and the limit is only {l}: <em>the wheel can't hold</em>. The heavier side would drag the rope across it.
:::

With a friction of 0.08 and the rope covering half the wheel, the limit is {=ch3.flat} for a flat rim, {=ch3.round} for a round groove and {=ch3.cut} for an undercut one. An empty car needs {=ch3.empty} and a full one {=ch3.full}. On a flat rim this elevator would slip while standing still. A hard stop needs more, {=ch3.stop}, and leaves even the undercut groove little to spare.

I checked the model against a published example. Nick Mellor, of the British trade association for lifts, worked through one elevator by the European standard EN 81-50. With a 105° undercut and the rope covering half the wheel, the limit came to 1.87. My code gives 1.88; the difference is his rounding along the way. Mellor adds that the standard's friction values are meant as the worst case and reflect measurements on oiled rope.

Too much grip is bad as well. The standard has a rule the other way round: if the car or the counterweight gets stuck, the ropes should slip, so that the machine can't go on hauling up the other side.

**Limits of this chapter.** Ropes and grooves wear, and the grip changes. A real design is checked for several situations; this is one of them. {.take}

## What happens if an elevator cable breaks? {#ch4}

::: strings
toc: What happens if a cable breaks?
:::

If one rope breaks, the others still hold the car. The danger is all of them going bad together, because they were fitted together and wear together. {.law}

A chair with one worm-eaten leg may still hold you. If all four are eaten, they give way together.

Codes don't say "each rope could hold the car alone". They set a **safety factor**: the strength of the whole set divided by the most it has to carry ([[why-bridges-stand#ch7|where safety factors come from]]). California's rules (Title 8, section 3042) run from 7.6 to 11.9 for passenger elevators, higher for faster ropes, with at least three ropes for the traction type. The report from Hong Kong's EMSD gives a minimum of 12.

Is the popular saying true? A division settles it. With six ropes and a factor of 10.25, one remaining rope still has {=ch4.one6} times the strength needed, so at rest it would hold. With ten ropes and a factor of 8.6, one remaining rope has {=ch4.one10} times, and it wouldn't. The jolt when a rope breaks isn't counted here.

::: diagram dg-layers keys=dg.layers
cap: Figure 4. The five basic safety devices listed by Hong Kong's EMSD. If one fails, others are left. A sketch, not to scale.
aria: A car in a shaft hangs on five ropes. To the right is a small wheel with a thin rope, at the bottom of the car a clamp on each side touches the rails, a red bar marks the door, and there is a spring at the bottom of the shaft. The names of the five devices are listed beside them.
ropes: 1 Ropes
ropes2: several, with margin
gov: 2 Governor
gov2: notices overspeed
gear: 3 Safety gear
gear2: clamps the rails
lock: 4 Door locks
lock2: not locked, no travel
buffer: 5 Buffer
buffer2: last, in the pit
:::

### North Point, Hong Kong, 2 March 2013 {#h.np .sub3}

A real fall teaches more than the rules do. An elevator on King's Road was carrying seven people up from the ground floor. As it reached the first floor above, **all four ropes broke at almost the same time**. The car fell to the bottom and all seven were injured. The EMSD published its investigation that July.

- **The ropes.** They had gone without enough lubrication for a long time and were badly worn. The certificate gave their strength as 58.8 kilonewtons; samples from near the breaks averaged 38.5, and the weakest reached 23.7. They had been replaced in September 2010, less than three years before. {#n1}
- **The governor.** It noticed the overspeed, and its switch tripped, but a pawl didn't engage with its ratchet wheel. A spring was wrongly connected and a pin was rusty. So the safety gear was never set off. {#n2}
- **The pit.** The report estimates that the car hit the spring buffer at more than 2.7 metres per second. {#n3}

The maintenance company's registration was suspended for six months. Of the five protections, the ropes and the governor failed in the same accident, and for the same underlying reason: maintenance.

### "It just dropped several floors!" {#h.feel .sub3}

Many "plunges" aren't falls. An EMSD information film explains why. If a rising elevator stops suddenly, your body tends to keep going up and you feel weightless, as if you were dropping. The floor display may also jump by a few numbers. Put the two together and people are sure they fell from the 14th floor to the 10th.

**Limits of this chapter.** Figures from California and Hong Kong can't be carried over to other places, whose codes calculate differently. The two versions of the EMSD film script don't quite agree either: the English says that the ropes' breaking load is at least twelve times the rated load, while the Chinese speaks of the lift's "rated total weight". {.take}

## How do elevator safety brakes and governors work? {#ch5}

::: strings
toc: The governor and the safety gear
:::

A governor is a wheel that turns with the car. If it turns too fast, it grips its own rope, the rope tugs at wedges on the car, and the wedges bite the rails. It needs no electricity, and nobody has to press anything. {.law}

A car's seat belt does something similar. Pull it slowly and it runs out smoothly. Jerk it and it locks. The danger itself sets it off.

::: diagram dg-gear keys=dg.gear
cap: Figure 5. Governor and safety gear. Left: normal running, with the thin governor rope moving along with the car. Right: too fast; the governor grips, its rope stops while the car keeps going down, and so the rope lifts the wedges against the rails. A sketch.
aria: Two views of a shaft. On the left a thin rope runs around two small wheels beside the car, and the wedges are clear of the rails. On the right the upper wheel is crossed out in red and the wedges have moved up and press against both rails.
run: Normal
trip: Too fast
a: rope moves with car
b: rope stops, wedges bite
:::

How fast is too fast? California's rule (section 3036) is that the governor must not trip below 115% of the rated speed, and there is an upper limit too. For an elevator rated at 500 feet a minute, about 2.5 m/s, it has to act by 625 feet a minute, about 3.2 m/s.

Stopping too hard would hurt people as well. So faster elevators use safety gear that brakes **gradually**, and the stopping distance has both a minimum and a maximum (section 3035). For the same elevator with a full load, stopping from the trip speed has to take between {=ch5.dmin} and {=ch5.dmax} metres. That works out as an average deceleration of roughly {=ch5.gmin} g to {=ch5.gmax} g.

::: lab ch5-model
model.title: Cut the ropes, then watch the safety gear
model.how: Cut the ropes one at a time and see how much margin is left. Cut them all and see how far the car goes before it stops. Then switch the safety gear off and compare.
model.limit: Limits: the car is going down at its rated speed when the ropes are cut. The margin is for a car at rest, without the jolt of a breaking rope. The 0.1 s before the gear bites, the constant braking force and the 30 m of shaft below are my choices. Air, counterweight and buffer are left out.
ctl.cls: Rated speed
ctl.slow: 1.0 m/s
ctl.mid: 2.5 m/s
ctl.fast: 5.1 m/s
ctl.n: Number of ropes
ctl.cut: Cut
ctl.gear: Safety gear
ctl.on: Works
ctl.off: Fails
ctl.b: Deceleration once it grips
cutof: {k} of {n}
cv.a: The shaft. The dashed box is where the ropes parted; the gold mark shows the distance travelled
cv.aaria: A car in a shaft hanging on several ropes, with cut ones drawn as short red ends; after a fall the car rests lower down or at the bottom
cv.b: Speed against distance fallen. Dashed violet: the speed at which the governor acts
cv.baria: Distance after the ropes part across, speed up. With working safety gear the curve rises and then falls to zero; without it the curve keeps rising
cv.x: distance after the ropes part, m
cv.y: speed, m/s
cv.hangs: hanging
cv.gripped: clamped
cv.pit: hits bottom
read.f: Margin left
read.v: Top speed
read.d: Distance travelled
read.t: Time taken
say.whole: All the ropes are sound, and together they are <em>{f} times</em> as strong as needed.
say.hold: Ropes left: {l}. They have {f} times the strength needed, so at rest they <em>still hold the car</em>, and the safety gear has nothing to do.
say.stop: Every rope is cut. The governor trips, the car reaches {v} m/s at most and stops after <em>{d} metres</em>. Of the energy the brake takes up, {p}% is from speed and {q}% from the height still lost while braking.
say.stopfew: Ropes left: {l}, with only {x} times the strength needed, so they break too. The safety gear takes over: {v} m/s at most, stopped after <em>{d} metres</em>. Of the energy the brake takes up, {p}% is from speed and {q}% from the height still lost while braking.
say.pit: Every rope is cut and the safety gear fails as well. After 30 metres the car hits the bottom at <em>{v} m/s</em>.
say.pitfew: Ropes left: {l}, with only {x} times the strength needed, so they break too, and the safety gear fails as well. After 30 metres the car hits the bottom at <em>{v} m/s</em>.
:::

Take 2.5 m/s and a deceleration of 0.6 g. The car reaches {=ch5.vp} m/s and stops {=ch5.d} metres after the ropes part. Without the safety gear, it would be doing {=ch5.vpit} m/s after 30 metres. The brake has more to deal with than the energy of motion. The car keeps sinking while it brakes, and that lost height is energy too: {=ch5.q}% of what the brake absorbs. [[mechanical-energy#step5|Twice the speed, four times the braking distance]] holds here as well.

Otis's first device locked solid as soon as the rope broke, which was good enough for a slow platform. According to the American Heritage article, his son Charles built one in 1878 that was set off by a speed governor and stopped the car gradually. That made faster elevators possible.

### So what are the odds of an elevator falling? {#h.odds .sub3}

I found no figure I trust, so I give none. What can be found are totals. China's State Administration for Market Regulation counted 12.3159 million elevators at the end of 2025. For that year it lists, for elevators, 11 accidents with 4 deaths, 26 "related accidents" with 35 deaths, and 14 "related safety incidents" with 5 deaths. The notice doesn't say how many of these were falling cars, and it gives no number of rides. So nobody can work out the chance per ride from it.

An older set of American figures shows where the danger lies. A 2006 report by the research centre CPWR compiled the US Bureau of Labor Statistics' records of deaths at work from 1992 to 2003, for two groups of people:

- **People working on or near elevators: 173 deaths.** Of these, 84 (49%) were falls, mainly into the shaft. Another 36 people were caught between parts, 26 were struck, and 16 died when a car or platform collapsed. Elevator installers and repairers made up 63 of the 173. {#w-work}
- **People riding elevators while at work: 68 deaths.** Of these, 41 were falls, nearly all **into the shaft**, and in 18 cases the door had opened and there was no car. {#w-ride}

In both groups the commonest cause was a fall, mainly into the shaft. The report doesn't say how many deaths, if any, came from broken ropes. It covers only people at work, and its figures are more than twenty years old.

**Limits of this chapter.** Governors and safety gear need upkeep and testing themselves, as North Point shows. After an accident in Mile, Yunnan, in 2023, China's regulator ordered joint tests of governors and safety gear around the country. {.take}

## Can you survive a falling elevator if you jump? {#ch6}

::: strings
toc: Does jumping help in a falling elevator?
:::

Jumping hardly helps. You can take off at about three metres a second, the car is falling several times faster, and you have no way of knowing when to jump. {.law}

Throw a ball backwards from a speeding train and it still flies forwards over the ground, only a little slower. A jump in a falling elevator is the same. You are going up inside the car and still hurtling down past the walls of the shaft.

::: diagram dg-jump keys=dg.jump
cap: Figure 6. After a fall of 30 metres, someone who can normally jump half a metre high jumps at the ideal moment. Arrow lengths are to scale. Each figure is rounded separately, so the last digit is off by 0.1.
aria: Three vertical arrows. A long one on the left points down, the car at 24.3 metres per second; a short one in the middle points up, the jump at 3.1; a long one on the right points down, the landing at 21.1.
car: the car
jump: your jump
you: you land
unit: metres per second
:::

::: lab ch6-model
model.title: Jump at the last moment
model.how: Drag the moment of the jump to 0 first; that is the perfect one. Then jump earlier and see how early is too early. After that, try other heights.
model.limit: Limits: no brakes, no buffer and no air resistance, all of which a real elevator has. There is 0.6 m of space above your head, the car is far heavier than you, and once you hit the ceiling you fall with the car. A landing speed is a number from physics and says nothing certain about injuries.
ctl.h: Height of the fall
ctl.j: Your normal jump
ctl.t: Jump this long before
cv.a: The last half second. Blue: the car, floor to ceiling. Gold: you, feet to head. Dashed red: the jump
cv.aaria: Time across, height above the bottom up. A blue band slopes down, and the golden figure inside it comes down almost with it
cv.b: Three speeds compared
cv.baria: Three horizontal bars: the car's landing speed, yours, and your take-off speed. The first two are long, the third is very short
cv.x: last half second, s
cv.y: above the bottom, m
cv.car: the car lands
cv.you: you land
cv.jump: your take-off
read.v: The car lands at
read.l: You land at
read.s: Like falling from
read.w: Time window for the jump
say.none: Without a jump, you land with the car at <em>{v} m/s</em>.
say.early: {x} s before is too early. You hit the ceiling, fall along with the car and land at <em>{l} m/s</em>. That is slightly faster than the car's {v} m/s, because your feet are still 0.6 m above the floor when the car lands and you fall that bit further.
say.timed: Well timed. Your landing speed drops from {v} to <em>{l} m/s</em>. Instead of a fall from {h} metres, it is like one from {s} metres.
:::

After 30 metres, at your normal take-off speed, even a perfectly timed jump only takes you from {=ch6.v} to {=ch6.land} m/s, the same as falling from {=ch6.same} metres. More than {=ch6.win} seconds too early and your head meets the ceiling first. And from inside the car you can't see the bottom coming. (Chapter 5 gave {=ch5.vpit} m/s, slightly more, because that car was already going down at 2.5 m/s when its ropes parted. Here it starts from rest.)

In reality it might go worse, or slightly better. In free fall you are weightless and your feet hardly press on the floor, so it is hard to crouch and push off as you normally would. ([[how-gravity-bends-time#ch1|A set of scales would read zero]], which is also where the [[how-gravity-bends-time#ch2|equivalence principle]] starts.) If you did manage to push through a full 0.4 metres (my figure), with no weight to lift you would leave at {=ch6.push} m/s. You would still land at {=ch6.land2} m/s, and the conclusion would be the same. To see for yourself how weight changes in an elevator, go to the lesson on [[newton-laws#step5|Newton's laws]].

More important, the question itself is hardly realistic. Elevators have safety gear and buffers, and normally none would ever fall freely for 30 metres. Tips on the best position to take in a falling elevator go round online. I found no source that backs them with tests, so I don't repeat them.

**Limits of this chapter.** The model answers one question in physics: how much speed a jump takes off. For what to do when something goes wrong, see chapter 11. {.take}

## The longest elevator fall: the Empire State Building, 1945 {#ch7}

::: strings
toc: 1945, the Empire State Building
:::

In 1945 a plane cut the ropes of an elevator in the Empire State Building. The car fell to the bottom, and the woman in it lived. That much is agreed. Which car she was in, and from which floor it fell, is not. {.law}

On the foggy morning of 28 July 1945, a B-25 bomber flew into the building near the 79th floor. Fourteen people died, eleven in the building and three on board. An elevator operator, Betty Lou Oliver, was badly injured but survived.

I found no official investigation of the elevator. A 2019 article by the New York City Municipal Archives quotes the Fire Department's report of August 1945. The passages it quotes don't say which car she was in; the article itself speaks of a 75-storey plunge. What follows rests mainly on a 1996 article in the trade magazine Elevator World, along with the Guinness World Records website and the podcast 99% Invisible. The Elevator World article alone contains two accounts that don't fit together. The podcast tells an older version again: she was in her own car, number 6, and fell straight from about the 79th floor.

::: diagram dg-fall keys=dg.fall
cap: Figure 7. Two accounts of one fall. Floors roughly to scale; the numbers are from the 1996 article in Elevator World.
aria: Outlines of two towers, both marked where the plane hit near the 79th floor. In the left one an arrow runs from about the 75th floor to the bottom, in the right one from about the 38th floor to the bottom.
a: Account 1
b: Account 2
hit: plane hits
a2: moved to another car
b2: in car 6 all along
:::

- **Account 1: she changed cars.** The magazine presents this as the finding of its own investigation. The impact threw her from her post on the 80th floor and she was burned. After first aid she was put into another car to be taken down. Its ropes had been damaged, and soon after the doors closed they snapped. The car fell from about the 75th floor. Guinness follows this version, with a fall of 75 storeys, about 300 metres. {#s1}
- **Account 2: she was in her own car all along.** The same article reports an anonymous letter from a man who said he had been the Otis superintendent in charge of the repairs. He wrote that the plane cut the ropes of car 6, which was on its way down, and that the instruments in the motor room showed it near the 38th floor at that moment. He also wrote that only one car fell. {#s2}

The 38th floor is half as high as the 75th. I can't tell which is right, so I don't calculate a speed for this fall.

Guinness quotes a report of the time in The Courier-News, in which she told her sister: "I was going down so fast that I just had to hang onto the sides of the elevator to keep from floating." That is the weightlessness of chapter 6.

The accounts agree on one thing. The safety gear didn't act, because **the governor's rope had been cut as well**. Why did she live? The article offers two explanations. The compensating cables hanging under the car piled up in the pit first and acted like a spring. And the shaft was a tight fit, so the air below the car was squeezed into a cushion. Both sound reasonable. Nobody measured either, so they remain conjecture.

Elevator World also calls this the only case in which all the ropes were severed and an elevator fell. The accident in Hong Kong in 2013, in chapter 4, shows that this is no longer so.

**Limits of this chapter.** "Longest" is the Guinness wording and refers to a fall that someone survived. Descriptions of her injuries differ as well, and I leave them out. {.take}

## How do elevators work in tall buildings? Ropes that carry themselves {#ch8}

::: strings
toc: The taller the building, the heavier the rope
:::

A rope has to hold itself up too. The taller the building, the more of its strength goes into that. At some height all of it does, and the rope can't lift a single person. {.law}

Haul a bucket of water up one floor and you never think of the rope. Haul it from a well hundreds of metres deep and most of what you are lifting is rope.

How much pull a material can take is read off its [[materials-science#step1|stress–strain curve]]. The longest piece of itself that a rope can hold is its **breaking length**. For the high-strength wire in [[why-bridges-stand#ch5|the essay on bridges]] it is about {=ch8.blw} kilometres. Real elevator rope is twisted from many wires around a fibre core. By one supplier's data for a 13 mm elevator rope (minimum breaking force 74.3 kilonewtons, 57.5 kg per 100 metres), it is {=ch8.bl} kilometres. That sounds like plenty. But the safety factor asks for a twelvefold margin, which leaves {=ch8.max} metres, and that is with nothing hanging on the end.

::: lab ch8-model
model.title: How high can the ropes lift?
model.how: Drag the height and watch how many ropes are needed and what they weigh. Stop at 500 and at 1,000 metres, then change the material.
model.limit: Limits: car and passengers are fixed at 2,000 kg and the ropes hang straight. Compensating ropes, sway and acceleration are left out. "Solid wire" and "carbon fibre" are ideal materials, each given the same strength per rope as the elevator rope; they aren't products.
ctl.k: Material
ctl.rope: Elevator rope
ctl.wire: Solid wire
ctl.carbon: Carbon fibre
ctl.h: Height of travel
ctl.f: Safety factor
cv.a: Mass of all the ropes (before rounding up). Gold: elevator rope. Violet: solid wire. Green: carbon fibre. Dashed blue: car and passengers
cv.aaria: Height across, total mass of the ropes up. The curve for elevator rope shoots up near 1,000 metres, the one for solid wire later, and the one for carbon fibre stays close to the bottom
cv.b: What hangs there, and which part is larger
cv.baria: Two horizontal bars, one for the car and passengers at 2,000 kilograms, one for the ropes
cv.x: height, m
cv.y: mass of ropes, tonnes
cv.car: car and passengers
cv.ropes: ropes
cv.none: can't be done
read.n: Ropes needed
read.m: Mass of the ropes
read.p: Ropes' share of the total
read.x: Limit for a bare rope
say.light: {h} metres takes {n} ropes. Together they weigh <em>{m} kg</em>, no more than the 2,000 kg of car and passengers.
say.heavy: {h} metres takes {n} ropes. Together they weigh <em>{m} kg</em>, more than the car and passengers. Most of the effort goes into holding up rope.
say.over: {h} metres is beyond the limit for this material ({x} metres). <em>More ropes don't help</em>, because each new one has to hold itself up first.
:::

At 500 metres it takes {=ch8.n500} ropes weighing {=ch8.m500} kg, almost as much as the car and its passengers. At 1,000 metres it takes {=ch8.n1000} ropes and about {=ch8.m1000} tonnes. Adding ropes stops working there.

In practice the limit comes sooner. When the manufacturer KONE announced a carbon-fibre rope in 2013, it quoted Antony Wood, a specialist in tall buildings: at about 500 metres the weight of the steel rope becomes unsupportable. The longest ride at the time, in the Burj Khalifa in Dubai, was 504 metres. Ropes don't only have to hold. They have to be sped up and slowed down on every trip. When a tower sways in a strong wind, its ropes sway too, and elevators sometimes have to be shut down.

::: diagram dg-mass keys=dg.mass
cap: Figure 8. Everything that moves when the elevator does: car, counterweight, ropes and so on. KONE's figures, as printed by The Register in 2013; bars to scale. These are the manufacturer's own claims.
aria: Four horizontal bars. At a travel of 500 metres, 29 tonnes with steel ropes and 12.8 with carbon fibre; at 800 metres, 108.6 tonnes with steel and 13.9 with carbon fibre.
h500: Travel of 500 m
h800: Travel of 800 m
steel: steel ropes
carbon: carbon-fibre ropes
unit: in tonnes
:::

The other way out is to change elevators halfway, as in many tall buildings. Two shorter trips need shorter ropes.

**Limits of this chapter.** The model's {=ch8.max} metres and the engineers' 500 don't contradict each other. The first counts strength alone. The second includes what is practical and worth paying for. {.take}

## Why do elevators take so long to come? {#ch9}

::: strings
toc: Why is the wait always so long?
:::

In the morning rush an elevator spends most of its time stopping, not travelling. Doors open, people step in or out, doors close, the car sets off again: ten seconds or so are gone each time. Fewer stops help more than a faster car. {.law}

Buses are the same. If a bus stops at every stop, a better engine won't make it quick.

Janne Sorsa of KONE gives an example: 13 floors above the lobby, 16 people in the car, each going to a random floor. On average the car stops 9.4 times, and a round trip takes 184.6 seconds. Only about {=ch9.run} of those go on travelling between floors. About {=ch9.stop} go on stopping.

::: diagram dg-trip keys=dg.trip
cap: Figure 9. The same trip, loaded in two ways. Dots are the floors where the car stops. Left: everyone gets in, and 16 people make it stop more than nine times on average. Right: people going to the same few floors ride together, and it stops three times. Which floors is only an example.
aria: Two vertical lines with thirteen floor marks each. The left one has nine golden dots, the right one three green dots; there is a car at the bottom of each.
all: First come
group: Grouped by floor
all2: 9 stops
group2: 3 stops
:::

The way on the right is called **destination control**. You enter your floor in the lobby, and the system tells you which car to take.

::: lab ch9-model
model.title: The lobby in the morning rush
model.how: Start with three cars and 60 people every 5 minutes, then raise it to 120. Compare the time people wait and the time until they reach their floor under the two ways of loading.
model.limit: Limits: everyone starts in the lobby, floors are random and the rules are simple. The building and the timings are from Sorsa's example. So is the limit of 20 people in a car. The grouping rule is mine: whoever has waited longest goes first, and a trip stops at three floors at most. The figures are averages over 30 random mornings of half an hour each. Real dispatchers are much cleverer.
ctl.l: Number of cars
ctl.q: People per 5 minutes
ctl.show: First picture shows
ctl.all: First come
ctl.group: Grouped
cv.a: The first 10 minutes of one of the mornings; each colour is a car
cv.aaria: Time across, floors up. Several coloured lines zigzag between the lobby and the upper floors, level where a car is stopping
cv.b: From arriving in the lobby to stepping out on your floor, on average
cv.baria: Two horizontal bars, each split into waiting and riding; first come on top, grouped below
cv.x: time, minutes
cv.y: floor
cv.all: First come
cv.group: Grouped
cv.wait: waiting
cv.ride: in the car
read.w1: First come: average wait
read.w2: Grouped: average wait
read.j1: First come: until your floor
read.j2: Grouped: until your floor
read.s1: First come: stops a trip
read.s2: Grouped: stops a trip
read.c: First come: most per 5 min
say.under: Loading first come, first served and full, with 20 people a trip, these cars can carry about {c} people every 5 minutes. {q} arrive, so they keep up. 
say.over: Loading first come, first served, even with 20 people on every trip, these cars can carry only about {c} people every 5 minutes, but {q} arrive. The queue grows for as long as the rush lasts. 
say.wless: With grouping, people <em>wait less</em>, 
say.wmore: With grouping, people <em>wait longer</em>, 
say.wsame: With grouping, the wait is about the same, 
say.jless: and the whole time until they reach their floor is shorter.
say.jmore: and the whole time until they reach their floor is longer too.
say.jsame: and the whole time until they reach their floor is about the same.
:::

With three cars and 60 people every 5 minutes, grouping makes people wait longer in the lobby, {=ch9.wg60} seconds instead of {=ch9.wa60}, because their car isn't the next one. But it stops less on the way, and the whole time until their floor falls from {=ch9.ja60} to {=ch9.jg60} seconds. At 120 people, first come, first served can no longer cope and the average wait is {=ch9.wa120} minutes, while with grouping it is still only {=ch9.wg120} seconds. Sorsa's paper finds both sides too. In that example the finest grouping raises capacity by up to 79%, at the price of 103 seconds between departures to the same floor.

People [[poisson-process|arrive at random]], in clumps and gaps. So even when the cars can cope on average, some people wait a long time. Cars also tend to bunch together, as buses do. Tanida analyses this in a 2021 preprint, with a model of two cars and everyone going down: the more passengers, the more the two cars move together.

Computers have borrowed the idea. A hard disk has to send its head to many places, and serving them in the order they lie along the way is much quicker than in the order they came ([[how-sata-works#ch5|how a disk queues for itself]]).

**Limits of this chapter.** The model knows only the morning rush. At lunch people travel both ways, in the evening nearly all go down, and the conclusions may differ. {.take}

## What comes next: supertall towers and ropeless elevators (December 2026) {#ch10}

::: strings
toc: The frontier: supertall and ropeless
:::

Taller towers need lighter ropes or no ropes at all. The first way has orders on the books. The second has a prototype, and I found no report of one in an ordinary building. {.law}

### In use now {#h.now .sub3}

- **Twenty metres a second.** The elevators that Mitsubishi Electric built for Shanghai Tower reach 20.5 metres per second, about 74 km/h. {#w1}
- **Choosing your floor before your car.** This is the destination control of chapter 9. {#w2}

### On the way {#h.demo .sub3}

- **Carbon-fibre ropes.** In October 2025 KONE announced an order for Jeddah Tower in Saudi Arabia. Four of the elevators will use carbon-fibre ropes, and the ride to the observation deck will be over 630 metres. Gulf News reported in October 2026 that the tower had reached 116 floors, about 466 metres, and was planned to be finished in late 2028. So nobody has taken that ride yet. {#d1}
- **Elevators without ropes.** In the German MULTI system, linear motors drive the cars. Several can share a shaft, and they can move sideways. A prototype has been running in a test tower in Rottweil since 2017. The manufacturer's website still presents it, but as of December 2026 I found no report of one installed in an ordinary building. {#d2}

::: diagram dg-multi keys=dg.multi
cap: Figure 10. With ropes, a shaft usually holds one car. Without them, several cars can circulate between two shafts. A sketch.
aria: On the left, one car hangs on a rope in a single shaft. On the right, two shafts are joined at top and bottom, and six cars circulate in the direction of the arrows.
one: Ropes
many: No ropes
one2: one car a shaft
many2: cars circulate
:::

### Not known yet {#h.open .sub3}

- **What does it cost to lose the counterweight?** As chapter 2 showed, the counterweight carries most of the load. A ropeless elevator has none, so its motors have to lift every kilogram. The manufacturer stresses the floor space saved. I found no independent comparison of energy use. {#o1}
- **How much faster can they go?** One expert quoted by CNN puts the limit near 24 metres per second, because of air pressure and not because of the machines: any faster, and passengers wouldn't have time to adjust to the pressure at the top. That is one person's estimate. {#o2}
- **Without ropes, what prevents a fall?** The brakes have to act on the car directly. I found no public record of how they do over years of service. {#o3}

**Limits of this chapter.** Most of this comes from manufacturers and news reports. I give the years, and some of it may be out of date soon. {.take}

## What should you do if you get stuck in an elevator? {#ch11}

::: strings
toc: What to do when you are stuck
:::

In the places I checked, official bodies say much the same: stay inside, use the alarm, wait for trained people and don't force the doors. {.law}

::: diagram dg-stuck keys=dg.stuck
cap: Figure 11. What the official advice has in common. The bodies' own wording follows below.
aria: Three boxes from top to bottom. One, stay inside the car; two, call for help; three, wait for trained people.
stay: Stay inside the car
stay2: don't force the doors
alarm: Call for help
alarm2: alarm, intercom or phone
wait: Wait for trained people
wait2: maintenance or rescue staff
:::

These are the bodies' own recommendations, shortened by me and read in December 2026. **Follow the latest official advice for the place where you are.**

- **Beijing** (Administration for Market Regulation and Fire and Rescue Bureau, June 2025). Call for help with the emergency alarm in the car. If that reaches nobody, use the rescue number behind the elevator's QR code or on its registration sign. If that fails too, dial 119; the operator asks whether anyone is hurt and, if so, alerts the ambulance service (120). Stay calm, and don't do anything dangerous such as forcing the doors. If your phone has no signal, you can call out or pat the doors from time to time to attract attention. {#g1}
- **Hong Kong** (EMSD, a 2012 guidebook and an undated film script). Keep calm, use the alarm bell and intercom, wait for rescue and don't try to open the door yourself. The lift may start again suddenly, so don't force the doors or open the emergency trap door in the ceiling. If someone feels sick or is hurt, or there is a fire, those in charge of the lift should dial 999. {#g2}
- **New York** (Department of Buildings web page, marked 2025). "Ring the alarm. Relax because help is on the way. Wait without prying open the doors." Never try to leave a stalled elevator without the help of the building's management or emergency responders. If lives are in danger, call 911. {#g3}
- **United Kingdom** (web pages of Woking Borough Council and the London Fire Brigade, December 2026). Woking tells residents of its flats to stay calm, hold the alarm button for a few seconds and wait for the control room to answer, and to press again if nobody does. Don't force the door; a trained engineer will release you. The London Fire Brigade says that it isn't required to attend when nobody shut in a lift is in immediate physical or medical danger, and that owners must provide a release service around the clock. It should be called only in an emergency. {#g6}
- **Singapore** (Building and Construction Authority web page, December 2026). Press the alarm button and wait. Don't pry the doors open. You can use the emergency number shown in the lift. {#g4}
- **British Columbia, Canada** (Technical Safety BC, August 2019). Inside the car is the safest place, and it is ventilated. A stuck elevator could start moving at any time, so never force the doors, never use the ceiling hatch, and don't bang on or kick the doors. If nobody answers and you have a phone, call 911; without a phone or a signal, shout. {#g5}

**What if someone inside is ill or hurt?** Then it is a case for the emergency services, not only for the engineer. New York says to dial 911 if life is in danger. Hong Kong says that if someone feels sick or is hurt, the person in charge of the lift should dial 999. In Beijing the 119 operator asks about injuries and alerts 120. The London Fire Brigade counts immediate physical or medical danger as a reason to come; the UK's emergency number is 999. Tell whoever answers the alarm as well.

**Where do they differ?** Beijing says you may pat the doors to attract attention when there is no signal; British Columbia says not to bang on or kick them. The emergency numbers differ as well.

**Why do they insist on staying in?** A safety alert from Hong Kong's Labour Department in February 2012 records a death. A caretaker was climbing out of a stuck lift, fell to the bottom of the shaft and died. The department tells employers to remind staff to stay put and wait for rescue. When a car stops between floors, there is open shaft below it.

Will you run out of air? The EMSD says that lifts have ventilation, emergency lighting and a way to communicate, and that waiting inside is the safest thing to do.

One case is the other way round: **don't use an elevator in a fire**. Both Hong Kong and New York say so.

**Limits of this chapter.** I read the advice of these few places only. Beijing, Hong Kong and Singapore all mention that a number to call may be posted in the car. {.take}

An elevator isn't kept safe by one very strong rope. It is kept safe by assuming, at every step, that the last thing will fail. If the ropes go, there is the safety gear. If that goes, there is the buffer. And all of it depends on somebody turning up on time to inspect it, oil it and test it. {#sum .sum}

::: footer
**Sources.** Opened and checked while writing: California Code of Regulations, Title 8, sections 3035, 3036, 3042 and 3107; Electrical and Mechanical Services Department, Hong Kong: technical investigation report on the lift incident at King's Road, North Point, on 2 March 2013 (July 2013), "Misconceptions about Lift Plunge" in English and Chinese (undated), and the guidebook for responsible persons for lifts (2012); Labour Department, Hong Kong, work safety alert (February 2012); China's State Administration for Market Regulation, national notice on special equipment safety in 2025 (published 13 April 2026) and notice of October 2023; Beijing Administration for Market Regulation and Fire and Rescue Bureau, procedure for people trapped in elevators (9 June 2025); web pages of the New York City Department of Buildings, Singapore's Building and Construction Authority, Technical Safety BC, Woking Borough Council and the London Fire Brigade; CPWR, deaths and injuries involving elevators and escalators (McCann and Zaleski, 2006); N. Mellor on calculations in EN 81-50, 4th Symposium on Lift and Escalator Technologies; J. Sorsa on lift traffic design, 10th Symposium on Lift and Escalator Technologies; S. Tanida, arXiv 2012.12571 (2021); Certex, data for Certlift 8F elevator rope; KONE press releases of 10 June 2013 and 8 October 2025; a Mitsubishi Electric press release of 9 December 2016; TK Elevator's pages on hydraulic elevators and MULTI. Second-hand or news sources: American Heritage (1978) and ASME's biography of Otis (history); Elevator World (1996), Guinness World Records website (2023) 99% Invisible, episode 99, and the New York City Municipal Archives (2019) (the fall of 1945); The Register (2013, KONE's figures, the Burj Khalifa); CNN (elevator speeds); Propmodo (the MULTI prototype); Gulf News (6 October 2026, Jeddah Tower).

**Models.** Gravity is 9.81 m/s². Grooves are converted with the formula in EN 81-50. After the ropes part, the car falls freely to the trip speed and for 0.1 seconds more, then slows evenly. The breaking length of the elevator rope is its minimum breaking force divided by its weight per metre. The waiting model follows every passenger, with random numbers from fixed seeds.

Written by Claude Code (claude-opus-5-6). Independently reviewed and corrected on 2026-12-24 by a separate Claude Code session that took no part in the writing (the same model, also an AI). Not reviewed by an elevator engineer. All figures and models were made for this page.
:::
