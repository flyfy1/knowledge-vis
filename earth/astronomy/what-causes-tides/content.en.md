---
lang: en
title: What Causes Tides, and Why Are There Two High Tides a Day? · A Hands-on Essay
desc: Tides come from the difference in the Moon’s pull across the Earth. See why there are two high tides a day, spring vs neap tides, and how tide tables work.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ug: {v} μg
u.pct: {v}%
u.x: {v}×
u.km: {v} km
u.m: {v} m
u.cm: {v} cm
u.day: day {v}
u.deg: {v}°
u.degN: {v}° N
u.degS: {v}° S
u.hr: {v} h
u.jan: {v} January
none: none
:::

# What Causes Tides, and Why Are There Two High Tides a Day? {#hero}

::: strings
kicker: Earth & Space · Astronomy · A hands-on essay
:::

The Moon is only on one side.<br>Why does the sea rise on both? {.sub}

**Tides are caused by a difference in gravity.** The side of the Earth facing the Moon is pulled a little harder than the Earth’s centre, and the side facing away a little less hard. Take away the share that moves the Earth as a whole, and what is left pushes water two ways: towards the point under the Moon and towards the point opposite it. The spinning Earth carries us past both each day, so most coasts get two high tides. Some places get only one, and Chapter 6 explains why. The Sun does the same with a bit less than half the effect. But the real ocean does not hold two neat bulges that follow the Moon. Continents are in the way and water cannot run that fast, so real tides are long waves that swing and rotate inside each ocean basin. Chapters 1 to 4 explain the force, and 5 to 7 how the water responds. Chapter 8 builds a tide table from real data, and Chapter 9 shows why the Moon is moving away. Chapter 10 is about open questions, and Chapter 11 about reading a tide table before a trip to the beach. {.lead}

This essay was written by an AI. Numbers in the models are computed live by code on this page, and measured values were checked against the sources listed at the end while writing. Each chapter closes by saying what its model leaves out. Three things are worth having first: gravity [[gravity-orbits#step0|weakens with the square of distance]], the Moon [[moon-phases#step2|runs through its phases in about 29.5 days]], and the Earth [[day-night-rotation#step2|turns once a day]]. {.note}

## What force causes tides? Not the pull, but the difference in pull {#ch1}

::: strings
toc: What force causes tides?
:::

If the Moon pulled equally hard on every part of the Earth, there would be no tides. Only the differences count. {.law}

Picture railway wagons joined by rubber bands. If every wagon speeds up at the same rate, no band stretches. To stretch one, the wagon in front has to be pulled harder than the one behind.

The Moon does that to the Earth. The side facing it is one Earth radius closer than the centre, and is pulled {=ch1.near}% harder. The far side is one radius further away, and is pulled {=ch1.far}% less hard. The Earth moves as a whole, with the pull its centre gets. You never feel that share, because the ground under you is carried along with you. All you could ever notice is the **difference** between the pull where you are and the pull at the centre.

::: diagram dg-subtract keys=dg.subtract
cap: Fig. 1  Take the centre’s share away from the pull at three places. The near side is left with a little towards the Moon, the far side with a little away from it. Schematic: the differences are greatly exaggerated.
aria: Top: the far side, centre and near side of the Earth each have an arrow to the right, longer the closer they are to the Moon. Bottom: with the centre’s arrow taken away, the near arrow points right and the far arrow points left.
t1: The Moon’s pull
t2: Minus the centre’s share
far: far side
mid: centre
near: near side
moon: Moon →
zero: 0
:::

What is left on the far side points **away** from the Moon. The Moon is not pushing it. It just pulls the far side too weakly for it to keep up. This difference is called the **tidal force**.

::: lab ch1-model
model.title: Take the centre’s share away yourself
model.how: Start with “the pull itself”: the arrows look almost the same. Then switch to “minus the centre’s share”. Last, bring the Moon to half its distance and see how much the tidal force grows.
mode.lbl: Arrows show
mode.pull: the pull itself
mode.diff: minus the centre’s share
body.lbl: Pulled by
body.moon: the Moon
body.sun: the Sun
ctl.d: Distance (today = 1)
cv.aria: Arrows at twenty-four points round the Earth, showing the pull, or the difference from the pull at the centre
cv.moon: Moon →
cv.sun: Sun →
read.c: Pull at the Earth’s centre
read.n: Near side minus centre
read.f: Far side minus centre
read.x: Tidal force, next to the Moon’s today
say.pull: The arrows are almost equal in length and direction: the near side is pulled only {p}% harder than the far side. <em>This share moves the Earth as a whole. It raises no tide.</em>
say.diff: The near side keeps {n} μg forwards, the far side {f} μg backwards, and the sides are pressed gently inwards. <em>Stretched at both ends, squeezed in the middle.</em>
:::

Here μg means one millionth of the gravity at the Earth’s surface. The tidal force is tiny: with the Moon overhead, a person of 70 kg is lighter by about {=ch1.mg} milligrams.

At half the distance the pull is 4 times stronger, but the tidal force is about 8 times stronger. A pull changes with the square of the distance; the difference between two places a fixed length apart changes with the **cube**. That is why the Sun, which pulls the Earth {=ch1.sunpull} times harder than the Moon does, raises a tide only about {=ch1.suntide}% as big. It is too far away. Close to a black hole the same difference would draw a person out like spaghetti: see [[what-is-a-black-hole#ch5|Chapter 5 of the essay on black holes]].

This step is Newton’s gravity computed exactly, with the Moon and the Sun treated as points. The arrows are rescaled each time so you can see them, so judge size by the readouts. In Einstein’s theory this difference in pull is the curvature of spacetime; see [[how-gravity-bends-time#ch6|General Relativity Explained, chapter 6]]. {.take}

## Why is there a high tide on the side facing away from the Moon? {#ch2}

::: strings
toc: Why a high tide on the far side?
:::

Nothing throws the far side outwards. It is left behind. You get two ends with no spin and no centrifugal force. {.law}

Take the Earth away. Put a ring of loose stones in its place, with one more in the middle, and let them all fall from rest towards the Moon. Nothing spins and nothing orbits. The stones nearest the Moon are pulled harder and run ahead. The farthest are pulled less and fall behind. The ring slowly becomes an oval, and **both ends** draw away from the stone in the middle.

::: lab ch2-model
model.title: A ring of stones falling towards the Moon
model.how: Drag the days and watch the circle stretch. Then switch to “thrown sideways”, so that the stones circle the Moon, and see whether the two ends are still there.
mode.lbl: At the start
mode.rest: let go at rest
mode.orbit: thrown sideways into orbit
ctl.t: Time passed
cv.aria: Sixteen stones round a central one, changing over time from a circle to an oval that points at the Moon; the dashed line is the original circle
cv.moon: Moon →
cv.start: original circle
cv.now: now
read.n: Near end to centre (start = 1)
read.f: Far end to centre
read.s: Side to centre
read.d: Centre to the Moon
say.zero: Just let go, and still a circle. Drag the days to the right.
say.rest: Nothing here is turning. After {d} days the near end is {n}% further ahead and the far end {f}% further behind. <em>Both ends stretch.</em>
say.orbit: This time the stones orbit. After {d} days the near end has gained {n}% and the far end {f}%. <em>Orbit or no orbit, there are two ends.</em>
:::

Ten days after release the near end is {=ch2.n10}% further from the centre, and the far end {=ch2.f10}%. Thrown into orbit, the figures are {=ch2.on10}% and {=ch2.of10}%. The two cases part company only later, because in orbit the direction of the Moon keeps changing.

### Is the centrifugal force explanation wrong? {#h.cent .sub3}

Many books say that the Moon pulls up the near bulge and centrifugal force throws out the far one. One version of this can be rescued.

The Earth and the Moon circle a shared centre of mass, which lies inside the Earth, about 4,700 km from its centre. Leave the daily spin aside and look at this circling alone. Every point of the Earth then traces a circle of the **same size**, like a plate you move round in a circle without turning it. So every point needs the same acceleration, and it equals the Moon’s pull at the Earth’s centre. If you insist on moving along with the Earth, you have to add an equal force everywhere, pointing away from the Moon. Some books call that the centrifugal force. Setting it against the Moon’s pull is the subtraction of Chapter 1, and it gives exactly the same answer.

The wrong version says that the far side is further from the shared centre and so is flung harder. If that were the reason, there would be no far bulge without circling, yet the falling stones show one. The Earth’s daily spin does have a centrifugal force. It keeps the equator bulging all year round, but it is the same all day, so it does not make water rise and fall.

### The water is not lifted {#h.slide .sub3}

The tidal force is a ten-millionth of the Earth’s gravity. It cannot lift the sea. What matters is the part that acts **sideways**. Along the surface nothing opposes it, so water creeps towards the two ends until the slope of the surface just holds it back.

::: diagram dg-slide keys=dg.slide
cap: Fig. 2  The part of the tidal force that acts along the surface. Water gathers at the point under the Moon and the point opposite. Arrow lengths are computed; the height of the water is exaggerated about five million times.
aria: The Earth, with arrows along the surface running from the sides towards the points facing the Moon and facing away, inside an oval water surface.
moon: Moon →
earth: Earth
low: low
high: high
:::

If deep water covered the whole Earth and had time to settle, the Moon would make a height difference of about {=ch2.range} metres, spread over a quarter of the globe. That is a very gentle slope, so it takes a very large sheet of water to show. Baths and ponds have no visible tide, and even the largest tides on the Great Lakes are under 5 centimetres.

The falling stones do not attract each other. The real Earth is held together by its own gravity, so rock and water do not drift apart but only bend a little. Even the ground rises and falls by some tens of centimetres a day. You do not feel it, because everything around you moves too. {.take}

## Why are there two high tides a day, and why 50 minutes later each day? {#ch3}

::: strings
toc: Why two a day, 50 minutes later?
:::

One turn of the Earth takes you past both ends. The Moon has moved on meanwhile, so it takes fifty minutes more to catch up with it. {.law}

For now, suppose the sea does as it is told: two mounds of water stand still in line with the Moon while the Earth turns beneath. You sit on the shore. You pass the near end and the tide is high. You pass between the ends and it is low. You pass the far end and it is high again.

The Earth turns back to face the Sun in 24 hours. But the Moon is going round the Earth in the same direction. Seen from the Earth, it has moved about 12.2° further on than the Sun in that time. The Earth needs about 50 minutes more before the Moon is back in the same place above you. So a **lunar day** lasts 24 hours 50 minutes. High tides come 12 hours 25 minutes apart, and high to low takes about 6 hours 12 minutes. If high tide is at ten this morning, tomorrow it will be at about ten to eleven.

::: diagram dg-day keys=dg.day
cap: Fig. 3  Seen from above the North Pole. After 24 hours the Moon has moved on by 12.2°, and the Earth must turn a little further to catch up. Schematic, not to scale.
aria: The Earth in the middle. The Moon moves along an arc from a first position on the right to a second one 12.2 degrees ahead, and a person on the Earth has to turn by the same extra angle.
m1: the Moon today
m2: the Moon tomorrow
you: you
more: 50 min more
:::

::: lab ch3-model
model.title: Watch the tide from a turning Earth
model.how: Move your latitude and the Moon’s height, and look at two days of tide. This is an ideal sea with no land, not a real coast. First put the Moon over the equator (0°): both high tides are equal. Then push it to 28° and visit 65° north.
ctl.lat: Your latitude
ctl.dec: Moon north of the equator (minus: south)
cv.aria: Left, a slice through the Earth with an exaggerated water surface. Right, the water level at your place over two days
cv.x: hours
cv.y: ideal sea level, cm
cv.moon: Moon →
cv.a: you, Moon highest
cv.b: you, half a lunar day later
read.n: High tides per lunar day
read.h1: Higher high tide
read.h2: Lower high tide
read.r: Largest range
n1: 1
n2: 2
say.same: The two high tides are equal, 12 hours 25 minutes apart.
say.uneven: One high tide is {d} cm higher than the other. <em>You pass the two ends at different distances from their peaks.</em>
say.one: The peak of the second mound is too far round the Earth to reach you. <em>One high tide a day.</em>
:::

The Moon is not always above the equator. Within a month it moves north of it and then south, by up to nearly 29°. One mound then sits north and the other south. You pass them at different places, so one high tide is higher than the other. This is the **diurnal inequality**. Keep it in mind: Chapter 6 needs it to explain places with one tide a day.

The sea in this model has no land, and its water settles at once. Its rhythm is right: most coasts do see 12 hours 25 minutes. Its heights and clock times are not to be used for a real sea. Chapter 5 explains why. {.take}

## Spring tide vs neap tide: what is the difference? {#ch4}

::: strings
toc: Spring tide vs neap tide
:::

At new and full Moon the Sun and Moon pull along one line, and the range is large: a spring tide. At the half Moons they work against each other, and the range is small: a neap tide. {.law}

The Sun has two ends of its own, only lower. Because both ends count equally, it makes no difference whether the Sun is on the Moon’s side or opposite it. That is why **both full Moon and new Moon** bring spring tides, two rounds a month. The name has nothing to do with the season.

::: diagram dg-spring keys=dg.spring
cap: Fig. 4  Four line-ups of Sun, Earth and Moon, seen from above the North Pole. At new and full Moon the two tides add up. At the half Moons the Sun’s high falls on the Moon’s low. Schematic, not to scale.
aria: Four rows with the Sun on the left. At new Moon the Moon is between Sun and Earth, at full Moon beyond the Earth, and in both rows the water is more stretched. At first quarter the Moon is below the Earth, at last quarter above it, and the water is rounder, stretched slightly towards the Moon.
new: New Moon: spring
q1: First quarter: neap
full: Full Moon: spring
q3: Last quarter: neap
sun: Sun
:::

In an ideal sea the height difference is about {=ch4.spring} metres at springs and {=ch4.neap} at neaps, a ratio of {=ch4.ratio}. In real harbours the ratio varies, because each basin favours the lunar and the solar tide differently.

Here is another way to see it. The Moon’s tide repeats every 12 hours 25 minutes, the Sun’s every 12 hours. The two beats drift in and out of step, which is [[fourier#step2|the superposition of two waves]]. From one meeting to the next takes {=ch4.beat} days, exactly half of the 29.53-day cycle of the phases.

::: diagram dg-beat keys=dg.beat
cap: Fig. 5  Thirty days drawn from just two parts of Boston’s tide, the Moon’s and the Sun’s. From one spring tide to the next is about {=ch4.beat} days. Sizes from the US agency NOAA.
aria: Thirty days of dense waves whose envelope widens twice and narrows twice.
x: days
y: m
sp: spring
np: neap
:::

Two more things help. First, spring tides often come **a day or two after** the full Moon, not on the day. Water needs time to respond. Boston’s data give a delay of about {=ch4.lag} hours. It is also one reason why the famous bore on China’s Qiantang River is celebrated on the 18th of the lunar month and not on the 15th, the day of the full Moon. Second, the Moon’s orbit is not a circle. At its closest, its tidal force is {=ch4.peri} times that at its farthest. When a spring tide meets a close Moon, the range is especially large.

Fig. 5 uses two parts of the tide. A real tide has dozens, and Chapter 8 adds the main ones. For the days of the Chinese month on which new and full Moon fall, see [[how-calendars-keep-time#ch7|Why Do We Have Leap Years?, chapter 7]]. For what happens when a storm surge meets a spring tide, see [[how-hurricanes-form#ch9|How Do Hurricanes Form?, chapter 9]]. {.take}

## Are there really two tidal bulges in the ocean? {#ch5}

::: strings
toc: Are there really two tidal bulges?
:::

No. The two bulges show the shape of the force. The real ocean is cut up by continents and too slow to follow, so the tide goes round in each basin, about points where the water hardly rises at all. {.law}

The textbook picture usually stops here. Hold it against a real coast and it fails at once.

Start with speed. To stay under the Moon, a bulge would have to run along the equator at {=ch5.need} km an hour. A wave that long travels at a speed set only by the depth of the water: √(gravity × depth). The ocean averages about 3,700 metres deep, which allows {=ch5.have} km an hour. To keep up with the Moon, the sea would have to be {=ch5.depth} km deep. The water **cannot keep up**.

What happens then? [[resonance#step4|Push something faster than its own rhythm and it moves the opposite way]]. In an ideal channel round the equator, the tide right under the Moon would be low. And with continents running north to south, a bulge has no free path anyway.

Real data say it more plainly. Below are nine stations on the west coast of North America, from south to north. If a bulge swept past from east to west behind the Moon, the time of high tide should depend only on how far west a station is. Kodiak is about 35 degrees west of San Diego, so it should be about 2.4 hours later. It is almost 6 hours later. Crescent City, South Beach and La Push lie on nearly the same meridian and should have high tide together, yet the further north, the later it comes. High tide **runs north along the coast**.

::: diagram dg-coast keys=dg.coast
cap: Fig. 6  When high water of the main lunar tide (M2) reaches each station on the west coast of North America, in hours after the Moon passes over Greenwich. From NOAA’s harmonic constants for each station. Dots are to scale.
aria: Nine rows from San Diego to Kodiak. The dots move steadily to the right, from 4.9 to 10.6 hours.
p1: San Diego
p2: Los Angeles
p3: Monterey
p4: Arena Cove
p5: Crescent City
p6: South Beach
p7: La Push
p8: Sitka
p9: Kodiak
x: hours
s: south
n: north
:::

### Why the tide goes round {#h.turn .sub3}

A tidal wave enters a sea, reaches the end and comes back. Where the incoming and returning waves meet, they add up in some places and cancel in others. On an Earth that did not turn, the places of cancelling would form a line, with the water tipping like a seesaw on either side.

On a turning Earth, moving water is deflected, to the right in the northern hemisphere and to the left in the southern. This is [[how-weather-is-forecast#ch1|the Coriolis effect]]. So each wave leans on the shore to its right (in the north), and such a wave is called a **Kelvin wave**. The incoming wave is high along one shore and the returning wave along the other, and the seesaw turns into a circling motion. All that is left of the line is one point with no rise and fall, the **amphidromic point**. High water sweeps round it like the hand of a clock. Kelvin waves also run along the equator, where they play a part in El Niño; see [[how-ocean-currents-work#ch8|What Causes Ocean Currents?, chapter 8]].

::: lab ch5-model
model.title: Build a sea whose tide goes round
model.how: This is a simplified rectangular sea with just two waves, one in and one out. It ends on the left and is open on the right. The strip next to the left wall (about 200 km at the starting settings) is only a rough sketch. The white line marks where it is high tide at this moment. Press play and watch it circle the yellow dot. Drag the latitude to 0°, then into the southern hemisphere. Then move the tide gauge along the shore.
ctl.lat: Latitude
ctl.dep: Water depth
ctl.r: Share of the wave that comes back
ctl.g: Tide gauge, along the shore
ctl.t: Time
play: Play
pause: Pause
step: +1 hour
cv.aria: Above, the sea seen from the sky: red is high water, blue is low, the yellow dot is the amphidromic point and the white dot the tide gauge. Below, the water level at the gauge
cv.gauge: gauge
cv.x: hours
read.a: Range at the gauge (incoming wave, mid-sea = 100%)
read.h: High tide at the gauge
read.n: Amphidromic points in view
read.d: High tide turns
dir.ccw: anticlockwise
dir.cw: clockwise
dir.no: not at all
say.point: High water goes <em>{dir}</em> round the yellow dot once every 12 hours 25 minutes. The nearer to the dot, the smaller the range.
say.zero: Without the deflection of a turning Earth there is no point to turn about. The surface tips like a seesaw across a band of weak tide.
say.out: The returning wave is too weak, or the deflection too small, and the still point has been pushed beyond the shore. High water still runs along the coast.
:::

There are such points in every ocean and in many smaller seas; the North Sea has about three. How far you are from one, together with the shape of the coast, can change the range over a short distance. The main lunar tide at Boston is {=ch5.wh} times as large as at Woods Hole, only about 100 km away.

This model adds just two waves in a rectangular sea of even depth, without working out friction from place to place. Next to the end wall the picture is wrong in detail, across about 200 km at the starting settings and more in shallower water or at lower latitudes. With two waves alone, high tide comes to the whole wall at once and water passes through it. A real sea has extra short waves there, which hold the water back and make high tide travel along the wall. They fade with distance, and at the starting settings they are already weak at the yellow dot. Each of the two waves is an exact solution of the equations of motion, which the page’s tests check. {.take}

## Why do some places have only one high tide a day? {#ch6}

::: strings
toc: Why only one high tide a day?
:::

A once-a-day rhythm is hidden in every tide. Where a sea favours it, or muffles the twice-a-day part, you see one high tide. {.law}

In Chapter 3, a Moon away from the equator made one high tide higher than the other. Such an uneven curve can be split into two waves: one twice a day and one once a day. The main twice-a-day parts are called **M2** (Moon) and **S2** (Sun). The main once-a-day parts are **K1** and **O1**. Each part with a fixed rhythm is a **tidal constituent**.

::: diagram dg-ports keys=dg.ports
cap: Fig. 7  The first three days of January 2027 in three ports, as predicted by NOAA. Boston: two nearly equal tides a day. San Francisco: one high, one lower. Pensacola: one a day. Each has its own vertical scale.
aria: Three curves of water level. Boston has about six similar peaks in three days, San Francisco alternates higher and lower peaks, Pensacola has about three peaks.
b: Boston: twice a day
s: San Francisco: uneven
p: Pensacola: once a day
x: days
:::

Add K1 and O1, divide by the sum of M2 and S2, and you have a common yardstick. It is {=ch6.fb} for Boston, {=ch6.fs} for San Francisco and {=ch6.fp} for Pensacola on the Gulf of Mexico. Above 3 a tide is usually called **diurnal**: once a day.

Why such different results from the same Moon? Because every sea has a rhythm it likes, just as [[resonance#step3|a swing builds up at one pace only]]. The Gulf of Tonkin, between Vietnam and China, takes about 29 hours to slosh back and forth, a little over a day. There the once-a-day tide is amplified, and the range in the north can reach about 5 metres. Pensacola has no such boost. Its M2 is only {=ch6.pm} cm and its K1 no more than {=ch6.pk} cm. The twice-a-day part is just weaker still.

In such places the rule about full and new Moon fails too. A once-a-day tide follows **how far the Moon is from the equator**. On the days when the Moon crosses it, the tide almost vanishes. K1 and O1 come in and out of step every {=ch6.trop} days, half of the Moon’s 27.3-day trip round the Earth and not half of its cycle of phases.

The value 3 is a convention, not a step in nature. Three days can mislead as well: over a month, one port can go from uneven tides to nearly one a day. {.take}

## Why are the Bay of Fundy tides so high, and what makes a tidal bore? {#ch7}

::: strings
toc: Bay of Fundy tides and tidal bores
:::

These are two different things. The Bay of Fundy resonates: its own rhythm is close to that of the tide. The Qiantang River is a funnel with a shoal: the water is squeezed higher and its front grows steeper. {.law}

### The Bay of Fundy: pushed at the right moment {#h.fundy .sub3}

Carry a basin of water at just the wrong pace and it sloshes higher and higher until it spills. A bay has a pace of its own too. In a bay closed at one end, a wave runs from the mouth to the head and back, and two such round trips make one natural period. If that is close to the tide’s 12 hours 25 minutes, every tide pushes at the right moment.

::: lab ch7-model
model.title: Tune a bay until it resonates
model.how: This is a simplified straight bay, and its peak is higher than a real one. Make the bay slowly longer. Find where the range at the head shoots up, and where it falls again. Then switch to a once-a-day tide and see how the same bay changes its mind.
per.lbl: Ocean tide
per.semi: twice a day
per.diur: once a day
ctl.l: Length of the bay
ctl.h: Water depth
ctl.f: Friction
cv.aria: Top, a side view of the bay with its highest and lowest water levels. Bottom, how much the tide is magnified at the head for each length of bay, with a dot at the current length
cv.head: head
cv.mouth: mouth
cv.x: length of the bay, km
cv.y: head ÷ mouth
read.g: Range at the head ÷ at the mouth
read.p: The bay’s own period
read.t: Period of the tide
read.q: Best length, ignoring friction
say.near: The bay’s own period is {p} hours, close to the tide’s {t}. <em>The range at the head is {g} times that at the mouth.</em>
say.short: The bay is quicker than the tide, so its water mostly rises and falls with the ocean. Try making it longer.
say.long: The bay is too long and slower than the tide. Somewhere inside, the water barely moves.
:::

In 70 metres of water, ignoring friction, the best length is {=ch7.quarter} km, a quarter of the tide’s wavelength. The Bay of Fundy and the Gulf of Maine, between Canada and the United States, act as one system. A 1972 study put its natural period at 13.3 hours, close to 12.4. Fig. 8 shows the result: the same lunar tide has an amplitude under 0.4 metres at Bermuda, out in the ocean, and 2.6 metres at the entrance to the Bay of Fundy. Further in, at Burntcoat Head, the average range at spring tides is 14.5 metres.

::: diagram dg-fundy keys=dg.fundy
cap: Fig. 8  Amplitude of the main lunar tide (M2) from the open ocean to the entrance of the Bay of Fundy, in metres. The range is about twice the amplitude. NOAA data, bars to scale.
aria: Five bars: Bermuda 0.37 metres, Nantucket 0.44, Boston 1.37, Cutler 2.03, Eastport 2.65.
p1: Bermuda
p2: Nantucket
p3: Boston
p4: Cutler
p5: Eastport
x: metres
:::

Resonance has a surprising side effect. The system’s period is a little longer than the tide’s. A dam across the upper bay would shorten the bay and bring the two closer. Several studies calculate that the range would grow as far away as Boston.

### The Qiantang River: the back catches up with the front {#h.bore .sub3}

Hangzhou Bay, in eastern China, is shaped like a trumpet. It is about 100 km wide at the mouth and only about 18 km at Ganpu, while the depth falls from about 10 metres to 5. The same water squeezed into a narrower, shallower space stands higher: the mean range grows from 3.2 metres to about 6.0. Judged by width and depth alone, with no friction and no reflection, it would grow to {=ch7.green}. Friction takes a good part of that.

Further in, a great sandbar rises from the bed and the river turns very shallow. The front of the tide travels in shallow water, while the water behind it is already deep. A wave covers about {=ch7.v3} km an hour in 3 metres of water and {=ch7.v6} in 6 metres. **The back catches up with the front.** The slope steepens until it stands up as a wall of water and runs up the river. That is a **tidal bore**. Its measured speed is 20 to 30 km an hour, and at Yanguan it reaches about 3 metres. Where it strikes a groyne, the water can leap more than 10 metres, so watch only from open, safe stretches and never climb over the wall to the shore below (Chapter 11).

::: diagram dg-bore keys=dg.bore
cap: Fig. 9  How the front of a rising tide steepens. Waves travel faster in deeper water, so the back catches the front and a gentle slope becomes a wall. Schematic, not to scale.
aria: Three water surfaces from top to bottom: a gentle slope, a steeper one, and an upright front, above a bed that gets shallower.
a: bay mouth: gentle
b: getting steeper
c: tidal bore
bed: sandbar
fast: fast
slow: slow
:::

The bay in the model is a straight channel of even width and depth, and the ocean at its mouth is not affected by the bay, which makes the peak too high. The real Bay of Fundy is far less simple. The bore is not in this model: that needs a depth that changes with the tide, and the two speeds above only show the principle. {.take}

## How do tide tables work? {#ch8}

::: strings
toc: How do tide tables work?
:::

The rhythms of the sky can be calculated. The character of a basin has to be measured. Record the water level for a while, split it into a few dozen constituents, then add them up for the future. {.law}

The sea of Chapter 5 is hard to compute from scratch, but there is a short cut. The force is made of a set of fixed rhythms, and the sea answers in those same rhythms. Only the **size** and the **delay** of each one differ from port to port. Measure those two numbers once and they serve for many years.

In the 1860s William Thomson, later Lord Kelvin, turned this **harmonic analysis** into a practical method. In 1872 and 1873 his first tide-predicting machine was built. It added up 10 constituents with wheels and a cord and drew the curve. NOAA now uses 37 for most stations, but the principle has not changed.

Here is such a machine. The dots are NOAA’s published predictions for January 2027. The line is the sum of the constituents you choose.

::: lab ch8-model
model.title: Build a tide table yourself
model.how: Yellow dots are NOAA’s predictions, the blue line is your sum. Start with M2 alone, add the others one at a time, and watch the line settle on the dots. Then change port: Pensacola needs quite different parts from Boston. Show the whole month to find the spring and neap tides.
port.lbl: Port
port.boston: Boston
port.sf: San Francisco
port.pensacola: Pensacola
span.lbl: Show
span.d3: 3 days
span.d10: 10 days
span.d31: whole month
con.lbl: Constituents
con.M2: M2 Moon, twice a day
con.S2: S2 Sun, twice a day
con.N2: N2 Moon near or far
con.K1: K1 once a day
con.O1: O1 once a day
con.rest: five smaller ones
ctl.d: Start on
warn: For explanation only: at most 10 constituents (NOAA uses 37), an approximate correction for slow changes, and no weather. <strong>Not for navigation, for walking on tidal flats, or for any decision about safety.</strong> Times are UTC and heights are measured from mean sea level. Use the official tide tables for your coast.
cv.aria: Water level against time. The line is the sum of the chosen constituents, the dots are NOAA’s published hourly predictions
cv.x: day of January 2027
cv.y: metres
cv.sum: your sum
cv.noaa: NOAA prediction
read.n: Constituents in use
read.r: Typical error over the month
read.m: Largest error over the month
read.t: NOAA, highest to lowest in the month
say.none: No constituent chosen, so the line is flat.
say.some: Constituents in use: {n}. The typical error is {r} cm. <em>Parts still miss. Add more.</em>
say.good: Constituents in use: {n}. The typical error is {r} cm. <em>The line now follows the dots.</em>
:::

At Boston, M2 alone gives a typical error of {=ch8.b1} cm. The five main constituents bring it down to {=ch8.b5} cm, and all ten to {=ch8.b10} cm. San Francisco gets to {=ch8.s5} cm with five. Pensacola needs the seasonal change as well to reach {=ch8.p10} cm.

Show the whole month and the spring and neap tides of Chapter 4 appear by themselves. No line of the code says “spring tide at full Moon”. It follows from adding M2 and S2.

A tide table covers only the part that comes from the sky. Wind and air pressure are not in it. For every hectopascal the pressure drops, the sea rises by about 1 cm, and a severe storm can push the level more than a metre above the table.

This page uses 10 constituents where NOAA uses 37, and most of the remaining error comes from that. The Moon’s orbit also changes slowly over 18.6 years, for which I use a textbook approximation. The speeds of the constituents are computed from astronomical constants and agree with NOAA’s table. {.take}

## Is the Moon moving away, and are days getting longer? {#ch9}

::: strings
toc: Is the Moon moving away?
:::

Yes. Tides rub against the sea floor, and the energy comes from the Earth’s spin. The Earth slows down, and the Moon is carried to a wider orbit. {.law}

The Apollo astronauts left mirrors on the Moon. Send a laser pulse there, time the echo, and you know the distance. It grows by 3.8 centimetres a year.

Tidal currents rub and swirl over shallow seas and undersea ridges, and their energy turns to heat. That energy comes from the turning Earth. But turning does not simply vanish. The total amount of rotation in the Earth and Moon together, their **angular momentum**, is conserved, so what the Earth loses the Moon’s orbit must gain. A wider orbit holds more of it, and so the Moon moves outwards.

::: diagram dg-brake keys=dg.brake
cap: Fig. 10  The Earth turns faster than the Moon goes round, and friction makes the water answer late. Average the whole untidy tide and the extra water lies slightly ahead of the Moon. It pulls the Moon forwards, and the Moon pulls it back. Schematic; the angle and the water are greatly exaggerated.
aria: The Earth on the left with an oval of water pointing slightly ahead of the Moon. One arrow pulls the Moon forwards, and a curved arrow shows the Earth’s spin being slowed.
spin: spin
moon: Moon
fwd: pulled forwards
brake: spin slowed
:::

This does not need two neat bulges in the sea. The untidy picture of Chapter 5 still holds. It is enough that, averaged over the globe, it leans slightly ahead of the Moon.

You can check the sums. Working back from 3.8 centimetres a year, the Moon’s share of the tide should lengthen the day by about {=ch9.lod} milliseconds a century. Counting all tidal friction, researchers give 2.3. But records of ancient eclipses show only about 1.8 over the past 2,700 years. They put the gap down to effects in the other direction. Since the ice age ended, the weight of ice near the poles has gone, the Earth is slowly becoming rounder, and that speeds it up a little. A pull between its core and mantle may play a part too.

A gain of 1.8 milliseconds a century sounds like nothing, but it adds up. Go back 1,800 years and the Earth, used as a clock, differs from a clock that keeps today’s day length by about {=ch9.clock} hours. That is why an ancient note of where and when an eclipse was seen can tell us how fast the Earth was turning.

Older records are in the rocks. In South Australia, layers laid down by tides about 620 million years ago still count out spring and neap tides. They point to a day of about 21.9 hours, give or take 0.4, and about 400 days in a year.

The Moon itself finished this journey long ago. The Earth raises much stronger tides in the Moon, and they slowed its spin until it matched its orbit. That is why [[moon-phases#step4|the same face always looks our way]].

You cannot run today’s brake backwards for ever. A closer Moon raises stronger tides and so moves away faster. If friction had always worked as it does today, the Moon would have been next to the Earth about {=ch9.back} billion years ago, yet it is over four billion years old. Friction depends on the shape of the ocean basins. Model studies suggest that today’s oceans are close to resonance, so the brake is stronger now than for most of the past. For how the Moon came to be, see [[how-the-solar-system-formed#ch7|How Did the Solar System Form?, chapter 7]]. For how the length of the day has changed in recent decades, see [[why-things-keep-spinning#ch10|Torque, Moment of Inertia and Angular Momentum, chapter 10]]. {.take}

## Tidal energy and open questions: what is still being worked out? {#ch10}

::: strings
toc: Tidal energy and open questions
:::

The force behind the tides has long been understood. Research now is about how water responds: where the energy goes, how coasts change it, and what past oceans did. {.law}

### Fairly well settled {#h.est .sub3}

- **Where the energy goes.** Satellite measurements of sea level show that about 25% to 30% of the energy lost by the world’s tides is lost in the deep ocean, about 1 terawatt (a million million watts), mostly above rough sea floor. People used to think nearly all of it was lost in shallow seas. {#e1}

### Being built {#h.build .sub3}

- **Tidal power works, but good sites are rare.** The Rance station in France has run since 1966 and has a capacity of 240 megawatts. Sihwa Lake in South Korea, at 254, is the largest today. Both close off a bay with a barrier, which changes mudflats, sediment and the paths of fish. {#b1}
- **No dam, just turbines in a fast current.** MeyGen in Scotland has run at 6 megawatts since 2018. In November 2026 Canada approved six floating turbines for the Bay of Fundy, 15 megawatts in all; the final decision to invest had not been made. The great advantage of tides is that they can be predicted. The method of Chapter 8 tells you years ahead at what hour there will be power. {#b2}

### Being argued about {#h.arg .sub3}

- **Was the day once stuck at 19 hours?** Two studies in 2023 argued that between very roughly 2 and 1 billion years ago, a tide raised in the air by the Sun’s heat balanced the Moon’s brake, and the day stayed at a little over 19 hours for a billion years or more. They do not agree on the exact length and dates, and evidence from such old rocks is thin. A 2022 study fits both the Moon’s age and its present speed with resonances of the ocean alone. {#g1}

### Not worked out yet {#h.open .sub3}

- **How well can tides be predicted right at the coast?** In mid-ocean they are known to within a few centimetres. Near shores and in estuaries it is much worse. The SWOT satellite, launched in late 2022, sees detail that was out of reach before. In early tests in the Bristol Channel in Britain and a bay in the United States, its amplitudes differed from tide gauges by about 2 to 3 cm on average. {#o1}
- **How much have people changed the tides?** A 2026 study of 25 estuaries around the world found that over two centuries, deepening channels and reclaiming land have mostly made ranges larger. The effect was greater than that of rising seas, and was often strongest more than 100 km inland. {#o2}

This chapter was written in December 2026 and will age faster than the rest. For projects under way, look for more recent news. {.take}

## How do you read a tide table before going to the beach? {#ch11}

::: strings
toc: How to read a tide table
:::

Find the official tide table for the stretch of coast you will visit. Then check four things: the station, the time, what heights are measured from, and whether it is springs or neaps. {.law}

::: diagram dg-table keys=dg.table
cap: Fig. 11  The “height of tide” in a table is measured from chart datum, not from the sea bed. The real depth is the depth printed on the chart plus the height of tide. Schematic, not to scale.
aria: A measuring pole standing on the sea bed. From bottom to top: sea bed, chart datum, low tide, water now, high tide. Beside it, charted depth and height of tide.
hi: high tide
now: water now
lo: low tide
cd: chart datum
bed: sea bed
h: height of tide
d: charted depth
:::

{.qs}
- **Pick the right station.** Within a few dozen kilometres, high tide can shift by hours (Chapter 5). Use the nearest official station, and see whether it lists minutes to add or subtract for your beach. {#q1}
- **Check the clock.** Some tables use standard time, and in summer you have to add an hour. Check the date too. A day with one high tide missing need not be a misprint: high tides are 12 hours 25 minutes apart. {#q2}
- **Check what heights are measured from.** Most tables count from chart datum, which is close to the lowest level the tide reaches. So 0.3 metres means very low water, and a minus sign means lower than the datum. Countries define it differently. {#q3}
- **Look at the range, not just high tide.** At springs, in the day or two after new and full Moon, high tides are higher, low tides are lower and currents run faster. Neaps are gentler. {#q4}
- **The middle is fastest.** Where the tide is regular and comes twice a day, half of the rise happens in the middle two of the six hours. It starts slowly, which puts people off their guard. Do not use this rule for uneven or once-a-day tides, or in estuaries. {#q5}
- **Add the weather.** Low pressure and a wind towards the shore raise the water above the table and can bring it sooner. When there is a storm warning, a tide table does not tell you whether you are safe. {#q6}

If you plan to walk on tidal flats: they are rarely level. Water fills the channels behind you first and cuts off the way back while the ground in front still looks dry. Check the official local tide table and local warnings, ask people who know that shore, start back before low tide, and tell someone your plan. Do not rely on estimates from this essay. If you are cut off, call the local coastguard or emergency number at once. {#p.safe}

If you go to see the Qiantang bore: take its arrival time from the official local bore forecast, and come early, because the forecast can be off. Watch only from open, safe stretches and follow the staff there. Do not climb over the wall, go down to the river flats or groynes, or enter the water. {#p.bore}

In one sentence: the Moon and the Sun supply only a slightly uneven pull and an exact beat, and the shape of the sea decides whether that beat becomes metres of water at your feet or a rise you can hardly see. {#sum .sum}

::: footer
**Sources.** Basics: the tides tutorial of NOAA’s National Ocean Service (gravity and inertia, the lunar day, types of tide, springs and neaps) and its pages on Great Lakes tides, average ocean depth, tidal datums and storm surge; NASA on the 18.6-year cycle of the Moon’s orbit; the Hong Kong Observatory’s notes on tide tables. Harmonic constants and predictions: NOAA CO-OPS, downloaded on 23 December 2026. The Moon: NASA’s Moon fact sheet; laser ranging: NASA’s Jet Propulsion Laboratory. Circling and centrifugal force: E. Butikov, *American Journal of Physics* (2002). Bay of Fundy: C. Garrett, *Nature* (1972); range at Burntcoat Head: Guinness World Records; effect of a dam: R. Karsten and others, and H. Pelling and J. A. M. Green (2013). Amphidromic points: Wikipedia, and P. Roos, J. Velema and others (2011) for the North Sea. Gulf of Tonkin: *Remote Sensing* 15, 466 (2023). Hangzhou Bay and the Qiantang River: *Frontiers in Earth Science* (2021), *Remote Sensing* 16, 1507 (2024) and *People’s Daily*, 18 September 2023; safety when watching the bore: Hangzhou city notices (2024, 2026). Tide machines: P. Woodworth, *History of Geo- and Space Sciences* (2020). Slowing spin: F. R. Stephenson, L. V. Morrison and C. Y. Hohenkerk (2016); G. Williams, *Reviews of Geophysics* (2000); M. Farhat and others (2022); R. Mitchell and U. Kirscher (2023); H. Wu and others (2023). Energy: G. Egbert and R. Ray, *Nature* (2000). Changing tides: I. Haigh and others (2020); J. Beemster and others, *Nature Geoscience* (2026). SWOT: M. Hart-Davis and others (2024); launch date from NASA. Power stations: Wikipedia, K-water, and Marine Technology News (18 November 2026). Safety on tidal flats: RNLI Morecambe and the UK Health and Safety Executive. The full list with links is in the page’s source folder.

**Models.** Chapter 1: Newton’s gravity of a point mass, minus its value at the Earth’s centre. Chapter 2: seventeen stones that do not attract each other, moving under the Moon’s gravity, fourth-order Runge–Kutta. Chapter 3: equilibrium tide, Moon only. Chapter 5: the sum of two Kelvin waves in a rectangular sea. Chapter 7: a closed channel of even depth with linear friction, exact solution of the linear shallow-water equations. Chapter 8: harmonic sum of 10 constituents, with textbook approximations for the nodal corrections.

Written by Claude Code (claude-opus-5-6). Values were checked against the sources above while writing. Independently reviewed on 2026-12-23 by a separate Claude Code (claude-opus-5-6) session (models recomputed, tide predictions checked against NOAA, sources spot-checked, English against Chinese); the reviewer is also an AI. Not for navigation or decisions about safety.
:::
