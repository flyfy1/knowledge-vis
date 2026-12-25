---
lang: zh
---

::: strings
docTitle: 缓冲溶液：原理、pH 计算公式和算例
back: ← 知识索引
pageTitle: 缓冲溶液
tagline: 弱酸和共轭碱一起工作：先中和外来酸碱，再让 pH 小幅改变。
navLabel: 步骤导航
foot: 缓冲溶液 · 抵抗酸碱扰动
acid: 酸
base: 碱
cvBuffer: 缓冲液
cvWater: 水
cvAcidEnd: 酸 0.18 mol/L
cvBaseEnd: 碱 0.18 mol/L
cvDelta: 加入 {dose} mol/L 酸后的 ΔpH
cvDeltaBase: 加入 {dose} mol/L 碱后的 ΔpH
cvDilute: 稀，0.02 mol/L
cvConc: 浓，0.50 mol/L
:::

## 什么是缓冲溶液？谁接住了外来的酸碱？ {#step0 h2=s0t}

::: strings
nav0: 0 看见抵抗
:::

第 0 步 · 动态缓冲 {#s0k .step-kicker i18n=text}

**缓冲溶液**是加入少量酸或碱之后 pH 仍然变化很小的溶液。它同时含有一种弱酸和它的共轭碱，两样都要有足够的量，例如醋酸和醋酸钠。酸给出 H⁺ 之后剩下的部分叫**共轭碱**，这里就是醋酸根。下面用 HA 表示酸，用 A⁻ 表示它的共轭碱。 {#s0a .explain}

和纯水比一比：往 1 L 纯水里加 0.01 mol 强酸，pH 从 7 掉到 2；同样的酸加进下面这杯缓冲液（HA 和 A⁻ 各 0.05 mol/L），pH 只从 4.80 变到 4.62。 {#s0b .explain}

缓冲液含有 **HA ⇌ H⁺ + A⁻**。加入少量酸时，A⁻ 先接住 H⁺ 变回 HA；加入少量碱时，HA 先把 H⁺ 给出去。按钮每次加入 0.01 mol/L，观察 pH 与两种形态的变化。同一个按钮连按五次，缓冲就用完了。 {#s0e .explain}

::: html step0-1
canvasLabel: 缓冲溶液粒子和 pH 可视化
addAcid: 加入酸 H⁺
addBase: 加入碱 OH⁻
reset: 重置本步
:::

::: strings
s0ro: pH {pH} · HA {ha}% · A⁻ {a}% · 已中和酸 {acid} · 已中和碱 {base}
s0acid: 酸被 A⁻ 接住；pH 只移动了一点。
s0base: 碱被 HA 接住；pH 只移动了一点。
s0acidOut: A⁻ 用完了，再来的酸没有东西接住，pH 会很快下降。
s0baseOut: HA 用完了，再来的碱没有东西接住，pH 会很快上升。
s0acidXs: 这份酸只中和了之前剩下的强碱，缓冲对还没有恢复。
s0baseXs: 这份碱只中和了之前剩下的强酸，缓冲对还没有恢复。
:::

## pH 看的是比值，不是“酸有多强” {#step1 h2=s1t}

::: strings
nav1: 1 比值决定 pH
:::

第 1 步 · Henderson–Hasselbalch {#s1k .step-kicker i18n=text}

在固定温度下，**pH = pKa + log([A⁻]/[HA])**。每种酸有一个固定的 pKa，酸越强，pKa 越小；比值决定当前 pH。拖动两个旋钮，观察同一个 pKa 下只改比值会怎样。 {#s1e .explain}

公式来自弱酸的电离平衡 Ka = [H⁺][A⁻]/[HA]。两边取 −log，再移项，就得到它。比值为 1 时 pH = pKa；比值每变为 10 倍，pH 加 1。它要求 HA 和 A⁻ 都远多于溶液里的 H⁺ 和 OH⁻。 {#s1d .explain}

::: html step1-1
pKaLab: pKa
ratioLab: [A⁻]/[HA] 比值
:::

::: strings
s1ro: pH {pH} · pKa {pka} · A⁻/HA = {ratio} · HA {ha}% / A⁻ {a}%
s1feedback: 误解反馈：稀释会同时改变 HA 和 A⁻，若比值不变，pH 近似不变；它主要改变的是可抵抗多少外来酸碱。
:::

## 缓冲区是“平”，不是“永远不变” {#step2 h2=s2t}

::: strings
nav2: 2 加酸或碱
:::

第 2 步 · 滴定曲线 {#s2k .step-kicker i18n=text}

沿横轴加入强酸或强碱，比较 0.1 mol/L 缓冲液与初始 pH 相同、但没有缓冲能力的水。曲线由每个当量的中和与平衡计算得到：缓冲液会延迟 pH 的剧烈变化，但加得太多仍会耗尽。 {#s2e .explain}

::: html step2-1
curveLabel: 缓冲液与纯水的滴定曲线
acidLab: 累计外加酸（mol/L）
baseLab: 累计外加碱（mol/L）
:::

::: strings
s2ro: 外加碱减外加酸 {net} mol/L · 缓冲液 pH {buffer} · 水的 pH {water}
s2feedback: 误解反馈：缓冲液不是把 pH 锁死；当 HA 或 A⁻ 快耗尽，曲线会离开缓冲区并变陡。
:::

## 同样的比值，浓度越高越能“扛” {#step3 h2=s3t}

::: strings
nav3: 3 容量看储备
:::

第 3 步 · 缓冲容量 {#s3k .step-kicker i18n=text}

把总浓度 C 从稀拖到浓。每个点是一杯缓冲液，pKa 和初始比值都相同，因此初始 pH 相同；橙色的是你选的那杯。越浓的缓冲液有越多 HA / A⁻ 储备，面对同一扰动，pH 改变越小。 {#s3e .explain}

**缓冲容量**可以这样量：让 pH 改变 1，每升要加多少摩尔强酸或强碱。比值从 1:1 开始时，A⁻ 占总量的 1/2；pH 降低 1，比值变成 1:10，A⁻ 只剩 1/11。所以需要的强酸约为 0.41 × C，总浓度加倍，容量也加倍。 {#s3c .explain}

::: html step3-1
capacityLabel: 缓冲容量对比
concLab: 总缓冲浓度 C（mol/L）
:::

::: strings
s3ro: C = {c} mol/L · 加入 {dose} mol/L 酸后 pH {pH} · 初始 pH {initial} · ΔpH {delta}
s3roBase: C = {c} mol/L · 加入 {dose} mol/L 碱后 pH {pH} · 初始 pH {initial} · ΔpH {delta}
s3feedback: 误解反馈：缓冲容量不是 pH 数字；它是抵抗外来酸碱、让 pH 少移动的“库存”。
:::

pH 是多少时缓冲最强？ {#s3h2 .sub tag=h3 i18n=text}

前面的缓冲液都从 1:1 开始，现在来改比值。曲线的高度是**缓冲指数 β**：假如第 2 步的滴定曲线一直保持在这个 pH 处的斜率，每升要加多少摩尔强碱才能让 pH 升高 1。滴定曲线越平，β 越大。 {#s3b .explain}

::: html step3-2
bxA: "缓冲指数随 pH 的变化，并标出所选的缓冲液"
bxR: "初始比值 [A⁻]/[HA]"
bxC: "总浓度 C（mol/L）"
:::

试一试：把比值从 1 往两边拖。曲线在 pH = pKa 处最高，比值到 10 或 0.1 时只剩三分之一。再比较能承受的酸和碱：偏向哪一边，都有一个方向变弱。然后把比值设成 0.01，再调低 C。实心点是真实的 pH，它会离空心点（按比值公式算出的 pH）越来越远，因为 H⁺ 和 A⁻ 相比已经不算少了。C 很低时，曲线左端也会升高：那里是溶液里大量游离的 H⁺ 本身在抵抗变化。 {#s3bh .explain}

::: strings
bxP: "pKa"
bxT: "缓冲指数 β（mol/L）"
bxRo: "比值 {r}，C = {c} mol/L：真实 pH {ph}，比值公式算出 {hh}。β = {b} mol/L，是 pH = pKa 处的 {s}%。让 pH 降低 1，需要 {a} mol/L 强酸；让 pH 升高 1，需要 {k} mol/L 强碱。"
:::

## 把三件事分开，缓冲就不神秘 {#step4 h2=s4t}

::: strings
nav4: 4 收束
:::

第 4 步 · 收束 {#s4k .step-kicker i18n=text}

**比值**决定当前 pH；**pKa**描述酸的身份；**总浓度**决定能中和多少外来酸碱。缓冲在 pH ≈ pKa 附近最强，这时 HA 与 A⁻ 都有可观的库存。唾液里也有缓冲物质，见[[why-teeth-decay#ch4|《蛀牙是怎么形成的》第 4 章]]。 {#s4e .explain}

::: html step4-1
modelTitle: 模型假设
modelBody: 本页用理想浓度和固定温度（25 °C）。第 1 步用 Henderson–Hasselbalch 公式；加入酸或碱之后，pH 由完整的电荷平衡算出，包含水的自解离。没有考虑活度和体积变化，真实滴定中两者都要修正。
linkAcid: → 回到酸碱平衡：看 Ka、稀释与共同离子
linkEq: → 去化学平衡：看扰动后的新平衡
:::

## 算例：配一杯缓冲液，再加酸 {#step5 h2=s5t}

::: strings
nav5: 5 算例
:::

第 5 步 · 算例 {#s5k .step-kicker i18n=text}

醋酸 0.10 mol/L，醋酸钠 0.20 mol/L {#s5h1 .sub tag=h3 i18n=text}

::: html step5-1
ex1: "醋酸的 pKa 是 4.76，所以 pH = 4.76 + log(0.20/0.10) = 4.76 + 0.30 = <b>5.06</b>。"
ex2: "往 1 L 里加 0.01 mol 强酸：A⁻ 变成 0.19 mol，HA 变成 0.11 mol。"
ex3: "新的 pH = 4.76 + log(0.19/0.11) ≈ <b>5.00</b>，只降了 0.06。"
:::

选哪一对酸碱？看 pKa {#s5h2 .sub tag=h3 i18n=text}

缓冲对的有效范围大约是 **pKa ± 1**，也就是比值在 0.1 到 10 之间。目标 pH 要落在这个范围里，越靠近 pKa 越好。 {#s5r .explain}

::: html step5-2
pbH1: "缓冲对"
pbH2: "pKa（25 °C）"
pbH3: "有效范围"
pb1: "醋酸 / 醋酸根"
pb2: "磷酸二氢根 / 磷酸氢根"
pb3: "铵根 / 氨"
:::

例如用磷酸盐配 pH 7.40 的缓冲液：比值 = 10^(7.40 − 7.21) ≈ **1.5**，即 HPO₄²⁻ 约为 H₂PO₄⁻ 的 1.5 倍。这是理想稀溶液的结果。溶液里的离子会压低有效 pKa：极稀时是 7.20，磷酸盐总浓度为 0.1 mol/L 时约为 6.8（<a class="xlink" href="https://www.chem.fsu.edu/chemlab/Mastering/PhosphateBuffers.htm" rel="noopener">佛罗里达州立大学的数据表</a>，由 Green 1933 年的测量算出）。按 6.8 算，同样的 pH 需要的比值约为 4。所以要按浓度选 pKa，配好后再用 pH 计校准。 {#s5p .explain}

血液的 pH 为什么是 7.4？ {#s5h3 .sub tag=h3 i18n=text}

::: html step5-3
ex4: "血液靠溶解的 CO₂（碳酸）和碳酸氢根 HCO₃⁻ 缓冲，在体温下表观 pKa 约 6.1。"
ex5: "正常动脉血浆里，溶解的 CO₂ 约为 1.2 mmol/L，HCO₃⁻ 约为 24 mmol/L（参考范围约 22–28），比值是 20。<a class=\"xlink\" href=\"https://acutecaretesting.org/en/articles/parameters-that-reflect-the-carbon-dioxide-content-of-blood\" rel=\"noopener\">来源：Higgins，2008</a>。"
ex6: "pH = 6.1 + log 20 ≈ <b>7.40</b>。比值离 1 很远，它却很有效，因为肺会呼出多余的 CO₂，肾会调节 HCO₃⁻；本页的烧杯没有这种补给。"
:::

## 关于缓冲溶液的常见问题 {#step6 h2=s6t}

::: strings
nav6: 6 问答
:::

第 6 步 · 问答 {#s6k .step-kicker i18n=text}

加水稀释，缓冲液的 pH 会变吗？ {#fq1 .sub tag=h3 i18n=text}

几乎不变，因为比值没变。1:1 的醋酸缓冲液从 0.1 mol/L 稀释到 0.001 mol/L，pH 只从 4.76 变到约 4.79；再稀释到 0.0001 mol/L，约 4.96。但容量会随浓度变小：浓度降到十分之一，大约十分之一的酸或碱就能让 pH 改变 1。（低于约 0.001 mol/L 时，这个简单比例不再成立，因为溶液里游离的 H⁺ 本身已经不能忽略。） {#fa1 .explain}

亨德森–哈塞尔巴尔赫公式什么时候不准？ {#fq2 .sub tag=h3 i18n=text}

当 HA 或 A⁻ 少到与溶液里的 H⁺ 或 OH⁻ 差不多时。总浓度 0.1 mol/L、比值 0.01 的醋酸缓冲液，公式给出 2.76，完整的电荷平衡算出约 3.05。 {#fa2 .explain}

缓冲液抵抗酸和抵抗碱的本领一样吗？ {#fq3 .sub tag=h3 i18n=text}

只有比值为 1:1 时才大致一样。比值为 10 时，A⁻ 多、HA 少：让 pH 降低 1 仍需约 0.41 × C 的强酸，让 pH 升高 1 却只需约 0.08 × C 的强碱。只需要防酸时，可以把起点放在 A⁻ 多的一边；酸碱都要防时，1:1 最稳妥。 {#fa3 .explain}

盐酸加氯化钠能作缓冲液吗？ {#fq4 .sub tag=h3 i18n=text}

不能。盐酸是强酸，在水里完全电离，氯离子几乎不会再接住 H⁺。缓冲需要弱酸和它的共轭碱，或者弱碱和它的共轭酸。 {#fa4 .explain}

它和滴定曲线有什么关系？ {#fq5 .sub tag=h3 i18n=text}

用强碱滴定弱酸时，中间会有一段平缓的曲线，那就是缓冲区；正中间 HA 和 A⁻ 相等，pH = pKa。[[titration-curves#step2|《滴定曲线》]]可以看到这一点。 {#fa5 .explain}
