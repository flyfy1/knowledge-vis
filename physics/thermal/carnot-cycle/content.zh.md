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
pageTitle: 卡诺循环 · 热机的效率上限
tagline: 两步等温、两步绝热：在给定的两个温度之间，没有热机能比它效率更高，而这个效率只由两个温度决定。
docTitle: 卡诺循环：四个过程、效率公式与计算例题
:::

## 卡诺循环是什么？ {#step0 h2=s0t pre=1}

::: strings
nav0: 0 是什么
:::

::: html step0-1
s0step: "第 0 步 · "
s0k: 是什么
:::

**卡诺循环**是一种理想的、完全可逆的热机循环：从温度为 T<sub>h</sub> 的热源吸热，向温度为 T<sub>c</sub> 的冷源放热。气体依次经过等温膨胀、绝热膨胀、等温压缩、绝热压缩四步，回到起点。它的效率是 **η = 1 − T<sub>c</sub>/T<sub>h</sub>**（温度用开尔文），工作在同样两个温度之间的任何热机都不会比它更高。 {#s0a .explain}

「等温」是温度不变，「绝热」是不与外界交换热量。法国工程师萨迪·卡诺在 1824 年发表了这个想法，他当时想弄清楚：[[why-the-industrial-revolution-started-in-britain#ch7|那个年代的蒸汽机]]最多能从热里得到多少功。 {#s0b .explain}

::: html step0-3
stH1: 过程
stH2: 温度
stH3: 热量
stH4: 做功
st1: 1 → 2：等温膨胀
st1t: 保持 T<sub>h</sub>
st1q: 吸热 Q<sub>h</sub>
st1w: 气体对外做功
st2: 2 → 3：绝热膨胀
st2t: 从 T<sub>h</sub> 降到 T<sub>c</sub>
st2q: 无
st2w: 气体对外做功
st3: 3 → 4：等温压缩
st3t: 保持 T<sub>c</sub>
st3q: 放热 Q<sub>c</sub>
st3w: 外界对气体做功
st4: 4 → 1：绝热压缩
st4t: 从 T<sub>c</sub> 升到 T<sub>h</sub>
st4q: 无
st4w: 外界对气体做功
:::

先看懂 P–V 图：功怎么读？ {#s0h .sub tag=h3 i18n=text}

活塞向外移一小段、体积增加 ΔV 时，气体做功 P·ΔV。在图上，这是一条高为 P、宽为 ΔV 的细条。把所有细条加起来，就是曲线下方的面积 W = ∫P dV。恒温（等温）膨胀时 P = nRT/V，面积是 W = nRT·ln(V₂/V₁)。本页取 nR = 1 J/K、V₁ = 1，数字更好读。先只用几条：每条的高度取左边缘处的曲线高度，所以总和偏大。再把细条加多、变窄，看总和怎样逼近公式值。 {#s0e .explain}

::: html step0-2
s0cv: 等温膨胀曲线及其下方的阴影面积
lblT: 温度 T（K）
lblV2: 终点体积 V₂
lblN0: 细条的条数
:::

## 一次膨胀做的功用完了，怎样才能重复工作？ {#step1 h2=s1t pre=1}

::: strings
nav1: 1 为何要压回去
:::

::: html step1-1
s1step: "第 1 步 · "
s1k: 为什么要压回去
:::

<b>这一步回答：热机为什么必须是循环，并且要在较低温度下压缩？</b>气体必须回到起点才能再工作。若沿原路压回，压缩要还回等量的功，净功为 0。若在较低温度 T<sub>c</sub> 下压缩，同样的体积变化需要的压力更小，所耗的功更少：净功 = nR(T<sub>h</sub> − T<sub>c</sub>)·ln(V₂/V₁)，就是两条等温线围出的绿色面积。拖动 T<sub>c</sub>，面积随之变化。（两端的竖直连线只是示意，真实过程见下一步。） {#s1e .explain}

::: html step1-2
s1cv: 热等温线与冷等温线之间的绿色面积代表净功
lblTc: 冷源温度 T<sub>c</sub>（K）
:::

## 怎样用等温和绝热两种过程围成一个闭环？ {#step2 h2=s2t pre=1}

::: strings
nav2: 2 四步一圈
:::

::: html step2-1
s2step: "第 2 步 · "
s2k: 完整的卡诺循环
:::

<b>这一步回答：卡诺循环的四步是什么？</b>把表里的四行画成一个闭环：走红线时气体与热源接触，走青线时与冷源接触；走橙线和紫线时气体与外界隔热，温度只因做功而变。环内的绿色面积就是净功。绝热过程满足 PV<sup>γ</sup> = 常数，γ = 5/3（单原子理想气体）。点“播放”让点沿回路运动，读数显示当前步骤与全程的 Q<sub>h</sub>、Q<sub>c</sub>、W。 {#s2e .explain}

::: html step2-2
s2cv: P–V 图上的四段卡诺循环：红等温膨胀、橙绝热膨胀、青等温压缩、紫绝热压缩
lblTh: 热源温度 T<sub>h</sub>（K）
lblR: 体积比 V₂/V₁
play: 播放
restart: 回到起点
:::

::: strings
pause: 暂停
:::

## 从热源拿到的热，去了哪里？ {#step3 h2=s3t pre=1}

::: strings
nav3: 3 能量账本
:::

::: html step3-1
s3step: "第 3 步 · "
s3k: 能量账本
:::

<b>这一步回答：吸来的热 Q<sub>h</sub> 如何分成功和废热？</b>一圈回来内能不变，所以 Q<sub>h</sub> = W + Q<sub>c</sub>。红条是吸热，绿条是输出的功，青条是排给冷源的热，二者合起来正好等于红条。理想气体的内能只取决于温度，等温过程中内能不变，吸的热全部变成功，所以 Q<sub>h</sub> 就是第 0 步的面积公式。记体积比 V₂/V₁ 为 r。因为 Q<sub>h</sub> = T<sub>h</sub>·ln r，Q<sub>c</sub> = T<sub>c</sub>·ln r，两者之比只取决于温度之比。先拖体积比：冲程越大，三根条一起变长，效率却不动。再拖动 T<sub>h</sub> 与 T<sub>c</sub>。 {#s3e .explain}

::: html step3-2
lblR3: 体积比 V₂/V₁
s3cv: 吸热、输出功与排热三条能量条
:::

## 热机的效率最高能到多少？ {#step4 h2=s4t pre=1}

::: strings
nav4: 4 效率上限
:::

::: html step4-1
s4step: "第 4 步 · "
s4k: 效率上限
:::

<b>这一步回答：效率能不能做到 100%？</b>η = W/Q<sub>h</sub> = 1 − T<sub>c</sub>/T<sub>h</sub>（温度用开尔文）。冷源越冷、热源越热，效率越高；要到 100%，T<sub>c</sub> 必须是绝对零度。第二定律还说：工作在同样两个温度之间的任何热机，效率都不会超过卡诺循环。点三个预设：蒸汽轮机量级、汽车发动机量级、海洋温差发电（温差很小，上限很低）。其中汽车发动机的 900 K 只是粗略取值：气缸里燃气的温度会短暂超过 2000 K。实际机器还有摩擦、散热，达不到这个上限。汽车发动机离这个上限差多少、为什么，见[[how-an-engine-moves-a-car#ch2|《发动机和电动机的工作原理》第 2 章]]。 {#s4e .explain}

::: html step4-2
s4cv: 卡诺效率随冷、热源温度之比下降的直线，标出所选工作点
preSteam: 蒸汽轮机量级 800→300 K
preCar: 汽车发动机量级 900→300 K
preOcean: 海洋温差 300→277 K
:::

::: strings
lblArea: 功 W
s0ro: T = {T} K，V₁ = 1 → V₂ = {V2}：公式 W = T·ln(V₂/V₁) = {w} J。用 {N} 条细条相加得 {n} J，多算了 {d} J。
lblHotCurve: 热等温线 {T} K
lblColdCurve: 冷等温线 {T} K
lblNet: 净功
s1ro: T<sub>h</sub> = 500 K，T<sub>c</sub> = {Tc} K，V₂/V₁ = 3：膨胀做功 {wo} J，压缩耗功 {wi} J，净功 {net} J（占膨胀功的 {frac}%）。T<sub>c</sub> 等于 T<sub>h</sub> 时净功为 0。
procIso1: ① 等温膨胀（吸热）
procAd1: ② 绝热膨胀（降温）
procIso2: ③ 等温压缩（放热）
procAd2: ④ 绝热压缩（升温）
s2ro: {proc}：T = {T} K，V = {V}，P = {P}（P、V 用相对单位）。全程：Q<sub>h</sub> = {qh} J，Q<sub>c</sub> = {qc} J，净功 W = {w} J。
lblQh: 吸热 {v} J
lblW: 功 W = {v} J
lblQc: 排热 {v} J
lblEff: 效率 = 功 ÷ 吸热 = {e}%
s3ro: V₂/V₁ = {r}，T<sub>h</sub> = {Th} K，T<sub>c</sub> = {Tc} K：Q<sub>h</sub> = {qh} J，W = {w} J，Q<sub>c</sub> = {qc} J；W + Q<sub>c</sub> = {sum} J。效率 W/Q<sub>h</sub> = {eta}%，1 − T<sub>c</sub>/T<sub>h</sub> = {eta2}%。
axRatio: 冷源温度 ÷ 热源温度
axEta: 卡诺效率
s4ro: T<sub>h</sub> = {Th} K，T<sub>c</sub> = {Tc} K（比值 {q}）：效率上限 {eta}%。要达到 100%，需要 T<sub>c</sub> = 0 K。
lblReverse: 倒转：制冷
axS: 熵 S
s6ro: "T<sub>h</sub> = {Th} K，T<sub>c</sub> = {Tc} K，V₂/V₁ = 2.5：宽度 ΔS = ln 2.5 = {ds} J/K。整块 Q<sub>h</sub> = {qh} J，绿色 W = {w} J，青色 Q<sub>c</sub> = {qc} J；W/Q<sub>h</sub> = {eta}%。"
barHot: "热源：{v} J/K"
barCold: "冷源：{v} J/K"
barTotal: "总计：{v} J/K"
s7ro: "声称效率 {e}%（卡诺上限 {eta}%）。吸热 1000 J，要做功 W = {w} J、排热 Q<sub>c</sub> = {qc} J。总熵变化 {tot} J/K：{verdict}"
vOver: 不可能，总熵会减少。
vAt: 正好是可逆极限，也就是卡诺热机。
vUnder: 可以存在，但浪费了一些功。
s5ro: 热侧 {Th} K，冷侧 {Tc} K：COP = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>) = {cop}；搬走 1000 J 的热要做功 {w} J，向热侧放出 {qh} J。
:::

## 卡诺效率怎么算？ {#step6 h2=s6t pre=1}

::: strings
nav6: 计算例题
:::

计算例题 {#s6k .step-kicker i18n=text}

例 1：工作在 500 K 和 300 K 之间的气体热机 {#s6h1 .sub tag=h3 i18n=text}

用第 2 步的初始设置：T<sub>h</sub> = 500 K，T<sub>c</sub> = 300 K，V<sub>2</sub>/V<sub>1</sub> = 2.5，nR = 1 J/K。 {#s6a .explain}

::: html step6-1
ex1: 吸热：Q<sub>h</sub> = nRT<sub>h</sub> ln(V<sub>2</sub>/V<sub>1</sub>) = 500 × ln 2.5 ≈ 458 J
ex2: 放热：Q<sub>c</sub> = nRT<sub>c</sub> ln(V<sub>3</sub>/V<sub>4</sub>) = 300 × ln 2.5 ≈ 275 J
ex3: 净功：W = Q<sub>h</sub> − Q<sub>c</sub> ≈ 183 J
ex4: 效率：η = W/Q<sub>h</sub> = 183/458 ≈ 40%，与 1 − 300/500 相同
:::

第二行用到了 V<sub>3</sub>/V<sub>4</sub> = V<sub>2</sub>/V<sub>1</sub>。原因是绝热过程中 TV<sup>γ−1</sup> 不变，两段绝热过程把体积放大或缩小的倍数相同，都是 (T<sub>h</sub>/T<sub>c</sub>)<sup>1/(γ−1)</sup>。于是两个对数相等、可以约掉，只剩 Q<sub>c</sub>/Q<sub>h</sub> = T<sub>c</sub>/T<sub>h</sub>。所以效率公式里既没有气体的种类，也没有热机的大小。换成 1 mol 气体，nR = 8.314 J/K，上面的能量都乘以 8.314（Q<sub>h</sub> ≈ 3809 J，W ≈ 1524 J），效率仍是 40%。 {#s6b .explain}

例 2：蒸汽 600 ℃、冷却水 30 ℃ 的电厂 {#s6h2 .sub tag=h3 i18n=text}

先换成开尔文：T<sub>h</sub> = 873 K，T<sub>c</sub> = 303 K。η = 1 − 303/873 ≈ 0.65，上限约 65%。每吸收 1000 J 的热，最多约 653 J 能变成功，至少 347 J 要排给冷却水。实际蒸汽电厂的效率大约是 35–45%：传热要靠温差，蒸汽也不是全程都在最高温度下吸热，另外还有摩擦和泄漏。 {#s6c .explain}

用熵得到同样的结果 {#s6h3 .sub tag=h3 i18n=text}

热量 Q 在温度 T 下可逆地流入或流出时，熵改变 Q/T：吸热时增加，放热时减少，绝热时不变。可逆循环不改变总[[which-way-reactions-go#ch1|熵]]：热源失去的 Q<sub>h</sub>/T<sub>h</sub>，正好等于冷源得到的 Q<sub>c</sub>/T<sub>c</sub>。例 1 中两者都约为 0.916 J/K。画在温度–熵（T–S）图上，卡诺循环就是一个矩形：等温过程是上下两条水平边，绝热过程是左右两条竖直边。下图的纵轴从绝对零度画起：上边以下的整块面积是 Q<sub>h</sub>，两个温度之间的绿色部分是 W，再往下的青色部分是 Q<sub>c</sub>。绿色占总高度的比例是 (T<sub>h</sub> − T<sub>c</sub>)/T<sub>h</sub>，正好就是效率。 {#s6d .explain}

::: html step6-2
s6cv: 从绝对零度画起的卡诺循环温度–熵图：上方绿色矩形是功 W，下方青色矩形是排出的热
:::

有人声称热机效率很高，怎么判断可不可能？ {#s6h4 .sub tag=h3 i18n=text}

还是算熵。只要热机工作在两个温度之间，不管用什么气体、走什么循环，都可以这样算。转完一圈，热机回到原来的状态，自身的熵没有变；热源的熵减少 Q<sub>h</sub>/T<sub>h</sub>，冷源的熵增加 Q<sub>c</sub>/T<sub>c</sub>，而热力学第二定律要求总熵不能减少。这里设热机每圈吸热 1000 J。把「声称的效率」往上拖，看总熵的变化：大于零，这台热机可以存在，但浪费了一些功；等于零，正是卡诺热机；小于零，谁也造不出来。 {#s6e .explain}

::: html step6-3
s7cv: 三根条：热源减少的熵、冷源增加的熵，以及两者之和
lblClaim: 声称的效率（%）
setCarnot: 设为卡诺效率
:::

## 把循环倒过来，花功就能把热从冷处搬到热处吗？ {#step5 h2=s5t pre=1}

::: strings
nav5: 5 倒着转
:::

::: html step5-1
s5step: "第 5 步 · "
s5k: 终章 · 倒着转的卡诺
:::

<b>这一步回答：倒转的热机是什么？</b>箭头反向，循环就成了制冷机：外界做功 W，从冷处吸热 Q<sub>c</sub>，向热处放热 Q<sub>h</sub> = Q<sub>c</sub> + W。衡量好坏的是性能系数 COP = Q<sub>c</sub>/W = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>)。它可以远大于 1，因为热是被搬过去的，不是用功变出来的。冷热温差越小，搬同样多的热越省功。读数以搬走 1000 J 的热为例。冰箱、空调、热泵都是这个原理，实际机器达不到理想值。 {#s5e .explain}

::: html step5-2
s5cv: 倒转的卡诺循环，箭头方向相反，代表制冷
lblThRoom: 外界（热侧）温度 T<sub>h</sub>（K）
lblTcFridge: 箱内（冷侧）温度 T<sub>c</sub>（K）
recapTitle: 回顾
recap1: 功是 P–V 曲线下的面积；一圈的净功是回路围出的面积。
recap2: 卡诺循环：等温膨胀、绝热膨胀、等温压缩、绝热压缩；Q<sub>h</sub> = W + Q<sub>c</sub>。
recap3: 效率上限 η = 1 − T<sub>c</sub>/T<sub>h</sub>，倒转后的制冷机性能系数 COP = T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>)。
modelTitle: 模型范围与局限
modelText: 模型：nR = 1 J/K 的单原子理想气体（γ = 5/3），可逆、无摩擦、无限慢；步骤 1 中两端的竖直连线只是示意。真实热机不可逆，效率低于卡诺上限；预设只取温度量级，不代表具体机器的参数。
link0: → 热力学：热机效率与第一定律
link1: → 化学反应往哪个方向走：熵与第二定律
link2: → 气体压强的微观图景：温度与平均动能
:::

## 关于卡诺循环的常见问题 {#step7 h2=s7t pre=1}

::: strings
nav7: 问答
:::

常见问题与常见错误 {#s7k .step-kicker i18n=text}

为什么没有热机能超过卡诺效率？ {#q1 .sub tag=h3 i18n=text}

假设有一台超过了。让它带动一台在同样两个温度之间倒转的卡诺机，两台合起来就会在外界不做功的情况下，把热从冷处搬到热处，而热力学第二定律不允许这样。所以这台更好的热机不存在。 {#a1 .explain}

实际的发动机为什么不用卡诺循环？ {#q2 .sub tag=h3 i18n=text}

等温过程要在几乎没有温差的情况下传热，会慢得几乎停住，发动机也就几乎没有功率。汽油机、柴油机、燃气轮机和蒸汽电厂用的是别的循环（奥托、狄塞尔、布雷顿、朗肯），牺牲一部分效率来换功率。卡诺循环的用处是当标尺。 {#a2 .explain}

公式里能直接代入摄氏温度吗？ {#q3 .sub tag=h3 i18n=text}

不能。例 2 若用摄氏度，会得到 1 − 30/600 = 95%，这是错的，正确的上限约 65%。要先给每个温度加上 273.15。 {#a3 .explain}

没有摩擦的热机，效率就是 100% 吗？ {#q4 .sub tag=h3 i18n=text}

不是。卡诺循环本来就没有摩擦、没有泄漏，仍然要排出 Q<sub>c</sub>。气体要回到起点，就必须把一部分热交给冷源。 {#a4 .explain}

「绝热」就是温度不变吗？ {#q5 .sub tag=h3 i18n=text}

不是，温度不变叫「等温」。绝热膨胀时没有热量进来，气体只能用自己的内能做功，所以温度下降。[[thermodynamics#step2|热力学一课]]从同一起点画出了这两条曲线。 {#a5 .explain}

提高 T<sub>h</sub> 和降低 T<sub>c</sub>，哪个更有效？ {#q6 .sub tag=h3}

改变同样的度数，降低 T<sub>c</sub> 更有效。从 500 K 和 300 K（40%）出发，热源升高 10 K 得到 41.2%，冷源降低 10 K 得到 42.0%，在第 4 步可以验证。实际中冷源的温度由空气、河水或海水决定，所以工程师主要设法提高 T<sub>h</sub>。喷气发动机就是例子：涡轮叶片在比自身熔点还高的燃气里工作，见[[why-planes-fly#ch8|《飞机为什么能飞》第 8 章]]。 {#a6 .explain}

卡诺循环倒过来有什么用？ {#q7 .sub tag=h3 i18n=text}

它给出冰箱和热泵的上限。制冷时，性能系数 COP 最高是 T<sub>c</sub>/(T<sub>h</sub> − T<sub>c</sub>)，见第 5 步；制热时最高是 T<sub>h</sub>/(T<sub>h</sub> − T<sub>c</sub>)，总是正好多 1，因为输入的功最后也变成了热侧的热。[[how-a-heat-pump-moves-heat#ch3|真实的热泵离上限有多远]]，另有一篇长文细算。 {#a7 .explain}

本页完成。 {#done .readout .success i18n=text}
