---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
材料科学 · 形变账本 {#eyebrow .eyebrow i18n=text}
:::

# 材料科学：应力如何变成断裂 {#title}

::: prose page-2
拖动一条应力–应变曲线：先看**弹性**，再看**屈服与塑性**，最后用曲线下面积读懂**韧性**。 {#tagline .tagline}
:::

::: strings
nav0: 0 画出曲线
nav1: 1 屈服与塑性
nav2: 2 韧性面积
nav3: 3 设计判断
nav4: 4 边界
:::

::: prose step0
第 0 步 · 先画曲线 {#s0k .step-kicker i18n=text}
:::

## 材料不是“硬/软”两个字 {#s0t}

::: prose step0-2
应力是单位面积上的力，**应变**是相对伸长。弹性模量 E 是曲线起点的斜率：松手后能回去的部分，才叫弹性变形。 {#s0e .explain}
:::

::: strings
material: 材料
strain: 应变 ε
:::

::: prose step0-3
同一应变下，E 更大的材料需要更高应力；横轴是无量纲应变，纵轴用 MPa。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 屈服之后 {#s1k .step-kicker i18n=text}
:::

## 超过屈服点，形变不再完全可逆 {#s1t}

::: prose step1-2
屈服点把曲线分成两种机制：之前主要储存弹性能，之后出现塑性变形。拉得更远，曲线进入颈缩并最终断裂。塑料的韧和它的分子链有多长有关，见[[what-plastic-is#ch3|《塑料是什么做的》第 3 章]]。抗震的楼正是靠钢筋屈服来消耗能量，见[[how-buildings-survive-earthquakes#ch4|《高楼怎么抗震》第 4 章]]。薄薄的玉米壳能顶住多大的压力，见[[why-popcorn-pops#ch9|《爆米花为什么会爆开》第 9 章]]。纸折过以后为什么留下折痕，也是因为弯过了屈服点，见[[how-paper-folds#ch4|《一张纸最多能对折几次》第 4 章]]。 {#s1e .explain}
:::

::: strings
area: 截面积 A（mm²）
:::

::: prose step1-3
同一应力下，截面积越大，所需的总力越大：F = σA。材料曲线本身与试样尺寸分开。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 读韧性 {#s2k .step-kicker i18n=text}
:::

## 曲线下面积，是断裂前吸收的能量密度 {#s2t}

::: prose step2-2
韧性是从 0 积到断裂应变的应力–应变面积。它把“强度”和“能拉多远”合成一个可比较的量。 {#s2e .explain}
:::

::: prose step2-3
这里的面积单位是 MJ/m³；它是理想单轴拉伸模型，不是整件结构的冲击能量。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 设计判断 {#s3k .step-kicker i18n=text}
:::

## 材料选择先问：你怕什么失效？ {#s3t}

::: prose step3-2
强度高不等于韧性高。脆性材料可能在高应力下突然断裂；延性材料先屈服，给出可见的变形预警。同一种塑料，一层一层打印出来，沿层与层之间拉就更容易断，见[[why-3d-prints-fail#ch3|《3D 打印是怎么打出来的，又为什么会失败》第 3 章]]。 {#s3e .explain}
:::

::: strings
rule1: 弹性模量
rule1v: 起点斜率
rule2: 屈服应变
rule2v: 永久变形开始
rule3: 韧性
rule3v: 曲线下面积
:::

::: prose step3-3
如果结构必须吸收更多变形能量，最相关的指标是： {#quizQ i18n=text}
:::

::: strings
quizA: 只看弹性模量 E
quizB: 看断裂前的韧性面积
quizC: 只看材料颜色
:::

::: prose step4
第 4 步 · 模型边界 {#s4k .step-kicker i18n=text}
:::

## 曲线是模型，不是材料身份证 {#s4t}

::: prose step4-2
本页用分段理想曲线解释机制：线弹性、屈服、塑性硬化、颈缩/断裂。真实材料还受温度、应变率、缺陷、加工历史和多轴应力影响。 {#s4e .explain}

适用条件：单轴准静态拉伸、均匀试样、工程应力–应变；不替代真实材料规范或结构安全认证。 {#boundary .readout}
:::

::: strings
foot: 双语交互切片 · 材料科学
good: 答对：韧性面积同时包含应力水平和可承受的应变范围。
bad: 再看第 2 步：能量密度来自整条曲线下面积，不是单个斜率。
:::
