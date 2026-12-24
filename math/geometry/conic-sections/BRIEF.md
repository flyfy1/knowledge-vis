# 圆锥曲线 / Conic Sections · BRIEF

- slug `conic-sections` · category `math`（已注册）· stage `senior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/conic-sections-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：`parabola`（二次函数 y=ax²，初中，投篮）只讲函数；本页是母页（锥面截口、离心率、焦点、反射、判别式），重叠 < 25%。`gravity-orbits`（后续页）会引用 e 与轨道，本页不重讲。
- 核心直觉：一个圆锥四种切法；一个 e 连成一条线；两焦点距离和/差；反射性质；判别式分类。

## 步骤五项
### 0 · 四种切法
1 已知：圆锥。2 问题：切口形状由什么决定？3 输入：平面与轴夹角 φ（半顶角 α=30°）；求 e = cos φ/cos α、类型。4 操作：拖 φ，左图平面转动、橙色切口段随之变化，右图曲线由圆→椭圆→抛物线→双曲线（φ<30° 出现两支）。5 条件：平面不过顶点；截口大小不模拟。
### 1 · 离心率 e
1 已知：四种曲线。2 问题：有统一的数分清它们吗？3 输入：e 0–2.5、点 P 位置；求 |PF|、|PD|、比值。4 操作：拖 e 曲线连续变形，焦点与准线固定半通径 ℓ=1；拖 P 比值读数始终=e（由坐标算出，不是代入）；e=0 准线在无穷远。5 条件：ℓ=1 定尺度。
### 2 · 两个焦点
1 已知：e。2 问题：一根线两颗钉子怎样画椭圆？3 输入：a、c、P 位置；求 |PF₁|+|PF₂| 或 ||PF₁|−|PF₂||、b。4 操作：拖 P，轨迹点累积描出曲线；改 a/c 清轨迹；c<a 椭圆、c>a 双曲线、c≈a 退化提示；「清除轨迹」清点。5 条件：只画椭圆与双曲线右支。
### 3 · 反射的秘密
1 已知：焦点。2 问题：为何抛物面聚焦、椭圆一焦点到另一焦点？3 输入：镜面、光线参数、多条光线开关；求反射光到焦点的距离（隐式方程法线 + 反射公式）。4 操作：拖光线，绿色入射与橙色反射在镜面处折转，反射线穿过红色焦点，读数 miss≈0；多条光线全部汇聚。5 条件：理想镜面、二维。
### 4 · 从方程认曲线
1 已知：圆锥曲线族。2 问题：不画图怎么认方程？3 输入：A、B、C、E；求 Δ=B²−4AC、类型（圆/椭圆/抛物线/双曲线/退化）、行进方块算法画出的真实曲线。4 操作：拖系数，Δ 符号与图形同步；B≠0 曲线旋转；A、C 同取负无实曲线时提示；「恢复默认」回到单位圆。5 条件：仅含 y 的一次项。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清圆锥曲线。3 无输入。4 三卡 + 模型实话 + 3 条深链（二次函数与抛物线#step0、特征向量#step4、圆周角#step0）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 焦点/准线/离心率 | 步骤 1 | 定点/定直线/到焦点与到准线距离之比 e |
| 椭圆/双曲线定义 | 步骤 2 | 距离之和/之差的绝对值为定值 2a |
| 反射 | 步骤 3 | 入射角=反射角 |
| 判别式 | 步骤 4 | Δ=B²−4AC，符号判断曲线类型 |

## 模拟与现实、模型失配
截口形状按 e=cosφ/cosα 画，大小不模拟；反射用理想二维镜面；步骤 4 为一般二次方程的特例；退化情形只提示。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer with a table, four worked examples, questions. Naming a curve from its equation was a subject of the earlier lesson; its figure and model are new. The earlier one called every equation with a negative discriminant an ellipse, even when no point satisfies it, and every one with a positive discriminant a hyperbola, even when it is two crossing lines; the new one tells these cases apart.
Anchors: 0 cutting a cone, 1 eccentricity, 2 two foci, 3 reflection, 4 equation, 5 summary, 6 Dandelin spheres, 7 examples, 8 questions. Shown in the order 0, 6, 2, 1, 3, 4, 7, 8, 5. Ids in app.js keep the numbers of the old edition.
Sources opened: OpenStax Calculus 2, 7.5; Wikipedia: Conic section, Dandelin spheres; NASA planetary fact sheet.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss | Now |
|---|---|
| The x term of the general equation | restored in step 4 |
| Link from the two spheres to the string | restored in step 2 |
| Directrix used before it is explained | explained |
| Opening of step 2 repeated below | shortened |
