---
lang: en
title: Why Does Soda Fizz? Shaken Cans, Mentos and Coke, and Going Flat
desc: An open soda holds more gas than it can keep. Why bubbles need a starting point, why shaken cans spray, whether tapping helps, and what Mentos do.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.c: {v} °C
u.gl: {v} g/L
u.bar: {v} bar
u.vol: {v} volumes
u.um: {v} µm
u.mm: {v} mm
u.cm: {v} cm
u.ml: {v} mL
u.min: {v} min
u.times: {v}
u.x: {v} times
u.none: none
:::

# Why Does Soda Fizz, and Why Does It Explode When You Shake It? {#hero}

::: strings
kicker: Food · Drinks · an essay you can play with
:::

Before you open it, the drink is perfectly clear, without a single bubble.<br>Where are they hiding? {.sub}

There are no hidden bubbles, only hidden gas. Pressure keeps carbon dioxide in the water, dissolved like sugar and just as invisible. Open the cap and the pressure is gone. The drink now holds more gas than it can keep, so the gas comes out, and that is the fizz. But a bubble can hardly form out of nothing. It needs somewhere to start, which is why an unshaken cola fizzes slowly. **Shaking fills the drink with a great many tiny bubbles.** When you open it they all grow at once and push the cola out. The pressure in the bottle has barely changed. {.lead}

You need no physics or chemistry; every term is explained first. This essay was written by an AI. The figures were checked against sources, and where I read only an abstract, or somebody else's report, the text says so on the spot. The models are simplified, and numbers I chose myself are marked. {.note}

## Where are the bubbles before you open the bottle? {#ch1}

::: strings
toc: Where are the bubbles before you open it?
:::

Nowhere. There are no bubbles yet, only single molecules of gas mixed in among the water. {.law}

Hold an unopened bottle of soda up to the light and you won't see a bubble. Unscrew the cap, and a few seconds later they are everywhere.

The gas in soda is **carbon dioxide**. It is spread through the water molecule by molecule, much like sugar in tea, and no lamp is bright enough to show it. A bubble is something else: a crowd of gas molecules that has pushed the water aside and taken up space.

There is more than water in the bottle, too. Below the cap is a small empty space, packed with carbon dioxide. Molecules cross the surface all the time. Some jump out of the water, others crash in from above. Leave the bottle alone for long enough and as many leave as arrive, so nothing seems to happen. Salt that has dissolved until no more will go in is [[dissolution-saturation#step2|a tie of the same kind]].

::: diagram dg-tie keys=dg.tie
cap: Figure 1. An unopened bottle. There is carbon dioxide (gold dots) both in the space and in the water, and as much goes in as comes out. Schematic; the size and number of dots are not to scale.
aria: A cutaway bottle. Gold dots are crowded in the small space at the top and scattered through the liquid below; two arrows of equal width cross the surface, one up and one down; there are no bubbles
space: In the space: CO₂ gas
water: In the water: dissolved CO₂
out: out
in: in
:::

What keeps so much gas in the water? The **pressure** of that little pocket of gas: the push of its molecules as they keep hitting the surface (see [[kinetic-theory#step0|gas pressure]]). The more often they hit, the more of them go in, and the more the water can keep.

Hold on to this picture. Everything that follows starts at the moment when the cap comes off and the pressure above is gone.

The two sides need time to reach a tie. A bottle that has just been filled, shaken, cooled or warmed is out of balance for a while. {.take}

## How much gas is in a bottle of cola? {#ch2}

::: strings
toc: How much gas is in a bottle of cola?
:::

About three and a half times the bottle's own volume. More pressure and colder water both mean more dissolved gas, and warming a closed bottle raises its pressure. {.law}

Let all the carbon dioxide out of a half-litre bottle of cola and, at 0 °C and ordinary air pressure, it would fill three and a half bottles of the same size.

That is how the drinks trade counts: the volume of gas divided by the volume of the drink, given in “volumes”. A University of Florida guide for small producers has a table. Coke and Pepsi have 3.5 to 4 volumes, lemon-lime sodas 2.5 to 3.5, ordinary lager 2.4 to 2.6 and champagne 4.6 to 6. For cola at 3.5 volumes that is {=ch2.gl} grams in each litre.

**Dissolved gas goes in step with pressure.** Double the pressure of carbon dioxide above the water and twice as much dissolves. This is **Henry's law**. The pressure it means is the carbon dioxide's own share; other gases don't count.

**Cold water keeps gas better than warm water.** Most sugars and salts dissolve better in hot water, but gases are the other way round ([[dissolution-saturation#step1|how temperature changes dissolving]]). Under the same pressure, water at 4 °C keeps about {=ch2.cold} times as much carbon dioxide as water at 20 °C.

In a closed bottle no gas can leave, so the total stays the same. When the water warms up it can't keep as much. Some of the gas moves into the space above, and the pressure rises. Heat something that is sealed and it pushes outward harder. The same happens [[why-popcorn-pops#ch2|inside the hull of a popcorn kernel]], only there it is steam.

::: lab ch2-model
model.title: The same gas, cold and warm
model.how: Drag the temperature first, then the amount of gas, and watch the pressure in the bottle. One bar is about the pressure of the air around us. The scale counts from zero; a tyre gauge counts from the outside air and would show about 1 bar less.
ctl.v: Gas in the drink
ctl.t: Temperature
read.p: Pressure in the bottle
read.d: Dissolved in the drink
read.s: Share in the space above
cv.aria: Temperature from 0 to 30 degrees runs across, the pressure of carbon dioxide in the bottle runs up. The gold line is the amount of gas you chose, the two dashed lines are 2.5 and 3.5 volumes, and the red level line is the pressure of the outside air
cv.x: Temperature, °C
cv.y: Pressure, bar
cv.now: your choice
cv.lager: 2.5 volumes (lager)
cv.cola: 3.5 volumes (cola)
cv.air: outside air
say.none: No gas was added. This is a bottle of water.
say.quiet: The carbon dioxide in the bottle is at only {p} bar, <em>less than the pressure of the air outside</em>. With so little gas it can't make bubbles even without a cap.
say.push: There are <em>{p} bar</em> in the bottle, {x} times the pressure of the outside air. Take off the cap, and of the {d} grams of gas in each litre of drink only {h} grams can stay.
:::

Leave the gas at 3.5 volumes and go from 4 °C to 20 °C: the pressure climbs from {=ch2.p4} to {=ch2.p20} bar. Now look at the two dashed lines. Lager at 20 °C has more pressure in the bottle than cola at 4 °C. **How hard it pushes depends on the gas and on the temperature.**

A class at Missouri University of Science and Technology has measured real soda cans. They glued strain gauges to the can, small strips that sense how far the metal is being stretched. Opening it lowered the pressure by 50 psi (about 3.4 bar), and a night in the fridge lowered it by 24 psi (about 1.7 bar). The can was Mountain Dew. The page doesn't say how much gas was in it or how warm it was. If I assume 3.5 to 4 volumes, a room at 20 °C and a fridge at 4 °C, the model gives a drop of {=ch2.can35} to {=ch2.can4} bar on opening and {=ch2.fr35} to {=ch2.fr4} bar on cooling. That is a little below what they measured, but close.

**Who came up with it?** People had long been drinking water from naturally fizzy springs. In 1772 the English clergyman Joseph Priestley published a recipe: drip acid on chalk, collect the gas and bubble it through water. He called the result “exceedingly pleasant”. He also hoped that it would cure scurvy, which it doesn't. Jacob Schweppe, a jeweller in Geneva who was born in Germany, went into the business in 1783. He made such water with a force pump and took it to London in 1792; the brand Schweppes carries his name. This paragraph follows an article by the Science History Institute, with Schweppe's dates from Wikipedia.

The model uses data for pure water (from the US standards institute, NIST). Its formula changes a little too gently with temperature: a handbook table has about 3% more gas at 4 °C and 3% less at 20 °C, which would make the 1.6 above 1.7. Sugar lowers the amount that dissolves a little, and that is left out. I set the space above to 5% of the volume of the drink, and the volumes of gas include what is in that space. The model stops at 30 °C because a note in the table says that the formula gets less accurate beyond that. {.take}

## What is the hiss when you open it? {#ch3}

::: strings
toc: What is the hiss when you open it?
:::

It is the pocket of high-pressure gas under the cap rushing out. That is only a small share of the gas. Most of it is still in the drink, waiting to leave. {.law}

You loosen the cap by a hair, and the hiss is over in a moment. The bubbles, though, go on for minutes, and longer still in a glass.

Let's do the accounts. A half-litre of cola at 20 °C has about {=ch3.total} grams of gas. Of that, {=ch3.in}% is dissolved in the drink and only {=ch3.out}% is squeezed into the space above. What leaves in the hiss is mainly that second part.

::: diagram dg-hiss keys=dg.hiss
cap: Figure 2. Where the gas in a bottle of cola is at 20 °C, to scale. Top bar: unopened. Bottom bar: just after opening. Dark gold is what the drink can still keep, pale gold is what it has too much of.
aria: Two bars. Nearly all of the top one is gas dissolved in the drink, with a short red piece at the right for the gas in the space. In the bottom one, about a quarter of the gas in the drink can stay and the rest is too much
before: Unopened
after: Just opened
space: In the space: gone with the hiss
keep: Can stay
extra: Too much: will become fizz
:::

With the pressure gone, the traffic across the surface is no longer a tie. Plenty leaves and little comes in. Each litre still has {=ch3.c} grams of gas, but under carbon dioxide at ordinary air pressure it can keep only {=ch3.h} grams. It has nearly three times that amount in excess. Holding more than can stay is called being **supersaturated**.

Supersaturated doesn't mean that bubbles appear at once. How long would it take if the molecules had to wander up to the surface one by one? A 2018 review of the physics of fizzy drinks estimated about 1,400 hours for a glass 10 centimetres deep. Real drinks go flat within hours, because bubbles help. But where does a bubble begin?

And how much is left at the end? There is very little carbon dioxide in air, so if you wait long enough nearly all of the gas goes.

The share in the space depends on how large I made that space. The fuller the bottle, the smaller the hiss. {.take}

## Why do bubbles always come from the same spot? {#ch4}

::: strings
toc: Why do bubbles come from one spot?
:::

Because a little gas was already hiding there. A bubble that starts out too small is crushed by the water around it, so only a ready-made pocket of gas can grow. {.law}

Look at the side of a glass of soda. The bubbles rise in a string, always from the same point. The smooth glass next to it makes none.

Around every bubble the water forms a kind of skin. A water surface always tries to shrink, and this pull is called **surface tension**. It squeezes the bubble, and the smaller the bubble, the harder the squeeze. A bubble with a radius of 1 micrometre (a thousandth of a millimetre) needs 1.4 bar of extra pressure to hold itself open. At 0.1 micrometres it needs 14 bar. The gas in the drink can't push that hard, so the tiny bubble is crushed and its gas dissolves again.

So there is a **line between life and death**. Bubbles larger than that grow, and smaller ones vanish.

::: lab ch4-model
model.title: Will this little bubble live?
model.how: Drag the size of the bubble, then raise the temperature and see whether its fate changes. Last, lower the gas that is left, to look at a soda that has been standing for a while.
ctl.r: Radius of the bubble
ctl.t: Temperature
ctl.c: Gas left in the drink
read.rc: Smallest radius that lives
read.need: Pressure this bubble needs
read.have: Pressure the drink can give
cv.aria: Bubble radius from 0.1 to 10 micrometres runs across, each step ten times the last; pressure runs up. The blue curve is the pressure needed to hold a bubble open, higher for smaller ones; the gold level line is what the drink can give; the white dot is your bubble
cv.x: Radius, µm (each step ×10)
cv.y: Pressure, bar
cv.need: needed to stay open
cv.have: what the drink can give
say.shrink: <em>It dies.</em> It needs {n} bar to stay open and the drink gives only {h} bar. After about {ms} milliseconds it has been crushed.
say.edge: <em>Right on the line.</em> What it needs and what it gets are almost equal. A nudge either way decides.
say.grow: <em>It grows.</em> It needs {n} bar to stay open and the drink can give {h} bar. After about {ms} milliseconds its radius has doubled.
say.flat: The drink can give only {h} bar, <em>less than the pressure of the air outside</em>. No bubble of any size can grow: this glass is flat.
inf: no size will do
:::

For freshly opened cola, counted as 6.5 grams of gas a litre, the line is at a radius of about {=ch4.r4} micrometres at 4 °C and {=ch4.r20} at 20 °C. With more gas or more warmth, smaller bubbles survive. The line is a tiny size, yet for that many molecules to gather in one place by luck is all but impossible. So **bubbles don't appear out of nothing; they need a ready-made start**.

What is that start? The French physicist Gérard Liger-Belair and his colleagues, who study champagne, filmed it with a microscope and a high-speed camera. In a champagne glass most starting points are **short, hollow fibres**, about a tenth of a millimetre long, from the cloth or paper that dried the glass, or from dust in the air. When you pour, the hollow doesn't fill completely, and a small pocket of air stays behind. Dissolved carbon dioxide moves in, the pocket stretches, and the end that sticks out breaks off as a bubble. The rest stays where it is and begins again.

::: diagram dg-fibre keys=dg.fibre
cap: Figure 3. How a hollow fibre keeps blowing bubbles. The gold dots are dissolved carbon dioxide. Schematic, not to scale.
aria: Three panels. In the first a small pocket of gas sits in the hollow of a fibre; in the second the pocket has stretched to the fibre's mouth; in the third a bubble leaves while some gas stays in the hollow
a: A pocket of gas is trapped
b: CO₂ moves in; it stretches
c: One leaves, some stays
:::

And scratches? People often say that bubbles come from scratches in the glass. A paper from 2008, reporting what Liger-Belair saw, says that the starting points are fibres rather than the scratches and rough places that most people suspect. There is an exception. Some glasses have fine pits put into the bottom by the maker on purpose, and there a neat column of bubbles rises.

The holes in Swiss cheese follow the same rule; there the starting points are [[how-cheese-is-made#ch7|crumbs of hay in the milk]]. The gas in dough doesn't make new bubbles either. It moves into [[how-bread-rises#ch4|the small ones that kneading folded in]].

The model's bubbles are round, and its surface tension is that of pure water, 0.072 newtons per metre. In beer and champagne it is lower, and so is the line. A pocket of gas in a fibre isn't round, so take this as a yardstick, not as its exact shape. {.take}

## Why do bubbles get bigger as they rise? {#ch5}

::: strings
toc: Why do bubbles grow as they rise?
:::

Because they collect gas all the way up. The falling water pressure helps them swell too, but only by about one per cent. {.law}

Follow one string of bubbles. At the bottom they are too small to see properly, and at the top they are as big as grains of millet. The gaps widen too: the higher they are, the faster they go.

The usual explanation is that water pressure falls on the way up, so the bubble expands. That matters in the deep sea, but not in a glass. Ten centimetres of water add only a hundredth of the pressure of the air, so the bubble gains only one per cent.

The real reason is that all the water it passes is supersaturated, and dissolved gas keeps moving in. A bigger bubble rises faster, so it also meets fresh water, still full of gas, more quickly. Measurements show a simple pattern: **the radius of a rising bubble grows by about the same amount every second**. The figures quoted in one review are about 0.4 millimetres a second in champagne and 0.15 in beer.

::: lab ch5-model
model.title: One bubble on its way up
model.how: Drag how far it has come, then change the gas in the drink and the temperature. The circles show the bubble enlarged, in proportion to each other.
ctl.h: Distance risen
ctl.c: Gas in the drink
ctl.t: Temperature
read.d: Width at this point
read.v: Volume, against the start
read.l: Falling pressure alone would add
cv.aria: Distance risen from 0 to 30 centimetres runs across, the width of the bubble runs up. The curve is steep at first and then flattens; circles drawn along it, in proportion, get larger to the right
cv.x: Distance risen, cm
cv.y: Width, mm
say.none: At {t} °C the water can keep all of its {c} grams a litre. <em>The bubble doesn't grow</em> and slowly shrinks away.
say.start: It has just left the fibre and hasn't moved. It is only 0.02 millimetres wide.
say.grow: After {h} cm it is <em>{d} mm</em> wide. Double the distance and the volume only doubles, which makes it 26% wider.
:::

Do you see the pattern? **Volume goes in step with the distance risen.** So in the same glass a bubble from the bottom always arrives larger than one that set out halfway up, and bubbles in a tall glass get larger than in a shallow bowl.

Bubbles do another big job: they stir. As they rise they pull water up with them, and water rich in gas reaches the surface. According to the same 2018 review, only about two tenths of the gas that champagne loses travels inside bubbles. The rest leaves straight from the surface, helped by the currents that the bubbles make.

The formula comes from research on champagne, as quoted in a 2023 review of fluids in the kitchen. It describes the average bubble rising alone. As a check I used a number from another paper: over the same distance, a bubble in beer has about 0.4 times the volume of one in champagne, and the model gives {=ch5.ratio}. Crowded bubbles, or the other things in cola, will shift the result. {.take}

## Why does soda explode when you shake it? {#ch6}

::: strings
toc: Why does shaken soda explode?
:::

Shaking beats the gas from the top into many small bubbles and mixes them into the drink. When you open it, each one is a ready-made start, and the gas has a way out everywhere at once. {.law}

Take two identical bottles of cola. One has been standing quietly, the other has just come out of a bicycle basket. They look the same, but opening them ends very differently.

The usual story is that shaking builds up pressure. What happens when you measure it?

{.ex}
- **A soda can.** The Missouri class from before found with its strain gauges that shaking raised the pressure by 3.5 psi, about 0.24 bar, and that it then sank back. Opening the can lowers it by 3.4 bar, fourteen times as much. {#m1}
- **Champagne.** A 2015 study that Liger-Belair took part in is titled “Does shaking increase the pressure inside a bottle of champagne?” As the magazine Wine Spectator reported it, a few minutes after shaking the pressure turns out slightly **lower**, for about half a minute and by so little that only precise sensors can tell. I couldn't read the paper itself, only its abstract and that report. {#m2}

One went up a little, the other down a little, and neither change lasted. Neither comes close to explaining the gush. It makes sense, too: in a bottle that has stood for a while, the drink and the space above have reached their tie, and shaking adds neither gas nor heat.

Warmth alone doesn't explain it either. A bachelor's thesis from the University of Twente in 2013 reports that unshaken sparkling water at 15 to 35 °C didn't overflow when opened, and shaken water did (I read the abstract).

There is one exception. If a bottle was opened a short while ago and closed again, the drink has more gas than the space above and there is no tie yet. Shaking speeds things up, and then the pressure really does rise.

::: diagram dg-measure keys=dg.measure
cap: Figure 4. Three pressure changes that the same class measured on a soda can, to scale. Shaking is the shortest bar.
aria: Three bars. Opening the can, a change of 3.4 bar; a night in the fridge, 1.7 bar; shaking, 0.24 bar, only a sliver
open: Opening: 3.4 bar down
fridge: Night in fridge: 1.7 bar down
shake: Shaking: 0.24 bar up
:::

What did change is **the number of starting points**. An unshaken bottle has only a few. In a shaken one there are small bubbles everywhere, each already far beyond the line from chapter 4. While the cap is on they can't grow, because the water around them is in a tie with them. Take it off, and they all start collecting gas together. They have no time to float up, so they push the cola out of the neck.

::: diagram dg-shake keys=dg.shake
cap: Figure 5. An unshaken bottle and one that has just been shaken, both still closed. The gas is the same and the pressure nearly so; the difference is the many small bubbles on the right. Schematic; the bubbles are drawn too large.
aria: Two closed bottles side by side. The liquid on the left has no bubbles, the one on the right is full of small ones, and the pressure gauges above them point to the same place
still: Not shaken
shaken: Just shaken
p: nearly the same pressure
:::

::: lab ch6-model
model.title: The same gas, more places to start
model.how: Drag the number of small bubbles made by shaking, then try waiting before you open it. The curve shows how much room the bubbles in the drink take up after opening. Above the red line they no longer fit in the neck, and it spills. The number and size of the bubbles are my own settings, so the minutes are too, and I start every bottle at the same pressure.
ctl.n: Small bubbles from shaking
ctl.w: Wait before opening
read.p: Pressure before opening
read.k: Most room bubbles take
read.f: Excess gas gone in 5 seconds
cv.aria: Seconds after opening, 0 to 12, run across; the total volume of bubbles in the drink, in millilitres, runs up. The gold curve rises and falls, the red level line is the 25 millilitres of space in the neck, and the grey curve is a bottle that was hardly shaken
cv.x: Seconds after opening
cv.y: Room taken by bubbles, mL
cv.now: your choice
cv.room: space in the neck
cv.still: only 100 bubbles
n.2: 100
n.3: 1,000
n.4: 10,000
n.5: 100,000
n.6: 1 million
n.7: 10 million
say.calm: The bubbles take up {k} mL at most: <em>a gentle fizz</em>. The pressure was {p} bar, the same as in the hardest-shaken bottle.
say.rise: The bubbles take up {k} mL at most. <em>The level climbs</em> but still fits. The pressure was {p} bar all the same.
say.spill: The bubbles take up {k} mL at most, and the neck has room for only 25. <em>It spills over.</em> Yet the pressure before opening was still {p} bar, no different.
say.wait: <br>This gain from waiting exists only in the model. In a real trial with shaken beer cans (chapter 7), those that waited longer, up to about six minutes, didn't lose clearly less.
:::

However many starting points there are, the same amount of gas leaves in the end. With many of them, much of it goes in the first few seconds. [[why-volcanoes-erupt#ch2|Magma in a volcano]] behaves in a similar way: the pressure drops, and foam pushes the liquid out.

**The number and size of the bubbles are my own settings.** I found nobody who has counted them in cola, so don't use the minutes here to decide how long to wait. In the model a few minutes make a big difference; the real trial in the next chapter saw no such thing. Perhaps real bubbles are smaller than mine and float up far more slowly; that is a guess. The model gives the small bubbles a radius between 10 and 100 micrometres. It leaves out bubbles that merge and the fibres that were there anyway. When the bubbles reach hundreds of millilitres it is no longer a real bottle; it only means that the drink would gush. {.take}

## Does tapping the can really help? {#ch7}

::: strings
toc: Does tapping the can help?
:::

The one large trial I found saw no benefit. Tapped or not, there was no clear difference in how much the cans lost. {.law}

Someone drops a can, then flicks it a few times with a finger before opening it. The reasoning sounds good: shake loose the small bubbles stuck to the wall and let them float to the top.

One day in May 2018 a group at the University of Southern Denmark gave this a serious try, and put the paper online in 2019. They took 1,031 cans of beer, 330 millilitres each, chilled them to 4 °C and drew lots to form four groups: shaken or not, tapped or not. A machine did the shaking for two minutes, which they say matches ten minutes on a bicycle. Tapping meant three flicks on the side with one finger. The people who weighed and opened the cans didn't know which ones had been shaken. After leaving out damaged cans and faulty records, they counted 1,000.

{.ex}
- Unshaken cans lost 0.51 grams on average. Shaken ones lost 3.45 grams, almost seven times as much. {#t1}
- Among the shaken cans, tapped ones lost 0.16 grams less than untapped ones. The margin of error runs from 0.36 grams less to 0.04 grams more, so it could easily be chance. {#t2}

::: diagram dg-tap keys=dg.tap
cap: Figure 6. How much beer was lost on opening, on average, to scale. The short red piece is the difference that tapping made; even with its margin of error it is only this wide.
aria: Two bars: unshaken 0.51 grams, shaken 3.45 grams. Below them a short red line shows the difference between tapping and not tapping, from 0.36 grams less to 0.04 grams more
still: Not shaken: 0.51 g
shaken: Shaken: 3.45 g
tap: Tapping: 0.16 g less
:::

Why didn't it work? The authors offer some guesses. A finger may be too weak. The bubbles that matter may be the ones in the liquid, not those on the wall. And proteins in beer may protect small bubbles and keep them from floating away.

They say that the only remedy seems to be to wait until the bubbles have settled. Yet in this trial the time between shaking and opening averaged 94 seconds, from 15 seconds to more than 6 minutes, and the cans that waited longer didn't lose clearly less. **How long you need to wait, this trial can't tell you.**

This was beer, not cola, and the authors themselves warn against carrying it over. The paper is on arXiv, a server for preprints, and I found no version in a journal. The class in Missouri tapped a soda can as well. The pressure settled no faster, but that was only a classroom demonstration. {.take}

## Why do Mentos and Coke shoot up? {#ch8}

::: strings
toc: Why do Mentos and Coke erupt?
:::

The sweet is covered in tiny pits, and each brings a little air along. One sweet is tens of thousands of starting points, its coating makes bubbles easier to form, and it sinks straight to the bottom. There is no chemical reaction. {.law}

There are countless videos of it: mint Mentos fall into a freshly opened bottle of diet cola, and within seconds foam shoots up several metres. Other sweets make cola foam as well, but not like this.

People often call it an acid and a base reacting. In 2008 the physicist Tonya Coffey and her students at Appalachian State University measured it. The acidity of the cola was the same before and after: pH 3.0 ([[ph-scale#step0|what pH is]]). The carbon dioxide was in the cola all along, and the sweet only gave it a way out.

They compared sweets, sand, salt and other things, and found this:

{.ex}
- **It is rough.** Under the microscope the surface of Mentos is rough. Wint-O-Green Life Savers are about five times rougher. They drove out as much cola, but the spray went less than half as far, so roughness isn't everything. {#k1}
- **Its coating helps.** It contains gum arabic, which lowers the surface tension of water. Liquid gum arabic made cola foam even with nothing rough in it, though weakly. The paper concludes that it takes both, the rough surface and the coating. {#k5}
- **It sinks fast.** In a bottle of water Mentos reach the bottom in about 0.7 seconds, sand in 1.5. Bubbles from the bottom rise the whole way and stir up the whole bottle. {#k2}
- **Warm beats cold.** That fits chapter 2: warm water can't keep its gas. They tried three temperatures, once each. {#k3}
- **Caffeine hardly matters**, too little to tell from the error. {#k4}

(I read this paper in full.)

**How big are the pits?** In 2021 Thomas Kuntzleman and a co-author worked backwards from how fast the gas leaves. The mouths of the pits came out at a radius of about 2 micrometres, with 50,000 to 300,000 pits at work on each sweet. Go back to the model in chapter 4 and set the bubble to 2 micrometres: in fresh cola it is above the line, cold or warm.

::: diagram dg-pits keys=dg.pits
cap: Figure 7. Three radii, enlarged to the same scale. The mouth of the pit on the right is larger than either line. Its size is the average worked out in the 2021 paper.
aria: Three circles from small to large. The line at 20 degrees, radius about 0.5 micrometres; the line at 4 degrees, about 1.1 micrometres; the mouth of a pit on a Mentos, about 1.9 micrometres
a: Line at 20 °C
b: Line at 4 °C
c: Pit on a Mentos
a2: about 0.5 µm
b2: about 1.1 µm
c2: about 1.9 µm
:::

Now lower the gas in the drink. Below about 3 grams a litre (at 20 °C) a pit of 2 micrometres stops bubbling as well. So after the fountain there is still a good deal of gas in the cola.

**This explains the fountain; it isn't a recipe.** The jet has real force. People who put on the show need a plastic bottle, the open air and their faces well away from the neck, and children should never do it alone. Once a sweet is in, never put the cap back on: gas is still pouring out, and a closed bottle could burst. {#care}

Estimates of the pits differ: in 2020 the same author arrived at 2 to 7 micrometres. The size was also worked out with the very formula that gives the line between life and death. So comparing the two shows that the account hangs together, not that it has been proved independently. {.take}

## Why does soda sting your tongue? {#ch9}

::: strings
toc: Why does soda sting?
:::

Mostly it is acid. In your mouth carbon dioxide turns into carbonic acid, which sets off the cells for sour taste and the nerves for pain. The bubbles only add to it. {.law}

Take a big gulp of cola and your tongue prickles. Everybody thinks it is little bubbles popping.

Researchers at the Monell Chemical Senses Center in the US found a way to keep the bubbles from forming. In 2013 they asked people to sit in a pressure chamber, doubled the air pressure and had them dip the tip of the tongue in fizzy water, then swallow some. At that pressure those waters couldn't bubble. Twelve people gave scores, and it stung **almost exactly as much** as usual.

Their second experiment held a surprise. They let a stream of ordinary air bubbles rise around the tongue in water with a little carbon dioxide, and it stung **more**. With no carbon dioxide in the water, bubbles alone hardly stung at all. So bubbles aren't needed, but they do add to the effect.

Where does the acid come from? Your mouth has an enzyme called **carbonic anhydrase**. It quickly turns carbon dioxide and water into carbonic acid, which releases hydrogen ions, the thing that makes acids acid. From there two paths lead on:

{.ex}
- **Taste.** A 2009 study of mice in Science found this enzyme on the surface of the cells that sense sour. Without it, the mice's taste response to carbon dioxide dropped sharply. {#s1}
- **Sting.** Carbon dioxide slips into the pain nerves of the tongue and turns to acid inside. A 2010 study of nerve cells from animals found that one gate this opens is a protein called TRPA1, [[why-spicy-is-not-a-taste#ch3|the same doorbell that mustard rings]]. {#s2}

::: diagram dg-sting keys=dg.sting
cap: Figure 8. From carbon dioxide to the sting. Both paths begin with acid. Simplified.
aria: A flow chart. Carbon dioxide and water become acid with the help of carbonic anhydrase; the acid leads to the cells for sour taste and to the pain nerves; bubbles are joined to the pain nerves by a dashed line, as they only add to it
co2: CO₂ and water
enz: carbonic anhydrase
acid: acid
taste: Sour-taste cells
pain: Pain nerves
bub: Bubbles: add to it
:::

It fits in people, too. In two experiments, from 1999 and 2000, half of the tongue was treated with a drug that blocks the enzyme, and then came fizzy water. Most people said that the untreated half stung more. Capsaicin, the hot stuff in chilli, also dulled the sting on the half it was put on, so fizz and chilli seem to use the same kind of nerve.

For the Science paper, the TRPA1 study and the half-tongue experiments I read only abstracts, plus a press release from the US National Institutes of Health for the first. I read the pressure-chamber paper itself; it had just 12 people and was partly paid for by a brewing company. The test with air bubbles had 11, after three who found even plain water sharp were left out. {.take}

## What is still not known? (December 2026) {#ch10}

::: strings
toc: What is still not known?
:::

The principles are clear, the details are not. How many bubbles shaking makes, why diet cola shoots higher, and whether tapping helps a can of cola are all open. {.law}

A bottle of soda costs next to nothing and anyone can test it. Even so, there are questions nobody can answer precisely.

{.ex}
- **Why does diet cola shoot higher?** Coffey thinks that aspartame and a preservative make it easier for bubbles to form. When Kuntzleman and his co-author added alcohol in 2021, lower surface tension didn't always mean a higher fountain, and thickness alone didn't explain it either. They write that it “remains an open question”. {#f1}
- **How many starting points does one Mentos have?** Judging by the pits on its surface, roughly 5 to 60 million. Judging by how fast the gas leaves, 50,000 to 300,000. Both figures are in the same paper, whose authors say that it will take more experiments to settle. {#f2}
- **Why is there more foam on a mountain?** A 2020 study went from Death Valley to Pikes Peak, at 4,300 metres. The higher they went, the more foam they got, more than the lower air pressure can explain (according to the American Chemical Society's news release). {#f3}
- **What exactly does shaking do to the pressure?** One measurement went up, the other down, both by little. Whether the bottle had reached its tie first may well be the difference; that is my own guess. {#f4}
- **Does tapping help with cola?** The big trial used beer. I found no trial of that size with cola. {#f5}
- **Why can we taste carbon dioxide at all?** The people who found the enzyme say that it may be useful, or merely a side effect of how those cells keep their acidity in balance. {#f6}

The Twente thesis from chapter 6 found something else. In unshaken sparkling water opened at 15 to 35 °C, bubbles grew faster than theory said (I read the abstract). Even something as simple as opening a bottle of water leaves a gap between formula and fact.

This chapter lists only what I found and opened; it isn't complete. As of December 2026 I had found no newer trial of shaken or tapped cans. {.take}

## How do you open a shaken soda, and keep the rest from going flat? {#ch11}

::: strings
toc: Opening a shaken one; keeping the fizz
:::

Shaken: standing lets the small bubbles float away, cold water keeps more gas, and a slow start lets the gas on top out first. Left over: the tighter the cap, the colder the drink and the smaller the empty space, the more fizz stays. {.law}

These two questions use everything so far.

**A shaken soda.** The pressure has barely changed; the trouble is the small bubbles inside. They float up and disappear by themselves, so letting it stand makes sense. The fridge is better still, because cold water keeps more gas and the pressure is lower. Loosen the cap only a little at first, let the gas on top out slowly, and don't point it at your face. All this is reasoning from the earlier chapters, not a promise. In the beer trial of chapter 7, cans that waited longer, up to about six minutes, didn't lose clearly less, and I found no reliable figure for how long it takes. And it means the fridge, not the freezer: water swells as it freezes and can burst a can or a bottle.

**Leftover soda.** Gas goes to two places: into the room while the bottle is open, and into the empty part of the bottle once it is closed. People tend to forget the second. With the cap on, gas goes on leaving the drink until the carbon dioxide in the space has built up pressure again. The larger the space, the more gas that takes. Next time you open it, that share is gone with a hiss.

::: lab ch11-model
model.title: How much gas does each opening cost?
model.how: Choose how much is left, then add openings one at a time. Each column shows the gas in the drink after the bottle was closed and left to reach its tie. Below the red line it can't make another bubble.
ctl.l: Left in the bottle
ctl.t: Temperature
ctl.n: Times opened
read.c: Gas in the drink
read.k: Share of the unopened amount
read.p: Pressure of CO₂ once closed again
cv.aria: Number of openings runs across, grams of gas per litre of drink runs up. The gold columns get shorter one after another; the red level line is the least that can still make bubbles
cv.x: Times opened
cv.y: g/L
cv.bar: gas in the drink
cv.floor: least that can bubble
say.lively: {k}% is left: <em>still lively</em>. Each opening costs the drink {o}% of the gas it has, to fill the space above.
say.weak: {k}% is left, and <em>weaker than at the start</em>. Each opening costs the drink {o}% of the gas it has, to fill the space above.
say.flat: Only {k}% is left, below the line. There is still some gas, but <em>not one more bubble will form</em>.
:::

With half a bottle left, one opening leaves {=ch11.k4}% at 4 °C but only {=ch11.k20}% at 20 °C. Cold helps in two ways. The water keeps more gas, so less moves into the space, and while the bottle is open there is less excess gas to drive out, so it should leave more slowly (that part is my reasoning).

**What about squeezing the bottle flat before you close it?** By this reasoning it helps only if the bottle stays flat. The carbon dioxide that comes out pushes a soft bottle back into shape, and the space is as large as before. This is reasoning; I found no measurement.

**And a spoon in the neck of a champagne bottle?** It does nothing. As the Australian wine chemist Geoff Scollary tells it, Michel Valade and colleagues tested this in 1994. After 48 hours at 12 °C the pressure had halved, both in open bottles and in those with a spoon. Bottles with a tight stopper had lost only a tenth.

The same test happens to be a rough check on this model. The champagne began at 6 atmospheres. With a third poured out they measured 4, and with two thirds gone, 2. The model gives {=ch11.ch500} and {=ch11.ch250}, if those figures count from zero; the article doesn't say.

**Three to think about.** {#try}

{.ex}
- Someone says: “Put the cola in the fridge and the gas goes back in.”<br>→ Half right. With the cap on, cooling does move a little gas from the space back into the drink. What has escaped into the room won't come back. {#q1}
- You sprinkle salt into a fresh glass of cola and it foams up. Have salt and cola reacted?<br>→ No. The grains carry small pockets of air on their surface, a whole handful of starting points, just like Mentos. {#q2}
- You pour the same soda into a glass that was just washed and dried, and into a dusty one. Which has more bubbles?<br>→ Probably the dusty one, because it has more fibres. More bubbles don't mean that the soda has more gas. {#q3}

The model assumes that with each opening all the carbon dioxide in the space is replaced by air, and that the closed bottle then stands until it reaches its tie. A quick opening replaces less, and a short rest doesn't get as far as a tie. Gas lost from the surface and in bubbles while the bottle is open isn't counted. So whether real cola loses its gas faster or more slowly depends on how long you leave it open. {.take}

In one sentence: pressure keeps the gas in the water; once the bottle is open the gas wants out, but it needs a place to start, and whether it trickles or gushes depends on how many such places there are. {#sum .sum}

::: footer
**Sources.** Opened and read: US NIST Chemistry WebBook, Henry's law constants for carbon dioxide in water; Song et al., *A Guide to Carbonating Beverages at Small Scale* (University of Florida, FSHN20-34, 2020, revised 2024); Zenit and Rodríguez-Rodríguez 2018, *The fluid mechanics of bubbly drinks* (Physics Today 71(11):44; read as arXiv 1810.04733); Liger-Belair and Cilindre 2021, *How Many CO₂ Bubbles in a Glass of Beer?* (ACS Omega 6:9672); Mathijssen et al., *Culinary fluid mechanics* (Rev. Mod. Phys. 2023; read the part on bubbles in arXiv 2201.12128); Zhang and Xu 2008, *“Fizzics” of Bubble Growth in Beer and Champagne* (Elements 4:47); Sopina et al. 2019, *To beer or not to beer* (arXiv 1912.01999, a preprint); Kuntzleman and Kuntzleman 2021 (Molecules 26:1691); Coffey 2008, *Diet Coke and Mentos: What is really behind this physical reaction?* (Am. J. Phys. 76:551); Wise et al. 2013 (PLOS ONE 8:e71488); a course page of Missouri University of Science and Technology on strain gauges and soda cans; the physics FAQ, *Some Questions About Fizziks*; Science History Institute, *Powerful Effervescence*; Wikipedia, on Johann Jacob Schweppe and for the handbook table of carbon dioxide in water (Lange's); The Conversation, on spoons and champagne (Geoff Scollary, 2022, reporting the 1994 test by Valade and colleagues). Abstract or press release only: Vreme et al. 2015 (J. Colloid Interface Sci. 439:42), with its result as reported by Wine Spectator on 31 December 2014; Chandrashekar et al. 2009 (Science 326:443) with the release of the US National Institutes of Health; Wang, Chang and Liman 2010 (J. Neurosci.); Simons et al. 1999 (J. Neurosci.); Dessirier et al. 2000 and 2001 (Chem. Senses); three papers by Liger-Belair and colleagues on fibres, 2004 to 2006; Kuntzleman and Johnson 2020 (J. Chem. Educ., from the news release); de Gooijer 2013 (bachelor's thesis, University of Twente).

**Models.** Chapter 2: the NIST constants (0.034 moles per kilogram per bar at 25 °C, temperature coefficient 2,400 K), with a fixed amount of gas shared between drink and space. Chapter 4: pressure difference across a bubble = 2 × surface tension ÷ radius, with gas entering and leaving by diffusion. Chapter 5: the formula of Liger-Belair and others for a rising bubble. Chapter 6: the same gas with different numbers of starting points, growing by diffusion and by rising; the numbers and sizes are this page's own. Chapter 11: at each opening the gas in the space is replaced by air, then a new tie. Any setting without a source is this page's own.

Written by Claude Code (claude-opus-5-6); the same model wrote the Chinese and the English edition.
:::
