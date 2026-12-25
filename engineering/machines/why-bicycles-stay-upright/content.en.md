---
lang: en
title: How Do Bicycles Stay Upright, and How Do Gears Work? · A hands-on essay
desc: A bicycle stays up by steering into each fall, and it is not only the gyroscope. Why riderless bikes balance, how gears save effort, and will the front brake flip you?
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.kmh: {v} km/h
u.deg: {v}°
u.dps: {v}°/s
u.ps: {v} /s
u.s: {v} s
u.m: {v} m
u.cm: {v} cm
u.pct: {v}%
u.teeth: {v} teeth
u.rpm: {v} rpm
u.n: {v} N
u.w: {v} W
u.g: {v} g
u.mps: {v} m/s
:::

# How Do Bicycles Stay Upright, and How Do Gears Work? {#hero}

::: strings
kicker: Engineering · Machines · A hands-on essay
:::

Stop, and it falls over. Roll, and it stands.<br>What is holding it up? {.sub}

**Steering is.** When a bicycle starts to fall to the right, the front wheel turns right, both wheels run back under the falling weight, and the bicycle comes upright again. Riders do this all the time, mostly without noticing, and at the right speed many bicycles do it with nobody touching the handlebars. The usual answer, “the wheels act like gyroscopes”, is only part of the story. Chapters 1 to 3 show how a bicycle balances itself. Chapter 4 explains why a right turn starts with a little steer to the left, Chapter 5 how fast is fast enough, and Chapter 6 what the rider does. Then come the forces: gears in Chapter 7, where your effort goes in Chapter 8, and braking in Chapter 9. Chapter 10 separates what is understood from what is not, and Chapter 11 asks what helps when you are learning to ride. {.lead}

This essay was written by an AI. The numbers in the models are worked out live by code on the page, and the text says which figures come from sources and which I chose. You need no special background. {.note}

## Why can a bicycle with no rider keep going? {#ch1}

::: strings
toc: Balancing with no rider
:::

Whichever way it falls, the front wheel turns that way by itself and carries the wheels back under the weight. At the right speed each correction is smaller than the last, and the bicycle settles. Once it slows down, the corrections come too late and it falls. {.law}

Stand a bicycle on level ground, let go, and it is down in a second or two. Run alongside the same bicycle in an empty yard, let go, and it will often carry on by itself for a while, wobbling a few times and then straightening up.

::: diagram dg-under keys=dg.under
cap: Figure 1. A bicycle moving forwards, seen from above. The gold dot is the centre of mass of bicycle and rider. The blue line joins the points where the two wheels touch the ground. The weight has drifted to the right, the front wheel turns right, and the blue line catches up underneath it. The drift is exaggerated; not to scale.
aria: Three stages from left to right. First the centre of mass is directly above the line between the wheels. Then it has drifted to the right of the line and the front wheel turns right. Finally the line has moved right and the centre of mass is above it again.
a: upright
b: falls right, steers right
c: wheels catch up
go: direction of travel
cg: centre of mass
:::

A bicycle has no third foot. Its two contact points make only a line, and as soon as the weight is no longer directly above that line, gravity pulls it farther over. The only rescue is to move the line back under the weight. A standing bicycle cannot do that, because wheels do not roll sideways. A moving one can. Once the front wheel turns, the bicycle follows a curve, and the wheels move across towards the side it is falling to.

This can be calculated. In 1897 Carvallo in France, and in 1899 Whipple in Britain, each wrote down equations of motion for a bicycle and found that it could balance itself. In 2007 four researchers checked more than a century of such derivations and published the 25 sizes and weights of a “benchmark bicycle” for everyone to compare against. That is the bicycle in the model below. Frame and rider together weigh 85 kilograms. The rider sits as rigidly as if welded to the frame and never touches the bars.

::: lab ch1-model
model.title: Give it a push and see if it falls
model.how: The bicycle is rolling straight ahead, and a push from the side starts it falling to the right. Look at 18 km/h first, then go down to 10, then up to 30. The upper chart shows the lean and the handlebar angle. The lower one shows whether a wobble grows or shrinks at each speed. Last, switch to “Coasting”, where the bicycle loses 0.36 km/h every second (my own figure). A lean of 20° counts as a fall, and the model stops there.
way.lbl: Speed
way.hold: Held steady
way.coast: Coasting, slowing down
ctl.v: Speed at the start
ctl.p: Strength of the push (how fast it starts to fall)
cv.aria1: Time runs across and angle runs up. The gold line is the lean of the bicycle and the blue line is the handlebar angle. The two swing to the same side
cv.aria2: Speed runs across and the growth of an error per second runs up. The curve is above zero at low speed, below zero over a middle stretch and slightly above zero at higher speed. The stretch where the bicycle balances itself is shaded green
cv.x: time (s)
cv.y: angle (°, right is +)
cv.x2: speed (km/h)
cv.y2: growth per second (− shrinks)
cv.lean: lean
cv.steer: handlebars
cv.ok: self-stable
cv.fell: fell
read.rate: Growth rate of the error (at the start)
read.peak: Largest lean
read.head: Change of direction
read.end: Result
fellat: fell at {v} s
up: did not fall
say.topple: Too slow. The front wheel does not turn enough, and the bicycle <em>simply goes over to one side</em> after {t} seconds.
say.over: Too slow. The front wheel did turn, but <em>it went too far</em>. The bicycle swung over to the other side and fell after {t} seconds.
say.weave: It does correct itself, but overshoots every time. <em>The wobble grows</em>, and it falls after {t} seconds.
say.growing: It is wobbling, and <em>the wobble is growing</em>. It has not fallen within 10 seconds, but given longer it will.
say.edge: Right on the border: an error <em>neither clearly grows nor clearly shrinks</em>.
say.settle: The wobble <em>dies out by itself</em>, with nobody touching the bars. But the bicycle does not go back to its old direction.
say.capsize: No wobble. It just <em>leans over more and more, very slowly</em>, doubling about every {d} seconds. A hand on the bars would easily correct it.
say.coastfell: It kept slowing down. After {t} seconds, at {v} km/h, <em>it fell</em>.
say.coaston: After 40 seconds of slowing down, <em>it has not fallen yet</em>. It will, once it is slow enough.
:::

The benchmark bicycle balances itself from {=ch1.vw} to {=ch1.vc} km/h, or {=ch1.mw} to {=ch1.mc} metres per second. Other bicycles have other numbers but a similar pattern: too slow and they fall, and over some range of speeds they can steady themselves. Pushing a real one goes the same way. At first it steadies itself. Friction slows it down, it drops out of that range, and it falls.

As the wheels move across, the bicycle turns a little too. So after a push it runs straight again but in a new direction, {=ch1.head} degrees off with the settings the model starts with. It takes care of staying up, not of where it is going.

And where does the energy of the wobble go? The paper has the answer. It is not lost to friction but turns into forward speed. In its example at about 17 km/h, once the wobble had died out the bicycle was moving about 2 centimetres per second faster.

The model is accurate only while lean and steering angles are small, and its tyres neither slip nor deform. Experiments on real bicycles, from 2008 onwards, agree well with the equations between 3 and 6 metres per second (I read this in a review from 2013). “Coasting” treats the speed as changing slowly, which is an approximation. {.take}

## Do bikes stay up because of the gyroscopic effect? {#ch2}

::: strings
toc: Is it the gyroscopic effect?
:::

Not only that. On an ordinary bicycle the spinning wheels do help. But people have built one with no gyroscopic effect that still balances itself, so the effect is useful, not necessary. {.law}

Hold a fast-spinning wheel by its axle and try to tilt it, and it twists in a different direction. That is the gyroscopic effect. On a bicycle falling to the right, it makes the spinning front wheel turn right, which is just what Chapter 1 called for. Why a spinning thing behaves like this is explained in [[why-things-keep-spinning#ch6|why a spinning top does not fall over]]. Here the question is only how much it matters to a bicycle.

The direct way to find out is to take it away. In a model you can: let the wheels roll as usual, but give their spin no effect.

::: lab ch2-model
model.title: Take away the gyroscope, then the trail
model.how: First bring the effect of wheel spin down to 0% and see whether the green stretch survives. Put it back to 100% and pull the trail below 0 (Chapter 3 explains trail; for now, take it as one of the dimensions of the fork). Then move the weight of the bars and fork backwards. Finally, switch to the experimental machine of 2011. The grey line is the original benchmark bicycle.
bike.lbl: Which bicycle
bike.std: Benchmark bicycle
bike.tms: Experimental machine, 2011
ctl.s: Effect of wheel spin
ctl.c: Trail
ctl.x: Front weight, distance ahead of the rear contact point
cv.aria: Speed runs across and the growth of an error per second runs up. The grey line is the benchmark bicycle and the gold line the present one. Speeds at which the gold line is below zero are shaded green, meaning that it balances itself
cv.x: speed (km/h)
cv.y: growth per second (− shrinks)
cv.std: benchmark
cv.ok: self-stable
read.range: Balances itself at
read.spin: Gyroscopic effect
read.trail: Trail
none: no speed
from: {a} km/h and up
range: {a} to {b} km/h
cancel: cancelled out
say.base: This is the benchmark bicycle. It balances itself between <em>{a} and {b} km/h</em>.
say.some: Changed like this, it balances itself between <em>{a} and {b} km/h</em>. Before, it was {a0} to {b0}.
say.open: Changed like this, it balances itself from <em>{a} km/h</em> upwards, over the whole of the chart (up to 36 km/h).
say.none: Changed like this, there is <em>no speed</em> up to 36 km/h at which it balances itself.
say.tms: Almost no gyroscopic effect, and the trail is negative. Yet it balances itself from <em>{a} km/h</em> upwards. Neither one is necessary.
:::

On the benchmark bicycle, removing the effect of spin wipes out the self-stable range, and so does a trail of minus 1 centimetre. It is tempting to conclude that a bicycle needs both.

People did conclude that. In 1910 the treatise on gyroscopes by Felix Klein and Arnold Sommerfeld, in a chapter written by Fritz Noether, held that without the gyroscopic effect there is no self-stability. In 1970 David Jones added a wheel turning backwards to the front of a bicycle. With nobody on it, it fell when he pushed it off. He could ride it himself, though with his hands off the bars only just. In his view trail mattered more.

But that only shows that **this** bicycle needs them. In 2011 J. D. G. Kooijman, J. P. Meijaard, Jim Papadopoulos, Andy Ruina and A. L. Schwab built a strange machine to test the idea. Its wheels are tiny, and above each sits another wheel turning the opposite way, which cancels the effect of spin. The front wheel touches the ground 4 millimetres **ahead** of the steering axis, so the trail is negative. With nobody on it, pushed faster than 2.3 metres per second (about {=ch2.tms} km/h), it balanced itself, and it recovered when it was struck from the side. No single person deserves the credit. By the paper’s own account the theory was mostly Papadopoulos’s, refined by Schwab. Kooijman and Schwab did most of the experiments, and Meijaard found an error in the calculations of the 1910 book.

::: diagram dg-tms keys=dg.tms
cap: Figure 2. A sketch of the 2011 machine, which looks more like a rack than a bicycle. The weight of the front part is low and far forward, so it falls faster than the rear part and turns the steering towards the fall. Not to scale.
aria: A long thin frame with a pair of small wheels at each end, the lower one on the ground and the upper one turning the other way. One weight at the front is low and forward, another further back is higher.
spin: wheels turning backwards
low: low, forward
high: higher
axis: steering axis
:::

What it relies on is where the weight sits. The weight of the front part is low and forward, and by itself it would fall faster than the rear part, just as a short stick falls faster than a long one. With the two joined together, the front pulls the steering round towards the side the bicycle is falling to.

So it takes three sentences to say it properly:

- **Not necessary.** A machine with neither gyroscopic effect nor trail can balance itself. {#g1}
- **Not sufficient.** The paper also calculates a bicycle that has both and is unstable at every speed. Move the front weight in the model above back to 0.7 metres and you have it. {#g2}
- **But useful.** On an ordinary bicycle these things work together. According to the paper, almost any self-stable bicycle can be made unstable by badly adjusting just one of three: the trail, the effect of spin or the position of the front weight. {#g3}

On a real bicycle you cannot change just one number. Cancelling the spin takes extra wheels, which add weight, and moving the fork shifts other dimensions. The model changes that number and leaves the rest alone. The three changes to the benchmark described here agree with the 2011 paper; other slider positions are my own calculations and have not been tested in an experiment. The 2011 machine uses the values printed in the paper. Its authors also warn that small hard wheels on a gym floor are far from the single contact point of the model, so the close match between experiment and calculation “could be partly fortuitous”. {.take}

## Why is a bicycle’s front fork tilted? {#ch3}

::: strings
toc: Why the fork is tilted
:::

The tilted fork makes the front wheel touch the ground behind the steering axis. That distance is called trail. When the bicycle leans, the push of the ground helps to turn the wheel towards the fall. {.law}

Stand beside a bicycle, hold it by the saddle only, and tip it gently to the right. The handlebars turn right by themselves. The bicycle is not moving and the wheels are not spinning, so there is no gyroscopic effect here. What turns them is the push of the ground and the weight of the front part itself.

::: diagram dg-trail keys=dg.trail
cap: Figure 3. A front wheel and fork. The dashed line is the steering axis, about which bars and fork turn. It slopes forward and meets the ground ahead of the point where the wheel touches. The distance between the two is the trail. The angle and the bend of the fork are exaggerated; not to scale.
aria: A front wheel with a fork sloping up to the handlebars. A dashed line along the steering axis runs down to the ground and meets it ahead of the wheel’s contact point. The distance between the two points is marked as trail.
axis: steering axis
trail: trail
touch: wheel touches
go: direction of travel
:::

The small wheels of a shopping trolley have this distance too. Each wheel drags behind its pivot, so it swings round to follow wherever the trolley goes. A bicycle’s front wheel also trails a little behind its steering axis, usually 2 to 10 centimetres on modern bicycles. When the bicycle leans right, part of the ground’s push on the wheel turns it to the right.

Two things are often mixed up:

- **The forward bend of a fork does not add trail. It does the opposite.** The bend moves the wheel forward, which makes the trail smaller. It stays positive because the whole steering axis is tilted. {#t1}
- **The tilt is not necessary either.** The 2011 paper calculates bicycles with the axis tilted the other way, and even with rear-wheel steering, that balance themselves, provided the other dimensions suit. {#t2}

Nor is more trail always better. Raise it from 8 to 12 centimetres in the model of Chapter 2, and the self-stable range moves from {=ch3.r8} to {=ch3.r12} km/h. The bicycle becomes steadier at high speed and more likely to fall at low speed.

This push of the ground is only one term in the equations. The 2011 paper warns that it cannot, by itself, predict how a falling bicycle will steer. The figure of 2 to 10 centimetres comes from the same paper. How trail affects the feel of a bicycle to its rider is a different question, which Chapter 10 returns to. {.take}

## What is countersteering, and why steer left to turn right? {#ch4}

::: strings
toc: Steer left to turn right
:::

In a turn, a bicycle has to lean inwards. To lean it to the right, the wheels must first move out a little to the left. So a right turn begins with a tiny left one. {.law}

Someone standing still who wants to dash to the right first pushes off to the left with a foot, and only then does the body tip right. Cycling is the same, except that the wheels do the pushing off.

Turning takes a force towards the inside of the bend ([[projectile-circular#step3|why steady circular motion is still acceleration]]). It comes from the grip between tyre and road, at the very bottom. If the bicycle is upright, that force drags the wheels inwards from underneath, and the rider topples outwards. So you have to lean in first, until gravity’s pull towards the inside exactly cancels it. How far depends only on your speed and the radius of the bend:

**tan(lean angle) = speed² ÷ (gravity × radius)**

At 25 km/h on a bend with a radius of 25 metres, the lean is {=ch4.lean} degrees, however heavy you and the bicycle are.

::: diagram dg-counter keys=dg.counter
cap: Figure 4. The four steps of a right turn, seen from behind. The wheels move out to the left, so the body tips to the right. Then the front wheel turns right and the bicycle follows the bend. The movements are exaggerated; not to scale.
aria: Four small cyclists seen from behind, from left to right. The first is upright. In the second the wheels have moved left. The third leans to the right. The fourth keeps leaning, with an arrow pointing right.
a: straight on
b: wheels left
c: body tips right
d: turns right
:::

::: lab ch4-model
model.title: Turning right: left first, or straight to the right?
model.how: The starting choice is “Lean, then turn”. The bicycle is asked to lean over smoothly to the angle it needs, and the model works out where the wheels must go. See how far the path in the upper picture swings left at the start. Then pick “Bars right at once”, which turns the bars to their final position immediately and holds them there. The upper picture looks down from above, and sideways distances are stretched; read them off the scale.
way.lbl: How to turn
way.plan: Lean, then turn
way.straight: Bars right at once
ctl.v: Speed
ctl.R: Radius of the bend
ctl.T: Time taken to lean over
cv.aria1: The front wheel’s path from above. With lean, then turn, the path first bends slightly left and then right. With the bars turned right at once, it bends right from the start and soon breaks off where the bicycle falls
cv.aria2: Time runs across and angle runs up. The gold line is the lean and the blue line the handlebars. With lean, then turn, the blue line dips below zero before it rises
cv.x: forwards (m)
cv.y: to the right (cm)
cv.x2: time (s)
cv.y2: angle (°, right is +)
cv.lean: lean
cv.steer: handlebars
cv.fell: fell
read.lean: Lean needed
read.left: Front wheel’s farthest left
read.steer: Bars’ farthest left
read.grip: Grip needed (share of weight)
say.plan: The front wheel first <em>moved {w} cm to the left</em>, with the bars turned at most {s} degrees left. Only then did the bicycle tip to the right.
say.tiny: This bend is so gentle that the front wheel <em>moves left by less than half a centimetre</em>. The first movement is still to the left.
say.slip: The sum gives a lean of {l} degrees, and the tyres would need a sideways force of {g}% of the weight. <em>Many roads cannot give that much</em>, and the bicycle would slide first.
say.far: The sum gives a lean of {l} degrees, and the tyres would need a sideways force of {g}% of the weight. <em>No ordinary road gives that much</em>, and the bicycle would slide first.
say.fall: The wheels ran off to the right and the body stayed behind. The bicycle <em>fell to the left</em>, and after {t} seconds it was 45 degrees over.
say.nofall: The wheels are running off to the right and the body is staying behind. The bicycle <em>is falling to the left</em>, but the bend is so gentle that it is not down within 5 seconds.
:::

With the settings the model starts with, the front wheel moves only {=ch4.wrong} centimetres to the left, and the bars turn left by just {=ch4.steer} degrees. The physicist J. Fajans worked out a similar example in 2000. It came to less than 6 centimetres, with less than 1 newton of force on the bars, which is less than the weight of an apple. No wonder most people do not know that they do it.

It is not a new discovery. In 1869 the Scottish engineer Rankine wrote that a rider who wants to turn right first steers a little to the left. Nor do you have to use your hands. Shifting your hips can also tip the bicycle over first.

It also explains a real danger. If the front wheel is caught beside a tram rail running the same way, a grating or a kerb, it cannot move sideways. The body tips a little, and the bicycle has no way to get back under the weight.

This chapter is an explanation, not an exercise. Anyone who can ride already does it, and there is no need to do it on purpose on the road. If you are still learning, do not practise it separately. It comes along with balance. The model treats bicycle and rider as a single point 1.25 metres up (sizes from Fajans’s example), with tyres that do not slip, and does not work out the force on the bars. Calling it dangerous above 70 per cent of the weight is my own choice. On wet roads, sand or oil, far less grip is available. {.take}

## How fast does a bicycle have to go to stay upright? {#ch5}

::: strings
toc: How fast is fast enough
:::

No single number fits every bicycle. Too slow, and it falls within a wobble or two. In a middle range it can balance itself. Faster still, it falls to one side so slowly that a rider corrects it with almost no effort. {.law}

People learning to ride are often afraid to go fast, and the slower they go, the more they wobble. At a crawl, even skilled riders have to twist the bars to and fro.

::: diagram dg-zones keys=dg.zones
cap: Figure 5. What happens with nobody in control. Speed is drawn to scale, from 0 to 36 km/h. Top, the benchmark bicycle from the 2007 paper. Bottom, the experimental machine of 2011.
aria: Two horizontal bars. The top one is red from zero to about fifteen kilometres per hour, green from fifteen to twenty-two, and gold above that. The bottom one is red from zero to about eight and green all the way above.
std: benchmark bicycle
tms: experimental machine, 2011
no: falls quickly
ok: self-stable
slow: falls slowly
:::

Numbers show the difference. At 7 km/h, a small error on the benchmark bicycle doubles about every {=ch5.d2} seconds, not far from human reaction time. At 29 km/h it cannot balance itself either, but the error takes {=ch5.d8} seconds to double. So “go faster and it gets steadier” is right for a rider, but not because a bicycle balances itself better the faster it goes. Trains are the other way round: at low speed a wobble dies out, and [[how-trains-stay-on-track#ch5|above a certain speed it grows]].

Oddly, what makes the bicycle slowly fall over at high speed is the gyroscopic effect. The 2011 paper points out that real bicycles lose their self-stability at high speed because of the terms that come from the spinning wheels. The effect that helps at low speed gets in the way of the front wheel’s turn at high speed.

In mathematical terms, each speed has a few [[eigenvectors#step2|eigenvalues]], which decide whether an error is stretched or shrunk each second. The green range is where all of them shrink it. The lower chart in Chapter 1 plots the largest of them.

The numbers differ widely from bicycle to bicycle, and change with the rider and with what is in the basket. Other examples you can find online use other bicycles, so do not mix them with the {=ch1.vw} to {=ch1.vc} given here. None of these numbers is a safe riding speed. {.take}

## How do people balance on a bicycle? {#ch6}

::: strings
toc: What the rider does
:::

They feel the bicycle falling and steer a little that way, in many small movements every second. Balance comes mainly from the handlebars, not from throwing body weight about. {.law}

Balance a broom upright on your palm. You watch it, and whichever way it falls, your hand moves that way. Riding a bicycle uses the same method: measure the error, correct it, and measure again. This is called [[inverted-pendulum#step2|feedback]].

::: diagram dg-loop keys=dg.loop
cap: Figure 6. The loop that repeats all the time you ride. The correction always arrives a little late, so it has to be small and it has to be early.
aria: Four boxes in a ring joined by arrows. The bicycle tips a little, the rider senses it, the hands turn the bars, the wheels move under the weight, and it starts again.
a: bike tips a little
b: eyes, ears, hands sense it
c: hands turn the bars a bit
d: wheels move across
lag: 0.1 to 0.2 s late
:::

There is always a delay. A review from 2013 lists figures of around 0.12 to 0.15 seconds. At low speed, as we saw, an error doubles every {=ch5.d2} seconds, which leaves little to spare.

At low speed you also have to steer further. If the benchmark bicycle tips by 1 degree, just stopping it from going further takes {=ch6.s6} degrees of steering at 22 km/h, and {=ch6.s2} degrees at 7 km/h. That is why the bars swing about so much when you ride slowly.

Researchers who filmed people riding on a treadmill saw the same. Normally the riders kept their balance mainly by steering, and the upper body moved very little. At very low speed, the knees came out sideways to help.

So is a bicycle that balances itself easier to ride? **Not necessarily.** In 1988 the researcher Doyle reported on a bicycle specially altered so that it could not balance itself. People could still ride it, in the experiment even blindfolded (not something to copy). In the other direction, the 2013 review says that a link between self-stability and good handling has never been shown.

How the brain turns what it sees and feels into one movement is still without an agreed model. The delays and observations in this chapter come from the review; I did not read the original experiments. The 1-degree example only counts the steering needed to stop the fall, and coming upright again takes a little more. For how babies keep their balance in a body that keeps growing, see [[how-babies-learn-to-walk#ch5|How Do Babies Learn to Walk?, chapter 5]]. {.take}

## How do bike gears work? {#ch7}

::: strings
toc: How gears save effort
:::

Changing gear changes how far the bicycle travels for one turn of the pedals. A shorter distance makes each push lighter, but you need more turns. Gears save force, not work. {.law}

Shift to a low gear on a hill and your feet feel lighter at once, but your legs go round faster while the bicycle goes slower. A long ramp and a short flight of stairs differ in the same way. The height is the same, but on the ramp each step is easier and there are more of them.

::: diagram dg-gear keys=dg.gear
cap: Figure 7. A chain joins the front and rear sprockets. Whenever one tooth passes at the front, one tooth passes at the rear. Left, small front and large rear: one turn of the pedals gives less than one turn of the wheel. Right, large front and small rear: more than two turns. Sprocket sizes are in proportion to their teeth.
aria: On the left, a small front sprocket drives a large rear one. On the right, a large front sprocket drives a smaller rear one. Each pair is joined by a chain.
low: Low gear: 22 to 28
high: High gear: 38 to 18
lowr: {=ch7.low} m per turn
highr: {=ch7.dev} m per turn
f: front
r: rear
:::

The sum has one step. With 38 teeth at the front and 18 at the rear, one turn of the pedals turns the rear wheel 38 ÷ 18 = {=ch7.ratio} times. The wheel is about 2.1 metres round, so the bicycle travels {=ch7.dev} metres:

**distance per pedal turn = front teeth ÷ rear teeth × wheel circumference**

It is the same bargain as [[lever-pulley#step2|a lever that saves force and costs distance]]. When the bicycle goes a short way for each turn of your feet, the push is light. When it goes a long way, the push is heavy. Force times distance is the same on both sides, apart from what the chain loses. A car’s gearbox works on the same principle ([[how-an-engine-moves-a-car#ch4|why petrol cars need gears]]). Like legs, an engine works well only over a limited range of speeds. Unlike legs, it cannot start from zero.

::: lab ch7-model
model.title: Pick a gear for this hill
model.how: Start with the flat road as it is. Raise the slope to 6% and see what happens to the force on the pedals. Then make the front sprocket smaller and the rear one larger until the readings look comfortable. In the lower picture, the width of each rectangle is distance and its height is force, so its area is the work done in one turn of the pedals. You set the road speed yourself, so changing gear does not change the power needed.
ctl.a: Front sprocket
ctl.b: Rear sprocket
ctl.v: Road speed
ctl.q: Slope
cv.aria1: The front and rear sprockets joined by a chain, their sizes changing with the number of teeth
cv.aria2: Two rectangles. The blue one is as wide as the path of the foot in one turn and as high as the force on the pedal. The gold one is as wide as the distance the bicycle travels and as high as the resistance of road and air. Their areas are almost equal
cv.front: front: {v} teeth
cv.rear: rear: {v} teeth
cv.x: distance in one pedal turn (m)
cv.y: force (N)
cv.foot: foot
cv.road: bicycle
read.dev: Distance per pedal turn
read.rpm: Pedalling rate
read.force: Average force on the pedal
read.p: Power needed
say.ok: {r} turns a minute with an average force of {f} newtons. <em>Neither rushed nor heavy</em>.
say.spin: Your feet would have to turn <em>{r} times a minute</em>, too fast for most people. Try a higher gear.
say.slow: Your feet turn only <em>{r} times a minute</em>, with an average force of {f} newtons. In a lower gear each push would be lighter.
say.heavy: An average force of <em>{f} newtons</em>, as if a weight of {k} kilograms were pressing all the time. Try a lower gear.
:::

Take 38 to 18 up a 6% slope at 9 km/h, and your feet turn only {=ch7.hr} times a minute, with an average force of {=ch7.hf} newtons. Change to 22 to 28, and the force drops to {=ch7.lf} newtons while your feet turn {=ch7.lr} times. Both ways, the power needed is {=ch7.p} watts. Gears do not climb the hill for you. They only let your legs work at a pace and a force that suit them.

How much does the chain take? In tests at Johns Hopkins University in 1999, 98.6 per cent of the power got through in the best case and 81 per cent in the worst. Larger sprockets and a tighter chain lost less. In a clean laboratory, lubricant made no visible difference. That was a laboratory, not a muddy lane.

The model assumes a rider of 70 kilograms, 18.3 kilograms of bicycle and luggage, cranks 17 centimetres long, 2 per cent of the power lost in the chain and no wind. The pedal force is an average over a whole turn; a real push is strong in the middle and weak at the top and bottom. The limits for “comfortable” (50 to 100 turns a minute and no more than 200 newtons) are mine, and everybody differs. {.take}

## Where does your energy go when cycling? {#ch8}

::: strings
toc: Where your effort goes
:::

At a fair speed on the flat, most of it goes into pushing air aside. When you ride slowly, the tyres take a larger share. As soon as you climb, nearly all of it goes into lifting yourself. {.law}

Riding into the wind is as tiring as riding uphill, and tucked in behind someone else it is suddenly easy. You cannot see the air, but it is often the biggest bill.

Three things mainly hold you back. **Air:** its resistance grows with the square of the speed. Multiply by speed again, and the power needed grows with the cube ([[how-fluids-flow#ch8|what causes drag]]). Go from 15 to 30 km/h, and the air alone needs 8 times the power. **Tyres:** they are squashed and spring back all the way round every turn. Their resistance hardly changes with speed and is proportional to weight. **Hills:** you and the bicycle are lifted, and the energy is stored as height ([[mechanical-energy#step1|conservation of mechanical energy]]). You get it back on the way down.

::: lab ch8-model
model.title: How fast will 100 watts take you?
model.how: See how fast 100 watts takes you on the flat, then go up to 200 watts. Does the speed double? Next raise the slope to 5%, then go back to the flat and add a headwind. Finally, switch to a racer crouched low. The bar shows how the power is shared out. The curves below show what each part needs on the flat with no wind.
who.lbl: Who is riding
who.city: Upright, in the city
who.race: Racer, crouched low
ctl.p: Power at the pedals
ctl.q: Slope
ctl.w: Headwind
cv.aria1: A long bar in four parts, showing the power taken by air, tyres, climbing and the chain
cv.aria2: Speed runs across and power runs up. On the flat with no wind, the line for the tyres rises gently, the line for air gets steeper and steeper, and the total is on top
cv.x: speed (km/h)
cv.y: power (W)
cv.flat: flat road, no wind
cv.air: air
cv.tyre: tyres
cv.hill: climbing
cv.drive: chain
cv.sum: total
read.v: Speed
read.air: Air
read.tyre: Tyres
read.hill: Climbing
say.air: Air takes <em>{s}%</em>. Doubling the power would only bring you to {v} km/h.
say.tyre: At such a low speed, <em>the tyres take the most</em>, {s}%.
say.hill: <em>{s}%</em> of the power goes into lifting you. Here, losing weight helps more than cutting air resistance.
:::

In this model, someone sitting upright does {=ch8.v100} km/h on 100 watts, and {=ch8.air}% of it goes into the air. Double the power to 200 watts, and the speed is only {=ch8.v200}. On a 5% slope, 100 watts gives just {=ch8.hill} km/h. On the flat, into a wind of 5 metres per second, it gives {=ch8.wind} km/h.

How much does posture matter? The figure for sitting upright comes from measurements of 557 everyday cyclists in Vancouver. Frontal area times drag coefficient came to 0.559 square metres on average. A racer lying low over the bicycle can get down to about 0.21. On the same 100 watts, the racer does {=ch8.race} km/h. About 80 per cent of the air resistance is on the rider, not the bicycle, so posture is the first thing to change. Riding close behind someone can cut the resistance by 15 to 50 per cent, but those are racing figures, not advice to follow closely on the road.

For the Vancouver figures I read only the abstract, and people differ a lot (the standard deviation of the area is 0.17). The racer’s figures come from a paper about long-distance triathlon. The same method, with that paper’s own values for one of its examples (82 kilograms, 45 km/h, 0.21 square metres), gives {=ch8.kona0} watts, the figure printed there. With my chain loss added it is {=ch8.kona}. An air density of 1.2 kilograms per cubic metre, a racing bicycle of 8 kilograms and a chain loss of 2 per cent are my choices. Speeding up, red lights and bumps are left out, and in a city they take plenty of effort too. {.take}

## Will the front brake flip you over? {#ch9}

::: strings
toc: Will the front brake flip you?
:::

It can, but only if you brake very hard on a road with good grip. The front brake is the powerful one, because slowing down moves weight onto the front wheel. The rear wheel gets lighter and lighter, so braking it harder soon stops helping. {.law}

When a bus brakes hard, the passengers lurch forward. On a bicycle too, the road pulls back at the bottom while the body wants to carry on, and weight moves to the front wheel. The harder you brake, the lighter the rear wheel. When no weight is left on it, any harder and it leaves the ground.

That limit is easy to work out and depends only on where the centre of mass is: **greatest deceleration = horizontal distance from centre of mass to front contact point ÷ height of centre of mass**, in units of gravity, g. In 1975 the US National Bureau of Standards, working on braking rules, averaged 52 real bicycles into one “typical bicycle”. With a rider of 68 kilograms, the distance was 0.60 of the wheelbase and the height 0.85. Dividing gives {=ch9.over} g. The report also counts the spin of the wheels and gets 0.700.

::: lab ch9-model
model.title: How much front, how much rear?
model.how: This is a “typical bicycle”, not yours. First bring the front brake down to 0 and use only the rear. However hard you brake, see where the deceleration stops rising. Then put the rear at 0 and add front brake slowly until the rear wheel lifts. Finally, reduce the grip to 0.4, like a slippery road, and see what happens first.
ctl.f: Front brake (share of total weight)
ctl.r: Rear brake (share of total weight)
ctl.m: Grip of the road
cv.aria1: A bicycle from the side, with an upward arrow under each wheel showing the weight it carries. The harder it brakes, the longer the front arrow and the shorter the rear one
cv.aria2: Front brake force runs across and deceleration runs up. The curve rises with the front brake until a tyre slides or the rear wheel lifts
cv.x: front brake (% of total weight)
cv.y: deceleration (g)
cv.over: rear wheel lifts
cv.front: front {v}%
cv.rear: rear {v}%
read.a: Deceleration
read.nr: Weight left on the rear wheel
read.max: Most the rear brake alone can do
say.none: No brakes. The bicycle rolls on.
say.grip: Both wheels are still turning and nothing slides. The front wheel carries <em>{f}%</em> of the weight.
say.rear: <em>The rear wheel locks and skids</em>, because only {n}% of the weight is left on it. Squeezing the rear brake harder does nothing.
say.front: <em>The front wheel is sliding</em>. Once it slides, steering can no longer keep the balance, and the bicycle easily falls sideways.
say.both: <em>Both wheels are sliding</em>. The bicycle cannot slow down any faster, and steering can no longer keep the balance.
say.flip: The deceleration has reached {a} g and <em>the rear wheel leaves the ground</em>. Without letting go, the rider would go over the handlebars.
:::

With a grip of 0.8, the rear brake alone can manage at most {=ch9.rear} g. The front brake can get close to {=ch9.times} times that before the bicycle tips over, which is why it is the more powerful one. With a grip of only 0.4, the model does not tip over at all. The front wheel slides first, and that brings you down just as surely.

On how to use the brakes, I only pass on what transport and health bodies say. Hong Kong’s Transport Department, in its Road Users’ Code, says to use the rear brake for smooth, gradual slowing. The front brake is more powerful, but applied too hard it may lift the rear wheel, “causing you to lose control or even fly over the handlebars”, particularly when going downhill at speed. **In normal riding, apply the rear brake first, then the front, and only brake when the front wheel is straight.** In an emergency, apply both at once. The health site of the Australian state of Victoria also calls hard braking a common cause of injuries, and advises using the back brakes together with the front ones to minimise your weight going forward.

The 1975 report adds a useful caution. One laboratory ran more than two hundred braking tests with riders who stayed seated, and not once did the bicycle pitch over or even lift its rear wheel. Pitchovers happened elsewhere, on a test surface with exceptionally high grip. So the real outcome depends on the road, the bicycle and how you sit. The model treats rider and bicycle as one rigid block and leaves out reaction time. A child’s bicycle or a loaded one has its centre of mass elsewhere, and going downhill makes tipping over easier. Do not use it to judge how hard your own bicycle can brake or how soon it will stop. {.take}

## What is still unknown about bicycles? (December 2026) {#ch10}

::: strings
toc: Frontier: open questions
:::

“Nobody knows how bicycles work” is wrong. The equations have existed for over a century, and experiments agree with them. What remains open is something else: whether there is a simple rule, how people control a bicycle, and how to build one that is harder to fall off. {.law}

What follows was checked up to 24 December 2026.

### Established {#h.est .sub3}

- **How a bicycle stays up.** With a rider, it is steered towards the side it is falling to, which brings the wheels back under the weight. With no rider, one can calculate from its sizes and weights the speeds at which it balances itself, and experiments support the method. {#e1}
- **There is no single cause.** Neither the gyroscopic effect nor trail is necessary, and neither is sufficient (2011). {#e2}

### Happening now {#h.now .sub3}

- **Electric bicycles that help you balance.** In 2026 a group at Delft University of Technology published a prototype with a small motor on the steering, which senses that the bicycle is falling and helps it steer. With nobody on it, it balances itself down to just below 4 km/h. In a test, 26 people in safety harnesses rode it on a treadmill while the bars were suddenly pulled, 11 of them at 6 km/h and 15 at 10 km/h. At 6 km/h, the odds of a fall (one way of comparing how likely something is) were roughly halved. At 10 km/h, the difference was not statistically significant. This is a laboratory result, not one from the road. {#n1}
- **Why it matters.** Another paper from the same year says that cyclists’ share of serious traffic injuries in the EU rose from 15 per cent in 2011 to 24 per cent in 2020. Falls after losing balance, on an uneven surface or through a sudden movement, are a frequent cause of injury. An experiment in 2025 with 24 people found that whether a sudden push on the bars leads to a fall depends mainly on speed and on the person’s skill at balancing. {#n2}
- **A bicycle robot that jumps.** A preprint made public in February 2026 describes a 23.5-kilogram two-wheeled robot that can stand still, hop on its rear wheel and jump onto obstacles about 1 metre high. It carries a weight that it can move quickly, so it relies on more than steering. I read only the abstract. {#n3}

### Still without an answer {#h.open .sub3}

- **Is there a simple rule?** Nobody can tell from a glance at its dimensions whether a bicycle will balance itself. It has to be calculated. In 2018 Kirillov found design rules for a highly simplified bicycle made of two point masses, but that is not a bicycle in general. The 2011 paper also calls the general claim that a stable bicycle must turn towards a fall “as-yet-unproved”. {#o1}
- **How do people control it?** According to the 2013 review, only one model of the rider had been tested against experiments. {#o2}
- **What makes a bicycle “handle well”?** The same review says that there are no standard handling tests for bicycles. Designers mostly rely on experience and test rides. {#o3}

The last section rests on papers from 2011 and 2013, and I may have missed scattered progress since. I found nothing that settles these questions outright. {.take}

## Does knowing this help you learn to ride? {#ch11}

::: strings
toc: Does it help learners?
:::

A little: it tells you what to practise first. Learn to balance by steering while you roll, and add the pedals later. But the body has to learn by doing. Understanding alone will not teach it. {.law}

In 1817 Karl von Drais of Germany first rode his two-wheeler. It had no pedals, and the rider pushed it along with the feet. He already knew that one could lift both feet and coast downhill, keeping balance by steering. Two hundred years later, the balance bike for small children has come back to the same idea.

The two ways of learning have been compared. In a Portuguese study published in 2023, 25 children of about 6 had six sessions on either a balance bike or a bicycle with training wheels, then four on an ordinary bicycle. All of those who began on a balance bike learned to ride alone, against 75 per cent of those with training wheels. They needed 1.4 sessions on average to ride independently, against 2.9. The numbers are small, but the result makes sense: training wheels stop the bicycle from leaning, so a child cannot practise the movement from Chapter 1.

When you ride, here is what to look for:

{.qs}
- **Wobbling as you set off.** The speed is low, so each correction takes a lot of steering (Chapter 6). {#q1}
- **The bars turn by themselves when you push the bicycle by its saddle.** Trail and the weight of the front part are at work (Chapter 3). {#q2}
- **You lean into a bend without thinking.** How far is set by your speed and the bend (Chapter 4). {#q3}
- **You can hardly turn the pedals on a hill.** Change to a lower gear and let your feet turn faster (Chapter 7). {#q4}
- **A headwind wears you out.** Air is the biggest cost on the flat (Chapter 8). {#q5}
- **Your body slides forward when you brake.** Weight has moved to the front wheel (Chapter 9). {#q6}
- **A crossing with tram rails.** A wheel that is caught cannot steer to keep its balance (Chapter 4). {#q7}

For safety, physics is only a small help. Britain’s Highway Code advises wearing a helmet that conforms to current regulations, is the correct size and is securely fastened. At night, a white front light and a red rear light are required by law there. The health site of Victoria adds that children need careful instruction on how to brake safely.

In short: nothing holds a bicycle up. It is always falling, and always steering round to catch itself. The right speed, the fork, the spin of the wheels and the weight at the front all help, and none of them can take the credit alone. {#sum .sum}

::: footer
**Sources** (all opened on 2026-12-24 unless noted). Bicycle equations, parameters and eigenvalues of the benchmark bicycle, history and the energy example: J. P. Meijaard, J. M. Papadopoulos, A. Ruina and A. L. Schwab, *Proc. R. Soc. A* 463, 1955–1982, 2007. The machine without gyroscopic effect or trail, the usual range of trail, and Rankine’s remark: J. D. G. Kooijman and others, *Science* 332, 339–342, 2011, with its supporting text (read as manuscripts on the authors’ website). The work of Klein, Sommerfeld, Noether and Jones is cited second-hand from this paper and from the same authors’ *Historical Review of Thoughts on Bicycle Self-Stability* (Cornell eCommons, 2011), which is also the source for Drais coasting downhill. Rider control, delays, Doyle’s bicycle, the 2008 experiments and missing tests: A. L. Schwab and J. P. Meijaard, *Vehicle System Dynamics* 51(7), 2013, a review. Countersteering: J. Fajans, *Am. J. Phys.* 68(7), 654–659, 2000. Rules for a simplified bicycle: O. Kirillov, *Entropy* 20, 502, 2018 (abstract and conclusions).

Resistance of everyday cyclists: S. Tengattini and A. Bigazzi, *J. Sports Sci.* 36(20), 2018 (abstract only). Racers’ resistance, drafting and the worked example: PubMed Central, PMC9453846. Chain: Johns Hopkins University press release, 1999-08-20. Braking limits and tests: US National Bureau of Standards report NBSIR 75-786, 1975. Braking advice: Transport Department of Hong Kong, *Road Users’ Code*, chapter 4; Better Health Channel, State of Victoria. Helmet and lights: *The Highway Code* (UK), rules 59 and 60.

Balance-assist bicycle: Haitjema, Alizadehsaravi and Moore, *IATSS Research* 50(1), 701–711, 2026 (read as a preprint). Fall experiments: Reijne and others, *Accid. Anal. Prev.* 221, 2025. EU shares: Reijne and others, *Traffic Safety Research* 10, 2026. Robot: B. Bokser and others, arXiv 2602.22118, 2026 (abstract). Learning to ride: C. Mercê and others, *Physical Education and Sport Pedagogy*, 2023.

**Models.** Chapters 1 and 2: the linear equations of the Carvallo–Whipple bicycle, stepped with a fourth-order Runge–Kutta method, with stability decided by Routh’s test. The matrices, eigenvalues and self-stable range match those printed in the 2007 paper. Chapter 4: one point mass on two wheels that do not slip, with the path worked back from the lean. Chapters 7 and 8: balance of forces and power. Chapter 9: balance of forces on one rigid block. Gravity is taken as 9.81.

Written by Claude Code (claude-opus-5-6). For understanding the principles only, not professional advice on riding, repair or safety.
:::
