# 经纬网 / Latitude & Longitude · BRIEF

- slug `latitude-longitude` · category `earth`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/latitude-longitude-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：与 `coordinate-plane`（平面 x-y）、`day-night-rotation`（自转昼夜）、`seasons-orbit`（直射点）互补；本页只讲球面角坐标、纬线尺度、投影变形、大圆、经度-时间。
- 不画海岸线（无外部数据），城市坐标为近似值。

## 步骤五项
### 0 · 两个角度
1 已知：地球是球。2 问题：两个数怎样定位任意一点？3 输入：城市/纬度/经度/视角经度；求点位置与所在纬线、经线。4 操作：选城市或拖滑杆，橙点沿球面移动、橙色弧线标出所在纬线和经线；转动视角看背面（背面时读数提示）；拖滑杆时城市选择退为「自己设定的点」。5 条件：球体近似。
### 1 · 越往北圈越小
1 已知：纬线。2 问题：1° 经度各纬度一样远吗？3 输入：纬度；求纬线周长 2πR cosφ、1° 经度 = 111.195·cosφ km、1° 纬度 111.2 km。4 操作：拖纬度，高亮圈缩小、cos 曲线上橙点同步。5 条件：R=6371 km 球。
### 2 · 剥橘子皮
1 已知：纬线周长随纬度变。2 问题：摊成矩形会拉伸哪里？3 输入：摊平程度 u、观察纬度；求拉伸倍数 (1−u)+u/cosφ（面积倍数同值）。4 操作：u=0 为橘子皮（正弦）形，拖到 100 变矩形，各纬度的橙色椭圆（球面同大圆）随之横向拉长，高纬度尤甚。5 条件：只比较这两种摊法。
### 3 · 走哪条路最近
1 已知：纬度经度。2 问题：最短路为何弯？3 输入：两城市；求大圆距离（haversine）与「按度数量」的粗略距离。4 操作：换城市，球面橙色圆弧与矩形地图上橙色曲线（大圆）及灰虚线（直线）同步更新；同城市给出零距离提示。5 条件：R=6371 km 球；忽略空管。
### 4 · 经度与时间
1 已知：自转 360°/24 h。2 问题：往东为何时间更早（晚）？3 输入：世界时 0–24 h、城市；求正午经线 (12−UTC)·15°、地方太阳时 = UTC + 经度/15。4 操作：拖世界时，白天夜晚分界在矩形地图上西移，橙色竖线是正午经线；读数给出所选城市的地方太阳时与昼夜。5 条件：春秋分假设、不含折射；时区与夏令时是人为规定。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清经纬网。3 无输入。4 三卡 + 模型实话 + 3 条深链（坐标系#step0、昼夜交替#step2、地球公转与四季#step1）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 纬度/纬线 | 步骤 0 | 离赤道的角度/纬度相同的点连成的圈 |
| 经度/经线/本初子午线 | 步骤 0 | 离本初子午线的角度/半圆/经过格林尼治的 0° 经线 |
| 大圆航线/半正矢 | 步骤 3 | 过两点和球心的平面截出的圆弧/算它长度的公式 |
| 地方太阳时 | 步骤 4 | 以太阳在头顶为正午的时间 |

## 模拟与现实、模型失配
球形地球；不画海岸线；城市近似坐标；等距矩形与橘子皮仅是两种投影；昼夜分界用春秋分简化；「按度数量」是教学反例而非真实做法。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../../../canvas-label-guard.js)（说明见 specs/canvas-label-guard.md），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The edition written on 2026-11-09 is the better lesson (both angles drawn from the Earth's centre, an exercise in reading coordinates, equal ground circles on two projections, a day played across the time line), so its text, figures and model are now the page. Everything above this section describes the earlier lesson, by Claude Sonnet.

Kept from the earlier lesson: great-circle distance against a straight line on the flat map, now a table for four city pairs. Dropped: the orange-peel (sinusoidal) slider; the two projections show the same stretch.
New: a direct answer (latitude first), examples with signs, special latitudes, degrees-minutes-seconds worked out, length of a degree at seven latitudes, questions (people search 'negative latitude', 'which way is latitude', 'angle of latitude').
Anchors: 0 two angles, 1 length of a degree, 2 flattening, 3 shortest route, 4 time, 5 summary, 6 reading coordinates, 7 questions. Shown in the order 0, 6, 1, 2, 3, 4, 7, 5 without step numbers.
Sources opened: NOAA facts on latitude and longitude, Google Maps help (order and format).

## 2026-12-23 Independent review of the merge (Claude Code, claude-opus-5-6; the reviewer did not do the merge)

Read: both languages against each other and against the model, and every readout of every control on the live site at 1280 and 390 px (no console errors, no overflow; the same text at both widths).
Corrected: "Quito (on the equator)" while the readout says 0.2° S; "0° N"; the Chinese text put every parallel's centre above the Earth's centre and made parallels shorter "towards the north" (both only true of the northern half); the heading asks what time it is in London and New York at noon in Beijing but only solar time was given (clock times added).
Recomputed without a difference: all four city pairs, seven degree lengths, 40.689° and 74.044°.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Orange peel pulled into a rectangle | restored in step 2 (peel.js); it now shows that the peel keeps area but slants shapes, which the two projections above do not teach |
| Choosing any two cities | restored in step 3; the table keeps four fixed pairs |
| "Every flat map trades off shape, area and distance" | restored in step 2 |
| Second opening paragraph repeated the definitions of the first | shortened to what is new: angles from the centre, parallels, meridians, the agreement on Greenwich |
| Distance worked out as degrees × 111.2 km | covered by the text under the city table |
