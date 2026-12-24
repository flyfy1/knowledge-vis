---
lang: en
title: Coffee Extraction Explained: Ratio, Grind, Time and Temperature
desc: Why is the same coffee sour one day and bitter the next? Extraction yield, strength, grind, water, espresso, cold brew, tea and caffeine, explained.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.g: {v} g
u.mg: {v} mg
u.ml: {v} mL
u.um: {v} µm
u.s: {v} s
u.min: {v} min
u.h: {v} h
u.clock: {v}:00
u.r: 1 : {v}
u.now: at once
:::

# How Coffee and Tea Give Up Their Flavour {#hero}

::: strings
kicker: Food · Drinks · A hands-on essay
:::

**An AI wrote this page, and no doctor has reviewed it.** Get medical help for symptoms, and do not change your medicines because of this page. {#nodoc .note}

The same bag of beans.<br>Why is it sour one day, bitter the next, and now and then just right? {.sub}

Because the water takes a different amount out of the beans each time, and that amount ends up more or less diluted. **Those are two separate numbers. The share of the coffee that the water carried off is the extraction yield. The share of the drink that is dissolved coffee is its strength.** At the same strength, a cup that took out less tastes more sour and a cup that took out more tastes more bitter. Use too much coffee and both get louder. Everything you can adjust, from ratio and grind to time and water temperature, works by moving those two numbers. Tea follows the same rules, except that bitterness and dryness show up sooner. {.lead}

You need no coffee knowledge to read this; each term is explained before it is used. This essay was written by an AI. Its figures were traced to sources, and where only an abstract could be read, the text says so on the spot. The models are simplified, and settings of my own are marked. {.note}

## How do you work out extraction yield and strength? {#ch1}

::: strings
toc: Yield and strength, worked out
:::

Strength tells you how much is in the water. Extraction yield tells you how much the beans gave up. A cup can be strong and barely extracted, or weak and heavily extracted. {.law}

Two people share a bag of beans. One uses a lot of coffee and rushes the water through: the cup is strong and sour. The other uses a little and steeps it for ages: the cup is thin and bitter. “Too strong” and “too weak” don't capture what separates them.

Four terms first.

{.ex}
- **Extraction**: water carrying the soluble part out of ground coffee. Most of the bean doesn't dissolve, which is why you are left with grounds. {#w1}
- **Brew ratio**: the weight of coffee to the weight of water. 20 g of coffee with 300 g of water is 1 : 15. {#w2}
- **Strength**: the percentage of the drink's weight that is dissolved coffee, also called total dissolved solids, or TDS. Drip coffee is around 1% to 1.5%. Nearly all the rest is water. {#w3}
- **Extraction yield**: the percentage of the dry coffee's weight that ended up in the cup. {#w4}

**Try it at home once.** You need a scale that reads to 0.1 g and a shallow ovenproof glass dish.

{.ex}
- Weigh 20 g of ground coffee and brew it through a paper filter with 300 g of water. The coffee in the cup weighs 250 g. The other 50 g of water stayed in the wet grounds. {#s1}
- Weigh the empty dish, then pour in 200 g of the coffee. Dry it in an oven at about 100 °C (212 °F) until the weight stops changing. You are left with 2.8 g of brown solids. {#s2}
- Strength = 2.8 ÷ 200 = 1.4%. {#s3}
- The whole cup holds 250 × 1.4% = 3.5 g of dissolved coffee. Yield = 3.5 ÷ 20 = {=ch1.drip}%. {#s4}

I made up these weights as an example; put in your own and the arithmetic is the same. A scale can be off by 0.1 g on each of two readings, so the 2.8 g could be off by about 0.14 g and the yield by about one percentage point either way. Some aroma is lost in the oven too. This is a home method I worked out from the definitions, not a standard test. Cafés usually use a refractometer, which measures how far coffee bends light and converts that to strength.

::: diagram dg-mass keys=dg.mass
cap: Figure 1. Where the 20 g in the example went, with bar lengths drawn to weight. The small blue piece did dissolve, but it stayed in the wet grounds and never reached the cup.
aria: Two bars of equal length. The top one is 20 g of dry coffee. The bottom one is split into 3.5 g in the cup, about 0.7 g held in the wet grounds and about 15.8 g that never dissolved
dose: Before brewing: 20 g of dry coffee
after: After brewing:
cup: in the cup: 3.5 g
wet: dissolved but left in the grounds: ~0.7 g
left: never dissolved: ~15.8 g
:::

**Steeping and dripping are counted differently.** In a French press the coffee sits in all of the water, so the 50 g held by the grounds is as strong as what is in the cup. Count it, and the same 1.4% means a yield of {=ch1.soak}%, not {=ch1.drip}%. In drip brewing the last water left in the bed is already weak, so the trade counts only what reached the cup. Before comparing two yields, ask how each was worked out.

::: lab ch1-model
model.title: Work out a cup and see where it lands
model.how: Change the coffee, the water and the strength, and watch the gold dot. The blue line is your current brew ratio. Changing only the grind or the time slides the dot along it; to leave the line you have to change the ratio.
ctl.d: Coffee
ctl.w: Water
ctl.t: Measured strength
way.l: Method
way.drip: Drip
way.soak: Steeped
read.y: Extraction yield
read.r: Brew ratio
read.c: Coffee you can pour
read.s: Dissolved in the cup
cv.aria: Chart with extraction yield across and strength up. A gold dot marks the current cup, a blue line the current brew ratio and a box the classic recommended zone
cv.x: extraction yield, %
cv.y: strength, %
cv.box: classic box
cv.line: your brew ratio
say.in: A yield of <em>{y}%</em> at a strength of {t}% falls inside the classic box. Where that box came from, and whether to trust it, is the subject of chapter 4.
say.thin: At {t}% this is weaker than the classic box. The yield is <em>{y}%</em>. The direct way to make it stronger is more coffee or less water.
say.thick: At {t}% this is stronger than the classic box. The yield is <em>{y}%</em>. The direct way to make it weaker is less coffee or more water.
say.low: The strength is inside the box but the yield is only <em>{y}%</em>. A finer grind or a longer brew would take out more.
say.high: The strength is inside the box but the yield has reached <em>{y}%</em>. A coarser grind or a shorter brew would take out less.
say.none: This cup can't exist. The yield comes out at <em>{y}%</em>, and only about 30% of a roasted bean will dissolve.
:::

The calculator assumes each gram of coffee holds on to 2.5 g of water. A set of steeping experiments measured 2.48 g, give or take 0.19. A drip bed will differ somewhat; weigh your coffee and you'll know. {.take}

## Does sour really come out first, then sweet, then bitter? {#ch2}

::: strings
toc: Is it sour first, bitter last?
:::

The tasting experiments I found don't back that order. The first coffee out of a drip brewer is the most sour, the most bitter and the most astringent; what follows is weaker and sweeter. What really comes in stages is speed: the surface rinses off at once, and the inside has to work its way out. {.law}

“Acids first, then sweetness, then bitterness” is repeated everywhere. A group at the University of California, Davis put it to the test. They ran a four-minute drip brew, changed the jug every 30 seconds, and gave the eight portions in random order to 12 trained tasters.

**Bitterness and sourness were both strongest in the first portion and faded together**, and so did astringency and smokiness. The reason is simple: the first portion was the strongest, and by the last one the strength had fallen to about a tenth. Sweetness, floral notes and honey went the other way and grew from portion to portion. (I read only the paper's abstract; the details come from the authors' own article in the coffee association's magazine.)

::: diagram dg-fractions keys=dg.fractions
cap: Figure 2. Eight portions of one drip brew, in order. Grey bars show strength and the lines show how strong each taste seemed. The directions come from the experiment above; the heights and curves are a sketch, not data.
aria: Eight grey bars falling from tall to short show strength. A red line for bitter and a violet line for sour fall together from the top, and a green line for sweet rises from low to high
x: which 30 seconds
bitter: bitter
sour: sour
sweet: sweet
tds: strength
:::

**Where does the sweetness come from?** Not sugar. The group measured the simple sugars in every portion. All were below the level people can taste, and the first portion had the most. Their explanation is that a weaker brew stops bitterness and sourness from covering everything else, helped by aromas that we associate with sweet things.

**What if the coffee just sits in the water?** In 2024 the same university tested steeped coffee at 4, 22 and 92 °C (39, 72 and 198 °F) for a range of times. The stronger the brew, the more sour, bitter and astringent it was, and the less sweet. There was no stretch when the sourness had finished and the bitterness took over.

So is the saying plain wrong? Part of it holds. Compare cups **at the same strength**, and the one that took out less really is more sour, and the one that took out more really is more bitter; chapter 4 shows this. Different aroma molecules also leave at different speeds: an experiment that followed 20 of them found that the ones most at home in water (the more polar ones) came out faster (abstract only). The mix does keep changing. It just doesn't come out in single file. One caution: both experiments recorded what people tasted. They didn't time each acid and each bitter molecule, and I found no complete set of measurements that would prove or disprove “acids fast, bitters slow”.

**Why is some of it fast and some slow?** Grinding breaks the bean open. Whatever sits on a broken surface dissolves the moment water touches it, a step called rinsing. Molecules deeper inside have to wander out through narrow pores. That is [[random-walks#ch3|diffusion]], and it is far slower. In the end the strength stops rising. The water isn't full; it could hold far more. As much is going back into the grounds as is coming out, and the two cancel. [[dissolution-saturation#step2|A saturated solution]] has the same two-way traffic, but there the water really is full.

::: diagram dg-grain keys=dg.grain
cap: Figure 3. A cut through one coffee particle. The outer rim (blue) dissolves on contact; the inside (gold) has to find its way out along the pores. A sketch, not to scale.
aria: An irregular brown particle with a blue rim. Blue dots are scattered outside it, gold dots sit inside, and a winding gold arrow leads from the inside out
fast: rinsing: the broken surface, in seconds
slow: diffusion: the inside, minutes to hours
solid: insoluble frame: left as spent grounds
:::

::: lab ch2-model
model.title: How much comes out, and when
model.how: Choose a water temperature and a roast, then drag the time. The time axis is squeezed: each mark is several times later than the one before. Grey lines show the other two temperatures.
temp.l: Water
temp.4: 4 °C (39 °F)
temp.22: 22 °C (72 °F)
temp.94: 94 °C (201 °F)
roast.l: Roast
roast.light: Light
roast.medium: Medium
roast.dark: Dark
ctl.x: Steeping time
read.y: Yield so far
read.s: Strength if brewed at 1 : 15
read.q: Yield from rinsing alone
read.e: Time to 95% of the end point
cv.aria: Curves of extraction yield against time. The gold line is the current choice, grey lines are the other two temperatures, and a dot marks the current time
cv.x: time
cv.y: extraction yield, %
cv.now: your choice
cv.other: other temperatures
say.early: After {t} the yield is <em>{y}%</em>. Most of that was rinsed off the surface; little has made it out from the inside.
say.mid: After {t} the yield is <em>{y}%</em>. Diffusion now sets the pace, so a finer grind, stirring or hotter water would all help.
say.late: After {t} the yield is <em>{y}%</em>, close to the end point. More time will barely change the total.
:::

The curves use values measured in a doctoral thesis at UC Davis: a quick rinse to a starting level, then a steady approach to the end point, closing the same fraction of the gap every minute. For a medium roast, getting 95% of the way takes about {=ch2.t94} minutes at 94 °C, {=ch2.t22} hours at 22 °C and {=ch2.t4} hours at 4 °C. Yet the end points are close: {=ch2.e94}%, {=ch2.e22}% and {=ch2.e4}%. **Cold water is mostly slow, not weak.**

The experiment used 5 g of water per gram of coffee, a typical particle of about 1 mm and no stirring, and the hot brews cooled as they went. Converted to 1 : 15, the model ends at {=ch2.m15}% strength; the thesis measured 1.34%, so the model reads about a tenth high. It counts total dissolved matter and knows nothing about taste. {.take}

## Why does a finer grind brew faster? {#ch3}

::: strings
toc: Grind size
:::

Halve the particle size and more of the coffee sits on a broken surface, while the way out from the inside is half as long. In stirred water the inside then empties in roughly a quarter of the time. If the grounds just lie there, the gain is much smaller. {.law}

Drop whole beans in hot water and half a day won't give you a decent cup. Grind them and it takes minutes. The difference is distance. Molecules leave by wandering at random, and when the way out is twice as long, wandering takes four times as long. It is the same rule that makes [[why-cooking-times-vary#ch2|a piece of meat twice as thick take four times as long to cook]].

The same thesis brewed seven grind sizes, from 0.36 to 1.32 mm across. **When the brew was stirred**, finer was faster and the square rule held roughly: the coarsest grind was about 8 times slower than the finest, where the rule says about 13. **Without stirring** the picture changed. The six grinds from 0.58 mm up all ran at nearly the same speed, and grinding finer paid off mainly in the first rinse. So stirring matters: coffee ground to about 1.2 mm extracted nearly three times as fast when stirred, and a few turns of a spoon every minute did about as well as a machine that never stopped.

**Real ground coffee isn't all one size.** Grinding makes large pieces and very fine dust at the same time. One study measured an espresso-style grind and found particles from 0.1 to 1,000 micrometres (µm; 1,000 µm is 1 mm). By number, 99% were smaller than 70 µm. That dust weighs little, but it provides most of the surface.

::: lab ch3-model
model.title: What is left inside a particle
model.how: Change the particle size, the share of dust and the time. The circle (above the chart on a phone) is a cut through one particle: the blue rim comes out on contact, and the paler the middle, the less is left. The grey line is a 900 µm grind, not stirred. Try a finer grind with and without stirring, and compare how much it helps.
ctl.z: Size of the large particles
ctl.f: Dust, by weight
ctl.m: Steeping time
stir.l: Stirring
stir.no: No
stir.yes: Yes
read.y: Yield so far
read.e: Time to 95% of the end point
read.h: Inside: time for half to leave
read.a: Dust's share of the surface
cv.aria: A cut through one coffee particle beside a curve of extraction yield rising with time
cv.x: minutes
cv.y: extraction yield, %
cv.now: your grind
cv.ref: 900 µm, not stirred
cv.scale: 0.5 mm
say.fine: At {z} µm most of the coffee is rinsed out at once. After {m} minutes the yield is <em>{y}%</em>.
say.slow: At {z} µm the yield after {m} minutes is <em>{y}%</em>, with some still inside. If you aren't stirring, start there; if you are, grind finer.
say.done: After {m} minutes the yield is <em>{y}%</em>, close to the end point. Waiting longer changes little.
:::

**Settings of my own:** the large particles are all one size, the dust is all 50 µm across, and it starts at a tenth of the weight. The rinsed rim is about {=ch3.depth} µm deep, chosen so that a 0.97 mm particle gives up 51% at once, as the thesis found at 94 °C. For stirred coffee, the pace inside uses the thesis's formula and diffusion coefficient. At 0.36 mm the model's rate is {=ch3.k360} per minute and the measured one 1.9; at 1.16 mm it is {=ch3.k1160} against 0.27, and at 1.32 mm {=ch3.k1319} against 0.24. It fits the fine grind and runs a quarter to a third too slow for the coarse ones. For unstirred coffee I simply use the thesis's average, 0.069 per minute, whatever the size. The thesis gives no average below 0.58 mm, and the chart uses the same number there. Other batches ran faster: 0.094 at 1.16 mm unstirred, and {=ch2.k94} for chapter 2's medium roast at 0.97 mm, which used different beans, a different ratio (1 : 5 instead of 1 : 15) and slightly cooler water. So the unstirred finishing times in the two chapters don't match, and shouldn't be converted into each other. {#own3}

The shape of the curve is an approximation as well. Solve diffusion out of a sphere exactly, with the same coefficient, and the first minutes go faster: at 1.16 mm, stirred, about 39% of the inside is out after 1 minute, where this curve says 18%. By 10 minutes they are 2 points apart. So there is no sharp line between “rinsing” and “diffusion”. {#own3b}

The thesis also found that a finer grind and more stirring raise the end point a little; this model holds it at {=ch3.eq}%. And it covers steeping only. Whether water flows evenly through a bed of coffee is a matter for chapter 5. {.take}

## Is an extraction yield of 18% to 22% really ideal? {#ch4}

::: strings
toc: The 18–22% box
:::

The box is a recommendation from the 1950s, not a border between good and bad. Later measurements found that taste changes smoothly across it, and that people differ in which part they like. {.law}

In 1957 the American food scientist E. E. Lockhart proposed describing a cup of coffee by its strength and its extraction yield. The brewing control chart that grew out of his work labels a strength of 1.15% to 1.35% and a yield of 18% to 22% as “ideal”. (I couldn't find his original report; this follows later papers.)

Around 2020 the Davis group went over the ground again. They made drip coffee in three roasts at strengths of 1.0%, 1.25% and 1.5% and yields of 16%, 20% and 24%, and had trained tasters score it. (I read only the paper's abstract; the directions below come from the authors' article about it.)

- **Bitterness** rose with strength and with yield. {#i1}
- **Sourness** rose with strength but **fell with yield**. {#i2}
- **Sweetness** was clearest in weak coffee with a low yield. {#i3}
- **Dark chocolate**, in the medium roast, was clearest at a high yield and a low strength. {#i4}

::: diagram dg-chart keys=dg.chart
cap: Figure 4. The brewing control chart, axes to scale. The gold box is the classic recommendation and the blue circles are the nine combinations tested at Davis. The words in the corners name the taste that is strongest in that direction. Everything in between shades gradually.
aria: Chart with extraction yield from 14 to 26 percent across and strength from 0.8 to 1.7 percent up. A gold box sits in the middle, nine blue circles form three rows of three, and the corners read most sour at top left, most bitter at top right and sweetest at bottom left
x: extraction yield, %
y: strength, %
sour: most sour
bitter: most bitter
sweet: sweetest
box: classic box: 18–22%, 1.15–1.35%
dots: nine combinations tested later
:::

**Can you taste the edge of the box?** The authors think not: most experts, they write, couldn't tell a yield of 17.9% from one of 18.1%. That is their judgement, not a measurement.

**Does everyone prefer the box?** No again. The group served coffees to 118 regular black-coffee drinkers, most of them of college age. They fell into two camps that liked different strengths, and the authors concluded that the “ideal” should be reconsidered. In 2023 the same team published a new chart that shows the two camps separately. (Abstracts only for both papers.)

**Steeped coffee fits the box even less well.** Leave coffee in the water long enough, as in a French press, and the yield settles near 21% whatever the ratio; a 2021 experiment found this over a wide range of ratios. What you can still change then is mainly the strength, and you change it with the ratio.

Treat the box as a starting point. Brew one cup inside it, then move toward your own taste, knowing what lies in each direction.

These taste results come from drip coffee, a few kinds of beans and trained tasters. With other beans the directions probably hold, but how much each taste changes will differ. {.take}

## Why does espresso need pressure, and why can it be sour and bitter at once? {#ch5}

::: strings
toc: Espresso and channelling
:::

Espresso uses fine coffee, little water and little time, so only pressure can push the water through. That is also its weakness. Water finds the easy way, and part of the coffee is over-extracted while another part is hardly touched. {.law}

In drip brewing, water runs down under its own weight. Espresso is ground much finer and packed tight, so water won't get through by itself. The machine pushes it with about 9 to 10 times normal air pressure, and a small cup comes out in 20 to 30 seconds. With so little water the drink is very strong: 20 g of coffee making a 40 g drink at a 20% yield works out at 10%, about eight times drip.

By the logic of chapter 3, a finer grind should give a higher yield. One team tested that in a café, with 20 g of coffee, 40 g of drink and 6 atmospheres, moving from coarse to fine. The yield rose at first. Past a certain fineness it **fell**, and shots at the same setting became less repeatable.

Their explanation is that very fine coffee partly clogs, leaving water only some of the bed to flow through. In 2023 another group used a model with just two paths to show why the unevenness feeds itself. The path with more water loses its coffee sooner, becomes more open, and draws still more water. That is **positive feedback**, and what baristas call channelling is the result.

::: diagram dg-channel keys=dg.channel
cap: Figure 5. Two beds of coffee with the same average yield, 20%. On the left it is 20% everywhere; on the right one half gives 14% and the other 26%. The numbers are my own example. Thicker blue lines mean more water.
aria: On the left, an evenly coloured bed with three equal streams of water. On the right, a bed that is dark on one side with a thin stream and pale on the other with a thick stream
even: Even flow
uneven: A short cut
e2: average 20%
u2: average also 20%
slow: little water: sour
fast: much water: bitter
:::

That is one possible reason a shot can taste sour and bitter together. The average looks normal, but it is made of one half that gave too little and one that gave too much. It is why the café team warned that measuring the yield isn't enough and that you still have to taste.

**What can you do at home?**

- If shots are sour and bitter and never the same twice, don't grind finer. Try one step coarser. The paper points the same way: a coarser grind and less coffee gave steadier shots and, by its estimate, could save up to 25% of the coffee. {#i1}
- Break up clumps and level the bed before pressing it. This is standard barista practice and fits the model above, but I found no experiment that tested it separately. {#i2}
- How hard you press seems to matter less. Neither of two studies saw a noticeable difference over the range of force it tried. One measured the yield; the other measured caffeine and trigonelline (abstract only). {#i3}

Two paths are the simplest possible model, and its authors say that to match experiments they had to give one quantity a value that isn't physically possible. The direction of the effect is believable; the details are still being worked out. {.take}

## How hot should the water be, and is cold brew really less acidic? {#ch6}

::: strings
toc: Water temperature and cold brew
:::

Temperature mainly changes speed. Match the strength and the yield, and a few degrees can hardly be tasted. Cold brew does tend to taste gentler, but whether it holds less acid depends on which acid you measure. {.law}

**Does it have to be 93 °C (199 °F)?** The Davis group made drip coffee at 87, 90 and 93 °C (189, 194 and 199 °F), adjusting the grind and the time so that strength and yield matched, and served every cup at the same temperature. Of 31 flavours only one, nuttiness, differed, and by about 1 point on a scale of 100. So don't worry if your kettle isn't exact. But **if you lower the temperature and change nothing else, less comes out**, and that you will taste.

The data in chapter 2 show how strong the effect is. From 22 to 94 °C, a medium roast's insides came out about {=ch6.kx} times as fast. Hotter molecules move faster and get out sooner. [[reaction-rates#step0|Chemical reactions]] speed up with heat as well, but here the molecules are mostly travelling, not reacting.

### Two ways to ask how acidic cold brew is {#h.acid .sub3}

[[ph-scale#step1|pH]] measures the acid that is loose in the water at this moment. Most of the acid in coffee is still holding on to its hydrogen ions, and pH doesn't see it. **Titratable acidity** is the other measure: add a base drop by drop and note how much it takes to push the pH up to a fixed value, usually around 8. The acid that hasn't let go can still trigger sourness on your tongue. In tests, how sour coffee tasted followed titratable acidity closely and pH only weakly.

::: diagram dg-acid keys=dg.acid
cap: Figure 6. The same pH can hide different reserves. The red dot is loose acid and the violet rings are acid still held back. A sketch of what the 2018 study below found; in reality the reserve is more than a thousand times larger than the loose acid.
aria: Two cups, each with one red dot. The hot-brewed cup on the left holds fourteen violet rings and the cold brew on the right holds ten
hot: Brewed hot
cold: Cold brew
free: loose acid: this is what pH reads
held: held acid: only a base finds it
:::

A 2018 study compared hot and cold brews of six coffees. Their pH was almost the same, between 4.85 and 5.13, but the hot brews had more titratable acid. The lab below uses its numbers.

::: lab ch6-model
model.title: Add a base and see which cup holds more acid
model.how: Two 40 mL samples, one brewed hot and one cold. Drag the slider to add a base (sodium hydroxide, 0.1 mol/L, a lab chemical). The line that climbs more slowly belongs to the cup with more acid in reserve.
bean.l: Origin
bean.brazil: Brazil
bean.ardi: Ethiopia A
bean.yirgacheffe: Ethiopia B
bean.myanmar: Myanmar
bean.colombia: Colombia
bean.mexico: Mexico
ctl.v: Base added
read.h: Hot brew, pH now
read.c: Cold brew, pH now
read.hb: Hot brew, base to reach pH 8
read.cb: Cold brew, base to reach pH 8
cv.aria: Two lines of pH against the millilitres of base added, red for hot brew and blue for cold brew, with the blue line climbing faster
cv.x: base added, mL
cv.y: pH
cv.hot: hot brew
cv.cold: cold brew
say.start: No base yet: the hot brew is at pH {h} and the cold brew at pH {c}. By pH alone they look about the same.
say.mid: After {v} mL the hot brew is at pH {h} and the cold brew at pH <em>{c}</em>. The cold brew climbs faster because it holds less acid.
say.end: The cold brew has been neutralised as far as pH 8. The hot brew is still on its way, or has only just arrived. The difference between the cups is in the reserve.
:::

Only three points on each line were measured (the start, pH 6 and pH 8); I joined them with straight lines. The cold brews were steeped for 7 hours at room temperature (21–25 °C, 70–77 °F), not in a fridge. The paper didn't bring the two cups to the same strength, and a weaker cold brew would hold less acid for that reason alone. {#own6}

**Another study measured the reverse.** In 2022 the Davis group steeped coffee at 4, 22 and 92 °C, diluted everything to 2% strength and chilled every sample to 4 °C before tasting. This time titratable acidity mostly didn't change with brewing temperature, but the hot brews had the lower pH in all nine pairings of three coffees and three roasts. Compared with brewing at 4 °C, the gap was about 0.1 for light and medium roasts and 0.2 to 0.3 for dark ones. To the tasters, the hot brews were more bitter, more sour and more rubbery, and the cold ones more floral.

Why don't they agree? The beans, ratios and times all differed. Strength may be part of it too: in drip coffee, the same university found that titratable acidity mainly follows strength, and the two cups in the 2018 study weren't matched. That is my own guess; I found no experiment that tested it.

Put together: “cold brew tastes gentler” has experimental support. “Cold brew has less acid” depends on how you measure and on whether the strengths were matched. Cold brew isn't acid-free either: in both studies its pH was within about 0.3 of hot coffee's.

### Safety: don't keep it too long, don't drink it too hot {#h.safe .sub3}

Cold brew is never heated, so bacteria can grow in it. Guidance from the state of Wisconsin tells food businesses to brew, store and serve it at or below 5 °C (41 °F) and to keep it no longer than seven days. A small German survey bought 23 cold brews from coffee shops, found raised bacterial counts in two, and advised drinking it the day it is made. At home, do the same: brew it in the fridge and finish it soon. {#cold}

At the other end of the scale, in 2016 the International Agency for Research on Cancer (IARC), part of the World Health Organization, classed **drinking beverages hotter than 65 °C (149 °F)** as “probably carcinogenic” (Group 2A, for cancer of the oesophagus). That is about heat, not coffee; the evidence on coffee itself was judged insufficient to classify it. The grade also describes how strong the evidence is, not how large the risk is. Letting the cup stand for a few minutes takes care of it. {#hot65}

Each of the two cold-brew studies used its own beans and recipe, and neither looked at whether cold brew is easier on the stomach. {.take}

## Are the six types of tea just degrees of oxidation? {#ch7}

::: strings
toc: The six types of tea
:::

Green, black and dark tea all come from one species of plant. What separates them is which step after picking does the deciding. The degree of oxidation explains some of the types, but not yellow tea or dark tea. {.law}

[[why-browning-tastes-good#ch1|A cut apple turns brown]], and so does a crushed tea leaf. Once the cells break, an enzyme called **polyphenol oxidase** meets the leaf's **polyphenols** (mostly a family of molecules called catechins) and the oxygen in the air, and turns them into new yellow and red-brown molecules. [[enzymes#step1|Enzymes]] are proteins, and high heat puts them out of action. What tea makers call **fixing**, or “kill-green”, is a quick blast of heat that does exactly that.

One research group made all six types from a single tea variety and tested the leaf at every step. For each type there was one step after which the leaf was already very close to the finished tea.

::: diagram dg-tea keys=dg.tea
cap: Figure 7. The deciding step for each of the six types. Times and temperatures are the ones used in that study; other makers and other varieties will differ. On the right is what does most of the changing.
aria: A list of six rows. Green tea: heat stops the enzymes. Yellow tea: damp heat after fixing. White tea: long withering. Oolong: repeated tossing. Black tea: full oxidation after crushing. Dark tea: a damp pile worked on by microbes and heat
green: Green
green2: fixed early: 4–5 min at 280 °C (536 °F)
yellow: Yellow
yellow2: fixed, then 10 h under wet cloth at 45 °C
white: White
white2: not fixed; withers slowly, up to 72 h
oolong: Oolong
oolong2: tossed to bruise the leaf, then fixed
black: Black
black2: crushed, then left to oxidise fully
dark: Dark (heicha)
dark2: green tea, wetted, piled up for 30 days
heat: enzymes stopped
damp: damp heat
enz: the leaf's enzymes
mic: microbes, damp heat
:::

A scale of “how oxidised” works fairly well for green, white, oolong and black tea, because in all of them it is the leaf's own enzymes that oxidise it, and the question is how far they are allowed to go. Figures such as “30% oxidised” are a rough guide at best; I found no agreed way of measuring them. The other two types aren't on that scale.

- **Yellow tea**: fixing has already stopped most of the enzymes. What follows is mainly the work of moisture and warmth. {#i1}
- **Dark tea**, such as ripened pu-erh, is fixed first, then wetted and piled up for weeks. A 2026 study tracked the microbes in piles of ripened pu-erh. *Aspergillus* led among the fungi at first, a heat-loving fungus grew in share later on, the bacteria changed over as well, and the authors call microorganisms the core drivers of its quality. [[how-soy-sauce-gets-its-flavor|The koji used for soy sauce]] is an *Aspergillus* mould too. {#i2}

**But don't put every dark tea down to microbes.** Traditionally made Liupao tea sits in its pile for only about half a day, and one study found that bacteria had little to do with the changes in it; the authors credit mainly damp and heat. (They surveyed bacteria only, not fungi.) How long the pile stands, and how it is built, decides which force does more.

The names are a trap as well. What English calls black tea is “red tea” in Chinese, and the Chinese “black tea” is what English calls dark tea. And when people say tea is “fermented”, they usually mean oxidised by enzymes. Of the six types, only dark tea may be fermented by microbes.

China's national standard GB/T 30766-2014 sorts tea into these six types by how it is made, and in 2023 the international standard ISO 20715 did the same. (I haven't read the text of either: the first comes from reprints, the second from its summary.) The lines are drawn by people, and methods vary a good deal within a type, as Liupao shows. {.take}

## Why does tea taste bitter and dry, and how do you avoid it? {#ch8}

::: strings
toc: Bitter and astringent tea
:::

Astringency isn't a taste. It is the feeling of your mouth going dry and rough, because polyphenols in the tea grab the proteins that keep saliva slippery. Hotter water and longer steeping bring out more of them. {.law}

Sip a green tea that has steeped too long and your tongue feels sandpapered. Like [[why-spicy-is-not-a-taste|chilli heat]], this isn't a job for the taste buds. The proteins in saliva normally form a slick film. Polyphenols stick to them and pull them into clumps, the film stops sliding, tongue and cheek rub against each other, and the brain reports “dry”. People who make more saliva wash it away faster and feel it less.

::: diagram dg-saliva keys=dg.saliva
cap: Figure 8. Where the dryness comes from. Left: saliva proteins form a slippery layer. Right: polyphenols bind them into clumps and the two surfaces rub. A sketch, not to scale.
aria: On the left, three parallel blue wavy lines run between two pink surfaces. On the right the blue lines have shrunk into three clumps stuck to red dots, leaving gaps between the surfaces
a: Normally
b: After strong tea
a2: slippery
b2: dry and rough
prot: proteins in saliva
poly: tea polyphenols
:::

**Bitterness** is a true taste, and in tea it comes mainly from catechins and caffeine. The savoury taste called **umami** comes from amino acids such as theanine. They respond differently to temperature. One study steeped Longjing (Dragon Well) green tea for 4 minutes at 70, 80, 90 and 100 °C (158, 176, 194 and 212 °F) and had nine trained tasters score it out of 10.

- In the standard grade, from 70 to 100 °C, bitterness rose from 3.1 to 5.2 and astringency from 2.1 to 4.1. {#i1}
- In the premium grade, the savoury mellowness fell from 8.1 to 5.6. {#i2}
- Of the temperatures they tried, 70 °C scored best. {#i3}

That is one green tea, and it doesn't carry over to black. For a less bitter, less drying cup you have three options: cooler water, less time, or less leaf. The first two are chapter 2's fast and slow; the third is chapter 1's strength.

**Does pouring away the first steep remove the caffeine?** Someone has measured caffeine in brewed tea: 2 g of leaf in 200 mL of water, for 2, 5 and 10 minutes. The curves below are drawn through those points.

::: lab ch8-model
model.title: Caffeine, steep after steep
model.how: Choose a tea and a water temperature, then the length of the first steep and of each one after it. Dots are measured averages, and the bars through them are standard errors. Nobody measured anything before 2 minutes, so that stretch is a dashed violet line.
leaf.l: Tea
leaf.black: Black
leaf.green: Green
temp.l: Water
temp.80: 80 °C (176 °F)
temp.100: 100 °C (212 °F)
ctl.a: First steep
ctl.b: Each later steep
read.a1: Caffeine in the first steep
read.a2: In the second
read.a3: In the third
read.l: Not out after three steeps
cv.aria: A curve of milligrams of caffeine against minutes of steeping, with three measured points and their error bars, and a gold line where the first steep ends
cv.x: minutes
cv.y: caffeine, mg
cv.fit: fitted curve
cv.back: before 2 min: inferred
cv.data: measured
say.rinse: A first steep of {t} is shorter than anything that was measured, so this is an estimate: it takes about <em>{p}%</em> of the caffeine that would come out and leaves the rest for later steeps.
say.short: A first steep of {t} takes <em>{p}%</em>. The second still brings {b} mg.
say.long: A first steep of {t} has already taken <em>{p}%</em>. The later ones bring much less.
:::

Start with the measurements. Black tea at 80 °C gave 14 mg after 2 minutes and 28 mg after 10. So even pouring away a full 2-minute steep removes only about half of what would come out. Nobody in that study measured 30 seconds. Run the curve backwards and it suggests about {=ch8.rinse}% for this brew; for green tea or water at 100 °C the estimates run from {=ch8.rlow}% to {=ch8.rhigh}%. That is only a rough guide, but none of the curves supports the idea that a quick rinse removes the caffeine.

The curve rests on three measured points, and everything before 2 minutes is inferred from them. I also assumed that every steep works at the same pace. The percentages are shares of what the curve says would come out in the end, not of all the caffeine in the leaf. The bars are standard errors of an average over many teas (41 black and 12 green, loose and in bags); a single tea can easily be a third to a half or more above or below it. Loose leaf and tea bags differ a good deal: in the same study, green tea steeped for 5 minutes gave 28 mg from bags and 17 mg from loose leaf. {#own8}

**What about milk?** The abstract of a review on milk coffee says that milk proteins bind polyphenols and affect astringency, which fits Figure 8. I found no experiment that measured how much less drying a cup of tea with milk is.

The mechanism is mostly clear, but no formula turns a polyphenol count into how dry a tea will feel to you. The amount of saliva you make and the other flavours in the cup both change it. {.take}

## How much caffeine is in a cup, and how long does it stay? {#ch9}

::: strings
toc: Caffeine: how much, how long
:::

One cup of coffee can hold more than twice the caffeine of another, and one person can take several times as long as another to clear half of it. What leaves your friend unbothered says little about you. {.law}

::: diagram dg-caf keys=dg.caf
cap: Figure 9. Caffeine in 12 fluid ounces (355 mL), in milligrams, to scale. Figures from a US Food and Drug Administration (FDA) page dated August 2024.
aria: Five rows: coffee 113 to 247 mg, energy drinks 41 to 246, caffeinated soft drinks 23 to 83, black tea 71 and green tea 37
coffee: Coffee
energy: Energy drinks
soft: Caffeinated soft drinks
black: Black tea
green: Green tea
x: mg
:::

Even one shop isn't consistent. In 2003 researchers bought the same coffee from the same outlet six days running and measured anywhere from 259 to 564 mg a serving (abstract only). The type of tea tells you little: a 2008 study found 14 to 61 mg a serving across white, green and black teas with no trend by type, though longer steeping gave more (abstract only). And “decaf” doesn't mean zero.

### Reference figures from public agencies {#h.limits .sub3}

These are what public agencies say about people in general. They are not advice for you in particular. If you are pregnant, have a heart condition or anxiety, or take medicines, ask a doctor.

{.ex}
- **Adults**: the European Food Safety Authority (EFSA, 2015) found that up to 200 mg at one time and up to 400 mg over a day raise no safety concerns for healthy adults. The FDA (2024) also cites 400 mg a day, and adds that people vary widely. {#l1}
- **Pregnancy and breastfeeding**: EFSA's figure is up to 200 mg a day from all sources. For pregnancy, the UK's National Health Service (NHS, page reviewed June 2026) also says no more than 200 mg a day. The World Health Organization (WHO, page updated August 2023) recommends that pregnant women who take more than 300 mg a day cut down. The FDA suggests talking to your own health care provider. {#l2}
- **Children and teenagers**: EFSA uses 3 mg per kilogram of body weight a day (about 1.4 mg per pound) as a reference, a figure carried over from adults. The NHS (page reviewed in 2022) says tea and coffee are not suitable for babies or young children. The FDA says medical experts advise against energy drinks for them, and that children under two should avoid caffeinated drinks. {#l3}
- **Pure caffeine powder and concentrated liquid are dangerous.** The FDA says that about 1,200 mg taken quickly can bring on toxic effects such as seizures, and that less than half a teaspoon of pure caffeine holds that much. If someone has taken too much and has a seizure, confusion, trouble breathing or an irregular heartbeat, call the emergency number (911 in the US, 999 in the UK, 112 in the EU, 120 in mainland China), and do not make them vomit. {#l4}

### How long it stays: the half-life {#h.half .sub3}

After a drink, caffeine in the blood peaks within half an hour to two hours, then falls in proportion to how much is left. The time it takes to drop by half is its [[body-in-balance#ch2|half-life]]. EFSA puts the average for healthy adults at about 4 hours, with a range of 2 to 8. It is cleared mainly by a liver enzyme called CYP1A2, from the same family as [[how-drugs-work#ch6|the enzymes that clear many medicines]], so other things can change the pace:

- Smoking speeds it up: a review quotes about 6 hours for non-smokers and 3.5 for smokers. Birth control pills containing oestrogen slow it down: the same review says they cut clearance by about 55%, which works out at roughly double the half-life. Some medicines slow it down too. {#i1}
- Pregnancy makes it much longer. In a 1981 study the average was 3.4 hours in adults who weren't pregnant and 8.3 in pregnant women, with a range from 3 to 16 (abstract only). {#i2}

::: lab ch9-model
model.title: Different half-lives, different evenings
model.how: The vertical axis isn't milligrams. It is “one cup's worth”. Start by moving only the half-life, and see how far apart people drinking the same cups can be. The chart is for seeing what a half-life does. It can't tell you how much to drink or when, and the amount left in your body doesn't tell you how you will sleep.
ctl.h: Half-life
ctl.n: Number of cups
ctl.f: First cup at
ctl.g: Time between cups
read.b: Still there at 11 p.m.
read.m: Still there at 7 a.m.
read.p: Highest point of the day
cv.aria: A curve of caffeine in the body, counted in cups, against the time of day. It rises after each cup and then falls slowly, with a vertical line at 11 p.m.
cv.x: time of day (24 h)
cv.y: in cups
cv.now: your half-life
cv.ref: 4 hours
say.fast: A half-life of {h} hours is on the quick side. At 11 p.m., <em>{b}%</em> of one cup is still there.
say.mid: A half-life of {h} hours is close to the adult average. At 11 p.m., <em>{b}%</em> of one cup is still there.
say.slow: A half-life of {h} hours is on the slow side. After the same cups, <em>{b}%</em> of one cup is still there at 11 p.m.
say.long: A half-life of {h} hours is beyond EFSA's range for healthy adults; it has been measured in pregnant women. At 11 p.m., <em>{b}%</em> of one cup is still there.
:::

Take one cup at 8 a.m. and one at 2 p.m. At 11 p.m. a person with a 2-hour half-life has {=ch9.h2}% of one cup left, a person with 4 hours has {=ch9.h4}%, and a person with 8 hours has {=ch9.h8}%. **The same two cups, more than ten times apart.**

The chart assumes that the level peaks about 50 minutes after a cup, which is my setting, and that every cup is the same size. It leaves out how strongly caffeine acts on the brain and the fact that people get used to it.

**How late is too late for sleep?** Studies don't agree yet. EFSA says that 100 mg close to bedtime may already affect sleep in some adults. A 2023 analysis of 24 studies worked out that a 107 mg coffee has to be finished at least 8.8 hours before bed if it isn't to shorten sleep. A 2025 trial in 23 men found no clear effect from 100 mg taken 4 hours before bed, while 400 mg could do harm within 12 hours of it. (Abstracts only for both.) The second one adds that people don't always notice that they slept worse. [[what-sleep-does|The essay on sleep]] explains what deep sleep and REM sleep each do.

This chapter covers amounts and timing only. What coffee and tea do for health over the long run is a separate question, and this essay draws no conclusion about it. {.take}

## What is still unsettled? {#ch10}

::: strings
toc: Open questions
:::

Many different molecules are dissolved in a cup of coffee, and we usually describe them with two numbers. Most of what isn't understood lies between those numbers and the taste. {.law}

{.ex}
- **Do the same two numbers mean the same taste?** Not necessarily. The espresso paper gives an example: two shots with a 22% yield, one ground fine and one coarse, can't have the same make-up. Strength and yield are useful, but they treat every molecule as if it were the same. {#f1}
- **Where does coffee's sweetness come from?** Simple sugars are below the level we can taste. Whether sweetness appears because bitterness and sourness step back, or because some aromas seem sweet, hasn't been separated. {#f2}
- **Which acids do we taste?** A 2023 study tested five acids in light-roast coffee. Only citric acid was clearly present above the level that people can detect, with phosphoric acid right at the edge, and when the acids were added to coffee in realistic amounts, coffee experts couldn't identify a single one. “Malic” or “citric” on a tasting card may describe an overall impression. {#f3}
- **What does cold brewing really change?** The two studies in chapter 6 disagree about acid. Settling it will take the same beans, the same strength and the same serving temperature, repeated. {#f4}
- **How do you make every espresso the same?** Grinding creates static electricity, which makes the dust clump. A 2024 study found that a little water on the beans before grinding (under 0.05 mL per gram) stopped the clumping and made espresso from darker roasts at least 15% stronger (abstract only). Whether it also makes the shots more even needs more experiments. {#f5}
- **In a pile of dark tea, how much is microbes, how much enzymes and how much damp heat?** Work on ripened pu-erh stresses the microbes, and work on traditional Liupao stresses the damp heat. The two are made differently to begin with. {#f6}

These are disagreements among the papers I found, not a map of the whole field. The Davis tasting studies had funding from the coffee industry, and their results deserve repeating in other laboratories. {.take}

## My cup tastes bad. What should I change first? {#ch11}

::: strings
toc: What to change first
:::

Fix the strength first, then the sourness or bitterness. Strength comes from the ratio; sour and bitter come from grind and time. Change one thing at a time. {.law}

Begin from a fixed recipe. For drip or a French press, take 20 g of coffee and 300 g of water that has boiled and stood for a moment. Use a scale every time, not a spoon, or you won't know what you changed.

::: diagram dg-tree keys=dg.tree
cap: Figure 10. Ask from the top down. Settle one question before going on to the next.
aria: Four questions in order: is the strength right, is it too sour, is it too bitter, is it both. The last step says to change one thing at a time
q1: Too strong or too weak?
a1: weak: more coffee; strong: less coffee
q2: Strength is right, but too sour?
a2: too little came out: grind finer or wait
q3: Strength is right, but too bitter?
a3: too much came out: coarser or shorter
q4: Sour and bitter at once?
a4: add water; if espresso, check the flow
end: One change at a time, and write it down
:::

Why this order? Because, as chapter 4 showed, a stronger cup is both more sour and more bitter. Only once the strength is right does the sourness or bitterness that remains tell you whether too little or too much came out.

{.ex}
- **Pour-over:** start with the grind. Finer coffee also slows the water, so the brew takes longer, and both effects push the same way. {#m1}
- **French press:** after 4 minutes, coarse coffee still has plenty inside. Stirring, a finer grind or a few more minutes will all help. By about 20 minutes the yield has settled near 21%; to change the taste after that, change the ratio or the beans. {#m2}
- **Espresso:** grinding finer has a limit. Past it, shots turn sour, bitter and erratic. Go back one step coarser. {#m3}
- **Cold brew:** steep it in the fridge. By the data in chapter 2, a medium roast needs ten hours or so to get close to its end point, and a coarser grind needs longer. Finish it soon. {#m4}
- **Green tea too bitter or drying:** let the water cool to 70–80 °C (160–175 °F), then shorten the steep, then use less leaf. {#m5}
- **Black tea too weak:** add leaf first, and only then think about steeping longer. More time brings more dryness with it. {#m6}

**Try three cases.** Think first, then read the answer. {#try}

{.ex}
- You open a new bag of light-roast beans and brew as usual. The strength is right, but the cup is sharply sour.<br>→ Grind one step finer, or steep a minute longer, so that more comes out. If it is still sour, that may simply be the coffee: in the 2022 study in chapter 6, at the same strength, light roasts had 50 to 60% more titratable acid than dark ones. Then different beans will help more than a different method. {#t1}
- You want more flavour, so you use half as much coffee again, and the cup is sour and bitter.<br>→ It is too strong, and both tastes got louder. Test it by adding a little hot water. If that makes it better, use less coffee next time. {#t2}
- Your friend has a coffee at 4 p.m. and sleeps soundly. You order the same one at the same shop and lie awake.<br>→ Nothing odd about that. As chapter 9 showed, half-lives in healthy adults run from 2 to 8 hours, and one shop's coffee can double from day to day. Go by how you react, not by your friend. {#t3}

One last habit. Write four things on the bag: coffee, water, grinder setting and time. Then add one word: sour or bitter. After three cups you'll know which way to go with the next.

These directions come from experiments on drip and steeped coffee. New beans, new water or a new grinder means finding the starting point again. In the end, what tastes good to you is what counts. Even dedicated studies haven't found a cup that everyone likes. {.take}

In one sentence: strength is set by the ratio of coffee to water, and sour or bitter by how much the beans gave up; get the first right, then the second. {#sum .sum}

::: footer
**Sources.** Yield and strength: Liang, Chan and Ristenpart 2021 (Scientific Reports 11:6904); Liang's doctoral thesis (UC Davis, chapters 3 and 4: steeping rates, grind and stirring); Moroney et al. 2016 (two-stage extraction). Drip portions: Batali et al. 2020 (J. Sci. Food Agric., abstract) and the authors' article in issue 11 of the Specialty Coffee Association (SCA) magazine. Taste over steeping time: Liang et al. 2024 (Scientific Reports 14). Speed of aromas: Mestdagh et al. 2014 (abstract). Control chart: SCA magazine issue 13; Frost et al. 2020, Cotter et al. 2021 and Guinard et al. 2023 (all abstracts); Lockhart 1957 second-hand. Water temperature: Batali, Ristenpart and Guinard 2020 (Scientific Reports 10:16450). Grinding: Uman et al. 2016 (Scientific Reports 6:24483); static: Harper et al. 2024 (iScience, abstract). Espresso: Cameron et al. 2020 (Matter 2:631); Lee, Smith and Arshad 2023 (Physics of Fluids 35:054110); Kuhn et al. 2017 (abstract). Cold brew: Rao and Fuller 2018 (Scientific Reports 8:16030); Batali et al. 2022 (Foods 11:2440); sourness and titratable acidity: SCA magazine issue 15; Wisconsin Department of Agriculture, Trade and Consumer Protection cold brew fact sheet (2023); a German pilot study (PMC8071471). Acids in coffee: a 2023 sensory threshold study (PMC10074501). Very hot drinks: IARC press release 244 (2016). Tea: a 2023 study that made all six types (PMC10314197); GB/T 30766-2014 (from reprints); ISO 20715:2023 (summary page); microbes in ripened pu-erh, 2026 (PMC13564671); Liupao tea, 2024 (PMC11190490); a review of theaflavins (PMC12326144); a 2026 review of astringency (PMC13707796); Longjing and temperature, 2025 (PMC12181020); a 2026 review of milk tea (PMC12939469); a 2025 review of milk coffee (abstract); caffeine in brewed tea, 2025 (PMC12248710); Chin et al. 2008 (abstract). Caffeine: FDA page dated 28 August 2024; NHS pages on foods to avoid in pregnancy (reviewed 15 June 2026) and on drinks for young children (reviewed 5 October 2022); WHO eLENA page on caffeine in pregnancy (updated 9 August 2023); EFSA's 2015 explainer and meeting slides; McCusker et al. 2003 and Knutti et al. 1981 (abstracts); a review of caffeine metabolism (PMC12954933). Sleep: Gardiner et al. 2023 and 2025 (abstracts).

**Models.** Chapter 1: arithmetic by weight; drip is strength × weight of the drink ÷ weight of the coffee, and steeping also counts the liquid held in the grounds. Chapter 2: the starting level, end point and rate from the thesis, C = Cend − (Cend − Cstart)e^(−kt). Chapter 3: k = 12D/r² when stirred and the measured average when not, plus a rinsed rim of fixed depth and 50 µm dust. Chapter 6: straight lines between three measured points. Chapter 8: A(1 − e^(−kt)) fitted to three times by weighted least squares. Chapter 9: one compartment with first-order uptake and clearance. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions. Nothing here is medical advice.
:::
