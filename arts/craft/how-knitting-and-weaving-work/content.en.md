---
lang: en
title: Knitting vs Weaving: Why T-Shirts Stretch and Jeans Don't
desc: Woven threads run almost straight, so there is little to give. A knit is made of loops, and pulling only changes their shape. Five labs to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.deg: {v}°
u.n: {v} N
u.cross: {v}
yes: yes
no: no
:::

# Knitting vs Weaving: Why T-Shirts Stretch and Jeans Don't {#hero}

::: strings
kicker: Arts · Craft · A hands-on essay
:::

A T-shirt and a pair of jeans can be spun from the same cotton. Pull on both.<br>Only one of them follows your hands. {.sub}

**Weaving crosses two sets of nearly straight threads. Knitting bends yarn into loops and pulls each loop through another.** Pull a woven cloth along its threads and they soon have no slack left, so you are pulling on the fibre itself. Pull a knit and the loops simply change shape: wider and flatter, or taller and thinner. The yarn hardly gets longer at all. {.lead}

You need no maths and no knitting experience. Each lab says which numbers were measured and which are this page's own model. The essay was written by an AI. I opened the sources it uses, and the text says where I read only an abstract or took something second-hand. {.note}

## What do a T-shirt and jeans look like up close? {#ch1}

::: strings
toc: A T-shirt and jeans up close
:::

Jeans are a grid. A T-shirt is rows of loops, each hanging in the one below. {.law}

Look at both with a phone camera zoomed right in. On the jeans you will see slanting ribs, made by blue threads that keep passing over pale ones. On the T-shirt you will see columns of tiny V shapes.

::: diagram dg-two keys=dg.two
cap: Figure 1. The two structures enlarged. In the jeans, blue threads run up the leg and pale ones run across. In the jersey, the two colours only mark alternate rows; a real T-shirt is one colour. Drawn for this page, with the threads thinner and further apart than in real cloth.
aria: Two close-ups. Above, a grid of upright blue threads and level pale threads in which every pale thread shows once in four crossings, one step further along in each row. Below, four rows of loops, each row drawn through the row beneath
a: Jeans: woven (denim)
b: T-shirt: knitted (jersey)
:::

In a woven cloth, the lengthwise threads are the **warp** and the crosswise ones are the **weft**. Each keeps to its own direction and crosses the other set at right angles. In a T-shirt, the yarn wanders: up, around, down, and on to the next loop.

How different are they when pulled? A 2025 study pulled three woven cotton and cotton-blend cloths until they gave way. At the greatest force they were only 7 to 19% longer. Another team knitted cotton yarn on a machine and pulled gently. The curve they fitted gives {=ch6.x}% sideways at 0.1 newton per millimetre of width. By my conversion, that is like hanging half a kilogram on a strip 5 cm wide. The two tests differ in yarn and method, so don't divide one by the other. The knit, though, was nowhere near breaking.

Jeans that do stretch usually contain elastane, a rubbery fibre. That is stretch from the material. This page is mostly about stretch from the structure. {.take}

## How does a loom work, step by step? {#ch2}

::: strings
toc: How a loom works, step by step
:::

A loom's trick is to lift many threads at once, so the weft can cross in one go. {.law}

You could weave with a needle, going over one thread and under the next. Darning a sock works like that. For a shirt it would take for ever.

::: diagram dg-loom keys=dg.loom
cap: Figure 2. A loom from the side. One frame lifts half of the warp threads and the other lowers the rest. The weft goes through the gap between them. The reed then pushes it up against the finished cloth.
aria: Side view of a loom. Warp threads run from a roller on the left, split into an upper and a lower group at two frames, and meet again at the finished cloth, which is wound on a roller on the right
warp: warp
cloth: cloth
up: this frame up
down: this frame down
weft: weft
reed: reed
:::

1. **Stretch the warp.** Hundreds of threads are held tight, side by side. {#s1}
2. **Open a gap.** Each warp thread passes through an eye, and the eyes hang on frames called **shafts**. When a shaft goes up, all its threads go with it. The gap is called the **shed**. {#s2}
3. **Pass the weft.** A shuttle carries it through the shed from side to side. {#s3}
4. **Beat it in.** A comb-like **reed** presses the new weft against the cloth. {#s4}
5. **Change over.** Other shafts go up, and the weft comes back. {#s5}

Which threads share a shaft, and in what order the shafts rise, decides the pattern. That is all the loom needs to know. {.take}

## What is the difference between plain weave, denim and satin? {#ch3}

::: strings
toc: Plain weave, denim and satin
:::

It is a matter of how often the threads change sides. Fewer crossings make a cloth smoother and softer, and easier to snag. {.law}

::: diagram dg-weaves keys=dg.weaves
cap: Figure 3. Three basic weaves, each with five wefts. Blue is warp, pale is weft. The program that draws them is checked crossing by crossing against patterns typed in by hand.
aria: Three woven grids one above the other. Plain weave is a chessboard. In the twill the pale crossings step one place sideways in each row and form a diagonal. In the satin they jump two places and never touch
plain: Plain weave
plain2: over 1, under 1: bedsheets, shirts
twill: 3/1 twill
twill2: over 3, under 1, step 1: denim
satin: Five-thread satin
satin2: over 4, under 1, step 2: glossy cloth
:::

- **Plain weave** changes sides at every crossing. It is firm and looks the same from both sides. {#w1}
- **Twill** moves the pattern one thread along in each row, and a diagonal appears. Denim is usually a 3/1 twill with dyed warp and undyed weft. Turn up the leg of your jeans: the inside is paler, because that side shows mostly weft. {#w2}
- **Satin** scatters the crossings so that they never sit side by side. Long stretches of thread, called **floats**, lie on the surface. They reflect light evenly, so the cloth shines. They also catch on rough nails. {#w3}

Satin describes how the threads cross. Silk is a fibre. There is polyester satin and there is matt silk.

A weave repeats in two directions, like a tiled floor. You need to know only [[symmetry-rotation#step3|one small piece]] to draw all of it. Drawn flat, every such pattern has one of just [[which-shapes-tile-a-floor#ch5|17 kinds of symmetry]].

::: lab ch3-model
model.title: Draw your own weave
model.how: Go along one row: choose how many warp threads lie on top, then how many lie under the weft. The step says how far this pattern moves along in the next row. Start with the three buttons, then try step 0.
model.limit: How this works: the grid follows one rule, "on top, underneath, step", applied row by row. "Holds together" is tested by looking for a group of threads that lies on top of all the others everywhere. The drawing shows no yarn thickness, tightness or friction.
k.plain: plain weave
k.twill: twill
k.denim: denim (3/1 twill)
k.satin: satin
k.loose: not a cloth
k.other: another weave
never: never crosses
ctl.o: Warps on top, in a row
ctl.u: Then warps underneath
ctl.s: Step to the next row
cv.aria: A woven grid of ten warp and eight weft threads drawn from the settings. Below it, marks show which shaft each warp thread hangs on
cv.frames: Which shaft carries each warp thread
read.k: Kind of weave
read.f: Longest float, in crossings
read.h: Shafts needed
read.t: Holds together
say.plain: Every thread changes sides at every crossing. That is the most crossings you can have, and <em>{h} shafts</em> are enough.
say.twill: The pattern moves one thread along per row, so a <em>diagonal</em> appears. The longest float is {f} crossings and the loom needs {h} shafts.
say.satin: Binding points are scattered and never touch. The longest float is <em>{f} crossings</em>, so the surface is smooth and glossy. The loom needs {h} shafts.
say.loose: Some threads lie on top of all the others and are never caught. You could <em>lift them off</em>. A pattern on paper is not always a cloth.
say.other: This holds together, but it is neither a plain weave nor a regular twill or satin. The longest float is <em>{f} crossings</em>, and the loom needs {h} shafts.
:::

Try to make a satin on four threads, 3 on top and 1 underneath: with every step it is a twill or it falls apart. The smallest regular satin needs five. An encyclopedia article of 1911 already gives that rule. {.take}

## Why does woven cloth stretch diagonally? {#ch4}

::: strings
toc: Why cloth stretches diagonally
:::

Pulled on the diagonal, the threads don't get longer. They turn, like the bars of a garden trellis. {.law}

Take a cotton handkerchief with no elastane. Pull it along one edge and it hardly gives. Pull two opposite corners and it grows long and narrow. Dressmakers call this direction the **bias**, and use it when a skirt should cling or a strip of tape should follow a curve.

::: lab ch4-model
model.title: Pull a cloth in any direction
model.how: First set the direction of the pull, then let the threads turn. The dashed box is the cloth before you pulled.
model.limit: This is a model. The threads can't stretch and turn freely where they cross. How far they turn is your setting, not a prediction. In real cloth, friction resists and the threads jam against each other well before they lie side by side.
ctl.q: Pull, measured from the warp
ctl.a: How far the threads have turned
cv.aria: A strip of cloth made of two sets of lines. As the threads turn, the strip grows longer in the direction of the pull and narrower across it; a dashed box shows its first shape
cv.before: dashed: before
read.l: Length
read.w: Width
read.t: Angle between threads
read.n: Threads got longer by
say.rest: Nothing has turned yet. The two sets cross at <em>90°</em>.
say.straight: You are pulling along the warp. Turning the weft <em>gains no length</em>; it only squeezes the cloth {w}% narrower. To get longer, the warp itself would have to stretch.
say.bias: The cloth is <em>{l}% longer</em> and {w}% narrower, and not one thread has stretched.
say.between: At {q}° the cloth is <em>{l}% longer</em> and {w}% narrower. The closer to 45°, the more the same turn gives.
:::

At 45°, the limit is √2: {=ch4.max}% longer. The threads would then lie side by side and the cloth would have no width, so no real cloth gets there. When the angle has closed from 90° to 60°, it is already {=ch4.halfl}% longer and {=ch4.half}% narrower.

A 2015 paper cut strips on the bias and pulled them until they failed. Polyester-cotton cloth reached 25 to 33% and wool 27 to 35%. In those strips, no thread was held at both ends; only friction between the threads carried the load.

Pulled straight, a woven cloth still gives a little. Its threads ride up and down over each other, and that waviness, called **crimp**, is pulled flat first. A review from 2026 puts this stage at strains up to about a tenth. After that, you are stretching the yarn. {.take}

## How does one thread become a sweater? {#ch5}

::: strings
toc: How one thread becomes a sweater
:::

Knitting needs one trick: pull a new loop through an old one. Then repeat it thousands of times. {.law}

A row of loops waits on the needle. You put the second needle into a loop, catch the yarn and draw a new loop through. The old one drops off, held by the new one. At the end of the row you turn round and go back. One thread can make the whole piece.

::: diagram dg-faces keys=dg.faces
cap: Figure 4. The same fabric from both sides. On the knit side the legs of each loop lie on top and form a V. On the purl side the round tops and feet are in front. The two colours only mark alternate rows. At every crossing, a test program reads which thread is on top.
aria: Two drawings of three rows of loops. In the upper one the legs of each loop lie over the top of the loop below, making columns of V shapes. In the lower one the curved tops and feet lie in front, making rows of small arcs
a: Knit side: columns of V
b: Purl side: rows of bumps
:::

There is really only one stitch. Drawn through from back to front, it is a **knit stitch**. Drawn through from front to back, it is a **purl stitch**. A knit stitch seen from behind is a purl stitch.

Mix the two and you get different fabrics. All knit on one face is **stockinette**, also called jersey. Alternate rows give **garter stitch**. Alternate columns give **rib**, the stuff of cuffs.

::: diagram dg-rib keys=dg.rib
cap: Figure 5. One-by-one rib. Knit columns come forward and purl columns sink back, so the relaxed fabric folds like an accordion. The two lines below show its edge as seen from above.
aria: Five columns of loops, knit and purl by turns. Below them a wavy line shows the relaxed fabric from above, and a longer, flatter line shows it pulled
k: knit
p: purl
top: Seen from above, relaxed
pull: Pulled sideways: the folds open first
:::

**Is crochet knitting?** It is a cousin. Crochet also draws loops through loops, but with a hook, and normally finishes each stitch before the next, so only one loop is open. An older cousin, **nålbinding**, is closer to sewing: a needle takes the whole end of the yarn through each loop. {#crochet}

T-shirts come from machines that do the same as two needles, with a hooked needle for every loop and all of them working in turn. {.take}

## Why does a knit stretch and spring back? {#ch6}

::: strings
toc: Why a knit stretches and springs back
:::

Pulling a loop bends it into another shape, which is easy. Only when it has no bend left to give does the yarn itself have to stretch. {.law}

French physicists studied this in 2018. They start from a scarf: a pull that easily doubles its length would stretch the bare yarn by only a few per cent. Then they pulled a knit made of nylon thread, and could describe its shape and its force by treating the thread as something that bends but never gets longer. A bent thread pushes back, and that is the spring.

::: lab ch6-model
model.title: Pull a knit with a fixed amount of yarn
model.how: Choose a direction and pull harder. Watch the loops, and watch the curve turn upwards. The yarn in each loop stays 100 long.
model.limit: Measured: the curves are laws that Singal and colleagues (2024) fitted to their cotton swatches, 31 by 31 stitches. They give force per millimetre of width, and their plot goes up to about 0.2 N/mm. I converted that to a strip 5 cm wide, which makes 10 N, and the lab stops there. My own: the resting proportions of the drawn loop, and the wavy curve used to draw it. Its size follows the measured stretch, and its swing is worked out so that the length of yarn never changes. This is thick yarn, not a T-shirt.
ctl.d: Pull
ctl.f: Force on a strip 5 cm wide
d.x: sideways
d.y: lengthways
cv.aria: Five by five stockinette loops. Pulled sideways they become wide and flat, pulled lengthways tall and narrow
cv.x: stretch (%)
cv.y: force (N)
ch.aria: Force against stretch for four stitch patterns, all measured on cotton. Every curve starts gently and turns upwards. Sideways, rib stretches much further than the others
p.stockinette: stockinette
p.garter: garter
p.seed: seed stitch
p.rib: rib
read.e: Stockinette grows by
read.s: And across the pull
read.l: Yarn in one loop
read.r: Rib grows by
say.rest: No pull. The loops sit where the bent yarn is at rest.
say.soft: The fabric is <em>{e}% longer</em> and {s}% narrower. The loops are only changing shape, and stretching it a little more takes {k} times the force it took at the start.
say.stiff: The fabric is <em>{e}% longer</em>. Another small pull now needs <em>{k} times</em> the force it needed at the start, because the loops are running out of bend.
:::

Stockinette gives much more sideways than lengthways. On the fitted curves, a pull of 5 N on a 5 cm strip gives {=ch6.x}% sideways and {=ch6.y}% lengthways. Put a T-shirt over your head and you use the soft direction. The curve of a metal goes the other way: steep at first, then flatter once it [[materials-science#step1|yields]].

::: diagram dg-four keys=dg.four
cap: Figure 6. The same cotton yarn in four stitch patterns, each pulled with 5 N on a strip 5 cm wide. Worked out from the laws Singal and colleagues fitted to their measurements.
aria: Bars for four stitch patterns. Rib stretches furthest along the rows, garter stitch furthest along the columns, and stockinette is stiffest along the columns
stockinette: Stockinette (jersey)
garter: Garter stitch
seed: Seed stitch
rib: Rib
x: sideways, along the rows
y: lengthways, along the columns
:::

The yarn is the same and so is the number of stitches. Only the order of knit and purl differs. Rib reaches {=ch6.rx}% sideways, which is why cuffs and collars use it. Garter stitch reaches {=ch6.gy}% lengthways.

**So why do old sweaters go baggy?** Loops touch, and touching yarns rub. In the 2018 experiment, the fabric gave back only about half of the work put into it. A 2024 study shows that friction lets a knit come to rest in many shapes, not just one. That a worn elbow has settled into one of the longer ones is my own conclusion from this.

**What does elastane add?** It is a synthetic, rubbery fibre added to the fabric. It makes a fabric snap back harder and lets even woven cloth stretch. Check the label: "2% elastane" means part of the stretch is material, not loops. {.take}

## Why do tights get a run or ladder? {#ch7}

::: strings
toc: Why tights get a run
:::

Every loop is held only by its neighbour. Lose one, and the next has nothing to hold on to. {.law}

::: lab ch7-model
model.title: Lose a stitch
model.how: One or two loops of yarn are missing. Step through what lets go next. Then switch to a woven cloth with the same damage.
model.limit: The computer follows one rule: a loop is free once the yarn holding it is gone. It knows nothing of force, friction or time. In real fabric a run also needs tension, so it may stop anywhere. The first-knitted row is drawn at the bottom.
ctl.k: Fabric
ctl.w: Damage
ctl.n: Steps after the damage
k.knit: knitted
k.woven: woven
w.1: one loop
w.2: two loops
cv.aria: Seven rows of loops with a hole in the middle row. Loops that have let go are drawn as straight rungs. In the woven version one thread has a gap and nothing else changes
read.h: Loop tops set free
read.a: Low arcs set free
read.t: All let go
say.cut: The yarn is gone here, but nothing has moved yet. Look at the loop <em>below</em> the hole: nothing holds its top now.
say.one: The run goes <em>down one column</em>. Loops opened so far: {h}. Each has become a straight rung, and together they look like a ladder.
say.both: With two loops gone, the arc above them has lost its hold too. The run goes <em>both ways</em>. Let go so far: {h} below, {a} above.
say.woven: Nothing falls. Each thread is held by friction at <em>every crossing</em>, not by one neighbour. The cloth has a hole and keeps it.
:::

"Down" here means towards the row that was knitted first, whichever way up you wear the fabric. That is why the usual ladder needs only one broken loop, and why a sweater is unravelled from the end that was knitted last. The other way, only the arcs between two columns can slip out, and the hole must be wider first.

Physicists published a preprint on this in April 2026, using a model knit of fine [[what-plastic-is#ch2|nylon]]. They found a threshold. Below a certain tension, a damaged stitch hardly spreads. Above it, the run races along the column. Each opened loop hands back some yarn, so the fabric slackens, and when tension falls to the threshold the run stops. At high tension, they saw a second run start in the opposite direction.

That explains the advice to take the tension off. It also explains why tights suffer more than sweaters: they are worn stretched. The authors say that a thick, crowded, sweater-like knit still has to be tested.

There are knits that hardly ladder. In **warp knitting**, each of many yarns zigzags along the length of the cloth, so a break can't race down one column in the same way. Ordinary jersey is **weft-knitted**: its yarn runs across, row by row. {.take}

## Why do the edges of a T-shirt curl? {#ch8}

::: strings
toc: Why T-shirt edges curl
:::

In jersey the front and the back are built differently, and all the bent yarn is trying to straighten. The fabric rolls up to let it. {.law}

Cut the hem off an old T-shirt and the raw edge curls. It always rolls the same way.

::: diagram dg-curl keys=dg.curl
cap: Figure 7. Which way stockinette rolls. The direction is as reported in experiments; the size of the rolls is a sketch.
aria: Two side views of a piece of jersey. In the first, the left and right edges roll towards the back. In the second, the top and bottom edges roll towards the front
a: Left and right edges
b: Top and bottom edges
back: back
front: front (knit side)
:::

On the front lie the legs of the loops, and they run up and down. On the back lie the arcs, and they run across. Each piece of yarn is bent and wants to be straighter. Because the two faces pull in different directions, a flat sheet is not their resting shape. The sides roll to the back, and top and bottom roll to the front.

Both can't roll up fully at once. A 2024 study knitted pieces of many shapes. The narrow ones rolled only at the sides, wider ones rolled at all four edges, and very wide ones only at top and bottom.

Garter stitch and rib lie flat, because knit and purl take turns and the two faces cancel out. That is one reason sweaters start with a ribbed edge, and T-shirts have their hems turned and sewn. {.take}

## How did patterns become punched cards? {#ch9}

::: strings
toc: How patterns became punched cards
:::

A pattern is a long list of yes or no: lift this thread, or don't. For two thousand years people looked for better places to keep that list. {.law}

**In shafts.** In 2013, archaeologists in Chengdu opened a tomb of the second century BC at Laoguanshan. A woman of about fifty lay there with four model looms, about a sixth of full size, and painted wooden figures, probably of weavers. The authors of the study call them the earliest known evidence of pattern looms. Many shafts each hold one line of the pattern, and a hook lifts them in turn. No cloth was left on them.

**In cords.** On a drawloom, every warp thread or small group can be lifted by itself. A second person sits above and pulls bundles of cords. In China it is known from the early Tang dynasty. The Laoguanshan authors believe it grew out of looms like theirs; that is their view, not a proven line. Song Yingxing described it in 1637: a painter draws the pattern on paper, and the most skilful craftsman measures it to a hair's breadth and ties it into silk threads. Even the weaver does not know what will appear, he writes, until the shuttle has passed and the flowers show.

**In paper.** In 1725 Basile Bouchon let a punched paper band choose the cords, in place of loops of string. In 1728 Jean-Baptiste Falcon used a chain of cards, but his machine still needed a helper. In 1745 Jacques Vaucanson joined Bouchon's band to Falcon's mechanism and put it on top of the loom. Joseph-Marie Jacquard, from about 1801 to 1804, brought Falcon's cards to that place, so that one weaver could work it all with treadles. The *Encyclopædia Britannica* of 1911 says it plainly: the machine was not the work of one man.

::: diagram dg-hook keys=dg.hook
cap: Figure 8. How a card decides. One needle and one hook out of a hundred or more, much simplified.
aria: Two side views. With a hole in the card, the needle passes through, the hook stays upright and a rising bar catches it. Without a hole, the card pushes the needle, the hook tilts away and the bar misses it
a: Hole: the thread goes up
b: No hole: the thread stays down
card: card
needle: needle
hook: hook
lift: bar rises
miss: hook pushed aside
:::

::: lab ch9-model
model.title: Punch your own cards
model.how: Choose a card, then tap its eight places. A hole lifts a thread. The cloth on the right repeats your eight cards.
model.limit: Eight hooks and eight cards, with one card for each weft. Real machines had from a hundred to over a thousand hooks, and a long chain of cards. The small boat was drawn for this page and belongs to no tradition.
ctl.r: Card
holes: The eight places on this card
hole: Place {v}
on: hole
off: no hole
reset: Back to the boat
clear: Plain weave
cv.aria: On the left a stack of eight cards with holes. On the right a woven cloth of sixteen by sixteen threads, where each hole appears as a blue warp thread on top. The chosen card and its two rows are marked
cv.cards: cards
cv.cloth: cloth
read.h: Holes in this card
read.f: Longest float, in crossings
read.t: Holds together
say.ok: Card {r} lifts <em>{n} of 8</em> threads. Longest float in the cloth, in crossings: {f}.
say.loose: Card {r} lifts {n} of 8 threads. But in this cloth some threads are <em>never caught</em> by the others, so it would come apart.
:::

One card with eight places can say {=ch9.n} different things: 2 for each place, multiplied eight times. This is the same counting as in [[switches-that-compute#ch3|binary]], and a woven picture is stored much like a [[how-everything-becomes-bits#ch6|picture made of pixels]].

**So was the Jacquard loom the first computer?** No. It reads a list and does what it says. It can't add, compare or choose what to do next. Charles Babbage planned to feed his Analytical Engine with cards of this kind, and in 1843 Ada Lovelace wrote that it "weaves algebraical patterns just as the Jacquard-loom weaves flowers and leaves". That engine was never finished. The step from a list to a [[switches-that-compute#ch9|stored program]] came much later. {.take}

## Who wove and knitted first, and who did the work? {#ch10}

::: strings
toc: Who was first, and who did the work
:::

Cloth rots, so "the oldest" always means the oldest that survived. Most of the people who made it left no name. {.law}

::: diagram dg-time keys=dg.time
cap: Figure 9. Some fixed points. Yellow is weaving, blue is knitting. The spaces between them are not to scale.
aria: A list of ten dates from cotton cloth in Peru about 6,000 years ago to Kente cloth joining the UNESCO list in 2024
t1: about 6,000 years ago
e1: Cotton cloth dyed with indigo, Peru
t2: 3482–3102 BC
e2: Tarkhan Dress, linen, Egypt
t3: 2nd century BC
e3: Model pattern looms, Chengdu
t4: AD 1100–1300
e4: Knitted sock, Egypt
t5: 1589
e5: William Lee's stocking frame
t6: 1637
e6: Song Yingxing describes the drawloom
t7: 1725–1745
e7: Bouchon, Falcon, Vaucanson
t8: 1804
e8: Jacquard's patent
t9: about 1830
e9: Enslaved people's cotton in Manchester
t10: 2024
e10: Ghana's Kente joins the UNESCO list
:::

**Weaving is very old and arose in many places.** Cotton cloths from Huaca Prieta in Peru are about 6,000 years old (abstract read). The Tarkhan Dress from Egypt has been radiocarbon dated to 3482–3102 BC and is the oldest known woven garment cut to shape. The method is explained in [[how-carbon-dating-works#ch1|how carbon dating works]].

**Knitting looks much younger, and nobody knows where it began.** The Victoria and Albert Museum in London says its origins are unclear. The museum's oldest piece made on two needles is a sock from Egypt, from about 1100 to 1300. Older Egyptian socks look knitted but were made by nålbinding. From China comes a surprising claim: knitted silk bands in a tomb at Mashan, from about the third century BC. I know this only from a local government article, so take it as a claim. {#origin}

**The first knitting machine is older than you might think.** In 1589 William Lee, of Calverton in England, built a frame with a hooked needle for each loop. Little about him is certain. The tale that he did it for a sweetheart who was always knitting is only a tradition, and so is most of what is told about Queen Elizabeth turning him down.

**The hands behind the cloth.** In the silk trade of 18th-century Lyon, the masters, journeymen and apprentices were men. About 30,000 women did some 60% of the work, says the historian Daryl Hafter. Among them were the girls who pulled the drawloom's cords, up to 15 hours a day, against weights of about 60 pounds. Women could not become masters.

At Ackworth School in England, girls knitted 339 stockings in 1821. Children in poorhouses and orphanages were taught to knit so that they could earn. Mill children come up in [[why-the-industrial-revolution-started-in-britain#ch9|the essay on the Industrial Revolution]].

**What did the Luddites want?** The movement began around Nottingham in 1811, and what they broke there were stocking frames, descendants of Lee's. They were not against machines as such; many worked them. A letter from Nottingham of February 1812 says the anger was mainly at hosiers who paid less than the usual price, and at extra-wide frames, while work and corn were both short. It was not always so tidy: a reward notice describes frames smashed in a workshop whose own workers swore that it paid in full. One grievance was the "cut-up", a cheap stocking cut out of a wide piece of knitting. Chapter 7 shows what a cut edge does to loops. The government answered with troops, hangings and transportation. {#luddites}

At Monticello in Virginia, a dozen enslaved women and girls wove coarse cloth for the people Thomas Jefferson held there. Girls began at about twelve. In 1815 he wrote that this work "only employs a few women, children & invalids who could do little in the farm". Those are the words of the man who held them; the museum page I read gives none of theirs. Around 1830, the spinning mills of Ancoats in Manchester relied on cotton grown by enslaved people. {#slavery}

**And crafts that are alive.** On the island of Taquile in Peru, both men and women make cloth: knitted caps and woven belts that carry a calendar. In Ghana, both Asante and Ewe weavers make Kente, in narrow strips whose patterns have names and meanings; families and master weavers pass it on. The Li people of Hainan have long passed spinning, dyeing, weaving and embroidery from mother to daughter. In 2009 UNESCO listed these skills as needing urgent safeguarding; in 2024, noting that they were being taught more widely again and that men had joined in, it moved them to its main list. In Nanjing, two people still work one Yunjin loom, one above the other. I have named these patterns and not drawn them: they belong to their makers, and are worth seeing in their own work. {.take}

## What are researchers still working out about fabric? {#ch11}

::: strings
toc: Still being worked out (December 2026)
:::

As of December 2026, a computer can predict how a known stitch pattern stretches. Going the other way, from the garment you want to the stitches, is still hard. {.law}

- **From wish to pattern.** A review of April 2026 calls it an open "grand challenge" to choose stitches that give a wanted shape and stretch. {#n1}
- **Machines still need experts.** A preprint of December 2026 looked at 158 programs for industrial knitting machines. Between one sample and the next, experts rewrote about half of the lines (median 147). In 55% of revisions they changed at least one stitch length. {#n2}
- **What is a knit's natural shape?** Because of friction, there isn't just one. Papers and preprints from 2024 to 2026 try to predict how a fabric remembers past pulls. {#n3}
- **When does a run stop?** The threshold in chapter 7 was measured on a loose model knit. The authors name dense, sweater-like fabric as a next step. {#n4}

### Odd ideas being tried {#h.odd .sub3}

- **Calculating with ladders.** A preprint of June 2026 describes knits whose runs open along planned paths, so that the fabric can add two binary digits. The unravelling is the calculation. {#n5}

### Not settled {#h.open .sub3}

- **Where knitting began**, and whether the Mashan bands were made as knitting is made today. {#n6}

These are mostly preprints, which other scientists had not yet reviewed when I read them. {.take}

## How can you tell woven from knitted when you buy clothes? {#ch12}

::: strings
toc: How to tell when you buy clothes
:::

Look for a grid or for V shapes. Then pull straight, and then on the diagonal. {.law}

::: html dg-table
ch12.tab.aria: Five checks, with what a woven cloth and a knit do in each
ch12.tab.h1: Check
ch12.tab.h2: Woven
ch12.tab.h3: Knitted
ch12.tab.r1: Zoom in with a phone
ch12.tab.a1: Two sets of threads crossing in a grid
ch12.tab.b1: Columns of V on the front, small arcs on the back
ch12.tab.r2: Pull gently across
ch12.tab.a2: Hardly gives, unless there is elastane
ch12.tab.b2: Grows and springs back
ch12.tab.r3: Pull on the diagonal
ch12.tab.a3: Suddenly gives much more
ch12.tab.b3: Not a clear test: it stretches either way
ch12.tab.r4: Look at a cut edge
ch12.tab.a4: Frays into single straight threads
ch12.tab.b4: Jersey rolls up
ch12.tab.r5: Read the product name
ch12.tab.a5: Denim, poplin, twill, satin
ch12.tab.b5: Jersey, rib, interlock, fleece
:::

The label tells you the fibre, such as cotton or wool. It often doesn't tell you the structure. "100% cotton" can be either.

Two things follow for clothes you already have: {#how}

- A heavy wet sweater on a hanger is a knit being pulled lengthways by its own weight, and it may stay long. Lying flat, it isn't pulled. This follows from chapter 6; I found no study that measured it. {#b1}
- A small hole in a knit has open loops around it, so it can grow when stretched until a thread catches them. A small hole in woven cloth has none. {#b2}

Woven and knitted are not a ranking. A crease in cloth is a lasting bend in the fibre, much like [[how-paper-folds#ch4|a fold in paper]], and a sharp crease needs a cloth that holds still. That last part is my own reasoning. {.take}

In one sentence: a woven cloth holds its threads nearly straight, so it can only turn them, and a knit keeps its yarn in loops, so it has shape to spare. {#sum .sum}

::: footer
**Sources.** Stretch of four stitch patterns, and what knit and purl are: Singal et al. 2024, *Nature Communications* (arXiv 2302.13467), cotton values from supplementary tables 11 and 12. Loop bending, friction: Poincloux, Adda-Bedia, Lechenault 2018, *Physical Review X* (arXiv 1801.08355); Crassous et al. 2024 (arXiv 2404.07811). Textile mechanics, crimp, curl, warp knits: review of April 2026 (arXiv 2604.09005). Curl: Tajiri et al. 2024 (arXiv 2410.13307). Ladders: Faulconnier et al. 2026, preprint (arXiv 2604.20580). Woven cloths pulled straight: *Textiles* 2025, 5(4):67; on the bias: *Royal Society Open Science* 2015, 140499. Knitting programs: arXiv 2612.17594; calculating knits: arXiv 2606.14062; memory of past pulls: arXiv 2512.02132 and 2610.07372. Looms: Zhao et al. 2017, *Antiquity* 91:360; Song Yingxing, *Tiangong Kaiwu*, 1637; *Encyclopædia Britannica* 1911, "Weaving" and "Hosiery"; Science and Industry Museum, Manchester; Menabrea and Lovelace 1843. William Lee: *Dictionary of National Biography* 1892; Nottinghamshire HER. Oldest cloth: Splitstoser et al. 2016, *Science Advances* (abstract); Stevenson and Dee 2016, *Antiquity*. Knitting: Victoria and Albert Museum, 2024. Work: Hafter, on the silk trade of Lyon; Monticello, Textile Workshop (archived copy). Living crafts: UNESCO lists of intangible heritage. Luddites: letter from Nottingham, 6 February 1812, and reward notice, in the National Archives lesson "Why did the Luddites protest?"; Wikipedia, "Luddite". From Wikipedia only: denim as a 3/1 twill ("Twill"), how crochet differs ("Crochet"), what elastane is ("Spandex"), and the Asante and Ewe as weavers of Kente ("Kente cloth"). Addresses are in the page's brief.

**Models.** The weave drawings, the trellis and the ladder follow simple rules and use no measurements. The loop's resting proportions are this page's choice. All drawings were made for this page.

Written with Claude Code (claude-opus-5-6); the Chinese and English versions come from the same model.
:::
