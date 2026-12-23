---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
概率 · 一条可重算的因果链 {#eyebrow .eyebrow i18n=text fill=1}
:::

# 分布、期望与方差 · 随机变量的画像 {#title}

::: prose page-2
随机不是“什么都可能”，而是一张有重量的地图：概率先铺开，期望指出重心，方差量出散布，最后把这些量交给一个决策问题。 {#tagline .tagline i18n=text fill=1}
:::

::: strings
nav0: 0 先看分布
nav1: 1 期望是重心
nav2: 2 方差是散布
nav3: 3 读尾部概率
nav4: 4 拆掉误解
:::

::: prose step0
第 0 步 · 钩子 {#s0k .step-kicker i18n=text fill=1}
:::

## 先别急着算平均：每个结果都有自己的重量 {#s0t}

::: prose step0-2
下面每根柱子代表一个结果，柱子的高度就是它的概率。拖动参数，让“随机”从一句话变成一张可读的图。 {#s0e .explain i18n=text fill=1}
:::

::: strings
legendProbability: 概率 P(X = x)
legendMean: 期望 E[X]
legendThreshold: 阈值
presetLabel: 先试一个形状：
presetBalanced: 对称
presetRight: 右偏
presetLeft: 左偏
presetWide: 更分散
:::

::: prose step0-3
柱高不是“结果会落在这里”，而是长期重复实验后落在这里的比例。先看形状，再问形状的数字摘要。 {#s0hint .hint i18n=text fill=1}
:::

::: strings
start: 跟着重心走 ↓
:::

::: prose step1
第 1 步 · 加权平均 {#s1k .step-kicker i18n=text fill=1}
:::

## 期望不是“最常见的数”，而是概率加权的重心 {#s1t}

::: prose step1-2
把每个结果乘上自己的概率，再把这些贡献相加。竖线会落在图的重心处：它可以不对应任何一根最高的柱子。 {#s1e .explain i18n=text fill=1}
:::

::: strings
centerLabel: 中心位置
spreadLabel: 分散程度
skewLabel: 偏斜方向
meanMetric: 期望 E[X]
meanUnit: 结果单位
modeMetric: 众数（最高柱）
modeUnit: 最常出现的结果
meanGapMetric: 重心与众数差
meanGapUnit: 偏斜会把它拉开
:::

::: prose step1-3
把“期望 = 最可能值”当成定义，会在偏斜分布上出错。期望是把每根柱子按重量放到跷跷板上后，能让它平衡的位置。 {#s1hint .hint i18n=text fill=1}
:::

::: prose step2
第 2 步 · 距离重心多远 {#s2k .step-kicker i18n=text fill=1}
:::

## 方差把“散不散”变成一个数 {#s2t}

::: prose step2-2
每个结果离期望越远，平方后的代价越大。方差是这些距离的概率加权平均；标准差把它换回原来的单位，更适合直接读。两者的区别见[[what-standard-deviation-means#ch4|《标准差和方差的区别》第 4 章]]。 {#s2e .explain fill=1}
:::

::: strings
varianceMetric: 方差 Var(X)
varianceUnit: 平方单位
sdMetric: 标准差 σ
sdUnit: 结果单位
:::

::: prose step2-3
同一个期望可以配上很窄或很宽的分布，所以“平均水平相同”不等于“风险相同”。 {#s2hint .hint i18n=text fill=1}
:::

::: prose step3
第 3 步 · 从摘要回到问题 {#s3k .step-kicker i18n=text fill=1}
:::

## 真正要问的，常常是“至少这么大”的概率 {#s3t}

::: prose step3-2
拖动阈值，图中右侧的柱子会被圈出来。尾部概率把整张分布接到一个行动门槛：库存够不够、延迟会不会超时、成绩能否过线。 {#s3e .explain i18n=text fill=1}
:::

::: strings
thresholdLabel: 阈值 k
tailMetric: 右尾概率
tailUnit: 达到或超过阈值
zMetric: 离期望的标准差数
zUnit: 阈值的位置
:::

::: prose step3-3
不要把“期望是 5”翻译成“每次都会接近 5”。期望描述的是大量重复后的重心，尾部概率描述的是这一次是否跨过门槛。 {#s3hint .hint i18n=text fill=1}
:::

::: prose step4
第 4 步 · 误解检查 {#s4k .step-kicker i18n=text fill=1}
:::

## 哪一句最准确？先猜，再让分布回答 {#s4t}

::: prose step4-2
当前图形会随你的参数变化。选一句你认为正确的解释，反馈会指出它把哪一个量混在了一起。 {#s4e .explain i18n=text fill=1}
:::

::: strings
quizMode: 期望就是最高的柱子
quizMean: 期望是概率加权的重心
quizTail: 知道期望，就知道每次结果
formulaSummary: 把整条链写成四行
reset: 恢复默认分布
:::

::: prose step4-3
概念依据：随机变量的离散分布、期望与方差定义；图形用有限个结果近似展示，所有数值由当前柱高重新计算。 {#sources .sources i18n=text fill=1}
:::

::: strings
footer: 一个分布不是答案，它是让答案可以重算的起点。
meanReadout: 重心在 {mean}；最高柱是 {mode}。当前偏斜让两者相差 {gap}。
spreadReadout: 标准差约 {sd}：典型结果离重心约 {sd} 个单位。
tailReadout: 达到 {threshold} 或更高的概率是 {probability}，这才是这次门槛问题的答案。
feedbackMode: 最高柱是众数 {mode}；期望是 {mean}。众数回答“哪个单点最高”，期望回答“概率加权后在哪里平衡”。
feedbackMean: 答对了：期望 {mean} 是重心，标准差 {sd} 描述它周围的散布。它不保证下一次结果等于 {mean}。
feedbackTail: 这句话把期望和单次结果混在了一起。当前阈值 {threshold} 的右尾概率是 {probability}，分布才给出一次结果的机会。
chartTitle: 可调离散概率分布
chartDesc: 柱形图显示每个结果的概率，绿色线是期望，粉色线是阈值。
:::
