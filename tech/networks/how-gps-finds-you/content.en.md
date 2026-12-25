---
lang: en
title: How Does GPS Work, and Why Does It Fail Between Tall Buildings? · A Hands-on Essay
desc: Your phone only listens. How GPS turns signal delays into a position, why it needs 4 satellites, how accurate it is, and why it drifts between tall buildings.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.m: {v} m
u.km: {v} km
u.cm: {v} cm
u.ms: {v} ms
u.us: {v} µs
u.ns: {v} ns
u.db: {v} dB
u.day: {v} d
u.deg: {v}°
u.s: {v} s
u.tecu: {v} TECU
u.acc: {v} m/s²
u.chip: chip {v}
u.x: {v}×
na: —
:::

# How Does GPS Work, and Why Does It Fail Between Tall Buildings? {#hero}

::: strings
kicker: Technology · Networks · A hands-on essay
:::

The satellites are 20,000 km away and their signal is weaker than the noise in your phone.<br>So how does the phone know where you are, and why does it put you across the street once you walk between towers? {.sub}

**Navigation satellites keep broadcasting where they are and what time it is. Your phone sees how long each signal took to arrive, multiplies by the speed of light, and has its distance to that satellite. With four satellites it can solve for its three coordinates and for the error of its own cheap clock.** The phone only listens, and the satellites have no idea it exists. Between tall buildings GPS drifts because some satellites are blocked, while the signals of others arrive only after bouncing off a wall. They travel tens of metres too far, and the phone treats the path as a straight line. Chapters 1 and 2 get from travel time to position. Chapter 3 digs the signal out of the noise. Chapters 4 and 5 ask where the errors come from and how big they are. Chapter 6 goes into the city, chapter 7 settles the relativity question, and chapter 8 goes indoors and into tunnels. Chapter 9 covers who can know where you are, and how signals get jammed or faked. Chapter 10 looks at BeiDou, Galileo and what is new, and chapter 11 is about what to do when the dot drifts. {.lead}

This essay was written by AI. GPS, BeiDou, Galileo and GLONASS all work the same way, and together they are called satellite navigation. Most figures below are for GPS, because its public documents are the most detailed. The numbers in the models are computed by code on this page, and where I chose a setting myself, the text says so. The page never reads your location. For a shorter version, see [[inside-a-phone#gps|the positioning chapter of the essay on what is inside a phone]]. {.note}

## How does GPS work? {#ch1}

::: strings
toc: Travel time gives distance
:::

Each satellite writes into its signal the moment it was sent. Note the moment it arrives, subtract, multiply by the speed of light, and you have the distance. {.law}

In a thunderstorm people count the seconds between the flash and the bang to judge how far off the lightning is. Sound covers about 340 metres a second, so three seconds means about a kilometre. It works because you know when the sound set out: the flash told you.

Navigation satellites do the same thing, except that the departure time is written into the signal itself. Each satellite carries atomic clocks and endlessly broadcasts two things: the time, and a set of orbit numbers from which you can work out where it is right now. GPS satellites are about {=ch1.alt} km up and move at about {=ch1.v} km/s. (For why that speed, see [[gravity-orbits#step4|gravity and orbits]] and [[kepler-orbits]]; for how they got there, see [[how-rockets-reach-orbit#ch7|chapter 7 of the rocket essay]].) From straight overhead the signal takes about {=ch1.ms0} ms to reach you; from near the horizon, about {=ch1.ms1} ms.

Light travels 300 metres in a microsecond and 30 centimetres in a nanosecond. To find a position to a few metres you must time things to about a hundred-millionth of a second. That is the hard part of the whole business, and nearly every chapter from here on is about nanoseconds.

::: diagram dg-oneway keys=dg.oneway
cap: Fig. 1. The signal goes one way only. Satellites broadcast like lighthouses, the phone works out its own position, and nothing goes back up. Not to scale.
aria: Three satellites at the top, each with an arrow pointing down to a phone. The arrows are labelled with the time sent and the satellite's position. The phone is labelled as doing its own sums. No arrow goes from the phone to a satellite.
sat: Satellites: the time, and where I am
time: about 67 ms
phone: Phone: listens, does the sums
none: nothing is sent back
:::

One satellite gives one distance, which puts you somewhere on a huge sphere around it. Two spheres meet in a circle. A third sphere cuts that circle at two points, one near the ground and one far out in space, which you can throw away. So three seem to be enough. The next chapter shows why they are not.

The answer ends up as latitude, longitude and height. How two numbers can name a spot on the ground is covered in [[latitude-longitude#step0|latitude and longitude]].

This chapter treats the signal as going straight, at the speed of light in a vacuum. In fact air slows it a little and buildings bend its path. Chapters 5 and 6 count the cost. {.take}

## Why does GPS need 4 satellites? {#ch2}

::: strings
toc: The fourth satellite sets your clock
:::

Your phone's clock is wrong, but it is wrong by the same amount for every satellite. One extra satellite is enough to work out that shared error. {.law}

The satellites carry atomic clocks. Your phone has a small quartz crystal, and for quartz to be off by a microsecond is nothing unusual. A microsecond is 300 metres. Putting an atomic clock in every phone is out of the question, so the trick is to stop asking for a good clock, and treat "how wrong is my clock?" as one more unknown to solve for.

Space has three coordinates. Add the clock error and there are four unknowns, so you need four equations, which means four satellites. Because the clock error is mixed into every measured distance, these are not called distances but **pseudoranges**.

You can do the whole thing with pencil and paper. Flatten the problem onto level ground, so that the unknowns are two coordinates and one clock error, and three radio towers are enough.

- The towers stand at A(0, 0), B(14, 0) and C(0, 12), in kilometres. {#e1}
- You measure pseudoranges of 15 to A, 17 to B and 7 to C. Your clock runs a little ahead, so all three are too long, and by the same amount. Call it b. {#e2}
- The true distances are 15 − b, 17 − b and 7 − b. Subtract the circle equations of A and B: the squares cancel and leave x = (33 + b) ÷ 7. Subtract A and C, and you get y = (40 − 2b) ÷ 3. {#e3}
- Now guess b. Suppose the clock is right, b = 0. That gives ({=ch2.x0}, {=ch2.y0}), which is {=ch2.d0} km from A. But you measured 15. It doesn't fit. {#e4}
- Try b = 1. The distance to A is {=ch2.d1} and should be 14. Still wrong, but closer. {#e5}
- Try b = 2. Then x = 5, y = 12, and the distance to A is exactly 13 = 15 − 2. Check B: √(9² + 12²) = 15 = 17 − 2. And C: 5 = 7 − 2. Everything fits. {#e6}

You are at (5, 12), and your clock is ahead by the time light takes to cover 2 km, about {=ch2.us} µs. Nobody told you how wrong your clock was. The three numbers had to agree with one another, and that forced the answer out.

::: diagram dg-plane keys=dg.plane
cap: Fig. 2. The sum above, drawn to scale. The dashed circles use the raw pseudoranges and never meet at one point. Take 2 km off every radius and the solid circles cross at (5, 12).
aria: Three towers A, B and C on a plane. Three dashed large circles miss one another. Three solid smaller circles all pass through one point, labelled You.
a: A
b: B
c: C
me: You (5, 12)
raw: raw pseudoranges
fix: each 2 km shorter
:::

There is a bonus. Once the sum is done, the phone also knows the exact time. Many of the clocks in phone masts, power grids and financial institutions are set by listening to navigation satellites.

A real receiver usually sees a dozen satellites or more, so it has more equations than unknowns. It no longer asks every equation to fit perfectly, and looks instead for the position that makes the total misfit smallest. That is [[how-much-is-in-a-table#ch4|least squares]]. The spare satellites also check one another: if one keeps disagreeing with the rest, it gets thrown out.

If you want to drag the clock error yourself and watch three circles close up, there is [[inside-a-phone#gps|a model for that in the phone essay]], so I won't repeat it here.

All this relies on the clock error being the same for every satellite. An error that affects only one satellite is not absorbed. It turns into a position error. Remember that sentence for chapter 7. {.take}

## How does a phone hear a signal weaker than the noise? {#ch3}

::: strings
toc: Digging a signal out of noise
:::

The satellite sends a pattern the phone already knows by heart. The phone slides its own copy along until the two line up, and at that moment the signal stands out of the noise. {.law}

In a loud restaurant you can't make out what the next table is saying. But if they start singing a song you know, you can follow it, because you know which note comes next. Knowing what to expect is a huge advantage.

A satellite signal is far worse off than the next table. The GPS interface specification guarantees a received power of at least −158.5 dBW, about 1.4 × 10⁻¹⁶ watts. Next to the noise of an ordinary receiver, the signal has only about 1/{=ch3.w} of the power ({=ch3.db} dB below; the noise level is the one used in [[what-travels-through-empty-space#ch9|chapter 9 of the essay on signals through space]], which also works out why the signal gets so faint).

Every GPS satellite has its own civilian code: 1,023 values of +1 or −1, repeated every millisecond. It looks like coin tosses but follows a public rule, and the phone stores the codes of all the satellites. It takes a millisecond of what it received, multiplies it value by value with its own copy and adds everything up. Out of line, half the products are positive and half negative, and the sum is near zero. In line, every product is positive and the sum is as large as it gets. This is called **correlation**, the same move as [[convolution#step3|sliding one shape over another and measuring the overlap]]. Noise follows no pattern, so its contributions keep cancelling the longer you add.

::: diagram dg-code keys=dg.code
cap: Fig. 3. Comparing with a copy. Out of line, the products are a mix of plus and minus. In line, they are all plus. A short stretch of made-up code, for illustration.
aria: Top half: the received code and a copy shifted by two cells; the products are about half green and half red. Bottom half: once lined up, every product is green.
got: received code
rep: my copy (out of line)
rep2: my copy (lined up)
mul: product: plus and minus
mul2: product: all plus
:::

How far you had to slide the copy tells you how late the signal is. One step, called a chip, is about {=ch3.chip} m, and the receiver splits chips into fine fractions to get down to metres. Because the code repeats every millisecond, it gives only the remainder. The whole multiples of {=ch3.km} km come from the time written into the signal.

::: lab ch3-model
model.title: Find the hidden code
model.how: The top chart shows the first 120 chips received, with the real code hidden inside in orange. The bottom chart shows the correlation for every position of the copy. Raise the signal loss first and watch the spike sink. Then add up for longer and watch it come back. Finally try another satellite's code.
ctl.ms: Add up for
ctl.loss: Loss from obstacles
ctl.delay: True delay
ctl.rep: Compare with
rep.same: this satellite's code
rep.other: another satellite's code
cv.aria: Top: the received signal, buried in noise, with the real code. Bottom: the correlation at 1,023 positions, with a spike where the copy lines up
cv.raw: received
cv.code: hidden code
cv.x: chips the copy was moved
cv.y: correlation (1 = perfect match)
read.best: Tallest peak at
read.true: True delay
read.ratio: Tallest ÷ next tallest
read.loud: In one chip, noise amplitude is
say.found: Found. The spike at chip {d} means the signal is <em>{us} µs</em> late, plus some whole number of milliseconds. From the top chart alone you would never know anything was there.
say.lost: Not found. The tallest peak is at chip {d}, but it is only the luckiest bit of noise. <em>Add up for longer</em> and try again.
say.weak: The tallest peak is in fact in the right place, but it barely beats the next one, so a receiver <em>could not trust it</em>. Add up a little longer.
say.wrong: With another satellite's code there is <em>no spike, however long you add up</em>. That is why dozens of satellites can share one frequency without getting in each other's way.
:::

Add up for four times as long and the noise is halved relative to the signal. That is why a phone near a window can still get a fix, but needs a moment. With 20 dB of loss only a hundredth of the signal is left, and it takes fifty to a hundred milliseconds of adding to find it. The phone must also guess the [[doppler-effect|Doppler shift]] caused by the moving satellite, so a cold start means a lot of combinations to try.

Riding on the code is a very slow stream of data, 50 bits a second, carrying the time and the orbit. One full page is 1,500 bits, which takes 30 seconds. So a receiver that knows nothing must wait at least half a minute or so after switching on. Phones are usually much faster, and chapter 8 explains the shortcut.

The model assumes the carrier wave is already matched and the data bits are known. In a real receiver a data bit may flip every 20 ms, and unless that is dealt with, the sum starts cancelling itself. The loss in decibels is yours to set and does not stand for any particular wall. Radar also adds up many weak echoes to hear them; see [[how-radar-works#ch3|How Does Radar Work?, chapter 3]]. {.take}

## Why do bunched satellites make the error bigger? {#ch4}

::: strings
toc: Geometry multiplies the error
:::

If every distance is slightly off, well-spread satellites put you slightly off. Bunched satellites take the same error and multiply it several times over. {.law}

Suppose you are out hiking and fix your position from two hilltops. If one is due north and the other due east, your two lines cross at a right angle, and drawing one a little crooked moves the crossing only a little. If both hills lie in nearly the same direction, the lines are almost parallel, and the same wobble sends the crossing sliding far along them.

::: diagram dg-wedge keys=dg.wedge
cap: Fig. 4. The width of each band is the error of one distance. The bands are equally wide on both sides, but the overlap is very different. A sketch.
aria: Left: two bands cross at right angles and overlap in a small square. Right: two bands cross at a small angle and overlap in a long thin diamond.
good: well apart
bad: nearly aligned
g2: small overlap
b2: long overlap
:::

Turn "how many times over" into a number and you get the **dilution of precision**, or DOP. The horizontal one is HDOP: horizontal error is roughly the error of a single distance times HDOP. It depends only on where the satellites are in the sky, not on how good the signals are. In the model below, well-spread satellites give {=ch4.h0} horizontally and {=ch4.v0} vertically. Bunch them in the east and the horizontal figure becomes {=ch4.h1}.

Vertical is almost always worse than horizontal, for a simple reason. Satellites can be north, south, east and west of you, but they can only be above you. The ones below are hidden by the Earth. So don't take your phone's altitude too seriously.

::: lab ch4-model
model.title: Arrange the satellites
model.how: The first picture is the sky as you look up. The centre is straight overhead, the rim is the horizon and north is at the top. Tap a satellite to select it, then tap where it should go, or use the sliders. The second is the view from above. Each point is one fix, the cross is where you really are, and the ellipse holds about 95% of the points.
ctl.pre: Layout
pre.open: Open sky
pre.bunch: Bunched east
pre.half: Building to the west
pre.street: North–south street
ctl.pick: Selected satellite
ctl.az: Direction (0 is north)
ctl.el: Height above horizon
ctl.sig: Error of one distance
sky.aria: Sky map showing the direction and height of five satellites
cv.aria: Scatter of position fixes. The wider the scatter, the worse the geometry
cv.n: N
cv.e: E
cv.scale: {v} m
read.h: Horizontal, HDOP
read.v: Vertical, VDOP
read.len: Long half-axis, 95% ellipse
read.dir: Error is largest along
dir.0: north–south
dir.1: northeast–southwest
dir.2: east–west
dir.3: northwest–southeast
say.good: The satellites are spread around the sky, and the horizontal error is about <em>{h} times</em> the error of one distance.
say.mid: Fair geometry. The error is largest <em>{dir}</em>, and horizontally it is multiplied by {h}.
say.bad: The satellites are bunched, and the horizontal error is multiplied by <em>{h}</em>. However good the signals, the position will wander {dir}.
say.none: These directions are too alike, and <em>the equations have no usable solution</em>. Move one satellite away.
:::

Try the north–south street. The only visible satellites lie in a strip of sky running north to south, so almost nothing pins you down east to west. HDOP is {=ch4.h2}, and nearly all of the error is across the street. Which side of the road you are on is exactly what GPS is worst at telling.

The GPS performance standard promises that the three-dimensional figure, PDOP, is 6 or less at least 98% of the time, averaged over the globe. That is for a sky with nothing in the way. A phone uses several systems at once, so it has more satellites to choose from, and its geometry is usually a good deal better, especially in a street.

Here every satellite has a random error of the same size, independent of the others. Real errors are not like that. The walls in chapter 6 push several satellites the same way at once. {.take}

## How accurate is GPS? {#ch5}

::: strings
toc: The error budget, and how to read it
:::

Accuracy is not one number. Say which device, in what surroundings and what share of the time, or "accurate to 5 metres" means nothing. {.law}

First the bill. The distance to one satellite contains these errors:

- **The satellite's own clock and orbit.** Ground stations measure and update both all the time. The GPS standard promises 2.0 m or better as a global average (95%). The measured figure officially quoted for one day was 0.643 m (20 April 2021, 95%). {#b1}
- **The ionosphere.** High up, sunlight knocks electrons loose from the air, and they slow the signal down. The delay grows with the number of electrons along the path and falls with the square of the frequency. On the main GPS frequency each TECU (10¹⁶ electrons per square metre) adds about {=ch5.tecu} m. It varies a lot with the time of day, the season and the Sun. {#b2}
- **The troposphere.** The lower air slows the signal too, but most of that can be calculated away. {#b3}
- **Receiver noise and reflections.** A phone's antenna is small and hears from all sides, so this item is often large. In a city it becomes the largest of all. {#b4}

The ionosphere has one helpful property: the delay depends on frequency. If a satellite sends on two frequencies, the lower one arrives later, and comparing the two tells you the delay, so you can remove it. Many phones now receive two frequencies. A receiver with only one uses a simple model broadcast by the satellites. The appendix to the GPS standard says that this leaves less than half of the error.

::: diagram dg-iono keys=dg.iono
cap: Fig. 5. The same stretch of ionosphere delays the lower frequency more. The gap between the two arrivals gives away the size of the delay. Delays drawn in proportion for 1575.42 and 1176.45 MHz.
aria: One satellite sends two beams through a layer of electrons. On a time axis below, the arrival without an ionosphere comes first, L1 slightly later and L5 later still, with delays in the ratio of about 1 to 1.8.
sat: satellite
layer: free electrons
none: with no ionosphere
l1: higher: 1 part late
l5: lower: 1.8 parts late
t: arrival time
:::

::: lab ch5-model
model.title: The error budget
model.how: The bars show the size of each error. The circles show the total horizontal error. Half of all fixes fall in the inner circle, 68% in the middle one and 95% in the outer one. Push up the electron count, then switch to two frequencies. Then bring the count back down and see which is better.
ctl.tec: Electrons overhead
ctl.noise: Noise and reflections
ctl.hdop: Geometry, HDOP
ctl.rx: Ionosphere
rx.none: not corrected
rx.model: broadcast model
rx.dual: two frequencies
bar.aria: Bar chart of the four errors
cv.aria: Three circles around the true position holding 50%, 68% and 95% of the fixes
bar.sat: satellite clock and orbit
bar.iono: ionosphere left over
bar.noise: noise and reflections
bar.air: troposphere left over
bar.all: combined
cv.scale: {v} m
read.r50: Half the time, within
read.r68: 68% of the time, within
read.r95: 95% of the time, within
read.one: Error of one distance
say.iono: The largest item now is the <em>ionosphere</em>. Switch to two frequencies and see whether it goes away.
say.noise: The largest item now is <em>noise and reflections</em>. No ionosphere correction, however good, will help with that.
say.dual: The ionosphere is gone, but combining two frequencies made the noise <em>{k} times</em> larger. In these same conditions the 95% error is {d} m with two frequencies and {m} m with the broadcast model.
say.sat: The largest item left is the <em>satellite's own clock and orbit</em>. A phone on its own can't remove that.
:::

With the default settings the ionosphere adds {=ch5.raw} m, and the broadcast model removes half of it. The horizontal error is then within {=ch5.r50} m half the time and within {=ch5.r95} m 95% of the time. Switch to two frequencies and the 95% figure actually rises to {=ch5.d95} m, because combining two distances makes the noise {=ch5.k} times larger. Raise the electron count to 80 and it is the other way round: {=ch5.s95} m with the broadcast model, still {=ch5.sd95} m with two frequencies. So "dual-frequency is always more accurate" is missing a condition.

Which side wins depends on the 1.5 m of noise I chose. Keep the electron count at 25, and two frequencies win as soon as the noise is below about {=ch5.flip} m: with 0.5 m of noise it is {=ch5.q95d} m against {=ch5.q95m} m for the broadcast model. Keep the noise at 1.5 m, and an electron count above about {=ch5.flipT} turns it round as well. The model also gives both frequencies the same noise. In a real phone the code on the second frequency runs ten times faster, which makes direct and reflected signals easier to tell apart, so its noise is often lower. That is probably where most of the benefit in a city comes from.

Chapter 4's geometry simply multiplies this. Set HDOP to the {=ch4.h2} of that north–south street, leave everything else alone, and the 95% radius goes from {=ch5.r95} m to about {=ch5.st95} m, though the signals are no worse.

Now for reading the numbers. If a cloud of fixes spreads evenly in all directions, the 95% radius is {=ch5.q} times the median, and the 68% radius is {=ch5.q68} times the median. So one maker's "2.9 metres" and another's "6 metres" may describe the same device. The translucent circle on a phone map is defined on Android as 68%. Even if it is perfectly honest, about a third of the time you are outside it.

Here are the published figures side by side:

- **What GPS promises:** a global average of 8 m horizontally and 13 m vertically (95%, performance standard, 5th edition, 2020). It covers only the signal in space, not the air, reflections or your receiver. In practice GPS usually does much better. {#a1}
- **What BeiDou promises:** a global average of 9 m horizontally and 10 m vertically (95%, performance standard 3.0, 2021), again leaving out the air and the receiver. GLONASS states 5 m and 9 m (95%, 2020). Galileo states 7.5 m horizontally and 15 m vertically at least 90% of the time at an average location (95%, 2023). These are minimum promises, worked out in different ways, and can't be used as a ranking. {#a2}
- **A phone under open sky:** usually within a radius of 4.9 m, says the official GPS site, without saying what share of the time. The site cites an experiment from a Stanford online course on GPS, and the two authors' 2015 slides show that 4.9 m is the **average error**, estimated by students around the world with their own phones in 1,087 experiments. In towns and cities the average in the same experiments was 16.8 m. So it is not a "95% of the time" figure, and the phones are more than ten years old. {#a3}
- **A phone in central London:** researchers testing a Sony phone measured a horizontal error of 33.7 m with ordinary positioning (root mean square, 14 sites, published online 2017). In the same trial a dedicated receiver module managed 25.9 m over 18 sites, which included the phone's 14. {#a4}
- **Survey equipment with two frequencies and a correction service:** down to a few centimetres in real time (chapter 10). {#a5}

The model treats every error as random, independent and even in all directions, and lets one HDOP stand for the geometry. The default electron count, the noise and the average satellite height of 40° are my choices, not the figures of any particular phone. For what a solar storm does to positions, see [[what-causes-the-northern-lights#ch8|What Causes the Northern Lights?, chapter 8]]. {.take}

## Why is GPS wrong between tall buildings? {#ch6}

::: strings
toc: In the city you hear echoes
:::

Buildings do two kinds of harm. They block some satellites and bounce the signals of others at you. A bounced signal has travelled further, so the phone moves you the wrong way. {.law}

Shout in a valley and the echo arrives later than the shout. Someone wearing a blindfold and judging distance from the echo alone would think everything was further off than it is.

Streets are no different. Say you stand close to the building on the east side. It hides every satellite in the east from you. But their signals still strike the wall on the west side and bounce back to where you are. The phone receives them, and the code matches. They are just tens of nanoseconds late. It has no idea there was a corner in the path. It concludes that it must be further from those eastern satellites, and moves you west. That is how you can be on the east side of the street while the map insists you are on the west.

There are two cases. If only the bounced signal reaches you, it is called **non-line-of-sight** reception, and the error can be large. If the direct signal and the echo arrive together and overlap, that is **multipath**, and a good receiver can remove part of it.

::: lab ch6-model
model.title: A street with walls on both sides
model.how: The top picture is a cross-section of the street. Green lines are satellites heard directly, red lines arrive only after hitting a wall, and grey ones are blocked. The white dot is you and the orange dot is where the phone puts you. Drag yourself left and right and watch the orange dot. The bottom chart shows the error at every spot across the street.
ctl.p: You, from the left wall
ctl.H: Building height
ctl.W: Street width
ctl.clean: Use direct satellites only (as if the phone had a 3D map and knew which ones are blocked)
cv.aria: Cross-section of a street with buildings on both sides, the rays of six satellites, your true position and the computed one
cv2.aria: The error across the street plotted against your position in it
cv.you: you
cv.fix: phone says
cv.x: your position in the street (m)
cv.y: error (m, plus = right)
read.x: Error across the street
read.y: Error along the street
read.n: Direct / bounced / blocked
read.extra: Extra path of the echo
read.sd: 1 m of range error becomes
say.open: Every satellite across the street is heard directly, and there is <em>no error</em>. Raise the buildings or walk towards a wall.
say.echo: {n} of the satellites arrive as echoes, and the phone pushes you {x} m to the <em>{dir}</em>.
say.wrong: The error is <em>{x} m</em>. The phone puts you across the street or inside the building on the {dir}. Map apps usually pull the dot to the nearest road or path, which is then on the wrong side.
say.clean: With the echoes thrown out, the steady push is gone. The price is fewer satellites: the same range error is now multiplied by <em>{s}</em> across the street.
say.block: Not one satellite across the street can be used. <em>Nothing is left to fix your position across it</em>, and there is no solution.
say.lucky: At this spot every satellite across the street is either direct or fully blocked, so <em>by luck there is no error</em>. Take a step and try again.
dir.l: left
dir.r: right
:::

By default the street is 24 m wide, the buildings are 25 m tall and you stand 5 m from the right-hand wall. The signal of one satellite on the right comes back off the left wall after an extra {=ch6.extra} m, or about {=ch6.ns} ns. The result is an error of {=ch6.x} m across the street and none at all along it. Move a little and the error can suddenly jump, because some satellite has just gone from direct to bounced. Walk down a real street, and you see this as the blue dot hopping about.

Measurements show the same lopsidedness. In the London study above, the phone was off by 15.5 m along the street and 29.8 m across it, and the dedicated receiver by 10.9 m and 23.5 m (root mean square). An earlier study tested a phone at 20 spots in central London. Ordinary positioning got the across-street error under 5 m, roughly what you need to tell one side from the other, only about 25% of the time. It is the same direction as in chapter 4's north–south street: with only a strip of sky along the street left, across is already the weakest direction, and that is just where the echoes push.

What can be done?

- **Use a 3D map.** If you know where the buildings are, you can predict which satellites should be visible. Compare that with which ones actually come in strongly and you can even work backwards to which side you are on. This is called shadow matching, and in the same study it raised that 25% to about 54%. Google said in 2020 that Android uses 3D-map corrections for people on foot in more than 3,850 cities, and that they cut wrong-side-of-the-street cases by about 50% on most phones and about 75% on its own two newest models. Those are the maker's own figures. {#r1}
- **Use a faster code.** On the second frequency the code runs ten times faster, so one chip is only about 30 m and echoes are easier to separate. In one phone test in Hong Kong, the average range error for one of the satellites was 6.32 m on the main frequency and 1.46 m on the second. {#r2}
- **Use more satellites, and other sensors.** See chapter 8. {#r3}

Perfect mirror walls are my assumption, not a measurement. They leave out several things: echoes grow weaker and scatter, signals bend round corners, direct signal and echo overlap, and receivers trust weak signals less and throw out satellites that don't fit. The satellites also lie exactly across or exactly along the street, and each signal bounces at most once. So look at which way the error goes, and don't read {=ch6.x} m as a forecast for any real street. {.take}

## Does GPS really need relativity? Where does "11 km a day" come from? {#ch7}

::: strings
toc: Relativity and "11 km a day"
:::

Satellite clocks do gain about 38.6 µs a day on clocks on the ground. But if they all gain the same amount, your position hardly changes. What goes wrong is the time, and whatever differs from one satellite to the next. {.law}

Two things change the clocks in orbit at once.

- **Gravity is weaker up there, so clocks run faster.** At GPS height they gain about {=ch7.g} µs a day over the ground (see [[what-is-a-black-hole#ch6|gravitational time dilation]]). {#k1}
- **The satellites move fast, so clocks run slower.** At {=ch1.v} km/s they lose about {=ch7.v} µs a day (see [[relativity]]). {#k2}
- **Clocks on the ground move too, carried round by the Earth,** and lose about {=ch7.spin} µs a day. {#k3}

{=ch7.g} − {=ch7.v} + {=ch7.spin} = {=ch7.net} µs, so the satellite clocks come out ahead. (Articles that say 38.5 or 38 have usually left out the third item or rounded.) GPS deals with this by setting the clocks slightly slow before launch. The interface specification spells it out: the base frequency on board is not 10.23 MHz but 10.2299999954326 MHz, and once in orbit it looks like exactly 10.23 from the ground.

::: diagram dg-clocks keys=dg.clocks
cap: Fig. 6. How much a clock in a circular orbit gains or loses per day against the ground. In low orbits speed wins and clocks run slow. In high orbits gravity wins and they run fast. Drawn to scale; the horizontal axis is distance from the Earth's centre.
aria: The horizontal axis is distance from the Earth's centre. A green line for gravity climbs from zero to over forty. A red line for speed rises from about minus thirty towards zero. A gold line for the total crosses zero about three thousand kilometres up and reaches about plus thirty-eight at GPS height.
y: µs per day
x: height (km)
g: gravity
v: speed
n: total
gps: GPS
:::

When the first test satellite with a caesium clock went up in 1977, some people still doubted the effect. So the engineers left the correction off at first and let the clock run for about 20 days. It gained 442.5 parts in a trillion on clocks on the ground, which is {=ch7.nts} µs a day, within about 1% of the prediction. Then they switched the correction on.

So where does "without relativity GPS would be off by 11 km a day" come from? Multiply {=ch7.net} µs by the speed of light and you get {=ch7.km} km. The multiplication is right, but it tells you **how wrong each pseudorange is**, not how wrong your position is. Think back to chapter 2: an error shared by all satellites is absorbed by the unknown clock error. The model below really does solve for the position, using 7 satellites. It assumes that all the clocks were set at one moment, that nobody corrects them afterwards, and that the broadcast orbits themselves are right.

::: lab ch7-model
model.title: Switch relativity off
model.how: Choose what to leave uncorrected, then drag the days. The cyan bar is how wrong the pseudoranges are, and the gold bar is how wrong the computed position is. Both use the same logarithmic scale, on which every step is a factor of 10.
ctl.mode: Leave out
mode.all: correction for all satellites
mode.one: correction for just one
mode.ecc: only the oval-orbit term
ctl.days: Days passed
ctl.e: How oval the orbits are
bar.aria: Bar chart on a logarithmic scale comparing the pseudorange error with the position error
bar.rho: pseudorange error
bar.pos: position error
read.rho: Largest pseudorange error
read.pos: Position error
read.clk: Absorbed as clock error
read.time: The phone's time is wrong by
say.all: Every pseudorange is {r} too short, yet the position is off by only <em>{p}</em>. The clock unknown has swallowed nearly all of it, and the price is that the phone's time is wrong by {t}.
say.one: Only one satellite differs, so the clock unknown can't absorb it, and the position is off by <em>{p}</em>.
say.zero: The clocks have only just been set, so there is no error yet. Drag the days to the right.
say.ecc: Each satellite is at a different point of its own oval, so each error is different and can't be absorbed. The position is off by <em>{p}</em>, however many days have passed.
:::

All the satellites gaining together: after one day the pseudoranges are off by {=ch7.km} km and the position by only about {=ch7.err} cm. That little remainder is there because the phone looks up the orbits at the wrong moment, and in {=ch7.net} µs a satellite moves about {=ch7.move} cm relative to the ground, part of which the clock unknown absorbs again. At other places and times the position error after a day is mostly between 1 and 5 cm. After thirty days the pseudoranges are off by {=ch7.km30} km and the position by about {=ch7.errm} m.

Then why correct for it at all?

- **Because the satellites would not all be wrong by the same amount.** Their clocks were set at different times, so each would have built up a different error. If a single one goes uncorrected, the position is off by about {=ch7.hr} m after an hour and about {=ch7.one} km after a day. Pick another satellite in the same sky and the figure after a day is anywhere from {=ch7.lo} to {=ch7.hi} km. And if you mix systems, their orbits have different heights and their clocks gain at different rates, so the receiver needs yet another unknown. {#w1}
- **Because orbits are not perfect circles.** Near the Earth a satellite moves faster in stronger gravity, so its clock slows a little. Further out it is the other way round. For the most oval orbit GPS allows, 0.02, the clock swings by ±{=ch7.ens} ns, or about ±{=ch7.em} m, and each satellite swings in its own time. This can't be tuned out before launch, so every receiver has to calculate it. If every satellite is at that limit and the term is left out, the position in the model is off by about {=ch7.ecc} m; at other times and places it ranges from a few metres to a few tens of metres. {#w2}
- **Because GPS is also a clock.** It promises time to within 30 ns (95%). Drifting {=ch7.net} µs a day would break that promise about {=ch7.times} times over in a single day. {#w3}

So the fair way to put it is this. The drift is real and has to be dealt with, but it does not make your position slide 11 km a day. The opposite slogan, that GPS could not work at all without relativity, goes too far as well. Ground stations measure the satellite clocks all the time and put corrections into the navigation message, and the field reserved there for a clock's rate has room for about {=ch7.room} times this drift. Even if nobody had heard of relativity, a steady gain could be treated as ordinary clock drift and corrected. But the accumulated error would outgrow its own field in the message after about {=ch7.fill} days, so the clocks would have to be reset again and again, and it is much easier to tune them before launch. What relativity gives engineers is the reason for the drift, its exact size, and the part that rises and falls with the orbit, which no fixed setting can remove.

The model uses the 24-satellite reference layout from the GPS standard, seen from one fixed, made-up spot. The result for "just one" depends on which satellite it is and where it stands in the sky, so go by the order of magnitude. For why a clock runs faster high up, see [[how-gravity-bends-time#ch3|General Relativity Explained, chapter 3]]. {.take}

## How does your phone find you indoors and in tunnels? {#ch8}

::: strings
toc: Indoors, tunnels and inertia
:::

When satellite signals can't get in, the phone pieces together clues that are each imperfect: which masts and Wi-Fi points are nearby, how far you have moved and turned, and where the map says there is a road. {.law}

You can walk around your own home with your eyes shut and not get lost. You remember where you were, you know how many steps and turns you took, and when your hand finds a door frame you correct yourself. A phone does just these three things.

**First, why it starts so quickly.** As chapter 3 said, hearing one satellite's orbit data takes 30 seconds. A phone can download the same data over the network almost at once. Add a rough position and time from the phone mast, and there is far less to search. This is **assisted GNSS**. It saves time and makes weak signals easier to find, but the position itself still comes from the satellites.

::: diagram dg-clues keys=dg.clues
cap: Fig. 7. Every clue has a weakness, and together they work. The ranges are rough orders of magnitude and vary a lot with the surroundings.
aria: Five rows: satellites, Wi-Fi and Bluetooth, phone masts, motion sensors and map. Each row names a weakness, and arrows lead from all of them to a box on the right that combines them.
sat: Satellites
sat2: blocked, bounced
wifi: Wi-Fi, Bluetooth
wifi2: must be mapped first
cell: Phone masts
cell2: tens of metres to km
imu: Motion sensors
imu2: drift over time
map: Map
map2: knows only the roads
out: one dot and one circle
:::

- **Wi-Fi and Bluetooth.** The phone listens for nearby hotspots and looks up where they are in a database. Much of that database was gathered by users' own phones reporting as they went. Apple, for one, says that with Location Services on, a device will periodically report the locations of nearby hotspots and phone masts. Newer phones and routers can also time a signal's round trip. For the older version of this (802.11mc), Android's calibration target is a range error within 2 m 90% of the time at 80 MHz bandwidth. The router has to support it, and its position must be known. {#s1}
- **Phone masts.** They work wherever you have signal, but only coarsely. {#s2}
- **Motion sensors.** The accelerometer, gyroscope and barometer know how you move and how many floors you have climbed, with no outside signal at all. The trouble is that errors pile up, because every tiny bias gets added up twice. See [[inside-a-phone#accel|why inertial navigation drifts]]. {#s3}
- **The map.** A car is on a road, not in the river. Pulling the dot to the nearest road is called **map matching**. {#s4}

A common way to combine them, each weighted by how far it can be trusted, is the [[kalman|Kalman filter]]. Below, a car drives into a tunnel and meets some slow traffic inside.

::: lab ch8-model
model.title: Into the tunnel
model.how: The grey stretch is the tunnel, with no satellite signal. The top picture is a view from above, stretched sideways across the road. White is the true route and orange is the phone's version. The bottom chart shows the error, and the purple band is how wrong the phone thinks it might be. Turn the motion sensors off and on, then add the map and the beacon one at a time.
ctl.len: Tunnel length
ctl.bias: Constant sensor error
ctl.imu: Use motion sensors
ctl.map: Use map matching
ctl.beacon: A Bluetooth beacon halfway through the tunnel
cv.aria: View from above of the true and estimated routes, with the tunnel in grey
cv2.aria: Error along the road against time, with a purple band showing the filter's own estimate of its error
cv.true: true route
cv.est: phone's version
cv.tun: tunnel
cv.xs: distance along the road (m)
cv.x: time (s)
cv.y: error along the road (m)
cv.band: its own 95% estimate
read.t: Time in the tunnel
read.a: Largest error along the road
read.c: Largest error sideways
read.end: Error along the road at the exit
say.off: Without motion sensors the phone can only assume you are <em>still going as fast as when you entered</em>. It doesn't know about the traffic, and is off by up to {a} m.
say.imu: The motion sensors noticed you brake. The error drops to {a} m, but it <em>grows faster and faster with time</em>.
say.map: The map keeps you on the road, so sideways you are off by only {c} m. How far along the road you are <em>it can't say</em>, and that error is still {a} m.
say.beacon: Passing the beacon pulls the error back once, and the largest is now {a} m. <em>Put one in every so often</em> and it stays small.
:::

The default tunnel takes {=ch8.s} seconds. Without motion sensors the phone is off by up to {=ch8.a0} m along the road, enough to make you miss an exit inside the tunnel. With them it is {=ch8.a1} m. Adding the map cuts the sideways error from {=ch8.c1} m to less than 1 m but does nothing along the road. With one beacon, the largest error along the road is {=ch8.a3} m. Some real tunnels have beacons like this installed.

Now look at the purple band. When the sensor has a constant error, the orange line leaves the range the phone gives itself. The filter believes its errors are random and doesn't know that it always leans the same way. A small circle tells you the phone is confident. It doesn't tell you the phone is right.

The model has one straight road and a sensor error that never changes, and I chose how the car slows down. Real phones also estimate that error and subtract it, and may use wheel speed or step counts. {.take}

## Can GPS satellites track you? Can GPS be jammed or faked? {#ch9}

::: strings
toc: Who knows where you are, who can fool you
:::

When a phone receives satellite signals it sends nothing to the satellites, so they can't find you. Those who can know where you are include the apps that get the result and the companies that connect you. {.law}

A radio station doesn't know who is listening, and navigation is the same. The official GPS site compares the satellites to lighthouses broadcasting one way, and says that the government operators of GPS cannot locate your phone. In flight mode, with every connection off, a phone can usually still work out its own position, as long as its receiver chip is left on.

There is one exception to be clear about. Some phones can send short messages or emergency calls by satellite, for example with BeiDou's regional short message service. That is a different feature. BeiDou's official standard says that the terminal must be able to transmit to the satellites and that the user must register first. While you use it, you are no longer only listening.

::: diagram dg-who keys=dg.who
cap: Fig. 8. The position is worked out inside the phone. Where it goes next depends on what you have allowed and who provides your connection.
aria: On the left, an arrow points from a satellite to a phone in the middle, with no arrow back. On the right, three arrows lead from the phone to apps, the system's location service and the phone network, each with a note on what it knows.
sat: Satellite
sat2: only sends
phone: Phone
app: Apps
app2: know if you allow it
os: Location service
os2: looks up hotspots
net: Phone network
net2: knows your mast
:::

- **Apps.** An app with location permission gets the coordinates and can send them to its own servers. If you allow only approximate location, it learns only the general area, which Android describes as about 3 square kilometres. Photos can carry coordinates too. {#v1}
- **The system.** To use Wi-Fi positioning, the phone has to look up the identifiers of nearby hotspots. Each company describes how it anonymises this, and it is worth reading. {#v2}
- **The phone network.** To put calls through to you, the network has to know roughly which masts you are near. Whether GPS is on makes no difference. There is also a special case: in more than 30 countries, a phone that calls the emergency number automatically sends the position it has worked out to the emergency services. {#v3}
- **Websites.** Even without permission, a site can guess your general area from your IP address. {#v4}

The other side of the coin is that such a weak signal is easily drowned.

**Jamming** smothers the signal in noise, and the receiver stops working. In 2012 a landing guidance system at Newark airport in the United States was disturbed during tests before it went into service. In August investigators found the reason: a driver had a jammer in his company vehicle. According to the Federal Communications Commission, he said it was there to block the tracking system his employer had installed. In 2013 the commission proposed a fine of $31,875. Using a jammer is illegal in many countries, because it affects everyone nearby.

**Spoofing** is worse. Fake signals are sent that look real, and the receiver calmly computes a position that is wrong. In June 2017 the captain of a ship in the Black Sea reported that the ship's navigation showed it near an airport on land, more than 25 nautical miles from where it was, and said more than twenty ships nearby had the same trouble. The US maritime authorities issued a warning, noting that the incident had not been confirmed.

Aviation is hit harder. The airline association IATA said in 2025 that cases of aircraft losing the GPS signal rose by 220% between 2021 and 2024. In March 2026 the European aviation safety agency EASA said interference had become a regular occurrence on the edge of conflict zones, with effects reaching well beyond them. Aircraft don't lose their way because of it, since they also have inertial navigation and radio beacons on the ground, but it adds to the crew's workload.

For the rest of us the most useful defence is to compare. If your position suddenly jumps to an airport tens of kilometres away, and the time goes wrong with it, don't believe it. Read the road signs.

This chapter says what has happened, not how it is done. Rules differ from country to country, and this is not legal advice. For the old methods that ships still keep for when the satellites fail, see [[how-sailors-found-longitude#ch10|How Did Sailors Find Longitude?, chapter 10]]. {.take}

## How do BeiDou, Galileo and GLONASS differ from GPS, and can they get better? (December 2026) {#ch10}

::: strings
toc: Four systems, and what is new
:::

The four global systems work the same way, and phones usually use them together. More accuracy comes from measuring the carrier wave instead of the code, and more trust from signing the signal. {.law}

Each extra system puts dozens more satellites in the sky and improves the geometry of chapter 4.

- **GPS** (United States): a baseline of 24 satellites, about {=ch1.alt} km up. More are in use: the almanac published by the US Coast Guard lists 32, all marked healthy (checked 23 December 2026). {#y1}
- **BeiDou** (China): a baseline of 24 satellites in medium orbit at 21,528 km, plus 3 geostationary and 3 in tilted synchronous orbits, all at 35,786 km, which spend much of their time over Asia and the Pacific. Users there can often see a few more satellites high in the sky, which helps a phone down between buildings. The 3 geostationary satellites also carry regional short messages for China and nearby areas. Officially 50 satellites were operating in orbit on 31 July 2026. {#y2}
- **Galileo** (European Union): a baseline of 24 satellites, about {=ch10.gal} km up. The official status page lists 32, of which 27 are usable (checked 23 December 2026). {#y3}
- **GLONASS** (Russia): a baseline of 24 satellites, about 19,100 km up. Its orbits are tilted by 64.8°, more than the others, which serves high latitudes better. I could not open its official status page, so I give no count of satellites in use. {#y4}

So if you ask whether your phone uses GPS or one of the others, the answer is usually several of them at once.

**From metres to centimetres.** Everything so far measured the code, where one chip is {=ch3.chip} m and has to be finely divided to reach metres. The carrier underneath is a wave, and on the main GPS frequency one wave is only {=ch10.wl} cm long. Its phase can be measured to millimetres. The catch is that every wave looks like every other, so you don't know how many whole waves lie in between. Work out that whole number, then use a nearby base station at a known position, or precise corrections sent by satellite, to remove the errors of orbit, clock and air, and you reach centimetres. Surveyors, farm machinery and some drones do exactly this.

Galileo's free High Accuracy Service aims for 20 cm horizontally and 40 cm vertically (95%), after a few minutes of settling. BeiDou has a similar service for China and nearby areas, with a standard of 0.3 m horizontally and 0.6 m vertically (95%, two frequencies, up to 30 minutes to settle). Phones rarely get there. Their antennas are small, reflections are many, and the hand holding them keeps moving.

**Signing the signal.** On 24 July 2025 Galileo's navigation message authentication went into service, free for everyone. A receiver can check that the orbit and time data really came from Galileo. It helps to notice fake signals sooner, but the operators themselves say that it does not prevent spoofing and gives no protection against jamming. {#n1}

**Lower satellites.** Satellites in low orbit are much closer. Their signals can be much stronger, and they cross the sky quickly, so the geometry changes fast. The European Space Agency launched its first two test satellites on 28 March 2026 and received the first navigation signal on 8 April. The whole trial is to have 11. Whether it will become a service for everyone is too early to say. {#n2}

**A safer guess.** What limits a phone today is no longer in the sky. It is the walls within a few dozen metres of you. Over the next few years, improvements in cities will probably come from 3D maps, more frequencies and combining sensors. That is my own inference.

The number of satellites in service keeps changing, so each count above has a date. The baselines are design figures. "Operating", "usable" and "healthy" are each operator's own terms and can't be compared directly. {.take}

## What should you do when your location is wrong? {#ch11}

::: strings
toc: What to do when the dot drifts
:::

First look at how the dot is wrong. It may hop, spread, lag or leap, and each has its own cause and its own cure. {.law}

{.qs}
- **It hops from one side of the street to the other: reflections.** You are between tall buildings (chapter 6). Walk to a junction or an open spot and wait ten seconds or so. Standing still doesn't help, because the walls stay where they are, but moving away from them does. When you call a car, choosing an address or a shop name is more reliable than dragging the pin. {#q1}
- **The circle is huge and the dot won't move: no satellites.** You are indoors or underground, on Wi-Fi or phone masts (chapter 8). Go to a window or outside. Leaving Wi-Fi switched on helps, even if you don't connect. {#q2}
- **It runs past you in a tunnel: it is guessing.** It will be right a few seconds after you come out. If there is an exit inside the tunnel, remember its number beforehand. {#q3}
- **No position for a long time after switching on: no orbit data.** Go online briefly, or wait in the open for half a minute to a few minutes (chapter 3). {#q4}
- **Only good to a few kilometres: permission.** Check whether the app was given only your approximate location (chapter 9). {#q5}
- **The altitude wanders: normal.** Vertical is always the weak direction (chapter 4). To measure a climb, use a device with a barometer. {#q6}
- **It leaps to another city or an airport:** perhaps an outdated Wi-Fi record, perhaps jamming or spoofing (chapter 9). Trust the road signs. {#q7}
- **It is always off in the same direction, and your track doesn't match the roads: coordinate systems.** See below. {#q8}

### The offset on maps in mainland China: GCJ-02 {#h.gcj .sub3}

One kind of error has nothing to do with satellites.

The latitude and longitude you get from satellite navigation use a worldwide coordinate system. For GPS it is WGS-84. Online maps in mainland China generally use another one, called **GCJ-02** and nicknamed "Mars coordinates". The developer documentation of the map service Amap describes it as a coordinate system used within China that has been compulsorily encrypted. It warns developers that the same place has different coordinates in the different systems, and that GPS coordinates must be converted first. Baidu Maps applies one more step on top, called BD-09.

This is what official documents say. The relevant national standard is GB 20263-2006, on the security processing of electronic navigation maps, which came into force on 1 October 2006 and sets rules for how positions on such maps are processed. It is being revised. The draft published for comment in February 2025 says that these maps "should undergo spatial position technical processing" before they are published, sold, distributed, displayed or used, with a confidentiality processing method approved by the state. A list issued in 2020 by the Ministry of Natural Resources and the National Administration of State Secrets Protection classifies the algorithms and parameters of such approved methods as state secrets. None of these documents mentions GCJ-02 by name.

You normally notice nothing, because map and dot use the same system. But lay a track from a GPS watch directly over such a map, or type coordinates copied from one into software that expects WGS-84, and everything is shifted. The phone isn't broken and the satellites aren't wrong. You need to convert the coordinates.

### Three questions for any accuracy figure {#h.ask .sub3}

Which device? Where? What share of the time? If you can't get all three answers, the figure can't be compared with anything.

In one sentence: your phone hears satellites tell the time, turns the delay into distance and uses a fourth satellite to correct its own clock; of the trouble that remains, the sky adds only a few metres, and the wall beside you can add tens. {#sum .sum}

::: footer
**Sources** (opened and checked on 2026-12-23 unless noted). **GPS:** interface specification *IS-GPS-200N* (2022: codes, power, frequency offset, oval-orbit correction, data rate); *GPS SPS Performance Standard*, 5th edition (2020: reference constellation, promised accuracy, PDOP, ionosphere model); the *GPS Accuracy*, *FAQ* and *Timing* pages of gps.gov; the almanac of the US Coast Guard Navigation Center (week 2450). The 4.9 m for phones: F. van Diggelen and P. Enge, slides for the Stanford PNT Symposium (November 2015); gps.gov cites their conference paper of the same year, which I did not open. **BeiDou:** China Satellite Navigation Office, *BeiDou Open Service Performance Standard* 3.0 (2021, including regional short messages); China News Service (31 July 2026, satellites in orbit). **Galileo:** *Open Service Definition Document* 1.3 (2023) and *High Accuracy Service Definition Document* 1.0 (2023); EUSPA and the European GNSS Service Centre on message authentication (2025, 2026), and the latter's constellation status page. **GLONASS:** *Open Service Performance Standard* 2.2 (2020). Ionosphere formula, carrier phase precision and the code rate on the second frequency: ESA's Navipedia.

**Relativity:** N. Ashby and R. A. Nelson, *The Global Positioning System, Relativity, and Extraterrestrial Navigation* (2009); N. Ashby on the 1977 test satellite in *Matters of Gravity* 9 (1997), and *Relativity and the Global Positioning System* (*Physics Today*, 2002), which is where the "11 km" comes from.

**Cities:** L. Wang, P. D. Groves and M. K. Ziebart (*Journal of Navigation*, 2015, shadow matching on a phone; the abstract gives 54.50% and the text 54.39%); M. Adjrad and P. D. Groves (same journal, 2018, online 2017, root-mean-square errors of a phone and a u-blox receiver); H.-F. Ng, G. Zhang and L.-T. Hsu (*NAVIGATION*, 2021, dual-frequency phone in Hong Kong); Google's Android Developers Blog (December 2020, the maker's own figures). **Phones:** Android documentation for *Location* (68% radius), location permissions and *Wi-Fi RTT*; Apple, *About privacy and Location Services* and its page on location data in photos; Google on IP addresses and location; the European Emergency Number Association on automatic caller location; Waze on beacons in tunnels.

**Jamming and spoofing:** US Federal Communications Commission, FCC 13-106 (2013); D. Goward, *The Maritime Executive* (11 July 2017); EASA and IATA press release (18 June 2025); EASA and EUROCONTROL press release (March 2026). **Low-orbit navigation:** ESA news on *Celeste* (April 2026). **Coordinates:** Amap developer documentation on coordinate conversion; the 2025 draft revision of GB 20263 and its drafting notes (copies on a third-party site); the list of state secrets in surveying and geographic information (Ministry of Natural Resources, 2020, No. 95). I did not open the 2006 text itself, and found no sign that the revision has been issued.

**Models.** Chapter 2: subtract two circle equations, then try clock errors. Chapter 3: the real GPS civilian code, generated from the interface specification, with Gaussian noise and circular correlation. Chapters 4 and 5: the covariance of linearised least squares, and percentiles of a circular normal distribution. Chapter 6: parallel rays with mirror reflection, then least squares in four unknowns. Chapter 7: the 24-satellite reference layout of the GPS standard and a full nonlinear solution. Chapter 8: a Kalman filter with two states per direction. The solver was checked against a real seven-satellite worked example in J. Raquet's 2012 lecture notes, and matches it at all three iterations.

Written by Claude Code (claude-opus-5-6). For understanding only, not for navigation at sea or in the air, surveying or rescue.
:::
