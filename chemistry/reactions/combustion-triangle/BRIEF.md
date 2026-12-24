# 燃烧三要素 / The Fire Triangle · BRIEF

- slug `combustion-triangle` · category `chemistry`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/combustion-triangle-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：与 `mass-conservation`（燃烧中的质量账）、`reaction-rates`（表面积/温度）互补；本页只讲三要素与灭火原理，深链导向对方。
- 核心直觉：可燃物、氧气、温度（着火点）三条腿缺一不可；灭火=抽掉一条腿。

## 步骤五项
### 0 · 三条腿
1 已知：火会烧。2 问题：火至少需要哪些东西同时存在？3 输入：三个开关；求 burns=fuel∧air∧heat 与缺少项。4 操作：关任一开关，对应三角形一条边变灰、火焰消失；全开火焰出现。5 条件：简化三角模型（不含链式反应）。
### 1 · 罩住蜡烛
1 已知：空气含氧约 21%。2 问题：为什么罩子里的蜡烛会灭、罩子大小有关吗？3 输入：罩子体积 200–2000 mL；求 O₂ 比例 21%−1 mL/s·t/V、熄灭时刻 t=0.05V。4 操作：「盖上罩子」后曲线（实线累积、虚线预测）下降，火焰随比例缩小，低于 16% 熄灭；「揭开」清零；改罩子体积同样清零；不可见时循环停止。5 条件：教学数值（1 mL/s、16%），忽略 CO₂ 与温度。
### 2 · 着火点
1 已知：温度概念。2 问题：多高会着火、各物质一样吗？3 输入：物质（5 种）、加热温度、是否有氧气；求 T≥着火点∧有氧。4 操作：拖温度，温度线越过条形图的物质变橙，所选物质需有氧气才起火。5 条件：着火点为近似值，不是安全阈值。
### 3 · 怎么灭火
1 已知：三要素。2 问题：各灭火法抽掉了哪条腿、管用吗？3 输入：火场（4 种）、方法（4 种）；求结果（灭/不管用/危险）与被抽掉的腿。4 操作：选火场按各方法，灭火时一条边变灰且火焰消失；油锅浇水火焰变大变红并警告；「重新点火」清结果。5 条件：只列 4×4；真实灭火要考虑安全与火源类型。
### 4 · 烧得多快
1 已知：反应速率与接触有关。2 问题：木头劈碎为何烧得更快？3 输入：k（切成 k³ 块）、通风倍数；求表面积×k、烧完时间 60/(k·a)、剩余质量。4 操作：「点火」后格子变黑、剩余质量曲线下降，灰线为 k=1 参照；改 k/通风清零；「复原」清零。5 条件：教学模型；细粉悬浮可爆炸，勿尝试。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清三要素。3 无输入。4 三卡 + 模型实话 + 3 条深链（反应速率#step3、反应速率#step2、质量守恒#step4）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 燃烧 | 步骤 0 | 可燃物与氧气发生的剧烈发光放热反应 |
| 着火点 | 步骤 0、2 | 开始燃烧所需的最低温度 |
| 化学计量/体积分数 | 步骤 1 | 氧气约占空气体积的 21% |
| 表面积 | 步骤 4 | 总接触面积，切成 k³ 块为原来的 k 倍 |

## 模拟与现实、模型失配
所有数值为教学近似（着火点、16% 熄火线、1 mL/s 耗氧、60/(k·a) 烧完时间）；火焰是示意动画；三角模型省略链式反应；真实灭火需考虑安全，请勿模仿。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (one heat-budget model explains lighting, the candle and putting out; textbook phosphorus experiment), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: the three switches on the triangle (step 0), ignition points of several substances (now a table, step 2), and fires against methods (now a table, step 3). New: a direct answer first, the match worked by hand (3.3 s), the oxygen left in the jar (160 of 210 mL), the two extra conditions for a dust explosion, questions (step 6).
Anchors: 0 the three sides, 1 candle in a jar, 2 lighting and ignition points, 3 putting out, 4 chopping, 5 summary, 6 questions. The edition had 1 and 2 the other way round; the page shows 0, 2, 1, 3, 4, 6, 5, without step numbers.
Corrected on the way: chopped wood plus a flame does not explode by itself (dust must be dispersed and confined); a real fire can relight from embers; 'the oxygen is used up' answered plainly.
Sources opened: OSHA portable extinguishers (elements, classes, no water on liquids or live equipment, CO2 and embers), OSHA SHIB 07-31-2005 (explosion pentagon), Engineering Toolbox (ignition temperatures), US Fire Administration (cover the pan), NSTA blog (candle could not be relit below about 17% oxygen). The 16% extinction line, 40/240 °C for phosphorus and the Chinese fire classes come from the earlier texts and general knowledge, not from a source opened today.

## 2026-12-23 Independent review of the merge (Claude Code, claude-opus-5-6; the reviewer did not do the merge)

Read: both languages against each other and against the model, and every readout of every control on the live site at 1280 and 390 px (no console errors, no overflow; the same text at both widths).
Fire safety, checked against sources opened today: US Fire Administration pictograph 34 (slide the lid over the pan, turn off the burner), London Fire Brigade (do not tackle a pan fire; heat off only if safe; leave), OSHA on extinguishers and on fight or flee, North Wales Fire and Rescue (UK classes), GB 50140-2005 clause 3.1.2 (Chinese classes A to E; that F was added in GB/T 4968-2008 was read only in a search excerpt).
Corrected: the English page did not say that Class C means burning gas in Europe and China, which makes the US advice "Class C for electrical" dangerous elsewhere (now a table of classes by country); dry chemical works mainly by breaking the chain reaction, not by removing oxygen; quiz and table gave lid and burner in opposite orders; the lid must stay on until the pan is cold; "bigger than a wastebasket" was not what OSHA says; services disagree on tackling a pan fire, now said.
Also corrected: copper at 20 °C was called hot; oxygen under a lid was "used up" (the page itself shows it is not); Chinese "多了 n³ 倍" for n³ times; "1 pieces".
Recomputed without a difference: the 3.3 s match, 388 °C, 16% line, burn-out times, ignition points against the Engineering Toolbox table.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Choose a fire and a way to fight it | restored in step 3 (fires.js), with the outcomes rewritten. The old lab called CO2 on burning oil and on a campfire a success; OSHA warns against CO2 on fryer fires, and embers reignite |
| Definition of burning | restored in step 0 |
| Fire class letters and "chain reaction" before they were explained | the table now says what the label must cover |
| Ignition-point heater, ventilation slider | covered by the phosphorus lab and the oxygen switch |
