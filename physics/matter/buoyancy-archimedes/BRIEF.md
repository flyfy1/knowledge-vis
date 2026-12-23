# 浮力与阿基米德 / Buoyancy & Archimedes · BRIEF

- slug `buoyancy-archimedes` · category `physics`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/buoyancy-archimedes-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 分工：与 `density`（浮沉的密度比较）、`pressure`（p=ρgh）互补；本页讲力与排开体积，不重讲密度定义。

## 步骤五项
### 0 · 秤的读数掉了
1 已知：重力、弹簧秤读数的日常含义。2 问题：物体浸入水里，读数为何变小？3 输入：物体（铝 200 cm³/铁 100 cm³）、放下深度 z；求 V排、F浮=ρ水·g·V排、读数=W−F浮。4 操作：拖 z，方块沉入水中，弹簧缩短、读数下降；全浸后继续拖不再变；「拿出水面」归零。5 条件：物体密度大于水且沉入、水静止；g=9.8。
### 1 · 排开的水
1 已知：浮力使读数变小。2 问题：浮力等于什么？3 输入：物体、z；求读数减少量 d（含 ±1% 模拟称量误差）与桶里排开水重 ρ水·g·V排。4 操作：拖 z，桶里水位升高，两根柱子同步增高且几乎等高；复位清桶。5 条件：溢水杯初始满水；模拟误差为确定性抖动，不是实测。
### 2 · 深度还是体积
1 已知：F浮∝V排。2 问题：浮力与浸入深度有关吗？3 输入：方块大小（100/200/400 cm³）、液体、z；求 F浮(z) 折线。4 操作：拖 z，橙点沿折线上升，至方块全浸没后水平；换液体平台按 ρ 比例抬高；换大小则平台高度按体积变。5 条件：刚性方块、不可压缩液体。
### 3 · 浮沉的力
1 已知：F浮 公式。2 问题：松手后浮还是沉由哪两个力比较决定？3 输入：液体、ρ物（体积固定 200 cm³）；求 W、F浮 最大值、平衡姿态。4 操作：松手后物体缓缓移动，青色向上箭头随浸入变长；浮着时两箭头等长，沉底时向上箭头更短并给出缸底支持力；拿起复位。5 条件：实心均匀、静止液体；箭头比例尺相同。
### 4 · 钢船为何浮
1 已知：平均密度概念（见密度页）。2 问题：钢比水重，钢船为何浮？3 输入：船壳体积 V、货物质量；求总质量、平均密度、最多可排水质量 1000·V、吃水比例。4 操作：拖 V 变大船升高，加货物船下沉，超载沉没；复位回默认并清读数。5 条件：长方体壳、不进水、忽略钢体积、静水。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清阿基米德原理。3 无输入。4 三卡 + 模型实话 + 3 条深链（压强#step2、密度#step3、密度#step4）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 浮力 | 步骤 0 | 水给浸入物体的向上托力（N） |
| 排开的水 | 步骤 1 | 物体占去位置而溢出的水 |
| 排开体积 V排 | 步骤 2 | 浸在液面下的那部分体积 |
| 平均密度 | 步骤 4 | 总质量 ÷ 船壳围出的总体积 |

## 模拟与现实、模型失配
g=9.8，水 1000、盐水 1030、植物油 920 kg/m³；称量误差为 ±1% 的确定性正弦抖动，不是实测。动画是缓动，不是流体力学；真实浮沉有振荡、阻力、表面张力。船模型为长方体壳，不含稳性、浪、重心。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer, the aluminium block worked out, a table of how much of six floating or sinking pairs is under the surface, direct answers, questions.
Anchors: 0 what it is, 1 Archimedes' principle, 2 cause and depth, 3 float or sink, 4 steel ships, 5 summary, 6 hydrometer, 7 questions. Ids in app.js keep the numbers of the old edition.
Sources opened: OpenStax University Physics 1, 14.1 and 14.4.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss or fault | Now |
|---|---|
| Overflow can with a partly sunk object | restored in step 1: slider for the part under water; the plot now runs over the volume under water |
| Choice of liquid in the depth graph | restored in step 2 |
| Why a light object rises when it is let go | restored in the readout of step 3 |
| Link to measuring density by displacement | restored |
| V displaced, ρ and g unexplained at the first formula; units changed without a word in the example; other symbols in the table; the depth answer given four times | corrected |
| Iron on the spring scale, ship of 800 kg, bars of mass against displaced water | covered by steps 1 and 4 |
| Simulated weighing error of 1% | left out: it only blurred the equality |
