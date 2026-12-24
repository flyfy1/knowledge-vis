---
lang: en
title: How a Reactor Stays Critical · A Hands-on Essay
desc: A chain reaction can double every generation, so how does a reactor sit at exactly one for decades? Starting from radioactive decay and half-life: two or three neutrons per neutron, why neutrons must be slowed down, how delayed neutrons (under one per cent) give all the room for control, why the sign of the temperature coefficient decides stability, decay heat after shutdown and the time scales of spent fuel; eight hands-on models, ending at the frontier of small modular reactors, Generation IV designs and construction cost.
---

::: strings
nav.back: ← Knowledge index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.pct: {v}%
u.h: {v} hours
u.s: {v} s
u.yr: {v} years
u.x: {v} times
u.K: {v} K
u.pcm: {v} pcm
u.usd: US${v}
u.mwh: US${v}/MWh
u.kw: US${v}/kW
u.mw: {v} MW
u.th: {v} t/h
u.t: {v} t
u.pow: 10 to the power {v}
u.ms: {v} ms
u.min: {v} min
u.d: {v} days
u.dollar: {v} dollars
u.n: {v} times
u.of: {a} / {n}
u.inf: will not stabilise
ui.seed: new batch
ui.run: replay
:::

# How a Reactor Stays Critical {#hero}

::: strings
kicker: Physics · Modern physics · a long essay you can play with
:::

One neutron splits a uranium nucleus and releases two or three new neutrons, so every generation can double.<br>How does a reactor sit at exactly "one" for decades? {.sub}

Each generation of a chain reaction lasts only about a ten-thousandth of a second. If every generation has 0.1% more neutrons, one second is ten thousand generations and the power rises by more than twenty thousand times. Yet more than four hundred nuclear reactors around the world run steadily every day close to "exactly one", and operators can calmly pull a control rod out a little, wait a minute and look at the result. **What makes this possible?** Chapter 1 explains why atomic nuclei decay on their own and what a half-life means. Chapters 2–3 cover the fission chain: one neutron gives two or three, and why neutrons must first be slowed down. Chapters 4–5 are the core of this essay: the under-one-per-cent delayed neutrons, and the negative feedback by which the reaction weakens itself as temperature rises. Those two things are what let a reactor be controlled. Chapters 6–7 cover what happens after shutdown: decay heat and spent fuel. Chapter 8 is the frontier: small modular reactors, Generation IV designs, and why nuclear power has become more expensive in some countries. {.lead}

This essay was written by AI. Each model is a toy version: one set of delayed neutrons stands in for six, and one temperature stands in for the whole core. The numbers are computed by the code on this page, and the sources for constants and historical facts are listed at the foot of the page. Each chapter ends with a paragraph saying what its model leaves out. The essay discusses safety only in terms of mechanisms and public investigation records, and it does not judge any country's energy policy. {.note}

## Unstable Nuclei: Decay and Half-Life {#ch1}

::: strings
toc: Decay and half-life
:::

No one can predict when a single nucleus will decay, but a large group loses half of its members in every fixed interval. That interval is the half-life, and it does not change with temperature, pressure or chemical state. {.law}

In hospitals, bone scans and cardiac perfusion tests often use a radioactive drug called technetium-99m. Its half-life is only 6 hours, so it cannot be shipped far or stored. The hospital's answer is a "technetium generator": it contains molybdenum-99, which has a half-life of 66 hours and decays into technetium as it goes. Each morning a nurse flushes the newly formed technetium out with saline, which the trade calls "milking". One generator lasts about a week, and fresh technetium is available every day.

Atomic nuclei are made of protons and neutrons. The number of protons decides which element it is (see [[atomic-structure#step1|Atomic Structure]]). Atoms of the same element with different numbers of neutrons are called isotopes. Most isotopes have stable nuclei. A nucleus with too many or too few neutrons changes into another nucleus by emitting particles; this is called **radioactive decay**.

::: diagram dg-decay keys=dg.decay
cap: Figure 1. Three common kinds of decay. In α decay a cluster of two protons and two neutrons escapes from the nucleus by tunnelling through the Coulomb barrier formed by electrical repulsion. In β decay a neutron turns into a proton and emits an electron. In γ decay only a high-energy photon is emitted and the nucleus keeps the same composition. Schematic, not to scale.
aria: Diagram: α decay emits a helium nucleus, β decay emits an electron, γ decay emits a photon
a: α decay
a1: emits a helium nucleus
a2: protons −2, neutrons −2
b: β decay
b1: emits an electron
b2: neutron → proton
g: γ decay
g1: emits a photon
g2: composition unchanged
f: When each nucleus decays is random
:::

The key point is that for each unstable nucleus, the probability of decaying in the next second is a fixed number, unrelated to how long it has already existed. So in a large group the same fraction decays every second, and the remaining number falls exponentially: N = N₀ × 2^(−t/T), where T is the **half-life**. After one half-life half is left; after ten half-lives, 1/{=ch1.n10} is left, about {=ch1.p10}%. The basic arithmetic of exponentials and logarithms is in [[exponents-logarithms#step2|Exponentials & Logarithms, step 2]].

::: lab ch1-model
model.title: Molybdenum-99 makes technetium-99m: a two-step decay chain
model.how: Drag the half-lives of the two nuclides and the time. Watch the two activity curves, cyan for the parent (molybdenum) and gold for the daughter (technetium), and on the right the 400 atoms, each in its own state: every one decays at random, yet the whole group follows the curve. Press "new batch" to redraw a batch of atoms.
ctl.T1: Parent half-life
ctl.T2: Daughter half-life
ctl.t: Time
cv.aria: Two activity curves against time on a logarithmic vertical axis; beside them 400 dots stand for 400 atoms, coloured by whether they are parent, daughter or already stable
cv.x: Time (hours)
cv.y: Activity (relative to the parent at the start)
cv.a: Parent
cv.b: Daughter
cv.grid: 400 atoms
read.a: Parent remaining
read.b: Daughter activity / parent activity
read.peak: Time of peak daughter activity
read.sim: Parent remaining in this batch
say.eq: The parent outlives the daughter. After about {pk} the daughter's activity catches up with the parent's, and from then on both lines fall in parallel with the ratio fixed at <em>{r}</em>. This is transient equilibrium, and it is what lets the technetium generator be "milked" every day.
say.noeq: The daughter outlives the parent. The parent decays away quickly, the daughter builds up and then falls at its own half-life, and the two lines do not run in parallel.
:::

With the default 66 and 6 hours, the daughter's activity peaks at hour {=ch1.peak}, after which the ratio of the two activities settles at {=ch1.eq}. This is the rhythm behind the hospital's morning milking: about a day after each milking the generator has built up fresh technetium again. The 400 random atoms show something else: no single atom has a sense of "nearing its end", yet with many atoms the result is as steady as a clock. The number of decays counted in one second follows a Poisson distribution, the same mathematics as the random arrival of customers in [[poisson-process#step2|The Poisson Process, step 2]].

Half-lives range from under a second to longer than the age of the universe. Uranium-238 has a half-life of {=ch1.u238} billion years and uranium-235 one of {=ch1.u235} million years, which is why uranium is still on Earth; iodine-131 has a half-life of {=ch1.i131} days and caesium-137 one of {=ch1.cs137} years. Why do α-decay half-lives span such a huge range? The strong nuclear force holds the α particle inside the nucleus, while electrical repulsion outside forms a wall called the Coulomb barrier. An α particle lacks the energy to climb over it, so it can only escape by quantum tunnelling (see [[quantum-tunneling#step1|Quantum Tunnelling]]). The probability of getting through falls off exponentially with the thickness of the wall, so a small change in energy changes the half-life by many orders of magnitude. Fusion has to overcome the same Coulomb wall, only in the opposite direction; see [[why-fusion-is-hard#ch2|Why Fusion Is Always "Thirty Years Away", ch. 2]]. Drugs in the body also use the word "half-life", and the curves look the same, but the mechanism is entirely different: the liver and kidneys clear a fixed fraction of the drug, see [[body-in-balance#ch2|How the Body Keeps Things Steady, ch. 2]].

This model ignores that a small part of the molybdenum-99 decays without passing through technetium-99m, and that technetium-99m decays on into technetium-99 (with a half-life of 210,000 years, so its activity is negligible). The 400 atoms are there only so the picture fits on the screen; a real dose contains trillions of atoms, and the random fluctuations are far too small to see. Uranium, with its very long half-life, is what dates the Solar System; see [[how-the-solar-system-formed#ch8|How Did the Solar System Form?, chapter 8]]. The same kind of decay also dates rocks; see [[how-rocks-form#ch8|The Rock Cycle, chapter 8]]. For using a half-life to date bone and wood, see [[how-carbon-dating-works#ch3|How Does Carbon Dating Work?, chapter 3]]. The lead in white paint keeps time too; see [[how-fake-paintings-are-caught#ch3|How Are Fake Paintings Caught?, chapter 3]]. {.take}

## One Neutron In, Two or Three Out: The Chain Reaction and k {#ch2}

::: strings
toc: Chain reaction and k
:::

Uranium-235 absorbs a neutron and splits in two, releasing about 200 MeV of energy and two or three new neutrons. The average number of neutrons that each neutron produces in the next generation is called k: if k is below 1 the chain dies out, if it is above 1 the chain grows, and a reactor's job is to hold k at 1. {.law}

Think of a flu outbreak: how many people each sick person infects on average decides whether the epidemic grows or dies out. Epidemiology calls this number R₀ (see [[public-health#step0|Public Health]]). The k of a chain reaction is the same number, with neutrons in place of patients.

::: diagram dg-fission keys=dg.fission
cap: Figure 2. One fission and the next generation. A neutron is absorbed by uranium-235, the nucleus splits into two fragments, and about 200 MeV of energy and two or three new neutrons are released. Some of these neutrons cause the next fission, some are absorbed by other material, and some leak out of the reactor. Schematic, not to scale.
aria: Diagram: a neutron hits uranium-235, which splits into two fragments and three neutrons; one causes the next fission, one is absorbed, one leaks out
n: neutron
u: uranium-235
f1: fragment
f2: fragment
e: about 200 MeV
next: next fission
abs: absorbed
leak: leaks out
k: k = next ÷ this generation
:::

Where does the energy come from? After fission the two fragments have a combined mass about one-thousandth less than the original uranium nucleus plus one neutron. The missing mass becomes kinetic energy of the fragments according to E = mc² (see the binding-energy curve in [[why-fusion-is-hard#ch1|Why Fusion Is Always "Thirty Years Away", ch. 1]], and [[relativity#step1|Special Relativity]]). Each fission releases about 200 MeV; fully fissioning 1 gram of uranium-235 releases heat of about {=ch2.mwd} megawatt-days, equivalent to {=ch2.coal} tonnes of standard coal.

On average each fission releases 2.43 neutrons. If the probability that each neutron causes another fission is p, then k = 2.43 × p. But the number in each generation is random: some neutrons produce 3 successors, some produce none. The model below lets you start from one neutron and watch the fate of 40 chains.

::: lab ch2-model
model.title: 40 neutron chains, each starting from one neutron
model.how: Drag k. The thin gold lines are the neutron counts of the 40 chains (log scale), and the straight cyan line is the average, k to the power n. Watch how many chains survive 40 generations when k is just above 1.
ctl.k: Multiplication factor k
cv.aria: Neutron count of 40 chains against generation on a logarithmic vertical axis; the cyan straight line shows average growth
cv.x: Generation
cv.y: Neutrons
cv.mean: average kⁿ
read.alive: Chains alive after 40 generations
read.q: Theoretical fraction of chains that survive
read.g40: Average after 40 generations, relative to the start
read.sec: After 1 second (ten thousand generations)
say.sub: k below 1: every chain dies out sooner or later; on average each generation has {d} fewer neutrons. This is the shutdown state.
say.crit: k equal to 1: the average neither grows nor shrinks, but each individual chain still rises and falls at random, and most die out quickly. When a reactor runs, it relies on the huge number of neutrons in the core so that the average is what matters.
say.super: k above 1, yet only {a} of the 40 chains survived. In theory only {q} of chains starting from one neutron never die out: early generations are small and luck dominates. Once a chain survives, it grows as kⁿ.
:::

With the default k = 1.05, branching-process theory says only {=ch2.q105} of chains starting from one neutron survive, and the rest die out in the first few generations; at k = 1.10 it is still only {=ch2.q110}. This is like an epidemic: the first few patients may fail to pass the infection on at all. So a reactor is started with a neutron source, to supply enough seeds for the chains.

Once there are many neutrons, the randomness averages out and only kⁿ remains. The trouble is how fast the generations come: in a thermal-neutron reactor, the time from a neutron's birth to its causing the next fission is only tens of microseconds to a millisecond; here we take a ten-thousandth of a second. With k = 1.001, only a thousandth more, one second is ten thousand generations and the power grows to {=ch2.g1001} times. In an epidemic R₀ falls by itself, because people recover and become immune and the susceptible population shrinks (see the [[body-in-balance#ch9|herd immunity threshold]] and the ceiling in [[logistic-growth#step2|Population Growth]]). A reactor's fuel, though, is so abundant that a year of operation burns only a few per cent of it, so there is no automatic brake of that kind. Chapters 4 and 5 explain where the real brakes are.

How much of the heat from fission ends up as electricity? The steam that a pressurised-water reactor sends to the turbine is only about 285 °C, the condenser is about 30 °C, and the Carnot limit on efficiency is {=ch2.carnot}% (see [[carnot-cycle#step4|The Carnot Cycle]]). After all the losses, the real figure is about one third. Future fusion plants face the same limit, which is why plasma gain must reach several tens before a fusion plant makes sense (see [[why-fusion-is-hard#ch8|Why Fusion Is Always "Thirty Years Away", ch. 8]]). The remaining two-thirds of the heat is discharged into rivers, the sea or cooling towers. This is the bookkeeping of the [[thermodynamics#step1|first law of thermodynamics]]: heat does not vanish, it goes somewhere else.

The model simplifies the neutrons released per fission to 2 or 3, averaging 2.43; in reality the distribution runs from 0 to 7. It also assumes each neutron's fate is independent, and it ignores how fuel, water and control rods are distributed in space. {.take}

## Neutrons Must Slow Down: Moderation and Cross Sections {#ch3}

::: strings
toc: Moderation and cross sections
:::

Fission neutrons are as fast as bullets, and uranium-235 has trouble catching them; a slowed neutron is hundreds of times more likely to be captured. Neutrons slow down by hitting light nuclei, and the lighter the nucleus, the more energy it takes away per collision. {.law}

In billiards, a cue ball that strikes an equal-mass ball head-on stops dead and hands all its speed to the other ball; but if it hits a cushion, it bounces back at nearly the same speed (see [[momentum-collision#step2|Momentum & Collisions]]). A neutron has almost the same mass as a hydrogen nucleus (a single proton), so a head-on hit can hand over all its energy. A carbon nucleus is 12 times heavier, so it takes only a small part of the energy. Hitting uranium-238 is almost like hitting a wall.

::: diagram dg-moderate keys=dg.moderate
cap: Figure 3. A neutron hitting different nuclei. Hitting hydrogen can take away all its energy, hitting carbon at most 28%, and hitting uranium almost bounces it back. The scale below shows a neutron's energy from birth to "thermal": it falls from 2 million electron-volts to 0.025 eV, a span of eight orders of magnitude. Schematic, not to scale.
aria: Diagram: neutrons hitting hydrogen, carbon and uranium nuclei, and a scale of neutron energy falling from two million electron-volts to 0.025 electron-volts
h: hit hydrogen
h1: gives up at most 100%
c: hit carbon
c1: gives up at most 28%
u: hit uranium
u1: almost bounces back
s0: birth: 2 million eV
s1: thermal neutron: 0.025 eV
s2: energy span: 8 orders of magnitude
:::

Why slow them down at all? How readily a nucleus "catches" a neutron is measured by the **cross section**, in units of barns. For uranium-235, a thermal neutron at 0.025 eV (about as fast as molecules at room temperature) has a fission cross section of 585 barns; a freshly born fast neutron has only about 1 barn. At low energies the cross section is roughly inversely proportional to speed: the longer a neutron lingers near a nucleus, the more likely it is to be caught. That is why the water in an ordinary nuclear power station, besides carrying away heat, has a more fundamental role: it is the **moderator**.

::: lab ch3-model
model.title: How many collisions until a neutron is "thermal"
model.how: Choose a moderator. Each line is the energy of a neutron after successive collisions starting from 2 million eV (log scale); the energy after each collision falls at random within a range. See the average number of collisions, and the differences between neutrons in the same material.
ctl.mod: Moderator
m.H: hydrogen (water)
m.D: deuterium (heavy water)
m.C: carbon (graphite)
m.U: uranium-238
cv.aria: Energies of six neutrons fall with the number of collisions on a logarithmic scale, down to thermal energy
cv.x: Number of collisions
cv.y: Neutron energy (eV)
cv.th: Thermal 0.025 eV
read.xi: Average logarithmic energy loss per collision, ξ
read.n: Theoretical average number of collisions
read.mc: Average of 200 simulated neutrons
read.max: Most energy lost in one collision
say.H: Hydrogen: on average {n} collisions are enough, and one collision can take away all the energy. The price is that hydrogen also absorbs neutrons, so the uranium in ordinary water reactors must be enriched to 3%–5%.
say.D: Deuterium: {n} collisions, a few more than hydrogen, but deuterium hardly absorbs neutrons at all. This is why heavy-water reactors can burn natural uranium (0.7% uranium-235) directly.
say.C: Carbon: {n} collisions, with neutrons travelling a long way through graphite, so graphite cores are large. The first reactor (Chicago Pile-1, 1942) used graphite.
say.U: Uranium-238: {n} collisions, which amounts to no moderation at all. Fast-neutron reactors deliberately have no moderator and work with fast neutrons.
:::

At each collision a neutron loses a fraction of its energy, so what matters is how much the logarithm of the energy falls on average; this number is called ξ. Going from 2 million eV to 0.025 eV spans ln(8×10⁷) in logarithm, and dividing by ξ gives the average number of collisions: {=ch3.nH} for hydrogen, {=ch3.nD} for deuterium, {=ch3.nC} for carbon and {=ch3.nU} for uranium-238. A single carbon collision can take at most {=ch3.maxC}% of the energy. These numbers match the tables in nuclear engineering textbooks; the simulated averages come out slightly higher, because the last collision often jumps past the 0.025 eV line.

Slowing down is not enough. A good moderator must do two things at once: be light (so it takes few collisions) and not absorb neutrons itself. Ordinary water's hydrogen slows neutrons fastest but also absorbs the most of them; heavy water and graphite slow more slowly but hardly absorb. That is why the world's reactors fall into a few big families: light-water reactors use enriched uranium, heavy-water and graphite reactors can use natural uranium, and fast reactors do not moderate at all.

The model assumes that collisions are equally likely in every direction in the centre-of-mass frame and that the target nucleus is at rest. Real thermal neutrons exchange energy with the thermally moving molecules and settle into a distribution rather than a single line. Between 1 eV and a few thousand eV the cross sections also show a large set of sharp resonance peaks, where uranium-238 absorbs some of the slowing neutrons; the model does not draw these. {.take}

## Less Than One Per Cent of Neutrons Are Delayed, and They Give All the Room to Operate {#ch4}

::: strings
toc: Delayed neutrons and control
:::

About 0.65% of the neutrons released by fission do not come out at once: they appear only after a fission fragment decays once more, on average a dozen or so seconds later. This small late fraction stretches the reactor's response time from a ten-thousandth of a second to tens of seconds, giving people and machines time to adjust. {.law}

If a steering wheel reacted so slowly that you had to wait a full minute for the car to turn, you would find that dangerous; if the car reacted within a ten-thousandth of a second, your hands could not keep up. A reactor faces the second kind of trouble: as Chapter 2 showed, a thousandth more in k would send the power up twenty thousand times in a second, and no control rod can move that fast.

What rescues it is a late-arriving neutron. A few fission fragments (such as bromine-87 and iodine-137) first undergo β decay, and the daughter nuclei have too many neutrons, so they "spit out" another neutron. That neutron must wait for the earlier β decay, which takes anywhere from a fraction of a second to almost a minute. These are called **delayed neutrons**: they account for β = 0.65% of uranium-235 fissions. For plutonium-239 the fraction is only about 0.2%, one reason reactors fuelled with plutonium are harder to control.

::: diagram dg-delayed keys=dg.delayed
cap: Figure 4. When the neutrons of one generation are born. 99.35% of the neutrons are born at the moment of fission and cause the next fission within a ten-thousandth of a second; 0.65% wait for some fragments to decay first and come out a fraction of a second to almost a minute later. Logarithmic time axis, schematic.
aria: Diagram: a logarithmic time axis on which prompt neutrons cluster at a ten-thousandth of a second and delayed neutrons spread from 0.2 seconds to 55 seconds
p: prompt neutrons 99.35%
pd: one ten-thousandth of a second
d: delayed neutrons 0.65%
dd: 0.2 s to 55 s
ax: Time (logarithmic scale)
:::

Averaging the two kinds of neutron, the mean time of a generation becomes (1 − β) × a ten-thousandth of a second + β × (a ten-thousandth of a second + 12.5 s) ≈ {=ch4.gen} seconds, about {=ch4.slow} times longer than if only prompt neutrons were counted. Engineers measure how far the reactor is from criticality with the **reactivity** ρ = (k − 1)/k, usually in pcm (parts per hundred thousand), or in units of β, called "dollars": ρ = β is one dollar.

::: lab ch4-model
model.title: Insert a little reactivity, and watch the power rise
model.how: Drag the reactivity added. The left plot is the relative power over the next 60 seconds (log scale): gold with delayed neutrons, dashed red if there were none. The right plot shows the reactor period (seconds for the power to rise by a factor e) against reactivity. Switch off the delayed neutrons to see the difference.
ctl.rho: Reactivity added
ctl.del: Include delayed neutrons
cv.aria: Left: power rising over time; right: logarithmic plot of reactor period against reactivity, with a gold point marking the current reactivity
cv.x: Time (seconds)
cv.y: Relative power
cv.x2: Reactivity (pcm)
cv.y2: Period (seconds)
cv.with: With delayed neutrons
cv.without: Without delayed neutrons
cv.beta: β = 1 dollar
read.dollar: Equivalent to
read.T: Stable period (with delayed neutrons)
read.Tp: Period (if there were no delayed neutrons)
read.jump: Instant jump
read.n10: Power after 10 seconds
say.slow: Adding {r} ({d} dollars): the power first jumps at once to {j} times its original level, then rises by a factor e every {T}. It is slow enough for operators and automatic control to respond.
say.fast: Already {d} dollars, close to 1 dollar: the period shortens to {T}, and delayed neutrons help less and less.
say.prompt: Above 1 dollar: prompt neutrons alone make the reactor supercritical, which is called "prompt criticality". The period is now only {T}, and no mechanical control can act in time.
say.off: Without delayed neutrons, the same {r} makes the power rise by a factor e every {T}, and within a second the numbers become astronomical.
:::

By default 100 pcm (about 0.15 dollars) is inserted. With delayed neutrons the stable period is {=ch4.T100} seconds; without them it would be only {=ch4.Tp100} seconds, and in one second the power would rise by e¹⁰ ≈ {=ch4.e10} times. With delayed neutrons the power first makes an "instant jump" to {=ch4.pj100} times, as the prompt neutrons settle into the new balance, and only then rises with its period; after 10 seconds it is {=ch4.n10} times. Raise the reactivity to 500 pcm and the period shortens to {=ch4.T500} seconds. Once it exceeds β (650 pcm), this is called **prompt criticality**: prompt neutrons alone already make the reactor supercritical, and the period is set by the ten-thousandth-of-a-second generation time instead; at 800 pcm it is only {=ch4.T800} milliseconds. The whole design of a reactor aims to keep the reactivity well away from 1 dollar, whatever happens.

This small fraction of delayed neutrons turns control into an ordinary engineering problem. A control rod, or a change in boric acid concentration, changes k, and the change shows up over periods of tens of seconds: sensors measure the power, and the control system brings it back. This has the same structure as the feedback control in [[inverted-pendulum#step2|Feedback & Control, step 2]], except that the plant is much slower.

The model uses one group of delayed neutrons (average decay constant 0.08 per second) in place of the six real groups, and takes the generation time of prompt neutrons as a ten-thousandth of a second. Real values vary with reactor type: in pressurised-water reactors the generation time is tens of microseconds, and in graphite reactors it can reach a millisecond. The model is a "point reactor", so the whole core rises and falls together, with no spatial distribution. {.take}

## Rising Temperature Weakens the Reaction by Itself {#ch5}

::: strings
toc: Negative temperature coefficient
:::

A good reactor brakes itself: when power rises, the fuel and water get hotter, k falls and the power is pulled back. The ratio is the temperature coefficient, and its sign decides whether the reactor settles by itself after a disturbance or runs away faster and faster. {.law}

The thermostat of a household water heater switches off when the water gets hot and on when it cools. A reactor's fuel has a similar switch, and it needs no circuit at all: as temperature rises, the resonance absorption peaks of uranium-238 broaden with thermal motion (Doppler broadening) and absorb more neutrons; the water also thins and forms bubbles as it heats, so moderation worsens. Both lower k.

::: diagram dg-loop keys=dg.loop
cap: Figure 5. The temperature feedback loop. Higher power heats the fuel; with a negative temperature coefficient, the heating lowers reactivity and pulls power back (negative feedback); with a positive coefficient, heating raises reactivity and power keeps rising (positive feedback). Schematic.
aria: Diagram: power, temperature and reactivity linked in a loop; negative feedback when the temperature coefficient is negative, positive feedback when it is positive
p: power
t: temperature
r: reactivity
pt: heats up
tr: temperature coefficient α
rp: reactivity
neg: α < 0: settles by itself
pos: α > 0: runs away faster and faster
:::

::: lab ch5-model
model.title: Insert a little reactivity, and see how temperature pulls it back
model.how: Drag the temperature coefficient and the inserted reactivity, then press "replay". Watch the gold power curve and the cyan fuel-temperature curve. Drag the coefficient to a positive value to see what happens.
ctl.a: Temperature coefficient (pcm/K)
ctl.r: Reactivity inserted
cv.aria: Power and fuel temperature against time over 120 seconds
cv.x: Time (seconds)
cv.y: Relative power
cv.y2: Rise in fuel temperature (K)
cv.n: Power
cv.th: Temperature rise
cv.crit: Prompt criticality
read.n: New steady power
read.dth: Rise in fuel temperature
read.pole: Pole near the original equilibrium (1/s)
read.crit: Time to prompt criticality
say.neg: Negative temperature coefficient: power rises to {n} times its original level and stops. Once the fuel has warmed by {dth}, the negative reactivity from temperature exactly cancels what was inserted. Both poles {p} lie in the left half-plane, so the system is stable.
say.zero: Zero temperature coefficient: no brake at all, so power keeps rising with the period of Chapter 4, and only the control rods can stop it.
say.pos: Positive temperature coefficient: the hotter it gets, the larger the reactivity, and prompt criticality is reached after {c}. One pole {p} lies in the right half-plane: this is positive feedback, the same kind of race as thermal runaway in a battery.
say.none: —
:::

With the default temperature coefficient of −2 pcm/K and 100 pcm inserted, once the fuel has warmed by {=ch5.dth} K the −100 pcm from temperature exactly cancels the inserted reactivity, and the power settles at {=ch5.n} times its original level. This can be computed directly: in the new balance the reactivity must return to zero, so the temperature rise = inserted reactivity ÷ |temperature coefficient|. Change the coefficient to +1 pcm/K and, in this model, the same disturbance reaches prompt criticality after {=ch5.crit1} seconds.

Once linearised, whether this system is stable is the question of poles covered in [[laplace#step4|Laplace Transform & ROC, step 4]]. With a negative temperature coefficient, the two poles (by default {=ch5.p1} and {=ch5.p2}, in units of 1/s) are both negative real numbers, and the disturbance decays smoothly, like an overdamped system in [[step-response#step2|Step Response, step 2]]. Once the temperature coefficient is positive, one pole moves into the right half-plane and the disturbance grows exponentially. Battery thermal runaway is the same kind of race: heat production accelerates with temperature while heat removal cannot keep up (see [[why-batteries-hold-so-little#ch6|Why Batteries Just Can't Hold More Charge, ch. 6]]).

On 26 April 1986, Chernobyl unit 4 was an RBMK, a graphite-moderated, water-cooled reactor. The International Nuclear Safety Advisory Group's 1992 report to the IAEA (INSAG-7) concluded that this design had a positive void coefficient: when water boiled into steam, reactivity rose, and at low power this effect was large enough to make the overall power coefficient positive too. The graphite tips of the control rods also increased reactivity when first inserted (the "positive scram effect"). The test that day was run at low power, with fewer control rods in the core than the operating rules required (the report also notes that the operators had not been told how much this limit mattered for safety); these two design features combined so that the power ran out of control within seconds. After the accident the RBMK units were modified. Most commercial reactors today are light-water reactors: the water is also the moderator, so when it boils the moderation worsens, and the void coefficient is negative by design.

The model treats the whole core as one temperature, uses a time constant (5 seconds) for heat transfer from the fuel to the coolant, and uses a "prompt-jump approximation" that omits the ten-thousandth-of-a-second prompt transient. A real reactor has several temperatures (fuel, cladding, coolant), each with its own coefficients and time scales, and the void coefficient varies with power and burnup. A star regulates its own temperature in the same way; see [[how-stars-live-and-die#ch2|How Stars Live and Die, chapter 2]]. {.take}

## Still Hot After Shutdown {#ch6}

::: strings
toc: Decay heat
:::

Control rods go in and the chain reaction stops within a second, but the fission products keep decaying and keep producing heat: about 6% of full power one second after shutdown, about 1% after an hour, and still about 0.4% after a day. The hardest half of nuclear safety is removing this heat, which cannot be switched off. {.law}

When you switch off an induction hob, the pan stays hot for a while, but it does not keep heating itself. A reactor that has shut down does go on producing heat: the hundreds of kinds of fission product built up over a year each decay at their own half-life (Chapter 1), and the energy they release becomes heat. The short-lived ones decay away quickly and the long-lived ones persist, so decay heat falls more and more slowly.

::: diagram dg-cool keys=dg.cool
cap: Figure 6. Where the heat goes after shutdown. Decay heat in the core passes to the cooling water, which carries it to the ultimate heat sink (the sea, a river or the air). If any link stops, for example if the pumps lose power, the core temperature keeps rising. Schematic.
aria: Diagram: heat flow from the core to the cooling water to the ultimate heat sink, with a note that when the pumps stop on loss of power, heat stays in the core
core: core: decay heat
w: cooling water
pump: pumps
sink: ultimate heat sink
f: if any link breaks, the heat stays in the core
:::

::: lab ch6-model
model.title: A large reactor after it shuts down
model.how: Drag the time since shutdown, how long the reactor ran before, and its thermal power. Watch the point on the gold curve: it is the decay heat as a fraction of the original power (log scale). Below, the water that would have to be boiled away per hour to remove that heat is worked out.
ctl.t: Time since shutdown
ctl.op: Ran for
ctl.P: Thermal power
cv.aria: Log plot of decay heat as a fraction of full power against time since shutdown, with a gold point at the current time
cv.x: Time since shutdown
cv.y: Fraction of original power
cv.tick.s: 1 second
cv.tick.m: 1 minute
cv.tick.h: 1 hour
cv.tick.d: 1 day
cv.tick.w: 1 week
cv.tick.mo: 1 month
cv.tick.y: 1 year
read.frac: Decay heat
read.mw: Equivalent power
read.boil: Water to boil off
say.early: Just after shutdown, decay heat is still {f}, that is {mw}. The chain reaction has stopped, but this heat cannot be stopped.
say.hours: Shut down for {t}: still {mw}. If the heat were removed only by boiling off water, the rate would be {b}.
say.days: Shut down for {t}: down to {mw}, falling ever more slowly, because what remains is long-lived fragments.
say.long: Shut down for {t}: only {mw} is left, but it still needs cooling; spent fuel must first sit in a storage pool for several years after it leaves the reactor.
:::

With the defaults of 3,000 MW (thermal) run for one year: one second after shutdown the decay heat is about {=ch6.f1s}% of full power, i.e. {=ch6.mw1s} MW; after one hour it is {=ch6.f1h}%, {=ch6.mw1h} MW; after one day, {=ch6.f1d}%; after one week, {=ch6.f1w}%. At the one-hour point, to carry all the heat away one would have to boil and evaporate about {=ch6.boil1h} tonnes of water per hour, heated from 30 °C; after one day it is still {=ch6.boil1d} tonnes.

This is what happened at Fukushima Daiichi on 11 March 2011. After the earthquake, units 1–3 were running and shut down automatically as designed, so the chain reaction stopped. The tsunami then flooded the emergency diesel generators and switchgear, the site lost AC power, and cooling was progressively lost. With nowhere to send the decay heat, the cores of three units were damaged in turn, and hydrogen produced by the reaction of fuel cladding with steam exploded in the buildings of units 1, 3 and 4 (IAEA Director General's report, 2015). The chain reaction had long since stopped; what went wrong was the heat after shutdown.

So new designs try to make cooling independent of electricity: place water tanks high up so that gravity feeds the water in; remove the heat by natural air convection; or make the reactor small enough that its surface area is large compared with its power, so the heat escapes by itself. A large part of the appeal of the small reactors in Chapter 8 lies exactly here.

The model uses the Way–Wigner approximation: the decay heat fraction = 0.0622 × (t^−0.2 − (t + T)^−0.2), where t is the time since shutdown in seconds and T is the run time before it, in seconds. It is accurate to within a few tens of per cent between 10 seconds and 100 days after shutdown; formal safety analyses use the fits of several dozen exponentials in the ANS-5.1 standard of the American Nuclear Society. The boil-off estimates assume all the heat goes into heating and evaporating water, and ignore the heat capacity of the equipment. {.take}

## Spent Fuel and Waste: Time Scales {#ch7}

::: strings
toc: Spent fuel and waste
:::

A 1-gigawatt nuclear plant discharges more than twenty tonnes of spent fuel a year, of which only about 5% of the uranium has actually fissioned. The problem with spent fuel is not the quantity but the time: the strongest radioactivity fades within a few hundred years, and long-lived nuclides take hundreds of thousands of years. {.law}

A 1-gigawatt coal plant burns about three million tonnes of coal a year and leaves hundreds of thousands of tonnes of ash; a nuclear plant of the same output produces spent fuel that fills less than one classroom. But coal ash can be used as fill for roads, whereas spent fuel must be isolated for longer than human civilisation has existed. Both statements are true, so the issue is time scales, not quantities.

::: diagram dg-waste keys=dg.waste
cap: Figure 7. The path of spent fuel after it leaves the reactor. It first cools in a pool for several years; once the decay heat has fallen, it moves to dry storage casks for decades. The final option is permanent disposal in stable rock several hundred metres down. Each stage corresponds to the decay of some batch of nuclides. Schematic, not to scale.
aria: Diagram: spent fuel passing from a storage pool to dry casks to a deep geological repository, with time scales
pool: spent-fuel pool
pool1: several years
dry: dry storage cask
dry1: several decades
geo: deep geological disposal
geo1: rock several hundred metres down
geo2: design goal: over 100,000 years
re: or reprocessing, separating uranium and plutonium
:::

::: lab ch7-model
model.title: When each nuclide is "loudest"
model.how: Drag the time (log scale, from 1 year to ten million years). Each line is the activity of one nuclide, assuming all of them start with the same number of atoms. See which one is highest at the current time. Then drag the burnup to see how much spent fuel is discharged in a year.
ctl.t: Time since discharge
ctl.b: Burnup (GW·days per tonne)
cv.aria: Log plot of the activity of eight nuclides against time, with a vertical line marking the current time
cv.x: Time since discharge (years)
cv.y: Activity per atom (relative)
nuc.sr90: strontium-90
nuc.cs137: caesium-137
nuc.am241: americium-241
nuc.pu240: plutonium-240
nuc.pu239: plutonium-239
nuc.tc99: technetium-99
nuc.np237: neptunium-237
nuc.i129: iodine-129
read.loud: Loudest right now
read.cs: Caesium-137 remaining
read.mass: Spent fuel discharged in a year
read.fis: Of which actually fissioned
say.t: {t} years after discharge, the loudest is <em>{n}</em>, with a half-life of {h} years. The short-lived ones have decayed away, and the longer-lived ones are too quiet.
:::

Under the equal-atoms assumption there is a simple rule: at any time t, the most active nuclide is always the one whose mean life is close to t. The reason is simple: the short-lived ones have already decayed away, and the long-lived ones decay too few atoms per second. So at 100 years the loudest is {=ch7.l100}, and at ten thousand years it is {=ch7.l1e4}. Caesium-137 takes {=ch7.cs1000} years to fall to a thousandth, and plutonium-239 takes about {=ch7.pu1000} years.

The amount of spent fuel discharged in a year can also be calculated. At 3,000 MW (thermal) running 90% of the time, a year produces {=ch7.mwd} MW·days of heat; at a burnup of 45 GW·days per tonne, that is {=ch7.t} tonnes of spent fuel. At about 1 gram fissioned per MW·day, the amount actually fissioned is about {=ch7.fis} tonnes, only {=ch7.share}% of the total. The rest is mostly uranium, plus about one per cent plutonium and other actinides. Reprocessing separates the uranium and plutonium for reuse, as France has done for decades; the United States has essentially not done commercial reprocessing since the late 1970s. Separated plutonium can be made into fuel, but also into weapons, which is why reprocessing remains contested.

In real spent fuel the numbers of atoms of different nuclides differ greatly. The activity and heat in the first few decades come mainly from strontium-90, caesium-137 and shorter-lived nuclides, and only after hundreds of years do americium and plutonium take over. The model deliberately gives all nuclides the same number of atoms, to show the effect of half-life itself; computing real radioactivity over time requires the yield of each nuclide, which is beyond the scope of this page. {.take}

## Where the Frontier Is (December 2026): SMRs, Generation IV and Construction Cost {#ch8}

::: strings
toc: Where the frontier is
:::

In physics, fission reactors are a mature technology; today's frontier is mainly money and time. At least in the United States and Western Europe, nuclear power is one of the few technologies getting more expensive as it is built, and since most of its electricity price is construction cost and interest, every year of delay is costly. Small modular reactors and Generation IV designs are both attempts to change that equation. {.law}

The cost of a large nuclear plant is its "overnight cost" plus interest during construction. The model below looks at just one thing: with the same overnight cost, how do build time and interest rate change the cost of each unit of electricity? Its inputs are integers chosen for the model, not data from any real project.

::: lab ch8-model
model.title: How much of a nuclear kilowatt-hour is interest
model.how: Drag the overnight cost, the build time and the interest rate. The curve shows the cost per unit of electricity against build time; the gold dot marks the current setting. Below, the total spent by completion is broken down to show what share is interest. The plant runs for 60 years at 90% of full power, with fuel and operation fixed at $30 per MWh.
ctl.c: Overnight cost
ctl.y: Build time (years)
ctl.r: Interest rate (discount rate)
cv.aria: Cost of electricity against build time; the gold dot marks the current build time
cv.x: Build time (years)
cv.y: Cost of electricity (US$/MWh)
cv.now: Now
read.k: Total spent by completion
read.idc: of which interest during construction
read.l: Cost of electricity
read.cap: of which capital recovery accounts for
say.l: Build time {y} years, interest rate {r}: by completion each kilowatt has already cost {k}, and interest accounts for {idc} of that. The cost per unit of electricity is {l}, of which {cap} is repayment of capital and interest. Each rise in the interest rate magnifies the sum.
:::

With the default overnight cost of US$6,000 per kilowatt, a 6-year build and a 7% interest rate, the cost of electricity is about US${=ch8.l6} per MWh, of which {=ch8.cap}% is capital; interest makes up {=ch8.idc}% of the total spent by completion. Stretch the build to 12 years and the cost rises to US${=ch8.l12}; raise the interest rate from 3% to 10% and the cost goes from US${=ch8.r3} to US${=ch8.r10}. Once built, a nuclear plant is cheap to fuel and runs steadily for decades, so in the electricity market it is dispatched ahead of many other sources in the merit order ([[how-electricity-is-priced#ch2|How Electricity Is Priced, ch. 2]]). What decides whether it is worth building is the balance between its cost per unit and the price it can earn (see [[how-electricity-is-priced#ch10|ch. 10]] of the same essay), and who pays for capacity that stays available for decades ([[how-electricity-is-priced#ch8|ch. 8]]).

Each item below gives its date and source and falls into one of three groups: established facts; things built or demonstrated; and claims or plans from one side.

### Established facts {#h.est .sub3}

- As of 17 January 2026, the IAEA's Power Reactor Information System (PRIS) listed 415 operating nuclear reactors worldwide, with about 376 GW of net capacity, and another 23 reactors suspended. {#e1}
- Vogtle units 3 and 4 in the United States (AP1000) entered commercial operation on 31 July 2023 and 29 April 2024. They were originally due to finish in 2017 at a total cost of about US$14 billion; the final total estimated by the Associated Press and other media is about US$35 billion, including the US$3.7 billion that Westinghouse paid the owners. {#e2}
- Flamanville 3 in France (EPR) was connected to the grid on 21 December 2024, 12 years behind schedule. A January 2025 report by the French Cour des comptes (Court of Audit) put its total completion cost at €23.7 billion in 2023 euros. The utility EDF gives €13.2 billion, against an original budget of €3.3 billion. The gap comes from whether financing costs and other items are included. {#e3}

### Built or demonstrated {#h.demo .sub3}

- China's Shidaowan HTR-PM demonstration plant was declared in commercial operation on 6 December 2023: two pebble-bed reactors, helium-cooled and graphite-moderated, together drive one steam turbine of about 210 MW (World Nuclear News, 6 December 2023). In August and September 2023 the two reactors, one after the other, were cut off from all power while running at about 200 MW (thermal), with no emergency core cooling started, and they cooled down by natural heat loss alone (Tsinghua University team, Joule, July 2024, as reported by the authors). This is a practical demonstration of the point in Chapter 6 that decay heat can dissipate by itself. {#d1}
- On 4 April 2025 the Canadian Nuclear Safety Commission issued Ontario Power Generation a licence to construct a GE Hitachi BWRX-300 boiling-water small modular reactor at Darlington. It is Canada's first SMR construction licence, and it allows construction only, not operation. On 25 March 2026 the company applied for an operating licence (Canadian Nuclear Safety Commission project page). {#d2}
- On 22 October 2026 the Finnish government granted Posiva an operating licence for the Olkiluoto encapsulation plant and the Onkalo deep geological repository. It is the world's first operating licence for a deep geological repository for spent fuel, valid until the end of 2070. Before disposal can begin, the Radiation and Nuclear Safety Authority must still complete its inspections, and no specific start date had been announced when the licence was published. {#d3}

### Claims and plans from one side {#h.claim .sub3}

- China National Nuclear Corporation's Linglong One (ACP100, an integrated pressurised-water SMR with 125 MW of electrical output) is under construction at Changjiang in Hainan. The corporation says it is the world's first commercial land-based small modular reactor, and in December 2025 Reuters reported a target of commercial operation in the first half of 2026. The IAEA's PRIS, in its update of 21 May 2026, still listed it as "under construction", and I have not found a primary-source confirmation that it has entered commercial operation. {#c1}
- Supporters of small modular reactors argue that factory mass production can shorten build times and reduce risk, and so avoid the interest bill in this chapter's model. Sceptics point out that the first SMRs are not cheap per kilowatt. In January 2023 the US NuScale and Utah Associated Municipal Power Systems (UAMPS) carbon-free power project raised its target price from about $58 per MWh to $89, and on 8 November 2023 it was terminated for lack of subscriptions. Both claims will have to wait until several SMRs are actually built, so that their cost and build times can be compared. {#c2}
- Supporters of Generation IV designs (sodium-cooled fast reactors, high-temperature gas reactors, molten-salt reactors and others) say fast reactors could burn the plutonium and americium in spent fuel as fuel, cutting the isolation time for waste from hundreds of thousands of years to a few hundred years. This depends on reprocessing and multiple recycling, which have not yet been closed at commercial scale. {#c3}
- Whether nuclear power is getting more expensive is a live debate. Grubler (Energy Policy, vol. 38, 2010) found that even France's most successful pressurised-water programme saw real construction costs rise over time, which he called "negative learning". Lovering, Yip and Nordhaus (Energy Policy, vol. 91, 2016), using data on 349 reactors in seven countries, argued that rising costs are not an inherent trend of nuclear power and differ greatly between countries. Grubler and colleagues replied in 2017, disputing their choice of data. What can be stated with confidence is that the two recent Western projects, Vogtle and Flamanville, have not followed the price declines of [[why-some-countries-got-rich#ch7|Wright's law]] as photovoltaics did. {#c4}

## Closing: Three Questions to Ask About Any Nuclear News {#ch9}

::: strings
toc: Closing: three questions
:::

{.qs}
- **Did the chain reaction cause the trouble, or the heat after shutdown?** Runaway k (Chapters 4 and 5) and decay heat that cannot be removed (Chapter 6) are two entirely different problems: Chernobyl was the former, Fukushima the latter. {#q1}
- **What is the temperature coefficient, and what does cooling rely on?** A negative temperature coefficient makes the reactor stabilise itself; whether cooling needs electricity or human operation determines how much time is left in the worst case (Chapters 5 and 6). {#q2}
- **Where does the money go, and how long does it take?** Most of the price of nuclear electricity is construction cost and interest; build time and interest rate matter far more than the price of fuel (Chapter 8). {#q3}

In one sentence: a reactor can hold steady at "exactly one" because of the under-one-per-cent of late-arriving neutrons and an automatic brake when temperature rises. Once it is shut down, it still has to be looked after for decades, and its waste for hundreds of thousands of years. {#sum .sum}

::: footer
**Sources.** J. R. Lamarsh and A. J. Baratta, *Introduction to Nuclear Engineering* (3rd ed., Prentice Hall, 2001): the moderation parameter ξ, collision counts, the delayed-neutron fraction (0.0065 for uranium-235, 0.0021 for plutonium-239), one-group point kinetics and the reactor period. K. S. Krane, *Introductory Nuclear Physics* (Wiley, 1988): decay laws, the Bateman equations, α decay and tunnelling. Half-lives are taken from the database of the US National Nuclear Data Center (NNDC) and rounded. K. Way and E. P. Wigner, "The Rate of Decay of Fission Products", *Physical Review* 73, 1948. IAEA INSAG-7, *The Chernobyl Accident: Updating of INSAG-1* (1992). IAEA, *The Fukushima Daiichi Accident: Report by the Director General* (2015). IAEA PRIS (updates of 17 January and 21 May 2026). A. Grubler, "The costs of the French nuclear scale-up: A case of negative learning by doing", *Energy Policy* 38(9), 2010. J. R. Lovering, A. Yip and T. Nordhaus, "Historical construction costs of global nuclear power reactors", *Energy Policy* 91, 2016. N. Hultman, J. Koomey and A. Grubler, reply, *Energy Policy* 102, 2017. Z. Zhang et al., "Loss-of-cooling tests to verify inherent safety feature in the world's first HTR-PM nuclear power plant", *Joule*, July 2024. Cour des comptes, *La filière EPR* (January 2025). World Nuclear News, report on the commercial operation of HTR-PM (6 December 2023). Canadian Nuclear Safety Commission, announcement on the Darlington new-nuclear project (April 2025) and project page. Finnish government, announcement on the Posiva operating licence (October 2026). Media reports on Vogtle, NuScale and Linglong One (Associated Press, Reuters, Utility Dive, 2023–2026).

**Models.** Chapter 1: the two-step Bateman solution for a decay chain, plus an hour-by-hour random simulation of 400 atoms (fixed seed). Chapter 2: a branching process in which each neutron causes fission with probability k/2.43 and each fission releases 2 or 3 neutrons; the extinction probability is found from the fixed point of the generating function. Chapter 3: elastic scattering off a nucleus at rest, isotropic in the centre-of-mass frame; after a collision the energy is uniform on [αE, E]. Chapter 4: one-group point kinetics with delayed neutrons, with the analytic solution for a step in reactivity (the two roots of the inverse-period equation). Chapter 5: a point reactor with one lumped fuel temperature under the prompt-jump approximation, integrated with fourth-order Runge–Kutta; poles found by linearising. Chapter 6: the Way–Wigner formula. Chapter 7: pure exponential decay of equal numbers of atoms; burnup conversion to spent-fuel mass. Chapter 8: construction interest on uniform spending, compounded annually; the capital recovery factor converted to cost per MWh. All parameters were chosen for the models; random numbers use a fixed seed. This essay was written by Claude (Anthropic's AI).
:::
