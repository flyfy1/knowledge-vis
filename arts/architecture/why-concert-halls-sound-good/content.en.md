---
lang: en
title: Why Do Concert Halls Sound Good? Reverberation and Side Walls
desc: Concert hall acoustics: why one hall sounds alive and another dead. How reverb works, Sabine's formula and its limits, side walls, and five models to try.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ms: {v} ms
u.s: {v} s
u.us: {v} µs
u.db: {v} dB
u.pct: {v}%
u.m: {v} m
u.m2: {v} m²
u.deg: {v}°
au.play: ▶ Play
au.stop: ■ Stop
au.vol: Volume
:::

# Why Do Concert Halls Sound Good? Reverberation and Side Walls {#hero}

::: strings
kicker: Arts · Architecture · An Interactive Essay
:::

The same orchestra, the same piece:<br>why does it sound alive in one hall and dead in another? {.sub}

**The difference lies in the sound that arrives after the direct sound.** An instrument reaches your ears by the straight path first. Then the walls and the ceiling send it back, again and again. The first few reflections, above all those from the sides, make the sound broad and close. The dense crowd that follows is called reverberation, and it sets how long a note hangs in the air. Width, height, walls and seats all work on these two things. Which result sounds better is partly something you can measure and partly taste. {.lead}

This essay was written by an AI. Outside facts were checked against sources I opened; for some papers I could read only the abstract, and the text says so. The models are simplified, and values I chose myself are marked. The sounds are computed in your browser and are not recordings of any hall. Nothing plays until you press Play, it starts quiet, and you can stop it at any time. If you can't hear it, or would rather not, each sound has a picture drawn from the same numbers. {.note}

## What do you actually hear in a concert hall? {#ch1}

::: strings
toc: Direct sound, early reflections, reverberation
:::

Three things: the direct sound, then a few separate early reflections, then reverberation, in which nothing can be told apart. {.law}

Clap once in a bathroom, then once in the middle of a playing field. The hands are the same and the sound is not. On the field you hear only the clap itself. In the bathroom you also hear all the copies the walls send back.

A concert hall works the same way. Sound travels about 343 metres a second. The direct sound takes the shortest path and arrives first. Sound that has met one wall has gone ten metres or so further, and arrives some hundredths of a second later. After that come sounds that have met many walls, from all directions, ever denser and ever weaker.

::: diagram dg-three keys=dg.three
cap: Figure 1: What reaches the ear after one clap. The gold and cyan bars are calculated for the opening setting of the model below; the violet reverberation is schematic.
aria: Diagram: time runs along the bottom; a tall gold bar at the left is the direct sound, a few cyan bars after it are early reflections, and after 80 milliseconds comes a dense field of low violet bars
a: direct sound
b: early reflections
c: reverberation
x: milliseconds
:::

**80 milliseconds** is the usual border between "early" and "late". It is a convention for measuring, not a gate inside the ear. Roughly speaking, reflections that come early merge with the direct sound and are heard as part of the instrument. The late ones are heard as the room.

How long the first reflection lags behind the direct sound is called the **initial time-delay gap**. In a lecture in 2007 the acoustician Leo Beranek gave about 15 milliseconds for Boston's Symphony Hall and called that about optimum. Above roughly 35 milliseconds, he said, a hall sounds like an arena and loses its intimacy. That is his judgement.

::: lab ch1-model
model.title: Who arrives first? Move the walls and the seat
model.how: This is an empty box: two side walls, a ceiling and a back wall. Lower the ceiling slowly and see when violet gets ahead of cyan; then widen the hall. The height of a bar on the time line shows how far it is below the direct sound, about 24 dB for the shortest. I chose the 42 metres from stage to back wall, and that each wall keeps nine tenths of the energy. Only mirror-like reflections are counted, with no balconies, seats or bending round edges, so this is no real hall.
ctl.w: Width of the hall
ctl.h: Height of the ceiling
ctl.d: Distance from the orchestra
ctl.x: Off the centre line
cv.aria: Above, a plan and a cross-section of the hall with the paths of the direct sound and the first reflections; below, a time line with one bar for each arrival
cv.plan: seen from above
cv.sect: cut across
cv.time: 0 to 100 ms (tinted: the first 80)
cv.x: ms after the direct sound
read.g: First reflection lags by
read.f: It comes from the
read.n: Reflections within 80 ms
read.l: Early energy from the sides
val.side: side wall
val.ceil: ceiling
val.other: back wall
val.direct: direct sound
say.side: The first to arrive comes off a <em>side wall</em>, {g} ms late, after {m} extra metres.
say.ceil: The first to arrive comes off the <em>ceiling</em>, {g} ms late, after {m} extra metres. It comes from overhead, so both ears get almost the same; chapter 6 shows why that matters.
say.other: The first to arrive comes off the <em>back wall</em>, {g} ms late, after {m} extra metres. You sit far back, and the side walls and ceiling are further off still.
say.late: That gap is longer than Beranek's 35 ms.
:::

At the opening setting the first reflection lags by {=ch1.gap} milliseconds. On the centre line, where both walls are equally far away, the gap grows to {=ch1.gap0}. Real halls often have balcony fronts, which are much closer to many seats and can shorten it.

There is a simple rule hidden in the model. On the centre line the side walls answer first as long as the hall is narrower than twice its height minus 3.2 metres. Under an 18-metre ceiling the limit is {=ch1.w18} metres. Under an 8-metre ceiling it shrinks to {=ch1.w8}. (The 3.2 metres are the heights of the instrument and the ear in the model, added up.) Narrow and high is just what the old concert halls look like.

Reflections are not all gain. Two waves that arrive at different times can cancel at some frequencies; see [[interference#step1|Interference]]. The model counts only arriving energy and leaves this out. {.take}

## What is the difference between echo and reverberation? {#ch2}

::: strings
toc: Echo and reverberation
:::

An echo is one repeat you can pick out. Reverberation is hundreds or thousands of repeats blurred into one, slowly growing weaker. {.law}

Shout "hey" across a valley, and after a while the valley says "hey" back. That is an echo. Shout it in an empty stairwell and the word grows a tail, but you can't count the copies. That is reverberation.

::: diagram dg-echo keys=dg.echo
cap: Figure 2: Above, an echo: a stretch of quiet, then the sound once more. Below, reverberation: one reflection on top of the next, with no gaps. (Schematic, not to scale)
aria: Diagram: in the upper row a gold bar, an empty stretch and a cyan bar; in the lower row a gold bar followed by a field of violet bars that get shorter and shorter
e: echo
r: reverberation
gap: quiet, then once more
many: too dense to tell apart
:::

Both are the same event: sound hits something and comes back. What differs is spacing and density. If one strong reflection arrives very late, with nothing around it to hide it, you hear an echo. That is why designers dread a large, bare back wall. If it stands 40 metres from the front of the stage, the sound goes 80 metres there and back, which takes almost a quarter of a second.

Why don't early reflections sound like echoes? Because hearing has a habit called the **precedence effect**: when several copies of a sound arrive close together, the first one decides where you hear it, and the others blend in (Litovsky and colleagues, 1999, abstract of a review). So the music seems to come from the stage and not from the wall.

If you want to set the spacing and number of echoes yourself, [[convolution#step5|the lesson on convolution]] has a model that plays. For measuring distance with an echo, see [[sound-waves#step4|Sound Waves]].

There is no single number for "how late is an echo". It depends on the kind of sound, how strong it is, and what other reflections surround it. The 0.1 seconds in the lesson on sound waves is a rule of thumb for a clap and one bare wall. {.take}

## How is reverberation time calculated? Sabine's formula and its limits {#ch3}

::: strings
toc: How to calculate reverberation time
:::

In a bigger hall sound travels longer between walls. With softer walls it loses more at each one. Reverberation time is volume divided by absorption, times a constant. {.law}

An emptied room booms when you speak in it. Put down a carpet, hang the curtains, and it stops. The room is no smaller. What changed is how much sound the walls and floor swallow.

**Reverberation time** is defined as the time sound takes to fall by 60 decibels once its source has stopped. Sixty decibels means that one millionth of the energy is left. It is written T60.

::: diagram dg-sixty keys=dg.sixty
cap: Figure 3: When the source stops, the level goes down at a steady rate, like someone walking down stairs. The time it takes to go down 60 dB is the reverberation time. For decibels and logarithms, see the lesson on exponents and logarithms.
aria: Diagram: the vertical axis runs from 0 to minus 60 decibels; a level line slopes down after the source stops until it reaches minus 60, and an arrow below marks that stretch of time as T60
stop: source stops
t: T60
p20: one hundredth left
p60: one millionth left
:::

In 1895 Harvard's new Fogg Art Museum had a lecture room in which nobody could follow a lecture. The university asked a young physics teacher, Wallace Sabine, to do something about it. He found that a sound took 5.61 seconds to die away. Then he laid cushions along the seats, row by row, and measured again after each batch. The more cushions, the shorter the time, down to 0.75 seconds. The pattern was very regular: time went inversely with absorption.

**T60 = {=ch3.k} × volume ÷ absorption** {.eq #eq1}

Volume is in cubic metres. Absorption is in square metres, meaning "worth so many square metres of open window". Sound that leaves by a window does not come back, so a square metre of open window counts as 1. A hall of 19,000 cubic metres needs about {=ch3.a2} square metres to have 2 seconds.

Where does the constant come from? A ray of sound bouncing round a room travels, on average, four times the volume divided by the wall area between one wall and the next. If you know how often it hits and how much it loses each time, you can work out when a millionth is left. That gives {=ch3.k}. The average of Sabine's own measurements was 0.164.

### Too much absorption, and the formula breaks {#h.dead .sub3}

Imagine a room whose walls swallow all sound. When the source stops, nothing comes back, so the reverberation time should be 0. But however large the bottom of Sabine's fraction gets, it stays finite, and the answer is not 0. For a small room of 3.17 × 2.60 × 1.95 metres that Beranek discusses, fully absorbing, the formula still gives {=ch3.box} seconds. (Beranek drew another conclusion: keep the formula, and allow a square metre of very absorbing material to count as more than 1.)

The trouble is that Sabine's formula treats losses that come in lumps as if they leaked away steadily. With little absorption that hardly matters. With a lot it does. In 1930 Carl Eyring wrote another formula for "dead" rooms, meaning very absorbing ones. It counts the loss wall by wall, and it gives exactly 0 when everything is absorbed. Below, let the rays hit the walls themselves and see who is right.

::: lab ch3-model
model.title: Send 1,500 rays against the walls
model.how: The gold line is counted: 1,500 rays leave one point and keep part of their energy at each wall. The dashed cyan line is Sabine, the dotted violet one Eyring. First drag the absorption from 5% to 95% and watch the two formulas part. Then press "Only the floor absorbs", and last add "Smooth walls". Rough walls send sound off in any direction. When the floor alone soaks up most of what hits it, few rays survive, so 12,000 are sent. Absorption by the air and the bending of waves are left out; the number of rays and where they start are my choice.
ctl.room: Room
ctl.box: Small room
ctl.class: Classroom
ctl.hall: Concert hall
ctl.a: Average absorption
ctl.floor: Only the floor absorbs
ctl.mirror: Smooth walls
cv.aria: Seconds run along the bottom and decibels up the side; a solid gold line is the decay counted from the rays, dashed cyan and violet lines are the predictions of the two formulas
cv.ray: counted
cv.sab: Sabine
cv.eyr: Eyring
cv.x: seconds after the stop; left: dB
read.t: T60, counted
read.s: Sabine's formula
read.e: Eyring's formula
read.p: Really fallen at Sabine's time
val.none: no single value
val.over: over 60 dB
say.fit: Counting gives {t}, Sabine says {s}. They are less than 5% apart, so the formula will do.
say.long: Counting gives {t}, Sabine says {s}: <em>the formula is {p}% too long</em>.
say.short: Counting gives {t}, Sabine says {s}: <em>the formula is {p}% too short</em>.
say.hang: The gold line is no longer straight, so there is no single T60. At Sabine's time the sound has fallen by only <em>{d}</em> dB: rays going back and forth between smooth walls never touch the floor, and they linger.
say.cap: The floor already absorbs everything, so the average stays at {a}% however far you drag.
:::

For the concert-hall box with 25% absorption and rough walls, Sabine gives {=ch3.s25} seconds, Eyring {=ch3.e25}, and counting {=ch3.t25}. At 80% the three are {=ch3.s80}, {=ch3.e80} and {=ch3.t80}: Sabine is far too long, and Eyring now about a fifth too short.

Now press "Only the floor absorbs" and leave the walls rough. With a floor that swallows everything, the average is {=ch3.fa}%. Sabine gives {=ch3.fs} seconds, Eyring {=ch3.fe}, and counting only {=ch3.ft}: this time both are too long. A ray that leaves a wall can't hit the same flat wall next. The rays that are left all come from somewhere other than the floor, so they meet it more often than the average says.

Smooth walls do the opposite, and that experiment matters most. In a concert hall much of the absorption is on the floor, where people sit, while the walls tend to be hard. If those walls are parallel and also smooth, sound runs back and forth between them and neither formula works. The niches, statues and coffered ceilings of old halls break it up. Between two parallel walls some frequencies also form [[standing-wave|standing waves]], which the model leaves out.

The average path in the box is {=ch3.mfp} metres, and the rays in the model come out almost exactly at four times volume over area, which is one way I checked it. For estimating with random draws in general, see [[monte-carlo|the lesson on Monte Carlo]]; for the logarithms, [[exponents-logarithms|Exponents and Logarithms]]. {.take}

## What is a good reverberation time? Churches, halls and studios {#ch4}

::: strings
toc: Good times for churches, halls and studios
:::

There is no best length. Speech wants it short, a symphony longer, and organ music or chant can take longer still. {.law}

Speak fast in a cathedral and each word lands on the one before it. Nobody can follow. In the same building a slow line of chant seems to float.

::: diagram dg-long keys=dg.long
cap: Figure 4: Some figures I could find, on a scale of equal ratios, not equal seconds. The control room is a recommendation. Chamber and concert halls are full, at middle frequencies. Shanghai is the designers' published figure for a full hall. Notre-Dame is an older figure quoted in a paper, at 1,000 Hz.
aria: Chart: the axis runs from 0.2 to over 5 seconds; control room 0.2 to 0.4, chamber music halls 1.5 to 1.7, well-rated concert halls 1.7 to 2.0, Shanghai Symphony Hall 2.3, Notre-Dame in Paris about 6
a: control room
b: chamber music halls
c: well-rated halls
d: Shanghai Symphony Hall
e: Notre-Dame, Paris
x: reverberation time (s)
:::

A recording control room needs only 0.2 to 0.4 seconds, as the European Broadcasting Union recommends, because the engineer wants to hear the recording and not the room. Beranek sorted concert halls by the opinions of conductors and critics, and found that the well-rated ones mostly have 1.7 to 2.0 seconds when full. Notre-Dame in Paris had about 6 seconds at 1,000 Hz, and more in the bass. That is an older figure quoted in a paper of 2020, which notes that the original does not say how it was measured.

The instrument matters too. In an experiment published in 2022, sixteen music experts judged solo recordings that had been given the measured reverberation of different halls. The favourable values were 1.2 to 2.0 seconds for solo piano and 1.8 to 2.4 for solo violin (Hidaka and Nishihara, abstract).

::: lab ch4-model
model.title: Eight notes in different rooms
model.how: Listen to "Control room" first, then "Cathedral". Next leave the reverberation alone and only spread the notes out. Picture and sound come from the same numbers: gold while the notes are being played, violet afterwards; the cyan ticks mark where each note starts. The reverberation is made of random noise and is not any real hall. I chose the tone, the strength of the reflected sound (total energy = direct sound × seconds) and its delay of 15 ms.
ctl.p1: Control room 0.3 s
ctl.p2: Concert hall 2 s
ctl.p3: Cathedral 6 s
ctl.t: Reverberation time
ctl.g: Between two notes
ctl.dry: No reverberation
cv.aria: The level of eight notes over time; with longer reverberation the dips between the notes fill up and the tail at the end grows
cv.top: level (dB, loudest = 0)
cv.x: seconds
read.l: Old notes' reverberation when a new one starts
read.c: Early against late energy (C80)
read.b: New notes before one has faded
val.dry: no reverberation
val.gone: below −60 dB
say.dry: No room, just eight dry notes.
say.clear: The old notes' reverberation is <em>{l} dB</em> below the new note's. The notes stay apart.
say.blend: The old notes' reverberation is only <em>{l} dB</em> below the new note's. They run together, but you can still hear a new one begin.
say.mud: The old notes together are now <em>{l} dB louder</em> than the new one, which is buried.
:::

"Old notes" adds up the reverberation of every earlier note and compares it with that of the new one. With 200 milliseconds between notes it is {=ch4.l2} dB in a 2-second hall and {=ch4.l6} dB in a 6-second church. Spread the notes to 400 milliseconds in the 2-second hall and it drops to {=ch4.l24} dB. In one and the same hall fast music can blur while slow music does not.

**C80** is a common measure of clarity: the energy of the first 80 milliseconds against everything after. This model has only the direct sound and one even tail, and at 2 seconds it gives {=ch4.c2} dB. Real halls have the early reflections of chapter 1, and seats at different distances, so their values differ.

### A hall without a roof: Epidaurus {#h.epi .sub3}

The Greek theatre at Epidaurus has no roof and next to no reverberation, yet it is famous for being audible in the last row. On 28 April 2004 researchers from the University of Patras measured it, empty. The early reflections fell by about 40 dB within 60 milliseconds, and an index of how well speech is understood (RASTI) was close to perfect everywhere.

::: diagram dg-epi keys=dg.epi
cap: Figure 5: The theatre cut from front to back. At the distant seats the direct sound comes first, then about 1.3 ms later a reflection from the seats just in front, and at 3.5 to 4 ms one from the round floor (measured). So short a delay only strengthens the direct sound. (Schematic, not to scale)
aria: Diagram: a source on the ground at the left, stone steps rising to the right; three lines run from the source to a listener high up, one straight, one by way of the seats in front, one by way of the floor
a: direct sound
b: off the seats in front
c: off the floor
floor: round floor
seats: stone seats
:::

Can you really hear a whisper, or a match being struck, from the top row? Those measurements don't settle it. The source was a loudspeaker giving 105 dB at one metre, far more than a whisper. But we can do a sum with the background noise they found, about 40 dB (A-weighted) on average that day. In the open, sound at 60 metres is {=ch4.fall} dB weaker than at one metre ([[sound-waves#step7|6 dB less for each doubling of distance]]). To arrive just as loud as the noise, it must have {=ch4.need} dB at one metre. That is a loud voice, not a whisper. Reflections help somewhat, a still dawn is quieter, and an ear can pick out some sounds a little below the noise, but the gap is large.

A group from Eindhoven tested the legend and reported on it in 2017 (Hak and colleagues, abstract). They measured at 264 places in the theatre, measured separately how strong a falling coin, a struck match and a whisper are, and compared the result with the background noise. They found no evidence of the exceptional sound transmission so often claimed. According to their university's news page, the words of a whisper can be made out only in the front row, while a loud, well-projected voice is understood right up to the highest seats. **So a well-projected voice carries to the top, and a whisper does not.**

The explanation of why it is so clear is still moving. A calculation of 2007 has the rows of seats act as a filter that passes sound from the stage and holds back the noise around it (Declercq and Dekeyser, abstract). A model of 2023 has sound bending round the edge of each step and adding up on the way to the top (Kaleris and colleagues, abstract).

A symphony would sound very dry there. A good place for speech is not a good place for every kind of music. {.take}

## Why are shoebox concert halls so highly rated? {#ch5}

::: strings
toc: Shoebox and vineyard halls
:::

In a hall that is long, narrow and high, no seat is far from a side wall. That is its strength. Part of its fame also comes from age and habit. {.law}

A shoebox is a plain shape: two long parallel walls, not far apart, under a lid that is not too low. The Musikverein in Vienna, the Concertgebouw in Amsterdam and Symphony Hall in Boston all come close to it.

Boston's hall opened in 1900, with Sabine as adviser. By Beranek's account, the shoebox shape and the width of no more than 22.9 metres were the choice of the orchestra's owner, Henry Lee Higginson, and the width was chosen for its looks. The architect asked for the niches, statues and coffered ceiling. Sabine used his new formula to work out how high the ceiling should be. In an article of 1900 he predicted 2.31 seconds. Beranek gives 1.9 seconds for the full hall. Chapter 8 shows how much depends on how you count the audience.

::: diagram dg-plan keys=dg.plan
cap: Figure 6: Two plans. Left, the side walls send sound to most of the seats. Right, the audience sits round the orchestra in terraces; there are no long side walls, so the fronts of the terraces and panels overhead must do their work. (Schematic, not to scale)
aria: Diagram: on the left a rectangular hall with the orchestra at one end and two rays bouncing off the side walls to the audience; on the right a many-sided hall with the orchestra in the middle and blocks of seats all round
l: shoebox
r: vineyard
lt: side walls close by
rt: people all round
:::

### The right reverberation time, and still wrong {#h.ph .sub3}

In September 1962 Philharmonic Hall opened at Lincoln Center in New York. The acoustic consultants were Beranek's own firm, which had studied sixty halls in twenty countries first. Reviews were mixed, and the orchestra and its conductor were soon unhappy. According to a history put together from the orchestra's archive, Leonard Bernstein complained of weak bass and no sense of being surrounded by sound.

Manfred Schroeder and colleagues at Bell Laboratories measured the hall with a computer. They reported in 1966 that it had originally had 1.9 seconds, judged by the early part of the decay, and 2.1 by the later part (500 to 1,000 Hz, main floor; the abstract does not say whether full or empty). There is nothing odd about those numbers. But on the main floor **reflections from the sides were lacking, and so was bass**. After alterations the bass was mended, while side reflections were still stronger on the second terrace than on the main floor (abstract). In 1976 the interior was torn out and rebuilt. In 2022 a new room opened inside the old shell; by its acoustician's own account, the plan was to take out more than 500 seats and move the stage almost 8 metres into the hall.

So reverberation time is a useful number. It is not a school report.

### Sitting round the orchestra {#h.vine .sub3}

In 1963 the Berlin Philharmonie, designed by Hans Scharoun, put the orchestra in the middle and the audience on slopes around it, as in a vineyard. People see well, sit close, and feel part of one gathering. Many new halls followed.

One of them is Shenzhen Concert Hall in China (2007). Its acousticians, Nagata Acoustics, call the layout a "canyon terrace": 25,000 cubic metres, 1,576 seats, up to 45 metres wide where the audience sits, under a ceiling 25 metres high. Reflecting panels hang about 14 metres above the stage. The reverberation time is 2.2 seconds empty and 2.0 full. At 45 metres the side walls can't help much, and other surfaces must supply the early reflections. Go back to the model in chapter 1, make the hall as wide as it goes, and watch the gap grow.

Opinions on this shape are divided. In 2019 the Finnish researchers Tapio Lokki and Jukka Pätynen criticised it: in the vineyard halls they had studied, they wrote, early reflections from the sides were too weak and the sound did not surround you enough. They also state that not all of their opinions have solid scientific backing, and that they come mainly from listening in a laboratory to empty halls, without a picture. On the other side, halls of this kind go on being built. Chapter 10 has a finer experiment.

I have not graded any hall. Two seats in one hall may differ more than two halls do. {.take}

## Why does sound from the side matter? {#ch6}

::: strings
toc: Side reflections and two ears
:::

Sound from overhead reaches both ears at once. Sound from the side reaches one first and the other later. The less alike the two ears' signals are, the broader the sound. {.law}

Shut your eyes and have someone shake a bunch of keys straight ahead of you, then to your right. The second time, your right ear hears it sooner and louder. That small difference is what the brain uses to tell direction.

A reflection from the ceiling comes down the middle, so both ears get the same, and it only makes the sound stronger. A reflection from a side wall splits the ears. When many of these pile up you can no longer tell directions. What is left is the feeling that the orchestra has grown wider and the sound is all around you.

The idea is not new. Harold Marshall wrote in 1967 about the cross-section of concert halls, Michael Barron in 1971 about "the need for lateral reflections", and in 1981 the two proposed a way to measure the effect. I could see only the titles of these papers; a later article by Lokki and Pätynen credits them with finding the benefit of early side reflections.

::: diagram dg-ears keys=dg.ears
cap: Figure 7: A listener seen from behind. Left, a reflection from overhead reaches both ears together. Right, one from the side reaches the right ear first, then bends round the head to the left. (Schematic)
aria: Diagram: two circles stand for heads; on the left two arrows come down to both ears together, on the right one arrow reaches the right ear and another curves over the head to the left ear
u: from overhead
u2: ears get the same
s: from the side
s2: ears differ
:::

::: lab ch6-model
model.title: One reflection, two ears
model.how: A hiss comes from straight ahead, and 20 ms later the same hiss arrives once more from another direction. Drag from 0° (straight overhead) to 90° (directly to the right) and watch when the two waves part. Headphones work best; a phone's speaker may not separate left and right. There is no head here, only two points 18 cm apart, and the hiss is limited to 500 to 2,000 Hz. Those values and the 20 ms are mine, so this shows the cause and not how wide it would feel.
ctl.a: Direction (from overhead)
ctl.g: Against the direct sound
ctl.both: Once from the left too
cv.aria: On the left a head and the direction of the reflection; on the right two waves, a thick cyan one for the left ear and a thin gold one for the right
cv.head: seen from behind
cv.l: left ear
cv.r: right ear
cv.x: 12 ms of the waves
read.e: Lag between the ears
read.s: How alike the ears are (1 = same)
read.u: 1 minus that
say.top: The reflection comes from straight overhead and the two waves coincide. It makes the sound louder, not wider.
say.near: The likeness of the two ears is <em>{v}</em>, still very close.
say.side: The likeness of the two ears is down to <em>{v}</em>, and the waves have clearly parted.
:::

In this model without a head, sound from directly to one side reaches the far point {=ch6.us} microseconds later. At the opening setting (60°, 3 dB weaker) the likeness is {=ch6.v60}. Notice one thing: in this model the ears differ most when the sound comes from somewhat above the side, not exactly from it. That depends on the spacing and the frequencies I chose, and can't be carried over to a real hall.

Acousticians measure the same thing. They put microphones in the ears of a dummy head and compute the **correlation** between the two, called IACC. Beranek used "1 minus IACC" to compare halls, and said that it went with expert opinion. The "1 minus that" in the readout is a simple version of it. For what a correlation is, see [[regression-correlation|Regression and Correlation]].

### Playing louder changes the colour too {#h.loud .sub3}

A trumpet played hard is not just a soft trumpet turned up. The high partials grow more than the low ones, and the sound turns brighter ([[how-instruments-make-sound#ch4|a piano does this as well]]). And the head and outer ears happen to boost high frequencies from the side more than from the front.

::: diagram dg-loud keys=dg.loud
cap: Figure 8: Two things add up. Playing hard adds high frequencies, and high frequencies from the side are heard as louder. (Schematic; the bar heights are not measurements)
aria: Diagram: on the left a row of bars that shrinks quickly, for soft playing; on the right a row that shrinks slowly, for loud playing; below, a box for side reflections and an ear that favours high frequencies, and under it a stronger crescendo
p: played softly
f: played hard
x: left to right: low to high frequencies
side: high sounds from the side: heard louder
sum: a stronger crescendo
:::

In 2014 Pätynen, Lokki and colleagues put the two together. They proposed that halls with strong side reflections enlarge an orchestra's crescendo, which would help explain the success of rectangular halls (PNAS, abstract). The paper calls this a hypothesis. Two years later the same group had untrained listeners compare six halls, and changes in loudness stood out more where strong sound came from the sides (abstract).

That side reflections broaden the sound has been worked on by several groups since the 1960s. That they enlarge a crescendo comes mostly from one group. It has experiments behind it and it makes sense, but I found no independent repeat. {.take}

## How do you test which concert hall sounds best? {#ch7}

::: strings
toc: How halls are compared
:::

Let the same performance "happen" in different halls, bring the sound into a laboratory, and compare in pairs. That shows what people like, and that people differ. {.law}

To compare coffee from two cafés you would hide the cups and sip in turn. Concert halls are harder. You can't get from Vienna to Berlin in a second, and no orchestra plays the same way two nights running.

::: diagram dg-test keys=dg.test
cap: Figure 9: Two generations, one idea. In 1974 it was a dummy head and two loudspeakers. Today dozens of loudspeakers stand in for the orchestra, and a ring of loudspeakers plays the hall back.
aria: Diagram: four boxes from top to bottom: a recording without room sound, played on the stage of each hall, recorded at a seat, compared in pairs in the laboratory
a: record music without any room
b: play it on stage in each hall
c: record it at a seat
d: compare in pairs in the lab
:::

**1974.** Schroeder, Gottlob and Siebrasse compared European concert halls. They played a recording of an orchestra with no room sound from the stage, and recorded it at the seats with a dummy head that had realistic ears. Then two loudspeakers in a room without reflections recreated the sound at a listener's ears. Listeners chose between pairs. Analysis gave one preference that people shared, plus several that differed from person to person (abstract).

**2012.** Lokki and colleagues used an "orchestra" of loudspeakers in nine halls and always recorded 12 metres away from it. Seventeen listeners described the sound in words of their own and then rated it. They fell into two groups. One liked close, clear sound in which single instruments can be followed. The other liked it louder, more reverberant and enveloping, with strong bass (abstract). The standard measurements could not fully explain who liked what.

**2016.** With 28 listeners, six empty halls, two pieces of music and three seats, there were again two groups. Judgements also changed with the seat and with the music (abstract).

**2020.** A more basic question: can people recognise a hall at all? With the same music, yes. With a different passage they found it hard (Kuusinen and Lokki, abstract).

So "which hall sounds best" mixes two questions. How the sounds differ can be measured, and can be judged without knowing the hall. Which one you prefer is taste, and neither taste is wrong.

Rankings of halls mostly come about in another way. Beranek's categories rest on the opinions of conductors and critics, who knew which hall they were in and how famous it was. It is fairer to keep the two kinds of evidence apart. {.take}

## How much does a full audience change the sound? {#ch8}

::: strings
toc: Audience, seats and absorption
:::

Clothes and bodies are the biggest piece of absorbing material in the hall. A good seat pretends that somebody is sitting in it. {.law}

At rehearsal it sounded just right. In the evening, with every seat taken, it has gone dry. The orchestra is the same. What was added is two thousand jackets.

Sabine measured people too. In 1899 he had a room full of lecture-goers sit still while he timed the sound, then sent half of them out and timed it again. He arrived at 0.44 square metres of absorption per person. Those people sat on wooden benches. He also worked it out by area: a floor packed with people absorbs 0.96 per square metre, almost as much as an open window.

Should you count heads or area? Beranek insisted for years that it must be **area**. In Amsterdam's Concertgebouw 1,200 people sit on 500 square metres; in Munich's Philharmonie only 900 do. The absorption is about the same, so each person in Munich absorbs a third more.

::: diagram dg-area keys=dg.area
cap: Figure 10: The same 500 square metres of audience; one dot is 10 people. There are 300 fewer on the right, but the absorption is about equal (Beranek, 2007).
aria: Diagram: two rectangles of equal size, the left one with 120 dots, the right one with 90
a: Amsterdam
a2: 1,200 people
m: Munich
m2: 900 people
:::

::: lab ch8-model
model.title: Two thousand seats, slowly filling
model.how: Drag the number of people from 0 to 2,000, then switch to wooden seats and do it again. Next change the space per seat from 0.42 (close to Amsterdam) to 0.56 (close to Munich), and see how the gold line moves and the violet dot doesn't. The cyan band is 1.7 to 2.0 seconds. Volume, walls and wooden seats are Sabine's figures for the new Boston hall (18,300 m³; walls and orchestra 157 m²). The 0.75 per square metre for soft seats is my choice. Real halls absorb in other places too, so these times run long; look only at the changes.
ctl.seat: Seats
ctl.wood: Wooden
ctl.soft: Upholstered
ctl.p: People present
ctl.s: Space per seat
cv.aria: The number of people runs along the bottom and reverberation time up the side; the gold line falls as people come in, and a violet dot marks the full hall counted by heads
cv.area: by area
cv.head: by heads (full)
cv.x: people; left: seconds
read.t: Reverberation time now
read.e: Empty
read.f: Full
read.h: Full, counted by heads
say.wood: Wooden seats absorb almost nothing: {e} s empty, {f} s full, a ratio of <em>{r}</em>.
say.soft: Soft seats absorb for the people who aren't there: {e} s empty, {f} s full, a ratio of only <em>{r}</em>.
say.same: Counting heads gives {h} s; just here the two ways agree.
say.less: Counting heads would say {h} s, which is too long: it doesn't know that everybody has more room.
say.more: Counting heads would say {h} s, which is too short: it doesn't know that people sit closer together.
:::

With soft seats and 0.55 square metres each, the hall has {=ch8.empty} seconds empty and {=ch8.full} full. With wooden seats it has about {=ch8.wood} seconds empty, like a bare warehouse. Squeeze the seats to 0.42 square metres and the full hall has {=ch8.a42} seconds, while counting heads always says {=ch8.heads}.

Shenzhen's figures make a good check. Working back through Sabine's formula from 2.2 seconds empty and 2.0 full, the absorption rises from {=ch8.sza} to {=ch8.szb} square metres. Shared among 1,576 people, that is only about {=ch8.per} square metres each (the rounding of the two times alone allows 0.06 to 0.17), far below Sabine's 0.44. The seat had already absorbed the rest. That way an afternoon rehearsal and a full evening sound much alike. I worked this out from the two published times; the designers don't say it.

Don't confuse **absorbing** sound with **blocking** it. Absorbing material makes a room less loud inside, but it won't stop the neighbours. Blocking takes weight and tight seals; see [[how-noise-cancelling-works#ch8|How Does Noise Cancelling Work?, chapter 8]].

Absorption also changes with frequency. People and soft seats take in much of the treble and little of the bass, so no single number describes a hall. The model uses figures from around one frequency. {.take}

## Can electronics change a hall's reverberation? {#ch9}

::: strings
toc: Adjustable and electronic reverberation
:::

Yes. One way is to move real walls and curtains. The other is to use microphones and loudspeakers to keep the sound going a little longer. {.law}

A hall has a conference on Monday, a symphony on Tuesday and a film on Wednesday. Each wants a different reverberation.

**Moving real things.** Draw a curtain or turn out absorbing panels, and the time gets shorter. Put them away and it gets longer. Open the doors to empty rooms beside the hall, and you have borrowed extra volume. Those are the two quantities in Sabine's formula: volume and absorption.

**Using electronics.** The Royal Festival Hall in London opened in 1951, and many people found it too dry, above all in the bass. Rebuilding would have cost too much. From 1964 engineers installed "assisted resonance": many pairs of a microphone and a loudspeaker, each minding one narrow band of frequencies, catching sound that was about to fade and returning it to the hall. In the empty hall the time around 125 Hz went from 1.4 to 2.5 seconds (Parkin and Morgan, 1970, abstract). It has since been retired, and the room itself was altered instead (second-hand, from Wikipedia).

::: diagram dg-loop keys=dg.loop
cap: Figure 11: Sound enters the microphone, is made a little stronger, leaves the loudspeaker and comes back to the microphone. Each lap almost makes up for what was lost, so the sound fades slowly. Make up too much, and it howls. (Schematic)
aria: Diagram: a hall with a microphone at the top left and a loudspeaker at the top right; arrows run from the microphone through an amplifier to the loudspeaker and back through the hall to the microphone
mic: mic
spk: speaker
amp: amplify a little
room: back through the hall
:::

The loop is also the difficulty. Amplify too much and each lap is louder than the last, which gives [[how-noise-cancelling-works#ch6|a howl]]. Giving each pair only a narrow band keeps the whole system from running away at once.

Reverberation on recordings, or "reverb", is easier: just compute it. Record the tail that one short bang leaves in a hall, and you can make any dry recording sound as if it had been made there; see [[lti-systems#step6|Linear Time-Invariant Systems]]. The model in chapter 4 does this, with random noise for a tail.

Is electronic reverberation "real" concert-hall sound? No measurement can answer that. Some people mind, some can't tell, and some can tell and don't mind. {.take}

## What is still debated about concert hall acoustics? (December 2026) {#ch10}

::: strings
toc: "Frontier: still debated in December 2026"
:::

How sound travels can be computed in fine detail. Why people like it is still hard to say. {.law}

A kitchen can hold its oven to half a degree. Whether the guests like the dish is known only once it is on the table.

**Do vineyard halls work?** The criticism in chapter 5 is not the last word. In an experiment published in 2015, listeners set the balance of direct, early and late sound themselves, using two halls in Berlin. For the vineyard-shaped Philharmonie they tended to turn up the early reflections. For the shoebox-shaped Konzerthaus, the results at one seat stayed within 1.5 dB of the real hall (Haapaniemi and Lokki, abstract). That suggests that what is missing may be early reflections. It does not say the shape is beyond help.

**Can seeing and hearing be separated?** In the laboratory people mostly listen without a picture. A real audience has its eyes open. A study published in 2026 had 23 acousticians and 20 architects judge four halls in virtual reality. The two groups used different words and paid attention to different things, and even for "balance" the measurements that went with their ratings differed (abstract).

**What should be measured?** Most of the standard numbers assume that soft and loud are treated alike. The room does treat them alike, but as chapter 6 says, instruments and ears do not. Reverberation time, C80 and side energy together still can't predict what one person will like.

Three things are missing: listeners from more countries and musical traditions; blind tests in real halls with a full audience; and repeats of these results by other groups. The preference experiments I found mostly use European orchestral music. I found hardly any on what hall suits Peking opera, Chinese ensemble music or Indian classical music.

This chapter was written in December 2026 and should be checked again in a year or two. "Hardly any" is what my own incomplete search turned up. It does not mean there are none. {.take}

## Where should you sit in a concert hall? {#ch11}

::: strings
toc: Where to sit
:::

Ask first whether you want clarity or being surrounded. Then look at three things: how far the orchestra is, how far the side wall is, and whether something hangs low over your head. {.law}

When you buy a ticket, all you see is a seating plan. It says nothing about sound, but it does let you guess.

::: diagram dg-seat keys=dg.seat
cap: Figure 12: Four places in a rectangular hall. These follow from the earlier chapters and are not measurements; every hall has its exceptions.
aria: Diagram: a rectangular hall with the orchestra at the top; 1 is near the front, 2 in the middle, 3 by the side wall, 4 at the back under a balcony
near: up close
mid: a bit of all
wall: early wall
under: balcony
:::

1. **Near the front.** Strong direct sound, every instrument clear, reverberation weaker by comparison. The balance may suffer, as nearby instruments cover distant ones. {#k1}
2. **Middle of the main floor, a little off centre.** Direct sound, reflections and reverberation all arrive. On the exact centre line both side walls answer at the same moment; move over a little and one comes before the other. {#k2}
3. **By the side wall.** One wall answers very early. The sound may be louder, and the orchestra will seem to lean to one side. {#k3}
4. **Under a balcony: the deeper in, the more careful.** A low ceiling keeps out reverberation from above, and the sound can turn dull. {#k4}
5. **Behind the orchestra.** You see the conductor's face. But brass and percussion are close, and violins and singers face away from you, so the balance is different. {#k5}

{.qs}
- Next time you enter a hall, clap once before the concert, or listen to somebody cough. How long is the tail? {#q1}
- If there are free seats and it is allowed, sit somewhere else after the interval. Which did you like better, and why? {#q2}
- Read the same lines at the same speed in a stairwell and in a bedroom with curtains. Where must you slow down? {#q3}
- Set up a hall you know in the model of chapter 1. Does the side wall or the ceiling answer first? {#q4}

A hall does two things: it hands you the early sound from the sides, and it lets the late sound fade slowly. The first makes the orchestra broad and near. The second lets a note hang in the air. How much of each is right depends on what is played, and on what you like to hear. {.sum #sum}

I put this list together from the chapters above and have not tested it. The surest way is still to try a few seats and listen. {.take}

::: footer
**Main sources.** Hall shapes, times for full halls, absorption by area and the Boston story: <a href="https://www.aes.org/wp-content/uploads/2023/08/AES123heyser-Beranek.pdf">Beranek's lecture to the Audio Engineering Society, 2007</a>. The Fogg lecture room, 0.164, absorption of people and the Boston forecast: <a href="https://archive.org/details/collectedpaperso00sabi">Sabine, Collected Papers on Acoustics</a> (1922; I read the machine-read text and checked its table against the formula). Eyring's formula: <a href="https://doi.org/10.1121/1.1915175">Eyring 1930</a> (only the title seen; the formula is from Beranek's lecture and <a href="https://en.wikipedia.org/wiki/Reverberation">Wikipedia</a>). Control rooms: <a href="https://tech.ebu.ch/docs/tech/tech3276.pdf">EBU Tech 3276</a>. Notre-Dame: <a href="https://doi.org/10.3390/acoustics2040044">Katz and Weber 2020</a>. Piano and violin: <a href="https://doi.org/10.1121/10.0009931">Hidaka and Nishihara 2022</a> (abstract). Precedence effect: <a href="https://doi.org/10.1121/1.427914">Litovsky and colleagues 1999</a> (abstract).

**Particular halls.** Epidaurus: <a href="http://www.ancientacoustics2011.upatras.gr/Files/Vassilantonopoulos%20et%20al._Epidauros%20Measurements.pdf">Vassilantonopoulos and colleagues 2011</a> (measured in 2004), <a href="https://doi.org/10.1121/1.4988616">Hak and colleagues 2017</a> (abstract) with <a href="https://cursor.tue.nl/en/news/2017/oktober/superb-acoustics-greek-theaters-proven-mythical">the news page of Eindhoven University of Technology</a>, <a href="https://doi.org/10.1121/1.2709842">Declercq and Dekeyser 2007</a> and <a href="https://doi.org/10.1051/aacus/2023059">Kaleris and colleagues 2023</a> (abstracts). Philharmonic Hall: <a href="https://doi.org/10.1121/1.1910092">Schroeder and colleagues 1966</a> (abstract) and <a href="https://www.akutek.info/articles_files/philharmonic_hall.htm">akutek's timeline from the orchestra's archive</a>; the rebuilding of 2022: <a href="https://doi.org/10.1121/at.2023.19.4.41">Scarbrough 2023</a>, written by one of the hall's acousticians. Year and layout of the Berlin Philharmonie: <a href="https://artsandculture.google.com/story/TQUBm7rKhmhCJg">the Berliner Philharmoniker's own account</a>. Shenzhen: <a href="https://www.nagata.co.jp/wp-nagata-corp/wp-content/uploads/2024/07/shenzhenconcerthall.pdf">Nagata Acoustics' fact sheet</a> (the same firm's web page says 1,800 seats; I use the fact sheet); Shanghai: <a href="https://www.nagata.co.jp/projects/3557/">Nagata's project page</a>. Royal Festival Hall: <a href="https://doi.org/10.1121/1.1912240">Parkin and Morgan 1970</a> (abstract) and <a href="https://en.wikipedia.org/wiki/Royal_Festival_Hall">Wikipedia</a>.

**Hearing and preference.** <a href="https://doi.org/10.1121/1.1903408">Schroeder and colleagues 1974</a>, <a href="https://doi.org/10.1121/1.4756826">Lokki and colleagues 2012</a> and <a href="https://doi.org/10.1121/1.4958686">2016</a>, <a href="https://doi.org/10.1121/1.3647866">Lokki and Pätynen 2011</a>, <a href="https://doi.org/10.1073/pnas.1319976111">Pätynen and colleagues 2014</a> and <a href="https://doi.org/10.1121/1.4967157">2016</a>, <a href="https://doi.org/10.1037/pmu0000070">Haapaniemi and Lokki 2015</a>, <a href="https://doi.org/10.1121/10.0001915">Kuusinen and Lokki 2020</a>, <a href="https://doi.org/10.1121/10.0046099">Llorca-Bofí and colleagues 2026</a> (all abstracts only); <a href="https://doi.org/10.3390/acoustics1020025">Lokki and Pätynen 2019</a> (full text). Titles only: <a href="https://doi.org/10.1016/0022-460X(67)90181-2">Marshall 1967</a>, <a href="https://doi.org/10.1016/0022-460X(71)90406-8">Barron 1971</a>, <a href="https://doi.org/10.1016/S0022-460X(81)80020-X">Barron and Marshall 1981</a>.

**Models.** Numbers on this page are computed by its code and checked by tests: the average path of the rays against 4V/S, the constant against Sabine's measurements, the reverberation time measured again on the finished sound, and the likeness of the two ears computed again from the finished noise. Nobody has checked these sounds by ear; only their level and decay were measured by program.
:::
