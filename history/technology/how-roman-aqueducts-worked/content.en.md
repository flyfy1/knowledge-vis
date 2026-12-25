---
lang: en
title: How Did Roman Aqueducts Work? · A hands-on essay
desc: How did Roman aqueducts move water 50 km without a pump? By a slope too small to see, mostly underground. Arches, siphons, limescale and lead pipes explained.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.m: {v} m
u.cm: {v} cm
u.mm: {v} mm
u.km: {v} km
u.cmkm: {v} cm per km
u.day: {v} m³ a day
u.bar: {v} bar
u.t: {v} t
u.yr: {v} years
u.ms: {v} m/s
u.pct: {v}%
:::

# How Did Roman Aqueducts Work? {#hero}

::: strings
kicker: History · Technology · A hands-on essay
:::

The spring is fifty kilometres away, there are valleys between, and nobody has a pump running.<br>How does the water walk into town? {.sub}

**The spring lies higher than the city, so the channel goes gently downhill all the way and the water's own weight moves it.** The hard part is that the slope is too small to see. On one stretch of the aqueduct to Nîmes, in France, the channel drops only 7 mm in every 100 m. Make it steeper and you soon run out of height; make it flatter and the water barely moves. The tall arches on the postcards are a small part of the route. Most of an aqueduct was a stone channel buried in the ground. Where a valley was too deep, the Romans sometimes used closed pipes instead, and let the water go down and come up again. {.lead}

This essay was written by an AI. Four marks show where a claim comes from: <span class="tag ob">Ancient text</span> means the Romans wrote it, and I read it in translation; <span class="tag me">Measured</span> means it was measured on ruins, limescale or teeth; <span class="tag th">Estimate</span> means a formula or a model; <span class="tag as">Second-hand</span> means I read only an abstract, a news release or somebody else's account. The settings in the models are this page's own and only show how things work. Chapter 9 is about lead. It is history, not health advice, and no doctor has checked it. {.note}

## How can water travel dozens of kilometres without a pump? {#ch1}

::: strings
toc: Downhill all the way
:::

Set every stretch of the channel a little lower than the one before, and the water gets to the end by itself. {.law}

Look at the gutter under a roof when it rains. It seems level, but it tips slightly towards the downpipe, and all the water heads that way. A Roman aqueduct is a gutter dozens of kilometres long, with a lid on.

Take Nîmes, in the south of France. Its water came from springs near Uzès, along a channel built in about AD 50 and some 50 km long. In a straight line the distance is only about half that, but there are hills in between, so the channel winds round them. A paper of 2020 estimates that the water took 28 to 32 hours to get from spring to city <span class="tag th">Estimate</span>.

::: diagram dg-route keys=dg.route
cap: Figure 1. The parts of an aqueduct. The blue line is the way the water goes, and it falls from beginning to end. The heights are greatly exaggerated: drawn to scale, the line would look flat.
aria: A side view. From a spring on the left a blue line runs through a hill, over a valley on arches, and into a tank in the city on the right, from which pipes lead away.
a: spring
b: tunnel through a hill
c: arches
d: dividing tank
e: pipes into town
f: always downhill
:::

At the edge of the city the water ran into a dividing tank, and from there through pipes to public basins, baths, fountains and a few private houses. Nobody turned it off at night. It ran on, and what nobody used spilled over. Frontinus, who was in charge of Rome's water and wrote a book about it in about AD 100, quotes an emperor's order: some overflow is needed, for the health of the city and to flush the sewers <span class="tag ob">Ancient text</span>.

The Romans did know about pumps. Vitruvius has a whole chapter on a bronze one with two cylinders. But somebody has to work a pump all the time. To keep a city supplied day and night, a slope needs no hands at all. Today's tap water mostly does get a push from pumps; see [[how-tap-water-reaches-you|how tap water gets to your home]].

Don't picture the channel as a water pipe. The water doesn't fill it, and there is air above the surface, so here it can only go down. That the Romans "made water run uphill" in their channels is a myth. There was something else that really could make water climb, and it comes in chapter 6. {.take}

## How steep is just steep enough? {#ch2}

::: strings
toc: A dozen metres for fifty kilometres
:::

The land decides how many metres there are to fall, so if one stretch spends more, another has to be flatter. {.law}

Go on a trip with a fixed sum of money, and two nights in a grand hotel mean bread for the rest of the week. An aqueduct's money is height. The spring is so many metres above the city, and that is all there is to spend. How much is spent per kilometre is called the **hydraulic gradient**.

How much did Nîmes have? Books often say 17 m, which over 50 km is 34 cm per kilometre, or about 1 in 3,000. But a booklet for teachers from the Pont du Gard site has other figures: the start at 71.25 m above sea level, the end at 58.95 m, a total fall of 12.27 m and an average of 24.8 cm per kilometre <span class="tag me">Measured</span>. The two accounts are almost 5 m apart. The booklet adds that nobody knows exactly where the channel began.

What matters more is that the slope isn't even. The paper of 2020 divides the route into four:

::: diagram dg-fall keys=dg.fall
cap: Figure 2. The slope of four stretches of the Nîmes aqueduct, from Ortloff's paper of 2020. The lengths are approximate; I read them off his drawing. (His text puts the bridge further on, about halfway.) The numbers on top are centimetres of fall per kilometre. Heights are exaggerated about 1,400 times. The four slopes are rounded, and they add up to about 13.6 m, not to his 17 m.
aria: A line in four parts running from top left to bottom right. The first part is steepest, 67 cm per kilometre; the second is almost level, 7 cm; the third 17 cm; the fourth 3 cm. The Pont du Gard is marked at the end of the first part.
unit: top: cm of fall per km
bridge: Pont du Gard
:::

Why steep first and flat afterwards? The paper's explanation is that coming down early let the bridge be 6 m lower <span class="tag th">Estimate</span>. The rest of the route paid for that. After the bridge comes a stretch that falls only 7 mm in 100 m, about the thickness of a pencil.

Now you hold the budget.

::: lab ch2-model
model.title: Share the fall between four stretches
model.how: The channel is 50 km long, in stretches of 15, 10, 15 and 10 km, with a valley at the end of the first. You set three of them, and the last gets what is left. The land is invented. The channel is taken as smooth and 1.2 m wide, with water 1 m deep at most.
ctl.total: Total fall
opt.old: 17 m (older figure)
opt.new: 12.3 m (site booklet)
ctl.a: First stretch falls
ctl.b: Second falls
ctl.c: Third falls
cv.aria: A side view: lines in four colours fall from the spring at top left to the city on the right, and cross a bridged valley at the end of the first stretch
cv.spring: spring
cv.city: city
cv.valley: bridge
read.rest: Left for the last stretch
read.bridge: Height of the bridge
read.flat: Flattest stretch
read.cap: What the flattest stretch can carry
none: nothing
say.over: The first three stretches have overspent. <em>The last one would have to climb {o}</em>, and water won't do that.
say.stop: One stretch has no slope at all, and <em>the water stops there</em>. In this model, no slope means no flow.
say.thin: It arrives, but the flattest stretch has only {s}, so <em>the whole aqueduct can carry just {q}</em>. Steeper stretches elsewhere don't help.
say.ok: It arrives. The bridge is {b} high. The flattest stretch has {s}, and <em>that one sets the limit for the whole route: about {q}</em>.
:::

Let the first stretch fall 10 m, and watch the bridge and the flow. The bridge gets lower, the rest gets flatter, and less water can pass. Then change the total to 12.3 m: the same spending may suddenly be too much.

So what was the standard slope? Vitruvius gives a figure, but it depends on which translation you open. Morgan's, of 1914, has at least a quarter of an inch in every hundred feet, which is 1 in 4,800. Gwilt's, of 1826, has at least half a foot, which is 1 in 200 <span class="tag ob">Ancient text</span>. One is 24 times the other. Nobody should quote a single translation as "the Roman rule". Real aqueducts commonly fell 1 to 3 m per kilometre, and Nîmes is unusually flat. {.take}

## How do you measure so small a slope without a laser? {#ch3}

::: strings
toc: Finding level with a table
:::

Water and a plumb line can find a slope the eye can't, and the thing to fear isn't a rough reading but one that always leans the same way. {.law}

Your phone has a level in it, and a builder has a tube with a bubble. Both work because gravity knows which way is down. The tool Vitruvius recommends is called a chorobates, a narrow table about 20 feet (6 m) long. Plumb lines hang by its legs, and when they line up with marks the top is level. If the wind swings the lines, you look at a groove of water in the top instead: when the water touches the rim equally at both ends, the table is level <span class="tag ob">Ancient text</span>. He even mentions that a water surface is really curved, because the earth is a sphere, but doesn't think that this spoils the method.

::: diagram dg-level keys=dg.level
cap: Figure 3. The levelling table as Vitruvius describes it. I found no surviving example; the details are mine, and it isn't to scale.
aria: A long table with a leg at each end, a plumb line hanging beside each leg, and a shallow groove of water in the middle of the top.
len: about 6 m
groove: groove of water
plumb: plumb line
ground: ground
:::

Whether whole aqueducts were really levelled with such a table isn't certain. Vitruvius himself names two other instruments, the water level and the dioptra, a sighting rod on a stand. He calls them deceptive and prefers the table.

With a 6 m table, one kilometre takes more than a hundred and sixty set-ups. Small careless errors go up one time and down the next, and partly cancel; you can see that in [[how-the-pyramids-were-built#ch8|the levelling model for the pyramids]]. The nasty kind is different. The marks for the plumb lines were cut a hair off, and every single reading leans the same way.

Try it with numbers. Say that each set-up is out by about half a millimetre. If the errors fall either way by chance, they come to only 6 or 7 mm after a kilometre. If all of them lean one way, they come to more than 80 mm. The flat stretch at Nîmes falls only 70 mm in that distance.

::: lab ch3-model
model.title: A table that always leans one way
model.how: The table is moved along end to end. Each time it reads slightly too high, and the trench is dug slightly too shallow. You choose how much it leans. With "turn it round" ticked, every second set-up has the table turned end for end.
ctl.s: Slope you want (cm per km)
ctl.e: Lean of each set-up
ctl.km: Distance
ctl.turn: Turn it round each time
cv.aria: A dashed line is truly level, a blue line is the slope wanted and a red line the slope that was dug; below are a few small tilted tables
lg.level: dashed: truly level
lg.want: slope wanted
lg.got: slope dug
read.sets: Set-ups
read.want: Should fall
read.off: Error added up
read.got: Really falls
up: rises {v}
say.true: The table doesn't lean at all, and the trench is what you wanted. No real table is like that.
say.turn: One reading is too high and the next too low, so <em>the errors cancel in pairs</em>. In the end only {o} is left.
say.flat: The error is almost as big as the slope, and <em>the trench is nearly level</em>. The water doesn't know which way to go.
say.back: The diggers think they are going down, but <em>the far end is {g} higher than the start</em>. The water would run back.
say.less: It should fall {w}, and it really falls {g}. <em>The error has eaten {p}% of the slope.</em>
:::

Make the distance longer. The share that the error eats stays the same, so a lean doesn't get better by going on for a few more kilometres. Now choose 100 cm per kilometre: the same lean hardly matters. The smaller the slope, the less of it you can afford to lose.

Turning the instrument round is everyday practice for surveyors now. I found no direct record that the Romans did it. The model has only this one kind of error; real surveys also have misread marks and legs that sink into the ground. {.take}

### What if the tunnel goes astray? {#x3 .sub3}

Béjaïa in Algeria was called Saldae in Roman times. A stone pillar there tells the story of an engineer, Nonius Datus, in his own words. In about AD 137 he made the plans and went home. Some fifteen years later the local governor's office wrote to ask him back. A tunnel of over 400 m was being dug from both ends, each team had drifted to its own right, and they had missed each other inside the mountain. On the way there he was attacked by robbers and got away wounded and without his clothes. On the site he found the workers in despair over the tunnel and ready to give up. He set the line again, and the water did flow in the end <span class="tag as">Second-hand</span>.

In the account I read, the engineer has a name, and the people who dug are just "workers". That is almost always how it is. Hubert Chanson, a hydraulic engineer, writes that the army often did the building. For Nîmes, says the site's booklet, no ancient text mentions the project at all; the thousand people and three to five years given for the Pont du Gard are a modern estimate. {#dig .take}

## Why is most of an aqueduct underground? {#ch4}

::: strings
toc: The buried majority
:::

Dig a trench just below the surface, line it, cover it over: that is the least work, and it lasts longest. {.law}

If you want a water pipe across your garden, you will probably dig a shallow trench and bury it. You won't build it a bridge. The Romans thought the same.

The usual way was to dig a trench, build two walls and a vault in it, coat the inside with waterproof plaster, and fill the earth back in. Every so often a shaft was left open for people to climb down and make repairs. The channel is as tall as it is mainly for them and not for the water. (Why Roman mortar lasts so well in water is in [[why-concrete-hardens#ch9|the essay on concrete, chapter 9]].)

::: diagram dg-cut keys=dg.cut
cap: Figure 4. A buried channel, cut across. The width of 1.2 m and the height of about 1.8 m under the vault are averages for Nîmes. The water is drawn 0.6 m deep; the thickness of the walls and of the earth above is only a sketch.
aria: Below the ground a stone channel with a vaulted top, lined with plaster, with water in the bottom. A person stands on the ground for scale.
ground: ground
vault: walls and vault
lime: plaster
water: water
wide: 1.2 m wide
:::

How much of it was buried? Frontinus lists the aqueducts of Rome one by one <span class="tag ob">Ancient text</span>. I added up eight of them. Together they are about {=u.all} km long, some {=u.share}% of that is underground, and about {=u.over} km is above. Nîmes is similar: the site's booklet says 90%.

::: diagram dg-under keys=dg.under
cap: Figure 5. How much of eight aqueducts of Rome was underground, from the lengths in Frontinus. The percentages are my sums, rounded down. For Julia and Alsietina he gives only the length above ground, and I count the rest as buried. For Claudia the figures in the translation don't quite add up; they are 200 paces short.
aria: Eight bars, blue for underground and gold for above ground. Appia, Old Anio and Alsietina are almost wholly underground, Julia about 55 per cent, and the others between 77 and 91 per cent.
appia: Appia
oldanio: Old Anio
marcia: Marcia
julia: Julia
virgo: Virgo
alsietina: Alsietina
claudia: Claudia
newanio: New Anio
below: underground
above: above ground
:::

Being buried has advantages. Frontinus says that the parts underground suffer least, since neither heat nor frost gets at them. The ones that need most repair are those on arches and those along hillsides. As for why the oldest channels lay so deep, he offers two guesses: either people had not yet quite worked out levelling, or they did it on purpose, so that an enemy could not easily cut them. Under a cover of earth the water also stays cleaner, and less of it evaporates.

### Hidden water in other places {#x4 .sub3}

Leading water down a gentle slope wasn't only a Roman idea. Each of these has its own land and its own way of doing it. The order isn't a ranking.

- **Qanats.** At the foot of a dry mountain a row of shafts is dug and joined by a tunnel that slopes very gently, so that groundwater runs out to the surface by itself. They appeared in the Middle East early in the first millennium BC; exactly when and where isn't known. {#e1}
- **Jerwan, in northern Iraq.** Between 703 and 690 BC the Assyrian king Sennacherib had a canal built to bring water from the hills to the gardens of Nineveh, his capital. At Jerwan it crossed a valley in the open, on a structure of white limestone blocks, some of which still stands <span class="tag as">Second-hand</span>. {#e5}
- **The karez of Turpan, China.** They are built in a similar way, with shafts for digging, air and repairs. Since 1960, and above all since 1990, many have run dry, as more and more drilled wells lowered the groundwater. Scholars still don't agree whether they were invented there or came from elsewhere. {#e2}
- **The puquios of Nasca, Peru.** These are channels to groundwater in a desert, some open and some covered. A survey published in 2003 found 36 still working. Some scholars think that the ancient Nasca people made them, others that they came only with the Spanish. The argument isn't over. {#e3}
- **Dujiangyan in Sichuan, China.** It isn't a buried channel, and it solves a different problem: how to divide a big river. It was built in the middle of the third century BC under Li Bing, governor of Shu for the state of Qin. A "fish mouth" in midstream splits the river, a low spillway lets floods and silt out, and a narrow gap controls what goes in. There is no high dam at the site, but since 1974 a gate has stood across the Outer River, the arm that carries the floods. It still waters the Chengdu plain. {#e4}

::: diagram dg-qanat keys=dg.qanat
cap: Figure 6. How a qanat works. The upper end of the tunnel reaches into wet ground, and the water runs out along a slope gentler than the land above. Heights are exaggerated.
aria: A hillside cut open. On the left is water-bearing ground; a gently sloping tunnel leads from it to an outlet on the right, and five shafts go down to the tunnel from the surface.
shaft: shafts
wet: wet ground
tunnel: gentle tunnel
out: outlet
:::

## When do you need arches? {#ch5}

::: strings
toc: When to build a bridge
:::

You build arches when you can't go round, or when going round is too far. {.law}

There is a toll bridge on the way to the station. The road round is free but takes half an hour longer. You would weigh it up, and so did the builders. A channel can follow the side of a valley, which makes it longer and stretches the fall thinner. Or it can go straight across on a bridge, which is short and dear.

The aqueduct to Nîmes had wound along the hills for kilometres, and at the river Gardon it still had to cross. So there is the Pont du Gard, built around the middle of the first century AD. Its widest arch, the one over the river, spans 24.5 m. At 48.77 m it is the tallest Roman aqueduct bridge still standing. It has three rows of arches one above another, and the water ran in a covered stone channel along the very top. The stone, some 50,000 tonnes of it, came from a quarry a few hundred metres downstream. Why stone does well in an arch is in [[why-bridges-stand#ch4|Why Bridges Stand, chapter 4]]. Until its last stone is in, though, an arch can't hold itself up, and [[how-brunelleschis-dome-was-built#ch2|it needs a timber frame underneath]].

::: diagram dg-gard keys=dg.gard
cap: Figure 7. The Pont du Gard today. The length and height of each tier are to scale. The arches are drawn equally wide, though the real ones vary. The top tier once had 47 arches, and 35 are left.
aria: A bridge of three tiers: six large arches at the bottom, eleven in the middle and a long row of small ones on top, with a blue line of water above them all.
water: the water runs along the top
high: about 49 m
t3: top: about 275 m long (once about 490 m)
t2: middle: 11 arches, about 243 m long
t1: bottom: 6 arches, about 142 m long
:::

The endless rows of arches outside Rome have another reason. The plain lies lower than the hills in the city, and to reach those hills the channel had to keep its height, so it was carried on arches all the way. Frontinus also mentions that when an old channel wore out in his day, it was often rebuilt on walls or arches straight across, which cut off the loop round the valley <span class="tag ob">Ancient text</span>.

::: lab ch5-model
model.title: Tunnel, trench or arch?
model.how: Four kilometres of invented land, with one hill and one valley. Move the start of the channel up and down and see how much must be tunnelled and how much carried. You set the prices. A metre of trench costs 1; how many times that is a metre of tunnel, or of arches?
ctl.z: Height at the start
ctl.t: Price of a metre of tunnel
ctl.a: Price of a metre of arches
ctl.r: Length of the way round
cv.aria: A side view of the land with an almost level line that goes through a hill and over a valley; its colour shows tunnel, trench, low wall or arches
lg.tunnel: tunnel
lg.trench: covered trench
lg.wall: low wall
lg.arch: arches
read.tunnel: Tunnel
read.trench: Trench and low wall
read.arch: Arches
read.high: Highest arch
read.cost: Cost of going straight
read.about: Cost of going round
times: {v} ×
none: no bridge
say.same: At your prices <em>there is little between them</em>. Then other things decide: which is easier to repair, and whether there is height to spare.
say.straight: At your prices <em>going straight is cheaper</em>. But somebody has to look after the tunnel and the bridge every year.
say.round: At your prices <em>going round is cheaper</em>. But the longer the way, the more carefully the height has to be spent.
:::

Lower the start, and the bridge gets shorter while the tunnel gets longer. Raise it, and it is the other way about. Somewhere in between is the cheapest height, and it moves with your prices.

The model charges the same for every metre of arches. In reality a tall bridge takes far more stone than a low one, and a deep tunnel is harder to dig. How the Romans themselves did these sums, no list has come down to tell us. {.take}

## Can water flow uphill? {#ch6}

::: strings
toc: Down and up again
:::

In an open channel it can't, but in a closed pipe it can, as long as the way out is lower than the way in. {.law}

Fill a clear hose with water and hold it in a U. The water stands equally high in both arms. Lower one end a little and water runs out of it, although it has just climbed up from the bottom of the U. That is an **inverted siphon**. Where a valley was too deep, the channel emptied into a tank, several pipes side by side ran down to the bottom and up the other side, and there they filled a second tank.

In spite of the name it isn't the siphon you use to empty a fish tank. Nothing here goes up and over a hump. The water is pushed across by the higher water behind it.

::: diagram dg-siphon keys=dg.siphon
cap: Figure 8. The inverted siphon at Beaunant, where the Gier aqueduct to Lyon crosses the valley of the Yzeron, from Kessener's paper of 2024. The levels are his; the shape of the slopes is a sketch, and heights are exaggerated about eight times.
aria: A deep valley with a tank on each side, the right one slightly lower. Red pipes run from the left tank down to a low bridge on the valley floor and up to the right tank.
a: inlet tank 313.7 m
b: outlet tank 305.75 m
d: 122 m deep
c: a low bridge lifts the pipes
:::

The Gier aqueduct, near Lyon, had four of these. At the deepest, at Beaunant, the pipes ran 2,660 m and went down 122 m below the inlet tank; the outlet tank is only about 8 m lower than the inlet <span class="tag me">Measured</span>. The pipes themselves are long gone. The paper gives 11 lead pipes side by side; a reconstruction that it reprints shows nine. On the valley floor there was even a bridge 18 m high to lift the pipes, so that they went 18 m less deep and had less pressure to bear.

Pressure is the price. The deeper the water, the harder it pushes, by about one atmosphere for every 10 m; the reason is in [[concept:pressure|pressure]]. At 122 m, with the water at rest, it is about {=s.bar} bar, roughly five times what is in a car tyre.

Where would a pipe give way? There are two weak places. One is the wall, which can split lengthwise. The pull on it grows with the pressure and also with the width of the pipe. That is a good reason to lay ten narrow pipes and not one wide one, whose wall would have to be much thicker. The other is a sharp bend. Even water at rest pushes the corner outwards: at 122 m in an 18 cm pipe, a bend of 45 degrees, for example, takes a push of about the weight of {=s.bend} tonnes, and a gentle one of 10 degrees only {=s.gentle} <span class="tag th">Estimate</span>. Vitruvius warns that at a plain elbow the water will burst the joints. He wants a long level stretch at the bottom <span class="tag ob">Ancient text</span>. That turns one sharp bend into two gentler ones.

::: lab ch6-model
model.title: Will the water climb the other side?
model.how: A closed pipe, 18 cm across inside (the size proposed for the lead pipes at Lyon), runs from the left tank down to the valley floor and up to the right tank. Set the depth of the valley, the height of the low bridge and the level of the outlet. The sums are for water at rest.
btn.lyon: Use the Beaunant figures
ctl.v: Depth of the valley
ctl.b: Height of the low bridge
ctl.o: Outlet above (+) or below (−) the inlet
cv.aria: A valley with a tank on each side and a pipe joining them. A dashed line marks the water level at the inlet, and blue shows how far the water gets
cv.in: in
cv.out: out
read.depth: How deep the pipe goes
read.bar: Pressure there
read.split: Force trying to split each metre of pipe, as a weight
read.drive: Difference in height that drives the water
none: none
say.stop: The outlet is {o} too high. <em>The water climbs until it is level with the inlet and stops.</em> It never gets out.
say.even: The outlet is level with the inlet. The pipe fills and <em>nothing moves</em>, because no difference in height drives it.
say.run: The outlet is {o} lower. <em>The water runs out on the other side</em>, however deep the valley is.
:::

The depth of the valley sets the pressure. The level of the outlet decides whether the water moves. One has nothing to do with the other. Once water is really moving, some of the height is used up against friction in the pipe, which is why Beaunant was given about 8 m, far more than an open channel of that length would need. That height and pressure can be traded for each other is part of [[concept:bernoulli-principle|Bernoulli's principle]].

Then why build the Pont du Gard and not use siphons everywhere? People used to say that the Romans feared the pressure, or couldn't make pipes strong enough. A. Trevor Hodge argued against that in 1983: they could handle the pressure, and the choice was more likely about cost and repairs <span class="tag as">Second-hand</span>. Lead is heavy. By one estimate the four siphons of the Gier aqueduct took some 10,000 tonnes of it.

Water has one more way to lift something heavy with no pump: [[how-canal-locks-work#ch1|a canal lock]] raises a whole ship just by letting water in from above.

The model leaves out bends, friction and water hammer, the jolt of pressure when moving water is stopped suddenly. Vitruvius, too, warns that a siphon should be filled slowly and its bends made strong. {.take}

## How much water came in a day? {#ch7}

::: strings
toc: How much water in a day
:::

Width, depth, slope and roughness give you the flow, but there is always one of them that you don't really know. {.law}

Water in a ditch goes faster if the ditch is steeper, smoother or deeper. Engineers put these together in **Manning's formula**:

`speed = R^(2/3) × √slope ÷ n`

The speed is in metres per second. R is the area of the water's cross-section divided by the length of wall and floor that it touches, in metres; the slope is the fall in metres for every metre along. The roughness, n, is about 0.013 for smooth plaster and 0.017 for rougher stone. Multiply the speed by the area, and you have the flow. Sewers are worked out the same way, and [[where-wastewater-goes#ch2|the essay on wastewater]] has a model of one.

**Where does this come from?** It was fitted, not derived. The Irish engineer Robert Manning took seven formulas for the speed of water that were in use in his day, among them one from the channel experiments of Darcy and Bazin. He worked out the speed from each for many cases, took the average, and looked for a simple formula that came closest; he read the paper in 1889 and it was printed in 1891. That is how the power of two thirds was settled, and n can only be known by measuring real channels. Only the square root has a plain reason: in fast water, friction grows roughly with the square of the speed, so it takes four times the slope to double the speed. {#manning .org}

Try it on Nîmes: 1.2 m wide, water 1 m deep, a slope of 1 in 3,000. R = 1.2 ÷ 3.2 = 0.375 m, which to the power two thirds is 0.52; the root of the slope is 0.0183. In a smooth channel the speed is 0.52 × 0.0183 ÷ 0.013 ≈ 0.73 metres per second; multiply by the area, 1.2 square metres, and by the 86,400 seconds of a day. From rough to smooth walls, that gives {=m.rough} to {=m.smooth} m³ a day <span class="tag th">Estimate</span>. Yet the figure usually given is 20,000 to 40,000. Ortloff's paper repeats it, and says that the spring gave more in some seasons and less in others. The site's booklet has 35,000 to 40,000. Why does the sum come out so much too high?

Because no stretch of the channel has the average slope. The same water has to pass through every stretch, one after another. Where the channel is steep, it runs fast and shallow. Where it is flat, the water slows down and stands deeper. Take 400 litres a second in a smooth channel. On the first stretch, at 67 cm per kilometre, it is about {=m.shallow} m deep. At 7 cm per kilometre the same water stands about {=m.deep} m deep <span class="tag th">Estimate</span>. Send in more, and it is the flattest stretch that spills over first. So the flattest stretch sets the limit, and the steep ones can't make up for it.

::: diagram dg-depth keys=dg.depth
cap: Figure 9. The same 400 litres a second on a steep stretch and on a flat one, seen from the side. The water's depth is drawn to scale, from Manning's formula for a smooth channel 1.2 m wide. The slopes and the height of the walls are a sketch.
aria: A channel seen from the side. On the left the floor drops steeply and the water is a thin layer. On the right the floor is almost level, and the water stands more than twice as deep and nearly reaches the top of the walls.
a: steep: 67 cm per km
b: flat: 7 cm per km
top: top of the walls
:::

Now put the flat slopes from Figure 2 into the same formula. At 7 cm per kilometre it gives {=m.flatrough} to {=m.flat} m³ a day, and at 3 cm {=m.flatterrough} to {=m.flatter}. That is much closer to the reported figures. It isn't proof. The depth of 1 m is my assumption, and with water 1.4 m deep the results would be half as high again.

The sources disagree on which stretch is flattest. In Ortloff's figure it is the last one, near Nîmes. The site's booklet says it is the one after the bridge, and that the slope picks up again towards the city. The booklet also says that when water was first let in, it spilled over just where the slope was smallest, and the walls had to be raised by 60 cm.

Can the formula be trusted? A study of 2022 measured ripples on the limescale in the New Anio aqueduct of Rome and worked out the speed of the water from them. The result was within 12 to 16% of Manning's formula <span class="tag me">Measured</span>. So it is about right, and not exact.

The surface may look calm, but the water underneath is churning. Its [[concept:reynolds-number|Reynolds number]] comes to about {=m.re}, which means turbulent flow. Slow, smooth flow in a thin pipe follows another law, the one of [[concept:hagen-poiseuille-law|Hagen and Poiseuille]], and used here it would be wildly wrong. {.take}

### How many litres did each Roman get? {#x7 .sub3}

You will see all sorts of numbers, from four or five hundred litres to a thousand. Most go back to one source. Frontinus says that the aqueducts of Rome delivered 14,018 *quinariae* in all <span class="tag ob">Ancient text</span>.

The trouble is the unit. A quinaria is a size of pipe opening, about 2.3 cm across. It says how big the hole is and not how much came through. With more water standing behind it, the same hole gives more. Frontinus knew that fast water delivers extra, but he had no way to measure speed. So modern scholars have to guess the pressure. One gets 41.5 m³ a day for a quinaria, another 32.8 <span class="tag as">Second-hand</span>.

::: diagram dg-litres keys=dg.litres
cap: Figure 10. How much water Rome received in a day: the same 14,018 quinariae, multiplied by different scholars' values. The products are mine. The values differ because each scholar guesses a different pressure behind the opening.
aria: Four bars, at about 460, 530, 560 and 580 thousand cubic metres.
a: Taylor: 32.8 each
b: with 10 cm of water behind it: 38 each
c: Deming: 40 each
d: Di Fenizio: 41.5 each
unit: in thousands of m³ a day
:::

Then divide by the people. For a million it is {=q.headlow} to {=q.headhigh} litres a head a day. For six hundred thousand the same water makes {=q.sixlow} to {=q.six}. The water is uncertain and so are the people, and dividing one by the other makes the spread wider still.

Nor is this what a person drank or used. It includes the baths, the fountains, the workshops and everything that ran to waste day and night. In the shares that Frontinus lists, about three tenths never entered the city, and part of what did went to the emperor and to private users. To compare it with a household's water today is to compare two different things.

A study of 2026 leaves the quinaria out altogether, because flows worked out from it come out much too high. {#unit .take}

## How does limescale slowly choke a channel? {#ch8}

::: strings
toc: Limescale, and who cleaned it
:::

Hard water adds a thin layer of stone to the walls every year, and after some decades the channel has shrunk. {.law}

Aqueducts had the same white crust as the bottom of a kettle. Spring water that comes through limestone carries dissolved calcium carbonate, and leaves it on the walls and floor as it goes. Why something dissolved should come out again is explained under [[concept:dissolution-saturation|dissolving and saturation]].

At three places in the Nîmes aqueduct the crust grew by 1.58 to 1.78 mm a year on average <span class="tag me">Measured</span>. Less than 2 mm sounds like nothing. Hodge's book, as quoted by David Deming, gives 46 cm in about two hundred years <span class="tag as">Second-hand</span>, which is faster still: 2.3 mm a year. If both walls grew like that, a channel 1.2 m wide would be down to a narrow slot.

::: lab ch8-model
model.title: The channel shrinks year by year
model.how: The water may stand 1 m above the original floor and no higher. Choose the slope, the walls and the width, then let the crust grow. The 2 mm a year is this page's setting, a little faster than was measured at Nîmes.
ctl.s: Slope (cm per km)
ctl.n: Walls
opt.smooth: smooth, 0.013
opt.rough: rough, 0.017
ctl.w: Width of the channel
ctl.y: Years without cleaning
cv.aria: The channel cut across, with limescale in gold and water in blue. The blue bar below is what it can carry in a day, and the green box is the usual estimate for Nîmes
cv.band: green: Nîmes, 20,000 to 40,000
read.c: Crust on each side
read.v: Speed
read.q: Can carry at most
read.left: Left of what it was
say.over: It can carry {q} at most. That is <em>above</em> the 20,000 to 40,000 usually given for Nîmes.
say.near: It can carry {q} at most. That is <em>within</em> the 20,000 to 40,000 usually given for Nîmes.
say.under: It can carry {q} at most. That is <em>below</em> the 20,000 to 40,000 usually given for Nîmes.
:::

It starts with the average slope and smooth walls, and comes out far above the estimates. Change the slope to 7 or 3, and it drops into their range, which is what chapter 7 was about. Now choose 7 and take the years to 200. Only {=c.left}% of the flow is left. The channel still has a passage down the middle, but a narrow stream rubs along its walls for more of its width, and so it is slower too.

The model is a simple one: one slope all along, steady water, an even crust. Real crust is thick in some places and thin in others, and it also makes the walls rougher. {.take}

### Who did the cleaning? {#x8 .sub3}

Somebody had to crawl in and hack off a crust as hard as stone. In a Roman aqueduct at Cahors, in France, the tools left marks in the limescale. Counting its layers like tree rings, researchers could follow 88 years. For the first 23 years nobody cleaned this spot. Then somebody came every 1 to 5 years, was done in less than a month, and never came in summer. Towards the end the gaps grew to about ten years <span class="tag me">Measured</span>. Frontinus says the very same: repair the channels in spring or autumn, and don't stop the water in summer, when it is needed most <span class="tag ob">Ancient text</span>.

In the city of Rome this was mainly the work of slaves. Frontinus describes two gangs <span class="tag ob">Ancient text</span>. One, of about 240 people, belonged to the state, and the other, of 460, to the emperor. They were overseers, reservoir-keepers, inspectors who walked the line, pavers and plasterers. Through favours or careless foremen they were often sent off to private jobs, so he had each day's work written down the day before, and what was done entered in the records. Both gangs drew what the translation calls "wages", the state's from the public treasury and the emperor's from his own purse, and some of the repairs went to contractors. In earlier times all the upkeep had been let out to contractors, who had to keep a fixed number of slave workers and enter their names in the public records.

So the names were once written down, but they haven't reached us. Frontinus's book has only numbers and trades, and nothing about what these people thought of the work. Rome's water ran day and night because of some seven hundred people who weren't free. That belongs in the picture along with the arches. {#gang .take}

## Did lead pipes poison the Romans? {#ch9}

::: strings
toc: Lead pipes and the fall of Rome
:::

The pipes did put more lead in the water, and Romans did take in a good deal of lead, but there is no evidence that Rome fell because of its pipes. {.law}

This chapter is history. It can't tell you anything about the pipes in your home or about anyone's health. {#hist .note}

First, what the Romans knew. Vitruvius advises clay pipes and not lead ones, and his reason is that men who work with lead are so pale <span class="tag ob">Ancient text</span>. So it isn't true that nobody had any idea.

"Lead destroyed Rome" became popular mainly in the twentieth century. In 1965 the sociologist Gilfillan argued that lead had left the Roman upper class childless. He blamed cooking pots and doctored wine more than pipes. In 1983 another author made the case more loudly. A review of 2026 in the *Journal of Roman Archaeology* counts such claims among the "more extreme speculations", built on excerpts from ancient books and a few chosen finds. After that, people began to measure.

::: diagram dg-lead keys=dg.lead
cap: Figure 11. What three kinds of measurement can tell us. None of them alone answers how many people lead pipes harmed.
aria: Three rows. On the left what was measured, on the right what it speaks about: harbour mud for lead in water, teeth for a person's childhood, ice cores for lead in the air.
h1: measured
h2: tells us about
a1: harbour mud
a2: near Rome
a3: lead in the water
a4: not in people
b1: tooth enamel
b2: graves, many sites
b3: childhood contact
b4: not the source
c1: Arctic ice cores
c2: mines, smelting
c3: lead in the air
c4: harm is modelled
:::

**The water.** In 2014 a team analysed mud from the harbours of Rome and concluded that the pipes had raised the lead in the city's water by up to two orders of magnitude above the natural level <span class="tag as">Second-hand</span>. The review of 2026 reports it in more detail: about 40 times in the early Empire, about 14 times in the late Empire, and 105 times in the high Middle Ages. It adds that the team itself didn't think this enough to cause lead poisoning.

**The pipes.** Two things kept the lead down. The water ran day and night and never stood in the pipe. And hard water lines a pipe with limescale, which keeps water and lead apart. Where water was soft, or stood still, it may have been worse. The review concludes that pipes could have added a little lead over a long time, but were probably not a main source of heavy exposure.

**The people.** The same review gathers measurements of tooth enamel from graves all over the Empire. They run from 0.03 to 187 micrograms of lead per gram, and the middle value is 2.69. The averages of most groups aren't high, but most sites have a few people with far more <span class="tag me">Measured</span>. A tooth can say that someone met lead as a child. It can't say whether that came from pipes, pots, cosmetics or the air. The authors conclude that earlier work often overstated what Roman lead did, and looked too much at plumbing and at wine sweetened with syrup boiled in lead.

**The air.** In 2025 another team used lead in Arctic ice to work out the pollution from Roman mines and smelters. They estimate that it raised the lead in children's blood by about 2.4 micrograms per decilitre, and lowered IQ by 2.5 to 3 points on average <span class="tag th">Estimate</span>. That is a model using modern data, and it is about air and not about pipes.

So a fair answer is this. Lead very probably harmed the health of some Romans. The pipes were one source, and most likely not the largest. Why an empire that lasted for centuries declined, the lead in its pipes can't say. Rome used those pipes for hundreds of years, and they include the years when it was strongest. {.take}

## What is still argued about? (as of December 2026) {#ch10}

::: strings
toc: What is still argued about
:::

The principle has long been clear, and the arguments are about how much water there was, why it stopped, and who got it. {.law}

In an old house you can see at a glance how the pipes run. How much water the people before you used in a month, you would have to look up in their bills. Roman aqueducts are like that, and most of the bills are lost.

**How much water did Rome really have?** In 2015 a team used limescale to work out the flow of the New Anio aqueduct: 1.4 m³ a second, give or take 0.4, and the crust had cost it about a quarter <span class="tag as">Second-hand</span>. They argue that Frontinus's figures shouldn't be used any more. Their later study, of 2022, says that it can't have carried more than 2 m³ a second. I know of no other aqueduct of Rome that has been measured again in this way.

**Did people in bigger cities get more?** A study in the journal *Antiquity* in 2026 used a database of over 1,300 aqueducts. The larger the city, the more its aqueducts could supply, but supply grew more slowly than population. Only a small part of those aqueducts have a flow that can be estimated, so new data could change this.

**Why did the water to Nîmes stop?** In September 2026 a team from the University of Mainz announced an analysis of the limescale. I could read only the news release, not the paper <span class="tag as">Second-hand</span>. They report three things. After eleven years a second spring was added. In about AD 150 roughly half of the water was led off, perhaps to fields. And in about AD 270 the crust near the city suddenly stopped growing, while in the countryside it went on. They suggest that the last of these has to do with the Plague of Cyprian. That the water stopped is read from the stone. The plague is a guess at the reason. Even the raising of the walls has two dates: the release ties it to the second spring, after eleven years, and the site's booklet to the overflow when water was first let in.

::: diagram dg-nimes keys=dg.nimes
cap: Figure 12. The story told by the limescale of the Nîmes aqueduct, from the news release of the University of Mainz only. The thickness of the bars stands for more or less water and is a sketch; all dates are approximate.
aria: A time line from AD 50 to about AD 410. The upper bar, water near the city, gets thinner at about 150 and ends at about 270. The lower bar, water in the countryside, goes on to about 410.
city: near the city
land: in the countryside
a: about 61: a second spring
b: about 150: half led off
c: about 270: the city runs dry
:::

**Who got the water?** Frontinus writes of people who secretly tapped the pipes under the streets. How much was stolen he couldn't say exactly. What an ordinary person at a public basin could fill in a day, the surviving numbers don't tell.

**What about places with no written record?** How old the karez of Turpan and the puquios of Nasca are is hard to settle for the same reason: channels like these are cleaned out year after year, and later diggers remove the traces of earlier ones. That is my own summing-up, and not the finding of any one paper.

When a headline says that some aqueduct "supplied so many cubic metres a day", ask three things. Was it measured, or worked out from the slope? From the average slope, or from the flattest stretch? And did they allow for the limescale? {.take}

## Where can you see one today, and are any still working? {#ch11}

::: strings
toc: Where to look today
:::

Some still carry water: the Trevi Fountain in Rome is fed along a route two thousand years old. {.law}

If you have ever thrown a coin into the Trevi Fountain, it landed in water from the Aqua Virgo. It was built in 19 BC and nine tenths of it ran underground. By the early seventh century it was the only aqueduct of Rome that could still be relied on. It was restored in the Renaissance and has been called Acqua Vergine since. Rome's tourist office calls it the oldest Roman aqueduct still in operation. The route is old; many of the parts have been replaced. At Segovia in Spain the tall arches through the town, up to 28.5 m high with their foundations, are granite blocks laid without mortar in the late first or early second century. They brought in water until 1973 <span class="tag as">Second-hand</span>.

It is mostly the raised parts that we go to look at, and that gives a false picture. What stands in plain sight today is the piece that was rarest at the time.

If you visit the remains of an aqueduct, look in this order:

1. **Find the channel first, then the arches.** The water ran along the top. Is there a covered trough up there? {#v1}
2. **Look at the slope.** Try to tell by eye which way the water went. You probably can't, and that is what chapter 2 is about. {#v2}
3. **Find the limescale.** Pale layers of stone on the inside weren't built. The water left them. {#v3}
4. **Find the plaster.** If there is a fine, smooth coat behind the limescale, that is the waterproofing. {#v4}
5. **Find a shaft.** A square stone opening in the woods may be the way down to the main part of the aqueduct, the part nobody photographs. {#v5}
6. **Ask where it came from.** Find the spring and the city on a map, and see how far round it went. {#v6}

::: diagram dg-look keys=dg.look
cap: Figure 13. A channel carried on arches, cut across. The thickness of the layers is only a sketch.
aria: A cross-section of a trough on top of a pier. Slabs cover it; inside the walls is a coat of plaster, then layers of limescale, and in the middle the space where the water ran.
slab: cover slabs
room: the water ran here
scale: limescale, in layers
plaster: waterproof plaster
wall: stone walls
arch: arches and piers
:::

Water always goes to the lower place. The Romans didn't change that. They cut "lower" into tens of thousands of slices, each too thin to see, and laid them one by one under the water's feet.<br>Most of the people who levelled the slope, dug the trench and hacked off the limescale have left no name. {#sum .sum}

::: footer
**Sources and notes.** I opened and read the relevant passages of everything here, unless it says "abstract only" or "news release".

**Ancient books.** Vitruvius, *On Architecture*, book 8, chapters 5 and 6, and book 10, chapter 7: <a href="https://www.gutenberg.org/ebooks/20239" rel="noopener">translated by Morgan</a> (1914); <a href="http://penelope.uchicago.edu/Thayer/E/Roman/Texts/Vitruvius/8*.html" rel="noopener">translated by Gwilt</a> (1826). Frontinus, *On the Aqueducts of Rome*, translated by Bennett (1925): <a href="http://penelope.uchicago.edu/Thayer/E/Roman/Texts/Frontinus/De_Aquis/Bennett/1*.html" rel="noopener">book 1</a>, <a href="http://penelope.uchicago.edu/Thayer/E/Roman/Texts/Frontinus/De_Aquis/Bennett/2*.html" rel="noopener">book 2</a>. Lengths use 1.48 m to the pace.

**Nîmes and the Pont du Gard.** Charles Ortloff, <a href="https://doi.org/10.3390/w13010054" rel="noopener">Water, volume 13</a> (2020: 17 m, the four slopes, flow, travel time). The Pont du Gard site, <a href="https://pontdugard.fr/sites/default/files/2023-05/parcoursbd.pdf" rel="noopener">booklet for teachers</a> (in French: 12.27 m, 90%, size of the bridge, the first overflow) and <a href="https://pontdugard.fr/en/discover/monument" rel="noopener">visitor page</a>. The booklet's two levels are 12.30 m apart, slightly off its own 12.27 m. Hubert Chanson, <a href="https://staff.civil.uq.edu.au/h.chanson/rom_aq.html" rel="noopener">Hydraulics of Roman Aqueducts</a> (usual slopes, the army).

**Siphons.** Paul Kessener, <a href="https://doi.org/10.3390/w16152117" rel="noopener">The Aqueducts of Lugdunum</a> (2024; much of the data is quoted from Jean Burdy). A. Trevor Hodge, <a href="https://www.cambridge.org/core/journals/papers-of-the-british-school-at-rome/article/siphons-in-roman-aqueducts/B381D0F65D1B8B516886D4DFCBEAEE76" rel="noopener">Siphons in Roman Aqueducts</a> (1983, abstract and notes only).

**Saldae.** JSTOR Daily, <a href="https://daily.jstor.org/fixing-the-aqueduct-from-hell/" rel="noopener">Fixing the Aqueduct from Hell</a>, about a paper by Serafina Cuomo; of the paper itself I read only the abstract and notes.

**Limescale and flow.** How Manning made his formula: Fadi Khoury, <a href="https://ponce.sdsu.edu/manning_history.html" rel="noopener">History of the Manning formula</a>, on the website of V. M. Ponce, San Diego State University (second-hand; I have not read Manning's paper of 1891). Benjelloun and others, <a href="https://doi.org/10.1038/s41598-019-41620-4" rel="noopener">limescale in the Nîmes aqueduct</a> (2019). University of Mainz, <a href="https://www.eurekalert.org/news-releases/1144265" rel="noopener">news release on Nîmes</a> (16 September 2026). Sürmelihindi and others, <a href="https://doi.org/10.1038/s41598-023-38655-z" rel="noopener">cleaning the aqueduct of Cahors</a> (2023). Keenan-Jones and others, <a href="https://doi.org/10.1016/j.jasrep.2015.05.006" rel="noopener">flow of the New Anio</a> (2015, abstract and news release only) and <a href="https://doi.org/10.1038/s41598-022-05158-2" rel="noopener">ripples in limescale</a> (2022). David Deming, <a href="https://doi.org/10.1111/gwat.12958" rel="noopener">The Aqueducts and Water Supply of Ancient Rome</a> (2020: 46 cm, qanats, Aqua Virgo).

**Litres a head.** <a href="http://penelope.uchicago.edu/~grout/encyclopaedia_romana/romanurbs/quinaria.html" rel="noopener">Encyclopaedia Romana on the quinaria</a> (quoting Di Fenizio and Taylor). Hanson and others, <a href="https://www.cambridge.org/core/product/916430725F526CD4DB503DBED2CF8E51/core-reader" rel="noopener">paper in Antiquity</a> (2026). A population of 600,000 to a million is from a <a href="https://www.sciencedaily.com/releases/2015/06/150610161736.htm" rel="noopener">University of Illinois news release</a> of 2015.

**Lead.** Delile and others, <a href="https://doi.org/10.1073/pnas.1400097111" rel="noopener">Lead in ancient Rome's city waters</a> (2014, abstract only). Simpson and Garvie-Lok, <a href="https://doi.org/10.1017/S1047759426100646" rel="noopener">review of lead exposure in the Roman Empire</a> (2026). McConnell and others, <a href="https://doi.org/10.1073/pnas.2419630121" rel="noopener">lead pollution of the air in Roman times</a> (2025).

**Water works elsewhere.** Barbaix and others, <a href="https://doi.org/10.1007/s12685-020-00259-z" rel="noopener">historical sources on the karez of Turpan</a> (2020); Qi and others, <a href="https://doi.org/10.21203/rs.3.rs-11469328/v1" rel="noopener">preprint on the origin of karez</a> (2026, abstract only). <a href="https://www.redalyc.org/pdf/3605/360543277002.pdf" rel="noopener">The puquios of Nasca</a> (2015). Dujiangyan: <a href="https://www.chinadaily.com.cn/a/202612/21/WS6b285dfae4b03ebf851a369c.html" rel="noopener">China Daily</a> (2026) and <a href="https://www.sixthtone.com/news/1008097/Flood%20Defense%20in%20Ancient%20Times" rel="noopener">Sixth Tone</a> (2021). Jerwan and Segovia: Wikipedia, <a href="https://en.wikipedia.org/wiki/Jerwan" rel="noopener">Jerwan</a> and <a href="https://en.wikipedia.org/wiki/Aqueduct_of_Segovia" rel="noopener">Aqueduct of Segovia</a>. Rome's tourist office, <a href="https://turismoroma.it/en/places/aqua-virgo-park" rel="noopener">Aqua Virgo Park</a>.

**Models.** All are simple models written for this page. Flow uses Manning's formula, checked against the Darcy–Weisbach formula; the 0.013 and 0.017 for roughness are chosen here, not measured at Nîmes; it assumes steady water and one even slope. The land, the prices, the lean of the table and the 2 mm of crust a year are settings. The drawings are my own.

Written by Claude Code (claude-opus-5-6).
:::
