---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
机制设计 · 拍卖视角 {#eyebrow .eyebrow i18n=text}
:::

# 机制设计：拍卖规则如何改变策略 {#title}

::: prose page-2
同一组价值，换一条规则，赢家、价格和诚实报价的诱因都会改变。先把价值和报价分开，再比较第一价与第二价。 {#tagline .tagline}
:::

::: strings
nav0: 0 价值与报价
nav1: 1 两种规则
nav2: 2 赢家与收益
nav3: 3 收束
:::

::: prose s0
第 0 步 · 先分开价值和报价 {#s0k .kicker i18n=text}
:::

## 你心里值多少，不等于你报多少 {#s0t}

::: prose s0-2
每位竞标者都有一个私下价值 v：赢下物品最多愿意付多少。报价 b 是提交给机制的数字。机制只看报价，但收益还要回到价值：**效用 = 价值 − 支付**。 {#s0e .explain}
:::

::: strings
v1: 竞标者 A 的价值 v₁
v2: 竞标者 B 的价值 v₂
:::

::: prose s0-3
先把“我想付多少”与“我愿意报多少”分开；机制设计研究的正是规则如何改变这一步。 {#s0hint .hint i18n=text}
:::

::: prose s1
第 1 步 · 同一报价，不同规则 {#s1k .kicker i18n=text}
:::

## 第一价收最高报价，第二价收第二高报价 {#s1t}

::: prose s1-2
第一价拍卖的赢家支付自己的最高报价；第二价拍卖的赢家支付对手的第二高报价。两者都让最高报价赢，但报价诱因不同。 {#s1e .explain}
:::

::: strings
first: 第一价
second: 第二价
b1: 竞标者 A 的报价 b₁
b2: 竞标者 B 的报价 b₂
:::

::: prose s1-3
拖动报价，观察赢家和支付如何变化；再把报价与自己的价值对照。 {#s1hint .hint i18n=text}
:::

::: prose s2
第 2 步 · 读收益账本 {#s2k .kicker i18n=text}
:::

## 赢家不等于收益最高，价格才连接两者 {#s2t}

::: prose s2-2
赢家的效用是 **v − p**；输家效用是 0。第二价规则让赢家支付对手报价，因此在这个二人模型里，真实价值报价是弱占优的教学直觉。分房租能不能也让说实话最划算，见[[how-to-split-things-fairly#ch9|《怎样分才公平》第 9 章]]。 {#s2e .explain}
:::

::: strings
winner: 赢家
price: 支付价格
revenue: 卖方收入
:::

::: prose s2-3
这里固定两位竞标者、单件物品和独立私有价值；不模拟联盟、预算约束或多物品拍卖。 {#s2hint .hint i18n=text}
:::

::: prose s3
第 3 步 · 收束 {#s3k .kicker i18n=text}
:::

## 把机制读成一句可迁移规则 {#s3t}

::: prose s3-2
先写价值，再看规则如何决定支付；最后问：改变报价会改变赢家、价格还是自己的效用？机制设计不是替参与者选价值，而是设计规则与诱因。合租厨房、公用渔场的规矩怎么定，见<a href="../../../society/cooperation/why-strangers-cooperate/#ch11">《陌生人为什么能合作》第 11 章</a>。几个广告位一起拍卖时规则怎么定，见<a href="../../../economics/markets/how-online-ads-pay-a-page/#ch5">《网站广告是怎么赚钱的》第 5 章</a>。买卖双方都藏着底线时，为什么没有完美的规则，见<a href="../../../society/work/how-negotiation-works/#ch7">《谈判技巧背后的道理》第 7 章</a>。 {#s3e .explain}
:::

::: strings
rule1: 第一价
rule1v: 赢者付自己的报价
rule2: 第二价
rule2v: 赢者付第二高报价
rule3: 核心问题
rule3v: 规则如何塑造诱因
:::

::: prose s3-3
在单件、二人、独立私有价值的第二价拍卖里，为什么真实价值报价有特殊地位？ {#quizQ i18n=text}
:::

::: strings
quizA: 因为最高报价永远支付自己的报价
quizB: 因为报价等于价值时，改变报价通常只会改变赢输，不会改善支付后的效用
quizC: 因为输家也必须支付第二高价
foot: 双语交互切片 · 机制设计与拍卖
good: 答对：第二价把“赢不赢”和“支付多少”分开，真实价值报价成为弱占优的直觉。
bad: 再看第二价：赢家支付对手的报价，不是自己的报价；价值与支付因此分离。
:::
