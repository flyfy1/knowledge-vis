---
lang: en
---

::: strings
back: ← Knowledge index
:::

::: prose page
ROBOTICS · GEOMETRY & MOBILITY {#eyebrow .eyebrow i18n=text}
:::

# Advanced Robotics: From Angles to the End Effector {#title}

::: prose page-2
Put joint angles, end-effector position and local velocity on one causal chain: **forward kinematics** computes position, **inverse kinematics** finds angles, and the **Jacobian** shows where mobility collapses. {#tagline .tagline}
:::

::: strings
nav0: 0 Forward kinematics
nav1: 1 Inverse kinematics
nav2: 2 Jacobian
nav3: 3 Synthesis
:::

::: prose step0
STEP 0 · FORWARD KINEMATICS {#s0k .step-kicker i18n=text}
:::

## How do two angles locate the end effector? {#s0t}

::: prose step0-2
For a planar two-link arm, endpoint vectors add: **x=l₁cosθ₁+l₂cos(θ₁+θ₂)**, **y=l₁sinθ₁+l₂sin(θ₁+θ₂)**. Move link lengths and joint angles to see the endpoint move. {#s0e .explain}
:::

::: strings
l1: link 1 length l₁
l2: link 2 length l₂
theta1: joint angle θ₁
theta2: relative angle θ₂
:::

::: prose step0-3
θ₂ is relative to link 1; the end-effector heading is θ₁+θ₂. {#s0hint .hint i18n=text}
:::

::: prose step1
STEP 1 · INVERSE KINEMATICS {#s1k .step-kicker i18n=text}
:::

## Given a target, find one joint configuration {#s1t}

::: prose step1-2
Inverse kinematics turns a target point (x,y) back into θ₁ and θ₂. The target must lie inside the annular workspace; a point usually has elbow-up and elbow-down solutions. {#s1e .explain}
:::

::: strings
targetX: target x
targetY: target y
elbow: elbow configuration
up: elbow up
down: elbow down
:::

::: prose step1-3
Unreachable targets are shown explicitly; the robot never silently moves the target. {#s1hint .hint i18n=text}
:::

::: prose step2
STEP 2 · JACOBIAN {#s2k .step-kicker i18n=text}
:::

## Local velocity: which directions remain mobile? {#s2t}

::: prose step2-2
The Jacobian maps joint velocity to endpoint velocity. For this arm, **det(J)=l₁l₂sinθ₂**; when the links align, the determinant nears zero and control authority collapses in one direction. {#s2e .explain}
:::

::: strings
jacTheta1: analysis angle θ₁
jacTheta2: analysis angle θ₂
:::

::: prose step2-3
A singularity is geometry speaking: a direction would require enormous joint speed to follow. {#s2hint .hint i18n=text}
:::

::: prose step3
STEP 3 · SYNTHESIS {#s3k .step-kicker i18n=text}
:::

## Read a robot through three transferable rules {#s3t}

::: prose step3-2
Verify position with forward kinematics, choose a reachable configuration with inverse kinematics, then inspect local mobility with the Jacobian. Real robots add dynamics, collisions, joint limits and control delay. {#s3e .explain}
:::

::: strings
rule1: position
rule1v: add vectors
rule2: target
rule2v: reachability + pose
rule3: mobility
rule3v: det(J) ≠ 0
:::

::: prose step3-3
When the two links are almost fully extended, the direct geometric warning is: {#quizQ i18n=text}
:::

::: strings
quizA: the workspace disappears
quizB: the Jacobian determinant nears 0
quizC: all joint angles become 0
foot: Bilingual interactive slice · Advanced Robotics
good: Correct: alignment makes sinθ₂ near 0 and the local velocity map ill-conditioned.
bad: Return to the Jacobian: det(J)=l₁l₂sinθ₂; alignment makes sinθ₂≈0.
:::
