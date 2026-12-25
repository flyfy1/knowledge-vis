---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Sampling and aliasing steps"
pageTitle: "The Sampling Theorem and Aliasing"
tagline: "Why do wheels spin backwards on video, and why does a recording need more than forty thousand numbers a second? One rule answers both: sample at more than twice the highest frequency, or high frequencies pass themselves off as low ones and cannot be told apart afterwards."
foot: "Sampling and Aliasing · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Nyquist Sampling Theorem and Aliasing, with Examples"
category: "Signals & Systems"
stage: "University"
langLabel: "Language"
dirCW: "clockwise"
dirCCW: "anticlockwise (backwards)"
dirStill: "standing still"
dirEdge: "exactly half a turn, so no direction can be told"
one1: "Show one candidate"
c4a: "Spectrum of the signal (frequency in kHz, relative size)"
s7ro: "A {f} Hz tone sampled {fs} times a second: you hear {fa} Hz. {note}"
s7same: "It is below {ny} Hz, so the pitch is unchanged."
s7alias: "It is above {ny} Hz, so it folds into a false tone."
s7zero: "A {f} Hz tone sampled {fs} times a second: every sample falls on a zero of the sine wave, so you hear nothing."
s7m: "One pixel kept out of every {m}. {state}{blur}"
s7mok: "Each stripe period still gets exactly 2 samples: the boundary case, and the stripes can still be made out."
s7mgone: "Every sample falls on the same part of a stripe, so the stripes turn into one flat shade."
s7mfake: "Each stripe period gets fewer than 2 samples, so the 4-pixel stripes turn into false stripes {p} pixels wide."
s7blur: " Before pixels are dropped, a {w} × {w} average is applied twice: the stripes keep only {c}% of their contrast, while the large light and dark areas survive."
:::

## What are sampling and aliasing? Why do wheels spin backwards on video? {#step0 h2=h0t pre=1}

::: strings
nav0: "What it is"
:::

::: html step0-1
k0: "What it is"
:::

**Sampling** records the value of a signal at fixed intervals; the number of records per second is the **sampling rate** fₛ. The **sampling theorem** says that if a signal contains no frequency above B, samples taken at a rate fₛ > 2B determine it completely (<a class="xlink" href="https://en.wikipedia.org/wiki/Nyquist%E2%80%93Shannon_sampling_theorem" rel="noopener">Wikipedia</a>). Sample too slowly and a high frequency leaves exactly the same samples as some low one. That is **aliasing**. {#x0p1 .explain}

**Worked example:** a wheel with 5 spokes turns 4.6 times a second, so 4.6 × 5 = 23 spokes pass the top each second. On video at 24 frames a second those 23 look like 23 − 24 = −1, so the wheel seems to turn **backwards** at 1/5 = 0.2 turns a second. {#x0p2 .explain}

Try it: film a single spoke {#x0h3 .sub tag=h3 i18n=text}

Here the sampling rate is the 24 frames per second of film. The wheel starts with a single spoke and turns at f revolutions per second (clockwise is positive). Between two frames the spoke really moves 360°·f/f<sub>s</sub>, but a photo cannot show how many whole turns happened in between, so the eye joins two frames by the **shortest** rotation: the angle left after removing whole turns, between −180° and 180°. {#s0e .explain}

::: html step0-2
c0a: "Film frames: where the spoke is in each frame"
c0b: "Speed seen on film vs true speed (rev/s)"
s0lgSpoke: "Spoke in the current frame"
s0lgTrail: "Earlier frames (fainter = older)"
s0lgLine: "Speed seen on film (model)"
s0lgDot: "Speeds you tried"
nSlider0: "Number of spokes"
fSlider0: "True speed f (rev/s)"
play0: "Play 1 second of film (24 frames, slowed)"
reset0: "Clear tried speeds"
:::

What to watch: drag f to 24 first. The spoke is back in the same place every frame, so the wheel stands still on film. Then try 25 and 23: one creeps forwards, the other creeps backwards. Stay at 23 and press Play to see one second of 24 frames: the wheel really turns 23 times, yet the picture slips back by one turn. The white dots in the "speed seen on film" chart are the speeds you tried; they all lie on the same sawtooth, and the on-film speed returns to 0 every 24 rev/s. Last, set 5 spokes and f = 4.6 to check the worked example above: the more spokes, the lower the speed at which the wheel starts to run backwards. {#s0hint .hint i18n=text}

::: strings
s0readout: "True {f} rev/s → the spoke really turns {step}° per frame; after removing whole turns ({k}), {app}° remain → on film it looks {dir} at {fa} rev/s."
s0many: "True {f} rev/s × {N} spokes = {rate} spokes past the top each second; take away {k} × 24 and {left} a second remain, divided by {N} → on film it looks {dir} at {fa} rev/s."
s0play: "Frame {m}/24: the wheel has really turned {tr} revolutions; on film it seems to have turned {ap}."
:::

## Why does aliasing happen? Different waves, the same samples {#step1 h2=h1t pre=1}

::: strings
nav1: "Same samples"
:::

::: html step1-1
k1: "Same samples"
:::

Because nothing records what happens between samples. Two waves whose frequencies differ by a whole number of sampling rates turn a whole number of extra times between samples, and agree again at every sampling instant. {#x1p1 .explain}

The signal is cos(2πft) with t in seconds. The sampling rate is f<sub>s</sub> = 8 Hz (hertz = cycles per second), so the samples are x[n] = cos(2πf·n/f<sub>s</sub>), where n is an integer index and sample n sits at t = n/f<sub>s</sub> seconds. Replace f by f + k·f<sub>s</sub> for any integer k: at each sampling instant the phase (how far round its cycle the wave is) gains 2π·k·n, a whole number of turns, so every sample is unchanged. Such frequencies are **aliases** of each other. Cosine does not care about the sign of its argument, cos(−θ) = cos θ, so we write |f + k·f<sub>s</sub>|. {#s1e .explain}

::: html step1-2
c1: "Signal, candidate and samples over 1 s (fₛ = 8 Hz)"
s1lgOrig: "Signal cos(2πft)"
s1lgCand: "Candidate cos(2π|f + k·8|t)"
s1lgAll: "Other candidates"
s1lgDot: "Samples (one every 1/8 s)"
fSlider1: "Signal frequency f (Hz)"
kSlider1: "Candidate k (candidate frequency |f + k·8|)"
all1: "Overlay all 5 candidates (k = −2…2)"
:::

What to watch: keep f = 3 Hz and drag k from −2 to 2. The orange candidate becomes 13, 5, 3, 11 and 19 Hz, yet it passes through exactly the same white dots every time; the gap at the samples stays 0 while the largest gap along the curves is big, so these really are different signals. Then press Overlay: all 5 curves meet at each white dot. {#s1hint .hint i18n=text}

::: strings
s1readout: "Candidate frequency |{f} + {k}×8| = {g} Hz. Largest gap between the curves at the 9 samples = {d0}; largest gap anywhere along the curves (between the samples) = {d1}. The lowest alias of this set of samples is {low} Hz."
s1self: " (k = 0 is the signal itself.)"
:::

## How do you calculate the alias frequency? The folding formula {#step2 h2=h2t pre=1}

::: strings
nav2: "Alias frequency"
:::

::: html step2-1
k2: "Alias frequency"
:::

Find the multiple of the sampling rate nearest to f and take the size of the difference: **fₐ = |f − k·fₛ|**. For a 30 kHz tone sampled at 44.1 kHz the nearest multiple is 1 × 44.1, so fₐ = |30 − 44.1| = **14.1 kHz**, a false tone you can hear. {#x2p1 .explain}

A frequency f and every |f − k·f<sub>s</sub>| leave the same samples. A digital system can only read them as the lowest one (which is also what <a href="#step3">ideal reconstruction</a> produces), called the **apparent frequency** f<sub>a</sub>: find the multiple of f<sub>s</sub> nearest to f and take the size of the difference. That puts f<sub>a</sub> between 0 and **f<sub>s</sub>/2**, the **Nyquist frequency**: only frequencies below it are recorded faithfully. Think of the frequency axis as a paper strip folded back and forth every f<sub>s</sub>/2; wherever f lands, read off where it sits on the first panel. {#s2e .explain}

::: html step2-2
c2: "Apparent frequency fₐ against true frequency f (kHz)"
s2lgLine: "Apparent frequency fₐ (model)"
s2lgBand: "0…fₛ/2: the faithfully recorded range"
s2lgDot: "Frequencies you tried"
rateSlider: "Sampling rate fₛ (kHz)"
fSlider2: "True frequency f (kHz)"
check: "Check"
:::

What to watch: keep fₛ = 44.1 kHz and drag f slowly from 0 to 60. fₐ rises with it, turns back down at 22.05 kHz, reaches 0 at 44.1 kHz and climbs again. Each f you visit leaves a dot. Then pick another fₛ: the turning points move with fₛ/2 while the zigzag keeps its shape. {#s2hint .hint i18n=text}

::: html step2-3
quizPrompt: "Quick check: sampling at 48 kHz, what does a 40 kHz ultrasonic interference turn into?"
quizA: "40 kHz: ultrasound is high, so it stays as it is"
quizB: "8 kHz: it becomes an audible tone"
quizC: "24 kHz: it lands on the Nyquist frequency"
:::

::: strings
correct: "Right. |40 − 48| = 8 kHz, squarely in the audible range. Set fₛ to 48 and f to 40 to confirm."
wrong: "Not quite: find the multiple of 48 kHz closest to 40 kHz, then take the difference. Set fₛ to 48 and f to 40 to confirm."
s2readout: "f = {f} kHz, fₛ = {fs} kHz: the nearest multiple is {k} × {fs} = {kfs} kHz, a difference of {g} kHz → apparent frequency fₐ = {fa} kHz. The Nyquist frequency is {ny} kHz; {state}"
s2below: "f is below it, so the samples record f faithfully."
s2above: "f is above it, so it is folded into a false frequency."
s2at: "f sits exactly on it, the boundary, where amplitude and phase get mixed up."
:::

## The sampling theorem: can samples give the original signal back? {#step3 h2=h3t pre=1}

::: strings
nav3: "Nyquist condition"
:::

::: html step3-1
k3: "Nyquist condition"
:::

Yes, on two conditions: you know the highest frequency B in advance, and the sampling rate is **strictly more** than 2B. The threshold 2B is the **Nyquist rate** and belongs to the signal; fₛ/2 is the **Nyquist frequency** and belongs to the sampler. Exactly twice is not enough: the samples may all fall on zeros, and amplitude and phase cannot be separated. Sample a 5 Hz cosine at 10 Hz, for example: amplitude 1 with phase 60° and amplitude 0.5 with phase 0° leave exactly the same samples. {#x3p1 .explain}

**Ideal (Shannon) reconstruction** places a sinc pulse sinc(f<sub>s</sub>t − n) at sample n, scales it by the sample value and adds them all up. sinc(u) = sin(πu)/(πu) equals 1 at its own sample and 0 at every other sample, so the result passes through every sample, and it contains only frequencies below f<sub>s</sub>/2. Hence: if you know in advance that the signal has no frequencies at or above f<sub>s</sub>/2 (a known **bandlimit**), the reconstruction is the original; otherwise it is the lowest alias. Here f<sub>s</sub> = 10 Hz, the signal is cos(2πft + φ) with phase φ, and only the 420 samples n = −200…219 are used, so a small truncation error remains. For whether a CD or a vinyl record is more accurate, see [[how-vinyl-records-work#ch9|How Do Vinyl Records Work?, chapter 9]]. {#s3e .explain}

::: html step3-2
c3: "Original, samples and ideal reconstruction (0–2 s, fₛ = 10 Hz)"
s3lgOrig: "Original signal"
s3lgRec: "Ideal reconstruction (420 samples)"
s3lgDot: "Samples (one every 0.1 s)"
fSlider3: "Signal frequency f (Hz)"
phSlider3: "Phase φ (degrees)"
:::

What to watch: keep φ = 0. Park f at 3 Hz and the cyan reconstruction covers the grey original. Drag to 7 Hz: the cyan curve becomes a slow 3 Hz wave (far from the original, almost on top of the predicted alias). Drag to 5 Hz and then move φ: at φ = 90° every sample is 0 and the reconstruction is a flat line. Over the whole slider range the gap to the prediction stays below 0.013, largest at the 5 Hz boundary. Back at 3 Hz, switch on “Straight lines”: joining the dots does not give the original wave. The theorem is about rebuilding with sinc pulses. {#s3hint .hint i18n=text}

::: strings
lines3: "Straight lines"
s3lines: "Orange joins the dots with straight lines: typical gap to the original {el}, against {e0} for the ideal reconstruction."
s3tiny: "less than 0.001"
s3lgLines: "dots joined by straight lines"
s3readout: "f = {f} Hz, φ = {ph}° → the reconstruction is a {fa} Hz cosine with amplitude {amp} and phase {rph}°. Typical gap (RMS) to the original: {e0}; to the wave predicted by folding: {e1} (truncation error only). {note}"
s3below: "f is below 5 Hz: the reconstruction is the original."
s3above: "f is above 5 Hz: the reconstruction is an alias, not the original, and folding flips the sign of the phase."
s3edge: "f is an odd multiple of 5 Hz: the samples are just cos φ·(−1)ⁿ, amplitude and phase are mixed together, and only cos φ of the amplitude comes back."
s3zero: "f is a multiple of 10 Hz: every sample is the same, so the reconstruction is a flat line at height cos φ."
:::

## Aliasing in the frequency domain: a copy of the spectrum every fₛ {#step4 h2=h4t pre=1}

::: strings
nav4: "Spectral copies"
:::

::: html step4-1
k4: "Spectral copies"
:::

Sampling repeats the original spectrum every fₛ. Above 2B there are gaps between the copies and the original is intact; below 2B neighbouring copies overlap. {#x4p1 .explain}

A real signal holds many frequencies, which together make up its **spectrum** (the size of each frequency component; [[fourier#step5|Fourier transform: the spectrum view]]). Since f and f + k·f<sub>s</sub> leave the same samples, the sampled spectrum is the original spectrum copied every f<sub>s</sub> and summed. The **bandwidth** B is the signal's highest frequency, and the spectrum is drawn as a triangle on −B…B (negative and positive frequencies mirror each other; they are two halves of the same cosines). If f<sub>s</sub> ≥ 2B the copies do not overlap and only the original lives in −f<sub>s</sub>/2…f<sub>s</sub>/2. If f<sub>s</sub> &lt; 2B, the tails of the neighbouring copies reach in and pile onto the original. That is **aliasing** in the spectrum: once added, the pieces can no longer be told apart. {#s4e .explain}

::: html step4-2
c4b: "After sampling: a copy every fₛ, all added up"
s4lgOrig: "Original spectrum (k = 0)"
s4lgCopy: "Copies (k ≠ 0)"
s4lgSum: "Sum of all copies"
s4lgOver: "Where copies overlap"
s4lgBand: "The band −fₛ/2…fₛ/2"
bSlider: "Signal bandwidth B (kHz)"
fsSlider4: "Sampling rate fₛ (kHz)"
:::

What to watch: keep B = 6 kHz and drag fₛ down from 24. The copies close in, touch end to end at fₛ = 12 kHz (= 2B), and below that a pink overlap appears and the percentage starts climbing. Then hold fₛ and drag B: it is the same story, because all that matters is whether fₛ or 2B is larger. {#s4hint .hint i18n=text}

A single 30 kHz tone works the same way: it has lines at −30 and 30 kHz, copied every 44.1 kHz, and the one at −30 + 44.1 = 14.1 kHz lands inside 0 to 22.05 kHz. {#x4p9 .explain}

::: strings
s4readout: "fₛ = {fs} kHz, 2B = {tb} kHz: {state}. Copy area reaching into −fₛ/2…fₛ/2 is {pct}% of the original spectrum's area{theory}."
s4gap: "a gap of {gap} kHz between copies, no overlap"
s4touch: "the copies just touch, no overlap"
s4lack: "{lack} kHz short of 2B, so the copies overlap"
s4theory: " (for a triangular spectrum with B ≤ fₛ ≤ 2B this is (1 − fₛ/2B)², also {th}%)"
:::

## How do you prevent aliasing? Low-pass filter before sampling {#step5 h2=h5t pre=1}

::: strings
nav5: "Anti-alias filter"
:::

::: html step5-1
k5: "Anti-alias filter"
:::

Raise the sampling rate, or push down everything above fₛ/2 with an **anti-aliasing filter** **before** sampling (<a class="xlink" href="https://en.wikipedia.org/wiki/Anti-aliasing_filter" rel="noopener">Wikipedia</a>). Filtering afterwards is too late: the false frequency has already been added to the real ones and cannot be separated. {#x5p1 .explain}

Picture a recording (a simulated set-up): the wanted 5 kHz tone plus 30 kHz ultrasound leaking from a switching power supply, sampled at f<sub>s</sub> = 44.1 kHz. By the <a href="#step2">folding formula</a> the 30 kHz lands at |30 − 44.1| = 14.1 kHz, right inside human hearing (roughly 20 Hz–20 kHz). The filter is an N-th order **Butterworth low-pass**: its gain (output amplitude ÷ input amplitude) is |H(f)| = 1/√(1 + (f/f<sub>c</sub>)<sup>2N</sup>), where f<sub>c</sub> is the **cutoff frequency**, and a larger N falls more steeply beyond f<sub>c</sub> ([[frequency-response#step2|Frequency response: reading a gain curve]]). Gain is shown in **dB**: 20·log₁₀|H|, where 0 dB passes unchanged, −20 dB leaves 1/10 of the amplitude and −40 dB leaves 1/100. {#s5e .explain}

::: html step5-2
c5a: "Filter gain (dB) and the frequencies that matter (kHz)"
c5b: "What is left in 0–22.05 kHz after sampling (dB)"
s5lgGain: "Filter gain (dB)"
s5lgHear: "Hearing range 0–20 kHz"
s5lgWant: "Wanted 5 kHz tone"
s5lgHum: "30 kHz interference / the 14.1 kHz ghost it folds into"
s5lgLine: "Dashed: fₛ/2 = 22.05 kHz and 24.1 kHz"
fcSlider: "Cutoff frequency (kHz)"
nSlider: "Filter order N"
:::

What to watch: leave the cutoff at 20 kHz and drag N from 1 to 10. The gain curve steepens, the pink dot at 30 kHz sinks and the ghost in the "what is left after sampling" chart shrinks, while the wanted 5 kHz tone barely changes. Now look at the dashed line at 24.1 kHz: between 20 and 24.1 kHz there is only a 4.1 kHz transition band, and even N = 10 pushes it down by only about 16 dB. Lowering the cutoff buys more attenuation at the cost of dulling the treble near 20 kHz. Why 24.1 and not 22.05? Anything between 22.05 and 24.1 kHz folds to between 20 and 22.05 kHz, which people cannot hear; only above 24.1 kHz does it fold into the audible range. That narrow gap is the room 44.1 kHz leaves for the filter (this is a bandwidth budget, not the history of the number). {#s5hint .hint i18n=text}

::: strings
s5tiny: "less than 0.01 dB"
s5by: "{w} dB"
s5readout: "Cutoff {fc} kHz, N = {N}: the 5 kHz tone changes by {w}; the 30 kHz interference is pushed to {h} dB and then folds to 14.1 kHz. At 20 kHz (the top of hearing) the loss is {e} dB; at 24.1 kHz the filter manages only {s} dB, and anything between 24.1 and 64.1 kHz folds into 0–20 kHz."
:::

## How do you choose a sampling rate? Common rates compared {#step8 h2=h8t pre=1}

::: strings
nav8: "Choosing a rate"
:::

::: html step8-1
k8: "Choosing a rate"
:::

::: html step8-2
x8l1i0: "<strong>Decide the highest frequency B you want to keep.</strong> Telephone speech keeps up to about 3.4 kHz; human hearing reaches roughly 20 kHz."
x8l1i1: "<strong>Work out the limit 2B.</strong> Speech needs more than 6.8 kHz, music more than 40 kHz."
x8l1i2: "<strong>Leave room for the filter.</strong> Telephones use 8 kHz, which leaves 0.6 kHz between 3.4 and 4 kHz; CDs use 44.1 kHz, which leaves 2.05 kHz between 20 and 22.05 kHz (<a class=\"xlink\" href=\"https://en.wikipedia.org/wiki/44,100_Hz\" rel=\"noopener\">Wikipedia</a>)."
:::

::: html step8-3
x8t2r0a: "Sampling rate fₛ"
x8t2r0b: "Nyquist frequency fₛ/2"
x8t2r0c: "Typical use"
x8t2r0d: "A 5 kHz tone becomes"
x8t2r1c: "Telephone speech"
x8t2r1d: "3 kHz (aliased)"
x8t2r2c: "Internet calls (wideband speech)"
x8t2r2d: "5 kHz"
x8t2r3c: "Audio CD"
x8t2r3d: "5 kHz"
x8t2r4c: "Video and professional audio"
x8t2r4d: "5 kHz"
x8t2r5c: "Some professional recording"
x8t2r5d: "5 kHz"
:::

Uses follow <a class="xlink" href="https://en.wikipedia.org/wiki/Sampling_(signal_processing)" rel="noopener">Wikipedia: Sampling</a>. The last column assumes no filter before sampling. For how sound, pictures and text become numbers, see [[how-everything-becomes-bits]]; for how much a line can carry each second, see [[how-much-a-wire-can-carry]]. {#x8p3 .explain}

## What does aliasing sound and look like? {#step7 h2=h7t pre=1}

::: strings
nav7: "Hear and see it"
:::

::: html step7-1
k7: "Hear and see it"
:::

In sound it is a tone at the wrong pitch. In pictures it is broad stripes that were never there, called **moiré** (<a class="xlink" href="https://en.wikipedia.org/wiki/Moir%C3%A9_pattern" rel="noopener">Wikipedia</a>), often seen when photographing a finely striped shirt or a screen. {#x7p1 .explain}

Hear a tone fold down {#x7h2 .sub tag=h3 i18n=text}

::: html step7-2
f7l: "Original frequency (Hz)"
r7l: "Sampling rate"
p7a: "Play the sampled sound"
p7o: "Play the original"
:::

What plays is the samples themselves, sin(2πf·n/fₛ) computed point by point; no low tone is mixed in. Choose 8 kHz, move the frequency from 1000 to 8000 and play it each time: the pitch climbs towards 4000 Hz, then comes back down. At exactly 4000 and 8000 Hz every sample falls on a zero, so you hear nothing. {#x7p3 .explain}

See fine stripes turn into false ones {#x7h4 .sub tag=h3 i18n=text}

::: html step7-3
c7a: "Original: stripes repeating every 4 pixels"
c7b: "After keeping every few pixels (enlarged)"
m7l: "Keep one pixel out of every"
b7off: "Keep pixels directly"
b7on: "Blur first, then keep pixels"
:::

Keeping pixels directly means keeping one in every few; nothing in the program draws broad stripes. Switch to “Blur first, then keep pixels” and the false stripes almost vanish while the bright patch stays, at the cost of the fine stripes. An average is not an ideal low-pass filter, so a trace remains. A watch samples light to count heartbeats, and a swinging arm can make it lock on to the wrong rhythm; see [[what-a-smartwatch-can-measure#ch3|are watch heart rates accurate during exercise]]. {#x7p5 .explain}

## Common questions about sampling and aliasing {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

Is exactly twice the highest frequency enough? {#x9h1 .sub tag=h3 i18n=text}

No, it must be strictly more. Sample a 5 Hz sine at 10 Hz with the first sample on a zero, and every later sample is zero too. {#x9p2 .explain}

Can aliasing be removed after recording? {#x9h3 .sub tag=h3 i18n=text}

In general, no. A false tone at 14.1 kHz and a real one leave exactly the same samples, so the data cannot tell them apart. Only extra knowledge about the original signal can help you guess. {#x9p4 .explain}

What is the difference between sampling and quantization? {#x9h5 .sub tag=h3 i18n=text}

Sampling decides **when** to record; quantization decides **how finely** each value is written down. Too low a sampling rate causes aliasing; too few bits cause rounding errors, heard as noise or distortion. {#x9p6 .explain}

Can you see a wheel turn backwards without a camera? {#x9h7 .sub tag=h3 i18n=text}

Yes. Some fluorescent lamps on a 50 Hz supply flicker 100 times a second, which acts like looking 100 times a second. A similar effect has been reported in steady sunlight (<a class="xlink" href="https://en.wikipedia.org/wiki/Wagon-wheel_effect" rel="noopener">Wikipedia</a>), and there the light is not doing the sampling. {#x9p8 .explain}

## Summary: what can samples tell us? {#step6 h2=h6t pre=1}

::: strings
nav6: "Summary"
:::

::: html step6-1
k6: "Summary"
:::

::: html step6-2
s6fin: "Uniform sampling looks at a signal only at t = n/f<sub>s</sub>. At those instants f and f + k·f<sub>s</sub> differ by whole turns of phase, so they leave the same samples; a digital system reads them as the lowest one, folding the apparent frequency into 0…f<sub>s</sub>/2. If you know beforehand that every frequency is strictly below f<sub>s</sub>/2, ideal reconstruction returns the original; otherwise it returns an alias. In the spectrum, sampling copies the whole spectrum every f<sub>s</sub> and adds the copies, which overlap when f<sub>s</sub> &lt; 2B. Overlaps cannot be undone, so content above f<sub>s</sub>/2 must be filtered out before sampling."
formula: "x[n] = x(n / fₛ)\nf and f + k·fₛ give the same samples → fₐ = |f − k·fₛ| (nearest multiple) ∈ [0, fₛ/2]\nknown f < fₛ/2 ⇒ x(t) = Σₙ x[n]·sinc(fₛ·t − n)\nsampled spectrum = Σₖ X(f − k·fₛ)"
boundary: "Scope: ideal, instantaneous, evenly spaced samples with no quantisation error or clock jitter. Ideal reconstruction needs infinitely many samples and a known bandlimit; the figure uses 420 samples, so there is truncation error. f exactly at fₛ/2 is not enough; it must be strictly below. Bandpass sampling (folding on purpose), rolling-shutter video, and the oversampling plus digital filtering of real converters are not covered here. The 30 kHz interference in the recording example is simulated."
linksTitle: "Where to go next"
lk1: "Fourier transform: splitting a signal into the size of each frequency gives the spectrum that sampling copies →"
lk2: "Z-transform: z = e^(sT) rolls s-plane points 2π/T apart onto the same spot, which is aliasing →"
lk3: "Convolution: blurring a picture is a weighted average of each pixel and its neighbours →"
lk4: "Modulation: multiplying by a cosine shifts the whole spectrum, the same kind of move as sampling's copies →"
:::
