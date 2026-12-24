# 化学方程式配平 / Balancing Chemical Equations · BRIEF

- slug `equation-balancing` · category `chemistry`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/equation-balancing-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：`mass-conservation` 第 2 步有「改系数看原子数/天平」的机制，本页不重讲守恒本身，而是做配平方法：元素顺序（步骤 1）、奇偶用最小公倍数（步骤 2）、最简整数比（步骤 3）、8 个反应的练习与完成清单（步骤 4）。重叠估计 < 50%，作为「质量守恒的应用页」保留。
- 核心直觉：每种原子一杆小天平，调系数把所有天平调平，再约成最简整数比。

## 步骤五项
### 0 · 为什么要配平
1 已知：原子不会凭空增减（守恒页）。2 问题：H₂ + O₂ → H₂O 为什么不对？3 输入：3 个系数 1–6；求每元素左右原子数。4 操作：拖系数，H、O 两杆天平横梁倾斜并变色，调到 2、1、2 全绿。5 条件：只改系数不改下标；理想完全反应。
### 1 · 从哪个元素下手
1 已知：杆天平读法。2 问题：多元素不平时先配谁？3 输入：阶段 0–3（CH₄+O₂→CO₂+H₂O）；求各阶段系数与哪杆被调平。4 操作：滑杆从起点→碳→氢→氧，三杆依次变绿。5 条件：经验顺序，非唯一。
### 2 · 奇数对偶数
1 已知：lcm 概念。2 问题：Fe + O₂ → Fe₂O₃ 氧 2 与 3 怎么办？3 输入：3 个系数 1–8；求配平并最简（4、3、2）。4 操作：拖系数；「给个提示」按最小整数解告诉下一个该改的系数（穷举至 12）；重置设回 1 并清提示。5 条件：正整数系数。
### 3 · 最简整数比
1 已知：配平给出比例。2 问题：4 : 2 : 4 也平为何写 2 : 1 : 2？3 输入：倍数 k 1–4；求原子数与 gcd。4 操作：拖 k，两侧同比放大始终平衡，k>1 时提示可约简。5 条件：正整数、无半分子。
### 4 · 自己试试
1 已知：前三步方法。2 问题：陌生反应如何配平？3 输入：5 个反应（氨合成、丙烷燃烧、氯酸钾分解、铝+盐酸、镁燃烧）、系数；求平衡且最简则计入清单。4 操作：换反应时系数重置为 1，清单保留；「系数全设为 1」只重置系数。5 条件：简单反应；复杂氧化还原不在范围。
### 5 · 收束
1 已知：以上四步。2 问题：一句话说清配平。3 无输入。4 三卡 + 模型实话 + 3 条深链（质量守恒#step2、分子与原子#step4、化学平衡#step0）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 化学方程式/反应物/生成物 | 步骤 0 | 化学式加箭头；箭头左/右 |
| 系数 vs 下标 | 步骤 0 | 分子个数（1 省略）vs 一个分子里的原子数 |
| 最小公倍数 | 步骤 2 | 2 与 3 的公共倍数里最小的 6 |
| 最简整数比 | 步骤 3 | 系数没有大于 1 的公因数 |

## 模拟与现实、模型失配
全部按理想完全反应；不讨论能否发生、速率、可逆；只数原子，不含电荷与状态符号；提示由穷举到系数 12 得出。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (molecule pictures over the scales, a wrong subscript shown next to a coefficient, halves, one equation per element), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: iron and oxygen with the lowest common multiple, now a table. Dropped: the multiplier k (the buttons for doubling and reducing cover it) and three of its practice reactions.
New: a direct answer, five steps, a table of balanced equations people look up, questions (mass against number, fractions, ionic equations).
Anchors: 0 how to, 1 which element first, 2 odd counts, 3 algebra and lowest ratio, 4 practice, 5 summary, 6 coefficients only, 7 reference and questions. Shown in the order 0, 6, 1, 2, 3, 4, 7, 5 without step numbers.
Source opened: OpenStax Chemistry 2e, 4.1 (definition, subscripts, ethane with 7/2). Every equation in the table is parsed and counted in tests/core.cjs.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Opening solved the first lab | opening uses hydrogen and chlorine |
| Coefficient, subscript and half molecules used before they are explained | explained in the opening and the five steps |
| Quiz 1 answered just above it | sentence cut |
| Fe + O₂ lab of the earlier lesson | covered by the table and the potassium chlorate task |
