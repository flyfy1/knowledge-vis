# BRIEF：时钟与角度（clock-angles）· 小学数学
- category `math`，stage `primary`（已注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure；脚手架由共用生成脚本产出。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，此处记录不确定性）。
- 核心：时针 0.5°/分、分针 6°/分，相对 5.5°/分；夹角 = |30h+0.5m−6m| 取较小；重合 11 次、直角 22 次（12 小时）。

## 步骤（五必填项）
0. 谁转得快。已知：一圈 360°；问题：每分钟各转多少度？输入：滑杆分钟数；观察：两条弧线（时针橙/分针青）长度按 0.5、6 比例增长；适用：理想连续钟。
1. 读夹角。已知转速；问题：h:m 的夹角？输入时、分；观察：紫色扇形即夹角，读数列出时针、分针、差、较小夹角；适用：取小于等于 180° 的夹角。
2. 直角几次。已知夹角公式；问题：夹角随时间怎么变、何时 90°？输入时间；观察：锯齿曲线，橙点（未到）/绿点（已过）共 22 个；适用：12 小时。
3. 两针重合。已知相对速度；问题：重合几次？输入：开始/暂停/重置、跳到第 k 次；观察：时间轴标记依次点亮并计数，重合不在整点（如 1:05:27）；适用：理想钟（12:00 计为第 1 次，共 11 次）。播放可暂停，减弱动态时直接跳到结束，页面隐藏时停止。
4. 反过来找时刻。已知夹角公式；问题：已知夹角是哪一小时的几点几分？输入小时 h、θ；观察：钟面显示第一个解，读数列出全部解，11 点无重合；适用：解须落在该小时内。
5. 终章。出题→填答案→检查；检查结果与读数口径一致（±0.5°）。深链：symmetry-rotation#step2、circle-angles#step0、linear-functions#step0（均已核对存在）。

## 新术语首现表
夹角、较小夹角（步 1）；相对速度 5.5°/分（步 2、3 各自带口径）；重合（步 3）；目标夹角 θ（步 4）。

## 模拟设定 / 模型失配
理想连续钟，不含秒针影响；真实钟可能按格跳动。所有读数由 hourAngle/minuteAngle/crossings 等纯函数计算。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-23 search-intent rewrite (Claude Code, claude-opus-5-6; self-check only)

People searching for the astronomical hour angle see this page; step 1 now points them to day-night-rotation.

## 2026-12-23 independent review (Claude Code, claude-opus-5-6)

The added passage on hour angle is right (15 degrees an hour), and its link target fits. Corrected in the older text: a second hand was said to change the position of the minute hand, and overlaps were said never to fall on the hour although 12:00 is one.

## 2026-12-23 merged with the Claude Code edition (Claude Code, claude-opus-5-6)

Owner's decision: one edition per topic. Borrowed as text only: the hour hand's creep and the error from forgetting it (3:30, 9:45), why the hands meet 11 times, and why an angle comes up 22 times with only one right angle from 2 to 3 and from 8 to 9 o'clock. Every interaction there has its counterpart here (dial with arcs, angle reader, angle over time, race to the overlaps, times for a given angle, quiz).

## 2026-12-23 independent review of the merge (Claude Code, claude-opus-5-6; reviewer did not do the merge)

No error found. Recomputed: 75 degrees at 3:30, 22.5 degrees at 9:45, overlaps every 65 min 27 s, 22 right angles in 12 hours, with a single one from 2 to 3 (2:27) and from 8 to 9 (8:27), because the second falls on 3:00 and on 9:00.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Line at any angle, with the count | restored in step 2; the readout counts only what has been passed, so the reader can count first |
| Line of turns gained | restored in step 3 in place of the timeline |
| What the common mistake costs at each time | restored in the step 1 readout |
| Link to division with a remainder | restored in step 3 |
| Note on the astronomical hour angle split step 1 | moved to the end of the step |
