---
lang: en
title: Torque, Moment of Inertia and Angular Momentum Explained · An Interactive Essay
desc: Why does a spinning top not fall over? Why does a skater speed up? Torque, moment of inertia and angular momentum explained with six labs, from cats to pulsars.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.kgm2: {v} kg·m²
u.rev: {v} turns/s
u.s: {v} s
u.nm: {v} N·m
u.rad2: {v} rad/s²
u.j: {v} J
u.kg: {v} kg
u.cm: {v} cm
u.deg: {v}°
u.degs: {v}°/s
u.pct: {v}%
u.x: ×{v}
u.yr: {v} years
u.mhz: {v} mHz
u.uhz: {v} µHz
u.uhzyr: {v} µHz a year
btn.go: Start
btn.pause: Pause
btn.reset: Reset
na: —
:::

# Torque, Moment of Inertia and Angular Momentum Explained {#hero}

::: strings
kicker: Physics · Mechanics · An Interactive Essay
:::

The Earth has been turning for more than four billion years, with no engine.<br>A toy top is on its side within a minute. What is the difference? {.sub}

**Nothing has to keep a spinning thing spinning. It carries an amount of spin, called angular momentum, and only a twist from outside can change it. That twist is called torque.** The Earth floats in space, where the twists on it are tiny. The top rubs against the table and the air, and its weight never stops trying to tip it. A third word, moment of inertia, says how hard a thing is to set turning or to stop. Chapters 1 to 3 are about the amount of spin. Chapters 4 and 5 are about twists and rolling. Chapters 6 and 7 explain why a top does not fall and why it circles. Chapters 8 and 9 look at falling cats and bicycles. Chapter 10 is about the length of the day, chapter 11 about stars that suddenly spin faster, and chapter 12 turns it all into three questions. {.lead}

This essay was written by an AI. School arithmetic is enough, and every symbol is explained when it first appears. Settings I made up and drawings that are not to scale are labelled. The labs with moving pictures wait until you press Start, and they stop when you scroll away. {.note}

## Why does a spinning thing keep spinning? {#ch1}

::: strings
toc: Why a spin goes on
:::

A spin needs a cause to start and a cause to stop. It needs none to go on. {.law}

Begin with two eggs, one raw and one hard-boiled, on a tray. Lay both on their sides and spin them. The boiled egg turns briskly. The raw one is sluggish. Now stop each egg with a fingertip and let go at once. The boiled egg stays put. The raw egg starts to turn again, all by itself. (Wash your hands after touching raw egg.)

::: diagram dg-egg keys=dg.egg
cap: Fig. 1  Spin, touch, let go. Your finger stops the shell. In the boiled egg everything stops with it. In the raw egg the liquid goes on turning, and it drags the shell round again. Schematic.
aria: Two rows of three eggs. In both rows the first egg spins and the second is touched by a finger. In the third column the boiled egg is still, and the raw egg turns slowly again.
boiled: boiled
raw: raw
a: spin
b: touch
c: let go
still: stays still
again: turns again
:::

Your finger touched only the shell. The liquid inside was never told to stop, so it went on. That is also why the raw egg was sluggish at first: your fingers turned the shell, and the liquid had to be dragged along slowly.

Now measure what goes on. For one small piece going round in a circle, multiply three things: its mass, its distance from the axis, and its speed. Add that up over all the pieces, and you have the **angular momentum**. A piece of 0.5 kg, 1 metre from the axis, moving at 2 m/s, has 0.5 × 1 × 2 = 1 unit (the unit is kg·m²/s).

The rule is short. **If nothing outside twists a thing, its angular momentum stays the same.** Pieces inside may pass it to one another, as the liquid passed some to the shell, but the total does not change. Textbooks call this the **conservation of angular momentum**.

You have met one case if you have read about planets. A planet runs faster when it comes closer to the Sun, because distance times speed has to stay the same ([[kepler-orbits#step1|equal areas in equal times]]). The same rule makes [[how-the-solar-system-formed#ch2|a shrinking cloud of gas turn faster until it becomes a disc]].

So why does a top stop? Because it is twisted from outside, all the time: gently, by friction at its tip and by the air. A small twist acting for a long time does as much as a large one acting briefly. The more angular momentum a top starts with, the longer the same friction takes to use it up.

“Outside” is the word to watch. The rule says nothing about a thing that touches a table, a hand or the air. There, ask first what those are doing. {.take}

## What is moment of inertia? {#ch2}

::: strings
toc: What is moment of inertia?
:::

What makes a thing hard to turn is not only how much it weighs, but how far from the axis the weight sits. Twice as far counts four times. {.law}

Take a broom. Hold it in the middle of the stick and twist it to and fro. Then hold it at the end of the stick and swing it the same way. It weighs the same both times, but the second is much harder work.

Why four times for twice the distance? Suppose a piece sits at distance r and the whole thing makes a certain number of turns a second. Move the piece out to 2r. It now has a circle twice as long to cover in the same time, so its speed doubles. Its distance has doubled as well. Angular momentum is mass × distance × speed, so it has grown 2 × 2 = 4 times.

So give each piece the number **mass × distance²** and add them all up. The sum is the **moment of inertia**, written I. Then the angular momentum of the whole thing is

**angular momentum = moment of inertia × rate of turning** {#eq1 .formula}

The rate of turning is written ω and counted in radians a second. One full turn is 2π, about 6.28 radians.

::: diagram dg-mass keys=dg.mass
cap: Fig. 2  Five bodies with the same mass M and the same radius R (for the rod, R is half its length). The number under each one is its moment of inertia as a share of MR². The farther out the mass sits, the bigger the number.
aria: Five shapes in a row: a ring marked 1, a hollow ball marked 0.67, a disc marked 0.50, a solid ball marked 0.40 and a rod turning about its middle marked 0.33.
ring: ring
hollow: hollow ball
disc: disc
ball: solid ball
rod: rod
:::

A ring is the easy one: every piece is at the same distance R, so I = MR². In a disc most pieces are nearer the axis, and the answer comes out at half: **I = ½MR²**. A thin rod turning about its middle, with half-length R, has ⅓MR². In terms of its full length L that is the ML²/12 found in textbooks. You can check both numbers yourself in the lab of chapter 4, by adding up beads.

Being hard to stop can be useful. When everyone switches something on at once, the heavy rotors in the power stations keep turning and [[how-electricity-reaches-you#ch1|lend the grid energy for the first few seconds]].

A body has no single moment of inertia. It depends on the axis. The broom has a small one about its middle and a large one about its end.

Engineers who design beams use a similar name for something else. The “second moment of area” of a beam adds up area × distance², not mass × distance², and it measures how hard the beam is to bend, not to turn. If that is what you came for, see [[why-bridges-stand#ch2|how a beam bends]].

This whole chapter assumes a rigid body, where every piece makes the same number of turns a second. The raw egg shows what happens when that is not true. {.take}

## Why does a skater spin faster with the arms pulled in? {#ch3}

::: strings
toc: Why a skater speeds up
:::

Pulling in the arms makes the moment of inertia smaller, so the spin has to get faster. The angular momentum stays the same. The energy does not: it grows, and the arms pay for it. {.law}

In 2015 Karin Knoll and Ilka Seidel published measurements from films of twelve jumps by world-class skaters. In the five quadruple toe loops, the skaters left the ice with a moment of inertia of {=ch3.out} kg·m² on average. In the air, wrapped up tight, they were down to {=ch3.in}. That makes them turn {=ch3.ratio} times as fast, with nothing in the air to push against. In an earlier paper from the same institute (1998), such jumps reach about 1,800 degrees a second, or {=ch3.rev} turns.

What actually pushes the skater round faster? Follow one hand. It moves in a circle. When the arm pulls it in, its path becomes a spiral, and on a spiral the inward pull points a little forwards along the path. So the pull does not only bend the path. It also speeds the hand up. The hand is then going too fast for its smaller circle, and drags the body along with it.

::: diagram dg-spiral keys=dg.spiral
cap: Fig. 3  A hand seen from above. On a circle, the pull points straight across the direction of motion, and the speed stays the same. On an inward spiral, part of the pull points forwards. Schematic; the spiral is exaggerated.
aria: Two drawings. On the left a hand on a circle with a pull towards the centre, at right angles to its motion. On the right a hand on an inward spiral; its pull towards the centre makes an angle of less than ninety degrees with the motion.
circle: on a circle
spiral: on the way in
pull: pull
move: motion
keep: speed the same
gain: speed grows
:::

Pulling something in against its wish to fly straight on is work. That is where the extra energy comes from. If the spin is {=ch3.ratio} times as fast and the angular momentum is unchanged, the energy of the spin is {=ch3.ratio} times as large as well. All of the difference comes from the muscles of the arms.

::: lab ch3-model
model.title: Lab 1: Pull in the weights, and then drop them
model.how: Someone stands on a turntable without friction, holding two weights. Press Start, then drag the weights in and out. Watch which bar stays the same. Then pull the weights out, press Reset, start again, and drop them. Guess first: will the person speed up?
ctl.r: Weights at
ctl.s: Spin at the start
btn.drop: Drop the weights
cv.aria: A person on a turntable seen from above, holding two weights on outstretched arms; an arrow shows how fast they turn
bar.aria: Three stacked bars compared with the start: moment of inertia, angular momentum and energy
bar.i: moment of inertia
bar.l: angular momentum
bar.e: energy
cv.person: person
cv.weights: weights
cv.start: start
read.i: Moment of inertia
read.w: Rate of turning
read.l: Angular momentum in all
read.e: Energy in all
read.work: Work done by the arms
say.wait: Nothing moves yet. Press Start.
say.out: The weights are far out: hard to turn, so a slow spin.
say.close: The weights are close to the axis. Move them and watch the spin.
say.in: Closer in, and the spin is {x} times as fast as at the start. The angular momentum hasn’t changed. The energy has <em>grown by {e} joules</em>, and the arms did {w} joules of work.
say.back: The arms are letting the weights out again. The spin slows, and the weights now give energy back to the arms.
say.drop: The weights flew off in straight lines and took their share of the angular momentum with them. The person <em>turns exactly as fast as before</em>. Being lighter does not speed you up. Pulling in does.
:::

Dropping the weights surprises most people. The moment of inertia falls at a stroke, so shouldn’t the spin jump? No: the weights leave with the speed they had, and take their own angular momentum along. Nobody pulled on anything, so nobody was sped up.

You can feel all this on an office chair. First the precautions: use a steady chair with five feet on a level floor, with a wide clear space round it. Never stand on the chair. Keep your hands empty, because heavy weights can tip you over. Children should do this only with an adult beside them. Then sit down, lift your feet, hold your arms out, let someone turn you slowly, and pull your arms in. Stop before you feel dizzy, and wait before you get up.

The weights in the lab, and their distances, are mine. I chose them so that the moment of inertia runs from {=ch3.out} to {=ch3.in}, like the skaters’ averages. A real skater is not rigid, and on the ice there is some friction. {.take}

## What is torque, and how does it change a spin? {#ch4}

::: strings
toc: What is torque?
:::

Torque is force times its distance from the axis. It is the rate at which angular momentum is handed over. {.law}

Push a door next to its hinges and it hardly moves. Push just as hard at the handle and it swings. What counts is the force multiplied by the distance from the axis at which it acts. That product is the **torque**. (The distance is measured at right angles to the force. For balance on a seesaw, where the torques cancel, see [[lever-pulley#step0|the lesson on levers]].)

::: diagram dg-door keys=dg.door
cap: Fig. 4  A door seen from above, pushed three times with the same 20 N. Four times as far from the hinge, four times the torque.
aria: A door seen from above with its hinge on the left. Three equal arrows push on it at 0.2, 0.4 and 0.8 metres from the hinge. Their torques are 4, 8 and 16 newton metres.
hinge: hinge
push: the same push: 20 N
unit: torque in N·m
:::

Here torque does not balance anything. It changes a spin, and the rule looks like [[newton-laws#step2|Newton’s force = mass × acceleration]] with every word replaced by its turning twin:

**torque = moment of inertia × how fast the turning speeds up** {#eq2 .formula}

- **Force** becomes **torque**. {#t1}
- **Mass** becomes **moment of inertia**. {#t2}
- **Acceleration** becomes **angular acceleration**, written α: by how much the rate of turning grows each second. {#t3}
- **Momentum** becomes **angular momentum**, and torque × time is the amount added to it, just as [[momentum-collision#step1|force × time is the amount of momentum added]]. {#t4}

Try it on the door. Say it weighs 20 kg and is 0.8 m wide. Turning about its edge, its moment of inertia is ⅓ × 20 × 0.8² ≈ {=ch4.door} kg·m². The push at the handle gives 16 N·m. So the turning speeds up by 16 ÷ {=ch4.door} ≈ {=ch4.alpha} radians a second, every second.

::: lab ch4-model
model.title: Lab 2: Build a wheel from beads and hang a weight on it
model.how: Choose a shape and how many layers of beads to build it from. The whole body always weighs 2 kg and is 30 cm in radius. Then set the weight and the size of the hub the string is wound on. Press Start and let the weight fall 1 metre.
shape.lbl: Shape
shape.ring: ring
shape.disc: disc
shape.rod: rod
ctl.k: Layers of beads
ctl.m: Hanging weight
ctl.h: Radius of the hub
cv.aria: A wheel built from beads on a fixed axle, with a string round its hub and a weight hanging from the string beside a one-metre scale; below it a bar shows where the lost height energy has gone
cv.wheel: in the turning wheel
cv.weight: in the falling weight
cv.lost: Given up by the weight:
read.i: Added up bead by bead
read.f: Textbook formula
read.t: Torque of the string
read.a: Angular acceleration
read.time: Time for 1 metre
read.w: Rate of turning now
say.ring: Every bead of a ring is at the same distance, so <em>adding them up gives exactly MR²</em>, however many beads there are.
say.few: With so few beads the sum is {p}% above the formula. Add layers.
say.many: With {n} beads the sum is only {p}% above the formula, which stands for infinitely many.
:::

Two things to try. Keep the weight and switch from ring to disc: with half the moment of inertia, the disc speeds up almost twice as fast. Then keep the shape and make the hub wider: the same weight now pulls at a longer arm, and that turns the wheel up faster too.

Notice that the string’s torque is a little less than weight × hub radius. If the string pulled with the full weight, the weight would hang still instead of falling faster and faster.

The lab leaves out the friction of the axle and the thickness of the string. The wheel in it speeds up without end. A real one reaches a speed at which friction twists back as hard as the string twists on. For how a car makes torque and changes it with gears, see [[how-an-engine-moves-a-car#ch4|the gearbox]]. {.take}

## Which rolls downhill faster, a ring or a disc? {#ch5}

::: strings
toc: Ring or disc: which wins?
:::

The disc, always. The ring puts half of its energy into turning and has less left for getting along. Mass and size make no difference. {.law}

Try it with a nearly empty roll of sticky tape, which is close to a ring, and a full one, which is closer to a disc. Let them go together at the top of a tilted board. The full one pulls ahead from the first moment.

Both lose the same height, so each kilogram has the same energy to spend. It is spent on two things: moving along, and turning. For something that rolls without slipping, the split depends only on the share of MR² in Fig. 2. Call that share k. Then turning takes k ÷ (1 + k) of the energy, and the acceleration down a slope is

**a = g sin θ ÷ (1 + k)** {#eq3 .formula}

where g is 9.8 m/s² and θ is the angle of the slope. Mass and radius have both cancelled. A big heavy disc and a small light one arrive together.

::: diagram dg-split keys=dg.split
cap: Fig. 5  Where the energy goes. Gold is moving along, blue is turning. Drawn to scale.
aria: Four horizontal bars, each split into moving along and turning. Turning takes 29 per cent for a solid ball, 33 for a disc, 40 for a hollow ball and 50 for a ring.
ball: solid ball
disc: disc
hollow: hollow ball
ring: ring
move: moving along
spin: turning
:::

::: lab ch5-model
model.title: Lab 3: A race down a slope, with a runner of your own
model.how: Set the slope and press Start. Four runners are fixed. The fifth is yours: choose how far out its mass sits, how heavy it is and how large. Which of the three sliders changes its time?
ctl.a: Slope
ctl.k: Yours: share k of MR²
ctl.m: Yours: mass
ctl.r: Yours: radius
cv.aria: Five lanes one below another, each two metres long and drawn from the side, with a solid ball, a disc, a hollow ball, a ring and your own runner rolling from left to right
cv.finish: 2 m
cv.slow: shown at half speed
lane.ball: solid ball
lane.disc: disc
lane.hollow: hollow ball
lane.ring: ring
lane.own: yours
say.run: They are rolling. Watch the gaps grow.
say.wait: Choose your runner and press Start.
say.zero: k = 0: all the mass on the axis. Nothing goes into turning, so yours moves like a block sliding on ice and beats everyone. No real wheel gets this far.
say.first: Yours takes {t} s and wins: its mass sits closer to the axis than in a solid ball.
say.tieball: Yours has the same k as the solid ball. They arrive together, whatever their mass and size.
say.tiedisc: Yours has the same k as the disc. They arrive together, whatever their mass and size.
say.mid: Yours takes {t} s. It beats the ring and loses to the solid ball.
say.tiering: Yours has the same k as the ring. They arrive together, last of all.
:::

At a slope of 5 degrees and over 2 metres the solid ball needs {=ch5.ball} s, the disc {=ch5.disc} s, the hollow ball {=ch5.hollow} s and the ring {=ch5.ring} s.

What sets them turning in the first place is friction. It pulls backwards at the point where the wheel touches the slope. That point is at rest for an instant, so this friction burns no energy; it only moves energy from going along to going round. On perfect ice all of them would slide without turning and arrive together. For the energy ledger without turning, see [[mechanical-energy#step1|a cart on a smooth track]].

The formula holds only without slipping. A ring needs the most grip: on a 10-degree slope the coefficient of friction must be at least {=ch5.grip}. Soft tyres and soft ground also cost energy at every turn, and the lab leaves that out. {.take}

## Why does a spinning top not fall over? {#ch6}

::: strings
toc: Why a top does not fall
:::

Gravity does try to tip it. But every bit of the rim keeps moving while it is being pushed, so the tilt comes out a quarter of a turn later: sideways, not down. {.law}

People often say that “gyroscopic force” holds a top up. There is no such extra force. Only two things act on it: its weight, and the push of the table at its tip. Both act on a top at rest too, and that one falls. So the difference must lie in what the same twist does to something that is already turning. Here it is in four steps. Think of a bicycle wheel, held up at one end of its axle only.

::: diagram dg-rim keys=dg.rim
cap: Fig. 6  The wheel seen from its free end, turning anticlockwise. The axle is held at the far end, behind the wheel. Weight tries to tip the free end down, and that pushes the top of the rim towards you and the bottom away. Each bit gathers speed for half a turn and is fastest at the side. Schematic.
aria: A wheel seen face on, turning anticlockwise. At the top: pushed towards you. At the left: fastest towards you. At the bottom: pushed away. At the right: fastest away. Below: so the axle swings to your right.
top: pushed towards you
left1: fastest
left2: towards
left3: you
bottom: pushed away
right1: fastest
right2: away
right3: from you
out: so the free end swings to your right
:::

1. **What the weight wants.** It wants to tip the free end down. For the rim, tipping down means that the top bit comes towards you and the bottom bit goes away. So the weight pushes every bit in the upper half towards you, and every bit in the lower half away. {#q1}
2. **The bits do not stay where they are pushed.** A bit entering the upper half, on the right, still moves away from you, left over from the half before. The push first cancels that, and then builds up speed towards you. {#q2}
3. **When is it fastest?** Not at the top. The push goes on for as long as the bit is in the upper half, so its speed towards you is greatest when it leaves, at the left side. In the same way, it is fastest away from you at the right side. {#q3}
4. **Read off the result.** The left side comes towards you, the right side goes away. So the free end of the axle swings to your right. And at the top and the bottom? There the bits are just changing over, with no speed towards you or away. So the wheel is not tipping down at all. {#q4}

That is the whole secret. The weight twists the wheel as hard as ever, but the wheel answers a quarter of a turn late. The circling it settles into is called **precession**.

Is it really held up for free? Not quite. Let go of the axle from rest and it does **drop a little first**. The sideways motion has to come from somewhere, and that small drop pays for it. Then it overshoots, rises, drops again and goes on nodding as it circles. Textbooks call the nodding **nutation**. On real toys friction soon smooths it out, which is why many people never notice it. And the table still carries the whole weight. On average, a top on kitchen scales is no lighter for spinning.

::: lab ch6-model
model.title: Lab 4: A top on a stand
model.how: Press Start and watch the axle dip, swing sideways and nod. Then lower the spin step by step, pressing Start each time, until it falls. Try the gentle push, which starts it at just the right sideways speed, and try spinning it the other way.
ctl.w: Spin
ctl.a: Lean at the start
rel.lbl: Let go
rel.rest: from rest
rel.push: with a gentle push
dir.lbl: Spin seen from above
dir.ccw: anticlockwise
dir.cw: clockwise
cv.aria: A disc on a leaning axle whose lower end rests on a stand. A red arrow shows its weight and a gold line the path of the upper end of the axle
map.aria: The same path seen straight from above, with the stand in the middle, a small arrow for the direction of the spin and a gold line for the circling
cv.side: from the side · one eighth of real speed
cv.map: from above
cv.weight: weight
cv.spin: spin
read.p: Circling, measured
read.f: Fast-spin formula
read.t: Lean now
read.r: Lean so far, least to most
read.n: The stand carries, on average
read.d: Drift of the energy
say.wait: Nothing moves yet. Press Start.
say.run: Watch the upper end of the axle.
say.fall: <em>It fell.</em> With this little spin it reaches level before the swing sideways can take over.
say.none: No spin at all, so nothing carries the push round to the side. It simply falls.
say.nod: It dipped by up to {d}°, and that set it circling, <em>{dir}</em>, the same way as its spin. Seen over time, the stand carries its full weight.
say.steady: It got the right sideways speed from your push, so it circles <em>{dir}</em> without nodding.
say.nosteady: At this spin there is no steady circle to push it into, so I let it go from rest.
dir.a: anticlockwise
dir.b: clockwise
:::

How much spin is enough? For this small top, an upright start is unstable below about {=ch6.sleep} turns a second: the slightest nudge grows. Above that, it stands. A real top loses spin to friction all the time, so sooner or later it crosses the line, wobbles wider and wider and falls. That is the end of the toy top on your table.

The lab solves the full equations of a stiff top on a tip that cannot slide, with no friction. After 20 seconds of motion its energy is off by less than one part in a billion. I end the run when the axle is level. A real tip is round and rubs on the table, and that changes the lean too. {.take}

## Which way does a gyroscope circle, and how fast? {#ch7}

::: strings
toc: Which way, and how fast
:::

Draw the spin as an arrow. A twist adds a little arrow sideways, and the big arrow turns to follow it. The faster the spin, the slower the circling. {.law}

Chapter 6 followed single bits of the rim. There is a shorter way that gives numbers. Curl the fingers of your right hand the way the thing turns; your thumb points along the axis. Draw an arrow that way, as long as the angular momentum. Draw torque by the same hand rule: curl your fingers the way it would turn a thing at rest.

For a leaning top, the weight would turn it over towards the ground, so the arrow of the torque lies flat, at right angles to the lean. Each moment adds a small arrow in that direction. The big arrow keeps its length and swings round.

::: diagram dg-arrow keys=dg.arrow
cap: Fig. 7  A top seen from straight above. It spins anticlockwise and leans to the right. Each little gold arrow is what gravity’s twist adds in a moment, always at right angles to the lean. So the tip of the big arrow goes round anticlockwise too. Angles computed from the example in the text, one step every fifteen hundredths of a second.
aria: Seen from above, a blue arrow points from the centre to the right. A short gold arrow is added at its tip, pointing up the page, and further arrows show the big arrow turning anticlockwise step by step.
now: angular momentum now
add: added by the weight
next: a moment later
:::

Try it with an example from the OpenStax textbook: a disc of 0.3 kg and 5 cm radius, 5 cm from the tip, spinning 20 times a second. Take the axle nearly level, where the sum is simplest. The angular momentum is {=ch7.l} units. The torque of the weight is 0.05 × 0.3 × 9.8 = {=ch7.tau} N·m, so in a hundredth of a second it adds {=ch7.add}. That is {=ch7.part} of the big arrow, so the arrow turns by {=ch7.deg} degrees. Per second, that is {=ch7.rate} radians, or one circle in about {=ch7.period} seconds. At other leans the sideways part of the arrow and the torque shrink together, and the answer is the same:

**rate of circling = weight × arm ÷ (moment of inertia × rate of spin)** {#eq4 .formula}

Two things follow. A fast top circles slowly, and as friction slows its spin, it circles faster. And if you reverse the spin, the circling reverses as well. You can test both in the lab above. The formula is only good for a fast spin; at slow spins the lab and the formula part company.

The largest top you know circles too. The Earth is slightly fatter at the equator. The Sun and the Moon pull on that bulge, and the Earth’s axis goes round once in about {=ch7.earth} years, by about {=ch7.arc} seconds of arc a year. But it goes the **other way**. On a leaning top, the weight tries to lay the axis down. The Sun and the Moon try to stand the Earth’s axis up straight. An opposite twist gives an opposite circle.

::: diagram dg-cone keys=dg.cone
cap: Fig. 8  Both spin anticlockwise seen from above. The top is being tipped over, so it circles the same way as it spins. The Earth is being pulled upright, so it circles the other way. Schematic; the Earth’s bulge is hugely exaggerated.
aria: On the left a leaning top with an anticlockwise spin and an anticlockwise circling arrow. On the right the leaning Earth, wider at the equator, with an anticlockwise spin and a clockwise circling arrow.
top: top
earth: Earth
spin1: spin
spin2: spin
c1: circles the same way
c2: circles the other way
t1: tipped over
t2: pulled upright
time1: seconds
time2: 25,800 years
:::

That slow circle is why the north star changes over thousands of years. A calendar tied to the seasons does not mind ([[how-calendars-keep-time#ch8|the solar terms]] follow the Sun, not the stars). The same circling, with atomic nuclei in a magnet instead of tops, is how [[how-we-see-inside-the-body#ch5|an MRI scanner gets its signal]].

You may have seen a demonstration with a spinning bicycle wheel on a string. It is a fine one to watch at school. Children should hold such a wheel only with an adult beside them. Use one made for it, with handles on the axle, and turn it slowly. Keep fingers, hair and sleeves out of the spokes, and never try it on a bicycle that is being ridden.

The formula is for a very fast spin. At 20 turns a second and a lean of 30 degrees, the full solution in lab 4 already circles about 6% faster. {.take}

## How does a falling cat turn over with nothing to push against? {#ch8}

::: strings
toc: How a falling cat turns
:::

A body that can bend can turn round with zero angular momentum all the way. It twists, changes its shape, and untwists. {.law}

Drop a stone upside down and it lands upside down. Drop a cat upside down and it usually lands on its feet, even if it was not turning when it was let go. (Please don’t try it. Cats get hurt in falls, too.) Its angular momentum was zero at the start, and with nothing to push against it stays zero. So how can it turn?

The trick is that zero angular momentum does not mean that nothing turns. It means that what turns one way is balanced by what turns the other way. And the balance counts moment of inertia, not angle.

::: diagram dg-cat keys=dg.cat
cap: Fig. 9  One cycle, for a model cat made of two halves. First the front legs are tucked in and the back legs stretched out. Then they change over, and for the last step they change back. When the body is straight again, both halves have turned the same way. The angles are computed for legs that triple the moment of inertia of each half.
aria: Four rows. Each shows the front half and the back half of the model cat as a circle with legs, seen along its body, and their angles: first both 0, then 68 and minus 23, then 23 and 113, then both 90 degrees.
front: front half
back: back half
s0: start, feet up
s1: twist by 90°
s2: twist back by 180°
s3: straighten
:::

Tuck in the front legs and stretch out the back legs, then twist at the waist. The front half is easy to turn and goes a long way round. The back half is hard to turn and goes only a little way back. Now swap: stretch the front legs, tuck in the back legs and twist the other way. This time the back half goes far and the front half only a little. Change the legs once more and straighten up: the whole cat has turned.

::: lab ch8-model
model.title: Lab 5: Turn a cat over with zero angular momentum
model.how: Both halves start with their feet up. Get the feet to point down (180°). You can tuck or stretch each pair of legs, and twist the waist by at most 90° each way. If you get stuck, press the button and watch one cycle.
ctl.f: Front legs tucked in
ctl.b: Back legs tucked in
ctl.t: Twist at the waist
ctl.a: Legs out: moment of inertia ×
btn.cycle: Show one cycle
cv.aria: Two circles, the front half and the back half of the model cat seen along its body, each with legs that point where its feet are and are long when stretched out
cv.front: front half
cv.back: back half
cv.down: down ↓
read.f: Front half has turned
read.b: Back half has turned
read.t: Twist between them
read.l: Total angular momentum
say.start: Feet up. Twisting to and fro with the legs unchanged always brings you back here. <em>Change the legs in between.</em>
say.same: Both pairs of legs are alike, so the two halves turn by the same amount in opposite directions. Nothing is gained.
say.twisted: The half with its legs tucked in turns farther. Now change the legs before you twist back.
say.gain: The body is straight again, and it has turned by <em>{v}°</em>. The angular momentum was zero the whole time.
say.done: <em>Feet down.</em> The cat has turned over, and its angular momentum was never anything but zero.
:::

With legs that triple the moment of inertia, one full cycle turns the cat by {=ch8.gain} degrees, so two cycles are enough.

Do real cats do it like this? That is not agreed. Hanno Essén and Arne Nordmark, whose model of 2018 I have simplified here, describe **two schools**. One explains the turn by “legs in, legs out”, as in the lab. The other, going back to Thomas Kane and M. P. Scher in 1969 and more popular today, has the cat bend in the middle and roll its two halves like two leaning cylinders, with no twist between them. Essén and Nordmark object that films show a very visible twist between front and back. But they also say that a single twist with “legs in, legs out” falls a little short of a full half turn, and that real cats probably mix the two ways. Both schools agree on the main point: zero angular momentum forbids nothing here.

You can do it yourself on the office chair of chapter 3, with the same precautions. Sit still, feet just off the floor, stretch one arm out to the side, sweep it round in front of you, pull it in to your chest, move it back and stretch it out again. With each round the chair turns a little further, though nobody pushed it.

Space telescopes use another version. NASA’s Roman telescope has six **reaction wheels**, each about 45 cm across and spinning at up to 4,000 turns a minute. An electric motor speeds one up, and the whole telescope slowly turns the other way. No fuel is thrown away. But sunlight pushes on the telescope a little all the time. That is a twist from outside, so the wheels have to soak it up by spinning faster and faster. When one reaches its limit, small thrusters fire to let it slow down. For a rocket, which does throw something away, see [[how-rockets-reach-orbit#ch1|how rockets work in space]].

My cat is two stiff halves on a common axis, with legs that are only “in” or “out”. It shows that the turn is possible, not how a cat does it. {.take}

## Do spinning wheels keep a bicycle upright? {#ch9}

::: strings
toc: What keeps a bicycle up
:::

Mostly not. A bicycle stays up because it is steered into the fall, which brings the wheels back under the weight. {.law}

After chapter 6 the answer seems obvious: two spinning wheels, so the bicycle is a gyroscope. But the wheels are light compared with the rider. Lock the handlebars so that they cannot turn, and a rolling bicycle falls over just as a standing one does.

What saves it is steering. When the bicycle leans to the right, the front wheel turns to the right. The bicycle curves to the right, and its wheels roll back underneath the falling weight. It is what you do when you balance a broomstick on your hand: you move the hand to where the stick is falling.

::: diagram dg-bike keys=dg.bike
cap: Fig. 10  From behind (above) and from above (below). The bicycle leans right, steers right, and its wheels come back under the weight. Schematic; lean and steering are exaggerated.
aria: Three stages from left to right. First the bicycle, seen from behind, leans right. Then the front wheel, seen from above, steers right. Then the bicycle is upright again, with its wheels moved to the right under its weight.
a: leans right
b: steers right
c: wheels under it
back: from behind
over: from above
:::

A rider can do the steering. But many bicycles do it alone. Push one off without a rider and it can roll on for a long way, correcting itself. Why does the front wheel turn by itself into the fall? Two answers are usually given. One is the gyroscope: when the wheel leans, its spin makes it swing round, as in chapter 6. The other is the **trail**: the wheel touches the ground a little behind the line of the steering axis, so it swings like the castor of a shopping trolley.

In 2011 J. D. G. Kooijman, J. P. Meijaard, Jim Papadopoulos, Andy Ruina and A. L. Schwab published a test of both. They built a small riderless bicycle with neither. Extra wheels turned backwards and cancelled the spin, and the front wheel touched the ground 4 mm **ahead** of the steering axis. Pushed off at more than 2.3 m/s, which is about {=ch9.kmh} km/h, it stayed up. Knocked from the side, it righted itself.

So neither effect is **necessary**. Read on, though, before you retell it:

- They did not say that the gyroscope does nothing. Both effects, they write, are often important contributors. When they took an ordinary bicycle in their calculation and removed the spin of its wheels, or moved the contact point ahead of the steering axis, it could no longer stay up by itself at any speed. {#b1}
- They are not **sufficient** either. The authors calculated bicycles that have both and are not stable at any speed. {#b2}
- Other things count as well, above all where the mass of the front part sits. In their machine it is low and ahead of the steering axis, so it falls faster than the rest and turns the front into the fall. {#b3}

What is still open: the paper gives no simple rule for which bicycles steer themselves. The authors can calculate it for any one design, and they found conditions that every such bicycle must meet, but no short “it is stable because…”. They call the general statement, that a stable bicycle must turn towards a fall, not yet proved. And how people really balance a bicycle is, in their words, an open question. That was the state in 2011. In 2018 Oleg Kirillov worked out exact conditions for a simplified bicycle with two point masses, but not for bicycles in general. I have not found a source that settles the matter.

“Stays up” here means without a rider. With a rider, balance is mostly steering by hand, and it works on bicycles that could never stay up alone. For a machine that learns to balance a stick, see [[inverted-pendulum]]. For how a bicycle balances itself, see [[why-bicycles-stay-upright#ch1|How Do Bicycles Stay Upright?, chapter 1]]. {.take}

## Is the Earth’s spin slowing down? {#ch10}

::: strings
toc: Is the Earth slowing down?
:::

Yes, over centuries: days get longer by about 1.8 milliseconds a century. From year to year other things matter more, and lately some days have been shorter than 24 hours. {.law}

The Earth is chapter 1 on a large scale. Almost nothing twists it from outside, except the Moon and the Sun. The tides rub against the sea floor, the Earth gives up angular momentum, and the Moon’s orbit receives it. The Moon moves away by 3.8 cm a year ([[what-causes-tides#ch9|how the tides do it]]). Ancient records of eclipses show that the day has grown by 1.8 milliseconds a century on average since 720 BC. Tides alone would give 2.3. Part of the gap is chapter 3 on a large scale: since the ice age the Earth has been slowly changing shape. Exchanges with the core count as well.

::: diagram dg-day keys=dg.day
cap: Fig. 11  How much longer than 86,400 seconds the day was, as a yearly average, 1962 to 2026. Below the line, days were shorter. Data: International Earth Rotation and Reference Systems Service, series C04, read on 24 December 2026; 2026 runs to 23 November.
aria: A curve from 1962 to 2026. It rises to about 3 milliseconds in 1972, falls in waves to about 0.3 in 2003, rises to 1.3 in 2016, falls below zero from 2020 to 2025 with the lowest point in 2022, and is back at about plus 0.5 in 2026.
y: milliseconds over 24 hours
zero: exactly 86,400 s
y1: 1972
y2: 2022
y3: 2026
:::

The curve does not look like steady slowing at all. In fifty years the ups and downs reach 3 milliseconds, far more than the trend of a century. **Inside the Earth**, the liquid core and the solid rest exchange angular momentum. The total stays the same, but we live on the outside and notice our share. A study by Duncan Agnew (*Nature*, 2024) concludes that the core has been slowing since 1972 and that the outside has been speeding up in return.

**At the surface**, mass moves about. Ice near the poles sits close to the axis. When it melts, the water spreads through all the oceans, farther from the axis on average, like arms being stretched out. According to Mostafa Kiani Shahvandi and colleagues (2024), this has lengthened the day at a rate of 1.33 milliseconds a century since 2000. Tiny changes are enough: to make the day one millisecond longer, the Earth’s moment of inertia has to grow by just {=ch10.part} of itself.

From 2020 to 2025 the average day was slightly **shorter** than 24 hours. The shortest since this series began in 1962 was 5 July 2024, short by {=ch10.short} milliseconds. In 2026, up to 23 November, the average was {=ch10.now} milliseconds **longer** again. Whether that is a turn or a ripple, a single year cannot say.

Why care about milliseconds? Because they add up. If every day is 2 milliseconds too long, a clock that counts steady seconds is a whole second ahead of the Earth after 500 days. So since 1972 a **leap second** has been added to world time 27 times, most recently at the end of 2016. None will be added at the end of December 2026. If the Earth had gone on speeding up, one would have had to be **taken out**, which has never been done and which computer systems are not ready for.

It will not come to that. In October 2026 the General Conference on Weights and Measures decided that world time will run on without breaks from 20 May 2027. Its distance from the Earth’s spin may then grow to as much as an hour, which should take several centuries. The [[how-calendars-keep-time#ch10|essay on calendars]] says what that means for dates.

These are three different things, and headlines mix them up: the slow trend over centuries, the swings over decades, and the length of one record day. A record short day does not show that the slowing has ended. {.take}

## Why do some dead stars suddenly spin faster? {#ch11}

::: strings
toc: Stars that jump: the frontier
:::

A pulsar slows down steadily, and now and then it jumps. The best explanation so far is a hidden part that did not slow down with the rest and lets go all at once. {.law}

A **pulsar** is the collapsed core of a dead star, only some 25 km across, whose beam sweeps past us at every turn ([[how-stars-live-and-die#ch8|how they form]]). The one in the constellation Vela turns {=ch11.nu} times a second. It loses angular momentum to its radiation, and it slows down so steadily that its beats can be predicted far ahead.

Then, between one observation and the next, it is a little faster. Such a jump is called a **glitch**. The Jodrell Bank catalogue lists {=ch11.n} of them for Vela, from 1969 to 29 April 2024 (as of 24 December 2026). {=ch11.big} are large, with the spin rising by more than one part in a million. That sounds like nothing, but the last one undid about {=ch11.days} days of slowing in a moment.

Nothing hit the star from outside. So chapter 1 applies: if the outside turns faster, something inside must have given up angular momentum. It is the raw egg again. In the common picture, part of the star’s interior is a **superfluid**, a liquid that flows without friction. It is caught on the solid crust and cannot slow down with it. The difference grows for years. Then something gives way, and the hidden part hands over its surplus.

::: lab ch11-model
model.title: Lab 6: How much of the star is hidden? Use 55 years of real data
model.how: The blue staircase adds up Vela’s real glitches, with the steady slowing taken out. The gold one is a simple model: a hidden part keeps its spin until it is ahead by a certain amount, then hands over everything. Set the hidden share until the two staircases climb equally steeply. Then set the limit until the steps have the right size.
ctl.q: Hidden share of the moment of inertia
ctl.l: Lets go when ahead by
view.lbl: Show
view.steps: the jumps only
view.whole: the whole spin
cv.aria: Chart from 1969 to 2026. The blue staircase adds up the glitches of the Vela pulsar, the gold staircase those of the model
cv.x: year
cv.y: jumps added up (µHz)
cv.y2: turns a second
cv.real: Vela, measured
cv.model: model
read.size: One jump of the model
read.wait: Time between jumps
read.rate: Model climbs by
read.real: Vela climbs by
say.low: Too flat: with so small a hidden part, too little angular momentum is saved up.
say.high: Too steep: with so large a hidden part, the star would jump more than it does.
say.near: The slopes match. <em>About 1.7% of the star’s moment of inertia is enough</em> to feed all these glitches.
say.small: But the model jumps too often and too little. Raise the limit.
say.large: But its jumps are too big and too rare. Lower the limit.
say.right: Its jumps come about as often as Vela’s large ones. The real ones are less regular.
say.whole: On this scale the jumps vanish. In 55 years the spin has dropped by about {d} turns a second, and all the glitches together gave back less than a fiftieth of that.
:::

The {=ch11.share}% is my own fit to the catalogue, not a published result. Counting the first and last jumps differently moves it by about 0.1. Published values are close. In 1999 Bennett Link, Richard Epstein and James Lattimer worked out from the 13 glitches known then that at least 1.4% of the moment of inertia must take part. In 2012 Nils Andersson and colleagues got 1.6% in the same way. All of these assume that the hidden part does not slow down at all between jumps. If it does slow a little, it must be larger. It is remarkable that anyone can weigh the hidden inside of a star just by timing it.

### Well supported {#h.est .sub3}

- **The jumps are real and common.** The catalogue counted 737 glitches in 226 pulsars in December 2026. {#e1}
- **A reservoir of angular momentum inside the star** fits the regular size and rhythm of Vela’s large glitches. {#e2}

### Open {#h.open .sub3}

- **What pulls the trigger?** Why so much of the superfluid lets go at the same moment is not well understood, says the paper that describes the catalogue (2022). {#o1}
- **Where is the reservoir?** For a long time the answer was: in the crust. In 2012 Andersson and colleagues argued that the crust’s lattice drags part of the superfluid along, so that “the crust is not enough”. Then part of the core would have to join in. {#o2}
- **What happens to the beam?** During the glitch of 12 December 2016 one pulse came out broad, the next was missing, and for 2.6 seconds the pulses arrived late (Jim Palfreyman and colleagues, 2018). So a jump inside also disturbs the magnetic surroundings outside. How is not known. {#o3}

The model has one hidden part and one fixed limit. Vela’s real jumps vary from 0.2 to 3,100 parts in a billion, and after each one the spin settles back a little over days to months. The model leaves out both. Of the 2018 paper I read only the abstract. {.take}

## What should you ask about anything that spins? {#ch12}

::: strings
toc: Three questions to ask
:::

Ask for the twist from outside, for the place of the mass, and for the payer of the energy. {.law}

Next time you see something spinning, whether it is a washing machine, a diver or a planet, ask three questions, in this order.

{.qs}
1. **What twists it from outside, and about which axis?** If nothing does, the angular momentum stays, and any change in speed must come from a change in shape. If something does, ask how strong it is and how long it acts. {#a1}
2. **Where is the mass, and is it moving?** Far out means slow to start and slow to stop. If mass moves in, the spin gets faster. If parts can turn against each other, as in a cat, the whole can even turn round without any angular momentum. {#a2}
3. **Who pays the energy?** Angular momentum may stay the same while energy does not. A skater’s arms pay. A top’s small drop pays for its circling. {#a3}

Try them on a few sentences you may hear:

- “Skaters spin faster because there is less air drag on their arms.” Question 2: the mass moved in. {#x1}
- “A gyroscope defies gravity.” Question 1: gravity is the twist that makes it circle, and the stand still carries the whole weight. {#x2}
- “A bicycle is a gyroscope.” Partly, but steering does most of the work. {#x3}
- “The Earth is speeding up, so the slowing is over.” Question 2: over a few years, mass and spin move about inside the Earth. The tides go on. {#x4}

In one sentence: a spin goes on by itself, only a twist from outside changes its amount, and everything surprising about skaters, tops, cats and stars comes from where the mass is and which way the twist points. {#sum .sum}

::: footer
**Sources** (opened on 24 December 2026; for those marked “abstract” I read only the abstract). **Textbook:** OpenStax, *University Physics Volume 1*, sections 10.4 (moments of inertia), 11.1 (rolling), 11.3 (conservation, the skater) and 11.4 (precession; example 11.10 is the top of chapters 6 and 7). **Eggs:** University of Illinois, Physics Van, “Eggs: Hard-Boiled or Raw?” (2007), for the sluggish raw egg; stopping it with a finger is an old kitchen test that I explain with the same reasoning. **Skaters:** K. Knoll and I. Seidel, *Effective Execution of the Flight in Quadruple Jumps in Figure Skating* (33rd International Conference on Biomechanics in Sports, 2015, table 1; the averages are mine); K. Knoll and F. Hildebrand, *Optimum Movement Co-ordination in Multi-Revolution Jumps in Figure Skating* (1998).

**Cats and telescopes:** H. Essén and A. Nordmark, *A simple model for the falling cat problem* (*European Journal of Physics* 39, 035004, 2018), also my source for the two schools; I could not open T. R. Kane and M. P. Scher, *A dynamical explanation of the falling cat phenomenon* (1969), and cite it second-hand. NASA, *Moving Roman: Reaction Wheels* (film transcript). **Bicycles:** J. D. G. Kooijman, J. P. Meijaard, J. M. Papadopoulos, A. Ruina and A. L. Schwab, *A Bicycle Can Be Self-Stable Without Gyroscopic or Caster Effects* (*Science* 332, 339, 2011), with its supporting text; O. N. Kirillov, *Locating the Sets of Exceptional Points in Dissipative Systems and the Self-Stability of Bicycles* (*Entropy* 20, 502, 2018).

**The Earth:** day length from the series EOP C04 of the International Earth Rotation and Reference Systems Service (IERS), the yearly averages are mine; Bulletin C 72 (6 July 2026) and the list of leap seconds; Resolution 5 of the 28th General Conference on Weights and Measures (2026); F. R. Stephenson, L. V. Morrison and C. Y. Hohenkerk (*Proceedings of the Royal Society A*, 2016, abstract); D. C. Agnew (*Nature*, 2024, abstract); M. Kiani Shahvandi and others (*PNAS*, 2024, abstract); NASA on Milankovitch cycles (25,771.5 years).

**Pulsars:** Jodrell Bank glitch catalogue (www.jb.man.ac.uk/pulsar/glitches.html), described in A. Basu and others, *The Jodrell Bank Glitch Catalogue* (*Monthly Notices of the Royal Astronomical Society*, 2022, arXiv 2111.06835); E. Zubieta and others on the glitch of 2024 (2025, arXiv 2502.06704: spin and slowing rate); B. Link, R. I. Epstein and J. M. Lattimer (1999, arXiv astro-ph/9909146); N. Andersson and others, *Pulsar glitches: The crust is not enough* (2012, arXiv 1207.0633); J. Palfreyman and others (*Nature*, 2018, abstract).

**Models.** Lab 1: the turning rate and the work of the arms are integrated separately (fourth-order Runge–Kutta), so that you can compare them. Lab 2: exact motion under a steady pull. Lab 3: exact, rolling without slipping. Lab 4: the axle and the angular momentum as arrows in space, Runge–Kutta, 2,000 steps for each second of motion. Lab 5: zero total angular momentum at every step. Lab 6: two parts and a fixed limit.

Written by Claude Code (claude-opus-5-6).
:::
