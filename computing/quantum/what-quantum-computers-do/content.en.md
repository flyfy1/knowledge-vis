---
lang: en
---

::: strings
doc.title: What Quantum Computers Can Actually Do · An Essay from First Principles to the Frontier
doc.desc: What can a quantum computer do that an ordinary computer cannot? The page includes a real quantum-state simulator: from one qubit, interference and entanglement, through Grover's search, Shor's factoring, noise and error correction, to the 2026 frontier with every date and source marked.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Computing & Intelligence · Quantum Computing · An Essay from First Principles to the Frontier {#hero.kicker .kicker tag=div i18n=text}
:::

# What Quantum Computers Can Actually Do {#hero.title}

::: prose hero-2
What an ordinary computer cannot do but a quantum one can,<br>less than the marketing says, and more concrete than the sceptics assume {#hero.sub .sub}

The news often says a quantum computer “tries all the answers at once”, so it can compute anything quickly. Where is that sentence wrong? This essay asks just one question: **what can a quantum computer do that an ordinary computer cannot?** We start with one qubit and work up to the experimental record of 2026. The page includes a real quantum-state simulator: up to 10 qubits, with complex amplitudes, standard quantum gates, measurement and noise implemented as in the textbooks. Every figure in each chapter is computed by it on the spot. After reading, you should be able to follow a technology news story about quantum computing and know which numbers to check first. {#hero.lead .lead}

This page was written by an AI. The simulator is real but small: results up to 10 qubits are computed exactly, and larger scales are extrapolated from formulas. The text says which numbers the simulator computes and which come from the literature. The frontier data in Chapter 11 are dated, and the sources are listed at the foot of the page. Vendor roadmaps and marketing are labelled as claims, not established facts, and this page keeps them apart. The page makes no prediction about when the technology will advance, and it is not investment advice. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: One Qubit Is Two Complex Numbers
ch2.title: Interference Is the Resource
ch3.title: Entanglement: The Coordination Two Coins Cannot Manage
ch4.title: n Qubits Need 2ⁿ Complex Numbers
ch5.title: An Algorithm Is Interference Choreographed: The Smallest Example
ch6.title: Grover's Search: A Square Root, Not an Exponential
ch7.title: Period Finding and Shor's Algorithm: Why RSA Can Be Broken
ch8.title: Which Problems Speed Up, and Which Do Not
ch9.title: Noise: Quantum States Leak
ch10.title: Error Correction: Making One Good Qubit from Many Bad Ones
ch11.title: Where the Frontier Is
ch12.title: Five Questions for Reading Quantum News
:::

::: prose ch1
The state of one qubit is two complex amplitudes. A measurement gives only one bit, and each outcome occurs with a probability equal to the squared modulus of its amplitude. {#ch1.law .law}

Picture a coin tossed into the air but not yet landed. You say it is “half heads, half tails”, and you mean only that you don't know yet: it already has a definite face up, you just haven't looked. A qubit is not like that. {#ch1.p1}

The state of one qubit is written α|0⟩ + β|1⟩. α and β are two complex numbers (a complex number is a point on the plane; see <a href="../../../math/algebra/complex-numbers/">Complex Numbers · Rotation on the Plane</a>). They are called **amplitudes**, and |α|² + |β|² = 1. Two pairs (α, β) that differ only by an overall phase describe the same state, so only two angles really matter: θ sets how much goes into |0⟩ and |1⟩, and φ is the relative phase between them. The state can be written cos(θ/2)|0⟩ + e<sup>iφ</sup>sin(θ/2)|1⟩. Treat θ as latitude and φ as longitude, and every state becomes a point on a sphere. This sphere is called the **Bloch sphere**. {#ch1.p2}
:::

::: strings
dg.bloch.cap: Figure 1. Bloch sphere (schematic). A qubit's state is a point on the sphere: θ is the angle the arrow makes with the north pole, and φ is the angle it has turned around the vertical axis. The arrow is drawn at θ = 60°, φ = 60°.
:::

::: prose ch1-2
### Prepare one qubit, then measure it again and again {#ch1.model.title}

Drag θ and φ to put the arrow anywhere on the sphere, choose a measurement direction, then press “Measure once” or “Measure 100 times”. Each measurement first prepares a fresh copy of the same qubit and then measures it, because measuring changes the state. Watch the measured frequencies approach the probabilities calculated from the amplitudes. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Qubit state on the Bloch sphere, and counts of measurement results
ch1.cv.predicted: Squared amplitude
ch1.cv.measured: Measured frequency
ch1.ctl.theta: θ (latitude)
ch1.ctl.phi: φ (phase)
ch1.ctl.basis: Measurement direction
ch1.basis.z: Measure along Z
ch1.basis.x: Measure along X
ch1.basis.y: Measure along Y
ch1.btn.one: Measure once
ch1.btn.hundred: Measure 100 times
ch1.btn.reset: Reset
ch1.read.a: Amplitude α of |0⟩
ch1.read.b: Amplitude β of |1⟩
ch1.read.p: Probability from the amplitudes
ch1.read.n: Measured
:::

::: prose ch1-3
You should have seen three things. First, each measurement gives only one bit, and the result is random; what can be predicted is the probability, which equals the squared modulus of the amplitude. This is the **Born rule**. With the default θ = 60° measured along Z, the probability of 0 is cos²30° = 75%. The more you measure, the closer the frequency gets to it (see <a href="../../../probability/basics/probability-frequency/">Probability & Frequency · The More Spins, the Closer to the Probability</a>). Second, drag θ to 90° and φ to 0°: measured along Z this state is half and half, but measured along X it is 100% “+”. It is not “0 and 1 at the same time”; it is a definite state pointing along X. “Half and half” appears only because you chose a direction perpendicular to it. Third, the phase φ is completely invisible along Z, yet it is real: measure along Y instead, and it decides the outcome. {#ch1.p3}

The popular claim that “a qubit is 0 and 1 at once, so it can calculate all the answers at the same time” goes wrong in two places. It treats amplitudes as probabilities, but amplitudes can be negative and complex, and probabilities cannot. It also implies that you can read out every branch, when you can read only one bit at a time. Every later chapter relies on these two points. The site's <a href="../../../physics/modern/quantum-basics/">Quantum Basics · Possibility Before Outcome</a> covers a single qubit more slowly, and you can read that page first. {#ch1.p4}

The qubit here is ideal: no noise, and measurement is perfectly accurate. Real qubits slowly lose their phase and fall from |1⟩ back to |0⟩; Chapter 9 covers this. {#ch1.limit .take}
:::

::: strings
ch1.unit.polar: {m} × e^(i·{d}°)
ch1.unit.prob: “{o}” {p}%
ch1.unit.count: “{o}” {k} / {n}
ch1.out.z0: 0
ch1.out.z1: 1
ch1.out.x0: +
ch1.out.x1: −
ch1.out.y0: +i
ch1.out.y1: −i
ch1.bname.z: Z direction
ch1.bname.x: X direction
ch1.bname.y: Y direction
ch1.say.none: No measurement yet. Measuring along {basis}, the amplitudes give a probability of <em>{p}%</em> for “{o0}” and {q}% for “{o1}”. Press the measure button to see how this probability turns into a concrete string of results.
ch1.say.sure: Measuring along {basis}, this state gives “{o}” every time (probability {p}%), and it has been measured {n} times. This is where the claim that it is “both 0 and 1” goes wrong: in this direction, the state is not ambiguous at all.
ch1.say.freq: Measured {n} times, “{o0}” appeared {k} times, a frequency of <em>{f}%</em>; the probability from the amplitudes is {p}%. Each result is random; only the frequency can be predicted.
ch1.say.freqZ: Measured {n} times, “{o0}” appeared {k} times, a frequency of <em>{f}%</em>; the probability from the amplitudes is {p}%. Note: measured along Z, φ has no effect. Wherever you drag φ, this probability stays at {p}%.
:::

::: prose ch2
Amplitudes can add and they can cancel; probabilities can only add. All of a quantum computer's power comes from making the amplitudes that lead to wrong answers cancel out. {#ch2.law .law}

Fire a photon at a half-silvered mirror (a beam splitter). It splits into two paths, which meet again at a second beam splitter, with a detector behind each output. Which detector does the photon land in? {#ch2.p1}

Classically, each beam splitter is like a coin toss, so the two detectors should each get half, however you adjust things. That is not what happens. This setup is called a **Mach–Zehnder interferometer**. In the language of quantum computing it is three gates: H (the beam splitter), a phase gate (one path is made slightly longer, turning the phase by φ), then another H. Each gate is a 2×2 matrix acting on the pair of amplitudes (α, β). It does not change the total |α|² + |β|², so it acts like a rotation. (For how a matrix moves the plane, see <a href="../../../math/linear-algebra/linear-transform/">2D Linear Transformations · How Matrices Move the Plane</a>.) {#ch2.p2}
:::

::: strings
dg.mz.cap: Figure 2. The interferometer and its circuit (schematic, not to scale). The lower path is |0⟩ and the upper path is |1⟩. Each beam splitter is an H gate, the extra path length in the upper arm is the phase gate P(φ), and the two detectors are one measurement.
:::

::: prose ch2-2
### One photon, two paths {#ch2.model.title}

Drag the phase φ to see the probability that the photon lands in each of the two detectors. The two small diagrams below show the complex amplitude (arrow) that each path sends to a detector. Two arrows placed tip to tail give the total amplitude, and the squared length of the total amplitude is the probability. Then drag “how much the environment peeks at the path” to the right to see the interference disappear. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Schematic of a Mach–Zehnder interferometer, with the two path amplitudes each detector receives
ch2.cv.upper: Upper path
ch2.cv.lower: Lower path
ch2.ctl.phi: Phase φ
ch2.ctl.peek: How much the environment peeks at the path
ch2.read.p0: Lands in detector 0
ch2.read.p1: Lands in detector 1
ch2.read.vis: Fringe contrast
ch2.read.coin: Two coin tosses (classical)
:::

::: prose ch2-3
This is **interference**. Drag φ to 0° and detector 1 never fires; at 180°, detector 0 stays silent instead. Probabilities cannot do this: adding two non-negative numbers never gives 0. Only signed, directed amplitudes can cancel. At the default φ = 60°, the probability of landing in detector 0 is 75%. {#ch2.p3}

Now drag the “peeking” to 100%: interference disappears completely, and each side is 50% forever. With 30% peeking, the fringe contrast drops to 70%, exactly 1 minus the amount of peeking. “Peeking” here needs no one looking. It is enough that the environment keeps a record of the path, such as a jostled atom or a scattered photon. This is called **decoherence**, and it is the main character of Chapter 9. {#ch2.p4}

What a quantum algorithm does is arrange a huge number of paths so that the amplitudes leading to wrong answers cancel, and those leading to right answers reinforce. Interference of light and interference of water waves are the same thing (see <a href="../../../physics/waves/interference/">Interference · A Pattern of Loud and Still</a>), and it also happens when particles are sent one at a time (see <a href="../../../physics/modern/double-slit/">The Double-Slit Experiment · Single Particles Still Build Fringes</a>). {#ch2.p5}

Both beam splitters are ideal 50/50 with no loss of light. The “peeking” uses the simplest decoherence model: with some probability it adds a minus sign to one of the paths (a dephasing channel). On average, this erases the phase between the two paths. {#ch2.limit .take}
:::

::: strings
ch2.cv.bs: Beam splitter H
ch2.cv.phase: Phase φ
ch2.cv.d0: Detector 0
ch2.cv.d1: Detector 1
ch2.cv.to0: Sent to detector 0
ch2.cv.to1: Sent to detector 1
ch2.say.dark1: φ = {phi}°: every photon lands in detector 0. The two paths leading to detector 1 have amplitudes +½ and −½, which cancel exactly. Both paths are open, yet the photon never reaches that detector.
ch2.say.dark0: φ = {phi}°: every photon lands in detector 1. This time the two amplitudes leading to detector 0 point in opposite directions and cancel.
ch2.say.watched: The environment knows fully which path the photon took, so the amplitudes no longer add; only the probabilities add. Whatever φ is, both sides get 50%, as with two coin tosses.
ch2.say.mid: φ = {phi}°: the probability of landing in detector 0 is <em>{p0}%</em>. Each detector receives two arrows of length ½, and the angle between them changes with φ: a small angle reinforces, a large angle cancels. The fringe contrast is now {vis}%.
:::

::: prose ch3
The measurement results of two entangled qubits are correlated more strongly than any classical strategy agreed in advance allows. But looked at from either side alone, each is just a uniform random number, so they cannot be used to send a message. {#ch3.law .law}

A game. Alice and Bob are in two rooms and cannot communicate. In each round, a referee gives Alice a random bit x and Bob a random bit y, and each answers with one bit, a and b. If x and y are both 1, their answers must differ; in the other three cases, the answers must match. In symbols: a ⊕ b = x ∧ y. {#ch3.p1}

Before the game starts they may agree on any strategy. What is the best classical strategy? “Both always answer 0” wins 3/4 of the rounds and loses only when x = y = 1. A classical strategy can win at most 75%: going through the 16 deterministic strategies one by one (each player has four options: answer 0, answer 1, repeat the input, negate the input), the best is 75%. Shared random numbers only choose at random among these strategies and do no better. This game is called the **CHSH game**, and the 75% line is the “2” in Bell's inequality. {#ch3.p2}
:::

::: strings
dg.chsh.cap: Figure 3. Who sends what in the CHSH game (schematic). The referee's two questions are random, and there is no communication between the two players. The only thing prepared in advance is the pair of qubits shared before the game, or an agreed strategy.
:::

::: prose ch3-2
### Play the CHSH game with an entangled pair of qubits {#ch3.model.title}

Before the game, give each player one half of an entangled pair of qubits, the Bell state (|00⟩ + |11⟩)/√2. Each player has two measurement angles: on input 0 use the first, on input 1 use the second, and the measurement result is the answer. Drag the four angles, press “Play 1000 rounds”, and see whether the win rate can exceed 75%. The four bars are the win rates for the four (x, y) combinations. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: On the left, Alice's and Bob's measurement directions; on the right, win rates for the four input combinations
ch3.cv.measured: Measured win rate
ch3.cv.theory: Theoretical win rate
ch3.cv.classical: Classical limit 75%
ch3.cv.quantum: Quantum limit 85.4%
ch3.ctl.a0: Alice's angle on input 0
ch3.ctl.a1: Alice's angle on input 1
ch3.ctl.b0: Bob's angle on input 0
ch3.ctl.b1: Bob's angle on input 1
ch3.ctl.who: Who plays
ch3.who.q: Quantum entangled pair
ch3.who.c: Best classical strategy
ch3.btn.one: Play 1 round
ch3.btn.many: Play 1000 rounds
ch3.btn.reset: Reset count
ch3.btn.best: Set best angles
ch3.read.rounds: Rounds played
ch3.read.rate: Measured win rate
ch3.read.exact: Theoretical win rate at these angles
ch3.read.bob: Bob on his own: share answering 1 (Alice uses angle one / angle two)
:::

::: prose ch3-3
The best angles are Alice 0° and 45°, Bob 22.5° and −22.5°, giving a win rate of cos²22.5° ≈ 85.4%. Written as correlations, add the correlation coefficients of the other three combinations and subtract the one for x = y = 1: this gives S = 2√2 ≈ 2.83, above the classical limit of 2. This is a **violation of Bell's inequality**: the answers of the two players are correlated in a way that no “pre-written table of answers” can reproduce. The 2022 Nobel Prize in Physics went to researchers who tested this in experiments. For what exactly this rules out, see [[what-entanglement-is#ch9|Quantum Entanglement Explained, chapter 9]]. {#ch3.p3}

Can Alice use this to send a message to Bob? Look at the last reading: whichever angle Alice uses, Bob on his own sees 50% answering 1. The simulator computes exactly 50%; the deviation you see is just sampling noise. The correlation becomes visible only when the two compare answers afterwards, and comparing answers needs ordinary communication. So entanglement **cannot send messages faster than light**. {#ch3.p4}

Why does entanglement matter for computing? A Bell state cannot be split into “the state of the first qubit” times “the state of the second qubit”. As the number of qubits grows, describing the whole system means giving every combination its own amplitude. The next chapter counts those amplitudes. {#ch3.p5}

The entanglement and measurement here are ideal. Real Bell experiments must close loopholes, such as detectors that miss some of the particles, or distances too short to rule out the two sides communicating in time. For how these loopholes were closed one by one, see [[what-entanglement-is#ch7|Quantum Entanglement Explained, chapter 7]]. {#ch3.limit .take}
:::

::: strings
ch3.unit.deg: {v}°
ch3.unit.bob: {a}% / {b}%
ch3.cv.alice: Alice
ch3.cv.bob: Bob
ch3.cv.cell: x={x} y={y}
ch3.cv.win: Win rate
ch3.say.none: Not started yet. With these angles, the simulator's theoretical win rate is {w}%.
ch3.say.few: Played {n} rounds, win rate {f}%. Too few rounds so far: random fluctuation is about ±{se} percentage points, so play more before judging. The theoretical win rate at these angles is {w}%.
ch3.say.beat: {n} rounds, {k} won, win rate <em>{f}%</em>, above the classical limit of 75%. The theoretical win rate at these angles is {w}%.
ch3.say.below: The win rate over {n} rounds is {f}%. The theoretical win rate at these angles is only {w}%, not above 75%; a measured value a little higher or lower is just sampling noise. Try “Set best angles”.
ch3.say.close: The win rate over {n} rounds is {f}%. The theoretical win rate at these angles, {w}%, is only a little above 75%, so more rounds are needed to tell them apart.
ch3.say.classical: Classical strategy “both answer 0”: win rate {f}% over {n} rounds. It loses only when x = y = 1, so its long-run win rate is 75%, and no amount of play will push it higher.
ch3.say.classicalNone: Classical strategy “both answer 0”: it loses only when x = y = 1, so its long-run win rate is 75%. Press “Play 1000 rounds” to see it.
:::

::: prose ch4
Describing n qubits takes 2ⁿ complex amplitudes, so the cost for an ordinary computer to simulate them grows exponentially with n. But measurement returns only n bits, so having many amplitudes does not by itself make a computation faster. {#ch4.law .law}

At any moment, three ordinary bits are in one of 8 combinations, and writing it down takes only 3 bits. The general state of three qubits, however, needs one complex amplitude for each of the 8 combinations. Each extra qubit doubles the number of amplitudes. {#ch4.p1}
:::

::: strings
dg.amps.cap: Figure 4. How much must be stored for three bits and for three qubits. The arrows are the 8 amplitudes of a real three-qubit state from the simulator: length is the magnitude, and direction is the phase.
:::

::: prose ch4-2
### How much memory it takes to store a quantum state {#ch4.model.title}

Top diagram: drag n (1 to 60) to see how much memory is needed to store the full state of n qubits (each complex number takes 16 bytes). Bottom diagram: a real n-qubit state from this page's simulator (n ≤ 10, produced by a fixed random circuit); each bar is the probability of one combination. Press “Measure once” to see how much you can take away. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria1: Memory needed to store the state of n qubits, logarithmic scale
ch4.ctl.n: Number of qubits n (memory chart)
ch4.read.amps: Number of amplitudes to store
ch4.read.mem: Memory required
ch4.model.aria2: Probabilities of all combinations for an n-qubit state in the simulator
ch4.ctl.s: Number of qubits (simulator)
ch4.btn.shot: Measure once
ch4.btn.new: New circuit
ch4.read.out: Outcome of this measurement
ch4.read.bits: Information read out
:::

::: prose ch4-3
30 qubits need about 17.2 GB, so a laptop with 16 GB of memory can hold a state of at most 29 qubits. 45 qubits take 0.56 PB, the scale of the large 2017 simulation (about 0.5 PB). The current record, from 2025, is 50 qubits: at 16 bytes per amplitude that would need 18 PB, but that simulation compressed each amplitude to 2 bytes, fitting it into about 2 PB of memory. 60 qubits need about 1.8×10<sup>19</sup> bytes, which is 18 EB. This is what “classical computers find it hard to simulate quantum systems” means, and it is the first clue: nature evolves such systems without any effort. {#ch4.p3}

But there is a trap here. Having many amplitudes does not mean you can read out many of them. Measurement gives only n bits, and once you measure, the state collapses to the one combination you read. It can be strictly proved that n qubits can carry at most n classical bits of information (the **Holevo bound**). So the claim that “2ⁿ amplitudes compute in parallel” brings no speedup by itself: if you superpose all the answers and then measure, you read just one random answer. Speedup can come only from the interference of Chapter 2: before measuring, make the amplitudes leading to wrong answers cancel. {#ch4.p4}

Storing all the amplitudes is only one way to simulate. Many circuits do not need every amplitude stored (methods such as tensor networks, or stabiliser circuits with particular gates), so “2ⁿ” is the worst case, not the actual difficulty of each circuit. {#ch4.limit .take}
:::

::: strings
ch4.unit.bits: {n} bits
ch4.cv.x: Number of qubits n
ch4.cv.y: Memory (bytes, logarithmic scale)
ch4.cv.laptop: 16 GB laptop
ch4.cv.record: 2017: {n} qubits, {pb} PB
ch4.cv.prob: Probability
ch4.cv.combos: 2ⁿ combinations
ch4.say.laptop: {n} qubits need {amps} amplitudes, <em>{mem}</em> in total. A laptop with 16 GB of memory can hold that.
ch4.say.cluster: {n} qubits need {amps} amplitudes, <em>{mem}</em> in total. A laptop cannot hold that (16 GB stores a state of at most {lap} qubits), but supercomputers have done it: in 2017, one simulation stored all the amplitudes for {rn} qubits, using about {pb} PB. The current record is {n50} qubits ({y50}), made possible by compressing each amplitude to {b50} bytes, which fits in about {pb50} PB.
ch4.say.beyond: {n} qubits need {amps} amplitudes, <em>{mem}</em> in total. That is beyond the size of any full simulation so far (the record is {n50} qubits). To simulate it, you must look for shortcuts: many circuits have structure to exploit, and Chapter 11 shows how classical simulations have repeatedly caught up with claims of “quantum advantage”.
ch4.say2.none: The simulator holds {amps} amplitudes. Press “Measure once” to see how many you can read out.
ch4.say2.shot: The simulator holds {amps} amplitudes, and one measurement gives you only {n} bits: <em>{bits}</em>. Measuring again means preparing the state again, and the result will most likely be different.
:::

::: prose ch5
A quantum algorithm calls the function only once, on a superposition of all the inputs, then uses interference to turn “what overall property does this function have?” into the result of one measurement. {#ch5.law .law}

You have a black-box function f that takes 3 bits as input and outputs 0 or 1. You are assured that it is either constant (all 8 inputs give the same output) or balanced (exactly half the inputs give 0 and half give 1). You must decide which. {#ch5.p1}

Classically, you can only ask one input at a time. In bad luck, after asking 4 inputs and getting 0 every time, you still cannot tell: the fifth might be 0 (constant) or 1 (balanced). With n input bits, the worst case takes 2<sup>n−1</sup> + 1 queries; here that is 5. Quantumly, one query is enough. {#ch5.p2}
:::

::: strings
dg.dj.cap: Figure 5. The Deutsch–Jozsa circuit (schematic). The top three lines are the input qubits; the bottom line is the answer qubit. The gold 0 to 3 are the four positions of “how far the circuit has gone” in the model below. The black box is called only once.
:::

::: prose ch5-2
### The Deutsch–Jozsa algorithm, step by step {#ch5.model.title}

First choose a function. The eight input buttons are the classical way of asking: press an input, see its output, and count how many questions you have asked. The picture shows the quantum way: drag “how far the circuit has gone” from 0 to 3 and watch how each of the 8 inputs' amplitudes changes. A bar pointing up is positive, and a bar pointing down is negative. {#ch5.model.how .how}
:::

::: strings
ch5.ctl.f: Function inside the black box
ch5.f.c0: Constant 0
ch5.f.c1: Constant 1
ch5.f.b0: f = x₀
ch5.f.b12: f = x₁ ⊕ x₂
ch5.f.par: Parity
ch5.f.maj: Majority vote
ch5.ctl.q: Ask classically: press an input
ch5.btn.clear: Ask again
ch5.model.aria: The amplitudes of the 8 inputs in the Deutsch–Jozsa algorithm
ch5.ctl.k: How far the circuit has gone
ch5.read.p0: Quantum: probability of measuring 000
ch5.read.verdict: Quantum verdict
ch5.read.asked: Classical queries so far
ch5.read.worst: Classical worst case
:::

::: prose ch5-3
Why does the probability of 000 tell the story? After the final layer of H, the amplitude of 000 equals the average of those 8 amplitudes. For a constant function, the 8 amplitudes have the same sign, so the average has magnitude 1; for a balanced function, half are positive and half negative, so the average is 0. This is the **Deutsch–Jozsa algorithm** (Deutsch–Jozsa, 1992). One query buys a verdict on the overall property of the function, not the value of any single f(x). {#ch5.p3}

Its limits need to be stated clearly. If you allow a small chance of error, a classical random sample of a few queries can decide with good confidence: for a balanced function, asking 10 random inputs, the chance that every output is the same is only about 0.2%. So it is not a practical speedup. It is a clean demonstration: superposition sends all inputs through the black box, and interference gathers the answer into one result that can be read out. The two algorithms that follow use the same recipe. {#ch5.p4}

The black box is implemented here directly as the permutation |x⟩|y⟩ → |x⟩|y ⊕ f(x)⟩, not broken into specific gates. A real “black box” must be built from gates, and its cost is often most of the whole algorithm's cost. {#ch5.limit .take}
:::

::: strings
ch5.k.0: Step 0: start
ch5.k.1: Step 1: H on every input
ch5.k.2: Step 2: query the black box once
ch5.k.3: Step 3: H again, then measure
ch5.verdict.const: Constant
ch5.verdict.bal: Balanced
ch5.verdict.none: Not measured yet
ch5.unit.times: {v}
ch5.cv.amp: Amplitude
ch5.cv.input: Input x
ch5.say.s0: Start: the 3 input qubits are all |0⟩, and the extra answer qubit is |1⟩.
ch5.say.s1: The 8 inputs have equal amplitudes, each +{a}. They go into the black box together; but if you measure now, you get one random input and learn nothing.
ch5.say.s2c: The black box has been queried once. This is a constant function: all 8 amplitudes have the same sign (an overall sign affects no measurement result).
ch5.say.s2b: The black box has been queried once. For the {k} inputs where f(x) = 1, the amplitude has turned negative. All the function's answers are now written in the signs, but they cannot yet be read out.
ch5.say.s3c: The final layer of H gathers all 8 amplitudes onto 000: the probability of measuring 000 is <em>{p}%</em>, so the verdict is constant. Only 1 query was used.
ch5.say.s3b: The 8 amplitudes that the final layer of H sends to 000 are half positive and half negative, and they cancel exactly: the probability of measuring 000 is <em>{p}%</em>, so the verdict is balanced. Only 1 query was used.
ch5.csay.none: Classical: no questions asked yet.
ch5.csay.open: Classical: {q} questions asked, all the outputs the same, so it is still not certain.
ch5.csay.bal: Classical: after {q} questions, different outputs appeared, so it must be balanced.
ch5.csay.const: Classical: after {q} questions, more than half the inputs gave the same output, so it must be constant.
:::

::: prose ch6
Finding one item among N unstructured options takes a quantum computer about (π/4)√N rounds, while a classical search needs N/2 checks on average. Overshoot, and the result gets worse. {#ch6.law .law}

A phone book sorted by name can be searched quickly by halving (see <a href="../../../computing/algorithms/binary-search/">Binary Search · Halve the Candidates</a>). But if you know only a phone number and want to find whose it is, you have to go through the entries one by one: for N entries, you look at N/2 on average. A search with no structure to exploit is called an **unstructured search**. {#ch6.p1}

Grover's algorithm (Grover, 1996) does two things in each round: first the oracle puts a minus sign on the target's amplitude (as in the previous chapter), then all amplitudes are reflected once about their average. The negated amplitude sits far below the average, so after the reflection it stands well above it. Each round makes the target's amplitude a little larger. {#ch6.p2}
:::

::: strings
dg.grover.cap: Figure 6. Grover's search is a sequence of rotations (drawn to scale for N = 64). The horizontal axis is the uniform superposition of “all the other options”, and the vertical axis is the target. The square of the arrow's projection onto the vertical axis is the probability of measuring the target.
:::

::: prose ch6-2
### Grover's search: watch the target's amplitude grow {#ch6.model.title}

Choose the number of qubits (N = 2ⁿ options in total) and the target, then press “Run one round” or “Run automatically”. The upper diagram shows the amplitudes of all the options, with the target in gold. The lower diagram shows the probability of measuring the target as the rounds go by: the curve is the formula sin²((2k+1)θ), and the dots are the simulator's round-by-round results. Keep going past the best number of rounds to see what happens. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria1: Amplitudes of all options in Grover's search, with the target highlighted in gold
ch6.model.aria2: Probability of measuring the target as rounds increase: formula curve and simulation
ch6.ctl.n: Number of qubits n
ch6.ctl.m: Which item is the target
ch6.btn.step: Run one round
ch6.btn.run: Run automatically
ch6.btn.reset: Start over
ch6.read.k: Rounds run k
ch6.read.p: Probability of measuring the target
ch6.read.opt: Best number of rounds, and the probability then
ch6.read.cl: Classical checks needed for the same confidence
:::

::: prose ch6-3
With 6 qubits (64 options), 6 rounds give a 99.7% probability of measuring the target; with 10 qubits (1024 options), 25 rounds give 99.95%, whereas classically you would check half of them on average, that is 512 times. The number of rounds grows with √N: 100 times more options needs only about ten times more rounds. This is a **quadratic speedup**. If you keep going to round 50 with 1024 options, the probability of measuring the target falls to 0.02%. {#ch6.p3}

Can this square root be improved? No. It has been proved that for unstructured search, any quantum algorithm must make on the order of √N queries (Bennett, Bernstein, Brassard, Vazirani, 1997). This matters: it shows that a quantum computer is not “trying all the answers at once”. If it were, one query would be enough. {#ch6.p4}

The “oracle” here puts a minus sign on the target directly. In real problems, deciding whether something is the answer takes many gates to compute, and each round must compute it again. Chapter 8 shows that this is exactly why the quadratic speedup is hard to make pay off in practice. {#ch6.limit .take}
:::

::: strings
ch6.unit.opt: {k} rounds, {p}%
ch6.unit.n: n = {n} (N = {N})
ch6.cv.amp: Amplitude
ch6.cv.target: Target
ch6.cv.mean: Average
ch6.cv.prob: Probability of measuring the target
ch6.cv.k: Rounds k
ch6.say.start: Not started yet: the {N} options have equal amplitudes, so the probability of measuring the target is only {p}%.
ch6.say.rise: After {k} rounds, the probability of measuring the target is <em>{p}%</em>. It is {left} rounds short of the best, which is {opt} rounds.
ch6.say.peak: At round {k}, exactly the best number of rounds: the probability of measuring the target is <em>{p}%</em>. Checking classically one by one, you would need {cl} checks for the same confidence, which is {pct}% of N = {N}.
ch6.say.over: After {k} rounds, you have passed the best {opt} rounds. The probability has dropped from {best}% to <em>{p}%</em>: the amplitudes overshoot and turn back. A quantum algorithm must know when to stop and measure.
:::

::: prose ch7
Factoring a large number can be turned into finding the period of a sequence. The quantum Fourier transform uses interference to reveal the period at once. This is one of the few known exponential speedups. {#ch7.law .law}

RSA's security rests on an asymmetry: multiplying two large primes is easy, but recovering them from the product is extremely hard (see <a href="../../../computing/systems/rsa-encryption/">RSA Public-Key Encryption · Easy to Multiply, Hard to Split</a>). In 1994, Peter Shor showed that a quantum computer can do this in polynomial time. {#ch7.p1}

The method has three steps. Step one is pure number theory: to factor N, pick any a coprime to N and look at the remainders of a⁰, a¹, a²… divided by N. This sequence of remainders is periodic, with period r. If r is even, and a<sup>r/2</sup> divided by N does not leave remainder N − 1, then gcd(a<sup>r/2</sup> ± 1, N) is a factor of N. The difficulty is finding r: classically you can only work through the terms one by one, and r can be nearly as large as N. Step two is quantum: superpose all the x, compute all the a<sup>x</sup> mod N in one go, then apply a **quantum Fourier transform**, which turns the period into sharp peaks in the measurement results (for the Fourier transform, see <a href="../../../signal/transforms/fourier/">The Fourier Transform · One Interaction at a Time</a>). Step three is classical again: use continued fractions to read r from the number measured. {#ch7.p2}
:::

::: strings
dg.shor.cap: Figure 7. The three stages of Shor's algorithm (schematic). Only the middle stage is quantum. Thick lines represent groups of qubits: the counting register controls “multiply by a power of a” on the working register, and after the inverse quantum Fourier transform (QFT⁻¹), y is measured. The stages before and after run on an ordinary computer.
:::

::: prose ch7-2
### Factor 15 and 21 in the simulator {#ch7.model.title}

Choose the N to factor, the base a, and the number of counting bits. The upper diagram shows a<sup>x</sup> mod N itself, where the period is visible at a glance; it is there for you to check, and a quantum computer does not draw it. The lower diagram shows the probabilities of the counting register's measurement results, computed exactly by the simulator. Press “Run once and measure”: the simulator draws one result according to these probabilities, and the continued fractions are worked through step by step below. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria1: Remainder of a to the power x divided by N, as x varies
ch7.model.aria2: Probabilities of each measurement result of the counting register after the quantum Fourier transform
ch7.ctl.N: Number to factor N
ch7.ctl.a: Base a
ch7.ctl.t: Number of counting qubits
ch7.btn.run: Run once and measure
ch7.read.r: True period r (for checking)
ch7.read.y: Measured y this time
ch7.read.cf: Continued-fraction approximation of y / 2ᵗ
ch7.read.succ: Chance that one run succeeds
:::

::: prose ch7-3
With N = 15 and a = 7, the period is r = 4. With 4 counting qubits, the measurement results can only be 0, 4, 8 or 12, each with probability 25%. Measuring 4 or 12, the continued fraction gives r = 4 directly: 7² mod 15 = 4, gcd(3, 15) = 3, gcd(5, 15) = 5. Measuring 8, the continued fraction gives only 2 (8/16 = 1/2, so k and r share a common factor); measuring 0, nothing can be read. So one run succeeds with probability 50%, and if it fails you run again. With N = 21 and a = 2, the period is 6, and 2⁵ = 32 is not a whole multiple of 6, so the peaks no longer fall on a single point. With 5 counting qubits, one run succeeds with probability about 23%. {#ch7.p3}

Why is this an exponential speedup? The best known classical algorithm for factoring, the number field sieve, has a cost that grows roughly as exp(1.92·(ln N)<sup>1/3</sup>·(ln ln N)<sup>2/3</sup>), which is faster than any polynomial in the number of bits. Shor's algorithm's gate count grows roughly as the cube of the number of bits. In classical factoring, the largest case with a full paper and cost accounting is RSA-250 (829 bits) in February 2020, which took about 2700 CPU core-years. Extrapolated roughly with the number field sieve's growth formula, 2048 bits is about 2×10<sup>11</sup> times harder, that is, about 6×10<sup>14</sup> core-years (an order-of-magnitude estimate with the lower-order terms dropped). The record itself moved three times in autumn 2026, each time with CADO-NFS, a number-field-sieve program, ported to GPUs. On 3 September, Eric Lu of Cognition factored the 862-bit RSA-260 with the help of Devin, the company's AI coding tool. On 19 September, Stephen Weis of Anthropic factored the 896-bit RSA-896 with the help of Claude; it is the largest RSA challenge number publicly factored so far. On 12 November, Eric Lu factored the 895-bit RSA-270 (according to his forum post as cited by Wikipedia); it is one bit shorter than RSA-896, so it is not a new record. By the same formula, RSA-896 is only about 6.7 times harder than RSA-250 (RSA-260 about 2.6 times), and 2048 bits is still about 3×10<sup>10</sup> times further. The compute figures for all three are the authors' own (about 4,900 GPU-days for RSA-260; up to 2,048 GPUs and about 30 GPU-years for RSA-896). The sources are the authors' posts: there is no paper and no third-party recomputation. The author of the RSA-896 work states that it did not meaningfully improve the running time of the number field sieve and does not affect 2048-bit RSA. A disclosure: this page was written by Anthropic's Claude, and one of these records comes from an Anthropic employee working with Claude. The same period-finding idea also solves discrete logarithms on elliptic curves, so the two main public-key systems on the internet today, RSA and elliptic-curve cryptography, are both insecure against a large enough quantum computer. {#ch7.p4}

How many qubits does it take to break 2048-bit RSA? That depends on the overhead of error correction (Chapter 10). Estimates in the literature have dropped by two orders of magnitude in a few years. The 2019 estimate was about 20 million physical qubits and 8 hours; in 2025 it fell to under 1 million and under a week; a 2026 preprint that has not been peer-reviewed gives under 100,000. All these estimates assume a physical error rate of 0.1%; estimates that assume stronger hardware give smaller numbers. See Chapter 11 for details. {#ch7.p5}

The modular multiplication “multiply by a<sup>2^j</sup> mod N” is applied here directly as a permutation, not broken into gates. A real implementation must split it into billions of gates, and resource estimates count exactly that part. Textbooks suggest about 2 log₂N counting qubits; this page uses fewer to stay within 10 qubits, which makes the success rate for 21 low. In 2001 and 2012, experimental factorisations of 15 and 21 both simplified the circuit in advance using the answer, and a 2013 paper criticised this practice (Smolin, Smith, Vargo). {#ch7.limit .take}
:::

::: strings
ch7.unit.y: {y} ({y} / {Q})
ch7.cv.x: x
ch7.cv.ax: aˣ mod N
ch7.cv.y: Measurement result y
ch7.cv.p: Probability
ch7.say.none: Not run yet. This uses {t} counting qubits and {m} work qubits, {n} qubits in total. By the simulator's exact calculation, the probability that one run succeeds in factoring is {s}%.
ch7.say.ok: Measured y = {y}. In the continued-fraction approximation of y / {Q}, the denominator r = {r} satisfies {a}<sup>{r}</sup> mod {N} = 1. So {a}<sup>{h}</sup> mod {N} = {half}, gcd({hm}, {N}) = {g1}, gcd({hp}, {N}) = {g2}: <em>{N} = {f1} × {f2}</em>.
ch7.say.zero: Measured y = 0. This corresponds only to “0 times the period”, and the continued fractions reveal nothing. Run again.
ch7.say.noperiod: Measured y = {y}. In the continued-fraction approximation of y / {Q}, no denominator q satisfies {a}<sup>q</sup> mod {N} = 1: either there are too few counting qubits and the peaks are not sharp enough, or k and r in the measured k/r share a common factor. Run again.
ch7.say.odd: The continued fraction gives the period r = {r}, which is odd, so a<sup>r/2</sup> cannot be used. Try another a.
ch7.say.minus1: Period r = {r}, but {a}<sup>{h}</sup> mod {N} = {half}, which is −1, and the gcd gives only trivial factors. Try another a.
ch7.say.trivial: Only the trivial factors 1 and {N} were obtained. Run again.
:::

::: prose ch8
Exponential speedups appear only on a few problems with special structure. For general hard problems the best known is a quadratic speedup, and a quadratic speedup must run for a long time before it can make up for the slowness of quantum hardware. {#ch8.law .law}

First, put the results of earlier chapters together with the conclusions in the literature. The labels mean: <span class="tag e">established</span> marks conclusions proved in mathematics or physics, or uncontroversial; <span class="tag u">unproven</span> marks claims that someone has put forward but for which there is neither a proof nor reliable evidence. {#ch8.p1}
:::

::: strings
ch8.list: <li><span class="tag e">established</span><strong>Factoring large numbers and discrete logarithms</strong> (RSA, elliptic curves): an exponential speedup over the best known classical algorithms. Note that no one has proved a classical algorithm cannot be faster; it is only that nobody has found one in fifty years.</li><li><span class="tag e">established</span><strong>Simulating quantum systems themselves</strong> (molecules, materials): this was Feynman's original motivation for quantum computers in 1982. A quantum computer can efficiently simulate the time evolution of quantum systems whose interactions are local (shown by Lloyd in 1996), whereas the known general classical methods have costs that grow exponentially with the number of particles. But which molecules and materials really need it, and whether classical approximations are good enough, is still being studied.</li><li><span class="tag e">established</span><strong>Unstructured search</strong>: a quadratic speedup, and it has been proved that nothing better is possible (Chapter 6).</li><li><span class="tag u">unproven</span><strong>Combinatorial optimisation</strong> (scheduling, routing, portfolios): no exponential speedup has been proved, and there is so far no reliable evidence that quantum heuristics beat the best classical heuristics.</li><li><span class="tag u">unproven</span><strong>Machine learning</strong>: some claimed exponential speedups were later matched by “dequantised” classical algorithms (Ewin Tang's 2018 recommendation-system algorithm is the best-known example); loading large amounts of data into a quantum state is itself the bottleneck.</li>
:::

::: prose ch8-2
In the language of computational complexity, the class of problems a quantum computer can solve efficiently is called **BQP**. It is known to include factoring and discrete logarithms. It is widely believed, but not proved, that it does not include NP-complete problems (such as the general travelling salesman problem). Anyone who says a quantum computer can “solve all optimisation problems instantly” is claiming something no one has proved and most researchers think is false. {#ch8.p2}
:::

::: prose ch8-3
### When a quadratic speedup pays off {#ch8.model.title}

A classical computer checks R<sub>c</sub> candidates per second; a quantum computer makes R<sub>q</sub> black-box calls per second (each call runs a whole error-corrected subroutine, so it is much slower). Drag the two speeds and see where the two time curves cross. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Time taken by classical brute-force search and by Grover's search as the problem size grows, logarithmic scale
ch8.cv.classical: Classical: N / Rc
ch8.cv.grover: Grover: (π/4)√N / Rq
ch8.ctl.rc: Classical checks per second
ch8.ctl.rq: Quantum calls per second
ch8.read.n: Break-even problem size N*
ch8.read.t: Time at break-even
ch8.read.gap: Speed ratio Rc / Rq
:::

::: prose ch8-4
The break-even point has a simple formula: √N\* = (π/4) × R<sub>c</sub> / R<sub>q</sub>, and the break-even time t\* = N\*/R<sub>c</sub> = (π/4)² R<sub>c</sub> / R<sub>q</sub>². If the quantum side takes 10 times fewer steps per second, the break-even time becomes 100 times longer. The default speeds (classical 10⁹ per second, quantum 100 per second) are illustrative, not measured. With these settings the two break even at N ≈ 6×10<sup>13</sup>, which takes about 17 hours. In 2021, Babbush and colleagues made estimates of this kind using fairly concrete error-correction overheads, and concluded that for applications with only a quadratic speedup, a practical advantage is hard to reach on foreseeable error-corrected hardware, so attention should go to speedups beyond quadratic. The classical side can also use a thousand cores in parallel, but Grover's algorithm cannot be shared out that way: splitting the search across k quantum computers speeds it up only by √k, whereas k classical cores can speed it up by k. {#ch8.p3}

This is a model that compares only asymptotic step counts. It ignores the shortcuts classical algorithms often have (pruning, heuristics), and it ignores how the quantum side's error-correction overhead grows with problem size. A real break-even point is usually further out than the one shown here. {#ch8.limit .take}
:::

::: strings
ch8.unit.rate: {v}/s
ch8.cv.x: Problem size N (logarithmic scale)
ch8.cv.y: Time (logarithmic scale)
ch8.cv.cross: Break-even
ch8.cv.sec: 1 sec
ch8.cv.day: 1 day
ch8.cv.year: 1 year
ch8.say.always: The two sides take about the same number of steps per second (real quantum computers are far from this). In that case the break-even N ≈ {N} is below 2: for any problem size, Grover is faster.
ch8.say.fast: The two break even at N ≈ {N}, where both take <em>{t}</em>. Only for problems larger than this does the quantum side win.
ch8.say.mid: The two break even at N ≈ {N}, where both take <em>{t}</em>: the quantum computer has to run this long continuously just to catch up with the classical one.
ch8.say.long: The two break even at N ≈ {N}, where both take <em>{t}</em>, longer than any practical computation: a quadratic speedup of this kind is, in practice, no speedup at all.
:::

::: prose ch9
Every operation has a small chance of error. The number of errors in a whole circuit is roughly the number of steps times the error rate; once this number approaches 1, interference is washed out. {#ch9.law .law}

In Chapter 2, “the environment peeking at the path” made interference disappear. Real qubits are constantly being peeked at by the environment: material defects in superconducting circuits, stray electric fields in ion traps, thermal radiation around atoms. Two time constants describe this leakage. <strong>T<sub>1</sub></strong> is the energy relaxation time, the characteristic time for |1⟩ to fall back to |0⟩ by itself. <strong>T<sub>2</sub></strong> is the coherence time, the characteristic time after which the relative phase φ between 0 and 1 is scrambled. Another common number is the **gate fidelity**: how closely the result of one gate operation matches the ideal result. One minus it is that gate's error rate. {#ch9.p1}

What matters is the ratio: during the time one gate operation takes, how large is the chance of error? The best two-qubit gates today have error rates around one in a thousand (Chapter 11 gives specific figures and sources). {#ch9.p2}
:::

::: strings
dg.noise.cap: Figure 8. Where the model below injects errors (drawn for 3 qubits and 1 round; the model uses more qubits and rounds). Each red cross is a place where an error can occur: one per qubit, after each layer.
:::

::: prose ch9-2
### Add noise to Grover's search {#ch9.model.title}

Choose the number of qubits and the error rate per step. After each step of the Grover circuit, the simulator gives every qubit a random error with this probability. Depolarising noise is a random X, Y or Z; dephasing only gives Z. Then 200 independent runs are averaged. The grey line is the noiseless formula, the cyan line is the noisy result, and the dashed line is the probability of a random guess, 1/N. {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Probability of measuring the target as rounds increase in Grover's search, with and without noise
ch9.cv.ideal: No noise
ch9.cv.noisy: With noise
ch9.cv.guess: Random guess
ch9.ctl.n: Number of qubits n
ch9.ctl.p: Error rate per qubit per step
ch9.ctl.kind: Type of noise
ch9.kind.depol: Depolarising
ch9.kind.dephase: Dephasing only
ch9.read.ideal: Best probability without noise
ch9.read.best: Best probability with noise
ch9.read.err: Expected errors by the best round
ch9.read.guess: Random-guess probability 1/N
:::

::: prose ch9-3
With 6 qubits and an error rate of 0.5% per step, at the best round, round 6, about 1.1 errors are expected, and the best probability falls from 99.7% to about 47%, reached at round 5. Cutting the error rate to 0.1% gives about 0.22 expected errors, and the best probability returns to about 88%. Raising the number of qubits to 8 makes the best round 12. The circuit is deeper, and at the same 0.5% error rate the best probability is only about 18%. This is why a quantum computer without error correction can run only very shallow circuits: the number of steps times the error rate must be clearly less than 1. At an error rate of one in a thousand, the operations on all the qubits in a whole circuit can add up to only a few hundred. {#ch9.p3}

Dephasing (Z errors only) is just as deadly to Grover, because it directly changes the signs of the amplitudes, and signs are all that interference works with. Compare by switching the noise type to “dephasing only”. {#ch9.p4}

Here every qubit has the same probability of error at each step, the errors are independent of one another, and no qubit leaks out of the computational space. A multi-controlled Z gate is counted as one step; real hardware must split it into several two-qubit gates, which makes the circuit deeper. Real device noise is correlated and drifts, and is usually worse than this model. The numbers on the page are averages over 200 random runs, so they carry a sampling error of two or three percentage points: averaging the noise channel exactly (with a density matrix) gives 48%, 84% and 18% for the three figures above. {#ch9.limit .take}
:::

::: strings
ch9.unit.best: {p}% (round {k})
ch9.unit.ideal: {p}% (round {k})
ch9.cv.prob: Probability of measuring the target
ch9.cv.k: Rounds k
ch9.say.clean: No noise: after {k} rounds, the probability is {p}%, matching the formula.
ch9.say.ok: At the best round, round {k}, about {e} errors are expected. The best probability falls from {ideal}% to <em>{best}%</em>, which is still usable.
ch9.say.hurt: At the best round, round {k}, about {e} errors are expected. The best probability falls to <em>{best}%</em>, reached at round {kb}.
ch9.say.hurtEarly: At the best round, round {k}, about {e} errors are expected. The best probability falls to <em>{best}%</em>, and it occurs at round {kb}, earlier than without noise: the deeper the circuit, the more errors accumulate, so measuring earlier is better.
ch9.say.dead: At the best round, round {k}, about {e} errors are expected. The best probability is only {best}%, while a random guess would give {guess}%: interference has been almost entirely washed out by the noise.
:::

::: prose ch10
Redundantly encode one logical qubit in several physical qubits, and repeatedly measure “where do they disagree”, without looking at the qubits' values. As long as the physical error rate is below a threshold, adding redundancy makes the logical error rate fall exponentially. {#ch10.law .law}

Ordinary error correction is simple: copy a bit three times and read it by majority vote. Quantum bits cannot do this. An unknown quantum state cannot be copied (the **no-cloning theorem**), nor can it be read directly, because reading it collapses it. {#ch10.p1}

The trick is to measure only **parity**. Encode α|0⟩ + β|1⟩ as α|000⟩ + β|111⟩. This is not copying; it is entanglement. Then use two ancilla qubits to measure “are qubits 1 and 2 the same?” and “are qubits 2 and 3 the same?”. These two answers are called the **syndrome**. They tell you only where an error occurred and know nothing about α and β, so measuring them does not disturb the state. {#ch10.p2}
:::

::: prose ch10-2
### Three-qubit repetition code: inject an error and watch it recover {#ch10.modelA.title}

Click a button to inject an error on one data qubit, then watch how the syndrome measured by the two ancilla qubits points to where the error is, and whether the logical state is restored after correction. The error can be a bit flip (X) or a phase flip (Z). All of this runs in a 5-qubit simulator. {#ch10.modelA.how .how}
:::

::: strings
ch10.modelA.aria: Three data qubits and two ancilla qubits, with the injected error, the measured syndrome and the correction action
ch10.ctl.kind: Type of injected error
ch10.kind.X: Bit flip X
ch10.kind.Z: Phase flip Z
ch10.btn.clear: Clear error
ch10.read.syn: Syndrome (1–2 / 2–3)
ch10.read.fix: Correction
ch10.read.fid: Fidelity with the original state
ch10.read.res: Result
:::

::: prose ch10-3
### Logical error rate against physical error rate {#ch10.modelB.title .sub3}

Each data qubit flips independently with probability p. The solid line is the exact logical error rate 3p² − 2p³ (failure requires two or three qubits to err together). The dots are the failure fraction from the simulator running 2000 rounds at the current p. The dashed line is the error rate without encoding, p. {#ch10.modelB.how .how}
:::

::: strings
ch10.modelB.aria: Logical error rate of the repetition code against physical error rate
ch10.ctl.p: Physical error rate p
ch10.read.raw: Without encoding
ch10.read.pl: With encoding (formula)
ch10.read.mc: With encoding (simulation, 2000 rounds)
ch10.read.gain: Improvement factor
:::

::: prose ch10-4
### Surface code: distance, threshold and overhead {#ch10.modelC.title .sub3}

The surface code is today's leading scheme: physical qubits are arranged in a d × d square grid, protecting against both bit flips and phase flips. Drag the physical error rate p and the target logical error rate to see what code distance d is needed, and how many physical qubits each logical qubit requires. It uses the approximation common in resource estimates, p<sub>L</sub> ≈ 0.1 × (p / p<sub>th</sub>)<sup>(d+1)/2</sup>, with the threshold p<sub>th</sub> taken as 1%. {#ch10.modelC.how .how}
:::

::: strings
dg.surface.cap: Figure 9. Surface codes of distance 3 and 5 (qubit counts drawn using 2d² − 1). Each measurement qubit deals only with the 2 or 4 data qubits around it, and repeatedly reports whether the parity of those qubits has changed. The distance d is the side length of the grid: for the logical qubit to fail, at least a chain of d data qubits must err together.
ch10.modelC.aria: Logical error rate per round of the surface code against code distance, logarithmic scale
ch10.ctl.sp: Physical error rate p
ch10.ctl.st: Target: logical error rate per round
ch10.read.d: Code distance d needed
ch10.read.q: Physical qubits per logical qubit (2d² − 1)
ch10.read.got: Logical error rate per round achieved
ch10.read.lam: Each increase of distance by 2 divides the error rate by
:::

::: prose ch10-5
Two results. First, at p = 10% the repetition code lowers the error rate to 2.8%, but once p exceeds 50%, encoding makes things worse: there is a **threshold**. Second, below the threshold, the surface code multiplies the error rate by p/p<sub>th</sub> each time the distance increases by 2. At a physical error rate of 0.1% (a tenth of the threshold), reaching 10<sup>−12</sup> per round needs d = 21, with 881 physical qubits per logical qubit. Each drop in the physical error rate cuts the overhead a lot: at p = 0.01%, d = 11 is enough, with 241 physical qubits. {#ch10.p3}

This is the difference between “physical qubits” and “logical qubits”, and the most important thing to know when reading quantum computing news. A thousand physical qubits is not a thousand usable qubits. With a surface code at a 0.1% physical error rate, a thousand physical qubits are just enough for one logical qubit whose chance of error per round is one in a trillion. Shor's algorithm and chemistry simulations need a thousand or more logical qubits, so resource estimates run from hundreds of thousands to millions of physical qubits. More economical codes, such as the qLDPC codes IBM has adopted, could cut the overhead by about an order of magnitude, at the price of connections between qubits over longer distances. {#ch10.p4}

The coefficients 0.1 and 1% in the formula are commonly used approximations; the true values depend on the specific form of the noise and on the decoding algorithm. The “magic-state factories” needed for non-Clifford gates are not counted here, and they often account for a large share of the total qubit count. The repetition-code simulation assumes that the syndrome measurement itself makes no errors. {#ch10.limit .take}
:::

::: strings
ch10.ctl.e: Qubit {q} has an error
ch10.fix.none: None
ch10.fix.q: Flip qubit {q}
ch10.res.ok: Recovered
ch10.res.bad: Logical error
ch10.cv.data: Data qubits
ch10.cv.anc: Ancilla qubits
ch10.cv.parity: Parity
ch10.cv.fix: Correction
ch10.cv.q: Qubit {q}
ch10.say.none: No error: both syndromes are 0, so nothing needs to be done.
ch10.say.fixed: Qubit {q} was flipped. The syndrome ({s1}, {s2}) points to it, and after flipping it back the fidelity is <em>{f}</em>. The logical state is fully restored, and at no point did we measure α or β.
ch10.say.two: Two qubits flipped at once. The syndrome points to the remaining one, so the “correction” flips all three, and the encoding becomes α|111⟩ + β|000⟩. This is a logical error, and the fidelity is only {f}.
ch10.say.three: All three qubits flipped. Both syndromes are 0, so nothing is detected: the whole logical qubit has been flipped, with fidelity {f}.
ch10.say.z: Phase error (Z). The syndrome measures whether qubits are equal, and Z does not change that, so the syndromes are all 0, nothing is corrected, and the fidelity drops to {f}. This code guards only against bit flips; it is blind to phase flips.
ch10.say.zcancel: An even number of phase errors cancelled out, fidelity {f}. But this is coincidence: the code cannot see phase errors at all.
ch10.say.mixed: Both a bit flip and a phase flip. Syndrome ({s1}, {s2}), correction: {fix}, and fidelity after correction <em>{f}</em>. This code can see only bit flips.
ch10.unit.gain: {v} times
ch10.cv.p: Physical error rate p
ch10.cv.pl: Logical error rate
ch10.cv.raw: Without encoding
ch10.cv.code: Repetition code
ch10.say.B.zero: p = 0: no errors, so encoding makes no difference.
ch10.say.B.near: p = {p}%: with encoding the logical error rate is <em>{pl}%</em>, only a little lower than without encoding. This is already close to the break-even point of 50%.
ch10.say.B.better: p = {p}%: with encoding the logical error rate is <em>{pl}%</em>, which is 1/{x} of the unencoded rate.
ch10.say.B.even: p = {p}%: the same before and after encoding. This is the break-even point.
ch10.say.B.worse: p = {p}%: encoding is actually worse ({pl}% is greater than {p}%). When there are too many errors, majority vote “corrects” the right minority away.
ch10.cv.d: Code distance d
ch10.cv.pL: Logical error rate per round
ch10.cv.target: Target
ch10.say.C.below: p = {p}%, which is {r} the threshold. Each increase of distance by 2 divides the logical error rate by {lam}. To reach {target}, you need d = {d}, and <em>{q} physical qubits</em> per logical qubit.
ch10.say.C.above: p = {p}%, not below the threshold of 1%: a larger code has more places for errors, so the logical error rate rises instead. Above threshold, error correction does not help.
ch10.say.C.far: p = {p}%, only a little below the threshold. Reaching {target} needs a code distance above 201. Close to the threshold, error correction becomes ruinously expensive.
:::

::: prose ch11
Today's record is: about a hundred high-quality physical qubits, two-qubit gate error rates around one in a thousand, and error correction that has only just crossed its threshold. By published resource estimates, the gap to breaking RSA or doing useful chemistry simulations is still two to three orders of magnitude in qubit count. {#ch11.law .law}

Each item in this chapter is dated, and the sources are listed at the foot of the page (this page's content was checked in November 2026). The labels distinguish several different things. <span class="tag d">demonstrated</span> marks published experimental results. <span class="tag c">vendor claim</span> marks results or plans announced by an interested party that have not been independently established. <span class="tag x">contested</span> marks results that have been published but seriously challenged by other researchers. <span class="tag s">estimate</span> marks figures calculated under stated assumptions, not predictions. <span class="tag e">standard</span> marks decisions by standards bodies. {#ch11.p1}
:::

::: strings
dg.gap.cap: Figure 10. Physical qubit counts: demonstrated (cyan) and required by each resource estimate (purple), on a log scale where each tick is a factor of 10. The values are those on the cards below. The two sides cannot be compared by count alone: each estimate assumes a specific error rate, and their premises are given on the cards.
dg.bloch.aria: Bloch sphere schematic: the north pole is |0⟩, the south pole is |1⟩. The angle between the state arrow and the vertical axis is θ, and the angle it has turned around the vertical axis is φ
dg.bloch.pole: North pole |0⟩, south pole |1⟩: along Z, the result is definite.
dg.bloch.theta: θ sets the probability of 0 along Z: cos²(θ/2).
dg.bloch.phi: φ is the relative phase: invisible along Z, seen along X or Y.
dg.mz.aria: Mach–Zehnder interferometer schematic: a photon is split by the first beam splitter into upper and lower paths; the upper path passes phase φ; the paths meet at the second beam splitter and reach two detectors. Beside it is the equivalent quantum circuit: H, P(φ), H, measurement
dg.mz.src: Photon
dg.mz.bs: Beam splitter
dg.mz.phase: Phase φ
dg.mz.up: Upper
dg.mz.low: Lower
dg.mz.d0: Detector 0
dg.mz.d1: Detector 1
dg.mz.same: The same thing as a quantum circuit:
dg.mz.g1: First beam splitter
dg.mz.g2: Phase on upper path
dg.mz.g3: Second beam splitter
dg.mz.g4: Two detectors
dg.chsh.aria: CHSH game schematic: the referee sends bit x to Alice and y to Bob. They cannot communicate, and answer a and b. Before the game they share an entangled pair of qubits
dg.chsh.ref: Referee: random x and y
dg.chsh.alice: Alice
dg.chsh.aliceDo: Gets x, sends a
dg.chsh.bob: Bob
dg.chsh.bobDo: Gets y, sends b
dg.chsh.wall: No communication
dg.chsh.pair: Entangled pair, shared in advance
dg.chsh.rule: Win if a ⊕ b = x ∧ y
dg.amps.aria: Comparison: three ordinary bits are at this moment just one of eight combinations. A three-qubit state gives each of the eight combinations its own complex amplitude, shown by eight arrows
dg.amps.classical: 3 ordinary bits: one of these at a time
dg.amps.quantum: 3 qubits: one amplitude per combination
dg.amps.count: 2³ = 8 complex numbers; n qubits need 2ⁿ
dg.dj.aria: Deutsch–Jozsa circuit: three input qubits start at |0⟩ and one answer qubit starts at |1⟩. Each first passes an H gate, then all go into the black box together. The input qubits pass H again and are measured. Four dashed lines mark steps 0 to 3
dg.dj.oracle: Black box f
dg.dj.in: Three input qubits: measured at the end
dg.dj.ans: Answer qubit: not measured
dg.grover.aria: Geometry of Grover's search: the state arrow lies in the plane spanned by “target” and “all the other options”. Each round turns it toward the target by 2θ. For N = 64 it is almost vertical after 6 rounds
dg.grover.yaxis: Target
dg.grover.xaxis: Other {rest} options
dg.grover.scale: For N = {N}, θ ≈ {th}° (sin θ = 1/√N). Each round turns 2θ toward the target; round {k} reaches {end}°, almost on target.
dg.grover.rule: Turn past the target and the probability falls.
dg.shor.aria: Three stages of Shor's algorithm: first, classically choose a base a. Then the quantum circuit: the counting register passes H gates and controls multiplication of the working register by powers of a; an inverse quantum Fourier transform and a measurement give y. Finally, classically, continued fractions read the period r and a gcd is taken
dg.shor.s1t: ① Classical
dg.shor.s1: Choose an a coprime to N
dg.shor.s2t: ② Quantum: find the period
dg.shor.s3t: ③ Classical
dg.shor.s3: Read period r from y / 2ᵗ by continued fractions
dg.shor.s3b: Then compute gcd(a^(r/2) ± 1, N)
dg.shor.count: Counting register: t qubits
dg.shor.work: Working register
dg.noise.aria: Noise model schematic: a Grover circuit on three qubits. It starts with one layer of H, then each round has six layers: black box, H, X, multi-controlled Z, X, H. After each layer, a red cross on every qubit marks a possible error location
dg.noise.orc: Black box
dg.noise.round: One round = {L} layers
dg.noise.count: {n} qubits × (1 initial layer + one round of {L} layers) = {n} × {per} = {tot} places where an error can occur. For n qubits and k rounds, it is n × (1 + {L}k).
dg.surface.aria: Schematic of surface codes of distance 3 and distance 5: data qubits sit in a square grid, with a measurement qubit in the middle of each square and of each half-square on the edges. The two colours of squares check the two kinds of error
dg.surf.count: d = {d}: {data} data + {meas} measurement = {tot}
dg.surf.data: Data qubits
dg.surf.meas: Measurement qubits (ancillas)
dg.surf.x: Checks bit flips
dg.surf.z: Checks phase flips
dg.gap.aria: Physical qubit counts on a log scale: machines demonstrated today have from one hundred to a few thousand qubits, and published resource estimates range from over 20,000 to about 20 million
dg.gap.today: Helios and Willow (whole machines)
dg.gap.atoms: Harvard neutral atoms
dg.gap.array: Caltech array (no two-qubit gates)
dg.gap.cat: 2026: RSA-2048, cat qubits
dg.gap.pin: 2026: RSA-2048, qLDPC codes
dg.gap.ecc: 2026: 256-bit elliptic curve
dg.gap.g25: 2025: RSA-2048, surface code
dg.gap.fe: 2020: FeMoco molecule
dg.gap.g19: 2019: RSA-2048
:::

::: prose ch11-2
### Five hardware approaches {#ch11.h.tech .sec}
:::

::: strings
ch11.tech: <li><strong>Superconducting circuits</strong> (Google, IBM, etc.): microwave resonant circuits on a chip. Gates are fast (on the order of tens of nanoseconds), and the chip must be cooled to about a hundredth of a degree above absolute zero (10 to 20 millikelvin). The difficulties are wiring and material defects, and coherence times are on the order of a hundred microseconds.</li><li><strong>Ion traps</strong> (Quantinuum, IonQ, etc.): single ions suspended in a vacuum by electromagnetic fields. The qubits are naturally identical, and gate fidelities are the highest. But gates are slow (tens to hundreds of microseconds), a trap can hold only a limited number of ions, and scaling up relies on moving ions around.</li><li><strong>Neutral atoms</strong> (QuEra, Atom Computing, Pasqal, etc.): atoms held by laser “optical tweezers”. Thousands can be arranged, and they can be moved during a computation. Two-qubit gates use Rydberg states, and their fidelity is still catching up.</li><li><strong>Photons</strong> (PsiQuantum, Xanadu, etc.): photons as qubits, which can be transmitted at room temperature. The difficulties are photon loss, and gates between photons must be “triggered” by measurement.</li><li><strong>Semiconductor spins</strong> (Intel, Diraq, etc.): the spin of a single electron in silicon, which can borrow processes from chip factories. Qubit counts are still small.</li>
:::

::: prose ch11-3
### Hardware and error-correction records {#ch11.h.hw .sec}
:::

::: prose ch11-4
### Extrapolate from Willow's measured Λ {#ch11.model.title}

On the Willow chip, Google measured a surface code of distance 7 with a logical error rate of 0.143% per round, and each increase of distance by 2 divides the error rate by Λ = 2.14. Use the paper's own scaling, ε<sub>d</sub> = ε<sub>7</sub> / Λ<sup>(d−7)/2</sup>, to extrapolate outward and see what code distance is needed to reach a target. Then drag Λ to see what happens if the hardware gets somewhat better. {#ch11.model.how .how}
:::

::: strings
ch11.model.aria: Logical error rate per round against code distance, extrapolated from Willow's measured error rate and Λ, logarithmic scale
ch11.ctl.lam: Λ (suppression factor)
ch11.ctl.t: Target: logical error rate per round
ch11.read.d: Code distance d needed
ch11.read.q: Physical qubits per logical qubit
ch11.read.eps: Extrapolated error rate per round
ch11.read.meas: Measured (Willow, distance 7)
:::

::: prose ch11-5
Extrapolating from the measured Λ = 2.14: one error per million rounds needs code distance 27 (1457 physical qubits per logical qubit), and 10<sup>−12</sup> needs code distance 63 (7937 qubits). If Λ could be raised to 4, the latter drops to code distance 39. The extrapolation assumes Λ stays the same at larger code distances. This has not been verified: correlated errors, such as those from cosmic rays, may show up at some scale. {#ch11.p2}

### The “quantum advantage” dispute {#ch11.h.adv .sec}
:::

::: prose ch11-6
### How many qubits: resource estimates {#ch11.h.est .sec}
:::

::: prose ch11-7
### Cryptography has started to move {#ch11.h.pqc .sec}
:::

::: prose ch11-8
What is needed next? To run a useful fault-tolerant algorithm, the following must all hold at the same time: two-qubit gate error rates stable below one in a thousand (whole ion-trap machines have already reached this; superconducting and neutral-atom machines are still at a few in a thousand); Λ clearly above 2, and kept up as the code distance grows (so far measured only up to distance 7); qubit counts raised from about a hundred to more than 100,000 while keeping quality (no one has done this yet); decoders that keep up in real time, and magic-state factories fast enough. Several companies' roadmaps put the first fault-tolerant machine around 2029. These are the companies' claims, and this page makes no prediction. {#ch11.p3}
:::

::: strings
ch11.unit.meas: {e}%, Λ = {l}
ch11.cv.d: Code distance d
ch11.cv.eps: Logical error rate per round
ch11.cv.meas: Measured
ch11.cv.target: Target
ch11.say.base: Extrapolated with Λ = {lam}, reaching {target} needs code distance {d}, about <em>{q} physical qubits</em> per logical qubit. Willow's whole chip has {chip} qubits.
ch11.say.good: With Λ = {lam}, reaching {target} needs only distance {d}, with <em>{q} physical qubits</em> per logical qubit. Λ is set by how far the physical error rate is from the threshold, which is why everyone is racing to lower two-qubit gate error rates.
ch11.say.far: Λ = {lam} is too close to 1: reaching {target} needs a code distance above 401.
:::

::: prose ch12
When you see a news story about quantum computing, first ask: is it physical or logical qubits, what is the error rate, is the task useful, has the best classical algorithm been tried, and who is speaking? {#ch12.law .law}

Back to the opening question. A quantum computer is not a faster ordinary computer. What it can do is, on a few problems with special structure, gather the amplitudes of right answers using interference. The five questions below help you judge how close a news story comes to that. {#ch12.p1}

{.plain .qs}
1. **Physical or logical qubits?** “A thousand qubits” almost always means physical qubits. Ask about the two-qubit gate error rate, and whether error correction is in use (Chapters 9 and 10). {#ch12.q1}
2. **What is the number of steps times the error rate?** Without error correction, this number must be clearly less than 1 for the result to mean anything (Chapter 9). With error correction, look at Λ and the logical error rate per round (Chapters 10 and 11). {#ch12.q2}
3. **Is the task useful, and can it be verified?** Random-circuit sampling shows that the hardware is hard to simulate, but it solves no problem anyone cares about (Chapter 11). {#ch12.q3}
4. **Has the best classical algorithm been tried?** Every “quantum advantage” claim waits for people doing classical simulations to respond, which often takes months to years (Chapters 4 and 11). {#ch12.q4}
5. **What level is the speedup?** Exponential (factoring, quantum simulation), quadratic (search; Chapter 8 explains why it is hard to make pay off), or not proven (optimisation, machine learning)? {#ch12.q5}

If the systems you manage use RSA or elliptic-curve cryptography (almost all HTTPS, VPNs and software signing do), you do not need to wait for quantum computers to act. First inventory where these algorithms are used, then see which data must stay secret for ten years or more. In those places, give priority to switching to post-quantum algorithms, or to “hybrid” schemes that use old and new algorithms together. Desktop Chrome has used hybrid post-quantum key exchange by default since version 124 (April 2024), and Firefox added support for it in version 132 (October 2024). {#ch12.p2}

*The short answer*: a quantum computer can efficiently factor large numbers and compute discrete logarithms (so today's public-key cryptography needs replacing), can simulate molecules and materials (its most natural use), and offers a quadratic speedup on search problems (which is hard to make pay off in practice). It cannot “try all the answers at once”, and no known method solves general NP-complete problems efficiently. These uses are still separated from practice by one hurdle: error correction. Turning a physical error rate of one in a thousand into a logical error rate of one in a trillion takes several hundred to a thousand physical qubits per logical qubit, and today's best machines have only about a hundred high-quality physical qubits. {#ch12.sum .sum tag=div}

Related pages: <a href="../../../math/algebra/complex-numbers/">Complex Numbers · Rotation on the Plane</a> · <a href="../../../math/linear-algebra/linear-transform/">2D Linear Transformations · How Matrices Move the Plane</a> · <a href="../../../math/linear-algebra/eigenvectors/">Eigenvalues & Eigenvectors · The Directions a Matrix Cannot Turn</a> · <a href="../../../signal/transforms/fourier/">The Fourier Transform · One Interaction at a Time</a> · <a href="../../../physics/modern/quantum-basics/">Quantum Basics · Possibility Before Outcome</a> · <a href="../../../physics/modern/double-slit/">The Double-Slit Experiment · Single Particles Still Build Fringes</a> · <a href="../../../computing/systems/rsa-encryption/">RSA Public-Key Encryption · Easy to Multiply, Hard to Split</a> · <a href="../../../computing/systems/a-secret-in-public/">Agreeing on a Secret in Plain Sight</a> {#ch12.links style="margin-top:2em"}
:::

::: prose footer
What Quantum Computers Can Actually Do · <a href="../../../">knowledge.integ.life</a><br>Simulator: state-vector simulation with complex amplitudes (up to 10 qubits), standard quantum gates, and measurement by the Born rule. Noise is averaged by the quantum-trajectory method (random Pauli errors). See Nielsen and Chuang, “Quantum Computation and Quantum Information”, chapters 1, 4, 5, 6, 8 and 10. Models by chapter: the Bloch sphere and the Born rule; Mach–Zehnder interference and dephasing; the CHSH game (Clauser, Horne, Shimony, Holt 1969); the Deutsch–Jozsa algorithm (1992); Grover's search (1996) and its lower bound (Bennett et al. 1997); Shor's algorithm (1994) and continued fractions; the heuristic complexity of the number field sieve; the break-even point of a quadratic speedup (Babbush et al., PRX Quantum 2, 010103, 2021); the three-qubit repetition code; the error-rate scaling of surface codes (form from Fowler et al., PRA 86, 032324, 2012; the coefficients 0.1 and threshold 1% are the values commonly used in resource estimates since Fowler and Gidney, arXiv:1808.06709, Sec. XV); and the Λ scaling of Willow (Google Quantum AI, Nature 638, 920, 2025).<br>Sources for the frontier data (checked November 2026): Google Quantum AI, Nature 638, 920 (2025), the Willow spec sheet and Google blog (2024-12-09); Ransford et al., arXiv:2511.05465 (Helios; Nature 2026, doi:10.1038/s41586-026-10676-4); IonQ et al., arXiv:2510.17286 and the IonQ press release 2025-10-21; Manetsch et al., Nature 647, 60 (2025); Bluvstein et al., arXiv:2506.20661 (Nature 2025, doi:10.1038/s41586-025-09848-5); Quantinuum press release 2026-10-19 and media coverage; Microsoft Azure Quantum, Nature 638, 651 (2025) and the editors' statement in its peer-review file, with the 2026 challenge (Legg) and reply as reported in the media; IBM blog 2025-06-10; Arute et al., Nature 574, 505 (2019); Pednault et al., arXiv:1910.09534, and the IBM Research blog “On ‘Quantum Supremacy’” (2019) for the 2.5-day figure; Pan, Chen, Zhang, PRL 129, 090502 (2022); Google blog 2025-10-22 (Nature s41586-025-09526-6), Bermejo et al., arXiv:2604.15427; King et al., Science 388, 199 (2025); Tindall et al., Science 392, 868 (2026); Gidney and Ekerå, Quantum 5, 433 (2021); Gidney, arXiv:2505.15917; Webster et al., arXiv:2602.11457; Pappalardo et al., IACR ePrint 2026/2665; Babbush et al., arXiv:2603.28846; Lee et al., PRX Quantum 2, 030305 (2021); Low et al., PRX 15, 041016 (2025); NIST FIPS 203/204/205 (2024-08), HQC selection (2025-03), NIST IR 8547 (2026-10); RSA-250 factorisation (Boudot et al., 2020-02); RSA-260 factorisation (Eric Lu, Cognition company blog, 2026-09); RSA-896 factorisation (Stephen Weis, saweis.net, 2026-09); RSA-270 factorisation (forum post cited in Wikipedia's “RSA numbers” article, 2026-11); Chromium blog 2024-05-23 (Chrome 124); Firefox 132 release notes; Häner and Steiger, SC17 (45-qubit simulation); De Raedt et al., arXiv:2511.03359 (50-qubit simulation). {#footer .wrap tag=div}
:::

::: strings
fr.asOf: As of {mon} {y}
fr.kind.demo: Demonstrated
fr.kind.claim: Vendor claim
fr.kind.contested: Contested
fr.kind.estimate: Estimate
fr.kind.standard: Standard
fr.willow: <strong>Google Willow</strong>: {q} superconducting qubits. On the chip used for the error-correction experiment, T<sub>1</sub> averages {t1} microseconds and the average two-qubit gate error is {cz}% (Google's spec sheet). Surface codes of distance 3, 5 and 7 divide the logical error rate by Λ = {lam} at each step. At distance 7 (using {d7q} qubits) it is {eps7}% per round ({cyc} microseconds per round). The logical qubit's lifetime is {life} times that of the best physical qubit. This was the first clear demonstration of a surface code operating below threshold.
fr.helios: <strong>Quantinuum Helios</strong>: {q} barium-ion qubits, with an average two-qubit gate error of {e2} (fidelity about {f2}%), a single-qubit gate error of {e1}, and a preparation and measurement error of {spam}. Published in Nature in June 2026.
fr.ionq: <strong>IonQ</strong> researchers report in a preprint that the error rate of one two-qubit gate is estimated at {e2}, that is, a fidelity above {f2}%, and that the ions did not need to be cooled to their ground state first. This is the figure for one gate measured on its own, not an average for a whole multi-qubit machine, so it cannot be compared directly with the item above. As of this page's check, no journal publication had been found.
fr.caltech: <strong>Caltech</strong>: an optical-tweezer array holding more than {atoms} neutral-atom qubits, with a coherence time of {t2} seconds. This is one of the qubit-count records, but this experiment did not perform two-qubit gates, so it is not yet a complete computer.
fr.harvard: <strong>Harvard et al.</strong> (neutral atoms, published in Nature in 2025): demonstrated a whole set of fault-tolerant architecture components on up to {atoms} atoms. A surface code operates below threshold, and the suppression factor reported in the paper is {lam} ± {lamErr}. Its value happens to match Willow's Λ, but these are two independent experiments.
fr.qlogical: <strong>Quantinuum</strong> announced a logical fidelity of {f}% on Helios using colour codes (at most {per} physical qubits per logical qubit), with the logical error rate divided by about {step} at each step up in code distance. The company says this is about {vs} times lower than the best published results from other platforms. According to media reports, this measures how well a logical qubit keeps its state (logical memory), not logical gate operations; the company released a preprint at the same time, which this page could not open to check. As of this page's check, no journal publication and no independent replication had been found.
fr.majorana: <strong>Microsoft “Majorana 1”</strong>: Microsoft announced a topological qubit chip. The Nature paper published alongside it has, in its public peer-review file, a statement from the editors: the results in the paper are not evidence that Majorana zero modes are present in the devices. According to several media reports, in June 2026 Nature published a Matters Arising comment by the physicist Henry Legg questioning the paper's “topological gap protocol”, together with Microsoft's reply. Microsoft maintains its conclusion.
fr.ibm: <strong>IBM roadmap</strong>: plans to deliver “Starling” in {year}, with {lq} logical qubits, running 100 million gates. It uses the “gross code”, a qLDPC code, to encode {codeK} logical qubits in {codePhys} physical qubits (including the qubits used for measurement). This is a plan, not an existing result.
fr.sycamore: <strong>Google Sycamore</strong> ({q} qubits) completed random-circuit sampling in {sec} seconds, and Google said a supercomputer would need 10,000 years. IBM then estimated that using disk storage would take only {ibmDays} days. In 2022, Pan, Chen and Zhang used tensor networks to complete the same sampling task on {gpus} GPUs in about {gpuH} hours. The task itself has no practical use.
fr.willowRcs: <strong>Google Willow</strong> completed a random-circuit sampling task in under {min} minutes, and Google says the supercomputer Frontier would need 10<sup>{exp}</sup> years. This is Google's estimate based on the best known classical algorithm, and classical algorithms have been improved again and again in the past (see the previous item).
fr.echoes: <strong>Google “Quantum Echoes”</strong> (using {q} of Willow's {chip} qubits to measure a quantity called an OTOC; published in Nature in October 2025): an experiment carried out and published by Google. Google estimates that it ran about {x} times faster than the best known classical algorithm on a supercomputer, and points out that a result of this kind can in principle be checked by repeating it on another quantum computer. As of this page's check in November 2026, no independent replication by another group on another quantum computer had been found, and neither had a successful classical reproduction or a published rebuttal. A preprint from April 2026 (Bermejo et al., with Google researchers among the authors) argues that a tensor-network method not tried before also fails. The “{x} times” figure is Google's estimate against the best known classical algorithm, not a proven lower bound.
fr.dwave: <strong>D-Wave</strong> published results in Science on quantum annealing simulating the dynamics of a magnetic material, and claimed that classical methods cannot do this in a reasonable time. Teams including the Flatiron Institute used tensor networks to do calculations of the same kind with modest computing resources, also published in Science in 2026. D-Wave replied that these classical calculations did not cover all the results in its paper. The two sides are still arguing.
fr.rsa2019: <strong>Gidney and Ekerå</strong>: assuming a physical error rate of {p}%, about {phys} physical qubits and {hours} hours to factor 2048-bit RSA (formally published in 2021).
fr.rsa2025: <strong>Gidney</strong>: assuming the same {p}% error rate and {cyc}-microsecond rounds, fewer than {phys} physical qubits and fewer than {days} days to factor 2048-bit RSA.
fr.rsa2026: <strong>Iceberg Quantum preprint</strong> (not peer-reviewed): using qLDPC codes, at an error rate of {p}% and with {cyc}-microsecond rounds, fewer than {phys} physical qubits factor 2048-bit RSA. This assumes longer-distance connections between qubits.
fr.rsaCat: <strong>Alice &amp; Bob preprint</strong> (not peer-reviewed; the company itself builds “cat qubits”): with cat qubits, a superconducting qubit that almost never suffers bit flips, about {phys} qubits and {days} days factor 2048-bit RSA. The premises are much stronger than the ones above: a phase-flip error rate of {pz}%, and bit flips occurring on average only about once every {bitflipYears} years. These are the paper's assumptions, not metrics of any existing device.
fr.ecc2026: <strong>Babbush, Gidney, Boneh et al. preprint</strong>: breaking 256-bit elliptic-curve cryptography needs fewer than {lq} logical qubits and fewer than {tof} Toffoli gates. On a superconducting architecture with an error rate of 0.1%, that is fewer than {phys} physical qubits, running for a few minutes. The circuits themselves are not published; the paper supports the figures with a zero-knowledge proof.
fr.femoco: <strong>Lee et al.</strong>: simulating FeMoco, the active site of nitrogenase, assuming an error rate of {p}%, about {phys} physical qubits and under {days} days. It is one of the most studied “useful” targets in chemistry.
fr.femoco2025: <strong>Low et al.</strong> (published in Physical Review X in 2025): new algorithms make simulations of this kind of iron-sulfur cluster, and of a catalyst that fixes carbon dioxide, {lo} to {hi} times faster than the best earlier methods. Resource estimates falling by an order of magnitude within a few years is the norm in this field.
fr.fips: <strong>NIST publishes the first batch of post-quantum cryptography standards</strong>: FIPS 203 (ML-KEM, key exchange), FIPS 204 (ML-DSA, signatures) and FIPS 205 (SLH-DSA, hash-based signatures). They rest on lattices and hash functions, and no known quantum attack breaks them efficiently at present.
fr.hqc: <strong>NIST selects HQC</strong>, as a backup key-exchange algorithm based on a different mathematical problem from ML-KEM.
fr.ir8547: <strong>NIST IR 8547 finalised</strong>: RSA, elliptic curves and other public-key algorithms vulnerable to quantum attack are no longer recommended after {dep}, and are disallowed in NIST standards after {dis}. One reason is “harvest now, decrypt later”: encrypted data intercepted today may still be decrypted in the future.
mon.1: January
mon.2: February
mon.3: March
mon.4: April
mon.5: May
mon.6: June
mon.7: July
mon.8: August
mon.9: September
mon.10: October
mon.11: November
mon.12: December
common.on: On
u.s: {v} s
u.min: {v} min
u.h: {v} h
u.d: {v} d
u.y: {v} y
u.pct: {v}%
u.ofTh: {v} times
:::
