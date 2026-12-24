---
lang: zh
---

::: strings
back: "← 知识索引"
navLabel: "遗传与概率步骤导航"
pageTitle: "遗传与概率"
tagline: "两株紫花豌豆，为什么会生出白花的后代，而且大约四株里有一株？因为每个亲本有两份花色基因，却只随机传下其中一份。从这一条出发，可以算出 3:1 和 9:3:3:1，也可以从看得见的花色倒推看不见的基因。"
foot: "遗传与概率 · 由 Claude Code 构建（claude-opus-5-5 编写，claude-opus-5-6 合并修订）"
docTitle: "孟德尔遗传定律：3:1 和 9:3:3:1 怎么算（遗传与概率）"
category: "概率与统计"
stage: "高中"
langLabel: "语言"
listSep: "；"
tinySep: "，"
tiny: "不到 0.1%"
clearRecord: "清空记录"
purple: "紫花"
white: "白花"
round: "圆粒"
wrinkled: "皱粒"
phAB: "紫花圆粒"
phAb: "紫花皱粒"
phaB: "白花圆粒"
phab: "白花皱粒"
check: "核对"
pickOne: "先选一个答案。"
:::

## 孩子的等位基因从哪里来？基因分离定律 {#step0 h2=h0t pre=1}

::: strings
nav0: "分离定律"
:::

::: html step0-1
k0: "分离定律"
:::

每个基因，孩子从父母那里各得一份。亲本自己有两份，传哪一份是随机的，各占 1/2。所以两个 Aa 的亲本生出 aa 的概率是 1/2 × 1/2 = **1/4**，生出至少带一个 A 的概率是 **3/4**，这就是 **3:1**。下面先讲清这几个字母，再一步步算。 {#x0p1 .explain}

先认识几个词 {#x0h2 .sub tag=h3 i18n=text}

::: html step0-2
tm0a: "词"
tm0b: "意思"
tm0c: "豌豆的例子"
tm1a: "基因"
tm1b: "染色体上的一段 DNA，影响某个性状"
tm1c: "花色基因"
tm2a: "等位基因"
tm2b: "同一个基因的不同版本"
tm2c: "A（紫花）和 a（白花）"
tm3a: "基因型"
tm3b: "一个个体带的是哪两份"
tm3c: "AA、Aa 或 aa"
tm4a: "纯合子、杂合子"
tm4b: "两份相同叫纯合子，两份不同叫杂合子"
tm4c: "AA 和 aa 是纯合子，Aa 是杂合子"
tm5a: "表型"
tm5b: "看得见、量得出的样子"
tm5c: "紫花或白花"
tm6a: "显性、隐性"
tm6b: "有一份就表现出来的是显性；要两份都是它才表现的是隐性"
tm6c: "A 是显性，a 是隐性：Aa 开紫花"
tm7a: "配子"
tm7b: "生殖细胞，每个基因只带一份"
tm7c: "花粉里的精细胞、卵细胞"
:::

定义参照美国国家人类基因组研究所的词汇表：<a class="xlink" href="https://www.genome.gov/genetics-glossary/Allele" rel="noopener">等位基因</a>、<a class="xlink" href="https://www.genome.gov/genetics-glossary/Phenotype" rel="noopener">表型</a>、<a class="xlink" href="https://www.genome.gov/genetics-glossary/Dominant-Traits-and-Alleles" rel="noopener">显性</a>。 {#x0p3 .hint}

一个亲本会传下哪一份？ {#x0h4 .sub tag=h3 i18n=text}

形成配子时，两份等位基因彼此分开，每个配子只带走一份，像抛一枚公平的硬币。这叫**基因分离定律**。在细胞里，产生配子的分裂叫减数分裂，是它把成对的染色体分开，见[[meiosis#step1|减数分裂的各个时期]]。选一个亲本，看它的配子一个个出来。 {#s0e .explain}

::: html step0-3
parentGeno: "亲本基因型"
c0aria: "亲本产生的配子序列，以及配子中 A 的比例随数量的变化"
lgA: "等位基因 A（紫花）"
lga: "等位基因 a（白花）"
lgShare: "A 的比例"
oneGamete: "产生 1 个配子"
fiftyGametes: "再产生 50 个"
:::

试一试：选 Aa，连按几次「产生 1 个配子」，A 和 a 没有固定的次序。再按几次「再产生 50 个」，比例曲线在 50% 上下摆动，越摆越小。换成 AA 或 aa，曲线一直停在 100% 或 0%。所以 1/2 说的是长期比例，每两个配子里不一定恰好有一个 A。 {#s0hint .hint i18n=text}

不同的等位基因最初从哪里来，是另一个问题，见[[how-evolution-works#ch2|《进化是怎么发生的》第 2 章]]。 {#x0p5 .explain}

::: strings
c0top: "亲本 {g} 最近产生的配子（最新的在最前）"
c0bot: "已产生的配子中 A 的比例（虚线 = 理论值 {theory}）"
c0empty: "还没有配子：按「产生 1 个配子」"
axGametes: "配子数"
s0readout0: "亲本 {g}：还没有配子。理论上配子带 A 的概率是 {theory}，带 a 的概率是 {theoryA}。"
s0readout: "亲本 {g}：已产生 {n} 个配子，其中 A {nA} 个、a {na} 个，A 占 {share}（理论 {theory}）。"
:::

## 什么是庞纳特方格？3:1 是怎么算出来的 {#step1 h2=h1t pre=1}

::: strings
nav1: "方格与 3:1"
:::

::: html step1-1
k1: "方格与 3:1"
:::

**庞纳特方格**（Punnett square，也叫棋盘法）是一张表：一个亲本的配子写在行首，另一个亲本的配子写在列首，每一格是一种结合。Aa × Aa 有四格，机会相等：AA、Aa、Aa、aa。基因型比是 **1:2:1**；四格里三格有 A，所以表型比是 **3:1**。 {#x1p1 .explain}

为什么每格是 1/4？两个配子各自随机，互不影响，这叫**相互独立**；两件独立的事同时发生，概率相乘：1/2 × 1/2 = 1/4。为什么 Aa 占两格？A 可以来自亲本 1，也可以来自亲本 2，是两种不同的结合。本页的豌豆里 A 对 a **完全显性**：有一个 A 就开紫花，只有 aa 开白花。 {#s1e .explain}

::: html step1-2
parent1: "亲本 1"
parent2: "亲本 2"
c1aria: "庞纳特方格与基因型、表型概率条"
lgPurple: "紫花（至少一个 A）"
lgWhite: "白花（aa）"
:::

试一试：先让两个亲本都是 Aa，数一数四格。再把亲本 2 换成 aa，方格变成两格 Aa、两格 aa，紫花和白花各一半。最后试 AA × aa：四格全是 Aa，全部开紫花，白花这一代看不见了，a 却还在。 {#s1hint .hint i18n=text}

孟德尔 1865 年报告的计数正是这样。紫花和白花的纯种杂交，第一代全是紫花；第一代自花授粉，第二代有 705 株紫花、224 株白花，比值 3.15:1。换成种子形状，是 5,474 粒圆、1,850 粒皱，2.96:1（<a class="xlink" href="https://openstax.org/books/biology-2e/pages/12-1-mendels-experiments-and-the-laws-of-probability" rel="noopener">OpenStax</a>）。比值接近 3，却不正好是 3，下一节就讲这个差别。 {#x1p2 .explain}

::: strings
c1sq: "庞纳特方格：{g1} × {g2}"
c1geno: "基因型概率"
c1pheno: "表型概率"
s1readout: "{g1} × {g2}：基因型 AA : Aa : aa = {gAA} : {gAa} : {gaa}，表型 紫花 : 白花 = {dom} : {rec}。按 4 格计数：基因型 {cAA} : {cAa} : {caa}，表型 {cdom} : {crec}。"
:::

## 只有四个后代，一定是 3 紫 1 白吗？ {#step5 h2=h5t pre=1}

::: strings
nav5: "一小批后代"
:::

::: html step5-1
k5: "一小批后代"
:::

不一定，恰好 3 紫 1 白的机会还不到一半。3:1 是概率，每株后代都重新抽一次，前面几株是什么颜色，不影响下一株。 {#x5p1 .explain}

Aa × Aa 的每株后代以 1/4 的概率开白花。n 株里恰好 k 株开白花的概率是 C(n, k) · (1/4)<sup>k</sup> · (3/4)<sup>n−k</sup>，这叫**二项分布**。C(n, k) 是「从 n 株里挑出 k 株」的挑法数，见[[counting-permutations#step3|排列组合：C(n, k) 怎么数]]。紫色柱子是算出来的概率；按「模拟 100 批」，电脑用随机数种出 100 批，橙点标出每个 k 实际出现的比例。 {#s2e .explain}

::: html step5-2
nLabel: "每批后代株数 n"
c2aria: "白花株数 k 的二项分布柱状图与模拟比例"
lgTheory: "算出来的概率（二项分布）"
lgSim: "模拟中每个 k 出现的比例"
simFamilies: "模拟 100 批"
:::

试一试：n = 4 时，比较 k = 1 和 k = 0 两根柱子。按「模拟 100 批」，橙点落在柱顶附近，多按几次会靠得更近。再把 n 拖到 12：恰好四分之一的机会反而更小，可是一株白花都没有也变得很少见。后代越多，比例越稳，恰好等于 1/4 却越难。拖动滑杆会清空模拟记录。 {#s2hint .hint i18n=text}

::: strings
c2title: "{n} 株后代里白花株数 k 的概率"
axK: "白花株数 k"
s2mode: "最可能有 {k} 株白花（概率 {pm}）"
s2modes: "最可能有 {a} 株或 {b} 株白花（两者一样，都是 {pm}）"
s2readout: "n = {n}：{mode}；一株白花都没有的概率 = (3/4){ns} = {p0}；全部开白花的概率 = (1/4){ns}{pa}。{quarter}{sim}"
s2quarter: "白花恰好占 1/4（{k} 株）的概率是 {pq}。"
s2noQuarter: "{n} 不是 4 的倍数，白花不可能恰好占 1/4。"
s2sim: "已模拟 {f} 批，平均每批 {mean} 株白花（理论 n/4 = {th}）。"
:::

## 怎样写出一个基因型的全部配子？2ⁿ 法则 {#step6 h2=h6t pre=1}

::: strings
nav6: "写出配子"
:::

::: html step6-1
k6: "写出配子"
:::

每对等位基因只取一个，把所有取法列全。先数有几对是杂合的，记作 n，配子就有 **2ⁿ** 种。 {#gmA .explain}

::: html step6-2
gm0a: "基因型"
gm0b: "杂合的对数 n"
gm0c: "配子种数 2ⁿ"
gm0d: "全部配子"
:::

BB 只能给出 B，所以 AaBBCc 还是四种。配子里不会出现 Aa 或 BB 这样成对的字母：写出了成对的，就是漏了一次分离。各对基因互不影响地分开时（下一节讲），每种配子一样多；两对基因在同一条染色体上靠得近时，种类相同，比例不同，见<a href="#step7">连锁</a>。 {#gmB .explain}

## 两对基因：9:3:3:1 怎么来的？自由组合定律 {#step2 h2=h2t pre=1}

::: strings
nav2: "9:3:3:1"
:::

::: html step2-1
k2: "9:3:3:1"
:::

把两个性状的概率相乘。AaBb × AaBb 的后代，紫花的概率是 3/4，圆粒的概率是 3/4，紫花圆粒就是 3/4 × 3/4 = **9/16**；其余三种是 3/16、3/16、1/16。能相乘，是因为两对基因互不影响。 {#x2p1 .explain}

第二对基因管种子形状：B 让种子圆粒（显性），b 让种子皱粒（隐性）。两对基因在不同的染色体上时，形成配子时各分各的，这叫**自由组合定律**（也叫独立分配），见[[meiosis#step2|减数分裂：各对染色体怎样随机组合]]。于是 AaBb 有 AB、Ab、aB、ab 四种配子，各占 1/4，方格变成 4 × 4 = 16 格。面积图是更快的算法：竖着按花色切一刀，横着按种子形状切一刀，每一块的面积就是一种表型的概率。两个独立事件同时发生，概率相乘，这叫**乘法法则**。 {#s3e .explain}

::: html step2-2
geneA: "花色"
geneB: "种子形状"
c3aria: "16 格庞纳特方格，按四种表型着色"
c3baria: "乘法法则的面积图"
:::

试一试：先让两对都是杂合 × 杂合，在 16 格里数每种颜色，再到面积图里找 3/4 × 3/4 那一大块。然后只把花色换成 Aa × aa：竖线移到正中，比例变成 3:1:3:1，横线一动不动，因为种子形状的概率没有变。 {#s3hint .hint i18n=text}

孟德尔也数过两对性状。他用的是种子的形状和颜色：315 粒圆而黄、108 粒圆而绿、101 粒皱而黄、32 粒皱而绿，共 556 粒（<a class="xlink" href="http://www.mendelweb.org/Mendel.html" rel="noopener">孟德尔 1865 年的论文，英译本</a>）。按 9:3:3:1 应当约为 313、104、104、35。本页的两个基因在真豌豆里确实不在一起：花色基因在第 II 连锁群，种子形状基因在第 V 连锁群，一个连锁群就是一条染色体上的基因（<a class="xlink" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3176118/" rel="noopener">Reid 和 Ross，2011</a>）。 {#x2p2 .explain}

::: strings
c3sq: "16 格方格：{p1} × {p2}"
c3area: "乘法法则：面积 = 花色概率 × 种子概率"
s3readout: "{p1} × {p2}：按 16 格计数，紫花圆粒 : 紫花皱粒 : 白花圆粒 : 白花皱粒 = {c}。乘法法则：{prod}。两种算法结果相同。"
:::

## 两个基因在同一条染色体上会怎样？连锁、交换和重组率 {#step7 h2=h7t pre=1}

::: strings
nav7: "连锁与重组"
:::

::: html step7-1
k7: "连锁与重组"
:::

它们往往一起传下去，不再是 9:3:3:1。靠得越近，越少分开。 {#x7p1 .explain}

假设 A 和 B 在同一条染色体上，a 和 b 在与它配对的另一条上，记作 AB/ab。这种一起传下去的倾向叫**连锁**。只有减数分裂时，这一对染色体在两个基因之间互换一段（**交叉互换**），才会产生 Ab 和 aB，叫**重组型**配子；AB 和 ab 叫**亲本型**。重组型占全部配子的比例叫**重组率** r。r = 0 时两个基因从不分开；r = 50% 时四种配子各 1/4，和自由组合分不出来。r 不会超过 50%，因为分裂前每条染色体先复制成两根一样的单体，一对共四根，每次交换只牵涉其中两根，见[[meiosis#step3|减数分裂：交叉互换]]。下面让两株 AB/ab 杂交。 {#s4e .explain}

::: html step7-2
rLabel: "重组率 r"
c4aria: "亲本 AB/ab 的四种配子及其概率，以及 AB/ab × AB/ab 的后代表型概率"
lgParental: "亲本型"
lgRecomb: "重组型"
lgIndep: "自由组合时的值"
:::

试一试：把 r 拖到 50%，柱子都回到虚线，就是 9:3:3:1。再慢慢拖到 0：紫花皱粒和白花圆粒消失，只剩紫花圆粒 75%、白花皱粒 25%。 {#s4hint .hint i18n=text}

连锁时庞纳特方格仍然能用，只是各格不再相等，每格要乘配子的真实概率。r = 20% 时，AB 配子占 40%，所以 AB 遇上 AB 那一格是 40% × 40% = 16%，不再是 1/16。真实的例子：摩尔根 1912 年在果蝇的体色和翅长两个基因之间量到的重组率是 17%（<a class="xlink" href="https://openstax.org/books/biology-2e/pages/13-1-chromosomal-theory-and-genetic-linkage" rel="noopener">OpenStax</a>）。要是亲本一条染色体上是 A 和 b、另一条上是 a 和 B，亲本型就换成 Ab 和 aB。 {#x7p2 .explain}

::: strings
c4chrom: "亲本 AB/ab 的四种配子（灰底 = 重组型）"
c4bars: "AB/ab × AB/ab 的后代表型概率"
s4readout: "r = {r}：配子 AB、ab 各 {par}，Ab、aB 各 {rec}。后代：紫花圆粒 {pAB}、紫花皱粒 {pAb}、白花圆粒 {paB}、白花皱粒 {pab}（自由组合时为 56.25%、18.75%、18.75%、6.25%）。"
:::

## 什么是测交？它能查出什么？ {#step8 h2=h8t pre=1}

::: strings
nav8: "测交"
:::

::: html step8-1
k8: "测交"
:::

**测交**就是和隐性纯合子（这里是 aa）杂交。aa 只能给出 a，所以后代的表型直接说明另一个亲本给了什么。 {#x8p1 .explain}

**一对基因：**一株紫花是 AA 还是 Aa？让它和 aa 杂交。它是 AA，后代全开紫花；它是 Aa，每株后代各有一半机会开白花。只要出现一株白花，它就一定是 Aa。要是 5 株都是紫花，还不能完全排除 Aa：Aa 也有 (1/2)⁵ = 1/32，约 3% 的机会做到。 {#x8p2 .explain}

**两对基因：**让 AB/ab 和 aabb 杂交。aabb 只给 ab，于是紫花皱粒和白花圆粒的后代，恰好来自重组型配子，它们占的比例就是重组率。遗传学家就是这样测 r 的。 {#s8e .explain}

::: html step8-2
c6aria: "测交后代的表型概率与模拟比例"
lgSimDot: "模拟比例"
simOffspring: "模拟 200 株后代"
:::

试一试：按「模拟 200 株后代」，从读数里看重组型占多少，和你设的 r 比一比。再按几次，后代累积起来，估计值通常会更接近 r。把 r 拖到 50%，四种后代各占 25%。拖动滑杆会清空模拟记录。 {#s8hint .hint i18n=text}

::: strings
c6bars: "AB/ab × aabb 的后代表型概率"
s6readout: "r = {r}：紫花圆粒 : 紫花皱粒 : 白花圆粒 : 白花皱粒 = {ratio}。{sim}"
s6empty: "还没有模拟后代。"
s6sim: "已模拟 {n} 株，重组型（紫花皱粒加白花圆粒）{k} 株，占 {obs}，所以估计 r ≈ {obs}。"
:::

## 看到紫花，怎么倒推它的基因型？ {#step3 h2=h3t pre=1}

::: strings
nav3: "倒推基因型"
:::

::: html step3-1
k3: "倒推基因型"
:::

如果已知两个亲本都是 Aa，一株紫花后代是 Aa 的概率是 **2/3**，不是 1/2。 {#x3p1 .explain}

知道「它开紫花」，aa 那一格就不可能了，划掉。剩下三格机会相等：AA 一格，Aa 两格，所以是 2/3。写作 P(Aa | 紫花) = 2/3，读作「已知紫花时，是 Aa 的概率」，这叫**条件概率**：先按证据划掉不可能的格，再在剩下的格里数。 {#s5e .explain}

::: html step3-2
evidence: "已知证据"
evNone: "没有证据"
evDom: "后代开紫花"
evRec: "后代开白花"
askIs: "问：它是"
c5aria: "Aa × Aa 的方格，与证据矛盾的格被划掉"
:::

试一试：选「没有证据」，问「Aa」，得到 1/2；再选「后代开紫花」，aa 被划掉，同一个问题变成 2/3。证据没有改变这株豌豆，改变的是分母。 {#s5hint .hint i18n=text}

孟德尔也验证过这个 2/3。他种下 565 株由圆粒种子长成的第二代，让它们自花授粉：193 株只结圆粒，372 株又结出皱粒，说明它们是杂合子，占 65.8%（<a class="xlink" href="http://www.mendelweb.org/Mendel.html" rel="noopener">孟德尔 1865 年的论文，英译本</a>）。 {#x3p2 .explain}

这株紫花的下一代，有多少开白花？ {#x3h3 .sub tag=h3 i18n=text}

它可能是 AA，也可能是 Aa，两条路分开算。每条路上的概率相乘，再把两条路加起来，这种图叫**概率树**。 {#s5e2 .explain}

::: html step3-3
partnerLabel: "这株紫花再与"
partnerAa0: "白花 aa 杂交"
partnerAa1: "紫花 Aa 杂交"
c5baria: "概率树：紫花后代再杂交时出现白花的两条路径"
:::

试一试：杂交对象从 aa 换成 Aa，白花的机会减半，因为 Aa 只有一半的配子带 a。 {#s5hint2 .hint i18n=text}

原来的看法加上新证据，得到新的看法，这就是[[bayes-updating|贝叶斯更新]]。从四种机会相等的情形里划掉一种，再重新数：[[why-probability-fools-us#ch5|男孩女孩悖论]]用的也是这个算法。 {#x3p4 .explain}

::: strings
treeRoot: "紫花植株"
pnAa0: "白花 aa"
pnAa1: "紫花 Aa"
c5sq: "Aa × Aa：划掉与证据矛盾的格"
c5tree: "紫花植株 × {partner}：通向白花后代的路径"
s5readoutNone: "没有证据：4 格都可能，其中 {target} 占 {hit} 格，P({target}) = {p}。"
s5readout: "证据：{ev}。划掉矛盾的格后剩 {kept} 格，其中 {target} 占 {hit} 格：P({target} | {evs}) = {p}。"
s5readoutB: "这株紫花是 AA（概率 1/3）时，与{partner} 杂交，后代开白花的概率是 {wAA}；是 Aa（概率 2/3）时是 {wAa}。合计 P(白花) = 1/3 × {wAA} + 2/3 × {wAa} = {total}。"
:::

## 遗传概率怎么算？常见比例表和例题 {#step9 h2=h9t pre=1}

::: strings
nav9: "比例表与例题"
:::

::: html step9-1
k9: "比例表与例题"
:::

表里假设 A、B 完全显性，两对基因自由组合。两对基因的比例依次是：两个显性、只有 A 显性、只有 B 显性、两个隐性。 {#x9p1 .explain}

::: html step9-2
rt0a: "杂交"
rt0b: "后代基因型"
rt0c: "后代表型"
rt1b: "全是 AA"
rt1c: "全是显性"
rt2b: "AA : Aa = 1:1"
rt2c: "全是显性"
rt3b: "全是 Aa"
rt3c: "全是显性"
rt4b: "AA : Aa : aa = 1:2:1"
rt4c: "显性 : 隐性 = 3:1"
rt5b: "Aa : aa = 1:1"
rt5c: "显性 : 隐性 = 1:1"
rt6b: "全是 aa"
rt6c: "全是隐性"
rt7b: "9 种"
rt7c: "9:3:3:1"
rt8b: "6 种"
rt8c: "3:1:3:1"
rt9b: "4 种"
rt9c: "1:1:1:1"
:::

例题 1：两对基因，只问一种后代 {#x9h2 .sub tag=h3 i18n=text}

AaBb × aaBb，后代是 aabb 的概率是多少？一对一对算：Aa × aa 给出 aa 的概率是 1/2，Bb × Bb 给出 bb 的概率是 1/4，相乘得 **1/8**。 {#x9p3 .explain}

例题 2：三对基因，不必画 64 格 {#x9h4 .sub tag=h3 i18n=text}

AaBbCc × AaBbCc，三对都是隐性的概率是 (1/4)³ = **1/64**；三个性状都是显性的概率是 (3/4)³ = **27/64**，约 42%。 {#x9p5 .explain}

例题 3：至少一个 {#x9h6 .sub tag=h3 i18n=text}

某种隐性遗传病要两份 a 才发病。父母都没有病，但都带一份 a（叫**携带者**），生两个孩子，至少一个患病的概率是多少？先算两个都不患病：(3/4)² = 9/16，再用 1 减去：**7/16**，约 44%。这是算法练习；真实家庭的风险，请问医生或遗传咨询师。 {#x9p7 .explain}

例题 4：由后代推亲本 {#x9h8 .sub tag=h3 i18n=text}

一株紫花和一株白花杂交，后代有紫有白。白花后代是 aa，两个 a 分别来自两个亲本，所以紫花亲本必定带 a，它是 **Aa**。 {#x9p9 .explain}

## 常见问题 {#step10 h2=h10t pre=1}

::: strings
nav10: "问答"
:::

::: html step10-1
k10: "问答"
:::

显性的性状就更常见吗？ {#x10h1 .sub tag=h3 i18n=text}

不一定。显性只说明 Aa 长得像 AA。一个性状在一群个体里有多常见，要看 A 和 a 在这群个体里各有多少。 {#x10p2 .explain}

父母都是显性表型，孩子会是隐性表型吗？ {#x10h3 .sub tag=h3 i18n=text}

会，只要父母都是杂合子 Aa。这时每个孩子有 1/4 的概率是 aa。父母有一方是 AA，就不会。 {#x10p4 .explain}

什么时候不是 3:1 或 9:3:3:1？ {#x10h5 .sub tag=h3 i18n=text}

常见的有四种。**不完全显性：**红色和白色的金鱼草杂交得到粉色，粉色再互相杂交，红、粉、白是 1:2:1（<a class="xlink" href="https://openstax.org/books/biology-2e/pages/12-2-characteristics-and-traits" rel="noopener">OpenStax</a>）。**一个基因盖住另一个：**拉布拉多犬的毛色是 9:3:4，见[[how-genes-become-traits#ch4|《基因是怎么决定性状的》]]。**基因在 X 染色体上：**男性只有一条 X，比例因性别而不同，例如[[what-colour-is#ch1|红绿色觉缺陷]]。**两个基因连锁：**见<a href="#step7">上文</a>。 {#x10p6 .explain}

眼睛颜色、身高能用方格算吗？ {#x10h7 .sub tag=h3 i18n=text}

不能可靠地算。它们由许多基因共同影响，身高还受环境影响（[[how-genes-become-traits#ch5|很多基因管一个性状]]）。人身上主要由一个基因决定的例子有耳垢的干湿，见[[how-genes-become-traits#ch4|一个基因管一个性状的情况]]。 {#x10p8 .explain}

## 自测与小结 {#step4 h2=h4t pre=1}

::: strings
nav4: "自测与小结"
:::

::: html step4-1
k4: "自测与小结"
:::

这三道题上文没有做过，可以动笔算。 {#x4p1 .explain}

::: html step4-2
q1p: "1. 基因型 AaBBCcDd 的个体能产生几种配子？"
q1a: "4 种"
q1b: "8 种"
q1c: "16 种"
q2p: "2. Aa × aa，前三株后代都开白花。第四株开白花的概率是多少？"
q2a: "1/2"
q2b: "小于 1/2，该轮到紫花了"
q2c: "1/16"
q3p: "3. 测交得到 100 株后代：紫花圆粒 44、紫花皱粒 6、白花圆粒 6、白花皱粒 44。重组率大约是多少？"
q3a: "6%"
q3b: "12%"
q3c: "44%"
:::

::: strings
q1ok: "对。杂合的有 Aa、Cc、Dd 三对，2³ = 8；BB 只能给出 B。"
q1no: "再数一数杂合的有几对。BB 两份相同，只能给出 B。"
q2ok: "对。每株都重新抽一次，前三株不影响第四株。1/16 是「事先问四株全开白花」的概率，问的是另一件事。"
q2no: "豌豆没有记忆：aa 总是给 a，Aa 每次仍以 1/2 的概率给 a。"
q3ok: "对。重组型有 6 + 6 = 12 株，12 ÷ 100 = 12%。"
q3no: "重组型有两种：紫花皱粒和白花圆粒。把两种加起来，再除以总数。"
:::

::: html step4-3
s6fin: "<strong>分离：</strong>配子以 1/2 的概率带走两份中的一份。<strong>相乘：</strong>两边独立，每格 1/2 × 1/2 = 1/4。<strong>合并：</strong>显性把 AA 和 Aa 合成一种表型，得到 3:1。<strong>再乘一次：</strong>两对基因自由组合，得到 9:3:3:1；在同一条染色体上时，由重组率 r 决定。<strong>倒推：</strong>有了证据，划掉不可能的格，在剩下的格里重新数。这些都是概率，一小批后代会偏离它们，后代越多，比例越接近。"
formula: "P(Aa 的配子带 A) = 1/2\nP(两件独立的事都发生) = P(第一件) × P(第二件)\nP(X | 证据) = 符合证据且是 X 的格数 ÷ 符合证据的格数（各格机会相等时）"
boundary: "适用范围：本页假设完全显性，配子的形成和受精都公平随机，各株后代彼此独立、存活机会相同，没有新的突变。自由组合只适用于不同染色体上的基因，或在同一条染色体上离得很远的基因。不完全显性、X 染色体上的基因和多基因性状只在问答里提到，这里的比例不适用。"
linksTitle: "接着看"
lk1: "→ 减数分裂：各对染色体怎样随机组合"
lk2: "→ 减数分裂：交叉互换怎样产生重组型配子"
lk5: "→ 基因是怎么决定性状的：一个基因一个性状，是少数"
lk3: "→ 排列组合：组合数 C(n, k)"
lk4: "→ 自然选择：小种群里的偶然"
:::
