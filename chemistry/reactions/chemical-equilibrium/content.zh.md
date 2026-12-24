---
lang: zh
---

::: strings
docTitle: 化学平衡：平衡常数 K、勒夏特列原理与算例
back: ← 知识索引
pageTitle: 化学平衡
tagline: 让一个小小的反应走到平衡，再加料、升温、放催化剂，看平衡会搬到哪里。
category: 化学
stage: 高中
navLabel: 步骤导航
foot: 化学平衡 · 人数不变，人还在跑
currentFrame: 当前帧
total: 总粒子
countA: A 数
countB: B 数
why: 结论
dynamic: 这是动态平衡：有人在互变。
staticGuess: 这是静态平衡：没人互变。
actual: 实际：
trueDynamic: 动态平衡
falseGuess: 你的押注错了，事件计数说明仍在互变。
trueGuess: 押注正确：事件计数说明仍在互变。
resetAll: 重置本步
direction: 方向判定
noChange: 暂无扰动
settle: 达到平衡
:::

## 什么是化学平衡？ {#step0 h2=step0t}

::: strings
nav0: 0 平衡态
:::

STEP 0 · 平衡态 {#step0k .step-kicker i18n=text}

在密闭容器里，可逆反应的反应物和生成物的量不再变化时，就达到了**化学平衡**。温度不变时，从哪一侧出发都会到达同一个平衡。平衡落在哪里，由**平衡常数 K** 表示：对 aA + bB ⇌ cC + dD，**K = [C]<sup>c</sup>[D]<sup>d</sup> / ([A]<sup>a</sup>[B]<sup>b</sup>)**，代入的是平衡时的浓度。对一个确定的反应，K 只随温度改变。 {#s0a .explain}

数量不变了，反应停了吗？ {#s0h .sub tag=h3 i18n=text}

先看一个已经处在平衡态的混合物。B 的个数几乎不变。这说明反应停了吗？先押注，再揭晓事件计数。 {#step0e .explain i18n=text}

::: html step0-1
canvasLabel: A 与 B 粒子模拟画布
:::

蓝色是 A，橙色是 B。每个圆点是一个固定的粒子；白圈标出这一帧刚互变的粒子（它的颜色就地翻转）。事件数由模拟逐帧累加。 {#step0note .hint i18n=text}

::: html step0-2
guessedMoving: 我猜：还在动
guessedStopped: 我猜：停了
reveal: 揭晓
reset: 重置本步
:::

盯住一个粒子 {#s0h2 .sub tag=h3 i18n=text}

先下注，再看下面这一条：它只记录一个粒子，从第 0 帧到现在每一帧是 A 还是 B。 {#s0f .explain}

::: html step0-3
trackAria: 一个粒子的历史：横条按时间从左到右，青色是 A，橙色是 B
:::

::: strings
trackWait: 先在上面下注或揭示答案。
trackRo: 到第 {f} 帧，这个粒子已经转换 {k} 次，现在是 {s}；同一时间，B 的总数在 {lo} 到 {hi} 之间。平衡时正反应和逆反应的速率相等，所以它也叫动态平衡。
:::

::: strings
guessPrompt: 先押注：平衡时反应停了吗？
events: 互变事件
particleA: A 粒子
particleB: B 粒子
rateForward: 正向速率
rateReverse: 逆向速率
rateUnit: 事件/帧
balance: 平衡判定
balanced: 两速率已接近，曲线走平
settling: 尚未走平，继续观察
ratio: B 占比
netDirection: 净变化方向
towardB: 净变化暂时指向 B
towardA: 净变化暂时指向 A
noNet: 净变化接近 0
:::

## 正、逆速率逐渐相等，才走到平衡 {#step1 h2=step1t}

::: strings
nav1: 1 从零开始
:::

STEP 1 · 从零开始 {#step1k .step-kicker i18n=text}

从纯 A 出发。开始时只有正向变化；B 越多，逆向变化越容易发生。曲线随播放逐帧画出；两条速率读数是最近 30 帧真实模拟事件的滑窗均值，不是预先画好的曲线。换成富 B 初态可以验证：从另一侧出发，也走到同一个 B 占比。 {#step1e .explain i18n=text}

::: html step1-1
play: 播放
showRates: 显示速率曲线
chooseInitial: 选择初态：
initialPureA: 纯 A
initialMixed: 富 B（1/4 A）
:::

平衡的判据是两方向速率接近，而不是 A、B 人数相等。 {#step1hint .hint i18n=text}

::: strings
pause: 暂停
hideRates: 隐藏速率曲线
rateOverlay: 速率曲线
temp: 温度
:::

## 推一把：体系会抵抗扰动，但不会完全抵消 {#step2 h2=step2t}

::: strings
nav2: 2 加料扰动
:::

STEP 2 · 扰动一：加料 {#step2k .step-kicker i18n=text}

先让体系走到平衡，再在第 150 帧注入一批 A。对照同一随机种子、不注入的同一次模拟，注入后的若干帧里正向事件多出来，净变化指向 B，最后在新的水平走平。读数同时给出注入前后的 A、B 水平。 {#step2e .explain i18n=text}

::: html step2-1
inputA: 输入 A 粒子数
addA: 注入 A
:::

“抵抗”表示反向变化增强、削弱外加影响；它不等于回到原来的组成。 {#step2hint .hint i18n=text}

从两边反复推它 {#qxh .sub tag=h3 i18n=text}

随时可以算一个比值：**Q = B 的个数 ÷ A 的个数**。平衡时 Q 等于 K，这里是 0.67。Q 比 K 小时，正反应更快，总的来看 A 变成 B，Q 就上升；Q 比 K 大时，逆反应占上风，Q 就下降。先猜一猜，加 A 时 Q 往哪边跳，加 B 时呢？再动手试。 {#qxb .explain}

::: html step2-2
qxAlt: "Q 随时间变化：每次加料都让它跳离 K 的虚线，然后又回到线上"
qxA: "加 30 个 A"
qxB: "加 30 个 B"
qxNote: "这张图画的是平均情形。粒子这么少时，真实的一次会像上图那样上下抖动。"
:::

::: strings
qxT: "Q = B/A 随时间（帧）"
qxRo0: "平衡时有 {a} 个 A、{b} 个 B，Q = {q} = K。"
qxRo: "加入 30 个 {w}，Q 从 {q0} 变成 {q1}，{s} K。净变化一直朝着 {d}，直到 Q 回到 {q2}。现在有 {a} 个 A、{b} 个 B。"
qxLo: "小于"
qxHi: "大于"
:::

::: strings
added: 已在第 {f} 帧注入 +{n} 个 A
initial: 初始状态
yes: 是
no: 否
convertedNow: 本帧互变
frames0to: 第 0–{f} 帧
lastFrames: 最近 {n} 帧均值
flatSince: 已走平（自第 {f} 帧起）
pushWindow: 注入后 {w} 帧内
netEvents: 净正向事件（正−逆）
withoutPush: ；同一模拟不注入时为
levels: 平均水平（注入前 → 重新走平后）
crossMarks: 虚线竖线：各自走完 {p}% 路程的帧
notFaster: 这一路催化剂没有更快
diffEndpoint: 终点差 {d} 个百分点（≥3，不算一致）
:::

## 温度改变的是平衡点本身 {#step3 h2=step3t}

::: strings
nav3: 3 温度改变
:::

STEP 3 · 扰动二：温度 {#step3k .step-kicker i18n=text}

本页把正向 A → B 视为吸热方向：升温时正、逆两个概率都增大，但正向增大得更多，平衡向 B 移；降温时两者都减小，正向减得更多。占比是模拟末段的实测均值。 {#step3e .explain i18n=text}

先看基准温度，再切换升温或降温：比较末段 B 占比，观察平衡点本身移动，而不只是到达速度改变。 {#step3bridge .hint i18n=text}

::: html step3-1
cool: 降温
normal: 基准温度
warm: 升温
:::

这张图里的温度只是定性示意：同时改变两个概率且幅度不同，不是阿伦尼乌斯方程的定量计算。 {#step3hint .hint i18n=text}

**为什么升温时两边不是一起按同样倍数变快？**每次转换都要越过一道能垒，温度越高，越得过的机会越大，而能垒越高的方向对温度越敏感。吸热方向的能垒更高，所以升温时它加快得更多，K 就变大。[[activation-energy#step2|《活化能》]]讲这个指数关系，后面算例里的例 3 算一次。 {#s3a .explain}

在任何温度下量一量平衡 {#mth .sub tag=h3 i18n=text}

现在设正反应的能垒是 30 kJ/mol，逆反应 20 kJ/mol，所以正反应吸热 10 kJ/mol。曲线是预测：B 的占比 = K/(1 + K)。选一个温度，按“测量”：页面让 240 个粒子跑一次，把量到的 B 占比点在图上。 {#mtb .explain}

::: html step3-2
mtAlt: "平衡时 B 的占比随温度变化：一条上升的曲线，和已经测量的点"
mtLab: "温度"
mtGo: "测量"
:::

::: strings
mtT: "平衡时 B 的占比（%）"
mtRo0: "{t} K 时 K = {k}，预测 B 占 {p}%，还没有测量。"
mtRo: "{t} K 时 K = {k}，预测 B 占 {p}%，量到 {m}%。"
:::

::: strings
heatSensitive: 本页把正向视为吸热方向
equilibriumB: 平衡时 B 占比
compare: 对照表
catalyst: 催化剂
noCatalyst: 无催化剂
withCatalyst: 有催化剂
timeToBalance: 帧走完 {p}% 路程
endpoint: 终点 B 占比
sameEndpoint: 终点一致（差 {d} 个百分点，<3）
faster: 更快
:::

## 催化剂只改快慢，不改终点 {#step4 h2=step4t}

::: strings
nav4: 4 催化剂
:::

STEP 4 · 催化剂 {#step4k .step-kicker i18n=text}

同一初态、同一随机种子并行跑两路：催化剂同时按同一倍数提高正、逆概率。图中叠加两路的 B 曲线，比较各自走完 80% 路程的帧数，以及末段 B 占比。 {#step4e .explain i18n=text}

::: html step4-1
:::

催化剂改变到达平衡的时间，不改变热力学平衡位置。 {#step4hint .hint i18n=text}

原因也在能垒：催化剂提供一条能垒更低的路，正、逆两个方向降低的量相同，两个速率就乘上同一个倍数，比值 K 不变。 {#s4a .explain}

勒夏特列原理：什么会让平衡移动 {#s4h .sub tag=h3 i18n=text}

**勒夏特列原理**说：处于平衡的体系受到扰动时，会朝着部分抵消这个改变的方向移动。它告诉你往哪边移，移多少要靠 K 来算。 {#s4b .explain}

::: html step4-2
lcH1: 改变
lcH2: 平衡移动
lcH3: K 变吗？
lc1: 增加反应物或移走生成物（溶液中或气体）
lc1a: 向生成物一侧
lc1b: 不变
lc2: 把气体混合物压缩到更小的体积
lc2a: 向气体分子数较少的一侧；两侧相等则不移动
lc2b: 不变
lc3: 升高温度
lc3a: 向吸热方向
lc3b: 改变
lc4: 加催化剂
lc4a: 不移动，只是更快到达平衡
lc4b: 不变
lc5: 体积不变，充入不反应的气体
lc5a: 不移动（按理想气体）
lc5b: 不变
:::

## 怎样用平衡常数计算？ {#step6 h2=step6t}

::: strings
nav6: 算例
:::

算例 {#step6k .step-kicker i18n=text}

反应往哪边走？比较 Q 和 K {#s6h3 .sub tag=h3 i18n=text}

**反应商 Q** 的式子和 K 一样，但代入的是此刻的浓度，不管体系有没有到平衡。 {#s6d .explain}

::: html step6-3
qH1: 比较
qH2: 净反应方向
qk1: "Q < K"
qk1a: 正向，生成更多产物
qk2: Q = K
qk2a: 没有净反应，已经平衡
qk3: "Q > K"
qk3a: 逆向，生成更多反应物
:::

例 1：本页的 A ⇌ B 模型 {#s6h1 .sub tag=h3 i18n=text}

第 1 到 4 步里，在基准温度下，每个 A 每帧有 0.02 的机会变成 B，每个 B 每帧有 0.03 的机会变回 A，共 240 个粒子。 {#s6a .explain}

::: html step6-1
ex1: "速率相等：0.02 × A = 0.03 × B，所以 K = B/A = 0.02/0.03 ≈ 0.67"
ex2: "A + B = 240，得 A = 144、B = 96，B 占 40%"
ex3: "再加 30 个 A：这一刻 Q = 96/174 ≈ 0.55，小于 K，净变化指向 B"
ex4: "270 个粒子的新平衡：A = 162、B = 108，比值又是 0.67"
:::

加入的 30 个粒子里，有 12 个最终变成 B。A 从 174 降到 162，但没有回到 144：移动只抵消了一部分扰动，K 没有变。可以在第 2 步把滑杆拨到 30 试一试：那次模拟停在约 153 个 A、117 个 B，而不是正好 162 和 108。粒子的转变是随机的，数量又这么少，人数会上下浮动好几个。 {#s6b .explain}

例 2：H₂ + I₂ ⇌ 2HI {#s6h2 .sub tag=h3 i18n=text}

开始时 H₂、I₂ 各 1.00 mol/L，没有 HI。取 K = 50，与 450 °C 附近的实际值相近。设 H₂ 反应掉 x mol/L，平衡时 [H₂] = [I₂] = 1.00 − x，[HI] = 2x。 {#s6c .explain}

::: html step6-2
ex5: "K = (2x)² / (1.00 − x)² = 50"
ex6: "两边开方：2x / (1.00 − x) = 7.07"
ex7: "解得 x = 7.07 / 9.07 ≈ 0.78"
ex8: "[H₂] = [I₂] ≈ 0.22 mol/L，[HI] ≈ 1.56 mol/L。验算：1.56² / 0.22² ≈ 50"
:::

例 3：升温 40 K，平衡移动多少？ {#s6h4 .sub tag=h3 i18n=text}

设 A ⇌ B 的正反应能垒是 30 kJ/mol，逆反应是 20 kJ/mol，相差 10 kJ/mol，正反应吸热。300 K 时 K = 0.67。速率按 e<sup>−E/RT</sup> 随温度变化。 {#s6e .explain}

::: html step6-4
ex9: "从 300 K 升到 340 K：正反应快 4.1 倍，逆反应快 2.6 倍"
ex10: "K 变成 0.67 × 4.12 / 2.57 ≈ 1.07"
ex11: "B 的占比 K/(1 + K) 从 40% 升到约 52%"
:::

两边都变快，所以也更早到达平衡；快得不一样多，平衡点才会移动。这里的能垒是为了演示取的数，不是某个真实反应的；第 3 步最后一张图用的就是这组能垒，可以去量一量。它上面的「升温」按钮用的是另一组示意倍数，B 的占比升得少一些。 {#s6f .explain}

## 把“平衡”说给别人听 {#step5 h2=step5t}

::: strings
nav5: 5 收束
:::

STEP 5 · 收束 {#step5k .step-kicker i18n=text}

动态平衡：正、逆两个方向仍在进行，只是单位时间内的平均速率相等，所以宏观人数不再明显变化。加料会移动平衡，温度会改变平衡点，催化剂只让它更快到达。 {#step5e .explain i18n=text}

::: html step5-1
modelTitle: 模型边界
modelBody: 本页用有限个粒子、离散时间帧和概率化 A ⇌ B 事件来建立直觉。第 3 步的降温、升温按钮是定性示意；它们下面的测量图按 e^(−E/RT) 计算，能垒是为了演示取的数；粒子数也不是浓度的真实尺度。
ratesLink: → 反应速率：两个速率从哪里来
massLink: → 质量守恒：为什么一个原子也没有少
:::

## 关于化学平衡的常见问题 {#step7 h2=step7t}

::: strings
nav7: 问答
:::

常见问题与误解 {#step7k .step-kicker i18n=text}

化学平衡有哪些例子？这里有十个 {#egh .sub tag=h3 i18n=text}

下面每个反应都能双向进行，右栏说明什么变化会让平衡移动。 {#ega .explain}

::: html step7-1
egH1: "可逆反应"
egH2: "在哪里用到，什么会让它移动"
eg1: "N₂ + 3 H₂ ⇌ 2 NH₃"
eg1a: "合成氨制化肥。高压有利于生成氨，升温有利于变回原料气。"
eg2: "2 SO₂ + O₂ ⇌ 2 SO₃"
eg2a: "制硫酸。多通氧气，平衡向右移。"
eg3: "CO + H₂O ⇌ CO₂ + H₂"
eg3a: "制氢。反应放热，温度低一些，剩下的 CO 更少。"
eg4: "CaCO₃ ⇌ CaO + CO₂"
eg4a: "石灰窑。加热，并让气流带走 CO₂，平衡向右移。"
eg5: "CO₂(g) ⇌ CO₂(aq)"
eg5a: "汽水。打开瓶盖，压强下降，气体跑出来。"
eg6: "CO₂ + H₂O ⇌ H⁺ + HCO₃⁻"
eg6a: "血液。呼出 CO₂，平衡向左移，血液酸性减弱。"
eg7: "Hb + O₂ ⇌ HbO₂"
eg7a: "血红蛋白（简化写法）。肺里氧多，就结合氧；运动的肌肉里氧少，就放出氧。"
eg8: "CaCO₃ + CO₂ + H₂O ⇌ Ca²⁺ + 2 HCO₃⁻"
eg8a: "溶洞和水垢。含 CO₂ 多的水溶解石灰石；CO₂ 跑掉，水垢就析出来。"
eg9: "N₂O₄ ⇌ 2 NO₂"
eg9a: "课堂上的密封管。加热后颜色变深成棕色，放进冰水又变浅。"
eg10: "酸 + 醇 ⇌ 酯 + 水"
eg10a: "有果香的酯。把水移走，得到的酯更多。"
:::

平衡时反应物和生成物的浓度相等吗？ {#q1 .sub tag=h3 i18n=text}

一般不相等。相等的是速率，数量由 K 决定。例 1 的平衡是 144 个 A 对 96 个 B；例 2 里 HI 大约是 H₂ 的 7 倍。 {#a1 .explain}

K 很大，反应就很快吗？ {#q2 .sub tag=h3 i18n=text}

不是。K 说的是反应能走多远，不是走多快。氢气和氧气生成水的 K 极大，可混合气在室温下能一直不变，直到有火花或催化剂引发。快慢是[[reaction-rates#step0|反应速率]]要讲的内容。 {#a2 .explain}

加入反应物会改变 K 吗？ {#q3 .sub tag=h3 i18n=text}

不会，它改变的是 Q。反应随后进行到 Q 重新等于原来的 K 为止。对一个确定的反应，只有温度改变才会改变 K。 {#a3 .explain}

固体和纯液体要写进 K 吗？ {#q4 .sub tag=h3 i18n=text}

不写。纯固体、纯液体的浓度不随它的量改变，所以略去。对 CaCO₃(s) ⇌ CaO(s) + CO₂(g)，K 就是 [CO₂]。 {#a4 .explain}

升温会让合成氨的平衡往回移，为什么还要高温生产？ {#q5 .sub tag=h3 i18n=text}

N₂ + 3H₂ ⇌ 2NH₃ 是放热反应，温度低时氨的占比更高，但反应会慢得没有用处。工厂接受较低的占比，在大约 400–500 °C 用铁催化剂；又因为生成物一侧气体分子更少，所以用高压；同时不断移走氨，把没反应的气体循环使用。 {#a5 .explain}

平衡和稳态是一回事吗？ {#q6 .sub tag=h3 i18n=text}

不是。蜡烛的火焰看起来也不变，那是因为蜡和氧气一直在补充。处于平衡的体系不需要任何补充就能保持原样。 {#a6 .explain}

接下来在哪里会用到平衡？ {#q7 .sub tag=h3 i18n=text}

最常见的是酸：[[acid-base-equilibrium#step1|常数 Ka]] 就是弱酸在水里拆开这个反应的 K，[[buffer-capacity#step0|缓冲溶液]]靠的也是它的移动。想知道 K 本身从哪里来，可以读[[which-way-reactions-go#ch6|反应往哪边走，第 6 章]]。 {#a7 .explain}
