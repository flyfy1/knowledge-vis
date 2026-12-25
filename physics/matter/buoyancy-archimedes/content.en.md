---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Buoyancy steps"
pageTitle: "Buoyancy and Archimedes’ Principle"
tagline: "Hang a block of aluminium from a spring scale and lower it into water: the reading drops. The missing force is buoyancy, and it equals the weight of the water pushed aside. That one fact explains floating and sinking, steel ships and the hydrometer."
foot: "Buoyancy and Archimedes’ Principle · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Buoyancy and Archimedes’ Principle: Formula and Examples"
category: "Physics & Circuits"
stage: "Junior High"
langLabel: "Language"
c0scene: "A spring scale lowers the block into water"
c0plot: "Force (N) vs depth of the bottom face (cm)"
c1scene: "The liquid pushing on each face of the block"
c1plot: "Force (N) vs depth of the bottom face (cm)"
c2scene: "Overflow can: the water pushed out runs into a beaker"
c2plot: "Buoyant force (N) vs volume under water (cm³)"
matAl: "aluminium"
matIron: "iron"
matCopper: "copper"
matStone: "stone"
liqOil: "vegetable oil 0.92"
liqWater: "fresh water 1.00"
liqBrine: "strong brine 1.10"
c3scene: "Where it ends up after you let go"
c3bars: "Three forces (N)"
barW: "W"
barFb: "Fb"
barN: "N"
c3plot: "Fraction under the surface vs object density (g/cm³)"
c4scene: "The boat from the side: draught and sides"
c4plot: "Draught (cm) vs cargo mass (g)"
c5scene: "The hydrometer floating in the liquid"
c5scale: "Left: cm up the stem; right: g/cm³"
:::

## What is buoyancy, and why do things feel lighter in water? {#step0 h2=h0t pre=1}

::: strings
nav0: "Buoyancy"
:::

::: html step0-1
k0: "Buoyancy"
:::

**Buoyancy** is the upward push of a liquid or gas on anything in it. It equals the weight of the fluid pushed aside (Archimedes’ principle): **F<sub>b</sub> = ρ<sub>fluid</sub> g V<sub>displaced</sub>** (<a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/14-4-archimedes-principle-and-buoyancy" rel="noopener">OpenStax</a>). Here ρ<sub>fluid</sub> is the density of the fluid, g ≈ 9.8 N/kg, and V<sub>displaced</sub> is the volume of the part below the surface. The object has not become lighter; its weight is unchanged, but the water carries part of it. {#x0p1 .explain}

**Worked example:** a 200 cm³ aluminium block weighs 5.29 N and is completely under water. 200 cm³ = 0.0002 m³ and water has a density of 1000 kg/m³, so the buoyant force = 1000 × 9.8 × 0.0002 = **1.96 N**, so a spring scale reads 5.29 − 1.96 = **3.33 N**. {#x0p2 .explain}

Lower it into water and watch the scale {#x0h3 .sub tag=h3 i18n=text}

The block is 5 cm × 5 cm × 8 cm, a volume of 200 cm³, with a mass of 540 g, so its **weight** — the pull of gravity on it — is W = mg = 0.54 kg × 9.8 N/kg ≈ 5.29 N (this page uses g = 9.8 N/kg). The **scale reading** is the force with which the spring holds the block up. When the block hangs still, the upward forces together must equal its weight. If the reading drops in water, the water must be pushing up as well; that upward push is the **buoyant force**, F<sub>b</sub> = W − reading. The slider sets how far the bottom of the block is below the surface. {#s0e .explain}

::: html step0-2
s0t: "Why does the spring scale read less once the block is in the water?"
s0lgW: "weight W (constant)"
s0lgRead: "scale reading"
s0lgFb: "buoyant force = W − reading"
z0Slider: "Depth of the block’s bottom below the surface (cm)"
sweep0: "Lower it slowly"
clearTrail: "Clear trail"
:::

What to watch: press “Lower it slowly” and see the three lines being drawn. The white line (weight) stays flat; the cyan line (reading) falls until the block is just fully under (8 cm) and then levels off; the orange line (buoyant force) rises as a mirror image and levels off too. So the buoyant force grows with the part that is under water, and once the block is fully submerged it no longer depends on depth. Where it comes from is shown under <a href="#step2">the push on top and bottom</a>. {#s0hint .hint}

::: strings
s0readout: "Bottom {z} cm under water, {hs} cm of the 8 cm block submerged: the scale reads {read} N, {Fb} N less than the {W} N in air — that difference is the buoyant force. {state}"
s0part: "The block is not fully under yet; lower it further and the reading keeps falling."
s0full: "The block is fully under water: lowering it further no longer changes the reading."
:::

## Archimedes’ principle: does buoyancy equal the displaced water? {#step1 h2=h1t pre=1}

::: strings
nav1: "Archimedes"
:::

::: html step1-1
k1: "Archimedes"
:::

Catch the water that spills over and weigh it: the buoyant force always matches, however heavy the object is and whatever it is made of. {#x1p1 .explain}

Fill an **overflow can** until the water is level with its spout, then lower an object until it is fully under. Water that the object pushes out of its way runs out of the spout into a small beaker; that is the **displaced water**. Weigh two things: the drop in the scale reading between air and water (the buoyant force), and the weight of the water in the beaker. Pick a material and drag the volume; every setting adds a point to the lower plot. {#s2e .explain}

::: html step1-2
s2t: "How big is the buoyant force — and does it depend on how heavy the object is?"
p2Slider: "Part under water"
V2Slider: "Volume of the object (cm³)"
clearRecords: "Clear records"
:::

What to watch: start with aluminium and drag the volume from 50 to 400 — the dots fall on a straight line through the origin. Repeat with iron, copper and stone. An iron block weighs nearly three times as much as an aluminium block of the same size, yet its dots land on the same line: the buoyant force cares only about how much water is pushed aside, not about how heavy the object is or what it is made of. Then set “Part under water” to 50%: half the water is pushed out, the force is halved, and the dot is still on the line. That is **Archimedes’ principle**: an object in a liquid feels an upward force equal to the weight of the liquid it displaces, F<sub>b</sub> = ρ<sub>liquid</sub> g V<sub>displaced</sub>. This force is how a ship of tens of thousands of tonnes can be raised without a crane; see [[how-canal-locks-work#ch1|How Do Canal Locks Work?, chapter 1]]. {#s2hint .hint}

::: strings
s2lgLine: "weight of the displaced water"
s2lgPts: "each dot: one measured buoyant force (colour = material)"
s2part: "{mat}, {V} cm³, only {p}% under water: it pushes out {Vs} cm³ of water. The scale drops from {W} N to {read} N, so the buoyant force is {Fb} N; {sm} g of water ran into the beaker, weighing {sw} N. The two match."
s2readout: "{mat}, {V} cm³: {W} N in air, {read} N under water, so the buoyant force is {Fb} N; {sm} g of water ran into the beaker, weighing {sw} N. The two match."
:::

## What causes buoyancy, and does it depend on depth? {#step2 h2=h2t pre=1}

::: strings
nav2: "Cause and depth"
:::

::: html step2-1
k2: "Cause and depth"
:::

It comes from the difference in pressure between bottom and top: the bottom is deeper, where the water presses harder. **Once the object is fully under, buoyancy no longer changes with depth**; the figure shows why. {#x2p1 .explain}

Water pushes on every surface it touches, straight into that surface, and the deeper you go the larger the **pressure** (force on each square metre): p = ρgh, where ρ is the density of the liquid (1000 kg/m³ for water) and h is the depth below the surface ([[pressure#step2|Pressure: deeper water presses harder]]). The left and right sides of the block see the same pressure at each depth, so their forces are equal and opposite and cancel (grey). The top face is pushed down and the bottom face is pushed up, and the bottom is deeper, so the upward push is larger. The difference is the buoyant force. Pressures here count only the water’s share: air pressure acts on the water surface and on the scale alike and cancels out. {#s1e .explain}

::: html step2-2
s1t: "How does the water push the block up — and why doesn’t going deeper change it once it is under?"
s1lgTop: "liquid pushing down on the top face"
s1lgBot: "liquid pushing up on the bottom face"
s1lgNet: "difference = buoyant force"
s1lgSide: "side forces (cancel left–right)"
z1Slider: "Depth of the bottom face below the surface (cm)"
:::

What to watch: drag the slider from 0 to 20 cm. While the block sticks out of the water its top face feels no water pressure (the pink line stays on 0) and only the cyan line rises. Once it is fully under (8 cm) both lines rise, and at the same rate, so their difference (orange) stops changing: deeper down, the two faces each gain the same extra push. The buoyant force stays put not because the water “can’t lift any more”, but because the pushes on both faces grow together. Then switch to brine or oil: the orange line still levels off, only higher or lower. The denser the liquid, the bigger the push. {#s1hint .hint i18n=text}

::: strings
s1readout: "In {liq}, bottom {z} cm deep: the bottom face is pushed up with {Fbot} N, the top face pushed down with {Ftop} N, a difference of {net} N. The spring scale measured the same buoyant force, {Fb} N."
:::

## What decides whether an object floats or sinks? {#step3 h2=h3t pre=1}

::: strings
nav3: "Float or sink"
:::

::: html step3-1
k3: "Float or sink"
:::

Compare the densities. Less than the liquid: it floats. Equal: it hovers. Greater: it sinks. While it floats, buoyancy equals weight, and the fraction under the surface is ρ<sub>object</sub> ÷ ρ<sub>liquid</sub>. {#x3p1 .explain}

::: html step3-2
x3t2r0a: "Object and liquid"
x3t2r0b: "Object (g/cm³)"
x3t2r0c: "Liquid (g/cm³)"
x3t2r0d: "Result"
x3t2r1a: "Cork in water"
x3t2r1d: "floats, 24% under"
x3t2r2a: "Oak in water"
x3t2r2d: "floats, 71% under"
x3t2r3a: "Ice in fresh water"
x3t2r3d: "floats, 92% under"
x3t2r4a: "Iceberg in sea water"
x3t2r4d: "floats, 89% under"
x3t2r5a: "Iron in mercury"
x3t2r5d: "floats, 58% under"
x3t2r6a: "Iron in water"
x3t2r6d: "sinks"
:::

The densities are from <a class="xlink" href="https://openstax.org/books/university-physics-volume-1/pages/14-1-fluids-density-and-pressure" rel="noopener">OpenStax</a>; for more materials see [[density#step7|the density table]]. {#x3p3 .explain}

Every object here is 200 cm³; you change only its **density** (mass per cubic centimetre, g/cm³) and the liquid. The weight is W = ρ<sub>object</sub>gV and the largest possible buoyant force, when fully under, is ρ<sub>liquid</sub>gV. V and g are the same in both, so all that matters is which density is bigger. ρ<sub>object</sub> &lt; ρ<sub>liquid</sub>: fully under, buoyancy beats weight, so the object rises until only part of it is under — just enough to displace its own weight of liquid. That is **floating**, and the fraction under is ρ<sub>object</sub> / ρ<sub>liquid</sub>. ρ<sub>object</sub> = ρ<sub>liquid</sub>: it can rest anywhere — **neutral buoyancy**. ρ<sub>object</sub> &gt; ρ<sub>liquid</sub>: it sinks, and the bottom of the tank supplies the missing **support force**. {#s3e .explain}

::: html step3-3
s3t: "Let go of it: does it float, sink, or hang in the middle?"
s3lgW: "weight W"
s3lgFb: "buoyant force"
s3lgN: "support from the bottom"
s3lgTrail: "densities you tried (colour = liquid)"
r3Slider: "Density of the object ρobj (g/cm³)"
:::

What to watch: in fresh water drag the density slowly from 0.2 to 3 and follow the dots in the lower plot. They climb a slope (fraction under = ρobj / ρliquid), hit 100 % at 1.00, and stay at 100 % from then on, just as the green support bar appears. Switch to brine and to oil: the slope gets shallower or steeper and the bend moves to 1.10 or 0.92. An object of density 1.05 sinks in fresh water but floats in strong brine — which is why an egg floats in salty water. {#s3hint .hint i18n=text}

::: strings
s3float: "In {liq}: ρobj = {ro} is less than ρliquid = {rl}, so it floats with {pct}% of it under the surface (= {ro} ÷ {rl}); the buoyant force {Fb} N exactly equals the weight {W} N. Held fully under, it would be pushed up with {fm} N, more than its weight, so it rises when you let go."
s3hover: "In {liq}: ρobj = ρliquid = {rl}, neutrally buoyant. Fully under, the buoyant force {Fb} N equals the weight {W} N, so it balances wherever it is."
s3sink: "In {liq}: ρobj = {ro} is more than ρliquid = {rl}, so it sinks. Even fully under, buoyancy reaches only {Fb} N, {N} N short of the weight {W} N; the bottom of the tank supplies the rest."
:::

## Why do steel ships float when steel sinks? {#step4 h2=h4t pre=1}

::: strings
nav4: "Steel ships"
:::

::: html step4-1
k4: "Steel ships"
:::

Because a ship is hollow and pushes aside far more water than a solid lump would. It settles until the water it displaces weighs as much as the whole ship. Put another way, the average density of the ship with its air is less than water’s. {#x4p1 .explain}

A 600 g steel sheet crushed into a solid lump has a volume of only about 76 cm³; fully under, it displaces only about 76 g of water, so the buoyant force is far less than its weight and it sinks. Fold it into an open box 20 cm × 10 cm with sides H high, and the volume the boat can push under water becomes 200 cm² × H — room to displace a lot of water. A floating boat displaces exactly its own weight (plus cargo) of water, so its depth in the water, the **draught**, is total mass ÷ (density of water × base area). The boat’s **average density** is its total mass ÷ the whole volume its hull encloses; it floats only while that is less than water’s. Load too much and the draught exceeds the side height: water pours over the side. For how a real steel ship floats, see [[why-ships-float#ch1|Why Do Ships Float?, chapter 1]]; for why she does not tip over, see [[why-ships-float#ch3|Why Do Ships Float?, chapter 3]]. {#s4e .explain}

::: html step4-2
s4t: "A steel boat"
s4lgLine: "draught as cargo is added (up to the side height)"
s4lgTrail: "cargo you tried"
s4lgSink: "past the side height: swamped"
H4Slider: "Side height H (cm)"
m4Slider: "Cargo (g)"
:::

What to watch: keep the sides at 5 cm and drag the cargo up from 0. The boat sits deeper and the dots climb a straight line; once they touch the dashed rim line (400 g of cargo) any more and the boat goes down. Raise the sides to 8 cm: the line is the same, the rim is higher, and it can carry up to 1000 g. With 3 cm sides the empty boat already floats right at its rim. {#s4hint .hint i18n=text}

::: strings
s4rim: "H = {H} cm, cargo {c} g: total {m} g, draught {d} cm, so the water is exactly at the rim; average density {avg} g/cm³, equal to water. Any more cargo and it sinks."
s4float: "H = {H} cm, cargo {c} g: total {m} g, draught {d} cm, {fb} cm below the rim; average density {avg} g/cm³, less than water, so it floats. It can take {left} g more. The same 600 g of steel as a lump: about {lv} cm³, buoyant force {lf} N against a weight of {lw} N — it sinks."
s4sink: "H = {H} cm, cargo {c} g: total {m} g would need a draught of {d} cm, more than the {H} cm sides, so water pours in and the boat sinks. Average density {avg} g/cm³, more than water. With these sides it can carry at most {max} g."
s4never: "H = {H} cm: with these sides even the empty boat sinks. It alone needs a draught of 3.0 cm."
s4none: "H = {H} cm: the empty boat already sits {d} cm deep, so the sides are too low to carry anything."
:::

## How does a hydrometer measure the density of a liquid? {#step6 h2=h6t pre=1}

::: strings
nav6: "Hydrometer"
:::

::: html step6-1
k6: "Hydrometer"
:::

It always displaces its own weight of liquid, so the denser the liquid, the higher it floats, and the mark at the surface gives the density. {#x6p1 .explain}

A **hydrometer** is a weighted glass bulb with a thin stem: mass 18 g, bulb volume 14 cm³, stem cross-section 0.5 cm². It floats in any liquid that is dense enough, and when it floats it displaces exactly 18 g of liquid, so the volume under the surface is 18 g ÷ ρ<sub>liquid</sub>. The denser the liquid, the less it needs to displace and the higher it rides; where the surface meets the stem can be marked as a density reading. {#s5e .explain}

::: html step6-2
s5t: "The hydrometer"
r5Slider: "Density of the liquid ρliquid (g/cm³)"
:::

What to watch: drag the density from 0.80 to 1.20 and see the hydrometer rise. Look at the scale strip on the right: the larger readings are more crowded, and the large numbers sit low on the stem, the small ones high. The reason is that the displaced volume 18 ÷ ρ is inversely proportional to the density, not a straight-line function: each extra 0.1 of density lifts the tube a lot in a less dense liquid and only a little in a denser one. {#s5hint .hint i18n=text}

::: strings
s5readout: "ρliquid = {r} g/cm³: it displaces {Vs} cm³ (= 18 ÷ {r}), so the surface sits {h} cm up the stem above the bulb. The marks 0.8 and 0.9 are {g1} cm apart; 1.1 and 1.2 only {g2} cm."
:::

## Common questions about buoyancy {#step7 h2=h7t pre=1}

::: strings
nav7: "Q&A"
:::

::: html step7-1
k7: "Questions"
:::

Does a heavier object get more buoyancy? {#x7h1 .sub tag=h3 i18n=text}

Not by itself. An iron and an aluminium block of the same size get the same push when both are under water. Only for objects that float or hover does buoyancy equal weight, which is why a heavier ship sits deeper. {#x7p2 .explain}

Is there buoyancy on an object lying on the bottom? {#x7h3 .sub tag=h3 i18n=text}

Yes, as long as water can get underneath, and it is still ρ<sub>fluid</sub>gV. The object stays down because its weight is larger. If its base is sealed to the bed so that no water gets under it, as with a bridge pier, the upward push is missing. {#x7p4 .explain}

Does air have buoyancy too? {#x7h5 .sub tag=h3 i18n=text}

Yes. A cubic metre of air has a mass of about 1.2 kg, so a balloon of 1 m³ gets a push of about 12 N. If the balloon and its gas weigh less than that, it rises, as hot-air and helium balloons do. {#x7p6 .explain}

If floating ice melts, does the water level rise? {#x7h7 .sub tag=h3 i18n=text}

In fresh water, no: the ice displaces its own weight of water, and once melted it exactly fills that space. Melting sea ice changes sea level very little; what raises it is ice from land and the expansion of warming water. See [[why-the-planet-warms|why the planet warms]]. {#x7p8 .explain}

## Summary and formulas {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "The buoyant force is the difference between the liquid pushing up on an object’s bottom and down on its top: the bottom is deeper, where the pressure is higher. Work that difference out and it equals the weight of the liquid the object displaces — <strong>Archimedes’ principle</strong>, F<sub>b</sub> = ρ<sub>liquid</sub>gV<sub>displaced</sub>. It depends only on how much is displaced and which liquid, not on how heavy the object is. Comparing weight with the largest buoyant force comes down to comparing two densities, which gives floating, neutral buoyancy and sinking; a steel boat lowers its average density below water’s by enclosing more volume; a hydrometer turns it around and reads a liquid’s density from how deep it floats."
formula: "Fb = W − reading = Fbottom − Ftop = ρliquid g Vdisplaced\nfloating: fraction under = ρobject / ρliquid\nhydrometer: Vdisplaced = m ÷ ρliquid"
boundary: "Scope: still, incompressible liquids; rigid, solid, uniform objects (the boat uses its average density); no surface tension; g = 9.8 N/kg; pressures count only the liquid’s share (air pressure cancels). The animation shows only where things come to rest — real floating objects bob up and down a few times and feel water drag. The boat is an open rectangular shell with the steel’s own volume neglected; tipping and waves are ignored."
linksTitle: "Related lessons on this site"
lk1: "→ Pressure: deeper water presses harder — the source of buoyancy"
lk2: "→ Density: a density tower — liquids and objects stack up by density"
lk4: "→ Displacement: how to measure the density of an irregular object"
lk3: "→ Float and sink: the same plasticine sinks as a ball and floats as a boat"
:::
