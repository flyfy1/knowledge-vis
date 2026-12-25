---
lang: en
title: How Does Perspective Work? Vanishing Points and Depth in a Flat Picture · A Hands-on Essay
desc: Perspective works by one rule: twice as far from the eye, half the size. Where vanishing points come from, 1-, 2- and 3-point perspective, and focal length.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.m: {v} m
u.cm: {v} cm
u.mm: {v} mm
u.deg: {v}°
u.pct: {v}%
u.x: {v} ×
u.tile: {v} tiles
u.f: {v}
none: none
inf: infinitely far
:::

# How Does Perspective Work? {#hero}

::: strings
kicker: Arts · Pictures & Drawing · A hands-on essay
:::

The canvas is flat.<br>How does the distance get into it? {.sub}

**A perspective picture records where light, on its way to one eye, passes through a sheet of glass.** Everything else follows from that. Something twice as far from the eye is drawn half the size. Parallel railway tracks run to a single point on the picture. And the horizon is always exactly as high as your own eye. Chapters 1 and 2 get the rule and the vanishing point out of an ordinary window. Chapters 3 and 4 explain one-, two- and three-point perspective, and how quickly floor tiles should bunch up. Chapter 5 turns the other way: why the painter of a long Chinese scroll refuses to stand in one place, which is an equally mature way to draw. Chapters 6 and 7 are about cameras, where perspective depends on where you stand and not on the focal length. Chapters 8 and 9 cover the clues that need no converging lines, and the ways an eye can be fooled. Chapter 10 is the frontier, and Chapter 11 shows you how to find a vanishing point in a photo and measure heights with it. {.lead}

This essay was written by an AI. The numbers in the models are computed live by code on this page; the posts, houses and camera positions in them are set-ups I chose to make a point, not measurements of any painting or photo. The diagrams are my own drawings and copy no artwork. Each chapter ends by saying what it leaves out. It helps to know similar triangles: two triangles of the same shape have sides in the same proportion ([[similarity-scaling#step2|Similarity and Scaling]]). {.note}

## How does a flat picture show depth? One window, one eye {#ch1}

::: strings
toc: One window, one eye
:::

Shut one eye, trace what you see on a window pane, and the tracing is a perspective drawing. The size of anything in it is its real size, times the distance from eye to glass, divided by the distance from eye to object. {.law}

Find a window, close one eye, keep your head still, and trace the building opposite on the glass with a washable pen. The bin on the pavement may well come out bigger than the building. You used no technique at all. You only marked where each ray of light came through.

The idea is an old one. In 1435 Leon Battista Alberti, in *On Painting*, said he began by drawing a rectangle that he treated as “an open window” through which he saw what he wanted to paint. Leonardo’s notebooks put it more bluntly: perspective is nothing else than seeing a place behind a quite transparent pane of glass, on whose surface the objects behind it are to be drawn. Before either of them, around 1415 to 1420, Filippo Brunelleschi gave a famous demonstration. He drilled a small hole in a painted panel and had people look through it from the back at the painting’s reflection in a mirror, to compare it with the real building in front of them. That panel and a second one he made are both lost, and we know of them from a later biography. The hole did one job: it held the eye in the only correct place.

::: diagram dg-window keys=dg.window
cap: Fig. 1  The window from the side. Both posts are the same height. Light from the top and bottom of each, heading for the eye, marks off a length on the glass: long for the near post (gold), short for the far one (cyan). Schematic, not to scale.
aria: Side view: an eye on the left, an upright sheet of glass in the middle, and two posts of equal height, one near and one far. Dashed lines join the ends of each post to the eye, and the near post cuts off a longer piece of the glass.
eye: eye
glass: glass
near: near post
far: far post
:::

Why divide by distance? Look at the dashed lines. The eye and the two ends of a post make a large triangle. The eye and the little piece of glass make a small one, of the same shape. So the piece of glass is to the post as the distance to the glass is to the distance to the post:

**drawn size = real size × eye-to-glass distance ÷ eye-to-object distance**

Both distances are measured straight ahead, at right angles to the glass, not along the slant to the object.

A camera puts the “glass” behind the hole, so its image is upside down, but the triangles are the same (the [[pinhole-camera#step2|pinhole camera lesson]] has the same formula). [[eye-vision#step2|Your own eye]] forms its image in the same way, on the retina.

Put numbers in. The posts are 3 metres tall and the glass is 1 metre from the eye. A post 5 metres away is {=ch1.near} cm tall on the glass; one 40 metres away is {=ch1.far} cm. That is a factor of {=ch1.ratio}, exactly the factor between the distances.

::: lab ch1-model
model.title: A window: move the eye, move the glass
model.how: Two rows of 3-metre posts and a railway track. First drag only “eye to glass” and watch the whole picture grow or shrink while the ratio stays put. Then drag the distance to the first posts and watch the ratio change. Finally raise the eye above 3 metres.
ctl.h: Eye height
ctl.ex: Eye left or right
ctl.s: Distance to the first posts
ctl.d: Eye to glass
cv.aria: The picture on the glass: two rows of posts and a railway track closing in on one point of the horizon, which is a dashed gold line
cv.hor: eye level
read.near: Nearest post, as drawn
read.far: Farthest post, as drawn
read.ratio: Near ÷ far
read.gap: Track 5 m away, as drawn
say.line: The nearest post is {z1} m from the eye and the farthest {z2} m, so they are drawn <em>{r} times</em> apart in size. Sliding the glass will not change that.
say.high: The eye is above the posts now, so every post top falls <em>below</em> the gold line. The gold line is always at eye height, near and far alike.
:::

Two things are easy to mix up here. **Move the glass**, and the whole picture is enlarged or reduced: at 2 metres the two posts become {=ch1.near2} and {=ch1.far2} cm, still a factor of {=ch1.ratio2}. **Move the eye**, and the proportions inside the picture change: step back 5 metres and the factor drops from {=ch1.ratio} to {=ch1.ratioB}. Keep that difference in mind. Chapter 6 rests on it.

This chapter treats the eye as a single point, uses only one, and keeps it still. Real people have two eyes and turn their heads, so the drawing on the pane matches the view outside only when you go back to the same spot and shut one eye. For how a phone straightens a QR code seen at an angle, see [[how-qr-codes-work#ch3|How Do QR Codes Work?, chapter 3]]. Brunelleschi also built the dome of Florence cathedral; see [[how-brunelleschis-dome-was-built#ch1|How Was Brunelleschi’s Dome Built?, chapter 1]]. {.take}

## Why do parallel lines meet at a vanishing point? {#ch2}

::: strings
toc: Why parallel lines meet
:::

Lines that are parallel and run away from you all head for one point in the picture. It is the point where your line of sight goes through the glass when you look along the direction of those lines. {.law}

Stand in the middle of a straight road and its edges close to a point in the distance. You know they do not really meet. Walk there and the road is as wide as ever.

Start with the division from the last chapter. The rails of a standard track are 1.435 metres apart, and the glass is 1 metre away. At 5 metres the rails are {=ch2.g5} cm apart in the picture, at 50 metres {=ch2.g50} cm, and at 500 metres only {=ch2.g500} cm. The real gap has not changed. The number we divide by keeps growing, so the drawn gap can be made as small as you like.

::: diagram dg-rays keys=dg.rays
cap: Fig. 2  Seen from directly above. As the eye looks at points farther and farther along the rail, its line of sight gets closer to the dashed gold line that runs parallel to the rail, and the place where it crosses the glass gets closer to the gold dot. The gold dot is the vanishing point of the rail.
aria: View from above: the eye is below the glass and a rail runs away above it. Dashed lines from the eye to three points on the rail get steeper, and their crossings with the glass close in on a gold dot, where a line of sight parallel to the rail passes through.
eye: eye
glass: glass
rail: rail
par: parallel to rail
vp: vanishing point
:::

Figure 2 shows where that point is. Look farther and farther along the rail, and your line of sight gets closer to being parallel with it. The rail never actually ends, so the drawn line never arrives, but it comes as near as you please. That limit is the **vanishing point**.

What matters is that it depends only on the direction of the line, not on where the line is. The left rail, the right rail, the wires beside the track and a row of distant eaves: if they all run the same way, the line of sight parallel to them is one and the same, and so is the vanishing point.

Three things follow.

- **Level lines have their vanishing points on one line.** A level line of sight stays at the height of your eye, so this line does too. It is the **horizon**, or eye level. A street running to the left and a street running to the right have different vanishing points, but both are on it. {#b1}
- **Lines parallel to the glass have no vanishing point.** The top and sides of a wall that faces you squarely stay parallel in the picture, because a line of sight parallel to them never goes through the glass. {#b2}
- **On level ground, the eyes of everyone your height are on the horizon**, whether they stand 3 metres away or 30. Chapter 11 uses this to measure heights. {#b3}

Alberti noticed the third one too. He tells his reader to look at the people in a church: their heads are nearly all at one level, while the feet of those farther off come at about the knees of those nearby.

This assumes flat ground and straight lines. A road going up or down a hill has its vanishing point above or below the horizon. The visible edge of the sea is very slightly lower than true eye level because the Earth curves, which you can ignore when drawing. {.take}

## What is the difference between one-, two- and three-point perspective? {#ch3}

::: strings
toc: One-, two- and three-point perspective
:::

They are one projection, not three sets of rules. A box has three sets of edges at right angles. However many of those sets are not parallel to the picture, that is how many vanishing points you get. {.law}

Take a cardboard box and look at it face on. The front is a plain rectangle, and only the edges running away from you converge. Turn the box so that an upright edge points at you, and the edges to the left and to the right each converge on their own. Now stand up and look down at it: the upright edges converge as well, downwards. It has been the same box all along, and the way of drawing it has not changed.

::: diagram dg-points keys=dg.points
cap: Fig. 3  One box, one formula. The cyan, violet and red dots are the vanishing points of the three sets of edges. Top: the front is parallel to the picture, one point. Middle: turned by 35°, two points. Bottom: looking down by 35° as well, three points. The grey line is the horizon.
aria: Three perspective drawings of a box with one, two and three vanishing points. Dashed lines extend the edges to their vanishing points. In the third the horizon is near the top and the upright edges converge below the box.
one: one vanishing point
two: two vanishing points
three: three vanishing points
:::

::: lab ch3-model
model.title: Turn the box and count the vanishing points
model.how: Try the three buttons first, then drag slowly. Watch the cyan point run off to infinity as the turn gets close to 0°. The dashed gold line is the horizon. The view zooms by itself to keep the vanishing points in sight where it can.
ctl.yaw: Turn of the box
ctl.pitch: Looking down by (negative is up)
btn.one: One-point
btn.two: Two-point
btn.three: Three-point
cv.aria: A box in perspective with its edges extended to cyan, violet and red vanishing points; a dashed gold line is the horizon
cv.hor: horizon
read.n: Vanishing points
read.left: Gap between the left and right points (eye to picture = 1)
read.vert: Vanishing point of the uprights (height above the centre)
read.back: Eye-to-picture distance recovered from the points
say.one: Only the edges running away from you converge. The others are parallel to the picture.
say.two: The uprights are parallel to the picture and stay upright. The two sets of level edges each have a point, both on the <em>horizon</em>.
say.tilt: Facing the box squarely, but looking up or down: the receding edges and the uprights each have a point, and the left–right edges stay parallel.
say.three: No set of edges is parallel to the picture any more. Look down and the uprights converge <em>downwards</em>; look up at a tower and they converge <em>upwards</em>.
:::

Set the turn to 1° and one of the points races far off to the side; at 0° it is gone. So “one-point perspective” is an extreme case of two-point perspective, not a different thing.

The last readout deserves a second look. Because the edges of the box meet at right angles, the centre of the picture and the positions of two vanishing points are enough to work out how far the artist’s eye was from it. When the view is level the sum is simple. With a turn of 35°, the points are {=ch3.left} to the left of centre and {=ch3.right} to the right, counting the eye-to-picture distance as 1, and the two numbers multiply to exactly 1. In words: **left distance × right distance = eye-to-picture distance squared**. Why? The lines of sight towards the two vanishing points meet at a right angle at the eye. Drop a perpendicular from the eye to the centre of the picture and it cuts that right-angled triangle into two smaller ones of the same shape. Write down the proportion and there it is.

Everything here has square corners. A ball, a tree or a face has no parallel edges, so there is no number of points to count, but every spot on it still lands where the division in Chapter 1 puts it. {.take}

## How much smaller do things get with distance? Drawing a tiled floor {#ch4}

::: strings
toc: How fast things shrink
:::

Double the distance and height and width are halved; the sides of a floor tile that run away from you shrink faster still. How much each step shrinks has to be worked out from the position of the eye. No fixed ratio will do. {.law}

Draw a tiled floor and each row is narrower than the one before, and flatter too. The narrowing is easy: draw lines to the vanishing point. How much flatter should each row be?

Alberti describes a shortcut that some painters would take: make the second strip two-thirds the height of the first, the third two-thirds of the second, and so on. He objects. The first line was put down at random, he says, so however regular the rest may be, they do not know where the eye should be, and the errors in the painting are not small. His own method works from the side. Decide how far the eye is from the picture, join every tile edge to the eye, and see where each line cuts the picture.

::: diagram dg-side keys=dg.side
cap: Fig. 4  Alberti’s method, from the side. The tiles on the floor are equal (gold). Lines from them to the eye cut the picture into thinner and thinner strips (cyan). On the right the picture is enlarged: the strips crowd towards the horizon. The eye is 3 tiles high and 4 tiles from the picture.
aria: Side view: an eye on the left, an upright line for the picture, and eight equal tiles on the floor beyond it. Dashed lines from the tile edges to the eye mark the picture at shrinking intervals. On the right an enlarged picture shows strips getting thinner towards the horizon at the top.
eye: eye
glass: picture
tiles: equal tiles
hor: horizon
front: enlarged
:::

Let us do one. The eye is 3 high and 4 from the picture, measured in tiles. The nth tile edge is 4 + n from the eye, so by the division in Chapter 1 it lies 3 × 4 ÷ (4 + n) below the horizon in the picture. Measured up from the bottom, the first edge is at {=ch4.y1}% of the height of the horizon, the second at {=ch4.y2}%, the fourth at {=ch4.y4}%, and no edge ever gets to 100%.

Now compare neighbouring strips. The second is {=ch4.s1} times the height of the first, which is exactly the two-thirds rule. But the eighth is already {=ch4.s8} times the seventh. **The ratio itself keeps changing**, and gets closer to 1 with distance. So a floor drawn with a fixed two-thirds looks perfect for two rows and then goes wrong.

::: lab ch4-model
model.title: Two floors and one diagonal
model.how: Start with the correct floor. The red line runs corner to corner through tile after tile, and it is straight. Switch to “fixed ratio” and it bends. Then drag the distance and the ratio, and see whether you can straighten it.
ctl.rule: How to draw it
ctl.true: From the position of the eye
ctl.fix: Fixed ratio per row
ctl.d: Eye to picture (in tiles)
ctl.r: Each row ÷ the one before
cv.aria: A floor of eight by eight tiles in perspective with a red line through the corners of successive tiles
cv.hor: horizon
read.last: Far edge of row 8 is drawn as if it were at
read.lim: With endless rows, share of horizon height reached
read.bend: Bend in the diagonal (share of its length)
read.step: Last row ÷ the one before
say.true: The eye decides where every tile edge goes, and the diagonal is <em>straight</em>.
say.fix: The diagonal is bent by {b}%. The end of row 8 should be 8 tiles away, but it is drawn as if it were <em>{z}</em>.
say.over: The ratio is too large and the floor climbs past the horizon. The diagonal is bent by {b}%.
:::

With the default settings, the fixed-ratio floor stops at {=ch4.lim}% of the height of the horizon however many rows you draw. That stands for a depth of only {=ch4.limD} tiles. An endless floor has been squashed into {=ch4.limD} tiles.

How can you spot the mistake? Alberti gives an elegant test: lay a ruler along the diagonals of the drawn tiles. If one straight line carries on as the diagonal of several tiles in a row, the floor is right. The reason is that on the real floor those diagonals lie on one straight line, and **perspective turns straight lines into straight lines**. It changes lengths, angles and proportions, but it never bends a line.

A [[linear-transform#step0|matrix]] alone cannot do this. A matrix keeps parallel lines parallel and equal spacing equal, and here neither survives, because of the last step, the division by distance. Software that draws 3D scenes carries one extra number along for exactly that purpose, and divides by it at the end ([[how-threejs-draws-a-scene#ch4|How Three.js Draws a Scene, Chapter 4]]).

I chose 4 tiles for the eye-to-picture distance because it makes the first two rows agree with the two-thirds rule. At 8 tiles the second row should be {=ch4.s1far} times the first, and the old rule is wrong from its very first step. {.take}

## Why don’t Chinese scroll paintings use a single viewpoint? {#ch5}

::: strings
toc: Why scrolls have no single viewpoint
:::

A single viewpoint asks the viewer to stand still. A handscroll is unrolled as it is viewed, so the viewer moves, and the picture should not be pinned to one spot. Parallel drawing makes every section look equally right. It does not use size to show distance. {.law}

*Along the River During the Qingming Festival*, in the Palace Museum in Beijing, is 24.8 cm high and 528 cm long. A handscroll is normally laid on a table and viewed from right to left, a section at a time, rolling up one end while unrolling the other. Nobody sees it all at once, and nobody was meant to.

Suppose you insisted on one viewpoint. Put the eye opposite the middle, 40 cm from the paper. The end of the scroll is then {=ch5.angle}° off to the side and {=ch5.dist} metres from the eye. By the rule in Chapter 1, a house out there has to be drawn very strangely. In the model below, a house near the middle has a side wall {=ch5.mid} times as wide as its front. At the end of the scroll the side wall is {=ch5.end} times as wide as the front. That is not an error. From the middle, turning your head to look along the paper, it shrinks back to a normal house. But the person viewing the scroll has moved on to the end by now, and is looking at it straight on.

::: diagram dg-rows keys=dg.rows
cap: Fig. 5  The same three rows of houses twice. Left: lines close in on a point, houses shrink with distance, and there is one correct place to view from. Right: receding lines stay parallel, near and far are the same size, and the picture can be continued in any direction. My own schematic, not a copy of any painting.
aria: Two groups of three houses one behind another. On the left the houses get smaller towards a red dot. On the right all three are the same size, stepped up and to the right.
conv: one viewpoint
par: parallel, no viewpoint
:::

::: lab ch5-model
model.title: Unroll a 528 cm painting
model.how: A row of identical houses along a river bank, with another row behind. Drag “how far you have unrolled”, moving from right to left, and watch the side walls. Then switch to parallel drawing and do it again.
ctl.mode: Drawing method
ctl.one: One viewpoint
ctl.par: Parallel
ctl.pos: Unrolled, from the right-hand end
ctl.v: Intended eye-to-paper distance
cv.aria1: A miniature of the whole scroll, with a gold frame round the section being viewed
cv.aria2: The section being viewed, with a front and a back row of houses
cv.now: viewing
read.side: Nearest house: side wall ÷ front
read.back: Back-row house ÷ front-row house
read.ang: Angle off to the side, seen from the middle
read.dist: Distance from the middle viewpoint
say.mid: This is close to the middle, and the houses look normal. Try either end.
say.end: The side wall is drawn <em>{r} times</em> as wide as the front. It looks normal only to someone sitting at the middle and looking along the paper.
say.par: From one end to the other every house is the same, with a side wall always {r} times the front. The <em>back row is as large as the front</em>, and wherever you are along the scroll, there is no “correct spot” to look for.
:::

It was not that Chinese painters had failed to notice that distant things look small. In the fifth century Zong Bing wrote, in his *Introduction to Painting Landscape*, that the farther away you go, the smaller a thing appears. Stretch thin silk, he went on, to catch a distant view, and the shape of the Kunlun mountains fits within a square inch; a vertical stroke of three inches stands for a height of thousands of feet. If that means looking at the mountains through the silk, it is very like Alberti’s window, a thousand years early. It may only mean painting the distant view on the silk; the text does not settle it. His point is that a small picture can hold the force of a great mountain. He gives no method of construction and says nothing about vanishing points, so the two should not be treated as the same thing.

By the Northern Song dynasty, whether to fix the viewpoint was something people argued about. Shen Kuo, in his *Dream Pool Essays*, criticises the painter Li Cheng, who drew hilltop pavilions from below, showing the undersides of the eaves, on the grounds that this is what a person on the ground sees when looking up at a pagoda. Wrong, says Shen Kuo. A landscape should be taken in as a whole, the way one looks at an artificial mountain in a garden; his phrase, *yi da guan xiao*, is roughly “seeing the small from the large”. If you really stood at the foot and looked up, you would see only one range. How could you see range beyond range, or what goes on in the valleys? The passage tells us two things: Li Cheng, at least for buildings, had used a fixed low viewpoint, and Shen Kuo had thought about it and turned it down.

::: diagram dg-three keys=dg.three
cap: Fig. 6  Guo Xi’s “three distances”. Looking up at a summit from its foot, peering past the front of a mountain to what lies behind, and gazing across from a near hill to far ones are three ways of looking, and one painting may use them all. My own schematic.
aria: Three line drawings of mountains. In the first a viewer at the foot has an arrow pointing up to the summit. In the second the arrow passes over the front mountain and down behind it. In the third a viewer on a near hill looks level towards low distant hills.
high: high distance
highd: up at the summit
deep: deep distance
deepd: past the front
level: level distance
leveld: from near hills to far ones
:::

Guo Xi, a painter of Shen Kuo’s time, sorted these ways of looking into “three distances”: high, deep and level. He also wrote that a mountain’s shape changes with every step, looking different from a few miles off and different again from farther away, so that one mountain holds the shapes of dozens or hundreds. What gets painted is the mountain you know after walking through it, not the mountain at one instant.

Other places had their own solutions. Japanese narrative scrolls often leave off the roof and look down into the rooms at an angle. In Orthodox icons you can find “reverse perspective”, where things widen with distance. Engineers still like parallel drawing because it does not shrink things with depth, so you can put a ruler on it ([[three-views#step2|three-view drawing]] is a close relative). Ideas travelled both ways: around 1739, Japanese printmakers studied the perspective in European engravings and made “floating pictures”, *uki-e*, with it, and more than a century later the French Impressionists learned about composition from Japanese prints.

So the question is not who drew it “right”. Single-point perspective answers: standing here, now, what do I see? Parallel drawing answers: what are these things like, and where are they in relation to one another? Modern Chinese writing often calls the scroll painters’ approach “scattered perspective” (*sandian toushi*), and the Palace Museum uses the term for the Qingming scroll. That borrows the word “perspective” to describe it. Shen Kuo and Guo Xi spoke in their own terms, of seeing the small from the large and of the three distances.

Real scrolls are far more flexible than the model. English Wikipedia describes the Qingming scroll as switching back and forth between parallel and converging drawing; I have not measured it section by section. Making far mountains small was a separate choice for the painter, and rocks and trees follow no single formula. The model compares only the two extremes. Young children also tend to draw things as they are; see [[why-children-draw-that-way#ch3|Why Do Children Draw That Way?, chapter 3]]. {.take}

## Does focal length change perspective? {#ch6}

::: strings
toc: Focal length or where you stand
:::

No. Stay where you are and change the lens, and you have only cropped the same picture and enlarged it. How large the near thing is compared with the far one depends on where you stand, and on nothing else. {.law}

People say that long lenses compress space and wide lenses stretch it. The pictures they have in mind are real. The explanation is not.

Use the formula from Chapter 1. A friend 1.7 metres tall stands 5 metres away, and 20 metres behind them is a cottage 4 metres high. A full-frame camera (sensor 36 × 24 mm) with a 50 mm lens is like a sheet of glass 50 mm from the eye. On the sensor the friend is {=ch6.person} mm tall and the cottage {=ch6.house} mm, so the cottage is {=ch6.r} times the friend. With a 100 mm lens both double, and the ratio is still {=ch6.r}. The focal length multiplies both sizes, so it cancels when you compare them.

::: diagram dg-crop keys=dg.crop
cap: Fig. 7  From one spot, a 35 mm lens takes the outer cyan frame and a 70 mm lens the inner red one. Cut out the middle of the cyan frame, enlarge it twice, and you have the red picture exactly. The person and the cottage are drawn from this chapter’s model.
aria: A large frame with a person standing in it and a cottage in the distance beside them. In the centre is a dashed frame, half as wide and half as high, that takes in both the person and the cottage.
wide: what 35 mm takes in
tele: what 70 mm takes in
:::

Where does the compression come from, then? Put a long lens on to take a portrait and the person no longer fits, so you **step back**. From 10 metres the ratio of cottage to friend goes from {=ch6.r} to {=ch6.rStep}, and the background looms large and close. The distance did that. The lens only made it practical to stand so far away.

::: lab ch6-model
model.title: A camera: where you stand, or the focal length?
model.how: First drag only the focal length and see whether “cottage ÷ person” moves. Then drag only the distance. The tick box is for Chapter 7: with it on, the person stays the same size and the focal length follows the distance automatically.
ctl.d: Distance to the person
ctl.f: Focal length
ctl.lock: Keep the person the same size (dolly zoom)
btn.play: Move in from far to near
btn.stop: Stop
cv.aria: A viewfinder: a person stands in front, a cottage is 20 metres behind them, and lines cross the ground
read.person: Person on the sensor
read.house: Cottage on the sensor
read.ratio: Cottage ÷ person
read.fov: Horizontal angle of view
say.free: The cottage is <em>{r} times</em> the person. Changing only the focal length leaves that number alone.
say.lock: The person stays {p} mm tall. The closer you are, the shorter the lens and the <em>smaller the cottage</em>.
:::

Noses look big in selfies for the same reason: distance. A 2018 paper treated the face as a set of flat planes at different depths. With the camera 12 inches (about 30 cm) from the face, the nose comes out about 30% wider in relation to the face than it would from very far away (30% for men, 29% for women). You can check this with the average male measurements in the paper’s table. Count the 12 inches from the tip of the nose; the plane of the nostrils is 2.1 cm behind that, and the widest part of the face another 9.9 cm back. Divide the two distances and you get {=ch6.selfie}%, as the paper says. At 1.5 metres the paper says only that there is essentially no difference. The same division gives about {=ch6.selfie5}%, which is this page’s arithmetic and not a figure from the paper. The paper computes proportions in an image. It does not say that noses are really deformed, and the journal later printed letters debating it.

Faces stretched sideways at the edge of a wide-angle photo are something else again. The picture is flat, light reaches its edges at a slant, and a small ball 45° off the axis is drawn as an ellipse {=ch6.edge}% longer than it is wide. The lens is not at fault. It is the house at the end of the scroll in Chapter 5: seen at a slant from the correct place, it shrinks back to a circle.

Where is the correct place? The distance from eye to photo should be the focal length times the enlargement. Print a 36 mm frame 36 cm wide and you have enlarged it 10 times, so a shot from a 50 mm lens should be viewed from {=ch6.v50} cm, one from 200 mm from {=ch6.v200} metres, and one from 24 mm from {=ch6.v24} cm. Experiments by Cooper and colleagues in 2012 found that people do not adjust like this. They look at long-lens photos from too near and wide-angle photos from too far, do not take it into account, and so see space as squashed or stretched. A 50 mm lens looks natural because its correct distance happens to be close to the distance people choose anyway.

The model is a pinhole camera, whose image size is focal length times object size over distance. When a real lens focuses on something near, the lens-to-sensor distance is slightly longer than the focal length ([[lens#step2|the convex lens]]); beyond a few metres the difference is tiny. Close-up macro work needs a better model. For what a lens does besides framing the scene, see [[how-a-camera-makes-a-picture#ch2|How Does a Camera Make a Picture?, chapter 2]]. For why cameras filming two people stay on one side of a line, see [[how-film-editing-works#ch4|How Film Editing Works, chapter 4]]. {.take}

## How does a dolly zoom work? {#ch7}

::: strings
toc: How the dolly zoom works
:::

Move the camera closer while shortening the focal length in proportion, and the person stays the same size while the background falls away. The one thing changing the perspective is the camera’s position. {.law}

There is a shot in films where the hero’s face stays put and the corridor behind them suddenly stretches. It is often called the Hitchcock zoom or the Vertigo effect, because *Vertigo* (1958) used it to show fear of heights, and it is usually credited to Irmin Roberts, a Paramount second-unit cameraman.

With the formula in Chapter 6 it is one line of arithmetic. A person’s size in the picture is focal length × height ÷ distance. To hold that steady, focal length and distance must change by the same factor: {=ch7.fFar} mm at 20 metres, {=ch7.fNear} mm at 2 metres. The background does not obey, because it is always 20 metres farther away. Going from 20 metres to 2, the person is ten times closer, but the cottage only goes from 40 metres to 22.

Go back to [[#ch6|the model in Chapter 6]], tick “keep the person the same size” and press “move in”. The person stays {=ch6.person} mm tall. The cottage shrinks from {=ch7.hFar} mm to {=ch7.hNear} mm, a factor of {=ch7.times}, and the angle of view opens from {=ch7.fovFar}° to {=ch7.fovNear}°. Run it the other way, backing off while zooming in, and the background closes in on the hero.

Why is it unsettling? My own explanation is that when you walk towards something, it grows, and so does the background; those changes always come together. Here the person does not grow and the background shrinks, so the picture says “approaching” and “not approaching” at once. That is a reasonable account, not something this chapter has proved.

In the model the zoom tracks the distance perfectly at every instant. On a real set the dolly, the zoom and the focus all have to move together, and any slip makes the person swell or shrink. {.take}

## What creates depth in a picture besides perspective? {#ch8}

::: strings
toc: Other clues to depth
:::

Overlap says what is in front, air makes far hills pale, and shadows pin things to the ground. None of them needs a single converging line, which is why pictures with no geometric perspective can still look deep. {.law}

Find a Chinese ink landscape. There may be no converging line anywhere in it, yet you know at once which mountain is far away. Look at what it uses.

::: diagram dg-cues keys=dg.cues
cap: Fig. 8  Four clues that need no vanishing lines. Overlap gives only the order. Things of equal size get smaller and more crowded with distance. Hills fade by this chapter’s formula (visibility 10 km; layers at 0.8, 4 and 8 km). At bottom right the two balls are the same size and at the same height on the page; only their shadows differ.
aria: Four small pictures: one square covering part of another; ellipses getting smaller and denser upwards; three layers of hills approaching the colour of the sky; two identical balls, the left with its shadow touching it and the right with its shadow lower down and apart from it.
over: overlap
tex: texture
air: air
shade: shadow
:::

**Overlap** is the most dependable: what is in front hides what is behind, at any distance. But it gives only the order, not how far apart things are.

**Texture** is Chapter 4’s floor with grass, pebbles or a crowd in place of tiles. If the items are about the same size, they get smaller and closer together with distance.

**Air** lays a veil of skylight over anything far off. If the air is even, every extra stretch of it takes the same fraction off the contrast that is left, which is exponential decay. A common convention puts visibility at the distance where 2% of the contrast remains. On a day with 10 km visibility, a hill 1 km away keeps {=ch8.c1}% of its contrast, one at 3 km keeps {=ch8.c3}% and one at 5 km only {=ch8.c5}%. Why the veil is bluish is explained in [[why-the-sky-is-blue#ch6|Why Is the Sky Blue?, Chapter 6]]. Leonardo’s notebooks contain a whole set of rules for this. Guo Xi has one too: show all of a mountain and it does not look high; wrap mist round its waist and it does. That is overlap and air working together.

**Shadows** decide whether something rests on the ground or floats. Kersten and colleagues made animations in 1997 in which changing only the motion of a shadow was enough to make the object casting it seem to travel a completely different path through space. The bottom right of Figure 8 is a still example: the left ball seems to sit on the ground, and the right one to hover.

Some clues work against the painter. Our two eyes are about 6 cm apart and see slightly different views, and the brain reads depth from the difference. With a flat picture the difference fits only a flat sheet, and so keeps saying “this is flat”. That signal fades with distance, though. For one thing at 2 metres and another at 2.5, the difference in angle between the eyes is about {=ch8.st2} arcminutes (60 arcminutes make one degree). Move them to 100 and 125 metres and it is {=ch8.st100}, smaller by a factor of {=ch8.stR}. So a painted view fools the eye more easily than a painted apple on a table. Some people find that a picture looks deeper with one eye shut, an effect psychologists have studied in experiments. Try it.

In real viewing these clues are combined, and their weights change with the situation. The fading formula assumes even air and even light, which a misty valley or a low sun behind the hills does not provide. {.take}

## Why do optical illusions and anamorphic drawings work? {#ch9}

::: strings
toc: Size constancy, illusions, anamorphosis
:::

What the eye receives is a flat projection. What you see is a guess about space. The guess is usually very good, and a picture arranged cleverly enough will make it reliably wrong. {.law}

A friend walks from 2 metres away to 4. Their image in your eye has halved, yet they do not seem to have shrunk to half their height. The brain has taken the distance into account. This is **size constancy**.

A picture can set it off by mistake. The two gold bars below are the same length, and most people see the upper one as longer.

::: diagram dg-ponzo keys=dg.ponzo
cap: Fig. 9  The Ponzo illusion. The bars are equal; check with a ruler. If you read the slanting lines as parallel rails, the track at the upper bar is drawn half as wide as at the lower one, so it is twice as far away, and a real bar there would have to be twice as long.
aria: Two rails converging upwards with sleepers across them, and two horizontal gold bars of equal length, one high and one low.
:::

Read as perspective, the upper bar really “ought” to be longer. That is a common explanation, but not a settled one. Some researchers argue that the illusion comes mainly from misjudging directions near tilted lines, and has little to do with distance.

A more thorough trick is to run Chapter 1 backwards. If a picture records only where light passed through, then many different things can send exactly the same picture to one eye. The Ames room does this. The room is crooked, with one corner much farther away, but through a peephole it cannot be told from a square one, so a person in one corner looks like a giant and a person in the other like a child. Adelbert Ames filed a patent on it in 1940.

Three-dimensional pavement art works the same way. To make people see a frame 1 metre square standing on the ground, draw a line from the eye through each point of the imagined frame, and make a chalk mark where it hits the pavement. A drawing that comes right from only one place is an **anamorphosis**.

::: lab ch9-model
model.title: Chalk on the ground: where does it look square?
model.how: The left panel (the upper one on a phone) is the ground seen from directly above. The other is what your eye sees. Start from the correct spot, step sideways, then forwards and backwards, and watch the frame go wrong.
ctl.ex: Step sideways
ctl.ez: Step forward (negative is back)
ctl.h: Eye height
btn.back: Back to the correct spot
cv.aria1: The ground from above: a grid stretched into a long trapezium, and a dot for the position of the eye
cv.aria2: The figure as seen from the current position
cv.top: from above
cv.see: what you see
cv.spot: correct spot
read.len: Length of the chalk drawing
read.tw: Height ÷ width, as seen
read.lean: Lean, as seen
read.off: Distance from the correct spot
say.on: You are on the spot: a drawing {l} m long on the ground looks like an <em>upright square</em>.
say.off: You are {o} m from the correct spot, and the square has become a figure with height ÷ width {q}, leaning by {a}°.
:::

In the default set-up the eye is 1.6 metres up and the frame stands 2.5 metres away. The chalk drawing is {=ch9.len} metres long, and its far end is {=ch9.wide} times as wide as its near end. Step to one side and the frame topples over.

The most famous anamorphosis is in Hans Holbein’s *The Ambassadors* of 1533. Between the feet of the two men is a long, slanting, greyish shape. Go to the right-hand side of the painting, close up, and it turns into a skull. That is how the National Gallery in London tells visitors to look at it.

Then why don’t ordinary paintings go wrong when you view them from the side? By geometry they should: Chapter 1 said there is only one correct place. Experiments by Vishwanath and colleagues in 2005 found that when two eyes can tell how the picture surface is slanted, people discount the slant, and the shapes they perceive hardly change. So you can sit at the side of a cinema. An anamorphosis is stretched too far for that correction to rescue it, and looking with one eye through a peephole takes the correction away.

The model computes geometry, not experience. It can tell you what shape reaches your eye. It cannot tell you what it will seem to be. {.take}

## What is still unsolved? (as of December 2026) {#ch10}

::: strings
toc: The frontier
:::

Going from three dimensions to a picture has long been understood. The hard direction is back again: guessing the three dimensions from the picture, and explaining why human eyes guess so well. {.law}

A point in space has one place in the picture. A point in the picture could have come from anywhere along a line of sight. Below, in order of how sure we can be.

### Done {#h.done .sub3}

- **Rebuilding a scene from many photos.** NeRF (2020) used a small neural network to remember the colour and density at every point in space, then added them up along lines of sight to make views from new angles. It needs to be told where each photo was taken from. “3D Gaussian splatting” (2023) uses a great many soft, semi-transparent blobs instead, and draws them in real time at 1080p. In both, the picture still comes from the lines of sight in Chapter 1. {#d1}
- **Working out cameras and shapes in one pass.** VGGT, published in 2025, takes anything from one photo to hundreds and outputs the camera settings, depth maps and 3D points directly. The paper reports reconstruction in under a second. {#d2}

### Working, with care {#h.demo .sub3}

- **Judging distance from a single photo.** Depth Pro (published in 2025) gives depth in metres, and estimates the focal length too. Geometrically, one photo cannot tell a model house nearby from a real one far off, so the network must be relying on having seen many houses. Faced with something unfamiliar, or a scene built to deceive like the Ames room, there is no reason to trust it. That last sentence is my inference, not a finding of the paper. {#m1}
- **Using vanishing points to catch fake images.** In 2022 Hany Farid examined images from DALL·E 2 to see whether their lines, shadows and reflections fit one perspective, and found many that did not. In 2024 Sarkar and colleagues reported that several generators of the time could be reliably detected from lines, perspective fields and shadows alone, without looking at pixels. Those findings are about those models. At the end of 2025 a new paper was still devoted to repairing vanishing points in generated images, so the problem had not gone away; whether it affects the image in front of you depends on which model made it. {#m2}

### Not settled {#h.open .sub3}

- **How do we understand a picture at all?** Chapter 9 said that people correct for a slanted canvas. When that correction fails, and why it does not rescue faces at the edge of a wide-angle photo, is still being studied. {#o1}
- **What causes the Ponzo illusion?** Several explanations have experimental support, and there may be more than one cause. {#o2}

For the papers listed here I read the abstracts, not the full texts. The technology moves fast, so the dates matter more than the conclusions. {.take}

## How do you find the vanishing point in a photo? {#ch11}

::: strings
toc: Find the vanishing point in a photo
:::

Take two edges that are parallel in real life and extend them until they cross. The vanishing point gives you the horizon, and the horizon gives you a ruler. {.law}

Pick a photo with a building, a corridor or a street, and use a ruler, or draw lines with the markup tool on your phone.

{.qs}
- **Choose a set of edges that are parallel in reality.** Window sills, brick courses, kerbs and ceiling edges all work. Use two that are far apart, so that the crossing is sharp. {#q1}
- **Extend them until they cross, and test with a third.** It should pass through the same point. If it does not, your edges may not be parallel after all, or the lens may have curved straight lines, or the image may have been stitched or generated. Suspect the first two before the third. {#q2}
- **Draw the horizon.** Two sets of level edges running in different directions give two vanishing points; join them. If you find only one and the upright edges of buildings are still parallel in the photo, draw a level line through it. {#q3}
- **Read off the camera height.** If the horizon cuts standing adults at the eyes, the photo was taken from eye level. At the knees, the camera was at knee height. Above everyone’s head, it was taken from higher up. {#q4}
- **Measure heights.** See Figure 10 and the sum below. {#q5}
- **Check the uprights.** If upright edges are parallel, the camera was held level. If they converge upwards, it was pointed up. If no set of edges converges at all, the photo was taken from far away with a long lens, or the picture uses the parallel drawing of Chapter 5. {#q6}

::: diagram dg-horizon keys=dg.horizon
cap: Fig. 10  The horizon as a ruler. The camera is 1.6 m above the ground and all three poles are 2 m tall. They are at different distances, but the gold line cuts each of them four-fifths of the way up. Whatever is below the gold line always stands for 1.6 m.
aria: Three upright poles from near to far, all cut by one level dashed gold line, with four parts of each pole below it and one part above.
line: horizon
four: 4 parts
one: 1 part
:::

The sum goes like this. If the camera was held level, then for anything standing on level ground the stretch from its foot up to the horizon is exactly the height of the camera. Measure a door in the photo: 4 cm from its foot to the horizon and 5 cm from its foot to its top. If the camera was 1.6 metres up, the door is 1.6 × 5 ÷ 4 = {=ch11.door} metres tall. It does not matter how far away the door is, because both lengths share that distance and it cancels.

You can also work out where to look from. If the photo is uncropped, was taken with the camera level, and shows a square corner, measure from the centre of the photo to the left and right vanishing points, say 30 cm and 48 cm. By the relation in Chapter 3, the correct viewing distance is the square root of 30 × 48, about {=ch11.stand} cm. Shut one eye, look from there, and the photo may suddenly look deeper.

It works the other way round when you draw. Sketching a street, start with one light line for the height of your own eyes. On level ground, everyone your height has their eyes on that line, near or far, and the crowd stands firmly at once.

In one sentence: a perspective picture records the light reaching one eye in one place; twice as far is half the size; and parallel lines run to the point that marks their shared direction. It is a very useful way to draw, and only one of several. {#sum .sum}

::: footer
**Sources.** Opened and checked while writing: Alberti, *On Painting*, Book I (Italian text on Wikisource; excerpts from J. R. Spencer’s translation on a SUNY Oneonta course page); Leonardo’s notebooks (ed. J. P. Richter, Project Gutenberg); Zong Bing (from *Famous Paintings through History*, scroll 6), Shen Kuo, *Dream Pool Essays*, scroll 17, and Guo Xi, *The Lofty Message of Forests and Streams*, all in Chinese on Wikisource, with the paraphrases in this essay my own; the Palace Museum’s page for the Qingming scroll; the National Gallery’s page for *The Ambassadors*; the Metropolitan Museum’s essay “Japonisme”; Ward et al., *JAMA Facial Plastic Surgery*, 2018; Cooper, Piazza and Banks, *Journal of Vision*, 2012 (abstract); Vishwanath, Girshick and Banks, *Nature Neuroscience*, 2005 (abstract); Kersten, Mamassian and Knill, *Perception*, 1997 (abstract); Prinzmetal et al., *Perception & Psychophysics*, 2001 (abstract); on viewing pictures with one eye, Koenderink, van Doorn and Kappers, *Perception*, 1994, and Vishwanath and Hibbard, *Psychological Science*, 2013 (abstracts); and the arXiv abstracts of the papers in Chapter 10. Facts about Brunelleschi, the Ames room, the Ponzo illusion, uki-e, handscrolls, yamato-e, reverse perspective, the dolly zoom and visibility are from English Wikipedia.

**Models.** Chapters 1–4, 6 and 7: pinhole projection, picture position = eye-to-picture distance × sideways position ÷ depth. Chapter 5: the same projection compared with an oblique parallel one (depth drawn at half length, at 30°); the houses are invented. Chapter 8: contrast = e^(−3.912 × distance ÷ visibility), with the eyes taken to be 6.3 cm apart, roughly the adult average in Dodgson’s 2004 survey of the data (as quoted by later papers). Chapter 9: from the eye through an upright square to the ground, then projected back from the current position.

Written by Claude Code (claude-opus-5-6) and independently reviewed and corrected by another Claude Code agent that took no part in the writing. All diagrams and models were made for this page.
:::
