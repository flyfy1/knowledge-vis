---
lang: en
---

<!-- Why Fusion Is Always “Thirty Years Away”: English copy.
   {name} placeholders are filled in by models.js: numbers in static prose come from FusionModels.prose(), numbers in live sentences from FusionModels.V.
   Frontier dates and figures are kept in the FRONTIER block of models.js; only sentences are written here. -->

::: strings
doc.title: Why Fusion Is Always “Thirty Years Away” · An Interactive Essay
doc.desc: From atomic masses, the Coulomb barrier, tunnelling and the Lawson criterion, through tokamaks, inertial confinement, tritium and neutrons, to the experimental record as of 2026 and the 1976 funding plans: why fusion is so hard, and why it is always “thirty years away”.
nav.back: ← Back to home
nav.lang: Switch language
:::

::: prose hero
Long read · Modern physics · From principles to the frontier {#hero.kicker .kicker tag=div i18n=text}
:::

# Why Fusion Is Always “Thirty Years Away” {#hero.title}

::: prose hero-2
From a mass difference to today’s experimental records, and an old funding ledger {#hero.sub .sub}

The Sun has been fusing hydrogen for several billion years, and humans detonated the first fusion device in {ivy}, yet not one fusion power plant has ever sent a single kilowatt-hour to the grid. “The fusion plant is still thirty years away” has been said for more than half a century and has become an old joke. This essay breaks the question into ten steps: where the energy comes from, why it is hard to light, how to hold the plasma, how big the machine must be, what is still missing after ignition, where things stand now, and finally a return to that “thirty years”. Each step comes with a model you can play with, built on the formulas the field actually uses. {#hero.lead .lead}

**How to read this:** the numbers on the page come in three kinds. Those the model calculates come with a note under the figure on which assumptions were used; those measured in experiments say who measured them and in which year; plans and statements from institutions or companies are marked <span class="tag m">Claim</span> with the name of who made them. Frontier data is as of {asOf}; sources are listed at the end. {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Where the Mass Went
ch2.title: Behind a Wall
ch3.title: Through the Wall
ch4.title: Balancing the Books
ch5.title: Holding It With a Magnetic Field
ch6.title: How Big the Machine Must Be
ch7.title: The Other Route: Compression to the Extreme
ch8.title: Q Comes in Several Kinds
ch9.title: After Ignition: Three Engineering Hurdles
ch10.title: Where the Frontier Stands
ch11.title: Why It Is Always “Thirty Years Away”
:::

::: prose ch1
When two light nuclei fuse into a tighter one, the total mass drops a little; the missing mass becomes energy according to E = mc². {#ch1.law .law}

A nucleus is made of protons and neutrons, yet its mass is less than the sum of its parts weighed separately. The difference is the **mass defect**; multiplied by c², it gives the **binding energy**, the energy needed to pull the nucleus apart (for the mass–energy relation, see <a href="../relativity/">Special Relativity · The Lines of “Now” Tilt</a>). Dividing the binding energy by the number of nucleons gives “how tightly each nucleon is held on average”. The chart below computes this number directly from the masses in the 2020 atomic mass evaluation (AME2020), with no fitting. {#ch1.p1}

The curve peaks near iron and nickel: nickel-62 at {bNi} MeV, and iron-56 only a little lower, at {bFe} MeV. Lighter nuclei that merge, and heavier ones that split, both move toward the tighter end and release energy. Deuterium has only {bD} MeV per nucleon, while helium-4 has {bHe4} MeV. That jump from the hydrogen isotopes to helium is where fusion’s energy comes from. For why a star runs out of fuel at iron, see chapter 7 of <a href="../../../earth/astronomy/how-stars-live-and-die/#ch7">The Life Cycle of a Star: How Stars Live and Die</a>. {#ch1.p2}
:::

::: strings
dg1.aria: D–T reaction diagram: a deuteron and a triton fuse to form helium-4 and release a neutron
dg1.d: D
dg1.t: T
dg1.he: He-4
dg1.heE: {ea} MeV
dg1.n: n
dg1.nE: {en} MeV
dg1.p: p
dg1.cap: D–T reaction: a deuteron (1 proton, 1 neutron) and a triton (1 proton, 2 neutrons) fuse to form helium-4, and the extra neutron flies off. The energy is shared according to momentum conservation, and the light neutron takes the larger share. Diagram; particle sizes not to scale.
:::

::: prose ch1-2
### Binding energy per nucleon, and how much one reaction releases {#ch1.model.title}

Pick a reaction and the chart marks the nuclei before and after. The Q value is the mass difference between the two sides times c²; “energy per kg of fuel” is worked out from the fuel mass taking part in the reaction, then converted to standard coal (1 kg of standard coal = {coalMJ} MJ). {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: Scatter plot of binding energy per nucleon against mass number, marking the reactants and products of the chosen reaction
ch1.seg: Reaction
ch1.rx.dt: D–T
ch1.rx.ddn: D–D (neutron branch)
ch1.rx.ddp: D–D (proton branch)
ch1.rx.dhe3: D–³He
ch1.rx.pb11: p–¹¹B
ch1.rx.u235: uranium-235 fission
ch1.read.q: Released per reaction (Q value)
ch1.read.kg: Released per kg of fuel
ch1.read.coal: Equivalent to standard coal
ch1.read.neu: Share carried by neutrons
:::

::: prose ch1-3
So the fuel arithmetic of fusion looks very good: per kilogram, D–T releases {dtU} times the energy of uranium-235 fission, and {coalx} times that of standard coal. In a plant producing 1 GW of fusion power, {rx1GW} D–T reactions take place every second, burning only about {tDay} g of tritium a day, or about {tYear} kg a year. {#ch1.p3}

But these numbers only show that fusion is worth doing, not that it can be done. Atomic nuclei are all positively charged and repel one another. The next chapter works out how high this wall is. {#ch1.p4}

Model note: computed from atomic masses alone. The fission line takes one fragment pair only; the real distribution of products is broad. {#ch1.limit .take}
:::

::: strings
ch1.cv.x: Mass number A
ch1.cv.y: Binding energy per nucleon (MeV)
ch1.cv.before: Before
ch1.cv.after: After
ch1.say.dt: D–T: one reaction releases <em>{q} MeV</em>, of which {neu}% is carried off by a neutron with about {en} MeV. The energy of 1 kg of D–T fuel is equal to burning about {coal} tonnes of standard coal.
ch1.say.ddn: D–D has two outcomes, each with roughly half the probability. This one makes helium-3 and a neutron, releasing <em>{q} MeV</em>, of which {neu}% is carried by the neutron. Per kg of fuel it is equivalent to about {coal} tonnes of standard coal: less than D–T, but the deuterium fuel is there in seawater.
ch1.say.ddp: The other D–D outcome makes tritium and a proton, releasing <em>{q} MeV</em>, and this step produces no neutron. But the tritium it makes will most often go on to react with deuterium, releasing a further fast neutron. Per kg of fuel it is equivalent to about {coal} tonnes of standard coal.
ch1.say.dhe3: D–³He releases <em>{q} MeV</em>, more than D–T, and all its products are charged. The difficulty lies in the next two chapters: its barrier is much higher, so it needs far higher temperatures to burn; and helium-3 is almost absent on Earth. Per kg of fuel it is equivalent to about {coal} tonnes of standard coal.
ch1.say.pb11: p–¹¹B releases <em>{q} MeV</em>, turning into three helium nuclei. The main reaction makes no neutrons, and the fuel is cheap. The price is that boron has 5 protons, so its barrier is {barx}× that of D–T; the next chapter shows what that means. Per kg of fuel it is equivalent to about {coal} tonnes of standard coal.
ch1.say.u235: For comparison: uranium-235 absorbs a neutron and splits into barium and krypton. This one split releases <em>{q} MeV</em> (the decay of the fragments afterwards releases more, about {total} MeV in total). It releases a lot per event, but the uranium nucleus is heavy, so per kg it comes to about {coal} tonnes of standard coal. For the same kilogram, D–T gives {ratio}× as much.
:::

::: prose ch2
Two nuclei must come within a few femtometres before the strong force can take hold. Until then, like charges repel, and a wall about {barKeV} keV high stands in between. {#ch2.law .law}

The electric potential energy between two nuclei is V = 1.44·Z₁Z₂ / r (in MeV, with r in femtometres; see <a href="../../electromagnetism/electric-fields/">Electric Fields · Drawing an Invisible Force</a>). The radius of a nucleus is roughly 1.2·A^⅓ fm, and when two nuclei just touch, r is the sum of their radii. For deuterium and tritium, r ≈ {rDT} fm, and the wall stands at about **{barKeV} keV**. {#ch2.p1}

The way to make nuclei collide is to heat them. Temperature measures the average kinetic energy of the particles: 1 keV corresponds to about {kelvinPerKeV} kelvin. Particle energies are not all the same; they follow the Maxwell–Boltzmann distribution (see <a href="../../thermal/kinetic-theory/#step3">The Microscopic Picture of Gas Pressure · A Ledger of Wall Hits</a>), in which the higher the energy, the fewer the particles, falling off exponentially. The question is: how hot must the gas be before enough particles in the tail of the distribution can get over this wall? {#ch2.p2}
:::

::: strings
dg2.aria: Diagram of potential energy against distance between two nuclei: far away, a Coulomb repulsion barrier; close in, a well held by the strong force
dg2.y: V
dg2.x: r →
dg2.top: Top ≈ {barKeV} keV
dg2.e: E
dg2.turn: Bounces back
dg2.well: Strong force
dg2.cap: Potential energy between two nuclei. Far away, Coulomb repulsion makes it higher the closer they get; within the nuclear scale, the strong force pulls them together. Thermal energy is far below the top of the barrier, so classically a particle is pushed back halfway. Diagram; not to scale.
:::

::: prose ch2-2
### The Maxwell tail against the Coulomb barrier {#ch2.model.title}

The vertical axis is “what fraction of particles have more energy than the value on the horizontal axis”, on a logarithmic scale, where each step is several orders of magnitude. The vertical line is the barrier height for the chosen reaction. Drag the temperature and watch the tail rise. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Curve of the fraction of particles with energy above a given value, falling as energy rises, with the position of the Coulomb barrier
ch2.seg: Reaction
rx.dt: D–T
rx.dd: D–D
rx.pb11: p–¹¹B
ch2.ctl.T: Temperature kT
ch2.read.bar: Barrier height
ch2.read.kT: This temperature corresponds to
ch2.read.frac: Fraction above the barrier
ch2.read.need: Average energy needed to reach the barrier
:::

::: prose ch2-3
Yet the Sun’s core is only about {sunKeV} keV ({sunK} K). By the chart above, almost no protons there could get over the barrier, and yet the Sun shines. Classical physics gives the wrong answer here. {#ch2.p3}

The missing piece is quantum mechanics: a particle does not have to climb over the wall; it can pass through it. {#ch2.p4}

Model note: the barrier is estimated from the Coulomb energy when two nuclei just touch; the nuclear radius 1.2·A^⅓ fm is an empirical value; the distribution is the three-dimensional Maxwell energy distribution, whose fraction above a given energy has a closed form. {#ch2.limit .take}
:::

::: strings
ch2.cv.x: Energy (keV)
ch2.cv.y: Fraction with energy above it
ch2.cv.bar: Barrier
ch2.cv.kT: kT
ch2.say.none: At {T} keV (about {K} K), only {frac} of particles have energy above the barrier. A cubic metre holds {n20} particles, so on average not even one gets over. By this estimate, fusion would never happen at all.
ch2.say.rare: At {T} keV (about {K} K), the fraction above the barrier is {frac}. Of the {n20} particles in a cubic metre, about {count} are above it on average. That number is far too small to sustain a useful reaction rate.
ch2.say.many: At {T} keV (about {K} K), already {frac} of particles are above the barrier. But this temperature is {sunx}× the temperature at the centre of the Sun, and keeping a gas like this on Earth is extremely difficult.
:::

::: prose ch3
Fusion relies on quantum tunnelling: at lower energy, the chance of passing through falls off as exp(−√(E_G/E)), ever faster toward zero. Multiplied by the Maxwell tail, this forms a narrow peak near E₀. {#ch3.law .law}

Gamow showed in {gamowYear} that two nuclei with energy E pass through the Coulomb wall with a chance of about exp(−√(E_G/E)). Here E_G, the Gamow energy, depends only on the two nuclear charges and the reduced mass; for D–T, E_G ≈ {EGdt} keV. (For tunnelling itself, see <a href="../quantum-tunneling/#step1">Quantum Tunnelling · What Passes Through the Wall Is a Probability</a>.) {#ch3.p1}

Higher energy means fewer particles (the Maxwell tail), but each particle is more likely to tunnel through. Multiply the two and they form a peak in between, called the **Gamow peak**: the reactions that actually happen come almost entirely from the small group of particles with energy near E₀ = (E_G·T²/4)^⅓, not from particles at the average energy. For how this sensitivity to temperature keeps a star steady, see chapter 2 of <a href="../../../earth/astronomy/how-stars-live-and-die/#ch2">The Life Cycle of a Star: How Stars Live and Die</a>. {#ch3.p2}
:::

::: strings
dg3.aria: Tunnelling diagram: two particles of different energies pass through the Coulomb barrier; the lower-energy one has to cross a thicker stretch
dg3.hi: High E: thin wall
dg3.lo: Low E: thick wall
dg3.bar: Wall
dg3.cap: Tunnelling: the particle need not reach the top of the barrier; it can pass through from the side (dashed section). The lower the energy, the thicker the stretch of wall to cross, and the chance of passing falls off exponentially. Diagram; not to scale.
:::

::: prose ch3-2
### The Gamow peak: which particles do the reacting {#ch3.model.title}

The three curves above are each scaled to a maximum of 1: the Maxwell factor e^(−E/kT), the tunnelling factor e^(−√(E_G/E)), and their product. The lower chart is the Bosch–Hale parameterisation of the reaction rate: ⟨σv⟩ can be understood as “the volume each pair of particles sweeps through per second in which they react”; multiplied by the densities of the two species, it gives the reaction rate. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Maxwell factor, tunnelling factor and their product (the Gamow peak) as functions of energy
ch3.leg.mb: Maxwell factor
ch3.leg.tun: Tunnelling factor
ch3.leg.prod: Product (Gamow peak)
ch3.model.aria2: Log plot of reaction rate against temperature for three reactions
rx.dhe3: D–³He
ch3.seg: Reaction
ch3.ctl.T: Temperature kT
ch3.read.e0: Gamow peak position E₀
ch3.read.e0T: E₀ as a multiple of kT
ch3.read.sv: Reaction rate ⟨σv⟩
ch3.read.ratio: At this temperature D–T is faster than D–D by
:::

::: prose ch3-3
This is why everyone picks D–T: at {T10} keV, the D–T reaction rate is {r10dd}× that of D–D and {r10he}× that of D–³He. The cost is that it releases a neutron with {en} MeV and needs tritium, which hardly exists on Earth. Chapter 9 returns to both of these accounts. {#ch3.p3}

With ⟨σv⟩ in hand, we can compute how much fusion energy a plasma releases per second. The next question is whether what it releases is enough to cover what leaks out. {#ch3.p4}

Model note: the Gamow factor is a simplified form; ⟨σv⟩ uses the Bosch and Hale (1992) parameterisation, valid for 0.2–100 keV. The test on this page integrates their cross-section directly against the Maxwell distribution and differs from it by less than 1%. {#ch3.limit .take}
:::

::: strings
ch3.cv.x: Energy (keV)
ch3.cv.y: Relative size (each scaled)
ch3.cv2.x: Temperature (keV)
ch3.cv2.y: ⟨σv⟩ (cm³/s)
ch3.say.rise: At {T} keV, the reactions of {rx} come almost entirely from particles near {E0} keV, which is {e0T}× the average thermal energy kT. ⟨σv⟩ = {sv} cm³/s and is still rising with temperature; at this temperature D–T is {ratio}× faster than D–D.
ch3.say.fall: At {T} keV, ⟨σv⟩ for {rx} is {sv} cm³/s, already past its peak near {Tpk} keV, so heating further makes the reaction slower. Real devices never need to go this hot: the next chapter shows that the lowest point of the ignition threshold for D–T lies near {ignT} keV.
:::

::: prose ch4
For fusion to sustain itself, the heat produced must keep pace with the heat lost. Balancing that account gives the threshold for the triple product n·T·τ_E. {#ch4.law .law}

Think of the plasma as a pot of water. Income: the part of the fusion power that stays inside the plasma as charged α particles, {alphaPct}% (the other {nPct}% leaves directly as uncharged neutrons), plus external heating. Outgo: heat leaks out through conduction and turbulence, described by the **energy confinement time τ_E**. The stored energy 3nT divided by τ_E is the heat lost each second. Add to that **bremsstrahlung**, the radiation emitted when electrons swerve past ions. {#ch4.p1}

Written out: n²⟨σv⟩/4·(E_fus/Q + E_α) = 3nT/τ_E + C_B·n²√T. Rearranged, density and confinement time appear only as a product: n·T·τ_E = 3T² / [⟨σv⟩/4·(E_fus/Q + E_α) − C_B√T]. Here Q is the **scientific gain** Q_sci = fusion power ÷ heating power. Q = 1 is called “break-even”; Q → ∞ is called **ignition**: the α heating alone is enough, and the external heating can be switched off. {#ch4.p2}
:::

::: strings
dg4.aria: Plasma energy-balance diagram: external heating and α heating come in; heat conduction and bremsstrahlung go out; neutrons fly away directly
dg4.heat: Heating
dg4.plasma: Plasma
dg4.alpha: α heat {alphaPct}%
dg4.n: n {nPct}%
dg4.cond: 3nT/τ_E
dg4.brem: Brems.
dg4.cap: Energy balance of the plasma. Income is external heating and the α particles that stay inside (the {alphaPct}% of fusion power); outgo is heat conduction and bremsstrahlung. Neutrons carry the other {nPct}% directly out; being uncharged, they are not part of this balance. Diagram.
:::

::: prose ch4-2
### The Lawson diagram: how large the triple product must be {#ch4.model.title}

Temperature runs along the horizontal axis and the triple product n·T·τ_E up the vertical; both are logarithmic. The three curves are the triple products needed for Q = 1, Q = 10 and ignition. Use the two sliders to place a D–T plasma anywhere on the chart and read off its Q. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Lawson diagram: curves of the triple product against temperature needed for Q = 1, Q = 10 and ignition, with one chosen point
ch4.ctl.T: Temperature
ch4.ctl.ntt: Triple product (log)
ch4.read.q: Q at this point
ch4.read.need: Triple product needed to ignite here
ch4.read.min: Lowest point of the ignition threshold
ch4.read.self: Share of losses made up by α heating
:::

::: prose ch4-3
The lowest point of the ignition threshold lies near {ignT} keV (about {ignK} K), at about {ignTriple} keV·s/m³; the lowest threshold for Q = 1 is about {q1Triple}. So magnetic-confinement machines aim near this lowest point rather than for ever-higher temperatures: at higher temperatures, ⟨σv⟩ grows more slowly than T². {#ch4.p3}

This single number, the triple product, separates the two routes. Magnetic confinement uses low density (around {n20} per cubic metre) and long times (seconds); inertial confinement uses extremely high density and very short times. The products of the two must reach the same order of magnitude. Chapters 5 and 6 cover the first route, and Chapter 7 the second. {#ch4.p4}

Model note: zero-dimensional; it assumes flat profiles, ions and electrons at the same temperature, and only hydrogen isotopes (Z_eff = 1) with no helium-ash dilution. The shape of the threshold and the position of its lowest point are the model’s conclusions; the specific numbers will shift with these assumptions. {#ch4.limit .take}
:::

::: strings
ch4.cv.x: Temperature (keV)
ch4.cv.y: n·T·τ_E (keV·s/m³)
ch4.cv.q1: Q = 1
ch4.cv.q10: Q = 10
ch4.cv.ign: Ignition
ch4.say.cold: At {T} keV the plasma is too cold: at this temperature the α heating cannot even match bremsstrahlung (the two balance at {Tbr} keV), so no confinement, however good, can ignite it. Here Q = {Q}.
ch4.say.low: Here Q = <em>{Q}</em>: fusion power is still below the external heating, and α particles make up only {self}% of the losses. To ignite at this temperature, the triple product would need to be {need}, which is {x}× the present value.
ch4.say.mid: Here Q = <em>{Q}</em>: fusion power now exceeds the heating power, and α particles make up {self}% of the losses. To ignite, the triple product must still be {x}× the present value.
ch4.say.ign: This point is <em>ignited</em>: α heating exceeds the losses ({self}%), so the external heating can be switched off, and the plasma keeps heating until some other loss halts it.
:::

::: prose ch5
Charged particles circle around field lines, so a magnetic field can block sideways motion. But a bent field lets particles drift slowly out, so the field lines must be given a twist to cancel the drift. {#ch5.law .law}

The Lorentz force makes charged particles gyrate around field lines (see <a href="../../electromagnetism/magnetic-force/#step1">Magnetic Force · The Force Is Always Sideways to the Velocity</a>). The gyration radius is called the Larmor radius, ρ = m·v⊥ / (|q|·B). In a {B0} T field, a deuteron at {ED} keV is at most about {rhoD} mm; electrons are smaller still, and an α particle at {ea} MeV is about {rhoA} cm. Along the field line, though, particles can move freely. Bend the field lines into a closed loop and there is no way out. {#ch5.p1}

The trouble is that a field bent into a ring is strong on the inside and weak on the outside (B ∝ 1/R), and the field lines themselves curve. Particles gyrate tightly where the field is strong and loosely where it is weak; add the centrifugal force of riding along curved field lines, and the result is a vertical **drift**: v_d = (m / (qBR))·(v∥² + v⊥²/2). Ions drift one way and electrons the other. Note that m·v² is twice the kinetic energy, so a deuteron and an electron of the same {ED} keV drift at the same speed, in opposite directions. {#ch5.p2}
:::

::: strings
dg5.aria: Tokamak geometry diagram: toroidal plasma, toroidal and poloidal directions, major radius R and minor radius a
dg5.coil: TF coil
dg5.pol: Poloidal
dg5.tor: Toroidal
dg5.R: R
dg5.a: a
dg5.axis: Axis
dg5.Rl: R: axis to centre
dg5.al: a: centre to edge
dg5.cap: Tokamak geometry. Top: the toroidal (ring-shaped) plasma, with the toroidal-field coils wrapped around it (only two are drawn). Field lines run both around the big ring (toroidal) and around the small cross-section (poloidal), together forming a helix. Bottom: the poloidal cross-section obtained by cutting the ring vertically; the model below draws a circle on one side of it. Diagram; not to scale.
:::

::: prose ch5-2
### Guiding-centre orbit: one particle in a toroidal field {#ch5.model.title}

This is the poloidal cross-section of a tokamak (the ring cut open): the large circle is the first wall, and the dashed line is the magnetic surface where the particle starts. The integration uses the guiding-centre equations: motion along the field line, plus curvature and gradient drifts, plus the mirror force, with the magnetic moment conserved. The machine uses ITER’s size and field (major radius {R0} m, minor radius {a} m), and the particle starts at mid-radius; everything is computed at true scale. Turning on “twist” adds the poloidal field. The safety factor q means that a field line goes around the big ring q times for each turn around the small cross-section. {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Guiding-centre trajectory of one particle in the poloidal cross-section of a tokamak
ch5.seg: Particle
ch5.sp.D: Deuteron {ED} keV
ch5.sp.e: Electron {ED} keV
ch5.sp.alpha: α particle {ea} MeV
ch5.ctl.pitch: Share of speed along field line v∥/v
ch5.ctl.q: Safety factor q
ch5.ctl.twist: Twist the field lines (add poloidal field)
ch5.btn.replay: Replay
ch5.read.rho: Larmor radius
ch5.read.vd: Drift speed
ch5.read.out: Time to hit wall / offset from surface
ch5.read.kind: Outcome
:::

::: prose ch5-3
How much should the field lines be twisted? A tokamak drives megaampere-scale current through the plasma, and that current produces the poloidal field itself. A q that is too low triggers destructive instabilities such as the kink mode, so ITER sets q₉₅ at the edge at about {q95}. A **stellarator** does not rely on plasma current: it twists the field with external coils that are themselves shaped into a three-dimensional twist. That avoids current-driven instabilities, but the coils are extremely hard to design and build. Germany’s W7-X is currently the largest stellarator. {#ch5.p3}

A magnetic field holds individual particles in place. But a plasma is a large body of charged fluid, and how high a pressure it can sustain depends on how much the field can support. This is measured by β = plasma pressure ÷ magnetic pressure. The β a tokamak can run stably at is only a few percent (the Troyon limit). That point directly sets the size in the next chapter. {#ch5.p4}

Model note: large-aspect-ratio approximation; q held constant across the radius; collisions and electric fields ignored. Orbits are integrated at true scale, and energy conservation serves as a check (the test on this page requires a relative error below one part in a million). The Earth’s field bounces particles back and forth in the same way; see [[what-causes-the-northern-lights#ch4|What Causes the Northern Lights?, chapter 4]]. {#ch5.limit .take}
:::

::: strings
ch5.cv.wall: First wall
ch5.cv.surf: Starting surface
ch5.cv.in: Inboard: strong field
ch5.cv.out: Outboard: weak
ch5.say.ntup: With no twist, the {sp} drifts steadily upward and hits the wall after {t}. The drift speed is only {vd} m/s, but it never turns back. In practice it is worse: ions go up and electrons go down, the charge that builds up creates an electric field, and the whole plasma is pushed outward.
ch5.say.ntdown: With no twist, the {sp} drifts steadily downward and hits the wall after {t}. The drift speed is only {vd} m/s, but it never turns back. In practice it is worse: electrons go down and ions go up, the charge that builds up creates an electric field, and the whole plasma is pushed outward.
ch5.say.pass: With the field lines twisted, the {sp} drifts outward as it travels halfway around the cross-section, then drifts back on the other half, and the two halves cancel. It keeps circling the magnetic surface, straying at most {w} from it, which is small next to the minor radius of {a} m.
ch5.say.trap: This {sp} moves too slowly along the field line: as it heads for the strong field on the inboard side, it is reflected back, and it bounces along a banana-shaped orbit {w} wide. It is still confined. The banana widens as q increases, so the orbits of energetic α particles are very fat.
ch5.say.lost: This orbit is so wide that within {t} it hits the first wall, and this {sp} loses its energy to the wall. Lowering q (that is, raising the plasma current) narrows the orbit.
:::

::: prose ch6
The confinement time cannot be calculated from first principles; it has to be fitted from data on dozens of machines to give a scaling law. It tells you that to reach Q = 10 you must either build a bigger machine or a stronger field. {#ch6.law .law}

Plasma heat leaks out mainly through turbulence, and no theory has yet been able to compute this from first principles. Engineering uses the empirical scaling law ITER98(y,2) from the ITER Physics Basis: τ_E = 0.0562·I^0.93·B^0.15·P^−0.69·n^0.41·M^0.19·R^1.97·ε^0.58·κ^0.78. It is fitted to data from several tokamaks in high-confinement (H-mode) operation, and “H98 = 1” means exactly as good as this scaling law. Note that the exponent on heating power P is negative: the harder you heat, the worse the confinement. {#ch6.p1}

The current I cannot be raised arbitrarily either: q₉₅ must stay near {q95}, so I ∝ a²B/R. There is also a ceiling on density. The Greenwald density is n_G = I / (πa²) (in units of 10²⁰ per cubic metre), and exceeding it tends to cause disruptions. Put these together and you get a “zero-dimensional” tokamak: given the size, field and temperature, it computes the density, stored energy, confinement time and fusion power, then the external heating needed to hold the balance, and the Q. {#ch6.p2}
:::

::: strings
dg6.aria: Comparison of the ITER and SPARC plasma cross-sections, drawn to the same scale beside a common symmetry axis
dg6.cap: ITER and SPARC plasma cross-sections, drawn beside the same symmetry axis at the same scale. Cross-sections are approximated as ellipses, with major radius, minor radius and elongation taken from the two design points in the model below; the figure of a person is {personM} m tall.
dg6.iter: ITER
dg6.iterR: R = {Riter} m
dg6.iterB: {B0} T
dg6.sparc: SPARC
dg6.sparcR: R = {Rsp} m
dg6.sparcB: {Bsp} T
dg6.scale: 1 m
:::

::: prose ch6-2
### Zero-dimensional tokamak: size, field and Q {#ch6.model.title}

Choose a design point, then drag the field and the major radius (the shape and q₉₅ stay fixed, and the plasma current follows as I ∝ R·B). The solid line is Q against major radius at the current field; the two dashed lines are ITER’s {B0} T and SPARC’s {Bsp} T. Temperature and density are volume averages, with H98 = 1. Profiles are flat by default; tick “peaked profiles” to switch to the profiles and impurity assumptions from the SPARC team’s paper (the text below the figure explains the four assumptions). {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Curve of Q against major radius in the zero-dimensional tokamak model, drawn separately for each magnetic field
ch6.cv.now: Current field
ch6.leg.iter: ITER’s {B0} T
ch6.leg.sparc: SPARC’s {Bsp} T
ch6.seg: Design point
ch6.preset.iter: ITER
ch6.preset.sparc: SPARC
ch6.ctl.B: Magnetic field B
ch6.ctl.R: Major radius R
ch6.ctl.T: Temperature
ch6.ctl.fG: Density / Greenwald limit
ch6.ctl.peaked: Peaked profiles (SPARC team’s assumptions)
ch6.read.I: Plasma current
ch6.read.n: Density
ch6.read.tau: Energy confinement time
ch6.read.pf: Fusion power
ch6.read.q: Q
ch6.read.bn: Normalised β_N
:::

::: prose ch6-3
Why is the field so crucial? At a fixed β, plasma pressure ∝ B², and fusion power density ∝ pressure², so ∝ B⁴: doubling the field makes the power density of a machine of the same size 16 times larger. ITER uses low-temperature superconductors, niobium–tin and niobium–titanium, so its field is limited by the materials. In {htsDate}, MIT and the company CFS tested a large-bore magnet wound from **high-temperature superconductor** (REBCO) tape, reaching {hts} T. The SPARC design is built on this: its major radius is {Rsp} m, against {Riter} m for ITER. {#ch6.p3}

The gap between the model and the design values deserves a closer look. With ITER’s parameters, the flat-profile model gives about {iterPf} MW and Q ≈ {iterQ}, very close to ITER’s goal of {iterPfGoal} MW and Q ≥ {iterQgoal}. With the parameters from SPARC’s paper (density at {sparcFG}% of the Greenwald limit, volume-averaged temperature {sparcT} keV), however, it gives only about {sparcPf} MW and Q ≈ {sparcQ}, whereas the SPARC team calculates about {sparcPfGoal} MW and Q ≈ {sparcQgoal}<span class="tag m">design projection</span>. {#ch6.p4}

The difference comes from the profiles, not from the scaling law: both use the same ITER98(y,2), with H98 = 1. A real plasma is much hotter, and somewhat denser, at the centre than at the edge, and since fusion power goes as n²⟨σv⟩ it is concentrated at the centre. The SPARC team assumes a central temperature {nuT} times the volume average and a central density {nuN} times the average. They also count impurities: deuterium and tritium ions are only {fDTpct}% of the electron count, the effective charge is Z_eff = {zeff}, and radiation is taken as {radX} times the bremsstrahlung (bremsstrahlung itself grows with Z_eff, so about {radTot} times the pure-hydrogen value). Ticking “peaked profiles” puts these four assumptions into the same zero-dimensional model, and SPARC becomes about {sparcPfpk} MW and Q ≈ {sparcQpk}. Fusion power and radiated power now agree with the paper (about {sparcRadpk} MW radiated here; the paper’s own power table implies about {sparcRadPaper} MW), but Q is still well short of {sparcQgoal}. What differs is the stored energy. With these profile shapes this page gets {sparcWpk} MJ; the paper’s confinement time multiplied by the power it has crossing the plasma edge gives only about {sparcWpaper} MJ, roughly a tenth less (the paper prints neither its profile shapes nor its stored energy, so this figure is inferred). The scaling law magnifies that tenth. Q’s denominator, the external heating, is a small remainder of large numbers: transport loss plus radiation, minus α heating. And under this scaling law the transport loss goes roughly as the stored energy to the power {wExp}. A tenth less stored energy means about 30% less loss ({sparcPlosspk} MW here, about {sparcPsep} MW in the paper), which is enough to more than double Q. The model’s confinement time is {sparcTaupk} s, against {sparcTau} s in the paper. {#ch6.p5}

Two things follow. First, the flat-profile model comes out close on ITER partly by coincidence: it neither credits the benefit of peaking nor counts the cost of impurities. Applying SPARC’s four assumptions unchanged to ITER gives about {iterPfpk} MW and Q ≈ {iterQpk}, well above ITER’s own target; those four assumptions were set for SPARC, not taken from ITER’s design. Second, the Q prediction is very sensitive to the assumptions. The SPARC team’s own range is: Q ≈ {sparcQflatN} with a density profile that is completely unpeaked, and Q still above {sparcQcons} when confinement is only {sparcH} times the scaling law. These are design projections; only the running machine can test them. {#ch6.p6}

Model note: the empirical scaling law has statistical error, and ITER and SPARC both lie outside the range of the fitted data, so they are extrapolations. The β, density and edge-confinement limits use simple criteria in place of full models. The four assumptions behind “peaked profiles” come from the SPARC paper (Creely et al., 2020); the profiles are taken as powers of (1 − ρ²), which is this page’s choice (the paper does not give the shape), and electrons and ions use the same density peaking factor. Applied to any other machine they are only an assumption. {#ch6.limit .take}
:::

::: strings
ch6.cv.x: Major radius R (m)
ch6.cv.y: Q
ch6.cv.ign: Ignition
ch6.say.low: This machine has Q = <em>{Q}</em>: fusion power of {Pf} MW, which still does not cover the external heating.
ch6.say.mid: Q = <em>{Q}</em>: fusion power of {Pf} MW, with {Paux} MW of external heating needed. Break-even has been passed, but the power plant is still far off.
ch6.say.high: Q = <em>{Q}</em>: {Paux} MW of external heating buys {Pf} MW of fusion power, which is the regime ITER is aiming for.
ch6.say.ign: By this scaling law it is already ignited: α heating exceeds the losses, so the external heating can be switched off (fusion power {Pf} MW). A real machine would hit other limits first.
ch6.say.betaok: β_N = {bn}, below the Troyon limit (about {troyon}): the field can hold this pressure.
ch6.say.betahi: But β_N = {bn} exceeds the Troyon limit (about {troyon}): the field cannot hold a pressure like this, and the plasma becomes unstable. Either lower the temperature or the density, or strengthen the field.
:::

::: prose ch7
Inertial confinement does not try to hold the plasma. It compresses the fuel to far denser than lead and burns part of it before it flies apart. {#ch7.law .law}

The US National Ignition Facility (NIF) fires {nifBeams} laser beams into a small gold cylinder (a hohlraum), converting the laser light into X-rays that evenly bake a fuel capsule about {capsuleMm} mm in diameter. The outer shell ablates and blows outward; the recoil drives the deuterium–tritium ice layer inward, and finally a hot spot forms at the centre and ignites, and a burn wave sweeps outward through the compressed cold fuel. {#ch7.p1}

The “confinement time” here is the time the fuel takes to fly apart under its own inertia, roughly proportional to the capsule radius. So the fraction burned depends on the areal density ρR: f ≈ ρR / (ρR + H_B), with H_B ≈ {HB} g/cm². To burn a third of the fuel, ρR must reach about {rhoR3} g/cm². The fuel amounts to only about {m0} mg, and solid deuterium–tritium has a density of only {rhoDT} g/cm³, so to reach this ρR the fuel must be compressed more than a thousandfold. {#ch7.p2}
:::

::: strings
dg7.aria: Indirect-drive inertial confinement diagram: laser enters a gold hohlraum and turns into X-rays that strike the fuel capsule, with a layered section of the capsule
dg7.laser: Laser
dg7.hohl: Hohlraum
dg7.xray: X-rays
dg7.capsule: Capsule
dg7.abl: Ablator
dg7.ice: D–T ice
dg7.gas: D–T hot spot
dg7.cap: Indirect drive. Top: lasers enter the gold hohlraum from both ends and strike its inner wall, turning into X-rays that bake the fuel capsule in the middle from all sides. Bottom: a section of the capsule. The ablator blows outward, the recoil drives the D–T ice layer inward, and the gas at the centre is squeezed into a hot spot. Diagram; not to scale.
:::

::: prose ch7-2
### Compressing a fuel capsule: where the gain comes from {#ch7.model.title}

Choose the compressed fuel density, the fuel mass, and the fraction of driver energy that ends up in the fuel (coupling efficiency). The model computes the energy needed to compress the cold fuel using Fermi-degenerate pressure, and adds an isobaric hot spot at {Th} keV and ρR = {rhoRh} g/cm²; the yield is computed from the burn fraction. This is an idealised upper limit: it assumes the fuel converges perfectly and ignites. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Log plot of target gain against compressed density, marking gain 1, the NIF record and the level a power plant needs
ch7.ctl.rho: Compressed density ρ
ch7.ctl.m: Fuel mass
ch7.ctl.eta: Coupling efficiency (driver → fuel)
ch7.read.rhoR: Areal density ρR
ch7.read.f: Burn fraction
ch7.read.Y: Fusion yield
ch7.read.E: Driver energy needed
ch7.read.G: Target gain G
ch7.read.sym: Drive uniformity must be better than
:::

::: prose ch7-3
NIF uses indirect drive: the laser is first converted to X-rays, which gives good uniformity, but only a small fraction of the energy finally reaches the fuel. Direct drive aims the laser straight at the fuel capsule, giving higher coupling efficiency but harder uniformity. In the model, drag the coupling efficiency from low to high and watch how the gain changes. {#ch7.p3}

Gain is not the power plant’s bottom line. In the shot of {nifWallDate}, NIF’s laser system drew about {nifWall} MJ of electricity (as reported by Nature; LLNL staff at the time said “about 300 MJ”), and its best yield on record is only {nifBestY} MJ. For an inertial-fusion power plant, “driver efficiency × target gain” must reach at least about {plantGE} to deliver surplus electricity to the grid. If driver efficiency is {etaD}%, the target gain must exceed {Gplant}, and the plant must fire several shots per second, each on a cheap target. {#ch7.p4}

Model note: isobaric hot spot, uniform cold fuel, and isentrope parameter α = {alphaIs} (an assumption). The uniformity requirement is estimated from “final radius error ≈ (convergence ratio − 1) × the non-uniformity of implosion velocity”, with the tolerance taken as {tolPct}% of the hot-spot radius (an assumption). Real implosions yield far below this ideal. {#ch7.limit .take}
:::

::: strings
ch7.cv.x: Compressed density ρ (g/cm³)
ch7.cv.y: Target gain G
ch7.cv.g1: G = 1
ch7.cv.nif: NIF record
ch7.cv.plant: Power plant needs
ch7.cv.nofit: Hot spot does not fit
ch7.say.nofit: At a density of {rho} g/cm³ the pressure is only {p} Gbar, and the hot spot would have to be {rh} mm wide, taking up more than half the fuel. The isobaric hot spot does not fit; the fuel must be compressed further.
ch7.say.low: Compressed to {rho} g/cm³, with ρR = {rhoR} g/cm², the fuel burns {f}% for a yield of {Y} MJ; but at {eta}% coupling efficiency the driver must deliver {E} MJ, so the gain is only {G}.
ch7.say.mid: Gain G = <em>{G}</em>: {E} MJ of driver energy gives {Y} MJ. The fuel radius must shrink by about {CR}×, and drive uniformity must be better than {sym}%, or the hot spot will be squeezed out of shape.
ch7.say.high: Gain G = <em>{G}</em>, which is the level a power plant needs. The price is a fuel-radius shrink of about {CR}× and drive uniformity better than {sym}%, and this is still an ideal upper limit.
:::

::: prose ch8
Q_sci > 1 only means the plasma releases more than it takes in. To send electricity to the grid there are further penalties: thermal conversion, heater efficiency and plant self-consumption. {#ch8.law .law}

This chapter separates the gains. **Q_sci** (scientific gain) = fusion power ÷ heating power delivered to the plasma. **Target gain** (inertial confinement) = fusion yield ÷ laser energy delivered to the target. **Q_eng** (engineering gain) = generator output ÷ the electricity the plant uses itself. Only when Q_eng is clearly greater than 1 does the plant have any electricity to sell. {#ch8.p1}

{nPct}% of the fusion power is carried off by neutrons, which enter the blanket and become heat (lithium reactions in the blanket release a little more, denoted multiplication M ≈ {M}). The remaining {alphaPct}% of the α energy and the heating power also become heat. The heat drives a steam turbine, and about {etaTh}% of it becomes electricity (for the upper limit, see <a href="../../thermal/carnot-cycle/">The Carnot Cycle · The Ceiling on Heat-Engine Efficiency</a>). The heating system itself also uses electricity: the efficiency of radio-frequency or neutral-beam heating, “from wall plug to plasma”, is well below 100%. {#ch8.p2}
:::

::: strings
dg8.aria: Power-flow diagram of the plant: heating system, plasma, blanket, turbine generator and grid, with the boundaries of Q_sci and Q_eng
dg8.blanket: Blanket
dg8.turb: Turbine
dg8.grid: Grid
dg8.heater: Heater
dg8.nh: n + heat
dg8.h: Heat
dg8.net: Net out
dg8.re: Recirc.
dg8.qsci: Q_sci = P_fus/P_heat
dg8.qeng: Q_eng = gross/recirc.
dg8.cap: Power flow through the plant. The gold dashed box is the boundary of Q_sci, covering only the plasma; the green dashed box is the boundary of Q_eng, counting both the heating system and the generator. Diagram.
:::

::: prose ch8-2
### From plasma to grid {#ch8.model.title}

The heating power delivered into the plasma is fixed at {Ph} MW; drag Q_sci and the heating-system efficiency. Band widths are proportional to power. The thermal-to-electric efficiency {etaTh}% and blanket multiplication {M} are assumed values. {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Power-flow diagram of the plant: heating electricity, fusion, heat, generation, recirculation and net export to the grid
ch8.ctl.Q: Scientific gain Q_sci
ch8.ctl.eta: Heating-system efficiency
ch8.read.pf: Fusion power
ch8.read.th: Thermal power
ch8.read.gross: Generator output
ch8.read.re: Returned to heating system
ch8.read.net: Net to grid
ch8.read.qe: Engineering gain Q_eng
:::

::: prose ch8-3
Let’s check with actual numbers. NIF’s record target gain, from the {nifBestDate} shot, is {nifG}; but if it is computed using the electricity the laser system draws (about {nifWall} MJ per shot, see Chapter 7), then {nifBestY} MJ ÷ {nifWall} MJ ≈ {nifWallQ}. The magnetic-confinement Q_sci record is {jetQ}, set by JET in {jetQY}. ITER aims for Q_sci ≥ {iterQgoal}, that is, {iterPfGoal} MW of fusion power against {iterPh} MW of heating. With this chapter’s model assumptions (heating efficiency {etaH}%), this corresponds to only about Q_eng ≈ {iterQeng}, and ITER itself generates no electricity. {#ch8.p3}

Model note: counts only the electricity for heating. A real plant also draws power for superconducting-magnet cooling, pumps and tritium processing, which would raise the threshold further. The thermal-to-electric efficiency, blanket multiplication and heating efficiency are assumed values. {#ch8.limit .take}
:::

::: strings
ch8.cv.heat: Heating electricity
ch8.cv.plasma: Into plasma
ch8.cv.fus: Fusion
ch8.cv.th: Heat
ch8.cv.gross: Generation
ch8.cv.waste: Waste heat
ch8.cv.net: Net to grid
ch8.cv.back: Recirculated
ch8.cv.loss: Heating loss
ch8.cv.r1: Heating-system electricity {v} MW
ch8.cv.r2: All turned into heat {v} MW
ch8.cv.r3: Electricity {v} MW (rest: waste heat)
ch8.cv.r4: Net to grid {v} MW (rest: recirculated)
ch8.cv.r4neg: All recirculated, still {v} MW short
ch8.say.neg: At Q_sci = {Q}, the generator produces {gross} MW, but the heating system needs {re} MW: the net output is negative ({net} MW), with Q_eng = {qe}. With these efficiencies, Q_sci must reach at least {q1} before the plant stops losing electricity.
ch8.say.thin: Q_sci = {Q}: net to grid {net} MW, but {rePct}% of the electricity generated must go back to the heating system, so Q_eng = {qe}. To bring recirculation below {goal}%, Q_sci must reach {q5}.
ch8.say.good: Q_sci = {Q}: recirculation takes only {rePct}% of generation, net to grid is {net} MW, and Q_eng = {qe}. This starts to look like a power plant, provided other plant loads (cryogenic cooling, pumps, tritium processing) are small; the model does not include them.
:::

::: prose ch9
Even once the plasma ignites, a plant must still breed its own tritium, withstand neutron bombardment, and exhaust waste heat through a gap only millimetres wide. {#ch9.law .law}

**Tritium.** Tritium has a half-life of only {tHalf} years and hardly occurs in nature. Civilian tritium comes mainly from Canada’s CANDU heavy-water reactors: according to Ni et al.’s estimate, one CANDU-6 reactor could yield about {candu} g per year (a physics estimate, not actual production). The ITER Organization says the global stock is currently about {stock} kg; an unofficial estimate quoted by Kovari et al. (2018) puts the total D–T operating need of ITER at about {iterT} kg. A 1 GW fusion plant would burn {tYear} kg a year, so a plant must breed its own tritium: neutrons strike lithium in the blanket, ⁶Li + n → T + ⁴He (releasing {li6} MeV), and ⁷Li + n → T + ⁴He + n (absorbing {li7} MeV). Each tritium burned must be replaced with more than one, and this ratio is called the **tritium breeding ratio, TBR**. {#ch9.p1}
:::

::: strings
dg9.aria: Radial structure diagram from the plasma outward: first wall, lithium-bearing blanket, shield and magnet, with neutrons moving outward and tritium returning
dg9.n: n
dg9.t: T
dg9.blanket: Blanket (Li)
dg9.magnet: Magnet
dg9.fw: 1st wall
dg9.shield: Shield
dg9.cap: Radial structure outward from the plasma. Neutrons pass through the first wall and are absorbed by lithium in the blanket, which makes tritium and turns their kinetic energy into heat; the tritium is extracted and sent back to the plasma. The shield protects the superconducting magnet behind it. Diagram; not to scale.
:::

::: prose ch9-2
### Tritium account: starting inventory and doubling time {#ch9.m1.title}

The model covers only the plasma exhaust loop. Only a fraction of the injected tritium (burn fraction × fuelling efficiency) burns in the plasma; the rest must be pumped out, purified and re-injected. One pass through the loop takes {tp} hours to process, with a {reserve}-day reserve on top. The part of breeding beyond burning (TBR − 1) is used to build up stock, while the tritium decays with its half-life. The curve shows the tritium in hand after the plant starts up. {#ch9.m1.how .how}
:::

::: strings
ch9.m1.aria: Curve of tritium inventory against years of operation after a fusion plant starts up, with the estimate of the global civilian stock
ch9.ctl.P: Fusion power
ch9.ctl.fb: Burn fraction × fuelling efficiency
ch9.ctl.tbr: Tritium breeding ratio TBR
ch9.read.day: Burned per day
ch9.read.start: Start-up inventory needed
ch9.read.td: Inventory doubling time
ch9.read.yr: Burned per year
:::

::: prose ch9-3
This model is much more optimistic than reality. Abdou et al. (2021) ran a full dynamic simulation: with fusion power {abdouP} GW, burn fraction × fuelling efficiency = {abdouFb}%, and processing time {abdouTp} hours, start-up needs about {abdouStart} kg. This model gives only {ourStart} kg under the same conditions, because it does not count the tritium held up in the blanket, the purification plant and elsewhere. Their conclusion: for tritium self-sufficiency to be assured, the product must exceed {abdouFb}% with processing time between {abdouTpLo} and {abdouTp} hours. ITER’s expected burn fraction is only about {iterFb}%, before multiplying by the fuelling efficiency. They also note that the most detailed existing blanket designs achieve a TBR no higher than {tbrMax}; pushing TBR above this in the model is an assumption. {#ch9.p2}

**Neutrons.** D–T neutrons carry {en} MeV, have no charge, cannot be held by a magnetic field, and pass straight into the first wall and blanket. They knock atoms out of place in the metal lattice (measured in dpa, displacements per atom: the average number of times each atom is knocked out of place), transmute atoms into helium and hydrogen, and embrittle steel. The engineering measure for this is the **neutron wall load**: the neutron power per square metre hitting the first wall. The {erdaYear} plan of the US Energy Research and Development Administration (ERDA) estimated that wall materials must withstand at least about {erdaFl} MW·year/m² to build a demonstration reactor, and {erdaFl2} MW·year/m² to be realistic. A commonly quoted conversion is about {dpaPer}–{dpaPerHi} dpa per MW·year/m² in steel, depending on the steel and the neutron spectrum (order of magnitude; secondary sources). {#ch9.p3}

**Heat exhaust.** The α heating power must finally flow out of the plasma edge, guided along field lines onto the divertor target plates. Eich et al. ({eichYear}), summarising data from several machines, found that the width of this heat-flux channel, λ_q, depends almost only on the poloidal field: λ_q ≈ 0.63·B_pol^−1.19 mm, which extrapolates to only about {eichIter} mm for ITER. The target plates can withstand a sustained heat flux of about {tgt} MW/m², so most of the power must first be radiated away in the divertor. Eich et al. conclude that in high-performance ITER operation the divertor must be in a state of partial detachment. {#ch9.p4}
:::

::: prose ch9-4
### First wall and divertor: lifetime and heat flux {#ch9.m2.title}

Take ITER’s shape and a {Bw} T field, with the plasma current set by q₉₅ = {q95}. The power flowing into the scrape-off layer = α heating + external heating (taking Q = {Qw}). The heated area on the target = 2πR · λ_q · F, where F = {F} stands for flux expansion and target tilt. It is a **tuned parameter**, chosen only to give a plausible order of magnitude. At ITER size this model gives λ_q ≈ {lqIter} mm, narrower than the ITER extrapolation of about {eichIter} mm given by Eich et al.: this page uses only a single-parameter regression, and the poloidal field is roughly averaged over the cross-section. Such extrapolations are good only for order of magnitude. {#ch9.m2.how .how}
:::

::: strings
ch9.m2.aria: Scale bars for neutron wall load and divertor target heat flux, marking the limits
ch9.ctl.P2: Fusion power
ch9.ctl.R: Major radius R
ch9.ctl.frad: Fraction radiated away
ch9.read.load: Neutron wall load
ch9.read.yrs: First-wall lifetime (full-power years)
ch9.read.lq: Heat-flux channel width λ_q
ch9.read.qt: Target heat flux
ch9.read.need: Must radiate at least
:::

::: prose ch9-5
These three hurdles share one feature: no device today can test them all together under plant conditions. Present experimental reactors burn for seconds to minutes at a time, the total neutron dose is far too small to test materials, and no device has yet demonstrated a closed tritium cycle. {#ch9.p5}

Model note: the tritium model is a single-loop, steady-state simplification. Wall life is estimated only from the average neutron fluence, without peak or local values. The divertor F is a tuned parameter. {#ch9.limit .take}
:::

::: strings
ch9.cv.x: Years of operation
ch9.cv.y: Tritium in hand (kg)
ch9.cv.stock: Global civilian stock, about {stock} kg
ch9.cv.start: Start-up inventory
ch9.say.never: At TBR = {tbr}, the extra tritium bred cannot keep up with decay (losing {decay}% a year), so the inventory keeps shrinking and never builds up enough tritium to start the next plant.
ch9.say.slow: Start-up requires {start} kg; at TBR = {tbr}, the inventory takes {td} years to double, so the next plant must wait this long to have tritium for its own start-up.
ch9.say.fast: Start-up requires {start} kg, and the inventory doubles in about {months} months. This is the optimistic result of the single-loop model: it does not count the tritium held up in the blanket and the purification plant (see the text below the figure).
ch9.say.ok: Start-up requires {start} kg, and the inventory doubles every {td} years. The burn fraction × fuelling efficiency is the key: the lower it is, the more tritium is circulating in the loop.
ch9.cv.load: Neutron wall load (MW/m²)
ch9.cv.qt: Target heat flux (MW/m²)
ch9.cv.limit: Limit
ch9.cv.years: First-wall lifetime (full-power years)
ch9.say.wallok: Wall load {load} MW/m²: at {fl} MW·year/m², the first wall must be replaced after about {yrs} full-power years (only {yrsLow} years at {flLow}). With {frad}% radiated away, the target heat flux is {qt} MW/m², within the limit.
ch9.say.wallhot: Wall load {load} MW/m², which at {fl} MW·year/m² means the first wall must be replaced after about {yrs} full-power years. But the target heat flux of {qt} MW/m² exceeds the limit of about {tgt} MW/m²: at least {need}% of the power must be radiated away.
ch9.say.wallnone: Wall load {load} MW/m², and the first wall must be replaced after about {yrs} full-power years. To bring the target heat flux of {qt} MW/m² below about {tgt} MW/m² would require radiating almost all the power: in this model, the machine’s power is too large for its size.
:::

::: prose ch10
As of {asOf}: inertial confinement has reached a target gain above 1. The magnetic-confinement triple-product record still stands from {recY}, and the next step awaits new-generation machines. {#ch10.law .law}

This chapter separates three kinds of material: physics that is <span class="tag h">Established</span> (the nine preceding chapters), experimental results that are <span class="tag d">Demonstrated</span> (with who and when), and plans and targets that are <span class="tag m">Claims</span> (with who made them). {#ch10.p1}
:::

::: prose ch10-2
### Triple-product record, {firstY} to now {#ch10.m1.title}

Wurzel and Hsu (2025) compile the triple product (central ion density × central ion temperature × energy confinement time) of experiments over the years onto a single basis. Solid points are the peak values achieved; hollow points are design projections. The NIF point is for the shot of August 2021, the last NIF entry in their table; it is converted using the inertial-confinement definition, so it cannot be compared directly with magnetic confinement. The two horizontal lines are the Q = 1 and ignition thresholds from the Chapter 4 flat-profile model. Experimental points use central values, so the comparison holds only to order of magnitude. On a different basis, the attribution of the highest value differs: the Max Planck Institute for Plasma Physics (IPP) credits JT-60U and JET. {#ch10.m1.how .how}
:::

::: strings
ch10.m1.aria: Scatter plot of the triple product from historical fusion experiments against year, with the Q = 1 and ignition threshold lines
ch10.cv.tok: Tokamak
ch10.cv.stel: Stellarator
ch10.cv.icf: Inertial confinement
ch10.cv.proj: Design projection
ch10.ctl.proj: Show design projections
ch10.ctl.nif: Show NIF
ch10.read.rec: Magnetic-confinement record (keV·s/m³)
ch10.read.gap: Short of the ignition threshold by
ch10.read.nifG: NIF highest target gain
ch10.read.jet: JET record single-shot fusion energy
:::

::: prose ch10-3
### Demonstrated · Inertial confinement {#ch10.h.icf .sub3}

{.facts}
- <span class="tag d">Demonstrated</span>On {nif1Date}, LLNL’s NIF turned {nif1L} MJ of laser light into {nif1Y} MJ of fusion energy, the first time target gain exceeded 1. {#ch10.icf1}
- <span class="tag d">Demonstrated</span>On {nifBestDate}, NIF: {nifBestL} MJ of laser, {nifBestY} MJ of yield, target gain {nifG}, the current record. As of {asOf}, LLNL has published {nifN} experiments with yield above laser energy; the most recent was on {nifLastDate}, with a yield of {nifLastY} MJ and a gain of about {nifLastG}. {#ch10.icf2}
:::

::: prose ch10-4
### NIF’s ignition-class experiments {#ch10.m2.title}

For each shot, the laser energy (grey) and the fusion yield (gold). When the yield exceeds the laser energy, the target gain is greater than 1. Data are from the public releases of the Lawrence Livermore National Laboratory (LLNL); the two shots for which no laser energy was published show yield only. {#ch10.m2.how .how}
:::

::: strings
ch10.m2.aria: Bar chart of laser energy and fusion yield for each NIF ignition-class experiment
ch10.cv2.laser: Laser energy
ch10.cv2.yield: Fusion yield
:::

::: prose ch10-5
### Demonstrated · Magnetic confinement {#ch10.h.mcf .sub3}

{.facts}
- <span class="tag d">Demonstrated</span>In the final round of D–T experiments at JET (UK), in {jetDate}, about {jetFuel} mg of fuel released {jetMJ} MJ of fusion energy in {jetSec} seconds, beating its own previous record of {jetPrev} MJ set in {jetPrevY}. JET’s scientific operations ended in {jetOff}. {#ch10.mcf1}
- <span class="tag d">Demonstrated</span>Long pulses: France’s WEST sustained its plasma for {westS} seconds on {westDate}; China’s EAST achieved {eastS} seconds of high-confinement-mode operation in {eastDate}; Germany’s stellarator W7-X held a record triple product for long pulses for {w7xS} seconds (IPP announced this in {w7xDate}, and later added that unpublished JET data show it also reached a similar level for as long as {w7xJetS} seconds). The temperatures and densities of these discharges are far below ignition conditions: the comparison is of steadiness, not strength. {#ch10.mcf2}

### Claims · plans and targets {#ch10.h.claim .sub3}

{.facts}
- <span class="tag m">Institutional plan</span>ITER (the “2024 baseline” announced in {iterBase}): first science operations in {iterSro}, with D–T operation delayed from its original {iterPrevDT} to {iterDT}, and a target of Q ≥ {iterQgoal} ({iterPfGoal} MW against {iterPh} MW). Reports put the extra cost of the new baseline at about €{iterExtra}. At the {iterCouncil} Council meeting the project was still working to this baseline. {#ch10.cl1}
- <span class="tag m">Company statement</span>CFS (US) said in {sparcPctDate} that SPARC was nearly {sparcPct}% complete, and it expects Q > 1 in {sparcQ1Y}. It then plans to build the ARC plant in Virginia, with a net electric output of {arcMW} MW and grid connection targeted for the early {arcDecade}s. As of {asOf}, this essay has found no report that SPARC has produced plasma; all these dates are the company’s own plans. {#ch10.cl2}
- <span class="tag m">Company statement</span>In {helionDate}, Helion (US) announced that the plasma in its Polaris device reached {helionT} °C and that it had measured D–T fusion; the reports mention no independent verification. It has signed a power-purchase agreement with Microsoft, and says that its {orionMW} MW plant Orion, being built in Washington State, will supply power from {helionY}. {#ch10.cl3}
- <span class="tag m">Planned target</span>China’s BEST device (Hefei) is planned for completion in {bestY}. A January 2026 Xinhua report says the target is to demonstrate net fusion power gain around {bestGainY}. {#ch10.cl4}
- <span class="tag m">Industry data</span>The Fusion Industry Association (FIA) report for {fiaY} says that fusion companies raised about ${fiaRaised} in the past year, and about ${fiaTotal} over six years, surveying {fiaN} companies. How much money is raised says nothing about technical progress. {#ch10.cl5}

### Open questions {#ch10.h.open .sub3}

- No magnetically confined plasma has ever ignited. When α heating dominates, will the plasma destabilise itself? ITER, SPARC and BEST are meant to answer this. {#ch10.o1}
- Disruptions: when a high-current tokamak suddenly loses confinement, the large stored energy hits the wall in a very short time, and this must be predicted in advance and mitigated. {#ch10.o2}
- Structural materials able to withstand neutron fluences on the order of {erdaFl2} MW·year/m² have not yet been tested under the fusion neutron spectrum. {#ch10.o3}
- Tritium self-sufficiency: no device has yet demonstrated a closed fuel cycle with TBR > 1. {#ch10.o4}
- Inertial-confinement power plants: target-firing rate, target cost and driver efficiency all need major improvement. {#ch10.o5}
- Economics: even if technically feasible, whether a fusion plant can compete on cost with other low-carbon power sources has no reliable data yet. {#ch10.o6}

Taking the next step requires these to hold together: a magnetic-confinement device burning stably above Q > 1 (Chapters 4 and 6), its first wall and divertor surviving (Chapter 9), and the fuel cycle closing on itself. Each of these is being worked on by someone today; none has been achieved. {#ch10.p2}
:::

::: strings
ch10.cv.x: Year
ch10.cv.y: n·T·τ_E (keV·s/m³)
ch10.cv.q1: Q = 1
ch10.cv.ign: Ignition
ch10.say.base: The magnetic-confinement record is {rec} keV·s/m³, set by {recId} in {recY}, a factor of about {gap} below the ignition threshold. In the {since} years since, the peak has not been beaten: the largest machines of this period have mainly been doing long pulses, metal walls and D–T operation, while ITER, designed to cross the threshold, is not yet built.
ch10.say.proj: The hollow points are design projections for SPARC and ITER, which are <span class="tag m">Claims</span> made by their teams, not measurements.
ch10.say.nif: The NIF point is above the threshold, but it is converted using the inertial-confinement definition and cannot be compared directly with the magnetic-confinement points.
ch10.cv2.y: Energy (MJ)
:::

::: prose ch11
“Thirty years” is not a physical constant but a conditional date in a plan: it assumes a given level of funding. When the money did not arrive, the date kept moving back; but the physics also turned out harder than estimated back then. Both explanations have some basis. {#ch11.law .law}

In {erdaYear}, the US Energy Research and Development Administration (ERDA) delivered to Congress a magnetic-confinement fusion plan (ERDA-76/110). Rather than giving a single date, it offered five “Logics”. Each is a funding curve tied to the start year of a demonstration power plant (DEMO): Logic II puts the DEMO in {d2}, Logic III in {d3}, Logic IV in {d4}, and Logic V in {d5}. Logic I, which keeps the funding at its then level, says in the plan that a practical fusion power plant “may never be built”. At a moderate funding level, counting from {erdaYear} to {d2} gives roughly thirty years. {#ch11.p1}
:::

::: prose ch11-2
### The five 1976 plans against actual appropriations {#ch11.model.title}

The bars are actual annual US appropriations for magnetic-confinement fusion (compiled by the Congressional Research Service, in constant FY2000 dollars). The lines are ERDA’s annual funding schedules for each Logic, converted from FY1978 dollars to FY2000 dollars (multiplied by {defl}). Logic II is read from the plan’s chart at one point every five years, with the points between joined by straight lines; the Logic I level (about {l1fy78} a year in FY1978 dollars) is also read from a chart. Logic IV is available only as a total and is not drawn on the chart. {#ch11.model.how .how}
:::

::: strings
ch11.model.aria: Chart comparing actual annual US magnetic-confinement fusion appropriations with the annual funding in the 1976 ERDA plans
ch11.cv.actual: Actual appropriations
logic.I: Logic I
logic.II: Logic II
logic.III: Logic III
logic.V: Logic V
ch11.seg: Plan to compare
ch11.read.demo: Plan’s DEMO operating year
ch11.read.plan: Plan cumulative (from {fy0})
ch11.read.act: Actual cumulative (same period)
ch11.read.ratio: Actual ÷ plan
:::

::: prose ch11-3
**One explanation: money.** On this chart, actual US appropriations ran above the Logic I line (“may never be built”) for the first ten years and have stayed below it since fiscal year {below}. Added up from {fy0} to {lastY}, they come to about the Logic I total ({l1Pct}% of it) and to {l2Pct}% of Logic II. The plan made it clear that the DEMO dates were set by the funding curve. Seen this way, “always thirty years” is not physicists misjudging; the premise of the plan was never met. The Congressional Research Service’s report also records this: the {actYear} Magnetic Fusion Energy Engineering Act called for a demonstration facility to be built by {actDemo}, but later appropriations did not provide the matching funds. {#ch11.p2}

**The other explanation: the physics turned out harder than expected.** The 1976 plan assumed that plasma β could exceed {erdaBeta}% and that confinement would be better than the scaling of the day. But as Chapter 5 notes, the β a tokamak can run stably at is only a few percent, and Chapter 6’s scaling law shows confinement worsening with heating power; the high-confinement mode was not discovered until {hmodeY}. The triple-product record ({recY}, {rec}) is still a factor of about {gap} below ignition, and no amount of money removes the need for a larger machine first. A long article in Physics World in {pwY} argued that both factors were at work: instability and funding both slowed progress. ITER’s experience also shows that money is not the whole problem: it has long-term commitments from many nations, yet its schedule keeps slipping. {#ch11.p3}

These two explanations are not contradictory. The dates in the plan presupposed physical progress, and funding determined how quickly those premises could be tested. This essay does not rule for either side. {#ch11.p4}

### Some numbers for reading fusion news {#ch11.h.fom .sub3}

- **Triple product n·T·τ_E**: the lowest ignition threshold is about {ignTriple} keV·s/m³ (Chapter 4); the magnetic-confinement record is {rec} ({recId}, {recY}). {#ch11.c1}
- **Q: first ask which one**: Q_sci, target gain or Q_eng. A power plant needs Q_eng clearly greater than 1. By the Chapter 8 model, to bring recirculated power below {recircGoal}%, Q_sci needs to be around {q5}. {#ch11.c2}
- **Duration**: a power plant must run continuously. The current long-pulse record is {westS} seconds, but far from ignition conditions; high triple products have been held for only tens of seconds. {#ch11.c3}
- **Tritium breeding ratio TBR**: must exceed 1 with a margin; no closed-loop demonstration yet. {#ch11.c4}
- **Neutron wall load and fluence** (MW/m² and MW·year/m²): materials must withstand fluences on the order of {erdaFl2} MW·year/m². {#ch11.c5}
- **Divertor heat flux**: a target limit of about {tgt} MW/m², with heat-flux channels only millimetres wide. {#ch11.c6}

Fusion is hard because three things pile up: heating a gas to over a hundred million degrees, holding it together long enough, and making the device survive neutrons and heat flux while producing its own fuel. The first has been done. On the second, inertial confinement has crossed the threshold, while magnetic confinement is still short by a factor of a few. The third has barely begun to be tested under real conditions. The phrase “still thirty years away” squeezes the progress on these three things and a funding curve into *a single number*. {#ch11.sum .sum tag=div}

Related pages: <a href="../relativity/">Special Relativity · The Lines of “Now” Tilt</a>; <a href="../quantum-tunneling/">Quantum Tunnelling · What Passes Through the Wall Is a Probability</a>; <a href="../../thermal/kinetic-theory/">The Microscopic Picture of Gas Pressure · A Ledger of Wall Hits</a>; <a href="../../electromagnetism/magnetic-force/">Magnetic Force · The Force Is Always Sideways to the Velocity</a>; <a href="../../electromagnetism/electric-fields/">Electric Fields · Drawing an Invisible Force</a>; <a href="../../thermal/carnot-cycle/">The Carnot Cycle · The Ceiling on Heat-Engine Efficiency</a>; <a href="../../../chemistry/reactions/activation-energy/">Activation Energy · The Hill a Reaction Has to Climb</a>; <a href="../../../chemistry/matter/atomic-structure/">Atomic Structure · The Proton Count Decides What It Is</a> {#ch11.links style="margin-top:2em"}
:::

::: strings
ch11.cv.x: Fiscal year
ch11.cv.y: $ billion (FY2000 dollars)
ch11.cv.div:= 1000
ch11.cv.demo: DEMO
ch11.say.I: Logic I means “keep the current funding level”: about {l1} a year (in FY2000 dollars). The plan says that at this pace a practical fusion power plant may never be built. Actual appropriations fell below this line from fiscal year {below}, and up to {lastY} they never climbed back above it.
ch11.say.plan: The {name} plan has the DEMO operating in {d}. From {fy0} to {toY}, its cumulative funding is {plan}; actual appropriations came to {act}, or {pct}% of the plan.
:::

::: prose footer
Main sources: AME2020 atomic mass evaluation; Bosch &amp; Hale, Nucl. Fusion 32 (1992) 611; ITER Physics Basis, Nucl. Fusion 39 (1999); Eich et al., Nucl. Fusion 53 (2013) 093031; Abdou et al., Nucl. Fusion 61 (2021) 013001; Creely et al., J. Plasma Phys. 86 (2020) 865860502; Kovari et al., Nucl. Fusion 58 (2018); Wurzel &amp; Hsu, Phys. Plasmas 32 (2025) 112106; public releases from LLNL, the ITER Organization, UKAEA, CEA, IPP, CFS and Helion; ERDA-76/110 (1976); Congressional Research Service RL30417. Frontier data is as of {asOf}.<br><a href="../../../">Back to home</a> {#footer .wrap tag=div}
:::

::: strings
fmt.big:= [[1000000000,"{v} billion"],[1000000,"{v} million"]]
fmt.date: {d} {m} {y}
fmt.month: {m} {y}
fmt.months:= ["January","February","March","April","May","June","July","August","September","October","November","December"]
fmt.usd:= [[1000000000,"${v} billion"],[1000000,"${v} million"]]
u.mev: {v} MeV
u.kev: {v} keV
u.jkg: {v} J/kg
u.tonne: {v} tonnes
u.pct: {v}%
u.kelvin: {v} K
u.times: {v}×
u.sv: {v} cm³/s
u.ntt: {v}
u.inf: ∞
u.ignited: ignited
u.never: unreachable
u.mm: {v} mm
u.cm: {v} cm
u.m: {v} m
u.us: {v} μs
u.ms: {v} ms
u.ms1: {v} m/s
u.ma: {v} MA
u.n20: {v} ×10²⁰/m³
u.s: {v} s
u.mw: {v} MW
u.mj: {v} MJ
u.arealDensity: {v} g/cm²
u.kg: {v} kg
u.tesla: {v} T
u.density: {v} g/cm³
u.mg: {v} mg
u.gw: {v} GW
u.num: {v}
u.yr: {v} years
u.neverDouble: never doubles
u.months: {v} months
u.mwm2: {v} MW/m²
u.noDemo: none
sp.D: deuteron
sp.e: electron
sp.alpha: α particle
kind.wall: drifts onto the wall
kind.passing: passing particle
kind.trapped: trapped particle (banana orbit)
kind.lost: lost to the wall
:::
