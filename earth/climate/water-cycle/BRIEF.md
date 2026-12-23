# BRIEF：水的循环（water-cycle）· 小学科学
- category `earth`，stage `primary`（已注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，记录不确定性）。
- 核心：蒸发（随温度指数增强）→ 上升冷却到露点凝结成云 → 水滴合并降水 → 径流/地下水回海；三水库模型里总量守恒并收敛到稳定值。

## 步骤（五必填项）
0. 太阳晒海。问题：气温越高蒸发越快吗？输入气温 0–40 ℃；观察：饱和水汽压曲线上的点、蒸发箭头数量；读数 es（Tetens 公式）与相对 20 ℃ 的倍数；适用：把蒸发强度正比于 es 是教学简化。
1. 凝结成云。问题：云底在哪个高度？输入地面气温、露点（露点不超过气温）；观察：气温线（每公里 −9.8 ℃）与露点线（−1.8 ℃）相交处出云；云底 = (T−Td)/8 km；相等时起雾；适用：上升的未饱和空气。
2. 降水。问题：云何时降雨？输入：加一份/五份水汽、重置；观察：云里水滴逐格积累，满 8 份降雨，累计降水量与次数；阈值示意；重置清零。
3. 回到海洋。问题：落到陆地的水多久回海？输入渗入比例、天数；观察：累计回海曲线，径流立即、地下水每天放 5%；与全径流虚线对比。
4. 整个循环。问题：总量变吗、各处稳定多少？输入：开始/暂停/重置、气温；观察：O/A/L 堆叠条（总量恒 1000）与 A、L 随天数曲线逼近解析稳定值（虚线）；动画 25 天/秒，可暂停，减弱动态直接跑到 300 天，隐藏停止。
5. 终章。问题：更暖时空气水量？输入气温；读数稳定时空气水量及相对 20 ℃ 的百分比；深链 particles-states#step0、climate-energy#step0、climate-feedback#step0（均已核对存在）。

## 新术语首现表
蒸发（步 0 定义）；饱和水汽压（步 0）；露点、云底（步 1 定义）；径流、地下水（步 3 定义）；水库（步 4 带口径）。

## 模拟设定 / 模型失配
三水库箱式模型，速率常数（ke20=0.004/天、kp=0.11/天、φ=0.3、kr=0.05/天）为教学示意，非观测；忽略冰雪、蒸腾、深层地下水；云底公式只对上升的未饱和空气。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (a drying puddle, a parcel pushed up a mountain, a droplet growing until it falls, four kinds of ground, one drop among five stores with real flows), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: the question of what warming does (now a table from this page's own formulas, and 7% per °C from NASA). Dropped: the three-store model with invented rates; the five stores use published flows.
New: a direct answer, the steps in order (people search 'what comes after evaporation', 'advection water cycle', 'surface flow'), the air's residence time worked out, yearly flows that balance, questions.
Anchors: 0 what it is and evaporation, 1 cloud, 2 rain, 3 after landing, 4 one drop and the whole cycle, 5 temperature, 6 where the water is, 7 questions, 8 summary. Shown in the order 0, 1, 2, 3, 4, 6, 5, 7, 8 without step numbers.
Sources opened: NOAA (steps; average precipitation 980 mm), NASA (7% per °C, nine days), a Penn State course page (413, 373, 113, 73, 40 and 12.7 thousand km³). Trenberth et al. 2007 itself could not be opened.

## 2026-12-23 Independent review of the merge (Claude Code, claude-opus-5-6; the reviewer did not do the merge)

Read: both languages against each other and against the model, and every readout of every control on the live site at 1280 and 390 px (no console errors, no overflow; the same text at both widths).
Corrected wording in readouts only: "filled A 1-litre bottle", "about < 1 cloud droplets", "1 drops simulated".
Recomputed without a difference: 9.5 days, 3232 years, 0.95 m, three quarters on the sea, saturation at five temperatures, drying times, fall speeds.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Three stores settling with temperature | restored in step 5 as one store, the air: start level and warming. The old model let rain rise as fast as vapour; now vapour +7% and rain +2% per degree. IPCC AR6 chapter 8 (1 to 3%) read in a search extract, the page itself refused the fetch |
| Dew point used without a definition; fog | both explained in step 1, fog also in the readout |
| "Reservoir" used before it was explained | explained in step 4, where it first appears |
| Quiz asked for the ten days printed just above it | replaced by a lake to work out |
| The list of steps appears in the opening, the table and one answer | left: the opening is the direct answer, the table adds where water moves, the answer covers a separate question |
