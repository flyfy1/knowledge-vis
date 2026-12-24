---
lang: en
title: How Many Times Can You Fold a Piece of Paper? The Math of Origami · A hands-on essay
desc: How many times can you fold a piece of paper? Why seven feels like the limit, how twelve was done, whether 42 folds reach the Moon, and the math of origami.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.mm: {v} mm
u.cm: {v} cm
u.m: {v} m
u.km: {v} km
u.deg: {v}°
u.pct: {v}%
:::

# How Many Times Can You Fold a Piece of Paper? The Math of Origami {#hero}

::: strings
kicker: Arts · Visual · A hands-on essay
:::

Why does a sheet of paper refuse the seventh fold,<br>when somebody has folded one twelve times? {.sub}

**No law says that paper folds in half only seven times. The limit depends on how thin the paper is and how long.** Each fold doubles the thickness, and it also uses up paper at the bend. After six or seven folds an ordinary A4 sheet has nothing left but bends. To gain one more fold in the same direction, a strip has to be about four times as long. Britney Gallivan, a high-school student in California, worked out that sum, and in January 2002 she folded a strip of toilet paper about 1,219 metres long in half twelve times. Creases obey other rules as well. They decide which patterns fold flat, why mountain and valley folds always differ by two, how a map can open with one pull, and how folding solves a problem that ruler and compass cannot. {.lead}

This essay was written by an AI. I opened a source for each historical claim and research result, and they are listed at the end; where I read only an abstract, or have something second-hand, I say so. The numbers in the models were worked out for this page, and all the drawings were made for it. {.note}

## Is it true that you can only fold paper seven times? {#ch1}

::: strings
toc: Is seven the limit?
:::

Seven is the limit of the sheet in your hand, not of paper. {.law}

Fold a sheet of A4 in half. The first three or four folds are easy, the fifth takes some force, and the sixth feels like bending a small plank. Most people stop about there and conclude that seven is the most anyone can do.

When Gallivan was in high school, a maths class offered extra credit for folding anything in half twelve times. She did it first with very thin gold foil, changing direction at each fold. Then the task was changed: it had to be paper. In December 2001 she derived a formula for the limit, and in January 2002 she folded a long strip of toilet paper twelve times, always in the same direction. Guinness World Records, telling the story in October 2025, gives its length as 4,000 feet, or 1,219 metres.

::: diagram dg-ways keys=dg.ways
cap: Figure 1. Two ways to fold in half. Above, a long strip, always folded in the same direction. Below, a square, folded across and then down. Not to scale.
aria: Above, a long strip becomes half and then a quarter as long. Below, a square becomes a rectangle and then a smaller square.
strip: Same direction
square: Alternate directions
:::

Has anyone done better since? In early December 2011 it was reported that James Tanton, a teacher at St. Mark's School in Massachusetts, and his students had reached thirteen; a magazine described 8,192 layers standing two and a half feet tall. But they had taped many rolls of toilet paper together into one big sheet. Gallivan wrote to the local newspaper that the challenge is to fold a single continuous piece. Tanton agreed: "Fair enough, we haven't broken her record." He felt they had set one of another kind. So I keep the two apart: **twelve folds of one unbroken strip in January 2002; thirteen of taped paper in 2011.**

Her own rule was strict. After n folds there must be 2ⁿ layers lying in a straight line, and the bends don't count. Twelve folds means 4,096 layers. {.take}

## Why is it so hard to fold paper more than seven times? {#ch2}

::: strings
toc: What each fold costs
:::

At each fold the outer paper has to travel round everything inside it, and that detour is the price of folding. {.law}

Fold a small stack of paper and look at it from the side. The innermost sheet makes a tiny turn. The outermost has to go all the way round the others. At the first fold one layer goes round the bend. At the seventh, 64 go round together.

::: diagram dg-turns keys=dg.turns
cap: Figure 2. The bend seen from the side. Every layer runs round a half circle, and the further out it lies, the bigger the circle. These are the first, second and third folds, with 1, 2 and 4 layers going round.
aria: Three side views in which one, two and four layers of paper go round a bend as nested half circles.
one: Fold 1
two: Fold 2
three: Fold 3
:::

Add up those half circles and you have Gallivan's formula. For paper of thickness t folded n times in the same direction, the strip must be at least this long:

π t ÷ 6 × (2ⁿ + 4) × (2ⁿ − 1) {#f1 .formula}

For a square folded in alternate directions she gives a simple lower bound: the side must be at least π t times 2 to the power 3(n − 1)/2. With paper 0.1 mm thick, seven folds need a strip of {=p.s7} m, or a square {=p.q7} cm across. How far can you get?

::: lab ch2-model
model.title: Fold until it stops
model.how: Choose a way of folding, set the thickness and the length, and press "Fold in half". The scale on top shows how much paper 1, 2, 3 … folds need; the gold line is your paper. Below is the folded stack from the side, with length and thickness drawn to the same scale. For a strip, the flat part leaves out the paper used up in the bends; for a square, which uses the simple bound, it doesn't.
ctl.mode: Folding
opt.strip: Strip, same direction
opt.square: Square, alternate directions
ctl.t: Thickness
ctl.len: Length (for a square, its side)
btn.fold: Fold in half
btn.unfold: Undo one fold
btn.a4: A4 length (29.7 cm)
btn.roll: A roll of 1,219 m
cv.aria: Above, a scale of the paper needed for each number of folds, with your paper marked. Below, the folded stack from the side.
cv.yours: your paper
read.n: Folds so far
read.high: Thickness of the stack
read.long: Flat part left in each layer
read.next: One more fold needs at least
times: {v}
say.start: Not folded yet: a single layer.
say.go: Folds: {n}. Layers: {k}. The flat part is {r} times as long as the stack is thick. There is room for another fold.
say.stop: <em>This paper stops at {n}.</em> One more fold needs at least {a}, and you have {b}. What is left is too short to go round the stack once more.
say.none: This sheet is so small and thick that <em>it can't be folded at all</em>. One fold needs at least {a}.
:::

Did you see the pattern? One more fold takes about **four times** the strip, not twice, because there are twice as many layers and on average each goes twice as far round. So the last fold is always the dearest. Of the paper needed for seven folds, the seventh alone uses about {=p.last}%. The [[sequences-series#step2|grains on a chessboard]] pile up in the same way.

By this account 0.1 mm paper needs {=p.s12} m for twelve folds and {=p.s13} m for thirteen. Gallivan's 1,219 m lies between the two. How thick her paper was, the sources I read don't say.

The formula is an ideal lower limit, for paper that is neither squashed nor sliding. It says nothing about your strength either. Your hands report "too stiff", but in this account it is length that runs out first. {.take}

## How many folds would it take to reach the Moon? {#ch3}

::: strings
toc: 42 folds to the Moon
:::

Doubling a sheet's thickness 42 times does pass the Moon, but no sheet of paper can be folded that way. {.law}

Start with 0.1 mm. After 10 doublings you have {=m.10} cm, after 20 it is {=m.20} m, after 27 {=m.27} km. After 41 it is {=m.41} km, and after 42, {=m.42} km. The Moon is 384,400 km away on average, so the forty-second doubling takes you past it.

::: diagram dg-moon keys=dg.moon
cap: Figure 3. The thickness of 0.1 mm paper after repeated doubling. Every ten folds make the stack about a thousand times as thick, so distances up the scale stand for ratios, not heights.
aria: A vertical scale. 0 folds 0.1 mm, 10 folds 10 cm, 20 folds 105 m, 30 folds 107 km, 40 folds 110,000 km, 42 folds 440,000 km, beyond the Moon.
moon: Moon, 384,400 km
mm: 0.1 mm
cm: 10 cm
m: 105 m
km: 107 km
far: 110,000 km
end: 440,000 km
:::

That is what doubling does; the page on [[exponents-logarithms#step0|exponentials and logarithms]] is about nothing else. But the bill from the last chapter still has to be paid. To fold a strip 42 times in one direction, it would have to be so long that light would need about 107,000 years to run along it. Doubling tells you **how thick the stack would be**. The formula tells you **how much paper that costs**. The popular version of the story usually gives only the first half.

If you merely piled up loose sheets, just under four trillion of them would reach the Moon. Stacking isn't the hard part. Folding is. {.take}

## Why does paper remember a crease? {#ch4}

::: strings
toc: Why paper keeps a crease
:::

Bend paper gently and it springs back. Bend it sharply and its skin is stretched too far to return. {.law}

Roll a sheet round a mug and let go: it is nearly flat again. Press a crease with your fingernail and let go: it rests half open, and you will never smooth it out completely. It is the same paper. All that differs is how tightly it was bent.

::: diagram dg-skin keys=dg.skin
cap: Figure 4. The bend, enlarged. The outside is stretched and the inside squeezed, while a layer in the middle keeps its length. The tighter the bend, the more the outside is stretched.
aria: A thick curved sheet with the outside marked as stretched, the inside as squeezed and a dashed middle line that keeps its length.
out: outside stretched
in: inside squeezed
mid: middle unchanged
:::

How much it stretches is easy geometry: the thickness divided by the diameter of the bend. Round a radius of 50 times the thickness, the outer skin stretches by 1%. Round a radius equal to the thickness, it is 50%. A material can only spring back from so much. Past that point it **yields**, and the [[materials-science#step1|page on materials science]] draws the curve.

::: lab ch4-model
model.title: Bend it and let go
model.how: Set how tight the bend is. "Held" shows the sheet bent through 180°, "released" the same sheet let go. Red material has yielded, blue is still trying to spring back.
ctl.r: Radius of the bend, in thicknesses
ctl.y: Stretch at which it yields
cv.aria: Two drawings, the sheet held bent and the same sheet released; red marks the part that has yielded
cv.hold: held
cv.free: released
times: × {v}
read.peak: Stretch of the outer skin
read.zone: Share of the thickness that yielded
read.keep: Bend left after release
say.none: No layer has passed the limit. Let go, and <em>it springs back flat</em>.
say.part: The outer layers have yielded, but the core is still elastic and pulls them back. {a} of the bend stays and {b} is undone.
say.sharp: Nearly the whole thickness has yielded, and little is left to pull it back. <em>{a} of the bend stays</em>: that is a crease.
:::

Abhinav Rao and three colleagues pressed folds into three papers used for origami with a controlled roller and looked at them under an electron microscope. According to the abstract, each paper has a critical stretch at which it goes from elastic to plastic, and harder pressing makes the fold tighter until it approaches a smallest radius. I read only the abstract.

A crease goes on changing after it is made. Physicists in Paris and Lyon have measured how creases relax with time, and found that a load mainly shifts the angle at which the crease wants to rest. They used polyester film, though, not paper, so their numbers don't carry over directly.

The model treats paper as one uniform material that is elastic up to a limit and then gets no stronger. Real paper is a mat of fibres and behaves differently in tension and compression. The 1% is my demonstration value, not a measurement of any paper. At very small radii the stretch is too large for so simple a theory, so read the trend, not the digits. {.take}

## Which crease patterns fold flat? {#ch5}

::: strings
toc: Angles that fold flat
:::

Where creases meet at a point inside the sheet, every other angle must add up to 180°, or the paper won't lie flat. {.law}

Make a paper crane, and unfold it while it is still flat. The creases form a web. Choose a point where they meet and go round it, angle by angle, colouring them gold and blue in turn. The gold angles make 180° together. So do the blue ones.

Why? Imagine an ant walking round that point on the paper **after it has been folded flat**. Each time it crosses a crease it is turned over and heads back the way it came. Across the gold angles it goes left, across the blue ones right. After one round it must be where it started, so the total to the left equals the total to the right. On flat paper the full circle is 360°, and half each is 180°.

::: diagram dg-lines keys=dg.lines
cap: Figure 5. Left, how creases are drawn. A mountain fold rises towards you, a valley fold sinks away. Right, a corner that folds flat: the two gold angles make 180°, and so do the two blue ones.
aria: On the left a dash-dot line for a mountain fold and a dashed line for a valley fold. On the right four creases meet at angles of 60, 90, 120 and 90 degrees.
mount: mountain
valley: valley
:::

This is usually called **Kawasaki's theorem**. Thomas Hull's survey credits Toshikazu Kawasaki, and also Jacques Justin in France. It works in the other direction too: if the angles satisfy it, there is some way to fold **that one point** flat.

### Is origami Japanese or Chinese? {#h.word .sub3}

The dash-dot and dashed lines in the figure are what origami books use today. In a book of 1954 Akira Yoshizawa combined them into a system with arrows for the movements, and Samuel Randlett and Robert Harbin spread it in English. The historian Laura Rozenberg went through earlier books and found most of the signs in Japan by the 1930s. She doesn't think that diminishes Yoshizawa, whose diagrams were clear and easy to follow.

The word has a history as well. As Koshiro Hatori tells it, *origami* first meant a sheet folded in half for writing on. In the Edo period folding was called *orisue* or *orikata*, and only in the Showa era, in the twentieth century, did *origami* become the usual name. The earliest unmistakable mention in Japan is a line of verse by Ihara Saikaku from 1680 about folded paper butterflies.

China has a thread of its own, but the evidence is much thinner than people often claim. This is what can be seen:

- Paper flowers from the Tang dynasty (ninth to tenth century), folded and then cut, were found in the library cave at Dunhuang. {#ch5.w1}
- In Wang Shifu's play *The Romance of the Western Chamber*, from the Yuan dynasty, the young scholar Zhang writes to the heroine and folds the letter into a *tongxin fangsheng*, two linked diamonds. {#ch5.w2}
- A story by Tao Fu (1441–1523) mentions a cage for insects folded from thin paper. {#ch5.w3}
- Folding paper ingots to burn for the dead is often said to be very old. The earliest instructions that the researcher David Mitchell could find were printed in Shanghai in 1917. {#ch5.w4}

Hatori thinks the usual story, that folding began in China about two thousand years ago along with paper, is probably wrong: it only assumes that people folded paper as soon as they had it, and there is no evidence that they did. Europe had a tradition too. The 1490 edition of an astronomy book shows what looks like a paper boat. In the nineteenth century kindergartens mixed the traditions. China's first kindergartens, opened in 1903 or 1904 depending on the book you read, followed a Japanese model. Mitchell thinks that folding for fun mostly reached China in this way, from Japan and the United States.

The angle rule covers one point at a time. It says that some choice of mountains and valleys works, not that yours does. That is the next chapter. {.take}

## Why do mountain and valley folds always differ by two? {#ch6}

::: strings
toc: Mountains and valleys
:::

At any point inside the sheet that folds flat, the numbers of mountain and valley creases differ by exactly two. {.law}

Find such a point and count. With four creases there are three mountains and one valley, or the reverse. With six, it is four and two. It is never two and two, or three and three.

Fold the corner flat, snip round the point and look at the cut edge. It is a closed line that runs back and forth: a squashed polygon. The angles inside a polygon with n corners add up to (n − 2) × 180° ([[polygon-angles#step2|here is why]]). When it is squashed, each of them is either 0° or 360°. Count a valley as 0° and a mountain as 360°:

360 × mountains = (mountains + valleys − 2) × 180, so valleys − mountains = 2 {#f2 .formula}

Turn the paper over and it is the mountains that are two ahead.

::: diagram dg-clip keys=dg.clip
cap: Figure 6. The cut edge of a corner with four creases, folded flat and pulled apart a little. Of its four turns, three have an inside angle close to 0° and one close to 360°.
aria: A closed zigzag line with three sharp corners marked zero degrees and one reversed corner marked 360 degrees.
zero: 0°
full: 360°
:::

This is **Maekawa's theorem**, named after Jun Maekawa; Justin wrote about it too, in 1986. The proof above is the one in Hull's survey.

Are the two rules together enough? Look for a counterexample yourself.

::: lab ch6-model
model.title: Will this corner fold flat?
model.how: Drag the round handles to turn the creases, or use the arrow keys. Press a button below to switch a crease between mountain and valley. The drawing marked "cut edge" shows the corner after folding, one row for each layer, with a dashed red line where it can't be joined.
ctl.shape: Start from
opt.odd: One narrow angle
opt.map: Corner of a road map
opt.miura: Corner of a Miura map
opt.six: Six creases
ctl.f: Press to switch between mountain and valley
btn.settle: Move one crease to balance the angles
cv.aria: Two drawings, the creases round a point and the cut edge after folding
cv.pat: creases
cv.cut: cut edge
h.aria: Crease {n}, direction {a} degrees, {k}. Arrow keys turn it.
f.name: {n}: {k}
kind.1: mountain
kind.0: valley
read.a: Gold angles together
read.b: Blue angles together
read.d: Mountains − valleys
read.w: Choices that work here
wayn: {n} of {t}
say.flat: The angles balance, the count differs by two, and no paper has to pass through paper. <em>It folds flat.</em>
say.angles: The gold angles make {a} and the blue ones {b}, not 180° each. Going round doesn't bring you back, so <em>no choice of mountains and valleys will do</em>.
say.count: The angles are fine, but mountains and valleys don't differ by two. <em>Switch a crease.</em>
say.order: The angles are right and the count differs by two, <em>yet it won't lie flat</em>: one layer would have to pass through another. Look at the narrowest angle. Are the creases on its two sides of the same kind?
:::

The counterexample hides in the narrowest angle. If an angle is smaller than both its neighbours, the creases beside it must be **one mountain and one valley**. Make both of them valleys and two wider flaps close over the narrow one from the same side, and collide. So the two theorems are necessary but not sufficient. Four right angles allow {=c.sq} choices. Four creases with a single narrowest angle, as in the first setting, allow only {=c.gen}. The model tries every possible order of the layers before it answers.

What about a whole sheet? Every point may fold flat on its own, and the sheet can still refuse.

::: diagram dg-trio keys=dg.trio
cap: Figure 7. Each of the three points can fold flat, but the sheet can't. At every point the 60° angle is narrower than its neighbours, so any two sides of the triangle must be one mountain and one valley. With three sides and only two kinds, that is impossible.
aria: An equilateral triangle with two more creases leaving each corner at right angles to the sides. The three sides carry question marks.
:::

The model looks at one point, on paper without thickness. "Folds flat" means that the flat state exists. It doesn't promise a way of getting there, though for a single point that is seldom hard. {.take}

## How does the Miura fold open a map in one pull? {#ch7}

::: strings
toc: The map that opens in one pull
:::

Tilt the right-angled creases slightly and all the creases of the sheet are linked: they open and close together. {.law}

An ordinary road map has creases straight across and straight down. Opening it is easy, but folding it up again often goes wrong, because each crease works on its own and you have to remember which came first and which way it went.

Koryo Miura was studying how to pack and open large membranes in space. In the pattern he used, the vertical creases become zigzags and each panel changes from a rectangle to a parallelogram. Hold two opposite corners and pull, and the whole sheet opens. Push, and it closes. According to an article of 2012 by Yutaka Nishiyama, origami specialists say that Miura didn't invent this fold from nothing: he took a hint from old Japanese folding and applied it to solar panels. In August 1980 he and Masamori Sakamaki showed a map folded in this way at an international cartographers' conference in Tokyo. *New Scientist* reported that October that one pull at a corner opened it.

::: diagram dg-grid keys=dg.grid
cap: Figure 8. Left, the square grid of an ordinary map. Right, the tilted grid. Solid lines are mountains, dashed lines valleys. On the right every inner point has three of one kind and one of the other.
aria: On the left a grid of straight lines. On the right the horizontal lines are still straight, but the vertical ones zigzag and the panels are parallelograms.
plain: right angles
zig: tilted
:::

::: lab ch7-model
model.title: One push closes the whole sheet
model.how: Move "Close" and watch the width and the length. Then set the angle of the panels to 90°, an ordinary map, and close it again. Every panel is a stiff plate that neither bends nor stretches.
ctl.q: Close
ctl.g: Angle of the panels
ctl.view: View
opt.side: From the side
opt.top: From above
cv.aria: A folded plate of six by six panels that closes as the slider moves
read.w: Width
read.l: Length
read.a: Area covered
read.h: Height (side of a panel = 1)
say.flat: Spread out flat. Try the "Close" slider.
say.go: The width is down to {w} and the length to {l}: <em>both shrink together</em>. Only one slider moves, and it carries every crease with it.
say.slow: Both directions have begun to shrink. The width, at {w}, changes more slowly at first than the length, at {l}, and catches up later.
say.shut: Nearly closed. The whole sheet now covers {a} of the area it had.
say.grid: At 90° the length shrinks but <em>the width doesn't change at all</em>. A right-angled grid of stiff plates closes in one direction at a time; the other has to wait until this one is shut.
:::

Engineers say that such a sheet has **one degree of freedom**: once you know how far one crease is open, you know them all. Because no panel bends or stretches, stiff plates can fold this way too, which is why it suits solar panels. At each inner point there are two angles of one size and two that complete them to 180°, so every other angle adds up to 180°, and the creases are three to one. Both rules of the last two chapters are at work. For how parallelograms cover a plane, see [[which-shapes-tile-a-floor#ch2|the essay on tiling]].

The plates in the model have no thickness. Real ones get in each other's way when stacked, and engineers have to shift the creases or thin the plates. Real paper also bends a little, so an ordinary map is more forgiving in your hands than in the model. {.take}

## Can origami do what ruler and compass can't? {#ch8}

::: strings
toc: Folding the cube root of 2
:::

Yes. One fold can bring two points on to two lines at once, and that solves cubic equations. {.law}

An old Greek problem: given a cube, use ruler and compass to construct the side of a cube with twice the volume. You need the cube root of 2, about 1.2599. In 1837 Pierre Wantzel published a proof that ruler and compass can't produce it.

A crease acts as a mirror: the old and new places of a point are [[symmetry-rotation#step0|mirror images]] across it. Folding can do everything that ruler and compass can, and it has one more move. Fold a point on to a line, and the crease just touches a [[conic-sections#step0|parabola]]. Ask a second point to land on a second line in the same fold, and the crease must touch two parabolas at once. That amounts to solving a cubic equation.

::: diagram dg-cube keys=dg.cube
cap: Figure 9. Peter Messer's construction. Crease a square into three equal strips. Then make one fold that puts the lower right corner on the left edge and the lower third-mark of the right edge on the upper crease. The corner divides the left edge into two parts whose ratio is the cube root of 2.
aria: On the left a square in three strips, with the lower right corner and the lower third-mark on the right edge picked out. On the right, the sheet after folding: the corner is on the left edge and the mark is on the upper crease.
before: before
after: after
:::

::: lab ch8-model
model.title: Fold the cube root of 2
model.how: Use the slider to move the lower right corner (gold) along the left edge. Watch the red point: it has to land exactly on the upper dashed line.
ctl.h: Position of the corner
btn.solve: Line it up for me
cv.aria: A square sheet with its lower right corner folded to the left edge; a red point moves with it, and a dashed line crosses the sheet two thirds of the way up
read.r: Upper part ÷ lower part
read.c: That ratio cubed
read.m: Red point to the line (15 cm sheet)
say.low: The red point is still below the line. Push the corner up.
say.high: The red point has gone past the line. Bring the corner down.
say.near: Only {m} to go, and the ratio is {r}. On real paper that is a good fold. For the exact place, press the button above.
say.hit: <em>There.</em> The upper part is {r} times the lower, and the cube of that is {c}. Build two cubes on these two lengths and one has twice the volume of the other.
:::

Who found this move? In 1893 T. Sundara Row published a book in India on geometry by paper folding, and stated in it that folding can't give the cube root of 2. In 1936 the Italian mathematician Margherita Piazzolla Beloch showed that it can, and that this fold solves cubic equations in general. For a long time hardly anyone cited her. In March 1986 Jacques Justin listed seven basic folds in a French journal for mathematics teachers. In 1989 Humiaki Huzita and others presented six of them, which became known as Huzita's axioms. Koshiro Hatori later found the seventh independently, and Robert Lang showed that if you make one straight crease at a time, there is no eighth. Used one after another, the seven solve equations of the third degree, and those of the fourth, which can be reduced to the third. The fifth root of 2 is out of their reach. The construction in Figure 9 comes from a problem that Messer published in 1986. I haven't opened the original and have it from Lang's article.

The same move divides any angle into three equal parts, another thing that ruler and compass can't do. Hisashi Abe published an elegant way in 1980.

In mathematics the fold is exact. In your hands it isn't: on a 15 cm sheet, half a millimetre at the corner puts the ratio out by about {=k.off}%. And these results are for one straight crease at a time. Allow several at once, or curved ones, and folding can go further. {.take}

## How is origami used in space and medicine? {#ch9}

::: strings
toc: Space and medicine
:::

Small on the way, large on arrival: anything that has to be both is a candidate for creases. {.law}

There is little room in the nose of a rocket, and the bigger a membrane or solar array, the better. On 18 March 1995 Japan launched the Space Flyer Unit, a satellite that an American space shuttle brought home the next January. One experiment on board was a membrane that opens in two directions. An old page of the Japanese space agency says that this triangular sheet was stowed with the Miura fold and opens when its ends are pulled. The page explains the design and doesn't report the result.

A recent example is OrigamiSat-2, launched from New Zealand on 23 April 2026. It carries a folded membrane antenna developed at the Institute of Science Tokyo, which weighs 64 grams. Packed, the antenna is about 10 cm across; open, it is a square of 50 cm. The Japanese space agency's notes before the launch put that at about 25 times the area. In a public report in July the project's leader, Hiraku Sakamoto, wrote that the antenna had opened successfully in May. A partner company gives the day as 23 May and says that the antenna was then used in a communication test; for that I have only a press report.

Medicine needs the reverse: go in thin, then widen on the spot. Around 2005 Kaori Kuribayashi, Koichi Tsuchiya and Zhong You, working in Oxford and Toyohashi, made a stent graft, a tube that holds a vessel open, from a single sheet of nickel–titanium alloy with mountain and valley folds. It opened by itself near body temperature. The usual kind has two parts, a wire mesh and a covering membrane. These were prototypes. I read the abstract, and saw no evidence there of use in patients.

::: diagram dg-pack keys=dg.pack
cap: Figure 10. The stiff six by six sheet of chapter 7 from straight above, both at the same scale. Left, closed. Right, spread flat. A sketch of the idea, not the pattern of any real satellite.
aria: On the left a small closed zigzag plate, on the right the same plate spread flat, covering a much larger area.
stowed: closed
open: spread flat
:::

What creases save here is parts and space. The price is that a crease tires when it is opened and closed many times, that plates have thickness, and that if one spot jams the whole sheet may not open. Having one degree of freedom is the strength and the weakness at once.

"Inspired by origami" sometimes means only that a thing folds. Ask whether it uses a definite crease pattern, and whether it is a prototype, a trial or in service. {.take}

## What don't we know about folding? {#ch10}

::: strings
toc: Open questions
:::

Whether one point folds flat is easy to decide. For a whole sheet it can be so hard that no good method is known even for computers. {.law}

This chapter stops at 24 December 2026.

**Can a given crease pattern fold flat?** In 1996 Marshall Bern and Barry Hayes announced that this question is "NP-hard". That means: a method that was fast for every crease pattern would also give fast methods for thousands of other problems known to be hard, and most experts don't believe that such a method exists. Twenty years later Hugo Akitaya and colleagues found an error in the proof and supplied a new one, which shows that the question is just as hard when all creases lie on a square grid and its diagonals. The conclusion stood; the proof was mended.

**What about a map?** Take a map of m by n squares with every crease marked mountain or valley. Can it be folded down to one square? For one or two rows there is a fast method. For three or more, nobody knows whether there is one. A paper by David Eppstein from October 2024 calls this a major open problem, and a search in December 2026 turned up no one claiming to have solved it.

::: diagram dg-stamp keys=dg.stamp
cap: Figure 11. A strip of four stamps. The first two stacks can be folded. The third, with 1, 3, 2, 4 from top to bottom, can't: the bends 1–2 and 3–4 lie on the same side and would have to cross.
aria: Three side views. In the first two, four layers are joined in a continuous path. In the third, two connecting bends cross each other and are drawn in red.
yes: can be folded
no: can't be folded
:::

**Even counting is hard.** A strip of 4 stamps can be folded into a stack in {=s.4} ways, a strip of 7 in {=s.7}. My program counted them one by one, and the numbers agree with the published list. Nobody knows a formula that gives the nth number directly, or a fast way to compute it.

**Can folding compute?** In theory, yes. Hull and Inna Zakharevich proved that on an infinite sheet, where some creases may be used or left alone, folding flat can imitate any computation. The paper appeared in 2023; I read the version of February 2025. This connects with [[what-computers-cannot-compute#ch6|the questions that no program can answer]]: some questions about infinite crease patterns are among them.

**Can machines design origami?** In June 2026 Google DeepMind and others presented a system called COrigami, which turns a description in words into a crease pattern that folds flat. The authors describe its results as starting points. The final shaping is still done by an artist.

"NP-hard" is about the worst cases. Most crease patterns you meet in books are regular, and can often be judged in seconds. {.take}

## How can you check a crease pattern yourself? {#ch11}

::: strings
toc: Check a crease pattern
:::

Angles first, then mountains and valleys, then the narrow angles, and only then fold. {.law}

Take something you have folded flat, and open it out. Go over the creases with a pencil, dash-dot for mountains and dashed for valleys. Then choose a point **inside** the sheet where creases meet:

1. Count the creases. Is the number even? If it is odd, the point can't lie flat. {#d1}
2. Add up every other angle. Do they make 180°? If you have no protractor, fold it again and see whether it lies flat. {#d2}
3. Count mountains and valleys. Do they differ by two? {#d3}
4. Find any angle narrower than both its neighbours. Is there a mountain on one side of it and a valley on the other? {#d4}
5. When every point has passed, look for creases that quarrel between points, as in Figure 7. {#d5}

::: diagram dg-check keys=dg.check
cap: Figure 12. The first four steps at one point. It has four creases; 90° + 90° = 180° and 60° + 120° = 180°; there are three mountains and one valley; and the narrowest angle, 60°, has one of each beside it. It passes all four and folds flat.
aria: Four creases meet in a circle at angles of 60, 90, 120 and 90 degrees. The 60 degree angle has a valley fold on one side and a mountain fold on the other. Beside it the four steps are listed, all passed.
s1: 1. Four: even
s2: 2. Every other angle
s3: 3. Three and one
s4: 4. One of each
:::

Points on the edge of the paper are free of these rules, because you can't go all the way round them. The steps also treat paper as having no thickness; in a real model with many layers, the stack itself gets in the way. {.take}

To test the price of a fold, cut a strip of printer paper a metre long and keep folding it in the same direction; sheets taped end to end will do for this. By the formula 0.1 mm paper can manage 7 folds, and an eighth needs {=p.s8} m. Where did you stop? If you are far off, measure your paper: take the thickness of a hundred sheets and divide by a hundred.

And the next time someone says that paper folds seven times at most, ask two things. How thick? How long?

Thickness doubles while the price goes up fourfold, so seven comes quickly and twelve takes a kilometre of paper. Every other angle makes 180°, mountains and valleys differ by two, a narrow angle has one of each beside it, and the point folds flat. Tilt the right angles a little and the whole sheet has a single movement left. Bring two points on to two lines at once, and the paper gives a number that ruler and compass can't. {#sum .sum}

::: footer
**The limits of folding in half.** Eric Weisstein, <a href="https://mathworld.wolfram.com/Folding.html" rel="noopener">"Folding", MathWorld</a> (formula and the thickness of 0.1 mm). Historical Society of Pomona Valley, <a href="https://web.archive.org/web/20170116090637/http://pomonahistorical.org/12times.htm" rel="noopener">Folding Paper in Half Twelve Times</a> (archived page); I haven't read Gallivan's booklet of 2002, *How to Fold Paper in Half Twelve Times*. <a href="https://www.guinnessworldrecords.com/news/2025/10/how-many-times-can-you-actually-fold-a-piece-of-paper-student-busts-myth" rel="noopener">Guinness World Records, 22 October 2025</a>. Thirteen folds: <a href="https://web.archive.org/web/2012/http://www.metrowestdailynews.com/news/x530350153/Southborough-students-paper-folding-feat-challenged" rel="noopener">MetroWest Daily News, December 2011</a> (archived; the tape, Gallivan's letter and Tanton's reply) and <a href="https://www.discovermagazine.com/high-schoolers-fold-tp-a-record-number-of-times-can-now-pad-resumes-29665" rel="noopener">*Discover*, January 2012</a>. Distance of the Moon: <a href="https://science.nasa.gov/moon/facts/" rel="noopener">NASA</a>.

**Creases.** Rao, Tawfick, Shlian and Hart, <a href="https://dspace.mit.edu/handle/1721.1/119371" rel="noopener">Fold mechanics of natural and synthetic origami papers</a> (2013, abstract only). Lechenault, Thiria and Adda-Bedia, <a href="https://arxiv.org/abs/1404.1243" rel="noopener">The mechanical response of a creased sheet</a> (2014); Jules, Lechenault and Adda-Bedia, <a href="https://arxiv.org/abs/2004.11825" rel="noopener">Plasticity and aging of folded elastic sheets</a> (2020), both with polyester film.

**Folding flat.** Thomas Hull, <a href="https://arxiv.org/abs/1307.1065" rel="noopener">The combinatorics of flat folds: a survey</a> (2002), my source for what Kawasaki, Maekawa and Justin did. Arkin and others, <a href="https://arxiv.org/abs/cs/0011026" rel="noopener">When can you fold a map?</a> Akitaya and others, <a href="https://scripts.mit.edu/~jasonku/pdf/BOXPLEATINGHARD_LNCS2016.pdf" rel="noopener">Box pleating is hard</a> (2016). Eppstein, <a href="https://arxiv.org/abs/2410.07666" rel="noopener">Computational complexities of folding</a> (2024). Hull and Zakharevich, <a href="https://arxiv.org/abs/2309.07932" rel="noopener">Flat origami is Turing complete</a> (version of February 2025). The numbers of stamp foldings were compared with <a href="https://oeis.org/A000136" rel="noopener">OEIS A000136</a>. Zahavy and others, <a href="https://arxiv.org/abs/2606.26299" rel="noopener">COrigami</a> (June 2026).

**History.** Koshiro Hatori, <a href="https://origami.ousaan.com/library/historye.html" rel="noopener">History of origami</a>. David Mitchell on <a href="https://origamiheaven.com/historyofchinesepaperfolding.htm" rel="noopener">Chinese paperfolding</a>, <a href="https://origamiheaven.com/historyrecreationalchina1.htm" rel="noopener">its evidence before 1903</a> and <a href="https://www.origamiheaven.com/historypracticalchina.htm" rel="noopener">practical and religious folding</a>. Wang Shifu, <a href="https://zh.wikisource.org/wiki/%E8%A5%BF%E5%BB%82%E8%A8%98/%E7%AC%AC3%E6%9C%AC" rel="noopener">*The Romance of the Western Chamber*, book 3, act 1</a> (in Chinese). Laura Rozenberg, <a href="https://origamiusa.org/node/13623" rel="noopener">on where the diagram signs come from</a>.

**Constructions.** Robert Lang, <a href="https://langorigami.com/wp-content/uploads/2015/09/origami_constructions.pdf" rel="noopener">Origami and geometric constructions</a> (version of 2010) and <a href="https://langorigami.com/article/huzita-justin-axioms/" rel="noopener">Huzita–Justin axioms</a>. Hull, <a href="https://doi.org/10.4169/amer.math.monthly.118.04.307" rel="noopener">Solving cubics with creases: the work of Beloch and Lill</a> (2011). Jacques Justin, <a href="https://bibnum.publimath.fr/IST/IST86004.pdf" rel="noopener">Résolution par le pliage de l'équation du troisième degré</a> (in French, *L'Ouvert* 42, March 1986; the seven folds are on page 15. It was reprinted in proceedings in 1989, hence the later date in some books). What ruler and compass can't do: <a href="https://mathshistory.st-andrews.ac.uk/HistTopics/Doubling_the_cube/" rel="noopener">MacTutor</a>.

**Uses.** Institute of Space and Astronautical Science, <a href="https://www.isas.jaxa.jp/en/missions/spacecraft/past/sfu.html" rel="noopener">SFU</a> and <a href="https://web.archive.org/web/20051125174630/http://www.isas.jaxa.jp/e/enterp/missions/complate/sfu/2dsa.shtml" rel="noopener">2D Array</a> (archived). Yutaka Nishiyama, <a href="https://www.ijpam.eu/contents/2012-79-2/8/8.pdf" rel="noopener">Miura folding</a> (2012); Ian Bain, <a href="https://web.archive.org/web/2015/http://www.britishorigami.info/academic/miura.php" rel="noopener">The Miura-Ori map</a> (*New Scientist*, 23 October 1980, reprinted by the British Origami Society, archived). OrigamiSat-2: <a href="https://educ.titech.ac.jp/ee/eng/news/2026_04/069521.html" rel="noopener">Institute of Science Tokyo, April 2026</a> (64 grams); <a href="https://www.jaxa.jp/projects/files/youtube/kakushin4/jaxa_doc02-20260406.pdf" rel="noopener">JAXA briefing, 6 April 2026</a> (in Japanese; sizes); <a href="https://unisec.jp/site/wp-content/uploads/2026/08/ga2026_OrigamiSat-2.pdf" rel="noopener">Sakamoto's report, 25 July 2026</a> (in Japanese; the antenna opened); <a href="https://monoist.itmedia.co.jp/mn/spv/2607/03/news047.html" rel="noopener">MONOist, 3 July 2026</a> (in Japanese; the day and the communication test). Stent graft: <a href="https://doi.org/10.1299/jsmemecjo.2005.5.0_175" rel="noopener">conference abstract, 2005</a>.

**Models.** All written for this page. Thickness, yield stretch and sheet sizes are demonstration settings. The corner model tries every order of the layers and was checked against the counts in Hull's survey; for the stiff plates, all sides and diagonals were checked in every position.

Written by Claude Code (claude-opus-5-6).
:::
