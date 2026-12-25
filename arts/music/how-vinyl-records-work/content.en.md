---
lang: en
title: How Do Vinyl Records Work? One Groove, a Whole Band
desc: How do vinyl records work? One groove holds a whole band in stereo. See the needle, the 33 rpm choice, the RIAA curve, and whether vinyl really sounds better.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.hz: {v} Hz
u.um: {v} µm
u.mm: {v} mm
u.cms: {v} cm/s
u.ms: {v} m/s
u.g: {v} × gravity
u.db: {v} dB
u.cents: {v} cents
u.pct: {v}%
u.min: {v} min
u.deg: {v}°
u.turns: {v} turns
u.s: {v} s
u.waves: {v} waves
au.play: ▶ Play
au.stop: ■ Stop
au.vol: Volume
:::

# How Do Vinyl Records Work? One Groove, a Whole Band {#hero}

::: strings
kicker: Arts · Music · An Interactive Essay
:::

How can one thin line in plastic<br>hold a whole band, left and right? {.sub}

A record has one long spiral groove, and the groove wiggles from side to side. **The wiggle is the shape of the sound over time.** As the record turns, the groove pushes a needle to and fro, the cartridge turns that motion into a voltage, and an amplifier sends it to the speakers. However many instruments play at once, at any instant they add up to a single position, so one groove is enough. And because the groove has two walls, each can carry a channel of its own: that is stereo. {.lead}

This essay was written by an AI. Outside facts were checked against sources I opened; where I read only an abstract, or a quotation in someone else's text, it says so. The models are simplified, and values I chose myself are marked. Every sound is computed in your browser, and no record was sampled. Nothing plays until you press Play, it starts quiet, and you can stop it at any time. Every model also makes sense with the sound off. {.note}

## What is cut into a record's groove? {#ch1}

::: strings
toc: What is in the groove
:::

A groove is a graph drawn in plastic. Along it runs time; how far it leans to one side is the sound at that moment. {.law}

Draw a line across a page at a steady speed and let your hand shake with the music. The line you leave behind is a record of the shaking. A vinyl record does the same thing, with a turning disc for the page and a groove for the line.

It is a very small groove. The size standard of the Recording Industry Association of America (RIAA), in its 1978 version, gives walls at 90° to each other, a bottom rounded to no more than 6 µm, a mono groove 56 µm wide at the surface, and a stereo groove never narrower than 25 µm. One µm, a micrometre, is a thousandth of a millimetre. The needle never touches the bottom. It rests between the two sloping walls.

::: diagram dg-section keys=dg.section
cap: Figure 1: looking along the groove. The needle ends in a ball of radius 18 µm. It touches each wall at one point and stays clear of the bottom. (Width, angle and tip are drawn to the same scale.)
aria: Cross-section: a right-angled V-shaped groove with a round needle tip resting in it, touching each wall once, with the width of 56 micrometres and the 90 degree angle marked
w: 56 µm wide
tip: needle
touch: touches here
deg: 90° between walls
land: plastic of the record
:::

On one side of a 12-inch record the groove winds from a radius of {=ch1.rout} mm in to no less than {=ch1.rin} mm. Twenty minutes is {=ch1.turns} turns. Pulled straight, that groove would be about **{=ch1.len} metres** long.

### Who thought of it? {#h.who .sub3}

Not one person. The US National Park Service, which looks after Edison's laboratory, tells it plainly. The Frenchman Scott was the first to draw sound, for the eye to look at. Cros was among the first to suggest playing it back. Edison arrived from experiments with the telegraph and telephone. In July 1877 he and his assistant Batchelor let a point press marks into waxed paper, pulled the paper through again, and it "spoke". The machine that the mechanic Kruesi built late that year used tinfoil wrapped round a cylinder.

The marks in the foil went **deeper and shallower**. Berliner's gramophone patent of 1887 objected: the deeper a point presses, the faster the resistance grows, so loud sounds come out wrong. He drew a line of **even depth that bends from side to side** instead. Later records took that road, and the stereo record put the two movements back together.

::: diagram dg-cuts keys=dg.cuts
cap: Figure 2: the same sound cut in two ways. Top: seen from the side, the bottom rises and falls. Bottom: seen from above, the groove swings left and right. (Not to scale)
aria: Sketch: above, a groove seen from the side with a rising and falling bottom; below, a groove seen from above that bends left and right
a: Depth changes: tinfoil, 1877
a2: (seen from the side)
b: Side to side: Berliner’s disc
b2: (seen from above)
:::

"The groove contains the sound" is a handy way to say it. What it contains, strictly, is where the needle should go. Chapter 6 will show that it is not even the original sound, but one that was changed on purpose. {.take}

## How does one needle play a whole band? {#ch2}

::: strings
toc: One needle, a whole band
:::

However many instruments play, at each moment they add up to one number. A needle that is in the right place at that moment has missed nothing. {.law}

Your eardrum does the same in a concert hall. Dozens of instruments sound, and at any instant the eardrum can be in only one place. When two waves meet, their displacements simply add, which is called [[fourier#step2|superposition]]. Taking the sum apart again is work for your ear and brain, and it is how you hear [[why-notes-sound-good-together#ch1|tone colour]].

::: diagram dg-chain keys=dg.chain
cap: Figure 3: from groove to loudspeaker. In some cartridges the magnet moves, in others the coil; the principle is the same. (Not to scale)
aria: Diagram of five boxes from top to bottom: the groove pushes the needle, a magnet at the other end swings beside a coil, the coil gives a voltage, the playback curve and amplifier, the loudspeaker
a: The groove pushes the needle
b: A magnet swings by a coil
c: The coil gives a voltage
d: Playback curve, then amplifier
e: The speaker moves the air
:::

The needle sits on a thin rod with a tiny magnet (or coil) at the other end. The **faster** the magnet moves, the higher the voltage; this is [[electromagnetic-induction#step1|electromagnetic induction]]. Faster, note, not farther. For the same voltage a low note has to swing wide, while a high note needs only a tremble.

::: lab ch2-model
model.title: One groove, one needle
model.how: Drag "Frequency" first, and see how long one wave is on the record and how far the needle has to go sideways. Then add an overtone, three times the frequency at half the sideways speed, and watch two tones become one line. "Slow motion" turns the record. The spot is 100 mm from the centre, where the groove passes at {=ch2.speed} m/s. The scale for the top sideways speed is my choice; 5 cm/s is a common reference on test records. The sound follows the frequency and the overtone only; its loudness does not follow this scale. The picture shows 1 mm of groove; where the sideways swing is enlarged, the factor is shown.
ctl.f: Frequency
ctl.v: Top sideways speed
ctl.two: Add an overtone (3 × f)
ctl.pos: Record turned by
ctl.run: Slow motion
ctl.halt: Stop
cv.aria: The upper part shows the groove from above, a bending line passing under the needle; the lower part shows the needle's sideways speed, which is the voltage
cv.top: The groove, from above
cv.bot: Needle speed = voltage
cv.k: swing × {k}
cv.wave: one wave: {v}
read.wave: Length of one wave
read.y: Needle swings each way
read.a: Highest acceleration
say.big: This low note swings the needle <em>{y}</em> each way, more than the whole groove is wide (56 µm). Cut like this, neighbouring turns would run into each other.
say.mid: The needle swings <em>{y}</em> each way, and one wave is {w} long.
say.tiny: The needle swings only <em>{y}</em> each way, too little to see. But it has to do so {f} times a second, and its highest acceleration is <em>{a}</em> times gravity.
say.two: The two tones are now one line. The needle does not know that there are two; it just follows this one.
:::

The length of a wave follows the same rule as [[sound-waves#step1|sound in air]], with the speed of the groove in place of the speed of sound:

**length of a wave in the groove = groove speed ÷ frequency** {.eq #eq1}

At 100 mm from the centre, one wave of 50 Hz is {=ch2.w50} mm long and one of 10,000 Hz only {=ch2.w10k} µm. With the same top speed of 5 cm/s, a tone of 100 Hz swings {=ch2.y100} µm each way and one of 10,000 Hz only {=ch2.y10k} µm. Those two differ by a factor of 100. Keep that in mind: chapter 6 is about nothing else.

Here the needle is a point and the groove is perfectly hard. A real needle has a size and real plastic gives a little. Chapter 5 puts the size back. {.take}

## How does one groove hold stereo? {#ch3}

::: strings
toc: How one groove holds stereo
:::

The two walls each lean 45°, so they are at right angles. The wall nearer the centre carries left, the outer wall carries right, and moving one does not move the other. {.law}

On squared paper you can go right without going up, and up without going right. Turn the paper by 45° and that is still true. The needle in a groove works the same way: it has one position, but a position on a flat surface takes **two** numbers to describe.

::: diagram dg-four keys=dg.four
cap: Figure 4: four cases, looking along the groove with the centre of the record on the left. The dashed line is the silent groove, the arrows show the needle's path. (The movement is exaggerated.)
aria: Sketch of four V-shaped grooves: with left only the needle moves up to the right, with right only down to the right, with both the same it moves sideways, with both opposite it moves up and down
l: Left only
r: Right only
same: Both the same
opp: Both opposite
:::

Add the two signals and you get the sideways movement. Subtract them and you get the up-and-down movement:

**sideways = (L + R) ÷ √2   up and down = (L − R) ÷ √2** {.eq #eq2}

::: lab ch3-model
model.title: Two walls, two channels
model.how: On the left is the groove seen end-on: the blue wall carries left, the gold wall carries right, and the bright line is the needle's path. Set both channels to 100% with a delay of 0°, then drag the delay to 180°. After that, turn one channel off and see whether the reading of the other changes. Drag the turn yourself or press "Slow motion".
ctl.l: Left channel
ctl.r: Right channel
ctl.p: Right comes later by
ctl.pos: Turned by
cv.aria: On the left a V-shaped groove with the path of the needle; on the right the sound read from each wall
cv.in: Inner wall: left
cv.out: Outer wall: right
cv.c: ← centre
read.x: Sideways swing
read.y: Up-and-down swing
read.l: Left reads
read.r: Right reads
say.none: Both channels are silent and the needle stays where it is.
say.left: Left only. The needle moves at a slant, exactly along the other wall, so the right channel reads 0.
say.right: Right only. The needle slides along the left wall, and the left channel reads 0.
say.same: Both the same: the up-and-down parts cancel and the needle moves <em>only sideways</em>. A mono record does just this, so a mono cartridge can read it too.
say.opp: Both opposite: the sideways parts cancel and the needle moves <em>only up and down</em>. The groove gets deep and shallow in turn. Cut it too strongly and the needle jumps out where it is shallow.
say.mix: The needle moves sideways and up and down at once, yet each wall still reads its own channel, {l} and {r}. Nothing has mixed.
:::

Why not something plainer, with sideways for one channel and up-and-down for the other? That works, and it was tried. But the two movements distort in different ways, and the rumble of a turntable is mostly up and down, so one channel would be good and the other poor. Turned by 45°, good and bad are shared equally, and a mono cartridge can still play the disc. Those are the reasons two engineers at Westrex gave in a paper of 1958.

The idea did not appear all at once either. Blumlein of the British company EMI filed a patent on **14 December 1931** that describes two ways to do it: one channel sideways and one up and down, or both in one groove at 45° on either side of the upright. At Bell Laboratories in the United States, Keller and others made stereo discs from 1936. The record companies showed little interest, and the work was laid aside. The Westrex paper of 1958 says that several record companies had received 45/45 cutters and were putting out experimental discs. A small label, Audio Fidelity, got ahead of the big ones: it released a demonstration disc in late 1957 and sold stereo records to the public from March 1958. The RIAA's stereo standard of 1963 names 45/45 as the system to use.

In the model nothing leaks from one wall to the other. In real cartridges it does. One player, measured by its owners, kept the channels more than 24 decibels apart at 1,000 Hz (less than a fifteenth of the voltage leaks across) and only 12 at 10,000 Hz (about a quarter). Deep bass is often merged into mono before cutting, so that the groove does not become deep and shallow in turn. {.take}

## Why do records spin at 33⅓ rpm? {#ch4}

::: strings
toc: Why 33⅓ turns a minute
:::

Spin fast and the sound is good but soon over. Spin slowly and it lasts, but the high notes are squeezed. The figure 33⅓ is a compromise chosen for film sound, and the LP inherited it. {.law}

Handwriting has the same trade. Write large and it is easy to read, but a page holds few lines. Write small and you fit more in, until the pen is too thick. The pen of a record is the needle.

::: diagram dg-years keys=dg.years
cap: Figure 5: from tinfoil to the stereo standard. Only the steps mentioned in the text.
aria: Timeline: 1877 tinfoil phonograph, 1887 Berliner's patent, 1931 Blumlein's patent, 1948 the LP, 1949 the 45, 1954 the RIAA curve, 1958 stereo records on sale, 1963 the stereo standard
y1877: tinfoil phonograph
y1887: side-to-side groove (patent)
y1931: stereo in one groove (patent)
y1948: the LP, 33⅓ rpm
y1949: 7-inch disc, 45 rpm
y1954: one RIAA curve for all
y1958: stereo records go on sale
y1963: 45/45 in the stereo standard
:::

In the 1920s the cinema wanted sound. A reel of film ran for about 11 minutes, and the disc had to last as long. Grooves could not be packed closer and the inner ones could not pass more slowly, which left the size of the disc and its speed to choose. In a history of sound film from 1955, the engineer Edward Kellogg says that 16 inches and 33⅓ turns a minute roughly met that calculation. Stanley Watkins of Western Electric made it sound more casual in 1961: about 35 would have been best, and they settled on 33⅓ because it "happened to fit the best" with the gears that tied the turntable to the projector. (I read Watkins as a quotation from a book. Both accounts were written many years later, and I found no design document from the time.)

The speed lived on in large discs for radio stations. Columbia worked on a long-playing record in the 1940s. A vice president of the company wrote in 1948 that Goldmark first tried 40 turns a minute and soon dropped it, because the equipment already out there mostly ran at 33⅓. (The people involved told the story differently, and nothing else I found confirms this part.) The real change was elsewhere: finer grooves, closer together, in a quieter plastic than the old shellac. The LP came out in **June 1948**, with about 23 minutes on a side according to the Library of Congress. Articles of the time say that such discs were cut at 224 grooves to the inch, or 260 for longer sides. My own sum, with 224 grooves and the radii of the later standard, gives {=ch4.min224} minutes at most, close to that figure.

On **10 January 1949** RCA Victor unveiled its small 7-inch disc at 45 turns a minute, with a player that changed discs quickly. The two firms fought it out for a year or more. By 1950 each was making the other's format too: LPs for albums, 45s for single songs.

At the smallest radius the RIAA standards allow, the groove passes the needle at these speeds:

- **78 rpm**: radius 47.6 mm, {=ch4.v78} cm a second. {#k1}
- **45 rpm, 7-inch**: radius 54.0 mm, {=ch4.v45} cm a second. {#k2}
- **33⅓ rpm, 12-inch**: radius 60.3 mm, {=ch4.v33} cm a second. {#k3}

The LP is the slowest of the three at its inner edge. It can afford to be, thanks to a finer groove, a finer needle and a quieter plastic.

### How far in should the music go? {#h.half .sub3}

Suppose the groove may never pass slower than some limit, but you can choose the speed of turning. Use only a strip at the edge and there are too few turns. Go all the way to the centre and the disc must spin very fast to keep the inner speed up, so it is soon over as well. The best is in between: a side lasts longest when **the inner radius is exactly half the outer one**. The smallest inner radius of the LP standard is {=ch4.ratio} of the outer, which gives {=ch4.share} of the best possible time. That is very close.

"Half is best" is not new: Kellogg says it was the rule used for film discs in the 1920s. The percentages are mine. It counts only minutes, not sound quality. The real decisions also involved existing machines, patents and business. {.take}

## Why do the inner grooves sound worse? {#ch5}

::: strings
toc: Why inner grooves sound worse
:::

Every turn takes 1.8 seconds, but the inner turns are much shorter. The same second of sound is squeezed into less groove, and the needle starts to be too big for it. {.law}

Two people run round a track side by side. To stay level, the one on the outside has to run faster. All the turns of a record finish together too, so the outer groove passes quickly and the inner one slowly.

::: diagram dg-turns keys=dg.turns
cap: Figure 6: one turn of the groove, pulled straight. In the same 1.8 seconds the outermost turn offers {=ch5.outcm} cm and the innermost only {=ch5.incm} cm. The upright lines stand for the same amount of sound. (Lengths to scale)
aria: Two horizontal bands: the long one above is the outermost turn, the short one below the innermost, with the same number of upright lines, crowded in the lower one
a: Outermost turn
b: Innermost turn
t: 1.8 seconds each
:::

**groove speed = 2π × radius × turns per second** {.eq #eq3}

The outermost turn passes at {=ch5.vout} cm a second and the innermost at {=ch5.vin}, about four tenths of that. So one wave of 10,000 Hz is {=ch5.lout} µm long at the edge and only {=ch5.lin} µm near the label. The round tip of the needle alone has a radius of 18 µm.

::: lab ch5-model
model.title: Move inwards: can the needle still take the bends?
model.how: Drag "Radius" and watch the waves in the upper band crowd together. Below, the gold line (what the needle traces) drifts away from the grey line (what was cut). Then switch to the narrow tip. The upper part is to scale and 100 µm long; the lower part shows only the shape. Needle and plastic are treated as perfectly hard. For "How strongly it is cut", 0 dB means a peak of 5 cm/s sideways (my choice), of which each wall gets 1/√2.
ctl.r: Radius
ctl.f: Frequency
ctl.db: How strongly it is cut
ctl.tip: Needle tip
ctl.round: Round, 18 µm
ctl.narrow: Narrow edge, 5 µm
cv.aria: The upper part is a 100 micrometre stretch of groove wall, light and dark for crests and troughs, with a circle for the size of the tip; the lower part compares the speed that was cut with the speed the needle traces
cv.top: 100 µm of the groove wall
cv.bot: What one wall reads
cv.want: as cut
cv.got: as read
read.v: Groove speed
read.w: Length of one wave
read.bend: Radius of the tightest bend
read.d: Extra overtones
say.ok: The bends ({b}) are much wider than the tip ({t}). The error is small, about <em>{d}</em>.
say.mid: The needle keeps up but strays a little in each bend. It adds <em>{d}</em> of overtones.
say.bad: The needle only just gets round, and the wave is clearly bent out of shape. It adds <em>{d}</em> of overtones.
say.no: The bends ({b}) are tighter than the tip ({t}). The needle <em>rides across the troughs</em>, and what was cut there can no longer be read.
:::

Move the same tone, cut equally strongly, from the outermost turn to the innermost, and the error grows {=ch5.times} times. The reason is a square: the groove slows to four tenths, the waves shrink to four tenths, and the radius of the bends falls below two tenths.

Pierce and Hunt worked this out in 1938 and found a mercy in it (I read only the abstract). In a side-to-side groove both walls hold the needle together, and the overtones at even multiples cancel. The error is then a tenth to a quarter of that in an up-and-down groove. The model shows **one wall**, which means one channel of a stereo record, and there this cancelling does not happen.

### There is also an angle {#h.arm .sub3}

::: diagram dg-arm keys=dg.arm
cap: Figure 7: when a disc is cut, the cutter moves in a straight line towards the centre. When it is played, the arm swings about a pivot. The two paths do not match, so the cartridge is mostly a few degrees off. (Not to scale, the curve is exaggerated)
aria: Sketch: on a disc, a straight line runs from the edge to the centre and an arc is drawn from a pivot; they meet in only a few places
cut: cutter: straight
arm: arm: an arc
piv: pivot
:::

Bend the arm a little and let it reach slightly past the centre, and the angle error becomes zero at two radii and small elsewhere. In 1938 Löfgren calculated how to arrange this so that the distortion over the whole side is smallest. What he kept down was **the angle divided by the radius**, because the same angle does more harm further in.

The model's error at 10,000 Hz looks alarming, but its extra overtones start at 20,000 Hz, where people do not hear. What annoys is several high notes at once, which create new sounds between them that you can hear. That is one reason why a singer's "s" turns rough. Real music also cuts its high notes far more gently. {.take}

## What is the RIAA curve? {#ch6}

::: strings
toc: The RIAA curve: shrink the bass
:::

When a record is cut, the bass is turned down and the treble up. Playback does exactly the reverse. The sound is unchanged, but space has been saved and hiss pushed down. {.law}

When you move house, you suck the air out of the winter duvet and let it swell again at the other end. It is the same duvet, and the van had more room.

Chapter 2 left a problem: for the same voltage, a low note swings wide. At 5 cm/s, a tone of 50 Hz would swing {=ch6.flat50} µm each way, almost three times the width of the groove. A high tone has the opposite trouble. It trembles by less than a µm and nearly drowns in the roughness of the plastic. So the bass is cut smaller and the treble larger. At 50 Hz the swing falls to {=ch6.cut50} µm; at 10,000 Hz it grows from {=ch6.flat10k} to {=ch6.cut10k} µm.

On playback the bass is lifted again and the treble pressed down. The hiss of needle on plastic is mostly high, and it is pressed down as well.

Three times fix the curve: **3180, 318 and 75 microseconds**. As frequencies they are bends at about 50, 500 and 2,122 Hz.

**playback gain ∝ √(1 + (2πf·T₂)²) ÷ [√(1 + (2πf·T₁)²) × √(1 + (2πf·T₃)²)]** {.eq #eq4}

Here T₁ = 3180 µs, T₂ = 318 µs and T₃ = 75 µs, and everything is compared with 1,000 Hz.

::: lab ch6-model
model.title: One curve to cut, one to play, and the sum is flat
model.how: Drag the frequency and see the blue line (cutting) and the gold line (playback) cancel. Then press Play and switch between "Straight from the groove" and "After the playback curve": the first is thin and sharp. The chord is one I made up, and both versions are set to a similar level so that you can compare their colour. The curves describe the speed of the needle, not how far it swings; the swing is worked out for an original of 5 cm/s. Both curves are ideal; real equipment strays a little.
ctl.f: Frequency
ctl.src: Listen to
ctl.raw: Straight from the groove
ctl.done: After the playback curve
cv.aria: Frequency runs across and decibels up; the blue cutting curve rises from left to right, the gold playback curve falls, and the grey line in the middle is their sum
cv.x: Frequency (Hz)
cv.cut: cutting
cv.play: playback
cv.sum: sum
cv.db: dB
read.c: When cut
read.p: When played
read.y0: Swing without the curve
read.y1: Swing as cut
say.low: Cutting takes <em>{c}</em> off this low note, and its swing shrinks from {a} to {b}. Playback lifts it back.
say.ref: Near 1,000 Hz both lines are close to zero. Everything else is compared with this point.
say.high: Cutting raises this high note by <em>{c}</em>. Playback presses it back down, and the hiss of the plastic drops by {c} with it.
:::

The table in the standard gives +19.30 decibels for playback at 20 Hz and −19.60 at 20,000 Hz. The formula gives {=ch6.p20} and {=ch6.p20k}. I compared all 27 frequencies, and the largest difference is 0.07 decibels, at 14,000 Hz; no other is above 0.05. The printed numbers step unevenly around that one row while the formula is smooth, so the printed value is probably the one that is off. How to read such a graph is explained under [[frequency-response#step2|frequency response]].

Before 1954 the companies used curves of their own, and with the wrong one a record sounded dull or shrill. The RIAA approved a common curve on 29 January 1954, with the same time constants that broadcasters and the Audio Engineering Society were using by then.

People sometimes say that the RIAA curve makes vinyl warm. If cutting and playback are both accurate, the two curves cancel exactly and leave no flavour at all. What stays behind is error, noise and distortion. {.take}

## How long can one side of a record play? {#ch7}

::: strings
toc: How long a side can play
:::

Minutes are turns. The louder the sound, the wider the groove swings, the more room each turn takes, and the fewer turns there are. {.law}

Paint wide parking spaces and fewer cars fit in the car park.

From the outermost turn to the innermost there are only {=ch7.band} mm to use. Twenty minutes need {=ch1.turns} turns, so each one gets {=ch7.per20} µm, and the groove itself takes 56 of those. The rest is all the space the sound has to swing in.

::: lab ch7-model
model.title: Minutes or loudness: more of one is less of the other
model.how: Push "Loud passages" up first. The grooves move apart, and the minutes run down. When the music no longer fits, the bar below turns red. Then switch on "Spacing follows the music". Loud passages are treated as a tone of 100 Hz, and 0 dB means a peak of 5 cm/s before the bass is reduced; quiet passages are 20 dB lower. Those figures and the loud share are my choices. Room for a turn = the groove's 56 µm + the swing on both sides. Widths and spacing are drawn to scale, the direction along the groove is not.
ctl.min: Minutes you want
ctl.db: Loud passages
ctl.share: Share of the side that is loud
ctl.follow: Spacing follows the music
cv.aria: The upper part shows neighbouring grooves from above, loud on the left and quiet on the right; the bar below shows how much of the side has been used
cv.loud: loud
cv.quiet: quiet
cv.bar: Width of the side (edge → label)
cv.end: innermost
read.t: Turns needed
read.per: Average room per turn
read.max: Longest possible side
read.end: Music ends at radius
val.no: does not fit
say.fit: It fits. {t} end at a radius of <em>{e}</em>, and there is room to spare.
say.over: It does not fit. At {p} a turn, a side holds at most <em>{m}</em>. Cut it more quietly, or play for less time.
say.follow: The spacing follows the music: quiet grooves sit close together and leave room for loud ones. At this loudness a side can hold <em>{m}</em>; with fixed spacing it would be {n}.
:::

Every 6 decibels double the swing. With the model's figures, a side holds {=ch7.m0} minutes at 0 dB, {=ch7.m6} at +6 dB and {=ch7.m12} at +12 dB.

Cutting machines learned long ago to save space. The tape player had an extra head that heard the music about a second early. Loud music coming: move the grooves apart. Quiet again: close them up. Music that would not fit at a fixed spacing then does.

The model assumes the worst case, in which neighbouring turns swing widest at the same spot, and it counts only bass. A real cutting engineer also has to watch the treble, bass that is opposite in the two channels, and the distortion waiting further in. Sides of more than half an hour can be made. The price is a quieter cut, closer to the noise. {.take}

## How are vinyl records made? {#ch8}

::: strings
toc: How records are made
:::

Every record is a lump of hot plastic squeezed between two metal moulds. However exact the groove, if the hole is slightly off centre the pitch sways once a turn. {.law}

A biscuit mould is hollow where the biscuit stands out. Records work the same way, except that the mould first has to be grown from a disc that was cut.

::: diagram dg-press keys=dg.press
cap: Figure 8: groove and ridge take turns. For small runs the first metal disc can be used to press records directly. (Not to scale)
aria: Diagram of five rows from top to bottom: the lacquer has grooves, the father ridges, the mother grooves, the stamper ridges, the record grooves
a: Lacquer
a2: a hot sapphire cuts grooves
b: Father
b2: silver, then nickel: ridges
c: Mother
c2: grooves again, can be played
d: Stamper
d2: ridges, goes in the press
e: Record
e2: pressed PVC: grooves
:::

The cutting tool is heated, which leaves smoother walls and less noise. The lacquer disc is coated with silver so that it conducts, then hung in a nickel solution with a current running. Some hours later a nickel disc a few tenths of a millimetre thick can be peeled off. In the press, the stampers are heated to about 140°C, a hot lump of PVC is squeezed flat between them, and cold water sets it. One record takes about 20 to 30 seconds. How many a stamper can make depends on how fussy you are: a report of 1980 gave about a thousand for the most careful pressings and about three thousand for ordinary classical ones. (An illustrated report in Audio magazine in 1980 also describes the silvering, the chain of nickel copies and the 20 to 30 seconds; it puts the hot plastic at about 177°C. For the 140°C, the thickness of the nickel and the number of records per stamper I have only material collected by a company that makes record-playing software.)

### One millimetre off {#h.hole .sub3}

That company says that the hole in the middle of a stamper is punched later, and that off-centre records are the most common fault of every period. A veteran editor wrote in 1972, however, that they had become much rarer. I found no counts. If the hole is off, the groove no longer turns about its own centre. The needle is now a little farther from the axis, now a little nearer. The groove speeds up and slows down, and the pitch rises and falls with it, once per turn.

::: lab ch8-model
model.title: Move the hole
model.how: Drag "Hole is off by" and watch the pitch curve begin to sway. Then move the radius from the edge to the label. Press Play to hear two turns of a 440 Hz tone. The offset in the small drawing is exaggerated, and the arm's own swaying is left out. The standard allows about 0.2 mm.
ctl.e: Hole is off by
ctl.r: Radius
cv.aria: On the left a disc whose hole is not at the centre of the groove; on the right the change in pitch over two turns
cv.pitch: Pitch error (cents)
cv.turn: turns
read.top: Highest
read.low: Lowest
read.hz: 440 Hz becomes
read.t: One sway takes
say.zero: The hole is in the middle. The groove passes at a steady speed and the pitch is a straight line.
say.in: Off by {e}, within the standard. The pitch sways by about <em>{c}</em> each way.
say.out: Off by {e}, outside the standard. The pitch sways by about <em>{c}</em> each way, once every 1.8 seconds. Two neighbouring piano keys are 100 cents apart.
:::

**highest pitch ratio = 1 + offset ÷ radius** {.eq #eq5}

At a radius of 60 mm, an offset of 1 mm raises the highest point by {=ch8.c1} cents. A [[why-notes-sound-good-together#ch8|cent]] is a hundredth of a semitone. The RIAA standard limits the total run-out of the groove to 0.41 mm. Run-out is twice the offset, so the hole may be off by about 0.2 mm, which sways the innermost turn by at most {=ch8.cstd} cents. At the edge the same offset gives only {=ch8.cstdout}. The inner grooves lose again.

How many cents can people hear? That depends on the music and the listener, and I found no experiment that I could apply directly here, so I give no verdict. Long, steady piano notes probably give it away sooner than drums do; that is my guess. {.take}

## Does vinyl really sound better than digital? {#ch9}

::: strings
toc: Does vinyl sound better?
:::

Digital is more accurate in noise, channel separation and distortion. What a record can hold beyond a CD is treble too high to hear. Whether you like the sound is another question, and there it is not only about sound. {.law}

Some people love the grain of an old photograph. Nobody claims that it records more detail, and nobody can tell them that they are wrong to love it.

### What can be measured {#h.measure .sub3}

- **Noise and range.** A British engineer collected old reports from the laboratories of CBS and RCA. For a very well made LP, allowing about 3% distortion, loudest and quietest are roughly 70 decibels apart. For CD it is just over 90. [[how-everything-becomes-bits#ch7|The essay on bits]] calculates 98 for ideal 16-bit sound; that leaves out the little noise that is added to soften rounding errors. {#k1}
- **Left and right apart.** For the player in chapter 3 it was 24 decibels, and only 12 at high frequencies. A CD stores its two channels separately, so this kind of leak in the groove does not exist. {#k2}
- **Distortion.** On an LP it grows towards the label. The same player measured about 3% on the inner grooves at 5 cm/s. {#k3}
- **Detail.** You often hear that analogue has no steps and therefore endless detail. But plastic is rough, roughness is noise, and noise sets a floor under the detail. Nor does digital sound come out as steps: the [[sampling#step3|sampling theorem]] says that sounds of low enough frequency can be restored exactly. {#k4}
- **How high it goes.** A CD takes 44,100 samples a second, so it stops at about 22,000 Hz. A record has no such hard line: the four-channel CD-4 discs of the 1970s carried an extra signal at 30,000 Hz. But people do not hear that high, and the pattern is fragile. RCA engineers found that, with the usual record plastic and a home player pressing with about 5 grams, the four-channel sound was unlistenable after five or ten plays. Within hearing, the player in chapter 3 stayed within 1 decibel from 40 to 15,000 Hz. {#k5}

### What listening tests show {#h.tests .sub3}

One thing has to be ruled out first: knowing which one you are hearing. In a [[how-we-know-what-causes-what#ch2|double-blind]] test neither the listener nor the person in charge knows.

**Uwins, 2015.** He had a disc cut of his own music, recorded it, and put it into a double-blind comparison with the digital original, at matched loudness. There were 59 responses. Vinyl came last on average. (The MP3 scored higher than the CD version, although both came from one file, so the ratings have errors of their own.) Then he asked 11 people to play a CD and a "vinyl record" with their own hands. Both in fact played the same digital file.

::: diagram dg-same keys=dg.same
cap: Figure 9: eleven people heard the same sound twice, once believing it came from a CD and once from vinyl. Each dot is one person. (Uwins 2015)
aria: Dot chart: 5 people preferred the vinyl, 2 preferred the CD, 4 found no difference
a: preferred the “vinyl”
b: preferred the CD
c: found no difference
:::

Seven heard a difference that was not there, and five of them preferred the "vinyl". One found it bassier and warmer. The study is small and used a single one-off disc, with the loud clicks removed from the recording. The author himself says it should be repeated with a better pressing.

**Enström and Schmaltz, 2022.** 176 students heard one song, some from vinyl and some from an MP3 of medium quality, and some were told the wrong source. Told nothing, people could tell the two apart: the MP3 seemed clearer and smoother, the vinyl fuller. But what they believed they were hearing also moved their ratings.

**Lepa and Tritakis, 2016** (abstract only). Of 31 people, half were handed a record and half a CD, while the sound in the headphones was secretly swapped. The sound of vinyl and the feel of handling it **each** made listening more exciting.

Put the three together. Vinyl does sound different, and some people like the difference. Part of the affection comes from the disc, the sleeve and the act of playing it. None of the three shows that vinyl is more faithful. All are small, and they used very little music.

So "vinyl sounds better" can be a true sentence if it means **I like it more**. If it means **closer to the recording made in the studio**, the measurements do not support it. One more trap: the two versions of an album may have been prepared differently. For a record, bass is often moved to the middle, and the groove limits the loudness. A direct comparison then compares more than vinyl with digital. Uwins asked for his disc to be cut without such changes. {.take}

## Frontier: what is still changing? (December 2026) {#ch10}

::: strings
toc: Frontier: what is changing
:::

More vinyl is sold each year, but discs and dollars are different counts. Materials and presses are changing. The rules of the groove hardly are. {.law}

When a shop says "we sell the most", ask first: the most items, or the most money?

::: diagram dg-sales keys=dg.sales
cap: Figure 10: United States, 2025, at wholesale value. The gap between the same two formats depends on whether you count discs or money. (RIAA year-end report, March 2026)
aria: Bar chart: units, vinyl 46.8 million and CD 29.5 million; money, vinyl 1,043 million dollars and CD 312 million dollars
u: Discs (millions)
m: Money (million US dollars)
v: Vinyl
c: CD
:::

**Sales.** In 2025 the United States bought 46.8 million vinyl records and 29.5 million CDs. That is {=ch10.ru} times as many discs but {=ch10.rm} times as much money, because a vinyl record costs far more. At wholesale value, US vinyl passed one billion dollars, in its 19th year of growth in a row. Worldwide, vinyl revenue grew by 13.7% in 2025 (International Federation of the Phonographic Industry, IFPI). The first half of 2026 brought a surprise: the number of CDs sold in the US rose by 45.7%, faster than vinyl's 20.9%. Half a year is too short to call it a trend.

**Materials.** In 2024 two vinyl industry groups published a first carbon report: about 1.15 kg of CO₂ equivalent per record at the factory gate, half of it from the PVC and three tenths from the factory's energy. It rests mainly on one factory and leaves out delivery and playing. There are two ways to change the material. One is PVC with part of its raw material credited to sources such as used cooking oil and paper-mill by-products. The other is to inject PET plastic into a mould, without steam. A German plant announced in October 2025 that it had begun production in the United States, and says manufacturing emissions fall by up to 85%. That is the maker's own figure, and I found no independent test of long-term wear.

**Reading without touching.** Berkeley Lab, the Library of Congress and others photograph grooves with optical scanners and calculate the sound, to rescue old records that are cracked or too fragile to play. This is for preservation, not for everyday listening.

I see three open questions. There are almost no large blind comparisons. There is little public data on how the new materials hold up after hundreds of plays. And how wear actually happens was disputed even in the classic papers, as the next chapter shows.

Sales figures are updated every six months. This chapter should be checked again within a year. {.take}

## How do you keep records from wearing out? {#ch11}

::: strings
toc: How to keep records from wearing
:::

Wear begins with the first play. Three things are in your hands: dust, the weight on the needle, and heat. {.law}

One gram is less than the weight of most coins. But the needle touches the wall on a tiny spot, and an article of 1980 estimated the pressure there at 30,000 to 69,000 pounds per square inch. That is {=ch11.mpa} megapascals, thousands of times the pressure of the air.

**What could be seen.** In 1968 Woodward of RCA photographed grooves with an electron microscope after 1, 10 and 50 plays. An elliptical tip at 1.5 g left marks on the first play, and more with each one; the plastic was mostly pushed aside, not scraped off. A round tip at 1.5 g left almost nothing visible after 50 plays, while at 5 g it nearly wiped out the pattern of a 20,000 Hz tone. (I read this on the website of a company that sells cartridges.) In 1980 Davies also played records 50 times, at 1 g. One disc of good plastic already sounded worse, and another was almost unlistenable. He blamed mostly tiny fractures, which depend strongly on the quality of the plastic. His company sold record-care products, so read him with that in mind.

Why does a light round tip do so little harm? In 1955 Hunt suggested that plastic behaves as if it were harder at very small sizes. Barlow objected that the plastic simply bends and springs back once the pressure has gone.

::: diagram dg-listen keys=dg.listen
cap: Figure 11: listen for the pattern first, then guess the cause. I put this together from the chapters above. It has not been tested on people, and there are many exceptions.
aria: Chart of five symptoms and their likely causes: pitch swaying once a turn, a tick once a turn, irregular crackle, rough s sounds only near the label, and thin sound without bass
a: Pitch sways every 1.8 s
a2: hole off centre, or a warp
b: A tick every 1.8 s
b2: a scratch across the grooves
c: Crackle with no pattern
c2: dust or wear
d: Rough “s” near the label
d2: waves too short for the tip
e: Thin and sharp, no bass
e2: the playback curve is missing
:::

1. **Clean off the dust before the needle goes down.** Otherwise the needle drags it along the walls or presses it into the plastic. The needle collects dirt too, and enough of it distorts the sound. {#k1}
2. **Set the weight the manual gives, neither more nor less.** Too much goes beyond what the plastic can bear. Too little, and the needle loses the wall in difficult passages and bounces back against it; an article of 1976 says that this is likely to do more harm than a little extra weight. {#k2}
3. **Touch only the edge and the label.** The Library of Congress asks for the same. Oil from fingers, like dust, brings noise and distortion. {#k3}
4. **Keep it away from heat.** Heat shaped the record. Too much of it softens the plastic, deforms the grooves and warps the disc. A warped disc plays badly. {#k4}
5. **After the music the needle stays in the last groove.** The standard makes that groove a closed circle, so the needle does not slide on to the label. {#k5}

{.qs}
- Hold an old record up to a lamp. Some rings look different from others. Which would you expect to be the loud passages? {#q1}
- On a 33⅓ rpm record a scratch ticks every 1.8 seconds. How often should it tick at 45 rpm? {#q2}
- Compare the first and last song on a side and listen to the "s" sounds. What has changed? {#q3}
- Someone tells you that vinyl sounds better. Which two questions would you ask first? {#q4}

A groove stores one position at each moment, and that is enough for a whole band. Two sloping walls turn the position into two numbers, and there is stereo. The disc turns at a steady rate, so sound is crowded near the label. Bass takes up space, so it is cut small and restored later. Grooves take up space, so minutes and loudness compete. Every quirk of a record is written in the geometry of its groove. {.sum #sum}

The sources for the first four points are listed at the end. They are mostly experience and archive practice, not controlled experiments. The fifth comes from the size standard. The manual of your own player knows it better than I do. {.take}

::: footer
**Standards and history.** Groove sizes and the curve: <a href="https://www.bostonaudiosociety.org/pdf/RIAA%20Bulletins%20E1%20&%20E4_1978%20LP%20dimensional%20standards.pdf">RIAA Bulletins E1 and E4, revised 1978</a>. Stereo: <a href="https://aardvarkmastering.com/riaa.htm">Bulletin E3, 1963</a> (the inner radius of 78s is from the same page). <a href="https://patents.google.com/patent/GB394325A/en">Blumlein's patent</a> (I read the abstract of the specification); <a href="https://dsu-digital-sound-design.github.io/f-23-history-of-recorded-music/lectures/week-8/control-men/The_Westrex_Stereo_Disk_System.pdf">Davis and Frayne, 1958</a>; <a href="https://www.nps.gov/edis/learn/historyculture/origins-of-sound-recording-thomas-edison.htm">US National Park Service on Edison</a>; <a href="https://patents.google.com/patent/US372786A/en">Berliner's patent, 1887</a>; <a href="https://blogs.loc.gov/now-see-hear/2019/04/inside-the-archival-box-the-first-long-playing-disc/">Library of Congress on the first LP</a>; <a href="https://aes2.org/wp-content/uploads/2025/01/kellogg-history1.pdf">Kellogg, History of Sound Motion Pictures, 1955</a>; <a href="https://aardvarkmastering.com/speeds.htm">Watkins on the speed</a> (quoted there from a book); <a href="https://en.wikipedia.org/wiki/Stereophonic_sound">Wikipedia on the first stereo records</a> (it cites Billboard of 1957, which I did not open); K. Matsubayashi's <a href="https://microgroove.jp/history-of-phono-eq-curves/en/">history of record equalisation</a>, with quotations from articles of 1948 to 1951.

**Cutting, pressing, measurements and wear.** Pspatial Audio on <a href="https://pspatialaudio.com/lathes.htm">lathes</a>, <a href="https://pspatialaudio.com/manufacture_records.htm">manufacture</a>, <a href="https://www.pspatialaudio.com/LP_performance.htm">performance</a>, <a href="https://pspatialaudio.com/record_wear.htm">wear</a> and <a href="https://pspatialaudio.com/CD-4%20wear.htm">CD-4 records</a> (the firm sells related software and cartridges; Woodward 1968, Hunt 1955, Barlow 1964 and RCA's CD-4 tests are second-hand from here); Audio magazine on <a href="https://gammaelectronics.xyz/audio_06-1980_records.html">how records are made, 1980</a>, and <a href="https://gammaelectronics.xyz/audio_12-1972_care.html">Wilson on care, 1972</a>; Stereo Review on <a href="https://gammaelectronics.xyz/sr_1976-07_wear.html">wear, 1976</a>; the <a href="https://www.clir.org/wp-content/uploads/sites/6/pub164.pdf">ARSC Guide to Audio Preservation</a>; <a href="https://www.loc.gov/preservation/care/record.html">Library of Congress on care</a> (read in an archived copy); <a href="https://gammaelectronics.xyz/audio_09-1980_wear.html">Davies, 1980</a>; <a href="https://audiomisc.co.uk/HFN/goodresolutions/page2.html">Lesurf on noise and range</a>; <a href="https://en.wikipedia.org/wiki/Compatible_Discrete_4">Wikipedia on CD-4</a>; <a href="https://doi.org/10.5594/J12946">Pierce and Hunt, 1938</a> (abstract); <a href="https://i.nextmedia.com.au/avhub/pdf_loefgren_paper.pdf">Löfgren, 1938, in translation</a> (read in part).

**Listening tests, sales and frontier.** <a href="https://eprints.hud.ac.uk/id/eprint/27345/">Uwins, 2015</a>; <a href="https://doi.org/10.3389/fpsyg.2022.873517">Enström and Schmaltz, 2022</a>; <a href="https://medienundzeit.at/?p=5617">Lepa and Tritakis, 2016</a> (abstract); RIAA <a href="https://www.riaa.com/wp-content/uploads/2026/03/RIAA-Year-End-Revenue-2025.pdf">year-end report 2025</a> and <a href="https://www.riaa.com/wp-content/uploads/2026/09/2026-Mid-Year-Music-Industry-Revenue-Report.pdf">mid-year report 2026</a>; <a href="https://www.ifpi.org/global-music-report-2026-global-recorded-music-revenues-grow-6-4-as-record-companies-drive-innovation/">IFPI, 2026</a>; <a href="https://static1.squarespace.com/static/627466f87bebb064603bfe81/t/665a4ce7d458892394ebf4d2/1717193960558/First+Carbon+Footprint+report_VRMA_VA_30+May+2024_final.pdf">carbon footprint report, 2024</a> (read in part); <a href="https://www.sonopress.de/en/news/message/a-new-era-of-sustainable-lp-production/">announcement of injection-moulded PET records, 2025</a>; <a href="https://imls.gov/news-events/news-releases/imls-funds-research-3d-scanner-technology-save-endangered-recordings">optical scanning</a>.

**Models.** The numbers on this page are calculated by its code and checked by tests: the playback curve against the 27 values in the standard, the tracing error against the formula for small swings, the sway against the pitch of the finished sound. How strongly things are cut, how much of a side is loud, and the chord are my choices. A program measured the pitch and level of the sounds; no person has listened to them yet.
:::
