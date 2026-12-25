---
lang: en
---

::: strings
doc.title: Why Some Notes Sound Good Together · a long essay you can listen to and play with
doc.desc: A note is really a stack of partials, and the partials of two notes beat and roughen against each other. Add up the roughness and the simple ratios appear on their own; stack fifths one on top of another and you see why a piano's octave has twelve keys. Eight models you can listen to and drag.
nav.back: ← Knowledge Index
nav.lang: Language
audio.group: Sound controls
audio.volume: Volume
audio.on: Sound: on
audio.muted: Sound: off
audio.stop: ■ Stop
audio.stopMuted: ■ Stop (muted, visual only)
:::

::: prose hero
Art · Music · a long essay you can listen to and play with {#hero.kicker .kicker tag=div i18n=text}
:::

# Why Some Notes Sound Good Together {#hero.title}

::: prose hero-2
And why a piano's octave has twelve keys and not some other number {#hero.sub .sub}

Press C and G together on a piano and the sound is smooth. Press C and the C♯ next to it and it sounds rough. Same two notes, so where does the difference come from? Look at the keyboard too: an octave has seven white keys and five black ones, twelve in all. Why not ten, or twenty? This essay asks only that one question, and answers it with eight models you can listen to and drag. The answer uses only three things: **a note is really a stack of notes**; **when two stacks have members too close together, they interfere**; and **perfect fifths stacked one after another do not return to the start**, so twelve is a good-enough compromise. {#hero.lead .lead}

**About the sound.** Each model has a Listen button. The sound is synthesised live in the browser from sine waves only: a few sine waves are added together, and a value is sent to the sound card at every very short, fixed time step (this step is called <a href="../../../signal/sampling/sampling/#step3">sampling</a>). Sound plays only when you press the button. The mute control in the bottom right is always available, and on wide screens there is a volume slider. You can read the whole essay with the sound off: every sound has a picture beside it, and what you see in the picture is what your ear will hear. We recommend headphones, with the volume turned down first. {#hero.sound .note}

An AI wrote this page. The models are simplifications; real instruments, rooms and ears are more complicated. The cents values, frequency ratios and beat rates in the text are calculated by the page's own models. Claims about how people hear, and how different cultures hear, come from the studies listed at the end of the page, with a confidence level for each. **This page does not claim that Western harmony is a law of nature**; chapter 9 is devoted to what it cannot explain. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: A Note Is Really a Stack of Notes
ch2.title: Simple Ratios, Shared Partials
ch3.title: Beats and Roughness
ch4.title: Adding Up the Roughness
ch5.title: Change the Timbre and the Valleys Move
ch6.title: One Fifth After Another
ch7.title: Why Twelve, of All Numbers
ch8.title: Equal Temperament: Every Key a Little Out of Tune
ch9.title: How Far This Explanation Goes
ch10.title: Go Listen for Yourself
:::

::: prose ch1
A note from an instrument is a fundamental plus a series of overtones at whole-number multiples of it. The pitch follows the period that they all repeat together; the timbre is set by how strong each partial is. {#ch1.law .law}

Pluck one string of a guitar and you hear a note you can name. The sound is the string's vibration pushing the air back and forth in waves that reach your ear (<a href="../../../physics/waves/sound-vibration/#step2">sound comes from vibration</a>, <a href="../../../physics/waves/sound-waves/#step1">sound is a wave</a>). But the string does not only move as a whole. It also divides into two halves that vibrate separately, into three segments, into four segments... Each of these ways of vibrating has a frequency exactly 2, 3 or 4 times that of the whole-string vibration. The whole-string vibration is called the **fundamental**; the others are called overtones. Fundamental and overtones together are the **partials**, also known as harmonics; this essay numbers them from the fundamental, partial 1. Why they must be whole-number multiples is worked through step by step in <a href="../../../physics/waves/standing-wave/#step3">the “harmonic family” section of the standing-wave page</a>; here we just use the result. {#ch1.p1}

These components add up to the note you actually hear. Splitting a complex wave into a set of sine waves is <a href="../../../signal/transforms/fourier/#step5">Fourier analysis</a>; the table that results, showing how strong each frequency is, is called the **spectrum**. Below is an ideal string: pluck it at one point along its length and let go. The size of the n-th partial is proportional to sin(nπβ)/n², where β is the distance from the plucking point to one end, as a fraction of the string length. The fundamental is C3, 130.81 Hz. {#ch1.p2}
:::

::: strings
dg1.aria: The first four ways a string with both ends fixed can vibrate: in one, two, three and four segments
dg1.m1: Fundamental f
dg1.m2: Partial 2f
dg1.m3: Partial 3f
dg1.m4: Partial 4f
dg1.node: Red dots: nodes, never moving
dg1.cap: A string with both ends fixed can vibrate in several ways at once: the n-th mode divides into n segments of equal length, and its frequency is n times the fundamental. The solid and dashed lines show the same mode half a period apart. If you pluck exactly at a node of one mode, that mode cannot be set in motion; that is what “cancelled” means in the model below. Illustration; amplitudes not to scale.
:::

::: prose ch1-2
### Pluck a string: a stack of partials {#ch1.model.title}

Drag “Number of partials” and add them one at a time to hear how the timbre changes and whether the pitch changes. Then drag “Pluck position” to see which partials are cancelled (red crosses). Tick “Remove the fundamental” to see whether the waveform below still repeats at the same rate. In the upper chart each bar is one partial; the lower chart shows them added together, and the gold dashed lines mark where the waveform repeats. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria1: Bar chart of partials: horizontal axis is partial number 1 to 16, bar height is amplitude, red crosses are cancelled partials
ch1.model.aria2: Summed waveform: three fundamental periods, gold dashed lines mark where the waveform repeats
ch1.ctl.n: Number of partials
ch1.ctl.pos: Pluck position
ch1.ctl.drop: Remove the fundamental (partial 1)
ch1.read.rate: Repetition rate of the waveform (pitch)
ch1.read.period: Time for one repeat
ch1.read.count: Partials sounding
ch1.read.gone: Cancelled by pluck position
:::

::: prose ch1-3
You should notice two things. First, adding more partials makes the sound brighter and more like a real instrument, but the **pitch does not change**: the waveform still repeats every 7.64 ms. Pitch follows the repeat period, not any one component. Even with the fundamental removed, the period stays the same; studies find that listeners then still hear roughly the same pitch. This is called the **missing fundamental**. Second, the pluck position decides which partials are missing: plucked at 1/6, partials 6 and 12 are gone; plucked at the exact middle, all the even-numbered partials are gone. {#ch1.p3}

So “one note” is never a single frequency. It is a comb: a fundamental f, plus 2f, 3f, 4f..., with the teeth always the same distance apart. The next chapter looks at what happens when two such combs are put together. {#ch1.p4}

A real string has thickness and stiffness, so the higher partials come out a little above the whole-number multiples. The body of the instrument and the air also change the strength of each partial: the body adds no energy, but it moves far more air than the string can, so more of the string’s energy leaves as sound, and it favours partials near a body <a href="../../../signal/systems/frequency-response/#step5">resonance</a> frequency. Wind instruments and the human voice also have partials that are close to whole-number multiples. The voice's timbre also relies on the mouth and throat resonating to boost certain frequency bands; these boosted bands are the <a href="../../../language/phonology/vowel-space/#step1">formants</a> that distinguish vowels. The partials of drums, bells and metal plates are not whole-number multiples; chapter 5 uses this. For how the body passes the vibration on to the air, see [[how-instruments-make-sound#ch2|How Do Instruments Make Sound?, chapter 2]]. {#ch1.limit .take}
:::

::: strings
ch1.btn.play: ▶ Hear this note
ch1.cv.x: Partial number
ch1.cv.y: Amplitude
ch1.cv.t: Time (ms)
ch1.unit.pos: {frac} of string length ({pct}%)
ch1.say.none: No partials are left, so the string is silent.
ch1.say.jump: All the remaining partial numbers are multiples of {g}, so the waveform repeats <em>{rate} times a second</em>, which is {g} times the original: the pitch has jumped up.
ch1.say.missing: The fundamental has been removed, but the waveform still repeats every <em>{per} ms</em>, as before. The remaining partial numbers have no common factor, so the period they line up on is still the period of the fundamental.
ch1.say.pure: Only one partial is left: this is a pure sine wave, vibrating {rate} times a second, and it sounds like a tuning fork.
ch1.say.gone: Plucked at {frac} of the string length, partial(s) {list} disappear: the plucking point is exactly a node for them, where the string should not move, so they cannot be set in motion. The timbre has changed, but the repeat period has not: it is still {per} ms.
ch1.say.plain: {n} partials together: the waveform repeats every {per} ms, that is {rate} Hz. Adding or removing partials changes the shape of the waveform, but not its repeat period.
:::

::: prose ch2
When two notes' frequencies are in a simple whole-number ratio, many of their partials coincide exactly; the simpler the ratio, the more partials coincide. {#ch2.law .law}

A man and a woman singing an octave apart sound almost like one person. An octave is a doubling of frequency, 2:1. Then every partial of the higher note falls exactly on a partial of the lower one: the higher note's 2f, 4f, 6f... are already in the lower note's comb. {#ch2.p1}

Now the perfect fifth, for example C and G, with a frequency ratio of about 3:2. The higher note's 2nd partial meets the lower note's 3rd, the higher note's 4th meets the lower note's 6th... Not every partial coincides, but the coincidences are still very regular. Below, the two combs are laid out one above the other so you can count for yourself. (The names of the intervals and their frequency ratios are listed on the <a href="../../../math/applied/music-theory/#step0">“intervals and frequency ratios” section of the music theory page</a>. From here on, intervals are measured in cents: an octave is 1200 cents, and two adjacent keys on the piano differ by 100 cents.) {#ch2.p2}
:::

::: strings
dg2.aria: Two combs for a perfect fifth at 3:2: the lower note's partials sit at 1, 2, 3, 4, 5, 6 times its fundamental, the higher note's at 1.5, 3, 4.5, 6 times; they coincide at 3 and 6
dg2.up: Higher note (G)
dg2.lo: Lower note (C)
dg2.x: × the lower note's fundamental frequency
dg2.cap: Measured in units of the lower note's fundamental: the lower note's partials are at 1, 2, 3, 4..., and the higher note, a fifth above (×1.5), has partials at 1.5, 3, 4.5, 6... Every 3 lower partials, the two combs coincide once (gold). Bar heights show the strength of each partial, falling by a factor of 0.88 each step, as in the model below.
:::

::: prose ch2-2
### Two combs {#ch2.model.title}

Choose an interval and see which teeth line up (gold background) between the top row (higher note, purple) and the bottom row (lower note C4, blue). Then drag “Detune the higher note” to pull the higher note off by a few cents, and see how the teeth that used to align split apart into a close pair that interferes (red line). {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Partials of two notes: the bottom row is the first 10 partials of the lower note, the top row is the partials of the higher note; coinciding partials are marked gold, and partials too close together are joined by a red line
ch2.leg.hit: Coinciding partials
ch2.leg.clash: Close pair that interferes
ch2.ctl.iv: Interval
ch2.iv.p8: Octave 2:1
ch2.iv.p5: Perfect fifth 3:2
ch2.iv.p4: Perfect fourth 4:3
ch2.iv.M3: Major third 5:4
ch2.iv.m3: Minor third 6:5
ch2.iv.M2: Major second 9:8
ch2.iv.m2: Minor second 16:15
ch2.iv.tt: Tritone 45:32
ch2.ctl.detune: Detune the higher note
ch2.read.ratio: Frequency ratio
ch2.read.shared: Coinciding partials among the first 10
ch2.read.clash: Interfering partial pairs
ch2.read.beat: Beat of the lowest close pair (within 30 Hz)
:::

::: prose ch2-3
Count them: among the first 10 partials, the octave has 5 coinciding pairs, the fifth 3, the fourth and major third 2 each, the minor third 1, and the minor second and tritone none. This is nearly the same order as the usual sense in music: octave and fifth are the most “blended”, thirds come next, and the minor second is the harshest. The rule is simple: with frequency ratio p:q, a coincidence comes only once every N partials, where N is the larger of p and q. The smaller the numbers, the denser the coincidences. {#ch2.p3}

Coincidence in itself makes no sound. What the ear actually notices are the partials that are **just a little off** from coinciding: detune the fifth by a few cents, and the gold tooth splits into two teeth very close together. What happens when two frequencies that are very close are played together? {#ch2.p4}

This assumes every partial is present, with strength falling smoothly. Real instruments have some partials weak and some missing (for example the string plucked at the exact middle in the previous chapter), and the number of coinciding pairs changes accordingly. Counting coincidences alone also cannot say whether a minor third or a major second is more dissonant; that needs the roughness of the next chapter. Slow the same whole-number ratios down many times and you hear a rhythm, not an interval; see [[why-rhythm-moves-us#ch5|Rhythm, Time Signatures and Syncopation, chapter 5]]. {#ch2.limit .take}
:::

::: strings
ch2.btn.play: ▶ Hear these two notes
ch2.unit.ratio: {p}:{q} · {c} cents
ch2.cv.x: Frequency (Hz)
ch2.cv.upper: Higher
ch2.cv.lower: Lower
ch2.say.exact: The higher note's {q}th partial falls exactly on the lower note's {p}th, and after that they meet again at the same spacing: among the first {H} partials of each, <em>{n} pairs</em> coincide exactly. {k} pairs interfere.
ch2.say.none: Among the first {H} partials of each, not one pair coincides. The closest are the lower note's {a}th and the higher note's {b}th, {d} Hz apart. {k} pairs interfere.
ch2.say.detuned: The {n} pairs that used to coincide are now all off. The lowest of them (lower note's {p}th, higher note's {q}th) differ by {beat} Hz: when the two sound together, their loudness rises and falls <em>{beat} times a second</em>. This is the “beat” of the next chapter.
:::

::: prose ch3
When two frequencies are very close, their sum rises and falls in loudness at a rate equal to their difference. A bit further apart, the rise and fall is too fast to count and you hear roughness; further still, the two notes separate and each sounds on its own. {#ch3.law .law}

When two people tune a guitar by ear, they often say “listen to the beats”: when two strings are slightly apart, the sound goes “wah—wah—wah”, slowing as they get closer and stopping when they are in tune. The reason is simply addition. Two sine waves are sometimes in step, reinforcing each other, and sometimes out of step, cancelling each other; this is the same thing as <a href="../../../physics/waves/interference/#step1">interference</a> of water or light waves, only here it happens in time. The number of times per second this cycle occurs equals exactly the difference between the two frequencies. This is called **beats**. For how two waves combine, see <a href="../../../signal/transforms/fourier/#step2">the “wave addition” section of the Fourier page</a>. {#ch3.p1}

As the gap grows, the rise and fall is too fast to count, and the sound just seems to grate and turn rough. Widen it further, and the two notes finally separate and each sounds on its own, and the roughness disappears. In 1965, Plomp and Levelt asked listeners to rate combinations of two pure tones, and obtained a curve that rises and then falls. Sethares later wrote a common formula for this curve, and the one used below is his. {#ch3.p2}
:::

::: strings
dg3.aria: Two sine waves of close frequency and their sum: the loudness of the sum rises and falls
dg3.a: Lower
dg3.b: Higher (slightly)
dg3.sum: Sum
dg3.cancel: Out of step: cancel
dg3.loud: In step: reinforce
dg3.loud2: In step again: reinforce
dg3.cap: The two waves above differ only a little: over this stretch of time, the higher one vibrates one extra time compared with the lower. At the start they are in step, and the sum is loudest; in the middle they are exactly half a cycle apart and cancel; at the end they are in step again. The gold dashed line is the loudness envelope. If two frequencies differ by Δ Hz, this rise and fall happens Δ times a second. Illustration; the time axis is not to scale.
:::

::: prose ch3-2
### Two pure tones: beats and roughness {#ch3.model.title}

First drag “Higher note above the lower” and see how many times a second the envelope in the top chart rises and falls, and where the blue dot sits on the roughness curve in the bottom chart. Then drag “Lower note” to see where the peak of the curve (gold dashed line) moves. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria1: Envelope of two pure tones added together: loudness rises and falls
ch3.model.aria2: Roughness curve: horizontal axis is the difference between the two frequencies, vertical axis is roughness, gold dashed line marks the roughest point
ch3.ctl.base: Lower note
ch3.ctl.delta: Higher note above the lower
ch3.read.beat: Loudness rises and falls
ch3.read.cents: Distance between the notes
ch3.read.rough: Roughness (as a share of the peak)
ch3.read.peak: Roughest point in this pitch range
:::

::: prose ch3-3
The gold dashed line is the most worth looking at. With the lower note at 440 Hz, the roughest gap is 25.8 Hz, about 99 cents, nearly a semitone; drop the lower note to 110 Hz and the roughest point becomes 19.5 Hz, but that is already 283 cents, close to a minor third; raise it to 880 Hz and it is 34.1 Hz, or 66 cents. **The same interval is rougher in the low register.** Chords packed close together in the bass sound muddy, and this curve gives one explanation. {#ch3.p3}

The formula is as follows: for two pure tones of frequencies f and f + Δ, roughness ∝ e<sup>−3.51·s·Δ</sup> − e<sup>−5.75·s·Δ</sup>, where s = 0.24 / (0.0207·f + 18.96). The denominator in s, which varies with f, is the source of the fact that the roughest intervals are wider in the low register. The usual explanation uses the inner ear's **critical band**: the cochlea sorts sound by frequency into different positions, and two frequencies that land too close together interfere within the same small patch. The width of this patch, measured in hertz, grows with frequency, somewhat like a <a href="../../../signal/transforms/wavelets/#step2">wavelet</a> whose frequency window stretches with frequency, rather than being the same width everywhere. {#ch3.p4}

This curve is the average of many people's ratings; different people, and different loudnesses, give different results. The constants in the formula were chosen by Sethares to fit the data of Plomp and Levelt; they were not calculated from the physiology of the ear. Roughness is only one source of “not pleasant”, and chapter 9 covers what else is missing. {#ch3.limit .take}
:::

::: strings
ch3.btn.play: ▶ Hear these two pure tones
ch3.unit.peak: {d} Hz apart ({c} cents)
ch3.cv.t: Time (ms)
ch3.cv.x: Frequency difference (Hz)
ch3.cv.y: Roughness
ch3.say.zero: The two notes are identical: together they are only louder, with no rise and fall and no roughness.
ch3.say.slow: The two waves come into step and out of step <em>{d} times a second</em>, and the loudness rises and falls {d} times. Roughness is {r}% of the peak and still climbing.
ch3.say.peak: {d} Hz apart, close to the roughest point in this pitch range ({ds} Hz apart, about {dc} cents). Roughness is <em>{r}%</em> of the peak.
ch3.say.fading: {d} Hz apart, already past the roughest point ({ds} Hz). Roughness has dropped to {r}% of the peak, and the two notes are starting to separate.
ch3.say.smooth: {d} Hz apart, roughness is only {r}% of the peak: the two notes have separated and sound like two clean tones.
:::

::: prose ch4
Add the roughness of every pair of partials between two notes to get a curve over the interval; its valleys fall, by themselves, on simple whole-number ratios. {#ch4.law .law}

Now we combine the first two chapters. Two musical notes, each carrying a series of partials. Each pair of partials has an amount of roughness, given by the curve from chapter 3. Add them all up and you get the total roughness of the two notes sounding together. This is the idea Plomp and Levelt had, and it is also how Sethares computed his “dissonance curve”. {#ch4.p1}

I did not tell the model any “pleasant ratios”. It only knows how many partials each note has, how strong they are, and how rough two pure tones are against each other. Below, the upper note slides from unison up through an octave, to see what the curve looks like. {#ch4.p2}
:::

::: strings
dg4.aria: The partials of two musical notes paired off: those that coincide exactly, those too close together, and those far apart
dg4.up: Partials of the higher note
dg4.lo: Partials of the lower note
dg4.hit: Coincide exactly: smooth
dg4.near: Close: very rough
dg4.far: Far apart: slightly rough
dg4.cap: The total roughness of two notes is the sum of the roughness over every pair of partials (pairs within the same note are also counted, though they are not drawn). Here the higher note is a major third above the lower (5:4): the higher note's 4th partial coincides exactly with the lower note's 5th, and two other pairs are very close together and very rough. The diagram joins only the nearest few pairs; the model counts every one. Illustration.
:::

::: prose ch4-2
### Dissonance curve for two musical notes {#ch4.model.title}

The horizontal axis is how many cents apart the two notes are; the vertical axis is total roughness. First drag “Partials per note” to 1, then add them one at a time, and see where the valleys (gold triangles) emerge. Drag “Interval”, or press “Previous / next valley”, to put the cursor into a valley and listen to it, then to the spot between two valleys and listen there. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Dissonance curve: horizontal axis is the interval in cents, vertical axis is total roughness, gold triangles mark the valleys
ch4.ctl.n: Partials per note
ch4.ctl.at: Interval
ch4.btn.prev: ◀ Previous valley
ch4.btn.next: Next valley ▶
ch4.read.ratio: Frequency ratio
ch4.read.val: Total roughness
ch4.read.near: Nearest valley
ch4.read.count: Number of valleys (not counting unison)
:::

::: prose ch4-3
With 6 partials, the valleys fall at 6/5, 5/4, 4/3, 3/2, 5/3 and 2/1: minor third, major third, fourth, fifth, major sixth and octave, with the deepest at the octave and the fifth. There is also a shallow valley at 967 cents, 1.4 cents away from 7/4 (the so-called “natural seventh”). With only 1 partial, apart from unison there is no valley on the curve at all, and it is nearly flat after about 720 cents. With 2 partials, the octave already has a deep valley, and near the fifth there is only a shallow dip, stalling at 688 cents without reaching 3/2. The more partials, the more valleys, and the narrower they get. **The harmonious ratios are not given to the model; they grow out of the coincidence of partials.** {#ch4.p3}

It also answers the question left over from the previous chapter: the major second 9:8 only gets a very shallow valley at 9 partials, and the minor second 16:15 has no valley at all in this range. Note too that the valleys are very narrow: move the fifth 12 cents off and the total roughness rises from 0.60 to 1.11. The trouble with tuning starts from this narrowness. {#ch4.p4}

This curve rests on several assumptions: partials fall off by a factor of 0.88 each step, the two notes are equally loud, and the lower note is C4 (261.63 Hz). Adding up the roughness of all pairs of partials directly is also a simplification; hearing does not strictly add in this way. {#ch4.limit .take}
:::

::: strings
ch4.btn.play: ▶ Hear this interval
ch4.unit.ratio: {r} · {c} cents
ch4.dips: "Valleys: "
ch4.cv.x: Interval (cents)
ch4.cv.y: Total roughness
ch4.say.one: Each note has only {n} partial, that is, it is just two pure tones: the curve has a peak at small intervals, then falls steadily and flattens, with no other valleys. For pure tones, a fifth is no more “consonant” than a sixth.
ch4.say.indip: You are at the bottom of a valley: frequency ratio <em>{p}/{q}</em> ({c} cents). Here some partials of the two notes coincide exactly, and the ones that do not are far enough apart; total roughness {v}.
ch4.say.indipraw: You are at the bottom of a valley, at {c} cents, with total roughness {v}. This valley does not fall exactly on any simple ratio (it is off by more than 1 cent): nearby pairs of partials trade roughness here, which pulls the lowest point away from the ratio.
ch4.say.slope: You are on the slope between two valleys, with total roughness {v}. The nearest valley, {dip}, is shallow, and here the curve is actually a little lower: you are sliding down the slope toward a deeper valley next door.
ch4.say.between: You are between two valleys, with total roughness {v}, which is {x} times that at the nearest valley, {dip}. Move a little toward the valley and the roughness will drop.
:::

::: prose ch5
Where the valleys fall depends on where the partials are. If the partials are not whole-number multiples, the smooth intervals are no longer simple whole-number ratios. {#ch5.law .law}

If the previous chapter is right, then “3:2 sounds good” is not because 3:2 has some magic of its own, but because the partials of strings and pipes happen to be whole-number multiples. This can be tested: change to a timbre whose partials are not whole-number multiples, and the valleys should move with it. {#ch5.p1}

The partials of bells, gongs and metal plates are not whole-number multiples. For a uniform metal bar with both ends free, the ratios of the partial frequencies are 1 : 2.76 : 5.40 : 8.93 (from the beam vibration equation: they are the squares of the ratios of the roots of cos x · cosh x = 1). Sethares also used a cleaner method: “stretch” the whole-number partials, so that the one meant to be at 2 times sits at, say, 2.1 times, and space the others out by the same rule. {#ch5.p2}
:::

::: strings
dg5.aria: Partial positions for three timbres: strings and pipes at whole-number multiples; stretched partials and a metal bar not
dg5.str: String, pipe, voice: whole-number multiples
dg5.st: Stretched partials (2nd at 2.1×)
dg5.bar: Metal bar with both ends free
dg5.x: Partial frequency ÷ fundamental
dg5.cap: The same fundamental, three arrangements of partials. Grey dashed lines mark the whole-number multiples. The stretched partial numbered n sits at 2.1<sup>log₂n</sup> times the fundamental, with the deviation growing higher up; the metal bar's partials are at 2.76, 5.40 and 8.93 times, further from the whole-number multiples. The model in chapter 4 looks only at where the partials are and how strong they are, so when the partials move, the valleys move with them.
:::

::: prose ch5-2
### The same model, a different timbre {#ch5.model.title}

Choose a timbre. The top chart shows its partials (purple), and grey lines mark the whole-number multiples. The purple line in the bottom chart is this timbre's dissonance curve; the grey dashed line is the whole-number-partial curve from the previous chapter, and the gold vertical dashed line is the pure octave 2:1. Choose “Stretched partials” and drag the stretch to watch the valley that stands in for the octave move along. Listen to the “pure octave” and to “the valley standing in for the octave” in turn. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria1: Partial positions: purple are the partials of the current timbre, grey lines are the whole-number multiples
ch5.model.aria2: Dissonance curve of the current timbre compared with the curve for whole-number partials
ch5.leg.now: Current timbre
ch5.leg.harm: Whole-number partials (previous chapter)
ch5.ctl.kind: Timbre
ch5.kind.harmonic: Whole-number multiples (strings, pipes, voice)
ch5.kind.stretched: Stretched partials
ch5.kind.bar: Metal bar
ch5.ctl.stretch: 2nd partial stretched to
ch5.read.dip: The valley standing in for the octave
ch5.read.at8: Roughness of the pure octave 2:1
ch5.read.atdip: Roughness at that valley
ch5.read.parts: First four partials (÷ fundamental)
:::

::: prose ch5-3
Stretched to 2.1 times, the valley standing in for the octave moves to 1284 cents, which is exactly 2.1 times; the pure octave 2:1 has a roughness 36.6 times that of the new valley. This is the evidence: **in this model, smoothness depends on the spectrum.** For instruments with whole-number partials, the smooth intervals are simple whole-number ratios; change the set of partials, and a different set of smooth intervals appears. On this basis Sethares designed matching scales for timbres with non-whole-number partials; he also argued that the non-whole-number partials of Indonesian gamelan instruments are related to gamelan scales. In 2024, Marjieh and colleagues tested this kind of prediction with more than two hundred thousand listening judgements from listeners in the United States and Korea: change the timbre, and the intervals people prefer do shift accordingly, sometimes even favouring intervals that are not whole-number ratios; with the sound of the gamelan instrument bonang, the preferred intervals correspond to the slendro scale. That listeners' preferences move with timbre has been shown experimentally; whether gamelan scales took their shape **because of** this is still an inference. {#ch5.p3}

This chapter uses the same model as chapter 4, with not one word of the formula changed; only the table of partials was swapped, and the valleys moved house. {#ch5.p4}

The metal bar's numbers are the theoretical values for an ideal uniform beam; real bells and metallophone bars have complicated, varied shapes; the stretched timbre is artificial. The point here is only this: in the roughness model, the positions of the valleys are set by the spectrum. Whether people find that timbre sounds good with that scale is a question for a separate experiment. For why a drumhead’s partials are not whole-number multiples, see [[how-instruments-make-sound#ch8|How Do Instruments Make Sound?, chapter 8]]. {#ch5.limit .take}
:::

::: strings
ch5.btn.oct: ▶ Hear the pure octave 2:1
ch5.btn.dip: ▶ Hear the valley standing in for the octave
ch5.cv.xs: Partial frequency ÷ fundamental
ch5.say.harmonic: Whole-number partials: the valley near the octave falls exactly at {c} cents, which is 2:1. The roughness of the pure octave, {r8}, is the valley itself.
ch5.say.stretched: Partials stretched to ×{A}: the valley standing in for the octave moves to <em>{c} cents</em>, which is exactly {A} times. The previously smoothest pure octave 2:1 now has roughness {r8}, which is {x} times that of the new valley ({rd}).
ch5.say.bar: The metal bar's partials are 1 : 2.76 : 5.40 : 8.93..., with no valley at 2:1; the nearest one is at {c} cents. The roughness of the pure octave is {r8}.
:::

::: prose ch6
Starting from one note and stacking pure fifths of 3:2 upward, you get pentatonic, heptatonic and twelve-note scales; but after stacking twelve fifths you do not get back to the start, and you are 23.46 cents over. {#ch6.law .law}

We saw that the fifth, 3:2, is the smoothest interval other than the octave. So there is a direct way to build a scale: start at C, go up a pure fifth to get G, up again to D, then A, E..., bringing any note that goes past the octave back down by an octave. The “three-part loss-and-gain” method (sanfen sunyi) in the “Di Yuan” chapter of the Guanzi, which alternately multiplies a pipe length by 2/3 and 4/3 (multiplying by a <a href="../../../math/arithmetic/fractions/#step1">fraction</a> changes the length, and the pitch follows the reciprocal), produces exactly this kind of series; the ancient Greek Pythagoreans also calculated this way. Later these methods came to be known collectively as **Pythagorean tuning**. {#ch6.p1}

Draw the octave as a circle: going all the way round is 1200 cents. Each fifth stacked moves you 702 cents forward round the circle, with the part that wraps round the whole circle not counted. {#ch6.p2}
:::

::: strings
dg6.aria: Twelve pure fifths stacked on the octave circle: from C through G, D, A... to E♯; the 13th note, B♯, lands a little beside C, not back on C
dg6.gap: 23.46 cents over
dg6.cap: The octave drawn as a circle, a full turn of 1200 cents, with C at the top. Each pure fifth stacked moves clockwise round the circle by 702 cents; thin lines join the points in the order they were stacked. After 12 fifths, the B♯ that should have come back to C lands 23.46 cents clockwise from C (red arc). The gap is drawn to true proportion, about one fiftieth of the circle.
:::

::: prose ch6-2
### Stacking fifths on the octave circle {#ch6.model.title}

Drag “Number of fifths stacked” and see how the points divide the circle; watch the “kinds of gap”: most of the time there are three, and only with a few numbers are there just two. When 12 are stacked, look at where the 13th point (red) falls. Press “Listen” to play the scale once from low to high, and the circle lights up each note as it sounds. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Octave circle: each point is a note, joined in a star in the order the fifths were stacked; when twelve fifths are stacked, the red arc is the extra distance
ch6.ctl.k: Number of fifths stacked
ch6.read.notes: Number of notes obtained
ch6.read.sizes: Kinds of step between adjacent notes (cents)
ch6.read.oct: Total distance travelled
ch6.read.gap: 13th note over the starting point
:::

::: prose ch6-3
When stopping at 5 notes or 7 notes, the circle has only two kinds of step: the pentatonic scale has 294.13 and 203.91 cents, and the heptatonic scale has 203.91 and 90.22 cents; stopping at 12 notes, there are again only two, 113.69 and 90.22. At other points there are usually three. This is no coincidence. A theorem (the three-gap theorem) guarantees that points built up step by step on the circle in this way never have more than three kinds of gap; the ones with only two are a few especially even moments. The pentatonic, heptatonic and twelve-note scales all happen to be such moments. {#ch6.p3}

But when 12 are stacked, trouble comes: (3/2)<sup>12</sup> ÷ 2<sup>7</sup> = 531441 ÷ 524288 ≈ 1.01364, which is 23.46 cents. 12 pure fifths overshoot 7 octaves by this much. As long as the fifths are pure, no matter how you stack them you never get back to the start: a power of 3 can never equal a power of 2. The next chapter asks: since you cannot get back, where is the best place to stop? {#ch6.p4}

This only stacks pure fifths. The twelve notes actually fixed by stacking fifths in Pythagorean tuning leave one particularly bad fifth (the “wolf fifth”, audible in chapter 8); the Chinese three-part loss-and-gain method also has its own conventions about the order in which notes are generated and which ones are kept, which are not covered here. {#ch6.limit .take}
:::

::: strings
ch6.btn.play: ▶ Hear this scale
ch6.unit.oct: {k} fifths = {o} octaves
ch6.say.five: {n} notes, with only two kinds of step: {a} and {b} cents. This is the <em>pentatonic scale</em>: C D E G A, which in Chinese theory are the notes gong, shang, jue, zhi, yu.
ch6.say.seven: {n} notes, with only two kinds of step: {a} cents (a whole tone) and {b} cents (a semitone), five whole tones and two semitones. This is the <em>heptatonic scale</em>, the same arrangement as the piano's white keys.
ch6.say.twelve: {n} notes, with only two kinds of step: {a} and {b} cents, one slightly larger semitone and one slightly smaller semitone.
ch6.say.two: {n} notes, with only two kinds of step: {a} and {b} cents.
ch6.say.three: {n} notes, with three kinds of step: {a}, {b} and {c} cents.
ch6.say.comma: 12 fifths stacked: the 13th note, which should have come back to C, lands <em>{comma} cents</em> above C (red arc). This small gap is called the <em>Pythagorean comma</em>. The circle does not close.
:::

::: prose ch7
If you want to cut the octave into N equal keys and have one of the steps come very close to a pure fifth, you are looking for a good fraction approximation to log₂(3/2). 12 is the first answer with a modest number of keys that is also very accurate. {#ch7.law .law}

The previous chapter showed that a pure fifth cannot be stacked back to the start. So step back: cut the octave into N equal parts, and make the fifth “about right” as a whole number of those steps. The fifth is log₂(3/2) = 0.58496… of an octave, so the question becomes: for which denominator N does some k/N come very close to 0.58496? What logarithms are is explained on the <a href="../../../math/algebra/exponents-logarithms/#step2">exponents and logarithms</a> page. {#ch7.p1}

The standard tool in mathematics for finding good fraction approximations to a number is the **continued fraction**. The procedure for computing one is exactly the same as the <a href="../../../math/arithmetic/number-combinatorics/#step1">Euclidean algorithm</a> for the greatest common divisor: divide 1 by 0.58496…, take the remainder and divide the previous divisor by it, and keep dividing, recording the quotient at each step. The expansion of log₂(3/2) is [0; 1, 1, 2, 2, 3, 1, 5, 2, 23, …]; truncating it in turn gives 1/2, 3/5, 7/12, 24/41, 31/53..., and the denominator 12 is among them. Continued fractions also show which number is hardest to approximate; see <a href="../../../math/arithmetic/is-the-golden-ratio-real/#ch2">Golden Ratio and Fibonacci Sequence in Nature, chapter 2</a>. {#ch7.p2}
:::

::: prose ch7-2
### Cutting the octave into N parts {#ch7.model.title}

Drag N. The gold dot shows how far, in cents, the best fifth of that division is from the pure fifth; the blue dot shows how far the best major third is from the pure major third (5:4); a gold dot with a ring marks a “record”: no division smaller than it has a fifth this accurate. Choose an interval and press “Listen”: first you hear the N-equal version, then the pure-tuning version. Notice whether there are slow wobbles in the first. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Error of the fifth and major third when the octave is cut into N equal parts: horizontal axis is N, vertical axis is error in cents
ch7.leg.fifth: Fifth error
ch7.leg.third: Major third error
ch7.leg.record: Record for the fifth
ch7.ctl.n: Octave cut into how many parts
ch7.ctl.which: Which interval to hear
ch7.which.fifth: Fifth
ch7.which.third: Major third
ch7.read.fifth: Best fifth (steps · error)
ch7.read.third: Best major third (steps · error)
ch7.read.beat: Beat of this interval on C4
ch7.read.now: Now sounding
:::

::: prose ch7-3
Counting from 1, the values of N at which the fifth's error sets a new record are 1, 2, 3, 5, 7, 12, 29, 41, 53. Of these, 1, 2, 5, 12, 41 and 53 are denominators from the continued fraction truncations, while 3, 7 and 29 are the “intermediate fractions” lying between them. The 12-equal fifth is off by only −1.96 cents; to get more accurate you would have to jump to 29, 41 or 53 keys. The 53-equal fifth is off by only −0.07 cents and its major third by −1.41 cents: almost perfect, but 53 keys to the octave cannot be played. There is one more thing that looks like coincidence: each fifth of 12-equal is 1.955 cents flat, and 12 of them add up to −23.46 cents, exactly the Pythagorean comma of the previous chapter. **Twelve-tone equal temperament is simply the scheme of spreading that small gap evenly over the twelve fifths.** {#ch7.p3}

Now look at the blue dots. The 12-equal major third is 13.69 cents sharp, much further off than the fifth. The 19-equal third is better (−7.37), but its fifth is off by −7.22; the 31-equal third is almost pure (+0.78), but its fifth is −5.18. No small N makes both fifths and thirds good. 12 is a compromise: few keys, a very accurate fifth, a tolerable third. The cost of this compromise can be heard in the next chapter. {#ch7.p4}

This only looks at the fifth and the major third. When choosing a real tuning, people also care about the minor third, the seventh, whether you can freely change key, whether instruments are easy to build, and the scores that already exist. Other divisions are also used: for example, Arabic music theory often notates with 24 equal steps (see chapter 9). {#ch7.limit .take}
:::

::: strings
ch7.btn.play: ▶ Equal divisions first, then just
ch7.unit.iv: {k} steps · {e} cents
ch7.now.edo: {n}-equal
ch7.now.just: Just intonation
ch7.cv.x: Octave cut into how many parts
ch7.cv.y: Error (cents)
ch7.say.record: {n}-equal is a <em>record</em>: its fifth takes {k} steps, off by {fe} cents, more accurate than any smaller division. Its major third takes {j} steps, off by {te} cents.
ch7.say.tie: {n}-equal: its fifth takes {k} steps, off by {fe} cents, exactly the same as the fifth of {prev}-equal ({n} is a multiple of {prev}, so every note of {prev}-equal is here too), and no more accurate. Its major third takes {j} steps, off by {te} cents.
ch7.say.norecord: {n}-equal: its fifth takes {k} steps, off by {fe} cents, which is worse than {prev}-equal ({pe} cents). Its major third takes {j} steps, off by {te} cents.
:::

::: prose ch8
Twelve-tone equal temperament makes every key equally usable, at the cost of no interval other than the octave being pure; the major third is off the most, and in sustained chords you hear a slow beating. {#ch8.law .law}

Twelve-tone equal temperament divides the octave into 12 equal parts; the frequency ratio between adjacent keys is the 12th root of 2, about 1.05946. Zhu Zaiyu gave its exact value in 1584; Stevin, a little later in Europe, also calculated it (who was first is disputed among historians). Its benefit can be said in one sentence: **every key is equally good**. Play the same tune from any starting key and it sounds only higher or lower overall; the relationships between the tonic, dominant and subdominant chords (<a href="../../../math/applied/music-theory/#step2">chord function and cadences</a>) are also exactly the same in every key, so modulation is unrestricted. {#ch8.p1}

The cost is also a single sentence: apart from the octave, **no interval is pure**. The comparison is with **just intonation**: with C as the tonic, each note is set using simple ratios such as 5:4 and 3:2. Just intonation is clean in C major but goes wrong as soon as you change key. The following shows why. {#ch8.p2}
:::

::: strings
dg7.aria: Enlarged comparison of three intervals in twelve-tone equal temperament and just intonation: major third, minor third and fifth
dg7.M3: Major third
dg7.M3d: equal temperament 13.69 cents wide
dg7.m3: Minor third
dg7.m3d: equal temperament 15.64 cents narrow
dg7.p5: Fifth
dg7.p5d: equal temperament 1.96 cents narrow
dg7.just: Just
dg7.et: Equal temperament
dg7.cap: Each row enlarges a 40-cent-wide stretch around one interval: the green line is just intonation (5:4, 6:5, 3:2), the white line is equal temperament (4, 3 and 7 semitones, that is 400, 300 and 700 cents). The three rows are drawn at the same scale. The thirds differ a lot; the fifths nearly coincide.
:::

::: prose ch8-2
### Major triads on the twelve keys {#ch8.model.title}

Choose a tuning. The bar chart shows, for the major triad rooted on each key, how many cents the major third (blue) and the fifth (gold) are away from pure. Drag “Root” to change key, and press “Listen” to play the chord. The small chart below draws the loudness rise and fall of the two pairs of clashing partials, the third (blue) and the fifth (gold): each swelling is one beat. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria1: Bar chart of the errors of the major third and fifth in the major triads on the twelve keys
ch8.leg.third: Major third error
ch8.leg.fifth: Fifth error
ch8.model.aria2: Loudness rise and fall of two pairs of clashing partials in a major triad, horizontal axis two seconds
ch8.ctl.sys: Tuning
ch8.sys.et: Twelve-tone equal temperament
ch8.sys.just: Just intonation (C-based)
ch8.sys.pyth: Pythagorean tuning (C-based)
ch8.ctl.key: Root
ch8.ctl.reg: Register
ch8.reg.low: Low (from C3)
ch8.reg.mid: Middle (from C4)
ch8.read.terr: Major third error
ch8.read.ferr: Fifth error
ch8.read.tbeat: Beat of the third
ch8.read.fbeat: Beat of the fifth
:::

::: prose ch8-3
The differences between equal temperament and just intonation for each interval are as follows (in cents; a positive number means equal temperament is wider than just): {#ch8.p3}
:::

::: prose ch8-4
The pattern is clear: the fifth and fourth are off by only 1.96 cents, barely audible (how small a difference can be detected depends on the ear's discrimination threshold; the method of measuring it is in <a href="../../../psychology/cognition/signal-detection/#step3">signal detection theory</a>). The major third, minor third, major sixth and minor sixth are off by 13 to 16 cents, and that is the main cost of equal temperament. Play a C major triad in the middle register and the third's pair of partials beats about 10.4 times a second; drop it an octave to C3 and it is 5.2 times a second, slow enough to count. The fifth on C4 beats only 0.89 times a second. The next time you hear a chord held on the piano, listen for that faint shimmer: that is these 13.69 cents. {#ch8.p4}

Just intonation is shown here in just one common arrangement (B♭ taken as 9:5); with another arrangement, the “bad keys” would be in different places. Historically there were many tunings between just and equal temperament, which are not covered here. Beat rates are calculated from ideal whole-number partials; the partials of real piano strings are slightly stretched, so the actual beat rates will differ somewhat. {#ch8.limit .take}
:::

::: strings
ch8.btn.play: ▶ Hear this major triad
ch8.cv.x: Root
ch8.cv.y: Error (cents)
ch8.cv.t: Time (s)
ch8.say.et: In equal temperament, the {key} major triad is the same as any other key: its major third is <em>{te} cents</em> off and its fifth {fe} cents off. In this register, the pair of partials forming the third (the 5th partial of the root and the 4th of the third) beats {tb} times a second, and the pair forming the fifth beats {fb} times a second.
ch8.say.just.pure: In just intonation the {key} major triad is pure: the third and fifth are exactly 5:4 and 3:2, and neither pair of partials beats.
ch8.say.just.near: In just intonation the {key} major triad is nearly pure: the major third is {te} cents off and the fifth {fe} cents off.
ch8.say.just.off: In just intonation the {key} major triad has a major third <em>{te} cents</em> off and a fifth {fe} cents off. The third beats {tb} times a second, worse than in equal temperament.
ch8.say.just.wolf: In just intonation the {key} major triad has a fifth <em>{fe} cents</em> off, beating {fb} times a second. Such a fifth has a nickname: the “wolf fifth”.
ch8.say.pyth.pure: The {key} major triad in Pythagorean tuning is pure.
ch8.say.pyth.near: The {key} major triad in Pythagorean tuning is surprisingly clean: the major third is only {te} cents off, and the fifth is pure. This “third” is in fact reached by going back eight fifths (downward), and it happens to come close to 5:4.
ch8.say.pyth.off: The {key} major triad in Pythagorean tuning has a pure fifth, but its major third is <em>{te} cents</em> off (81:64, wider than 5:4), beating {tb} times a second.
ch8.say.pyth.wolf: The {key} major triad in Pythagorean tuning runs into the <em>wolf fifth</em>: its fifth is {fe} cents off, short by exactly one Pythagorean comma, beating {fb} times a second.
ch8.table.cap: Twelve-tone equal temperament compared with just intonation
ch8.table.iv: Interval
ch8.table.ratio: Ratio
ch8.table.just: Just
ch8.table.et: Equal temperament
ch8.table.diff: Difference
:::

::: prose ch9
Roughness explains part of why simple whole-number ratios are smoother; whether people like consonant intervals is largely learned. Western harmony is not a law of nature. {#ch9.law .law}

Chapters 1 to 8 form one clear physical chain: partials, coincidence, beats, roughness, valleys, the fifth, twelve. But “sounds good” is a human judgement. Below are the limits of this explanation, each with a confidence level. {#ch9.p1}

- <span class="tag h">Fairly confident</span>Two frequencies that are very close together produce beats and a feeling of roughness, and roughness first rises and then falls as the difference in frequency grows (Plomp and Levelt, 1965). For a timbre with whole-number partials, the valleys of roughness fall on simple whole-number ratios; this is a mathematical result. {#ch9.c1}
- <span class="tag h">Fairly confident</span>Two notes with a simple whole-number ratio, sounding together, are more easily heard as “one sound”. McPherson and colleagues found in 2020 that the Tsimane' people (who live in the Bolivian Amazon and have hardly heard Western music) do the same: octaves fuse most easily, followed by fifths and fourths. But how much notes fuse does not predict whether a person finds them pleasant. {#ch9.c2}
- <span class="tag m">Contested</span>Do consonant intervals sound comfortable mainly because they are free of roughness, or because their partials as a whole line up in whole-number multiples and sound like one note (“harmonicity”)? McDermott, Lehr and Oxenham (2010) measured individual differences: how much a person prefers consonant chords is related to how much they prefer a whole-number spectrum, and not stably related to how much they dislike beats; the more years someone has played an instrument, the stronger this preference. Roughness may be only part of the story. {#ch9.c3}
- <span class="tag m">Contested</span>Is the preference for consonance innate? McDermott and colleagues (2016) found that the Tsimane' gave consonant chords, dissonant chords and vocal harmonies equally high “pleasantness” scores; but they, like Westerners, dislike rough sounds, and they can tell the two kinds of chord apart. Residents of Bolivian towns show a preference, but a weaker one than Americans. The authors' conclusion: this preference most likely comes from long exposure to a particular kind of music. That shows the preference is not something everyone has; it does **not** show that hearing is unrelated to physics. It also studied only one group. {#ch9.c4}
- <span class="tag l">Not answered here</span>Why a piece of music moves us. Melody, rhythm, expectation and surprise, lyrics, memory and occasion are not in these models. {#ch9.c5}

The world's music is far more than twelve-tone equal temperament. Javanese gamelan's slendro scale has five roughly equally spaced notes to the octave, and each gamelan is tuned slightly differently. Arabic maqam music has “neutral” intervals between a semitone and a whole tone; notation often uses 24 equal steps, but actual pitches are passed down orally and are not strictly 24-equal. These traditions each have their own logic; they are not “Western scales that were not tuned properly”. {#ch9.p2}

So what this page can responsibly say is: **on instruments whose partials are whole-number multiples, intervals with simple whole-number ratios have the least roughness and fuse most easily; if you want to make the fifth accurate using as few equal keys as possible, twelve equal divisions is the best way.** Whether these intervals sound good to you also depends on what you grew up listening to. {#ch9.p3}
:::

::: prose ch10
Everything on this page can be checked by ear: find the beats, count them, change the register. {#ch10.law .law}

The next time you face an instrument or a chord, you can ask three questions: {#ch10.p1}

{.plain .qs}
1. **Where are its partials?** Strings, pipes and voices have whole-number multiples; bells, gongs and metal plates do not. The partials decide which intervals are smooth (chapters 1 and 5). {#ch10.q1}
2. **Where do its partials collide?** Partials that are just a little off from coinciding beat; the slower the beat, the closer to pure (chapters 2, 3 and 8). {#ch10.q2}
3. **What is the listener used to?** Physics gives roughness and fusion; whether we like them also depends on culture and experience (chapter 9). {#ch10.q3}

Three small experiments you can do straight away: {#ch10.p2}

- **Tune a guitar by the beats.** Hold the 5th fret of the 6th string and pluck it together with the open 5th string. The closer the two notes, the slower the “wah-wah”; turn the tuning peg until the wobble stops. {#ch10.t1}
- **Count beats on a piano.** Hold C and E in the octave below middle C, and listen for the faint shimmer in the sound, counting how many times a second; then hold C and G, which shimmers much more slowly. This page's models give 5.2 and 0.44 times a second; a real piano will differ somewhat. {#ch10.t2}
- **Don't crowd the bass.** Press C and E together in the lowest octave of the piano, then play the same two notes in the middle register: the same interval is usually much muddier in the low register (the curve in chapter 3 gives one explanation). {#ch10.t3}

A note is a stack of *partials*; when the partials of two notes sit too close together, they *beat* and *grate*. Add up the roughness, and *simple whole-number ratios* turn into valleys by themselves, though where the valleys fall depends on the *timbre*. Stacking pure fifths to build a scale, you do not get back to the start; cut the octave into *twelve* parts and the fifth is nearly right, the third a compromise, and every key equally usable. As for whether it sounds good, physics only tells half the story. {#ch10.sum .sum tag=div}

Related pages: <a href="../../../physics/waves/standing-wave/">Standing Waves: Nodes, Antinodes, Equations and Examples</a> · <a href="../../../signal/transforms/fourier/">The Fourier Transform · One Interaction at a Time</a> · <a href="../../../physics/waves/sound-waves/">What Is a Sound Wave? Frequency, Wavelength, Speed, Loudness</a> · <a href="../../../physics/waves/resonance/">Resonance · Push in Time and a Small Force Goes a Long Way</a> · <a href="../../../math/applied/music-theory/">Music theory · from intervals to cadences</a> · <a href="../../../math/algebra/exponents-logarithms/">Exponentials &amp; Logarithms · Doubling and the Reverse Question</a> · <a href="../../../physics/waves/interference/">Wave Interference: Constructive vs Destructive, with Examples</a> · <a href="../../../math/arithmetic/number-combinatorics/">Number Theory &amp; Counting · Compute the Structure</a> {#ch10.links style="margin-top:2em"}
:::

::: prose footer
<p>**Models and sources.** Plucked string: the Fourier coefficients of an ideal string, sin(nπβ)/n². Beats: the sum-to-product identity for two sine waves. Roughness: Plomp R, Levelt WJM. Tonal consonance and critical bandwidth. *J Acoust Soc Am* 1965;38:548–560. The formula and constants are taken from W. A. Sethares' dissmeasure routine (d\* = 0.24, s₁ = 0.0207, s₂ = 18.96, b₁ = 3.51, b₂ = 5.75, each pair weighted by the smaller amplitude) and his book *Tuning, Timbre, Spectrum, Scale*. Metal bar: Euler–Bernoulli beam with both ends free, cos x · cosh x = 1. Pitch A4 = 440 Hz (ISO 16).</p><p>**Studies.** Oxenham AJ. Pitch perception. *J Neurosci* 2012;32:13335–13338 (missing fundamental). McDermott JH, Lehr AJ, Oxenham AJ. Individual differences reveal the basis of consonance. *Curr Biol* 2010;20:1035–1041. McDermott JH, Schultz AF, Undurraga EA, Godoy RA. Indifference to dissonance in native Amazonians reveals cultural variation in music perception. *Nature* 2016;535:547–550. McPherson MJ et al. Perceptual fusion of musical notes by native Amazonians suggests universal representations of musical intervals. *Nat Commun* 2020;11:2786. Marjieh R, Harrison PMC, Lee H, Deligiannaki F, Jacoby N. Timbral effects on consonance disentangle psychoacoustic mechanisms and suggest perceptual origins for musical scales. *Nat Commun* 2024;15:1482, doi:10.1038/s41467-024-45812-z (checked 2026-12-02). The history of Zhu Zaiyu, Stevin, slendro, Arabic maqam and the three-part loss-and-gain method follows the corresponding Wikipedia entries (checked 2026-11-11); Zhu Zaiyu's 1584 date was cross-checked against other secondary sources on 2026-12-02.</p><p>This page was written by an AI. All cents, ratios and beat rates are calculated live by the models on the page. The models are simplifications; parameters (number of partials, the 0.88× falloff per partial, the choice of fundamental) were chosen to make the phenomena visible, not measured from any real instrument.</p> {#footer .wrap tag=div}
:::

::: strings
u.hz: {v} Hz
u.ms: {v} ms
u.cents: {v} cents
u.perSec: {v} per second
list.sep: ", "
iv.m2: minor 2nd
iv.M2: major 2nd
iv.m3: minor 3rd
iv.M3: major 3rd
iv.p4: perfect 4th
iv.tt: tritone
iv.p5: perfect 5th
iv.m6: minor 6th
iv.M6: major 6th
iv.m7: minor 7th
iv.M7: major 7th
iv.p8: octave
dip.ratio: {p}/{q} ({c})
dip.raw: {c} cents
:::
