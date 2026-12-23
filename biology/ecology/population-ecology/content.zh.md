---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
生态学 × 动力系统 {#eyebrow .eyebrow i18n=text fill=1}
:::

# 种群生态学：增长如何被反馈改变 {#title}

::: prose page-2
先让种群增长，再把有限资源和捕食者放回系统。拖动参数，观察“多一点个体”怎样改变下一刻的增长。 {#tagline .tagline i18n=text fill=1}
:::

::: strings
nav0: 0 先看增长
nav1: 1 承载力反馈
nav2: 2 捕食者介入
nav3: 3 收束检查
:::

::: prose step0
第 0 步 · 从一条曲线开始 {#s0k .step-kicker i18n=text fill=1}
:::

## 没有限制时，增长为什么会越来越快？ {#s0title}

::: prose step0-2
每个个体都能留下后代，增长率 **r** 会把现有数量放大。先把资源限制关掉，感受指数增长；再调回 logistic 模型，看曲线如何弯下来。 {#s0explain .explain fill=1}
:::

::: strings
n0Lab: 初始数量 N₀
rLab: 内禀增长率 r
kLab: 承载力 K
timeLab: 观察时刻 t
nowLabel: 当前数量
rateLabel: 此刻净增长
gapLabel: 距离 K
:::

::: prose step0-3
**因果链：**更多个体 → 资源被分摊得更薄 → 每个个体的净增长下降。 {#s0hint .hint fill=1}
:::

::: strings
next1: 继续：把“资源变少”画成反馈 →
:::

::: prose step1
第 1 步 · 承载力不是墙 {#s1k .step-kicker i18n=text fill=1}
:::

## K 附近，为什么增长会停下来？ {#s1title}

::: prose step1-2
把横轴换成种群数量 N，纵轴画出 **dN/dt**。曲线的正负告诉你：数量低于 K 时会增长，超过 K 时会回落。 {#s1explain .explain fill=1}
:::

::: strings
s1hint: K 是反馈平衡点，不是永远不能越过的硬墙。扰动会让 N 在 K 两侧来回移动。
next2: 继续：加入捕食者 →
:::

::: prose step2
第 2 步 · 两个种群互相改写 {#s2k .step-kicker i18n=text fill=1}
:::

## 捕食者为什么会让猎物曲线起伏？ {#s2title}

::: prose step2-2
同一个 logistic 反馈旁边，加入捕食压力。猎物多时捕食者增长，猎物少时捕食者又会下降，两个延迟叠在一起就形成波动。 {#s2explain .explain fill=1}
:::

::: strings
predLab: 捕食压力 a
mortLab: 捕食者死亡率 m
prey: 猎物 N
predator: 捕食者 P
:::

::: prose step2-3
### 把时间曲线折成相图 {#phaseTitle fill=1}

同一组数据换一个坐标系：横轴是猎物 N，纵轴是捕食者 P。轨迹绕圈，说明两个种群的峰值错开，而不是同时涨跌。 {#phaseExplain .phase-explain i18n=text fill=1}
:::

::: prose step2-4
**注意：**这不是“捕食者越多，猎物越少”的静态答案；反馈会把下一时刻的两个数量一起改变。 {#s2hint .hint fill=1}
:::

::: strings
next3: 继续：做一次误解检查 →
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text fill=1}
:::

## 把曲线读成一句因果解释 {#s3title}

::: prose step3-2
选出你认为正确的说法。反馈会指出你混淆了“数量”“增长率”还是“平衡点”。 {#s3explain .explain i18n=text fill=1}
:::

::: prose step3-3
当 N = K 时，logistic 模型的净增长 dN/dt 是： {#quizQ .quiz-question i18n=text fill=1}
:::

::: strings
qA: 最大，因为个体最多
qB: 0，因为资源反馈抵消了增长
qC: 负值，因为承载力会杀死个体
finishTitle: 因果链闭合：
finishBody: 增长率 r 产生变化，K 把资源反馈接回数量 N，捕食者再把两个种群的变化耦合起来。
foot: 双语交互切片 · 种群生态学
good: 答对了：在 N=K 时，资源限制刚好抵消内禀增长。
bad: 再看第 1 步：dN/dt = rN(1−N/K)，把 N=K 代入就会得到 0。
:::
