---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
生物学 × 神经信号 {#eyebrow .eyebrow i18n=text fill=1}
:::

# 动作电位：一次脉冲如何跑过神经元 {#title}

::: prose page-2
先把膜电位推到阈值，再跟着 Na⁺、K⁺ 通道走完一次尖峰。拖动参数，看“全或无”和不应期从曲线里出现。 {#tagline .tagline i18n=text fill=1}
:::

::: strings
nav0: 0 找到阈值
nav1: 1 看尖峰分期
nav2: 2 追踪不应期
nav3: 3 收束检查
:::

::: prose step0
第 0 步 · 阈值是分水岭 {#s0k .step-kicker i18n=text fill=1}
:::

## 刺激更强，尖峰会变得更高吗？ {#s0title}

::: prose step0-2
静息膜电位约为 **−70 mV**。小刺激只留下一个小小的局部电位；一旦跨过阈值，电压门控 Na⁺ 通道会把它推成完整尖峰。把刺激来回推过阈值，找出“全或无”的分界。 {#s0explain .explain fill=1}
:::

::: strings
stimulusLab: 刺激强度
thresholdLab: 阈值
windowLab: 观察窗口
peakLabel: 峰值膜电位
stateLabel: 响应类型
latencyLabel: 到达阈值
s0hint: <strong>因果链：</strong>刺激使膜去极化 → 超过阈值 → Na⁺ 内流的正反馈把电压推到约 +30 mV。辣椒素就能给痛觉神经这样一个刺激，见<a href="../../../food/flavor/why-spicy-is-not-a-taste/#ch2">《辣为什么不是一种味道》第 2 章</a>。
next1: 继续：把尖峰拆成三个阶段 →
:::

::: prose step1
第 1 步 · 离子通道接力 {#s1k .step-kicker i18n=text fill=1}
:::

## 同一条曲线，为什么会先上冲再跌落？ {#s1title}

::: prose step1-2
Na⁺ 通道先快开，电位迅速上升；随后 Na⁺ 通道失活、K⁺ 通道打开，K⁺ 外流让膜电位下降，甚至短暂低于静息值。移动时间游标，把曲线和通道状态对齐。 {#s1explain .explain fill=1}
:::

::: strings
timeLab: 尖峰内时刻
leakLab: 漏电流
naTitle: 快速内流
:::

::: prose step1-3
去极化段打开，随后失活。 {#naBody i18n=text fill=1}
:::

::: strings
kTitle: 延迟外流
:::

::: prose step1-4
复极化与超极化由它主导。 {#kBody i18n=text fill=1}
:::

::: strings
leakTitle: 背景漏电
:::

::: prose step1-5
把膜电位轻轻拉回静息线。 {#leakBody i18n=text fill=1}
:::

::: strings
next2: 继续：发得太近会发生什么？ →
:::

::: prose step2
第 2 步 · 不应期设定上限 {#s2k .step-kicker i18n=text fill=1}
:::

## 为什么神经信号不会无限加速？ {#s2title}

::: prose step2-2
一次尖峰后，Na⁺ 通道需要从失活状态恢复，K⁺ 通道也要关回去。绝对不应期内无法再发，随后是相对不应期——更强的刺激才可能触发下一次。拖动频率与不应期，数一秒最多能发几次。 {#s2explain .explain fill=1}
:::

::: strings
freqLab: 输入刺激频率
refractoryLab: 不应期
inputLabel: 输入脉冲数
outputLabel: 成功动作电位
maxRateLabel: 理论上限
:::

::: prose step2-3
**关键差异：**频率编码通常改变“单位时间发几次”，而不是把每个动作电位的峰值越堆越高。 {#s2hint .hint fill=1}
:::

::: strings
next3: 继续：做一次概念检查 →
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text fill=1}
:::

## 把曲线读成一句因果解释 {#s3title}

::: prose step3-2
选出正确说法。反馈会指出你混淆了阈值、峰值和频率编码中的哪一层。 {#s3explain .explain i18n=text fill=1}
:::

::: prose step3-3
当刺激已经超过阈值时，再把刺激强度加倍，单个动作电位会： {#quizQ .quiz-question i18n=text fill=1}
:::

::: strings
qA: 峰值也加倍
qB: 峰值近似不变，但可能改变发放频率
qC: 完全不再产生动作电位
finishTitle: 因果链闭合：
finishBody: 阈值触发 Na⁺ 正反馈，K⁺ 外流完成复极化，不应期把“全或无”的尖峰排成可编码的脉冲列。
foot: 双语交互切片 · 神经动作电位
rest: 静息
depolarization: 去极化
repolarization: 复极化
hyperpolarization: 超极化
open: 开放
closed: 关闭
inactivated: 失活
recovering: 恢复中
closing: 关闭中
graded: 局部电位
allOrNone: 全或无
correct: 正确：刺激强度不会把一个已触发的尖峰变高；编码通常体现在发放频率。
wrong: 还差一步：阈值决定是否触发，峰值由离子通道的反馈决定；加倍刺激不等于加倍峰值。
phaseReadout: 此刻是{phase}：Na⁺ {na}，K⁺ {k}，膜电位约 {voltage} mV。
trainReadout: 输入 {input} 次，因不应期跳过 {skipped} 次，输出 {output} 个动作电位。
:::
