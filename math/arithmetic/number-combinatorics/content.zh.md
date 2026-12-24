---
lang: zh
---

::: strings
back: ← 知识索引
:::

::: prose page
数论 · 组合 {#eyebrow .eyebrow i18n=text}
:::

# 数论与组合：把结构算出来 {#title}

::: prose page-2
先拆出数字的骨架，再用余数链找共同节奏，最后把“选几个”的直觉变成不重复计数。 {#tagline .tagline}
:::

::: strings
nav0: 0 质因数
nav1: 1 最大公因数
nav2: 2 组合计数
nav3: 3 收束
:::

::: prose step0
第 0 步 · 质因数分解 {#s0k .step-kicker i18n=text}
:::

## 一个数的骨架藏在质数里 {#s0t}

::: prose step0-2
每个大于 1 的整数都能唯一写成质数幂的乘积。拖动数字，观察因数如何重排；不同质数的指数还会告诉你它有多少个正因数。 {#s0e .explain}
:::

::: strings
number: 数字 N
:::

::: prose step0-3
质数像积木：分解不是把数字变小，而是把乘法结构显出来。 {#s0hint .hint i18n=text}
:::

::: prose step1
第 1 步 · 欧几里得算法 {#s1k .step-kicker i18n=text}
:::

## 最大公因数来自“不断取余” {#s1t}

::: prose step1-2
求 gcd(a,b) 时，不必试遍所有因数：把较大的数除以较小的数，保留余数，再把除数和余数继续相除，直到余数为 0。最末一个非零余数就是 gcd。两只手一只打三下、一只打两下，什么时候又碰到一起，也靠公因数来算，见[[why-rhythm-moves-us#ch5|《节奏和节拍有什么区别》第 5 章]]。 {#s1e .explain}
:::

::: strings
gcdLabel: 最大公因数 gcd
lcmLabel: 最小公倍数 lcm
checkLabel: 乘积检查
aLabel: 数字 a
bLabel: 数字 b
:::

::: prose step1-3
lcm(a,b) × gcd(a,b) = a × b；这条检查把两个结果绑在同一本账上。 {#s1hint .hint i18n=text}
:::

::: prose step2
第 2 步 · 组合 {#s2k .step-kicker i18n=text}
:::

## 不重复计数：顺序不重要时，除掉重复排列 {#s2t}

::: prose step2-2
从 n 个对象里选 k 个，顺序不重要，答案是 **C(n,k)=n!/(k!(n−k)!)**。Pascal 三角形把相邻两项相加，正好重建下一行。 {#s2e .explain}
:::

::: strings
nLabel: 总数 n
kLabel: 选择 k
:::

::: prose step2-3
C(n,k)=C(n,n−k)：选出的人和没选的人是一对镜像。 {#s2hint .hint i18n=text}
:::

::: prose step3
第 3 步 · 收束 {#s3k .step-kicker i18n=text}
:::

## 三种结构，三种可迁移的提问 {#s3t}

::: prose step3-2
看到乘法就先拆质因数；看到两个整数的共同节奏就用余数链；看到“选几个且不看顺序”就用组合数。先辨认结构，再选算法。 {#s3e .explain}
:::

::: strings
rule1: 乘法结构
rule2: 共同节奏
rule3: 选择结构
:::

::: prose step3-3
从 5 个对象中选 2 个，顺序不重要，应该用： {#quizQ i18n=text}
:::

::: strings
quizA: 5×2，因为有两个位置
quizB: C(5,2)，因为同一组不重复排列
quizC: 5²，因为每个位置都能重复选
foot: 双语交互切片 · 数论与组合
good: 答对：AB 和 BA 是同一组，所以要除掉重复排列。
bad: 再看第 2 步：顺序不重要时，先数排列，再除掉每组重复出现的 k!。
:::
