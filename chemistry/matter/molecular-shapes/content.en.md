---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Molecular shapes steps"
pageTitle: "Molecular Shapes"
tagline: "The electron pairs around a central atom repel and spread as far apart as they can, and that sets the shape of a molecule. Here is a chart of shapes and bond angles, three steps to work out any shape, a 3D model you can turn and check against experiment, and how shape makes a molecule polar or not."
foot: "Molecular Shapes · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Molecular Geometry: VSEPR Chart, Shapes and Bond Angles"
category: "Chemistry"
stage: "Senior High"
langLabel: "Language"
noteSO2: "The model is about 5° low: S=O is a double bond, and a double-bond domain is “fatter” than a single bond, which props O–S–O open. The model treats every bonding domain the same, so it misses this."
noteXeF4: "The model breaks here: it puts the two lone pairs only about 95° apart and bends the four F atoms out of line. Experimentally the lone pairs sit opposite each other (180°) and the four F atoms are flat with exactly 90° between neighbours. Real lone-pair–lone-pair repulsion is much stronger than “weight × weight”, and this simple model does not capture it."
noteClF3: "Both lone pairs take waist positions and the three F atoms form a T; the model angles are {a}–{b}° smaller than measured."
noteGood: "Model and experiment agree to within {d}°."
dirOut: "arrow pointing to {x}"
dirIn: "arrow pointing in to the central {c}"
polar: "non-zero, polar"
nonpolar: "cancels to 0, non-polar"
correct: "Right. BF₃’s B–F bond dipoles are actually bigger (ΔEN = 1.94), but the three lie in one plane at 120° and sum to 0. NH₃’s extra lone pair makes 4 domains in a tetrahedron; the three H atoms take three corners, all bond dipoles lean the same way, and they cannot sum to 0."
wrong: "Look again: BF₃’s B–F dipole (ΔEN = 1.94) is bigger than N–H (0.84), yet BF₃ is non-polar. Go back to the polarity figure and click BF₃ and NH₃ to compare how their three arrows are arranged."
shape_linear: "linear"
shape_trigonal: "trigonal planar"
shape_bent: "bent"
shape_tetrahedral: "tetrahedral"
shape_pyramidal: "trigonal pyramidal"
shape_bipyramidal: "trigonal bipyramidal"
shape_seesaw: "seesaw"
shape_tshape: "T-shaped"
shape_octahedral: "octahedral"
shape_squarePyramidal: "square pyramidal"
shape_squarePlanar: "square planar"
shapeOf: "atoms form a {s} shape"
angleList: "{v}° ×{n}"
sep: ", "
orSep: " / "
:::

## What decides the shape of a molecule? {#step0 h2=h0t pre=1}

::: strings
nav0: "Repulsion"
:::

::: html step0-1
k0: "Repulsion"
:::

**The electron pairs around the central atom are all negative, so they repel and spread as far apart as they can. That sets the shape.** This is the VSEPR model (valence-shell electron-pair repulsion). Two groups of electrons form a line, three a flat triangle, four a tetrahedron, five a trigonal bipyramid and six an octahedron. {#x0p1 .explain}

An **electron domain** is one such clump: a chemical bond (single or double, it counts once) or a non-bonding **lone pair**. For now every domain is identical. The model: each domain is a point that can only slide over a sphere centred on the atom (its distance from the nucleus is fixed), and every pair of points pushes apart like two like charges (how that push fades with distance: [[electric-fields#step0|Electric fields: the field of one point charge]]). The total repulsion energy is E = Σ 1/r over every pair, with r the distance between the two points on a sphere of radius 1; lower E means more stable. Each round, every point slides a little along the push it feels, E drops, and this repeats until E stops dropping. “Domains spread out as far as they can” is the idea behind **VSEPR (valence-shell electron-pair repulsion)**. {#s0e .explain}

::: html step0-2
c0a: "3D view: domains and their paths"
c0b: "Total repulsion E by round"
s0lgDom: "Electron domain (point)"
s0lgTrail: "Path so far"
s0lgCore: "Central atom"
nSlider: "Number of domains N"
kSlider: "Show round"
yaw: "Turn the view (viewing direction only)"
play0: "Release from random spots"
reseed0: "New random start"
:::

What to watch: press “Release from random spots” and follow the paths each point traces in the 3D view, while the “Total repulsion E by round” curve falls steeply and then flattens. Once it is flat, the angles in the readout are the answer. Then drag N from 2 to 6 and replay each: 2 → 180°; 3 → 120°, all in one plane; 4 → 109.5°, not 90°; 5 → a mix of 90° and 120°; 6 → every neighbour at 90°. “New random start” begins somewhere else and lands on the same angles, just turned a different way. “Show round” lets you scrub back to any moment of the run. {#s0hint .hint i18n=text}

::: strings
s0readout: "Round {k}/{K} · total repulsion E = {E} · pair angles: {angles}{done}"
s0done: ". E has stopped falling — this is the final arrangement."
s0min: "smallest angle {m}° (still moving)"
:::

## VSEPR chart: molecular shapes and bond angles {#step6 h2=h6t pre=1}

::: strings
nav6: "Chart"
:::

::: html step6-1
k6: "Chart"
:::

::: html step6-2
x6t1r0a: "Domains"
x6t1r0b: "Lone pairs"
x6t1r0c: "Molecular shape"
x6t1r0d: "Bond angle"
x6t1r0e: "Examples"
x6t1r1c: "linear"
x6t1r2c: "trigonal planar"
x6t1r3c: "bent"
x6t1r3d: "a little under 120°"
x6t1r4c: "tetrahedral"
x6t1r5c: "trigonal pyramidal"
x6t1r5d: "under 109.5°"
x6t1r6c: "bent"
x6t1r6d: "under 109.5°"
x6t1r7c: "trigonal bipyramidal"
x6t1r8c: "seesaw"
x6t1r8d: "under 90° and 120°"
x6t1r9c: "T-shaped"
x6t1r9d: "a little under 90°"
x6t1r10c: "linear"
x6t1r11c: "octahedral"
x6t1r12c: "square pyramidal"
x6t1r12d: "a little under 90°"
x6t1r13c: "square planar"
:::

A domain is one group of electrons on the central atom: a single, double or triple bond counts as one, and so does a lone pair. The shape describes only where the atoms are; lone pairs are not part of it (<a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity" rel="noopener">OpenStax Chemistry</a>, <a class="xlink" href="https://en.wikipedia.org/wiki/VSEPR_theory" rel="noopener">Wikipedia</a>). {#x6p2 .explain}

## How do you work out the shape of a molecule? {#step7 h2=h7t pre=1}

::: strings
nav7: "Method"
:::

::: html step7-1
k7: "Method"
:::

Three steps: **count the central atom’s valence electrons, take away those used in bonds, and pair up the rest.** Attached atoms plus lone pairs gives the number of domains. Then read the chart. For an ion, add one electron per negative charge, or take one away per positive charge. {#x7p1 .explain}

::: html step7-2
x7l2i0: "<strong>Water, H₂O:</strong> O has 6 valence electrons and uses 2 on the two H atoms. The 4 left make 2 lone pairs. Domains: 2 + 2 = 4, so the shape is bent, with an angle of 104.5°."
x7l2i1: "<strong>Carbon dioxide, CO₂:</strong> C has 4 valence electrons and two double bonds use all 4. No lone pairs, 2 domains: linear."
x7l2i2: "<strong>Ammonium, NH₄⁺:</strong> N has 5 valence electrons, less 1 for the positive charge, so 4, just enough for four H atoms. No lone pairs: a regular tetrahedron, like methane."
x7l2i3: "<strong>Xenon difluoride, XeF₂:</strong> Xe has 8 valence electrons and uses 2 on the F atoms. The 6 left make 3 lone pairs. Of the 5 places, the lone pairs take the three round the waist and the F atoms sit at the two ends, so the molecule is linear."
:::

## Why is methane a tetrahedron and not flat? {#step1 h2=h1t pre=1}

::: strings
nav1: "Tetrahedron"
:::

::: html step1-1
k1: "Tetrahedron"
:::

**Because a tetrahedron keeps the four bonds further apart.** In a flat cross, neighbouring bonds are only 90° apart. In a tetrahedron every pair is 109.5° apart, so the repulsion is smaller and the shape more stable. {#x1p1 .explain}

Drawn on paper, the four H atoms of methane CH₄ form a cross with 90° between neighbours, yet textbooks say 109.5°. Which arrangement has less repulsion? Split the four domains into two pairs: the upper pair opens left–right, the lower pair opens front–back, so the two pairs are at right angles to each other. The slider sets the **angle θ inside each pair**. At θ = 180° all four points lie in one plane — the flat cross, with 90° between neighbours. As θ shrinks, the upper pair folds up, the lower pair folds down, and the **angle across pairs** grows. Repulsion is still E = Σ 1/r as above; lower is more stable. {#s1e .explain}

::: html step1-2
c1a: "3D view: four domains"
c1b: "Total repulsion E vs θ"
s1lgPair1: "Upper pair"
s1lgPair2: "Lower pair"
s1lgCurve: "E(θ)"
s1lgDot: "θ you tried"
tSlider: "Angle inside a pair θ"
flat1: "Set the flat cross (180°)"
clear1: "Clear trail"
:::

What to watch: start at θ = 180° (the flat cross) and drag down while watching the cyan dot on the “Total repulsion E vs θ” curve. E falls, bottoms out near θ ≈ 109.5°, then rises again. At the bottom the readout shows the inside and across angles are equal — all six angles are 109.47°, and the four points sit on the corners of a regular tetrahedron. The flat cross loses because neighbours are only 90° apart; the tetrahedron pushes even the closest pair out to 109.5°. White dots mark every θ you tried. {#s1hint .hint i18n=text}

::: strings
s1readout: "Angle inside a pair θ = {t}° · angle across pairs = {a}° · smallest angle {m}° · E = {E} ({d} above the lowest E)"
:::

## Why do lone pairs make bond angles smaller? {#step2 h2=h2t pre=1}

::: strings
nav2: "Lone pairs"
:::

::: html step2-1
k2: "Lone pairs"
:::

**A lone pair is held by one nucleus only, so it spreads out more and pushes its neighbours harder.** With 4 domains each, methane has angles of 109.5°, ammonia 106.7° and water 104.5°: the more lone pairs, the smaller the angle. {#x2p1 .explain}

Nitrogen in NH₃ also has 4 electron domains, yet the measured H–N–H angle is 106.7°, not 109.5°; in H₂O it is even smaller, 104.5°. The difference is the **lone pair**: a pair of electrons that bonds to nothing and is held by the central nucleus alone. It sits closer to the nucleus and spreads wider around it, so it shoves its neighbours harder than a bonding pair does. The model puts one number on “harder”: the lone pair’s **repulsion weight λ**. Two domains repel by weight × weight ÷ distance, with weight 1 for a bonding pair and λ for a lone pair; at λ = 1 all the domains are identical. A **bond angle** is the angle between two bonded atoms as seen from the central atom — lone pairs are not part of any bond angle. λ is a model setting, not a measurement; here you look for the λ at which the model’s angles match experiment. {#s2e .explain}

::: html step2-2
c2a: "3D view: pink = lone pair"
c2b: "Smallest bond angle vs λ"
domSlider: "Number of domains N"
loneSlider: "Of which lone pairs"
lamSlider: "Lone-pair weight λ"
:::

What to watch: keep N = 4 with 1 lone pair (like NH₃) and drag λ up from 1. In the 3D view the three atoms fold downwards; on the “Smallest bond angle vs λ” curve the cyan dot slides down and meets the orange dashed line (NH₃ measured, 106.7°) at λ ≈ 1.25. Now switch to 2 lone pairs (like H₂O) and leave λ at 1.25: the model gives 104.4°, right next to the measured 104.5°. One λ fits two different molecules, so the rest of the page fixes λ = 1.25. Then try N = 5: lone pairs always move to the waist. {#s2hint .hint i18n=text}

The model also gets some angles wrong. Choose N = 5 with 1 lone pair and you have the seesaw shape of SF₄. The shape is right, but the model puts the two waist F atoms about 124° apart, while experiment gives about 102° (<a class="xlink" href="https://en.wikipedia.org/wiki/Seesaw_molecular_geometry" rel="noopener">Wikipedia</a>). {#x2p2 .explain}

::: strings
s2lgBond: "Bonded atom"
s2lgLone: "Lone pair"
s2lgCurve: "Model smallest bond angle"
s2lgRef: "Experiment"
s2readout: "N = {N} domains, lone pairs: {L} ({axe}) → {shape}. Bond angles: {angles}. {extra}"
s2ref: "{mol} measured {v}°"
s2noLone: "No lone pairs, so λ has no effect."
s2eqTie: "At λ = 1 a lone pair is identical to a bond, so axial and waist positions have the same energy."
s2eq: "Lone pairs sit on the “waist” (equatorial positions): there only 2 neighbours are 90° away, versus 3 at an axial position."
s2ll: "The two lone pairs are {v}° apart."
s2fail: "Note: the model puts the two lone pairs only {v}° apart; experiment (e.g. XeF₄) has them opposite, at 180°. This simple model fails here — see the real molecules below."
s2fit: "{d}° from the measured {mol}."
:::

## Real bond angles: does the model match experiment? {#step3 h2=h3t pre=1}

::: strings
nav3: "Real molecules"
:::

::: html step3-1
k3: "Real molecules"
:::

**Mostly, yes: CH₄, NH₃ and H₂O are all within 1°.** The big misses are SO₂, which has double bonds, and XeF₄, which has two lone pairs. Click them to see why. {#x3p1 .explain}

Count in three moves: ① how many electrons the central atom has in its outer shell, its **valence electrons** (why the outer shell matters: [[atomic-structure#step3|Atomic structure: the outermost electrons]]); ② each attached atom uses up as many of them as the bond order — 1 for a single bond, 2 for a double; ③ whatever is left pairs up into lone pairs. Domains N = attached atoms + lone pairs; a double bond is still one domain. The model then spreads them out with λ = 1.25 from above, and we compare with measured angles (gas-phase molecules, standard tables). The table lists all 11 molecules at once; click a row or a button to see the 3D shape. {#s3e .explain}

::: html step3-2
c3a: "3D view: the shape the model gives"
s3lgBond: "Bonded atom"
s3lgLone: "Lone pair"
s3lgCore: "Central atom"
thMol: "Molecule"
thAxe: "AXₘEₙ"
thModel: "Model angles"
thExp: "Measured"
thDiff: "Diff."
:::

What to watch: click CH₄, NH₃ and H₂O in turn. All have 4 domains; as lone pairs go from 0 to 2 the angle closes from 109.5°, and the model stays within 1° of experiment. Then compare BF₃ with NH₃: both bond to 3 atoms, but NH₃ has one more lone pair, so one is trigonal planar and the other a pyramid. Finally look at the two rows with the biggest “Diff.” — SO₂ and XeF₄ — and read their notes: where the model fails, and why. {#s3hint .hint i18n=text}

::: strings
s3readout: "{mol}: central {c} has {v} valence electrons and bonds to {X} × {x}, using {used}; {left} are left → lone pairs: {L}. Domains N = {X} + {L} = {N} ({axe}), shape: {shape}. Model angles {model}, measured {exp}. {note}"
:::

## How can you tell if a molecule is polar? {#step4 h2=h4t pre=1}

::: strings
nav4: "Polarity"
:::

::: html step4-1
k4: "Polarity"
:::

**See whether the bond dipoles add up to zero.** A bond between two different atoms is usually polar. If the shape is symmetrical the bond dipoles cancel and the molecule is non-polar. CO₂ is straight, so they cancel. H₂O is bent, so they do not, and water is polar. A few molecules break this rule: ozone, O₃, has identical atoms at both ends of each bond, yet it is slightly polar. {#x4p1 .explain}

**Electronegativity** is how strongly an atom pulls on shared electrons (Pauling scale, bigger pulls harder; how it varies across the table: [[periodic-trends#step0|Periodic trends]]). When the two ends of a bond differ, the shared electrons lean one way, giving a **bond dipole**: an arrow from the less to the more electronegative end, as long as the difference ΔEN. Adding all the bond dipoles **as arrows** leaves the **net dipole**; if nothing is left, the molecule is non-polar. Note that arrow length here is an electronegativity difference, not a measured dipole moment (in debye, D), and lone pairs’ own contribution is left out — so use it to tell zero from non-zero, not to rank sizes. {#s4e .explain}

::: html step4-2
c4a: "AX₂ molecule: bond and net dipoles"
c4b: "Net dipole vs bond angle θ"
s4lgBond: "Bond dipole"
s4lgNet: "Net dipole"
s4lgCurve: "2 × 1.24 × cos(θ/2)"
s4lgDot: "θ you tried"
bendSlider: "Bond angle θ (two identical bonds, ΔEN = 1.24 each)"
clear4: "Clear trail"
c4c: "3D view: bond and net dipoles"
:::

What to watch: first drag only θ and look at the two cyan bond dipoles and the orange net dipole in the “AX₂ molecule” picture. At θ = 180° (a straight line, like CO₂) they point exactly opposite and the net is 0; the smaller θ gets, the longer the net arrow — about 1.5 near water’s 104.5°. White dots record the angles you tried. Then click the molecule buttons: every molecule whose computed net dipole is 0 also has a measured dipole moment of 0, and every non-zero one is non-zero in experiment too. CH₄’s C–H bonds each have a dipole (pointing in to C), but four of them spread as a tetrahedron add up to exactly 0. {#s4hint .hint i18n=text}

::: strings
s4readoutA: "Bond angle θ = {t}° · net dipole = 2 × 1.24 × cos({h}°) = {n} (ΔEN units){z}"
s4zero: ": the two arrows point exactly opposite and cancel."
s4readoutB: "{mol}: each {c}–{x} bond has ΔEN = {d}, {dir}. Adding the {k} bond dipoles in the model’s shape gives a net dipole of {n} → {verdict}. Measured dipole moment {D} D."
:::

## Common questions about molecular shapes {#step8 h2=h8t pre=1}

::: strings
nav8: "Q&A"
:::

::: html step8-1
k8: "Questions"
:::

What is the difference between electron geometry and molecular shape? {#x8h1 .sub tag=h3 i18n=text}

Electron-pair geometry includes the lone pairs; molecular shape looks only at the atoms. The 4 domains in water form a tetrahedron, but only two corners hold atoms, so the molecule is bent. With no lone pairs the two are the same. {#x8p2 .explain}

Why is water bent? {#x8h3 .sub tag=h3 i18n=text}

Besides its two O–H bonds, the oxygen atom has two lone pairs. The four groups point to the corners of a tetrahedron, and the two H atoms fill only two of them. {#x8p4 .explain}

Does a double bond count as one or two domains? {#x8h5 .sub tag=h3 i18n=text}

As one, and so does a triple bond, because the electrons all lie in one direction. A double bond does push a little harder, though: in formaldehyde, H₂CO, the H–C–H angle is about 118°, less than 120° (<a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/7-6-molecular-structure-and-polarity" rel="noopener">OpenStax</a>). {#x8p6 .explain}

Why do BF₃ and NH₃ have different shapes? {#x8h7 .sub tag=h3 i18n=text}

B has 3 valence electrons and uses them all in bonds, so there are 3 domains in a flat triangle. N has 5, so one lone pair is left over; its 4 domains form a tetrahedron, and the atoms form a pyramid. {#x8p8 .explain}

Why do lone pairs go to the equatorial positions? {#x8h9 .sub tag=h3 i18n=text}

A place on the waist (equatorial) has only two neighbours at 90°; a place at the top or bottom (axial) has three. Lone pairs push hardest, so the waist gives less repulsion overall. {#x8p10 .explain}

Does VSEPR work for every molecule? {#x8h11 .sub tag=h3 i18n=text}

No. It works well for small molecules of main-group elements, but often fails for transition metals, where lone pairs usually do not affect the shape (<a class="xlink" href="https://en.wikipedia.org/wiki/VSEPR_theory" rel="noopener">Wikipedia</a>). It also cannot give exact angles; those come from experiment or quantum-mechanical calculation. {#x8p12 .explain}

Why does molecular shape matter? {#x8h13 .sub tag=h3 i18n=text}

Shape affects polarity, and polarity affects boiling point and what dissolves in what. If water were straight it would not be polar, and it would probably be a gas at room temperature. Molecules with the same atoms joined differently also behave differently; see [[isomers#step0|isomers]]. {#x8p14 .explain}

## Quiz and summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
quizPrompt: "Think: BF₃ and NH₃ both have one central atom bonded to 3 others. Why is NH₃ polar while BF₃ is not?"
quizA: "N is more electronegative than B, so only NH₃ has bond dipoles"
quizB: "N carries an extra lone pair that pushes the three bonds into a pyramid, so the bond dipoles no longer cancel within a plane"
quizC: "NH₃ is lighter than BF₃"
check: "Check"
s5fin: "The page used a single rule: <strong>the electron domains around a central atom repel and spread as far apart as they can</strong>. With identical domains it gives 180°, 120°, 109.5° and 90° directly. Give lone pairs a slightly stronger push, λ = 1.25, and NH₃ and H₂O land within 1° of experiment. Once the shape is fixed, so is whether the bond dipoles can cancel."
formula: "Domains N = attached atoms + lone pairs\nLone pairs = (valence electrons − electrons used in bonds) ÷ 2\nRepulsion E = Σ wᵢwⱼ / rᵢⱼ (bond w = 1, lone pair w = λ)"
boundary: "Model limits: domains are points on a sphere — no orbitals, bond lengths or atom sizes. Every bonding domain is equally “fat”, so a double-bonded molecule (SO₂) is off by about 5°, and lone-pair–lone-pair repulsion is underestimated, so molecules like XeF₄ come out wrong. The net dipole uses electronegativity differences only and ignores lone pairs, so it can only say zero or not. Real bond angles come from quantum-mechanical calculations or from spectroscopy and diffraction; this model captures the main cause, not the details."
linksTitle: "Where to next"
lk1: "Atomic Structure: why the outermost electrons set the chemistry"
lk2: "Periodic Trends: how electronegativity is spread across the table"
lk3: "Electric Fields: how the push between like charges fades with distance"
lk4: "Isomers: same atoms, different connections, different boiling points"
:::
