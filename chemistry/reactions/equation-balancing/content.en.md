---
lang: en
---

::: strings
back: "← Knowledge Index"
navLabel: "Equation-balancing steps"
pageTitle: "How to Balance Chemical Equations"
tagline: "Here every element gets its own scale. Change the coefficients until all of them are level, and the equation is balanced."
foot: "How to Balance Chemical Equations · Built with Claude Code (written by claude-opus-5-5, merged and revised by claude-opus-5-6)"
docTitle: "How to Balance Chemical Equations: Steps and Examples"
category: "Chemistry"
stage: "Junior High"
langLabel: "Language"
minus: "Decrease the coefficient of {f}"
plusA: "Increase the coefficient of {f}"
cntItem: "{el}: left {L}, right {R}"
stOk: "Every scale is level: balanced, and in lowest whole numbers."
stOkNotMin: "Every scale is level, but the coefficients share a factor of {g}; divide them all by {g} for the simplest form."
stOkHalf: "Every scale is level, but there is half a molecule: multiply every coefficient by 2 to get an answer you can write down."
stBad: "Not level yet, {n} to go: {list}."
lgHalf: "dashed box = half a molecule (does not exist)"
hintFix: "Hint: look at {el} (left {L}, right {R}). Change the coefficient of {f} to {to}."
hintBoth: "Hint: look at {el} (left {L}, right {R}). Levelling only this scale would tip another one, so go for a number that suits both: change the coefficient of {f} to {to}."
hintLcm: "Hint: look at {el} (left {L}, right {R}). No single change fixes it: the molecules containing {el} hold {per} of it, so bring both sides to a common multiple (for example {lcm})."
hintDone: "Everything is balanced; no hint needed."
log: "Your moves ({n} so far): {list}"
logEmpty: "Your moves: nothing changed yet."
eqLine: "{el} scale: {text} → {lhs} = {rhs} {mark}"
solving: "Stage {k}/4: {what}"
r4: "Current coefficients a = {a}, b = {b}, c = {c}, d = {d}; greatest common factor {g}. {status}"
done: "Done list {k}/6: {list}"
doneNone: "Done list 0/6: nothing balanced yet."
:::

## How do you balance a chemical equation? {#step0 h2=h0t pre=1}

::: strings
nav0: "How to"
:::

::: html step0-1
k0: "How to"
:::

Count each kind of atom on both sides of the arrow, then **change only the numbers in front of the formulas (the coefficients)** until every count matches, and reduce to the lowest whole numbers. For example, H₂ + Cl₂ → HCl has 2 H and 2 Cl on the left but only 1 of each on the right. Written as **H₂ + Cl₂ → 2HCl**, both sides have 2 H and 2 Cl, so it is balanced. {#x0p1 .explain}

Five steps {#x0h2 .sub tag=h3 i18n=text}

::: html step0-2
x0l3i0: "Write the correct formula of every substance, and never touch the formulas again."
x0l3i1: "List the elements and count the atoms on each side: coefficient × subscript (the small number after a symbol)."
x0l3i2: "Start with the element found in the fewest substances; leave a lone element (O₂, H₂, Fe) for last."
x0l3i3: "If odd meets even, use the lowest common multiple, or write a half (such as 3.5 O₂) and then double every coefficient; both are shown below."
x0l3i4: "Reduce to the lowest whole-number ratio and count every element once more."
:::

Try it on the scales: hydrogen burns to make water {#x0h4 .sub tag=h3 i18n=text}

First, how an equation is written. A **chemical equation** describes a reaction with formulas: to the left of the arrow are the **reactants** (what you start with), to the right the **products** (what you end with). The small number at the lower right of a symbol is a **subscript**: how many of that atom are in one molecule. H₂O has 2 H and 1 O (a 1 is not written). The large number in front of a formula is a **coefficient**: how many of those molecules there are (again, 1 is not written). A reaction only rearranges atoms; none appear or vanish ([[mass-conservation#step1|Conservation of mass: break molecules into atoms and count]]). So each element must have the same number of atoms on both sides. Adjusting coefficients until they do is called **balancing**. The top of the picture shows the molecules, one ball per atom; underneath, each element has a scale, with that element’s atoms from the left side in the left pan and from the right side in the right pan. The scale tips towards the heavier side. {#s0e .explain}

::: html step0-3
cAria: "Molecule picture and one balance scale per element"
resetCoef: "Set all coefficients back to 1"
:::

What to try: before touching anything, read the two scales. H: left 2, right 2, level. O: left 2, right 1, tipped left. Raise the coefficient of H₂O to 2: the O scale levels, but H becomes left 2, right 4 and tips right. Now raise H₂ to 2 and both are level. Balancing often goes like this: fixing one scale upsets another, and you go back and forth a few times. {#s0hint .hint i18n=text}

## Why can you change coefficients but not subscripts? {#step6 h2=h6t pre=1}

::: strings
nav6: "Coefficients"
:::

::: html step6-1
k6: "Coefficients"
:::

When the oxygen is off, there are two “quick” fixes: put a 2 in front of H₂O, or change the subscript to make H₂O₂. Both make the oxygen count match. Which one is allowed? The key: **subscripts decide what the substance is**; **coefficients only decide how many**. Change a coefficient and water is still water, just two molecules of it. Change a subscript and H₂O₂ is a different substance, hydrogen peroxide (the antiseptic in a first-aid kit), which is not a product of this reaction at all. {#s1e .explain}

::: html step6-2
fixCoef: "Change a coefficient: write 2H₂O"
fixSub: "Change a subscript: write H₂O₂"
q1: "Think: in Fe + O₂ → Fe₂O₃ the oxygen is off (left 2, right 3). Which numbers level the oxygen without changing any formula?"
q1a: "2 in front of O₂, 1 in front of Fe₂O₃"
q1b: "3 in front of O₂, 2 in front of Fe₂O₃"
q1c: "2 in front of O₂, 3 in front of Fe₂O₃"
check: "Check"
:::

What to try: press each button and look at the product molecules in the picture. With the coefficient change it is still the water shape, one red ball between two white ones, just one more of them. With the subscript change the molecule has a new shape with two red balls joined. A level scale is necessary, but writing the right substances comes first. {#s1hint .hint i18n=text}

OpenStax Chemistry uses the same example: writing H₂O₂ in place of H₂O turns water into hydrogen peroxide (<a class="xlink" href="https://openstax.org/books/chemistry-2e/pages/4-1-writing-and-balancing-chemical-equations" rel="noopener">section 4.1</a>). {#x6p1 .explain}

::: strings
fb1ok: "Right: 3 × 2 = 6 on the left and 2 × 3 = 6 on the right. Now there are 4 Fe on the right, so Fe needs a 4. Balanced, this reaction is 4Fe + 3O₂ → 2Fe₂O₃."
fb1no: "Count again: O₂ holds 2 oxygen atoms and Fe₂O₃ holds 3. Multiply each by the number in front; both sides must give the same total."
r1coef: "Changing a coefficient: H₂ + O₂ → 2H₂O. Oxygen is level (left 2, right 2); hydrogen is now left 2, right 4, so H₂ still needs to become 2. But the product is still water, each molecule still 2 H and 1 O."
r1sub: "Changing a subscript: H₂ + O₂ → H₂O₂. Both scales are level (H 2 = 2, O 2 = 2), but this now says hydrogen and oxygen make hydrogen peroxide. It is no longer the reaction “hydrogen burns to make water”. The numbers match; the substance is wrong."
:::

## Which element first? Example: burning methane {#step1 h2=h1t pre=1}

::: strings
nav1: "What first"
:::

::: html step1-1
k1: "What first"
:::

Methane, the main part of natural gas, burns as CH₄ + O₂ → CO₂ + H₂O. All three elements, C, H and O, must balance. Where is the easiest place to start? A handy order: **first the elements that appear in the fewest substances, last the element that forms a substance on its own**. Here C appears only in CH₄ and CO₂, and H only in CH₄ and H₂O, so do those first. O appears in O₂, CO₂ and H₂O, but O₂ contains nothing else, so changing O₂ last cannot upset the C and H you have already levelled. This is a rule of thumb, not the only way; another order also works, it may just take more back-and-forth. {#s2e .explain}

::: html step1-2
hintBtn: "Hint for the next move"
:::

What to try: look at the C scale first (already level), then H: left 4, right 2, so make H₂O 2. Now O: the right side has 2 + 2 = 4 O, so make O₂ 2. If you get stuck, “Hint for the next move” points at the next unbalanced scale in the order above. The move list records every change, so you can look back and see which move levelled which scale. {#s2hint .hint i18n=text}

## What if one side is odd? Examples: ethane and rust {#step2 h2=h2t pre=1}

::: strings
nav2: "Odd counts"
:::

::: html step2-1
k2: "Odd counts"
:::

Method 1: write a half, then double everything {#x2h1 .sub tag=h3 i18n=text}

Ethane, C₂H₆, burns as C₂H₆ + O₂ → CO₂ + H₂O. Following the order from the last step, C needs 2 CO₂ and H needs 3 H₂O. That puts 2 × 2 + 3 = 7 O on the right, an odd number, yet each O₂ brings 2 O, so any number of O₂ gives an even count. One way out is to allow **half a molecule** for a moment: 3.5 O₂ makes the oxygen level. Real reactions have no half molecules, so finish by **multiplying every coefficient by 2** to get whole numbers. Multiplying all coefficients by the same number doubles both sides of every scale, so level scales stay level. In this step the coefficient buttons move in steps of 0.5. {#s3e .explain}

::: html step2-2
double: "Multiply every coefficient by 2"
:::

What to try: set CO₂ to 2 and H₂O to 3 and watch the C and H scales level. Then raise O₂ bit by bit to 3.5: the O scale levels too, but a half O₂ molecule appears in a dashed box. Press “Multiply every coefficient by 2”: the coefficients become 2, 7, 4, 6, the half molecule is gone, and all three scales stay level. {#s3hint .hint i18n=text}

Method 2: the lowest common multiple {#x2h2 .sub tag=h3 i18n=text}

Iron and oxygen make iron oxide, **Fe + O₂ → Fe₂O₃**. Oxygen comes in twos on the left and threes on the right. The lowest common multiple of 2 and 3 is 6, so aim for 6 O on each side. {#x2p3 .explain}

::: html step2-3
x2t4r0a: "What you do"
x2t4r0b: "Equation"
x2t4r1a: "start"
x2t4r2a: "6 O on each side"
x2t4r3a: "then the lone Fe"
:::

## Can you calculate the coefficients? Example: propane {#step3 h2=h3t pre=1}

::: strings
nav3: "Algebra"
:::

::: html step3-1
k3: "Algebra"
:::

Propane, the fuel in gas cylinders, burns as C₃H₈ + O₂ → CO₂ + H₂O. The coefficients can be calculated like a maths problem. Use letters for them: a C₃H₈ + b O₂ → c CO₂ + d H₂O. Each level scale is one equation: atoms on the left = atoms on the right. Three elements give the three equations listed below. With four unknowns and three equations, set a = 1 and solve one equation at a time: the C scale gives c, the H scale gives d, and finally the O scale gives b. Multiplying every coefficient by the same number still satisfies the equations, so there are endless answers, all whole-number multiples of the **lowest whole-number ratio** (coefficients with no common factor bigger than 1). By convention the equation is written with that simplest set. {#s4e .explain}

::: html step3-2
solve: "Set a = 1 and solve in turn"
reduce: "Reduce to simplest"
:::

What to try: press “Set a = 1 and solve in turn” and watch the coefficients fill in the order a → c → d → b, each one after a ticking its equation. Then press “Multiply every coefficient by 2”: 2, 10, 6, 8 also satisfies all three equations, and the readout shows a common factor of 2. “Reduce to simplest” takes you back to 1, 5, 3, 4. This page had a computer try every combination from 1 to 12: only 1, 5, 3, 4 and 2, 10, 6, 8 balance propane burning, the simplest ratio and its double. {#s4hint .hint i18n=text}

::: strings
solveA: "set a = 1"
solveB: "the O scale 2b = 2c + d gives b = 5"
solveC: "the C scale 3a = c gives c = 3"
solveD: "the H scale 8a = 2d gives d = 4"
:::

## Practice: how many of these six can you balance? {#step4 h2=h4t pre=1}

::: strings
nav4: "Practice"
:::

::: html step4-1
k4: "Practice"
:::

Pick a reaction and use − / + to adjust the coefficients until every scale is level and the numbers are in lowest terms; it then goes on your done list. Tools you have: start with the elements in the fewest substances; when odd and even clash, bring both sides to the lowest common multiple; when needed, write one equation per element and solve. Note that substances such as Fe₂O₃, MgO and KCl are not made of molecules; the picture draws one formula unit as a cluster only to make the atoms easy to count. {#s5e .explain}

::: html step4-2
:::

What to try: warm up with “Making ammonia”, then take on “Heating potassium chlorate” (oxygen is 3 against 2, so aim for 6) and “Aluminium + hydrochloric acid” (chlorine is 1 against 3, hydrogen 1 against 2). Switching reactions resets the current coefficients to 1; finished reactions stay on the done list. “Hint for the next move” only points at one unbalanced scale and one possible change; it does not give the answer away. {#s5hint .hint i18n=text}

::: strings
rx_ammonia: "Making ammonia"
rx_magnesium: "Burning magnesium"
rx_chlorate: "Heating potassium chlorate"
rx_iron: "Smelting iron"
rx_lime: "Slaked lime + hydrochloric acid"
rx_aluminium: "Aluminium + hydrochloric acid"
:::

## Common equations and questions {#step7 h2=h7t pre=1}

::: strings
nav7: "Q&A"
:::

::: html step7-1
k7: "Reference"
:::

Balanced equations you will meet often {#x7h1 .sub tag=h3 i18n=text}

::: html step7-2
x7t2r0a: "Reaction"
x7t2r0b: "Balanced"
x7t2r0c: "Ratio"
x7t2r1a: "Photosynthesis"
x7t2r2a: "Burning ethanol"
x7t2r3a: "Burning octane (in petrol)"
x7t2r4a: "Hydrogen peroxide breaking down"
x7t2r5a: "Limestone + hydrochloric acid"
x7t2r6a: "Sodium hydroxide + sulfuric acid"
:::

What do the coefficients mean? Are they a ratio of masses? {#x7h3 .sub tag=h3 i18n=text}

No. They are a ratio of **numbers of particles**, and so of moles. 2H₂ + O₂ → 2H₂O means 2 H₂ for every 1 O₂; by mass that is 4 g of hydrogen to 32 g of oxygen, or 1 : 8, making 36 g of water. The total mass is the same before and after; see [[mass-conservation#step2|conservation of mass]]. {#x7p4 .explain}

Can a coefficient be a fraction? {#x7h5 .sub tag=h3 i18n=text}

While you work, yes, and it even makes sense in moles (half a mole of O₂ is real). An ordinary chemical equation is written with the lowest whole numbers by convention. {#x7p6 .explain}

Must the number of molecules match too? {#x7h7 .sub tag=h3 i18n=text}

No, only the atoms must match. 2H₂ + O₂ → 2H₂O has 3 molecules on the left and 2 on the right. {#x7p8 .explain}

How do you balance an ionic equation? {#x7h9 .sub tag=h3 i18n=text}

The **charge** must match as well as the atoms. In Cu + Ag⁺ → Cu²⁺ + Ag the atoms already match, but the charge is +1 on the left and +2 on the right. **Cu + 2Ag⁺ → Cu²⁺ + 2Ag** balances both. {#x7p10 .explain}

If it balances, does the reaction happen? {#x7h11 .sub tag=h3 i18n=text}

Not necessarily. Balancing only says the atoms add up. How fast a reaction goes depends on its [[activation-energy|activation energy]], and how far it goes is a question of [[chemical-equilibrium#step0|chemical equilibrium]]. {#x7p12 .explain}

## Summary {#step5 h2=h5t pre=1}

::: strings
nav5: "Summary"
:::

::: html step5-1
k5: "Summary"
:::

::: html step5-2
s6fin: "<strong>Count atoms</strong>: each element needs the same number on both sides of the arrow. <strong>Change coefficients only</strong>: a new subscript is a new substance. <strong>Order</strong>: start with the elements in the fewest substances, and leave a lone element such as O₂ for last. <strong>Odd number in the way</strong>: level it with half a molecule and double everything, or go straight to the lowest common multiple. <strong>To calculate it</strong>: write one equation per element and set one coefficient to 1. <strong>Finish</strong>: reduce to the lowest whole-number ratio and count once more."
formula: "For every element: atoms on the left = atoms on the right\natoms = coefficient × subscript (summed over substances)\nwrite the lowest whole-number ratio"
boundary: "Scope: the pictures and hints count atoms only. They leave out charge in ionic equations, state symbols (gas, precipitate and so on) and conditions (ignition, heat, catalysts). A balanced equation says atoms are conserved; it does not say whether the reaction happens, how fast, or whether it goes to completion. The hints and the “only two sets” result come from trying every coefficient from 1 to 12."
linksTitle: "Where to go next"
lk1: "→ Conservation of mass: once the atoms match, the masses before and after match too"
lk2: "→ Molecules and atoms: an atom ledger tells physical change from chemical change"
lk3: "→ The fire triangle: the three things the burning reactions on this page need"
:::
