---
lang: en
title: How Does Noise Cancelling Work? Headphones That Subtract Sound
desc: How noise-cancelling headphones subtract sound, why low hums vanish but voices get through, where the energy goes, and what causes ear pressure.
---

::: strings
nav.back: ← Knowledge Graph
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.hz: {v} Hz
u.khz: {v} kHz
u.us: {v} µs
u.ms: {v} ms
u.db: {v} dB
u.dba: {v} dBA
u.deg: {v}°
u.pct: {v}%
u.times: {v}×
u.cm: {v} cm
:::

# How Does Noise Cancelling Work? Headphones That Subtract Sound {#hero}

::: strings
kicker: Technology · Machines at Home · An Interactive Essay
:::

How can playing one more sound<br>make things quieter? {.sub}

Noise-cancelling headphones listen to the noise with a microphone and have the speaker play the same shape upside down. When the noise squeezes the air, the speaker loosens it; at your ear the two add up to very little. **Whether this works depends almost entirely on one thing: does the upside-down sound arrive on time?** One swing of a low hum takes a hundredth of a second, so being slightly late hardly matters. One swing of a high sound takes a thousandth of a second or less, and the same small delay ruins the match. That is why the roar of a plane nearly disappears while you can still hear the person next to you. High sounds are mostly blocked by the ear cup or ear tip, not by the electronics. {.lead}

This essay was written by an AI. Every model is simplified: the numbers are computed by code on this page, any setting I chose myself is marked as such, and where published measurements exist I compare against them. The page makes no sound, so you can read all of it without headphones. It rates no products and gives no medical advice. You need two ideas: sound is a wave of squeezed and loosened air ([[sound-waves#step0|Sound Waves]]), and two waves that meet simply add ([[interference#step1|Interference, step 1]]). {.note}

## How can one sound cancel another? {#ch1}

::: strings
toc: How sound cancels sound
:::

Sound is a small swing of air pressure above and below its average. When two sounds arrive together, the swings add. If one goes up exactly as much as the other goes down, the total is zero. {.law}

Two people push a swing door from opposite sides, equally hard, and the door stays still. Nobody has vanished and both are working, but the net push on the door is zero.

Your eardrum is that door. It cannot tell how many sounds are in the air; it only feels whether the pressure right now is above or below normal. The roar of a plane makes the pressure at your ear rise a little and fall a little. If the speaker changes the pressure by the same amount the other way at every moment, the eardrum has no swing left to feel, and you hear quiet.

::: diagram dg-add keys=dg.add
cap: Figure 1: Top, the noise makes the pressure swing. Middle, the speaker's opposite swing. Bottom, the two added: very little is left. The opposite sound is drawn 10% too small on purpose, which is why the bottom line is not flat. (Schematic; all heights share one scale.)
aria: Diagram of three pressure curves: the noise, the upside-down copy, and the very small swing left after adding them
noise: Noise
anti: Opposite sound
sum: Added together
:::

Turning a wave upside down is called putting it in **antiphase**, and two waves weakening each other is **destructive interference**. In [[interference#step1|Interference]], some points on the water never move for the same reason: there, one wave always rises while the other falls.

So why not put a speaker in the room and silence all of it? Because the two waves start from different places, and at each point they arrive with different timing. Here one rises as the other falls; half a step away both rise together, and it is louder than before. Headphones have an advantage: they only have to look after a tiny pocket of air beside your ear, and that pocket moves with your head.

The idea is not new. Paul Lueg, a German, applied for a US patent in 1934 and received it in 1936, under the title "Process of Silencing Sound Oscillations". The hard part was never the idea. It was making the opposite sound both accurate and on time, and the next chapters are about that.

Real noise is not one tidy sine wave. But any sound can be split into many sine waves added together ([[fourier#step2|The Fourier Transform, step 2]]), so if we know how well each frequency cancels, we know what happens to the whole sound. This essay does that throughout. {.take}

## How exact must the opposite sound be? {#ch2}

::: strings
toc: How exact it must be
:::

To cut the swing of the noise to a tenth, the opposite sound must be within 10% of the right size and within about one sixtieth of a cycle of the right time. {.law}

Two people pushing a door need more than equal strength. They must also push at the same moment. If one pushes late, the door swings one way and then the other.

First, two rulers.

**One for how much quieter it gets: the decibel (dB).** Cutting the pressure swing to a tenth is 20 dB quieter; to about a third, 10 dB; to a half, about 6 dB. As a formula: decibels removed = −20 × log₁₀(fraction left).

**One for how late: the degree.** One full swing counts as 360°. Half a swing late is 180°; one sixtieth of a swing late is 6°. Degrees are useful because, at any frequency, the same number of degrees gives the same cancellation. This angle is called the **phase difference**.

Now for what is left. Call the size of the noise 1, the size of the opposite sound g, and its lateness the angle φ. Think of each wave as an arrow turning at the same speed ([[fourier#step3|a sine wave is a circle's shadow]]). The opposite sound should point exactly the other way, but it is off by φ. Put the arrows end to end, and the gap that remains is the swing you still hear. The law of cosines gives its length:

**fraction left r = √(1 + g² − 2g·cos φ)** {.eq #eq}

When the size is exactly right (g = 1), this simplifies to r = 2·sin(φ/2). Put numbers in:

- for 10 dB quieter, be at most {=ch2.p10}° late; {#l1}
- for 20 dB, at most {=ch2.p20}°; {#l2}
- for 30 dB, at most {=ch2.p30}°. {#l3}

When the timing is exactly right (φ = 0), what is left is 1 − g. A size error of 10% allows 20 dB at best; for 30 dB, the size must be within {=ch2.a30}%.

::: lab ch2-model
model.title: Slightly off: how much is left?
model.how: First drag only the size of the opposite sound. Then set it back to 100% and drag only how late it is. Watch for the moment the red line grows taller than the grey one.
ctl.g: Size of the opposite sound
ctl.p: How late it is
cv.aria: Three waves: grey is the noise, cyan is the opposite sound, red is what is left when they are added
cv.noise: Noise
cv.anti: Opposite sound
cv.sum: What is left
cv.x: time → two cycles
read.r: Swing left
read.db: Quieter by
read.at: At 100 Hz, that lateness is
read.at2: At 1,000 Hz, it is
say.good: {r} is left, so it is <em>{d}</em> quieter. With an error this small, the noise seems far away.
say.some: {r} is left, only <em>{d}</em> quieter. The error is not large, but much of the benefit is gone.
say.bad: {r} is left, <em>{d}</em> louder than before. The opposite sound is no longer helping; it is a second noise.
:::

Something worth remembering happens at 60°. The opposite sound is as strong as the noise, yet the result is exactly as loud as doing nothing. Later than that, it gets louder; at 180°, both rise and fall together and the swing doubles (+6 dB). **Cancelling is not "every little helps": past a certain error, it costs you.**

This chapter looks at one frequency with a fixed error. On a real head the error keeps changing, as you turn or as your glasses lift the cushion. {.take}

## Why does noise cancelling only work on low sounds? {#ch3}

::: strings
toc: Why only low sounds
:::

The same small delay is a tiny step in a slow, low sound and a large part of a turn in a fast, high one. Delay times frequency decides what can be cancelled. {.law}

Imagine dancing always a tenth of a second behind your partner. In a slow song nobody notices. In a fast one, each of your steps lands on their next.

The microphone has to hear, the chip has to compute and the cone has to push air, and each takes time. Suppose the opposite sound is always late by τ seconds and nothing makes up for it. A sound of frequency f swings f times a second, so in τ seconds it goes through f × τ swings. Multiply by 360° to get the phase difference:

**φ = 360° × f × τ** {.eq #eq1}

Put that into the last chapter's formula, with the size exactly right:

**fraction left r = 2 × sin(180° × f × τ)** {.eq #eq2}

Take τ = 100 microseconds, one ten-thousandth of a second, and try two sounds. A 100 Hz rumble: 100 × 0.0001 = 0.01 of a swing, or {=ch3.p100}°. What is left is 2 × sin 1.8° = {=ch3.r100}, which is {=ch3.d100} dB quieter. A 1,000 Hz sound: 0.1 of a swing, or {=ch3.p1000}°. What is left is 2 × sin 18° = {=ch3.r1000}, only {=ch3.d1000} dB quieter. Same headphones, same delay; the only difference is the frequency.

You can also ask it backwards. With 100 microseconds of delay, how high can you go and still remove 20 dB? Set 360° × f × τ = {=ch2.p20}° and you get f = {=ch3.f20} Hz. For 10 dB, the limit is {=ch3.f10} Hz. At {=ch3.be} Hz the phase difference is exactly 60° and you gain nothing. Above that, the opposite sound only adds noise.

Or think in lengths. Sound travels 343 metres a second, so 100 microseconds is {=ch3.mm} cm. The wavelength at 100 Hz is {=ch3.w100} metres, and that distance is nothing. At 1,000 Hz the wavelength is only {=ch3.w1000} cm, and the same distance is already a tenth of it.

::: lab ch3-model
model.title: A few microseconds late: how high can it reach?
model.how: The dots are laboratory measurements: how much the electronic part of three over-ear headphones removed in each band. Drag the delay and size until the gold line passes through as many dots as you can, then try another pair.
ctl.dev: Choose a measured pair
ctl.a: Pair A
ctl.b: Pair B
ctl.c: Pair C
ctl.tau: Late in total by
ctl.g: Size of the opposite sound
cv.aria: Frequency across, decibels removed by active cancelling up. Dots are measurements; the gold curve is a model with only two numbers, delay and size
cv.x: Frequency (Hz)
cv.y: Removed by electronics (dB)
cv.zero: no gain, no loss
cv.model: model
cv.data: measured
read.f20: Highest frequency still cut by 10 dB
read.be: No gain, no loss at
read.fit: Average miss
say.close: The average miss is only <em>{m}</em>. Two numbers capture the overall shape: level on the left, falling as the frequency rises.
say.limit: The average miss is <em>{m}</em>, close to the best these two numbers can do. Delay alone cannot explain the shape of the dots; the rest probably comes from filters, resonances and the designer's choices.
say.off: The average miss is <em>{m}</em>. Try the delay, which sets where the curve starts to fall. The size sets how high the left side can go.
:::

The dots come from measurements published in 2024 by researchers at Wrocław University of Science and Technology in Poland and a partner company, using an artificial head in a reverberation room (sources at the end). Their tables list only the bands where the active part removed more than 3 dB. For pair A, a model with {=ch3.tauA} microseconds and {=ch3.gA}% misses the 14 bands by only {=ch3.mA} dB on average. **That does not mean the real delay of that pair is {=ch3.tauA} microseconds.** The model has two numbers; real headphones also have filters, resonances in the cup and a designer's choices.

Pairs B and C refuse to fit. Their best settings still miss by {=ch3.mB} and {=ch3.mC} dB on average, not much better than drawing a flat line. Their dots form a hill, with less removed in the very lowest bands, and this model cannot draw that. Pair B also drops from 17 dB at 500 Hz to 8 dB at 630 Hz, faster than delay alone would make it. **Delay only sets a ceiling;** how much is removed below it is up to the design. What the three share is the point: **each does best below 200 Hz and fades from there, and above 1,000 Hz the active part of none of them still removes 3 dB.**

This formula covers only the case where the machine plays back what it hears, upside down and late, with no attempt to catch up. If a sound is regular, the machine can guess the next moment, and being late matters less. That is Chapter 7. {.take}

## Where does the energy go? {#ch4}

::: strings
toc: Where the energy goes
:::

The sound is not eaten, and it is not stored in the speaker. The cone gives way by a tiny amount at the right moment, so the pressure outside never manages to squeeze the air inside. That energy never came in. {.law}

Someone pushes on the wall of a tent. If you, inside, move back with the cloth, the air in the tent is not squeezed. You have not stored their effort. You just did not resist it.

There is little air in an ear cup, and it is only a few centimetres across, far smaller than the wavelength of a low sound. So the pressure rises and falls almost together everywhere inside, and we can treat it as one lump of air being squeezed and released. Noise coming through gaps and through the shell acts like a little extra air pushed in, and the pressure rises. If the cone moves back at that moment and frees the same volume, the pressure returns to normal.

::: diagram dg-energy keys=dg.energy
cap: Figure 2: Left, the cone stays still, and the bit of air forced in raises the pressure. Right, the cone moves back at the same time and frees the same volume, so the pressure stays the same. (Schematic; the movement is exaggerated many thousands of times.)
aria: Diagram: on the left the air in the cup is crowded and labelled pressure up; on the right the cone has moved back and the label says pressure unchanged
off: Cancelling off
on: Cancelling on
in: noise in
up: pressure rises
same: pressure unchanged
back: cone moves back
:::

How far must it move? Say the cup holds 100 cubic centimetres of air and the noise is 94 dB, a pressure swing of about 1 pascal. Air's stiffness to quick squeezing is about 1.4 times atmospheric pressure, or 142,000 pascals. So the air is squeezed by 1 part in 142,000, which comes to {=ch4.dv} cubic millimetres. A cone 4 cm across has to move {=ch4.move} micrometres, about a hundredth of the width of a hair. (The volume and diameter are round numbers I chose.)

Now the books. Squeezed air holds energy like a spring. With cancelling on, the air is hardly squeezed, so hardly any of that energy is stored. The work the cone does on the air is the pressure swing times the volume it moves, and the pressure swing is close to zero, so it does almost no work on the air. The same goes for the noise outside: it is pushing on air that hardly pushes back, so it can do hardly any work either. In acoustics this is called changing the **acoustic load**: the second source changes how hard the air pushes back, so the first cannot deliver its energy. Nothing is eaten. Energy conservation is safe. The headphones do use battery power, but it goes mainly into the chip and into heating the coil. It is not spent "paying off" the energy of the sound.

In open space it depends on how close the two sources are. Closer than a quarter of a wavelength (about {=ch4.w4} cm at 100 Hz), they change each other's load too, and the opposite sound can truly reduce the total sound the pair sends out. Far apart, that effect is weak, and quiet here means louder there: in an [[interference#step2|interference pattern]], strong and still places always come together, and the energy has only moved. The dividing line comes from a 1991 analysis at the University of Southampton (see the end).

How close must the ear be? A rough estimate: if the opposite sound comes from the other side, each step your ear takes changes the path difference by two steps. To keep 10 dB, you may be {=ch4.q100} cm off at 100 Hz, but less than 1 cm at 1,000 Hz. That is the harshest case, two waves meeting head-on. When sound comes from all sides, acoustic theory gives a quiet spot about a tenth of a wavelength across: about {=ch4.z100} cm at 100 Hz and {=ch4.z1000} cm at 1,000 Hz. That is another reason the trick lives in headphones and not in living rooms.

At high frequencies the wavelength is about the size of the cup, and "the same pressure everywhere inside" stops being true. This chapter's spring picture is for low sounds only. {.take}

## How do the headphones know the noise is coming? {#ch5}

::: strings
toc: Hear first, then cancel
:::

Put a microphone on the outside, and the sound reaches it before it crosses the ear cup to your ear. That short trip is all the time the machine gets. {.law}

A toll road has a camera a few hundred metres before the barrier, so the barrier knows what to do before the car arrives. The further away the camera, the easier it is. Mounted on the barrier itself, it is too late.

This method is called **feedforward**. The outside microphone hears the sound, the chip works out what it will be like at the ear, and the speaker plays the opposite. It has to win a race.

::: diagram dg-race keys=dg.race
cap: Figure 3: One sound, two routes. Top: through the shell to the ear. Bottom: microphone, conversion to numbers, computing, conversion back to a voltage, and the cone pushing air. The bottom route must not be the slower one. (Schematic; lengths not to scale.)
aria: Diagram: the upper route is sound crossing the ear cup to the ear; the lower route passes through microphone, converter, computing, converter and speaker; both meet at the ear
air: sound crosses the ear cup
mic: microphone
adc: to digital
calc: compute
dac: to analog
cone: cone
ear: ear
must: both must arrive together
:::

How tight is the race? Count only the trip through air. If the microphone is 2 cm from the ear, sound needs {=ch5.t2} microseconds; at 5 cm, {=ch5.t5}. The shell slows the sound a little more, which helps. A digital circuit, though, must first measure the voltage ([[sampling#step1|sampling]]), then compute, then play the result. If it measures 16,000 times a second, the gap between two measurements alone is {=ch5.ts} microseconds. So headphone chips often measure much faster: the audio chip used in one headphone study runs at 192,000 times a second.

Worse, **whether there is enough time depends on where the sound comes from.** Limin Zhang and Xiaojun Qiu at Nanjing University ran a clean experiment, with the microphone on the outside of the ear cup, the ear position about 5 cm away inside, and a circuit measuring 16,000 times a second. Call the {=ch5.ts} microseconds between two measurements one tick.

- Sound from the microphone's side took about 7 ticks to reach the ear (5 cm of air accounts for only a little over two; the rest is lag added by the shell and other parts), while the machine needed about 6 to play the opposite sound: in time. It removed up to about 20 dB and worked below about 1,500 Hz. {#l1}
- Turn the source by 90° and the sound reaches the microphone and the ear almost together, leaving about 5 ticks: one tick late. It removed at most about 12 dB, and worked only below about 1,000 Hz. {#l2}

Same headphones, same circuit; only the direction changed.

Slow computing is not the only source of delay. A filter itself makes sound late, by different amounts at different frequencies ([[frequency-response#step4|Frequency Response, step 4]]). The speaker cone is like a weight on a spring: push it, and it always moves a little late ([[resonance#step4|Resonance]]). All of this must be included before the opposite sound fits.

Feedforward also has a blind spot. The outside microphone does not know how things turned out at the ear. If the cup sits crooked or leaks, it carries on as before. To correct that, something must listen inside. {.take}

## Why do some headphones squeal? The microphone at your ear {#ch6}

::: strings
toc: Feedback, howling, waterbed
:::

Put a second microphone beside the ear, push against whatever it still hears, and what is left shrinks. The harder you push, the quieter it gets. But at some frequency the correction always comes back half a cycle late, and there it makes things worse. {.law}

The shower is too cold, so you turn towards hot. The pipe is long and the warmth takes seconds to arrive; by then you have turned too far, so you turn back. The more impatient the hand, the wilder the swings.

The inner microphone hears what is left after cancelling. The machine multiplies that by K and plays it back upside down. This is **feedback**, the same idea as "push in proportion to the error" in [[pid-control#step1|Feedback Control]]. With no delay, the fraction left is 1/(1 + K): with K = 20, 1/21 is left, about 26 dB quieter.

Delay changes that. The higher the frequency, the later the correction is by the time it has gone round. At half a cycle late (180°), the opposite sound has become the same sound, and every lap adds more. If the multiplier at that frequency is still above 1, the sound grows by itself into a shriek. That is **howling**, the same thing a microphone does in front of its own loudspeaker.

::: diagram dg-two keys=dg.two
cap: Figure 4: Two microphones. The outer one hears first and buys time; the inner one hears the result and corrects errors. Many headphones use both, called a hybrid design. (Schematic, not to scale.)
aria: Diagram: a section through an ear cup, with one microphone on the outside, another inside near the ear, and a speaker between them; arrows mark feedforward and feedback
out: outer mic: hears first
in: inner mic: the result
spk: speaker
ear: ear
ff: feedforward: time
fb: feedback: errors
pad: cushion
:::

The remedy is to let the multiplier fall as the frequency rises, so that it is below 1 before the sound is half a cycle late. The price is that feedback can only look after low sounds.

::: lab ch6-model
model.title: Push harder: quieter, and closer to a squeal
model.how: Slowly raise how hard it pushes, and watch the left side sink while the right side swells. Then lengthen the trip round the loop and see how little push it takes to howl. The small plot below shows the pressure at the ear after one knock.
ctl.k: How hard it pushes (low-frequency gain)
ctl.tau: One trip round the loop
cv.aria: Upper plot: frequency across; below the zero line it is quieter, above it is louder. Lower plot: pressure over time after one knock
cv.x: Frequency (Hz, even scale)
cv.y: Louder than without cancelling (dB)
cv.less: quieter
cv.more: louder
cv.t: After one knock (20 ms)
read.low: Quieter at 100 Hz by
read.peak: Loudest spot is up by
read.fp: At frequency
read.lim: Howls at
say.ok: Low sounds are <em>{low}</em> quieter; the price is {peak} more near {fp}. There is {m} to spare before it howls.
say.edge: Only {m} to spare. One knock rings for a long time, and sound near {fp} is up by <em>{peak}</em>. Shift the cup and it may squeal.
say.howl: <em>It howls.</em> With a delay this long, the gain can be at most {lim}. Now one knock grows and grows.
:::

With the starting settings, 100 Hz is {=ch6.low} dB quieter. That is less than the 26 dB worked out above, because the multiplier starts to fall at 50 Hz, a point I chose, and at 100 Hz only about 9 of the 20 is left. Meanwhile, near {=ch6.fp} kHz the sound is {=ch6.peak} dB louder. This is not poor tuning. If the loop and every part in it are stable, and there is any delay, it cannot be avoided: count every frequency from zero upwards without end, with loudness on a logarithmic scale, and **the area that sinks equals the area that rises.** (The plot stops at 6,000 Hz, so the two areas in it need not look equal.) Press down one side of a waterbed and the other side comes up, so engineers call it the **waterbed effect**. An ideal loop with no delay and a gently falling gain could escape it; real headphones have no such luck. Feedforward does not go round a loop, so this rule does not bind it. A good design makes the rise wide and low, and puts it where the ear cup already blocks sound or where people do not mind it. It may also be one reason, along with the microphones' own noise, why some headphones add a faint hiss when cancelling is switched on.

The cost of delay is just as clear. If a trip round the loop takes 100 microseconds, this model can push at most {=ch6.lim1} times; at 200 microseconds, only {=ch6.lim2}.

Real headphones must also leave room for surprises. Researchers at RWTH Aachen University put the same type of over-ear headphones on 35 people and measured the path from speaker to inner microphone. People differed by 3 to 5 dB between 300 and 1,000 Hz, and by more than 10 dB lower down. Head shape, ear shape and a loose or tight fit all count. Leave too much room and the cancelling is weak; leave too little and it howls on someone else's head.

The model uses the simplest possible low-pass filter plus a pure delay, with values I chose. A real loop also has resonances in the speaker and ear cavity and needs more elaborate filters. (For why feedback starts to swing, see also [[inverted-pendulum#step3|Feedback & Control, step 3]].) Some halls use microphones and loudspeakers to make sound last longer, and they have to avoid the same howl; see [[why-concert-halls-sound-good#ch9|Why Do Concert Halls Sound Good?, chapter 9]]. {.take}

## Why is a steady hum easy and a sudden noise hard? {#ch7}

::: strings
toc: Steady is easy, sudden is hard
:::

A regular sound can be guessed. After a few swings you know what the next one looks like, and being a little late no longer matters. A sound with no pattern cannot be guessed, and late is simply late. {.law}

When you clap along to music, you do not wait to hear the drum. You know where the next beat falls. If someone taps the table at random, you are always behind.

The machine's guess is a row of weights. It multiplies each of the last dozen or so readings by its own weight and adds them up as its prediction for the next moment. (This sliding multiply-and-add is [[convolution#step2|convolution]].) All weights start at zero. After each sound, the inner microphone reports what is left, and the machine nudges every weight slightly in the direction that would have left less. At 16,000 nudges a second, the weights grow into the shape of the ear cup by themselves. More exactly, they become its [[lti-systems#step2|impulse response]]: how it answers one very short knock. This is **adaptive filtering**. The rule is called **LMS**, for least mean squares, and it is [[gradient-descent#step4|gradient descent]], one small step downhill at a time.

::: lab ch7-model
model.title: Let the filter teach itself
model.how: Choose Rumble and drag how many ticks late from 0 to 4. Then try Hum and Hiss and compare the same one-tick delay. The bars below are the weights it learned; the circles are the true shape of the ear cup.
ctl.kind: Choose a sound
ctl.hum: Hum (regular)
ctl.rumble: Rumble (low, irregular)
ctl.hiss: Hiss (fully random)
ctl.late: Ticks late
ctl.mu: Size of each nudge
cv.aria: Upper plot: decibels removed over two seconds. Lower plot: the sixteen weights the filter has learned
cv.x: Time (s)
cv.y: Quieter by (dB)
cv.w: learned weights
cv.true: true ear cup
read.final: Settles at
read.late: Late by
read.sum: Weights add up to
say.zero: In time. The weights have grown into the shape of the ear cup, and any sound can be cancelled: <em>{d}</em>.
say.zerohum: In time, and <em>{d}</em> quieter. The hum holds only three frequencies, so many sets of weights work, and these need not look like the ear cup.
say.good: {l} late and still <em>{d}</em> quieter. Each moment of this sound resembles the last, so it can be guessed.
say.part: {l} late, <em>{d}</em> quieter. It guesses the slow part and misses whatever is new.
say.none: {l} late, and only <em>{d}</em>. Every moment is new, so there is nothing to guess from.
:::

One tick is {=ch5.ts} microseconds. Just one tick late, the hum still drops by {=ch7.hum1} dB and the rumble by {=ch7.rum1} dB, but the hiss by only {=ch7.his1} dB. Four ticks late, the hum still loses {=ch7.hum4} dB and the rumble only {=ch7.rum4} dB.

So "low" and "steady" are two separate advantages. Low gives the machine more time. Steady lets it predict. Planes, air conditioners and trains offer both.

A sudden noise, such as a door slam, a clap or a dropped plate, offers neither. Its start is new, so it cannot be guessed, and it is full of high frequencies that a small delay spoils. Learning takes time as well. In the measurements from Chapter 3, the three pairs needed about {=ch7.s0} to {=ch7.s1} milliseconds, depending on the band, from the start of the sound until cancelling settled, and the start of a clap is long over by then. To be fair, if feedforward is in time and its weights are already tuned, even a sudden **low** sound can be partly cancelled. The trouble is the high part, and whatever arrives too soon.

This filter learns only the path through the ear cup, the three sounds are synthetic, and the machine's own noise is set at about −50 dB. A real one must also account for the path from speaker to ear; the common version is called FxLMS. With nudges that are too large it runs out of control, as gradient descent does. For how people move before the beat arrives, see [[why-rhythm-moves-us#ch7|Rhythm, Time Signatures and Syncopation, chapter 7]]. {.take}

## Why can I still hear voices with noise cancelling on? {#ch8}

::: strings
toc: Why voices get through
:::

These headphones are two things stacked together: electronics for low sounds, and a wall, the ear cup or ear tip, for high ones. Voices sit across the border between them. And once the rumble that covered them is gone, they stand out more. {.law}

Late at night your neighbours' washing machine stops, and suddenly you can follow their argument. They did not get louder. The thing that covered them went away.

The wall is called **passive isolation**. Soft, dense cushions and tips stop fast swings but not slow ones: a low sound can move the whole ear cup, and it slips through very small gaps. The electronic part is **active noise cancelling**, and it is the other way round.

::: diagram dg-share keys=dg.share
cap: Figure 5: Who covers what. Low sounds on the left go to the electronics, high sounds on the right to the wall. The middle, from a few hundred to one or two thousand hertz, is the border, where neither is at its best. Much of speech falls there. (Schematic, not to scale.)
aria: Diagram: low to high sounds from left to right; the active block thins out to the right, the passive block thins out to the left, and a bracket in the middle marks speech
act: active (electronics)
pas: passive (cup, tip)
low: low
high: high
voice: much of speech is here
:::

Published measurements show the same split. In the 2024 study from Chapter 3, the active part dominated up to 500 Hz and the passive part above that. Australia's National Acoustic Laboratories measured one pair of in-ear buds: with cancelling off, they blocked about 30 dB above 3,000 Hz and hardly any low sound; with it on, the total reduction at 250 Hz was about 35 dB.

::: lab ch8-model
model.title: Stack the two parts
model.how: Choose Cabin and switch cancelling on and off, then do the same with Talking. Finally change the seal to Leaky and see which end collapses first. The shell, spectra and leak are illustrative values and stand for no product.
ctl.sound: The sound outside
ctl.cabin: Cabin rumble
ctl.voice: Talking
ctl.hiss: Thin hiss
ctl.fit: The fit
ctl.good: Good seal
ctl.loose: Leaky
ctl.anc: Cancelling
ctl.on: On
ctl.off: Off
cv.aria: Bars for eight bands: gold is what remains at the ear, cyan is what the active part removed, violet is what the passive part removed; the top of each bar is the sound outside
cv.y: Level in each band (dB)
cv.x: Frequency (Hz)
cv.pas: blocked
cv.act: cancelled
cv.ear: at the ear
read.before: Outside
read.after: At the ear
read.drop: Total reduction
read.voice: Voice above rumble
say.on: Down from {b} to <em>{a}</em>. The active part contributed {x} of that.
say.off: The shell alone: from {b} down to <em>{a}</em>. Switch cancelling on and compare.
:::

With these settings, switching cancelling on takes another {=ch8.cab} dB off the cabin but only {=ch8.voi} dB off the talking. So the voice rises by {=ch8.rise} dB relative to the rumble. That is why you may follow the conversation in the next seat better with cancelling on: the voice got quieter too, but what covered it got quieter by more. Our ears are also especially sensitive from a few hundred to a few thousand hertz, and the brain goes looking for speech.

To make voices quieter as well, you need the wall: a good seal, the right size of ear tip, or some sound of your own to cover them. A leak brings back both the bass and the voices, because it weakens the active and the passive part together.

The shell values, the sound spectra and the effect of a leak are my own illustration, chosen to show the shape, and stand for no product. The active part uses Chapter 3's formula, 100 microseconds late, with a size of 90%, or 65% when leaky. The model also assumes that the designer switches the active part off wherever it would do harm. dBA is an overall level weighted by how sensitive the ear is at each frequency. Absorbing material makes a room less loud but won't stop the neighbours; see [[why-concert-halls-sound-good#ch8|Why Do Concert Halls Sound Good?, chapter 8]]. {.take}

## How does transparency mode work? {#ch9}

::: strings
toc: Transparency and call noise
:::

Transparency mode uses the same microphones and speaker; the biggest difference is one sign. Cancelling plays the outside sound upside down; transparency plays it the right way up, to replace what the ear cup blocked. {.law}

In a thick glove you cannot tell whether a cup is hot. Put a thermometer on the outside and its reading on the inside, and the glove becomes "transparent".

An ear cup mostly blocks high sounds; plenty of the low ones leak in anyway. So transparency mode does not replay the whole sound. It adds only what is missing, and done well, it sounds as if you were wearing nothing. In the same Australian measurements, at moderate levels (75 dBA and below), the spectrum at the ear in transparency mode was very close to the bare ear. At 85 dBA and above, that pair turned the sound down automatically, and more so the louder it was.

::: diagram dg-modes keys=dg.modes
cap: Figure 6: One set of parts, three uses. Off: only what leaks in. Cancelling: the leak minus a copy. Transparency: the leak plus what is missing. (Schematic.)
aria: Diagram with three rows for off, cancelling and transparency; each shows the sound that leaks in, the sound the speaker plays, and what the ear hears
leak: leaks in
spk: speaker
hear: you hear
off: Off
anc: Cancel
thr: Transp.
none: silent
minus: upside down
plus: right way up
:::

The hard part is again timing. The added sound arrives slightly after the leaked one. Stacked together, they strengthen at some frequencies and cancel at others, and people sound as if they were talking into a bucket. The first frequency to be hollowed out is the one where the delay is exactly half a cycle: f = 1 ÷ (2τ). At 1 millisecond, the dip is at {=ch9.n1} Hz, in the middle of speech. At 100 microseconds, it moves up to {=ch9.n2} Hz.

How deep the dip is depends on how much leaks in. If the leak is half as large as the added sound (−6 dB), the loudest and quietest frequencies differ by {=ch9.r6} dB. If it is a tenth (−20 dB), they differ by only {=ch9.r20} dB, which is hardly audible. So transparency mode, too, likes a good seal: the less leaks in, the more natural it sounds.

**Noise reduction on calls is something else.** Its purpose is not to give you quiet but to let the other person hear you. It cannot cancel sound in their room. All it can do is separate your voice from the noise before sending it: several microphones compare arrival times to pick out the direction of your mouth, then software decides which parts sound like speech, keeps those and turns down the rest. It works on data and not on sound in the air, so it has far more time: a 2022 paper cites a requirement of under 200 milliseconds from your mouth to the other person's ear. The software can also judge wrongly, and then it leaves some noise behind or turns your voice down a little too.

Makers rarely publish how real products mix these signals. This chapter covers the principle only, and the numbers for the dips come from the same formula for adding two waves. {.take}

## Why does noise cancelling cause ear pressure, and does it protect your hearing? {#ch10}

::: strings
toc: Ear pressure and hearing safety
:::

Some people's ears feel stuffed as soon as cancelling is switched on. I found no evidence that the air pressure really changes, and the cause is not settled. What is clear: ordinary noise-cancelling headphones are not hearing protectors, but they can save you from turning the music up. {.law}

**Why do some people feel pressure?** It feels much like a descending plane, but the mechanism cannot be the same. On a plane, the average pressure on the two sides of the eardrum really differs. Cancelling deals with fast swings, tens to hundreds a second, which average out to zero. In 2019 the audio reviewer Brent Butterworth built a rig sensitive enough to register a finger tapping the ear cup, and saw no pressure difference when cancelling was switched on or off. That is one person's informal test. He quotes an audio engineer's explanation: cancelling upsets the balance of sound you are used to, and the stuffed feeling comes from that, not from pressure. It remains a guess. In 2025 two researchers at a headphone maker presented a conference paper on this discomfort. Its abstract says that a significant number of people have it and that little has been published about it; I could not read the full paper.

If it bothers you, turn the cancelling down, switch to transparency, or take the headphones off for a while. People differ. If fullness, pain, ringing or poorer hearing continues after you take them off, see a doctor and do not rely on a web page.

**How loud is safe?** The World Health Organization says you can safely listen at 80 dB for up to 40 hours a week, but at 90 dB for only four. One rule lies behind both numbers: every 3 dB doubles the energy, so the time halves. For 10 dB more, 40 ÷ 2^(10/3) = {=ch10.h90} hours. The WHO also advises keeping the volume below 60% of maximum, and notes that well-fitted noise-cancelling headphones can reduce the need to raise it. For workplaces, the US National Institute for Occupational Safety and Health (NIOSH) recommends a limit of 85 dBA averaged over eight hours, and again halves the time for each extra 3 dBA.

This is the real benefit for your hearing. On a subway, many people turn the music up to cover the roar. With less roar, it does not need to be so loud.

**Can they serve as hearing protection?** No, unless they are rated for it. NIOSH is direct: headphones or earbuds with active noise cancellation should not be considered hearing protection unless they are labelled with a noise reduction rating (NRR). A 2023 letter from the US workplace safety agency, OSHA, also says that most consumer noise-cancelling headphones are not effective for controlling noise exposure at work. The earlier chapters explain why: saws, gunshots and hammering are full of high frequencies and sudden peaks, exactly what the active part handles worst. The quiet can also mislead you, because losing the rumble does not mean losing the harmful high part. On a building site, at a shooting range or beside machinery, use protectors with a stated rating.

**What about walking near traffic?** Cancelling removes the low sound of distant engines and tyres, one of the clues that a car is coming. Researchers at the University of Maryland collected 116 reports, published from 2004 to 2011, of pedestrians wearing headphones who were hit and injured or killed in the United States. Trains were involved in 55%, and 29% mentioned a warning sounded beforehand. It is a set of case reports: it cannot show that headphones were the cause, and those headphones did not necessarily have cancelling. But the advice is plain. When crossing a road or railway, or cycling, switch to transparency or take one side off, and use your eyes.

This chapter passes on general guidance from public bodies and is not medical advice for you. How much sound your ears really receive depends on the headphones, the volume and the fit, and a web page cannot measure it. {.take}

## What comes next, and how do you read a noise-cancelling graph? {#ch11}

::: strings
toc: What is next; reading a graph
:::

There are only three ways to cancel higher sounds: hear them earlier, compute faster, or guess better. {.law}

**Hear earlier.** Sound covers 343 metres a second, while radio takes almost no time. In 2018 a prototype from the University of Illinois put a microphone on a wall nearer the noise and sent the sound ahead to the ear by radio, gaining a few milliseconds. The authors report cancelling up to 4,000 Hz. It was a laboratory demonstration: someone has to place the microphone near the noise first, and it has not become an everyday product. {#early}

**Fit each wearer.** As Chapter 6 said, the loop changes from person to person, so designers leave room for the worst case. The Aachen researchers drew that safety line with a model that follows the measured differences more closely, and gained several more decibels without howling. Such improvements are not spectacular, but they are real. {#adapt}

**Choose what to remove.** The next wish is to take away only what you do not want: keep the voice calling your name, remove the lawnmower. Software then has to understand what a sound is, and the difficulty is time again. Understanding needs to listen for a while, and cancelling cannot wait. So the more realistic division of labour today is to cancel the low sounds as before and add back the sounds you want, as transparency mode does. {#pick}

Finally, something to take with you. "Up to XX dB of noise cancelling" is a maker's claim, usually the highest single point on the curve. Five questions are enough:

{.qs}
- **At which frequency?** On a plane, an average of 20 dB from 100 to 500 Hz is worth more than 40 dB at one point. {#q1}
- **Is it the active part or the total?** The total includes the shell's share, which you get with cancelling off. {#q2}
- **How much is left near 1,000 Hz?** That is where the dip tends to be, and it decides how much of a voice remains. {#q3}
- **Does it rise above the zero line anywhere?** There, things get slightly louder: the waterbed may be swelling, or the opposite sound may be arriving late. {#q4}
- **Whose head was it measured on?** With a small leak, the low end collapses first. {#q5}

Back to the first question: how can playing one more sound make things quieter? Because the eardrum feels only the sum, and the sum can be zero. How close to zero is a matter of time: delay multiplied by frequency, the smaller the better. Low sounds give the machine time, steady sounds let it predict, and the rest is left to a soft wall. {#sum .sum}

The frontier results are the authors' own reports, and I have not verified them independently. "The more realistic division of labour" is my judgement. {.take}

::: footer
**Measurements**: Zatorska, Łuczyński and Bartnik, <a href="https://www.mdpi.com/2624-599X/6/4/60" rel="noopener">*Acoustics* 6(4), 2024</a> (the dots in Chapter 3, from Tables 1–3; the settling times in Chapter 7; data used under <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a> and redrawn). Chong-White, Mejia and Edwards, <a href="https://hearingreview.com/inside-hearing/research/evaluating-apple-airpods-pro-2-for-hearing-protection-and-listening" rel="noopener">*The Hearing Review*, 2023</a> (the in-ear buds in Chapters 8 and 9). Zhang and Qiu, <a href="https://opus.lib.uts.edu.au/handle/10453/118176" rel="noopener">causality study of a feedforward headset</a> (Chapter 5; its formula also checks the Chapter 7 model). Hilgemann, Chatzimoustafa and Jax, <a href="https://arxiv.org/abs/2509.15864" rel="noopener">*J. Audio Eng. Soc.* 72(12), 2024</a> (Chapters 5, 6 and 11). Shen et al., <a href="https://courses.grainger.illinois.edu/CS598WSI/sp2021/Papers%5CMUTE_SIGCOMM18.pdf" rel="noopener">MUTE, SIGCOMM 2018</a> (Chapter 11). Chatterjee et al., <a href="https://arxiv.org/abs/2206.13611" rel="noopener">ClearBuds, 2022</a> (call noise in Chapter 9).

**Theory**: Elliott, Joseph, Nelson and Johnson, <a href="https://doi.org/10.1121/1.402054" rel="noopener">*J. Acoust. Soc. Am.* 90, 1991</a> (energy in Chapter 4; abstract read). Elliott, Joseph, Bullmore and Nelson, <a href="https://doi.org/10.1016/0022-460X(88)90343-4" rel="noopener">*J. Sound Vib.* 120, 1988</a> (size of the quiet spot in Chapter 4, as cited by later papers). Emami-Naeini and de Roover, <a href="https://arxiv.org/abs/1902.11302" rel="noopener">The Waterbed Effect Revisited, 2019</a>, and for loops with delay Freudenberg and Looze, <a href="https://doi.org/10.1109/TAC.1987.1104547" rel="noopener">*IEEE Trans. Autom. Control* 32, 1987</a> (Chapter 6). Kuo and Morgan, <a href="https://doi.org/10.1109/5.763310" rel="noopener">*Proc. IEEE* 87, 1999</a> (Chapter 7; a tutorial on active noise control and FxLMS).

**Safety and history**: <a href="https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening" rel="noopener">WHO on safe listening</a>; NIOSH on <a href="https://www.cdc.gov/niosh/noise/about/noise.html" rel="noopener">noise limits</a> and <a href="https://www.cdc.gov/niosh/noise/prevent/ppe.html" rel="noopener">hearing protection</a>; <a href="https://www.osha.gov/laws-regs/standardinterpretations/2023-03-06" rel="noopener">OSHA letter of 6 March 2023</a>; Lichenstein et al., <a href="https://doi.org/10.1136/injuryprev-2011-040161" rel="noopener">headphones and pedestrians, *Injury Prevention* 18, 2012</a> (abstract read); <a href="https://soundstagesolo.com/index.php/features/178-eardrum-suck-the-mystery-solved" rel="noopener">Butterworth's 2019 ear-pressure test</a>; <a href="https://aes.org/publications/elibrary-page/?id=22946" rel="noopener">conference paper on sensitivity to noise cancellation (2025, abstract only)</a>; <a href="https://patents.google.com/patent/US2043416A/en" rel="noopener">Lueg's patent, US 2,043,416</a>.

**Models**: Chapters 2 and 3 use the exact sum of two sine waves. Chapter 6 is a feedback loop with a first-order low-pass filter and a pure delay. Chapter 7 is normalised LMS with 16,000 ticks a second and 16 weights. The shell and spectra in Chapter 8 are my own illustration. The speed of sound is taken as 343 m/s.
:::
