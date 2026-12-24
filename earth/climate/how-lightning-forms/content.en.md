---
lang: en
title: How Does Lightning Form, and What Causes Thunder? · a hands-on essay
desc: How lightning forms in clouds, step by step: how charge builds up, whether it strikes up or down, why thunder rumbles, and how far away lightning is.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.kvm: {v} kV/m
u.km: {v} km
u.m: {v} m
u.s: {v} s
u.c: {v} C
u.ka: {v} kA
u.gj: {v} × 10⁹ J
u.pct: {v}%
u.kwh: {v} kWh
u.w: {v} W
u.kw: {v} kW
u.x: {v} times
u.cells: {v} cells
u.of: {v} of {n}
u.no: No. {v}
:::

# How Does Lightning Form, and What Causes Thunder? {#hero}

::: strings
kicker: Earth and space · Climate · a hands-on essay
:::

How do vapour and grains of ice<br>build up a hundred million volts? {.sub}

**Thunder now, and you are outside? Go indoors, or into an enclosed car with the windows up, before you read on.** {#n.now .note}

**Inside a thundercloud, small ice crystals and soft hail keep colliding in the rising air. One side carries off positive charge, the other keeps negative charge, and wind and gravity sort them into the top and the middle of the cloud. The charge builds until the air gives way and a thin conducting channel opens. A huge current rushes through it: that is lightning. In a few millionths of a second the air in the channel heats to about 30,000 °C (54,000 °F) and bursts outward, and that shock reaches your ears as thunder.** Chapters 1 to 4 follow how a flash forms and picks where to land. Chapters 5 and 6 are about thunder and distance. Chapter 7 adds up the energy, Chapters 8 and 9 look at lightning rods and cars, Chapter 10 at what nobody has solved yet, and Chapter 11 gives the weather services' safety advice. {.lead}

**If there is thunder now, read this first (web pages read on 24 December 2026).** The US National Weather Service says no place outside is safe. When you hear thunder, go into a substantial building with electricity or plumbing, or an enclosed metal-topped car with the windows up, and stay there for at least 30 minutes after the last thunder. If you are in or near water, or on high ground, leave now. Once indoors, do not shower or wash your hands, and keep off plumbing and anything plugged in. The China Meteorological Administration's guide for an orange lightning warning (Order No. 16, 2007) tells people who are outdoors to go into a building with lightning protection or a car, and not to shelter under trees or utility poles. **Someone who has been struck is safe to touch** (US National Weather Service). **Call the emergency number at once:** 911 in the US, 999 in the UK, 112 in the EU, 120 in China. **If they do not respond and are not breathing normally, start CPR straight away.** Chapter 11 has the details. {.note}

This essay was written by an AI. The numbers from the models are computed by the page itself, and the others were checked against the sources listed at the end. Three labels show how sure we are: <span class="tag ob">Measured</span> is an observation, <span class="tag mo">Modelled</span> is the result of a calculation, and <span class="tag di">Disputed</span> means the experts disagree. Where I read only a summary, or saw a claim only as quoted elsewhere, the text says so: <span class="ab">abstract only</span> or <span class="ab">second-hand</span>. {#n.ai .note}

## How does lightning form in clouds? {#ch1}

::: strings
toc: How a cloud gets its charge
:::

When a small ice crystal bounces off a lump of soft hail, each leaves with a different charge. The light one is blown upward, the heavy one stays below, and the cloud becomes a giant battery. {.law}

A thundercloud is a heap of warm, moist air. As the air rises it cools, its vapour [[water-cycle#step1|condenses into cloud]], and the top reaches heights far below freezing. Rising warm air also drives [[atmospheric-circulation|the circulation of the whole atmosphere]], and over a warm sea a cluster of such clouds may, if the conditions are right, [[how-hurricanes-form#ch2|grow into a hurricane]].

Pull off a jumper in winter and it crackles. Two things touched and parted, and their charges no longer balance. A thundercloud does the same on an enormous scale. In its middle and upper parts, three things are crowded together: tiny **ice crystals**; droplets colder than 0 °C that have not frozen, called **supercooled water**; and **graupel**, soft hail that looks like little polystyrene beads. The crystals ride up with the rising air. The heavier graupel rises more slowly, or falls. So the two keep bumping into each other.

In the leading explanation, this happens mostly where the cloud is about −15 to −25 °C (5 to −13 °F). After a collision the crystal is usually positive and the graupel negative. The rising air takes the crystals to the top and leaves the graupel in the middle. So positive charge gathers high up, negative charge in the middle, and often there is a small patch of positive charge near the base. {#p.sep}

::: diagram dg-charge keys=dg.charge
cap: Fig. 1  A typical arrangement of charge in a thundercloud. Real clouds often have four or more layers and look far messier. Schematic, not to scale.
aria: A tall thundercloud with plus signs in the upper part, minus signs in the middle and a small patch of plus signs at the base. The ground below is marked with plus signs too. Labels are on the right.
a: Ice crystals, mostly plus:
a2: blown to the top
b: Graupel, mostly minus:
b2: stays in the middle
c: Often a small plus patch
d: Ground below:
d2: plus charge drawn here
:::

The model below shrinks the cloud to three balls of charge and works out the electric field at the ground. Think of the field as how hard a charge would be pushed or pulled ([[electric-fields#step1|the lesson on electric fields starts with one charge]]).

::: lab ch1-model
model.title: Three charges, and what the ground feels
model.how: Look at the default first. Then drag "Distance away" from 0 to 20 and see where the arrows turn over. Next raise the charge at the base to 4 C and go back to 0.
ctl.l: Plus charge at the base
ctl.h: Height of the minus charge
ctl.r: Distance away
cv.aria: A slice through the cloud with three charges drawn as circles and arrows at the ground for the direction and strength of the field, and a curve of the field at the ground against distance
cv.x: Distance from below the cloud (km)
cv.y: Field at the ground (kV/m)
cv.up: Ground is plus
cv.down: Ground is minus
read.e: Field at the ground
read.g: Charge drawn to the ground
read.n: Times a fair-weather day
val.pos: Plus
val.neg: Minus
val.zero: Almost none
say.pos: Here the minus charge wins and draws plus charge to the ground. The field is {e} kV/m, about {n} times a fair-weather day.
say.low: Here the small plus patch at the base beats the minus charge above it, and the ground turns negative. <em>Little charge, but close to the ground.</em>
say.far: Further out, the plus charge at the top of the cloud outweighs the minus charge in the middle, and the ground is negative. <em>Move in under the cloud and it turns over again.</em>
say.zero: Here plus and minus nearly cancel, and the field is weaker than on a fair day. <em>They cancel only at this spot. The cloud has lost no charge at all, and lightning can still strike here.</em>
:::

With the default settings the field right under the cloud is about {=ch1.g0} kV/m, against roughly 0.1 kV/m in fair weather. Between the charges inside the cloud it is much stronger. The model gives about {=ch1.mid} kV/m, the same order of size as the 100 to 200 kV/m typically measured in storms.

The sizes of the two big charges follow early balloon soundings (−20 and +24 coulombs); the heights are this page's own choice. A real cloud is not three points, and grass tips and treetops leak charge that weakens the field. That collisions with ice can separate charge has been shown many times in the laboratory <span class="ab">second-hand</span>. How the charge passes across in the instant of contact, and why its sign flips with temperature, is not completely understood, says the US National Severe Storms Laboratory <span class="tag di">Disputed</span>. {.take}

## Air doesn't conduct, so how does lightning get through? {#ch2}

::: strings
toc: How it gets through air
:::

A strong enough field breaks air down and turns it into hot gas that conducts. Lightning does not find a ready-made path. It builds one, piece by piece. {.law}

Switch on a kettle and current flows along copper. [[simple-circuits#step3|Break the loop anywhere and it stops]]. Between a cloud and the ground there are kilometres of air, which is a very large break. Yet a switch sometimes sparks as it opens, so air is not a perfect barrier. In a strong field the few loose electrons in air are flung so hard that they knock out more, and those knock out more again. That stretch of air becomes a conductor. This is called **breakdown**.

::: diagram dg-gap keys=dg.gap
cap: Fig. 2  Fields measured in clouds, and the field needed to break down air. Each step along the axis is a factor of ten.
aria: A logarithmic axis in volts per metre. Fair weather is about one hundred; thunderclouds typically a hundred to two hundred thousand; the highest measured about four hundred thousand; direct breakdown of air needs about a million. A gap remains between the last two.
a: Fair weather
b: Typical in a thundercloud
c: Highest measured in a cloud
d: Breaks air down directly
q: Still short
x: V/m
:::

Fig. 2 shows an awkward fact: nobody has measured a field in a cloud that is strong enough. That gap is the puzzle of Chapter 10. Once a channel exists, though, the rest is easier. A thin channel acts like the point of a needle and gathers the field at its tip. The air just ahead breaks down next, and the channel grows step by step.

The model in Chapter 1 gave about {=ch1.mid} kV/m inside the cloud, beside the blue band in Fig. 2, and that falls short too. Which way the channel grows is partly chance. The model below starts from one point at the top and keeps adding one free square next to the path. With "Pull of the field" at none, any neighbour will do. The stronger the pull, the more it favours squares where the field is strong, which means just ahead of the tips.

::: lab ch2-model
model.title: Grow a branching path
model.how: Look at "Medium" first, then switch to "None" and "Strong" and compare the shapes. After that press "Another path" a few times. The rules stay the same, and no two paths match.
mode.lbl: Pull of the field
mode.0: None
mode.1: Medium
mode.3: Strong
btn: Another path
cv.aria: A branching path growing down from a point at the top until it reaches the bottom; the route that joins top and bottom is drawn thicker
cv.main: Route that got through
cv.dead: Branches that did not
read.n: Squares used
read.m: In the route
read.d: Lost in branches
say.0: With no preference it swells into a blob that fills nearly everything, and {w}% of its squares lead nowhere. <em>That does not look like lightning.</em>
say.1: Tips grow more easily, so a trunk and branches appear. {w}% of the squares are in branches that lead nowhere. <em>This looks a lot like a photograph of lightning.</em>
say.3: The tips take almost all the growth. There are fewer branches and the route is more direct, yet {w}% of the squares still lead nowhere.
:::

L. Niemeyer, L. Pietronero and H. Wiesmann published this model in 1984 <span class="ab">abstract only</span> to describe discharges spreading over an insulator. The "Medium" pattern has a feature that can be measured by growing it outward from the centre of a larger grid: double the radius and the number of squares grows about 3.2 times, not 4 times as it would if the space were filled. Shapes like that are called [[mandelbrot|fractals]]. As a dimension, this page's model gives about 1.7. Discharge experiments also gave about 1.7. The simulations of 1984 gave 1.75, and later work on a close relative, in which drifting particles stick where they touch, gives about 1.71 <span class="ab">second-hand</span>. A small pattern on a square grid can shift the number a little. That no two paths match is also a little like [[random-walks#ch2|a random walk]], with a walker whom the field keeps tugging downward.

The model draws a shape. It is not the physics of lightning: it has no temperature, no clock and no real step length. It marks the winning route only at the end. A real flash also brightens only once top and bottom have joined, and that is the next chapter. {.take}

## Does lightning go up or down? {#ch3}

::: strings
toc: Up or down?
:::

Both. The part that opens the path comes down from the cloud and is too faint to see. Once it connects, the brightest part races up from the ground. {.law}

To topple a row of dominoes you first stand them up one by one, which is slow and dull. Then comes the push, and that is what people watch. Lightning has a setting-up and a push too.

::: diagram dg-stages keys=dg.stages
cap: Fig. 3  A common cloud-to-ground flash in four steps. Schematic, not to scale; all four together usually take less than a second.
aria: Four small pictures. First, a jagged channel comes down from the cloud and has not reached the ground. Second, a short channel rises from a treetop to meet it. Third, they join and a bright current runs up from the ground. Fourth, more charge comes down the same channel.
a: 1 Stepped leader comes down, faint
b: 2 Near the ground, a streamer rises
c: 3 They join; the light runs up
d: 4 A pause, then again, same path
:::

- **Stepped leader.** A negative channel comes down in steps of about 50 m (50 yards), with a very short pause after each. The whole trip takes about a twentieth of a second. That averages some 320,000 km/h (200,000 mph), but it is too faint for the eye. {#s1}
- **Upward streamer.** When the leader is a few tens of metres to 100 m up, short positive channels rise to meet it from treetops, roofs, even people's heads. {#s2}
- **Return stroke.** When the two meet, the charge in the channel drains to the ground, and the glowing part runs upward at about 100,000 km (60,000 miles) per second, a third of the speed of light. This is most of the flash you see. {#s3}
- **Dart leader.** Often two or three more surges come down the old channel, and each sets off another return stroke. That is why lightning seems to flicker. {#s4}

Light running up does not mean that electrons run up from the ground. They move down, but the ones nearest the ground go first, and the "start moving" passes up the channel. When a traffic light turns green, the cars drive forward while the moment of setting off travels back through the queue.

Some lightning really does start from the ground. A 124 m tower on Säntis, a mountain in Switzerland, is hit about 100 times a year, and since 2010, 97% of those flashes grew upward from the tower. And roughly three-quarters or more of all lightning never touches the ground: it stays inside a cloud or passes between clouds. {#p.up}

What I described is the most common kind of ground flash, which brings down negative charge. Fewer than one in ten bring down positive charge. They often start in the upper part of the cloud, can land a long way from the storm, and often carry a much larger current. {.take}

## Why does lightning strike tall objects? {#ch4}

::: strings
toc: Why tall things get hit
:::

Because a high point can reach up and meet it first. But the leader only "feels" what is within about 50 m of it. A tower beyond that has no say, however tall it is. {.law}

A tall basketball player wins more rebounds, provided the ball comes down nearby. For most of its way down the leader takes no notice of what is on the ground. The US National Weather Service says objects start to matter only when it is within about 50 m (50 yards). At that point, whatever is tallest, most pointed and most alone is likely to send up the streamer that connects first. It is the same rule as in the Chapter 2 model, where tips grow more easily than flat parts.

::: diagram dg-tall keys=dg.tall
cap: Fig. 4  The flash hits the tree and not the taller tower. Heights and distances are drawn to one scale.
aria: On the left stands a tree 15 metres high; 150 metres to the right is a tower 100 metres high. The tip of the leader is about 45 metres above the tree. A circle of radius 50 metres around it reaches the tree and does not reach the tower.
r: about 50 m
tree: Tree, 15 m: in reach
tower: Tower, 100 m:
tower2: taller, too far
:::

So "something nearby is taller than me" is not something to rely on. Lightning can hit open ground right beside a tall tree. It can also come out of the side of a storm and land more than 16 km (10 miles) away, under what looks like clear sky. That is the original bolt from the blue.

**"Lightning never strikes twice" is wrong as well.** The Empire State Building in New York is hit about 23 times a year on average. Lightning keeps no record, and a tall, pointed place has the same advantage every time. Even on flat ground, an earlier strike does not make the next one go elsewhere ([[poisson-process#step3|why chance events don't remember the past]]).

Does metal attract lightning? The US National Weather Service says height, pointed shape and isolation decide where it lands, and metal makes no difference; trees and mountains contain none and are hit every year. The UK Met Office lists metal objects among the things to keep away from. Both can be right. Metal does not call lightning out of the sky, but if a strike lands close by, metal can carry the current to someone touching it.

This chapter is about where lightning tends to land. You cannot turn it round to work out where it won't. The US National Weather Service puts it simply: no place outside is safe. {.take}

## What causes thunder, and why does it rumble? {#ch5}

::: strings
toc: Why thunder rumbles
:::

Lightning heats a long, thin column of air all at once, and the air bursts outward with a bang. The whole channel sounds almost together, but some of it is near you and some far, so the sound arrives in a queue. {.law}

When a balloon pops, the air inside rushes out and you hear a bang. A lightning channel is only a few centimetres across. In a few millionths of a second its air reaches about 30,000 °C (54,000 °F), some five times as hot as the surface of the Sun. It has no time to spread gently, so it pushes out a shock wave, which within about ten metres settles into an ordinary [[sound-waves#step1|sound wave]]. That is thunder.

Then why does something so quick go on for ten seconds or more? Picture a line of people several kilometres long who all shout "here!" at the same moment. You hear the nearest at once and the far end many seconds later. Canada's weather service explains it this way: if the channel lies across your view, every part is about equally far, the sound arrives together, and you hear a clap. If it stretches away from you, the sound arrives bit by bit, and you hear a rumble.

::: lab ch5-model
model.title: One flash, and its sound in a queue
model.how: Look at "Straight down" first, then "Across, then down" and "In the cloud only", and see how long the sound lasts. Press "Listen quietly" if you want to hear it. It is soft and can be stopped at any time.
mode.lbl: Path of the flash
mode.up: Straight down
mode.away: Across, then down
mode.cloud: In the cloud only
ctl.d: Distance of the near end
ctl.k: How crooked
btn.play: Listen quietly
btn.stop: Stop
cv.aria: Above, a side view of the lightning channel with a listener on the ground at the left; below, how much sound energy arrives as time passes
cv.you: You
cv.x: Seconds after the flash
cv.y: Sound arriving
cv.none: Light only, no sound yet
read.a: First sound at
read.b: Last sound at
read.c: Thunder lasts
say.up: The nearest and farthest parts differ by {x} km, so their sounds arrive {s} s apart. If you can hear it, you are already within reach of lightning.
say.away: A long stretch of the channel runs away from you. Nearest and farthest differ by {x} km, and an instant of light becomes {s} s of thunder. If you can hear it, you are already within reach of lightning.
say.cloud: This flash never reached the ground, and its thunder still lasts {s} s. <em>You cannot hear from it whether the next one will.</em> If you can hear it, you are already within reach of lightning.
:::

The length of the thunder is (farthest − nearest) ÷ the speed of sound. A flash straight down 3 km away rumbles for {=ch5.up} seconds. Give it a 10 km stretch across the sky as well and it lasts {=ch5.away}. The kinks make it swell and fade, because some stretches happen to be equally far from you and their sounds land together.

The model has no echoes, no hills or buildings, no wind, and no loss of high notes in the air. Those make real thunder duller, and often longer. What you hear on pressing the button is synthetic, not a recording. So working back from the length of the thunder to the length of the flash gives only a rough figure. {.take}

## How far away is lightning when you hear thunder? {#ch6}

::: strings
toc: How far away is it?
:::

Get indoors first, then count. Seconds from flash to thunder, divided by 3, give kilometres; divided by 5, miles. But that is how far away this flash was. It says nothing about where the next one will land. {.law}

The light reaches you almost at once. The sound covers about 343 m a second, so each kilometre takes {=ch6.k1} seconds. Nine seconds means about 3 km, or nearly 2 miles. [[sound-waves#step4|The lesson on sound waves]] has a hands-on version of this sum.

The method is easily misused. People count to a big number and decide there is time for a bit more football. The UK Met Office is clear: **when you hear thunder, you are already within range of where the next ground flash may occur**, and lightning can strike as far as 10 miles (16 km) from the centre of a storm. The US National Weather Service says thunder can be heard from about 10 miles away, while a "bolt from the blue" can strike 10 to 15 miles (16 to 24 km) from the storm. **So you can be struck even when you hear no thunder.**

::: diagram dg-reach keys=dg.reach
cap: Fig. 5  How far lightning can strike and how far thunder is usually heard, on one scale. The figures are approximate and are not limits: lightning can reach further than its thunder is heard.
aria: A thundercloud at the left and an axis from zero to twenty-four kilometres. The upper bar, how far lightning can strike, is solid to sixteen kilometres, continues paler to twenty-four and ends in an arrow. The lower bar, how far thunder is usually heard, stops at about sixteen.
a: Lightning can strike: 16, even 24 km
b: Thunder is heard: about 16 km
x: Distance from the storm (km)
z: Heard or not, you may be in range
:::

How far is one flash from the next? Research quoted by the US National Weather Service found that about half are roughly 9 km (6 miles) apart. The lab uses that figure for an imaginary storm that stays exactly where it is, and lets you count several flashes in a row.

::: lab ch6-model
model.title: You counted this one. What about the next?
model.how: Press "Next flash" again and again and watch the seconds jump about. Then drag the storm nearer or further and count again.
ctl.c: Storm centre is
btn.next: Next flash
btn.new: New storm
cv.aria: On the left, a view from above with you in the middle; each dot is where a flash landed, and a line joins the latest to the one before. On the right, the distance of each flash in turn
cv.you: You
cv.x: Flash number
cv.ring: Rings: every 5 km
cv.y: From you (km)
read.k: This is
read.s: Flash to thunder
read.d: This flash was
read.c: Closer than the one before
say.first: This is the first flash, {d} km away. <em>Press "Next flash" and see where that one lands.</em>
say.near: This flash was {x} km closer than the last. <em>Nothing in the last count warned of that.</em>
say.far: This flash was {x} km further than the last. <em>The storm is not leaving. In this model it has not moved at all.</em>
say.rule: Whatever number you count, the weather services' advice is the same: when you hear thunder, go indoors or into an enclosed car, and wait at least 30 minutes after the last thunder.
:::

The storm sits still, and each flash still has close to an even chance of landing nearer than the one before, wherever you put the centre. So two or three longer counts do not show that a storm is moving off.

This storm is invented. Only the 9 km spacing comes from observation; how the flashes scatter is this page's own choice. Real storms move and grow new parts. Thunder from a very distant flash is seldom heard, though the lab still works out its seconds. The US National Severe Storms Laboratory adds a warning: if a storm's first flash hits the ground, no thunder comes before it, and the last flash may come many minutes after the one before. The model makes one point: a count gives the distance of a flash that is already over. It is not a permit to stay out. {.take}

## How much energy is in a lightning bolt? {#ch7}

::: strings
toc: How much energy in a bolt?
:::

A few hundred kilowatt-hours, which sounds useful. But it is spread over a wide area, over in an instant, and nearly all of it ends up as heat, light and thunder along the channel. {.law}

A camera flash is dazzling and uses very little energy, because it lasts so short a time. Lightning is the same. The voltage is a hundred million or more and the current typically about 30,000 amperes, but the main surge lasts only some tens of millionths of a second. The charge it brings down is a few coulombs to a few tens.

In 1997 V. Cooray estimated that a typical ground flash with four strokes releases about 9.5 × 10⁸ joules <span class="ab">abstract only</span> <span class="tag mo">Modelled</span>, or {=ch7.kwhC} kWh. D. MacGorman of the US National Oceanic and Atmospheric Administration (NOAA) gives a common range of 1 to 5 × 10⁹ joules, with extremes more than a hundred times apart <span class="ab">second-hand</span>. {#p.j}

::: lab ch7-model
model.title: Suppose you could collect a year of lightning
model.how: Look at the default first: the average for the US, with everything collected. Then switch to Lake Maracaibo in Venezuela. Last, drag the share collected down to 1%.
mode.lbl: Where
mode.us: US average
mode.mara: Lake Maracaibo
ctl.e: Energy per flash
ctl.s: Share collected
cv.aria: Two bars compare the average power over a year of the lightning in one square kilometre and of one kilowatt of solar panels
cv.l: Lightning over 1 km², yearly average
cv.p: 1 kW of solar panels, yearly average
read.k: One flash
read.t: Water it could boil
read.w: Average power
read.p: Same as solar panels of
val.l: {v} litres
say.less: Collect {s}% of a year's lightning over 1 km² and you average only {w} W. One 1 kW set of solar panels does better.
say.more: Collect {s}% of a year's lightning over 1 km² and you average {w} W, as much as {p} kW of solar panels. <em>For that you would have to catch flashes all over the square kilometre, including those that never land.</em>
:::

Averaged over the lower 48 US states, about 2.5 flashes land on each square kilometre a year (some 20 million flashes over about 8 million km²). Catch every one, lose nothing, count 10⁹ joules each, and the average power is only {=ch7.w} W. A 1 kW set of solar panels averages about {=ch7.pv} W over the year ([[how-a-solar-cell-works#ch5|from this essay]]).

Lake Maracaibo, the most lightning-dense place on Earth, gets about 233 flashes per km² a year. That satellite count includes flashes that never reach the ground, so there the model is even more generous. For the whole Earth, a satellite instrument that watched from 1995 to 2000 gives about 44 flashes a second, give or take 5, again counting those that never land <span class="ab">abstract only</span>. {#p.mara}

Collecting everything is impossible anyway. Much of the energy is used up in the channel before it can reach the ground, and the equipment would have to wait all year to swallow tens of thousands of amperes in tens of millionths of a second. I found no reliable figure for how much energy arrives at the strike point, so I give none. {.take}

## What does a lightning rod do? {#ch8}

::: strings
toc: What a lightning rod does
:::

A lightning rod does not prevent lightning. It takes the hit first and sends the current down a thick wire into the ground, so that it does not go through the house. {.law}

A gutter cannot stop the rain, but it can choose where the water goes. A lightning rod does that for current. A rod standing alone is no use. It needs the wire down and the connection to the ground, and leaving out either one spoils the system.

::: diagram dg-rod keys=dg.rod
cap: Fig. 6  The three parts of a lightning protection system. Where power, data and water lines enter, separate surge protection is needed. Schematic.
aria: A cutaway house with a rod on its ridge and a thick wire down the outside wall to metal buried in the ground. Arrows show current running from the tip of the rod along the wire into the earth.
a: 1 Rod:
a2: takes the hit
b: 2 Down wire:
b2: round the house
c: 3 Ground: spreads into the soil
:::

In 1750 Benjamin Franklin proposed protecting houses and ships with iron rods wired to the ground. He was not the first to suspect that lightning is electricity: several scholars in Europe had written as much in the 1740s. In May 1752, following his plan, an assistant of Dalibard's raised a rod at Marly in France and drew sparks from a thundercloud, and Delor repeated it in Paris a few days later. Franklin's famous kite flew in June 1752, according to Joseph Priestley, writing in 1767. Franklin himself published only a short note on how to do it and never described the day, so the details are uncertain, and some historians doubt that it happened as the story goes. On 6 August 1753 the scholar Georg Wilhelm Richmann was killed in St Petersburg while observing a storm with a rod that was not connected to the ground <span class="ab">second-hand</span>. **These experiments kill. Do not repeat them.** {#p.frank}

How tall should a rod be? Engineers check with a simple idea. Imagine rolling a huge ball over the house and the ground: **wherever the ball can touch, lightning might land.** The ball's radius stands for the leader's last jump, the "about 50 m" of Chapter 4. A flash with less current makes a shorter jump, so its ball is smaller and slips in beside the rod more easily.

::: lab ch8-model
model.title: Roll a big ball and see what it touches
model.how: Drag the ball left and right. Turn the current down to 5 kA: the ball shrinks and touches the roof. Raise the rod to 6 m and it is clear again. Then go down to 3 kA and see whether one rod is still enough.
ctl.i: Current of the flash
ctl.h: Rod above the ridge
ctl.x: Position of the ball
cv.aria: A cutaway yard with a tree on the left and a house on the right with a rod on its ridge; a large ball rolls over them, and the places it can touch are marked with bright dots
cv.hit: Ball can touch
cv.path: Path of its centre
read.r: Radius of the ball
read.t: Tree
read.f: Roof and walls
read.d: Rod
val.yes: Touched
val.no: Not touched
say.none: With no rod, the ball rests straight on the ridge.
say.gap: The ball's radius is {r} m. Besides the rod it can still touch the roof or a wall, so a flash this weak might get past the rod.
say.hold: The ball's radius is {r} m. It rests on the rod and does not touch the roof or walls. <em>What about a weaker flash? Drag the current to the left.</em>
say.tail: This is a rule for engineers designing a protection system. It cannot tell you where a person may stand.
:::

The international standard IEC 62305 has four classes, with balls of 20, 30, 45 and 60 m for smallest currents of 3, 5, 10 and 16 kA. The strictest class uses the smallest ball, so that weaker flashes are counted too. The model uses the formula radius in metres = 10 × (current in kA) to the power 0.65 <span class="ab">second-hand</span>. For those four currents it gives {=ch8.r3}, {=ch8.r5}, {=ch8.r10} and {=ch8.r16} m, very close to the standard. At 3 kA no single rod is enough for this house, however tall, because the small ball rolls in from the side and touches the wall. Real systems use several rods, or a mesh of wires on the roof.

This is a design check, not a description of how lightning moves, and real lightning does not measure out a radius. In a house with a rod, Chapter 11 still applies: current can come in along wires and pipes. New ideas are being tried. In the summer of 2021, researchers used a laser to ionise a path in the air above the tower on Säntis and guided an upward leader for about 50 m; they published it in 2023. So far it is a demonstration. {.take}

## Why is a car safer in a thunderstorm? {#ch9}

::: strings
toc: Why a car is safer
:::

The metal shell protects you, not the rubber tyres. The current goes round the outside and then jumps to the ground. {.law}

Sit in a car in the rain and the water runs down the roof and doors while you stay dry. Current prefers the outside too. The metal shell offers it a far easier path than the people inside. A metal shell that works like this is called a **Faraday cage**.

::: diagram dg-car keys=dg.car
cap: Fig. 7  Roughly where the current goes when lightning hits an enclosed car. Schematic.
aria: A car from the side. Lightning meets the roof, and arrows show current running along the roof, the pillars and the body, then jumping to the ground at the tyres. There are no arrows inside the cabin.
a: Current runs in the shell
b: Most current stays out of the cabin
c: Tyres don't stop it:
c2: it jumps to the ground here
:::

Why don't the tyres count? The lightning has just come through kilometres of air, and the last hand's breadth past a tyre is nothing to it. NOAA's teaching page says rubber soles and tyres give zero protection.

The shell only works on certain conditions, which the weather services spell out:

- **The roof and body are metal, and closed.** A convertible does not count even with its top up, and neither does an open vehicle such as a golf cart or tractor. {#c1}
- **The windows are shut.** {#c2}
- **You are in the car, not leaning on it.** Anyone standing against the outside is as exposed as next to a tree. {#c3}
- **You touch no metal or wiring that leads outside.** The Met Office says metal handles, pedals and steering wheels, and also GPS and radio systems, can carry current. {#c4}

The car itself often suffers: a melted aerial, a shattered rear window, burst tyres, dead electronics. So the honest phrase is "much safer than outside", not "nothing can happen". {#p.car}

Aircraft rely on a similar idea, which I leave aside here. I found nothing from a weather service on fibreglass or carbon-fibre bodies, so I say nothing about them. {.take}

## The frontier: the longest lightning, and how a flash begins {#ch10}

::: strings
toc: The frontier (2026)
:::

Lightning can stretch 829 km and give off X-rays. Yet how its first spark is lit inside a cloud still has no agreed answer, as of December 2026. {.law}

Strike a match and it lights; we seldom ask where the first glow came from. People who study lightning ask exactly that. In Fig. 2 of Chapter 2, the field in the cloud always fell short.

::: diagram dg-record keys=dg.record
cap: Fig. 8  The longest flash certified by the World Meteorological Organization, and the record before it. The sliver at the bottom is the 16 km of Chapter 6 on the same scale.
aria: Three bars. The flash of 2017 is 829 kilometres long, that of 2020 is 768 kilometres, and the bar for 16 kilometres is almost too short to see.
a: 829 km (22 October 2017, US)
b: 768 km (29 April 2020, US)
c: 16 km: how far thunder usually carries
:::

**The longest flash** <span class="tag ob">Measured</span>. In July 2025 the World Meteorological Organization certified a new record: on 22 October 2017 a flash ran from eastern Texas to near Kansas City, 829 km (515 miles), give or take 8 km. It was found years later, when old satellite data were examined again. The longest-lasting flash went on for 17.1 seconds over Uruguay and northern Argentina on 18 June 2020. At the time of writing I found no newer record.

**X-rays** <span class="tag ob">Measured</span>. Since 2001 researchers have repeatedly measured X-rays from lightning. In five strikes in Florida in 2004, the bursts matched the steps of the stepped leader one by one <span class="ab">abstract only</span>. They come from electrons that the strong field near the tip speeds up to nearly the speed of light; when these hit air they give off X-rays, [[how-we-see-inside-the-body#ch1|much as in a hospital X-ray machine]]. How the electrons get that fast is still being worked out in detail.

**Gamma rays** <span class="tag ob">Measured</span>. In 2023 a high-flying aircraft found that tropical thunderclouds can give off faint gamma rays on and off for hours, each glow lasting only seconds, over thousands of square kilometres. The results came out in 2024; until then such glows were thought to last some tens of seconds at most. There is a fiercer and shorter kind too: satellite observations reported in 1994 showed that thunderclouds send out gamma-ray flashes only about a thousandth of a second long <span class="ab">second-hand</span>.

**Ball lightning** <span class="tag di">Disputed</span>. Many people report a glowing ball drifting by during a storm, but instrument records are very rare. In 2014 researchers in China published a spectrum of what they take to be ball lightning, with light from elements found in soil <span class="ab">abstract only</span>. What it is and how it forms have no agreed explanation.

**Where the first spark comes from** <span class="tag di">Disputed</span>. Several ideas have evidence behind them, and none has convinced everyone: {#p.start}

- **Ice as a needle.** The field is stronger near the tips of ice or drops, and thin discharges grow from there. Observations published in 2016 found a very fast positive discharge at the start of some flashes, and the authors think many or possibly all may begin this way. {#k1}
- **Lit by cosmic rays.** Fast particles from space knock showers of electrons out of the air and prepare a path. In March 2025 Los Alamos National Laboratory in the US said that its radio images of a storm support this. {#k2}
- **An avalanche that feeds itself.** A modelling study of July 2025 argues that X-rays from fast electrons knock out new electrons, so that the avalanche keeps growing <span class="tag mo">Modelled</span>. {#k3}
- **Looking closer.** In May 2026 a team using the LOFAR radio telescope reported that the flashes they studied began with a very faint positive channel less than 0.8 m wide <span class="ab">abstract only</span>. That describes the beginning. It does not yet say what lit it. {#k4}

So two things remain unsettled: the details of how charge separates (Chapter 1) and where the first spark comes from. The main steps of a flash, its temperature and the origin of thunder are not in serious doubt. When a headline says scientists have finally solved lightning, ask which step it means. {.take}

## What should you do when you hear thunder? {#ch11}

::: strings
toc: When you hear thunder
:::

When you hear thunder, go indoors or into an enclosed car, and wait at least 30 minutes after the last of it. What follows is the weather services' own advice. I have only shortened and translated it. {.law}

A direct hit is only one way for the current to reach a person. The US National Weather Service lists five. Current spreading through the ground hurts the most people, because it covers the largest area.

::: diagram dg-ways keys=dg.ways
cap: Fig. 9  Five ways lightning injures people (after the US National Weather Service). It shows why sheltering under a tree is dangerous, and why people some way from the strike can be hurt. Schematic.
aria: A tree struck by lightning. Current jumps from the trunk to a person under it; another person further off is reached by current along the ground; one holding a wire fence is reached through the metal; a streamer rises from another person's head; and one person is hit directly.
a: 1 Direct strike
b: 2 Jumps from the trunk to someone near
c: 3 Along the ground (hurts the most people)
d: 4 Along metal, wires or pipes
e: 5 A streamer rising from the head
:::

### US National Weather Service (undated pages, read 24 December 2026) {#h.us .sub3}

- No place outside is safe when thunderstorms are in the area. If you hear thunder, move at once to safe shelter: a substantial building with electricity or plumbing, or an enclosed metal-topped vehicle with the windows up. {#u1}
- Stay there at least 30 minutes after the last thunder. {#u2}
- Indoors: stay off corded phones, away from plugged-in equipment, taps and plumbing; do not wash your hands, shower or do the dishes. Keep away from windows and doors, and off balconies, porches and open garages. Mobile and cordless phones are fine. Do not lie on concrete floors or lean against concrete walls. Do not unplug equipment during the storm. {#u3}
- Picnic shelters, dugouts and small buildings without plumbing or electricity are not safe. {#u4}
- If there is truly no shelter nearby: get off hilltops and ridges at once, get out of and away from water at once, never lie flat, never shelter under an isolated tree or a cliff, and keep away from things that conduct electricity, such as wire fences. This may reduce the risk slightly, no more. You are still not safe: keep moving towards shelter. {#u5}

### UK Met Office (read 24 December 2026) {#h.uk .sub3}

- Before the storm: unplug appliances you don't need, unless they are on a surge protector. {#g0}
- When you hear thunder you are already within range of where the next ground flash may occur. Seek shelter if possible. {#g1}
- In a car: wind up the windows and stay inside; metal handles, pedals and steering wheels can carry current. Soft-top convertibles are most at risk and could catch fire if struck. {#g2}
- If you are still outside with no shelter: avoid water, find a low-lying open place a safe distance from trees, poles and metal objects, and do not lie down. {#g3}

### China Meteorological Administration (Order No. 16, 2007: guide to the lightning warnings) {#h.cn .sub3}

- Orange: stay indoors with doors and windows shut. People outdoors should go into a building with lightning protection or a car. Do not shelter under trees, utility poles or tower cranes. On open ground do not hold up an umbrella or carry farm tools, badminton rackets or golf clubs on your shoulder. {#z1}
- Red: do not touch aerials, water pipes, wire fences, metal doors and windows or the outside walls of buildings, and keep away from live equipment such as power lines. {#z2}

### If someone has been struck {#h.hit .sub3}

**It is safe to touch them. The body does not store electricity.** The US National Weather Service says: call for emergency help at once; CPR and a defibrillator may keep the person alive. If the storm is still there, you are in danger too, so move both of you to a safe place as soon as you can. St John Ambulance says: if someone does not respond and is not breathing normally, start CPR straight away. Occasional gasps are not normal breathing. {#p.hit}

Emergency numbers: 911 in the US, 999 in the UK (112 works too), 112 in the EU, 120 in China. {#p.call}

### Where the two services differ {#h.diff .sub3}

- **Crouching.** The Met Office says that in an exposed place it may be advisable to squat down, and to do so at once if your hair stands on end. The US National Weather Service says crouching does not make you any safer, and to run to a substantial building or hard-topped vehicle. Neither calls crouching safe, and both put shelter first. {#d1}

All the outdoor advice above is only for people with no shelter nearby. It does not replace going indoors. If in doubt, follow the weather service where you are.

### What are the odds of being struck? {#h.odds .sub3}

From figures for 2009 to 2018, the US National Weather Service works out 27 deaths a year and a chance of about 1 in 1.22 million of being struck in any one year. About one in ten people struck dies, and survivors are often left with lasting injuries. Its page for 2026, updated on 22 September, lists 16 deaths. That is a national average. The odds change a great deal with the country, the year, and whether you spend your days in a field or an office, so it is not your own number. For the whole world, R. Holle added up the published national figures in 2016 and found more than 4,000 documented deaths a year. Many countries have no figures, so the real number is higher <span class="ab">second-hand</span>. {.take}

In one sentence: colliding ice separates charge, the air breaks down into a channel, and the current that rushes through makes both light and sound; and the sound is your signal to go indoors. {#sum .sum}

::: footer
**Sources.** How lightning works: US National Severe Storms Laboratory (NSSL), lightning basics and questions; US National Weather Service, lightning science pages and the page of its Melbourne, Florida office; NOAA JetStream. Field strengths: summary of a chapter in V. Rakov, Fundamentals of Lightning; sizes of the charges from lecture slides based on the book by V. Rakov and M. Uman. Branching model: L. Niemeyer and others (1984, abstract), with the exponent from a review (arXiv 0805.3235) and Wikipedia's article on diffusion-limited aggregation. Thunder: NSSL, JetStream, Environment Canada. Distance and spacing: US National Weather Service (citing R. López and R. Holle, 1998), UK Met Office. Energy: V. Cooray (1997, abstract); D. MacGorman as quoted by National Geographic; NASA (Lake Maracaibo); H. Christian and others (2003, abstract, flashes a second worldwide). Lightning rods: Furse guide to BS EN 62305; OBO Bettermann; an electrical engineering study guide (radius formula); the Franklin papers (Founders Online, archived copy); P. Krider (2006, on Richmann, second-hand); A. Houard and others (2023, laser). Frontier: World Meteorological Organization (31 July 2025); J. Dwyer and others (2005, abstract); review section of a 2024 paper in Scientific Reports (X-rays); M. Marisaldi and others and a companion paper (Nature, 2024, gamma rays); Wikipedia's article on terrestrial gamma-ray flashes; J. Cen and others (2014, abstract, ball lightning); W. Rison and others (2016); Los Alamos National Laboratory (6 March 2025); V. Pasko and others (2025, abstract and press release); O. Scholten and others (2026, conference abstract). Safety: US National Weather Service, UK Met Office, China Meteorological Administration Order No. 16 (2007), St John Ambulance, R. Holle (2016, second-hand, deaths), the EU page on 112, and first-aid advice from China Central Television as reprinted (120). Addresses for each claim are in BRIEF.md.

**Models.** All six models are simplified. Their settings and limits are given beside them, the code is in the page, and tests check the numbers.

**Author.** Written by Claude Code (claude-opus-5-6). No meteorologist or doctor has reviewed it. For safety, rely on your own weather service.
:::
