---
lang: en
title: How Is Cheese Made, and Why Does It Melt? Curds, Stretch, Holes
desc: Cheese is milk set by acid or rennet and drained of its whey. Why mozzarella stretches, why paneer and halloumi won't melt, and where Swiss holes come from.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.min: {v} min
u.dose: {v}×
u.kg: {v} kg
u.cm: {v} cm
u.ph: pH {v}
u.ca: {v} mg/100 g
u.ml: {v} ml
u.n: {v}
:::

# How Is Cheese Made, and Why Does It Melt? {#hero}

::: strings
kicker: Food · Cooking · A hands-on essay
:::

It all starts as milk. Why does some of it turn into cheese that stretches,<br>and some into cheese that won't melt even in a frying pan? {.sub}

To make cheese, you get the proteins in milk to join into a net that traps the fat, and then let most of the water drain away. There are two ways to form the net: add acid, or add rennet, which works like a pair of molecular scissors. **Whether cheese stretches depends mostly on how firmly the net is tied, and calcium and acidity set that. Too much calcium and the net is too stiff to flow. Too much acid and it turns brittle and won't pull. In a narrow band between, the hot net slides without breaking, and you get strings.** Paneer goes another way. The milk is heated hard before the acid goes in, which works a second protein into the net, one that doesn't let go when it is hot. So paneer fries without melting. {.lead}

You need no chemistry; each term is explained when it first appears. The essay was written by an AI. It explains how cheese works and is not a method for making it at home. Its figures come from sources that I opened, and where I read only an abstract or a second-hand report, the page says so. The models are simplified, and settings I chose myself are marked as mine. {.note}

## What is in milk? {#ch1}

::: strings
toc: What is in milk
:::

Nearly nine-tenths is water. Of the rest, cheese is made mainly from two things: casein and fat. {.law}

A litre of milk holds about 33 grams of protein, and about 26 of those are **casein**. Casein doesn't float about as single molecules. Thousands of them huddle together in tiny balls called **casein micelles**, 50 to 250 nanometres across; several hundred would fit side by side on the width of a hair. Inside are small clusters of calcium phosphate, which hold the proteins together like cement.

Why don't the balls sink, or clump? Because they are hairy. One kind of casein, κ-casein (say “kappa casein”), sits on the surface with its tails waving in the water. When two balls come close, hair meets hair and they push apart.

::: diagram dg-milk keys=dg.milk
cap: Figure 1. A drop of milk, magnified. Schematic, not to scale: a fat globule is really far bigger than a casein ball.
aria: A large fat globule on the left, two hairy casein balls on the right with dots of calcium phosphate inside, and small whey proteins scattered around
fat: Fat globule
cas: Casein ball
hair: hairs: keep them apart
ca: calcium phosphate: cement
whey: whey protein, dissolved
:::

The remaining fifth or so of the protein is **whey protein**. It is dissolved in the water and normally takes no part in the net. Keep it in mind; it comes back in chapter 6.

These particles are also what makes milk white. Fat globules and casein balls scatter light of every colour, and the mixture looks white. Skim milk has lost its fat globules and looks faintly blue, for much the same reasons that [[why-the-sky-is-blue#ch7|clouds are white and the sky is blue]]. For the fat itself, and how cream rises, see [[why-oil-and-water-dont-mix#ch8|the essay on oil and water]].

Researchers don't agree on how a micelle is arranged inside. The drawing shows only what is agreed: casein, calcium phosphate and a layer of hair. {.take}

## How does milk set? Acid and rennet {#ch2}

::: strings
toc: Two ways to set milk
:::

Before the balls can join, they have to stop pushing each other away. Rennet cuts the hairs off. Acid makes the hairs useless, and washes out the calcium as well. {.law}

You have probably seen a cousin of the acid way: milk that has gone sour turns lumpy. In cheese making the acid can come from lactic acid bacteria, which eat milk sugar and give off lactic acid ([[how-bread-rises#ch6|the bacteria in sourdough]] do the same). It can also be added directly, as vinegar, lemon juice or sour whey. Acidity is measured as **pH**, and a lower number means more acid (see [[ph-scale#step1|the lesson on pH]]). Fresh milk is at 6.5 to 6.7. Casein is least soluble near 4.6, and most acid-set cheeses are taken to 4.6 to 4.8.

The second way uses **rennet**. An [[enzymes#step1|enzyme]] is a protein that does one job, and this one snips κ-casein at one fixed place, so the hair falls off. Its traditional source is the stomach of a calf. Microbes now make the same enzyme too: the US food rules list three that may be used, a strain of *E. coli*, a yeast and a mould.

::: diagram dg-set keys=dg.set
cap: Figure 2. The same balls, set in two ways. With rennet the calcium stays in the net. With acid most of it dissolves and leaves with the water. Schematic.
aria: Top row: a hairy ball, its hairs cut off, then balls joined into a net by calcium. Bottom row: a hairy ball, calcium dots moving outside it, then balls stuck directly to each other
ren: Rennet
ren1: hairs cut, calcium stays
ren2: calcium bridges
aci: Acid
aci1: calcium out, no push left
aci2: stuck directly
:::

::: lab ch2-model
model.title: Make a glass of milk set
model.how: Start with rennet. Drag the time and watch for the moment the milk really sets. Then double the enzyme. The curve runs twice as fast, but does the milk set in half the time? After that, switch to acid.
road.l: Which way
road.r: Rennet
road.a: Acid
ctl.t: Time since the enzyme went in
ctl.e: Amount of enzyme (relative)
ctl.p: Acidity
cv.aria: A row of casein balls above a graph. For rennet the graph shows the share of hairs cut rising with time; for acid it shows a scale of acidity
cv.x: time (minutes)
cv.y: hairs cut (%)
cv.this: this amount
cv.one: 1× enzyme
cv.clot: clot is visible
cv.px: more acid to the right (pH)
cv.milk: fresh milk
cv.curd: acid-set cheese
read.s: Hairs cut
read.n: 85% are cut after
read.c: Clot visible at
read.ca: Calcium
val.no: none needed
val.stay: most stays
val.in: still in the balls
val.part: leaving
val.go: most leaves
val.at: pH 4.6–4.8
say.cut: After {t}, {s} of the hairs are cut, short of 85%. The balls <em>still drift apart</em>, and nothing seems to have happened.
say.stick: After {t}, {s} of the hairs are gone and the balls are clumping, yet <em>it still looks like liquid</em>. Within {r} the clot will show.
say.set: <em>It has set</em>. The clot became visible after {c}.
say.milk: {p}: the acidity of fresh milk. The balls <em>push each other apart</em>.
say.way: {p}: turning sour. Calcium is slowly leaving the balls, but this is <em>not yet</em> as acid as an acid-set cheese.
say.curd: {p}: as acid as an acid-set cheese. The balls stick together and <em>the milk has set</em>. Most of the calcium has dissolved.
say.past: {p}: past 4.6, where casein is least soluble. The curd formed earlier. What still more acid does, the sources I read don't put into numbers.
:::

Rennet does something surprising. The scissors work steadily, the milk seems to do nothing at all, and then it suddenly sets. According to a review, the balls start to clump when 65% to 90% of the hairs are cut, and about 85% are gone by the time only six-tenths of the wait is over. The model is built on that. With 1× enzyme, {=ch2.need}% are cut after {=ch2.t1} minutes and the milk sets after {=ch2.c1}. Double the enzyme and the cutting takes {=ch2.t2} minutes, exactly half. The setting takes {=ch2.c2}, which is not half, because clumping needs time of its own.

In 1874 it was already known that clotting time falls in proportion as enzyme is added. Later researchers found that this holds only in a narrow range, and added a separate time for clumping. That is the formula used here.

The two nets are not alike. The rennet net keeps its calcium, and is firm and springy. The acid net has lost it, and is more fragile. The secret of stretching lies in that difference.

The 30 minutes and the “1× enzyme” in the model are my choice, not a recipe. In real milk the time needed for clumping changes with temperature and acidity; the model keeps it fixed. For acid it marks only the few values that the sources give, and the way the balls draw together is schematic. Tofu, egg and jello also set by joining into a net; see [[why-jam-sets#ch9|Why Does Jam Set?, chapter 9]]. {.take}

## What separates yogurt, paneer and other cheeses? {#ch3}

::: strings
toc: Yogurt or cheese?
:::

Two things: what sets the milk, and whether the water is let out afterwards. Yogurt keeps its water. Cheese doesn't. {.law}

**How is yogurt made?** The milk is heated well, given two kinds of lactic acid bacteria and kept at about 43 °C for a few hours. When the pH has dropped to about 4.5, the casein sets. The whole pot is one net with the water still in its holes, which is why yogurt is so soft. It is the acid way of chapter 2.

Cut the net, warm it or press it, and water squeezes out of the holes, taking milk sugar, whey protein and some minerals along. That greenish-yellow liquid is **whey**. What stays behind is cheese.

With those two questions, cheeses from all over the world fit into one table:

::: diagram dg-family keys=dg.family
cap: Figure 3. Four ways to set milk, four families.
aria: A table of four rows, each with the way of setting on the left and examples on the right
h1: How it sets
h2: Examples
a: Acid, water kept
a1: yogurt
b: Acid, drained
b1: quark, cream cheese, hurood
c: Strong heat, then acid
c1: paneer, rubing, ricotta
d: Rennet (mostly with bacteria)
d1: mozzarella, Cheddar, halloumi
:::

**Hurood**, from Inner Mongolia, is milk left to sour by itself and drained; the curd is then heated and kneaded. (I read only the abstracts of two papers from 2026.) In Yunnan, in the south-west of China, **rubing** is made by boiling the milk, taking it off the heat, adding a sour juice boiled out of a vine, and pressing the curd into a block. For **rushan**, from the same region, the milk is only warmed. Vinegar or sour milk goes in, and the warm curd is pulled into thin sheets and dried on bamboo poles. Tibetans in the Himalayas boil buttermilk, squeeze the curd into strips or lumps and dry them until they are very hard.

Many of these use no rennet. So the answer to “how is cheese made without rennet” is simple: with acid, as much of the world has always done it.

People have been at it for a long time. Milk fat found on pottery sieves from Poland shows that curds were being strained in the sixth millennium BC, more than seven thousand years ago. Cheese about 3,500 years old from the Xiaohe cemetery in Xinjiang has given up DNA of goats and cattle, and of bacteria from kefir, a sour milk fermented with grains of microbes. (I read the first paper only as an abstract, the second as an abstract and in news reports.)

The table is there to show the principle. Real methods mix: many rennet cheeses also rely on bacteria to turn sour, and in chapter 5 that matters a great deal. {.take}

## How much cheese does milk make? {#ch4}

::: strings
toc: How much cheese from milk?
:::

For a firm cheese, about a tenth of its weight. Nearly all the water goes; casein, fat and a little water stay. {.law}

It can be worked out. In 1908 Van Slyke and Price wrote down a formula for Cheddar that textbooks still use. Of the fat, 93% stays. Nearly all the casein stays, apart from a few crumbs. Add 9% for salt and other solids. Then ask how much water the cheese holds.

::: lab ch4-model
model.title: Ten kilos of milk go in. How much cheese comes out?
model.how: Look at the default milk first. Then drag “water in the cheese” and see how the weight changes, and what it is that changes. After that, try richer milk.
ctl.f: Fat in the milk
ctl.p: Protein in the milk
ctl.m: Water in the cheese
cv.aria: Three bars: the make-up of ten kilos of milk, the same milk split into cheese and whey, and the short cheese part enlarged
cv.milk: 10 kg of milk
cv.split: Split into cheese and whey (same scale)
cv.zoom: The cheese, enlarged
water: water
fat: fat
cas: casein
rest: whey protein, sugar, salts
whey: whey
read.y: Cheese
read.w: Whey
read.per: Milk for 1 kg of cheese
read.f: Fat in the cheese
say.dry: A drier cheese: <em>{y}</em>. That is {d} less than at 38% water, and all of the difference is water.
say.mid: 10 kg of milk give <em>{y}</em> of cheese and {w} of whey. So 1 kg of cheese takes about {p} of milk.
say.wet: More water left in: <em>{y}</em>. That is {d} more than at 38% water, and all of the difference is water.
:::

The default milk gives {=ch4.y} kg. To check it against the textbook's own example, take milk with 3.3% fat and 3.2% protein and a cheese with 40% water: the formula gives {=ch4.book}%, and the book says “about 10%”. The book's table puts that cheese at about 31% fat and 25% protein, and the formula agrees.

For every extra percentage point of water, the cheese weighs about {=ch4.step}% more. The same milk makes a heavier cheese if it is left wetter, and the extra is only water. So when you compare prices, look at the moisture.

Cheeses that are drier and kept longer use more milk. The producers of Swiss Emmentaler say that a 100 kg wheel takes about 1,200 litres.

About nine kilos of whey are left, with most of the milk sugar and nearly all the whey protein. Italian ricotta is made by heating whey again until that protein sets.

The formula was made for Cheddar. It is off for very wet cheeses, and for those that keep their whey protein: setting hot milk with acid holds about nine-tenths of the protein, setting with rennet only 76% to 78%. Milk also varies with breed, season and feed. {.take}

## Why does cheese melt and stretch? {#ch5}

::: strings
toc: Why cheese melts and stretches
:::

When it is hot, the ties in the net have to let go, slide and catch again. With too much calcium they can't let go; with too much acid they can't slide. Strings come from the narrow stretch between. {.law}

Two words need separating. **Melting** is going soft and spreading when heated. **Stretching** asks for more: once spread, the cheese can be pulled into long threads without breaking. Anything that stretches also melts, but not everything that melts will stretch.

Fat melts first; the protein net needs more heat before it loosens. In the study behind the lab below, the fat melted mainly between 25 and 40 °C, and the net was loosest at about 66 °C. Many of its ties are bridges made of calcium. Curd from fresh, unsoured milk has a great deal of calcium, so its bridges are dense and strong and don't give way in the heat. As the milk turns sour, some of the calcium dissolves. With fewer bridges, proteins can slide past each other and tie up again. Pull the hot curd and the tangle is drawn into long parallel fibres, with fat and water between them. Those are the strips you peel off a piece of mozzarella.

::: diagram dg-string keys=dg.string
cap: Figure 4. What happens when cheese is stretched. Left: the net in fresh curd has no direction. Middle: pulled in hot water, the protein lines up in parallel fibres with fat and water between. Right: curd that is too acid crumbles when pulled. Schematic.
aria: Three drawings: a tangled net on the left, long parallel fibres with small dots between them in the middle, and broken pieces on the right
a: Fresh curd
a1: a tangle
b: Pulled hot
b1: parallel fibres
c: Too acid
c1: crumbles
:::

::: lab ch5-model
model.title: From hardly sour to very sour: where does it stretch?
model.how: Drag from right to left and the cheese gets more acid. The dots are eight cheeses that were really made and measured; watch the calcium fall with the pH. The green bar below comes from a different source: it is the range published for stretching mozzarella. Then change how the cheese was made acid, and the green bar moves.
ctl.p: Acidity of the cheese
way.l: How it turns acid
way.c: Slowly, by bacteria
way.d: Acid added directly
cv.aria: Acidity across, calcium upwards. Eight dots run from the upper right to the left and then drop steeply; a green bar at the bottom marks the range that stretches
cv.x: pH (more acid to the left)
cv.y: calcium (mg/100 g)
cv.pt: measured cheeses
cv.best: melted most
cv.hold: hardly melted
cv.win: stretching range
cv.gap: not measured
read.ca: Calcium (straight line between dots)
read.w: Published stretching range
read.n: Nearest test cheese
read.h: Its height after an hour of heat
val.none: not measured
val.nonum: no figure in the text
say.in: {p}: <em>inside the published range for stretching</em> ({w}).
say.sweet: {p}: <em>not acid enough</em>. The stretching range is {w}.
say.sour: {p}: <em>too acid</em>. The stretching range is {w}.
near.h: The nearest test cheese ({q}) kept {h} of its height after an hour at 105 °C.
near.n: The nearest test cheese is {q}; the paper shows its height only in a graph, with no figure in the text.
:::

The dots come from a study by a group in Beijing, published in 2025 (read in full). They made eight halloumi-type cheeses from cow's milk and set the acidity by how much culture they added and how long it worked. The water content shifted too, between 43% and 53%. As the pH went from 6.53 down to 5.33, the calcium in 100 grams fell from {=ch5.hi} to {=ch5.mid} milligrams, and the cheese melted more and more easily. At 4.69 only {=ch5.lo} milligrams were left, less than a fifth, and now the cheese would hardly melt at all. The proteins no longer push each other away. They grip each other directly and need no calcium to bridge them.

The green bar comes from somewhere else, a review of mozzarella from 2021 (read in full). Curd soured slowly by bacteria is mostly stretched at pH 5.0 to 5.5; one study puts the best point at 5.2 to 5.3, another at 5.2 to 5.5. With acid added directly, 5.5 to 5.7 is enough. Why such a difference? The review's explanation is that adding acid directly dissolves more of the calcium, so there are few enough bridges before the curd is so sour. What counts is the calcium still attached to the protein, and pH stands in for it.

It also has to be hot enough. The papers stretch curd in water at 50 to 85 °C; if it is too cool, no fibres form. Heating the milk too hard beforehand does harm as well. Raising that step from 72 to 82 °C gave cheese that flowed and stretched less. The next chapter says why.

So eat pizza while it is hot. Once cool, it is still the same cheese, but no longer warm enough to pull.

The dots measure **melting** and the green bar is about **stretching**, and the cheeses are not the same kind. Putting them on one picture was my doing; nobody measured it as one. There is no dot between pH 4.69 and 5.33, and most of the stretching range for slow souring lies in that gap, so the picture has no calcium figure there. All eight were soured by bacteria, so there is no calcium figure for acid added directly either. Nor are the ends of the green bar sharp: the same review lists one method that starts stretching at pH 4.8. {.take}

## Why doesn't paneer melt? {#ch6}

::: strings
toc: Why some cheeses never melt
:::

There are three ways not to melt: too much calcium, too much acid, or whey protein locked into the net. Paneer uses the third. {.law}

::: diagram dg-three keys=dg.three
cap: Figure 5. Three kinds of cheese that don't melt, for three reasons. The first two are the two ends of the graph in chapter 5. The third is not on that graph. Rubing is in the third row because it is made the same way as paneer; I found no study of its own case.
aria: Three rows, each with a small drawing on the left and a reason with examples on the right: dense calcium bridges, balls stuck directly together, and whey protein fastened by sulphur links
a: Hardly soured: many bridges
a1: halloumi, panela
b: Too acid: stuck directly
b1: feta: brittle, no strings
c: Heated first: whey protein locked in
c1: paneer, rubing
:::

**The first kind is hardly sour.** **Halloumi**, from Cyprus, is not soured by bacteria. Its pH stays above 6 and most of the calcium stays in. It belongs at the far right of the graph in chapter 5. Mexican panela is soured only a little, and doesn't melt either. Halloumi is also cooked in whey at about 95 °C for half an hour to an hour, and the authors of that study open by giving this as the reason it doesn't melt. Yet all eight of their cheeses were cooked that way for an hour, and the one at pH 5.33 still melted the most. So cooking can't be the whole story. In this set at least, acidity made the difference.

**The second is too acid**, at the far left of the graph. Greek feta is at about pH 4.55 when it is sold. It is brittle, and heat gives it no strings.

**The third is the most interesting, because acidity can't explain it.** The Canadian textbook describes a cheese meant for frying that is made along the same lines as paneer, with heat first and acid second. When finished it is at pH 5.3 to 5.5. On the graph in chapter 5, the test cheeses in that stretch melted the most, yet this one is made for the pan. (For paneer itself the sources give only the pH at which it sets, anywhere from 5.2 to 6.0, not that of the finished cheese.) The difference lies one step earlier: the milk is heated to 80 °C or more before the acid goes in. Heat unfolds the whey protein, much as [[why-cooking-times-vary#ch3|it sets an egg]]. That bares spots containing sulphur, which clip on to casein. Calcium bridges loosen in the heat. These clips don't. When the acid is added, both proteins come down together as one welded net.

Around Dali in Yunnan you can see both results side by side. For rubing the milk is boiled first, and it doesn't melt when fried. For rushan the milk is only warmed, and its fresh curd melts “in a stringy way in the characteristic fashion of mozzarella”, as two authors who studied it there wrote in 2005. Both are set with acid and neither uses rennet. Rubing is made the way paneer is, so it probably holds for the same reason, but that is my own inference; I found no experiment that tested it. Nor can the whole difference be put down to boiling. The two are often made from different milk, goat's and cow's. And a paper from 2018 made rushan from UHT milk, which has already been heated very hard, and the curd was still pulled into sheets.

::: diagram dg-yunnan keys=dg.yunnan
cap: Figure 6. Two cheeses from Dali. Both are set by acid, and the first step already differs. The figure lists steps and results; it doesn't prove which step is the cause.
aria: Two rows of steps. Above, rubing: boil, add acid, press, stays firm when fried. Below, rushan: warm, add acid, pull into sheets, forms strings when hot
a: Rubing
a1: boil
a2: add acid
a3: press
a4: holds
b: Rushan
b1: warm
b2: add acid
b3: pull
b4: strings
:::

Names matter too. In the European Union “feta” may only be used for cheese from Greece, which the European Court of Justice confirmed in 2005, and since 2021 “halloumi” only for cheese from Cyprus. That is why the eight cheeses made in Beijing are called “halloumi-type”.

The sulphur clips are the explanation given in textbooks and reviews. A 2014 paper on rennet curd remarks at its end that paneer does the opposite of rennet cheese and firms up in the heat, and that the reason at the smallest scale has not been established. I found no later report that settles it. {.take}

## Why does Swiss cheese have holes? {#ch7}

::: strings
toc: The holes in Swiss cheese
:::

Bacteria give off carbon dioxide, and the cheese happens to contain places where a bubble can begin. Without either one, there are no holes. {.law}

This is about Emmentaler and cheeses like it. The curd is pressed into big wheels, kept cool for a while and then moved to a warm room: 23 °C for two to three weeks in a Canadian textbook, 19 to 24 °C according to the Swiss producers. In the warmth, **propionic acid bacteria** wake up. They turn lactic acid into propionic acid, acetic acid and carbon dioxide. The first gives a sweet, nutty taste, and the gas blows the holes.

But where does the gas collect? As in a fizzy drink, bubbles rarely appear out of nowhere; they need a place to start. Somebody was already thinking about this in 1917. In 2015 the Swiss research institute Agroscope came up with a charming answer: **bits of hay**. Its researchers made eight experimental cheeses from very finely filtered milk, with 0.06 to 4 milligrams of hay powder in every 90 litres, ripened them for 130 days and looked at the holes in a CT scanner from day 30 on. The dose of hay set the number and the size of the holes, and more hay gave more of them. In a note to its press release the institute adds that without hay hardly any holes form.

::: diagram dg-seed keys=dg.seed
cap: Figure 7. How a crumb of hay becomes a hole. Its fine tubes hold a little air; carbon dioxide moves in and blows it up. Schematic, not to scale.
aria: Three steps: a piece of hay with a small bubble in its tube; carbon dioxide flowing in from all sides; a large round hole with the hay at its edge
a: Air in the hay
b: CO₂ moves in
c: It grows to a hole
:::

::: lab ch7-model
model.title: The same gas, shared among how many starting points?
model.how: You are looking at a slant through a block of cheese 10 cm on a side, as an X-ray would; paler holes lie further back. First drag the number of starting points; the gas stays the same, so watch the size of the holes. Then take the starting points down to 0.
ctl.n: Starting points
ctl.g: Gas that goes into holes
cv.aria: A see-through block of cheese drawn at a slant, with round holes all the same size
cv.scale: 10 cm
read.d: Width of each hole
read.n: Holes
read.each: Gas in each hole
read.v: The cheese swells by
say.nogas: No gas. <em>However many starting points there are, no holes</em>.
say.blind: There is gas but <em>nowhere to start</em>. It leaks away, or cracks the cheese.
say.small: Number of holes: {n}, each {d} wide. <em>Many and small</em>, below the 1.9 to 2.5 cm the textbook asks for.
say.good: Number of holes: {n}, each {d} wide, <em>right in the 1.9 to 2.5 cm the textbook asks for</em>.
say.big: Number of holes: {n}, each {d} wide. <em>Few and large</em>, above the 1.9 to 2.5 cm the textbook asks for.
:::

Go from 8 starting points to 64 with the same gas, and the holes shrink from {=ch7.d8} cm to {=ch7.d64} cm, exactly half: eight times as many, half as wide. The default amount of gas makes the cheese swell by 15%. The textbook tells makers to leave 15% to 20% of room in the wrapping for the holes to grow, and I took the lower end.

This also explains a small mystery. In the ten to fifteen years before 2015, Swiss cheese had fewer and fewer holes. The researchers think that milking had become so clean that hay no longer got in. How much does it take? By their account, only 5 to 10 milligrams for 1,000 kilograms of milk. Since 2025, makers of Emmentaler have been allowed to add hay powder.

Is it the hay, or the air in it? In 2026 the same institute used man-made hollow fibres and fine tubes instead. Holes grew, and in the X-ray images every one contained at least one piece of tube. The control cheeses without any had very few holes, and cracked. They conclude that the most likely starting point is a tiny air bubble trapped in a tube. These were cheeses for an experiment, not for eating.

More isn't better. If the gas comes too fast, the cheese fills with small holes, and with none at all it is called “blind”. Gruyère has no holes because its bacteria make very little of the gas.

For the two Swiss studies I read the abstracts, a press release and the institute's own account, not the full papers. The model makes all holes the same size and puts all its gas into them. In a real cheese a good deal of the carbon dioxide stays dissolved or escapes, and that isn't counted here. The holes are placed at random. The 1.9 to 2.5 cm is that textbook's standard; the Swiss producers say their own holes are mostly 2 to 4 cm. For why bubbles in soda also keep coming from the same spot, see [[why-soda-fizzes#ch4|Why Does Soda Fizz?, chapter 4]]. {.take}

## Where does the flavour of aged cheese come from? {#ch8}

::: strings
toc: Flavour from months of waiting
:::

Fresh curd tastes of very little. Given time, enzymes cut the big proteins and fats into pieces, and it is the pieces that have taste and smell. {.law}

It is the principle behind [[why-fermented-tofu-tastes-good#ch1|fermented tofu]]: whole protein is too big to taste, and only short pieces and amino acids are savoury. That essay also covers how salt holds back the wrong microbes and slows things down. Here are three points where cheese differs.

::: diagram dg-cuts keys=dg.cuts
cap: Figure 8. Three raw materials, three routes. Some of the pieces go on changing.
aria: Three rows: protein becomes peptides and amino acids, then sulphur smells; fat becomes short fatty acids; milk sugar becomes lactic acid and then other things
p: Protein
p1: peptides → amino acids
p2: savoury; then sulphur smells
f: Fat
f1: short fatty acids
f2: such as butyric: pungent
s: Milk sugar
s1: lactic acid
s2: food for bacteria and moulds
:::

**There are several pairs of scissors.** One is the rennet of chapter 2. A little of it stays in the cheese after the milk has set, and slowly cuts other caseins. One comes with the milk. More come from the lactic acid bacteria. Most of them die in the first weeks, their cells break open and the enzymes spill out. Dead bacteria do a large part of the work.

**Milk fat is unusual.** It contains very short fatty acids, such as butyric acid, which reach the nose as soon as they are cut loose. Much of the smell of strong blue cheese and hard old cheese is theirs.

**Shorter threads don't pull.** This goes back to chapter 5. As the strands of the net are cut, an old cheese melts more easily but gives fewer and fewer strings. A year-old Cheddar will melt on toast, but it won't pull like mozzarella.

And the crunchy grains in old cheese? In Parmigiano Reggiano and long-aged Gouda, X-ray tests show crystals of **tyrosine**, one of the amino acids cut from the protein (abstract only). By its rules, Parmigiano Reggiano is aged for at least 12 months, and some for more than three years.

Cutting can go too far, and then cheese turns bitter or foul. Which microbes, what temperature and how long is only partly understood. The textbook says so itself, and among the things that matter it lists, in capitals, “EXPERIENCE”. {.take}

## Blue, white and washed rinds: who lives there? {#ch9}

::: strings
toc: Blue, white and washed rinds
:::

Bacteria, yeasts and moulds live on the rind of a cheese. Which ones settle depends mainly on how moist the rind is and how it is tended, not on the country. {.law}

In 2014 a group examined the rinds of 137 cheeses from 10 countries (read in full) and found 24 common groups of bacteria and fungi. Cheeses made far apart had much the same residents if their rinds were of the same type. There were even bacteria usually found in the sea; the authors suspect that they arrive with sea salt.

::: diagram dg-rind keys=dg.rind
cap: Figure 9. Three cheeses cut open. Schematic.
aria: Three slices of cheese: blue veins inside the first, white down around the second, a moist rind around the third
a: Blue
a1: mould inside
a2: holes let air in
b: White
b1: mould outside
b2: less acid, soft
c: Washed
c1: wiped with brine
c2: moist and smelly
:::

**Blue.** The mould *Penicillium roqueforti* needs oxygen, and there is none inside a cheese. When English Stilton (which may only come from three counties) is five weeks old, it is pierced with steel needles. Air gets in, and the mould grows its blue veins along the holes and cracks. This mould is very good at cutting fat.

**White.** The white down on Camembert is another *Penicillium*. As the cheese ripens, its proteins are cut up and give off ammonia and other alkaline substances, and the pH of the rind climbs from 4.6 to about 7. Remember chapter 5: a net that is too acid is brittle. Take the acid away and it loosens. The textbook explains the difference between brittle feta and soft, smooth Camembert in just this way.

**Washed.** A rind that is wiped with brine again and again stays wet. Moulds can't keep up, and bacteria that like moisture take over. The same study found that washed rinds carry more genes for making sulphur smells, which fits how they smell.

Like wheat and dogs, these moulds have been bred by people, and the price is that they have become too much alike. According to a 2024 article from the French research agency CNRS, all the world's Camembert is made with a single white strain, in use since 1902. It has been multiplied without sex ever since and now hardly makes spores. For blue cheese, most producers outside Roquefort also rely on one strain, though a new population has turned up in Termignon, an Alpine cheese that goes blue by itself.

That article reports the researchers' views, and its talk of extinction has a journalist's ring to it. Mould that turns up uninvited on cheese you have bought is another matter, and this page doesn't say whether such cheese can be eaten. {.take}

## Can cheese be made without cows? (December 2026) {#ch10}

::: strings
toc: Cheese without cows (December 2026)
:::

Plant proteins don't make a net like this one. Microbes can already make some of the caseins, but the one that rennet cuts is still hard to produce. {.law}

### Settled {#h.set .sub3}

- Milk is set by acid or by an enzyme, and calcium and acidity decide what heat does to the curd. {#n1}
- Holes need gas, and they need a place to start. {#n2}
- Plant-based “cheese” contains no casein. A researcher quoted in *Scientific American* in 2024 compared it to jelly: it starts as cold jelly and turns into hot jelly. {#n3}

### Disputed or unknown {#h.dis .sub3}

- How the inside of a casein micelle is arranged. {#n4}
- Why curd set by heat and acid gets firmer in the heat (chapter 6). {#n5}
- Whether holes always start from trapped air. The 2026 study says “most likely”, and it used experimental cheeses. {#n6}

### Recent work {#h.new .sub3}

::: diagram dg-four keys=dg.four
cap: Figure 10. The casein that rennet has to cut is still hard to make. As of December 2026.
aria: Three boxes naming the caseins and how far each has got; the third, kappa casein, is marked in red
a: αS1
a1: about 40% of casein. Made; FDA letter 2026
b: αS2 and β
b1: one company said in 2025 it makes them
c: κ (kappa)
c1: rennet cuts this one. Low yield from yeast
:::

- **Casein from microbes.** The cow's gene is put into a microbe, which is then grown in a tank much as beer is brewed. In October 2026 the US Food and Drug Administration sent its first “no questions” letter for such a casein, to two European companies, for αS1-casein used in cheese alternatives. The letter means that the agency has no questions about the companies' own conclusion that it is safe. It is not an approval. {#n7}
- **A first production permit.** In November 2026 California approved the plant, the process and the label of a company called New Culture. The product will be called “Mozzarella Style Animal-free Dairy Cheese”. The company says it is the first permit of its kind; the report gives no date for sale. At that time its casein had had no such letter from the FDA; the company itself concluded that it is safe. {#n8}
- **The missing piece.** A study from 2026 made κ-casein in yeast (read in full). It worked, but the protein was easily chopped up, carried too much sugar and came in small amounts. Without it there are no “hairs” for rennet to cut, and that road in chapter 2 is closed. The “Mozzarella Style” product above goes another way: its patent, as reported, combines αS1-casein with plant oils, salts, sugars and minerals. {#n9}
- **Is it cheese?** In 2017 the European Court of Justice ruled that the word “cheese” is reserved for products made from milk, and that purely plant-based ones can't use it even with an explanation. That case was about plant-based products; it did not settle what to call those made with casein from microbes. {#n10}

The company news comes from trade media. Figures for output and emissions are the companies' own, and I left them out. This section will date quickly. {.take}

## Look at a cheese and guess whether it will melt {#ch11}

::: strings
toc: Guess whether it will melt
:::

Ask three things. Was the milk heated hard first? Is it sour? How old is it? {.law}

::: diagram dg-guess keys=dg.guess
cap: Figure 11. Three questions. The ingredients and age on the label and a small taste are usually enough to answer them.
aria: Three question boxes from top to bottom, each with what a yes means, and a last box for cheeses that melt
q1: Acid but no rennet listed, slices cleanly?
a1: Probably heated first: won't melt
q2: Rennet, but hardly sour?
a2: Too many bridges: won't melt
q3: Very sour and crumbly?
a3: No strings, only crumbs
q4: None of these: it melts
a4: Young ones stretch, old ones only spread
:::

Try them on these. Answer first, then read on. {#try}

{.ex}
- Ingredients: milk, salt, rennet, lactic acid bacteria. Two months old, springy.<br>→ It melts, and should give some strings while hot. This is the middle of the graph in chapter 5. {#c1}
- Ingredients: milk, citric acid. A white block with smooth cut faces, hardly sour.<br>→ It won't melt. No rennet and yet firm: most likely heated first, then set with acid. {#c2}
- Two Goudas from one maker, one three months old and one two years old, with crunchy grains.<br>→ The young one stretches better. In the old one the protein has been cut shorter; it melts, but its strings are short. {#c3}
- Why does ricotta in lasagne stay in little grains?<br>→ It is mostly whey protein set by heat, the third kind in chapter 6. {#c4}

For a topping that spreads and pulls, look for a young cheese of middling acidity. For golden edges on a slice that keeps its shape, look for one that is hardly sour, or one that was heated first and then set with acid. Why the surface turns golden is told in [[why-browning-tastes-good#ch1|the essay on browning]].

This is guessing from principles, not testing. A label doesn't say how hot the milk got, or give the pH. Processed cheese slices are an exception: special salts are added that take calcium away from the casein, so they melt very easily. {.take}

In one sentence: cheese is a net of casein tied with calcium; loosen the ties just enough and it stretches, but tie them too tightly, make them too acid or weld them, and it stays put in the pan. {#sum .sum}

::: footer
**Sources.** Read in full, or the whole chapters used: Hill and Ferrer 2021, Cheese Making Technology e-Book, and Goff, Hill and Ferrer, Dairy Science and Technology eBook (University of Guelph; make-up of milk, micelles, setting, families of cheese, yield formula, Swiss cheese, ripening); Gonçalves and Cardarelli 2021 (Food Technol. Biotechnol. 59:82, PMC8157083; stretching ranges); Zhao et al. 2025 (Food Chemistry: X, PMC12719201; eight halloumi-type cheeses); a 2022 review of rennet models (Foods, PMC9101341; also for Storch and Segelcke 1874, Holter and Foltmann); a review of paneer (J. Food Sci. Technol., PMC4008736); Allen and Allen 2005, Mozzarella of the East (rubing, rushan, Tibetan cheese); Xue et al. 2018 (Front. Microbiol. 9:1920; rushan); Wolfe et al. 2014 (Cell, PMC4222527; rinds); Iaria et al. 2026 (PMC13735683; κ-casein); Shima and Tanimoto 2014 (arXiv:1410.3897; the parts used); US rules, 21 CFR 184.1685; European Court of Justice, press release 92/05 (feta) and case C-422/16 (2017); Regulation (EU) 2021/591 (halloumi, through the Cypriot guidelines and the Spanish official gazette); the product specification of Parmigiano Reggiano; Bartels 2024 (Scientific American, 2 October; on melting cheese); Agroscope, press release of 2015 with its supplement, and account of 2026; the websites of the Emmentaler producers and the Stilton makers; CNRS News 2024. Read only as abstracts: Guggisberg et al. 2015 and 2026 (Int. Dairy J.); Tansman et al. 2015 (crystals); Salque et al. 2013 (Nature); Liu et al. 2024 (Cell; Xiaohe); two 2026 papers on hurood. Company news: FoodNavigator, Green Queen and vegconomist, October 2025 and October and November 2026. BRIEF.md gives the addresses and says how each was read.

**Models.** Chapter 2: the enzyme cuts a fixed share of what is left each minute, and the milk sets a fixed time after 85% is cut (the Holter–Foltmann form). Chapter 4: the Van Slyke–Price yield formula of 1908. Chapter 5: eight measured points and two published ranges, with straight lines between the points, except between pH 4.69 and 5.33. Chapter 7: a fixed volume of gas shared by n equal balls. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions.
:::
