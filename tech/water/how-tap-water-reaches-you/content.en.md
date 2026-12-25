---
lang: en
title: How Water Treatment and Water Towers Work: From River to Tap · A Hands-On Essay
desc: How is drinking water treated, how do water towers work, and is tap water safe to drink? Follow it from river to tap, with six models you can try.
---

::: strings
nav.back: ← Knowledge map
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.c: {v} °C
u.um: {v} µm
u.mm: {v} mm
u.m: {v} m
u.km: {v} km
u.mms: {v} mm/s
u.ms: {v} m/s
u.mh: {v} m/h
u.pct: {v}%
u.mgl: {v} mg/L
u.ct: {v} mg·min/L
u.min: {v} min
u.sec: {v} s
u.hour: {v} hours
u.day: {v} days
u.pd: {v} per day
u.m3: {v} m³
u.bar: {v} bar
u.floor: floor {v}
u.kpa: {v} m ({k} kPa)
none: none
:::

# How Water Treatment and Water Towers Work: From River to Tap {#hero}

::: strings
kicker: Technology · Water supply · A hands-on essay
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

You turn the tap and water comes.<br>Who made it clean, and who pushes it? {.sub}

**Tap water usually comes from a river, a reservoir or a well. A treatment plant makes the dirt clump, lets it settle, filters the rest through sand and disinfects the water. Pumps then send it into the pipes, and a water tower or a high reservoir holds some of it up in the air, so that gravity keeps the pressure on and water climbs to your floor by itself.** Is it safe to drink? That depends on two stretches. From the plant to your street, national standards and the utility are in charge, and there are test reports you can read. Inside the building, the pipes and tanks are different in every house. In the Netherlands people usually drink it straight; in China most families boil it first. Chapters 1 to 4 show how water is cleaned, chapter 5 explains the smell of chlorine, chapters 6 and 7 cover towers, pumps and pipes, chapter 8 looks at what can go wrong between the plant and the tap, chapter 9 answers the safety question, chapter 10 visits the frontier, and chapter 11 helps when your water is cloudy, brown or smelly. {.lead}

This essay was written by an AI. Numbers from the models are computed on the page; limits and statistics were checked against the sources listed at the end. It explains how things work and cannot judge the water in your home. Ask your water utility or health department about that, and a doctor about your health. For where used water goes, see [[where-wastewater-goes|How Sewage Treatment and Septic Tanks Work]]. {.note}

## Where does tap water come from? {#ch1}

::: strings
toc: Where does tap water come from?
:::

A treatment plant does not make water. It takes things out of it. The cleaner the source, the less there is to take out. {.law}

Rain falls, gathers into rivers and soaks into the ground. The [[water-cycle|water cycle]] does that part. People take over at the **intake**: a river bank, the deep end of a reservoir, or a well. In 2015, 61% of the water withdrawn for public supply in the United States came from rivers and lakes and 39% from the ground. For China I found no figure for tap water alone; counting farms and factories too, 82.5% of the water used in 2024 was surface water and 13.2% groundwater.

The two behave differently. Groundwater has crept through soil and sand, so it arrives already filtered. It is often clear, but it may carry dissolved iron, manganese or calcium. River and reservoir water changes: after a storm it can turn muddy within hours. That is why, as the US Centers for Disease Control and Prevention (CDC) puts it, surface water usually needs more treatment than groundwater.

::: diagram dg-train keys=dg.train
cap: Fig. 1. A common plant for surface water. The water passes each step from top to bottom. Every step removes one kind of thing and makes the next step easier. Not to scale.
aria: Flow chart: river or reservoir, coagulation, settling, filtration, disinfection, pump, water tower, your home, with the job of each step on the right.
src: River, lake
srcd: muddy, has microbes
coag: Coagulation
coagd: fine grains clump
sett: Settling
settd: big clumps sink
filt: Filtration
filtd: sand catches the rest
disi: Disinfection
disid: kills microbes
pump: Pumps
pumpd: give water energy
town: Tower, mains
townd: store, hold pressure
home: Your tap
homed: the last few metres
:::

The steps lean on each other. If settling is poor, the sand clogs quickly. If the water is still cloudy, the disinfectant cannot reach microbes hiding inside the particles. The World Health Organization (WHO) calls this the use of **multiple barriers**. No step has to be perfect. Each one stops a share, and different steps stop different things.

Not every plant looks like this. Very clean groundwater may need only disinfection, seawater has to lose its salt first, and some plants use membranes instead of sand. Why a city usually has just one water company is a question for economics: see [[why-a-few-firms-win#ch2|chapter 2 of that essay]]. {.take}

## Why doesn’t muddy water clear by itself? {#ch2}

::: strings
toc: Why doesn’t muddy water clear by itself?
:::

Small particles sink slowly, and the penalty is steep: a grain one tenth as wide sinks a hundred times more slowly. So make the grains clump first, then let them sink. {.law}

Scoop a glass of muddy river water and leave it on the windowsill. The sand is down in seconds, yet the water is still cloudy the next day. What stays up is clay, in grains about one micrometre across, a thousandth of a millimetre.

### How fast does one grain sink? {#h.stokes .sub3}

It is heavier than water, so it goes down. The water’s viscosity holds it back. A tiny grain reaches a balance almost at once and then sinks at a steady speed:

`v = Δρ · g · d² ÷ (18 · μ)`

Here v is the speed (m/s), Δρ is how much [[density|denser]] the grain is than water (kg/m³), g is 9.81 m/s², d is the diameter (m) and μ is the viscosity of water (Pa·s, about 0.001 at 20 °C). This is **Stokes’ law**.

**Try it once.** For clay, Δρ is about 1,650, and d is a millionth of a metre. 1,650 × 9.81 × 10⁻¹² ÷ 0.018 gives {=ch2.um} micrometres per second. Sinking 2 metres takes {=ch2.days} days. No plant can wait that long. Grains this small are also [[random-walks#ch3|knocked about at random]] by water molecules.

### Why don’t they clump on their own? {#h.charge .sub3}

Clay surfaces carry negative charge, and like charges repel, so two grains that come close are pushed apart. The plant adds a **coagulant**, usually a salt of aluminium or iron. Its positively charged products cancel the negative charge, and it also forms a fluffy solid that glues grains together. That step is **coagulation**. Then the water is stirred gently so that the grains keep bumping into each other and the clumps keep growing. That is **flocculation**, and the clumps are called **floc**. They look like snowflakes in the water.

::: diagram dg-charge keys=dg.charge
cap: Fig. 2. Left: all grains are negative and push each other away. Middle: the coagulant cancels the charge. Right: with gentle stirring, grains that touch stick, and grow into a loose clump. Not to scale.
aria: Three panels: scattered dots with minus signs, dots with plus-signed coagulant beside them, and dots gathered into one large clump.
a: They repel
b: Coagulant
c: Floc
:::

Floc is loose, and most of it is water. In one experiment with kaolin clay, its structure turned out to be fractal: the bigger, the airier. By that rule a 0.3 mm floc is only about {=ch2.dens} kg per cubic metre heavier than water. But it is 300 times as wide as a single grain, and the gain from d² beats the loss in weight. It sinks {=ch2.fmm} mm every second and covers 2 metres in {=ch2.fmin} minutes. In winter water is more viscous, and at 2 °C it takes {=ch2.fcold} minutes.

::: lab ch2-model
model.title: How fast does a clump sink?
model.how: Size runs along the bottom, sinking speed up the side, and each big step is a factor of ten on both. Choose “Single clay grain” and set the size to 1 µm. Switch to “Floc” and go to 300 µm. Then lower the temperature to see why winter is harder.
kind.lbl: Particle
kind.floc: Floc
kind.one: Single clay grain
ctl.d: Size
ctl.t: Water temperature
ctl.r: Tank load, m³ per m² per hour
cv.aria: Log-log chart: sinking speed of single clay grains and of floc rises with size; a dashed level line is the tank’s threshold
cv.x: size (µm)
cv.y: sinking speed (mm/s)
cv.one: single grain
cv.floc: floc
cv.tank: tank threshold
read.v: Sinking speed
read.t: Time to sink 2 m
read.c: Reaches the tank floor
say.all: Faster than the threshold: <em>all of it settles</em>.
say.part: Slower than the threshold: <em>only some</em> gets down in time. The sand filter has to catch the rest.
say.none: Far too slow: <em>almost all of it leaves with the water</em>. This is why the grains must clump first.
:::

### Why are settling tanks so wide and shallow? {#h.tank .sub3}

Water drifts slowly through the tank while the particles sink. Each one has to reach the floor before the water reaches the exit. Make the tank twice as deep, and the water stays twice as long, but the particles have twice as far to fall. The two cancel. What counts is **area**, not depth. The threshold speed is the flow divided by the surface:

`v₀ = Q ÷ A`

**Try it once.** A tank 45 m long and 20 m wide receives 0.5 m³ every second. 0.5 ÷ 900 is {=ch2.ratemm} mm per second, or {=ch2.rate} m per hour. Everything that sinks faster stays behind. Of anything slower, the share v ÷ v₀ stays.

::: diagram dg-tank keys=dg.tank
cap: Fig. 3. A settling tank from the side. Two particles enter at the same place. The fast one reaches the floor; the slow one leaves with the water. Not to scale.
aria: Side view of a long tank with flow from left to right; a steep path meets the floor, a shallow path leaves at the right end.
in: water in
out: to the sand filter
fast: big floc: reaches the floor
slow: small grain: too late
mud: settled mud, cleared away regularly
:::

The model assumes calm water, round particles, and floc whose looseness depends only on its size. Real tanks have eddies and short cuts, and floc goes on growing or breaking up as it falls. So plants choose the dose of coagulant by testing samples in jars, not from a formula. Too much is bad as well: WHO notes that leftover aluminium can make the water cloudy and discoloured. For when Stokes’ law holds, and why it fails for larger grains, see [[how-fluids-flow#ch8|Bernoulli's Principle, and Laminar vs Turbulent Flow, chapter 8]]. Oil drops rise by the same arithmetic; see [[why-oil-and-water-dont-mix#ch1|Why Don't Oil and Water Mix?, chapter 1]]. {.take}

## How can sand catch things smaller than its gaps? {#ch3}

::: strings
toc: How can sand catch things smaller than its gaps?
:::

A sand filter is not a sieve. Particles bump into grains along the winding way down, and stick. The largest and the smallest bump easily. The hardest to catch are one or two micrometres across. {.law}

After settling, the water sinks through a bed of sand, commonly with grains of 0.8 to 1.2 mm. Where three round 1 mm grains touch, the gap between them is about {=ch3.gap} micrometres wide. A bacterium measures about one. It passes through that gap like a cat strolling down a street forty metres wide. It is still caught, because it has to pass about a thousand layers of grains.

::: diagram dg-grain keys=dg.grain
cap: Fig. 4. Water flows round a sand grain, and particles have three ways to hit it. Big ones sink onto it, middling ones touch only if their path brushes the side, and tiny ones are knocked off their path by water molecules. Not to scale.
aria: A large round sand grain with streamlines bending round it and three particles that reach it by sinking, brushing past and wandering.
sand: sand grain
fall: sinks
touch: brushes
wander: wanders
:::

- **Sinking.** A big particle leaves the path of the water and lands on top of the grain, just as in the settling tank. {#t1}
- **Brushing.** A particle that follows the water still touches if its path passes within half its own width. {#t2}
- **Wandering.** A tiny particle is jostled by water molecules and drifts into the grain. The smaller it is, the farther it drifts. {#t3}

Add up the three chances, multiply by the depth of the bed, and you have the formula published by K.-M. Yao and colleagues in 1971:

`share left = exp( −1.5 · (1−ε) · α · η · L ÷ d )`

ε is the share of empty space (0.4 here), α the chance of sticking after a hit (0 to 1), η the chance of hitting one grain, L the depth of the bed and d the grain diameter (L and d in the same unit, so the exponent has none).

**Try it once.** Grains of 1 mm, a bed 1 m deep, water moving 10 m per hour, α = 1. For a floc of 20 µm, η is about 0.0045 and the exponent is −1.5 × 0.6 × 0.0045 × 1,000 = −4.1, so {=ch3.p20}% gets through. For a particle the size of a virus, 0.02 µm, it is {=ch3.psmall}%. For a single particle of 1 µm, it is {=ch3.p1}%. With these settings the hardest size is {=ch3.weak} µm.

::: lab ch3-model
model.title: Which size is hardest to catch?
model.how: Particle size runs along the bottom, a factor of ten per step. The curve shows how much is left after the sand; its peak is the hardest size. First move “chance of sticking” to the far left to see what happens without coagulant. Then try finer sand and slower water.
ctl.g: Sand grain diameter
ctl.l: Depth of the bed
ctl.u: Speed of the water
ctl.s: Chance of sticking after a hit
cv.aria: Curve: very small and very large particles are nearly all held back, with a peak at one to two micrometres
cv.x: particle size (µm)
cv.y: left (%)
read.a: 0.02 µm: left
read.b: 1 µm: left
read.c: 20 µm: left
read.w: Hardest size
say.stick: They hit but do not stick, so <em>large and small alike slip through</em>. Coagulation is not only for settling. It also makes the sand sticky.
say.weak: The peak sits at one to two micrometres, about the size of a single bacterium. So the plant <em>first makes them clump</em>, which moves them to the right side of the curve.
say.good: With fine sand and slow water, <em>most of even the hardest size is caught</em>. The price is faster clogging and a much larger filter.
:::

This curve shows why coagulation cannot be skipped. In spring 1993 the raw water at a plant in Milwaukee got worse, and coagulation and filtration became less effective. The cloudiness of the finished water rose to 1.7 NTU, the usual unit, when in the ten years before it had never passed 0.4. The CDC’s report estimated that about 403,000 people fell ill with diarrhoea caused by the parasite *Cryptosporidium* and about 4,400 went to hospital. The report also notes that the plant met every standard then in force.

The standards were later tightened. In the United States, water leaving the filters of such plants must now be at or below 0.3 NTU in 95% of each month’s measurements, and never above 1. People notice cloudiness only from about 4 NTU, so this job belongs to instruments.

The model treats particles as 50 kg/m³ heavier than water, which is my own setting. It covers only clean, fresh sand, and it underestimates real filters: particles that have stuck go on to catch others. That is why a filter is slightly worse just after washing and then improves. Later it clogs, and every few days it is washed by running water upwards through it. The measured range WHO lists is wide, from almost nothing to more than 99.9% removed, and much of the difference lies in how well coagulation was done. {.take}

## How is drinking water disinfected, and how much chlorine is needed? {#ch4}

::: strings
toc: How is drinking water disinfected?
:::

Disinfection depends on a product: concentration times time. Stronger and shorter, or weaker and longer, do much the same. {.law}

Filtered water looks clear but may still hold living microbes. The most common disinfectant is **chlorine**. It attacks microbes on contact and kills a fixed share in each stretch of time: a tenth are left, then a hundredth. Each extra zero is called “one log”. [[why-cooking-times-vary#ch9|Cooking chicken]] uses the same arithmetic, with temperature in place of concentration.

Engineers write it like this:

`CT = C · T, where T = V ÷ Q × discount`

C is the chlorine left when the water leaves the tank (mg/L), T the contact time (minutes), V the volume of the tank and Q the flow. The **discount** is there because some water takes a short cut. An empty tank is credited with only a tenth of the time, while one with walls that make the water wind back and forth can earn seven tenths.

**Try it once.** WHO asks for at least 0.5 mg/L still present after at least 30 minutes, at a pH below 8. That is a CT of 0.5 × 30 = {=ch4.whoct} mg·min/L. The tables of the US Environmental Protection Agency (EPA) say that at 10 °C, cutting viruses by four logs, to one in ten thousand, takes only 6. Bacteria are weaker still: WHO gives at most 0.08 for removing 99% at 5 °C, about {=ch4.bact} seconds at this strength. But for the cysts of *Giardia*, a parasite, at 10 °C and pH 7.5, 15 buys only {=ch4.whog} logs, or roughly {=ch4.whoshare}%.

::: lab ch4-model
model.title: How long must chlorine work?
model.how: Each step down leaves a tenth as many alive. The upright line is the time the water spends in the tank. Lower the temperature to 1 °C, then raise the pH to 9, and watch which line flattens. Then improve the tank’s inner walls.
ctl.c: Chlorine left at the exit
ctl.m: Volume divided by flow
ctl.t: Water temperature
ctl.p: pH
baf.lbl: Tank discount
baf.a: empty 0.1
baf.b: few walls 0.3
baf.c: average 0.5
baf.d: very good 0.7
cv.aria: Log chart: the line for viruses falls steeply, Giardia more gently, Cryptosporidium hardly at all; an upright line marks the contact time
cv.x: volume ÷ flow (min)
cv.y: still alive
cv.v: viruses
cv.g: Giardia
cv.k: Cryptosporidium
read.ct: Effective CT
read.v: Viruses, logs removed
read.g: Giardia, logs removed
over: {v} or more
say.low: Viruses are not yet down to one in ten thousand. <em>Give it more time, better walls or more chlorine</em>.
say.mid: Viruses are dealt with, but <em>Giardia is far from it</em>. Filters, or another disinfectant, have to do that part.
say.high: Both are dealt with. In colder water, or at a higher pH, the same tank might not be enough.
:::

### What about the ones chlorine cannot kill? {#h.crypto .sub3}

Chlorine does almost nothing to *Cryptosporidium*. Filters stop it, and so does **ultraviolet light**, which damages its genetic material so that it cannot multiply. For three logs, US rules ask for a UV dose of 12 mJ/cm² for *Cryptosporidium*, 11 for *Giardia*, and 143 for viruses. Against chlorine and against UV, the order of toughness is reversed. So some plants use both, and each covers the other’s weak spot.

### Does chlorine make anything harmful? {#h.dbp .sub3}

A little. Water carries organic matter from leaves and soil, and chlorine reacts with it to form **disinfection by-products** such as chloroform. Standards therefore set limits: China allows at most 0.06 mg/L of chloroform. The remedy is straightforward. Take out the organic matter first, and add the chlorine afterwards.

::: diagram dg-trade keys=dg.trade
cap: Fig. 5. More chlorine leaves fewer living microbes and makes more by-products. Plants run in the middle and use other steps to push both curves down. A sketch: the upright axis has no numbers, and the two curves have different units.
aria: The amount of chlorine runs along the bottom; one curve falls from high to low, another rises, and a band in the middle is marked.
x: chlorine added →
germ: living microbes
dbp: by-products
ok: working range
:::

The two risks are not equal. WHO says the health risks from by-products are **extremely small** compared with the risks of inadequate disinfection, and that disinfection must not be weakened in order to reduce them.

Disinfection cuts down the germs that reach you, while a [[how-vaccines-work|vaccine]] teaches your body to recognise them. Neither replaces the other. The model uses a formula printed by the EPA, which never falls below the table in the same document, so it errs on the safe side (at 1 mg/L, 10 °C and pH 7.5 the formula gives {=ch4.reg} and the table 134; over the whole table it is 0 to {=ch4.gap}% higher). The lines stop where the tables stop. As for why pH matters, see the [[ph-scale|pH scale]]: the higher the pH, the less of the chlorine is in its more powerful form. {.take}

## Why does tap water smell like chlorine? {#ch5}

::: strings
toc: Why does tap water smell like chlorine?
:::

Water is clean when it leaves the plant, but it still has hours or days of pipe ahead of it. A little chlorine is left in for the journey. Some is lost with every kilometre, and faster in warm water and old pipes. {.law}

This little is called the **chlorine residual**. Many countries want some of it to be there at the tap. In China, free chlorine must be between 0.3 and 2 mg/L when water leaves the plant and at least 0.05 at the far end of the network. WHO advises at least 0.2 at the point of delivery and sets a health limit of 5 mg/L. In England and Wales, the regulator says, companies typically keep it at 0.5 or less.

The residual shrinks by a fixed share per day, like [[body-in-balance#ch2|a medicine in the body]]:

`C = C₀ · exp( −k · t )`

C₀ is the starting concentration (mg/L), t the time (days), and k the rate of loss (per day). It has two parts: organic matter in the water uses up some chlorine, and rust and living films on the pipe wall use up more.

**Try it once.** Take k = 0.5 per day and 0.7 mg/L at the plant. After one day, 0.7 × e^(−0.5) = {=ch5.c20} is left, and it halves about every {=ch5.half} hours. Warm the water from 20 to 30 °C. In one study the loss sped up by a tenth per degree, so k becomes {=ch5.k30} and only {=ch5.c30} is left after a day. This is why plants often add a bit more in summer, and why you may smell it then.

::: lab ch5-model
model.title: How far does the chlorine get?
model.how: The bottom axis is the distance from the plant. The dashed lines are WHO’s 0.2 and China’s minimum of 0.05 at the end of the network. Switch to “old iron pipe”, then widen the pipe to see why narrow old pipes use up the most. Last, change k, how fast the water itself uses chlorine at 20 °C. It differs from water to water.
wall.lbl: Pipe
wall.new: New (wall uses none)
wall.old: Old iron pipe
ctl.c: Residual at the plant
ctl.t: Water temperature
ctl.v: Speed of the water
ctl.d: Pipe diameter
ctl.k: Loss in the water itself, k
cv.aria: Curve of the chlorine residual falling with distance, with two dashed level lines at 0.2 and 0.05 mg/L
cv.x: distance (km)
cv.y: residual (mg/L)
cv.who: 0.2
cv.gb: 0.05
read.t: Time for 10 km
read.c: Left at 10 km
read.r: Falls to 0.2 at
far: beyond 40 km
say.ok: After 10 km it is <em>still at 0.2 or above</em>.
say.mid: At 10 km it is <em>below 0.2 but still at 0.05 or above</em>.
say.low: At 10 km it is <em>below 0.05</em>. The utility can start with a bit more, top it up on the way, or replace the old pipe.
:::

In a big city one dose does not last to the far side, so many utilities top it up at pumping stations. Another way is to add a little ammonia, which turns the chlorine into **chloramine**. It kills much more weakly, but it lasts longer and usually smells less.

### Why is there no chlorine in Dutch tap water? {#h.nl .sub3}

Dutch water travels without a residual. The approach there is to start from clean groundwater, or river water filtered through sand dunes, to remove what microbes could eat, and to keep the pipes very tight, with leakage generally below 3%. Without food, microbes cannot grow much. So a residual is not the only way, but before you drop it, every other step has to be done well.

If you notice the smell, the regulator in England and Wales suggests keeping a jug in the fridge and drinking it within 24 hours. If the smell is suddenly strong, or like medicine, call your utility.

The model sends water down a single pipe at constant speed. The loss of 0.5 per day and the uptake by the wall of the “old iron pipe” (0.3 m per day) are my own settings; for real water, you find out by testing bottles of it. The choice matters a lot: with k = 0.2 per day the chlorine halves in {=ch5.slow} hours, with k = 1 in only {=ch5.fast}. Real networks have branches and tanks, and water stays in them for very different times. {.take}

## How do water towers work, and how does water reach tall buildings? {#ch6}

::: strings
toc: How do water towers work?
:::

Pressure is set by how high the water surface is. A tower stores water up high, fills slowly at night and gives it back in the morning, so the pumps need not follow every tap in town. {.law}

[[pressure|Pressure]] in still water depends on depth, not on how much water there is:

`p = ρ · g · h`

ρ is the density of water (1,000 kg/m³), g is 9.81 m/s², h the height difference (m), and p comes out in pascals. **Try it once.** Under a water surface 30 m up, the pressure is 1,000 × 9.81 × 30, about {=ch6.kpa} kPa, or almost 3 atmospheres.

Water engineers therefore measure pressure in metres and call it **head**. A tower whose water stands 30 m up gives a head of 30 m. Every floor you climb costs about 3 of them.

::: diagram dg-head keys=dg.head
cap: Fig. 6. One level dashed line rules every tap: the water surface in the tower. The head at a tap is its distance below that line. Losses while water flows are left out. Heights are to scale: a 30 m tower, six floors, 3 m each.
aria: A water tower on the left and a six-storey building on the right; a dashed line runs from the water surface across the building, and three floors are marked with their head.
line: water surface in the tower
tower: tower
top: 6th: 14 m
mid: 3rd: 23 m
low: 1st: 29 m
:::

A tap needs some pressure to be useful. Shanghai’s 2026 specification asks for 0.1 to 0.35 MPa at the household meter in new buildings, which is a head of about 10 to 36 m. To serve the sixth floor on that basis, counting the ground floor as the first, the street needs 5 × 3 + 1 + 10 = {=ch6.six} m.

### Moving water spends head {#h.loss .sub3}

Flowing water rubs against the pipe. Engineers often use the **Hazen-Williams formula** for the loss:

`h = 10.67 · L · Q^1.852 ÷ ( C^1.852 · d^4.87 )`

h is the head lost (m), L the length (m), Q the flow (m³/s), d the inner diameter (m), and C says how smooth the wall is (no unit; 140 to 150 for new plastic, 120 here). The power of d is almost 5: halve the diameter and the loss grows {=ch6.half} times.

**Try it once.** A town of 20,000 people using 150 litres each per day needs {=ch6.mean} litres per second on average and {=ch6.peak} times that at the busiest hours. At the peak, a main 2 km long and 300 mm wide costs {=ch6.loss} m. With the tank floor 30 m up, the street never falls below {=ch6.low} m all day, enough for the sixth floor.

::: lab ch6-model
model.title: A day in the life of a water tower
model.how: Above, the blue line is what the town uses and the gold line what the pumps send. Below is the head in the street. Set the tower’s volume to 0 and look at the busy hours, then raise the pumps until they cope. Put the tower back and make the main narrower.
ctl.p: Pump capacity, share of average use
ctl.v: Tower volume
ctl.h: Tank floor above the street
ctl.d: Diameter of the main
cv.aria: Two charts over one day: water used and pumped above, head in the street below, with hours of shortage shaded red
cv.x: hour of the day
cv.q: litres per second
cv.h: head in the street (m)
cv.use: used
cv.pump: pumped
cv.short: not enough
read.l: Lowest head of the day
read.f: Serves up to
read.m: Tower at its emptiest
read.s: Shortage
say.short: The tower is empty and the pumps cannot keep up: <em>not enough water at the busy hours</em>. Enlarge the tower or the pumps.
say.none: It works without a tower, but the pumps must be <em>sized for the busiest minutes</em> and are underused for most of the day.
say.pipe: There is enough water, but <em>the main is too narrow</em>. At the peak, friction eats up the head.
say.ok: The pumps run almost steadily, and <em>the tower supplies the peaks</em>.
:::

So a tower does three jobs. It stores water, it steadies the pressure, and it keeps the taps running for a while when the power fails. Many cities have no towers in sight today, because pumps can change speed and tanks can sit on hills or under the ground. The principle is unchanged: somewhere water must be stored, and something must give it energy.

### How do tall buildings get water? {#h.high .sub3}

The 30th floor needs a head of about {=ch6.thirty} m. If the whole city ran at that pressure, pipes on low ground would burst and leaks would get worse. So a tall building raises its own pressure. Pumps, often with a tank beside them, lift the water to the upper floors, sometimes in several stages.

**Try it once.** Lifting 1 m³ of water by 100 m takes ρ·g·h = 981,000 J, or {=ch6.lift} kWh. With pumps that are 70% efficient it is about {=ch6.liftr} kWh.

The model has one tower, one main and a demand curve that I drew, with no fire hoses. The size of the town and the roughness of the pipe are my choices too, and the sixth floor is reached with only about 2 m to spare. With 30% more people the lowest head drops to {=ch6.more} m, and with a rougher pipe (C = 90) to {=ch6.rough} m. Either way, only the fifth floor is served. When water runs short, a real network does not stop all at once; high and distant places lose it first. Pressure rules also differ from place to place. Most US states set a floor of about 14 m (20 psi), so that fire engines can draw water. For whether water in a pipe flows smoothly or in a tumble, see [[how-fluids-flow#ch6|Bernoulli's Principle, and Laminar vs Turbulent Flow, chapter 6]]. For how the Romans brought water to town from tens of kilometres away without pumps, see [[how-roman-aqueducts-worked#ch1|How Did Roman Aqueducts Work?, chapter 1]]. {.take}

## Why do water pipes leak, and why do they bang? {#ch7}

::: strings
toc: Why do water pipes leak and bang?
:::

The pressure that lifts water to your floor also pushes it out of every crack. And water is heavy: stop a fast column of it suddenly, and it hits like a train. {.law}

### How much does a small hole leak? {#h.leak .sub3}

Flow through a hole is `Q = 0.6 · A · √(2·g·h)`, with Q in m³/s, A the area of the hole (m²) and h the head (m). The 0.6 is there because the jet narrows as it leaves. **Try it once.** A hole 5 mm across under 40 m of head loses {=ch7.leak} m³ a day, enough for about {=ch7.people} people at 150 litres each.

A city has thousands of kilometres of pipe, out of sight under the ground. So every city leaks. What differs is how much.

::: diagram dg-leak keys=dg.leak
cap: Fig. 7. How much of the water sent out is lost to leaks. Places do not count in quite the same way, so read it as a rough picture. The Chinese figure is a target, not a result.
aria: Four bars: England 18.6%, China’s target for 2025 9%, Tokyo 3.9%, the Netherlands about 3%.
en: England, 2025–26
cn: China, upper target for 2025
tk: Tokyo, financial year 2023
nl: Netherlands (generally below)
:::

About sixty years ago Tokyo lost more than a fifth. It got here by patient work: repairing a surface leak the day it is found, sending people out at night to listen for water under the road, and replacing old pipes. Another method is to lower the pressure a little at night, when few people need it and high pressure only feeds the leaks.

### Why do pipes bang when I shut off a tap? {#h.hammer .sub3}

All the water in a long pipe is moving. Shut the valve suddenly, and the water at the front stops while the water behind still pushes on, so the pressure jumps. The news travels back up the pipe as a wave. This is **water hammer**, and Joukowsky’s formula gives the size of the jump:

`Δp = ρ · a · Δv`

Δp is the rise in pressure (Pa), Δv the change in speed (m/s) and a the speed of the wave in the pipe (m/s). That speed depends on how stiff the water and the wall are. With the wall thicknesses I chose it is about {=ch7.c} in steel, and much slower in plastic, which bulges a little: about {=ch7.cp} in soft polyethylene and {=ch7.pvc} in stiffer PVC.

**Try it once.** Water moving at 1 m/s in a steel pipe stops dead: Δp = 1,000 × 1,190 × 1, about {=ch7.bar} bar, or 120 m of head.

What counts as sudden? The wave needs 2L ÷ a seconds to reach the far end and come back. Close the valve faster than that, and it might as well be instant. For 600 m of steel pipe that is about {=ch7.trip} second. For 10 m of pipe at home it is {=ch7.home} seconds, and the electric valve in a washing machine shuts very fast. Hence the bang.

::: lab ch7-model
model.title: Close it slowly, or slam it?
model.how: The curve shows the head at the valve over time. Set the closing time to 0, then lengthen it step by step until the spike is gone. Then compare polyethylene, a plastic.
mat.lbl: Pipe
mat.steel: Steel
mat.plastic: Polyethylene
ctl.v: Speed before closing
ctl.t: Time taken to close
ctl.l: Length of the pipe
cv.aria: Curve: after the valve closes, the head at the valve swings up and down, more strongly the faster it closes
cv.x: seconds
cv.y: head at the valve (m)
cv.h0: normal
cv.vac: water breaks apart
read.p: Wave there and back
read.r: Rise above normal
read.f: Rise if shut instantly
read.l: Lowest head
vac: below −10 m
say.slam: Closed faster than the wave can return: <em>the same as shutting it instantly</em>. The pressure rises all the way.
say.some: The returning wave helped, and <em>the peak is lower</em>, but still plain to see.
say.calm: Closed much more slowly than the wave: <em>hardly any shock</em>. That is why utilities close their large valves slowly.
:::

Low pressure is a problem too. When it drops, dirty water outside a crack can be drawn in. The EPA therefore advises utilities to guard against both extremes.

The model has no friction, so the swings never fade; in a real pipe they soon do. Below about −10 m of head the water breaks apart into bubbles. The chart stops there, and what follows in reality is more complicated. If the pipes at home keep banging, a plumber can check how they are fixed and whether the pressure is too high. {.take}

## What can go wrong between the plant and the tap? {#ch8}

::: strings
toc: What can go wrong before the tap?
:::

Water that passes its tests at the plant may not be the same in your glass. The last few metres of pipe and tank can add things to it, and the longer it stands, the more they add. {.law}

::: diagram dg-last keys=dg.last
cap: Fig. 8. The last stretch. Usually the utility looks after everything to the left of the red line, and the owner, the manager or the resident everything to the right of it. The exact boundary differs from place to place.
aria: From left to right: the main in the street, the service pipe, the tank in the building, your pipes and tap; a red dashed line splits responsibility.
main: Main
serv: Service pipe
tank: Tank
tap: Tap
city: Utility
house: Owner, resident
old: lead if old
stay: water waits
:::

### Where does lead in tap water come from? {#h.lead .sub3}

Rarely from the river. WHO says it comes mainly from lead pipes, solder and fittings in buildings, and from old service pipes. Soft, acidic water that has stood for a long time dissolves the most. A plant can adjust the pH or add phosphate so that the pipe wall grows a skin that hardly dissolves. That is **corrosion control**.

WHO’s provisional guideline value is 0.01 mg/L, and China’s limit is the same. The American “action level” is 0.015 mg/L: if more than a tenth of samples exceed it, the utility must act. Under a rule of 2024 it drops to 0.01 on 1 November 2027. None of these is a line below which lead is safe. WHO says plainly that there seems to be no threshold for its key effects, so levels should be as low as reasonably possible. Babies and children are the most sensitive.

What happened in Flint, Michigan, is set out in a 2018 report by the EPA’s inspector general. In April 2014 the city of about 100,000 people switched from Detroit’s water to the Flint River, without corrosion control. In August and September 2015 an independent survey found 43 homes above 0.015 mg/L. On 16 October 2015 the city went back to Detroit’s water, and only in late 2016 did lead fall below the federal action level. The lead was not in the river. The water had dissolved it from old pipes.

### Should you run the tap first? {#h.flush .sub3}

**Try it once.** Ten metres of pipe from the street to your kitchen, 15 mm wide inside, holds {=ch8.litres} litres. At 6 litres a minute it is replaced in about {=ch8.sec} seconds. That is the water that stood in your pipe overnight.

So before the first glass in the morning, or after a few days away, letting the cold tap run for a moment is a cheap habit. Use the water to mop the floor or water the plants. The EPA also advises flushing, but says the time depends on your service pipe, so ask your utility. If you do have lead pipes, flushing is a stopgap. Replacing them is the cure. Use only water from the cold tap for drinking, cooking and baby formula; boiling does not remove lead. If someone at home is pregnant or a baby drinks formula, ask your utility or health department first, and until then use bottled water or a filter certified to remove lead: lead does most harm to unborn babies and young children.

### What about the tank in the building? {#h.tank2 .sub3}

Water waits in a tank, and its chlorine goes on falling, by the formula in chapter 5. A tank has to be covered, cleaned at regular intervals and tested. In China a separate hygiene standard (GB 17051) covers such installations, and whoever manages them is responsible. There are two useful questions for the manager of your building: when was it last cleaned, and where can I see the test report?

### An outbreak nobody measured {#h.walk .sub3}

In May 2000 the water of Walkerton, a town of 4,800 in Ontario, Canada, became contaminated. Seven people died and more than 2,300 fell ill. A public inquiry found that after heavy rain, manure from a nearby farm had reached a shallow well; the farmer had followed proper practice. The inquiry concluded that continuous chlorine and turbidity monitors at that well would have prevented the outbreak. For years the operators had not measured the chlorine every day, and had entered made-up figures in the records.

This shows the second use of a chlorine residual: it is a signal. If it suddenly vanishes, something has used it up, and someone should look at once.

The incidents in this chapter come only from official reports. They happened, and they changed the rules. They do not mean that anything is wrong with your water. {.take}

## Is tap water safe to drink? {#ch9}

::: strings
toc: Is tap water safe to drink?
:::

Look at the latest test report, then at the last stretch in your own building. If both are in order, drink it straight or boiled, as you like. If there has been an outage, a notice or a doubt, follow the local advice. {.law}

### Which numbers should I look at? {#h.report .sub3}

China’s standard GB 5749-2022, in force since 1 April 2023, applies to water **at the user’s tap**, not only at the plant. Utilities publish their results. Here are the ranges that Beijing’s water company reported for water leaving its city plants in the second quarter of 2026, next to the national limits. Reports elsewhere list much the same items.

- <strong>Coliforms and <em>E. coli</em>:</strong> none may be detected, and none were. They are sentinels: finding them means faecal contamination is possible. {#r1}
- **Turbidity (cloudiness):** limit 1 NTU (3 for small supplies that cannot do better), reported 0.07 to 0.23. {#r2}
- **Free chlorine:** at least 0.3 mg/L at the plant, reported 0.35 to 0.70. {#r3}
- **Lead:** limit 0.01 mg/L, all reported below 0.001. This is water leaving the plant, so it says nothing about your own pipes. {#r4}
- **Hardness:** limit 450 mg/L, reported 126 to 306. {#r5}

A single “not detected” proves little. **Try it once.** If there were on average one bacterium in every litre, a 100 mL sample would miss it {=ch9.miss}% of the time. So safety cannot rest on spot checks alone. It rests on every step being done properly, on instruments that watch turbidity and chlorine all the time, and on many samples over many years.

Where to find the report depends on where you live. In the United States, community water systems must give customers a water quality report (Consumer Confidence Report) at least once a year. In England and Wales, ask your water company; in China, look at the local utility’s website. A private well is outside this system, and testing it is up to the owner: the CDC advises at least once a year.

### What people do in different countries {#h.world .sub3}

In a 2008 survey by the Dutch water sector, more than 95% of people said they fully trusted their tap water. In China drinking boiled water is a widespread habit, and boiling good water does no harm. Many people have no such choice: WHO and UNICEF estimate that in 2024 2.1 billion people, about one in four, still had no safely managed drinking water. When you travel, go by what the local authorities say.

### What does boiling do, and what does it not do? {#h.boil .sub3}

- **It kills microbes.** WHO says a rolling boil is enough, even for cloudy water and at high altitude. The CDC is more cautious: keep it boiling for 1 minute, or 3 minutes above about 2,000 m (6,500 feet). If you receive a boil-water notice, do what it says. {#b1}
- **It does not remove chemicals.** Lead and nitrate stay, and as water boils away they become more concentrated. That is why the EPA warns that water over the nitrate limit must not be given to babies under six months or used for their formula, boiled or not. {#b2}
- **It drives off some chlorine and leaves limescale.** {#b3}

### Do I need a water filter? {#h.filter .sub3}

Ask first what you want to remove, then look for the certification. The CDC says most jug and fridge filters are **not designed to remove germs**. They usually contain activated carbon, which improves the taste, and some reduce lead. For lead, look for a certificate that says so (in the United States, NSF/ANSI 53). Reverse osmosis pushes water through a very tight [[membrane-transport|membrane]]. It removes more of what is dissolved, minerals included. Change cartridges on time, because old ones collect metals and bacteria. If your water already meets the standard, you can do without a filter.

### Is bottled water safer? {#h.bottle .sub3}

Not necessarily. It follows a different set of rules. In the United States the EPA looks after tap water and the Food and Drug Administration (FDA) after bottled water, and the FDA notes that some bottled water comes from municipal supplies. Its strength is convenience, and it is useful during outages and emergencies.

### Is hard water bad for you? {#h.hard .sub3}

Limescale is mostly calcium carbonate, from calcium and magnesium in the water. Together they are called **hardness**. WHO sets no health-based guideline for it, because at the levels found in drinking water it is not a health concern. Above about 200 mg/L, kettles and pipes tend to scale up; very soft water, on the other hand, is more likely to corrode pipes. White vinegar removes limescale.

If your immune system is very weak, or you are preparing food for a baby, and you are worried about your water, ask your doctor and your local health department. Do not rely on articles on the internet, including this one. {.take}

## What is new in water supply? {#ch10}

::: strings
toc: The frontier of water supply (2026)
:::

Killing germs is a mature craft. The hard parts are old pipes under the ground, new pollutants at tiny concentrations, and sources that are less and less steady. {.law}

### Well established {#h.est .sub3}

- **Filtration plus disinfection stops waterborne disease.** There are measured tables of which step works on which microbe, and ultraviolet light has closed the gap that chlorine leaves with *Cryptosporidium*. {#e1}
- **Turbidity must be watched all the time.** Since Milwaukee, the aim has moved from “within the limit” to “low and steady”. {#e2}

### Getting better {#h.build .sub3}

- **Finding leaks.** Divide the network into small districts, look at the flow at night when nobody uses water, and locate the leak with sound sensors. China aimed to bring leakage in its cities to 9% or less by 2025. A 2026 paper, citing the national yearbook of urban construction, puts the 2024 average at 12.4%; I found no official figure for 2025. {#b4}
- **Replacing lead pipes.** A US rule of 2024 requires utilities to replace them, most within ten years counted from 1 November 2027, a few with more time. A water utility association has challenged the rule; the court heard the case on 30 September 2026, and when this was written I found no ruling. {#b5}

### Still argued {#h.arg .sub3}

- **How strict should limits on PFAS be?** In 2024 the United States set its first national drinking-water limits for these long-lived fluorinated chemicals, to be met by April 2029. In May 2026 the EPA proposed withdrawing the limits that cover four of them. It would keep those for the other two, PFOA and PFOS, but let utilities apply for time until 2031. When this was written I found no final decision, so the 2024 rule still stood. China’s GB 5749-2022 lists PFOA and PFOS only as reference values in an appendix, not as binding limits. {#a1}
- **Should chlorine stay in the pipes?** Dutch experience says it need not; most countries keep it. Both have good reasons, and the difference lies in the sources, the pipes and what people are willing to pay (chapter 5). {#a2}
- **Can used water be turned straight back into drinking water?** Technically, yes. California’s rules have allowed it since 1 October 2024, with several treatment steps in a row. The hard parts are trust and cost. {#a3}

### Still open {#h.open .sub3}

- **Which by-products have we missed, and what do they do over a lifetime?** The ones in the standards are only some of them. {#o1}
- **How will sources change as downpours and droughts become more common?** In both Walkerton and Milwaukee the source had suddenly become worse. Giving plants a few days’ warning is still work in progress. {#o2}

This chapter was written in December 2026 and will go out of date sooner than the others. Some places add fluoride to tap water; for the evidence on benefit and risk, see [[why-teeth-decay#ch7|What Causes Cavities?, chapter 7]]. {.take}

## Why is my tap water cloudy, brown or smelly, and what should I do? {#ch11}

::: strings
toc: Cloudy, brown or smelly water: what to do
:::

Look, wait, then ask. White is mostly air and clears if you wait. If water suddenly turns brown or smells strange, do not drink it until you have asked your utility. {.law}

{.qs}
- **White, like milk.** Fill a glass and watch. If it clears from the bottom up, it was tiny bubbles, which are harmless and common just after the water has been off nearby. If it does not clear, or goes on for more than a day, contact the utility. {#q1}
- **Yellow or brown.** Usually rust and sediment stirred up in the pipes, often after an outage or a repair. The regulator in England and Wales is careful here: if water suddenly changes colour, **do not assume it is safe** until you have asked. Meanwhile, avoid the hot tap and do not wash pale clothes. {#q2}
- **A smell of chlorine.** Faint is normal. Keep a jug in the fridge and drink it within 24 hours. If it is suddenly strong, call. {#q3}
- **Is it only you, or the neighbours too?** Only you: probably your own pipes or tap. The whole building: ask the manager about the tank. The whole street: call the utility. {#q4}
- **Is it only the hot water, or the cold too?** Only the hot: look at the water heater. For drinking and cooking, use the cold tap, since hot water takes up more metal from pipes. {#q5}
- **Low pressure.** Check the main valve and the little screen in the tap, then ask the building manager about the pumps, and then the utility (chapter 6). {#q6}
- **Back from a few days away.** Run the cold tap until the water feels cool (chapter 8). {#q7}

When you call, be ready to say four things: when it started, what colour or smell, hot or cold, and whether the neighbours have it. Keep a sample in a clean bottle if you can. The number is on your water bill. If you receive a notice about an outage, boiling or not drinking the water, the notice comes first.

In one sentence: the cleanness comes from one barrier after another, and the pressure from the height of a water surface. The plant looks after most of the way, and the last few metres are yours to watch. {#sum .sum}

::: footer
**Sources.** Standards and guidelines: WHO, *Guidelines for Drinking-water Quality*, fourth edition with addenda (chlorination, turbidity, hardness, lead, water for travellers, table 7.7); China’s GB 5749-2022 (limits and dates from the text of the standard); the Beijing Waterworks Group report for the second quarter of 2026; US EPA, *Disinfection Profiling and Benchmarking* (EPA 815-R-20-003), the turbidity guidance manual (2020), the fact sheet on pressure management (2021), the pages on lead and nitrate, the fact sheets on the Lead and Copper Rule Improvements (2024) and the PFAS proposals (2026); Shanghai’s *Specification for Water Supply Service*, DB31 SW/Z 057-2026. Sources of water: US Geological Survey Circular 1441 (data for 2015); China’s Water Resources Bulletin for 2024 (Ministry of Water Resources, as reposted by local governments and People’s Daily Online). Settling and filtration: open lecture notes of Delft University of Technology; structure of floc: R. Moruzzi and others (2020); sand filters: K.-M. Yao and others (1971), as quoted by F. Messina and others (2015). Chlorine residual: EPANET 2 Users Manual (2000); Drinking Water Inspectorate (DWI) for England and Wales; the Dutch approach: P. Smeets and others (2009). Leakage: UK government analysis of water resources (2025–26), Xinhua (4 February 2022, the Chinese target), a paper in *Urban Roads Bridges & Flood Control* (2026, the Chinese figure for 2024, quoted from the yearbook), Tokyo Bureau of Waterworks (2024). Incidents: CDC, MMWR (1996, Milwaukee); *Report of the Walkerton Inquiry*, part one, summary (D. O’Connor, 2002); EPA Office of Inspector General report 18-P-0221 (2018, Flint). Boiling, filters and bottled water: WHO, CDC and FDA; limescale: Beijing Center for Disease Prevention and Control (2024). Access to safe water: WHO and UNICEF (2025). The full list with links, and which items were read only as extracts, is in BRIEF.md in this page’s source folder.

**Models.** Chapter 2: Stokes settling with a drag correction for larger particles, and floc that thins out as a fractal. Chapter 3: the clean-bed filter of Yao and others. Chapter 4: the EPA’s printed formula for *Giardia* and its table for viruses. Chapter 5: first-order decay, with the wall term from EPANET. Chapter 6: a tower computed minute by minute, with Hazen-Williams losses. Chapter 7: water hammer by the method of characteristics, without friction.

Written by Claude Code (claude-opus-5-6). Values were checked against the sources above while writing. A separate Claude session that took no part in the writing reviewed and corrected the page the same day; the reviewer is also an AI. It explains how things work. It does not replace tests and notices from your water utility, and it is not medical advice.
:::
