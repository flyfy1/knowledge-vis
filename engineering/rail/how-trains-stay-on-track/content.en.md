---
lang: en
title: How Do Trains Stay on the Track? Wheels, Curves, Rails and Maglev · A hands-on essay
desc: Train wheels are slightly cone-shaped, so they steer themselves. How trains turn, why they sway or derail, why tracks have gaps and rocks, and how maglev works.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.mm: {v} mm
u.m: {v} m
u.mr: {v} m
u.kmh: {v} km/h
u.deg: {v}°
u.mrad: {v} mrad
u.one: 1 : {v}
u.g: {v} g
u.hz: {v} per second
u.ps: {v} /s
u.ms: {v} ms
u.mn: {v} MN/m
u.pct: {v}%
:::

# How Do Trains Stay on the Track? Wheels, Curves, Rails and Maglev {#hero}

::: strings
kicker: Engineering · Rail · A hands-on essay
:::

A train weighs hundreds of tonnes, rides on two narrow rails and has no steering wheel.<br>What keeps it there? {.sub}

**Mostly the shape of its wheels.** A train wheel is not a cylinder. It tapers slightly, wider on the inside and narrower on the outside, and the left and right wheels are fixed to one axle, so they can only turn together. When the axle drifts to one side, the wheel on that side rolls on a wider part and travels a little farther, which turns the whole axle back towards the middle. Each wheel also has a rim that sticks down on the inside, called the flange. It is mainly a backup, and does the guiding only when a curve is very tight. Chapters 1 to 3 show how the wheels find the middle and how they get round a curve. Chapter 4 explains why curves are banked, and Chapter 5 why the same taper makes a train sway. Chapter 6 covers how trains really do derail. Chapters 7 and 8 are about gaps in the rails and the stones beneath them, Chapter 9 is about maglev, Chapter 10 looks at the fastest trains, and Chapter 11 lists what you can hear and feel on board. {.lead}

This essay was written by an AI. The numbers in the models are worked out live by code on the page, and the text says which figures come from sources and which I chose. You need no special background, though it helps to know that turning takes a force towards the centre of the curve ([[projectile-circular#step3|Projectiles and circular motion, step 3]]). {.note}

## Do flanges hold a train on the track? {#ch1}

::: strings
toc: The flange is a backup
:::

On straight track and gentle curves, the taper of the wheels keeps them centred and the flanges mostly touch nothing. On very tight curves, the flange does press against the rail. {.law}

Look at a train’s wheels in a railway museum. On the inside is a rim, larger than the rest of the wheel, that hangs below the top of the rail. It is natural to think that this rim holds the train in place, like a drawer in its runners.

If that were so, steel would scrape on steel all the way. In fact there is a gap between flange and rail. The British railway engineer A. H. Wickens gives the figure: an axle can move about 7 millimetres to either side before a flange touches. Most of the time, it lives within that narrow band.

::: diagram dg-wheel keys=dg.wheel
cap: Figure 1. An axle seen from the front. The two wheels and the axle are one solid unit and turn together. Gold marks the tread, the part that rolls on the rail, wider on the inside and narrower on the outside. Red marks the flange. The taper and the gap are exaggerated; not to scale.
aria: A horizontal axle with a wheel at each end, resting on two rails. Each wheel is wider on its inner side and narrower on its outer side, with a flange hanging down at the inner edge. There is a gap between the flange and the side of the rail.
axle: turn as one
fl: flange
tr: tapered tread
rail: rail
gap: gap beside flange
:::

The contact between wheel and rail is also smaller than you might expect, about the size of a small coin. Suppose one wheel carries 8 tonnes on 1.5 square centimetres. The average pressure is then {=ch1.p} megapascals, about {=ch1.atm} times the pressure of the air around you. Only hard steel can take that. The reward is that steel hardly deforms, so it rolls with very little effort.

How important is the flange, then? Accounts differ. Some say it normally does nothing, others that it is the key to turning. They are describing different curves. On a gentle one, the taper is enough. If the curve is too sharp, Wickens is plain about it: the wheels slip, the flange makes contact, and guidance comes largely from the flange rubbing against the rail. Chapter 3 works out roughly where that line falls.

“The flange rarely touches” assumes that track and wheels are in good order. Points, worn wheels and uneven track all bring it into play more often. {.take}

## Why are train wheels cone-shaped? {#ch2}

::: strings
toc: Tapered wheels find the middle
:::

Fix two wheels to one axle, wider on the inside and narrower on the outside, and they steer themselves back to the middle. Reverse the taper and they run off. {.law}

You can see this at home. Tape two identical paper cups together mouth to mouth, so that the middle is wide and the ends are narrow. Make a gentle ramp from two parallel sticks, set closer together than the cups are long, level with each other and taped in place. Put the cups square across the middle and let them roll. They wobble from side to side, and usually stay on to the bottom. Now tape two cups base to base, narrow in the middle and wide at the ends. They seldom get far before they fall off.

::: diagram dg-cups keys=dg.cups
cap: Figure 2. Two pairs of cups. The gold dots are the sticks, seen end on. The left pair is wide in the middle, tapering the same way as train wheels; the right pair is the reverse. Not to scale.
aria: On the left, two paper cups joined at their mouths, wide in the middle and narrow at the ends, resting on two sticks. On the right, two cups joined at their bases, narrow in the middle and wide at the ends, on the same two sticks.
a: mouth to mouth
b: base to base
a2: finds the middle
b2: drifts off
st: two parallel sticks
:::

The reason takes one step. Suppose the axle has drifted to the right. The right wheel now rests on its rail closer to the flange, where it is wide, and the left wheel rests where it is narrow. Both are fixed to one axle and make the same number of turns, so the wide side travels farther. Like someone taking long steps with one leg and short steps with the other, the axle turns left, back to the middle.

But it reaches the middle at an angle, so it overshoots and has to turn back from the other side. The result is a path that weaves from side to side.

::: lab ch2-model
model.title: Three kinds of wheel, three ways to roll
model.how: One axle rolls along straight track without slipping, on a rolling radius of 0.46 m. Start with the tapered wheels, then try cylinders and a reversed taper. After that, change the taper and watch the length of one full weave. The red lines mark where a flange touches the rail, and the run stops there.
shape.lbl: Wheel shape
shape.cone: Wide inside (real trains)
shape.cyl: Cylinder
shape.rev: Wide outside
ctl.k: Taper
ctl.y: Starts this far right
ctl.a: Starts pointing right by
cv.aria: Distance along the track runs across, and the axle’s distance from the middle runs up. Wheels wide on the inside weave from side to side. Cylinders go straight, so a tilted one keeps drifting. Wheels wide on the outside quickly run to the flange
cv.x: distance rolled (m)
cv.y: to the right (mm)
cv.fl: flange touches the rail
read.wave: Length of one weave
read.amp: Farthest from the middle
read.end: Flange contact
none: no weave
nohit: none in 60 m
hit: at {v} m
say.zero: Exactly centred and pointing straight ahead, it <em>keeps going straight</em>. Give it a small error to start with.
say.cone: It <em>finds the middle by itself</em>, weaving once every {l} metres and never more than {a} mm off. Nobody is steering.
say.conehit: The taper is turning it back, but it started too far off and pointing too far out. At {h} metres <em>a flange touches the rail first</em>.
say.cyl: Both cylinders are the same width all along, so an axle set at an angle <em>stays at that angle</em>. At {h} metres a flange touches the rail.
say.cylok: Cylinders <em>do not steer back to the middle</em>. This one just has not reached a flange yet.
say.cylpar: Pointing straight ahead, cylinders <em>roll straight on</em>. Wherever the axle started, it stays; nothing brings it back to the middle.
say.rev: With the taper reversed, a small error pushes it farther off. At {h} metres <em>a flange touches the rail</em>.
say.revok: The taper is reversed, yet this axle has not touched a flange. It is like a <em>pencil balanced on its tip</em>: the smallest error would keep growing.
:::

One common taper is 1 in 20: the radius shrinks by 1 millimetre for every 20 millimetres outwards. With a rolling radius of 0.46 metres and contact points 1.5 metres apart (typical values that I chose), one weave is {=ch2.w20} metres long. Halve the taper to 1 in 40 and it stretches to {=ch2.w40} metres. That length comes back in Chapter 5.

Oddly, whoever first tapered train wheels may not have had steering in mind. According to Wickens, the taper was apparently introduced to stop one flange or the other rubbing constantly and wearing out. Its use in curves was recognised later. He also mentions that by 1821 the railway builder George Stephenson knew that such wheels made a vehicle sway.

Real wheels wear into a hollow shape and stop being true cones. They still find the middle, but behave like cones with a much steeper taper (Wickens). The model also has no slipping, which Chapter 5 adds. {.take}

## How do trains turn without a differential? {#ch3}

::: strings
toc: How a solid axle turns
:::

On a curve, the outer rail is longer than the inner one. The axle shifts outwards a little, so the outer wheel rolls on a wide part and the inner wheel on a narrow part, which makes up the difference. If the curve is too tight, the shift runs out and the flange takes over. {.law}

When two people run side by side round the bend of an athletics track, the one on the outside has to run faster. A turning car has the same problem: its outer wheels must make more turns than its inner ones. So a car has a differential, a set of gears that lets left and right wheels turn at different speeds ([[how-an-engine-moves-a-car#ch4|how a car’s power reaches its wheels]]). A train’s wheels are fixed to the same axle and always make the same number of turns.

What changes instead is the size of the circle they roll on. As a train enters a curve, the axle tries to carry straight on and so moves towards the outside. The outer wheel now rolls near its flange, where it is wide, and the inner wheel where it is narrow. In one turn, the outer wheel goes farther.

::: diagram dg-path keys=dg.path
cap: Figure 3. An axle on a curve, seen from above. The outer rail is longer, and once the axle has shifted outwards, the outer wheel rolls on a wider circle. The difference in size is exaggerated; not to scale.
aria: Two concentric curved rails, the outer arc longer than the inner one. An axle lies across them, with a larger wheel drawn on the outer rail and a smaller wheel on the inner rail.
out: outer rail, longer
in: inner rail, shorter
big: rolls wide
small: rolls narrow
:::

How far must it shift? On a curve of 1,500 metres radius, the outer rail is only {=ch3.ex} millimetres longer than the inner one for each metre of travel. With a taper of 1 in 20, moving out by {=ch3.y} millimetres makes the two rolling radii differ by {=ch3.dr} millimetres, which is exactly enough.

::: lab ch3-model
model.title: How tight a curve can the taper handle?
model.how: Drag the radius from large to small and see how far the axle must shift to roll round without slipping. Past 7 mm a flange touches the rail. Then make the taper steeper and watch the limit move. The upper picture looks forward from behind the axle, and the track curves left. Sideways movement is drawn 10 times too large, and the taper is exaggerated too.
ctl.R: Curve radius
ctl.k: Taper
ctl.r: Wheel radius
cv.aria1: An axle seen from behind, resting on two rails. As the curve tightens it moves to the right and the right flange closes in on the rail
cv.aria2: Curve radius runs across on a logarithmic scale, and the shift needed runs up. The curve rises from right to left, and above the red line at seven millimetres the taper is no longer enough
cv.x: curve radius (m, log scale)
cv.y: shift needed (mm)
cv.fl: flange touches the rail
cv.in: inside
cv.out: outside
read.y: Shift needed
read.dr: Radius difference needed
read.ex: Extra outer rail per metre
read.min: Tightest curve on taper alone
say.free: Shifted out by {y} mm, the axle <em>rolls round by itself</em>. No flange touches the rail.
say.flange: It would need {y} mm, but there is only 7 mm of room. <em>The flange is against the rail</em>, and the wheels slip as they roll.
:::

With these numbers, wheels tapered 1 in 20 can handle curves down to a radius of about {=ch3.min} metres on the taper alone. Any tighter and the flange touches. Double the taper to 1 in 10 and the limit drops to about {=ch3.min10} metres. Curves on city metros and near stations are often far tighter than that, which is why you hear wheels squeal there.

So why not let the two wheels turn separately? Wickens tried it on a model track. With the same taper but independent wheels, the axle soon slewed to one side and came off. **The ability to find the middle comes precisely from the fact that the wheels cannot turn separately.** A paper from 1999 reached the same result by calculation. Separate wheels do not build up the sway of Chapter 5, but at any speed nothing brings them back to the middle, and an error keeps growing. Some low-floor trams use them all the same, and have to be guided by the flange or by other means.

The model has a single free axle. Real axles are mounted in pairs in a bogie, a small wheeled frame under the carriage. Its springs hold the axles and stop them from lining up freely with the curve, so the flange touches sooner than shown here. Wheels worn hollow act like a steeper taper, which moves the limit towards tighter curves. Take the radii here as a rough size only. {.take}

## Why are railway curves banked? {#ch4}

::: strings
toc: Why curves are banked
:::

Raise the outer rail and the carriage leans inwards, so its weight supplies part of the force that turns it. But a curve has only one height, and that suits only one speed exactly. {.law}

A cyclist leans into a bend, and leans more when the bend is tighter or the speed higher. A train cannot lean by itself, so the track does it: the outer rail is laid a little higher than the inner one.

Turning takes a force towards the centre of the curve, and that force grows with the square of the speed ([[projectile-circular#step3|why steady circular motion is still acceleration]]). On level track, all of it must come from the rails pushing sideways, and passengers feel thrown outwards. Bank the track, and the push that holds the train up leans over too, so that part of it points inwards.

The height needed is: **height = distance between contact points × speed² ÷ (gravity × radius)**. China’s design standards give 7,000 metres as the normal minimum radius for 350 km/h lines. On such a curve, 300 km/h needs {=ch4.n300} millimetres and 350 km/h needs {=ch4.n350}.

::: lab ch4-model
model.title: Choose a height for the curve
model.how: Drag the speed and watch the arrow. Then bring the speed down to 0: what happens to a train that stops on the curve? The upper picture looks forward from behind the train, and the track curves left, so the outside is on the right. The green arrow is the sideways push that passengers feel. To the right means thrown outwards; to the left means sliding inwards.
ctl.v: Speed
ctl.R: Curve radius
ctl.E: Outer rail raised by
cv.aria1: A carriage seen from behind on banked track. An arrow at its middle shows the sideways push passengers feel, pointing to the outside of the curve at high speed and to the inside at low speed
cv.aria2: Speed runs across, and the sideways push felt runs up. The curve starts below zero and rises with speed. Where it crosses zero the forces balance; higher up it passes the comfort limit and then the overturning limit
cv.x: speed (km/h)
cv.y: sideways push (g)
cv.com: comfort limit
cv.tip: overturning limit
cv.in: inside
cv.out: outside
much: over 1 m
read.need: Height for full balance
read.def: Short by (negative: too high)
read.side: Sideways push felt
read.com: Speed at the comfort limit
read.tip: Overturning speed in this model
say.in: Too much banking for this speed: you feel you are <em>sliding inwards</em>. That is how it is on a slow or stopped train.
say.bal: Very close to <em>perfect balance</em>. Water in a cup would lie almost level with the table.
say.out: Not enough banking, short by {d} mm. You feel <em>a gentle push outwards</em>, which is common in everyday service.
say.much: The sideways push is over 0.1 g, <em>uncomfortable for people standing</em>. It is some way from overturning, but no way to run a train.
say.over: Past the overturning speed in this model: the inner wheels <em>would lift off the rail</em>.
:::

Why not bank curves more? Because trains also stop, and slow trains use the same line. Wickens invites the reader to imagine how people would react if their train came to a halt on a curve tilted by 10 to 15 degrees. The most track is tilted, he says, is about 6 degrees, or {=ch4.six} millimetres over 1.5 metres. US rules allow at most 7 inches, about 178 millimetres, on track of classes 3 to 5.

So fast trains often run with “too little” banking. That is not the same as danger. US rules let every vehicle run with a shortfall of 3 inches (about 76 millimetres), while larger shortfalls need tests and approval. Another answer is to let the carriage body lean in further by itself, which makes a tilting train. Britain’s APT could add 9 degrees, and Wickens puts the gain at about 40 per cent more speed in curves for the same comfort.

The comfort limit of 0.1 g comes from Wickens. The overturning sum is my own simplification: I chose a centre of gravity 1.6 metres up, and treat carriage and springs as rigid. On level track it tips at {=ch4.tip} times the comfort limit. Wickens mentions a test in which a modified coach overturned at about 4.5 times. A real carriage rolls outwards on its springs and meets wind, so it would overturn sooner. {.take}

## Why do trains sway from side to side? {#ch5}

::: strings
toc: When the sway grows
:::

The taper that brings wheels back to the middle also makes them overshoot. At low speed the sway dies out. Above a certain speed, each swing is larger than the last. Much of a high-speed bogie’s design is there to push that speed out of reach. {.law}

Push a shopping trolley with a loose front wheel. At a brisk walk the wheel suddenly shakes from side to side, and when you slow down it behaves again. Train axles have the same habit. Engineers call it **hunting**.

It starts with the weave from Chapter 2. In 1883 Klingel worked out its length: the smaller the taper and the larger the wheel, the longer the wave. The length does not depend on speed, so the faster the train, the more often it swings. With a taper of 1 in 20, that is {=ch5.f100} swings per second at 100 km/h and {=ch5.f300} at 300 km/h. For the same 3 millimetres of sway, three times the speed means nine times the sideways acceleration, reaching {=ch5.a300} g.

::: diagram dg-sway keys=dg.sway
cap: Figure 4. One full weave of an axle, seen from above. At its farthest point the axle is square to the track. Passing the middle it is most tilted, which is why it overshoots. Shift and angle are exaggerated; not to scale.
aria: A wavy line between two parallel rails, with five short bars showing the same axle at five moments. The bars tilt most as they cross the centre line.
rail: rail
mid: centre line
go: direction of travel
one: one full weave
:::

Geometry alone makes the sway neither grow nor shrink. But a real axle has mass, and springs tie it to the bogie. And where wheel meets rail there is a slight elastic slip, called **creep**. The wheel is not really skidding, yet the distance it covers and the turns it makes differ by a tiny amount. The larger that difference, the harder the rail pushes sideways.

Put these three together and everything depends on speed. At low speed, springs and creep make the sway die out. At high speed the axle cannot turn fast enough. The sideways force arrives at the wrong moment, and gives the axle another shove just as it leaves the middle.

::: lab ch5-model
model.title: Find the speed at which the sway starts to grow
model.how: The axle starts 2 mm off centre. Its wheel radius is 0.5 m, as in the paper cited below, a little larger than in the last two models. Raise the speed slowly and watch the sway in the upper chart change from dying out to growing. In the lower chart, the critical speed is where the curve crosses zero. Then make the taper steeper, as on worn wheels, and see the critical speed fall. Last, set the springs to 0.
ctl.v: Speed
ctl.k: Taper (change in radius ÷ sideways distance)
ctl.c: Spring stiffness
cv.aria1: Time runs across and the axle’s distance from the middle runs up. At low speed the waves die away. Above the critical speed they grow until a flange is hit
cv.aria2: Speed runs across and the sway’s growth per second runs up. The curve is below zero at low speed, crosses zero and then climbs fast. A vertical line marks the current speed
cv.x: time (s)
cv.y: off centre (mm)
cv.x2: speed (km/h)
cv.y2: growth per second (− dies out)
cv.fl: flange
cv.crit: critical speed
read.crit: Critical speed
read.rate: Growth rate of the sway
read.freq: Swings
read.wave: Length of one weave
over: over 1,000 km/h
say.settle: Below the critical speed, the sway <em>dies out by itself</em>.
say.edge: Almost exactly at the critical speed, the sway <em>hardly changes</em>.
say.grow: Above the critical speed, the sway <em>keeps growing</em>. After {t} seconds a flange hits the rail, and the model stops there.
say.growlong: Above the critical speed, the sway <em>is growing</em>, though no flange is hit within 3 seconds.
say.loose: With no springs to hold it, the axle is unstable at <em>almost any speed</em>.
:::

The default numbers come from a 1999 paper by the German researcher Reinhold Meisinger: an axle of 1,200 kilograms, a taper of 0.2 and springs of 1.5 million newtons per metre. The paper gives a critical speed of 191.5 km/h, and the code here independently gets {=ch5.crit}. At 220 km/h, an error of 2 millimetres reaches the flange in {=ch5.hit} seconds. Double the taper and the critical speed drops to {=ch5.k4} km/h. Cut it to a quarter and it rises to {=ch5.k05}.

The sway does not really grow for ever. The flanges stop it, and the axle bangs from rail to rail. That damages train and track, and in a bad case it can derail the train.

This is not [[resonance#step3|resonance]]. Resonance needs a rhythmic push from outside, builds up only when the rhythm matches, and eases off again at higher speed. Hunting takes its energy from the train’s own forward motion and stays unstable at every speed above the critical one. It belongs with the [[why-bridges-stand#ch6|flutter]] that twisted the Tacoma Narrows Bridge apart. In mathematical terms, speed changes an [[eigenvectors#step3|eigenvalue]]: the same rule is applied to the error over and over, sometimes shrinking it a little each time and sometimes stretching it. The critical speed is the border between the two.

Springs make the design a trade-off. Too soft, and the axle is unstable. Too stiff, and it cannot line itself up with a curve. Wickens describes stability and curving as being in conflict, with every bogie a compromise between them. The usual recipe for high speed is fairly stiff springs, a restraint on how freely the bogie turns under the carriage, regular re-cutting of worn wheels, and very straight, smooth track.

This understanding took several generations. After Klingel, F. W. Carter in Britain put creep forces into a model of several parts in 1916. Tadashi Matsudaira in Japan added the give of the springs in 1952. Wickens and others later brought in damping and computers.

The model has one axle and two kinds of motion, and its creep force is a straight line that never levels off. A real train has a body, bogies and dampers, moves in dozens of ways and has a different critical speed. In a whole vehicle, stiffer springs do not always help either. Use these numbers for the pattern, not as data for any actual train. {.take}

## Why do trains derail? {#ch6}

::: strings
toc: How trains derail
:::

There are several ways off the track: the flange climbs the rail, a wheel is lifted, a rail breaks or spreads, or the train goes too fast and overturns. They have different causes and different cures. {.law}

Rest an eraser on a tilted book. The steeper the book, the more easily the eraser slides down. The rougher the cover, the better it stays put. A flange pressed against the side of a rail is much the same. If the flange is steep enough, it slides back down. If the contact is too rough, it hangs there, and as the wheel rolls on it can creep upwards.

::: diagram dg-ways keys=dg.ways
cap: Figure 5. Four ways of leaving the track. The list used by Britain’s Rail Accident Investigation Branch (RAIB) is longer, and includes faulty points and failed wheels or suspension. Not to scale.
aria: Four small pictures. A flange climbs the side of a rail; a whole wheel is lifted clear; a rail breaks under a wheel; a carriage tips over to one side.
climb: flange climbs
lift: wheel is lifted
break: rail breaks
over: too fast, tips
:::

When a flange presses against the side of a rail, two forces compete. A sideways force pushes it into the rail, and the weight pushes it down. In 1896 the French engineer Nadal wrote down this comparison. He noted that more friction makes a derailment more likely, that greasing the flanges makes it less so, and that the state has to last long enough for the flange to get to the top. The formula he used at that point was a simple one. The limit used today carries his name and is somewhat stricter. It depends on just two things: how steep the flange is, and how much friction there is at the contact.

::: lab ch6-model
model.title: Will the flange start to climb?
model.how: See how far the default setting is from the limit, then raise the friction and watch the limit fall. After that, set the flange to 62 degrees and the friction to 0.55, the case RAIB worked out for the Ordsall Lane derailment described below, and drag the ratio to find the limit. The starting ratio of 0.8 is my own choice, not a measurement.
ctl.d: Flange angle
ctl.m: Friction coefficient
ctl.q: Sideways force ÷ weight
cv.aria1: A close-up of a flange against the side of a rail. The contact face slopes. A horizontal arrow pushes the wheel towards the rail and a vertical arrow presses it down, and their lengths follow the settings
cv.aria2: Friction runs across, and sideways force divided by weight runs up. The limit falls as friction rises, and a dot marks the current setting
cv.x: friction coefficient
cv.y: sideways ÷ weight
cv.lim: Nadal’s limit
cv.safe: cannot climb
cv.risk: may start to climb
cv.L: sideways
cv.V: weight
read.lim: Limit
read.now: Ratio now
read.use: Share of the limit used
say.below: Below the limit, the flange <em>slides back down</em>. It cannot climb the rail.
say.near: <em>Less than a fifth</em> of the limit is left. A small unevenness in the track, or weight shifting to the other side, could use it up.
say.above: Past the limit, the flange <em>may start to climb</em>. Whether it gets over the top also depends on how long a stretch of track this lasts.
:::

With a 70-degree flange and a friction coefficient of 0.3, the limit is {=ch6.n70}. With 60 degrees and 0.5 it is only {=ch6.n60}, the same as the 0.66 given in a US Department of Transportation paper. The limit errs on the safe side. If the wheel meets the rail at a very small angle, or the sideways force lasts only an instant, passing the limit does not have to mean a climb.

### Slow trains derail too {#h.slow .sub3}

On 23 January 2013, at Ordsall Lane near Manchester in England, an old locomotive climbed the outer rail at about 23 km/h. On 21 December 2018, at Doncaster, another did almost the same at 21 km/h. Nobody was hurt. RAIB examined both, and the conditions were much alike: a very tight curve of about 200 metres radius, wheels freshly re-cut on a lathe, clean and dry with high friction, and an older flange shape of only 62 degrees. For Doncaster, RAIB says that a combination of such factors is likely to have been the cause.

RAIB’s calculations for Ordsall Lane show that the friction coefficient had to be about 0.55 for the derailment to happen, and that less than 10 per cent off would have prevented it. Put 62 degrees and 0.55 into the formula above and the limit is {=ch6.n62}. For an oiled rail, taking 0.12, it rises to {=ch6.oil}. Modern flanges are set at 68 to 70 degrees, which puts the limit higher. RAIB calculated that the older shape’s limit is 25 per cent lower than the modern one’s, and the formula here also gives {=ch6.drop} per cent. On tight curves a second rail, called a check rail, can be laid beside the inner one to hold the wheels back from the other side. The standards called for one at Ordsall Lane, and it had not been fitted.

### Too fast {#h.fast .sub3}

On the evening of 12 May 2015, Amtrak train 188 entered a curve in Philadelphia at 106 miles per hour (171 km/h). The limit there was 50 (80 km/h). The train derailed and overturned. Eight passengers died, and 185 people were taken to hospital.

The US National Transportation Safety Board (NTSB) gave as the probable cause that the engineer accelerated to 106 on entering the curve, having lost track of where the train was, likely because an emergency involving another train had drawn the engineer’s attention away. It also named a contributing cause: there was no positive train control (PTC) there. Any system enforcing the speed limit in that direction would have prevented the accident. The report adds that weak requirements for protecting people inside an overturning carriage made the injuries worse. The report puts the overturning speed for that curve at 98 miles per hour (158 km/h).

The main actor here is not the flange but the overturning from Chapter 4. The force needed to turn grows with the square of the speed, and at 106 it was {=ch6.ratio} times what it would be at the limit. Nor is the most reliable cure to find drivers whose attention never slips. It is a system that watches over them and brakes the train when it goes too fast.

### The most common cause {#h.common .sub3}

Most derailments are neither fast nor famous. Researchers at the University of Illinois counted freight derailments on the main lines of the large US railways from 2001 to 2010. The most common cause was a broken rail or weld, at about 15 per cent. That is why railways put so much work into finding cracks nobody can see. Another cause is twisted track. In January 2017 a freight train derailed on newly laid track at Lewisham in London. Nobody was injured. RAIB found that a twist in the track, together with a load that was probably uneven, had left too little weight on one wheel. In the formula above, less weight has the same effect as more sideways force.

These limits show which factors matter. They cannot settle what happened in any one accident. A real investigation measures the track, the wheels and the load on site, and then runs a full model of the vehicle. {.take}

## Why do train tracks have gaps, and high-speed lines none? {#ch7}

::: strings
toc: Where the gaps went
:::

Rails get longer when they warm up. The old way was to leave gaps so that they could. The new way is to hold the rail so firmly that it cannot, and let the steel carry the force. {.law}

The “clickety-clack” of an old railway is the sound of wheels crossing the joints between rails. Each joint has a small gap, and in summer the rails grow into it. A 25-metre rail warmed by 40 degrees Celsius grows by {=ch7.gap} millimetres.

Every gap gives the wheel a knock, which wears wheel and track. So modern railways weld the rails end to end into lengths of many kilometres with no gaps at all, called **continuous welded rail**. What happens to the expansion?

::: diagram dg-rail keys=dg.rail
cap: Figure 6. Top, old track with gaps. Middle, welded rail. Bottom, the force inside it. When cold, the rail wants to shrink but cannot, so it is stretched tight. When hot, it wants to grow but cannot, so it is squeezed. The bars are for 30 degrees below and 30 degrees above the stress-free temperature, and are equally long.
aria: First row, four pieces of rail with gaps between them, joined by plates. Second row, one unbroken rail held by a row of fastenings. At the bottom, a blue bar runs left from the centre line for tension when cold and a red bar runs right for compression when hot.
old: track with gaps
gap: plates join them, with a gap
new: welded into one
hold: fastenings hold it down
cold: cold
pull: stretched
hot: hot
push: squeezed
zero: stress-free temperature
:::

The rail is simply not allowed to grow. Fastenings clamp it to the sleepers (ties), and the sleepers sit bedded in stones. When it warms up it cannot lengthen, so pressure builds inside it, like a spring squeezed between two walls. A material’s resistance to being stretched or squeezed is its [[materials-science#step0|elastic modulus]]. Multiply that by the fraction of length being held back, and you have the pressure. For every 30 degrees it is {=ch7.s} megapascals, far below what rail steel can take. A rail weighing 60 kilograms per metre has a cross-section of about {=ch7.area} square centimetres, so the force is {=ch7.f} kilonewtons, as if {=ch7.t} tonnes were pressing on its end. Note that this force does **not** depend on how long the rail is.

If nothing held it, each kilometre of rail would grow by {=ch7.km} centimetres for the same 30 degrees.

The real danger is buckling. Long, thin things under pressure can suddenly bend out sideways ([[why-bridges-stand#ch3|why a slender column bends instead of crushing]]). So the temperature at which rail is fixed has to be chosen with care. Britain’s Network Rail sets its rail to be stress-free at 27 degrees, about the average summer temperature of rail there. In direct sun, a rail can be 20 degrees hotter than the air. A higher setting would be safer in summer, but in winter the rail would be stretched too tightly and could snap. Other countries choose their own figure to suit their climate.

This is also why trains slow down in a heatwave: a slower train pushes sideways on the track less. In some places rails are painted white, which keeps them 5 to 10 degrees cooler.

Welded track still has joints in places, near points, at the ends of some long bridges and between signalling sections. The sums use typical values for steel (an elastic modulus of 210 gigapascals, and 11.5 millionths of its length per degree) and assume that the rail cannot move at all. {.take}

## Why are there rocks on train tracks? {#ch8}

::: strings
toc: What the stones do
:::

The stones do four jobs at once. They spread the load, keep the track from moving, let water drain away and make it easy to level the track again. Round pebbles could not do it. {.law}

Tip a handful of gravel and a handful of glass marbles onto a table. The gravel stays in a heap; the marbles roll apart. (Never walk on or beside a railway line to look at its stones. It is dangerous.) Railways use sharp-edged crushed stone, called **ballast**, so that the stones lock together.

::: diagram dg-stone keys=dg.stone
cap: Figure 7. A cross-section of the track. The load passes from rails to sleeper, then spreads from stone to stone, and is thin by the time it reaches the soil. Water runs out to the sides between the stones. Not to scale.
aria: Two rails fixed to a sleeper lying across a trapezoid of stones. Arrows pointing down spread out towards the soil below, and an arrow at each side shows water running away.
load: load from the wheels
sl: sleeper (tie)
w: water out
hold: ends held
soil: soil
:::

US track safety rules set out its duties in four points, roughly as follows:

- **Pass on the load and spread it.** Chapter 1 found hundreds of megapascals under a wheel. Rail, sleeper and stones spread it out layer by layer, until it no longer dents the soil. {#l1}
- **Hold the track still.** It must resist movement sideways, lengthways and up and down, both under trains and against the force of the hot rail from Chapter 7. {#l2}
- **Drain.** Track sinks into soggy soil. {#l3}
- **Keep the rails level and in line.** Stones can be rearranged. A special machine lifts the sleepers level and packs stones in underneath. {#l4}

People often say the stones are there to absorb shock. That is not wrong: research papers on ballast do count absorbing vibration and noise among its functions. It is just one job among several.

The jobs also get in each other’s way. The more tightly packed and sharp-edged the stones, the steadier the track, but the worse it drains. As trains pass again and again, corners wear off and turn to powder that clogs the gaps. So ballast has to be cleaned and replaced from time to time.

Many high-speed lines do without stones and fix the rails to a concrete slab, known as **slab track**. A World Bank report of 2019 lists China’s design standards, in which lines for 350 km/h use slab track. At very high speed, the rush of air can also lift stones off the track. Slab track stays in place and needs little upkeep, but costs more, about four times as much as ordinary track according to Network Rail. If the ground beneath it sinks, it is hard to level again. That is why the Chinese standards allow no more than 1.5 centimetres of settlement after the track is built.

I did not build a model for this chapter. The forces have to be worked out stone by stone, and a simple formula could easily give the wrong impression. {.take}

## How do maglev trains work? {#ch9}

::: strings
toc: How maglev floats
:::

There are two ways. One uses electromagnets that pull the train up, and the current must be adjusted every instant, or the train sticks fast or drops. The other uses moving magnets that induce currents in coils, which hold the train up, but it has to get going first. {.law}

Lower a magnet slowly towards a paper clip on a table. From far away, the clip does nothing. At a certain distance it jumps up with a snap. Making it hang in mid-air is almost impossible, because the closer the magnet, the stronger the pull ([[magnets#step1|the force between two magnets]]). A little too near, and it pulls harder still. A little too far, and it cannot hold.

::: diagram dg-lev keys=dg.lev
cap: Figure 8. Cross-sections of two kinds of maglev. Left, the car wraps round the track, and electromagnets under its edges pull upwards across a gap of about 1 centimetre. Right, the car runs in a trough, and its superconducting magnets pass coils in the side walls and float it about 10 centimetres up. Not to scale.
aria: On the left, a T-shaped track with the car wrapped round both edges and magnets below them, arrows pointing up. On the right, a U-shaped trough with the car in the middle and coils in both walls, arrows pointing up.
ems: pulled up
eds: held up by motion
pull: needs constant control
push: must get going first
coil: coils in walls
:::

The maglev in Shanghai is the first kind. Magnets on the train sit beneath the track and pull upwards, lifting the train. That is exactly the paper-clip problem: a point of balance exists, but it is like a pencil standing on its tip. The engineers’ answer is to measure the gap all the time, with less current when it is too small and more when it is too large.

::: lab ch9-model
model.title: Hold a magnet in mid-air
model.how: A magnet beneath the track pulls itself and the train upwards. The gap should be 10 mm, and it starts 1 mm off. First see what happens with no control, then make the starting error negative and look again. After that, switch control on and bring the last two sliders down to 0, one at a time.
on.lbl: Current
on.off: Fixed
on.on: Controlled
ctl.g: Intended gap
ctl.d: Starts too wide by
ctl.k: Response to the error
ctl.t: Response to its rate of change
cv.aria: Time runs across, and the gap between magnet and track runs up. Without control the curve soon bends towards zero or away. With good control it returns to the dashed line that marks the intended gap
cv.x: time (ms)
cv.y: gap (mm)
cv.set: intended gap
cv.rail: stuck to the track
read.dbl: Without control, error doubles in
read.end: Gap after 0.6 s
read.t: Control lost after
okk: not lost
say.still: With no error at all, it just stays there. In the real world <em>there is always some error</em>, so try another starting value.
say.stick: The gap got a little smaller, so the pull got stronger. After {t} ms the magnet <em>stuck to the track</em>.
say.fall: The gap got a little wider, so the pull was too weak. After {t} ms the gap was two and a half times what it should be, and the magnet <em>had dropped away</em>.
say.hold: With the current adjusted, the magnet <em>returned to the intended gap</em> and stayed there.
say.move: Control was not lost, but after 0.6 seconds it <em>had not settled</em>. The error is still up to {e} mm.
:::

With a gap of 10 millimetres and no control, the error doubles every {=ch9.dbl} milliseconds, far too fast for a person to react. The formula also says that the smaller the gap, the faster the doubling. With control on, two things are needed. First, the response to the error must be greater than 1: when the gap is 1 per cent too wide, the current must rise by more than 1 per cent to make up for the weaker pull. Second, the controller must also watch how fast the error is changing and ease off early, or the magnet bobs up and down for ever. This is the same recipe that [[inverted-pendulum#step4|keeps a two-wheeled robot standing]].

The second kind is the superconducting maglev that Japan is building. Coils on the train are cooled to about minus 269 degrees Celsius, where their electrical resistance all but vanishes, and they become very strong magnets. As they race past coils in the walls, the magnetic field through those coils changes, which [[electromagnetic-induction#step2|induces a current]], and the field of that current holds the train in the middle. If the train sinks, the lift grows, so nothing has to be adjusted from moment to moment. The price is that it cannot float when it is slow. According to a Japanese government article from 2017, the train runs on rubber tyres until about 160 km/h.

In neither kind do wheels drive the train. It moves by **linear motor**: imagine cutting open the ring of coils in an electric motor and laying it flat along the track. The magnetic field runs along the track and pulls the train with it.

With no wheels there is no wear on wheel and rail, and no hunting. But the air resistance is all still there, and at high speed that is most of the resistance. A maglev cannot use ordinary railway lines either. The whole route has to be built new.

The model has one magnet and only up-and-down motion. It measures without delay, and ignores the fact that the current in a coil cannot change instantly. A real system has to deal with that, as well as with a track that flexes and many magnets working together. {.take}

## What is the fastest train in the world? (December 2026) {#ch10}

::: strings
toc: Frontier: the fastest trains
:::

Ask three questions about any speed record: were there people on board, does it run like that every day, and how far did it go? Passenger service, a record run and a small test sled give three different kinds of number. {.law}

What follows was checked up to 24 December 2026.

::: diagram dg-speed keys=dg.speed
cap: Figure 9. Some speeds you may come across, in km/h, with bars drawn to scale. The colours show what kind of number each one is.
aria: Eight horizontal bars from short to long: three hundred and fifty, four hundred, four hundred and fifty-three, five hundred and five, five hundred and seventy-five, six hundred and three, seven hundred and eight hundred.
a: 350  China, daily service
b: 400  CR450, planned service
c: 453  CR450, on test, 2025
d: 505  Japan’s Chuo maglev, planned
e: 575  French TGV, record run, 2007
f: 603  Japan’s maglev, record run, 2015
g: 700  one-tonne test sled, 2025
h: 800  1.1-tonne test vehicle, 2025
s: daily service
p: planned
t: train on test
x: small test vehicle
:::

### Established {#h.est .sub3}

- **Everyday service.** China’s CR400 trains carry passengers at 350 km/h. Shanghai’s maglev used to reach about 430 km/h. A travel guide updated in July 2026 says its daily top speed has been 300 since May 2021. I found no notice from the operator, so treat that as second-hand. {#e1}
- **The record on wheels.** On 3 April 2007 a modified French TGV reached about 575 km/h. It had larger wheels, a higher supply voltage and track and curves specially adjusted for the run. It shows that wheel on rail has a very high limit, not that a train could run like that every day. {#e2}
- **The record for a maglev with people aboard.** On 21 April 2015 Japan’s L0 Series reached 603 km/h on the Yamanashi test line. {#e3}

### Happening now {#h.now .sub3}

- **CR450.** On 5 December 2026 China’s national railway company announced that the CR450 design had been finalised, after 70 type tests on complete trains and 600,000 kilometres of running trials. The aim is passenger service at 400 km/h. The company says that the train weighs about a tenth less than the CR400, meets about 22 per cent less resistance, and needs about the same distance for an emergency stop from 400 as the CR400 does from 350. These are the maker’s and operator’s own figures. No date for passenger service has been announced. {#n1}
- **Japan’s Chuo line.** The planned top speed is 505 km/h. Tokyo to Nagoya was to open in 2027 and has been delayed. In October 2025 the operator, JR Central, raised its cost estimate to 11 trillion yen, on the working assumption of opening in 2035. In July 2026 Shizuoka Prefecture agreed to the work within its borders. Going by how long that work will take, Nippon.com puts the earliest opening at 2036. On 18 November the company said it would not announce an opening date until 2027. {#n2}

### Small vehicles in the laboratory {#h.lab .sub3}

- **700 and 800 km/h.** On 25 December 2025 China’s Science and Technology Daily reported that the National University of Defense Technology had taken a test vehicle of about one tonne to 700 km/h in two seconds, on a 400-metre line. A day later the same newspaper reported that the East Lake Laboratory in Hubei had taken a 1.11-tonne model train to 800 km/h in 5.3 seconds, on a one-kilometre line. Nobody was on board, and these are not trains. They test short bursts of very powerful propulsion and levitation. {#c1}

Beyond this, the main enemy is air. Resistance grows roughly with the square of the speed, so at 400 km/h it is about {=ch10.drag} times what it is at 350, and the power to overcome it about {=ch10.pow} times. That is why some people want to run trains inside tubes with the air pumped out. No such line carries passengers yet.

This chapter will go out of date first. Records are announced by those who set them, and are not all measured in the same way. {.take}

## What can you hear and feel on a train? {#ch11}

::: strings
toc: Listen and look on board
:::

A train tells you about its track and wheels all the time, once you know which chapter each sound and movement belongs to. {.law}

{.qs}
- **A steady “clickety-clack”.** Wheels are crossing rail joints (Chapter 7). If you know the length of each rail, you can measure your speed. For 25-metre rails, the number of clacks in 90 seconds is your speed in km/h. Two axles close together make a quick double beat: count it as one. {#q1}
- **Quiet all the way.** You are probably on welded rail. {#q2}
- **A squeal on a tight curve.** Flange and tread are sliding on the rail as they roll (Chapter 3). Some tight curves have a device that greases the rail, mainly to reduce wear, and it also cuts the noise. {#q3}
- **A gentle sway on straight track.** Once or twice a second and soon gone, it is the weave from Chapter 2, held down by springs and dampers. {#q4}
- **The water in your cup on a curve.** If its surface stays level with the table, the banking is just right. If it stands higher on the outside, you are going faster than the balance speed (Chapter 4). {#q5}
- **A tilted carriage when you stop on a curve.** The banking is still there, but nothing now pushes you outwards to cancel it (Chapter 4). {#q6}
- **Delays on a very hot day.** The rails are too hot, and trains are running slower (Chapter 7). {#q7}
- **Wheels in a museum.** You can see it without touching: the tread slopes and shines from wear, and a rounded corner joins it to the flange. {#q8}
- **On the platform.** Stay behind the yellow line, and never step onto the track to look at any of this. Trains are faster and quieter than you think, and take far longer to stop. {#q9}

In short: tapered wheels fixed to one axle let a train find the middle with nobody steering. The same taper makes it sway, so it needs springs. Flanges, banking, welded rails and sharp-edged stones each guard a part of what is left. {#sum .sum}

::: footer
**Sources** (all opened on 2026-12-24 unless noted). Wheel taper, flange gap, model-track experiments, hunting, the conflict between curving and stability, comfort limit, tilt angles and tilting trains: A. H. Wickens, *Dynamics and the Advanced Passenger Train*, as reproduced on apt-p.com. The remark about Stephenson in 1821 also comes from there; I did not find the original. The 1 in 20 taper and the size of the contact: Practical Engineering, *Why Are Rails Shaped Like That?*, 2023. Klingel’s 1883 formula: M. Antali, G. Stepan and S. J. Hogan, *Kinematic oscillations of railway wheelsets*, 2015 manuscript. Axle data and critical speed: R. Meisinger, *Curving simulation and stability of a creep-controlled wheelset for high speed rail-vehicles*, J. Braz. Soc. Mech. Sci. 21(3), 1999. Wheels that turn separately: the same paper. The work of Carter, Matsudaira and Wickens: a 2020 review in *Multibody System Dynamics* (doi 10.1007/s11044-020-09735-z).

Banking and speed, and the four duties of ballast: US federal rules, 49 CFR 213.57, 213.103 and Appendix A. Chinese standards for radius, slab track and settlement: World Bank, *China’s High-Speed Rail Development*, 2019, Chinese edition. Nadal: J. Nadal, *Théorie de la stabilité des locomotives*, part 2, *Annales des Mines*, series 9, volume 10, 1896, pages 274 to 277. The formula used today, and the 0.66: a paper from the Volpe Center of the US Department of Transportation (rosap.ntl.bts.gov, dot/9128). Ordsall Lane: RAIB report 07/2014. Doncaster: RAIB safety digest 04/2019. Lewisham: RAIB report 04/2018, in full. Philadelphia: NTSB report RAR-16/02, 2016. Causes of derailments: X. Liu and others, IHHA 2013.

Rail temperature, white paint and cost: two explainer pages by Network Rail. Thermal expansion of steel: Engineering ToolBox. Ballast: B. Indraratna and others, *Ground Improvement* 10(3), 2006; Y. Guo and others, *Construction and Building Materials* 344, 2022. Maglev: the Japanese government’s *Tomodachi*, spring 2017; IEEE Spectrum, *Faster Than a Speeding Bullet Train*; a Tufts University electrical engineering handbook. CR450: CGTN and Global Times, 2026-12-05; the 453 km/h test: Xinhua, 2025-10-21. TGV: Associated Press, 2007-04-03 (given as 357.2 miles per hour). Japan’s maglev record: Guinness World Records. The Chuo line: Nippon.com, 2026-07-30, and a Kyodo report carried by Bernama, 2026-11-18. 700 km/h: Science and Technology Daily, 2025-12-25. 800 km/h: Science and Technology Daily, 2025-12-26. Shanghai’s present limit: the travel guide Wander in China, updated 2026-07-30.

**Models.** Chapters 2 and 3: cones rolling without slipping. Chapter 4: forces on a rigid carriage in a plane, with a centre of gravity 1.6 metres up, which I chose. Chapter 5: one axle free to shift and to turn, linear creep, fourth-order Runge–Kutta steps, with the critical speed from Routh’s test. Chapter 6: Nadal’s formula in its present form. Chapter 7: elastic modulus × expansion × temperature change. Chapter 9: pull proportional to the square of current ÷ gap, with control on the error and its rate of change. Contact points are 1.5 metres apart.

Written by Claude Code (claude-opus-5-6). For understanding the principles only, not engineering or safety advice.
:::
