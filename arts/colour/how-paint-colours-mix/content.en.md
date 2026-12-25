---
lang: en
title: What Colors Make Brown or Purple? How Paint Really Mixes
desc: Purple needs a bluish red and a blue, plus white. Brown is a dark orange. Why yellow and blue paint give green when lights don't, with six labs to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.um: {v} µm
sep: , 
never: never
ultra: Ultramarine is this model's weak spot. The measured film of the pure paint, on white card, is a far stronger blue than the one drawn here (difference {n}); pale tints fit well.
cv.nm: wavelength, nm
cv.refl: light sent back, %
p.ChromeYellowOtero: Lemon yellow
p.ChromeYellow: Chrome yellow
p.Minium: Red lead
p.Vermillion: Vermilion
p.Cochineal: Cochineal red
p.EmeraldGreen: Emerald green
p.ViridianGreen: Viridian
p.CobaltBlue: Cobalt blue
p.UltramarineBlue: Ultramarine
p.PrussianBlue: Prussian blue
p.ZincWhite: Zinc white
p.BoneBlack: Bone black
w.purple: purple
w.pink: pink
w.orange: orange
w.brown: brown
w.olive: olive
w.tan: tan
w.crimson: crimson
w.red: red
w.yellow: yellow
w.yellowgreen: yellow-green
w.green: green
w.bluegreen: blue-green
w.blue: blue
w.nearblack: near black
w.nearwhite: near white
w.grey: grey
:::

# What Colors Make Brown or Purple? {#hero}

::: strings
kicker: Art · Colour · A hands-on essay
:::

Red and blue should make purple, yet your red and blue made mud.<br>What did the paint know that the colour wheel didn't? {.sub}

**Purple** comes from a red that leans towards blue, such as crimson or magenta, plus a blue and usually some white. An orange-leaning red gives a dull grey-violet instead. **Brown** is a dark orange: add a little black or blue to orange, or mix red with green. The name on the tube doesn't settle the result. What counts is which parts of the light each paint swallows and which it throws back. {.lead}

You need no physics; each term is explained when it first appears. The labs run on real paint films that a museum research team measured and published. Mixtures of two coloured paints are the model's predictions, and the page marks them as such. Colours on your screen are approximations, so every swatch also has a name and a number. The essay was written by an AI from sources that I opened; where I read only an abstract, it says so. {.note}

## Why do yellow and blue make green in paint but not on a screen? {#ch1}

::: strings
toc: Why yellow and blue make green
:::

A paint mixture sends back mainly the light that both paints spare. Yellow and blue paint often both spare some green. Lights simply add up, and yellow light plus blue light heads for white. {.law}

Take a yellow paint. It swallows blue and violet light and sends back the rest: green, yellow, orange, red. A blue paint swallows most of the red and yellow. Stir the two together, and light on its way through meets grains of both. What gets out again is what neither took, and that is a band in the middle: green.

::: diagram dg-green keys=dg.green
cap: Figure 1. Four parts of lemon yellow and one part of cobalt blue. At 530 nm, in the green, yellow sends back {=ch1.y530}% of the light, blue {=ch1.b530}%, and the mixture {=ch1.m530}%. At 450 nm the mixture is down to {=ch1.m450}% and at 600 nm to {=ch1.m600}%, so a green hump is left. (The rise at the far right hardly matters: the eye barely sees light near 700 nm.) The mixture is predicted, not measured.
aria: Line chart of light sent back against wavelength from 400 to 700 nanometres. Yellow is low in the blue and high from green to red; blue is highest in the blue and low in the middle; the mixture has a hump in the green near 520 nanometres
t: Light sent back by paint
y: % of the light
x: wavelength, nm
k1: Lemon yellow
k2: Cobalt blue
k3: The mixture (predicted)
:::

On a screen nothing swallows anything. A yellow patch is red and green subpixels glowing side by side ([[inside-a-phone#screen|inside a phone screen]]). Add blue and all three glow, which looks white, or grey if they are dim. [[what-colour-is#ch3|What Colour Is]] compares adding light with stacking clear inks. This essay takes the next step, to thick paint full of grains.

::: lab ch1-model
model.title: Stir two paints, or only put them side by side
model.how: Pick two paints and drag the share of the second. The page works out the stirred mixture and, for comparison, the same paints as tiny dots seen from far away, where your eye averages the light.
ctl.a: First paint
ctl.b: Second paint
ctl.s: Share of the second
ctl.c: Third paint
ctl.t: Share of the third
cv.aria: Four labelled swatches (first paint, second paint, stirred mixture, dots side by side) above a chart of the light each sends back at every wavelength
cv.a: first
cv.b: second
cv.mix: stirred
cv.dots: dots
read.mix: Stirred together
read.dots: As fine dots
read.l: Lightness, stirred / dots
read.kind: What this rests on
kind.one: a measured paint
kind.fit: worked out from its measured mixtures
kind.pred: a prediction
kind.grey: a kind that was measured
say.one: Only {p} is left, so stirring and dotting give the <em>same</em> result: {w}, lightness {l}.
say.pred: {m}: stirred, the model predicts <em>{w}</em> at lightness {l}. As fine dots the same paints look {v} at lightness {k}. Nobody measured this mixture for this data set.
say.grey: {m}: stirred, this comes out <em>{w}</em> at lightness {l}; as fine dots, {v} at lightness {k}. One colour with white or black is the kind of mixture the team did measure.
:::

**Lightness** runs from 0, black, to 100, white, in steps that look roughly equal. At the start, 3 parts of Prussian blue in 100 turn lemon yellow into a green of lightness {=ch1.g}. Averaging the light would leave it yellow, at {=ch1.d}. Now drag the share up: with half and half, the mixture is nearly black, because Prussian blue is so strong.

Painters knew this long before anyone could measure it. In 1664 Robert Boyle wrote that blue and yellow make “a huge Variety of Greens”. He also warned that “'tis not every Yellow and every Blew that being mingl'd will afford a Green”, though he was thinking of pairs that alter each other chemically.

The dots stand for anything that averages light: a spinning disc, a distant mosaic. The colour names come from borders I drew myself, and near a border two people would disagree. {.take}

## Where does the light go inside paint? {#ch2}

::: strings
toc: Where the light goes
:::

Light in paint wanders from grain to grain. At each step it can be thrown in a new direction or swallowed. The colour of a thick layer depends on the ratio of the two. {.law}

Paint isn't a sheet of coloured glass. It is a crowd of fine grains held in oil or another binder. A little light bounces off the top, still white. The rest goes in and zigzags. Some comes out again after a few turns, and some never does.

::: diagram dg-light keys=dg.light
cap: Figure 2. Three fates of light in paint. The light that wanders and comes out again carries the colour. Schematic; real grains are far smaller and a path has many more turns.
aria: Cross-section of a paint layer with grains on a board. One ray bounces off the surface, one zigzags between grains and leaves, one ends inside the layer
a: Bounces off
b: Wanders out
c: Swallowed
d: the board underneath
:::

In 1931 Paul Kubelka and Franz Munk turned this into two numbers per paint and wavelength: **absorption** (how readily light is swallowed) and **scattering** (how readily it is turned back). For a layer too thick to see through, only their ratio matters. The usual rule for mixtures was added in 1940 by D. Duncan: add up the absorptions and scatterings, each weighted by its share. Then work out the colour. **Mix the causes, not the colours**: that is the whole trick, and the reason a mixture can look unlike either parent.

Does it work? In 2018 a Dutch team published films of historical oil paints, each spread 100 µm thick, about as thick as a sheet of paper, on a black and white card. I fitted the two numbers for twelve paints to part of the films. I kept back eleven films, all of a colour mixed with zinc white, and asked the model to predict them.

::: diagram dg-check keys=dg.check
cap: Figure 3. How far the prediction lands from the measured colour of a film the model never saw. Zero would be a perfect hit. The long bars show what you get by simply averaging the light of the two paints. An eleventh film, a second one with Prussian blue, misses by {=ch2.g2}.
aria: Bar chart for ten paints mixed with zinc white. The model's errors run from about 1 to 9, the errors of plain averaging from about 29 to 68
t: Miss against ten unseen films
km: Absorption and scattering
av: Averaging the light
:::

The model misses by {=ch2.lo} to {=ch2.hi} and averaging by {=ch2.alo} to {=ch2.ahi}. These are **colour differences**: the distance between two colours on a scale where, by my own cut-offs, below 2 is hard to see and below 5 is close.

There are weak spots. **Ultramarine** fits worst: its pure film is {=ch2.ultra} away from the model, and the team itself found no conclusive explanation for that paint's odd behaviour. And no film in the set mixes two coloured pigments. The step from “colour plus white” to “yellow plus blue” rests on a theory in common use for paint, not on this data. I found no test of stirred pairs of coloured paints that I could open (chapter 10), so read those colours as predictions. The model also ignores gloss, brush marks and drying. The green, red and blue on porcelain come about differently; see [[how-porcelain-is-made#ch9|How Is Porcelain Made?, chapter 9]]. {.take}

## What colours make purple? {#ch3}

::: strings
toc: What makes purple
:::

Purple needs paints that spare both ends of the spectrum, blue and red. A bluish red with blue and some white does that. An orange-red swallows the blue end, so it spoils the purple. {.law}

Vermilion is a splendid red, but it leans to orange and sends back hardly any blue light. Mix 10 parts with 10 of ultramarine and 80 of white, and the model gives a greyish blue-violet of **colour strength** {=ch3.vC} (0 is grey). Six parts of cochineal, nine of ultramarine and 85 of white give a purple of strength {=ch3.pC}. A 2025 history of colour mixing says the same: vermilion with blue gives no good violet or purple, while carmine, made from cochineal, does. (Ultramarine is the model's weakest paint near its pure state, but not in pale mixtures like these: the measured film with 11 parts of it in 100 of white tint is only {=ch3.tint} away.)

Van Gogh mixed the same kind of purple. According to the 2018 paper, the irises in his Field with Irises near Arles (1888) were painted with mixtures of cochineal, ultramarine and lead white, with touches of pure red on top. Those reds fade in light, and most of the irises now look more blue than purple.

::: lab ch3-model
model.title: Find a recipe for a colour
model.how: Pick a target. The page searches twelve paints for the mixture that comes closest, using no more paints than you allow. Then forbid the reds and see which targets survive. Target and result are both computed by the model, not measured.
ctl.t: Target
ctl.n: Paints allowed
ctl.r: Leave out the three reds
cv.aria: Two labelled swatches, the target and the best mixture found, above a chart of the light each sends back at every wavelength
cv.target: target
cv.found: found
read.mix: Best recipe (predicted)
read.miss: Miss (0 = same)
read.lamp: Miss under a light bulb
all: all twelve paints to choose from
nored: no reds
say.hit: Limit {n}, {s}: the search lands on the target {t} with {u} in the recipe (difference <em>{e}</em>). The target is itself a computed mixture of known amounts, so an exact answer exists.
say.near: Limit {n}, {s}: <em>close, but not the same</em>. The best {w} differs from the target by {e}.
say.far: Limit {n}, {s}: the best attempt comes out {w} and misses by <em>{e}</em>. That isn't the target {t}.
:::

With two paints, purple fails; a third is needed because the dark mixture has to be lightened with white before its hue shows. Without reds, even three or four paints miss by {=ch3.no}: no blue, green, yellow or black can bring back the red end once it is gone. Brown is more forgiving. Two paints come close to it, red lead and emerald green.

Look at “Miss under a light bulb” as well. Two mixtures can match by day and part in the evening, because they send back different spectra that happen to look alike in one light. Cameras struggle with the [[how-a-camera-makes-a-picture#ch8|colour of the light]] too.

::: diagram dg-kinds keys=dg.kinds
cap: Figure 4. Yellow and blue, mixed in four ways. Paint and dye swallow light, so the mixture is darker. Dots and beams only add or average it. Schematic.
aria: Four panels. Grains of two paints mixed; two clear dye layers with light passing through; a checkerboard of small dots; two overlapping beams on a dark wall
paint: Stirred paint
paint2: grains swallow and scatter
dye: Dye or clear ink
dye2: light passes through
dots: Fine dots
dots2: the eye averages
light: Beams of light
light2: light adds up
:::

**Food colouring, hair dye, ink.** The advice “bluish red plus blue” carries over, but the amounts don't. Dyes dissolve and hardly scatter, so there is no white in them: more water, or a paler base, does that job. Many permanent hair dyes even form their colour inside the hair, on top of whatever is there. For these, follow the product's own chart.

The search tries a limited set of starting points. It finds the known answers, but it doesn't prove that nothing better exists. {.take}

## What colours make brown, and what is brown anyway? {#ch4}

::: strings
toc: What makes brown
:::

Brown is orange that is darker than its surroundings. To mix it, darken an orange with a little black or blue, or start from red and green. {.law}

You won't find brown in a rainbow, and no lamp shines brown. Take red lead, an orange-red paint of lightness {=ch4.o}, and stir in 10 parts of black in 100. The mixture is predicted at lightness {=ch4.b}, and we call it brown. The curve keeps its shape and only sinks.

::: diagram dg-brown keys=dg.brown
cap: Figure 5. Red lead alone and with 10 parts of bone black in 100. The mixture still sends back mostly red and orange light, only much less of it. Mixtures of this kind were measured; the curves here are the model's.
aria: Line chart with two curves. Both are low from violet to green and rise towards red; the one with black stays far lower
t: Orange-red, then with black
y: % of the light
x: wavelength, nm
k1: Red lead
k2: With 10% bone black
:::

::: lab ch4-model
model.title: Orange or brown? Change only the surroundings
model.how: The spot in the middle never changes. Drag the brightness of what surrounds it, slowly, from right to left.
ctl.g: Light from the surroundings
cv.aria: A round spot of fixed colour in the middle of a plain field whose brightness follows the slider
read.y: Light from the spot (fixed)
read.l: Lightness, by comparison
read.c: Colour strength, by comparison
read.w: Likely name
w.glow: glowing orange
w.orange: orange
w.brown: brown
say.brown: The surroundings send back {g} of full white, the spot {y}. Compared with them the spot is dark, lightness {l}: most people would say <em>brown</em>.
say.orange: The surroundings have dropped to {g}; the spot still sends back {y}. By comparison its lightness is {l}, and it passes for <em>orange</em>.
say.glow: At {g} the surroundings are darker than the spot, which still sends back {y}. It now looks like a <em>source of orange light</em>.
:::

A demonstration at the University of Colorado's physics department shows this with paper: the same orange sheet looks bright orange against black and brown against white. In experiments (which I read as abstracts) people also differ in how much darkening the best brown needs, and another study concludes that at least two mechanisms in our vision take part. For a famous case of a brain guessing the light, see [[what-colour-is#ch6|the dress]].

**Recipes for brown.** Orange with a little black or blue. Red with green. Red, yellow and a little blue: 35 parts vermilion, 55 chrome yellow and 10 ultramarine in the lab above. More yellow makes it warmer, more blue makes it cooler and darker, and white turns it to tan or a dusty pink.

The lab simply treats the surroundings as white. Real eyes adapt only partly, and your room and screen join in. The points where the name changes are my choice. {.take}

## Why do red and green paint turn muddy? {#ch5}

::: strings
toc: Why red and green turn muddy
:::

A mixture turns to mud when the paints swallow each other's light. Red and green leave almost nothing in common to send back. {.law}

Think of what each spares. Vermilion spares red and orange. Emerald green spares green. Where one is high the other is low, so together they swallow something everywhere. Half and half, the result is a dark brown of lightness {=ch5.e}. With viridian, a bluer and darker green, it is a grey of lightness {=ch5.v}.

::: diagram dg-mud keys=dg.mud
cap: Figure 6. Vermilion, emerald green and a half-and-half mixture. The peak of each falls into the other's valley, and the mixture stays low everywhere. Predicted, not measured.
aria: Line chart with three curves. Vermilion is low until 580 nanometres and then rises steeply; emerald green has a hump near 520 nanometres; the mixture stays below about 25 percent throughout
t: Two paints with little overlap
y: % of the light
x: wavelength, nm
k1: Vermilion
k2: Emerald green
k3: Half and half (predicted)
:::

Pairs like this are called **complementary**. Mud isn't always a mistake: many painters calm a loud colour with a touch of its complement rather than with black.

It also explains why a palette gets dirty. Each extra paint brings its own bite out of the spectrum, and bites add up. Two or three paints, chosen for their overlap, usually stay cleaner than five.

“Muddy” is a judgement, not a measurement. Here it means low colour strength and low lightness together. Whether red and green end up brown, grey or nearly black depends on the two pigments and their amounts. {.take}

## Why does a little blue take over all the white? {#ch6}

::: strings
toc: Why a little blue takes over
:::

Paints differ enormously in strength. Measure by what a paint does to white, not by the size of the blob. {.law}

Add 1 part of black to 99 of white. The model takes the lightness from {=ch6.w0} down to {=ch6.w1}. Now add 1 part of white to 99 of black: {=ch6.k0} becomes {=ch6.k1}. Hence the studio advice to add the strong colour to the weak one, never the other way round. In 1931 Kubelka and Munk drew the same conclusion from their formula: pure white is “extraordinarily sensitive to minimal traces” of colour.

::: lab ch6-model
model.title: How much colour does it take?
model.how: Pick a paint and drag its share in zinc white. Each step to the right on the axis is ten times more. Dots are measured films; hollow ones were kept from the model.
ctl.p: Colour stirred into white
ctl.x: Parts in 100 of the mixture
cv.aria: Five labelled swatches of the tint from 0.1 to 50 percent above a chart of lightness against the share of the paint, with measured films as dots
cv.model: stirred (model)
cv.avg: averaged light
cv.used: measured, used in the fit
cv.held: measured, not used
cv.x: parts in 100
cv.y: lightness
read.l: Lightness, stirred
read.c: Looks
read.avg: Lightness if light averaged
read.p: Share for lightness 70
say.same: {p}, {q}: lightness {l} ({w}). Here stirring and averaging the light <em>nearly agree</em>, at {l} and {a}.
say.more: {p}, {q}: lightness <em>{l}</em> ({w}). If the light were simply averaged, it would still be at {a}.
:::

To bring white down to lightness 70 takes {=ch6.pru} parts in 100 of Prussian blue, {=ch6.coc} of cochineal, {=ch6.ult} of ultramarine and {=ch6.ver} of vermilion. Between the first and the last lies a factor of about {=ch6.x}. This **tinting strength** matters more than the colour name when you mix by eye.

The National Gallery in London painted out test strips: 1 part of Prussian blue to 200 or even 400 parts of lead white, by weight, gives light blues very like those of painted skies, while the pure paint is almost black. In Boyle's test one grain of cochineal gave a faint but visible tint to more than 125,000 times its weight of water.

Parts here are by weight, and pigments differ in density, so equal spoonfuls are not equal parts. The axis is in [[exponents-logarithms#step2|powers of ten]]. A brand's own mixture of pigment, oil and filler can be weaker or stronger than these films. {.take}

## Why does adding white or black change the hue? {#ch7}

::: strings
toc: Why white and black shift the hue
:::

White doesn't just make a colour paler, and black doesn't just make it darker. Both change which wavelengths win, so the hue slides. {.law}

Pure cochineal in a thick layer is nearly black, lightness {=ch7.c0}. Two parts in 98 of white give a pink of lightness {=ch7.c2}, and a bluish one. The dark paint had been hiding its colour: it swallowed almost everything, and white throws light back before it is all gone. Prussian blue does the same. Only as a tint does it look truly blue, and the paler the tint, the more it leans to green.

::: diagram dg-tint keys=dg.tint
cap: Figure 7. Where three paints go when white or black is stirred in. The centre is grey; further out means stronger colour. Squares are the pure paints; the dots on the solid lines mark 50, 90 and 98% white, those on the dotted lines 3, 10 and 30% black. If white and black only faded a colour, every path would run straight to the centre. From the model.
aria: Map of colours with green to the left, red to the right, yellow at the top and blue at the bottom. Curved solid paths lead from three pure paints as white is added; dotted ones as black is added. The path of cochineal bends towards blue, that of Prussian blue leaves the centre before it returns
yel: yellow
blu: blue
red: red
grn: green
ChromeYellowOtero: Lemon yellow
Cochineal: Cochineal
PrussianBlue: Prussian blue
w: adding zinc white
k: adding bone black
:::

**Yellow and black make olive green.** Ten parts of black in 90 of lemon yellow give an olive. Black swallows light evenly, but a dark yellow leans towards green in the light it still sends back, and our name for it changes as well. Painters who want a dark yellow to stay warm often shade it with brown or ochre instead (studio practice, not a result of this model).

The same theory says so for acrylics. At the Rochester Institute of Technology, 19 modern acrylic paints were measured and 770 tints, tones and blends computed from them: most of the paints shift in hue when tinted or toned.

Zinc white is itself slightly transparent and faintly yellow in thick layers; titanium white behaves differently. For very dark or very pale colours, hue is hard to pin down and says little. {.take}

## Are red, yellow and blue really the primary colours? {#ch8}

::: strings
toc: Which three primaries
:::

No three paints can mix every colour. Red, yellow and blue are a useful tradition, not a law of nature, and it matters which red and which blue. {.law}

The idea is old. In 1613 François d'Aguilon set out a scheme of mixtures of red, yellow and blue, and in 1664 Boyle wrote that a painter needs no more than white, black, red, blue and yellow. Printers use [[what-colour-is#ch4|cyan, magenta and yellow]], because each of those swallows only about a third of the spectrum and leaves more to share.

::: lab ch8-model
model.title: How far do three paints reach?
model.how: Choose a red, a yellow and a blue. The gold outline shows the strongest colour that mixtures of them reach in every direction. The dashed outline is a fixed set to compare with: vermilion, chrome yellow, ultramarine. Both outlines are predictions of the model, and the one with ultramarine is the less certain.
ctl.r: 1 Red
ctl.y: 2 Yellow
ctl.b: 3 Blue
ctl.w: White allowed
cv.aria: Map of colours with grey in the centre and stronger colours further out; a gold outline shows the reach of the chosen paints, a dashed one the comparison set, and numbered dots the three pure paints
cv.now: your three
cv.old: comparison set
cv.yel: yellow
cv.blu: blue
cv.red: red
cv.grn: green
read.area: Area, against the comparison (predicted)
read.g: Strongest green
read.p: Strongest purple
read.o: Strongest orange
say.same: This <em>is</em> the comparison set. It is strong in orange and blue-violet, but its best green reaches only {g} and its best purple {p}.
say.more: Your three cover <em>{a}</em> of the comparison area. Green {g} against {h}, purple {p} against {q}, blue-violet {v} against {b}.
say.less: Your three cover only <em>{a}</em> of the comparison area. Green {g} against {h}, purple {p} against {q}, blue-violet {v} against {b}.
say.even: Your three cover <em>about the same area</em>, {a}. Green {g} against {h}, purple {p} against {q}, blue-violet {v} against {b}.
white: White is on the palette, for both sets.
nowhite: Without white, for both sets, pale and bright mixtures drop out.
:::

At the start, cochineal, chrome yellow and Prussian blue cover {=ch8.set}% of the comparison area. They gain purple ({=ch8.p1} against {=ch8.p0}) and lose blue-violet ({=ch8.v1} against {=ch8.v0}). In the comparison set, change only the yellow, to lemon, and the best green jumps from {=ch8.g0} to {=ch8.g1}. **Every choice wins somewhere and loses somewhere.** Trust the directions more than the figures: the comparison set leans on ultramarine, the paint the model fits worst. When I fitted that paint to only some of its films, the {=ch8.set}% came out as low as 114%, and the comparison set's blue-violet stronger still.

White counts as a fourth paint. Take it away from the starting set and only {=ch8.nw}% of its area is left, because thick cochineal and Prussian blue stay dark.

If you buy only a few tubes: a bluish red or magenta, a lemon yellow, a greenish blue or cyan, and a white will reach most hues. Add an orange-red if you need fire. (The data set has no magenta or cyan paint, so that advice rests on printing practice and on the Mixbox study in chapter 10, not on this lab.)

The outline ignores lightness: it shows how strong a colour can get, not how light or dark. The computer searches many thousands of blends, so the edge could lie slightly further out. {.take}

## Why does thin paint look different from thick paint? {#ch9}

::: strings
toc: Thin paint and thick paint
:::

A thin layer lets light through to whatever lies beneath and back. The colour you see is paint and ground together until the layer is thick enough to hide it. {.law}

One coat of a pale yellow over a dark wall looks dirty; one of black covers at once. To test that, paint-makers use a card that is half black and half white. Once both halves look alike, the paint hides.

::: diagram dg-film keys=dg.film
cap: Figure 8. The same paint, thin and thick, over a black and a white ground. Schematic.
aria: Two cross-sections. In the thin layer light reaches the ground, where the black half swallows it and the white half sends it back. In the thick layer light turns back inside the paint on both halves
thin: Thin layer
thin2: the ground decides too
thick: Thick layer
thick2: only the paint counts
:::

::: lab ch9-model
model.title: Paint over black and white
model.how: Pick a paint and drag the thickness. A film of 100 µm was measured on both halves of the card; compare the model there with the small circles.
ctl.p: Paint
ctl.x: Thickness of the layer
cv.aria: A test card, half black and half white, with a stripe of paint across it, above a chart of the light sent back over each half and the measured values at 100 micrometres
cv.black: over black
cv.white: over white
cv.kw: over white
cv.kb: over black
cv.dots: circles: measured at 100 µm
read.w: Over white, lightness
read.b: Over black, lightness
read.d: Difference
read.h: Hides from
read.m: Difference measured at 100 µm
say.thin: At {x} the ground shows through the {p}: the halves differ by <em>{d}</em>. By this model it takes about {h} before they look alike.
say.near: At {x} the halves differ by <em>{d}</em>: the {p} nearly hides the card, but you can still tell. It takes about {h}.
say.hide: At {x} the halves differ by only <em>{d}</em>. {p} <em>hides</em> the ground.
say.ultra: But here the model is wrong: in the measured film of 100 µm the halves still differ by {n}.
:::

By my limit (a difference of 2) and in this model, Prussian blue hides at {=ch9.pru} µm, vermilion at {=ch9.ver}, zinc white at {=ch9.zinc} and emerald green only at {=ch9.em}. The two extremes are a factor of about {=ch9.ratio} apart. Distrust the model for ultramarine: it has that paint hiding at {=ch9.ult} µm, yet in the measured film of 100 µm the halves still differ by {=ch9.um} (cobalt blue: {=ch9.co}). A paint can hide in two ways: by swallowing the light, as black does, or by throwing it back, as a good white does.

Painters use both. A transparent layer over a light one, a **glaze**, glows, because light passes through the colour twice. Cochineal lends itself to it, since it hardly scatters at all; put on thickly it goes dark. In watercolour the white of the paper takes the place of white paint.

The thickness is that of the paint as it was spread; the films then dried, on a smooth card. A real wall soaks up paint, and brushes leave ridges. The figures compare these paints with one another; they don't tell you how many coats a wall needs. {.take}

## What is still open about mixing colours? (December 2026) {#ch10}

::: strings
toc: The frontier (December 2026)
:::

The physics is ninety years old. What is new is the measuring, and getting computers to mix like paint. {.law}

### Settled {#h.set .sub3}

- Paint mixtures follow absorption and scattering, not an average of the colours. {#n1}
- The result depends on the pigments, not on their colour names. Two blues that look alike can give different greens. {#n2}

### Shown, within limits {#h.shown .sub3}

::: diagram dg-app keys=dg.app
cap: Figure 9. How a painting program can mix like paint: translate each screen colour into pigments, mix those, and translate back.
aria: Three boxes from top to bottom: two screen colours; amounts of a few pigments, mixed by absorption and scattering; one new screen colour
a: Two colours on the screen
a2: each is three numbers
b: Amounts of a few pigments
b2: mixed as paint
c: One new screen colour
c2: yellow and blue become green
:::

- **Painting programs that mix like paint.** “Blue and yellow make gray in today's painting software”, two researchers at the Czech Technical University in Prague wrote in 2021. Their method, Mixbox, converts screen colours into amounts of four modern pigments, mixes those and converts back. By their own account it covers opaque, evenly stirred paint only. (I read the paper; the labs here use none of its code or data.) {#n3}
- **The same theory on colour charts made in layers.** A Princeton study of 2014 fitted it to painters' charts in which each colour is laid over every other after that has dried. It then left out one colour at a time and predicted its patches, missing by about 8 to 12 on average. That is a harsh test, and some charts were pictures from the internet. Above all, one layer over another isn't a stirred mixture, so it says little about the two-colour predictions on this page. {#n4}
- **Bigger measurements.** A paper of September 2025 reports 8,421 samples painted by hand from 43 pigments, most of them mixtures of two. It works without absorption and scattering, in a colour space of its own. Its check on samples left out, all of them mixtures with white, missed by about 1 at most, in that space's own units. {#n5}

### Still open {#h.open .sub3}

- **Ultramarine.** In the 2018 films it behaves as if there were less of it than was weighed in. The team names no conclusive reason. {#n6}
- **Watercolour and other layered paints.** Grains settle, water carries them to the edges, and the paper shows. A 2019 preprint (read as an abstract) trained a neural network on watercolour mixtures instead of starting from a formula. {#n7}
- **What a mixture was, decades ago.** Some reds fade and leave the blue behind, as in Van Gogh's irises. Working back from today's colour takes both the mixing model and a model of the fading. {#n8}

I looked for research papers from 2026 on this topic and found none I could use; that doesn't mean there are none. {.take}

## A mixing chart, and how to use it {#ch11}

::: strings
toc: A mixing chart
:::

Before you mix, ask three things: what does each paint spare, which one is stronger, and does it need white? {.law}

::: html dg-table
ch11.tab.aria: Ten mixtures with the predicted colour in a thick layer and with white added
ch11.tab.h1: Mixture, parts by weight
ch11.tab.h2: Thick, predicted
ch11.tab.h3: With 3 times as much white, predicted
ch11.tab.r1: Yellow + blue: lemon 97, Prussian blue 3
ch11.tab.r2: Yellow + blue: lemon 80, cobalt blue 20
ch11.tab.r3: Yellow + red: chrome yellow 75, vermilion 25
ch11.tab.r4: Yellow + black: lemon 90, bone black 10
ch11.tab.r5: Bluish red + blue: cochineal 40, ultramarine 60
ch11.tab.r6: Orange-red + blue: vermilion 40, ultramarine 60
ch11.tab.r7: Red + bluish green: vermilion 50, viridian 50
ch11.tab.r8: Orange-red + green: red lead 60, emerald green 40
ch11.tab.r9: Orange-red + black: red lead 90, bone black 10
ch11.tab.r10: Yellow + red + blue: chrome yellow 55, vermilion 35, ultramarine 10
:::

The numbers are lightness. All of these are predictions. Only two of them, yellow with black and red lead with black in the thick column, are of a kind that was measured; the rest go beyond what this data set can test. Rows 5 and 6 show the purple problem again: both look nearly black in a thick layer, and white reveals which one is purple.

**A method for any colour.** These are habits of the studio rather than results of the model, though chapters 5 to 7 show why they help. {#how}

{.ex}
- Start with the lighter, weaker paint and add the stronger one in tiny amounts. {#t1}
- Too dark to judge? Smear a little out thinly on white paper, or mix a dab with white. The hidden hue shows. {#t2}
- Gone muddy? Don't try to rescue it with a fourth colour. Start again with two paints that share more light. {#t3}
- Make your own chart: your paints along both edges, a mixed square at each crossing. It beats any chart on a screen, this one included. {#t4}

**Several of these old pigments are poisonous.** Emerald green contains arsenic, red lead and chrome yellow contain lead, chrome yellow is also a chromate (US safety authorities list those as potential carcinogens), and vermilion is a compound of mercury. They are on this page because they were measured, not as a suggestion to use them. {#safe}

This chart is a starting point. Your tubes hold other pigments in other strengths, even under the same names. {.take}

In one sentence: a mixture shows what all its paints spare, so choose paints by the light they share, not by their names. {#sum .sum}

::: footer
**Sources.** Measured films, layer thickness, surface correction, ultramarine, cochineal, Van Gogh's irises, poisonous pigments: Geldof, Proaño Gaibor, Ligterink, Hendriks and Kirchner 2018, Heritage Science 6:17 (open access); data at github.com/fligt/revigo-spectra, released under CC0. Theory: Kubelka and Munk 1931, in Stephen Westin's English translation; the rule for mixtures, Duncan 1940, as given in Geldof and co-workers. Boyle, Experiments and Considerations Touching Colours, 1664 (Project Gutenberg 14504), experiments XII, XVIII and XXIV. History of three primaries, Aguilon, vermilion and purple: Simonini 2025, BJHS Themes 10. Prussian blue in lead white: Kirby and Saunders 2004, National Gallery Technical Bulletin 25. Acrylic paints: Berns, Artist Paint Spectral Database, Rochester Institute of Technology. Brown: a physics demonstration page of the University of Colorado; Shinomori and Werner 2023 (J. Opt. Soc. Am. A 40, abstract); DeLawyer, Morimoto and Buck 2016 (J. Opt. Soc. Am. A 33, abstract). Hair dye: Corbett 1984 (J. Soc. Cosmet. Chem. 35, abstract). Painting software: Sochorová and Jamriška 2021 (ACM Trans. Graph. 40(6):234). Colour charts: Lu and co-workers 2014 (RealPigment, NPAR). Large pigment set: Tricas-Ranchal and co-workers 2025 (Dyes and Pigments 245, accepted manuscript). Watercolour: Chen and co-workers 2019 (arXiv:1904.00275, abstract). Vermilion as mercury sulfide: University of Bath data set, doi 10.15125/BATH-00183. Chromates: NIOSH Pocket Guide. Daylight D65 and the standard observer: International Commission on Illumination (CIE). BRIEF.md gives the addresses and says how each was read.

**Models.** Absorption and scattering of twelve paints, at 31 wavelengths from 400 to 700 nm, were fitted by this page to 44 of the published films; 11 more were kept back as a test. Mixtures add both by weight; a surface correction with the paper's constants follows. Colours are for daylight; differences are CIE 1976. The colour names, the cut-offs of 2 and 5, the target recipes and the surroundings model of chapter 4 are this page's own.

Written with Claude Code (claude-opus-5-6); the same model wrote the Chinese and English editions.
:::
