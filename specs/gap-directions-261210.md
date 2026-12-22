# Gap directions outside computing and childhood (2026-12-10) — plan

Planner: Claude Code (claude-fable-5-2), 2026-12-10. Status: plan only; no essay written, no site file touched.
Request: find good directions the knowledge base lacks and add essays quickly. Process rule for this round:
output first, no deep research; essays are written from model knowledge and reviewed for reasonableness.
This file is public. It describes "the reader" (a curious Chinese-speaking adult) and nothing about any person.

**What is verified.** Slugs were checked on 2026-12-10 against the folders and `site-registry.json` of this
clone (`ab06cc63`; `origin/main` `1df49d33` adds only site-meta files), the planned slugs in
`specs/essay-briefs/` and `specs/*-series.md`, and the two essays in progress
(`investment/derivatives/what-the-greeks-measure`, `psychology/behaviour/how-habits-form`). Every must-link id
below exists in `site-registry.json` `concepts`. Studies, names and numbers in the outlines are from the
planner's memory and are **unverified**: the writer treats them as pointers, and the reviewer checks them.

**Not planned here (other planners own them):** `childhood/`, the first-principles computing ladder, CS
fundamentals, software teardowns, LLM pretraining, option Greeks, habits.

House style: `specs/child-development-series.md` §1 and `specs/essay-briefs/STANDARD.md`. A lab below always
names a real model (state that evolves or an exact calculation); none is a slider that scales bars.

---

## 1. Directions, ranked by reader value × size of the gap

| # | Direction | Now | Why this rank |
|---|---|---|---|
| 1 | Health and the body | no category; 7 pages in `biology/body` | Asked daily by every adult; the 2026-11-11 audit found 62% of health questions unanswered. Strong models exist (energy balance, pharmacokinetics, survival curves). |
| 2 | Psychology for adults | 6 essays | 77% unanswered in the audit. Famous studies with a replication record give each essay a ledger chapter. |
| 3 | Investment depth | 14 essays | Smaller gap, highest reader value; every topic has an exact model and reuses concepts already owned. |
| 4 | History through mechanisms | none | Largest gap (92% unanswered). Ranked below 1–3 because only topics with a real model qualify. |
| 5 | Everyday machines | `tech` 6, `engineering` 3 | 76% unanswered; exact physics, low factual risk, fast to write. |
| 6 | Food science | 2 essays | Small category, very concrete, exact heat and rate models; the quickest essays in this plan. |
| 7 | Society and law | 2 essays | 65% unanswered; demographic and inequality models are standard. Law gets one essay, built on decision theory. |
| 8 | Language and arts | 5 essays | 77% unanswered; lower reader urgency. Chinese characters is the standout topic. |

Considered and left out: central banks (owned by `economics/money/why-one-rate-moves-everything`), behavioural
finance (owned by `investment/basics/why-markets-go-mad`), sleep (`biology/body/why-we-get-sleepy` is a held
draft), philosophy as a category (few topics give two real labs; a later single essay on how science decides
between theories could sit in `probability/inference`).

**Placement (lead decides).**
- New category `health` · 健康与医学 / Health & Medicine, subtopics `body` 身体, `medicine` 药与治疗, `evidence`
  读懂证据. Fallback: put everything in `biology/body`. Six essays planned, so it reaches the home tile at five.
- New category `history` · 历史 / History, subtopics `economy` 经济与货币, `states` 国家与制度, `technology` 技术.
- Existing categories gain subtopics: `psychology/emotion`, `psychology/social`, `psychology/motivation`,
  `psychology/individual`; `society/population`, `society/inequality`, `society/cities`, `society/law`,
  `society/cooperation`; `food/cooking`, `food/drinks`; `language/writing`, `language/change`; `arts/film`,
  `arts/visual`; `tech/medical`, `tech/vehicles`, `engineering/flight`.
- Cost of a new category is listed in `specs/child-development-series.md` §2.
- **Atlas index budget.** The same section measured about 11 KB free in `atlas/atlas-index.js`, before the
  childhood series. 42 essays at 6 concepts each need about 30 KB. The lead must settle compression or the
  limit before the second wave of this plan; until then, at most 5 owned concepts per essay plus the frontier.

Every essay ends with a frontier chapter (dated, sourced) and a usable last chapter; where the topic rests on
famous studies, the chapter before the frontier is a "what held up" ledger. These are counted in the outlines.

---

## 2. Essay ideas

Format: slug · zh / en title · Q (the one question) · Ch (chapters) · Labs · Link (existing atlas ids; "owner"
means link and do not re-teach).

### 2.1 Health and the body

**H1 · `health/body/what-exercise-changes/` · 运动到底改变了身体什么 / What Exercise Changes in the Body**
Q: 同样是累，为什么有的练法让人变强，有的只是累？
Ch: 1 三套供能系统和它们各自能撑多久 · 2 最大摄氧量：心脏、血液和肌肉哪一环卡住 · 3 一次训练之后：疲劳先来，适应后到 ·
4 耐力适应：线粒体、毛细血管和心脏变大 · 5 力量适应：先是神经，后是肌肉 · 6 乳酸阈和强度分区从哪来 ·
7 停练以后掉得多快 · 8 运动量和寿命的剂量曲线，以及观察研究的毛病 · 9 运动为什么减不了多少体重 · 10 前沿 ·
11 怎样读自己的训练计划
Labs: Banister fitness–fatigue impulse-response model (the reader schedules sessions and rest); critical-power
curve P = CP + W′/t against world-record data; Fick equation for VO₂ (heart rate × stroke volume × a-v difference).
Link: `cardiac-output-budget` (owner), `blood-circulation`, `steady-state-set-point`, `confounding-causal-diagram`, `feedback`.

**H2 · `health/body/why-weight-is-hard-to-lose/` · 体重为什么难减 / Why Weight Is Hard to Lose**
Q: 少吃 500 大卡，为什么体重不会一直往下掉？
Ch: 1 能量守恒在人身上怎么记账 · 2 "7700 大卡一公斤"错在哪：体重是慢慢靠近新平衡的 · 3 代谢适应：身体会省着用 ·
4 食欲的反馈：瘦素和饥饿 · 5 设定点还是沉降点 · 6 低脂对低碳：随机试验比出了什么 · 7 超加工食品的病房试验 ·
8 GLP-1 药物改的是哪个环节 · 9 哪些说法站住了 · 10 前沿 · 11 读一条减肥建议
Labs: dynamic energy-balance model in the style of Hall (intake step → slow approach to a new weight, time constant
shown); leptin feedback loop with a defended range; a two-arm diet trial with drop-out and regression to the mean.
Link: `steady-state-set-point` (owner), `glucose-feedback`, `feedback`, `randomised-controlled-trial`, `regression-to-the-mean`, `first-law-thermodynamics`.

**H3 · `health/medicine/how-drugs-work/` · 药是怎么起作用的 / How Drugs Work**
Differs from `biology/body/body-in-balance`, which owns half-life, plateau and the therapeutic window: this essay
owns the receptor side and the way from mouth to target.
Q: 一粒几毫克的药，怎么知道该去身体的哪里、做什么？
Ch: 1 药找的是靶点：受体、酶、通道 · 2 占位曲线：浓度和结合的比例 · 3 激动剂、拮抗剂、部分激动剂 ·
4 效价和效能不是一回事 · 5 选择性和副作用是同一件事的两面 · 6 从嘴到血：吸收、首过效应、生物利用度 ·
7 肝酶和药物相互作用（西柚汁） · 8 抗生素为什么对病毒没用 · 9 一个药怎么走完三期试验 · 10 前沿 ·
11 读一张说明书
Labs: receptor occupancy with a competitive antagonist (the curve shifts right; Schild); one-compartment oral
model with absorption and elimination (Bateman curve; change dose, interval, bioavailability); enzyme inhibition
raising the level of a second drug.
Link: `drug-half-life-plateau` (owner), `therapeutic-window` (owner), `alcohol-zero-order`, `enzymes`, `dynamic-equilibrium`, `antibiotic-selection-window`.

**H4 · `health/evidence/how-to-read-a-medical-study/` · 一条健康新闻该信几分 / How to Read a Medical Study**
Differs from `probability/everyday/numbers-lie` and `probability/inference/how-we-know-what-causes-what`: those
own the statistics; this owns the medical layer on top (endpoints, screening, survival curves, pooled evidence).
Q: "研究发现 X 降低 30% 风险"，这句话到底告诉了我什么？
Ch: 1 一条健康结论的五种来源 · 2 证据等级，以及它什么时候不管用 · 3 从相对风险到"治多少人才帮到一个" ·
4 替代终点：指标好了，人未必好 · 5 生存曲线和风险比怎么读 · 6 筛查的错觉一：提前发现不等于活得更久 ·
7 筛查的错觉二：过度诊断 · 8 发表偏倚和漏斗图 · 9 营养流行病学为什么总在翻案 · 10 前沿 · 11 七个要问的问题
Labs: lead-time and length-bias simulator (survival "improves" with no change in deaths); funnel plot with a
publication filter the reader tightens; NNT calculator from baseline risk; Kaplan–Meier curve built from patients.
Link: `relative-vs-absolute-risk` (owner), `randomised-controlled-trial` (owner), `confounding-causal-diagram`, `positive-predictive-value`, `multiple-comparisons`, `statistical-power-replication`, `vaccine-efficacy-relative-risk`.

**H5 · `health/body/why-we-age/` · 人为什么会变老 / Why We Age**
Q: 身体每天都在修自己，为什么修着修着就修不动了？
Ch: 1 死亡率每八年翻一倍 · 2 自然选择为什么不管老年 · 3 年轻时的好处、年老时的代价 ·
4 冗余用完的机器：从可靠性算出那条曲线 · 5 端粒和细胞分裂的次数 · 6 衰老细胞、损伤积累和炎症 ·
7 少吃能延寿吗：从线虫到猴子 · 8 预期寿命涨了，最长寿命没怎么涨 · 9 多活的那些年是健康的吗 ·
10 前沿：雷帕霉素、清除衰老细胞、表观遗传钟 · 11 目前真正有证据的几件事
Labs: reliability model (parallel redundant parts failing at a constant rate give a Gompertz-like curve);
force of selection declining with age (Hamilton), with a late-acting mutation the reader places; life table →
life expectancy when mortality at one age changes.
Link: `survival-curve-gompertz` (owner), `natural-selection`, `dna-replication`, `longevity-risk-annuity`, `radioactive-decay-half-life`.

**H6 · `health/body/how-the-immune-system-decides/` · 免疫系统怎么分清敌我 / How the Immune System Tells Friend from Foe**
Differs from `biology/body/how-vaccines-work`, which owns the primary and memory response.
Q: 身体从没见过的病毒，免疫系统凭什么认得出来？
Ch: 1 两道防线：快而粗，慢而准 · 2 先造出上亿种受体，再等敌人上门 · 3 基因片段怎么拼出这么多种 ·
4 胸腺里的考试：会打自己的先淘汰 · 5 克隆选择和扩增 · 6 抗体越打越准：体内的小型进化 · 7 发炎和发烧是在干什么 ·
8 过敏：打错了对象 · 9 自身免疫：考试漏网 · 10 前沿 · 11 读一张血常规里的免疫指标
Labs: clonal selection simulation (random receptors, antigen match, expansion); affinity maturation as
mutation plus selection over rounds; target-cell-limited viral dynamics model (virus load peak and clearance).
Link: `primary-immune-response` (owner), `secondary-response-memory-cells` (owner), `fever-set-point`, `natural-selection`, `counting-permutations`, `epidemic-r0`.

### 2.2 Psychology for adults

Scope rule: adult life and work. Praise, rewards and delay in children belong to `childhood/` E4 and E7.

**P1 · `psychology/emotion/what-makes-people-happy/` · 钱能买到多少快乐 / How Much Happiness Money Buys**
Q: 收入翻倍，人会快乐多少，能快乐多久？
Ch: 1 "快乐"的两种量法：对生活的评价和当下的感受 · 2 收入和快乐：一条对数曲线 · 3 有没有封顶：两项研究的争论和和解 ·
4 伊斯特林悖论：国家富了，人没更快乐？ · 5 适应：中奖者和事故幸存者 · 6 哪些事适应不了：失业、通勤、噪音 ·
7 和别人比 · 8 回忆和经历不一样：峰终规律 · 9 哪些结论站住了 · 10 前沿 · 11 把钱和时间花在哪
Labs: log-income curve with a plateau for an unhappy minority (reproduces both published patterns); adaptation
model with partial return to baseline; relative-income model (everyone's income doubles); peak–end calculator.
Link: `prospect-theory-loss-aversion`, `exp-log`, `regression-correlation`, `mean-vs-median-long-tail`, `behavioural-replication-record`.

**P2 · `psychology/social/why-we-go-along/` · 为什么人会跟着别人走 / Why We Go Along with Others**
Q: 明明看得出别人错了，为什么还是跟着说？
Ch: 1 阿希的线段：三分之一的回答跟了错的 · 2 两种理由：怕不合群，和以为别人知道得多 · 3 米尔格拉姆的电击实验和后来的重读 ·
4 斯坦福监狱实验为什么不算数 · 5 旁观者：人越多越没人帮？ · 6 人人都以为别人赞成 · 7 讨论之后更极端 ·
8 少数派怎么改变多数 · 9 哪些实验站住了 · 10 前沿：线上的从众 · 11 怎样让一个房间里的人敢说不同意见
Labs: Asch task the reader takes against simulated confederates; diffusion of responsibility (1 − (1 − p)ⁿ
against the published helping rates); bounded-confidence opinion model (Deffuant) for polarisation;
pluralistic-ignorance threshold model.
Link: `threshold-cascade` (owner), `information-cascade-herding` (owner), `schelling-segregation`, `condorcet-jury-theorem`, `behavioural-replication-record`.

**P3 · `psychology/emotion/what-stress-does/` · 压力对身体和脑做了什么 / What Stress Does to Body and Brain**
Q: 同样的压力，为什么有时让人发挥更好，有时把人压垮？
Ch: 1 几秒钟的反应和几十分钟的反应 · 2 皮质醇的回路：自己关掉自己 · 3 倒 U 曲线，和它其实多不牢靠 ·
4 长期压力：回路关不掉以后 · 5 可控和可预期：同样的电击，不同的后果 · 6 习得性无助，和五十年后的改写 ·
7 评估：是威胁还是挑战 · 8 职位越低压力越大：白厅研究 · 9 运动、冥想、社会支持各有多少证据 · 10 前沿 ·
11 分清哪种压力该减、哪种该留
Labs: HPA-axis negative-feedback model (single stressor pulse versus repeated load; feedback gain weakens);
demand–resource appraisal model; inverted-U with task difficulty moving the peak.
Link: `feedback`, `steady-state-set-point`, `pid-controller`, `confounding-causal-diagram`, `behavioural-replication-record`.

**P4 · `psychology/motivation/what-keeps-us-going/` · 干劲是从哪来的 / Where Motivation Comes From**
Q: 为什么有些事不用催就想做，有些事怎么逼自己也拖着？
Ch: 1 想要和喜欢是两套系统 · 2 期望 × 价值 · 3 截止日期前干劲陡升：拖延的公式 · 4 离目标越近跑得越快 ·
5 自主、胜任、归属 · 6 给钱以后反而不想做了？成年人和工作场合的证据 · 7 具体而难的目标 · 8 心流的条件 ·
9 意志力会用完吗：一个没重现的著名理论 · 10 前沿 · 11 给一件拖着的事重新搭结构
Reward prediction error and its temporal-difference lab belong to `psychology/behaviour/how-habits-form` (in
progress): link, do not rebuild.
Labs: vigour model (response rate rises with the average reward rate, the opportunity cost of time); temporal
motivation theory (expectancy × value ÷ (1 + impulsiveness × delay)) with a deadline; goal-gradient model.
Link: `present-bias-hyperbolic-discounting` (owner), `bandit-arms`, `incentives`, `goodharts-law`, `behavioural-replication-record`.

**P5 · `psychology/cognition/why-we-believe-wrong-things/` · 为什么聪明人也会信错的东西 / Why Smart People Believe Wrong Things**
Differs from `psychology/decision/why-we-choose-badly` (choices): this is about beliefs and evidence.
Q: 证据摆在面前，人为什么还是不改主意？
Ch: 1 只找支持自己的证据：2-4-6 游戏 · 2 四张卡片 · 3 同一份证据，两边都更坚定 · 4 听多了就觉得是真的 ·
5 事后都觉得早知道 · 6 "越不懂越自信"那张图有多少是统计假象 · 7 理想的更新者会怎么做 ·
8 辟谣会适得其反吗：没重现 · 9 哪些站住了 · 10 前沿：模型生成的内容和信念 · 11 四个给自己用的检查
Labs: the Wason 2-4-6 game against a hidden rule; Dunning–Kruger pattern produced from noisy self-estimates and
a better-than-average shift alone; biased assimilation versus a Bayesian updater on the same evidence stream.
Link: `bayes` (owner), `overconfidence-calibration` (owner), `availability-representativeness`, `regression-to-the-mean`, `base-rate-neglect`, `behavioural-replication-record`.

**P6 · `psychology/individual/what-tests-measure/` · 智商和性格测验量的是什么 / What IQ and Personality Tests Measure**
Q: 一个分数怎么可能代表一个人的聪明或性格？
Ch: 1 各科成绩总是一起高一起低 · 2 从相关表里抽出一个因子 · 3 信度：再测一次差多少 · 4 效度：分数能预测什么、预测多少 ·
5 大五人格是怎么数出来的 · 6 MBTI 为什么不被采用 · 7 遗传率是什么、不是什么 · 8 一代比一代分数高 ·
9 测验的偏差与公平 · 10 前沿 · 11 读一份测评报告
Labs: factor analysis on a correlation matrix the reader edits (one factor's share of variance); twin ACE model
(heritability changes when the environment's spread changes); test–retest noise turning a continuous trait into
flipping types.
Link: `regression-correlation`, `eigen`, `regression-to-the-mean`, `confounding-causal-diagram`, `mendelian-inheritance`, `signaling`.

### 2.3 Investment depth

**I1 · `investment/derivatives/what-volatility-is/` · 波动率是什么，能不能拿来交易 / What Volatility Is, and Whether It Can Be Traded**
Differs from `a-fair-price-for-a-bet` (owns the smile and Heston) and from `what-the-greeks-measure` (in
progress; owns the theta–gamma break-even move and the earnings volatility crush: link, do not rebuild). This
essay owns measuring, forecasting and trading volatility itself.
Q: 期权价格里那个"波动率"，和后来真正发生的波动，差出来的那一块是谁赚走了？
Ch: 1 已实现波动率怎么量，样本多短就不可信 · 2 波动会扎堆：平静和动荡各成一段 · 3 隐含波动率是价格的另一种写法 ·
4 VIX 是怎么从一排期权算出来的 · 5 隐含通常高于实现：卖保险的溢价 · 6 这笔溢价的代价：平时小赚，偶尔巨亏 ·
7 期限结构和 VIX 期货的展期损耗 · 8 股价跌时波动涨 · 9 2018 年 2 月：一夜归零的做空波动率产品 ·
10 前沿 · 11 读一张波动率曲面
Labs: GARCH(1,1) path generator with estimated-versus-true volatility; VIX from a strip of option prices;
monthly return series of a short-variance position (many small gains, rare large losses; the reader sets the
premium and the tail); VIX-futures roll in contango.
Link: `implied-volatility-smile-fat-tails` (owner), `heston-stochastic-volatility` (owner), `geometric-brownian-motion`, `greeks-delta-hedging`, `volatility-drag-geometric-return`, `fat-tails-levy-stable`.

**I2 · `investment/derivatives/how-option-strategies-pay/` · 期权组合到底在赌什么 / What an Option Strategy Is Really Betting On**
Write after `what-the-greeks-measure` is live: it owns position Greeks per strategy, so ch8 links there and
shows only the value curve. Differs from `what-the-wheel-earns` (one strategy, with a backtest).
Q: 价差、跨式、铁鹰，这些组合各自在赌哪一件事？
Ch: 1 四块积木和到期损益图 · 2 垂直价差：用上限换成本 · 3 跨式和宽跨式：赌动不赌方向 · 4 铁鹰和蝶式：赌不动 ·
5 日历价差：赌时间和期限结构 · 6 领口和保护性看跌：保险多少钱 · 7 胜率高不等于期望为正 ·
8 到期之前的损益：同一个组合的三张脸 · 9 "收租"类策略的长期记录 · 10 前沿 · 11 下单前把一个组合翻译成一句话
Labs: leg-by-leg payoff builder priced with Black–Scholes before expiry (time and volatility sliders);
probability of profit versus expected value under a chosen distribution; calendar spread under a shifting
term structure.
Link: `option-payoffs-put-call-parity` (owner), `black-scholes-formula-pde`, `greeks-delta-hedging`, `covered-call-equals-short-put`, `premium-is-not-profit`, `put-write-index-evidence`.

**I3 · `investment/basics/index-or-active/` · 指数基金凭什么赢 / Why Index Funds Win**
Differs from `what-a-stock-is-worth`, where `active-management-arithmetic` is one chapter.
Q: 什么都不挑的指数基金，为什么长期排在多数基金经理前面？
Ch: 1 指数是怎么编出来的：市值加权和调样 · 2 主动的算术：平均必然等于市场，再减去费用 · 3 历年记录：多少基金跑输 ·
4 少数几只股票贡献了全部超额 · 5 去年的冠军今年怎样 · 6 运气还是本事：一千个抛硬币的经理 ·
7 ETF 怎么贴住指数：申购赎回套利 · 8 大家都买指数会怎样 · 9 效率较低的市场里主动是否更值 · 10 前沿 ·
11 读一只基金的说明书
Labs: skewed-returns simulator (pick N stocks at random and compare with the index); luck-versus-skill
distribution of manager alphas with and without true skill; ETF creation–redemption arbitrage band.
Link: `active-management-arithmetic` (owner), `efficient-markets-random-walk`, `factor-models-alpha`, `fees-compounding`, `diversification`, `survivorship-bias`.

**I4 · `investment/basics/how-a-trade-gets-done/` · 一笔买卖是怎么成交的 / How a Trade Gets Done**
Q: 按下"买入"以后，是谁把股票卖给了我，价格是谁定的？
Ch: 1 订单簿：排队的限价单 · 2 市价单和限价单的取舍 · 3 买卖价差是做市商的工资 · 4 对手可能比你知道得多：价差的另一半 ·
5 大单会推动价格：平方根规律 · 6 开盘和收盘的集合竞价 · 7 高频交易在做什么 · 8 期权为什么价差更宽 ·
9 涨跌停、熔断和 T+1 · 10 前沿 · 11 下一张单前想清楚的三件事
Labs: limit-order-book simulator (random order flow; the reader sends market and limit orders); Glosten–Milgrom
spread from the share of informed traders; execution of a large order sliced over time under square-root impact.
Link: `lemons-market`, `auctions`, `bayes`, `supply-demand`, `margin-leverage-central-clearing`, `short-selling-squeeze`.

**I5 · `investment/portfolio/how-leverage-cuts-both-ways/` · 杠杆、保证金和爆仓 / Leverage, Margin and Blow-ups**
Q: 两倍杠杆为什么不是两倍收益，而爆仓为什么总发生在最不该卖的时候？
Ch: 1 杠杆放大的是什么 · 2 保证金和强平价 · 3 触线的概率：价格在到期前碰一次就够 · 4 杠杆 ETF 的每日重置和损耗 ·
5 最优杠杆：超过以后长期增长反而下降 · 6 借钱的成本 · 7 期货和期权里的隐含杠杆 · 8 被迫卖出和连锁 ·
9 长期资本管理公司 · 10 前沿 · 11 给自己的仓位算三个数
Labs: daily-reset leveraged ETF against its index over chosen paths; margin-call probability as a first-passage
problem; long-run growth rate versus leverage (Kelly peak and the cliff after it).
Link: `kelly-criterion` (owner), `volatility-drag-geometric-return` (owner), `margin-leverage-central-clearing`, `gamblers-ruin-first-passage`, `fire-sales-liquidity-spiral`, `procyclical-leverage`.

**I6 · `investment/basics/how-to-read-financial-statements/` · 三张财务报表是怎么连在一起的 / How the Three Financial Statements Fit Together**
Q: 一家公司利润很高，为什么账上可能没钱？
Ch: 1 一家小店的十笔交易 · 2 资产负债表：某一天的快照 · 3 利润表：一段时间的账 · 4 现金流量表：把利润还原成现金 ·
5 应计：收入不等于收款 · 6 折旧、存货和营运资金 · 7 净资产收益率拆成三块 · 8 回购、增发和股权激励 ·
9 利润质量和常见的美化手法 · 10 前沿 · 11 十分钟读一份年报的顺序
Labs: a toy company whose transactions post to all three statements at once; DuPont decomposition with
leverage; accrual choices (revenue timing, depreciation life) moving profit while cash stays the same.
Link: `dcf-valuation`, `valuation-multiples-pe`, `leverage-balance-sheet`, `stocks-bonds`, `goodharts-law`.

### 2.4 History through mechanisms

Rule for this direction: an essay qualifies only if the central argument can be run as a model.

**Y1 · `history/economy/why-the-industrial-revolution-started-in-britain/` · 工业革命为什么先在英国发生 / Why the Industrial Revolution Began in Britain**
Differs from `economics/growth/why-some-countries-got-rich` (growth theory): this is one historical case and
the competing explanations for it.
Q: 一千多年收入几乎不动，为什么偏偏在 1760 年后的英国动了？
Ch: 1 马尔萨斯陷阱：多出来的粮食变成了更多的人 · 2 大分流的数据 · 3 工资贵、煤便宜：机器只在英国划算 ·
4 制度：产权、议会和国债 · 5 知识：工匠和科学之间的桥 · 6 为什么不是江南 · 7 蒸汽机的效率是一点点磨出来的 ·
8 起步其实很慢 · 9 工人的生活是变好还是变坏 · 10 几种解释各自解释不了什么 · 11 今天还能借用的部分
Labs: Malthusian model (a productivity gain decays back to subsistence; a sustained growth rate escapes);
profitability of a machine by wage and capital cost (induced innovation, the reader sets the two prices);
steam-engine fuel use falling along a learning curve.
Link: `solow-steady-state-convergence`, `institutions-growth-evidence` (owner), `ideas-nonrival-increasing-returns`, `wrights-law-cost-curve`, `logistic-growth`, `carnot-cycle`.

**Y2 · `history/economy/how-money-changed-shape/` · 钱是怎么一步步变成今天这样的 / How Money Took Its Present Shape**
Differs from `economics/money/where-money-comes-from` (how money works now): this is the sequence of failures
that produced it.
Q: 从贝壳到金属到纸到一串数字，每一次换形态是被什么逼出来的？
Ch: 1 以物易物的故事和记账的证据 · 2 金属：称重到铸币 · 3 减成色：君主的隐形税 · 4 劣币驱逐良币 ·
5 交子：纸币出现在四川 · 6 宋元明的纸币为什么都贬到作废 · 7 白银流入和明清 · 8 金本位怎么自动调平贸易 ·
9 布雷顿森林到信用货币 · 10 前沿 · 11 每一种钱靠什么让人相信
Labs: Gresham's law simulation (two coins, one legal rate, holders choose which to spend); debasement and
seigniorage with price response; price–specie-flow adjustment between two countries.
Link: `money-as-iou` (owner), `quantity-theory-inflation`, `hyperinflation-seigniorage`, `money-hierarchy-settlement`, `trilemma-exchange-rate-regimes`, `bank-run`.

**Y3 · `history/states/why-dynasties-cycle/` · 王朝为什么有周期 / Why Dynasties Rise and Fall in Cycles**
Q: 一个运转了两百年的国家，是被外面打垮的，还是自己先空了？
Ch: 1 中国王朝的寿命分布 · 2 人口涨、人均降、税收跟不上 · 3 土地集中和税基流失 · 4 精英过剩 · 5 复杂性的回报递减 ·
6 团结会随世代消退 · 7 气候和瘟疫：明末和罗马 · 8 外敌是原因还是最后一根稻草 · 9 把历史写成方程的批评 ·
10 前沿 · 11 读"某国要衰落了"这类文章
Labs: demographic–fiscal model (population, state revenue and unrest coupled; cycles emerge and their length
depends on two rates); marginal return on complexity; tax-base erosion when exempt land grows.
Link: `logistic-growth`, `deficit-primary-balance`, `sovereign-default-restructuring`, `survivorship-bias`, `threshold-cascade`, `institutions-trust`.

**Y4 · `history/states/how-the-keju-selected-officials/` · 科举是怎么选人的 / How the Imperial Examinations Selected Officials**
Q: 一场考了一千三百年的考试，选出来的是能力、运气，还是家底？
Ch: 1 三级考试和每一级的录取率 · 2 多轮淘汰里运气占多少 · 3 分省名额：公平和择优的取舍 ·
4 考试作为信号：考的内容没用也有用 · 5 八股文：指标变成目标 · 6 寒门能上去多少：两派史学家的数据 ·
7 糊名、誊录和防作弊 · 8 一个帝国为什么需要它 · 9 1905 年废除以后发生了什么 · 10 前沿 ·
11 和今天的选拔考试对照着看
Labs: multi-stage tournament with noisy scores (share of the top 1% by true ability who pass); regional quota
against pooled ranking; signalling model where exam effort is costly but uninformative about skill.
Link: `signaling` (owner), `goodharts-law` (owner), `regression-to-the-mean`, `skill-premium-education-race`, `small-sample-variability`.

**Y5 · `history/technology/why-inventions-spread-slowly/` · 好发明为什么要几十年才普及 / Why Good Inventions Take Decades to Spread**
Q: 活字印刷在中国先出现，电动机比蒸汽机好，为什么都等了很久才被用起来？
Ch: 1 普及是一条 S 形曲线 · 2 活字的账：几千个字和二十几个字母 · 3 电气化：工厂要先重新盖一遍 · 4 配套的东西没到位 ·
5 先到的标准锁住后来的：键盘和轨距 · 6 集装箱：一个箱子等了一整套港口 · 7 越造越便宜 · 8 谁会拦着 ·
9 这些故事里哪些被讲过头了 · 10 前沿：今天的通用技术 · 11 估一项新技术还要多久
Labs: Bass diffusion model fitted to historical adoption curves; break-even print run for movable type versus
woodblock as the character set grows; productivity J-curve when complementary investment comes first.
Link: `wrights-law-cost-curve` (owner), `network-effects-critical-mass`, `lock-in-switching-costs`, `threshold-cascade`, `logistic-growth`, `ideas-nonrival-increasing-returns`.

### 2.5 Everyday machines

**T1 · `engineering/flight/why-planes-fly/` · 飞机为什么能飞 / Why Planes Fly**
Q: 几百吨的东西，靠什么被空气托住？
Ch: 1 流行解释错在哪 · 2 机翼把空气往下推 · 3 环量：上表面为什么更快 · 4 迎角和失速 · 5 升力和阻力的账 ·
6 翼尖涡和细长机翼 · 7 滑翔比：没动力能飞多远 · 8 喷气发动机的推力 · 9 航程公式 · 10 前沿 ·
11 坐在窗边能看到的
Labs: flow around a Joukowski aerofoil with circulation set by the trailing-edge condition (angle of attack
→ lift, stall marked); lift–drag polar and best glide speed; Breguet range with fuel fraction.
Link: `newton-laws`, `pressure`, `mechanical-energy`, `similarity-scaling`, `square-cube-structural-scaling`.

**T2 · `tech/medical/how-we-see-inside-the-body/` · X 光、CT、B 超和核磁是怎么看见身体里面的 / How X-rays, CT, Ultrasound and MRI See Inside the Body**
Q: 不切开身体，四种机器各靠什么得到一张里面的图？
Ch: 1 X 光：一张影子 · 2 CT：从很多张影子算回断面 · 3 B 超：听回声的时间 · 4 多普勒看血流 ·
5 核磁：让氢核一起转再听它们 · 6 用梯度给位置编码：图像是一次傅里叶变换 · 7 T1、T2 为什么能分出组织 ·
8 PET：让病灶自己发光 · 9 辐射剂量怎么比 · 10 前沿 · 11 读一份影像报告的几个词
Labs: filtered back-projection (the reader chooses the number of angles and watches the slice appear);
k-space sampling to image (drop the centre or the edges); ultrasound time-of-flight with two tissue layers.
Link: `fourier`, `sampling`, `doppler-effect`, `resonance`, `radioactive-decay-half-life`, `em-spectrum-photon-energy`, `convolution`.

**T3 · `tech/vehicles/how-an-engine-moves-a-car/` · 油车和电车是怎么把能量变成前进的 / How Engines and Motors Move a Car**
Q: 同样跑一百公里，油车为什么要变速箱、要浪费七成的能量，而电车不用？
Ch: 1 四冲程在 p–V 图上 · 2 压缩比和效率上限 · 3 扭矩曲线为什么中间鼓 · 4 变速箱：把窄的转速范围摊开 ·
5 电机：零转速就有最大扭矩 · 6 一百公里的能量去哪了 · 7 刹车把动能变成热，或者收回来 · 8 风阻随速度的平方 ·
9 充电为什么后半段慢 · 10 前沿 · 11 读一张参数表
Labs: Otto cycle with compression ratio; wheel-force curves by gear against a motor's single curve; energy
ledger per 100 km (drag, rolling, braking, regeneration) at a chosen speed profile.
Link: `carnot-cycle`, `first-law-thermodynamics`, `mechanical-energy`, `electromagnetic-induction`, `cc-cv-fast-charging`, `three-phase-power`.

**T4 · `tech/home/how-noise-cancelling-works/` · 降噪耳机是怎么把声音"抵消"掉的 / How Noise-Cancelling Headphones Work**
Q: 再发出一个声音，怎么反而变安静了？
Ch: 1 两列波相加可以是零 · 2 差一点点相位会怎样 · 3 为什么只对低频管用 · 4 前馈：先听到再抵消 ·
5 反馈：在耳朵里纠错，和啸叫 · 6 自己学出滤波器 · 7 延迟预算：几十微秒 · 8 通透模式和通话降噪 ·
9 耳压感从哪来 · 10 前沿 · 11 读耳机的降噪曲线
Labs: cancellation depth against phase and amplitude error; LMS adaptive filter learning an unknown path on
real noise samples; feedback loop gain against stability margin.
Link: `interference` (owner), `sound-waves`, `lti`, `convolution`, `feedback`, `pid-controller`, `sampling`.

### 2.6 Food science

**F1 · `food/cooking/why-cooking-times-vary/` · 一块肉要煮多久 / How Long Food Takes to Cook**
Q: 厚一倍的肉，为什么要煮四倍的时间？
Ch: 1 热是一层层传进去的 · 2 厚度加倍，时间变四倍 · 3 鸡蛋：几度发生什么 · 4 肉：蛋白收缩和胶原变软是两件事 ·
5 低温慢煮：把温度和时间拆开 · 6 离火以后还在熟 · 7 高压锅和高原 · 8 微波从里面加热吗 · 9 杀菌是温度乘时间 ·
10 前沿 · 11 给一个新食材估时间
Labs: 1-D and spherical heat diffusion with centre and surface temperatures (egg, steak, whole bird; resting
included); log-reduction of bacteria by temperature and hold time; boiling point against pressure.
Link: `first-law-thermodynamics`, `kinetic-theory`, `activation-energy`, `similarity-scaling`, `building-heat-loss`, `latent-heat-refrigerant`.

**F2 · `food/cooking/why-browning-tastes-good/` · 为什么煎过烤过的更香 / Why Browned Food Tastes Better**
Differs from `soy-sauce-browning` (months at room temperature): this is the fast, hot case and the water limit.
Q: 同一块肉，水煮和油煎为什么是两种味道？
Ch: 1 两种褐变：美拉德和焦糖化 · 2 有水的地方过不了一百度 · 3 表面先干，才开始变色 · 4 温度每升十度快多少 ·
5 小苏打为什么让洋葱更快上色 · 6 香味分子是哪些 · 7 "锁住肉汁"是错的；那先煎还是后煎 · 8 锅气 · 9 丙烯酰胺和焦煳的风险 ·
10 前沿 · 11 让任何东西更香的四个旋钮
Labs: surface-drying model (evaporation holds the surface at 100 °C until a crust forms; pan temperature and
moisture set the delay); Arrhenius rate against temperature and pH; sear-first versus sear-last temperature
profiles through the thickness.
Link: `soy-sauce-browning` (owner of the reaction), `activation-energy`, `collision-theory`, `odour-activity-value`, `latent-heat-refrigerant`, `ph-scale`.

**F3 · `food/cooking/how-bread-rises/` · 面团是怎么变成面包和馒头的 / How Dough Becomes Bread**
Q: 面粉加水，为什么揉一揉、等一等，就能撑起一屋子的气孔？
Ch: 1 面筋：两种蛋白结成的网 · 2 含水量和烘焙百分比 · 3 酵母吃糖吐气 · 4 温度决定发多快 · 5 网兜住气，气撑开网 ·
6 进炉的头几分钟 · 7 淀粉糊化定型 · 8 蒸和烤：馒头为什么没有皮 · 9 碱和盐在面条里干什么 · 10 前沿 ·
11 一次失败的面团怎么查原因
Labs: yeast growth and CO₂ output against temperature and sugar; gas-cell expansion in the oven (gas law plus
water vapour) until the crumb sets; baker's-percentage calculator tied to a dough-strength model.
Link: `logistic-growth`, `enzymes`, `kinetic-theory`, `moromi-microbial-relay`, `koji-making-heat`, `ph-scale`.

**F4 · `food/drinks/how-coffee-and-tea-extract/` · 咖啡和茶是怎么泡出味道的 / How Coffee and Tea Give Up Their Flavour**
Q: 同一包豆子，为什么有时酸、有时苦、有时刚好？
Ch: 1 萃取率和浓度：两个数说清一杯咖啡 · 2 先出酸、后出甜、最后出苦 · 3 研磨粗细和表面积 · 4 水温和时间 ·
5 意式：九个大气压和通道效应 · 6 冷萃为什么不酸 · 7 六大茶类：差在氧化多少 · 8 茶为什么会涩 ·
9 咖啡因：一杯有多少、留多久 · 10 前沿 · 11 一杯不好喝时先调哪个
Labs: two-pool extraction kinetics (fast acids, slow bitters) plotted on the brew-control chart; grind-size
distribution against yield; caffeine level over a day from cups and half-life.
Link: `dissolution-saturation`, `brownian-motion-diffusion`, `enzymes`, `collision-theory`, `drug-half-life-plateau`, `ph-scale`.

**F5 · `food/flavor/why-spicy-is-not-a-taste/` · 辣为什么不是一种味道 / Why Spicy Is Not a Taste**
Q: 舌头只认五种味道，那辣、麻、凉和"香"是从哪来的？
Ch: 1 五种味觉和各自的受体 · 2 "舌头地图"是错的 · 3 辣：一个测温度的受体被骗了 · 4 麻：五十赫兹的震动感 ·
5 凉：薄荷骗的是另一个 · 6 吃辣为什么会习惯 · 7 闻：几百种受体的组合码 · 8 捏住鼻子就尝不出 ·
9 强度加倍，感觉加多少 · 10 前沿 · 11 给一道菜分层
Labs: combinatorial odour code (receptor activation patterns for mixed molecules); intensity perception under
Stevens' power law by sense; capsaicin desensitisation over repeated exposure.
Link: `umami-synergy` (owner), `odour-activity-value` (owner), `protein-hydrolysis-taste`, `action-potential`, `signal-detection-theory`.

### 2.7 Society and law

**S1 · `society/population/why-fewer-babies/` · 人口为什么会变少、变老 / Why Populations Shrink and Age**
Differs from the chapters `demographics-dependency-growth`, `pension-paygo-dependency` and
`housing-demand-demographics` (consequences): this owns the mechanics of population itself.
Q: 生育率今天降下来，为什么人口要几十年后才开始减，而且很难再升回去？
Ch: 1 人口金字塔怎么读 · 2 总和生育率和 2.1 · 3 推迟生育会让数字暂时偏低 · 4 惯性：已经出生的人决定未来三十年 ·
5 人口转变的四个阶段 · 6 生育率为什么跟着收入和教育降 · 7 计划生育改变了多少 · 8 鼓励生育的政策效果有多大 ·
9 预测为什么总要修正 · 10 前沿 · 11 读一条人口新闻
Labs: cohort-component projector (set fertility, mortality and migration; watch the pyramid and the lag);
tempo-adjusted fertility; dependency ratio under retirement-age choices.
Link: `demographics-dependency-growth` (owner), `pension-paygo-dependency` (owner), `retirement-age-levers`, `survival-curve-gompertz`, `logistic-growth`, `housing-demand-demographics`.

**S2 · `society/inequality/why-the-rich-get-richer/` · 贫富差距是怎么拉开的 / How the Gap Between Rich and Poor Opens**
Q: 起点一样、规则公平的一群人，为什么过一阵财富也会集中到少数人手里？
Ch: 1 收入和财富是两回事 · 2 洛伦兹曲线和基尼系数 · 3 纯靠运气的交换也会集中 · 4 顶端为什么是幂律 ·
5 资本回报和经济增速 · 6 技能、教育和赢家通吃 · 7 代际流动：父母的位置传下去多少 · 8 税和转移支付之前、之后 ·
9 数据之争：同一个国家两套结论 · 10 前沿 · 11 读一个"前 1% 拥有多少"的数字
Labs: random-exchange (yard-sale) model with a redistribution rate; Lorenz curve and Gini from a
distribution the reader shapes; mobility as a Markov matrix between income fifths over generations.
Link: `ppp-balassa-samuelson-gini` (owner), `preferential-attachment-hubs`, `mean-vs-median-long-tail`, `markov-chains`, `skill-premium-education-race`, `veil-of-ignorance`.

**S3 · `society/cities/why-cities-grow/` · 城市为什么越大越强、越大越挤 / Why Cities Grow, and Why They Clog**
Q: 大城市又贵又堵，为什么人和公司还是往里挤？
Ch: 1 挤在一起的三种好处 · 2 城市大一倍，产出多不止一倍 · 3 城市规模的排名规律 · 4 离中心越远越便宜：地租梯度 ·
5 通勤时间几千年没怎么变 · 6 修路为什么不解堵 · 7 多一条路反而更慢 · 8 密度、地铁和房价 · 9 户籍和城市等级 ·
10 前沿 · 11 看一座城市的四张图
Labs: random proportional growth producing the rank–size rule; monocentric bid-rent model (transport cost
and income move the gradient); Braess network where adding a link raises everyone's travel time.
Link: `land-value-location-rent` (owner), `zipf-law`, `network-effects-critical-mass`, `schelling-segregation`, `preferential-attachment-hubs`, `housing-supply-elasticity`.

**S4 · `society/law/how-courts-decide/` · 法院是怎么判案的 / How Courts Decide**
Q: 证据永远不完整，法院凭什么敢下判决？
Ch: 1 民事和刑事是两套规则 · 2 谁来举证 · 3 证明标准是一道门槛：错放和错判的交换 · 4 证据怎么改变概率，和检察官谬误 ·
5 多人裁判比一个人准吗 · 6 大陆法和英美法 · 7 二审和再审在查什么 · 8 多数案子没有判决：和解与认罪 ·
9 赔多少：让粗心的人付出代价 · 10 前沿 · 11 读一份判决书
Labs: proof threshold on two overlapping evidence distributions (wrongful convictions against wrongful
acquittals); prosecutor's fallacy calculator; settlement range from each side's win probability and costs.
Link: `signal-detection-theory` (owner), `positive-predictive-value`, `base-rate-neglect`, `condorcet-jury-theorem`, `game-theory`, `incentives`.

**S5 · `society/cooperation/why-strangers-cooperate/` · 陌生人之间为什么能合作 / Why Strangers Cooperate**
Q: 占便宜明明更划算，为什么大多数人大多数时候不这么做？
Ch: 1 一次性的困境 · 2 重复就不一样了 · 3 一场程序比赛，赢的是最简单的那个 · 4 出错的时候要宽容一点 ·
5 名声：你没见过我，但听说过 · 6 公共品实验：贡献会慢慢掉 · 7 允许惩罚以后 · 8 公地不一定是悲剧 ·
9 哪些实验站住了 · 10 前沿 · 11 设计一个让人愿意合作的规则
Labs: iterated prisoner's dilemma tournament with noise (the reader enters a strategy); public-goods game
with and without costly punishment; shared-resource harvest with a regeneration rate.
Link: `prisoners-dilemma` (owner), `game-theory`, `market-failure`, `institutions-trust`, `logistic-growth`, `strategic-voting`.

### 2.8 Language and arts

**L1 · `language/writing/how-chinese-characters-work/` · 汉字是怎么造出来、又怎么被认出来的 / How Chinese Characters Are Built and Read**
Learning to talk belongs to `childhood/learning/how-children-learn-to-talk`; this essay is the writing system.
Q: 几千个各不相同的方块，人是怎么记住、认出、打出来的？
Ch: 1 世界上的三类文字 · 2 造字的几种办法 · 3 形声字占八成：声旁有多准 · 4 部首在管什么 · 5 甲骨到楷书：越写越快 ·
6 两千五百个字覆盖百分之九十八 · 7 一个字带多少信息 · 8 读的时候眼睛和脑在做什么 · 9 拼音输入法在猜你想打的字 ·
10 前沿 · 11 认一个没见过的字
Labs: coverage curve by character frequency; phonetic-component reliability explorer (how often the
phonetic predicts the sound); pinyin input as a bigram language model ranking candidates; bits per
character against bits per letter.
Link: `zipf-law` (owner), `heaps-law-vocabulary-growth`, `language-redundancy-entropy-rate`, `word-length-efficient-coding`, `phonemes`, `information-entropy`.

**L2 · `language/change/how-languages-change/` · 语言为什么会变 / Why Languages Change**
Q: 没有人决定要改，为什么一千年前的话今天听不懂了？
Ch: 1 唐诗用今天的音为什么不押韵 · 2 音变是成规律的 · 3 用规律倒推祖先语言 · 4 一个新说法的普及是 S 形曲线 ·
5 是选择还是漂变 · 6 实词磨成虚词 · 7 声调是怎么长出来的 · 8 方言和语言的界线 ·
9 用词汇算分家时间：为什么不准 · 10 前沿：网络语言 · 11 听一种方言时找对应规律
Labs: sound-change rules applied to a word list (and run backwards to reconstruct); agent model of a new
variant spreading with and without bias; exponential replacement of a core word list over time.
Link: `phonemes` (owner), `vowel-formants`, `logistic-growth`, `natural-selection`, `threshold-cascade`, `radioactive-decay-half-life`.

**L3 · `arts/music/why-rhythm-moves-us/` · 节奏为什么让人想动 / Why Rhythm Makes Us Move**
Sibling of `arts/music/why-notes-sound-good-together` (pitch); this is time.
Q: 一串时间上的敲击，为什么有的让人想跟着点头，有的不会？
Ch: 1 拍子是脑子里补出来的 · 2 强弱分组：节拍 · 3 人偏爱的速度 · 4 切分：打在意料之外 ·
5 律动感是一条倒 U 曲线 · 6 摇摆和不均分 · 7 三对二：时间上的比例 · 8 跟拍：身体里的振子 ·
9 鼓机、量化和"人味" · 10 前沿 · 11 给一段鼓点数拍子
Labs: step sequencer with a syncopation index and groove rating; phase-locking oscillator that follows a tap
tempo (and loses it when the tempo shifts too far); polyrhythm ratios on two rings; swing-ratio slider.
Link: `simple-ratios-shared-harmonics`, `beats-and-roughness`, `consonance-culture`, `resonance`, `fourier`.

**L4 · `arts/film/how-film-editing-works/` · 镜头一秒钟换一次，为什么看着不跳 / Why Film Cuts Don't Feel Like Jumps**
Q: 画面突然整个换掉，观众为什么常常根本没注意到？
Ch: 1 一秒二十四张静止的画 · 2 快门和运动模糊 · 3 连贯剪辑的几条规矩 · 4 轴线：左右不能反 · 5 在动作中间剪 ·
6 眼睛在看哪：所有人看同一个点 · 7 没看见的剪辑 · 8 同一张脸，接不同的画面 · 9 一百年来镜头越来越短 ·
10 前沿：竖屏短视频 · 11 看一场戏时数它的剪辑
Labs: apparent motion and flicker against frame rate and shutter angle; axis-of-action map (camera positions
that keep or break screen direction); shot-length distribution of films by decade.
Link: `working-memory-attention`, `eye-vision`, `sampling`, `signal-detection-theory`, `colour-constancy`.

**L5 · `arts/visual/how-perspective-works/` · 一张平的画为什么看着有远近 / How a Flat Picture Shows Depth**
How children draw belongs to `childhood/learning/why-children-draw-that-way`; this is the geometry and the eye.
Q: 画布是平的，远近是怎么"画"上去的？
Ch: 1 一扇窗和一只眼睛 · 2 平行线为什么会相交 · 3 一点、两点、三点透视 · 4 离得近的大多少 ·
5 长卷为什么不用一个视点 · 6 镜头焦距改的不是透视，是站的位置 · 7 滑动变焦 · 8 其他的远近线索：遮挡、空气、阴影 ·
9 大小恒常、错觉和歪像 · 10 前沿 · 11 在一张照片里找消失点
Labs: perspective projection of a scene with a movable eye and picture plane; focal length against camera
distance (dolly zoom); anamorphic image that resolves from one viewpoint.
Link: `matrix-transform`, `similarity-scaling`, `eye-vision`, `convex-lens`, `projection-depth-precision`.

---

## 3. Writing order for the next 12

Rules used: highest-ranked directions first; no essay depends on an unwritten one; neighbours in the list share
no owned concept, so they can be written in parallel; fast, low-risk essays are spread through the list.

| # | Essay | Why here |
|---|---|---|
| 1 | H1 `health/body/what-exercise-changes` | Opens the largest missing area; three standard models |
| 2 | I1 `investment/derivatives/what-volatility-is` | Highest reader value; builds on live essays only |
| 3 | F1 `food/cooking/why-cooking-times-vary` | Exact physics, quickest to write and review |
| 4 | P1 `psychology/emotion/what-makes-people-happy` | Well-known literature with a clear ledger |
| 5 | H4 `health/evidence/how-to-read-a-medical-study` | Gives the other health essays their shared method |
| 6 | Y1 `history/economy/why-the-industrial-revolution-started-in-britain` | Opens history with its strongest model |
| 7 | L1 `language/writing/how-chinese-characters-work` | Standout topic for this readership |
| 8 | H2 `health/body/why-weight-is-hard-to-lose` | High demand; reuses the set-point model |
| 9 | I2 `investment/derivatives/how-option-strategies-pay` | Placed here so the Greeks essay is live first |
| 10 | P2 `psychology/social/why-we-go-along` | Famous experiments; reuses cascade models |
| 11 | T2 `tech/medical/how-we-see-inside-the-body` | Reuses Fourier and sampling pages; pairs with health |
| 12 | S1 `society/population/why-fewer-babies` | Standard projection model; links three live chapters |

Next after these: H3 how-drugs-work, H5 why-we-age, I3 index-or-active, F2 browning, P3 stress, Y2 money, T1 planes.
After the first 12, `health` has three essays (two short of a home tile; H3 and H5 close it) and `history` one.

Review notes for this round (written from model knowledge): the highest-risk chapters are every "what held up"
ledger, all effect sizes in H1, H2, H4 and P1–P5, the historical numbers in Y1–Y4, and every frontier chapter.
A reviewer should check those first; the physics, finance and food models can be checked by running them.
