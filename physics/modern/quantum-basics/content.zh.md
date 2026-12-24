---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
量子物理 · 可能性视角 {#eyebrow .eyebrow i18n=text}
:::

# 量子基础：可能性先于结果 {#title}

::: prose page-2
量子态不是“还没决定的答案”：它用**振幅**记录可能性，测量才把可能性变成一次结果。 {#tagline .tagline}
:::

::: strings
nav0: 0 量子态
nav1: 1 测量
nav2: 2 干涉
nav3: 3 收束
:::

::: prose step0
第 0 步 · 先看状态 {#s0k .step-kicker i18n=text}
:::

## 一个状态，可以同时保留两种可能 {#s0t}

::: prose step0-2
用角度 θ 组成 |ψ⟩ = cos(θ/2)|0⟩ + sin(θ/2)|1⟩。振幅可以是正或负，但测量概率是**振幅的平方**。 {#s0e .explain}
:::

::: strings
theta: 状态角度 θ
:::

::: prose step0-3
这不是“粒子一半在这里、一半在那里”的小球图；它是对未来测量结果的可计算描述。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 测量 {#s1k .step-kicker i18n=text}
:::

## 测量不是读取隐藏答案，而是按概率抽取结果 {#s1t}

::: prose step1-2
把 |1⟩ 的概率调到 p，再用一个可复算的种子做一次抽样。重复测量时，单次结果会跳动；样本比例才会慢慢靠近 p。 {#s1e .explain}
:::

::: strings
pOne: |1⟩ 概率
seed: 抽样种子
measure: 测量一次
:::

::: prose step1-3
一次测量只能给 0 或 1；“概率 70%”不是每次都会显示 0.7。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 干涉 {#s2k .step-kicker i18n=text}
:::

## 相位会改变概率：可能性可以相加，也可以抵消 {#s2t}

::: prose step2-2
两条路径各自带着振幅。相位差为 0° 时同相叠加，180° 时相消；可见度控制两条路径是否同样清晰。 {#s2e .explain}
:::

::: strings
phase: 相位差 φ
visibility: 可见度
:::

::: prose step2-3
概率不会凭空变大；干涉改变的是振幅相加的方式，最终仍由平方得到概率。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把量子直觉写成三条规则 {#s3t}

::: prose step3-2
先写振幅，再平方得到概率；测量给出一次结果；相位决定不同路径的振幅如何叠加。量子模型的边界是：这里不模拟退相干、噪声和多粒子纠缠。两个粒子的纠缠，见[[what-entanglement-is#ch3|《量子纠缠是什么意思》第 3 章]]。 {#s3e .explain}
:::

::: strings
rule1: 状态
rule1v: 振幅保留可能性
rule2: 测量
rule2v: 概率抽取一次结果
rule3: 干涉
rule3v: 相位改写叠加
:::

::: prose step3-3
如果 |1⟩ 的振幅变成原来的 2 倍，概率会怎样？ {#quizQ i18n=text}
:::

::: strings
quizA: 也变成 2 倍
quizB: 变成 4 倍（仍需归一化）
quizC: 一定变成 0
foot: 双语交互切片 · 量子基础
good: 答对：概率由振幅平方得到；完整量子态还必须保持归一化。
bad: 再看第 0 步：概率来自 |振幅|²，不是振幅本身。
:::
