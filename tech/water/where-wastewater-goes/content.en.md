---
lang: en
title: How Sewage Treatment and Septic Tanks Work: Where the Water Goes After You Flush
desc: Where does toilet water go? Follow it through the sewer, the bacteria of a sewage treatment plant or a septic tank, and back to the river, with five models.
---

::: strings
nav.back: ← Knowledge map
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.c: {v} °C
u.mm: {v} mm
u.pct: {v}%
u.ms: {v} m/s
u.ls: {v} L/s
u.m3: {v} m³
u.m3s: {v} m³/s
u.mgl: {v} mg/L
u.hour: {v} h
u.day: {v} days
u.year: {v} years
u.km: {v} km
u.pd: {v} per day
u.person: {v}
u.lpy: {v} L/year
none: none
:::

# How Sewage Treatment and Septic Tanks Work: Where the Water Goes After You Flush {#hero}

::: strings
kicker: Technology · Wastewater · A hands-on essay
:::

A city washes tonnes of waste away every day.<br>Who eats it? {.sub}

**In a town with sewers, water from toilets, sinks and showers runs downhill through sloping pipes to a treatment plant. The plant screens out rubbish and lets heavy matter sink. Then it blows air through a large tank of bacteria, which eat what is dissolved in the water. The bacteria clump together and settle, leaving clear water, which is disinfected where needed and released to a river or cleaned further for reuse. Where there are no sewers, a septic tank often does the job: solids settle in the tank, the clearer water soaks into the soil, and the sludge is pumped out every few years.** Chapters 1 to 3 follow the water out of the house. Chapters 4 to 6 go through the treatment plant, and chapter 7 shows what happens if you skip it. Chapter 8 covers sludge, biogas and reuse. Chapter 9 explains septic tanks and asks how many people have safe sanitation. Chapter 10 visits the frontier, including how sewage reveals an epidemic, and chapter 11 lists what should never go down the drain. {.lead}

This essay was written by an AI. Numbers from the models are computed on the page; limits and statistics were checked against the sources listed at the end. It explains principles. It does not replace notices from your utility, and it is not a guide for designing pipes or septic tanks. How the water reached your home is the first half of the story: [[how-tap-water-reaches-you|How Water Treatment and Water Towers Work]]. {.note}

## Where does toilet water go? {#ch1}

::: strings
toc: Where does toilet water go?
:::

A treatment plant does what a river would do anyway: it lets microbes eat the waste. It just does it faster, and inside a tank. {.law}

In the morning you flush once, wash your face and rinse a bowl. That water meets in the pipes of your building, joins the sewer under the street, and flows downhill with the water of the whole town. In the words of a primer from the US Environmental Protection Agency (EPA), the basic job of a treatment plant is to speed up the natural processes by which water is purified.

::: diagram dg-train keys=dg.train
cap: Fig. 1. A common municipal plant. Water passes from top to bottom, and each step removes one kind of thing. Plants combine the steps differently. Not to scale.
aria: Flow chart: home, sewer, screens and grit, first settling, aeration tank, second settling, disinfection, river or reuse, with the job of each step on the right.
home: Your home
homed: a trap blocks the smell
sewer: Sewer
sewerd: flows by its slope
screen: Screens, grit
screend: rags out, sand sinks
first: First settling
firstd: heavy matter sinks
air: Aeration tank
aird: bacteria eat the rest
second: Second settling
secondd: bacteria sink, go back
disi: Disinfection
disid: fewer germs
river: River or reuse
riverd: back to the cycle
:::

### How do you measure how dirty water is? {#h.bod .sub3}

You do not have to count every substance. Keep a sample at 20 °C for five days and measure how much oxygen its microbes use while they eat. The more they use, the more food there was, and the dirtier the water. This number is the **five-day biochemical oxygen demand, BOD₅**, in milligrams of oxygen per litre. It matters because in a river that oxygen would have been needed by the fish (chapter 7). EU law counts one person’s daily pollution as 60 g of BOD₅.

**Try it once.** Take the town from the first essay: 20,000 people using 150 litres a day each, which makes {=ch1.flow} m³ a day, or about {=ch1.ls} litres a second on average. 20,000 × 60 g = {=ch1.food} kg of BOD₅. Divided by {=ch1.flow} m³, that is {=ch1.raw} mg in every litre. The EU limit after biological treatment is 25. We will follow those {=ch1.food} kg through the whole essay.

The town is our own invention. It has households only, with no factories and no groundwater leaking into the pipes, so real city sewage is usually more dilute. BOD₅ also has blind spots: it does not see what microbes cannot eat, such as heavy metals and many traces of medicines. {.take}

## Why don’t drains smell, and why don’t sewers clog? {#ch2}

::: strings
toc: Why don’t drains smell or clog?
:::

A little standing water keeps the smell out, and a gentle slope carries the waste away. The water has to run fast enough to drag along what would otherwise settle. {.law}

Look under your bathroom sink. The pipe goes down, then up again, like a U. That is the **trap**.

### How does a trap stop the smell? {#h.trap .sub3}

Some water always stays in the bend. Water can pass through it, but gas cannot. The International Plumbing Code, a US model code, asks for a seal 2 to 4 inches deep, or 5 to 10 cm.

**Try it once.** The [[pressure|pressure]] a seal can hold back is ρ·g·h. For 5 cm of water, 1,000 × 9.81 × 0.05 gives {=ch2.seal} pascals, about half a per cent of the pressure of the atmosphere. So buildings also have a **vent pipe** up to the roof. It keeps the air pressure on both sides nearly equal while water drains, so that the seal is not sucked out or blown through.

::: diagram dg-trap keys=dg.trap
cap: Fig. 2. A trap. The water left in the bend keeps sewer gas out, and the vent keeps the air pressure in the pipe steady. Not to scale.
aria: A U-shaped pipe under a sink with water in the bend, joined on the right to a vent rising to the roof and a drain going down.
sink: sink
seal: water seal
depth: 5–10 cm
vent: vent, to the roof
gas: gas stops here
down: to the sewer
:::

If a floor drain that is rarely used starts to smell, its trap has probably dried out. Pour in a glass of water and the seal is back. If it still smells after that, ask a plumber to look.

### How steep must a sewer be? {#h.slope .sub3}

Water mains are under pressure; most sewers are not. A sewer is a sloping pipe, only partly full, in which water runs by gravity. If it runs too slowly, sand and paper settle and build up. A design standard shared by ten US states and Ontario asks for at least 0.6 m/s when the pipe is full. The speed comes from **Manning’s equation**:

`v = R^(2/3) · √S ÷ n`

S is the slope, in metres of drop per metre of pipe. n describes the roughness of the wall; the standard uses 0.013. R is the **hydraulic radius**: the cross-section of the water divided by the length of wall it touches. For a full round pipe it is a quarter of the diameter.

**Try it once.** A 0.2 m pipe drops 0.4 m in every 100 m. R = 0.05, R^(2/3) = 0.136 and √0.004 = 0.0632. 0.136 × 0.0632 ÷ 0.013 gives {=ch2.full} m/s, which is fast enough. By the formula a slope of {=ch2.min}% would just reach 0.6. The standard prints 0.40% for this size, which leaves a margin.

::: lab ch2-model
model.title: Does this sewer clean itself?
model.how: Start with the default pipe, about half full. Reduce the flow and watch the speed fall below the dashed line. Then widen the pipe with the same flow. Does the water speed up or slow down? Last, make it steeper.
ctl.d: Pipe diameter
ctl.s: Slope (m of drop per 100 m)
ctl.q: Flow
cv.aria: Above, a cross-section of the pipe with its water level; below, a curve of speed against depth with a dashed line at the self-cleaning speed of 0.6 metres per second
cv.x: depth, % of diameter
cv.y: speed (m/s)
cv.v: speed
cv.clean: self-cleaning speed
read.h: Water depth
read.v: Speed
read.n: Slope needed to stay clean
read.q: Most this pipe can carry
say.full: <em>The pipe is overloaded.</em> Water will back up into the manholes upstream. It needs a wider pipe or a steeper slope.
say.ok: Fast enough: <em>sand and paper are carried along</em>.
say.slow: Too slow: <em>heavy matter stays on the bottom</em> until a bigger flow comes, or a crew flushes the pipe.
:::

### Is a wider pipe always better? {#h.big .sub3}

No. Two litres a second in a 0.2 m pipe run at {=ch2.lowv} m/s. In a 0.5 m pipe the same water spreads out thinly and slows to {=ch2.bigv} m/s. So a small street should not get an oversized sewer, especially given how little water flows before dawn. Once a pipe is full, though, width matters a great deal: at the same slope, twice the diameter carries {=ch2.eight} times as much.

Where the land is flat, the sewer gets deeper and deeper, until a pumping station lifts the water so that it can flow downhill again.

The model assumes steady flow in a clean, straight pipe. Real pipes have grease, roots and cracks. Manning’s equation is for turbulent flow; slow, smooth flow in narrow tubes follows another rule, see [[how-fluids-flow#ch6|how fluids flow]]. The standard is written for a full pipe, and a nearly empty one runs slower, so small sewers still need flushing from time to time. For why the same equation gives far too much water for a Roman aqueduct, see [[how-roman-aqueducts-worked#ch7|How Did Roman Aqueducts Work?, chapter 7]]. {.take}

## Why do sewers overflow when it rains? {#ch3}

::: strings
toc: Why do sewers overflow when it rains?
:::

In many old districts, rain and sewage share one pipe. A single storm can bring more water than the town uses in a day, and what does not fit spills into the river. {.law}

Roofs and roads do not soak up rain. Within minutes it reaches the street drains. What happens next depends on the system. **Separate sewers** have two sets of pipes: sewage goes to the plant, rain goes to the river. **Combined sewers** have one, which is simple until it rains.

::: diagram dg-sewer keys=dg.sewer
cap: Fig. 3. Left: a combined sewer. Rain and sewage share a pipe, which spills when full. Right: separate sewers, each going its own way. Not to scale.
aria: Two sections side by side. On the left, a house and a street drain join one pipe leading to the plant, with an overflow to the river. On the right, two pipes lead to the plant and to the river.
one: Combined
two: Separate
rain: rain
plant: to the plant
over: spills when full
river: rain to river
:::

**Try it once.** Our town has 40 hectares of roofs and roads. With 10 mm of rain, 400,000 m² × 0.01 m = {=ch3.rain} m³. That is more than a whole day of sewage ({=ch1.flow} m³), and it arrives within two hours. If the plant can take three times its normal flow, about {=ch3.spill} m³ leaves through the overflow.

::: lab ch3-model
model.title: How much spills in one storm?
model.how: See how much the default storm spills. Then try two cures: a larger storage tank, or more rain kept in gardens and porous paving. Finally, spread the same rain over more hours.
ctl.r: Rain
ctl.h: How long it lasts
ctl.k: Rain kept where it falls
ctl.v: Storage tank
cv.aria: Above, inflow, the plant’s limit and the overflow against time; below, water stored in the tank and the total spilled
cv.x: hours
cv.q: flow (m³/s)
cv.w: water (m³)
cv.in: into the sewer
cv.cap: plant’s limit
cv.over: overflow
cv.tank: in the tank
cv.sum: total spilled
read.r: Rain entering the sewer
read.s: Overflow
read.d: Sewage in the overflow
read.n: Tank needed for no overflow
say.none: <em>No overflow.</em> What the tank holds is sent to the plant after the storm.
say.some: <em>Less than half of the rain’s volume spills.</em> The rest would need a larger tank, or more rain kept on the ground.
say.much: <em>Most of the rain goes into the river, and it takes sewage along.</em>
:::

Only about {=ch3.sew} m³ of the overflow is sewage, equal to {=ch3.day}% of the town’s daily amount. The rest is rain. That does not make it harmless: a storm also stirs up what had settled in the pipes, which the model leaves out. If half the rain were kept by green roofs, rain gardens and porous paving, the overflow would drop to about {=ch3.half} m³.

### What do real cities do? {#h.tideway .sub3}

In 2004 the EPA told Congress that combined systems in 32 states (counting the District of Columbia) spilled about 850 billion gallons a year, roughly 3.2 billion m³. That estimate is more than twenty years old.

London dug a giant tunnel under the Thames to catch its overflows. Thames Water’s figures, which come from a model, are an average of more than 21 million m³ a year before the tunnel and just under 3 million in 2025, 86% less. The operators add two cautions: 2025 was fairly dry, and the tunnel was not at full capacity for about half of the year.

The EU’s 2024 directive sets a non-binding goal: overflows should carry no more than 2% of the yearly load collected in dry weather. China’s environment ministry said in 2026 that wet-weather overflow is a problem worldwide and in China too, and that some of its plants can treat 30 to 50% more when it rains.

The model treats the town as one bucket. Rain rises, then falls evenly, reaches the sewer at once, and the pipes themselves store nothing. The 40 hectares and the factor of three are our settings. It can show which cure helps, but not which street will flood. For how big tunnels like these are dug, see [[how-tunnels-are-built-underwater#ch3|How Are Underwater Tunnels Built?, chapter 3]]. {.take}

## What happens first at a sewage treatment plant? {#ch4}

::: strings
toc: What happens first at the plant?
:::

Start with what is cheap: catch what can be caught, and let sink what will sink. Bars and gravity need little power and remove about a third of the pollution. {.law}

First come the **screens**, rows of upright bars. The EPA’s primer describes some with gaps of about half an inch, or 13 mm. Rags, plastic and sticks catch on them and are raked off by machine. Next is the **grit chamber**, where sand and small stones sink before they can wear out the equipment. All of this goes to landfill or is burned.

Then comes the **primary settling tank**. Water drifts slowly through a wide tank, heavy matter sinks, and grease floats up and is skimmed off. The rule is the same as in a drinking-water plant: area counts, not depth. See [[how-tap-water-reaches-you#ch2|chapter 2 of the first essay]]. The difference is that there, chemicals first make fine grains clump; here the solids are larger and more plentiful, and often settle without help.

**Try it once.** An open-access textbook says this step removes 25 to 35% of the BOD₅. At 30%, {=ch4.kept} of our town’s {=ch1.food} kg settles and {=ch4.left} kg stays in the water, {=ch4.mgl} mg in every litre. The same book counts 60 g of suspended solids per person per day; if 60% of that settles, it comes to {=ch4.sludge} kg. Sludge is about 98% water, so those solids fill {=ch4.wet} m³. Chapter 8 follows them.

The remaining {=ch4.left} kg is mostly dissolved, or too fine to sink. Bars cannot catch it and gravity cannot pull it down. It has to be eaten. {.take}

## What is activated sludge? {#ch5}

::: strings
toc: What is activated sludge?
:::

Activated sludge is a tankful of bacteria living in clumps. They eat and grow, sink when the water is still, and are pumped back to eat again. The process works only if they can be kept. {.law}

There is nothing exotic about it. Leave sewage standing, bubble air through it, and after some days brown flecks appear. In 1914 two chemists in Manchester, Ardern and Lockett, reported that if they kept those flecks and added them to the next batch, it was cleaned faster, and the batch after that faster still. The old flecks were full of bacteria that had already grown.

### How do bacteria eat something dissolved? {#h.eat .sub3}

Bacteria have no mouths. They release [[enzymes|enzymes]] that cut large molecules into pieces small enough to absorb. Part of the food is burned for energy and becomes carbon dioxide and water, a small stretch of the [[carbon-cycle|carbon cycle]]. The rest becomes new bacteria. With plenty of food they multiply fast, and as food runs short they slow down. This is the same kind of rule as [[logistic-growth|population growth]], except that here fresh food keeps flowing in.

The trouble is that water keeps flowing out as well.

### What if the bacteria are not sent back? {#h.wash .sub3}

**Try it once.** The town’s {=ch1.flow} m³ a day pass through an aeration tank of {=ch5.vol} m³ in 6 hours, or 0.25 days. If the bacteria leave with the water, they too stay only {=ch5.age0} days on average. At typical textbook growth rates they barely keep up: {=ch5.food0} mg/L goes out, against {=ch4.mgl} coming in.

The cure is a **second settling tank** after the aeration tank. The clumps sink, most are pumped back to the aeration tank, and a few are removed. If only 2.5% are lost on each pass, the average stay is 0.25 ÷ 0.025 = {=ch5.age} days. This is the **sludge age**. The water stays 6 hours, the bacteria {=ch5.age} days. They build up to about {=ch5.cells} mg/L, and the dissolved food falls to about {=ch5.food} mg/L.

::: diagram dg-loop keys=dg.loop
cap: Fig. 4. The activated-sludge loop. Water passes straight through. Bacteria settle in the second tank; most go back and a few are removed. How many are removed decides how long they stay. Not to scale.
aria: An aeration tank and a second settling tank with water passing left to right; a pipe returns settled sludge to the aeration tank, and a thinner one removes the surplus.
in: sewage
air: air
tank: aeration tank
settle: settling tank
out: clear water
back: most bacteria go back
waste: a few removed
:::

::: lab ch5-model
model.title: Keep a tank of bacteria alive
model.how: By default 97.5% of the bacteria are kept on each pass. Slide that down to 0 and watch the tank wash out. Bring it back, then cool the water to 5 °C and see whether the ammonia eaters can still hold on.
ctl.h: Water stays in the tank
ctl.b: Bacteria kept on each pass
ctl.t: Temperature (for ammonia eaters only)
cv.aria: Above, dissolved food falling over the days, with the EU limit dashed; below, the concentration of bacteria rising
cv.x: days
cv.s: food left, BOD₅ (mg/L)
cv.b: bacteria (mg/L)
cv.food: food left
cv.lim: EU limit, 25
cv.bug: bacteria
read.a: Sludge age
read.s: Food left after 40 days
read.x: Bacteria in the tank
read.n: Ammonia eaters
nit.yes: can stay
nit.no: washed out
say.out: <em>Washed out.</em> The bacteria leave faster than they grow, and the waste flows straight through.
say.thin: The bacteria hold on but <em>cannot finish the meal</em>. Keep more of them.
say.ok: <em>The food is eaten.</em> The slow-growing ammonia eaters have not settled in.
say.nit: <em>The food is eaten, and ammonia is dealt with too</em> (chapter 6).
say.thick: The sum comes to more than 4,000 mg/L. <em>A real settling tank struggles with sludge this thick</em>: remove some, or build a larger tank.
:::

### Why are they willing to sink? {#h.floc .sub3}

A single bacterium is too small to settle. Luckily they produce slime that glues them into **floc**. Protozoa live in the floc as well and eat stray bacteria, which clears the water. They are [[population-ecology#step2|predator and prey]], in a tiny [[food-web|food web]]. If too many thread-like bacteria grow, the floc becomes as fluffy as cotton wool and will not sink. Operators call this **bulking**, and it is one of their oldest troubles.

The model has only dissolved food and one “average” bacterium, with typical values for 20 °C, a perfectly mixed tank and a settling tank that works. Real effluent also carries some floc, so its BOD₅ is higher than the model’s. Trust the shape of the curves; the numbers have to be measured at each plant. {.take}

## Why do plants blow air, and why remove nitrogen and phosphorus? {#ch6}

::: strings
toc: Why blow air? Why remove nitrogen and phosphorus?
:::

Bacteria breathe while they eat, so the air must never stop, and that is the plant’s largest use of power. Nitrogen and phosphorus are not used up, and whatever stays in the water feeds algae. {.law}

Stand beside an aeration tank and you see a surface boiling with bubbles. Oxygen [[dissolution-saturation|dissolves poorly in water]], at most about {=ch7.sat} mg/L at 20 °C. The bacteria use it up quickly, so it has to be supplied all the time. A fact sheet from the University of Michigan puts aeration at 25 to 60% of a plant’s energy use.

**Try it once.** Our town still has {=ch4.left} kg of BOD₅ a day. At a sludge age of 10 days, each kilogram takes about 0.91 kg of oxygen, {=ch6.o2} kg in all. Suppose 100 kg of nitrogen must also be turned into nitrate, at 4.57 kg of oxygen per kilogram: another {=ch6.nit} kg. One kilowatt-hour gets about 1.1 kg of oxygen into the water (worked out from a textbook design example). Together that is about {=ch6.kwh} kWh a day, {=ch6.per} kWh per m³ of sewage, or about {=ch6.year} kWh per person per year.

### Why do rivers and lakes turn green? {#h.green .sub3}

Urine is rich in nitrogen, and faeces and some cleaning products contain phosphorus. Both are plant nutrients. In a lake they set off a burst of algae and the water turns green. When the algae die, bacteria break them down and use up the oxygen. This is **eutrophication**.

Removing nitrogen takes two groups of bacteria with opposite habits. The first needs oxygen and turns ammonia into nitrate: **nitrification**. The second lives where there is no free oxygen, breathes the oxygen in the nitrate instead, and lets nitrogen gas bubble away: **denitrification**. Air is already 78% nitrogen, so this simply returns it. There is a bonus: for 100 kg of nitrogen, {=ch6.back} kg of oxygen is saved.

::: diagram dg-nitro keys=dg.nitro
cap: Fig. 5. Removing nitrogen in two steps. With air, ammonia becomes nitrate. Without air, nitrate becomes nitrogen gas and returns to the sky. A sketch.
aria: From left to right: ammonia passes an aerated tank and becomes nitrate, then a tank without air, and leaves upwards as nitrogen gas.
nh: ammonia
no: nitrate
gas: nitrogen gas
airy: air on
airyd: uses oxygen
still: air off
stilld: saves oxygen
name1: nitrification
name2: denitrification
:::

The first group grows slowly and dislikes cold. Its minimum sludge age, as quoted in the textbook, is 3.5 days at 20 °C, 9.5 at 10 °C and 12 at 5 °C. So ammonia is harder to remove in winter. China’s standard allows for this: its strictest class limits ammonia nitrogen to 5 mg/L, but to 8 when the water is at 12 °C or below.

Phosphorus does not turn into a gas. It can only be removed as a solid. One way is to add a salt of aluminium or iron, or lime, which the EPA says can take out more than 95% of the phosphate. The other is to use bacteria that store phosphorus in their bodies, and then remove them with the sludge.

### How strict are the limits? {#h.limits .sub3}

- **China**, GB 18918-2002, class 1A, daily averages: BOD₅ 10, total nitrogen 15, total phosphorus 0.5 mg/L. An amendment of 2025 added ceilings for single samples. {#s1}
- **European Union**, 2024 directive: BOD₅ 25 mg/L. For larger plants and sensitive waters, total nitrogen 8 to 10 and total phosphorus 0.5 to 0.7 mg/L, or a set percentage removed. {#s2}

### Is treated sewage disinfected? {#h.disinfect .sub3}

The earlier steps remove many germs but not all. Before release the water may be treated with chlorine or ultraviolet light; how they work is in [[how-tap-water-reaches-you#ch4|chapter 4 of the first essay]]. The aim is different here. Tap water should keep a little chlorine to protect it on the way. Water going to a river should not, because chlorine harms river life, so it is often removed again. China’s 2025 amendment sets the limit for faecal coliforms at 10,000 per litre for water released and 1,000 for water reused. One stated reason is to avoid over-chlorinating and harming rivers.

The oxygen gained per kilowatt-hour depends on equipment, temperature and depth, and our 100 kg of nitrogen is a round assumption. Real plants measure as they go and turn the blowers down when there is enough oxygen. {.take}

## What happens if sewage goes straight into a river? {#ch7}

::: strings
toc: What if sewage goes straight into a river?
:::

The worst place is not at the outfall but downstream. Bacteria in the river eat the waste and use up oxygen, while air slowly puts oxygen back. In between lies a stretch where fish cannot breathe. {.law}

Right at the outfall the water looks dirty, yet there is still oxygen in it, because the bacteria have only begun to eat. A few days downstream they have used the most, and oxygen is at its lowest. Further on there is less food left, air gains the upper hand, and the river recovers. In 1925 Streeter and Phelps turned this tug of war into a formula:

`D = k₁·L₀ ÷ (k₂ − k₁) · (e^(−k₁t) − e^(−k₂t)) + D₀·e^(−k₂t)`

D is the oxygen that is **missing**, and D₀ the amount missing at the start. L₀ is the oxygen that the remaining food will need in the end (BOD₅, from chapter 1, is what microbes use in the first five days; L₀ counts until everything is eaten, so it is larger), k₁ is the speed of eating, k₂ the speed at which air refills the water, and t the days of travel. A large k₂ is good: shallow, lively rivers refill quickly, and deep, slow ones do not.

**Try it once.** The town releases its 0.035 m³/s untreated into a small river of 1 m³/s whose own BOD₅ is 2 mg/L. After mixing, the BOD₅ is (1 × 2 + 0.035 × 400) ÷ 1.035, about {=ch7.mix} mg/L, and L₀, the oxygen needed to finish the meal, about {=ch7.ult} mg/L. Now the oxygen. We set k₁ to 0.23 per day and k₂ to 0.4 per day at 20 °C, and the river’s speed to 0.25 m/s; the river arrives with 95% of the oxygen it can hold, the sewage with 2 mg/L. Then oxygen is lowest about {=ch7.km} km downstream, after {=ch7.day} days, at {=ch7.low} mg/L. According to the EPA, most water animals cannot cope with less than about 3 mg/L of oxygen, 3 to 5 is stressful, and above 5 to 6 they have enough.

::: lab ch7-model
model.title: A river catches its breath
model.how: Start with untreated sewage and find the lowest point. Switch to “Fully treated”. Then switch back and warm the water, or reduce the river’s flow. Which is worse?
kind.lbl: Released into the river
kind.raw: Untreated
kind.set: Settled only
kind.good: Fully treated
ctl.q: River flow
ctl.t: Water temperature
ctl.k: How fast air refills it
cv.aria: Dissolved oxygen against distance downstream, falling and then recovering, with a dashed line at 5 mg/L and a line for saturation
cv.x: distance downstream (km)
cv.y: dissolved oxygen (mg/L)
cv.do: dissolved oxygen
cv.sat: the most it can hold
cv.five: 5 mg/L
read.c: Lowest oxygen
read.k: Lowest point at
read.l: Below 5 mg/L, within 150 km
read.s: Most it can hold
say.good: Above 5 mg/L all the way: <em>the river can digest this by itself</em>.
say.low: One stretch falls to between 3 and 5 mg/L: <em>fish struggle</em>.
say.bad: One stretch falls below 3 mg/L: <em>most fish cannot stay</em>.
say.none: <em>In one stretch the oxygen is gone.</em> The water turns dark and foul as bacteria that need no oxygen take over.
:::

If the sewage is only settled and no bacteria have worked on it, the lowest point is {=ch7.mid}. Treated to 25 mg/L, it is {=ch7.clean}, and the dip is hardly visible. Warm the river from 20 to 28 °C and the untreated case falls to {=ch7.hot}, because warm water holds less oxygen and the bacteria eat faster. Low rivers in hot summers are the most at risk.

A river is shared, and those who pollute it do not bear the losses downstream. Economists call this an [[externalities|externality]], and it is one reason for having discharge limits.

The model has one outfall and a straight, even river. It leaves out algae, mud on the bed and ammonia. Algae release oxygen by day and use it at night, so in real rivers oxygen is often lowest just before dawn. Our rates are common textbook values. For a real river they have to be measured. {.take}

## Where does the sludge go, and can treated water be reused? {#ch8}

::: strings
toc: Where does the sludge go? Can water be reused?
:::

Clean water and dirty sludge come out together, and both need somewhere to go. Sludge can make gas for power, and water can be cleaned until it is fit to drink. {.law}

### Sludge and biogas {#h.gas .sub3}

The solids that settled and the surplus bacteria together make **sludge**. Many plants put it in a large sealed tank without air, where other microbes slowly break it down and give off **biogas**, 60 to 70% of it methane. This is **anaerobic digestion**. It leaves less sludge, less smell, and gas that can drive a generator.

**Try it once.** An EPA report of 2011 gives a rule of thumb of one cubic foot of gas per person per day, 28 litres. For our town that is about {=ch8.gas} m³ a day. By the same report, the gas from 10,000 people can drive about 26 kW of electricity. For our town that is 2 × 26 × 24, about {=ch8.kwh} kWh a day, roughly as much as the {=ch6.kwh} kWh the air took in chapter 6. But air is only part of a plant’s power use; pumps and sludge handling need some too.

Compare a real plant. The one at Durham, Oregon, serves about 250,000 people. Its old engine was rated at 500 kW, and its sewage gave about 30% more gas than that engine could burn, which again comes to about 26 kW per 10,000 people. The plant then began adding grease from restaurant traps and put in larger engines. It now makes 13 million kWh a year, more than twice the rule of thumb per person. The EPA worked out its rule for a plant more than ten times the size of our town’s, and a small plant may not be able to afford a digester. The EU’s new directive asks each member state’s larger plants, taken together, to produce as much renewable energy as they use by the end of 2045.

What is left may be dried and burned, buried, or spread on fields as fertiliser. The EPA’s primer of 2004 says more than half of it went onto land in the United States at the time. That is acceptable only if metals and germs are kept under control, which is one more reason not to pour chemicals down the drain (chapter 11).

### Can treated sewage become drinking water? {#h.reuse .sub3}

Technically, yes. A common route has three steps: very fine filters remove bacteria, a **reverse osmosis** [[membrane-transport|membrane]] holds back most dissolved substances, and ultraviolet light finishes the job.

- **Singapore’s** NEWater. According to 2017 figures from the World Health Organization (WHO), capacity was 760,000 m³ a day, almost 40% of demand. Most goes to industry. A small share is added to reservoirs, mixes with natural water and is treated again as tap water. {#r1}
- **Orange County, California.** Up to about {=ch8.ocwd} m³ a day (130 million gallons), enough for a million people. The water is injected or soaked into the ground and pumped up later. The water district says it takes about half the energy of importing water, and a third of that of desalinating seawater. {#r2}
- **Windhoek, Namibia.** Since 1968 it has added reclaimed water directly to its supply, because it had few other sources. An early ten-year study found no rise in diarrhoeal disease. {#r3}

In the first two, water spends time in a reservoir or underground: **indirect** reuse. Windhoek skips that step: **direct** reuse. Rivers do something similar everywhere, since one town’s effluent is often upstream of another town’s intake. The [[water-cycle|water cycle]] has no new water in it.

The gas and electricity figures are rules of thumb and vary with the sludge and the temperature of the tank. The membranes also leave behind a salty concentrate that needs its own disposal. {.take}

## How does a septic tank work, and what if there is no sewer? {#ch9}

::: strings
toc: How does a septic tank work?
:::

A septic tank is a small treatment plant without electricity. Heavy matter sinks, grease floats, and the clearer water between them flows out to the soil, which finishes the cleaning. It slowly fills up, so it has to be pumped. {.law}

More than one in five US households has one. All the water from the house runs into a sealed box in the ground and stays there for some days.

::: diagram dg-septic keys=dg.septic
cap: Fig. 6. A septic tank in section. Scum on top, sludge below; the water between them leaves through a T-shaped pipe and seeps from the drainfield into the soil. Not to scale.
aria: A buried box with layers of scum, clearer water and sludge; a T-shaped outlet leads right to a perforated pipe, from which water seeps into the soil.
in: from the house
scum: scum (grease)
clear: clearer water
mud: sludge
out: to the soil
soil: microbes in the soil finish it
:::

The tank does half the work. The water leaving it still carries germs and nitrogen, and the soil under the **drainfield** has to filter it while microbes there break the rest down. The EPA advises an inspection at least every three years and pumping typically every three to five. A tank is due when sludge and scum fill more than a quarter of its depth. The agency also says that 10 to 20% of systems fail at some point.

::: lab ch9-model
model.title: How often should a septic tank be pumped?
model.how: The default is 3 people, 4 m³ and no pumping. See when it reaches a quarter. Then pump every 3 years, and raise the number of people to 6. Is that still often enough? The model assumes that after each pumping sludge builds up at the fast first-year rate again.
ctl.v: Tank size
ctl.p: People
ctl.l: Sludge per person after the first year
ctl.e: Years between pumpings
never: never
cv.aria: Share of the tank filled with sludge rising over the years and dropping to zero at each pumping, with dashed lines at a quarter and a half
cv.x: years
cv.y: sludge, % of tank
cv.s: sludge
cv.q: time to pump
cv.h: half full
read.q: Reaches a quarter
read.h: Reaches half
read.d: Shortest stay of the water
read.t: At its fullest
over: not in 10 years
say.ok: Never above a quarter: <em>a comfortable schedule</em>.
say.mid: Over a quarter but under half: <em>time to pump</em>.
say.bad: Over half full. <em>Solids are carried into the soil and can block the drainfield.</em> Pumping costs far less than a new drainfield.
:::

**Try it once.** Three people use 450 litres a day, so an empty 4 m³ tank holds their water for about {=ch9.days} days. Irish researchers measured 27 tanks (I could read only the abstract): about 250 litres of sludge per person in the first year, falling below 150 a year after two years. At that upper value the tank reaches a quarter in {=ch9.quarter} years and half in {=ch9.half}, when water stays only about {=ch9.later} days.

The two lines mean different things. A quarter is the EPA’s signal to pump. Half is the limit set in the Irish study, which on that basis recommends pumping every 3 to 5 years, and which notes that it found more sludge than studies elsewhere. A table from Oregon State University gives 3.7 years for three people with a tank of nearly this size (1,000 US gallons, about 3.8 m³), close to our time to half full. So take the years as a rough guide. What decides is the depth measured at an inspection.

In rural China the **three-compartment tank** is common. Waste passes through three chambers in turn. Guidance for villages in Ningxia asks for at least 20 days in the first, 10 in the second and 30 in the third, sealed so that it ferments.

**Safety: never enter a septic tank, not even to rescue someone.** Hydrogen sulphide and methane collect in it, and there may be too little oxygen to breathe. At high concentrations hydrogen sulphide dulls the sense of smell, and at extreme ones it can knock a person out and kill. Methane can explode. Do not open the lid yourself, keep flames away, and keep the lid secure and children off it. Leave pumping to professionals.

**If someone falls in or collapses inside:** stay out and do not go in after them. Call the emergency services at once (911, 999, 112 or your local number; 119 and 120 in China). Say that it is a septic tank, that there may be toxic gas, and how many people are inside. In 2018 China’s work-safety authorities reported on eight accidents in sewage pits, septic tanks and similar confined spaces. Each began with one person in trouble. Others went in to help, one after another, and 26 people died.

### How many people have safe sanitation? {#h.world .sub3}

WHO and UNICEF use one definition everywhere. **Safely managed sanitation** means a toilet that keeps waste away from people, is not shared with other households, and whose waste is treated: on the spot, or after being emptied or piped away. So a well-kept septic tank counts, and a sewer that empties raw into a river does not.

::: diagram dg-world keys=dg.world
cap: Fig. 7. Share of people using safely managed sanitation, 2024. Data: WHO/UNICEF Joint Monitoring Programme, published by the World Bank. How complete the data are varies by country.
aria: Bar chart: Japan 99.2%, United Kingdom 97.8%, United States 97.0%, South Africa 73.8%, China 68.9%, India 62.8%, world 58.5%, Brazil 55.0%, Bangladesh 37.3%, Nigeria 32.2%, Ethiopia 8.1%.
jp: Japan
uk: United Kingdom
us: United States
za: South Africa
cn: China
in: India
all: World
br: Brazil
bd: Bangladesh
ng: Nigeria
et: Ethiopia
:::

Another figure is often quoted for China: according to the housing ministry, 99.14% of the sewage in its cities was treated in 2025. The two do not conflict. That one counts water, in cities only. The chart counts people, in the whole country, and looks at the toilet too. WHO estimates that in 2024 354 million people still had to relieve themselves in the open, and that unsafe sanitation causes about 564,000 deaths a year, mostly from diarrhoea.

The model treats sludge as a layer that grows evenly, ignores scum and temperature, and restarts at the first-year rate after every pumping. No measurement backs that last step: the study looked at tanks newly put into use. Without pumping its curve climbs to 100%; a real tank would send solids into the soil long before that. For your own tank, go by what a professional inspection finds and by your local rules. {.take}

## How can sewage reveal an epidemic? {#ch10}

::: strings
toc: The frontier: disease testing and trace chemicals (2026)
:::

Sewage may show that a city is ill before its clinics do, because people who never see a doctor still use the toilet. The hard part is turning the reading into a number of people. {.law}

Infected people often shed fragments of a virus in their stool. One bottle of water from a treatment plant samples hundreds of thousands of people at once, without telling them apart. It also catches those whom clinics miss: people without symptoms and people who do not get tested. How such numbers show whether an outbreak is growing is explained in [[public-health|public health]].

### How many days ahead is it? {#h.lead .sub3}

That depends on what you compare it with. In spring 2020 a team from Yale tested sludge in New Haven every day. The signal ran 0 to 2 days ahead of positive tests counted **by the day the sample was taken**, 1 to 4 days ahead of hospital admissions, and 6 to 8 days ahead of positive tests counted **by the day they were reported**. Most of the “early warning” was time saved on testing and paperwork.

::: diagram dg-lead keys=dg.lead
cap: Fig. 8. New Haven, 2020: how many days the signal in sludge ran ahead of three other counts. Source: Peccia and others, Nature Biotechnology, 2020.
aria: Three bars: 0 to 2 days ahead of cases by sampling date, 1 to 4 days ahead of hospital admissions, 6 to 8 days ahead of cases by report date.
a: cases, by sampling date
b: hospital admissions
c: cases, by report date
x: days ahead
:::

Polio is another example. In 2022 London found vaccine-derived poliovirus in its sewage: 135 isolates in 30 samples between February and November. Children aged 1 to 9 in the city were offered an extra dose. None was found after early November, and no case of paralysis was reported in England.

### Well established {#h.est .sub3}

- **Let bacteria eat, then let them settle.** After more than a century this is still the workhorse of city sewage treatment. {#e1}
- **Membranes and ultraviolet light can clean sewage to drinking-water standard.** Orange County and Singapore do it every day. {#e2}

### Getting better {#h.better .sub3}

- **Routine surveillance.** The system run by the US Centers for Disease Control and Prevention (CDC) had more than 1,800 sites in 2024, covering about 45% of the population. The EU’s new directive requires member states to set up monitoring of sewage for public health, with the viruses of COVID-19, polio and influenza among the candidates. {#b1}
- **Removing traces of medicines and cosmetics.** Ordinary bacteria do not eat them well. The EU is phasing in an extra step for larger plants that must remove at least 80%. {#b2}

### Still argued {#h.argue .sub3}

- **Who pays for that extra step?** The EU directive asks producers of medicines and cosmetics to cover at least 80% of the cost. Whether the maker should pay, or everyone who uses medicines, is disputed. {#a1}
- **May a wipe be labelled “flushable”?** See the next chapter. {#a2}

### Still open {#h.open .sub3}

- **How do you get from a virus reading to a number of infections?** People shed different amounts, rain dilutes the sample, and the fragments decay on the way. For now the trend is more reliable than the level. {#o1}
- **If downpours get heavier, what storm should a sewer be built for?** Pipes stay in the ground for a very long time, and future rain is uncertain. {#o2}

Surveillance should answer how a district is doing. It should not be used to trace a household or a person, and the smaller the area sampled, the more that line matters. This chapter was written in December 2026 and will go out of date sooner than the others. {.take}

## Can you flush wet wipes? What should never go down the drain? {#ch11}

::: strings
toc: Can you flush wet wipes? What not to flush
:::

A toilet takes three things: urine, faeces and toilet paper. Everything else goes in the bin. {.law}

{.qs}
- **Wet wipes: no, even if the pack says “flushable”.** In 2019 Ryerson University in Canada tested 101 single-use products. Of the 23 labelled flushable, none broke up completely and only two did so in part. All 11 toilet papers did. In a 2017 study for the British water industry, baby wipes made up more than 75% by weight of the products that could be identified in blockages. Products designed to be flushed were under 2%. {#q1}
- **Cooking fat and oil: no.** It is liquid while hot, sets in the pipe, and glues wipes and paper into a lump, known as a fatberg. Let it cool, scrape it into the bin and wipe the pan with paper before washing. {#q2}
- **Dental floss, cotton buds, sanitary products, nappies, cat litter, coffee grounds.** They do not break up, or they settle in the pipe. {#q3}
- **Kitchen paper and tissues.** They are made to stay strong when wet. Toilet paper is made to do the opposite. {#q4}
- **Medicines: look for a take-back point first.** The US Food and Drug Administration (FDA) says to use one whenever you can. Only the few medicines on its flush list should be flushed, and only if no take-back is available. Rules differ by country, so ask a pharmacist. {#q5}
- **Paint, solvents, pesticides, large amounts of strong cleaner.** Treatment plants and septic tanks both depend on living bacteria. Take these to a hazardous-waste collection point. {#q6}
- **When a drain runs slowly.** Try hot water, a plunger or a drain snake before a caustic opener, above all if you have a septic tank. If several drains slow down at once, or water comes up through a floor drain, the trouble is probably in a shared pipe: call the building manager or the utility. {#q7}

If a toilet backs up during heavy rain, stop using water, keep away from what comes up, and call. Wash your hands with soap if you have touched it.

In one sentence: what you flush does not vanish. Bacteria eat it, it settles as sludge or leaves as gas, and the water returns to the river, upstream of somebody else. {#sum .sum}

::: footer
**Sources.** Overview: US EPA, *Primer for Municipal Wastewater Treatment Systems* (2004). Sewer slopes: *Recommended Standards for Wastewater Facilities*, the “Ten States Standards” (2014); traps: an article by the International Code Council. Overflows: EPA report to Congress (2004); Thames Water (October 2026) and the Tideway report on 2025; questions and answers from China’s environment ministry (January 2026). Settling, activated sludge, oxygen and nitrogen: M. von Sperling, *Activated Sludge and Aerobic Biofilm Reactors* (open access); growth values: course slides by L. Moore (2020); the discovery of 1914: Ardern and Lockett, *Journal of the Society of Chemical Industry* (1914), as described in a review by Barnard and Stensel (2014). Energy: University of Michigan (2026); biogas: EPA (2011); the Durham plant: a US Department of Energy project profile (2018). Limits: GB 18918-2002 with its 2025 amendment; EU Directive 2024/3019 (read in the Council’s text). Rivers: open lecture slides from MIT; EPA fact sheet on dissolved oxygen (2021). Reuse: EPA summary on Singapore; Orange County Water District; a case study of Windhoek (2014). Septic tanks: EPA; Mahon and others (2022, abstract only); Oregon State University Extension, EC 1343; guidance for rural Ningxia, China. Septic tank safety: the State Council Work Safety Commission’s notice on China’s emergency-management ministry site (2018); a warning on manure pits from the US National Institute for Occupational Safety and Health (1993); the UK Health and Safety Executive’s leaflet *Confined spaces* (2013); Wisconsin Department of Health Services on sewer gas. Sanitation: WHO (2026) and the definitions of the Joint Monitoring Programme, with country data from the World Bank; China’s 2025 treatment rate from the housing ministry’s bulletin on urban construction (read in a repost). Epidemics: Peccia and others (2020); CDC, *Emerging Infectious Diseases*; UK Health Security Agency (2023). Wipes: Water UK (2017); the Ryerson University test report by Khan, Orr and Joksimovic (2019), paid for by a group of Canadian municipal sewer officers. Medicines: FDA. The full list with links is in BRIEF.md in this page’s source folder.

**Models.** Chapter 2: Manning’s equation in a partly full round pipe. Chapter 3: a water balance minute by minute. Chapter 5: a mixed tank with return of bacteria and Monod growth. Chapter 7: Streeter and Phelps, with decay limited by the supply of oxygen once it runs out. Chapter 9: sludge building up at one rate in the first year and another afterwards.

Written by Claude Code (claude-opus-5-6), checked against the sources above while writing. It explains principles and does not replace advice from your utility, your health department or a professional.
:::
