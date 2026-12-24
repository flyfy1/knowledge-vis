---
lang: zh
---

::: strings
back: ← 知识索引
category: 物理与电路
stage: 高中
langLabel: 语言
navLabel: 步骤导航
foot: 由 Claude Sonnet（Mini Claude Code）构建 · Built with Claude Sonnet via Mini Claude Code
pageTitle: 牛顿运动定律 · F = ma 是调出来的
tagline: 在斜面和平地上推箱子：受力箭头与加速度实时对账，F=ma 不是背出来的，是调出来的。
:::

## 推得越用力，速度涨得越快 {#step0 h2=s0t pre=1}

::: strings
nav0: 0 推与加速
:::

::: html step0-1
s0step: "第 0 步 · "
s0k: 力改变速度
:::

这一步要回答：推力变大，箱子的运动会怎样变化？**力**是对物体的推或拉，单位是**牛顿（N）**；**加速度 a** 是速度每秒改变多少，单位 m/s²（速度怎么读见 [[velocity-vt#step1|速度–时间图]]）。箱子质量固定为 2 kg，放在没有摩擦的冰面上，向右被持续推 3 秒。画面每隔 0.5 秒“拍”一次，留下半透明残影。**观察：**拖动「推力 F」，其余不变，看相邻残影的间距——间距越来越宽，说明速度在持续增大；F 越大，间距增宽得越快。控件改变的是模型输入（力），不是显示方式。 {#s0e .explain}

::: html step0-2
s0cv: 频闪图：箱子在恒定推力下的位置残影，间距逐渐变大
replay: ▶ 重放 3 秒
forceL: 推力 F（N）
:::

## 质量是对“改变运动”的抵抗 {#step1 h2=s1t pre=1}

::: strings
nav1: 1 质量的作用
:::

::: html step1-1
s1step: "第 1 步 · "
s1k: 同样的推，不同的质量
:::

这一步要回答：同样大小的推力，推重的和推轻的有什么不同？**质量 m**（kg）衡量物体改变运动有多难。**观察：**先固定推力 F，只改质量 m，看残影间距增宽的快慢；再试着把 m 加倍——加速度应当减半（读数里给出了理论的“一半”做对照）。结论的适用条件：无摩擦、质量恒定、力的方向沿运动方向。 {#s1e .explain}

::: html step1-2
s1cv: 频闪图：同一推力下不同质量的箱子，重的箱子位置变化慢
massL: 质量 m（kg）
:::

::: strings
s1ro: F = {F} N，m = {m} kg → a = {a} m/s²；若质量加倍，a 应降为 {dbl} m/s²。
:::

## 摩擦把一部分推力“吃掉”，剩下的才让箱子加速 {#step2 h2=s2t pre=1}

::: strings
nav2: 2 摩擦与合力
:::

::: html step2-1
s2step: "第 2 步 · "
s2k: 合力才算数
:::

这一步要回答：地面有摩擦时，推力还全部用来加速吗？**摩擦力**阻碍相对滑动，最大值取 μmg（μ 为摩擦系数，本页静、动摩擦取同一个 μ）。**合力**是所有力的矢量和，只有它决定加速度：a = 合力 / m。箱子 3 kg。**观察：**固定 μ，慢慢加大 F——F 不超过 μmg 时箱子纹丝不动（摩擦力等于推力），一旦超过，合力才出现，残影开始散开；红色箭头是摩擦力，橙色是推力。古埃及人把沙子浇湿来减小摩擦，见[[how-the-pyramids-were-built#ch5|《金字塔是怎么建成的》第 5 章]]。 {#s2e .explain}

::: html step2-2
s2cv: 频闪图：推力（橙）与摩擦力（红）箭头，合力决定箱子是否加速
muL: 摩擦系数 μ
:::

::: strings
s2ro: F = {F} N，μ = {mu}（最大摩擦 {fmax} N）→ 摩擦力 {fr} N，合力 {net} N，a = {a} m/s²（{state}）。
stMove: 箱子加速
stStuck: 箱子不动
push: 推力 F
fric: 摩擦力 f
posAxis: 位置 x（m）
tTick: {t} s
clock: 时间 t = {t} s
slopeNote: 坡角 {th}°
s3ro: θ = {th}° → 下滑分量 g·sinθ = {along} m/s²，摩擦减速 {fr} m/s² → a = {a} m/s²（{state}）。
stSlide: 箱子下滑
stHold: 箱子停住
:::

## 重力拆成两份：一份拉着往下滑，一份压向斜面 {#step3 h2=s3t pre=1}

::: strings
nav3: 3 斜面
:::

::: html step3-1
s3step: "第 3 步 · "
s3k: 斜面上的力
:::

这一步要回答：斜面把箱子下滑的“劲”变成了多少？重力 mg 竖直向下，可以拆成沿斜面向下的一份 mg·sinθ 和垂直压向斜面的一份 mg·cosθ；摩擦力最大为 μ·mg·cosθ。于是沿斜面加速度 a = g(sinθ − μcosθ)，质量 m 约掉了，所以与质量无关（g = 9.8 m/s²）。**观察：**固定 μ，加大坡角 θ，绿色“下滑分力”箭头变长、残影下滑加快；固定 θ，加大 μ，红色摩擦箭头变长，直到箱子卡住不动。 {#s3e .explain}

::: html step3-2
s3cv: 斜面示意：重力（紫）、沿斜面分力（绿）、摩擦力（红）与下滑残影
thetaL: 坡角 θ（°）
:::

## 你推它，它也同样大地推你 {#step4 h2=s4t pre=1}

::: strings
nav4: 4 作用力与反作用力
:::

::: html step4-1
s4step: "第 4 步 · "
s4k: 作用力与反作用力
:::

这一步要回答：两个物体互相推时，各自的加速度由什么决定？牛顿第三定律：A 推 B 的力，与 B 推 A 的力**大小相等、方向相反、作用在不同物体上**。两辆无摩擦小车相向被一根弹簧推开 0.5 秒，之后各自匀速滑行。两辆车受的力一样大，但 a = F/m，所以质量小的那辆加速度大。**观察：**固定 F，改任一辆车的质量，看哪边残影跑得远；读数里的“质量×速度”在两侧总是同样大、方向相反（[[momentum-collision#step1|动量]]在碰撞页详述）。机翼托住飞机靠的也是这一条：它把空气往下推，空气就把它往上推（见[[why-planes-fly#ch2|《飞机为什么能飞》第 2 章]]）。 {#s4e .explain}

::: html step4-2
s4cv: 频闪图：两辆小车被弹簧推开，力相同、加速度不同
replay4: ▶ 重放 2 秒
pairL: 弹簧推力 F（N）
massA: 左车质量（kg）
massB: 右车质量（kg）
:::

::: strings
s0ro: F = {F} N，m = {m} kg → a = F/m = {a} m/s²；3 秒末速度 {v} m/s，累计位移 {x} m。
pairNote: 推开阶段：双方各受 {F} N，方向相反
s4ro: F = {F} N：左车 {m1} kg → a = {a1} m/s²、v = {v1} m/s；右车 {m2} kg → a = {a2} m/s²、v = {v2} m/s。加速度比 a₁/a₂ = {ratio}，质量反比 m₂/m₁ = {inv}；总动量 {p}（kg·m/s）。
:::

## 电梯里，体重秤为什么会变大变小？ {#step5 h2=s5t pre=1}

::: strings
nav5: 5 电梯里的秤
:::

::: html step5-1
s5step: "第 5 步 · "
s5k: 用 F = ma 解释“超重”
:::

这一步要回答：秤读的是什么？秤读的是它对你的支持力 N。电梯向上加速度为 a（向下为负）时，人受重力 mg 向下、支持力 N 向上，合力 N − mg = ma，所以 N = m(g + a)。**观察：**固定体重，拖动电梯加速度：向上加速 → 读数大于体重线；向下加速 → 小于；加速度 −9.8 m/s²（自由落体）→ 读数为 0。控件改变的是电梯运动，不是体重。空间站里的人会飘起来，也是这个道理，见[[how-rockets-reach-orbit#ch3|《火箭原理》第 3 章]]。电梯往下掉时跳一下有没有用，见[[how-elevators-work#ch6|《电梯会突然坠落吗》第 6 章]]。 {#s5e .explain}

::: html step5-2
s5cv: 电梯与体重秤：加速度箭头与秤读数柱对比体重线
massP: 体重 m（kg）
liftA: 电梯加速度 a（m/s²，向上为正）
recapTitle: 回顾
recap1: 力是推或拉（N）；净（合）力决定加速度，a = F合/m：力加倍加速度加倍，质量加倍加速度减半。
recap2: 摩擦、重力分量会抵掉一部分推力，只有剩下的合力才会加速；斜面上 a = g(sinθ − μcosθ)。
recap3: 力成对出现，大小相等、方向相反、作用在两个物体上；秤读数 N = m(g+a)。
modelTitle: 模型范围与局限
modelText: 模型范围：质点（不计形状与转动）、质量恒定、静摩擦与动摩擦取同一个 μ、重力加速度恒为 9.8 m/s²、速度远小于光速。真实摩擦会随速度和表面变化，空气阻力在此忽略；“频闪”的 0.5 秒间隔与重放速度是教学慢放，数字全部来自公式。
link1: → 速度–时间图：加速度就是图线的斜率
link2: → 动量与碰撞：作用力与反作用力在碰撞里的结果
link3: → 导数：加速度是速度对时间的导数
:::

本页完成。 {#done .readout .success i18n=text}

::: strings
liftAcc: a = {a} m/s²
wLine: 体重 mg = {W} N
nBar: 秤 N = {N} N
feelHeavy: 感觉变重
feelLight: 感觉变轻
feelSame: 读数等于体重
feelNone: 失重（读数为 0）
s5ro: m = {m} kg，电梯加速度 {a} m/s² → 秤读数 N = m(g+a) = {N} N，相当于 {kg} kg（{feel}）。
docTitle: 牛顿运动定律 · F = ma 是调出来的
:::
