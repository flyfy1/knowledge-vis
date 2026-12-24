---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
概率与统计 · 推断视角 {#eyebrow .eyebrow i18n=text}
:::

# 统计推断：从样本到判断 {#title}

::: prose page-2
样本不是答案本身：先看样本均值如何波动，再把不确定性写成区间，最后用检验统计量衡量“如果原假设为真，这样的结果有多意外”。 {#tagline .tagline}
:::

::: strings
nav0: 0 抽样分布
nav1: 1 置信区间
nav2: 2 假设检验
nav3: 3 收束
:::

::: prose step0
第 0 步 · 先看波动 {#s0k .step-kicker i18n=text}
:::

## 样本均值也有自己的分布 {#s0t}

::: prose step0-2
每次抽不同样本，均值不会完全相同。中心仍在 μ 附近，但标准误差 **SE = σ/√n** 会随着样本量增大而变窄。这里的曲线是教学模型，不是对某项真实研究的结论。标准误和标准差有什么不同，见[[what-standard-deviation-means#ch8|《标准差和方差的区别》第 8 章]]。 {#s0e .explain}
:::

::: strings
mean: 总体均值 μ
sigma: 总体标准差 σ
n: 样本量 n
:::

::: prose step0-3
把 n 拉大，抽样分布会变窄；它描述的是“均值会怎么波动”，不是把每个个体变得更相似。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 区间 {#s1k .step-kicker i18n=text}
:::

## 区间把估计和不确定性绑在一起 {#s1t}

::: prose step1-2
一个置信区间从样本均值出发，加减临界值乘标准误差：**x̄ ± z·SE**。95% 不是“这一个区间有 95% 概率装着固定参数”的口语化保证，而是重复抽样程序的长期覆盖率。 {#s1e .explain}
:::

::: strings
sampleMean: 样本均值 x̄
confidence: 置信水平
:::

::: prose step1-3
提高置信水平会扩大区间；增大 n 会降低 SE，让区间更窄。两种变化方向不同。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 检验 {#s2k .step-kicker i18n=text}
:::

## p 值衡量“在原假设下有多意外” {#s2t}

::: prose step2-2
先标准化差异：**z = (x̄ − μ₀)/SE**，再计算双侧 p 值。p 小说明在该模型下结果较少见；它不是原假设为真的概率，也不是效果大小。 {#s2e .explain}
:::

::: strings
nullMean: 原假设均值 μ₀
observed: 观测均值 x̄
testN: 检验样本量 n
:::

::: prose step2-3
改变样本量会改变 SE，因此同一个均值差可能得到不同的 z 和 p。统计显著不等于实际重要。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把推断写成一条可解释的链 {#s3t}

::: prose step3-2
把 SE、区间和 p 值放回同一条链：先描述不确定性，再说明模型下的意外程度。它们支持推理，不替你做现实决策。 {#s3e .explain}
:::

::: strings
rule1: 区间
rule1v: 估计 ± 不确定性
rule2: 检验
rule2v: 差异 ÷ 标准误
rule3: 边界
rule3v: 模型不是裁决者
:::

::: prose step3-3
p 值最准确的解释是： {#quizQ i18n=text}
:::

::: strings
quizA: 原假设为真的概率
quizB: 原假设为真时，观察到同样或更极端数据的概率
quizC: 效果大小本身
foot: 双语交互切片 · 统计推断
good: 答对：p 值以原假设为条件，描述数据的意外程度。
bad: 再看第 2 步：p 值不是原假设概率，也不是效果大小。
:::
