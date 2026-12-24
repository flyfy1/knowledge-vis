# BRIEF：狭义相对论（relativity）· Special Relativity
- category `physics`，stage `university`（均已在 pages.config.js 注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure + water-cycle；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，此处存疑，仅记录）。
- 去重：站内无相对论页；doppler-effect 讲频率变化，cosmology-expansion 讲宇宙膨胀，不重合。
- 核心直觉：光速不变 → 时间膨胀 γ、时空图与洛伦兹变换、同时性相对、缪子证据、速度合成 (v+w)/(1+vw)、动能 (γ−1)mc² 发散。

## 步骤（每步五必填项：已知 / 唯一问题 / 输入与求量 / 控件与预期观察 / 适用条件）
0. **光钟**
   - 已知：光速是常数。
   - 唯一问题：光速对所有观察者相同时，时间会怎样？
   - 输入与求量：输入 β（0–0.99）；求 γ、走时速率。
   - 控件操作与预期观察：拖 β：光路径斜线更倾斜更长；β=0.99 时 γ≈7.09。
   - 适用条件：理想光钟，结论对一切钟成立。
1. **时空图**
   - 已知：γ。
   - 唯一问题：不同观察者如何给同一事件标坐标？
   - 输入与求量：输入 β、事件 B（x −3…3，ct 0…4.5）；求 (x′, ct′)、间隔与类型。
   - 控件操作与预期观察：拖 β：青色轴向光线并拢，光线始终 45°；间隔不变。
   - 适用条件：1+1 维，c=1。
2. **同时性**
   - 已知：时空图。
   - 唯一问题：同时的两件事对运动者还同时吗？
   - 输入与求量：输入 β；E₁(−2,0)、E₂(2,0)；求 ct′ 读数与先后。
   - 控件操作与预期观察：拖 β：同时线倾斜，Δct′=−4γβ，右边 E₂ 先。
   - 适用条件：类空分隔，不引起因果矛盾。
3. **缪子的寿命**
   - 已知：时间膨胀。
   - 唯一问题：缪子寿命 2.2 μs 怎能飞到地面？
   - 输入与求量：输入 β（0.5–0.995）；15 km；求存活概率有/无相对论。
   - 控件操作与预期观察：拖 β：红条沉底，绿条保留；缪子系路程缩为 15/γ km。
   - 适用条件：单一速度示意，不含能量损失。
4. **速度合成**
   - 已知：光速不变。
   - 唯一问题：怎样合成两个速度？
   - 输入与求量：输入 v、w（0–1）；求朴素和与 (v+w)/(1+vw)。
   - 控件操作与预期观察：朴素和超过 1 标红；w=1 时 u 恒为 1；v=w=0.05 几乎无差别。
   - 适用条件：共线速度。
5. **能量与光速**
   - 已知：γ。
   - 唯一问题：把粒子加速到光速要多少能量？
   - 输入与求量：输入 β（0–0.99）；求经典 ½β²、相对论 γ−1 与电子 MeV。
   - 控件操作与预期观察：拖 β：橙点陡升；0.99 时 6.089 mc²；终章含回顾与 3 条互链。
   - 适用条件：有质量粒子；静止能量 0.511 MeV（电子）。

## 新术语首次出现表
| 术语 | 首现步 | 就近口径 |
|---|---|---|
| β / γ | 0 | 速度占光速比例 / 洛伦兹因子 1/√(1−β²) |
| 光钟 | 0 | 两镜之间弹光的钟 |
| 事件 / 时空图 | 1 | 时空中的一点 / x–ct 图 |
| 洛伦兹变换 | 1 | x′=γ(x−βct)，ct′=γ(ct−βx) |
| 间隔 | 1 | ct²−x²，所有观察者相同 |
| 类时 / 类空 | 1 | 间隔 >0 / <0 |
| 长度收缩 | 3 | L₀/γ |

## 模拟设定与模型失配
狭义相对论教学模型：1+1 维、惯性观察者、c=1；缪子数值用 15 km、τ=2.197 μs，不含大气能量损失与速度分布；探针独立核对 γ、洛伦兹变换手算值 (0.25, 2.25)、间隔不变、速度合成、同时性差 −4γβ、缪子存活公式与动能 6.089 mc²。

## 技术
纯静态零依赖；读数全部由 app.js 中的纯函数按当前参数实时计算（探针独立手算核对）；中英文字典键集一致；canvas 文字经 t()；DPR/resize 幂等；播放类控件可重放、减弱动态时直接显示终态、页面隐藏时停止。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：第 0 步两个时钟标注窄屏不再相撞；第 1、2 步 x/x′、ct′、B 标注避让；运动系同时线改为图下图例；第 3 步说明放不下时换行，短条上的数值改为浅色；窄屏第 3 步画布加高。 依据 specs/reviews/canvas-text-survey-20261109.md 的复查，修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 covers everything in the earlier lesson and adds the twins and a movable event in the diagram, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer with the two postulates, 60 minutes at 0.8c worked out, a table of the factor for eight speeds, an airliner's clock, direct answers for the twins and for 0.6c plus 0.6c, questions.
Changed: the GPS note now gives both parts (7 microseconds a day slow from speed, 45 fast from weaker gravity, 38 fast together); it named only the first. The readout of the twins says what the traveller reckons, not what the traveller sees: what is seen also contains the Doppler effect. One tick of the resting clock is shown with three decimals like the moving one.
Anchors: 0 light clock, 1 spacetime diagram, 2 simultaneity, 3 muons, 4 adding speeds, 5 energy, 6 twins, 7 summary, 8 table, 9 questions. Shown in the order 0, 8, 1, 2, 3, 6, 4, 5, 9, 7. Ids in app.js keep the numbers of the old edition.
Sources opened: OpenStax University Physics 3, 5.1 (postulates) and 5.3 (time dilation, muon at 0.95c, twins, Hafele and Keating); Ohio State University, Astronomy 162 (GPS). The rows of the table are checked against the model in tests/core.cjs.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Why a clock error becomes a distance error (300 m per µs) | restored in the GPS example |
| Speed addition and twin answers given twice | second copy cut |
| Column on the shrinking ruler before length contraction is explained | left as it is: the column heading says what it shows, and step 3 explains it |
