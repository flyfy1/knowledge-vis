---
lang: en
title: How a Transistor Becomes a Logic Gate · a hands-on long read
desc: Lessons on logic gates always begin with "suppose we have a NAND gate". This essay opens the gate: a switch controlled by a voltage, the inverter built from one transistor above and one below, why its output is always cleaner than its input, how NAND and NOR are wired from switches in series and in parallel, and why a gate takes time and makes heat. Six circuit models to play with, then the transistors after FinFET, and a way to reason about power, frequency and voltage.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.v: {v} V
u.ps: {v} ps
u.ua: {v} µA
u.uw: {v} µW
u.fj: {v} fJ
u.ghz: {v} GHz
u.kohm: {v} kΩ
u.x: {v}×
u.pct: {v}%
u.of: {v} / {n}
u.stage: stage {v}
na: —
never: never
none: no errors
yes: yes
no: no
:::

# How a Transistor Becomes a Logic Gate {#hero}

::: strings
kicker: Computing · From First Principles · Rung 2 of 8
:::

Lessons on logic gates always begin with "suppose we have a NAND gate".<br>What is inside that gate, and why can billions of them be chained without going wrong? {.sub}

The rung below (How Everything Becomes Zeros and Ones) gave us one thing: photos, text, sound and numbers can all be written inside a machine as strings of 0s and 1s. But "0" and "1" are only marks on paper. Something in the machine has to actually **be** a 0 or a 1, and something has to turn one set of 0s and 1s into another by a rule. This rung answers a single question: **how does a transistor become a logic gate, and why does a signal not blur as it passes through billions of gates?** Chapter 1 shows that all we need is a switch that electricity can operate. Chapter 2 looks at the transistor as a switch, with one odd habit: an N-type transistor is good at pulling down, a P-type at pulling up. Chapter 3 puts one of each together as an inverter. Chapter 4 is the most important idea in the essay: why an inverter's output is cleaner than its input. Chapter 5 builds NAND and NOR gates from switches in series and in parallel. Chapters 6 and 7 explain why a gate takes time and why it gets hot. Chapter 8 says where these models differ from real chips, chapter 9 is the frontier, and chapter 10 is a way of reasoning whenever you see the words power, frequency and voltage together. {.lead}

This essay was written by an AI. Real-world figures come from the writer's own knowledge; a second AI instance reviewed them, also from its own knowledge, and neither opened the sources one by one; where the writer was unsure, the figure is rounded or left out. All six models run on one made-up "toy process": a {=c2.vdd} V supply, {=c2.vt} V thresholds and square-law transistors. The parameters were chosen to make the ideas clear and are not any factory's real data; every number is computed by the page's own code, and the last paragraph of each chapter says what its model leaves out. It helps to know what voltage, current and a capacitor are ([[power-converters#step2|capacitors]]). The physics of semiconductors, doping, the pn junction and why transistors leak, is in [[why-chips-are-hard|Why Chips Keep Getting Harder to Make]]; gates built from relays, why NAND is universal, and adders are in [[switches-that-compute|How a Pile of Switches Learned to Count]], which is the short version of this rung. Here those topics get a sentence or two and a link, and the space goes to the circuits themselves. {.note}

## All you need is a switch worked by electricity {#ch1}

::: strings
toc: A switch worked by electricity
:::

The bottom layer of a computer needs only one kind of part: a switch whose "button" is not a finger but the voltage on another wire. With it, the output of one circuit can press the switch of the next, and logic can be chained stage after stage. Relays, vacuum tubes and transistors all do this one job; they differ only in size, speed and power. {.law}

The light switch at home is pressed by a hand. A finger cannot be wired to another lamp, so a room full of switches cannot "consult" one another. For switches to consult, you need a switch whose button is itself electrical: when a certain wire carries a voltage, the switch closes; when it does not, the switch opens. Then whether one switch conducts can be decided by whether another switch conducts. [[switches-that-compute#ch1|Chapter 1 of How a Pile of Switches Learned to Count]] shows this with relays: two switches in series make AND, two in parallel make OR, and a switch fitted the other way round (closed until pressed) makes NOT. From these three you can build adders, memory and a whole computer, given enough of them.

::: diagram dg-switches keys=dg.sw
cap: Figure 1. Three generations of switches worked by electricity. In each, one signal controls whether a current can flow; only the way it controls it changes. Schematic, not to scale.
aria: Schematic: a relay, a vacuum tube and a transistor, each drawn as a box with a control signal and a controlled current
t1: Relay
d1: Coil pulls a metal arm
e1: milliseconds · wears out
t2: Vacuum tube
d2: Grid voltage blocks electrons
e2: microseconds · hot filament
t3: Transistor
d3: Gate voltage opens a channel
e3: picoseconds · tens of nm
:::

The relay is the most direct. Current through a coil makes an electromagnet, which pulls a metal arm across, and a contact on the arm closes another circuit. The Z3, built by Konrad Zuse in Germany in 1941, used a little over two thousand relays (about 2,600 is the figure usually quoted) and took seconds for a multiplication. The relay's faults are plain to see: the arm has to move, so each switch takes milliseconds; contacts spark and wear; and each relay is the size of a matchbox.

The vacuum tube replaced the moving arm with moving electrons. A filament heats the cathode, and electrons fly to the anode; between them sits a wire mesh, the grid, and a negative voltage on the grid pushes the electrons back while a slightly higher voltage lets them through. With no moving parts, switching takes microseconds. ENIAC, finished in 1945, used about eighteen thousand tubes and drew about 150 kilowatts; the filaments were always burning, tubes were always failing, and its maintainers spent their days hunting for dead ones.

The transistor shrinks all of this into a small piece of silicon. Computers today use the **MOSFET** (metal-oxide-semiconductor field-effect transistor). Its gate sits on the silicon across an extremely thin insulating layer. When the gate voltage is high enough, a conducting "channel" appears in the silicon underneath and connects the two ends, the source and the drain; remove the voltage and the channel vanishes. Like a relay it is a switch, but it has no contacts and no filament, its gate draws almost no current, it switches in picoseconds (trillionths of a second), and it measures tens of nanometres. A flagship phone chip today holds ten to twenty billion of them.

Why only two states? Some early machines were decimal; ENIAC itself stored each decimal digit in a group of ten tube circuits (flip-flops). But if one wire must carry ten distinguishable voltage levels, only a thin margin is left between neighbouring levels, and a little noise causes a misreading. With just "high" and "low", the margin is as large as it can be, and the switch is as simple as it can be: it only has to tell two things apart. Chapter 4 shows a deeper advantage of two levels: a good gate can "wipe the signal clean" at every stage, and that is easiest to do when there are only two levels.

All three generations do the same job, so everything that follows holds for relays too: series is AND, parallel is OR. What the transistor brought was not a new principle but **numbers**. And at large numbers two problems become serious. First, when billions of switches pass a signal along, does the signal drift out of shape? Second, when they switch billions of times a second, where do the time and the energy go? The first is chapter 4; the second, chapters 6 and 7. Before that, a look at the habits of a single transistor used as a switch.

This chapter has no model. The relay and tube figures (Z3, ENIAC) are the rounded numbers usually quoted in histories; "picoseconds" is the order of magnitude of one gate's delay today, and chapter 6 computes a specific number with a model. {.take}

## The transistor as a switch: N pulls down, P pulls up {#ch2}

::: strings
toc: N pulls down, P pulls up
:::

Seen from the circuit, a MOSFET is a switch: an NMOS conducts when its gate is at a high voltage, a PMOS when its gate is at a low voltage. But the switch has a habit: there must be at least one threshold voltage between its gate and the end it is connecting. So an NMOS can pull a node down to 0 but only up to "supply minus threshold"; a PMOS does the opposite. {.law}

First, the physics in three sentences, with the details elsewhere. Adding a little phosphorus to pure silicon leaves free electrons, making n-type; a little boron leaves "holes", making p-type ([[why-chips-are-hard#ch1|doping and carriers]]). Where n-type meets p-type a pn junction forms, which lets current pass easily in only one direction ([[why-chips-are-hard#ch2|the pn junction]]). When a MOSFET's gate voltage exceeds the **threshold voltage** V<sub>t</sub>, the silicon surface under the gate inverts into a channel and the source and drain connect; below the threshold the current does not drop to zero at once but falls off exponentially, which is where leakage comes from ([[why-chips-are-hard#ch3|the MOSFET and subthreshold swing]]). This essay does not derive any of that again; it treats the transistor as a switch with habits.

There are two kinds of transistor. In an **NMOS** the channel carries electrons, and it conducts when the gate is more than V<sub>t</sub> above the source. In a **PMOS** the channel carries holes, and it conducts when the gate is more than V<sub>t</sub> **below** the source. In logic circuits there are only two voltages: a "0" near 0 V and a "1" near the supply voltage V<sub>DD</sub>. So the rule fits in one sentence: with a 1 on the gate, the NMOS is on and the PMOS is off; with a 0 on the gate, the PMOS is on and the NMOS is off. In circuit diagrams the PMOS gate carries a small circle, meaning "active low".

::: diagram dg-np keys=dg.np
cap: Figure 2. The two transistors used as switches. The NMOS conducts when its gate is 1, the PMOS when its gate is 0; the small circle on the PMOS symbol means "the other way round". Schematic.
aria: Schematic: an NMOS symbol and its switch state for gate 1 and gate 0 on the left, a PMOS symbol and its states on the right
n: NMOS
p: PMOS
g1: gate = 1
g0: gate = 0
on: on
off: off
d: drain
s: source
gt: gate
:::

Which end is the "source"? That is where the habit comes from. A MOSFET's two ends are structurally the same, and which one acts as the source depends only on which end is at the higher voltage at that moment: for an NMOS the source is the lower-voltage end, for a PMOS the higher. Now let an NMOS pull a node from 0 up to 1: gate at V<sub>DD</sub>, one end at V<sub>DD</sub>, the other end on the node. Current flows into the node, the node voltage rises, and the node end is the source. When the source reaches V<sub>DD</sub> − V<sub>t</sub>, the gate is only V<sub>t</sub> above it and the channel is about to close. The node creeps ever closer to that voltage but never gets there.

In this essay's toy process, V<sub>DD</sub> = {=c2.vdd} V and V<sub>t</sub> = {=c2.vt} V, so the highest voltage an NMOS can pull the node to is {=c2.lim} V. Now let the NMOS pull the node from 1 down to 0: the source is the grounded end, which stays at 0 V, so the gate is always a full volt above it, the switch stays fully open, and the node is pulled cleanly to 0. The PMOS is the same thing in a mirror: it pulls up cleanly, but pulling down it stops at V<sub>t</sub>.

::: lab ch2-model
model.title: One transistor pulls a node up or down
model.how: Choose NMOS or PMOS, choose "pull up" (the node starts at 0 and the transistor connects it to the supply) or "pull down" (the node starts at 1 V and the transistor connects it to ground), then drag the gate voltage. The curve is the node voltage over time: gold is your transistor, grey is the other kind; the dashed line is the limit worked out from "when does the channel close".
ctl.dev: Transistor
ctl.task: Task
ctl.vg: Gate voltage
opt.n: NMOS
opt.p: PMOS
opt.up: pull up
opt.down: pull down
cv.aria: Node voltage against time
cv.x: time (ps)
cv.y: node voltage (V)
cv.lim: limit
read.end: Voltage at 200 ps
read.lim: Limit voltage
read.t90: Time to 90% of the swing
read.ion: Current when fully on
say.full: {dev}, {task}: at 200 ps the node is at <em>{end}</em>, and it covered 90% of the swing in {t}. The gate stayed well clear of the source all along, so the switch was fully open the whole way.
say.stuck: {dev}, {task}: the node slows down and down; at 200 ps it is stuck at <em>{end}</em>, and the limit is {lim}. The node end is the source, and as it nears "gate voltage minus threshold" the switch closes itself.
say.off: This gate voltage does not turn the {dev} on (it is not a {vt} V threshold away), so the node does not move.
say.part: The {dev} is only half open: the gate voltage is too weak, so the node can go no further than {lim}, and at 200 ps it is at <em>{end}</em>.
:::

The default shows the odd habit: an NMOS pulling up, and at {=c2.T} ps the node has only reached {=c2.n200} V, moving ever more slowly as it hugs the {=c2.lim} V dashed line. Switch the task to "pull down" and the same NMOS covers 90% of the swing in {=c2.t90} ps. Switch to the PMOS: it pulls up cleanly, and pulling down it stalls near {=c2.pd} V, with a limit of V<sub>t</sub> = {=c2.vt} V.

This result has a formal name, the **threshold drop**: an NMOS passing a "1" loses one V<sub>t</sub>, and a PMOS passing a "0" loses one V<sub>t</sub>. It decides the shape of every circuit that follows. **NMOS transistors go only at the bottom, pulling the output towards ground; PMOS transistors go only at the top, pulling it towards the supply.** Each transistor does only the job it does cleanly.

The MOSFET has one more advantage no relay can match: its gate is separated from the channel by an insulator, so once the voltage settles the gate draws almost no current. When one gate's output drives the next gate's input it only "holds it down", without being dragged by it, and one output can drive several inputs. The cost comes only while the voltage changes: gate and channel form a small capacitor, and changing its voltage means charging or discharging it. Chapter 6 starts from there.

One more point will be needed in chapter 3. At the same size, holes move through silicon more slowly than electrons, so a PMOS delivers less current than an NMOS. The model takes holes to be half as fast and makes the PMOS twice as wide to compensate; with a 1 V gate, both kinds deliver about {=c2.ion} µA when fully on. "Half as fast" was roughly right for older processes (two to three times is often quoted); today's processes have narrowed the gap considerably with strained silicon and other tricks.

The model is the simplest "square-law" transistor: no current below the threshold, and above it a current that grows with the square of the excess voltage, plus a correction that lets the saturated current creep up slightly with the drain voltage. It leaves out two important things. One is leakage below the threshold ([[why-chips-are-hard#ch3|subthreshold swing]]), so a real NMOS pulling up keeps creeping slowly near its limit. The other is the "body effect": as the source voltage rises, the threshold itself grows, so the real loss is a little more than one V<sub>t</sub>. {.take}

## One above, one below: the CMOS inverter {#ch3}

::: strings
toc: One above, one below: CMOS
:::

Put a PMOS at the top to the supply and an NMOS at the bottom to ground, tie their gates together as the input and take the point between them as the output: that is the CMOS inverter. Input 0 turns the top on and the bottom off, so the output is 1; input 1 turns the top off and the bottom on, so the output is 0. In any steady state one of the two is off, so the inverter draws almost no power unless it switches. {.law}

The rules of the last chapter already force this circuit on us. We want a NOT gate: input 1, output 0; input 0, output 1. To pull the output to 0 we need a transistor between the output and ground, and the one that pulls down cleanly is the NMOS, which conducts when its gate is 1, exactly when the input is 1. To pull the output to 1 we need a transistor between the supply and the output, and the one that pulls up cleanly is the PMOS, which conducts when its gate is 0, exactly when the input is 0. Both gates take the same input, so whenever one is on the other must be off. This is **CMOS**: complementary MOS, N and P in pairs.

::: diagram dg-inverter keys=dg.inv
cap: Figure 3. The two steady states of a CMOS inverter. Left: input 0, the PMOS on top conducts, the output connects to the supply and is 1. Right: input 1, the NMOS below conducts, the output connects to ground and is 0. In both states one transistor is off, and there is no path from supply to ground. Schematic.
aria: Schematic: two CMOS inverter circuits side by side, showing which transistor conducts for input 0 and for input 1
in0: input = 0
in1: input = 1
out1: output = 1
out0: output = 0
vdd: supply VDD
gnd: ground
on: on
off: off
:::

Before CMOS, chips often used NMOS-only circuits: a "pull-up resistor" at the top (in practice also made from a transistor) and NMOS transistors at the bottom. With input 1 the NMOS turns on and pulls the output low, but then current flows from the supply through the resistor and the NMOS to ground the whole time; the gate burns power even while doing nothing. Once chips had enough gates, this static power could not be kept in check. CMOS was proposed as early as 1963 (by Frank Wanlass at Fairchild), but it was harder to make and did not become the mainstream until gate counts grew in the 1980s. Today almost every digital chip is CMOS.

Early microprocessors went the same way: Intel's 4004 of 1971 used a PMOS-only process, the later 8080 and 8086 used NMOS-only processes, and from roughly the mid-1980s mainstream processors moved one after another to CMOS.

At rest, a CMOS inverter always has one transistor off, and there is no path from supply to ground. Only while it switches are both transistors half on, for a short time, letting a little "short-circuit current" through; then all is quiet again. The model below works the circuit out point by point: for a given input voltage, it finds the output voltage at which the current flowing in through the PMOS equals the current flowing out through the NMOS. Do that for every input voltage and you get the inverter's **voltage transfer curve**.

::: lab ch3-model
model.title: The inverter's transfer curve
model.how: Drag the supply voltage and the PMOS width (with the NMOS as 1). The gold curve is the output voltage against the input voltage; the grey diagonal is "output = input", and where the two cross is the switching threshold. The dashed cyan line is the current through the two transistors: there is current only in the middle, where the inverter switches, and none at either end.
ctl.vdd: Supply voltage
ctl.wp: PMOS width
cv.aria: The inverter's output voltage and current against input voltage
cv.x: input voltage (V)
cv.y: output voltage (V)
cv.i: current
cv.vm: threshold
read.vm: Switching threshold
read.gain: Gain in the middle
read.ipk: Peak short-circuit current
read.i0: Current at input 0 or 1
say.sym: The two transistors are equally "strong", so the switching threshold sits at exactly half the supply, <em>{vm}</em>. In the middle stretch, every 1 mV at the input moves the output by {g} mV.
say.up: The PMOS is stronger and pushes the switching threshold up to <em>{vm}</em>: the input must go higher before the NMOS can out-pull the PMOS.
say.down: The PMOS is weaker, so the switching threshold drops to <em>{vm}</em>: raise the input a little and the NMOS wins.
:::

In the default inverter the PMOS is {=c3.wp} times as wide as the NMOS, making up for the slower holes, so the two are equally strong and the switching threshold is exactly half of V<sub>DD</sub>, {=c3.vm} V. Drag the PMOS width down to 1 and the PMOS weakens, moving the threshold down to {=c3.vm1} V; drag it to 4 and the threshold rises to {=c3.vm4} V. The threshold lies where the two transistors' tug-of-war is a draw: both are saturated, each current depends only on its own gate voltage, and whichever is stronger pulls the output to its side. When circuit designers size transistors, they are setting the balance point of this tug-of-war.

Now look at the cyan current. With the input near 0 or near 1, the current is zero: one transistor is always fully off. Only as the input passes through the middle does a current appear, peaking at about {=c3.ipk} µA at the switching threshold. In a real circuit the input sweeps through quickly, so this spike lasts only a moment; chapter 7 computes its share of the total power.

One more thing to notice: the middle of the curve is very steep. Near the switching threshold, each millivolt at the input moves the output by about {=c3.gain} mV. That steepness is the hero of the next chapter.

Both transistors in the model use the square law of chapter 2 and ignore leakage below the threshold, so "zero current with the input at 0 or 1" is an idealisation; a real inverter at rest leaks a little, more so in more advanced processes ([[why-chips-are-hard#ch4|the end of Dennard scaling]] explains why). The supply slider stops at 0.7 V: below the sum of the two thresholds ({=c3.vtsum} V), some inputs would leave both transistors off, and this model could not say what the output is. {.take}

## Why the output is cleaner than the input {#ch4}

::: strings
toc: Cleaner out than in
:::

An inverter's transfer curve is steep in the middle and flat at both ends: the gain in the middle is far above 1, and the ends are clipped by the supply and ground. So a slightly-off input comes out as an output nearer to 0 or 1, and at every stage part of the noise is wiped away. This is called logic-level restoration. It is why billions of gates can be wired together and a signal passed from stage to stage without drifting, and it is what the word "digital" means physically. {.law}

Picture the game of telephone, a row of people each repeating a sentence to the next. If each person copies the tone and volume they heard, after a dozen people the sentence is unrecognisable: every small distortion is passed on intact to the next person, who adds a little of their own. But if the rule is "you may only say 'yes' or 'no', and if you are unsure, pick the one it sounded more like", then the sentence can pass through a thousand people unchanged, as long as no one mishears it all the way to the other side. The first game is **analogue**, the second is **digital**.

The voltage on a wire is never exactly 0 V or 1 V. When a neighbouring wire switches, a little couples across (crosstalk), the supply itself wobbles, and every transistor comes out of the factory slightly different. One gate's output might be 0.93 V, and the next gate might receive 0.88 V. What matters is what the next gate does with that 0.88 V.

::: diagram dg-margin keys=dg.nm
cap: Figure 4. Noise margins. On the left, the output levels a gate guarantees; on the right, the input ranges the next gate is guaranteed to recognise. An output "1" is at least V<sub>OH</sub>, and any input above V<sub>IH</sub> counts as "1"; the difference is the noise one stage can absorb. Schematic, not to scale.
aria: Schematic: two voltage scales side by side, output high and low levels on the left, input high and low thresholds on the right, with the gaps between them marked as noise margins
outs: outputs give
ins: inputs read
oh: 1: at least VOH
ol: 0: at most VOL
ih: above VIH is 1
il: below VIL is 0
mid: not guaranteed
nmh: margin NMH
nml: margin NML
:::

Back to the transfer curve of the last chapter. Cut it at the two points where the slope is −1: the left one is called V<sub>IL</sub>, the right one V<sub>IH</sub>. Below V<sub>IL</sub> the curve is flat, so a small error at the input shrinks at the output; the same holds above V<sub>IH</sub>. Only between the two are errors magnified. A CMOS inverter's settled output levels are 0 and V<sub>DD</sub>, so the **noise margins** are: low, NM<sub>L</sub> = V<sub>IL</sub> − 0; high, NM<sub>H</sub> = V<sub>DD</sub> − V<sub>IH</sub>. Both margins of the toy inverter are {=c4.nml} V, close to half the supply, which is the reward for a symmetric CMOS inverter.

That is the account for one stage. The real question is about a long chain: string a thousand inverters end to end, add some noise at every stage, and is the final output still right? This can be computed directly. The model below uses the transfer curve of chapter 3 as every stage, iterates it stage by stage, and adds noise after each stage. There are two kinds of noise: random, drawn evenly between plus and minus some amplitude; and worst-case, which always uses the full amplitude and always pushes towards the wrong side.

::: lab ch4-model
model.title: Noise relay
model.how: 64 signals (half starting at 0, half at 1) pass through a long chain of stages, with noise added after every stage. Choose whether each stage is the inverter of chapter 3 or a "linear amplifier" with adjustable gain, clipped by the supply; then drag the noise amplitude and the number of stages. The curves show each signal's "logic value": an inverter flips the signal at every stage, and the page flips it back for you, so a correct signal should stay against the top or the bottom.
ctl.mode: Each stage
ctl.kind: Noise
ctl.a: Linear gain
ctl.noise: Noise amplitude
ctl.n: Stages
opt.inv: inverter
opt.lin: linear amp
opt.rand: random
opt.worst: worst case
cv.aria: Logic voltages of 64 signals against stage number
cv.x: stage
cv.y: logic value (V)
read.wrong: Signals wrong at the end
read.first: First error
read.tol: Noise survived forever
say.ok: Through {n} stages, not one of the 64 signals went wrong. Each stage's noise was wiped away by the next stage's steep middle and flat ends: as long as the noise per stage stays below {tol}, no number of stages will cause an error.
say.bad: Through {n} stages, <em>{w}</em> signals went wrong, the first at stage {f}. The noise is now big enough to push a signal across the midline, and the next stage takes it for the other value and "restores" it just as firmly.
say.lin: A stage with gain below 1 squeezes every signal towards the middle; after a few stages the 0s and 1s are crowded around the midline and a little noise mixes them up: {w} went wrong. The noise this chain survives forever is zero.
say.lin1: A gain of exactly 1: the signal does not shrink, but every stage's noise is passed on intact and piles up into a random walk: {w} went wrong. The noise this chain survives forever is zero here too.
say.linok: This linear stage has a gain above 1 and is clipped by the supply and ground, so it too has become a restoring stage: with noise below {tol} per stage it never goes wrong. Restoration rests on exactly those two things.
:::

The default is the inverter, with random noise of amplitude 0.3 V, through 1,000 stages, and not one signal goes wrong. The noise survived forever works out to {=c4.tol} V: as long as the noise at every stage stays below it, no noise of any kind can make a signal go wrong, even over a million stages. How is it computed? Find a voltage a such that the stretch [0, a] near 0, after one stage plus the worst noise, always lands in the stretch [V<sub>DD</sub> − a, V<sub>DD</sub>] near 1, and the other way round. Two such stretches act like two traps: once a signal falls in, it cannot get out. The largest noise for which such an a exists is the noise this chain survives forever.

Switch the noise to "worst case" and drag the amplitude across that line. A little below {=c4.tol} V ({=c4.wLo} V), a thousand stages pass without a single error; a little above ({=c4.wHi} V), everything is wrong by stage {=c4.wDie}. This boundary is computed, not found by trial. It is a little smaller than the static noise margin of one stage ({=c4.nml} V), because each stage must absorb not only its own noise but also the error left over from the stage before.

Now change each stage to the "linear amplifier". Set the gain to 0.9: every stage squeezes the signal 10% towards the middle, even with no noise, so 0s and 1s drift together towards the midline and after a few dozen stages they are bunched up, and any noise can mix them up. With the default 0.05 V of random noise, after a thousand stages {=c4.lin9} of the 64 signals are wrong, about as good as guessing. Raise the gain to 1 and you have a perfect "relay": but every stage's noise is passed on intact, adding up into a random walk, and the end is just as scrambled. Drag the gain to 1.5 and suddenly it too survives noise: the noise survived forever becomes {=c4.lin15} V.

That is the whole answer. To "restore" a level, a stage needs two things: **a gain above 1 in the middle**, to push a signal that is off the midline further away, and **clipping at both ends**, so that the push stops at the supply or ground instead of growing without limit. An inverter has both by nature: a steep middle, and the supply and ground at its ends. This is also the physical difference between digital and analogue. An analogue circuit needs every stage to be accurate, and errors add up stage after stage; a digital circuit only needs each stage's error to stay below a margin, and then the error is wiped away at the next stage. Within one clock tick a signal passes through only a few dozen gates before it is stored, but the result is fed back and worked on again tick after tick, billions of ticks a second. That billions of gates, switching billions of times a second, can run without going wrong rests on every stage wiping the error away.

The "trap" has another use, which will matter on rung 4: connect two inverters in a loop, the first one's output to the second's input and the second's output back to the first. A signal travelling around this small loop is restored at every stage, so it stays at 0 or at 1 and never slides into the middle. That is a circuit that can "remember" one bit, and almost every storage cell starts from it.

Both kinds of noise in this chapter are "bounded": the random noise is evenly spread within an amplitude, with no long tail. Real noise (thermal noise, say) is roughly normally distributed and can in principle produce an occasional arbitrarily large kick, so real circuits promise "an extremely low error rate", not "never wrong". The model also ignores the shape of the noise in time: a very short glitch may not have time to charge the next stage's gate capacitance (chapter 6), so real circuits are more forgiving. {.take}

## Series and parallel: NAND and NOR {#ch5}

::: strings
toc: Series and parallel: NAND, NOR
:::

Every CMOS gate is two networks: an upper one of PMOS transistors that pulls the output to 1, and a lower one of NMOS transistors that pulls it to 0. What is in series below is in parallel above, and what is in parallel below is in series above. Then for every combination of inputs exactly one network conducts, and the output is never shorted and never left floating. Because an NMOS conducts on a 1, a single CMOS gate always computes an inverting function: NAND, NOR. {.law}

Generalise the inverter. Its bottom is one NMOS that pulls the output to 0 when the input is 1. Replace it with two NMOS transistors **in series**, one driven by A and one by B. Now the output is pulled to 0 only when A and B are both 1 and both transistors conduct. The output is 0 exactly when "A AND B" is true; in other words, output = NOT (A AND B). This is the **NAND** gate.

The bottom network decides only "when to pull down". In every other case, at least one of A and B is 0, and the output must be pulled to 1, or it will hang in mid-air and no one will know what it is. The top network must conduct in exactly those cases: A is 0 **or** B is 0. A PMOS conducts when its input is 0, so two PMOS transistors **in parallel**, one on A and one on B, give exactly "A is 0 or B is 0". Series below, parallel above, four transistors: one NAND gate.

::: diagram dg-nand keys=dg.nand
cap: Figure 5. CMOS NAND (left) and NOR (right), four transistors each. NAND: two NMOS in series below, two PMOS in parallel above. NOR is the other way round. The two networks are each other's "dual": swap series for parallel and parallel for series, and one becomes the other. Schematic.
aria: Schematic: transistor circuits of a NAND gate and a NOR gate, each with two PMOS and two NMOS transistors, series and parallel marked
nand: NAND
nor: NOR
pu: up: PMOS in parallel
pd: down: NMOS in series
pu2: up: PMOS in series
pd2: down: NMOS in parallel
out: out
:::

NOR is the mirror image: two NMOS in parallel below (pull down if A is 1 or B is 1), and two PMOS in series above (pull up only when A and B are both 0). The rule is called **duality**: the pull-up network is the pull-down network with series swapped for parallel and parallel for series, and NMOS swapped for PMOS. Why does this work? The pull-down network conducts when some logical condition F is true. Read "series" in a network as AND and "parallel" as OR; the dual network then swaps the ANDs and ORs of F. De Morgan's law says that swapping AND and OR and also negating every input gives exactly "NOT F". And the PMOS conducts on a 0, which supplies that negation by itself. So the pull-up network conducts when NOT F is true, and the two networks are always one on, one off, fitting together exactly.

The bench below lets you pair the two networks yourself. It knows only switches: each transistor is either on or off, with no voltages worked out. It tries every combination of inputs and tells you whether the output is 0, 1, floating (Z), shorted (X), or one of chapter 2's degraded levels, "weak 1" or "weak 0".

::: lab ch5-model
model.title: A switch-level bench
model.how: Click a preset, or pick a wiring for each network yourself (series, parallel, or a mix), then choose PMOS or NMOS for the top and NMOS or PMOS for the bottom. Toggle A, B and C to change the inputs: transistors that conduct, and the paths they open, light up in the drawing; the truth table beside it tries every input.
pre: Presets
pre.inv: inverter
pre.nand2: NAND
pre.nor2: NOR
pre.nand3: 3-input NAND
pre.aoi21: AND-OR-INVERT
pre.short: broken: shorts
pre.float: broken: floats
pre.and2: direct AND
ctl.pu: Pull-up network
ctl.pd: Pull-down network
ctl.put: Top uses
ctl.pdt: Bottom uses
ctl.in: Inputs
net.a: A only
net.b: B only
net.abS: A, B in series
net.abP: A, B in parallel
net.abcS: A, B, C in series
net.abcP: A, B, C in parallel
net.aBCp: A series (B par C)
net.aBCs: A par (B series C)
opt.p: PMOS
opt.n: NMOS
cv.aria: Transistor circuit diagram with conducting transistors and paths highlighted
cv.vdd: supply
cv.gnd: ground
cv.out: out
tt.out: out
read.name: Which gate is this
read.count: Transistors
read.x: Shorted rows
read.z: Floating rows
name.none: not a valid gate
val.X: X short
val.Z: Z float
val.H: weak 1
val.L: weak 0
say.good: A proper CMOS gate, <em>{name}</em>: in every row exactly one network conducts, so the output is always a clean 0 or 1. With the current inputs, {now}.
say.short: In {x} rows both networks conduct at once, connecting the supply straight to ground through them: the output is stuck half-way, current flows all the time, and the chip heats up. The two networks are not duals.
say.float: In {z} rows both networks are off and the output floats: it stays at whatever voltage it last had, slowly leaking away, and what the next stage reads is down to luck.
say.weak: The function is right ({name}), but every row gives a degraded level: an NMOS at the top can only pull up to "supply minus threshold", and a PMOS at the bottom can only pull down to the threshold (chapter 2). A few stages later this goes wrong, which is why CMOS gates are not built this way.
say.mixed: This combination has shorted, floating or degraded rows mixed together; it is not a usable gate.
now.1: the pull-up network conducts and the output is 1
now.0: the pull-down network conducts and the output is 0
now.X: both networks conduct, a short
now.Z: both networks are off, floating
now.H: the NMOS at the top conducts, giving a weak 1
now.L: the PMOS at the bottom conducts, giving a weak 0
:::

Look at the two broken gates first. The one that "shorts" is parallel both above and below: with inputs 01 or 10, one PMOS at the top conducts (its input is 0) and one NMOS at the bottom conducts (its input is 1), connecting supply straight to ground. The one that "floats" is series both above and below: in the same two rows both networks are off and nobody drives the output. For the two networks to be "one on, one off", the only pairing is the dual. The bench has 8 wirings, which pair up into 64 gates; only {=c5.good} of them are clean in every row, and every one of those {=c5.good} is a network paired with its dual.

Now try the "direct AND". If NMOS in series below gives NAND, why not put the NMOS on top and the PMOS below to get "AND" in one step? The bench says: the function is right, but every row gives a degraded level, because the NMOS at the top stops pulling up at V<sub>DD</sub> − V<sub>t</sub> and the PMOS at the bottom stops pulling down at V<sub>t</sub>. That is chapter 2's habit again. So every single CMOS gate is inverting: NAND, NOR, AND-OR-INVERT (AOI). If you want an AND gate, you use a NAND followed by an inverter, six transistors.

This links to [[switches-that-compute#ch2|why NAND is universal]]: with NAND gates alone you can build NOT, AND and OR, and from them everything else. In CMOS, an inverting gate is not merely one option; it is the cheapest one, so a chip's logic is in practice written in NAND, NOR and AOI gates. NAND and NOR are not equals, though. A NOR gate's two PMOS are in series; transistors in series deliver half the current, and the PMOS is weaker than the NMOS to begin with, so a NOR gate's pull-up is especially slow and its PMOS must be made wider to compensate. In a NAND gate the series pair are the stronger NMOS. So in CMOS the NAND is usually preferred over the NOR, and three- and four-input NORs are avoided where possible.

One gate cannot be made in a single stage: exclusive-OR (XOR), "output 1 when the two inputs differ". All single-stage CMOS gates share a property: raising any input from 0 to 1 can only make the pull-down network more likely to conduct and the pull-up network less likely, so the output can only go down, never up. XOR is not like that: when A goes from 0 to 1, the output goes up if B = 0 and down if B = 1. So XOR needs at least two stages; a common static CMOS version takes about twelve transistors, four NAND gates take sixteen, and the transmission gates mentioned in chapter 8 can do it with fewer.

Add another input and the rules stay the same. A three-input NAND is three NMOS in series and three PMOS in parallel, six transistors. The "AND-OR-INVERT" gate AOI21 computes NOT (A OR (B AND C)): below, A in parallel with (B in series with C); above, its dual, A in series with (B in parallel with C). That is also six transistors, doing three steps, AND, OR and NOT, in a single stage. But the series stack cannot grow without limit: the more transistors in series, the smaller the current and the slower the gate, and real standard cells rarely stack more than three or four.

The bench is "switch-level": it looks only at whether each transistor is on or off, not at the details of voltage, so it marks a "weak 1" as a value of its own instead of working out how many volts it is (that is the job of chapter 2's model). It also ignores speed: transistors in series are slower, which the bench cannot show; timing comes in chapter 6. {.take}

## Why a gate takes time: capacitance, fan-out and delay {#ch6}

::: strings
toc: Why a gate takes time
:::

For a gate's output to switch, it must fill or empty everything it is connected to: the gate of every transistor in the next stages and the wires leading there are all small capacitors. The time is roughly capacitance times voltage divided by the current the transistor can give. So the more next stages a gate drives (the larger its fan-out), the slower it is; the higher the voltage and the wider the transistor, the faster. {.law}

The model of chapter 3 asked only one question: if the input sits at some voltage, where does the output end up? It never asked how long that takes. But a chip's clock ticks billions of times a second, and within each tick a signal passes through a long chain of gates; how long each gate takes decides directly how fast the chip can run.

Where does the time go? A transistor's gate is an electrode pressed against the silicon across an insulating layer, and that is a capacitor ([[power-converters#step2|capacitors]]). To take the next stage's gate from 0 to 1, a charge Q = C·V must be poured into this capacitor. Where does the charge come from? It trickles through the PMOS of the previous stage, which can deliver only a limited current. Time ≈ charge ÷ current = C·V ÷ I. Wires have capacitance too, and long wires also have resistance, which is a separate account ([[why-chips-are-hard#ch9|wire resistance and RC delay]]).

::: diagram dg-fanout keys=dg.fo
cap: Figure 6. One inverter driving three next stages (a fan-out of 3). The capacitance it must charge and discharge = its own output capacitance + the wire's capacitance + the gate capacitance of the three next stages. Schematic, not to scale.
aria: Schematic: one inverter's output wired to the inputs of three inverters, each input drawn as a capacitor to ground
drv: driving gate
load: next stages
cg: gate capacitance
cw: wire
cp: own
sum1: total C to charge =
sum2: C own + C wire + 3 × C gate
:::

The number of next-stage inputs a gate's output connects to is its **fan-out**. In the toy process, an inverter's input capacitance is {=c6.cin} fF (femtofarad, 10⁻¹⁵ farad) and its own output capacitance is {=c6.cpar} fF; with a fan-out of 1 the capacitance to charge is {=c6.c1} fF, and with a fan-out of 4 it is {=c6.c4} fF. A rough estimate of one stage's delay: to charge the capacitor to half the supply takes a charge of C × V<sub>DD</sub>/2, the fully-on transistor delivers {=c6.isat} µA (leaving out chapter 2's correction that makes the current creep up with the drain voltage), and dividing gives {=c6.tp0} ps.

"Rough" assumes the input jumps into place at once and the transistor is fully on from the start. In reality the input is itself pushed up slowly by the stage before, and the transistor opens bit by bit. The best way to learn the real delay is a circuit that measures itself: connect an odd number of inverters in a loop. An odd chain of NOTs is equivalent to one NOT fed back to its own input: if the output is 1, a trip around the loop makes it 0, another trip makes it 1, and it never stops. This is a **ring oscillator**. Every half turn the signal passes through every stage once, so the period = 2 × number of stages × one stage's delay. Chip factories put ring oscillators on almost every wafer, and measuring their frequency tells them how fast that batch of transistors is.

::: lab ch6-model
model.title: Ring oscillator
model.how: Drag the number of stages (odd), the fan-out and the supply voltage. The page uses the transistors of chapter 2 and the inverter of chapter 3 and works out the whole loop step by step in time (not with a formula). The curves are the voltages of three neighbouring stages, each switching a little after the one before; the delay and frequency in the readouts are measured from these waveforms.
ctl.n: Stages
ctl.f: Fan-out
ctl.v: Supply voltage
cv.aria: Voltages of three neighbouring stages of a ring oscillator against time
cv.x: time (ps)
cv.y: voltage (V)
cv.s: stage {v}
read.tp: Delay per stage
read.f: Frequency
read.p: Power from the supply
read.e: ½CV² per transition
say.main: A ring of {n} stages: <em>{tp}</em> per stage, frequency {f}. The period is exactly 2 × {n} × {tp}: every half turn the signal passes through every stage once.
say.lowv: At {v} the supply is not far above the 0.3 V threshold, the transistors only open a crack, and the delay per stage stretches to <em>{tp}</em>.
:::

The default is 11 stages, fan-out 1 and a 1 V supply. The simulation gives {=c6.tp} ps per stage and a frequency of {=c6.f11} GHz, slower than the rough {=c6.tp0} ps: the input ramps up instead of jumping, so the transistor spends a long time less than fully on. Change the stage count to 5 or 21 and the delay per stage does not move, while the frequency changes in inverse proportion ({=c6.f5} GHz and {=c6.f21} GHz): the delay of one stage is a property of the gate, not of the size of the loop.

Drag the fan-out to 2 and 4 and the delay per stage becomes {=c6.tpF2} ps and {=c6.tpF4} ps, roughly in proportion to the capacitance to charge. That is why "how many next stages should one gate drive" is a sum designers do every day: drive too many and that stage becomes the bottleneck. The usual fixes are a larger inverter inserted as a "buffer", or splitting the load across several gates. This is also why engineers often use the "fan-out-of-4 inverter delay" (FO4) as a unit of speed for a process.

To drive a really big load, say a wire across the chip or hundreds of next stages, a small inverter is far too slow; switching to one huge inverter does not work either, because its own input capacitance becomes a big load for the stage before. The fix is a chain of inverters that grow stage by stage, each a few times larger than the one before, so that every stage drives only "a few times itself"; working it out, about four times per stage is best. This method is called "logical effort", a standard tool of circuit design courses.

Now drag the supply voltage. Going from 1 V down to 0.8 V, the frequency falls from {=c6.f11} GHz to {=c6.f08} GHz; at 0.6 V it falls to {=c6.f06} GHz. The lower the voltage, the less the gate voltage exceeds the threshold, so the current falls as a square, while the charge to move falls only in proportion to the voltage, and the gate gets slower and slower. Close to the threshold, speed falls off a cliff. This is why a chip's frequency and voltage are always tied: to run fast, you have to supply enough voltage ([[how-power-reaches-the-cpu#ch2|How Power Reaches the CPU]] calls this the V/f curve).

The simulation uses square-law transistors and fixed node capacitances, with the fully-on current growing as "the square of the voltage above the threshold". In a real short-channel transistor, electrons reach a top speed they cannot exceed (velocity saturation), and the current grows with a power of only about 1.3, so real frequency changes more gently with voltage than here. The model also has no wire resistance; the delay of a long wire grows with the square of its length, which is covered in [[why-chips-are-hard#ch9|another essay]]. {.take}

## Why a gate gets hot: ½CV² per transition {#ch7}

::: strings
toc: Why a gate gets hot: ½CV²
:::

To charge a capacitor from 0 to a voltage V, the supply delivers an energy of C·V²; half of it is stored in the capacitor, and the other half turns into heat in the pull-up transistor, however strong or weak, fast or slow that transistor is. On discharge, the stored half turns into heat in the pull-down transistor. So every time a gate switches up and back, it uses C·V², and a whole chip's dynamic power is ∝ C·V²·f. {.law}

A CMOS gate at rest uses no power (chapter 3), yet chips clearly get hot; play a game on a phone for a while and it is warm to the touch. Where does the heat come from? From switching. Chapter 6 showed that every transition fills or empties a capacitor. Let us do the sums, without calculus.

The charge on a capacitor is proportional to its voltage: Q = C·V. While charging, the supply sends out charge piece by piece, and every piece leaves from the height V<sub>DD</sub>, so the energy the supply delivers = total charge × V<sub>DD</sub> = C·V<sub>DD</sub>². But as the capacitor receives that charge, its voltage rises from 0 little by little: the first piece goes in when the capacitor is at 0 V, the last when it is at V<sub>DD</sub>. Plot charge against voltage, and the energy stored in the capacitor is the area of a triangle, ½·Q·V = ½·C·V<sub>DD</sub>²; what the supply delivered is the whole rectangle. The other triangle is the energy turned into heat in the transistor's resistance as the charge "falls from a height".

::: diagram dg-qv keys=dg.qv
cap: Figure 7. The energy account of charging a capacitor. The horizontal axis is the charge delivered so far, the vertical axis is voltage. The supply delivers every piece of charge at the height V<sub>DD</sub>, so it gives the whole rectangle C·V<sub>DD</sub>²; the capacitor's voltage climbs from 0 to V<sub>DD</sub>, so it stores the lower triangle, one half; the upper triangle turns into heat in the transistor. To scale.
aria: Chart: a rectangle on a charge–voltage plot, split by its diagonal into a lower triangle "stored in the capacitor" and an upper triangle "turned into heat"
q: charge Q
v: voltage
vdd: VDD
qt: C·VDD
st: stored ½CV²
ht: heat ½CV²
:::

This "half becomes heat" has a surprising side: it does not depend on the transistor's resistance. A large resistance means a small current and slow charging, but the charging lasts longer; a small resistance heats faster but finishes at once. The two cancel exactly. The model below checks it.

::: lab ch7-model
model.title: Charge once: where does the energy go?
model.how: Choose whether the pull-up is a resistor or the PMOS of chapter 2, then drag the resistance (or the PMOS width) and the supply voltage, and watch how fast the capacitor charges and the three energies. Tick "discharge too" and the stored half also becomes heat, through the NMOS that pulls down.
ctl.kind: Pull-up
ctl.r: Resistance
ctl.w: PMOS width
ctl.v: Supply voltage
ctl.dis: discharge too
opt.r: resistor
opt.p: PMOS
cv.aria: Capacitor voltage rising over time, beside a bar chart of the three energies
cv.x: time (ps)
cv.y: voltage (V)
cv.es: supplied
cv.st: stored
cv.ht: heat
read.es: From the supply
read.st: Stored in the capacitor
read.ht: Turned into heat
read.t90: Time to 90%
say.r: Resistance {r}: 90% charged in <em>{t}</em>. The supply gave {es}, the capacitor stored {st}, and {ht} became heat: exactly half, however large the resistance.
say.p: Charging through a PMOS of width {w}: 90% charged in <em>{t}</em>. A PMOS is not a fixed resistor, yet exactly half still becomes heat, {ht}.
say.dis: Discharge too: the stored {st} also becomes heat in the NMOS. Over one full cycle, all {es} the supply gave has turned into heat.
:::

Drag the resistance from 1 kΩ to 100 kΩ: the charging time changes a hundredfold, yet the three energies do not move. The supply gives {=c7.es} fJ, {=c7.st} fJ is stored and {=c7.ht} fJ becomes heat (a {=c7.c} fF capacitor at {=c2.vdd} V). Switch to the PMOS, wider or narrower, and it is the same. Lower the voltage from 1 V to 0.5 V and all three energies become a quarter: energy follows the **square** of the voltage.

Now we can do the whole chip. A gate switches some number of times a second, and each full cycle (one charge, one discharge) uses C·V². Add up all the capacitance on the chip that can be charged and discharged as C, take the clock frequency f, and let α be the fraction of that capacitance that actually switches in an average tick (α is called the activity factor). Then:

**Dynamic power P = α · C · V² · f**

This is exactly the formula in [[how-power-reaches-the-cpu#ch2|How Power Reaches the CPU]]; what this chapter adds is where it comes from. The V² comes from charge "leaving from the height of the supply and filling a capacitor that starts at zero"; the half lost as heat comes from charging itself, not from any part being badly made.

Look again at the ring oscillator of chapter 6. One of its readouts is "power from the supply", the current times the voltage actually totted up in the simulation, not a formula. The default loop draws {=c7.ring} µW, almost exactly what N·C·V²·f gives; the extra {=c7.sc} is chapter 3's short-circuit current, the bit that leaks through while both transistors are half on during a transition. Change the stage count from 5 to 21 and the power does not move: twice as many stages means half the frequency, and the total number of transitions per second stays the same.

Try an imaginary chip: say the capacitance that actually switches in an average tick adds up to 1 nanofarad (α·C = 10⁻⁹ F), at 1 V and 3 GHz. Then P = 10⁻⁹ × 1² × 3 × 10⁹ = {=c7.exP} W. Lower the voltage to 0.8 V and the frequency to 2 GHz, and only {=c7.exP2} W is left: the frequency fell by a third, but the power fell to {=c7.exR} of what it was.

The formula points to three ways of saving power. Reduce α: stop the clock to circuits that are not in use (clock gating). Reduce C: make transistors and wires smaller, which has been the biggest gift of process shrinks over the past decades. Reduce V: the most effective, because it is squared. But as chapter 6 showed, a lower voltage makes gates slower, so lowering voltage and lowering frequency always go together. For decades, each chip generation shrank both size and voltage at once, so power density stayed constant while speed rose; around 2005 the voltage stopped falling, and clock frequency stalled at a few GHz. That is the story of [[why-chips-are-hard#ch4|the end of Dennard scaling]]. There is also power used without any switching, from transistors that do not shut off completely; that leakage is covered in [[why-chips-are-hard#ch3|another essay]].

The capacitance in the model is fixed, while a real gate capacitance changes a little with voltage; the PMOS curve uses chapter 2's square law. The "half becomes heat" result itself is exact whenever charging works by "connect to the supply and wait until full"; chapter 9 mentions a kind of circuit (adiabatic circuits) that tries to get round it by raising the supply voltage slowly. {.take}

## Where the real thing differs from this model {#ch8}

::: strings
toc: Where real chips differ
:::

The gates in this essay are textbook gates: static CMOS, two complementary networks, one above and one below. Most of the logic on real chips is indeed built this way, but several other styles live at the edges, and transistor physics is much more complicated than the square law. The biggest difference is not in principle but in scale and automation: nobody draws the gates of a chip by hand. {.law}

**Transmission gates.** Chapter 2 said that an NMOS degrades a 1 and a PMOS degrades a 0. So put an NMOS and a PMOS in parallel, with opposite signals on their gates, so they open and close together: when a 1 passes, the PMOS takes over, and when a 0 passes, the NMOS does, so both levels pass intact. This is a transmission gate, and building multiplexers and latches from it (they appear in the storage cells of later rungs) takes fewer transistors than building them from NAND gates. The price is that it has no gain: a signal passing through a transmission gate is not "restored", so you cannot chain many of them without inserting inverters.

**Dynamic logic.** The pull-up network of static CMOS is a whole network of PMOS, which are slow and take space. One style simply drops it: in each clock cycle a single PMOS first "precharges" the output to 1, and then only an NMOS pull-down network decides whether to discharge it. Fewer transistors, more speed, but for part of the time the output is held floating on a capacitor, vulnerable to leakage and noise, and design is much harder. Early CPUs that chased very high clock rates used this kind of "domino logic" on their most critical paths; it is rare now because its power and reliability costs are too high.

**Standard cells.** A chip has billions of gates, and nobody draws them one by one. Foundries and design firms draw the common gates (inverter, NAND, NOR, AOI, flip-flop and so on) in advance, each in several sizes, each as a small block of the same height, called a **standard cell**; every cell's supply and ground rails sit at the same heights, so lining cells up in rows connects them automatically. Designers write a circuit's function in a hardware description language, synthesis tools translate it into connections of standard cells, and place-and-route tools put billions of cells in place and wire them up. Knowledge like chapter 5's "why NAND is preferred to NOR" is hidden in the size and delay tables of the cell library.

::: diagram dg-cell keys=dg.cell
cap: Figure 8. The layout of a two-input NAND standard cell (a simplified "stick diagram"). The bar at the top is the supply, the bar at the bottom is ground; the upper half is the PMOS region, the lower half the NMOS region; two vertical polysilicon gates (A, B) cross both regions, making one PMOS above and one NMOS below each. The two PMOS share the output contact in the middle, so they are in parallel; the two NMOS are joined end to end, so they are in series. Schematic, not to scale.
aria: Schematic: a simplified layout of a NAND standard cell, with supply and ground rails and two vertical gates crossing an upper P region and a lower N region
vdd: supply
gnd: ground
pr: PMOS
pr2: (parallel)
nr: NMOS
nr2: (series)
ga: gate A
gb: gate B
out: out
:::

The key to reading a layout is the picture above: gates are vertical lines, and wherever one crosses an active region there is a transistor. The same gate line crosses once above and once below, making an NMOS and a PMOS as a pair at once, which is how CMOS layout keeps "complementary" so compact.

**The transistor itself.** The square law is a model of the long-channel transistors of the 1960s. Today's channels are only a dozen or so nanometres long; electrons reach a top speed they cannot exceed, and the current grows with a power of only about 1.3 of the voltage above the threshold; the gate's control of the channel is incomplete, so the drain voltage "pulls down" the threshold ([[why-chips-are-hard#ch8|short-channel effects]]); and leakage below the threshold can take a large share of total power in advanced processes. Transistors have not been flat for a long time either: since the 2010s they have been FinFETs, with the fin standing upright, and in the last few years nanosheets, with the gate wrapped around the channel on all sides ([[why-chips-are-hard#ch8|FinFET, gate-all-around and CFET]]).

**Wires.** There are almost no wires between the gates in this essay. In real chips a wire's capacitance is often larger than a gate's, and a long wire's resistance makes its delay grow with the square of its length; in advanced processes, wires often limit speed more than transistors do ([[why-chips-are-hard#ch9|wire resistance and RC delay]]).

**Variation.** Transistors on the same wafer all have slightly different thresholds, and all of them shift when the temperature changes. A real design must work in every combination of slowest, fastest, coldest and hottest, which is why a chip's rated frequency includes a safety margin. Chapter 4's noise margins and chapter 6's delays are, in real design, tables that vary with conditions, not single numbers.

**Switching off.** In a phone chip, most of the circuitry has nothing to do most of the time. Against chapter 7's dynamic power you can stop the clock to idle circuits (clock gating), making α zero; against leakage you have to be tougher and use a big transistor to cut a whole block off from the supply (power gating), at the cost of time to power back up and the need to save state first. Those two are the main reason a phone can sit on standby for a whole day.

All of these are "the same principles, more detail". What still separates billions of gates from a working processor is scale, caches and clocks, which is the gap described in [[switches-that-compute#ch11|chapter 11 of How a Pile of Switches Learned to Count]]. {.take}

## Where the frontier is (December 2026) {#ch9}

::: strings
toc: The frontier (Dec 2026)
:::

For twenty years, "how to build a gate" has hardly changed; what has changed is the shape of the transistor itself: from flat, to an upright fin, to nanosheets wrapped on all four sides, and next to N and P transistors stacked one on top of the other. Meanwhile, the energy of one transition is still several orders of magnitude above the physical floor. {.law}

The facts in this chapter come from the writer's own knowledge and were not checked one by one: dates are given to the year, and manufacturers' statements are marked as theirs. The overall map of the semiconductor frontier is in [[why-chips-are-hard#ch11|the semiconductor frontier (2026)]]; this chapter looks only at the parts that concern gates.

### Established {#h.est .sub3}

- Transistors that stand up: Intel announced its 22 nm tri-gate (FinFET) transistor in 2011 and put it into production in 2012, and every maker's advanced processes then moved to FinFETs. The gate wraps an upright "fin" on three sides and shuts it off better than a flat transistor. {#e1}
- Gate-all-around (GAA): Samsung began production of a 3 nm process with nanosheet transistors in 2022, where the gate wraps several stacked thin silicon sheets on all four sides. TSMC's 2 nm (N2) and Intel's 18A also use nanosheets, and both companies say they entered volume production in 2025; Intel's 18A also moves the power-delivery network to the back of the wafer. {#e2}
- The gates have not changed: what is built on these new transistors is still the static CMOS of chapters 3 to 5; what changes is the shape and size of each transistor. {#e3}

### Demonstrated {#h.demo .sub3}

- CFET (complementary FET): stacking the NMOS on top of the PMOS instead of placing them side by side promises a much smaller inverter. At the 2023 International Electron Devices Meeting (IEDM), Intel and TSMC both reported working stacked CFET inverters; this is still research. {#d1}
- 2D-material channels: channels made of materials only one or a few atoms thick (molybdenum disulfide, for example) promise to shut off better in even shorter channels. Laboratories have built simple processors from a few thousand such transistors (in 2025 a team at Fudan University reported in Nature a 32-bit RISC-V processor of about six thousand molybdenum disulfide transistors); volume production is far off. {#d2}
- Running at low voltage: bringing the supply close to or even below the threshold voltage trades speed for energy (chapters 6 and 7: energy falls with the square of the voltage, speed falls off a cliff). Such "near-threshold" circuits have been demonstrated again and again in research chips and have practical uses in chips that need little speed, such as sensors. {#d3}

### Plans and claims {#h.claim .sub3}

- Roadmaps: the roadmaps of the Belgian research institute imec and of several large manufacturers place CFET around the 2030s, after nanosheets, possibly with a "forksheet" transistor in between. These are plans, not promises, and the dates have slipped before. {#c1}
- Reversible and adiabatic computing: the half lost as heat in chapter 7 comes from "connecting a capacitor to the supply all at once". If the supply voltage instead ramps up slowly, the charge does not have to fall from a height, and in principle most of the energy can be recovered. In 2025 the start-up Vaire Computing claimed that its test chip recovered part of the energy; whether this pays off in real processors is not settled. {#c2}

### One sum: how far from the physical floor {#h.floor .sub3}

Erasing one bit of information must, physically, dissipate at least k·T·ln2 of energy, known as Landauer's limit; at room temperature (300 K) it is {=c9.land} joules. The toy inverter uses ½CV² = {=c9.esw} fJ per transition, that is {=c9.eswJ} joules, {=c9.ratio} times Landauer's limit. In real advanced processes a small gate has much less capacitance and a somewhat lower voltage, but an order-of-magnitude estimate still puts it around ten thousand times the limit. Ordinary logic gates "erase" the old value as they switch, so the limit applies to them; erasing is exactly the step reversible computing tries to avoid.

Open problems: the supply voltage has been stuck between about 0.7 and 1 volt for many years, and lowering it further lets leakage and variation get out of hand. Transistors would need a switch steeper than 60 mV per decade ([[why-chips-are-hard#ch3|subthreshold swing]]), and no such device has left the laboratory. Once CFET stacks NMOS on PMOS, cooling and manufacturing get harder. And wire resistance grows as wires shrink, so wires may become the bottleneck before transistors do. {#open}

Process names, years and manufacturers' claims all go out of date: every item in this chapter reflects only what the writer knew in December 2026. Check the date when you read it, and for important figures go to the manufacturers' announcements and the conference papers. {.take}

## To finish: what to think when you see power, frequency and voltage {#ch10}

::: strings
toc: To finish: power, frequency, voltage
:::

You do not need to remember every circuit. When you see a chip's power, frequency and voltage, remember three sentences: frequency is held up by voltage; power follows the square of the voltage and the frequency; so voltage is the most expensive knob. {.law}

{.qs}
- **Why does lowering the voltage save the most power?** Power ∝ C·V²·f. On the toy ring oscillator, going from 1 V down to 0.8 V cuts the frequency by {=c10.f08}, the energy per transition by {=c10.e08} and the power by {=c10.p08}. The energy to finish a given job falls as V²; as long as going a little slower is acceptable, lowering the voltage is the cheapest way to save power. Phone chips lower voltage and frequency together under light load (dynamic voltage and frequency scaling), and "undervolting" a laptop quiets its fan, for the same reason. {#q1}
- **Why does overclocking need more voltage?** The frequency is limited by the delay of one gate (chapter 6), the delay depends on how much current a transistor can give, and the current depends on the voltage. Going from 1 V up to 1.2 V on the toy ring oscillator raises the frequency by {=c10.f12} but the power by {=c10.p12}. Each extra bit of speed from overclocking costs more than the last, and that is where the heat comes from; too much voltage also ages the insulators and wires faster. {#q2}
- **"This chip uses less power": which part?** Ask three separate questions: how much capacitance must switch per operation (C and α, down to process and design), at what voltage (V, down to process and the frequency target), and how much leaks when idle (leakage, down to process and how well blocks are switched off). A claim of "faster" and "more efficient" at the same time is usually two numbers taken at two different operating points: speed compared at equal power, power compared at equal speed; you usually cannot have both in full at one operating point. {#q3}
- **Why do phones have "big" and "little" cores?** A small task run on a big core designed for high frequency must run at a high voltage and carries a lot of circuitry built for speed; handed to a simple little core running at a low voltage, it switches less capacitance at a lower voltage and saves energy by C·V², only a bit more slowly. So phones give small background tasks to little cores and urgent work to big ones. It is the same idea as question 1: if a little slower is acceptable, do not pay for high voltage. {#q4}

In one sentence: a logic gate is a network of switches, one part pulling towards 1 and one part pulling towards 0, always one on and one off. Its output is cleaner than its input, so gates can be wired one after another without the signal drifting; every transition fills or empties a capacitor, so it takes time and makes heat. {#sum .sum}

The next rung (From a Truth Table to an Arithmetic Unit) takes what this rung hands up, a few kinds of gates that always give clean 0s and 1s, plus "a little delay per stage", and asks: given any truth table, how do you build it from gates, and can the resulting adder be made faster? Related essays: [[switches-that-compute]] (the short version of this rung through rung 6), [[why-chips-are-hard]] (transistor physics and manufacturing), [[how-power-reaches-the-cpu]] (how voltage gets into the chip, the V/f curve), [[how-a-cpu-runs-a-program]] (the processor that gates add up to). {#links}

::: footer
**Sources (written from the writer's and the reviewer's knowledge, not opened one by one).** J. M. Rabaey, A. Chandrakasan, B. Nikolić, Digital Integrated Circuits: A Design Perspective, 2nd ed., Prentice Hall 2003 (inverter, noise margins, dual networks, dynamic power). N. Weste, D. Harris, CMOS VLSI Design: A Circuits and Systems Perspective, 4th ed., Addison-Wesley 2010 (switch-level models, logical effort, standard cells, FO4). T. Sakurai, A. R. Newton, Alpha-power law MOSFET model, IEEE JSSC 25(2), 1990. R. Landauer, Irreversibility and heat generation in the computing process, IBM J. Res. Dev. 5(3), 1961. F. Wanlass, C. T. Sah, Nanowatt logic using field-effect metal-oxide semiconductor triodes, ISSCC 1963. R. H. Dennard et al., Design of ion-implanted MOSFET's with very small physical dimensions, IEEE JSSC 9(5), 1974.

**Frontier (chapter 9).** Intel's 22 nm tri-gate announcement (2011); Samsung's 3 nm GAA production announcement (2022); TSMC N2 and Intel 18A production announcements (2025); the Intel and TSMC stacked CFET inverter papers at IEDM 2023; Vaire Computing's test-chip announcement (2025); the Fudan University team's 2D-semiconductor processor (Nature, 2025); imec's logic roadmap. Dates and details as in the original announcements and papers.

**Models.** A made-up toy process: 1 V supply, 0.3 V thresholds, square-law transistors with channel-length modulation, PMOS mobility half that of NMOS. Chapters 2 and 7 integrate one node in time; chapter 3 finds the output for each input voltage by bisection; chapter 4 iterates that transfer curve stage by stage, with bounded noise and a fixed seed; chapter 5 is an exhaustive switch-level evaluation; chapter 6 integrates the whole ring oscillator in time, and its power is the current times the voltage totted up in the simulation. This essay was written by Claude (Anthropic's AI); on 2026-12-10 another Claude instance reviewed and revised it from its own knowledge, without opening the sources one by one.
:::
