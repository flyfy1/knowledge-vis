---
lang: en
title: Why Bridges Stand · A Hands-on Essay
desc: A steel beam sags under its own weight, so how does a bridge of tens of thousands of tonnes carry its load down to the ground? This essay starts from the balance of forces at a single joint: which truss members pull and which push, why beams are I-shaped, why slender columns fail by bending rather than crushing, how arches and cables keep their material only in compression or only in tension, why a bridge cannot simply be scaled up, how crowds and wind set bridges swaying, and what safety factors and metal fatigue mean. Nine hands-on models, ending with the frontier: record spans, health monitoring and recent collapse investigations.
---

::: strings
nav.back: ← Index
nav.lang: Language
toc.label: Contents
toc.title: Contents
u.kn: {v} kN
u.knm: {v} kN·m
u.mpa: {v} MPa
u.mm: {v} mm
u.m: {v} m
u.km: {v} km
u.pct: {v}%
u.x: {v}×
u.hz: {v} Hz
u.acc: {v} m/s²
u.yr: {v} yr
u.n: {v} people
u.cm4: {v} cm⁴
u.one: about 1 in {v}
u.inf: no fatigue failure
u.never: almost zero
u.no: not installed
u.node: node {v}
ui.run: Replay
:::

# Why Bridges Stand {#hero}

::: strings
kicker: Engineering · Structures · A long essay you can work through hands-on
:::

A steel beam rests on two stones and sags under its own weight.<br>How does a bridge weighing tens of thousands of tonnes send its load all the way to the ground? {.sub}

Every bridge you walk across carries its own weight, the traffic on it, crowds, wind, and hundreds of millions of jolts over the decades. It stays up not because its material is infinitely strong, but because the people who designed it know what force every steel member and every cubic metre of concrete is under, and they have routed those forces into the directions the material handles best. **This essay is about that: how forces travel through a bridge.** Chapter 1 starts with the balance of forces at one joint and turns a truss bridge into a set of equations. Chapter 2 explains why beams bend, and why steel beams are almost always made in an I-shape. Chapter 3 is about columns: a slender member is not crushed, it buckles. Chapter 4 covers arches, suspension cables and cable-stays, which keep their material in pure tension or pure compression. Chapter 5 explains why a small bridge cannot simply be scaled up. Chapter 6 covers wind, crowds and resonance. Chapter 7 asks how much margin engineers leave, and why metal gets "tired". Chapter 8 is the frontier: record spans, structural health monitoring, and the official investigations of several recent collapses. {.lead}

This essay was written by AI. Every model is a scaled-down toy: a six-panel truss, a steel beam, a round steel column, a single vibration mode. The inputs are integers chosen for the models, not data from any real bridge, and the numbers are computed by the code on the page. The last paragraph of each chapter says what the model leaves out. Real bridges are designed and checked by qualified engineers under each country's design codes. This page explains the reasoning only and must not be used for any design. {.note}

## Force balance at every joint {#ch1}

::: strings
toc: Force balance at the joints
:::

A bridge that stands still has zero net force on every part and every connection. Write that condition at each joint of a truss and you get a set of equations; solving them tells you which member is in tension, which is in compression, and by how much. {.law}

Anything that stands still has zero net force, which is Newton's second law with zero acceleration (see [[newton-laws#step2|Newton’s Laws of Motion, Step 2]]). For a whole bridge, this only tells you how much the piers must support in total. Applied separately at each connection point in the bridge, it tells you what every member is doing.

A **truss** is a structure of straight members joined into triangles. The triangle is the only polygon whose shape cannot change without changing its side lengths: the corners of a four-sided frame can be pushed out of square, a triangle cannot. So a truss bridge looks like a row of triangles, with members pinned or bolted together at **joints**. If the loads act only at the joints, each member carries force only along its own length, so it is either in tension or in compression and is not bent. That is the way a straight bar handles load best.

::: diagram dg-joint keys=dg.joint
cap: Figure 1. Forces at one joint. Three members and a load meet here. Each member's force acts along the member; the diagonal's force is split into horizontal and vertical parts, and the parts in each direction must sum to zero. Schematic, not to scale.
aria: Schematic: a horizontal chord, a diagonal and a vertical member meet at a joint with a load hanging below; the diagonal's force is split into a horizontal part and a vertical part
node: joint
f1: bottom chord
f2: diagonal
f3: vertical
load: load
fx: F·cosθ
fy: F·sinθ
eq1: horizontal: sum = 0
eq2: vertical: sum = 0
:::

How do you split a diagonal's force into two directions? If the member makes an angle θ with the horizontal, the horizontal part is F·cosθ and the vertical part is F·sinθ (see [[trigonometry#step3|the unit circle page]]). The length of a diagonal follows from the panel width and height by the Pythagorean theorem (see [[pythagoras#step1|The Pythagorean Theorem, Step 1]]). Each joint then gives two equations: the horizontal forces sum to zero, and the vertical forces sum to zero.

The truss below has six panels, each 10 m wide and 8 m high. It has {=ch1.j} joints and {=ch1.m} members, and the two end supports add 3 unknown reactions. The {=ch1.j} joints give {=ch1.eq} equations, and there are exactly {=ch1.eq} unknowns: the number of equations equals the number of unknowns. A truss like this is called **statically determinate**. Equilibrium alone solves for every member force. It is the same task as finding where two straight lines cross in [[simultaneous-equations#step4|Simultaneous Equations]], only with many more equations. If you stack every member force into one vector, the whole system becomes "a matrix times this vector equals the load" (force is a vector quantity, see [[vectors|Vectors]]; for how a matrix acts on a vector, see [[eigenvectors#step1|Eigenvalues & Eigenvectors, Step 1]]).

::: lab ch1-model
model.title: A truss that works out its own forces
model.how: Drag the truck's position and weight, or add a deck dead load at each bottom joint. Members in tension are cyan, members in compression are red, thicker means larger force, and grey hairlines are zero-force members. Switch the diagonal direction to see the same load take a different path.
ctl.k: Truck stands at joint
ctl.P: Truck weight
ctl.d: Deck dead load at each bottom joint
btn.pratt: Diagonals slope down toward the middle (Pratt)
btn.howe: Diagonals slope up toward the middle (Howe)
cv.aria: A six-panel truss, each member coloured by tension (cyan) or compression (red), with thickness showing the size of the force; the support reactions at both ends are shown below
cv.ten: tension
cv.com: compression
cv.zero: zero-force member
read.R: Left support reaction
read.top: Largest compression (top chord)
read.bot: Largest tension (bottom chord)
read.diag: Diagonal force
read.zero: Number of zero-force members
say.tens: The diagonals near the middle are all in tension. The largest compression in the top chord is {top}, and the largest tension in the bottom chord is {bot}; {z} members carry no force. This is what a Pratt truss does under a central or uniform load: the long diagonals are in tension and cannot buckle (Chapter 3).
say.comp: The diagonals near the middle are all in compression. The largest compression in the top chord is {top}, and the largest tension in the bottom chord is {bot}; {z} members carry no force. This is what a Howe truss does under a central or uniform load. Long diagonals in compression are more prone to Euler buckling (Chapter 3), which is why steel trusses are mostly Pratt, while timber trusses were often Howe: the timber diagonals are in compression, and the verticals become steel tension rods.
say.mixed: The load sits to one side, so some diagonals are in tension and others in compression: the shear force on either side of the truck has opposite signs, and the diagonal forces change sign with it. The largest compression in the top chord is {top}, and the largest tension in the bottom chord is {bot}; {z} members carry no force.
:::

The default is a 100 kN truck (about 10 tonnes) parked at the centre. Each end support carries {=ch1.R} kN. The two central top-chord members each carry {=ch1.top} kN in compression, the two central bottom-chord members each carry {=ch1.bot} kN in tension, and each diagonal carries {=ch1.diag} kN. The top chord in compression and the bottom chord in tension is the same thing you will see in the next chapter, where a beam bent by a load is squeezed on top and stretched underneath. The whole truss is a beam with its middle hollowed out.

There is also a result that looks odd at first: {=ch1.zero} vertical members carry no force at this load. The two at the ends sit at joints with no load on them. Only two collinear bottom-chord members and this vertical meet there, so nothing else can balance it vertically, and it must be zero. The one at the centre sits directly above the truck, yet it is also zero: its top end connects only to two collinear top-chord members with no diagonal, so the same reasoning makes it zero. The truck's weight goes straight into the two diagonals that meet at the loaded joint. Zero-force members are not redundant. Move the load and they go to work at once. They also divide long compression members into shorter lengths, so those are less likely to buckle. Try dragging the truck to the first joint: the first vertical goes into tension at {=ch1.v1} kN, carrying the truck's weight upward, and the diagonals to its left turn into compression.

All members here are modelled as if their ends were smooth pins: this is the ideal truss. Real joints are welded or built from many bolts, so member ends transmit some bending moment, and the member's own weight acts along its length. Engineers call these "secondary stresses"; they are usually smaller than the main forces, but fatigue checks must include them (Chapter 7). The model also does not check whether a member buckles. That is Chapter 3. {.take}

## How a beam bends: bending moment and section shape {#ch2}

::: strings
toc: Bending moment and the I-beam
:::

When a load bends a beam, the top half is shortened and the bottom half is lengthened, and somewhere in between is a layer whose length does not change. The farther a fibre is from that layer, the more stress it carries. Putting material at the top and bottom edges, far from the middle, lets the same amount of steel resist much larger bending. That is the I-beam. {.law}

Take a rubber eraser, draw a few vertical lines on its side, and bend it: the lines on top crowd together, the lines on the bottom spread apart, and one line in the middle keeps its length. That line is the **neutral axis**. The farther from it, the more the material stretches or squeezes. Within the elastic range, stress is proportional to strain (see the stress–strain curve in [[materials-science#step1|Materials Science]]), so stress across the section starts at zero on the neutral axis and rises linearly to a maximum at the top and bottom faces.

How strongly a beam is bent at a given point is measured by the **bending moment** M. Cut the beam at that point; the moments about the cut from all the forces on one side add up to M. The bending moment is the "force times lever arm" quantity from a lever (see [[lever-pulley#step1|Levers & Pulleys, Step 1]]). For a simply supported beam with a point load P at distance a from the left end, the bending moment peaks under the load and equals P·a·b/L, where b is the distance to the right end.

::: diagram dg-section keys=dg.section
cap: Figure 2. Three sections of equal area. The I-beam puts most of its steel into the top and bottom flanges, farthest from the neutral axis; a thin web joins them. On the right, the stress distribution across each section under the same bending moment: compression on top, tension below, zero at the neutral axis. Schematic; proportions follow the model.
aria: Schematic: a square bar, a tall rectangle and an I-beam, all of equal area; beside them the linearly varying stress across each section, compressive at the top and tensile at the bottom
sq: square
tall: tall bar
ib: I-beam
flange: flange
web: web
na: neutral axis
c: squeezed
t: stretched
same: all three sections have area 100 cm²
:::

What makes a section resist bending is its **second moment of area** I: multiply each small piece of area by the square of its distance from the neutral axis, then add everything up. This is an integral (see [[integral#step2|The Definite Integral, Step 2]]). Because distance enters squared, material far from the axis counts much more. The maximum bending stress is σ = M·y/I, where y is the distance from the neutral axis to the outer face. Deflection comes from dividing the bending moment by EI and integrating twice: curvature is the second derivative of the deflection (see [[derivative#step2|The Derivative, Step 2]]). E is the elastic modulus of steel, and EI together is called the flexural rigidity. Rotation has a quantity with a similar name, the moment of inertia; see [[why-things-keep-spinning#ch2|Torque, Moment of Inertia and Angular Momentum, chapter 2]].

::: lab ch2-model
model.title: A 6 m steel beam, three sections
model.how: Drag the load's position and size, and switch the section. The top plot shows the beam's deflection (magnified); the lower plot shows the bending moment along the beam; on the right is the stress across the section. The section area is always 100 cm², so the same amount of steel is used.
ctl.a: Load distance from left end
ctl.P: Load
btn.sq: Square bar 100×100
btn.tall: Tall rectangle 50×200
btn.ib: I-beam 400 deep
cv.aria: Above: a simply supported beam and its magnified bent shape; below: the bending moment diagram; to the right: the stress distribution across the section
cv.beam: deflection (magnified)
cv.M: bending moment
cv.sec: section stress
read.M: Maximum bending moment
read.I: Second moment of area
read.s: Maximum bending stress
read.d: Maximum deflection
say.ok: Maximum stress {s}, below the 355 MPa yield strength of this steel; mid-span sag {d}.
say.yield: Maximum stress {s}, above the 355 MPa yield strength: a real steel beam would yield here and keep a permanent bend.
:::

The default is a 50 kN load pressed at the centre of a 6 m beam, giving a maximum bending moment of {=ch2.M} kN·m. All three sections have area 100 cm². The square bar's maximum stress is {=ch2.sSq} MPa, already above the yield strength. Stand the same steel up as a 50×200 mm rectangle and the stress drops to {=ch2.sTall} MPa. Make it a 400 mm deep I-beam and it is only {=ch2.sIb} MPa. The I-beam's second moment of area is {=ch2.iRatio} times that of the square bar, and the mid-span deflection drops from {=ch2.dSq} mm to {=ch2.dIb} mm. Move the load 1 m from the left end and the maximum bending moment becomes {=ch2.M1} kN·m: the same force does the most damage at the centre.

That is why the steel beams you see on bridges are I-shaped or box-shaped, and why reinforced concrete beams put their steel bars on the tension side below, since concrete is strong in compression and weak in tension. The truss of the last chapter goes further: it removes the web entirely and keeps only the top and bottom chords and the diagonals in between.

The model assumes a slender beam with small deflections, and that plane sections stay plane after bending, with the material always elastic. A thin I-beam web can wrinkle, and a narrow compression flange can let the whole beam twist sideways. Neither of those instabilities is calculated in the model, and a real design has to check them. For why a 3D print bends by itself as it cools, see [[why-3d-prints-fail#ch4|How 3D Printing Works, and Why Prints Fail, chapter 4]]. For why steel bars go on the side that is stretched, see [[why-concrete-hardens#ch6|Why Does Concrete Harden?, chapter 6]]. {.take}

## Slender columns are not crushed, they buckle {#ch3}

::: strings
toc: Euler buckling
:::

A slender member in compression can suddenly bow sideways long before its material is crushed. This is buckling. The largest load it can carry falls with the square of its length: double the length and it carries a quarter as much. {.law}

Press the two ends of a dry spaghetti strand together: it does not crush, it bows into an arc and then snaps. Crushing a short, thick cylinder of the same material takes a far larger force. What decides how a compressed member fails is not the material alone but how **slender** it is.

In 1744, Euler worked out the critical load: for an ideal straight pin-ended strut, the straight shape stops being stable once the compression exceeds P = π²EI/L². L is the length and EI is the flexural rigidity from the last chapter. The formula comes from an eigenvalue problem: only at certain specific loads can a "sine-shaped" bent state be in equilibrium, and the smallest of those loads is the critical load.

::: diagram dg-ends keys=dg.ends
cap: Figure 3. End conditions change the effective length. Pinned at both ends, the whole strut bends into a half sine wave; fixed at both ends, only the middle half bends freely, so the effective length halves and the critical load is four times larger; fixed at one end and free at the other, it behaves like a pinned strut twice as long and carries only a quarter of the load. Schematic.
aria: Schematic: three compressed struts, pinned at both ends, fixed at both ends, and fixed at one end and free at the other, each bowing into a different shape with its effective length marked
pin: Pinned–pinned
fix: Fixed–fixed
can: Fixed–free
k1: Eff. length L
k05: Eff. length 0.5 L
k2: Eff. length 2L
:::

The strut's capacity is set by whichever is smaller: the material's own strength, or Euler's buckling load. The boundary between the two cases is measured by the **slenderness ratio**, the effective length divided by the radius of gyration (roughly, "how fat the section is"). For steel with a yield strength of 355 MPa, the boundary sits at a slenderness of about {=ch3.lamC}. Struts shorter and stockier than this are crushed; struts more slender than this buckle.

::: lab ch3-model
model.title: A 50 mm diameter steel column
model.how: Drag the length and diameter, and change the end condition. The horizontal axis of the right-hand plot is the length; the three curves are Euler's critical load, the load that crushes the material, and the real capacity once a 1/1000 initial bow is included. The gold dot is the current column. Then drag the load and watch the mid-span bow grow faster and faster as the load rises.
ctl.L: Length
ctl.d: Diameter
ctl.f: Load (as a fraction of Euler's critical load)
btn.pin: Pinned at both ends
btn.fix: Fixed at both ends
btn.can: Fixed at one end, free at the other
cv.aria: On the left, a compressed column with its bow magnified; on the right, three curves of capacity against length, with the current column's position marked
cv.x: Length (m)
cv.y: Capacity (kN)
cv.euler: Euler critical load
cv.squash: Crushing load
cv.real: Real capacity
read.lam: Slenderness ratio
read.pcr: Euler critical load
read.py: Load to crush it
read.pf: Real capacity
read.bow: Mid-span bow
say.buckle: This column buckles: the Euler critical load {pcr} is far below the crushing load {py}. Its real capacity is {pf}, because it is never perfectly straight.
say.crush: This column is short and stocky, so the material yields first: crushing needs {py}, and the Euler critical load {pcr} is higher. Its real capacity is {pf}.
:::

The default column is 3 m long, 50 mm in diameter, pin-ended, with a slenderness of {=ch3.lam}. Its Euler critical load is only {=ch3.pcr} kN, while crushing it would take {=ch3.py} kN, so it can use only {=ch3.share}% of the material's strength. Fix both ends and the critical load becomes {=ch3.pcrFix} kN. Fix one end and leave the other free, like a flagpole, and it drops to {=ch3.pcrCan} kN.

Real columns are never perfectly straight. The model gives the column an initial bow of 1/1000 of its length. Under a load P, that bow is amplified by 1/(1 − P/P_Euler). At half the critical load the bow doubles; at 90% it is amplified tenfold. The bow adds a bending moment, so the column yields before it reaches Euler's critical load. That is why the real capacity {=ch3.pf} kN is below the Euler value. The reduction is largest for columns of intermediate length. The column curves in national design codes are this corrected curve plus allowances for residual stress and other effects.

In 1907, the Quebec Bridge in Canada collapsed during construction. The royal commission of inquiry concluded that the direct cause was the buckling of a huge compression member in the lower chord, which had been designed with formulas that did not adequately capture how such built-up compression members behave. From then on, stability of compression members became one of the most closely checked items in steel design.

The model considers only overall bending in one plane. Real columns can also buckle by twisting, thin-walled sections can wrinkle locally (the web of Chapter 2 is one example), and residual stresses from welding can make a column yield early. Pinned and fixed ends are both idealisations; real connections lie somewhere between them. Rails heated by the sun can bow out suddenly in the same way; see [[how-trains-stay-on-track#ch7|How Do Trains Stay on the Track?, chapter 7]]. On soft ground, a tower built past a certain height can’t stay up either; see [[why-the-tower-of-pisa-leans#ch6|Why Does the Leaning Tower of Pisa Lean?, chapter 6]]. {.take}

## Arches, cables and cable-stays: keeping material in tension or compression {#ch4}

::: strings
toc: Arches, cables and cable-stays
:::

A rope holding a weight takes on a shape that is pure tension. Flip that shape upside down and you have an arch in pure compression. A suspension bridge uses the tension of steel cables, and an arch bridge uses the compression of stone and concrete; both avoid the bending that a beam fears most. {.law}

A beam resists bending by squeezing one face and stretching the other, which leaves most of the material in the middle idle. Is there a way to make every bit of material carry only one kind of force? In the 1670s, Robert Hooke left a hint in a Latin anagram, and the solution was published only after his death: "As the flexible chain hangs, so the rigid arch stands, inverted."

A chain hung from two ends carries only its own weight, and the curve it forms is the **catenary**: its equation involves the hyperbolic cosine, not a parabola. If the load is uniform in the horizontal direction, as when a suspension bridge's cables carry a uniform deck through hangers and the cable is much lighter than the deck, the cable takes the shape of a **parabola** (see [[parabola#step2|The Parabola, Step 2]]). A parabola is a conic section (see [[conic-sections#step1|Conic Sections]]); the catenary is not. For small sags, however, the two curves nearly coincide.

::: diagram dg-forms keys=dg.forms
cap: Figure 4. Three bridge forms that keep material in one kind of force. An arch ring is in compression and pushes thrust into the abutments on either bank; a suspension bridge's main cables are in tension and hold up the deck by hangers, with the pull finally resisted by the anchorages on the banks; a cable-stayed bridge's stays pull the deck diagonally from the towers, while the deck is in compression. Cyan marks tension, red marks compression. Schematic, not to scale.
aria: Schematic of an arch bridge, a suspension bridge and a cable-stayed bridge; members in tension are drawn in cyan and members in compression in red
arch: arch
susp: suspension bridge
stay: cable-stayed
push: thrust to abutments
anchor: anchorage
tower: tower
deck: deck in compression
:::

The shape of the cable or arch determines how large the forces are. Call the horizontal force H; it is the same along the whole cable. The smaller the sag f, the larger H becomes. For a uniform deck load, H = w·L²/(8f), where w is the load per metre and L is the span. It is the same feeling as pulling a clothesline taut: the straighter the line, the greater the tension, and it can never be made perfectly straight.

::: lab ch4-model
model.title: A hanging chain, turned into an arch
model.how: Start with "hanging": drag the ratio of sag to span and watch the horizontal and maximum tension change; the solid line is the catenary, the dashed line a parabola with the same sag. Then switch to "turned over": pick an arch shape. Under a uniform deck load, only a shape that coincides with the thrust line carries no bending at all.
ctl.n: Sag (or rise) ÷ span
btn.hang: Hanging
btn.arch: Turned over
btn.par: Parabolic arch
btn.cir: Circular arch
btn.pt: Pointed arch
cv.aria: A hanging chain or an arch: the solid line is the structure's shape, the dashed line the ideal line of force, and arrows show the forces at the ends
cv.cat: catenary
cv.par: parabola
cv.thrust: thrust line
cv.H: horizontal force
read.H: Horizontal force ÷ total deck load
read.T: Largest end force ÷ total deck load
read.gap: Largest gap between catenary and parabola
read.M: Largest bending moment in the arch ÷ (wL²)
say.hang: The sag is {n} of the span: the horizontal tension is {h} of the total load, and it grows as the line is pulled straighter.
say.fun: The parabolic arch coincides with the thrust line: every section is only in compression, and the bending moment is zero everywhere.
say.bend: This arch's shape departs from the thrust line; its largest bending moment is {m} wL², about {r} of the largest moment in a simply supported beam of the same span. The arch ring must be thick enough to keep the thrust line inside the section.
:::

For a suspension bridge the main cable's sag is typically about one-tenth of the span. At a sag of 1/10, the horizontal tension is {=ch4.H10} times the total deck load, and the largest end tension is {=ch4.T10} times. Reduce the sag to 1/20 and the horizontal tension doubles to {=ch4.H20} times. At a sag of 1/10, the catenary and the parabola differ by at most {=ch4.gap10}% of the sag, which is almost invisible to the eye.

Turn the shape over, and the circular arch is less fortunate: with a rise of one-quarter of the span, its largest bending moment under a uniform load is {=ch4.mCir} wL², which is {=ch4.mCirPct}% of the moment in a straight beam of the same span. Roman stone arches were mostly semicircular, and many have lasted two thousand years, because the arch rings are thick and the fill above spreads the load so that the thrust line stays inside the stone. Stone and concrete are strong in compression and weak in tension, so arches suit them best; steel wire is very strong in tension, so suspension cables suit it best. Why materials have such preferences goes down to how atoms bond. Metallic bonding lets planes of atoms slip without breaking, which is why steel bends before it breaks; ceramics and rock, held by ionic and covalent bonds, let a crack grow as soon as it is pulled (see [[why-atoms-stick-together#ch8|Why Atoms Stick Together, Chapter 8]]).

Arches and cables both push their forces toward the ends: an arch pushes outward, a cable pulls inward. That is why arch bridges need solid rock abutments and suspension bridges need massive anchorages. **Cable-stayed bridges** work differently: their stays pull directly on the deck from the towers, the horizontal component is balanced by the deck in compression, and no separate anchorage is needed. For spans between a few hundred metres and about 1,000 m, they are often the more economical choice.

The model's cables have no bending stiffness, and the load is either uniform along the span or uniform along the cable length. A real suspension bridge has both kinds of load, and moving traffic changes the cable's shape a little as vehicles move to one side; the stiffening girder limits that change. The three-hinged arch uses a statically determinate solution for its moments; a real hingeless arch also has to account for temperature and shrinkage. The ring of a tunnel also works in compression; see [[how-tunnels-are-built-underwater#ch3|How Are Underwater Tunnels Built?, chapter 3]]. An arch stands only once it is closed; for why a dome stands after every ring, see [[how-brunelleschis-dome-was-built#ch3|How Was Brunelleschi’s Dome Built?, chapter 3]]. For when the Romans thought arches worth building to carry water, see [[how-roman-aqueducts-worked#ch5|How Did Roman Aqueducts Work?, chapter 5]]. {.take}

## Why you cannot simply scale a bridge up {#ch5}

::: strings
toc: The square–cube law and the span limit
:::

Double every dimension of a bridge and its weight becomes 8 times larger, but the section carrying that weight becomes only 4 times larger, so the stress from self-weight doubles. The bigger the bridge, the more of its strength self-weight consumes. There is a span at which the bridge cannot carry itself. {.law}

Galileo made this point in his 1638 *Two New Sciences*: a bone scaled up to giant size would be crushed under its own weight, which is why the bones of large animals are proportionately much thicker. Scale a length by s, and the area changes by s², while the volume and weight change by s³ (see [[similarity-scaling#step2|Similarity & Scaling, Step 2]]). Weight divided by area is a stress, which has the same dimensions as pressure (see [[pressure#step0|Pressure]]), and it grows as s.

For a solid rectangular steel beam with depth equal to 1/20 of its span, supported at both ends and carrying only its own weight, the weight is density times volume (see [[density#step2|Density]]). Substituting into the bending moment and section formulas of the previous chapter, the mid-span stress equals (3/4)·ρ·g·L·20. It is proportional to the span L, and the constant depends only on the material's density and the slenderness of the beam.

::: diagram dg-scale keys=dg.scale
cap: Figure 5. The square–cube law. Every dimension of a beam is doubled: the section area becomes 4 times larger, the volume and weight 8 times larger, and the stress from self-weight in the section doubles. Schematic.
aria: Schematic: a small beam and a beam twice its size, marked with the section area going up 4 times, the weight 8 times, and the stress 2 times
small: original beam
big: doubled
area: area × 4
weight: weight × 8
stress: self-weight stress × 2
:::

::: lab ch5-model
model.title: The longer the span, the more of the strength self-weight takes
model.how: Drag the span (logarithmic scale) and change the material. The two diagonal lines are the self-weight stress of a solid beam and of a suspension cable as the span grows; the horizontal dashed lines are each one's allowable stress. Where a line meets its allowable stress, the structure can carry only itself.
ctl.L: Span
btn.st: Steel
btn.cf: Carbon fibre (parameters chosen for the model)
cv.aria: Log–log plot: the horizontal axis is span, the vertical axis the stress from self-weight; a diagonal line for the solid beam and one for the cable, and a horizontal dashed line for each one's allowable stress
cv.x: Span (m)
cv.y: Self-weight stress (MPa)
cv.beam: solid beam
cv.cable: cable
cv.allow: allowable stress
read.beam: Strength left for traffic in the beam
read.cable: Strength left for traffic in the cable
read.bmax: Span limit for the beam carrying only itself
read.cmax: Span limit for the cable carrying only itself
say.both: Span {L}: the beam has {b} of its strength left for traffic, and the cable has {c}.
say.beamout: Span {L}: the solid beam can no longer carry itself; the cable still has {c} of its strength left.
say.allout: Span {L}: even the steel cable cannot carry its own weight.
:::

Taking the steel's yield strength divided by 1.5 as the allowable stress, a solid steel beam with depth 1/20 of its span can carry only its own weight up to a span of about {=ch5.bmax} m. At a 100 m span, it already needs {=ch5.b100}% of its strength just to hold itself up. That is why long-span beams are made hollow, as box girders or trusses: removing material that is not doing any work is a race against the square–cube law. An aircraft wing is a beam of the same kind: a longer span makes flying cheaper, but it also raises the bending at the root and the weight (see [[why-planes-fly#ch6|How Do Planes Fly?, chapter 6]]).

Suspension cables win this race by a wide margin. A cable is only in tension, so its entire section is working, and high-strength steel wire has a tensile strength of about 1,770 MPa, five times the yield strength of ordinary structural steel. The way to compare materials is by the length of wire it could hang under its own weight, called the **breaking length**: σ/(ρg). For steel this is about {=ch5.blSteel} km. With a sag of 1/10 and a safety factor of 2.2, a steel cable carrying only its own weight could span about {=ch5.cmax} km. Allowing for the deck and traffic, today's longest suspension main span is about 2 km (Chapter 8). With the carbon-fibre parameters chosen for the model, the breaking length becomes {=ch5.blCf} km, which is why some have proposed carbon-fibre cables for much longer bridges.

Another approach is to hand the weight to water. A pontoon bridge's floats displace water equal in weight to the bridge and its traffic (see [[buoyancy-archimedes#step1|Buoyancy and Archimedes’ Principle]]), so its length is nearly unlimited by self-weight. What limits it is wind, waves and the need for ships to pass.

The model treats the beam as a solid rectangle and the cable as a parabola, and compares only self-weight. In a real long-span bridge, the share of deck, traffic and wind load changes with span, and the limit of a suspension bridge also depends on tower height, anchorages and aerodynamic stability (Chapter 6). The carbon-fibre parameters are chosen for the model and are not data for any product. Ships have their own problem of scale; see [[why-ships-float#ch2|Why Do Ships Float?, chapter 2]]. An elevator rope also has a length at which it cannot hold itself; see [[how-elevators-work#ch8|Can an Elevator Fall?, chapter 8]]. {.take}

## Wind, crowds and resonance {#ch6}

::: strings
toc: Vibration, damping and flutter
:::

Every bridge has its own natural frequency. When an outside force's rhythm matches it, the response grows, and damping sets how much. Worse, if the force depends on the bridge's own motion, it acts like negative damping, and the vibration can grow by itself. {.law}

A bridge is like a very large spring: push it down and it springs back, overshoots, and oscillates, at a frequency set by its stiffness and mass (see the mass-on-a-spring in [[resonance|Resonance]]). The lowest vertical natural frequency of a footbridge is often between one and three hertz, and people walk at roughly two steps per second, which falls in that range. The shape of the bridge's vibration is like a standing wave on a string fixed at both ends (see [[standing-wave#step1|Standing Waves, Step 1]]): in the first mode the middle moves most, and in the second mode the middle is a node.

If the force frequency equals the natural frequency exactly, each push lands at the right moment and the amplitude is magnified by 1/(2ζ), where ζ is the **damping ratio** (see [[frequency-response#step5|Frequency Response & Filters, Step 5]]). Steel bridges often have damping ratios of only a few thousandths, which means a magnification of over a hundred. The damping ratio also sets how quickly a structure stops after a kick (see [[step-response#step2|Step Response, Step 2]]): each cycle, the damper turns some mechanical energy into heat (see [[mechanical-energy|Conservation of Mechanical Energy]]).

::: diagram dg-tmd keys=dg.tmd
cap: Figure 6. A tuned mass damper. The bridge's first mode can be treated as a mass on a spring; a small extra mass, spring and damper hung on the bridge, tuned to a frequency slightly below the bridge's, absorbs energy as the bridge moves: when the bridge moves, the small mass moves against it, and the energy is dissipated in the damper. Schematic.
aria: Schematic: a large mass representing the bridge sits on a spring and damper, with a small mass on its own spring and damper attached to it
bridge: bridge (modal mass M)
k: stiffness
c: bridge damping
tmd: small mass μM
k2: tuning spring
c2: damper
force: footsteps
:::

::: lab ch6-model
model.title: A footbridge, a crowd and a damper
model.how: Drag the number of people and their step rate, choose whether they walk independently or stay in step together, and drag the damper mass ratio (0 means not installed). The curve is the bridge's magnification against step rate; the gold curve is with the damper.
ctl.N: People on the bridge
ctl.fs: Step rate
ctl.mu: Damper mass ÷ bridge modal mass
btn.rand: Walking independently
btn.sync: Stepping in unison
cv.aria: Frequency response: the horizontal axis is step rate, the vertical axis is the magnification; red is without the damper, gold is with the damper, and a vertical line marks the current step rate
cv.x: Step rate (Hz)
cv.y: Magnification
cv.bare: without damper
cv.tmd: with damper
read.acc: Deck acceleration
read.amp: Magnification
read.cut: Damper reduces the peak to
read.tune: Damper tuned to
say.calm: Deck acceleration {a}: barely noticeable when you walk on it.
say.felt: Deck acceleration {a}: the sway is clearly noticeable when you walk on it.
say.bad: Deck acceleration {a}, which is {g} of gravity: people would have trouble keeping their footing.
:::

In the model, the footbridge has a modal mass of 60 tonnes, a frequency of 2.0 Hz and a damping ratio of 1%, and each walker produces a vertical force fluctuation of 280 N. A single person walking exactly at 2.0 Hz can drive the deck to an acceleration of {=ch6.a1} m/s². Ten people walking independently partly cancel each other, so the combined force grows only with the square root of the number of people, and the acceleration is {=ch6.a10r} m/s². If the same ten people step in unison, as a platoon of soldiers marching in step does, it becomes {=ch6.a10s} m/s², which is √10 times the independent case. The old military rule of breaking step on a bridge exists to prevent exactly this. Fit a tuned mass damper with a mass of 2% of the bridge's (tuned to {=ch6.tune}% of the frequency using the Den Hartog optimum formula), and the resonance peak drops to about 1/{=ch6.cut} of its original height.

On 10 June 2000, the London Millennium Footbridge opened, and about 90,000 people crossed it that day. It was closed two days later, on 12 June, because of an unexpected sideways wobble. The cause was not ordinary resonance but a feedback loop: when the bridge swayed to one side, people instinctively widened their stance and walked in step with its motion, so the sideways force from their feet matched the bridge's velocity and pushed it, like pushing a swing (for the feedback, see [[inverted-pendulum#step2|Feedback & Control, Step 2]]). In a 2001 paper, Dallard and colleagues at Arup wrote each person's average sideways force as proportional to the deck's sideways velocity. Once the number of people exceeded a critical value, the negative damping supplied by pedestrians was greater than the structure's own damping.

::: lab ch6-lat keys=ch6.x
model.title: Past the critical crowd, the sway grows on its own
model.how: Drag the number of people on the bridge and watch how the bridge responds to a 1 mm nudge. With few people, the vibration slowly dies away; past the critical number, the effective damping turns negative, and the amplitude grows exponentially.
ctl.N: People on the bridge
cv.aria: Sideways displacement of the bridge against time, with a dashed envelope
cv.x: Time (s)
cv.y: Sideways displacement (mm)
read.z: Effective damping ratio
read.nc: Critical number of people
read.x: Amplitude after one minute
say.stable: The effective damping ratio is still positive, so the sway will slowly die out.
say.unstable: The effective damping ratio is negative: each sway feeds in more energy from the walkers than the damping removes, so the amplitude keeps growing.
:::

The model's sideways mode has a modal mass of 200 tonnes, a frequency of 1.0 Hz and a damping ratio of 1%. Each person produces a sideways force of 300 N per metre per second of sideways deck velocity. This is the same order of magnitude as the values reported by Dallard and colleagues, but the number is chosen for the model. The critical number of people is 8π·ζ·f·M/k, which is about {=ch6.ncrit} people. With 150 people, the effective damping ratio is still {=ch6.z150}%; with 250 people it becomes {=ch6.z250}%. The amplitude starts at 1 mm and grows to about {=ch6.x250} mm after one minute, and it is still accelerating. The fix for the Millennium Bridge was to add damping: when it reopened on 22 February 2002, 37 viscous dampers and 52 tuned mass dampers had been added, at a total cost of about £5 million.

Wind can do the same. On 7 November 1940, the Tacoma Narrows Bridge in the United States tore itself apart in winds of about 64 km/h, only four months after opening. Many textbooks cite it as an example of resonance. Billah and Scanlan pointed out in the *American Journal of Physics* in 1991 that this was not a periodic wind matching the bridge's frequency, but **flutter**: as the deck twisted, it changed the wind forces acting on it, and those changed forces were in step with the twisting, so the wind was effectively adding negative damping. Every long-span bridge is now wind-tunnel tested at the design stage, to confirm that the critical flutter wind speed is well above any wind the site can realistically produce.

The model has only one vibration mode. A real bridge has many modes, in which vertical, sideways and torsional motion couple together; the forces from pedestrians are not purely sinusoidal, and the mechanism of synchronous lateral excitation is still debated (Chapter 8). The damper is tuned to a single mode, so if the bridge's mass or temperature changes, it is no longer optimal. Tall buildings carry such dampers too, and they do not help equally against wind and earthquakes; see [[how-buildings-survive-earthquakes#ch9|How Do Buildings Withstand Earthquakes?, chapter 9]]. A train that runs too fast can also sway more and more by itself; see [[how-trains-stay-on-track#ch5|How Do Trains Stay on the Track?, chapter 5]]. {.take}

## How much margin to leave: safety factors and fatigue {#ch7}

::: strings
toc: Safety factors and fatigue
:::

Neither load nor strength is a single number; both are spread across a range. A safety factor pulls the two distributions apart, but never fully: the design goal is to make the probability that the load exceeds the strength small enough to accept. Steel can also crack under many repeated small forces. This is fatigue, and the service life is very sensitive to the stress range. {.law}

Steel strength varies from batch to batch, construction has tolerances, and bridge loads vary unpredictably: most days it is a few cars, occasionally a line of heavy trucks, and once in a few decades a severe wind or flood. Engineers treat both **strength** and **load effect** as random quantities. A safety factor of 2 means the mean strength is twice the mean load. But both distributions have tails, and a piece of steel whose strength is low, on a day when the load is high, is when things go wrong.

::: lab ch7-model
model.title: Overlap of two distributions
model.how: Drag the safety factor and the spread of each distribution, and switch the tail of the load distribution. The plot shows the probability densities of strength (cyan) and load effect (red); the more they overlap, the larger the probability of failure.
ctl.g: Mean safety factor
ctl.vS: Coefficient of variation of load
ctl.vR: Coefficient of variation of strength
btn.ln: Load: lognormal
btn.gum: Load: Gumbel (heavier tail)
cv.aria: Two probability density curves: cyan is strength, red is load effect; the horizontal axis is magnitude, with the mean load equal to 1
cv.x: Magnitude (mean load = 1)
cv.R: Strength
cv.S: Load effect
read.pf: Probability of failure
read.one: about 1 in
read.beta: Reliability index β
say.l: Mean safety factor {g}: probability of failure about {pf}, reliability index β = {b}.
say.gum: With the same mean and spread but a heavier-tailed Gumbel distribution, the probability of failure becomes {pf}: extreme loads occur more often than a "normal" distribution would predict.
:::

The default safety factor is 2.0, with a load coefficient of variation of 25% and a strength coefficient of variation of 10%. Both are lognormal, and the probability of failure is about {=ch7.pf2}, roughly 1 in {=ch7.one2}. Raise the safety factor to 2.5 and the probability of failure drops to {=ch7.pf25}. Replace the load with a Gumbel distribution, which has a heavier tail and is commonly used to describe annual maxima in extreme-value statistics: at the same 2.5 factor, the probability of failure becomes {=ch7.pf25g}, about {=ch7.gumX} times the lognormal value. In the far part of the distribution that drives failure, the Gumbel tail is heavier than the lognormal; it still decays exponentially, while a true power-law "fat tail" is worse (see [[random-walks#ch5|Random Walks and Brownian Motion, Chapter 5]]). The mean and spread are the same; only the shape of the tail differs, and that changes the probability of failure by several times. The target reliability index for general structures in the European standard EN 1990 is β = 3.8 for a 50-year reference period, corresponding to a probability of failure of about 0.7 in 10,000.

Design codes often refer to a "100-year" wind or flood. This does not mean one event every hundred years. It means a 1% chance of being exceeded in any given year. For a bridge with a 100-year design life, the probability of at least one 100-year event during its life is {=ch7.ex100}%. Treating extreme events as arriving at random is the calculation in [[poisson-process#step2|The Poisson Process, Step 2]]. A country has hundreds of thousands of bridges. Each has a very small probability of failure, yet a few could still go wrong each year. This is the same arithmetic as [[risk-pooling#step1|Risk Pooling & Insurance]], in which ten thousand people each chip in a little: a small probability that is invisible for one item becomes an expected count across a large number.

::: diagram dg-sn keys=dg.sn
cap: Figure 7. S–N curve (log–log axes). The larger the stress range, the fewer cycles the detail can take. In the steel-structure curve of the European standard EN 1993-1-9, the detail category is the stress range at 2 million cycles. Within 5 million cycles, the slope is 3; beyond that it becomes 5; below the cut-off at 100 million cycles, no damage is counted. Schematic, drawn for the model's detail category.
aria: Schematic: stress range against cycles on log–log axes, a broken line that is steep and then shallow and finally becomes horizontal
x: cycles (log)
y: stress range (log)
m3: slope 3
m5: slope 5
cut: cut-off
c: detail category (2 M cycles)
:::

A less obvious failure mode is **metal fatigue**. Steel repeatedly loaded for several million cycles at stresses far below its yield strength can grow tiny cracks from stress-concentrating spots, such as the toe of a weld or the edge of a bolt hole. Each load cycle extends the crack a little, until the remaining section can no longer carry the load and it breaks suddenly. The relationship between life and stress range is roughly a straight line on log–log axes. With a slope of 3, doubling the stress range cuts the life to one-eighth.

::: lab ch7-fat keys=ch7.f
model.title: Fatigue life of a weld
model.how: Drag the stress range caused by the heaviest truck and the number of trucks per day, and change the weld's detail category. Trucks come in three classes, mixed: half carry only 40% of the heaviest load, 30% carry 70%, and 20% carry 100%. The plot shows the S–N curve and the position of the three classes; life is estimated by adding up the damage from the three classes with Miner's rule.
ctl.ds: Stress range from the heaviest truck
ctl.n: Trucks per day
btn.c36: Detail 36 (a poor weld detail)
btn.c71: Detail 71 (a common fillet weld)
btn.c112: Detail 112 (a ground butt weld)
cv.aria: Log–log S–N curve, with the stress ranges of the three truck classes marked as three points; points below the cut-off count no damage
cv.x: Cycles
cv.y: Stress range (MPa)
cv.cut: cut-off
read.life: Estimated life
read.dmg: Life used per year
read.n2: Cycles the heaviest truck alone can sustain
say.short: Estimated life {y}, shorter than a bridge's usual design life: this detail needs improvement or regular crack inspection.
say.long: Estimated life {y}. Trucks in classes below the cut-off count no damage.
say.inf: All trucks have stress ranges below the cut-off, so on this curve there is no fatigue failure.
:::

The default is detail category 71, a stress range of 60 MPa from the heaviest truck, and 2,000 trucks a day, giving an estimated life of about {=ch7.life} years. If the stress range doubles to 120 MPa, the number of cycles the heaviest class can sustain falls from {=ch7.n60} to {=ch7.n120} cycles, which is exactly one-eighth. The overall life drops to {=ch7.life120} years. Halve the stress range to 30 MPa, and most truck classes fall below the cut-off, so the life becomes {=ch7.life30} years. This is why bridge engineers would rather use a little more steel and grind their welds smooth than let stress ranges climb: in the world of fatigue, lower stress means life grows by a multiple.

The distributions and parameters in the model are chosen for demonstration. Real design codes use partial factors (loads multiplied by a factor above 1, strengths divided by a factor above 1) to reach the target reliability, and those factors are calibrated from extensive statistics. Miner's rule assumes damage adds linearly and does not depend on the order of loading; it is an engineering approximation. Corrosion can greatly shorten fatigue life, and the model does not include it. For why one elevator hangs on several ropes, see [[how-elevators-work#ch4|Can an Elevator Fall?, chapter 4]]. {.take}

## Where the frontier is (December 2026): record spans, health monitoring, collapse investigations {#ch8}

::: strings
toc: Where the frontier is
:::

The basic mechanics of bridges have been clear for more than a century. The frontier today is longer spans, monitoring that finds problems earlier, and what can be learned from each collapse investigation. The collapses of recent years were rarely a wrong formula. They were corrosion, maintenance, inspection, and loads nobody anticipated. {.law}

::: diagram dg-spans keys=dg.spans
cap: Figure 8. The longest main spans built as of December 2026 (from a Wikipedia compilation; Changtai follows the official figure reported by Xinhua, the others are not each checked against official sources). Suspension bridges are the longest; cable-stayed bridges come next. The square–cube discussion of Chapter 5 explains why suspension bridges win at the largest spans.
aria: Bar chart: 1915 Çanakkale Bridge main span 2,023 m; Akashi Kaikyō 1,991 m; Changtai Yangtze 1,208 m; Russky Island 1,104 m
s1: 1915 Çanakkale Bridge (suspension, 2022)
s2: Akashi Kaikyō (suspension, 1998)
c1: Changtai Yangtze (cable-stayed, 2025)
c2: Russky Island (cable-stayed, 2012)
km: main span (m)
:::

Each item below gives its date and source, and the items are grouped into three categories: established facts, bridges that have been built or demonstrated, and claims or plans made by a party.

### Established {#h.est .sub3}

- The collapse of the Tacoma Narrows Bridge on 7 November 1940 was aeroelastic flutter, not an ordinary resonance driven by a periodic external force (K. Y. Billah and R. H. Scanlan, "Resonance, Tacoma Narrows Bridge Failure, and Undergraduate Physics Textbooks," *American Journal of Physics* 59(2), 1991). {#e1}
- On 14 August 2018, a section of the Morandi Bridge in Genoa, Italy, collapsed, killing 43 people. Inspection records and meeting minutes from before the collapse had already noted a reduction of about 10–20% in the cross-section of the prestressing tendons, with strands corroded through (as summarised on Wikipedia from Italian official documents and media reports). The replacement, the Genoa San Giorgio Bridge, opened on 3 August 2020. {#e2}
- On 28 January 2022, the Fern Hollow Bridge in Pittsburgh, USA, collapsed. No one was killed; according to the National Transportation Safety Board (NTSB), two vehicle occupants were seriously injured and two had minor injuries. The probable cause the NTSB adopted on 21 February 2024 was the fracture of a transverse tie plate on the southwest leg (a fracture-critical tension member) from corrosion and section loss: clogged drains let water and debris collect at the bottom of the legs, so no protective rust layer could form, and the City of Pittsburgh had for years failed to act on repeated maintenance and repair recommendations from inspection reports (according to Wikipedia, the bridge had been rated "poor" since 2011). {#e3}
- On 26 March 2024, the container ship *Dali* struck the Francis Scott Key Bridge in Baltimore, USA, and the bridge collapsed; six workers on the deck were killed. The probable cause the NTSB adopted on 18 November 2025 was a blackout on the ship caused by a loose signal wire at a terminal block, which cost the ship propulsion and steering just before the bridge. The NTSB also found that the Maryland Transportation Authority had not carried out the vessel-collision vulnerability assessment recommended by the American Association of State Highway and Transportation Officials (AASHTO), which could have led to countermeasures that reduced the consequences. Here, the load nobody anticipated was an ever larger ship. {#e4}

### Built or demonstrated {#h.demo .sub3}

- The 1915 Çanakkale Bridge in Turkey opened to traffic on 18 March 2022. Its main span of 2,023 m is the longest suspension bridge span. The digits 2023 commemorate the centenary of the Turkish Republic; the tower height is 334 m (as summarised on Wikipedia). {#d1}
- The Changtai Yangtze River Bridge in China opened to traffic on 9 September 2025. Its main-channel bridge is a steel-truss cable-stayed bridge with a main span of 1,208 m, which exceeds the 1,104 m of the Russky Island Bridge (2012) and makes it the longest cable-stayed main span (Xinhua, 10 September 2025; the Wikipedia list gives 1,176 m, and the figure here follows the official report). {#d2}
- In the early hours of 11 September 2024, the C-section of the three-deck Carola Bridge in Dresden, Germany, collapsed without injuries. In February 2025, structural sensors installed on the other two decks detected reinforcing-steel cracks, and demolition was then accelerated (as summarised on Wikipedia). This is an example of health monitoring working on a bridge that had already failed: sensors cannot make an old bridge new, but they can turn a "sudden collapse" into an early closure. {#d3}

### Claims and plans by one party {#h.claim .sub3}

- The South Channel Bridge of the Zhangjinggao Yangtze River Bridge in China, now under construction, is a suspension bridge with a 2,300 m main span; in July 2025 its designers said it should be finished by the end of 2028. If completed as planned, it would set a new suspension-bridge record. The East Channel Bridge of the Second Sutong Yangtze River Crossing also has a 2,300 m main span, but as a combined cable-stayed and suspension system; a construction contract for it was only awarded in October 2026, and the approved construction period for the project is seven years (as reported by Xinhua, Science and Technology Daily and others). These are plans, not facts. {#c1}
- The mechanism of the Millennium Bridge's sideways wobble is still debated. The model of Dallard and colleagues (2001) holds that pedestrians synchronised their steps with the bridge; later work finds that full synchronisation is not necessary. Belykh and colleagues, in *Science Advances* in 2017 and *Nature Communications* in 2021, argue that each pedestrian adjusts their gait to keep balance, and that on average this supplies negative damping even when people are not stepping in unison. The two models predict different critical crowd sizes, and the critical number often cited for the Millennium Bridge is about 165 people (quoted via Belykh and colleagues; I have not checked Dallard's original paper). {#c2}
- Advocates of structural health monitoring and "digital twins" argue that continuous sensor data combined with models can detect cracks and corrosion before they become dangerous. Such systems are now routine on some major bridges, but most small and medium bridges still rely on periodic visual inspection, and the collapses above happened to bridges whose inspection records had already flagged problems. Whether monitoring can reduce collapse rates across large numbers of ordinary bridges is not yet answered by enough data. {#c3}

::: footer
**Sources.** J. E. Gordon, *Structures: Or Why Things Don't Fall Down* (Penguin, 1978): a general discussion of tension and compression structures, arches and cables, fatigue and safety factors. M. Salvadori, *Why Buildings Stand Up* (Norton, 1980): an intuitive treatment of trusses, beams, arches and cables. S. P. Timoshenko and J. M. Gere, *Theory of Elastic Stability* (McGraw-Hill, 1961): Euler buckling and columns with Perry-type initial imperfections. J. P. Den Hartog, *Mechanical Vibrations* (McGraw-Hill, 1956): the optimal tuning formula for tuned mass dampers. K. Y. Billah and R. H. Scanlan, *American Journal of Physics* 59(2), 118–124, 1991. P. Dallard and colleagues, "The London Millennium Footbridge," *The Structural Engineer* 79(22), 2001 (original not checked; model form and parameter magnitudes taken from secondary literature). I. Belykh, R. Jeter and V. Belykh, "Foot force models of crowd dynamics on a wobbly bridge," *Science Advances*, 2017. EN 1990 (basis of structural design, target reliability index) and EN 1993-1-9 (fatigue of steel structures: slopes 3 and 5 of the S–N curve, the constant-amplitude fatigue limit and the cut-off). Galileo, *Two New Sciences* (1638). The royal commission report on the Quebec Bridge collapse (1908). NTSB investigation pages HWY22MH003 (Fern Hollow Bridge, probable cause adopted 21 February 2024) and DCA24MM031 (Francis Scott Key Bridge, 18 November 2025), read 2 December 2026. Xinhua, "World's longest-span cable-stayed bridge, the Changtai Yangtze River Bridge, opens to traffic" (10 September 2025); Science and Technology Daily, "2,300 m: work on the world's longest-span bridge about to start" (24 October 2026). Wikipedia: Millennium Bridge, London; Tacoma Narrows Bridge (1940); Ponte Morandi; Carola Bridge; 1915 Çanakkale Bridge; List of longest suspension bridge spans; List of longest cable-stayed bridge spans (read 2 December 2026).

**Models.** Chapter 1: a six-panel Pratt or Howe truss, solved by the method of joints with 24 equations by Gaussian elimination; loads applied only at bottom joints. Chapter 2: a simply supported beam with a point load, closed-form bending moment and deflection, three sections of equal area. Chapter 3: end conditions via effective-length factors 1, 0.5 and 2; Euler's formula; a sinusoidal initial bow of 1/1000 of the length, with capacity taken as first yield at the section edge (Perry formula). Chapter 4: catenary (parameters found numerically) and parabola under unit span and unit load; bending moment in a three-hinged arch under uniform deck load. Chapter 5: a solid rectangular beam with depth 1/20 of the span and a parabolic cable with sag 1/10, self-weight only; allowable stresses of 355/1.5 MPa for the beam and 1,770/2.2 MPa for the cable; for carbon fibre, 600/1.5 and 2,500/2.2 MPa and density 1,600 kg/m³, all chosen for the model. Chapter 6: a single-degree-of-freedom mode (60 tonnes, 2.0 Hz, 1%) with a sinusoidal 280 N force per person; a two-degree-of-freedom tuned mass damper tuned by the Den Hartog formula; a sideways mode (200 tonnes, 1.0 Hz, 1%) with a force per person proportional to velocity at coefficient 300 N·s/m, averaged over a sinusoidal mode (factor 1/2), integrated with fourth-order Runge–Kutta. Chapter 7: strength lognormal, load lognormal or Gumbel (same mean and coefficient of variation), failure probability by numerical integration; EN 1993-1-9 two-slope S–N curve and Miner's rule. This essay was written by Claude (Anthropic's AI).
:::
