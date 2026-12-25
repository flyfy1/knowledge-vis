---
lang: en
title: Why Don't Oil and Water Mix? Emulsions, Mayonnaise and Soap
desc: Oil and water don't repel each other; water holds on to water more tightly. What that explains about mayonnaise, soap, butter and oil spills, with labs.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.g: {v} g
u.c: {v} °C
u.s: {v} s
u.min: {v} min
u.h: {v} h
u.d: {v} days
u.um: {v} µm
u.ml: {v} ml
u.m2: {v} m²
u.j: {v} J
u.kj: {v} kJ/mol
u.umps: {v} µm/s
u.mmps: {v} mm/s
u.mm_: {v} mmol/l
u.load: {v} mg/m²
u.gl: {v} g/l
:::

# Why Don't Oil and Water Mix? {#hero}

::: strings
kicker: Food · Cooking · A hands-on essay
:::

Shake a jar of salad dressing and it comes apart in minutes.<br>So how does one egg yolk hold a whole bowl of oil? {.sub}

Oil and water don't repel each other. Their molecules attract, only weakly, while water molecules hold on to one another much more tightly. An oil molecule in water gets in the way of that. So the oil gathers together, and being lighter it ends up on top. **Mayonnaise doesn't cancel this rule. It breaks the oil into tiny drops and gives each one a skin that keeps it from joining its neighbours.** Soap works at the same kind of surface, and so do milk, butter and the chemicals sprayed on oil spills. This essay starts with a jar and ends with how to rescue a split sauce. {.lead}

You need no chemistry; each term is explained when it first appears. The essay was written by an AI. Its figures come from sources that I opened, and where I read only an abstract or a second-hand report, the page says so. The models are simplified, and settings I chose myself are marked as mine. {.note}

## Why does salad dressing separate after you shake it? {#ch1}

::: strings
toc: Why dressing separates
:::

Shaking doesn't dissolve oil; it only chops it into drops. The drops rise, bump into each other and merge. The bigger they get, the faster they rise. {.law}

Put three spoons of oil and one of vinegar in a jar, close it and shake. It turns cloudy and looks mixed. Hold it still against the light and you can watch the cloud clear from the bottom, while a layer of oil grows at the top.

What you made is an **emulsion**: drops of one liquid spread through another that it doesn't dissolve in. This one falls apart in three ways, often at the same time.

::: diagram dg-fate keys=dg.fate
cap: Figure 1. Three ways an emulsion comes apart. Drops float up, stick together in clusters, or merge into bigger ones. Only merging destroys drops; the other two just bring them close. Schematic, not to scale.
aria: Three panels. In the first, drops collect at the top; in the second, drops touch in clusters but stay separate; in the third, two drops join into one large drop
rise: They rise
rise2: lighter than water
clump: They cluster
clump2: still separate
merge: They merge
merge2: no way back
:::

**Rising** is a contest between lift and drag. Oil is lighter than water ([[density|0.92 against 1.00 g/cm³]]), so it is pushed up; the water's thickness holds it back. For a small ball the outcome is Stokes' law, which [[how-tap-water-reaches-you#ch2|the essay on tap water]] uses for mud sinking in a tank. Here it runs upwards. The point to remember is that speed goes with the **square** of the size: half the radius, a quarter of the speed.

::: lab ch1-model
model.title: Two jars, one with drops half the size
model.how: Drag the drop size and the time. The right-hand jar always has drops half as wide. Then switch to the thicker liquid and see how much longer the cloud lasts.
ctl.r: Drop radius (left jar)
ctl.t: Time since shaking
mu.l: Liquid around the drops
mu.1: Thin as water
mu.100: 100 times thicker
cv.aria: Two jars side by side; in each, a clear layer grows from the bottom as oil drops rise, and an oil layer collects at the top
cv.left: chosen size
cv.right: half the size
read.v: Rising speed (left)
read.t: Time to rise 10 cm (left)
read.t2: Time to rise 10 cm (right)
read.c: Cleared so far, left / right
say.early: After {t} hardly anything has cleared in the left jar. Drops of {r} need <em>{a}</em> to climb 10 cm in still liquid.
say.part: After {t} the left jar is {c} clear and the right one {d}. Same oil, but drops half as wide take <em>four times as long</em>.
say.half: After {t} the left jar has <em>cleared completely</em>; in the right one, with drops half as wide, {d} is clear.
say.done: After {t} <em>both jars have cleared</em>. Drops half as wide took four times as long: {b} against {a}.
:::

With drops {=ch1.bigUm} µm in radius, which makes them about as wide as a hair, the oil needs only {=ch1.bigMin} minutes to climb 10 cm. With drops of {=ch1.smallUm} µm it needs {=ch1.smallH} hours. (One µm, a micrometre, is a thousandth of a millimetre.) So smaller drops buy time, and so does a thicker liquid. In [[how-fluids-flow#ch1|another essay]] you can see what that thickness, or viscosity, is.

The jar model lets every drop rise alone, in still liquid, without merging. Real drops merge on the way up and grow, so a shaken dressing separates faster than this. The formula suits small drops only: at the right end of the slider (0.2 mm across) it is already about {=ch1.over} percent too fast, and past 0.3 mm the error becomes plain. The model also fails when drops are crowded: each one then has to push water out of its neighbours' way. The two thicknesses are my own choice, and real thick sauces flow more easily when stirred. {.take}

## So why don't oil and water mix in the first place? {#ch2}

::: strings
toc: Why oil and water don't mix
:::

It isn't that oil and water push each other away. Water sticks to water, and oil in the middle costs it something: near room temperature mostly freedom to turn, and in hot water or along a large surface mostly broken bonds. {.law}

You may have heard that water “hates” oil, or that oil “fears” water. The word **hydrophobic** does mean water-fearing. But put a drop of oil on clean water and it clings to the surface. The two attract through a weak force that acts between all molecules.

The answer lies with the water. Water is **polar**: one side of the molecule is slightly negative, the other slightly positive. That lets each molecule form up to four **hydrogen bonds** with its neighbours, a fairly strong attraction with a fixed direction ([[why-atoms-stick-together#ch7|the forces between molecules]]). Oil is a long chain of carbon and hydrogen, nearly without charge anywhere, so it can't join in. Sugar and alcohol can, which is why they dissolve. “Like dissolves like” is a fair rule of thumb, but it leaves open what the oil actually costs.

::: diagram dg-water keys=dg.water
cap: Figure 2. Two different costs. Around one small oil molecule, water can keep nearly all its bonds, but only by turning in fewer ways. Along a large oil surface, some bonds have nowhere to go. Schematic; real water keeps moving, and nothing here is a rigid cage.
aria: Left, a small gold molecule with water molecules around it, linked to one another by dashed lines. Right, a broad gold oil surface with water below it, where some of the dashed lines end in nothing
small: One small molecule
small1: bonds kept
small2: fewer ways to turn
big: A large surface
big1: some bonds lost
big2: costs energy
:::

**One small molecule: the cost is mostly entropy.** Entropy counts in how many ways things can be arranged. Next to a small oily molecule, water can still bond with other water, but only if it turns certain ways, so there are fewer arrangements. Take butane, the lighter fuel, kept liquid. To move one mole of it into water at about 25 °C costs about 25 kJ. The energy part is about −3 kJ, which would even favour mixing. The entropy part is about +28 kJ. [[which-way-reactions-go#ch10|Another essay]] shows how such a cost decides whether a mixture splits.

**A large surface, or hot water: the cost is mostly energy.** Water can't bend its bonds around a big flat surface, so some are simply missing. Measurements on hexane, another simple oil, show it: a new square metre of surface against water costs about {=ch2.flatG} mJ at 25 °C. Of this, energy makes up about {=ch2.flatH}, and entropy gives about {=ch2.flatS} back. (These come from a 2014 study that measured from 25 to 70 °C. The total is the interfacial tension; how fast it falls as the liquids warm gives the entropy part. Data from two other teams in the same year give 69 to 78 for energy and 18 to 27 back from entropy: the same pattern.)

::: diagram dg-cost keys=dg.cost
cap: Figure 3. The same question asked of one molecule and of a flat surface, both at 25 °C. Bars to the right are costs, bars to the left are gains. Each half is to scale; the two halves have different units, so compare the pattern and not the lengths.
aria: Bar chart in two halves. For one mole of butane: energy −3, entropy +28, total +25 kJ. For one square metre of hexane surface: energy +75, entropy −25, total +50 mJ
a: Liquid butane into water, kJ/mol
b: New hexane–water surface, mJ/m²
en: Energy
s: Entropy
sum: Total cost
:::

Where does one picture hand over to the other? Theory and computer simulations put it at a size of about one nanometre, a millionth of a millimetre. A drop in a sauce is thousands of times bigger, so for the drops in this essay it is the second picture that counts.

Temperature moves the balance as well. The next lab uses benzene, because its solubility has been measured so often that experts could publish a recommended table. (It is poisonous and belongs in a laboratory, not in a kitchen. Here it is only a well-measured stand-in for an oily molecule.)

::: lab ch2-model
model.title: Warm the water: does more oil dissolve?
model.how: Drag the temperature from left to right. The dots are measurements, the line is the model. Watch the solubility first fall a little and then rise, and watch the cost change from entropy to energy.
ctl.t: Water temperature
cv.aria: Two charts. The first shows the solubility of benzene in water against temperature, with a shallow minimum near 16 °C. The second shows the energy part and the entropy part of the cost, which cross near 63 °C
cv.x: °C
cv.y: g in 100 g of solution
cv.y2: cost, kJ/mol
cv.data: measured
cv.model: model
cv.ext: beyond the data
cv.h: energy
cv.s: entropy
read.g: Dissolved, in 100 g
read.dg: Total cost
read.dh: Energy part
read.ds: Entropy part
say.cold: At {t} °C the energy part is slightly <em>negative</em>: on its own it would favour mixing. The whole cost is entropy. Warming the water a little would make benzene dissolve less.
say.cool: At {t} °C <em>entropy makes up {p}</em> of the cost. Even so, warming the water now lets more dissolve.
say.hot: At {t} °C the two have changed places: <em>energy makes up {p}</em> of the cost.
say.ext: At {t} °C energy makes up <em>{p}</em> of the cost. The measurements in the table stop at 70 °C, so this is the model's extrapolation. (Benzene boils at 80 °C, so hotter than that it would take a pressure vessel.)
:::

Two things are worth seeing. First, a little does dissolve: “doesn't mix” means “hardly mixes”. Second, there is a temperature at which it dissolves least, here near {=ch2.min} °C. That is unlike most solids, which [[dissolution-saturation#step1|dissolve better the hotter the water]]. The two parts of the cost are equal at about {=ch2.cross} °C for benzene; for other oily molecules the figures differ. The energy part at 25 °C is small and can have either sign: about {=ch2.h25} kJ/mol for benzene, −3 for butane.

**What is settled, and what isn't.** The entropy loss itself is measured. What the water around a small molecule looks like is still argued over. An old picture has water freezing into tiny “icebergs” around the oil. Taken literally, as a rigid shell, it is out of date: water near oily molecules keeps moving and in one simulation study turns less than twice as slowly as elsewhere. But a 2017 experiment reported stronger, more ice-like bonds next to methane and similar molecules, while a 2015 simulation found the water next to propanol much like water elsewhere, if anything very slightly less ordered. Chapter 10 comes back to this. {#debate}

**What about density?** It decides who ends up on top, not whether they mix. Alcohol is lighter than water too, and the two mix completely.

The lab's curve uses three published numbers (the temperature of the minimum, the solubility there and a heat capacity), and I did not fit it to the dots. It runs 3 to 5 percent below most of them, and 7 percent at 70 °C. The first dot, at 0 °C, lies below the curve. The experts call that value tentative, and it is for supercooled benzene, which normally freezes at 5.5 °C. Benzene is a small molecule and slightly friendlier to water than butane. A molecule of cooking oil is about ten times as heavy and dissolves far less, and I don't have a table like this one for it. {.take}

## What does it take to break oil into tiny drops? {#ch3}

::: strings
toc: Making the drops
:::

Breaking oil up creates surface, and surface costs energy. Each time the drops become half as wide, the total surface doubles. {.law}

Oil pulls itself into round drops because a ball has the least surface for its volume. The cost of one square metre of new surface is called the **interfacial tension**. For sunflower oil that has been cleaned of impurities it is about 28 millijoules per square metre. (It is the same thing as the [[frozen-bubble#step1|surface tension]] of a soap film, but between two liquids.) Shop-bought oil starts lower or drops with time, because it contains traces of substances that settle at the surface.

::: diagram dg-split keys=dg.split
cap: Figure 4. The same oil in 1, 8 and 64 drops. Each step halves the width and doubles the total surface. The drops are drawn to scale.
aria: Three panels: one large circle; eight circles half as wide; sixty-four circles a quarter as wide
n1: 1 drop
n8: 8 drops
n64: 64 drops
s1: surface 1
s2: surface 2
s4: surface 4
:::

Take 100 ml of oil. As one ball it has a surface of about {=ch3.ball} cm², a sixth of a sheet of A4 paper. As drops of 3 µm radius it has {=ch3.area} m², about half a tennis court for singles, shared among nearly 900 billion drops. That size is realistic: a 2026 study of mayonnaises found average radii of 2.7 to 3.2 µm.

And the energy? {=ch3.area} m² times 28 mJ is only {=ch3.j} joules, about what it takes to lift an apple of 100 g by three metres. So why does your arm get tired? Because whisking mostly stirs and warms the liquid; only a little of the work ends up as new surface. Small drops are also stiff. The pressure inside a drop is higher than outside, by twice the tension divided by the radius. At 3 µm that is {=ch3.lap} kPa, almost a fifth of atmospheric pressure, and the whisk has to beat it to squash the drop and tear it in two.

::: lab ch3-model
model.title: How much surface, and can the yolk cover it?
model.how: Drag the drop radius to the left. The surface shoots up, and with it the amount of yolk protein needed to coat it. Then use less yolk, until there is no longer enough.
ctl.o: Oil
ctl.r: Drop radius
ctl.y: Egg yolks
ctl.l: Protein per m² of surface
cv.aria: Chart with logarithmic axes: total surface against drop radius, a straight falling line; a dashed level line marks the surface the yolk can cover
cv.x: drop radius (µm)
cv.y: surface (m²)
cv.area: surface of the oil
cv.have: what the yolk can cover
read.a: Total surface
read.e: Energy in the surface
read.n: Protein needed / available
read.r: Smallest drops it can cover
say.ok: Enough. The drops have <em>{a}</em> of surface and need {n} of protein; this much yolk offers {h}, or {x} times that.
say.tight: Only just enough: {n} needed, {h} on offer.
say.short: Not enough. Coating <em>{a}</em> takes {n}, and there is only {h}. Drops this small would merge until they reach a radius of about {r}.
:::

This balance has been tested. Emulsion researchers describe two situations. With **plenty** of emulsifier (a substance that coats the drops; the next chapter is about them), how hard you beat sets the drop size. With **too little**, the drops keep merging until the emulsifier that is there can cover what is left, and beating harder doesn't help. For milk proteins in salty water and some other emulsifiers, a simple balance like the one in the lab describes the second case well.

There is also a quieter way to lose small drops. Because of the extra pressure, oil dissolves a little better from a small drop than from a large one, so molecules drift from small to large and the big ones grow. This is **Ostwald ripening**. It needs an oil that dissolves at least slightly in water, such as flavour oils. Cooking oil barely does, so in a sauce merging matters far more.

The lab assumes that all drops have one size, though a real sauce holds a wide range. It also assumes that half of the yolk's protein reaches the drops; that half is my guess. The protein per square metre is for you to set: gum arabic was measured at 4.6 mg/m². For yolk I found no figure in a source I could open, so the starting value of 2 is my own choice. {.take}

## What in egg yolk makes mayonnaise possible? {#ch4}

::: strings
toc: What the yolk does
:::

An emulsifier has one part that fits oil and one part that fits water, so it settles at the border. There it makes new surface cheaper and, more importantly, keeps the drops from merging. {.law}

Beat oil into vinegar and it separates within minutes. Beat it into vinegar with a yolk and it stays mixed for much longer. The oil is the same and so is the water. What has changed is the thin film between them.

::: diagram dg-yolk keys=dg.yolk
cap: Figure 5. The border of an oil drop in mayonnaise. Lecithin puts its two tails in the oil and its head in the water; proteins unfold and lie along the border; fat-carrying particles from the yolk arrive and spread out. Schematic, not to scale.
aria: A curved border with oil below and water above. On it sit small molecules with a round head and two tails, and a coiled protein chain. A round particle approaches from the water
water: water
oil: oil drop
lec: lecithin
prot: protein
ldl: yolk particle
:::

Yolk is a mixture of emulsifiers:

{.ex}
- **Lecithin**, a group of fat-like molecules (phospholipids) with a water-friendly head and two oily tails. It is the one everybody names, but it isn't alone. {#y1}
- **Proteins.** A protein is a folded chain with oily parts tucked inside ([[why-atoms-stick-together#ch9|why proteins fold]]). At a drop it can open up, lay its oily parts on the oil and tangle with its neighbours into a stretchy skin. {#y2}
- **Lipoproteins**, tiny particles in which proteins and lecithin are already wrapped around fat. The low-density kind (LDL) is often named as the most important emulsifier in yolk. Researchers at Lund University note that this isn't agreed: the high-density kind may matter a lot too. (I read their abstract only.) {#y3}

What does the film do? It lowers the tension: in one experiment whey protein took clean sunflower oil from 28 down to 15 mJ/m². That makes drops easier to tear. But nothing here brings the cost to zero, so an emulsion like this is still on its way to separating; it is only very slow. The more important job is to keep drops apart when they collide. Charged films repel each other, and a thick, tangled one acts like a bumper.

**Why salt, vinegar and heat matter.** All three change the proteins: how charged they are and how folded. A little salt and acid belongs in mayonnaise anyway. Strong heat makes yolk proteins set, which is how a warm sauce such as hollandaise turns to scrambled egg. The temperatures are in [[why-cooking-times-vary#ch3|the essay on cooking times]].

**And mustard?** Cooks add it because it helps a dressing hold. Its fine particles and its slippery plant gums are the likely reason, but I found no measurement to put here.

Figure 5 is tidier than real life. Which yolk molecule sits where depends on acid, salt, temperature and how the yolk was treated, and several of them compete for the same place. {.take}

## How much oil can one egg yolk hold? {#ch5}

::: strings
toc: How much oil fits
:::

More than you would think. For one yolk and a bowl of oil, it's the water between the drops that gets scarce first, not the yolk. {.law}

Here is a rough sum. One large yolk weighs about 17 g and contains {=ch5.prot} g of protein. If half of that goes to the drops at 2 mg per square metre, it can coat {=ch5.cov} m², which is enough for about {=ch5.oil} ml of oil in drops of 3 µm radius. A bowl of mayonnaise needs much less.

But the drops also need water around them. A yolk holds only about {=ch5.water} g. So the question becomes: how closely can balls be packed?

Pour marbles into a box and they fill between 55 and 64 percent of it, depending on whether you drop them in loosely or shake them down. That is a finding about equal hard balls in general. Stacked as neatly as oranges on a market stall, they reach 74 percent, and no arrangement of equal balls does better. For each spoon of water that is {=ch5.r64} spoons of oil at 64 percent and {=ch5.r74} at 74.

Mayonnaise is traditionally 70 to 80 percent oil. In the United States it must contain at least 65 percent vegetable oil by weight to be sold under that name. So it lies at the edge of what balls allow, or past it.

::: lab ch5-model
model.title: Pour in oil until the drops touch
model.how: Leave the watery part alone and add oil. Follow the marker along the scale from “room to move” to “pressed flat”. Then add two spoons of water and see it jump back.
ctl.o: Oil
ctl.w: Watery part (vinegar, water, the yolk's water)
cv.aria: Above, a drawing of oil drops in water, closer together as oil is added and flattened against each other at the end. Below, a scale of the oil's share of the volume with marks at 55, 64 and 74 percent
cv.scale: oil, share of volume
cv.loose: loose
cv.rand: shaken
cv.best: stacked
read.phi: Oil by volume
read.wt: Oil by weight
read.ratio: Oil per part of water
read.thick: Thickness, water = 1
soft: like a soft solid
say.free: At {p} the drops have room and slide past each other. This is a pouring sauce.
say.crowd: At {p} the drops are crowded, and every stir makes them bump. The sauce is <em>thickening quickly</em>.
say.jam: At {p} equal hard balls could only fit if they were <em>stacked neatly</em>. Real drops come in many sizes and can dent, so the sauce holds, and it now keeps its shape.
say.press: At {p} equal balls could <em>no longer fit at all</em>. Small drops must fill the gaps between big ones, and drops press each other flat. Any more oil risks a split; a spoon of water makes room.
:::

This explains something odd: mayonnaise is stiff although both oil and vinegar pour easily. Its drops are jammed, like people in a full lift. Nobody can move until somebody gives way. When you push with a spoon, they give way and it flows.

It also explains a tip that cooks know well. **If mayonnaise gets too thick, add a teaspoon of water, not more yolk.**

The packing numbers are for equal hard balls. Oil drops vary in size and can be squeezed, so mayonnaise can pass 74 percent, and the lab can't tell you where yours will break. The thickness is a published formula for crowded drops, with 64 percent put in by me as the limit; near that limit it only shows the trend. The picture is flat and drops are not, so its spacing is schematic. {.take}

## Why does mayonnaise split, and how do you fix it? {#ch6}

::: strings
toc: Why it splits, how to fix it
:::

Mayonnaise splits when oil arrives faster than it can be broken up and coated, or when there is too little water left between the drops. The oil isn't spoiled; you can beat it in again. {.law}

The first spoonfuls are the hardest. At the start there is a little yolk and vinegar, and whatever oil you add must be torn into fine drops at once. Add it drop by drop and each one is caught by the whisk. Pour in a stream and big blobs meet each other before they meet the whisk; they merge, and soon you are stirring yolk into oil. Later, when the bowl is full of fine drops, a thin stream is fine: the crowd itself helps to tear new oil apart.

::: diagram dg-type keys=dg.type
cap: Figure 6. Left, what you want: oil drops in water. Right, the other way round: water drops in oil. Butter is made by crossing that line on purpose. Schematic.
aria: Two bowls. In the left one, gold drops close together in blue water; in the right one, a few blue drops in gold oil
ow: Oil in water
ow1: mayonnaise, milk
wo: Water in oil
wo1: butter
:::

Which liquid ends up on the outside? A rule of thumb called **Bancroft's rule** says: the one in which the emulsifier dissolves better. Yolk's emulsifiers come already spread through the yolk's water, so by this rule water should end up outside. And it does, even when mayonnaise is four-fifths oil. The rule has exceptions.

The other danger comes later, when there is a lot of oil and too little water. By the sum in chapter 5, one yolk could coat about {=ch5.oil} ml of oil, but it brings only about {=ch5.water} g of water. As the water runs short, the drops press together, the films between them get thinner, and merging gets easier. So when the sauce turns very stiff, add a teaspoon of water before you add more oil.

**How to rescue it.** This is kitchen experience from cookbooks and food sites, not a laboratory result, but it fits everything above:

{.ex}
- Take a clean bowl. Put in a teaspoon of water or mustard, or a fresh yolk (pasteurised, see below). {#f1}
- Beat in the split sauce a teaspoon at a time, as if it were the oil. {#f2}
- When it is thick again, the rest can go in faster. If it is very stiff, add a teaspoon of water. {#f3}

This works because you start again with water on the outside and little oil. Adding more oil to the split bowl does the opposite.

**The raw egg.** Homemade mayonnaise is usually made with raw yolk, and official advice differs from place to place:

{.ex}
- **United States.** The Food and Drug Administration (FDA), in advice for pregnant women (page dated 27 September 2018), says: “Some raw eggs can be contaminated with harmful bacteria.” It lists homemade mayonnaise among the foods to avoid when it may contain raw egg, and advises buying pasteurised eggs. It notes that commercial mayonnaise is made with pasteurised eggs. The FDA's general page on eggs (5 March 2024) says that children, older adults, pregnant women and people with weakened immune systems are at greater risk of severe illness. For dishes served with raw or undercooked egg, it recommends shell eggs treated to destroy Salmonella, or pasteurised egg products. {#e1}
- **United Kingdom.** Two official pages, both updated on 20 August 2026. The advice to caterers says that young children, pregnant people, older adults and people with an underlying health condition can eat raw or lightly cooked hen eggs if these carry the British Lion mark or come from the Laid in Britain scheme. It adds that no egg can be guaranteed free from Salmonella, and that those severely immunocompromised need medical advice. The Food Standards Agency’s page on Salmonella tells the same groups to make sure that any eggs are thoroughly cooked when they eat out. {#e2}
- **Queensland, Australia.** The state government (page updated 28 October 2026) says to use raw eggs only in dishes that are thoroughly cooked. It names those at greater risk of severe illness: adults over 60, pregnant women, children under 5 and people with weakened immune systems. When catering for them, or for large groups, it says to avoid serving raw egg and recommends pasteurised egg. For foods that do contain raw egg, it says to keep them in the fridge until serving, to throw them away after more than four hours out of it, and to throw away what is left after one day. {#e3}
- **China.** I found no page by a national agency about homemade mayonnaise. A notice from the market regulator of the city of Zhongshan (27 March 2025) says that eggs eaten without thorough heating can very easily cause Salmonella infection, and tells people not to eat raw eggs. It warns that children, older people and people with weak immunity can become severely ill, even dangerously so. It mentions neither pregnancy nor mayonnaise. {#e4}

If you live elsewhere, look up your own food agency. The more cautious way to try this chapter is with pasteurised yolk, which works on the same principle. **To watch the science without any egg**, shake oil and vinegar in one jar, and oil, vinegar and a teaspoon of mustard in another. Put them side by side and time them.

Sources agree on oil added too fast as the usual cause; they also mention ingredients that are too cold or too warm, and I found no careful test of that. Splitting isn't always a neat flip to water in oil. Often it is simply merging. {.take}

## How does soap work on grease? {#ch7}

::: strings
toc: How soap works
:::

A soap molecule has a long oily tail and a charged head. The tails go into the grease and the heads stay in the water, so the grease comes off as small drops that rinse away. {.law}

Run water over a buttery plate and it beads up and slides off. Add a drop of washing-up liquid and the butter lets go. As chapter 2 would put it: the water isn't pushed away by the butter, it just prefers its own company. Soap offers a border that suits both sides.

Soap is made from fat. Boil fat with a strong alkali and you get salts of its fatty acids: a chain of a dozen or more carbon atoms with a charged end. (Making it involves caustic chemicals and is not a kitchen experiment.) Detergents, as in washing-up liquid, are built the same way with a different head. Both are called **surfactants**, short for surface-active agents.

::: diagram dg-wash keys=dg.wash
cap: Figure 7. How grease leaves a plate. Soap settles on the grease and creeps under its edge; the film draws up into a drop; a push from water or a sponge lifts it off, coated and unable to stick back. Schematic, not to scale.
aria: Three panels: a flat film of grease on a plate with soap molecules on it; the film drawn up into a rounded drop; the drop floating away, ringed with soap molecules
a: Soap settles
b: Grease rounds up
c: Drop floats off
head: head: water
tail: tail: grease
:::

And without grease? Then the tails have nowhere good to go. A few soap molecules float about singly. Once there are enough, they gather in balls with the tails inside and the heads outside. Such a ball is a **micelle**. The reason is the one from chapter 2: together, the tails disturb less water.

::: lab ch7-model
model.title: Add detergent: single molecules, then clusters
model.how: Drag the amount of detergent up. At first every molecule is single. Then the blue line goes flat, and everything you add goes into clusters. Now set the cluster size to 2 and see the sharp corner disappear.
ctl.c: Detergent in the water
n.l: Molecules per cluster
n.2: 2
n.10: 10
n.60: 60
cv.aria: Line chart: total detergent across, single molecules and clustered molecules upwards. With clusters of 60 the single molecules level off sharply near 8 millimoles per litre
cv.x: detergent added (mmol/l)
cv.y: mmol/l
cv.single: single
cv.inn: in clusters
read.s: Single molecules
read.i: In clusters
read.p: Share in clusters
read.g: Weight per litre
say.below: Below the threshold: <em>almost every molecule is on its own</em>.
say.near: Right at the turning point: {p} are in clusters, and from here on nearly everything you add joins them.
say.above: Above the threshold: <em>{p} are in clusters</em>. Adding more hardly changes the number of single ones, {s} mmol/l.
say.mid: With 10 molecules per cluster the corner is <em>rounded</em>: {p} are in clusters, and the number of single ones is still creeping up, now {s} mmol/l.
say.soft: With only {n} molecules per cluster there is <em>no sharp threshold</em>: {p} are in clusters, and the share creeps up gradually.
:::

The threshold is called the **critical micelle concentration**. The lab uses a well-studied detergent, sodium dodecyl sulfate (SDS). In pure water at 25 °C its threshold is about 8.2 millimoles per litre, or {=ch7.g} g per litre, according to a critical review by the US National Bureau of Standards. It isn't a law of nature that the change should be sharp. It is sharp because dozens of molecules have to come together at once.

**Washing hands.** The US Centers for Disease Control and Prevention (CDC) puts it plainly: “Handwashing with soap removes germs from hands.” It advises scrubbing for at least 20 seconds, and says: “The temperature of the water does not appear to affect germ removal”. Note the word: *removes*. This essay claims nothing beyond that.

**Why soap leaves a ring in the bath.** Hard water contains calcium and magnesium. Soap forms an insoluble solid with them, the grey scum. Detergents form soluble products instead, which is one reason why they took over in washing-up liquid and laundry.

One caution: use cleaning products one at a time and as the label says. Nothing in this essay calls for mixing them.

**A look further.** Molecules with two tails, like the lecithin in yolk, don't gather in balls but in sheets two molecules thick. Every living cell is wrapped in one. What gets through such a sheet, and what doesn't, is the subject of [[membrane-transport#step7|another lesson]].

The figure of 60 molecules per cluster is a round textbook-style number, not a measurement I checked; the real number shifts with temperature, salt and concentration. Real washing-up liquid is a blend with a threshold of its own. And grease doesn't always end up inside micelles: much of it leaves as larger coated drops, with help from warmth and rubbing. {.take}

## How are milk, butter, ice cream and dressing different? {#ch8}

::: strings
toc: Milk, butter, ice cream, dressing
:::

They all contain fat and water. What makes them different is which one is broken into drops, how big the drops are, and what holds them. {.law}

Four things from the fridge, four ways to arrange the same two liquids:

::: diagram dg-foods keys=dg.foods
cap: Figure 8. Fat in gold, water in blue, air in black. Milk: separate drops. Butter: water drops in fat. Ice cream: fat drops partly stuck together around air. Dressing: coarse drops with nothing to hold them. Schematic, not to scale.
aria: Four panels: small gold drops in blue; blue drops in gold; black air bubbles ringed with gold drops in blue; a few large gold drops in blue
milk: Milk
butter: Butter
ice: Ice cream
dress: Dressing
:::

{.ex}
- **Milk** is fat in water, coated with protein and natural membranes. Fresh from the cow its fat drops range up to about 15 µm across, and cream rises within hours. In a dairy the milk is forced through a narrow gap that breaks the drops to about 1 to 2 µm. This is **homogenisation**. The milk protein casein helps to coat all the new surface, and the cream stays down. Casein can also join into a net and turn milk into cheese; see [[how-cheese-is-made#ch2|How Is Cheese Made?, chapter 2]]. {#k1}
- **Butter** goes the other way. Cream is chilled until some of its fat forms crystals, and then beaten. Crystals poke through the skin of one drop into the next, the drops stick, and clumps grow until the fat becomes the continuous part. The watery part drains off as buttermilk. In the US, butter must be at least 80 percent milk fat by weight; much of the rest is water, as fine drops. {#k2}
- **Ice cream and whipped cream** stop halfway. Their fat drops link up without merging fully, because the crystals keep them stiff. The chain of drops props up the air bubbles. Beat whipped cream too long and you get butter. For why frozen ice cream can still be scooped, see [[why-salt-melts-ice#ch7|Why Does Salt Melt Ice?, chapter 7]]. {#k3}
- **Dressing** has nothing on its drops, so you shake it just before you pour. Mustard, or a little mayonnaise, buys time. {#k4}

You can see chapter 1 at work in milk. By Stokes' law a fat drop 4 µm across rises {=ch8.ratio} times as fast as one of 1.5 µm. That difference is enough to decide whether there is a layer of cream in the morning.

Stokes' law is only part of the story in milk: cold fat drops can also stick together in clusters, which rise faster than single ones. The sizes above come from an instrument maker's application note, not from a dairy textbook I could open. {.take}

## Do dispersants clean up an oil spill? {#ch9}

::: strings
toc: Oil spills and dispersants
:::

No. A dispersant doesn't remove oil; it moves it from the surface into the water as fine drops. That protects some living things and exposes others. {.law}

An oil slick at sea is a dressing nobody asked for. A **dispersant** is a surfactant mixed with a solvent, sprayed on the slick. Waves then break the oil into drops, typically 70 µm across or smaller. By chapter 1, such drops rise slowly. For kitchen oil in still water, one metre takes a 70 µm drop over an hour, and in a moving sea it can stay under.

::: diagram dg-spill keys=dg.spill
cap: Figure 9. The same oil, twice. Left as a slick, it threatens birds, turtles and the shore. Dispersed, it reaches fish, eggs and larvae in the water. The oil is still there. Schematic.
aria: Two panels of sea. In the left one, a thick gold layer floats on top with a bird on it. In the right one, small gold drops are spread through the water around a fish
slick: Slick on top
slick1: birds, turtles, shore
disp: Dispersed
disp1: fish, eggs, larvae
:::

After the Deepwater Horizon blowout in the Gulf of Mexico in 2010, 1.84 million US gallons (about 7 million litres) of dispersant were used, some of it on the surface and some at the well on the sea floor. The National Academies call that use unprecedented. What does the evidence say?

**In favour**

{.ex}
- Less oil on the surface means less for seabirds, sea mammals and turtles, less washed onto marshes and beaches, and possibly fewer fumes for the people working above. {#o1}
- Small drops have more surface, so microbes *may* break them down faster, if there are enough microbes, oxygen and nutrients. {#o2}

**Against**

{.ex}
- The oil stays in the sea. More of it reaches animals in the water, among them the eggs and young of fish. {#o3}
- The US National Academies (report released in 2019) found from laboratory tests that dispersed oil was no more toxic than untreated oil up to about 100 mg of oil per litre, but more toxic above that. They add that levels measured during spills are typically well below it. {#o4}
- Some oil ended up on the sea floor. A leading explanation is that it sank with clumps of dead matter and slime, called marine snow. Whether dispersants add to that isn't settled. {#o5}
- Injecting dispersant at the sea floor was a decision made without information on its effects in deep water, though the national commission that looked into the spill later judged it appropriate at the time. A 2017 model study found clear benefits for the air above, and at the same time 55 percent more dissolved oil compounds flowing into deep water. Life is sparse there, and less of several harmful compounds reached the surface water, where life is rich. {#o6}

The specialist at the US agency NOAA who looked back after five years wrote: “Once oil is spilled there are no good outcomes and every response technology involves trade-offs.” Collecting oil with skimmers is preferred, because it takes the oil away. But at Deepwater Horizon skimmers got back only about 3 percent.

The same logic holds at home. Washing-up liquid doesn't make oil disappear down the drain; it only sends it further along as drops.

I read the National Academies' report in its advance version, and only in part: the summary and the passages on toxicity, drop size and sinking oil. The 2017 study I read as an abstract. Conditions differ from spill to spill, so none of this tells you what is right for the next one. {.take}

## What is still being argued about? (December 2026) {#ch10}

::: strings
toc: The frontier (December 2026)
:::

That oil and water separate has been known for ever. What exactly happens in the last nanometre between them is still open. {.law}

### Settled {#h.set .sub3}

- Oil and water attract each other weakly. Separation comes from what the oil costs the water, not from repulsion. {#n1}
- For small oily molecules near room temperature that cost is mostly entropy; with rising temperature the energy part takes over. {#n2}
- An ordinary emulsion isn't a stable final state. It is held up by its films, and given time it separates. {#n3}

### Disputed {#h.dis .sub3}

- **How ordered is the water around an oily molecule?** An infrared study in 2017 reported bonds as strong as in ice, 10 to 15 per methane molecule. A simulation study in 2009 explained the slower turning of the water without any iceberg, and another in 2015 found no ice-like shell. In 2020, simulations combined with spectra of an alcohol in water (tert-butanol) found two kinds of water side by side, one of them wrapped around the molecule. In 2026 neutron measurements on anthracene, a large flat molecule, found water partly drawing back from its centre, but in a frozen mixture, not in liquid water. {#n4}
- **Why are bare oil drops in water negatively charged?** They are, and it helps to keep them apart. One camp says that hydroxide ions gather at the surface. A 2021 paper in *Science* said that the water itself passes charge to the oil. A 2025 calculation found that effect negligibly small. In 2026 both sides replied to each other in print. {#n5}

### New and promising {#h.new .sub3}

::: diagram dg-armour keys=dg.armour
cap: Figure 10. Two kinds of film. Soap-like molecules come and go; grains that both liquids wet a little stay put. Schematic, not to scale: real grains are far bigger than such molecules.
aria: Two oil drops in water. The left one is ringed with small molecules, one of which is leaving; the right one is covered with a layer of round grains
soap: Soap-like molecules
soap1: come and go
grain: Grains
grain1: stay put
:::

- **Powder instead of soap.** Fine grains that are wetted a little by both liquids can sit at the border and armour the drops. These are **Pickering emulsions**. Once there, a grain hardly ever leaves: by the simple formula, pulling a grain 100 nm wide off an oil drop takes about {=ch10.pick} times the energy of random thermal motion. For a soap-like molecule a 2026 review gives about 10 times. The same review lists starch, proteins and cellulose as candidates for food. Shelf life, taste and cost are still open questions. {#n6}
- **Mayonnaise without egg.** Recent papers replace the yolk with the cooking water of chickpeas, flaxseed gum or yeast protein. In the flaxseed study the emulsion held as well as with yolk, but with half or more of the yolk replaced it was softer. {#n7}

I read most of the papers in this chapter only as abstracts: those of 2009, 2017, 2020 and 2021, the 2025 calculation, the 2026 replies, the anthracene study and the egg-free recipes. The formula for the grain assumes a perfect ball that both liquids wet equally, which is the best case. {.take}

## How do you make a sauce that doesn't separate? {#ch11}

::: strings
toc: Three questions for any sauce
:::

Before you start, ask three things: what sits on the drops, is there enough water around them, and how small and how slow are they? {.law}

::: diagram dg-check keys=dg.check
cap: Figure 11. Three questions, in the order in which they usually fail.
aria: Three boxes from top to bottom, each with a question and what to do if the answer is no
q1: What coats the drops?
a1: Nothing? Add yolk, mustard, cream
q2: Is there water between them?
a2: Too little? Add a spoon of water
q3: Are they small, the liquid thick?
a3: No? Beat longer, or thicken it
end: Three times yes: it should hold
:::

Try it on three cases. Think first, then read on. {#try}

{.ex}
- You whisk oil into lemon juice. It looks fine, and ten minutes later there is a layer on top.<br>→ Nothing coats the drops. Whisking longer only helps for a while. Mustard, a little yolk, or shaking it again just before serving will do. {#t1}
- Your mayonnaise was perfect. You kept adding oil, it became as stiff as butter, and then it turned to liquid.<br>→ There wasn't enough water left between the drops. A teaspoon of water one minute earlier would probably have saved it. Now start again in a clean bowl, as in chapter 6. {#t2}
- A thick, creamy dressing from the shop says “vinegar, oil, starch, xanthan gum”, and no egg.<br>→ The thickeners slow the drops down, as in the second setting of the lab in chapter 1. Starch that has been modified to suit oil can also sit on the drops. {#t3}

**A test with two glasses.** Fill two small glasses with water and add a spoonful of oil to each. Put one drop of washing-up liquid in the second. Stir both equally and wait. The first clears within minutes; the second stays milky for much longer. This one isn't food: pour it away, and wash the glasses. {#jar}

These three questions are a way to look for the cause, not a guarantee. Heat, freezing, strong acid or simply time can still undo a good emulsion. {.take}

In one sentence: water holds on to water, so oil gathers; to keep them together you have to make small drops, dress each one in a film, and leave water in between. {#sum .sum}

::: footer
**Sources.** Hydrophobic effect: the butane figures as in this site's essay on reactions (from Tanford's data, second-hand); Baldwin 1986 (PNAS, abstract); Chandler 2005 (Nature, abstract); the one-nanometre changeover as described by Hande and Chakrabarty 2022 (ACS Omega, PMC8793046) and by a 2020 letter on hydration water (PMC8253475). Benzene in water: IUPAC Solubility Data Series 37 (1989), with the heat capacity of Gill and co-workers as given there. Hexane–water surface: Ghatee and Ghazipour 2014 (Fluid Phase Equilibria); the two other teams are Tian et al. 2014 and Saien et al. 2014 (both J. Chem. Eng. Data); data tables from the ThermoML archive of the US National Institute of Standards and Technology, papers read as abstracts. Water around oily molecules: Grdadolnik et al. 2017 (PNAS, abstract), Laage et al. 2009 (J. Phys. Chem. B, abstract), Duboué-Dijon and Laage 2015 (PMC4516314), a 2026 neutron study of anthracene (PMC13479608, abstract). Tension of clean sunflower oil, and with whey protein: a 2025 study (PMC12337646); impurities in shop-bought oil: Gaonkar 1989 (abstract). Drop size and emulsifier: Tcholakova et al. 2004 and 2006 (abstracts); Gazolu-Rusanova et al. 2020 (arXiv:1912.07861; formula, gum arabic). Yolk: Magnusson and Nilsson 2013, Lund University (abstract); weight and composition from USDA FoodData Central 172184. Mayonnaise: a 2026 study of sixteen oils (PMC13297992; drop size), a 2019 review (PMC6694423; 70–80% oil), US rule 21 CFR 169.140. Packing: Song, Wang and Makse 2008 (Nature; preprint abstract). Thickness formula and Ostwald ripening: a 2020 review of nanoemulsions (PMC6992823). Bancroft's rule is a textbook rule of thumb, given here without a separate source. Eggs: US FDA, page for mothers-to-be, 27 September 2018, and What You Need to Know About Egg Safety, 5 March 2024; GOV.UK, Salmonella (Food Standards Agency) and advice on eggs for catering, both 20 August 2026; Queensland Government, 28 October 2026; Zhongshan Municipal Administration for Market Regulation, 27 March 2025. Soap and detergents: OpenStax Chemistry 2e, 11.5, and Organic Chemistry, 27.2; threshold of SDS: Mukerjee and Mysels, NSRDS-NBS 36 (1971). Hand washing: US CDC, Handwashing Facts, 17 April 2024, and About Hand Hygiene, 16 February 2024. Milk: Malvern Panalytical application note; butter: Buldo et al. 2013 (J. Dairy Sci.), 21 USC 321a. Spills: National Academies, The Use of Dispersants in Marine Oil Spill Response (advance copy, read in part); NOAA Office of Response and Restoration, 20 April 2015; Gros et al. 2017 (PNAS, abstract); amount of dispersant from OpenStax. Charge on oil drops: Science 2021, Angewandte Chemie 2025 and 2026 (abstracts). Particles: a 2026 review of Pickering emulsions in food (PMC13703582). BRIEF.md gives the addresses and says how each was read.

**Models.** Chapter 1: Stokes' law for single drops, checked to stay within its range at every setting. Chapter 2: solubility from a constant heat capacity and a measured minimum. Chapter 3: surface of equal balls and a balance of protein. Chapter 5: volume shares and the thickness formula η = (1 − φ/0.64)⁻². Chapter 7: single molecules in balance with clusters of one size. Any setting without a stated source is this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions. Nothing here is medical advice.
:::
