---
lang: en
title: How a Camera Works: Aperture, Shutter Speed and ISO Explained · A Hands-on Essay
desc: Aperture and shutter speed set how much light gets in; ISO only sets how bright it looks. Built up from a pinhole: focus, depth of field, blur, noise, colour, phones.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.m: {v} m
u.mm: {v} mm
u.deg: {v}°
u.pct: {v}%
u.f: f/{v}
u.s: {v} s
u.ps: 1/{v} s
u.sec: {v} s
u.stop: {v} stops
u.stop1: {v} stop
u.e: {v} electrons
u.cc: {v}×
u.px: {v} px
u.db: {v} dB
none: none
inf: infinity
:::

# How Does a Camera Make a Picture? {#hero}

::: strings
kicker: Arts · Pictures and Images · A hands-on essay
:::

The same light, three settings:<br>why three different photos? {.sub}

**A camera sends the light from each point of a scene to its own place on a sensor, then counts how much arrived at each place.** Aperture and shutter speed decide how much light gets in: the aperture is how wide the opening is, the shutter speed is how long it stays open. ISO collects no extra light. It only sets how bright the light you did collect will look. The three can be traded to reach the same brightness, but each has its price. Open the aperture and less of the scene is sharp. Leave the shutter open longer and moving things smear. Raise the ISO because light is short and the picture turns grainy. Chapters 1 to 4 go from a pinhole to lenses, depth of field and motion blur. Chapters 5 and 6 are about light arriving in grains, and what ISO really does. Chapter 7 puts the three dials together. Chapters 8 and 9 cover colour, the range from dark to bright, and what phones add by computing. Chapter 10 asks whether a computed picture is still a record, and chapter 11 says which dial to reach for first in five situations. {.lead}

This essay was written by an AI. The page never opens your camera. Every sample picture is drawn by the page's own code, and nobody's photographs are used. The numbers in the models are calculated as you play; the distances, sizes and speeds in the scenes are my choices. The main facts were checked against opened sources, listed at the end, where the few that rest on secondary sources are named too; where I read only a paper's abstract, the text says so. Products are named only as examples with public data or public statements, not as recommendations. {.note}

## Why does a small hole make an image? {#ch1}

::: strings
toc: Why does a small hole make an image?
:::

Light travels in straight lines. Leave only a small hole in a wall and each spot on the screen behind it receives light from just one direction, so an image appears. A bigger hole is brighter and blurrier. But a hole that is too small blurs as well. {.law}

Light a lamp in front of a white wall. The wall brightens, but no picture of the lamp appears on it, because every spot on the wall receives light from every part of the lamp at once. The first problem a camera has to solve is **keeping the light apart**.

The simplest way is to block nearly all of it. The Chinese *Mozi*, more than two thousand years ago, already describes the result: the feet block the light from below, so their shadow forms above; the head blocks the light from above, so its shadow forms below. Light crosses over in the hole and the image comes out upside down. (You can drag the rays yourself in [[pinhole-camera#step1|the pinhole camera]].)

::: diagram dg-hole keys=dg.hole
cap: Figure 1. A small hole and a big one. The gold and the blue point each light up a stretch of the screen. With a small hole the two stretches stay apart; with a big one they widen, overlap and can no longer be told apart. A sketch, not to scale.
aria: Two side views. In the upper one the hole is small and the gold and blue points light two short, separate stretches of the screen. In the lower one the hole is large and both stretches are wide and overlap.
small: Small hole: kept apart
big: Big hole: overlapping
scene: scene
wall: wall
screen: screen
:::

Figure 1 suggests that smaller is always better. It isn't. Light is also a wave, and it spreads after squeezing through a small opening ([[what-travels-through-empty-space#ch11|diffraction]]). Halve the hole and the geometric spot halves, but the spot from diffraction doubles. The sum has a minimum. In the 19th century Petzval gave a simple estimate for it: the best diameter is the square root of 2 × wavelength × distance from hole to screen. For green light and a screen 100 mm away that is {=ch1.best} mm, and one point then spreads to about {=ch1.blur} mm.

::: lab ch1-model
model.title: Pinhole camera: find the sharpest hole
model.how: Drag the hole's diameter and watch how sharp the first picture gets, and where the red dot sits on the gold curve of the second. Then move the screen further away and see how the best diameter changes.
ctl.d: Hole diameter
ctl.r: Hole to screen
ctl.up: Turn the image the right way up
cv.a: The image on a screen 90 mm wide
cv.aaria: The image a pinhole casts on the screen: a walking person, a lantern and distant houses, upside down and reversed left to right
cv.b: Blue: the hole itself. Violet: diffraction. Gold: both
cv.baria: Curves of spot width against hole diameter; the gold curve falls and then rises, and a red dot marks the current setting
cv.axes: across: hole; up: spot (both mm)
read.blur: One point spreads to
read.best: Best hole at this distance
read.n: f-number (distance ÷ hole)
read.t: Exposure in full sun
say.big: Too big. Most of the spot is the hole itself ({g} mm), and only <em>{n} spots</em> fit side by side across the screen.
say.small: Too small. Light spreads at the edge of the hole, so most of the spot is diffraction ({w} mm), and only <em>{n} spots</em> fit across the screen.
say.best: Close to the best. The hole and diffraction contribute about equally, and <em>{n} spots</em> fit across the screen. No other hole will do much better.
:::

Even at its sharpest, little more than a hundred spots fit across the screen, and the image is very dark. The opening is one three-hundredth of the distance, so even full sun needs about {=ch1.time} seconds. Early cameras had it far worse, because their materials were so slow. The earliest surviving photograph made in a camera is Niépce's view from a window, from 1827. The Harry Ransom Center, which holds it, says the exposure took several days.

So the hole is a dead end: bright means blurry, and sharp means dark. The lens in the next chapter is the way out.

There is no single "best hole". Petzval's method simply adds the widths from the hole and from diffraction, which is a rough estimate. Rayleigh, judging by eye and by photographs, preferred a hole about a third larger, {=ch1.ray} mm here. A 1999 paper from the US standards institute NIST recalculated the diffraction and showed that the two numbers use two different standards of sharpness. The model draws the spot as an even disc; a real diffraction spot is bright in the middle and fades outwards. {.take}

## What does a lens add, and what is an f-number? {#ch2}

::: strings
toc: Lenses and f-numbers
:::

A lens brings light from across a wide opening back together at one point, so the opening can be large without blurring the image. The price is that at any moment it does this exactly for only one distance. {.law}

A magnifying glass can gather sunlight into a small bright spot, or cast a picture of a window on a wall. Its opening is far larger than a pinhole, yet the picture isn't blurred, because the glass bends rays from different places toward the same point ([[reflection-refraction|refraction]]).

Put numbers on it. A lens's **f-number** is its focal length divided by the diameter of its opening: 50 mm of focal length and a 25 mm opening make f/2. The brightness of the image goes as one over the f-number squared. The best pinhole of the last chapter works at f/{=ch1.N}, so an f/2 lens is about {=ch2.times} times brighter. More than three seconds becomes 1/{=ch2.t} of a second.

::: diagram dg-lens keys=dg.lens
cap: Figure 2. A lens suits one distance. The far, gold point comes together exactly on the sensor. The near, blue point would come together behind it, so on the sensor it is a patch. Angles are exaggerated; the crossing points follow the lens formula.
aria: Side view of a lens with a far and a near point on the left and a sensor on the right. Rays from the far gold point meet on the sensor; dashed rays from the near blue point meet behind it and cover a stretch of the sensor.
lens: lens
sensor: sensor
far: far point
near: near
patch: near point: a patch
:::

A wide opening brings a new problem. The nearer an object is, the further behind the lens its light comes together ([[lens#step2|images from a convex lens]]). For a 50 mm lens, light from very far away meets 50 mm behind the lens, from 5 m away at {=ch2.v5} mm, and from 2 m away at {=ch2.v2} mm. The sensor can only be in one place. **Focusing** means moving the lens by a fraction of a millimetre, or a millimetre or two, so that the distance you want lands exactly on the sensor.

Why do f-numbers run 1.4, 2, 2.8, 4, 5.6, 8? Because brightness depends on area. Neighbouring numbers differ by √2, so the diameters differ by √2 and the areas by exactly two. Photographers call a factor of two in light **one stop**. Shutter speeds and ISO are laid out in stops too, which is why the three can be traded directly.

::: diagram dg-stops keys=dg.stops
cap: Figure 3. From f/1.4 to f/8, each stop has half the opening area of the one before. The circles are drawn to scale. Larger number, smaller opening.
aria: Six gold circles from large to small, labelled 1.4 to 8, with areas 1, 1/2, 1/4, 1/8, 1/16 and 1/32 below them.
note: top: f-number; bottom: area of the opening
:::

One common saying needs correcting here: **"a long lens flattens a face"**. Stand still and change lenses, and all you do is crop the middle of the same picture and enlarge it. The proportions of nose and ears don't change at all. What changes is where you stand. To get the same size of face with a long lens you have to step back, and from far away the nose and the ears are almost equally distant from you. [[how-perspective-works#ch6|Chapter 6 of the perspective essay]] has a model of this, and the study which found that a selfie from 30 cm makes the nose look about 30% wider. So it is standing further away that flattens a face, not the lens.

This is one ideal thin lens. Real lenses have many pieces of glass and lose some light, so careful brightness comparisons use T-numbers, which are f-numbers corrected for that loss. When focused very close, a lens also passes less light to the sensor than its f-number suggests. {.take}

## What is depth of field, and why does a wide aperture blur the background? {#ch3}

::: strings
toc: Focus, depth of field, background blur
:::

Only one distance is truly sharp. A point anywhere else becomes a small disc, and if the disc is too small for you to notice, we call it sharp. So depth of field is not a fixed property of a lens. It rests on an agreement. {.law}

Hold up a finger and look at it, and the writing across the room goes soft. Look at the writing and the finger goes soft. A camera does the same. The stretch from front to back that looks sharp in a photo is its **depth of field**.

How big is the disc made by a point that is out of focus? In Figure 4, light slants in from the edges of the opening. A wider opening makes a fatter cone, and the sensor cuts a larger circle out of it.

**disc diameter = opening diameter × miss in image distance ÷ that point's image distance**

::: diagram dg-dof keys=dg.dof
cap: Figure 4. The same out-of-focus point twice. With a wide opening the sensor cuts a large disc out of the cone (top); with a narrow opening the cone is thin and the disc small (bottom). The circles on the right are what the photo shows. Angles are exaggerated.
aria: Two side views, one above the other. In the upper one a wide opening gives a wide cone and a long red stretch on the sensor; in the lower one a narrow opening gives a short stretch. A large and a small circle are drawn at the right.
wide: Wide aperture
narrow: Narrow aperture
disc: the disc
:::

How large may the disc be before you notice? Somebody has to choose. I use a standard common among lens makers, **1/1500 of the picture's diagonal**, which is {=ch3.c} mm on a 36 × 24 mm sensor. A technical article from the lens maker Zeiss explains where it comes from. Print the photo at 12 × 18 cm, view it from 25 cm, and such a disc spans 2 arcminutes, which it calls reasonably satisfactory. To be strict enough that the eye finds no fault, you would need 1/3000. Print a poster and step up close, and places that used to be sharp no longer are.

Now use the agreement once. With a 50 mm lens focused at 2 m:

- at f/1.4, the sharp stretch runs from {=ch3.n14} to {=ch3.f14} m, {=ch3.t14} cm in all; {#b1}
- at f/8, it runs from {=ch3.n8} to {=ch3.f8} m, {=ch3.t8} cm in all. {#b2}

::: lab ch3-model
model.title: Six lanterns, and only one distance is truly sharp
model.how: Lanterns hang at 1, 1.5, 2, 3, 5 and 10 m, with town lights very far behind. Drag the focus distance first, then close the aperture. Finally switch to a sensor a quarter as wide and watch the background discs shrink.
ctl.s: Focus distance
ctl.n: Aperture
ctl.f: Focal length (full-frame equivalent)
ctl.size: Sensor
ctl.full: 36 × 24 mm
ctl.small: a quarter as wide
cv.a: The picture
cv.aaria: Six coloured lanterns at different distances with far-off lights behind; whatever is out of focus spreads into discs
cv.b: Dashed green: limit for "sharp". Green band: depth of field
cv.baria: A curve of disc size against distance that drops to zero at the focus distance; six coloured dots stand for the lanterns
cv.axes: across: distance (m); up: disc, % of width
read.near: Sharp from
read.far: Sharp to
read.tot: Depth of field
read.inf: Discs of the far lights (share of width)
say.thin: The opening is {d} across. With {c} mm as the limit, only {a} to {b} is sharp, so of the six lanterns only <em>{n}</em> can be inside.
say.some: The opening is {d} across. Everything from {a} to {b} counts as sharp, and <em>{n}</em> of the six lanterns fall inside.
say.inf: The opening is {d} across. Everything from {a} all the way to <em>infinity</em> counts as sharp.
:::

Opening the aperture, moving closer and using a longer lens **all blur the background more**, and for the same reason: the opening gets larger compared with the scene. Three more things are worth remembering.

- **"One third in front, two thirds behind" is true at only one distance.** The Zeiss article's example is a 50 mm lens at f/8 focused at 3.5 m. Closer in, the two sides are almost equal; further out, the far side stretches to infinity. {#b3}
- **Small sensors have more depth of field.** For the same view and the same f-number, a sensor a quarter as wide has a quarter of the focal length, so its opening is a quarter as wide too. At f/1.4 its depth of field is {=ch3.ts} cm, the same as full frame at f/5.6. That is why a phone can hardly blur a background with its lens alone. Chapter 9 picks this up. {#b4}
- **You can't close the aperture forever.** Diffraction returns. By Zeiss's rule the spot in micrometres is about equal to the f-number, so at f/22 it is about 22 µm, close to the {=ch3.cum} µm limit above. {#b5}

The pupil of your eye does the same thing: it narrows in bright light, and more of the scene is sharp ([[eye-vision#step4|pupil and depth of field]]).

The model's discs are evenly lit. Real ones have bright and dark parts, change shape toward the edges, and become polygons when the blades close. Nor is the edge of the depth of field a wall; sharpness fades gradually. Distances are measured from the centre of a thin lens, and neither the thickness of real lenses nor diffraction is included. {.take}

## How does shutter speed freeze or smear motion? {#ch4}

::: strings
toc: Shutter speed and motion blur
:::

A photo is not an instant. It is a short stretch of time laid down on one sheet. However far something moves in that time, that is how long its smear is. {.law}

Around 1838 Daguerre photographed a Paris boulevard from a window. The exposure took several minutes; accounts range from four or five to well over ten. The street would have been busy, yet the picture is almost empty. People and carriages on the move never stayed in one place long enough. Only two people can be made out clearly, because they kept nearly still: a bootblack and the customer.

The length of the smear is simple to work out:

**smear = speed × exposure time × how much the image is scaled down**

Someone walks past at 1.4 m per second, 5 m away. A 50 mm lens shrinks them to about one hundredth, so on the sensor they move {=ch4.rate} mm per second. In 1/30 s the smear is {=ch4.w30} times the limit for "sharp" from the last chapter. To stay within the limit takes about 1/{=ch4.still} s.

::: diagram dg-walk keys=dg.walk
cap: Figure 5. A walker's smear at five shutter speeds. They cross the view at 1.4 m per second, 5 m away, through a 50 mm lens. The dashed green line is the 0.029 mm of the last chapter. Lengths are to scale.
aria: Five horizontal bars for exposures from 1/30 to 1/500 second, shrinking from about 16 times to about 1 times the limit, which a dashed green line marks.
limit: limit for "sharp"
unit: smear ÷ limit; at left, seconds
:::

The rules are short. Half the time gives half the smear and half the light. Twice the distance also gives half the smear. Someone walking straight at you hardly moves sideways at all, so their smear is much shorter.

The photographer moves too. An old rule for hand-held shots is to go no slower than one over the focal length (full-frame equivalent): 1/60 s at 50 mm, 1/200 s at 200 mm, because a longer lens magnifies the same tremble more. It is a starting point, not a guarantee. Unsteady hands, or a picture you want to enlarge, need something faster. Image stabilisation lets you go slower, but it only makes up for the camera's movement. **It can't stop the people in the scene.**

A slow shutter isn't always a fault. Keep the camera still and let the right things move, and water, headlights and crowds leave tracks. Time itself becomes part of the picture.

The formula assumes that every pixel starts and stops together. Most consumer cameras read their sensors row by row, which is called a **rolling shutter**. However short the exposure, the top and bottom of the picture are not the same moment, so fence posts seen from a car lean and propellers bend. The walking speed of 1.4 m per second is my choice. An analysis pooling 35 studies found that people walking outdoors at their usual pace average about 1.3 m per second, and individuals vary a lot. {.take}

## Why are photos noisy, and are more megapixels better? {#ch5}

::: strings
toc: Noise and megapixels
:::

Light arrives in single grains, and how many arrive is a matter of chance. If the average is 100, this time it may be 92 and next time 109. Dark areas look noisy first of all because so few grains arrived. {.law}

Put a row of identical cups outside in light rain and count the drops in each after a minute. The counts all differ, though no cup is faulty. The heavier the rain, the more alike the cups look.

Each pixel on a sensor is such a cup. Photons entering the silicon free electrons ([[photoelectric-effect#step1|light hands over energy in packets]]), and after the exposure the electrons are counted. EMVA 1288, a standard for testing cameras, puts it plainly: this noise follows from the laws of physics and is the same for all cameras. If the average count is N, it varies by about √N ([[poisson-process#step2|the Poisson distribution]]):

- an average of 100 varies by 10, which is 10%; {#b1}
- an average of 10,000 varies by 100, only 1%. {#b2}

::: diagram dg-grain keys=dg.grain
cap: Figure 6. Nine identical pixels at three levels of light. Each dot is a photon; where they land and how many there are is random. Above: the average count. Below: the typical difference between pixels. Four times the light halves the difference.
aria: Three grids of three by three squares, averaging 4, 16 and 64 dots per square. The squares on the left differ wildly; those on the right look even. Labels below read plus or minus 50, 25 and 12.5 percent.
note: average photons per square, and the spread
:::

Twice the light doesn't halve the noise. It only brings it down to about 71%. Halving it takes four times the light. ([[inside-a-phone#camera|Inside a phone]] goes through the same sum.)

So **are more megapixels better?** Start with the case against. Cut the same sensor into finer pixels and each one gets less light, so each pixel is noisier. That is true. What often follows, "so high-resolution cameras are worse at night", jumps too far.

::: lab ch5-model
model.title: The same photons, counted in big pixels or small ones
model.how: The first picture shows each pixel's own count. The second adds small pixels back together into the big size. Change the pixel size and compare the grain in both. Then switch on circuit noise for every pixel.
ctl.l: Light: electrons per big pixel on the grey card
ctl.split: Cut each big pixel into
ctl.s1: 1
ctl.s2: 4
ctl.s4: 16
ctl.r: Add 3 electrons of circuit noise per pixel
cv.a: Each pixel's own count
cv.aaria: A grey picture of two lanterns, a walking person and a grey card at the lower left; the grain gets coarser as pixels get smaller
cv.b: Added back into big pixels
cv.baria: The same photons added into big pixels; the grain does not depend on how finely they were cut
read.e: Electrons per pixel on the grey card
read.one: Noise of one pixel (formula)
read.same: At the same size (formula)
read.got: At the same size, measured on a full-frame grey card
say.one: Not cut. Each pixel's noise is {o}%.
say.many: Cut into {n}, a single pixel's noise rises to {o}%. Added back together it is still <em>{s}%</em>. Not one photon was lost or gained.
say.read: The circuits add their noise once per pixel read. Cut into {n} and added back, the result is <em>{s}%</em>, a little worse than uncut.
:::

With the starting settings, cutting each pixel into 16 raises a single pixel's noise from 10% to {=ch5.one}%, and adding them back gives {=ch5.same}% again. **With sensors of the same size and the same exposure, photon noise in the whole photo depends on how much light was collected in all, not on how many squares it was cut into.** A larger sensor at the same f-number and shutter speed does collect more light, but that is a different matter. In 2008 Emil Martinec compared raw data from a range of cameras and reached the same conclusion: over the same area, how efficiently light is collected hardly depends on pixel size.

So on a sensor of the same size, more megapixels are neither better nor worse by themselves. The cost is that every pixel must be read, so circuit noise is added more often, which shows only in very dim light: tick the box and {=ch5.same}% becomes {=ch5.sameR}%. The gain is finer texture, provided the lens can deliver it. The diffraction spot in micrometres is about equal to the f-number, so at f/1.8 it is about 1.8 µm, already more than twice as wide as a 0.8 µm pixel. Cut finer still and you mostly sample more parts of the same spot.

The model has only photons and one fixed amount of circuit noise, with no colour filters, heat noise or gaps between pixels. The 3 electrons per pixel are my choice. The grey card in the picture covers only a few dozen big pixels, and a reading from it alone can miss the formula by a tenth or so. The "measured" figure therefore comes from a second simulated shot in which the card fills the frame: 2,400 big pixels. {.take}

## What is ISO, and does it make the sensor more sensitive? {#ch6}

::: strings
toc: What ISO does and doesn't do
:::

No. ISO doesn't change how well the sensor catches photons. It changes how much the reading is amplified. With the same light, raising the ISO doesn't add noise, and it sometimes makes the shadows cleaner. The price is that bright areas fill up sooner. {.law}

Many beginner guides say that a higher ISO makes the sensor more sensitive and noisier. In the days of film, changing speed meant loading a different film, so the first half was true. A digital sensor is built in and can't be swapped. The testing lab DxOMark says that a camera's intrinsic sensitivity is set by the silicon structure of its sensor and cannot be changed; higher ISO is reached by applying gain to the signal.

::: diagram dg-chain keys=dg.chain
cap: Figure 7. From light to number. ISO acts at the third step, when the light has already been collected. Noise that joins before the amplifier is amplified along with the signal. Noise from the amplifier itself and the circuits after it isn't, so amplifying the signal first makes that noise matter less.
aria: Four boxes from top to bottom: photons, electrons in the pixel, amplifier, number. Labels at the right show where the light's own noise, early circuit noise, the ISO gain, and noise from the amplifier and later circuits come in.
light: photons arrive
well: electrons in pixel
amp: amplifier
adc: becomes a number
n1: light's own scatter
n2: early circuit noise
iso: ISO: how much gain
n3: amp + later noise
:::

Then where does the noise come from? When you go from ISO 100 to 1600, the camera expects the picture to come out 16 times brighter, so it narrows the aperture or shortens the exposure and **collects 16 times less light**. The missing light makes the noise. ISO is just the number you happen to see.

But "ISO is only amplification and does nothing else" is wrong too. Martinec's article includes measurements of a professional camera from 2007. At ISO 100 each pixel's read noise was worth about {=ch6.r100} electrons; at ISO 1600, only about {=ch6.r1600}. At low ISO, most of that camera's read noise came from the amplifier itself and the circuits after it (the last step in Figure 7). That part doesn't grow with ISO, so a signal that is amplified more comes out ahead.

::: lab ch6-model
model.title: The same light: ISO 100 brightened later, or a higher ISO at once
model.how: Both pictures receive exactly the same photons. Only the ISO differs, and both are shown equally bright. Look at the row of ever darker squares under the lantern. Then go to ISO 3200 and look at the lantern's centre: red marks pixels that are full and can't be read.
ctl.l: Light, below a normal ISO 100 exposure
ctl.i: ISO of the second picture
cv.a: ISO 100, brightened afterwards
cv.aaria: A grey picture shot at ISO 100 and then brightened; the darkest squares drown in grain
cv.b: Shot at the ISO you chose
cv.baria: The same light at a higher ISO; the dark squares are clearer, and areas that are too bright are marked red
read.e: Electrons per pixel on the grey card
read.r1: Read noise at ISO 100
read.r2: Read noise at your ISO
read.s1: Signal-to-noise of the darkest square, ISO 100
read.s2: The same square, your ISO
read.h: Headroom above the grey card
say.same: The two are the same, because the ISO is the same. Raise the ISO of the second picture.
say.gain: Same light, and the grey card looks much the same. In the darkest square the signal-to-noise ratio goes from {a} to <em>{b}</em>. ISO {i} collected no extra light; it only made the circuit noise that doesn't grow with ISO matter less.
say.clip: ISO {i} amplifies too much. The lantern's centre is <em>full</em>, marked red, and its shades can never be recovered.
:::

Compare the two pictures with 4 stops less light and ISO 1600. The grey card gets about {=ch6.g1600} electrons. The darkest square gets only about {=ch6.dark}, and its signal-to-noise ratio is {=ch6.s100} at ISO 100 but {=ch6.s1600} at ISO 1600. On the grey card the difference is much smaller: {=ch6.sg100} against {=ch6.sg1600}.

The price is paid in the bright areas. The largest number a pixel can report is fixed, so 16 times the gain leaves a sixteenth of the capacity: {=ch6.sat100} electrons shrinks to {=ch6.sat1600}. Martinec's advice is therefore practical. First collect as much light as aperture and shutter allow. If neither can move any further, raise the ISO until the bright areas are just short of full. Even that has an end: on this camera the shadows hardly improve beyond ISO 1600, and going higher only gives away more of the bright areas.

These figures come from one camera of 2007 and only show the principle. How far "higher ISO gives cleaner shadows" holds for your camera depends on measurements of that camera. On some sensors read noise hardly changes with ISO; Martinec's article says this of the tiny pixels in compact cameras. Brightening later and raising the ISO then come out nearly the same, which hobbyists call "ISO-invariant". Other sensors have pixels with two gains. In dim light they switch to the high one, which lowers read noise but holds fewer electrons. Neither kind collects a single extra photon. The model is black and white, the grey card at 12.7% of full is my setting, and ISO steps beyond the article's measurements are extended with the same formula. {.take}

## How do aperture, shutter speed and ISO work together? {#ch7}

::: strings
toc: Three dials, one brightness
:::

Aperture and shutter speed decide how much light is collected, and ISO decides how bright it looks. Many combinations give the same brightness. Choosing one means choosing between depth, frozen motion and a clean picture. {.law}

You photograph a friend walking by on a dull day. The camera can offer several settings that come out equally bright, and the photos will not look alike.

The good thing about stops is that you only add and subtract. For full sun there is an old rule called "sunny 16": set f/16 and a shutter speed of one over the ISO, so about 1/100 s at ISO 100. From there, open up two stops to f/8, go two stops faster to 1/400 s, and the same light gets in. A heavily overcast day has about 3 stops less than full sun. A home lit by lamps at night has 8 to 10 stops less, between about 1/250 and 1/1000 of the light. Homes differ a lot, so take that as a typical range.

Your eyes adapt and never tell you that the room is hundreds of times darker. A camera can't pretend.

::: lab ch7-model
model.title: Three dials: same brightness, different photos
model.how: Press A, B and C in turn. All three are correctly exposed; see what happens to the background, the walker and the grain. Then move one dial yourself and use one of the three lower buttons to restore the brightness.
ctl.light: How bright is the scene?
ctl.sun: Full sun
ctl.cloud: Heavy overcast
ctl.room: Home at night
ctl.n: Aperture
ctl.t: Shutter speed
ctl.i: ISO
btn.a: A Wide aperture
btn.b: B Slow shutter
btn.c: C High ISO
btn.bn: Fix with aperture
btn.bt: Fix with shutter
btn.bi: Fix with ISO
cv.aria: The picture: a red lantern in front, a walking person and a striped pole in the middle, lit houses behind; sharpness, smear and grain change with the settings
read.off: Brightness
read.dof: Sharp from – to
read.mot: Walker's smear ÷ sharp limit
read.grain: Noise per pixel on a grey card
ok: just right
plus: {v} too bright
minus: {v} too dark
say.ok: Brightness is right. Each pixel on a grey card collected <em>{e}</em> electrons. See what the other three numbers cost you.
say.over: Too bright by {n}. Areas that should hold detail are turning white, and full pixels can't be recovered.
say.under: Too dark by {n}. Fix it with one of the dials and see which number gets worse.
:::

All three buttons give the right brightness:

- **A: f/1.4, 1/2000 s, ISO 100.** The walker is frozen and the picture is clean, but only {=ch7.a0} to {=ch7.a1} m is sharp. The lantern and the houses are blurred. {#b1}
- **B: f/16, 1/15 s, ISO 100.** Everything from {=ch7.b0} to {=ch7.b1} m is sharp, houses included; the lantern is a little too near. The picture is just as clean, but the walker's smear is {=ch7.bm} times the limit. The striped pole beside them didn't move and is still sharp. {#b2}
- **C: f/16, 1/500 s, ISO 3200.** As much is sharp as in B, and the walker is frozen as well, but noise on the grey card goes from {=ch7.ag}% to {=ch7.cg}%, because only 1/32 of the light was collected. {#b3}

None of them is the "correct" one. To have A's clean picture, B's depth and C's frozen motion all at once, there is only one way: **more light in the scene**.

Lamplight shows it best. Press A, then choose "Home at night": the picture is 6 stops too dark. The aperture is already as wide as it goes. Fixing it with the shutter takes {=ch7.rt} s, and the walker's smear becomes {=ch7.rm} times the limit. Fixing it with ISO takes {=ch7.ri}, which keeps the walker frozen and makes the picture grainy. For someone moving, raising the ISO is then the right choice. You can live with a grainy photo, but a smeared face can't be rescued.

How does automatic exposure know what is "right"? The simplest kind of meter assumes that the picture averages out to a middle grey. Fill the frame with a white horse and it comes out too dark, a grey horse. Fill it with a black one and it comes out too bright. Today's cameras judge scenes with cleverer methods, but unusual light still fools them. Telling the camera to go a few stops up or down from its guess is called **exposure compensation**.

The scene is a stage set: the walker at 5 m, the lantern at 1.5 m, the houses at 40 m. Changing the scene's brightness changes only the amount of light, not the set. Grain is drawn at the strength of single pixels, like viewing a photo at 100%; seen smaller it would look much milder. The numbers on the dials are rounded names, and the calculation uses exact whole stops. The sensor is the one from chapter 6. {.take}

## How does a camera see colour, and what does white balance do? {#ch8}

::: strings
toc: Colour filters and white balance
:::

A pixel only counts photons; it can't tell their colour. So each one wears a red, green or blue filter and measures a single colour, and the other two are guessed from its neighbours. Two thirds of the colour values in your photos were calculated. {.law}

Photograph a computer screen or a finely striped shirt and sometimes patches of colour appear that were never there. Nothing is wrong with the shirt. The camera guessed the colours wrongly.

The filter pattern comes from a patent granted in 1976 to Bryce Bayer of Kodak. Of every four pixels, two are green, one red and one blue. The patent explains why green gets half: green carries the brightness information, and human eyes resolve fine detail in brightness better than in colour, so brightness is sampled most densely. Fine detail in blue is what our eyes resolve worst.

::: diagram dg-mosaic keys=dg.mosaic
cap: Figure 8. The Bayer pattern. Left: the filters over the pixels. Right: the three incomplete pictures they really measure. Every empty square has to be guessed from those around it.
aria: On the left, a six by six grid of red, green and blue filters, half of them green. On the right, three small grids keep only the red, green or blue squares and leave the rest empty.
r: red: 1/4
g: green: 1/2
b: blue: 1/4
:::

Filling in the empty squares is called **demosaicing**. The simplest way is to average the neighbours. That works well in smooth areas and fails on patterns finer than the pixels can follow. If black and white stripes happen to put the red squares on bright parts and the blue squares on dark ones, the result is red. This is a kind of [[sampling#step7|aliasing]]: samples that are too sparse make a fine pattern pass for a coarse one, and here also for a coloured one.

::: lab ch8-model
model.title: How black and white stripes turn colourful
model.how: The first picture is what the pixels really measure; the second is the photo worked out from it. The stripes are only black, white and grey. Try the other method, then widen the stripes, and see when the false colour goes away.
ctl.p: Stripe spacing
ctl.a: Stripe angle
ctl.how: Fill gaps by
ctl.plain: averaging
ctl.better: following brightness
ctl.true: show the original
cv.a: One colour measured per pixel
cv.aaria: Enlarged pixels, each only red, green or blue, in which stripes, a disc and a square can just be made out
cv.b: The photo after filling in
cv.baria: The colour picture worked out from the mosaic: stripes on the left, a red disc and a blue square on the right; false colours may appear on fine stripes
read.f: False colour on the stripes (original: 0)
read.q: Closeness to the original (higher is better)
exact: it is the original
say.true: This is the original: the stripes have no colour at all. The camera never sees this picture.
say.bad: <em>{f}%</em> of false colour has appeared on grey stripes. The filters aren't broken and the light hasn't changed. The gaps were filled with wrong guesses.
say.fine: The stripes are wide enough for the neighbours to guess well. Only {f}% of false colour is left, mostly along the edges.
:::

On the fine stripes at the start, averaging makes {=ch8.plain}% of false colour. A method that follows brightness brings it down to {=ch8.better}%. It is a simple filter published by Microsoft Research in 2004. If a pixel is brighter than its neighbours of the same colour, that spot is probably just brighter, so the missing colours are raised a little too. The paper reports that it beats averaging by more than 5.5 dB. Widen the stripes to 12 pixels and averaging leaves only {=ch8.coarse}%.

Many cameras put an optical low-pass filter in front of the sensor. It blurs the image very slightly on purpose, so that patterns which are too fine never reach the pixels. This adds something to chapter 5: with more pixels, the same stripes span more of them, and there is less false colour.

**White balance** is a different matter. White paper under a tungsten lamp really does send back yellowish light, and the camera faithfully records it. Our vision discounts the colour of the lamp by itself ([[what-colour-is#ch6|colour constancy]]). The camera can only estimate it, then multiply red, green and blue by one number each so that white paper comes out white.

::: diagram dg-white keys=dg.white
cap: Figure 9. The same white paper. If white means white in daylight, then under a tungsten lamp (standard illuminant A of the International Commission on Illumination) white becomes the middle colour in a screen's red, green and blue. Below: the factors that bring it back, with green set to 1. Colours and bar lengths are calculated.
aria: Three sheets of paper: white in daylight, orange under a tungsten lamp, and white again once corrected. Three bars below: red times 0.45, green times 1, blue times 3.54.
day: daylight
lamp: tungsten
fixed: corrected
r: red
g: green
b: blue
:::

For the standard tungsten lamp, blue has to be multiplied by {=ch8.blue} and red by {=ch8.red}. Multiplying blue also multiplies the noise in blue, which is one reason why photos in warm light have blotchy blues. The estimate can be wrong as well: a yellow wall filling the frame and a white wall under a yellow lamp can give the camera the same numbers.

The mosaic model has no lens blur and no noise, so it shows false colour more easily than a real camera, and real cameras use far more elaborate methods. The white-balance factors are worked out for a screen's primaries; real filters have other colours and need other factors. Two paint mixtures can match by day and differ under a lamp; see [[how-paint-colours-mix#ch3|How Paint Really Mixes, chapter 3]]. Having twice as many green sites is also one reason why green screens are green; see [[how-green-screen-works#ch3|How Does Green Screen Work?, chapter 3]]. {.take}

## How do phones manage night shots and blurred backgrounds without a big lens? {#ch9}

::: strings
toc: Dynamic range and phone photography
:::

A small sensor collects little light and has too much depth of field. Phones answer the first by taking many frames and adding them until there is enough light, and the second by estimating how far away things are and blurring the background in software. The first is more measuring. The second is guessing. {.law}

Take a photo indoors facing a window. Either the room looks right and the window is blank white, or the view looks right and the room is black. Your own eyes see both.

A sensor can only record so wide a range in one go. At the top, pixels fill up; at the bottom, the signal sinks into the noise. The ratio between the two is the **dynamic range**. For the camera of chapter 6 at ISO 100 it is {=ch9.range} stops. By standard exposure tables, a sunlit street is {=ch9.apart} stops brighter than a lamplit home. White paper and black cloth in each add about {=ch9.each} more, so the whole scene needs {=ch9.all} stops. One exposure can't hold it.

::: diagram dg-range keys=dg.range
cap: Figure 10. A room, the street outside and one exposure. Blue and gold show the range from black cloth to white paper in the scene; green shows what one exposure can record. Save the room and you lose the street; save the street and you lose the darkest parts of the room. Bars are to scale.
aria: A horizontal scale in stops. The room takes about 5 stops at the left and the street about 5 at the right, with a gap between them. Two green bars, both shorter than the whole, sit one at the left and one at the right.
room: room
street: street
one: one exposure, set for the room
two: one exposure, set for the street
axis: dark to bright, in stops
:::

**Method one: take a burst, align it, add it up.** In 2016 Google researchers published how one phone camera did it. It underexposes on purpose so that bright areas don't fill up, takes 2 to 8 frames in a row, aligns and merges them into one, and then lifts the shadows. Do the sum: if each frame gets 3 stops less light, there are 3 more stops of room at the top, and 8 frames at an eighth each collect as many photons as one normal exposure. The cost is eight readings, which makes the circuit noise √8 ≈ {=ch9.read} times larger.

A follow-up paper in 2019 took this into much darker places. Hand-held, each frame lasts up to 1/3 s, 6 to 13 frames are merged, and the whole capture ends within 6 seconds of pressing the button. It first measures the motion in the scene and then sets the time per frame: shorter when things move, to avoid smearing, and longer when they don't, to reduce noise. That is the trade from chapter 7, with software turning the dials.

Nothing is made up in this step. Adding frames collects real light, just as one long exposure does. It can still go wrong: where frames can't be aligned, fewer are merged and more noise is left.

**Method two: compute the blur.** As chapter 3 showed, a small sensor's opening is too small. For the same view at f/1.8, focused at 2 m, a full-frame lens has an opening of {=ch9.big} mm and turns distant lights into discs {=ch9.sb}% of the picture's width. On a sensor a quarter as wide the opening is only {=ch9.small} mm and the discs are {=ch9.ss}%, like full frame at f/{=ch9.eq}.

::: diagram dg-mask keys=dg.mask
cap: Figure 11. Computed blur. Left: what the phone captured, sharp from front to back. Middle: the program's estimate of where the person is. Right: everything else smeared. The plant in front of them wasn't recognised, so it was blurred too. A sketch.
aria: Three small pictures. The first shows a person with a plant in front of them and a sharp background. The second keeps only a white silhouette of the person. In the third the person is sharp and the background and plant are blurred.
a: captured
b: where is it?
c: blurred
:::

A 2018 paper from Google describes how it is done. A neural network cuts out the person. Meanwhile the split pixels used for focusing give two views, as if through the left and right halves of the lens, about 1 mm apart, and tiny shifts between them give an estimate of distance. The picture is then blurred according to distance. The paper lists its own failures. If a face is missed, that person is blurred along with the background. If two people at different distances are both cut out, what lies between them may still be blurred.

Real blur is made by light on its way through the lens, so background showing between strands of hair comes out right by itself. Computed blur first has to guess how far away every strand is, and a wrong guess gives it away.

"As many photons" assumes that all frames align perfectly and none are thrown away. The figures in the papers belong to phones of those years; current models will differ. The definition of dynamic range and the reflectances (90% and 3%) are my settings. The difference between window and room comes from typical values in exposure tables, and your home may be very different. {.take}

## Is a computed photo still a photo? (as of December 2026) {#ch10}

::: strings
toc: When is a photo no longer a record?
:::

Every digital photo has been through computing, so "was it computed?" is the wrong question. Ask instead whether this spot in the picture was decided by light from the scene, or came from somewhere else. {.law}

Photos could deceive long before computers. In 1840 Hippolyte Bayard, bitter that his invention had been passed over, photographed himself as a drowned man. It is a very early staged photograph. The light was not faked at all. The story was.

I sort the computing in a camera into three layers. This is my own division, not any organisation's standard.

- **Putting measured light in order.** Filling in colours, balancing white, adding frames, adjusting brightness. Without these there would be no photo to look at. {#b1}
- **Estimating, then altering.** Blurring a background by guessed distance. The people and things were there; the amount of blur was calculated. {#b2}
- **Adding what was not measured.** Detail that comes from the statistics of other pictures, not from this light. {#b3}

Phone pictures of the moon are a good test of where the third layer begins. In March 2023 Samsung explained in public how its phones make them: at 25× zoom or more, with the scene optimiser on, once the camera recognises the moon it combines more than ten frames and then uses a deep-learning "detail enhancement engine" to remove noise and enhance detail. The moon always turns the same face to the Earth. A model trained on many pictures of it can make a result look more like the real moon, but can't guarantee that the light and dark in a given spot are what you captured that night.

### Already written into rules {#h.rules .sub3}

- **Press photo contests.** The 2027 rules of World Press Photo accept only a single frame of a single moment, and ban composites and generative fill. Phone photos must be taken in standard mode, with no HDR, portrait mode or panorama, and AI enlargement in the device breaks the rules too. Noise reduction and automatic adjustment may be used within limits, as long as they add no new information and remove none that the camera captured. That line is far stricter than most people's everyday habits. {#r1}
- **What altering photos can cost.** In August 2006 Reuters announced that a review had found two altered images from the conflict in Lebanon among the work of one freelance photographer, and it withdrew all 920 of that photographer's pictures from its database. Reuters called this a precaution and said that most of the pictures it had checked so far had not been altered. {#r2}
- **Labels for AI images.** China's measures on labelling AI-generated content, in force since 1 September 2025, require a label in the file's metadata, and for certain kinds of content also one that people can see. Article 50 of the EU's AI Act requires generated images to carry machine-readable marks. It has applied since 2 August 2026. Systems already on the market by then had four more months, which ended on 2 December 2026. {#r3}

### Useful, but not proof {#h.demo .sub3}

- **Content credentials (C2PA).** A camera or program attaches a signed history to the file: which device made it, what was changed. Its own official explainer is clear about the limit. It can show whether that history was tampered with and who signed it; **it can't tell you whether the content is true**. In April 2026 a group of researchers published a security analysis arguing that the specification did not meet its own security goals and should not be relied on for high-stakes uses such as news and legal evidence. I read only the abstract. {#m1}
- **Judging by eye.** In 2023 an AI-generated image by Boris Eldagsen won the creative category of a major photo contest's open competition. Eldagsen refused the prize, saying "AI is not photography". When such an image can win a prize in a photo contest, looking like a photo is no longer a safe test. How these images are made is in [[noise-into-pictures#ch1|how noise becomes pictures]]. {#m2}

### Cameras still in the lab {#h.open .sub3}

I read only the abstracts of the four papers below.

- **Sensors that count single photons.** Single-photon avalanche diodes record when each photon arrives and have no read noise. A 2020 paper takes large numbers of extremely short frames, in which each pixel records only "light" or "no light", then aligns and adds them to get clear photos of very dark, very fast scenes. The circuit noise of chapter 6 is simply absent. {#o1}
- **A lens half a millimetre wide.** A 2021 paper replaces glass with a nanostructured film whose opening is 0.5 mm wide, then uses a neural network to repair the image. {#o2}
- **No lens at all.** DiffuserCam, from 2017, puts a sheet of diffuser in front of the sensor. Each point in the scene casts its own pattern, and a computer works back to the scene, including distances. {#o3}
- **No "one photo".** In an event camera each pixel reports only when its brightness changes, with timing on the order of microseconds. Software has to rebuild a picture. {#o4}

The four have something in common: there is no image on the sensor that you could look at directly. For them a photo is computed from the start. So whether a picture is a record can't depend on whether computing was involved. It depends on whether the computing is held to the light that arrived this time.

The rules and laws here are as given on pages that could be opened in December 2026, and they will change. The three layers aren't always easy to tell apart either. Strong noise reduction sits between the first and the third: a network that "removes" noise is also guessing what was there. {.take}

## Which setting should you change first? Five situations {#ch11}

::: strings
toc: Which setting first? Five situations
:::

First ask what this photo can least afford to lose: the motion, the depth or a clean picture. Set the dial that controls it, then use the others to get the brightness right. {.law}

I worked out the advice below from the models in earlier chapters, and the starting values follow common practice. Treat them as places to start, not as standards.

{.qs}
- **A child or a pet running.** Set the shutter first, starting at 1/500 s. The walker of chapter 4 already needed about 1/{=ch4.still} s from 5 m away; running or coming closer needs faster. Open the aperture, and if that isn't enough, raise the ISO. Grain is better than smear. {#q1}
- **One person against a soft background.** Open the aperture first, then move closer, and have the person stand away from the background. With a phone, the closer you are, the more of the blur is real. After using portrait mode, zoom in and check the edges of hair and glasses. {#q2}
- **A group in several rows, or a landscape.** Close the aperture first, starting around f/8, and focus on someone toward the front. Use the model in chapter 3 to check that both ends are covered. There is no need to go to f/22, where diffraction eats the detail. {#q3}
- **Night, and nothing moves.** Steady the camera first, against a wall or on a tripod. Keep the ISO low and the shutter slow. If you must hold the camera, start from the one-over-focal-length rule of chapter 4; stabilisation lets you go a few stops slower. When a phone is steady, its night mode may choose longer exposures by itself. {#q4}
- **Indoors, facing a window.** First decide which side matters. If you want both, use the phone's HDR, or shoot a little dark to save the view and lift the room afterwards. Areas that filled up can't be recovered; dark ones still have a chance. {#q5}

Two things help in every case. **Look for light**: moving someone to a window often does more than any setting, because lack of light is at the root of every noise problem. **Look at the result**: zoom in, check whether the eyes are sharp and whether bright areas have gone blank white, and then decide which dial to change.

You can also read a photo backwards. A background of round discs means a wide opening or a close subject. Silky water means a slow shutter. Grainy shadows mean little light. Coloured ripples on a fine grid mean that a colour was guessed wrongly.

To try these out, go back to [[#ch7|the three dials of chapter 7]], which can imitate the first four. Fix one dial, then see how the other two make up for it.

In one sentence: a camera sends the light from each point of a scene to its own place, counts it, and works out the picture you see. Aperture and shutter speed set how much is counted, ISO sets how bright it looks, and the more that is counted, the less has to be guessed. {#sum .sum}

::: footer
**Sources.** Opened and checked while writing: *Mozi*, "Explanations of the Canon, part 2" (Chinese Wikisource); K. D. Mielenz, "On the Diffraction Limit for Lensless Imaging", Journal of Research of NIST, 1999; the Harry Ransom Center's page on the Niépce heliograph; OpenStax, *University Physics* volume 3, chapter 2; H. H. Nasse, "Depth of Field and Bokeh", Zeiss, 2010; E. Martinec, "Noise, Dynamic Range and Bit Depth in Digital SLRs", University of Chicago, 2008 (the sensor data in chapters 6, 7 and 9, from its Canon 1D Mark III, measured by P. Ruevski); Aptina's white paper on pixels with dual conversion gain; EMVA Standard 1288, release 4.0; DxOMark glossary, "ISO speed", and its page on the Canon 1D Mark III (for the year); the daylight exposure table in Kodak data sheet E-28 (sunny 16, overcast); Axis, white paper on rolling shutters; Nikon on the optical low-pass filter; Adorama on stabilisation and hand-held shutter speeds; Murtagh et al., 2021, pooled outdoor walking speeds (abstract); US Patent 3,971,065 (Bayer, 1976); Malvar, He and Cutler, ICASSP 2004; Hasinoff et al., 2016; Liba et al., 2019; Wadhwa et al., 2018; Getty's article on Hippolyte Bayard; the Reuters report of 7 August 2006, as carried by the New Zealand Herald, and Press Gazette's report; Samsung's explanation of its moon pictures, 2023; World Press Photo, rules on manipulation for the 2027 contest; the C2PA explainer, version 2.2; Cyberspace Administration of China, labelling measures for AI-generated content; EU AI Act, Article 50, with notes on the 2026 amendment (Regulation 2026/1744) by Cooley, Lewis Silkin and the Future of Privacy Forum, as the official text of the amendment could not be opened; B. Eldagsen's own website. Abstract only: arXiv 2006.11840, 2102.11579, 1710.02134, 1904.08405, 2604.24890. Minor facts from secondary sources only: the exposure time of Daguerre's picture, on which accounts differ (Smarthistory, Smithsonian magazine and History.com, seen as search extracts); and, from English Wikipedia, the exposure value of a lamplit home, the white and black horse, T-numbers and the coordinates of illuminant A.

**Models.** Chapter 1: spot = hole + 2 × wavelength × distance ÷ hole, at 0.55 µm. Chapters 3, 7 and 9: thin lens, 1/f = 1/object distance + 1/image distance, with 1/1500 of the diagonal as the limit for sharp. Chapters 5 to 7: Poisson photons plus normally distributed read noise. Chapters 6 and 7: one raw unit is 5.0 electrons at ISO 100, and read noise squared = (0.0082 × ISO)² + 4.7² in raw units. Chapter 8: a test card of 96 × 64 pixels. White balance: sRGB primaries, daylight D65 to illuminant A.

Written by Claude Code (claude-opus-5-6); independently reviewed and revised by a separate Claude Code session (claude-opus-5-6). All figures, sample pictures and models were made for this page.
:::
