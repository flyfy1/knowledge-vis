# 密度 / Density · BRIEF

- slug `density` · category `physics`（已注册的「物理与电路」，最近似）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation`（头部/语言切换/步骤骨架/令牌）+ `cell-structure`（6 步 id 约定）。独立评审：pending；自查：本目录 probe（`~/claude-night/probes/density-probe.js`）。
- 页面可见标识：provenance 规范未对 Claude 版本给出明确标识契约；页脚放了一行双语署名「由 Claude Sonnet 经 Mini Claude Code 构建」。不确定处留给协调者决定。
- 核心直觉：密度 = 每立方厘米里装多少质量；同种材料 m∝V，比值只由材料决定。

## 步骤五项

### 步骤 0 · 称一称
1. 已知：质量、体积的日常含义（页内首句即定义）。
2. 唯一问题：体积相同的两块，哪边质量大、大几倍？
3. 输入：左右材料、共同体积 V；求：两边质量 m=ρV、比值。
4. 操作与预期：换材料或拖 V，横梁实时倾向质量大的一边；V 变大时倾角不变（比例）但读数变大。
5. 适用条件：材料均匀实心；用表中常温常压典型密度。

### 步骤 1 · 越大越密？
1. 已知：上一步质量随材料变。
2. 唯一问题：同一材料切大切小，m/V 变吗？
3. 输入：材料、V；求：记录点的拟合斜率（过原点最小二乘 Σ(Vm)/ΣV²）。
4. 操作与预期：按「记录这个点」累积散点；点排成过原点直线，斜率≈该材料 ρ；换材料后别的材料的点保留；清空按钮清点与读数。
5. 适用条件：均匀材料；称量误差为模拟的 ±2%（确定性伪噪声，非实测）。

### 步骤 2 · 每格装多少
1. 已知：m 与 V 成正比。
2. 唯一问题：ρ=m/V 中 m、V 怎么算，单位怎么换？
3. 输入：材料、格数（体积）；求：m=ρV，ρ 的 g/cm³ 与 kg/m³。
4. 操作与预期：每格点数由 ρ 决定、格数代表体积；加格总质量线性增加，每格点数不变。
5. 适用条件：点只是质量记账（每点 0.25 g，取整），不是真原子。

### 步骤 3 · 浮还是沉
1. 已知：ρ 的含义。
2. 唯一问题：放进液体，凭什么判断浮沉？
3. 输入：液体、物体 ρ；求：浮/沉/悬浮、浸入比例 min(1,ρ物/ρ液)。
4. 操作与预期：松手后物体平滑移到平衡位置；拖 ρ 或换液体时位置随之改变；拿起按钮复位。
5. 适用条件：实心均匀、静止液体；空心物体用平均密度；浸入比例的物理原因在浮力页。

### 步骤 4 · 测石头
1. 已知：ρ=m/V，V 难量。
2. 唯一问题：不规则物体的体积怎么量？
3. 输入：物体质量（已称）；求：水面升高量=体积，ρ=m/ΔV，表中最接近的材料。
4. 操作与预期：放入水中后水面平滑升高 5 mL；取出回落；换物体时先复位。
5. 适用条件：物体沉入、不吸水不溶；量筒读数有误差（本页取理想值）。

### 步骤 5 · 收束
1. 已知：以上四步。2. 问题：用一句话说清密度。3. 输入无；复述定义/特性/用途。4. 三张回顾卡 + 模型实话 + 3 条站内深链。5. 同上各步条件。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 质量/体积 | 步骤 0 | 含多少物质（g，天平）/ 占多大空间（cm³） |
| 密度 ρ | 步骤 0 结论、步骤 1 | 每 cm³ 的质量 |
| 斜率 | 步骤 1 读数 | m–V 图上直线的陡度=m/V |
| kg/m³ | 步骤 2 | 1 g/cm³=1000 kg/m³ |
| 浸入比例 | 步骤 3 | 物体在液面下的那部分占总体积 |
| 排水法 | 步骤 4 | 水面升高的体积=物体体积 |

## 模拟与现实、模型失配
模拟：密度取 20 ℃、1 atm 典型值；称量误差用确定性正弦伪噪声（±2%）；点阵是记账示意；浮沉动画是缓动，不是流体力学求解。现实：密度随温度、杂质、气孔变化；水 4 ℃ 最密；真实浮沉有振荡与阻尼；量筒读数有视差。本页结论只覆盖实心均匀物体与静止液体。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer, a table of 17 materials in both units (sorted, checked for agreement and for floating or sinking), a table of the three forms of the formula and the conversions, questions.
Anchors: 0 formula, 1 any size, 2 units and mass, 3 float or sink, 4 displacement, 5 summary, 6 mixtures, 7 table, 8 questions. Shown in the order 0, 7, 1, 2, 4, 3, 6, 8, 5. Ids in app.js keep the numbers of the old edition.
The pine in the figures is 0.5 g/cm³ and the one in the textbook table 0.37; the page says so.
Sources opened: OpenStax University Physics 1, 14.1 (tables 14.1 and 14.2); Wikipedia: Density.
