---
lang: en
title: The Rock Cycle: Three Types of Rock and How We Know Their Age · An Interactive Essay
desc: How igneous, sedimentary and metamorphic rocks form, why the rock cycle is not a circle, and how uranium and lead tell us how old a rock is.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.s: {v} s
u.min: {v} min
u.h: {v} hours
u.d: {v} days
u.mon: {v} months
u.y: {v} years
u.wy: {v} × 10,000 years
u.ky: {v} thousand years
u.my: {v} million years
u.yi: {v} × 100 million years
u.ga: {v} billion years
u.cm: {v} cm
u.m: {v} m
u.km: {v} km
u.um: {v} μm
u.mm: {v} mm
u.deg: {v} °C
u.gkm: {v} °C/km
u.mmy: {v} m
u.mpa: {v} MPa
none: none
:::

# The Rock Cycle: Three Types of Rock and How We Know Their Age {#hero}

::: strings
kicker: Earth & Space · Geography & Geology · An Interactive Essay
:::

How does a stone<br>keep a record of where it came from? {.sub}

**Rocks are sorted into three types by how they formed.** Igneous rock is melt that has cooled. Sedimentary rock is sand, mud or shells pressed and glued together. Metamorphic rock is older rock that was heated and squeezed underground and changed without melting. Their ages come mostly from radioactive elements: uranium turns into lead at a fixed pace, so the share of each inside a crystal tells you how long ago the crystal grew. Sedimentary rock can rarely be dated that way, so its age is pinned between layers of volcanic ash above and below. Chapters 1 to 6 are about how rocks form and change, Chapters 7 to 9 about working out their order and their age. Chapter 10 looks at what is still argued over, and Chapter 11 shows what to look for in a stone you have just picked up, and what rocks are used for. {.lead}

This essay was written by AI. Measured values were checked against the sources listed at the end; where only an abstract was read, the text says so at that point. Numbers marked as this page’s own settings were chosen to make a point clear and are not measurements. Two things are worth knowing first: [[plate-tectonics#step0|the Earth’s outer shell is broken into slowly moving plates]], and [[exponents-logarithms#step2|a logarithm asks how many times something was multiplied]]. {.note}

## What are the three types of rock? {#ch1}

::: strings
toc: What are the three types of rock?
:::

A rock is made of mineral grains. How the grains fit together says more about its past than its colour does. {.law}

Pick up a stone from a river bank and look closely. Most stones are not one even mass but a crowd of small grains. Each grain is usually a **mineral**: a natural solid with a more or less fixed make-up and its atoms in neat rows. That neat arrangement is what makes it a **crystal**. A grain of salt is a crystal, and so are quartz and feldspar. Why atoms line up like this is the subject of [[why-atoms-stick-together#ch4|Why Atoms Stick Together, Chapter 4]].

About six thousand minerals have names, but you will meet only a few. Estimates differ: feldspar makes up roughly half of the crust, and quartz a little over a tenth.

So how do you tell the three types apart? Look at how the grains meet:

::: diagram dg-looks keys=dg.looks
cap: Figure 1. The three types up close. Left: crystals locked together with no gaps. Middle: rounded grains held by something else. Right: minerals lined up in bands. Schematic, not to scale.
aria: Three round close-ups. Igneous rock shows interlocking many-sided crystals, sedimentary rock shows round grains in cement, metamorphic rock shows wavy bands.
a: Igneous
a2: locked crystals
b: Sedimentary
b2: glued grains
c: Metamorphic
c2: lined up
:::

- **Igneous rock** is melted rock that has cooled. Its crystals grow in the liquid until they fill the space, and end up locked like jigsaw pieces. Granite and basalt are igneous. {#t1}
- **Sedimentary rock** is made of fragments, shells, or minerals left behind by water. Sandstone, mudstone and limestone are sedimentary. {#t2}
- **Metamorphic rock** used to be some other rock. Heat and pressure underground made its minerals grow again. Slate, gneiss and marble are metamorphic. {#t3}

Sedimentary rock covers about 73% of the land, yet it is only about 8% of the crust by volume. It is a thin skin: the most common rock under our feet, and mostly something else further down.

The sorting is by history, not by ingredients, and the borders are not always sharp. Volcanic ash that falls from the sky and is pressed into stone could be called igneous or sedimentary, with good reasons for both. Marble and quartzite often have no bands at all. Treat Figure 1 as a start, not a verdict. {.take}

## How long does magma take to turn into rock? {#ch2}

::: strings
toc: How long does magma take to cool?
:::

Heat has to pass out through every layer. When only the rock conducts it, a body of magma twice as thick needs four times as long to go solid. {.law}

A bowl of soup is ready to drink in ten minutes; a big pot is still warm the next morning. Magma behaves the same way, only more so.

Hawaii has some natural experiments. In August 1963 lava from Kīlauea poured into Alae crater and left a lake up to about 15 metres deep. People drilled through its crust again and again to take its temperature. On day 130 the crust was about 4.65 metres thick. After a little over ten months the hottest part of the lake had dropped below 1,065 °C, and the last of the melt froze in late September 1964, about 13 months after it arrived. All these figures are from D. L. Peck’s full report of 1978.

You can do the next step yourself. With conduction alone, the crust thickens with the square root of time, so the time to freeze goes with the square of the thickness:

**time₂ = time₁ × (thickness₂ ÷ thickness₁)²**

If 15 metres takes 13 months, 30 metres takes 13 × 4 = 52 months, a little over four years. And 60 metres? Multiply by 4 again: about 17 years. That is the answer for conduction alone; as you will see below, it fails for a very thick lava lake.

::: diagram dg-bodies keys=dg.bodies
cap: Figure 2. The same magma cools at very different speeds depending on where it stops. A lava flow takes days to years; a large body underground takes tens of thousands of years or more. Schematic, not to scale.
aria: A cut through the ground: a lava flow on the surface, a narrow channel below it, and a very large body deeper down, which cools slowest.
flow: lava flow
dyke: dyke: a filled crack
dyke2: days to years
deep: large body
slow: slow at depth
fast: fast at the surface
:::

The model below solves the heat equation for the same problem, including the heat given out as the melt freezes. How fast it conducts heat was set to match one measurement, the 4.65 metres of crust on day 130; the model has {=ch2.d130}. The temperature of the lava and the heat it gives out are round figures for basalt. Everything else is a result.

::: lab ch2-model
model.title: Watch a sheet of magma cool from both sides
model.how: This model has heat passing through rock and nothing else, so no rain. Press “Alae, 15 m” first and see when the model says it is solid. Then drag the thickness and watch the time. The red line is temperature. The dashed line is 1,067 °C; at the top, rock colder than that counts as crust. The ground below heats up too, so the bottom cools more slowly than the top.
ctl.l: Thickness of the magma
ctl.t: Time passed (% of time to freeze)
btn.a: Alae, 15 m
btn.k: Kīlauea Iki, 120 m (estimate for the real lake: 35 years)
cv.aria: Temperature against depth in the magma: both faces cool first and the middle stays hottest
cv.x: Temperature (°C)
cv.y: Depth
through: all the way
read.t: Time passed
read.c: Crust on top
read.h: Hottest point
read.s: Fully solid after
say.zero: Just arrived: all of it is melt at 1,150 °C.
say.part: The middle is still hot. By conduction alone, a sheet this thick <em>needs {t} to freeze</em>. One twice as thick ({l2}) needs {t2}.
say.done: <em>Fully solid after {t}, by conduction alone.</em> The rock is still very hot, but no melt is left.
:::

The model gives {=ch2.alae} months for Alae; the real lake took about 13. For the hottest point to drop to 1,067 °C it gives {=ch2.alset} months, against a little over ten. That is close. At least part of the extra month or two comes from the lava itself: it arrived with about 13% crystals already in it, so it had less heat to give up than the melt in the model.

For the lake of 1959 in Kīlauea Iki the model fails. Sources put its thickness between 110 and 135 metres. At 120 metres the model needs {=ch2.iki} years, and at the two extremes {=ch2.iki110} and {=ch2.iki135}. The US Geological Survey estimates that it was solid by about 1995, after some 35 years. That too is a calculation, since the last holes were drilled in 1988. The crust found by drilling is firmer evidence: 26.5 metres in 1967, 44 in 1975 and 53 in 1979 (from the abstract of a paper). The model has {=ch2.i67}, {=ch2.i75} and {=ch2.i79}. The real crust went on thickening at a nearly steady two metres or more a year, instead of slowing down.

Why? Mostly because of rain. Water seeps down the cracks, boils and leaves as steam, and holds a thick upper part of the crust near 100 °C. Heat then has to cross only the dry rock below before water takes it away, so the crust no longer grows more and more slowly. The drill holes show where this wet zone ended: about 33 metres down in 1975 and 44 in 1981. What follows is this page’s own estimate, not a published result: we put those depths into the same model and changed nothing else. The crust of 1979 comes out at {=ch2.w79} metres, close to the 53 that were drilled. There are no holes after 1988; if the wet zone went on sinking along the same trend, the whole lake would be solid after {=ch2.wet} years, close to the estimate of 35. Below the wet zone the heat is still conducted, and researchers differ on how large a share rain had: one describes the overall pattern of cooling as what conduction would give. It rained on Alae too, but Alae was thin and froze before water had got far down. Peck’s report says that rain did not greatly shorten the time.

The graph above has no water in it. It suits magma up to a few tens of metres thick, or places water cannot reach; for anything thicker near the surface it says far too long. It also leaves out any movement of the magma, and a real lake is not a flat sheet. Use it for comparing thicknesses, never to judge whether a lava flow is safe to walk on. {.take}

## What is the difference between granite and basalt? {#ch3}

::: strings
toc: Granite vs basalt: what is the difference?
:::

Slow cooling gives a few large crystals, fast cooling gives many small ones, and very fast cooling gives no crystals at all, only glass. {.law}

In a granite worktop you can see the separate crystals from across the kitchen. In a black basalt cobble you can hardly find a grain with your nose against it. There are two differences here, and they should be kept apart.

**Grain size tells you how slowly it cooled.** Granite froze underground, basalt mostly at the surface. **Colour and make-up tell you about the magma itself.** Granite is about 72% silica, mostly feldspar and quartz, and pale. Basalt has only 45% to 52%, more dark minerals, and is a little heavier for its size (see [[density#step2|Density]] for how to compare). If basalt magma cools slowly underground it becomes gabbro, which is coarse-grained but has the same make-up as basalt. So “coarse” and “granite” are not the same thing.

Why does slow mean large? A crystal needs two steps: a tiny seed appears, then it grows. Just below the freezing point few seeds appear, but the crystals already there keep growing. Cool slowly, and the melt spends a long time in that range, so a few crystals fill all the space. Cool quickly, and it soon reaches temperatures where seeds appear in crowds, and none of them has room to grow.

::: lab ch3-model
model.title: Grow crystals in a cooling melt
model.how: Drag the thickness of the magma; the time it takes to freeze comes from the model in Chapter 2. Look at 10 m first, then try 1,000 m and 30 cm. Watch the scale bar at the lower left, because it changes too. How often seeds appear and how fast crystals grow are this page’s own settings, not measurements. Drag “Seeds” to see how much depends on them.
ctl.l: Thickness of the magma
ctl.n: Seeds (times this page’s own setting)
ctl.p: Cooling so far
btn.new: New set of seeds
cv.aria: A slice of magma: coloured patches are crystals, dark brown is melt or glass, with a scale bar at the lower left
read.t: Time to freeze
read.d: Average crystal size
read.s: Crystallised so far
read.e: What you get
kind.glass: glass
kind.mix: crystals and glass
kind.fine: fine, looks even
kind.mid: small grains, seen up close
kind.big: coarse, seen at once
say.glass: Too fast: the seeds froze in place before they could grow. <em>This is volcanic glass, such as obsidian.</em>
say.mix: Some small crystals grew, and about {g}% froze as glass. The skin of a lava flow is often like this.
say.fine: The crystals average only {d}. <em>In your hand it looks like one even mass.</em>
say.mid: The crystals average {d}. Up close you can see specks.
say.big: The crystals average {d}, <em>large enough to count without a lens.</em>
:::

In this model 1 metre of magma grows crystals of about {=ch3.s1} mm, and 100 metres about {=ch3.s100} mm. The body is 100 times thicker and takes 10,000 times longer, but the crystals are only about {=ch3.x} times larger. The millimetres depend on settings this page chose. Let seeds appear 100 times as often, and the crystals in the 10-metre sheet shrink from about {=ch3.s10} mm to {=ch3.n10} mm. What does not change is the direction: slower means larger. So crystal size gives you a rough scale of time, not a stopwatch.

How slowly do real crystals grow? Katharine Cashman studied drill cores from Hawaii’s Makaopuhi lava lake and found that plagioclase feldspar grew 5 to 10 × 10⁻¹¹ centimetres a second (from the abstract of her thesis). A crystal 1 mm across has to grow 0.05 cm outwards from its centre: 0.05 ÷ 10⁻¹⁰ = 500 million seconds, about {=ch3.y1} years, or about {=ch3.y2} at the slower rate. Try it with a 5 mm crystal from a piece of granite, but remember that granite magma is stickier and the rate will not be the same. The model above was not tuned to this rate either, so use it for trends only.

Do not mistake columns for crystals. The six-sided rock columns of Sai Kung in Hong Kong are about 1.2 metres across on average. They are cracks that opened as volcanic material about 140 million years old cooled and shrank. The grains inside each column are still very small.

The rates at which seeds appear and crystals grow are this page’s own settings, tuned so that the sizes look like common rocks. Real magma also holds water. Most igneous minerals take in no water, so the last part to freeze is often rich in it. The water lets the atoms that crystals need move faster, and crystals can reach centimetres or more; such rock is called pegmatite. So large crystals do not always mean very slow cooling. Some rocks have large crystals set in fine grains: they began to cool slowly underground and were then erupted. For why some magma is runny and some sticky, see [[why-volcanoes-erupt#ch3|Why Do Volcanoes Erupt?, chapter 3]]. Chocolate makers add seed crystals to get the kind they want; see [[why-chocolate-turns-white#ch5|Why Does Chocolate Turn White?, chapter 5]]. {.take}

## How do sand and mud turn into stone? {#ch4}

::: strings
toc: How does sand turn into stone?
:::

Mountains are taken apart into fragments, and the fragments are buried, packed and glued into rock again. Nothing has to melt. {.law}

Wet sand holds a shape until it dries. For it to last, something has to stay behind between the grains.

First comes the taking apart. Rain, changing temperatures and plant roots crack and loosen rock, and water slowly dissolves some of its minerals. Quartz lasts best and often ends up as sand. Feldspar tends to turn into clay, which ends up as mud. Rivers carry them off (see [[water-cycle#step3|The Water Cycle]]), and faster water moves larger pieces. As the water slows it drops gravel first, then sand, and mud last. Grain size is a record of how fast the water once ran.

How fast is rock worn away? Geologists measure it with beryllium-10, which cosmic rays make in rock near the surface. A 2011 survey of data from around the world gives a median of 54 metres per million years for river basins, or 0.05 mm a year. Try the sum: to strip off 5 kilometres of rock takes 5,000 ÷ 54 ≈ {=ch4.strip} million years. The mean in the same data is 218 metres per million years, because a few steep regions go much faster.

Then comes burial. New sediment presses on the old and squeezes the water out. Last comes the glue. Groundwater carrying dissolved calcite or quartz moves through the gaps, and new mineral grows between the grains like cement.

::: diagram dg-tostone keys=dg.tostone
cap: Figure 3. Loose sand becomes sandstone. The grains are pushed together, then new mineral growing between them holds them. Schematic, not to scale.
aria: Three boxes. Loose grains in water, then grains pressed together, then the gaps filled with brown cement.
a: Loose
a2: water in gaps
b: Packed
b2: water leaves
c: Glued
c2: mineral grows
:::

Limestone takes another road. Most of it comes from the shells and skeletons of sea creatures, and its main mineral is calcite, which is calcium carbonate. That is how carbon gets from water into rock, often for hundreds of millions of years. Most of the Earth’s carbon is stored in rock, as [[carbon-cycle|The Carbon Cycle]] explains. Water that dries up can also leave rock salt and gypsum directly.

A piece of sedimentary rock can be read. Rounded grains have been rolled a long way. Grains all of one size were sorted by water or wind. Ripples mean shallow water or dunes, and shells tell you who lived there.

The figure of 54 metres is a median, not the speed of any one mountain, and places differ by hundreds of times. The method also measures only the last few thousand to few hundred thousand years, so stretching it over tens of millions gives an order of magnitude at best. Nor is there one depth or time at which sand becomes stone: some sand is still loose after a hundred million years of burial, and some beach sand has turned to rock within decades, with glass bottles from the twentieth century inside it. White clay from weathered feldspar can be fired into porcelain; see [[how-porcelain-is-made#ch2|How Is Porcelain Made?, chapter 2]]. {.take}

## How do metamorphic rocks form without melting? {#ch5}

::: strings
toc: How can rock change without melting?
:::

A few kilometres down, rock is solid, yet its atoms can still slowly change places. The minerals change and the look changes, and at no point does it become magma. {.law}

Bake dough and you get bread. It never melted, and it will never be dough again. Metamorphic rock is a little like that.

Going down, the temperature rises by about 30 °C for each kilometre, more in some places and less in others. The pressure rises too, because of the rock on top. You can work both out:

- Temperature 10 kilometres down: 15 + 30 × 10 = **{=ch5.t10} °C**. {#e1}
- Pressure 10 kilometres down: 2,700 × 9.81 × 10,000 ≈ **{=ch5.p10} megapascals**, about {=ch5.atm} times the pressure of the air. {#e2}

At around 200 °C minerals begin to change noticeably. One university course calls 250 to 450 °C low grade and 450 to 700 °C medium grade; above that is high grade, and rock may start to melt in part. Mudstone turns into slate, then schist, then gneiss. Limestone turns into marble as small grains of calcite merge into large ones. That happened in the Apuan Alps in Italy: Carrara marble, used for statues, was limestone of the Jurassic age and grew again at 350 to 450 °C.

::: diagram dg-squeeze keys=dg.squeeze
cap: Figure 4. Mudstone becomes slate. Squeezed from both sides, the layers fold, and flat minerals turn or grow so that they stand across the push. Slate splits along these flakes, not along the old layers. Schematic.
aria: Left, flakes in all directions and level layers. Right, squeezed from both sides, the layers are folded and the flakes all stand upright.
a: Before
b: After the squeeze
bed: old layers
mica: flat minerals
:::

::: lab ch5-model
model.title: Send a layer of mud down, and bring it back
model.how: Drag “Journey” from 0 to the middle to bury the layer, and on to the right to bring it back up. See whether it is still mudstone when it returns. A to D are bands of temperature: A stays sedimentary, B is low grade, C medium, D high and perhaps partly melted.
mat.lbl: What goes down
mat.mud: Mud
mat.lime: Limy ooze
mat.sand: Sand
ctl.z: Deepest point
ctl.g: Warming per kilometre
ctl.r: Worn away per million years
ctl.p: Journey
at.start: surface
at.down: going down
at.deep: deepest
at.up: coming up
at.back: back on top
mud.loose: mud
mud.0: mudstone
mud.1: slate
mud.2: schist
mud.3: gneiss
lime.loose: limy ooze
lime.0: limestone
lime.1: marble (fine)
lime.2: marble (coarse)
lime.3: marble (coarse)
sand.loose: sand
sand.0: sandstone
sand.1: quartzite
sand.2: quartzite
sand.3: quartzite
cv.aria: Depth against temperature: a red line for the path of the rock, a gold dot for where it is now, and four bands of temperature behind
cv.x: Temperature (°C)
cv.y: Depth (km)
read.r: It is now
read.t: Temperature now
read.p: Pressure now
read.b: Time to uncover it
say.start: It has just settled on the bottom and is still loose.
say.soft: It has reached {t} °C, which is not hot enough. Packed and glued, it is still a sedimentary rock: {r}.
say.hard: It has reached {t} °C. <em>New minerals have grown in the solid: {r}.</em>
say.back: It is back at the surface and cold, and <em>it is still {r}</em>. A rock remembers the hottest place it has been.
say.melt: It has reached {t} °C, above 700 °C. <em>With water present it would start to melt in part</em>, and deeper still it would become magma.
:::

With the starting settings, mud goes 15 kilometres down, reaches {=ch5.t15} °C and becomes schist. Worn away at 54 metres per million years, it needs {=ch5.back} million years to see daylight. When it does, it has not turned back into mudstone. Why not? On the way up it is cooling, and its water was squeezed out long ago, so change slows almost to a stop. That is why we can pick up rock from great depth on a mountain top and still tell how deep it once was.

To read the depth, geologists use minerals. Andalusite, kyanite and sillimanite are all Al₂SiO₅, the same atoms in three arrangements. High pressure favours kyanite, high temperature sillimanite, and andalusite forms where both are lower. Experiments put the point where all three can exist together at 3.8 kilobars and 500 °C, or at 4.5 kilobars and 550 °C. This has not been fully settled.

A straight-line rise in temperature suits only the upper crust. Deeper down it rises more slowly, so the model stops at 25 kilometres. The bands are rough too: real changes also depend on pressure, time, water and the starting ingredients. Some rock goes deep without getting very hot, for example when it is carried down with a sinking [[plate-tectonics#step1|ocean plate]], and follows a different path that is not drawn here. {.take}

## Why is the rock cycle not a circle? {#ch6}

::: strings
toc: Why is the rock cycle not a circle?
:::

The rock cycle shows what can happen, not a route that every rock follows. Most rocks take short cuts, turn back, or stay in one place for a very long time. {.law}

You have probably seen the picture: igneous rock becomes sedimentary, sedimentary becomes metamorphic, metamorphic melts and becomes igneous again. Every arrow in it is true, and on one page it makes a big point: each type of rock can become the others. What misleads is drawing only the circle. It looks as though each rock stops at every station in order, and all at the same pace. Teaching material from the Royal Society of Chemistry calls “only one set path” a common misconception, and tells teachers to use a diagram with all the arrows instead. Many textbooks already do, and so does the model below.

In fact granite can turn straight into gneiss without ever being sediment. Sandstone can crumble into sand and become sandstone again, several times over. Metamorphic rock can be lifted to the surface and ground into mud. Here are three real cases:

::: diagram dg-routes keys=dg.routes
cap: Figure 5. Three real routes. In the third row, what has survived is a crystal of zircon, not the first rock it grew in. Schematic; times are not to scale.
aria: Three rows of boxes. Kurobegawa granite: melt to igneous rock in under a million years. Acasta gneiss: melt, igneous, metamorphic, four billion years. Jack Hills zircon: melt, igneous, sand, sedimentary, metamorphic, 4.4 billion years.
a: Kurobegawa, Japan
a2: 0.8 million yr
b: Acasta, Canada
b2: 4 billion yr
c: Jack Hills, Australia
c2: zircon 4.4 billion
m: melt
i: ign.
s: sand
r: sed.
t: met.
:::

The youngest part of the Kurobegawa granite in the Hida Mountains of Japan is only about 0.8 million years old and is already exposed, because the land there is rising fast. The Acasta gneiss in Canada is about 4.03 billion years old and still at the surface. In the same “cycle”, one rock took less than a million years, and another has not finished in four billion.

::: lab ch6-model
model.title: Release 200 pieces of igneous rock and see where they go
model.how: Press “10 million years” a few times, then “500 million years”. Gold arrows are the simple circle, grey arrows are short cuts and ways back, and thicker means more often. White dots have never changed. Every chance here is this page’s own setting. Drag “Short cuts” to ×0 and only the circle is left; drag it right and see how many trips still go round in order.
ctl.k: What happens more
ctl.x: Short cuts and ways back (times this page’s own setting)
k.deep: burial
k.mid: balanced
k.up: uplift
btn.step: 10 million years
btn.run: 500 million years
btn.zero: Start again
cv.aria: Five boxes for melt, igneous rock, sediment, sedimentary rock and metamorphic rock, with dots for pieces of rock and arrows for the ways they change
cv.melt: Melt
cv.ign: Igneous
cv.sed: Sediment
cv.srk: Sedimentary
cv.met: Metamorphic
read.t: Time passed
read.u: Never changed
read.l: Times melted again
read.b: Round the circle in order
say.zero: All 200 pieces are freshly frozen igneous rock.
say.run: Pieces have melted again {n} times, and {b} of those trips followed the whole circle. With these settings the long-run share should be about <em>{e}%</em>.
:::

With the starting settings, only about {=ch6.book}% of trips go straight round the circle in order. That number depends on chances this page chose for itself; it is not a measurement of the Earth. Halve the short cuts and it rises to {=ch6.half}%; double them and it falls to {=ch6.dbl}%. The reason is what matters: every station has other exits, and several “usuallys” multiplied together become a “seldom”.

Another common mistake is to picture magma everywhere underground, so that a rock which sinks simply dissolves. The mantle is almost entirely solid, as [[seismic-waves|the S waves that cross it]] show. To melt, rock has to be hotter than usual, or lose pressure quickly, or take in water, which lowers its melting point. Melting is a special event, not a station on every route.

In the model the chances never change with time or place. On the real Earth, sea floor sinks back within about 200 million years, while the middle of an old continent may sit almost still for billions. An average of the two resembles neither. {.take}

## How can you tell which rock layer is older? {#ch7}

::: strings
toc: Which rock layer is older?
:::

You can put events in order without knowing a single date: what came later covers what was there, or cuts through it. {.law}

In a pile of old newspapers the oldest is at the bottom. If someone has cut into the pile with scissors, the cut is later than every page it goes through. Reading rock layers takes little more than that:

{.qs}
- **Higher is younger.** Sediment settles layer on layer. This holds as long as nothing has turned the pile over. {#r1}
- **Layers start out roughly level.** If they are tilted or bent, they were laid down flat and pushed later. {#r2}
- **What cuts is younger.** A fault or a dyke is later than the rock it cuts. {#r3}
- **What is inside is older.** The pebbles in a conglomerate existed before the conglomerate did. {#r4}

In 1788 James Hutton went by boat to Siccar Point in Scotland. Grey sandstone standing on end is covered there by red sandstone lying almost flat. The lower rock is about 440 million years old, the upper about 375 million, so some 65 million years are missing between them. A great deal happened in that time: sand on the sea bed became rock, was pushed upright, rose as mountains and was worn flat before new sand covered it. A surface like this is called an **unconformity**.

::: diagram dg-siccar keys=dg.siccar
cap: Figure 6. Siccar Point in four steps. The gold line in steps 3 and 4 is the unconformity: tens of millions of years inside one line. Schematic, not to scale.
aria: Four small pictures. First, level grey layers. Second, the layers stand upright. Third, their tops are worn flat. Fourth, red layers lie on top.
s1: grey sand settles
s2: pushed upright
s3: worn flat
s4: red sand on top
:::

::: lab ch7-model
model.title: Put the history of a cliff in order
model.how: Start with the oldest event and press the buttons in order. If one cannot come next, you are told which rule it breaks. Then try the second cliff, where one event cannot be pinned down.
scene.lbl: Choose a cliff
scene.easy: First
scene.hard: Second, harder
btn.group: Press the events in order
btn.undo: Undo
btn.zero: Start again
ev.sand: sand settles
ev.mud: mud settles
ev.lime: limestone forms
ev.tilt: layers tilt
ev.erode: worn flat
ev.gravel: gravel on top
ev.ash: ash on top
ev.dykeA: red dyke
ev.dykeB: blue dyke
ev.fault: fault slips
cv.aria: A cut through a cliff, with letters on its layers, dykes, fault and worn surface
read.d: Your order
read.o: Orders still possible
say.zero: Which came first? Look for something that others cover or cut.
say.go: Yes, that works so far. {k} to go.
say.doneeasy: <em>Done, and this is the only order that works.</em> The gold line is an unconformity, as at Siccar Point.
say.donehard: <em>That works.</em> But the blue dyke touches only the sand and the mud. It meets nothing above them, so all we know is that it is later than the mud. This cliff cannot say how much later. In all, {=ch7.hard} orders are correct.
bad.over: Not yet: {a} has to come before {b}. What lies on top is younger.
bad.cut: Not yet: {a} has to come before {b}. What cuts or wears down something is younger than it.
bad.flat: Not yet: {a} has to come before {b}. Layers are laid flat before they can be tilted.
:::

The second cliff has 8 events. In any order at all there are 8 × 7 × 6 × 5 × 4 × 3 × 2 × 1 = {=ch7.all} ways to list them, and a few rules cut that down to {=ch7.hard}. The doubt that is left is not carelessness on your part. The rock kept no evidence. A geologist would now look elsewhere, or date the dykes.

In the field, rock often shows only in scattered places. Geologists plot those on a map and use the [[contour-lines#step1|contour lines]] to work out what lies between and below.

Every one of these rules has exceptions. Strong squeezing can turn a whole pile upside down, and then ripples and footprints show which way was up. Magma can also push in between two layers, where it looks like just another layer but is younger than both. And the rules give an order, never a number of years. {.take}

## How do we know how old a rock is? {#ch8}

::: strings
toc: How do we know how old a rock is?
:::

Some atoms turn into other atoms at a fixed pace. Measure how many are left and how many have changed, and you know how long the clock has run. {.law}

Walk into a room where a one-hour sandglass has equal amounts above and below, and you know it was turned about half an hour ago. Rocks contain something similar, except that it runs in proportion to what is left: in each **half-life**, half of the remainder goes. [[how-a-reactor-stays-critical#ch1|The page on nuclear reactors, Chapter 1]], explains why. Here we just use it.

::: diagram dg-parent keys=dg.parent
cap: Figure 7. With each half-life the remaining parent (blue) halves and the daughter (gold) makes up the rest. Heights are exact.
aria: Five columns for 0 to 4 half-lives. The blue part is all, one half, one quarter, one eighth and one sixteenth; the rest is gold.
x: half-lives passed
p: parent (uranium)
d: daughter (lead)
:::

The most useful pair is uranium and lead, and the most useful crystal is **zircon**. As it grows, zircon takes in uranium but almost no lead, so nearly all the lead found in it today used to be uranium. It is also hard and stands heat well, so it survives being eroded and carried away. Uranium-238 turns into lead-206 with a half-life of 4.468 billion years. The age is:

**age = half-life ÷ 0.693 × ln(1 + lead ÷ uranium)**

Take a calculator. Suppose there are 4 atoms of lead-206 for every 100 of uranium-238, a ratio of 0.04:

- ln(1.04) = 0.0392 {#c1}
- 4.468 billion ÷ 0.693 = 6.45 billion {#c2}
- 6.45 billion × 0.0392 ≈ **{=ch8.ex} million years** {#c3}

Forget the logarithm and simply use 0.04 × 6.45 billion, and you still get 258 million, because there is so little lead.

Zircon has a second clock. Uranium-235 turns into lead-207 with a half-life of 704 million years, much faster. Both clocks in one crystal have run for the same time. If they agree (in the example above, lead-207 to uranium-235 should be {=ch8.r235}), that is far more convincing than one clock alone. If they disagree, lead has most likely leaked out. And here is the clever part: lost lead makes both clocks read too young, but not by the same amount, and from the difference the true age can be recovered.

::: lab ch8-model
model.title: Two clocks, and some lost lead
model.how: On the blue curve both clocks agree. The white circles are eight zircons; those that lost more lead lie further off. The dashed gold line through them meets the curve at the true age (gold dot, above) and at the time of the leak (green dot, below). Drag the sliders, then tick the last box to see when the method fails.
ctl.t: True age of the crystals
ctl.u: Lead leaked out this long ago
ctl.f: Lost by the worst grain
ctl.m: More lead lost today, a different share in each grain
today: today
nol: cannot tell
cv.aria: Lead-207 over uranium-235 across, lead-206 over uranium-238 up. The clocks agree on the curve, and eight white circles lie on a straight line
cv.x: lead-207 / uranium-235
cv.y: lead-206 / uranium-238
read.a: Worst grain, uranium-238 clock
read.b: Worst grain, uranium-235 clock
read.p: Age from the line
read.q: Time of leak from the line
say.agree: No lead lost: all eight grains sit together and <em>both clocks give the same reading</em>. This is the kind of age to trust most.
say.line: In the worst grain the two clocks differ by {g}, and each is wrong. <em>But the eight grains lie on a straight line, and the line still knows the true age.</em>
say.mess: The circles no longer make a straight line, and the time of the leak comes out wrong by {e}. A laboratory that sees such scatter gives up the line, or dissolves the damaged parts in acid before measuring.
:::

In the starting settings the crystals are 3 billion years old and lost up to 60% of their lead a billion years ago. In the worst grain one clock says {=ch8.a238} billion years and the other {=ch8.a235}. Both are wrong. The line gives {=ch8.up}.

Potassium and argon are another common pair. Potassium-40 has a half-life of about 1.3 billion years and suits volcanic rock. Carbon-14 has a half-life of only about 5,700 years, so after some tens of thousands of years too little is left, and it cannot date dinosaurs or granite.

Always ask which event the age belongs to. A zircon’s age is the time that crystal grew. A zircon found among the sand grains of a sandstone is older than the sandstone. Marble and gneiss can have more than one age, one for the original rock and one for the change. The model also assumes that there was no lead to begin with and only one episode of damage; for real samples both often have to be shown first. Uranium itself was made in violent events among the stars; see [[how-stars-live-and-die#ch9|How Stars Live and Die, chapter 9]]. For why carbon-14 cannot date a rock, see [[how-carbon-dating-works#ch9|How Does Carbon Dating Work?, chapter 9]]. {.take}

## How do we know the dinosaurs died out 66 million years ago? {#ch9}

::: strings
toc: Where does “66 million years” come from?
:::

Fossils tell you which layers belong to the same time, and volcanic ash tells you when that was. Together they make the geological time scale. {.law}

Someone’s diary has no dates in it, but two dated train tickets are tucked between the pages. Whatever was written between the tickets happened between those days.

Sedimentary rock is that diary. Its sand grains came from older rock, so dating them does not help. But ash from a volcano brings zircon that grew shortly before the eruption. (Some grains are much older than the eruption, so laboratories date many.) With one ash bed below and another above, the fossils in between are boxed in.

The best example is at Meishan in Changxing, Zhejiang, China. The limestone there records the extinction at the end of the Permian, the most severe one known. In 2014 Seth Burgess, Samuel Bowring and Shu-zhong Shen dated the ash beds around it: bed 25, below, at {=ch9.b25} million years and bed 28, above, at {=ch9.b28} million. Subtract: 251.941 − 251.880 = 0.061, or about {=ch9.gap} thousand years, give or take 48 thousand. Across a quarter of a billion years, an event is pinned down to tens of thousands.

::: diagram dg-bracket keys=dg.bracket
cap: Figure 8. The two ash beds at Meishan with their errors, drawn from the published values (Burgess and others, 2014). The extinction falls within the red strip. The error bars even overlap slightly, so the length of about 60 thousand years is itself uncertain.
aria: A time axis near 252 million years ago. Bed 25 is at 251.941 and bed 28 at 251.880 million years, each with an error bar, and the extinction lies between.
gap: the extinction
b25: bed 25
b28: bed 28
x: million years ago (older to the left)
:::

The date for the dinosaurs was found the same way. Argon clocks in ash and in glass beads thrown out by the impact, close to that layer, give about 66.04 million years, with an error of about ten thousand (read in the university’s news release and an extract of the paper).

What if a place has no ash? Use fossils. Each kind of creature exists for a limited time and does not come back once it is gone (for why they change, see [[natural-selection#step2|Natural Selection]]). Rocks in two places with the same short-lived fossils belong to the same time. William Smith worked out this order in England early in the nineteenth century, long before anyone had heard of radioactivity. Piece by piece, layers from different places were joined up this way, and the places with ash supplied the years.

::: diagram dg-scale keys=dg.scale
cap: Figure 9. The history of the Earth, to scale. Dates are from the International Chronostratigraphic Chart, version 2024/12; the zircon is from Jack Hills. The part with plenty of shells and bones is only the top 12% or so.
aria: An upright bar from 4,567 million years ago at the bottom to today at the top. The Phanerozoic is only a small piece at the top; below it are the Proterozoic, Archean and Hadean.
ph: Phanerozoic
pr: Proterozoic
ar: Archean
ha: Hadean
now: today
k: 66 million: dinosaurs end
p: 252 million: worst extinction
c: 539 million: Cambrian
o: 2,500 million
r: 4,031 million: Archean
z: 4,404 million: oldest zircon
e: 4,567 million
:::

Squeeze 4,567 million years into one year and the Cambrian begins in the middle of November, {=ch9.cam} days before the end. The dinosaurs disappear about {=ch9.kpg} days before it.

The age of the Earth itself is another matter. Its first surface rocks are gone. In 1956 Clair Patterson measured lead in meteorites instead and got 4.55 billion years, give or take 70 million (abstract only). For how the solar system began, see [[how-the-solar-system-formed#ch8|How Did the Solar System Form?, chapter 8]].

People choose where the boundaries go. They first agree on a section of rock and a marker in it, then date it, so a few numbers on the chart change every few years; three did in June 2026. Early in 2024 the “Anthropocene” was turned down as a formal unit. That does not mean human influence is small. The argument was about whether, and where, to draw the line. For how fossils record the change of species, see [[how-evolution-works#ch6|How Evolution Works, chapter 6]]. That layer also holds traces of an asteroid impact; see [[what-killed-the-dinosaurs#ch3|What Killed the Dinosaurs?, chapter 3]]. {.take}

## What do geologists still not know about rocks? {#ch10}

::: strings
toc: What is still not known?
:::

The clocks run well. The hard part is knowing when they were started, and whether anything has disturbed them since. {.law}

**Which rock is the oldest on Earth?** The Nuvvuagittuq belt in northern Quebec has no suitable zircon in its key rocks, so people use samarium and neodymium. A 2025 paper in Science used two samarium–neodymium clocks and got about 4.16 billion years, with an error of about 170 million (abstract and news reports only). If that holds, it is older than Acasta. Another group published zircon measurements in 2013 and argued that the belt is no more than 3.78 billion years old, and that older readings were inherited from ancient crust that melted to make it (read only in summary). **What seems safe is this: there are rocks 4 billion years old, and mineral grains of about 4.4 billion.** The grains are not rocks. They are sand left over from rocks that no longer exist.

**Can lost lead become a clue?** Leaking lead used to be only a nuisance. Now people try to read from it when a rock was heated. A 2026 paper simulates lead spreading through zircon while more of it is being made, and compares the result with data from southern India (abstract only). My own worry is that different histories of heating may leave much the same result.

**Do different clocks agree?** The argon clock is set with a standard mineral, and different ways of dating that mineral used to disagree by about 1% (from a conference abstract of 2011). For a rock of 100 million years that is a million years. A study published by the US Geological Survey in 2025 reports that with a new decay value for potassium-40, argon ages match astronomical cycles over the last 66 million years and match uranium–lead ages further back (abstract only).

**How old are the rocks on Mars?** The Perseverance rover has drilled and stored rock cores, some of them igneous. Their exact age can be found only by bringing them back to the Earth. When that will happen is uncertain.

**Can we make rock grow faster?** A trial in Iceland pumped carbon dioxide dissolved in water into basalt underground, and the paper reports that over 95% of it became carbonate minerals within two years. Some rock-making reactions can be quick. Doing it cheaply on a very large scale is another question.

This chapter was written in December 2026, and new samples or measurements may soon overtake it. My own confidence: I am fairly sure of the result of the Icelandic trial, and think the dispute over the oldest rock could go either way. {.take}

## How do you identify a rock you have picked up? {#ch11}

::: strings
toc: How do you identify a rock?
:::

Find a fresh surface, then check three things: how the grains fit, whether there are bands, and whether steel scratches it. {.law}

The weathered skin of a stone is misleading; many different rocks are the same dull brown outside. Look for a break that is already there and still fresh; there is no need to make one. Zoom in with your phone, and ask these questions in order:

::: diagram dg-key keys=dg.key
cap: Figure 10. Four questions. They work for common rocks only, and the answer is “probably”, not “certainly”.
aria: A decision chart. Do grains rub off, does it fizz in vinegar, does it have bands, can you see crystals; if none of these, it is probably something like basalt.
q1: Sand or mud rubs off?
q1x: or shells, pebbles
a1: Sedimentary
a1x: sand-, mudstone
q2: Steel cuts, vinegar fizzes?
q2x: mostly calcite
a2: Limestone
a2x: sparkly: marble
q3: Bands, or thin sheets?
q3x: not layers of sand
a3: Metamorphic
a3x: slate, gneiss
q4: Crystals at a glance?
q4x: locked, no layers
a4: Igneous, deep
a4x: pale: granite
a5: None: fine, dark and heavy
a5x: probably basalt, but it depends on the place
yes: yes
no: no
:::

{.qs}
- **Scratch it.** On the Mohs scale calcite is 3, glass about 5.5, feldspar 6 and quartz 7. A steel nail marks calcite but not quartz, and quartz marks glass. If you try it on glass, lay the glass flat on a table and never hold it in your hand. Try a spot that does not matter, then rub it: the mark may only be powder from the nail. {#k1}
- **Try vinegar.** At home, white vinegar is enough: on powdered limestone it makes small bubbles that you have to look for. Laboratories use dilute hydrochloric acid, which is much clearer but harms skin and eyes. Use it only under supervision, with goggles and gloves. Dolomite reacts only weakly and is easy to miss. {#k2}
- **Feel its weight.** At the same size basalt is a little heavier than granite, and iron ore much heavier. {#k3}
- **Ask where it came from.** That often helps more than how it looks. Check a geological map of the area and only two or three candidates may be left. Stones on river banks and building sites may have travelled far. {#k4}

**How far this gets you.** Quartzite has no bands and looks like sandstone, only much harder. Marble often has no bands either. Very fine grains can be named only from a thin slice under a microscope, and pale, fine-grained rocks such as flint and rhyolite do not fit the chart above at all. From a photograph alone, geologists often say “not sure” too. “Is it a meteorite?” is harder still, and the answer is almost always no. Colour is the least reliable sign: a trace of iron turns a rock red. {#p.limit}

**What a rock is good for follows from how it formed.** Slate splits into thin flat sheets, so it covers roofs. Granite’s locked crystals resist wear, so it goes into kerbs and steps, although some stone sold as “granite” is really gabbro or something else. Marble is soft enough to carve and is harmed by acid, so never clean it with vinegar. The gaps in sandstone can hold water, and also oil and gas. {#p.use}

The most used rocks are the least admired. Limestone and clay, heated together to about 1,450 °C, make the raw material of cement, and the world produced about 3.8 billion tonnes of cement in 2025. The United States produced about 1.5 billion tonnes of crushed stone in 2025, about 70% of it limestone and dolomite. Of all that stone, 72% was used in construction, mostly for roads, and another 17% went to make cement. There is probably a piece of ancient sea bed in the walls of your home. {#p.use2}

To break a rock, use a geologist’s hammer, not a carpenter’s. Wear safety goggles (ordinary glasses are not enough) and keep other people well back. Do not stand under a cliff or near its edge, and on a coast check the tide times first. Do not take rocks or fossils from protected areas; look up the local rules. {#p.safe}

In one sentence: the size of the grains records how slowly a rock cooled, bands record how hard it was squeezed, layers record what came first, and the uranium and lead in a zircon record how long ago it was. {#sum .sum}

::: footer
**Sources.** Types of rock and igneous rock: US National Park Service. Textbook facts (textures, sediment and metamorphism, the rules for layers, the acid test): C. Johnson and others, *An Introduction to Geology* (open textbook). Lava lakes: D. L. Peck, US Geological Survey Professional Paper 935-B (1978); the Survey’s Volcano Watch (2003, 2019); R. T. Helz (1980, abstract; 2013, conference abstract; 2020, Open-File Report 2020-1012); R. G. Hills, Sandia report (1982), which describes H. C. Hardee (1980). Pegmatite: C. Jones, teaching page of the University of Pittsburgh. Crystal growth: abstract of K. V. Cashman’s thesis; Cashman and B. D. Marsh (1988). Erosion: E. Portenga and P. Bierman, *GSA Today* (2011). Metamorphism: teaching page of the University of Houston; D. Pattison and others, *American Mineralogist* (the triple point); Apuan Alps, a paper in *Mineralogical Magazine* 63, from page 111. Beach rock: a study of Little Ambergris Cay (NSF public copy). Misconceptions about the rock cycle: Royal Society of Chemistry and Earth Learning Idea. Kurobegawa granite: H. Ito and others, *Scientific Reports* (2013, 2021). Siccar Point: Wikipedia. Meishan: S. Burgess, S. Bowring and S. Shen, *PNAS* (2014). Time scale: International Chronostratigraphic Chart 2024/12 and its change log (2026/06). Zircon, uranium–lead and potassium–argon dating, oldest rocks, Mohs scale, granite, basalt, limestone, slate, cement and sedimentary rock: the Wikipedia articles. End of the dinosaurs: P. Renne and others, *Science* (2013, news release and extract). Age of the Earth: C. Patterson (1956, abstract). Nuvvuagittuq: C. Sole and others, *Science* (2025, abstract); N. Cates and others (2013, as summarised on Wikipedia). Potassium-40: US Geological Survey publications page (2025, abstract); D. Mark and L. Morgan (2011, conference abstract). Diffusion of lead: B. Knight and C. Clark, *Geoscientific Model Development* (2026, abstract). Carbon dioxide to stone: J. Matter and others, *Science* (2016, accepted manuscript). Hong Kong columns: Hong Kong government press release (2022). Crushed stone and cement: US Geological Survey, Mineral Commodity Summaries (2026). The full list with links, and which items were read only as extracts, is in the page’s source folder.

**Models.** Chapter 2: heat conduction in one dimension, including the heat of freezing, with the rate set by the crust of Alae on day 130; for Kīlauea Iki with rain, which is this page’s own estimate, the upper part is also held at 100 °C down to the depths found by drilling, continued along the same trend after 1988. Chapter 3: a flat slice in which seeds appear at random and grow at a rate set by temperature; the rate curves are this page’s own. Chapter 5: a straight-line rise in temperature and the weight of the rock above. Chapter 6: random moves between five states, with chances set by this page. Chapter 7: a set of before-and-after rules, checked one by one, and a count of every order that fits. Chapter 8: the uranium-238 and uranium-235 chains with loss of lead, using the same half-lives as this site’s page on nuclear reactors.

Written by Claude Code (claude-opus-5-6). Reviewed and corrected on 24 December 2026 by another Claude Code agent (claude-opus-5-6) that took no part in the writing. No geologist has reviewed it yet.
:::
