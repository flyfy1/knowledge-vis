---
lang: en
title: What Can Newborns See? How a Baby's Vision Develops
desc: Newborns can see, but only what is big and bold: detail is blurred, colour is weak. Do they know a face? Real measurements turned into filters you can try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.cpd: {v} per degree
u.cm: {v} cm
u.mm: {v} mm
u.m: {v} m
na: —
to: {a} to {b}
times: {x} times apart
:::

# What Can Newborns See? {#hero}

::: strings
kicker: Raising children · The child's mind · A hands-on essay
:::

What does the world look like<br>to somebody who is one day old? {.sub}

**They can see, but only coarsely.** A baby a few days old can tell large areas of light and dark apart, and broad stripes from plain grey. Detail is blurred, faint differences are missed, and colours have the best chance when they are large and strong. Nor does everything count alike: in several studies, babies soon after birth turned further to follow patterns that resemble a face. The ability to see detail grows fast in the first months and goes on growing for years. {.lead}

This is popular science, not medical advice, and no doctor has checked it. Every age here belongs to a group of children in one particular study, and children of the same age differ widely. None of it can tell you how well any one child sees. The “baby's view” pictures were computed by me from published measurements: **a filtered picture shows which information gets through, not what a baby experiences.** The essay was written by an AI, and the end of the page lists which papers I read only as abstracts. {.note}

## How do we know what a newborn can see? {#ch1}

::: strings
toc: How we know what a newborn sees
:::

A baby can't tell you, but a baby can turn and look. Put stripes beside an equally bright grey. If the baby looks towards the stripes again and again, the stripes are visible to them. {.law}

In 1963 the psychologist Robert Fantz reported in *Science* that babies under five days old consistently looked more at black-and-white patterns than at plain coloured surfaces. Later researchers turned that preference into a measuring method called **preferential looking**.

::: diagram dg-look keys=dg.look
cap: Figure 1. Preferential looking. Both sides have the same average brightness; only one has stripes. The tester hides behind a small hole, watches the baby's eyes and head, and guesses where the stripes are. Schematic, not to scale.
aria: Drawing of a grey board with black and white stripes on the left, equally bright grey on the right and a small hole in the middle. In front is the back of a baby's head, with an arrow towards the stripes
a: stripes
b: equal grey
c: the tester is behind the hole
d: Which side?
:::

The trick is that the tester doesn't know which side has the stripes. The baby's gaze is the only clue. Pure guessing is right half the time, so the question isn't whether the tester was right, but **how much more often than by guessing**. Getting 15 or more out of 20 by luck alone has a chance of only {=ch1.p15}%.

::: lab ch1-model
model.title: Stripes or grey?
model.how: Here is a made-up baby with a hidden limit: the finest stripes they can see. Choose how many times each kind of stripe is tested and how often the baby is looking elsewhere, and see which stripes beat guessing. Then tick “Show the answer”.
model.limit: Limits: the baby is invented, and so is the steepness of the change from seen to unseen. “Pairs per degree” says how fine the stripes are; chapter 2 explains it. Real tests use calibrated cards and trained testers. This model can't be used to test a child at home.
ctl.n: Trials for each kind
ctl.a: Looking elsewhere
ctl.run: Test again
ctl.new: Another baby
ctl.r: Show the answer
n.10: 10
n.20: 20
n.40: 40
a.0: never
a.20: 1 time in 5
a.40: 2 times in 5
cv.aria: Bar chart of the percentage of right guesses for eight kinds of stripes from broad to fine, with one dashed line at the half that guessing gives and another at the level needed to beat guessing
cv.bar: right (filled: beats guessing)
cv.need: needed to beat guessing
cv.half: guessing: half
cv.true: the hidden truth
cv.x: stripes: pairs per degree, finer to the right
cv.y: right, %
read.q: Right guesses needed
read.p: Chance of that by luck
read.b: Finest stripes that beat guessing
read.l: Hidden limit
of: {k} of {n}
say.ok: Down to <em>{f}</em> pairs per degree, the tester beat guessing (at least {q} right out of {n}). For anything finer, you can't tell whether the baby didn't see it or wasn't tested enough.
say.odd: {f} pairs per degree beat guessing, yet the broader {g} did not. That makes no sense, so it is probably <em>luck</em> (the bar was {q} out of {n}). Test again, or use more trials.
say.none: No stripes beat guessing ({q} right out of {n} needed). That does <em>not</em> mean the baby sees nothing. There may have been too few trials, or the baby kept looking elsewhere.
say.lim: The answer: this invented baby's limit is {l} pairs per degree.
:::

Raise “Looking elsewhere” and the measured limit usually gets worse, although nothing about the eyes has changed. So studies like this show what babies can see **at the very least**. Separating “can see it” from “will show it” is a science of its own: see [[signal-detection#step2|the chapter on criteria in Signal Detection]].

A second method ignores the gaze and records brain waves from the scalp while striped patterns flicker or reverse. The two methods give quite different numbers. Chapter 9 puts them side by side.

“Looks at it more” shows only that a baby can tell the two sides apart. It doesn't show that they like, recognise or understand the pattern. {.take}

## How clearly can a newborn see? {#ch2}

::: strings
toc: How clearly a newborn sees
:::

The finest stripes a newborn can make out are about 25 to 40 times as broad as those an adult can. Up close, the places of the features of a face can get through, but not the eyelashes. {.law}

Sharpness is measured in **cycles per degree**: how many pairs of one dark and one light stripe fit into one degree of your view. (The labs just say “per degree”.) A degree is about the width of your little fingernail at arm's length. The higher the number, the finer the detail. By convention, an adult gets 30.

::: diagram dg-angle keys=dg.angle
cap: Figure 2. One cycle per degree. For the same angle, stripes must be broader the further away they are. The angle in the drawing is exaggerated; the bars below are to scale and come from the conversion formula.
aria: Above, an eye looks at a row of stripes and two lines enclose an angle. Below, three bars show how wide one stripe is at thirty centimetres, one metre and three metres for one cycle per degree
a: 1 degree
d: distance
t: Width of one stripe at 1 cycle per degree
:::

In 2018 Angela Brown and colleagues at Ohio State University published tests of healthy newborns in a maternity ward. They held a striped card 38 cm away and watched whether the baby looked at the stripes, and found them again when the card was moved a few centimetres aside. The middle result was {=ch2.a} cycles per degree. With a different way of presenting the cards, the same paper got {=ch2.b}. An earlier study had found 0.69. At 30 cm, Brown's two results mean stripes {=ch2.wa} to {=ch2.wb} mm wide.

The familiar “newborns have 20/400 vision” is a conversion from numbers like these: 20/400 equals 1.5 cycles per degree. The two results above convert to 20/{=ch2.sa} and 20/{=ch2.sb}. So don't take it as one exact figure. And telling stripes from grey isn't the same task as reading letters on an eye chart.

::: diagram dg-size keys=dg.size
cap: Figure 3. A face seen from 30 cm away. Each step on the scale is ten times larger. The sizes of the features are round figures of mine; the limit comes from Brown's two results. A limit for stripes is only a rough guide: a single dark line is easier to see than stripes of the same width, provided the contrast is strong enough.
aria: Logarithmic ruler from a tenth of a millimetre to hundreds of millimetres. An eyelash lies far to the left of the limit; lip, iris and head width lie to the right of it
t: How wide are the parts of a face?
lash: eyelash
mouth: lip
iris: iris
head: head
k1: a newborn's limit (two methods)
k2: broader: visible if contrast is strong
:::

::: lab ch2-model
model.title: What information gets through?
model.how: Choose a picture and a group of babies, then drag the distance. The frame is always drawn the same size; moving it away means it looks smaller to the eye. The three switches remove what is too fine, what has too little contrast, and colours that are too pale.
model.limit: Limits: what is left is information, not experience. The page doesn't know how large your screen is or how far away you sit: “distance from the eye” means from the scene to the baby's eye, not from you to the screen. It can't be used to test a child. The newborn group rests on measurements, but here the curve is carried on to full contrast, so the limit is 0.86 per degree, slightly finer than the 0.78 in the text (cards of 86% contrast). I put the other two together from two reviews. Colour has the weakest basis (chapter 4): there are data only for newborns, and only for large areas, not for small ones such as lips. There are no strength data for blue. Blue areas are therefore hatched, which means “not known”, not “seen as grey”, and they are left out of the percentage. The way the blur falls off is my choice: half the contrast is left at the limit and a sixteenth at twice as fine. Faint ripples beside edges are a by-product of the filter. The filter treats the scene as flat and facing the eye, and reproduces the thresholds to within about 40%.
ctl.s: Picture
ctl.g: Group
ctl.d: Distance from the eye
ctl.b: Blur
ctl.c: Contrast
ctl.k: Colour
s.face: A face
s.room: A room
s.blocks: Coloured blocks
g.nb: Newborn
g.m1: About 1 month
g.m3: About 3 months
cv.aria: Two pictures. On the left the original, on the right the information left after the chosen filters
cv.a: original
cv.b: information that gets through
cv.own: This page's own settings: half the contrast left at the limit; thresholds within about 40%.
cv.blue: Hatched: blue, no strength data.
read.f: Finest stripes possible (full contrast)
read.w: Width of each at this distance
read.l: Light–dark contrast left
read.h: Coloured area that keeps its colour (blue not counted)
nocol: not filtered
say.none: All three switches are off, so the right side is the original ({s}, {d}). Try one.
say.on: {s}, {d}, {g}: <em>{l}</em> of the light–dark contrast is left. Stripes narrower than {w} fade out.
say.only: {s}, {d}, {g}: only colour is filtered; light and dark are unchanged.
say.col: Of the area that was coloured (blue not counted), {h} is strong enough by the standard of the experiments.
say.coloff: Colour isn't filtered.
say.colna: Colour isn't filtered, because I have no usable data for this age.
:::

**How close is close enough?** You often read that newborns “can only see 20 to 30 cm”. That goes back to a study of 1965, which concluded that a newborn's eyes are focused at a fixed distance of about 19 cm. Experiments published in 1980, on babies of one to three months, found better focusing than reported before. And because their vision is coarse anyway, a slight error in focus makes little difference. What distance really changes is **size**: move the same face twice as far away and it is half as large to the eye, so half as much detail gets through. Drag the face above from 30 cm to 3 m. (I read only the abstracts of these two papers.)

Life isn't made of stripes. Making out stripes doesn't mean recognising a face or a toy. Nor is this the blur of short sight, where light fails to come to a focus on the retina: see [[eye-vision#step2|what causes short sight]]. {.take}

## Why do babies see edges and big shapes first? {#ch3}

::: strings
toc: Why edges and big shapes come first
:::

Whether something is visible depends on its size and on its contrast. Newborns need plenty of both: broad stripes and a strong difference between light and dark. {.law}

Black print on white paper has high contrast; a white wall in fog has low contrast. **Contrast** here means light minus dark, divided by light plus dark. Pure black and white give 100%, plain grey gives 0. In good conditions adults can see contrasts below 1%. In the tests by Brown's group, newborns needed about {=ch3.t} even for the stripes that suited them best (23% with the other way of testing).

::: lab ch3-model
model.title: Size and contrast: it takes both
model.how: Drag the width of the stripes, the distance and the contrast, and watch on which side of the curve the red dot lands. Only stripes below the curve get through.
model.limit: Limits: the rings are three measured medians. The newborn curve is shaped by its peak and its finest point alone; the other two points are a check. The curves for 1 and 3 months have no measured points of their own: their height comes from a review and their finest point from the pooled data in chapter 9. “Too fine” is judged at full contrast. Babies of the same age differ a lot, and the page doesn't know the size of your screen or how far away you sit, so it can't be used to test a child.
ctl.w: Width of one stripe
ctl.d: Distance from the eye
ctl.k: Contrast
cv.aria: Above, a patch of stripes beside an equal grey. Below, a chart on logarithmic axes with three curves showing the contrast three age groups need for each stripe size, and a red dot for the current stripes
cv.patch: a piece 12 cm wide, beside equal grey
cv.meas: newborns, measured
cv.you: your stripes
cv.x: cycles per degree, finer to the right
cv.y: contrast needed (weaker towards the top)
read.f: Fineness
read.t: Contrast needed at this fineness
read.v: Does it get through?
never: none is enough
v.yes: yes
v.no: too faint
v.fine: too fine
say.yes: Stripes {w} wide, seen from {d}, at {k} contrast. Needed for this group ({g}): only {th}, so they <em>get through</em>.
say.no: Stripes {w} wide, seen from {d}, at {k} contrast. Needed for this group ({g}): {th}, so they <em>can't be told from plain grey</em>. More contrast would be enough; they needn't be broader.
say.fine: Stripes {w} wide, seen from {d}, are <em>too fine</em> for this group ({g}). Even full contrast wouldn't help, let alone {k}. At this distance each stripe has to be at least {m} wide.
:::

This is called the **contrast sensitivity curve**. It has one stripe size that works best, and it falls off on both sides. For a newborn at 30 cm, the best stripes are about {=ch3.best} wide. Adults have such a curve too, and the finer the pattern, the harder it is to see. The JPEG photo format makes use of that and stores fine patterns more roughly: see [[how-jpeg-shrinks-a-photo#ch4|what JPEG throws away]].

That answers the question. The outline of an object is often both large and strong: hair against forehead, a window frame against the sky. Soft shading on skin is too faint, and small print is too fine.

In 2024 researchers at Indiana University published recordings from small head cameras worn at home by 10 babies aged 3 to 13 weeks. Compared with adults, the babies more often faced scenes with few edges and strong contrast: 27% of their images counted as both simple and clearly visible, against 15% for adults. Most of these showed windows, doors, walls or lights. The group was small, and a head camera records where the head points, not where the eyes rest.

“Works best” compares a newborn with themselves at other sizes. At every size, adults see better than newborns. {.take}

## Can babies see colour? {#ch4}

::: strings
toc: Can babies see colour
:::

“Babies see only in black and white” is wrong. Newborns can pick out some colours if they are large and strong, and red is the easiest. {.law}

The difficulty is that a red cloth and a grey cloth usually differ in brightness too. A baby may look at the red one merely because it is darker. In 1994 Russell Adams and colleagues in Canada therefore varied the brightness of the grey from dark to light. A newborn counted only if they turned to the coloured patch whatever the grey. Of 36 newborns, 74% did so for red, but only 14% for blue.

::: diagram dg-colour keys=dg.colour
cap: Figure 4. Top: the 1994 experiment. The longer the bar, the more newborns turned to the colour. Bottom: the 1998 experiment. The coloured part marks colours strong enough to be told from white; blue wasn't included. I read both as abstracts. Screen colours are only stand-ins.
aria: Four bars at the top: red seventy-four percent, green thirty-six, yellow twenty-five, blue fourteen. Three bars below mark the strength needed: green above forty-one percent, red above forty-seven, yellow above sixty-five
t1: Newborns who turned to the colour (of 36)
t2: How strong it must be to differ from white
:::

Four years later the same group asked how strong a colour has to be. They measured strength as **purity**: white light is 0, and the purest single-wavelength light of the same hue is 100%. Among 180 newborns, green had to exceed 41%, red 47% and yellow 65%.

::: lab ch4-model
model.title: Is this colour strong enough?
model.how: Pick a colour and drag slowly from grey to its strongest. The patch and the grey around it always have the same brightness, so only colour can separate them.
model.limit: Limits: the experiment used large areas of light whose hues differ a little from your screen's, and tried only purities from 32% to 83%; beyond those I simply extend the same limit. “Strong enough” is a result for a group, not a gate. There are no purity data for blue, so the lab gives no verdict on it.
ctl.h: Colour
ctl.s: From grey to strongest
h.red: Red
h.yellow: Yellow
h.green: Green
h.blue: Blue
cv.aria: A coloured patch on a grey field of equal brightness. The bar below shows its purity, with a line at the level newborns needed
cv.grey: grey
cv.pure: single wavelength
read.p: Purity of this patch
read.n: Newborns needed more than
read.t: Turned to it whatever the grey (1994)
untested: not tested
say.yes: {h}, purity {p}, above {n}: in the 1998 experiment newborns <em>could</em> tell a light this strong from white. In the separate 1994 experiment, {t} of newborns turned to this colour however bright the grey was.
say.no: {h}, purity {p}, below {n}: in the 1998 experiment newborns <em>didn't</em> tell a light this pale from white. You can see it because you need far less.
say.blue: {h}, purity {p}. That experiment <em>didn't test blue</em>. In the 1994 one, only {t} of newborns turned to a blue patch however bright the grey was.
:::

Why is colour so weak? Eyes tell colours apart with three kinds of cone cells ([[what-colour-is#ch1|What Colour Is]] explains how), and a newborn's cones are immature. A 1993 study recorded brain waves from babies of 2 to 8 weeks. Their sensitivity to red–green contrast and to light–dark contrast was low, and low by about the same factor. So red and green, at least, may not lag behind in particular: all of vision is still weak.

Then things move quickly. According to a 2022 review, signals from all three kinds of cones are in use by about three months. In 2017 a team at the University of Sussex, going by looking times, reported that babies of four to six months sort hues into five groups: red, yellow, green, blue and purple. They can't yet say a single colour word.

Knowing that a baby can tell red from grey doesn't tell us what red looks like to them. The same holds between two adults. {.take}

## Do newborns recognise faces? {#ch5}

::: strings
toc: Do newborns recognise faces
:::

Most experiments find that newborns prefer patterns resembling a face. There are at least three explanations why, and none requires that they know what a face is. {.law}

In 1975 Carolyn Goren and colleagues tested 40 newborns whose median age was **9 minutes**. When a face pattern moved slowly past, the babies turned to follow it, and they followed it further than patterns with scrambled features or a blank. It sounded too good to be true, and the result remained controversial. In 1991 Mark Johnson, John Morton and colleagues repeated the study and found the effect again within the first hour of life. They also found that this following faded during the second month.

Morton and Johnson proposed **two mechanisms**. One is there from birth and merely steers the eyes towards something with two blobs above and one below. The other learns about real faces from experience and doesn't guide looking until about two months.

Later evidence was less tidy. In 1999 a Canadian group tested 35 babies one to three days old. They could tell a face from a scrambled face but did **not** follow the face further. Italian researchers found that a pattern unlike a face can also win, as long as it has more in its upper half.

::: lab ch5-model
model.title: Five experiments, five rules
model.how: Each button is a published comparison. See which side each rule expects to win, then compare with what the experiment found.
model.limit: Limits: these are my simplified drawings, not the original pictures, and both sides of a pair have the same number of squares. There are many ways to scramble a face, and another would change the figures. I picked the five experiments, so the scores show where a rule runs into trouble, not which rule is true.
ctl.e: Experiment
ctl.d: Distance from the eye
e.e1: face / scrambled
e.e2: upright / upside down
e.e3: top-heavy / bottom-heavy
e.e4: face / top-heavy
e.e5: negative, up / down
cv.aria: Two oval heads, each with three squares arranged as a face, upside down, scrambled or top-heavy
cv.a: left
cv.b: right
read.f: The experiment found a preference for
read.e: Contrast energy that gets through, left / right
read.t: Share in the upper half, left / right
rh.r: Rule
rh.p: Its prediction
rh.s: Right, of five
rule.energy: more contrast overall
rule.top: more in the upper half
rule.face: features laid out as a face
rule.dark: a face with dark features
rule.both: top-heavy and dark
r.a: left
r.b: right
r.none: neither
score: {n} / 5
say.e1: In the experiments of 1975 and 1991, newborns followed the face further. An experiment of 1999 did <em>not</em> find this.
say.e2: In a 2005 experiment the upright face won over the upside-down one. One picture is the other flipped, so their overall contrast is <em>identical</em> and can't explain the result.
say.e3: In a 2002 experiment neither side looked like a face, and the side with more in its upper half won. A rule that wants a face <em>runs into trouble here</em>.
say.e4: The same 2002 study: with equally much in the upper half, one side a face and the other not, newborns showed <em>no preference</em>.
say.e5: The 2005 study swapped light and dark, like a photographic negative, and the preference for the upright face <em>disappeared</em>.
say.n: Rules that match this result: {n} of 5.
:::

The first rule is little help here, because both sides of each pair I drew have about the same total. It isn't a straw man, though. Work published in 1987 reported that newborns' preferences could be predicted from overall contrast energy, while those of two-month-olds could not: by then the shape mattered.

The last rule gets all five right, but I put it together after seeing the results. Its perfect score is therefore no evidence. Evidence would have to come from the next experiment, one that hasn't been done yet.

Each camp has its reply. In a 2015 review, Johnson and colleagues judged two decades of newborn studies broadly consistent with the two mechanisms, though in need of refinement. In 2019 an Italian team recorded brain waves from babies one to four days old. Upright face patterns gave a stronger response than inverted ones, and the source was estimated to lie near the regions adults use for faces. Scalp recordings locate things only roughly, so this doesn't give newborns an adult-style “face area”.

**What about before birth?** In 2017 a team shone patterns of three dots of light through the mother's abdomen and reported that fetuses turned more often towards the face-like arrangement. The next year other scientists described three substantial problems with its method and analysis. The authors replied that their conclusions stand, and that the best test would be for another laboratory to repeat the study. Until then it can't be treated as settled.

Preferring something face-like isn't the same as recognising a particular person. How children and familiar people grow attached is told in [[how-attachment-works#ch1|How Attachment Works]]. {.take}

## Do newborns imitate facial expressions? {#ch6}

::: strings
toc: Do newborns imitate faces
:::

A famous experiment of 1977 said yes; a much larger one of 2016 said no. The argument goes on, and it now turns mainly on one gesture: sticking out the tongue. {.law}

You stick out your tongue at a baby, and out comes theirs. Are they copying you?

In 1977 Andrew Meltzoff and Keith Moore reported in *Science* that babies between 12 and 21 days old can imitate gestures of the face and hands. The idea had enormous influence. A baby has never seen their own face, yet seemed to know that their tongue corresponds to yours.

The trouble is that babies also **stick out their tongues with nobody showing them**. So “you did it and they did it” isn't enough. You have to ask how often they do it when you do something else.

::: diagram dg-imit keys=dg.imit
cap: Figure 5. The same data compared in two ways. The numbers of dots are invented to show the logic. Against a single control it looks like imitation; against several it looks as if any event brings the tongue out.
aria: Drawing. Above, a baby sticks out their tongue twelve times when the adult does and seven times when the adult opens the mouth, which looks like imitation. Below, with a smiling adult and a moving box added, there are thirteen and twelve, no different from the first
t1: Only one control
m: adult sticks out tongue: baby's tongue
c: adult opens mouth: baby's tongue
r1: It looks like imitation.
t2: Add more controls
d: adult smiles
e: a box moves on the table
r2: It looks as if any event will do.
:::

In 2016 Janine Oostenbroek and colleagues in Australia showed 11 models, nine social and two not, to 106 babies and tested them at 1, 3, 6 and 9 weeks. They found imitation of none of them. By picking out a limited set of comparisons, they could reproduce the earlier positive findings.

Meltzoff and colleagues obtained the raw data and answered in a paper of 2018. They listed 11 flaws in the design that would push the result towards “nothing”. With a different comparison, they said, babies stuck out their tongues significantly more in response to the tongue at all four ages. Both sides used **the same data**. They disagree about how to compare. In 2019 each side published another reply in the same journal.

In 2021 Oostenbroek's own group pooled 336 results from 26 articles. On average they supported imitation. But the studies differed greatly, and none of 13 differences in method explained why. One thing did go with the results: **which team had done the study**. The authors offered two readings. Either imitation is real and depends on conditions nobody has pinned down, or it isn't, and the positive average comes from too much freedom in analysing the data.

Two new papers from 2026 also point in different directions. A study in Türkiye saw imitation of the tongue, but not of mouth opening, in 50 newborns, 23 of them slightly preterm. The other mainly tried out whether parents could do the filming at home. Its preliminary data from 17 babies leaned against imitation of the tongue and were inconclusive for the mouth.

My own view: the evidence for a general ability to imitate at birth is weak. More tongues in response to a tongue is possible, but imitation needn't be the reason. {.take}

## Is it the eye or the brain that makes a newborn's vision blurry? {#ch7}

::: strings
toc: Is it the eye or the brain
:::

The lens isn't the main cause. The cones in the centre of the retina are still broad and sparse, and the nerve signals after them are weak. How much each contributes isn't settled. {.law}

If only the lens were off, as in short sight, glasses would make everything sharp. A newborn's blur has another origin.

::: diagram dg-path keys=dg.path
cap: Figure 6. Four stations between light and seeing. The two in gold are where researchers place the main limits; how much each contributes is disputed. Schematic.
aria: Four boxes from top to bottom: lens and pupil, cones in the centre of the retina, signals from the optic nerve to the brain, visual cortex. The second and third are marked in gold
lens: The optics: cornea and lens
lens2: focus is rough, but not the main limit
cones: Cones in the centre of the retina
cones2: broad and sparse; light and detail are lost
nerve: Signals on their way to the brain
nerve2: weak and noisy
cortex: The brain's visual cortex
cortex2: a rough map exists and is being refined
:::

Adults see detail with a tiny spot in the middle of the retina, the **fovea**, where cones are thin and tightly packed. Five days after birth, cones there are about 7.5 thousandths of a millimetre (µm) wide. By three years and nine months they have slimmed to 2 µm.

::: diagram dg-cones keys=dg.cones
cap: Figure 7. Cones in the fovea, with widths and spacing to scale. The numbers come from an anatomical study by Yuodelis and Hendrickson in 1986 (abstract only). By three years and nine months the width was adult, but the packing was only about half the adult value. Very few eyes could be examined.
aria: Two rows of vertical bars. The upper row has eighteen broad bars for an eye about a week after birth, the lower forty-two thin bars for an adult eye
a: about a week old: 18 in 100 µm
b: adult: 42 in 100 µm
s: 100 µm, about the width of a hair
:::

In 1988 Martin Banks and Patrick Bennett did the sums. Suppose the brain were perfect, and only the optics and cones were those of a newborn. How much of the difference would that explain? Their answer was “many, but not all” of the differences.

The rest lies further back. In a 2009 review, Angela Brown and Delwin Lindsey compared several kinds of experiment and placed the main bottleneck in the **middle**: after the eye has adapted to the light level, but before the visual system adjusts to contrast. The signals there may be noisy. For contrast, they argued, catching light in the cones is not the main limit, which doesn't agree with the sums of 1988. They also concluded that inattention plays only a small part. And they raised another possibility: the fovea is so immature that babies mostly use the retina around it.

The brain isn't a blank sheet either. It lays out the view in [[how-the-brain-divides-its-work#ch5|maps]], and that begins before birth (chapter 10).

This chapter describes healthy babies born at term, on average. It doesn't explain why any particular child might see poorly. {.take}

## Do black and white cards help a newborn's vision? {#ch8}

::: strings
toc: Do black and white cards help
:::

Bold black-and-white patterns do catch a young baby's eye; that is well supported. I found no reliable evidence, in healthy babies born at term, that looking at more of them makes vision develop better. {.law}

It helps to split the question in two.

**Do babies look at them more?** Yes. The whole field has rested on this since 1963, and the method in chapter 1 depends on it. Chapter 3 gives the reason: broad, bold patterns fall within the range a newborn can see.

**Does looking make vision better?** That is a different question and needs different evidence. You would assign babies to two groups at random, show one of them more patterns, leave the other alone, and test both months later. The nearest I found is a systematic review published in 2024. It covered 8 studies of **preterm** babies in neonatal intensive care, all given packages that stimulated several senses at once; half of them included black-and-white cards. The authors called the findings promising and said studies of vision itself are still scarce. That can't answer the question for babies born at term and living at home. Nor can it separate the cards from the rest of the package.

Think back to the 10 babies with head cameras in chapter 3. Nobody had arranged anything for them, yet window frames, door edges and lamps were often in front of them. An ordinary room is already full of broad, bold edges.

So catching the eye isn't the same as training it. This essay neither recommends nor opposes any product.

“I found no evidence” isn't “it is proved useless”. Such a study could be done; I just didn't find one. {.take}

## When is a baby's vision fully developed? {#ch9}

::: strings
toc: When vision is fully developed
:::

It improves fastest in the first months, then more and more slowly, into the school years or beyond. Different methods give very different numbers. {.law}

Many people look for a table: what a baby sees week by week. I don't give one, because at the same age the number can change several times over with the method. Here are several studies together, so you can see for yourself.

::: lab ch9-model
model.title: Many studies, one chart
model.how: Switch the methods on and off and see how the points change. The pale gold band comes from studies pooled in 2025 and shows the range that held 95% of healthy children.
model.limit: Limits: each point is an average stated in an abstract or paper, placed in the middle of its age group. Some studies tested both eyes together, some one eye at a time. The band shows how much children differ. It isn't a pass mark, and nobody can find their own child's place on it at home.
cv.aria: Chart on logarithmic axes: age from a few days to three years against the finest stripes seen, in cycles per degree. Three kinds of mark stand for three methods, and a pale band shows the differences between children
cv.card: striped cards
cv.look: two-way choice on a screen
cv.wave: brain waves
cv.band: cards pooled: how children differ
cv.adult: adult convention: 30
cv.x: age, months
cv.y: cycles per degree
read.a: In the first month these studies give
read.b: Between 6 and 13 months
read.r: Highest and lowest
say.mix: First month: <em>{x}</em>. Between 6 and 13 months: {y}. The brain-wave numbers always lie on top. A brain that responds isn't yet a child who turns to look.
say.wave: Going by brain waves alone, at around eight months one study found no reliable difference from adults, while another put babies at about half the adult value. Going by whether they <em>turn and look</em>, they are further off still.
say.look: Going by looking alone, first month: {x}; between 6 and 13 months: {y}. Even these don't agree: <em>which stripes are used and how the answer is judged</em> both matter.
say.none: No method is switched on. With the band alone you can still see that children of the same age often differ several times over, even with the same kind of card.
:::

The band is wide. At about one month, the children at the top could see stripes {=ch9.sp} times finer than those at the bottom, and all of them were healthy. A 2021 study in southern China found clearly lower values. The authors of the pooled analysis found no satisfying explanation and left it out; the chart keeps it, as gold dots.

**When does it equal an adult's?** That has no single answer either. A 2009 review puts adult-like vision for stripes at roughly 5 to 7 years, and for faint contrast somewhere between 7 and 19, with studies disagreeing. A 2020 paper pooled 1,928 contrast curves and tested 98 more children. Between 4 and 18 years, sensitivity to faint contrast about doubled, with 90% of the change complete by 12. At least half of that gain might come from getting better at being tested rather than from seeing better.

::: diagram dg-clocks keys=dg.clocks
cap: Figure 8. Each bar is the range of ages that studies give for “close to adult”, not the progress of a child. The pit of the fovea looks mature at 15 months, but its cones still grow several times longer by age 13.
aria: Scale of ages from zero to twenty years. The bar for the fovea runs from just over one year to thirteen, for fine stripes from five to seven, for faint contrast from seven to nineteen
fovea: structure of the fovea
sharp: seeing fine stripes
contrast: seeing faint contrast
x: age in years
:::

**When do the two eyes start working together?** Each eye gets a slightly different picture, and the brain uses the difference to judge depth. This is called **stereo vision**. It arrives late but fast. In a 1980 study, the average age at which babies first showed it was 16 weeks; five weeks later, on average, it was already fine. In a 1996 study of 149 babies, few showed it at 2 to 3 months, and most of those aged 5 months or more did. Until then, size, overlap and movement can still give clues to depth.

Every age in this chapter is an average over a group. In these studies, earlier and later were both common. For how blind babies learn to walk, see [[how-babies-learn-to-walk#ch9|How Do Babies Learn to Walk?, chapter 9]]. {.take}

## What don't we know yet? (as of December 2026) {#ch10}

::: strings
toc: What we don't know yet
:::

What information gets through a baby's eyes is now fairly well measured. What the baby makes of it is only starting to come into view. {.law}

### New results {#h.new .sub3}

- **The brain already sorts things at two months.** *Nature Neuroscience*, March 2026: researchers scanned the brains of 130 awake two-month-olds who were looking at pictures of 12 kinds of things; 101 gave usable data. The patterns of activity told the categories apart and resembled those of adults, more so at nine months (usable data from 44). That shows the brain's responses differ, not that a baby knows what the things are. {#n1}
- **The map is there before birth.** In October 2026, Max Planck researchers reported on scans of 871 people. From the 21st week of pregnancy, the visual cortex already shows a rough layout like an adult's. The layout wasn't seen directly. It was worked out from how activity in different areas rises and falls together, and the maps shown are group averages. {#n2}
- **Is blur good for something?** In 2018 a team at MIT trained computer networks first on blurred pictures and then on clear ones, and the networks made better use of information from large areas. In 2025, networks whose sharpness and colour improved step by step, as a baby's do, also leaned more on overall shape. These are computer models. They show what is possible, not what happens in babies. The head-camera study of 2024 suggests another view: the scenes babies face are simple to begin with, so blur isn't needed to simplify them. {#n3}

### No answer yet {#h.open .sub3}

- Do newborns turn to face-like things because of the face, or because several simpler preferences happen to add up? {#o1}
- Is sticking out the tongue imitation? It would take a large experiment whose methods both camps agree on in advance. I found no published result of that kind. {#o2}
- How much of the weakness lies in the eye, and how much in the nerves behind it? The shares are still disputed. {#o3}
- Why do averages differ so much between countries? Do the children differ, or the testing? {#o4}
- **What do they feel?** Every experiment measures a response: a turn, a look, a brain wave. There is at present no way to measure the step from response to experience. {#o5}

Claims you can safely drop: babies see only black and white; newborn vision is exactly 20/400; everything is dark at first. {.take}

## How should you read a “what your baby sees” picture? {#ch11}

::: strings
toc: How to read a “baby's view” picture
:::

Ask three things: at what distance, based on what, and which filters were used? Without those answers it is only a blurred photograph. {.law}

There are many of these online: sharp on the left, a smear on the right, and a caption with the baby's age in weeks. You now have the tools to check one.

1. **Does it give a distance?** The same face at 30 cm and at 3 m differs tenfold in the detail that gets through. Without a distance, the amount of blur means nothing. Go back to chapter 2 and drag the distance. {#q1}
2. **Is it only blurred?** Babies also miss faint contrast and pale colours. Turn on the three switches in chapter 2 one at a time and see which changes the picture most. {#q2}
3. **Is it black and white?** That is wrong. Most newborns can pick out a large, strong red. {#q3}
4. **Is the age very exact?** The difference between a “week 5” and a “week 6” picture is far smaller than the difference between children of the same age. {#q4}
5. **Does it say it is an estimate?** A picture can show the information that is left, not what a baby experiences. Does the baby find it blurry? Never having seen a sharp view, perhaps they have nothing to compare it with. That is only my guess, and there is no way to test it. {#q5}
{.qs}

What reaches a person one day old is not darkness. What is big, bold and near already gets through: the edge of a window, the outline of hair, a face leaning in. The details are added bit by bit, over years. {#sum .sum}

A grown child won't remember any of these first sights, which is a puzzle of its own: see [[why-we-cannot-remember-being-babies#ch1|Why Can't We Remember Being Babies?]] Before that they will start drawing what they see: [[why-children-draw-that-way#ch3|Why Children Draw That Way]] asks why the drawings look as they do. For the story of the ears, see [[how-children-learn-to-talk#ch1|How Children Learn to Talk]].

This essay can tell you how groups of children did in experiments. It can't tell you how one child sees. {.take}

::: footer
**Main sources.** Read in full: Brown, Opoku & Stenger 2018, *Translational Vision Science & Technology* 7(3):18 (sharpness and contrast in newborns); Brown & Lindsey 2009, *Optometry and Vision Science* (review); Neijzen et al. 2025, *Acta Ophthalmologica* 103:479 (pooled cards, table A1); Dekker et al. 2020, *Journal of Vision* 20(13):4; Anderson et al. 2024, *Science Advances* (head cameras); Skelton, Maule & Franklin 2022, *Child Development Perspectives* (colour review); Meltzoff et al. 2018, *Developmental Science* 21:e12609. Relevant parts of the full text: O'Doherty et al. 2026, *Nature Neuroscience* 29:693; Yoo, Kieslinger & Skeide 2026, *Science Advances* 12:eaee9300. Main points read through a page reader: Leat et al. 2009, *Journal of Optometry*.

Abstract only: Fantz 1963; Haynes et al. 1965; Goren et al. 1975; Meltzoff & Moore 1977; Banks & Salapatek 1978; Held et al. 1980; Banks 1980; Gwiazda et al. 1980; Norcia & Tyler 1985; Brown & Yamamoto 1986; Yuodelis & Hendrickson 1986; Kleiner & Banks 1987 (whose abstract is also my source for Kleiner's 1987 result on newborns); Banks & Bennett 1988; Norcia et al. 1990; Johnson et al. 1991; Morton & Johnson 1991; Allen et al. 1993; Adams et al. 1994; Birch & Petrig 1996; Adams & Courage 1998; Easterbrook et al. 1999; Turati et al. 2002; Macchi Cassia et al. 2004; Farroni et al. 2005; Hendrickson et al. 2012; Leone et al. 2014; Johnson et al. 2015; Oostenbroek et al. 2016; Reid et al. 2017; Skelton et al. 2017; Scheel et al. 2018; Reid et al. 2018 (reply to Scheel et al.); Vogelsang et al. 2018; Vogelsang et al. 2025, *Communications Biology* 8:987; Keven & Akins 2017; Buiatti et al. 2019; Davis et al. 2021; Xiang et al. 2021; Moran et al. 2024; Şimşir et al. 2026; Casey et al. 2026. Bibliographic record only: Oostenbroek et al. 2019 and Meltzoff et al. 2019, *Developmental Science* 22:e12720 and e12738.

**Models.** The filter converts the picture to linear light, splits it into layers one octave apart, compares each layer's contrast with the curve's threshold place by place, removes what can't be seen and leaves the rest as it was (after an idea by Peli, 1990; the program is mine). The shape of the curve, the width of the transitions, the borders between colours and the sizes of facial features are my choices. All faces and patterns are drawn by the program and show no real person.

This essay was written by an AI (Claude). No doctor or vision scientist has reviewed it.
:::
