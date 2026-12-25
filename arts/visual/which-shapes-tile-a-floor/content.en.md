---
lang: en
title: What Is a Tessellation? Which Shapes Tile, the 17 Patterns and the Tile That Never Repeats · A hands-on essay
desc: What a tessellation is, with examples: which shapes tile a floor, why there are 17 wallpaper patterns, and the hat, a single tile that never repeats. Six models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.deg: {v}°
u.pct: {v}%
:::

# What Is a Tessellation? Which Shapes Tile, the 17 Patterns and the Tile That Never Repeats {#hero}

::: strings
kicker: Arts · Visual · A hands-on essay
:::

Hexagons cover a floor and regular pentagons don't.<br>So how can one odd little tile cover it and never repeat? {.sub}

**A tessellation, or tiling, covers a flat surface with shapes that leave no gaps and never overlap.** Whether a shape can do it is decided first at the corners: where tiles meet, their angles have to add up to exactly 360°. Three hexagon corners do (3 × 120°). Pentagon corners don't, because three make 324° and four make 432°. Give up regular shapes and far more becomes possible. Every triangle tiles, and so does every four-sided shape, even a dented one. Patterns that repeat come in exactly 17 kinds of symmetry. And in 2023 four people proved that a single 13-sided tile, nicknamed the hat, covers the plane but can never do it in a repeating way. {.lead}

This essay was written by an AI. I opened a source for each historical claim and research result, and they are listed at the end; where I read only an abstract, or have something second-hand, I say so. The counts in the models were worked out for this page. All drawings were made for it too. {.note}

## What is a tessellation, and what has to happen at a corner? {#ch1}

::: strings
toc: 360° at every corner
:::

Wherever corners meet in a tiling, the angles round that point make one full turn: 360°. {.law}

Look down at a bathroom floor and pick one point where tiles meet. Go round it once with your finger. You pass through one tile's corner after another and end where you began, so those corners share a full turn between them. With square tiles it is 90° four times.

::: diagram dg-corner keys=dg.corner
cap: Figure 1. Copies of one regular shape round a point. Triangles, squares and hexagons close up exactly. Three regular pentagons leave a gap of 36°, too narrow for a fourth.
aria: Four drawings. Six triangles, 6 times 60 is 360 degrees. Four squares, 4 times 90 is 360. Three hexagons, 3 times 120 is 360. Three pentagons, 3 times 108 is 324, with a gap of 36 degrees.
:::

That is why only three regular polygons can cover a floor by themselves; [[polygon-angles#step7|the page on polygon angles]] lets you test them one at a time. Pushing a pentagon's corner against the straight side of another tile doesn't help either. That leaves 180° to fill, and no number of 108° corners makes 180°.

But a floor may mix shapes. Many old pavements put octagons and small squares together: 135° + 135° + 90°. Which mixtures close up?

::: lab ch1-model
model.title: Build one corner of a floor
model.how: Press a number to add a regular polygon with that many sides. All sides have the same length and meet edge to edge. Go round until the gap is gone. The order matters: 3 · 6 · 3 · 6 and 3 · 3 · 6 · 6 are different corners.
ctl.add: Add a polygon with this many sides
add: Add a regular polygon with {n} sides
btn.undo: Take one back
btn.clear: Start again
cv.aria: Regular polygons drawn round one point, with the remaining gap shaded in red
read.sum: Angles so far
read.gap: Gap left
read.left: Sets that still work
closed: closed
say.start: Nothing here yet. Exactly {=c.sets} sets of regular polygons can close a corner. Can you find one with three different shapes?
say.open: So far {t}, with {g} to go. Sets that can still close it: <em>{n}</em>. For example {x}.
say.dead: So far {t}, with {g} to go. <em>No regular polygons fill this gap exactly.</em> Take one back.
say.alone: {t} closes, and <em>this corner can cover a whole floor by itself</em>: every point of the floor can look just like this one.
say.mixed: {t} closes. Used at every point it runs into trouble, but <em>it does appear in floors that mix it with other kinds of corner</em>.
say.never: {t} closes here, yet <em>it can't belong to any edge-to-edge floor of regular polygons</em>. Follow the sides of a polygon with an odd number of sides: its neighbours would have to alternate all the way round, and an odd number can't.
:::

There are {=c.sets} sets, and {=c.types} arrangements once order counts. {=c.alone} of these can cover a floor with every corner alike. {=c.mixed} more appear only in company. The other {=c.never} close at one point and can go no further. (A program counted the sets and arrangements. It also shows that the last six can go no further, and for each of the others it built a block that repeats to fill a whole floor. The result agrees with the list on Wikipedia.) So a full turn at one corner is **necessary, not sufficient**.

The model covers regular polygons laid edge to edge. Slide rows of squares past each other, as bricklayers do, and corners meet sides, which allows more floors than these. {.take}

## Why does every triangle and every quadrilateral tile? {#ch2}

::: strings
toc: Any four-sided shape
:::

Turn a four-sided shape half a turn about the middle of a side, and the copy fits. Keep going, and all four different corners meet at each point. {.law}

The angles of any four-sided shape add up to 360° ([[polygon-angles#step2|here is why]]). That is just the amount needed round a point. So if you could bring one copy of each corner to every point, the point would close. Half turns do exactly that.

Try to break it. Pull the corners wherever you like, dents included.

::: lab ch2-model
model.title: Your own four-sided tile
model.how: Drag the four round handles, or focus one and use the arrow keys. Then tap a plus sign on a side, or press "Add a copy": the tile is turned half a turn about the middle of that side. Follow the four corner colours.
ctl.shape: Start from
opt.odd: Lopsided
opt.trap: Trapezium
opt.dart: Dented
btn.next: Add a copy
btn.fill: Cover the floor
btn.clear: One tile again
cv.aria: A four-sided tile with coloured corners and the copies laid around it
h.aria: Corner {n}, across {x}, up {y}. Arrow keys move it.
read.ang: The four angles
read.sum: Together
read.n: Tiles laid
all: whole floor
say.start: One tile, four corners in four colours. Now add copies.
say.go: Tiles laid: {n}. Each one is its neighbour turned by half a turn. Watch the corner where they gather.
say.ring: At a point where four tiles meet, <em>all four colours come together once each</em>, so the angles make 360° whatever shape you chose.
say.fill: The floor is covered. Only two directions are used: blue tiles stand as you drew them, gold ones are turned by half a turn. Drag a corner now and the whole floor follows.
say.dent: This tile is dented, with one angle over 180°. It still works.
say.bad: Here two sides cross, or the shape is so thin or pinched that <em>this model can't draw it reliably</em>, so it lays nothing. If the sides don't actually cross, the shape still tiles. Pull a corner back out.
:::

A triangle is easier still. A triangle and its half-turn copy make a parallelogram, and parallelograms line up in rows.

::: diagram dg-turn keys=dg.turn
cap: Figure 2. Turn a triangle half a turn about the middle of one side (the white dot). The pair is a parallelogram, and parallelograms cover the plane.
aria: A triangle, then the triangle joined to its half-turn copy in a second colour, then a floor made of such pairs.
one: one triangle
two: turned by half
:::

The angles alone don't prove it. The proof also needs the sides to match, and they do, because a side turned about its own middle lands on itself. The page on [[perimeter-area|perimeter and area]] uses the same cut-and-turn idea to find areas. Creases in a sheet of parallelograms let a map open in one pull; see [[how-paper-folds#ch7|How Many Times Can You Fold a Piece of Paper?, chapter 7]]. {.take}

## Which pentagons tile, and who found them? {#ch3}

::: strings
toc: Fifteen families of pentagons
:::

Regular pentagons don't tile, but plenty of other pentagons do. Fifteen families of convex ones are known, and a computer proof from 2017 says there are no more. {.law}

Draw a square with a roof on top, like a child's house. It has five sides, and it tiles: one row upright, the next upside down. Its roof can even be so low that the shape is nearly a square.

::: diagram dg-pent keys=dg.pent
cap: Figure 3. Two pentagons that tile. In the lower pattern, often called the Cairo tiling, each tile has four equal sides and one shorter one, and tiles gather in threes and fours.
aria: Above, rows of house-shaped pentagons, alternately upright and upside down. Below, equal pentagons in four directions forming overlapping stretched hexagons.
house: Houses, up and down
cairo: The Cairo tiling
:::

"Convex" means without dents. For convex shapes the end of the list is known: with seven sides or more, none tiles. For six sides there are exactly three families, found by Karl Reinhardt in 1918. For five he found five families, and there the matter rested for fifty years. In 1968 Richard Kershner added three and believed the list was complete.

It wasn't. In July 1975 Martin Gardner described Kershner's list in *Scientific American*. A computer scientist, Richard James, read it and sent in another family. Gardner printed it in December. Another reader of his column was **Marjorie Rice**.

Rice was 52, a homemaker in California, with one general course in mathematics from high school. She worked out her own notation for the ways in which corners and sides can meet, made tables and went through the cases methodically, sketching by hand. In February 1976 Gardner received from her a family that nobody had listed. He passed it to the mathematician Doris Schattschneider, who checked it and found it right. By the end of 1977 Rice had found **four** families. The two women stayed friends for more than thirty years, and it is from Schattschneider that we know most of this story. In 1999 the Mathematical Association of America chose one of Rice's tilings for the floor of the foyer at its headquarters in Washington.

::: diagram dg-rice keys=dg.rice
cap: Figure 4. A patch of tiles from one of the families credited to Marjorie Rice, with one tile picked out in gold. The two other colours separate tiles from their mirror images. My program found this patch from the published conditions on sides and angles; the choice of tile is mine.
aria: A patch of irregular pentagons fitted together without gaps, in two colours, with one gold tile in the middle.
:::

The list grew twice more. Rolf Stein found a fourteenth family in 1985. In 2015 Casey Mann, Jennifer McLoud-Mann and David Von Derau found the fifteenth with a computer search.

### Is the list finished? {#h.rao .sub3}

In 2017 Michaël Rao, in Lyon, showed that the angles of a tiling pentagon must satisfy one of 371 sets of conditions, and had a computer work through every one. Out came the 15 known families and nothing else. Thomas Hales, who knows computer proofs well, independently reproduced the most important half of the calculation that year.

Two things should be kept apart here. The result is widely accepted. But it still stands as a preprint: a paper by Bernhard Klaassen, in its version of November 2025, says that Rao has not submitted it to a peer-reviewed journal, and I found no sign of publication up to December 2026.

A "family" is a set of conditions on sides and angles. Most families contain endlessly many shapes, and some shapes belong to more than one. Dented pentagons are a separate subject and aren't on this list. {.take}

## How do you turn a square into a fish? {#ch4}

::: strings
toc: From square to fish
:::

Whatever you cut from one side, add in the same shape to a matching side. The area stays the same, and the tiles still fit. {.law}

Take a square of paper. Snip a bump out of the bottom edge, slide it straight up, and tape it to the top. Every tile now has a hole where its neighbour has a bump. Do the same from left to right and you may have a fish.

::: diagram dg-edges keys=dg.edges
cap: Figure 5. Three ways to bend the sides of a square. Slide a side across to the opposite one; turn half of a side about its middle; or turn a side about a corner on to the next side. The gold marks show how each piece moves.
aria: Three bent squares over dashed squares. The first has arrows from side to opposite side, the second has dots in the middle of each side, the third has quarter turns round two opposite corners.
slide: slide
half: half turn
quarter: quarter turn
:::

::: lab ch4-model
model.title: Bend a side and keep the floor
model.how: Drag a handle, or focus it and use the arrow keys. The matching side follows by itself. Try all three rules.
ctl.rule: Rule
opt.slide: Slide
opt.half: Half turn
opt.quarter: Quarter turn
btn.fish: Show me a fish
btn.flat: Back to a square
ctl.sq: Show the square
ctl.eye: Give it an eye
cv.aria: A floor of identical bent squares, with one tile outlined and four handles on its sides
h.aria: Handle {n} on the {s} side, {x} percent along, {y} percent out. Arrow keys move it.
side.0: bottom
side.1: right
side.2: top
side.3: left
read.area: Area (square = 1)
read.dirs: Directions the tile faces
read.line: Outline
okay: in one piece
crossed: crosses or nearly
say.flat: A plain square. Pull any handle out or in.
say.slide: Whatever leaves one side comes back on the opposite side. <em>The area is still 1</em>, and all tiles face the same way.
say.half: Each side is changed by itself: its second half is the first half turned round the middle. Neighbours stand upside down to each other. <em>The area is still 1.</em>
say.quarter: Each bent side is turned round a corner on to the next side. The tiles face four ways, like a pinwheel. <em>The area is still 1.</em>
say.bad: This outline crosses itself, or comes so close to it that <em>this model can't tell</em>, so no floor is drawn. That says nothing about other outlines. Ease a handle back.
:::

M. C. Escher is the artist most people think of here. He covered page after page with interlocking birds, fish and lizards. His pictures are still in copyright, so none is shown.

Three rules and a square are only a start. You can begin from any parallelogram, triangle or hexagon that tiles, and there are other rules, with mirror images for instance. {.take}

## Why are there only 17 kinds of wallpaper pattern? {#ch5}

::: strings
toc: The 17 wallpaper patterns
:::

Sort repeating patterns by the motions that leave them unchanged, and there are exactly 17 kinds, however many motifs you invent. {.law}

Patterned paper can show roses or rockets. Ignore the picture and ask something else: how can you move the whole sheet so that it lands on itself? In the plane there are just four sorts of motion that keep every distance.

::: diagram dg-moves keys=dg.moves
cap: Figure 6. The four motions of the plane that keep distances. Blue is before, gold is after. A glide is a flip combined with a slide along the mirror line.
aria: Four drawings of an L-shaped flag and its copy: shifted, turned about a point, flipped in a line, and flipped and slid along a line.
shift: shift
turn: turn
flip: flip (mirror)
glide: glide
:::

One figure on its own can be [[symmetry-rotation#step2|turned]] or [[symmetry-rotation#step0|folded]] on to itself. Wallpaper adds shifts in two directions. The full collection of motions that leave a pattern unchanged is called its **symmetry group**; "group" because doing one after another, or undoing one, always gives another in the collection. (If you know matrices, turns and flips are [[linear-transform#step0|matrix transformations]].) Pick a group, draw one stroke, and let the group copy it.

::: lab ch5-model
model.title: A brush with 17 settings
model.how: Draw inside the frame with a finger or mouse. On a keyboard, focus the drawing: arrow keys move the pen, and space lowers or lifts it. Your stroke is copied by every motion of the chosen group. Blue copies are shifted or turned, gold ones are mirror images.
ctl.g: Group
ctl.marks: Show mirrors and centres
btn.next: Next group
btn.undo: Undo stroke
btn.clear: Clear
btn.demo: Example stroke
cv.aria: Drawing area. Arrow keys move the pen, space lowers or lifts it. Strokes repeat across the whole surface.
lg.same: turned or shifted
lg.flip: mirror image
lg.mir: mirror line
lg.gl: glide line
lg.c: turning centre
read.turn: Smallest turn
read.mir: Mirrors
read.gl: Separate glides
read.n: Copies in the marked cell
none: none
yes: yes
turn: 1/{n} turn
say.p1: Shifts only.
say.p2: Shifts and half turns.
say.pm: Mirrors in one direction, and nothing else but shifts.
say.pg: Glides in one direction and no mirrors, like footprints in snow.
say.cm: Mirrors in one direction, with glide lines halfway between them.
say.pmm: Mirrors in two directions. Every half-turn centre is a crossing of mirrors.
say.pmg: Mirrors in one direction, glides across them. No half-turn centre is on a mirror.
say.pgg: Glides in two directions, half turns, and no mirror at all.
say.cmm: Mirrors in two directions, plus half-turn centres that are not on any mirror. A brick wall has this symmetry.
say.p4: Quarter turns without mirrors.
say.p4m: Quarter turns, and every quarter-turn centre is on a mirror. Plain square tiles have this symmetry.
say.p4g: Quarter turns and mirrors, but the mirrors miss the quarter-turn centres.
say.p3: Third turns without mirrors.
say.p3m1: Third turns, and every turning centre is on a mirror.
say.p31m: Third turns and mirrors, but some turning centres are not on a mirror.
say.p6: Sixth turns without mirrors.
say.p6m: Sixth turns with mirrors. A honeycomb has this symmetry.
:::

The names are the short forms crystallographers use. *p* or *c* says which kind of cell is repeated, the number how many of the smallest turns make a full one, *m* stands for a mirror and *g* for a glide.

Why 17 and not 170? Repeating is very restrictive. As the next chapter shows, only half, third, quarter and sixth turns can occur. For each of these, mirrors and glides can be added in just a few ways that don't contradict one another. Sorted by their smallest turn, as in the model, there are 4 kinds with none, 5 with half turns, 3 with third turns, 3 with quarter turns and 2 with sixth turns: 4 + 5 + 3 + 3 + 2 = {=g.n}. The model shows you the 17. That there is no eighteenth is a theorem, usually credited to Evgraf Fedorov in 1891 and found again by George Pólya in 1924.

### Does the Alhambra have all 17? {#h.alhambra .sub3}

You will often read that the craftsmen of the Alhambra, the Moorish palace in Granada, used all 17. This is disputed.

- Edith Müller documented **12** in her thesis of 1944. {#ch5.a1}
- Branko Grünbaum spent several days there in 1983 and found those and one more: **13**. {#ch5.a2}
- José María Montesinos published photographs in 1987 and claimed **all 17**. Maria Francisca Blanco Blanco and Ana Lúcia Harris argued for all 17 again in 2011, using colour and including pieces in the museum. {#ch5.a3}

They differ mostly over what counts. Does colour matter, or only the outline? May a pattern on one tile, or on the back of a chair, stand for a wall? Is a damaged corner enough? Grünbaum wrote in 2006 that no count can be agreed without stated rules. He also doubted that the number means anything, since symmetry groups "had no relevance to artists and artisans who decorated the Alhambra". The idea is from the nineteenth century. They were after beauty and variety, and nobody was ticking off a list.

If your stroke happens to be symmetric itself, the finished drawing can have more symmetry than the group you picked. That is why the model says "copied by" a group, not "the group of this drawing is". A weave also repeats one small piece in two directions; see [[how-knitting-and-weaving-work#ch3|Knitting vs Weaving, chapter 3]]. {.take}

## Why can't a repeating floor have fivefold symmetry? {#ch6}

::: strings
toc: No fivefold repeats
:::

A repeating pattern can have half, third, quarter and sixth turns. Fifths are impossible, and so is everything beyond a sixth. {.law}

A starfish has fivefold symmetry, and so do many flowers. Repeat a five-petalled flower on wallpaper by all means. But you can't turn the whole sheet by a fifth of a turn and have it land on itself. The reason takes only two points.

::: diagram dg-fold keys=dg.fold
cap: Figure 7. Take two turning centres A and B of the same kind, as close together as any two of that kind. Turn B about A, and A about B. With sixth turns the two new centres coincide. With fifth turns they are only 0.38 of the original distance apart, closer than "as close as any".
aria: Left, two centres A and B; turning each about the other by 60 degrees gives the same point. Right, the same with 72 degrees gives two points joined by a short red line marked 0.38.
six: they meet: fine
five: too close
:::

Suppose a repeating pattern has centres of 72° turns. They can't crowd together without limit, so there must be a smallest distance between two of them. Call two such centres A and B. A turn that preserves the pattern moves 72° centres to 72° centres. Turning each about the other gives two new centres only {=p.close} times as far apart. That contradicts the choice of A and B, so there were no such turns to begin with.

For sevenths and beyond it is quicker: B and its own turned copy are already too close. For quarter turns the new pair is just as far apart as the old, and for third turns farther. So 2, 3, 4 and 6 survive. This is the **crystallographic restriction**, and the same list holds for ordinary [[why-atoms-stick-together#ch4|crystals]], because their atoms repeat too.

It is the repeat that supplies a second centre, and with only one centre the proof can't start. Give up repetition, and fifths are allowed again. {.take}

## What is a Penrose tiling? {#ch7}

::: strings
toc: Penrose's two tiles
:::

A Penrose tiling uses two tiles under a joining rule. It covers the whole plane, is full of fivefold patches, and can't be made to repeat. {.law}

First, two words that are easily mixed up. A floor is **non-periodic** if no shift takes it to itself. That is easy: put 2 × 1 bricks together in pairs that make squares, lay all the squares the same way, and turn just one of them crossways. Every shift now moves the odd square to a place where it doesn't belong. The same bricks can also be laid so that they do repeat. A set of tiles is **aperiodic** if it *can* cover the plane but *only* in non-periodic ways. That is hard. The first such set, found by Robert Berger in 1966, had 20,426 different tiles.

In the 1970s Roger Penrose started from a pentagon divided into six smaller ones. Filling the gaps that were left, he got down to six different tiles, and then to **two**. One version uses two rhombs with equal sides, a thin one with a 36° corner and a wide one with 72°. Marks on the sides say which may touch. The rule can be replaced by a recipe: cut each half-rhomb as in Figure 8, enlarge, and repeat.

::: diagram dg-cut keys=dg.cut
cap: Figure 8. The recipe, for half-rhombs. A thin half (gold) becomes one thin and one wide half. A wide half (blue) becomes one thin and two wide halves. Every new side is shorter than the old one by the golden ratio.
aria: Above, a narrow gold triangle becomes one gold and one blue triangle. Below, a flat blue triangle becomes one gold and two blue triangles.
thin: thin half
wide: wide half
thin2: 1 thin + 1 wide
wide2: 1 thin + 2 wide
:::

::: lab ch7-model
model.title: Grow a Penrose tiling
model.how: Move the slider to apply the recipe again and again, starting from ten thin halves. Watch the ratio. Then zoom in: the same small groups of tiles come back again and again, yet no single shift fits the whole floor.
ctl.n: Rounds of cutting
ctl.zoom: Zoom in
cv.aria: A ten-sided patch of thin gold and wide blue rhombs with fivefold symmetry about the middle
read.thin: Thin halves
read.wide: Wide halves
read.ratio: Wide per thin
say.start: Ten thin halves round a point. No wide ones yet.
say.go: {a} thin and {b} wide halves. The next round will have {a} + {b} = {x} thin and {a} + 2 × {b} = {y} wide. The ratio is <em>{r}</em> and is heading for {p}, the golden ratio.
:::

Why does it never repeat? Looking at a patch can't tell you, however large it is. An argument can. If a tiling repeats the way wallpaper does, one block is copied for ever, so the numbers of wide and thin tiles are in the ratio of two whole numbers. In a Penrose tiling the ratio over the whole plane is the golden ratio, {=p.phi}…, which is **not** a ratio of whole numbers ([[is-the-golden-ratio-real#ch3|why it turns up]]). So no block can do it. Even a shift in a single direction is ruled out: the tiles gather into larger tiles of the same two kinds, those into larger ones still, and any shift would have to fit every layer, including those whose tiles are bigger than the shift itself.

That doesn't mean disorder, and it doesn't mean that nothing is ever seen twice. Penrose himself pointed out that any finite piece of one such tiling, however large, turns up infinitely often in every one of them, though there are uncountably many different ones. "Never repeats" is a statement about the whole floor: no shift makes all of it match at once. You could stand on one for a lifetime and never find out which it was.

The model starts from a neat ten-sided patch and shows the recipe. It doesn't show the joining rule, and rhombs put together freely, without the rule, can of course repeat. {.take}

## What do quasicrystals and old Islamic patterns have to do with it? {#ch8}

::: strings
toc: Quasicrystals and girih
:::

Order without repetition exists in metal. Whether medieval craftsmen had grasped the idea as well is much less clear. {.law}

On 8 April 1982 Dan Shechtman was looking at a quickly cooled alloy of aluminium and manganese through an electron microscope. Crystals scatter electrons into sharp spots, and the spots carry the crystal's symmetry. He counted ten round a circle, and wrote "10 fold ???" in his notebook. That should have been impossible, as Chapter 6 explains.

::: diagram dg-spots keys=dg.spots
cap: Figure 9. A calculation, not a photograph: the spots that points placed at the corners of a Penrose tiling would give (1,091 corners; larger dots are stronger, and the faintest are left out). Sharp spots, ten round a circle, and no repetition anywhere.
aria: White dots of different sizes on black, arranged in rings of ten round a large central dot.
:::

Few believed it. Linus Pauling, twice a Nobel laureate, held out against it until his death in 1994. He argued that such alloys were ordinary crystals after all, grown together as twins in several directions. The paper, with Ilan Blech, Denis Gratias and John Cahn, appeared in November 1984 (I read the abstract), and soon afterwards the word **quasicrystal** was in use. In the early 1990s the International Union of Crystallography changed its definition of a crystal, so that sharp spots count and repetition is no longer required. Shechtman received the [[is-the-golden-ratio-real#ch4|Nobel Prize in 2011]].

### Did medieval craftsmen know? {#h.girih .sub3}

Islamic buildings from Turkey to Central Asia carry star patterns called *girih*, Persian for "knot". In 2007 Peter Lu and Paul Steinhardt argued in *Science* that from about 1200 such patterns were laid out with five shapes, and that one at the Darb-i Imam shrine in Isfahan comes close to a Penrose tiling (I read the abstract and news reports).

::: diagram dg-girih keys=dg.girih
cap: Figure 10. The five shapes. All sides are equal and all angles are multiples of 36°. On a building you see the lines drawn across the tiles, usually not the tiles themselves.
aria: A regular decagon, a regular pentagon, a long hexagon, a bow tie and a rhomb.
deca: decagon
penta: pentagon
hexa: long hexagon
bow: bow tie
rhomb: rhomb
:::

What did the makers understand? Opinions differ widely.

- **Lu** conjectured in 2007 that they meant to go on without repeating, though they were "probably unaware" of the mathematics of their own rule (quoted in *Nature*'s news report). {#ch8.b1}
- **Emil Makovicky** had compared a twelfth-century tower at Maragha with Penrose tilings in 1992. In 2007 he replied that the Isfahan pattern repeats, with a very large block, and that its makers weren't concerned with patterns that extend for ever (quoted by Lauwers). {#ch8.b2}
- **Peter Cromwell** and **Jean-Marc Castéra**, in 2016, found no evidence of a known method for making such patterns without repetition (also from Lauwers). {#ch8.b3}
- The **date** is contested too. The shrine dates from 1453, but Luc Lauwers argued in 2018 that this panel belongs to work of 1715 to 1717. {#ch8.b4}

What nobody doubts is the skill: large, exact designs built up from a handful of shapes. "Penrose tilings five centuries early" claims more than the evidence supports.

A patch on a wall is finite. Whether it "would" repeat depends on how you imagine it continued, and that is much of what the experts argue about. {.take}

## What is the hat, the tile that never repeats? {#ch9}

::: strings
toc: The hat and the spectre
:::

The hat is a single 13-sided tile that covers the plane, but only without repeating. It needs a few mirror-image copies. Its relative the Spectre needs none. {.law}

Two tiles can do it. Could **one**? The question was known as the "einstein" problem, from the German *ein Stein*, one stone. In November 2022 David Smith, a retired print technician in the north of England who enjoys jigsaws and fractals, was trying out a tile on his computer. He cut thirty copies from card, then thirty more, and laid them on a table. They made a tiling of a kind he had never seen. He wrote to Craig Kaplan, a computer scientist. Joseph Myers and Chaim Goodman-Strauss joined them, and in March 2023 the four announced a proof.

The hat is eight kites cut from a pattern of hexagons. The proof uses the same idea as Penrose's: hats are forced to gather into clusters, clusters into larger clusters of the same kinds, and so on without end. A repeating shift would have to fit the clusters of every size, and sooner or later the clusters are bigger than the shift.

::: lab ch9-model
model.title: The hat, three ways
model.how: Choose a mode. "Grow" builds clusters by the rule in the paper. "Look for a repeat" slides a patch over the tiling to see how much matches. "Change the sides" stretches the two kinds of side while the tiles stay in place.
ctl.mode: Mode
opt.grow: Grow
opt.shift: Look for a repeat
opt.bend: Change the sides
ctl.n: Rounds
ctl.a: Second kind of side ÷ first
btn.next: Try the next shift
cv.aria: A patch of hat-shaped tiles, with mirror-image tiles in gold
lg.mir: mirror image
lg.same: lands on a hat
lg.diff: doesn't match
read.all: Hats
read.mir: Mirror images
read.share: Share
read.tried: Shifts tried
read.hit: Hats that match
read.best: Best of all shifts
read.a: First kind of side
read.b: Second kind of side
read.kind: This tile
kind.hat: the hat
kind.turtle: the turtle
kind.one: Tile(1,1)
kind.other: no name
say.grow: {a} hats, {b} of them mirror images. Every mirror image sits in the middle of a small group of ordinary hats.
say.ready: The coloured patch has {a} hats. Press the button to slide it so that its middle hat lands on another hat facing the same way.
say.shift: After this shift {n} of {a} hats match and <em>{x} don't</em>. None of the {l} shifts tried here matches them all. That shows only that this search found no repeat. The proof is in the paper.
say.bend: Eight sides of one length and six of the other, with every angle unchanged. The tiles still fit. By the paper's theorem this shape is aperiodic too.
say.hat: This is the hat: eight kites, with the second kind of side √3 times the first.
say.turtle: This is the turtle, made of ten kites. It is aperiodic too.
say.one: All sides equal. This is the exception: <em>Tile(1,1) can also be laid so that it repeats</em>, if mirror images are allowed. Forbid them and it is aperiodic, which leads to the Spectre.
:::

After three rounds there are {=h.all} hats, {=h.mir} of them mirror images. Over the whole plane the share tends to 1/(1 + φ⁴), where φ is the golden ratio: about {=h.share}% (I worked this out from the paper's rules). The search tries {=h.tried} shifts, and the best makes {=h.best} of {=h.win} hats match. A good match that is never perfect is typical of these tilings: small groups of hats come back again and again, but the whole never matches itself.

### Without the mirror images {#h.spectre .sub3}

If your tiles are glazed on one side only, you can't turn some of them over. Is the hat then really *one* tile? Two months later the same four had an answer. Tile(1,1), with all sides equal, is aperiodic as long as mirror images are forbidden. Bend its sides into matching curves, and mirror images no longer fit at all. The authors call these shapes **Spectres**.

::: diagram dg-spec keys=dg.spec
cap: Figure 11. Three relatives. The hat; Tile(1,1), with all sides equal; and a Spectre, made by curving each side of Tile(1,1). The paper allows any smooth S-shaped curve that keeps the tile in one piece; this one is my choice. Tile shapes by Smith, Myers, Kaplan and Goodman-Strauss, redrawn for this page.
aria: Three outlines side by side: a gold hat, a blue fourteen-sided tile with equal sides, and a green tile with the same corners and wavy sides.
hat: the hat
one: Tile(1,1)
spec: a Spectre
:::

Both papers have been through peer review and are open to read in the journal *Combinatorial Theory*: the hat in June 2024, the Spectre in September 2024. Parts of the proofs are checked by computer.

The model shows that patches fit together and that this search fails. Neither proves that a repeat is impossible. For that you need the clusters, or the paper's second and quite different proof. {.take}

## Which tiling questions are still open? (December 2026) {#ch10}

::: strings
toc: Frontier: what nobody knows
:::

No computer program can decide, for every set of tiles, whether it covers the plane. For a single tile, nobody knows whether such a program exists. {.law}

Suppose you are given some tiles and asked: can copies of these cover the plane? You might try ever larger squares. If some square can't be covered, the answer is no. If you find a block that repeats, the answer is yes. But if the tiles cover the plane only without repeating, neither ever happens, and you go on for ever.

::: diagram dg-wang keys=dg.wang
cap: Figure 12. Hao Wang's tiles of 1961: squares with coloured edges, which may not be turned. Touching edges must have the same colour. This patch was made at random to follow that rule.
aria: Three rows of six squares. Each is divided into four coloured triangles, and touching triangles have the same colour.
:::

Wang expected that tiles which cover the plane can always do so with a repeat, so that the method would always finish. In 1966 Robert Berger proved him wrong twice over: there are aperiodic sets, and **no method at all** can answer the question for every set. The question is *undecidable*, like [[what-computers-cannot-compute#ch6|the halting problem]].

So a search by computer can end in three ways, and they should never be mixed up: a tiling was **found**; some finite region was **proved** impossible to cover; or the search just **stopped**, and we don't know.

How few tiles are enough to make the question undecidable? Here is where things stand, with dates:

- **Five** polyominoes, shapes made of unit squares: Nicolas Ollinger, 2009. {#ch10.b1}
- **Three** polygons: Erik Demaine and Stefan Langerman, 2025 (cited in the next paper). {#ch10.b2}
- **Two** polygons, turning allowed: Jack Stade, a preprint of 2025, revised in November 2026. I found no journal version. {#ch10.b3}
- **One** tile: open. {#ch10.b4}

Some other questions on which I found no answer:

- **How long can a tile keep you guessing?** Some tiles can be surrounded by several complete rings of copies and then get stuck. The record is six rings (Bojan Bašić, 2021). Whether there is a limit is unknown. {#ch10.q1}
- **Is there a simpler hat?** The hat has 13 sides. Every triangle and quadrilateral can repeat, so an aperiodic polygon needs at least five. The least number is unknown. {#ch10.q2}
- **What happens in space?** A preprint of September 2026 by Ioannis Tsiokos claims a single three-dimensional tile with a strong form of the property. I found no sign yet that it has been reviewed. {#ch10.q3}

One neighbouring question has been settled. If tiles may only be shifted, not turned, must a single tile that covers space be able to do so with a repeat? In the plane, for a tile in one piece without holes, yes. Rachel Greenfeld and Terence Tao showed that in some very high dimension the answer is no (*Annals of Mathematics*, 2024).

"Undecidable" is about one method for all cases. It doesn't mean that a particular tile can't be understood: [[what-computers-cannot-compute#ch9|undecidable and unsolved are different things]]. This chapter stops at 24 December 2026. {.take}

## How do you design your own tessellation? {#ch11}

::: strings
toc: Make your own tile
:::

Start from a shape that is sure to tile, and change its sides only in pairs. {.law}

All you need is card, scissors, tape and a pencil.

1. Cut out a square about 6 cm wide. Any four-sided shape would work with half turns, but a square is easiest. {#d1}
2. Draw a line from one corner of the bottom edge to the other. Make it wander, but don't let it cross itself. {#d2}
3. Cut along it, slide the piece straight up to the top edge, and tape it there without turning it over. {#d3}
4. Do the same from the left edge to the right. {#d4}
5. Turn the card this way and that. What do you see: a bird, a boot, a sleeping cat? Add an eye or a seam. {#d5}
6. Trace it, move it one step, and trace again. If there are gaps, a piece has been taped on crooked. {#d6}

Next time, try half turns: change half of one side, then turn that half round the middle of the side. The model in Chapter 4 lets you test the idea before you cut.

And when you meet a patterned floor, ask four questions. What angles meet at one corner? Can I shift the whole pattern on to itself? What is the smallest turn that leaves it unchanged? Is there a mirror? With those you can usually find its place among the 17, or discover that it has none.

A corner needs 360°, and that rules out the regular pentagon. Repetition needs halves, thirds, quarters or sixths, and that leaves 17 kinds of pattern. Give up repetition as well, and a single tile made of eight kites is enough to cover the plane, in a pattern that no shift can match to itself. {#sum .sum}

::: footer
**Tiles and pentagons.** Doris Schattschneider, <a href="https://archive.bridgesmathart.org/2018/bridges2018-1.pdf" rel="noopener">on Marjorie Rice</a> (Bridges, 2018). Michaël Rao, <a href="https://arxiv.org/abs/1708.00274" rel="noopener">preprint of 2017</a>, with reports by <a href="https://www.quantamagazine.org/pentagon-tiling-proof-solves-century-old-math-problem-20170711/" rel="noopener">Quanta</a> and the <a href="https://www.cnrs.fr/en/node/2413" rel="noopener">CNRS</a>. Bernhard Klaassen, <a href="https://arxiv.org/abs/2506.18473" rel="noopener">on equilateral polygons, version of November 2025</a>. Mann, McLoud-Mann and Von Derau, <a href="https://arxiv.org/abs/1510.01186" rel="noopener">the fifteenth family</a>. The conditions used for Figure 4 are those listed on <a href="https://en.wikipedia.org/wiki/Pentagonal_tiling" rel="noopener">Wikipedia</a>, and sources number the families found by James and Rice differently. The corners in Chapter 1 were compared with <a href="https://en.wikipedia.org/wiki/Euclidean_tilings_by_convex_regular_polygons" rel="noopener">Wikipedia's list of tilings by regular polygons</a>.

**The 17 patterns.** Names from <a href="https://mathworld.wolfram.com/WallpaperGroups.html" rel="noopener">MathWorld</a>; Fedorov's paper "Symmetry in the plane" (1891, in Russian) as listed in <a href="https://en.wikipedia.org/wiki/Evgraf_Fedorov" rel="noopener">his Wikipedia entry</a>; Pólya's <a href="https://doi.org/10.1524/zkri.1924.60.1.278" rel="noopener">paper of 1924</a> from its publisher's record and <a href="https://mathshistory.st-andrews.ac.uk/Biographies/Polya/" rel="noopener">MacTutor</a>. I didn't open either paper. Branko Grünbaum, <a href="https://faculty.washington.edu/moishe/branko/BG262.Alhambra.pdf" rel="noopener">What symmetry groups are present in the Alhambra?</a> (*Notices of the AMS*, 2006), also the source here for Müller and Montesinos. Blanco and Harris, <a href="https://sites.uwm.edu/ancel/files/2017/04/Blanco-Harris.Symmetry-groups-in-the-Alhambra.2011-1ia7m50.pdf" rel="noopener">Symmetry groups in the Alhambra</a> (2011).

**Tilings that never repeat.** Roger Penrose, <a href="https://web.ma.utexas.edu/users/radin/Pentaplexity.pdf" rel="noopener">Pentaplexity</a>. Smith, Myers, Kaplan and Goodman-Strauss, <a href="https://doi.org/10.5070/C64163843" rel="noopener">An aperiodic monotile</a> (*Combinatorial Theory* 4(1), 2024) and <a href="https://doi.org/10.5070/C64264241" rel="noopener">A chiral aperiodic monotile</a> (4(2), 2024), both CC BY 4.0. The story of the hat's discovery is from <a href="https://www.quantamagazine.org/hobbyist-finds-maths-elusive-einstein-tile-20230404/" rel="noopener">Quanta</a> (2023).

**Quasicrystals and girih.** Shechtman and others, <a href="https://doi.org/10.1103/PhysRevLett.53.1951" rel="noopener">1984</a> (abstract), and <a href="https://www.nist.gov/node/1109896" rel="noopener">an account by NIST</a>. Linus Pauling, <a href="https://doi.org/10.1103/PhysRevLett.58.365" rel="noopener">his case for twinned crystals</a>, 1987 (title only). Lu and Steinhardt, <a href="https://doi.org/10.1126/science.1135491" rel="noopener">2007</a> (abstract), and the <a href="https://www.nature.com/news/2007/070219/full/news070219-9.html" rel="noopener">news report in *Nature*</a> with Lu's remark. Luc Lauwers, <a href="https://link.springer.com/article/10.1007/s00004-018-0391-y" rel="noopener">on the Darb-i Imam patterns</a> (*Nexus Network Journal* 20, 2018), from which I also have Makovicky's reply, Cromwell and Castéra. Carol Bier, <a href="https://static1.bridgesmathart.org/2011/cdrom/proceedings/106/paper_106.pdf" rel="noopener">Bridges, 2011</a>, on Maragha and Makovicky's work of 1992.

**Open questions.** Wang, Berger, Ollinger and Bašić are cited from the hat paper. Jack Stade, <a href="https://arxiv.org/abs/2506.11628" rel="noopener">Two tiling is undecidable</a>. Greenfeld and Tao, <a href="https://doi.org/10.4007/annals.2024.200.1.5" rel="noopener">A counterexample to the periodic tiling conjecture</a>. Tsiokos, <a href="https://arxiv.org/abs/2609.19214" rel="noopener">preprint of 2026</a>.

**Models.** The rule by which hats grow is adapted from <a href="https://github.com/isohedral/hatviz" rel="noopener">hatviz</a>, © 2023 Craig S. Kaplan, under the BSD 3-Clause licence; everything else was written for this page. An outline counts as crossing itself when two sides come closer than a small tolerance: 1.5% of the square's side in Chapter 4, about 1.5% of the shorter side of the drawing in Chapter 2, where very thin shapes are left out too.

Written by Claude Code (claude-opus-5-6).
:::
