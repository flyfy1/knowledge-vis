# 等高线 / Contour Lines · BRIEF

- slug `contour-lines` · category `earth`（已注册）· stage `junior`
- Built-By: Claude Sonnet（Mini Claude Code 执行）· 模板页：`day-night-rotation` + `cell-structure`；自查：`~/claude-night/probes/contour-lines-probe.js`；独立评审 pending。
- 页面可见标识：provenance 规范对 Claude 版本无明确契约，页脚放双语署名一行；不确定处留给协调者。
- 去重：与 `geology-plate-tectonics`（边界证据）、`space-diagonal`/三视图（投影）无重叠；OUTLINE 线：接三视图（三维→二维投影家族）。
- 核心直觉：水平面切山，切口俯视是等高线；疏密看陡缓；垂直于等高线是水流方向。

## 步骤五项
### 0 · 切开的山
1 已知：地图上有一圈圈线。2 问题：等高线怎么来的？3 输入：切面高度 0–130 m；求每 10 m 一条等高线（由 72×72 栅格线性插值的行进方块算法）。4 操作：拖高度，上图水平线上升并在山体剖面上标出交点，下图等高线依次出现并留存，当前一刀橙色高亮；「切面放回地面」清空。5 条件：虚构地形，等高距 10 m。
### 1 · 疏密看陡缓
1 已知：等高线与等高距。2 问题：为什么挤在一起就陡？3 输入：探测点 (x, y)；求梯度（中心差分）、坡度 atan(|∇h|/1000 m)、相邻线水平距离 = 等高距/坡度。4 操作：移动探测点，粉色箭头指上坡，青色双箭头长度 = 相邻等高线间距，读数给出坡度分档（<5°缓、5–12°中、>12°陡）。5 条件：局部近似平行；地图宽 1000 m。
### 2 · 间距与细节
1 已知：坡度。2 问题：等高距大小会漏掉什么？3 输入：地形（山丘/山脊/双峰鞍部/盆地）、等高距 5–50 m；求线条数、小起伏是否消失（等高线是否落在特征起伏区间内的函数判定）。4 操作：拖等高距，线条疏密变化，小山包/较矮山峰在大等高距下消失并提示。5 条件：虚构函数地形。
### 3 · 水往哪流
1 已知：坡度最陡方向 = 梯度方向。2 问题：水沿什么方向流？3 输入：地形、水滴位置；求固定步长（0.004）沿 −∇h 的路径、终点是出界还是低洼。4 操作：「放水」路径逐步伸长，每步垂直于等高线；盆地中水停在中心低洼；换地形或位置清除路径；「清除水流」同理。5 条件：不含渗透与水量。
### 4 · 走一条路线
1 已知：等高线与剖面。2 问题：一路累计要爬多少米？3 输入：方向 −80°..80°、长度、走到哪里 0–100%；求剖面、累计上坡/下坡、穿过等高线数。4 操作：拖进度，圆点沿路线移动，剖面实线累积、黄点标出每次穿线；改方向/长度重算。5 条件：直线路线，边界截断；160 点采样。
### 5 · 收束
1 已知：前四步。2 问题：一句话说清等高线。3 无输入。4 三卡 + 模型实话 + 3 条深链（导数#step0、梯度下降#step0、坐标系#step0）。5 同各步。

## 新术语首次出现表
| 术语 | 首现 | 当场解释 |
|---|---|---|
| 等高线/等高距 | 步骤 0 / 步骤 2 | 同一海拔的点连成的线/相邻两线的海拔差 |
| 坡度 | 步骤 1 | 坡面与水平面的夹角 |
| 剖面 | 步骤 0、4 | 沿一条线切开看到的海拔起伏 |

## 模拟与现实、模型失配
地形为虚构光滑函数；等高线由栅格插值画出略有锯齿；水流为固定步长梯度下降；无悬崖等不连续。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

Search Console, 2026-12-10 to 12-22: 151 impressions on the English page, average position 14.6, no clicks; 107 for "contour line", 20 for "contour lines".
Title, description and first heading use the search term (titleKey is docTitle). Step 0 opens with a definition and a table of patterns; steps 6 (worked examples) and 7 (Q&A) are new.
Numbers: 50/5 = 10 m; 2 cm at 1:25,000 is 500 m, 50/500 = 10% = 5.7 degrees; the step 1 opening probe reads 83.5 m, gap 39.9 m, 14.07 degrees in app.js. Link out: the-best-under-constraints#ch2, which already links here.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6)

Recomputed: 500 m and 10% = 5.7 degrees, 134 m, 84 m / 40 m / 14 degrees at step 1. Corrected: step 2 said that a bump lower than one interval cannot be drawn, but in the lab the 22 m knoll (top about 36 m) still shows at 25, 30 and 35 m because a line crosses it. Added: the side view of step 0 misses the knoll. Link target the-best-under-constraints#ch2 is about contours and tangency, as promised.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Moved: the landform lab (summit, ridge, valley, saddle, basin on one map, with a 3-D view and a cut), now the second half of step 2, as landforms.js. The table in step 0 lists these patterns, but none of the four terrains here showed a valley, and nothing showed the ground along a cut.
Not borrowed: flooding the hill (the slicing plane does the same), reading a height between two lines (example 3), the profile step (steps 1 and 4) and the raindrops (step 3).

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

No error found. The five landforms were recomputed on a 1001 x 1001 grid from hillB() in landforms.js: summits 199 m and 134.5 m, each in its own 80 m ring; one 60 m ring around both; 140, 160 and 180 m rings only around the higher one; the basin floor at 54.9 m inside a closed inner 60 m ring. The readouts say the same in both languages.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

| Loss or fault | Now |
|---|---|
| Raindrops on the landform map | restored in step 3: slopes around the valley, both sides of the ridge, basin, or a tap anywhere |
| Quiz on V-shaped contours | restored below it, with numbers on the lines |
| What a ridge, a valley, a saddle, a basin and elevation are | defined in steps 0 and 2 before they are used |
| Heights exaggerated in the 3-D view | said in the text |
| Contour line and contour interval defined two and three times | once each |
