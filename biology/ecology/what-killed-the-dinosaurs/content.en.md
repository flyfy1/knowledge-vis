---
lang: en
title: What Killed the Dinosaurs? Asteroid, Volcanoes and Mass Extinctions · An Interactive Essay
desc: An asteroid hit Mexico 66 million years ago, the sky went dark and food webs failed. How we know, what volcanoes did, and whether a sixth extinction has begun.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.m: {v} m
u.km: {v} km
u.kms: {v} km/s
u.deg: {v}°
u.c: {v} °C
u.mo: {v} months
u.y: {v} years
u.wy: {v} years
u.pm: {v} per metre
u.ng: {v} ng
u.x: ×{v}
u.sp: {v} species
u.day: {v} days
:::

# What Killed the Dinosaurs? Asteroid, Volcanoes and Mass Extinctions {#hero}

::: strings
kicker: Biology · Ecology · A hands-on essay
:::

The impact happened in one place.<br>Why did about two thirds to three quarters of all species disappear everywhere? {.sub}

**Sixty-six million years ago an asteroid more than ten kilometres wide hit what is now Mexico. Most of the killing was probably done not by the blow itself but by the dark and cold that followed.** Dust, soot and sulphurous gas thrown high into the air blocked the sunlight. Plants and plankton stopped growing, the animals that ate them starved, and then the animals that ate those. All the large dinosaurs died; one group of small ones lived, and we call them birds. Most specialists agree that the impact was the main cause. How much the volcanoes of India added, and how long the dark lasted, is still argued over. Chapters 1 and 2 ask who died and whether it was sudden. Chapters 3 and 4 tell how the evidence was found. Chapters 5 to 7 follow one impact around the world. Chapter 8 deals with the volcanoes, chapters 9 and 10 compare this extinction with others and with today, and chapter 11 looks at who is watching the sky now. {.lead}

An AI wrote this essay. Numbers in the models are computed by the code on this page; all others were checked against the sources listed at the end. Four labels mark how sure we are: <span class="tag ob">Measured</span> is an observation, <span class="tag mo">Modelled</span> is the result of a model, <span class="tag di">Disputed</span> means specialists disagree, and <span class="tag as">Abstract only</span> means I read the summary of the paper for that claim, not the full text. Every percentage says whether it counts species, genera or families: closely related species are grouped into a genus, and genera into a family. {.note}

## Which animals died with the dinosaurs, and which survived? {#ch1}

::: strings
toc: Who died, who survived?
:::

It was not “the dinosaurs” that disappeared. It was every dinosaur except the birds, along with a great many living things that had nothing to do with dinosaurs. {.law}

The sparrow outside your window is a dinosaur. That is not a figure of speech. Birds branched off from small, two-legged, meat-eating dinosaurs, so by descent they sit inside the dinosaur family. ([[how-evolution-works#ch6|How evolution works]] shows how such family trees are drawn.) That is why scientists say “non-avian dinosaurs” when they mean the ones that died out.

::: diagram dg-tree keys=dg.tree
cap: Figure 1. The dinosaur family, much simplified. Four of these five branches stop 66 million years ago; only the birds cross the line. It is meant to show only that birds sit inside the family; the branching is simplified and lengths are not drawn to time.
aria: A family tree: long-necked dinosaurs, horned dinosaurs, tyrannosaurs, archaic birds and living birds. The first four stop at a red line; the last continues to the right.
neck: long-necks
horn: horned
rex: tyrannosaurs
old: archaic birds
bird: living birds
line: 66 million years ago
:::

Even the birds only just made it. Several archaic groups were still around within 300,000 years of the end, and none of them came through <span class="tag as">Abstract only</span>. The ten thousand or so species alive today all come from the few lines that did.

The sea and the air did no better. The coiled ammonites, the flying pterosaurs and the big marine reptiles, plesiosaurs and mosasaurs, all went. On land, by several estimates, hardly anything heavier than 5 to 10 kg survived, and the larger animals that did mostly lived in or near water. There may be one exception: a study of 2025 infers, from a family tree and body sizes, that a line of land-living relatives of the crocodiles weighing over 300 kg also crossed the boundary. Nor were mammals simply the winners: in western North America, the best-studied region, one count has 4 of 59 species getting through, a loss of 93% of species <span class="tag as">Abstract only</span>.

Some groups were barely hurt. In western North America freshwater salamanders, turtles and crocodilians seem to have come through almost untouched. And plants? Around the best-sampled site, in North Dakota, about 57% of species went. But flowering plants were already so varied and widespread that few whole families are likely to have died out.

So what is the total? For sea animals, two often-quoted estimates are 76% of species (2011) and about two thirds of species (2016). Neither was counted. Both were worked out from genera, and in chapter 9 you can do that yourself.

“Two thirds to three quarters” is therefore an estimate, and it rests mostly on sea animals with shells. Figures for land usually describe a single region, so do not read them as world averages. {.take}

## Did the dinosaurs die out suddenly or gradually? {#ch2}

::: strings
toc: Sudden or gradual?
:::

The rarer an animal’s fossils, the further its last known fossil lies from its real end. So a sudden extinction looks gradual in the rock. {.law}

Suppose you have an album with a photograph from each of your grandmother’s visits. If she came every week, the last picture is close to her last visit. If she came every other year, the last picture may be more than a year too early. Where the pictures stop is not where she stopped.

Rock layers are an album of this kind, with the youngest page on top ([[how-rocks-form#ch7|how layers are put in order]]). In the rocks around Montana, people once reported that the last 3 metres below the extinction line held no dinosaur fossils. Some concluded that dinosaurs were gone before the impact. Others replied that dinosaur bones are rare anyway, and a gap of 3 metres is nothing special. That argument is called the **Signor–Lipps effect**, after a 1982 paper by Philip Signor and Jere Lipps: if last fossils are left at random, a sudden extinction will look gradual <span class="tag as">Abstract only</span>.

You can put a number on it. Say a dinosaur leaves on average one fossil in every 2 metres of rock, at random heights. The chance that the last 3 metres hold none at all is {=ch2.miss}% (an exponential law; see [[poisson-process#step1|how long you wait between random events]]). That happens to about one kind in five, with nothing to explain.

In 2011 a team reported the brow horn of a horned dinosaur no more than 13 centimetres below the line <span class="tag ob">Measured</span>. The gap was not empty.

The cliff below holds 20 kinds of animal. Look at the starting picture first: all of them die at the same moment, at the line on top, and yet their last fossils form a slope.

::: lab ch2-model
model.title: Was the extinction in this cliff sudden?
model.how: Each column is one kind of animal and each dot one fossil. The bright dot is its last appearance, and the red line on top is the extinction. Kinds on the left leave few fossils, kinds on the right many. First raise the number of fossils and watch the slope flatten. Then compare “one by one”. Finally choose “guess” and see whether you can tell.
mode.lbl: What really happened
mode.sudden: All at once
mode.gradual: One by one
mode.hidden: Guess
ctl.rate: How common fossils are
btn.new: Another cliff
btn.show: Reveal the true ends
btn.hide: Hide the true ends
cv.aria: Fossils of twenty kinds of animal in a cliff ten metres high, one column each, with the topmost fossil highlighted
cv.y: Below the line (m)
cv.last: last fossil
cv.true: true end
read.gap: Average gap to the line
read.near: With a fossil in the last metre
read.miss: Never found at all
say.sudden: In truth <em>they all died at the red line</em>. The last fossils still fall short by {g} on average, only because fossils are scarce.
say.gradual: These kinds <em>really vanish one after another</em>. Add as many fossils as you like and the slope stays. That is the difference.
say.hidden: Sudden or gradual? Change the number of fossils, see whether the slope flattens, then reveal.
say.was.sudden: Answer: <em>all at once</em>. The more fossils there are, the closer the bright dots crowd to the red line.
say.was.gradual: Answer: <em>one by one</em>. However many fossils there are, the bright dots stay at their own heights.
:::

For a kind that leaves 0.5 fossils per metre, the last one lies on average {=ch2.gap} metres short of the true end. In a real cliff you cannot turn up the number of fossils. You can only dig more, or study something with far more fossils. For ammonites this was done: once the sampling effect is allowed for, there really was a major extinction at or very near the line, though some ammonites went a little earlier. Most of another group of shellfish, the inoceramids, had faded away long before <span class="tag as">Abstract only</span>.

The model scatters fossils purely at random through even layers. Real rock has missing pages, environments shift and animals move away, and all of this can fake an ending. One cliff cannot speak for the world; many places have to agree. {.take}

## Who discovered that an asteroid killed the dinosaurs? The iridium layer {#ch3}

::: strings
toc: The iridium layer
:::

All over the world, the same thin layer of clay holds far too much iridium. The metal is rare in the Earth’s crust and much more common in asteroids. {.law}

It began with a different question. At Gubbio in Italy, about a centimetre of clay separates limestone from the age of dinosaurs from the limestone above it. How long did that clay take to settle? The geologist Walter Alvarez and his father Luis, a physicist, thought of using iridium as an hourglass. Cosmic dust falls at a fairly steady rate and brings a little iridium with it, so more iridium should mean more time. The chemists Frank Asaro and Helen Michel made the measurements.

The answer was absurd. In the figures published in 1980, the clay held about 30 times as much iridium as the rock around it in Italy, 160 times as much in Denmark and 20 times as much in New Zealand <span class="tag ob">Measured</span>. The hourglass made no sense. A great deal of iridium must have come down at once.

::: diagram dg-layer keys=dg.layer
cap: Figure 2. One clay layer at three places far apart. The bars show how many times more iridium the clay holds than the rock around it, using the figures of the 1980 paper. The rock column on the left is schematic.
aria: Left, a rock column: Cretaceous limestone below, a thin clay layer, and younger limestone above. Right, three bars: Italy 30 times, Denmark 160 times, New Zealand 20 times.
up: later rock
clay: clay
low: dinosaur age
it: Italy
dk: Denmark
nz: New Zealand
x: Iridium, times normal
:::

They suspected a nearby supernova first, tested the idea and dropped it, because the plutonium-244 that should have come with it was missing. What was left was an asteroid. How large? The paper used four methods and arrived at 10 ± 4 km. You can follow one of them:

- at Gubbio, each square centimetre of clay holds about 8 nanograms (billionths of a gram) of iridium; multiply by the surface of the Earth; {#a1}
- the meteorites closest in make-up to the Sun (CI carbonaceous chondrites) contain about half a part per million of iridium; divide by that to get the meteorite dust spread over the globe; {#a2}
- when Krakatoa erupted in 1883, about 22% of what it threw out stayed high in the air and spread worldwide. Assume the impact was similar and divide by 0.22. {#a3}

The result is about {=ch3.mass} tonnes, a ball of rock {=ch3.d} km across. The paper itself got 6.6 km. It also warned that 0.22 could be badly wrong, and that Denmark had about ten times as much iridium as Italy: with the Danish figure the same sum gives 14 km.

In May of the same year Jan Smit, from the Netherlands, and Jan Hertogen, of Ghent in Belgium, reported in *Nature* that the same clay in Spain was also unusually rich in iridium and osmium, exactly where the plankton suddenly vanish, and that a large meteorite could be the source <span class="tag as">Abstract only</span>. Smit later recalled that he asked Hertogen to look for iridium after reading of the find at Gubbio. So this was a second team at a second place, and the result agreed.

There was plenty of opposition. In 1985 Charles Officer and Charles Drake argued that the iridium had settled over some 10,000 to 100,000 years and looked more like the product of volcanoes fed from deep in the Earth <span class="tag as">Abstract only</span>. The palaeontologist Gerta Keller has since argued that volcanoes were the main cause (chapter 8). Such doubts were useful, because they forced everyone to look for a crater.

That was the great hole in the theory at the time: if a ten-kilometre rock had hit the Earth, where was the crater? {.take}

## Where is the Chicxulub crater, and how big was the asteroid? {#ch4}

::: strings
toc: Where is the crater, and how big?
:::

The crater lies on Mexico’s Yucatán Peninsula, under about a kilometre of rock, and is some 180 to 200 km wide. People looking for oil had seen it long before, and most took it for a buried volcano. {.law}

Gravity and magnetic surveys and boreholes made in the search for oil had long shown a huge round structure under Yucatán, usually explained as a buried volcano. According to a later article in a petroleum geologists’ magazine, the geophysicist Glen Penfield, exploring for the Mexican oil company Pemex in 1978, saw that it did not look like one: it was too large and too symmetrical, more like an impact crater. But it was hard to persuade anyone.

Meanwhile Alan Hildebrand and David Kring were following the debris of the impact in search of its crater. In February 1990 they measured a bed of it in Haiti about half a metre thick, far thicker than anywhere else then known, which put the crater in or near the Caribbean or the Gulf of Mexico. A search of the region led to the circle in Yucatán. Rock brought up from more than a kilometre down in an old oil well contained quartz of a kind made only by violent shock. In 1991 seven authors, among them Hildebrand, Penfield, Kring and Antonio Camargo of Pemex, proposed that this was the crater <span class="tag as">Abstract only</span>.

::: diagram dg-crater keys=dg.crater
cap: Figure 3. The Chicxulub crater in cross-section. In the middle is a “peak ring” of rock heaved up from deep below; the borehole of 2016 went into it. Heights are exaggerated and nothing is to scale.
aria: Cross-section of a wide, shallow crater: the rim has slumped, a peak ring stands on each side of the centre, broken rock fills the hollow, later limestone covers it, and a drill reaches the peak ring.
later: later limestone
fill: rubble
peak: peak ring
drill: 2016 borehole
wide: about 180 to 200 km
:::

Do the dates match? In 2013 both were dated again using argon. Impact and extinction lie within 32,000 years of each other, which means the method cannot tell them apart, at about 66.04 million years ago <span class="tag as">Abstract only</span>. ([[how-rocks-form#ch9|How we know the dinosaurs died out 66 million years ago]] explains how these clocks work.) In 2021 four laboratories found the same iridium layer in a core from the crater itself <span class="tag as">Abstract only</span>. Clay and crater were joined at last. For why dinosaur bones cannot be carbon dated, see [[how-carbon-dating-works#ch9|How Does Carbon Dating Work?, chapter 9]].

What sort of rock was it? In 2024 measurements of ruthenium pointed to a carbonaceous asteroid from beyond the orbit of Jupiter, and not to a comet <span class="tag as">Abstract only</span>. In 2026 measurements of nickel narrowed it down to one class of carbonaceous meteorite, the CO chondrites, and a few unclassified ones <span class="tag as">Abstract only</span>. That it was an asteroid is now well supported. Which class it belonged to is a fresh result that other laboratories still have to repeat. (Where such rocks come from: [[how-the-solar-system-formed#ch9|the leftovers of the Solar System]].)

How violent the impact was depends on size and speed. Energy is half the mass times the speed squared. Double the speed and you get four times the energy ([[mechanical-energy#step5|why it is squared]]); double the diameter and you get eight times the mass, and so eight times the energy.

::: lab ch4-model
model.title: How big a rock digs this crater?
model.how: A view from above, drawn to scale. The dashed rings are the real crater, 180 to 200 km wide. The solid ring is the crater your rock makes, and the bright dot is the rock itself. Drag the diameter until the rings match. Then look at the iridium. The 1980 sum used 8 nanograms, from Gubbio alone; the mean of 52 sites is now 55.
ctl.d: Diameter of the asteroid
ctl.v: Speed at impact
ctl.a: Angle of impact (90° is straight down)
btn.pub: 12 km
btn.ir: Iridium in 1980 (8 ng)
btn.ir2: Iridium now (55 ng)
btn.fit: Match the crater
cv.aria: A crater seen from above, compared with dashed rings for the real one, with the asteroid in the middle
cv.real: real crater
cv.yours: your crater
cv.rock: asteroid
read.e: Energy (joules)
read.sun: Same as Earth’s sunlight for
read.c: Crater diameter
read.ir: Iridium per cm²
say.small: <em>Too small</em> by this formula: a crater of only {c} km. Make the rock larger or faster.
say.fit: <em>The crater matches</em>: {c} km. But if 22% of the rock spread worldwide, it would leave {i} ng of iridium, and the mean is only 55. The formula asks for too large a rock.
say.big: <em>Too big</em>: a crater of {c} km.
say.ir: <em>The iridium matches</em> Gubbio, but the crater is only {c} km wide. One site cannot stand for the world.
say.ir2: This matches <em>today’s world mean of 55 ng</em>, with a crater of {c} km. Finer computer simulations dig the real crater with a rock of about this size.
:::

At 20 km/s and an angle of 60°, this formula wants a rock {=ch4.d180} to {=ch4.d200} km across to dig a crater of 180 to 200 km. The iridium of 1980 asked for only about 7. Why so far apart? Because neither end is firm:

- **The iridium figure was too small.** The 8 nanograms came from Gubbio alone. The mean of 52 sites is now 55 ± 3 nanograms per square centimetre <span class="tag ob">Measured</span>, and the same sum then gives {=ch4.ir55} km. A guess is still hidden in it, that 22% of the rock spread around the world. If all of it did and none was lost, {=ch4.irall} km would be enough. {#z1}
- **The crater figure is probably too large.** Nobody knows the speed. At 12 km/s the formula wants {=ch4.slow1} to {=ch4.slow2} km, at 30 km/s only {=ch4.fast1} to {=ch4.fast2}. A flatter angle also calls for a larger rock. And the formula itself seems to ask too much here: a 3D simulation of 2020 dug a crater of this size with a 17 km rock at 12 km/s, while the formula gives that rock only {=ch4.c17} km. {#z2}

A review of 2022, working from simulations, puts the rock at about 12 to 14 km, for 18 km/s and 45° to 60° <span class="tag mo">Modelled</span>. When you see 10, 12 or 15 km elsewhere, the difference comes from assumptions like these. The shape of the crater suggests that the rock came from the north-east at a steep angle of 45° to 60° <span class="tag mo">Modelled</span>.

A rock 12 km across at 20 km/s carries about as much energy as all the sunlight the Earth absorbs in {=ch4.sun} days, released in an instant.

The formula is stretched from experiments and smaller craters. Its leading constant alone is uncertain by a factor of 0.8 to 1.5, and it ignores the sea water and thick limestone at the site. It can tell you “ten-odd kilometres”. It cannot tell you 12 or 17. {.take}

## What happened in the first hours and days after the asteroid hit? {#ch5}

::: strings
toc: The first hours and days
:::

Within a day, earthquake waves, sea waves and falling debris carried the disaster from one spot to places thousands of kilometres away. {.law}

::: diagram dg-hours keys=dg.hours
cap: Figure 4. What happened when. The steps are not evenly spaced: the time grows enormously from top to bottom. Red marks the day of the impact, gold what came after.
aria: Six moments from top to bottom: a deep hole within tens of seconds, the sea returning within an hour, a distant river sloshing within an hour, the tsunami coming back within a day, darkness and cold for months to years, and slow recovery.
t1: Tens of seconds
e1: A deep hole opens, then collapses
t2: Within an hour
e2: The sea pours back into the crater
t3: Within an hour
e3: A river 3,000 km away sloshes
t4: Within a day
e4: Tsunami returns; 130 m of debris
t5: Months to years
e5: Darkness and cold
t6: From 100,000s of years
e6: Slow recovery
:::

The core from the crater keeps a good record of day one. Within tens of seconds the ground was torn open into a temporary hole 40 to 50 km in radius, which then collapsed into the shape we see. The sea came back within 30 to 60 minutes. By the end of the day about 130 metres of material had piled up in the crater. The rocks around there are full of gypsum, which contains sulphur, yet the core has almost none; most of it probably turned to vapour and escaped. We will need that clue in chapter 6.

In one model the tsunami began with up to 30,000 times the energy of the 2004 Indian Ocean tsunami and scoured the sea floor more than 10,000 km away <span class="tag mo">Modelled</span> <span class="tag as">Abstract only</span>. The earthquake from the impact would have been about magnitude {=ch5.quake}, by the model of chapter 4.

**The last hour of a river.** At Tanis in North Dakota, about 3,000 km from the crater, lies a jumbled bed of mud with fish and branches mixed together, and tiny glass beads from the impact stuck in the gills of the fish. A paper of 2019 argues that earthquake waves arrived first and set the water rocking like a bath, burying everything within an hour.

**What season was it?** A study of 2022 looked at the bones of these fish, which carry seasonal bands rather like tree rings. The bands stop in spring. Spring in the northern hemisphere is when many animals breed. In 2021 another team had also arrived at spring or early summer <span class="tag as">Abstract only</span>. Both teams used the same site. So spring is likely, and a second site has yet to confirm it.

The isotope data of the 2021 paper have been disputed, and there is a public record. In December 2022 the journal added a note saying that the reliability of the data was in question and that it would act once the matter was resolved; the note was still there in December 2026. In December 2023 the university that investigated reported that no data had been fabricated. It did find several instances of poor practice in how the isotope data were managed and presented, which together counted as research misconduct under its code, and said that they did not invalidate the paper’s conclusions. In 2024 critics, among them authors of the 2022 study, pointed out in print that the raw data and the laboratory were not given. In August 2025 the university said the measurements had been redone and that the new data supported the original findings. The 2022 study rests on separate data.

**Did the whole world burn?** <span class="tag di">Disputed</span> Debris falling back from space heats the air. In 2013 one team calculated that it grew hot enough to set the world’s vegetation alight, so that anything not underground or under water died that day <span class="tag as">Abstract only</span>. In 2020 another team studied the soot and concluded that much of it came from the burnt rock of the crater, and that wildfires came later and mattered less <span class="tag as">Abstract only</span>.

Nobody doubts that the first day killed enormous numbers of living things in and around the Americas. But far away, most species that vanished did not vanish on that day. {.take}

## How cold and dark was the impact winter? {#ch6}

::: strings
toc: The dark and the cold
:::

Whatever blocks the sunlight, once thrown high enough, spreads around the whole globe and takes years to clear. {.law}

An overcast day is not the same as darkness. Plants still grow under thick cloud. But once light falls below 1% of normal, the drifting plants of the sea use up more than they make. After the impact the sky crossed that line, at least for a while.

What blocked the light? Three things have been proposed, each with its supporters:

::: diagram dg-sky keys=dg.sky
cap: Figure 5. Three ways to block the Sun. Soot and fine dust absorb or stop the light, so the ground is very dark. Droplets of sulphur compounds throw light back into space, so it is less dark but colder. Arrow widths are schematic.
aria: Three columns: soot, sulphur, dust. Sunlight comes from above; the arrow that gets through soot and dust is thin, the one through sulphur haze is thicker, and part of the light bounces back.
soot: Soot
sul: Sulphur haze
dust: Fine dust
soot2: very dark
sul2: dim, very cold
dust2: very dark
sun: sunlight
ground: ground
:::

- **Soot.** A climate model of 2017 was given 15 billion tonnes of soot. Photosynthesis stopped for more than a year, and the average cooling was 28 °C on land and 11 °C at sea <span class="tag mo">Modelled</span>. That much soot needs fires around the world. A 2020 study of the crater puts the soot from the struck rock itself at 0.75 to 2.5 billion tonnes <span class="tag as">Abstract only</span>. {#s1}
- **Sulphur.** Another model of the same year used sulphur alone. The world cooled by at least 26 °C on average, stayed below freezing for 3 to 16 years and took more than 30 years to recover <span class="tag mo">Modelled</span> <span class="tag as">Abstract only</span>. How much sulphur was released keeps being revised. An impact simulation of 2017 gave 325 billion tonnes; new measurements on the core in 2025 gave 67 billion (a wide margin, ± 39 billion), a fifth as much. The authors say this may mean a milder winter. The cooling model above followed older estimates, about 76 to 127 billion tonnes, which are not so far from the new one. The 2022 review from chapter 4 adds that if most of the sulphur came out as sulphur trioxide it would have fallen within days, and the winter might have lasted only months. {#s2}
- **Fine dust.** A study of 2023 measured the finest grains in the bed at Tanis. It found that powdered rock could stay up for well over ten years, shut down photosynthesis for almost two, and cool the surface by up to 15 °C <span class="tag mo">Modelled</span>. The same review notes that this model does not let the grains stick together; in another model, iron-rich grains clumped and were gone in a few months. {#s3}

All three were probably there. The argument is over which mattered most <span class="tag di">Disputed</span>.

The model below shrinks the Earth to two “boxes”, land and sea, each with its own store of heat. Block part of the sunlight and watch the temperature fall.

::: lab ch6-model
model.title: Cover the sky and watch land and sea cool
model.how: The upper graph is the sunlight reaching the ground, the lower one the change in temperature. Switch between the three veils first. Then lower “how much”, since nobody is sure of the true amount, and see how much milder the winter gets. The second slider sets when the light returns.
kind.lbl: What blocks the light
kind.soot: Soot
kind.sulphur: Sulphur
kind.dust: Fine dust
ctl.much: How much (share of the published case)
ctl.life: Time for the veil to thin to about a third
btn.zero: Back to the published case
cv.aria: Sunlight at the ground, land temperature and sea temperature over twenty-five years
cv.light: Sunlight (share of normal)
cv.temp: Change in temperature (°C)
cv.x: Years after the impact
cv.land: land
cv.sea: sea
read.dark: Light below 1% for
read.land: Coldest on land
read.sea: Coldest at sea
read.half: Half the chill gone after
never: never
say.dark: For {d} there is <em>too little light to grow anything</em>. The sea reacts slowly and stays cold for years after the light is back.
say.dim: The sky is <em>never fully dark</em>, so plants still get light, but the cold comes all the same: up to {g} on world average.
say.mild: Cooling stays under 10 °C on average: <em>a milder winter</em>. The sea steadies the temperature.
:::

In the starting case, soot, the land cools by {=ch6.land} °C and the sea by {=ch6.sea} °C, close to the 28 and 11 of the big model above. That proves nothing, because I tuned all three veils to published results. The real check is a different one. If sunlight is 5% weaker for good, this little model cools the world by {=ch6.d5} °C, and at 10% by {=ch6.d10} °C. A full climate model of 2020 gives 7.5 and 18.8 °C. The small model runs too cold, by more than a third in the first case and about a tenth in the second, so take its degrees as rough. Its sensitivity comes from [[why-the-planet-warms#ch5|why the planet warms]] and was not changed for this test.

Has anyone measured this winter? In sediment from an ancient sea floor in Texas, the surface water cooled by up to 7 °C <span class="tag ob">Measured</span>. That is less than in the models, but sediment stirs years and centuries together, which smooths out a short, sharp cold spell.

“How much” thickens or thins the veil in proportion, which is my simplification. Two boxes have no seasons, clouds or continents, and they leave out the carbon dioxide the impact released. In the sulphur case the figure for land is too large; use the world average instead. The model is good for comparing the three veils, not for asking how cold one particular place got. {.take}

## Why did birds, crocodiles and mammals survive but not dinosaurs? {#ch7}

::: strings
toc: Why did some survive?
:::

The food web fell from the bottom. Animals that depended on fresh plants ran out first; those that lived on dead leaves, seeds and mud had, in effect, a storeroom. {.law}

A restaurant that buys fresh food every morning shuts three days after deliveries stop. Next door is a cellar full of dried food that will last for months. When the sky went dark, food webs had both kinds of kitchen.

::: diagram dg-web keys=dg.web
cap: Figure 6. Two food chains. The upper one lives on today’s sunlight, the lower one on a store of dead matter. When the light goes out, the upper chain loses its income at once, while the lower one can live on savings.
aria: Upper row: sunlight, plants, plant-eaters, big hunters, with the first arrow crossed out. Lower row: dead leaves and mud, insects and snails, small hunters, with the arrows intact.
sun: sun
plant: plants
herb: plant-eaters
hunt: big hunters
dead: dead leaves
bug: bugs, snails
small: small hunters
cut: cut
store: a store
:::

Size made it worse. Each step up a food chain keeps only a small part of the energy ([[energy-pyramid#step1|the energy pyramid]]), so large animals were few to begin with and needed a lot of ground. They were the first in trouble. Take away one species and a food web often holds ([[food-web#step2|what happens when one goes]]). Take away the bottom, and it does not.

::: lab ch7-model
model.title: Turn off the sunlight and see which chain breaks
model.how: Every amount is measured against its normal level, 1. The shaded block is the darkness. Start with the 18 months shown: both steps of the green chain are gone and the brown chain holds. Then shrink the store, or shorten the darkness to 3 months. A group that falls to 1% of normal counts as extinct.
ctl.dark: How long it stays dark
ctl.store: Dead matter in store (months of plant growth)
btn.short: 3 months dark
btn.long: 18 months dark
btn.poor: Small store
cv.aria: Plants, plant-eaters, big hunters, insects and snails, and small hunters over time, with the dark period shaded
cv.x: Months after the impact
cv.y: Amount (normal = 1)
cv.dark: dark
cv.p: plants
cv.h: plant-eaters
cv.k: big hunters
cv.b: bugs, snails
cv.w: small hunters
read.h: Plant-eaters
read.k: Big hunters
read.b: Bugs, snails
read.w: Small hunters
alive: survive
gone: gone in month {v}
say.none: <em>Everyone gets through.</em> Bodies and stores can bridge a short darkness.
say.green: The green chain is broken; the brown chain <em>lives on its store</em>. Plants grow back from seeds and roots.
say.top: Only the <em>big hunters</em> are gone. They sit at the top, were fewest, and ran out first.
say.both: Even the store <em>was not enough</em>. If it stays dark too long, the cellar is emptied too.
:::

With the starting settings the big hunters vanish in month {=ch7.k} and the plant-eaters in month {=ch7.h}, while the insects, snails and small hunters live. With only 6 months of food in store, the small hunters are gone in month {=ch7.w} as well.

I set all the rates of eating, burning and growing; none was measured. So I ran the model 1,000 more times, changing every rate at random by up to 30%. The green chain broke first every time, but the whole brown chain came through in only about two thirds of the runs. What holds up is the order, not who is sure to survive.

Do real fossils look like this? In eastern Montana, one count, corrected for sampling, has about 90% of freshwater species surviving and only about 12% of land species <span class="tag as">Abstract only</span>. Food webs in rivers and lakes largely start from rotting leaves. That points the same way as the model, though a model cannot prove the cause.

Here are the other clues, from firmest to weakest:

- **Being small.** Solid: on land hardly anything above 5 to 10 kg survived, with few exceptions. The reason makes sense, since a small body needs little food and small animals are many. {#w1}
- **Living in fresh water, or eating dead matter, or eating anything.** Fairly solid, with support from both fossil counts and models of food webs. {#w2}
- **Eating seeds.** Plausible, on indirect evidence. Seeds can last in the soil for decades, and the birds that survived had toothless beaks. Some therefore propose that seeds carried birds through <span class="tag as">Abstract only</span>; others are not convinced. {#w3}
- **Not living in trees.** Forests collapsed over wide areas. The early birds that depended on trees were lost, and the survivors were more like ground birds <span class="tag as">Abstract only</span>. {#w4}
- **Digging or diving.** It makes sense as shelter from the heat of the first day. But few fossils tell us directly that a given species was in a burrow at the time. {#w5}

Do not forget luck. Within the same group some species came through and others did not, and often nobody can say why.

The model has just five “parts to play”, and I set the extinction line too. Do not take its months literally. The point to keep is that a store of food buys time. {.take}

## Was it volcanoes or an asteroid that killed the dinosaurs? {#ch8}

::: strings
toc: Volcanoes or an asteroid?
:::

India’s volcanoes erupted for hundreds of thousands of years, overlapping the extinction. But in climate records from around the world, the sudden change that falls exactly at the extinction is the impact. {.law}

A patient already has a bad cough and is then hit by a car. An inquest has to separate two questions: how bad was the cough, and how fast was the car? The cough is the **Deccan Traps** of India, sheet upon sheet of lava that poured out in less than a million years.

::: diagram dg-deccan keys=dg.deccan
cap: Figure 7. The same volcanoes, in two timetables published in the same issue of a journal in 2019. The upper one has four pulses, one of them a few tens of thousands of years before the impact. In the lower one eruption is continuous, with about three quarters of the lava after the impact. Block sizes are schematic, not measurements.
aria: Two time strips with a red line for the impact. The upper strip has four separate blocks, one just before the line. The lower strip is a continuous band, most of it after the line.
a: Four pulses (uranium–lead)
b: Continuous (argon)
hit: impact
before: earlier
after: later
:::

Both teams measured with care, and they disagree <span class="tag di">Disputed</span> <span class="tag as">Abstract only</span>. The first team says that one great pulse began tens of thousands of years before the impact, and that both volcanoes and impact belong among the causes. The second finds that the climate swings before the impact fall in the stretches with the least lava, so either the gas did not keep step with the lava or those swings had another cause. The argument turns on some tens of thousands of years. For rock 66 million years old, that is close to the limit of dating.

So try another way: leave the lava and look at the climate.

- In 2020 one team combined records of temperature and carbon from sea floors around the world. The warming that fits gas from the volcanoes began and ended **before** the impact <span class="tag as">Abstract only</span>. {#d1}
- In 2024 another team used molecules in brown coal from the western United States as a thermometer. The volcanoes had warmed the land by about 3 °C; some 30,000 years before the impact came a brief cooling of about 5 °C; and temperatures were **back to normal** before the extinction <span class="tag as">Abstract only</span>. {#d2}
- A climate model of 2020 finds that volcanoes alone would have left dinosaurs places to live; the darkness of the impact would not. Carbon dioxide from the volcanoes may even have shortened the winter a little <span class="tag mo">Modelled</span>. {#d3}

In 2010 a panel of 41 specialists reviewed twenty years of research and concluded that the impact triggered the extinction <span class="tag as">Abstract only</span>. That is the majority view today, though not everyone’s. Keller holds that volcanoes played the main part. One reason given is that the oldest glass beads from the impact, in north-eastern Mexico and Texas, lie 100,000 to 150,000 years before the extinction, so the impact came too early. The dating of 2013 puts the two within 32,000 years. In that same paper Paul Renne and colleagues suggest that ecosystems were already near breaking point and the impact was the final push <span class="tag as">Abstract only</span>.

**Were dinosaurs on the way out already?** <span class="tag di">Disputed</span> There are two camps, often using the same fossils:

- In decline: statistical studies of 2016 and 2021 say that new species were appearing more and more slowly; the 2021 paper puts the start at about 76 million years ago <span class="tag as">Abstract only</span>. {#e1}
- Not in decline: two studies of 2025 disagree. In one, less rock of the right age is exposed in North America, so the drop is mostly in what we can find. In the other, dinosaurs in New Mexico were still varied during their last 400,000 years <span class="tag as">Abstract only</span>. {#e2}

This is the old question from chapter 2: fewer fossils, or fewer dinosaurs? In 2024 a team tested this kind of statistics and found that the answer depends heavily on what the model assumes at the start <span class="tag as">Abstract only</span>.

A careful summary: without the impact there is no sign that dinosaurs would all have disappeared at that moment. The volcanoes are the background, and how much they added is not settled. For how one large eruption can cool the globe, see [[why-volcanoes-erupt#ch9|Why Do Volcanoes Erupt?, chapter 9]]. {.take}

## What were the five mass extinctions, and which was the worst? {#ch9}

::: strings
toc: The five mass extinctions
:::

Five extinctions stand out in the past 500 million years. The one at the end of the Permian was the worst; the one that took the dinosaurs is the most famous, not the largest. The culprits differ, but the usual accomplice is the same: a climate changing too fast. {.law}

::: diagram dg-five keys=dg.five
cap: Figure 8. Sea-animal genera lost in the five extinctions. Gold is a summary of 2011; blue is an estimate of 2016 that takes out ordinary, everyday extinction. The 2016 study did not cover the end of the Triassic. The two Devonian bars are different events: gold is the end of the Devonian (359 million years ago), blue the earlier end of the Frasnian age (about 372 million). These are genera, not species.
aria: Five pairs of bars. End-Ordovician 57% and 46%, late Devonian 35% and 18% (two different events), end-Permian 56% and 62%, end-Triassic 47%, end-Cretaceous 40% and 39%.
ord: End-Ordovician
dev: Late Devonian
per: End-Permian
tri: End-Triassic
kpg: End-Cretaceous
ma: million years ago
k1: 2011
k2: 2016
axis: Genera lost (%)
:::

- **End-Ordovician, about 443 million years ago.** An ice age came and went, and sea level fell and rose with it. For how often ice ages come, see [[what-causes-ice-ages#ch1|What Caused the Ice Ages?, chapter 1]]. {#x1}
- **Late Devonian, about 360 to 370 million years ago.** Long drawn out. Cooling and seas short of oxygen both played a part; its causes are the least clear. In Figure 8 the gold and blue bars cover two different pulses, so their lengths cannot be compared directly. {#x2}
- **End-Permian, 251.9 million years ago.** Vast eruptions in Siberia, at least about 3 million cubic kilometres of magma, some of it forced into layers with coal and salt, which baked and gave off huge amounts of gas. The seas grew hot, acid and short of oxygen. The main phase lasted only about 60,000 years (give or take 48,000) <span class="tag as">Abstract only</span>. A model of 2018 finds that warming and loss of oxygen can explain more than half of the losses at sea <span class="tag as">Abstract only</span>. {#x3}
- **End-Triassic, about 201 million years ago.** Volcanoes along the split that became the Atlantic. It set the stage for the dinosaurs’ long rule <span class="tag as">Abstract only</span>. {#x4}
- **End-Cretaceous, 66 million years ago.** An impact, plus volcanoes whose share is disputed. {#x5}

In the gold bars of Figure 8 the end-Ordovician and the end-Permian are almost level. The Permian counts as the worst because of the species worked out from them (96% in the 2011 summary, about 81% in the recount of 2016) and because of the blue bars.

Only the last of the five has an accepted impact. Extinction by volcano has happened more than once; extinction by impact is the exception.

**How does anyone count “76% of species”?** Nobody did. A species is often known from one or two fossils, so counting species is hopeless, and people count genera. Then they work backwards. A genus is lost only when every one of its species is dead, so the loss of species is always larger than the loss of genera. How much larger depends on how many species a genus usually has.

::: lab ch9-model
model.title: From lost genera back to lost species
model.how: Across: genera lost. Up: the species loss worked out from it. The curve assumes that every species lives or dies by its own luck. The gold dots are the five extinctions in the 2011 summary. Change the number of species in an average genus and see how different the answer gets for the same loss of genera.
ctl.g: Genera lost
ctl.n: Species in an average genus
pick.lbl: Jump to
pick.ord: Ordovician
pick.dev: Devonian
pick.per: Permian
pick.tri: Triassic
pick.kpg: Cretaceous
cv.aria: Curve of species lost against genera lost, with the five mass extinctions marked
cv.x: Genera lost (%)
cv.y: Species lost (%)
read.g: Genera lost
read.s: Species, worked out
read.f: Families, same method
say.same: {g} of genera means about {s} of species. <em>Both numbers describe the same extinction</em>; they count different things.
say.few: When a genus has only one or two species, the two numbers are <em>almost the same</em>.
say.per: The 96% for the Permian lies <em>above the curve</em>. It lumps two extinctions together; a recount in 2016 gives about 81%.
:::

If {=ch9.g}% of genera are lost, an average of 4 species per genus gives {=ch9.s4}% of species, and 8 per genus gives {=ch9.s8}%. In this model the two published figures, “two thirds” and “76%”, correspond to about 4 and 8 species per genus. The papers’ own methods are finer, and one of them also takes out ordinary extinction. So when you meet a percentage, ask three things. Species, genera or families? Which living things? How was it worked out?

The curve has another weakness. It lets each species of a genus take its own chance, while in life close relatives often die or survive together. A count of bivalve shellfish published in 2025 puts this to the test: they lost 61% of genera and 22% of families. From 61% of genera the curve predicts {=ch9.fam}% of families, which is too many.

Even the number five is contested. A review of 2023 finds no clean line between these five and other large extinctions, and no reliable way to know the loss of species. Think of them as the five highest peaks in a range, not as five islands. {.take}

## Are we in a sixth mass extinction? {#ch10}

::: strings
toc: A sixth mass extinction?
:::

The rate is already far above normal. The total is still far below the mark. Whether this is “the sixth” depends on whether you ask how fast we are going or how far we have come. {.law}

A car has just set off at 200 km an hour. Has it arrived? No. Is it going too fast? Yes. Both are true, and quarrels start when one person means the speed and the other the distance.

**Distance.** For palaeontologists a mass extinction means losing more than three quarters of species in a geologically short time. The extinctions confirmed by the International Union for Conservation of Nature (IUCN) are far below 1% of known species. The list of 2020 had 882 since the year 1500, about 0.04% of some two million known species. But that list has large gaps, because nobody has checked most invertebrates. One estimate, stretched from land snails, is that 7.5% to 13% may already be gone; it leans heavily on that stretch <span class="tag mo">Modelled</span>.

**Speed.** Species die out in ordinary times too. The unit is the number lost per million species per year. The usual estimates run from 0.1 to 1. Fossil mammals give about 2, which is on the high side, so comparing with it gives cautious multiples; one study argues that the truth is nearer 0.1 <span class="tag as">Abstract only</span>. The expected number is easy to work out:

**expected extinctions = normal rate × number of species × years ÷ 1 million**

With 39,223 species of vertebrates, 114 years and a rate of 2, we expect {=ch10.exp}. The number on record since 1900 is 198.

::: lab ch10-model
model.title: How many species should have died out by now?
model.how: Each dot is one species. Green dots are the losses expected at the normal rate, red dots those recorded from 1900 to 2014. Change the group and what is counted. Then change the normal rate, the number people argue about most, and see how much the conclusion depends on it.
grp.lbl: Animals
grp.mam: Mammals
grp.bird: Birds
grp.amph: Amphibians
grp.vert: All vertebrates
cnt.lbl: What to count
cnt.ex: Confirmed extinct
cnt.cons: Plus possibly extinct and extinct in the wild
ctl.back: Normal rate (per million species a year)
cv.aria: Expected and recorded numbers of extinct species, shown as dots
cv.exp: expected
cv.seen: recorded
read.exp: Expected
read.seen: Recorded
read.ratio: Faster than normal by
read.share: Share of this group
read.t: Time to lose 75% at this rate
say.main: About <em>{r} times</em> the normal rate, yet only {s} of this group is gone so far. That it is fast is true. That it is far from three quarters is also true.
:::

Even with a high normal rate, and counting only confirmed extinctions, the pace is {=ch10.ratio} times normal. Adding species that are possibly extinct makes it {=ch10.ratio2} times. A lower normal rate gives far larger multiples, which is where the familiar “a thousand times” comes from <span class="tag as">Abstract only</span>. One more caution: a rate counted over a century and a rate averaged over millions of years are not measured with the same ruler.

How far off is a mass extinction, then? At the average pace since 1900, mammals would need about {=ch10.t} years to lose 75% of their species. A calculation of 2011 put the question differently: if every species now listed as threatened were gone within a century, and losses went on at that pace, amphibians would reach 75% in about 240 years and birds in about 540. That is an “if”, not a forecast.

A few facts belong together here:

- In July 2026 the IUCN Red List covered 175,909 species, of which 49,505 were threatened. The species assessed are not a random sample, so do not apply that share to all of life. {#i1}
- A study of 2025 counted 102 genera lost in 500 years. Most lived on islands, and losses have slowed in the past hundred years. The same authors say that every extinction caused by people should still be prevented. {#i2}
- Extinctions on islands were mostly the work of introduced species; for species in danger today the greatest threat is the loss of habitat. The causes have changed, so the old curve cannot simply be extended. {#i3}

So we are not inside a completed mass extinction, but the pace is one that could lead there. Unlike an impact, this pace can be changed. {.take}

## Could an asteroid hit Earth again, and could we stop it? {#ch11}

::: strings
toc: Who is watching the sky?
:::

Nearly all the big ones have been found and none is on its way. More than half of the middle-sized ones have not. To push one aside, what matters most is time. {.law}

::: diagram dg-dart keys=dg.dart
cap: Figure 9. What DART did. The spacecraft hit the small moon head-on, so that it now circles closer in and a little faster. The debris flying off pushed it at least as hard as the spacecraft did. Not to scale.
aria: The larger asteroid Didymos in the middle, its small moon on a dashed orbit, a spacecraft arriving from the opposite direction, debris spraying out, and a new orbit slightly inside the old one.
big: Didymos
moon: moon
ship: spacecraft
spray: debris
old: old orbit
new: new orbit
:::

**How many have been found?** By December 2025 NASA counted 39,123 known near-Earth asteroids. Of those wider than one kilometre, 873 were known and about 50 were thought to be missing. Of those wider than 140 metres, 11,343 were known and about 14,000 were still to be found. Rocks of that size cannot do what happened to the dinosaurs, but they could wreck a region.

**Will one hit?** The DART paper of 2023 states that no known asteroid threatens the Earth for at least the next century, and adds in the same sentence that the list is incomplete. Apophis, a few hundred metres wide, will fly past at about 32,000 km on 13 April 2029 and will miss. 2024 YR4, which caused worry early in 2025, was first ruled out for the Earth and then, in March 2026, for the Moon as well. A warning that is raised and later withdrawn means the system is working.

**Can we push one aside?** On 26 September 2022 NASA’s DART spacecraft, 579 kg, struck the moonlet Dimorphos, about 150 metres wide, at 6.1 km a second. The time it takes to go round fell by 33 minutes; the impact alone was expected to give only about 7 <span class="tag ob">Measured</span>. The rest came from the debris. The moonlet’s speed changed by 2.7 millimetres a second; by [[momentum-collision#step2|conservation of momentum]] the spacecraft alone could give only {=ch11.bare} to {=ch11.bare2}, depending on how heavy the moonlet really is.

A measurement of 2026 goes further. The blow also changed the speed of the whole pair around the Sun, by 11.7 micrometres a second. It is the first time people have altered the path of a body around the Sun. Europe’s Hera probe arrived in November 2026 to study the crater and weigh the moonlet.

**Would that be enough?** As a rough sum along a straight line, moving an asteroid aside by one Earth radius in ten years takes a change of about {=ch11.need} centimetres a second. DART’s change to the moonlet was a fraction of that, and the moonlet is only 150 metres wide. So the most valuable thing is time: twenty years of warning halves the push you need. NEO Surveyor, a telescope built to find dark asteroids, is due for launch in September 2027 at the earliest. Nobody has ever tried to push anything larger. Fortunately none of the known ones is on its way.

**How to use this essay.** Next time you read that “the mystery of an extinction is solved”, ask four questions:

- Does it count species, genera or families, and for the whole world or one place? (Chapter 9) {#q1}
- How common were the fossils before the last one? (Chapter 2) {#q2}
- Is the error in the dates larger than the gap they are meant to resolve? (Chapter 8) {#q3}
- Was it measured or modelled, and who chose the settings? (Chapter 6) {#q4}

**Still open in 2026:** whether sulphur, soot or dust did most of the work; whether the dark lasted months or two years; whether the heat of the first day set the world’s forests on fire; how much the Deccan volcanoes added; and how dinosaurs outside North America fared in their last few hundred thousand years. On the last point we have the least to go on, since most of what we know about the land comes from western North America. {#open}

In one sentence: an asteroid struck one place and dimmed the sky for years, and what broke was the food supply of the whole world, so those with something in store and a small appetite were the ones who left descendants. {#sum .sum}

::: footer
**Sources.** Size of the extinction and the five mass extinctions: A. Barnosky and others, *Nature* (2011); S. Stanley, *PNAS* (2016); C. Marshall (2023); S. Edie and others, *Science Advances* (2025, bivalves); G. Bravo and others (2025, land-living crocodile relatives and body size); N. Longrich and others (2011, 2016, abstracts); P. Wilf and others (2023, plants); University of California Museum of Paleontology (birds as dinosaurs). Last fossils: T. Lyson and others (2011); C. Marshall and P. Ward (1996, abstract); P. Signor and J. Lipps (1982, abstract). Iridium: L. Alvarez, W. Alvarez, F. Asaro and H. Michel, *Science* (1980); J. Smit and J. Hertogen, *Nature* (1980, abstract); J. Smit’s own recollection (2012); C. Officer and C. Drake (1985, abstract); Lawrence Berkeley Laboratory. The crater: A. Hildebrand and others (1991, abstract); Lunar and Planetary Institute (the discovery); *AAPG Explorer* (article on Penfield); J. Morgan and others (2022, review); S. Gulick and others (2019); G. Collins and others (2005, 2020); P. Renne and others (2013, abstract); S. Goderis and others (2021, abstract); P. Schulte and others (2010, abstract); M. Fischer-Gödde and others (2024, abstract); G. Makhatadze and others (2026, abstract). The first days: R. DePalma and others (2019; 2021, abstract); M. During and others (2022); editor’s note, *Scientific Reports* (2022); University of Manchester statement (2023, updated 2025); M. During and others (2024, abstract); M. Range and others (2022, abstract); D. Robertson and others (2013, abstract); S. Lyons and others (2020, abstract). The winter: C. Bardeen and others (2017); J. Brugger and others (2017, abstract); C. Senel and others (2023); K. Rodiouchkina and others (2025); J. Vellekoop and others (2014); A. Chiarenza and others (2020). Survivors: P. Sheehan and D. Fastovsky (1992, abstract); J. García-Girón and others (2022); D. Larson and others (2016, abstract) and the Royal Ontario Museum; D. Field and others (2018, abstract). Volcanoes and decline: G. Keller’s research page at Princeton; B. Schoene and others, C. Sprain and others (2019, abstracts); P. Hull and others (2020, abstract); L. O’Connor and others (2024, abstract); M. Sakamoto and others (2016), F. Condamine and others (2021), C. Dean and others (2025), A. Flynn and others (2025) and B. Allen and others (2024), all abstracts. End-Permian: S. Burgess and others (2014, abstract); S. Burgess and S. Bowring (2015); J. Penn and others (2018, abstract). Extinction today: G. Ceballos and others (2015); R. Cowie and others (2022); J. De Vos and others (2015, abstract); S. Pimm and others (2014, abstract); J. Wiens and K. Saban (2025); IUCN press release (July 2026). Asteroids: NASA (counts of December 2025; Apophis; NEO Surveyor); European Space Agency (2024 YR4); R. Daly and others, C. Thomas and others, A. Cheng and others, *Nature* (2023); R. Makadia and others (2026, read in part); German Aerospace Center (Hera, November 2026). The full list with links is in BRIEF.md in the page’s source folder.

**Models.** Chapter 2: fossils at random heights, with the commonest kinds about nine times as common as the rarest. Chapter 4: the crater formula of G. Collins and others (2005), with iridium reckoned as in the 1980 paper. Chapter 6: two boxes of heat, land and sea; the thickness, lifetime and cooling power of the three veils were tuned by this page to published results. Chapter 7: five groups of living things and one store of dead matter, with all rates set by this page. Chapter 9: genus sizes follow a log-series, and species die independently. Chapter 10: figures of Ceballos and others (2015), with an adjustable normal rate.

Written by Claude Code (claude-opus-5-6). No palaeontologist has reviewed it yet.
:::
