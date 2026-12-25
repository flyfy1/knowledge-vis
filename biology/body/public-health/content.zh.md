---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
公共卫生 · 流行病学 {#eyebrow .eyebrow i18n=text}
:::

# 公共卫生：从曲线到干预 {#title}

::: prose page-2
把传播曲线、检测结果和干预取舍放进一条可复算的因果链。**这是教学模型，不是医疗或公共卫生建议。** {#tagline .tagline}
:::

::: strings
nav0: 0 传播曲线
nav1: 1 检测读数
nav2: 2 干预账本
nav3: 3 收束
:::

::: prose step0
第 0 步 · 曲线 {#s0k .step-kicker i18n=text}
:::

## R₀ 先决定增长，干预再把曲线压低 {#s0t}

::: prose step0-2
把 **R₀** 理解成每个病例平均带来的新病例数。在这个简单模型里，它是三样东西的乘积：一个病人每天接触多少人、每次接触传上的概率、他有多少天能传染别人。曲线是同时在病的人数：开头按有效 R 指数上升，但病人康复后不再被感染，**易感者越来越少**，曲线会自己掉头（中世纪的例子：<a href="../../../history/economy/what-the-black-death-changed/#ch5">黑死病是怎么结束的</a>）。干预强度让有效传播率下降；拖动它，看峰值和峰值日期如何移动。网上的转发也能算出这样一个数，通常远小于 1，见[[why-some-things-go-viral#ch2|《为什么有的东西会火，大多数不会》第 2 章]]。 {#s0e .explain}
:::

::: strings
r0: 基础再生数 R₀
intervention: 干预强度
days: 观察天数
:::

::: prose step0-3
SIR 教学模型：10 万人从 10 个病例开始，平均病 7 天，康复后免疫，均匀混合、参数固定。真实传播还受年龄、空间、行为、免疫衰减和随机性影响。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 检测 {#s1k .step-kicker i18n=text}
:::

## 阳性不是患病率：先拆 TP、FP、TN、FN {#s1t}

::: prose step1-2
灵敏度回答“有病的人里测出多少阳性”，特异度回答“没病的人里测出多少阴性”。阳性预测值还要看**基线患病率**。 {#s1e .explain}
:::

::: strings
prevalence: 基线患病率
sensitivity: 灵敏度
specificity: 特异度
:::

::: prose step1-3
同一个检测，在不同基线患病率下可以有完全不同的阳性预测值。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 取舍 {#s2k .step-kicker i18n=text}
:::

## 压低峰值，通常要付出覆盖与时间的代价 {#s2t}

::: prose step2-2
干预把有效 R 压低，峰值变低、也来得更晚。峰值出现在易感者降到总人口的 1/Rₑ 时：此后每个病例平均传不到 1 人，这就是**群体免疫阈值** 1 − 1/Rₑ 的意思——在这里它是靠大量感染换来的。账本只展示模型中的曲线高度和检测读数，不替现实世界做政策结论。从污水里也能看出一场疫情，见[[where-wastewater-goes#ch10|《污水处理的流程和化粪池原理》第 10 章]]。 {#s2e .explain}
:::

::: strings
rMetric: 有效 R
peakMetric: 同时在病的峰值
ppvMetric: 阳性预测值
npvMetric: 阴性预测值
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把一条曲线读成可检查的判断 {#s3t}

::: prose step3-2
先问模型假设，再读曲线；先拆检测分母，再解释阳性；最后把“降低峰值”和“消除传播”分开。 {#s3e .explain}
:::

::: prose step3-3
当基线患病率下降、灵敏度和特异度不变时，阳性预测值通常会： {#quizQ i18n=text}
:::

::: strings
quizA: 上升
quizB: 下降
quizC: 必然保持不变
foot: 双语交互切片 · 公共卫生教学模型
roNone: Rₑ = {re} ≤ 1：病例从第 0 天起就在减少，没有暴发，也没有峰值。
roSlow: Rₑ = {re}，只比 1 大一点：{h} 天内还没到峰值，传播极慢。
roPeak: Rₑ = {re} · 峰值在第 {d} 天（橙点），同时在病 {p}。此时仍易感的人只剩 {s}，即 1/Rₑ = {inv}。
roLater: Rₑ = {re} · 峰值在第 {d} 天，超出观察窗口（把观察天数拉长）；届时同时在病 {p}。
ivNone: 干预强度 {k}%：有效 R {re} ≤ 1，传播从一开始就在熄灭。
ivSlow: 干预强度 {k}%：有效 R {re}，{h} 天内仍未到峰值。
ivPeak: 干预强度 {k}%：有效 R {re}，峰值时同时在病 {p}，出现在第 {d} 天；最终累计感染约 {f}。
good: 答对：假阳性池相对变大，阳性预测值会下降。
bad: 再看第 1 步：阳性预测值的分母包含 TP 和 FP，基线改变会改变两者比例。
:::
