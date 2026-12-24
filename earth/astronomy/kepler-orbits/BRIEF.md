# BRIEF：开普勒轨道 · 椭圆、扫面积与凌日（Claude Code 版本）

- **作者 Agent**：Claude Code（`claude-opus-5-5`），2026-11-09 从零独立编写。
- **与原版的关系**：2026-11-09 作为《轨道运动 · 椭圆、速度与凌日》的平行版本写在 `variants/claude-code/kepler-orbits/`（只读了原版的 `BRIEF.md` 和 `pages.config.js` 条目，没有读原版代码）。2026-11-17 按站长「多 agent 写同一篇的话，默认用更好的那个版本」的要求，对比后替换了 `earth/astronomy/kepler-orbits` 上的原版，见下方「Change 2026-11-17」。`variants/claude-code/kepler-orbits/` 原样保留（冻结，作审计记录）。
- **署名标签**：本地址的标签在 `page-provenance.json` 的 `kepler-orbits` 条目（Claude Code · 原创版本）；变体目录的标签仍在 `cc-kepler-orbits`。
- **评审状态**：只做了自查（self-check），未经独立评审。

## 定位

- category `earth`，subtopic `astronomy`，stage `university`（与原版一致）。
- 受众：大学低年级；知道牛顿引力、能量和角动量的名字，会读对数坐标；不要求学过天体力学。
- 一句话直觉：**同一套两体引力给出椭圆、等面积和 T² ∝ a³；凌日是这套轨道在视线方向上的投影——深度看大小比，时长看轨道速度，能否发生看倾角。**
- 与原版的差异（设计选择）：原版把偏心率、相位、倾角放在一张因果图里；本版拆成七步，每步一个可量化的问题，并把「速度变化」追到角动量守恒和活力公式，把「凌日」拆成深度/时长（第 4 步）与对齐概率（第 5 步，含随机朝向实验）。

## 教学链（每步五项）

| 步 | 读者已知 | 唯一要回答的问题 | 输入 → 想求的量 | 控件操作与预期观察 | 结论适用条件 |
| --- | --- | --- | --- | --- | --- |
| 0 椭圆 | 椭圆的样子 | 已知 a、e，最近/最远距离是多少？ | e ∈ [0, 0.97]、点 P 参数角 → r_p、r_a、r₁ + r₂ | 拖 P：r₁、r₂ 此消彼长，和恒为 2a；拖 e/预设：恒星离中心 c = ae 越远 | 两体椭圆轨道，a = 1 AU |
| 1 扫面积 | 焦点、a、e | 相等时间里弧长、面积是否相等？ | e ∈ [0, 0.9] → 12 块扇形面积（多边形实测）、最长/最短弧 | 播放（k/12 进度）：e = 0 时点等距，e = 0.6 时近日点稀、远日点密；每块都是 8.33% | 位置由开普勒方程求（等价于第二定律）；面积另行实测 |
| 2 速度 | 角动量守恒 | 速度由什么决定？近、远日点差几倍？ | e、t/T → v（活力公式）、v_p/v_a | 拖 t/T 或播放：箭头近日点最长；速度图描出走过的 v(t)，高峰窄、低谷宽；e = 0 时恒为 29.78 km/s | 绕太阳、a = 1 AU |
| 3 周期 | a、e | T 由什么决定？ | a ∈ [0.25, 40] AU（对数）、e → T | 同时放两圈：圆与同 a 椭圆每圈同时回到起点；周期图白圈沿斜线 T = √(a³)，8 行星 + 哈雷落在线上 | 绕太阳；实测周期为参考值 |
| 4 凌日 | 周期随 a 变 | 挡掉多少光、持续多久？ | Rp ∈ [0.5, 12] R⊕、a ∈ [0.02, 1.58] AU、位置 x → 深度、时长、光变曲线 | 扫过：曲线斜入、平底、斜出；Rp 加倍深度 ×4；a 增大时长按 √a 增长 | 圆轨道、均匀星盘、b = 0、太阳型恒星 |
| 5 对齐 | 凌日深度 | 倾角多大时凌日消失？随机朝向下概率多大？ | i ∈ [80°, 90°]、a → b、i_min、(R★+Rp)/a；随机实验比例 | 拖 i：路径移出星面；a = 0.05 AU 窗口到 84.1°，1 AU 只剩约 0.29°；随机摆轨道，比例趋近公式 | 木星大小、圆轨道；cos i 均匀；随机实验是模拟 |
| 6 收束 | 全部 | — | — | 汇总、公式、适用范围、4 条互链 | — |

## 新术语首次出现表（规则 11：每步就近解释）

| 术语 | 首次出现 | 白话口径 | 其他步就近复述 |
| --- | --- | --- | --- |
| 椭圆、焦点、半长轴 a、偏心率 e、AU | s0e | 最长直径的一半；焦点到中心距离 ÷ a；日地平均距离 | s3e（a）、图题 |
| 近日点、远日点 | s0e | 离恒星最近 / 最远的点 | s2e 公式旁 |
| 角动量守恒 | s1e | 引力指向恒星，不改变绕转快慢；扫面积速率 = 角动量/2m | s2e |
| 开普勒方程、平均近点角 M | s1e | 由时间求位置；M = 2π × 已过时间 ÷ 周期 | — |
| 活力公式、GM | s2e | v² = GM(2/r − 1/a)；GM 表示恒星引力强弱 | — |
| 对数坐标 | s3e | 每格代表 10 倍 | 图题 |
| 凌日、凌日深度、临边昏暗、R⊕、光变曲线 | s4e | 行星从星前经过；亮度下降比例；星面边缘较暗；地球半径；亮度随时间的曲线 | s5e（R⊕） |
| 倾角 i、碰撞参数 b | s5e | 轨道面与视线夹角，90° 为侧对；离星面中心的最近距离（恒星半径为单位） | 读数 |
| ppm | s4hint | 百万分之一 | — |

## 模拟设定 / 模型失配

- 两体问题，忽略行星质量、其他行星摄动和相对论进动；常数 GM☉ = 1.32712440018×10²⁰ m³/s²，AU = 1.495978707×10¹¹ m，R☉ = 6.957×10⁸ m，R⊕ = 6.371×10⁶ m。
- 第 3 步实测周期、偏心率取常用参考值（J2000 前后）。
- 凌日：圆轨道、均匀亮度星盘（无临边昏暗，真实曲线底部呈弧形）、恒星为太阳；第 4 步 b = 0。
- 第 5 步随机实验用固定种子的伪随机数（mulberry32，种子 2026），cos i 在 [0, 1] 均匀分布。

## 页面上的数值结论（全部由 tests/core.cjs 钉住）

- r₁ + r₂ = 2a；r_p = a(1 − e)，r_a = a(1 + e)；地球 e = 0.017 时远/近约差 3%。
- 12 块等时扇形面积都 = 1/12（8.33%）；e = 0.6 时最长/最短弧 3.37 倍（读数实时计算）。
- 1 AU 圆轨道速度 29.78 km/s；v_p/v_a = (1 + e)/(1 − e)。
- T = √(a³) 年对 8 行星和哈雷彗星误差 < 0.6%；哈雷 a = 17.83 AU → 75.3 年；a ×4 → T ×8。
- 地球大小、1 AU：深度约 84 ppm，全程约 13.1 小时；木星大小约 1.05%；深度 ∝ Rp²，时长 ∝ √a。
- a = 0.05 AU（木星大小）凌日窗口 i > 84.1°；1 AU 窗口约 0.29°；随机朝向比例 (R★+Rp)/a，1 AU 地球大小约 0.47%（文中写「约 0.5%」）；20 万次模拟与公式差 < 0.4 个百分点。

## 互链

- 正文：圆锥曲线 #step2（两焦点画椭圆）、四季 #step0（近日点在 1 月）、引力与轨道 #step3（近处更快）、#step4（轨道越大越久）。
- 终章：引力与轨道 #step2、圆锥曲线 #step1、四季 #step0、黑体辐射 #step2。

## 自检记录（2026-11-09）

- `node variants/claude-code/kepler-orbits/tests/core.cjs` 通过。
- `tests/canvas-text-overlap.cjs --sweep` 1280/390/320 × 中英通过。
- 截图：1280 中、390 英、320 中逐节查看；播放中途（第 1、2、3、4 步）与随机实验后（第 5 步）的状态截图已看，控制台零报错。

## Change 2026-11-17：成为 `earth/astronomy/kepler-orbits` 的正式版本

- **原因**：两版对比与决定写在 [specs/reviews/lesson-version-choice-20261117.md](../../../specs/reviews/lesson-version-choice-20261117.md)。
- **被替换的原版**：单步版本（2026-10-29 `9c0fcb64` 建页，提交没有 `Built-By`，作者未归属）；最后一个版本是 `5173122d`，源码只留在 git 历史里（`git show 5173122d:earth/astronomy/kepler-orbits/index.html` 等）。
- **搬过来时改了什么**：页头去掉指向本页自己的「对照另一版本」链接和 `compare` 键；页脚不再写「是《…》的平行版本」；`index.html` 加上站点导航（`site-nav.css` / `site-nav.js`）；`tests/core.cjs` 的对照链接检查改为检查本页没有指向自己的对照链接。教学内容、模型、数值结论没有改。
- **缓存键**：同一个地址上的 `app.js`、`model.js`、`style.css` 换成了另一份代码，而 Cloudflare 会把 JS 缓存 4 小时；没有缓存键的话，拿到新 `index.html` 的读者可能配上旧的 `app.js`。所以这三个文件从 2026-11-17 起带 `?v=20261117`（`i18n.js` 的键由转换后的 `page.json` `version` 生成）。以后改这三个文件要同时改键。
- **以后改这一页**：改本目录，不改 `variants/claude-code/kepler-orbits/`。

## 2026-12-23 one edition (Claude Code, claude-opus-5-6; self-check only)

Owner's decision: one edition per topic. The address had held the Claude Code lesson since 2026-11-17; the copy under variants/claude-code/ was the same lesson, kept as a record, and now forwards here. The text on this page was rebuilt from that copy.

New: the three laws in one list, Mars worked out (687 days, 1.382 and 1.666 AU), a table of the eight planets, questions (satellites, why planets do not fall, other paths, limits, the Kepler telescope). References to step numbers became links.
Anchors: 0 to 6 as before, 7 the three laws, 8 the planets, 9 questions. Shown in the order 7, 0, 1, 2, 3, 8, 4, 5, 9, 6.
Sources opened: NASA, Orbits and Kepler's Laws (laws, 1609 and 1619); JPL, Approximate Positions of the Planets (a and e); NASA planetary fact sheet (periods, compared); NASA on the Kepler telescope. The table is checked against the model in tests/core.cjs.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with both old editions (a1ba43d2c).

| Loss or fault | Now |
|---|---|
| Mars example uses a, e and the speed ratio before they are explained | explained in half a sentence each |
