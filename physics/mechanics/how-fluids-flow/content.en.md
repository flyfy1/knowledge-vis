---
lang: en
title: Bernoulli's Principle, and Laminar vs Turbulent Flow · An Interactive Essay
desc: Bernoulli's principle and when it fails, laminar vs turbulent flow, the Reynolds number, viscosity, drag and the boundary layer, with six models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ms: {v} m/s
u.mms: {v} mm/s
u.ums: {v} µm/s
u.m: {v} m
u.cm: {v} cm
u.mm: {v} mm
u.um: {v} µm
u.s: {v} s
u.msec: {v} ms
u.min: {v} min
u.kpa: {v} kPa
u.pa: {v} Pa
u.pam: {v} Pa/m
u.lps: {v} L/s
u.pct: {v}%
u.x: {v}×
fl.air: Air
fl.water: Water
fl.oil: Olive oil
fl.honey: Honey
na: —
:::

# Bernoulli's Principle, and Laminar vs Turbulent Flow {#hero}

::: strings
kicker: Physics & Circuits · Mechanics · An interactive essay
:::

Why does water run smoothly,<br>and then suddenly break up? {.sub}

**Two things pull against each other in every fluid. Inertia keeps each bit of it going the way it was going; viscosity makes it keep pace with its neighbours. When viscosity wins, water slides along in smooth layers: laminar flow. When inertia wins, small disturbances grow and the water breaks into swirls: turbulent flow.** A single number without units, the Reynolds number, says which side is winning. **Bernoulli's principle** is a separate matter: in a steady flow where friction can be neglected, pressure along a streamline is lower where the fluid moves faster. It is very useful and very often misused. Chapters 1 and 2 cover viscosity and the rule that what goes in must come out. Chapters 3 and 4 cover Bernoulli's principle and three common misuses, and chapters 5 and 6 pipes and the Reynolds number. Chapters 7 to 9 look at flow past objects, drag, and the thin layer next to a surface. Chapter 10 sorts what is known about turbulence from what is not, and chapter 11 lists things to look for at home. {.lead}

This essay was written by an AI. Material properties and historical experiments were checked against sources, listed at the end. The numbers in the models are computed by code on this page, and each chapter closes with what its model leaves out. If pressure is new to you, start with [[pressure#step0|the lesson on pressure]]; if forces are, start with [[newton-laws#step0|Newton's laws of motion]]. {.note}

## What is viscosity, and why does honey pour so slowly? {#ch1}

::: strings
toc: What viscosity is
:::

Viscosity measures how hard the layers of a fluid drag on one another. To make neighbouring layers slide equally fast, the honey in this chapter needs more than ten thousand times the force that water does. {.law}

Tip a jar of honey and it creeps; tip a glass of water and it is gone. Gravity pulls on both about equally. The difference is inside. When two neighbouring layers of honey try to slide past each other, each holds the other back.

Picture two flat plates with fluid between them. The lower one stays still and the upper one slides at a steady speed. The fluid touching each plate moves with it and hardly slips, so the layers in between take every speed from zero up to the plate's. Each layer is dragged forward by the one above and held back by the one below. The drag on each square metre is

**shear stress = viscosity × difference in speed ÷ distance between the plates**, or τ = μU/h. Shear stress is in pascals, viscosity μ in pascal-seconds, the speed U in metres per second and the gap h in metres.

::: diagram dg-layers keys=dg.layers
cap: Fig. 1  The upper plate slides, the lower one does not. The fluid behaves like a stack of paper, each sheet a little faster than the one below. Arrow length shows speed. Schematic, not to scale.
aria: Five layers of fluid between two parallel plates. The arrows grow longer from bottom to top: the top layer moves as fast as the sliding plate and the bottom layer is still.
top: this plate slides
bot: this plate is still
fast: fast
slow: slow
gap: gap h
:::

An example. Put a 10 × 10 cm card on a film of honey 1 mm thick and slide it at 1 cm per second. The force needed is {=ch1.cardH} newtons, about what it takes to lift 200 grams. On water of the same depth it would be about {=ch1.cardW} newtons, too little to feel.

The viscosities in the table are for about 20 °C. Honey's changes sharply with temperature. One honey measured {=ch1.h13} pascal-seconds at 13.7 °C and only {=ch1.h48} at 48.1 °C, which is why standing the jar in warm water works.

::: html tbl-mu keys=ch1.t
name: Fluid
mu: Viscosity (mPa·s)
rel: Times water
air: Air
water: Water
oil: Olive oil
honey: Honey (16.1% water)
:::

Now a different question. The upper plate suddenly starts to move. How long before the fluid in the middle catches up?

::: lab ch1-model
model.title: Four fluids at the same moment: how far has the motion spread?
model.how: Each gap is 1 cm and each upper plate slides at 2 cm per second. Drag the time, or press Play. The line in each column shows the speed of every layer; once it is straight, the fluid has fully caught up. Guess first: which catches up sooner, water or air?
ctl.t: Time since the plate started
btn.play: Play
cv.aria: Four columns side by side for honey, olive oil, air and water. Each shows the speed of the layers from the still lower plate to the moving upper plate, with the motion spreading downwards over time
cv.top: plate speed →
read.t90: Time for the middle layer to reach 90% of its final speed
read.tau: drag once settled {v}
say.none: Only {t} so far, and none of the four has fully caught up.
say.some: After {t}, these have caught up: <em>{a}</em>. Still catching up: {b}.
say.all: After {t} all four have caught up. The last was <em>water</em>, although it is hardly viscous at all.
:::

The result goes against intuition. Honey catches up in {=ch1.t90h} milliseconds, air takes {=ch1.t90a} seconds and water {=ch1.t90w} seconds. Air is only about a fiftieth as viscous as water, and still it is much quicker.

Setting a layer moving depends on two things: how hard it is dragged (viscosity) and how heavy it is (density). What counts is the ratio, called the **kinematic viscosity**: ν = μ/ρ, in square metres per second, where ρ is density in kilograms per cubic metre. Air drags weakly but is far lighter, so its ν is about {=ch1.nuRatio} times that of water. Remember ν: it is the one inside the Reynolds number in chapter 6.

Where does viscosity come from? In a gas, molecules wander between layers carrying their speed with them, which evens out fast and slow; you can watch such molecules in [[kinetic-theory#step0|the lesson on gas pressure]]. In a liquid it has more to do with molecules attracting one another.

The model is the exact solution for two very large plates and assumes a viscosity that does not depend on how fast the layers slide. Such a fluid is called **Newtonian**. Water, air and most honeys qualify. Ketchup, blood and paint do not: the faster you stir them, the thinner they get. Real honeys also differ severalfold with variety and water content; the table shows just one. The thickest magma is over a hundred million times thicker than the runniest; see [[why-volcanoes-erupt#ch3|Why Do Volcanoes Erupt?, chapter 3]]. {.take}

## Why does water speed up when you pinch a hose? {#ch2}

::: strings
toc: What goes in must come out
:::

Water can hardly be squeezed, so the same volume must pass every cross-section each second. Where the pipe narrows, the water has to go faster. {.law}

Put your thumb over half the end of a garden hose and the water shoots further. Let a tap run gently and the stream gets thinner as it falls. Both come from the same piece of bookkeeping.

Let A be the cross-section in square metres and v the average speed in metres per second. The volume passing each second is the **flow rate** Q, in cubic metres per second:

**Q = A₁v₁ = A₂v₂**

This is the **continuity equation**. It says nothing about forces, only that water does not appear or vanish. Halve the diameter of a pipe and its cross-section falls to a quarter, so the speed must be 4 times as great.

::: diagram dg-stream keys=dg.stream
cap: Fig. 2  The stream below a tap. Its width is computed for this chapter's example and drawn 4 times too wide. The two slices hold the same volume: the lower one is thinner and longer.
aria: Water falls from a tap and the stream narrows on the way down. A slice near the top is wide and flat; a slice near the bottom is thin and long.
top: slow, wide
bot: fast, thin
same: same volume
:::

Take that tap. The water leaves at 0.3 metres per second in a stream 15 mm wide. After falling 20 cm, gravity has brought it to {=ch2.v} metres per second. The flow rate has not changed, so the stream has shrunk to {=ch2.d} mm. Measure your own with a ruler: the numbers will differ, but the stream will always be thinner lower down.

The same bookkeeping runs your blood vessels. There is one aorta but there are countless capillaries, and together they have a far larger cross-section. So blood moves slowest in the capillaries, just where it needs time to exchange what it carries. [[blood-circulation#step2|Step 2 of the lesson on blood circulation]] goes through it vessel by vessel.

One more thing about the hose. If the flow rate stayed exactly the same, covering half the opening would exactly double the speed. In practice covering more of it does cut the flow somewhat. But less pressure is then lost along the length of the hose, so the water at the end still comes out faster. To explain that properly we need to connect pressure and speed.

The tap calculation ignores air resistance and surface tension. Once a stream is thin enough, surface tension pinches it into drops, and there is no longer one stream to speak of. This form of the continuity equation also needs constant density: fine for water, and fine for air well below the speed of sound. {.take}

## Bernoulli's principle explained: why is pressure lower where fluid moves faster? {#ch3}

::: strings
toc: Bernoulli's principle
:::

For a fluid to speed up along a streamline, the pressure behind it must be higher than the pressure ahead. So the fast places are the low-pressure places. Four conditions apply, and if one fails the statement may fail too. {.law}

Follow a small block of water from a wide pipe into a narrow one. The last chapter says it must speed up. Speeding up takes a net forward force, and the only thing touching the block is more water, which can push it only by pressure. So the pressure in the wide part must be higher than in the narrow part.

Many people have this the wrong way round. Speed does not create low pressure, and low pressure does not come from nowhere. The difference in pressure pushes the water faster. They are two sides of one event.

Set the work done by the pressure equal to the kinetic energy gained, and you have **Bernoulli's equation**:

**p + ½ρv² + ρgh = the same everywhere along one streamline**

Here p is pressure in pascals, ρ density in kilograms per cubic metre, v speed in metres per second, g the acceleration of gravity in metres per second squared and h height in metres. Each term is in pascals, which is the same as joules per cubic metre: the energy in each cubic metre of fluid. It is [[mechanical-energy#step1|conservation of mechanical energy]], written for a fluid.

The four conditions:

- **Steady flow.** The speed at each point does not change with time. {#c1}
- **One streamline.** You may not compare two streams with different histories. {#c2}
- **Negligible friction, and no pump or fan on the way to add energy.** {#c3}
- **Constant density.** Air can be treated this way well below the speed of sound. {#c4}

::: diagram dg-squeeze keys=dg.squeeze
cap: Fig. 3  As a block of water enters the narrow part, the pressure pushing from behind is greater than the pressure holding it back, so it speeds up. Arrow length shows pressure. Schematic, not to scale.
aria: A pipe that narrows. A long arrow pushes the block of water from the left, a short one pushes back from the right, and the block speeds up to the right.
high: high pressure
low: low pressure
slow: slow
fast: fast
push: net push to the right
:::

An example. Half a litre of water a second flows from a pipe 25 mm across into a throat 10 mm across. Its speed goes from {=ch3.v1} to {=ch3.v2} metres per second. Without friction the pressure falls by ½ × 998 × (v₂² − v₁²) ≈ {=ch3.ideal} kilopascals, the pressure under a column of water {=ch3.head} metres high.

::: lab ch3-model
model.title: A water pipe with a narrow throat
model.how: Drag the flow rate and the throat. See where the beads speed up in the pipe, and where the pressure curve dips below it. Then switch friction on and off and check whether the pressure recovers fully after the throat. Finally, try the narrowest throat with the largest flow.
ctl.q: Flow rate
ctl.d: Throat diameter
ctl.fric: Include friction
cv.aria: Above, a water pipe that narrows in the middle, with beads that speed up in the throat. Below, the pressure along the pipe, which dips at the throat and partly recovers afterwards
cv.p: gauge pressure (kPa)
cv.atm: atmospheric
cv.vap: water boils
read.v1: Speed in the wide pipe
read.v2: Speed in the throat
read.pt: Gauge pressure in the throat
read.lost: Pressure lost by the outlet
say.main: Water in the throat moves <em>{r} times</em> as fast as in the pipe, and its pressure is {dp} lower. After the throat the pressure comes back up, but friction has used up {lost}, so it does not recover fully.
say.ideal: Without friction, water that returns to the wide pipe returns to its original pressure, <em>with nothing lost</em>. That is the ideal case Bernoulli's equation describes.
say.suck: The pressure in the throat is now <em>below atmospheric</em>. Drill a small hole there and water would not spray out; air would be drawn in. Spray bottles and some vacuum pumps work this way.
say.boil: By this calculation the throat is below the pressure at which water at 20 °C boils. Real water would form <em>bubbles of vapour</em> here, which is called cavitation. The model has stopped being valid and the curve should not be trusted.
say.same: The throat is almost as wide as the pipe, so speed and pressure hardly change.
:::

A pipe that narrows like this is a **Venturi tube**. Engineers use it in reverse: measure the pressure in two places and you can work out the flow.

With a narrow enough throat and a large enough flow, something unexpected happens: the pressure drops so low that water boils at room temperature. Ship propellers and pumps have to avoid this, because the collapsing bubbles damage metal.

The model gives the water one speed at each cross-section and adds friction piece by piece with the formula for a straight pipe. It leaves out the extra loss when flow comes away from the wall in the widening part, so a real tube recovers less than the graph shows. The gauge pressure at the inlet is fixed at 100 kPa, a value I chose. {.take}

## Three common Bernoulli misconceptions {#ch4}

::: strings
toc: Three common misuses
:::

"Faster means lower pressure" holds within one stream of fluid. Compare the air from your mouth with the still air beside it, and the equation has nothing to say. {.law}

Bernoulli's principle may be the most misused idea in school physics. In each of these three cases the effect is real. The explanation is what goes wrong.

### Misuse 1: air above and below a wing must arrive together {#h1 .sub3}

The story goes: the path over the top of a wing is longer, the air has to reach the back edge at the same time as the air below, so it moves faster and its pressure is lower.

Bernoulli is not the problem here. The air on top really is faster, and its pressure really is lower. The problem is "at the same time". No law makes separated air meet again, and in fact the upper air gets there first, by a wide margin. [[why-planes-fly#ch1|Chapter 1 of "How Do Planes Fly?"]] shows this as a race, and the chapters after it explain why the top is faster and where lift comes from. In short, the wing pushes air down and the air pushes the wing up; the pressure difference over the wing's surface is that force.

### Misuse 2: blow over a strip of paper and it rises {#h2 .sub3}

The story goes: the air above the paper is fast, so its pressure is low, and the still air below, at higher pressure, lifts the paper.

The paper really does rise. But the air above came out of your mouth and the air below belongs to the room. They have different histories and carry different energy per cubic metre. They are not on one streamline, so the second condition in chapter 3 fails.

This is easy to test, and Holger Babinsky of Cambridge used the test in a 2003 article for physics teachers. Hold a sheet so that it **hangs straight down**, and blow down along one side. If fast air simply had low pressure, the sheet should be pulled towards the stream. It hardly moves, because the air you blow out is at the same pressure as the air around it.

Then why does the drooping strip rise? Because the stream follows the curved paper and so curves itself. To turn, a fluid needs a force towards the inside of the bend, so pressure is higher outside the bend and lower inside it. The upper surface of the drooping paper is on the inside of the bend, where the pressure is below that of the room. A stream that goes straight has no such difference between its sides, so the hanging sheet stays put.

::: diagram dg-paper keys=dg.paper
cap: Fig. 4  Left: paper drooping from the hand. The stream bends with it, pressure is low on the inside of the bend, and the paper lifts. Right: a flat sheet hanging straight, with air blown down one side. The stream does not bend and the paper hardly moves. Schematic, not to scale.
aria: On the left a stream of air bends down over a curved strip of paper, which is pushed up. On the right a stream runs straight down beside a flat hanging sheet, which stays still.
bend: stream bends
low: low pressure
up: paper lifts
flat: stream is straight
stay: hardly moves
:::

### Misuse 3: the shower curtain that blows in {#h3 .sub3}

The story goes: the spray drags air along with it, the air inside is fast and so at low pressure, and the curtain is sucked in.

The trouble is that the drops keep pushing the air and adding energy to it, so the third condition fails. And the air inside the curtain and the air outside are not one stream.

So what is the real cause? It is not settled. In 2001 David Schmidt of the University of Massachusetts simulated a shower on a computer, dividing the space into 50,000 cells and following it for 30 seconds. The spray drove a vortex lying on its side, with low pressure at its centre, which drew the curtain in. Writing in *Scientific American*, he said his calculations showed that the Bernoulli effect was not the cause. Yet his own university's press release at the time still listed it as one of two causes. Another explanation is that warm air rises and cool air flows in underneath. But a cold shower draws the curtain in as well, so that cannot be the whole story. This was one simulation, not the last word.

### How to tell whether Bernoulli applies {#h4 .sub3}

Three questions are enough. Are the two points in the same stream? Does anything between them add or use up energy? Is the flow steady? If any answer is wrong, do not use Bernoulli's equation to compare the two points.

"Low pressure inside the bend" compares the two sides of a curved stream at one place. In the paper experiment the stream also draws in air from the room, so the exact pressures are more complicated than the drawing. {.take}

## Halve a pipe's width: why does only a sixteenth of the flow get through? {#ch5}

::: strings
toc: Why narrow pipes are so hard to push through
:::

In smooth flow, the flow rate goes with the fourth power of the radius. Halve the radius and the same pressure pushes through only a sixteenth as much. {.law}

Drinking a milkshake through a thin straw is hard work, and a slightly wider straw makes it easy. A small change in width makes a surprisingly large difference.

There are two reasons, and they multiply. First, a thin pipe has a smaller cross-section. Second, fluid next to the wall is held still, and in a thin pipe everything is close to the wall, so all of it moves more slowly. The cross-section gives the radius squared, the speed gives another square, and together they make the fourth power.

::: diagram dg-radius keys=dg.radius
cap: Fig. 5  Two pipes, one twice as wide as the other, with the same length and the same pressure difference. Arrows show the speed at each point, to scale. It takes 16 of the thin pipes to match the wide one.
aria: In the wide pipe above, the speeds form a long bulging parabola. In the thin pipe below, the parabola is narrow and short.
big: radius R
small: radius R/2
q1: flow 16
q2: flow 1
:::

In smooth flow the speeds across a pipe form a parabola: zero at the wall and fastest in the middle, at twice the average. Add them all up and you get **Poiseuille's law**:

**Q = πR⁴Δp ÷ (8μL)**

Q is the flow rate in cubic metres per second, R the radius in metres, Δp the pressure difference between the ends in pascals, μ the viscosity in pascal-seconds and L the length in metres. It looks a lot like [[ohms-law#step1|Ohm's law]]: pressure difference plays the part of voltage, flow the part of current, and 8μL/πR⁴ is the resistance.

An example. A syringe needle is 0.2 mm across inside and 13 mm long, and you push 1 ml of water through it in 30 seconds. That takes a pressure difference of {=ch5.needle} kilopascals. With a needle 0.1 mm across and nothing else changed it takes {=ch5.needle2} kilopascals, 16 times as much and {=ch5.atm} times atmospheric pressure.

Blood vessels work with this rule. The body steers its blood mainly by changing the width of small vessels. By this formula, a vessel narrowed to 80% of its radius lets through only {=ch5.r80}% of the flow at the same pressure. That is the "peripheral resistance" in [[blood-circulation#step3|step 3 of the lesson on blood circulation]].

Poiseuille's law holds only for smooth, laminar flow in a long, straight pipe, with a fluid of fixed viscosity. Blood is full of cells, its viscosity changes in very thin vessels, and it flows in pulses. So for blood vessels the law is only a rough guide, and not a way to judge anyone's health. When the flow gets too fast the law fails all at once, which is the subject of the next chapter. For how the body controls blood pressure by narrowing small arteries, see [[what-blood-pressure-means#ch3|What Do Blood Pressure Numbers Mean?, chapter 3]]. {.take}

## Laminar vs turbulent flow: what is the Reynolds number? {#ch6}

::: strings
toc: The Reynolds number
:::

The Reynolds number is the ratio of inertia to viscosity. In a round pipe, disturbances die away when it is below about 2,000. Above that they can grow, and the flow can turn turbulent. {.law}

Light a stick of incense. The smoke rises in a straight thread for a while, then suddenly breaks into a tangle. Run a tap gently and the stream is clear as glass; open it up and it turns white and noisy. It is the same air and the same water, only a little faster or a little wider.

Around 1880 Osborne Reynolds ran an experiment that became famous. He drew water through long glass tubes and let in a thin streak of dye at the entrance. When the water was slow, the dye stretched through the tube in "a beautiful straight line". As he raised the speed step by step, at a certain point the colour all at once mixed with the water around it. Seen by the light of an electric spark, the coloured mass turned out to be a series of distinct curls.

::: diagram dg-dye keys=dg.dye
cap: Fig. 6  The three things Reynolds saw. Top: slow, and the dye is a straight line. Middle: past a certain speed it suddenly breaks up some way from the entrance. Bottom: by the light of a spark, the broken part is full of eddies. Drawn from the description in his paper; schematic.
aria: Three horizontal glass tubes. In the first the dye is a straight line. In the second the line spreads into a cloud in the second half. In the third the cloud is drawn as many small eddies.
slow: slow: a straight line
fast: faster: it breaks up
spark: by spark light: eddies
:::

Reynolds found that the critical speed went down in proportion to the width of the tube and up in proportion to the kinematic viscosity. What matters, then, is one combination:

**Re = ρvD/μ = vD/ν**

Here v is the average speed in metres per second, D the inside diameter in metres and ν the kinematic viscosity from chapter 1 in square metres per second. The units cancel, so Re has none. It compares inertia (ρv²) with viscous drag (μv/D), and it is now called the **Reynolds number**.

Two examples. In a household pipe 15 mm across with water at 1 metre per second, Re ≈ {=ch6.tap}: turbulent. Fill the same pipe with honey moving at 1 cm per second and Re ≈ {=ch6.honey}, more than a million times smaller.

::: lab ch6-model
model.title: Laminar or turbulent, and how much pressure does it take?
model.how: Choose a fluid, then drag the diameter and the speed. The dye line at the top is a sketch that only shows which state you are in. The graph below is computed: Reynolds number across, friction factor up, and a gold dot for where you are now. Watch what happens as the Reynolds number passes 2,000.
seg.lbl: Fluid
ctl.d: Inside diameter
ctl.v: Average speed
btn.tap: Household pipe
btn.rey: Reynolds's tube no. 1
btn.honey: Honey in a pipe
cv.aria: A line of dye in a glass tube: straight in laminar flow, wavering on and off in between, and scattered in turbulent flow
cv2.aria: Friction factor against Reynolds number on logarithmic axes. A straight line for laminar flow on the left, a curve for turbulent flow on the right, and a zone in between. A gold dot marks the current state
cv2.x: Reynolds number
cv2.y: friction factor
cv2.lam: laminar
cv2.turb: turbulent
cv2.mid: unclear
cv2.toy: sketch
read.re: Reynolds number
read.state: State
read.dp: Pressure difference per metre of pipe
read.ratio: Compared with the laminar formula
state.lam: Laminar
state.mid: In between
state.turb: Turbulent
say.lam: Viscosity is winning. Tap the pipe and the disturbance dies away. Double the speed and the pressure needed <em>only doubles</em>.
say.mid: Here <em>the Reynolds number alone cannot tell you</em>. With a smooth entrance the flow may stay laminar; a knock may turn it turbulent, and stretches of the two can alternate. The pressure shown is for laminar flow.
say.turb: Inertia is winning. Eddies mix fast water with slow, and the pressure needed is <em>{r} times</em> what the laminar formula gives. Double the speed and it goes up about {k} times.
say.rey: This is one of Reynolds's own readings from March 1880: a critical speed that works out at a Reynolds number of about <em>{re}</em>. By the usual rule it should have broken up long before. But he let the water settle and gave the tube a trumpet-shaped entrance, and the dye line held until here. The pressure shown is for the flow once it has broken up.
:::

Notice that Reynolds's own tube held out until about {=ch6.rey}. He had not made a mistake. He found that the calmer the water, the higher the critical speed; with a coil of wire in the tube to disturb the flow, eddies appeared at less than half of it. So he concluded that the flow is stable to small disturbances and unstable to large ones.

Is there a sharp limit, then? In 2011 an international group answered that with very long pipes and computer simulations. At low Reynolds numbers a small patch of turbulence in a pipe always dies in the end. A little higher, it splits in two before it dies. The two happen equally fast at about 2,040. Above that, turbulence can keep itself going for good, provided something starts it.

Other shapes have other limits. The figure of 2,000 belongs to long, straight, round pipes. Flat plates, cylinders and rivers each have their own, and the length that goes into the Reynolds number is not the same thing in each case. So Reynolds numbers from different situations cannot simply be compared.

Doctors can sometimes hear turbulence. A study in 1976 placed a speed probe in the ascending aorta. In six people with normal hearts and normal output, the peak Reynolds number was between 5,700 and 8,900 and the flow was highly disturbed as the heart pushed hardest. In people with diseased aortic valves it was turbulent for nearly the whole of each push. Turbulence like that is one source of heart murmurs.

Below 2,000 the model uses the exact result 64/Re. Above 4,000 it uses the Colebrook equation for smooth pipes, the engineering standard, which is fitted to experiments and not derived. In between I have deliberately drawn no line. Real pipes also have rough walls, bends and valves, and lose more pressure. {.take}

## The Kármán vortex street: why do obstacles shed vortices? {#ch7}

::: strings
toc: Vortices behind an obstacle
:::

Slow water parts round an obstacle and closes up behind it. Past a certain speed the water behind starts to sway, shedding vortices from one side and then the other in a steady rhythm. {.law}

Wires hum in the wind, and a line of swirls trails behind the pier of a bridge. The wind and the water arrive smoothly. Where does the rhythm come from?

The model in this chapter is not an animation. It really is solving the flow. It divides a channel into about 25,000 small cells and works out, step after step, how the fluid in each cell moves and trades momentum with its neighbours. In the channel stands one cylinder.

::: lab ch7-model
model.title: The water behind a cylinder
model.how: Cyan and gold show fluid spinning in opposite directions, and stronger colour means faster spin. White dots are dye carried by the water. You join the flow while it is already shedding vortices: this opening was computed beforehand with the same program, up to the point where the water has travelled 80 diameters, and the page carries on from there. Drag the Reynolds number to 40, wait a while and see whether the swaying dies down. Find the limit yourself. To see the vortices form from nothing, press Start again; on a slow phone that takes half a minute to a minute.
ctl.re: Reynolds number
btn.pause: Pause
btn.run: Continue
btn.reset: Start again
cv.aria: Water flows from left to right past a cylinder. At low Reynolds numbers two matching vortices sit behind it. At higher ones vortices leave from the upper and lower sides in turn and form two rows
cv2.aria: The sideways force on the cylinder over time: a regular wave while it sheds vortices, a flat line when the flow is steady
cv2.y: sideways force (lift coefficient)
cv2.x: time →
read.cd: Drag coefficient
read.st: Strouhal number
read.amp: Swing of the sideways force
read.t: Water has travelled
read.tv: {v} diameters
say.start: The flow has just started, or you have just changed the Reynolds number, and it is still adjusting. The rhythm shows after about 15 diameters of travel. So far: <em>{d}</em>.
say.shed: Vortices are leaving from each side in turn. One full swing takes the time in which the water travels <em>{n} diameters</em>. The cylinder is pushed from side to side as well.
say.fade: Still swaying, but less and less. Viscosity is smoothing it out.
say.steady: The water behind has <em>settled</em>: two vortices sit behind the cylinder and neither leaves.
say.still: Your system asks for reduced motion, so this draws a single still picture once the calculation is done. Change the Reynolds number, or press Continue to run it further.
:::

In this channel the water is still steady at a Reynolds number of 45 and is swaying at 50. Nothing outside sets the beat. When the slow water behind the cylinder leans slightly to one side it is drawn further that way, until a vortex breaks off, and then it is the other side's turn. The two rows of vortices are called a **Kármán vortex street**.

How fast is the beat? The **Strouhal number**, which has no units, tells you: St = fD/v, where f is the number of full swings per second in hertz, D the diameter in metres and v the average speed of the approaching water in metres per second. Here St ≈ {=ch7.st}. For a cylinder 1 cm across in water moving at 1 cm per second (a Reynolds number of about 100 at 20 °C), that means one full swing about every {=ch7.per} seconds.

Wind blowing past an island does the same. NASA satellites have repeatedly photographed the clouds downwind of Mexico's Guadalupe Island drawn into a double row of vortices. For where the steady winds over the oceans come from, see [[atmospheric-circulation#step3|step 3 of the lesson on atmospheric circulation]].

Why believe this model? Because it computes a published test case that many groups have worked out. The cylinder, the width of the channel and the incoming flow are the same. I only cut the channel from 22 diameters long to 15, so that a phone can keep up; at the full 22, the drag changes by only about 0.2%. At a Reynolds number of 20 the reference drag coefficient is 5.580, and this model gives {=ch7.cd20}. At 100 the reference St is about 0.302, and here it is {=ch7.st3}. The peak drag coefficient is about 3.22 in the reference and {=ch7.cd100} here, {=ch7.err}% too high. What remains comes from the size of the cells: with cells half as wide, both numbers move closer to the reference.

Its limits matter just as much. **This is a narrow channel with walls.** The cylinder takes up nearly a quarter of the width and the water is squeezed past it, so the numbers differ from those of a cylinder in the open. **The flow is flat.** In the open, above a Reynolds number of about 190, the vortices start to twist along the length of the cylinder and a flat model is wrong. That is why the slider stops at 100, inside the range of the two checks. **The start is not reliable.** The fast jitter at the beginning of the force curve is pressure waves from switching the model on, not vortices, and it soon fades. **The cells have a size.** At higher Reynolds numbers the layer against the cylinder would be thinner than a cell, and the result could not be trusted. Do not use this for bridges, cars or ships. {.take}

## What causes drag, and why don't raindrops hurt? {#ch8}

::: strings
toc: Drag and falling
:::

For something small and slow, drag comes from viscosity and grows in step with speed. For something large and fast, drag comes mostly from shoving fluid aside and grows with the square of the speed. {.law}

A raindrop a millimetre across falls from a cloud a kilometre up. Without air it would land at more than 100 metres per second. In fact it lands at about 4, because drag grows as it falls faster and soon balances its weight. From then on it falls steadily, at its **terminal velocity**.

Drag has two sources. One is **friction**, the fluid rubbing along the surface. The other is **pressure drag**: the fluid in front is held up and its pressure rises, while the fluid behind cannot keep up and leaves a churning region of low pressure. A thin plate held edge-on to the flow has almost only friction. Turn it to face the flow and it has almost only pressure drag.

::: diagram dg-drag keys=dg.drag
cap: Fig. 7  One thin plate, held two ways. Edge-on, the fluid slides past and there is only surface friction. Facing the flow, the plate blocks the fluid in front and leaves a wide churning region behind. Schematic, not to scale.
aria: In the upper picture a thin plate lies along the flow and the streamlines are almost undisturbed. In the lower one it stands across the flow, the streamlines go round it and there are many eddies behind.
along: edge-on: friction
across: facing: pressure
high: high pressure
low: low pressure
:::

Engineers write drag as

**F = ½ρv²·C<sub>D</sub>·A**

F is the drag in newtons, ρ the density of the fluid in kilograms per cubic metre, v the speed through it in metres per second, and A the area seen from the front in square metres. C<sub>D</sub> is the **drag coefficient**, which has no units. All the difficult parts are hidden in C<sub>D</sub>, and it depends on the Reynolds number. For a small ball with a Reynolds number far below 1, C<sub>D</sub> = 24/Re. Put that in and only one power of speed is left. This is **Stokes drag**: F = 3πμdv, where d is the ball's diameter in metres. For a smooth ball with a Reynolds number between about a thousand and three hundred thousand, C<sub>D</sub> stays at about 0.4 to 0.5, so drag goes roughly with the square of the speed.

An example. For a fog droplet 10 micrometres across, set Stokes drag equal to weight. That gives v = ρgd²/18μ, where ρ is the density of water less that of air, and the result is {=ch8.fog} millimetres per second. From 100 metres up it needs {=ch8.fogH} hours to reach the ground. Fog and clouds look as if they float, but they are falling all the time.

::: lab ch8-model
model.title: How fast does a small ball fall?
model.how: Choose a case and drag the diameter. The white line is the computed terminal velocity. The dashed cyan line allows for viscosity alone, and the dashed red one assumes a drag coefficient fixed at 0.44. With raindrops, the green circles are measurements from 1949. Watch the white line leave one dashed line and join the other.
seg.lbl: Case
seg.rain: Water drop in air
seg.sand: Sand grain in water
seg.honey: Steel ball in honey
ctl.d: Diameter
cv.aria: Terminal velocity against diameter on logarithmic axes. Small balls follow the dashed Stokes line, large ones the dashed line for a fixed drag coefficient. Green circles are measured raindrops
cv.x: diameter (mm)
cv.y: terminal velocity (m/s)
cv.v: computed
cv.st: viscosity only
cv.nw: fixed drag coefficient
cv.gk: measured rain
read.v: Terminal velocity
read.re: Reynolds number
read.cd: Drag coefficient
read.t: Time to reach 95% of it
say.stokes: The Reynolds number is tiny and viscosity decides. Double the diameter and it falls <em>4 times</em> as fast.
say.mid: Both kinds of drag count. The formula with viscosity alone gives <em>{k} times</em> the actual speed.
say.newton: Inertia decides. Double the diameter and it falls only about <em>{m} times</em> as fast.
say.flat: For a drop this large the model is faster than the measurements. The air <em>flattens</em> a real large raindrop, which gives it a wider front and makes it fall more slowly than a round ball.
:::

Both are drops of water. Go from 10 micrometres across to 1 millimetre, 100 times wider, and the speed goes from {=ch8.fog} millimetres to {=ch8.r1} metres per second, about {=ch8.jump} times faster. If viscosity had stayed in charge it would have been ten thousand times. Both ratios come from size. Double the diameter and the weight goes up 8 times ([[similarity-scaling#step2|why volume grows as the cube]]), while Stokes drag grows only in step with the diameter, so the drop has to fall 4 times as fast to balance.

Bacteria live far beyond the lower left corner of the graph. The physicist Edward Purcell worked out that a bacterium a micrometre in size, once it stops swimming, coasts for only about 0.1 ångström, less than the width of an atom. Inertia hardly exists for it: stop swimming and it stops. A person in water has a Reynolds number of about ten thousand, and one push off the wall of a pool carries them a good way.

The drag coefficients are fits to experiments on smooth, hard balls. Against the raindrops measured in 1949 the model is within 4% from 0.2 to 1.4 mm, and {=ch8.over}% too fast at 4.8 mm, because large drops are not round. Air is taken at 20 °C and sea level. High up, where it is thinner, things fall faster. For how much of a cyclist’s effort goes into pushing air aside, see [[why-bicycles-stay-upright#ch8|How Do Bicycles Stay Upright?, chapter 8]]. {.take}

## What is a boundary layer, and why do golf balls have dimples? {#ch9}

::: strings
toc: The boundary layer
:::

However little viscosity a fluid has, the part touching a surface must stop. That thin layer decides how much friction there is, and where the flow leaves the surface. {.law}

Drive through heavy rain and the wind sweeps the drops off the car, yet a thin film of dust stays on the paint. However hard the wind blows, the air right against the paint is almost still.

Move a little way out and the air is back to full speed. The thin layer in between, where the speed climbs from zero to that of the flow outside, is the **boundary layer**. In 1904 Ludwig Prandtl pointed out that for water and air most of the effect of viscosity is confined to it. The flow outside can be treated as if it had almost none, and there Bernoulli's equation is a good guide.

Further along the surface more and more fluid has been slowed, so the layer gets thicker. For a flat plate lying along the flow, there is an exact result for the laminar layer:

**δ ≈ 4.91·x ÷ √Re<sub>x</sub>**, where Re<sub>x</sub> = Ux/ν

δ is the thickness in metres, out to where the speed is 99% of that outside; x is the distance from the front edge in metres and U the speed outside in metres per second. An example: a 5 metre per second wind blows along a board 30 cm long. At the back edge Re<sub>x</sub> ≈ {=ch9.re}, and the layer is {=ch9.d} mm thick.

::: lab ch9-model
model.title: How thick is the layer on a flat plate?
model.how: Choose air or water and drag the speed and the length. The gold line is the outer edge of the layer, stretched a great deal vertically. The cyan arrows show the speeds at the back edge. When the plate is long or the flow fast, only the front part stays laminar and the rest is dashed.
seg.lbl: Fluid
ctl.u: Speed outside
ctl.l: Length of the plate
btn.fan: A breeze over a desk
btn.ship: A 300-metre ship
cv.aria: The boundary layer on a flat plate growing thicker from the front edge. The solid line is the laminar part and the dashed line the part that may be turbulent. The speeds are drawn at the back edge
cv.edge: edge of the layer
cv.lam: laminar
cv.turb: probably turbulent
cv.scale: stretched vertically {v}×
read.re: Reynolds number at the back edge
read.d: Thickness at the back edge (laminar)
read.f: Friction per square metre (laminar)
read.ft: Friction per square metre (turbulent)
say.lam: The whole plate can be treated as laminar. At the back edge, fluid <em>{d}</em> from the surface hardly knows the plate is there.
say.mid: From about <em>{x}</em> behind the front edge, the layer may have turned turbulent. Where it does depends on how smooth the surface is and how steady the flow, so no definite value is given.
say.turb: Only about the first <em>{x}</em> can be expected to stay laminar. Overall, friction is about <em>{r} times</em> what the laminar formula gives.
:::

Press "A 300-metre ship". Its Reynolds number is about 2 billion, nearly all of its boundary layer is turbulent, and friction is {=ch9.ship} times the laminar value. For slow ships such as bulk carriers and tankers, friction is often 70 to 90% of all resistance. That is why weed and barnacles on the hull noticeably raise the fuel bill.

On a curved surface the boundary layer does something that matters even more: it can **leave**. Round the back half of a ball the flow outside is slowing and its pressure rising, so for the boundary layer it is like cycling uphill. Friction has already worn it down. Part of the way up it stops, the flow comes away from the surface, and a wide churning region of low pressure is left behind. That is where the pressure drag of chapter 8 comes from, and also [[why-planes-fly#ch4|the stall of a wing]].

::: diagram dg-sep keys=dg.sep
cap: Fig. 8  Top: a smooth ball. Its laminar boundary layer comes away early and the wake is wide. Bottom: a dimpled ball. The layer has turned turbulent, clings on for longer, and the wake is narrower. Schematic, not to scale.
aria: Behind the smooth ball above, the wake is almost as wide as the ball. Behind the dimpled ball below, the wake is clearly narrower.
smooth: smooth: leaves early
dimple: dimpled: leaves late
wide: wide wake
narrow: narrow wake
:::

Now comes a twist. A turbulent boundary layer has more friction. But it keeps stirring in fast fluid from outside, so it has more strength and follows the ball further before it leaves. The wake narrows, and the pressure drag saved is more than the friction added. On a smooth ball the layer turns turbulent by itself only above a Reynolds number of about 350,000. There the drag coefficient falls suddenly from about {=ch9.cdA} to around 0.1, which is called the **drag crisis**.

A golf ball never goes that fast. Off the driver its Reynolds number is about 200,000, where a smooth ball is still on the high-drag side. The dimples turn the layer turbulent early, and at that speed they bring the drag coefficient down to about half that of a smooth ball.

The plate formula comes from Blasius's exact solution, which this page solves again numerically and which matches the standard values. Where a layer turns turbulent varies a great deal; I take a Reynolds number of 300,000 as the point up to which laminar flow can be relied on. Turbulent friction uses the ITTC 1957 formula from ship model testing, an empirical line that is only approximate for a flat plate. The ship example assumes fresh water at 20 °C and 7 metres per second, values I chose. For why ships float and stay upright, see [[why-ships-float|Why Do Ships Float?]] {.take}

## Turbulence: what is known and what is not (2026) {#ch10}

::: strings
toc: Turbulence and Navier–Stokes
:::

The equations of fluid motion were written down in the nineteenth century and have stood up to every test. The hard part is getting from them to what turbulence will do. {.law}

Pour milk into coffee and stir once. Big swirls draw out smaller ones, those draw out smaller ones still, and in seconds it is mixed. Left to the wandering of molecules alone it would take far longer. Turbulence makes fluids harder to push, and it also makes mixing, cooling and burning much faster.

The equations are called the **Navier–Stokes equations**, and what they say is Newton's second law: the acceleration of each small piece of fluid comes from differences in pressure, viscous drag and any outside force. Add the continuity rule of chapter 2 and they are complete. The formulas in earlier chapters are their solutions in simple cases.

::: diagram dg-cascade keys=dg.cascade
cap: Fig. 9  Energy passes from large eddies to small ones, and in the smallest viscosity turns it into heat. Schematic, not to scale. Real eddies are all mixed together and never this tidy.
aria: From left to right the eddies become smaller and more numerous. Arrows show energy passing to the right, where it ends as heat.
in: stirring puts energy in
big: large eddies
small: small eddies
heat: viscosity makes heat
:::

### Fairly well understood {#h1 .sub3}

- **Where the energy goes.** In three-dimensional turbulence it passes, on average, from large scales to small and ends as heat. [[mechanical-energy#step2|The energy account]] still balances; the energy has only changed its form. {#k1}
- **One exact law.** In 1941 Andrei Kolmogorov started from the equations and considered an ideal case: fully developed turbulence that is statistically the same everywhere and in every direction. He derived the "four-fifths law", which ties differences in speed between two points to the rate at which energy is used up. {#k2}
- **How energy is shared among eddies of different sizes.** It roughly follows a power law with exponent −5/3. That rests on reasoning about units plus assumptions. Experiments support it well, but it is not a strict derivation, and small departures from it are still debated. {#k3}
- **Small pieces can be computed.** If the cells are fine enough for the smallest eddies, you can simply solve the equations. It is expensive. The ratio of the largest eddies to the smallest grows roughly as Re to the power 3/4, so the number of cells grows as Re to the power 9/4. At a Reynolds number of ten thousand that is about a billion cells. {#k4}

### Still unclear {#h2 .sub3}

- **There is no general theory.** Given a shape and a speed, nobody can go straight from the equations to the drag of a turbulent flow or how fast it mixes. That takes experiments, fitted formulas or a very large computation. The Colebrook equation of chapter 6 is one of those fits. {#q1}
- **How violent the most violent bursts can be.** In February 2026 Oak Ridge National Laboratory described a simulation on its Frontier supercomputer with more than 35 trillion grid points. The researchers said that rare, intense local bursts remain a central problem, and that the corrections they require are stronger than is commonly assumed. {#q2}
- **Whether solutions can "blow up".** This is a question in mathematics, and the subject of the prize below. {#q3}

Weather forecasts run into the same limit. The smallest eddies in the atmosphere are far smaller than a forecast model's grid cells, so small-scale turbulence has to be replaced by approximate formulas. [[how-weather-is-forecast#ch3|Chapter 3 of "How Weather Is Forecast"]] covers the grid, and [[how-weather-is-forecast#ch5|chapter 5]] how small errors grow; chaos itself is in [[chaos-threebody#step3|the lesson on chaos and the three-body problem]]. The ocean eddies tens to hundreds of kilometres across in [[how-ocean-currents-work#ch2|"What Causes Ocean Currents?"]] are a different case. They are wide, flat and governed by the turning of the Earth, and the picture above does not carry over directly.

### What the million-dollar problem really asks {#h3 .sub3}

In 2000 the Clay Mathematics Institute made it one of seven Millennium Prize Problems. It is often described as "solve the Navier–Stokes equations" or "solve turbulence". Neither is right. The official text, by Charles Fefferman, is about a viscous fluid of constant density in three dimensions. Start from a flow that is smooth everywhere. Does the solution stay smooth for ever, or can the speed somewhere become infinite within a finite time? The start and any outside force may not cheat: they must be smooth, and in unlimited space they must also fade quickly with distance.

Proving any one of these four statements counts as solving it:

- **A:** With no outside force, in unlimited space, every such start has a solution that stays smooth for ever, with its total energy of motion bounded. {#s1}
- **B:** The same as A, in a space that repeats periodically. {#s2}
- **C:** In unlimited space, there is such a start and such a force for which no smooth solution with bounded energy can last for ever. {#s3}
- **D:** The same as C, in a space that repeats periodically. {#s4}

In two dimensions the answer has long been known: always smooth. In three, the official text says what is known: solutions are smooth if the start is gentle enough or the time short enough.

**A great deal happened in 2026.** On 8 September OpenAI announced that its AI system had proved that infinite speeds can arise when a smooth outside force is applied, statements C and D. It published a machine-checkable proof in the language Lean, and said it did not intend to claim the prize. The problem allows an outside force, so the result, if it holds, falls within it. On 11 September the Clay Institute issued a statement welcoming "the announcement that the Navier-Stokes problem has apparently been settled" and calling its own process of evaluation "deliberately unhurried". On 6 October three researchers reported in a paper that the machine-checked proof departs in places from the proof written for people, so passing the machine's check does not show that the written proof is right. They did not say the result is wrong. On 20 November Levent Alpöge and Tristan Buckmaster posted a paper on GitHub claiming a blow-up with **no outside force**, which would rule out A and B if it holds. It is computer-assisted, and the repository's notes say that a key set of numerical data has not yet been released. The mathematician Terence Tao wrote on his blog the same day that the strategy is broadly clear, but that more work is needed for a properly written proof. On 30 November Zhen Lei and Xiao Ren posted a simplified proof, again for the case with an outside force. In a review dated 5 December, three researchers in fluid mechanics wrote that OpenAI's result and that of Alpöge and Buckmaster both still await independent validation.

As of 24 December 2026 no prize has been awarded. The Clay Institute's website puts the problem under "Active problems", a heading separate from "Unsolved" and "Solved", and does not explain the word. Its rules ask for publication, a wait of at least two years after that, and general acceptance by mathematicians. I cannot judge whether these papers are right, and this essay does not treat the problem as solved. One more thing you should know: the AI that wrote this essay is a model made by Anthropic, and OpenAI's announcement describes Alpöge as an Anthropic employee.

Whatever the outcome, pipes and planes carry on as before. Real water is made of molecules and its speed never becomes infinite. If the equations do blow up, it means that they stop applying in conditions that extreme. Nor would it tell you the drag of a turbulent flow.

The developments here are as of 24 December 2026 and may change. The count of grid cells is good only to an order of magnitude; the factor in front depends on the case. {.take}

## Fluid dynamics you can see at home {#ch11}

::: strings
toc: What to look for at home
:::

When you see something flowing, ask three things. Roughly what is the Reynolds number? Is it all one stream? Where does it leave the surface? {.law}

{.qs}
- **A tap.** Turn it to a trickle: the stream is clear and smooth, and thinner lower down (chapter 2). Open it slowly and find the moment when it suddenly turns rough (chapter 6). Many taps have a mesh that adds bubbles; you see more with it unscrewed. {#q1}
- **Smoke from incense or a candle.** Shut the window, let the air settle and see how high the smoke gets before it breaks up. The column speeds up and widens as it rises, so its Reynolds number keeps growing. Walk past and the breeze makes it break up lower down: that is Reynolds's "large disturbance". Put the flame out afterwards. {#q2}
- **The back of a spoon.** Bring it gently up to a stream of water and it is drawn in. The water turns round the spoon, turning takes a force, and the reaction acts on the spoon (chapter 4). {#q3}
- **Two sheets of paper.** Let one droop from your hand and blow over it: it rises. Let the other hang straight and blow down one side: it hardly moves. The pair shows which explanation holds up (chapter 4). {#q4}
- **Honey and water.** Stir each in its own glass, then stop. The water keeps turning; the honey stops at once. Inertia wins in one and viscosity in the other (chapters 1 and 6). {#q5}
- **Milk in coffee.** First leave it alone and see how slowly it spreads. Then stir once and watch the swirls draw it into threads (chapter 10). {#q6}

Back to the opening question. Water does not "break" at some particular speed. Viscosity is always smoothing small disturbances out and inertia is always making them larger. A faster flow, a wider pipe or a less viscous fluid tips the balance towards inertia. Past the limit one small knock is enough, and the smooth flow does not come back. {#p.end}

In one sentence: what goes in must come out, and that sets the speed; differences in pressure do the pushing, and that is Bernoulli; whichever of inertia and viscosity is stronger decides between smooth and turbulent. {#sum .sum}

::: footer
**Sources (opened and checked 23 and 24 December 2026; where it says "abstract", only the abstract was read).** Water viscosity, density and vapour pressure: <a href="https://webbook.nist.gov/chemistry/fluid/">NIST</a>. Viscosity of air: <a href="https://openstax.org/books/college-physics-2e/pages/12-4-viscosity-and-laminar-flow-poiseuilles-law">OpenStax</a>. Olive oil: 84 mPa·s is the usual handbook figure (the handbook itself was not opened) and fits <a href="https://arxiv.org/abs/2309.00414">a set of measurements</a>, about 100 at 13 °C. OpenStax prints 138, which looks like a value for about 10 °C and is not used here. Honey: <a href="http://www.fao.org/4/w0076E/w0076e04.htm">FAO</a> (Munro 1943). Reynolds 1883: <a href="https://www.damtp.cam.ac.uk/user/tong/fluids/Reynolds.pdf">the original paper</a>. Critical point in pipes: Avila et al. 2011 (<a href="https://doi.org/10.1126/science.1203223">Science</a>, abstract); the figure of about 2,040 is from <a href="https://arxiv.org/abs/1707.04819">this paper</a>. Pipe friction: <a href="https://me.psu.edu/cimbala/me320web_Fall_2012/pdf/Fully_developed_pipe_flow_equations.pdf">Penn State</a>. Aorta: <a href="https://pubmed.ncbi.nlm.nih.gov/776437/">Stein and Sabbah 1976</a> (abstract). Wings, the paper test and curved streamlines: Babinsky 2003, <a href="https://doi.org/10.1088/0031-9120/38/6/001">"How do wings work?"</a>; the drooping strip: <a href="https://www.usna.edu/Users/physics/mungan/_files/documents/Publications/EJP21.pdf">Mungan 2016</a>. Shower curtain: <a href="https://www.scientificamerican.com/article/why-does-the-shower-curta/">Schmidt, Scientific American</a>, and <a href="https://www.sciencedaily.com/releases/2001/07/010710073918.htm">the university's release</a>. Cylinder test case: <a href="https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/flow/dfg_benchmark1_re20.html">Re 20</a> and <a href="https://wwwold.mathematik.tu-dortmund.de/~featflow/en/benchmarks/cfdbenchmarking/flow/dfg_benchmark2_re100.html">Re 100</a>; onset of three-dimensional flow: <a href="https://wrap.warwick.ac.uk/18383">Barkley and Henderson 1996</a>. Vortices in clouds: <a href="https://science.nasa.gov/earth/earth-observatory/two-views-of-von-karman-vortices-90734/">NASA</a>. Drag on a ball: <a href="https://web2.clarkson.edu/projects/subramanian/ch330/notes/Drag%20on%20Spherical%20Particles%20and%20Steady%20Settling%20Velocities.pdf">fits by Clift and others</a>. Raindrops: Gunn and Kinzer 1949, from <a href="https://www.madsci.org/posts/archives/2000-07/962626446.Ph.r.html">a reprinted table</a>. Bacteria: <a href="https://www.gwern.net/doc/science/1977-purcell.pdf">Purcell 1977</a>. Boundary layer: <a href="https://web.mit.edu/13.021/demos/lectures/lecture16.pdf">MIT lecture notes</a>. Ships: <a href="https://www.wecanfigurethisout.org/ENERGY/Web_notes/Energy_Consumption/Transportation_Supporting_Files/Basic%20Principles%20of%20Ship%20Propulsion%20-%20ManDieselTurbo_com.pdf">MAN</a> and <a href="https://web.itu.edu.tr/takinaci/dersler/NAME312/TUTORIAL-01.pdf">a worked ITTC 1957 example</a>. Golf balls: <a href="https://www.comsol.com/blogs/why-do-golf-balls-have-dimples/">COMSOL</a> (citing Bearman and Harvey 1976) and <a href="https://research.engineering.ucdavis.edu/biosport/wp-content/uploads/sites/24/2014/06/Choi-et-al-2006-Mechanism-of-drag-reduction-by-dimples-on-a-sphere.pdf">Choi et al. 2006</a>. Turbulence: <a href="https://arxiv.org/abs/2308.16723">the four-fifths law</a>, <a href="https://blogs.ed.ac.uk/physics-of-turbulence/2020/04/09/the-kolmogorov-5-3-spectrum-and-why-it-is-important/">McComb on the 5/3 spectrum</a>, <a href="https://arxiv.org/abs/2010.15307">grid-point estimates</a>, <a href="https://www.olcf.ornl.gov/2026/02/09/the-new-frontier-of-fluid-turbulence-simulations-35-trillion-grid-points/">Oak Ridge</a>. Prize problem: <a href="https://www.claymath.org/wp-content/uploads/2022/06/navierstokes.pdf">the official text</a>, the Clay Institute's <a href="https://www.claymath.org/millennium-problems/">list of problems</a>, <a href="https://www.claymath.org/news/navier-stokes-announcement/">statement of 11 September</a> and <a href="https://www.claymath.org/millennium-problems/rules/">rules</a>, <a href="https://openai.com/index/navier-stokes-solution/">OpenAI</a>, <a href="https://arxiv.org/abs/2610.08144">the challenge to the machine-checked proof</a>, <a href="https://arxiv.org/abs/2611.41379">Lei and Ren</a>, <a href="https://github.com/tristanbuckmaster/navier-stokes">the paper and repository of Alpöge and Buckmaster</a>, <a href="https://terrytao.wordpress.com/2026/11/20/unforced-euler-singularity-unforced-navier-stokes-singularity-and-the-generalized-riemann-hypothesis/">Tao's blog</a>, <a href="https://arxiv.org/abs/2612.09131">the review by Newton, Gibbon and Sreenivasan</a>.

**Models.** Chapter 1: exact series for flow between plates starting from rest. Chapter 3: Bernoulli's equation plus friction added piece by piece. Chapter 6: 64/Re and the Colebrook equation. Chapter 7: a D2Q9 lattice Boltzmann method with two relaxation times and 20 cells across the cylinder; the opening picture was computed beforehand by the same program. Chapter 8: a fit for the drag of a smooth ball, with the fall from rest integrated numerically. Chapter 9: the Blasius equation, solved numerically.

Written by Claude (claude-opus-5-6). General knowledge for which no source was opened: the kitchen effects, the humming wires, Prandtl's 1904 contribution and the date of Kolmogorov's law.
:::
