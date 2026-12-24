# BRIEF：泰勒级数（taylor-series）· Taylor Series
- category `math`，stage `university`（均已在 pages.config.js 注册）。Built-By: Claude Sonnet 5.5 via Mini Claude Code（self-check，无独立评审）。模板页 cell-structure + water-cycle；共用生成脚本。可见标识：页脚双语署名（provenance 规范对 Claude 版无明确要求，此处存疑，仅记录）。
- 去重：derivative 讲切线斜率与瞬时变化率，fourier 讲正弦分解，limits-epsilon 讲 ε–δ，均不含多项式逼近；核心不重合。
- 核心直觉：Σf⁽ᵏ⁾(a)/k!(x−a)ᵏ；次数越高越贴中心；收敛半径内加项变准、外变差；eˣ 级数计算项数；与傅里叶的局部/整体对照。

## 步骤（每步五必填项：已知 / 唯一问题 / 输入与求量 / 控件与预期观察 / 适用条件）
0. **一项项贴**
   - 已知：多项式、sin x。
   - 唯一问题：能否用多项式代替 sin x？
   - 输入与求量：输入次数 n（0–13）；求 P(1.5)、误差与多项式。
   - 控件操作与预期观察：拖 n：橙线贴合范围逐步扩大。
   - 适用条件：中心 0。
1. **换函数换中心**
   - 已知：泰勒多项式。
   - 唯一问题：好坏取决于什么？
   - 输入与求量：输入函数（5 选 1）、n（0–12）、中心 a（−0.5…0.5）；求距中心 0.3/2.3 处误差。
   - 控件操作与预期观察：中心处完全相交，离中心误差增大；1/(1−x)、ln 在右侧发散。
   - 适用条件：a 限制在 |a|≤0.5 以避开奇点。
2. **误差与收敛半径**
   - 已知：误差。
   - 唯一问题：次数越高一定越准吗？
   - 输入与求量：输入函数（1/(1−x)、ln(1+x)、sin x）、n（0–14）；纵轴 log 误差。
   - 控件操作与预期观察：红线内降低、红线外上升；sin 处处降低。
   - 适用条件：半径为 1。
3. **系数从导数来**
   - 已知：导数。
   - 唯一问题：每一项由什么决定？
   - 输入与求量：输入函数（sin、eˣ、ln）、n（0–9）；求 c₃ 与 f‴(0)。
   - 控件操作与预期观察：柱高=系数；sin 奇次交替、eˣ 全 1/k!、ln ±1/k。
   - 适用条件：中心 0。
4. **用来算数**
   - 已知：级数项。
   - 唯一问题：eˣ 要加多少项到 6 位？
   - 输入与求量：输入 x（−3…3）；求所需项数、近似与真值；sin x≈x 的误差 0.0206。
   - 控件操作与预期观察：拖 x：|x|越大项数越多（x=3 需 16 项，x=0.5 需 7 项）。
   - 适用条件：容差 5×10⁻⁷。
5. **泰勒 vs 傅里叶**
   - 已知：傅里叶。
   - 唯一问题：局部与整体逼近有何不同？
   - 输入与求量：输入泰勒次数（0–20 偶）与傅里叶项数（0–12）；g=1/(1+x²)。
   - 控件操作与预期观察：泰勒 |x|>1 发散，傅里叶在 [−π,π] 全面变好；终章含回顾与 3 条互链。
   - 适用条件：傅里叶系数数值积分（辛普森）。

## 新术语首次出现表
| 术语 | 首现步 | 就近口径 |
|---|---|---|
| 泰勒多项式 / 中心 a | 0 | Σcₖ(x−a)ᵏ |
| 误差 | 0 | 真值与近似之差的绝对值 |
| 收敛半径 | 2 | 级数收敛的 |x−a| 范围 |
| f⁽ᵏ⁾(a)/k! | 3 | 第 k 项系数 |
| 小角近似 | 4 | sin x ≈ x |

## 模拟设定与模型失配
纯函数计算，无随机；傅里叶系数由辛普森数值积分求出（12 项）；误差低于约 1e-15 时为舍入噪声；探针独立核对 sin 三次多项式 0.9375、e 的 10 项近似、系数 −1/6 与有限差分、半径内外误差趋势、傅里叶部分和。

## 技术
纯静态零依赖；读数全部由 app.js 中的纯函数按当前参数实时计算（探针独立手算核对）；中英文字典键集一致；canvas 文字经 t()；DPR/resize 幂等；播放类控件可重放、减弱动态时直接显示终态、页面隐藏时停止。

- 2026-11-09 canvas 文字修复（Claude Code，self-check）：共用的 `text()` 加了标注避让和限界（同一次绘制中重叠的标注错开一行，文字不伸出画布），见 specs/reviews/canvas-text-survey-20261109.md。修后 `tests/canvas-text-overlap.cjs --sweep` 通过。

## 2026-12-24 one edition (Claude Code, claude-opus-5-6; facts checked by a separate Claude agent, corrections applied)

Owner's decision: one edition per topic. The edition written in November by claude-opus-5-5 covers the subject of the earlier lesson, so its text, figures and model are now the page. Everything above this section describes the earlier lesson.

New: a direct answer, sin 0.5 worked out with its error bound, a table of seven common series with their intervals, a comparison with Fourier series after the earlier lesson, questions.
Changed: the text no longer says "left" and "right" plot, because the plots stand one above the other on phones; degrees in the readouts are real superscripts and subscripts.
Anchors: 0 term by term, 1 common series, 2 radius of convergence, 3 coefficients, 4 computing, 5 against Fourier, 6 error bound, 7 order of the error, 8 questions, 9 summary. Ids in app.js keep the numbers of the old edition.
Sources opened: OpenStax Calculus 2, 6.3 and 6.4.

## 2026-12-24 What the merge had lost (Claude Code, claude-opus-5-6)

Compared with the earlier lesson at this address (0c43b0a30) and the retired edition.

| Loss or fault | Now |
|---|---|
| Taylor against Fourier | restored as a lab in step 5 |
| Choosing a function and the centre; error curve on a log scale | restored as one lab in step 2 |
| Value of the polynomial at a point | restored in the readout of step 0 (x = 1.5) |
| Quiz answered just above it | a new question about another centre, after the hint |
| "Converges" and k! used before they are explained | explained at first use |
| Link to exponents and logarithms | restored |
| Coefficient bars with a cut-off degree; bars for eˣ from −3 to 3 | covered by steps 3 and 4 |
