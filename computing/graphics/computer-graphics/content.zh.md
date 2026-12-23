---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
计算机图形学 · 变换、像素、光 {#eyebrow .eyebrow i18n=text}
:::

# 计算机图形学：从坐标到光 {#title}

::: prose page-2
屏幕上的图像不是魔法：先把坐标变换到正确位置，再把线段离散成像素，最后用光照模型给表面上色。 {#tagline .tagline}
:::

::: strings
nav0: 0 坐标变换
nav1: 1 光栅化
nav2: 2 光照
nav3: 3 收束
:::

::: prose step0
第 0 步 · 变换坐标 {#s0k .step-kicker i18n=text}
:::

## 矩阵把几何搬到屏幕上 {#s0t}

::: prose step0-2
一个点经过旋转和缩放，仍然是同一个几何点，只是换了坐标。拖动角度与缩放，看基向量和点如何一起移动。 {#s0e .explain}
:::

::: strings
angle: 旋转角
scale: 缩放 %
:::

::: prose step0-3
图形管线先处理几何关系，再处理像素；矩阵只是把这种关系写成可计算的规则。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 光栅化 {#s1k .step-kicker i18n=text}
:::

## 连续线段如何落到离散像素？ {#s1t}

::: prose step1-2
光栅化要决定哪些像素最接近理想线段。这里用整数步进画线，格子数量与斜率共同决定路径。 {#s1e .explain}
:::

::: strings
xEnd: 终点 x
yEnd: 终点 y
:::

::: prose step1-3
像素不是“缩小版连续线”：离散化会带来锯齿，所以真实渲染还要做抗锯齿。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 光照 {#s2k .step-kicker i18n=text}
:::

## 点积把方向变成亮度 {#s2t}

::: prose step2-2
漫反射亮度由 **max(0, n·ℓ)** 决定，再乘上材料反照率。法线背向光线时，表面不会因为公式而发光。 {#s2e .explain}
:::

::: strings
normal: 表面法线角
light: 光线角
albedo: 反照率 %
:::

::: prose step2-3
这是一阶教学模型：没有阴影、间接光、材质高光或真实光线追踪。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 把图形管线写成一句规则 {#s3t}

::: prose step3-2
先变换顶点，再把连续几何离散成像素，最后用法线、光线和材质参数计算颜色。每一层只解决自己的问题。 {#s3e .explain}
:::

::: strings
rule1: 几何
rule1v: 矩阵变换
rule2: 离散
rule2v: 像素覆盖
rule3: 外观
rule3v: 光照模型
:::

::: prose step3-3
如果法线与光线夹角超过 90°，漫反射项应该： {#quizQ i18n=text}
:::

::: strings
quizA: 变成负的亮度
quizB: 截断为 0
quizC: 自动翻倍
foot: 双语交互切片 · 计算机图形学
good: 答对：max(0, n·ℓ) 把背光面的负值截断。
bad: 回到第 2 步：漫反射不能为负，背光面取 0。
:::
