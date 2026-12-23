---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
生物学 · 神经信号入门 {#eyebrow .eyebrow i18n=text}
:::

# 神经科学基础：从静息到脉冲 {#title}

::: prose page-2
先理解膜两侧的**静息电位**，再把刺激推过**阈值**，最后用不应期解释神经信号为什么有速度上限。 {#tagline .tagline}
:::

::: strings
nav0: 0 静息电位
nav1: 1 找到阈值
nav2: 2 脉冲与不应期
nav3: 3 收束
:::

::: prose step0
第 0 步 · 膜先安静下来 {#s0k .step-kicker i18n=text}
:::

## 静息电位不是“没有电”，而是离子梯度的账 {#s0t}

::: prose step0-2
简化模型把 K⁺ 漏通道和 Na⁺ 漏通道放进一张账本：K⁺ 越容易漏出，膜内越负；Na⁺ 漏入会把电位往上拉。拖动两种漏电流，观察静息线如何移动。 {#s0e .explain}
:::

::: strings
kLeak: K⁺ 漏通道
naLeak: Na⁺ 漏通道
:::

::: prose step0-3
这是教学模型：只显示相对通透性如何影响电位，不把它当作完整 Hodgkin–Huxley 求解。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 阈值 {#s1k .step-kicker i18n=text}
:::

## 小刺激是局部变化，跨过阈值才会触发全或无 {#s1t}

::: prose step1-2
刺激低于阈值时，膜电位只做一个小幅**级电位**；一旦越过阈值，电压门控通道的正反馈会把它推成固定高度的尖峰。 {#s1e .explain}
:::

::: strings
stimulus: 刺激强度
threshold: 阈值
:::

::: prose step1-3
提高刺激会更早到达阈值，但不会把单个尖峰无限抬高。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 脉冲上限 {#s2k .step-kicker i18n=text}
:::

## 不应期把“最快能发多快”写进时间 {#s2t}

::: prose step2-2
一次尖峰后，通道需要恢复。绝对不应期内不能再发，随后相对不应期让触发更困难。拖动频率和不应期，观察理论最大频率。 {#s2e .explain}
:::

::: strings
pulse: 输入频率
refractory: 不应期
:::

::: prose step2-3
简化上限是 1000 ÷ 不应期（ms）；真实神经元还受传导、代谢和网络状态影响。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把神经信号读成三条规则 {#s3t}

::: prose step3-2
静息电位提供起点，阈值把局部变化分成级电位或尖峰，不应期把发放频率限制在一个时间尺度内。从一个细胞到整个大脑，见<a href="../../../psychology/cognition/how-the-brain-divides-its-work/#ch1">《大脑是怎么分工的》第 1 章</a>。 {#s3e .explain}
:::

::: strings
rule1: 静息
rule1v: 梯度 + 漏通道
rule2: 阈值
rule2v: 小变化 → 尖峰
rule3: 不应期
rule3v: 设定频率上限
:::

::: prose step3-3
如果刺激超过阈值，单个动作电位的峰值通常会： {#quizQ i18n=text}
:::

::: strings
quizA: 随着刺激无限变高
quizB: 近似固定，遵循全或无
quizC: 立刻变成静息电位
foot: 双语交互切片 · 神经科学基础
good: 答对：强刺激主要改变触发时机或次数，单个尖峰近似固定。
bad: 再看第 1 步：跨过阈值后是通道正反馈，单个尖峰遵循全或无。
:::
