---
lang: en
title: How Does Green Screen Work, and Why Is It Green?
desc: How does a green screen separate a person from the wall? Try six working models of keying, hair, spill and LED walls, and see why green, and when blue.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.px: {v} px
u.m: {v} m
:::

# How Does Green Screen Work, and Why Is It Green? {#hero}

::: strings
kicker: Arts · Film · An Interactive Essay
:::

One hair, one wall.<br>How does a computer know which is which? {.sub}

Many pixels are not “person” or “wall” but **a share of each**: at the edge of a hair, perhaps 40% is hair and 60% is wall. A green screen helps because the wall’s colour is known in advance and is far from the colours of a person. The computer looks at how much greener a pixel is than it should be, estimates the person’s share, takes the wall’s part away, and fills that part with the new background. Hair, glass and motion blur are hardest because their share lies between 0 and 1. Green is the usual choice mainly because it does not stand out in human skin, while cameras and video formats record green in the most detail. For green clothes or grass, people switch to blue. {.lead}

This essay was written by AI. Outside claims and dates were checked against their sources, and the text says where only an abstract was read or a fact is second-hand. Six models really do the keying in your browser, on a cloth doll that the page draws itself, so the right answer is known and each result can be marked against it. There are no film stills and no photographs of people, and you never upload a picture or turn on a camera. Numbers I chose myself are labelled. {.note}

## What Is Behind a Weather Forecaster? {#ch1}

::: strings
toc: Behind a weather forecaster
:::

An empty wall. The map is added to the picture separately; on the wall itself there is nothing to see. {.law}

A forecaster on television reaches out and points straight at a cloud. In the studio there is often only a green wall behind them. So how do they know where to point? One American forecaster has shared the secret: there is a monitor on each side of the wall, showing the finished picture. A glance while turning tells them where their hand is on the map.

::: diagram dg-studio keys=dg.studio
cap: Figure 1. Two pictures go in and one comes out. Wherever the wall’s colour appears, the mixer puts the map’s colour from the same spot. (Sketch)
aria: Sketch: a person before a green wall and a weather map each have an arrow to a mixer in the middle; below it is the viewer’s picture, with the person in front of the map
wall: person, green wall
map: map
mix: mixer
home: what viewers see
home2: and the monitors
:::

This also explains an old rule: forecasters do not wear green to work. A Boston station once demonstrated it on St Patrick’s Day, when many people like to wear green. The green parts of the clothes turn into map along with the wall.

The machine does not recognise a person. It only looks at colour. Television calls this **keying**; film people speak of making a **matte**, a black-and-white picture that records what to keep and what to replace.

If every pixel were either person or wall, the story would end here. The trouble is that many pixels are both. {.take}

## How Can One Pixel Hold Two Things? {#ch2}

::: strings
toc: Two things in one pixel
:::

A camera adds up the light from a small patch and writes down one colour. Anything finer than the patch is blended with what lies behind it. {.law}

Put your face close to the screen and look at a filmed hair. It is usually not black but a run of lighter and darker grey-greens: the hair is thinner than a pixel, and wall shows in the rest.

::: diagram dg-pixel keys=dg.pixel
cap: Figure 2. A hair covers 40% of a pixel’s width. The camera cannot report “40% hair”; it hands over one blended colour. (The page computes the colours from light.)
aria: Left, nine squares with a thin black strip down the middle column; right, what the camera records, with the whole middle column turned dark green
real: the real thing
cam: what is recorded
a: hair covers 40%
b: one colour each
:::

As a formula it is short. Call the foreground’s share **alpha** (α). Then

pixel = α × foreground + (1 − α) × wall {#eq .eq}

Working forwards is easy. The hard part is working backwards. The camera gives you only the three numbers on the left, red, green and blue. You want the foreground’s three numbers and also α. Even if the wall was measured beforehand, **three equations cannot settle four unknowns**. In 1996 Alvy Ray Smith and James Blinn of Microsoft wrote this down as a proof: with one shot and no assumptions, infinitely many answers fit.

::: lab ch2-model
model.title: 1. Take one pixel apart
model.how: On the left is the truth: some foreground, and wall in the rest. In the middle is the one colour the camera records. Drag the gold “your guess” and watch the foreground it implies on the right. How many guesses make sense? Then change which numbers are used.
ctl.who: Foreground colour
ctl.grey: Grey
ctl.skin: Skin
ctl.blond: Blond hair
ctl.red: Red cloth
ctl.a: True share
ctl.g: Your guess
ctl.unit: Numbers used
ctl.light: Amounts of light
ctl.stored: Numbers in the file
cv.aria: Three squares: the truth, the recorded colour and the foreground worked out from the guess; below, a strip showing the foreground each guess would give, dark where impossible
cv.world: Truth
cv.pixel: Recorded
cv.fore: Worked out
cv.all: Every guess (dark: impossible)
read.c: Recorded (file numbers)
read.t: True foreground (file numbers)
read.f: Your foreground (file numbers)
read.r: Shares that make sense
none: none exists
range: {v}% to 100%
say.exact: Your guess is the true share, and the foreground comes back exactly. In real keying, nobody tells you this number.
say.other: This guess also makes sense: another foreground with another share gives the very same pixel. From this one colour, nobody can tell which is right.
say.never: This share is impossible. To make this pixel, the foreground would have to be darker than black or brighter than white.
say.storedOff: The share is right, but the foreground is wrong. The numbers in a file are not amounts of light, and adding and subtracting them directly goes astray.
say.storedNear: The share is right, and the file’s numbers come close, but only by luck. Try another colour or share.
say.storedOther: You are now using the numbers in the file. Set both sliders to the same share first, then compare the two sets of red, green and blue.
:::

When grey cloth and green wall each fill half the pixel, every guess from {=ch2.min}% to 100% makes sense. The whole skill of keying software is to **add one reasonable assumption** and pick one answer from that range.

The model also shows a common trap. The numbers in a picture file are not amounts of light but a curved code ([[what-colour-is#ch5|chapter 5 of “What Is Colour?”]] explains why). Mix 200 and 40 half and half. Averaging the stored numbers gives 120. Converting to light, mixing, and storing again gives {=ch2.light}. Taking apart works the same way. The grey above is really {=ch2.grey} {=ch2.grey} {=ch2.grey}; pulled apart with the stored numbers, it comes out as {=ch2.bad}, a pinkish purple. So careful compositing converts to light first and does its sums there. This page does the same: **a colour written as three whole numbers (0 to 255) is what a file stores, while sums and percentages are worked out in light**, unless the text says otherwise.

The share later became a fourth number stored beside a picture’s red, green and blue, called the alpha channel. Transparent images on web pages and see-through textures in games use it. For how a graphics chip stacks layers, see [[how-pixels-reach-a-screen#ch5|chapter 5 of “How Pixels Reach a Screen”]]. {.take}

## Why Is It Green, and When Is It Blue? {#ch3}

::: strings
toc: Why green, and when blue
:::

The wall’s colour has one job: not to appear in what you want to keep. Skin rules out red, which leaves green and blue. Choosing between them depends on the camera, and on the clothes. {.law}

Start with skin. Smith and Blinn’s paper writes typical skin as one part red with half a part each of green and blue, and says that the ratio is roughly the same whether the skin is lighter or darker. That is a simplification. The standard colour chart used in photography has a light and a dark skin patch. Converted to light, both have most red, least blue, and a little more green than blue. With a red wall, the face would go with the wall: only {=ch3.redLight}% of the light patch is kept, and {=ch3.redDark}% of the dark one.

::: diagram dg-parts keys=dg.parts
cap: Figure 3. How much red, green and blue light five colours contain. The skin ratio is from Smith and Blinn’s 1996 paper (which does not say whether it means light or stored numbers; here it is taken as light); the others are colours I chose for the doll.
aria: Five colour swatches with three bars each: skin has much red and equal green and blue; blond has much red, less green, little blue; jeans have most blue; the green wall is almost all green; the blue wall almost all blue
skin: skin
blond: blond hair
jeans: jeans
green: green wall
blue: blue wall
axis: amount of light →
:::

How does a computer measure how “wall-like” a pixel is? The classic trick is surprisingly simple: **subtract another colour from green**. Grey and white have as much green as blue, and skin nearly so, which leaves almost nothing. The green wall leaves a lot over. How much is left tells you the wall’s share. This is the **colour-difference** method. Petro Vlahos applied for a patent on it for film in 1959 and for an electronic version in 1969. The wall was blue then, and green was subtracted from blue.

::: lab ch3-model
model.title: 2. Try another wall
model.how: The first picture is what was filmed, the second the result over a new background. First make the wall red and look at the face. Then use the green wall with blond hair and try both subtractions. Whatever is taken for wall lets the dusk show through.
ctl.wall: Wall colour
ctl.green: Green
ctl.blue: Blue
ctl.red: Red
ctl.rule: Wall colour minus
ctl.one: One other colour
ctl.both: Larger of the other two
ctl.hair: The doll’s hair
ctl.dark: Dark
ctl.blond: Blond
cv.aria: Left, a cloth doll before a coloured wall with a drinking glass beside it and a red ball flying past; right, the same cut out and placed on a dusk background
cv.photo: Filmed
cv.out: New background
read.s: Skin kept
read.h: Hair kept
read.g: Grey coat kept
read.j: Jeans kept
read.e: Average error, soft parts
say.red: The red wall takes the face and hands first: red is what skin has most of. So a red wall is a poor choice for filming people.
say.blue: With a blue wall the jeans turn partly see-through, because they contain blue themselves. The face and the coat are fine.
say.blond: The blond hair is taken for wall. Yellow is red plus green, so it has far more green than blue, and “green minus blue” is fooled. Try the larger of the two.
say.one: This doll’s skin and grey coat have equal green and blue, so “green minus blue” is exactly right for them, even at half-transparent edges. Now try blond hair.
say.both: No solid part is lost. The cost is at the edges: the red ball’s blur is cut too solid, because its red pushes the difference down further.
:::

The readings show something that is seldom mentioned: each subtraction has its strength. With the dark-haired doll, subtracting blue is off by only {=ch3.softOne}% on average in the half-transparent parts, but it keeps only {=ch3.blond}% of blond hair. Subtracting the larger one saves the blond hair, while the edge error rises to {=ch3.softBoth}%. One discount applies. The doll’s skin follows the paper’s ratio, with green and blue exactly equal. With the two patches from the colour chart, subtracting blue loses {=ch3.leakLight}% of the light one and {=ch3.leakDark}% of the dark one, while subtracting the larger loses nothing. No formula is right for every colour, which is what the proof in the last chapter looks like in practice.

Now “why green?” can be answered. Here are the usual reasons, sorted into two piles.

### Can be calculated or looked up {#h.measured .sub3}

- **Skin is not in the way.** Green and blue are both far from skin colour. Red is not: in the model above, a red wall leaves only {=ch3.skinRed}% of the doll’s face. {#m1}
- **Cameras record green in the most detail.** Most colour sensors use the layout in Bayer’s 1976 patent: of every four light-sensing spots, two sit behind green filters and one each behind red and blue (see [[how-a-camera-makes-a-picture#ch8|chapter 8 of “How Does a Camera Make a Picture?”]]). {#m2}
- **Video also records green in the most detail.** The common HD standard splits a picture into brightness and colour. Brightness is kept for every pixel, colour often only once for several. Green makes up {=ch3.luma}% of brightness and blue only {=ch3.lumaBlue}%. Chapter 6 works out how much this matters for keying. {#m3}

::: diagram dg-sensor keys=dg.sensor
cap: Figure 4. Left, the filters on a sensor: half are green. Right, how much red, green and blue count in HD video’s brightness signal (the BT.709 weights).
aria: Left, a four by four grid of colour squares, eight green, four red, four blue; right, three bars: red 21%, green 72%, blue 7%
grid: sensor
bright: brightness signal
:::

### Experience and habit in the trade {#h.custom .sub3}

- **Blue in the days of film, more green with digital.** Vlahos’s 1971 patent calls blue ordinarily the most practical, because saturated blue is rare in nature. His 1978 patent says green would work, but that blue is preferred and widely used. By 1996 Smith and Blinn were seeing more and more green screens in video. {#c1}
- **Blue for plants and green clothes, green for a lot of water.** This is really the same rule: do not match what you want to keep. {#c2}
- **Blue for night scenes, green for day.** A blue wall is darker and throws less light on people, and a little leftover blue does not show in a night scene. {#c3}
- **Blue for blond hair.** Camera people say so, but the model above shows that it also depends on which subtraction the software uses. {#c4}

The last three in the second pile come from a guide by Adobe based on interviews with people in the trade. They are craft knowledge, not measurements.

Another popular answer is that screens are green because the human eye is most sensitive to green. But nobody keys by eye, and the audience never sees the wall. The claim is half right, though: Bayer’s patent gives green a double share precisely because the eye uses green light to see detail. The eye’s influence arrives **through the design of cameras and video formats**. {.take}

## Why Are Hair, Glass and Shadows the Hardest to Key? {#ch4}

::: strings
toc: Hair, glass and shadows
:::

A solid part needs only a yes or a no. A half-transparent part needs “how much”, and that is exactly where noise and uneven light do the most harm. {.law}

Cut a portrait out of paper. The shoulders are easy and the hair is impossible. The scissors are not too blunt: there simply is no line there to cut along.

::: diagram dg-soft keys=dg.soft
cap: Figure 5. Three sources of “how much”. They look different, but in the camera they become the same thing: foreground and wall blended in one pixel. (Sketch)
aria: Three sketches: fine strands of hair, a red ball with motion blur, and a see-through glass, each before a green wall
hair: Fine: hair, fluff
hair2: thinner than a pixel
blur: Fast: a hand, a ball
blur2: moves during exposure
glass: Clear: glass, smoke
glass2: light passes through
:::

The second is often forgotten. While the shutter is open, the ball moves from here to there, and a pixel at its edge sees ball for part of the time and wall for the rest ([[how-a-camera-makes-a-picture#ch4|how motion blur arises]]). So the edge of a fast hand is half transparent, just like hair.

Real pictures bring two more troubles: the camera’s numbers jitter a little, and no wall is equally bright everywhere. So almost every keyer has two controls: **below this, call it all wall; above that, call it all person; stretch what lies between.**

::: lab ch4-model
model.title: 3. Two controls and a head of hair
model.how: The starting setting is too harsh: a clean wall, but thinning hair. Drag the first control slowly left and the hair returns; go too far and the wall is no longer cleared (clearest under “Your matte”). Then make the wall’s light more uneven and search again.
ctl.lo: Below: wall
ctl.hi: Above: doll
ctl.u: Uneven light
ctl.view: Show
ctl.out: New background
ctl.matte: Your matte
ctl.truth: True matte
ctl.photo: Filmed
cv.aria: Left, the whole picture; right, the hair enlarged; you can switch between the result, the matte, the true matte and the filmed picture
cv.out: New background
cv.matte: Your matte (white: keep)
cv.truth: True matte
cv.photo: Filmed
cv.zoom: Gold box, enlarged
read.w: Wall not cleared
read.h: Total hair (true: 100)
read.g: Average error, glass
read.e: Average error, soft parts
say.wall: The wall is not cleared yet. Under “Your matte”, grey specks fill what should be black, most of them on the darker side; over the new background they dim it a little.
say.holes: The wall is clean, but some solid parts of the doll are slightly see-through. Move the second control a little left.
say.eaten: The wall is clean, but hair is missing. Some of what was thrown away as wall was the finest strands.
say.good: A rather good setting: a clean wall and most of the hair. Compare it with the true matte.
say.fair: The wall is clean and the total hair is about right, but its balance is off: fine strands too faint, thick ones too solid. Check the reading for the glass.
:::

I added a little random noise, and the wall gets 10% darker from left to right. With the first control at 10% and the second at 100%, the wall is just clean and {=ch4.even}% of the hair remains. If the wall gets 40% darker instead, the same setting leaves grey specks in the matte on {=ch4.leftOver}% of it. You have to turn the first control up to 40% (the second at 95%), and then only {=ch4.uneven}% of the hair is left. **When the lighting is uneven, the hair pays for it.**

Shadows are hard in another way. A person’s shadow falls on the wall and darkens the green. Is it wall, or something to keep? Sometimes you want it, so that the person seems to stand on the ground. Vlahos’s 1978 patent has controls for keeping a shadow and even deepening it. But the machine only sees a darker green. It cannot tell a shadow from a badly lit wall.

The glass in this model only blocks some light and does not bend the view. Real glass does: things seen through a wine glass are distorted, and the new background put in by keying will not be. {.take}

## Why Does Green Light Get onto Faces? {#ch5}

::: strings
toc: Green light on faces
:::

A large green wall is also a large green lamp. The closer you stand and the bigger it is, the more green lands on your edges. {.law}

Hold a bright red sheet of paper beside your cheek in front of a mirror, and the cheek turns reddish. A green wall does the same, but it is large, bright and right behind the person.

::: diagram dg-spill keys=dg.spill
cap: Figure 6. Green light reflected from the wall falls on the back of a person, and the camera sees just the rim of it. (Sketch, not to scale)
aria: Left, a green wall with three green arrows towards a circle in the middle; the side of the circle facing the wall has a green crescent; a camera stands on the right
wall: green wall
thing: face, shoulder, hair
rim: green rim
cam: camera
:::

This is called **spill**. It does harm twice. Over a night scene, the person still wears a green outline. And because the rim has turned greener, keying takes it for slightly transparent.

::: lab ch5-model
model.title: 4. Move the balls away from the wall
model.how: Each of the four balls has a round wall behind it. Only the right half is drawn, so that the edge is easy to see. Drag the distance and watch the green rims fade in the top row. In the bottom row a rule has taken the green away. Which ball does the rule harm?
ctl.d: Distance to wall
ctl.s: Wall diameter
ctl.wall: Wall colour
ctl.green: Green
ctl.blue: Blue
cv.aria: Two rows of balls, from left to right grey, skin, blond and leaf green; the top row has rims tinted by the wall, the bottom row has the tint removed
cv.before: As filmed
cv.after: Spill removed
read.r: Rim’s share of wall light
read.x: Grey rim: wall colour above red
read.y: After removal
read.k: Rim counted as solid
say.strong: Too close. The grey ball’s rim clearly shows the wall’s colour, and keying will make the edge slightly see-through.
say.some: A faint tint is still visible. The rule alone can usually remove it.
say.little: Almost nothing to see. A few steps forward save work later.
say.leaf: The leaf-green ball on the far right changes colour in the bottom row: the rule cannot tell its own green from the wall’s.
say.leafBlue: With a blue wall the leaf-green ball is safe; now blue things would fade.
:::

The rule is one sentence: **green may not exceed the larger of red and blue**, and any excess is cut off. Grey, white and skin obey it already and are untouched. A real green leaf is out of luck. Vlahos’s 1971 patent already cut blue back to the level of green, and the 1977 one relaxed the limit so that pale blues such as blue eyes and denim could survive.

Distance does more than most people expect. For a wall 3 metres across, the green at the grey ball’s rim exceeds the red by {=ch5.half}% at half a metre, {=ch5.two}% at 2 metres and {=ch5.three}% at 3 metres. But “twice as far, a quarter of the light” holds only at a good distance. Right next to a large wall, the wall already fills half your surroundings, and moving closer adds little. The model adds up the light from the whole wall, piece by piece.

How bright the front light is and how green the wall is are my own choices, so do not carry these percentages elsewhere. The model’s wall is evenly lit, and there is no light from a floor or side walls. In a real studio, a green floor lighting people from below is often worse. {.take}

## Why Does Compressed Video Key Badly? {#ch6}

::: strings
toc: Why compressed video keys badly
:::

Two videos that look equally sharp may differ fourfold in colour detail. Colour is what keying runs on. {.law}

Someone films a green screen on a phone. The picture looks sharp, but the key has blocky, stair-stepped edges. They blame the software.

The first way most video saves space is to store colour more coarsely than brightness: brightness once for every pixel, colour once for every two or four. Eyes hardly mind. JPEG photos often do the same, and [[how-jpeg-shrinks-a-photo#ch5|chapter 5 of “How Does JPEG Compression Work”]] explains why it works. Keying, though, minds a lot. For where the names 4:4:4, 4:2:2 and 4:2:0 come from, with a picture and a model to try, see [[how-pixels-reach-a-screen#ch7|chapter 7 of “How Pixels Reach a Screen”]]. Here we look only at what it does to a matte.

::: lab ch6-model
model.title: 5. Store colour more coarsely and see the matte
model.how: Both pictures are mattes: white is kept, black is replaced. Compare “every pixel” with “every 2 × 2” and look at the enlarged hair in the second picture. Then try the blue wall.
ctl.mode: Colour is stored once for
ctl.full: Every pixel (4:4:4)
ctl.half: Every 2 across (4:2:2)
ctl.quarter: Every 2 × 2 (4:2:0)
ctl.wide: Every 4 across (4:1:1)
ctl.wall: Wall colour
ctl.green: Green
ctl.blue: Blue
cv.aria: Left, the whole black-and-white matte; right, the hair enlarged, blockier the more coarsely colour is stored
cv.matte: Matte
cv.zoom: Gold box, enlarged
each: {v} px
read.n: One colour covers
read.w: Straight edge, most wrong
read.e: Average error, soft parts
say.full: No colour is lost. The straight edge has no errors, and what remains comes from the subtraction itself, not from compression.
say.half: If a straight edge falls in the middle of a pair, both pixels come out wrong, so at most {v}. If it falls between two pairs, it happens to be fine.
say.quarter: At most {v} wrong pixels across, and blurring up and down as well. Television signals and video files are often stored this way.
say.wide: At most {v} wrong pixels across, and the hair turns into short horizontal bars.
:::

In this picture, going from 4:4:4 to 4:2:0 raises the average error in the soft parts from {=ch6.gFull}% to {=ch6.gQ}% with a green wall. With a blue wall it goes from {=ch6.bFull}% to {=ch6.bQ}%, which is worse. That is the weight behind the reason in chapter 3: most of green travels with brightness and keeps its detail, while blue depends almost entirely on the colour part.

The model does only this one step, and enlarges the colour by plain copying. Real video is also cut into blocks, rounded and predicted from frame to frame, which adds more faults. Good software also fills in colour more cleverly, which does somewhat better than here. {.take}

## How Did Films Change Backgrounds Without Computers? {#ch7}

::: strings
toc: Before computers
:::

Film served as its own mask: make a black silhouette, let it cover what must not be exposed, then fill the hole. {.law}

You may have cut a hole in paper, covered a page with it and sprayed paint, so that only the hole was coloured. Old films changed backgrounds the same way, except that the paper needed a new cut for every frame.

In 1901 Georges Méliès made “The Man with the Rubber Head”, in which his own head is blown up like a balloon. According to a silent-film reviewer (and the Wikipedia article agrees), he filmed the head before a black background and exposed the same film twice, once for the head and once for the laboratory. Black barely affects film, so it keeps an empty space free. But the person has to stay inside that space and cannot pass in front of anything else.

In 1916 Frank Williams of Los Angeles applied for a patent, granted in 1918. His example is a boy racing against himself, with the two figures even overlapping. He adds that a train could be shown rushing at someone on the track without putting the actor there.

::: diagram dg-matte keys=dg.matte
cap: Figure 7. The idea of Williams’s patent. The mask moves with the person frame by frame, hence the name **travelling matte**. (Sketch; the switching between positive and negative film is left out)
aria: Four steps: a person before black; a black silhouette on white; a landscape with a person-shaped black hole; the person filled into the hole
a: film before black
a2: backdrop stays blank
b: make a silhouette
b2: this is the matte
c: print the landscape
c2: leaving a hole
d: print the person
d2: into the hole
:::

If the silhouette and the hole differ even slightly, a bright or black line appears around the person. So people tried letting **colour** do the blocking. In Carroll Dunning’s patent, granted in 1927, actors stand before a yellow screen, and the camera holds a blue-toned film of the scenery in front of the fresh film. The blue parts block the yellow light, so the scenery is printed. Light from the actors passes through, so they stay in front. The patent therefore asks that nothing on the actors be yellow or red. Coloured screens were already at work in the days of black-and-white film.

Colour film needed another way. Popular histories often start blue screen with “The Thief of Bagdad” (1940) and Larry Butler, and the film did win that year’s special-effects Oscar. I found no first-hand record, and Dunning’s coloured screen is older, so this essay does not say “first”.

::: diagram dg-dates keys=dg.dates
cap: Figure 8. Some steps over more than a century. For patents, the year is the year of grant. The entries for 1901 and 1940 are second-hand.
aria: A vertical timeline from double exposure before black in 1901 to the LED wall in 2020
y1901: Méliès: black, two exposures
y1918: Williams: travelling matte
y1927: Dunning: yellow screen
y1940: “Thief of Bagdad”: blue screen
y1963: Vlahos: sodium light
y1964: Vlahos: colour difference
y1971: Vlahos: electronic keying
y1996: two walls, an exact answer
y2020: ILM shows its LED wall
:::

A key step was Vlahos’s colour-difference patent, granted in 1964. Earlier blue-screen work needed two opposite black-and-white mattes, and any mismatch at the edges showed. He combined the green record with a “colour-difference mask” to build a blue record without the screen in it, and so did away with the matte that was hardest to line up. The patent names glassware, cigarette smoke, blowing hair and blurred moving edges as things it can handle. According to the SMPTE Journal he received an Oscar in 1964 for travelling-matte work. Wikipedia’s list for the 1964 awards gives three names: Vlahos, Wadsworth Pohl and Ub Iwerks, whom the next chapter meets. (I could not open the Academy’s own database.) He later built the idea into electronic equipment for television studios, and won an Emmy in 1978.

Editing also joins different pictures into a place that does not exist, only one after another instead of side by side: see [[how-film-editing-works#ch8|chapter 8 of “Types of Cuts and the Kuleshov Effect”]]. Animation composites too: the ink-wash film about tadpoles looking for their mother was coloured in layers, which special filming then combined into one picture. See [[how-animation-works#ch9|chapter 9 of “How Does Animation Work?”]]. {.take}

## Can an Extra Shot End the Guessing? {#ch8}

::: strings
toc: One extra shot, no guessing
:::

One shot cannot settle the answer, so get more information: give the matte its own strip of film, or change the wall and shoot again. {.law}

You want to know how many red and how many white balls are in a box. The total weight alone will not tell you. Weigh it once more in a different way, and you can work it out.

The first way to get more information is **sodium light**. A sodium lamp gives almost only one yellow, near a wavelength of 589 nanometres. Vlahos’s patent, filed in 1958, lights the backing with sodium lamps and the actors with white light. Inside the camera, a prism with many thin coatings picks out that one yellow and sends it to a second strip of film. The first strip records the person in colour before an almost black backing; the second records only the backing, with the person as a black silhouette. **The matte is filmed, not guessed.**

::: diagram dg-sodium keys=dg.sodium
cap: Figure 9. Filming with sodium light. One beam is split in two, so person and matte are recorded at the same moment. (Sketch)
aria: Left, a yellow backing and a person, whose light enters a prism in the middle; the path to the right records the person in colour, the path down records a black silhouette on a bright ground
wall: sodium-lit backing
prism: prism
colour: in colour
mask: matte
:::

Why does removing one yellow not spoil the person’s colours? The patent says that about 90% of the actors’ light remains after the split, and that most colour film was not very sensitive in that band anyway. As for separation, the matte film receives light from the backing and from the actors in a ratio of about 300 to 1.

Disney’s account is that Ub Iwerks pioneered the technique in the 1950s, that only three prisms were made, and that the original was used for “Mary Poppins” (1964). The patent names Vlahos and belonged to a film-industry research body. Both are on record, so both are given here; the 1964 award also went to both. In 2024 Paul Debevec and Niko Pueringer rebuilt the process from off-the-shelf parts: two digital cinema cameras, a beam-splitting prism, low-pressure sodium lamps and a few filters (abstract).

The second way needs no special lamps, but it does need **two shots**.

::: diagram dg-count keys=dg.count
cap: Figure 10. Count them. With one wall, three numbers for four unknowns; with two walls, six numbers for four unknowns, which is more than enough.
aria: Two rows compared: with one wall three known boxes and four unknown; with two walls six known boxes and four unknown
one: one shot
two: another wall, second shot
have: camera gives
want: you want
:::

The idea fits in one sentence. Change the wall: solid parts keep their colour, empty parts change completely with the wall, and half-transparent parts change partly. **As much as it changes, that much is empty.** Smith and Blinn proved in 1996 that there is exactly one answer whenever the two walls differ in colour at that pixel.

::: lab ch8-model
model.title: 6. The same doll before two walls
model.how: The first shot uses a green wall; you choose the second. The answer is now almost perfect. Then try its weak spots: move the doll by 1 pixel between shots, or put a little less light on it in the second shot.
ctl.second: Second wall
ctl.blue: Blue
ctl.black: Black
ctl.green: Green again
ctl.s: Movement
ctl.b: Light on the doll
cv.aria: Left, the doll cut out over a new background; right, the glass’s matte enlarged; if both walls are the same, the two original shots
cv.out: New background
cv.zoom: The glass’s matte, enlarged
cv.first: First shot
cv.second: Second shot
read.e: Two walls: average error, soft parts
read.l: Solid parts leaking
read.o: One wall: average error, soft parts
say.exact: Hair, blur and glass all come back, with no assumption about colour. The tiny error left comes from rounding colours to 8-bit whole numbers.
say.none: The two walls are identical, so the second shot adds no information. There are infinitely many answers again and nothing to compute.
say.moved: After the movement the two shots no longer line up. Fine transparent lines appear inside the body, and the edges break up. A living person cannot stay perfectly still.
say.darker: The doll got a little less light in the second shot (the wall did not change). The computer thinks light has leaked away through the doll, so solid parts become a little see-through.
say.brighter: The doll got a little more light in the second shot (the wall did not change). Solid parts are fine, because a share cannot exceed 100%, but glass and hair are cut too solid.
say.cancel: The light on the doll changed (the wall did not), yet the harm is small. The green and blue walls differ in green and blue, and most of this doll has about equal green and blue, so the two errors cancel. A black wall is not so lucky.
:::

The average error in the soft parts is {=ch8.one}% with one green wall (subtracting the larger colour, as in chapter 3) and {=ch8.two}% with two. Move the doll one pixel and it is back to {=ch8.shift}%. With a black second wall, 10% less light on the doll (and none less on the wall) makes {=ch8.leak}% of the doll’s solid pixels leak a little; with a blue one, {=ch8.cancel}%.

So the method suits things that keep still: bottles, flowers, models. The paper itself uses glasses and vases. The authors later added that a system built in the 1980s for the animation studio Hanna-Barbera had already done this with one white and one black backing; drawings keep still too. The method has another use: setting exams for other methods, because it knows the right answer. {.take}

## Will LED Walls Replace Green Screens? {#ch9}

::: strings
toc: LED walls and green screens
:::

A green screen leaves the background for later. An LED wall needs it ready now. One is easy to change; the other gets the light right. {.law}

Imagine filming someone in mirror-like armour. Before a green screen, the armour reflects green everywhere, and someone has to repair it patch by patch. With a glowing desert behind them, it reflects a desert.

In February 2020 Industrial Light & Magic (ILM) presented the stage used for “The Mandalorian”: an LED wall about 6 metres high, curved through 270 degrees, with an LED ceiling, around a space about 23 metres across. A game engine drew the scenery live, changing the perspective with the position of the camera. The company says that more than half of the first season was filmed this way.

::: diagram dg-led keys=dg.led
cap: Figure 11. The same shiny ball before two backgrounds. The difference is not only behind the ball but also on its edge. (Sketch)
aria: Top, a grey ball before a green wall, with a green edge; bottom, a grey ball before a screen showing mountains and a moon, with a warm edge
green: Green screen
green1: wrong light, to repair
green2: choose scenery later
green3: cheap, fits a room
led: LED wall
led1: light roughly right
led2: scenery needed first
led3: costly, moiré risk
:::

There is no keying and no green spill, and nobody has to work out the hair, because light from the background really does come through between the strands. But there are new troubles. The screen is a grid of lamps, and focusing on it can produce moiré, a pattern like ripples on water, so the background often has to be slightly out of focus. If the screen is close but shows distant mountains, there is no way to make the mountains sharp. The picture also lags: that system took about 8 frames from learning the camera’s position to drawing the wall, so it drew a larger patch than needed as a margin. When such things went wrong, the team still replaced the background afterwards. (These details are from fxguide’s interviews with the team.)

So it is more accurate to speak of a division of labour. When the background is settled early, there are many reflections and actors need to see their surroundings, an LED wall fits. When the background will be decided later, or the budget covers one piece of cloth, a green screen fits.

A third way uses no screen at all. Virtual backgrounds in video calls and portrait modes on phones have a program guess where the person is: see [[how-a-camera-makes-a-picture#ch9|chapter 9 of “How Does a Camera Make a Picture?”]]. They have no known wall colour to work from and can only rely on having seen many people. The next chapter says how good the guessing has become. {.take}

## How Far Has Keying Come? (December 2026) {#ch10}

::: strings
toc: The frontier, December 2026
:::

Programs guess better and better. But one shot always allowed more than one answer, and a very good guess is still a guess. {.law}

An experienced builder can look at your house and say how thick the walls are. They are usually right, because they have seen so many walls. But they have not measured.

### Settled {#h.settled .sub3}

- **Pixels are blends, and one shot cannot take them apart.** This is arithmetic, whatever the software. One more piece of information can do it: a second wall, a second strip of film, or a picture of the empty background. {#f1}
- **A shot of the empty background helps a great deal.** A paper from the end of 2020 lets the program see one extra picture without the person. On a graphics card of the time it handled 4K video live at 30 frames per second while preserving strands of hair (abstract). Smith and Blinn also noted in 1996 that first filming the empty backing deals with uneven light on it. {#f2}

### Demonstrated, still changing {#h.demo .sub3}

- **Let the lighting help.** “Magenta Green Screen” (2023) keeps the screen green but lights the actor only with red and blue. In the green channel the actor is then a clean black silhouette, which serves directly as a matte. A program fills in the actor’s missing green (abstract). The matte is measured; the colour is guessed. {#f3}
- **Neural networks trained to take green screens apart.** In February 2026 Niko Pueringer of the video team Corridor published the code of CorridorKey. It gives a matte and also tries to recover the foreground’s own colour in each half-transparent pixel. Its description says “physically accurate”. Given chapter 2, a safer wording is that on common pictures it guesses very well. {#f4}
- **Keying video without a screen.** VideoMaMa (January 2026) turns rough outlines into fine mattes and was trained only on synthetic data. SAM2Matting (June) first follows an object and then refines its edges, and was trained only on still images. TokenMatte (November) gives the share for each pixel directly. The last two say they beat earlier methods. I read only the abstracts of all three and found no comparison of them made by someone else. {#f5}

### Still unclear {#h.open .sub3}

- **What counts as the right answer?** Marking the share of every hair in real video by hand is hardly possible. So some papers train on synthetic pictures, while the authors of Magenta Green Screen propose recording the answer directly with special lighting. All three abstracts above say that video with marked answers is scarce, expensive or narrow. {#f6}
- **Will it make things up?** A program that has learned what hair usually looks like may draw beautiful strands that were never there. That is fine for a film, but not for evidence or measurement. {#f7}

For how a neural network learns from many examples, see [[what-a-neural-network-is#ch6|chapter 6 of “What Is a Neural Network?”]]. This chapter will go out of date, which is why its title carries a date. {.take}

## What Should You Fix First in Your Own Video? {#ch11}

::: strings
toc: Your own video: three fixes
:::

The controls in the software only share out the losses. To make the losses smaller, act before you press record. {.law}

You want to record a talk with your own slides behind you, and all you have is a green cloth. The models in the earlier chapters suggest an order.

{.qs}
1. **First, light the wall evenly.** In chapter 4, a wall that got 40% darker cost about half the hair. Creases, bright spots and your own shadow all count as uneven. Take a picture of the wall and compare its brightest and darkest parts. {#q1}
2. **Next, stand further from the wall.** In chapter 5, moving from half a metre to 2 metres removed most of the green tint, and your shadow no longer lands on the wall. Use separate lamps for the wall and for yourself if you can. {#q2}
3. **Then keep more colour detail.** In chapter 6, the more coarsely colour was stored, the bigger the blocks at the edges. If your device offers 4:2:2 or a higher bit rate, choose it. If not, make the person larger in the picture, so that the hair covers more pixels. {#q3}

After these three, look at the clothes: if you are wearing green, change, or use a blue cloth. Only then turn to the two controls in the software. Start loose and tighten bit by bit, watching the hair and not the wall.

This also helps when you look at other people’s composites. Check for an odd-coloured line around the hair, then whether the light on the person comes from the same side as the light in the background, then whether there is a shadow at the feet. When a composite goes unnoticed, it is often not because of a perfect key but because **the light matches**.

A computer does not know what hair is. It knows only what colour the wall should be, and how far this pixel is from it. The rest takes a good assumption, or one more shot. {#sum .sum}

The models contain one cloth doll, one glass that does not bend light and one flying ball, in a picture of 160 × 120 pixels. Real pictures are far larger, and lens flare, compression and colour grading are not included. {.take}

::: footer
**Main sources** (“abstract” means only the abstract was read; the full table is in this page’s writing record)

**Principles**: Smith and Blinn, <a href="https://www.alvyray.com/Papers/CG/blusig96.pdf" rel="noopener">“Blue Screen Matting”, 1996</a> (the blending equation, the proof of infinitely many answers, the skin ratio, the two-wall solution and the 1997 addendum); the light and dark skin patches, <a href="https://en.wikipedia.org/wiki/ColorChecker" rel="noopener">values of the ColorChecker chart</a> (second-hand, from Wikipedia); brightness weights, <a href="https://www.w3.org/TR/WCAG22/#dfn-relative-luminance" rel="noopener">relative luminance in WCAG 2.2</a> (the same numbers as BT.709; video applies them to stored numbers, not to light).

**Patents**: Williams, <a href="https://patents.google.com/patent/US1273435A/en" rel="noopener">1918</a>; Dunning, <a href="https://patents.google.com/patent/US1613163A/en" rel="noopener">1927</a>; Vlahos, <a href="https://patents.google.com/patent/US3095304A/en" rel="noopener">1963 (sodium light)</a>, <a href="https://patents.google.com/patent/US3158477A/en" rel="noopener">1964 (colour difference)</a>, <a href="https://patents.google.com/patent/US3595987A/en" rel="noopener">1971 (electronic)</a>, <a href="https://patents.google.com/patent/US4007487A/en" rel="noopener">1977 (spill)</a>, <a href="https://patents.google.com/patent/US4100569A/en" rel="noopener">1978</a>; Bayer, <a href="https://patents.google.com/patent/US3971065A/en" rel="noopener">1976</a>.

**History**: Méliès, <a href="https://moviessilently.com/2022/08/22/the-man-with-the-rubber-head-1901-a-silent-film-review/" rel="noopener">a review at Movies Silently</a> and <a href="https://en.wikipedia.org/wiki/The_Man_with_the_Rubber_Head" rel="noopener">Wikipedia</a> (both second-hand); “The Thief of Bagdad”, <a href="https://filmsite.org/visualeffects6.html" rel="noopener">Filmsite</a> (second-hand); Vlahos’s awards, <a href="https://journal.smpte.org/periodicals/SMPTE%20Journal/103/4/18/07270216.pdf" rel="noopener">SMPTE Journal, 1994</a>, and the three names of the 1964 award, <a href="https://en.wikipedia.org/wiki/Academy_Scientific_and_Technical_Award" rel="noopener">Wikipedia</a> (second-hand); Iwerks and the prisms, <a href="https://thewaltdisneycompany.com/news/sodium-vapor-process/" rel="noopener">The Walt Disney Company</a>; rebuilding the sodium process, Debevec and Pueringer, <a href="https://history.siggraph.org/?p=163304" rel="noopener">2024</a> (abstract).

**Practice**: forecasters’ monitors, <a href="https://au.news.yahoo.com/heres-weather-forecasters-know-where-060006906.html" rel="noopener">Yahoo News</a>; green clothes, <a href="https://www.cbsnews.com/boston/news/why-you-cant-wear-green-on-the-green-screen" rel="noopener">CBS Boston</a>; green or blue, <a href="https://www.adobe.com/creativecloud/video/discover/blue-screen-vs-green-screen" rel="noopener">Adobe’s guide</a>; LED walls, <a href="https://www.ilm.com/groundbreaking-led-stage-production-technology-created-for-hit-lucasfilm-series-the-mandalorian/" rel="noopener">ILM 2020</a> and <a href="https://www.fxguide.com/fxfeatured/art-of-led-wall-virtual-production-part-one-lessons-from-the-mandalorian/" rel="noopener">fxguide 2020</a>.

**Frontier**: background matting, <a href="https://arxiv.org/abs/2012.07810" rel="noopener">2020</a> (abstract); Magenta Green Screen, <a href="https://arxiv.org/abs/2306.13702" rel="noopener">2023</a> (abstract); <a href="https://github.com/nikopueringer/CorridorKey" rel="noopener">CorridorKey’s description</a>, 2026; VideoMaMa, <a href="https://arxiv.org/abs/2601.14255" rel="noopener">2026</a> (abstract); SAM2Matting, <a href="https://arxiv.org/abs/2606.27339" rel="noopener">2026</a> (abstract); TokenMatte, <a href="https://arxiv.org/abs/2611.32675" rel="noopener">2026</a> (abstract).
:::
