---
lang: en
title: What Colour Is · A Hands-on Essay
desc: Light has only wavelengths, yet magenta has no wavelength of its own, so what is it? This essay starts from the three kinds of cone cell in the eye: how a whole spectrum is squeezed into three numbers, how every colour fits on one chart, why lights get brighter as you add them while paints get darker, how much a screen or a printer can show, why brightness is not linear, why the same dress looks white and gold to some people and blue and black to others, and where the colours of pigments and soap bubbles come from. Seven hands-on models, ending with the frontier: wide-gamut displays, correcting colour blindness and quantum dots.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.nm: {v} nm
u.pct: {v}%
u.k: {v} K
u.x: {v}×
u.bit: {v} bit
u.codes: {v} codes
u.none: none
u.dash: —
c.white: white
c.black: black
c.blue: blue
c.gold: gold
c.brown: brown
c.grey: grey
:::

# What Colour Is {#hero}

::: strings
kicker: Art · Colour · a long essay you can play with
:::

Light has only wavelengths, and the rainbow contains only red, orange, yellow, green, cyan, blue and violet.<br>Yet "magenta" is nowhere in the rainbow. So what is it? {.sub}

Split a beam of sunlight with a prism and you get a band of colour from red to violet, each point of it a single wavelength. But the colours around you go far beyond that: pink, brown, magenta, grey, white. None of them is a single wavelength of light. **This essay asks where colour actually lives: not in the light alone, but between the light and the eye and brain.** Chapter 1 starts with the three kinds of cone cell in the retina: a whole spectrum arrives at the eye and is reduced to three numbers. Chapter 2 plots every colour on one chart, where magenta has a definite place, though not on the rainbow's edge. Chapter 3 explains why lights get brighter as you add them while paints get darker as you mix them. Chapter 4 asks how much colour a screen or printer can show, and why switching to another colour space is just multiplying by a 3×3 matrix. Chapter 5 explains why brightness is not linear, and why image files use gamma encoding. Chapter 6 is the famous dress: the brain is guessing the light source. Chapter 7 covers pigments and structural colour. Chapter 8 is the frontier. {.lead}

This essay was written by AI. The cone and colour-matching curves come from published standard tables (the Stockman and Sharpe 2000 cone fundamentals, and the CIE 1931 standard observer). The other inputs, such as the wavelengths of three lamps, the absorption bands of three inks, and the two colours in the dress photograph, are integers chosen for the models. They are not measurements of any real product or of that photograph. The numbers are calculated by the code on this page. The colour patches on your screen are only approximate: every screen shows colour differently, which is what Chapter 4 is about. {.note}

## Three cones, three numbers {#ch1}

::: strings
toc: Three cone types and trichromatic vision
:::

The eye does not measure a spectrum. Three kinds of cone cell in the retina handle colour. Light arrives, and each kind of cone reports just one number: how strongly it was excited in total. The colour is those three numbers. Two lights with completely different spectra look like the same colour if their three numbers match. {.law}

Light is an electromagnetic wave, and visible light is only a narrow stretch of the electromagnetic spectrum, roughly 380 to 730 nanometres (see [[what-travels-through-empty-space#ch7|Chapter 7 of "What Is Actually Travelling When a Signal Crosses Empty Space"]]). The amount of energy at each wavelength in a beam of light, plotted as a graph, is its **spectrum**, the same kind of thing as the frequency content of a sound (see [[fourier#step5|Step 5 of "The Fourier Transform"]]). The ear hears a note and merges a whole stack of overtones into one timbre (see [[why-notes-sound-good-together#ch1|Chapter 1 of "Why Some Notes Sound Good Together"]]). The eye squeezes harder: a whole spectrum, reduced to three numbers at the end.

Light passes through the cornea and lens and lands on the retina (see [[eye-vision#step2|"The Eye and Glasses"]]). The retina has two kinds of light-sensitive cell. Rod cells work in the dark, and there is only one kind, which is why the world by moonlight has no colour. Cone cells work in bright light, and come in three kinds, more sensitive to long, medium and short wavelengths, labelled L, M and S. A cone cell responds the same way whatever the wavelength of the photon it absorbs. It does not know the photon's wavelength; it only knows how many times it was excited. So a cone's entire "report" on a beam of light is the spectrum multiplied by its own sensitivity curve, with everything added up:

L = ∫ spectrum(λ) · l(λ) dλ, and M and S work the same way.

This is an integral (a sum). The three curves are three sets of weights. A spectrum has hundreds of numbers; multiply them by three sets of weights and add up, and three numbers remain. Information thrown away in the middle is never recovered.

::: lab ch1-model
model.title: Painting a spectrum in front of three cones
model.how: Drag across the chart to paint how much light falls in each band of wavelengths (20 nm per cell; on a phone, tap or drag sideways, since a vertical swipe scrolls the page). The three thin lines are the sensitivities of the three cones. The three numbers below are all the information the eye receives, and the colour patch shows roughly how it looks on your screen. You can also pick a ready-made spectrum, or remove the L cone and see what the red-green colour-blind eye receives.
btn.mono: Monochromatic 580 nm light
btn.twin: A "twin" made from three narrow lights
btn.mag: Red light plus blue light
btn.flat: Equal amounts at every wavelength (white light)
btn.clear: Clear
btn.three: Three cone types
btn.prot: Without the L cone
cv.aria: A bar chart of the spectrum that you can paint with a finger or mouse, with the sensitivity curves of the L, M and S cones overlaid, and beside it three readings and a colour patch
cv.x: Wavelength (nm)
cv.paint: Drag here to paint a spectrum
cv.sw: Looks like
read.L: L cone
read.M: M cone
read.S: S cone
read.w: Amounts needed from the 620, 540 and 450 nm lights
say.empty: No light yet. Drag across the chart to paint a spectrum.
say.ok: The three numbers are L {l}, M {m}, S {s}. Mixing the 620, 540 and 450 nm narrow lights in the proportions shown in the readings gives exactly the same three numbers, so they look identical, even though the two spectra have almost nothing in common.
say.neg: The three numbers are L {l}, M {m}, S {s}. To match it with three narrow lights, one of them would need a negative amount. This colour is purer than any mixture the three lamps can make, so it lies outside their range (Chapter 4).
say.twin: This is the mixture of 620, 540 and 450 nm narrow lights in the proportions shown in the readings: the three numbers L {l}, M {m}, S {s} are identical to those of pure 580 nm yellow light, yet the spectrum has almost no light at 580 nm.
say.prot: Without the L cone, the eye has only two numbers: M {m}, S {s}. Lights of just 540 and 450 nm can match it, so many reds and greens that look different to a typical eye become the same colour here.
:::

These three curves are the cone sensitivities published by Stockman and Sharpe in 2000, calculated per unit of light energy reaching the cornea. Their peaks lie at about {=ch1.pL}, {=ch1.pM} and {=ch1.pS} nm (the data table has one point every 5 nm). The [[inside-a-phone#screen|chapter on screens in "Ten Ideas Inside One Phone"]] uses the absorption curves of the visual pigments themselves, which peak a little shorter (about 563, 534 and 420 nm). Light has to pass through the lens and the macular pigment before it reaches the cones, and those pigments absorb some of the short-wavelength light, pushing the measured peaks towards longer wavelengths. The two sets of curves are two views of the same thing.

Start with "Monochromatic 580 nm light". This is a pure yellow light, and it gives the three cones L {=ch1.L580}, M {=ch1.M580} and S {=ch1.S580}. (The units are relative: a white beam with equal amounts at every wavelength gives 100 for all three.) Next choose the "twin": it is 620, 540 and 450 nm narrow lights mixed in the ratio {=ch1.wR} : {=ch1.wG} : {=ch1.wB}. Its three numbers match the pure yellow exactly, yet it has almost no light at 580 nm. (The blue component is a tiny negative number. Strictly speaking, the pure yellow is a little purer than any mixture the three lamps can make, which Chapters 2 and 4 explain. Treating it as zero makes no visible difference.) The eye cannot tell these two lights apart. This is called **metamerism**. The yellow on a phone screen works this way too, and [[inside-a-phone#screen|that chapter]] let you adjust it yourself.

What we need to calculate here is which intensities of three lamps give a specified set of three numbers. Each lamp's excitation of the three cones forms a 3×3 matrix; multiplied by the three lamp intensities, it must equal the target three numbers. This is a system of three linear equations, and solving it means inverting the matrix. As long as the three lamps' colours are independent, the system has a unique solution, but the solution may contain negative numbers. Negative light does not exist. That is the "range" that Chapter 4 discusses.

::: diagram dg-xlinked keys=dg.xlinked
cap: Figure 1. Why red-green colour blindness is more common in men. The genes for the L and M cone opsins are on the X chromosome. A mother who carries one defective X (a carrier, with normal colour vision herself) has a 50% chance of passing it to each son; a son has only one X, so if he gets the defective one he is colour-blind. A daughter becomes colour-blind only if she receives a defective X from both parents. Schematic.
aria: Inheritance diagram: a carrier mother (one normal X, one defective X) and a father with normal colour vision, the four possible children, one colour-blind son and one daughter who is a carrier
mom: Mother (carrier)
dad: Father (normal)
son1: Son, normal
son2: Son, colour-blind
dau1: Daughter, normal
dau2: Carrier daughter
xn: X
xd: X*
y: Y
:::

"Without the L cone" models red colour blindness (protanopia). In an eye like that, colour has only two numbers, and any colour can be matched with just two lights. Some reds and greens that look very different to a typical eye fall onto the same pair of numbers. The more common situation is not a missing cone type but an L or M curve that has shifted, so the two sit too close together. This is called colour weakness (anomalous trichromacy).

The genes for the L and M cones are both on the X chromosome, so red-green colour deficiency is an X-linked recessive trait (see the Punnett square in [[genetics-probability#step1|"Genetics & Probability"]]). Men have one X, so a single defective gene shows. Women need the gene to be defective on both X chromosomes. In populations of Northern European descent, about 8% of men and 0.5% of women have a red-green colour deficiency. If the 8% of men is taken as the frequency of one gene, women should have 8% squared, that is {=ch1.pooled}%. But the L type (protan: red colour blindness and weakness) and the M type (deutan: green colour blindness and weakness) are two different genes. They account for about {=ch1.protan}% and {=ch1.deutan}% of men. A woman with a defective L gene on one X and a defective M gene on the other still has one good copy of each cone type, so her colour vision is normal. Therefore the proportion of women is the sum of two squares: {=ch1.female}%. The observed figure is about 0.5% (some sources give 0.4%), which is closer to the sum of two squares than to {=ch1.pooled}%.

The model treats the cones as linear detectors that merely "count photons". This is a good approximation at moderate brightness. The real retina does a lot more work. In the retina and brain, the three numbers are recombined into three opponent channels: red against green, blue against yellow, and light against dark. The central fovea has almost no S cones. Everyone's cone curves differ slightly, and the CIE "standard observer" is an average over a group of people. The eye resolves colour less finely than brightness; for how photo files make use of that, see [[how-jpeg-shrinks-a-photo#ch5|How Does JPEG Compression Work?, chapter 5]]. A newborn’s cones are still immature; for which colours they can see, see [[what-newborns-can-see#ch4|What Can Newborns See?, chapter 4]]. {.take}

## Plotting every colour on one chart {#ch2}

::: strings
toc: The chromaticity diagram and colour spaces
:::

If colour is three numbers, then every colour lives in a three-dimensional space. Remove the brightness, and what remains, "which colour it is", can be drawn on a flat chart. Single wavelengths form a horseshoe-shaped arc. Any mixture of two lights lands on the straight line between them. The straight edge joining the two ends of the arc holds magenta and purple-red, which are not single wavelengths of light at all. {.law}

The three numbers are a point in three-dimensional space, or a **vector** (see [[eigenvectors#step1|Step 1 of "Eigenvalues & Eigenvectors"]]). Two lights shone together have their cone excitations added, so the three numbers of the mixture are the sum of the two vectors. Making a light twice as bright doubles all three numbers. Colour obeys vector addition and scalar multiplication. This fact is called Grassmann's law, and it is the foundation of all colorimetry.

In 1931 the International Commission on Illumination (CIE) defined a standard set of three numbers, called **X, Y and Z**, based on colour-matching experiments done by Wright and by Guild in the 1920s (with 10 and 7 observers respectively, who adjusted three lamps to match a single wavelength). X, Y and Z differ from L, M and S by a roughly fixed 3×3 matrix. Their advantage is that the three numbers are never negative, and Y is exactly the brightness the eye perceives. Divide each colour's X, Y and Z by their sum:

x = X / (X + Y + Z), y = Y / (X + Y + Z)

This removes the brightness and leaves two numbers, (x, y), which can be plotted on a flat chart. This is the CIE 1931 chromaticity diagram.

::: diagram dg-xyz keys=dg.xyz
cap: Figure 2. From three dimensions to a plane. Each colour is a direction from the origin in three-dimensional space; points along the same direction differ only in brightness. Slice all the directions with a tilted plane (X + Y + Z = 1), and each direction leaves one point on the plane. That cross-section is the chromaticity diagram. Schematic.
aria: Schematic: three coordinate axes X, Y and Z, with several rays from the origin passing through a tilted triangular plane and leaving points on it
plane: X + Y + Z = 1
ray: Same colour, different brightness
dot: A point on the chromaticity diagram
o: 0
:::

Single wavelengths form a horseshoe-shaped arc on the chart, called the **spectral locus**. All real colours lie inside the region bounded by the arc and its straight base. Mixing two lights places the mixture on the straight line between the two points, and the position along the line depends on the intensities of the two lights, like a fulcrum on a lever. [[why-the-sky-is-blue#ch4|Chapter 4 of "Why Is the Sky Blue?"]] finds the colour of the sky on this chart and describes it using "dominant wavelength" and "saturation". From the white point, draw a ray through the colour; the single wavelength where the ray meets the arc is its dominant wavelength.

::: lab ch2-model
model.title: Two single-wavelength lights, one straight line
model.how: Drag the wavelengths of two single-wavelength lights and their intensity ratio. The coloured arc is every single wavelength, the small white circle is the white point (equal amounts of every wavelength), and the gold dot is the mixture of the two lights. The dashed line between the two ends of the arc is the "line of purples".
ctl.a: First light
ctl.b: Second light
ctl.s: Share of the first light
btn.yel: Red light plus green light
btn.mag: Blue light plus red light
btn.wht: A complementary pair
cv.aria: CIE 1931 chromaticity diagram: the coloured spectral locus, the line of purples, the white point, the line between two single-wavelength lights and their mixed point
cv.locus: Single wavelengths
cv.purple: Line of purples
cv.white: White point
read.xy: (x, y) of the mixture
read.dom: Dominant wavelength
read.comp: Complementary wavelength
read.pur: Saturation
say.spec: The mixture lies inside the arc, with dominant wavelength {d} and saturation {p}: it looks like a single-wavelength light of {d} mixed with some white.
say.purple: The mixture lies on the line-of-purples side. From the white point, draw a ray through it: the ray hits the line of purples, not any single wavelength, so the colour has no dominant wavelength. Instead, describe it by its complement: it is the "opposite" of a green at {c}.
say.white: The mixture lies very close to the white point (saturation {p}): two complementary single-wavelength lights, combined, look white.
:::

Start with "Red light plus green light": 620 and 540 nm, half each. The mixed point lies on the line between them, with dominant wavelength {=ch2.yel} nm and saturation {=ch2.yelP}%, almost as pure as the pure yellow. This is what the "twin" from the previous chapter looks like on the chart.

Next choose "Blue light plus red light": 450 and 630 nm, half each. The mixed point lies at ({=ch2.mgx}, {=ch2.mgy}). Now something happens that never happens to colours on the arc. If you draw a ray from the white point through this point, the ray hits the straight edge between the ends of the arc, not the arc itself. This edge is the **line of purples**. The colours on it, magenta, purple-red and fuchsia, are all mixtures of red and blue-violet light, and no single wavelength can produce them. They can only be described by a **complementary wavelength**: extend the ray in the opposite direction, and it hits the arc at about {=ch2.mgComp} nm, a green. Magenta is the "opposite of green": it excites L and S strongly but M only weakly.

This answers the question at the start. Magenta is not a property of light. It is a combination of the three numbers: L and S high, M low. On a spectrum laid out from short to long wavelengths, the L and S sensitivities sit at opposite ends, and no single wavelength can excite both while leaving the middle M untouched. So there is no magenta in the rainbow, but there is magenta in the eye.

Finally choose "A complementary pair": 480 nm cyan-blue light and {=ch2.c480} nm yellow light. On the straight line between them there is a point that is almost exactly the white point (when the first light supplies about {=ch2.wShare}% of the mixture). Two single-wavelength lights can "mix white", which is another case of metamerism: their spectrum is completely unlike sunlight, yet the eye cannot tell them apart. White is not a wavelength either. It is a ratio of three numbers. Clouds look white because cloud droplets scatter all wavelengths about equally (see [[why-the-sky-is-blue#ch7|Chapter 7 of "Why Is the Sky Blue?"]]). The scattered light has a spectrum as flat as sunlight, so the ratio of the three numbers does not change.

Every point on the chromaticity diagram is a "chromaticity". Add the brightness Y and you have a complete colour. So describing a colour always takes three numbers. They can be L, M and S, or X, Y and Z, or the R, G and B of a screen. They are all coordinates in the same three-dimensional space, merely with different axes. Moving from one set to another means multiplying by a 3×3 matrix (see [[linear-transform#step0|Step 0 of "2D Linear Transformations"]], which uses 2×2 matrices, but the principle is the same). Such a set of coordinates is called a **colour space**.

The CIE 1931 chromaticity diagram has a well-known drawback: an equal distance on the chart corresponds to a much smaller colour difference in the green region than in the blue region. The smallest differences the eye can detect appear on the chart as ellipses of different sizes (MacAdam ellipses). The later CIE 1976 u′v′ diagram stretches the space to be more uniform, and CIELAB goes further, making brightness also roughly "perceptually equal" (Chapter 5). But straight lines remain straight lines in these charts, and the mixing rules do not change. One more point: the L, M and S curves used on this page come from cone data published in 2000, while the X, Y and Z values come from colour-matching data from 1931. The two come from different observers and experiments, so the matrix relating them holds only approximately (the 1931 data has known errors on the short-wavelength side). {.take}

## Adding light, subtracting paint {#ch3}

::: strings
toc: Additive and subtractive mixing
:::

When several lights shine together, the light reaching each cone is added up, and the colour gets brighter. Red, green and blue lamps can mix white. Paints and filters work the other way: each one removes some wavelengths from white light. Layered together, they leave only what none of them removes, so the mix gets darker. Cyan, magenta and yellow inks layered together come close to black. {.law}

**Additive mixing** is the vector addition of the previous chapter. The red, green and blue subpixels of a screen emit at the same time, and the spectrum entering the eye is the sum of the three spectra. All three bright gives white; all three dim gives black.

**Subtractive mixing** happens when light passes through (or is reflected back from below, passing through twice) an absorbing substance. The molecules of a layer of ink absorb some wavelengths and let the rest through. How much they absorb follows the Beer–Lambert law: transmittance falls exponentially with concentration and thickness, T(λ) = 10^(−c·A(λ)), where A(λ) is the ink's absorbance at each wavelength. Two layers of ink stacked together multiply their transmittances, which means their exponents add (see [[exponents-logarithms#step2|Step 2 of "Exponentials & Logarithms"]]: multiplication becomes addition under the logarithm). So subtraction is not really "subtraction" but multiplication: each layer applies a discount at every wavelength.

::: diagram dg-venn keys=dg.venn
cap: Figure 3. Additive and subtractive mixing. Left: red, green and blue lights shone together; where two overlap you get yellow, cyan and magenta, and where all three overlap, white. Right: cyan, magenta and yellow inks layered together; where two overlap you get blue, red and green, and where all three overlap, a near-black. The two sets of "primaries" are each other's pairwise mixtures. Schematic; the colours are approximate.
aria: Schematic: on the left, three overlapping coloured discs of light, with yellow, cyan, magenta and white marked at the overlaps; on the right, three overlapping ink discs, with red, green, blue and black marked at the overlaps
add: Additive: light
sub: Subtractive: ink
r: Red
g: Green
b: Blue
c: Cyan
m: Magenta
y: Yellow
w: White
k: Near black
:::

Cyan ink absorbs red light, magenta ink absorbs green, and yellow ink absorbs blue. So cyan plus yellow removes red and blue, leaving green. Stacking all three removes almost everything. This is why the "primaries" of a printer are cyan, magenta and yellow (CMY): they are exactly the colours made by adding the screen's primaries in pairs. Each ink's job is to control one of the screen's three primaries.

::: lab ch3-model
model.title: The same three sliders, one set for lamps and one for inks
model.how: The three sliders on the left control the intensities of red, green and blue lamps, and the chart shows their combined spectrum. The three sliders on the right control the concentrations of cyan, magenta and yellow ink layers, and the chart shows the fraction of white light that passes through them (the transmittance). Below are roughly how the two results look on your screen.
ctl.r: Red lamp (610 nm)
ctl.g: Green lamp (545 nm)
ctl.b: Blue lamp (465 nm)
ctl.c: Cyan ink
ctl.m: Magenta ink
ctl.y: Yellow ink
cv.aria: The left half is the spectrum of three lamps added together; the right half is the transmittance curve of three ink layers stacked; a colour patch for each result sits below
cv.add: Lamps: spectra added
cv.sub: Ink: transmittances multiplied
cv.x: Wavelength (nm)
read.addY: Lamp brightness (relative to all three at full)
read.addC: Lamp colour
read.subY: Brightness transmitted through the ink
read.subC: Ink colour
say.both: Lamps: {a}. Ink: {b}.
d.white: Almost colourless (white or grey)
d.dark: Almost black
d.dom: Dominant wavelength {d}
d.purple: On the line-of-purples side, complementary wavelength {c}
:::

With all three lamps on, the result is white. With the red and green lamps on and the blue lamp off, the result is yellow with a dominant wavelength of {=ch3.rgDom} nm, and its brightness is {=ch3.rg}% of white: the red and green lamps contribute {=ch3.r}% and {=ch3.g}%, while the blue lamp contributes only {=ch3.b}%. Blue light contributes so little to brightness because the brightness Y comes mainly from the L and M cones (Chapter 5 uses this).

On the ink side, one layer of cyan ink passes {=ch3.cY}% of the light, magenta {=ch3.mY}%, and yellow {=ch3.yY}%. Yellow ink removes only blue light, to which the eye is not very sensitive, so it looks very bright. Cyan plus yellow gives a green with a dominant wavelength of {=ch3.cyDom} nm, passing only {=ch3.cyY}%. With all three layers stacked, only {=ch3.cmyY}% passes, a dull, slightly purplish black, because the three inks in the model leave gaps between their absorption bands. Real inks behave similarly, and stacked they produce a muddy dark brown. Three layers are also expensive and slow to dry, so printing adds a true black ink, K, which gives CMYK.

Dark-coloured things are not always pigments. The dark brown of soy sauce comes from a large family of brown substances produced by the Maillard reaction and caramelisation. They absorb across the whole visible range, with more absorption at short wavelengths (see [[how-soy-sauce-gets-its-flavor#ch5|Chapter 5 of "How Soy Sauce Gets Its Flavour"]]). This too is subtraction: the wider the band of wavelengths absorbed, the darker and muddier the colour.

The inks in the model are transparent, like dye layers on a slide or photographic film, where light passes through and that is the end of it. Real printing is ink on white paper: light passes through the ink, is reflected by the paper, and passes through the ink a second time. Paint (such as oil paint) is made of opaque particles, where light is scattered many times between the grains. That is calculated with Kubelka–Munk theory, and the results of mixing deviate from the Beer–Lambert law. The absorption bands of the three inks are Gaussian shapes chosen for the model, not data for any commercial ink. For how opaque paints mix, see [[how-paint-colours-mix#ch2|How Paint Really Mixes, chapter 2]]. {.take}

## Screens and printers: how much they can show {#ch4}

::: strings
toc: Device gamuts and colour conversion
:::

A screen has only three kinds of subpixel, so the colours it can display are the triangle formed on the chromaticity diagram by its three primaries. A colour outside that triangle cannot be shown, however the screen is adjusted. The same RGB numbers on two screens with different primaries are two different colours. To compare them, first convert to the device-independent XYZ with a 3×3 matrix, then convert to the target screen's RGB. {.law}

Each subpixel of a screen has a fixed colour, which is its primary. The intensity of each subpixel can be adjusted from zero to maximum, and the mixed colour lies inside the triangle formed by the three primaries on the chromaticity diagram (Chapter 2: lines between pairs, and a triangle for three). A colour outside the triangle would need at least one of the three intensities to be negative. This is what "negative" means in Chapter 1. [[inside-a-phone#screen|Ten Ideas Inside One Phone]] calls this range of a screen its **gamut**.

::: lab ch4-model
model.title: Drag the three primaries and see how much of the colour space the triangle holds
model.how: Drag the three corners, or pick a standard. The horseshoe is all real colours. The grey dashed triangle is sRGB, and the cyan dotted hexagon is the set of colours the three inks from Chapter 3 can print. The readings are the fraction of all colours that the triangle covers (computed on both charts) and how much of sRGB it covers.
btn.srgb: sRGB (the web and most screens)
btn.p3: Display P3
btn.r2020: Rec. 2020
cv.aria: CIE 1931 chromaticity diagram, with a draggable triangle, the reference sRGB triangle and the hexagonal gamut of the inks
cv.srgb: sRGB
cv.ink: Three inks
cv.drag: Drag the corners
read.xy: Share of all colours (xy chart)
read.uv: Share of all colours (u′v′ chart)
read.cov: Share of sRGB covered
read.row: Luminance Y =
say.ok: Setting R = G = B = 1 to be white (D65), the second row of the computed matrix is {row}: these three numbers are the contributions of the three primaries to brightness.
say.out: One corner lies outside all real colours: no light can serve as that primary. A "primary" like that exists only mathematically, for example CIE's X, Y and Z.
say.flat: The three corners lie almost on one line, so the matrix is not invertible: these three primaries cannot mix a plane of colours, let alone white.
:::

The default colour space of the web and most screens is **sRGB** (proposed in 1996 and standardised as IEC 61966-2-1 in 1999). On the xy chart its triangle covers only {=ch4.srgb}% of the area of all colours. **Display P3**, used by Apple's phones and computers, pushes red and green outward and covers {=ch4.p3}%. The ultra-high-definition television standard **Rec. 2020** covers {=ch4.r2020}%, and its three primaries lie exactly on the spectral locus. The standard specifies single-wavelength lights of 630, 532 and 467 nm, which require lasers to produce. On the u′v′ chart, these three percentages become {=ch4.srgbUV}%, {=ch4.p3UV}% and {=ch4.r2020UV}%. Advertised "percentage of a colour gamut" figures often leave unstated which chart was used and what the denominator is, so the numbers are not always comparable.

The colours that the three inks in the model can print form a skewed hexagon covering {=ch4.ink}% of the xy chart. That is a little larger than sRGB, but the shape differs: about {=ch4.inkOut}% of it lies outside sRGB, mainly very pure cyans and blue-greens. Meanwhile the very bright, pure reds, greens and blues of sRGB cannot be printed with these inks. The model's inks are idealised. Real printing inks on paper usually have a smaller gamut than sRGB. That is why photographs seen on a screen always show some colour shift when printed.

::: diagram dg-pipeline keys=dg.pipeline
cap: Figure 4. Colour management. The RGB numbers of a photo are first converted, using the colour space the file belongs to (here sRGB), by matrix A into device-independent XYZ, then by the inverse of matrix B (B⁻¹) into the RGB of the target screen. Colours outside the target gamut must be compressed in by some strategy. In a real pipeline, the brightness curves are also decoded before and encoded after the matrices (Chapter 5). Schematic.
aria: Flow diagram: the sRGB values of a photo pass through matrix A to become XYZ, then through the inverse of matrix B to become RGB values for a P3 screen, with a note on compressing colours that fall outside the gamut
file: Photo RGB
xyz: XYZ (device-independent)
dev: This screen's RGB
a: × A (sRGB → XYZ)
b: × B⁻¹ (XYZ → P3)
clip: Out of gamut: compressed in
:::

A set of RGB numbers is not a colour in itself. Only once you specify which set of primaries and which white point it refers to does it correspond to a definite colour. Computing the RGB-to-XYZ matrix from the three primaries and the white point is straightforward: place the XYZ of each primary in a column of the matrix, then scale each column so that R = G = B = 1 gives the white point. For sRGB and the D65 white point, the second row works out to {=ch4.row}. That is the familiar "luminance = 0.2126 R + 0.7152 G + 0.0722 B", and it is the same fact as the previous chapter's point that blue contributes little to brightness.

**Colour management** means performing this matrix conversion between devices. A photo file embeds its colour space; the operating system converts it to XYZ, then to the primaries of your screen. How graphics cards and operating systems carry out this step in the display pipeline is covered in [[how-pixels-reach-a-screen#ch5|Chapter 5 of "How Pixels Reach a Screen"]]. When an image is sent along a video cable, the colour is often converted to a "brightness plus two colour-difference" form to save bandwidth, and the colour-difference resolution is reduced. See [[how-pixels-reach-a-screen#ch7|Chapter 7 of the same essay]].

The model compares only chromaticity and ignores brightness. A screen's colours at maximum brightness are not the same as the colours it can show in dark areas. The real gamut is a three-dimensional volume. The gamut of inks is drawn as a hexagon, using the six points formed by each ink at full concentration and each pair of inks layered together. It is a rough outline. How out-of-gamut colours are compressed into range (perceptual, relative colorimetric, saturation and other "rendering intents") is not covered by the model. {.take}

## Brightness is not linear {#ch5}

::: strings
toc: Gamma and perceived brightness
:::

If the physical intensity of light doubles, it does not look twice as bright. A grey that looks "half as bright" reflects only about 18% of the light. So image files do not store numbers evenly according to physical brightness. Instead they are encoded with a curved **gamma** function that gives more numbers to the darks. Calculations must first decode back to linear values, or the averaged colours come out too dark. {.law}

Place a white sheet of paper beside a grey card reflecting 18% of the light, and most people would say the card looks "about half as bright". This is not surprising. People's sensations for many stimuli change roughly in proportion rather than by a fixed difference: going from 1 to 2 looks about as big a change as going from 10 to 20. The CIE describes "perceived lightness" with a cube-root curve called **L\***: L\* = 116·(Y/Yₙ)^(1/3) − 16, running from 0 (black) to 100 (white). On this curve, the 18% grey card has L\* = {=ch5.L18}. The grey that looks exactly half as bright (L\* = 50) has a physical brightness of {=ch5.Y50}% of white.

An 8-bit image has only 256 numbers per channel. If they were spread evenly by physical brightness, so that each step from 0 to 255 added the same amount of light, the two darkest codes would differ in L\* by as much as {=ch5.lin8}, and gradients in the darks would show visible steps. In the middle brightnesses, the eye can distinguish two greys that differ by about 1 L\* (deciding whether a difference is "visible" is itself a signal-detection problem; see [[signal-detection#step3|Step 3 of "Signal Detection Theory"]]).

::: lab ch5-model
model.title: The same number of codes, given to the darks or to the lights
model.how: The two gradients above use the same number of bits. The first is spread evenly by physical brightness; the second is encoded with the curve you choose. Drag the number of bits and the curve exponent to see when steps appear in the darks. The graph below shows L\* for each code: the steeper the line, the more the neighbouring codes differ.
ctl.n: Bits per channel
ctl.g: Encoding curve exponent γ
btn.srgb: Use the sRGB curve
btn.pow: Use a pure power function
cv.aria: Two gradient bands, one linearly encoded and one gamma-encoded; below, a curve from code value to perceived lightness L*
cv.lin: Spread evenly by physical brightness
cv.enc: Encoded by the curve
cv.x: Code value
cv.y: L*
read.lin: Evenly spread: largest step ΔL*
read.enc: Encoded: largest step ΔL*
read.dl: Codes used for the darkest tenth (L* < 10): evenly spread
read.de: Encoded
say.band: With even spacing, neighbouring codes in the darks can differ by as much as {a}, far more than the roughly 1 the eye can distinguish: steps appear in the dark areas. With encoding, the largest difference is {b}.
say.ok: The largest differences between neighbouring codes are {a} and {b} for the two methods, both around or below the eye's threshold of about 1: both gradients look smooth.
say.both: With too few bits, even the encoded neighbouring codes differ by {b}: steps are visible in both gradients.
:::

The sRGB encoding curve is a short straight segment in the darks, and the rest is close to a power of 2.4 (roughly a power of 2.2 overall). It spreads the 256 codes of 8 bits roughly evenly across L\*. The darkest tenth (L\* < 10) receives {=ch5.dkEnc} codes, whereas even spacing by physical brightness gives it only {=ch5.dkLin}. The largest step between neighbouring codes falls from {=ch5.lin8} to {=ch5.enc8}. To avoid steps with even spacing by physical brightness, you would need 10 bits (largest step {=ch5.lin10}) or even 12 bits ({=ch5.lin12}). That is why images are stored as 8-bit encoded values, while game engines and film post-production compute in linear values stored as 16-bit floating point. Two extra bits per channel mean a quarter more data per frame, and whether a video cable can carry 10-bit colour depends on its bandwidth (see [[how-pixels-reach-a-screen#ch6|Chapter 6 of "How Pixels Reach a Screen"]]).

Conversely, a code value of 128 in an sRGB file looks like "half", yet its physical brightness is only {=ch5.c128}% of white. This leads to a common mistake: averaging the code values directly. If you shrink a fine black-and-white checkerboard by half, each new pixel should be the average of black and white, a physical brightness of 50%. Averaging the codes 0 and 255 directly gives about 128, which is only {=ch5.avg}% brightness, so the shrunk image looks noticeably dark. The correct method is to decode to linear brightness, average, and then encode again. That gives a code value of {=ch5.c50}. The same applies to mipmaps, which shrink textures in 3D rendering (see [[how-threejs-draws-a-scene#ch9|Chapter 9 of "How Three.js Draws a Scene"]]). For why frame buffers come in "sRGB" and "linear" formats, see [[how-pixels-reach-a-screen#ch1|Chapter 1 of "How Pixels Reach a Screen"]].

::: diagram dg-avg keys=dg.avg
cap: Figure 5. Shrinking a fine black-and-white checkerboard. Left: the original, half black and half white. Middle: averaging the codes directly gives code 128, only about one fifth of the physical brightness, so it looks dark. Right: converting to linear brightness first and then averaging gives 50% physical brightness, encoded as a code value of about {=ch5.c50}, which looks as bright as the original from a distance. Schematic.
aria: Schematic: a black-and-white checkerboard, with two grey squares beside it: one, obtained by averaging the codes directly, is dark; the other, obtained by averaging linear brightness, is brighter
src: Original
bad: Naive: 128
good: Correct: {=ch5.c50}
yb: About {=ch5.avg}% brightness
yg: 50% brightness
:::

HDR displays extend the brightness range to several thousand nits, and the gamma curve is no longer enough. That led to the PQ curve, designed around the eye's contrast sensitivity (see [[how-pixels-reach-a-screen#ch10|Chapter 10 of "How Pixels Reach a Screen"]]). The idea is the same as in this chapter: a limited set of code values is allocated by "visible difference" rather than by physical brightness.

L\* is an average-case approximation. At very dark and very bright levels, the eye's resolving power also depends on surrounding brightness and adaptation state. The "a difference of 1 L\* is visible" rule is only a rough threshold: whether a real step is visible depends also on the width of the gradient, and on the dithering and noise of the screen itself. In the model, the "pure power function" encoding has no short straight segment in the darks as sRGB does. The larger the γ, the more codes go to the darks and the fewer to the lights. For why two pictures should be converted back to light before they are blended, see [[how-green-screen-works#ch2|How Does Green Screen Work?, chapter 2]]. {.take}

## The same dress, two colours: the brain is guessing the light {#ch6}

::: strings
toc: Colour temperature and colour constancy
:::

The light entering the eye is the spectrum of the light source multiplied by the reflectance of the object. The brain wants to know the object's own colour, so it estimates the light source and "divides out" its influence. If the estimate is right, a white sheet of paper looks white both by candlelight and in sunlight. When a photo does not show the light source clearly, different people make different estimates, and the same set of pixels is seen as different colours. {.law}

A white sheet of paper under warm indoor lamps reflects yellowish light, and on an overcast day outdoors it reflects bluish light. Instruments measuring it would read colours far apart, yet you always see it as white. This ability is called **colour constancy**. The simplest model of what the eye and brain do is von Kries's proposal of 1902, a form of **chromatic adaptation**: each cone's signal is divided by the signal that the light source produces in that same cone, which amounts to adjusting the gain of each of the three cone types. The "auto white balance" in a camera does essentially the same thing.

The colour of a light source is often described by its **colour temperature**: the colour of light emitted by a blackbody at temperature T (see [[blackbody-radiation#step5|Blackbody Radiation]]). At lower temperatures the spectrum shifts to longer wavelengths and the light is warm yellow; at higher temperatures it shifts to shorter wavelengths and the light is cool blue. An incandescent bulb is about 2,700 K. The standard daylight illuminant D65 is not a blackbody, but it is close to a 6,500 K blackbody. A 6,504 K blackbody has chromaticity ({=ch6.bbx}, {=ch6.bby}), while D65 is (0.3127, 0.3290), so the two differ only slightly on the chart. Using a common approximation formula (McCamy 1992) to work back from chromaticity, the "correlated colour temperature" of D65 is {=ch6.cct} K. In shade, where only the sky illuminates you and there is no direct sunlight, the colour temperature can rise above 10,000 K. This is why shadows look blue: skylight is sunlight scattered by air molecules, and short wavelengths are scattered far more (see [[why-the-sky-is-blue#ch2|Chapter 2 of "Why Is the Sky Blue?"]]). Its spectral peak even falls in the ultraviolet ([[why-the-sky-is-blue#ch3|Chapter 3 of the same essay]]).

::: diagram dg-constancy keys=dg.constancy
cap: Figure 6. Colour constancy. The light entering the eye = light source × object reflectance. The brain sees only the product. It must first guess the light source, then divide the product by the guessed source to obtain the object colour it perceives. The same product, divided by different guesses, gives different answers. Schematic.
aria: Schematic: the spectrum of the light source multiplied by the object's reflectance gives the light entering the eye; the brain divides this by the guessed light source to obtain the object colour
ill: Light source
refl: Object reflectance
eye: Light to eye
guess: Guessed light
obj: Inferred colour
times: ×
eq: =
div: ÷
:::

Computing the colour of a surface in 3D rendering performs this multiplication in the forward direction: the light colour is multiplied by the material's albedo, and then distributed by angle (see [[how-threejs-draws-a-scene#ch7|Chapter 7 of "How Three.js Draws a Scene"]]). The brain has to do the division in reverse, and it does not know the divisor.

Around 26 February 2015, a photograph of a dress set off an argument online: some insisted it was a blue dress with black lace, others that it was a white and gold dress. The dress was actually blue and black. Lafer-Sousa, Hermann and Conway published a survey of 1,401 people in Current Biology: 57% saw blue and black, 30% white and gold, and 11% blue and brown. They also used image editing to place the dress in scenes with clear lighting cues: when the scene's light was clearly warm yellow, most people said blue and black; when it was clearly cool blue, most said white and gold (from the paper's full text on PubMed Central). The light source in the photo is very ambiguous, and the colours of its pixels fall exactly along the line of daylight colours from warm yellow to cool blue. The researchers' explanation: the brain either "divides out" the bluish component as if it were the light source, seeing white and gold, or divides out the golden component, seeing blue and black. The press also noticed that the photo was overexposed with poor white balance: people who guessed the light was very bright saw the fabric as darker.

::: lab ch6-model
model.title: Two colours in the photo, and what you assume the light is
model.how: On the left are the two colours of the dress body and the lace in the photo, which never change. Drag the slider to change your guess about the light source: to the left is a dim, bluish shadow; to the right is a bright, warm lamp. On the right is the colour of the fabric itself, after dividing out your guessed light source according to the von Kries model.
ctl.p: Light you assume
btn.shade: In shade, dim light
btn.mid: Somewhere in between
btn.lamp: Warm direct light, very bright
cv.aria: On the left, two patches show the colours in the photo; on the right, two patches show the inferred fabric colours; below is a band of light-source colours from cool blue to warm yellow, with the current guess marked
cv.img: Pixels in the photo
cv.obj: The fabric as you see it
cv.body: Dress body
cv.lace: Lace
cv.cool: Cool, dim
cv.warm: Warm, bright
read.T: Guessed colour temperature
read.k: Guessed brightness (relative to daytime)
read.body: The dress body looks
read.lace: The lace looks
say.wg: You assume the light is in shade at around {t}, with only {k} the usual brightness: the dress body looks {b}, and the lace looks {l}. This is the "white and gold" camp.
say.bb: You assume the light is warm at around {t} and {k} brighter than usual: the dress body looks {b}, and the lace looks {l}. This is the "blue and black" camp.
say.mid: You assume the light is around {t} at {k} the usual brightness: the dress body looks {b}, and the lace looks {l}.
:::

The two pixels in the photo never change from start to finish. Only what you divide by changes. With the slider at the far left, the guessed light is a shadow at {=ch6.T0} K with half the usual brightness, and the dress body is inferred to be {=ch6.n0b} while the lace becomes {=ch6.n0l}. At the far right, the guess is a warm light at {=ch6.T1} K, more than twice as bright as usual, and the dress body is {=ch6.n1b} while the lace is {=ch6.n1l}. In between, the dress body looks blue but the lace is not dark enough, appearing as a grey-brown, close to the "blue and brown" camp (11%) in the survey.

This is not the eye being "broken". It is the inevitable consequence of an ill-posed problem: one product, two unknowns, and no extra information gives infinitely many solutions. Normally the brain has many clues for guessing the light source: the brightest thing in view, the colour of highlights, the direction of shadows, the average colour of surrounding objects. The clues in this photo happen to contradict one another. One later study reported that whether a person mostly encounters natural light or artificial light is linked to which camp they fall into, but this kind of explanation is still under discussion (Chapter 8).

The model reduces the visual system to a single von Kries scaling, using the CAT02 matrix from the CIECAM02 colour appearance model. The colour of the light source varies only along the blackbody line, and brightness and colour temperature are tied to one slider. This is a simplification for demonstration. The study above discussed only the colour of the light source, and the brightness half of the story comes from the "overexposed photo" explanation. Real colour constancy is far more complicated. It is incomplete, often discounting only part of the light source. It depends on the surrounding colours and on your understanding of the scene. The boundaries of names like "blue", "white" and "gold" are, in the model, just a few lines drawn for demonstration. The two colours in the photo were chosen for the model to resemble the photo, and they are not pixel-by-pixel measurements. A camera has no brain; for how it guesses the light source, see [[how-a-camera-makes-a-picture#ch8|How Does a Camera Make a Picture?, chapter 8]]. Brown, too, depends on what surrounds it; see [[how-paint-colours-mix#ch4|How Paint Really Mixes, chapter 4]]. {.take}

## Where pigment and structural colour come from {#ch7}

::: strings
toc: Pigments and structural colour
:::

An object's colour has two sources. Pigments and dyes work by absorption: electrons in the molecule absorb a band of wavelengths and jump to a higher energy level, and the remaining light is reflected back, so we see the complement of the absorbed colour. Structural colour involves no absorption. It comes from interference in thin films and in tiny periodic structures: some wavelengths reflected back add together in phase and grow stronger, while others cancel each other out. {.law}

Which wavelengths a molecule can absorb depends on how much energy its electrons need to jump from the highest occupied orbital to the lowest empty orbital. Most small molecules have a large energy gap, absorbing only ultraviolet light, so they look colourless. When a molecule has a long chain of alternating single and double bonds (a conjugated system), its π electrons are delocalised along the whole chain, the energy levels lie closer together, and absorption moves into visible light (see the Hückel model in [[why-atoms-stick-together#ch3|Chapter 3 of "Why Atoms Stick Together"]]). β-carotene in carrots has 11 conjugated double bonds, absorbs blue-green light, and the remaining red and yellow light makes it look orange. Chlorophyll in leaves absorbs red and blue light, leaving green.

::: diagram dg-pigment keys=dg.pigment
cap: Figure 7. A pigment's colour is the colour that remains after some light is removed. White light falls on a pigment that absorbs blue-green light; the light in the absorption band becomes the molecule's energy (eventually heat), and the rest is reflected back. The remaining spectrum is mostly red, orange and yellow, so it looks orange. Schematic, not to scale.
aria: Schematic: the flat spectrum of white light, an absorption band near 450 to 500 nm, and the reflected spectrum, which has a gap in the blue-green region
white: Incoming white light
abs: Absorption band
left: Reflected light
seen: Looks orange
x: Wavelength
:::

**Structural colour** is quite different. The film of a soap bubble is almost colourless and transparent, yet it shimmers with rainbow colours. Light striking the film is partly reflected at the front surface, and part enters, reflects at the back surface and emerges again. The two beams differ in path length by twice the film thickness (times the [[reflection-refraction#step2|refractive index]]). Whether this path difference is an odd or whole multiple of half a wavelength determines whether the two beams reinforce or cancel (see [[interference#step1|Step 1 of "Interference"]]). There is one further detail: when light goes from air into water, the reflection reverses phase (equivalent to an extra half wavelength), but from water into air it does not. So a very thin film, where the two reflected beams exactly cancel, looks black. As a bubble is about to burst, a black patch appears at its top.

::: lab ch7-model
model.title: The colour of a soap film
model.how: Drag the film thickness and the viewing angle. The upper graph is the reflectance of the film at each wavelength (refractive index 1.33). The band below shows the colour for every thickness from 0 to 1,500 nm; the gold vertical line marks the current thickness.
ctl.d: Film thickness
ctl.a: Viewing angle (from the normal)
cv.aria: Above, a curve of film reflectance against wavelength; below, a band of colours against thickness, with the current thickness marked
cv.x: Wavelength (nm)
cv.y: Reflectance
cv.strip: Film thickness 0 → 1,500 nm
read.pk: Wavelength of strongest reflection
read.r: Reflectance at 550 nm
read.Y: Total reflected brightness
say.black: The film is only {d} thick, so its two reflections almost completely cancel: it looks black.
say.uv: Film thickness {d}: the strongest reflection is in the ultraviolet. Within visible light, reflection grows stronger toward shorter wavelengths, so it looks bluish grey.
say.ir: Film thickness {d}: the strongest reflection is in the infrared. Within visible light, reflection grows stronger toward longer wavelengths.
pk.uv: In the ultraviolet (< 400 nm)
pk.ir: In the infrared (> 700 nm)
say.col: Film thickness {d}: the strongest reflection is at {p}, and the colour is like the swatch on the right. Viewed obliquely, the light's path through the film shortens, and the colour shifts toward shorter wavelengths.
say.thick: Film thickness {d}: several wavelengths within visible light are reinforced and several cancelled at once, so the colours mix together, becoming paler and eventually close to white.
:::

Viewed straight on, the thinnest film that most strongly reflects a wavelength λ has thickness λ/(4n). For 550 nm green light and a water film with refractive index 1.33, that is {=ch7.d550} nm. At this thickness the reflectance is {=ch7.Rmax}%, so although the colours of soap bubbles are vivid, they reflect little light. As the thickness varies from zero to over a thousand nanometres, the colours appear in a fixed order: black, grey, white, yellow, magenta, blue, green, and so on. This is called the Newton colour sequence, which Newton recorded in the 17th century. The magenta-purple seen at a film thickness of about 200 nm is another colour on the line of purples: the film reflects strongly at both ends of the spectrum while the green in the middle cancels out. Viewed obliquely, the light's path in the film shortens: for a 300 nm film, the strongest reflection is at {=ch7.pk0} nm when viewed straight on, but shifts to {=ch7.pk30} nm at 30° from the normal. So structural colour changes with angle, which is one way to distinguish it from pigment colour. When soap films freeze, ice crystals grow within the film, and they are visible only because of these interference colours (see [[frozen-bubble#step2|"Frozen Soap Bubbles"]]).

Some of the most vivid colours in nature are structural. The wings of the Morpho butterfly have scales with layers of thin plates, like many films stacked together, whose reflections reinforce one another in phase, so reflectance can far exceed that of a single film. Peacock feathers, beetle shells and opals are periodic arrangements of tiny structures. These colours do not fade, because no molecules are bleached by the light. But once the structure is crushed or filled with liquid, the colour disappears.

The model calculates only a single uniform flat film, with air on both sides, and unpolarised light (the reflectances of the two polarisations are averaged). A real soap bubble varies in thickness from place to place and is moving, and the film contains surfactants. The multilayer structure of the Morpho butterfly and the periodic arrangement of opals require the theory of multilayer films or photonic crystals, and cannot be explained by a single film. The year a pigment was invented can give a fake painting away; see [[how-fake-paintings-are-caught#ch6|How Are Fake Paintings Caught?, chapter 6]]. Hair gets its colour from pigment too; for when the pigment goes in, see [[why-hair-turns-grey#ch1|Why Does Hair Turn Grey?, chapter 1]]. {.take}

## Where the frontier is (December 2026): wide gamuts, correcting colour blindness, quantum dots {#ch8}

::: strings
toc: Where the frontier is
:::

The basic framework of colorimetry was settled in 1931 and has never been overturned. Today's frontier lies at two ends. One is making a screen's triangle approach the edge of the horseshoe. The other is changing the eye itself: giving an eye that lacks a cone type the missing one, or even letting a normal eye see colours it has never seen. {.law}

Each item below gives its date and source, and falls into one of three categories: established facts, things demonstrated, and claims or plans made by one side.

### Established {#h.est .sub3}

- On 4 October 2023, the Nobel Prize in Chemistry was awarded to Moungi Bawendi, Louis Brus and Alexei Ekimov for the discovery and synthesis of quantum dots (according to Wikipedia's entry on Moungi Bawendi and the Nobel Prize press release it cites). Quantum dots are semiconductor crystals a few nanometres across. Electrons confined in such a small space have energy levels that depend on size, so the same material made at different sizes emits different colours, with very narrow spectra. A narrow spectrum means the primaries lie closer to the spectral locus, and the triangle is larger (Chapter 4). {#e1}
- The International Telecommunication Union first published Rec. 2020 (BT.2020) on 23 August 2012; the current version is BT.2020-2, October 2015. Its three primaries are single-wavelength lights of 630, 532 and 467 nm, with chromaticity coordinates (0.708, 0.292), (0.170, 0.797) and (0.131, 0.046) (according to Wikipedia). This page calculates these three wavelengths from the CIE 1931 data table at 1 nm steps, and the coordinates differ from the standard by at most {=ch8.dxy}. The triangle covers {=ch4.r2020}% of all colours on the xy chart. {#e2}
- The CIE 1931 standard observer comes from two colour-matching experiments in the 1920s: Wright's 10 observers and Guild's 7 observers (according to Wikipedia). The world's colour standards are still based on the average of these 17 people. The CIE later published new observers based on cone fundamentals (the CIE 170 series), but industry still mainly uses the 1931 version. {#e3}

### Demonstrated {#h.demo .sub3}

- On 16 September 2009, Mancuso and colleagues published "Gene therapy for red–green colour blindness in adult primates" in the online edition of Nature (Nature volume 461, pages 784–787). Two adult male squirrel monkeys, born with only two cone types, were injected with a viral vector carrying the human L opsin gene. After about 20 weeks they showed trichromatic vision on colour tests, and by the time the paper appeared this had stayed stable for over two years (from the paper's full text on PubMed Central). This shows that an adult brain can make use of a newly present cone signal. According to the same entry, human trials for red-green colour blindness have not been carried out. The existing human gene therapy trials target a different condition, complete colour blindness. {#d1}
- On 18 April 2025, Fong and colleagues reported in Science Advances a system called Oz: using adaptive optics to track individual cone cells, they stimulated only M cones with a laser and not L or S. Five subjects described seeing a blue-green of "unprecedented saturation", which the researchers named olo. In a normal eye, any light excites L and M together (Chapter 1), so this colour lies outside the horseshoe of the chromaticity diagram. Some scientists argue it is merely an extremely saturated blue-green rather than a "new colour" (according to Wikipedia's summary). {#d2}
- Jordan and colleagues reported in the Journal of Vision in 2010 that they tested 31 obligate carriers of colour weakness (7 carriers of protanomaly and 24 of deuteranomaly) and found only one, a woman in the second group called cDa29, who behaved on all their tests like a true tetrachromat, needing four lights to match every colour (counts from search excerpts of the paper's methods and results). Most carriers do not have four-dimensional colour vision. {#d3}

### Claims and plans from one side {#h.claim .sub3}

- Manufacturers and review sites of quantum-dot OLED (QD-OLED) displays claim coverage of about 90% of the Rec. 2020 gamut, while ordinary OLED and LCD televisions are about 70%–75% (according to Wikipedia's entry on quantum-dot displays, citing The Verge, SGS and RTings; the original does not state a date). As Chapter 4 explains, such figures need to be checked against which chart they were calculated on. {#c1}
- Some manufacturers sell glasses that claim to help red-green colour-blind people "see colour". They work by using filters to cut out the wavelengths where the L and M curves overlap, increasing the difference between the two cone signals. A controlled test published by Gómez-Robledo and colleagues in Optics Express (volume 26, issue 22) in October 2018 had 48 people with colour deficiency wear and not wear the glasses, and gave them the Ishihara plates, the FM-100 hue arrangement test and colour naming tasks. It found no significant improvement (conclusions as reported in Wikipedia's entry on EnChroma; I did not read the original). A filter cannot add a cone type to the eye. It can only change the two existing numbers. {#c2}
- On why the dress split people into two camps, Pascal Wallisch reported in the Journal of Vision (2017) that early risers were more likely to see white and gold, and night owls more likely to see blue and black. His explanation is that people who mostly encounter natural light are more inclined to assume that the light in the photo is bluish daylight (according to Wikipedia's entry on "The dress"). This is a hypothesis supported by some evidence, not a settled conclusion. {#c3}

::: footer
**Sources.** G. Wyszecki and W. S. Stiles, Color Science: Concepts and Methods, Quantitative Data and Formulae (2nd ed., Wiley, 1982): colorimetry, Grassmann's law, colour-matching experiments, MacAdam ellipses. The CIE 1931 2° standard observer colour-matching functions and the Stockman and Sharpe (2000) 2° cone fundamentals, with values taken from the Colour & Vision Research Laboratory database at University College London (CVRL, cvrl.org, downloaded 2 December 2026). C. Poynton, Digital Video and HD: Algorithms and Interfaces (2nd ed., Morgan Kaufmann, 2012): gamma, sRGB, luminance equations. IEC 61966-2-1:1999 (sRGB). ITU-R BT.2020. CIE 159:2004 (CIECAM02 and the CAT02 matrix). C. S. McCamy, "Correlated color temperature as an explicit function of chromaticity coordinates," Color Research & Application 17(2), 1992. R. Lafer-Sousa, K. L. Hermann and B. R. Conway, "Striking individual differences in color perception uncovered by 'the dress' photograph," Current Biology 25(13), R545–R546, 2015. S. Kinoshita, Structural Colors in the Realm of Nature (World Scientific, 2008): thin-film interference, multilayer films, Morpho butterflies. L. T. Sharpe et al., "Opsin genes, cone photopigments, color vision, and color blindness," in Color Vision: From Genes to Perception (Cambridge, 1999): proportions of the types of red-green colour deficiency (not checked line by line against the original). K. Mancuso et al., "Gene therapy for red–green colour blindness in adult primates," Nature 461, 784–787, 2009 (full text read on PubMed Central). P. Wallisch, Journal of Vision, 2017 (according to Wikipedia; original not read). J. Fong et al., "Novel color via stimulation of individual photoreceptors at population scale," Science Advances 11(16), eadu1052, 2025. G. Jordan et al., "The dimensionality of color vision in carriers of anomalous trichromacy," Journal of Vision, 2010. L. Gómez-Robledo et al., "Do EnChroma glasses improve color vision for colorblind subjects?", Optics Express 26(22), 2018 (full text not read). Wikipedia: The dress; Olo (color); Color blindness; Gene therapy for color blindness; EnChroma; Moungi Bawendi; sRGB color space; Rec. 2020; Quantum dot display; Tetrachromacy; CIE 1931 color space (accessed 2 December 2026).

**Models.** Chapter 1: the spectrum is computed from 380 to 730 nm, one point every 5 nm; the three numbers are the sums of products of the spectrum and the Stockman–Sharpe cone curves, normalised so that an equal-energy white is 100. The "twin" and the three lamp intensities come from solving a 3×3 linear system; the three lamps are Gaussian narrow bands at 620, 540 and 450 nm, 6 nm wide. For male red-green colour deficiency, the model uses 2% for the L type and 6% for the M type. Chapter 2: CIE 1931 colour-matching functions; the two single-wavelength lights are narrow bands 4 nm wide; the white point is the equal-energy white; the dominant and complementary wavelengths are found from the intersections of rays from the white point with the spectral locus (380–700 nm). Chapter 3: three lamps at 610, 545 and 465 nm, 14 nm wide, with gain set so that all three at full give white; the three inks have absorbances of Gaussian bands with a peak of 1.6 (cyan at 625 nm, magenta at 540 nm, yellow at 445 nm); transmittances are multiplied by the Beer–Lambert law, with equal-energy white illumination. Chapter 4: the RGB-to-XYZ matrix is derived from the primaries and the D65 white point; areas are computed from the convex hull of the spectral locus, with the triangle first clipped by the hull (Sutherland–Hodgman algorithm). Chapter 5: the sRGB encoding curve (IEC 61966-2-1) and CIE 1976 L\*. Chapter 6: the blackbody spectrum is calculated with Planck's formula; the von Kries scaling is performed in CAT02 space, with the reference white a 6,504 K blackbody; the guessed colour temperature varies evenly in reciprocal temperature from 12,000 K to 3,000 K, and the guessed brightness varies evenly on a logarithmic scale from 0.5 to 2.2 times; the colour names "blue, white, gold, brown, black, grey" are divided by CIELAB lightness and hue, and the boundaries are chosen for the model. Chapter 7: a single flat film with air on both sides, refractive index 1.33; the Airy formula sums all multiple reflections, and the two polarisations are averaged. This essay was written by Claude (the AI from Anthropic).
:::
