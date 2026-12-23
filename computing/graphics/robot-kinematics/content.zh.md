---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
机器人学 · 几何与灵活性 {#eyebrow .eyebrow i18n=text}
:::

# 高阶机器人学：从角度到末端 {#title}

::: prose page-2
把关节角度、末端位置和局部速度放进同一条因果链：**正运动学**向前算位置，**逆运动学**反推角度，**Jacobian**告诉你哪里会失去灵活性。 {#tagline .tagline}
:::

::: strings
nav0: 0 正运动学
nav1: 1 逆运动学
nav2: 2 Jacobian
nav3: 3 收束
:::

::: prose step0
第 0 步 · 正运动学 {#s0k .step-kicker i18n=text}
:::

## 两个角度如何决定末端位置？ {#s0t}

::: prose step0-2
二连杆平面机械臂的末端位置由两段向量相加：**x=l₁cosθ₁+l₂cos(θ₁+θ₂)**，**y=l₁sinθ₁+l₂sin(θ₁+θ₂)**。拖动连杆长度和关节角度，看末端如何移动。 {#s0e .explain}
:::

::: strings
l1: 连杆 1 长度 l₁
l2: 连杆 2 长度 l₂
theta1: 关节角 θ₁
theta2: 相对角 θ₂
:::

::: prose step0-3
θ₂ 是第二段相对第一段的角度；末端朝向是 θ₁+θ₂。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 逆运动学 {#s1k .step-kicker i18n=text}
:::

## 给定目标，反推一组关节角 {#s1t}

::: prose step1-2
逆运动学把目标点 (x,y) 反过来变成 θ₁、θ₂。目标必须落在环形工作空间内；同一个点通常有“肘上/肘下”两组解。 {#s1e .explain}
:::

::: strings
targetX: 目标 x
targetY: 目标 y
elbow: 肘部构型
up: 肘上
down: 肘下
:::

::: prose step1-3
不可达目标会明确显示；机器人不会悄悄把目标夹到别处。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · Jacobian {#s2k .step-kicker i18n=text}
:::

## 局部速度：哪些方向还能灵活移动？ {#s2t}

::: prose step2-2
Jacobian 把关节速度映射成末端速度。对二连杆臂，**det(J)=l₁l₂sinθ₂**；当两杆几乎共线时，行列式接近 0，某些方向的控制能力会塌缩。 {#s2e .explain}
:::

::: strings
jacTheta1: 分析角 θ₁
jacTheta2: 分析角 θ₂
:::

::: prose step2-3
奇异位形不是“坏掉”，而是局部几何告诉你：某个方向需要极大的关节速度才能追上。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把机器人读成三条可迁移规则 {#s3t}

::: prose step3-2
先用正运动学正向验证位置，再用逆运动学选择可行构型，最后用 Jacobian 检查局部灵活性。真实机器人还要加入动力学、碰撞、关节限位和控制延迟。 {#s3e .explain}
:::

::: strings
rule1: 位置
rule1v: 向量相加
rule2: 目标
rule2v: 可达性 + 构型
rule3: 灵活性
rule3v: det(J) ≠ 0
:::

::: prose step3-3
两连杆几乎完全伸直时，最直接的几何警报是： {#quizQ i18n=text}
:::

::: strings
quizA: 可达工作空间消失
quizB: Jacobian 行列式接近 0
quizC: 所有关节角都变成 0
foot: 双语交互切片 · 高阶机器人学
good: 答对：共线让 sinθ₂ 接近 0，局部速度映射变得病态。
bad: 回到 Jacobian：det(J)=l₁l₂sinθ₂；共线时 sinθ₂≈0。
:::
