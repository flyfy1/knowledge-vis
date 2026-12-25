---
lang: en
title: Types of Cuts and the Kuleshov Effect: How Film Editing Works
desc: Films change picture every few seconds, yet we rarely notice. Try the types of cuts, the 180-degree rule, match on action, montage and the Kuleshov effect.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ms: {v} ms
u.s: {v} s
u.ps: {v} a second
u.hz: {v} times a second
u.px: {v} px
u.deg: {v}°
u.fr: {v} frames
pl.play: ▶ Play
pl.stop: ■ Stop
pl.next: Next shot
pl.pic: Next picture
pl.still: Next still
:::

# Types of Cuts and the Kuleshov Effect: How Film Editing Works {#hero}

::: strings
kicker: Arts · Film · An Interactive Essay
:::

The whole picture changes in an instant.<br>Why do you so often not notice? {.sub}

**Editing** means choosing the moment one shot stops and the place where the next one starts. A complete change of picture does not feel like a jump, mainly because you are not following the picture. You are following **people and what they are doing**: who is where, and what they want. If the new picture fits those things, few people care that the background and the angle have changed. In one small experiment, people who were told to look for cuts still missed almost one in six. **Montage** is French for assembly, and is often just another word for editing. The Soviet directors of the 1920s also used it for something else: two pictures, joined, can mean something that neither means alone. {.lead}

This essay was written by an AI. The outside numbers were checked against their sources; for some papers I could read only the abstract, and the text says so. The models are simplified, and settings I chose myself are marked. Every picture here is a plain drawing made by the page. Nothing is taken from any film: no stills, no lines, no sound. Nothing moves until you press a button. Chapter 2 has one small, faint patch that can blink, but only after you read a warning and switch it on. {.note}

## How do still pictures seem to move? {#ch1}

::: strings
toc: How still pictures move
:::

Nothing on the screen is moving. Still pictures change fast enough, and your brain sees motion in them. {.law}

Anyone who has flicked through a flip book knows this. Every page is dead still; let the pages run off your thumb and the little figure runs. A film usually shows 24 pictures a second, each for only {=ch1.gap24} milliseconds.

::: diagram dg-still keys=dg.still
cap: Figure 1: Top, what is really on the screen: five still pictures. Bottom, what you see: a ball rolling from left to right. (Schematic.)
aria: Diagram: five still pictures with a ball a little further right in each; below, one ball moving smoothly to the right
screen: What is on the screen
eye: What you see
:::

The usual explanation is "persistence of vision": the last picture lingers in the eye and melts into the next. That is wrong. If the pictures really piled up in your eye, you would see a smear, not movement. The vision scientist Yves Galifret went back over the history in 2006 and concluded that motion on the screen has nothing to do with an image persisting on the retina.

So what is it? In 1912 Max Wertheimer showed people two separate lines, one after the other. (I take the times below from Galifret's review.) With less than about 30 milliseconds between them, the two seemed to be lit together. With more than about 200, people saw one and then the other. At around 60 milliseconds they saw **a single line travel from here to there**. Neither line had moved. The movement was made by the brain, and it is called **apparent motion**. Later work suggests that when the steps are close enough, we see them with the same machinery we use for real motion.

::: lab ch1-model
model.title: 1. Make a dot "move"
model.how: Press Play and watch the top dot hop along. Slowly raise the number of pictures a second and find the point where hopping turns into moving. The bottom dot is for comparison: it changes as fast as your screen can.
ctl.f: Pictures a second
ctl.v: Time to cross
ctl.group: Smear in each picture
ctl.a0: No smear
ctl.a180: Half a step (180°)
ctl.a360: A whole step (360°)
cv.aria: A top dot hops forward at the chosen number of pictures a second; a bottom dot moves as fast as the screen allows
cv.mine: Your setting
cv.full: As fast as the screen can
read.r: Your screen redraws about
read.k: Redraws per picture
read.g: Each picture stays
read.d: Length of a hop
say.apart: More than 200 ms between pictures. Most people see a dot that is now somewhere else, not one that is travelling.
say.move: The gap is between 30 and 200 ms, the range where Wertheimer's viewers saw motion. Long hops still look jerky.
say.fine: Less than 30 ms between pictures. Single hops are now hard to pick out.
say.over: Your screen redraws only about {r} times a second, so the extra pictures never appear.
:::

Your screen limits this model. One that redraws 60 times a second cannot share 24 pictures out evenly, so they stay for {=ch1.min} and {=ch1.max} redraws in turn, and some last longer than others. A screen that redraws 120 times gives every picture exactly {=ch1.k120}. Wertheimer's times come from two lines, so for a travelling dot they are only a guide.

The smear buttons imitate the time a camera's shutter stays open. How a shutter leaves a smear in one picture is the subject of [[how-a-camera-makes-a-picture#ch4|chapter 4 of "How Does a Camera Make a Picture?"]]. For the blur added by the screen itself, see [[how-pixels-reach-a-screen#ch9|chapter 9 of "How Pixels Reach a Screen"]]. When pictures come too slowly, wheels can seem to turn backwards; that is a [[sampling#step7|sampling]] problem.

So you already fill in the middle every time one picture replaces another. A cut asks for the same thing on a bigger scale: what changes is not one small step but the whole picture. For how animators arrange the pictures in between, see [[how-animation-works#ch3|How Does Animation Work?, chapter 3]]. {.take}

## Why doesn't a film flicker? {#ch2}

::: strings
toc: Why a film doesn't flicker
:::

Seeing motion and not seeing flicker are two different things, and they need different speeds. {.law}

When a fan runs fast, each blade blocks the wall behind it for a moment, yet you see an even, faint haze. Light works the same way: switch it on and off fast enough and it looks steady. The speed at which flicker just disappears is called the **flicker fusion frequency**. It is not one fixed number. The brighter the light, the faster it has to be; in 1902 T. C. Porter measured that it rises roughly with the logarithm of the brightness (again as Galifret reports it).

This was a real headache for projectors. Twenty-four pictures a second are enough for motion. But the light has to be cut off at every change of picture, and a lamp that comes on only 24 times a second flickers unpleasantly, the more so on a big, bright screen. The answer was neat. Nobody shot more pictures; they lit **each picture two or three times**. Twenty-four pictures shown twice make {=ch2.f48} flashes a second. Shown three times, they make {=ch2.f72}.

::: diagram dg-rates keys=dg.rates
cap: Figure 2: Three speeds. Pictures must change fast enough to show motion, light must flash fast enough to look steady, and a screen has a redraw rate of its own. (Equal steps along the line are equal multiples.)
aria: Three scales: pictures change sixteen to twenty-four times a second; projector light flashes forty-eight to seventy-two times; common screens redraw sixty or one hundred and twenty times
move: Pictures: changes a second
light: Light: flashes a second
screen: Common screens: redraws a second
unit: times a second
:::

::: lab ch2-model
model.title: 2. How often is each picture lit?
model.how: The top row shows the pictures, one after another. The bright bars below show when the lamp is really on. Choose "once", then "twice", and see what happens to the flashes and to the number of pictures.
ctl.f: Pictures a second
ctl.group: Flashes for each picture
ctl.b1: Once
ctl.b2: Twice
ctl.b3: Three times
cv.aria: A timeline: pictures in the top row, and below them the times when the lamp is on
read.p: New pictures a second
read.n: Flashes a second
read.d: Each dark gap
say.low: {v} flashes a second, fewer than the 48 of an old projector. You would probably see it flicker.
say.mid: {v} flashes a second, within the range old projectors used. Steady enough on a dim screen; on a very bright one you might still see flicker.
say.high: {v} flashes a second, as many as the 72 that projectors often use. The pictures are the same ones, only lit more often.
patch.warn: Read this first.
patch.what: The small square below blinks only if you start it. It is tiny, its two greys are close, and it stops by itself after eight seconds, or at once if you press Stop or Esc. If you have photosensitive epilepsy, or flashing light bothers you, skip it. You will not need it for the rest of the essay.
patch.arm: I have read this; unlock it
patch.bslow: Blink slowly
patch.bfast: As fast as this screen can
patch.bstop: Stop
patch.aria: A small grey square that blinks only when started
patch.locked: Not blinking.
patch.ready: Unlocked. Not blinking yet.
patch.slow: Two blinks a second. You should see it go lighter and darker.
patch.fast: A screen that redraws about {r} times a second can blink at most about {v} times. Many people now see one steady grey; some still see a faint shimmer.
patch.calm: Your device is set to reduce motion, so this square will not blink. What it would show: blinking slowly, you see two greys take turns; fast enough, they merge into one grey in between.
:::

There are things this page cannot show. One blink needs at least two redraws, one light and one dark, so a screen that redraws 60 times a second can blink at most 30 times. It cannot reproduce a projector's 48 or 72. A screen that redraws 120 times can blink evenly 60, 30 or 20 times a second, and misses both numbers too. That is why the bright bars are only a drawing and do not flash at the real speed.

Nor is there one answer to "how fast is fast enough". According to a 2015 study, earlier measurements put the limit somewhere from 50 to 90 a second. But if the picture has very fine edges and the eyes are moving, people can still see faults above 500 (abstract). {.take}

## What are the main types of cuts? {#ch3}

::: strings
toc: Types of cuts
:::

Most rules of smooth editing do one job: the new picture answers a question left by the old one. {.law}

Someone comes in, looks down, and the next picture is a letter on a table. Nobody tells you that the letter is what they saw. You join the two yourself.

Joining two shots directly is a **cut**. A paper by James Cutting and colleagues says that almost 99% of the changes between shots in recent popular films are plain cuts; slow dissolves and fades to black are rare. Cuts come in several kinds. Experiments often use these four.

::: diagram dg-cuts keys=dg.cuts
cap: Figure 3: Four common cuts. A scene change moves to another place or time. The other three stay in the same scene and change only the view. (Schematic.)
aria: Four rows, one cut in each: from a street to a room; the same person from far to near; a hand reaching for a cup, then a close-up in mid-movement; a face looking, then the letter it looks at
between: Scene change
between1: a new place
between2: or time
within: Cut within a scene
within1: same scene,
within2: closer or wider
action: Match on action
action1: cut halfway
action2: through a move
gaze: Eyeline match
gaze1: first a look,
gaze2: then its target
:::

You will hear a few more names. An **establishing shot** gives a wide view first, so you know who is where. **Shot/reverse shot** alternates between two people talking. **Cross-cutting** goes back and forth between things happening in two places at once. A **jump cut** does the opposite of all this: it lets you feel the jump, for example by cutting a piece of time out of one view. The French New Wave of the 1960s made it a trademark.

::: lab ch3-model
model.title: 3. Three shots, and you are the editor
model.how: One person, one table, one thing on the table. Play it once, change the order and play it again, and see what happens to the meaning of the same face. Then drag the lengths.
ctl.order: Order of the three shots
ctl.pfo: Wide → face → thing
ctl.pof: Wide → thing → face
ctl.fpo: Face → wide → thing
ctl.fop: Face → thing → wide
ctl.opf: Thing → wide → face
ctl.ofp: Thing → face → wide
ctl.objs: What is on the table
obj.letter: A letter
obj.cake: A birthday cake
obj.broken: A broken cup
x.letter: the letter
x.cake: the cake
x.broken: the broken cup
ctl.lp: Wide shot
ctl.lf: Face
ctl.lo: Thing
cv.aria: Above, the shot now playing; below, the three shots in a strip, drawn to length
read.t: Total
read.c: Cuts
read.a: Average shot
say.look: The face is followed straight away by {x}: most viewers will take it as what this person is looking at.
say.react: You see {x} first and the face next, so the face becomes a reaction.
say.none: The wide shot comes between the face and {x}. The link is looser, and the viewer has to make it.
say.pfirst: With the wide shot first, you know where you are from the start.
say.pmid: With the wide shot in the middle, the first shot leaves you guessing for a moment.
say.plast: With the wide shot last, you have to guess until the end.
say.short: One shot lasts less than a second and may be gone before you have taken it in.
:::

There is only one face in this model, drawn the same way every time. Only its neighbours change. The comments under the screen are mine, written from common practice; they were not measured.

This way of working is called **continuity editing**. The film scholar David Bordwell says that American filmmakers put it together as a system in the late 1910s, and that it then spread around the world. Do we have to learn it? Partly. Researchers showed short clips to 20 adults in southern Turkey who had little experience of film. They could follow a familiar activity across the cuts. Without one, viewers needed a lot of film experience to understand (abstract).

So cuts feel smooth partly because they are well made, and partly because we have watched so many. {.take}

## What is the 180-degree rule, and what happens if you break it? {#ch4}

::: strings
toc: The 180-degree rule
:::

Draw a line between two people and keep every camera on one side of it. Left stays left and right stays right. {.law}

Watching football on television, you always know which way each team is attacking, because the main cameras stand on the same side of the pitch. Switch to the far side without warning, and the players seem to turn and run at their own goal.

Two people talking are no different. The invisible line between them is the **axis of action**. While the cameras stay on one side, A is on the left looking right and B is on the right looking left, and the two still seem to face each other after a cut. Cross the line and it all flips. That is the **180-degree rule**. For how distance itself changes a picture, see [[how-perspective-works#ch6|chapter 6 of "How Does Perspective Work?"]].

::: lab ch4-model
model.title: 4. Where does the second camera stand?
model.how: You are looking down on two people, one gold and one blue, facing each other. Camera 1 stays put. Drag camera 2 around them and see who ends up on the left of its picture.
ctl.d: Camera 2, turned from camera 1
ctl.group: Jump to
ctl.a: Same side
ctl.b: On the line
ctl.c: Straight opposite
cv.aria: A plan with two people and two cameras, and beside it the picture each camera takes
read.l1: On the left, camera 1
read.l2: On the left, camera 2
read.t: Angle between them
side.A: Gold
side.B: Blue
side.line: One behind the other
say.none: Both cameras are in the same place, so a cut changes nothing.
say.same: Camera 2 is on the green side. Left and right have not changed, and the two people still seem to face each other.
say.cross: Camera 2 has crossed the line. Gold and blue have changed sides and look the other way, as if they had suddenly swapped seats.
say.line: Camera 2 is right on the line. One person hides the other, and there is no left or right. A shot like this can serve as a bridge to the other side.
:::

But does crossing the line really confuse people? In 2019 researchers filmed a set of short comedy sketches with actors and ran three tests. First, 35 students had the rule explained to them and were told to look for violations. They still found only 42% of them, and raised false alarms at 8% of the cuts that kept the rule. Another 62 students simply marked anything confusing: 8.3% of the crossings, against 6.3% at the same points in versions that did not cross. That difference is real but small. (All these figures are medians.) In the last test people watched two different sketches, one of which broke the rule, and chose the one they liked better. Across 61 people the rule-breaker was chosen 51.9% of the time, which cannot be told apart from a coin toss. The sketches averaged 30 seconds and had only two or three people in them. A crowded scene in a real film may be different.

One great director built a whole style without the rule. Ozu Yasujiro knew the Hollywood way well and built his own. His camera sits low and works **all the way round** the characters, turning by multiples of 45 degrees, most often 90 or 180. In his films two people in conversation may look the same way in shot after shot.

::: diagram dg-circle keys=dg.circle
cap: Figure 4: Left, the 180-degree rule uses half the circle. Right, Ozu uses all of it, in steps of 45 degrees. (Seen from above; schematic.)
aria: Two plans: on the left all cameras stand in the half circle below the line; on the right eight camera positions are spread evenly round the whole circle
half: 180-degree rule
half2: half the circle
full: Ozu's way
full2: all of it, by 45°
:::

The axis is a handy agreement, not a law of the eye. It saves viewers some work, but clear and beautiful films have been made without it. {.take}

## What is a match on action, and why cut in the middle of a movement? {#ch5}

::: strings
toc: Match on action
:::

Change the shot halfway through a movement, and viewers are too busy waiting for it to finish to notice the change. {.law}

Someone picks up a cup. Halfway up, the picture changes to a close-up and the cup carries on to the mouth. What you remember is that they took a drink, not that there was a cut.

This is a **match on action**, or match cut on action. The idea is simple: the movement is not finished, so you are waiting for its end. The hard part is that the hand has to be in the right place in both shots.

::: lab ch5-model
model.title: 5. Does the hand match?
model.how: Lifting the cup takes 1.2 seconds. Choose when to cut, then let the second shot start early or late: a minus number repeats a bit of the movement, a plus number skips a bit. Play it each time. How many frames does it take before it looks wrong?
ctl.c: Cut at
ctl.o: Second shot is off by
cv.aria: Above, a person lifts a cup and the view cuts to a close-up; below, a line shows the angle of the arm, with the jump at the cut in red
read.w: The cut comes
read.m: Time slipped
read.j: The arm jumps by
when.before: before the move
when.during: during it
when.after: after it
say.match: A perfect match. The arm goes on from the same angle.
say.still: The hand is still at the cut, so the slip cannot be seen.
say.skip: {s} s has been skipped, and the arm misses {d} degrees.
say.twice: {s} s is shown twice: the arm falls back {d} degrees and does it again.
say.skipBig: {s} s has been skipped, and the arm leaps {d} degrees. More than half a second is outside what the experiment below tested.
say.twiceBig: {s} s is shown twice, and the arm falls back {d} degrees. More than half a second is outside what the experiment below tested.
:::

I chose how the arm moves: slow, fast, slow, through 100 degrees in all. The same slip in frames makes the biggest jump when you cut at the fastest moment. Cut while the arm is still, and there is no jump.

Does it have to be right to the frame? Apparently not. In a 2025 study up to half a second of action was repeated or left out. It made fairly little difference to how smooth people said the cut was, and none to whether they noticed that an actor's clothes had changed. In one experiment, leaving out half a second felt less smooth than repeating it; when that was tried again, the difference was gone (abstract). Editors who fuss over one or two frames may care about rhythm more than about being caught.

Hong Kong action films go further with cutting on movement. Bordwell calls their rhythm "pause, burst, pause": strike a pose, let fly, then hold still so the viewer can catch up. He counted the frames in one fight, where a man drops out of the air onto a car. The quick shots last well under a second; the final one runs for 62 frames.

::: diagram dg-burst keys=dg.burst
cap: Figure 5: The shots Bordwell counted, drawn to length, in frames (24 frames are one second). The first box shows only the 7 frames after the man enters the shot.
aria: Four boxes, seven, thirteen, eighteen and sixty-two frames long
top: Four shots in a row, in frames
fast: burst: one after another
rest: pause: time to see
:::

In these films every shot has to be clear. Bordwell complains that many later Hollywood action films went the other way: shaky pictures and very fast cuts feel fierce, but you cannot tell who hit whom.

A match on action can hide the join. It cannot hide a muddle. Fast is not the same as clear. {.take}

## Where do people look when they watch a film? {#ch6}

::: strings
toc: Where people look
:::

Once a film moves, everyone's eyes gather on the same small patch. That patch is what an editor joins. {.law}

In front of a painting, each person's eyes take their own route. In front of a film, a whole room often looks at one spot at one moment: the face that is talking, or the hand that has just moved.

The psychologist Tim Smith calls this **attentional synchrony**. He and his colleagues tracked the eyes of 42 people watching 26 short videos, including trailers, adverts and news. Of the picture features they measured, the best predictor of where people looked was **where something moved**. In about the first half second after a cut, their eyes were packed most closely together, and tended to land near the middle of the picture first.

::: diagram dg-gaze keys=dg.gaze
cap: Figure 6: Eight people's eyes around one cut. I placed the dots to show the idea; they are not data.
aria: Three pictures: before the cut the dots are split between left and right; just after it they crowd the middle; a little later most have moved to one place at the upper right
top: Each dot is where one person looks
before: Before the cut
before2: on two people
cut: cut
just: Just after
just2: back to the middle
later: A little later
later2: on the new target
:::

Editors can use this. If everyone is looking at the right of the picture before a cut, put what matters at the right of the next one, and no eye has to search. A reaching hand or a turning head can carry people's eyes to where the next shot needs them.

The picture does not control the eyes completely. In another experiment people watched videos of real places but had to work out quickly where each was filmed. Compared with just watching, their eyes spread out more, and were drawn less to people and to flickering spots (abstract). If you make a point of watching the background, you will see things other people miss.

These studies show that movement and gaze go together. But the things that move are often people. Whether we look because something moves or because it is a person is hard to pull apart. {.take}

## How many cuts do you miss, even when you are counting? {#ch7}

::: strings
toc: The cuts you miss
:::

Your eyes take in the whole picture, but you do not notice all of it. Change the part you did not notice, and you will not know. {.law}

After a scene, ask a friend how many cuts there were. They probably cannot say. But what if you tell them beforehand to count?

In 2008 Smith and John Henderson tried it. Seven people watched seven five-minute pieces of film and pressed a button at every cut they saw. They still missed 15.8% of them. How often depended a great deal on the kind of cut.

::: diagram dg-missed keys=dg.missed
cap: Figure 7: Share of cuts missed, by kind. Figures from Smith and Henderson 2008; seven viewers. Only cuts to medium shots or closer were sorted by kind.
aria: Bar chart: match on action thirty-two point four per cent missed, other cuts within a scene twenty-five point one, eyeline match ten point nine, scene change nine point four
action: Match on action
within: Other cuts within a scene
gaze: Eyeline match
between: Scene change
:::

They checked for blinks: hardly any missed cut fell on one. The eyes were open; the attention was elsewhere. Psychologists call this **inattentional blindness**, and for cuts, **edit blindness**. With only seven people these percentages are rough. What holds up is a split into two groups: matches on action and other cuts within a scene were missed more often than scene changes and eyeline matches. Match on action comes first, as editors would expect, but this study cannot separate it from the other cuts within a scene. Nor were eyeline matches better hidden than scene changes.

Now it is your turn. This short film is drawn by the page: {=ch7.sec} seconds, {=ch7.shots} shots.

::: lab ch7-model
model.title: 6. Press when you see a cut
model.how: Press Play. Every time the whole picture changes, press the big button underneath. The first time, try to follow the story too. At the end you will see which cuts you missed.
ctl.show: Name each cut
ctl.mark: Press here at every cut
cv.aria: A short film in simple drawings: someone walks down a street, goes in for tea and walks out into the rain; below it, a timeline
read.h: Caught
read.x: Missed
read.e: Extra presses
read.l: Average delay
join: ,
type.between: scene change
type.within: cut within a scene
type.action: match on action
type.gaze: eyeline match
say.wait: Press Play when you are ready.
say.run: Playing… press at every cut.
say.zero: You caught none. Play it again, or switch on "Name each cut".
say.some: You missed {p}%. Missed, by kind: {m}. On the timeline, red marks are cuts you missed and green ones are cuts you caught.
say.all: You caught them all. With so few cuts and such simple pictures, this is far easier than a real film.
say.first: The first shot. No cut yet.
say.named: Cut {n}: {k}.
say.calm: Your device is set to reduce motion, so the film is shown one shot at a time.
:::

The scoring is mine: a press counts if it comes 0.15 to 1.5 seconds after a cut. In the study above, people took 0.49 seconds on average. One person's score cannot show which kind of cut hides best. To separate "sees well" from "presses a lot", see [[signal-detection#step3|signal detection]].

Cuts are not the only thing people miss. In some short films from 1997, someone would, say, cross an empty classroom and start to sit down; the picture cut, and **a different actor** finished the movement. Only 33% of 40 viewers said they had noticed (as the same two authors reported a year later). It works without a cut as well. In another experiment a passer-by was giving directions when two people carried a door between them, and the person asking was swapped. Only 7 of 15 passers-by noticed. This is **change blindness**.

Do not make too much of it. In the same study, viewers who were told beforehand to look for changes missed fewer than 5% (as Smith and Henderson report it). Nothing was wrong with their eyes; nobody had asked them to look there. We can hold only a few things in mind at once anyway, and [[memory-attention#step0|"Attention, Memory & Interference"]] has a model of it that you can adjust.

This is also how continuity mistakes survive to the final film. The water in the glass goes up and down, and everyone is looking at the face. {.take}

## What is montage, and is the Kuleshov effect real? {#ch8}

::: strings
toc: Montage and Kuleshov
:::

Put different pictures next to a blank face, and people read different feelings in it. The effect exists, but it is weaker than the legend. {.law}

The legend goes like this. Around 1920 the Soviet director Lev Kuleshov took one shot of an actor with no expression and joined it to a bowl of soup, a woman in a coffin and a child at play. Viewers read hunger, sadness and happiness in the very same face.

::: diagram dg-kule keys=dg.kule
cap: Figure 8: The three faces are drawn exactly alike. Only the right side differs. (My own drawings. The original film does not survive, and accounts of what it showed vary.)
aria: Three rows: on the left of each the same blank face, on the right a bowl, a gravestone and a child
food: food
grave: a grave
child: a child
:::

The film is lost, and there is no reliable record of what was shown, or to whom. Later researchers had to start again, and their results do not agree.

- **1992.** Two American researchers repeated it, and most people simply said the face showed no emotion. Others later pointed out that each person saw only one trial, so a real effect could easily have been missed. (I read about this study in later papers.) {#r1}
- **2016.** Thirty-six people each watched 24 sequences with six emotions. They tended to choose the emotion that fitted the other picture. The authors put it carefully: some sort of Kuleshov effect does exist (abstract). {#r2}
- **2018.** Researchers found 20 people in the mountains of Turkey who had hardly ever watched film, and 20 regular viewers from the same region. None of the newcomers connected the face with the picture that followed. All the regular viewers did, yet only the grave changed the face for them: 55% said the man was sad. With the soup, nobody said he was hungry. {#r3}

You have already tried it in the model in chapter 3. The same face, next to a cake and next to a broken cup: did it look a little different?

Kuleshov found something else. Making a film in 1918, he lacked shots of his actors looking at a row of electricity poles, so he joined shots of them looking out of the picture to separate shots of poles. On the screen they were in one place, a place that did not exist.

From here the word **montage** has two meanings. The wide one is simply editing. The narrow one belongs to the Soviet directors of the 1920s. They did not want to hide the join. They wanted two pictures to strike each other and give off a new meaning. In 1929 Sergei Eisenstein listed several kinds. The simplest looks only at **length**: shots are arranged in a fixed proportion and then made shorter, round after round, and tension rises whatever the pictures show. If you dragged all three shots shorter in chapter 3, you did the smallest possible version. Tension has another source too: the audience knows something that the characters don't; see [[what-makes-a-story-suspenseful#ch7|What Makes a Story Suspenseful?, chapter 7]].

Hollywood's continuity asks how to make people forget the cut. The Soviet directors asked how to make people feel it. Both are alive: the first in most conversations on screen, the second in title sequences, adverts and music videos. For how two pictures were joined within one frame before computers, see [[how-green-screen-works#ch7|How Does Green Screen Work?, chapter 7]]. {.take}

## Have shots really been getting shorter for a hundred years? {#ch9}

::: strings
toc: Are shots getting shorter?
:::

Not all the way. When sound arrived shots first got longer, and only later shrank to what we see today. {.law}

One story was filmed in 1940 and again in 1998, as *The Shop Around the Corner* and *You've Got Mail*. In the part where two men walk up to a café and look inside, the first film uses 2 shots. The second uses 41.

To compare films, people use the **average shot length**: running time divided by the number of shots. Cutting and his helpers went through 210 popular English-language films frame by frame, ten for every fifth year from 1915 to 2015.

::: diagram dg-eras keys=dg.eras
cap: Figure 9: Average shot length in four periods. Figures from Cutting 2016: 30 silent films, and 60 in each of the other groups.
aria: Bar chart: silent films seven point five seconds, early sound films ten point five, middle period seven point zero, recent films four point three
silent: Silent (1915–1925)
early: Early sound (1930–1955)
mid: Middle (1960–1985)
late: Recent (1990–2015)
unit: average seconds per shot
:::

Silent films were not slow. When sound came, American films went from 4.8 seconds a shot in 1924–29 to 10.8 in 1928–33, by Barry Salt's count, and Europe did much the same. The two counts give different numbers for silent films. They also cover different films and years; Cutting's go back further. From the early sound films to recent ones, cutting became about {=ch9.x} times as fast.

::: lab ch9-model
model.title: 7. How many cuts in a minute?
model.how: Choose a period. See how short and long shots are shared out, and into how many pieces the one-minute strip below is cut.
ctl.group: Choose a period
ctl.silent: Silent
ctl.early: Early sound
ctl.mid: Middle
ctl.late: Recent
ctl.short: Short video
ctl.s: How uneven the lengths are
cv.aria: A curve shows how many shots have each length, with the average as a gold line and the median as a dashed blue line; below, a strip stands for one simulated minute
cv.x: length of a shot (s)
cv.y: how many
cv.min: one simulated minute
read.m: Average (gold line)
read.d: Median (dashed blue)
read.u: Under 2 seconds
read.h: Shots an hour
say.silent: Silent films averaged 7.5 seconds, already faster than the early sound films that followed.
say.early: Early sound films averaged 10.5 seconds, the longest of the four periods.
say.mid: From the 1960s to the 1980s the average came back to 7.0 seconds.
say.late: Recent films average 4.3 seconds. With a shorter average, more of the shots are very short: compare "Under 2 seconds" with the other periods.
say.short: Short videos average 2.59 seconds. This number comes from a different collection (next chapter), so do not compare it directly with films.
:::

Averages mislead. Most shots are shorter than the average, and a few long ones pull it up. Salt found that shot lengths roughly follow a **lognormal distribution**: a heap of short ones and a long tail to the right. Over more than 1,500 sound films, the median was on average only 0.62 of the mean. The model's setting of {=ch9.sigma} is worked back from that 0.62. Silent films are more even: over 186 of them the figure was 0.71, so for the silent setting, drag the slider to about {=ch9.sigmaSilent}. I found no such figure for short videos; that curve only borrows the shape. By this reckoning early sound films average 10.5 seconds, yet half of their shots are under {=ch9.med}. Not every film fits the curve: Salt says that even among films averaging under 20 seconds, only about half fit it well.

Why shorter? Cutting and his colleagues think that short shots and more movement hold viewers' attention more firmly. Bordwell is more specific. Since the 1960s conversations have been cut fast too, with a close view for almost every line; he calls this "intensified continuity". There are probably several causes, and these numbers cannot tell us which. Still less do they show that people today have no patience.

Nearly all of these counts are of English-language films. I found no equally careful count of a hundred years of cinema from the rest of the world. There are some early figures: French films of the later 1930s ran to about 13 seconds a shot, well above the 8.7 of American films at the time. {.take}

## What are short videos and headsets changing? {#ch10}

::: strings
toc: The frontier
:::

The screens have changed. People have only begun to measure which of the old rules still work. {.law}

Scroll through short videos and the picture changes every two or three seconds, with captions, stickers and pictures inside pictures. Are those still cuts?

- **How fast are short videos cut?** In 2023 a team building a program to find cuts marked them in 853 short videos from one big platform. The average video lasted 39.5 seconds and the average shot 2.59. A set of BBC programmes in the same paper came to 6.57. But these videos were chosen to test a program, and do not stand for all short video. {#f1}
- **What counts as a shot?** The same paper lists what makes short video hard: several transitions mixed together, pictures inside the picture, and game recordings where the scene was never real. Until people agree how to count, there is no agreed average. {#f2}
- **What if viewers turn their own heads?** In 2017 a study had 49 people watch edited 360-degree video in a headset. They understood the different kinds of cut equally well. But if the important thing was not in front of them after a cut, they spent a while looking around. {#f3}
- **Why do cuts not feel like jumps?** The best answer so far is that attention is on people and events. Yet most of the experiments used a few dozen people, clips a few minutes long and a laboratory. We know much less about whole films in a full room. {#f4}

::: diagram dg-sets keys=dg.sets
cap: Figure 10: Average shot length in four sets of video from one paper. Each set was chosen for its own purpose, so compare them only roughly. Figures from AutoShot 2023.
aria: Bar chart: short videos two point five nine seconds, broadcast video five point six five, BBC programmes six point five seven, web videos fifteen point three four
short: Short videos (SHOT)
rai: Broadcast video (RAI)
bbc: BBC programmes (BBC)
clip: Web videos (ClipShots)
unit: average seconds per shot
:::

Which short videos reach you is a separate question; see [[why-some-things-go-viral#ch10|chapter 10 of "Why Do Some Things Go Viral?"]].

Some people worry that fast cutting harms attention. Even if watching fast videos and concentrating badly do go together, that does not show that one causes the other. For people who use several screens at once, the studies disagree; see [[what-switching-tasks-costs#ch8|chapter 8 of "Is Multitasking a Myth?"]]. {.take}

## How do you analyse the editing of a scene? {#ch11}

::: strings
toc: How to read a scene
:::

Turn off the sound, count, and ask of every cut: what does it connect? {.law}

Pick a scene you like. Two or three minutes is enough. Watch it once as usual, then again with the sound off and a sheet of paper for your tally.

::: diagram dg-tally keys=dg.tally
cap: Figure 11: The tally for the short film in chapter 7: {=ch7.cuts} cuts, {=ch7.shots} shots, {=ch11.asl} seconds a shot on average.
aria: A tally sheet: three scene changes, six cuts within a scene, three matches on action, three eyeline matches, fifteen in all
between: Scene change
within: Within a scene
action: Match on action
gaze: Eyeline match
sum: In all
:::

Then ask these questions:

{.qs}
1. **How many cuts are there?** Running time divided by the number of shots is the average shot length. There is always one more shot than there are cuts. {#q1}
2. **What kind is each one?** Look for the cuts halfway through a movement; they are easy to miss. {#q2}
3. **Who is on the left and who is on the right?** Does the camera cross the line? If so, were you confused? {#q3}
4. **Where were you looking before the cut, and where do you need to look after it?** Do your eyes have to search? {#q4}
5. **Do the shots get shorter or longer?** What is happening in the story where that changes? {#q5}
6. **Cover the shot before it. Does the face still mean the same thing?** {#q6}

You can use this for your own videos too. Start with a wider shot that shows where people are. Keep each speaker on their own side. If you want another angle, change it halfway through a movement. After the cut, put what matters where people are already looking. And where you want to startle them, turn one of these round.

A cut can hide because viewers are looking for a story. Leave them a question, let the next picture answer it, and they will forgive you for changing everything in between. {#sum .sum}

All the models are simplified. The people are simple drawings, the arm turns through a single angle, and the film lasts about half a minute. Real editing also works with sound, acting and light, and none of that is counted here. {.take}

::: footer
**Main sources** ("abstract" means only the abstract was read; the full list of claims is in this page's writing notes)

**Motion and flicker**: Galifret, <a href="https://doi.org/10.1016/j.crvi.2006.03.008" rel="noopener">2006</a> (also the source here for Wertheimer, Porter and projector flash rates); Davis et al., <a href="https://www.nature.com/articles/srep07861" rel="noopener">2015</a> (abstract); limits for safe flashing, <a href="https://www.w3.org/TR/WCAG22/#dfn-general-flash-and-red-flash-thresholds" rel="noopener">WCAG 2.2</a>.

**Types of cuts and their history**: <a href="https://filmanalysis.yale.edu/editing/" rel="noopener">Yale Film Analysis Guide</a>; Bordwell, <a href="https://www.davidbordwell.net/blog/2007/05/27/intensified-continuity-revisited/" rel="noopener">2007</a> (continuity, *The Shop Around the Corner*), <a href="https://www.davidbordwell.net/blog/2008/12/28/a-glance-at-blows/" rel="noopener">2008</a> and <a href="https://www.davidbordwell.net/blog/2011/01/14/planet-hong-kong-the-dragon-dances/" rel="noopener">2011</a> (Hong Kong action) and <a href="https://www.davidbordwell.net/blog/category/directors-ozu-yasujiro/page/3/" rel="noopener">on Ozu</a>; <a href="https://www.bfi.org.uk/sight-and-sound/ozu-yasujiro-master-time" rel="noopener">BFI on Ozu</a>; Eisenstein, <a href="https://doi.org/10.5040/9781838711023.ch-011" rel="noopener">"The Fourth Dimension in Cinema", 1929</a> (in translation).

**How viewers watch**: Smith and Henderson, <a href="https://doi.org/10.16910/jemr.2.2.6" rel="noopener">2008</a>; Mital et al., <a href="https://homepages.inf.ed.ac.uk/rhill2/pubs/Mital_(2011)_Clustering_of_gaze_during_dynamic_scene_viewing.pdf" rel="noopener">2011</a>; Smith, <a href="https://www.davidbordwell.net/blog/2011/02/14/watching-you-watch-there-will-be-blood/" rel="noopener">2011</a>; Smith and Mital, <a href="https://doi.org/10.1167/13.8.16" rel="noopener">2013</a> (abstract); Simons and Levin, <a href="https://gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/1998-simons.pdf" rel="noopener">1998</a> (which also reports the 1997 films with two actors); Kachkovski et al., <a href="https://pure.hud.ac.uk/ws/files/16045791/Kachkovski_17_180Rule_OA.pdf" rel="noopener">2019</a>; Zhu et al., <a href="https://doi.org/10.1037/aca0000753" rel="noopener">2025</a> (abstract); Schwan and Ildirar, <a href="https://doi.org/10.1177/0956797610372632" rel="noopener">2010</a> (abstract).

**Kuleshov**: Barratt et al., <a href="https://doi.org/10.1177/0301006616638595" rel="noopener">2016</a> (abstract); Ildirar and Ewing, <a href="https://ueaeprints.uea.ac.uk/62291/" rel="noopener">2018</a>; Calbi et al., <a href="https://doi.org/10.3389/fpsyg.2017.01684" rel="noopener">2017</a> (for the criticism of the 1992 study).

**Shot length**: Cutting, <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5256470/" rel="noopener">2016</a> ("The evolution of pace in popular movies"); Cutting et al., <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3485803/" rel="noopener">2011</a>; Salt, <a href="https://cinemetrics.uchicago.edu/article/616e7ecc-7915-4768-b84d-7dec79aa77c2" rel="noopener">statistics on Cinemetrics</a>; O'Brien, <a href="https://cinemetrics.uchicago.edu/article/27adf18a-21ad-442b-b186-0c7f3b8cb2d1" rel="noopener">2005</a> (the coming of sound); short video, Zhu et al., <a href="https://arxiv.org/abs/2304.06116" rel="noopener">AutoShot 2023</a>; headsets, Serrano et al., <a href="https://doi.org/10.1145/3072959.3073668" rel="noopener">2017</a>.
:::
