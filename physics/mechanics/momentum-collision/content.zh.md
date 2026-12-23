---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
力学 · 账本视角 {#eyebrow .eyebrow i18n=text}
:::

# 动量与碰撞：速度不是全部 {#title}

::: prose page-2
把质量、速度、力和时间放进同一条因果链：**动量**是运动的账，**冲量**是改账的方法，碰撞只是两本账交换的瞬间。 {#tagline .tagline}
:::

::: strings
nav0: 0 动量账本
nav1: 1 冲量改账
nav2: 2 碰撞交换
nav3: 3 安全停下
nav4: 4 收束
:::

::: prose step0
第 0 步 · 先记账 {#s0k .step-kicker i18n=text}
:::

## 同样的速度，质量不同，动量就不同 {#s0t}

::: prose step0-2
动量 **p = m·v**。速度带方向，所以向左可以是负动量；质量把同一速度的“运动账”放大。拖动两个旋钮，看箭头和数字同时变化。 {#s0e .explain}
:::

::: strings
mass: 质量 m
velocity: 有符号速度 v
:::

::: prose step0-3
先别把“快”当成全部：一辆质量更大的车，哪怕速度一样，也有更大的动量。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 冲量 {#s1k .step-kicker i18n=text}
:::

## 力乘时间，就是动量改变多少 {#s1t}

::: prose step1-2
冲量 **J = F·Δt = Δp**。同一股力推得久一点，或者短时间用更大的力，都会留下同样可计算的动量变化。火箭就是这样加速的：把自己带的气往后扔，见<a href="../../../engineering/flight/how-rockets-reach-orbit/#ch1">《火箭原理》第 1 章</a>。 {#s1e .explain}
:::

::: strings
force: 力 F
time: 作用时间 Δt
:::

::: prose step1-3
负力会让动量向相反方向改变；等式两边由当前旋钮实时计算。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 碰撞 {#s2k .step-kicker i18n=text}
:::

## 碰撞不是“速度交换”，而是两条守恒账本同时对账 {#s2t}

::: prose step2-2
弹性碰撞还保留动能；粘性碰撞把两个物体黏成一个共同速度。切换模式，再改变两边的质量和初速度。 {#s2e .explain}
:::

::: strings
elastic: 弹性碰撞
sticky: 粘性碰撞
mass1: 物体 1 质量 m₁
speed1: 物体 1 初速度 u₁
mass2: 物体 2 质量 m₂
speed2: 物体 2 初速度 u₂
:::

::: prose step2-3
看总动量 before/after；只有弹性模式还会让动能前后相等。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 安全停下 {#s3k .step-kicker i18n=text}
:::

## 同样的动量要停住，时间越长，平均力越小 {#s3t}

::: prose step3-2
刹停需要消掉 **p = m·v**。平均力大小是 **|Δp|/Δt**：把刹车时间拉长，账没变，峰值压力却能下降。 {#s3e .explain}
:::

::: strings
stopMass: 质量 m
stopSpeed: 初速度 v
stopTime: 刹停时间 Δt
:::

::: prose step3-3
这是理想的一维平均力模型；真实刹车还会受到摩擦、轮胎和结构变形限制。 {#s3hint .hint i18n=text}
:::

::: prose step4
第 4 步 · 收束 {#s4k .step-kicker i18n=text}
:::

## 把三个公式写成一句可迁移的规则 {#s4t}

::: prose step4-2
先算运动的账 **p = m·v**，再用冲量 **J = F·Δt** 修改它；碰撞时检查总动量，停下时用更长的时间换更小的平均力。 {#s4e .explain}
:::

::: strings
rule1: 运动的账
rule2: 改账的方法
rule3: 碰撞之外
rule3v: 边界条件
:::

::: prose step4-3
如果要在相同动量下减小平均刹车力，最直接的办法是： {#quizQ i18n=text}
:::

::: strings
quizA: 把刹车时间缩短
quizB: 把刹车时间拉长
quizC: 让质量变成负数
foot: 双语交互切片 · 动量与碰撞
good: 答对：同样的 Δp 分给更长的 Δt，平均力就更小。
bad: 再看第 3 步：F = Δp/Δt，分母变大，平均力才会变小。
:::
