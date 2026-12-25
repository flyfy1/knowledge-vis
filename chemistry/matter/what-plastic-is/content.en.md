---
lang: en
title: What Is Plastic Made Of, and What Do the Recycling Numbers Mean?
desc: What is plastic made of, why doesn't it decompose, and what do the recycling numbers mean? Long chains, the 450-year claim, microplastics and recycling.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.deg: {v} °C
u.nm: {v} nm
u.um: {v} µm
u.mm: {v} mm
u.year: {v} years
u.gpa: {v} GPa
u.mpa: {v} MPa
u.kpa: {v} kPa
u.times: {v} times
u.kg: {v} kg
na: —
never: no change measured
:::

# What Is Plastic Made Of, and What Do the Recycling Numbers Mean? {#hero}

::: strings
kicker: Chemistry · Matter · A hands-on essay
:::

A candle and a plastic bag are both carbon and hydrogen.<br>Why does one melt at a touch and the other outlast its owner? {.sub}

Because the molecules of plastic are far longer. **Plastic is a pile of very long molecular chains, usually with something added to tune it.** Most of it starts as small molecules from oil and natural gas, which clip together one after another into chains thousands or tens of thousands of links long. Long chains tangle, so the material is strong. The bonds along them are tough and few living things can cut them, so the material stays around. The number in the triangle on the bottom tells you **which plastic it is**. It does not say “this can be recycled”, and it does not say “this is safe”. {.lead}

An AI wrote this essay. The models are simplified, and where a number is my own choice I say so. Real-world numbers were checked against sources and carry their year and region; where I read only a paper's abstract, I say that too. On microplastics and health, the page reports what has been measured and how sure it is. It is not medical advice. **One thing up front: do not burn plastic yourself.** Chapter 5 explains why. {.note}

## What is plastic made of? {#ch1}

::: strings
toc: What plastic is made of
:::

The bulk of any plastic is a polymer: one small part, repeated thousands of times in a long chain. {.law}

Take a candle and a supermarket bag. The paraffin in the candle is made of short chains, 20 to 40 carbon atoms long, with hydrogen hanging off each carbon. The bag is polyethylene. Its carbon and hydrogen are arranged almost exactly the same way, only the chain is much longer. One open textbook gives 4,000 to 7,000 links per chain for the polyethylene used in bottles, with two carbons to a link. The parts are the same and the length differs by hundreds of times.

::: diagram dg-chain keys=dg.chain
cap: Figure 1. From small molecule to long chain (a sketch, not to scale). Ethylene is a gas whose two carbons hold each other with two “hands”. Let one hand go and it can grab the next molecule. Each white dot is a carbon; hydrogen is left out.
aria: Sketch: the first row shows four separate ethylene molecules of two carbons each; the second a short zigzag of paraffin; the third a long zigzag of polyethylene running off the picture.
a: Ethylene: a gas, 2 carbons each
b: Paraffin: 20 to 40 carbons
c: Polyethylene: many thousands
:::

The small repeated part is a **monomer**, and the long chain is a **polymer**. Change the monomer and you change the plastic: ethylene gives polyethylene, propylene gives polypropylene, styrene gives polystyrene. [[molecules-atoms#step0|Atoms and Molecules]] explains how atoms join up, and [[molecular-shapes#step0|Molecular Shapes]] why the zigzag keeps a fixed angle.

Today's monomers come mostly from oil and gas, but that is not what makes something a plastic. Polylactic acid (PLA) can be made from plants such as maize, and it is a plastic all the same.

Nor is a plastic object pure polymer. Geyer and colleagues tallied world production in 2017 and found that plastics other than fibres average about 93% polymer and 7% **additives**. Those that soften, those that fill out the volume and those that slow burning make up about three quarters of the additives.

The idea of a polymer is not very old. In the early 1920s the chemist Hermann Staudinger argued that these materials really are long joined-up chains, while many colleagues thought they were just small molecules clumped together. He received the 1953 Nobel Prize in Chemistry.

The 93% is an average over the whole world and every kind of plastic. A soft hose can hold far more than 7% additives and a baby bottle far less. The carbon count for paraffin comes from an encyclopedia entry, not a measurement paper. Jam depends on long chains too; see [[why-jam-sets#ch2|Why Does Jam Set?, chapter 2]]. {.take}

## How do small molecules become a long chain? {#ch2}

::: strings
toc: How a chain grows
:::

Parts clip onto the end of the chain one at a time, and where it stops is largely luck, so every piece of plastic is a mixture of long and short chains. {.law}

Picture children in a playground forming lines by holding hands. Whoever is last in line grabs one more child and the line grows. At any moment the last child may stop grabbing, and that line is finished. Nobody decided how long the lines should be. Some end up with four children and some with hundreds.

Polyethylene, polypropylene and polystyrene are made in much this way, called **chain growth**. There is a reactive end. It clips on a part, the newly added part becomes the reactive end, and so on until the end goes dead. Once you know the average length, you can calculate how the lengths are spread.

::: lab ch2-model
model.title: Four hundred chains, each stopping when it stops
model.how: Every chain has the same small chance of stopping at each link. Drag the average length and watch how the lengths spread, or press the button for a new batch. The bars are 400 simulated chains; the blue line is the exact calculation. The equal chance of stopping everywhere is the model's assumption.
ctl.n: Average length (links)
btn.run: Grow 400 more
cv.aria: Histogram: chain length across, number of chains up; short chains are the most common and there is a long tail; the blue line is the calculated value
cv.x: chain length (links)
cv.y: chains
cv.sim: simulated
cv.calc: calculated
cv.mean: average
read.mean: Average of this batch
read.max: Longest chain
read.short: Under half the average (calculated)
read.mass: Weight in chains above average (calculated)
say: The lengths are very uneven. About <em>{s}</em> of the chains do not reach half the average, yet about <em>{m}</em> of the weight sits in chains above it. The longest in this batch is <em>{x}</em> times the average.
:::

Wherever you drag it, the shape is much the same: short chains win on number, long ones carry most of the weight. That is why a “molecular weight” for a plastic has to say which average it is. In this model, averaging by weight can give nearly twice the figure you get by counting chains.

There is a second route, **step growth**, used for the PET in bottles and the nylon in tights. Each part has a clip at both ends and any two can join. This route gives long chains only if almost every clip closes. With 98% closed, the average is just {=ch2.c98} links; with 99%, it is {=ch2.c99}.

The model knows only “go on” and “stop”. In real production chains also branch or pass their reactive end to another chain, and makers use different catalysts to get more even lengths. This page does not explain how to make plastic; that is work for a plant. For why a small hole in nylon tights turns into a long run, see [[how-knitting-and-weaving-work#ch7|Knitting vs Weaving, chapter 7]]. {.take}

## Why does a longer chain make a stronger plastic? {#ch3}

::: strings
toc: Long chains tangle
:::

The longer the chains, the more they tangle, and pulling them apart means letting each one slide out slowly. {.law}

Cut a bowl of noodles into one-centimetre bits and they fall apart at a nudge. Leave them whole, lift one, and half the bowl comes with it. Nothing glued them. They are just tangled.

Between chains there are only [[why-atoms-stick-together#ch7|the weak forces between molecules]]. But weak forces act everywhere, and the longer the chain, the more places it touches. Paraffin chains are short, so a little warmth lets each go its own way and the wax runs like water. Polyethylene chains stay tangled even when melted, like a very thick syrup.

A long chain does not lie straight, either. Each short stretch may point any way, so the whole traces [[random-walks#ch2|a random path]]. [[why-atoms-stick-together#ch8|Why Atoms Stick Together, chapter 8,]] covers why it curls into a coil. Here is a different question: how big is that coil, and how many other chains are squeezed inside it?

::: lab ch3-model
model.title: One polyethylene chain, from wax to plastic
model.how: Drag the number of carbon atoms: all the way left is paraffin, all the way right extra-long polyethylene. The upper picture is one chain in the melt, drawn at random each time; the lower is the melting point. Sizes, the length of a stiff stretch and melting points use published data. Tangles are counted as one per 1,250 units of mass, a common choice; published values run from 828 to 2,600.
ctl.n: Carbon atoms
btn.new: Another chain
cv.aria: The front view of one winding chain, with a scale bar in nanometres
tm.aria: Curve: number of carbon atoms on a logarithmic scale across, melting point up; it rises steeply, then flattens towards about 141 degrees; the gold dot is the chain you chose
cv.bar: {v} nm
tm.x: carbon atoms (log scale)
tm.y: melting point, °C
tm.lim: endless chain: about 141 °C
read.tm: Melting point (perfect crystal)
read.r: Span of the coil (end to end, average)
read.l: Length if pulled straight
read.k: Tangles per chain
read.g: Other chains inside the same coil
say.wax: Short, like wax. There is less than one tangle per chain, so a push scatters them. The chains in a candle have 20 to 40 carbons, at the far left end.
say.mid: Tangling has begun, about <em>{k}</em> per chain, but not much yet, so chains still slip free fairly easily.
say.long: Each chain has about <em>{k}</em> tangles and is held fast. Make it longer and the melting point hardly moves. What grows is the number of tangles.
:::

Watch the two readings part ways. The melting point soon tops out: about {=ch3.wt} °C at {=ch3.w} carbons, already {=ch3.kt} °C at 1,000, and only two or three degrees more after that. The tangles keep rising with length. So chains are made long to be harder to pull apart, not to stand more heat. The longest polyethylene, with over 100,000 links to a chain, goes into conveyor belts and bulletproof vests, but its melt is so thick that it is hard to shape.

Strength also depends on which way the chains point. Cut a strip from a plastic bag and pull slowly. The middle suddenly narrows, the narrow part gets longer and longer, and it feels tougher.

::: diagram dg-draw keys=dg.draw
cap: Figure 2. Pulling a strip of polyethylene slowly (a sketch). In the narrow neck the chains are drawn into line, and along that line the material is stronger. Fibres are drawn the same way.
aria: Sketch: above, a wide strip with squiggles pointing every way; below, the same strip narrowed in the middle, where the lines run straight.
a: Before: chains point every way
b: After: lined up in the neck
:::

Pull fast and it fails. In a teaching experiment at Cambridge, the same polyethylene drew out into a long neck at 10 millimetres a minute and snapped with almost no neck at 20. Chains need time to slide and turn. [[materials-science#step1|Materials Science]] covers stress, strain and fracture properly.

The melting formula is for crystals of short, perfectly packed chains. Real polyethylene crystals are small and flawed: common data tables give about 135 °C for the unbranched kind, some 6 degrees below the formula. Up to 43 carbons I joined six measured points from the same paper, and its formula takes over from 44. And “tangle” is a figure of speech: the chains loop around each other, they are not tied. {.take}

## Why are some plastics hard and others soft? {#ch4}

::: strings
toc: Hard, soft, brittle when cold
:::

Two things decide: whether it is warm enough for the chains to move, and how many of them have packed into neat crystals. {.law}

A throwaway polystyrene fork snaps when you bend it. A polyethylene bag survives any amount of crumpling. A soft hose goes stiff in winter. One picture covers all three.

::: diagram dg-order keys=dg.order
cap: Figure 3. The same long chains stacked two ways (a sketch). On the left all is disorder. On the right some of the chains fold into neat slabs and the rest stay loose; one chain can run through several slabs.
aria: Sketch: the left frame holds several winding lines crossing at random; the right frame holds three neatly folded blocks of parallel lines joined by loose strands.
a: Disordered
a2: polystyrene, PVC
b: Part crystal
b2: polyethylene, PP
:::

Start with the **disordered part**. When cold, the chains can hardly move, like frozen noodles. The material is hard and often brittle, and this is called the glassy state. Over a certain stretch of warming the chains begin to wriggle and the material softens fast. In one measurement polystyrene became more than a hundred times softer between 100 and 120 °C. This is the **glass transition temperature**. [[why-3d-prints-fail#ch2|Why 3D Prints Fail]] uses it to explain how printed layers bond. For polystyrene it is near 100 °C; for polyethylene it is more than a hundred degrees below zero.

Now the **neat part**. Crystals hold until their melting point. At room temperature the loose part of polyethylene has long been free to move, and the crystals hold the shape, so it is tough and not brittle. This also shows that “hard plastics are the ones with a high glass transition” is wrong. Polyethylene's is extremely low and it still makes good buckets.

How neatly chains pack depends on how straight they are. One polyethylene has almost no branches, and 70 to 80% of it can crystallise: that makes bottles and buckets. Another has branches on about 2% of its carbons and only about half fits into crystals: that makes bags and cling film. [[isomers#step1|The same atoms joined differently]] feel different in the hand.

::: lab ch4-model
model.title: Warm up a piece of plastic
model.how: Pick a plastic, drag the temperature and see how stiff it is. Each step up the chart is ten times stiffer. PVC can take a softener, and “bridges” tie the chains together. Where and how fast polystyrene softens follows a published measured curve. The other plastics borrow the same speed, which is an assumption. When things start to flow and how sharply crystals melt are my choices. The effect of crystals was set from the two polyethylenes alone.
ctl.mat: Plastic
opt.hdpe: Polyethylene (bottle)
opt.ldpe: Polyethylene (bag)
opt.ps: Polystyrene
opt.pvc: PVC
opt.pet: PET
ctl.t: Temperature
ctl.oil: Softener, share of weight
ctl.net: Bridges between chains (cross-links)
cv.aria: Curve: temperature across, stiffness on a log scale up; it falls from the glassy level, may rest on a second level, then falls to a flowing melt; the gold dot is the temperature now and the dashed line is room temperature
cv.x: temperature, °C
cv.y: stiffness (elastic modulus, log scale)
cv.room: 20 °C
read.e: Stiffness now
read.tg: Glass transition
read.tm: Crystals melt at
read.s: State
none: almost no crystals
st.glass: glassy
st.edge: softening
st.tough: tough solid
st.rubber: soft, rubbery
st.melt: melt, flows
st.net: soft net, no flow
say.glass: The chains are more or less frozen: hard, and often brittle. They begin to loosen near <em>{g}</em>.
say.edge: Right in the softening stretch. A few degrees change how it feels completely.
say.edgeX: The loose part is starting to move while the crystals still hold, so it does not give way all at once. The more crystal, the less it softens.
say.tough: The loose part can move and the crystals still hold: a give with a backbone, tough and not brittle. The crystals let go at <em>{m}</em>.
say.rubber: The chains move and no crystals hold them, so it is soft. They are still tangled, so it does not run yet.
say.melt: The chains slide past each other. It can be poured into a mould and set again by cooling, which is how thermoplastics are shaped over and over.
say.net: The bridges hold the chains, so heat softens it but never makes it flow. Heat a real one further and it chars and breaks down first.
:::

Choose PVC and drag the softener from zero to a third. The glass transition falls from 80 °C to about {=ch4.soft} °C, and a rigid pipe becomes a hose. That is not a prediction: I set it from one measurement. Applied to another laboratory's recipe (40 parts to 100 of plastic), the rule gives about {=ch4.forty} °C, and they measured 1 °C. Softeners, or plasticisers, are small molecules that sit between chains and let them slide. They are not bonded to the chains, so over the years they escape, and old plastic goes stiff and cracks. One teaching site says part of a new car's smell is exactly this.

The model catches only the outline. Only polystyrene was compared with measurements point by point: from 60 to 180 °C the model stays within a factor of three of a curve that spans almost ten thousand. For soft PVC the stiffness at room temperature agrees but the cold end does not. A real hose softens gradually from about −40 °C, while the model is too steep and too stiff there. Real polyethylene also softens steadily above room temperature, where the model is flat. The softener was set from a measurement in Brazil (50 parts to 100 of plastic, about −10 °C). Another method applied to the same sample differed by about 40 °C, so the transition is no sharp line. I left polypropylene out because this model would make it far too soft. The molecules of cocoa butter can also pack in several ways, each with its own melting point; see [[why-chocolate-turns-white#ch3|Why Does Chocolate Turn White?, chapter 3]]. Porcelain has glass in it too; for how it glues the grains together, see [[how-porcelain-is-made#ch5|How Is Porcelain Made?, chapter 5]]. {.take}

## Why can some plastics be melted again and others not? {#ch5}

::: strings
toc: Melts, or never melts
:::

If chains are only tangled, heat lets them slide. If they are bridged, the whole piece is one giant molecule and no heat will make it flow. {.law}

A water bottle shrivels in near-boiling water. The hard plastic on a pan handle never slumps into a puddle however long you cook. The difference is bridges.

::: diagram dg-net keys=dg.net
cap: Figure 4. Thermoplastic and thermoset (a sketch). Gold dots are chemical bonds between chains, the “bridges”. The left one can slide when heated. The right one cannot.
aria: Sketch: the left frame holds separate winding lines; in the right frame the same lines are tied into a net by many gold dots.
a: Thermoplastic
a2: heat to reshape
b: Thermoset
b2: chars, never melts
:::

- **Thermoplastics**: polyethylene, polypropylene, PET, polystyrene, PVC. They soften when warm, harden when cool, and can do it many times. Everything numbered 1 to 6 is one of these. {#k1}
- **Thermosets**: Bakelite, first made in 1907 and in commercial use longer than any other synthetic polymer; also the melamine resin of picnic plates. Many bridges form while it is being shaped, and then it is fixed. {#k2}
- **Rubber**: only a few bridges, so it stretches and springs back. [[why-atoms-stick-together#ch8|Why it springs back]] has a chapter of its own. {#k3}

“Does not melt” is not “safe to heat”. In 2011 Germany's Federal Institute for Risk Assessment (BfR) advised against frying, cooking or microwaving with melamine bowls and spoons, because high heat releases more melamine and formaldehyde. Below 70 °C it saw no health risk.

**Do not burn plastic of any kind.** An open fire is too cool and too uneven. It gives off fine particles and ring-shaped compounds, some of which cause cancer, and plastics containing chlorine can produce dioxins. The World Health Organization says uncontrolled burning is often the worst source of dioxins, and that destroying them takes more than 850 °C. A 2021 systematic review rated open burning of plastic a high risk that has been studied too little. Neither a home stove nor a garden fire can make it safe.

The classes blur. Some polyethylene pipe is deliberately bridged after shaping, and from then on it no longer melts. The label describes the material as it is now, not its name. {.take}

## What do the recycling numbers on plastic mean? {#ch6}

::: strings
toc: The number in the triangle
:::

They tell you only which plastic it is. Whether it can be recycled or heated is a separate question. {.law}

Turn a bottle over and there is a 1 in a triangle. Many people read that as “recyclable”. Others think a higher number is more dangerous. Both are wrong.

::: diagram dg-codes keys=dg.codes
cap: Figure 5. What the seven codes stand for in the US system. The uses on the right are common examples; the same item may be made of another plastic.
aria: Chart of the codes one to seven with the name of each plastic and common uses.
a1: PET (polyester)
b1: drinks bottles
a2: HDPE
b2: detergent bottles
a3: PVC
b3: pipes, windows
a4: LDPE
b4: bags, film
a5: PP (polypropylene)
b5: food tubs, caps
a6: PS (polystyrene)
b6: foam trays, cups
a7: Other
b7: mixtures, PLA
:::

The US plastics industry drew up the codes in 1988 to help sorters tell plastics apart. The original symbol was three chasing arrows, much like the recycling logo, and that is where the confusion began. ASTM, the standards body that took it over, later replaced the arrows with a solid triangle and stated that the code is **only for identifying the resin, not for saying whether a product can be recycled**. But the arrows are still common. No US federal rule requires the change, and a law firm counted 29 states in 2026 whose laws call for the arrows. California went the other way and restricted arrows on products that are hard to recycle. Its law was to cover goods made after 4 October 2026, but in July 2026 a federal court paused enforcement. I found no later ruling.

What about elsewhere? **China's** national standard GB/T 16288 is voluntary and gives 1 to 6 the same meanings, but 7 is not “other”. The 2008 edition runs to number 140, each a specific material, and it defines “recyclable” and “non-recyclable” separately from the number. The 2024 edition, in force since April 2025, says at the start that the marks are there to help identify the type. In the **European Union** a 1997 decision uses the same 1 to 6, and using them is voluntary. Under the new packaging regulation, packaging must carry a common label showing its material from August 2028.

Whether something can be recycled depends on whether your area collects it and somebody buys it. In US municipal waste in 2018, 29.1% of PET bottles and jars and 29.3% of natural HDPE bottles were recycled, but only 8.7% of all plastics. With the same number on it, a clear bottle finds a buyer and a thin coloured tray often does not.

The number does not tell you about heating either. Polypropylene, number 5, has a high melting point and is indeed often used for microwave tubs, but lids, additives and wear matter as well. Look for words like “microwave-safe”. Chapter 9 lists what several authorities say.

The history of the codes is from ASTM's own news release, and “no federal rule” from an encyclopedia entry. I read the Chinese standard in English translation: the table of numbers in the 2008 edition, but only the opening pages of the 2024 one. That edition renames some materials in the table, which I have not seen. {.take}

## Why doesn't plastic decompose, and does a bottle really take 450 years? {#ch7}

::: strings
toc: Why it lasts, and the 450 years
:::

The bonds are strong, few organisms have the right tools, and those can only nibble at the surface. How long it takes in all, nobody has reliably measured. {.law}

Bury a cabbage leaf and in weeks it is gone. The bag beside it is still a bag.

The leaf is made of long chains too: cellulose. The difference is **tools**. Plenty of microbes have [[enzymes#step1|enzymes]] ready-made for cutting cellulose. The backbone of polyethylene is carbon joined to carbon all the way. Breaking one of those joints costs about 345 kilojoules per mole, [[activation-energy#step2|a hill]] that everyday warmth does not climb. And enzymes cannot get inside a dense lump, so they work only on its surface. PET has joints that are easier to cut. In 2016 Japanese researchers reported a bacterium that “eats” PET (abstract only), though others soon pointed out that the film they used had very little crystal in it and was easier going than a real bottle.

Sunlight helps to get things started. At a wavelength of 300 nanometres, [[what-travels-through-empty-space#ch7|ultraviolet light]] carries about {=ch7.uv} kilojoules per mole of photons, enough to break a carbon–carbon bond, provided the light is absorbed in the first place. Ultraviolet light and oxygen together cut the long chains short, and short pieces are easier for microbes (a review, abstract only). So plastic in the sun fails sooner, and plastic that is buried or sunk in the dark fails later.

So what about “450 years for a bottle”?

The earliest source I found is a pocket guide on marine debris from 2003; there may be older ones. Its table gives 450 years for a drinks bottle and 600 for fishing line, and credits the US National Park Service, a marine laboratory and a 1998 magazine article. It gives no method and no margin of error. In 2020 Ward and Reddy examined dozens of such charts in PNAS. Of 54 estimates for a plastic bottle, 40 said 450 years, apparently all from the graphics of a few organisations. All 37 charts with fishing line said 600. Not one of the 255 estimates they checked rested on a peer-reviewed study. For a grocery bag one office said 1 to 20 years and another, 65 kilometres away, said 500. They concluded that the numbers do not rest on solid science. Plastic has been in mass use for only seventy-odd years. Nobody has waited 450.

Another 2020 study tried a different way. It converted weight losses measured in experiments into “micrometres worn off the surface each year”. You can do the sum yourself.

::: lab ch7-model
model.title: A few micrometres a year: how long?
model.how: Choose a plastic and a place, then a thickness. The line uses the average rate and the shading runs from the fastest to the slowest in the studies. Rates are from the 2020 compilation by Chamas and colleagues. “Sped up” means the samples also got ultraviolet light, heat or added microbes, so they wore faster than in nature. The model assumes that the rate never changes, that only the surface wears and that nothing breaks up. None of the three holds in reality.
ctl.k: Plastic and place
opt.hdpeSea: HDPE, sea
opt.hdpeLand: HDPE, buried
opt.ldpeSea: LDPE, sea
opt.petSun: PET, sea, sped up
opt.petLand: PET, buried
opt.bagSea: “Biodegradable” bag, sea
opt.bagLand: “Biodegradable” bag, buried
ctl.h: Thickness
ctl.shape: Shape
opt.sheet: Sheet, one face worn
opt.both: Sheet, both faces
opt.ball: Ball
cv.aria: Curve: years across, weight left up; the shading is the range from fast to slow and a dashed violet line marks 450 years
cv.x: years
cv.y: weight left
cv.more: 450 years is further right
read.k: Worn off per year
read.half: Half gone after
read.all: All gone after
read.range: Range for half
from: {a} to {b}
upto: {a} to no change seen
noband: no range in the table
say.wide: At the average rate half is gone after <em>{h}</em>. But the slowest measurement saw no change, so there is no upper limit. A figure like this is only a rough idea.
say.band: At the average rate half is gone after <em>{h}</em>; with the fastest and slowest rates it is <em>{r}</em>. Breaking up is not counted.
say.single: At the rate in the table half is gone after <em>{h}</em>. The table gives no range, so do not lean on it.
say.none: No change was measured during the experiments. That does not mean “never”. It means slower than the experiments could see.
:::

It opens with a stiff bottle half a millimetre thick, in the sea. Half is gone in {=ch7.bottle} years, but the range runs from {=ch7.fast} years to no visible change. Switch to PET in the sea, sped up with ultraviolet light or heat, and it is {=ch7.pet} years. Bury the PET and again nothing shows; the original table just says “more than 2,500 years”. “A bottle” spans more than a thousandfold depending on the plastic, the thickness, the place and the test. Thickness counts too: a pipe 20 times thicker takes 20 times as long.

The honest answer is: **a long time, with huge differences, and no single number.**

This model only divides by published rates. The original authors themselves say it is a straight-line extrapolation that ignores breaking up, which would suddenly create far more surface. Many rates rest on a few measurements lasting months or a few years. “No solid basis” is about the figure of 450. It does not mean that plastic really goes quickly. {.take}

## Where do microplastics come from? {#ch8}

::: strings
toc: Breaking into microplastics
:::

Plastic mostly breaks up long before it disappears. The weight hardly changes while the number of pieces and the surface soar. {.law}

A plastic basin left in the sun for years crumbles when you squeeze it. It has not “degraded” away. It has become a lot of small bits.

::: diagram dg-break keys=dg.break
cap: Figure 6. One block cut into eight (a sketch). The weight is the same and the surface has doubled. Carry on: a 1 cm cube cut into 0.1 mm grains gives a million grains with 100 times the surface.
aria: Sketch: one large cube on the left and eight small cubes on the right with the same total volume.
a: 1 piece
b: 8 pieces, same weight
c: surface × 2
:::

This follows from the last chapter. Sun and oxygen cut the chains at the surface, the pieces become too short to stay tangled, the skin turns brittle and cracks, and waves and sand rub it off. Pieces under 5 millimetres are called **microplastics**, and far smaller ones nanoplastics.

A 2017 experiment in South Korea shows it well (abstract only). Pellets were all ground in sand for two months. Polypropylene that had first had 12 months of ultraviolet light shed about 6,084 fragments per pellet; without the light, about 11. Polyethylene, even after the light, shed only about 20. So different plastics break up differently. Expanded polystyrene shed thousands from grinding alone.

Break-up is only one source. Dust from tyres and fluff from washing synthetic clothes are small from the start. The OECD estimates that 22 million tonnes of plastic leaked into the environment worldwide in 2019, 88% of it as large pieces and 12% as microplastics. Less reached the sea than people think: the same report puts it at about 1.7 million tonnes that year, with far more staying on land and in rivers and lakes.

“88% large pieces” is by weight. Count pieces and it turns upside down. Leakage figures come from models, not from counting. A 2024 study with other methods and definitions put worldwide plastic emissions at about 52.1 million tonnes a year, some 57% of it burned in the open (abstract only). The two figures measure different things and cannot be subtracted. {.take}

## Are microplastics harmful to humans? {#ch9}

::: strings
toc: Microplastics, health, and heating food
:::

Microplastics, bits of plastic under 5 millimetres, are certainly in what we eat, drink and breathe. How much stays in the body and whether it does harm is not settled, and much of the argument is about how to measure. {.law}

“You eat a credit card's worth of plastic every week.” You have probably heard it. The WWF made it famous in June 2019, from an estimate it had commissioned at the University of Newcastle in Australia. The paper was formally published later, in 2021. Its abstract says 0.1 to 5 grams per person per week, and 5 grams is one card. What everyone quotes is the very top of that range.

The next year a researcher in Austria redid the sums and reported serious problems in how the data had been combined, which made the result too high by several orders of magnitude (abstract only). Also in 2021, a Dutch group using other methods put the median for adults at about 583 nanograms a day, or about {=ch9.week} micrograms a week. They counted only eight types of food and the air we breathe (abstract only). Against the 5-gram end, that is more than a million times less.

::: diagram dg-card keys=dg.card
cap: Figure 7. How far apart the two estimates are. Each step is ten times, so this is not an ordinary ruler. Both are calculations; neither was measured in people.
aria: Log-scale bar: one end is about 4 micrograms a week and the other 5 grams a week, about six steps apart.
a: about 4 µg a week
a2: another 2021 estimate
b: 5 g a week
b2: “a credit card”
c: about a million times apart
:::

They differ this much because **measuring** is hard. The particles are tiny, and plastic from laboratory air, clothes and bottle caps gets into the samples.

- **Water.** In 2019 a review of 50 studies of drinking and fresh water found only 4 that met every quality criterion (abstract). In 2024 a laser method counted about 240,000 particles per litre in bottled water, nine tenths of them nano-sized (abstract). Many particles is not the same as much weight. {#h1}
- **Blood.** In 2022 Dutch researchers reported an average of 1.6 micrograms per millilitre in 22 volunteers (abstract). In January 2025 an Australian group tested the heat-and-break-up method widely used in such work (read in full). When heated, fats in blood give off the same fragments as polyethylene, and even elaborate cleaning did not remove them all. They judged the method not currently suitable for measuring polyethylene and PVC in biological samples. In their trial on 8 people, apart from polyethylene with that interference, other plastics turned up only here and there, which they put down mostly to contamination. One person's blood gave a hint of polystyrene that they could not confirm. This does not show that blood contains no plastic. It shows that the present figures cannot be relied on. {#h2}
- **Brain.** In February 2025 a US paper reported considerable amounts of plastic in brain tissue, more in samples from 2024 than from 2016. The authors themselves noted that leftover fats could interfere. In November the same journal published a challenge saying that contamination control and validation were lacking, with the authors' reply, which discusses fatty substances in the body passing for plastic (I read only previews of these two). In December Germany's BfR called it initial evidence but said the amounts “appear implausibly high”. {#h3}

### Is there harm? {#h.harm .sub3}

The finding that drew most attention is from Italy in 2024 (abstract): 257 patients who had surgery on a neck artery were followed for about 34 months. In those with plastic measured in the plaque, the risk of heart attack, stroke or death was about 4.5 times that of the others, with a margin from 2 to 10. This is [[how-to-read-a-medical-study#ch1|an observational study]]. It can say that two things go together, not that one caused the other, and its main measurement was of the type now in dispute (it also used electron microscopy and other checks).

A rapid review in 2024 (abstract) looked at 3 studies in people and 28 in animals and rated harm to digestion, reproduction and breathing as “suspected”. The agencies word it like this. The World Health Organization said in 2019 that, on limited information, microplastics in drinking water did not appear to pose a risk at current levels, and called for more research. The US Food and Drug Administration says that current evidence does not show a risk at the levels found in food, and also that there are no standard methods. The European Food Safety Authority reviewed the literature in 2025 and found that food packaging does release some, but much less than certain early studies claimed. Its full opinion on the risk is due at the end of 2027.

“No evidence of harm” and “evidence of no harm” are different sentences. For now we can say the first.

### Can you heat food in plastic? {#h.heat .sub3}

A 2023 laboratory study said three minutes of microwaving can release millions of microplastic particles per square centimetre (abstract). The European authority warns that counts like this contain look-alikes: hot water dissolves other substances, which form specks on cooling that pass for plastic. In one example, more than ten million per litre became about 2,800 when the method was improved. So the counts are disputed. Most official advice does not rest on them. It rests on containers warping and on chemicals moving into food.

**What does “microwave-safe” promise?** Microwaves mainly heat the water and fat in food, and the box is mostly heated by the food. Fat can go well past 100 °C: in a 2026 experiment with an 800-watt oven, oil reached 128 °C and water 96 °C. So the label means that, used as directed, the box should not melt or warp, and the chemicals that move into the food should stay within legal limits. It does **not** promise that nothing at all comes out or that there are no microplastics (an expert quoted by China's Xinhua agency in 2025 says the same). Nor does it cover any heating time, any amount of fat or a box that is years old. A box without the words is not necessarily harmful. It just has nobody vouching for it.

Here is the advice by place, with the date of the version I read:

- **Mainland China**: a consumer notice from the State Administration for Market Regulation, 12 February 2026, says to check the conditions of use when buying plastic tableware, such as whether it can be microwaved or steamed; to look for a “can be heated” mark before heating food in plastic packaging; not to put hot oil in ordinary plastic boxes; and to stop using plastic that has aged or discoloured (read as reprinted by The Beijing News). The national standard for food-contact plastics, GB 4806.7-2023, took effect on 6 September 2024. Xinhua reports that it requires the maximum temperature of use to be marked. I could not read the full standard. {#a4}
- **United States, Department of Agriculture** (page as of 2023): use only containers labelled for the microwave; do not heat food in margarine tubs, yogurt cartons or foam trays; keep plastic wrap from touching the food. {#a1}
- **Health Canada** (page dated 2018): use only microwave-safe containers, lids and wraps; do not reheat in takeaway or microwave-dinner trays, which are usually made for one use. {#a5}
- **Singapore Food Agency** (updated October 2026): use only containers labelled microwave-safe and, if in doubt, don't. Takeaway boxes labelled for it can be used to reheat but should not be reused. {#a2}
- **Hong Kong's Centre for Food Safety** (2005): plastic for the microwave should be a material with a high melting point, such as polypropylene; do not reuse single-use boxes. {#a6}
- **Taiwan's** health authorities (2011): avoid long contact between plastic and food that is very hot, fatty or acidic; microwave in ceramic or glass with the cling film off; replace scratched containers. {#a3}

Put together it is simple. Look for “microwave-safe”. If it is missing, or the box is old, scratched or warped, move the food to a glass or ceramic bowl. That goes double for oily food: in one 2026 experiment hot oil carried up to about 125 times as many particles from food containers as hot water did (subject to the same counting problem).

This chapter will date fastest. Unless marked otherwise, I read most of its studies only in abstract. For the UK and Australia I found no official text. A place missing from the list is not a place without advice. {.take}

## How many times can plastic be recycled? {#ch10}

::: strings
toc: What each round loses
:::

Recycling is a leaky bucket: some is never collected, some is sorted out, some is worn out, and every round loses a little more. {.law}

When you drop a bottle in the recycling bin, its journey has barely begun. Someone must carry it, sort it, wash off labels and grease, chop it and melt it, and in the end someone must want to buy it.

::: diagram dg-flow keys=dg.flow
cap: Figure 8. Where the world's plastic waste went in 2019 (OECD report, 2022; widths to scale). 15% was collected for recycling, two fifths of that was lost as residue, and 9% ended up recycled.
aria: Bar: landfill 50%, mismanaged 22%, incinerated 19%, recycled 9%.
a: Landfill 50%
b: Mismanaged 22%
c: Burned in plants 19%
d: Recycled 9%
e: 353 million tonnes in all
:::

Another familiar figure is also 9%, and it means something else. Geyer and colleagues estimated that of the 6.3 billion tonnes of plastic waste **ever produced** up to 2015, about 9% had been recycled, 12% incinerated and 79% put in landfill or left in the environment. The European Union's “recycling rate” for 2024 is 42.4%, but that is **plastic packaging only** (weight recycled divided by packaging waste generated), and it runs from 22.5% in Denmark to 71.0% in Latvia. Before you compare, check what each is a share of.

::: lab ch10-model
model.title: How many uses from one kilogram?
model.how: Start with one kilogram of new plastic. In each round, see how much comes back, then how much survives sorting and processing. It opens with the world shares for 2019. “Most rounds” means that worn-out material has to leave; that number is made up.
ctl.c: Share collected
ctl.y: Share kept after processing
ctl.cap: Most rounds
cv.aria: Bars: the first is one kilogram of new material and each later bar is what is left after another round, getting shorter
cv.x: round (0 is new)
cv.y: kilograms
read.r: Left after one round
read.sum: Total use from 1 kg
read.new: New plastic per kg used
read.cap: With no limit on rounds
say.low: Only <em>{r}</em> is left after one round. One kilogram of new plastic does the work of <em>{s}</em>, hardly better than no recycling.
say.mid: <em>{r}</em> is left after a round, and the kilogram does the work of <em>{s}</em>. Collected and kept multiply, so a low value for either drags the round down.
say.high: <em>{r}</em> is left after a round, and the kilogram does the work of <em>{s}</em>. This high up, keeping a little more adds uses fast.
say.cap: <em>{r}</em> is left after a round. Here the limit on rounds cuts it short: the kilogram does the work of <em>{s}</em>, and with no limit it would reach <em>{n}</em>.
:::

With the opening settings 1 kilogram does the work of just {=ch10.world}. Raise both shares to 90%, still with at most 7 rounds, and it does the work of {=ch10.good}. The point is that they **multiply**. Collecting more does not help if poor sorting throws it away again.

### Melt it and use it again {#h.melt .sub3}

Nearly all recycling today is of this kind. Each melting cuts some chains and joins others. In a 2026 experiment (abstract) PET was pushed through a hot extruder four times. How far it stretched before breaking fell from 84% to 60%, and it darkened. In a 2012 study (abstract) soft polyethylene went through a hundred times and clearly worsened only after the 40th. So in a clean laboratory chains can last many rounds. In practice the trouble usually starts with **mixing**. Most plastics do not dissolve in one another, so a blend is weak, and colour and smell stay in. Bottles therefore often become fibre or pallets, where less is asked of them. That is **downcycling**.

### Take it back to small molecules {#h.chem .sub3}

The other route takes chains back to monomers and builds them again. PET suits it, having joints that are easy to cut. Polyethylene and polypropylene have none, and heating them without air mostly gives a mixed oil. According to a US national laboratory team in 2023, high-heat routes like this one (pyrolysis and gasification) return only 1 to 14% of the plastic put in as monomers fit for making plastic again. In the same analysis melting had the lowest cost and environmental burden, while solvents and enzymes gave better material but cost more and used more energy. Each route has its place. Neither fixes everything.

The model keeps the shares fixed in every round and leaves out transport, washing and the new plastic mixed in. The EU figure counts only what becomes plastic again. Others may count differently, so compare with care. {.take}

## Is “biodegradable” plastic really biodegradable? {#ch11}

::: strings
toc: Biodegradable and compostable
:::

Yes, under the stated conditions. Outside them it can sit around just like ordinary plastic. {.law}

A cup says “compostable”. You drop it in a street bin and it ends up in a landfill, which is neither hot nor airy and nothing like the place where it was tested.

“Biodegradable” is a loose word. Without where, how long and how far, it says nothing. “Compostable” is stricter, because there is a standard to pass.

::: diagram dg-test keys=dg.test
cap: Figure 9. The two main tests in the European standard EN 13432. The test site is industrial composting: hot (about 50 to 60 °C), damp, aired and turned. A pass means it works there, not everywhere.
aria: Sketch: two time bars, the first running to 12 weeks with under 10% left, the second to 6 months with at least 90% turned into carbon dioxide.
a: Falls apart: 12 weeks
a2: under 10% left on the sieve
b: Eaten: within 6 months
b2: at least 90% becomes CO₂
:::

And away from the test site?

- **Sea, soil and open air.** In 2019 British researchers left five kinds of bag out for three years (abstract). The compostable one vanished in the sea within three months, but in soil it was still there after 27. No bag could be relied on everywhere. {#b1}
- **Water.** In a 2017 study five so-called biodegradable plastics, with non-degradable PET for comparison, spent a year in artificial sea water and fresh water (abstract). Only one broke down completely, and it was not PLA. {#b2}
- **Compost bins at home.** In a British experiment with public volunteers in 2022 (abstract), 60% of the items certified as home compostable did not fully fall apart. Many people also misread the labels. {#b3}

PLA is a case in point. In the compilation from chapter 7 it wears away in the sea about as fast as HDPE does. Only somewhere hot and damp, like an industrial composter, does it go quickly.

“Made from plants” and “degradable” are also different things. Polyethylene made from plants is the same chain as polyethylene from oil and lasts just as long. Some plastics made from oil, on the other hand, can be composted. Where the carbon came from is a question for [[carbon-cycle#step2|the carbon cycle]]. Whether the chain comes apart depends on whether it has joints that are easy to cut.

As of the end of 2026, the big questions stand roughly like this:

### Fairly clear {#h.known .sub3}

- How long plastic lasts varies enormously with type, thickness and place, and no single figure covers it. {#o1}
- Buried in the dark it lasts much longer than in the sun, and “compostable” counts only in compost. {#o2}

### Being tried {#h.test .sub3}

- **Enzymes that take bottles apart.** In 2020 a French team reported an engineered enzyme that broke down at least 90% of PET in 10 hours, and the monomers were made into bottles again (abstract). Whether it can be done cheaply on a large scale is still being tested. {#t1}
- **A common way to measure microplastics.** Without one, the arguments of chapter 9 cannot be settled. {#t2}

### Not yet known {#h.unk .sub3}

- **At what dose microplastics harm people.** {#n1}
- **Everything that is in plastic.** A 2025 inventory lists 16,325 known chemicals connected with plastics, more than 4,200 of them of concern (abstract). “Of concern” describes the substance itself. It does not mean the box in your hand contains it. {#n2}
- **How long plastic really lasts on the sea bed or deep in soil.** Somebody has to wait long enough. {#n3}

I read none of the studies marked “abstract” in this chapter in full. Recipes for bags, cups and cutlery change every year; what failed a few years ago may pass now, and the other way round. {.take}

## Are paper, glass and cotton better than plastic? {#ch12}

::: strings
toc: Against paper, glass and cotton
:::

It depends on what you compare and how often each is used. In most studies the number of uses matters more than the material. {.law}

You buy a cotton bag and feel good about it. How many times must you use it to do better than not buying it?

::: diagram dg-uses keys=dg.uses
cap: Figure 10. How many uses to break even with a thin plastic bag used once? Effect on climate only (UK Environment Agency report, 2011, on bags in British supermarkets in 2006; widths to scale).
aria: Bars: paper bag 3 uses, thick plastic bag 4, non-woven polypropylene bag 11, cotton bag 131.
a: Paper 3 uses
b: Thick plastic 4 uses
c: Polypropylene 11 uses
d: Cotton 131 uses
:::

Sums like this are called **life-cycle assessments**. They add up the effects from extraction through making and transport to disposal. The answer follows the assumptions:

- **Is the old bag used again?** In the British report, if four in ten thin bags go on to line a bin, cotton needs 173 uses to break even; if they all do, 327. {#c1}
- **Which effect do you look at?** In the Danish environment agency's 2018 report, an ordinary cotton bag needs 52 uses on climate alone, but 7,100 to be no worse on every single measure, because cotton does very badly on one of them. The “20,000 times” that goes around is for organic cotton, again on its worst measure; with another assumption the report itself got 10,000. {#c2}
- **Does it end up outdoors?** Most assessments leave out the harm of litter. The UN Environment Programme's 2020 summary puts it plainly: paper bags do less harm as litter but often more to the climate. {#c3}

Bottles are similar. A companion report says single-use glass comes off worst on most measures, while a refillable glass bottle, in one British study, drew level with PET after about three uses. A 2024 study compared 16 applications and in 15 of them plastic had lower greenhouse gas emissions than the alternatives (abstract). That figure is about greenhouse gases and does not cover harm from litter.

So “plastic or paper?” is often the wrong question. Better ones are: can I do without it? Can I use it many times? Will it escape outdoors afterwards? Whether to charge for it or ban it also turns on [[externalities#step3|who bears the cost]], and this page takes no side.

### What do I do with this package? {#h.now .sub3}

{.qs}
- **Can it be used again?** One more use changes every sum above. {#q1}
- **Which number is it, and what shape?** Bottles numbered 1 and 2 are the most widely wanted in many places. Check what is collected where you live; the number tells you only the type. {#q2}
- **Is it clean, and one material?** Empty it and give it a quick rinse. Layers of different materials stuck together can seldom be recycled. {#q3}
- **Does it say “compostable”?** See whether it means industrial or home composting, then whether anyone near you takes it. If not, keep it out of the plastic recycling. {#q4}
- **Do you want to heat food in it?** Look for “microwave-safe”. If it isn't there, use a bowl. {#q5}
- **None of these?** Put it in the bin. Do not leave it outdoors, and never burn it. {#q6}

The figures here are for British bags in 2006 and Danish conditions in 2018 and cannot be carried straight to your town. Change the power supply, the weight of the bag or where waste goes, and the counts change. That a sturdy bag must be used many times to pay off holds up well. {.take}

In one sentence: plastic is tangled long chains, strong because they are long, lasting because their bonds are tough and few living things can cut them. The number in the triangle says which chain it is, not whether it can be recycled. How long it really lasts and what it does to our bodies have no reliable single figure yet; when you meet a striking one, ask who measured it, where, and how. {#sum .sum}

::: footer
**Sources.** Basic facts in chapters 1, 2, 4 and 5 come from the open textbooks OpenStax Chemistry and Organic Chemistry, Cambridge University's DoITPoMS teaching pages, the Open University's Introduction to Polymers and the PSLC polymer teaching site. Material constants come from producers' data sheets (LyondellBasell, INEOS), a data table on AZoM and an excerpt of the Practical Guide to Polyethylene. A few items, such as the carbon count of paraffin and the mixing rule, still come from Wikipedia and are marked in BRIEF.md. Production and cumulative fate: Geyer, Jambeck and Law 2017 (Science Advances, world, to 2015). Flows in 2019: OECD, Global Plastics Outlook, 2022. United States: EPA data for 2018. European Union: 2024 data published by Eurostat in October 2026. Staudinger: the Nobel Prize website and the Science History Institute. Chapter 3: the melting formula of Broadhurst 1962 and chain sizes from Everaers et al. 2020. Chapter 4: the measured polystyrene curve is from Agbossou et al. 1993, read off a figure redrawn in a 2020 paper; the softener figure is from a Brazilian paper in Revista Matéria and was checked against one in ACS Omega, 2020. Chapter 5: Velis and Cook 2021, the World Health Organization on dioxins, and Germany's BfR, 2011. Chapter 6: ASTM news release, English translations of GB/T 16288, EU Decision 97/129/EC, CalRecycle's web page and law-firm notes from 2026. Chapter 7: Ward and Reddy 2020, the Ocean Conservancy pocket guide of 2003 and Chamas et al. 2020 (read in the original); Yoshida et al. 2016, Yang et al. 2016 and Gewert et al. 2015 (abstracts). Chapter 8: Song et al. 2017 and Cottom et al. 2024 (abstracts). Chapter 9: Senathirajah 2021, Pletz 2022, Mohamed Nor 2021, Koelmans 2019, Qian 2024, Leslie 2022, Rauert 2025, Nihart 2025, Marfella 2024, Chartres 2024, Hussain 2023 (abstracts), except Rauert 2025, read in full, and Nihart 2025 and Xie 2026, read in the relevant parts; the challenge to the brain study and the reply in preview only; the University of Newcastle's 2019 news release (search excerpt only); web pages of BfR, WHO, the US FDA and EFSA; China's market regulator, February 2026 (reprint), and Xinhua, July 2025. Chapter 10: Uekert et al. 2023 (abstract, discussion and conclusions); the repeated-extrusion experiments on PET (2026) and LDPE (2012) and Ragaert et al. 2017 (abstracts). Chapter 11: European Bioplastics' 2015 factsheet on EN 13432; Napper and Thompson 2019, Bagheri et al. 2017, Purkiss et al. 2022, Tournier et al. 2020 and Monclús et al. 2025 (abstracts). Chapter 12: UK Environment Agency 2011, Danish Environmental Protection Agency 2018, two 2020 reports of the UN-hosted Life Cycle Initiative, and Meng et al. 2024 (abstract). BRIEF.md in this page's directory lists every address, country and year, and how much of each source was read.

**Models.** Chapter 2: chains that stop with a fixed chance at each step, compared with the geometric distribution. Chapter 3: a polyethylene chain as a random walk of stiff pieces. Chapter 4: glassy, rubbery and crystalline stiffness joined on a log scale, the polystyrene transition following a measured curve, with the Fox mixing rule for the softener. Chapter 7: thickness divided by yearly wear. Chapter 10: a geometric series. Numbers I chose myself are named in each model's description.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions.
:::
