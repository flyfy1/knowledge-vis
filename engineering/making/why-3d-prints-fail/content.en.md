---
lang: en
title: How 3D Printing Works, and Why Prints Warp, String and Snap · A hands-on essay
desc: Why do 3D prints warp, string, come loose or split between layers? The physics of heat, shrinkage and flow, and the one thing to change first for each fault.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.c: {v} °C
u.mm: {v} mm
u.mms: {v} mm/s
u.acc: {v} mm/s²
u.s: {v} s
u.ms: {v} ms
u.flow: {v} mm³/s
u.vol: {v} mm³
u.hz: {v} Hz
u.um: {v} µm
u.pct: {v}%
u.min: {v} min
u.hm: {h} h {m} min
u.wm: {v} W/(m²·°C)
:::

# How 3D Printing Works, and Why Prints Fail {#hero}

::: strings
kicker: Engineering · Making · A hands-on essay
:::

A nozzle lays down plastic, one layer on another.<br>So why does it sometimes curl up, snap in your hand, or turn into a pile of spaghetti? {.sub}

The usual kind of 3D printer melts a plastic filament, draws thin lines with it, and stacks the lines in layers. **Most failures come from one conflict: plastic has to be hot to stick, and it shrinks as it cools.** If it is hot too briefly, the layers bond poorly. As it cools and shrinks, the corners lift. Melt still under pressure in the nozzle keeps flowing and leaves strings. If the machine turns too sharply, it leaves ripples on the surface. Once you know which of these you are looking at, you know which setting to change first. {.lead}

You don't need to have used a printer. The first ten chapters explain the causes, the eleventh covers what is still unsolved, and the last has a chart that goes from the fault to the cause. **Measured** marks results from papers that ran experiments. **Workshop lore** marks habits that users pass on and for which I found no controlled test. An AI wrote this essay. The models are simplified, and I say so wherever I chose a number myself. {.note}

## How does a 3D printer turn a shape into an object? {#ch1}

::: strings
toc: How a shape becomes a path
:::

A printer knows nothing about shapes. It draws lines: the object is cut into thin layers, and each layer is filled in. {.law}

Imagine writing with a tube of toothpaste. When the word is finished you lift the tube a little and write the same word on top. After a few hundred rounds the word stands up. The most common home printers work this way. Gears push a filament 1.75 mm across into a heated block, where it melts and leaves through a small hole, often 0.4 mm wide.

Software called a **slicer** plans the work. It cuts the model into horizontal layers and lays out a route for each: a few outlines around the edge, then a sparse grid inside. A part 20 mm tall with 0.2 mm layers has 100 of them.

::: diagram dg-slice keys=dg.slice
cap: Figure 1. The same dome twice. From the side, the curve has become steps. From above, one layer is made of outlines and filling lines. Not to scale.
aria: On the left a dome is cut into seven stepped layers; on the right one layer seen from above has two square outlines with slanting lines inside
a: Side: cut in layers
b: Top: one layer
:::

Two things follow at once. First, a slope always has steps. Thinner layers make smaller steps, but there are more of them. Second, the volumes must match. For a line 0.45 mm wide and 0.2 mm high, each millimetre of filament makes {=ch1.line} mm of line. Push too much and the line bulges. Push too little and it breaks up.

So every line has three jobs: stick to the layer below, stay put as it cools, and come out the right width. Each fault in this essay is one of those jobs going wrong.

Most of this essay is about filament printing. Machines that use liquid resin or powder share some of the physics but not all of it. They are in chapter 9. {.take}

## How do 3D printed layers stick together? {#ch2}

::: strings
toc: How layers stick together
:::

A new layer is hot enough for only a second or two, and in that time molecular chains from each side have to work their way into the other. {.law}

Plastic is made of very long molecules, tangled like cooked noodles. [[why-atoms-stick-together#ch8|Only fairly weak forces hold one chain to the next]], so when heated they can slide past each other. The hotter it is, [[kinetic-theory#step3|the harder the molecules move on average]]. Below a certain temperature the chains can barely move and the plastic goes hard. This is the **glass transition temperature**, which I will call the softening point. It is really a narrow range, and different test methods give answers a few degrees apart.

{.ex}
- **ABS** (used for toy bricks): one printing filament measured 106.4 °C by calorimetry (DSC; Seppala and Migler, 2016). Another study built an optical-fibre sensor into the printed part and read about 92 °C (Matsika-Klossa et al., 2024). {#m1}
- **PLA** (the most common printing plastic): one filament measured 59.5 °C by calorimetry (von Windheim et al.). Another grade of raw PLA gave 63.4 °C, also by calorimetry (Moetazedian et al.). The fibre-sensor study read 62 °C, but 42 °C with the lines running the other way. {#m2}

Brands and batches differ too. Use these as a guide, not as data for the spool in your hand.

::: diagram dg-chains keys=dg.chains
cap: Figure 2. Bonding in three stages. At first each side keeps its own chains. While it is hot, chain ends creep across the boundary. Below the softening point they stop where they are. Not to scale.
aria: Three small pictures: two blocks touch but no chain crosses the boundary; several chains cross it; the colour turns cold and the chains stop
a: Just touching
b: Chains cross
c: Frozen
:::

How do the chains get across? They aren't heading anywhere. Heat jostles them, as in a [[random-walks#ch3|random walk]], and the longer it goes on, the further they get. So the strength of the bond depends on **how hot it is, and for how long**.

**Measured:** researchers at the US National Institute of Standards and Technology (NIST) filmed ABS printing with an infrared camera. The nozzle was at 230 °C, the layers were 0.3 mm thick, and the wall was a single line wide. The boundary itself is too narrow for the camera, so they estimated it by averaging the layers above and below. It started at about 155 °C, not 230 °C, because heat flowed straight into the cooler plastic below. In less than two seconds it was under the softening point. The layer below warmed up again but stayed under 120 °C. The one below that never softened again.

The model below works out those one or two seconds. Heat flows down into the older layers and out through both sides of the wall into the air.

::: lab ch2-model
model.title: How many seconds is the joint hot?
model.how: Watch for the moment the gold line drops below the dashed line. Change the nozzle temperature first, then the temperature of the layer below, and watch both the seconds and the last readout. A hotter nozzle adds little time but multiplies the last readout.
mat.l: Material
mat.abs: ABS
mat.pla: PLA
ctl.t: Nozzle temperature
ctl.s: Temperature of the layer below
ctl.l: Layer height
ctl.h: Heat loss to the air
cv.aria: Line chart of temperature against seconds after contact. The gold line is the joint, the blue line is the average of the layer below, and the dashed line is the softening point
cv.joint: joint
cv.below: layer below
cv.tg: softening point
cv.x: seconds
cv.y: °C
read.start: Joint at first contact
read.above: Above softening point
read.peak: Layer below peaks at
read.eq: Same bonding at 230 degrees takes
say.long: The joint stayed hot for <em>{t} s</em>, which is long. The price is that the part stays soft, and small sharp tips may slump.
say.mid: The joint stayed hot for <em>{t} s</em>, much like the one to two seconds NIST measured for ABS.
say.short: The joint stayed hot for only <em>{t} s</em>, so the chains get little time to cross. Keep the layer below warmer, or use less fan.
:::

In the model the plastic conducts heat at 0.18 W/(m·°C) and stores 2.1 million joules per cubic metre per degree. I rounded both. At the settings shown first, the joint starts at about {=ch2.start} °C and stays soft for {=ch2.above} s, and the layer below peaks at {=ch2.peak} °C.

**How far can you trust it?** First, what was fitted. I read the 85 °C for the layer below off NIST's curves, and picked the heat-loss value of 60 while looking at their 230 °C run. So agreement at 230 °C proves little. The real test is three other nozzle temperatures, which I didn't use when choosing. At 210, 250 and 270 °C the model's equivalent bonding times are {=ch2.e210}, {=ch2.e250} and {=ch2.e270} ms. NIST's graph shows about 0.10, 3.0 and 6.0 ms, so the model is within a factor of one and a half. The hot times fit less well: {=ch2.a210}, {=ch2.a250} and {=ch2.a270} s against about 1.1, 2.3 and 2.8 s. The model **understates how much a hotter nozzle lengthens the hot time**. After two seconds it also cools too fast, because it leaves out the warmth of the heated bed. Other reasonable values for heat loss and the layer below give 1 to 3 s at 230 °C, but thinner layers always cool faster.

Two patterns are worth remembering. First, **thinner layers cool faster**. Going from 0.3 mm to 0.1 mm cuts the hot time from {=ch2.above} s to {=ch2.thin} s. It is the same idea as [[why-cooking-times-vary#ch2|thin slices of meat cooking faster]], except that here the wall also loses heat through its sides, so the time doesn't fall to a ninth. Second, temperature matters more than time. By NIST's figures for ABS, one second at 230 °C bonds as much as 20 minutes at 150 °C. (That is worked out from how easily the plastic flows, not from pulling joints apart.)

To hold the nozzle steady, the machine measures its temperature over and over and adjusts the heater, usually by [[pid-control|PID control]]. If the temperature wanders, some layers bond better than others.

The last readout works only for ABS, because I found no equally complete data for PLA. The model also assumes that the layers touch perfectly from the start. Real lines have rounded edges, and the next chapter deals with that. For why plastic softens at a certain temperature, see [[what-plastic-is#ch4|What Is Plastic Made Of?, chapter 4]]. {.take}

## Why do 3D prints break along the layers? {#ch3}

::: strings
toc: Why prints break along layers
:::

In a part printed lying down, the pull runs along the lines. In a part printed standing up, the same pull tears at the joints between layers. {.law}

Print a hook standing up, hang something heavy on it, and it often snaps cleanly at one layer, as flat as if it had been cut. Print it lying down, with the same plastic and the same shape, and it is much stronger.

To compare materials, look at [[materials-science#step0|the force on each square millimetre]], not the total force. The unit is the megapascal (MPa). These are all tensile tests on PLA.

::: diagram dg-bars keys=dg.bars
cap: Figure 3. Tensile strength of PLA in two studies, drawn to scale. The top two bars are from one machine, tested to ASTM D638. The bottom two are from another study, which pulled small strips cut from walls one line wide and worked out strength from the area that was really bonded. The specimens differ, so don't compare the top pair with the bottom pair.
aria: Four bars: printed flat 55.5 megapascals, printed upright 35.5; in the other study, between layers 60.6 and the same PLA in bulk 62.6
flat: Printed flat, pulled along the lines
up: Printed upright, layers pulled apart
wall: One-line wall, per bonded area
fil: The same PLA, bulk value
:::

{.ex}
- **Measured:** in tests to the ASTM D638 standard, parts printed flat reached 55.5 MPa and upright ones 35.5 MPa, or 36% less (Eryıldız, 2021). The parts were only 30% filled inside, and the paper doesn’t say how many were tested. {#s1}
- **Measured:** a Duke University group, using the small D638 specimen, tried four mixes of layer height and speed, with 4 specimens each. Upright parts were 23% to 55% weaker than flat ones. {#s2}
- **There are exceptions:** in one small ABS test, with only 3 specimens per direction, upright was not the weakest. {#s3}

So “upright is weaker” is fairly safe. “How much weaker” has no single answer.

**Why is it weaker? Researchers don't fully agree.** One explanation is that the chains haven't crossed far enough. NIST tore ABS layers apart and measured the energy it took, which is not the same as the tensile strengths above. A longer equivalent bonding time made the layers harder to tear, but even the best never passed 70% of a hot-pressed sheet. The researchers add that stress gathering at the rounded edges may be part of the reason. The other explanation is shape. The lines have rounded edges, so a groove runs between each pair of layers. The bonded strip is narrower than it looks, and the force concentrates at the bottom of the groove.

::: diagram dg-necks keys=dg.necks
cap: Figure 4. A wall one line wide, cut open. The layers meet over a strip narrower than the line, with a groove on each side. Not to scale; the grooves are drawn deeper than they are.
aria: Four plastic lines with rounded edges are stacked; they are narrower where they meet. A gold arrow marks the full line width and a blue arrow the bonded width
w: full line width
n: bonded width
p: groove
:::

One PLA study supports the second view. The researchers printed walls one line wide, cut them into strips, pulled them apart across the layers, five for each setting, and measured the broken faces under a microscope. The bonded strip was only 75% to 78% of the line width. Measured against that smaller area, the strength between layers was about 60 MPa, almost the same as the bulk plastic (62.6 MPa), and a 60 °C spread in nozzle temperature made no clear difference. Only the very slowest prints were weaker. The two groups used different plastics, and one tore while the other pulled, so the results can't settle the question. Both may be right: ABS may be hard to bond fully, and PLA easy. That is only my guess.

What should you do? **Turn the part first**, so that the largest force runs along the layers instead of pulling them apart. It costs nothing, and measurements support it. Only then try a hotter nozzle (5 °C at a time, within the range on the spool), less fan or more outlines. If the part splits by itself while printing, with no load on it, the plastic was too cool or the fan too strong, so change those first.

These numbers come from standard test pieces. Real parts have holes, sharp corners and repeated loads, so don't use these figures to work out what a part can carry. Don't rely on a home-printed part where a failure could hurt someone. {.take}

## Why do 3D prints warp or come off the bed? {#ch4}

::: strings
toc: Why prints warp or come loose
:::

Each new layer tries to shrink, but the cold layers under it hold it back. The pull builds up until it lifts the corners. {.law}

For each degree it cools, ABS shortens by about 86 millionths of its length and PLA by about 96 millionths. **Measured** with fibre sensors inside printed parts (Matsika-Klossa et al., 2024); other sources put PLA as low as 41. That sounds tiny. But a 100 mm length of ABS cooling from its softening point to room temperature wants to lose {=ch4.abs} mm.

PLA shrinks no less per degree, so why does it warp less? Because **only shrinkage after the plastic has hardened stores up a pull**. While it is still soft, it flows a little and the pull relaxes. ABS starts storing pull at around 100 °C, PLA only at around 60 °C. Down to the same 25 °C, 100 mm of PLA wants to lose just {=ch4.pla} mm.

::: diagram dg-warp keys=dg.warp
cap: Figure 5. The upper layers cool last and shrink last. If the part sticks, the pull stays locked inside. If it doesn't, the ends lift. Not to scale; the bend is greatly exaggerated.
aria: Top: a flat slab stuck to the bed, with two arrows pointing inwards in its top layer. Bottom: the same slab with both ends lifted off the bed
a: It sticks: flat, with the pull inside
b: It lets go: both ends lift
:::

A strip made of two metals bends when heated for the same reason: one side changes length, the other resists, and the strip can only bend. The model below uses that kind of formula for a thin elastic plate and counts the shrinkage of the top layer only. It matches the simple formula in a 2018 paper by Armillotta and colleagues.

::: lab ch4-model
model.title: How high can shrinkage lift a corner?
model.how: Drag the length and watch the gold line steepen. The red dots, shown only for ABS at 75 degrees, are measurements on thin plates. Then change the thickness: the gold line moves a lot and the dots hardly at all. That is where the model is wrong.
mat.l: Material
mat.abs: ABS
mat.pla: PLA
hh.l: Plate thickness
hh.1: 1.5 mm
hh.2: 3.5 mm
hh.3: 5.5 mm
ctl.l: Length of the part
ctl.t: Temperature around the part
cv.aria: Line chart of corner lift against part length. The gold line is the model and the red dots are measurements on thin ABS plates
cv.model: model
cv.data: measured flatness error (ABS, 75 °C)
cv.x: length, mm
cv.y: lift, mm
read.dt: Cooling after it hardens
read.shr: Whole length wants to lose
read.lift: Lift in the model
read.data: Measured, nearest length
say.off: The model gives <em>{v} mm</em>, but it gets the effect of thickness wrong, so don't trust this number. In the measurements, all three thicknesses lifted about the same.
say.none: The surroundings are as hot as the softening point, so the model stores no pull and nothing lifts. A real part still has to cool down in the end.
say.low: The model gives <em>{v} mm</em>. That is less than one layer, and you probably wouldn't notice it.
say.high: The model gives <em>{v} mm</em>. If the part isn't well stuck, its corners will leave the bed, and the nozzle may hit them.
:::

**How far off is the model?** For a plate 3.5 mm thick and 60, 100 or 140 mm long, it gives {=ch4.m60}, {=ch4.m100} and {=ch4.m140} mm. The measurements were about 0.45, 0.67 and 1.05 mm. What was measured is how far the whole top face is from flat, with a scanner good to about 0.06 mm. Even plates 20 mm long were about 0.26 mm out, where the model gives {=ch4.m20}. Take that starting amount off both, and {=ch4.d60}, {=ch4.d100} and {=ch4.d140} mm in the model stand against 0.18, 0.41 and 0.78 mm measured, which is close. But I noticed this only after seeing the data, so treat it as a hint. On thickness the model is plainly wrong. At 140 mm long, going from 1.5 to 5.5 mm thick takes the model from {=ch4.thin} down to {=ch4.thick} mm, while the measured lift hardly changed (about 0.93 and 0.97). The authors suggest that each new layer reheats several layers below it, which then shrink again, and that the plastic may have stretched for good. My model has neither effect, so **trust it for the direction of length, and not at all for thickness**. For other temperatures and plastics I had no data to test it.

Another group printed ABS blocks 30 mm tall on an open machine. At lengths of 30, 60, 90 and 120 mm, the corners lifted by 0.86, 1.57, 2.78 and 4.27 mm on average. They printed one part per setting, and repeats of the same part varied quite a lot.

If the pull can't lift the corners, it finds another way out. In that study taller parts didn't warp more, but they had more and larger cracks between layers.

**So how do you keep a part stuck down?**

{.ex}
- **Bed temperature.** **Measured** (abstract only): PLA and ABS, each on two kinds of bed surface, stuck much better when the bed was slightly above the softening point. Common starting points are about 60 °C for PLA and 90 to 110 °C for ABS. PETG has the opposite problem. On a smooth plastic-coated bed it can stick hard enough to damage the surface, so one maker's guide suggests a textured sheet or a layer of glue stick. {#b1}
- **Temperature around the part.** Slow, even cooling helps, above all for ABS. Move the slider above from 25 to 90 °C to see the direction. This is why ABS is usually printed under a cover, out of draughts, and with the fan off or very low. PLA doesn't need a cover, and can go soft if it gets too warm inside one. {#b2}
- **The first layer.** **Workshop lore:** clean the bed, and bring the nozzle a little closer so that the first layer is pressed flat, but not so close that it scrapes or blocks the flow. The reasons are sound: grease keeps the plastic away from the bed, and a flatter line touches more of it. {#b3}
- **A thin brim around the base, and rounded corners.** **Workshop lore:** more area holds the part down, and the pull no longer gathers at one sharp point. {#b4}

Hotter isn't always better. In the open-printer tests, with beds from 75 to 100 °C, lift was least at 90 °C, the temperature the maker recommended, and greater on either side. But they printed only one part at each step, and the differences were not much bigger than the scatter. Start from the maker's temperature. {.take}

Why does length matter so much? In a shallow arc, the height from middle to ends is about the length squared, divided by eight times the radius. That comes from [[taylor-series|approximating a curve with a polynomial]]. For why thick things are hard to bend, see [[why-bridges-stand#ch2|why bridges stand]].

## What causes stringing in 3D prints? {#ch5}

::: strings
toc: What causes stringing
:::

The nozzle can stop at once, but the melt squeezed up inside it can't, and it keeps flowing for a moment. {.law}

Squeeze a ketchup bottle and let go, and a little more still comes out. A nozzle does the same. Forcing thick melt through a small hole takes pressure. When the motor stops, the pressure is still there and the melt keeps oozing. By then the nozzle is on its way somewhere else, and the ooze is drawn into a thread, like cheese on a slice of pizza.

::: diagram dg-ooze keys=dg.ooze
cap: Figure 6. As the nozzle leaves the left post there is still pressure inside, and the ooze is pulled into a string. Not to scale.
aria: A nozzle moves right between two posts, trailing a thin thread from its tip back to the left post
p: still under pressure
s: string
m: moving
:::

The open-source firmware Klipper describes this lag with one number in seconds, called “pressure advance”. Its manual gives a range of 0.05 to 1 second. The number is small when the drive gears sit close to the nozzle, and large when a long flexible tube lies between them.

The usual cure is **retraction**: pull the filament back a little before the move, to release the pressure.

::: lab ch5-model
model.title: How much leaks out during one move? (untested model)
model.how: Raise the lag from 0.05 to 0.5 s and see how much more leaks. Then add retraction and watch the leak shrink. Look only at more or less; don't copy the numbers.
ctl.k: Lag in the pressure
ctl.q: Flow before the stop
ctl.d: Distance of the empty move
ctl.v: Speed of the empty move
ctl.r: Retraction
cv.aria: Line chart of the total volume leaked against time since printing stopped. The gold line is the current setting, the grey dashed line is without retraction, and the vertical line is when the nozzle arrives
cv.now: current setting
cv.none: no retraction
cv.arr: arrives
cv.x: seconds
cv.y: leaked, mm³
read.stored: Melt held under pressure
read.need: Retraction to release it, in the model
read.v: Leaked on the way
read.d: As one string, thickness
say.clean: Retraction released all the pressure, and nothing leaks in the model. Pulling back further has a price: the next line starts short of plastic.
say.leak: In the model, <em>{v} mm³</em> leaks on the way. Drawn into a single string, that is {d} mm thick. A little retraction or a faster move makes it less.
:::

The model says just one thing. The extra melt held under pressure equals the lag times the flow, and it leaks away by a fixed fraction each moment. I chose the default flow, distance and speed. I found no published experiment that weighed the ooze directly, so **this model has not been compared with measured stringing**. Use it only for direction. Its numbers are probably too small: at a lag of 0.5 s, as with a long tube, it says {=ch5.need} mm of retraction is enough, while one printer maker's preset for a machine with a tube is 3.2 mm.

One reason is that pressure isn't the only source. Klipper's manual notes that the melt is sticky, and a departing nozzle can drag some out of the hole, so it still suggests a small retraction once the pressure is tuned. The model leaves that out, along with gravity and whether the string breaks halfway.

{.ex}
- **First check that retraction is on and set to the maker's preset.** This is free and spoils nothing else. Go back to the preset before trying anything larger. {#o0}
- **Then lower the temperature a little.** **Workshop lore**, and makers' guides say the same: go down 5 °C at a time, but not below the range on the spool. The melt gets thicker, flows more slowly, and the string breaks sooner. This works against chapter 2, because too cool means weak layers. Stop as soon as the strings are gone. PETG strings more than PLA anyway, and a few fine hairs are normal. {#o1}
- **Next, check for damp.** **Measured** (abstract only): when PLA was stored at 90% humidity instead of 10%, the holes inside printed parts rose from 0.84% to 4.42%, and the melt became runnier. Popping sounds and small bubbles while printing are, by **workshop lore**, a sign of damp filament. {#o2}
- **Increase retraction last.** Pull back too far or too often, and the gears may grind the filament or it may jam in the nozzle. This too is **workshop lore**. {#o3}

Advice such as “for stringing, retract exactly this much” doesn't transfer. The lag depends on the machine, nozzle, plastic and temperature, and can differ tenfold between two printers. {.take}

## Why do 3D prints need supports? {#ch6}

::: strings
toc: Overhangs and supports
:::

A line has to land on something. With only air below, it must hold itself up until it hardens. {.law}

Stack toy bricks with each one sticking out slightly, and you can build a slope. Push one out by more than half and it falls. Printing works the same way: a layer can stick out a little as long as most of it still rests on the one below.

::: diagram dg-hang keys=dg.hang
cap: Figure 7. On the left each layer sticks out a little, and the slope leans further as it rises. On the right the line is held at both ends with nothing in the middle, like a bridge. Not to scale.
aria: On the left, steps lean outward layer by layer; on the right, a slightly sagging line spans two posts
a: Each sticks out a little
b: A bridge
:::

You will often hear of the “45-degree rule”: slopes within 45 degrees of vertical need no support. **Workshop lore:** it is a handy starting point, not a law of physics. The sum shows why. With lines 0.45 mm wide and layers 0.2 mm high, each layer at 45 degrees sticks out 0.2 mm, so {=ch6.on}% of it still rests on the one below. Change the layer height and that share changes. Fan, plastic and line width move the limit too.

A line held at both ends over a gap is called a bridge. Whether it works depends on how fast it hardens. **Measured** (abstract only): on a printer fed with PLA pellets, tuning several settings together cut the sag by up to about 65%, and the fan mattered most. Another PLA study built bridges of 60 to 140 mm and found that most of the distortion came from shrinkage on cooling, with gravity a smaller part.

Here is another conflict. A fan helps overhangs and hurts bonding. PLA can take plenty of fan. ABS warps and cracks easily, so it usually gets little.

Before adding supports, try **turning the part**, or cut it in two and print the halves separately. Supports use plastic and leave a rough surface when they come off. But direction also decides where the part is weak (chapter 3), so weigh the two together.

I made no model of overhangs. Cooling, shrinkage and flow all matter at once, and a simple version would mislead. The quickest way to find your own machine's limit is a small test piece with a range of angles. {.take}

## Why does 3D printing take so long? {#ch7}

::: strings
toc: Why it takes so long
:::

Top speed is seldom the limit. More often it is how much plastic can be melted each second, or that there is no room to speed up. {.law}

However fast the waiters run, if the kitchen makes one dish a minute the guests will wait. The nozzle is the printer's kitchen. Plastic conducts heat slowly, so it takes time to melt a filament right through. Push too fast and the core is still solid, the resistance climbs, and the gears slip.

The volume to melt each second is **line width × layer height × speed**. A line 0.45 mm wide and 0.2 mm high at 300 mm/s needs {=ch7.need} mm³ every second. If the hot end can't supply it, a setting of 300 does nothing.

The other limit is starting and stopping. The head can't jump to top speed, and on a short line it may have to brake as soon as it gets going. [[velocity-vt#step6|The area under a speed graph is the distance]], so a short line is just a small triangle.

::: diagram dg-motion keys=dg.motion
cap: Figure 8. The same top speed and acceleration. The long line reaches top speed; the short one has to brake first. The area is the length of the line. Not to scale.
aria: Speed against time: on the left a trapezium reaches the dashed line; on the right a small triangle stays below it
v: top speed that was set
l: long line
s: short line
t: time
:::

::: lab ch7-model
model.title: What is holding the print back?
model.how: Raise the top speed from 100 to 300 and see where the time stops falling. Then look at the four bars. Which change saves the most?
ctl.s: Side of the block
ctl.v: Top speed
ctl.a: Acceleration
ctl.q: Melting limit of the hot end
ctl.l: Layer height
cv.aria: Bar chart of the share of time saved by doubling the melting limit, the acceleration or the top speed, or by making layers one and a half times as thick
cv.flow: Melting limit doubled
cv.acc: Acceleration doubled
cv.speed: Top speed doubled
cv.layer: Layers ×1.5
cv.x: time saved, %
read.time: Printing time
read.real: Real speed on a straight line
read.need: Flow on a straight line
read.ramp: Distance to speed up and stop
say.flow: The limit is <em>melting</em>. The hot end allows {v} mm/s at most, and a higher speed setting won't help.
say.acc: The limit is <em>acceleration</em>. The lines are so short that most of each one is spent starting and stopping.
say.speed: The limit is <em>top speed</em> for now, so raising it still helps.
say.layer: Speed and acceleration no longer help much. <em>Thicker layers</em> save the most, at the price of bigger steps.
:::

The model prints a block 20 mm tall with two outlines and 20% straight filling. It has no top or bottom, and it ignores empty moves, layer changes and pauses for cooling, so real prints always take longer. The melting limit of 12 mm³ per second is my own choice.

**Against outside data.** A fast experimental machine at the Massachusetts Institute of Technology (MIT) could push at most 141 cm³ an hour through its nozzle. Printing a triangular prism, it averaged a measured 85 cm³ an hour. The same sums give me about {=ch7.mit}, almost a fifth too high. The missing pauses are the likely reason, but I couldn’t check that. Another study kept one desktop machine at 60 mm/s and changed only the acceleration. The time fell from 3 h 59 min to 2 h 6 min. I took the rule “each line costs an extra top speed ÷ acceleration”, set it from the slowest and fastest runs, and it predicted the three in between to within 5%.

The MIT study also names three hardware limits: the force that pushes the filament, how fast heat reaches its core, and how fast the head can move. No software setting changes those.

If you want speed, first find the limit. When melting is the limit, a wider nozzle or thicker layers hardly help, because there is just as much plastic to melt. What does help is less filling, one outline fewer, or a hot end that melts faster. {.take}

## What causes ringing and wrong dimensions? {#ch8}

::: strings
toc: Ripples and wrong sizes
:::

When the nozzle turns sharply, the frame shakes a few times, and the plastic records every shake on the wall. {.law}

Stop suddenly while carrying a bowl of soup, and the soup sloshes back and forth before it settles. The print head and frame are springy too. Braking for a corner sets them shaking at their own rhythm. The nozzle keeps drawing meanwhile, so the shaking becomes ripples on the wall just past the corner, fading as they go. Users call it ringing or ghosting.

This is free vibration after a knock. The machine sets the rhythm, like [[resonance#step0|a block on a spring left to swing]], and [[resonance#step1|damping]] decides how much smaller each swing gets. Engineers describe the same thing with a [[step-response|step response]].

Because the rhythm is fixed, the spacing is easy to work out: **spacing = speed ÷ frequency**.

::: lab ch8-model
model.title: Ripples after a corner
model.how: Change only the speed and watch the ripples spread out or close up. Then lower the frequency from 50 to 25 Hz and watch their size. Finally, lower the acceleration.
ctl.v: Nozzle speed
ctl.a: Acceleration
ctl.f: Natural frequency of the machine
ctl.z: Damping ratio
cv.aria: Line chart of how far the nozzle strays from a straight line, in micrometres, against distance from the corner. The curve swings back and forth and fades
cv.line: shape of the wall
cv.x: from the corner, mm
cv.y: off the line, µm
read.space: Ripple spacing
read.amp: Largest error
read.fade: Fades to a tenth after
read.layer: Braking takes
say.see: The largest error is <em>{a} µm</em>, probably visible in light from the side. Lower the acceleration first.
say.faint: The largest error is <em>{a} µm</em>, which is faint.
say.cancel: The largest error is only <em>{a} µm</em>. Braking takes about as long as one shake, so the jolts at its start and end cancel out.
:::

I chose the frequency and damping, and every machine has its own. The 20 µm line for “visible” is also my choice, not a measurement.

**Measured:** the study that varied acceleration also looked at the surface. The ripples got worse as acceleration rose. Above 3,000 mm/s² that machine began to shift layers: the motors couldn't keep up, and whole layers landed out of place.

The case where the jolts cancel points to a real cure, called **input shaping**. Measure the machine's frequency, then split each turn into two smaller jolts so that the second shake wipes out the first. Many firmwares now do this. It has a price: the motion is smoothed slightly, and the lower the frequency, the more small corners are rounded. Measure again if a belt slackens or you change the nozzle assembly. Klipper's manual adds that below about 20 to 25 Hz you should stiffen the frame or lighten the moving parts before tuning anything.

**Wrong dimensions** often have other causes. There is a simple way to tell them apart: print a 20 mm block and a 100 mm block, and measure both.

{.ex}
- **Both are off by about the same number of millimetres.** The lines are too wide or too narrow. If the outline is 0.1 mm too wide, a small block and a large one both grow by 0.2 mm. Check how much plastic is pushed out. {#a1}
- **The big one is off by more, in proportion to its length.** The cause is shrinkage, or a machine that moves the wrong distance. By the figures in chapter 4, 100 mm of ABS may come out {=ch4.abs} mm short and PLA about {=ch4.pla} mm. {#a2}
- **Only the holes are too small.** **Workshop lore:** nearly everyone meets this. Leave some room, or drill the hole afterwards. {#a3}

A real frame has more than one frequency. Left-right and front-back differ, and belt tension changes both. The model has only one. {.take}

## How are resin and powder 3D printing different? {#ch9}

::: strings
toc: Resin and powder printing
:::

Harden the material another way and some of the old faults disappear, but new ones take their place. {.law}

::: diagram dg-ways keys=dg.ways
cap: Figure 9. Three common ways to print. Not to scale.
aria: Three rows: filament printing draws lines with a nozzle and hardens by cooling; resin printing shines light on liquid resin, which hardens by a chemical reaction; powder printing melts a layer of powder with a laser while the loose powder holds the part up
a: Filament: hardens as it cools
a2: Warps, strings, weak layers
b: Resin: hardens under light
b2: Shrinks, lets go; needs washing
c: Powder: a laser melts each layer
c2: Uneven cooling; loose powder
:::

**Resin printing** shines ultraviolet light on a bath of liquid resin, and it turns solid where the light falls. There is no nozzle, so no stringing, and the detail can be very fine. But resin also shrinks as it hardens, and when a whole layer shrinks at once its edges can curl. The part still needs supports to hold it to the platform. Afterwards the leftover resin has to be washed off and the part hardened again under light. Uncured resin can irritate the skin and cause allergies, which the next chapter covers.

Can the weakness between layers be avoided? One kind of resin printing pulls the part up without stopping between layers. A review reports that its parts are about equally strong in every direction.

**Powder printing** spreads a thin layer of powder, melts the shape of that layer with a laser, and spreads another. The loose powder holds the part up, so plastic powder usually needs no supports. Shrinkage is a problem here too. Nylon forms crystals as it cools and suddenly takes up less room, which curls the edges. So the machine keeps the whole bed of powder close to its melting point and cools it slowly at the end.

All three methods struggle with the same thing: **material shrinks as it hardens, and not everywhere at once.**

Metal powder printing involves far higher temperatures and stresses and is not covered here. Each of the three has many variants, and the figure shows only the most common case. {.take}

## Is 3D printing safe at home? {#ch10}

::: strings
toc: Is it safe at home?
:::

Four things need care: hot parts, particles you can't see, a machine nobody is watching, and uncured resin. {.law}

What follows comes from safety guidance by the US National Institute for Occupational Safety and Health (NIOSH), the US Consumer Product Safety Commission (CPSC), the American Lung Association and several universities.

**Hot parts.** The nozzle usually runs at 190 to 260 °C and the bed at 55 to 120 °C. Both can burn you. NIOSH mentions people burned while clearing plastic from a hot nozzle. If it jams, switch it off and let it cool.

**Particles and fumes.** Heated plastic gives off extremely small particles and some gases. You can't see them.

{.ex}
- In one early set of measurements, printing PLA gave off about 20 billion ultrafine particles a minute and ABS about 190 billion (abstract only). But the same plastic in another brand or colour can differ many times over. {#f1}
- In a survey cited by NIOSH, 27 of 46 people who regularly used printers at work reported breathing symptoms at least once a week over the past year (Chan et al., 2018). A survey like this can't show that the printers caused them. {#f2}
- No smell doesn't mean no particles. {#f3}
- **What to do:** use a separate, well-ventilated room, not a bedroom or a classroom. Venting outdoors is best. Print at the lowest temperature that works. If there is a cover, wait about 20 minutes after printing before you open it, as NIOSH suggests. All of this matters more with children or anyone with asthma at home. {#f4}

**Unattended printing.** The CPSC report lists heaters running out of control, failed fans and lack of supervision among the hazards. In 2024 about 12,800 printers were recalled in the US because a cable to the heated bed could short-circuit. Purdue University's rule is blunt: never leave a printer unattended while it runs. If you can't stay beside a long print, then at least be at home and awake, keep paper and cloth away from it, and fit a smoke alarm. Don't leave it running while you sleep.

**Uncured resin.** One study checked 39 light-cured printing resins. Every one contained ingredients that irritate or cause allergies, and the safety data sheets left most of them out: of 54 irritating organic substances found, the sheets named 9. Once you have an allergy, even a small contact may set it off. So wear nitrile gloves and safety glasses. If resin gets on your skin, wash it with soap and cool water for 15 minutes. Don't handle parts with bare hands until they are fully washed and cured. Treat leftover resin and used solvent as hazardous waste, and don't pour them down the drain. The alcohol used for washing burns easily, so keep it away from heat.

Don't assume that a printed part is fit for food, either. The grooves are hard to clean, and the plastic may not have been made for it. This is cautious reasoning on my part: I didn't find enough measurements.

This is general safety information. Read the instructions for your own machine and material first. If you get symptoms, stop and see a doctor. {.take}

## What can't 3D printing do well yet? {#ch11}

::: strings
toc: What is still unsolved
:::

The hardest problem isn't printing faster. It is noticing during the print that something has gone wrong, and putting it right. {.law}

{.ex}
- **Letting the machine spot its own faults.** Cambridge researchers trained a model on 1.2 million images from 192 parts. It could tell during a print when too much or too little plastic was coming out, and change the settings on the spot (2022, abstract only). How well this works on machines and plastics it has never seen needs more independent testing. {#r1}
- **Doing away with layers.** One method projects a rotating pattern of light into a jar of resin, and the whole part forms at once in 30 to 120 seconds, with detail down to 0.3 mm (2019, abstract only). For now it mostly suits small parts and materials that let light through. {#r2}
- **Why the joints between layers are weak.** The two explanations in chapter 3 still need a study that separates them with the same plastic and the same specimens. I didn't find one. {#r3}
- **Predicting how much a part will warp.** The simple formula in chapter 4 gets even the effect of thickness wrong. A fuller model has to follow heat, flow and shrinkage together, with new measurements for every plastic. {#r4}

This list reflects only the papers I found, not the whole field. {.take}

## Why did my 3D print fail, and what should I change first? {#ch12}

::: strings
toc: What to change first
:::

Name the fault, work out the cause, and change one thing at a time. If three changes make no difference, the cause is probably somewhere else. {.law}

::: diagram dg-tree keys=dg.tree
cap: Figure 10. From the fault you see to the first thing to change. The number in brackets is the chapter that explains it.
aria: Seven pairs: corners lift or the part comes loose, fix the first layer; stringing, put retraction back to its preset, then lower the nozzle by 5 degrees; splits along layers, turn the part; overhangs sag, turn the part or use more fan; ripples after corners, lower the acceleration; gaps at high speed, slow down; wrong size, measure a small and a large block
q1: Corners lift, or it comes loose
a1: Fix first layer; cover for ABS (4)
q2: Strings
a2: Preset retraction, then 5 degrees cooler (5)
q3: Splits along the layers
a3: Print it in another direction (3)
q4: Overhangs sag
a4: Turn the part, then more fan (6)
q5: Ripples after corners
a5: Lower the acceleration (8)
q6: Gaps and thin lines at speed
a6: Slow down (7)
q7: Wrong size
a7: Measure a small and a big block (8)
:::

I chose each “first” by two rules: take a change that measurements support, then one that is free and unlikely to spoil something else.

I compared the list with one printer maker's troubleshooting guides and the manuals of two open-source firmwares. They agree on several points. For warping, clean the bed, get the first layer right, and cover ABS. For strings, check retraction, then go 5 to 10 °C cooler. For sagging, turn the part. Two entries differ. For split layers the maker starts with a hotter nozzle and no fan, but it means parts that crack while printing. I mean parts that break under load, so I turn the part first. For ripples the firmware manuals go straight to input shaping. I lower the acceleration first, because that was measured and is easy to undo. **The guides show no controlled tests either, so the order is still workshop lore, not a finding.**

Many settings pull against each other. Think about the price before you turn one up:

{.ex}
- **Hotter nozzle:** layers bond better, but you get more strings and more particles in the air. {#w1}
- **More fan:** better overhangs, but weaker layers, and ABS is more likely to warp and crack. {#w2}
- **Thinner layers:** finer slopes, but slower, and each layer cools faster. {#w3}

**When should you stop tuning?** These are limits of the machine itself, and no setting gets past them:

{.ex}
- **It is slow, and melting is the limit.** The model in chapter 7 says “melting”, the print is fine when slowed and full of gaps when sped up. That is as much as the hot end can give. {#h1}
- **ABS keeps warping or cracking, and the machine has no cover.** The air around the part is too cold, and settings can hardly make up for that. The easiest way out is a plastic that warps less, such as PLA or PETG. PLA goes soft at around 60 °C or a little below, so keep it out of hot places. {#h2}
- **Ripples are wide and deep, and the machine wobbles when touched.** The frequency is too low. Tighten the screws and belts and put it on a solid table before you tune anything. {#h3}
- **The plastic needs a temperature that the nozzle or bed can't reach.** Use another plastic. {#h4}
- **You need detail finer than the layer height or the nozzle hole.** Use another process, or finish the part by hand or machine. {#h5}

Set yourself a limit. For one fault, change one thing at a time and print three small test pieces. If nothing improves, change the plastic, the direction or the machine. “Three” is my suggestion, not a research result.

**Try three cases.** Think first, then read the answer. {#try}

{.ex}
- A PLA hook was printed standing up. Hang a school bag on it and it snaps cleanly. Someone says to raise the nozzle by 10 °C.<br>→ Print it lying down first. Standing up, the weight of the bag pulls the layers apart. Temperature may help a little, but the effect of direction is large and measured. {#t1}
- You raise the speed from 100 to 300. The estimated time falls by less than 30%, and the lines come out thin and broken.<br>→ You have hit the melting limit. A line 0.45 mm wide and 0.2 mm high at 300 mm/s needs {=ch7.need} mm³ per second, and the hot end can't supply it. Go back to a speed without gaps. {#t2}
- The ripples are 2 mm apart at 100 mm/s. At 50 mm/s they are 1 mm apart.<br>→ Both work out at 50 shakes a second, so the machine itself is shaking. Lower the acceleration or turn on input shaping. If the spacing didn't change with speed at all, check the belts and gears. {#t3}

One last habit: write the date, the plastic, the nozzle temperature and what you changed on the underside of each part. In a month those failed prints will be the best manual your machine has.

One fault can have several causes. The chart gives the likeliest place to start, not a diagnosis. {.take}

In one sentence: plastic must be hot to stick, and it shrinks as it cools; the curls, cracks, strings and ripples are what is left behind when heat, force and time don't match. {#sum .sum}

::: footer
**Sources read in full or in the relevant parts.** Temperature between layers and bonding: Seppala and Migler 2016 (Additive Manufacturing 12:71); Seppala et al. 2017 (Soft Matter 13:6761); Moetazedian et al. 2021 (3D Printing and Additive Manufacturing, 10.1089/3dp.2021.0112). Strength: Eryıldız 2021 (European Mechanical Science 5(3):116); von Windheim et al. (Duke University, PLA); Hernandez et al. 2016 (ABS). Expansion and softening point: Matsika-Klossa et al. 2024 (Materials 17:4668). Warping: Armillotta, Bellotti and Cavallaro 2018 (Robotics and Computer-Integrated Manufacturing 50:140); a 2021 study of warped ABS blocks (Materials, PMC8620654). Speed and vibration: Go and Hart 2017 (arXiv 1709.05918); Yoon, Duan and Okwudire 2017; the Klipper manual pages on pressure advance and resonance compensation. Powder: a model of warping in nylon powder printing (arXiv 2512.19188); the review PMC9003333. Resin: the review PMC7922356. Safety: NIOSH 2024-103; the CPSC staff report of 2020 and recall notice of 2024; the American Lung Association; Purdue University; Toronto Metropolitan University; Bowers et al. 2022 (39 resins, PMC9351547).

**Sources read only as abstracts.** Bed temperature and sticking: Spoerk et al. 2018. Damp: Lendvai et al. 2024. Bridges: Pricci et al. 2025, He et al. 2026. Particles: Stephens et al. 2013, Azimi et al. 2016. Survey: Chan et al. 2018. Also Brion and Pattinson 2022 and Kelly et al. 2019. BRIEF.md gives the addresses and how much of each was read.

**Models.** Chapter 2: heat conduction in one dimension along the height, plus losses from both sides of the wall; the equivalent time at 230 °C uses the WLF constants of Seppala et al., and the test values were read off Figures 2 and 5 of the same paper, to about a tenth. Chapter 4: a thin elastic plate in which only the top layer shrinks. Chapter 5: exponential decay with one time constant. Chapter 7: constant acceleration, constant speed, constant braking. Chapter 8: a damped spring. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions. No brand is recommended here.
:::
