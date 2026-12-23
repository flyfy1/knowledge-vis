---
lang: en
title: How Do Planes Fly? Lift, Stall and Drag Explained · A Hands-on Essay
desc: Planes fly because their wings keep pushing air down, and the air pushes back up. What makes lift, why the equal-time story is wrong, and why planes stall.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.deg: {v}°
u.ms: {v} m/s
u.m: {v} m
u.km: {v} km
u.t: {v} t
u.kg: {v} kg
u.kn: {v} kN
u.n: {v} N
u.g: {v} ×
u.chord: {v} chords
u.hour: {v} h
u.whkg: {v} Wh/kg
inf: infinite
na: not possible
:::

# How Do Planes Fly? {#hero}

::: strings
kicker: Engineering & Control · Flight · A hands-on essay
:::

Hundreds of tonnes of metal.<br>What is the air doing to hold it up? {.sub}

**A plane flies because its wings, moving forward, keep pushing air down, and the air pushes the wings up with an equal force.** On the surface of the wing, that force shows up as higher pressure below than above. “Pushing air down” and “a pressure difference” are two ways of keeping the books on one force; both are right, and they give the same number. What is wrong is a different and very popular story: that the path over the top is longer, so the air there must hurry to reach the back edge at the same moment as the air below. Chapter 1 knocks that down with a race. Chapters 2 and 3 explain where lift comes from, and Chapter 4 when it suddenly runs short. Chapters 5 to 7 add up the drag: why wings are long and thin, and how far a plane can go with no engines. Chapters 8 and 9 cover jet engines and range. Chapter 10 looks at the frontier, and Chapter 11 is a list of things you can check from a window seat. {.lead}

This essay was written by an AI. The numbers in the models are computed live by code on this page; the aircraft figures are typical round values, not any particular type. Each chapter ends by saying what its model leaves out. If force and acceleration are rusty, start with [[newton-laws#step4|the “you push it, it pushes you” step of Newton’s laws]]; for pressure, see [[pressure#step3|the step on the atmosphere in the pressure lesson]]. {.note}

## Why does air move faster over a wing? The usual answer is wrong {#ch1}

::: strings
toc: What the usual answer gets wrong
:::

Air over the top really is faster, but it is under no obligation to meet the air below at the back edge. It gets there first, by a wide margin. {.law}

You have probably met this explanation. The top of a wing is curved, so the path over it is longer. The air splits at the front and has to meet up again at the back. The upper stream has further to go, so it goes faster; faster air has lower pressure; the wing is sucked upwards.

Two of those claims are fine. The top air is faster, and along a streamline, ignoring friction, faster air does have lower pressure: that is **Bernoulli’s principle**. The broken link is the one in the middle. The two streams never agreed to meet at the back. No law of physics makes separated neighbours meet again.

Check the numbers first. On this chapter’s default wing, measured from the front edge, the upper surface is only {=ch1.pathPct}% longer than the lower one. If the air on top really went faster by just that much, the lift coefficient would be about {=ch1.clEq}. (The **lift coefficient** is a number without units that says how much lift a given wing area makes at a given speed and air density.) A 70-tonne airliner in cruise needs about {=ch1.clNeed}, roughly {=ch1.short} times as much. On the equal-time account it would never leave the ground.

There are everyday counterexamples too. Aerobatic planes fly upside down, with the curved side underneath. A paper plane’s wing is a flat sheet, the same length above and below, and it still glides.

::: diagram dg-race keys=dg.race
cap: Fig. 1  Top: the popular story, with both sides arriving together. Bottom: positions computed from this chapter’s model at its default settings. When the upper air reaches the back edge, the lower air is still about a third of a chord behind. (The chord is the distance from the front edge to the back edge.)
aria: Two wing sections, one above the other. In the first, the air parcels above and below are both at the back edge. In the second, the upper parcel is at the back edge while the lower one is still under the rear half of the wing.
myth: The popular story: a tie ✗
real: What happens: top wins ✓
up: air above
lo: air below
:::

The model below uses a flow that can be solved exactly. A line of air parcels sets off together, one chord ahead of the wing. Watch how they get past it.

::: lab ch1-model
model.title: An air race: who reaches the back edge first?
model.how: Press “Start again” and watch once, then change the angle of attack and the camber (how curved the wing is). Cyan air goes over the top, gold goes underneath. See whether the two ever line up again behind the wing.
ctl.alpha: Angle of attack
ctl.kap: Camber
btn.play: Start again
cv.aria: Animated flow round a wing section. Cyan parcels pass above, gold parcels pass below, and the upper ones reach the back edge first
cv.up: over the top
cv.lo: underneath
read.up: Time to the back edge, just above the wing
read.lo: Time to the back edge, just below the wing
read.cl: Lift coefficient of this flow
read.eq: Lift coefficient from the equal-time story
say.lead: When the upper air reaches the back edge, the lower air is <em>{d}% of a chord</em> behind, and it never catches up.
say.none: The two arrive almost together, and now there is almost no lift. <em>The equal-time story only fits a wing that makes no lift.</em>
say.neg: The angle is so low that lift points down. Now the lower air wins, by <em>{d}% of a chord</em>.
:::

At the default settings the upper parcel takes {=ch1.up} time units to reach the back edge and the lower one {=ch1.lo}. (One unit is the time distant air needs to travel one chord.) When the first arrives, the second is still {=ch1.behind}% of a chord behind. Set both the angle and the camber to zero and they do arrive together, but the lift has gone too.

So the question has to be turned round. Forget why they should arrive together; ask what makes the upper air so much faster. Chapter 3 answers that. First, the total bill for lift.

The air in this model has no viscosity and cannot be compressed, and the wing is infinitely long. A real wing also carries a very thin layer of air slowed by the surface, so parcels right against the skin lag. At ordinary angles, though, smoke lines in wind tunnels show the same thing: the top gets there first. For what Bernoulli’s principle does say, and how it is often misread, see [[how-fluids-flow#ch4|Bernoulli's Principle, and Laminar vs Turbulent Flow, chapter 4]]. {.take}

## How do wings generate lift: pressure difference, or pushing air down? {#ch2}

::: strings
toc: Pressure, or pushing air down?
:::

The wing pushes the air down, so the air pushes the wing up. The pressure difference is how that force acts on the wing; the downward flow is what the same force leaves behind in the air. {.law}

Hold your hand out of a moving car’s window with the palm tilted up a little, and it is lifted. You feel more pressure on the palm. Somebody in the back seat who put a hand behind and just below yours would feel the wind blowing downwards: that is momentum. Nobody asks whether it was “really” the pressure on the palm or the deflected wind that raised your hand.

A wing is the same. Start with the **pressure account**: lift is the pressure below minus the pressure above, times the area. For a 70-tonne airliner with 125 square metres of wing, the average difference is {=ch2.press} kilopascals, about {=ch2.sea}% of atmospheric pressure at sea level. So small a difference can hold up a whole aircraft because the atmosphere presses hard to begin with, and the wing is large.

Now the **momentum account**: a force equals the momentum handed over each second (see [[momentum-collision#step1|the lesson on momentum and collisions]]). The same airliner has a span of {=ch6.b} metres and flies at 230 metres per second, 11 kilometres up. A handy way to do the sum is to treat the air it affects as a round tube whose diameter is the wingspan. About {=ch2.air} tonnes of air pass through that tube every second. The plane only has to send it off downwards at {=ch2.w} metres per second, and the reaction is exactly the weight of 70 tonnes.

::: diagram dg-two keys=dg.two
cap: Fig. 2  Two accounts of the same lift. Top: kept at the wing’s surface, with low pressure above and high pressure below. Bottom: kept in the air, which arrives level and leaves tilted slightly down. Schematic, not to scale.
aria: The upper half shows a wing section with arrows pointing outwards from the top surface for suction and upwards on the lower surface for pressure. The lower half shows the same wing with level flow arriving from the left and flow leaving downwards on the right, and an upward force on the wing.
prs: Pressure account: at the surface
low: low pressure
high: high pressure
mom: Momentum account: in the air
in: arrives level
out: leaves downward
lift: lift
:::

It is not just that both accounts have a point. You can convert one into the other. Draw an imaginary box round the wing. The total force on the air inside equals the net momentum flowing out of the box each second. The wing pushes the air in the box down, and that push has two ways out: part of it leaves as downward momentum through the front and back faces, and the rest is carried by a pressure difference between the top and bottom of the box. The shape of the box decides the split. The total is always the lift.

::: lab ch2-model
model.title: One lift, booked with different boxes
model.how: Drag the length and height of the box. Cyan arrows show the vertical speed of air crossing the front and back faces; red arrows show the pressure change on the top and bottom faces (pulling up, pushing up). Watch the shares trade places while the sum stays put. The wing is drawn larger than life, and arrow lengths show relative size only.
ctl.x: Box reach, front and back
ctl.h: Box reach, up and down
cv.aria: A wing at the centre of a rectangular box. Vertical speed arrows on the left and right faces and pressure arrows on the top and bottom faces change size with the shape of the box
cv.mom: momentum
cv.prs: pressure
read.mom: Carried by downward momentum
read.prs: Carried by pressure on the box
read.sum: Total
say.mom: A tall, narrow box: <em>{m}%</em> of the lift shows up as downward momentum. With only this box to go on, you would say that lift is pushing air down.
say.prs: A long, flat box: <em>{p}%</em> of the lift shows up as pressure. With only this box to go on, you would say that lift is a pressure difference.
say.even: A box neither tall nor flat: momentum <em>{m}%</em>, pressure <em>{p}%</em>. The lift has not changed, only the place where you do the books.
:::

Make the box ten times as tall as it is long and {=ch2.tall}% of the lift appears as momentum. Make it ten times as long as it is tall and {=ch2.wide}% appears as pressure. A square box gives exactly half and half. So the quarrel between “Newton” and “Bernoulli” has no winner: each side measured the same force in a different place.

Follow the air all the way to the ground and the books close. The plane pushes air down, that air pushes the air beneath it, and in the end the push reaches the ground as a very faint rise in pressure spread over a huge area. Add it up over all that ground and you get the weight of the plane. The plane has not escaped the support of the Earth. It is standing on the ground, with air in between.

The tube as wide as the wingspan is an equivalent for a long, slender wing (it holds when lift is spread along the span in an elliptical pattern); there is no sharp-edged tube in the sky. The box model treats the wing as a point seen from far away, on a slice of an infinitely long wing, and it is inaccurate for small boxes, which is why the sliders start at 2 chords. {.take}

## What makes the air above a wing faster? {#ch3}

::: strings
toc: What makes the top faster
:::

The sharp back edge forces the air to leave the wing smoothly, and that condition fixes a “circulation” round the wing. Circulation runs with the stream above and against it below, so the top is fast and the bottom slow. {.law}

Hold the back of a spoon against a stream from the tap. The water bends round the curved back, and the spoon is drawn into the stream. (A jet from a tap is not quite the air round a wing, but in both cases turning takes a force.) When air follows a curved surface, something must pull it towards the inside of the bend, and the only thing available is pressure: just above the wing it has to be lower than it is further away. Air ahead of the wing is heading into that low pressure, so it speeds up. “Faster” and “lower pressure” come together; neither is the sole cause of the other.

But how much lower, and how much faster? If you write down the equations for a flow with no viscosity, there turns out to be more than one answer. You can add a loop of rotation of any strength round the wing and the equations still hold. The strength of that loop is the **circulation**, written Γ (add up the velocity along a closed path round the wing). Each Γ comes with its own lift:

**Lift per metre of span = air density × flight speed × Γ**

This is the **Kutta–Joukowski theorem**. If the circulation is zero the lift is zero, however curved or tilted the wing may be.

::: diagram dg-circ keys=dg.circ
cap: Fig. 3  How circulation makes a speed difference. Take an even stream and add a clockwise loop. Above, the two arrows point the same way and add up; below, they oppose and partly cancel. Schematic, not to scale.
aria: Three rows. In the first, equal arrows point right above and below. In the second, the upper arrow points right and the lower one left. In the third, the upper arrow is long and the lower one short.
flow: an even stream
circ: + a loop of circulation
sum: = fast above, slow below
:::

How does nature choose one Γ? Look at the back edge. With the wrong circulation, air from below would have to whip round the sharp edge onto the upper surface. Going round a sharp corner takes infinite speed, and real air, which has viscosity, cannot do it. So in the first instant of motion the back edge sheds a vortex, and the wing is left with an equal and opposite circulation, which settles when the streams above and below can both leave the edge smoothly. This is the **Kutta condition**.

::: lab ch3-model
model.title: Turn the circulation yourself and find the smooth back edge
model.how: Drag the circulation down to zero and see where the rear dividing point goes. Then raise it until that point sits exactly on the back edge. Cyan lines are suction, red lines are pressure, and longer means stronger; white lines are streamlines.
ctl.gk: Circulation (share of the smooth value)
ctl.alpha: Angle of attack
btn.kutta: Make the back edge smooth
cv.aria: Streamlines and surface pressure round a wing section. As circulation changes, the rear dividing point moves along the surface; at the smooth value it sits on the back edge
cv.suc: suction
cv.push: pressure
read.cl: Lift coefficient
read.gk: Circulation
read.rear: Rear dividing point to back edge
read.edge: Speed at the back edge
say.kutta: The two streams meet and leave the back edge smoothly. This is the solution nature picks, with a lift coefficient of <em>{cl}</em>.
say.low: Too little circulation: air from below has to whip round the sharp edge to the top, where the speed is infinite. <em>The equations allow it; real air does not.</em>
say.high: Too much circulation: air from above whips round the sharp edge to the underside, and the speed there is infinite again.
say.zero: No circulation: the wing is tilted and may be curved, yet the lift is exactly <em>0</em>.
:::

With the Kutta condition, the default wing has a lift coefficient of {=ch3.cl}. Bring the angle down to zero and the camber still gives {=ch3.cl0}; take the camber away as well and it is {=ch3.sym0}. Camber and angle of attack do the same job: they make the air leave the wing heading down. That is why a flat plate can fly, and why an upside-down wing can too if it is tilted enough.

Now look back at the race in Chapter 1. The upper air wins because there is circulation. More circulation means a bigger lead, and more lift.

This is a **Joukowski aerofoil**: a simple formula turns a circle into a wing shape, and because the flow round a circle has an exact solution, so does the flow round the wing. Its limits matter. It assumes air with no viscosity that cannot be compressed and that follows the surface everywhere, and the Kutta condition is put in by hand to stand for what viscosity does at the back edge. So it cannot give drag (the answer comes out as exactly zero), and it **cannot predict a stall**: however steep the angle, it only says that lift goes on rising. For real wing sections it is useful at small angles, while the flow stays attached, usually up to somewhere around ten degrees. Beyond that you need the next chapter. {.take}

## Why do planes stall? {#ch4}

::: strings
toc: Angle of attack and stall
:::

A larger angle of attack gives more lift, but only up to a critical angle. Past it, the air over the top can no longer follow the wing, and lift falls. A stall means the angle is too large. It says nothing about whether the engine is running. {.law}

Take a corner in a car. The more you turn the wheel, the tighter the turn, until the tyres lose their grip; after that, more steering does nothing and the car slides wide. The air on top of a wing has a limit to its grip as well.

The **angle of attack** is the angle between the wing and the oncoming air. It is not the angle between the nose and the horizon. As it grows, the suction near the front of the upper surface becomes intense, and air flowing from there to the back edge is going from low pressure to high, like pushing a bicycle uphill. The thin layer next to the surface (the **boundary layer**) has already been tired out by friction. If the hill is too steep it slows, stops, even runs backwards. The flow leaves the surface and a broad region of confused air forms behind. That is a **stall**.

::: diagram dg-stall keys=dg.stall
cap: Fig. 4  Top: at a modest angle the flow follows the surface to the back edge. Bottom: at too large an angle it leaves near the front, with a churning separated region behind. Schematic, not to scale.
aria: In the upper picture streamlines follow the top of the wing to the back edge. In the lower picture the wing is steeply tilted, the flow leaves the surface near the front, and there is a region of swirls above the wing.
ok: Small angle: the flow follows the wing
bad: Too steep: the flow breaks away
sep: separated air
:::

The model in the last chapter cannot see any of this, because it has no boundary layer. So the lift curve below is a different kind of thing. The dashed line is the no-viscosity theory, which climbs for ever. The solid line is an empirical curve drawn to resemble a light aircraft’s wing, with a peak near {=ch4.aMax}° and a maximum lift coefficient of {=ch4.cMax}. **We put the stall in; the model did not predict it.** For a real aircraft this curve is measured in wind tunnels and test flights.

::: lab ch4-model
model.title: A light aircraft: how steep a wing do you need at this speed?
model.how: The plane weighs 1.1 tonnes, has 16.2 square metres of wing and holds its height. (Typical round values, not a particular type.) First slow it down gradually and watch the gold dot climb the curve. Then go back to 40 metres per second and steepen the bank of a turn. The red area is the stall, where the dashed line no longer means anything.
ctl.v: Airspeed
ctl.bank: Bank angle in a turn
ctl.h: Altitude
cv.aria: Lift coefficient against angle of attack. The dashed no-viscosity line keeps rising; the solid empirical curve peaks near 16 degrees and falls. A gold dot marks the current flight condition and a red area marks the stall
cv.x: angle of attack (degrees)
cv.y: lift coefficient
cv.inv: no-viscosity theory
cv.real: like a real wing
read.cl: Lift coefficient needed
read.alpha: Angle of attack needed
read.n: Load on the wing (× weight)
read.vs: Stall speed right now
say.ok: An angle of <em>{a}°</em> is enough. There is margin before the stall.
say.near: It needs <em>{a}°</em>, close to the limit. A little slower, or a slightly tighter turn, and the wing cannot carry it.
say.stall: The lift coefficient needed is {cl}, and the most this wing can give is {max}. <em>Stall: no angle of attack will hold it up.</em>
:::

In level flight, lift must equal weight, and lift goes with the square of the speed. The slower you fly, the larger the angle has to be: {=ch4.a50}° is enough at 50 metres per second, {=ch4.a30}° is needed at 30, and at {=ch4.vs} metres per second (about {=ch4.vsk} km/h) nothing is left. That speed is the **stall speed**.

It is not a fixed number. In a turn the wing is tilted and some of the lift goes into turning, so there must be more of it. In a 60° bank the wing carries twice the weight, and the stall speed rises from {=ch4.vs} to {=ch4.vs60} metres per second. Thin air raises it too: at 3 kilometres it is {=ch4.vs3}. So a plane can stall at any speed and in any attitude, if the angle of attack is too large.

The cure sounds backwards: **push the nose down, reduce the angle**, and let the flow reattach. The report on Air France flight 447 in 2009 describes the opposite. The speed sensors iced over, the readings became unreliable, and the aircraft was pulled up into a stall. There were a few nose-down inputs, but none was held, and every valid reading of the angle of attack stayed above 35° all the way down to the Atlantic. The engines responded normally throughout.

Why do big planes have to fly faster? Double every dimension of a plane and its weight goes up 8 times while its wing area goes up only 4 (this is [[similarity-scaling#step2|the lesson on similarity and scaling]]). Every square metre has twice as much to carry, so the speed must rise by about 1.4 times. Sparrows, swans and airliners all sit roughly along that rule.

The model has a single lift curve that does not change with altitude or speed, and no flaps. Some real stalls are gentle and some abrupt, and they depend on the wing’s shape, on ice and on dirt. This chapter explains a principle; it is not flying instruction. For why the flow comes away from the surface, see [[how-fluids-flow#ch9|Bernoulli's Principle, and Laminar vs Turbulent Flow, chapter 9]]. {.take}

## What causes drag on an airplane? {#ch5}

::: strings
toc: The bill for lift and drag
:::

Drag has two parts. One is the price of shoving the airframe through the air, and it grows with speed. The other is the price of making lift, and it grows as you slow down. Total drag is lowest where the two are equal. {.law}

Anyone who cycles knows the first part: double your speed and the wind resistance goes up four times. If that were all, planes would save effort by flying as slowly as possible. But a plane also has to hold itself up, and going slower means pushing the air down harder. Stirring up air costs energy.

The first part is called **parasite drag**. It comes from air rubbing on the skin and from the churned-up wake behind the fuselage, landing gear and antennas. The second is **induced drag**, a by-product of lift: the wing sends air away with a downward speed, and the plane pays for that kinetic energy. Double the speed and parasite drag goes up 4 times, while induced drag falls to a quarter.

::: diagram dg-forces keys=dg.forces
cap: Fig. 5  The four forces in steady level flight. Lift equals weight, thrust equals drag. Drag is only a fifteenth or so of lift, and is drawn longer than it should be. Schematic, not to scale.
aria: A plane seen from the side, with an upward arrow for lift, a downward arrow for weight, a forward arrow for thrust and a backward arrow for drag. The vertical arrows are much longer than the horizontal ones.
lift: lift
weight: weight
thrust: thrust
drag: drag
:::

With our airliner’s numbers, parasite drag in cruise is about {=ch5.dp} kilonewtons and induced drag about {=ch5.di}, {=ch5.d} in all, while the weight held up is {=ch5.w}. The ratio of lift to drag is {=ch5.ld}. This **lift-to-drag ratio** is the single most important number about an aircraft: one part of thrust holds up seventeen parts of weight.

::: lab ch5-model
model.title: Two kinds of drag and the best speed
model.how: All three aircraft use typical round values, not a particular type. Pick one and drag the speed. Cyan is parasite drag, violet is induced drag, gold is the total, and the green dot is the speed of least drag. Then change the aspect ratio (span squared divided by wing area; higher means more slender) and the weight, and see how the dot moves.
seg.lbl: Aircraft
seg.liner: Airliner
seg.light: Light aircraft
seg.glider: Sailplane
ctl.v: Speed
ctl.ar: Aspect ratio
ctl.m: Weight
ctl.h: Altitude
cv.aria: Three curves of drag against speed. Parasite drag rises, induced drag falls, and the total is bowl-shaped with its lowest point marked in green
cv.x: speed (m/s)
cv.y: drag
cv.dp: parasite
cv.di: induced
cv.d: total
read.dp: Parasite drag
read.di: Induced drag
read.ld: Lift-to-drag ratio now
read.best: Best speed
read.max: Best lift-to-drag ratio
read.dist: Glide from here, engines off
say.slow: Slower than the best speed: the price of lift dominates. <em>Slow down further and drag goes up.</em>
say.fast: Faster than the best speed: most of the extra drag is brute shoving of air.
say.best: Close to the bottom of the bowl: the two kinds of drag are about equal, and the lift-to-drag ratio is <em>{ld}</em>.
say.stall: This is below the stall speed of the wing without flaps, so here the curve is only mathematics.
:::

The airliner’s best speed is {=ch5.vBest} metres per second, with a lift-to-drag ratio of {=ch5.ldMax}. Slow down from there to 160 and drag goes up, to {=ch5.d160} kilonewtons. The left side of the bowl is an awkward place to be: the slower you go, the more effort it takes, which needs care when landing.

Real airliners usually fly somewhat faster than the bottom of the bowl. Drag rises only a little, you arrive sooner, and as Chapter 9 shows, range depends on speed and lift-to-drag ratio multiplied together.

Writing drag as a constant plus the square of the lift coefficient is a good approximation, but it comes out too low near the stall and also near the speed of sound. At around eight-tenths of the speed of sound the air over an airliner’s wing goes supersonic in places, which adds **wave drag**, and that is not included here. So do not trust the right-hand end of the speed slider. {.take}

## Why are airplane wings long and thin? {#ch6}

::: strings
toc: Wingtip vortices and slender wings
:::

A longer span reaches more air each second, so each bit of air needs less of a push. Double the span and the price of lift falls to a quarter. {.law}

To push a boat away from the bank, a slow stroke with a big oar is easier than a frantic one with a spoon. Force is mass times change of speed, but energy goes with the square of the speed. Moving a lot of air gently is always the better bargain.

How much air a wing can reach is set by its span. Pressure is high below the wing and low above it, so at the tips air curls round from below to above, and each tip trails a **wingtip vortex**. Between the two, a whole sheet of air moves down; that is where the tube of air in Chapter 2 comes from. The wing is always flying in the sinking air it has made itself, so its lift leans back slightly, and the backward part is the induced drag.

::: diagram dg-vortex keys=dg.vortex
cap: Fig. 6  A plane seen from behind. Air curls from below the tips to above them and rolls up into two vortices, while the air in between sinks. Schematic, not to scale.
aria: A plane from directly behind, with a vortex at each wingtip. Arrows show air rising outside the tips and sinking behind the wing.
low: low pressure
high: high pressure
down: air in between sinks
vort: tip vortex
:::

Take the same airliner. With a span of {=ch6.b} metres its ideal induced drag is about {=ch6.diHalf} kilonewtons. Double the span at the same weight and speed, and {=ch6.diDouble} are left. Go back to [[#ch5|the model in Chapter 5]] and drag the airliner’s aspect ratio from 10 to 20: the best lift-to-drag ratio climbs from {=ch5.ldMax} to {=ch6.ld20}. Sailplanes and albatrosses have extravagantly slender wings for the same reason.

Then why not make every wing longer? Because a wing is a beam held at one end. Lift is spread along it, and the longer the arm, the greater the bending at the root and the heavier the structure. Scale it up and its own weight grows faster than its strength, which is the same argument as [[why-bridges-stand#ch5|the limit on span in “Why Bridges Stand”]]. Airport gates are a hard limit too. **Winglets** are a compromise: by turning the tip upwards they weaken the vortices a little without taking up much more width.

Tip vortices do not vanish at once. Those behind a heavy aircraft can linger for minutes and are strong enough to roll a small plane over, so aircraft following a heavy jet to land or take off keep a longer gap. Geese and some other migrating birds put them to use: they fly in the rising air just outside the tip of the bird in front, and work a little less.

“Double the span, a quarter of the drag” is an ideal result at fixed weight and speed. A longer wing is also heavier, and its skin area and structure change with it, so the real gain is much smaller. {.take}

## How far can a plane glide without engines? {#ch7}

::: strings
toc: How far with no engines
:::

A plane without power does not drop; it slides downhill. The metres it goes forward for each metre it goes down are exactly its lift-to-drag ratio. {.law}

At the top of a hill you can stop pedalling and still roll down. A plane without power is also coasting downhill, on a slope of its own choosing: with the nose slightly low, the small part of its weight that points along the path just balances the drag. It is spending height. This is [[mechanical-energy#step2|the energy ledger with friction in it]]: each metre forward, drag takes a little energy, and losing height pays for it.

::: diagram dg-glide keys=dg.glide
cap: Fig. 7  Gliding is rolling down a very gentle hill. Distance forward compared with height lost is the same as lift compared with drag. The slope is drawn steeper than it is.
aria: A plane slides down a sloping line. The vertical side is labelled height lost and the horizontal side distance covered. The slope is gentle.
h: height
d: distance = height × lift/drag
path: glide path
:::

With Chapter 5’s numbers, an airliner that loses all power at 11 kilometres can glide about {=ch7.liner} kilometres at its best speed. It sinks at about {=ch7.sink} metres per second at first, and about {=ch7.sink0} near the ground, where the air is denser. A light aircraft has a ratio of about {=ch7.light}. A high-performance sailplane manages about {=ch7.glider}, so from 1.5 kilometres it can cover about {=ch7.gliderKm}, and rising air can win the height back.

It has happened for real. In 2001 an Airbus A330, Air Transat flight 236, lost both engines over the Atlantic after a fuel leak. It glided about 120 kilometres to the Azores, and everyone on board survived. In 2009, US Airways flight 1549 hit a flock of birds soon after leaving New York. It was less than a kilometre up, so it could not glide far, and the captain chose the Hudson River. Height is distance you can spend.

Does a heavier plane glide less far? In [[#ch5|the Chapter 5 model]], cut the airliner from 70 tonnes to 50. The best lift-to-drag ratio does not change at all. What changes is the best speed, from {=ch7.v70} to {=ch7.v50} metres per second. The heavier plane glides just as far and gets there sooner. Racing sailplanes sometimes carry water for exactly this reason.

One common instinct is wrong: if the runway looks out of reach, raise the nose. That takes the plane below its best speed, induced drag rises, and it falls shorter; keep pulling and you meet the stall of Chapter 4.

This assumes no wind and a constant lift-to-drag ratio, and it leaves out the height used for turning, lowering the gear and lining up with a runway. Stopped engines add drag of their own. The real distance would be shorter than {=ch7.liner} kilometres. {.take}

## How do jet engines produce thrust? {#ch8}

::: strings
toc: How jet engines make thrust
:::

An engine does what a wing does, in another direction: it pushes air back and is pushed forward. Moving a lot of air and speeding each bit up only slightly uses the least fuel. {.law}

Stand on a skateboard and throw things backwards, and you roll forwards. A slow heave of a heavy ball and a furious throw of a small stone can give the same push, but the stone tires you out far more.

A jet engine takes in air, compresses it, burns fuel in it, lets the hot gas expand through a turbine and sends it out of the back. The turbine drives the compressor and the fan at the front. Thrust is the mass of air passing through each second times the speed added to it. The jet does not need anything behind it to push against; it works in very thin air too. A rocket takes in no air at all: everything it throws back it has carried with it; see [[how-rockets-reach-orbit#ch1|How Do Rockets Work in Space?, chapter 1]].

The airliner of Chapter 5 needs about {=ch5.d} kilonewtons. Using just 80 kilograms of air a second, each bit must be sped up by {=ch8.dv1} metres per second. With 400 kilograms, {=ch8.dv2} is enough. The thrust is the same, but the kinetic energy left behind in the air differs by {=ch8.waste} times. The share of the work that goes into moving the plane is the **propulsive efficiency**: {=ch8.eff1}% in the first case, {=ch8.eff2}% in the second.

::: diagram dg-fan keys=dg.fan
cap: Fig. 8  A turbofan cut open. Most of the air passes only through the fan and round the outside (gold). A small part enters the core, where it is compressed, burned and used to turn the turbine (red). Schematic, not to scale.
aria: A section through an engine. A large fan is on the left, gold arrows run round the outside of the core, the core contains compressor, burner and turbine in order, and red arrows leave at the back.
fan: fan
comp: squeeze
burn: burn
turb: turbine
by: bypass: lots of air, slower
core: core: little air, hot and fast
:::

That is why airliner engines today are **turbofans**. There is a huge fan at the front, and most of the air gets just one push from it and goes round the core. The ratio of air going round to air going through is the **bypass ratio**. Early jet airliners relied almost entirely on the core and had low ratios; new engines are at roughly 9 to 12. This is why engines keep getting fatter, and one reason airliners have become quieter.

The energy in the fuel has to pass two gates to become thrust. The first turns heat into work, and has a ceiling of the kind set by [[carnot-cycle#step4|the Carnot cycle]]. That is why engineers keep raising the burning temperature, and why turbine blades work in gas hotter than their own melting point, kept alive by cool air passed through them. The second is the propulsive efficiency above. Together, a modern airliner turns somewhere between a third and four-tenths of its fuel energy into useful work.

This is also where height pays off. In the thin air at 11 kilometres, the same weight has its lowest drag at a higher speed. There, 230 metres per second is already {=ch8.sound} times the speed of sound, and going faster means paying the wave drag of Chapter 5. That is why airliners have cruised at much the same speed for decades.

We counted only the momentum of the air. We left out the mass of fuel added and the small extra thrust when the pressure at the nozzle differs from the air outside. A bigger fan also means a heavier, draggier housing, so a higher bypass ratio is not always better. {.take}

## How far can a plane fly on its fuel? {#ch9}

::: strings
toc: The range equation
:::

Range is three things multiplied together: how well the engine turns fuel into work, the lift-to-drag ratio, and (through a logarithm) the share of take-off weight that is fuel. Burning fuel makes the plane lighter, so the further it goes, the less it burns. {.law}

Go hiking with a pack full of water, drinking as you walk, and the pack is lighter in the afternoon. Planes work like that too. Fuel can be three- or four-tenths of a long-haul airliner’s weight at take-off, and most of it is gone at landing.

The energy needed for each metre is the drag, which is weight divided by the lift-to-drag ratio. Since the weight keeps falling, adding up the whole trip gives a logarithm ([[exponents-logarithms|what a logarithm is]]; the rocket equation has the same one, see [[how-rockets-reach-orbit#ch2|How Do Rockets Work in Space?, chapter 2]]). This is the **Breguet range equation**:

**Range = energy per kilogram of fuel × overall efficiency × lift-to-drag ratio ÷ g × ln(take-off weight ÷ landing weight)**

::: lab ch9-model
model.title: Fly the whole trip: kerosene and batteries
model.how: The lift-to-drag ratio, efficiencies and battery figure are assumed typical values. Start with kerosene and drag the fuel share. Then switch to batteries and see how far the same weight takes you. The curves show the plane’s weight against distance; the grey dashed line supposes the weight never fell. Notice that the battery line is flat, and very short.
seg.lbl: Energy source
seg.jet: Kerosene
seg.batt: Battery
ctl.frac: Energy share of take-off weight
ctl.ld: Lift-to-drag ratio
ctl.eb: Battery pack energy density
cv.aria: The plane’s weight as a share of take-off weight against distance flown. The kerosene curve falls gradually over a long distance, the battery is a very short level line, and a dashed line shows the range if weight never fell
cv.x: distance (km)
cv.y: weight (share of take-off)
cv.jet: kerosene
cv.batt: battery
cv.naive: if weight never fell
read.r: Range
read.t: Flight time
read.naive: Range if weight never fell
read.last: Energy use, last km against first
say.jet: It can fly <em>{r} km</em>. Getting lighter on the way adds {x}% compared with a constant weight.
say.batt: It can fly <em>{r} km</em>. The charge is used up but the battery is still there, so the plane lands as heavy as it took off.
:::

The default plane carries 25% of its weight as fuel and can fly {=ch9.r25} kilometres; its last kilometre takes only {=ch9.last}% as much fuel as its first. At 40% the range is {=ch9.r40}. Raise the lift-to-drag ratio by a tenth and, without another drop of fuel, it flies {=ch9.r10} kilometres further. That is why aircraft engineers will spend years on one per cent of drag.

Now switch to batteries. A kilogram of kerosene holds about {=ch9.dens} times the energy of a kilogram of battery pack. Electric motors are far more efficient and win some of that back, but batteries have a second handicap: they do not get lighter. Give them three-tenths of the take-off weight and the plane flies about {=ch9.batt} kilometres, before setting aside the reserve that the rules require. That is why electric aircraft are, for now, small and short-range.

The equation has no take-off or climb, no reserve fuel and no wind. Flights across the Pacific often take an hour or two longer one way than the other because of the westerlies high up (see [[atmospheric-circulation#step3|the lesson on atmospheric circulation]]). The overall efficiency is fixed at 34% for the jet and 72% for electric drive; both are assumed typical values. The 250 watt-hours per kilogram for the battery is a round assumption too, and you can change it with the slider. {.take}

## What will planes look like in the future? (2026) {#ch10}

::: strings
toc: The frontier
:::

The equations point to three routes: longer wings, bigger fans, lighter energy. Almost all of today’s frontier lies along them, and structure, airports and batteries decide how far each one goes. {.law}

The items below are sorted by strength of evidence. Project status was checked against public reports available on 22 December 2026. Most of the fuel savings are the developers’ own figures, and things change quickly, so look for the latest announcements.

### Established {#h.est .sub3}

- **Composites make wings more slender.** Carbon fibre is lighter than aluminium for its strength, so the newest wide-body airliners have longer, thinner wings that visibly bend upwards in flight. Boeing’s 777X goes a step further: its wingtips fold up on the ground so that it fits existing gates. As of Boeing’s July 2026 update it was still being certified, with first delivery expected in 2027. {#e1}
- **Big fans driven through gears.** Put a reduction gearbox between fan and turbine, and the big fan can turn slowly while the turbine turns fast, each at a speed that suits it. Engines like this are already common on new narrow-body airliners. The fuel saving is clear; early reliability problems were part of the price. {#e2}
- **Small electric planes can be certified.** In 2020 the European regulator gave a type certificate to a two-seat electric trainer. Its flights are counted in tens of minutes, which agrees with the arithmetic of Chapter 9. {#e3}

### Demonstrated {#h.demo .sub3}

- **Saving fuel in formation.** In 2021 Airbus flew two A350s across the Atlantic one behind the other, with the follower riding in the rising air of the leader’s tip vortex, and reported that the follower saved more than 5% of its fuel. This is the geese’s method from Chapter 6. The hard parts are air traffic control and safe spacing. {#d1}
- **Sharkskin film.** Tiny grooves along the flow, on a film stuck to the fuselage and engine housings, reduce skin friction slightly. Some airlines already use it on part of their fleets, and the published gain is about one per cent. {#d2}
- **Predicting the stall by computer.** Flow at small angles is now computed very accurately. Separated flow, maximum lift and the edge of flutter are still hard: they need either empirical corrections or enormous amounts of computing. Wind tunnels and test flights cannot be skipped yet. {#d3}

### Claimed, or still being fought for {#h.claim .sub3}

- **Truss-braced wings.** Hold up a long, thin wing with a diagonal strut and the root has less to bear. Lengthen the span by 20% with everything else unchanged and ideal induced drag falls by {=ch10.span}%, but the strut has drag and weight of its own. NASA and Boeing set up a full-scale demonstrator project for this, the X-66, then shelved it in April 2025 to concentrate on ground tests of thin wings. {#c1}
- **Open fans.** Take away the housing round the fan and it can be larger still. CFM’s RISE programme wants the whole engine, an open fan plus a new core, to burn at least a fifth less fuel than today’s most efficient engines, and plans to fly one on an A380 before 2030. Noise, safety if a blade comes off, and how to mount it are questions for flight tests. {#c2}
- **Blended wing bodies.** Let the fuselage make lift too, so the whole aircraft is like one big wing. Developers quote savings of anywhere from 20% to 50%; these come from calculation, not flight, and some researchers dispute them. The American company JetZero plans to fly a full-scale demonstrator in 2027. How to pressurise the cabin, how to evacuate it in the time allowed, and whether seats far from the centre line will be unpleasant in turns are not settled. {#c3}
- **Hydrogen.** It holds about three times the energy of kerosene per kilogram, but even as a liquid it takes up about four times the space, and it must be kept below minus 250 °C. Airbus had aimed for a hydrogen airliner by 2035; in 2025 it pushed that back by five to ten years. {#c4}

## What can you see from a window seat? {#ch11}

::: strings
toc: What to look for from the window
:::

You can watch most of the last ten chapters from one window seat. Choose one behind the wing, and look from pushback to landing. {.law}

::: diagram dg-wing keys=dg.wing
cap: Fig. 9  The wing as seen from the cabin. Layouts differ between aircraft, but the names and jobs are the same. Schematic, not to scale.
aria: A wing from above, labelled with slats along the front edge, flaps on the inner back edge, an aileron further out, spoilers on the upper surface and a winglet at the tip.
slat: slats
flap: flaps
ail: aileron
spoil: spoilers
tip: winglet
:::

{.qs}
- **Before take-off, the back of the wing slides out.** Those are the flaps; the ones at the front are slats. They add camber and area. Splitting the wing into pieces with gaps between them also eases the pressure climb over the top, and each piece starts with a thin new boundary layer, so separation is delayed. The maximum lift coefficient goes up, so the stall speed of Chapter 4 goes down and the runway can be shorter. They are put away after take-off because at high speed they only add drag. {#q1}
- **As you leave the ground, the wingtips rise.** On the ground the landing gear holds up the plane and the wings droop. In the air the wings hold up the fuselage and bend upwards. You are seeing the bending from Chapter 6. It is designed in: in ground tests a wing has to withstand half as much again as the largest load expected in service. {#q2}
- **On a humid day, white mist flickers above the wing, or thin white threads trail from the flaps.** Pressure is low above the wing, so the air expands and cools and its moisture condenses. The threads are the centres of vortices, where pressure is lower still. This is low pressure you can see with your own eyes. It is not the same as the trail behind the engines, which comes from water made by burning fuel. {#q3}
- **In a turn, a small panel at the back of the outer wing tips down, and the one on the inner wing tips up.** Those are the ailerons. They make the lift unequal, so the plane banks. The tilted lift has a part that points into the turn and pulls the plane round. If you feel a little heavier, that is the “load on the wing” from Chapter 4 going up. {#q4}
- **During the descent the engines go quiet, and the plane does not drop.** It is doing the glide of Chapter 7, trading height for distance. If panels stand up on top of the wing, those are spoilers, deliberately spoiling some lift and adding drag so that it can come down faster. {#q5}
- **At touchdown, all the spoilers stand up.** Lift collapses, the weight goes onto the wheels, and the brakes can grip. The roar that follows is reverse thrust, which turns the fan’s air forwards. {#q6}

This helps in turbulence too. When the wing meets rising or sinking air, its angle of attack suddenly changes, the lift jumps, and so do you. Wings are far stronger than everyday turbulence demands; the people who get hurt are mostly those without a seat belt on. Many people fear flying and not driving. One likely reason is that pictures of air crashes come to mind so easily, and [[why-we-choose-badly#ch6|Chapter 6 of “Why We Choose Badly, Predictably”]] is about that kind of illusion. {#p.bump}

In one sentence: a plane keeps pushing air down, so the air keeps pushing it up; the longer the wing, the gentler the push and the smaller the drag; the engines only have to make up that small drag, and the fuel decides for how long. {#sum .sum}

::: footer
**Sources.** Circulation and lift: Kutta (1902) and Joukowski (1906). Finite wings and induced drag: Lanchester (1907) and Prandtl (1918–1919). Textbooks: J. D. Anderson, *Fundamentals of Aerodynamics*; H. Ashley and M. Landahl, *Aerodynamics of Wings and Bodies*; D. McLean, *Understanding Aerodynamics*; H. Tennekes, *The Simple Science of Flight*. NASA Glenn Research Center’s public *Beginner’s Guide to Aeronautics* has a rebuttal of the equal-time story. Accidents: the final report of the French investigation bureau (BEA) on Air France 447 (2012); the Portuguese investigators’ report on Air Transat 236; the US National Transportation Safety Board’s report on US Airways 1549 (2010). The reviewer opened the three accident reports and the NASA page; the textbooks and early papers were not reopened.

**Models.** Chapters 1 and 3: the exact two-dimensional, inviscid, incompressible flow past a Joukowski aerofoil, with the circle’s centre at (−0.09, camber parameter) and circulation set by the back-edge condition. Chapter 2: a point vortex in an even stream and a rectangular control volume; the momentum share is (2/π)·arctan(height/length). Chapter 4: a finite-wing lift slope times the Kirchhoff separation factor, with a chosen fit for the separation point. Chapters 5 and 7: a parabolic drag polar in the International Standard Atmosphere. Chapter 9: the Breguet equation and a step-by-step flight. The figure in Chapter 10 comes from the induced drag of an elliptically loaded wing.

Written by Claude Code (claude-opus-5-6) from model knowledge; independently reviewed on 2026-12-22 by a separate Claude Code session (claude-opus-5-6). It is for understanding the principles, not for flying or designing aircraft.
:::
