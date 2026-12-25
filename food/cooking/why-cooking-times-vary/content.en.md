---
lang: en
title: How Long Food Takes to Cook · A Hands-on Essay
desc: Why does a piece of meat twice as thick take four times as long? Starting from how heat works its way into food layer by layer: why water, steam, an oven and a pan differ, why the diffusion time grows with the square of the thickness, at what temperatures the proteins in eggs and meat set, why collagen needs hours of braising, how sous vide separates temperature from time, why food keeps cooking off the heat, what altitude and a pressure cooker change, whether a microwave heats from the inside, and why killing bacteria is temperature times time; six hands-on models, ending at the frontier and a way to estimate the time for a food you have never cooked.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.c: {v} °C
u.k: {v} °C
u.min: {v} min
u.h: {v} h
u.s: {v} s
u.cm: {v} cm
u.g: {v} g
u.m: {v} m
u.pct: {v}%
u.x: {v}×
u.never: never
ui.med.water: Boiling water
ui.med.steam: Steam
ui.med.pan: Pan
ui.med.fan: Fan oven
ui.med.oven: Still oven
ui.med.low: Low oven
ui.med.bath: Water bath
ui.rare: Rare 52 °C
ui.mrare: Medium-rare 57 °C
ui.medium: Medium 63 °C
ui.well: Well done 71 °C
ui.slab: Slab (steak)
ui.cyl: Cylinder (sausage, whole fish)
ui.sphere: Sphere (meatball, egg)
ui.soft: White set, yolk runny
ui.jammy: Jammy
ui.hard: Hard-boiled
:::

# How Long Food Takes to Cook {#hero}

::: strings
kicker: Food & Flavor · Cooking · A hands-on essay
:::

The recipe says ten minutes, but your piece is twice as thick as the recipe's.<br>Is it twenty minutes, or forty? {.sub}

A steak two centimetres thick, dropped into boiling water, takes about {=ch2.w2} minutes for its centre to reach 57 °C (medium-rare); cut it four centimetres thick and it takes {=ch2.w4} minutes, close to four times as long. Boiling an egg, braising beef, steaming a fish and roasting a chicken all hide the same rule: **why does a piece of meat twice as thick take four times as long?** The answer is in how heat gets into food. Once it is past the surface, heat can only be handed inwards from molecule to molecule, layer by layer, and the distance it covers grows with the square root of the time, so the time grows with the square of the thickness. Chapter 1 follows heat from a pan, water, steam or an oven onto the surface of food and then inwards. Chapter 2 works out how much longer twice the thickness takes, and why thin meat in an oven does not obey the rule. Chapters 3 and 4 ask what "cooked" actually means: the temperatures at which the proteins in eggs and meat set, and why collagen needs hours. Chapter 5 shows how sous vide separates temperature from time. Chapter 6 explains why food keeps cooking after it leaves the heat. Chapter 7 is altitude and the pressure cooker, chapter 8 the microwave, chapter 9 why killing bacteria is temperature times time. Chapter 10 is the frontier, and chapter 11 is a way to estimate the time for a food you have never cooked. {.lead}

This essay was written by an AI from the model's own knowledge, as asked ("output first"), without re-checking every fact; where I was unsure I wrote "about" or left the claim out. Every model is a toy: the meat is a uniform slab, the egg a uniform sphere, the thermal properties typical handbook values, and the numbers are computed by the page's own code; the sources of the constants and facts are at the end. You need to know what temperature is and roughly what exponentials and logarithms do. The first law of thermodynamics, kinetic theory and the Arrhenius law are explained on other pages, and are only mentioned and linked here; Maillard browning (why seared and roasted food tastes good) is left to a future essay. The temperatures and times here explain mechanisms; they are not food-safety advice, and in practice the guidance of your local food-safety authority comes first. {.note}

## Heat goes in layer by layer {#ch1}

::: strings
toc: Heat goes in layer by layer
:::

Heat first has to be handed from a pan, water, steam or hot air to the surface of the food, then conducted inwards layer by layer. The surface step is fast or slow depending on the method; the inside step is equally slow for all of them. {.law}

Drop a steak straight from the fridge into boiling water and its surface is at 100 °C almost at once, yet cut it open and the centre is still cold. Heat does not rush in; it creeps in, one layer at a time. The molecules in meat do not flow, they only jiggle in place, and heat is how hard they jiggle (temperature is a reading of the molecules' average kinetic energy; see [[kinetic-theory#step1|Kinetic Theory of Gases]]). The outer molecules jiggle hard, knock into their neighbours, the neighbours start jiggling and knock the next layer. Moving heat this way, with no flow of material, only collisions between neighbours, is called **conduction**.

In 1822 Fourier wrote it down as a law in his *Analytical Theory of Heat*: the heat crossing each square metre every second is proportional to how steeply the temperature falls along the way, and the constant of proportion is the **thermal conductivity** k. Meat's is about 0.46 watts per metre per kelvin, a little below water's (about 0.6) and hundreds of times below an aluminium pan's. When heat flows into a layer of meat, the layer has to warm itself before it can pass heat on; the heat to warm one cubic metre of meat by one degree is its density times its specific heat. Conductivity divided by that is the **thermal diffusivity** α, which says how fast temperature spreads. Meat's α is about {=ch1.alpha} × 10⁻⁷ square metres per second, a little less than water's, because meat is about three-quarters water and the protein and fat in the rest conduct worse.

The energy bookkeeping is simple: the heat coming in at the surface partly warms the outer layer and partly moves further in, not a joule more or less, which is the first law of thermodynamics (see [[thermodynamics#step1|Thermodynamics]]). A house leaking heat in winter follows the same path, only outwards (see [[how-a-heat-pump-moves-heat#ch5|How a Heat Pump Moves Heat, chapter 5]]).

::: diagram dg-modes keys=dg.modes
cap: Figure 1. Heat reaches the surface of food three ways: a pan conducts it directly through contact; water and steam carry it by flowing (steam also condenses on the surface and releases its latent heat); an oven uses hot air moving past the food plus infrared radiation from the walls and elements. Whichever way, once inside the food only conduction is left. Schematic, not to scale.
aria: Schematic: three panels at the top show contact conduction from a pan, convection from water and steam, and radiation and hot air in an oven; below, a block of food with arrows showing heat conducted from the surface to the centre
top: The surface: three ways in
pan: Pan: contact
fluid: Water: flow
rad: Oven: radiant
panh: Fast, one face
fluidh: Fast, pinned
radh: Slow, air
in: Inside: conduction only
inh: Layer by layer, for every method
:::

Engineers describe the surface step by a **heat transfer coefficient** h: the joules per second handed to each square metre for each degree of difference between the surface and its surroundings. It varies enormously. Rolling boiling water gives several hundred to over a thousand; condensing steam can reach thousands or even tens of thousands, because water vapour that touches a cooler surface condenses and its latent heat (about 2,257 kJ per kilogram; see [[how-a-heat-pump-moves-heat#ch1|How a Heat Pump Moves Heat, chapter 1]]) goes straight into the food. An oven is full of air, and air is a poor conductor of heat: convection in a still oven gives only a few to a dozen or so. But walls at 180 °C radiate infrared, and by the laws of blackbody radiation (see [[blackbody-radiation#step5|Blackbody Radiation]]) that adds about {=ch1.hrad} more at a meat surface of 60 °C. So this page's model takes 600 for boiling water, 1,500 for steam, 35 for a fan oven and 20 for a still oven. These sit in the middle of the textbook ranges; a real stove and pan can differ a lot.

Put the two steps together: which one decides? Engineers compare them in one number, the **Biot number**: Bi = h × half-thickness ÷ k, the surface's ability to hand heat over divided by the inside's ability to conduct it. For a 3 cm steak in boiling water Bi is about {=ch1.biW}, far above 1: the water pins the surface at 100 °C at once and the bottleneck is entirely inside. In a still oven Bi is only {=ch1.biO}: the surface and the inside are about equally slow, and both drag out the time; a fan oven, at about {=ch1.biF}, is in between.

::: lab ch1-model
model.title: One piece of meat, different kinds of heat
model.how: Pick the heating method and the doneness, and drag the thickness and starting temperature. The top chart is the temperature across the meat: the faint blue lines are three moments along the way, the gold line is the moment the centre reaches its target, and the red zone is above 70 °C, where the meat has turned grey and dry. The bottom chart is the centre (gold) and surface (red) temperature over time.
ctl.med: Heating method
ctl.done: Doneness (centre temperature)
ctl.l: Thickness
ctl.t0: Starting temperature
cv.aria: Temperature across a piece of meat, distance from the centre on the horizontal axis and temperature on the vertical, several curves for different moments
cv.x: distance from centre (cm)
cv.y: temperature (°C)
cv.target: target {v} °C
cv.grey: above 70 °C: grey
cv2.aria: Centre and surface temperature over time, two curves
cv2.x: time (min)
cv2.y: temperature (°C)
cv2.s: surface
cv2.c: centre
read.t: Centre reaches target in
read.s: Surface temperature then
read.bi: Biot number Bi
read.g: Thickness above 70 °C
say.ok: {m}, {l}: <em>{t}</em> to the target; only {g} of the thickness is above 70 °C, so it is cooked fairly evenly edge to centre.
say.grey: {m}, {l}: <em>{t}</em> to the target, but by then {g} of the thickness is above 70 °C. That grey ring is the price of waiting for the centre.
say.never: {m}: the surface is cooler than the target, so the centre can never get there.
:::

The default is a 3 cm steak straight from the fridge (5 °C), aiming for a centre of 57 °C. Boiling water takes {=ch1.water} minutes, steam {=ch1.steam}, a pan flipped often {=ch1.pan}, a fan oven {=ch1.fan}, a still oven {=ch1.oven}, a 110 °C low oven {=ch1.low}, and a 57.5 °C water bath {=ch1.bath}. Letting it come up to 20 °C at room temperature first cuts the boiling-water time from {=ch1.water} to {=ch1.room} minutes, not much: the start only sets how much heat has to be moved; how fast it moves is still up to conduction.

Look at the gold line in the top chart. Boiling water and the pan pin the surface near 100 °C, so by the time the centre reaches 57 °C a thick outer ring has passed 70 °C: {=ch1.greyWater}% of the thickness in water, {=ch1.greyPan}% in the pan. The low oven leaves almost {=ch1.greyLow}%, at the price of being far slower. That is the physics of "burnt outside, raw inside": the faster the surface takes heat, the bigger the difference between inside and outside. Steam is only a little faster than boiling water, because in both the bottleneck is inside the meat and a faster surface cannot help much; but steam does not wash the meat's flavour into the water, and fish is thin, which is why steamed fish is done in minutes.

Chinese stir-frying (*bao chao*) takes this physics as far as it goes. Pork or beef is first cut into slices or shreds two or three millimetres thick, the wok is heated until it smokes, and the meat is tossed for a few dozen seconds and out. Drag the thickness to its minimum of 1 cm and even boiling water takes almost two minutes; in the same model a 2 mm slice takes about {=ch1.slice} seconds, 1/{=ch1.sliceX} of the 1 cm time. The square law of the next chapter would say a twenty-fifth; it is not that fast because in so thin a slice conduction is no longer the bottleneck, and the surface step starts to hold things up. Slicing thin is not for looks: it lets the inside cook almost as soon as the outside, before the surface has time to dry out and toughen. Tossing imitates "both faces heated at once": each face takes turns on the hot metal and in the air, shedding a little steam. The smoky, toasty layer called *wok hei* comes from Maillard reactions and caramelisation on surfaces well above a hundred degrees, which is left to the future essay on searing and browning; the same family of reactions, run slowly at room temperature, is what darkens soy sauce (see [[how-soy-sauce-gets-its-flavor#ch5|How Soy Sauce Gets Its Flavor, chapter 5]]).

The model treats the meat as an infinite slab heated on both faces at once, with the same thermal properties everywhere and at every temperature; nothing goes above 100 °C, and any extra heat counts as water evaporated. A real pan heats one face at a time, the meat shrinks and weeps juice, and once the surface dries it forms a browned crust; none of that is included. {.take}

## Twice as thick, four times as long {#ch2}

::: strings
toc: Twice as thick, four times as long
:::

The time heat takes to cross a distance in food is proportional to the square of the distance: t ≈ L²/α. With the surface pinned at a fixed temperature, twice the thickness takes four times as long; when the surface takes heat slowly, the exponent sits between 1 and 2. {.law}

Why the square? Heat spreads like a drunkard's random walk: each step randomly forwards or back, so after N steps the typical distance from the start is only √N steps, and getting twice as far takes four times as many steps. Ink spreading in still water and a smell spreading through a room follow the same rule, called **diffusion** (for the link between Brownian motion and diffusion, see [[random-walks#ch3|Random Walks, chapter 3]]). Conduction is mathematically the same equation, with the thermal diffusivity α as its diffusion coefficient.

Writing the quantities in dimensionless form shows why it has to be the square. The equation contains only three things: the thickness L, the time t and the diffusivity α (in square metres per second). Only one combination of them has no units, αt/L², the **Fourier number**. For the same meat, the same start and end temperatures and the same pinned surface, the centre reaching a given temperature has to happen at the same Fourier number. If L doubles, t must quadruple to keep αt/L² the same. This is dimensional analysis, the same kind of reasoning as volume growing with the cube of length in [[similarity-scaling#step2|Similarity and Scaling, step 2]].

::: diagram dg-scale keys=dg.scale
cap: Figure 2. The same meat, one piece L thick and one 2L thick, both surfaces pinned at the temperature of boiling water. The depth the heat "front" reaches grows with the square root of time: when the thin piece's centre is done, the heat in the thick piece has only got a quarter of the way into it (in proportion). For the thick piece's centre to be done too, the time has to be four times as long. Schematic, not to scale.
aria: Schematic: a thin piece of meat on the left and one twice as thick on the right, each with a heated outer layer, labelled with times t and 4t
l1: L thick
l2: 2L thick
t1: t: centre done
t2: 4t: centre done
rule: time ∝ thickness²
front: heat moving in
:::

For meat with a half-thickness of 1.5 cm, L²/α is about {=ch2.tau3} minutes; that is the scale of time a 3 cm steak "needs", and the {=ch1.water} minutes in boiling water from chapter 1 is about half of it.

If the surface is pinned at the water temperature, the equation can be solved exactly. After the first short while, the centre's distance from the water temperature decays exponentially, at a rate set by the slowest "mode":

t ≈ (L²/α) × (1/λ²) × ln[C × (water − start) ÷ (water − target)] {#eq .eq}

L is the half-thickness (the radius for a sphere), and λ and C are constants that depend only on the shape: λ = π/2 and C = 4/π for a slab, λ = π and C = 2 for a sphere. Three things are visible at a glance: the time is proportional to L²; it is proportional to 1/α, so food with a low diffusivity is slow; and the starting and target temperatures sit inside a logarithm, so they matter much less. A sphere's λ² is four times a slab's, so a sphere with the same "half-thickness" is several times faster. The egg formula of chapter 3 is this equation applied to a sphere.

::: lab ch2-model
model.title: Double the thickness: how much longer?
model.how: Pick a shape and a heating method, and drag the thickness. The chart puts thickness across and the time for the centre to go from 5 °C to 57 °C up, both on log scales, so "time proportional to thickness squared" is a straight line of slope 2 (dashed) and "proportional to thickness" a line of slope 1 (dotted). The readouts compare this thickness with twice it.
ctl.shape: Shape
ctl.med: Heating method
ctl.l: Thickness (or diameter)
cv.aria: Four curves of centre heating time against thickness on log–log axes, with reference lines of slope 2 and slope 1
cv.x: thickness or diameter (cm, log)
cv.y: minutes (log)
cv.sq: slope 2: time ∝ thickness²
cv.lin: slope 1: time ∝ thickness
read.t1: This thickness takes
read.t2: Twice as thick takes
read.r: Time ratio
read.e: Exponent (log₂ of ratio)
say.sq: {m}: double the thickness and the time becomes <em>{r}</em>, exponent {e}, close to the square law. The bottleneck is inside the meat.
say.mid: {m}: double the thickness and the time becomes <em>{r}</em>, exponent {e}. Both the surface and the inside are dragging out the time.
say.lin: {m}: double the thickness and the time becomes only <em>{r}</em>, exponent {e}, closer to proportional to thickness. The bottleneck is the surface: the air hands heat over so slowly that the inside is left waiting.
:::

In boiling water, 1 cm of meat takes {=ch2.w1} minutes and 2 cm takes {=ch2.w2}, {=ch2.wr} times as long; from 2 to 4 cm is another {=ch2.wr4} times, and the exponent between 3 and 6 cm is {=ch2.eW}. It is not exactly 4, because the surface does not take heat infinitely fast, and because getting from 5 °C to 57 °C is not only "the centre warming": first there is the time for heat to get in at all. The thicker the piece, the closer to 4.

A still oven is different. 1 cm takes {=ch2.o1} minutes and 2 cm {=ch2.o2}, only {=ch2.or} times as long, an exponent of {=ch2.eO}; 4 cm takes {=ch2.o4} minutes, {=ch2.or4} times the 2 cm time; only between 4 and 8 cm does the exponent climb to {=ch2.eO4}. For thin meat in an oven the bottleneck is the surface: the air hands over only so much heat per second, the inside is hardly a problem in a thin piece, and the time is roughly proportional to the amount of meat to be heated, that is, to the thickness. Once the piece is thick enough for the Biot number to exceed 1, conduction inside becomes the bottleneck again and the time slowly returns to the square law. That is what chapter 1's Biot number is for: it tells you whether to scale a recipe by the thickness or by its square.

Shape matters too. At the same 3 cm, a slab (steak) in boiling water takes {=ch2.slab3} minutes, a cylinder (sausage, a whole fish) {=ch2.cyl3}, and a sphere (meatball) only {=ch2.sph3}. Heat enters a sphere from every side at once, and there is little volume near its centre, so less meat to feed; a slab takes heat from two faces only. A steak's "thickness" is its thinnest dimension; the thickest part of a whole chicken is between the thigh and the breast, so roasting time follows that thickest part, not the weight. A recipe in minutes per kilogram carries a hidden assumption: the same shape, scaled up. Then 8 times the weight is only 2 times the thickness and 4 times the time, the two-thirds power of the weight, not the straight proportion "minutes per kilogram" implies.

This matters most for something as big as a Thanksgiving turkey. A 2 kg chicken roasts in a little over an hour; an 8 kg turkey is 4 times heavier but only about 1.6 times thicker (the cube root of 4), so by the square law it takes about 2.5 times as long, not 4; in an oven the surface is slow and the exponent is below 2, so the real factor is smaller still, between 1.6 (proportional to thickness) and 2.5. Roasting a big turkey by minutes per kilogram is a good way to dry out the breast. Conversely, small things scaled down (quail, pigeon, baby potatoes) cook surprisingly fast.

Noodles and rice work the same way. Thin wheat noodles take two or three minutes and thick udon or wide starch noodles ten or so, twice as thick and about four times as long; here what moves in is not only heat but water, which diffuses through starch far more slowly than heat does, which is why rice is soaked first.

The model is a single finite-volume solver run on three symmetric shapes, slab, cylinder and sphere, with a centre target of 57 °C; the tests check it against the exact series solutions for the slab and the sphere. A real steak is not infinite and also takes heat through its edges; a whole chicken is no regular shape at all. For how long bread and steamed buns take, see [[how-bread-rises#ch9|How Dough Becomes Bread, chapter 9]]. Thinner layers of plastic cool faster for the same kind of reason; see [[why-3d-prints-fail#ch2|How 3D Printing Works, and Why Prints Fail, chapter 2]]. For coffee that is stirred, grain size and brewing time follow a square law too; see [[how-coffee-and-tea-extract#ch3|How Coffee and Tea Give Up Their Flavour, chapter 3]]. {.take}

## Eggs: what happens at which temperature {#ch3}

::: strings
toc: Eggs: what happens when
:::

"Done" is not a time but a temperature: each protein unfolds, tangles and sets near a temperature of its own. Time is only how long heat takes to get there. {.law}

Eggs show what "cooked" means more clearly than any other food: egg white is about nine-tenths water, and most of the rest is a few kinds of protein. A protein is a long chain folded into a small ball with its oily parts tucked inside; heated far enough, the ball comes apart, and the exposed parts tangle with neighbouring unfolded chains into a net that traps the water, turning a clear liquid into a white solid, which is **denaturation** and **coagulation** (why proteins fold and unfold this way is in [[why-atoms-stick-together#ch9|Why Atoms Stick Together, chapter 9]]). Tangled chains do not refold on their own, which is why a cooked egg cannot be uncooked.

Different proteins unfold at different temperatures. Egg white contains one called ovotransferrin that starts to set at about 62 °C, turning the white milky and trembling-tender; the most abundant one, ovalbumin, does not set until about 80 °C, and only then does the white become firm and springy. The proteins of the yolk thicken from about 65 °C and set at about 70 °C, and above that turn crumbly and dry. An overcooked yolk wears a grey-green ring: sulphur-containing proteins in the white release hydrogen sulphide when heated, which meets iron from the yolk and forms ferrous sulphide. These temperatures are the usual approximate values in food-chemistry books, and sources differ by a degree or two.

::: diagram dg-egg keys=dg.egg
cap: Figure 3. Approximate temperatures of the changes in an egg (°C, vertical axis to scale). The white sets in two steps: white and tender near 62 °C, firm only near 80 °C; the yolk goes from runny to set between 65 and 70 °C. The grey-green ring appears only after long cooking at high temperature.
aria: A vertical thermometer from 50 to 80 degrees marking the temperatures at which the proteins in an egg set
unit: temperature (°C)
t50: raw: white clear, yolk runny
t62: ovotransferrin sets: white tender
t65: yolk starts to thicken
t70: yolk sets
t80: ovalbumin sets: white firm
green: long cooking: green ring
:::

So the question of boiling an egg is: once it goes into boiling water, when does each part of the white and yolk reach these temperatures? An egg is roughly a sphere. A 57 g egg has a volume of about 55 ml; as a sphere of the same volume its radius is {=ch3.R} cm. The yolk is about a third of the weight, so its radius is about {=ch3.rho} of the egg's (the cube root of a third).

Charles Williams, a physicist at the University of Exeter, wrote an egg-boiling formula that was widely reported in the British press. Its form is: the time equals the square of the egg's radius divided by π² and the diffusivity, times a logarithm, ln[A × (start − water) ÷ (target − water)]. This is just the series solution for conduction in a sphere, keeping only its first term; A is the size of that first term at the radius of the yolk's edge, which for a yolk radius of {=ch3.rho} works out at {=ch3.A}. As I remember it, Williams' formula has the constant 0.76, consistent with this derivation, but check the original for its exact form. The radius squared in front is chapter 2's square law again: a big egg is slower than a small one by the square of the radius, that is, by the two-thirds power of the weight.

::: lab ch3-model
model.title: Boiling an egg: yolk edge, jammy and hard
model.how: Pick the doneness you want, and drag the egg's weight, its starting temperature and the altitude. The altitude sets the temperature at which the water boils (chapter 7). The three lines are the outer white (blue), the yolk's edge (green) and the centre (gold); the gold horizontal line is the target for the chosen doneness and the vertical line the moment it is reached.
ctl.goal: Doneness
ctl.m: Egg weight
ctl.t0: Starting temperature
ctl.a: Altitude
cv.aria: Temperatures at three points in an egg rising over time, with a horizontal target line and a vertical line at the moment it is reached
cv.x: minutes in the water
cv.y: temperature (°C)
cv.white: outer white
cv.edge: yolk edge
cv.centre: centre
cv.l62: 62 °C: white turns white
cv.l80: 80 °C: white firms
read.w: Water boils here at
read.t: The model says
read.f: Williams' one-term formula
read.r: Radius of equal-volume sphere
say.ok: {g}: <em>{t}</em>. Water at {w}; the target point reaches {T}.
say.never: {g}: the water boils at {w}, below (or barely above) the target {T}, so that point in the egg never gets there.
:::

A 57 g egg straight from the fridge into boiling water: for the yolk's edge to reach 63 °C, with the white set and the yolk still runny, the model gives {=ch3.soft} minutes; for a jammy egg, the outer yolk set around a thick syrupy middle, {=ch3.jammy} minutes; for a hard-boiled egg with its centre at 70 °C, {=ch3.hard} minutes. The one-term formula gives {=ch3.formula} minutes for "yolk edge at 63 °C", more than a minute short of the numerical solution, for two reasons. One is keeping only the first term: in the first few minutes the later terms of the series have not yet died away, and adding them back gives {=ch3.pinned} minutes. The other is that the formula assumes the shell is at 100 °C the instant it touches the water, whereas in the model water hands heat over fast but not instantly; that accounts for the rest. Common recipes say six or seven minutes for a soft or jammy egg and about ten for hard-boiled, a minute or two away from the model: the model treats the egg as a uniform sphere with no air cell or shell, and keeps the water boiling throughout; put a handful of cold eggs into a pot and the water first cools down.

Bring the egg to 20 °C at room temperature first and the same "white set" takes only {=ch3.room} minutes; a big 70 g egg takes {=ch3.big} minutes and a small 45 g egg {=ch3.small}. The starting temperature is inside the logarithm and matters little; the size is in the square and matters a lot. Drag the altitude to Lhasa's 3,650 metres and the water boils at only {=ch7.b3650} °C; hard-boiled then takes {=ch3.lhasaHard} minutes.

Because the white sets in two steps, you can even make an egg the other way round: the Japanese *onsen tamago*, the hot-spring egg. Leave eggs in water at about 65 °C for half an hour or more and the whole egg ends up near 65 °C: the yolk proteins have started to set and the yolk becomes a thick paste, while the white's ovalbumin, which needs 80 °C, never gets there, so the white is only a loose, tender jelly that pours. It is the reverse of the boiled egg's "firm outside, runny inside". Here temperature decides and time only has to be "long enough", which is the idea chapter 5's sous vide uses. Chinese tea eggs are at the other end: boiled hard first, then steeped for hours in a spiced, soy-dark liquid; those hours are for flavour diffusing into the egg, and diffusion also goes with the square root of time, so flavouring an egg is much slower than cooking it. Century eggs take a third road: no heat at all, but alkali seeping in slowly through the shell until the proteins set into a jelly (see [[why-fermented-tofu-tastes-good#ch6|Why Fermented Tofu Tastes Good, chapter 6]]).

The setting temperatures of proteins are common textbook values and differ by a degree or two between eggs and with the heating rate; and "set" is not a switch but a gradual firming. The model uses one set of thermal properties for white and yolk and replaces the egg's shape with a sphere of the same volume. {.take}

## Meat: shrinking and softening are two different things {#ch4}

::: strings
toc: Meat: shrinking and softening
:::

Whether meat is tender depends on two things pulling in opposite directions: muscle fibres shrink with heat and squeeze out water, within minutes, more so the hotter it is; the collagen of connective tissue slowly turns into gelatin, over hours, faster the hotter it is. {.law}

A piece of meat is bundles of muscle fibres wrapped in layer upon layer of connective tissue, like a bunch of drinking straws wound in cling film. The fibres are mostly two proteins, myosin and actin. The main material of connective tissue is collagen, a long rope of three strands twisted together, very strong; skin, tendons and bone all rely on it. Beef tenderloin (fillet) hardly works and has little collagen; beef shin, brisket and pig's trotters work every day and have a lot. That is why the first is tender after a few minutes in a pan and the second is unchewable unless it is braised for hours.

What happens on heating can be laid out as a table of temperatures. At about 40–50 °C myosin starts to denature and the meat goes from soft and slippery to a little firmer: rare. At about 55–60 °C the fibres start to shrink across their width and the colour turns from red to pink: around medium. At about 60–65 °C the collagen sheaths start to shrink lengthwise, cinching each bundle of fibres like a heated rubber band, squeezing out a lot of juice, and the meat visibly shrinks. Above about 66–70 °C actin denatures, the fibres turn hard and dry, and the colour turns grey-brown (the myoglobin has denatured): well done. These temperatures are approximate ranges from meat-science textbooks, and books differ by a few degrees.

::: diagram dg-meat keys=dg.meat
cap: Figure 4. Approximate temperatures of the changes in meat (°C, vertical axis to scale). The first ones finish within minutes and depend only on temperature; collagen turning into gelatin only starts above about 60 °C and takes hours, so it depends on temperature and time together.
aria: A vertical thermometer from 40 to 80 degrees marking the temperatures at which the proteins in meat shrink and denature
unit: temperature (°C)
t40: raw: myosin starts to change
t50: rare: fibres firm up
t57: medium-rare: pink, juicy
t64: collagen shrinks: juice out
t70: actin sets: well done, dry
t80: long cooking: dry fibres
time: collagen → gelatin: hours
:::

The changes above all "happen on reaching a temperature" and are over in minutes; collagen turning into gelatin is different. The three strands have to loosen, then break piece by piece and dissolve into the water as gelatin, which sets into jelly when cold. That is a slow chemical process whose rate climbs exponentially with temperature, the kind described by the Arrhenius law ([[activation-energy#step2|Activation Energy]]). So braising beef brisket is a race between two things: the hotter it is, the faster the collagen melts, but the more water the fibres squeeze out. In a good braise the fibres are actually dry; it is the melted gelatin coating and lubricating them that makes the meat feel soft and succulent.

This page uses a toy model to show the race. Collagen melting is a first-order reaction whose rate constant follows Arrhenius in temperature, with two parameters set by two cooks' rules of thumb: a sinewy piece of beef is braised tender, with nine-tenths of its collagen melted, after about 2.5 hours at a 95 °C simmer and about 48 hours in a 60 °C water bath. These rules are typical values I took from memory, not data measured in any one paper. The two points give an apparent activation energy of about {=ch4.ea} kJ per mole; near 85 °C, ten degrees more makes the rate about {=ch4.q10} times faster. Water loss follows an S-shaped curve: only a few per cent below 55 °C, rising steeply near 62 °C, and about three-tenths of the weight above 70 °C, shaped after the general trend of cooking-loss measurements on beef in the literature.

::: lab ch4-model
model.title: The braising race: collagen melting against juice lost
model.how: Drag the temperature. Hours run across on a log scale; the gold line is the fraction of collagen melted, the blue line the water the meat has lost (as a share of its weight). The gold dashed line is "tender", nine-tenths melted, and the vertical line the moment it is reached. Try 60 °C, 80 °C, 95 °C and a pressure cooker's 120 °C.
ctl.t: Braising temperature
cv.aria: Two curves on a log time axis, the fraction of collagen melted and the fraction of water lost, with a horizontal line at nine-tenths and a vertical line at the moment of tenderness
cv.x: hours (log)
cv.y: fraction
cv.x90: 90% melted: tender
cv.coll: collagen melted
cv.water: water lost (by weight)
read.h: Tender after
read.w: Water lost by then
read.k: Rate relative to 95 °C
read.q: Ten degrees hotter is faster by
say.fast: {T}: tender in <em>{h}</em>, having lost {w} of its water. This is pressure-cooker territory: collagen melts fast, and the fibres have dried out as far as they will.
say.slow: {T}: <em>{h}</em> to become tender, but only {w} of the water is lost. The meat will be tender and juicy; the price is waiting a day or two.
say.dry: {T}: tender in <em>{h}</em>, by which time the fibres have lost {w} of their water. A good braise relies on the melted gelatin.
:::

At 95 °C it takes {=ch4.t95} hours and loses about {=ch4.w95}% of its water; 80 °C takes {=ch4.t80} hours, 70 °C {=ch4.t70} hours and loses only {=ch4.w70}%; 60 °C takes {=ch4.t60} hours and loses {=ch4.w60}%. A rolling boil at 100 °C is only a little faster than 95 °C, {=ch4.t100} hours, but it toughens the outside of each piece and clouds the broth, which is why Chinese braising (*dun* and *men*) insists on a low flame: the surface barely trembling, the liquid in the nineties. A Cantonese slow-boiled soup, a north-eastern Chinese stew, the hour or two before red-braised pork is reduced: all of it is time given to the collagen.

The curves also explain a common puzzle: a steak gets tougher the longer it cooks, but brisket gets softer. A steak has little collagen, so heating does only one thing to it, shrink the fibres and squeeze out water, and the more done it is the harder and drier it gets. Brisket has a lot of collagen; in the first hour it too gets tougher (the fibres shrink), and only after some point does the gain from melting collagen outweigh the loss from drying fibres, and the meat turns soft. If a piece tastes tougher halfway through the braise, you have not gone the wrong way; you are not there yet.

Several Chinese slow-heat methods can be placed on the same chart. *Dun* (stewing) is a lot of liquid and a low flame, the meat sitting whole in water in the nineties, which is chapter 1's boiling-water model. *Men* (covered braising) uses a tight lid and little liquid; steam and liquid carry the heat together, and the temperature is still held below boiling by the water. *Lu* (master-stock braising) is long, gentle heating in a seasoned stock, so that while the collagen melts, salt and spices diffuse into the meat. Red-braised pork is first fried, then braised for over an hour with soy sauce and sugar: the frying is for the flavour of the surface (Maillard), the braising is for the collagen. The principle is the same each time: not too hot, and enough time.

In the model, collagen melting depends only on temperature and time; it leaves out the difference between the inside and outside of a piece (conduction from chapters 1 and 2 has to heat the whole piece first), and the effects of acid, salt and enzymes. The two rule-of-thumb times are typical values; real meat varies a great deal with the cut, the animal's age and the breed. The water-loss curve is only an illustrative shape. For why the gelatin sets again when it cools, see [[why-jam-sets#ch7|Why Does Jam Set?, chapter 7]]. {.take}

## Sous vide: separating temperature from time {#ch5}

::: strings
toc: Sous vide: temperature apart from time
:::

Ordinary frying, roasting and boiling chase a moving centre with a temperature far above the target, so doneness is set by when you take the food off the heat; sous vide sets the water at the target temperature, so doneness is set by temperature, and time only has to be "long enough". {.law}

Go back to the chart in chapter 1. Cooking a steak meant to reach 57 °C with 100 °C water or a 170 °C pan means chasing the centre with something much hotter than the target, so by the time the centre gets there, the outer layers have long overshot: that is the grey ring. Much of a cook's skill is timing this: too early and the centre is raw, too late and the whole piece is overdone. Change the thickness, the starting temperature or the heat a little, and the time has to change with it.

What if you set the water at 57 °C? The centre can never go above 57 °C, and neither can the outer layers; however long it sits, the whole piece is the same doneness from edge to centre. This is **sous vide** (French for "under vacuum", because the food is usually sealed in a vacuum-packed bag and put in a temperature-controlled water bath). French chefs began using it for foie gras in the 1970s, and it later spread to restaurants and homes.

::: diagram dg-band keys=dg.band
cap: Figure 5. The temperature across the same steak at the moment its centre reaches 57 °C (schematic, not to scale). Left, seared in a hot pan: an outer ring has passed 70 °C and gone grey and dry, leaving only a pink stripe in the middle. Right, in a 57 °C water bath: almost the same from edge to centre.
aria: Schematic: on the left a pan-cooked steak's cross-section with a grey outer ring and pink centre, with a temperature curve below that is high at the edges and low in the middle; on the right a water-bath steak evenly pink with an almost flat temperature curve
pan: Hot pan
bath: 57 °C bath
target: target 57 °C
edge: edge
grey: grey ring
even: even to the edge
:::

The price is speed. In chapter 1's lab, choose "water bath": the centre of a 3 cm steak takes {=ch1.bath} minutes to reach the target, more than five times the {=ch1.water} minutes in boiling water. The reason is the temperature difference: when the centre is within the last few degrees of the water, the drive for conduction is only those few degrees, and the temperature creeps towards the water's exponentially. The square law still holds: in a 60 °C bath, for the centre to get within half a degree of the water takes {=ch5.near15} minutes at 1.5 cm thick, {=ch5.near3} minutes at 3 cm and {=ch5.near6} hours at 6 cm. The first column of every sous-vide timetable is the thickness.

Once temperature and time are separated, the two can be tuned apart. Temperature sets how far the muscle proteins shrink (the table in chapter 4); time sets how much collagen melts (chapter 4's model) and whether enough bacteria have been killed (chapter 9). There is also a gift of tolerance: in a hot pan one minute too long can take a steak from medium to medium-well; in a bath, half an hour more once the centre has reached the water's temperature changes nothing, because the temperature has topped out. The extra time only melts a little more collagen and kills a few more bacteria, and within a few hours does a steak almost no harm (left far too long, meat turns over-soft and mushy, which is another matter). So a sous-vide steak needs an hour or two at 55–57 °C, while collagen-rich cuts such as short ribs or beef tongue can sit at 57–60 °C for a day or two, giving "the colour of medium with the texture of a braise", a combination no pan can produce.

There are things sous vide does not do: it does not brown the surface or make it smell roasted, which needs a dry surface above about 140 °C (the Maillard reaction, for another essay), so the meat usually gets a very quick sear in a very hot pan after it leaves the bag. By then the centre is already at its target, and in a minute or two of searing heat cannot get far in, so the grey ring is thin.

Nor is the idea new; only the equipment is. Cantonese white-cut chicken (*bai qie ji*) and Shanghai's *bai zhan ji* are traditionally made by lowering a whole bird into boiling water and then turning the heat off or nearly off, letting a pot of water in the eighties and nineties poach the bird slowly, for silky skin and tender meat; the Japanese hot-spring egg sits in water at about 65 °C for half an hour or more. Both trade a water temperature below boiling for more even doneness. What the temperature-controlled bath adds is holding that temperature precisely, and daring to use 55–60 °C, a temperature once found only in hot springs. And because the temperature is low, safety rests entirely on time, which chapter 9 works out.

There is no new model in this chapter: the times come from chapter 1's slab model (with a bath heat transfer coefficient of 200) and from the moment, in chapter 9's run of the same model at 60 °C, when the centre is within half a degree of the water. The bath's circulating pump, air trapped in the bag and the shape of the meat all change the real times. {.take}

## Still cooking off the heat {#ch6}

::: strings
toc: Still cooking off the heat
:::

At the moment food leaves the heat, its outer layers are hotter than its centre and heat keeps flowing inwards; the centre rises a few more degrees, and how many depends on how big the difference between inside and outside was. {.law}

Recipes say to let a steak rest five minutes before cutting it, and to take a roast out a few degrees early. The reason is chapter 1's gold temperature curve: when the centre reaches its target, the outer ring is much hotter. Take the meat out of the pan and the surface starts losing heat to the air, but a centimetre or two below it, heat is still flowing towards the centre. The centre's temperature only starts to fall once that flow has passed. This is **carry-over cooking**.

How does meat lose heat on a board? Three ways: convection to the air, radiation to the kitchen walls, and evaporation of water from its surface. The first two are small, together about {=ch6.hConv} watts per square metre per degree; evaporation is the big one: on a wet surface at 70 °C the saturated vapour pressure of water is high, and the heat it carries off, in the same units, is about {=ch6.hEvap}. The "steam" rising from meat just out of the pan is this cooling at work. The model computes evaporation by the analogy between heat and mass transfer (the same thin layer of air carries both heat and water vapour away), with the vapour pressure from the same formula as chapter 7.

::: lab ch6-model
model.title: Off the heat: how much more the centre rises
model.how: Pick a heating method and drag the thickness and the pull temperature. Before the shading the meat is heating; the vertical line is when it leaves the heat; inside the shading it rests on a board for thirty minutes. Gold is the centre, red the surface, and the red dot the centre's highest temperature.
ctl.med: Heating method
ctl.l: Thickness
ctl.p: Pull at a centre of
cv.aria: Centre and surface temperature during heating and resting, with a vertical line at the moment the meat leaves the heat
cv.x: minutes
cv.y: temperature (°C)
cv.off: off the heat
cv.s: surface
cv.c: centre
read.c: Heating took
read.pk: Centre peaks at
read.r: Rise after the heat
read.tp: Time to the peak
say.small: {m}: off the heat the centre rises only <em>{r}</em> more, to {p}. Gentle heat leaves a small difference between inside and outside, and little carry-over.
say.big: {m}: off the heat the centre still rises <em>{r}</em>, reaching {p} after {t}. To end at a given doneness, take it off that many degrees early.
:::

A 3 cm steak seared in a hot pan and pulled at a centre of 52 °C: in the model the centre climbs to {=ch6.panPeak} °C after {=ch6.panTp} minutes, a rise of {=ch6.panRise} degrees. The same steak cooked slowly to 52 °C in a 110 °C low oven (taking {=ch6.lowCook} minutes, against {=ch6.panCook} in the hot pan) rises only {=ch6.lowRise} degrees. A 10 cm roast cooked for about {=ch6.roastCook} hours in a fan oven to 50 °C rises about {=ch6.roastRise} degrees and only reaches its peak some {=ch6.roastTp} minutes after leaving the oven: the bigger the piece, the more heat is stored in its outer layers and the slower it reaches the centre.

Carry-over also says something about thermometers: put the tip in the thickest, slowest point. A little off and you read the outer layers, several degrees hotter than the centre; in a hard-seared steak, half a centimetre from the centre can be five degrees or more off, which is chapter 1's steep gold line. Once it is in, keep watching for a minute or two after the meat leaves the heat: if the reading is still rising, the carry-over has not finished.

So the carry-over is not a fixed "five degrees"; it is set by how you heated the meat. A hot, fast sear makes a big difference between inside and outside and a big carry-over; the "reverse sear", a low oven first and a blast of heat at the end for colour, makes a small difference and a small carry-over, and doneness is easier to control. Cantonese white-cut chicken uses the same idea: the heat is turned off once the water boils, and the bird poaches in the hot water, warmed not by the flame but by a pot of water handing it heat slowly, so the skin never overcooks and the meat by the bone finishes cooking on carry-over.

For a big roast the model's carry-over is about what cooks report; for a fast-seared steak it is too large: the usual figure for a thick steak is three to five degrees. The model holds both faces against the pan, with the surface at 100 °C throughout, which is harsher than a real pan heating one face at a time; it also leaves out the edges of the meat and the plate underneath. Without evaporation the same steak would rise {=ch6.panNo} degrees, so on the board most of the cooling is evaporation. As for "resting lets the juices redistribute, so less runs out when you cut it", there is something in it (the juices thicken as the meat cools), but the measured difference is smaller than recipes suggest, and I leave it there. {.take}

## The pressure cooker and the mountains {#ch7}

::: strings
toc: Pressure cookers and altitude
:::

The boiling point of water moves with pressure: at low pressure water boils below 100 °C and food cannot get any hotter; at high pressure water does not boil until 120 °C, and food cooks at 120 °C. {.law}

Cook noodles in Lhasa and the water boils but the noodles never quite cook through; boil eggs at seven or eight thousand metres, as climbers do, and however long you wait the whites never turn firm. The flame is not too weak; the water cannot get hotter. Once water boils, any extra heat goes into turning it into steam, and the temperature stays put at the boiling point. And the boiling point depends on the pressure: the harder the gas above the surface presses down, the harder the molecules in the liquid must jiggle to escape (why pressure sets the boiling point is in [[how-a-heat-pump-moves-heat#ch1|How a Heat Pump Moves Heat, chapter 1]], which uses refrigerants, but the reasoning is the same).

The higher you go, the less air is overhead and the lower the pressure. By the International Standard Atmosphere, the pressure at Lhasa's 3,650 metres is about {=ch7.p3650} kPa, less than two-thirds of sea level. By the Antoine equation for water (an empirical formula for water's saturated vapour pressure against temperature), water boils at {=ch7.b1000} °C at 1,000 metres, {=ch7.b2000} °C at 2,000, {=ch7.b3650} °C in Lhasa, {=ch7.b5000} °C at 5,000 metres and {=ch7.b8849} °C on the summit of Everest.

::: diagram dg-alt keys=dg.alt
cap: Figure 6. Altitude and boiling point (computed from the International Standard Atmosphere and the Antoine equation for water; the mountain is schematic). The higher you go, the cooler boiling water is; a pressure cooker adds about one atmosphere inside the pot and brings the boiling point back up to about 120 °C.
aria: Schematic: a mountain profile from sea level to the summit of Everest with the boiling point of water marked at several heights; a pressure cooker at bottom right marked with its boiling point
sea: sea level 100 °C
mid: 2,000 m {=ch7.b2000} °C
lhasa: Lhasa {=ch7.b3650} °C
everest: Everest {=ch7.b8849} °C
cooker: Pressure
cookerT: cooker {=ch7.cooker} °C
:::

How much do these few degrees matter? Ask the models of the earlier chapters. Chapter 3's egg: in Lhasa, "white set" takes {=ch7.lhasaSoft} minutes, a good deal longer than the {=ch3.soft} minutes at sea level, and hard-boiled takes {=ch3.lhasaHard} minutes. On the summit of Everest boiling water is only {=ch7.b8849} °C, ten degrees below the 80 °C at which egg white firms, so the white never sets hard. Chapter 4's braise: in Lhasa's boiling water a pot of beef takes {=ch7.lhasaH} hours to become tender, against {=ch4.t95} hours at a 95 °C simmer at sea level. Eight or nine degrees make nearly twice the time; that is Arrhenius' exponential at work. Rice too: the starch in a grain has to take up water and be heated above sixty or seventy degrees to "gelatinise", the starch granules swelling until the hard core of the raw grain softens (different varieties gelatinise at different temperatures). With a lower boiling point both the water uptake and the gelatinisation are slower, and rice at altitude is often undercooked in the middle.

The **pressure cooker** goes the other way: seal the lid, the steam cannot escape, the pressure inside rises and the boiling point with it. In 1679 the French physicist Denis Papin built the first such vessel, his "steam digester". The weight or valve on a modern stovetop pressure cooker commonly holds about 100 kPa (about one atmosphere) above the outside, and the water inside boils at about {=ch7.cooker} °C; some electric pressure cookers run lower, and at 70 kPa above the outside that is about {=ch7.cooker70} °C. Use the same pressure cooker in Lhasa and the inside reaches about {=ch7.cookerL} °C, still much hotter than an open pot on the plains. And by chapter 4's model again, at {=ch7.cooker} °C beef is tender in only about {=ch7.cookerMin} minutes. Nearly all of a pressure cooker's speed comes from those extra twenty degrees.

A rice cooker on the plains is also working against the boiling point: a temperature-sensitive switch flips it to "keep warm" as soon as the water at the bottom is gone and the temperature shoots past 100 °C, so in the circuit's terms "the rice is done" means "there is no free water left in the pot". At altitude, where water boils below 90 °C, the same rice needs longer, a little more water, or simply a pressure rice cooker.

The pressure itself does not "crush" the meat tender: one atmosphere is a small force for meat, and the water in it is almost incompressible. Only the temperature acts. For the same reason a pressure cooker is no use for steak: a steak wants a centre at 57 °C, and chasing it with 120 °C only toughens the outside more; it helps with things rich in collagen or needing long heating, such as brisket, trotters, dried beans and brown rice.

The pressure is from the International Standard Atmosphere; real weather moves it by a per cent or two from day to day, and the boiling point by a few tenths of a degree; pressure-cooker valves vary by brand. The Antoine equation holds only for pure water; a broth with salt and sugar boils a little higher. A kernel of popcorn is a small pressure cooker of its own; see [[why-popcorn-pops#ch2|Why Does Popcorn Pop?, chapter 2]]. The stronger a syrup is, the hotter it boils; see [[why-jam-sets#ch5|Why Does Jam Set?, chapter 5]]. {.take}

## Does a microwave heat from the inside? {#ch8}

::: strings
toc: Does a microwave heat from inside?
:::

A microwave does not heat from the centre outwards; it puts its energy into a layer one or two centimetres below the surface, and further in, heat still has to be conducted. Small pieces seem to heat "inside and out at once" only because they are thin. {.law}

The microwave oven was an accident. In the mid-1940s Percy Spencer, an engineer at the American company Raytheon, was working on magnetrons for radar when he noticed that a chocolate bar in his pocket had melted; he went on to try popcorn kernels and an egg, and the popcorn popped and the egg exploded. A few years later the first commercial microwave oven appeared, taller than a person. Today it is in almost every kitchen, and what people say about how it heats is often wrong.

One common claim is that "a microwave heats from the inside out". Another is that "microwaves are tuned to the resonant frequency of water molecules". Both are wrong. A household microwave runs at 2.45 GHz, a wavelength of about 12 cm; water molecules, small electric dipoles, turn to follow the reversing field but always lag, held back by their neighbours, and in that tugging the field's energy becomes heat, which is **dielectric heating**. It is not a resonance: liquid water absorbs over a very wide range of frequencies, and 2.45 GHz is mainly a band set aside for industrial, scientific and medical use (more in [[what-travels-through-empty-space#ch7|What Travels Through Empty Space, chapter 7]]).

The more strongly something absorbs, the less deeply the waves get in. As microwaves enter meat their power falls by the same fraction over each step of distance; the depth at which it has fallen to about a third is the **penetration depth**, which for watery foods such as raw meat is about one to two centimetres at this frequency (varying quite a bit with the meat and its temperature). This page takes 1 cm. So most of the energy is deposited in the outer centimetre or two.

::: diagram dg-micro keys=dg.micro
cap: Figure 7. Microwaves entering a piece of meat from both faces, the power falling exponentially (the gold line is the power absorbed per unit volume; schematic). The outer layers within the penetration depth absorb most of the energy, and the middle is heated mainly by conduction from them.
aria: Schematic: microwaves entering a piece of meat from both sides, a pale absorbing layer on each side, and below a curve of absorbed power that is high at both edges and low in the middle
d: penetration ≈ 1 cm
cond: middle: still conduction
p: absorbed power: high at edges
wave: 2.45 GHz microwaves
:::

Take chapter 1's slab solver and treat the microwave as a heat source inside the meat: a 500 g piece 4 cm thick, absorbing 500 watts (about what a microwave rated at eight or nine hundred watts actually puts into the food), half through each face, spread by a 1 cm penetration depth. The outer centimetre absorbs {=ch8.outer}% of each face's power. After 2 minutes the model's surface is at about {=ch8.surf} °C, a centimetre in about {=ch8.at1} °C, and the centre only {=ch8.centre} °C. Give a thin 1.5 cm piece the same power and time and its centre reaches {=ch8.thin} °C: only when it is thin enough for the two absorbing layers to meet is it really heating "inside and out at once".

Why, then, is microwaved food sometimes scalding in the middle and cool outside? One reason is that the surface is evaporating, carrying heat away as chapter 6's meat did, and the air in a microwave is cool, unlike an oven's, which keeps feeding the surface heat. Another is that some foods (filled buns and pastries, say) have fillings with more water and fat than the casing, which absorb more. The waves in the oven also form standing waves, with hot and cold spots about half a wavelength (6 cm) apart, which is what the turntable is for. Thawing is the worst case: ice absorbs far less than liquid water, so the first patch to melt absorbs more energy, which makes it hotter, which makes it absorb more, and one spot is cooked while the next is still frozen. Hence the defrost setting's "on a little, off a little": the off periods let conduction share out the hot spots' heat to the ice.

The usual advice for reheating leftovers follows from this. Spreading the food out with a gap in the middle makes the "thickness" smaller, so the two absorbing layers meet; stirring halfway mixes the hot outside with the cool inside, doing conduction's job for it; a lid keeps the steam from the surface in the bowl, so it carries away less heat and the hot vapour warms the cold spots. Letting it stand a minute or two before eating is chapter 6's carry-over: extra heat in the outer layers moves inwards and the temperature evens out.

The model reduces microwave absorption to exponential decay from both faces with a fixed 1 cm penetration depth; it has no standing waves, no focusing at edges and corners, no thawing and no evaporation. Real absorption varies a great deal with temperature, salt content and the food's shape. {.take}

## Killing bacteria is temperature times time {#ch9}

::: strings
toc: Killing bacteria: temperature times time
:::

Bacteria die logarithmically when heated: at a given temperature, nine-tenths die over each fixed stretch of time (the D-value); each fixed step up in temperature (the z-value) cuts that stretch to a tenth. So "what temperature is safe" has no single answer; the answer is a curve of temperature against time. {.law}

The usual saying is that chicken is safe once its centre reaches 74 °C. The US Food and Drug Administration's Food Code does give 74 °C (165 °F), "instantaneous", for poultry. Yet sous-vide chicken breast from a water bath at about 60 °C is also considered safe. The two do not contradict each other, because the amount of killing depends on time as well as temperature.

Heated bacteria do not all die at once at some temperature; every second, a fixed fraction of them dies, like radioactive decay. Suppose at 60 °C nine-tenths die every 4 minutes, leaving a tenth; another 4 minutes leaves a tenth of a tenth; after 20 minutes a hundred-thousandth is left, a "5-log reduction". That "time for nine-tenths to die" is the **D-value**. Raise the temperature and the D-value shrinks fast: each **z-value** of extra degrees cuts it to a tenth. This is Arrhenius' exponential again ([[activation-energy#step2|Activation Energy]]), only the food industry is used to writing it in base 10 (for exponentials and logarithms, see [[exponents-logarithms|Exponents and Logarithms]]).

The US Department of Agriculture's Food Safety and Inspection Service (USDA-FSIS) has published a time–temperature table for poultry: how long each temperature must be held for a 7-log reduction in Salmonella (one in ten million left). As I remember it, the table gives a little over twenty minutes at 60 °C, with the time falling tenfold for every five or six degrees, the exact figures depending on fat content; the official table is the authority. This page takes 26 minutes for 7 logs at 60 °C, so D₆₀ ≈ {=ch9.D60} minutes, with z = {=ch9.z} °C. By these two numbers, 55 °C needs {=ch9.h55} hours, 60 °C {=ch9.h60} minutes, 63 °C {=ch9.h63} minutes, 65 °C {=ch9.h65} minutes, and 74 °C only about {=ch9.h74} seconds, which is where "74 °C instantaneous" comes from.

But all of these are times "after the centre has reached the temperature". Put a thick chicken breast into a 60 °C bath and its centre first spends a good while coming up. So chapter 1's slab model computes the centre's temperature curve, and the log reductions killed each second are added up along that curve.

::: lab ch9-model
model.title: Sous-vide chicken breast: how long is enough?
model.how: Drag the bath temperature and the thickness of the breast. Gold is the centre temperature (left axis), green the log reductions accumulated at the centre (right axis), the green dashed line 7 logs. The blue dashed line is the water temperature.
ctl.t: Bath temperature
ctl.l: Breast thickness
cv.aria: Centre temperature of a chicken breast and accumulated log reductions over time, with a dashed line at 7 logs
cv.x: minutes
cv.y: centre temperature (°C)
cv.y2: logs
cv.c: centre temperature
cv.l: 7 logs
read.d: D-value at this temperature
read.h: Hold once the centre is there
read.n: Centre within half a degree
read.s: Centre reaches 7 logs
say.ok: {T}: counting from a cold breast going in, the centre has accumulated 7 logs after <em>{s}</em>; just coming up to temperature takes {n}.
say.long: {T}: <em>{s}</em>. At such a low temperature the time stretches out, and bacteria in the bag have a chance to multiply during the first hours of heating.
say.low: {T}: too low. Below about 55 °C some bacteria are not killed and may slowly grow; extrapolating D and z values is not reliable here.
:::

A cold chicken breast 3 cm thick in a 60 °C bath: the centre takes {=ch9.near60} minutes to come within half a degree of the water, and reaches 7 logs after {=ch9.safe60} minutes, a little sooner than "come up to temperature, then hold for {=ch9.h60} minutes", because in the last stretch of its climb the centre is already killing at 58 or 59 degrees. Set the bath at 65 °C and the whole thing takes only {=ch9.safe65} minutes. So a sous-vide safety table, like its doneness table, is laid out by two things: thickness and temperature.

Writing killing as "temperature times time" explains several everyday things. Pasteurising milk used to mean holding it at about 63 °C for half an hour; today it is usually about 72 °C for some fifteen seconds, and the two are designed to kill about as much. Canned food is processed at 121 °C for several minutes or more, aimed at the far more heat-resistant spores of *Clostridium botulinum*, whose D-value is much larger. A whole steak has bacteria on its surface but is essentially sterile inside, which is why a steak seared outside and rare inside is widely accepted; minced meat mixes the surface bacteria into the middle, which is why burgers are held to a higher centre temperature.

Eggs work the same way. Salmonella is sometimes inside the egg (carried in from the hen's oviduct), so soft-boiled eggs, hot-spring eggs and raw egg on rice carry a small risk, and advice for pregnant women, the elderly and small children is usually more cautious. Some countries sell "pasteurised eggs", held in their shells in water at about 57 °C for an hour or more: by the D-values that kills enough bacteria, without reaching the temperature at which the white visibly sets. This is chapter 3 crossing this chapter: the same temperature is "not cooked yet" to the proteins and "slowly dying" to the bacteria.

The same logarithmic thinking, run the other way, says why food should not sit somewhere warm for long. Between about 5 °C and 55 °C many bacteria not only survive but multiply, doubling every few tens of minutes when conditions suit them; ten doublings is a thousandfold. So food-safety guidance usually says cooked food should either be kept hot or cooled quickly, and put in the fridge spread thin and in small portions, which is chapter 2's square law again, getting the centre through that range of temperatures fast.

The D and z values here are illustrative numbers taken from memory, of the same order as the USDA-FSIS poultry table; real values vary with the strain, fat, salt and acidity, and in practice your local food-safety authority's tables are the ones to use. The model looks only at the centre; it leaves out the warming of the bag, temperature swings in the bath, and toxins some bacteria may have made before heating. This chapter explains a mechanism; it is not food-safety advice. Disinfecting tap water follows similar arithmetic, with the concentration of disinfectant in place of temperature; see [[how-tap-water-reaches-you#ch4|How Water Treatment and Water Towers Work, chapter 4]]. Cold is different: it kills few bacteria and mostly slows them down; see [[why-food-goes-bad#ch3|Why Does Food Spoil?, chapter 3]]. {.take}

## The frontier (December 2026): more even heat, thermometers that predict {#ch10}

::: strings
toc: Frontier: even heat, predicting thermometers
:::

The physics of the earlier chapters has been clear for decades; what is still moving is how to use it at home: how to get heat in more evenly, and how to know the temperature inside without cutting. {.law}

Neither the heat equation nor the setting temperatures of proteins are new. Two things are. One is measuring: cheap digital thermometers and wireless probes left in the meat let home cooks see the centre temperature for the first time. The other is computing: an app takes the probe's readings and runs a conduction equation like those of chapters 1, 2 and 6 forwards, predicting when the food will be done and how far it will rise off the heat. And heating itself is changing: some try radio-frequency sources in place of the microwave's magnetron, and some alternate hot and cool water to serve the two different "doneness" temperatures in an egg.

Before looking at anything new, let me check the kitchen's most widespread claims against the books. The models of the previous nine chapters can test several of them.

- **Holds up: thickness sets the time, by the square.** Chapter 2's model and the dimensional argument both say so, and sous-vide timetables are laid out this way; only thin meat in an oven needs a discount. {#l1}
- **Holds up: doneness is the centre temperature.** The setting temperatures of proteins can be measured in a lab, and sources differ by only a degree or two (chapters 3 and 4). {#l2}
- **Conditional: rest meat after cooking.** Carry-over is real, but how much it rises depends on how the meat was heated, anywhere from two or three degrees to ten (chapter 6); the claim that "resting lets the juices flow back" has measured effects smaller than recipes suggest. {#l3}
- **Conditional: 74 °C is the safe temperature.** That is the "instantaneous" point; lower temperatures held longer work too (chapter 9). {#l4}
- **Does not hold: a hot sear "seals in the juices".** The idea goes back to the German chemist Justus von Liebig in the nineteenth century. A seared surface is not waterproof, and measurements find that seared meat does not lose less water; the sear's value is flavour (the Maillard reaction), not moisture. {#l5}
- **Does not hold: a microwave heats from the inside out, by resonating with water molecules.** It deposits its energy in the outer centimetre or two, and it is not a resonance (chapter 8). {#l6}
- **Does not hold: a pressure cooker "crushes" meat tender.** What does the work is the extra twenty degrees (chapter 7). {#l7}

Next, a few things at the frontier, each dated and in three groups: established facts, things demonstrated, and one party's claims. All the facts in this chapter come from the model's own knowledge, not re-checked; the original sources are the authority for dates and details.

### Established {#h.est .sub3}

- In May 2011 the US Department of Agriculture lowered its recommended centre temperature for whole cuts of pork from 71 °C to 63 °C (145 °F), the same as whole cuts of beef and lamb, and added a 3-minute rest to its advice for all whole cuts of red meat; the rest writes chapter 6's carry-over and chapter 9's "temperature times time" into the standard. {#e1}
- The US Food and Drug Administration's Food Code (2022 edition) gives pairs of time and temperature: poultry 74 °C instantaneous, minced meats 68 °C for 17 seconds, whole cuts of meat and fish 63 °C for 15 seconds, and for whole roasts it allows combinations of lower temperature and longer time. This is "killing is temperature times time" written into regulation. {#e2}
- Sous-vide timetables ordered by thickness and growing by the square law are standard practice in professional kitchens; Douglas Baldwin's review "Sous vide cooking: A review" (International Journal of Gastronomy and Food Science, 2012) uses the same method as chapters 5 and 9 of this page, the conduction equation plus D and z values. {#e3}

### Demonstrated {#h.demo .sub3}

- Periodic cooking of eggs: an Italian research group reported in Communications Engineering in February 2025 that switching an egg between boiling water and water at about 30 °C every two minutes, for 32 minutes in all, keeps the white below the 80 °C at which it firms while the yolk settles in the sixties, giving a texture they judged better than an ordinary soft-boiled or sous-vide egg, with more of some nutrients retained. This is chapter 3's two temperatures handled separately: using conduction's "time constant" to tune the outer layers and the centre apart. They too computed with a conduction model first, then ran the experiment. I write these details from memory; the paper is the authority. {#d1}
- Predicting the finish time from a conduction equation and the centre temperature is now common in meat-thermometer apps: the centre-temperature curve from the probe, plus the thickness of the meat, can be extrapolated the way chapters 2 and 6 do. {#d2}

### Claimed {#h.claim .sub3}

- Some appliance makers began, from around 2019, to sell ovens or microwave appliances heated by solid-state radio-frequency sources rather than magnetrons, claiming that by adjusting frequency and phase to where the food is and what state it is in, they heat more evenly. For the claimed evenness I know of no independent comparative measurement. {#c1}
- Makers of wireless meat probes claim their algorithms predict "how far it will rise off the heat" to within a degree or two. Chapter 6's model shows this is possible in principle, because carry-over is set by the temperature gradient at the moment the meat leaves the heat; but a probe measures only one or two points, and whether the whole gradient can be inferred from them depends on the algorithm; independent tests are few. {#c2}

## Closing: estimating the time for a food you have never cooked {#ch11}

::: strings
toc: Closing: timing a new food
:::

{.qs}
- **Find the thinnest direction first.** For a steak it is the thickness, for a whole chicken the thickest part between thigh and breast, for a fish the thickest part of its back. Time follows that dimension, not the weight (chapter 2). {#q1}
- **Scale by the square or in proportion?** With water, steam or a hot pan the surface is pinned near 100 °C: twice as thick, four times as long. For thin food in an oven the surface takes heat slowly: twice as thick, two to three times as long (chapters 1 and 2). Scaling from a recipe you trust beats estimating from scratch. {#q2}
- **Doneness is the centre temperature, not the time.** A thermometer beats every recipe: for eggs, the table in chapter 3; for meat, the table in chapter 4; for brisket or trotters, where collagen has to melt, it is temperature times time (chapter 4). {#q3}
- **Pull early and count the carry-over.** A few degrees early for a hard sear, more for a big roast, hardly at all for gentle heat (chapter 6). {#q4}
- **At altitude, or with a pressure cooker, change the temperature before the time.** Every few degrees off the boiling point adds a good deal of braising time; a pressure cooker's extra twenty degrees turn hours into minutes (chapter 7). {#q5}
- **Count safety at the slowest point.** Killing depends on how long the coldest point, the centre, stays at what temperature; thick pieces, cold starts and cool water all need more time. When in doubt, look up your local food-safety authority's tables (chapter 9). {#q6}

An example: a pork neck you have never cooked, 5 cm thick, to be roasted to a centre of 63 °C. You have a reliable recipe for a 2.5 cm pork chop: 25 minutes in the oven. Twice the thickness, and an oven sits between "times two" and "times four"; for this case chapter 2's model in a fan oven gives a factor of {=ch11.ratio}, so start by estimating about {=ch11.est} minutes. Pork neck has some sinew, so allow a little more. Chapter 6's model says that meat this thick, taken out of a fan oven at a centre of {=ch11.pull} °C, will carry over to about {=ch11.peak} °C as it rests, so take it out about ten degrees early. And confirm with a thermometer, not a clock. {#ex}

In one sentence: heat moves into food layer by layer by conduction, and the time grows with the square of the thickness; "done" is a temperature, while "tender" and "safe" are temperature times time; so measure the thickness, choose the temperature, and the time follows. {#sum .sum}

::: footer
**Sources.** H. McGee, *On Food and Cooking: The Science and Lore of the Kitchen* (revised edition, Scribner, 2004): the setting temperatures of proteins in eggs and meat, collagen and gelatin, cooking at altitude. N. Myhrvold, C. Young and M. Bilet, *Modernist Cuisine* (2011): conduction and cooking time, sous vide, carry-over. J. Kenji López-Alt, *The Food Lab* (W. W. Norton, 2015): the reverse sear, carry-over and resting. D. E. Baldwin, "Sous vide cooking: A review", International Journal of Gastronomy and Food Science 1 (2012): sous-vide heating times and pasteurisation. Y. A. Çengel and A. J. Ghajar, *Heat and Mass Transfer* (McGraw-Hill): series solutions for the slab and sphere, the Biot number, ranges of heat transfer coefficients, the heat and mass transfer analogy. J. Fourier, *Théorie analytique de la chaleur* (1822). Charles Williams' egg formula (as reported in the British press). The USDA-FSIS time–temperature table for Salmonella in poultry; the USDA's 2011 press release on pork temperatures; the FDA Food Code 2022. Antoine constants for water and the International Standard Atmosphere (standard engineering-handbook values). Notes item by item, and what was not checked, are in this page's BRIEF.md.

**Models.** Chapters 1, 2, 5, 6, 8 and 9 use one finite-volume conduction solver (slab, cylinder or sphere; implicit Euler; a convective surface boundary; no cell above 100 °C, any excess heat counted as evaporation). Meat: conductivity 0.46 W/(m·K), density 1,050 kg/m³, specific heat 3.5 kJ/(kg·K); egg: 0.54, 1,035, 3.6. Surface heat transfer coefficients: boiling water 600, steam 1,500, a pan flipped often taken as 170 °C and 150 (an effective value), fan oven 180 °C and 35, still oven 180 °C and 20, low oven 110 °C and 18, water bath 200 (all W/(m²·K)). Chapter 3: a sphere of equal volume, the yolk a third of the weight. Chapter 4: collagen as a first-order reaction, the Arrhenius parameters fixed by two points, "nine-tenths melted after 2.5 hours at 95 °C and 48 hours at 60 °C"; water loss an S-curve from 5% to 35% centred at 62 °C. Chapter 6: resting with convection 5 and radiation 6, plus evaporation by the Lewis analogy, in a 22 °C kitchen at 50% relative humidity. Chapter 7: the Antoine equation (two sets of constants) and the International Standard Atmosphere. Chapter 8: a heat source decaying exponentially from both faces with a 1 cm penetration depth. Chapter 9: D₆₀ = 26/7 minutes, z = 5.6 °C, integrated along the centre temperature. All parameters are typical values chosen for the model. This essay was written by Claude (Anthropic's AI).
:::
