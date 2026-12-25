---
lang: en
title: Rhythm, Time Signatures and Syncopation: Why Music Makes Us Move
desc: The beat is the even pulse you feel; the rhythm is where sounds fall. Hear time signatures, syncopation, polyrhythm and swing, and why music moves us.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.ms: {v} ms
u.s: {v} s
u.bpm: {v} bpm
u.ratio: {v} : 1
u.times: {v}×
au.play: ▶ Play
au.stop: ■ Stop
au.on: Sound on
au.muted: Muted
au.vol: Volume
:::

# Rhythm, Time Signatures and Syncopation: Why Music Makes Us Move {#hero}

::: strings
kicker: Arts · Music · An Interactive Essay
:::

How can a string of taps<br>make you nod without noticing? {.sub}

**The beat** is the even pulse in your head: one, one, one. **The rhythm** is where the sounds actually fall. When you listen to music, your brain finds the beat inside the rhythm and then guesses when the next one will come. That guessing uses parts of the brain that plan movement, so the body is easily drawn in. In experiments, what makes people most want to move is usually neither the tidiest drum pattern nor the wildest one. It is a pattern that **mostly sits on the beat, with a few hits deliberately off it**: you can still hold on to the beat, but the sound keeps surprising you. {.lead}

This essay was written by an AI. The outside numbers were checked against their sources; for some papers I could read only the abstract, and the text says so. The models are simplified, and settings I chose myself are marked. Every sound here is a plain tap made by your browser, not anyone's music. Nothing plays until you press Play, and every model also works with the sound off. Please start with your volume low. You do not need to read music. {.note}

## What is the difference between rhythm and beat? {#ch1}

::: strings
toc: Rhythm and beat
:::

Rhythm is in the sound; the beat is in you. The sound can stop while the beat goes on. {.law}

A friend sings and you clap along. On a long note nothing new happens in the song, yet your hands still come down. In a burst of quick words you do not clap every one. What you are clapping is the **beat**. The moments when the notes actually fall, some long and some short, are the **rhythm**.

::: diagram dg-pulse keys=dg.pulse
cap: Figure 1: Top, the sounds, unevenly spaced. Bottom, the four even beats a listener feels. Nothing sounds on beat two, but the beat does not stop. (Schematic; the pattern is my own.)
aria: Diagram: seven uneven taps on top, four even beats below, with no sound on the second beat
snd: Rhythm: where the sounds fall
beat: Beat: the 1, 2, 3, 4 you count
with: a sound falls on this beat
silent: no sound here, but you still count it
:::

A listener can supply the beat entirely. In one study people tapped along to complex rhythms whose loudness, once [[fourier#step0|split into its frequencies]], contained nothing at the speed of the beat, and they still felt a pulse at the speed a model had predicted (Large and colleagues, 2015; I read only the abstract).

A clock is a simpler case. Every tick sounds the same, yet we often hear "tick, tock". In 2003 researchers played people a row of identical tones and now and then changed one. The brain reacted differently to changes on odd and on even positions, so the listeners had quietly been grouping the tones in twos (Brochard and colleagues, abstract).

So finding the beat is something a listener does. The same sounds may allow more than one answer. {.take}

## What tempo feels most natural? {#ch2}

::: strings
toc: The most natural tempo
:::

Too fast and the taps blur together; too slow and they fall apart into single sounds. People follow best at about one every half second. {.law}

A tap that drips once every thirty seconds has no rhythm. Let it drip twice a second and you may start nodding along.

How fast the beat goes is the **tempo**, given in beats per minute (bpm). One step converts it:

**length of a beat = 60,000 ms ÷ beats per minute** {.eq #eq1}

At 60 bpm a beat lasts one second. At 120 bpm it lasts {=ch2.b120} ms, half a second.

A 2021 paper sums up earlier work: people move in time most accurately when beats are 400 to 700 ms apart, and like about 550 ms best, which is roughly {=ch2.t550} bpm. Beyond about 1,800 ms the beats hardly seem to belong together. Earlier studies, in which people tapped to tones and music, put the favourite near 120 bpm. The two numbers differ a little, but both come to "about half a second".

There is a limit at the fast end too. When people tap once for every four tones, they start to lose track once the tones are just over 100 ms apart. With flashes of light instead of tones, they lose track below about 400 ms (Repp, 2003, abstract). **For following a rhythm, ears are far better than eyes.** If you use the models below in silence, expect it to be harder.

::: diagram dg-tempo keys=dg.tempo
cap: Figure 2: How far apart two beats are. Each step to the right doubles the gap. The numbers come from the studies above.
aria: Diagram: a ruler from one hundred to two thousand milliseconds, marking the limit for sounds near one hundred, the limit for flashes near four hundred, the most accurate range from four to seven hundred, and the slow limit near one thousand eight hundred
best: most accurate
ear: sounds: too fast to follow
eye: flashes: too fast to follow
slow: too slow, falls apart
foot: gap between two beats (ms)
:::

Walking runs at nearly the same speed. Twenty people wore a motion sensor on their heads for ten hours, and their movement clustered at 2 steps a second (MacDougall and Moore, 2005, abstract). That our favourite beat and our footsteps are so close may well mean something, but matching numbers alone cannot show which shaped which. {.take}

## What does a time signature mean, and how do 3/4 and 6/8 differ? {#ch3}

::: strings
toc: Time signatures, 3/4 and 6/8
:::

Group the beats and you have bars. Split each beat into two or three and you have a finer grid. A time signature writes down those two choices. {.law}

Marching goes "left, right, left, right": groups of two. A waltz goes "oom-pah-pah": groups of three. The beats come just as fast. What changes is how often a strong one comes round.

One group is a **bar** (or measure), and the repeating pattern of strong and weak beats is the **metre**. The 2/4, 3/4 or 4/4 at the start of a score is the **time signature**. The top number says how many beats are in a bar. The bottom number says which note lasts one beat; 4 means a quarter note. So 3/4 is three quarter-note beats in every bar.

The puzzle is 6/8. Read the same way it should have six beats, but people usually count **two big beats**, each split in three: **one**-and-a **two**-and-a. Metres that split the beat in three are called compound, and there the top number counts the small parts; divide it by three to get the beats. Metres that split the beat in two are called simple.

::: diagram dg-six keys=dg.six
cap: Figure 3: The same six quick notes. In twos they make three beats; in threes they make two. The number of sounds is unchanged. Only the strong places have moved.
aria: Diagram: two rows of six dots, the top row grouped in three pairs, the bottom row in two threes
t34: 3/4: three beats, two parts each
t68: 6/8: two beats, three parts each
:::

::: lab ch3-model
model.title: Hear identical taps, then group them
model.how: Start with no grouping and listen for a while. Do you hear the taps in twos anyway? Then choose how many beats to a group and how many parts to a beat. Last, drag the tempo to both ends and feel where the beat falls apart.
ctl.group: Beats in a group
ctl.g0: No groups
ctl.g2: Twos
ctl.g3: Threes
ctl.g4: Fours
ctl.split: Parts in a beat
ctl.s1: Not split
ctl.s2: In two
ctl.s3: In three
ctl.tempo: Tempo
cv.aria: A row of dots showing one bar: the large gold dot is the first beat of the group, cyan dots are the other beats, small grey dots are the parts in between; they light up in turn during playback
read.beat: One beat lasts
read.split: Smallest part
read.bar: One bar lasts
read.sig: Could be written
say.none: Every tap is identical. If you heard "strong, weak, strong, weak", you added it yourself.
say.plain: Each beat has {s} parts, but no beat is stronger than another. Do you group them yourself?
say.two: A strong beat every {g} beats. How often the strong one returns decides how you count.
say.three: Three parts to a beat, {n} small parts in the bar, but you still count <em>{g} big beats</em>.
say.slow: The gap is over 1.8 seconds. Most people no longer hear a row of beats here, only one sound after another.
say.fast: The smallest part is only {d}, near the limit of what the ear can follow. It starts to blur.
:::

Grouping can happen in the mind alone. In one study people heard the same plain beat while imagining it as a march (in twos) or a waltz (in threes), and their brain waves showed an extra rhythm that matched the imagined grouping (Nozaradan and colleagues, 2011, abstract).

A time signature is a way of writing music down, not a label attached to the sound. One person may write a song in 2/4 and another in 4/4, and both can make sense. Lines of verse have a metre too; see [[how-poems-keep-time#ch2|What Is Iambic Pentameter?, chapter 2]]. {.take}

## What is syncopation? {#ch4}

::: strings
toc: Syncopation
:::

A strong place is left empty while a sound lands just before it. That is syncopation. {.law}

You are walking downstairs and think there is one more step. Your foot goes out and the stair is not there. Your whole body wakes up. Syncopation does this to the ear: you are waiting for the strong beat, the sound arrives early, and the strong beat itself is empty.

To measure it, we first have to say which places are strong. Cut a bar of four beats into 16 steps, like marks on a ruler. Step 1 is the strongest; the middle of the bar comes next; then the other two beats; then the halfway points between beats; everything else is weakest. In 1984 Longuet-Higgins and Lee defined syncopation with a ladder like this. I write the weights as 0, −1, −2, −3 and −4, where a higher number is stronger.

There is one rule. After a note, and before the next one arrives, look at the empty steps that go by. If one of them is **stronger than the note's own step**, that is a syncopation, and its strength is the difference between the two weights. If several empty steps go by, only the strongest counts. Add them all up and you have the pattern's **syncopation index**.

::: diagram dg-weight keys=dg.weight
cap: Figure 4: The taller the bar, the stronger the step. A note falls on step 8 (weight −4). Step 9 (weight −1) is stronger but empty, so the strength is (−1) − (−4) = 3.
aria: Diagram: sixteen bars of different heights show how strong each step is; there is a note on step eight and the stronger step nine is empty
note: a note here
rest: strong, but empty
foot: one bar = 4 beats = 16 steps
:::

Try one by hand. Put five notes on steps 1, 4, 8, 11 and 14. After step 4 (−4), step 5 (−2) is empty: strength 2. After step 8 (−4), step 9 (−1) is empty: 3. After step 11 (−3), step 13 (−2) is empty: 1. After step 14 (−4), step 15 (−3) is empty: 1. The total is {=ch4.d}. This is the pattern the model below starts with, "A few off".

::: lab ch4-model
model.title: Place your own hits and see how syncopated they are
model.how: Each row is one beat, four steps to a beat. Tap a step to add or remove a note. Hear "All on the beat", then "A few off", then "Nearly all off". Then switch off the beat underneath and listen again. Can you still count?
ctl.try: Patterns to try
ctl.a: All on the beat
ctl.b: A few off
ctl.c: Nearly all off
ctl.clear: Clear
ctl.grid: Sixteen steps, one beat per row
ctl.step: Beat {b}, step {k}
ctl.tempo: Tempo
ctl.beat: Soft beat underneath
cv.aria: Sixteen bars show how strong each step is; gold dots above are your notes, and red arcs run from an early note to the empty strong step, with a number for the strength
read.n: Notes
read.c: Syncopations
read.x: Syncopation index
say.empty: There are no notes yet. Tap a few steps.
say.none: No note is followed by a stronger empty step, so the index is 0. Steady, with no surprises.
say.some: Notes that jump ahead of a strong step: {c}. The strongest is {m}, and the total is <em>{x}</em>. The beat should still be easy to hold.
say.lots: The total is <em>{x}</em>. Most strong steps are empty. Without the beat underneath, you may well hear some other step as the first.
:::

That last test matters. Without the beat underneath, "Nearly all off" often stops sounding syncopated. It sounds like a tidy pattern that starts somewhere else. **Syncopation exists only against a beat.** Lose the beat and the surprise goes with it.

This index is one version of several, so do not compare its numbers with those in other places. The 1984 rule only says how strong each syncopation is; adding them up, and letting the bar run round in a loop, came later. Fitch and Rosenfeld (2007) count every stronger empty step that goes by, so the pattern we did by hand scores {=ch4.dEvery} with them, not {=ch4.d}. Researchers who score a whole drum kit also give different drums different weights. All of these look only at position, not at tone or loudness. {.take}

## How does a polyrhythm work? {#ch5}

::: strings
toc: The arithmetic of polyrhythm
:::

Let three taps and two taps each run evenly through the same stretch of time. The greatest common divisor says how often they meet; the least common multiple says how fine a grid you need to draw them both. {.law}

Two people walk round the same track, starting together and arriving back together. One pauses three times per lap, the other twice, each at even spacing. Put all the pauses on one line and you have a new rhythm.

Two or more even pulses laid over each other make a **polyrhythm**. The most common is three against two.

To fit 3 and 2 onto whole steps, the number of steps must divide by both, and the smallest is 6: the [[number-combinatorics#step1|least common multiple]]. The three falls on steps 1, 3 and 5, the two on steps 1 and 4. Together they fill steps 1, 3, 4 and 5: both, right, left, right. That is 3 + 2 − 1 = {=ch5.n32} taps, and the one we subtract is the tap they share.

::: diagram dg-three2 keys=dg.three2
cap: Figure 5: One lap cut into 6 steps. Gold falls every 2 steps, cyan every 3. The bottom row is the combined rhythm the ear hears.
aria: Diagram: on a six-step grid, three gold dots on top, two cyan dots in the middle, and four combined dots at the bottom, with only the first shared
a: Three: every 2 steps
b: Two: every 3 steps
c: Green dot: both at once
:::

In general, for a taps against b:

- steps needed = least common multiple of a and b; {#k1}
- times they meet in a lap = greatest common divisor of a and b; {#k2}
- taps you hear = a + b − greatest common divisor. {#k3}

Four against three needs {=ch5.l43} steps and gives {=ch5.n43} taps. Five against four needs {=ch5.l54} steps and gives {=ch5.n54}. The grid gets fine very quickly, so players rarely count it. They learn the combined pattern as one phrase.

::: lab ch5-model
model.title: Two rings, each perfectly even
model.how: Hear three against two, then the outer ring alone, then the inner. Clap with the outer ring while thinking of the inner, then swap. Now try 4 against 2. Why does it not sound like a polyrhythm?
ctl.a: Outer ring
ctl.b: Inner ring
ctl.len: One lap lasts
ctl.who: Which ring to hear
ctl.both: Hear both
ctl.one: Outer only
ctl.two: Inner only
cv.aria: Two rings with evenly spaced dots, short green lines where they coincide, and a hand going round; below, the same lap laid flat as two rows of dots
cv.a: outer {n}
cv.b: inner {n}
read.lcm: Steps needed
read.gcd: Meetings per lap
read.n: Taps heard
read.grid: One step lasts
say.poly: {a} against {b}: after the start they never meet. Of {s} taps, 1 is shared, so you hear <em>{n}</em>, on a grid of {L}.
say.nest: {a} against {b}: every tap of the slower ring lands on a tap of the faster one. That only divides the beat; it is not a polyrhythm.
say.share: {a} and {b} share the divisor {g}, so this is really {a1} against {b1} played <em>{g}</em> times per lap.
say.same: The two rings are identical, so there is really only one.
:::

Speed this up a few hundred times and you enter another world. When the taps come hundreds of times a second they are a [[sound-waves#step0|sound wave]]: the ear stops hearing taps and hears two pitches, exactly 3:2 apart: a perfect fifth. [[why-notes-sound-good-together#ch2|Why some notes sound good together]] tells that side of the story. **Rhythm and pitch are the slow and fast ends of the same thing**; the ear just handles them differently. Chapter 3 of that essay describes another kind of "beats": the throbbing of two pitches that are very close. That throb is in the sound itself, and shares only its name with the beat here.

The numbers cannot tell you which layer is "the beat" and which is laid on top. That depends on which layer the people playing and dancing take as their beat. Chapter 10 returns to this. {.take}

## What is swing, and why can drum machines sound stiff? {#ch6}

::: strings
toc: Swing and tiny timing
:::

Cut a beat into a long part and a short part and it swings. The ratio is not a fixed 2:1; the faster the music, the closer to even it gets. {.law}

Watch a child skipping: long step, short step, long, short. The faster they go, the less the two differ, until skipping turns into plain running.

In jazz, two eighth notes are written the same length but played long, then short. The long one divided by the short one is the **swing ratio**. A ratio of 1 is even. A ratio of 2 is like cutting the beat in three and giving the first note two parts. The short note lasts one beat ÷ (1 + ratio). At 120 bpm with a ratio of 2, the long note lasts {=ch6.l120} ms and the short one {=ch6.s120} ms.

Friberg and Sundström measured how jazz drummers play the ride cymbal. The ratio was almost 3.5:1 at slow tempos and fell to 1:1 at fast ones. At medium and fast tempos the short note stayed near 100 ms, as if there were a floor. With that floor, the ratio should be {=ch6.r200} at 200 bpm and {=ch6.r300} at 300 bpm, which follows the trend they measured.

::: lab ch6-model
model.title: Drag the ratio until it swings for you
model.how: Start at 1 and hear it even. Move slowly to 2, then to 3. Then change the tempo and look again. The green dashed line shows where the short note would last exactly 100 ms. It is not the right answer.
ctl.tempo: Tempo
ctl.ratio: Long : short
cv.aria: Two bars at the top show two beats, gold for the long note and cyan for the short; below, tempo runs across and swing ratio up, with a green dashed line where the short note lasts one hundred milliseconds and a gold dot for your setting
cv.beats: two beats, to scale
cv.x: Tempo (bpm)
cv.y: Long : short
cv.guide: short note = 100 ms
read.beat: One beat
read.long: Long note
read.short: Short note
say.even: Both notes are the same length. No swing.
say.floor: The short note lasts {s}, close to the "about 100 ms" that Friberg and Sundström measured.
say.tight: The short note lasts only {s}, below the floor they measured. The two notes may sound squeezed together.
say.wide: The short note lasts {s}, with room to spare. At slower tempos drummers do not stretch the ratio far enough to bring it down to 100 ms.
:::

That floor is not settled. In 2008 Honing and de Haas had three professional drummers play at different tempos. The ratio did change with tempo, but they found no support for a floor at 100 ms.

Swing is not only in this ratio either. A 2022 study of 456 jazz solos found that soloists often play downbeats about 30 ms behind the rhythm section, about 9% of a beat at medium tempo, while their offbeats line up. When that delay was added to recordings, listeners rated them as swinging more but could not say what had changed.

So do small human errors make music more danceable, and is a machine lined up to the grid "dead"? Direct tests give a less tidy answer. When 160 listeners rated swing and funk recordings, a perfectly aligned version scored as high as the original playing, and only **exaggerating** the timing differences lowered the score (Senn and colleagues, 2016, abstract). With recordings of the same kind, music experts moved a little more when the timing differences were shrunk to 40% than when they were removed; for non-experts it made no difference (Kilchenmann and Senn, 2015, abstract).

If a drum machine sounds stiff, the cause may be that every hit has the same force and tone, more than that the timing is too exact. That is my own judgement; the studies above did not test it directly. {.take}

## How accurately can you tap to a beat? {#ch7}

::: strings
toc: How accurately we tap
:::

People tapping with a metronome do not hear the click and then tap. They guess the time and start moving early, and they usually land a little early too. {.law}

In Thailand there is a firefly whose males gather in trees and flash together, about every 560 ms, within some 20 ms of each other. That is much less time than a firefly needs to see a flash and answer it, so they cannot be reacting to their neighbours. The researchers who studied them wrote in 1968 that it was like the human "sense of rhythm": each one uses the last few cycles to time the next (abstract).

::: diagram dg-predict keys=dg.predict
cap: Figure 6: The vertical lines are metronome clicks. If you wait for the click, every tap is late. If you predict it, you can be on time, and often slightly early. (Schematic; the gaps are exaggerated.)
aria: Diagram: in the top row every tap falls after its line; in the bottom row the taps almost meet the lines, slightly early
react: Hear, then tap: always late
plan: Predict, then tap: on time, a bit early
click: a metronome click
tap: a finger tap
:::

We do the same: clapping along, you do not wait to hear the drum. ([[how-noise-cancelling-works#ch7|Noise-cancelling headphones]] buy time in the same way.) When people tap a finger to an even beat, the taps come **early** on average, by some tens of milliseconds. This is called negative mean asynchrony. In a 2021 study, finger taps were {=ch7.nma} ms early on average, over a younger and an older group together; when the same people stepped on the spot, they were about 8 ms late. Why we are early is not settled. One idea is that the feeling of touch takes longer to reach the brain than the click does, so the hand must leave early for the two to arrive together.

::: lab ch7-model
model.title: Measure your own offset
model.how: Step one, line up: one click and one flash each second. With Bluetooth headphones the sound can arrive long after the picture. Drag "Sound is late by" until click and flash seem to happen together. Step two, tap along on the big button, or with the space bar. For silence, choose "Follow the flash".
ctl.mode: Which step
ctl.cal: 1 Line up
ctl.tap: 2 Tap along
ctl.cue: What to follow
ctl.snd: Follow the sound
ctl.fla: Follow the flash
ctl.delay: Sound is late by
ctl.tempo: Tempo
ctl.watch: Watch this flash and listen
ctl.pad: Tap here in time
cv.aria: Each gold dot is one tap, and its height shows how many milliseconds early or late it was; the cyan dashed line is the average and the pale band is the spread
cv.x: last 32 taps →
cv.y: early (−) / late (+), ms
read.n: Taps counted
read.m: Average offset
read.s: Spread
say.cal: Drag until click and flash come together. This lines up sound and picture only. It cannot remove the delay of the touch screen.
say.wait: Counted so far: {n}. The first four are left out, and results appear after eight.
say.done: On average you were <em>{m} {w}</em>, and single taps spread {s} around that. The average still contains the delay of your screen or keyboard. The spread hardly does, so trust it more.
say.flash: On average you were <em>{m} {w}</em>, with a spread of {s}. Following a flash is much harder than following a sound, so a wide spread is normal. Try the sound and compare.
say.loose: These taps are not following the beat: they spread {s}, so an average would mean nothing. Slow the tempo down and tap just once for each click. To start again, press Stop and then Play.
say.early: early
say.late: late
:::

Each click counts only the tap nearest to it, an accidental double touch counts once, and a new tempo starts a new count. Your taps stay in this page's memory. They are not saved or sent anywhere, and they are gone when you close the page.

**Why this number is not a score.** Between the program saying "click" and you hearing it lie the sound chip and the loudspeaker, or a Bluetooth link. Between your finger touching the glass and the program knowing lies another delay. One test of four Android phones with Bluetooth headphones measured average delays from about 240 ms to nearly 500 ms; later phones do better. Lining up removes the difference between sound and picture, but some delay from the screen and the touch sensor stays in, and it varies between devices. So this page gives no marks and says nothing about how musical you are. Laboratories use special hardware, or software such as REPP, which records the clicks and the taps together through a microphone and is accurate to about 2 ms.

### The beat speeds up. How do you catch it? {#h.chase .sub3}

People stay in time because they correct every tap. A common model has two dials (van der Steen and Keller, 2013). **Phase correction**, α, removes part of the latest error. **Period correction**, β, also changes the length of the beat in your head.

**next tap = this tap + beat in your head − (α + β) × this error** {.eq #eq2}

**new beat = old beat − β × this error** {.eq #eq3}

Measured values of α and β are mostly between 0.2 and 0.8. Phase correction is nearly automatic. Period correction needs you to notice that the tempo has changed.

What if you correct the phase but never the beat in your head? Say the metronome goes from 500 ms to 450 ms. Every beat adds 50 ms of error, and you remove half of whatever error there is. When the amount added equals the amount removed, the error stops growing: 50 ÷ 0.5 = {=ch7.lag} ms. You stay that far behind for ever, while feeling that you are always catching up.

::: lab ch7-follow keys=ch7x
model.title: The beat suddenly changes. Can the model catch it?
model.how: After beat 4 the metronome switches from 500 ms to the gap you choose. Leave "Correct length" at 0 and see where the error settles. Raise it a little and watch the error return to zero. Then shorten the gap until the model loses the beat.
ctl.gap: New gap
ctl.alpha: Correct position (α)
ctl.beta: Correct length (β)
cv.aria: Beat number across, and how many milliseconds late each tap is up; the red areas mean more than half a beat off
cv.x: Tap number
cv.y: late (+) / early (−), ms
cv.change: tempo change
cv.half: over half a beat off
read.last: Error at the last tap
read.steady: Should settle at
read.slips: Jumps to another beat
say.same: The metronome did not change, so it stays in time.
say.lag: With only the position corrected, it matches the new speed but stays <em>{e}</em> off for ever. Each beat adds {d}, and a share of {a} is removed: the two balance.
say.learn: The beat in its head changed too, and the error is back near zero. This is really catching up.
say.wobble: It swings to either side of the new beat and has not settled yet. Correcting too much or too little does this.
say.drift: With no correction, each beat adds {d} and the error only grows.
say.slip: The error passed half a beat, so the nearest click is now a different one. Jumps to another beat: {n}. This is what losing the beat means.
:::

The model also tells us when the beat is lost: the error must stay under half a beat. With α at 0.5, starting from 500 ms and correcting only the phase, the model jumps to another beat once the metronome is faster than one click every {=ch7.lose} ms. This is a cousin of [[resonance#step2|resonance]], where a push helps only if it comes at the right time: for two things with rhythms of their own to lock together, the rhythms cannot be too far apart.

Real people also guess where a change is heading, listen to the tune and remember that this song slows down at the end. This model only corrects. {.take}

## Why does some music make you want to move so much? {#ch8}

::: strings
toc: Why we want to move
:::

Too tidy and there is nothing to guess; too messy and guessing is hopeless. In between, the beat can be guessed and a few sounds still surprise you. That is where people most want to move. {.law}

Peekaboo pulls both ways. In a 1966 experiment, babies stopped sooner when the face always popped out on the same side, and kept going longest when they couldn't guess the side. In a small 1989 experiment, they smiled less when the face now and then came back in a different place ([[why-babies-love-peekaboo#ch1|chapter 1 of the essay on peekaboo]]).

What about music? In 2014 Witek and colleagues asked 66 volunteers to listen online to 50 synthesised funk drum patterns, all at 120 bpm, that differed in how syncopated they were. People rated each one twice: how much it made them want to move, and how much pleasure it gave. The result was a hill. **Medium syncopation scored highest**, and both too little and too much scored lower. The hill was steeper for people who enjoy dancing.

::: diagram dg-ucurve keys=dg.ucurve
cap: Figure 7: The inverted U. This is a sketch of the finding, not measured data; where the top sits and how steep the sides are differ between experiments.
aria: Diagram: syncopation runs across and the urge to move runs up; the curve is high in the middle and low at both ends
y: Urge to move
low: easy to guess
mid: steady beat, some surprises
high: beat is lost
x: less syncopation → more
:::

In 2019 another group used chords, slowed down to 96 bpm and tested 201 people. They found the inverted U again. In 2024 a group in Marseille used melodies, and the hill was still there. They also asked people to tap out, with a finger, the dance step they would do. However syncopated the melody was, the taps came 2 times a second, on the beat. **The melody got messier, but the body still looked for the steady pulse.**

::: lab ch8-model
model.title: Rate first, look afterwards
model.how: Five patterns, each with five notes over the same soft beat. Listen to each and rate from 1 to 5 how much you want to move along. Only when all five are rated will you see their syncopation index.
ctl.which: Choose a pattern
ctl.ask: How much does this one make you want to move? 1 is not at all, 5 is very much
ctl.again: Clear and start again
cv.aria: At the top, the sixteen steps of the current pattern; below, once all five are rated, your ratings against the syncopation index
cv.x: Syncopation index
cv.hidden: shown after five ratings
cv.y: Urge to move
read.n: Rated
read.p: Now playing
read.x: Its syncopation index
read.of: {n} / 5
say.wait: Rated so far: {n}. Go by how your body feels. There is no need to analyse.
say.and:  and 
say.mid: Your top rating went to index <em>{x}</em>, in the middle, the same direction as the average in those studies. Still, one person and five patterns are not evidence.
say.low: Your top rating went to index <em>{x}</em>, the tidiest pattern. One person and five patterns prove nothing, and plenty of people in the studies did not sit on the hill either.
say.high: Your top rating went to index <em>{x}</em>, the one that is most off the beat. The soft beat underneath keeps you from getting lost, which may be exactly why it is fun.
say.tie: Indexes {x} share the top. Five patterns are too few to show a curve, so this is normal.
say.flat: You gave all five the same rating. Perhaps bare taps are not enough to make you want to move. That is a result too.
:::

### While you listen, the brain's movement areas are busy {#h.brain .sub3}

When people lie still in a scanner and listen to rhythms, areas that help to control movement become active, such as the supplementary motor area and the premotor cortex. This happens even when they do not know that they will have to tap later (Chen and colleagues, 2008, abstract). Rhythms with a clear beat raise activity in the basal ganglia and the supplementary motor area (Grahn and Brett, 2007, abstract).

Patel and Iversen suggest why. The brain borrows its movement planning and quietly "performs" a regular action, so that hearing knows when the next beat is due. If so, wanting to move is not an extra reaction added after listening. **Following a beat already uses part of moving.** This is a hypothesis with evidence behind it, not a settled fact. And an active area only shows that it takes part, not that it does the job alone; for how to read such results, see [[how-the-brain-divides-its-work#ch11|what "the brain area for X" really means]].

Why should it feel good? One proposal is that being right is reassuring and being slightly wrong is fresh, and because this kind of error can be learned from, we want to hear it again. Dopamine often comes up here. As [[how-habits-form#ch2|How habits form]] explains, dopamine works more like a report of how far things differed from what was expected; calling it pleasure goes too far.

Bass helps too. In a study published in 2022, researchers at a live electronic concert quietly switched very low speakers on and off, so low that listeners could not tell. When they were on, the audience moved more (Cameron and colleagues, abstract).

### How much does syncopation really matter? {#h.share .sub3}

The answer may spoil the mood. In 2018 Senn and colleagues had 665 people rate drum patterns from 248 popular songs. Syncopation explained about {=ch8.r2} of the differences in ratings. Whether the listener thought it was a style they liked explained about {=ch8.sty} (abstract). The hill shows up when a laboratory holds everything else still. In real songs, liking and familiarity count for much more.

There is another catch. "Wanting to move" is a rating, not a measure of moving. In 2017 Witek and colleagues recorded the hands and bodies of people moving freely to drum patterns. They moved less when syncopation was high, but just as much with low syncopation as with medium: the left side of the hill was gone (abstract).

The inverted U is an average over many people, and those in the 2014 study were volunteers filling in a survey in English. It says what tends to be true, not that a song written this way will be good. {.take}

## Why does moving together bring people closer, and can animals keep a beat? {#ch9}

::: strings
toc: Together, babies and animals
:::

A beat lets people who are not talking do one thing at the same moment. The first signs of finding a beat are there in newborns, and the skill is not only human. {.law}

A few people lift a sofa: "one, two, three, up!" Without that beat everyone pushes and the sofa stays where it is.

**Moving together makes people feel closer.** Researchers held 14-month-old babies and bounced them gently to music, while an adult facing them bounced either in time with them or out of time. The adult then "accidentally" dropped things, and the babies who had bounced in time helped more often to pick them up (Cirelli and colleagues, 2014, 48 babies in the first experiment, abstract). In another study strangers danced wearing headphones. Those who moved in synchrony said they felt closer to each other and could bear more pain, but they were no more cooperative in a game about money (Tarr and colleagues, 2016, abstract).

An analysis of 60 experiments found a medium-sized effect (Hedges' g = 0.48). It also found a problem. When the experimenter did not know who was in which group, the effect on helpful behaviour shrank until it could not be told apart from zero (0.07, from only 9 experiments). The effect on feelings of closeness remained but was smaller (0.31). In 2022 Atwood and colleagues added that several independent repeats with better controls had failed to find the original effects, and that people who never moved in synchrony could guess what the researchers hoped to see. Another group replied that enough good evidence remains (two abstracts). The argument is still going on. So the careful version is this: **moving together makes people feel closer; whether it really makes them more helpful is not yet clear.**

::: diagram dg-help keys=dg.help
cap: Figure 8: How large the effect of moving together is. Dots are averages and lines are 95% intervals; a line that touches 0 may mean no effect. When the experimenter did not know the groups, the line for helping crosses 0. (Data: Rennung and Göritz 2016, split by outcome and by whether the experimenter knew.)
aria: Chart: four rows of dots with intervals, for feeling closer and for actually helping, when the experimenter knew the groups and when not; for helping without knowing the effect is zero point zero seven and the interval crosses zero
feel: Feeling closer
act: Actually helping
open: knew
blind: did not know
foot: size of effect (Hedges' g)
:::

For why not knowing matters so much, see [[how-to-read-a-medical-study|How to read a medical study]].

**Babies.** In 2009 Winkler and colleagues played a rock drum pattern to 14 sleeping newborns. When the first beat of the bar was left out, their brain waves showed the response that goes with a broken expectation. When only a cymbal tap in an unimportant place was left out, they did not. Critics had a point: the sounds in those places differed anyway, so the babies might only have learnt which sound tends to follow which. In 2024 the same group tried a new design, playing the same sounds either evenly or with the timing scrambled. Only when they were even did the brain treat on-beat and off-beat places differently, which supports the idea that newborns do process a beat (Háden and colleagues).

Moving to it is another matter. Babies of 5 to 24 months move more rhythmically to music than to speech, and faster to faster music (Zentner and Eerola, 2010, abstract), but that is not keeping time. A 2026 study of 79 babies aged 3, 6 and 12 months found no age at which their movements were coordinated with the music (Nguyen and colleagues, abstract). Being bounced also teaches them how to hear. After listening to a rhythm that could be in twos or threes, babies bounced on every second beat later recognised the version in twos, and babies bounced on every third beat the version in threes (Phillips-Silver and Trainor, 2005, abstract).

**Snowball the cockatoo** bobs and steps to pop songs without having been trained. In 2009 researchers played it one song at 11 different speeds. It danced long enough to be analysed in 38 trials, and in 22 of them there was at least one stretch where it locked on to the beat, going faster when the song did. At the two slowest speeds it never did. Even in those 22 trials, only about a quarter of its head bobs were in such stretches. So it really can do it, but in bursts. A later study, in 2019, counted 14 different moves.

**Ronan the sea lion** was trained with fish as a reward. Once she had learned to bob her head to a beat, she could follow speeds and music she had never heard. In 2025, when she was 15, researchers compared her with 10 university students at 112, 120 and 128 bpm. The gaps between her movements varied less than those of any of the ten. Bear in mind that the people were waving an arm, not tapping a finger as in most studies, and that she had practised on and off for twelve years and they had not.

Ronan matters because of a popular idea: that only animals that imitate sounds, such as humans and parrots, can keep a beat. Sea lions of her species are not known for that. In 2025 another team trained macaque monkeys to tap to real music. They managed it, and the paper says plainly that this contradicts the idea (Rajendran and colleagues, abstract). Wild chimpanzees drum on tree roots: the western subspecies at even intervals, the eastern with alternating short and long gaps (Eleuteri and colleagues, 2025, abstract). Beat-keeping looks less like a door that only humans can pass through and more like a slope, with different animals standing at different heights.

Some people, on the other hand, cannot find the beat in music. In 2011 researchers described a man they called Mathieu, who could follow a metronome almost normally but lost the beat once it was inside music (abstract). He was the only such case in their report, so do not rush to explain your own "bad rhythm" with it. {.take}

## Does everyone in the world count beats this way? {#ch10}

::: strings
toc: How traditions count
:::

An even grid is not the only way. Some traditions count one long cycle, some make the beats themselves long and short, and some learn by speaking rather than by counting. {.law}

Take someone raised on twos and threes to a Bulgarian dance, and every bar seems to limp. Children who grew up there hear nothing wrong. To them, that is the dance.

**Chinese opera: ban and yan.** In Beijing opera and its relatives the strong beat is called **ban** and is struck on a clapper. The weak beats are **yan**, "eyes", marked on a drum. The number of yan between one ban and the next gives the metre. One ban and three yan, used in slow arias (manban), are written as 4/4. One ban and one yan, as in yuanban, are written as 2/4. Liushui, "flowing water", and the fast kuaiban have ban and no yan, written as 1/4. Sanban, "scattered" metre, has neither, and no regular beat is fixed. In everyday Chinese, someone methodical is said to work "one ban, one yan".

**Luogu jing.** Percussion patterns in Beijing opera are not learnt as separate parts. They are spoken. Each syllable stands for the combined sound of the whole group: "tai" is the small gong, "qie" is cymbals with the small gong, and "cang" or "kuang" is the big gong, usually with the other two. The part of the pattern *shanchui* that repeats is spoken "qie tai kuang tai".

::: diagram dg-luogu keys=dg.luogu
cap: Figure 9: The part of *shanchui* that can repeat. Read down: one syllable is several instruments at once. The time between syllables follows the action on stage; they are drawn evenly only for clarity. (Drawn after Table 1 and Figure 1 of Srinivasamurthy and colleagues, 2014.)
aria: Diagram: the syllables qie, tai, kuang, tai, with marks below for the ones on which the small gong, cymbals and big gong sound
t: Say one syllable, and the group plays it
s0: qie
s1: tai
s2: kuang
s3: tai
xl: small gong
nb: cymbals
dl: big gong
:::

Many of these patterns follow the actor's movements and stretch as needed; the researchers say it is hard to give them a steady pulse at all. Here the usual order is turned round: the body does not follow the beat. The beat waits for the body.

**India: counting a cycle.** In North India a **tāl** is a cycle that keeps coming round, and each step is a mātrā. The most widely used, teentāl, has 16 steps in four sections (vibhāg) of four. Step 1, the starting point, is called sam. Steps 5 and 13 are also clapped (tālī). On step 9 you do not clap but wave a hand: this is khālī, "empty". That empty place tells you the cycle is halfway round. Rūpak has only 7 steps, grouped 3+2+2, and its sam is itself the empty one. The tāla of South India has its own names and gestures and should not be mixed up with the northern system.

**The Balkans: beats of two lengths.** The Bulgarian rŭchenitsa has 7 small steps, but dancers take three: short, short, long, or 2+2+3. Paidushka has 5: short, long, or 2+3. In 1913 the Bulgarian scholar Hristov already described such metres with a "short" and an "elongated" beat, not as a 4/4 with something missing. There are longer ones: in a folk dance textbook, kopanitsa has 11, grouped 2+2+3+2+2. The 2s and 3s are how it is written down. Measurements of two Balkan percussion recordings show the real lengths shifting with the phrase and with the other players (Goldberg, 2016, abstract).

**The Ewe people of Ghana.** One widely used bell pattern has 12 steps and 7 strokes, spaced 2, 2, 1, 2, 2, 2, 1. Scholars call a rhythm like this, repeated from start to finish as a reference for everyone, a **time line**, and this one is famous across West Africa. The Ghanaian scholar Anku describes the cycle as governed by four even big beats, three steps each. They are not always played aloud, but the players keep them in mind. Only {=ch10.ewe} of the 7 strokes land on them. So the bell is steady, but it is not the beat.

**The jembe of Mali.** Polak measured a piece called Manjanin. Each beat is split in three, but not equally: about 27 : 33 : 40. This is not careless playing, because it comes out the same time after time, each part varying by only about 2% of a beat. He and his colleagues later analysed about 43,000 drum strokes from three pieces. Woloso, which is unequal, was as precise as Maraka, which is nearly equal; Manjanin was only slightly looser. A beat does not have to be cut equally to be precise.

::: lab ch10-model
model.title: Eight ways round a cycle
model.how: Solid gold is a clap, ban, bell or big beat; an open ring is the "empty" one; grey dots are the small steps between. The arcs show the groups. Switch between them and try stepping at the start of each group. The sounds are my plain taps, not the real instruments.
ctl.which: Choose one
ctl.ban: One ban, three yan
ctl.teen: teentāl
ctl.rupak: rūpak
ctl.paid: paidushka
ctl.ruch: rŭchenitsa
ctl.kop: kopanitsa
ctl.ewe: Ewe bell
ctl.jembe: jembe, Manjanin
ctl.speed: Speed
cv.aria: Dots placed round a circle, one for each step, with coloured arcs inside showing the groups and a hand that goes round during playback
cv.ban0: ban
cv.ban1: yan 1
cv.ban2: yan 2
cv.ban3: yan 3
read.n: Steps in a cycle
read.g: Grouped
read.len: One cycle lasts
say.ban: One ban and three yan, like 4/4: the ban is the strong beat, and three yan follow. In real singing the lengths stretch and shrink with the melody.
say.teen: teentāl: 16 steps, 4+4+4+4. Step 9 is the empty wave. The words outside are one common spoken form (ṭhekā). In the empty part "dhin dhin dha" changes to "tin tin na", without the deep left-hand drum.
say.rupak: rūpak: 7 steps, 3+2+2. The cycle starts on the empty wave, and the claps come on steps 4 and 6.
say.paid: 5 steps, short then long, 2+3. Hristov says it can also be seen as "two and a half beats".
say.ruch: 7 steps, short, short, long, 2+2+3. Saying "one-two, one-two, one-two-three" is easier than counting to seven.
say.kop: 11 steps, 2+2+3+2+2. The long one is in the middle, with the same on either side.
say.ewe: Gold dots are the bell; the soft taps are the four big beats, on steps 1, 4, 7 and 10. Of the 7 strokes, only those on steps 1 and 10 fall on a big beat.
say.jembe: Three parts to a beat, 27 : 33 : 40. Nod with the big beats and you will hear the last part hang back a little.
:::

What sounds natural is partly learnt, as it is with [[why-notes-sound-good-together#ch9|which notes seem to agree]]. North American babies of six months notice changes in simple metres and in Balkan-style complex ones equally well. North American adults notice them only in simple metres; adults who grew up in Bulgaria or Macedonia notice both. By twelve months babies already respond like the adults around them, but after a little listening to foreign music they can still get the skill back. Adults cannot (Hannon and Trehub, 2005, two abstracts).

There is common ground too. In 2024 a study tested 39 groups of people in 15 countries. They copied random rhythms over and over, to see what the rhythms would slide towards. Every group slid towards some simple whole-number ratios, but which ones they favoured differed from place to place, often in line with the local music.

One tradition holds many people and many ways of playing. I took one cycle from each and drew it at its tidiest. Some of what I read was written by scholars from inside a tradition and some by outsiders. To really learn one, listen, and find a teacher. For why some drums can play a pitch, see [[how-instruments-make-sound#ch8|How Do Instruments Make Sound?, chapter 8]]. {.take}

## What is still unknown, and how do you count a song? {#ch11}

::: strings
toc: Open questions, and counting a song
:::

Nobody can yet look at a drum pattern and work out whether you will want to move. But finding the beat of a song is something you can do today. {.law}

People who can ride a bicycle cannot say how they stay up, yet they ride. Counting beats is like that: first you can do it, then you understand it.

**Three open questions.**

- **Where does the beat in the brain come from?** One camp thinks brain activity is like a swing: sound sets it going and the two lock together. Another stresses that the brain actively predicts and keeps correcting itself. Both explain a good deal, and they may be two sides of one thing. {#q1}
- **Why are some people more accurate?** A 2022 genetic study of 606,825 people found 69 places in the genome linked to clapping in time with a beat. Common genetic differences together account for about 13% to 16%. Each place has a tiny effect, so there is no "rhythm gene", and most people only answered whether they could do it; they were not tested. {#q2}
- **Can rhythm help patients?** In a small study from 1996, people with Parkinson's disease who practised walking to a beat for three weeks walked faster and with longer steps (15 people trained, with two comparison groups; abstract). Therapists do use this method, but the study was very small. If it concerns you, please ask a doctor. {#q3}

**Counting a song, in four steps.**

::: diagram dg-count keys=dg.count
cap: Figure 10: Start with the body. The numbers come last.
aria: Diagram: four connected boxes from top to bottom: find the pulse, find the first beat, see how each beat splits, find what is off the beat
a: Move: where your foot falls is the beat
b: Find the strong one: how often?
c: Hear the quickest sound: twos or threes?
d: Find surprises: what misses the beat?
:::

1. **Move first, count later.** Play a song you know. Do not think. Let your foot tap where it is comfortable. If that is tiring, tap every other one; if it is dull, add one in between. Neither is wrong. {#s1}
2. **Find beat one.** Listen for the bass drum, the bass and the chord changes, which often come at the start of a bar. Say "one" there and count until it comes round again. In pop it is usually four. {#s2}
3. **Hear the small parts.** Notice the quickest steady sound, often a cymbal. Two or four in a beat means a simple metre. Three means you should try 6/8 or swing. {#s3}
4. **Find what is off.** Keep your foot steady and clap with the singer or the snare drum. Where hand and foot part company is where the song is asking you to move. {#s4}

If you cannot count it, that is fine. Some music has no even beat, like sanban. Some shows its beat only in the dance steps.

Counting is for hearing more, not for proving who is right. {.take}

Now try these: {#check}

{.qs}
- The music stops for half a beat and your foot keeps going. Are you tapping the rhythm or the beat? {#t1}
- Both 3/4 and 6/8 hold six eighth notes. What makes them sound different? {#t2}
- For four against three, how many steps are in a lap, and how many taps do you hear? {#t3}
- Someone taps 50 ms early on average. Does that mean they have a poor sense of rhythm? Why? {#t4}
- Why does putting every note on the beat, or every note off it, usually make people want to move less than "a few off"? {#t5}

A string of taps does not move by itself. You find an even pulse in it and guess the next one for it, using the part of your brain that prepares movement. Guess right and you are in time. Guess slightly wrong and you wake up and want to hear more. **The sound writes the rhythm, you supply the beat, and the urge to move lives in the small gap between them.** {#sum .sum}

::: footer
**Rhythm and the urge to move**: Witek et al., <a href="https://doi.org/10.1371/journal.pone.0094446" rel="noopener">*PLoS ONE* 2014</a>; Matthews et al., <a href="https://doi.org/10.1371/journal.pone.0204539" rel="noopener">*PLoS ONE* 2019</a>; Zalta et al., <a href="https://doi.org/10.1126/sciadv.adi2525" rel="noopener">*Science Advances* 2024</a>; Witek et al., <a href="https://doi.org/10.1007/s00221-016-4855-6" rel="noopener">2017</a> (abstract); Senn et al., <a href="https://doi.org/10.1371/journal.pone.0199604" rel="noopener">*PLoS ONE* 2018</a> (abstract); Longuet-Higgins and Lee, <a href="https://doi.org/10.2307/40285271" rel="noopener">*Music Perception* 1984</a> (abstract; rule as restated by Smith and Honing, <a href="https://www.mcg.uva.nl/mcg-2023/papers/smith-honing-2006.pdf" rel="noopener">2006</a>); the other way of counting: Fitch and Rosenfeld, <a href="https://doi.org/10.1525/mp.2007.25.1.43" rel="noopener">2007</a>; Cameron et al., <a href="https://doi.org/10.1016/j.cub.2022.09.035" rel="noopener">*Current Biology* 2022</a> (abstract); pleasure and learning: Matthews et al., <a href="https://doi.org/10.5334/joc.320" rel="noopener">2023</a> (abstract).

**Tapping and the brain**: Rose et al., <a href="https://doi.org/10.1038/s41598-021-82283-4" rel="noopener">*Scientific Reports* 2021</a>; van der Steen and Keller, <a href="https://doi.org/10.3389/fnhum.2013.00253" rel="noopener">2013</a>; McKinney and Moelants, <a href="https://archives.ismir.net/ismir2004/paper/000197.pdf" rel="noopener">ISMIR 2004</a>; Bluetooth delay: <a href="https://www.soundguys.com/android-bluetooth-latency-22732/" rel="noopener">SoundGuys</a>. Abstract only: Repp, <a href="https://doi.org/10.1080/00222890309603156" rel="noopener">2003</a>; MacDougall and Moore, <a href="https://doi.org/10.1152/japplphysiol.00138.2005" rel="noopener">2005</a>; Large et al., <a href="https://doi.org/10.3389/fnsys.2015.00159" rel="noopener">2015</a>; Brochard et al., <a href="https://doi.org/10.1111/1467-9280.24441" rel="noopener">2003</a>; Nozaradan et al., <a href="https://doi.org/10.1523/jneurosci.0411-11.2011" rel="noopener">2011</a>; Grahn and Brett, <a href="https://doi.org/10.1162/jocn.2007.19.5.893" rel="noopener">2007</a>; Chen et al., <a href="https://doi.org/10.1093/cercor/bhn042" rel="noopener">2008</a>; Patel and Iversen, <a href="https://doi.org/10.3389/fnsys.2014.00057" rel="noopener">2014</a>; REPP, <a href="https://doi.org/10.3758/s13428-021-01722-2" rel="noopener">2022</a>; fireflies: Buck and Buck, <a href="https://doi.org/10.1126/science.159.3821.1319" rel="noopener">*Science* 1968</a>.

**Swing and small timing**: Friberg and Sundström, <a href="https://acoustics.org/pressroom/httpdocs/137th/friberg.html" rel="noopener">1999 lay paper</a> and <a href="https://doi.org/10.1525/mp.2002.19.3.333" rel="noopener">2002 paper</a> (abstract); Honing and de Haas, <a href="https://mcg.uva.nl/mcg-2023/papers/honing-haas-2008.pdf" rel="noopener">2008</a>; Nelias et al., <a href="https://doi.org/10.1038/s42005-022-00995-z" rel="noopener">2022</a>; Senn et al., <a href="https://doi.org/10.3389/fpsyg.2016.01487" rel="noopener">2016</a> (abstract); Kilchenmann and Senn, <a href="https://doi.org/10.3389/fpsyg.2015.01232" rel="noopener">2015</a> (abstract).

**Together, babies, animals, genes**: Rennung and Göritz, <a href="https://doi.org/10.1027/2151-2604/a000252" rel="noopener">2016</a>; Atwood et al., <a href="https://doi.org/10.1162/opmi_a_00067" rel="noopener">2022</a>, and the reply by Tunçgenç et al., <a href="https://doi.org/10.1162/opmi_a_00103" rel="noopener">2023</a> (abstracts); Winkler et al., <a href="https://doi.org/10.1073/pnas.0809035106" rel="noopener">2009</a>; Háden et al., <a href="https://doi.org/10.1016/j.cognition.2023.105670" rel="noopener">2024</a>; Nguyen et al., <a href="https://doi.org/10.7554/eLife.107088" rel="noopener">*eLife* 2026</a> (abstract); Cook et al., <a href="https://doi.org/10.1038/s41598-025-95279-1" rel="noopener">2025</a>, and the first Ronan study, <a href="https://doi.org/10.1037/a0032345" rel="noopener">2013</a> (abstract); Snowball: Patel et al., <a href="https://doi.org/10.1016/j.cub.2009.03.038" rel="noopener">*Current Biology* 2009</a>, <a href="https://news.harvard.edu/gazette/story/2019/07/study-of-snowball-the-cockatoo-suggests-humans-arent-the-only-ones-who-can-dance/" rel="noopener">Harvard's 2019 report</a>; Niarchou et al., <a href="https://doi.org/10.1038/s41562-022-01359-x" rel="noopener">2022</a>. Abstract only: Rajendran et al., <a href="https://doi.org/10.1126/science.adp5220" rel="noopener">*Science* 2025</a>; Eleuteri et al., <a href="https://doi.org/10.1016/j.cub.2025.04.019" rel="noopener">2025</a>; Cirelli et al., <a href="https://doi.org/10.1111/desc.12193" rel="noopener">2014</a>; Tarr et al., <a href="https://doi.org/10.1016/j.evolhumbehav.2016.02.004" rel="noopener">2016</a>; Zentner and Eerola, <a href="https://doi.org/10.1073/pnas.1000121107" rel="noopener">2010</a>; Phillips-Silver and Trainor, <a href="https://doi.org/10.1126/science.1110922" rel="noopener">2005</a>; Phillips-Silver et al., <a href="https://doi.org/10.1016/j.neuropsychologia.2011.02.002" rel="noopener">2011</a>; Thaut et al., <a href="https://doi.org/10.1002/mds.870110213" rel="noopener">1996</a>.

**Counting around the world**: time signatures, <a href="https://viva.pressbooks.pub/openmusictheory/chapter/simple-meter-and-time-signatures/" rel="noopener">Open Music Theory</a>; ban and yan, Caro Repetto, <a href="https://doi.org/10.5281/zenodo.2030600" rel="noopener">2018 thesis</a>, chapter 4; numbering of the yan, <a href="https://www.sohu.com/a/320879700_687846" rel="noopener">a guide to Beijing opera metres</a> (in Chinese); luogu jing, Srinivasamurthy et al., <a href="https://archives.ismir.net/ismir2014/paper/000134.pdf" rel="noopener">ISMIR 2014</a>; teentāl and rūpak, Srinivasamurthy et al., <a href="https://doi.org/10.3389/fdigh.2017.00020" rel="noopener">2017</a>, and Clayton, <a href="https://doi.org/10.30535/mto.26.1.2" rel="noopener">*MTO* 2020</a>; Hristov's 1913 text, translated by Goldberg, <a href="https://mtosmt.org/issues/mto.24.30.4/mto.24.30.4.goldberg.php" rel="noopener">*MTO* 2024</a>; groupings, <a href="https://opentextbooks.library.arizona.edu/folkdance/chapter/chapter-28" rel="noopener">University of Arizona folk dance textbook</a>; measured lengths, Goldberg, <a href="https://doi.org/10.18061/emr.v10i4.4884" rel="noopener">2016</a> (abstract); the Ewe bell, Agawu, <a href="https://doi.org/10.1525/jams.2006.59.1.1" rel="noopener">*JAMS* 2006</a> (abstract), Anku, <a href="https://mtosmt.org/issues/mto.00.6.1/mto.00.6.1.anku.php" rel="noopener">*MTO* 2000</a>, and for bell against beats <a href="https://web.uvic.ca/~aschloss/course_mat/MU320/Global%20Rhtyhm%20and%20Human%20Consciousness/ARTICLES%20AND%20REFS%20FOR%20320/perspectives_standard_african_bell.pdf" rel="noopener">Leake's article</a>; the jembe, Polak, <a href="https://mtosmt.org/issues/mto.10.16.4/mto.10.16.4.polak.html" rel="noopener">*MTO* 2010</a>, and Polak et al., <a href="https://doi.org/10.3389/fnins.2016.00285" rel="noopener">2016</a>; Hannon and Trehub, <a href="https://doi.org/10.1111/j.0956-7976.2005.00779.x" rel="noopener">2005a</a>, <a href="https://doi.org/10.1073/pnas.0504254102" rel="noopener">2005b</a> (abstracts); Jacoby et al., <a href="https://doi.org/10.1038/s41562-023-01800-9" rel="noopener">2024</a>.

**Models**: the syncopation index follows the rule in Chapter 4. The tapping model uses equations 1 and 2 of van der Steen and Keller, with no random error added. The default speeds of the cycles are mine; the Bulgarian ones follow the 400 to 432 small steps a minute that Hristov gives.
:::
