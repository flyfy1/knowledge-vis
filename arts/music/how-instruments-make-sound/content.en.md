---
lang: en
title: How Do Instruments Make Sound? Strings, Pipes and Drums
desc: A string alone is almost silent, a flute vibrates only its air, and most drums have no clear pitch. Hear how guitars, pianos, flutes and drums make sound.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.hz: {v} Hz
u.ms: {v} ms
u.cents: {v} cents
u.pct: {v}%
u.cm: {v} cm
u.laps: {v} trips
u.x: {v}×
au.play: ▶ Play
au.stop: ■ Stop
au.vol: Volume
:::

# How Do Instruments Make Sound? Strings, Pipes and Drums {#hero}

::: strings
kicker: Arts · Music · An Interactive Essay
:::

A string, a tube, a skin:<br>how do they become a guitar, a flute and a drum? {.sub}

Almost every instrument does three jobs. **It takes a push**: a pluck, a blow, a bow stroke, a breath. **It picks out a few frequencies**: a string, the air in a tube or a stretched skin will swing back and forth only at speeds of its own. **It hands the vibration to the air**: through a wooden plate, an open end or the skin itself, it moves enough air for you to hear. Instruments sound different because each of these steps differs, and so does the first fraction of a second of the sound. {.lead}

This essay was written by an AI. Outside facts were checked against sources I opened; for some papers I could read only the abstract, and the text says so. The models are simplified, and values I chose myself are marked. Every sound is computed in your browser: there are no recordings, and none of it is a real instrument. Nothing plays until you press Play, it starts quiet, and you can stop it at any time. Every model also makes sense with the sound off. {.note}

## Why do different instruments sound different? {#ch1}

::: strings
toc: Why instruments sound different
:::

On the same note, instruments push differently, keep different frequencies and pass them to the air differently. Those three differences together are the tone colour you hear. {.law}

Someone next door plays a note on a guitar. Then someone plays the same note on a flute. The pitch is the same and so is the loudness, yet you can tell at once which was which.

Two words first. A musical note is usually not one frequency but a whole set sounding together. Each single frequency is called a **partial**. The lowest is the first partial, and it is usually the pitch you hear. Take a sound apart, draw how strong each partial is, and you have its [[fourier#step5|spectrum]]. How the strengths of the partials turn into tone colour is something you can already hear in chapter 1 of [[why-notes-sound-good-together#ch1|Why Some Notes Sound Good Together]], so I will not repeat it. This essay asks the question before that: **where do those strengths come from?**

::: diagram dg-chain keys=dg.chain
cap: Figure 1: Most instruments can be split into these three steps. In bowed and blown ones the middle step also controls the first, which is why the sound can go on and on. (Schematic)
aria: Diagram: three boxes from top to bottom, take a push, pick out frequencies, hand over to the air, with a dashed arrow on the right going from the second box back to the first
a: 1 Take a push
a2: pluck, strike, bow, blow
b: 2 Pick out a few frequencies
b2: string, air in a tube, skin, metal
c: 3 Hand over to the air
c2: wooden plate, open end, skin
back: bowed, blown: steers the push
:::

The simplest way to sort instruments is to ask what starts moving first. The system Hornbostel and Sachs published in 1914 has four groups: the body itself (gongs, xylophones), a skin (drums), a string (pipa, piano) and the air (flutes, trumpets). It closely resembles the four groups in the Nāṭyaśāstra, an old Indian treatise on theatre. Electronic instruments were added only in 1940.

An older Chinese system asks something else: **what is it made of?** The *Rites of Zhou* names the "eight sounds": metal, stone, earth, hide, silk, wood, gourd and bamboo. Bells are metal, stone chimes are stone, the xun is baked earth, drums are hide, the qin and se have silk strings, the sheng has a gourd, and pipes are bamboo. Neither system is wrong. They answer different questions. Whether the material matters much to the sound is a separate matter, and only an experiment can settle it.

Tone colour is also more than one picture of a spectrum. How a sound starts, how it fades and how it wavers all count. Chapter 9 is about the start. For how so many instruments fit into the single groove of a record, see [[how-vinyl-records-work#ch2|How Do Vinyl Records Work?, chapter 2]]. {.take}

## A string alone is almost silent. How does a guitar make sound? {#ch2}

::: strings
toc: Strings, bodies and the guitar
:::

A string is too thin to push much air. Through the bridge it moves a broad, thin plate, and what you hear is mostly that plate and the air in the box. {.law}

Stretch a rubber band between two fingers and pluck it. You have to hold it close to hear anything. Stretch it over an empty lunch box and it gets louder. The rubber band is the same; what has changed is who pushes the air.

When a thin string moves through air, the air simply slips round it. Hardly any gets squeezed, so the sound wave is weak. On a guitar the string passes its force to the **bridge**, and the bridge rocks the **top plate** up and down. The plate is only about 2.5 mm thick, but it is wide, and it pushes air in bulk. The music acoustics pages of the University of New South Wales are clear on one point: the body does not amplify anything. It has no energy source of its own. It just turns the string's vibration into sound more efficiently.

::: diagram dg-bridge keys=dg.bridge
cap: Figure 2: Left, a string on its own: the air slips round behind it. Right, the string moves the top plate through the bridge, and air is pushed in bulk. (Schematic, not to scale)
aria: Diagram: on the left a small dot, a string seen end on, with air flowing round both sides; on the right the string sits on a bridge above a wide plate, with curved waves leaving the plate
l: string only
r: string and body
str: string
br: bridge
top: top plate
hole: hole
:::

What about the round hole? People often say the sound "comes out of the hole". That is only partly right. The air in the hole and the air in the box behave like a weight on a spring, with a favourite frequency, just like the hoot of a bottle when you blow across it. On a guitar that frequency lies somewhere between F♯2 and A2, among the low notes. Higher up it is mostly the top plate that moves the air. The back matters much less at most frequencies.

### A body has favourites {#h.body .sub3}

The body does not treat every frequency alike. Push it at a speed that suits it and it moves a lot: that is [[frequency-response#step5|resonance]], the same thing as [[resonance#step3|pushing a swing]]. So the string sends in a row of partials, and some come out stronger and some weaker:

**partial sent out = partial from the string × response of the body at that frequency** {.eq #eq1}

A study published in 2013 compared where two Chinese plucked instruments and the guitar radiate most strongly: about 700 Hz for the pipa, 500 Hz for the yueqin and 100 Hz for the guitar (Waltham and colleagues, abstract). The pipa's peak is far higher, so the first partial of a low string gets no help, while higher ones are sent out. The model below uses only those three numbers.

::: lab ch2-model
model.title: One string, four bodies
model.how: Grey bars are the partials from the string, the cyan line is the body's response, and gold bars are what comes out. The string never changes. Listen to "No favourites" first, then switch to the pipa. The three peak positions come from that paper. The plucking point (0.22 of the way along), the width of the peak and how fast the string fades are my choice, and a real body has many peaks. Loudness is evened out, so listen for tone. Heights in the picture are square roots, so that small ones can be seen.
ctl.note: Pitch of the string
ctl.body: Body
ctl.flat: No favourites
ctl.guitar: Guitar 100 Hz
ctl.yueqin: Yueqin 500 Hz
ctl.pipa: Pipa 700 Hz
cv.aria: Frequency runs along the bottom; grey bars are the string's partials, the cyan curve is the body's response, gold bars are the product of the two
cv.x: Frequency (Hz), higher to the right
cv.s: string
cv.b: body
cv.o: sent out
read.note: Pitch of the string
read.s: Strongest from the string
read.o: Strongest sent out
read.p: Energy in the first partial
val.p: no. {n}, {f} Hz
say.flat: This plate treats all frequencies alike, so what comes out has the same proportions as what the string gave: the first partial holds {p}.
say.first: The first partial is still the strongest, with <em>{p}</em> of the energy sent out. On the string it was {q}.
say.up: The strongest is now partial <em>{n}</em> ({f} Hz). The first partial is left with {p}; on the string it was {q}. Same pitch, different tone.
:::

Take a 110 Hz string. On the string the first partial holds {=ch2.flat} of the energy. After the "guitar" it holds {=ch2.guitar}; after the "pipa", only {=ch2.pipa}.

The erhu goes another way: its strings drive a python skin stretched over a small tube. Work published in 2018 describes how the skin and the air in the tube form pairs of resonances, placed rather like the ones that mark the vowels in speech (abstract). Chapter 7 explains what those are.

### Does expensive wood really sound better? {#h.wood .sub3}

A claim like that needs a test where nobody can see the instrument. In 2018 researchers had six guitars built alike except for the wood of the back and sides, and asked 52 guitarists to play them in dim light, wearing welder's goggles. The ratings for sound hardly differed from wood to wood. Another 31 players tried to tell the guitars apart without seeing them, and could not easily do it by sound or feel (Carcagno and colleagues, abstract). Note that **the study did not vary the top plate**, and the top is the part that matters most. Violins have had similar tests. Ten soloists, unable to see which was which, tried six new violins and six old Italian ones, five of them by Stradivari. Six chose a new one, and they could not reliably say which were old (Fritz and colleagues, 2014, abstract). When listeners judged in 2017, new violins came out ahead again (abstract). Each test used only a handful of violins, so this does not show that new ones are always better.

In a wind instrument the wall is one step further removed, because what sounds is the air inside. In 1971 Coltman made three flutes with the same inner dimensions, of thin silver, heavy copper and wood. Listeners could not tell them apart, and flutists who could neither see nor feel the difference could not pick out again the one they had just chosen (abstract).

This does not mean that material is irrelevant or that all instruments are alike. It means that when design and workmanship are similar, a famous wood does not tell you how good the sound is. {.take}

## Why does it matter where you pluck a string? {#ch3}

::: strings
toc: Where you pluck, and a string made of numbers
:::

You pluck a corner into the string. Any partial that stands still at that point stays silent. {.law}

Playing a guitar, move your right hand towards the bridge and the sound turns bright and hard. Move it towards the neck and it turns round and soft. The string has not changed, and neither has your strength.

A plucked string starts out bent into a corner. That shape can be seen as many waves [[fourier#step2|added together]]. Each partial is a [[standing-wave#step3|standing wave]]: the ends stay still, and the string divides into 1, 2, 3 or more parts with still points between them. Pluck in the middle, and partials 2, 4 and 6 have a still point right there, so none of them sounds. Pluck a tenth of the way along, and nothing is missing until partial 10, so the high ones survive.

::: diagram dg-pluck keys=dg.pluck
cap: Figure 3: Left, plucked in the middle; right, a tenth of the way along. Above, the string at the moment of release and a little later. Below, how hard the first ten partials push the bridge. (Calculated for an ideal string with no stiffness and no losses)
aria: Diagram: two columns; at the top of each the bent shape of a string at four moments, below it ten bars; on the left the even bars are zero, on the right the bars shrink slowly and the tenth is zero
l: in the middle
r: at 1/10
t: the string at four moments
f: push on the bridge
n: partial number
:::

Take partial 5. Compared with the first partial, its push on the bridge is {=ch3.mid5} when you pluck in the middle and {=ch3.edge5} at a tenth. That is where the brightness comes from. If you want to drag the plucking point and listen, [[why-notes-sound-good-together#ch1|chapter 1 of the essay on harmony]] has a model for it. Its bars show how far the string itself moves; mine show the push on the bridge, in which high partials count for more.

A real string also loses energy, and the high partials usually go first, so a plucked note starts bright and darkens. A bow keeps feeding energy in, so a bowed note can stay bright.

### A row of numbers as a string {#h.ks .sub3}

A bump on a string runs to the end, bounces and comes back. One round trip is one cycle. In 1983 Karplus and Strong published a surprisingly simple idea: do not compute the string at all. Just send a row of numbers round in a circle.

- Take N boxes and fill them with random numbers, as if the string had been plucked any old how. {#k1}
- Read them out in order, playing each one as you go. {#k2}
- After reading a number, replace it with the average of itself and the one before. At the end, start again. {#k3}

Going round sets the pitch. Averaging wears off the sharp corners. Sharp corners mean high partials, so those die first, just as they do on a string.

::: lab ch3-model
model.title: Send random numbers round until they turn into a string
model.how: Drag "Trips round" slowly up from 0 and watch the spikes wear down, then press Play to hear the whole process. Next change the number of boxes and watch the pitch. Boxes come only in whole numbers, so the note is often slightly out. "Fine-tune" adds a small filter that supplies the missing part of a box. This model has no body, so it sounds dry.
ctl.n: Boxes, N
ctl.k: Trips round
ctl.tune: Fine-tune to the nearest note
cv.aria: Above, the numbers in the boxes, with a grey line for the random start and a gold line for now; below, the strength of the first twelve partials
cv.top: numbers in the boxes
cv.now: now
cv.was: at the start
cv.bot: first 12 partials
read.f: Pitch
read.c: Distance from the nearest piano note
read.a: Partial 1 has left
read.b: Partial 10 has left
val.off: {n}, off by {c} cents
val.on: {n}, in tune
say.zero: Nothing has gone round yet, and the boxes hold random numbers. One trip like this is just a scrap of noise.
say.run: After {k} trips, partial 1 has {a} left and partial 10 has <em>{b}</em>. The random numbers are turning into a smooth wave.
:::

One trip is N boxes, and the averaging adds a wait of half a box, so:

**pitch = boxes played per second ÷ (N + ½)** {.eq #eq2}

I worked out that half box myself and then measured the pitch of the finished sound to check it. This page plays 44,100 boxes a second. For 440 Hz you need N = {=ch3.need}, but boxes are whole: 100 gives {=ch3.f100} Hz, {=ch3.c100} cents flat, and 99 gives {=ch3.f99} Hz, {=ch3.c99} cents sharp. (A semitone is 100 cents; see [[why-notes-sound-good-together#ch8|equal temperament]].) Higher notes have fewer boxes and miss by more, which is why they need tuning.

There is no wood in these numbers, no finger and no body, and still they sound plucked. That shows how few clues we need before we decide "that is a string". It does not show that real strings are this simple. {.take}

## How does a piano work? What one key press sets off {#ch4}

::: strings
toc: How a piano works
:::

Your finger never pushes the string. The hammer flies the last stretch on its own, hits and bounces off, and the rest is up to the string and the soundboard. {.law}

Throw a ball at a wall. Once it has left your hand, nothing you do with your arm can change its path. A piano hammer is like that.

What follows comes from a set of lectures given at the Royal Institute of Technology in Stockholm in 1988 and published by the Royal Swedish Academy of Music in 1990. Press a key and a chain of levers drives the hammer upwards. When it is 1 to 3 mm from the string, the levers let go and it coasts the rest of the way. It stays on the string for about 4 ms in the bass and less than 1 ms at the top, then falls back. When you release the key, a damper drops and the string stops.

::: diagram dg-hammer keys=dg.hammer
cap: Figure 4: One stroke in three stages. Your finger is in charge only in the first. (Schematic, not to scale)
aria: Diagram: three frames; in the first a lever pushes the hammer up, in the second the hammer flies free towards the string, in the third it falls back and the string carries a bump
a: 1 levers push
b: 2 flies free
c: 3 hits, falls
str: string
gap: 1–3 mm
:::

**Why does playing harder sound brighter, not just louder?** The hammer is covered in felt, and felt gets stiffer the more you squash it. A hard blow is therefore shorter and sharper, and sharp shapes hold more high partials.

**Then the soundboard takes over.** The string crosses a bridge glued to a large wooden plate. As the lectures put it, you cannot fan a fire with a knitting needle. The string is the needle and the soundboard is the fan. Energy leaks across a little at a time, which is why a piano note lasts, and also why it must fade.

**Why do many notes have two or three strings?** A light treble string is too quiet alone, so several are struck together. They are almost in tune and share a bridge, so they affect each other. At first they push together: loud, and fading fast. Once they drift out of step, a long quiet tail is left.

**A piano's partials are not exact multiples.** Steel wire is a little stiff, which pushes the higher partials up. The lectures give 1 : 2.001 : 3.005 : 4.012. The fourth is only about {=ch4.c4} cents above four times the first, but it is part of what makes the note feel alive.

So is a pianist's "touch" a myth? In one experiment musicians heard single notes in which the hammer moved at the same speed and only the touch differed. They could tell whether a finger had pressed the key or struck it. But when the small sound of finger meeting key was removed, the difference vanished (Goebl and colleagues, 2014, abstract). That is about one note at a time. In real playing, length, balance and pedal are all in the pianist's hands.

The lectures begin with an admission: every piece of felt and wood is different, and none of these steps could be fully calculated. That was 1990. Models have improved a great deal, but there is still no formula for building a good piano. Played louder, a piano also sounds brighter, and the side walls of a hall may enlarge that change; see [[why-concert-halls-sound-good#ch6|Why Do Concert Halls Sound Good?, chapter 6]]. {.take}

## What vibrates inside a flute? {#ch5}

::: strings
toc: How a flute makes sound
:::

The air does. A stream of breath flips in and out at the edge of the mouth hole, and the column of air in the tube decides how fast it flips. {.law}

Blow across the top of a bottle and it hoots, while the glass barely moves. A bigger bottle gives a lower note.

To play a flute you send a thin stream of air from your lips across the hole, towards the far edge. On a concert flute it travels at 20 to 60 metres a second, and it is easily pushed aside. When the air in the tube surges out, the stream is bent outwards. When the air draws in, the stream is bent inwards, and that adds a push to the air inside at just the right moment. Each drives the other, hundreds of times a second, and the note holds steady.

::: diagram dg-jet keys=dg.jet
cap: Figure 5: Top, the stream bends into the tube and pushes the air inside. Bottom, half a cycle later, it bends out. The left end of the tube is plugged; the mouth hole is its open end. A dizi has one extra hole, covered with a thin membrane, between the mouth hole and the first finger hole. (Schematic)
aria: Diagram: two tubes lying on their side, cut open; in the upper one the stream bends into the mouth hole, in the lower one it bends outwards; to the right of the mouth hole is a hole covered with a membrane
in: bends in: adds a push
out: half a cycle later: bends out
hole: mouth hole
memb: membrane
air: the air column moves to and fro
:::

So the finger holes do not control how much air escapes. They control how long the air column is. Open a hole nearer the mouth and the column is in effect shorter, so the note is higher. Blow faster and the stream crosses more quickly, and the tube jumps to a higher step. That is called **overblowing**, and the next chapter works out where the steps are.

**The thin skin on a dizi.** The Chinese bamboo flute has one more hole, between the mouth hole and the finger holes, covered with a very thin membrane. It vibrates with the pressure inside, and once it moves a fair amount it stops moving in simple proportion, so it shifts some of the energy to high frequencies. A 2012 study says the dizi owes its brightness to partials between 4 and 7 kHz made by this membrane, and that among the world's flutes only the dizi and the Korean taegum have one (Tsai, abstract). The Chinese xiao and the Japanese shakuhachi also blow a stream against an edge, but they are held upright and have no membrane. The xun is almost a closed pot, closer to blowing across a bottle.

**The sheng is different again.** It is a bundle of pipes, each with a small reed that swings freely. The Lao khaen works on a similar principle, and an abstract about it reports that a pipe sounds only when a small hole near its reed is covered: then the pipe's resonance comes close to the reed's own frequency (Fetzer and Cottingham, 1997).

"Bent in" and "bent out" are a simplification. A real stream curls into eddies, and the player keeps adjusting its angle and speed with the lips. The same flute sounds different with a different player. {.take}

## Why is a clarinet so much lower than a flute of the same length? {#ch6}

::: strings
toc: Why a clarinet is lower than a flute
:::

A flute is open at both ends; a clarinet is as good as closed where you blow. In a tube closed at one end the wave travels twice as far before it repeats, so the note is about an octave lower. {.law}

Slap the end of a short piece of plastic pipe with your palm and take your hand away at once: you hear a pop with a pitch. Slap it again and keep your hand there. The pitch is much lower, and the pipe is no longer than before.

Why does the blown end of a flute count as open? The lips cover only part of the mouth hole, and the rest is open to the room. A clarinet's mouthpiece is sealed by the reed and the lips except for a thin slit, and to the wave inside that is almost a wall.

Imagine a small clump of squeezed air running down the tube. At an open end the pressure escapes into the room, and what comes back is a clump of **thinned** air: plus has become minus. At a closed end there is nowhere to escape to, so it comes back still **squeezed**.

- Open at both ends: two trips, two flips, back to the start. {#k1}
- Closed at one end: two trips give only one flip, so it takes four trips to get back to the start. {#k2}

::: lab ch6-model
model.title: A clump of air running to and fro
model.how: Drag "Trips made", or press "Run it" for slow motion. Red is squeezed, cyan is thinned. See how many trips each tube needs to get back to how it began, then press Play to hear the pitches. The tone is only an illustration: all partials for the open tube, odd ones only for the closed tube. Sound travels at 343 m/s here, and the tube's radius is 1 cm.
ctl.len: Length of tube
ctl.pos: Trips made
ctl.run: Run it
ctl.halt: Halt
ctl.which: Which tube to hear
ctl.open: Open at both ends
ctl.closed: Left end closed
ctl.reg: Which step it is blown to
ctl.r1: Step 1
ctl.r2: Step 2
ctl.r3: Step 3
ctl.end: Count the air outside the ends
cv.aria: Two tubes of the same length, the upper open at both ends, the lower closed on the left; a clump of air runs to and fro in each, and small squares record its sign on every trip
cv.open: open at both ends
cv.closed: left end closed
cv.plus: squeezed
cv.minus: thinned
read.o: Lowest note, both ends open
read.c: Lowest note, one end closed
read.d: Difference
read.f: Note played now
say.open: Open at both ends: two trips to a cycle. Step {k} is <em>{r}</em> times the lowest note, {f}.
say.closed: Closed at one end: four trips to a cycle. Step {k} is <em>{r}</em> times the lowest note, {f}. The even-numbered multiples do not exist.
say.oct: The lowest notes of the two tubes are {d} apart, exactly one octave.
say.near: Counting the air outside, they are {d} apart, a little less than an octave (1,200 cents), because the open tube has two ends to lengthen.
:::

**lowest note = speed of sound ÷ (trips per cycle × length of tube)** {.eq #eq3}

The [[standing-wave#step3|lesson on standing waves]] uses a 0.5 m tube: {=ch6.o50} Hz open at both ends, {=ch6.c50} Hz closed at one. At 0.6 m, about the length of a flute or a clarinet, it is {=ch6.o60} and {=ch6.c60} Hz.

The closed tube also loses half its steps. Only 1, 3, 5 and so on remain. So a flute overblows to the octave, but a clarinet leaps an octave and a fifth. In its low notes the odd partials are strong and the even ones weak, which gives a slightly hollow sound. That is clear only for the lowest few partials.

The air just outside an open end moves too, as if the tube were a little longer, by about 0.6 of its radius. A tube 0.6 m long with a radius of 1 cm drops to {=ch6.oe} Hz open at both ends and {=ch6.ce} Hz closed at one. So a wide tube sounds lower than the simple sum says.

::: diagram dg-cone keys=dg.cone
cap: Figure 6: Shape counts too. A straight tube closed at one end keeps only odd multiples. A cone closed at its tip has them all. (Schematic)
aria: Diagram: three tubes from top to bottom, a straight tube open at both ends, a straight tube closed at one end, a cone closed at its tip, each with the multiples it can sound
a: straight, both ends open: flute, dizi
b: straight, one end closed: clarinet
c: cone, tip closed: oboe, saxophone
na: 1 · 2 · 3 · 4 · 5
nb: 1 · 3 · 5 · 7 · 9
nc: 1 · 2 · 3 · 4 · 5
:::

Oboes and saxophones have reeds too, so they are also closed at one end. But their tubes are cones, and a cone gets back all the multiples 1, 2, 3, 4 and overblows to the octave. "A reed makes it an octave lower" is therefore wrong. Look at the shape of the tube.

A real clarinet has a bell, a row of holes and a mouthpiece. It is not exactly an octave lower, and its partials are not strictly odd. The model shows only the skeleton. {.take}

## What do a trumpet and your voice have in common? {#ch7}

::: strings
toc: The trumpet and the voice
:::

In both, breath makes a pair of soft folds open and shut, and a tube behind them selects. The difference: a trumpet's tube can steer the lips, but the throat can hardly steer the vocal folds. {.law}

Press your lips together and blow until they buzz, like a child playing cars. Do that into a trumpet mouthpiece and you have a note.

The lips act as a valve that chops the breath into puffs. For high trumpet notes they open and close more than a thousand times a second. The tube has a series of resonances, and when the lips buzz near one of them, it captures them. That is how a trumpet plays so many notes with only three valves. The lips change step; the valves just add more tube.

**The bell does two jobs.** It raises the lower resonances while the mouthpiece pulls the highest ones down, and between them they line up close to 2 : 3 : 4 : 5. And it lets high partials escape more easily, so a trumpet is bright, and brighter still when it points at you. The louder it is played, the faster the high partials grow: a loud trumpet and a soft one differ in tone as well as volume.

::: diagram dg-lips keys=dg.lips
cap: Figure 7: The same three steps. In a trumpet the tube's resonances steer the lips. In speech the vocal folds mostly set their own speed, and the mouth only selects. (Schematic)
aria: Diagram: two rows; the upper one shows lips, a tube and a bell with an arrow from the tube back to the lips; the lower one shows vocal folds, throat and mouth, and lips, with no returning arrow
t: Trumpet
t1: lips
t2: long tube
t3: bell
v: Voice
v1: folds
v2: throat, mouth
v3: lips
back: sets the speed
no: hardly any effect
:::

When you speak or sing, the **vocal folds** open and shut at a rate set by your muscles and breath. That gives the pitch. The throat and mouth above them have a few resonances too, called **formants**. Move your tongue or jaw and the formants move, so the same pitch turns from "ah" to "ee". You can drag them about in [[vowel-space#step1|How Vowels Differ]].

One instrument joins the two skills: the didgeridoo, or yiḏaki, of Aboriginal people in northern Australia. It is a long wooden tube hollowed out by termites. The lips keep up one low drone while the player reshapes the mouth as if saying vowels. Researchers measured players' vocal tracts as they played. Where the tract resonated strongly, that part of the sound was held back, and the bands in between stood out like speech (Tarnopolsky and colleagues; Fletcher and colleagues, both 2006, abstracts).

"The tube cannot steer the vocal folds" is a handy approximation, not a law. A trombonist's mouth also affects the lips, and when singers go very high, the vocal tract acts back on the folds. {.take}

## Why do most drums have no clear pitch? {#ch8}

::: strings
toc: Drums and pitch
:::

A string's partials stand at 1, 2, 3, 4, and the ear hears them as one note. A round skin's stand at 1, 1.59, 2.14, 2.30. They make no family, so you hear a thud and cannot name the note. {.law}

Ask people to hum along with a piano note: easy. Ask ten people to hum along with a snare drum and you may get ten notes.

A string is a line and can divide only into lengths. A skin is a surface. It can divide by circles, by lines across, or both at once, and each way has its own speed. The drumhead in [[sound-vibration#step2|Sound Begins with Vibration]] has just one simple motion. Strike a real one and many start together.

::: diagram dg-modes keys=dg.modes
cap: Figure 8: The six slowest ways an ideal round skin can move. Gold and cyan areas move in opposite directions, and the lines between them stay still. Each number is the speed compared with the first, computed by this page from the zeros of Bessel functions.
aria: Diagram: six circles in order of frequency, with two colours marking areas that move in opposite directions and the ratio written under each
t: when gold goes up, cyan goes down
:::

To find a pitch, the ear does something like holding an evenly spaced ladder against the partials. If they fit the rungs, you hear a clear note. Now try it yourself.

::: lab ch8-model
model.title: Where will you strike? Can you fit a ladder?
model.how: Choose a skin, move the striking point, then drag the spacing of the ladder and try to get every gold bar onto a rung. In the circle, brighter means more movement. The plain skin's ratios are calculated. The timpani uses 2 : 3 : 4 : 5, which measurements come close to, and leaves out the short-lived motion of the whole skin together. The tabla uses ratios that Raman and his coworkers measured on its close relative, the mridangam. How fast each partial fades is my choice. So are two limits: partials under 5% of the strongest are ignored, and an average miss under 25 cents counts as a fit. Neither is a rule of hearing. The patterns for the last two are still those of a plain skin, as an illustration only.
ctl.skin: Which skin
ctl.plain: Plain skin
ctl.timp: Timpani
ctl.tabla: Tabla
ctl.rho: Striking point
ctl.g: Spacing of the ladder
cv.aria: A round drumhead shaded by how much each place moves, with a dot where it is struck; beside it gold bars for the partials that sound and vertical lines for the rungs of the ladder
cv.x: Relative speed
read.n: Partials that sound
read.top: The strongest
read.miss: Average distance from a rung
val.c: {v}% of the way out
val.mid: dead centre
val.top: {v}×
val.none: none
say.dead: At the centre all of these motions stand still, so none of them sounds. Struck there, a real timpani gives just a short dull thump.
say.one: Only one partial is strong enough, so there is nothing to fit. Strike somewhere else.
say.circ: At the centre only the circular motions sound, and those with lines across stay silent. There are {n}, on average <em>{m}</em> from a rung.
say.off: {n} partials sound, on average <em>{m}</em> from a rung. That is not a fit. Try another spacing.
say.fit: {n} partials sound, on average only <em>{m}</em> from a rung. They fit, and the ear has something to build a pitch from.
:::

Within the range of this slider the plain skin never fits, however you drag. It is always at least {=ch8.best} cents out, more than half a semitone.

**Yet some drums clearly do have a pitch.** The trick is to move those partials to better places.

- **Timpani**: the skin has to carry air along with it, and that slows the lower motions more than the higher ones. The ones with lines across end up near 2 : 3 : 4 : 5 (Christian and colleagues, 1984, abstract). The player also avoids the centre and strikes between half and three quarters of the way out. That brings those partials out, while the one that does not belong, the whole skin moving together, dies away fast. The drum is usually tuned by the "2", though, not by the empty "1". Fitting the ladder shows that there is something to build a pitch from, not which rung you will hear. {#k1}
- **Tabla and mridangam**: a black paste is built up in layers at the middle of the skin, which makes it heavier there. In 1935 C. V. Raman showed that this gathers the nine lowest motions into five groups, close to 1, 2, 3, 4 and 5 times a base frequency. Generations of drum makers had worked this out by ear. The physicists came later, to explain it. {#k2}

Gongs are another story. They are thin curved metal, and when they move a lot their own frequencies change. Strike the small gong of Peking opera and its note slides upwards. A 2018 study found that no single motion of the gong can explain this, because several motions pull on one another (Jossic and colleagues, abstract). The sound changes the instrument as it goes, so fixed ratios like the ones above are not enough.

**Bianzhong, chime bells that hold two notes each.** The mouth of an ancient Chinese bianzhong bell is not round but a flattened oval with two pointed ends, like an almond. Its motions therefore come in pairs: one stands still at the pointed edges, and the other moves a lot there. Strike it in a different place and you set off a different one, so a single bell has two clear pitches. On the 65 bells from the tomb of Marquis Yi of Zeng, from about 433 BC, inscriptions say that the two notes should be a major or a minor third apart. Measured today, many are close to 300 or 400 cents, but they range from about 210 to 490. How the founders controlled the gap is still not known (Rossing and colleagues, 1988, abstract; Rossing, 1999).

Having no clear pitch is not a fault. A drum's job is to mark a moment, as in [[why-rhythm-moves-us|the essay on rhythm]]. You can hear which of two drums is higher, but neither fights with the tune. {.take}

## Can you recognise an instrument with the start cut off? {#ch9}

::: strings
toc: Cutting off the start of a sound
:::

The first few hundredths of a second are full of clues, because plucks, strikes and breaths begin so differently. They are not the only clue. Without them recognition gets harder, not impossible. {.law}

Play a spoken sentence backwards. Every frequency is still there, just as strong as before, and you cannot understand a word. Some of the information in a sound is in the order, not the ingredients.

The opening of a sound is called its **attack**. A plucked string is at full strength at once. A blown pipe takes some hundredths of a second to settle, with breath noise mixed in. A wooden bar begins with a click. A spectrum of the whole sound tells you which frequencies were there, but not when they arrived.

::: lab ch9-model
model.title: Give a sound a different start
model.how: Choose a start, then choose what follows. The page fades one into the other over 12 ms and matches their loudness at the join, so there is no click. Listen to "Blown" followed by "Blown", then change the start to "Plucked". Try it backwards too. All three sounds are made by me at one pitch and are not real instruments, so what you notice is not an experimental result.
ctl.a: The start
ctl.b: What follows
ctl.none: Cut off
ctl.pluck: Plucked
ctl.blow: Blown
ctl.bar: Wooden bar
ctl.join: Where they join
ctl.back: Play backwards
cv.aria: Above, the loudness outline of the whole sound, the start in cyan and the rest in gold; below, the spectrum of the very beginning and of the part after the join
cv.top: outline of the sound
cv.bot: spectrum: start (cyan), rest (gold)
cv.x: Frequency (Hz)
read.rise: Time to 90% of its loudest
read.share: Start as a share of the whole
read.c: Balance point after the join
say.none: The first {j} have been cut off. Only the rest of the {b} sound is left.
say.same: Start and remainder both come from the {b} sound. This is the original.
say.swap: The first {j} come from the <em>{a}</em> sound and all the rest from the <em>{b}</em> one. From the later spectrum alone you could not tell that the start was swapped.
say.back: Now it runs backwards. The frequencies are the same, but the order is reversed and the start has moved to the end.
:::

So do people rely on the start or not? The research does not all point one way.

- In 1964 Berger played single wind-instrument notes to thirty band members. Unaltered notes were recognised best, then notes played backwards, then notes without their beginning and end. Worst was removing everything above 480 Hz (abstract). The note was at about 349 Hz, so that left little but the first partial. Losing nearly all the other partials hurt more than losing the start. {#k1}
- In the same year Saldanha and Corso found recognition best with the start plus a short stretch of steady sound (abstract). In their earlier report only about 40% of all answers were right. {#k2}
- In 1967 Strong and Clark made synthetic wind sounds and swapped two things between instruments: the pattern of strong and weak partials, and the way the sound rises and falls. Oboe, clarinet, bassoon, tuba and trumpet were recognised mainly by the pattern. For flute, trombone and French horn the rise and fall mattered as much or more (abstract). **Which clue works depends on the instrument.** {#k3}
- In 1993 Iverson and Krumhansl asked not "what is it?" but "how alike are these?" Ratings of the starts alone, and of notes with the start removed, both matched the ratings of whole notes (abstract). {#k4}
- In 2019 Siedenburg used snippets of 0.064 seconds. Taking them from the middle of the note instead of the start cost 25% in accuracy. Taking them from the start but removing the very fast "click" cost only 6% (abstract). So the start does matter, but less because of the click than because of how the partials gradually build up. {#k5}
- In 2014 Suied and colleagues went shorter still. With only a few milliseconds people could tell voices from instruments better than by guessing, and a snippet from the start was not generally better than one from anywhere else (abstract). {#k6}

::: diagram dg-order keys=dg.order
cap: Figure 9: The order Berger found in 1964. The abstract gives only the ranking, not the scores, so the lengths of the bars show order and nothing more.
aria: Chart: four horizontal bars from long to short, for unaltered, backwards, beginning and end removed, low frequencies only
t: easiest to hardest to recognise
a: unaltered
b: played backwards
c: no beginning or end
d: only below 480 Hz
:::

Some of the disagreement comes from asking different things. Some studies want a name, others only a likeness, and they differ in how much was cut and which instruments were on offer. Studies of likeness also find more than one clue: from Grey (1977) to Caclin, McAdams and colleagues (2005), both the balance of the spectrum and the way a sound starts appear among them (abstracts).

Put together: the start helps, the high partials help, and so does the way the sound changes later. None of them is the whole story. People building trumpet sounds by computer met this early. In 1965 Risset analysed trumpet notes and found it crucial that high partials arrive later than low ones and grow with loudness (abstract). The spectrum moves, and the way it moves is a clue.

Most of these tests used trained Western listeners, orchestral instruments and one note at a time. Real music has melodies, slides and vibrato, and so many more clues. Someone who has never heard an erhu will not recognise one, and that says nothing about their ears. {.take}

## Frontier: can an algorithm build an instrument? (December 2026) {#ch10}

::: strings
toc: Frontier: instruments by algorithm
:::

Three routes each get part of the way: recordings are the most lifelike, physics explains the most, and learning from data is the most flexible. None yet fully replaces an instrument in the hand. {.law}

To find out whether a bridge will stand, engineers first build it on a computer. Instrument makers would like the same: to hear the wood before cutting it.

::: diagram dg-routes keys=dg.routes
cap: Figure 10: Three routes, each with a strength and a gap. Much real software mixes them.
aria: Diagram: three rows of boxes, for piecing together recordings, calculating the physics and learning from data, each with a strength and a gap
a: Record, then piece together
a1: strength: the notes are real
a2: gap: only what was recorded
b: Calculate the physics
b1: strength: change a size and listen
b2: gap: bows and breath are hard
c: Learn from data
c1: strength: picks up fine detail
c2: gap: hard to say why it works
:::

**Calculating the physics.** The circling numbers of chapter 3 are where this route begins. In 2019 a team used a related idea for the guzheng: compute the string, then multiply in the body's response, just like the formula in chapter 2. They tried it on one string, the 21st, as a proof of concept (Zhang and colleagues, abstract). In 2023 the erhu was modelled in a similar spirit (Samejima, abstract).

On 29 April 2026 a team at MIT published a "computational violin" in *npj Acoustics*. They started from CT scans of a Stradivarius made in 1715 and divided the violin and the air around it into a huge number of small pieces. The result agrees with what we saw earlier: in the lowest octave most of the sound comes out through the f-holes; higher up the plates do most of the radiating, and the f-holes lead only in narrow bands. So far it **can only pluck, not bow**, because the friction between bow and string is much harder to compute. The university's press office calls it the first physics-based foundation for the sound of a strung violin; that is the press office's wording. The researchers themselves say they do not claim to reproduce the artisan's magic. I read part of the paper.

**Learning from data.** DDSP, from 2020, joins old methods to neural networks: the network does not draw the sound wave itself but turns the knobs on a set of partials and noise (abstract). VIOLET, from August 2026, generates violin playing with a diffusion model and can be told the notes, the techniques and the dynamics. Its authors say it comes close to a top commercial virtual instrument in clarity of technique and naturalness (abstract; the authors' own evaluation). Note that the 39 hours of training sound they made for it are themselves synthetic, not recordings of people.

I see three open problems. Bows, lips and air streams act back on themselves, which makes them slow and unstable to compute. Much of the research circles round the piano and the violin, with far less public data for the sheng, the erhu or the tabla. And in the end people must judge whether it sounds right, yet listening tests are rarely large.

This chapter was written in December 2026 and should be checked again in a year or two. What I say about the amount of data is my impression from searching, not a count. {.take}

## How can you tell instruments apart by ear? {#ch11}

::: strings
toc: How to tell instruments apart
:::

Do not ask "what does this sound like?" Ask five things in order: how does it start, does it fade by itself, does it have a pitch, is it bright, and how does it move? {.law}

Birdwatchers do not rely on inspiration. They work through a fixed list: size, rhythm of the call, whether it repeats. You can listen to instruments the same way.

::: diagram dg-listen keys=dg.listen
cap: Figure 11: The first two questions already narrow it down a lot. The examples are typical cases with many exceptions: a violin can be plucked, and a flute can play very short notes.
aria: Diagram: a sound splits into two branches, fades by itself and can be held; the first splits by whether there is a clear pitch, the second by the noise at the start
q1: Left alone, what does it do?
l: fades by itself
r: can be held
l1: clear pitch
l2: no clear pitch
r1: starts with a scrape
r2: starts with breath
l1e: pipa, piano
l2e: snare, cymbal
r1e: erhu, violin
r2e: dizi, shakuhachi
:::

1. **How does it start?** At full strength at once: plucked or struck. Gradually: bowed or blown. Listen for the little noise at the front. Fingernail, felt, rosin and breath all differ. {#k1}
2. **Does it fade by itself?** Then nobody is feeding it energy. Pianos, guzhengs and gongs all do this. {#k2}
3. **Can you hum along?** If so, its partials are in good order. If not, it is probably a drum or a cymbal. {#k3}
4. **Is it bright or dark, and does it get brighter as it gets louder?** With brass this is very obvious. A dizi has a buzz in its brightness. A clarinet's low notes are slightly hollow. {#k4}
5. **How does it move?** With vibrato on an erhu or a violin, the pitch sways and each partial climbs up and down the body's peaks, so the tone sways too. {#k5}

{.qs}
- Pause any song on your phone around one note. Answer questions 1 and 2 first, then guess the instrument. {#q1}
- Tap a table, then tap an empty box standing on it. Which is louder? What is pushing the air? {#q2}
- Take two straws of the same length, close the bottom of one with a finger and blow across the top of each. Which is lower, and by how much? {#q3}
- Pluck a rubber band in the middle, then near the end. Which is brighter? {#q4}

Every instrument does the same job: take a push, pick out a few frequencies, hand them to the air. A string picks by its length and a tube by which ends are open. A drumskin's choices do not make a family, so makers add a patch of paste. The spectrum tells you which frequencies were kept. The start tells you how they were set going. {.sum #sum}

I put this list together from the chapters above and have not tested it on anyone. It can tell you what to listen for. Really knowing an instrument still takes a lot of listening. {.take}

::: footer
**Main sources.** Strings, bodies, flutes, clarinets, brass and voice: the music acoustics pages of the University of New South Wales, including <a href="https://newt.phys.unsw.edu.au/music/guitar/guitarintro.html">guitar</a> and <a href="https://newt.phys.unsw.edu.au/jw/flutes.v.clarinets.html">flutes and clarinets</a>. Piano: <a href="https://www.speech.kth.se/music/5_lectures/">Five Lectures on the Acoustics of the Piano</a>, Royal Swedish Academy of Music (1990). Where bodies radiate: <a href="https://doi.org/10.1121/1.4801410">Waltham and colleagues 2013</a> (abstract). Blind tests of woods and violins: <a href="https://doi.org/10.1121/1.5084735">Carcagno and colleagues 2018</a>, <a href="https://doi.org/10.1073/pnas.1323367111">Fritz and colleagues 2014</a> and <a href="https://doi.org/10.1073/pnas.1619443114">2017</a>, <a href="https://doi.org/10.1121/1.1912381">Coltman 1971</a> (abstracts). The circling numbers: <a href="https://doi.org/10.2307/3680062">Karplus and Strong 1983</a> (abstract) and <a href="https://ccrma.stanford.edu/realsimple/faust_strings/Karplus_Strong_Digitar_Algorithm.html">notes from CCRMA, Stanford</a>.

**Drums, membrane, gongs and bells.** <a href="https://www.acs.psu.edu/drussell/Demos/MembraneCircle/Circle.html">Penn State's page on circular membranes</a>; <a href="https://doi.org/10.1121/1.391449">Christian and colleagues 1984</a> (abstract); <a href="https://ed.iitm.ac.in/~raman/1935PIAS.pdf">Raman 1935</a>, with the measured ratios from table 1 of <a href="https://arxiv.org/abs/0809.1320">Sathej and Adhikari 2008</a>; <a href="https://doi.org/10.1121/1.4708325">Tsai 2012</a> and <a href="https://doi.org/10.1121/1.5038114">Jossic and colleagues 2018</a> (abstracts). Bells: <a href="https://acoustics.org/pressroom/httpdocs/138th/rossing1.htm">Rossing 1999</a> and <a href="https://doi.org/10.1121/1.396250">Rossing and colleagues 1988</a> (abstract). Where timpani are struck, and which tone they are tuned by: <a href="http://hyperphysics.phy-astr.gsu.edu/hbase/Music/timpani.html">HyperPhysics</a>.

**The start of a sound, and the frontier.** <a href="https://doi.org/10.1121/1.1919287">Berger 1964</a>, <a href="https://doi.org/10.1121/1.1919317">Saldanha and Corso 1964</a>, <a href="https://doi.org/10.1121/1.1910337">Strong and Clark 1967</a>, <a href="https://doi.org/10.1121/1.381428">Grey 1977</a>, <a href="https://doi.org/10.1121/1.407371">Iverson and Krumhansl 1993</a>, <a href="https://doi.org/10.1121/1.1929229">Caclin and colleagues 2005</a>, <a href="https://doi.org/10.1121/1.5091778">Siedenburg 2019</a>, <a href="https://doi.org/10.1121/1.4863659">Suied and colleagues 2014</a> (abstracts only); <a href="https://doi.org/10.1038/s44384-026-00049-6">the computational violin 2026</a> (read in part); <a href="https://arxiv.org/abs/2001.04643">DDSP</a> and <a href="https://arxiv.org/abs/2608.07944">VIOLET</a> (abstracts).

**Models.** Numbers on this page are computed by its code and checked by tests: the skin's ratios against published values, the tubes against the lesson on standing waves, and the pitch of the synthesised sounds by measuring them. The width of the body peaks, how fast partials fade and the three synthetic sounds in chapter 9 are my own choices. Pitch, level and the absence of clicks were measured by program; no person has listened to the sounds yet.
:::
