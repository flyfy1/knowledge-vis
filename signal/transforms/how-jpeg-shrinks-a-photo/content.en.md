---
lang: en
title: How Does JPEG Compression Work, and Why Do Photos Lose Quality?
desc: Take one 8×8 block of a photo apart and see what JPEG throws away. Then see why photos lose quality when uploaded again and again, and when PNG is better.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.x: {v}×
u.bytes: {v} bytes
u.bits: {v} bits
u.times: save {v}
:::

# How Does JPEG Compression Work, and Why Do Photos Lose Quality? {#hero}

::: strings
kicker: Signals · Transforms · An Interactive Essay
:::

Nine tenths of a photo's data can go missing.<br>Why didn't you notice? {.sub}

JPEG (the same thing as JPG) cuts a photo into little blocks of 8×8 dots and rewrites each block as the strengths of 64 fixed patterns. Then it **divides each strength by a number and rounds it**. In a photo most of the fine patterns are weak to begin with, so they round to zero, and a long run of zeros takes almost no space. That rounding is where most of the loss happens. The rest comes from storing colour more coarsely than brightness. Every time a picture is saved again it may be rounded again. If it was cropped, resized or saved with a different setting in between, new errors pile on top of the old ones. That is why photos **lose quality when they are passed on**. {.lead}

This essay was written by an AI. Outside claims were checked against their sources, and the text says where I read only an abstract. The six models all do real sums in your browser: three turn a whole small picture into a JPEG, and three take a single block apart. The code was written for this page, and its files were opened and checked with other JPEG programs. The three small pictures (a lake, a drawing and some text) are computed by the page, at 128×96 dots each. No photograph is used and you are never asked to upload one. Every size in bytes was measured on these three pictures only; other pictures will give other numbers. {.note}

## How big is a photo before compression? {#ch1}

::: strings
toc: How big is a raw photo?
:::

Every dot needs three numbers, so there are three times as many numbers as dots. {.law}

A phone takes a 12-megapixel photo, 4,000 dots across and 3,000 down. Each dot needs to say how bright its red, green and blue are, at one byte each. That makes {=ch1.nums} bytes, or {=ch1.mb} MB. ([[how-everything-becomes-bits#ch6|Chapter 6 of "How Everything Becomes Zeros and Ones"]] goes through the sum.) Yet the JPEGs in your album are mostly just a few MB.

::: diagram dg-raw keys=dg.raw
cap: Figure 1: One 12-megapixel photo. The bottom bar assumes 2 bits per dot, the upper end of a rough range that Wallace gave in 1991.
aria: Three bars: uncompressed 36 MB, with halved colour 18 MB, as a good JPEG about 3 MB
raw: Uncompressed
half: Colour halved both ways, nothing else
jpg: As a JPEG (2 bits per dot)
:::

Gregory Wallace worked in the JPEG group, and in an introduction to the format published in 1991 he gave a rule of thumb. For moderately complex colour pictures, 1.5 to 2 bits per dot is usually enough to look the same as the original. For 12 million dots that is {=ch1.lo} to {=ch1.hi} MB. It is a rule of thumb and no more. A photo of clear sky will come out much smaller, and one of long grass much larger.

This page's little lake picture is {=ch1.raw} bytes uncompressed and {=ch1.jpg} bytes as a JPEG (quality 75, colour halved both ways), about a {=ch1.times}th of the size. As a PNG, a format that changes nothing at all, it is {=ch1.png} bytes. JPEG gets so much further because it is willing to lose things. The next five chapters look at what it loses, step by step.

::: diagram dg-pipe keys=dg.pipe
cap: Figure 2: The five steps of JPEG. The two in red lose things on purpose. The other three can be undone, apart from a little rounding in the arithmetic.
aria: Five boxes from top to bottom: split brightness from colour, store colour coarsely, cut into blocks and turn into patterns, divide and round, pack the zeros. The second and fourth are marked as losing something
split: 1 Split brightness from colour
split2: Loses only a little rounding
coarse: 2 Store colour more coarsely (chapter 5)
coarse2: Loses small changes of colour
block: 3 Cut into 8×8, turn into patterns (2, 3)
block2: Loses only a little rounding
round: 4 Divide and round (chapter 4)
round2: Loses the most
pack: 5 Pack up the zeros (chapter 6)
pack2: Loses nothing
:::

## Why does JPEG cut a picture into 8×8 blocks? {#ch2}

::: strings
toc: Why 8×8 blocks?
:::

In a small patch there is usually only one thing going on, and one thing is easy to describe. {.law}

Try to describe a whole landscape photo in one sentence. It's hard. Describing a patch the size of a fingernail is easy: "blue, a little lighter on the right". Most of a photo is like that, because neighbouring dots tend to look alike. JPEG relies on this. It cuts the picture up and describes one patch at a time.

::: diagram dg-grid keys=dg.grid
cap: Figure 3: On the left is this page's lake picture, with every 8×8 block painted in its average colour. On the right is one block at the edge of the boat's cabin, with its 64 brightness values below. 0 is black and 255 is white.
aria: On the left a lake scene made of 16 by 12 small blocks, one of them outlined; on the right its 64 enlarged grey dots; below, the 64 numbers
pic: 16×12 blocks
one: Edge of the cabin
nums: The block's 64 brightness values
:::

How big should a block be? If it is too small, you keep paying to say "roughly this bright" for every block. If it is too big, several things crowd into one block and it gets hard to describe again. I tried it on this page's pictures. I cut the brightness into blocks of different sizes, turned them into patterns, kept only the strongest tenth of the numbers and measured how far off the dots were afterwards. For the lake the error was {=ch2.p4} with 4×4 blocks, {=ch2.p8} with 8×8 and {=ch2.p16} with 16×16, so going bigger gains very little. The line drawing shows it more clearly: {=ch2.d8} with 8×8 and {=ch2.d32} with 32×32. (Brightness runs to 255, and these are root-mean-square errors.)

That shows 8 is a sensible size. It does not show why they settled on 8, and I found no stated reason in the standard or in Wallace's article. Later formats no longer stick to one size either (chapter 10).

Blocks have a price too. Each one is worked out almost on its own, so when a picture is squeezed too hard, neighbours stop matching and you see the squares. And if the width or height is not a multiple of 8, the missing dots have to be filled in. The standard suggests repeating the last column or row. {.take}

## How does a block turn into 64 patterns? {#ch3}

::: strings
toc: A block is 64 patterns
:::

Any 8×8 block can be made by stacking the same 64 patterns, if each is turned up or down by the right amount. {.law}

A good cook tastes a soup and can tell you how much salt and how much sugar is in it. This step is a kind of tasting. Instead of noting how bright each of the 64 dots is, it notes how much of each of 64 patterns is in the mix. The first pattern is plain and sets the average brightness. Going right, the upright stripes get finer. Going down, the level stripes get finer. In between are checks.

::: lab ch3-model
model.title: 1. Build a block out of patterns
model.how: Tap a pattern, drag its strength and watch the block change. Then drag "Use only the first" to the left. The finest patterns drop out one by one. See what is left of the block.
ctl.group: Start from a block
ctl.empty: Empty: build your own
ctl.slope: Slowly brighter
ctl.edge: A straight edge
ctl.boat: Edge of the cabin
ctl.prev: ← Previous
ctl.next: Next →
ctl.s: Strength of this pattern
ctl.k: Use only the first
cv.pats: The 64 patterns (outlined: in use)
cv.one: Chosen pattern
cv.sum: Stacked block
cv.aria: On the left a table of 8 by 8 black and white patterns, those in use outlined; beside it the chosen pattern and the block made by stacking all of them
which: Row {r}, column {c} (no. {z}, coarse to fine)
of: {n} / 64
clipped: beyond black or white
read.used: Patterns in use
read.miss: Largest difference from using them all
read.back: Taken apart again, strengths differ by up to
say.none: Every strength is 0, so the block is plain mid-grey. Drag the strength slider to put a pattern in.
say.flat: Only the first pattern is in use. It has no stripes and just sets how bright the block is.
say.one: With a single pattern, the block looks like that pattern. Make the strength negative and black and white swap places.
say.all: The {n} patterns stacked together give exactly this block. Take the block apart again and the strengths come back almost unchanged. This step by itself loses nothing.
say.cut: Only the first {k} are allowed, and {n} of them are in use. The worst dot is off by {m} levels. The coarse shape is still there; the fine parts have gone soft.
say.lost: This block doesn't use any of the first {k} patterns, so nothing is left. Drag the slider to the right.
say.clip: The stack is too strong. Some dots came out whiter than white or blacker than black and were cut off at 255 or 0. What was cut off can't be recovered, so the strengths no longer match.
:::

The model handles one layer of brightness, and strengths move in steps of 5. A real JPEG does this for three layers and has no such steps.

Stacking patterns is the same idea as the [[fourier#step5|Fourier transform]], which splits a sound into pure tones. JPEG uses a close relative called the **discrete cosine transform**, or DCT. Why 64 patterns, no more and no fewer? The block holds 64 independent numbers, so building every possible block takes at least 64 patterns. None of these 64 can be made from the others, so 64 is also enough. That means 64 numbers go in and 64 come out, and so far not one byte has been saved. The gain is something else. Most blocks of a photo change gently, so **most of the strength sits in the first few coarse patterns** and the rest are small.

Could other patterns do better? You could work out the best set for each picture, as [[how-much-is-in-a-table#ch2|chapter 2 of "How Much Is Really in a Big Table?"]] does. But then the set has to be stored with the picture. JPEG's 64 patterns are fixed, every program knows them, and they cost nothing to store.

The idea came from Nasir Ahmed. He later recalled asking the US National Science Foundation in 1972 for money to study it. The proposal was turned down, and one reviewer called the idea "too simple". In the summer of 1973 he worked it out anyway, with his PhD student T. Natarajan and his colleague K. R. Rao, and the paper appeared in January 1974. This is Ahmed's own account, written in 1991. {.take}

## What does JPEG actually throw away? {#ch4}

::: strings
toc: What gets thrown away
:::

Each strength is divided by a number and rounded. Fine patterns are divided by more, so they reach zero first. {.law}

Ask someone the distance to the next town and they say "about forty kilometres", not "thirty-nine point seven". The small change is gone but the meaning survives. JPEG does this to all 64 strengths, though not equally. Coarse patterns are rounded finely and fine patterns are rounded roughly. The step is called **quantisation**.

::: diagram dg-ruler keys=dg.ruler
cap: Figure 4: Two strengths from the cabin block. The upper one is divided by 11 and moves to the nearest mark, 99, hardly a change. The lower one is divided by 40. Its nearest mark is 0, and it is gone.
aria: Two rulers: on the upper one, marked every 11, a strength of about 100 moves to 99; on the lower one, marked every 40, a strength of about 18 moves to 0
a: Coarse pattern: a mark every 11
b: Fine pattern: a mark every 40
:::

The numbers to divide by come from an 8×8 table that is stored in the file. Below is the **example table** for brightness from the standard. The first number, top left, is 16. It belongs to the average brightness, which is therefore kept in steps of 2 levels. Towards the bottom right the numbers grow, up to 121.

::: diagram dg-table keys=dg.table
cap: Figure 5: Table K.1 from Annex K of the standard ITU-T T.81, the 64 divisors for brightness. Each one belongs to the pattern in the same place in the model above.
aria: A table of 8 by 8 numbers, with 16, 11 and 10 at the top left and numbers around 100 at the bottom right; larger numbers have a redder background
top: ↖ coarse: divided by little
bot: fine: divided by a lot ↘
:::

The standard is clear that this is only an example, taken from experiments on human vision. **No table is required.** It adds that with every number halved, the result is usually nearly indistinguishable from the original. So cameras and programs are free to use tables of their own. This page uses the standard's examples throughout.

::: lab ch4-model
model.title: 2. Divide, and see what turns to zero
model.how: Pick a block, then drag the slider to scale the whole table up or down. Watch how many numbers survive and how much the block changes. The four buttons show the numbers at each step.
ctl.group: Pick a block
ctl.sky: Sky
ctl.boat: Edge of the cabin
ctl.grass: Grass
ctl.line: Line in the drawing
ctl.letter: A letter
ctl.f: Table multiplied by
ctl.view: Show in the table
ctl.v1: Strengths
ctl.v2: Divisors
ctl.v3: Divided, rounded
ctl.v4: Multiplied back
cv.before: Before
cv.after: After
cv.aria: Two grey blocks of 8 by 8, one before and one after; beside them a table of 64 numbers with the survivors in gold
of: {n} / 64
read.left: Numbers that are not zero
read.mean: Average error per dot (of 255)
read.max: Worst dot
say.zero: All 64 numbers became zero, and the block is plain mid-grey.
say.one: One number is left: the average brightness. The other {z} are zero, and the block is one flat shade. The dots are off by {m} levels on average.
say.few: Only {n} numbers are left; {z} became zero. The dots are off by {m} levels on average.
say.some: {n} numbers are left and {z} became zero. The dots are off by {m} levels on average. A busier block needs more numbers.
say.many: {n} numbers have to stay and only {z} became zero. This block changes too sharply for the patterns to help much. The dots are off by {m} levels on average.
:::

With the example table as it stands, the block of sky keeps {=ch4.sky} of its 64 numbers and its dots are off by only {=ch4.skym} levels on average. The edge of the boat's cabin keeps {=ch4.boat}, and a single letter needs {=ch4.letter}. It is the same table each time, but calm areas cost almost nothing and busy ones cost a lot.

The "quality 75" or "quality 90" you choose when saving sets this table. In libjpeg, a library that many programs use, quality 50 is the example table itself and 75 halves every number. Higher quality means smaller divisors. It is **not a percentage**. Quality 75 does not mean that 75% was kept, and another program's 75 may mean something else.

Multiplying back cannot bring back what was rounded away. That is what "lossy" means. The data isn't hidden more cleverly. It is gone. {.take}

## Why can colour be coarser than brightness? {#ch5}

::: strings
toc: Why colour can be coarser
:::

When coloured stripes get very fine, the eye blends them into one. So colour can do with fewer numbers, but brightness cannot. {.law}

In a colouring book, nobody minds if the crayon goes slightly over the line. If the line itself is crooked, everyone sees it. JPEG separates the line art from the colouring too. One layer holds brightness, and two hold colour: how blue, and how red. Brightness is kept for every dot. Colour is often kept only once for every 2×2 dots.

::: diagram dg-layers keys=dg.layers
cap: Figure 6: A patch of 16×16 dots. Brightness takes 256 numbers and each colour layer takes 64. That makes 384 instead of 768, exactly half.
aria: Three grids: on the left brightness, a fine grid of 16 by 16; in the middle and on the right the two colour layers, coarse grids of 8 by 8
y: brightness
cb: how blue
cr: how red
sum: 256 + 64 + 64 = half of 768
:::

There is a reason in the eye. In 1985 Kathy Mullen tested people with red-green and blue-yellow stripes (I read only the abstract). Judging from that experiment, the colours can no longer be told apart at about 11 to 12 pairs of stripes per degree of view. On a phone held 30 centimetres away, at 12 pairs per degree, one pair is about {=ch5.mm} millimetres wide. Unless stripes are very broad, the eye is also more sensitive to a difference in brightness than to the same contrast in colour. For very broad stripes it is the other way round. So large areas of colour have to be right, while small details of colour can slip.

The limit depends on how you measure it. In 1993 David Williams and colleagues used lasers to get round the eye's own blur. Red-green stripes then had to be as fine as 20 to 27 pairs per degree before they merged, while stripes seen only by the blue-sensitive cells typically gave out at around 10. But they too write that the eye is well known to resolve colour less finely than brightness. [[what-colour-is#ch1|Chapter 1 of "What Colour Is"]] explains why the eye sees colour as three numbers.

::: lab ch5-model
model.title: 3. Coarser brightness, or coarser colour?
model.how: Colour is already stored very coarsely here, once for every 4×4 dots. Can you see it? Now set colour back to 1×1 and brightness to 4×4, and compare.
ctl.group: Pick a picture
ctl.photo: Lake
ctl.drawing: Drawing
ctl.text: Text
ctl.bri: Brightness: dots merged
ctl.col: Colour: dots merged
ctl.x1: 1×1
ctl.x2: 2×2
ctl.x4: 4×4
cv.before: Original
cv.after: Compressed and reopened
cv.aria: The same small picture twice: the original, and the version compressed with the chosen coarseness and opened again
read.raw: Numbers to store
read.file: JPEG file
read.luma: Average error in brightness
read.mean: Average error in red, green, blue
say.full: All three layers are stored dot by dot. The file is {s} bytes. This is the starting point.
say.col: Only colour is coarser. The file drops from {a} to {s} bytes, {p}% smaller, and the error in brightness hardly moves: {l}.
say.bri: Only brightness is coarser. The file is {p}% smaller, but the error in brightness goes from {l1} to {l}, and every edge is blurred.
say.both: Both are coarser. The file is {p}% smaller, and the error in brightness goes from {l1} to {l}.
:::

At quality 75, halving the lake's colour both ways halves the count of numbers, but the JPEG only goes from {=ch5.full} to {=ch5.col} bytes, {=ch5.colp}% smaller. Why not half? Colour changes gently, so it was already taking up little room and there was not much left to save. Halving brightness instead saves more. But then the error in brightness rises from {=ch5.le1} to {=ch5.le2}, and you can see it straight away.

Merging dots means sampling the colour less often. Any change finer than the new grid is not stored and cannot be put back (see the [[sampling#step3|sampling theorem]]). So coarse colour has one big weakness. In red letters on a blue ground, the edge of the colour is the edge of the letter, so the letter blurs. Screens and video use the same trick, under the name 4:2:0. See [[how-pixels-reach-a-screen#ch7|chapter 7 of "How Pixels Reach a Screen"]].

People often say the JPEG standard halves the colour. It doesn't. T.81 says nothing about which colours to use, only how many layers there may be and how coarse each one is. The formulas for one brightness layer and two colour layers come from a separate short agreement called JFIF (1992), and the program that saves the picture decides whether to halve. When this page enlarges the colour again it simply repeats each value; many programs smooth it, which looks softer. For why coarse colour gives green-screen footage blocky edges, see [[how-green-screen-works#ch6|How Does Green Screen Work?, chapter 6]]. {.take}

## How are all those zeros packed up? {#ch6}

::: strings
toc: Packing up the zeros
:::

Line the zeros up first. Then just say how many to skip and what comes next. {.law}

Nobody reads out a row of pigeonholes as "one is empty, two is empty, three is empty". You say: "nothing until nine, that one has a letter, and nothing after it." JPEG ends by reading its 64 numbers in the same way.

It reads them in a **zigzag**, starting with the coarse patterns at the top left and working back and forth down to the fine ones at the bottom right. Most of the zeros are at the bottom right, so they end up together at the end of the line. One "all zeros from here" covers them.

::: lab ch6-model
model.title: 4. Write one block as zeros and ones
model.how: Drag the slider to write one piece at a time. The gold squares are the numbers that piece covers. The 512 small squares are the bits this block used to take; the lit ones are the bits it takes now.
ctl.group: Pick a block
ctl.sky: Sky
ctl.boat: Edge of the cabin
ctl.grass: Grass
ctl.line: Line in the drawing
ctl.letter: A letter
ctl.t: Piece
cv.bits: 512 bits before; lit: used now
cv.aria: A table of 8 by 8 numbers with a zigzag path through it and the current piece in gold; beside it 512 small squares for bits, of which those used after compression are lit
nth: {i} / {n}
read.piece: This piece means
read.code: Written as
read.bits: Whole block takes
read.raw: Before
p.dc: average brightness: {v}
p.ac: skip {r}, then {v}
p.zrl: sixteen zeros in a row
p.eob: all zeros from here
say.dc: The first number is the average brightness. The code {a} says how many bits the number itself takes ({x}). Then comes the number: {b}. In a real file this would be the difference from the block before.
say.ac: The code {a} says two things at once: skip this many zeros ({r}), and the next number takes this many bits ({x}). Then comes the number: {b}. Together, {l} + {x} bits.
say.norun: There are no zeros to skip here.
say.zrl: One code can skip only so many zeros, so a run this long is split. This piece covers 16 of them: {a}.
say.eob: The code {a} means "all zeros from here". These 4 bits deal with everything that is left ({r} of the 64 numbers).
:::

Each brightness value used to take 8 bits, enough to tell 256 levels apart ([[how-everything-becomes-bits#ch1|how many things n bits can name]]). So the block of sky took 512 bits for its 64 numbers. Now it takes {=ch6.sky}, about a {=ch6.x}nd of that.

::: diagram dg-bits keys=dg.bits
cap: Figure 7: Everything that is written for the block of sky. Coloured bits are codes from a table. White bits are the numbers themselves. In a real file, the first piece holds the difference from the block before.
aria: A row of 23 zeros and ones in four pieces, each underlined in a colour, with a legend saying what each piece means
p1: average brightness is 4
p2: skip 1 zero, then −1
p3: skip 5 zeros, then 1
p4: all zeros from here
note: 23 bits instead of 512
:::

The edge of the boat's cabin takes {=ch6.boat} bits and the letter takes {=ch6.letter}. Common cases get short codes and rare ones get long codes, which is called **Huffman coding**. [[how-much-a-wire-can-carry#ch2|Chapter 2 of "How Much a Wire Can Carry"]] shows how such codes are made, with a tree you can build. How short they can possibly get is set by [[entropy#step2|entropy]]. This page uses the example codes from Annex K of the standard. A program may also make a set for each picture, which usually makes the file a little smaller.

Nothing is changed in this step. It can be undone exactly. So JPEG has two halves: the first loses things, and the second only says what is left in fewer words. [[how-everything-becomes-bits#ch9|Chapter 9 of "How Everything Becomes Zeros and Ones"]] shows where else both kinds are used.

The page is simpler than the standard here. It writes only the most common kind of JPEG, called baseline. The standard also has a progressive kind that starts blurred and sharpens, a kind that loses nothing, and a tighter method called arithmetic coding. {.take}

## Why does text get fuzzy specks around it? {#ch7}

::: strings
toc: Specks around text
:::

A sharp edge needs many patterns working together. Lose a few and ripples appear on both sides of it. {.law}

Save a screenshot of a chat as a JPEG and zoom in. Around the black letters there are dirty little dots, like a cloud of mosquitoes. The paper was clean white. Where did they come from?

::: diagram dg-ring keys=dg.ring
cap: Figure 8: A row of 8 dots, bright on the left and dark on the right. With only the 4 coarsest patterns left, the edge goes soft, and the five dots that used to be equal now go up and down. (Worked out by this page's code.)
aria: Two rows of bars: the upper row has five at 205 and three at 50, a straight edge; the lower row, rebuilt from four patterns, reads 193, 212, 225, 205, 155, 97, 54, 35
a: Before: a clean edge
b: With only the 4 coarsest patterns
:::

Every pattern covers the whole block. To make an edge, many of them add up at the edge and cancel out everywhere else, and that is how the clean white comes about. After rounding they no longer cancel exactly, and the leftovers are the specks. They stay inside the block that contains the edge, and the block next door is still clean. To see them, pick "A letter" in the model in chapter 4 and multiply the table by 4.

Photos have edges too, so why don't we notice? For one thing, edges in photos are seldom that hard. For another, leaves, hair and water are busy anyway and hide the leftovers. Next to black letters on white paper there is nothing at all, so every speck shows.

Would other patterns do better? [[wavelets#step4|Wavelets]] use patterns that cover only a small area, and they need far fewer numbers to describe a sudden jump. That page lets you compare how many numbers each kind has to keep.

The standard says at the outset that it is for pictures with continuous tones and not suited to pictures with only two, black and white. The old JPEG FAQ also lists lettering, line drawings and large areas of a single colour among the things JPEG does badly. It isn't one program's mistake. It comes with the method. {.take}

## Why do photos lose quality when they are sent on? {#ch8}

::: strings
toc: Why photos get worse
:::

With the same settings and the same grid, some programs stop losing anything after a while, and others are still losing after thirty saves. Move the grid or change the setting, and the picture is rounded all over again. {.law}

A picture goes round a few group chats and comes back as mush. Many people think the sending wore it out. Sending gets every byte right. The damage is done when something along the way **saves the picture again**. Google Photos, for example, says that its "Storage saver" option stores photos at slightly reduced quality, while "Original quality" leaves them alone.

::: lab ch8-model
model.title: 5. Save the same picture thirty times
model.how: Pick what happens before each save, then drag the slider through the saves. Watch the error line. Does it level off or keep climbing?
ctl.group: Before each save
ctl.same: Change nothing
ctl.sixteen: Crop once, by 16 dots
ctl.once: Crop once, by 1 dot
ctl.each: Crop 1 dot every time
ctl.turn: New quality every time
ctl.g: How many saves
cv.pic: After {g} save(s)
cv.err: Average error per dot
cv.saves: number of saves (1 to 30) →
cv.aria: On the left the lake picture after repeated saving; on the right a curve of the error against the number of saves
read.mean: Average error per dot (of 255)
read.changed: Dots changed by this save
read.file: File size this time
tiny: under 0.1%
say.first: The first save. The dots are off by {m} levels on average. This is the first time the original gets rounded.
say.still: Save {n}, and not a single dot changed. Every strength already sits on a mark, so rounding leaves it where it is.
say.almost: Save {n}, and only {p}% of the dots still change. It will soon stop.
say.cut16: The crop moved the grid by exactly 16 dots, so it lines up with the old one. It cost almost nothing: only {p}% of the dots changed.
say.cut: One row and one column were cut off. The grid no longer lines up with the old one, and every block has to be rounded afresh. The error goes from {m1} to {m}.
say.each: After {n} saves the grid has moved every time, and something was lost every time. The error has gone from {m1} to {m} and shows no sign of stopping.
say.turn: This save uses quality {q}. The marks have moved, so the strengths have to be rounded again. The error is now {m}. It goes up and down but does not return to the {m1} of the first save.
:::

The model saves the lake picture with this page's own coder every time, with colour halved both ways and quality 75, except where the quality changes. The results fall into clear groups:

{.qs}
- **Change nothing**: almost nothing changes from the second save on. The error stays at {=ch8.m1}. {#g1}
- **Crop once, by one row and one column**: the error rises to {=ch8.o2} and then stops again. One crop, one price. {#g2}
- **Crop a little every time**: after thirty saves it has reached {=ch8.e30} and the picture keeps getting worse. {#g3}
- **Change the quality every time**: the error goes up and down, but it is always worse than after the first save. {#g4}

With another picture, "change nothing" is not so cheap. When the same coder saves the text picture, the error first rises from {=ch8.t1} to {=ch8.t30}, and only after save {=ch8.tn} does every dot stay put. The reason is that numbers above 255 or below 0 are cut off every time. White paper, for example, is already at 255, so a speck that comes out brighter than white cannot be kept. Each cut pushes the strengths off their marks again. When I ran it without the cutting off, nothing changed from the second save on.

::: diagram dg-shift keys=dg.shift
cap: Figure 9: When an edge is cut off, the grid starts again from the new top left corner. The old blocks are cut through, and every new block mixes parts of several old ones.
aria: On the left a picture of a mountain with a gold grid; on the right the same picture after cropping, where the new gold grid no longer matches the old grid in dashed blue
a: First save
b: After a small crop
now: the grid now
old: the grid last time
:::

Do other programs behave like this? In December 2026 I tried three, with the same lake picture at quality 75, saved thirty times with nothing changed. In the Chromium browser (version 151) the error crept from {=ch8.c1} to {=ch8.c30} and then stopped. With a small crop every time it climbed all the way to {=ch8.ce30}. The other two had still not settled after thirty saves: sips, the converter that comes with a Mac (macOS 27.2.1), went from {=ch8.s1} to {=ch8.s30}, and a small program called jpeg-js from {=ch8.j1} to {=ch8.j30}. For jpeg-js I could find the reason. When it opens a picture and converts the colours, it always cuts off the fraction, so it drifts the same way every time. With rounding instead, nothing changed from the second save on. Why sips keeps drifting I don't know. So whether saving again with the same settings does harm depends on the program, and on the picture.

Real sharing often **shrinks the picture** as well, and dots that are gone can never come back. The model leaves that out. On the other hand, some programs can rotate a JPEG, or crop it along the grid, without turning it back into dots. If the width and height are whole numbers of blocks, that loses nothing. {.take}

## JPEG vs PNG: which should you use? {#ch9}

::: strings
toc: JPEG vs PNG
:::

Use JPEG for photos, and PNG for screenshots, text and line drawings. A photo makes a huge PNG; text makes a JPEG that is both big and dirty. {.law}

PNG works differently: it changes nothing. It guesses each dot from its neighbours, notes only how wrong the guess was, and then packs up whatever repeats. In large areas of one colour every guess is right and takes almost no space. A photo has small ripples everywhere, the guesses keep missing, and there is little to save.

::: lab ch9-model
model.title: 6. The same picture as JPEG and as PNG
model.how: Try all three pictures and drag the quality. First see which file is smaller, then look at the enlarged corner. PNG has no quality setting. It is always exact.
ctl.group: Pick a picture
ctl.photo: Lake
ctl.drawing: Drawing
ctl.text: Text
ctl.q: JPEG quality
cv.all: Saved as JPEG, reopened
cv.zoom: Inside the gold frame
cv.aria: On the left the small picture saved as a JPEG and reopened, with a gold frame on it; on the right the framed part enlarged
read.jpg: JPEG file
read.png: PNG file
read.mean: JPEG, average error per dot
read.pngerr: PNG, average error per dot
say.jpg: The PNG is {x} times the size of the JPEG. The JPEG is off by {m} levels per dot on average, and in return the file is far smaller.
say.png: Here the JPEG is {x} times the size of the PNG, and its dots are off by {m} levels on average as well. PNG wins on both counts.
say.drawing: Look at where lines meet areas of colour.
say.text: Look next to the letters, where the paper should be clean.
:::

Measured on the three small pictures at quality 75:

{.qs}
- **Lake**: JPEG {=ch9.pj} bytes, PNG {=ch9.pp} bytes. The JPEG is about an {=ch9.px}th of the size. {#t1}
- **Drawing**: JPEG {=ch9.dj} bytes, PNG {=ch9.dp} bytes. The JPEG is {=ch9.dx} times as big. {#t2}
- **Text**: JPEG {=ch9.tj} bytes, PNG {=ch9.tp} bytes. The JPEG is {=ch9.tx} times as big. {#t3}

These pictures are tiny, and about 600 bytes of each JPEG are just headers and tables, so the ratios are more extreme than they would be for a large picture. The direction is the same.

::: diagram dg-pick keys=dg.pick
cap: Figure 10: Three questions are enough.
aria: Three questions from top to bottom: do you need a see-through background, then PNG; is there text or clean lines, then PNG; is it a photo, then JPEG
q1: See-through background?
q12: e.g. stickers, logos
q2: Text or clean lines?
q22: e.g. screenshots, charts
q3: Is it a photo?
q32: small changes everywhere
yes: yes
no: no
a1: PNG
a2: PNG
a3: JPEG
:::

Saving a JPEG as a PNG does not make it sharper. What was lost stays lost, and the PNG faithfully keeps every speck in a bigger file. While you are still editing a picture, keep it as a PNG or in your program's own format, and make the JPEG last.

The first PNG standard dates from 1996. It says it was designed as a patent-free replacement for GIF. The current third edition came out in June 2025. {.take}

## What do WebP, AVIF, HEIC and JPEG XL do better? (December 2026) {#ch10}

::: strings
toc: The newer formats
:::

Most newer formats first guess what a block will look like and store only where the guess was wrong. The principle hasn't been overturned, but there are many more tools. {.law}

JPEG describes each block almost from scratch. But next to a block of sky there is usually more sky. Newer formats use the dots already drawn nearby to guess the block. Then they turn the errors into patterns, divide and round. The better the guess, the less there is to store. [[how-much-a-wire-can-carry#ch3|Chapter 3 of "How Much a Wire Can Carry"]] shows why compressing and predicting are the same thing.

::: diagram dg-guess keys=dg.guess
cap: Figure 11: Guess first, then store the difference. Mid-grey on the right means the guess was correct and needs no more said. (A sketch.)
aria: Three blocks: on the left a guess made by carrying the row above downwards, in the middle the real block, on the right the difference between them, mostly mid-grey
a: the guess
b: the real block
c: the difference
:::

{.qs}
- **WebP**: the lossy kind comes from the video format VP8. It guesses, then works in small 4×4 blocks, and colour is always halved. There is also a kind that loses nothing. The specification is RFC 9649. {#f1}
- **HEIC**: pictures in a container called HEIF, compressed with the video format HEVC. iPhones can take photos in it since iOS 11, and Apple says it needs less space for the same visual quality. Photos may be converted to JPEG when they are moved to another device. {#f2}
- **AVIF**: uses the video format AV1, with blocks from 4×4 to 64×64 and more than one family of patterns. Most current browsers open it. {#f3}
- **JPEG XL**: designed for still pictures. It can repack an old JPEG into a smaller file and later restore it byte for byte. Chrome opens it from version 155 (6 October 2026) and Firefox from version 158 (13 October); Safari supports part of it. In December the site caniuse still listed Edge as not supporting it. {#f4}
- **JPEG AI**: the first international picture standard whose "patterns" are learned by a neural network, published in 2025. It is still rare in everyday software. {#f5}

How much smaller are they? The promoters' numbers are handsome. The Alliance for Open Media says AVIF can be less than half the size of JPEG. The Chrome team says 30% to 50% smaller for JPEG XL. The JPEG committee says JPEG AI saves about 30% over the best conventional standards. (Reports during its development gave about 8% to 29%, depending on the settings; see [[how-much-a-wire-can-carry#ch13|chapter 13 of "How Much a Wire Can Carry"]].) These are **each side's own claims**. They use different pictures and different ideas of "equally good", so they can't be compared directly, and I have not measured any of them.

So why is JPEG still everywhere? Because everything can open it. The standard was approved in September 1992. The group behind it was formed in November 1986 by about fifteen people, with Hiroshi Yasuda and Manfred Worlitzer among the leaders, and Graham Hudson was elected its chair. The method that won, based on 8×8 cosine patterns, came from a European project called PICA, which Hudson also chaired. In June 1987 a blind test cut twelve proposals to three, and in a second round in January 1988 this one had the best picture quality. The group's aim was that anyone could use the basic part for free.

That was later contested. In the 2000s a company, Forgent, collected licence fees from firms that used JPEG, and in 2006 the US patent office rejected some of its claims after a public-interest group asked for a review. A 2020 history in the ITU's journal states that all patents on the original JPEG have now expired.

The question nobody has settled is how to say in one number that two pictures look equally good. This page's "average error" only counts differences. It doesn't know where you are looking, or that specks annoy people more than softness does. Whoever gets that right can make pictures smaller again. {.take}

## How do you send a photo without losing quality? {#ch11}

::: strings
toc: Before you send a photo
:::

Send from the original, not from the copy you were sent. {.law}

If you remember one thing, make it this: **keep the original and start from it every time**. Do all the cropping, shrinking and colour changes on the original, and save the JPEG once, at the end.

::: diagram dg-keep keys=dg.keep
cap: Figure 12: In the upper row, each step loses something on top of what the last one lost. Below, every copy has lost something only once.
aria: Above, four pictures passed from left to right, each fainter than the last; below, one original leads to three copies that are equally clear
a: Passed along: worse each time
b: All from the original: one loss each
:::

{.qs}
- If your chat app offers "original" or "send as file", use it for photos that matter. {#s1}
- Save photos as JPEG. A quality between 75 and 90 is usually enough, and lies well inside the range libjpeg's notes recommend. Save screenshots and pictures with text as PNG. {#s2}
- If a picture reaches you blurred, ask for the original. Sharpening only makes edges look harder. It can't bring the numbers back. {#s3}
- To turn a photo by 90 degrees, use a program with "lossless rotation", which doesn't compress it again. {#s4}

Zoom into a JPEG now and you will see more than "blurry". The squares are the edges of blocks. The specks beside letters are patterns that no longer cancel. The colour leaking over a line was stored too coarsely. All of them are traces of the same bargain: errors you will mostly never see, in exchange for a file a tenth of the size. {#sum .sum}

The models are simplified. The pictures are small and there are only three. Only the most basic kind of JPEG is made, and the errors are counted by a computer, not judged by an eye. For your own photos, trust what you see. {.take}

::: footer
**Main sources** ("abstract" means I read only the abstract; the full table is in this page's writing notes)

**Standards**: <a href="https://www.w3.org/Graphics/JPEG/itu-t81.pdf" rel="noopener">ITU-T T.81, 1992</a> (example tables K.1 to K.6); <a href="https://www.w3.org/Graphics/JPEG/jfif3.pdf" rel="noopener">JFIF 1.02, 1992</a> (colour formulas); <a href="https://www.w3.org/TR/png-3/" rel="noopener">PNG, third edition, 2025</a>; WebP, <a href="https://www.rfc-editor.org/rfc/rfc9649.html" rel="noopener">RFC 9649</a> and <a href="https://www.rfc-editor.org/rfc/rfc6386.html" rel="noopener">RFC 6386</a>; <a href="https://aomediacodec.github.io/av1-avif/" rel="noopener">AVIF</a> and an <a href="https://arxiv.org/abs/2008.06091" rel="noopener">overview of AV1</a>; <a href="https://nokiatech.github.io/heif/technical.html" rel="noopener">HEIF</a>; <a href="https://jpeg.org/jpegxl/" rel="noopener">JPEG XL</a>; <a href="https://jpeg.org/jpegai/" rel="noopener">JPEG AI</a>.

**History**: Ahmed, <a href="https://www.cse.iitd.ac.in/~pkalra/siv864-2019/assignment/DCT-History.pdf" rel="noopener">1991</a>; Wallace, <a href="https://www.ijg.org/files/Wallace.JPEG.pdf" rel="noopener">1991</a>; Sebestyén, <a href="https://www.itu.int/dms_pub/itu-s/opb/journal/S-JOURNAL-ICTS.V3I1-2020-13-PDF-E.pdf" rel="noopener">2020</a> (founding of the group, PICA, expired patents); the patent review, <a href="https://www.tvtechnology.com/opinions/key-parts-of-jpeg-patent-rejected-by-government" rel="noopener">TV Technology 2006</a>.

**The eye**: Mullen, <a href="https://doi.org/10.1113/jphysiol.1985.sp015591" rel="noopener">1985</a> (abstract); Williams, Sekiguchi and Brainard, <a href="https://doi.org/10.1073/pnas.90.21.9770" rel="noopener">1993</a> (<a href="https://aria.cvs.rochester.edu/papers/williams-etal_PNAS1993.pdf" rel="noopener">free full text</a>).

**Software**: <a href="https://ftp.lip6.fr/pub/doc/faqs/jpeg-faq/part1" rel="noopener">JPEG FAQ, Tom Lane, 1999</a>; <a href="https://github.com/libjpeg-turbo/libjpeg-turbo" rel="noopener">libjpeg-turbo</a> (how quality becomes a table); <a href="https://support.google.com/photos/answer/6220791" rel="noopener">Google Photos</a>; <a href="https://support.apple.com/en-us/116944" rel="noopener">Apple</a>; <a href="https://developer.chrome.com/blog/jpeg-xl-in-chrome" rel="noopener">Chrome and JPEG XL</a>; <a href="https://www.firefox.com/en-US/firefox/158.0/releasenotes/" rel="noopener">Firefox 158</a>; <a href="https://caniuse.com/jpegxl" rel="noopener">caniuse: JPEG XL support by browser</a>.
:::
