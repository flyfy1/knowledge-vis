---
lang: en
title: How Do QR Codes Work, and How Much Can Be Damaged? · a hands-on essay
desc: How QR codes work: three corner squares to find it, text turned into dots, and spare dots that repair damage. Make a real code, dirty it, see when it fails.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.deg: {v}°
u.sq: {v} squares
u.of: {a} / {b}
u.ver: version {v}, {n} × {n}
u.none: —
:::

# How Do QR Codes Work, and How Much Can Be Damaged? {#hero}

::: strings
kicker: Technology · Everyday Devices · a hands-on essay
:::

A few hundred black and white squares.<br>Why can you still scan it with a stain on it? {.sub}

**Because more is printed than the message. A QR code turns text into black and white squares, then works out a set of spare squares by rule and prints those too. If a few places read wrong, the phone uses the spares to work out where the mistakes are and what was there before.** The standard has four levels, which can recover about 7%, 15%, 25% and 30%. That is a percentage of **codewords**, groups of eight squares, not of area. In this page's tests, one patch over 30% of the area defeats even the top level, and hiding one of the big corner squares usually kills it at once. Chapters 1 to 4 show how a code is found, straightened and written. Chapters 5 to 9 show how it copes with dirt, and let you ruin one yourself. Chapters 10 and 11 cover payment codes, scams and what to check before you scan. Chapter 12 has the algebra, and you can skip it. {.lead}

This essay was written by an AI. The codes on this page are real: the page draws them itself, following the international standard, and a phone can scan them. The ones shown at first hold a few plain words and no web address. **In the box in Chapter 4, what you type is turned into squares on your own device. It is not sent anywhere and not saved.** The site does count page visits, but what you type is not part of that. {.note}

## Who invented the QR code, and why is it better than a barcode? {#ch1}

::: strings
toc: From stripes to squares
:::

A barcode uses one direction. A QR code uses two, so the same patch of paper holds far more. {.law}

At 8:01 in the morning on 26 June 1974, a cashier in Troy, Ohio, scanned a pack of chewing gum. It was the first time a product barcode was used at a checkout. A barcode is read across only: what counts is how wide each stripe is. Making the stripes taller just repeats the same message, so that the scanning line is easier to aim.

::: diagram dg-bars keys=dg.bars
cap: Figure 1: A barcode and a QR code (schematic). The stripes on the left are for show and not a real barcode. The code on the right is real and says DIRT IS FINE.
aria: On the left, a row of stripes of different widths with one arrow pointing across. On the right, a square QR code with arrows across and down.
one: Barcode: one way
two: QR code: two ways
:::

Car-parts factories ran out of room first. According to the history page of Denso Wave, a company in the DENSO group, one barcode held about 20 letters and digits. Users wanted more, and they wanted Japanese characters. Masahiro Hara, who led the work, started with just **one** other person. It took about a year and a half, and the code was announced in 1994. The US patent filed in 1995 names five inventors: Masahiro Hara, Motoaki Watabe, Tadao Nojiri, Takayuki Nagaya and Yuji Uchiyama. The applicants were DENSO and Toyota's central research laboratory. The five won the public vote at the 2014 European Inventor Award. So this was not one person's flash of genius. {#team}

QR stands for "quick response". Speed was the point: a machine should spot the code at a glance among everything else on the page. That is the next chapter.

**Can anyone use it?** This is what Denso Wave says, as read in December 2026. It keeps its patent rights but has declared that it will not exercise them. Anyone may use the code freely, with no application and no licence, as long as the code follows the Japanese or the international standard. The US patent filed in 1995 had in any case run its full term by 2015. The **name** "QR Code" is its registered trademark in Japan and other countries; the pattern is not. Codes that change the rules are not covered by that promise.

This story comes from the company's own pages and from patent papers, and companies tell their own history kindly. The popular tale that the idea came from the board game Go I found only in a report about a television programme. The company's history page does not mention it. {.take}

## What are the three big squares in a QR code for? {#ch2}

::: strings
toc: The three big squares
:::

Cross the middle of a corner square in any direction, and the black and white stretches measure 1:1:3:1:1. That ratio is how a machine finds the code. {.law}

To find a coin among fallen leaves, it helps if the coin has something no leaf has. Denso Wave's history page says the team took leaflets, magazines and boxes, reduced the print to black and white, and measured the ratios of the widths. They chose the rarest one: **1:1:3:1:1**.

A corner square is three squares nested together: an outer frame 7 wide, a white ring, and a solid 3 × 3 block in the middle. A straight line through the centre crosses 1 black, 1 white, 3 black, 1 white, 1 black. If the line is slanted, every stretch gets longer, but **by the same factor**, so the ratio stays the same. The phone does not need to turn the code upright first.

::: diagram dg-angle keys=dg.angle
cap: Figure 2: Three lines through the centre. The lengths differ and the ratio does not. Drawn to scale; lengths computed by the page.
aria: A corner square crossed through its centre by three lines at different angles. Below, three bars of different length, each divided 1, 1, 3, 1, 1.
a: Level: {=dg.angle.a} squares long
b: Tilted 25°: {=dg.angle.b} long
c: Tilted 45°: {=dg.angle.c} long
r: Each one is 1 : 1 : 3 : 1 : 1
:::

::: lab ch2-model
model.title: Hunt for a corner square with one line
model.how: First turn the line and watch whether the ratio at the top left changes. Then slide the line away and see if something else fools it.
ctl.a: Angle of the line
ctl.o: Distance from the top-left centre
cv.aria: A QR code crossed by a straight line. Where five stretches match 1:1:3:1:1 they are coloured, and drawn enlarged below
cv.bar: Those five stretches, enlarged
cv.no: No five stretches match
read.w: Measured ratio
read.n: Matches on this line
read.k: Still matching on a line at right angles
say.off: The line is now outside the picture. Make the distance smaller.
say.none: No 1:1:3:1:1 on this line. The machine moves on to another line; it tries many for each picture.
say.pass: Matches on this line: {n}. After the check at right angles: {k}. <em>What is left sits on a real corner square.</em>
say.fail: Matches on this line: {n}. After the check at right angles: none. Either other squares happened to give the ratio, or the line passed too far from a corner's centre.
say.trick: Matches on this line: {n}. After the check at right angles: {k}, and at least one of those is a coincidence that passed twice. One test remains: three corner squares must form a right angle.
:::

Why three and not four? Three corners are enough to give position and direction: the corner without a square is always the bottom right. The space saved holds more message.

A few other parts are fixed as well.

- **The white border.** It has to be 4 squares wide, or nearby print will run into the corner squares. {#p1x}
- **The timing lines.** A row of alternating squares runs between the corner squares, so the machine can count how many squares there are. {#p2x}
- **The small square.** From version 2 up there is a smaller square too. The next chapter needs it. {#p3x}
- **The format squares.** Beside the corner squares, 15 squares say which level and which pattern were used. They matter so much that they are printed twice, and each copy survives up to 3 wrong squares. {#p4x}

::: diagram dg-parts keys=dg.parts
cap: Figure 3: A version 2 code, 25 × 25 squares. The coloured parts are fixed; the rest is message and spares. Drawn to scale. It says DIRT IS FINE.
aria: An enlarged QR code with the corner squares, timing lines, small square, format squares and white border each in its own colour.
f: Corner squares
t: Timing lines
a: Small square
i: Format (two copies)
q: White border: 4 squares
:::

The line in this model has no thickness. Photos have blur and noise, so real scanners allow each stretch to be off by half a square and try hundreds of lines. The model uses the same half-square allowance. {.take}

## Why can you scan a QR code at an angle, or on a bottle? {#ch3}

::: strings
toc: Straightening a tilted photo
:::

A flat thing seen at an angle is distorted by a simple rule, and four points are enough to undo it. A curved surface does not follow that rule. {.law}

Look along a dinner table: the far edge looks shorter, and the rectangle becomes a trapezium. [[how-perspective-works#ch1|Far things look small]], and so do the far squares of a tilted QR code. On that skewed picture, the machine has to find the middle of every square and see whether it is black or white.

The centres of the three corner squares give only a **slanted grid** in which every square has the same size. With perspective, that grid drifts further off the closer it gets to the bottom right. One more point, the small square, gives a grid that shrinks with distance as it should. Mathematicians call this map a **homography**. It is a relative of [[linear-transform#step0|a matrix moving the whole plane]], with one division added.

::: diagram dg-four keys=dg.four
cap: Figure 4: The same tilted code twice. Left: the grid from three points misses the bottom right. Right: the grid from four points fits everywhere. Computed by the page for a 40° turn.
aria: Two skewed grids. On the left the dashed grid is a parallelogram that misses the true edge at the bottom right. On the right the dashed grid lies on the true edge.
a: Three points
b: Four points
:::

::: lab ch3-model
model.title: Read a skewed photo square by square
model.how: Turn the code first, and switch between three and four points. Then go back to 0° and bend it slowly. Red dots are squares read wrongly.
ctl.y: Turned sideways
ctl.b: Bent (wrapped round a cylinder)
ctl.p: Points used for the grid
opt.3: Three
opt.4: Four
cv.aria: A QR code seen from the side with one sampling dot for each square. Dots that read correctly are blue, wrong ones are red
read.w: Squares read wrongly
read.c: Codewords wrong
read.r: Can the text be recovered?
yes: Yes
no: No
say.zero: Every dot lands on the right square.
say.mend: Squares read wrongly: {w}. Codewords spoiled: {c}, within the {t} this code can repair. <em>The spares fill them in.</em>
say.fail: Squares read wrongly: {w}. Codewords spoiled: {c}, more than the {t} this code can repair. This photo cannot be read; try another angle.
:::

A flat code read with four points has no errors even at 50 degrees. A bent one is different. On a bottle, the middle and the sides face different ways, and no straight grid fits them all. Larger codes, from version 7 up, carry several small squares so that each patch can be straightened on its own.

In this model the camera is about two code-widths away, nothing is blurred, and the marker positions are measured perfectly. In real photos, tiny squares, a shaky hand and glare often do more harm than the angle. Each square needs at least a few pixels, for the same reason that [[sampling#step3|sampling]] too sparsely loses detail. {.take}

## How does text become a QR code, step by step? {#ch4}

::: strings
toc: Turning text into squares
:::

Turn the text into 0s and 1s, group them in eights, work out the spare groups, then fill them in from the bottom right along a path two squares wide. Black is 1, white is 0. {.law}

A text message also [[how-everything-becomes-bits#ch5|becomes a string of 0s and 1s]] before it is sent, and a photo is stored as [[how-everything-becomes-bits#ch6|a grid of numbers]]. A QR code is thriftier: it has several ways of writing, and the plainer the text, the less room it takes. How few bits a message can be squeezed into is a question with an exact answer, called [[entropy#step2|entropy]].

- **Digits only:** 10 bits for every 3 digits. {#m1}
- **Digits and capital letters:** 45 symbols, 11 bits for every 2. {#m2}
- **Any other text:** 8 bits for an English letter, usually 24 for a Chinese character. The standard also has a shorter way to write Japanese characters, which this page does not use. {#m3}

A group of eight bits is called a **codeword**, a word we will need from here on. If the message is short, two fixed codewords take turns filling the empty room. Then the spare codewords are worked out and added at the end.

::: diagram dg-path keys=dg.path
cap: Figure 5: The path that fills the squares, in version 1 (21 × 21), drawn as it really runs. Each block is one codeword of 8 squares: blue is message, gold is spare.
aria: A 21 by 21 grid with three empty corners. A line starts at the bottom right and goes up and down in strips two squares wide. The first 16 blocks are blue, the last 10 are gold.
s: Starts here
d: Message codewords: {=dg.path.d}
e: Spare codewords: {=dg.path.e}
:::

::: lab ch4-model
model.title: Make a real QR code
model.how: Change the text, then press steps 1 to 5. At step 5 a phone can scan the picture. What you type never leaves this device.
ctl.t: Write something (up to 60 characters)
ctl.l: Level
ctl.s: Step
opt.1: 1 Fixed parts
opt.2: 2 Message
opt.3: 3 Spares
opt.4: 4 Pattern
opt.5: 5 Done
cv.aria: The QR code being built, and the first few characters as 0s and 1s
cv.more: …
read.m: Way of writing
read.v: Size
read.d: Message codewords (with filler)
read.e: Spare codewords
mode.num: Digits only
mode.alnum: Digits and capitals
mode.byte: Any text
say.0: The box is empty. Type something.
say.1: First come the parts every code has: corner squares, timing lines and, from version 2 up, the small square. Grey is room for the message.
say.2: Blue is the message. Codewords used for the text itself: {r}. Filler: {f}.
say.3: Gold is the spare codewords, worked out from the blue ones. Change one letter and much of the gold changes.
say.4: Pattern number {m} is laid on top, and the level and pattern number go into the format squares. Chapter 8 explains why.
say.5: Done. All the patterns were tried, and number {m} had the fewest penalty points. Scan it with a phone and you should see the text in the box.
:::

Try typing the same words in small letters. The way of writing changes, the same text needs more codewords, and the code may grow a size. Versions run from 1 to 40, and each step adds 4 squares per side, up to 177 × 177.

So nothing in a QR code is hidden. It is a piece of text that anyone can read. A web address is just one kind of text, and whether to open it is up to the phone and you.

Chinese and emoji are written in UTF-8, which is what nearly everyone does now. The standard's default is an older character table, so a few old scanners will show garbage. "Dynamic" QR codes sold online have no special squares either: they hold a fixed short address, and the real content sits on someone's server, where it can be swapped at any time. {.take}

## How does error correction find the mistake? {#ch5}

::: strings
toc: What the extra numbers do
:::

One spare number can tell you that something is wrong. Two can tell you where, and by how much. {.law}

You read a list of numbers aloud for a friend to write down. The crudest insurance is to say each one three times and trust whatever is heard twice. That works, but costs two extra copies of everything.

A smarter way: at the end, also say the **total**. Your friend adds up and, if it does not match, knows something is wrong, but not where.

Now say one more number. Give each place a number, multiply **place by value**, and add those up. This is where it gets interesting. Suppose the fourth number was written down 2 too high. The total is 2 too high, and the place total is 4 × 2 = 8 too high. Divide 8 by 2 and you get 4: **the mistake is in place 4, and it is 2 too big.** Take 2 off and it is fixed.

::: lab ch5-model
model.title: Two spare numbers, one mistake found
model.how: Press any number to add 1 (after 6 it goes back). Change one and see whether the page finds it. Then change two and look for a way to fool it.
row.n: Place {i}
row.a: Total
row.b: Place total
btn.reset: Put all back
tile: {name}, now {v}, press to add 1
read.da: Total is off by
read.db: Place total is off by
read.r: The page concludes
read.t: Is it right?
right: Yes
wrong: No
stuckv: Nothing repaired
res.clean: No mistakes
res.check: A spare is wrong
res.fixed: Place {i} is wrong
res.stuck: Too much is wrong
say.clean: Both spare numbers match. Change a number.
say.check: Only one spare number is off and the other matches. A mistake in any of the six numbers would move both, so the spare itself must be wrong and the six can stay.
say.fixed: The place total is off by {b} and the total by {a}. {b} ÷ {a} = {i}. <em>Place {i} is wrong; it should be {v}.</em>
say.stuck: {b} ÷ {a} is not a whole number from 1 to 6, so no single place can explain it. The page knows something is wrong but cannot repair it.
say.fool: This time the page is fooled. Together, your changes look exactly like {c}. <em>With too few spares, it can repair wrongly and not know.</em>
c.clean: no mistake at all
c.check: a mistake in a spare number only
c.fixed: a mistake in place {i}
:::

QR codes use the full version of this trick, called a **Reed–Solomon code**. Its bookkeeping is easy to remember: **each mistake repaired costs two spare codewords**, one to find the place and one to find the size. If you already know the place, one is enough.

A [[inside-a-phone#ecc|Hamming code]] hunts for single wrong bits. This one works on eight squares at a time: one bad square in the eight counts as one mistake, and so do eight. That makes it very good at dirt that comes in one lump. The full reasoning is in [[how-much-a-wire-can-carry#ch8|"How Much a Wire Can Carry", Chapter 8]], and the last chapter here has a short version.

This model uses ordinary adding and multiplying, where numbers keep growing. A real code needs every result to fit in eight bits again, so it uses a different arithmetic. The idea is the same. {.take}

## How much of a QR code can be damaged? Levels L, M, Q and H {#ch6}

::: strings
toc: How much damage: four levels
:::

A higher level has more spare codewords. It can repair more and holds less. The percentage counts codewords, not area. {.law}

The standard's four levels can recover about this share of the **codewords**: 7% for L, 15% for M, 25% for Q and 30% for H. Take a code of 29 × 29 squares (version 3). It has {=ch6.tot} codewords in all.

::: diagram dg-levels keys=dg.levels
cap: Figure 6: The four levels in version 3. Every bar is {=ch6.tot} codewords, to scale. The red mark shows how many can be repaired: half the number of spares, rounded down.
aria: Four bars of equal length from L to H, with a gold part that grows. L can repair 7, M 13, Q 18 and H 22.
d: Message
e: Spare
L: L: repairs up to {=dg.levels.L} ({=dg.levels.Lp}%)
M: M: repairs up to {=dg.levels.M} ({=dg.levels.Mp}%)
Q: Q: repairs up to {=dg.levels.Q} ({=dg.levels.Qp}%)
H: H: repairs up to {=dg.levels.H} ({=dg.levels.Hp}%)
:::

You will often read that "level H still scans with 30% covered". That is wrong in three ways.

- **Codewords are not area.** Corner squares, timing lines and format squares are not codewords. In version 3, codewords fill only {=ch6.words}% of the picture. The {=ch6.h} codewords that level H can repair take up just {=ch6.harea}% of the area. A single patch can be a little larger, because part of it lands on fixed squares or on codewords that happen not to change. In this page's tests it still stays well under 30%. {#e1}
- **One bad square spoils a whole codeword.** With scattered specks, each speck can ruin a fresh one. {#e2}
- **Bigger codes repair in separate groups.** In version 3, levels Q and H are split into two groups, each with its own limit. If the dirt all lands in one group, the other cannot lend its spares. {#e3}

For three very small codes (version 1 at L and M, version 2 at L), the standard deliberately repairs one fewer. With so few spares, it would rather give up than turn the message into a different one. Version 1 at level M has 10 spares, for example, yet the standard allows only 4 repairs. Some programs ignore this and repair 5; an open-source one I tried does.

Which level should you choose? The standard's own advice is M as the usual choice, Q where printing is poor or the content is critical, H for the most safety, and L when the print is clean and the code must be small. A higher level needs a bigger code for the same text. In the same space that means smaller squares, which are harder to read from a distance.

The 7, 15, 25 and 30 in the standard's table are marked "approx." The real share varies with size: {=ch6.hp}% for version 3 at level H, and 32.6% in the standard's own example, version 6 at level H. {.take}

## Does it matter where a QR code is damaged? {#ch7}

::: strings
toc: Where the dirt lands
:::

One solid patch often does no harm. The same amount in scattered specks can kill it. Hide one corner square, and even the top level usually cannot save it. {.law}

A drop of coffee on a menu's code spreads from square to neighbouring square. It hits few codewords, because the eight squares of each codeword sit close together. Spray the same coffee as a mist, and every speck lands in a different codeword. That is much worse.

::: diagram dg-spots keys=dg.spots
cap: Figure 7: Both cover 16 squares. Left: one patch touches {=dg.spots.a} codewords. Right: scattered, they touch {=dg.spots.b}. The codeword outlines are real and the page did the counting.
aria: The same map of codewords twice. On the left a 4 by 4 patch presses on a few codewords. On the right 16 separate specks each fall in different codewords.
a: One patch: {=dg.spots.a} codewords
b: Scattered: {=dg.spots.b} codewords
:::

::: lab ch7-model
model.title: Ruin a QR code
model.how: Tap anywhere on the code and the dirt lands there. Cover the middle first, then a corner. Then choose "Ink specks", which dirty about the same area.
ctl.l: Level
ctl.k: Kind of damage
opt.dark: Ink blot
opt.light: White paper
opt.specks: Ink specks
ctl.s: Size (width in squares)
ctl.x: Left to right
ctl.y: Top to bottom
btn.mid: Put in the middle
btn.corner: Cover the top-right corner
btn.new: Move the specks
cv.aria: A QR code with dirt on it. The spoiled codewords are tinted red
read.a: Area covered
read.w: Codewords spoiled
read.b: Worst group / limit
read.c: Corner squares still found
read.r: This page's reader
res.ok: Text recoverable
res.corner: Finds no code
res.format: Cannot tell the level
res.words: Too much spoiled
say.zero: By chance no covered square changed colour, so no codeword is spoiled.
say.ok: Codewords spoiled: {n}. No group is over its limit of {t}, so <em>the text can be worked out letter for letter</em>. That does not promise a phone will scan it: the phone must first find the code in the picture.
say.corner: Corner squares lost: {m}. Only this many codewords are spoiled: {n}. But this page's reader does not even know there is a code here, and most phones will not either.
say.format: Both copies of the format squares are too badly damaged. Without the level and the pattern, nothing else can be read.
say.words: One group has {w} spoiled codewords and its limit is {t}. The machine can tell the text is wrong but cannot work it out, so it shows nothing.
:::

I had the page add ink specks one at a time, 300 runs for each level. Level M typically lasted until about speck number {=ch7.mspeck}, with only {=ch7.mspecka}% of the area dirty. Yet one well-placed square of white paper could hide {=ch7.mpatcha}%. For level H the figures are {=ch7.hspecka}% and {=ch7.hpatcha}%. **For the same code at the same level, the damage it can take differs about threefold.** That is why no single percentage answers the question.

Not every covered square is spoiled. Ink on a black square leaves it black, and white paper on a white square leaves it white. In a typical patch, only about half the squares really change.

A real phone is fussier than this page. I drew 1,440 codes with random damage and gave them to two readers written by others: the one built into Apple's system and an open-source one. Where the page says "too much spoiled", neither read a single code, which agrees with the calculation. But of the 1,018 that the page could read, 86 were read by neither, perhaps because dirt on the fixed parts made the code hard to find. Of the 272 where the page finds no code, 13 were read after all. So "Text recoverable" does not mean that your phone will scan it. If people rely on a code, replace it when it gets damaged. {.take}

## Why do QR codes always look so random? {#ch8}

::: strings
toc: The pattern laid on top
:::

Big blank areas and false corner squares confuse a machine. So once the message is written, a regular pattern is laid over it to break them up. {.law}

On a page with one long blank stretch, it is hard to say how many lines are missing. A machine counting squares has the same trouble with a large area of one colour. Worse, the message might by chance contain 1:1:3:1:1 and look like another corner square.

The cure is to **swap colours**. The standard has eight fixed patterns. Where the pattern is black, a square changes colour; where it is white, the square stays. To read the code, the machine swaps the same squares again. Swapping twice changes nothing, so the pattern takes no room and loses no information. Its number is written in the format squares.

::: diagram dg-mask keys=dg.mask
cap: Figure 8: Before, the pattern, and after. The message is twenty zeros and the pattern is number 0. All drawn by the page's code. Only message and spare squares are swapped, never the fixed parts.
aria: Three small pictures side by side: one with large blank areas and stripes, one a checkerboard pattern, and one evenly mixed.
a: Before
b: Pattern
c: After
:::

Which pattern is used? Try all eight, give penalty points by four rules, and take the one with **the fewest**.

- **Long runs:** 3 points for five squares of one colour in a row or column, plus 1 for each further square. {#r1}
- **Blocks:** 3 points for every 2 × 2 block of one colour. {#r2}
- **False corner squares:** 40 points each time 1:1:3:1:1 appears with 4 white squares at one end. {#r3}
- **Imbalance:** 10 points for every 5 percentage points that the share of black is away from half. {#r4}

::: lab ch8-model
model.title: Eight patterns: which has the fewest points?
model.how: Switch patterns and see where the points come from. Then change the message: the best pattern changes too.
ctl.t: Message
opt.words: Plain words
opt.zero: Twenty zeros
opt.a: Sixteen As
ctl.m: Pattern
opt.none: None
ctl.h: Show
opt.run: Long runs
opt.box: Blocks
opt.find: False corners
cv.aria: On the left, the QR code with the chosen pattern, with penalised squares in red. On the right, bars of penalty points for no pattern and for the eight patterns, the lowest in green
cv.none: none
cv.pts: Penalty points
read.run: Long runs
read.box: Blocks
read.find: False corners
read.bal: Imbalance
read.tot: Total
say.best: Pattern {m} has {p} points, the fewest of the eight, so the standard picks it.
say.more: Pattern {m} has {p} points; the lowest is pattern {b} with {q}. <em>A code with more points still scans</em>, it is only a little harder for the machine.
say.less: With no pattern there are {p} points, more than the best pattern, number {b}, with {q}. The duller the message, the bigger the gap.
say.even: With no pattern there are {p} points, no more than pattern {b} with {q}. This message happened to be mixed enough already. The standard does not check for that and always lays one on.
:::

The three real corner squares match the third rule too, which adds 720 points to every code. All eight patterns get the same 720, so it changes nothing, and the model leaves it out.

The standard's own example writes 01234567 as a version 1 code at level M and ends up with pattern 2. This page's program also picks pattern 2, and all 26 codewords and 15 format squares match.

Programs read the third rule in slightly different ways, so two of them may choose different patterns for the same text and draw codes that look different. Both are correct and both scan. {.take}

## Why does a QR code with a logo in the middle still work? {#ch9}

::: strings
toc: Why a logo works
:::

A logo is not a special feature. It is dirt put there on purpose, paid for with spare codewords. {.law}

A coffee shop's code often has a cup in the middle. The designer did not leave a gap for it. The cup simply covers part of the code, and the spares work out what is underneath.

The page can compute how big it may be. Take a version 3 code, put a white square exactly in the middle, and make it 2 squares wider each time until the code can no longer be read:

- Level L: {=ch9.L} × {=ch9.L} squares, {=ch9.La}% of the area. {#l1}
- Level M: {=ch9.M} × {=ch9.M}, {=ch9.Ma}%. {#l2}
- Level Q: {=ch9.Q} × {=ch9.Q}, {=ch9.Qa}%. {#l3}
- Level H: {=ch9.H} × {=ch9.H}, {=ch9.Ha}%. {#l4}

::: diagram dg-logo keys=dg.logo
cap: Figure 9: The largest square that can cover the middle at each level, version 3. All four codes still read, in two outside readers as well; one size larger and none of them does. Computed by the page for white paper, which is shown in gold here. Drawn to scale.
aria: Four QR codes, each with a gold square in the middle. The square grows from level L to level H.
L: L: {=ch9.La}% covered
M: M: {=ch9.Ma}% covered
Q: Q: {=ch9.Qa}% covered
H: H: {=ch9.Ha}% covered
:::

Even the top level manages {=ch9.Ha}%, a long way from "30%". You can check this in [[#ch7|the previous model]] by putting the white paper in the middle.

The price of a logo is that **the safety margin is gone**. A code covered up to its limit looks fine on a screen, and then one smudge on the printed copy pushes it over. So keep a logo small and central, choose a high level, never touch the corner squares or the white border, and try the result on several phones before printing. Denso Wave gives the same warning: a picture on top of a code uses up its error correction.

Some decorated codes cover nothing. They choose a special string of filler after the message so that the squares themselves form a picture. That uses no spares but needs special software. {.take}

## What is next for QR codes? {#ch10}

::: strings
toc: Payment codes and new shapes (2026)
:::

The shape is still changing, and more codes are made to be used once. The code itself has not become cleverer. The server behind it has. {.law}

**They are coming to the checkout.** GS1, the body that runs product barcodes, has set a goal: by the end of 2027, checkouts everywhere should read two-dimensional codes as well as today's barcodes. Its guideline of December 2026 also says that the old barcodes **will not go away** and that both will be used side by side. Besides the product number, the new codes can carry a batch number and an expiry date.

**They are getting thinner.** In May 2022 Denso Wave announced a rectangular code, rMQR, and the international standard came out the same month. The smallest is 7 × 43 squares, made for long, narrow spaces. It has one and a half corner squares instead of three. Your phone may not recognise it yet.

**Payment codes come in two kinds.** The one taped to a market stall is **static**: the same for everyone, every day. The other kind is **dynamic**: it is given an expiry time and a number of uses, and is void afterwards, so a photo of it is of little use. China's central bank issued trial rules for barcode payments that took effect on 1 April 2018. When a customer pays with a static code, they cap the total at 500 yuan a day for one bank account, or for all the customer's payment accounts together. They also say that when a shop scans the payment code on your phone, that code should be dynamic. A further notice, in force since 1 March 2022, added more. A personal static code may not be used to collect money from people who are not there in person, except for payees on an approved list, and payment firms should give individuals who are clearly running a business a merchant code. I have not found out whether the 500-yuan cap was changed later.

::: diagram dg-once keys=dg.once
cap: Figure 10: Three customers in a row. A static code is the same each time; a dynamic code is new each time, and the old one is void. Schematic: these codes hold only the words SAME CODE and ONE TIME 1, 2 and 3.
aria: Two rows of three QR codes. In the top row all three are identical. In the bottom row all three are different.
a: Static: the same every time
b: Dynamic: new every time
:::

**Trust is the unsolved part.** Nothing in the rules of the QR code says who made it. Error correction makes sure you read what was printed. It cannot make sure that what was printed is honest. Some special codes carry a digital signature that a checking app can verify, such as the EU's COVID certificates, used from July 2021 to June 2023. For everyday scanning there is no method that everyone uses. {#trust}

This chapter is as of December 2026. GS1's statement is a goal, not something already achieved. {.take}

## Are QR codes safe? What to check before you scan {#ch11}

::: strings
toc: What to check before scanning
:::

The code is only a piece of text. The danger comes after it: the page it takes you to, and what that page asks you to do. {.law}

You can read a road sign, but not a QR code. Scammers rely on exactly that. The eye cannot tell two codes apart, so a bad one can be stuck over a good one, or posted to your home.

Agencies in different countries say much the same thing:

- **UK National Cyber Security Centre, February 2024:** codes on tables in pubs and restaurants are probably safe. Open places such as stations and car parks are riskier, and a code in an email calls for caution. It adds that this fraud is small compared with other kinds of online fraud. {#a1}
- **FBI, July 2025, and US Federal Trade Commission, August 2026:** a parcel arrives that you never ordered, with a code that promises to tell you who sent it or to start a return. Do not scan it. {#a2}
- **China's Ministry of Public Security, criminal investigation bureau, December 2025** (read as reprinted by the People's Daily app)**:** four codes to leave alone: "free gifts", "scan for cash back" on delivery slips, personality and fortune tests, and "study groups" that are not official. {#a3}

**First, look at the code.** Is it a sticker added later? Is the edge of another code showing underneath? Is it the one you came looking for?

**Second, look at the address.** Phones usually show the address before opening it, so do not rush. Take the part after `https://` up to the first slash and read it **from right to left**. The last two parts usually name the real owner. Anything can be written to the left of them, and it proves nothing.

::: diagram dg-address keys=dg.address
cap: Figure 11: Two similar addresses. Only the boxed part says whose site it is. These names are reserved for examples and tests. In some countries the owner is in the last three parts, as in .co.uk and .com.cn.
aria: The upper address is parking.example.com/pay with example.com boxed. The lower address is example.com.pay.test/now with pay.test boxed.
a: Really belongs to example.com
b: Nothing to do with example.com
:::

**Third, look at what it wants.** A menu does not need your card number. Tracking a parcel does not need a login code. If it wants you to install an app, search for the app in your phone's own store instead. If you are paying, check the payee's name first. If in doubt, close it, and open the official app or call a number you already know.

Your phone's own camera is enough, and you do not need a separate scanner app; the FBI and the UK centre both say so. [[how-web-login-works#ch8|Passkeys]] help in another way: if the address is wrong, they refuse to sign in, and nothing depends on your eyes.

**If it has already happened:** if you typed a password, change it on the real site at once. If you gave card details or sent money, call your bank at once. Then report it to the police. {#done}

These are common cases and public advice, and scams change. Checking the address stops many of them but not all: the right owner's name does not make the owner trustworthy. {.take}

## Optional: the algebra of Reed–Solomon codes {#ch12}

::: strings
toc: Optional: the algebra
:::

Treat the codewords as the coefficients of a polynomial that is made to equal 0 at several agreed points. When it is read and is not 0 there, the leftovers give away where the mistakes are and how big. {.law}

You can skip this chapter, and everything before it still holds.

The two spare numbers in Chapter 5 really check two equations: the sum matches, and the sum of place times value matches. A Reed–Solomon code extends this to n equations. Instead of place numbers it uses powers of α, a chosen number whose powers from 1 to 254 are all different.

**The arithmetic is different.** Every number has eight bits. To add, compare bit by bit: 0 if they are equal, 1 if not. Adding and subtracting are therefore the same. To multiply, multiply as polynomials and take the remainder after dividing by x⁸ + x⁴ + x³ + x² + 1. The result always has eight bits again, and division works too. Such a set of numbers, 256 of them here, is called a [[a-secret-in-public#mod|finite field]].

**Writing.** Use the message codewords as the coefficients of a polynomial, and add n zeros at the end to make room for the spares. Divide by an agreed polynomial that equals 0 at the n points α⁰, α¹ … αⁿ⁻¹. Put the remainder in those n places. It cancels exactly what was left over, so the whole polynomial is now 0 at those n points as well.

::: diagram dg-solve keys=dg.solve
cap: Figure 12: The example in the standard's annex: 01234567, version 1, level M. Each box is a codeword in hexadecimal. The page computed the spares, and they match the standard's.
aria: Sixteen blue boxes with message codewords above, ten gold boxes with spare codewords below, each a two-digit hexadecimal number.
d: 16 message codewords
e: 10 spare codewords
z: At all 10 agreed points the result is 0
:::

**Reading.** Put the received codewords into the polynomial and work out its value at the n points. If all are 0, there is no mistake. If the codeword p places from the end (the last one counts as 0) is off by e, the n values are e, e·αᵖ, e·α²ᵖ and so on. Divide the second by the first and you get αᵖ, which gives the place. The first value is e itself. It is the same step as 8 ÷ 2 = 4 in Chapter 5.

With several mistakes, the n values are several such series added together. For t mistakes there are t places and t sizes to find, 2t unknowns, so at least 2t equations are needed. **That is where "two spares per mistake" comes from.** This page finds the places with the Berlekamp–Massey algorithm, solves a set of equations for the sizes, and then puts the result back in to check. If it does not fit, the page says that it cannot read the code.

[[how-much-a-wire-can-carry#ch8|Another essay]] starts from evaluating a polynomial at many points. It looks different from the form used here but repairs just as many mistakes, and it has a model to play with. {.take}

::: footer
**Sources.** Rules: ISO/IEC 18004:2006 in full (the 2006 edition in a public archive; the current one is the fourth edition of August 2024, which I have not read), including the error correction tables, the penalty rules and the example in Annex I; Nayuki's step-by-step guide. History and rights: Denso Wave's history, FAQ and patent pages (read December 2026); US patent 5,726,435; IEEE Spectrum (2020) for the Go story; the European Patent Office page on the 2014 European Inventor Award; History.com on the first scan in 1974. New codes: Denso Wave's rMQR page; GS1's 2D Barcodes at Retail Point-of-Sale Implementation Guideline 1.2 (December 2026), of which I read only the first part; the European Commission's page on the Digital COVID Certificate for the dates, and a search extract of its questions and answers for the signature. Payments: the People's Bank of China's trial rules for barcode payments, in the State Council Gazette, 2018, and its notice No. 259 of 2021 on payment terminals and related business. Safety: UK National Cyber Security Centre (8 February 2024); US Federal Trade Commission (6 December 2023 and 20 August 2026); FBI Internet Crime Complaint Center (18 January 2022 and 31 July 2025); criminal investigation bureau of China's Ministry of Public Security (15 December 2025, reprinted by the People's Daily app).

**Models.** The code that writes and reads QR codes was written for this page and uses no ready-made library. Its formulas for the places of the small squares and for two sets of check bits take the same form as in Nayuki's open-source code (MIT licence). Apple's Vision read all 1,280 test codes correctly (40 sizes × 4 levels × 8 patterns; digits, capitals, and mixed Chinese and English). The open-source jsQR read 1,272; the other 8 are all version 23 at level L. For that version jsQR has one row of small squares at 74 where the standard says 78, and with that corrected it reads all 8. For the review another 1,280 codes were drawn; they match those of the open-source node-qrcode square for square, and ZXing read every one. Vision was given 151 of them and missed one. The 26 codewords, the format squares and the choice of pattern in the standard's Annex I also match. The picture of the finished code is blank in the archived copy, so I could not compare that. The dirt in Chapter 7 and the photos in Chapter 3 are ideal cases computed by the page. "QR Code" is a trademark of DENSO WAVE, which has no connection with this page.

Written by Claude Code (claude-opus-5-6) and checked against the sources above while writing.
:::
