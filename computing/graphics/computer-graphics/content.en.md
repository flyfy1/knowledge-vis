---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
COMPUTER GRAPHICS · TRANSFORM, PIXEL, LIGHT {#eyebrow .eyebrow i18n=text}
:::

# Computer Graphics: From Coordinates to Light {#title}

::: prose page-2
A rendered image is a pipeline: transform coordinates, discretise geometry into pixels, then use a lighting model to colour the surface. {#tagline .tagline}
:::

::: strings
nav0: 0 Coordinate transform
nav1: 1 Rasterize
nav2: 2 Lighting
nav3: 3 Synthesis
:::

::: prose step0
STEP 0 · TRANSFORM {#s0k .step-kicker i18n=text}
:::

## Matrices move geometry onto the screen {#s0t}

::: prose step0-2
A point rotated and scaled is still the same geometric point in a new coordinate frame. Drag angle and scale to move the basis vectors and point together. {#s0e .explain}
:::

::: strings
angle: rotation angle
scale: scale %
:::

::: prose step0-3
The graphics pipeline handles geometry before pixels; a matrix writes that relationship as a computable rule. {#s0hint .hint i18n=text}
:::

::: prose step1
STEP 1 · RASTERIZE {#s1k .step-kicker i18n=text}
:::

## How does a continuous line land on discrete pixels? {#s1t}

::: prose step1-2
Rasterization chooses which pixels sit closest to an ideal line. This integer stepping model makes the path depend on slope and grid cells. {#s1e .explain}
:::

::: strings
xEnd: end x
yEnd: end y
:::

::: prose step1-3
Pixels are not tiny continuous lines: discretization creates jaggies, so real renderers add antialiasing. {#s1hint .hint i18n=text}
:::

::: prose step2
STEP 2 · LIGHTING {#s2k .step-kicker i18n=text}
:::

## A dot product turns direction into brightness {#s2t}

::: prose step2-2
Diffuse brightness is **max(0, n·ℓ)** times material albedo. A normal facing away from the light does not glow because a formula says so. {#s2e .explain}
:::

::: strings
normal: surface normal angle
light: light angle
albedo: albedo %
:::

::: prose step2-3
Teaching model only: no shadows, indirect light, specular highlights or full ray tracing. {#s2hint .hint i18n=text}
:::

::: prose step3
STEP 3 · SYNTHESIS {#s3k .step-kicker i18n=text}
:::

## Turn the graphics pipeline into one rule {#s3t}

::: prose step3-2
Transform vertices, discretise continuous geometry into pixels, then compute colour from normals, light and material. Each layer owns one problem. {#s3e .explain}
:::

::: strings
rule1: geometry
rule1v: matrix transform
rule2: discrete
rule2v: pixel coverage
rule3: appearance
rule3v: lighting model
:::

::: prose step3-3
If the normal/light angle is over 90°, the diffuse term should: {#quizQ i18n=text}
:::

::: strings
quizA: become negative brightness
quizB: be clamped to 0
quizC: automatically double
foot: Bilingual interactive slice · Computer Graphics
good: Correct: max(0, n·ℓ) clamps the negative back-facing value.
bad: Return to Step 2: diffuse brightness cannot be negative; back-facing is 0.
:::
