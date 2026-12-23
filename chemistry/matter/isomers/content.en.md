---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Isomer steps"
pageTitle: "Isomers"
tagline: "A molecular formula lists the atoms, not how they are joined. C₄H₁₀ can be two different gases that boil 11 °C apart, and C₂H₆O can be the ethanol in a drink or the gas dimethyl ether. Learn to recognise isomers, sort them into types and count them."
foot: "Isomers · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "Isomers: Definition, Types, Examples and How to Count"
category: "Chemistry"
stage: "Senior High"
langLabel: "Language"
c0bp: "Boiling point (°C, 1 atm)"
r0C: "Carbons: butane has {ca}, 2-methylpropane has {cb}. The same."
r0H: "Hydrogens: butane has {ha}, 2-methylpropane has {hb}. The same, so both have the formula {f}."
r0L: "Longest chain: butane is one chain of {la} carbons; in 2-methylpropane the longest chain is only {lb}, with the remaining carbon as a branch on the middle one. Same atoms, different connections, so two different substances: boiling at {ba} °C versus {bb} °C."
r1ask: "Question {k} ({c}): do drawings A and B show the same molecule?"
r1right: "Correct. "
r1wrong: "Not quite. "
r1truthSame: "{v}Both are {na}, with a longest chain of {la} carbons. Only the chain drawn across the page, or the mirroring, differs."
r1truthDiff: "{v}A is {na} (longest chain {la} carbons) and B is {nb} (longest chain {lb} carbons): different connections."
score1: "Score: {r}/{t}"
c2bar: "Count (for the n you have viewed)"
r2: "n = {n}: carbon skeletons: {c} (formula {f}). {more}"
r2more: "{d} more than for n = {m}."
r2one: "Only one way to connect them."
fb2ok: "Right, 2: 2,2-dimethylbutane and 2,3-dimethylbutane. Hexane has a chain of 6, and 2- and 3-methylpentane have 5."
fb2no: "Look again: set n to 6 and find the longest chain in each drawing; it may bend round a corner. Note that “2-methylpentane” and “4-methylpentane” are the same molecule counted from the other end."
c3top: "Selected carbon skeleton"
c3bot: "Boiling point (°C) against Wiener index W"
axisW: "Wiener index W (smaller = more compact)"
r3: "{name}: W = {W}, boiling point {bp} °C. Comparing the {N} isomers in this group pair by pair (pairs with equal W skipped), {agree} of {total} pairs follow “smaller W, lower boiling point”."
c4bot: "Boiling point (°C)"
kind_alcohol: "alcohol"
kind_ether: "ether"
r4: "{name} ({kind}): formula counted from the structure {f}, O–H groups {oh}, boiling point {bp} °C. Between the alcohols and ethers with this formula, the boiling points differ by at least {gap} °C."
c5bot: "Energy (kJ/mol) against θ"
r5: "{bond}, θ = {th}°: energy {E} kJ/mol (zero when the two CH₃ groups are farthest apart); e^(−E/RT) ≈ {f} (RT = {rt} kJ/mol; roughly the fraction of molecules with that much thermal energy). {state}"
bondS: "Single bond (butane)"
bondD: "Double bond (2-butene)"
stS: "Single bond: a full turn never costs more than {max} kJ/mol, about {x} times RT. These are just conformations of one molecule, and at room temperature it switches between them all the time."
stCis: "Cis: both CH₃ groups on the same side of the double bond. To become trans it would first have to climb an energy peak of about {max} kJ/mol, about {x} times RT: practically impossible at room temperature."
stTrans: "Trans: the CH₃ groups on opposite sides of the double bond. Becoming cis would mean climbing the same peak of about {max} kJ/mol."
stMid: "The double bond is twisted out of plane: the π bond is broken, the energy is very high, and molecules at room temperature almost never take this shape."
iso_pentane: "pentane"
iso_methylbutane: "2-methylbutane"
iso_dimethylpropane: "2,2-dimethylpropane"
iso_hexane: "hexane"
iso_m2pentane: "2-methylpentane"
iso_m3pentane: "3-methylpentane"
iso_dm22butane: "2,2-dimethylbutane"
iso_dm23butane: "2,3-dimethylbutane"
iso_heptane: "heptane"
iso_m2hexane: "2-methylhexane"
iso_m3hexane: "3-methylhexane"
iso_e3pentane: "3-ethylpentane"
iso_dm22pentane: "2,2-dimethylpentane"
iso_dm23pentane: "2,3-dimethylpentane"
iso_dm24pentane: "2,4-dimethylpentane"
iso_dm33pentane: "3,3-dimethylpentane"
iso_tm223butane: "2,2,3-trimethylbutane"
fn_ethanol: "ethanol"
fn_dme: "dimethyl ether"
fn_propanol1: "1-propanol"
fn_propanol2: "2-propanol"
fn_mee: "methoxyethane"
:::

## What are isomers? {#step0 h2=h0t pre=1}

::: strings
nav0: "Definition"
:::

::: html step0-1
k0: "Definition"
:::

**Isomers are compounds with the same molecular formula but different structures.** They are different substances, so their melting points, boiling points and chemistry can differ. The simplest alkane example is C₄H₁₀, which is either butane or 2-methylpropane. {#x0p1 .explain}

A **molecular formula** ([[molecules-atoms#step0|molecules and atoms]]) only says how many of each atom there are: C₄H₁₀ means 4 carbons and 10 hydrogens. It does not say how the atoms are joined, that is, the molecule’s **structure**. Carbon always makes 4 bonds and hydrogen makes 1, so the 4 carbons can form one chain (**butane**, or n-butane), or a chain of 3 with the fourth carbon hanging off the middle one (**2-methylpropane**, also called isobutane). A piece of carbon hanging off the main chain is a **branch**. A branch of one carbon, –CH₃, is called a **methyl group**, and the number in a name says which carbon of the main chain carries it: 2-methylpropane has a methyl group on carbon 2 of a three-carbon chain. The two boil at different temperatures: butane at −0.5 °C, 2-methylpropane at −11.7 °C (both are gases at room temperature). {#s0e .explain}

::: html step0-2
c0: "Ball-and-stick pictures of butane and 2-methylpropane with their boiling points"
lgC: "carbon C"
lgH: "hydrogen H"
lgRoom: "room temperature, 25 °C"
lgHl: "being counted / longest chain"
iso_butane: "butane"
iso_methylpropane: "2-methylpropane"
h0C: "Count carbons"
h0H: "Count hydrogens"
h0L: "Find the longest chain"
:::

What to try: press the three buttons in turn. Count carbons, then hydrogens, and check whether the two molecules have the same number lit up (the readout gives the counts). Then press “Find the longest chain” and see how many carbons form one unbroken chain in each. The two dots on the temperature axis at the bottom of the picture are their boiling points. {#s0hint .hint i18n=text}

## What are the types of isomers? {#step7 h2=h7t pre=1}

::: strings
nav7: "Types"
:::

::: html step7-1
k7: "Types"
:::

There are two big groups. **Structural (constitutional) isomers** have their atoms joined in a different order. **Stereoisomers** have the same order but a different arrangement in space (<a class="xlink" href="https://en.wikipedia.org/wiki/Isomer" rel="noopener">Wikipedia</a>, <a class="xlink" href="https://chem.libretexts.org/Bookshelves/Organic_Chemistry/Supplemental_Modules_(Organic_Chemistry)/Fundamentals/Isomerism_in_Organic_Compounds/Structural_Isomerism_in_Organic_Molecules" rel="noopener">LibreTexts</a>). {#x7p1 .explain}

::: html step7-2
x7t2r0a: "Type"
x7t2r0b: "What differs"
x7t2r0c: "Example"
x7t2r1a: "<a href='#step1'>Chain</a> (structural)"
x7t2r1b: "carbon skeleton"
x7t2r1c: "butane / 2-methylpropane"
x7t2r2a: "<a href='#step3'>Position</a> (structural)"
x7t2r2b: "which carbon carries the group"
x7t2r2c: "1-propanol / 2-propanol"
x7t2r3a: "<a href='#step3'>Functional group</a> (structural)"
x7t2r3b: "kind of functional group"
x7t2r3c: "ethanol / dimethyl ether; propanal / propanone"
x7t2r4a: "<a href='#step4'>Cis–trans</a> (stereo)"
x7t2r4b: "same or opposite side of a double bond"
x7t2r4c: "cis- / trans-2-butene"
x7t2r5a: "<a href='#step9'>Enantiomers</a> (stereo)"
x7t2r5b: "mirror images that cannot be superimposed"
x7t2r5c: "the two mirror forms of CHFClBr"
:::

## How can you tell if two structures are isomers? {#step2 h2=h2t pre=1}

::: strings
nav2: "Same or not"
:::

::: html step2-1
k2: "Same or not"
:::

::: html step2-2
x2l1i0: "<strong>Count the atoms.</strong> If the molecular formulas differ, they are not isomers."
x2l1i1: "<strong>Compare the connections.</strong> Find the longest chain, number it from the end nearer a branch (or nearer the functional group, if there is one), and compare where the branches and groups sit. If everything matches, it is one molecule drawn twice."
x2l1i2: "<strong>If the connections match, look at the shape.</strong> With a double bond, or a carbon carrying four different groups, they may still be stereoisomers."
:::

One molecule can be drawn in many ways. Here only the **carbon skeleton** is drawn: each dot is a carbon, each line a C–C bond, and hydrogens are left out (each carbon carries as many hydrogens as it has bonds to spare, so the skeleton fixes where they go). Flipping the skeleton, bending the chain, or choosing a different chain to draw across the page only changes the drawing. If “which carbon is bonded to which” is exactly the same, it is the same molecule. A useful check is the **longest chain** (the most carbons joined end to end) and which carbon of it each branch is attached to. Each question picks two drawings at random from the isomers with one carbon count; drawings A and B may be two ways of drawing one molecule. {#s1e .explain}

::: html step2-3
c1: "Two carbon-skeleton drawings, A and B"
n1: "Carbons"
same: "Same molecule"
diff: "Different molecules"
next: "Next question"
resetScore: "Start over"
:::

What to try: don’t press a button straight away. In each drawing find the longest run of carbons and count it; then see which carbon of that chain each branch sits on (counting from the end nearer the branch). Only if both match is it the same molecule. After you answer, the readout names both drawings; “Next question” moves on, and changing the carbon count restarts at question 1. {#s1hint .hint i18n=text}

## How many isomers does each alkane have? {#step1 h2=h1t pre=1}

::: strings
nav1: "How many"
:::

::: html step1-1
k1: "How many"
:::

**C₄H₁₀ has 2, C₅H₁₂ has 3, C₆H₁₄ has 5, C₇H₁₆ has 9 and C₈H₁₈ has 18.** These are structural isomers, with mirror images not counted separately, and they agree with <a class="xlink" href="https://oeis.org/A000602" rel="noopener">OEIS A000602</a>. {#x1p1 .explain}

::: html step1-2
x1t2r0a: "Carbons"
x1t2r0b: "Formula"
x1t2r0c: "Isomers"
x1t2r1b: "CH₄, C₂H₆, C₃H₈"
x1t2r1c: "1 each"
:::

The page lists by computer every carbon skeleton of the alkanes with n carbons (only C–C single bonds, no rings, formula CₙH₂ₙ₊₂). Start from every skeleton with n − 1 carbons, attach a new carbon to every carbon that still has fewer than 4 bonds, then throw out duplicates. Same connections count as the same molecule. In practice the program starts from the carbon at the very middle of the skeleton and writes each branch as a string of brackets in a fixed order; two skeletons count as one only if they give the same string. The gallery below draws every skeleton for n carbons; the bar chart at the bottom records the count for each n. {#s2e .explain}

::: html step1-3
c2: "Gallery of carbon skeletons and a bar chart of counts"
n2: "number of carbons n"
q2: "Think: how many of the 5 isomers of C₆H₁₄ have a longest chain of exactly 4 carbons? (Drag n to 6 and look at the gallery.)"
q2a: "1"
q2b: "2"
q2c: "3"
check: "Check"
:::

What to try: drag n from 1 to 8. Up to n = 3 there is a single skeleton: wherever the last carbon was attached, the result is the same. Branches appear at n = 4, and the counts 1, 1, 1, 2, 3, 5, 9, 18 grow faster and faster; the same model gives 35 for n = 9 and 75 for n = 10 (the gallery stops at 8). Each n you look at adds a bar to the chart. {#s2hint .hint i18n=text}

## Worked examples: writing out every isomer {#step8 h2=h8t pre=1}

::: strings
nav8: "Examples"
:::

::: html step8-1
k8: "Examples"
:::

::: html step8-2
x8l1i0: "<strong>C₅H₁₂.</strong> Shorten the main chain step by step. Five carbons: pentane (n-pentane). Four plus one methyl, which must go on an inner carbon: 2-methylbutane (isopentane). Three plus two methyls, both on the middle carbon: 2,2-dimethylpropane (neopentane). <strong>3 isomers</strong>."
x8l1i1: "<strong>Is “4-methylpentane” a new one?</strong> No. Counted from the other end the methyl is on carbon 2, so it is 2-methylpentane."
x8l1i2: "<strong>How many for C₄H₁₀O?</strong> Alcohols: –OH has 2 places on the butane skeleton and 2 on the 2-methylpropane skeleton, so 4. Ethers: the carbons on each side of the oxygen can be 1 + 3 (the 3 can be straight or branched, so 2) or 2 + 2, so 3. <strong>7 in all</strong>, not counting mirror images."
x8l1i3: "<strong>Does 2-methyl-2-butene have cis and trans forms?</strong> No. One double-bond carbon carries two identical methyl groups, so swapping them changes nothing. Each double-bond carbon must carry two different groups."
:::

## Why do branched isomers have lower boiling points? {#step6 h2=h6t pre=1}

::: strings
nav6: "Boiling points"
:::

::: html step6-1
k6: "Boiling points"
:::

Branched molecules are more compact and touch each other over a smaller area, so **the attraction between them is weaker** and they boil more easily. The three isomers of pentane show it best: 36.1 °C, 27.7 °C and 9.5 °C. It is a trend, with exceptions. {#x6p1 .explain}

To boil, molecules in a liquid must break free of their attraction to each other. Between alkane molecules there are only weak **van der Waals forces** (attractions between molecules that are stronger the closer they get and the more surface they share). How can “compact” be put into one number? Here we use the **Wiener index W**: for every pair of carbons in the skeleton, count the bonds between them, and add it all up. The more compact the molecule, the closer its carbons sit, and the smaller W. In the plot below, W runs across, boiling point runs up, and each dot is one isomer. {#s3e .explain}

::: html step6-2
c3: "The selected isomer’s skeleton, and a scatter plot of boiling point against Wiener index"
lgIso: "each isomer in this group"
lgSel: "currently selected"
:::

What to try: choose C₅H₁₂ and click its three isomers in turn. W falls from 20 to 16 and the boiling point from 36.1 °C to 9.5 °C; on the plot the three dots climb from lower left to upper right. Then choose C₆H₁₄: broadly, smaller W still means a lower boiling point, but 3-methylpentane (W = 31) boils higher than 2-methylpentane (W = 32), the only exception among this group’s 10 pairs. C₇H₁₆ has more exceptions (8 of 34 pairs). W is only a rough measure of compactness, and other details of shape also affect boiling, so this is a trend, not a law. {#s3hint .hint i18n=text}

## What are functional group isomers? Ethanol and dimethyl ether {#step3 h2=h3t pre=1}

::: strings
nav3: "Functional groups"
:::

::: html step3-1
k3: "Functional groups"
:::

They share a formula but belong to **different families of compounds**. Ethanol and dimethyl ether are both C₂H₆O, yet ethanol boils at 78.4 °C and dimethyl ether at −24 °C, because only ethanol molecules can hydrogen-bond to each other. {#x3p1 .explain}

The group of atoms in a molecule that sets the main behaviour of a family of compounds is called a **functional group**. If the oxygen of C₂H₆O sits at the end of the carbon chain carrying its own hydrogen, it forms –OH (a **hydroxyl group**), and the compound is an **alcohol**, such as ethanol. If the oxygen sits between two carbons (C–O–C), the compound is an **ether**, such as dimethyl ether. Isomers with different functional groups are **functional-group isomers**. In an alcohol, the hydrogen on O–H is attracted to the oxygen of a neighbouring molecule, forming a **hydrogen bond**, much stronger than the van der Waals forces between alkanes ([[particles-states#step4|States of matter: in boiling, particles break free of their mutual attraction]]). An ether has no O–H, so its molecules cannot hydrogen-bond to each other this way. {#s4e .explain}

::: html step3-2
c4: "Ball-and-stick picture of the selected molecule and a bar chart of the five boiling points"
lgO: "oxygen O"
lgOH: "H on O–H (can hydrogen-bond)"
lgAlc: "alcohol (has O–H)"
lgEth: "ether (no O–H)"
:::

What to try: click ethanol, then dimethyl ether. Both formulas, counted from the structure, are C₂H₆O; ethanol’s O–H hydrogen is ringed in cyan and dimethyl ether has none; in the bar chart their boiling points are about 100 °C apart. Then look at the three C₃H₈O molecules: both alcohols (1-propanol and 2-propanol) boil far higher than methoxyethane. Between the two alcohols, 2-propanol, with the hydroxyl in the middle of the chain, is more compact and boils a little lower, matching the trend that more compact molecules boil lower. {#s4hint .hint i18n=text}

## What are cis–trans isomers, and why do they need a double bond? {#step4 h2=h4t pre=1}

::: strings
nav4: "Cis and trans"
:::

::: html step4-1
k4: "Cis and trans"
:::

Two matching groups on the **same side of a double bond are cis; on opposite sides, trans**. Rings cannot turn freely either, so they can also have cis and trans forms. {#x4p1 .explain}

Compare butane with 2-butene (CH₃–CH=CH–CH₃). If the bond between the two middle carbons is a **single bond**, the ends can rotate around it. The shapes this produces are called **conformations**; at room temperature molecules switch between them constantly, and they do not count as different molecules. A **double bond** has, besides an ordinary bond, a second bond (a π bond) that needs both ends held in one plane; turning means breaking it, which costs a great deal of energy. So 2-butene with both CH₃ groups on the same side, **cis** (boiling point 3.7 °C), and on opposite sides, **trans** (0.9 °C), cannot turn into each other: they are two substances. This is **cis–trans isomerism**. The upper picture shows the molecule from the side, with the middle bond lying across the page (the rotating end is drawn larger as it swings towards you); the lower graph is the energy for each rotation angle θ. θ = 0° means the two CH₃ groups are on the same side. {#s5e .explain}

::: html step4-2
c5: "Side view of a molecule turning about its middle bond, with an energy curve"
lgCH3: "carbon of an end CH₃"
lgCurve: "energy curve (teaching fit)"
lgTried: "angles tried"
lgNow5: "current angle"
lgRT: "thermal energy scale RT"
b5s: "Single bond: butane"
b5d: "Double bond: 2-butene"
th5: "rotation about the middle bond θ (°)"
:::

What to try: choose “Single bond: butane” and drag θ from 0° to 360°. In the side view the right-hand CH₃ swings once round the middle bond; the curve below peaks at only 19 kJ/mol, a few times the dashed RT line. Then choose “Double bond: 2-butene” and repeat: the energy axis stretches to 300 kJ/mol, and at 90° the energy is about 267 kJ/mol, over a hundred times RT. The curves are teaching fits that keep only the key heights (butane: 19 on the same side, 3.8 at 60°, 0 opposite; 2-butene: about 265 to break the π bond, cis about 4 above trans), in energy per mole of molecules. {#s5hint .hint i18n=text}

## Common questions about isomers {#step9 h2=h9t pre=1}

::: strings
nav9: "Q&A"
:::

::: html step9-1
k9: "Questions"
:::

What is the difference between isomers, isotopes, allotropes and homologues? {#x9h1 .sub tag=h3 i18n=text}

::: html step9-2
x9t2r0a: "Term"
x9t2r0b: "What is the same"
x9t2r0c: "What differs"
x9t2r0d: "Example"
x9t2r1a: "Isomers"
x9t2r1b: "molecular formula"
x9t2r1c: "structure"
x9t2r1d: "butane / 2-methylpropane"
x9t2r2a: "Isotopes"
x9t2r2b: "number of protons"
x9t2r2c: "number of neutrons"
x9t2r2d: "carbon-12 / carbon-14"
x9t2r3a: "Allotropes"
x9t2r3b: "element"
x9t2r3c: "how the atoms are arranged"
x9t2r3d: "diamond / graphite"
x9t2r4a: "Homologues"
x9t2r4b: "similar structure"
x9t2r4c: "differ by one or more CH₂"
x9t2r4d: "methane / ethane"
:::

Do isomers have the same chemical properties? {#x9h3 .sub tag=h3 i18n=text}

Not always. They are similar when only the branching differs and very different when the functional group does: ethanol reacts with sodium to give hydrogen, and dimethyl ether does not. Mirror-image isomers (enantiomers) share properties such as boiling point but can act differently in living things. {#x9p4 .explain}

Do shapes made by turning a single bond count as isomers? {#x9h5 .sub tag=h3 i18n=text}

Not usually. They are conformations: at room temperature they keep changing into one another and cannot be separated. {#x9p6 .explain}

Does C₇H₁₆ have 9 isomers or 11? {#x9h7 .sub tag=h3 i18n=text}

It has 9 structural isomers. Two of them, 3-methylhexane and 2,3-dimethylpentane, each exist as a pair of mirror images, so counting those separately gives 11. Unless a question says otherwise, the answer is 9. {#x9p8 .explain}

Do isomers matter in real life? {#x9h9 .sub tag=h3 i18n=text}

Yes. Cisplatin is a cancer drug, while transplatin, with exactly the same atoms, has no useful effect as a medicine (<a class="xlink" href="https://en.wikipedia.org/wiki/Isomer" rel="noopener">Wikipedia</a>). For how molecules get their shapes, see [[molecular-shapes#step2|molecular shapes]]. {#x9p10 .explain}

## Summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "Compounds with the same molecular formula but different structures are <strong>isomers</strong>, and they are different substances. To tell them apart, check which atom is joined to which, not how the drawing looks. The number of isomers climbs faster and faster as carbons are added. Branched molecules are more compact and mostly boil lower. A different functional group matters more: alcohols can hydrogen-bond, so they boil far higher than ethers with the same formula. A double bond cannot turn, so cis and trans are two substances."
formula: "Isomers: same molecular formula, different structure (connections or arrangement in space)\nAlkanes CₙH₂ₙ₊₂: skeleton counts for n = 1…8 are 1, 1, 1, 2, 3, 5, 9, 18\nsmaller W (more compact) → broadly lower boiling point"
boundary: "Scope: the skeleton gallery counts only the carbon skeletons of open-chain alkanes; it leaves out rings, double-bond position isomers and chirality (mirror-image isomers), so it counts constitutional isomers. Boiling points are rounded handbook values at 1 atm. The Wiener index is only a rough compactness measure, and the boiling-point plot shows its exceptions. The energy curves for turning a bond are teaching fits that keep only a few key heights, not exact calculations; e^(−E/RT) indicates an order of magnitude only."
linksTitle: "Where to go next"
lk1: "→ Molecular shapes, why carbon’s four bonds point to the corners of a tetrahedron"
lk2: "→ States of matter, how particles break free of each other when a liquid boils"
lk3: "→ Activation energy, only a small, high-energy fraction of molecules gets over an energy peak"
:::
