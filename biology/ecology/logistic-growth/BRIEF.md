# BRIEF：种群增长（population-growth）· 高中数学/生物

## 定位
- slug `population-growth`，category `math`，stage `senior`。受众：高中生 + 自学者。（分工注记：本页以数学模型为主角，生物只是情境；category 取 math，tags 带生物味，终章与 exp-log 互链。）
- 核心直觉一句话：**没有天花板时种群按倍数狂奔（指数），有了容纳量 K，越接近 K 涨得越慢——曲线被压成 S 形；K 不是墙，是「越挤越难生」的渐近线。**
- 前置：exp-log（指数与对数）；页面自足，一句回收「指数增长」即可。
- 2D，5–6 步，双语，曲线与读数由离散模拟实算。

## 模型假设与失配（必须明示）
- 用离散逻辑斯蒂迭代 N(t+1) = N(t) + r·N(t)·(1 − N(t)/K)；明示：r 过大时离散模型会出现振荡甚至混沌（本页 r 量程钳在不振荡区，并在第 4 步如实展示「r 调过头会怎样」作为边界诚实点，而不是藏起来）。
- 细菌/酵母情境为示意数据，非真实实验曲线；读数均为模拟值并标注。

## 步骤（id 0 起）
0. **翻倍的狂奔**：细菌每代翻倍，点「下一代」逐代生成，数量读数与柱高同步；先猜第 10 代多少再揭晓（实算 2^10）。结论：指数增长快得反直觉。
1. **换成增长率 r**：连续曲线版指数增长，r 滑杆（0.1–1.5），曲线与翻倍时间读数（ln2/r 实算）同步；与 exp-log 页互链一句。结论：r 定陡缓。
2. **世界装不下**：引入 K（食物/空间上限），同 r 同起点，逻辑斯蒂曲线与指数曲线同图对照，分叉点肉眼可见；每代实际增长率读数（r·(1−N/K) 实算）随 N 逼近 K 而下降。结论：S 形来自「越挤越难生」。
3. **K 是渐近线不是墙**：拖 K 大小、起点 N₀ 放在 K 上方（超载起步→数量回落到 K），验证两个方向都趋近 K。结论：K 是吸引子。
4. **r 调过头**：把 r 推过本页安全区（单独的「越界实验」开关），出现 overshoot 振荡甚至崩盘，明示这正是离散模型的边界、真实种群调控更复杂。结论：模型有适用范围（呼应全站模型边界传统）。
5. **终章**：复述 + 深链 exp-log#step（指数底图）、chemical-equilibrium#step2（同为「自我刹车」的系统直觉，可选链）；模型边界一句。

## 纯函数与实算红线
- 每代数量、实际增长率、翻倍时间由迭代与公式实算；对照曲线同源同参，禁止手绘 S 形冒充模拟。
- 参数常量集中，build-report 列明 r 安全区钳制依据。

## 技术与自检
- 四件套骨架；曲线 canvas 绘制 + 读数面板；390px 无溢出、console 零错误、node --check 过；探针断言：N₀<K 时单调趋近 K 且不过冲（安全区内）、N₀>K 时回落、翻倍时间与公式一致。build-report.md 入页面目录。

## 注册建议（Alberto 执行）
- title zh「种群增长 · S 形曲线从哪来」/ en "Population Growth · Where the S-Curve Comes From"；tags：指数增长 / Exponential Growth、逻辑斯蒂 / Logistic、容纳量 K / Carrying Capacity；category math，stage senior。
- CONCEPT-MAP 拟行：#step2 逻辑斯蒂与 K、#step3 K 是吸引子。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (growth per individual as the thread, a fit to real yeast data, a cobweb), so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

Kept from the earlier lesson: its links to bread, language change and dynasties, and its anchors. Dropped: the readout of the Lyapunov exponent and the crash above r = 3 (the slider now ends at 2.9).
New: S-curve against J-curve in a table, both models worked out at 6 and 12 hours, the phases of an S-curve in per cent, questions (overshoot, falling rate, world population).
Anchors: 0 doubling, 1 rate, 2 carrying capacity, 3 above K, 4 high r, 5 summary, 6 fastest at K/2, 7 yeast, 8 S and J, 9 questions. Shown in the order 8, 0, 1, 2, 6, 3, 7, 4, 9, 5.
Source opened: OpenStax Biology 2e, 45.3 (definitions, yeast, wild populations around K). The yeast data and the cod closure of 1992 were checked when the edition was written, not again.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Pushing r until the model breaks | restored in step 4: slider to 3.1, a status and a mark at the negative generation |
| Same letter r, two meanings | restored in step 4 |
| When the jumps are an artefact and when they are real | restored in step 4; the blowfly experiments are left out because no source was opened |
| Worked example used the formula before giving it | formula now stands in the example |
| Inflection point in the phase table before it is explained | explained in the table cell |
