---
lang: en
title: General Relativity Explained: How Mass Bends Space and Time · An Interactive Essay
desc: General relativity explained simply. How much faster clocks run higher up, why slow time makes an apple fall, what curved spacetime means, and how it was tested.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.s: {v} s
u.ms: {v} ms
u.us: {v} µs
u.ns: {v} ns
u.ps: {v} ps
u.fs: {v} fs
u.as: {v} as
u.min: {v} min
u.km: {v} km
u.m: {v} m
u.cm: {v} cm
u.mm: {v} mm
u.um: {v} µm
u.mps: {v} m/s
u.kmps: {v} km/s
u.acc: {v} m/s²
u.arc: {v} arcsec
u.arcmin: {v} arcmin
u.deg: {v}°
u.x: ×{v}
u.pct: {v}%
u.lap: {v} laps
u.rsun: {v} Sun radii
u.beta: {v}% of light
na: —
:::

# General Relativity Explained: How Mass Bends Space and Time {#hero}

::: strings
kicker: Physics · Modern Physics · An Interactive Essay
:::

Put a force meter on a falling apple and it reads zero.<br>So why does the apple fall? {.sub}

**Because near the ground, time runs very slightly slower lower down. A thing with no force on it takes the path on which its own clock counts the most time, and near the ground that path works out to be the curve of a thrown ball: a fall.** Mass changes the time and space around it, other things go straight ahead through the result, and to us it looks as if they had been pulled. That is general relativity. Each metre of height speeds time up by only about one part in ten thousand million million, which sounds far too little to push anything. This essay works out, step by step, why it is enough. Chapters 1 to 3 go from lifts to clocks. Chapters 4 and 5 make the apple fall. Chapters 6 and 7 are about curvature and Einstein’s equation. Chapters 8 to 10 test it with starlight, Mercury and atomic clocks. Chapter 11 is what nobody knows at the end of 2026, and chapter 12 takes apart the famous rubber sheet. {.lead}

This essay was written by an AI. School physics is enough: every symbol is explained when it appears, and the numbers can be redone on a calculator. Most of the formulas are approximations that hold when gravity is weak and speeds are far below that of light; the text says where. Settings I made up and pictures I exaggerated are labelled. Relativity without gravity has its own page, [[relativity]], and so do black holes, [[what-is-a-black-hole]]. I borrow from both and repeat neither. {.note}

## Why do you feel weightless in free fall? {#ch1}

::: strings
toc: Why falling feels weightless
:::

What you feel all day is not the Earth pulling you. It is the floor pushing you. Take the floor away and the feeling of weight goes with it. {.law}

Stand on bathroom scales in a lift. For the second or two when it starts upwards, the reading rises. When it slows down near the top, the reading drops. Your body hasn’t changed; what has changed is how hard the scales push on you. For a person of 60 kg in a lift speeding up at 2 m/s², they show 60 × (9.8 + 2) ÷ 9.8 ≈ {=ch1.up} kg. If the cable snapped, you and the scales would fall together, neither pressing on the other, and they would read 0. Real elevators have safety gear meant to stop exactly this kind of fall; see [[how-elevators-work#ch5|Can an Elevator Fall?, chapter 5]].

::: diagram dg-rooms keys=dg.rooms
cap: Fig. 1  Four rooms without windows. In the two on the left the scales read normally; in the two on the right they read zero. From inside, you cannot tell the rooms of a pair apart. Schematic, not to scale.
aria: Four small rooms, each with a person standing on scales. The first rests on the ground and reads 60. The second is pushed by a rocket at 9.8 and reads 60. The third is falling freely and reads 0. The fourth drifts in deep space and reads 0.
earth: on the ground
rocket: pushed by a rocket
fall: falling freely
space: far from any star
same1: same inside
same2: same inside
s60: 60
s0: 0
:::

That is also why people float in the space station. At about 420 km up, gravity is still {=ch1.iss}% of what it is on the ground. It hasn’t gone away. The crew and the station are falling together, but moving sideways so fast that they keep missing the Earth (see [[gravity-orbits#step4|gravity and orbits]]).

In 1907 Albert Einstein, still working at the patent office in Bern, noticed that a person in free fall does not feel their own weight. He later called it the happiest thought of his life. It matters because no other force behaves like this. A magnet pulls iron and ignores wood. Gravity makes a hammer and a feather fall equally fast in a vacuum, so things that fall together show no sign of gravity among themselves.

“Equally fast” has been checked very hard. The MICROSCOPE satellite let two pieces of metal, a titanium alloy and a platinum alloy, fall round the Earth and compared their accelerations. The final result, published in 2022: any difference is no more than a few parts in 10¹⁵, and is consistent with zero. (I read only the abstract of the paper.)

So if no force can be measured on a falling thing, what are we measuring when we say that gravity pulls the apple? Keep that question open. First, see what it means for light.

The room has to be small and the fall short. In a large room the two ends begin to disagree, and chapter 6 is about that disagreement. {.take}

## Light has no weight. Why does gravity bend it? {#ch2}

::: strings
toc: Why light has to bend
:::

From inside, a room resting on the ground and a room pushed by a rocket are the same. Light bends in the rocket, so it has to bend on the ground. {.law}

Picture a room 3 metres wide, far from any star, pushed by a rocket at 9.8 m/s². Standing in it feels just like home. Now throw a ball level from the left wall. Once it leaves your hand nothing pushes it, so it goes straight. But the floor is speeding up. Seen from inside the room, the ball curves and “falls” to the floor.

Replace the ball with a beam of light and not one word of the argument changes. Light goes straight too, and by the time it reaches the far wall the room has moved up a little, so it lands slightly lower than it started. Seen from inside, the light has bent.

Einstein turned the observation of chapter 1 into a principle: **no experiment in a small enough room can tell “at rest in gravity” from “pushed so that it speeds up”**. This is the **equivalence principle**. If light bends in the rocket, it must bend on the ground, and by the same amount.

::: lab ch2-model
model.title: Lab 1: A ball, a bullet and light cross a room
model.how: Start with the ball and drag its progress across the room. Then switch the place from “rocket” to “ground” and compare the two pictures: the same curve from inside, quite different from outside. Last, try the bullet and the light, and watch how much the picture has to be magnified.
place.lbl: The room is
place.rocket: in a rocket
place.earth: on the ground
thing.lbl: Crossing it
thing.ball: a ball (5 m/s)
thing.bullet: a bullet (800 m/s)
thing.light: light
ctl.a: Acceleration (or gravity)
ctl.p: Progress across
cv.in: Seen from inside
cv.out: Seen from outside
in.aria: The path seen inside the room: it starts level at the left wall and curves down
out.aria: The view from outside: with the rocket the path is a level straight line while the room rises; on the ground the room stays put and the path curves down
read.t: Time to cross
read.drop: Lower at the far wall by
read.sink: Speed the floor has gained
read.mag: Vertical magnification
say.rocket: From outside it goes <em>straight</em>, and the floor catches up with it. At the far wall, someone inside says it is {d} lower.
say.earth: From outside the room stays put and the thing itself curves down. Someone inside sees <em>exactly what they saw in the rocket</em>: {d} lower.
say.zero: No push and no gravity: a straight line from inside and from outside.
:::

A ball at 5 m/s takes 0.6 seconds and drops ½ × 9.8 × 0.6² ≈ {=ch2.ball} m. The bullet is much quicker and drops only {=ch2.bullet} mm. Light needs 3 ÷ (3 × 10⁸) = 10⁻⁸ seconds and drops {=ch2.light} m, less than a millionth of a billionth of a metre. The three curves have the same shape. Each is just much flatter than the one before.

So you won’t see light bend in a room. You need strong gravity and a long path, such as the edge of the Sun. One warning for chapter 8: what this room tells you gives only **half** of the bending beside the Sun. The other half can’t be seen from inside a room.

The equivalence principle is an assumption that has been tested again and again, not a theorem derived from something else. And it speaks only of small rooms. Fitting many small rooms together into one sky takes chapters 6 and 7. {.take}

## Does time run faster higher up, and by how much? {#ch3}

::: strings
toc: How much faster time runs higher up
:::

A clock h metres higher gains gh/c² seconds every second. For one metre that is {=ch3.m1e16} parts in 10¹⁶. {.law}

Back to the rocket. A lamp on the ceiling sends a flash down to the floor each time it blinks. The light needs h/c seconds to come down h metres (c is the speed of light, about 3 × 10⁸ metres a second). In that time the floor has gained a speed of g × h/c (g is the acceleration, 9.8 m/s²). The floor is speeding up towards the light, so the flashes arrive a little closer together than they were sent, just as an oncoming siren sounds higher (see [[doppler-effect]]). The squeeze is that speed divided by the speed of light:

**gh/c²** {#eq1 .formula}

::: diagram dg-floor keys=dg.floor
cap: Fig. 2  The lamp on the ceiling blinks steadily, but the floor receives the flashes closer together. On the left, “the floor is speeding up” explains it. On the right the room rests on the ground and the floor isn’t moving, yet the result must be the same. All that is left is that a second is longer down there. Schematic; the crowding is exaggerated.
aria: Two rooms side by side, each with a lamp on the ceiling sending horizontal flashes down. Under the left room arrows point up, showing a rocket pushing the floor. The right room rests on the ground. In both, the lines near the floor are closer together than near the ceiling.
left: in a rocket
right: on the ground
lamp: lamp
dense: arrive closer
why1: the floor rises
why2: the low clock is slow
:::

Now rest the room on the ground. By the equivalence principle, a person on the floor must again receive the flashes closer together. But this time the floor isn’t moving, and the distance to the ceiling stays the same. If 100 flashes are sent each second, 100 are on their way one after another, and none can be added. Only one explanation is left: **a second on the floor lasts longer than a second on the ceiling**. The low clock runs slow. It isn’t faulty. Heartbeats, chemistry and the vibrations of atoms all slow down together, and a person down there notices nothing.

This is gravitational time dilation. The exact formula, and the extreme case beside a black hole, are in [[what-is-a-black-hole#ch6|chapter 6 of the essay on black holes]]. gh/c² is its approximation for modest heights, and you can do it by hand:

- **A shelf 1 metre up:** 9.8 × 1 ÷ (9 × 10¹⁶) ≈ {=ch3.m1}. Over 80 years the clock on the shelf gains about {=ch3.y1} microseconds. {#h1}
- **A mountain 4,000 metres high:** multiply by 4,000. In 80 years you live through about {=ch3.y4000} milliseconds more than people on the coast. {#h2}
- **20,200 km up, where GPS satellites fly:** gh/c² no longer works, because gravity weakens with height, and the answer would be more than 4 times too big. The exact formula gives about {=ch3.gps} microseconds a day. {#h3}
- **Infinitely far away:** still only {=ch3.far} seconds per second, or about {=ch3.farms} milliseconds a year. That is all the slowing the Earth can do. {#h4}

Moving makes a clock run slow, which works against height. At a speed v far below that of light, it loses v²/(2c²) seconds every second (for the reason, see [[relativity#step0|special relativity]]). Put the two together and you have the calculator below, and the most useful form of the **time dilation formula**:

**gain per second ≈ gh/c² − v²/(2c²)** {#eq2 .formula}

::: lab ch3-model
model.title: Lab 2: A clock at any height and any speed
model.how: Try the buttons, then drag the height and the speed yourself. The gold line is what height gains, the red line what speed loses, and where they cross they cancel. The dashed line is the approximation gh/c². See how high you can go before it fails.
pre.shelf: Shelf
pre.mount: Mountain
pre.plane: Airliner
pre.iss: Space station
pre.gps: GPS satellite
span.lbl: Added up over
span.day: a day
span.year: a year
span.life: 80 years
ctl.h: Height above sea level
ctl.v: Speed
cv.aria: Log-log chart. Across: height from 1 millimetre to 400,000 km. Up: seconds gained or lost per second. The gold line rises with height and flattens above a few thousand kilometres; the red level line is the loss due to speed
cv.x: Height
cv.y: Seconds per second
cv.gain: height: gain
cv.weak: gh/c²
cv.loss: speed: loss
cv.mm: 1 mm
cv.m: 1 m
cv.km: 1 km
cv.mega: 1,000 km
read.up: Gained by height
read.down: Lost by speed
read.net: In total
read.err: gh/c² too big by
say.fast: Compared with a clock at rest at sea level, it <em>gains {v}</em> in all.
say.slow: Speed wins. It <em>loses {v}</em> in all.
say.even: The two almost exactly cancel.
say.ground: At rest at sea level: no difference.
:::

The space station is a curious case. It is high, but so fast that its crew ages more slowly than we do, by about {=ch3.iss} milliseconds a year. GPS satellites are higher and slower, and gain about {=ch3.net} microseconds a day. About 0.1 of those comes from the Earth’s turning and its slightly flattened shape, which the lab leaves out, so you will see 38.4. For what this would do to your position if nobody corrected it, see [[how-gps-finds-you#ch7|chapter 7 of the GPS essay]].

One thing is easy to get wrong. How fast a clock runs does not depend on how strong gravity is where it stands. It depends on **how deep down it is**: how much work it takes to lift something from there to high up. The centre of the Earth is the best example. There the pulls from all sides cancel and you would weigh nothing at all, yet clocks run slower than on the surface. Treat the Earth as a uniform ball and, over 4.5 billion years, its centre has ended up about {=ch3.centre} years younger than its surface. In 2016 Ulrik Uggerhøj and colleagues used the real densities inside and got about 2.5 years.

::: diagram dg-centre keys=dg.centre
cap: Fig. 3  From one side of the Earth through its centre to the other. Above: the strength of gravity, zero at the centre. Below: how fast clocks run, slowest at the centre. Computed for a uniform Earth; the depth of the lower curve is hugely magnified.
aria: Two curves. The upper one, the strength of gravity, rises towards the surface, falls in a straight line to zero at the centre and rises again. The lower one, the rate of clocks, is shaped like a bowl with its lowest point at the centre.
pull: strength of gravity
rate: rate of clocks
zero: centre: zero
low: centre: slowest
surf: surface
surf2: surface
:::

This chapter takes g = 9.8 and measures height from sea level. Clocks on mountains and on the coast all turn with the Earth, and I have not treated that separately. {.take}

## What is your own time, and why does going straight make you oldest? {#ch4}

::: strings
toc: Your own time
:::

Two people part and later meet again. They may have lived through different amounts of time. With no gravity about, the one who simply drifted straight on has lived the most. {.law}

From home to work the straight road is shortest and a detour is longer. Everybody knows that distance depends on the route. Relativity says the same about time: how much your watch counts depends on how you travel. What a clock carried along with you measures is your **own time**, which textbooks call proper time.

Take a 10-hour flight. Counting speed only, a clock on an airliner at 250 metres a second loses 250² ÷ (2 × 9 × 10¹⁶) ≈ {=ch4.plane} seconds every second. After 10 hours it is about {=ch4.plane10} nanoseconds behind a clock that stayed where it was.

::: diagram dg-paths keys=dg.paths
cap: Fig. 4  A place without gravity. Time runs up, position across. Going straight up the page collects the most ticks. Going out and back looks longer on paper, but its own clock counts less. The traveller moves at 80% of the speed of light; the ticks are computed.
aria: Two lines from the same start to the same end. The vertical one has 10 ticks and is marked 10. The one that goes out to the right and back has only 6 ticks and is marked 6.
start: part
end: meet
stay: just drifts: 10
go: out and back: 6
time: time ↑
:::

Fig. 4 is an extreme case, usually called the twin paradox, and [[relativity#step6|the page on special relativity has a model of it]]. All you need here is one odd rule. **On an ordinary map the straight line is the shortest. On a chart of position and time, the straight line has the most own time.**

That gives a new way to talk about inertia. Newton says that a thing with no force on it keeps moving steadily in a straight line. Relativity says that a thing with no force on it takes the path on which its own clock counts the most. Without gravity, the two sentences mean the same.

The second one looks clumsy, but it has an advantage: it never mentions “straight”. Even if time runs at different rates in different places, “counts the most” still means something. The next chapter puts the clocks of chapter 3 into it.

“Most” means compared with nearby paths. Strictly, what a force-free path guarantees is that a small change to it makes no first-order change to the clock. For a short stretch that is always a maximum. For a very long one it need not be, and the end of chapter 5 gives an example. {.take}

## Why does an apple fall if nothing pulls it? {#ch5}

::: strings
toc: Why the apple falls
:::

Higher up, clocks run faster, so it pays to go up. But hurrying there costs speed, and speed slows clocks. The path that strikes the best bargain is the curve of a thrown ball. {.law}

Set yourself a puzzle. You are holding a clock, and it has to be back in your hand in 2 seconds. You want it to count as much time as possible in between. How should it move?

Keep it in your hand? Then it gets none of the benefit of height. Fling it very high? Time is faster up there, but it has to race to be back, and the speed eats the benefit. The answer lies in between. Chapter 3 put both into one formula: the gain each second is (gh − ½v²)/c². Leave c² aside for now and just compare gh − ½v².

Try the crudest flight there is: steadily up for 1 second, steadily down for 1 second, with the top at H metres. The average height is H/2 and the speed is always H metres a second, so over 2 seconds the gain is

**2 × (9.8 × H/2 − H²/2) = 9.8H − H²** {#eq1 .formula}

::: diagram dg-tries keys=dg.tries
cap: Fig. 5  Steadily up and steadily down, tried at five heights. The bars show 9.8H − H², and the best is at 4.9 metres. Round that path off into a parabola and the gain rises from 24 to 32. Drawn from the numbers.
aria: Five bars for tops at 1, 2, 4.9, 8 and 9.8 metres, with gains 8.8, 15.6, 24.0, 14.4 and 0. A taller bar on the right is the parabola with its top at 4.9 metres, gain 32.0.
y: gain (9.8H − H²)
x: top H (metres)
best: parabola
v1: 8.8
v2: 15.6
v3: 24.0
v4: 14.4
v5: 0
v6: 32.0
:::

Put in some numbers. H = 2 gives 15.6. H = 8 gives 14.4. H = 4.9 gives {=ch5.tri}, the best of all. And how high does a real ball go if it returns to your hand after 2 seconds? It rises for 1 second, so ½ × 9.8 × 1² = **4.9 metres**. We used no force at all. We only asked which flight makes the clock count the most, and the ball turned up at the right height.

Hitting 4.9 metres with nothing but corners was partly luck, though. Give the path another shape and its best height changes: in the lab below, shape 1.5 does best at {=ch5.h15} metres and shape 3 at {=ch5.h3}, and neither gains as much as 32. The real test is to set the whole shape free and see whether the best path of all is the parabola a real ball follows. The lab lets you do that.

::: lab ch5-model
model.title: Lab 3: Make your own clock count the most
model.how: First drag only the top, and watch the gain below rise and then fall. Then change the shape: 1 is a corner, and larger numbers flatten the top. Then press “Let every point search”. Each point asks a single question: if I move up or down a little, does the clock count more over the whole trip? Last, tick the dashed line and compare with a real ball.
ctl.h: Top of the path
ctl.p: Shape
ctl.t: Back after
place.lbl: Place
place.earth: Earth
place.moon: Moon
place.none: no gravity
btn: Let every point search
show: Show a real ball
cv.aria: Time across, height up. The gold line is the present path; the dashed line is a thrown ball according to Newton
bar.aria: Three bars: the gain from height, the cost of speed, and the net gain, in units of 10 to the minus 16 seconds
cv.x: Time (s)
cv.y: Height (m)
cv.now: this path
cv.real: real ball
bar.up: height: gain
bar.down: speed: loss
bar.net: net gain
read.net: Gain over staying in your hand
read.best: The most possible
read.share: Reached
say.low: Too low. You are wasting the faster time higher up.
say.high: Too high. <em>The cost of speed</em> is eating the gain.
say.near: The height is about right. What is still missing is the <em>shape</em>. Press the button and let the points find it.
say.done: No point can improve matters by moving. This path <em>coincides</em> with a real ball, and at no time did we use a “force”.
say.none: With no gravity there is nothing to gain higher up, and any detour is a loss. The best is <em>to stay put</em>.
say.run: Every point is moving to a better place…
:::

The best path is a parabola, and over 2 seconds it gains {=ch5.best} seconds on a clock left in your hand. That is absurdly small. But the path doesn’t care how big the gain is, only which path has the most. Water finds the lowest place even on a very gentle slope.

The second half of a throw, let go at the top and falling faster and faster, is the apple. While it hangs, the branch holds it up and keeps it off its own path. When the stalk breaks, nothing is in the way and it goes straight ahead. Once it lands, the ground takes over the holding. So this chapter’s answer can be turned round: **falling needs no force. Not falling does.**

How can such a feeble difference in time cause such an obvious fall? Because we move through time so fast. To compare seconds and metres on one chart you have to convert with the speed of light, so that 1 second counts as 3 × 10⁸ metres. The ball’s 2 seconds up and down are 600 million metres long on that chart, and in the middle it is only 4.9 metres off the line. Complete that arc into a circle and its radius is c²/g, about {=ch5.ly} light years. The arcs of a ball and a bullet look very different to us, yet on this chart they are bent almost equally, as long as both are far slower than light. Spacetime is bent only a little. We rush through it so fast in the time direction that the bend looks strong.

There is a bonus. The ball’s mass never appeared in the sum. An iron ball and a wooden ball are looking for the same path, and so they fall equally fast. For Newton that was a coincidence. Here it could not be otherwise.

The formula (gh − ½v²)/c² holds only for weak gravity and slow speeds, where it is the same bookkeeping as the energy sums from school and predicts the same as Newton. Edwin F. Taylor derived this step in a two-page note. “Most” has its limits too: on a circular orbit round the Earth, a stretch of less than half a lap has more own time than any path close to it. Past half a lap, tilting the route slightly to one side makes the clock count more. {.take}

## If falling removes gravity, is gravity just an illusion? {#ch6}

::: strings
toc: The part you can’t remove
:::

In a small room, falling wipes out gravity completely. In a large one, things fall differently in different places, and that difference cannot be wiped out. It is the curvature of spacetime. {.law}

The room of chapter 1 has a flaw. The Earth is round, so a stone near the left wall falls towards the centre, a stone near the right wall does too, and the two slowly draw together. A stone near the floor is closer to the centre and falls a little faster, one near the ceiling a little slower, and they drift apart. Without a window, you can still find out that there is a planet outside.

::: diagram dg-walkers keys=dg.walkers
cap: Fig. 6  Left: two people set off from the equator, both walking due north. Neither ever turns, yet they come closer and meet at the pole. Right: two stones fall side by side. No force acts on either, yet they come closer too. The first shows that the ground is curved, the second that spacetime is. Schematic, not to scale.
aria: On the left, a globe with two meridians that start on the equator and come together at the pole. On the right, two stones side by side falling towards a planet along paths that draw together.
north: North Pole
walk: both walk due north
stones: both fall freely
earth: Earth
:::

Two surveyors the size of ants could learn that the Earth is round without ever leaving it. Walk due north from the equator, side by side, never turning, and the gap between you shrinks. On a flat plain it wouldn’t. In the same way, if two stones start at rest next to each other, feel no force, and still find the gap between them changing, the spacetime they are in isn’t flat. That is what **curved spacetime** means when you measure it.

::: lab ch6-model
model.title: Lab 4: Find the Earth from inside a falling room
model.how: The room is let go 400 km above the ground. The gold dots are four stones that start at rest. Look at them after 10 seconds. Then shrink “distance from the centre” to 1 metre and see whether you can still tell. Switch to “the same everywhere” and the difference disappears.
mode.lbl: Gravity
mode.real: the real Earth
mode.ideal: the same everywhere
ctl.d: Stones from the centre
ctl.t: Time falling
cv.aria: Four stones in a room. The upper and lower ones move away from the centre, the left and right ones towards it; hollow circles mark where they started
cv.start: at the start
cv.now: now
cv.down: Earth’s centre ↓
cv.mag: shifts magnified {v} times
read.fall: The room has fallen
read.up: Top and bottom, outwards
read.side: Left and right, inwards
read.vol: Change in volume
say.seen: A ruler shows it: top and bottom have each moved out by {u}, and the sides in by {s}. <em>Without looking out, you know something is down there.</em>
say.small: Only {u}, less than half a millimetre. An ordinary ruler can’t show it. <em>In a small room the equivalence principle works very well.</em>
say.ideal: If gravity were the same everywhere, falling would remove it entirely. <em>Such gravity is no different from a rocket, and nothing is curved.</em>
:::

With the stones 100 metres from the centre, after 10 seconds the top and bottom ones have moved out by {=ch6.up} cm each and the side ones in by {=ch6.side} cm, almost exactly half as much. Multiply the stretch and the two squeezes together and the volume stays the same, which the next chapter will need. With the stones 1 metre from the centre the shift is {=ch6.small} mm, and you would notice nothing. That is why the equivalence principle has the words “small enough” in it.

Stretched up and down, squeezed from the sides: this is how [[what-causes-tides#ch1|the Moon raises tides]], and near a black hole it [[what-is-a-black-hole#ch5|draws a person out like spaghetti]]. So what is real about gravity? “The apple falls at 9.8 m/s²” depends on where you stand; fall with it and it is gone. **That neighbouring apples fall differently** is the same for everyone.

This also answers a common question. According to general relativity, no force acts on the apple, and one does act on you: the ground pushes you all the time, so compared with free fall you are speeding up at 9.8 m/s² upwards. So is the ground itself, which is kept from falling by the rock beneath it. People on the other side of the world are speeding up “upwards” too. So why doesn’t the Earth swell? Because the acceleration is measured against free fall at your own feet, not against the people opposite. In flat spacetime two groups accelerating away from each other would have to move apart. In curved spacetime they can accelerate for ever at a constant distance. Picture two people on a globe walking east side by side, one along 60° north and one along 60° south. If they went straight ahead, both would drift towards the equator. To stay on their parallels, the northern one has to keep turning north and the southern one south. They steer away from each other all the time, and the distance between them never changes.

The lab uses Newton’s formula, which is quite good enough for the Earth. For things falling straight down, general relativity gives the same stretch and squeeze. Half a millimetre as the limit of what you would notice is my own choice. For why the angles of a triangle on a sphere add up to more than 180 degrees, see [[is-math-invented-or-discovered#ch4|Is Math Invented or Discovered?, chapter 4]]. {.take}

## What does Einstein’s field equation say? {#ch7}

::: strings
toc: Einstein’s equation in one sentence
:::

Let a small ball of dust, its grains at rest with one another, fall freely. How fast its volume starts to shrink depends on how much matter and pressure is inside it. {.law}

So far we have seen how things move in curved spacetime, but not why it is curved, or how much. The physicist John Wheeler put both halves into one line: matter tells spacetime how to curve, and spacetime tells matter how to move. The first half is Einstein’s equation.

The stones of the last chapter are a good way in. Replace them with a small ball of dust and watch its volume:

- **The ball is outside the planet:** it is stretched up and down and squeezed at the sides. The shape changes, but at first the volume does not. {#d1}
- **There is matter inside the ball:** every side moves inwards, and the volume shrinks. {#d2}

::: diagram dg-dust keys=dg.dust
cap: Fig. 7  A ball of dust, at rest to begin with, after a short free fall. Left: no other matter inside, so the circle turns into an olive of the same volume. Right: filled evenly with matter, so the circle shrinks. Dashed: the original outline. The changes are greatly exaggerated.
aria: On the left a dashed circle has become a tall ellipse, marked same volume. On the right a dashed circle has become a smaller circle, marked smaller volume.
out: empty inside
in: matter inside
same: same volume
less: smaller volume
:::

John Baez and Emory Bunn show that if the following sentence holds for every such little ball of dust, you have the whole of Einstein’s equation:

**inward acceleration of the volume ÷ volume = 4πG (ρ + 3p/c²)** {#eq1 .formula}

G is Newton’s constant, 6.674 × 10⁻¹¹. ρ is the number of kilograms in each cubic metre where the ball is. p is the pressure there, taken to be the same in all directions. c is the speed of light. Dividing by c² makes the pressure negligible, except in the collapsed core of a star, or where the ball is full of light.

Try it on a calculator. Scatter a small ball of dust inside a sphere as dense as the Earth is on average, {=ch7.rho} kg per cubic metre, and let only gravity act. 4πGρ is about {=ch7.rate} per second squared. After 100 seconds the volume is down by ½ × {=ch7.rate} × 100² ≈ {=ch7.shrink}%. The same number tells you something else: if the Earth were uniform and nothing slowed you down, you would come out at the far end of a tunnel through its centre after {=ch7.tunnel} minutes.

Textbooks write **G<sub>μν</sub> = (8πG/c⁴) T<sub>μν</sub>**. The left side describes how spacetime is curved, and the right side how much energy, momentum and pressure is there. μ and ν are labels that each run over time and the three directions of space. The factor in the middle is {=ch7.kappa}, which is astonishingly small. Spacetime is very stiff, and it takes a planet’s worth of matter to put a visible bend in it. (For the universe as a whole, one more term is often added on the left, the cosmological constant. See chapter 11.)

### Who worked it out? {#h.who .sub3}

::: diagram dg-people keys=dg.people
cap: Fig. 8  Twelve years, from a thought to an eclipse.
aria: A vertical timeline. 1907: Einstein thinks of a falling person without weight. 1912 to 1913: with Grossmann, the geometry of curved spaces. November 1915: Einstein and Hilbert write down the equations. 1916: Schwarzschild solves the spacetime outside a ball. 1919: Dyson, Eddington and others measure an eclipse.
a: 1907
a2: Einstein: falling, you weigh nothing
b: 1912–1913
b2: Grossmann: maths of curved space
c: Nov 1915
c2: Einstein, Hilbert: the equations
d: 1916
d2: Schwarzschild: outside a ball
e: 1919
e2: Dyson, Eddington: the eclipse
:::

This was not one person alone in a room. Einstein had the physical idea and lacked the mathematics. His friend **Marcel Grossmann**, a mathematician, found him the geometry of curved spaces, and in 1913 they published a paper in two parts, the physics by Einstein and the mathematics by Grossmann. The equations in it were wrong. The two of them had already come close to the right ones and turned away.

In the autumn of 1915 the mathematician **David Hilbert** took up the problem as well, and the two raced each other while exchanging letters. Einstein sent in a paper almost every week that November, with the final equations on the 25th. A paper Hilbert had sent off five days earlier contains the same form, as printed. (In 1997 the printer’s proofs of that paper were read again, and historians have argued about how far he had got by then.) Within weeks the astronomer **Karl Schwarzschild**, serving on the Russian front, found the exact spacetime outside a round mass. His paper reached the Prussian Academy in January 1916, and in May he died of an illness. The formulas for the Sun and the Earth in this essay all come from his solution. So do black holes.

“Every such little ball” matters. The sentence has to hold for balls in every state of motion before it equals the whole equation. It is short to say, but solving for an actual spacetime is hard, and Schwarzschild’s round mass is one of the few cases that can be done by hand. {.take}

## Why does starlight bend twice as much as Newton’s sum says? {#ch8}

::: strings
toc: The two halves of light bending
:::

Past the Sun, the change in the rate of time bends a path once, and the bending of space adds a second share. Slow things get almost only the first share. Light gets both in equal parts. {.law}

The room of chapter 2 says that light bends. In 1911 Einstein followed that idea for starlight at the edge of the Sun. With today’s numbers it gives {=ch8.half} arcseconds, often written 0.87 (an arcsecond is 1/3600 of a degree). You get the same number if you treat light as fast little particles in Newton’s gravity, as Henry Cavendish had done in 1784. In 1915, with the full equations, Einstein worked it out again and got {=ch8.full}. Exactly double.

Where does the other half come from? Near the Sun it is not only time that changes. **Space isn’t flat either.** Draw a circle round the Sun and measure its radius, and you will find it slightly longer than the circumference divided by 2π. In a small room that can’t be noticed, which is why chapter 2 missed it.

For something passing the Sun at speed v, the bend is the sum of two shares:

**2GM/(bv²) + 2GM/(bc²)** {#eq1 .formula}

M is the mass of the Sun, and G times M is 1.327 × 10²⁰ m³/s². b is the closest distance to the Sun’s centre. The first share comes from time and the second from space. The second is only v²/c² times the first. For light v = c and they are equal: 2 × 1.327 × 10²⁰ ÷ (6.957 × 10⁸ × 8.988 × 10¹⁶) ≈ 4.245 × 10⁻⁶ radians (in the brackets, the Sun’s radius in metres times c²), and times 206,265 that is {=ch8.half} arcseconds.

::: lab ch8-model
model.title: Lab 5: How much is bent by time, and how much by space?
model.how: It starts with light, where the two shares are equal. Drag the speed to the left and see which share hardly changes and which shoots up. Untick “count the bending of space” and you are back at Einstein’s answer of 1911.
ctl.v: Speed of the passer-by
ctl.b: Closest to the Sun’s centre
space: Count the bending of space
cv.aria: A path coming from the left bends towards the Sun as it passes. The dashed line is a straight path. The angle is magnified
cv.sun: Sun
cv.mag: angle magnified {v} times
cv.true: angle not magnified
bar.aria: One bar split into two parts, time and space, showing their shares of the bend
bar.time: time {v}%
bar.space: space {v}%
read.time: From time
read.space: From space
read.all: Total bend
read.ratio: Space ÷ time
say.light: Light: time and space do <em>half each</em>.
say.mid: Slower, and the share from time grows fast. The share from space <em>hasn’t changed at all</em>, and is now {s}%.
say.slow: At this speed space does only {s}%. A ball you throw is more than a hundred thousand times slower still, so its fall is <em>almost entirely time</em>.
say.half: Counting time only: for light, this is the half answer of 1911.
:::

For a ball at 20 metres a second, the share from space is {=ch8.ball} parts in 10¹⁵ of the share from time. That is why the earlier chapters could talk about clocks and say nothing about space. It is also where chapter 12 has a bone to pick with the rubber sheet.

::: diagram dg-halves keys=dg.halves
cap: Fig. 9  Starlight grazing the edge of the Sun, from straight on to 1.75 arcseconds. Angles are magnified about sixty thousand times; the two shares are drawn in proportion.
aria: A ray from the left splits into three beside the Sun. A dashed one goes straight on, marked no bend. The middle one bends by one share, marked time only, 0.88 arcseconds. The lowest bends by two shares, marked time and space, 1.75 arcseconds.
sun: Sun
none: no bend: 0
time: time only: 0.88
both: time + space: 1.75
unit: in arcseconds
:::

### What did the 1919 eclipse prove? {#h.1919 .sub3}

Stars shift noticeably only when they are close to the Sun, and then you can see them only in a total eclipse. In 1914 the German astronomer Erwin Freundlich took an expedition to the Crimea. War broke out and his instruments were confiscated. For Einstein this was lucky: at that time his prediction was still the wrong half.

In May 1919 two British teams went to Sobral in Brazil and to the island of Príncipe off Africa. The story is often told as “Eddington went out and proved Einstein right”, and just as often as “Eddington was biased and threw out the plates that disagreed”. The physicist Daniel Kennefick went through the archives, and in 2020 others recalculated the data. Neither version holds up. The man in charge, **Frank Dyson**, head of the observatory at Greenwich, was sceptical about relativity. On Príncipe it was cloudy, and Arthur Eddington had only a few usable plates, which gave 1.61 arcseconds. The report put most weight on a small 4-inch lens at Sobral, which gave 1.98. Another instrument there was out of focus and gave 0.93. The report printed that figure, said what was wrong with it, and gave it little weight. Measured again on a modern machine in 1979, the blurred plates gave 1.55 ± 0.34.

The data were good enough to rule out the half value. Whether they settled the matter alone is another question, and Dyson himself wanted to see the eclipse of 1922. The three results and the argument about them are in [[how-science-decides#ch4|chapter 4 of the essay on how science decides]], with a diagram and a model.

The precise tests came from radio telescopes and spacecraft. Radio waves are light too, and need no eclipse. In 2002 signals from Cassini, on its way to Saturn, passed close to the Sun. The share from space agreed with the theory to within 2.1 parts in 100,000, with an error of 2.3. Far larger masses bend whole galaxies behind them into arcs and rings: see [[gravitational-lensing]].

Splitting the bend into “a share from time” and “a share from space” uses the most natural division for someone at rest relative to the Sun. In other coordinates the split changes; the total does not. The formula is a first-order one, good while the bend is small, which is why the slider stops at 1% of the speed of light. {.take}

## Why does Mercury’s orbit slowly turn? {#ch9}

::: strings
toc: Mercury’s extra 43 arcseconds
:::

Mercury’s ellipse turns by about 575 arcseconds a century. Newton can’t account for 43 of them. General relativity gives those 43 without one adjustable number. {.law}

According to Newton, a single planet going round the Sun repeats the same ellipse for ever, with its nearest point (the perihelion) always in the same direction (see [[kepler-orbits#step0|Kepler orbits]]). The other planets pull on it as well, and make the ellipse turn slowly. Nineteenth-century astronomers added up what each planet contributes, and for Mercury a little was left over. Urbain Le Verrier put it at 38 arcseconds a century in 1859. It was later corrected to 43.

::: diagram dg-bill keys=dg.bill
cap: Fig. 10  How far Mercury’s nearest point turns in a century. The total of 575.3 arcseconds comes from ranging to the MESSENGER spacecraft (2017, from the paper’s abstract). The 43.0 is from the formula. The remaining 532.3 is the difference, nearly all of it due to the other planets. Lengths to scale.
aria: A long bar. The large left part is marked 532.3, other planets; the small right part is marked 43.0, general relativity.
planets: other planets: 532.3
gr: general relativity: 43.0
total: 575.3 arcsec a century in all
:::

Close to the Sun, time is slowed more, space is curved as well, and in Einstein’s equations curvature itself gives rise to more curvature. Put together, gravity close in is a shade stronger than “inversely as the square of the distance”. Each time the planet swings through its nearest point, it is turned slightly further than Newton says. The extra turn per lap is

**6πGM / (c²a(1 − e²))** {#eq1 .formula}

a is half the long axis of the orbit, 5.791 × 10¹⁰ metres for Mercury. e is the eccentricity, which says how squashed the ellipse is, 0.2056 for Mercury. That gives 5.02 × 10⁻⁷ radians, or {=ch9.lap} arcseconds. Mercury makes {=ch9.laps} laps in a hundred years, and the product is {=ch9.century} arcseconds. The formula contains only the Sun, the speed of light and the orbit itself. **No number in it was chosen to suit Mercury.**

::: lab ch9-model
model.title: Lab 6: An ellipse that turns
model.how: Start with Mercury and drag “exaggeration” all the way to the left. That is what it really looks like, and your eye can’t see it turn. Drag slowly to the right and petals appear. Last, switch to S2, a star close to the black hole at the centre of our galaxy, and see which number changes most.
body.lbl: What is orbiting
body.mercury: Mercury
body.venus: Venus
body.earth: Earth
body.s2: the star S2
ctl.x: Exaggeration
ctl.n: Laps drawn
cv.aria: An orbit round a central body. The nearest point of each lap is turned a little from the last, tracing petals
cv.near: nearest point
cv.first: first lap
read.lap: Real: turn per lap
read.laps: Laps in a century
read.cen: Real: turn per century
read.draw: Drawn: turn per lap
say.true: No exaggeration. Each lap turns by only {a}, and <em>the lines lie on top of each other</em>. No wonder it took centuries of records to see it.
say.mercury: The picture is exaggerated {x} times. The real Mercury turns by {c} in a century.
say.other: The picture is exaggerated {x} times. The real figure is {c} a century.
say.s2: S2 turns by {a} in a single lap of about 16 years. <em>The closer in and the heavier the centre, the less Newton will do.</em>
:::

On 18 November 1915 Einstein reported the result for Mercury. He wrote that for several days he was beside himself with joy. A century later the same turning was seen in much stronger gravity: S2 should turn by 12 arcminutes a lap, and in 2020 the GRAVITY team measured 1.10 ± 0.19 times the prediction (from the abstract).

To explain those 43 arcseconds people had looked for a planet that did not exist, and tried changing the square in Newton’s formula. For why neither worked, see [[how-science-decides#ch3|chapter 3 of the essay on how science decides]]. Closer in still, ellipses get stranger, until there are no stable orbits at all: see [[what-is-a-black-hole#ch4|chapter 4 of the essay on black holes]].

The formula per lap is first-order. With strong exaggeration the picture shows the full calculation, which turns a little further than the formula times the exaggeration. The orbits of the Earth and Venus are so round that their nearest points are hard to locate, so Mercury carries most of this test. {.take}

## Has general relativity been proven? {#ch10}

::: strings
toc: A century of tests
:::

From one millimetre to more than a billion light years, it has passed every test it has sat. That is not the same as proven, but it is remarkable. {.law}

Starlight and Mercury tested space and orbits. The half about time had to wait until 1960 for a test in a laboratory. For Pound’s two results below I read the original papers; the other figures come from the abstracts of papers or from the laboratories’ press releases.

**A tower.** In a tower at Harvard, Robert Pound and Glen Rebka sent gamma rays from iron nuclei some twenty metres down, then turned the experiment round and sent them up. Each way the shift is gh/c². Their first report, in April 1960, gave the height as 74 feet (about 22.6 metres) and the predicted difference as 4.92 × 10⁻¹⁵. They measured 1.05 ± 0.10 times that. At the end of the year Pound put together more data. This time he gave the height as “about 21 metres” and the prediction as {=ch10.pound}, and the result was 0.98 ± 0.04 times the prediction. You can estimate it yourself: 2 × 9.8 × 21 ÷ (9 × 10¹⁶) gives {=ch10.hand}. The gap comes from “about 21 metres”.

**Two flights round the world.** In October 1971 Joseph Hafele and Richard Keating took four caesium clocks on ordinary airliners round the Earth, once eastwards and once westwards. Flying east the clocks should have lost 40 ± 23 nanoseconds, and lost 59 ± 10. Flying west they should have gained 275 ± 21, and gained 273 ± 7. Why does direction matter? Because the ground is itself turning eastwards. Measured from the Earth’s centre, a plane flying east is faster and pays more for its speed, while one flying west is slower than the ground. With a simple route of my own, along 30° north at 9,000 metres and 230 metres a second, the formula of chapter 3 gives {=ch10.east} nanoseconds east and +{=ch10.west} west. That is already close to what they found.

::: diagram dg-ladder keys=dg.ladder
cap: Fig. 11  Testing gravity with clocks, from a height difference of twenty thousand kilometres down to one millimetre. On the right, the difference per second for each height (the exact formula for 20,000 km, gh/c² for the rest). Bar lengths follow powers of ten, so each step down is not a little less but ten to several hundred times less.
aria: Six steps from top to bottom. GPS height, 20,000 km, 5.3×10⁻¹⁰. Airliner, about 9 km, 9.8×10⁻¹³. Harvard tower, 21 m, 2.3×10⁻¹⁵. A step of 33 cm, 3.6×10⁻¹⁷. 1 cm, 1.1×10⁻¹⁸. 1 mm, 1.1×10⁻¹⁹.
a: satellite, about 20,000 km
b: 1971 airliner, about 9 km
c: 1960 tower, about 21 m
d: 2010 step, 33 cm
e: 2023 atom clouds, 1 cm
f: 2022 one cloud, 1 mm
head: height difference
head2: per second
:::

**One step, one millimetre.** In 2010 the US National Institute of Standards and Technology raised one of two aluminium-ion clocks by 33 centimetres and saw it speed up. In 2022 the JILA laboratory saw the difference between the top and bottom of **a single cloud** of strontium atoms, one millimetre apart, where the prediction is {=ch10.mm}. In 2023 another group lined up five clouds within 1 centimetre and analysed them with the answer hidden until the end. They got (12.4 ± 0.7 ± 2.5) × 10⁻¹⁹ per centimetre, against a prediction of 10.9 × 10⁻¹⁹. Clocks this good become a way to measure height.

**Two satellites that went astray.** In 2014 two Galileo navigation satellites were delivered into oval orbits. They swing high and low, and their clocks speed up and slow down. It was a gift. Over 1,008 days the data differed from the prediction by 0.19 parts in 100,000, with an error of 2.48.

**A pair of stars that loses energy.** Two neutron stars circling each other shake spacetime, and the shaking carries energy away as **gravitational waves**, so they spiral closer. More than thirty years of timing the pulsar PSR B1913+16 show its orbit speeding up at 0.9983 ± 0.0016 times the predicted rate.

**Hearing spacetime shake.** On 14 September 2015 LIGO received the signal of two merging black holes. At its peak it stretched and squeezed lengths by 1 part in 10²¹. For how such a wave gives away the masses, see [[what-is-a-black-hole#ch9|chapter 9 of the essay on black holes]]. In 2017 the gravitational waves and the gamma rays from a merger of neutron stars travelled for about 130 million years and arrived 1.74 seconds apart. Their speeds differ by a few parts in 10¹⁵ at most.

So has it been proven? A better way to put it: it has made many predictions that could have failed, and so far no measurement has overturned one. Science offers no stronger guarantee. The next test could still go wrong, and the next chapter is about where people are looking.

Most of these tests were done where gravity is weak. The strongest come from merging black holes and neutron stars, and are far less precise. GPS is often quoted as evidence too. It does have to take relativity into account, but the famous “11 km a day” is the error in the measured distances, not in your position. If all the satellite clocks are wrong by the same amount, the position is off by a few centimetres; if they are not, it can be off by several kilometres after a day. See [[how-gps-finds-you#ch7|chapter 7 of that essay]]. {.take}

## What can’t general relativity explain? (December 2026) {#ch11}

::: strings
toc: What is still unknown (2026)
:::

It still can’t be joined to quantum theory, and we know where it must break down. In cosmology a few things don’t add up, but it is too early to blame it for them. {.law}

- <span class="tag h">Known gap</span>**The centres of black holes and the beginning of the universe.** There the equations give infinity. Most physicists read this as “the theory stops here”, not as “there really is an infinity”. Nobody can see what happens inside a horizon. {#f1}
- <span class="tag h">Known gap</span>**Quantum gravity.** An atom can be in two places at once, in what is called a superposition. Which way should its gravity point? The right-hand side of the equation wants matter with definite values, and in quantum theory it doesn’t have them. There are several candidate theories. The *Stanford Encyclopedia of Philosophy*, in an entry revised in 2024, is blunt: there are no experiments in quantum gravity. Most of the candidates differ from general relativity only at energies far out of reach. {#f2}
- <span class="tag m">Mismatch, cause unknown</span>**How fast the universe expands.** Measured outwards step by step from nearby galaxies, a combined analysis by many teams, published in 2026, gives 73.5 ± 0.8 kilometres a second per megaparsec. Worked out from the microwave glow of the early universe with the standard model of cosmology, it is 67.4 ± 0.5. The gap of {=ch11.gap} is about {=ch11.sigma} times the combined error. But a method that doesn’t use those steps (time delays in gravitational lenses, a preprint of October 2026) gives 71.1, give or take about 2.4. That lies in between and contradicts neither. The same paper adds that if you drop the steps altogether and combine the other nearby methods, a gap of 2.7 times the error from the microwave figure remains. The trouble may lie in the measurements, in what the universe is made of, or in gravity, and at present nobody can tell which. For the expansion itself, see [[cosmology-expansion]]. {#f3}
- <span class="tag m">A hint, not settled</span>**Whether dark energy changes.** You can add a constant to Einstein’s equation that makes space expand ever faster. In 2025 the DESI survey used more than 14 million galaxies and quasars. Combined with the microwave background and supernovae, the data prefer a version that changes with time, by 2.8 to 4.2 standard deviations, depending on which supernovae you use. Physicists usually wait for 5 before they speak of a discovery. For what dark energy is and how it differs from dark matter, see [[what-dark-matter-is#ch11|What Is Dark Matter?, chapter 11]]. {#f4}
- <span class="tag l">Under way</span>**Better clocks.** Europe’s ACES was installed outside the space station in April 2025, and its caesium clock PHARAO passed its tests in orbit at the end of June 2026, after eight months of comparison with clocks on the ground. Once the whole package has been signed off, it will check the rule of chapter 3 more closely. When I wrote this chapter I found no published test of gravity from it yet. {#f5}

These do not all weigh the same. The first two are the theory’s own limits, and we know of them without any new data. The next two are disagreements between data and a **whole** model of the universe, in which general relativity is only one part. Headlines often turn them into “Was Einstein wrong?”, which blames one brick for a crack somewhere in the wall.

The numbers in this chapter will date. For the points on cosmology I read only the abstracts of the papers. For whether the equations allow a way into the past, see [[is-time-travel-possible#ch3|Is Time Travel Possible?, chapter 3]]. {.take}

## What is wrong with the rubber sheet picture of gravity? {#ch12}

::: strings
toc: Taking the rubber sheet apart
:::

The sheet sagging under a steel ball uses gravity to explain gravity, and it leaves out time. For apples, balls and planets, time does nearly all the work. {.law}

You have probably seen it: a stretched rubber sheet, a steel ball in the middle making a dip, and marbles that roll round the dip. It helps people remember that mass bends what is around it, and that is to its credit. Space really is bent, too, and half the bending of starlight comes from that. But ask one more question and the picture falls apart.

- **Why do the marbles roll into the dip?** Because the Earth under the table is pulling them. On the space station they would roll straight across. The thing it uses to explain gravity is gravity. {#r1}
- **Where is time?** The sheet shows only space. By the reckoning of chapter 8, for a ball at 20 metres a second the bending of space contributes a few parts in 10¹⁵. For the Earth, going round the Sun at 30 kilometres a second, it is one part in a hundred million. Bend space without bending time, and an apple let go would simply hang there. {#r2}
- **Which way does the dip go?** Real space doesn’t sag into some “outside”. Curvature is something you measure from within, like the two people walking north in chapter 6. Nobody has to jump off the Earth to do it. {#r3}

If you want a better picture, take this one. **Everywhere there is a clock, and the closer to a mass, the slower it runs. A thing with no force on it is always looking for the path on which its own clock counts the most.** It is not as pretty as a dip, but it gives the right answers.

### Some other things people say {#h.myth .sub3}

- **“There is no gravity in the space station.”** There is, nearly nine tenths of ours. What is missing is the floor. (Chapter 1) {#m1}
- **“Clocks near a planet are slow because gravity squashes them.”** At the centre of the Earth nothing weighs anything, and clocks are slower still. Every kind of clock slows by the same amount. (Chapter 3) {#m2}
- **“Light has moving mass, so it gets pulled in.”** That sum gives only half. (Chapter 8) {#m3}
- **“Newton was wrong.”** When gravity is weak and speeds are low, the two theories’ predictions can’t be told apart. For bridges, balls and most orbits, Newton is fine. (Chapter 5) {#m4}

### Three questions for the next news story about gravity {#h.ask .sub3}

{.qs}
1. **Which part is it about?** Slower time, bent space, differences like the tides, or gravitational waves? They are sides of one theory, but they have been tested to very different precision. {#q1}
2. **If the theory were wrong, would this measurement show it?** Look at the error. A deviation of one error bar and one of five carry quite different weight. {#q2}
3. **Is it gravity that doesn’t fit, or some other part?** Ask this above all in cosmology. {#q3}

There is an experiment that costs nothing, too. Poke a small hole in the side of a paper cup near the bottom and fill it with water. It squirts out. Now stand outside and let the cup drop. While it falls, the water stops. The pressure came from the cup holding the water up, and when cup and water fall together, neither holds up the other. That is what Einstein was thinking about in the patent office.

In one sentence: time runs slightly slower lower down; a thing with no force on it takes the path that is longest by its own clock; to us that path looks like falling; and the small difference in how neighbours fall is the true mark that mass leaves on spacetime. {#sum .sum}

::: footer
**Sources** (opened on 24 December 2026; for those marked “abstract” I read only the abstract). **Review of the tests:** C. M. Will, *The Confrontation between General Relativity and Experiment* (*Living Reviews in Relativity*, 2014, arXiv 1403.7377: the two halves of light bending, Cavendish 1784, Cassini, Mercury’s 42.98). **Equivalence principle:** final results of MICROSCOPE, P. Touboul and others (2022, arXiv 2209.15487, abstract). **Clocks:** R. V. Pound and G. A. Rebka, *Apparent Weight of Photons* (*Physical Review Letters* 4, 1960); R. V. Pound, *On the Weight of Photons* (*Soviet Physics Uspekhi*, 1961; first printed at the end of 1960); J. C. Hafele and R. E. Keating, *Science* 177 (1972, two papers, abstracts); C. W. Chou and others, *Science* (2010, abstract) and the NIST press release of 23 September 2010; T. Bothwell and others, *Nature* (2022, abstract, arXiv 2109.12238) and the NIST press release of 16 February 2022; X. Zheng and others, *Nature Communications* (2023, abstract); P. Delva and others (2018, arXiv 1812.03711, abstract); U. I. Uggerhøj and others, *The young centre of the Earth* (2016, arXiv 1604.05507). The potential at sea level and the GPS budget follow this site’s GPS essay (N. Ashby and R. A. Nelson, 2009).

**Falling and the equation:** E. F. Taylor, *Deriving the Nonrelativistic Principle of Least Action from the Schwarzschild Metric and the Principle of Maximal Aging* (appendix to a comment of 2003); C. G. Gray and E. F. Taylor, *When action is not least* (*American Journal of Physics*, 2007: when “most” stops being true); J. C. Baez and E. F. Bunn, *The Meaning of Einstein’s Equation* (arXiv gr-qc/0103044); Wheeler’s line as quoted in OpenStax, *Astronomy 2e*, section 24.2.

**History:** the eclipse report by F. W. Dyson, A. S. Eddington and C. Davidson (*Philosophical Transactions* A 220, 1920: I read the section on the blurred plates and the conclusions); J. D. Norton’s course HPS 0410, University of Pittsburgh (1907, 1911, 1914 and November 1915); the pages *General relativity*, *Grossmann* and *Schwarzschild* of the MacTutor archive, University of St Andrews; K. Schwarzschild’s paper of 1916 in English (arXiv physics/9905030); D. Kennefick, *Not Only Because of Theory* (2007, arXiv 0709.0685: the archives on 1919, Dyson’s view, the measurement of 1979); G. Gilmore and G. Tausch-Pebody (2020, arXiv 2010.13744, abstract); I. T. Todorov, *Einstein and Hilbert* (arXiv physics/0504179, abstract: the argument over the proofs).

**Orbits and waves:** R. S. Park and others, *Astronomical Journal* 153 (2017, abstract: 575.3100 ± 0.0015 arcseconds a century); orbits of the planets from the Jet Propulsion Laboratory; GRAVITY Collaboration (2020, arXiv 2004.07187, abstract); J. M. Weisberg and Y. Huang (2016, arXiv 1606.02744, abstract); LIGO and Virgo (2016, arXiv 1602.03837; 2017, arXiv 1710.05834, abstracts) and LIGO’s press release on the second event (130 million light years).

**Open questions:** the entry *Quantum Gravity* in the *Stanford Encyclopedia of Philosophy* (revised 2024); Planck (2018, arXiv 1807.06209, abstract); H0DN Collaboration (*Astronomy & Astrophysics* 708, A166, 2026, arXiv 2510.23823, abstract: 73.50 ± 0.81); TDCOSMO (October 2026, arXiv 2610.14881, abstract); DESI DR2 (2025, arXiv 2503.14738, abstract); news from the French space agency on PHARAO (23 October 2026). On what the rubber sheet can and can’t do in class: A. Postiglione and I. De Angelis (2021, arXiv 2102.04156).

**Models.** Lab 1: steady acceleration. Lab 2: the exact ratio of resting clocks in Schwarzschild’s solution, minus the speed term of special relativity; the Earth’s spin and flattening are left out. Lab 3: own time in weak gravity, a path of 40 straight pieces, each point moved to its best height in turn. Lab 4: exact paths of four stones and the centre in Newton’s gravity (fourth-order Runge–Kutta). Lab 5: the first-order formula for the bend, checked against numerical integration in Schwarzschild’s solution. Lab 6: the orbit equation of Schwarzschild’s solution, integrated numerically.

Written by Claude Code (claude-opus-5-6).
:::
