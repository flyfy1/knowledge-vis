---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Standing wave steps"
pageTitle: "Standing Waves"
tagline: "Two identical waves run into each other and the shape stops travelling. Fix the ends and only a ladder of whole-number patterns remains, which is where the notes of strings and pipes come from."
foot: "Standing Waves · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Standing Waves: Nodes, Antinodes, Equations and Examples"
category: "Physics & Circuits"
stage: "High School"
langLabel: "Language"
play: "▶ Play"
pause: "❚❚ Pause"
kindNode: "P is on a node: right now y₁ = {y1} cm and y₂ = {y2} cm, equal and opposite — at every instant — so the sum stays 0. "
kindAnti: "P is on an antinode: its amplitude is the maximum, 2A = 2 cm. "
kindBetween: "P is between a node and an antinode. "
phSame: "It moves in step with the antinode at x = 0: top together, bottom together (an even number of nodes, or none, lies between them)."
phOpp: "It moves opposite to the antinode at x = 0: one is at the top while the other is at the bottom (an odd number of nodes lies between them)."
phNone: "A node does not vibrate, so it has no rhythm to compare."
modeN: "n = {n}"
:::

## What is a standing wave? {#step0 h2=s0t pre=1}

::: strings
nav0: "0 Head-on"
:::

::: html step0-1
s0k: "STEP 0 · TWO WAVES MEET"
:::

A **standing wave** is a wave whose shape stays in place and only rises and falls. It forms when two waves of the same amplitude and frequency travel in opposite directions and add up. Points that never move are called **nodes**; points that swing the most are **antinodes**. Neighbouring nodes are half a wavelength apart. A plucked guitar string is the most familiar example. {#s0a .explain}

Two waves with the same amplitude, wavelength and timing run in from opposite ends. Once they overlap, how does each point of the rope move? First, one wave. Every point of the rope bobs up and down along a sine curve; its largest displacement is the **amplitude** A (here A = 1 cm). At one instant, the distance from one crest to the next is the **wavelength** λ (here λ = 2 m). The time a point takes for one full up-and-down is the **period** T (slowed down to 2 s here; real rope waves are much faster). The right-moving wave is y₁ = A·sin(ωt − kx) and the left-moving one is y₂ = A·sin(ωt + kx), with k = 2π/λ and ω = 2π/T (where a sine wave comes from: [[trigonometry#step2|→ The unit circle: unroll the height on a circle and you get a sine wave]]). Where the two waves meet, their displacements simply add: y = y₁ + y₂ (**superposition**, valid for small, linear vibrations). This is not the interference page’s setup — there two sources meet on a plane and the path difference decides ([[interference#step1|→ Interference, step 1]]); here there is one line and two opposite directions. {#s0e .explain}

::: html step0-2
s0lgR: "Right-moving y₁"
s0lgL: "Left-moving y₂"
s0lgS: "Sum y = y₁ + y₂"
s0lgTri: "Small triangles = each wave’s crest"
s0lgStrip: "Lower plot colour: cyan = above the rest line, orange = below, dark = on it (brighter = further)"
viewRight: "Right-moving only"
viewLeft: "Left-moving only"
viewBoth: "Both, added"
tSlider: "Time t (s)"
:::

What to watch: press “Right-moving only” and play — the cyan triangle runs right and the stripes below lean one way. Switch to “Left-moving only” and they lean the other way. Then “Both, added”: the white peaks stop drifting and just grow, shrink and flip below the line. That is the standing wave. Pause and drag “Time t” to step through frame by frame. {#s0hint .hint}

Examples of standing waves {#exh .sub tag=h3 i18n=text}

::: html step0-3
ex0a: "Example"
ex0b: "What vibrates"
ex0c: "Where the opposite waves come from"
ex1a: "Guitar, violin and piano strings"
ex1b: "The string"
ex1c: "Reflection back and forth between the fixed ends"
ex2a: "Flute, clarinet, organ pipe"
ex2b: "Air in the pipe"
ex2c: "Sound reflects at the ends of the pipe"
ex3a: "Hot and cold spots in a microwave oven"
ex3b: "The electric field"
ex3c: "Microwaves reflect between metal walls; the turntable carries food through the spots"
ex4a: "Shaking a rope tied to a wall"
ex4b: "The rope"
ex4c: "The wave reflects at the wall and returns upside down"
ex5a: "Water sloshing in a bathtub or lake"
ex5b: "The water surface"
ex5c: "Reflection between the sides; in a lake it is called a seiche"
:::

A microwave oven usually runs at 2.45 GHz, so its wavelength is about 3 × 10⁸ ÷ 2.45 × 10⁹ ≈ 12.2 cm and the hot spots are roughly 6 cm apart. Take out the turntable, warm a plate of chocolate, measure between the melted spots, and you get a rough value for the speed of light (done with papadums in <a class="xlink" href="https://interactivetextbooks.tudelft.nl/showthephysics/demos/demo49/demo49.html" rel="noopener">a TU Delft demonstration</a>). Waves in the oven bounce in every direction, so real spacings vary. {#exp .explain}

::: strings
c0a: "The rope now (cm up, m across)"
c0b: "Last 4 s: one column per point, older lower (s)"
s0right: "Right-moving wave: crest at x = {xs} m, travelling right at v = λ/T = {v} m/s. The stripes below slant: the same crest drifts right as time passes."
s0left: "Left-moving wave: crest at x = {xs} m, travelling left at v = {v} m/s. The stripes slant the other way."
s0both: "Added: y₁ + y₂ = 2A·cos(kx)·sin(ωt). Position x appears only in cos(kx) and time t only in sin(ωt): the rope keeps the fixed shape 2A·cos(kx), and right now that whole shape is multiplied by sin(ωt) = {s}. The two small triangles (each wave’s own crest) are still running, yet the white curve’s peaks only rise and fall in place. Below, the stripes turn into vertical columns, with dark lines at x = {nodes} m: those points never move."
:::

## Where are the nodes and antinodes? The standing wave equation {#step1 h2=s1t pre=1}

::: strings
nav1: "1 Nodes & antinodes"
:::

::: html step1-1
s1k: "STEP 1 · THE ENVELOPE"
:::

For the standing wave y = 2A·cos(kx)·sin(ωt), how far can the point at position x get from the rest line, and which points do not move at all? sin(ωt) swings between −1 and 1, so the point at x reaches at most 2A·|cos(kx)|. That is its **amplitude** A(x), and it does not depend on time. Join every point’s amplitude and you get a fixed outline, the **envelope** (dashed). Where the envelope is 0 we have a **node**: cos(kx) = 0, so x = λ/4, 3λ/4, 5λ/4, …; there the two waves are equal and opposite at every instant and cancel. Where the envelope reaches 2A we have an **antinode**: x = 0, λ/2, λ, …. So neighbouring nodes are λ/2 apart, and a node sits λ/4 from the nearest antinode. {#s1e .explain}

::: html step1-2
s1lgS: "Rope now"
s1lgE: "Envelope ±A(x)"
s1lgN: "Hollow circles = nodes"
s1lgA: "Filled diamonds = antinodes"
s1lgP: "Point P"
s1lgO: "Antinode at x = 0 (reference)"
lamSlider: "Wavelength λ (m)"
pSlider: "Probe point P at x (m)"
toNode: "Move P to the nearest node"
toAnti: "Move P to the nearest antinode"
envToggle: "Show envelope"
:::

What to watch: keep λ fixed and drag P slowly. The height of the cyan curve below follows the envelope’s height at P. Put P on a node and the curve flattens to a line; every time P crosses a node, cyan and grey switch from together to opposite. Then drag λ: all nodes and antinodes slide in proportion, and neighbouring nodes stay exactly λ/2 apart. Apart from the nodes, all points reach their top or bottom at the same moment — they just swing by different amounts. {#s1hint .hint i18n=text}

Standing wave equations {#eqh .sub tag=h3 i18n=text}

::: html step1-3
eq0a: "Quantity"
eq0b: "Equation"
eq1a: "Standing wave (antinode at x = 0)"
eq1b: "y = 2A·cos(kx)·sin(ωt)"
eq2a: "Standing wave (node at x = 0, as at a fixed end)"
eq2b: "y = 2A·sin(kx)·cos(ωt)"
eq3a: "Amplitude at x"
eq3b: "2A·|cos(kx)| or 2A·|sin(kx)|"
eq4a: "Node to next node (or antinode to antinode)"
eq4b: "λ/2"
eq5a: "Node to nearest antinode"
eq5b: "λ/4"
eq6a: "Wave number, angular frequency"
eq6b: "k = 2π/λ, ω = 2πf"
:::

Both forms describe the same kind of wave; the only difference is whether the origin sits at an antinode or a node. Textbooks use either (<a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/16-6-standing-waves-and-resonance" rel="noopener">OpenStax University Physics, section 16.6</a> uses the second). {#eqp .explain}

::: strings
c1a: "Rope and envelope (cm up, m across)"
c1b: "P’s displacement vs time (formula, last 4 s)"
s1readout: "P at x = {x} m (= {xl} λ) · amplitude A(x) = 2A·|cos(kx)| = {a} cm (largest value of the curve below: {sw} cm) · nearest node x = {xn} m ({dn} m away) · nearest antinode x = {xa} m ({da} m away). {kind}{phase}"
q1ok: "Right. A(1) = 2A·|cos(2π × 1 / 4)| = {a} cm. Zero amplitude: a node, at λ/4."
q1no: "Try the numbers: put x = 1 and λ = 4 into A(x) = 2A·|cos(2πx/λ)| and see what amplitude comes out (step 1)."
:::

## Which wavelengths fit on a string fixed at both ends? {#step2 h2=s2t pre=1}

::: strings
nav2: "2 Pinned ends"
:::

::: html step2-1
s2k: "STEP 2 · BOUNDARY CONDITIONS"
:::

A guitar string is fixed at both ends, so the ends never move. Which wavelengths can form a standing wave on it? A wave that reaches a fixed end bounces back **flipped** (a crest returns as a trough): the end is held still, so incoming and reflected waves must add to 0 there at every instant. The two waves running back and forth then make y = 2A·sin(kx)·cos(ωt), whose envelope (the outline of every point’s amplitude) is 2A·|sin(kx)|, with nodes at x = 0, λ/2, λ, … — the left end is a node for free. The right end x = L is pinned too, so we also need sin(kL) = 0: the string must hold a whole number of half-wavelengths, **L = n · λ/2** (n = 1, 2, 3, …). Each standing-wave shape that can live on the string this way is called a **mode**. {#s2e .explain}

::: html step2-2
s2lgE: "Envelope for this λ"
s2lgS: "Shape now (dashed = a shape that cannot fit)"
s2lgFit: "Green = this wavelength fits"
s2lgBad: "Red bar = swing demanded at the right end"
s2lgDot: "Wavelengths tried"
LSlider: "String length L (m)"
lam2Slider: "Trial wavelength λ (m)"
snap: "Snap to the nearest mode λ = 2L/n"
clearHist: "Clear history"
:::

What to watch: keep L fixed and drag λ slowly from left to right. The red bar at the right end grows and shrinks, and only at certain wavelengths does it vanish and the whole string turn green. The plot below keeps every λ you try; its zeros sit exactly at λ = 2L, L, 2L/3, …. The zeros are narrow and the slider moves 0.05 m per notch, so it is easy to skip past one — “Snap” jumps straight to the nearest 2L/n. Change L and every zero moves. The test is exact equality, not “close enough”. {#s2hint .hint i18n=text}

::: strings
c2a: "String pinned at both ends (cm up, m across)"
c2b: "Swing demanded at the right end (cm) vs λ (m)"
s2readout: "L = {L} m, λ = {lam} m → q = L ÷ (λ/2) = {q}; nearest whole number n = {n}, off by {dev} · swing demanded at the right end {end} cm. {verdict}"
s2ok: "Mode n = {n} fits: both ends are nodes, and the string has {nn} nodes counting both ends."
s2bad: "Does not fit: this wavelength’s envelope asks the right end to swing {end} cm, but that end is pinned. The red bar is only the demand — a real string never settles into this shape."
q2ok: "Right. The longest wavelength is n = 1: λ₁ = 2L/1 = {lam} m — the string holds just half a wavelength."
q2no: "Back to step 2: L must equal n half-wavelengths, and the smallest n is 1, so the longest λ has L = λ/2."
:::

## Fundamental and harmonics: why whole-number multiples? {#step3 h2=s3t pre=1}

::: strings
nav3: "3 Harmonic ladder"
:::

::: html step3-1
s3k: "STEP 3 · HARMONICS"
:::

The boundaries allow only λₙ = 2L/n. What frequencies do these modes have, and how do they compare? Take a string with a vibrating length L = 0.65 m (about a guitar string) and wave speed v = 143 m/s along it (set by how tight and how thick the string is; a fixed simulation setting here). **Frequency** f is vibrations per second, and f = v/λ ([[sound-waves#step1|→ Sound waves: where v = fλ comes from]]). Put in λₙ = 2L/n and you get **fₙ = n · v/(2L) = n · f₁**. The n = 1 mode is the **fundamental**; n ≥ 2 is the n-th **harmonic**. An instrument’s tone colour depends on how strongly each harmonic is mixed in ([[sound-waves#step3|timbre]]). {#s3e .explain}

::: html step3-2
s3lgS: "Shape of mode n"
s3lgG: "n = 1 (reference)"
s3lgN: "Hollow circles = nodes"
s3lgF: "Bars = f₁ to f₆ (height n), the bright one is the current n"
L3Slider: "String length L (m; pressing a fret shortens it)"
ghost: "Overlay n = 1 for comparison"
:::

What to watch: keep L fixed and press n = 1 to 6 in turn. Each step adds one node and one more loop to the string, and the bright bar below moves right by the same gap f₁ every time. Shape and frequency are counted by the same whole number n. Then drag L: the whole ladder stretches or shrinks together; halve L to 0.325 m and f₁ doubles to exactly 220 Hz. A real string vibrates hundreds of times a second, so the picture is slowed down — but n = 2 still runs twice as fast as n = 1. {#s3hint .hint i18n=text}

Worked example: the A string of a guitar {#wsh .sub tag=h3 i18n=text}

::: html step3-3
ws1: "Length L = 0.65 m, wave speed v = 143 m/s. For n = 1 the string holds half a wavelength: λ₁ = 2L = 1.30 m."
ws2: "Fundamental: f₁ = v ÷ λ₁ = 143 ÷ 1.30 = <b>110 Hz</b>, the A of a guitar’s fifth string."
ws3: "For n = 3: λ₃ = 2 × 0.65 ÷ 3 ≈ 0.433 m and f₃ = 3 × 110 = <b>330 Hz</b>, with 4 nodes at 0, 0.217, 0.433 and 0.65 m."
:::

Pipes: standing waves in a column of air {#pih .sub tag=h3 i18n=text}

::: html step3-4
pi0a: "System"
pi0b: "Ends"
pi0c: "Wavelengths that fit"
pi0d: "Frequencies"
pi1a: "String fixed at both ends"
pi1b: "node, node"
pi1c: "λ = 2L/n"
pi1d: "f₁, 2f₁, 3f₁ … (f₁ = v/2L)"
pi2a: "Pipe open at both ends (flute)"
pi2b: "antinode, antinode"
pi2c: "λ = 2L/n"
pi2d: "f₁, 2f₁, 3f₁ … (f₁ = v/2L)"
pi3a: "Pipe closed at one end (roughly a clarinet)"
pi3b: "node, antinode"
pi3c: "λ = 4L/n, n odd"
pi3d: "f₁, 3f₁, 5f₁ … (f₁ = v/4L)"
:::

For the pipes, nodes and antinodes refer to the displacement of the air. Closing one end halves the fundamental of a pipe of the same length and removes the even harmonics, which changes the tone (<a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/17-4-normal-modes-of-a-standing-sound-wave" rel="noopener">section 17.4</a> of the same book). For a 0.5 m pipe with sound at 343 m/s, f₁ is 343 ÷ 1 = 343 Hz open at both ends and 343 ÷ 2 ≈ 172 Hz with one end closed. For why a clarinet sounds lower than a flute of about the same length, see [[how-instruments-make-sound#ch6|How Do Instruments Make Sound?, chapter 6]]. {#pip .explain}

::: strings
c3a: "Mode n shape (slowed; true speed ratios)"
c3b: "Frequency ladder: bar at fₙ (Hz), height n"
s3readout: "n = {n}: λₙ = 2L/n = {lam} m · fₙ = v/λₙ = {f} Hz = {r} × f₁ (f₁ = v/2L = {f1} Hz) · nodes: {nn} (counting both ends), antinodes: {na}"
q3ok: "Right — the statement is false. Both waves do reach a node; at every instant y₁ = −y₂, so they cancel (see the step-1 readout)."
q3no: "Look again at step 1: put P on a node and the readout shows y₁ and y₂ are not zero — they are just equal and opposite."
:::

## Resonance: which push frequency makes the string swing hard? {#step4 h2=s4t pre=1}

::: strings
nav4: "4 Resonance"
:::

::: html step4-1
s4k: "STEP 4 · RESONANCE"
:::

Push the string back and forth at one spot with a tiny force, and sweep the push frequency f from low to high. When does the vibration get large? The fₙ from the last step are the frequencies the string can sustain on its own: its **natural frequencies** (110, 220, 330, 440, … Hz for L = 0.65 m and v = 143 m/s). The push acts 0.1L from the left end; we wait for the motion to settle, then measure it. The vertical axis is the **amplification**: the largest swing on the string ÷ the largest bend when pushed very slowly (f near 0). Bigger means the same tiny push buys a bigger vibration. Where the peaks sit is set by fₙ; how tall and wide they are depends on **damping** (how quickly friction and air carry energy away), given here by the damping ratio ζ. ζ is a chosen illustrative value, so peak heights and widths are a schematic model, not measured data ([[resonance#step3|→ Resonance: one oscillator’s resonance curve]]). {#s4e .explain}

::: html step4-2
s4lgS: "Settled string shape"
s4lgArrow: "Arrow = where the push acts"
s4lgCurve: "Schematic model curve"
s4lgDot: "Frequencies tried"
s4lgF: "Dashed lines = natural frequencies fₙ"
fSlider: "Push frequency f (Hz)"
zSlider: "Damping ratio ζ (illustrative)"
sweep: "Sweep 20 Hz → 500 Hz"
clear4: "Clear history"
:::

What to watch: press the sweep button and watch the dots pile up below — they shoot up only near 110, 220, 330 and 440 Hz and stay low elsewhere, while the string above takes the shape of mode 1, 2, 3, 4 at exactly those points. Then raise the damping and sweep again: the peaks get lower and wider but barely move (less than 0.5% from fₙ for ζ ≤ 0.05). It is like pushing a swing: each push lands on the swing’s own beat, so the effort adds up. Resonance picks a mode; it is not “push harder, get louder”. Condition: the push must not sit on a node of that mode — pushing at a node cannot drive it. {#s4hint .hint i18n=text}

::: strings
c4a: "Settled string (slowed; amplification up)"
c4b: "Amplification vs push frequency (Hz, log, schematic)"
s4readout: "{prog}f = {f} Hz · amplification {g} (schematic model) · nearest natural frequency f{n} = {fn} Hz, {df} Hz away · the shape now matches mode {m} with similarity {like} (1 = identical). {note}"
s4hit: "Landed on rung {n} (f is within this peak’s half-width ζ·fₙ = {hw} Hz): resonance — the string swings hard in the shape of mode {n}."
s4miss: "Off the rungs (further than the half-width ζ·fₙ = {hw} Hz from the nearest peak): the vibration is smaller than on the peak, and well away from it far smaller."
s4prog: "Sweeping {c}/{N} · "
q4ok: "Right. f₁ = v/(2L); halving L multiplies f₁ by {r}: {f0} Hz → {f1} Hz, one octave higher."
q4no: "Back to step 3: f₁ = v/(2L) has L in the denominator. Does a shorter L make f₁ bigger or smaller?"
:::

## Check yourself: four questions {#step5 h2=s5t pre=1}

::: strings
nav5: "5 Check"
:::

::: html step5-1
s5k: "STEP 5 · CHECK YOURSELF"
:::

::: html step5-2
q1: "1. A standing wave with λ = 4 m has an antinode at x = 0. What is at x = 1 m?"
q1a: "A node"
q1b: "An antinode"
q1c: "Somewhere in between"
check: "Check"
q2: "2. A string of length L = 6 m is pinned at both ends. What is the longest wavelength that can form a standing wave on it?"
q2a: "6 m"
q2b: "12 m"
q2c: "3 m"
q3: "3. True or false: “Nodes stay still because no wave reaches them.”"
q3a: "True"
q3b: "False"
q4: "4. Press a guitar string at its midpoint so the vibrating part is half as long. By what factor does the fundamental change?"
q4a: "½ ×"
q4b: "2 ×"
q4c: "4 ×"
:::

## Common questions about standing waves {#step7 h2=s7t}

::: strings
nav7: "6 Q&A"
:::

Questions {#s7k .step-kicker i18n=text}

How does a standing wave differ from a travelling wave? {#fq1 .sub tag=h3 i18n=text}

In a travelling wave the crests move along, every point has the same amplitude, the points peak one after another, and energy is carried along. In a standing wave the crests stay put, amplitudes differ from point to point, all points except the nodes reach their largest displacement together, up or down, and the energy carried by the two opposite waves cancels, so there is no net flow. {#fa1 .explain}

Do nodes stay still because no wave reaches them? {#fq2 .sub tag=h3 i18n=text}

No. Both waves pass through a node. At every instant their displacements there are equal and opposite, so they add up to zero. {#fa2 .explain}

If two points are both at zero at one instant, are they in phase? {#fq3 .sub tag=h3 i18n=text}

Not necessarily. Twice in every period the whole string is momentarily flat. Look at which way they move next: with an even number of nodes between them (including none) they move together, with an odd number they move oppositely. {#fa3 .explain}

Can a string hold several standing waves at once? {#fq4 .sub tag=h3 i18n=text}

Yes, and a plucked string usually does. The fundamental and the harmonics sound together, and their proportions give the tone colour. {#fa4 .explain}

Does a standing wave need a reflection? {#fq5 .sub tag=h3 i18n=text}

No, only two matching waves going opposite ways, for example two people shaking both ends of a rope. In strings and pipes the second wave usually comes from reflection. {#fa5 .explain}

## Summary {#step6 h2=s6t pre=1}

::: strings
nav6: "7 Wrap-up"
:::

::: html step6-1
s6k: "STEP 7 · WRAP-UP"
:::

::: html step6-2
card1: "<strong>Superposition makes an envelope.</strong> Two identical waves running opposite ways add to y = 2A·cos(kx)·sin(ωt): the shape does not travel; it just stretches and flips in place with sin(ωt)."
card2: "<strong>Position fixes the amplitude.</strong> A(x) = 2A·|cos(kx)|: nodes are λ/2 apart and never move, antinodes swing 2A, and crossing a node flips the phase."
card3: "<strong>Boundaries pick a ladder.</strong> Pinned ends allow only λₙ = 2L/n, so fₙ = n·f₁; push at one of those fₙ and you get resonance."
boundary: "Where this holds: an ideal string (uniform, small linear vibrations, perfectly fixed ends, constant wave speed). Real strings have stiffness and damping, so high harmonics drift slightly off whole multiples; the peak heights and widths in step 4 are schematic."
linksTitle: "Where to go next"
lk1: "Interference, step 1: two sources meet on a plane and the path difference decides boost or cancel — a pattern in space; here one wave meets its own reversed partner and vibrates in place on a line →"
lk2: "Trigonometry, step 2: where a sine wave comes from — unroll the height on a circle →"
lk3: "Resonance, step 3: a single oscillator’s resonance curve, and how damping sets peak height and width →"
lk4: "Sound waves: why a piano and a violin sound different on the same note — the mix of harmonics →"
:::
