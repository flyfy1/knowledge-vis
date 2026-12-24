---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
MATERIALS SCIENCE · DEFORMATION LEDGER {#eyebrow .eyebrow i18n=text}
:::

# Materials Science: When Stress Becomes Fracture {#title}

::: prose page-2
Drag one stress–strain curve: read **elasticity**, then **yield and plasticity**, and finally use the **toughness** area. {#tagline .tagline}
:::

::: strings
nav0: 0 Draw the curve
nav1: 1 Yield & plasticity
nav2: 2 Toughness
nav3: 3 Design choice
nav4: 4 Boundaries
:::

::: prose step0
Step 0 · Draw the curve {#s0k .step-kicker i18n=text}
:::

## Materials are not just “hard” or “soft” {#s0t}

::: prose step0-2
Stress is force per area; **strain** is relative extension. Young’s modulus E is the starting slope: the part that returns after release is elastic deformation. {#s0e .explain}
:::

::: strings
material: material
strain: strain ε
:::

::: prose step0-3
At the same strain, a larger E needs more stress; x is dimensionless strain and y is MPa. {#s0hint .hint i18n=text}
:::

::: prose step1
Step 1 · After yield {#s1k .step-kicker i18n=text}
:::

## Past yield, deformation is no longer fully reversible {#s1t}

::: prose step1-2
The yield point separates mechanisms: elastic energy storage first, then plastic deformation. Pull farther and the curve necks before fracture. How tough a plastic is depends on how long its chains are; see [[what-plastic-is#ch3|What Is Plastic Made Of?, chapter 3]]. Earthquake-resistant buildings rely on steel yielding to use up energy; see [[how-buildings-survive-earthquakes#ch4|How Do Buildings Withstand Earthquakes?, chapter 4]]. For how much pressure a thin popcorn hull can hold, see [[why-popcorn-pops#ch9|Why Does Popcorn Pop?, chapter 9]]. A crease stays in paper because the sheet was bent past its yield point; see [[how-paper-folds#ch4|How Many Times Can You Fold a Piece of Paper?, chapter 4]]. {#s1e .explain}
:::

::: strings
area: cross-section A (mm²)
:::

::: prose step1-3
At the same stress, a larger area needs more total force: F = σA. The material curve stays separate from specimen size. {#s1hint .hint i18n=text}
:::

::: prose step2
Step 2 · Read toughness {#s2k .step-kicker i18n=text}
:::

## The area under the curve is energy density before fracture {#s2t}

::: prose step2-2
Toughness integrates stress up to fracture strain. It combines how much stress a material carries with how far it can deform. {#s2e .explain}
:::

::: prose step2-3
The area is shown in MJ/m³: an ideal uniaxial tension model, not whole-structure impact energy. {#s2hint .hint i18n=text}
:::

::: prose step3
Step 3 · Design choice {#s3k .step-kicker i18n=text}
:::

## Choose a material by the failure you fear {#s3t}

::: prose step3-2
High strength is not the same as high toughness. A brittle material can snap at high stress; a ductile one yields first and gives visible warning. The same plastic, printed layer by layer, breaks more easily when pulled apart between the layers; see [[why-3d-prints-fail#ch3|How 3D Printing Works, and Why Prints Fail, chapter 3]]. {#s3e .explain}
:::

::: strings
rule1: Young’s modulus
rule1v: starting slope
rule2: yield strain
rule2v: permanent strain begins
rule3: toughness
rule3v: area under curve
:::

::: prose step3-3
If a structure must absorb more deformation energy, the relevant metric is: {#quizQ i18n=text}
:::

::: strings
quizA: only Young’s modulus E
quizB: the pre-fracture toughness area
quizC: only the material color
:::

::: prose step4
Step 4 · Model boundaries {#s4k .step-kicker i18n=text}
:::

## A curve is a model, not a material identity card {#s4t}

::: prose step4-2
This page uses piecewise ideal curves for linear elasticity, yield, hardening, necking and fracture. Real materials also depend on temperature, strain rate, defects, processing history and multiaxial stress. {#s4e .explain}

Scope: quasi-static uniaxial tension, uniform specimen and engineering stress–strain; not a material standard or structural safety certification. {#boundary .readout}
:::

::: strings
foot: Bilingual interactive slice · Materials Science
good: Correct: toughness contains both stress level and the strain range before fracture.
bad: Return to Step 2: energy density is the whole area, not one slope.
:::
