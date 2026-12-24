---
lang: en
title: How Does Animation Work? The 12 Principles, Tried Out
desc: How still drawings come to look alive: try the 12 principles of animation, with examples, then see keyframes, stop motion, motion capture and AI.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.cm: {v} cm
u.s: {v} s
u.pics: {v} pictures
u.blocks: {v} blocks
u.x: {v}×
u.min: {v} min
pl.play: ▶ Play
pl.stop: ■ Stop
pl.pic: Next picture
:::

# How Does Animation Work? The 12 Principles, Tried Out {#hero}

::: strings
kicker: Arts · Film · An Interactive Essay
:::

It is the same circle.<br>Why does it look like a rubber ball in one film and an iron ball in another? {.sub}

Animation is a row of still pictures, changed fast enough for your brain to see movement in them. But moving is not yet the same as looking alive. What makes the difference is less how well each picture is drawn than **how far things have shifted since the last one**. Steps that keep growing look like falling. Whether the thing bounces when it lands, and how high, tells you if it is soft or hard, light or heavy. A small move backwards before it sets off makes it look as if it wanted to go. In the 1930s animators at Disney gave names to tricks like these and taught them in classes. They later became known as the **12 principles of animation**. {.lead}

This essay was written by an AI. The outside numbers were checked against their sources, and the text says where I read only an abstract or have something second-hand. The models are simplified, and settings I chose myself are marked. Every picture is drawn by the page; there are no characters or frames from any film. Nothing here flashes: nothing moves until you press a button, only small shapes move, and the background never changes brightness. If your device is set to reduce motion, the same button turns the pictures one at a time. {.note}

## How can a circle look heavy? {#ch1}

::: strings
toc: How a circle looks heavy
:::

A circle has no weight. You read the weight from the way it moves. {.law}

Watch someone bouncing a ball behind a window. You cannot hear it or touch it, but you know it is a basketball and not a lead one. You can tell from what it does after it lands.

::: diagram dg-weigh keys=dg.weigh
cap: Figure 1: The same circle in both rows, drawn every twelfth of a second. Until it lands, the rows are identical. Only afterwards do you get a rubber ball and an iron one. (Worked out with the formula of the model below. Left to right is only time.)
aria: Two rows of circles: in the top row the ball bounces again and again, a little lower each time; in the bottom row it lands and stays down
ball: Like rubber: a bit lower each time
iron: Like iron: it lands and stays
:::

Look at the part before the landing. Without air, light and heavy things fall equally fast (there is a model of falling in [[projectile-circular#step0|"Projectiles & Circular Motion"]]), so the fall itself says nothing about weight. The difference comes **once it hits the ground**. How much of its speed it keeps decides how high it goes next.

::: lab ch1-model
model.title: 1. One circle, three ways to move
model.how: Press Play and ask yourself what it is made of. Then pick another way to move, or drag the slider, and see what happens to the height of each bounce. The circle's size and colour never change.
ctl.group: Choose a way to move
ctl.ball: Like a rubber ball
ctl.dead: Lands and stops
ctl.up: Higher every time
ctl.e: Speed kept at each hit
ctl.speed: Playing speed
ctl.s1: Real time
ctl.s2: Half speed
cv.aria: On the left a circle drops from one metre and bounces; on the right a curve of its height over time, with a dot every twelfth of a second
cv.h: height (dashed line: start, 1 m)
cv.time: time →
read.h1: First bounce reaches
read.h3: Third bounce reaches
read.n: Hits before it stays under 5 cm
read.f: The fall takes (24 a second)
never: never settles
say.dead: It keeps no speed at all, like something heavy dropped into sand, or a lump of wet clay.
say.dull: It hardly comes up and soon goes quiet, like a ball with no air in it.
say.lively: Each bounce is a little lower, and lower in a regular way, like a ball with some spring in it.
say.never: It comes back to the same height every time. No real ball can: every hit costs it something.
say.alive: Each bounce goes higher than the last. A ball cannot do that without help, so this looks like something jumping by itself.
:::

In the model the ball drops from 1 metre and lands after {=ch1.t} seconds. There is no air, and the hit takes no time. How much speed is kept depends on the ball and the ground together, not on the ball alone. For where a real ball's lost energy goes, see [[mechanical-energy#step2|step 2 of "Conservation of Mechanical Energy"]].

"It looks alive" has been tested. In a 2023 study, 30 people watched a black disc go up and down and said whether it was a ball bouncing or something moving by itself. When it bounced three times and went higher each time, they leaned towards "by itself". There was a surprise too. The disc fell only 8.5 centimetres on the screen, which takes about 0.13 seconds with the real pull of gravity. Of the clips drawn that way, **not one** gave a clear impression of a bouncing ball. With a quarter or a sixteenth of that pull, some did. The authors suggest that people may have taken the slow disc for something large and far away. The model above shrinks a metre to a few centimetres, so even its "real time" is slower on the screen than in the study. Switch between the two speeds and judge for yourself.

As for why still pictures seem to move at all, many animation courses still say "persistence of vision": the last picture lingers in the eye and melts into the next. That is wrong. If the pictures really piled up, you would see a heap of pictures, not movement. In 1993 Joseph and Barbara Anderson called the idea a myth. They went through the research on vision and concluded that when the steps are small enough, the visual system apparently cannot tell a row of stills from real motion. The name for this is **apparent motion**. Max Wertheimer, who studied it in 1912, called it beta when you see a thing travel from one place to another, and phi when you sense movement without seeing anything move. The two names are often mixed up. The whole story is in [[how-film-editing-works#ch1|chapter 1 of "How Film Editing Works"]]. {.take}

## What are the 12 principles of animation, and who came up with them? {#ch2}

::: strings
toc: The 12 principles
:::

The twelve principles are one studio's craft knowledge, not laws of the eye. They work well, but nobody has shown that there have to be twelve. {.law}

Cooks say "season as you go" and "let the meat rest". These are not laws of chemistry, but they save a beginner a lot of trouble. The twelve principles are advice of that kind, for animators.

::: diagram dg-twelve keys=dg.twelve
cap: Figure 2: The twelve principles, in the order usually given for the 1981 book. Each little picture is only a reminder.
aria: Two columns with twelve boxes in all, each with a small picture and the name of a principle
p1: Squash
q1: and stretch
p2: Anticipation
p3: Staging
p4: Straight ahead
q4: or pose to pose
p5: Follow through
q5: and overlap
p6: Slow in
q6: and slow out
p7: Arcs
p8: Secondary
q8: action
p9: Timing
p10: Exaggeration
p11: Solid drawing
p12: Appeal
:::

{.twelve}
1. **Squash and stretch**: a thing gets flatter when it lands and longer when it is fast, but there is never more or less of it (chapter 4). {#w1}
2. **Anticipation**: crouch before a jump, draw the arm back before a throw (chapter 5). {#w2}
3. **Staging**: show one thing at a time, and let the pose and the camera make way for it. {#w3}
4. **Straight ahead or pose to pose**: draw from the first picture to the last and the action stays fresh; fix a few key drawings first and it stays under control (chapter 7). {#w4}
5. **Follow through and overlapping action**: the body stops, but hair and coat keep going for a moment (chapter 6). {#w5}
6. **Slow in and slow out**: put drawings close together near a key pose and far apart in the middle (chapter 7). {#w6}
7. **Arcs**: arms and heads mostly swing along curves. Straight lines look mechanical. {#w7}
8. **Secondary action**: someone whistles as they walk, and the whistling tells you their mood. {#w8}
9. **Timing**: the number of drawings for an action decides whether it looks light or heavy, hurried or lazy (chapter 3). {#w9}
10. **Exaggeration**: find the point of an action, then push it further (chapter 5). {#w10}
11. **Solid drawing**: from any angle, a character is still the same thing, with volume. {#w11}
12. **Appeal**: this does not mean cute. A villain should be good to watch too. {#w12}

Who came up with them? No single person. In a 1987 paper John Lasseter of Pixar described how, from the late 1920s to the late 1930s, Disney's animators worked things out as they went, named what worked and taught it to newcomers. The studio also had an art teacher, Don Graham, give classes. In 1981 two of its veteran animators, Frank Thomas and Ollie Johnston, set the principles down in their book *The Illusion of Life*. I have not read the book; the list above comes from an article supplied by Disney.

The two authors belonged to Disney's "Nine Old Men": Les Clark, Marc Davis, Ollie Johnston, Milt Kahl, Ward Kimball, Eric Larson, John Lounsbery, Wolfgang Reitherman and Frank Thomas. The nickname was a joke about the nine justices of the Supreme Court. Colleagues who had trained some of them, such as Fred Moore and Grim Natwick, are not on the list. Nor is anyone from the whole department that inked and painted the drawings.

Even the number is not fixed. When Lasseter carried the same ideas over to 3D computer animation, he listed 11. "Solid drawing" is not among them.

Do the principles hold up when tested? I found experiments on three: slow in and slow out, squash and stretch, and anticipation. The results are in chapters 3, 4 and 5. They are small studies, and none of them measures everything we mean by "good animation". For the other nine I found no direct test, which does not make them wrong. {.take}

## Why does the same number of drawings move so differently? {#ch3}

::: strings
toc: Timing and spacing
:::

**Timing** is how many drawings you use. **Spacing** is how far apart they are. Same number, different spacing: a different action. {.law}

In a lift you notice the start and the stop, and almost nothing in between. What you feel is not the speed but the change of speed. Watching animation is similar. Equal steps look like something being carried along on a belt. Steps that keep growing look like a fall.

Falling things follow a simple pattern. In equal times they cover 1 part, then 3, then 5, then 7. Added up, that makes 1, 4, 9, 16. The puzzle below has only five drawings, and the first and last are already in place.

::: lab ch3-model
model.title: 2. Place the three drawings in the middle
model.how: The ball has to fall 16 blocks in four steps. Drag the sliders to say how far it has fallen in drawings 2, 3 and 4. Try "Equal steps" first and then "Like gravity", and press Play to compare the left ball with the right one.
ctl.group: Place them for me
ctl.even: Equal steps
ctl.grav: Like gravity
ctl.slow: Slower and slower
ctl.p1: Drawing 2 has fallen
ctl.p2: Drawing 3 has fallen
ctl.p3: Drawing 4 has fallen
ctl.speed: Playing speed
ctl.r12: 12 drawings a second
ctl.r3: Slowly, 3 a second
cv.aria: On the left the five drawings you placed, on the right five placed by gravity; two balls fall at the same time
cv.mine: Yours
cv.grav: Gravity
read.s: Your steps (blocks)
read.g: Gravity's steps (blocks)
read.d: Farthest drawing is off by
say.grav: Every step is bigger than the last, and by the right amount: this is the spacing of free fall.
say.even: All the steps are equal. It looks less like a fall than like something being lowered at a steady speed.
say.faster: Faster and faster, so it feels like falling, though the steps are not exactly gravity's. Animators often change them on purpose.
say.slower: Slower and slower, as if something were holding it up, or it were about to stop.
say.back: One step goes backwards, which looks like a twitch.
say.mixed: Fast, slow, fast: it looks as if it caught on something on the way.
:::

At 12 drawings a second, four steps take a third of a second. In that time a real object falls about half a metre. The model leaves out air, so it is no good for feathers or paper.

Timing can also show size. A circle has no size of its own. But a fall from 1 metre takes {=ch3.s1} seconds, and a fall from 10 metres takes {=ch3.s10}. Use more drawings, and the same circle becomes something big, falling from high up. How the brain changes the size of things in a picture is the subject of [[how-perspective-works#ch9|chapter 9 of "How Does Perspective Work?"]].

::: diagram dg-size keys=dg.size
cap: Figure 3: The same circle over the same distance on paper, at 24 pictures a second. With few drawings it seems to fall off a table. With many, off a building. (Ten times the height takes only {=ch3.x} times as long.)
aria: Two columns of falling circles: about ten widely spaced on the left, more than thirty close together on the right
top: Each ring is one picture
low: A fall of 1 m
low2: about {=ch3.p1} pictures
high: A fall of 10 m
high2: about {=ch3.p10} pictures
:::

Lasseter gives a better example still. Take two drawings, a head turned left and the same head turned right. Change only the number of drawings between them, and the meaning changes completely.

::: diagram dg-head keys=dg.head
cap: Figure 4: A head turns from one side to the other, with more or fewer drawings in between. Long marks are the two key drawings, short marks the ones between. The meanings are from Lasseter's 1987 paper, in my own words.
aria: Four rows of marks: none, one, five and ten drawings in between, each with its meaning on the right
top: Drawings in between
a: A terrible blow: the
a2: head nearly comes off
b: Something hit it,
b2: a brick, say
c: A friendly nod:
c2: come over here
d: A stiff neck,
d2: slowly stretched
:::

Slow in and slow out has been tested. In 2011, 12 people had to keep their eyes on a few dots in a moving cloud of dots. When the dots moved slow, fast, slow, the average tracking error was 0.28. At a steady speed it was 0.49. Those were dots on a chart, not characters. But it does suggest that spending more pictures on the start and the stop helps the eye to keep up. {.take}

## Why must squash and stretch keep the same volume? {#ch4}

::: strings
toc: Squash and stretch
:::

What gets flatter must get wider, and what gets longer must get thinner. Otherwise it does not look soft. It looks as if it were shrinking and growing. {.law}

Press on a lump of modelling clay and it spreads out sideways. You have known since childhood that stuff does not simply vanish, so a wrong drawing looks odd at once.

The standard exercise for beginners, Lasseter writes, is a bouncing ball: squashed when it lands, stretched when it is fast. If the shape changes a lot, the ball looks soft. If it does not change, the ball looks hard.

::: lab ch4-model
model.title: 3. Where does the squashed part go?
model.how: At the top left is the ball as it lands, at the top right the ball at full speed; the dashed white line is the round one. Press Play, then switch the rule to "Ignore the width" and look for what is wrong.
ctl.group: How it widens
ctl.flat: Same area (a flat disc)
ctl.solid: Same volume (a solid ball)
ctl.none: Ignore the width
ctl.h: Squashed to this height
cv.aria: Above, the squashed and the stretched shape, each with the round ball for comparison; below, a row of positions as the ball falls, squashes and bounces
cv.squash: landing
cv.stretch: at full speed
read.w: Width when it lands
read.a: Area in the picture
read.v: Volume, as a solid ball
say.round: No squash at all. The ball looks hard, like a billiard ball.
say.flat: The area in the picture has not changed. This is how it is done in flat drawings. As a solid ball, though, it would now have {v}% of its volume.
say.solid: The volume has not changed; this is the rule for a 3D model. In the picture only {a}% of the area is left, but it does not look like less, because the rest bulges towards you.
say.none: Pressed down but no wider, so only {a}% of the area is left. The ball seems to lose its air, then grow back out of nothing.
:::

How far it stretches in flight, and how long it stays on the ground, are my choices. It stays for a sixth of a second, far longer than a real ball, so that you can see it. This is a rule for drawing, not the mechanics of rubber. How flat a real ball gets depends on what it is made of and how fast it hits.

Stretching has a second use. When something moves so fast that its positions in two neighbouring pictures do not touch, Lasseter says, the eye sees separate images hopping along. Stretch the shape until they overlap again, and the movement is smooth. In a camera, the blur of the open shutter does the same job. The blur added by a screen is something else; see [[how-pixels-reach-a-screen#ch9|chapter 9 of "How Pixels Reach a Screen"]].

Does it help? In a 2008 study, squash and stretch made people better at predicting where a bouncing object would go, most of all when it was very bouncy. The study could not confirm that it draws people's attention. And in a small game made two ways, the cartoon version was chosen as more appealing almost twice as often (abstract). {.take}

## Why does a character move back before it moves forward? {#ch5}

::: strings
toc: Anticipation and exaggeration
:::

A fast move is over before you can see it. A small move the other way first tells the eye where to look. {.law}

Stand up and jump. You crouched first, of course. Without the crouch you would not leave the ground; that is just how bodies work. In animation the crouch has a second job. It tells the audience "here comes a jump".

::: diagram dg-antic keys=dg.antic
cap: Figure 5: The three parts of a jump. This bean is the page's own drawing. It has no arms, legs or expression, but squash and stretch are enough to show it making an effort.
aria: A bean first squashed, then stretched and flying up, then squashed again as it lands
pre: Before
pre2: shrink back
act: The action
act2: over quickly
post: After
post2: settle
:::

Lasseter's example comes from an early short that he helped to animate. A character zips out of the picture in just three or four frames, less than a fifth of a second. By rights nobody would see it. But he winds up for it so clearly that everyone's eyes are already waiting.

If the audience is looking somewhere else, the best action is wasted. For how good people are at missing things, see [[how-film-editing-works#ch7|chapter 7 of "How Film Editing Works"]]. That is why **anticipation** and **staging** go together: first bring the eyes over, then move.

It has been tried on robots as well. In a 2011 study, a robot seemed to think before it acted, and then reacted to whether it had succeeded. The 273 people who watched the videos online saw the robot differently because of these additions (abstract, which does not say by how much).

**Exaggeration** is often misunderstood. It does not mean making everything bigger. It means finding the point of an action and pushing that. Sad gets sadder, heavy gets heavier, and the rest is left mostly alone.

Could you work all this out by formula? In 2006 a group of researchers published a very small one. Take any movement, find where it speeds up and slows down, smooth that, turn it upside down and add it back in. A flat movement then draws back a little before it starts and overshoots a little when it stops. Two bits of craft knowledge come out of one line of arithmetic (abstract). It has no idea why a character jumps. It only makes a jump look more like one. {.take}

## Why does a tail always lag behind? {#ch6}

::: strings
toc: Follow through and overlap
:::

The parts of a living thing do not all start together, and they do not all stop together. One part pulls the next, and that small delay looks like softness. {.law}

A running dog stops dead, and its ears swing forward. A dancer in a long skirt finishes a turn, and the hem is still turning.

You can draw this without knowing any mechanics. Let each part **copy what the part before it was doing** a few pictures ago. The tail below has a handle (gold) with five pieces attached. Each piece runs a little later than the one before.

::: lab ch6-model
model.title: 4. A tail with five pieces
model.how: Press Play and slowly raise the delay of each piece from 0 to 4. Then choose "Two swings, then stop" and see how long the tip goes on after the handle has stopped.
ctl.group: How the handle moves
ctl.go: Keep swinging
ctl.stop: Two swings, then stop
ctl.k: Each piece is late by
cv.aria: Above, a tail held at one end; below, two curves show the angles of the handle and the tip, with an upright line at the present moment
cv.root: angle of the handle
cv.tip: angle of the tip
cv.time: time →
read.l: The tip is late by
read.s: In time, that is
read.p: As a share of one full swing
say.stiff: No delay, so the whole thing moves as one. This is not a tail. It is a stick.
say.soft: The tip does exactly what the handle did, only {d} pictures later. That small delay is what makes the stick go soft.
say.whip: With more delay the tail bends into a wave, like waterweed or a long ribbon.
say.half: The tip is now exactly half a swing late, so it goes down while the handle goes up. Much later than this gets hard to read.
say.stop: The handle has stopped, but the movement is still travelling down the tail. The last piece stops {d} pictures later. This is follow through.
:::

One full swing takes 40 pictures and goes 28 degrees each way; both are my choices. The model has no forces and no weight. The delay is simply put in by hand, which is why the tip stops so abruptly. A real soft thing would swing back and forth a few times, less each time. That is the damped vibration in [[resonance#step1|the section on damping in "Resonance"]].

Delay can also show weight. The heavier a part is, Lasseter says, the farther it drags behind and the longer it takes to settle. The difference between a thick ear and a thin one is a few pictures.

This principle has two halves. **Follow through** means that the main action is over while the attached parts are not. **Overlapping action** means that you don't wait for one action to finish before starting the next. When people walk, turn their heads and reach for something, these things run into each other. Done one at a time, they belong to a puppet on strings. {.take}

## What are keyframes and in-betweens, and who draws them? {#ch7}

::: strings
toc: Keyframes and in-betweens
:::

Key drawings decide what happens. The ones in between decide how it gets there, and whether they sit close together or far apart gives the action its flavour. {.law}

When you give a friend directions, you say "to the post office, then on to the bridge". You don't list every step. You give the key points, and they do the walking in between.

Hand-drawn animation is shared out the same way. A lead animator draws the few poses that define an action: the **key drawings**, or **keyframes** on a computer. An assistant or in-betweener fills in the rest, the **in-betweens**. Animators used to draw a little scale at the edge of the sheet. Its marks showed where each in-between belonged, so that the assistant knew where to crowd them and where to spread them out.

::: diagram dg-chain keys=dg.chain
cap: Figure 6: A small hop. The marks on the scale below are the positions of the drawings: crowded at the ends and spread out in the middle, which is slow in and slow out. (Schematic.)
aria: Six beans along an arc: key drawings at both ends, one breakdown drawing in the middle, and three outlined in-betweens; below, a scale with matching marks
top: Three kinds of drawing in one action
key: Key drawings: where it starts and ends
mid: Breakdown: which way it goes
tween: In-betweens: all the rest
:::

In-betweening takes a lot of people. In 1996 a Pixar team wrote that a single shot of hand-drawn animation passed through up to thirty people, while thirty animators did the whole of *Toy Story*. It was also a way into the trade. Mildred Rossi, later an animator at Disney, joined the Ink & Paint department in early 1939 and soon moved on to in-betweening.

This is the step that computers took over. The animator sets the keyframes and the machine works out the rest along a smooth curve. The trouble is that it has no idea what it is drawing.

::: lab ch7-model
model.title: 5. Let a curve fill in the middle
model.how: The two key drawings stay where they are. Change only how fast the ball leaves and arrives, and see where the in-betweens crowd together. 1× is the average speed of the whole move. Finally try "Overshoot" and watch where the ball ends up.
ctl.group: Ready-made settings
ctl.even: Steady
ctl.soft: Slow out, slow in
ctl.over: Overshoot
ctl.under: Back up first
ctl.n: In-betweens
ctl.a: Speed when leaving
ctl.b: Speed when arriving
cv.aria: Above, the ball's positions between two key drawings; in the middle, a scale; below, a curve of position over time
cv.a: Key 1
cv.b: Key 2
cv.time: time ↓
read.f: First step, share of the way
read.l: Last step, share of the way
read.o: Goes outside the two keys
no: no
say.even: All steps are equal. It is the least work for a machine, and it looks like a machine.
say.soft: Slow to leave and slow to arrive, with the drawings crowded at both ends. Most everyday movements look like this.
say.pick: Slow to leave and fast to arrive, as if it were about to run into something.
say.settle: Fast to leave and slow to arrive, like something thrown that comes neatly to rest.
say.other: Neither end is slow; if anything, it eases off in the middle.
say.over: The curve runs past the second key and comes back, like a small rebound. If the ground were there, the ball would sink into it.
say.under: The curve drops back behind the first key before it moves forward. You never drew an anticipation; the curve made one.
say.wobble: It stays between the keys but takes a small step back on the way. It leaves or arrives so fast that the curve has to give ground in the middle.
say.few: With so few in-betweens, you can hardly see any of this.
:::

That sinking ball is a true story. In the lamp short *Luxo Jr.*, Lasseter writes, the curve dipped a little just before each hop and just after it, and the lamp's base went through the floor. The cure was an extra keyframe on either side of the hop to pin the curve down. He admits that a dip like this can be a lucky accident, because it may pass for anticipation. The model works out positions only. Rotations need different mathematics; see [[how-threejs-draws-a-scene#ch12|chapter 12 of "How three.js Draws a Scene"]].

You can also do without keys altogether, drawing from the first picture to the last and seeing where you end up. That suits fire, water and a good scramble. It does not suit anything that has to reach a certain place on time. {.take}

## How many drawings does a second of animation need? {#ch8}

::: strings
toc: How many drawings a second?
:::

A film shows 24 pictures a second, but one drawing can be shown twice. "24 a second" is about showing, not about drawing. {.law}

On a video from your phone, every frame is new. In hand-drawn animation that is a luxury: every extra drawing means someone has to sit down and draw it.

::: diagram dg-hold keys=dg.hold
cap: Figure 7: The same second, 24 frames, three times. Each change of colour is a new drawing.
aria: Three rows of blocks: twenty-four in the first, twelve in the second, eight in the third
h1: On ones: a new drawing every frame
h2: On twos: each drawing stays two frames
h3: On threes: each one stays three
:::

A new drawing for every frame is called animating **on ones**. Holding each for two frames is **on twos**. Twos are often enough for slow movement and talking. Fast action on twos can look jumpy, so it goes on ones, and many films switch back and forth. How many changes a second it takes to see movement, and when it looks jerky, you can try with a moving dot in [[how-film-editing-works#ch1|chapter 1 of "How Film Editing Works"]]. (Chapter 2 there has a small patch that can flicker. It is off unless you turn it on; leave it off if flicker affects you.)

::: lab ch8-model
model.title: 6. How many drawings does a film need?
model.how: Drag the length of the film and compare the three ways. Then change how long each drawing takes, and see how many years it would take one person.
ctl.group: Frames for each drawing
ctl.h1: On ones
ctl.h2: On twos
ctl.h3: On threes
ctl.m: Length of the film
ctl.e: Time for each drawing
cv.aria: Above, the 24 frames of one second and where the drawing changes; below, bars for the number of drawings each way needs
cv.sec: One second, 24 frames
read.p: Frames shown
read.d: Drawings needed
read.y: One person would need
years: {v} years
months: {v} months
say.h1: A new drawing for every frame. The smoothest, and the most expensive.
say.h2: Half as many. A good deal of real animation works mostly like this, with ones for the fast parts.
say.h3: Only a third as many. The movement gets a little choppy, and some animation makes a style of that.
:::

A 90-minute film shows {=ch8.ones} frames. Even entirely on twos it needs {=ch8.twos} drawings. The model assumes one character, moving from beginning to end. A second character on separate sheets doubles the number. Still backgrounds, and people who stand there moving only their mouths, save a great deal. The working year of 2,000 hours is my own round figure. The 5 to 40 minutes a drawing comes from what a 2024 paper says about in-betweens; key drawings are not included.

This is why hand-drawn animation is slow. In 2020 Suzuki Toshio, the producer at Studio Ghibli, said in an interview that Miyazaki Hayao's new film was still being drawn entirely by hand, and that 60 animators finished one minute a month. That is one second a month for each of them. He compared it with *My Neighbor Totoro*: eight animators, eight months.

More drawings do not make better animation. The ones you save can go into a truer pose or a better pause. In chapter 3, the head turn with no in-betweens at all still told you exactly what had happened. {.take}

## What is stop motion, and how do hand-drawn, 3D and motion capture differ? {#ch9}

::: strings
toc: Stop motion, drawing, 3D, capture
:::

All four have to get to the next picture, frame after frame. In one it is drawn, in one posed, in one calculated, and in one recorded. {.law}

**Stop motion** means putting a real thing in place, taking a photo, moving it a tiny bit and taking another. Clay, cut paper, puppets and toy bricks all work. A phone propped up on a table is enough to do it.

::: diagram dg-ways keys=dg.ways
cap: Figure 8: How each method gets its next picture. Real films often mix them. (Schematic.)
aria: Four rows: a stack of paper for drawing, a small figure for stop motion, a curve for 3D, and points of light in the shape of a person for motion capture
draw: Hand-drawn
draw2: draw each picture again
draw3: free, but a lot of work
stop: Stop motion
stop2: move it a little, take a photo
stop3: real light, hard to redo
three: 3D
three2: set keys, a curve fills in
three3: easy to change; curves err
mocap: Motion capture
mocap2: record a real person
mocap3: lifelike, but needs cleaning
:::

**Silhouettes and cut paper.** The oldest animated feature that survives is *The Adventures of Prince Achmed* (1926), by Lotte Reiniger and a crew of five. She cut figures out of paper, moved them and photographed them frame by frame. To give the flat picture some depth, she laid the figures on several levels, one above another, and filmed them from above.

In China the Wan brothers finished *Princess Iron Fan* in Shanghai in 1941. It is usually called Asia's first animated feature. In the 1950s Wan Laiming and Wan Guchan came back to Shanghai and joined their brother Wan Chaochen at one studio, where each went his own way. Wan Laiming worked with drawings on celluloid, and later directed *Uproar in Heaven* (part one 1961, part two 1964). Wan Guchan made cut-paper films, such as *Pigsy Eats Watermelon* (1958). Wan Chaochen worked with puppets. In 1957 the studio became the **Shanghai Animation Film Studio**. Ink-wash painting has no outlines, which makes it very hard to repeat frame after frame. But in the early 1960s Te Wei, Qian Jiajun, Xu Jingda, Duan Xiaoxuan and others at the studio made an ink-wash film, *Where Is Mama*. They coloured each image in layers, then used special photography to build them up into one picture with light and dark ink.

**Clay and puppets.** On the 2024 Wallace and Gromit feature from the British studio Aardman, an animator produced on average 4.2 seconds a week. Will Becher, the supervising animator, says the studio normally works on twos, 12 poses a second. That makes about {=ch9.poses} poses a week.

**3D.** *Toy Story* (1995) was the first feature made entirely by computer. Woody, one of its leads, had 712 controls that could be adjusted, 212 of them in his face. Animators set these much as a puppeteer pulls strings.

**Motion capture.** Markers are fixed to an actor, and their positions are recorded. Why are a few points enough? Put small lights on someone's joints and film them sitting in the dark, and viewers see a meaningless jumble. The moment the person stands up and walks, everyone sees a human being (Johansson's experiment, as Galifret describes it). But a recording cannot be used as it is. Take Gollum in *The Lord of the Rings*. According to Randall William Cook, who supervised the animation, the body used cleaned-up motion data from the actor Andy Serkis, and some shots were animated from scratch. The face was done entirely by animators, with keyframes.

So none of these is the most advanced. They answer the same question and spend their effort in different places. {.take}

## Can AI draw the in-betweens? (December 2026) {#ch10}

::: strings
toc: Can AI draw the in-betweens?
:::

On some jobs, machines already save more than half the time. There is no evidence yet that they can decide how an action should feel. {.law}

The curve in chapter 7 can only shift things about. Ask a character to turn round, and it is stuck: you cannot slide a front view into a side view. Someone has to know what the other side looks like. That is the gap new machine-learning models are trying to fill.

::: diagram dg-ai keys=dg.ai
cap: Figure 9: Minutes two professional animators spent on the in-between poses of the same 3D shots. Figures from Raël and colleagues, 2026. All the authors work for the company that makes the tool.
aria: Two bars: two hundred and eighty-nine minutes by hand, eighty-three minutes when a model goes first and people correct it
hand: All by hand
help: Model first, then corrected by hand
unit: minutes
:::

- **3D.** In a study released in May 2026, two outside animators filled in the poses for about 70 seconds of animation. When a model went first and they corrected it, it took 83 minutes. By hand it took 289, about {=ch10.x} times as long. The authors say that it makes mistakes when the key poses are given differently from the ones it was trained on. With only two people, and the company testing its own tool, take the figure with a pinch of salt. {#f1}
- **Hand-drawn lines.** In 2024, eight professionals tried a tool that could be explained in five minutes. On average they worked 4.2 times as fast. The authors also say that the industry had hardly begun to use tools of this kind. {#f2}
- **Turning round.** In July 2026 a team from Kyoto University and elsewhere reported that methods which work line by line struggle when a character turns. Models that generate video cope better, but what they produce does not meet the technical standards of animation studios. The team proposes a way to connect the two (abstract; it mentions no trial with animators). {#f3}
- **Exaggeration.** Another paper from May 2026 says that video models expect the world to obey physics. Animation often breaks physics on purpose, and those are the places that get flattened (abstract; the authors are building such a model themselves). {#f4}

That last point goes to the heart of it. Almost everything in this essay is about being wrong on purpose: drawing back first, stretching too far, falling more slowly than real things do. What such a model takes to be "right" is not what animation needs.

A lot is still unknown. These studies measured time, or errors, or how professionals rated the results. I found none that asked ordinary viewers about a whole film. Nor do they say where the next generation of lead animators will come from, if beginners no longer start with in-betweens. {.take}

## How do you animate a bouncing ball yourself? {#ch11}

::: strings
toc: Make your own bouncing ball
:::

Twelve drawings make one second. By the time you finish, you will have done most of this essay by hand. {.law}

You need a pad of sticky notes or a small notebook, twelve pages of it, and a pen. A stop-motion app on your phone works too.

::: diagram dg-sheet keys=dg.sheet
cap: Figure 10: Twelve drawings on twos make exactly one second, and after drawing 12 comes drawing 1 again. The distances from the top are 0, 1, 4, 9, 16 and 25 parts, a twelfth of a second apart, like a real ball dropped from about {=ch11.m} metres.
aria: Twelve boxes: a ball falls from the top, faster and faster, is squashed on the ground in box seven, and rises again step by step
:::

{.qs}
1. **Draw the ground first**, in the same place on every page, or trace it from a sheet underneath. If the ground shakes, the ball loses its weight. {#q1}
2. **Make three key drawings.** Number 1 is at the top, number 6 touches the ground, number 7 is squashed. {#q2}
3. **Fill in the fall.** Measured down from the top, numbers 2 to 6 are at 0.5, 2, 4.5, 8 and 12.5 centimetres. The steps are 1 to 3 to 5 to 7 to 9. {#q3}
4. **Make the squash wide.** Half the height means twice the width. Numbers 5, 6, 8 and 9 can be stretched a little. {#q4}
5. **Fill in the rise.** Numbers 8 to 12 are numbers 6 to 2 in reverse. {#q5}
6. **Play it, then change one thing.** Leave out the squash: is the ball harder now? Hold the top for two more drawings: is it lighter? Give it a tail that runs two drawings late. {#q6}

Before you show it to anyone, take care over one more thing: **flicker**. Large areas that switch quickly between light and dark can set off a seizure in people with photosensitive epilepsy. WCAG, the international standard for accessible web pages, is specific. Nothing should flash more than three times in any one second, unless the flashing part is very small.

::: diagram dg-flash keys=dg.flash
cap: Figure 11: How bright one spot in the picture is, over time. This is only a drawing; it does not flash.
aria: Two lines: the upper one rises once, when the ball passes; the lower one jumps quickly up and down between light and dark
ok: A ball passes this spot once
ok2: steady background, one change
bad: The whole picture flips light and dark
bad2: several times a second: never do this
time: time →
:::

If you draw by hand, there are two easy ways to go wrong. The paper may be a little lighter or darker from page to page, so the whole picture flickers. Or you may switch between black and white backgrounds, drawing by drawing, because it looks powerful. It is much safer to use one kind of paper and photograph it in the same light, and to let an explosion or lightning brighten slowly once and fade away slowly. The animations on this page were checked against that standard.

A circle has no weight, no temper and no life. You decide, drawing by drawing, how far it goes, when it slows down, and what is still moving after it stops. The person watching reads that as weight, temper and life. {#sum .sum}

All the models are simplified. There is one ball and no air, the tail weighs nothing, and the curve knows only positions. Real animation also has acting, sound, light and a story, and none of that is counted here. {.take}

::: footer
**Main sources** ("abstract" means only the abstract was read; the full list of claims is in this page's writing notes)

**The principles and their history**: Lasseter, <a href="https://www.ics.uci.edu/~fowlkes/class/ics162/exercises/lasseter.pdf" rel="noopener">1987</a> (in full; where the principles came from, the head turn, the overshooting curve); the list of twelve, <a href="https://abc7news.com/amp/post/the-12-principles-of-animation-as-illustrated-through-disney-and-disney-pixar-films/1437293/" rel="noopener">an article supplied by Disney, 2016</a>; the <a href="https://d23.com/get-to-know-nine-old-men/" rel="noopener">Nine Old Men</a> and <a href="https://d23.com/wda-drawing-upon-history-a-look-at-the-career-of-mildred-rossi/" rel="noopener">Mildred Rossi</a>, D23.

**Seeing movement**: Anderson and Anderson, <a href="https://web.archive.org/web/2020/https://faculty.uca.edu/wsmeador/ccsmi/ccsmi/classicwork/Myth%20Revisited.htm" rel="noopener">1993</a>; Galifret, <a href="https://doi.org/10.1016/j.crvi.2006.03.008" rel="noopener">2006</a>; bouncing, Vicovaro et al., <a href="https://doi.org/10.1371/journal.pone.0285448" rel="noopener">2023</a>; slow in and slow out, Dragicevic et al., <a href="https://cs.au.dk/~elm/pdf/timedistort.pdf" rel="noopener">2011</a>; squash and stretch, García et al., <a href="https://doi.org/10.1145/1394281.1394301" rel="noopener">2008</a> (abstract); anticipation, Takayama et al., <a href="https://doi.org/10.1145/1957656.1957674" rel="noopener">2011</a> (abstract); the Cartoon Animation Filter, Wang et al., <a href="https://doi.org/10.1145/1141911.1142010" rel="noopener">2006</a> (abstract).

**Production**: <a href="https://animationpodcast.com/2005/06/04/ones-and-twos/" rel="noopener">ones and twos</a>; *Toy Story*, Henne et al., <a href="https://people.uncw.edu/ricanekk/teaching/spring09/csc100/lectures/pattersone/TheMakingOfToyStory.pdf" rel="noopener">1996</a>; Studio Ghibli, <a href="https://www.nme.com/news/film/hayao-miyazaki-gives-update-on-production-of-new-studio-ghibli-film-2669663" rel="noopener">NME 2020</a>; stop motion, <a href="https://postmagazine.com/Publications/Post-Magazine/2024/November-December-2024/Animation-I-Wallace-Gromit-Vengeance-Most-Fowl-I.aspx" rel="noopener">Post Magazine 2024</a>; Gollum, <a href="https://www.cartoonbrew.com/motion-capture/lord-of-the-rings-animation-supervisor-randall-william-cook-speaks-out-on-andy-serkis-99439.html" rel="noopener">Cartoon Brew 2014</a>; Reiniger, <a href="https://www.snopes.com/news/2019/10/25/before-walt-disney-there-was-lotte-reiniger/" rel="noopener">Sergeant 2019</a>; the Wan brothers, Du, <a href="https://doi.org/10.1080/17508061.2017.1322783" rel="noopener">2017</a>; ink-wash animation, <a href="https://img1.xinmin.cn/xmzk/2022-10-24/451024.pdf" rel="noopener">Xinmin Weekly 2022</a> (in Chinese).

**Machines**: Raël et al., <a href="https://arxiv.org/abs/2605.02742" rel="noopener">2026</a>; Chen and Zwicker, <a href="https://openaccess.thecvf.com/content/ACCV2024/papers/Chen_Match-free_Inbetweening_Assistant_MIBA_A_Practical_Animation_Tool_without_User_ACCV_2024_paper.pdf" rel="noopener">2024</a>; Maejima et al., <a href="https://doi.org/10.1145/3799818.3812070" rel="noopener">2026</a> (abstract); AniMatrix, <a href="https://arxiv.org/abs/2605.03652" rel="noopener">2026</a> (abstract). **Limits for safe flashing**: <a href="https://www.w3.org/TR/WCAG22/#dfn-general-flash-and-red-flash-thresholds" rel="noopener">WCAG 2.2</a>.
:::
