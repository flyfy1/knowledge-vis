# 地球公转与四季 / Earth's Orbit & the Seasons · BRIEF

- slug `seasons-orbit` · category `earth`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation`（昼夜页，本页是其「公转埋线」的续篇）+ `cell-structure`；自查：`~/claude-night/probes/seasons-orbit-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：`climate-energy` 第 0 步只讲一个纬度的入射角；本页是日期×纬度的几何（直射点、正午高度、昼长、倾角假设），重叠 < 30%，深链导向对方。
- 全页共享一个日期状态：任一步改日期，其他步的图与读数同步。

## 步骤五项
### 0 · 离得近就热？
1 已知：公转一圈一年。2 问题：北半球夏天地球离太阳最近吗？3 输入：日期；求日地距离 r = 1 − 0.0167cos(2π(N−2)/365.25) AU 与百万千米。4 操作：拖日期，橙点沿真实比例几乎正圆的轨道移动，下方放大纵轴的距离曲线上标记同步；播放让一年转（可见时才运行；减弱动态时每按一次前进约 1/4 年）。1 月初最近仍是北半球冬天。5 条件：近似公式。
### 1 · 斜着的地轴
1 已知：距离不是原因。2 问题：地轴斜着，公转时发生什么？3 输入：日期；求赤纬 δ = 23.44° sin(2π(N−79.5)/365.25)、哪个半球朝向太阳。4 操作：斜视轨道图，地球亮面朝向太阳、地轴方向始终不变（右倾），六月位于左侧时北半球朝向太阳；二分日读数相等。5 条件：近似 δ，忽略进动；斜视图纵向压扁。
### 2 · 正午太阳多高
1 已知：直射点纬度。2 问题：同一地点冬夏正午太阳一样高吗？3 输入：纬度 −90..90、日期；求 h = 90−|φ−δ|、sin h。4 操作：拖日期，太阳高度变化，光束落在地面的亮带（宽度 ∝ 1/sin h）随之变长；下方曲线标记同步。5 条件：只看正午几何，不含大气与热惯性。
### 3 · 昼有多长
1 已知：δ。2 问题：昼长怎样随纬度和日期变？3 输入：纬度、日期；求昼长 = 2 arccos(−tanφ tanδ)/15°，极昼极夜。4 操作：播放时实线逐步累积（visited 区间），改纬度重新累积；24 小时圆环的黄色弧随昼长伸缩。5 条件：几何昼长，不含折射。
### 4 · 没有倾斜会怎样
1 已知：昼长、正午高度。2 问题：倾角为 0 有四季吗？3 输入：假想倾角 ε 0–45°、日期；求北纬 40° 与南纬 40° 的正午高度范围与昼长范围。4 操作：ε 拖到 0 两条线持平，ε 增大摆动增大且两半球相反。5 条件：仅改倾角，轨道不变。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清四季。3 无输入。4 三卡 + 模型实话 + 3 条深链（昼夜交替#step4、气候能量账本#step0、昼夜交替#step2）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 公转/天文单位 | 步骤 0 | 绕太阳一圈 / 日地平均距离 |
| 地轴/直射点纬度（赤纬） | 步骤 1 | 假想转轴 / 太阳正在头顶的纬线 |
| 正午太阳高度 | 步骤 2 | 正午太阳离地平线的角度 |
| 昼长/极昼极夜 | 步骤 3 | 白天小时数 / 太阳整天不落或不出 |

## 模拟与现实、模型失配
δ 与日地距离用近似公式（二分点可能差一两天）；不含大气折射与热惯性；斜视轨道图为示意，步骤 0 的轨道为真实比例；第 4 步的「假如」只改倾角。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. Both editions have the same six steps; the one written on 2026-11-09 is the better lesson (Sun position from the Astronomical Almanac's low-precision formulas instead of a sine, one date shared by the whole page, daily mean sunlight at 40° N and 40° S side by side), so its text, figures and model are now the page, and every anchor keeps its subject. Everything above this section describes the earlier lesson, by Claude Sonnet.

New: a direct answer that leads with the tilt (people search 'how many degrees does the earth tilt', 'earth's axis'), solstices and equinoxes, New York worked out (72.7°, 25.9°, 2.2 and 3.2 times), day length at seven latitudes, tilts of other planets and the 41,000-year cycle, questions (step 6).
Sources opened: NASA on Milankovitch cycles (22.1° to 24.5°, 41,000 years, perihelion about 3 January), the NASA planetary fact sheet (tilts), NASA Space Place (cause of the tilt).

## 2026-12-23 Independent review of the merge (Claude Code, claude-opus-5-6; the reviewer did not do the merge)

Read: both languages against each other and against the model, and every readout of every control on the live site at 1280 and 390 px (no console errors, no overflow; the same text at both widths).
Corrected: the 2026 aphelion is on July 6 (17:30 UTC, EarthSky and others citing the US Naval Observatory), not July 5 as the low-precision model gives; text and scope note say so.
Recomputed without a difference: solstice and equinox dates, 72.7° and 25.9°, 2.2 and 3.2 times, day length at eight latitudes, planet tilts and season lengths.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Astronomical unit | restored in step 0 |
| Second paragraph asked the question already answered | reworded |
