---
lang: zh
---

# 供需与市场均衡 · 价格如何找到交点 {#pageTitle}

::: prose page
把价格、税、补贴、弹性与剩余放进同一张图：每次拖动都让因果链重新计算。 {#tagline .tagline i18n=text}
:::

::: strings
nav0: 0 交点
nav1: 1 政策楔子
nav2: 2 弹性
nav3: 3 剩余
nav4: 4 误解检查
:::

::: prose step0
第 0 步 · 市场协调 {#s0k .step-kicker i18n=text}
:::

## 均衡价格是两边都愿意交易的交点 {#s0t}

::: prose step0-2
需求曲线表示买方在每个价格愿意买多少，供给曲线表示卖方愿意卖多少。两条曲线相交处，**Qd = Qs**；价格就把分散的计划压缩成一个可观察的信号。股票市场里，这两条曲线就写在订单簿上，见[[how-a-trade-gets-done#ch2|《股票是怎么成交的》第 2 章]]。 {#s0e .explain}
:::

::: strings
canvasLabel: 供需曲线与市场均衡交互图
:::

::: prose step0-3
先看交点：沿着一条水平价格线读出“想买”和“想卖”，差额就是短缺或过剩。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 税与补贴 {#s1k .step-kicker i18n=text}
:::

## 政策在买方与卖方之间插入一个价格楔子 {#s1t}

::: prose step1-2
税让买方付得更多、卖方收到更少；补贴则相反。拖动两把旋钮，观察交易量、两端价格、政府账本和**无谓损失**一起变化。 {#s1e .explain}
:::

::: strings
taxLab: 单位税 / per-unit tax
subsidyLab: 单位补贴 / per-unit subsidy
:::

::: prose step2
第 2 步 · 弹性 {#s2k .step-kicker i18n=text}
:::

## 同样的价格变化，数量反应可以很不一样 {#s2t}

::: prose step2-2
弹性是“百分比数量变化 ÷ 百分比价格变化”。拖动斜率和截距，观察当前交点的**点弹性**：斜率本身不是弹性，价格与数量的位置也会参与计算。涨价一成，走掉多少客人还不亏，见[[how-prices-are-chosen#ch2|《商家是怎么定价的》第 2 章]]。 {#s2e .explain}
:::

::: strings
elasticLab: 需求斜率 × 100
demandLab: 需求截距
:::

::: prose step3
第 3 步 · 谁得到剩余 {#s3k .step-kicker i18n=text}
:::

## 价格之下与价格之上的面积都是可计算的收益 {#s3t}

::: prose step3-2
消费者剩余是“愿付最高价 − 实际价格”的面积；生产者剩余是“实际价格 − 最低愿售价”的面积。调节两端的议价空间，看看总剩余何时最大。 {#s3e .explain}
:::

::: strings
buyerLab: 买方最高愿付价 × 100
sellerLab: 卖方成本偏移 × 100
:::

::: prose step4
第 4 步 · 误解检查 {#s4k .step-kicker i18n=text}
:::

## 把“曲线上移动”与“曲线移动”分开 {#s4t}

::: prose step4-2
价格变化通常让你沿着同一条曲线移动；收入、偏好、技术或政策等外部因素才会让整条曲线移动。做完判断，再回到交点和剩余核对你的因果链。 {#s4e .explain}
:::

::: prose step4-3
需求曲线不变时，给商品加单位税，最直接的图像变化是什么？ {#quizPrompt .quiz-prompt i18n=text}
:::

::: strings
quizA: 沿需求曲线移动，买方支付价格上升。
quizB: 需求曲线整体向左移动。
quizC: 在买卖双方之间形成价格楔子，交易量通常下降。
:::

::: prose step4-4
### 模型假设 {#modelTitle}

这里用线性需求与供给、固定外部条件和竞争性市场做教学模型。真实市场还会受到收入分布、预期、市场势力、配给和时间尺度影响。 {#modelBody i18n=text}

读图顺序：先找交点 → 再读两端价格 → 再计算数量与面积。 {#scope .legend-note i18n=text}
:::

::: strings
foot: 供需与市场均衡 · 看见价格如何传递信息
tax: 税
subsidy: 补贴
price: 市场价格
buyerPrice: 买方支付
sellerPrice: 卖方收到
quantity: 交易量
dwl: 无谓损失
policyFeedbackTax: 税把交易量压低：少掉的交易不再同时给买方和卖方带来收益。
policyFeedbackSubsidy: 补贴把交易量推高，但公共支出会抵消一部分私人剩余。
policyFeedbackNone: 没有楔子时，买方支付与卖方收到的是同一个均衡价格。
elasticity: 需求点弹性
taxShare: 买方承担比例
elasticFeedbackElastic: 当前交点的点弹性较高；买方更容易通过减少购买来回应价格。
elasticFeedbackInelastic: 当前交点的点弹性较低；价格楔子更容易留在需求较不敏感的一侧。
consumer: 消费者剩余
producer: 生产者剩余
total: 总剩余
surplusFeedbackHigh: 两边的剩余都在增加；交易仍覆盖了双方都愿意做的部分。
surplusFeedbackLow: 有一侧的剩余被压缩；先问是谁的保留价格更接近市场价格。
quizGood: 答对了：税先形成楔子，再通过新交点改变数量；它不是偏好变化造成的需求曲线移动。
quizAgain: 再想一步：税同时改变买方支付与卖方收到的价格，哪一个图形结构能同时表达两端？
qd: 需求量 Qd
qs: 供给量 Qs
shortage: 短缺
surplusWord: 过剩
noWedge: 无楔子
:::
