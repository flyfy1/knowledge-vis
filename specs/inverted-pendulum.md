# inverted-pendulum · 修复记录

页面：[`signal/control/inverted-pendulum/`](../signal/control/inverted-pendulum/)。这个页面原来没有 BRIEF 或 spec，按 AGENTS.md「每次修复都要同步更新对应的 spec」新建本文件。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：页面加载 [`canvas-label-guard.js`](../canvas-label-guard.js)（说明见 [canvas-label-guard](canvas-label-guard.md)），重叠的画布标注会错开、文字不伸出画布。修后 `tests/canvas-text-overlap.cjs --sweep` 结果见 specs/reviews/canvas-text-survey-20261109.md。
- 2026-12-24 标题与并版（claude-opus-5-6）：标题改成搜索里用的说法（《PID 控制入门：自平衡机器人（倒立摆）怎么用反馈站住，P、I、D 各做什么》/ PID Control Explained），注册表里的短名不变；`variants/claude-code/inverted-pendulum/` 并入本页后退役（步骤映射见 `scripts/lib/retired-editions.cjs`，借了什么、没借什么见本页 [BRIEF.md](../signal/control/inverted-pendulum/BRIEF.md)）。新增内容：第 1 步 τ = √(L/g) 与翻倍时间、第 4 步极点轨迹图与阻尼比表、第 6 步「车也要回家」（位置回路、极点配置、非最小相位，附 x(t) 图）、第 7 步电机极限的硬线。两张新图是纯 SVG（`figures/step4-3.html`、`figures/step7-2.html`，由分析模型算出坐标），不走画布。页面自己的测试：`node signal/control/inverted-pendulum/tests/core.cjs`。`atlas/graph/core.json` 的 `feedback` 概念补上搜索别名（PID 控制、闭环控制、负反馈等）。
- 2026-12-25 公式说清楚（claude-opus-5-6）：每个公式前说它回答什么，后面用本页的数字算一遍；内容清单见本页 [BRIEF.md](../signal/control/inverted-pendulum/BRIEF.md)。
