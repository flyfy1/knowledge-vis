---
lang: zh
---

<!-- 核聚变为什么总是“还要三十年” · 中文文案。
   {名字} 占位符由 models.js 填入：静态段落的数字来自 FusionModels.prose()，实时句子的数字来自 FusionModels.V。
   前沿事实的日期与数值集中在 models.js 的 FRONTIER 数据块里，这里只写句子。 -->

::: strings
doc.title: 核聚变为什么总是“还要三十年” · 可视化长文
doc.desc: 从原子质量、库仑势垒、隧穿和劳森判据，一路走到托卡马克、惯性约束、氚与中子，再到截至 2026 年的实验记录和 1976 年的经费规划：聚变为什么这么难，又为什么总是“还要三十年”。
nav.back: ← 返回首页
nav.lang: 切换语言
:::

::: prose hero
长文 · 现代物理 · 从原理到前沿 {#hero.kicker .kicker tag=div i18n=text}
:::

# 核聚变为什么总是“还要三十年” {#hero.title}

::: prose hero-2
从一个质量差出发，一步步走到今天的实验纪录和当年的经费账本 {#hero.sub .sub}

太阳靠核聚变发光了几十亿年，人类在 {ivy} 年就引爆了第一颗聚变装置，可到今天还没有一座聚变电站往电网送过一度电。“聚变电站还要三十年”这句话说了半个多世纪，成了一个老笑话。这篇长文把它拆成十步：能量从哪来、为什么难点着、怎么关住、要做多大、点着之后还差什么、现在走到了哪，最后回到那个“三十年”。每一步都配一个可以动手调的模型，用的是这个领域真正在用的公式。 {#hero.lead .lead}

**怎么读：**页面上的数分三种。模型算出来的，在图下说明用了什么假设；实验测到的，写明谁、在哪年；机构或公司的计划和说法，标成<span class="tag m">声明</span>并注明是谁说的。前沿数据截至 {asOf}，来源列在文末。 {#hero.note .note}
:::

::: strings
toc.label: 目录
:::

## 目录 {#toc.title}

::: strings
ch1.title: 质量去哪了
ch2.title: 隔着一堵墙
ch3.title: 穿墙而过
ch4.title: 收支要平衡
ch5.title: 用磁场把它关住
ch6.title: 装置要做多大
ch7.title: 另一条路：压缩到极致
ch8.title: Q 有好几个
ch9.title: 点着之后：三道工程坎
ch10.title: 前沿在哪
ch11.title: 为什么总是“还要三十年”
:::

::: prose ch1
两个轻原子核合成一个更紧的核，总质量会少一点点；少掉的质量按 E = mc² 变成能量。 {#ch1.law .law}

原子核由质子和中子组成，可一个核的质量比把它的零件分开称要轻。差出来的这部分叫**质量亏损**，乘上 c² 就是**结合能**：把这个核拆散需要花的能量（质能关系见<a href="../relativity/">狭义相对论</a>）。把结合能除以核子数，得到“每个核子平均被绑得多紧”。下面的图直接用 2020 年原子质量评估（AME2020）的质量算出这个数，没有任何拟合。 {#ch1.p1}

曲线在铁、镍附近最高：镍-62 是 {bNi} MeV，铁-56 只差一点，{bFe} MeV。比它轻的核合并、比它重的核分裂，都是往更紧的方向走，都会放出能量。氘只有 {bD} MeV，氦-4 有 {bHe4} MeV——从氢的同位素跳到氦这一步特别高，这就是聚变的能量来源。恒星的燃料为什么烧到铁就到头，见<a href="../../../earth/astronomy/how-stars-live-and-die/#ch7">恒星的一生</a>第 7 章。 {#ch1.p2}
:::

::: strings
dg1.aria: D–T 反应示意图：氘核和氚核合成氦-4，并放出一个中子
dg1.d: 氘
dg1.t: 氚
dg1.he: 氦-4
dg1.heE: {ea} MeV
dg1.n: 中子
dg1.nE: {en} MeV
dg1.p: 质子
dg1.cap: D–T 反应：一个氘核（1 个质子、1 个中子）和一个氚核（1 个质子、2 个中子）合成氦-4，多出的那个中子飞走。能量按动量守恒分配，轻的中子拿走大头。示意图，粒子大小不按比例。
:::

::: prose ch1-2
### 每个核子的结合能，和一次反应放出多少 {#ch1.model.title}

选一个反应，图上会标出反应前后的核。Q 值是反应前后的质量差乘 c²；“每千克燃料”按参加反应的燃料质量算，再换算成标准煤（1 千克标准煤 = {coalMJ} 兆焦）。 {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: 每核子结合能随质量数变化的散点图，标出所选反应的反应物和产物
ch1.seg: 反应
ch1.rx.dt: D–T
ch1.rx.ddn: D–D（出中子）
ch1.rx.ddp: D–D（出质子）
ch1.rx.dhe3: D–³He
ch1.rx.pb11: p–¹¹B
ch1.rx.u235: 铀-235 裂变
ch1.read.q: 每次反应放出（Q 值）
ch1.read.kg: 每千克燃料放出
ch1.read.coal: 相当于标准煤
ch1.read.neu: 其中由中子带走
:::

::: prose ch1-3
所以聚变的燃料账非常好看：同样一千克，D–T 放出的能量是铀-235 裂变的 {dtU} 倍，是标准煤的 {coalx} 倍。一座聚变功率 1 GW 的装置每秒发生 {rx1GW} 次 D–T 反应，一天只烧掉约 {tDay} 克氚，一年约 {tYear} 千克。 {#ch1.p3}

可这些数字只说明“值得做”，不说明“做得到”。原子核都带正电，彼此排斥。下一章算一算这堵墙有多高。 {#ch1.p4}

模型说明：只用原子质量计算；裂变一行只取一种碎片组合，实际产物分布很广。 {#ch1.limit .take}
:::

::: strings
ch1.cv.x: 质量数 A
ch1.cv.y: 每核子结合能 (MeV)
ch1.cv.before: 反应前
ch1.cv.after: 反应后
ch1.say.dt: D–T：一次反应放出 <em>{q} MeV</em>，其中 {neu}% 由一个约 {en} MeV 的中子带走。1 千克氘氚燃料放出的能量，相当于烧掉约 {coal} 吨标准煤。
ch1.say.ddn: D–D 有两条出路，概率差不多各占一半；这一条生成氦-3 和一个中子，放出 <em>{q} MeV</em>，{neu}% 由中子带走。每千克燃料相当于约 {coal} 吨标准煤，比 D–T 少，但燃料氘在海水里就有。
ch1.say.ddp: D–D 的另一条出路生成氚和质子，放出 <em>{q} MeV</em>，这一步不出中子；不过生成的氚多半会接着和氘反应，又放出一个快中子。每千克燃料相当于约 {coal} 吨标准煤。
ch1.say.dhe3: D–³He 放出 <em>{q} MeV</em>，比 D–T 还多，产物全带电。难处在后面两章：它的势垒高得多，要热得多才烧得动；氦-3 在地球上也几乎没有。每千克燃料相当于约 {coal} 吨标准煤。
ch1.say.pb11: p–¹¹B 放出 <em>{q} MeV</em>，变成三个氦核，主反应不出中子，燃料也便宜。代价是硼有 5 个质子，势垒是 D–T 的 {barx} 倍，下一章会看到这意味着什么。每千克燃料相当于约 {coal} 吨标准煤。
ch1.say.u235: 作为对照：铀-235 吸收一个中子裂成钡和氪，这一种分法放出 <em>{q} MeV</em>（碎片随后的衰变还会再放一些，合计约 {total} MeV）。每次放得多，但铀核重，按每千克算约合 {coal} 吨标准煤；同样一千克，D–T 是它的 {ratio} 倍。
:::

::: prose ch2
两个原子核要靠到几飞米之内，强力才接得上手；在那之前，同性电荷相斥，挡在中间的是一堵约 {barKeV} keV 高的墙。 {#ch2.law .law}

两个核之间的电势能是 V = 1.44·Z₁Z₂ / r（单位 MeV，r 以飞米计，见<a href="../../electromagnetism/electric-fields/">电场</a>）。核的半径大约是 1.2·A^⅓ 飞米，两个核刚好碰上时，r 是两者半径之和。对氘和氚，r ≈ {rDT} 飞米，墙高约 **{barKeV} keV**。 {#ch2.p1}

让原子核撞过去的办法是加热。温度量的是粒子的平均动能：1 keV 对应约 {kelvinPerKeV} 开尔文。粒子的能量并不一样，满足麦克斯韦–玻尔兹曼分布（见<a href="../../thermal/kinetic-theory/#step3">气体压强的微观图景</a>），能量越高的粒子越少，按指数往下掉。问题是：要多热，分布的尾巴里才有足够多的粒子能翻过这堵墙？ {#ch2.p2}
:::

::: strings
dg2.aria: 两个原子核之间的势能随距离变化的示意图：远处是库仑斥力形成的势垒，近处是强力的势阱
dg2.y: 势能
dg2.x: 两核间距 →
dg2.top: 势垒顶，约 {barKeV} keV
dg2.e: 粒子的能量
dg2.turn: 到这里被推回去
dg2.well: 靠得够近，强力接手
dg2.cap: 两个核之间的势能。远处是库仑斥力，越近越高；到核的尺度以内，强力把它们拉到一起。热运动的能量比势垒顶低得多，按经典力学，粒子走到半路就被推回去。示意图，不按比例。
:::

::: prose ch2-2
### 麦克斯韦分布的尾巴，对上库仑势垒 {#ch2.model.title}

纵轴是“能量高于横轴这个值的粒子占多少”，对数刻度，每一格差好几个数量级。竖线是所选反应的势垒高度。拖动温度，看尾巴怎么抬起来。 {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: 高于某能量的粒子比例随能量下降的曲线，以及库仑势垒的位置
ch2.seg: 反应
rx.dt: D–T
rx.dd: D–D
rx.pb11: p–¹¹B
ch2.ctl.T: 温度 kT
ch2.read.bar: 势垒高度
ch2.read.kT: 这个温度相当于
ch2.read.frac: 高于势垒的比例
ch2.read.need: 平均能量够到势垒要
:::

::: prose ch2-3
可太阳中心只有约 {sunKeV} keV（{sunK} K）。按上图，那里几乎没有质子能翻过势垒，太阳却亮着。经典物理在这里给错了答案。 {#ch2.p3}

缺的那一块是量子力学：粒子不必翻过墙，可以穿过去。 {#ch2.p4}

模型说明：势垒按两核“刚接触”时的库仑能估算，核半径 1.2·A^⅓ fm 是经验值；分布是三维的麦克斯韦能量分布，高于某能量的比例有闭式解。 {#ch2.limit .take}
:::

::: strings
ch2.cv.x: 能量 (keV)
ch2.cv.y: 能量高于它的比例
ch2.cv.bar: 势垒
ch2.cv.kT: kT
ch2.say.none: 在 {T} keV（约 {K} K）下，能量高于势垒的粒子只占 {frac}。一立方米里有 {n20} 个粒子，平均连一个都轮不到。照这个算法，聚变根本不会发生。
ch2.say.rare: 在 {T} keV（约 {K} K）下，高于势垒的比例是 {frac}：一立方米 {n20} 个粒子里，平均约有 {count} 个。这点数量撑不起有用的反应率。
ch2.say.many: 在 {T} keV（约 {K} K）下，已有 {frac} 的粒子高于势垒。可这个温度是太阳中心的 {sunx} 倍，要在地面上维持这样的气体极其困难。
:::

::: prose ch3
聚变靠量子隧穿：能量越低，穿过去的几率按 exp(−√(E_G/E)) 越快趋于零；它和麦克斯韦尾巴相乘，在 E₀ 处形成一个窄峰。 {#ch3.law .law}

伽莫夫在 {gamowYear} 年算出，能量为 E 的两个核穿过库仑墙的几率约为 exp(−√(E_G/E))，其中 E_G 叫伽莫夫能量，只取决于两核的电荷和约化质量；对 D–T，E_G ≈ {EGdt} keV。（隧穿本身见<a href="../quantum-tunneling/#step1">量子隧穿</a>。） {#ch3.p1}

能量越高，粒子越少（麦克斯韦尾巴），但每个粒子越容易穿墙（隧穿几率）。两者相乘，在中间形成一个峰，叫**伽莫夫峰**：真正发生反应的，几乎全是能量在 E₀ = (E_G·T²/4)^⅓ 附近的那一小撮粒子，而不是平均能量的粒子。这种对温度的敏感怎样反而让恒星稳定，见<a href="../../../earth/astronomy/how-stars-live-and-die/#ch2">恒星的一生</a>第 2 章。 {#ch3.p2}
:::

::: strings
dg3.aria: 隧穿示意图：两个不同能量的粒子穿过库仑势垒，能量低的要穿过更厚的一段
dg3.hi: 能量高：墙薄，容易穿
dg3.lo: 能量低：墙厚，很难穿
dg3.bar: 势垒
dg3.cap: 隧穿：粒子不必到达势垒顶，可以从侧面穿过去（虚线段）。能量越低，要穿过的那段墙越厚，穿过去的几率按指数下降。示意图，不按比例。
:::

::: prose ch3-2
### 伽莫夫峰：哪些粒子在反应 {#ch3.model.title}

上图三条曲线各自缩放到最高为 1：麦克斯韦因子 e^(−E/kT)、隧穿因子 e^(−√(E_G/E))，以及两者的乘积。下图是 Bosch–Hale 反应率参数化：⟨σv⟩ 可以理解为“每一对粒子每秒扫过、并在其中反应的体积”，乘以两种粒子的密度就是反应率。 {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: 麦克斯韦因子、隧穿因子与两者乘积（伽莫夫峰）随能量的变化
ch3.leg.mb: 麦克斯韦因子
ch3.leg.tun: 隧穿因子
ch3.leg.prod: 乘积（伽莫夫峰）
ch3.model.aria2: 三种反应的反应率随温度变化的对数图
rx.dhe3: D–³He
ch3.seg: 反应
ch3.ctl.T: 温度 kT
ch3.read.e0: 伽莫夫峰位置 E₀
ch3.read.e0T: E₀ 是 kT 的
ch3.read.sv: 反应率 ⟨σv⟩
ch3.read.ratio: 此温度 D–T 比 D–D 快
:::

::: prose ch3-3
这就是大家都选 D–T 的原因：在 {T10} keV，D–T 的反应率是 D–D 的 {r10dd} 倍、D–³He 的 {r10he} 倍。代价是它放出 {en} MeV 的中子，还要用到地球上几乎没有的氚，第 9 章会回来算这两笔账。 {#ch3.p3}

有了 ⟨σv⟩，就能算一团等离子体每秒放出多少聚变能。下一步是问：放出来的够不够抵消漏掉的？ {#ch3.p4}

模型说明：伽莫夫因子是简化写法；⟨σv⟩ 用 Bosch 与 Hale（1992）的参数化，适用 0.2–100 keV。本页的测试用他们给的截面直接对麦克斯韦分布积分核对过，差别不到 1%。 {#ch3.limit .take}
:::

::: strings
ch3.cv.x: 能量 (keV)
ch3.cv.y: 相对大小（各自缩放）
ch3.cv2.x: 温度 (keV)
ch3.cv2.y: ⟨σv⟩ (cm³/s)
ch3.say.rise: {T} keV 时，{rx} 的反应几乎都来自 {E0} keV 附近的粒子，那是平均热能 kT 的 {e0T} 倍。⟨σv⟩ = {sv} cm³/s，还在随温度上升；在这个温度，D–T 比 D–D 快 {ratio} 倍。
ch3.say.fall: {T} keV 时，{rx} 的 ⟨σv⟩ = {sv} cm³/s，已经过了它在约 {Tpk} keV 处的最高点，再加热反应反而变慢。实际装置远用不到这么热：下一章会看到，D–T 的点火门槛最低处在 {ignT} keV 附近。
:::

::: prose ch4
聚变要自己养活自己，产热得跟得上漏热。把这笔账算平，就得到三重积 n·T·τ_E 的门槛。 {#ch4.law .law}

把等离子体看成一壶水。进账：聚变功率里由带电的 α 粒子留在等离子体里的那 {alphaPct}%（另外 {nPct}% 由不带电的中子直接带走），加上外部加热。出账：热量靠传导和湍流漏走，用**能量约束时间 τ_E** 描述——储能 3nT 除以 τ_E 就是每秒漏掉的热；再加上电子在离子旁边拐弯时发出的**轫致辐射**。 {#ch4.p1}

写成式子：n²⟨σv⟩/4·(E_fus/Q + E_α) = 3nT/τ_E + C_B·n²√T。整理一下，密度和约束时间只以乘积出现：n·T·τ_E = 3T² / [⟨σv⟩/4·(E_fus/Q + E_α) − C_B√T]。这里 Q 是**科学增益** Q_sci = 聚变功率 ÷ 加热功率。Q = 1 叫“得失相当”；Q → ∞ 叫**点火**：α 加热独自撑得住，外部加热可以关掉。 {#ch4.p2}
:::

::: strings
dg4.aria: 等离子体能量收支示意图：外部加热和 α 加热进入，热传导和轫致辐射流出，中子直接飞走
dg4.heat: 外部加热
dg4.plasma: 等离子体
dg4.alpha: α 加热 {alphaPct}%
dg4.n: 中子 {nPct}%
dg4.cond: 热传导 3nT/τ_E
dg4.brem: 轫致辐射
dg4.cap: 等离子体的能量收支。进账是外部加热，和留在里面的 α 粒子（聚变功率的 {alphaPct}%）；出账是热传导和轫致辐射。中子不带电，带着另外 {nPct}% 直接飞出去，不参与这笔账。示意图。
:::

::: prose ch4-2
### 劳森图：三重积要多大 {#ch4.model.title}

横轴温度，纵轴三重积 n·T·τ_E，都是对数刻度。三条曲线分别是 Q = 1、Q = 10 和点火所需的三重积。用两个滑杆把一团 D–T 等离子体放到图上任意一点，读出它的 Q。 {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: 劳森图：Q 等于 1、10 和点火所需三重积随温度的曲线，以及所选的一点
ch4.ctl.T: 温度
ch4.ctl.ntt: 三重积（对数）
ch4.read.q: 这一点的 Q
ch4.read.need: 这个温度点火需要
ch4.read.min: 点火门槛最低处
ch4.read.self: α 加热补上的漏损
:::

::: prose ch4-3
点火门槛最低处在 {ignT} keV 附近（约 {ignK} K），约 {ignTriple} keV·s/m³；Q = 1 的门槛最低约 {q1Triple}。所以磁约束装置都瞄准这个最低点附近，而不是越热越好：更热时，⟨σv⟩ 涨得没有 T² 快。 {#ch4.p3}

三重积这一个数把两条路线分开了：磁约束用低密度（约 {n20} 个每立方米）、长时间（秒级）；惯性约束用极高的密度、极短的时间。两者的乘积要到同一个量级。第 5、6 章讲前者，第 7 章讲后者。 {#ch4.p4}

模型说明：零维模型，假设剖面是平的、离子和电子同温、只有氢同位素（Z_eff = 1），没有氦灰稀释。门槛的形状和最低点位置是这个模型的结论，具体数值会随这些假设变化。 {#ch4.limit .take}
:::

::: strings
ch4.cv.x: 温度 (keV)
ch4.cv.y: n·T·τ_E (keV·s/m³)
ch4.cv.q1: Q = 1
ch4.cv.q10: Q = 10
ch4.cv.ign: 点火
ch4.say.cold: {T} keV 太冷了：在这个温度，α 加热连轫致辐射都抵不过（两者在 {Tbr} keV 处持平），约束再好也点不着。这一点 Q = {Q}。
ch4.say.low: 这一点 Q = <em>{Q}</em>，聚变放出的功率比外部加热还少，α 粒子只补上了 {self}% 的漏损。在这个温度要点火，三重积得到 {need}，是现在的 {x} 倍。
ch4.say.mid: 这一点 Q = <em>{Q}</em>：聚变功率已经超过加热功率，α 粒子补上了 {self}% 的漏损。要点火，三重积还得是现在的 {x} 倍。
ch4.say.ign: 这一点已经<em>点火</em>：α 加热比漏损还多（{self}%），外部加热可以关掉，等离子体会继续升温，直到别的损耗把它拦住。
:::

::: prose ch5
带电粒子绕着磁力线转圈，所以磁场能挡住横向运动；可弯曲的磁场会让粒子慢慢漂移出去，要把磁力线拧起来，才能抵消这个漂移。 {#ch5.law .law}

洛伦兹力让带电粒子绕磁力线回旋（见<a href="../../electromagnetism/magnetic-force/#step1">磁场与洛伦兹力</a>）。回旋半径叫拉莫尔半径，ρ = m·v⊥ / (|q|·B)：在 {B0} T 的磁场里，{ED} keV 的氘核最多约 {rhoD} 毫米，电子更小，{ea} MeV 的 α 粒子约 {rhoA} 厘米。沿着磁力线，粒子却可以自由地跑。把磁力线首尾相接弯成一个环，就没有出口了。 {#ch5.p1}

麻烦在于，弯成环的磁场内侧强、外侧弱（B ∝ 1/R），而且磁力线是弯的。粒子回旋时在强场一侧转得紧、弱场一侧转得松，再加上沿着弯曲磁力线跑产生的离心力，合起来是一个上下方向的**漂移**：v_d = (m / (qBR))·(v∥² + v⊥²/2)。离子往一边漂，电子往另一边。注意 m·v² 就是两倍动能，所以同样 {ED} keV 的氘核和电子漂得一样快，只是方向相反。 {#ch5.p2}
:::

::: strings
dg5.aria: 托卡马克几何示意图：环形等离子体、环向和极向两个方向、大半径 R 和小半径 a
dg5.coil: 环向场线圈
dg5.pol: 极向：绕小截面
dg5.tor: 环向：沿大环
dg5.R: R
dg5.a: a
dg5.axis: 对称轴
dg5.Rl: R 大半径：对称轴到截面中心
dg5.al: a 小半径：截面中心到边缘
dg5.cap: 托卡马克的几何。上：环形的等离子体，和套在它外面的环向场线圈（只画了两个）。磁力线既沿大环走（环向），又绕小截面走（极向），合起来是螺旋线。下：把环竖着切开得到的极向截面，下面的模型画的就是其中一侧的圆。示意图，不按比例。
:::

::: prose ch5-2
### 导向中心轨道：环形磁场里的一个粒子 {#ch5.model.title}

这是托卡马克的极向截面（把环切开看），大圆是第一壁，虚线是粒子出发时所在的磁面。积分的是导向中心方程：沿磁力线运动，加上曲率和梯度漂移，再加磁镜力，磁矩守恒。机器取 ITER 的大小和磁场（大半径 {R0} 米，小半径 {a} 米），粒子从中间半径处出发，全部按真实尺寸计算。打开“扭转”就加上极向磁场：安全因子 q 表示磁力线沿大环绕 q 圈，才绕小截面一圈。 {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: 托卡马克极向截面里一个粒子导向中心的轨迹
ch5.seg: 粒子
ch5.sp.D: 氘核 {ED} keV
ch5.sp.e: 电子 {ED} keV
ch5.sp.alpha: α 粒子 {ea} MeV
ch5.ctl.pitch: 沿磁力线的速度占比 v∥/v
ch5.ctl.q: 安全因子 q
ch5.ctl.twist: 拧起磁力线（加极向磁场）
ch5.btn.replay: 重放
ch5.read.rho: 拉莫尔半径
ch5.read.vd: 漂移速度
ch5.read.out: 撞壁用时 / 偏离磁面
ch5.read.kind: 结果
:::

::: prose ch5-3
磁力线要拧多少？托卡马克让等离子体里流过兆安级的电流，电流自己产生极向磁场。q 太低会触发扭曲模等破坏性的不稳定性，所以 ITER 把边缘的 q₉₅ 设在 {q95} 左右。**仿星器**不靠等离子体电流，而是把外部线圈本身做成扭曲的三维形状来拧磁力线：没有电流带来的不稳定性，代价是线圈极难设计和制造。德国的 W7-X 是目前最大的仿星器。 {#ch5.p3}

磁场挡住的是单个粒子。可等离子体是一大团带电流体，它能有多大压强，取决于磁场能撑多少：用 β = 等离子体压强 ÷ 磁压 衡量。托卡马克能稳定运行的 β 只有几个百分点（特罗容极限）。这一点直接决定了下一章的尺寸。 {#ch5.p4}

模型说明：大环径比近似，q 沿半径取常数，忽略碰撞和电场；轨道按真实尺寸积分，能量守恒作为检验（本页的测试要求相对误差小于百万分之一）。地球的磁场也这样把粒子弹来弹去，见[[what-causes-the-northern-lights#ch4|《极光是怎么形成的》第 4 章]]。 {#ch5.limit .take}
:::

::: strings
ch5.cv.wall: 第一壁
ch5.cv.surf: 出发磁面
ch5.cv.in: 内侧（强场）
ch5.cv.out: 外侧（弱场）
ch5.say.ntup: 没有扭转时，{sp}一直往上漂，{t}后撞到壁上。漂移速度只有 {vd} m/s，可它从不回头。实际更糟：离子往上、电子往下，上下积累的电荷产生电场，整团等离子体会被一起推向外侧。
ch5.say.ntdown: 没有扭转时，{sp}一直往下漂，{t}后撞到壁上。漂移速度只有 {vd} m/s，可它从不回头。实际更糟：电子往下、离子往上，上下积累的电荷产生电场，整团等离子体会被一起推向外侧。
ch5.say.pass: 拧起磁力线后，{sp}沿磁力线绕到截面的一半时往外漂，绕到另一半又漂回来，两半抵消。它一直绕着磁面转，偏离磁面最多 {w}，和 {a} 米的小半径相比很小。
ch5.say.trap: 这个{sp}沿磁力线的速度太小，跑向内侧强场时被磁镜反弹回来，来回走一段香蕉形的轨道，宽 {w}。它仍被关着；香蕉的宽度随 q 增大而变宽，所以高能的 α 粒子香蕉很胖。
ch5.say.lost: 这条轨道太宽，{t}内就碰到了第一壁：这个{sp}带着能量丢了。降低 q（也就是加大等离子体电流）能把轨道收窄。
:::

::: prose ch6
约束时间算不出来，只能从几十台装置的数据里拟合出定标律；它告诉你：想要 Q = 10，要么把机器做大，要么把磁场做强。 {#ch6.law .law}

等离子体漏热主要靠湍流，至今没有能从头算准的理论。工程上用的是 ITER 物理基础里的经验定标律 ITER98(y,2)：τ_E = 0.0562·I^0.93·B^0.15·P^−0.69·n^0.41·M^0.19·R^1.97·ε^0.58·κ^0.78。它由多台托卡马克的高约束模（H 模）数据拟合而来；“H98 = 1”就是和这条定标律一样好。注意加热功率 P 的指数是负的：加热越猛，约束越差。 {#ch6.p1}

电流 I 也不能随便加：q₉₅ 要保持在 {q95} 左右，所以 I ∝ a²B/R。密度有上限，格林沃尔德密度 n_G = I / (πa²)（单位 10²⁰ 个每立方米），超过它就容易破裂。把这些串起来，就是一个“零维”托卡马克：给定尺寸、磁场和温度，算出密度、储能、约束时间和聚变功率，再算维持平衡需要的外部加热和 Q。 {#ch6.p2}
:::

::: strings
dg6.aria: ITER 和 SPARC 的等离子体截面按同一比例画在同一条对称轴旁的对比图
dg6.cap: ITER 和 SPARC 的等离子体截面，画在同一条对称轴旁，比例相同。截面用椭圆近似，大半径、小半径和拉长比取下面模型里两个设计点的值；小人高 {personM} 米。
dg6.iter: ITER
dg6.iterR: R = {Riter} 米
dg6.iterB: {B0} T
dg6.sparc: SPARC
dg6.sparcR: R = {Rsp} 米
dg6.sparcB: {Bsp} T
dg6.scale: 1 米
:::

::: prose ch6-2
### 零维托卡马克：尺寸、磁场与 Q {#ch6.model.title}

先选一个设计点，再拖动磁场和大半径（形状和 q₉₅ 不变，等离子体电流按 I ∝ R·B 跟着变）。实线是当前磁场下 Q 随大半径的变化，两条虚线是 ITER 的 {B0} T 和 SPARC 的 {Bsp} T。温度和密度都是体积平均值，H98 = 1。剖面默认取平的；勾选“峰化剖面”，就换成 SPARC 团队论文里的剖面和杂质假设（图后的正文解释这四条假设）。 {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: 零维托卡马克模型中 Q 随大半径变化的曲线，按磁场分别画出
ch6.cv.now: 当前磁场
ch6.leg.iter: ITER 的 {B0} T
ch6.leg.sparc: SPARC 的 {Bsp} T
ch6.seg: 设计点
ch6.preset.iter: ITER
ch6.preset.sparc: SPARC
ch6.ctl.B: 磁场 B
ch6.ctl.R: 大半径 R
ch6.ctl.T: 温度
ch6.ctl.fG: 密度 / 格林沃尔德上限
ch6.ctl.peaked: 峰化剖面（SPARC 团队的假设）
ch6.read.I: 等离子体电流
ch6.read.n: 密度
ch6.read.tau: 能量约束时间
ch6.read.pf: 聚变功率
ch6.read.q: Q
ch6.read.bn: 归一化 β_N
:::

::: prose ch6-3
为什么磁场这么关键？在固定的 β 下，等离子体压强 ∝ B²，而聚变功率密度 ∝ 压强²，所以 ∝ B⁴：磁场翻倍，同样大小的机器功率密度变成 16 倍。ITER 用的是铌锡和铌钛低温超导，场强受材料限制。{htsDate}，MIT 和 CFS 公司测试了一个用**高温超导**（REBCO）带材绕制的大口径磁体，达到 {hts} T。SPARC 的设计就建立在这上面：大半径 {Rsp} 米，ITER 是 {Riter} 米。 {#ch6.p3}

模型和设计值的差距值得细看。用 ITER 的参数，平剖面模型给出约 {iterPf} MW、Q ≈ {iterQ}，和 ITER 的目标（{iterPfGoal} MW、Q ≥ {iterQgoal}）很接近。用 SPARC 论文里的参数（密度是格林沃尔德上限的 {sparcFG}%、体积平均温度 {sparcT} keV）却只给出约 {sparcPf} MW、Q ≈ {sparcQ}，而 SPARC 团队算出的是约 {sparcPfGoal} MW、Q ≈ {sparcQgoal}<span class="tag m">设计预测</span>。 {#ch6.p4}

差别来自剖面，不在定标律：两边用的是同一条 ITER98(y,2)，H98 都取 1。真实等离子体的中心比边缘热得多，也密一些，而聚变功率随 n²⟨σv⟩ 变化，集中在中心。SPARC 团队假设中心温度是体积平均值的 {nuT} 倍、中心密度是平均值的 {nuN} 倍；同时计入杂质：氘氚离子只占电子数的 {fDTpct}%，有效电荷 Z_eff = {zeff}，辐射取轫致辐射的 {radX} 倍（轫致辐射本身随 Z_eff 增大，合起来约是纯氢的 {radTot} 倍）。勾选模型里的“峰化剖面”，就是把这四条假设加进同一个零维模型：SPARC 变成约 {sparcPfpk} MW、Q ≈ {sparcQpk}。聚变功率和辐射功率都和论文对上了（本页辐射约 {sparcRadpk} MW，按论文的功率表倒推约 {sparcRadPaper} MW），Q 却还远不到 {sparcQgoal}。差在储能：按这套剖面形状，本页算出 {sparcWpk} MJ；论文的约束时间乘上穿过等离子体边界的功率，只有约 {sparcWpaper} MJ，少一成左右（论文没有给出剖面的具体形状，也没有直接给储能，这个数是倒推的）。定标律把这一成放大了：Q 的分母（外部加热）是几个大数相抵剩下的小数，即输运漏损加辐射、减去 α 加热；而按这条定标律，漏损大约随储能的 {wExp} 次方变化。储能少一成，漏损就少三成左右（本页 {sparcPlosspk} MW，论文约 {sparcPsep} MW），足以让 Q 翻一倍以上。本页的模型算出的约束时间是 {sparcTaupk} 秒，论文给的是 {sparcTau} 秒。 {#ch6.p5}

这说明两件事。第一，平剖面模型在 ITER 上算得接近，有巧合的成分：它既没算峰化带来的好处，也没算杂质带来的坏处。把 SPARC 的这四条假设原样套到 ITER 上，会得到约 {iterPfpk} MW、Q ≈ {iterQpk}，明显高于 ITER 自己的目标；那四条假设是为 SPARC 定的，不是 ITER 的设计假设。第二，Q 的预测对假设很敏感。SPARC 团队自己给的范围是：密度剖面完全不峰化时 Q ≈ {sparcQflatN}；约束只有定标律的 {sparcH} 倍时，Q 仍大于 {sparcQcons}。这些都是设计预测，要等机器运行才能检验。 {#ch6.p6}

模型说明：经验定标律本身有统计误差，ITER 和 SPARC 都在拟合数据的范围之外，是外推；β 极限、密度极限和边缘约束都只用简单判据代替。“峰化剖面”的四条假设取自 SPARC 的论文（Creely 等，2020），剖面取 (1−ρ²) 的幂次形状（本页的选择，论文没有给出），电子和离子用了同一个密度峰化系数；套到别的机器上只是假设。 {#ch6.limit .take}
:::

::: strings
ch6.cv.x: 大半径 R (m)
ch6.cv.y: Q
ch6.cv.ign: 点火
ch6.say.low: 这台机器 Q = <em>{Q}</em>：聚变功率 {Pf} MW，还补不上外部加热。
ch6.say.mid: Q = <em>{Q}</em>：聚变功率 {Pf} MW，需要外部加热 {Paux} MW。已经过了得失相当，离电站还远。
ch6.say.high: Q = <em>{Q}</em>：{Pf} MW 聚变功率只需 {Paux} MW 外部加热，到了 ITER 瞄准的区域。
ch6.say.ign: 按这条定标律，它已经点火：α 加热超过了漏损，外部加热可以关掉（聚变功率 {Pf} MW）。真实装置会先撞上别的限制。
ch6.say.betaok: β_N = {bn}，低于特罗容极限（约 {troyon}），磁场撑得住这个压强。
ch6.say.betahi: 但 β_N = {bn}，超过了特罗容极限（约 {troyon}）：磁场撑不住这样的压强，等离子体会失稳。要么降温、降密度，要么加强磁场。
:::

::: prose ch7
惯性约束不去关住等离子体，而是把燃料压到比铅还密得多，赶在它飞散之前烧掉一部分。 {#ch7.law .law}

美国国家点火装置（NIF）用 {nifBeams} 束激光照射一个金制小圆筒（黑腔），把激光变成 X 射线，均匀地烤一颗直径约 {capsuleMm} 毫米的燃料球。外壳被烧蚀、向外喷出，反冲把里面的氘氚冰层向内压，最后在中心形成一个高温的“热斑”点火，燃烧波再向外扫过压缩的冷燃料。 {#ch7.p1}

这里的“约束时间”就是燃料靠惯性飞散所需的时间，大致和燃料球的半径成正比。于是烧掉的比例取决于面密度 ρR：f ≈ ρR / (ρR + H_B)，H_B ≈ {HB} g/cm²。要烧掉三分之一的燃料，ρR 要到约 {rhoR3} g/cm²。燃料只有约 {m0} 毫克，固态氘氚的密度只有 {rhoDT} g/cm³，要达到这个 ρR，就得把它压缩上千倍。 {#ch7.p2}
:::

::: strings
dg7.aria: 间接驱动惯性约束示意图：激光射入金黑腔变成 X 射线照射燃料球，以及燃料球的分层截面
dg7.laser: 激光
dg7.hohl: 金黑腔
dg7.xray: X 射线
dg7.capsule: 燃料球
dg7.abl: 烧蚀层
dg7.ice: 氘氚冰层
dg7.gas: 氘氚气（热斑）
dg7.cap: 间接驱动。上：激光从两端射进金黑腔，打在内壁上变成 X 射线，X 射线从四面烤中间的燃料球。下：燃料球的截面。烧蚀层向外喷出，反冲把氘氚冰层向内压，中心的气体被压成热斑。示意图，不按比例。
:::

::: prose ch7-2
### 压缩一颗燃料球：增益从哪来 {#ch7.model.title}

选择压缩后的燃料密度、燃料质量，以及驱动器能量最终进入燃料的比例（耦合效率）。模型按费米简并压力算出压缩冷燃料要花的能量，再加上一个 {Th} keV、ρR = {rhoRh} g/cm² 的等压热斑；产额按燃烧比例计算。这是理想化的上限：假设燃料完美聚拢并且点着。 {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: 靶增益随压缩密度变化的对数图，标出增益 1、NIF 纪录和电站需要的水平
ch7.ctl.rho: 压缩后密度 ρ
ch7.ctl.m: 燃料质量
ch7.ctl.eta: 耦合效率（驱动器 → 燃料）
ch7.read.rhoR: 面密度 ρR
ch7.read.f: 燃烧比例
ch7.read.Y: 聚变产额
ch7.read.E: 需要的驱动能量
ch7.read.G: 靶增益 G
ch7.read.sym: 驱动均匀度要好于
:::

::: prose ch7-3
NIF 用的是间接驱动：激光先变成 X 射线，均匀性好，但最后进到燃料里的只是很小一部分能量。直接驱动让激光直接照燃料球，耦合效率更高，但均匀性更难做。在模型里把耦合效率从低往高拖，看增益怎么变。 {#ch7.p3}

增益还不是电站的账。{nifWallDate}那一发，NIF 的激光系统用掉了约 {nifWall} MJ 的电（《自然》杂志的报道；LLNL 人员当时的说法是“约 300 MJ”），而它后来的纪录产额也只有 {nifBestY} MJ。一座惯性聚变电站要求“驱动器效率 × 靶增益”不低于约 {plantGE}，才能把电送回电网还有富余；如果驱动器效率是 {etaD}%，靶增益就要过 {Gplant}，还要每秒打好几发、每发一颗便宜的靶。 {#ch7.p4}

模型说明：等压热斑、均匀冷燃料，等熵参数取 α = {alphaIs}（假设）；均匀度要求按“最终半径误差 ≈（收缩比 − 1）× 内爆速度的不均匀度”估算，容许误差取热斑半径的 {tolPct}%（假设）。真实内爆的产额比这个理想值低得多。 {#ch7.limit .take}
:::

::: strings
ch7.cv.x: 压缩后密度 ρ (g/cm³)
ch7.cv.y: 靶增益 G
ch7.cv.g1: G = 1
ch7.cv.nif: NIF 纪录
ch7.cv.plant: 电站需要
ch7.cv.nofit: 热斑放不下
ch7.say.nofit: 密度 {rho} g/cm³ 时，压力只有 {p} 吉巴，热斑要做到 {rh} 毫米宽，占掉一半以上的燃料，等压热斑放不下。得压得更密。
ch7.say.low: 压到 {rho} g/cm³，ρR = {rhoR} g/cm²，能烧掉 {f}% 的燃料，产额 {Y} MJ；但按 {eta}% 的耦合效率，驱动器要给 {E} MJ，增益只有 {G}。
ch7.say.mid: 增益 G = <em>{G}</em>：{E} MJ 的驱动能量换来 {Y} MJ。燃料半径要收缩约 {CR} 倍，驱动均匀度要好于 {sym}%，否则热斑会被挤歪。
ch7.say.high: 增益 G = <em>{G}</em>，到了电站需要的量级。代价是燃料半径收缩约 {CR} 倍、驱动均匀度好于 {sym}%，而且这还是理想上限。
:::

::: prose ch8
Q_sci > 1 只说明等离子体放出的比吃进去的多。要往电网送电，还要过热电转换、加热器效率和厂用电几道折扣。 {#ch8.law .law}

这一章把“增益”分清楚。**Q_sci**（科学增益）= 聚变功率 ÷ 进入等离子体的加热功率；**靶增益**（惯性约束）= 聚变产额 ÷ 打到靶上的激光能量；**Q_eng**（工程增益）= 发电机输出 ÷ 电站自己用掉的电。只有 Q_eng 明显大于 1，电站才有电可卖。 {#ch8.p1}

聚变功率里 {nPct}% 由中子带走，打进包层变成热（包层里锂的反应还会多放一点，记作倍增 M ≈ {M}）；其余 {alphaPct}% 的 α 能量和加热功率也都变成热。热经蒸汽轮机，约 {etaTh}% 变成电（上限见<a href="../../thermal/carnot-cycle/">卡诺循环</a>）。加热系统本身也耗电：射频或中性束加热“从插头到等离子体”的效率远不到百分之百。 {#ch8.p2}
:::

::: strings
dg8.aria: 聚变电站能量流向示意图：加热系统、等离子体、包层、汽轮发电机和电网，以及 Q_sci 和 Q_eng 各自的边界
dg8.blanket: 包层
dg8.turb: 汽轮发电机
dg8.grid: 电网
dg8.heater: 加热系统
dg8.nh: 中子和热
dg8.h: 热
dg8.net: 净上网
dg8.re: 回送的电
dg8.qsci: Q_sci = 聚变功率 ÷ 加热功率
dg8.qeng: Q_eng = 发电 ÷ 回送的电
dg8.cap: 电站的能量流向。金色虚线框是 Q_sci 的边界，只看等离子体；绿色虚线框是 Q_eng 的边界，把加热系统和发电机都算进去。示意图。
:::

::: prose ch8-2
### 从等离子体到电网 {#ch8.model.title}

进入等离子体的加热功率固定为 {Ph} MW，拖动 Q_sci 和加热系统效率。条带宽度正比于功率。热电效率 {etaTh}% 和包层倍增 {M} 是假设值。 {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: 电站功率流向图：加热用电、聚变、热、发电、回送和净上网
ch8.ctl.Q: 科学增益 Q_sci
ch8.ctl.eta: 加热系统效率
ch8.read.pf: 聚变功率
ch8.read.th: 热功率
ch8.read.gross: 发电机输出
ch8.read.re: 回送给加热系统
ch8.read.net: 净上网
ch8.read.qe: 工程增益 Q_eng
:::

::: prose ch8-3
拿实际数字对一对。NIF {nifBestDate}的纪录靶增益是 {nifG}；可若按激光系统用的电算（每发约 {nifWall} MJ，见第 7 章），{nifBestY} MJ ÷ {nifWall} MJ ≈ {nifWallQ}。磁约束 Q_sci 的纪录是 JET 在 {jetQY} 年创下的 {jetQ}。ITER 的目标是 Q_sci ≥ {iterQgoal}，即 {iterPfGoal} MW 聚变功率对 {iterPh} MW 加热；按本章模型的假设（加热效率 {etaH}%），这大约只相当于 Q_eng ≈ {iterQeng}，而且 ITER 本身不发电。 {#ch8.p3}

模型说明：只算了加热用电；真实电站还有超导磁体制冷、泵和氚处理等厂用电，会把门槛再往上推。热电效率、包层倍增和加热效率都是假设值。 {#ch8.limit .take}
:::

::: strings
ch8.cv.heat: 加热用电
ch8.cv.plasma: 进等离子体
ch8.cv.fus: 聚变
ch8.cv.th: 热
ch8.cv.gross: 发电
ch8.cv.waste: 废热
ch8.cv.net: 净上网
ch8.cv.back: 回送
ch8.cv.loss: 加热损耗
ch8.cv.r1: 加热系统用电 {v} MW
ch8.cv.r2: 全部变成热 {v} MW
ch8.cv.r3: 热里发成电的 {v} MW，其余是废热
ch8.cv.r4: 电里净上网 {v} MW，其余回送
ch8.cv.r4neg: 发的电全部回送仍不够，缺 {v} MW
ch8.say.neg: Q_sci = {Q} 时，发电机发出 {gross} MW，加热系统却要吃掉 {re} MW：净输出是负的（{net} MW），Q_eng = {qe}。按这些效率，Q_sci 至少要到 {q1} 才能不赔电。
ch8.say.thin: Q_sci = {Q}：净上网 {net} MW，但发出的电有 {rePct}% 要回送给加热系统，Q_eng = {qe}。要让回送降到 {goal}% 以下，Q_sci 得到 {q5}。
ch8.say.good: Q_sci = {Q}：回送只占发电的 {rePct}%，净上网 {net} MW，Q_eng = {qe}。这才像一座电站——前提是其他厂用电（低温制冷、泵、氚处理）不多，模型里没有算它们。
:::

::: prose ch9
就算等离子体点着了，电站还得自己造氚、扛住中子轰击，还要把废热从一条毫米宽的缝里排出去。 {#ch9.law .law}

**氚。**氚的半衰期只有 {tHalf} 年，自然界几乎没有。民用氚主要来自加拿大的坎杜（CANDU）重水堆：按 Ni 等人的估算，一座 CANDU-6 堆每年能产约 {candu} 克（这是物理估算，不是实际产量）。ITER 组织的说法是，全球库存目前约 {stock} 千克；Kovari 等人（2018）引用的一份非官方估计是，ITER 的 D–T 运行总共需要约 {iterT} 千克。一座聚变功率 1 GW 的电站一年就要烧 {tYear} 千克。所以电站必须自己造氚：用中子轰击包层里的锂，⁶Li + n → T + ⁴He（放能 {li6} MeV），⁷Li + n → T + ⁴He + n（吸能 {li7} MeV）。每烧掉一个氚要造回不止一个，这个比值叫**氚增殖比 TBR**。 {#ch9.p1}
:::

::: strings
dg9.aria: 从等离子体向外的径向结构示意图：第一壁、含锂包层、屏蔽层和磁体，中子向外、氚送回
dg9.n: 中子
dg9.t: 氚
dg9.blanket: 包层（含锂）
dg9.magnet: 磁体
dg9.fw: 第一壁
dg9.shield: 屏蔽
dg9.cap: 从等离子体往外的径向结构。中子穿过第一壁，在包层里被锂吸收，造出氚，动能变成热；氚提取出来再送回等离子体。屏蔽层保护后面的超导磁体。示意图，不按比例。
:::

::: prose ch9-2
### 氚账：启动库存和翻倍时间 {#ch9.m1.title}

模型只算等离子体的排气回路：注入的氚只有一小部分（燃烧率 × 加料效率）在等离子体里烧掉，其余要抽出、提纯、再注入；处理一圈按 {tp} 小时，另留 {reserve} 天的储备。超出燃烧的那部分增殖（TBR − 1）用来攒库存，同时氚按半衰期衰变。曲线是电站启动后手里的氚。 {#ch9.m1.how .how}
:::

::: strings
ch9.m1.aria: 聚变电站启动后氚库存随年份变化的曲线，以及全球民用库存的估计值
ch9.ctl.P: 聚变功率
ch9.ctl.fb: 燃烧率 × 加料效率
ch9.ctl.tbr: 氚增殖比 TBR
ch9.read.day: 每天烧掉
ch9.read.start: 启动要准备
ch9.read.td: 库存翻倍时间
ch9.read.yr: 每年烧掉
:::

::: prose ch9-3
这个模型比实际乐观得多。Abdou 等人（2021）做了完整的动态模拟：聚变功率 {abdouP} GW、燃烧率 × 加料效率 = {abdouFb}%、处理时间 {abdouTp} 小时，启动需要约 {abdouStart} 千克，而本模型在同样条件下只给出 {ourStart} 千克，因为它没算包层、提纯厂等处滞留的氚。他们的结论是：要有把握实现氚自持，这个乘积要大于 {abdouFb}%、处理时间在 {abdouTpLo}–{abdouTp} 小时；而 ITER 预计的燃烧率只有约 {iterFb}%，这还没有乘上加料效率。他们还指出，现有最详细的包层设计能做到的 TBR 不超过 {tbrMax}；模型里把 TBR 拖到这个数以上只是假设。 {#ch9.p2}

**中子。**D–T 的中子带着 {en} MeV，不带电，磁场管不住，直接穿进第一壁和包层。它把金属晶格里的原子撞离原位（用“每个原子平均被撞离几次”dpa 计），还嬗变出氦和氢，让钢变脆。描述它的工程量是**中子壁负载**：每平方米第一壁承受的中子功率。{erdaYear} 年美国能源研究与发展署（ERDA）的规划估计，壁材料至少要扛住约 {erdaFl} MW·年/m² 才能做示范堆，{erdaFl2} MW·年/m² 才算现实。常见的换算是钢里每 1 MW·年/m² 约对应 {dpaPer}–{dpaPerHi} dpa，随钢种和中子能谱而变（量级，二手来源）。 {#ch9.p3}

**排热。**α 加热的功率最后要从等离子体边缘流出，沿磁力线被导到偏滤器的靶板上。Eich 等人（{eichYear}）汇总多台装置的数据，发现这条热流通道的宽度 λ_q 几乎只取决于极向磁场：λ_q ≈ 0.63·B_pol^−1.19 毫米，外推到 ITER 只有约 {eichIter} 毫米。靶板能长期承受的热流约 {tgt} MW/m²，所以大部分功率必须先在偏滤器里变成辐射散掉；Eich 等人的结论是，ITER 在高性能运行时偏滤器必须处于“部分脱靶”状态。 {#ch9.p4}
:::

::: prose ch9-4
### 第一壁和偏滤器：寿命与热流 {#ch9.m2.title}

取 ITER 的形状和 {Bw} T 磁场，等离子体电流按 q₉₅ = {q95} 设定；流进刮削层的功率 = α 加热 + 外部加热（取 Q = {Qw}）。靶板上的受热面积 = 2πR · λ_q · F，其中 F = {F} 代表磁通扩展和靶板倾斜，是**调出来的参数**，只为给出合理的量级。这个模型在 ITER 尺寸给出 λ_q ≈ {lqIter} 毫米，比 Eich 等人给出的 ITER 外推值（约 {eichIter} 毫米）还窄：本页只用了单参数回归，极向磁场也按截面平均粗算。这类外推只能看量级。 {#ch9.m2.how .how}
:::

::: strings
ch9.m2.aria: 中子壁负载和偏滤器靶板热流的刻度条，标出上限
ch9.ctl.P2: 聚变功率
ch9.ctl.R: 大半径 R
ch9.ctl.frad: 辐射掉的比例
ch9.read.load: 中子壁负载
ch9.read.yrs: 第一壁寿命（满功率年）
ch9.read.lq: 热流通道宽 λ_q
ch9.read.qt: 靶板热流
ch9.read.need: 至少要辐射掉
:::

::: prose ch9-5
这三道坎有一个共同点：今天没有任何装置能在电站的条件下同时考验它们。现有实验堆每次只烧几秒到几分钟，中子总量远远不够考验材料，也没有任何装置演示过闭合的氚循环。 {#ch9.p5}

模型说明：氚模型是单回路、稳态的简化；壁寿命只按平均中子注量估算，没算峰值和局部；偏滤器的 F 是调出来的。 {#ch9.limit .take}
:::

::: strings
ch9.cv.x: 运行年数
ch9.cv.y: 手里的氚 (kg)
ch9.cv.stock: 全球民用库存，约 {stock} 千克
ch9.cv.start: 启动库存
ch9.say.never: TBR = {tbr} 时，多造的氚补不上衰变（每年损失 {decay}%），库存只会越来越少，攒不出下一座电站启动用的氚。
ch9.say.slow: 启动要准备 {start} 千克；TBR = {tbr} 时，库存要 {td} 年才翻一番，下一座电站得等这么久才有启动用的氚。
ch9.say.fast: 启动要准备 {start} 千克，库存约 {months} 个月就翻一番。这是单回路模型的乐观结果：它没有算包层和提纯厂里滞留的氚（见图后的正文）。
ch9.say.ok: 启动要准备 {start} 千克，库存 {td} 年翻一番。燃烧率 × 加料效率是关键：它越低，压在回路里循环的氚就越多。
ch9.cv.load: 中子壁负载 (MW/m²)
ch9.cv.qt: 靶板热流 (MW/m²)
ch9.cv.limit: 上限
ch9.cv.years: 第一壁寿命（满功率年）
ch9.say.wallok: 壁负载 {load} MW/m²：按 {fl} MW·年/m² 算，第一壁约 {yrs} 个满功率年就要换（按 {flLow} 算只有 {yrsLow} 年）。辐射掉 {frad}% 之后，靶板热流 {qt} MW/m²，在上限以内。
ch9.say.wallhot: 壁负载 {load} MW/m²，按 {fl} MW·年/m² 算，第一壁约 {yrs} 个满功率年要换。但靶板热流 {qt} MW/m²，超过了约 {tgt} MW/m² 的上限：至少要辐射掉 {need}% 的功率。
ch9.say.wallnone: 壁负载 {load} MW/m²，第一壁约 {yrs} 个满功率年要换。靶板热流 {qt} MW/m²，要压到约 {tgt} MW/m² 以下得把几乎全部功率都辐射掉：在这个模型里，这台机器的功率对它的尺寸来说太大了。
:::

::: prose ch10
截至 {asOf}：惯性约束已经做到靶增益大于 1；磁约束的三重积纪录仍停在 {recY} 年，下一步要等新一代装置。 {#ch10.law .law}

这一章把三类东西分开：<span class="tag h">已确立</span>的物理（前面九章）、<span class="tag d">已演示</span>的实验结果（写明谁、何时）、<span class="tag m">声明</span>的计划和目标（写明是谁说的）。 {#ch10.p1}
:::

::: prose ch10-2
### 三重积纪录，{firstY} 年至今 {#ch10.m1.title}

Wurzel 与 Hsu（2025）把历年实验的三重积（中心离子密度 × 中心离子温度 × 能量约束时间）整理到同一口径。实心点是已实现的峰值；空心点是设计预测；NIF 的点是 2021 年 8 月那一发，是他们表里最后一个 NIF 数据，按惯性约束的定义换算，不能和磁约束直接比。两条水平线是第 4 章平剖面模型给出的 Q = 1 和点火门槛最低值；实验点用的是中心值，两者相比只能看量级。换一种口径，最高值的归属会不同：德国马普等离子体物理研究所（IPP）的说法是 JT-60U 和 JET。 {#ch10.m1.how .how}
:::

::: strings
ch10.m1.aria: 历年聚变实验的三重积随年份变化的散点图，以及 Q 等于 1 和点火的门槛线
ch10.cv.tok: 托卡马克
ch10.cv.stel: 仿星器
ch10.cv.icf: 惯性约束
ch10.cv.proj: 设计预测
ch10.ctl.proj: 显示设计预测
ch10.ctl.nif: 显示 NIF
ch10.read.rec: 磁约束纪录 (keV·s/m³)
ch10.read.gap: 离点火门槛还差
ch10.read.nifG: NIF 最高靶增益
ch10.read.jet: JET 单次聚变能量纪录
:::

::: prose ch10-3
### 已演示 · 惯性约束 {#ch10.h.icf .sub3}

{.facts}
- <span class="tag d">已演示</span>{nif1Date}，LLNL 的 NIF 用 {nif1L} MJ 激光换来 {nif1Y} MJ 聚变能，靶增益首次超过 1。 {#ch10.icf1}
- <span class="tag d">已演示</span>{nifBestDate}，NIF：{nifBestL} MJ 激光、{nifBestY} MJ 产额，靶增益 {nifG}，是目前的纪录。截至 {asOf}，LLNL 公布的产额高于激光能量的实验共 {nifN} 发，最近一次是 {nifLastDate}，产额 {nifLastY} MJ，增益约 {nifLastG}。 {#ch10.icf2}
:::

::: prose ch10-4
### NIF 的点火级实验 {#ch10.m2.title}

每一发实验的激光能量（灰色）和聚变产额（金色），产额高于激光能量即靶增益大于 1。数据来自劳伦斯利弗莫尔国家实验室（LLNL）的公布；没有公布激光能量的两发只画产额。 {#ch10.m2.how .how}
:::

::: strings
ch10.m2.aria: NIF 历次点火级实验的激光能量与聚变产额柱状图
ch10.cv2.laser: 激光能量
ch10.cv2.yield: 聚变产额
:::

::: prose ch10-5
### 已演示 · 磁约束 {#ch10.h.mcf .sub3}

{.facts}
- <span class="tag d">已演示</span>JET（英国）在 {jetDate} 年的最后一轮 D–T 实验中，用约 {jetFuel} 毫克燃料在 {jetSec} 秒内放出 {jetMJ} MJ 聚变能，超过了它 {jetPrevY} 年 {jetPrev} MJ 的纪录；JET 的科研运行已于 {jetOff}结束。 {#ch10.mcf1}
- <span class="tag d">已演示</span>长脉冲：法国 WEST 在 {westDate}把等离子体维持了 {westS} 秒；中国 EAST 在 {eastDate}实现了 {eastS} 秒的高约束模运行；德国仿星器 W7-X 把长脉冲下创纪录的三重积维持了 {w7xS} 秒（IPP {w7xDate}公布；IPP 随后补充说，JET 未发表的数据显示它也曾在长达 {w7xJetS} 秒内达到相近的水平）。这些放电的温度和密度都远低于点火条件，比的是“稳”而不是“强”。 {#ch10.mcf2}

### 声明 · 计划与目标 {#ch10.h.claim .sub3}

{.facts}
- <span class="tag m">机构计划</span>ITER（{iterBase}公布的“2024 基线”）：{iterSro} 年开始科研运行，D–T 运行从原定的 {iterPrevDT} 年推迟到 {iterDT} 年，目标 Q ≥ {iterQgoal}（{iterPfGoal} MW 对 {iterPh} MW）。据报道，新基线要多花约 {iterExtra}欧元。到 {iterCouncil}的理事会会议，项目仍按这份基线执行。 {#ch10.cl1}
- <span class="tag m">公司声明</span>CFS（美国）称 SPARC 已完成近 {sparcPct}%（{sparcPctDate}），{sparcQ1Y} 年实现 Q > 1；随后在弗吉尼亚州建 ARC 电站，净发电 {arcMW} MW，目标是 {arcDecade} 年代初并网。截至 {asOf}，本文没有查到 SPARC 已产生等离子体的报道；这些日期都是公司自己的计划。 {#ch10.cl2}
- <span class="tag m">公司声明</span>Helion（美国）{helionDate}宣布，其 Polaris 装置的等离子体达到 {helionT}摄氏度，并测到了氘氚聚变；报道里没有提到独立验证。它与微软签了购电协议，称在华盛顿州建的 {orionMW} MW 电站 Orion 从 {helionY} 年开始供电。 {#ch10.cl3}
- <span class="tag m">计划目标</span>中国的 BEST 装置（合肥）计划 {bestY} 年建成；新华社 2026 年 1 月的报道说，目标是在 {bestGainY} 年前后演示聚变功率净增益。 {#ch10.cl4}
- <span class="tag m">行业数据</span>聚变工业协会（FIA）{fiaY} 年的报告称，过去一年聚变公司融资约 {fiaRaised}美元，六年累计约 {fiaTotal}美元，调查了 {fiaN} 家公司。融资多少不说明技术进展。 {#ch10.cl5}

### 仍然开放的问题 {#ch10.h.open .sub3}

- 点火的磁约束等离子体还没有出现过：α 加热主导时，等离子体会不会自己失稳？ITER、SPARC、BEST 要回答这个问题。 {#ch10.o1}
- 破裂：大电流托卡马克突然失去约束时，储存的大量能量会在极短时间内砸到壁上，必须能提前预测并缓解。 {#ch10.o2}
- 能扛住 {erdaFl2} MW·年/m² 量级中子注量的结构材料，还没有在聚变中子能谱下被检验过。 {#ch10.o3}
- 氚自持：还没有任何装置演示过 TBR > 1 的闭合燃料循环。 {#ch10.o4}
- 惯性约束电站：打靶频率、靶的成本、驱动器效率都要大幅改进。 {#ch10.o5}
- 经济性：即使技术上可行，聚变电站的造价能否和其他低碳电源竞争，目前没有可靠的数据。 {#ch10.o6}

要迈出下一步，需要同时成立的是：一台磁约束装置在 Q > 1 以上稳定燃烧（第 4、6 章），它的第一壁和偏滤器扛得住（第 9 章），并且燃料循环能自己闭合。目前每一项都有人在做，没有一项已经做到。 {#ch10.p2}
:::

::: strings
ch10.cv.x: 年份
ch10.cv.y: n·T·τ_E (keV·s/m³)
ch10.cv.q1: Q = 1
ch10.cv.ign: 点火
ch10.say.base: 磁约束的纪录是 {recId} 在 {recY} 年创下的 {rec} keV·s/m³，离点火门槛还差约 {gap} 倍。之后的 {since} 年里峰值没有再刷新：这期间最大的几台装置主要在做长脉冲、金属壁和 D–T 运行，而为跨过门槛设计的 ITER 还没建成。
ch10.say.proj: 空心点是 SPARC 和 ITER 的设计预测，属于各自团队的<span class="tag m">声明</span>，不是测量。
ch10.say.nif: NIF 的点在门槛之上，但它是按惯性约束的口径换算的，和磁约束的点不能直接比较。
ch10.cv2.y: 能量 (MJ)
:::

::: prose ch11
“三十年”不是一个物理常数，而是一份计划里带条件的日期：在某个经费水平下。钱没有到位，日期就一直往后推；但物理上的难度也比当年估计的大。两种说法都有依据。 {#ch11.law .law}

{erdaYear} 年，美国能源研究与发展署（ERDA）交给国会一份磁约束聚变规划（ERDA-76/110）。它没有只给一个日期，而是给了五套“逻辑”：每一套是一条经费曲线，对应一个示范电站（DEMO）的运行年份——逻辑 II 是 {d2} 年，逻辑 III 是 {d3} 年，逻辑 IV 是 {d4} 年，逻辑 V 是 {d5} 年；而逻辑 I，即维持当时的力度，规划写的是“实用的聚变电站可能永远造不出来”。从 {erdaYear} 年按中等力度算到 {d2} 年，正好是三十年左右。 {#ch11.p1}
:::

::: prose ch11-2
### 1976 年的五套计划，对上实际拨款 {#ch11.model.title}

柱子是美国磁约束聚变的实际年度拨款（国会研究服务处整理，按 2000 财年美元计）；线是 ERDA 各套逻辑的年度经费计划，从 1978 财年美元换算到 2000 财年美元（乘 {defl}）。逻辑 II 只能在规划的图上读出每五年一个点，中间按直线连起来；逻辑 I 的水平（每年约 {l1fy78}，1978 财年币值）也是从图上读的；逻辑 IV 只读得到总额，图上不画。 {#ch11.model.how .how}
:::

::: strings
ch11.model.aria: 美国磁约束聚变实际年度拨款与 1976 年 ERDA 各套计划的年度经费对比图
ch11.cv.actual: 实际拨款
logic.I: 逻辑 I
logic.II: 逻辑 II
logic.III: 逻辑 III
logic.V: 逻辑 V
ch11.seg: 对照哪套计划
ch11.read.demo: 计划的示范堆运行年份
ch11.read.plan: 计划累计（{fy0} 起）
ch11.read.act: 实际累计（同期）
ch11.read.ratio: 实际 ÷ 计划
:::

::: prose ch11-3
**一种解释：钱。**按这张图，美国的实际拨款头十年高于逻辑 I 那条“可能永远造不出来”的线，从 {below} 财年起一直低于它；{fy0} 到 {lastY} 年累计下来，和逻辑 I 的总额差不多（是它的 {l1Pct}%），只有逻辑 II 的 {l2Pct}%。规划写得很清楚：DEMO 的年份由经费曲线决定。从这个角度看，“永远三十年”不是物理学家估计错了，而是计划的前提没有兑现。国会研究服务处的报告也记了一笔：{actYear} 年的《磁聚变能源工程法》要求在 {actDemo} 年前建成示范装置，但后来的拨款没有提供相应的经费。 {#ch11.p2}

**另一种解释：物理比预想的难。**1976 年的规划假设等离子体的 β 能超过 {erdaBeta}%、约束好于当时的定标；而第 5 章提到，托卡马克能稳定运行的 β 只有几个百分点，第 6 章的定标律里约束随加热功率变差，高约束模直到 {hmodeY} 年才被发现。三重积纪录（{recY} 年，{rec}）离点火还差约 {gap} 倍，再多的钱也得先有更大的装置。《物理世界》{pwY} 年的一篇长文认为两方面都有：不稳定性和经费都拖慢了进度。ITER 的经历也说明问题不只是钱：它有多国长期承诺，日程还是一再推迟。 {#ch11.p3}

这两种解释并不矛盾：规划里的日期本来就以物理进展为前提，而经费决定了能多快去验证那些前提。本页不替任何一方下结论。 {#ch11.p4}

### 读懂聚变新闻的几个数 {#ch11.h.fom .sub3}

- **三重积 n·T·τ_E**：点火门槛最低约 {ignTriple} keV·s/m³（第 4 章）；磁约束纪录 {rec}（{recId}，{recY} 年）。 {#ch11.c1}
- **Q——先问是哪一个**：Q_sci、靶增益还是 Q_eng。电站需要 Q_eng 明显大于 1；按第 8 章模型，要让回送电降到 {recircGoal}% 以下，Q_sci 得到 {q5} 左右。 {#ch11.c2}
- **持续时间**：电站要连续运行。目前的长脉冲纪录是 {westS} 秒，但远离点火条件；高三重积只维持过几十秒。 {#ch11.c3}
- **氚增殖比 TBR**：要大于 1 并留出余量；还没有闭环演示。 {#ch11.c4}
- **中子壁负载与注量**（MW/m² 与 MW·年/m²）：材料要扛 {erdaFl2} MW·年/m² 的量级。 {#ch11.c5}
- **偏滤器热流**：靶板约 {tgt} MW/m² 的上限，热流通道只有毫米宽。 {#ch11.c6}

聚变难在三件事叠在一起：把气体加热到一亿多度，把它关住足够久，还要让装置在中子和热流下活下来、自己造燃料。第一件已经做到；第二件，惯性约束已跨过门槛，磁约束还差几倍；第三件基本还没开始在真实条件下检验。“还要三十年”这句话，把这三件事的进度和一条经费曲线压成了*一个数字*。 {#ch11.sum .sum tag=div}

相关页面：<a href="../relativity/">狭义相对论</a> · <a href="../quantum-tunneling/">量子隧穿</a> · <a href="../../thermal/kinetic-theory/">气体压强的微观图景</a> · <a href="../../electromagnetism/magnetic-force/">磁场与洛伦兹力</a> · <a href="../../electromagnetism/electric-fields/">电场</a> · <a href="../../thermal/carnot-cycle/">卡诺循环</a> · <a href="../../../chemistry/reactions/activation-energy/">活化能</a> · <a href="../../../chemistry/matter/atomic-structure/">原子结构</a> {#ch11.links style="margin-top:2em"}
:::

::: strings
ch11.cv.x: 财年
ch11.cv.y: 亿美元（2000 财年币值）
ch11.cv.div:= 100
ch11.cv.demo: 示范堆
ch11.say.I: 逻辑 I 是“维持当时的力度”：每年约 {l1}（2000 年币值），规划说照此下去实用的聚变电站可能永远造不出来。实际拨款从 {below} 财年起就低于这条线，到 {lastY} 年再没回到它上面。
ch11.say.plan: {name} 计划在 {d} 年运行示范堆。从 {fy0} 到 {toY} 年，它的累计经费是 {plan}，实际拨了 {act}，是计划的 {pct}%。
:::

::: prose footer
主要来源：AME2020 原子质量评估；Bosch &amp; Hale, Nucl. Fusion 32 (1992) 611；ITER Physics Basis, Nucl. Fusion 39 (1999)；Eich et al., Nucl. Fusion 53 (2013) 093031；Abdou et al., Nucl. Fusion 61 (2021) 013001；Creely et al., J. Plasma Phys. 86 (2020) 865860502；Kovari et al., Nucl. Fusion 58 (2018)；Wurzel &amp; Hsu, Phys. Plasmas 32 (2025) 112106；LLNL、ITER 组织、UKAEA、CEA、IPP、CFS、Helion 的公开发布；ERDA-76/110 (1976)；美国国会研究服务处 RL30417。前沿数据截至 {asOf}。<br><a href="../../../">返回首页</a> {#footer .wrap tag=div}
:::

::: strings
fmt.big:= [[100000000,"{v} 亿"],[10000,"{v} 万"]]
fmt.date: {y} 年 {m} 月 {d} 日
fmt.month: {y} 年 {m} 月
fmt.months:= ["1","2","3","4","5","6","7","8","9","10","11","12"]
fmt.usd:= [[100000000,"{v} 亿美元"],[10000,"{v} 万美元"]]
u.mev: {v} MeV
u.kev: {v} keV
u.jkg: {v} J/kg
u.tonne: {v} 吨
u.pct: {v}%
u.kelvin: {v} K
u.times: {v} 倍
u.sv: {v} cm³/s
u.ntt: {v}
u.inf: ∞
u.ignited: 已点火
u.never: 点不着
u.mm: {v} 毫米
u.cm: {v} 厘米
u.m: {v} 米
u.us: {v} 微秒
u.ms: {v} 毫秒
u.ms1: {v} m/s
u.ma: {v} MA
u.n20: {v} ×10²⁰/m³
u.s: {v} 秒
u.mw: {v} MW
u.mj: {v} MJ
u.arealDensity: {v} g/cm²
u.kg: {v} 千克
u.tesla: {v} T
u.density: {v} g/cm³
u.mg: {v} 毫克
u.gw: {v} GW
u.num: {v}
u.yr: {v} 年
u.neverDouble: 不会翻倍
u.months: {v} 个月
u.mwm2: {v} MW/m²
u.noDemo: 没有
sp.D: 氘核
sp.e: 电子
sp.alpha: α 粒子
kind.wall: 漂到壁上
kind.passing: 通行粒子
kind.trapped: 捕获粒子（香蕉轨道）
kind.lost: 撞壁丢失
:::
