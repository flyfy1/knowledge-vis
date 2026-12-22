---
lang: zh
---

::: strings
back: ← 知识索引
category: 物理与电路
stage: 大学
langLabel: 语言
navLabel: 步骤导航
foot: 由 Claude Sonnet（Mini Claude Code）构建 · Built with Claude Sonnet via Mini Claude Code
pageTitle: 双缝实验 · 一颗一颗的粒子，也走出干涉条纹
tagline: 一颗一颗发射电子，条纹自己长出来；一旦知道它走了哪条缝，条纹就消失。
docTitle: 双缝实验 · 一颗一颗的粒子，也走出干涉条纹
:::

## 屏上明暗条纹之间隔多远，由什么决定？ {#step0 h2=s0t pre=1}

::: strings
nav0: 0 条纹间距
:::

::: html step0-1
s0step: "第 0 步 · "
s0k: 条纹间距
:::

<b>这一步回答：条纹间距怎样随波长和缝距变化？</b>两条狭缝到屏上某点的路程差是 d·sinθ，等于波长的整数倍时加强。小角度下亮条纹间距 Δy = λL/d：波长越长、屏越远、缝越近，条纹越稀。下方灰度条是屏上看到的样子。（路程差与相长相消的逻辑见干涉页，这里只关心条纹间距。） {#s0e .explain}

::: html step0-2
s0cv: 双缝在屏上的强度曲线与灰度条，标出条纹间距
lblLam: 波长 λ（nm）
lblD: 缝距 d（mm）
lblL: 屏距 L（m）
:::

## 条纹为什么越往两边越暗，甚至整体消失？ {#step1 h2=s1t pre=1}

::: strings
nav1: 1 单缝包络
:::

::: html step1-1
s1step: "第 1 步 · "
s1k: 单缝包络
:::

<b>这一步回答：每条缝本身的宽度起什么作用？</b>真实的缝有宽度 a，每条缝自己就会衍射，亮度按 sinc² 包络下降，在 y = ±λL/a 处降到 0（红色虚线）。双缝的细密条纹被这个包络“罩”着：I = cos²(πdy/λL)·sinc²(πay/λL)。缝越窄，包络越宽，可见条纹越多；青线是只开一条缝的结果。拖动缝宽与缝距。 {#s1e .explain}

::: html step1-2
s1cv: 双缝强度（橙）与单缝包络（青），红虚线为包络第一个零点
lblA: 缝宽 a（µm）
:::

## 每次只发一颗粒子，条纹还会出现吗？ {#step2 h2=s2t pre=1}

::: strings
nav2: 2 一颗颗发射
:::

::: html step2-1
s2step: "第 2 步 · "
s2k: 一颗一颗地发射
:::

<b>这一步回答：单个粒子的落点怎样一点点累积成条纹？</b>每颗粒子在屏上只留下一个点（光也是一份一份交出能量的，见[[photoelectric-effect#step0|光电效应]]），位置按上面的强度曲线随机抽取（固定随机种子，可重复）。几十颗时像一团乱点，几千颗后条纹清晰可见——条纹是概率分布，不是单个粒子的轨迹。读数统计落在“暗纹区”（强度小于 5%）的粒子数。 {#s2e .explain}

::: html step2-2
s2cv: 落点计数直方图逐渐显现条纹，橙线是理论强度曲线
fire1: 发射 1 颗
fire10: 发射 10 颗
fire100: 发射 100 颗
fire1000: 发射 1000 颗
reset: 重置
:::

::: strings
s2ro0: 还没有粒子。点“发射”。
s2ro: 已发射 {n} 颗，其中 {dark} 颗（{pct}%）落在暗纹区（强度低于 5%）。
lblDetOn: 探测器：能判断走哪条缝
lblDetOff: 无探测器
kNone: 完全知道路径：无条纹
kFull: 不知道路径：条纹完整
kPart: 部分知道：条纹变淡
s3ro: D = {D}：可见度 V = √(1−D²) = {V}，V² + D² = {sum}（{kind}）。
:::

## 如果能知道粒子走了哪条缝，条纹会怎样？ {#step3 h2=s3t pre=1}

::: strings
nav3: 3 哪条缝
:::

::: html step3-1
s3step: "第 3 步 · "
s3k: 知道走了哪条缝
:::

<b>这一步回答：路径信息与干涉有什么关系？</b>可见度 V 与“可区分度”D（探测器能多可靠地判定走了哪条缝）满足 V² + D² ≤ 1（这里取等号的理想情形）。D = 0：不知道走哪条缝，条纹完全清晰；D = 1：完全知道，条纹消失，只剩两个单缝图样叠加。关键不是“被打扰”，而是“信息能否区分两条路径”。拖动 D。 {#s3e .explain}

::: html step3-2
s3cv: 随区分度 D 增大，条纹对比度下降的强度曲线与灰度条
lblDist: 路径区分度 D
:::

## 电子能干涉，为什么棒球不能？ {#step4 h2=s4t pre=1}

::: strings
nav4: 4 物质波
:::

::: html step4-1
s4step: "第 4 步 · "
s4k: 物质的波长
:::

<b>这一步回答：什么时候“波动性”才看得见？</b>德布罗意波长 λ = h/(mv)。电子在 10⁶ m/s 时约 7×10⁻¹⁰ m，与晶体间距相当，能衍射；富勒烯 C₆₀ 以 200 m/s 飞行 λ 约 3×10⁻¹² m，仍已被实验观测到干涉；棒球的 λ 约 10⁻³⁴ m，小到永远不可能观察。读数用缝距 100 nm、屏距 1 m 估计条纹间距，并判断能否分辨（间距大于 1 µm）。速度滑杆以对数倍数调整。 {#s4e .explain}

::: html step4-2
s4cv: 电子、中子、C60、棒球德布罗意波长的对数刻度条，青线为 100 nm 缝距
oElectron: 电子 10⁶ m/s
oNeutron: 热中子 2200 m/s
oC60: C₆₀ 分子 200 m/s
oBall: 棒球 0.15 kg · 40 m/s
lblSpeed: 速度（对数倍数）
:::

::: strings
lblSlit: 缝距 100 nm
canSee: 可以分辨条纹
cannotSee: 分辨不了
s4ro: {name}（当前速度 {v} m/s）：λ = h/(mv) = {lam} m；缝距 100 nm、屏距 1 m 时条纹间距约 {sp} m（{see}）。
:::

## 有哪些因素能让条纹消失？ {#step5 h2=s5t pre=1}

::: strings
nav5: 5 谁决定条纹
:::

::: html step5-1
s5step: "第 5 步 · "
s5k: 终章 · 条纹由什么决定
:::

<b>这一步回答：条纹的清晰度取决于哪几件事？</b>三个旋钮：关上第二条缝（只剩单缝包络）；增大路径区分度 D（条纹对比度 V = √(1−D²) 下降）；增大波长的离散度（不同波长的条纹错开，条纹被抹平）。读数用屏上一个条纹周期内的最大最小值计算可见度 V = (I_max − I_min)/(I_max + I_min)。 {#s5e .explain}

::: html step5-2
s5cv: 综合了缝数、区分度、波长离散度的屏上强度曲线与灰度条
slit2Open: 第二条缝：开
lblSpread: 波长离散度（%）
recapTitle: 回顾
recap1: 双缝条纹的间距 Δy = λL/d；每条缝的宽度给出单缝 sinc² 包络。
recap2: 单个粒子只落一个点，条纹是许多点累积出的概率分布；知道走了哪条缝（V² + D² ≤ 1）条纹就消失。
recap3: 物质的波长 λ = h/(mv)：只有 λ 与缝距可比时才看得到波动性。
modelTitle: 模型范围与局限
modelText: 模型：远场（夫琅禾费）标量波，理想单色、相干光源；可见度 V = √(1−D²) 是理想的等号情形；粒子落点由强度曲线随机抽样得到，并不模拟探测过程。真实实验的电子双缝涉及电子光学与探测器效率；本页没有对“测量”给出解释，只展示它的可观测后果。
link0: → 波的干涉：路程差与相长相消
link1: → 量子基础：概率幅与测量
link2: → 光电效应：光的粒子性
:::

本页完成。 {#done .readout .success i18n=text}

::: strings
axY: 屏上位置 y（mm）
lblSpacing: Δy = {s} mm
s0ro: λ = {lam} nm，d = {d} mm，L = {L} m：条纹间距 Δy = λL/d = {s} mm；第 m 级亮纹在 y = m·Δy。
lblEnv: 青：只开一条缝
s1ro: 缝宽 {a} µm，缝距 {d} mm：包络第一个零点在 ±{z} mm，条纹间距 {sp} mm，中央亮包络内约 {n} 条亮纹；d/a = {ratio}。
slit2Closed: 第二条缝：关
kClear: 条纹清晰
kFaint: 条纹变淡
kGone: 条纹消失
s5ro: {slit}；D = {D}；波长离散度 {sp}%：可见度 V = {V}（{kind}）。
:::
