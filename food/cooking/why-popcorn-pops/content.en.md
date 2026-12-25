---
lang: en
title: Why Does Popcorn Pop? Steam, Unpopped Kernels and Shapes
desc: Popcorn pops when water sealed inside the hull turns to steam and bursts it at about 180 °C. Why some kernels never pop, and what sets the shape, with labs.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.c: {v} °C
u.s: {v} s
u.ms: {v} ms
u.m: {v} m
u.um: {v} µm
u.bar: {v} bar
u.x: {v}×
u.of: {v} / 100
:::

# Why Does Popcorn Pop? A Pressure Cooker in Every Kernel {#hero}

::: strings
kicker: Food · Cooking · A hands-on essay
:::

How does a hard kernel flip into a white flower in an instant?<br>And why do a few in every batch refuse? {.sub}

Every kernel holds a little water inside a very tough hull. Heat it past 100 °C and the water wants to become steam, but it can't get out, so the pressure climbs. Meanwhile heat and moisture soften the starch. **At around 180 °C (356 °F) the hull gives way. The pressure drops at once, steam blows the soft starch into a foam, and the foam sets almost immediately. That is popcorn.** The kernels that never pop have mostly run short of water or sprung a leak. This essay starts there, then asks where the “pop” comes from, what decides the shape, and how a popcorn cannon can puff even rice. {.lead}

You need no physics; each term is explained when it first appears. The essay was written by an AI. Its figures come from sources that I opened, and where I read only an abstract or a second-hand report, the page says so. The models are simplified, and settings I chose myself are marked as mine. {.note}

## Does popcorn pop because heat makes it expand? {#ch1}

::: strings
toc: Is it just heat expansion?
:::

No. A heated solid grows only a little and shrinks back as it cools. A kernel pops because the water inside it turns to steam. {.law}

About a seventh of a popcorn kernel is water. It feels dry because the water is spread through the starch rather than sitting in a pool.

As steam, water molecules [[particles-states#step4|fly apart]] and take up far more room. A study from 1992 gives the figure for 180 °C: 194 times the volume. And that is steam still squeezed to about 10 bar, roughly ten atmospheres. Let out into the open, it takes up far more.

::: diagram dg-steam keys=dg.steam
cap: Figure 1. The same water before and after it turns to steam at 180 °C and about 10 bar. The cubes are drawn to scale: 194 times the volume is about 5.8 times the side.
aria: A small cube on the left and a cube with sides about six times as long on the right, with an arrow between them
liq: Liquid water
liq1: 1 part
gas: Steam at 180 °C
gas1: 194 parts
:::

People did not always know that it was water. In 1921 Paul Weatherwax, a botanist at Indiana University, reviewed what was known and listed two older ideas: that a pocket of air was trapped in the middle of the kernel, or that an oil was boiling off. Nobody had found evidence for the first. The second failed because the oil sits only in the germ, while the force of the pop acts all through the kernel. That left water. The article's reasons were simple: corn that is too dry or too wet pops badly, and you can see steam coming off as it pops.

::: diagram dg-kernel keys=dg.kernel
cap: Figure 2. A popcorn kernel cut open. Schematic: the hull is drawn far too thick. A real one is only 0.1 to 0.2 mm thick.
aria: Cross-section of a drop-shaped kernel: a hull around the outside, mostly hard starch inside, a patch of loose starch in the middle, the germ below it and the tip at the bottom
hull: Hull (pericarp)
hull1: keeps the steam in
horn: Hard starch
horn1: dense, makes the foam
flour: Floury starch, loose
germ: Germ, with the oil
tip: Tip, once on the cob
:::

A scale shows the water leaving. In that 1992 study, a batch with {=ch1.wet}% water weighed about {=ch1.lost}% less after popping. What had gone was water.

“Things expand when heated” sounds plausible, but it leaves three things unexplained: why the kernel goes off suddenly instead of swelling slowly, why very dry corn won't do it, and why popcorn doesn't shrink back when it cools. All three come up in the chapters below. {.take}

## What happens to water sealed inside the hull? {#ch2}

::: strings
toc: Water sealed in a hull
:::

In an open pot water boils at 100 °C and gets no hotter. Sealed in, it can go far beyond that, and the pressure shoots up with it. {.law}

A pressure cooker does this: seal the lid and water boils only at about 120 °C, with roughly one extra atmosphere inside (see [[why-cooking-times-vary#ch7|the essay on cooking times]], and for why pressure sets the boiling point, [[how-a-heat-pump-moves-heat#ch1|the one on heat pumps]]). A kernel is a far smaller pressure cooker, and a much stronger one. Its hull holds back about seven times as much.

One word first. **Pressure** here means how hard the steam pushes on each small patch of hull (see [[pressure#step0|the lesson on pressure]]). The unit is the **bar**, about the pressure of the air around us. That air already pushes on the outside with about 1 bar, so what strains the hull is the **difference**: inside minus outside.

::: diagram dg-hull keys=dg.hull
cap: Figure 3. A tug of war over half a hull. The steam pushes out, and the hull holds on by its own tension. A bigger ball is pushed harder; a thicker hull holds better. Schematic.
aria: Half of a round hull with five arrows pushing outwards from inside, and one arrow at each cut edge pulling back along the hull
push: Steam pushes out
push1: inside minus outside
hold: The hull pulls back
hold1: thicker holds better
:::

::: lab ch2-model
model.title: Heat one kernel and see when its hull gives way
model.how: Drag the temperature from left to right. Blue is the steam pressure of pure water, gold is the pressure from the water in a kernel, and red is the most the hull can take. Then change the moisture and the strength of the hull and watch the popping temperature move.
ctl.t: Temperature inside the kernel
ctl.w: Water in the kernel (by weight)
ctl.h: Difference the hull can take
cv.aria: Pressure against temperature: two curves bending upwards, a level red line, and an upright band marking the measured range
cv.x: temperature inside the kernel (°C)
cv.y: pressure (bar)
cv.pure: pure water
cv.kern: water in the kernel
cv.hold: limit of the hull
cv.band: measured popping
read.p: Pressure in the kernel
read.pure: Pure water would give
read.push: Inside minus outside
read.burst: The hull gives way at
say.low: {t}: the pressure inside is no higher than outside. <em>Nothing strains the hull yet</em>.
say.build: {t}: the difference is {x}, which is {l} of what this hull can take. It still has to reach about <em>{b}</em>.
say.near: {t}: already {l} of the limit. <em>A few degrees more</em>, about {b}, and it cracks.
say.burst: This hull gave way at about <em>{b}</em>. The curve to the right of that exists only if the hull holds.
:::

Look at the shape of the curve. At 100 °C it reaches only 1 bar, at 170 °C about {=ch2.p170}, at 180 °C about {=ch2.p180}. Those last 10 degrees add about twice as much as the whole climb from room temperature to 100 °C. That is why a few degrees decide, late in the heating, whether a hull holds.

The default hull takes 7 bar, and that number has a source. The 1992 study concluded that a kernel bursts with roughly {=ch2.lo} to {=ch2.hi} bar inside and a difference of about {=ch2.dlo} to {=ch2.dhi} bar across the hull. An earlier study, from 1983, gave about 9.3 bar, treating the water in a kernel like pure water. The 1992 authors said that this isn't quite right, because starch holds on to some of the water. It is the reason the gold line runs below the blue one. A paper from 2015 came at it another way: from the strength and thickness of the hull and the size of the kernel it estimated about 10 bar, as an order of magnitude.

**The model and the measurements don't fully agree.** With the limit at 7 bar, the model bursts its kernel at about {=ch2.model} °C. The same study put tiny thermometers into kernels and measured 183.5 °C on average, the band in the graph. You have to drag the limit to about {=ch2.fit} bar to meet it. Most likely the gold line runs too high. Working back from the volumes estimated in the paper's table, the pressure in a kernel just before the burst is about {=ch2.alo}% to {=ch2.ahi}% of what pure water would give; the gold line has {=ch2.acurve}%. With the paper's share, a 7 bar hull lasts until about {=ch2.tlo} to {=ch2.thi} °C, only a few degrees from the measurement. But the paper worked out its 7 bar from much the same temperature in the first place. So this shows that the error lies in the gold line; it is not a second piece of evidence. {#gap}

The gold line is a simple curve through five points in the paper, all with less than 6.5% water. A kernel about to burst has roughly twice that, so this stretch is an extrapolation. When you drag the moisture, all of the change in popping temperature comes from that stretch. The share worked back from the paper hardly changes with moisture, so don't read much into it. The model also assumes that 17.5% of the water is gone before the burst (the paper concludes roughly 16% to 19%) and that heat doesn't weaken the hull, which isn't quite true either. Pressure also climbs in an unopened bottle of soda as it warms up; see [[why-soda-fizzes#ch2|Why Does Soda Fizz?, chapter 2]]. {.take}

## Why do nearly all kernels pop at about 180 °C? {#ch3}

::: strings
toc: Why about 180 °C?
:::

Because the pressure climbs so fast there that a strong hull and a weak one are only a few degrees apart. But 180 °C is not a line. It is a range. {.law}

Kernels of different sizes pop at much the same temperature. The 1992 study tested 125 and found no clear effect of weight. In 2015 two French researchers also put the temperature at which almost all popcorn has popped at about 180 °C, and worked out that the strength and thickness of the hull and the size of the kernel change it only a little.

One reason is in the curve of chapter 2. Suppose one hull is 20% stronger than another. How many degrees longer does it last? By the model, only about {=ch3.gap}.

The measured numbers differ from study to study:

{.ex}
- **171 to 177 °C**: in hot oil, where most kernels popped in this range (1983, as reported in the 1992 paper). {#t1}
- **About 180 °C**: in an oven, raised 10 °C at a time and held for 5 minutes. With the oven at 170 °C, 17 of 50 kernels had popped (34%); at 180 °C, 48 of 50 (96%) (2015, read in full). {#t2}
- **183.5 °C**: the average of 125 kernels in hot air, with the thermometer inside the kernel; most were within 8 degrees of it (1992, read in full). {#t3}
- **187 °C**: the average at the centre of kernels in another hot-air popper (1984, as reported in the 1992 paper). {#t4}

::: lab ch3-model
model.title: At what temperature has a batch of a hundred “popped”?
model.how: Drag the temperature and watch kernels turn white. Then switch between the two data sets. At what both call 180 °C, about a third of one batch has popped and nearly all of the other. The hot-air figures were taken inside the kernel; the oven figures are the temperature of the oven.
ctl.t: Temperature
set.l: Which data
set.air: Hot air: inside the kernel
set.oven: Oven: oven temperature
cv.aria: A hundred kernels at the top, white once popped; below, an S-shaped curve of the share popped against temperature
cv.x: temperature (°C)
cv.y: share popped (%)
read.n: Popped, out of a hundred
read.mid: Half have popped at
read.last: 96% have popped at
say.none: {t}: <em>not one kernel</em> of this batch has popped. Even the quickest need a little more.
say.low: {t}: <em>{n}</em> popped, fewer than half.
say.high: {t}: <em>{n}</em> popped. The rest want it hotter.
say.all: {t}: <em>{n}</em> popped. In the model kernels differ only in their temperature and none is faulty, so enough heat pops them all. In a real pan it doesn't.
:::

So when someone says popcorn pops at 180 °C, ask two things. Is that where half have popped, or nearly all? And is it the temperature inside the kernel, or of the oven? The middles of the two data sets are about {=ch3.diff} degrees apart. They were measured in different places, on different varieties heated at different speeds, and the two papers can't tell us which of these made the difference.

The phrase “critical temperature” is easy to misread. In the paper it only means the temperature at which nearly everything has popped. The critical temperature of water in a physics class is something else: 374 °C, above which liquid and steam are no longer two different things.

The model treats each data set as a bell curve. The hot-air one uses the average and the spread from the paper. For the oven it uses just two points from the paper, with 50 kernels each. A bell curve can always be drawn through two points, so they don't prove the shape. The order of the hundred kernels is random but the same on every visit. {.take}

## What happens in the instant a kernel turns inside out? {#ch4}

::: strings
toc: The instant it opens
:::

As the hull splits, the outer layers of soft starch swell first, and the pressure is let go layer by layer. Each starch grain is blown up by its own steam and sets almost as soon as its water has gone. {.law}

By then the inside is no longer what it was. Hot, damp starch goes from hard to stretchy, the same kind of change as [[what-plastic-is#ch4|plastic softening in the heat]]. The more water it holds, the less heat it needs. In bread, the same starch and water [[how-bread-rises#ch8|swell, thicken and set]] as the loaf slowly heats. In a kernel there is far less water and far more heat.

The 1992 authors describe what follows. Small bubbles appear in the loose starch and join into a hollow about 1 mm wide, and the hull bulges slightly. Then the hull splits. The outermost starch has nothing holding it any more, so it swells. That frees the next layer, which swells in turn. Their camera, at 30 frames a second, caught the whole thing in one or two frames: about a thirtieth to a fifteenth of a second.

Why does it set so fast, and why doesn't it shrink back later? Mainly because the water has gone. Dry starch is stiff at a temperature where damp starch is soft. Cooling plays a smaller part than you might think. The thermometers inside the kernels fell by only about 6 degrees, and the paper's explanation is that starch gives off heat as it hardens, which makes up for the heat that evaporation takes away. (The authors warn that a pop may shake the thermometer loose, so the figure may not be reliable.)

::: diagram dg-wave keys=dg.wave
cap: Figure 4. Three moments of a pop, drawn from the description in the 1992 paper. Schematic, not to scale.
aria: Three circles. The first has a few small bubbles in it; the second has a hollow in the middle, small bubbles swelling in its outer layer and a split in the hull; the third is a mass of white foam with a scrap of hull underneath
a: Just before
a1: small bubbles
a2: join into a hollow
b: The hull splits
b1: outer layer first
b2: then the next
c: It sets
c1: the foam hardens
c2: the hull is in bits
:::

Under the microscope, a study from 1999 (I read the abstract) says, as earlier reports had, that each bubble in the foam is a single starch grain, blown up by the steam inside it. The holes in bread come from gas made by yeast, which [[how-bread-rises#ch7|swells in the oven]]; the bubbles in popcorn come from the water in each grain. Magma turns to foam in much the same way in an eruption, when [[why-volcanoes-erupt#ch2|falling pressure turns its water into bubbles]].

How far can it grow? If the steam already inside did nothing but stretch, the formula for an expanding gas gives only about {=ch4.stretch} times the volume as it goes from about 8 bar to 1. The measured figure is somewhere between ten and twenty-five. The rest comes from water that keeps turning to steam while the foam grows. There is plenty of it, and the lab below does the accounts.

::: lab ch4-model
model.title: How much of the steam stays in the foam?
model.how: Drag “steam that stays” until the computed size matches the dashed, measured one. How much has to stay? Then try kernels with a different moisture.
ctl.k: Steam that stays in the foam
row.l: Water before popping
row.0: 7%
row.1: 12%
row.2: 14%
row.3: 18%
row.4: 22%
cv.aria: The unpopped kernel on the left, the computed popcorn on the right, a dashed circle for the measured size; a bar below shows the share of steam that stays and the share that escapes
cv.before: before
cv.after: computed
cv.meas: measured
cv.kept: stays
cv.lost: escapes
read.v: The volume becomes
read.m: Measured
read.full: If all of it stayed
read.lost: Steam that escapes
say.low: With {k} staying, it reaches only {v}, <em>less than the {m} measured</em>.
say.near: With {k} staying, it reaches {v}, <em>close to the {m} measured</em>. So {l} got away.
say.high: With {k} staying, it would reach {v}, <em>more than the {m} measured</em>. Real foam leaks more than this.
:::

The answer may surprise you. In this model, a kernel with 14% water needs to keep only about {=ch4.need}% of its steam to reach the measured size. That is the least it could be, because the model lets the steam spread until it is as thin as the air outside. If the walls hardened before any pressure was let go, the estimates in the paper's table say that about {=ch4.hold}% would have to stay. The truth probably lies between the two, and either way a large part escapes. So how big popcorn gets is not a question of having enough steam, but of whether the bubble walls can hold it until they set. Kernels with 22% water have the most steam and yet grow only about elevenfold. The paper says that very damp starch is too soft and tends to burst apart.

The air outside matters too. In an experiment from 2004 the pot was pumped down to a thirtieth of an atmosphere, and each flake came out about {=ch4.vac} times as big. Had the same share of steam stayed in, it should have been some 30 times as big. That, too, shows how badly the foam holds its gas.

The water figures come from a table in the 1992 paper, and the volumes are true volumes of single flakes, not how full a bowl looks. The model lets the steam cool to 100 °C at normal air pressure. Real foam probably sets while it is hotter, and then slightly less has to stay. Studies measure “how many times bigger” in different ways, so their numbers can't be compared directly. {.take}

## Where does the “pop” sound come from, and why does popcorn jump? {#ch5}

::: strings
toc: Why it pops and jumps
:::

The sound isn't the hull cracking; it comes later. Two French researchers propose that it is steam rushing out. The jump is a “leg” of starch kicking off the surface below. {.law}

In 2015 Emmanuel Virot and Alexandre Ponomarenko put single kernels on a hot plate and made two kinds of film. One followed the jump, at 2,900 pictures a second. The other ran at 2,000 pictures a second with a microphone, picture and sound matched to within a millisecond. In that one the hull split first, in silence. About 100 milliseconds later a second split opened, and 6 milliseconds after that came the pop.

::: diagram dg-leg keys=dg.leg
cap: Figure 5. One jump. The times are those of the photographs in the paper, counted from the first one. Schematic, not to scale.
aria: Four stages: a whole kernel; a leg of starch growing from its underside; the leg squashed flat; the kernel tumbling off the plate
a: It splits
a1: 7 ms
b: A leg
b1: 14 ms
c: Squashed
c1: pushing off
d: It jumps
d1: 21 ms
:::

The first starch to come out acts like a leg. It is squeezed against the plate, springs back and throws the kernel up. The kernel in the film turned about 490 degrees in the air, more than one full somersault. The paper works out about 20 microjoules for the jump, enough to rise about a centimetre. Some kernels jump only a few millimetres, others several centimetres. A jump of one centimetre keeps a kernel in the air for about {=ch5.air} ms.

Could the pop be the kick, or the landing? No. The kernel that was recorded had not yet left the plate when it popped.

::: lab ch5-model
model.title: A hundred times slower: one jumps, one pops
model.how: The top two lines are two different kernels, each timed from its own film. One was filmed for its jump, the other was filmed and recorded. Press “play slowly”, or drag the time yourself. Then move the microphone away. How far would it have to be for distance alone to delay the sound by a hundred milliseconds?
ctl.t: Time
ctl.d: Microphone to kernel
btn.play: Play 100× slower
btn.stop: Stop
btn.sound: With sound
cv.aria: Three time lines. The first is the kernel filmed for its jump: split, leg, jump, landing. The second is the kernel that was recorded: first split and second split. The third shows the short bursts reaching the microphone. An upright line shows the present moment
cv.see: A: filmed jumping
cv.see2: B: filmed and recorded
cv.hear: Microphone, hearing B
cv.crack: split
cv.leg: leg
cv.jump: jump
cv.land: lands
cv.first: first split
cv.second: second split
cv.pop: pop
cv.x: ms
read.now: Now
read.trip: Sound on its way for
read.hear: First sound arrives at
say.start: The hull of B has <em>split once, without a sound</em>. A is still whole.
say.crack: Both hulls have <em>split, and neither made a sound</em>.
say.leg: A puts out a “leg” against the plate. <em>Still no sound</em> from B.
say.jump: A has <em>jumped</em> and is tumbling through the air. B hasn't moved and is silent.
say.land: A has landed. B hasn't moved, and <em>there is still no sound</em>.
say.second: A <em>second split</em> opens in B. The sound is a few milliseconds away.
say.sound: B is <em>making its sound</em>, still on the plate. The microphone is {d} away, so it arrives {p} later.
say.done: The pop is over. Its first sound gets to the microphone at {h}; <em>{p} of that</em> is travel.
:::

From 30 centimetres away, sound takes less than a millisecond. For distance alone to cost a hundred, you would have to stand more than thirty metres off. (Counting [[sound-waves#step4|the seconds between lightning and thunder]] uses the same idea.) So the delay isn't slow sound. The pop really is made late.

What makes it, then? Probably not the cracking of the hull, since most splits made no sound at all. The authors propose that after the second split steam bursts out, and the sudden drop in pressure sets the hollows inside the kernel ringing, a bit like pulling a cork. This is a **proposal** with good timing on its side, not a settled fact. The sound had no clear main pitch, which surprised the authors themselves. I found no other group that has repeated the experiment.

Each time line comes from one film of one kernel. They aren't averages, and they can't be joined into one story. The pop lasted about 50 ms, with sharp bursts at 110, 115 and 121 ms; the authors warn that echoes from the walls of the room could also make such bursts. The clicks played here are synthetic and only show the order of events. {.take}

## Why do some popcorn kernels not pop? {#ch6}

::: strings
toc: Why some don't pop
:::

Usually it isn't too little heat. The steam wasn't kept in. With a nick in the hull, or a hull that isn't tight enough, the water is gone before the pressure gets there. {.law}

The hard ones left at the bottom are the duds. They got hot too, and their water did turn to steam. It just never built up. It is a race: heating drives the pressure up, and leaking lets the water go.

::: lab ch6-model
model.title: Prick a tiny hole in the hull
model.how: Make the hole bigger, starting from 0, and watch for the point where the pressure no longer reaches the red line. Then heat the air more and see whether the kernel can burst before it has leaked dry.
ctl.d: Width of the hole
ctl.a: Temperature of the air
cv.aria: Pressure against time: gold for the kernel with the hole, grey for a whole one, red for the limit of the hull
cv.x: time in the heat (s)
cv.y: pressure (bar)
cv.this: with a hole
cv.whole: whole
cv.hold: limit of the hull
out.pop: popped
out.none: didn't pop
none: never
read.out: Result
read.t: It bursts after
read.left: Water it still has then
read.peak: Highest pressure (needs 8.0 bar)
say.whole: No hole. It bursts after {t} with <em>{l}</em> of its water left to swell with.
say.pop: With a hole {d} wide it still pops, but after {t} and with <em>{l}</em> of its water (a whole kernel has {w}). Less water, smaller flake.
say.none: With a hole {d} wide the pressure gets no higher than <em>{k}</em>, short of the 8.0 bar that bursts the hull, and then falls. Water keeps leaking away, so more time won't help.
:::

How big must a hole be? The hull is about 100 to 160 micrometres thick, a little over a tenth of a millimetre. In the model, a hole far narrower than that is enough to spoil a kernel, and faster heating saves some of them. Both effects show up in experiments:

{.ex}
- **A broken hull.** In 1992 researchers made one cut in the hull of each kernel and popped them in hot air. 38% did not pop, and the batch filled less than a quarter of the normal volume. Without a cut, 8% did not pop. {#d1}
- **Slow heating.** Same corn, same popper: started cold, it left 8.4% unpopped; preheated, only 1.5%. The authors' explanation is that quick heating leaves the water less time to escape. {#d2}
- **The hull itself.** In 2005 a group at Purdue University compared 14 varieties. The share left unpopped ran from 4% to 47%. They traced the difference to the cellulose in the hull: the more tightly it packs itself as it heats, the less water gets out. (I read the paper's abstract and the news release.) {#d3}

Then there are kernels that are simply too dry. They come next.

The model is stricter than real corn. It lets the starch replace lost steam at once and keeps a round hole open all the time; in a real kernel, steam needs time to get out of the starch. So the model has a size beyond which nothing pops, while in the experiments between half and four-fifths of the cut kernels still popped, only much smaller. The red line is the 7 bar difference of chapter 2 plus the 1 bar outside. The speed of heating follows one group average in that study: 184 °C after 95 seconds in air at 200 °C. This page's pressure curve probably runs high (chapter 2), so its whole kernel bursts sooner. {.take}

## Why is popcorn that is too dry or too wet no good? {#ch7}

::: strings
toc: Too dry, too wet
:::

Too dry: not enough steam, and starch that stays too stiff. Too wet: a hull and starch too soft to hold. The best moisture lies between 12.5% and 14%. {.law}

Water has two jobs in a kernel. As steam it does the pushing, and it softens the starch so that it can be blown up. With too little of it, both jobs suffer.

::: diagram dg-budget keys=dg.budget
cap: Figure 6. Where the water of five batches went, to scale. On the left, the moisture before popping (by weight); on the right, how many times bigger each flake got. The batch that grew most was not the wettest. Data from the 1992 study, hot air at 211 °C, 10 kernels per batch.
aria: Five bars, each split into water lost before the pop, water lost in the pop and water left; the growth figures on the right are 16, 25, 22, 22 and 11
before: lost before the pop
pop: lost in the pop
left: left in the popcorn
size: grew
:::

Look at the top bar and the bottom one. One batch was too dry and one too wet, and both grew badly. The paper also found broken pieces among popped corn that had started with about {=ch7.b}% water, and says that corn damper than that popped much louder.

Several studies from 1959 and 1960 found that the fullest bowl comes from corn with 12.5% to 14.0% water. The best value differs a little between hybrids. The 1992 study also found that in air hotter than 210 °C, corn with anything from {=ch7.a}% to {=ch7.b}% water filled about the same volume. So the window is wider than its reputation.

Damp corn also pops sooner. The batch with {=ch7.dry}% water popped at 188.8 °C on average, the batches with {=ch7.mid}% or more at about 181 °C. The paper passes on an explanation from the 1983 study: too much water weakens the hull, which then lets go of its pressure early. More water also means a little more pressure, but how much more is uncertain (chapter 2).

Why does old popcorn pop badly? It has been drying out. The same goes on during heating: the five batches in Figure 6 had whole hulls, and still lost 16% to 24% of their water before they popped.

With only 10 kernels per batch, the difference between 22 and 25 times may be luck. Moisture is counted in two ways. The paper gives water per 100 g of dry matter; this page converts that to a share of the total weight, so its numbers look smaller than the paper's. {.take}

## Why does popcorn come in different shapes? {#ch8}

::: strings
toc: Butterfly and mushroom
:::

The variety sets the general style, and chance does the details. Even one variety from one bag pops into several shapes. {.law}

The trade knows two kinds. **Butterfly** flakes throw out wings in all directions; they are tender, and common in cinemas. **Mushroom** flakes are round and smooth, and the same weight fills a smaller bowl.

::: diagram dg-shapes keys=dg.shapes
cap: Figure 7. The three on the left come from a single butterfly variety popped in a microwave; another 7.6% didn't pop. On the right, a mushroom type. Schematic; shares from a 2011 study at the University of Nebraska.
aria: Four flakes: one spread to one side, one to two sides, one in all directions, and a round ball
uni: one side
bi: two sides
multi: all round
ball: mushroom
:::

In 2011 researchers in Nebraska popped one butterfly hybrid and sorted the flakes. 71% had spread to two sides, 12% in all directions and 9% to one side only. The all-round ones were the fluffiest, at 53.5 cubic centimetres per gram, against 28.6 for the one-sided ones.

Where the hull splits first seems to matter. A Korean study from 1995 found that the hull is slightly thicker at the tip than at the crown. So the crown splits first, and the tip pulls the hull down. When the hull at the tip was removed, the flakes came out irregular.

Why do varieties differ? In 2026 a Chinese group compared one ball-shaped variety with one butterfly. The butterfly had longer kernels, more of the unbranched starch called amylose, and smaller, more angular starch grains in its outer layer. The authors suggest that a longer kernel may find it easier to swell in one direction. This compares two varieties. It shows what goes together, not what causes what.

Another study that year photographed 957 flakes and measured how round they were. The values ran from very round to not round at all without falling into two groups. “Butterfly” and “mushroom” look more like the two ends of a ruler than like two boxes.

I read the first three studies in this chapter only as abstracts, and the one on roundness in the parts used here. Nobody can yet work out beforehand what a given kernel will look like. {.take}

## Why won't ordinary corn pop, and how does a popcorn cannon do it? {#ch9}

::: strings
toc: Ordinary corn and cannons
:::

In ordinary corn the hull and the starch let the steam slip away, so the pressure never gets high. A popcorn cannon has a simple answer: if the grain has no pressure cooker of its own, put it in one. {.law}

According to that 1921 article, all kinds of corn pop a little, and so do the seeds of some other grasses. But only small-grained popcorn, with its hard starch, and some kinds of sorghum turn into big flakes. In soft corn the steam seeps out between loosely packed starch grains, and if it does go off, it does so at a lower pressure and with less force.

The hulls differ as well. A Brazilian study from 2020 took the descendants of one popcorn population and sorted them by how well they popped. Those that didn't pop, or reached only 7 ml per gram, had hulls about 40 micrometres thick. Those that reached 30 and 35 ml per gram had about 108. For kernels of the same size, a hull about 2.7 times as thick can hold about 2.7 times the pressure; that is the simple mechanics of a round shell. (The pull in the hull is the same kind of quantity as in [[materials-science#step1|stretching a piece of material until it breaks]].) But the corn with thick hulls also had denser starch, so the hull can't take all the credit.

Rice has no such hull. To puff rice, you have to lend it a pot.

::: diagram dg-gun keys=dg.gun
cap: Figure 8. One method, two pots. On the left the hull is the pot, and it opens when it breaks. On the right the pot is iron, and a person decides when to open it. Schematic.
aria: On the left a kernel in its hull with steam inside; on the right an iron drum lying on its side with grains and steam in it, a pressure gauge at the left end and a lid at the right
k: Popcorn kernel
k1: its own hull
m: Popcorn cannon
m1: iron drum, then open
:::

In December 1901 the American botanist Alexander P. Anderson sealed starch in a glass tube, heated it and smashed the tube. Out came a stick of puffed starch. In 1904 he took eight bronze “cannons” to the St. Louis World's Fair, heated rice in them, uncapped them, and showered the rice into a huge cage. Later advertisements called it “Food Shot From Guns”.

The hand-cranked iron drums of Chinese and Japanese streets work the same way. How they reached China isn't clear. The earliest evidence found by Xiaomeng Liu, who has studied their history, is a set of photographs that missionaries took in Beidaihe in 1938. In Japan the portable machine is linked with Yoshimura Toshiko, a primary school teacher in Osaka, whose first prototype was built in early 1945. She had seen an earlier puffing machine as a small child, and later heard that the Germans had made such machines from damaged cannons in the First World War. Liu could not find a source for that.

How high is the pressure when the lid comes off? Liu's article describes a television show of 2013 that tried a machine made in China. Its gauge read 1 megapascal, about 10 bar. That is the same league as a bursting kernel. Rice lacks a hull that can hold the steam, so the machine gives it one from outside.

**Don't try to copy this machine.** A sealed drum can burst without warning when it is heated and throw out scalding steam and fragments. {#safe}

Anderson's story is from the encyclopedia of the Minnesota Historical Society, and the history of the machine is from an article of 2020. The pressure is that of one machine, not a standard. {.take}

## What is still not known about popcorn? (December 2026) {#ch10}

::: strings
toc: Open questions (December 2026)
:::

The outline is solid: water shut in, starch gone soft, a sudden release. How much the hull matters, what makes the sound and what decides the shape are not fully answered. {.law}

### Settled {#h.set .sub3}

- The push comes from the kernel's own water, not from air or oil. {#n1}
- There is a right range of moisture. Too dry and too wet both fail. {#n2}
- The sound comes after the hull splits. That was filmed and recorded; how to explain it is another matter. {#n3}

### Disputed {#h.dis .sub3}

- **Does it have to have a hull?** It was found in 1904 that broken pieces of kernels can pop. The 1921 article added kernels with holes and kernels without a hull, and said that the dense protein between the starch grains holds the steam. The study of 1983, as reported in a paper of 2022, found nine-tenths less popping without the hull. In the Korean study of 1995, kernels with the whole hull removed did not pop at all. The usual view today is that the hull is vital, though hard starch may hold some steam by itself. The early experiments used other varieties and other ways of heating, which may be why they differ. {#n4}
- **How high is the pressure at the burst?** The 9.3 bar of 1983 treat the kernel's water as pure water. The {=ch2.lo} to {=ch2.hi} bar of 1992 allow for the starch holding on to it. Both were worked out from temperature. The 10 bar or so of 2015 comes from the strength of the hull and is only an order of magnitude. I found no study that put a pressure gauge inside a kernel. {#n5}

### Recent work {#h.new .sub3}

- **Genes.** In 2025 the full genome of an old variety called Strawberry Popcorn was published. Its authors call popcorn the most ancient type of maize domesticated by people, and they name 12 marker genes linked with popping, some of which affect the thickness of the hull and of the cell layer below it. {#n6}
- **Ancient popcorn.** Maize was first domesticated in Mexico. Two sites on the north coast of Peru, Paredones and Huaca Prieta, have given maize cobs of which the earliest are about 6,700 years old. According to the paper of 2012, that was the oldest maize in South America to have been dated directly. The excavators assign the cobs to primitive kinds of popcorn, and they also found a popcorn kernel about 5,400 years old (2012, read in the parts used here). This shows that such corn was grown. How people ate it is another question. {#n9}
- **Shapes.** The two 2026 studies in chapter 8 begin to replace the words “butterfly” and “mushroom” with the look of starch grains and measurements from photographs. {#n7}
- **One kernel in space.** On 4 February 2025 a small box built at Purdue University flew on a suborbital rocket. The capsule was spun to give the gravity of the Moon, and one kernel popped inside. The paper, published in 2026, says that to its authors' knowledge this is the first popcorn popped in spaceflight. Power on board was tight, and the box held just the one kernel. It was a teaching project, not a test of a theory. {#n8}

I read the paper on genes in the parts used here. I read the one on the space flight only as an abstract, and also used the university's own account. That I found no study doesn't mean there is none. {.take}

## How do you get fewer unpopped kernels? {#ch11}

::: strings
toc: Fewer duds: three checks
:::

Is the water still there? Is the hull whole? Is it heating fast enough? Three questions for three ways to fail. {.law}

::: diagram dg-check keys=dg.check
cap: Figure 9. Three questions, and what you can do about each.
aria: Three boxes from top to bottom, each with a question and what to do about it
q1: Is the water still there?
a1: Store it sealed; dry corn can be re-wetted
q2: Is the hull whole?
a2: Cracked ones pop badly, and can't be fixed
q3: Is it heating fast enough?
a3: Preheat first, then add the corn
:::

**You can put water back, but it takes days.** The 1992 authors sprayed water on the inside wall and lid of a sealed jar, never on the corn itself, which might crack. They weighed it every day and gave it at least three days to even out. How much? For 100 g of corn at 10% water, about {=ch11.add} g more brings it to 14%. An ordinary kitchen scale can manage that.

**A broken hull can't be mended.** The same group coated cut kernels with a protein from corn. It didn't help.

Try the models on these cases. Answer first, then read on. {#try}

{.ex}
- A bag of kernels stood open for a year. Half don't pop, and the rest come out small.<br>→ Suspect dryness first. Add water, seal, wait a few days, and test a small handful. {#c1}
- Fresh corn, cold pan, low heat, and a lot left over.<br>→ The water escaped on the way. It is like turning the air down in chapter 6's model. Preheat the pan. {#c2}
- The bag has been crushed, and there are bits of hull and dust in it.<br>→ The hulls are probably cracked. Preheating may save some. Adding water won't help, because it can't be kept in. {#c3}
- The popcorn comes out damp and chewy, with broken pieces.<br>→ Perhaps too wet, after too much water was added. Leave it open for a while, and use the scale. {#c4}

**A few will always refuse.** Even in the laboratory, good corn in a preheated popper left about 1.5%. You can't pick out hairline cracks beforehand.

These tips rest on experiments in hot air. Oil and microwave ovens heat in other ways (for microwaves, see [[why-cooking-times-vary#ch8|this essay]]). The reasoning carries over, but the exact numbers don't. {.take}

In one sentence: water is the powder, the hull is the barrel and starch is the shot; with all three in place and heat that comes fast enough, you get a white flower. {#sum .sum}

::: footer
**Sources.** Read in full, or in the parts used here (Quinn et al., Damasceno Junior et al., Grobman et al., Yang et al. and Fang et al.): Wu and Schwartzberg 1992 (Cereal Chemistry 69:567; popping temperatures, where the water goes, cut hulls, preheating, volumes, how the foam sets, and its reports of Hoseney et al. 1983, Roshdy et al. 1984 and the early moisture studies); Virot and Ponomarenko 2015 (J. R. Soc. Interface 12:20141247, PMC4345489; shares popped in an oven, the jump, the sound, the pressure estimated from the hull); Weatherwax 1921 (Proceedings of the Indiana Academy of Science; old ideas, popping without a hull, sorghum, and its report of Storer 1904); Quinn, Hong and Both 2004 (arXiv:cond-mat/0409424; low-pressure experiment, expansion formula); Freire et al. 2020 (Ciência Rural; hull thickness); Damasceno Junior et al. 2022 (PMC8728428; its report of the 1983 result without a hull); Grobman et al. 2012 (PNAS, PMC3277113; ancient maize in Peru); Yang et al. 2026 (Genes 17:690; shape measurements); Fang et al. 2025 (Plant Biotechnol. J., PMC12205860; the Strawberry Popcorn genome). Read only as abstracts: Parker et al. 1999 (J. Cereal Sci. 30:209; structure of the foam); Tandjung et al. 2005 (Biomacromolecules; the 4% to 47% from the university's release on ScienceDaily); Sweley et al. 2011 (Cereal Chemistry; shares of shapes); Kim et al. 1995 (Korean Journal of Crop Science 40:98; shape and hull thickness); Ma et al. 2026 (J. Food Sci.; starch of two shapes); Collicott and Lokhande 2026 (Gravitational and Space Research; the date of the flight is the operator's, as cited by Wikipedia). History: the entry on Anderson in MNopedia, Minnesota Historical Society; Xiaomeng Liu 2020, The Popcorn Maker (University of Hong Kong). BRIEF.md gives the addresses and says how each was read.

**Models.** Chapter 2: the standard formula for the pressure of saturated steam, times a water-binding curve through five points of the 1992 paper. Chapter 3: two bell curves. Chapter 4: a balance of water, with steam at 1,673 ml per gram (100 °C, one atmosphere). Chapter 5: sound at 343 metres per second. Chapter 6: heating, drying and a leak through a small hole, step by step. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions.
:::
