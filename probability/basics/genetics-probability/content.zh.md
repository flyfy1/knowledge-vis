---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
遗传学 × 概率 {#eyebrow .eyebrow i18n=text fill=1}
:::

# 遗传与概率：从配子到表型 {#title}

::: prose page-2
把“3:1”拆成一条能追踪的因果链：等位基因先分开，配子再相遇，最后才出现表型。每一步都由你改变参数、亲眼看见。 {#tagline .tagline i18n=text fill=1}
:::

::: strings
provSummary: Codex 开发 · 双语交互切片
:::

::: prose page-3
本页用可复算的孟德尔模型演示分离定律、独立分配、Punnett 方格与条件概率；数值由当前选择实时计算。 {#provBody i18n=text fill=1}
:::

::: strings
nav0: 0 等位基因分离
nav1: 1 Punnett 方格
nav2: 2 独立分配
nav3: 3 条件概率
nav4: 4 小测验
:::

::: prose step0
第 0 步 · 先追踪一条等位基因 {#s0k .step-kicker i18n=text fill=1}
:::

## 孩子拿到的字母，从哪里来？ {#s0title}

::: prose step0-2
一个亲本的两份等位基因会在形成配子时**分离**：每个配子只带其中一份。先改变亲本基因型，再看可能性从哪里进入。 {#s0explain .explain fill=1}
:::

::: strings
parentA: 亲本 A 基因型
parentB: 亲本 B 基因型
parentAShort: 亲本 A
twoAlleles: 两份等位基因
split: 分离
meet: 相遇
offspring: 后代
s0hint: 分离定律只负责把 <strong>Aa</strong> 拆成两个各占 1/2 的配子；“3:1”还要等两边配子重新组合。新的等位基因最初从哪里来，见<a href="../../../biology/ecology/how-evolution-works/#ch2">《进化是怎么发生的》第 2 章</a>。
:::

::: prose step0-3
### 怎样写出一个基因型的全部配子？ {#gmH .sub fill=1}

每对等位基因只取一个，把所有取法列全。先数有几对是杂合的，记作 n，配子就有 **2ⁿ** 种。 {#gmA .explain fill=1}
:::

::: strings
gm1: <b>Aa</b>：n = 1，两种：A、a。
gm2: <b>AaBb</b>：n = 2，四种：AB、Ab、aB、ab。
gm3: <b>AaBBCc</b>：n = 2，四种：ABC、ABc、aBC、aBc。BB 只能给出 B，不增加种类。
gm4: <b>AaBbCc</b>：n = 3，八种：ABC、ABc、AbC、Abc、aBC、aBc、abC、abc。
:::

::: prose step0-4
配子里不会出现 Aa 或 BB 这样成对的字母。各对基因独立分配时，每种配子的比例相等；如果两对基因在同一条染色体上靠得很近，种类相同，比例却不同，见第 2 步。 {#gmB .explain fill=1}
:::

::: strings
next: 继续：把配子排成方格 →
:::

::: prose step1
第 1 步 · Punnett 方格 {#s1k .step-kicker i18n=text fill=1}
:::

## 四个格子，为什么会变成 1:2:1？ {#s1title}

::: prose step1-2
把亲本 A 的配子放在上面、亲本 B 的配子放在左边；每个交叉点就是一次等可能的结合。点击格子，查看它如何贡献到表型。 {#s1explain .explain fill=1}
:::

::: strings
squareTitle: 单性状 Punnett 方格
dominantLegend: A = 显性
phenotypeTitle: 表型账本
s1hint: <strong>显性表型</strong>会把 AA 和 Aa 合在一起，所以 1:2:1 的基因型比例看起来像 3:1 的表型比例。身高这样的性状，很多基因都在起作用，也就没有 3:1，见<a href="../../../biology/cells/how-genes-become-traits/#ch5">《基因是怎么决定性状的》第 5 章</a>。
:::

::: prose step1-3
### 四个后代，一定是 3 显 1 隐吗？ {#smH .sub fill=1}

不一定。3:1 说的是概率：Aa × Aa 的每个后代有 1/4 的可能是 aa，彼此互不影响。n 个后代里恰好有 k 个 aa 的概率是 C(n, k) · (1/4)<sup>k</sup> · (3/4)<sup>n−k</sup>，这叫二项分布（<a href="../counting-permutations/#step3">C(n, k) 怎么数</a>）。横条是算出来的概率；按「模拟 100 窝」，竖线标出模拟里每个 k 实际出现的比例。 {#smA .explain fill=1}
:::

::: strings
smN: 每窝后代数 n
smSim: 模拟 100 窝
smClr: 清空模拟
next2: 继续：加上第二个性状 →
:::

::: prose step2
第 2 步 · 独立分配 {#s2k .step-kicker i18n=text fill=1}
:::

## 两个性状，概率会相乘吗？ {#s2title}

::: prose step2-2
对 **AaBb × AaBb**，A/a 和 B/b 在形成配子时分别分开。拖动重组率，观察“独立分配 = 50% 重组”的极限如何长出 9:3:3:1。 {#s2explain .explain fill=1}
:::

::: strings
recombination: 重组率 r
setIndependent: 设为独立分配（50%）
gameteTitle: AaBb 的四种配子
dihybridResult: 后代表型分布
dihybridSquare: 配子相遇图（每格 = 一次结合）
cellWeight: 格子越亮，结合权重越大
s2hint: 当 r = 50%，四种配子各 25%；两个性状的概率可以相乘：P(A_ B_) = 3/4 × 3/4 = 9/16。
next3: 继续：看到表型后倒推基因型 →
:::

::: prose step3
第 3 步 · 条件概率 {#s3k .step-kicker i18n=text fill=1}
:::

## 看到显性表型，能反推它是哪一种基因型吗？ {#s3title}

::: prose step3-2
在 **Aa × Aa** 的四个等可能后代里，先用证据筛掉不可能的格子，再在剩下的格子中重新计数。条件概率不是凭感觉猜，而是换了分母。 {#s3explain .explain fill=1}
:::

::: strings
evidenceLabel: 已知证据
evDominant: 看到显性表型（A_）
evRecessive: 看到隐性表型（aa）
evCarrier: 检测到携带者（Aa）
targetLabel: 要问的事件
targetHetero: 基因型是 Aa
targetAA: 基因型是 AA
targetaa: 基因型是 aa
filterTitle: 分母如何改变
s3hint: <strong>P(目标 | 证据) = P(目标且证据) ÷ P(证据)</strong>。看到显性表型后，样本空间从 4 格缩成 3 格：AA 一格、Aa 两格，所以 Aa 变成 2/3。
next4: 最后：用三道题检验因果链 →
:::

::: prose step4
第 4 步 · 小测验 {#s4k .step-kicker i18n=text fill=1}
:::

## 把字母、格子和概率连成一句话 {#s4title}

::: prose step4-2
每题只问一件事。选完后，页面会把答案连回前面的可视化。 {#s4explain .explain i18n=text fill=1}
:::

::: strings
quizNext: 下一题 →
finishTitle: 因果链已闭合
finishBody: 分离制造配子，组合制造基因型，显性关系制造表型，条件概率再把表型倒推回基因型。
restart: 从头再玩一次 ↺
independent: 独立分配：四种配子各占 25%。
good: 答对了：这一步和图上的计数一致。
bad: 还差一步：回到对应的格子，先数分子，再数分母。
:::
