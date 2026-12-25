---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Sound-wave steps"
pageTitle: "Sound Waves"
tagline: "What reaches your ear is a pattern of squeezes and stretches in the air. How often, how far apart, how strong and what shape they are gives pitch, wavelength, loudness and timbre. This page draws the waves and plays no sound."
foot: "Sound Waves · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "What Is a Sound Wave? Frequency, Wavelength, Speed, Loudness"
category: "Physics & Circuits"
stage: "Junior High"
langLabel: "Language"
play: "Play"
pause: "Pause"
now: "now"
mAir: "Air (20 °C)"
mWater: "Water"
mSteel: "Steel"
stripTitle: "{name} · v = {v} m/s · λ = {lam} m"
harm: "Harmonic {n} ({f} Hz)"
quizA: "About {a} m"
quizB: "About {b} m"
quizC: "About {c} m"
correct: "Right. At 15 °C, v = {v} m/s, so in 0.6 s the sound covers {tot} m there and back; the wall is halfway, about {d} m."
wrong: "Think again: 0.6 s is the time for the sound to go out and come back, so the wall is only half of the total distance."
:::

## What is a sound wave, and does the air travel with it? {#step0 h2=s0t pre=1}

::: strings
nav0: "What travels"
:::

::: html step0-1
s0k: "What travels"
:::

A **sound wave** is a pattern of squeezed and stretched matter that spreads out from something vibrating. It is a **mechanical wave**: it needs a material such as air, water or steel, and cannot cross a vacuum. In air and water it is also a **longitudinal wave**: each bit of air moves back and forth along the direction the wave travels, without going along with it. (In solids, sound can be transverse too; see <a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/17-1-sound-waves" rel="noopener">OpenStax University Physics</a>.) {#s0a .explain}

When you speak, the air at your lips does not end up inside your friend’s ear. The pictures show why. Sound starts with something vibrating ([[sound-vibration#step0|Sound from vibration: what a ringing drumhead is doing]]). The vibrating object shoves the air next to it, so some places get squeezed — a **compression**, where the pressure is a little above normal — and others get stretched — a **rarefaction**, a little below. In the first picture each dot is a small parcel of air, and the red one is the parcel we keep our eye on. The second picture shows how far the pressure is above normal at each place (up = squeezed). The third is like a roll of film running downward: at every instant it marks where the red parcel and each compression are, older moments lower down. {#s0e .explain}

::: html step0-2
lg0Red: "Red dot: the parcel we follow"
lg0Comp: "Orange line: centre of a compression"
lg0Home: "Dashed line: the red parcel’s home position"
lg0Trace: "Red and orange lines in the film: where they have been"
fLabel0: "Source frequency f (vibrations per second)"
stepQ: "Advance 1/4 period"
clearTrace: "Clear the traces"
:::

What to watch: press Play and give it a few seconds, eyes on the third picture. The red parcel leaves a vertical line that wiggles in place; the compressions leave slanted lines that sit further right the higher (later) you look — the pattern keeps moving forward. Then drag the source frequency: the slanted lines crowd together and the red line wiggles faster, but the red parcel still never leaves home. The animation runs 400 times slower than reality and the motion of the air is enlarged millions of times; with reduced motion it does not play by itself, so use “Advance 1/4 period” to step through. {#s0hint .hint i18n=text}

::: strings
c0a: "A row of air (across: position in m)"
c0b: "Pressure above normal (up = squeezed)"
c0c: "Trace film: lower = earlier (down: real time)"
s0readout: "Recorded {t} ms of real time (1 ms = a thousandth of a second): every compression has moved {d} m to the right — the speed of sound, {v} m/s — while the red parcel stays near home, never more than {a} m away (that is the enlarged on-screen value). In reality, in a {f} Hz sound about as loud as normal conversation, a parcel of air moves back and forth by only about {nm} nanometres (a nanometre is a millionth of a millimetre)."
:::

## What is the frequency of a sound wave? {#step5 h2=s1t pre=1}

::: strings
nav5: "Frequency"
:::

::: html step5-1
s1k: "Frequency and period"
:::

Compressions pass a microphone one after another. The microphone only measures the pressure at its own spot. In the plot, across is time (in ms, milliseconds) and up is how far the pressure there is above normal (relative units, up = squeezed). The number of compressions passing per second is the **frequency f**, measured in hertz (Hz); the time between two neighbouring compressions is the **period T**, so T = 1 ÷ f. The higher the frequency, the higher the **pitch** we hear ([[sound-vibration#step2|Sound from vibration: faster vibration, higher pitch]]). {#s1e .explain}

::: html step5-2
c1a: "Pressure at the microphone (across: time in ms)"
lg1Now: "Recording at the current frequency"
lg1Prev: "The frequency where you last let go (for comparison)"
lg1T: "Orange bracket: time T between two compressions"
fLabel1: "Frequency f"
:::

What to watch: drag the frequency and the cyan curve bunches up while the orange bracket marking T shrinks. When you let go, the curve you just had stays behind as a grey dashed line for comparison. Try 440 Hz — the A an orchestra tunes to (A4 on a piano), with T about 2.27 ms. {#s1hint .hint i18n=text}

::: strings
s1readout: "f = {f} Hz → period T = 1 ÷ {f} Hz = {T} ms; the 20 ms shown hold {n} periods (20 ms × f). Nearest piano key: {note} ({nf} Hz)."
:::

## How long is a sound wave? Wavelength, speed and v = f·λ {#step1 h2=s2t pre=1}

::: strings
nav1: "Wavelength"
:::

::: html step1-1
s2k: "Wavelength and speed"
:::

Freeze time and look along the direction of travel: the distance between neighbouring compressions is the **wavelength λ** (in m). How far a compression advances each second is the **speed of sound v**. In one period T each compression moves up to where the one ahead of it used to be — exactly one wavelength — so v = λ ÷ T, that is, **v = f·λ**. The three strips below share one ruler (0–10 m) and one frequency, and show the pressure in three materials at the same instant (up = squeezed). The source sets the frequency, and it stays the same in another material; the material sets the speed — so it is the wavelength that changes. {#s2e .explain}

::: html step1-2
lg2Curve: "Pressure (up = squeezed)"
lg2Crest: "Orange dot: one compression we follow"
lg2Start: "Dashed line: where the orange dot started"
fLabel2: "Frequency f (shared by all three strips)"
runPeriod: "Run one period T"
:::

What to watch: press “Run one period T” and follow the orange dot in each strip. It leaves the dashed line and, one period later, stops where the next compression used to be — it has travelled exactly one wavelength, shortest in air and longest in steel. Then drag the frequency: compressions bunch up in all three strips, but the ratio of their wavelengths always equals the ratio of their speeds. {#s2hint .hint i18n=text}

Worked example: the note A at 440 Hz {#wch .sub tag=h3 i18n=text}

::: html step1-4
wc1: "Period: T = 1 ÷ 440 ≈ 0.00227 s = 2.27 ms."
wc2: "Wavelength in air: λ = v ÷ f = 343 ÷ 440 ≈ <b>0.78 m</b>."
wc3: "The same note in water keeps its 440 Hz, but the wavelength becomes 1480 ÷ 440 ≈ <b>3.4 m</b>."
:::

Wavelengths of sound at common frequencies {#wlh .sub tag=h3 i18n=text}

::: html step1-3
wl0a: "Frequency"
wl0b: "Air (343 m/s)"
wl0c: "Water (1480 m/s)"
wl0d: "Steel (5900 m/s)"
wl1a: "20 Hz"
wl1b: "17 m"
wl1c: "74 m"
wl1d: "295 m"
wl2a: "100 Hz"
wl2b: "3.4 m"
wl2c: "14.8 m"
wl2d: "59 m"
wl3a: "440 Hz"
wl3b: "0.78 m"
wl3c: "3.4 m"
wl3d: "13.4 m"
wl4a: "1000 Hz"
wl4b: "34 cm"
wl4c: "1.5 m"
wl4d: "5.9 m"
wl5a: "20,000 Hz"
wl5b: "1.7 cm"
wl5c: "7.4 cm"
wl5d: "29.5 cm"
:::

Air carries sound about 0.6 m/s faster for each extra 1 °C, so wavelengths grow slightly too. The 5900 m/s for steel is for longitudinal waves in a large block; in a thin rod it is about 5000 m/s. When the source itself moves, the wavelengths ahead of it and behind it differ: see the [[doppler-effect#step1|Doppler effect]]. {#wlp .explain}

::: strings
s2line: "{name} {lam} m"
s2readout: "f = {f} Hz, T = {T} ms. Wavelength λ = v ÷ f: {lines}. Periods run so far: {p}. The three orange dots have moved {da}, {dw} and {ds} m. {out}"
s2out: "In water and steel the wavelength is longer than the strip, so the orange dot runs off the edge."
s2outSteel: "In steel the wavelength is longer than the strip, so the orange dot runs off the edge."
s2range: "In air at 20 °C, 20 Hz has a wavelength of {l1} m, as tall as a five-storey building, and 20,000 Hz one of {l2} cm."
:::

Which frequencies can people hear? {#bdh .sub tag=h3 i18n=text}

Find out who hears what. The scale runs from 1 Hz to 1,000,000 Hz, and each step to the right is ten times higher. The bars show the notes of a piano and what three animals hear (<a class="xlink" href="https://www.lsu.edu/vetmed/deafness/hearingrange.php" rel="noopener">Louisiana State University’s table</a>). Drag the frequency: bars that contain it are cyan, the others grey. {#bde .explain}

::: html step5-4
c9: "Frequency scale with infrasound, audible sound, ultrasound and the hearing of some animals"
f9L: "Frequency"
q9p: "A dog whistle sounds at 30,000 Hz. Use the figure: who can hear it?"
q9a: "People and dogs"
q9b: "Dogs and bats, but not people"
q9c: "Nobody: it is ultrasound"
q9k: "Check"
:::

::: strings
q9ok: "Right. 30,000 Hz is above our limit of about 20,000 Hz, so for us it is ultrasound, but it lies inside the ranges of dogs and bats."
q9no: "Set the frequency to 30,000 Hz and see which bars the line crosses."
k9i: "infrasound"
k9u: "audible"
k9s: "ultrasound"
m9p: "piano notes"
m9e: "elephants hear"
m9d: "dogs hear"
m9b: "bats hear"
r9ro: "{f} Hz: {k} for people. Wavelength in air 343 ÷ {f} = {l}."
:::

::: html step5-3
bd0a: "Band"
bd0b: "Frequency"
bd0c: "Wavelength in air"
bd0d: "Examples"
bd1a: "Infrasound"
bd1b: "below 20 Hz"
bd1c: "over 17 m"
bd1d: "Elephant rumbles, earthquakes"
bd2a: "Audible sound"
bd2b: "about 20 Hz – 20,000 Hz"
bd2c: "17 m – 1.7 cm"
bd2d: "Speech, music"
bd3a: "Ultrasound"
bd3b: "above 20,000 Hz"
bd3c: "under 1.7 cm"
bd3d: "Bat calls, medical scans"
:::

The limits of 20 and 20,000 Hz are round figures. High notes fade with age, and most adults cannot hear up to 20,000 Hz. Medical scanners use millions of hertz; see [[how-we-see-inside-the-body|how we see inside the body]]. {#bdp .explain}

## How much quieter is sound at twice the distance? {#step7 h2=s3t pre=1}

::: strings
nav7: "Loudness"
:::

::: html step7-1
s3k: "Loudness and decibels"
:::

**Loudness** depends on how big the pressure swings are — the **amplitude** of the wave ([[sound-vibration#step1|Sound from vibration: hit harder, bigger amplitude]]). Ears handle pressure swings from about 0.00002 Pa up to tens of Pa, a range of millions, so we use **decibels (dB)**: L = 20·log₁₀(p ÷ 0.00002 Pa). Here p is the “effective” (RMS) size of the swing — for a sine wave, amplitude ÷ √2. Two facts about the logarithm are enough here: multiply p by 10 and L goes up 20 dB; multiply p by 2 and L goes up about 6 dB. Out in the open, the pressure swing from a small source falls in proportion to distance: double the distance, halve p. {#s3e .explain}

::: html step7-2
lg3Here: "Cyan: the wave where you stand"
lg3Near: "Grey dashed: the wave at 1 m"
lg3Curve: "Orange curve: L = L₁ − 20·log₁₀ r"
lg3Dot: "White dots: distances you tried"
lg3Risk: "Red dashed: 85 dB"
rLabel: "Distance from the source r (m)"
L1Label: "Loudness at 1 m (dB)"
clearDots: "Clear the white dots"
:::

What to watch: keep “Loudness at 1 m” fixed and drag the distance to 2, 4, 8, 16 and 32 m in turn. The white dots left in the lower plot drop by the same 6 dB or so at each doubling, while the cyan wave above halves its amplitude each time. Then change “Loudness at 1 m”: the whole curve slides up or down without changing shape. The rule only holds in the open, with no walls bouncing sound back; indoors, reflections keep distant spots louder than the formula says. {#s3hint .hint i18n=text}

::: strings
c3a: "Pressure swing at your ear (250 Hz example; up: Pa)"
c3b: "Loudness L against distance r (across: m, up: dB)"
s3readout1: "{L1} dB at 1 m: this is the starting point, with a pressure amplitude of {pk} Pa. {risk}"
s3readout: "{L1} dB at 1 m; at r = {r} m, p is 1/{r} of its 1 m value, so L = {L1} − 20·log₁₀ {r} = {L} dB, with a pressure amplitude of {pk} Pa. {risk}"
s3risk: "That is above 85 dB: around 8 hours a day somewhere this loud damages hearing over time."
:::

## Why do a piano and a violin sound different on the same note? {#step3 h2=s4t pre=1}

::: strings
nav3: "Timbre"
:::

::: html step3-1
s4k: "Timbre"
:::

What gives a sound its particular character at a given pitch is its **timbre**. Instruments and voices rarely produce a pure sine wave. They produce a sum of sine waves: a **fundamental** at frequency f₀ plus **harmonics** at 2f₀, 3f₀, … (the nth harmonic is n times the fundamental frequency). Below, f₀ = 220 Hz and the sliders set the amplitude of each harmonic. The first plot is the summed waveform (across: time in ms; the grey dashed line is the fundamental alone, a pure tone). The second is the **spectrum**: one bar per component, placed at its frequency, as tall as its amplitude. Point an oscilloscope-style phone app at yourself and say “aah” and you will see the same kind of repeating, angular waveform. The first moment of a sound also helps us recognise an instrument; see [[how-instruments-make-sound#ch9|How Do Instruments Make Sound?, chapter 9]]. {#s4e .explain}

::: html step3-2
lg4Wave: "Cyan: all components added up"
lg4Pure: "Grey dashed: the fundamental alone at amplitude 1"
lg4Rep: "Orange ticks: where the waveform repeats"
lg4Bars: "Bars: amplitude of each component"
pPure: "Pure tone (fundamental only)"
pOdd: "Odd harmonics 1, 1/3, 1/5"
pAll: "All harmonics 1/n"
pBright: "Strong upper harmonics (made-up recipe)"
:::

What to watch: click “Pure tone”, “Odd harmonics” and “All harmonics” in turn. The shape goes from smooth to nearly square to sawtooth (a clarinet’s low notes are mostly odd harmonics; a bowed violin has them all), yet the spacing of the orange ticks never changes — it repeats just as often, so the pitch stays put and only the shape changes. Then drag harmonic 1 alone to 0: as long as harmonics 2 and 3 are still there, the repeat time is unchanged. Keep only 2, 4 and 6 and the period halves — the pitch jumps up an octave. {#s4hint .hint i18n=text}

::: strings
c4a: "Summed waveform (across: time in ms)"
c4b: "Spectrum (across: frequency in Hz; up: amplitude)"
s4readout: "Components: {k}. The waveform repeats every {T} ms, a repetition rate of {fr} Hz — that is the pitch you hear. {missing}"
s4missing: "The fundamental is switched off: the remaining harmonics share a greatest common factor of {g} × 220 Hz, and the waveform repeats at that rate."
s4silent: "Every component is switched off: silence."
:::

## Why do two nearly equal notes throb? {#step2 h2=s8t}

::: strings
nav2: "Beats"
:::

Beats {#s8k .step-kicker i18n=text}

When two sound waves reach the same point, the pressure there is their sum (the principle of superposition, also at work in [[standing-wave#step0|standing waves]] and [[interference#step1|two-source interference]]). If the frequencies f₁ and f₂ are close, the waves are in step for a moment and reinforce each other, then out of step and cancel. The sound swells and fades; these are **beats**. The number of swells per second is the **beat frequency**, |f₁ − f₂|. Headphones cancel noise with the same rule: a copy that comes a little late still cancels low sounds, but not high ones; see [[how-noise-cancelling-works#ch3|How Does Noise Cancelling Work?, chapter 3]]. {#s8e .explain}

::: html step2-2
c8t: "Pressure of the two sounds together (across: time in ms)"
lgSum: "Cyan: the sum of the two waves"
lgEnv: "Orange: the envelope, the outline of the swelling"
faL: "First sound f₁ (Hz)"
fbL: "Second sound f₂ (Hz)"
:::

What to watch: at 440 and 447 Hz the sound swells 7 times a second. Drag f₂ slowly toward 440: the swelling slows down and vanishes when the two are equal (below about 4 Hz apart, one swell is longer than the plot). Piano tuners match strings this way. More than about 15 Hz apart, the ear hears a rough flutter instead of separate swells; that is a property of the ear, and the formula still holds. {#s8hint .hint i18n=text}

::: strings
s8ro: "f₁ = {a} Hz, f₂ = {b} Hz: beat frequency |f₁ − f₂| = {d} Hz, one swell every {p} ms; the combined tone is at about {m} Hz."
s8same: "The two frequencies are equal: no beats."
:::

## How do you measure distance with an echo or thunder? {#step4 h2=s5t pre=1}

::: strings
nav4: "Echo and thunder"
:::

::: html step4-1
s5k: "Echo and thunder"
:::

The clap travels to the wall at the speed of sound v, bounces, and travels back — 2d in all, where d is your distance to the wall. So the echo arrives after Δt = 2d ÷ v, and turning that around, **d = v·Δt ÷ 2**. The speed of sound in air shifts a little with temperature: v ≈ 331.3 + 0.606·T (T in °C, v in m/s). The first picture shows you and the wall. In the second, across is time since the clap and up is how far the front of the sound is from you: up on the way out, down on the way back, drawing a peak. To hear the clap and its echo as two separate sounds, they usually need to be at least about 0.1 s apart (inside the grey band they blur into one). When there are too many echoes to count, they become reverberation; see [[why-concert-halls-sound-good#ch2|Why Do Concert Halls Sound Good?, chapter 2]]. {#s5e .explain}

::: html step4-2
lg5You: "Cyan line: you"
lg5Wall: "Grey block: the wall"
lg5Pulse: "Orange: the front of the sound"
lg5Zone: "Grey band: within 0.1 s"
dLabel: "Distance to the wall d (m)"
TLabel: "Air temperature T (°C)"
clap: "Clap once"
:::

What to watch: press “Clap once”. In the first picture the orange line runs to the wall and back while the second picture draws the peak; the peak’s right foot is the moment you hear the echo. Pull the wall in closer than about 17 m and that foot lands inside the grey band. Then change only the temperature: the speed moves by less than 10%, so the peak only gets slightly wider or narrower. The animation runs at half speed; for a wall nearer than about 50 m it is slower still, so that you can see it. {#s5hint .hint i18n=text}

::: html step4-3
quizPrompt: "Work it out: at 15 °C you hear the echo 0.6 s after clapping. Roughly how far away is the wall?"
check: "Check"
:::

How far away is the lightning? Count to the thunder {#thh .sub tag=h3 i18n=text}

::: html step4-4
th1: "Light covers 2 km in under a hundred-thousandth of a second, so it arrives at once; sound covers about 343 m each second."
th2: "This is a one-way trip, so there is no halving: d = v × Δt. Thunder 6 seconds after the flash: 343 × 6 ≈ 2060 m, about <b>2 km</b>."
th3: "Quick rule: divide the seconds by 3 for kilometres, or by 5 for miles."
:::

The <a class="xlink" href="https://www.weather.gov/safety/lightning-science-thunder" rel="noopener">US National Weather Service</a> gives the mile version, and adds a warning: if you can hear thunder, you are close enough to be struck. Get indoors first, then count. For why the count gives only the distance of the last flash, see [[how-lightning-forms#ch6|How Does Lightning Form?, chapter 6]]; for why thunder rumbles, see [[how-lightning-forms#ch5|How Does Lightning Form?, chapter 5]]. {#thp .explain}

::: strings
c5a: "You and the wall (across: distance in m)"
c5b: "How far the sound’s front is from you (across: time in s; up: m)"
s5readout: "At {T} °C: v = 331.3 + 0.606 × {Tp} = {v} m/s; wall at {d} m → Δt = 2 × {d} ÷ {v} = {dt} s. {sep}"
s5sep: "More than 0.1 s, so you hear a separate echo."
s5merge: "Under 0.1 s: the echo blends into the clap and you cannot pick it out (at this temperature the wall must be at least {dmin} m away)."
:::

## Common questions about sound waves {#step8 h2=s9t}

::: strings
nav8: "Q&A"
:::

Questions {#s9k .step-kicker i18n=text}

What are sound waves caused by? {#fq1 .sub tag=h3 i18n=text}

Something vibrating: vocal cords, a string, a drumhead, the cone of a loudspeaker. Each push squeezes the air next to it and each retreat lets that air spread out. The squeezed air pushes the next layer, and so the pattern travels. {#fa1 .explain}

What kind of wave is sound, transverse or longitudinal? {#fq2 .sub tag=h3 i18n=text}

In air and water it is longitudinal: the motion is parallel to the direction of travel. The familiar up-and-down curve is a graph of pressure, not a picture of air moving up and down. Solids resist sideways shearing, so they can carry transverse waves too; the [[seismic-waves|S waves of an earthquake]] are an example. {#fa2 .explain}

Can sound travel through a vacuum? {#fq3 .sub tag=h3 i18n=text}

No. With nothing to squeeze and stretch there is no sound wave. Radio signals cross space because they are electromagnetic waves, which need no material. {#fa3 .explain}

Does a higher frequency travel faster? {#fq4 .sub tag=h3 i18n=text}

No. In a given material, all audible frequencies travel at practically the same speed; otherwise the high notes of a distant band would arrive first. A higher frequency means a shorter wavelength. {#fa4 .explain}

What do amplitude, frequency and wavelength each tell you? {#fq5 .sub tag=h3 i18n=text}

A larger amplitude sounds louder and a higher frequency sounds higher in pitch. The wavelength follows from the frequency and the speed in the material: λ = v ÷ f. {#fa5 .explain}

## Summary {#step6 h2=s6t pre=1}

::: strings
nav6: "Summary"
:::

::: html step6-1
s6k: "Summary"
:::

::: html step6-2
s6fin: "The air only jiggles in place; what travels forward is a pattern of squeezes and stretches. The number of compressions passing per second is the frequency f, which sets the pitch, with period T = 1/f. The length of one squeeze-and-stretch is the wavelength λ, with v = f·λ and the speed set by the material. The size of the pressure swing sets the loudness, measured in decibels, and in the open each doubling of distance costs about 6 dB. The shape of the waveform comes from the mix of harmonics — that is timbre. An echo makes a round trip, so d = v·Δt/2. Two notes close in frequency beat at |f₁ − f₂|."
formula: "T = 1/f\nv = f·λ\nL = 20·log₁₀(p / p₀)\nd = v·Δt / 2 (echo)\nf_beat = |f₁ − f₂|"
boundary: "Where this holds: the page treats sound as a one-dimensional, lossless, linear wave with a constant speed; the decibel-versus-distance rule needs open space with no reflections; 0.1 s and 85 dB are common typical values and vary a lot between people. The page plays no sound — every picture is computed from the model, not recorded."
linksTitle: "Where to go next"
lk1: "→ Doppler effect: a moving source crowds the waves ahead and stretches those behind"
lk2: "→ Standing waves: why a string sounds only its fundamental and whole-number harmonics"
lk3: "→ Resonance: only near the natural frequency does the swing get large"
lk4: "→ The Fourier transform: splitting any waveform into a spectrum (university level)"
:::
