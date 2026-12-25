---
lang: zh
---

::: strings
back: ← 知识索引
category: 数学基础
stage: 小学
langLabel: 语言
navLabel: 步骤导航
foot: 由 Claude Sonnet（Mini Claude Code）构建 · Built with Claude Sonnet via Mini Claude Code
pageTitle: 位值与计数器 · 满十进一
tagline: 同一个数字站在不同的位置，代表的大小差十倍、百倍：计数器上每一列的珠子满十就换成下一列的一颗。
:::

## 计数器上的珠子，怎样读出一个数？ {#step0 h2=s0t pre=1}

::: strings
nav0: 0 计数器读数
:::

::: html step0-1
s0step: "第 0 步 · "
s0k: 计数器读数
:::

这一步要回答：每一列的珠子数代表什么？计数器从右到左分别是个位、十位、百位、千位：**位值**就是某一列里每颗珠子代表的大小，个位每颗 1，十位每颗 10，百位每颗 100，千位每颗 1000。拖动四个滑杆设置每列的珠数，数 = 各列珠数 × 位值之和。 {#s0e .explain}

::: html step0-2
s0cv: 四列的计数器
d3: 千位珠数
d2: 百位珠数
d1: 十位珠数
d0: 个位珠数
:::

::: strings
s0ro: {n} = {expr}。
:::

## 个位的珠子到 10 颗时，会发生什么？ {#step1 h2=s1t pre=1}

::: strings
nav1: 1 满十进一
:::

::: html step1-1
s1step: "第 1 步 · "
s1k: 满十进一
:::

这一步要回答：为什么一列最多只有 9 颗珠子？每一列满 10 颗，就把这 10 颗换成左边一列的 1 颗（因为 10 个 1 就是 1 个 10，10 个 10 就是 1 个 100）。按“个位加 1”，一路数到 10，看珠子怎样“进位”；橙色是刚发生进位的列。“十一”和 eleven，哪个更好学，见[[how-children-learn-to-count#ch6|《孩子是怎么学会数数的》第 6 章]]。 {#s1e .explain}

::: html step1-2
s1cv: 每次加珠，满十就进位
add1: 个位加 1
add10: 十位加 1
add100: 百位加 1
auto1: 连加 10 次个位
reset1: 清零
:::

::: strings
s1ro: 现在是 {n}：{digits}。
s1roCarry: 刚才满十进位了 {c} 次：{n}（{digits}）。
s1roFull: 已经到 9999，再加就超过这台四列计数器了。
:::

## 同一个数字 3，放在个位、十位、百位，差多少？ {#step2 h2=s2t pre=1}

::: strings
nav2: 2 位置决定大小
:::

::: html step2-1
s2step: "第 2 步 · "
s2k: 位置决定大小
:::

这一步要回答：为什么 3 在不同位置的大小不同？选一个数字 d 和一个数位：1 颗个位珠 = 一个小方块；十位的 1 颗 = 一条 10 个方块的长条；百位的 1 颗 = 一张 10 × 10 个方块的方板。图上画出 d 个这样的块，下面的数就是方块总数。 {#s2e .explain}

::: html step2-2
s2cv: 同一个数字在不同数位的方块数
dig: 数字 d
pos: 数位（0=个位，1=十位，2=百位）
:::

::: strings
s2ro: {d} 放在{col}：{d} × {pv} = {v} 个小方块。
:::

## 305 里的 0 能不能去掉？ {#step3 h2=s3t pre=1}

::: strings
nav3: 3 零占位
:::

::: html step3-1
s3step: "第 3 步 · "
s3k: 零占位
:::

这一步要回答：0 起什么作用？它占住那一列的位置，让左边的数字留在原来的位置上。拖动百、十、个位滑杆，把十位设为 0；再按“去掉十位的 0”，看右边的 3 和 5 并拢后，数变成多少。没有 0 的时候，人们怎么写数，见[[why-an-hour-has-sixty-minutes#ch3|《为什么一小时有 60 分钟》第 3 章]]。 {#s3e .explain}

::: html step3-2
s3cv: 有 0 占位与去掉 0 之后的计数器
h: 百位
te: 十位
o: 个位
drop: 去掉十位的 0
keep: 恢复占位
:::

::: strings
s3ro: {n} = {expr}；十位为 {tens}。
s3roDrop: 去掉十位的 0 后，数字并拢成 {n2}，原来的 {n} 变成了 {n2}：差了 {diff}。
s3roNoZero: 十位现在不是 0，没有要占位的空列；把十位滑杆拖到 0 试试。
:::

## 两个数哪个大，先比哪一位？ {#step4 h2=s4t pre=1}

::: strings
nav4: 4 比大小
:::

::: html step4-1
s4step: "第 4 步 · "
s4k: 比大小
:::

这一步要回答：怎样比大小又快又准？从最高位（左边）开始，一位一位比：第一个不同的数位，谁的数字大，谁就大；后面的数位不用再看。拖动 A 和 B：橙色格子是第一个不同的数位，灰色格子是已经相同的位，暗色是不必再比的。 {#s4e .explain}

::: html step4-2
s4cv: A 和 B 逐位对齐
A: 数 A
B: 数 B
:::

::: strings
s4ro: 比到{col}：A 是 {a}，B 是 {b}，所以 {rel}。
s4roEq: A 和 B 每一位都相同，两数相等。
relA: A 更大
relB: B 更大
:::

## 乘 10，数字整体往左移一位 {#step5 h2=s5t pre=1}

::: strings
nav5: 5 终章
:::

::: html step5-1
s5step: "第 5 步 · "
s5k: 终章
:::

这一步要回答：乘 10 在计数器上是什么动作？拖动 N：下面三行分别是 N、N × 10、N × 100。每乘一次 10，每个数字都向左挪一列，个位补上 0。 {#s5e .explain}

::: html step5-2
s5cv: N、N×10、N×100 的数字位置
N: N
recapTitle: 回顾
recap1: 位值：同一数字在不同数位，大小差 10 倍。
recap2: 满十进一：一列满 10 就换成左边列的 1，所以每列最多 9 个。
recap3: 0 占位；比大小先看最高位；乘 10 就是整体左移一位。
modelTitle: 模型范围与局限
modelText: 这里用的是十进制和四列计数器（最大 9999）；计数器是教具，真实算盘或电子计数的内部表示不同。位值制对任何进制都成立，只是满“几”进一不同。
linkExp: → 去指数与对数页：每升一位乘 10，量级怎样累起来
linkArea: → 去乘法是面积页：多位数乘法怎样按位值拆开
linkDiv: → 去除法与余数页：把数按位分一分
:::

本页完成。 {#done .readout .success i18n=text}

::: strings
col0: 个位
col1: 十位
col2: 百位
col3: 千位
col4: 万位
s5ro: {n} × 10 = {n10}，{n} × 100 = {n100}：数字左移，空出的位补 0。
docTitle: 位值与计数器 · 满十进一
:::
