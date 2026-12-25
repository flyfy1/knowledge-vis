---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
策略 × 相互依赖 {#eyebrow .eyebrow i18n=text}
:::

# 博弈论：先看对手会怎么选 {#title}

::: prose page-2
你的最佳选择取决于对手的选择。把收益写成矩阵，先找**最佳回应**，再看**纳什均衡**是否稳定。 {#tagline .tagline}
:::

::: strings
nav0: 0 收益矩阵
nav1: 1 最佳回应
nav2: 2 纳什均衡
nav3: 3 收束
:::

::: prose step0
第 0 步 · 把选择写成账本 {#s0k .step-kicker i18n=text}
:::

## 每个格子都是双方同时做出的选择 {#s0t}

::: prose step0-2
行是玩家 A 的行动，列是玩家 B 的行动。格子里的两个数分别是 A、B 的收益；数字不是“谁赢了”的标签，而是某个组合对双方的后果。 {#s0e .explain}
:::

::: strings
presetLabel: 选择一个经典 2×2 博弈
:::

::: prose step0-3
先不要急着选“最高的数字”：你要问的是，对手换一列时，我的最佳行动会不会也换？ {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 最佳回应 {#s1k .step-kicker i18n=text}
:::

## 最佳回应不是最大奖励，而是对当前对手行动最划算 {#s1t}

::: prose step1-2
固定对手的一行或一列，比较你能得到的两个收益。若同一个行动在两种对手选择下都更好，它就是**占优策略**。 {#s1e .explain}
:::

::: strings
p1Best: 玩家 A 的最佳回应
p2Best: 玩家 B 的最佳回应
dominant: 占优策略
:::

::: prose step2
第 2 步 · 稳定点 {#s2k .step-kicker i18n=text}
:::

## 纳什均衡：任何一方单独换招都不会更好 {#s2t}

::: prose step2-2
一个格子同时满足双方最佳回应，就是纳什均衡。它可能有多个；没有纯策略均衡时，混合概率描述稳定的随机化。靠左行驶和靠右行驶，就是两个一样稳的格子，见[[why-some-countries-drive-on-the-left#ch5|《为什么有的国家靠左行驶，有的靠右》第 5 章]]。 {#s2e .explain}
:::

::: strings
mixA: 混合均衡中 A 选上行动的概率
mixB: 混合均衡中 B 选左行动的概率
:::

::: prose step2-3
混合策略不是“随机乱选”：概率让对手在两种行动之间刚好无差异。 {#mixHint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把矩阵读成一句可迁移的规则 {#s3t}

::: prose step3-2
先固定对手找最佳回应，再找互相交叉的格子。博弈论描述的是**相互依赖的选择**，不是替你决定价值判断。如果双方可以商量，好处该怎么分？纳什另有一个答案，见<a href="../../../society/work/how-negotiation-works/#ch3">《谈判技巧背后的道理》第 3 章</a>。一个人切蛋糕、另一个人先挑，也是这样的选择，见[[how-to-split-things-fairly#ch1|《怎样分才公平》第 1 章]]。 {#s3e .explain}
:::

::: prose step3-3
如果一个行动在对手所有选择下都带来更高收益，它是： {#quizQ i18n=text}
:::

::: strings
quizA: 纳什均衡
quizB: 占优策略
quizC: 随机噪声
foot: 双语交互切片 · 博弈论
good: 答对：占优策略不需要猜对手会选什么。
bad: 再看第 1 步：逐列（或逐行）比较收益，只有在所有对手选择下都更好才叫占优。
:::
