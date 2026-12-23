# 食物网 / Food Webs · BRIEF

- slug `food-web` · category `biology`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/food-web-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：`population-ecology`（两种群的捕食波动）、`population-growth`（K）不含网结构；本页含结构（读图/营养级/能量金字塔/毒物富集/级联/冗余），线接高中种群与能量金字塔。
- 核心直觉：能量沿箭头逐级剩十分之一；任一结点变化会沿网传开，食物越多越稳。

## 步骤五项
### 0 · 谁吃谁
1 已知：生物之间有吃与被吃。2 问题：怎么读食物网，能量往哪走？3 输入：选物种（下拉、点击图上结点、画布聚焦后左右方向键）；求吃谁、被谁吃、营养级（1+食物营养级平均）。4 操作：选中物种，青线=它吃的，橙线=吃它的。5 条件：虚构 8 种草地网。
### 1 · 能量金字塔
1 已知：营养级。2 问题：为何吃肉的比吃草的少得多？3 输入：传递效率 5–20%；求各层能量 10000·eff^(n−1)、能撑几层（≥5 kJ）。4 操作：拖效率，金字塔宽度（对数）与可支持层数同步变化，不足 5 kJ 的层变灰。5 条件：教学数字。
### 2 · 少了一个物种
1 已知：箭头关系。2 问题：移走一个物种其他怎么变？3 输入：要移走的物种；求 8 种生物的数量百分比时间序列（线性相互作用模型，欧拉 dt=0.05，T=150）。4 操作：「移走并运行」曲线逐步累积，<2% 视为消失；换物种或「恢复」清轨迹与读数；移走草则全部崩溃；不可见时暂停。5 条件：玩具模型，参数调到稳定（r 与平衡由代码计算且 probe 验证）。
### 3 · 毒物富集
1 已知：食物链。2 问题：微量毒物为何在顶级捕食者体内最浓？3 输入：放大倍数 1–10、生产者浓度；求 c·f^(n−1)，超过 100 的级别。4 操作：拖倍数，柱子按对数刻度逐级升高，越线变红。5 条件：仅对难降解难排出的物质，教学数字。
### 4 · 网比链稳
1 已知：级联。2 问题：同样移走一种，链和网哪个连带消失多？3 输入：结构（网/单线链）、物种（可累积移走多个）；求结构性灭绝集合（食物全无则消失）。4 操作：「移走」后红叉+灰色结点；切换结构读数同时给出另一种结构下的结果；「全部恢复」清空。5 条件：只含「有无食物」这一条规则。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清食物网。3 无输入。4 三卡 + 模型实话 + 3 条深链（光合作用#step1、种群增长#step3、种群生态学#step2）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 生产者/消费者/营养级 | 步骤 0 | 自己造养料/吃别的获能量/在食物链中的层位 |
| 能量传递效率 | 步骤 1 | 每上一级留下的能量比例 |
| 浓度/毒物富集 | 步骤 3 | 单位质量体内毒物量/逐级放大 |

## 模拟与现实、模型失配
虚构的 8 种生物；第 2 步为线性 LV 玩具模型（EFF=0.5，参数在 `page.js` 常量中），只表趋势；能量效率、危险线、倍数均教学数字；无分解者、杂食、竞争、疾病。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer on chain and web, arrows, a table of trophic levels, energy examples, questions.
Anchors 0 to 5 keep the subjects of the earlier lesson; 6 from the old edition, 7 examples, 8 questions.
Sources opened: OpenStax Biology 2e, 46.1 and 46.2; Wikipedia: Trophic cascade. Ids in app.js keep the numbers of the old edition.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss or fault | Now |
|---|---|
| Removing any species from the whole web, with numbers over time | restored as a lab in step 2, on this pond web (9 species, 13 arrows) with a new model: `NET`, `simulateWeb` and `netBalance` in model.js. Teaching parameters; feeding rates are worked out so that the complete web is in balance; under 1 % counts as gone |
| Removing algae in the chain and in the web | the chain keeps its three removals; the new lab can take out any of the 9 |
| Suggested sentence "without snails the zooplankton may even increase" | left out because the model shows the opposite (89 %): frogs decline, so nymphs are eaten less and take more zooplankton. The hint tells what the model shows |
| How many levels the energy can support | restored in the readout of step 1, with grey bars under 5 kJ |
| Starting concentration of the poison | restored as a third slider in step 3 |
| Mercury as an example | restored in step 3; source opened: US EPA, How People are Exposed to Mercury |
| Quiz answered in the paragraph above it | a new question that needs the web: all snails removed |
| zh: cascade "skips a level"; "上一级" for the level below | reworded: the change flips at every level; "下面那一级" |
| "Trophic level" used before it is explained | explained in the table of step 0 |
| Step 0 gave the arrow rule and both definitions twice | the second time cut |
| Small fish and frogs missing from the table of levels | added: level 3 in some chains, 4 in others |
| Average trophic level, readout of the other structure, multiplier slider, meadow species | left out because steps 6, 4 and 3 cover them and the pond has the same content |
