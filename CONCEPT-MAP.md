# CONCEPT-MAP.md — 全站概念 → 专讲页/步 映射与逐页加链清单

> 维护规则（SPEC 规则 12）：正文首提某概念、别页有专讲时，深链到 `../<slug>/#stepN`，链接文字写明去学什么；每页终章设互链区（2–4 条，同样带步锚点）。新增页面时在本表登记「自己能被哪些概念链入」。
> 本表由 2026-10-16 全站审计波 2 建立：锚点逐个核对过各页 `index.html` 的 `id="stepN"` 与 `i18n.js` 步骤标题（全站 20 页均为 step0–step6），不是按标题猜的。
> 链的写法（三种既有形态，执行时照抄所在页的现成形态）：
> - **正文内链**：直接在对应 i18n 键的中/英字符串里嵌 `<a class="fourier-link" href="../<slug>/#stepN">…</a>`（样板：kalman `s2e`/`s5e`）。
> - **终章链行**：`index.html` 第 6 步 `.finale` 内一行 `<a class="fourier-link" href="..." data-i18n="s6lkX"></a>` + i18n 双键（样板：kalman `index.html:206-209`、freqresp `index.html:233-235`）。
> - **终章内嵌**：clt / entropy / montecarlo 的终章链写在 `s6fin` 字符串内部，随该键改。
> 「存量补锚」= 链接已存在、只给 href 补 `#stepN`，文案键不动。

---

## 一、主表：概念 → 专讲页/步

The mathematics and physics navigation atlas is at `atlas/?node=fourier`.
It reuses the lesson anchors below; `atlas/data.js` owns its editorial concepts,
directed relationship statements, source links, and suggested routes. Current verified
counts and implementation scope are indexed in [atlas/README](atlas/README.md). Atlas region
positions are not similarity scores or prerequisite claims.

LeetCode collection additions (2026-10-17):

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Binary partition and sentinel boundaries | `leetcode/4/#step1` | Derive balanced cuts and monotone search direction |
| Regex prefix states | `leetcode/10/#step1` | Distinguish skipping x* from repeating its atom |
| Candidate heads and heap order | `leetcode/23/#step2` | Track permanent node identity and completed heap operations |
| Groupwise pointer reversal | `leetcode/25/#step2` | Preserve the suffix while rewiring one next pointer |
| Word-aligned windows and multiplicity | `leetcode/30/#step2` | Scan every offset and shrink excess word counts |
| Parenthesis boundary stack | `leetcode/32/#step1` | Excluded indices define maximal valid suffixes |
| Constraint search and undo | `leetcode/37/#step2` | Restore board and all constraint sets after failed choices |
| In-place placement with duplicates | `leetcode/41/#step1` | Prove the answer range and bounded useful swaps |
| Settled water and running maxima | `leetcode/42/#step2` | Prove why the lower known maximum settles one endpoint |
| Wildcard prefix states and rolling rows | `leetcode/44/#step1` | Derive one-left star dependency and two-row memory |
| Grouping subarrays by right endpoint | `leetcode/2916/#step1` | Partition all subarrays without overlap and retain endpoint contribution history |
| Previous occurrence and interval updates | `leetcode/2916/#step2` | Why precisely the starts in `[p+1,r]` gain a new distinct value |
| Updating a sum of squares | `leetcode/2916/#step3` | Derive the sufficient summaries `S`, `Q` and `Q' = Q + 2kS + k²m` |
| Segment trees and lazy propagation | `leetcode/2916/#step4` | Fully covered updates, deferred child values, push-down and return-path merging |

The LeetCode lesson links back to `sorting/#step0` (growth and Big O) and
`sorting/#step2` (recursive partitioning and merging).

| # | 概念（中 / EN） | 专讲 slug#step | 那一步讲清什么 |
| --- | --- | --- | --- |
| 1 | 正弦波三要素（频率/振幅/相位）/ Sine: frequency, amplitude, phase | fourier#step1 | 一条正弦波只有三个旋钮，拖了就懂 |
| 2 | 圆的投影描出正弦波 / A rotating point's projection traces a sine | fourier#step3（trig#step3 同题） | 圆转一圈 = 波一个周期；转速=频率、半径=振幅、起始角=相位 |
| 3 | 单位圆定义 sin/cos / sin & cos on the unit circle | trig#step1 | cos 是站位（横坐标）、sin 是身高（纵坐标） |
| 4 | tan = 斜率 / tan is a slope | trig#step4 | 半径延长线撞 x=1 墙的高度；90° 为何无定义 |
| 5 | 频谱 / 频域视角 / Spectrum & the frequency domain | fourier#step5 | 傅里叶变换本体：任意波形拆成各频率成分的强弱 |
| 6 | 圆圈套圆圈拼波形（傅里叶级数）/ Epicycles build a waveform | fourier#step4 | 圆首尾相连拼方波；吉布斯尖角为何不消失 |
| 7 | DFT 拆任意图形 / DFT of a hand-drawn shape | fourier#step6 | 亲手画的图形被拆成横/竖两串圆再重画 |
| 8 | 卷积四件事（翻转滑动乘加）/ Convolution: flip, slide, multiply, add | convolution#step2 | 离散实数 full 卷积：列 k 的核为 g[n−k]；选择 n 查看索引重叠与乘积，范围外零延拓。边缘部分重叠，内部仍可相消为0；不同于相关的滞后索引。 |
| 9 | 连续卷积 = 重叠面积 / Continuous convolution is overlap area | convolution#step3 | 矩形×矩形卷出三角形，输出值 = 重叠面积 |
| 10 | 图像卷积核 / Image kernels | convolution#step4 | 每个像素都在做 3×3 加权和；模糊/边缘都是换核 |
| 11 | 卷积定理 / Convolution theorem | convolution#step6 | 卷积 = 频域里逐点相乘 |
| 12 | 冲激 δ 与信号分解 / The impulse δ and signal decomposition | lti#step1 | δ[n−k] 像镊子夹出 x[k]；任何信号拆成一串冲激 |
| 13 | 冲激响应 h[n] / Impulse response | lti#step2 | 认识 h 就认识系统对一切输入的回答 |
| 14 | 线性 + 时不变（定义与证伪）/ Linearity & time-invariance | lti#step3 | 两条公理当场可证伪：平方器、时变增益各垮一条 |
| 15 | 阶跃响应 / Step response | lti#step4 | s 是 h 的累积、h 是 s 的差分 |
| 16 | 频率响应：按频率挑食 / Frequency response | freqresp#step0 | 逐档喂纯正弦、量「输出÷输入」的放行率 |
| 17 | 波特图与 dB 读法 / Bode plots & decibels | freqresp#step2 | −3 dB 点、−20 dB/dec、φ(ωc)=−45° 全现场算 |
| 18 | 高通/带通/共振 / High-pass, band-pass, resonance | freqresp#step5 | 同一套数学的三种挑食；Q 由实测带宽反推 |
| 19 | s 平面地形 / The s-plane landscape | laplace#step1 | \|X(s)\| 是地形，极点是尖峰，高 = 到极点距离的倒数 |
| 20 | 傅里叶 = 拉普拉斯在 σ=0 的切片 / Fourier as the σ=0 slice of Laplace | laplace#step2 | 谱 = 地形在 σ=0 处切的一刀；掉出 ROC 就没有谱 |
| 21 | 极点位置即系统性格 / Pole locations are the system's character | laplace#step4 | 左半衰减、轴上等幅、右半爆炸；实部就是衰减率 |
| 22 | ROC 断因果与稳定 / ROC decides causality & stability | laplace#step5 | 因果 ⟺ ROC 在最右极点之右；稳定 ⟺ ROC 含虚轴 |
| 23 | z = e^(sT)：平面卷起来 / Wrapping the plane: z = e^(sT) | ztransform#step0 | 虚轴卷成单位圆、左半平面卷进圆内 |
| 24 | X(z) 是部分和轨迹 / X(z) as a partial-sum trail | ztransform#step2 | 逐项真加，\|q\|<1 螺旋收进极限 |
| 25 | 极点贴圆则频响峰尖 / Poles near the circle sharpen the response | ztransform#step4 | 极点图、h 图、频响图是同一件事的三个侧面 |
| 26 | 单位圆 = 数字世界的虚轴 / The unit circle is the digital jω axis | ztransform#step6 | 在单位圆上求值就是数字频响 |
| 26a | 均匀样点为何不可区分别名 / Why uniform samples share aliases | sampling#step2 | g=f−kfs；在 t=n/fs 相位相差整圈2πkn，样点相同。非采样处可以不同；有限点不证明唯一重建。 |
| 27 | 奈奎斯特线 / The Nyquist line | sampling#step3 | 采样率两倍，差一线都不行 |
| 28 | 混叠的频域面孔（频谱复制）/ Aliasing in the frequency domain | sampling#step4 | 整张频谱以 fs 为周期无限复制 |
| 29 | 抗混叠：先抹掉再采 / Anti-aliasing: blur first, then sample | sampling#step6 | 先决定放弃什么，再采 |
| 30 | 乘法搬频谱（调制）/ Modulation shifts the spectrum | modulation#step1 | 一乘，频谱整包搬到 fc ± B；边带幅值恰为 m/2 |
| 31 | 相干解调的对账 / Coherent demodulation | modulation#step2 | Δf 与 φ 两笔账：拍频与 cos φ 标度 |
| 32 | 反馈回路结构 / The feedback loop | control#step2 | 传感器 → 控制器 → 电机 → 再回到传感器 |
| 33 | P / D / I 各管什么 / What P, D and I each do | control#step3 / #step4 / #step5 | P 太软倒太硬晃；D 提前刹车；I 站得稳还要站得直 |
| 34 | 先验赔率 × 似然比 = 后验赔率 / Posterior odds = prior odds × likelihood ratio | bayes#step2 | 换上赔率眼镜，乘法变位移 |
| 34a | 贝叶斯测量：似然与后验方向 / Measurement likelihood versus posterior | bayes#step1 | 星标卡读卡器：固定90%/9%条件概率，随先验改变的亮灯池组成与归一化 |
| 35 | 序贯更新：后验变先验 / Sequential updating | bayes#step3 | 一条条加证据，整条赔率链打出来 |
| 36 | 连续后验（抛币 Beta）/ Continuous posteriors (the coin) | bayes#step4 | 每抛一次曲线收紧一点；宽度 = 还剩多少不知道 |
| 37 | 先验洗刷 / Priors wash out | bayes#step5 | 两条先验喂同一序列，均值差 0.300 → 0.010 |
| 38 | 大数定律：频率露出概率的脸 / Law of large numbers | montecarlo#step1 | 一颗一颗撒，频率贴概率；比例与 r 无关当场可验 |
| 39 | 估计的标准误差尺度 / Standard-error scale of an estimate | montecarlo#step2 | N四倍时理论SE减半；重复轨迹和单次误差仍波动，已知π参照带不是置信区间 |
| 40 | 蒙特卡洛估面积/积分 / Monte Carlo integration | montecarlo#step3 | 没有公式？撒就完了；心形、五角星都能估 |
| 41 | 维度诅咒 / The curse of dimensionality | montecarlo#step5 | 网格点数 10⁵ → 10¹²，撒点估值仍贴真值 |
| 42 | 随机数从哪来 / Where random numbers come from | montecarlo#step6 | 同一种子重演 10 个点逐位一致 |
| 43 | 钟形涌现 / The bell emerges | clt#step0 | 切 1/2/5/30 颗骰子，平均自己长成钟形 |
| 44 | σ/√n 铁律 / The σ/√n law | clt#step3 | log-log 拟合斜率 −0.506 对理论 −0.50 |
| 45 | 钟形的来历：和的分布 = 卷积 / Why the bell: sums are convolutions | clt#step5 | 矩形 → 三角 → 近钟，最大偏差 0.690 → 0.007 |
| 46 | 样本量与误差范围 / Sample size & margin of error | clt#step6 | 民调 ±3% 的出身；算完当场真跑验覆盖率 |
| 47 | 惊讶 I = −log₂ p / Surprise | entropy#step1 | 用可加性逼出对数，1/p 反例当场穿帮 |
| 48 | 熵 = 平均惊讶 / Entropy is average surprise | entropy#step2 | 采样平均惊讶贴向 H，连理论标准误都给 |
| 49 | 哈夫曼与 H ≤ L < H+1 / Huffman coding | entropy#step4 | 树按步长出来，界由页面按实测值现场判定 |
| 50 | 交叉熵与 KL / Cross-entropy & KL divergence | entropy#step5 | 模型错得有多贵；q 拖到 0 给出 +∞ 并解释 |
| 51 | 特征向量/特征值（定义）/ Eigenvectors & eigenvalues | eigen#step1（定义句在 #step0 末） | 拖箭头转到与 Av 夹角归零，就是特征方向 |
| 52 | 幂迭代 / Power iteration | eigen#step3 | 反复乘 A，向量自己贴向主方向 |
| 53 | 对角化与主轴 / Diagonalisation & principal axes | eigen#step4 | 转到特征坐标交叉项变 0；峡谷的真身 |
| 54 | 方差最大方向 = 最大特征向量（PCA）/ Max-variance direction (PCA) | eigen#step5 | 投影方差由数据真算，与 λ₁ 一致到浮点精度 |
| 55 | 稳态分布与 PageRank / Steady states & PageRank | eigen#step6 | 分布反复乘 M 冻住，冻住的就是 λ=1 的特征向量 |
| 56 | 梯度垂直于等高线 / Gradients are perpendicular to contours | gradient-descent#step1 | 梯度只管脚下最陡，不管谷底在哪 |
| 57 | 条件数 κ 与之字形 / Condition number & zig-zagging | gradient-descent#step2 | 步长迁就最陡方向，沿谷底只能蹭 |
| 58 | 动量 / Momentum | gradient-descent#step3 | 横跳分量互相抵消、沿谷底分量叠加 |
| 59 | SGD：小批量估梯度 / SGD: minibatch gradient estimates | gradient-descent#step4 | 每步只看一小把数据，单步迈得偏但便宜 |
| 60 | 训分类器（交叉熵损失）/ Training a classifier (cross-entropy loss) | gradient-descent#step6 | 决策边界转动、损失曲线同步下降 |
| 61 | 卡尔曼更新：预测 + 按不确定度修正 / The Kalman update | kalman#step2 | 先预测再更新；后验供下一轮当先验 |
| 62 | 二维卡尔曼：只测位置估速度 / 2-D Kalman: velocity from position only | kalman#step5 | 协方差 P 的主方向在这一步现身 |
| 63 | LQG：估计接控制 / LQG: estimation meets control | kalman#step6 | 线性 + 二次代价 + 高斯噪声下估计与最优控制合体 |
| 64 | 迭代映射与逃逸半径 / Iteration & the escape radius | mandelbrot#step1 | 一个点 c 的轨道：冲出半径 2 的圆，或留圆内 |
| 65 | 朱利亚集 / Julia sets | mandelbrot#step6 | 固定 c、每个点当 z₀；c 在集内连通、在集外碎成尘 |
| 66 | 大 O 是形状不是速度 / Big-O is a shape, not a speed | sorting#step4 | 扔掉系数后比增长形状；交叉点 n=997 当场算 |
| 67 | 计数排序绕开比较下界 / Counting sort bypasses the comparison bound | sorting#step5 | 一次都不比较；值域拉爆桶就反噬 |
| 68 | 分数 = 数轴上的一个数 / A fraction is a point on the number line | fractions#step1 | 分母是切法、分子是取法；落点由真值投影 |
| 69 | 通分与最小公倍数 / Common denominators & the LCM | fractions#step3 | 先对齐刻度再比长短；交叉相乘与通分同结论 |


| 70 | 勾股定理 / Pythagorean theorem | pythagoras#step2 | 四个全等直角三角形拼图，同一大正方形两种面积数法证明 a²+b²=c² |
| 71 | 斜边与直角边 / Hypotenuse and legs | pythagoras#step0 | 直角对面的最长边与夹住直角的两边，三组整数验算 |
| 72 | 平方的面积意义 / Squares as areas | pythagoras#step1 | 9 与 16 个单位格逐格装满 25 个单位格 |
| 73 | 勾股逆定理与判角 / Converse and angle classification | pythagoras#step4 | 以最长边平方比较其余两边平方和，先判后揭晓 |
| 74 | 两点距离公式 / Distance formula | pythagoras#step5 | 横纵坐标差的平方和开方；梯子逆求直角边 |
| 75 | 勾股数 / Pythagorean triples | pythagoras#step6 | 3k-4k-5k 累积精确验算，与 5-12-13、8-15-17 对照 |
| 76 | √2 与无理数 / √2 and irrational numbers | pythagoras#step6 | 1-1 直角三角形与奇偶性反证，斜边无需为整数 |
| 77 | 乘法（面积模型）/ Multiplication as area | area-model#step2 | 一刀把 13×7 切成 10×7 与 3×7，两块面积之和恒等于整块——分配律是切法，总和不随切点变 |
| 78 | 周长与面积 / Perimeter vs area | perimeter-area#step1 | 同样 24 的周长，面积从 11 排到 36、6×6 达峰——周长相同面积可以差很远，越接近正方形越大 |
| 79 | 除法与余数 / Division and remainders | division-remainder#step1 | 数轴上一格一格跳着分：余数必须比除数小，还能再跳一格就说明还没分完 |
| 80 | 一次函数：斜率与截距 / Slope and intercept | linear-functions#step2 | y=kx+b 实时拼装——k 是每走一步抬高多少，b 是 x=0 时站在多高，直线上每个点代入都验算得上 |
| 81 | 对称轴与旋转对称 / Symmetry axes and rotational symmetry | symmetry-rotation#step2 | 风车转过 360°÷n 就与自己重合；平行四边形没有对称轴、却有 180° 旋转对称——翻和转是两回事 |
| 82 | 抛物线：顶点式与交点 / Parabola: vertex form and intercepts | parabola#step2 | y=a(x−h)²+k 把顶点 (h, k) 写在脸上，对称轴 x=h 跟着顶点一起搬家 |
| 83 | v-t 图有符号面积是位移 / Signed area under a v–t graph gives displacement | velocity-vt#step2 | 正向时间区间内，速度的有符号积分是位移；路程须积速率，即速度绝对值。仅速度全程非负时两者相同。此处与既有课的返回行程口径一致。 |
| 84 | 定积分：黎曼和夹逼 / Definite integral: Riemann sums squeeze the value | integral#step1 | 曲线下面积切成细条，左和与右和从两侧夹住真值、缝宽恰为 1/n；条无限细时收敛到的数就是定积分 |
| 85 | 全反射与临界角 / Total internal reflection and the critical angle | reflection-refraction#step3 | 光从水射向空气，入射角超过临界角 asin(1/1.33)≈48.8° 时折射线消失、光全部反射回水里 |
| 86 | 导数：割线逼近切线 / Derivative: the secant closes into the tangent | derivative#step1 | 割线两点无限靠拢，斜率从正负两侧收敛到同一个数——那个数就是导数，割线的极限位置就是切线 |
| 87 | 凸透镜：一倍分虚实、二倍分大小 / Convex lens: 1f splits real from virtual, 2f splits size | lens#step2 | 蜡烛越过焦点 F，像由实变虚、跳到透镜同侧；越过 2F，像由放大变缩小——两个点管住全部成像规律 |
| 88 | 干涉：同点叠加与路程差 / Interference: same-point addition and path difference | interference#step1 | 线性、同频、等到达振幅且同相源时，Δr=kλ 完全加强、Δr=(k+½)λ 完全抵消；稳定相对相位下才有稳定图样，不把近抵消判成恒零静点。 |
| 88a | 到达相位决定合振幅 / Arrival phase sets resultant amplitude | interference#step3 | 带符号 d=r₂−r₁，δ=φ−2πd/λ；同频等振幅相干模型中 B=2A abs(cos(δ/2))。区分同一点此刻位移与周期振幅；不从单点零位移推断能量消失。 |
| 89 | 对数是逆问句 / The logarithm is the reverse question | exp-log#step2 | log₂8=3 就是「2 的几次方等于 8」的答案；对数把指数方程的未知数从指数的位置上取下来，成为可以直接算的数 |
| 90 | ROC 含单位圆 ⟺ 稳定 / Stability: the ROC contains the unit circle | ztransform#step3 | Z 变换的收敛域是圆环；单位圆整个落在环内系统才稳定，极点位置与 ROC 形状共同决定稳定性 |
| 91 | 圆周角定理：同弧圆周角 = 圆心角一半 / Inscribed angle theorem | circle-angles#step1 | 角度由坐标向量点积实算；P 在优弧上任意拖动，圆周角恒为圆心角的一半，与位置无关 |
| 92 | 圆周角的证明：两个等腰三角形 / Proof via two isosceles triangles | circle-angles#step2 | 连 OP 后由两组等腰三角形的底角关系推出一半；P 在优弧、劣弧、直径（直角）三种位置分别成立 |
| 93 | 乘 i = 逆时针旋转 90° / Multiplying by i rotates 90° | complex-numbers#step3 | (a,b) 乘 i 得 (−b,a)，正是坐标逆时针转 90°；连乘四次回到原点，轨道由旋转矩阵实算 |
| 94 | 复数乘法 = 模相乘、角相加 / Multiplication: moduli multiply, angles add | complex-numbers#step4 | 代数展开与几何旋转两条路同源实算同一个积，随机参数双路互证 |
| 95 | 驻波的包络：波节不动、波腹 2A / The standing-wave envelope | standing-wave#step1 | 合位移由两列反向波方程实算；振幅 |2Acos(kx)|，同一波节区间同相、跨一节反相、跨两节又同相；零振幅波节无可比振动相位。S1 的固定 Q 与 P 共用时刻、刻度；非实测。 |
| 96 | 两端固定弦的模式：L = nλ/2 / Modes of a fixed-fixed string | standing-wave#step2 | 理想固定端要求全周期 sin(kL)=0，即 λ_n=2L/n；近似匹配的试探形状不等于本征模式。指定恒定波速 v 后，f_n=n·v/(2L)。本步演示时钟不等于同一真实弦的扫频。 |
| 97 | 负数是基准另一边的量 / Negatives: amounts on the other side of zero | negative-numbers#step0 | 温度与楼层都以 0 为基准：符号记方向、数值记离基准多远 |
| 98 | 数轴上越往左越小 / Further left on the number line means smaller | negative-numbers#step1 | 比较负数靠位置：−3 在 −7 的右边，所以 −3 更大（更暖）；比较由纯函数按位置判定 |
| 99 | 撤回向左走：减法的现象 / Undoing a leftward step | negative-numbers#step3 | 向左走是减，撤回这一步就回到原处——只演示现象，不立「负负得正」法则 |
| 100 | 透镜作图的三条光线 / The three construction rays of a lens | lens#step1 | 透镜成像作图取有代表性的三条光线，交点定像的位置与大小（pinhole-camera 终章深链落点，2026-10-20 补登） |
| 101 | 小孔成像：像高由相似三角形定 / Pinhole imaging: image height from similar triangles | pinhole-camera#step2 | 像高/物高 = 像距/物距；像倒立且左右交换，全部由光的直线传播作图实算 |
| 102 | 空间对角线 = 两次勾股 / The space diagonal is Pythagoras twice | space-diagonal#step1 | 先底面对角线 e=√(a²+b²)，再以 e 与高 c 第二次勾股 d=√(e²+c²)；账本用未舍入的 e²，只对长方体成立（全站首个 3D 页，Three.js 自托管） |
| 103 | 坐标是相对原点的地址 / Coordinates are addresses relative to the origin | coordinate-plane#step2 | 原点一换，所有点的读数同步平移——点没动，地址变了；读数全页钳在 [−6,6] 标尺内 |
| 104 | 坐标换位 = 沿对角线翻折 / Swapping coordinates reflects across the diagonal | coordinate-plane#step4 | (a,b)→(b,a) 是沿 y=x 的翻折；落在对角线上的点（如 (4,4)）换位后不动 |
| 105 | 物态由粒子排布与运动定 / States are particle arrangement and motion | particles-states#step0 | 固态原地振动、液态贴身流动、气态自由乱飞——页面是逐帧真模拟，物态名由模拟量纯函数判定、不读滑杆 |
| 106 | 温度 = 粒子平均动能的读数 / Temperature reads mean particle kinetic energy | particles-states#step1 | 温度读数只能由粒子 RMS 速率映射得到；熔化时升温停在平台（#step2），粒子数全程守恒 |
| 107 | 元素身份只由质子数定 / Element identity is fixed by the proton count alone | atomic-structure#step1 | Z 改 1、身份就换一家；中子只改质量数 A=Z+N、不换身份；身份判定就是查 Z 本身 |
| 108 | 电子按层排布、每层容量有定数 / Electrons arrange in layers of fixed capacity | atomic-structure#step2 | 本页初中简化口径 2/8/8（明示非真实规则）；排布由电子数经纯函数逐层填出，层圈只是住址分区、电子不沿圈公转 |
| 109 | 离子电荷 = 质子数 − 电子数 / Ion charge = protons − electrons | atomic-structure#step4 | 电荷由两数实算：电子多为阴离子、电子少为阳离子；超出 2/8/8 表达范围时页面明示只作电荷记账 |
| 110 | 力矩平衡：力 × 力臂，两边相等就平衡 / Torque balance: force × lever arm, equal on both sides | lever-pulley#step0 | 支点挪动改变力臂比、F 随之实算；倾斜角只是示意、力矩数是实算（3D 页，逻辑与 2D 定版逐字节同源） |
| 111 | 滑轮组省力倍数 = 承重绳段数 / Pulley force multiple = load-bearing rope segments | lever-pulley#step4 | F=G/n、h=s/n 且绳长守恒；本页绕法里奇数段自由端垂自定滑轮不计段、偶数段自由端向上出动滑轮计段 |
| 112 | 等式性质：两边同做一件事，平衡不变 / Do the same to both sides and the balance holds | equations-balance#step1 | 同加同减、同乘同除（除数须整除）都保平衡；只动一边当场破平衡——全页不使用「移项变号」口诀 |
| 113 | 解方程 = 把 x 单独留在一边 / Solving means leaving x alone on one side | equations-balance#step3 | 用等式性质逐步剥离，isIsolated 达标才揭晓，解必代回原式验算 |
| 114 | 两步方程：顺序自定、殊途同归 / Two-step equations: either order works | equations-balance#step4 | 先减后除或先除后减都认，操作历史逐条留轨迹，终点由纯函数判定 |
| 115 | 自转一周 = 一昼夜 / One full rotation = one day-night cycle | day-night-rotation#step2 | 地球绕地轴自转，同一地点随自转角被带过晨昏线；时间带随播放逐段涂出，一圈正好 24 小时 |
| 116 | 东升西落是站在转动地面上的视角 / East-rise west-set is the view from the turning ground | day-night-rotation#step3 | 太阳高度角由自转角实算；把自转反过来，太阳立刻改从西边升起——方向感来自自转方向 |
| 117 | 质量守恒 = 原子重排计数 / Mass conservation = counting rearranged atoms | mass-conservation#step1 | 反应式两边逐种原子计数由纯函数实算，配不平时天平当场倾斜报警 |
| 118 | 敞口「不守恒」是气体在进出 / Open-system surprises are gases moving | mass-conservation#step3 | 逸出量由气体产物质量实算；接上收集气球，总重立刻回来 |
| 119 | 细胞器分工 / Organelles divide the labour | cell-structure#step2 | 膜定边界、核总控、线粒体供能、叶绿体造糖、液泡储物，点选高亮与功能卡同步 |
| 120 | 动植物细胞三处不同 / Three plant-vs-animal differences | cell-structure#step3 | 细胞壁、叶绿体、大液泡——相同结构同色、差异自动标出并自测 |
| 121 | 光合作用的原子账 / The photosynthesis atom ledger | photosynthesis#step1 | 6CO₂+6H₂O 两边 C/H/O 逐项对平，与质量守恒同账 |
| 122 | 限制因素：最短的板定水位 / The limiting factor rules the rate | photosynthesis#step3 | 光与 CO₂ 两因子取小者定速率，补 CO₂ 增产就是抬最短的板 |
| 123 | 逻辑斯蒂：S 形是逐代算出来的 / The logistic S falls out of iteration | population-growth#step2 | 实际增长率 r(1−N/K) 随 N 逼近 K 而减小，同参对照指数线看分家点 |
| 124 | K 是吸引子 / K is an attractor | population-growth#step3 | N₀ 在 K 上方也回落，两个方向的实际增长率符号都指向 K |
| 125 | 平衡 = 正逆速率相等 / Equilibrium means equal forward and reverse rates | chemical-equilibrium#step1 | 两条速率由模拟滑窗实测，相等时计数才走平；平衡浓度可以不等 |
| 126 | 勒夏特列：体系抵抗扰动 / Le Chatelier: the system pushes back | chemical-equilibrium#step2 | 平衡时加料，净变化方向由模拟计数实算，体系在新水平重新走平 |
| 127 | 速率 = 成功碰撞的次数 / Rate means counting successful collisions | reaction-rates#step0 | 成功与失败碰撞分开计数实测，碰上但能量不足不算数 |
| 128 | 催化剂是降门槛，不是催快粒子 / A catalyst lowers the bar, not the speed | reaction-rates#step4 | 降阈值时粒子平均速率不变（实测读数），达标比例上升——与升温改分布对照 |
| 129 | 股票 = 公司的一小份所有权 / A stock is a small slice of ownership | stocks-bonds#step1 | 份数/价格滑杆：拥有份额、分红与价格波动，股东拿剩余 |
| 130 | 债券 = 借条，票息 + 到期还本 / A bond is an IOU: coupons plus principal at maturity | stocks-bonds#step2 | 票息率/年数滑杆；清偿顺序上债主先于股东（step3） |
| 131 | 风险看散开程度：方差 / Risk reads as spread: variance | risk-return#step1 | 波动幅度滑杆：散开越大，结局越不确定 |
| 132 | 风险溢价：承担波动要更高承诺回报 / Risk premium: bearing wobble demands a higher promised return | risk-return#step3 | B 平均回报滑杆；承诺不等于到手（step4） |
| 133 | 相关性定组合波动，不是数量 / Correlation sets portfolio wobble, not count | diversification#step1 | ρ=−1/0/1 滑杆：等权重组合波动随相关性变化 |
| 134 | 投资分散 ≠ 保险分摊：前者看低相关、后者看独立 / Diversification ≠ insurance pooling: low correlation vs independence | diversification#step3 | 1/√N 直觉相通、机制不同，不重复推导 |
| 135 | 费率从收益率里扣：A = P(1+r−f)ᵗ / Fees come out of the return: A = P(1+r−f)ᵗ | fees-compounding#step1 | 费率滑杆；1% × 30 年约吃四分之一终值（step2） |
| 136 | 读费率读年比例 / Read a fee as an annual percentage | fees-compounding#step4 | 0.1% 步进滑杆；只教读法，不推荐产品 |
| 137 | 贴现：PV = FV/(1+r)ᵗ / Discounting: PV = FV/(1+r)ᵗ | interest-rates-bonds#step1 | 未来的钱折成今天的价值；不另建现值页 |
| 138 | 利率升、债价跌：新买家要新利率 / Rates up, bond prices down: new buyers demand the new rate | interest-rates-bonds#step3 | 新利率滑杆；期限越长越敏感（step4 定性） |

---

## 二、逐页加链清单

图例：**[内链]** 正文内链新增 · **[终章]** 终章互链区新增 · **[补锚]** 存量链只补 `#stepN` · **[处置]** 存量弱链处置 · 依据列注明审计条目或首提位置。链接文字中英成对给出，执行时以所在页语气微调、不得改成泛称（如只写页名不合格）。

### bayes（现存跨页链 0 条）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [终章] | 第 6 步新建终章链行（现仅 `s6linkIdx` 回索引） | clt#step0 | 「样本再多会怎样：去看平均值怎样自己长成钟形 →」/ "What more data does: watch averages grow into a bell →" | 审计 B3 点名：洗刷/大样本可链 CLT |
| 2 | [终章] | 同上 | kalman#step2 | 「后验变先验的工业版：卡尔曼怎样一轮轮更新估计 →」/ "The industrial version of posterior-becomes-prior: how Kalman updates, round after round →" | 审计 B3 点名：后验分布可链卡尔曼第 2 步 |
| 3 | [终章] | 同上 | montecarlo#step1 | 「频率这条路：撒得够多，频率就露出概率的脸 →」/ "The frequency road: toss enough, and frequency shows probability's face →" | 本页第 5 步「先验洗刷 + 频率回访」（nav5/s5）以频率树收束，与蒙特卡洛第 1 步同题 |

### clt（现存 4 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 3 步 `s3e` 内现存 montecarlo 链 | montecarlo#step2 | href 由 `../montecarlo/` 改 `../montecarlo/#step2` | 审计 C3；该步正文谈的正是 1/√N 定价，对方专讲步即第 2 步 |
| 2 | [补锚] | 第 5 步 `s5e` 内现存 convolution 链 | convolution#step3 | 同上改锚 | 审计 C3；clt 本步矩形→三角与卷积第 3 步「矩形×矩形卷出三角形」逐图对应 |
| 3 | [补锚] | 第 6 步 `s6fin` 内现存 montecarlo 链 | montecarlo#step2 | 同上改锚 | 审计 C3 |
| 4 | [补锚] | 第 6 步 `s6fin` 内现存 convolution 链 | convolution#step3 | 同上改锚 | 审计 C3 |

### montecarlo（现存跨页链 0 条）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [终章] | 第 6 步 `s6fin` 内「贝叶斯」一词处做链 | bayes#step4 | （词链，hover 文案即原词）「贝叶斯」/ "Bayes" — 若需展开文字：「去看抛币的后验怎样随数据收窄」/ "watch a coin's posterior narrow with data" | 审计 M3 点名：终章点名贝叶斯却不给链；第 4 步正是连续后验随抛币收窄 |
| 2 | [终章] | 第 6 步 `s6fin` 内「中心极限定理」一词处做链 | clt#step0 | 同上处理：「去看平均值怎样自己长成钟形」/ "watch averages grow into a bell on their own" | 审计 M3 点名；`s6fin` 原文「误差的正态面孔…是…中心极限定理两页的入口」 |
| 3 | [内链] | 第 2 步轨迹束/±2σ 带讲解处（`s2e` 一带） | clt#step3 | 「σ/√n 是条铁律：去看它被 log-log 图验明的样子 →」/ "σ/√n is an iron law: see it verified on a log-log plot →" | 本步误差带按 1/√N 收窄，与 CLT 第 3 步同一条律的专讲 |
| 4 | [内链] | 第 3 步估任意形状面积处（`s3e` 一带） | convolution#step3 | 「面积在卷积页是另一种算出法：输出 = 重叠面积 →」/ "Area computed another way on the convolution page: output = overlap area →" | 本步以撒点估面积；卷积第 3 步以重叠面积定义输出，互为数值/解析两面（补充关系） |

### entropy（现存 3 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 5 步 `s5link` 现存 gradient-descent 链 | gradient-descent#step6 | href 补 `#step6` | 审计 E1；`s5link` 原文即「终章训练分类器时最小化的正是交叉熵」，对方终章即第 6 步 |
| 2 | [补锚] | 第 6 步 `s6fin` 现存 bayes 链 | bayes#step2 | href 补 `#step2` | 审计 E1；终章原文「贝叶斯讲信念如何更新」，更新的公式步是第 2 步赔率式 |
| 3 | [补锚] | 第 6 步 `s6fin` 现存 clt 链 | clt#step0 | href 补 `#step0` | 审计 E1；原文「中心极限讲随机如何收敛成钟形」，钟形涌现步是第 0 步 |
| 4 | [内链]（可选） | 第 2 步采样平均惊讶处（`s2e` 一带） | montecarlo#step0 | 「靠撒样本估一个量：这是蒙特卡洛的通用机器 →」/ "Estimating a quantity by sampling: Monte Carlo's general machine →" | 本步以采样平均逼近 H，方法本体即蒙特卡洛估计（补充关系） |

### fourier（现存跨页链 0 条）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [内链] | 第 5 步 `s5explain` 讲频谱/频域处 | freqresp#step0 | 「拆出来的频谱拿来干什么：去看滤波器怎样按频率挑食 →」/ "What a spectrum is for: watch a filter pick by frequency →" | 本步首次完整给出频谱概念，其用途专讲在频率响应页 |
| 2 | [内链] | 第 3 步 `s3explain` 圆投影处 | trig#step1 | 「这个圆的正式学名在三角页：sin 是身高、cos 是站位 →」/ "This circle, formally, lives on the trig page: sin is height, cos is position →" | 本步用单位圆投影讲正弦，单位圆定义专讲在 trig 第 1 步 |
| 3 | [终章] | 第 6 步 `.finale` 新建链行 | convolution#step6 | 「卷积定理：时域卷积 = 频域逐点相乘 →」/ "The convolution theorem: convolution becomes pointwise multiplication →" | 终章应用面（finaleText 列均衡器/压缩/降噪皆经频域处理） |
| 4 | [终章] | 同上 | modulation#step1 | 「一乘，频谱就搬家：调制在干什么 →」/ "Multiply once and the spectrum moves house: modulation →" | 同上 |
| 5 | [终章] | 同上 | sampling#step4 | 「采样时频谱会整张复制：混叠的频域面孔 →」/ "Sampling clones the whole spectrum: aliasing in the frequency domain →" | 同上 |

### convolution（现存 1 条，无锚）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字/说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 6 步 `index.html` 现存 `s6link`（回傅里叶页） | fourier#step5 | href 补 `#step5`（本步主题卷积定理的另一半在傅里叶第 5 步频谱视角） | 本步标题即「与傅里叶相遇」 |
| 2 | [内链] | 第 5 步 `s5aNote`「回声 = 原声与一串冲激做卷积」处 | lti#step1 | 「冲激本人：怎样把任何信号拆成一串尖峰 →」/ "The impulse itself: how any signal splits into a train of spikes →" | `s5aNote` 正文直提冲激串（已核原文） |
| 3 | [终章] | 第 6 步链行与 #1 并列新增一行 | lti#step2 | 「h[n]：系统对一记冲激的全部回答 →」/ "h[n]: a system's complete answer to one impulse →" | 卷积的另一操作数就是 h，专讲在 LTI 第 2 步 |

### lti（现存 4 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 2 步 `index.html` 现存 `s2lkC` | convolution#step2 | href 补 `#step2` | 链文案自述「翻转、滑动、乘加的手艺」，即卷积第 2 步 |
| 2 | [补锚] | 第 6 步现存 `s6lkC` | convolution#step2 | href 补 `#step2` | 同上 |
| 3 | [补锚] | 第 6 步现存 `s6lkZ`「h 的代数身份证」 | ztransform#step2 | href 补 `#step2` | H(z) 即 h 的逐项生成函数，Z 变换第 2 步逐项加 X(z) |
| 4 | [补锚] | 第 6 步现存 `s6lkCtl` | control#step2 | href 补 `#step2` | 第 6 步应用卡含控制；回路结构专讲在控制第 2 步 |

### laplace（现存 4 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [内链] | 第 0 步 `s0hint`「就是傅里叶页里那些旋转圆画出来的东西」一句中「傅里叶页」处做链 | fourier#step0 | （词链）原文已直提对方页，为全页首提处 | 正文直提（已核原文），规则 12 首提必链 |
| 2 | [补锚] | 第 4 步 `index.html` 现存 `s4lkC`（该步 `.finale` 内） | control#step2 | href 补 `#step2` | 第 4 步讲极点位置；反馈回路是极点被搬动的地方，结构专讲在控制第 2 步 |
| 3 | [补锚] | 第 6 步现存 `s6lkF`「傅里叶变换：圆与波」 | fourier#step5 | href 补 `#step5` | 本页第 2 步已定调傅里叶是 σ=0 切片，对方本体步为第 5 步 |
| 4 | [补锚] | 第 6 步现存 `s6lkC`「反馈与控制：摁极点」 | control#step3 | href 补 `#step3` | 「摁极点」的手感步：调 P 就是在搬闭环极点（太软倒、太硬晃） |
| 5 | [补锚] | 第 6 步现存 `s6lkS`「采样与混叠：频域复制」 | sampling#step4 | href 补 `#step4` | 频域复制专讲在采样第 4 步 |

### ztransform（现存 6 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 3 步 `index.html` 现存 `s3lkL` | laplace#step3 | href 补 `#step3` | 两页本步同题：同式两信号只差 ROC |
| 2 | [补锚] | 第 5 步 `index.html` 现存 `s5lkS` | sampling#step4 | href 补 `#step4` | 本步讲混叠是卷时丢层，频域面孔在采样第 4 步 |
| 3 | [补锚] | 第 6 步现存 `s6lkT`「三角函数：圆的第一次出场」 | trig#step0 | href 补 `#step0` | 圆的第一次出场即造波机开场 |
| 4 | [补锚] | 第 6 步现存 `s6lkF` | fourier#step5 | href 补 `#step5` | 傅里叶本体步 |
| 5 | [补锚] | 第 6 步现存 `s6lkL` | laplace#step6 | href 补 `#step6` | 终章对终章：拉普拉斯第 6 步是 s 平面全家福 |
| 6 | [补锚] | 第 6 步现存 `s6lkS` | sampling#step4 | href 补 `#step4` | 同 #2 |

### freqresp（现存 3 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 6 步现存 `s6lkL`「拉普拉斯：从极点读共振」 | laplace#step4 | href 补 `#step4` | 极点位置即性格，正是共振的出处 |
| 2 | [补锚] | 第 6 步现存 `s6lkZ`「Z 变换：单位圆上的频响」 | ztransform#step6 | href 补 `#step6` | 对方第 6 步标题即「单位圆，是数字世界的虚轴」，在圆上求值即频响 |
| 3 | [补锚] | 第 6 步现存 `s6lkLti`「冲激与 LTI：h 的指纹」 | lti#step2 | href 补 `#step2` | h 专讲步 |
| 4 | [内链]（补充） | 第 0 步 `s0e` 末尾编辑性补链 | fourier#step5 | 「这些频率成分是谁拆出来的：傅里叶页的频谱步 →」/ "Who splits a signal into these frequencies: the spectrum step on the Fourier page →" | 全页以频谱为前提但 i18n 全文无一处回链傅里叶（已 grep 核实），属编辑性补链 |

### modulation（现存 3 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 6 步现存 `s6lkF` | fourier#step5 | href 补 `#step5` | 链文案「信号由哪些频率组成」即频谱步 |
| 2 | [补锚] | 第 6 步现存 `s6lkS`「搬家时的翻车现场」 | sampling#step4 | href 补 `#step4` | 翻车即混叠，频域面孔在采样第 4 步 |
| 3 | [补锚] | 第 6 步现存 `s6lkR`「低通与带通本人」 | freqresp#step5 | href 补 `#step5` | 高通/带通/共振专讲步 |
| 4 | [内链]（补充） | 第 3 步 `s3e` RC 解调、τ 取舍处 | freqresp#step2 | 「这个 RC 就是一台低通滤波器：它的波特图读法 →」/ "This RC is a low-pass filter: how to read its Bode plot →" | `s3e` 明说二极管 + RC 解调、τ 太小纹波太大对角切割——τ 取舍即 RC 低通的频响取舍 |

### sampling（现存 3 条，全部无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 4 步 `s4e` 内现存 fourier 链 | fourier#step5 | href 补 `#step5` | 该句谈纯音在频谱上是一根峰，频谱专讲步 |
| 2 | [补锚] | 第 6 步现存 `s6linkF`「回傅里叶页看频谱为什么会复制」 | fourier#step5 | href 补 `#step5` | 同上 |
| 3 | [补锚] | 第 6 步现存 `s6linkC`「去卷积页看模糊核在干什么」 | convolution#step4 | href 补 `#step4` | 模糊核即图像卷积核专讲步；第 6 步正文正是抗混叠预模糊 |
| 4 | [内链]（补充） | 第 4 步 `s4e` 频谱复制句旁再加一条 | ztransform#step5 | 「同一件事在 z 平面的说法：条带与孪生点 →」/ "The same story on the z-plane: strips and twin points →" | Z 变换第 5 步专讲混叠是卷绕丢层，且其 `s5lkS` 已反链本页，互为回链 |

### trig（现存 1 条，无锚）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 6 步现存 `s6linkF`「去傅里叶页：把圆串成链」 | fourier#step4 | href 补 `#step4` | 本页 `s6fin` 自述「再往后一步，就是傅里叶变换」，串圆成链正是傅里叶第 4 步 |
| 2 | [内链]（可选） | 第 6 步 `s6fin` 内「傅里叶变换」一词处做链 | fourier#step4 | 与 #1 同目标；词链与终章链行并存不冲突，执行时二选其一亦可 | `s6fin` 原文已核 |

### control（现存跨页链 0 条）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [内链] | 第 2 步回路四环节讲解处（`s2e` 一带） | lti#step2 | 「回路里每个盒子都有自己的 h：先看系统对一记冲激的回答 →」/ "Every box in the loop has its own h: start with the answer to one impulse →" | 回路框图中的被控对象/控制器即 LTI 系统（编辑性补链：本页 i18n 未直提 LTI，已 grep 核实） |
| 2 | [终章] | 第 6 步 `.finale` 新建链行 | laplace#step4 | 「调参就是在搬极点：极点位置决定系统性格 →」/ "Tuning moves poles: pole locations are the system's character →" | 拉普拉斯第 4 步已反向以 `s4lkC` 链回本页（待补锚 control#step2） |
| 3 | [终章] | 同上 | kalman#step6 | 「先估计、再行动：卡尔曼与控制合体的 LQG →」/ "Estimate first, then act: LQG, where Kalman meets control →" | kalman `s6e` 明说估计 + 最优控制组成 LQG（已核原文） |
| 4 | [终章] | 同上 | lti#step3 | 「这台机器守的两条公理：线性与时不变 →」/ "The two axioms this machine obeys: linearity and time-invariance →" | 回路分析的前提即 LTI 契约 |

### eigen（现存跨页链 0 条）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [内链] | 第 4 步 `s4hint`「梯度下降在峡谷里之字形横跳」一句处 | gradient-descent#step2 | （句内链）「去峡谷里看之字形轨迹本身 →」/ "see the zig-zag itself in the canyon →" | 正文直提（已核 `s4hint` 原文） |
| 2 | [内链] | 第 5 步协方差/主成分讲解处（`s5e` 一带） | kalman#step5 | 「这条主方向在卡尔曼里怎么用：只测位置估速度 →」/ "How this principal direction is used in Kalman: velocity from position alone →" | kalman `s5e` 已反链本页第 5 步，此为回链；两页本步同题（协方差主方向） |
| 3 | [终章] | 第 6 步新建链行 | gradient-descent#step2 | 「峡谷的现场：条件数决定之字形 →」/ "The canyon itself: the condition number sets the zig-zag →" | 与 #1 同目标（终章区与正文链并存，本站 kalman 惯例） |
| 4 | [终章] | 同上 | kalman#step5 | 「协方差的主方向：卡尔曼的二维步 →」/ "Covariance's principal directions: Kalman's 2-D step →" | 与 #2 同目标 |

### gradient-descent（现存跨页链 0 条）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [内链] | 第 2 步 `s2e` κ（条件数）定义处 | eigen#step4 | 「κ 的真身在特征值页：峡谷长宽比 = λ 之比 →」/ "κ's true identity lives on the eigenvalue page: the canyon's aspect ratio is a ratio of λ's →" | 审计 D 组：eigen 第 4 步自述「梯度下降页的峡谷是它」；本步 `s2e` 已核 |
| 2 | [内链] | 第 4 步 `s4e`「每步只抽一小把样本、用它们的平均估梯度」处 | montecarlo#step2 | 「小样本平均的误差按 1/√N 定价：蒙特卡洛的账 →」/ "A small-sample average's error is priced at 1/√N: Monte Carlo's ledger →" | `s4e` 已核：SGD 即以随机样本平均做蒙特卡洛估计 |
| 3 | [终章] | 第 6 步新建链行 | entropy#step5 | 「它最小化的损失是什么：交叉熵与 KL →」/ "What loss it minimises: cross-entropy and KL →" | entropy `s5link` 已反链本页终章（待补锚 #step6），此为回链 |
| 4 | [终章] | 同上 | eigen#step4 | 「峡谷为什么是峡谷：主轴与对角化 →」/ "Why the canyon is a canyon: principal axes and diagonalisation →" | 与 #1 同目标 |

### kalman（已上线，勿重复加链）

已上线清单（2026-10-16 补丁）：

- [内链] 第 2 步 `s2e` → `../bayes/#step3`「昨天的后验，是今天的先验」✓
- [内链] 第 5 步 `s5e` → `../eigen/#step5`「特征值页第 5 步：方差最大的方向」✓
- [终章] `s6lkB` → `../bayes/#step3` ✓ · `s6lkE` → `../eigen/#step5` ✓

仅剩两条存量链未带锚，列为补锚待办（不算新增）：

| # | 类型 | 源步/插入点 | → 目标 | 说明 |
| --- | --- | --- | --- | --- |
| 1 | [补锚] | 第 6 步现存 `s6lkC`「反馈与控制：怎样根据估计调整行动」 | control#step2 | href 由 `../control/` 补为 `../control/#step2`（回路结构步） |
| 2 | [补锚] | 第 6 步现存 `s6lkL`「冲激与 LTI：线性时不变系统」 | lti#step3 | href 补 `#step3`（LTI 两条公理的定义步） |

### mandelbrot（现存 1 条弱链）

| # | 类型 | 源步/插入点 | → 目标 | 说明 | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [处置] | 第 6 步现存 `s6link`「回傅里叶页再看看那些圆」 | fourier#step0（若保留） | 该链与 convolution 页同文案，属早期模板回链，与本页主题（迭代/逃逸）概念依据弱。波 2 先补锚 `#step0` 止血，波 3 再议改链或删除 | 盘点发现，如实登记 |
| 2 | [内链]（可选） | 第 1 步迭代/逃逸讲解处（`s1e` 一带） | gradient-descent#step0 | 「另一种迭代：球每步乘一个乘子，过线就飞出去 →」/ "Another iteration: a ball multiplied each step, gone once the multiplier crosses the line →" | 两页同为迭代映射的收敛/发散判据（本页逃逸半径 2 对彼页乘子 (1−2η) 越出 (−1,1)），补充关系 |

### sorting（现存跨页链 0 条；与他页概念交叠少，不强凑）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [内链]（可选） | 第 2 步 `s2noteRand` 随机 pivot 期望性能处 | montecarlo#step6 | 「『随机抽一个』的随机从哪来：种子与可复现 →」/ "Where the 'pick one at random' randomness comes from: seeds and reproducibility →" | `s2noteRand` 已核：明说随机化给的是期望性能 |
| 2 | [内链]（可选） | 第 3 步 log-log 拟合斜率处（`s3e` 一带） | clt#step3 | 「同款读图法：CLT 页用 log-log 斜率验 σ/√n →」/ "The same plot-reading trick: CLT verifies σ/√n by a log-log slope →" | 两页第 3 步同为 log-log 斜率拟合（方法链，概念弱，如实标注） |

终章互链区：本页暂不设（强凑违反「链接文字须写明去学什么」；待有真关系再补，波 3 复议）。

### fractions（现存跨页链 0 条；小学学段，与他页交叠少）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [终章] | 第 6 步终章收束后新建一行 | montecarlo#step1 | 「下一站：比例长大了就是概率——撒得够多，频率会露出概率的脸 →」/ "Next stop: ratios grow up into probability — toss enough, and frequency shows probability's face →" | 本页第 6 步以分数/小数/百分数同点收束；概率线的频率入口正是蒙特卡洛第 1 步（K12 → 概率的桥） |


### pythagoras（本次新建；出链已实现）

| # | 类型 | 源步/插入点 | → 目标 | 链接文字（中 / EN） | 依据 |
| --- | --- | --- | --- | --- | --- |
| 1 | [内链] / [终章] | 第 6 步 `s6e` / `linkFractions` | fractions#step6 | 「分数的三种表示，对照 √2 为什么不在其中」/ "Three faces of fractions: compare with √2" | 对方仅讲分数/小数/百分数同点；√2 非分数的证明由本页提供，不声称对方讲了无理数 |
| 2 | [终章] | 第 6 步 `linkTrig` | trig#step1 | 「单位圆：cos²θ+sin²θ=1 怎样由勾股定理得到」/ "Unit circle: why cos²θ+sin²θ=1 follows from this theorem" | 已核本工作目录 trig 第 1 步单位圆的 sin/cos 坐标定义 |
| 3 | [终章] | 第 6 步 `linkEigen` | eigen#step1 | 「向量是一根箭头：拖动 v，看看矩阵怎样改变它」/ "A vector is an arrow: drag v and see how a matrix changes it" | 已核本地 knowledge-site/eigen：第 0 步为圆变椭圆；第 1 步直接拖 v 与 Av，依主表 51 修正，不误称对方专讲向量长度 |

本次新页记录独立于下方既有波 2 待办计数，不改历史审计任务总量。

---

## 三、执行计数汇总

| 源页 | 新增内链 | 新增终章 | 存量补锚 | 处置/可选 | 小计（必做） |
| --- | --- | --- | --- | --- | --- |
| bayes | 0 | 3 | 0 | 0 | 3 |
| clt | 0 | 0 | 4 | 0 | 4 |
| montecarlo | 2 | 2 | 0 | 0 | 4 |
| entropy | 0 | 0 | 3 | 可选 1 | 3 |
| fourier | 2 | 3 | 0 | 0 | 5 |
| convolution | 1 | 1 | 1 | 0 | 3 |
| lti | 0 | 0 | 4 | 0 | 4 |
| laplace | 1 | 0 | 4 | 0 | 5 |
| ztransform | 0 | 0 | 6 | 0 | 6 |
| freqresp | 1 | 0 | 3 | 0 | 4 |
| modulation | 1 | 0 | 3 | 0 | 4 |
| sampling | 1 | 0 | 3 | 0 | 4 |
| trig | 0 | 0 | 1 | 可选 1 | 1 |
| control | 1 | 3 | 0 | 0 | 4 |
| eigen | 2 | 2 | 0 | 0 | 4 |
| gradient-descent | 2 | 2 | 0 | 0 | 4 |
| kalman | — 已上线 — | — | 2 | 0 | 2（补锚） |
| mandelbrot | 0 | 0 | 0 | 处置 1 + 可选 1 | 1（处置含补锚） |
| sorting | 0 | 0 | 0 | 可选 2 | 0 |
| fractions | 0 | 1 | 0 | 0 | 1 |
| **合计** | **14** | **17** | **34** | 可选 5 | **66**（含 mandelbrot 处置 1） |

待加链总计：**必做 66 条** = 新增内链 14 + 新增终章 17 + 存量补锚 34（其中 kalman 2 条）+ mandelbrot 存量弱链处置 1 条（处置含补锚）；另有**可选 5 条**（entropy 1、trig 1、mandelbrot 1、sorting 2），执行波次可视余量取舍。各页小计之和与此处一致（66），以各页表格为执行准据。

## 四、留痕与未决

- A 组审计报告（fourier/convolution/sampling/control）在盘点时发现文件本身截断（止于 convolution 第 5 步），sampling/control 两页无独立「跨页链接」小节存世；该两页的链关系依据 SUMMARY.md 汇总（规则 12 最大簇为全站问题）与本表逐页源码盘点补齐，已在各条依据中注明来源。
- mandelbrot → fourier 存量链、sorting 终章缺位两处如实登记，未替它们编造概念关系。
- 本表只建图，未改任何页面代码（kalman 已上线部分除外，系此前补丁）。


<!-- leetcode-51-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Backtracking and constraint sets | `leetcode/51/#step1` | Reject column and diagonal conflicts, restore the exact legal prefix. |
| Enumerating all N-Queens boards | `leetcode/51/#step2` | Keep complete boards while undoing working placements. |

<!-- /leetcode-51-campaign -->


<!-- leetcode-52-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| counting complete search leaves | `leetcode/52/#step2` | Only a complete nonattacking arrangement increments the count. |
| diagonal constraint sets | `leetcode/52/#step1` | Use c, r-c, r+c to reject attacks before descending. |
| count-only backtracking | `leetcode/52/#step4` | Restore constraints while retaining the cumulative integer, without storing boards. |

<!-- /leetcode-52-campaign -->


<!-- leetcode-60-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| factorial blocks | `leetcode/60/#step1` | Equal contiguous blocks for each next digit. |
| zero-based rank | `leetcode/60/#step2` | Choose an unused digit by quotient and retain the remainder. |

<!-- /leetcode-60-campaign -->


<!-- leetcode-65-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prefix invariant | `leetcode/65/#step1` | Track digits in the current mantissa or exponent part. |
| Grammar validation | `leetcode/65/#step2` | Inspect legal transitions and accepting prefixes. |

<!-- /leetcode-65-campaign -->


<!-- leetcode-68-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| maximal fitting prefix | `leetcode/68/#step0` | Accept consecutive words only while letters plus minimum gaps fit. |
| quotient and remainder | `leetcode/68/#step1` | Give leftmost remainder gaps one extra space. |
| loop invariant | `leetcode/68/#step4` | Maintain a consecutive fitting group and advance without losing words. |

<!-- /leetcode-68-campaign -->


<!-- leetcode-76-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Covering by multiplicity | `leetcode/76/#step0` | A contiguous window must supply every requested copy. |
| Missing-copy invariant | `leetcode/76/#step1` | Maintain the sum of positive count deficits using threshold crossings. |
| Monotone window boundaries | `leetcode/76/#step4` | Discarded starts cannot improve the recorded answer at later right edges. |

<!-- /leetcode-76-campaign -->


<!-- leetcode-84-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| interval minimum | `leetcode/84/#step0` | Area is interval width times its shortest height. |
| monotonic stack | `leetcode/84/#step1` | Pending heights stay nondecreasing. |
| excluded boundaries | `leetcode/84/#step2` | A popped rectangle has width i - left - 1. |

<!-- /leetcode-84-campaign -->


<!-- leetcode-85-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Histogram heights | `leetcode/85/#step1` | Consecutive ones encode rectangles ending at each row. |
| Monotonic stack | `leetcode/85/#step2` | Settle a pending height when a shorter bar fixes its right boundary. |

<!-- /leetcode-85-campaign -->


<!-- leetcode-87-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| recursive string partition | `leetcode/87/#step0` | Split contiguous nonempty pieces and independently keep or swap. |
| interval dynamic programming | `leetcode/87/#step1` | Two start positions and a shared length identify a reusable Boolean state. |
| inductive correctness | `leetcode/87/#step4` | Both root alignments are necessary and sufficient when their child states are correct. |

<!-- /leetcode-87-campaign -->


<!-- leetcode-115-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Subsequence counting | `leetcode/115/#step1` | Partition index selections into skipping or using the last source position. |
| Reverse rolling DP | `leetcode/115/#step2` | Keep the previous source-prefix row available during in-place updates. |

<!-- /leetcode-115-campaign -->


<!-- leetcode-123-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| cash-state dynamic programming | `leetcode/123/#step1` | Best cash per holding condition and transaction budget. |
| rolling state invariant | `leetcode/123/#step4` | Four previous-prefix maxima suffice for every legal next action. |

<!-- /leetcode-123-campaign -->


<!-- leetcode-124-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| One-arm gain | `leetcode/124/#step1` | Only a single downward arm can be attached to a parent. |
| Postorder tree DP | `leetcode/124/#step2` | Complete both children before forming a node summary. |

<!-- /leetcode-124-campaign -->


<!-- leetcode-126-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| BFS shortest distances | `leetcode/126/#step1` | First discovery fixes minimum replacements. |
| Multiple shortest parents | `leetcode/126/#step2` | Keep every edge that increases distance by one. |
| Path reconstruction | `leetcode/126/#step4` | Follow decreasing distances to enumerate all answers. |

<!-- /leetcode-126-campaign -->


<!-- leetcode-127-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Breadth-first search | `leetcode/127/#step1` | First-discovery distances in a FIFO queue. |
| Shortest-path invariant | `leetcode/127/#step2` | Why marking words at enqueue time preserves minimum distance. |

<!-- /leetcode-127-campaign -->


<!-- leetcode-132-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Palindrome recurrence | `leetcode/132/#step1` | Reuse the palindrome status of the inner substring. |
| Prefix partition minimum | `leetcode/132/#step2` | Compare every possible last palindrome piece. |

<!-- /leetcode-132-campaign -->


<!-- leetcode-30-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Word-aligned sliding window | `leetcode/30/#step1` | Reuse word counts across aligned starts; shrink excess counts and scan every remainder. |
| Retained window and operation state | `leetcode/30/#step2` | Compare before and after counts and exclusive window boundaries during add, shrink and reset. |

<!-- /leetcode-30-campaign -->


<!-- leetcode-135-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Directional lower bounds | `leetcode/135/#step2` | Derive left and right candy requirements from adjacent rating chains. |
| Componentwise minimum | `leetcode/135/#step4` | Prove feasibility and minimality of the maximum of directional bounds. |

<!-- /leetcode-135-campaign -->


<!-- leetcode-140-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Suffix sentence enumeration | `leetcode/140/#step1` | Derive complete suffix lists and the empty-suffix base case. |
| Output-sensitive word break | `leetcode/140/#step4` | Map enumeration to Python and account for cached strings. |

<!-- /leetcode-140-campaign -->


<!-- leetcode-32-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Validity by hand | `leetcode/32/#step0` | Trace balance from each candidate start; reject negative prefixes and require a zero ending. |
| Excluded boundary stack | `leetcode/32/#step1` | Retain unmatched opening indices and an uncrossable closing boundary to avoid rescanning. |
| Reversible parenthesis scan | `leetcode/32/#step2` | Compare pop, boundary reset, current valid suffix length and historical best. |

<!-- /leetcode-32-campaign -->


<!-- leetcode-149-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Exact undirected direction | `leetcode/149/#step1` | Reduce integer displacement by gcd and normalize its sign. |
| Anchor direction counting | `leetcode/149/#step2` | Count peers sharing one line through a fixed point. |
| Earliest-anchor completeness | `leetcode/149/#step4` | Prove a suffix scan still visits every member of an optimal line. |

<!-- /leetcode-149-campaign -->


<!-- leetcode-154-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Duplicate-aware binary search | `leetcode/154/#step1` | Derive safe interval reductions when endpoint values can be equal. |
| Minimum-preserving invariant | `leetcode/154/#step4` | Keep at least one global minimum while strictly shrinking the interval. |

<!-- /leetcode-154-campaign -->


<!-- leetcode-37-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Sudoku backtracking and restoration | `leetcode/37/#step1` | Cache used digits and restore the board and all three constraint sets after failure. |
| Local validity versus completion | `leetcode/37/#step0` | Hand-calculate a legal move that leaves the next cell without a candidate. |

<!-- /leetcode-37-campaign -->


<!-- leetcode-174-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Backward entry-health DP | `leetcode/174/#step1` | Derive the minimum health before entering each room. |
| Rolling-row dependency invariant | `leetcode/174/#step4` | Reuse a row while preserving right and down successor needs. |

<!-- /leetcode-174-campaign -->


<!-- leetcode-41-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Presence by placement | `leetcode/41/#step1` | Derive x minus one as the destination and bound useful swaps by permanently filled slots. |
| Reversible placement trace | `leetcode/41/#step2` | Follow chained swaps and duplicate stops with explicit operation markers. |

<!-- /leetcode-41-campaign -->


<!-- leetcode-185-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Dense rank | `leetcode/185/#step1` | One plus the number of larger distinct salaries in the same department. |
| Group boundaries | `leetcode/185/#step2` | Restart ranking for each department ID. |

<!-- /leetcode-185-campaign -->


<!-- leetcode-188-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| budget-indexed stock dynamic programming | `leetcode/188/#step1` | Derive holding and flat cash maxima for each transaction budget. |
| daily cash invariant | `leetcode/188/#step4` | Prove old-prefix maxima cover every legal trade history. |

<!-- /leetcode-188-campaign -->


<!-- leetcode-42-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Settled water and running maxima | `leetcode/42/#step2` | Prove why the lower known maximum settles one endpoint. |

<!-- /leetcode-42-campaign -->


<!-- leetcode-212-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Trie prefix pruning | `leetcode/212/#step1` | Share prefixes while preserving terminal markers and child branches. |
| Board backtracking invariant | `leetcode/212/#step2` | A numbered simple path matches the current trie prefix; undo restores it. |

<!-- /leetcode-212-campaign -->


<!-- leetcode-214-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Longest palindromic prefix | `leetcode/214/#step1` | Reduce prepend-only palindrome construction to an equal prefix and suffix. |
| KMP prefix function fallback | `leetcode/214/#step2` | Retain matched borders and fall back without rechecking known characters. |

<!-- /leetcode-214-campaign -->


<!-- leetcode-44-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Repeated prefix pairs | `leetcode/44/#step0` | Follow two recursive paths to the same empty-text and b-star call. |
| Standalone wildcard dependencies | `leetcode/44/#step1` | Derive empty consumption from left and one more character from above. |
| Rolling rows | `leetcode/44/#step4` | Map prefix dependencies to two live rows in the Python solution. |

<!-- /leetcode-44-campaign -->


<!-- leetcode-220-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Index-bounded window | `leetcode/220/#step1` | Retain exactly the preceding positions within the inclusive index distance. |
| Integer value buckets | `leetcode/220/#step2` | Use width valueDiff + 1 and check the current and adjacent buckets. |
| Bucket-window invariant | `leetcode/220/#step4` | Expire before probing and insert only after excluding all earlier witnesses. |

<!-- /leetcode-220-campaign -->


<!-- leetcode-224-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Saved calculator contexts | `leetcode/224/#step2` | Preserve outer total and sign while evaluating a parenthesized term. |
| Iterative expression evaluation | `leetcode/224/#step4` | Map sign, digit accumulation and parenthesis merging to Python. |

<!-- /leetcode-224-campaign -->


<!-- leetcode-218-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| skyline endpoint sweep | `leetcode/218/#step2` | Group equal-coordinate events and retain the tallest unexpired heap root. |
| lazy heap removal | `leetcode/218/#step4` | Prove why expired entries below the root can be removed later. |

<!-- /leetcode-218-campaign -->


## Circuits and energy (2026-10-18)

| Concept | Lesson anchor |
|---|---|
| Voltage, current, power; KCL/KVL | /power-converters/#step0 |
| Inductor, magnetic energy | /power-converters/#step1 |
| Capacitor, electric energy | /power-converters/#step2 |
| Ideal switch/diode; PWM duty | /power-converters/#step3 |
| Buck; volt-second balance | /power-converters/#step4 |
| Boost; two energy paths | /power-converters/#step5 |
| Efficiency and power budget | /power-converters/#step6 |

Atlas adds seven concepts and twelve sourced relations in Circuits & energy. Feedback links to /control/#step2; the converter lesson does not simulate loop dynamics.


<!-- leetcode-239-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Expired index | `leetcode/239/#step2` | Remove indices that have fallen left of the current window. |
| Monotonic decreasing deque | `leetcode/239/#step3` | Keep only candidates whose values decrease from front to back. |
| Amortized linear time | `leetcode/239/#step4` | Each index enters and leaves the deque at most once. |

<!-- /leetcode-239-campaign -->


<!-- leetcode-233-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| place-value cycles | `leetcode/233/#step1` | Each decimal position repeats every 10f numbers. |
| higher/current/lower invariant | `leetcode/233/#step2` | The three parts determine the unfinished cycle contribution. |

<!-- /leetcode-233-campaign -->


<!-- leetcode-262-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Eligibility join | `leetcode/262/#step0` | Keep a trip only when both its client and driver are unbanned. |
| Daily conditional rate | `leetcode/262/#step2` | For each day, divide cancelled eligible requests by all eligible requests. |
| Pandas groupby | `leetcode/262/#step4` | Map the invariant to the official DataFrame callable. |

<!-- /leetcode-262-campaign -->


<!-- leetcode-273-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| 三位分组 | `leetcode/273/#step0` | 按 1000 拆分整数并给每组附加位阶词 |
| 零与空组不变式 | `leetcode/273/#step2` | 空组不产出文字，顶层零才输出 Zero |
| 商与余数扫描 | `leetcode/273/#step3` | 用 num % 1000 和 num // 1000 逐组处理 |

<!-- /leetcode-273-campaign -->


<!-- leetcode-295-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Two-heap split | `leetcode/295/#step2` | Lower max-heap and upper min-heap expose the middle values. |
| Balance invariant | `leetcode/295/#step2` | Every lower value is ≤ every upper value and sizes differ by at most one. |

<!-- /leetcode-295-campaign -->


<!-- leetcode-297-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| preorder with null markers | `leetcode/297/#step0` | Values alone collide (1,2,3,4,5 fits two trees); recording every empty child with # fixes the shape. |
| open-slot stack | `leetcode/297/#step1` | The pending stack lists the child positions the recursive decoder still owes; each token fills the top one. |
| subtree decoding invariant | `leetcode/297/#step2` | Which position each token fills is fixed by the tokens before it, so one string decodes to one tree. |

<!-- /leetcode-297-campaign -->


<!-- leetcode-301-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Removal budget | `leetcode/301/#step1` | Walk the balance: each dip below zero forces a ) deletion, each open left at the end forces a ( deletion. |
| Balance invariant | `leetcode/301/#step2` | A kept prefix never has negative balance; the search spends exactly the budget. |
| Duplicate collapse | `leetcode/301/#step2` | Different deletion positions can give the same string; a set keeps one copy. |

<!-- /leetcode-301-campaign -->


<!-- leetcode-312-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| interval DP | `leetcode/312/#step1` | Fixed boundaries and a final-choice recurrence. |
| DP invariant | `leetcode/312/#step2` | Each saved cell is optimal for its open interval. |
| sentinel boundaries | `leetcode/312/#step3` | Artificial 1s make edge products uniform. |

<!-- /leetcode-312-campaign -->


<!-- leetcode-315-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| 后缀与逆序处理 / Suffix and reverse processing | `leetcode/315/#step2` | 从右向左让已处理集合恰好等于右侧元素。 |
| 前缀和 / Prefix sums | `leetcode/315/#step3` | 按秩累计频率，查询 rank−1 得到严格更小数量。 |

<!-- /leetcode-315-campaign -->


<!-- leetcode-321-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Greedy digit deletion | `leetcode/321/#step1` | Exchange smaller tails while deletion budget remains. |
| Suffix-aware merge | `leetcode/321/#step2` | Resolve equal heads using the entire remaining suffix. |

<!-- /leetcode-321-campaign -->


<!-- leetcode-327-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prefix differences | `leetcode/327/#step1` | Convert a contiguous sum into a difference of two prefix totals. |
| Cross-half range counting | `leetcode/327/#step2` | Preserve index order by splitting before sorting; count with two monotone boundaries. |

<!-- /leetcode-327-campaign -->


<!-- leetcode-329-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Peak-removal rounds | `leetcode/329/#step2` | Count longest increasing paths by removing ready local peaks. |
| Longest-path recurrence | `leetcode/329/#step1` | Derive one plus the maximum larger-neighbor suffix length. |

<!-- /leetcode-329-campaign -->


<!-- leetcode-330-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| coverage invariant | `leetcode/330/#step1` | Represent every attainable sum below miss by one complete interval. |
| greedy patch | `leetcode/330/#step2` | Patch miss when the next sorted value cannot fill the first gap. |

<!-- /leetcode-330-campaign -->


<!-- leetcode-332-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Ordered Euler traversal | `leetcode/332/#step2` | Consume ticket edges in lexical order, append exhausted airports, then reverse. |

<!-- /leetcode-332-campaign -->


<!-- leetcode-335-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| First-crossing geometry | `leetcode/335/#step1` | Derive the three local intersection tests from closed coordinate spans. |
| Reversible path trace | `leetcode/335/#step2` | Compare prefix coordinates and inclusive inequalities at each move. |

<!-- /leetcode-335-campaign -->


<!-- leetcode-336-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Palindrome pair cancellation | `leetcode/336/#step1` | Two leftover-middle cases derive reversed-trie metadata |
| Linear palindrome boundary flags | `leetcode/336/#step2` | Odd/even mirrored radii mark prefix and suffix palindromes |

<!-- /leetcode-336-campaign -->


<!-- leetcode-352-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Maximal disjoint intervals | `leetcode/352/#step1` | Derive exact coverage, sorted starts and a missing-integer gap. |
| Two-neighbor insertion | `leetcode/352/#step2` | Binary-search a start and inspect both neighboring ranges. |

<!-- /leetcode-352-campaign -->


<!-- leetcode-354-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Equal-width ordering | `leetcode/354/#step1` | Descending height ties reduce strict two-dimensional nesting to LIS. |
| Minimal tails invariant | `leetcode/354/#step2` | First greater-or-equal replacement preserves best attainable ending heights. |

<!-- /leetcode-354-campaign -->


<!-- leetcode-363-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Row-band compression | `leetcode/363/#step1` | Each rectangle becomes an interval in a fixed row band. |
| Eligible earlier prefix | `leetcode/363/#step2` | Choose the smallest earlier q ≥ P−k before inserting P. |

<!-- /leetcode-363-campaign -->


<!-- leetcode-381-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Multiplicity-weighted sampling | `leetcode/381/#step0` | Uniform positions give each value probability count / length. |
| Duplicate-aware swap deletion | `leetcode/381/#step2` | Repair reverse index sets when the tail fills the deleted slot. |

<!-- /leetcode-381-campaign -->


<!-- leetcode-391-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Odd corner invariant | `leetcode/391/#step2` | Toggle corners and combine parity with area to prove exact cover. |
| Coverage baseline | `leetcode/391/#step1` | Count unit-cell coverage independently of the corner test. |

<!-- /leetcode-391-campaign -->


<!-- leetcode-403-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Frog jump reachability | `leetcode/403/#step2` | Keep every possible arrival jump length at each stone. |
| State sufficiency | `leetcode/403/#step1` | Why a reached-stone flag loses legal continuations. |

<!-- /leetcode-403-campaign -->


<!-- leetcode-407-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Minimum escape bottleneck | `leetcode/407/#step1` | Water level is the smallest possible maximum ground height along a path to the boundary. |
| Lowest frontier expansion | `leetcode/407/#step2` | Discover each cell once from the smallest fixed escape level and retain cumulative water. |

<!-- /leetcode-407-campaign -->


<!-- leetcode-410-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Binary search on a feasible cap | `leetcode/410/#step2` | Keep the smallest feasible cap in an inclusive interval. |
| Greedy contiguous partition | `leetcode/410/#step1` | A maximal prefix under a nonnegative sum cap minimizes group count. |

<!-- /leetcode-410-campaign -->


<!-- leetcode-420-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Password run repair | `leetcode/420/#step1` | Derive floor(L/3) replacements per equal-character run. |
| Deletion priority | `leetcode/420/#step2` | Spend compulsory deletions by marginal replacement savings. |

<!-- /leetcode-420-campaign -->


<!-- leetcode-432-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Ordered nonempty count buckets | `leetcode/432/#step2` | Unit count updates need only the immediate neighboring bucket. |
| Constant-time extreme-key queries | `leetcode/432/#step4` | Sentinels and linked key entries expose an extreme representative directly. |

<!-- /leetcode-432-campaign -->


<!-- leetcode-440-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Lexicographical prefix counting | `leetcode/440/#step1` | Count a decimal-prefix group with clipped half-open intervals. |
| Lexicographical rank invariant | `leetcode/440/#step2` | Maintain remaining moves when skipping a prefix group or descending. |

<!-- /leetcode-440-campaign -->


<!-- leetcode-446-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| arithmetic subsequence counting | `leetcode/446/#step0` | Count ordered position selections with equal gaps and at least three terms. |
| endpoint and difference DP | `leetcode/446/#step2` | Store length-two seeds and extend completed source rows. |
| unique penultimate index proof | `leetcode/446/#step4` | Every counted answer belongs to one final position pair. |

<!-- /leetcode-446-campaign -->


<!-- leetcode-458-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Outcome capacity | `leetcode/458/#step1` | Derive the matching counting bound and feeding construction. |
| Reversible feeding schedule | `leetcode/458/#step2` | Observe death rounds and retain consistent bucket candidates. |

<!-- /leetcode-458-campaign -->


<!-- leetcode-460-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| LFU frequency buckets | `leetcode/460/#step2` | Maintain oldest-first keys per frequency and the smallest live frequency. |

<!-- /leetcode-460-campaign -->


<!-- leetcode-466-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Boundary-state cycle skipping | `leetcode/466/#step2` | Equal next-needed character indices repeat the same block gains. |
| Greedy repeated subsequence matching | `leetcode/466/#step1` | Carry unfinished target progress across source blocks. |

<!-- /leetcode-466-campaign -->


<!-- leetcode-472-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prefix reachability | `leetcode/472/#step1` | Merge cut histories that reach the same prefix boundary. |
| Exclude self-match | `leetcode/472/#step2` | Forbid the edge from 0 to n so a witness uses at least two shorter words. |

<!-- /leetcode-472-campaign -->


<!-- leetcode-479-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Descending palindrome candidates | `leetcode/479/#step1` | Mirror prefixes and scan lengths in descending order. |
| Larger-factor square cutoff | `leetcode/479/#step2` | Test all possible larger factors and stop when x² < p. |

<!-- /leetcode-479-campaign -->


<!-- leetcode-480-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Sliding window median | `leetcode/480/#step0` | Count repeated occurrences and average the middle pair for even k. |
| Count tree rank selection | `leetcode/480/#step2` | Use left subtree counts to preserve the desired occurrence rank. |

<!-- /leetcode-480-campaign -->


<!-- leetcode-514-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Endpoint dynamic programming | `leetcode/514/#step2` | Keep the cheapest spelling cost for every possible dial endpoint. |

<!-- /leetcode-514-campaign -->


<!-- leetcode-282-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Backtracking choices | `leetcode/282/#step1` | Cut or join each digit gap and undo after recursion. |
| Precedence repair with last | `leetcode/282/#step2` | Replace the last additive term when multiplying. |

<!-- /leetcode-282-campaign -->


<!-- leetcode-517-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Cut-flow conservation | `leetcode/517/#step1` | A prefix surplus fixes the net flow across its boundary. |
| Parallel sender bottleneck | `leetcode/517/#step2` | Combine cut throughput and positive local surplus in one scan. |

<!-- /leetcode-517-campaign -->


<!-- leetcode-483-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| All-ones geometric sum | `leetcode/483/#step0` | Read base-k place values as 1+k+...+k^m. |
| Monotone exact search | `leetcode/483/#step2` | Discard impossible integer bases using an inclusive interval invariant. |

<!-- /leetcode-483-campaign -->


<!-- leetcode-493-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| reverse pairs | `leetcode/493/#step0` | Strict doubled comparison at original ordered indices |
| monotone prefix counting | `leetcode/493/#step1` | Sorted right prefix and nondecreasing boundary |
| merge sort counting | `leetcode/493/#step2` | Disjoint within-half and cross-half pair accounting |

<!-- /leetcode-493-campaign -->


<!-- leetcode-488-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Zuma stable board and remaining hand | `leetcode/488/#step2` | Normalize every chain reaction before caching the complete board and hand state. |
| Exact memoized insertion search | `leetcode/488/#step4` | Enumerate all legal successor states, including setup moves, and reuse identical subproblems. |

<!-- /leetcode-488-campaign -->


<!-- leetcode-552-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Attendance counting with six states | `leetcode/552/#step2` | Group valid prefixes by absences used and trailing late run. |
| Counting invariant and rolling arrays | `leetcode/552/#step4` | Maintain disjoint counts with fresh next-day storage. |

<!-- /leetcode-552-campaign -->


<!-- leetcode-546-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Interval DP with a carried boundary | `leetcode/546/#step2` | Remember saved equal-color boxes while clearing the separating interval. |

<!-- /leetcode-546-campaign -->


<!-- leetcode-502-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Affordable profit dominance | `leetcode/502/#step1` | Exchange the first choice without losing any later feasible project. |
| Sorted capital frontier and max heap | `leetcode/502/#step2` | Admit each project once; extract the largest affordable profit. |

<!-- /leetcode-502-campaign -->


<!-- leetcode-591-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| tag-validation | `leetcode/591/#step2` | Ordered pending tags, one enclosing root and opaque CDATA scanning |

<!-- /leetcode-591-campaign -->


<!-- leetcode-564-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Palindrome candidate completeness | `leetcode/564/#step2` | Neighboring prefixes and digit-length boundaries cover the nearest other palindrome. |

<!-- /leetcode-564-campaign -->


<!-- leetcode-587-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| convex hull boundary | `leetcode/587/#step0` | All perimeter trees, including collinear edge trees |
| signed turn | `leetcode/587/#step1` | Integer cross product distinguishes left, straight and right |
| monotone chain | `leetcode/587/#step2` | Repeated strict-right-turn removal in two sorted scans |

<!-- /leetcode-587-campaign -->


<!-- leetcode-600-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Binary suffix counting | `leetcode/600/#step1` | Split valid padded bit strings into leading 0 and leading 10 cases. |
| First-different-bit partition | `leetcode/600/#step2` | Count disjoint smaller-prefix branches and stop the equal path at adjacent ones. |

<!-- /leetcode-600-campaign -->


<!-- leetcode-630-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Deadline ordering | `leetcode/630/#step1` | Exchange adjacent inverted deadlines without losing feasibility. |
| Longest-course removal | `leetcode/630/#step2` | Repair the first overload while preserving an optimal possible count. |
| Max heap | `leetcode/630/#step4` | Negated durations expose the longest retained course. |

<!-- /leetcode-630-campaign -->


<!-- leetcode-629-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Insertion counting bijection | `leetcode/629/#step1` | Insert the unique maximum to add exactly the number of smaller values to its right. |
| Sliding sum over a DP row | `leetcode/629/#step2` | Add the entering count and remove the expired count while retaining separate previous and current rows. |

<!-- /leetcode-629-campaign -->


<!-- leetcode-632-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Minimum-frontier range scan | `leetcode/632/#step2` | Advance the smallest selected row value while maintaining the largest selected value. |

<!-- /leetcode-632-campaign -->


<!-- leetcode-639-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Disjoint final-token counting | `leetcode/639/#step1` | Count valid one-digit and two-digit endings without admitting zero as a wildcard. |
| Rolling prefix decoding counts | `leetcode/639/#step2` | Extend the two preceding prefix counts through disjoint final-token cases. |

<!-- /leetcode-639-campaign -->


<!-- leetcode-601-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Consecutive-ID triple witnesses | `leetcode/601/#step1` | Derive complete runs from overlapping valid triples. |
| Union invariant | `leetcode/601/#step2` | Marked IDs equal the union of all complete triples tested so far. |

<!-- /leetcode-601-campaign -->


<!-- leetcode-664-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Interval DP with shared print turns | `leetcode/664/#step2` | Share the final character’s turn with a matching earlier position and independently repair the gap. |

<!-- /leetcode-664-campaign -->


<!-- leetcode-668-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Multiplication-table threshold count | `leetcode/668/#step1` | Count cells at most x using clipped row prefixes. |
| First sufficient value invariant | `leetcode/668/#step2` | Keep C(lo−1)<k≤C(hi) while shrinking an inclusive value interval. |

<!-- /leetcode-668-campaign -->


<!-- leetcode-679-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Pair-reduction invariant | `leetcode/679/#step2` | Disjoint subexpressions partition the original card identities. |
| Exact rational search | `leetcode/679/#step4` | Fraction values avoid rounding tolerances in the four-card search. |

<!-- /leetcode-679-campaign -->


<!-- leetcode-675-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Ordered shortest paths | `leetcode/675/#step1` | Static walkability makes the sum of shortest required legs optimal. |
| Breadth-first search layers | `leetcode/675/#step2` | Discover each cell once at its shortest unit-cost distance. |

<!-- /leetcode-675-campaign -->


<!-- leetcode-689-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Fixed-middle decomposition | `leetcode/689/#step1` | Bound arbitrary legal triples by independent best side windows. |
| Tie-aware prefix and suffix maxima | `leetcode/689/#step2` | Opposite scan directions require different tie comparisons. |

<!-- /leetcode-689-campaign -->


<!-- leetcode-685-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Two-parent filtering | `leetcode/685/#step2` | Skip the later incoming edge before cycle detection. |
| Filtered forest invariant | `leetcode/685/#step2` | DSU groups equal the undirected components of retained edges. |

<!-- /leetcode-685-campaign -->


<!-- leetcode-699-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Positive-width interval overlap | `leetcode/699/#step1` | Strict interval intersection excludes brushing edges. |
| Frozen top-height invariant | `leetcode/699/#step2` | The maximum intersecting earlier top is the exact landing base. |

<!-- /leetcode-699-campaign -->


<!-- leetcode-691-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Remaining-letter memoization | `leetcode/691/#step2` | Cache the minimum additional stickers by immutable missing-letter counts. |
| Pivot-letter branch filtering | `leetcode/691/#step2` | Reorder any solution to begin with a sticker covering a chosen missing letter. |

<!-- /leetcode-691-campaign -->


<!-- leetcode-710-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Uniform blacklist remapping | `leetcode/710/#step2` | Pair blocked low tickets with distinct legal high values to preserve equal probability. |
| Random API calls and rejection sampling | `leetcode/710/#step1` | Compare materialization, unbiased retries and one-call remapping. |

<!-- /leetcode-710-campaign -->


<!-- leetcode-715-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| 半开区间 / Half-open intervals | `leetcode/715/#step0` | Left included, right excluded; removal preserves the right endpoint. |
| 边界奇偶性 / Endpoint parity | `leetcode/715/#step1` | Strictly increasing alternating endpoints encode tracked real intervals. |
| 区间替换 / Interval replacement | `leetcode/715/#step2` | Parity determines new boundaries when assigning coverage on a range. |

<!-- /leetcode-715-campaign -->


<!-- leetcode-719-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Pair distance counting | `leetcode/719/#step1` | Count a contiguous block of left endpoints for each sorted right endpoint. |
| Binary search on distance | `leetcode/719/#step2` | Find the first threshold with at least k pairs. |

<!-- /leetcode-719-campaign -->


<!-- leetcode-730-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Counting distinct palindromes by outer character | `leetcode/730/#step2` | Use the earliest and latest occurrence to partition distinct palindrome strings without duplicates. |

<!-- /leetcode-730-campaign -->


<!-- leetcode-726-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Nested formula counting | `leetcode/726/#step2` | Keep one atom-count map per open group; multiply only the completed child. |

<!-- /leetcode-726-campaign -->


<!-- leetcode-732-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Endpoint sweep | `leetcode/732/#step1` | Group changes at each time and accumulate overlap. |
| Half-open interval | `leetcode/732/#step0` | Include the start and exclude the end. |

<!-- /leetcode-732-campaign -->


<!-- leetcode-736-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Lexical scope | `leetcode/736/#step2` | Track per-name binding stacks and restore outer values. |
| Recursive descent | `leetcode/736/#step4` | Consume exactly one expression per recursive call. |

<!-- /leetcode-736-campaign -->


<!-- leetcode-741-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Synchronized grid path DP | `leetcode/741/#step2` | Reverse a return path, synchronize by row + column, and count shared cells once. |

<!-- /leetcode-741-campaign -->


<!-- leetcode-745-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prefix–suffix pair invariant | `leetcode/745/#step2` | Enumerate all nonempty end pairs and retain the latest matching original index. |

<!-- /leetcode-745-campaign -->


<!-- leetcode-749-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Threatened cells versus wall edges | `leetcode/749/#step0` | Deduplicate healthy targets but count each boundary edge. |
| Frozen-frontier simulation | `leetcode/749/#step2` | Compute all regions before quarantine and simultaneous one-layer spread. |

<!-- /leetcode-749-campaign -->


<!-- leetcode-753-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Password overlap graph | `leetcode/753/#step1` | Encode length-n passwords as edges between length-(n-1) suffixes. |
| Iterative Euler circuit | `leetcode/753/#step2` | Consume each password edge once and reverse incoming digits at finishing time. |

<!-- /leetcode-753-campaign -->


<!-- leetcode-757-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Rightmost two-point interval cover | `leetcode/757/#step2` | Sort by end and maintain the two largest chosen integers. |
| Greedy exchange proof | `leetcode/757/#step2` | Move required points right while preserving a feasible optimal extension. |

<!-- /leetcode-757-campaign -->


<!-- leetcode-761-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prefix balance and minimal special blocks | `leetcode/761/#step1` | Zero returns locate the boundaries of indecomposable special substrings. |
| Recursive canonicalization | `leetcode/761/#step2` | Optimize the interior, preserve its shell, then sort siblings. |
| Prefix-free sibling exchange proof | `leetcode/761/#step3` | Minimal special blocks justify ordinary descending lexical sorting. |

<!-- /leetcode-761-campaign -->


<!-- leetcode-768-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| safe partition boundaries | `leetcode/768/#step1` | A cut is safe exactly when the entire left maximum does not exceed the entire right minimum. |
| prefix maximum and suffix minimum | `leetcode/768/#step2` | Reuse extrema in two linear passes instead of rescanning every side. |
| maximality of all safe cuts | `leetcode/768/#step3` | All safe boundaries coexist; every legal partition uses only safe boundaries. |

<!-- /leetcode-768-campaign -->


<!-- leetcode-770-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Canonical polynomial keys | `leetcode/770/#step1` | Sorted variable tuples preserve multiplicity and identify equal terms. |
| Polynomial parser invariant | `leetcode/770/#step2` | Each returned coefficient map denotes exactly its consumed subexpression after substitution. |
| Sparse polynomial multiplication | `leetcode/770/#step2` | Distribute every pair and combine coefficients for matching canonical keys. |

<!-- /leetcode-770-campaign -->


<!-- leetcode-773-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Breadth-first search layers | `leetcode/773/#step2` | Discover each board once and prove shortest move counts by complete layers. |
| State graph | `leetcode/773/#step1` | Encode complete boards and connect them with legal blank swaps. |

<!-- /leetcode-773-campaign -->


<!-- leetcode-778-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Minimum bottleneck path | `leetcode/778/#step2` | Extend a path by max, then settle the smallest discovered bottleneck. |

<!-- /leetcode-778-campaign -->


## Frozen soap bubbles (2026-10-25)

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Freezing of a liquid shell; seeding and anisotropic growth / 水膜成核与各向异性生长 | `frozen-bubble/#step0` | The water-containing film freezes, not the enclosed air; branch shape/rate are qualitative |
| Latent heat and Marangoni transport / 潜热与马兰戈尼流 | `frozen-bubble/#step1` | Local heat release can drive surface-tension gradients and transport crystals; contrasting warm-air/cold-base freezing can stall |
| Optical origins and model limits / 颜色来源与模型边界 | `frozen-bubble/#step2` | Distinguish liquid-film interference, crystal optics and illumination; no inferred grading or temperature |

Outgoing first-use links: `interference/#step1` (path difference), `reflection-refraction/#step2` (basic interface refraction, not a full crystal-optics model); finale also links `particles-states/#step2` (melting). Existing anchors checked.


<!-- leetcode-765-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Fixed prefix and position map | `leetcode/765/#step2` | Repair a seat block while preserving completed blocks and exact person positions. |
| Cycle lower bound | `leetcode/765/#step3` | At most one component is added per swap; greedy reaches n components in n-c swaps. |

<!-- /leetcode-765-campaign -->


<!-- leetcode-780-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Forced reverse moves | `leetcode/780/#step1` | Derive the unique positive predecessor from the larger coordinate. |
| Modulo and reachability boundary | `leetcode/780/#step2` | Batch forced subtractions and finish using a divisible nonnegative difference. |

<!-- /leetcode-780-campaign -->


<!-- leetcode-782-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Chessboard rectangle invariant | `leetcode/782/#step1` | Equal or complementary rows and anchored rectangle XOR. |
| Alternating sequence swap cost | `leetcode/782/#step2` | Balanced counts and paired mismatches prove the minimum. |

<!-- /leetcode-782-campaign -->


<!-- leetcode-803-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Reverse connectivity | `leetcode/803/#step2` | Restore erased bricks and measure growth of the roof-connected component. |
| Union-find component sizes | `leetcode/803/#step4` | Maintain roof component size by path halving and union by size. |

<!-- /leetcode-803-campaign -->


<!-- leetcode-805-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Count-indexed subset sums | `leetcode/805/#step2` | Build exact sums by selected count and pair two halves. |
| Equal-average integer condition | `leetcode/805/#step1` | Derive n*s = k*S and restrict the smaller nonempty group. |

<!-- /leetcode-805-campaign -->


<!-- leetcode-793-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Factorial trailing-zero blocks | `leetcode/793/#step1` | Count factors of five and derive why each attained output has five inputs. |
| Preimage via lower boundaries | `leetcode/793/#step2` | Subtract first-at-least boundaries while preserving a monotone-search invariant. |

<!-- /leetcode-793-campaign -->


<!-- leetcode-798-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Losing rotation intervals | `leetcode/798/#step2` | Split a circular interval into linear intervals. |
| Difference prefix invariant | `leetcode/798/#step3` | Count active losing intervals and preserve earliest ties. |

<!-- /leetcode-798-campaign -->


<!-- leetcode-903-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Rank-based counting | `leetcode/903/#step1` | Standardize prefixes and count by final rank. |
| Prefix and suffix DP sums | `leetcode/903/#step4` | Accumulate a row in linear time. |

<!-- /leetcode-903-campaign -->


<!-- leetcode-920-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Playlist counting by used-song count | `leetcode/920/#step2` | Partition extensions into a new song or an eligible replay. |
| Rolling count rows | `leetcode/920/#step4` | Keep the previous length row while constructing the next one. |

<!-- /leetcode-920-campaign -->


<!-- leetcode-801-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Two-ending prefix DP | `leetcode/801/#step2` | Keep the cheapest valid prefix for each last-column orientation. |
| Endpoint sufficiency proof | `leetcode/801/#step3` | Histories with identical endpoints have identical future choices. |

<!-- /leetcode-801-campaign -->


<!-- leetcode-810-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| XOR and parity game invariant | `leetcode/810/#step2` | Nonzero even positions have a safe move; odd nonzero positions lose. |

<!-- /leetcode-810-campaign -->


<!-- leetcode-940-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Ending-letter counting invariant | `leetcode/940/#step2` | Partition distinct subsequences by their final letter and replace one group. |

<!-- /leetcode-940-campaign -->


<!-- leetcode-956-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Difference-state DP | `leetcode/956/#step2` | Keep the best shorter support per absolute height gap. |
| Snapshot updates | `leetcode/956/#step4` | Read old prefix states to use each rod at most once. |

<!-- /leetcode-956-campaign -->


<!-- leetcode-815-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Bus-count BFS layers | `leetcode/815/#step2` | First discovery minimizes boardings; scan each route only once. |
| Stop-to-route inverted index | `leetcode/815/#step2` | Look up incident routes without building all pairwise intersections. |

<!-- /leetcode-815-campaign -->


<!-- leetcode-818-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Race Car state-space BFS | `leetcode/818/#step2` | Full position and signed speed pairs preserve future actions; unit-cost layers prove shortest arrival. |

<!-- /leetcode-818-campaign -->


<!-- leetcode-960-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Column compatibility | `leetcode/960/#step2` | Test every row before linking columns. |
| Ending-column dynamic programming | `leetcode/960/#step2` | Longest valid chain ending at each column. |

<!-- /leetcode-960-campaign -->


<!-- leetcode-964-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Signed power costs | `leetcode/964/#step2` | Count powers with a joining sign and compare complements. |
| Two-state digit DP | `leetcode/964/#step3` | Keep the processed residue and its complement. |

<!-- /leetcode-964-campaign -->


<!-- leetcode-827-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Connected components | `leetcode/827/#step2` | Label each island once and deduplicate adjacent island IDs. |
| Flood fill | `leetcode/827/#step2` | Use an iterative stack to visit each land cell once. |

<!-- /leetcode-827-campaign -->


<!-- leetcode-828-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Occurrence contributions | `leetcode/828/#step2` | Count independent left and right endpoint choices between equal characters. |
| Unique character count | `leetcode/828/#step0` | Count characters occurring exactly once in each positional substring. |

<!-- /leetcode-828-campaign -->


<!-- leetcode-829-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Consecutive sum as equal bases plus offsets | `leetcode/829/#step0` | Calculate a tiny sequence by removing its increasing offsets. |
| Length enumeration and divisibility invariant | `leetcode/829/#step2` | Use the positive minimum sum and unique starting value to count each representation once. |

<!-- /leetcode-829-campaign -->


<!-- leetcode-968-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Coverage obligations | `leetcode/968/#step2` | Summarize what a subtree needs from its parent. |
| Postorder greedy | `leetcode/968/#step3` | Cover a child demand at its parent and repair the root. |

<!-- /leetcode-968-campaign -->


<!-- leetcode-972-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Repeating decimal cancellation | `leetcode/972/#step1` | Shift a repeating tail by its block length and subtract. |
| Exact rational invariant | `leetcode/972/#step2` | Each parsed part contributes its exact place-value fraction. |

<!-- /leetcode-972-campaign -->


<!-- leetcode-834-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Edge-cut rerooting | `leetcode/834/#step2` | Subtract the child-side count and add the outside count when moving the start. |
| Subtree distance summaries | `leetcode/834/#step2` | Merge children before parents to obtain subtree sizes and distance sums. |

<!-- /leetcode-834-campaign -->


<!-- leetcode-839-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Similarity versus connectivity | `leetcode/839/#step1` | One-swap edges form paths; a group is a connected component, not a clique. |
| Disjoint-set component invariant | `leetcode/839/#step2` | After each pair, sets equal the connected components of the processed edges. |

<!-- /leetcode-839-campaign -->


<!-- leetcode-843-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Candidate consistency | `leetcode/843/#step1` | Filter the words by exact agreement with every reply. |
| Worst reply bucket | `leetcode/843/#step2` | Minimize the largest non-success reply group. |

<!-- /leetcode-843-campaign -->


<!-- leetcode-975-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Monotonic stack | `leetcode/975/#step1` | Resolve forced targets in value order. |
| Parity dynamic programming | `leetcode/975/#step2` | Compute two reachability states backward. |

<!-- /leetcode-975-campaign -->


<!-- leetcode-980-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Backtracking | `leetcode/980/#step1` | Visit, explore and restore each branch. |
| Complete-walk invariant | `leetcode/980/#step2` | Remaining cells and the current route determine valid completion. |

<!-- /leetcode-980-campaign -->


<!-- leetcode-847-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| BFS with visited-set state | `leetcode/847/#step2` | Merge histories only when both endpoint and visited set agree. |
| Multi-source shortest path | `leetcode/847/#step2` | Initialize every allowed starting node at distance zero. |

<!-- /leetcode-847-campaign -->


<!-- leetcode-850-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| vertical slabs | `leetcode/850/#step1` | Coverage is constant between consecutive x edges. |
| interval union invariant | `leetcode/850/#step2` | Sorted intervals add only the uncovered suffix. |

<!-- /leetcode-850-campaign -->


<!-- leetcode-982-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Ordered pair AND frequencies | `leetcode/982/#step1` | Preserve repeated indices when grouping AND results. |
| Subset-sum transform | `leetcode/982/#step2` | Partition masks by one bit to build compatible-pair totals. |

<!-- /leetcode-982-campaign -->


<!-- leetcode-987-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Vertical coordinates | `leetcode/987/#step1` | Assign rows and columns from root paths. |
| Lexicographic ordering | `leetcode/987/#step3` | Sort column, then row, then value; group contiguous columns. |

<!-- /leetcode-987-campaign -->


<!-- leetcode-854-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| First-mismatch swap pruning | `leetcode/854/#step2` | Preserve an optimal swap route while fixing the first mismatched position. |

<!-- /leetcode-854-campaign -->


<!-- leetcode-857-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Proportional pay rate sweep | `leetcode/857/#step2` | Keep the k smallest qualities among workers admitted by rate. |

<!-- /leetcode-857-campaign -->


<!-- leetcode-862-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prefix difference | `leetcode/862/#step1` | Exclusive-end interval sums |
| Monotonic deque | `leetcode/862/#step2` | Settle feasible starts and remove dominated prefixes |

<!-- /leetcode-862-campaign -->


<!-- leetcode-992-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Exactly-k via at-most subtraction | `leetcode/992/#step1` | Cancel intervals with fewer distinct values. |
| Earliest valid start invariant | `leetcode/992/#step2` | Repair frequency windows and count valid starts. |

<!-- /leetcode-992-campaign -->


<!-- leetcode-995-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Forced leftmost flip | `leetcode/995/#step2` | Why each left-to-right decision is forced. |
| Flip parity and expiry | `leetcode/995/#step3` | Replace interval writes with two boundary toggles. |

<!-- /leetcode-995-campaign -->


<!-- leetcode-864-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| BFS with inventory | `leetcode/864/#step2` | Search position and key inventory in equal-distance layers. |
| Bitmask state | `leetcode/864/#step4` | Encode permanent keys as bits and deduplicate complete states. |

<!-- /leetcode-864-campaign -->


<!-- leetcode-871-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Reach and eligibility | `leetcode/871/#step2` | Only stations at or before reach may enter the candidate pool. |
| Greedy exchange | `leetcode/871/#step2` | The largest reachable unchosen supply is safe to select. |
| Python heap implementation | `leetcode/871/#step4` | Negative fuel values implement a max-heap with heapq. |

<!-- /leetcode-871-campaign -->


<!-- leetcode-878-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Count a union of multiples | `leetcode/878/#step1` | Subtract common multiples exactly once using their least common multiple. |
| First-true integer binary search | `leetcode/878/#step2` | Retain the smallest integer whose inclusive count reaches the requested rank. |

<!-- /leetcode-878-campaign -->


<!-- leetcode-996-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Remaining-count backtracking invariant | `leetcode/996/#step2` | Consume and restore one copy per distinct value to enumerate each legal value sequence exactly once. |

<!-- /leetcode-996-campaign -->


<!-- leetcode-1000-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Interval DP with pile counts | `leetcode/1000/#step3` | Split an interval into a first pile and a remaining forest, then charge the legal final merge. |

<!-- /leetcode-1000-campaign -->


<!-- leetcode-879-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Capped profit counting DP | `leetcode/879/#step2` | Count subsets by exact members used and threshold-capped profit. |
| Skip/take partition | `leetcode/879/#step1` | Merge equivalent futures without merging distinct choices. |

<!-- /leetcode-879-campaign -->


<!-- leetcode-882-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Weighted shortest paths | `leetcode/882/#step2` | Finalize minimum distances before counting edge coverage. |
| Capped edge coverage | `leetcode/882/#step2` | Count the union of two endpoint prefixes without overlap. |

<!-- /leetcode-882-campaign -->


<!-- leetcode-887-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Move-budget coverage | `leetcode/887/#step2` | Derive the break/survive capacity invariant. |
| Descending rolling DP | `leetcode/887/#step4` | Preserve previous-move operands in one array. |

<!-- /leetcode-887-campaign -->


<!-- leetcode-891-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Extremum contribution counting | `leetcode/891/#step2` | Count position subsets by their unique largest and smallest sorted indices. |
| Position multiplicity | `leetcode/891/#step0` | Equal values at different positions still define separate subsequences. |

<!-- /leetcode-891-campaign -->


<!-- leetcode-895-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Frequency-level stacks | `leetcode/895/#step2` | Preserve surviving occurrence ranks in chronological order to resolve frequency and recency. |

<!-- /leetcode-895-campaign -->


<!-- leetcode-899-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Circular-order invariant | `leetcode/899/#step1` | With k=1 every reachable string is a rotation. |
| Adjacent swaps and reachability | `leetcode/899/#step2` | Positions one and two suffice to construct any adjacent swap. |

<!-- /leetcode-899-campaign -->


<!-- leetcode-902-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| First differing digit | `leetcode/902/#step1` | Partition same-length numbers at their first smaller digit. |
| Equal-prefix invariant | `leetcode/902/#step2` | Only the prefix equal to the bound needs further comparisons. |

<!-- /leetcode-902-campaign -->


<!-- leetcode-906-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Palindromic root generation | `leetcode/906/#step1` | Odd/even mirroring gives every positive palindromic root exactly once. |
| Super-palindrome filtering | `leetcode/906/#step2` | Inclusive bounds and the second palindrome test. |

<!-- /leetcode-906-campaign -->


<!-- leetcode-913-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Retrograde game solving | `leetcode/913/#step2` | Propagate one winning exit or exhaust all losing exits. |
| Residual draw states | `leetcode/913/#step4` | Prove draws after the forcing-win queue is exhausted. |

<!-- /leetcode-913-campaign -->


<!-- leetcode-924-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Connected components | `leetcode/924/#step2` | A component is saved exactly when its only initial seed is removed. |
| Graph traversal | `leetcode/924/#step0` | Infection reaches every node reachable from a remaining seed. |

<!-- /leetcode-924-campaign -->


<!-- leetcode-927-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Equal binary values and legal cuts | `leetcode/927/#step0` | Leading zeros preserve value; cut indices define nonempty parts. |
| Forced significant suffix | `leetcode/927/#step2` | Equal one counts fix starts; the final suffix fixes length and gap requirements. |
| Aligned prefix invariant | `leetcode/927/#step2` | Every checked aligned column must match across all three starts. |

<!-- /leetcode-927-campaign -->


<!-- leetcode-928-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Clean components and sole-source ownership | `leetcode/928/#step2` | Exclude original sources, then credit groups with one distinct infected boundary neighbor. |

<!-- /leetcode-928-campaign -->


<!-- leetcode-936-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Reverse stamping legality | `leetcode/936/#step1` | Only visible matches may be erased; each useful erase removes a new letter. |
| Blocker dependency queue | `leetcode/936/#step2` | Erasing a position decrements exactly the windows originally blocked by it. |
| Monotone erasure invariant | `leetcode/936/#step2` | Removing constraints cannot disable a legal window; reverse the productive erasures. |

<!-- /leetcode-936-campaign -->


<!-- leetcode-943-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Subset and endpoint DP | `leetcode/943/#step2` | Keep the minimum chain length for each selected subset and last word; reconstruct with predecessor pointers. |

<!-- /leetcode-943-campaign -->


<!-- leetcode-952-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prime-factor connectivity | `leetcode/952/#step2` | One representative per prime preserves every graph connection. |
| Union-find | `leetcode/952/#step2` | Merge input-index components without counting factor nodes. |

<!-- /leetcode-952-campaign -->


<!-- leetcode-1001-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Sparse line counts | `leetcode/1001/#step3` | Maintain exact row, column and diagonal counts for active lamps. |
| Read before mutation | `leetcode/1001/#step1` | Answer each query before removing adjacent lamps. |

<!-- /leetcode-1001-campaign -->


<!-- leetcode-1012-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Unique-digit complement counting | `leetcode/1012/#step2` | Subtract disjoint unique-digit blocks from the positive integer range. |
| Equal-prefix counting invariant | `leetcode/1012/#step3` | Count smaller prefixes and stop the equal path at its first repeated digit. |

<!-- /leetcode-1012-campaign -->


<!-- leetcode-1028-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| depth-marked preorder reconstruction | `leetcode/1028/#step1` | Read depth/value tokens and use the only-left-child guarantee. |
| ancestor path stack | `leetcode/1028/#step3` | Pop closed subtrees to expose the unique parent at depth minus one. |

<!-- /leetcode-1028-campaign -->


<!-- leetcode-1032-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Reversed trie and suffix invariant | `leetcode/1032/#step3` | Share backward word paths and stop at terminal or missing edges. |
| Stateful bounded stream | `leetcode/1032/#step5` | Keep only the longest-word window across queries. |

<!-- /leetcode-1032-campaign -->


<!-- leetcode-1036-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Bounded reachability search | `leetcode/1036/#step3` | Explore more than b² cells to certify membership in the common clear-line component. |
| Two-endpoint connectivity | `leetcode/1036/#step4` | Check both endpoints or directly reach the other endpoint. |

<!-- /leetcode-1036-campaign -->


<!-- leetcode-1044-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Suffix neighbor property | `leetcode/1044/#step2` | Equal prefixes form a contiguous sorted block. |
| Prefix doubling | `leetcode/1044/#step3` | Two width-k ranks order width-2k prefixes. |
| Kasai LCP reuse | `leetcode/1044/#step4` | Carry a certified h−1 prefix into the next start. |

<!-- /leetcode-1044-campaign -->


<!-- leetcode-1074-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Row-band compression | `leetcode/1074/#step2` | Fix two row boundaries to reduce rectangles to column intervals. |
| Prefix-frequency counting | `leetcode/1074/#step3` | Count earlier prefix sums before inserting the current prefix. |

<!-- /leetcode-1074-campaign -->


<!-- leetcode-1092-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Shortest common supersequence suffix DP | `leetcode/1092/#step3` | Derive and reconstruct an optimal common supersequence. |
| Supersequence hand calculation | `leetcode/1092/#step1` | Share characters while preserving both input orders. |

<!-- /leetcode-1092-campaign -->


<!-- leetcode-1095-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Mountain peak search | `leetcode/1095/#step2` | Derive the peak-containing interval from adjacent values. |
| Directional binary search | `leetcode/1095/#step3` | Search increasing then decreasing sides to return the smallest index. |

<!-- /leetcode-1095-campaign -->


<!-- leetcode-1096-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Scoped union and concatenation | `leetcode/1096/#step2` | Keep completed alternatives separate from the current product. |
| Recursive set parser | `leetcode/1096/#step3` | Return each brace group as an atom while preserving parent state. |

<!-- /leetcode-1096-campaign -->


<!-- leetcode-1106-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Boolean group reduction | `leetcode/1106/#step2` | Replace innermost completed groups by truth literals while preserving unresolved outer context. |
| Iterative Boolean parser | `leetcode/1106/#step3` | Use stack snapshots and operator-specific truth flags to parse each character once. |

<!-- /leetcode-1106-campaign -->


<!-- leetcode-1125-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Minimum team by exact skill coverage | `leetcode/1125/#step3` | Derive shortest-team DP using frozen before-round coverage states. |
| Coverage dominance counterexample | `leetcode/1125/#step2` | Explain why largest-skill greedy and equal-size coverage pruning fail. |

<!-- /leetcode-1125-campaign -->


<!-- leetcode-1147-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Shortest matching ends | `leetcode/1147/#step3` | Refine longer outer chunks to justify the greedy choice. |
| Chunk-count invariant | `leetcode/1147/#step3` | Fixed chunks plus the optimal unresolved middle. |

<!-- /leetcode-1147-campaign -->


<!-- leetcode-1157-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Strict-majority cancellation | `leetcode/1157/#step2` | Why deleting unlike pairs preserves a strict majority but not its count |
| Range majority verification | `leetcode/1157/#step3` | Merge segment summaries and count occurrences using sorted position lists |

<!-- /leetcode-1157-campaign -->


<!-- leetcode-1163-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Lexicographic suffix comparison | `leetcode/1163/#step0` | Compare substrings at their first differing character. |
| Discard invariant | `leetcode/1163/#step2` | A losing candidate and its certified prefix cannot return. |

<!-- /leetcode-1163-campaign -->


<!-- leetcode-1172-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Leftmost available stack | `leetcode/1172/#step1` | A min-heap selects the smallest non-full index. |
| Rightmost non-empty stack | `leetcode/1172/#step1` | The list tail and cleanup expose the rightmost non-empty stack. |

<!-- /leetcode-1172-campaign -->


<!-- leetcode-1178-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| bitmask | `leetcode/1178/#step2` | Encode the set of letters as bits. |
| subset enumeration | `leetcode/1178/#step2` | Visit the 2^6 subsets of the other six puzzle letters with (sub - 1) & rest. |

<!-- /leetcode-1178-campaign -->


<!-- leetcode-1187-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Last-value DP invariant | `leetcode/1187/#step1` | Minimum replacements for each possible final value of a processed prefix. |
| Smallest feasible replacement | `leetcode/1187/#step2` | Sorted arr2 and binary search preserve the most future room. |

<!-- /leetcode-1187-campaign -->


### Round11 · 法线角、Snell关系与全反射（2026-10-26）

| 概念 | 既有课程入口 | 口径 |
| --- | --- | --- |
| sin的坐标定义 | trig#step1 | 数学角从正X轴起；用于理解正弦值域，不直接传送光线方向。新增互链到下项。 |
| Snell与法线角 | reflection-refraction#snell-bridge | n₁sinθ₁=n₂sinθ₂；两角从界面法线起，n=c/v无量纲。与本课S2同一状态。 |
| 临界/无实折射解 | reflection-refraction#critical-proof | 仅n₁>n₂有θc=arcsin(n₂/n₁)；相等为沿界面极限，严格超过才进入无传播折射线分支。原S3控制与读数同源。 |

Atlas ordinary route `optics` connects existing unit-circle to one canonical `snell` node; it is not a prerequisite certification. [Scope/evidence](specs/reviews/refraction-normal-verification-20261026.md).


## 夜班新增（2026-10-30，批量注册；仅探针验证、待独立复评）

| 概念（中 / EN） | 专讲 slug#step | 那一步讲清什么 |
| --- | --- | --- |
| 活化能 · 反应要翻过的那座山 / Activation Energy · The Hill a Reaction Has to Climb | activation-energy#step0 | Energy hill |
| 血液循环 / Blood Circulation | blood-circulation#step0 | 血液循环 |
| 浮力与阿基米德 / Buoyancy & Archimedes | buoyancy-archimedes#step0 | 浮力与阿基米德 |
| 燃烧三要素 / The Fire Triangle | combustion-triangle#step0 | 燃烧三要素 |
| 圆锥曲线 / Conic Sections | conic-sections#step0 | 圆锥曲线 |
| 等高线 / Contour Lines | contour-lines#step0 | 等高线 |
| 密度 / Density | density#step0 | 密度 |
| 溶解与饱和 / Dissolution & Saturation | dissolution-saturation#step0 | 溶解与饱和 |
| DNA 复制与翻译 · 拉链、抄写和流水线 / DNA Replication and Translation · A Zipper, a Copy and an Assembly Line | dna-replication#step0 | Base pairing |
| 多普勒效应 · 驶近变尖，驶远变沉 / The Doppler Effect · Higher as It Approaches, Lower as It Leaves | doppler-effect#step0 | Still source |
| 电场 · 看不见的力画成图 / Electric Fields · Drawing an Invisible Force | electric-fields#step0 | 电场 · 看不见的力画成图 |
| 电化学 · 电子沿导线跑，还是被电推着跑 / Electrochemistry · Electrons Running Down the Wire, or Pushed Along | electrochemistry#step0 | Galvanic cell |
| 电磁感应 · 磁通量一变，电压就来 / Electromagnetic Induction · Change the Flux, Get a Voltage | electromagnetic-induction#step0 | Flux |
| 能量金字塔 · 为什么顶级捕食者那么少 / The Energy Pyramid · Why Top Predators Are Rare | energy-pyramid#step0 | Sunlight in |
| 酶 · 生物体内的催化剂 / Enzymes · Catalysts of the Living World | enzymes#step0 | Lock and key |
| 化学方程式配平 / Balancing Chemical Equations | equation-balancing#step0 | 化学方程式配平 |
| 食物网 / Food Webs | food-web#step0 | 食物网 |
| 同分异构体 · 同一组原子，不同的拼法 / Isomers · The Same Atoms, Put Together Differently | isomers#step0 | One formula, two molecules |
| 气体压强的微观图景 · 撞墙的账本 / The Microscopic Picture of Gas Pressure · A Ledger of Wall Hits | kinetic-theory#step0 | Pressure = wall hits |
| 经纬网 / Latitude & Longitude | latitude-longitude#step0 | 经纬网 |
| 磁场与洛伦兹力 · 力总是垂直于速度 / Magnetic Force · The Force Is Always Sideways to the Velocity | magnetic-force#step0 | Sideways force |
| 减数分裂 · 洗牌、切半，造配子 / Meiosis · Shuffle, Halve, Make Gametes | meiosis#step0 | Paired chromosomes |
| 分子构型 · 电子对互相躲开 / Molecular Shapes · Electron Pairs Keeping Out of Each Other\ | molecular-shapes#step0 | Spread out |
| 分子与原子 / Molecules & Atoms | molecules-atoms#step0 | 分子与原子 |
| 自然选择 · 胡椒蛾的颜色为什么翻转 / Natural Selection · Why the Peppered Moth Flipped Colour | natural-selection#step0 | Who gets eaten |
| 找规律 · 不画也能报出第 100 个 / Patterns · Name the 100th Without Drawing It | patterns-sequences#step0 | 找规律 · 不画也能报出第 100 个 |
| 元素周期律 · 周期表上的渐变 / Periodic Trends · Gradients Across the Periodic Table | periodic-trends#step0 | Heat map |
| pH 标度 / The pH Scale | ph-scale#step0 | pH 标度 |
| 光电效应 · 光是一份一份的 / The Photoelectric Effect · Light Comes in Packets | photoelectric-effect#step0 | Light on metal |
| 压强 / Pressure | pressure#step0 | 压强 |
| 共振 · 踩中节拍，小推也能荡高 / Resonance · Push in Time and a Small Force Goes a Long Way | resonance#step0 | Natural frequency |
| 地球公转与四季 / Earth’s Orbit & the Seasons | seasons-orbit#step0 | 地球公转与四季 |
| 滴定曲线 · 终点附近 pH 的“悬崖” / Titration Curves · The pH Cliff Near the End Point | titration-curves#step0 | Adding base |


## 夜班新增（2026-10-30，批量注册；仅探针验证、待独立复评）

| 概念（中 / EN） | 专讲 slug#step | 那一步讲清什么 |
| --- | --- | --- |
| 注意力机制 · 每个词决定看谁 / Attention · Every Word Decides Where to Look | attention-mechanism#step0 | 注意力机制 · 每个词决定看谁 |
| 平均数 · 移多补少 / Averages · Level by Pouring | averaging-leveling#step0 | 平均数 · 移多补少 |
| 反向传播 · 误差沿网络回流 / Backpropagation · Error Flows Back Through the Network | backpropagation#step0 | 反向传播 · 误差沿网络回流 |
| 多臂老虎机 · 探索还是利用 / Multi-Armed Bandits · Explore or Exploit | bandit-arms#step0 | 多臂老虎机 · 探索还是利用 |
| 条形图 · 让数字站成一排比高矮 / Bar Charts · Numbers Standing in a Row | bar-charts#step0 | 条形图 · 让数字站成一排比高矮 |
| 鸡兔同笼 · 先假设，差额会说话 / Chickens & Rabbits · Assume First, Let the Gap Speak | chicken-rabbit#step0 | 鸡兔同笼 · 先假设，差额会说话 |
| 圆的认识 · 圆规、半径与 π / The Circle · Compass, Radius and π | circle-intro#step0 | 圆的认识 · 圆规、半径与 π |
| 时钟与角度 · 两根针的赛跑 / Clocks & Angles · A Race Between Two Hands | clock-angles#step0 | 时钟与角度 · 两根针的赛跑 |
| 决策树与信息增益 / Decision Trees and Information Gain | decision-trees#step0 | 决策树与信息增益 |
| 词向量 · 把词摆成地图 / Word Embeddings · Words as a Map | embeddings#step0 | 词向量 · 把词摆成地图 |
| 浮与沉 · 排开的水托住了谁 / Float & Sink · What the Displaced Water Holds Up | float-sink#step0 | 浮与沉 · 排开的水托住了谁 |
| 不等式 · 天平倾斜，答案是一整段 / Inequalities · A Tilted Scale Has a Whole Range of Answers | inequalities#step0 | 不等式 · 天平倾斜，答案是一整段 |
| 间隔与植树 · 段数和点数差一 / Intervals & Fences · Gaps and Posts Differ by One | intervals-fences#step0 | 间隔与植树 · 段数和点数差一 |
| 反比例函数 · 此消彼长 / Inverse Proportion · One Up, One Down | inverse-proportion#step0 | 反比例函数 · 此消彼长 |
| 大语言模型如何逐词生成 / How an LLM Writes Word by Word | llm-sampling#step0 | 大语言模型如何逐词生成 |
| 磁铁 · 铁屑显出看不见的线 / Magnets · Iron Filings Reveal Unseen Lines | magnets#step0 | 磁铁 · 铁屑显出看不见的线 |
| 平均数、中位数、众数之争 · 三个“平均”三个故事 / Mean, Median, Mode · Three “Averages”, Three Stories | mean-median-mode#step0 | 平均数、中位数、众数之争 · 三个“平均”三个故事 |
| 月相 · 从地球看被照亮的那一半 / Moon Phases · The Lit Half, Seen from Earth | moon-phases#step0 | 月相 · 从地球看被照亮的那一半 |
| 过拟合 / Overfitting | overfitting#step0 | 过拟合 |
| PageRank · 随机冲浪者最后停在哪 / PageRank · Where the Random Surfer Ends Up | pagerank#step0 | PageRank · 随机冲浪者最后停在哪 |
| 位值与计数器 · 满十进一 / Place Value & the Counting Frame · Ten Makes One | place-value#step0 | 位值与计数器 · 满十进一 |
| 多边形内角和 · 撕下来拼一拼 / Polygon Angle Sums · Tear and Rearrange | polygon-angles#step0 | 多边形内角和 · 撕下来拼一拼 |
| 概率与频率 · 转得越多，越贴近概率 / Probability & Frequency · The More Spins, the Closer to the Probability | probability-frequency#step0 | 概率与频率 · 转得越多，越贴近概率 |
| 实数与数轴 · √2 落在哪一点 / Real Numbers & the Number Line · Where √2 Lands | real-number-line#step0 | 实数与数轴 · √2 落在哪一点 |
| 递归与分治 · 把大问题劈成小问题 / Recursion and Divide-and-Conquer · Splitting a Big Problem Into Small Ones | recursion-divide#step0 | 递归与分治 · 把大问题劈成小问题 |
| 相似与缩放 · 长度、面积、体积各变几倍 / Similarity & Scaling · Lengths, Areas and Volumes Each Change Differently | similarity-scaling#step0 | 相似与缩放 · 长度、面积、体积各变几倍 |
| 简单电路 · 电流要走一圈 / Simple Circuits · Current Must Go Round | simple-circuits#step0 | 简单电路 · 电流要走一圈 |
| 二元一次方程组 · 两条直线的交点 / Simultaneous Equations · Where Two Lines Meet | simultaneous-equations#step0 | 二元一次方程组 · 两条直线的交点 |
| 声音从振动来 · 米粒会跳的鼓 / Sound from Vibration · A Drum with Jumping Rice | sound-vibration#step0 | 声音从振动来 · 米粒会跳的鼓 |
| 三视图 · 三张影子拼回立体 / Three Views · Three Shadows Rebuild a Solid | three-views#step0 | 三视图 · 三张影子拼回立体 |
| 水的循环 · 一滴水的旅行 / The Water Cycle · One Drop’s Journey | water-cycle#step0 | 水的循环 · 一滴水的旅行 |
| 小波 · 让窗口随频率伸缩 / Wavelets · Windows That Stretch With Frequency | wavelets#step0 | 小波 · 让窗口随频率伸缩 |


## 夜班新增（2026-10-30，批量注册；仅探针验证、待独立复评）

| 概念（中 / EN） | 专讲 slug#step | 那一步讲清什么 |
| --- | --- | --- |
| 哈希 · 把任意输入压成固定指纹 / Hashing · Squeezing Any Input Into a Fixed Fingerprint | hashing#step0 | 哈希 · 把任意输入压成固定指纹 |
| 极限与 ε–δ · 你说多近，我就能多近 / Limits and ε–δ · Name How Close, and I Can Get That Close | limits-epsilon#step0 | 极限与 ε–δ · 你说多近，我就能多近 |


## 夜班新增（2026-10-30，批量注册；仅探针验证、待独立复评）

| 概念（中 / EN） | 专讲 slug#step | 那一步讲清什么 |
| --- | --- | --- |
| 大气环流与季风 · 风从哪里来 / Atmospheric Circulation & Monsoons · Where Winds Come From | atmospheric-circulation#step0 | Uneven heating |
| 拍卖 · 报价与真话 / Auctions · Bidding and Telling the Truth | auctions#step0 | First price |
| 二项分布到正态 · 钉板上长出的钟形 / Binomial to Normal · The Bell Curve Growing on a Pegboard | binomial-normal#step0 | Paths |
| 黑体辐射 · 热的物体为什么发光 / Blackbody Radiation · Why Hot Things Glow | blackbody-radiation#step0 | Colour and T |
| 碳循环 · 大气里的碳去了哪里 / The Carbon Cycle · Where the Atmosphere’s Carbon Goes | carbon-cycle#step0 | Stocks and flows |
| 卡诺循环 · 热机的效率上限 / The Carnot Cycle · The Ceiling on Heat-Engine Efficiency | carnot-cycle#step0 | Work is area |
| 混沌与三体 · 初始差一丝，结果天壤 / Chaos and the Three-Body Problem · Tiny Differences, Huge Outcomes | chaos-threebody#step0 | Sensitivity |
| 卷积神经网络的特征图 · 小窗口怎样“看”图 / CNN Feature Maps · How a Small Window “Sees” an Image | cnn-feature-maps#step0 | Sliding window |
| 复利与贴现 · 时间是钱的形状 / Compound Interest & Discounting · Time Is the Shape of Money | compound-interest#step0 | Simple vs compound |
| 排列与组合 · 数清楚有多少种 / Permutations & Combinations · Counting How Many Ways | counting-permutations#step0 | Multiply steps |
| 双缝实验 · 一颗一颗的粒子，也走出干涉条纹 / The Double-Slit Experiment · Single Particles Still Build Fringes | double-slit#step0 | Fringe spacing |
| 期望 · 彩票、骰子、保险放在同一台秤上 / Expected Value · Lotteries, Dice and Insurance on One Scale | expected-value#step0 | Weighted sum |
| 外部性与公地悲剧 · 账记在谁头上 / Externalities & the Tragedy of the Commons · Who Pays the Bill | externalities#step0 | Private market |
| 眼睛与眼镜 · 为什么近视要戴凹透镜 / The Eye and Glasses · Why Short-Sightedness Needs a Concave Lens | eye-vision#step0 | Eye as camera |
| 引力透镜 · 宇宙里的凸透镜 / Gravitational Lensing · A Cosmic Convex Lens | gravitational-lensing#step0 | Bending of light |
| 万有引力与轨道 · 横着扔出去，会落下、绕圈还是飞走 / Gravity and Orbits · Throw It Sideways: Fall, Circle or Escape | gravity-orbits#step0 | Inverse square |
| 假设检验与 p 值 · 法庭模型判硬币冤不冤 / Hypothesis Testing & p-Values · A Courtroom for a Coin | hypothesis-testing#step0 | The p-value |
| 马尔可夫链 · 下一步只看现在 / Markov Chains · The Next Step Depends Only on Now | markov-chains#step0 | One step |
| 机械能守恒 · 过山车的能量账本 / Conservation of Mechanical Energy · The Roller Coaster’s Energy Ledger | mechanical-energy#step0 | Trade-off |
| 牛顿运动定律 · F = ma 是调出来的 / Newton’s Laws of Motion · F = ma, Tuned by Hand | newton-laws#step0 | 牛顿运动定律 · F = ma 是调出来的 |
| 牛顿法求根 · 沿切线一刀跳向零点 / Newton’s Method · Leap to the Root Along a Tangent | newton-method#step0 | 牛顿法求根 · 沿切线一刀跳向零点 |
| 微分方程相图 · 捕食者与猎物的回路 / ODE Phase Portraits · Predators and Prey in a Loop | ode-phase-portraits#step0 | 微分方程相图 · 捕食者与猎物的回路 |
| 欧姆定律 · 电流是调出来的 / Ohm’s Law · Current You Tune by Hand | ohms-law#step0 | 欧姆定律 · 电流是调出来的 |
| 泊松过程 · 随机到达的规律 / The Poisson Process · The Pattern in Random Arrivals | poisson-process#step0 | 泊松过程 · 随机到达的规律 |
| 囚徒困境与演化博弈 · 合作怎样活下来 / The Prisoner’s Dilemma & Evolutionary Games · How Cooperation Survives | prisoners-dilemma#step0 | 囚徒困境与演化博弈 · 合作怎样活下来 |
| 抛体与圆周 · 一直在掉，但总掉不到地上 / Projectiles & Circular Motion · Always Falling, Never Landing | projectile-circular#step0 | 抛体与圆周 · 一直在掉，但总掉不到地上 |
| 量子隧穿 · 穿墙的是概率，不是子弹 / Quantum Tunnelling · What Passes Through the Wall Is a Probability | quantum-tunneling#step0 | 量子隧穿 · 穿墙的是概率，不是子弹 |
| 回归与相关 · 散点云里拉一条最贴的线 / Regression & Correlation · The Best Line Through a Cloud | regression-correlation#step0 | 回归与相关 · 散点云里拉一条最贴的线 |
| 狭义相对论 · 同时性的线倾斜了 / Special Relativity · The Lines of “Now” Tilt | relativity#step0 | 狭义相对论 · 同时性的线倾斜了 |
| 风险池化与保险 · 一万人各摊一点 / Risk Pooling & Insurance · Ten Thousand People Each Chip In | risk-pooling#step0 | 风险池化与保险 · 一万人各摊一点 |
| RSA 公钥加密 · 乘起来容易，拆开来难 / RSA Public-Key Encryption · Easy to Multiply, Hard to Split | rsa-encryption#step0 | RSA 公钥加密 · 乘起来容易，拆开来难 |
| 地震波探地心 · 地核是被波“照”出来的 / Seismic Waves · The Core Was “Lit Up” by Waves | seismic-waves#step0 | 地震波探地心 · 地核是被波“照”出来的 |
| 数列与求和 · 叠砖与棋盘麦粒 / Sequences & Series · Stacked Bricks and Chessboard Grains | sequences-series#step0 | 数列与求和 · 叠砖与棋盘麦粒 |
| 串联与并联 · 电流的分与合 / Series & Parallel · Splitting and Merging Current | series-parallel#step0 | 串联与并联 · 电流的分与合 |
| 最短路 · 从起点像洪水一样漫开 / Shortest Path · Flooding Out From the Start | shortest-path#step0 | 最短路 · 从起点像洪水一样漫开 |
| 立体几何 · 转一转，再切一刀 / Solid Geometry · Turn It, Then Cut It | solid-geometry#step0 | 立体几何 · 转一转，再切一刀 |
| 声音是波 · 看见自己的声音 / Sound Is a Wave · Seeing Your Own Voice | sound-waves#step0 | 声音是波 · 看见自己的声音 |
| 泰勒级数 · 把曲线一项项贴上去 / Taylor Series · Patch the Curve Term by Term | taylor-series#step0 | 泰勒级数 · 把曲线一项项贴上去 |
| 向量 · 有方向的量 / Vectors · Quantities With a Direction | vectors#step0 | 向量 · 有方向的量 |

## 投资图谱（2026-10-30，首批）

投资知识地图在 `investment/atlas/`：12 概念、22 联系、5 问题路线、5 分区
（基础概念 / 市场与工具 / 风险 / 估值 / 行为；行为分区首批为空，如实显示
“即将到来”）。每题沿问题链走进对应交互课（step 锚点见主表 129–138 行）；
主图谱节点（复利、方差、风险分摊、供需、概率）以跨图深链引用，不在投资图内
复制节点。许可：定义本站原创，Investor.gov 仅术语对照，OpenStax / Saylor /
Khan 原文零引用，Wikidata 仅结构化数据；统一许可表见 `investment/atlas/sources.html`。

## 阶跃响应（2026-11-08，Claude Code 新增；仅自检、待独立复评）

| 概念（中 / EN） | 专讲 path#step | 那一步讲清什么 |
| --- | --- | --- |
| 阻尼比 ζ / Damping ratio | engineering/control/step-response#step1 | 欠/临界/过阻尼三种形状，旧曲线保留对比 |
| 超调与峰值时间 / Overshoot & peak time | engineering/control/step-response#step2 | 超调只由 ζ 决定，实测与公式并排 |
| 2% 调节时间、固有频率 ωn / Settling time & natural frequency | engineering/control/step-response#step3 | ωn 整体压缩时间轴，4/(ζωn) 只是估算 |
| 二阶系统极点 / Second-order poles | engineering/control/step-response#step4 | 极点夹角 ↔ ζ，到原点距离 ↔ ωn，离虚轴距离 ↔ 衰减 |

入链：pid-control 终章 → step-response#step2。出链：resonance#step1、laplace#step4、pid-control#step3。

## 信号检测论（2026-11-08，Claude Code 新增；仅自检、待独立复评）

| 概念（中 / EN） | 专讲 path#step | 那一步讲清什么 |
| --- | --- | --- |
| 命中率与虚报率 / Hit & false-alarm rates | psychology/cognition/signal-detection#step1 | 证据强度分布 + 判据，模拟试验逐批累积 |
| 判据 / 反应偏向 c / Criterion & response bias | psychology/cognition/signal-detection#step2 | 移判据线 H、F 同涨同落，c = −[z(H)+z(F)]/2 |
| 敏感度 d' / Sensitivity d' | psychology/cognition/signal-detection#step3 | 两分布距离，d' = z(H) − z(F) |
| ROC 曲线 / ROC curve | psychology/cognition/signal-detection#step4 | 同 d' 不同判据连成弧；医生与机器例子 |
| 代价与基础率决定最佳判据 / Optimal criterion | psychology/cognition/signal-detection#step5 | 期望代价曲线的最低点 |

出链：binomial-normal#step3、bayes-updating#step2、hypothesis-testing#step2/#step3、memory-attention#step1。

## 无知之幕（2026-11-08，Claude Code 新增；仅自检、待独立复评）

| 概念（中 / EN） | 专讲 path#step | 那一步讲清什么 |
| --- | --- | --- |
| 无知之幕 / Veil of ignorance | psychology/ethics/veil-of-ignorance#step0 | 先选社会再抽位置，抽样记录累积 |
| 平均原则（海萨尼）/ Average rule (Harsanyi) | psychology/ethics/veil-of-ignorance#step1 | 等概率假设下累计平均趋向平均值 |
| 最大最小原则（罗尔斯）/ Maximin (Rawls) | psychology/ethics/veil-of-ignorance#step2 | 比较最差位置；罗尔斯的适用条件 |
| 风险厌恶与确定性等价 / Risk aversion & certainty equivalent | psychology/ethics/veil-of-ignorance#step3 | η 从平均过渡到最差（教学旋钮） |
| 再分配与效率代价 / Redistribution vs. efficiency | psychology/ethics/veil-of-ignorance#step4 | 各规则的最好再分配比例 |

出链：expected-value#step0/#step4、ethics-decisions#step1/#step2、risk-pooling#step1。

## 元音空间（2026-11-08，Claude Code 新增；仅自检、待独立复评）

| 概念（中 / EN） | 专讲 path#step | 那一步讲清什么 |
| --- | --- | --- |
| 基频与谐波 / Fundamental frequency & harmonics | language/phonology/vowel-space#step0 | F0 定音高，谐波是 F0 的整数倍 |
| 共振峰 / Formants | language/phonology/vowel-space#step0 | 声道共鸣放大的峰 F1–F3（示意谱） |
| F1–F2 元音平面 / F1–F2 vowel plane | language/phonology/vowel-space#step1 | 10 个元音的男性平均点（P&B 1952 数据） |
| 说话人差异 / Speaker differences | language/phonology/vowel-space#step2 | 男、女、儿童三圈整体错开 |
| 最近模板识别 / Nearest-template recognition | language/phonology/vowel-space#step3 | 只看绝对频率：儿童 10 个只认对 3 个 |
| 说话人归一化 / Speaker normalisation | language/phonology/vowel-space#step4 | 按组几何平均缩放后 10/10 |

出链：fourier#step5、resonance#step3、exponents-logarithms#step3、phonemes#step0/#step1。

## 数字没有说谎，结论却错了（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 均值回归 / Regression to the mean | probability/everyday/numbers-lie#c1 | 按一次成绩挑出来的极端者，下一次会向平均靠拢，什么都不做也一样。 |
| 小样本波动更大 / Small samples swing more | probability/everyday/numbers-lie#c2 | 样本越小平均数摆得越厉害，排行榜的两头都挤满小样本。 |
| 幸存者偏差 / Survivorship bias | probability/everyday/numbers-lie#c3 | 失败者从数据里消失，留下来的平均值就会好看，哪怕谁都没本事。 |
| 多重比较 / Many comparisons | probability/everyday/numbers-lie#c4 | 检验做得够多，巧合的「显著」迟早出现，只报告那一个就是在挑运气。 |
| 辛普森悖论与混杂因素 / Simpson's paradox and confounding | probability/everyday/numbers-lie#c5 | 各组人员构成不同时，合计的结论可以和每一组的结论相反。 |
| 忽视基础比率 / Base-rate neglect | probability/everyday/numbers-lie#c6 | 一个检测结果意味着什么，取决于检测之前这件事有多常见。 |
| 相对风险与绝对风险 / Relative versus absolute risk | probability/everyday/numbers-lie#c7 | 「风险增加 100%」只是一个比值，不知道原来有多大，它几乎什么都没说。 |
| 长尾里的平均数与中位数 / Mean versus median in a long tail | probability/everyday/numbers-lie#c8 | 分布有长尾时，平均数被少数极端值拖走，大多数人低于平均。 |
| 古德哈特定律 / Goodhart's law | probability/everyday/numbers-lie#c9 | 一个度量变成奖惩的依据后，人们会改善这个数字，不一定改善它原本代表的东西。 |
| 拿到一个结论问的六个问题 / Six questions to ask of a conclusion | probability/everyday/numbers-lie#c10 | 先问数字是怎么来到你面前的，再问它说明了什么。 |

图谱关系：章与章之间 3 条（多为后一章复用前一章的模型或结论）；跨页关系连到站内 regression-correlation、probability-frequency#step1、hypothesis-testing、bayes-diagnostics#step3、bayes-updating#step1、mean-median-mode。概念清单与别名见 `probability/everyday/numbers-lie/REGISTRY.json`。

## 身体是怎么稳住的（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 进出平衡与设定点 / Inflow, outflow and the set point | biology/body/body-in-balance#ch1 | 流出量跟存量成正比时，存量会自己停在“进水 ÷ 漏的比例”处，被推开后差距按固定时间减半。 |
| 半衰期与给药平台 / Half-life and the dosing plateau | biology/body/body-in-balance#ch2 | 按时服药，体内药量约五个半衰期后到平台；漏服与补双倍各有什么后果。 |
| 酒精的零级消除 / Zero-order elimination of alcohol | biology/body/body-in-balance#ch3 | 分解酒精的酶很快饱和，每小时只能清除差不多固定的量，所以下降是直线、喝得太快就没有平台。 |
| 血糖的负反馈 / Blood glucose as negative feedback | biology/body/body-in-balance#ch4 | 胰岛素和胰高血糖素把血糖往回推；反应太弱会偏高很久，太晚又太猛会跌过头。 |
| 发烧是设定点上调 / Fever as a raised set point | biology/body/body-in-balance#ch5 | 致热原把体温设定点拨高，所以发烧时发冷、退烧时出汗；中暑的高热则是散热到了上限。 |
| 剂量—反应与治疗窗 / Dose–response and the therapeutic window | biology/body/body-in-balance#ch6 | 有效浓度和有害浓度之间的距离；同样的总量分几次吃、清除变慢，会让体内的量落在窗里还是窗外。 |
| 心输出量 = 心率 × 每搏量 / Cardiac output = heart rate × stroke volume | biology/body/body-in-balance#ch7 | 运动时身体守住的是供氧，心率和每搏量被调动；锻炼降低静息心率，年龄压低心率上限。 |
| 抗生素与耐药的筛选 / Antibiotics and selection for resistance | biology/body/body-in-balance#ch8 | 浓度落在敏感菌和耐药菌的 MIC 之间时，药会替耐药菌清出地方；提前停药是否偏向耐药，取决于剂量。 |
| 群体免疫阈值 / Herd immunity threshold | biology/body/body-in-balance#ch9 | 免疫比例超过 1 − 1/R₀ 时，每个病例平均传给不到一个人，疫情自己熄灭。 |

图谱关系：章与章之间 8 条（多为后一章复用前一章的模型或结论）；跨页关系连到站内 enzymes、pid-control#step1、blood-circulation、natural-selection、public-health#step0。概念清单与别名见 `biology/body/body-in-balance/REGISTRY.json`。

## 一部手机里的十个道理（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| GPS 怎样定位：伪距与钟差 / How GPS finds you: pseudoranges and clock bias | tech/devices/inside-a-phone#gps | 手机量信号走了多久，把自己的钟差当成未知数，多用一颗卫星把它解出来。 |
| 加速度计：弹簧上的检测质量 / Accelerometer: a proof mass on a spring | tech/devices/inside-a-phone#accel | 加速度计量的是弹簧托住硅块的力，所以静止时读出重力、自由落体时读出零。 |
| 惯性导航为什么会漂 / Why dead reckoning drifts | tech/devices/inside-a-phone#accel | 把加速度积分两次得到位置，一个很小的零点偏差会按时间的平方放大，所以要用 GPS 校正。 |
| 电容触摸屏与插值定位 / Capacitive touch and interpolation | tech/devices/inside-a-phone#touch | 手指改变电极网的电容，按相邻几根电极的读数加权平均，定位精度远细于电极间距。 |
| 散粒噪声与多帧叠加 / Shot noise and frame stacking | tech/devices/inside-a-phone#camera | 光子随机到达，数到 N 个涨落约 √N；暗处照片发花，夜景模式靠叠加多帧降低噪声。 |
| 同色异谱：屏幕怎样骗过眼睛 / Metamerism: how a screen fools the eye | tech/devices/inside-a-phone#screen | 眼睛只量三种视锥的三个数，红绿子像素一起亮就能和黄光一样；纯光谱色落在三原色色域之外。 |
| 压缩：只存猜不中的部分 / Compression: store only the surprise | tech/devices/inside-a-phone#compress | 先预测再存残差，图像越好猜文件越小；噪声猜不中，所以暗光照片文件更大。 |
| 路径损耗与香农容量 / Path loss and Shannon capacity | tech/devices/inside-a-phone#radio | 信号随距离按幂律衰减，速率上限 B·log₂(1+S/N)；小区边缘缺的是信噪比，加宽带宽帮不上忙。 |
| 汉明码：多发三个比特改正一个错 / Hamming code: three extra bits fix one error | tech/devices/inside-a-phone#ecc | 三个互相重叠的校验位，失败的组合指向翻错的那一位；两个错同时出现就会改错。 |
| 基站切换与迟滞 / Cell handover and hysteresis | tech/devices/inside-a-phone#handover | 新基站要强出一截余量才切换，挡住阴影衰落造成的来回乱跳；余量太大又会守着弱基站。 |
| 电池内阻：电量为什么会跳 / Battery internal resistance: why the percentage jumps | tech/devices/inside-a-phone#battery | 端电压 = 开路电压 − I·R；冷天内阻变大，大电流下提前跌破关机电压，暖和后又“回来”。 |
| 看懂任何设备的三个问题 / Three questions for any device | tech/devices/inside-a-phone#method | 它量的是哪个很小的量？噪声是什么？用什么办法把两者分开？附一张手机常见现象的排查表。 |

图谱关系：章与章之间 4 条（多为后一章复用前一章的模型或结论）；跨页关系连到站内 relativity、gravity-orbits、newton-laws、integral#step2、kalman#step2、poisson-process、central-limit-theorem#step3、entropy#step2、modulation#step1、signal-detection#step3、ohms-law、electrochemistry。概念清单与别名见 `tech/devices/inside-a-phone/REGISTRY.json`。

## 钱是从哪里来的（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 钱是一张人人都收的欠条 / Money as an IOU everyone accepts | economics/money/where-money-comes-from#ch1 | 物物交换要两个愿望同时对上；一张所有人都信得过的欠条把一笔交易拆成两半。 |
| 贷款创造存款 / Loans create deposits | economics/money/where-money-comes-from#ch2 | 银行放贷时同时写下一笔贷款和一笔新存款，还款时这笔存款消失。 |
| 银行挤兑与存款保险 / Bank runs and deposit insurance | economics/money/where-money-comes-from#ch3 | 银行没亏钱，只要足够多的人同时来取也会倒；存款保险和最后贷款人拆掉了这个临界点。 |
| 货币数量与通胀 / Money growth and inflation | economics/money/where-money-comes-from#ch4 | 长期看，钱和转手速度加起来比东西长得快，物价就涨；短期里多出来的钱先变成产出，供给冲击也能单独推高物价。 |
| 通胀的赢家和输家 / Who wins and loses from inflation | economics/money/where-money-comes-from#ch5 | 意外的通胀把财富从储户搬到固定利率的借款人；预料之中的通胀已经写进了利率，不搬运财富。 |
| 利息是时间的价格 / Interest as the price of time | economics/money/where-money-comes-from#ch6 | 名义利率约等于时间的价格加上预期通胀；按利率把未来的钱折回今天，就是现值。 |
| 等额本息与提前还款 / Loan amortisation and extra payments | economics/money/where-money-comes-from#ch7 | 每月先付剩余本金的利息，剩下才减本金，所以前几年主要在付利息；多还的钱全部减本金。 |
| 利率传导与时滞 / Monetary transmission and its lags | economics/money/where-money-comes-from#ch8 | 央行利率经过市场利率、贷款利率和家庭预算，一到两三年后才落到物价上；浮动利率越多，传得越快越强。 |
| 购买力平价与汇率 / Purchasing power parity and exchange rates | economics/money/where-money-comes-from#ch9 | 长期看通胀高的货币会贬值；短期里资金流动让汇率偏离平价，偏离减半要好几年。 |

图谱关系：章与章之间 7 条（多为后一章复用前一章的模型或结论）；跨页关系连到站内 compound-interest、interest-rates-bonds#step3。概念清单与别名见 `economics/money/where-money-comes-from/REGISTRY.json`。

## 同一批选票，不同的赢家（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 五种计票规则 / Five counting rules | society/civics/same-votes-different-winner#ch1 | 相对多数、两轮决选、即时决选、波达计数和孔多塞两两对决，对同一批选票可以选出不同的赢家。 |
| 搅局者与无关选项独立 / The spoiler effect and independence of irrelevant alternatives | society/civics/same-votes-different-winner#ch2 | 一个赢不了的候选人加入，就能把胜利从一个人手里交到另一个人手里。 |
| 迪韦尔热倾向 / Duverger's tendency | society/civics/same-votes-different-winner#ch2 | 只看第一名的单议席选举里，选民会把三方竞争收缩成两方；这是倾向，不是定律。 |
| 中位选民定理 / The median voter theorem | society/civics/same-votes-different-winner#ch3 | 选民排在一条线上时，靠近中位选民的候选人一对一谁也赢不了；议题多于一个时这一点消失。 |
| 孔多塞悖论（多数循环） / The Condorcet paradox (majority cycles) | society/civics/same-votes-different-winner#ch4 | 每个人的排序都一致，多数人的偏好却可以 A 胜 B、B 胜 C、C 又胜 A。 |
| 策略投票与吉巴德–萨特斯韦特定理 / Strategic voting and the Gibbard–Satterthwaite theorem | society/civics/same-votes-different-winner#ch5 | 三个以上候选人时，每种非独裁的规则都存在说假话更划算的局面。 |
| 阿罗不可能定理 / Arrow's impossibility theorem | society/civics/same-votes-different-winner#ch6 | 没有哪种只看排序的规则能同时满足几条合理要求；每种规则都在某一条上让步。 |
| 席位分配与阿拉巴马悖论 / Apportionment and the Alabama paradox | society/civics/same-votes-different-winner#ch7 | 1880 年按最大余数法，众议院从 299 席加到 300 席，阿拉巴马反而少了一席。 |
| 选区划分与效率差距 / Gerrymandering and the efficiency gap | society/civics/same-votes-different-winner#ch8 | 同样的选民，只改选区边界，席位就能从 1 席变到 6 席。 |
| 孔多塞陪审团定理 / Condorcet's jury theorem | society/civics/same-votes-different-winner#ch9 | 每人略好于抛硬币且独立判断时，多数越大越可靠；略差于硬币或互相跟风时，结论反过来。 |
| 怎样读“这个制度很公平” / How to read a claim that a system is fair | society/civics/same-votes-different-winner#ch10 | 公平是一份清单：守住了哪几条，放弃了哪几条，放弃的那条会不会在你关心的情形里出事。 |

图谱关系：章与章之间 7 条（多为后一章复用前一章的模型或结论）；跨页关系连到站内 game-theory#step0、auctions、binomial-normal、veil-of-ignorance#step0。概念清单与别名见 `society/civics/same-votes-different-winner/REGISTRY.json`。

## 一堆开关是怎么学会算数的（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 开关组成逻辑门 / Switches Make Logic Gates | computing/systems/switches-that-compute#ch1 | 两个开关串联是与、并联是或、常闭是非，真值表由开关是否导通决定。 |
| 与非门的通用性 / NAND Is Universal | computing/systems/switches-that-compute#ch2 | 非、与、或、异或都能只用与非门拼出，最少分别要 1、2、3、4 个。 |
| 二进制计数 / Counting in Binary | computing/systems/switches-that-compute#ch3 | n 个开关有 2ⁿ 种样子，8 个开关表示 0 到 255，255 加 1 绕回 0。 |
| 加法器与进位链 / Adders and the Carry Chain | computing/systems/switches-that-compute#ch4 | 半加器、全加器排成行波进位加法器；进位每多走一列多等约 4 个门延迟，最坏 32 个。 |
| 补码与溢出 / Two's Complement and Overflow | computing/systems/switches-that-compute#ch5 | 减法 = 加上取反再加 1，同一个加法器多一根线就会减；越过 127 与 −128 的缝就是溢出。 |
| 锁存器与亚稳态 / Latches and Metastability | computing/systems/switches-that-compute#ch6 | 两个与非门首尾相接就能记住一位；S、R 同时松开时会振荡或随机落到一边。 |
| 时钟、触发器与计数器 / Clocks, Flip-Flops and Counters | computing/systems/switches-that-compute#ch7 | 寄存器加上加法器和时钟就是计数器；时钟周期短于最长路径时会收下错误的值。 |
| 多路选择器与 ALU / Multiplexers and the ALU | computing/systems/switches-that-compute#ch8 | 控制线挑选答案；比较两个数就是相减再看 Z 和 C 标志。 |
| 存储程序与取指执行 / Stored Programs and Fetch–Execute | computing/systems/switches-that-compute#ch9 | 一台 16 字节、7 条指令的机器，用重复加法做乘法；指令也只是内存里的数。 |
| 浮点数为什么不精确 / Why Floating Point Is Inexact | computing/systems/switches-that-compute#ch10 | 0.1 在二进制里写不完，存进有限的尾数要取整，所以 0.1 + 0.2 得到 0.30000000000000004。 |
| 真实处理器：规模而非新原理 / Real Processors: Scale, Not New Principles | computing/systems/switches-that-compute#ch11 | 流水线、先行进位、缓存和多核都是同样零件的更多份；附 2038 年问题等可带走的结论。 |

图谱关系：章与章之间 11 条（多为后一章复用前一章的模型或结论）；跨页关系连到站内 place-value、binary-search#step0、negative-numbers#step0。概念清单与别名见 `computing/systems/switches-that-compute/REGISTRY.json`。

## 黑洞到底是什么（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 逃逸速度与史瓦西半径 / Escape speed and the Schwarzschild radius | earth/astronomy/what-is-a-black-hole#ch1 | 质量压得越小逃逸速度越大，压到 rₛ = 2GM/c² 时等于光速；这是启发式算法，真正的视界来自广义相对论。 |
| 黑洞的大小与“密度” / Black hole size and 'density' | earth/astronomy/what-is-a-black-hole#ch2 | 视界半径和质量成正比，按体积平均的“密度”与质量平方成反比：超大质量黑洞可以比水还稀。 |
| 黑洞不会“吸” / Black holes don't suck | earth/astronomy/what-is-a-black-hole#ch3 | 同样的距离，黑洞的引力和同样重的恒星一样：把太阳换成同质量的黑洞，地球轨道不变。 |
| 最内稳定圆轨道与光子球 / Innermost stable orbit and the photon sphere | earth/astronomy/what-is-a-black-hole#ch4 | 离黑洞几个 rₛ 以内引力比牛顿说的强：轨道进动，3 rₛ 以内没有稳定圆轨道，1.5 rₛ 处光可以绕圈。 |
| 潮汐力与面条化 / Tides and spaghettification | earth/astronomy/what-is-a-black-hole#ch5 | 头脚之间的引力差在视界上与质量平方成反比：小黑洞在视界外就把人撕开，大黑洞可以平安穿过。 |
| 引力时间膨胀与引力红移 / Gravitational time dilation and redshift | earth/astronomy/what-is-a-black-hole#ch6 | 悬停在 r 处的钟按 √(1 − rₛ/r) 变慢，越近视界越慢；GPS 卫星每天要为此修正几十微秒。 |
| 黑洞的影子 / The black hole shadow | earth/astronomy/what-is-a-black-hole#ch7 | 瞄准中心 2.6 rₛ 以内的光都被吞掉，所以看到的黑影约是视界的 2.6 倍；EHT 拍到的人马座 A* 与之一致。 |
| 恒星 S2 称出人马座 A* / Weighing Sgr A* with the star S2 | earth/astronomy/what-is-a-black-hole#ch8 | S2 绕银河系中心一圈 16 年，开普勒第三定律给出约 426 万个太阳质量挤在约 120 个日地距离以内。 |
| 引力波与黑洞合并 / Gravitational waves from merging black holes | earth/astronomy/what-is-a-black-hole#ch9 | 两个黑洞绕转时辐射引力波、越绕越快，频率上扫成“啁啾”；GW150914 是 36 和 29 个太阳质量的合并。 |
| 黑洞到底是什么：霍金辐射与本页的边界 / What a black hole is: Hawking radiation and the limits | earth/astronomy/what-is-a-black-hole#ch10 | 总结：远看是质量，近看改变轨道、时间和光；霍金辐射对天体黑洞可以忽略，视界以内本页不做断言。 |

图谱关系：章与章之间 3 条（后一章复用前一章的模型或结论）；跨页关系 3 条，连到站内概念 gravity-orbits、relativity、gravitational-lensing。概念清单与别名见 `earth/astronomy/what-is-a-black-hole/REGISTRY.json`。

## 疫苗是怎么保护人的（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 初次免疫应答：和病毒赛跑 / Primary immune response: the race against the virus | biology/body/how-vaccines-work#ch1 | 病毒几个小时翻一倍，没见过它的 B 细胞从很低的起点扩增，一个多星期才追上；病已经生了。 |
| 二次免疫应答与记忆细胞 / Secondary response and memory cells | biology/body/how-vaccines-work#ch2 | 疫苗让免疫系统先打一场没有危险的仗，留下记忆细胞；第二次应答起点高，所以又快又多。抗体会消退，记忆细胞撑得久得多。 |
| 防感染与防重症 / Protection against infection vs severe disease | biology/body/how-vaccines-work#ch3 | 抗体在门口拦，几个月就变薄；记忆细胞在里面追。所以打过疫苗的人仍可能被感染，但病毒涨得低、病得轻得多。 |
| 疫苗效力：相对风险降低 / Vaccine efficacy as relative risk reduction | biology/body/how-vaccines-work#ch4 | 效力 = 1 − 两组发病风险之比，用随机对照试验的病例数算出；它不是“打了的人里有多少会生病”，也不告诉你绝对风险和不确定性。 |
| 病例里打过疫苗的比例 / The vaccinated share of cases | biology/body/how-vaccines-work#ch5 | 接种率越高，病例里打过疫苗的人越多，哪怕疫苗很有效；接种率超过 1 ÷ (2 − 效力) 时，病例里就以打过疫苗的人居多。 |
| 需要的接种率：阈值 ÷ 效力 / Coverage needed: threshold ÷ efficacy | biology/body/how-vaccines-work#ch6 | 疫苗不完美时，挡住流行需要的接种率是 (1 − 1/R₀) ÷ 效力；超过 100% 时光靠这种疫苗挡不住。接种率越接近这个线，打不了针的婴儿越安全。 |
| 保护消退与加强针 / Waning protection and boosters | biology/body/how-vaccines-work#ch7 | 保护按半衰期消退，每个病例能传给的人数慢慢爬回 1 以上；回到 1 要多久按对数取决于余量，加强间隔要赶在它前面。 |
| 读懂疫苗数字的三个问题 / Three questions for any vaccine number | biology/body/how-vaccines-work#ch8 | 防的是什么、什么时候测的？跟谁比、分母是多少？够不够挡住传播？ |

图谱关系：章与章之间 4 条（后一章复用前一章的模型或结论）；跨页关系 4 条，连到站内概念 relative-vs-absolute-risk、base-rate-neglect、epidemic-r0、herd-immunity-threshold。概念清单与别名见 `biology/body/how-vaccines-work/REGISTRY.json`。

## 一点点二氧化碳 · 地球为什么会变暖（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 行星能量平衡与有效温度 / Planetary energy balance and effective temperature | earth/climate/why-the-planet-warms#ch1 | 吸收的阳光 S(1−α)/4 要等于放出的红外 σT⁴；没有大气的地球会停在约 255 K，比观测的 288 K 冷 33 K。 |
| 温室效应：一层只挡红外的大气 / Greenhouse effect: one infrared-absorbing layer | earth/climate/why-the-planet-warms#ch2 | 空气层让阳光通过、吸收地面红外并向下退回一半，地面要放出更多热才能平衡；吸收比例 0.76 时地面正好 288 K。 |
| 排放高度：越高越冷，从高处散热 / Emission height: cooler air higher up radiates to space | earth/climate/why-the-planet-warms#ch3 | 地球向太空散热的地方在高空，高空总是那个约 255 K；加厚大气把排放层抬高，下面就要更暖。 |
| “已经饱和”与对数强迫 / "Already saturated" and logarithmic forcing | earth/climate/why-the-planet-warms#ch4 | 15 微米吸收带的中心早已不透明，但两侧的坡随浓度变黑，所以每翻一倍挡住的红外差不多一样多：约 3.7–4.7 W/m²。 |
| 气候反馈：一度变三度 / Climate feedbacks: one degree becomes three | earth/climate/why-the-planet-warms#ch5 | 加倍二氧化碳本身只带来约 1.2 K；水汽、冰雪和云把升温一轮一轮放大，合起来到约 3.4 K。 |
| 为什么敏感度的区间这么宽 / Why the climate sensitivity range is so wide | earth/climate/why-the-planet-warms#ch6 | 敏感度 = 无反馈升温 ÷ (1 − f)。f 的不确定是对称的，除出来的敏感度却拖着一条长长的高尾巴。 |
| 海洋的拖延与时间常数 / Ocean lag and the time constant | earth/climate/why-the-planet-warms#ch7 | 海洋像一锅需要慢慢烧开的水：二氧化碳加倍那年只走完一部分升温，剩下的要几十到几百年，取决于参与的水有多深。 |

图谱关系：章与章之间 4 条（后一章复用前一章的模型或结论）；跨页关系 5 条，连到站内概念 blackbody-radiation、climate-energy、exp-log、climate-feedback、carbon-cycle。概念清单与别名见 `earth/climate/why-the-planet-warms/REGISTRY.json`。

## 天为什么是蓝的（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 天空光是被空气拐弯的阳光 / Skylight is sunlight scattered by air | physics/optics/why-the-sky-is-blue#ch1 | 天空本身不发光；整层空气拐走约 20% 的蓝光、约 5% 的红光，落到地面的那一半就是天空的光。 |
| 瑞利散射的 1/λ⁴ 定律 / Rayleigh's 1/λ⁴ law | physics/optics/why-the-sky-is-blue#ch2 | 比光波小得多的粒子里，电子被光推着晃，发出的光强与频率的四次方成正比，所以 450 纳米蓝光的散射约是 700 纳米红光的 6 倍。 |
| 天空光的光谱峰在紫外 / The skylight spectrum peaks in the ultraviolet | physics/optics/why-the-sky-is-blue#ch3 | 把黑体阳光的光谱乘上 1/λ⁴，模型里的最强处从约 500 纳米挪到紫外（真实阳光的紫外到地面前已被臭氧吸收）；可见范围内，紫光段的能量多于蓝光段。 |
| 为什么天不是紫的：眼睛的三种视锥 / Why the sky isn't violet: the eye's three cones | physics/optics/why-the-sky-is-blue#ch4 | 眼睛只报告三种视锥各被激发多少；紫光段带来 44% 的能量却只贡献约 1% 的亮度，整片光谱读出来是掺了白的蓝（主波长 476 纳米）。 |
| 落日为什么是红的：大气质量 / Why sunsets are red: air mass | physics/optics/why-the-sky-is-blue#ch5 | 太阳越低，光在空气里走的路越长（贴着地平线约 38 倍），蓝光被拐走得最多，剩下橙红。 |
| 头顶最蓝、地平线发白 / Deepest blue overhead, white at the horizon | physics/optics/why-the-sky-is-blue#ch6 | 看向地平线时视线很长，拐进来的蓝光又在半路被拐走，颜色趋向照亮空气的阳光本身；远山发淡发白是同一回事（空气透视）。 |
| 米氏散射：云为什么是白的 / Mie scattering: why clouds are white | physics/optics/why-the-sky-is-blue#ch7 | 颗粒比光波大得多时（云滴约 4–17 微米），各种颜色被散射得差不多一样多；和光波差不多大时，散射起伏，甚至偏爱红光，让太阳发蓝。 |
| 火星的天空：黄褐的白天、蓝色的日落 / The Martian sky: butterscotch by day, blue at sunset | physics/optics/why-the-sky-is-blue#ch8 | 火星空气太稀（440 纳米的瑞利光学厚度约 0.01），天空颜色由微米级、吸收蓝光的尘埃决定；尘埃把蓝光向前散射，日落时太阳附近发蓝。 |
| 多次散射与臭氧：简单模型漏掉的 / Multiple scattering and ozone: what the simple model misses | physics/optics/why-the-sky-is-blue#ch9 | 天顶约四分之一的蓝光被拐过不止一次；黄昏时天顶仍然是蓝的，主要靠臭氧 Chappuis 带的吸收（太阳在地平线时约占 66%）。 |

图谱关系：章与章之间 6 条（后一章复用前一章的模型或结论）；跨页关系 2 条，连到站内概念 blackbody-radiation、interference。概念清单与别名见 `physics/optics/why-the-sky-is-blue/REGISTRY.json`。

## 每个月的房贷，钱到底还到哪儿去了（长文，2026-11-11，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 名义年利率、月利率与实际年利率 / Nominal rate, periodic rate and effective annual rate | economics/money/where-a-mortgage-payment-goes#ch1 | 年利率 4% 按月计息时，每月用 0.333%，滚满一年是 4.07%：同一个利率的三个名字。 |
| 月供公式（等额本息） / The level-payment (annuity) formula | economics/money/where-a-mortgage-payment-goes#ch2 | 月供是让欠款在最后一个月正好还清的那个数：M = P·i ÷ (1 − (1 + i)^−n)。 |
| 还款表：为什么前几年主要还利息 / The amortisation schedule: why early payments are mostly interest | economics/money/where-a-mortgage-payment-goes#ch3 | 利息按还欠着的钱算，所以前几年月供大多是利息；4%、30 年的贷款要到第 153 个月本金才超过利息。 |
| 等额本金与等额本息 / Equal-principal versus equal-payment repayment | economics/money/where-a-mortgage-payment-goes#ch4 | 等额本金总利息少，只是因为平均欠得少；按贷款利率折现，两种还法都正好等于借的钱。 |
| 提前还款：缩短年限还是减少月供 / Prepaying: shorten the term or lower the payment | economics/money/where-a-mortgage-payment-goes#ch5 | 提前还的钱直接减本金；省多少利息取决于何时还、怎么还，但按贷款利率折现两种方式都正好减少那笔钱。 |
| 浮动利率：利率变了月供怎么变 / Floating rates: what a rate change does to the payment | economics/money/where-a-mortgage-payment-goes#ch6 | 利率重定后，要么按剩余年限重算月供，要么月供不变、年限变；月供不够付利息时欠款会越还越多。 |
| 真实年利率：内部收益率与分期手续费 / The true annual rate: IRR and flat-fee instalments | economics/money/where-a-mortgage-payment-goes#ch7 | 按原始本金收手续费的分期，真实年利率远高于表面数字（例子里 12 期约为 1.8 倍）；用内部收益率把所有现金流折平就能算出来。 |
| 通胀、实际利率与提前还贷的机会成本 / Inflation, the real rate and the opportunity cost of prepaying | economics/money/where-a-mortgage-payment-goes#ch8 | 通胀让固定月供变轻；比较提前还贷和另作他用（都按名义收益算），标尺是贷款利率而不是通胀。 |
| 拿到贷款合同时能自己算的事 / What you can work out from a loan contract | economics/money/where-a-mortgage-payment-goes#ch9 | 三个问题：每期利率多少、费用按什么算、什么会改变还款表。 |

图谱关系：章与章之间 5 条（后一章复用前一章的模型或结论）；跨页关系 4 条，连到站内概念 compound-interest、loan-amortisation、monetary-transmission、inflation-winners-losers。概念清单与别名见 `economics/money/where-a-mortgage-payment-goes/REGISTRY.json`。

## 酱豆腐为什么好吃（长文，2026-11-12，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 蛋白质切成氨基酸才有味道 / Protein has to be cut into amino acids before you taste it | food/flavor/why-fermented-tofu-tastes-good#ch1 | 随机切断肽键时，游离氨基酸的比例约为切开比例的平方；豆腐 0.24% 游离，腐乳约 6%–25%。还说明了腐乳、酱豆腐、红方、白方、青方的关系。 |
| 内切酶和外切酶的配合 / Endopeptidases and exopeptidases working together | food/flavor/why-fermented-tofu-tastes-good#ch2 | 霉菌两天造出酶，酶在盐卤里切几个月；内切酶造出链头，外切酶才有地方剪，两种一起远快于各自之和。口感为什么变得像奶油。 |
| 鲜味与鲜味相乘 / Umami and umami synergy | food/flavor/why-fermented-tofu-tastes-good#ch3 | 鲜味来自谷氨酸，核苷酸让它成倍放大；用 Yamaguchi 等效鲜味浓度算腐乳烧肉。 |
| 盐、水分活度和谁能活 / Salt, water activity and what can grow | food/flavor/why-fermented-tofu-tastes-good#ch4 | Pitzer 模型算盐水的水分活度，对照各致病菌的最低生长值；盐越多越安全，酶也越慢。 |
| 气味活度值：闻到的不是最多的 / Odour activity value: what you smell is not what is most abundant | food/flavor/why-fermented-tofu-tastes-good#ch5 | 浓度除以阈值才决定闻到什么；腐乳的酯香从哪来。 |
| 松花蛋：碱渗进蛋里 / Century egg: alkali soaking into an egg | food/flavor/why-fermented-tofu-tastes-good#ch6 | 松花蛋不是发酵食品：氢氧化钠从壳外扩散进来，让蛋清凝成胶，碱多了又会化；颜色、松花和马尿谣言。 |
| 发酵食物是同一个原理吗 / Do fermented foods work by the same principle? | food/flavor/why-fermented-tofu-tastes-good#ch7 | 腐乳和松花蛋只有一半相同；酱油、奶酪、火腿、鱼露、纳豆、臭豆腐：谁来切、切什么、什么挡住坏菌。 |
| 为什么有人觉得臭 / Why some people find it stinky | food/flavor/why-fermented-tofu-tastes-good#ch8 | 冲淡以后剩下的气味组合不同；臭的分子还没有定论；对气味的喜欢是学来的。 |
| 钠、生物胺和铅：机制与标准 / Sodium, biogenic amines and lead: mechanisms and standards | food/flavor/why-fermented-tofu-tastes-good#ch9 | 腐乳的钠含量、青方的生物胺、皮蛋铅限量在 GB 2762 里的变化；只讲机制和标准。 |

图谱关系：章与章之间 5 条（后一章复用前一章的模型或结论）；跨页只有 seeAlso，没有写关系。概念清单与别名见 `food/flavor/why-fermented-tofu-tastes-good/REGISTRY.json`。这是「饮食与风味」分类的第一页，图谱里归在「物质与变化」分区。

## 酱油是怎么酿出来的（长文，2026-11-12，Claude Code 新增；独立评审：另一个 Claude Code 会话）

| 概念（中 / EN） | 专讲 path#章 | 那一章讲清什么 |
| --- | --- | --- |
| 酱油的三段：制曲、酱醪、加热 / Soy sauce in three stages: koji, moromi, heating | food/flavor/how-soy-sauce-gets-its-flavor#ch1 | 两三天养曲霉，几个月让盐水里的乳酸菌和酵母接力，最后几十分钟加热；时间轴上的点由后面的模型算出。 |
| 制曲：先养一批酶 / Koji: growing a batch of enzymes | food/flavor/how-soy-sauce-gets-its-flavor#ch2 | 曲霉长在蒸黄豆和炒小麦上，两三天造出蛋白酶和淀粉酶；生长放热，曲床太厚不翻就超过 40 °C。逻辑斯谛生长加热量平衡的模型。 |
| 为什么酱油要加小麦 / Why soy sauce uses wheat | food/flavor/how-soy-sauce-gets-its-flavor#ch3 | 黄豆给蛋白质，小麦给淀粉和糖；按比例算出的糖决定后面的酵母吃不吃得饱。溜酱油、浓口、中式 80:20 与 70:30 的比较。 |
| 盐水里的接力：乳酸菌和酵母 / The relay in brine: lactic bacteria then yeast | food/flavor/how-soy-sauce-gets-its-flavor#ch4 | 嗜盐四联球菌先产酸把 pH 拉到 5 以下，鲁氏接合酵母才能在浓盐里接棒产酒精和香气；在模型里，盐超过约 20.6% 或温度太低，接力就失败。 |
| 酱油为什么是黑的 / Why soy sauce is brown | food/flavor/how-soy-sauce-gets-its-flavor#ch5 | 氨基酸和糖的美拉德反应生成类黑精；阿伦尼乌斯方程换算加热、室温和冰箱的差别，结论取决于在酱油上还没测准的活化能。开瓶后变深还和氧化有关。 |
| 酱油的香从哪来 / Where soy sauce aroma comes from | food/flavor/how-soy-sauce-gets-its-flavor#ch6 | 酵母带来酒精、HEMF 和 3-甲硫基丙醇，念珠菌把小麦的酚类变成 4-乙基愈创木酚，加热生成呋喃酮。 |
| 氨基酸态氮：瓶子上的数字 / Amino-acid nitrogen: the number on the bottle | food/flavor/how-soy-sauce-gets-its-flavor#ch7 | 甲醛滴定数的是游离氨基，加进去的谷氨酸钠和铵盐也会被数进去；GB/T 18186 的特级到三级，2025 版的铵盐上限 28%，以及日本 JAS 按总氮分级。 |
| 酿半年和做几天：酿造酱油、低盐固态和酸水解 / Six months or a few days: brewed, low-salt solid-state and acid-hydrolysed | food/flavor/how-soy-sauce-gets-its-flavor#ch8 | 高盐稀态走完整个接力；低盐固态更快；酸水解几天切完蛋白质、会生成 3-MCPD，在中国现行规定下不能叫酱油（GB 2717-2018 和市场监管总局 2021 年公告；3-MCPD 限量见 GB 2762-2025）。 |
| 酱油为什么那么咸 / Why soy sauce is so salty | food/flavor/how-soy-sauce-gets-its-flavor#ch9 | 浓盐水是酿造条件的一部分；日本几种酱油每 100 克含钠约 5.1–6.3 克，淡口比浓口更咸。只讲含量和机制。 |

图谱关系：章与章之间 5 条（后一章复用前一章的模型或结论）；跨页只有 seeAlso，没有写关系。概念清单与别名见 `food/flavor/how-soy-sauce-gets-its-flavor/REGISTRY.json`。「饮食与风味」分类的第二页，图谱里归在「物质与变化」分区。

<!-- GENERATED:atlas-nodes -->
## 三、图谱节点索引（生成，勿手改）

2662 个概念 · 5965 条关系 · 11 个分区 · 由 scripts/build-atlas-data.cjs --concept-map 生成。节点排序与 data.js 一致（分区序、学段序、order、id）。

### 01 数学基础 / Mathematical tools

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 乘法的面积模型 · 交换律与分配律 / Multiplication as area · commutative and distributive laws | ../math/arithmetic/area-model/#step1 | area-model#step1 |
| 鸡兔同笼 · 先假设，差额会说话 / Chickens & Rabbits · Assume First, Let the Gap Speak | ../math/arithmetic/chicken-rabbit/#step2 | chicken-rabbit#step2 |
| 圆的认识 · 圆规、半径与 π / The Circle · Compass, Radius and π | ../math/geometry/circle-intro/#step3 | circle-intro#step3 |
| 除法与余数 / Division with remainders | ../math/arithmetic/division-remainder/#step1 | division-remainder#step1 |
| 方程与天平 · 两边同做一件事 / Equations as a balance · do the same to both sides | ../math/algebra/equation-scale/#step1 | equation-scale#step1 |
| 分数 · 把整体平均切开来数 / Fractions · cutting the whole into equal parts | ../math/arithmetic/fractions/#step1 | fractions#step1 |
| 间隔与植树 · 段数和点数差一 / Intervals & Fences · Gaps and Posts Differ by One | ../math/arithmetic/intervals-fences/#step2 | intervals-fences#step2 |
| 负数 · 0 的另一边 / Negative numbers · the other side of zero | ../math/arithmetic/negative-numbers/#step0 | negative-numbers#step0 |
| 找规律 · 不画也能报出第 100 个 / Patterns · Name the 100th Without Drawing It | ../math/algebra/patterns-sequences/#step2 | patterns-sequences#step2 |
| 周长与面积 · 一圈和里面 / Perimeter vs area · around and inside | ../math/geometry/perimeter-area/#step1 | perimeter-area#step1 |
| 位值与计数器 · 满十进一 / Place Value & the Counting Frame · Ten Makes One | ../math/arithmetic/place-value/#step2 | place-value#step2 |
| 轴对称与旋转对称 / Line symmetry & rotational symmetry | ../math/geometry/symmetry-rotation/#step0 | symmetry-rotation#step0 |
| 平面直角坐标系 · 点的地址 / The coordinate plane · addresses for points | ../math/algebra/coordinate-plane/#step2 | coordinate-plane#step2 |
| 0 为什么不能做除数 / Why you can’t divide by zero | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch1 | why-you-cannot-divide-by-zero |
| 最大公因数与辗转相除法 / Greatest common divisor & Euclid’s algorithm | ../math/arithmetic/number-combinatorics/#step1 | number-combinatorics#step1 |
| 不等式 · 天平倾斜，答案是一整段 / Inequalities · A Tilted Scale Has a Whole Range of Answers | ../math/algebra/inequalities/#step3 | inequalities#step3 |
| 圆周角定理 · 恰好一半 / The inscribed angle theorem · exactly half | ../math/geometry/circle-angles/#step1 | circle-angles#step1 |
| 反比例函数 · 此消彼长 / Inverse Proportion · One Up, One Down | ../math/algebra/inverse-proportion/#step2 | inverse-proportion#step2 |
| 二次函数与抛物线 / Quadratic functions & parabolas | ../math/algebra/parabola/#step2 | parabola#step2 |
| 多边形内角和 · 撕下来拼一拼 / Polygon Angle Sums · Tear and Rearrange | ../math/geometry/polygon-angles/#step2 | polygon-angles#step2 |
| 质因数分解 / Prime factorisation | ../math/arithmetic/number-combinatorics/#step0 | number-combinatorics#step0 |
| 勾股定理 / The Pythagorean theorem | ../math/geometry/pythagoras/#step1 | pythagoras#step1 |
| 实数与数轴 · √2 落在哪一点 / Real Numbers & the Number Line · Where √2 Lands | ../math/arithmetic/real-number-line/#step2 | real-number-line#step2 |
| 相似与缩放 · 长度、面积、体积各变几倍 / Similarity & Scaling · Lengths, Areas and Volumes Each Change Differently | ../math/geometry/similarity-scaling/#step2 | similarity-scaling#step2 |
| 二元一次方程组 · 两条直线的交点 / Simultaneous Equations · Where Two Lines Meet | ../math/algebra/simultaneous-equations/#step4 | simultaneous-equations#step4 |
| 直线斜率 / Straight-line slope | ../math/algebra/linear-functions/#step2 | linear-functions#step2 |
| 立体几何 / Solid Geometry | ../math/geometry/solid-geometry/#step2 | solid-geometry#step2 |
| 长方体的空间对角线 / The space diagonal of a box | ../math/geometry/space-diagonal/#step1 | space-diagonal#step1 |
| 三视图 · 三张影子拼回立体 / Three Views · Three Shadows Rebuild a Solid | ../math/geometry/three-views/#step3 | three-views#step3 |
| 0 ÷ 0：每个数都是答案 / 0 ÷ 0: every number is an answer | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch2 | why-you-cannot-divide-by-zero |
| 电脑除以 0：Infinity、NaN 与报错 / Dividing by zero on a computer: Infinity, NaN and errors | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch7 | why-you-cannot-divide-by-zero |
| “约克敦”号与除以 0（1997） / USS Yorktown and the division by zero (1997) | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch8 | why-you-cannot-divide-by-zero |
| 0.999… 等于 1 / 0.999… equals 1 | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch9 | why-you-cannot-divide-by-zero |
| 负负为什么得正 / Why a negative times a negative is positive | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch10 | why-you-cannot-divide-by-zero |
| 0 的 0 次方 / 0 to the power of 0 | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch10 | why-you-cannot-divide-by-zero |
| 能除以 0 的数系：射影直线、黎曼球面和轮 / Systems where you can divide by zero: projective line, Riemann sphere, wheels | ../math/arithmetic/why-you-cannot-divide-by-zero/#ch6 | why-you-cannot-divide-by-zero |
| 复数与旋转 / Complex rotation | ../math/algebra/complex-numbers/#step4 | complex-numbers#step4 |
| 复利与贴现 / Compound interest & discounting | ../investment/rates/compound-interest/#step1 | compound-interest#step1 |
| 圆锥曲线 / Conic sections | ../math/geometry/conic-sections/#step1 | conic-sections#step1 |
| 排列与组合 / Permutations & combinations | ../probability/basics/counting-permutations/#step3 | counting-permutations#step3, number-combinatorics#step2 |
| 导数与瞬时变化率 / Derivatives & instantaneous rates | ../math/calculus/derivative/#step2 | derivative#step2 |
| 付息越来越勤，逼近自然常数 e / Euler's number e: the limit of ever more frequent interest | ../math/calculus/what-is-eulers-number/#ch2 | what-is-eulers-number |
| 指数与对数 / Exponents & logarithms | ../math/algebra/exponents-logarithms/#step2 | exponents-logarithms#step2 |
| 期望 / Expected value | ../probability/basics/expected-value/#step1 | expected-value#step1 |
| 黄金分割比：全长比长截等于长截比短截 / The golden ratio: whole to longer as longer to shorter | ../math/arithmetic/is-the-golden-ratio-real/#ch1 | is-the-golden-ratio-real |
| 和弦功能与终止式 / Chord function & cadences | ../math/applied/music-theory/#step2 | music-theory#step2 |
| 定积分与有符号累加 / Definite integral & signed accumulation | ../math/calculus/integral/#step2 | integral#step2 |
| 同分异构体 / Isomers | ../chemistry/matter/isomers/#step1 | isomers#step1 |
| 分子构型与极性 / Molecular shapes and polarity | ../chemistry/matter/molecular-shapes/#step0 | molecular-shapes#step0 |
| 音程与频率比 / Musical intervals & frequency ratios | ../math/applied/music-theory/#step0 | music-theory#step0 |
| 元素周期律 / Periodic trends | ../chemistry/matter/periodic-trends/#step2 | periodic-trends#step2 |
| 数列与求和 / Sequences & Series | ../math/algebra/sequences-series/#step1 | sequences-series#step1 |
| 向量与线性变换 / Vectors & linear maps | ../math/linear-algebra/vectors/#step0 | vectors#step0, vectors#step1 |
| eˣ 的陡度等于高度 / eˣ is its own slope | ../math/calculus/what-is-eulers-number/#ch3 | what-is-eulers-number |
| 斐波那契数列：相邻两项的比走向黄金分割 / Fibonacci sequence: ratios of neighbours approach the golden ratio | ../math/arithmetic/is-the-golden-ratio-real/#ch3 | is-the-golden-ratio-real |
| 自然对数 ln：长到 b 要多久 / The natural logarithm ln: the time to grow to b | ../math/calculus/what-is-eulers-number/#ch4 | what-is-eulers-number |
| 叶序与黄金角：向日葵的螺旋为什么是 34 和 55 / Phyllotaxis and the golden angle: why sunflowers show 34 and 55 spirals | ../math/arithmetic/is-the-golden-ratio-real/#ch5 | is-the-golden-ratio-real |
| 对数螺旋与鹦鹉螺：不是黄金螺旋 / The logarithmic spiral and the nautilus: not a golden spiral | ../math/arithmetic/is-the-golden-ratio-real/#ch7 | is-the-golden-ratio-real |
| 1/e 与 37%：全部落空、错排和最佳选择 / 1/e and 37%: all misses, derangements and the best choice | ../math/calculus/what-is-eulers-number/#ch6 | what-is-eulers-number |
| 指数衰减：冷却、药物、放射性是一个方程 / Exponential decay: cooling, medicine and radioactivity in one equation | ../math/calculus/what-is-eulers-number/#ch7 | what-is-eulers-number |
| 黄金分割的传说：帕特农、金字塔、脸和审美 / Golden ratio myths: Parthenon, pyramids, faces and beauty | ../math/arithmetic/is-the-golden-ratio-real/#ch8 | is-the-golden-ratio-real |
| 欧拉恒等式：转半圈到 −1 / Euler's identity: half a turn to −1 | ../math/calculus/what-is-eulers-number/#ch8 | what-is-eulers-number |
| 前沿：花盘怎样长出斐波那契数，这种排列有多古老 / Frontier: how flower heads make Fibonacci numbers, and how old the pattern is | ../math/arithmetic/is-the-golden-ratio-real/#ch10 | is-the-golden-ratio-real |
| 前沿：e、π 与沙努埃尔猜想（2026 年 12 月） / Frontier: e, π and Schanuel's conjecture (December 2026) | ../math/calculus/what-is-eulers-number/#ch10 | what-is-eulers-number |
| 凸函数：局部最低就是全局最低 / Convex functions: a local minimum is the global one | ../math/calculus/the-best-under-constraints/#ch1 | the-best-under-constraints |
| 行列式 · 有符号的面积倍率 / The determinant · a signed area scale factor | ../math/linear-algebra/linear-transform/#step2 | linear-transform#step2 |
| 特征向量 / Eigenvectors | ../math/linear-algebra/eigenvectors/#step1 | eigenvectors#step1 |
| 词向量 / Word embeddings | ../computing/ml/embeddings/#step1 | embeddings#step1 |
| 外部性与庇古税 / Externalities and Pigouvian taxes | ../math/applied/externalities/#step3 | externalities#step3 |
| 拉普拉斯变换 / Laplace transform | ../signal/transforms/laplace/#step1 | laplace#step1 |
| 极限与 ε–δ 定义 / Limits & the ε–δ definition | ../math/calculus/limits-epsilon/#step1 | limits-epsilon#step1 |
| Mandelbrot 集 · 迭代出来的分形 / The Mandelbrot set · a fractal grown by iteration | ../math/calculus/mandelbrot/#step1 | mandelbrot#step1 |
| 矩阵 · 把整个平面搬走 / Matrices · moving the whole plane | ../math/linear-algebra/linear-transform/#step0 | linear-transform#step0 |
| 牛顿法求根 / Newton’s Method for Roots | ../math/calculus/newton-method/#step2 | newton-method#step2 |
| PageRank / PageRank | ../computing/algorithms/pagerank/#step2 | pagerank#step2 |
| RSA 公钥加密 / RSA Public-Key Encryption | ../computing/systems/rsa-encryption/#step3 | rsa-encryption#step3 |
| 正弦与余弦 / Sine & cosine | ../math/geometry/trigonometry/#step3 | trigonometry#step3 |
| 奇异值分解：旋转、拉伸、再旋转 / The SVD: rotate, stretch, rotate | ../math/linear-algebra/how-much-is-in-a-table/#ch1 | how-much-is-in-a-table |
| 泰勒级数 / Taylor Series | ../math/calculus/taylor-series/#step2 | taylor-series#step2 |
| 单位圆 / Unit circle | ../math/geometry/trigonometry/#step1 | trigonometry#step1 |
| 拉格朗日乘数：约束值多少 / Lagrange multipliers: what a constraint is worth | ../math/calculus/the-best-under-constraints/#ch2 | the-best-under-constraints |
| 低秩近似与埃卡特–杨定理 / Low-rank approximation and Eckart–Young | ../math/linear-algebra/how-much-is-in-a-table/#ch2 | how-much-is-in-a-table |
| KKT 条件：哪条约束在起作用 / KKT conditions: which constraints bind | ../math/calculus/the-best-under-constraints/#ch3 | the-best-under-constraints |
| 主成分分析：数据的主方向 / PCA: the main directions of data | ../math/linear-algebra/how-much-is-in-a-table/#ch3 | how-much-is-in-a-table |
| 最小二乘的几何与伪逆 / The geometry of least squares and the pseudoinverse | ../math/linear-algebra/how-much-is-in-a-table/#ch4 | how-much-is-in-a-table |
| 线性规划与单纯形法：答案在角上 / Linear programming and the simplex method: the answer is at a corner | ../math/calculus/the-best-under-constraints/#ch4 | the-best-under-constraints |
| 对偶：每个问题都有一个影子问题 / Duality: every problem has a shadow problem | ../math/calculus/the-best-under-constraints/#ch5 | the-best-under-constraints |
| 矩阵分解与补全：推荐系统怎么猜分 / Matrix factorisation and completion: how recommenders guess | ../math/linear-algebra/how-much-is-in-a-table/#ch5 | how-much-is-in-a-table |
| 噪声的奇异值：马尔琴科–帕斯图尔带 / The singular values of noise: the Marchenko–Pastur band | ../math/linear-algebra/how-much-is-in-a-table/#ch6 | how-much-is-in-a-table |
| 随机梯度的噪声与临界批量 / Stochastic gradient noise and the critical batch size | ../math/calculus/the-best-under-constraints/#ch6 | the-best-under-constraints |
| 整数规划与分支定界：为什么整数难 / Integer programming and branch and bound: why whole numbers are hard | ../math/calculus/the-best-under-constraints/#ch7 | the-best-under-constraints |
| 低秩的前沿：随机化 SVD、LoRA 的秩、嵌入的维数（2026） / The low-rank frontier: randomised SVD, LoRA rank, embedding dimension (2026) | ../math/linear-algebra/how-much-is-in-a-table/#ch7 | how-much-is-in-a-table |
| 最优化的前沿：内点法、一阶求解器、学出来的启发式（2026） / The optimisation frontier: interior points, first-order solvers, learned heuristics (2026) | ../math/calculus/the-best-under-constraints/#ch8 | the-best-under-constraints |

### 02 运动与波动 / Motion & waves

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 浮与沉 · 排开的水托住了谁 / Float & Sink · What the Displaced Water Holds Up | ../physics/matter/float-sink/#step1 | float-sink#step1 |
| 相似三角形与小孔倒像 / Similar triangles & pinhole inversion | ../physics/optics/pinhole-camera/#geometry-bridge | pinhole-camera |
| 声音从振动来 · 米粒会跳的鼓 / Sound from Vibration · A Drum with Jumping Rice | ../physics/waves/sound-vibration/#step2 | sound-vibration#step2 |
| 浮力与阿基米德原理 / Buoyancy & Archimedes' principle | ../physics/matter/buoyancy-archimedes/#step1 | buoyancy-archimedes#step1 |
| 凸透镜成像规律 / Convex-lens images | ../physics/optics/lens/#step2 | lens#step2 |
| 眼睛与眼镜 / The eye and glasses | ../physics/optics/eye-vision/#step2 | eye-vision#step2 |
| 杠杆与滑轮 · 力矩与省力 / Levers & pulleys · torque and mechanical advantage | ../physics/mechanics/lever-pulley/#step1 | lever-pulley#step1 |
| 动量与碰撞 · 速度不是全部 / Momentum & Collisions · Speed Is Not the Whole Story | ../physics/mechanics/momentum-collision/#step2 | momentum-collision#step2 |
| 压强 / Pressure | ../physics/matter/pressure/#step0 | pressure#step0 |
| Snell关系与全反射 / Snell relation & total internal reflection | ../physics/optics/reflection-refraction/#snell-bridge | reflection-refraction |
| 声音是波 / Sound Is a Wave | ../physics/waves/sound-waves/#step1 | sound-waves#step1 |
| 速度–时间图 / Velocity–time graphs | ../physics/mechanics/velocity-vt/#step1 | velocity-vt#step1 |
| Alpha 与图像合成 / Alpha and compositing | ../arts/film/how-green-screen-works/#ch2 | how-green-screen-works |
| 似动与闪烁融合 / Apparent motion and flicker fusion | ../arts/film/how-film-editing-works/#ch1 | how-film-editing-works |
| 闭合类时曲线：绕回自己过去的路 / Closed timelike curves: paths into your own past | ../physics/modern/is-time-travel-possible/#ch3 | is-time-travel-possible |
| 三种视锥，三个数：三色视觉与色盲 / Three cones, three numbers: trichromacy and colour blindness | ../arts/colour/what-colour-is/#ch1 | what-colour-is |
| 多普勒效应 / The Doppler effect | ../physics/waves/doppler-effect/#step2 | doppler-effect#step2 |
| 直达声与早期反射 / Direct sound and early reflections | ../arts/architecture/why-concert-halls-sound-good/#ch1 | why-concert-halls-sound-good |
| 等效原理 / The equivalence principle | ../physics/modern/how-gravity-bends-time/#ch2 | how-gravity-bends-time |
| 曝光三要素：光圈、快门、ISO 按档互换 / The exposure triangle: trading aperture, shutter and ISO in stops | ../arts/visual/how-a-camera-makes-a-picture/#ch7 | how-a-camera-makes-a-picture |
| 沟槽调制：一条沟存下所有声音 / Groove modulation: all the sound in one groove | ../arts/music/how-vinyl-records-work/#ch2 | how-vinyl-records-work |
| 泛音与音色 / Harmonics and timbre | ../arts/music/why-notes-sound-good-together/#ch1 | why-notes-sound-good-together |
| 琴身怎样把弦的振动变成声音 / How a body turns string vibration into sound | ../arts/music/how-instruments-make-sound/#ch2 | how-instruments-make-sound |
| 叠加与干涉 / Superposition & interference | ../physics/waves/interference/#step1 | interference#step1 |
| 高岭石脱羟基：泥不再是泥 / Kaolinite dehydroxylation: when clay stops being mud | ../arts/craft/how-porcelain-is-made/#ch4 | how-porcelain-is-made |
| 颜料混合的库贝尔卡–蒙克理论 / Kubelka–Munk theory of paint mixing | ../arts/colour/how-paint-colours-mix/#ch2 | how-paint-colours-mix |
| 转动惯量的物理意义 / Moment of inertia | ../physics/mechanics/why-things-keep-spinning/#ch2 | why-things-keep-spinning |
| 净力与牛顿第二定律 / Net force & Newton’s second law | https://openstax.org/books/university-physics-volume-1/pages/5-3-newtons-second-law | — |
| 牛顿运动定律 / Newton’s Laws of Motion | ../physics/mechanics/newton-laws/#step2 | newton-laws#step2 |
| 简谐振动 / Harmonic motion | https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion | — |
| 对折的纸长极限 / The paper used up by folding in half | ../arts/visual/how-paper-folds/#ch2 | how-paper-folds |
| 画面投影：隔着一扇窗，用一只眼看 / Projection onto a picture plane: one window, one eye | ../arts/visual/how-perspective-works/#ch1 | how-perspective-works |
| 抛体与圆周 / Projectiles & Circular Motion | ../physics/mechanics/projectile-circular/#step4 | projectile-circular#step4 |
| 纠缠态 / The entangled state | ../physics/modern/what-entanglement-is/#ch3 | what-entanglement-is |
| 节奏、节拍与拍号 / Rhythm, beat, metre and time signatures | ../arts/music/why-rhythm-moves-us/#ch3 | why-rhythm-moves-us |
| 地震波探地心 / Seismic Waves Probing the Earth’s Core | ../earth/geo/seismic-waves/#step3 | seismic-waves#step3 |
| 自己站住的圆圈：不用拱架砌穹顶 / Rings that hold themselves: building a dome without centring | ../arts/architecture/how-brunelleschis-dome-was-built/#ch3 | how-brunelleschis-dome-was-built |
| 天空光是被空气拐弯的阳光 / Skylight is sunlight scattered by air | ../physics/optics/why-the-sky-is-blue/#ch1 | why-the-sky-is-blue |
| 驻波 · 波节与波腹 / Standing waves · nodes and antinodes | ../physics/waves/standing-wave/#step1 | standing-wave#step1 |
| 判断将要摆动多少 / Suspense as the variance of beliefs to come | ../arts/story/what-makes-a-story-suspenseful/#ch2 | what-makes-a-story-suspenseful |
| 密铺与 360° 条件 / Tessellation and the 360° condition | ../arts/visual/which-shapes-tile-a-floor/#ch1 | which-shapes-tile-a-floor |
| 动画十二法则 / The 12 principles of animation | ../arts/film/how-animation-works/#ch2 | how-animation-works |
| 梅赫伦的假维米尔 / Van Meegeren’s fake Vermeers | ../arts/visual/how-fake-paintings-are-caught/#ch2 | how-fake-paintings-are-caught |
| 黏度与切应力 / Viscosity and shear stress | ../physics/mechanics/how-fluids-flow/#ch1 | how-fluids-flow |
| 平纹、斜纹、缎纹 / Plain weave, twill and satin | ../arts/craft/how-knitting-and-weaving-work/#ch3 | how-knitting-and-weaving-work |
| 功与能量变化 / Work & energy changes | https://openstax.org/books/university-physics-volume-1/pages/7-3-work-energy-theorem | — |
| 角动量守恒 / Conservation of angular momentum | ../physics/mechanics/why-things-keep-spinning/#ch3 | why-things-keep-spinning |
| 景深：多小的光斑算清楚 / Depth of field: how small a disc counts as sharp | ../arts/visual/how-a-camera-makes-a-picture/#ch3 | how-a-camera-makes-a-picture |
| 伯努利原理及其适用条件 / Bernoulli's principle and its conditions | ../physics/mechanics/how-fluids-flow/#ch3 | how-fluids-flow |
| 斜裁：布斜着拉会变长 / Bias: why cloth stretches diagonally | ../arts/craft/how-knitting-and-weaving-work/#ch4 | how-knitting-and-weaving-work |
| 绿幕与色差抠像 / Chroma key and colour difference | ../arts/film/how-green-screen-works/#ch3 | how-green-screen-works |
| 色度图与颜色空间：品红为什么不在彩虹里 / The chromaticity diagram and colour spaces: why magenta is not in the rainbow | ../arts/colour/what-colour-is/#ch2 | what-colour-is |
| 时序保护猜想 / The chronology protection conjecture | ../physics/modern/is-time-travel-possible/#ch5 | is-time-travel-possible |
| 连贯剪辑与切的种类 / Continuity editing and types of cuts | ../arts/film/how-film-editing-works/#ch3 | how-film-editing-works |
| 折痕：弯过头的纸 / Creases: paper bent past its limit | ../arts/visual/how-paper-folds/#ch4 | how-paper-folds |
| 下落是自己的钟走得最多的路 / Free fall as the path of most own time | ../physics/modern/how-gravity-bends-time/#ch5 | how-gravity-bends-time |
| 鱼骨纹砌法 / Herringbone brickwork in domes | ../arts/architecture/how-brunelleschis-dome-was-built/#ch5 | how-brunelleschis-dome-was-built |
| 隐变量：每个粒子自带的纸条 / Hidden variables: the note each particle might carry | ../physics/modern/what-entanglement-is/#ch4 | what-entanglement-is |
| 铅 210 测铅白 / Lead-210 dating of lead white | ../arts/visual/how-fake-paintings-are-caught/#ch3 | how-fake-paintings-are-caught |
| 紫色怎么调：要偏蓝的红 / Mixing purple: it takes a bluish red | ../arts/colour/how-paint-colours-mix/#ch3 | how-paint-colours-mix |
| 能密铺的五边形：15 个家族 / Pentagons that tile: 15 families | ../arts/visual/which-shapes-tile-a-floor/#ch3 | which-shapes-tile-a-floor |
| 拨弦与绕圈算法 / Plucked strings and the Karplus–Strong loop | ../arts/music/how-instruments-make-sound/#ch3 | how-instruments-make-sound |
| 瑞利散射的 1/λ⁴ 定律 / Rayleigh's 1/λ⁴ law | ../physics/optics/why-the-sky-is-blue/#ch2 | why-the-sky-is-blue |
| 混响时间与赛宾公式 / Reverberation time and Sabine's formula | ../arts/architecture/why-concert-halls-sound-good/#ch3 | why-concert-halls-sound-good |
| 简单整数比与重合的泛音 / Simple ratios share harmonics | ../arts/music/why-notes-sound-good-together/#ch2 | why-notes-sound-good-together |
| 45/45 立体声沟槽 / The 45/45 stereo groove | ../arts/music/how-vinyl-records-work/#ch3 | how-vinyl-records-work |
| 惊讶：判断刚才动了多少 / Surprise as a jump in belief | ../arts/story/what-makes-a-story-suspenseful/#ch1 | what-makes-a-story-suspenseful |
| 切分音与想动的感觉 / Syncopation and groove | ../arts/music/why-rhythm-moves-us/#ch4 | why-rhythm-moves-us |
| 动画的时间与间距 / Timing and spacing in animation | ../arts/film/how-animation-works/#ch3 | how-animation-works |
| 消失点与地平线：平行线为什么会相交 / Vanishing points and the horizon: why parallel lines meet | ../arts/visual/how-perspective-works/#ch2 | how-perspective-works |
| 玻璃化：长石熔成玻璃填满孔 / Vitrification: feldspar glass fills the pores | ../arts/craft/how-porcelain-is-made/#ch5 | how-porcelain-is-made |
| 加色混合与减色混合：灯越加越亮，墨越叠越暗 / Additive and subtractive mixing: lights add up, inks multiply down | ../arts/colour/what-colour-is/#ch3 | what-colour-is |
| 180 度轴线 / The 180-degree rule | ../arts/film/how-film-editing-works/#ch4 | how-film-editing-works |
| 拍与粗糙度 / Beats and roughness | ../arts/music/why-notes-sound-good-together/#ch3 | why-notes-sound-good-together |
| 贝尔定理 / Bell’s theorem | ../physics/modern/what-entanglement-is/#ch5 | what-entanglement-is |
| 棕色是暗下去的橙色 / Brown is dark orange | ../arts/colour/how-paint-colours-mix/#ch4 | how-paint-colours-mix |
| 等角速度与内圈失真 / Constant angular velocity and inner-groove distortion | ../arts/music/how-vinyl-records-work/#ch5 | how-vinyl-records-work |
| 双层穹顶 / Double-shell domes | ../arts/architecture/how-brunelleschis-dome-was-built/#ch6 | how-brunelleschis-dome-was-built |
| 烧成收缩：为什么烧完小一圈 / Firing shrinkage | ../arts/craft/how-porcelain-is-made/#ch6 | how-porcelain-is-made |
| 一个点能不能压平：川崎定理和前川定理 / Flat folding at a point: Kawasaki’s and Maekawa’s theorems | ../arts/visual/how-paper-folds/#ch6 | how-paper-folds |
| 祖父悖论 / The grandfather paradox | ../physics/modern/is-time-travel-possible/#ch6 | is-time-travel-possible |
| 溢色 / Green spill | ../arts/film/how-green-screen-works/#ch5 | how-green-screen-works |
| 泊肃叶定律：流量与半径的四次方 / Poiseuille's law: flow and the fourth power of radius | ../physics/mechanics/how-fluids-flow/#ch5 | how-fluids-flow |
| 线圈的弹性：弯而不伸 / Knit stretch: loops bend, yarn does not | ../arts/craft/how-knitting-and-weaving-work/#ch6 | how-knitting-and-weaving-work |
| 估计是一个鞅，摆动的总账固定 / Beliefs as a martingale with a fixed budget | ../arts/story/what-makes-a-story-suspenseful/#ch5 | what-makes-a-story-suspenseful |
| 一点、两点、三点透视：同一种投影 / One-, two- and three-point perspective: one projection | ../arts/visual/how-perspective-works/#ch3 | how-perspective-works |
| 钢琴的发声原理 / How a piano makes sound | ../arts/music/how-instruments-make-sound/#ch4 | how-instruments-make-sound |
| 复节奏 / Polyrhythm | ../arts/music/why-rhythm-moves-us/#ch5 | why-rhythm-moves-us |
| 赛宾公式在哪里失灵 / Where Sabine's formula fails | ../arts/architecture/why-concert-halls-sound-good/#ch3 | why-concert-halls-sound-good |
| 快门速度与运动模糊 / Shutter speed and motion blur | ../arts/visual/how-a-camera-makes-a-picture/#ch4 | how-a-camera-makes-a-picture |
| 天空光的光谱峰在紫外 / The skylight spectrum peaks in the ultraviolet | ../physics/optics/why-the-sky-is-blue/#ch3 | why-the-sky-is-blue |
| 时空弯曲 / Curved spacetime | ../physics/modern/how-gravity-bends-time/#ch6 | how-gravity-bends-time |
| 压扁与拉长 / Squash and stretch | ../arts/film/how-animation-works/#ch4 | how-animation-works |
| “不早于”：断代的下限 / Terminus post quem | ../arts/visual/how-fake-paintings-are-caught/#ch6 | how-fake-paintings-are-caught |
| 力矩改变转动：力矩 = 转动惯量 × 角加速度 / Torque = moment of inertia × angular acceleration | ../physics/mechanics/why-things-keep-spinning/#ch4 | why-things-keep-spinning |
| 17 种墙纸花纹（平面对称群） / The 17 wallpaper groups | ../arts/visual/which-shapes-tile-a-floor/#ch5 | which-shapes-tile-a-floor |
| 不该出现的颜料 / Anachronistic pigments | ../arts/visual/how-fake-paintings-are-caught/#ch6 | how-fake-paintings-are-caught |
| 贝尔实验的漏洞 / Bell tests and their loopholes | ../physics/modern/what-entanglement-is/#ch7 | what-entanglement-is |
| 晶体学限制：重复花纹没有五重对称 / The crystallographic restriction | ../arts/visual/which-shapes-tile-a-floor/#ch6 | which-shapes-tile-a-floor |
| 设备色域：sRGB、P3、Rec. 2020 和 RGB 到 XYZ 的矩阵 / Device gamuts: sRGB, P3, Rec. 2020 and the RGB-to-XYZ matrix | ../arts/colour/what-colour-is/#ch4 | what-colour-is |
| 不协和曲线 / The dissonance curve | ../arts/music/why-notes-sound-good-together/#ch4 | why-notes-sound-good-together |
| 穹顶的环向力 / Hoop force in a dome | ../arts/architecture/how-brunelleschis-dome-was-built/#ch7 | how-brunelleschis-dome-was-built |
| 桌子底下的炸弹：观众知道，人物不知道 / The bomb under the table: dramatic irony | ../arts/story/what-makes-a-story-suspenseful/#ch7 | what-makes-a-story-suspenseful |
| 剪辑盲与变化盲 / Edit blindness and change blindness | ../arts/film/how-film-editing-works/#ch7 | how-film-editing-works |
| 爱因斯坦场方程 / Einstein’s field equation | ../physics/modern/how-gravity-bends-time/#ch7 | how-gravity-bends-time |
| 笛子的发声原理 / How a flute makes sound | ../arts/music/how-instruments-make-sound/#ch5 | how-instruments-make-sound |
| ISO 是放大，不是更敏感 / ISO is gain, not sensitivity | ../arts/visual/how-a-camera-makes-a-picture/#ch6 | how-a-camera-makes-a-picture |
| 脱丝：线圈一个接一个松开 / Runs and ladders in knits | ../arts/craft/how-knitting-and-weaving-work/#ch7 | how-knitting-and-weaving-work |
| 侧向反射与宽阔感 / Side reflections and spaciousness | ../arts/architecture/why-concert-halls-sound-good/#ch6 | why-concert-halls-sound-good |
| 跟随与重叠动作 / Follow through and overlapping action | ../arts/film/how-animation-works/#ch6 | how-animation-works |
| 长卷与平行画法：不用一个视点 / Handscrolls and parallel projection: no single viewpoint | ../arts/visual/how-perspective-works/#ch5 | how-perspective-works |
| 瓷为什么透光 / Why porcelain is translucent | ../arts/craft/how-porcelain-is-made/#ch7 | how-porcelain-is-made |
| 雷诺数：层流还是湍流 / Reynolds number: laminar or turbulent | ../physics/mechanics/how-fluids-flow/#ch6 | how-fluids-flow |
| RIAA 均衡曲线 / RIAA equalisation | ../arts/music/how-vinyl-records-work/#ch6 | how-vinyl-records-work |
| 三浦折叠：一拉就开的地图 / The Miura fold: a sheet with one movement | ../arts/visual/how-paper-folds/#ch7 | how-paper-folds |
| 滚动：圈和盘谁先到底 / Rolling without slipping: ring against disc | ../physics/mechanics/why-things-keep-spinning/#ch5 | why-things-keep-spinning |
| 自洽的历史与不动点 / Self-consistent histories and fixed points | ../physics/modern/is-time-travel-possible/#ch7 | is-time-travel-possible |
| 摇摆比与微小时间差 / Swing ratio and microtiming | ../arts/music/why-rhythm-moves-us/#ch6 | why-rhythm-moves-us |
| 着色力与加白加黑的色偏 / Tinting strength | ../arts/colour/how-paint-colours-mix/#ch6 | how-paint-colours-mix |
| 活动遮罩 / Travelling matte | ../arts/film/how-green-screen-works/#ch7 | how-green-screen-works |
| 为什么天不是紫的：眼睛的三种视锥 / Why the sky isn't violet: the eye's three cones | ../physics/optics/why-the-sky-is-blue/#ch4 | why-the-sky-is-blue |
| 拜耳滤镜、去马赛克与白平衡 / Bayer filter, demosaicing and white balance | ../arts/visual/how-a-camera-makes-a-picture/#ch8 | how-a-camera-makes-a-picture |
| 焦距不改变透视，距离才改变：滑动变焦 / Distance, not focal length, sets perspective: the dolly zoom | ../arts/visual/how-perspective-works/#ch6 | how-perspective-works |
| 合起来判断是谁画的 / Attribution from combined evidence | ../arts/visual/how-fake-paintings-are-caught/#ch8 | how-fake-paintings-are-caught |
| 多伊奇的规则：平行世界里的时间回路 / Deutsch’s rule: time loops with parallel worlds | ../physics/modern/is-time-travel-possible/#ch8 | is-time-travel-possible |
| 贝尔定理之后还剩哪些解释 / What Bell’s theorem leaves open | ../physics/modern/what-entanglement-is/#ch9 | what-entanglement-is |
| 伽马与感知亮度：为什么一半亮的灰只反射 18% / Gamma and perceived lightness: why mid-grey reflects only 18 percent | ../arts/colour/what-colour-is/#ch5 | what-colour-is |
| 釉与坯的膨胀差：开片 / Glaze fit and crazing | ../arts/craft/how-porcelain-is-made/#ch8 | how-porcelain-is-made |
| 陀螺为什么不倒：进动 / Why a spinning top does not fall: precession | ../physics/mechanics/why-things-keep-spinning/#ch6 | why-things-keep-spinning |
| 怎么测哪个厅好听 / Testing which hall people prefer | ../arts/architecture/why-concert-halls-sound-good/#ch7 | why-concert-halls-sound-good |
| 关键画与中间画 / Keyframes and in-betweening | ../arts/film/how-animation-works/#ch7 | how-animation-works |
| 光线偏折的两半 / The two halves of light bending | ../physics/modern/how-gravity-bends-time/#ch8 | how-gravity-bends-time |
| 佛罗伦萨穹顶的未解问题（2026） / Open questions about Florence's dome (2026) | ../arts/architecture/how-brunelleschis-dome-was-built/#ch10 | how-brunelleschis-dome-was-built |
| 蒙太奇与库里肖夫效应 / Montage and the Kuleshov effect | ../arts/film/how-film-editing-works/#ch8 | how-film-editing-works |
| 开管与闭管 / Open and closed pipes | ../arts/music/how-instruments-make-sound/#ch6 | how-instruments-make-sound |
| 折纸作图：折出 2 的立方根 / Origami constructions: folding the cube root of 2 | ../arts/visual/how-paper-folds/#ch8 | how-paper-folds |
| 三种颜料能调出多少颜色 / How far three paints reach | ../arts/colour/how-paint-colours-mix/#ch8 | how-paint-colours-mix |
| 彭罗斯密铺 / Penrose tilings | ../arts/visual/which-shapes-tile-a-floor/#ch7 | which-shapes-tile-a-floor |
| 唱片的压制与偏心 / Record pressing and off-centre records | ../arts/music/how-vinyl-records-work/#ch8 | how-vinyl-records-work |
| 跟拍子：预测与误差修正 / Tapping in time: prediction and error correction | ../arts/music/why-rhythm-moves-us/#ch7 | why-rhythm-moves-us |
| 剧透实验 / Experiments on spoilers | ../arts/story/what-makes-a-story-suspenseful/#ch6 | what-makes-a-story-suspenseful |
| 汗布卷边 / Why jersey curls at the edges | ../arts/craft/how-knitting-and-weaving-work/#ch8 | how-knitting-and-weaving-work |
| 落日为什么是红的：大气质量 / Why sunsets are red: air mass | ../physics/optics/why-the-sky-is-blue/#ch5 | why-the-sky-is-blue |
| 音色决定哪些音程平滑 / Timbre decides which intervals are smooth | ../arts/music/why-notes-sound-good-together/#ch5 | why-notes-sound-good-together |
| 两面墙抠像 / Triangulation matting | ../arts/film/how-green-screen-works/#ch8 | how-green-screen-works |
| 卡门涡街与斯特劳哈尔数 / Kármán vortex street and Strouhal number | ../physics/mechanics/how-fluids-flow/#ch7 | how-fluids-flow |
| 观众和座椅的吸声 / How audience and seats absorb sound | ../arts/architecture/why-concert-halls-sound-good/#ch8 | why-concert-halls-sound-good |
| 平均镜头长度 / Average shot length | ../arts/film/how-film-editing-works/#ch9 | how-film-editing-works |
| 没有作者的书：信息悖论 / The bootstrap paradox | ../physics/modern/is-time-travel-possible/#ch10 | is-time-travel-possible |
| 边界层与阻力 / Boundary layer and drag | ../physics/mechanics/how-fluids-flow/#ch9 | how-fluids-flow |
| 色温与色彩恒常：同一条裙子为什么有两种颜色 / Colour temperature and colour constancy: why one dress has two colours | ../arts/colour/what-colour-is/#ch6 | what-colour-is |
| 计算摄影：连拍叠加与算出来的虚化 / Computational photography: merged bursts and synthetic blur | ../arts/visual/how-a-camera-makes-a-picture/#ch9 | how-a-camera-makes-a-picture |
| 鼓皮的振动方式 / How a drumhead vibrates | ../arts/music/how-instruments-make-sound/#ch8 | how-instruments-make-sound |
| 纠缠的用处：密钥与隐形传态 / Using entanglement: keys and teleportation | ../physics/modern/what-entanglement-is/#ch10 | what-entanglement-is |
| 提花：从综框到打孔卡 / Pattern control: from shafts to punched cards | ../arts/craft/how-knitting-and-weaving-work/#ch9 | how-knitting-and-weaving-work |
| 抠像的前沿 / Open questions about keying | ../arts/film/how-green-screen-works/#ch10 | how-green-screen-works |
| 窑里的空气与釉色：青瓷、铜红、青花 / Kiln air and glaze colour | ../arts/craft/how-porcelain-is-made/#ch9 | how-porcelain-is-made |
| 水星多转的 43 角秒 / Mercury’s extra 43 arcseconds | ../physics/modern/how-gravity-bends-time/#ch9 | how-gravity-bends-time |
| 各地怎么数拍子 / How traditions count beats | ../arts/music/why-rhythm-moves-us/#ch10 | why-rhythm-moves-us |
| 折叠的未解问题（2026） / Open questions about folding (2026) | ../arts/visual/how-paper-folds/#ch10 | how-paper-folds |
| 颜料的遮盖力与罩染 / Hiding power and glazes | ../arts/colour/how-paint-colours-mix/#ch9 | how-paint-colours-mix |
| 五度相生律与毕达哥拉斯音差 / Pythagorean tuning and the comma | ../arts/music/why-notes-sound-good-together/#ch6 | why-notes-sound-good-together |
| 准晶体与伊斯兰几何花纹 / Quasicrystals and girih patterns | ../arts/visual/which-shapes-tile-a-floor/#ch8 | which-shapes-tile-a-floor |
| 临摹、印章与题跋 / Copies, seals and colophons | ../arts/visual/how-fake-paintings-are-caught/#ch9 | how-fake-paintings-are-caught |
| 大小恒常、透视错觉与歪像 / Size constancy, perspective illusions and anamorphosis | ../arts/visual/how-perspective-works/#ch9 | how-perspective-works |
| 头顶最蓝、地平线发白 / Deepest blue overhead, white at the horizon | ../physics/optics/why-the-sky-is-blue/#ch6 | why-the-sky-is-blue |
| 定格动画、手绘、三维和动作捕捉 / Stop motion, hand-drawn, 3D and motion capture | ../arts/film/how-animation-works/#ch9 | how-animation-works |
| 悬念研究的前沿（2026） / The frontier of suspense research (2026) | ../arts/story/what-makes-a-story-suspenseful/#ch10 | what-makes-a-story-suspenseful |
| 没有力矩也能转身：猫和反作用轮 / Turning with zero angular momentum: cats and reaction wheels | ../physics/mechanics/why-things-keep-spinning/#ch8 | why-things-keep-spinning |
| 黑胶与数字的比较 / Vinyl versus digital | ../arts/music/how-vinyl-records-work/#ch9 | how-vinyl-records-work |
| 机器画中间画的前沿 / Open questions about AI in animation | ../arts/film/how-animation-works/#ch10 | how-animation-works |
| “帽子”：一块铺不出重复的砖 / The hat: an aperiodic monotile | ../arts/visual/which-shapes-tile-a-floor/#ch9 | which-shapes-tile-a-floor |
| 起音与认出乐器 / The attack and recognising instruments | ../arts/music/how-instruments-make-sound/#ch9 | how-instruments-make-sound |
| AI 鉴画：还没有答案的（2026） / AI authentication: open questions (2026) | ../arts/visual/how-fake-paintings-are-caught/#ch10 | how-fake-paintings-are-caught |
| 瓷器研究的前沿 / Open questions about porcelain | ../arts/craft/how-porcelain-is-made/#ch12 | how-porcelain-is-made |
| 纠缠的前沿（2026） / The entanglement frontier (2026) | ../physics/modern/what-entanglement-is/#ch11 | what-entanglement-is |
| 剪辑的前沿 / Open questions about film editing | ../arts/film/how-film-editing-works/#ch10 | how-film-editing-works |
| 广义相对论的边界（2026） / The limits of general relativity (2026) | ../physics/modern/how-gravity-bends-time/#ch11 | how-gravity-bends-time |
| 前沿：音乐厅声学还在争什么 / Frontier: what hall acousticians still debate | ../arts/architecture/why-concert-halls-sound-good/#ch10 | why-concert-halls-sound-good |
| 米氏散射：云为什么是白的 / Mie scattering: why clouds are white | ../physics/optics/why-the-sky-is-blue/#ch7 | why-the-sky-is-blue |
| 混色研究的前沿 / Open questions about mixing paint | ../arts/colour/how-paint-colours-mix/#ch10 | how-paint-colours-mix |
| 照片还是不是记录：规则与前沿（2026） / When is a photo still a record: rules and the frontier (2026) | ../arts/visual/how-a-camera-makes-a-picture/#ch10 | how-a-camera-makes-a-picture |
| 从图片倒推三维：前沿（2026） / From pictures back to three dimensions: the frontier (2026) | ../arts/visual/how-perspective-works/#ch10 | how-perspective-works |
| 颜料色与结构色：吸收，还是干涉 / Pigment and structural colour: absorption or interference | ../arts/colour/what-colour-is/#ch7 | what-colour-is |
| 节奏的前沿，和怎么给一首歌数拍子 / Open questions about rhythm, and how to count a song | ../arts/music/why-rhythm-moves-us/#ch11 | why-rhythm-moves-us |
| 转动的前沿：脉冲星为什么突然加速 / The frontier of rotation: why pulsars glitch | ../physics/mechanics/why-things-keep-spinning/#ch11 | why-things-keep-spinning |
| 织物研究的前沿 / Open questions about textiles | ../arts/craft/how-knitting-and-weaving-work/#ch11 | how-knitting-and-weaving-work |
| 时间旅行的前沿（2026） / The time travel frontier (2026) | ../physics/modern/is-time-travel-possible/#ch11 | is-time-travel-possible |
| 前沿：湍流与纳维–斯托克斯问题 / Frontier: turbulence and the Navier–Stokes problem | ../physics/mechanics/how-fluids-flow/#ch10 | how-fluids-flow |
| 前沿：黑胶还在变什么（2026） / Frontier: what is changing in vinyl (2026) | ../arts/music/how-vinyl-records-work/#ch10 | how-vinyl-records-work |
| 为什么一个八度是十二个音 / Why twelve notes to the octave | ../arts/music/why-notes-sound-good-together/#ch7 | why-notes-sound-good-together |
| 颜色的前沿：量子点、色觉基因治疗与新颜色 / The colour frontier: quantum dots, gene therapy for colour vision and a new colour | ../arts/colour/what-colour-is/#ch8 | what-colour-is |
| 十二平均律与纯律 / Equal temperament and just intonation | ../arts/music/why-notes-sound-good-together/#ch8 | why-notes-sound-good-together |
| 前沿：用算法造乐器 / Frontier: building instruments by algorithm | ../arts/music/how-instruments-make-sound/#ch10 | how-instruments-make-sound |
| 火星的天空：黄褐的白天、蓝色的日落 / The Martian sky: butterscotch by day, blue at sunset | ../physics/optics/why-the-sky-is-blue/#ch8 | why-the-sky-is-blue |
| 前沿：密铺里没有解决的问题（2026 年 12 月） / Frontier: open tiling questions (December 2026) | ../arts/visual/which-shapes-tile-a-floor/#ch10 | which-shapes-tile-a-floor |
| 协和偏好与文化 / Consonance preference and culture | ../arts/music/why-notes-sound-good-together/#ch9 | why-notes-sound-good-together |
| 多次散射与臭氧：简单模型漏掉的 / Multiple scattering and ozone: what the simple model misses | ../physics/optics/why-the-sky-is-blue/#ch9 | why-the-sky-is-blue |
| 双缝实验 / The double-slit experiment | ../physics/modern/double-slit/#step2 | double-slit#step2 |
| 场是真实的东西：ε₀ 与 μ₀ / Fields are real: ε₀ and μ₀ | ../physics/electromagnetism/what-travels-through-empty-space/#ch1 | what-travels-through-empty-space |
| 傅里叶分析 / Fourier analysis | ../signal/transforms/fourier/#step5 | fourier#step5 |
| 引力透镜 / Gravitational lensing | ../earth/astronomy/gravitational-lensing/#step2 | gravitational-lensing#step2 |
| 气体动理论 / Kinetic theory of gases | ../physics/thermal/kinetic-theory/#step0 | kinetic-theory#step0 |
| 调制 · 把信号搬上载波 / Modulation · carrying a signal on a carrier | ../signal/sampling/modulation/#step1 | modulation#step1 |
| 光电效应 / The photoelectric effect | ../physics/modern/photoelectric-effect/#step1 | photoelectric-effect#step1 |
| 量子态 · 振幅、测量与干涉 / Quantum states · amplitude, measurement and interference | ../physics/modern/quantum-basics/#step0 | quantum-basics#step0 |
| 量子隧穿 / Quantum Tunnelling | ../physics/modern/quantum-tunneling/#step1 | quantum-tunneling#step1 |
| 狭义相对论 / Special Relativity | ../physics/modern/relativity/#step1 | relativity#step1 |
| 共振 / Resonance | ../physics/waves/resonance/#step3 | frequency-response#step5, resonance#step3 |
| 采样与混叠 / Sampling & aliasing | ../signal/sampling/sampling/#step3 | sampling#step3 |
| 频谱 / Spectrum | ../signal/transforms/fourier/#step5 | fourier#step5 |
| 应力–应变曲线 · 屈服、韧性与断裂 / Stress–strain curves · yield, toughness and fracture | ../physics/matter/materials-science/#step1 | materials-science#step1 |
| 波的叠加 / Superposition | ../signal/transforms/fourier/#step2 | fourier#step2 |
| 小波与时频分析 / Wavelets & time-frequency analysis | ../signal/transforms/wavelets/#step2 | wavelets#step2 |
| 麦克斯韦方程组（积分形式）与位移电流 / Maxwell's equations in integral form, and the displacement current | ../physics/electromagnetism/what-travels-through-empty-space/#ch2 | what-travels-through-empty-space |
| 电磁波的波动方程与光速 / The electromagnetic wave equation and the speed of light | ../physics/electromagnetism/what-travels-through-empty-space/#ch3 | what-travels-through-empty-space |
| 折射率与菲涅耳反射 / Refractive index and Fresnel reflection | ../physics/electromagnetism/what-travels-through-empty-space/#ch4 | what-travels-through-empty-space |
| 加速电荷的辐射与天线：拉莫尔公式、sin²θ、半波偶极子 / Radiation from accelerating charges and antennas: Larmor, sin²θ, the half-wave dipole | ../physics/electromagnetism/what-travels-through-empty-space/#ch5 | what-travels-through-empty-space |
| 坡印廷矢量、平方反比律、辐射压与偏振 / Poynting vector, inverse-square law, radiation pressure and polarisation | ../physics/electromagnetism/what-travels-through-empty-space/#ch6 | what-travels-through-empty-space |
| 电磁波谱与光子能量 / The electromagnetic spectrum and photon energy | ../physics/electromagnetism/what-travels-through-empty-space/#ch7 | what-travels-through-empty-space |
| 大气窗口与毫米波吸收 / Atmospheric windows and millimetre-wave absorption | ../physics/electromagnetism/what-travels-through-empty-space/#ch8 | what-travels-through-empty-space |
| 弗里斯公式与链路预算 / The Friis equation and link budgets | ../physics/electromagnetism/what-travels-through-empty-space/#ch9 | what-travels-through-empty-space |
| 光纤：全反射、损耗与 1550 纳米 / Optical fibre: total internal reflection, loss and 1550 nm | ../physics/electromagnetism/what-travels-through-empty-space/#ch10 | what-travels-through-empty-space |
| 衍射极限、瑞利判据与相控阵 / The diffraction limit, the Rayleigh criterion and phased arrays | ../physics/electromagnetism/what-travels-through-empty-space/#ch11 | what-travels-through-empty-space |
| 电磁波技术的前沿（2026 年 11 月） / The frontier of electromagnetic-wave technology (November 2026) | ../physics/electromagnetism/what-travels-through-empty-space/#ch12 | what-travels-through-empty-space |

### 03 电路与能量 / Circuits & energy

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 磁铁 · 铁屑显出看不见的线 / Magnets · Iron Filings Reveal Unseen Lines | ../physics/electromagnetism/magnets/#step2 | magnets#step2 |
| 简单电路 · 电流要走一圈 / Simple Circuits · Current Must Go Round | ../physics/circuits/simple-circuits/#step3 | simple-circuits#step3 |
| 欧姆定律 / Ohm’s Law | ../physics/circuits/ohms-law/#step0 | ohms-law#step0 |
| 串联与并联 / Series & Parallel Circuits | ../physics/circuits/series-parallel/#step2 | series-parallel#step2 |
| 黑体辐射 / Blackbody radiation | ../physics/modern/blackbody-radiation/#step5 | blackbody-radiation#step5 |
| 电场与电势 / Electric fields and potential | ../physics/electromagnetism/electric-fields/#step2 | electric-fields#step2 |
| 电化学：原电池与电解池 / Electrochemistry: galvanic and electrolytic cells | ../chemistry/reactions/electrochemistry/#step2 | electrochemistry#step2 |
| 电磁感应与发电 / Electromagnetic induction and generators | ../physics/electromagnetism/electromagnetic-induction/#step1 | electromagnetic-induction#step1 |
| 磁场与洛伦兹力 / Magnetic force on moving charges | ../physics/electromagnetism/magnetic-force/#step1 | magnetic-force#step1 |
| 结合能与聚变放能 / Binding energy and fusion yield | ../physics/modern/why-fusion-is-hard/#ch1 | why-fusion-is-hard |
| Boost 升压电路 / Boost converter | ../physics/circuits/power-converters/#step5 | power-converters#step5 |
| Buck 降压电路 / Buck converter | ../physics/circuits/power-converters/#step4 | power-converters#step4 |
| 电容与电场储能 / Capacitor & electric energy | ../physics/circuits/power-converters/#step2 | power-converters#step2 |
| 卡诺循环 / The Carnot cycle | ../physics/thermal/carnot-cycle/#step4 | carnot-cycle#step4 |
| 热力学第一定律 · 状态与路径 / First law of thermodynamics · state and path | ../physics/thermal/thermodynamics/#step1 | thermodynamics#step1 |
| 电感与磁场储能 / Inductor & magnetic energy | ../physics/circuits/power-converters/#step1 | power-converters#step1 |
| 电压、电流与功率 / Voltage, current & power | ../physics/circuits/power-converters/#step0 | power-converters#step0 |
| 脉宽调制 PWM / Pulse-width modulation | ../physics/circuits/power-converters/#step3 | power-converters#step3 |
| 放射性衰变与半衰期 / Radioactive decay and half-life | ../physics/modern/how-a-reactor-stays-critical/#ch1 | how-a-reactor-stays-critical |
| 开关与二极管 / Switches & diodes | ../physics/circuits/power-converters/#step3 | power-converters#step3 |
| 库仑势垒与热运动 / The Coulomb barrier and thermal motion | ../physics/modern/why-fusion-is-hard/#ch2 | why-fusion-is-hard |
| 核裂变与链式反应：增殖系数 k / Fission and the chain reaction: the multiplication factor k | ../physics/modern/how-a-reactor-stays-critical/#ch2 | how-a-reactor-stays-critical |
| 隧穿、伽莫夫峰与反应率 / Tunnelling, the Gamow peak and reactivity | ../physics/modern/why-fusion-is-hard/#ch3 | why-fusion-is-hard |
| 中子慢化与截面 / Neutron moderation and cross sections | ../physics/modern/how-a-reactor-stays-critical/#ch3 | how-a-reactor-stays-critical |
| 缓发中子与反应堆控制 / Delayed neutrons and reactor control | ../physics/modern/how-a-reactor-stays-critical/#ch4 | how-a-reactor-stays-critical |
| 劳森判据与三重积 / Lawson criterion and the triple product | ../physics/modern/why-fusion-is-hard/#ch4 | why-fusion-is-hard |
| 磁约束：漂移与扭转磁场 / Magnetic confinement: drifts and twisted fields | ../physics/modern/why-fusion-is-hard/#ch5 | why-fusion-is-hard |
| 温度系数与反应堆的自稳 / Temperature coefficient and self-stabilising reactors | ../physics/modern/how-a-reactor-stays-critical/#ch5 | how-a-reactor-stays-critical |
| 衰变热：停堆之后还在发热 / Decay heat: still hot after shutdown | ../physics/modern/how-a-reactor-stays-critical/#ch6 | how-a-reactor-stays-critical |
| 约束定标律与高温超导 / Confinement scaling and high-temperature superconductors | ../physics/modern/why-fusion-is-hard/#ch6 | why-fusion-is-hard |
| 惯性约束与靶增益 / Inertial confinement and target gain | ../physics/modern/why-fusion-is-hard/#ch7 | why-fusion-is-hard |
| 乏燃料与核废料的时间尺度 / Spent fuel and the time scales of nuclear waste | ../physics/modern/how-a-reactor-stays-critical/#ch7 | how-a-reactor-stays-critical |
| 裂变前沿：小型堆、第四代堆与建设成本（2026） / The fission frontier: small modular reactors, Generation IV and construction cost (2026) | ../physics/modern/how-a-reactor-stays-critical/#ch8 | how-a-reactor-stays-critical |
| Q_sci、靶增益与 Q_eng / Q_sci, target gain and Q_eng | ../physics/modern/why-fusion-is-hard/#ch8 | why-fusion-is-hard |
| 氚增殖、中子损伤与偏滤器 / Tritium breeding, neutron damage and the divertor | ../physics/modern/why-fusion-is-hard/#ch9 | why-fusion-is-hard |
| 聚变前沿：纪录与开放问题 / The fusion frontier: records and open problems | ../physics/modern/why-fusion-is-hard/#ch10 | why-fusion-is-hard |
| “还要三十年”从哪来 / Where “thirty years away” comes from | ../physics/modern/why-fusion-is-hard/#ch11 | why-fusion-is-hard |

### 04 系统与响应 / Systems & response

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 水的循环 · 一滴水的旅行 / The Water Cycle · One Drop's Journey | ../earth/climate/water-cycle/#step4 | water-cycle#step4 |
| 能量金字塔与营养级 / The energy pyramid and trophic levels | ../biology/ecology/energy-pyramid/#step1 | energy-pyramid#step1 |
| 机械能守恒 / Conservation of mechanical energy | ../physics/mechanics/mechanical-energy/#step1 | mechanical-energy#step1 |
| 活化能与阿伦尼乌斯 / Activation energy and the Arrhenius law | ../chemistry/reactions/activation-energy/#step2 | activation-energy#step2 |
| 自行车的自稳 / Bicycle self-stability | ../engineering/machines/why-bicycles-stay-upright/#ch1 | why-bicycles-stay-upright |
| 离散余弦变换（DCT） / The discrete cosine transform (DCT) | ../signal/transforms/how-jpeg-shrinks-a-photo/#ch3 | how-jpeg-shrinks-a-photo |
| 水泥水化：混凝土变硬靠反应，不靠晾干 / Cement hydration: concrete hardens by reaction, not by drying | ../engineering/materials/why-concrete-hardens/#ch3 | why-concrete-hardens |
| 锥形轮对与自动导向 / Coned wheelsets and self-steering | ../engineering/rail/how-trains-stay-on-track/#ch2 | how-trains-stay-on-track |
| 不均匀沉降 / Differential settlement | ../engineering/structures/why-the-tower-of-pisa-leans/#ch2 | why-the-tower-of-pisa-leans |
| 排水量、吃水与载重线 / Displacement, draught and the load line | ../engineering/ships/why-ships-float/#ch2 | why-ships-float |
| DNA 复制、转录与翻译 / DNA replication, transcription and translation | ../biology/cells/dna-replication/#step3 | dna-replication#step3 |
| 地震反应谱：每种周期的楼各受多大的力 / Earthquake response spectrum: the force on every building period | ../engineering/structures/how-buildings-survive-earthquakes/#ch3 | how-buildings-survive-earthquakes |
| 电梯配重：电动机只对付两边的差 / Elevator counterweight: the motor lifts only the difference | ../engineering/machines/how-elevators-work/#ch2 | how-elevators-work |
| 酶：生物催化剂 / Enzymes: biological catalysts | ../biology/cells/enzymes/#step1 | enzymes#step1 |
| 万有引力与轨道 / Gravity and orbits | ../earth/astronomy/gravity-orbits/#step4 | gravity-orbits#step4 |
| 升力的两本账：压强差与向下的动量 / Two accounts of lift: pressure difference and downward momentum | ../engineering/flight/why-planes-fly/#ch2 | why-planes-fly |
| 船闸的工作原理 / The lock cycle | ../engineering/ships/how-canal-locks-work/#ch1 | how-canal-locks-work |
| PID 控制 · 现在、过去与趋势 / PID control · present, past and trend | ../engineering/control/pid-control/#step1 | pid-control#step1 |
| 脉冲测距：等回波，算距离 / Pulse ranging: time the echo, get the distance | ../signal/systems/how-radar-works/#ch1 | how-radar-works |
| 火箭方程与速度增量 / The rocket equation and delta-v | ../engineering/flight/how-rockets-reach-orbit/#ch2 | how-rockets-reach-orbit |
| 切片与走线 / Slicing and the toolpath | ../engineering/making/why-3d-prints-fail/#ch1 | why-3d-prints-fail |
| 节点平衡与桁架：每根杆是拉还是压 / Equilibrium at the joints: which truss members pull and which push | ../engineering/structures/why-bridges-stand/#ch1 | why-bridges-stand |
| 二阶阶跃响应 · 阻尼比与固有频率 / Second-order step response · damping ratio and natural frequency | ../engineering/control/step-response/#step2 | step-response#step2 |
| 盾构与隧道掘进机 / Tunnelling shields and boring machines | ../engineering/tunnels/how-tunnels-are-built-underwater/#ch3 | how-tunnels-are-built-underwater |
| 弯矩、惯性矩与工字梁 / Bending moment, second moment of area and the I-beam | ../engineering/structures/why-bridges-stand/#ch2 | why-bridges-stand |
| 环量与库塔条件：上表面为什么更快 / Circulation and the Kutta condition: why the top is faster | ../engineering/flight/why-planes-fly/#ch3 | why-planes-fly |
| 黏土固结 / Consolidation of clay | ../engineering/structures/why-the-tower-of-pisa-leans/#ch3 | why-the-tower-of-pisa-leans |
| 延性耗能：小震不坏、中震可修、大震不倒 / Ductility: why codes allow damage but not collapse | ../engineering/structures/how-buildings-survive-earthquakes/#ch4 | how-buildings-survive-earthquakes |
| 蛇行与临界速度 / Hunting oscillation and critical speed | ../engineering/rail/how-trains-stay-on-track/#ch5 | how-trains-stay-on-track |
| 层间粘合：分子链钻过界面 / Layer bonding: chains cross the boundary | ../engineering/making/why-3d-prints-fail/#ch2 | why-3d-prints-fail |
| 稳心与稳心高 GM / Metacentre and metacentric height | ../engineering/ships/why-ships-float/#ch3 | why-ships-float |
| JPEG 的量化表与“质量” / JPEG quantisation tables and "quality" | ../signal/transforms/how-jpeg-shrinks-a-photo/#ch4 | how-jpeg-shrinks-a-photo |
| 雷达方程和四次方定律 / The radar equation and the fourth-power law | ../signal/systems/how-radar-works/#ch2 | how-radar-works |
| 火箭分级 / Rocket staging | ../engineering/flight/how-rockets-reach-orbit/#ch4 | how-rockets-reach-orbit |
| 拖曳距与前叉倾角 / Steering trail and fork angle | ../engineering/machines/why-bicycles-stay-upright/#ch3 | why-bicycles-stay-upright |
| 曳引轮与绞盘公式：绳子为什么不打滑 / The traction sheave and the capstan equation | ../engineering/machines/how-elevators-work/#ch3 | how-elevators-work |
| 掌子面压力 / Face pressure in tunnelling | ../engineering/tunnels/how-tunnels-are-built-underwater/#ch4 | how-tunnels-are-built-underwater |
| 水灰比：多出来的水变成孔 / The water–cement ratio: spare water turns into pores | ../engineering/materials/why-concrete-hardens/#ch4 | why-concrete-hardens |
| 过闸耗水量 / Water used per lockage | ../engineering/ships/how-canal-locks-work/#ch2 | how-canal-locks-work |
| 混凝土养护：为什么要浇水 / Curing concrete: why it is kept wet | ../engineering/materials/why-concrete-hardens/#ch5 | why-concrete-hardens |
| 反向转向：右转先向左 / Countersteering | ../engineering/machines/why-bicycles-stay-upright/#ch4 | why-bicycles-stay-upright |
| 欧拉屈曲：细长的杆是被压弯的 / Euler buckling: slender struts bend before they crush | ../engineering/structures/why-bridges-stand/#ch3 | why-bridges-stand |
| 脱轨与纳达尔界线 / Derailment and Nadal's limit | ../engineering/rail/how-trains-stay-on-track/#ch6 | how-trains-stay-on-track |
| 重力转弯与上升损失 / Gravity turn and ascent losses | ../engineering/flight/how-rockets-reach-orbit/#ch5 | how-rockets-reach-orbit |
| 沉管隧道与水压接头 / Immersed tubes and pressure-closed joints | ../engineering/tunnels/how-tunnels-are-built-underwater/#ch6 | how-tunnels-are-built-underwater |
| JPEG 为什么把颜色存得更粗 / Why JPEG stores colour more coarsely | ../signal/transforms/how-jpeg-shrinks-a-photo/#ch5 | how-jpeg-shrinks-a-photo |
| 倾斜失稳 / Leaning instability | ../engineering/structures/why-the-tower-of-pisa-leans/#ch6 | why-the-tower-of-pisa-leans |
| 人字门的受力 / Forces in a mitre gate | ../engineering/ships/how-canal-locks-work/#ch4 | how-canal-locks-work |
| 限速器与安全钳：绳子断了靠什么停 / Overspeed governor and safety gear: what stops a falling elevator | ../engineering/machines/how-elevators-work/#ch5 | how-elevators-work |
| 打印件各方向强度不同 / Printed parts are weaker across layers | ../engineering/making/why-3d-prints-fail/#ch3 | why-3d-prints-fail |
| 扫频脉冲、脉冲压缩和调频连续波 / Swept pulses, pulse compression and FMCW | ../signal/systems/how-radar-works/#ch4 | how-radar-works |
| 复原力臂曲线与永倾角 / Righting arm curve and angle of loll | ../engineering/ships/why-ships-float/#ch4 | why-ships-float |
| 软弱层：变形挤到一层，整层塌掉 / The soft storey: when all the sway gathers in one floor | ../engineering/structures/how-buildings-survive-earthquakes/#ch5 | how-buildings-survive-earthquakes |
| 迎角与失速 / Angle of attack and stall | ../engineering/flight/why-planes-fly/#ch4 | why-planes-fly |
| 拱、悬索与斜拉：只受压或只受拉的形状 / Arches, cables and cable-stays: shapes in pure compression or pure tension | ../engineering/structures/why-bridges-stand/#ch4 | why-bridges-stand |
| 自行车变速 / Bicycle gears | ../engineering/machines/why-bicycles-stay-upright/#ch7 | why-bicycles-stay-upright |
| 无缝线路 / Continuous welded rail | ../engineering/rail/how-trains-stay-on-track/#ch7 | how-trains-stay-on-track |
| 自由液面效应 / Free surface effect | ../engineering/ships/why-ships-float/#ch6 | why-ships-float |
| 电梯能有多高：绳子先要吊住自己 / How tall can an elevator be? A rope must hold itself first | ../engineering/machines/how-elevators-work/#ch8 | how-elevators-work |
| 升阻比、两种阻力与滑翔比 / Lift-to-drag ratio, two kinds of drag and glide ratio | ../engineering/flight/why-planes-fly/#ch5 | why-planes-fly |
| 多级船闸 / Lock flights | ../engineering/ships/how-canal-locks-work/#ch6 | how-canal-locks-work |
| 看得远还是测得快：多普勒两难 / Far or fast: the Doppler dilemma | ../signal/systems/how-radar-works/#ch5 | how-radar-works |
| 钢筋混凝土：混凝土管压，钢筋管拉 / Reinforced concrete: concrete takes the squeeze, steel the pull | ../engineering/materials/why-concrete-hardens/#ch6 | why-concrete-hardens |
| 掏土纠偏 / Righting a building by soil extraction | ../engineering/structures/why-the-tower-of-pisa-leans/#ch8 | why-the-tower-of-pisa-leans |
| 砂土液化与软土：地先坏了 / Soil liquefaction and soft ground: when the ground fails first | ../engineering/structures/how-buildings-survive-earthquakes/#ch6 | how-buildings-survive-earthquakes |
| 喷管与比冲 / Nozzles and specific impulse | ../engineering/flight/how-rockets-reach-orbit/#ch6 | how-rockets-reach-orbit |
| 冷却收缩与翘边 / Cooling shrinkage and warping | ../engineering/making/why-3d-prints-fail/#ch4 | why-3d-prints-fail |
| 隧道渗水与排水 / Water inflow and drainage in tunnels | ../engineering/tunnels/how-tunnels-are-built-underwater/#ch7 | how-tunnels-are-built-underwater |
| 之字形扫描与游程编码 / Zigzag scan and run-length coding | ../signal/transforms/how-jpeg-shrinks-a-photo/#ch6 | how-jpeg-shrinks-a-photo |
| 基础隔震：把楼放在软支座上 / Base isolation: a building on soft bearings | ../engineering/structures/how-buildings-survive-earthquakes/#ch8 | how-buildings-survive-earthquakes |
| 碳化与钢筋锈蚀：锈把混凝土胀裂 / Carbonation and rusting steel: how rust splits concrete | ../engineering/materials/why-concrete-hardens/#ch8 | why-concrete-hardens |
| 骑车的功率分配 / Where cycling power goes | ../engineering/machines/why-bicycles-stay-upright/#ch8 | why-bicycles-stay-upright |
| 电梯调度：为什么等电梯总要这么久 / Elevator dispatching: why the wait is so long | ../engineering/machines/how-elevators-work/#ch9 | how-elevators-work |
| 反复保存的损失 / Generation loss | ../signal/transforms/how-jpeg-shrinks-a-photo/#ch8 | how-jpeg-shrinks-a-photo |
| 诱导阻力、翼尖涡与展弦比 / Induced drag, wingtip vortices and aspect ratio | ../engineering/flight/why-planes-fly/#ch6 | why-planes-fly |
| 熔化流量上限 / Melt flow limit | ../engineering/making/why-3d-prints-fail/#ch7 | why-3d-prints-fail |
| 天气雷达怎么估雨量，波束为什么越远越高 / How weather radar estimates rain, and why the beam climbs | ../signal/systems/how-radar-works/#ch6 | how-radar-works |
| 再入加热与钝头 / Re-entry heating and blunt bodies | ../engineering/flight/how-rockets-reach-orbit/#ch8 | how-rockets-reach-orbit |
| 比萨斜塔的未解问题（2026） / Open questions about the Tower of Pisa (2026) | ../engineering/structures/why-the-tower-of-pisa-leans/#ch10 | why-the-tower-of-pisa-leans |
| 自重与跨度极限：平方立方用在桥上 / Self-weight and the limit on span: the square–cube law applied to bridges | ../engineering/structures/why-bridges-stand/#ch5 | why-bridges-stand |
| 道砟与无砟轨道 / Track ballast and slab track | ../engineering/rail/how-trains-stay-on-track/#ch8 | how-trains-stay-on-track |
| 隧道上方的地面沉降 / Ground settlement above tunnels | ../engineering/tunnels/how-tunnels-are-built-underwater/#ch8 | how-tunnels-are-built-underwater |
| 省水池 / Water-saving basins | ../engineering/ships/how-canal-locks-work/#ch7 | how-canal-locks-work |
| 水密隔舱 / Watertight compartments | ../engineering/ships/why-ships-float/#ch7 | why-ships-float |
| 前刹与翻车 / Front brake and pitchover | ../engineering/machines/why-bicycles-stay-upright/#ch9 | why-bicycles-stay-upright |
| 火箭回收的经济账 / The economics of reusable rockets | ../engineering/flight/how-rockets-reach-orbit/#ch9 | how-rockets-reach-orbit |
| 布雷盖航程公式 / The Breguet range equation | ../engineering/flight/why-planes-fly/#ch9 | why-planes-fly |
| 台北 101 的阻尼器：抗风很灵，抗震有限 / The Taipei 101 damper: strong against wind, limited in earthquakes | ../engineering/structures/how-buildings-survive-earthquakes/#ch9 | how-buildings-survive-earthquakes |
| 电梯的前沿（2026 年 12 月）：超高层与无绳电梯 / The elevator frontier (December 2026): supertall and ropeless | ../engineering/machines/how-elevators-work/#ch10 | how-elevators-work |
| 合成孔径雷达和 InSAR：从太空量地面移动 / Synthetic aperture radar and InSAR: measuring ground movement from space | ../signal/systems/how-radar-works/#ch8 | how-radar-works |
| JPG 和 PNG 的区别 / JPEG vs PNG | ../signal/transforms/how-jpeg-shrinks-a-photo/#ch9 | how-jpeg-shrinks-a-photo |
| 磁悬浮 / Magnetic levitation | ../engineering/rail/how-trains-stay-on-track/#ch9 | how-trains-stay-on-track |
| 渐进进水：泰坦尼克号怎样沉没 / Progressive flooding: how the Titanic sank | ../engineering/ships/why-ships-float/#ch8 | why-ships-float |
| 光固化与粉末打印 / Resin and powder printing | ../engineering/making/why-3d-prints-fail/#ch9 | why-3d-prints-fail |
| 古罗马混凝土与石灰块：能自己补裂缝吗 / Roman concrete and lime clasts: can it heal itself? | ../engineering/materials/why-concrete-hardens/#ch9 | why-concrete-hardens |
| 升船机 / Ship lift | ../engineering/ships/how-canal-locks-work/#ch9 | how-canal-locks-work |
| 桥的振动：阻尼、调谐质量阻尼器与负阻尼 / Bridge vibration: damping, tuned mass dampers and negative damping | ../engineering/structures/why-bridges-stand/#ch6 | why-bridges-stand |
| 正在建的海底隧道（2026） / Undersea tunnels under construction (2026) | ../engineering/tunnels/how-tunnels-are-built-underwater/#ch10 | how-tunnels-are-built-underwater |
| 3D 打印的前沿 / Open questions in 3D printing | ../engineering/making/why-3d-prints-fail/#ch11 | why-3d-prints-fail |
| 自行车的未解问题（2026） / Open questions about bicycles (2026) | ../engineering/machines/why-bicycles-stay-upright/#ch10 | why-bicycles-stay-upright |
| 船闸与运河的未解问题（2026） / Open questions about locks and canals (2026) | ../engineering/ships/how-canal-locks-work/#ch10 | how-canal-locks-work |
| 低碳水泥的前沿（2026 年 12 月） / The frontier of low-carbon cement (December 2026) | ../engineering/materials/why-concrete-hardens/#ch10 | why-concrete-hardens |
| 抗震的前沿（2026 年 12 月）：震后马上能用的楼 / The frontier of earthquake engineering (December 2026): usable right after | ../engineering/structures/how-buildings-survive-earthquakes/#ch10 | how-buildings-survive-earthquakes |
| 未来的飞机（2026） / The future of aircraft (2026) | ../engineering/flight/why-planes-fly/#ch10 | why-planes-fly |
| 图片格式的前沿（2026 年 12 月） / The image format frontier (December 2026) | ../signal/transforms/how-jpeg-shrinks-a-photo/#ch10 | how-jpeg-shrinks-a-photo |
| 雷达的前沿：相控阵、新卫星、通感一体（2026） / The radar frontier: phased arrays, new satellites, sensing networks (2026) | ../signal/systems/how-radar-works/#ch11 | how-radar-works |
| 最快的列车（2026） / The fastest trains (2026) | ../engineering/rail/how-trains-stay-on-track/#ch10 | how-trains-stay-on-track |
| 安全系数、失效概率与金属疲劳 / Safety factors, probability of failure and metal fatigue | ../engineering/structures/why-bridges-stand/#ch7 | why-bridges-stand |
| 前沿：大浪里的船舶稳性 / Frontier: ship stability in waves | ../engineering/ships/why-ships-float/#ch10 | why-ships-float |
| 航天前沿（2026） / The spaceflight frontier (2026) | ../engineering/flight/how-rockets-reach-orbit/#ch10 | how-rockets-reach-orbit |
| 桥梁的前沿（2026 年 12 月）：最长跨度、健康监测与垮塌调查 / The bridge frontier (December 2026): record spans, health monitoring and collapse investigations | ../engineering/structures/why-bridges-stand/#ch8 | why-bridges-stand |
| 注意力机制 / Attention mechanism | ../computing/ml/attention-mechanism/#step2 | attention-mechanism#step2 |
| 反向传播 / Backpropagation | ../computing/ml/backpropagation/#step2 | backpropagation#step2 |
| 混沌与三体 / Chaos and the three-body problem | ../physics/mechanics/chaos-threebody/#step3 | chaos-threebody#step3 |
| 卷积 / Convolution | ../signal/systems/convolution/#step2 | convolution#step2 |
| 反馈控制 / Feedback control | ../signal/control/inverted-pendulum/#step2 | inverted-pendulum#step2 |
| 频率响应 / Frequency response | ../signal/systems/frequency-response/#step0 | frequency-response#step0 |
| 梯度下降 / Gradient descent | ../computing/ml/gradient-descent/#step0 | gradient-descent#step0 |
| 冲激响应 / Impulse response | ../signal/systems/lti-systems/#step2 | lti-systems#step2 |
| 线性时不变系统 / LTI systems | ../signal/systems/lti-systems/#step3 | lti-systems#step3 |
| 微分方程相图 / ODE Phase Portraits | ../math/calculus/ode-phase-portraits/#step2 | ode-phase-portraits#step2 |
| 极点与稳定性 / Poles & stability | ../signal/transforms/laplace/#step4 | laplace#step4 |
| 囚徒困境与演化博弈 / The Prisoner’s Dilemma & Evolutionary Games | ../math/applied/prisoners-dilemma/#step3 | prisoners-dilemma#step3 |
| 递归与分治 / Recursion & divide-and-conquer | ../computing/algorithms/recursion-divide/#step2 | recursion-divide#step2 |
| 最短路（迪杰斯特拉） / Shortest Path (Dijkstra) | ../computing/algorithms/shortest-path/#step1 | shortest-path#step1 |
| Z 变换 · 把 s 平面卷成单位圆 / The z-transform · rolling the s-plane into the unit circle | ../signal/transforms/z-transform/#step0 | z-transform#step0 |

### 05 测量与不确定性 / Measurement & uncertainty

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 平均数 · 移多补少 / Averages · Level by Pouring | ../math/data/averaging-leveling/#step2 | averaging-leveling#step2 |
| 条形图 · 让数字站成一排比高矮 / Bar Charts · Numbers Standing in a Row | ../math/data/bar-charts/#step3 | bar-charts#step3 |
| 时钟与角度 · 两根针的赛跑 / Clocks & Angles · A Race Between Two Hands | ../math/geometry/clock-angles/#step1 | clock-angles#step1 |
| 密度 / Density | ../physics/matter/density/#step2 | density#step2 |
| 平均数、中位数、众数之争 · 三个“平均”三个故事 / Mean, Median, Mode · Three “Averages”, Three Stories | ../probability/statistics/mean-median-mode/#step1 | mean-median-mode#step1 |
| 概率模型 / Probability models | ../probability/basics/probability-frequency/#step1 | probability-frequency#step1 |
| 概率与频率 · 大数定律 / Probability & frequency · the law of large numbers | ../probability/basics/probability-frequency/#step1 | probability-frequency#step1 |
| 公理可以选，后果不能选 / Axioms are chosen, consequences are not | ../philosophy/reasoning/is-math-invented-or-discovered/#ch3 | is-math-invented-or-discovered |
| 二项分布到正态 / Binomial to normal | ../probability/basics/binomial-normal/#step3 | binomial-normal#step3 |
| 蓝眼睛谜题的解法 / Solving the blue eyes puzzle | ../philosophy/reasoning/what-is-common-knowledge/#ch2 | what-is-common-knowledge |
| 标准差怎么算：六步 / How to calculate standard deviation | ../probability/statistics/what-standard-deviation-means/#ch2 | what-standard-deviation-means |
| 蛋比鸡早几亿年 / Eggs are far older than chickens | ../philosophy/reasoning/which-came-first-chicken-or-egg/#ch2 | which-came-first-chicken-or-egg |
| 置信区间与标准误 / Confidence intervals & standard error | ../probability/inference/statistical-inference/#step4 | statistical-inference#step4 |
| 你切我选 / Cut and choose | ../philosophy/ethics/how-to-split-things-fairly/#ch1 | how-to-split-things-fairly |
| 等价的说法：“不黑的都不是乌鸦” / Equivalent statements: “nothing that isn’t black is a raven” | ../philosophy/reasoning/what-is-the-raven-paradox/#ch1 | what-is-the-raven-paradox |
| 估计与不确定度 / Estimation & uncertainty | ../probability/inference/statistical-inference/#step1 | statistical-inference#step1 |
| 可证伪性：说清什么会证明它错 / Falsifiability: say what would prove it wrong | ../philosophy/reasoning/how-science-decides/#ch1 | how-science-decides |
| 意识的难问题：为什么会有感受 / The hard problem of consciousness: why is anything felt? | ../philosophy/mind/what-consciousness-is/#ch2 | what-consciousness-is |
| 模仿游戏：图灵 1950 年的提问方式 / The imitation game: Turing's question of 1950 | ../philosophy/mind/what-the-turing-test-shows/#ch1 | what-the-turing-test-shows |
| 得到辩护的真信念：“知道”的三个条件 / Justified true belief: three conditions for knowing | ../philosophy/reasoning/when-is-a-true-belief-knowledge/#ch1 | when-is-a-true-belief-knowledge |
| 减数分裂与配子多样性 / Meiosis and gamete diversity | ../biology/cells/meiosis/#step2 | meiosis#step2 |
| 孟德尔遗传的概率 · Punnett 方格 / Mendelian inheritance as probability · the Punnett square | ../probability/basics/genetics-probability/#step1 | genetics-probability#step1 |
| 三门问题：换门赢 2/3 / The Monty Hall problem: switching wins 2/3 | ../probability/basics/why-probability-fools-us/#ch1 | why-probability-fools-us |
| 自然选择 / Natural selection | ../biology/ecology/natural-selection/#step2 | natural-selection#step2 |
| 纽科姆问题的设定：先预测，后选择 / The set-up of Newcomb’s problem: guess first, choice later | ../philosophy/reasoning/what-is-newcombs-paradox/#ch1 | what-is-newcombs-paradox |
| 一一对应：偶数和自然数一样多吗 / One-to-one pairing: are there as many evens as whole numbers? | ../philosophy/reasoning/are-some-infinities-bigger/#ch3 | are-some-infinities-bigger |
| 赌注的收益表和占优 / The wager as a decision table, and dominance | ../philosophy/ethics/is-pascals-wager-a-good-bet/#ch2 | is-pascals-wager-a-good-bet |
| 阳性预测值 · 检测阳性说明什么 / Positive predictive value · what a positive test means | ../probability/inference/bayes-diagnostics/#step3 | bayes-diagnostics#step3, public-health#step1 |
| 概率分布 · 随机性也有形状 / Probability Distributions · Randomness Has a Shape | ../probability/basics/probability-distribution/#step0 | probability-distribution#step0 |
| 回归与相关 / Regression & Correlation | ../probability/statistics/regression-correlation/#step1 | regression-correlation#step1 |
| 均值回归 / Regression to the mean | ../probability/everyday/numbers-lie/#c1 | numbers-lie |
| 模拟论证：三句话里至少一句为真 / The simulation argument: at least one of three | ../philosophy/reasoning/are-we-living-in-a-simulation/#ch1 | are-we-living-in-a-simulation |
| 滴定曲线与指示剂 / Titration curves and indicators | ../chemistry/solutions/titration-curves/#step2 | titration-curves#step2 |
| 电车难题的几个版本：岔道、环形轨道、活板门、推人 / Trolley problem variations: switch, loop, trapdoor, push | ../philosophy/ethics/what-is-the-trolley-problem/#ch4 | what-is-the-trolley-problem |
| 有效与可靠：真的是句子，有效的是关系 / Valid vs sound arguments: truth is about statements, validity about the link | ../philosophy/reasoning/how-arguments-work/#ch2 | how-arguments-work |
| 方差 / Variance | ../probability/statistics/what-standard-deviation-means/#ch4 | what-standard-deviation-means, central-limit-theorem#step3 |
| 阿喀琉斯与乌龟：无穷多步，有限的时间 / Achilles and the tortoise: infinitely many steps, finite time | ../philosophy/reasoning/why-achilles-catches-the-tortoise/#ch2 | why-achilles-catches-the-tortoise |
| 行为结果主义和规则结果主义 / Act and rule consequentialism | ../philosophy/ethics/what-is-the-trolley-problem/#ch2 | what-is-the-trolley-problem |
| 为什么除以 n−1：贝塞尔校正 / Why divide by n − 1: Bessel's correction | ../probability/statistics/what-standard-deviation-means/#ch5 | what-standard-deviation-means |
| 平淡的无差别原则：从“大多数”到“我” / The bland principle of indifference: from “most” to “me” | ../philosophy/reasoning/are-we-living-in-a-simulation/#ch3 | are-we-living-in-a-simulation |
| “如果……那么”的四种推理：两种有效，两种无效 / Four conditional inferences: two valid, two invalid | ../philosophy/reasoning/how-arguments-work/#ch3 | how-arguments-work |
| “鸡蛋”的两个意思：答案跟着定义走 / Two meanings of “chicken egg” | ../philosophy/reasoning/which-came-first-chicken-or-egg/#ch3 | which-came-first-chicken-or-egg |
| 占优推理和怎样划分各种可能 / Dominance reasoning, and how you divide up the possibilities | ../philosophy/reasoning/what-is-newcombs-paradox/#ch3 | what-is-newcombs-paradox |
| 葛梯尔的例子：十枚硬币和巴塞罗那 / Gettier cases: ten coins and Barcelona | ../philosophy/reasoning/when-is-a-true-belief-knowledge/#ch3 | when-is-a-true-belief-knowledge |
| 希尔伯特旅馆：客满了还能再住人 / Hilbert’s hotel: a full hotel that takes more guests | ../philosophy/reasoning/are-some-infinities-bigger/#ch2 | are-some-infinities-bigger |
| 期望值无穷大：抛硬币也得满分 / Infinite expected value: the coin toss ties | ../philosophy/ethics/is-pascals-wager-a-good-bet/#ch5 | is-pascals-wager-a-good-bet |
| 消息是怎么来的：主持人知不知道 / How the news reached you: does the host know? | ../probability/basics/why-probability-fools-us/#ch2 | why-probability-fools-us |
| 最后削减者：任意人数都够分 / Last diminisher: enough for any number of people | ../philosophy/ethics/how-to-split-things-fairly/#ch2 | how-to-split-things-fairly |
| 意识的神经相关物：双眼竞争、掩蔽和盲视 / Neural correlates of consciousness: rivalry, masking and blindsight | ../philosophy/mind/what-consciousness-is/#ch3 | what-consciousness-is |
| 正例算不算支持：尼科德条件 / Do instances support a rule? Nicod’s condition | ../philosophy/reasoning/what-is-the-raven-paradox/#ch2 | what-is-the-raven-paradox |
| 通过率要和什么比 / What a pass rate is compared with | ../philosophy/mind/what-the-turing-test-shows/#ch4 | what-the-turing-test-shows |
| 归纳问题：理论为什么不能被证明 / The problem of induction: why theories cannot be proved | ../philosophy/reasoning/how-science-decides/#ch2 | how-science-decides |
| 当众的一句话多说了什么 / What a public announcement adds | ../philosophy/reasoning/what-is-common-knowledge/#ch3 | what-is-common-knowledge |
| 小样本波动更大 / Small samples swing more | ../probability/everyday/numbers-lie/#c2 | numbers-lie |
| 三种几何里的三角形内角和 / Triangle angles in three geometries | ../philosophy/reasoning/is-math-invented-or-discovered/#ch4 | is-math-invented-or-discovered |
| 超任务：无穷多件事能做完吗 / Supertasks: can infinitely many things be finished? | ../philosophy/reasoning/why-achilles-catches-the-tortoise/#ch4 | why-achilles-catches-the-tortoise |
| 辅助假设：预测错了，错在哪一环 / Auxiliary hypotheses: when a prediction fails, what is wrong? | ../philosophy/reasoning/how-science-decides/#ch3 | how-science-decides |
| 伯特兰箱子悖论 / Bertrand’s box paradox | ../probability/basics/why-probability-fools-us/#ch4 | why-probability-fools-us |
| 公共知识和共有知识 / Common knowledge vs mutual knowledge | ../philosophy/reasoning/what-is-common-knowledge/#ch4 | what-is-common-knowledge |
| 一个发现值多少：支持的分量 / How much a find is worth: degrees of confirmation | ../philosophy/reasoning/what-is-the-raven-paradox/#ch4 | what-is-the-raven-paradox |
| 可数：分数也能一个不漏地编号 / Countable: every fraction gets a number | ../philosophy/reasoning/are-some-infinities-bigger/#ch4 | are-some-infinities-bigger |
| ELIZA 效应：意思是听的人补上的 / The ELIZA effect: the listener supplies the meaning | ../philosophy/mind/what-the-turing-test-shows/#ch6 | what-the-turing-test-shows |
| 68–95–99.7 法则和切比雪夫不等式 / The 68–95–99.7 rule and Chebyshev's inequality | ../probability/statistics/what-standard-deviation-means/#ch6 | what-standard-deviation-means |
| 证据决策论和因果决策论 / Evidential and causal decision theory | ../philosophy/reasoning/what-is-newcombs-paradox/#ch5 | what-is-newcombs-paradox |
| 全局工作空间与点燃，以及和它竞争的理论 / Global workspace, ignition and its rivals | ../philosophy/mind/what-consciousness-is/#ch6 | what-consciousness-is |
| 独立命题：证不出也推翻不了 / Independent statements: neither provable nor refutable | ../philosophy/reasoning/is-math-invented-or-discovered/#ch5 | is-math-invented-or-discovered |
| 多神反驳：同样的推理也支持别的宗教 / The many-gods objection | ../philosophy/ethics/is-pascals-wager-a-good-bet/#ch6 | is-pascals-wager-a-good-bet |
| 手段还是附带结果：双重效应和“不把人当工具” / Means or side effect: double effect and never merely using people | ../philosophy/ethics/what-is-the-trolley-problem/#ch3 | what-is-the-trolley-problem |
| 不许用假前提 / No false lemmas | ../philosophy/reasoning/when-is-a-true-belief-knowledge/#ch4 | when-is-a-true-belief-knowledge |
| 没有“第一只鸡”：一群鸟慢慢变 / No first chicken: a population shifts | ../philosophy/reasoning/which-came-first-chicken-or-egg/#ch4 | which-came-first-chicken-or-egg |
| 够分和不眼红：成比例与无嫉妒 / Proportional vs envy-free | ../philosophy/ethics/how-to-split-things-fairly/#ch3 | how-to-split-things-fairly |
| 睡美人问题 / The Sleeping Beauty problem | ../philosophy/reasoning/are-we-living-in-a-simulation/#ch4 | are-we-living-in-a-simulation |
| 沙堆悖论与模糊：三种理论 / The sorites paradox and vagueness: three theories | ../philosophy/reasoning/why-achilles-catches-the-tortoise/#ch6 | why-achilles-catches-the-tortoise |
| 幸存者偏差 / Survivorship bias | ../probability/everyday/numbers-lie/#c3 | numbers-lie |
| 用三个圆圈检查三段论 / Testing a syllogism with a Venn diagram | ../philosophy/reasoning/how-arguments-work/#ch4 | how-arguments-work |
| 奥曼的一致定理：不能各持己见 / Aumann’s agreement theorem | ../philosophy/reasoning/what-is-common-knowledge/#ch7 | what-is-common-knowledge |
| 人能不能决定自己信什么 / Can you choose what to believe? | ../philosophy/ethics/is-pascals-wager-a-good-bet/#ch7 | is-pascals-wager-a-good-bet |
| 男孩女孩悖论 / The boy or girl paradox | ../probability/basics/why-probability-fools-us/#ch5 | why-probability-fools-us |
| 缸中之脑 / The brain in a vat | ../philosophy/reasoning/are-we-living-in-a-simulation/#ch7 | are-we-living-in-a-simulation |
| 家鸡的来历：红原鸡、稻谷和有争议的年代 / Where chickens came from: red junglefowl and disputed dates | ../philosophy/reasoning/which-came-first-chicken-or-egg/#ch6 | which-came-first-chicken-or-egg |
| 共同原因下的选择和“痒感辩护” / Choosing when a hidden cause is at work: the tickle defence | ../philosophy/reasoning/what-is-newcombs-paradox/#ch6 | what-is-newcombs-paradox |
| 不眼红的房租 / Envy-free rent | ../philosophy/ethics/how-to-split-things-fairly/#ch5 | how-to-split-things-fairly |
| 假谷仓：周围的运气 / Fake barns: luck in the surroundings | ../philosophy/reasoning/when-is-a-true-belief-knowledge/#ch5 | when-is-a-true-belief-knowledge |
| 忒修斯之船：变了以后还是同一个吗 / The Ship of Theseus: the same thing after change? | ../philosophy/reasoning/why-achilles-catches-the-tortoise/#ch7 | why-achilles-catches-the-tortoise |
| 常见逻辑谬误，以及什么时候不算错 / Common logical fallacies, and when they are not mistakes | ../philosophy/reasoning/how-arguments-work/#ch6 | how-arguments-work |
| 整合信息理论与 Φ / Integrated information theory and Φ | ../philosophy/mind/what-consciousness-is/#ch7 | what-consciousness-is |
| 答案书：只查表能不能算聪明 / The answer book: is looking things up intelligence? | ../philosophy/mind/what-the-turing-test-shows/#ch7 | what-the-turing-test-shows |
| 数存在吗：柏拉图主义和另外四种立场 / Do numbers exist? Platonism and four rivals | ../philosophy/reasoning/is-math-invented-or-discovered/#ch7 | is-math-invented-or-discovered |
| 人们实际上怎么选：道德直觉的调查和实验 / What people choose: surveys of moral intuitions | ../philosophy/ethics/what-is-the-trolley-problem/#ch5 | what-is-the-trolley-problem |
| 多重比较 / Many comparisons | ../probability/everyday/numbers-lie/#c4 | numbers-lie |
| 怎么找来的，决定它算不算证据 / How a thing was found decides whether it is evidence | ../philosophy/reasoning/what-is-the-raven-paradox/#ch5 | what-is-the-raven-paradox |
| 标准差和标准误的区别 / Standard deviation vs standard error | ../probability/statistics/what-standard-deviation-means/#ch8 | what-standard-deviation-means |
| 简单性：贴合过去不等于猜中将来 / Simplicity: fitting the past is not predicting the future | ../philosophy/reasoning/how-science-decides/#ch5 | how-science-decides |
| 小数数不过来：每份清单都漏 / The decimals are uncountable: every list misses one | ../philosophy/reasoning/are-some-infinities-bigger/#ch5 | are-some-infinities-bigger |
| 我们怎么会知道数：贝纳塞拉夫难题 / How can we know about numbers? Benacerraf’s problem | ../philosophy/reasoning/is-math-invented-or-discovered/#ch8 | is-math-invented-or-discovered |
| 生日悖论：23 个人就过半 / The birthday paradox: 23 people are enough | ../probability/basics/why-probability-fools-us/#ch6 | why-probability-fools-us |
| 中文房间：照规则答对，算不算懂 / The Chinese room: right answers without understanding | ../philosophy/mind/what-the-turing-test-shows/#ch8 | what-the-turing-test-shows |
| 互相依赖怎样开始 / How circular dependence gets started | ../philosophy/reasoning/which-came-first-chicken-or-egg/#ch8 | which-came-first-chicken-or-egg |
| 一只白乌鸦：反例和看错的机会 / One white raven: counterexamples and the chance of error | ../philosophy/reasoning/what-is-the-raven-paradox/#ch8 | what-is-the-raven-paradox |
| 两份误差合起来：互不相干时按平方相加 / Combining two errors: squares add when they are unrelated | ../probability/statistics/what-standard-deviation-means/#ch9 | what-standard-deviation-means |
| 说谎者悖论与互相指着的句子 / The liar paradox and sentences that point at each other | ../philosophy/reasoning/why-achilles-catches-the-tortoise/#ch8 | why-achilles-catches-the-tortoise |
| 真人能推几层 / How many layers people reason | ../philosophy/reasoning/what-is-common-knowledge/#ch8 | what-is-common-knowledge |
| 身心问题：物理主义、二元论、泛心论和错觉论 / The mind–body problem: physicalism, dualism, panpsychism, illusionism | ../philosophy/mind/what-consciousness-is/#ch9 | what-consciousness-is |
| 范式转移：库恩和拉卡托斯 / Paradigm shift: Kuhn and Lakatos | ../philosophy/reasoning/how-science-decides/#ch6 | how-science-decides |
| 帕斯卡的打劫：许诺大到离谱时概率该给多少 / Pascal’s mugging: how far to trust a huge promise | ../philosophy/ethics/is-pascals-wager-a-good-bet/#ch8 | is-pascals-wager-a-good-bet |
| 死神在大马士革：越倾向越不该选 / Death in Damascus: choices that undermine themselves | ../philosophy/reasoning/what-is-newcombs-paradox/#ch9 | what-is-newcombs-paradox |
| 普特南的回答：这句话驳倒了自己 / Putnam’s reply: a sentence that refutes itself | ../philosophy/reasoning/are-we-living-in-a-simulation/#ch8 | are-we-living-in-a-simulation |
| 敏感性和安全性 / Sensitivity and safety | ../philosophy/reasoning/when-is-a-true-belief-knowledge/#ch6 | when-is-a-true-belief-knowledge |
| 夏普利值 / Shapley value | ../philosophy/ethics/how-to-split-things-fairly/#ch7 | how-to-split-things-fairly |
| 辛普森悖论与混杂因素 / Simpson's paradox and confounding | ../probability/everyday/numbers-lie/#c5 | numbers-lie |
| 无穷大的大小，和别的几种“无穷” / Sizes of infinity, and other things called infinity | ../philosophy/reasoning/are-some-infinities-bigger/#ch7 | are-some-infinities-bigger |
| 稻草人与把对方说强 / Straw man and steelman | ../philosophy/reasoning/how-arguments-work/#ch7 | how-arguments-work |
| 思想实验有没有用 / Are thought experiments any use? | ../philosophy/ethics/what-is-the-trolley-problem/#ch9 | what-is-the-trolley-problem |
| 前沿：“知道”能不能定义，还在争什么（2026 年 12 月） / Frontier: can knowing be defined, and what is still disputed (December 2026) | ../philosophy/reasoning/when-is-a-true-belief-knowledge/#ch10 | when-is-a-true-belief-knowledge |
| 忽视基础比率 / Base-rate neglect | ../probability/everyday/numbers-lie/#c6 | numbers-lie |
| 鸡与蛋：2026 年 12 月还不清楚的 / Chicken and egg: what is still open (December 2026) | ../philosophy/reasoning/which-came-first-chicken-or-egg/#ch10 | which-came-first-chicken-or-egg |
| 公共知识还没有定论的问题 / Open questions about common knowledge | ../philosophy/reasoning/what-is-common-knowledge/#ch10 | what-is-common-knowledge |
| 争衣服的规则：塔木德的破产分法 / The contested garment rule: the Talmud on a shortfall | ../philosophy/ethics/how-to-split-things-fairly/#ch8 | how-to-split-things-fairly |
| 连续统假设：规则里没有答案 / The continuum hypothesis: the rules don’t say | ../philosophy/reasoning/are-some-infinities-bigger/#ch9 | are-some-infinities-bigger |
| 前沿：纽科姆问题谁选哪个，还在争什么（2026 年 12 月） / Frontier: who takes which box, and what is still disputed (December 2026) | ../philosophy/reasoning/what-is-newcombs-paradox/#ch10 | what-is-newcombs-paradox |
| 划界问题：科学和伪科学怎么区分 / The demarcation problem: science vs pseudoscience | ../philosophy/reasoning/how-science-decides/#ch7 | how-science-decides |
| 数学为什么管用，又何时不管用 / Why math works, and when it doesn’t | ../philosophy/reasoning/is-math-invented-or-discovered/#ch9 | is-math-invented-or-discovered |
| 前沿：谁来给机器定规则（2026 年 12 月） / Frontier: who writes the rules for machines (December 2026) | ../philosophy/ethics/what-is-the-trolley-problem/#ch10 | what-is-the-trolley-problem |
| 极大数定律：巧合为什么常见 / The law of truly large numbers: why coincidences are common | ../probability/basics/why-probability-fools-us/#ch8 | why-probability-fools-us |
| 动物和人工智能有没有意识：用什么标准判断 / Are animals or AI conscious? The criteria and why they disagree | ../philosophy/mind/what-consciousness-is/#ch11 | what-consciousness-is |
| 绿蓝悖论：归纳的新谜题 / The grue paradox: Goodman’s new riddle of induction | ../philosophy/reasoning/what-is-the-raven-paradox/#ch9 | what-is-the-raven-paradox |
| 解决一个悖论的代价 / What solving a paradox costs | ../philosophy/reasoning/why-achilles-catches-the-tortoise/#ch9 | why-achilles-catches-the-tortoise |
| 异常值和稳健的散布量：MAD / Outliers and robust spread: the MAD | ../probability/statistics/what-standard-deviation-means/#ch10 | what-standard-deviation-means |
| 模拟论证的争论现状（2026） / The simulation debate (2026) | ../philosophy/reasoning/are-we-living-in-a-simulation/#ch10 | are-we-living-in-a-simulation |
| 滑坡：一条链的可能性 / Slippery slope: the probability of a chain | ../philosophy/reasoning/how-arguments-work/#ch8 | how-arguments-work |
| 对中文房间的反驳 / Replies to the Chinese room | ../philosophy/mind/what-the-turing-test-shows/#ch9 | what-the-turing-test-shows |
| 前沿：无穷大和极小的机会该怎么算（2026 年 12 月） / Frontier: infinite values and tiny chances (December 2026) | ../philosophy/ethics/is-pascals-wager-a-good-bet/#ch10 | is-pascals-wager-a-good-bet |
| 机器与论证的前沿（2026 年 12 月） / Machines and arguments: the frontier (December 2026) | ../philosophy/reasoning/how-arguments-work/#ch10 | how-arguments-work |
| 前沿：乌鸦悖论解决了吗（2026 年 12 月） / Frontier: has the raven paradox been solved? (December 2026) | ../philosophy/reasoning/what-is-the-raven-paradox/#ch10 | what-is-the-raven-paradox |
| 意识研究的前沿：对手一起设计的实验（2026 年 12 月） / The frontier: rival theories tested together (December 2026) | ../philosophy/mind/what-consciousness-is/#ch8 | what-consciousness-is |
| 前沿：公平分配还没解决的（2026 年 12 月） / Frontier: open questions in fair division (December 2026) | ../philosophy/ethics/how-to-split-things-fairly/#ch10 | how-to-split-things-fairly |
| 无穷还没有定论的事（2026 年 12 月） / What is unsettled about infinity (December 2026) | ../philosophy/reasoning/are-some-infinities-bigger/#ch10 | are-some-infinities-bigger |
| 悖论的前沿（2026 年 12 月） / Paradoxes: what is still open (December 2026) | ../philosophy/reasoning/why-achilles-catches-the-tortoise/#ch10 | why-achilles-catches-the-tortoise |
| 机器的证明，和数学哲学里没有定论的事 / Computer proofs and the open questions about math | ../philosophy/reasoning/is-math-invented-or-discovered/#ch11 | is-math-invented-or-discovered |
| 科学方法的前沿（2026 年 12 月） / How science works: the frontier (December 2026) | ../philosophy/reasoning/how-science-decides/#ch10 | how-science-decides |
| 人真的不擅长概率吗（2026） / Are people bad at probability? (2026) | ../probability/basics/why-probability-fools-us/#ch10 | why-probability-fools-us |
| 相对风险与绝对风险 / Relative versus absolute risk | ../probability/everyday/numbers-lie/#c7 | numbers-lie |
| 图灵测试里没定论的事 / Open Questions About the Turing Test | ../philosophy/mind/what-the-turing-test-shows/#ch10 | what-the-turing-test-shows |
| 长尾里的平均数与中位数 / Mean versus median in a long tail | ../probability/everyday/numbers-lie/#c8 | numbers-lie |
| 古德哈特定律 / Goodhart's law | ../probability/everyday/numbers-lie/#c9 | numbers-lie |
| 拿到一个结论问的六个问题 / Six questions to ask of a conclusion | ../probability/everyday/numbers-lie/#c10 | numbers-lie |
| 多臂老虎机与探索-利用 / Multi-armed bandits & explore-exploit | ../probability/stochastic/bandit-arms/#step2 | bandit-arms#step2 |
| 贝叶斯更新 / Bayesian updating | ../probability/inference/bayes-updating/#step1 | bayes-updating#step1 |
| 混杂与因果图：相关从哪里来 / Confounding and causal diagrams: where correlation comes from | ../probability/inference/how-we-know-what-causes-what/#ch1 | how-we-know-what-causes-what |
| 交叉熵与 KL 散度 / Cross-entropy & KL divergence | ../probability/stochastic/entropy/#step5 | entropy#step5 |
| 决策树与信息增益 / Decision trees & information gain | ../computing/ml/decision-trees/#step1 | decision-trees#step1 |
| 正态分布与中心极限定理 / Normal distributions & CLT | ../probability/statistics/central-limit-theorem/#step1 | central-limit-theorem#step1 |
| 假设检验与 p 值 / Hypothesis testing & p-values | ../probability/inference/hypothesis-testing/#step0 | hypothesis-testing#step0, statistical-inference#step3 |
| 信息熵 · 惊讶的平均值 / Information entropy · the average surprise | ../probability/stochastic/entropy/#step2 | entropy#step2, how-much-a-wire-can-carry |
| 卡尔曼滤波 / Kalman filtering | ../signal/control/kalman/#step2 | kalman#step2 |
| 大语言模型的逐词采样 / LLM next-word sampling | ../computing/ml/llm-sampling/#step1 | llm-sampling#step1 |
| 马尔可夫链 / Markov chains | ../probability/stochastic/markov-chains/#step3 | markov-chains#step3 |
| 蒙特卡洛估计 / Monte Carlo estimation | ../probability/stochastic/monte-carlo/#step3 | monte-carlo#step3 |
| 过拟合与偏差-方差 / Overfitting & bias-variance | ../computing/ml/overfitting/#step1 | overfitting#step1 |
| 泊松过程 / The Poisson Process | ../probability/stochastic/poisson-process/#step2 | poisson-process#step2 |
| 随机游走与 √t 定律 / Random Walks and the √t Law | ../probability/stochastic/random-walks/#ch2 | random-walks |
| 风险池化与保险 / Risk Pooling & Insurance | ../probability/stochastic/risk-pooling/#step1 | risk-pooling#step1 |
| 信号检测论 · 敏感度 d′ 与判据 / Signal detection theory · sensitivity d′ and criterion | ../psychology/cognition/signal-detection/#step3 | signal-detection#step3 |
| 布朗运动与扩散 / Brownian Motion and Diffusion | ../probability/stochastic/random-walks/#ch3 | random-walks |
| 随机对照试验：为什么抛硬币分组管用 / Randomised controlled trials: why a coin toss works | ../probability/inference/how-we-know-what-causes-what/#ch2 | how-we-know-what-causes-what |
| 双重差分：前后对比加对照组 / Difference in differences: before and after, against a control group | ../probability/inference/how-we-know-what-causes-what/#ch3 | how-we-know-what-causes-what |
| 肥尾与稳定分布：方差不够用的时候 / Fat Tails and Stable Laws: When Variance Is Not Enough | ../probability/stochastic/random-walks/#ch5 | random-walks |
| 赌徒破产与首次到达 / Gambler's Ruin and First Passage | ../probability/stochastic/random-walks/#ch6 | random-walks |
| 工具变量：借一个只影响原因的变量 / Instrumental variables: borrowing something that moves only the cause | ../probability/inference/how-we-know-what-causes-what/#ch4 | how-we-know-what-causes-what |
| AI 扩散模型的加噪过程 / The Noising Process of AI Diffusion Models | ../probability/stochastic/random-walks/#ch7 | random-walks |
| 断点回归：门槛两边的人 / Regression discontinuity: people on either side of a cut-off | ../probability/inference/how-we-know-what-causes-what/#ch5 | how-we-know-what-causes-what |
| 统计功效与可重复性危机 / Statistical power and the replication crisis | ../probability/inference/how-we-know-what-causes-what/#ch6 | how-we-know-what-causes-what |
| 因果推断的前沿（2026） / The frontier of causal inference (2026) | ../probability/inference/how-we-know-what-causes-what/#ch7 | how-we-know-what-causes-what |

### 06 物质与变化 / Matter & change

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 原子结构 · 质子数决定元素 / Atomic structure · the proton count names the element | ../chemistry/matter/atomic-structure/#step1 | atomic-structure#step1 |
| 燃烧三要素 / The fire triangle | ../chemistry/reactions/combustion-triangle/#step3 | combustion-triangle#step3 |
| 质量守恒 · 原子一个都不丢 / Conservation of mass · not a single atom lost | ../chemistry/reactions/mass-conservation/#step2 | mass-conservation#step2 |
| 溶解与饱和 / Dissolution & saturation | ../chemistry/solutions/dissolution-saturation/#step2 | dissolution-saturation#step2 |
| 电子层与最外层电子 / Electron shells & outer electrons | ../chemistry/matter/atomic-structure/#step3 | atomic-structure#step3 |
| 化学方程式配平 / Balancing chemical equations | ../chemistry/reactions/equation-balancing/#step0 | equation-balancing#step0 |
| 冰冻肥皂泡 · 薄膜里的结晶 / Frozen soap bubbles · ice in a thin film | ../physics/thermal/frozen-bubble/#step0 | frozen-bubble#step0 |
| 分子与原子 / Molecules & atoms | ../chemistry/matter/molecules-atoms/#step2 | molecules-atoms#step2 |
| 粒子与物态 · 热闹程度即温度 / Particles & States · Temperature Is How Wildly They Move | ../chemistry/matter/particles-states/#step1 | particles-states#step1 |
| pH 标度 / The pH scale | ../chemistry/solutions/ph-scale/#step1 | ph-scale#step1 |
| 缓冲溶液与缓冲容量 / Buffer solutions & buffer capacity | ../chemistry/solutions/buffer-capacity/#step1 | buffer-capacity#step1 |
| 辣椒素和 TRPV1：烫的假警报 / Capsaicin and TRPV1: a false heat alarm | ../food/flavor/why-spicy-is-not-a-taste/#ch2 | why-spicy-is-not-a-taste |
| 酪蛋白胶束：牛奶里的带毛小球 / Casein micelles: the hairy balls in milk | ../food/cooking/how-cheese-is-made/#ch1 | how-cheese-is-made |
| 可可脂的六种晶型 / The six crystal forms of cocoa butter | ../food/cooking/why-chocolate-turns-white/#ch3 | why-chocolate-turns-white |
| 萃取率和浓度：一杯咖啡的两个数 / Extraction yield and strength: the two numbers of a cup | ../food/drinks/how-coffee-and-tea-extract/#ch1 | how-coffee-and-tea-extract |
| 反应速率与碰撞理论 / Reaction rates & collision theory | ../chemistry/reactions/reaction-rates/#step0 | reaction-rates#step0 |
| 厚一倍，时间四倍：热扩散时间 L²/α / Twice as thick, four times as long: the diffusion time L²/α | ../food/cooking/why-cooking-times-vary/#ch2 | why-cooking-times-vary |
| 乳液怎样散掉：上浮、抱团、合并 / How emulsions break: creaming, clumping, merging | ../food/cooking/why-oil-and-water-dont-mix/#ch1 | why-oil-and-water-dont-mix |
| 化学平衡 · 动态平衡与勒夏特列原理 / Chemical equilibrium · dynamic balance and Le Chatelier | ../chemistry/reactions/chemical-equilibrium/#step1 | chemical-equilibrium#step1 |
| 酶和原料分开放：切开才反应 / Enzyme and raw material kept apart until the cell is cut | ../food/cooking/why-onions-make-you-cry/#ch2 | why-onions-make-you-cry |
| 凝固点降低 / Freezing-point depression | ../chemistry/solutions/why-salt-melts-ice/#ch3 | why-salt-melts-ice |
| 凝胶：线连成网，把水兜住 / A gel: threads linked into a net that holds water | ../food/cooking/why-jam-sets/#ch1 | why-jam-sets |
| 面筋：兜住气的网 / Gluten: the net that holds the gas | ../food/cooking/how-bread-rises/#ch2 | how-bread-rises |
| 亨利定律和汽水 / Henry's law in a bottle of soda | ../food/drinks/why-soda-fizzes/#ch2 | why-soda-fizzes |
| 美拉德反应与焦糖化：厨房里的两条褐变路线 / Maillard vs caramelisation: two browning routes | ../food/cooking/why-browning-tastes-good/#ch1 | why-browning-tastes-good |
| 聚合：小分子连成长短不一的链 / Polymerisation: small molecules joined into chains of uneven length | ../chemistry/matter/what-plastic-is/#ch2 | what-plastic-is |
| 爆米花的原理：玉米壳是一口小高压锅 / How popcorn works: the hull as a pressure vessel | ../food/cooking/why-popcorn-pops/#ch2 | why-popcorn-pops |
| 蛋白质切成氨基酸才有味道 / Protein has to be cut into amino acids before you taste it | ../food/flavor/why-fermented-tofu-tastes-good/#ch1 | why-fermented-tofu-tastes-good |
| 酱油的三段：制曲、酱醪、加热 / Soy sauce in three stages: koji, moromi, heating | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch1 | how-soy-sauce-gets-its-flavor |
| 腐败与食物中毒是两件事 / Spoilage and food poisoning are two different things | ../food/keeping/why-food-goes-bad/#ch1 | why-food-goes-bad |
| 弱酸电离平衡 · Ka / Weak-acid equilibrium · Ka | ../chemistry/solutions/acid-base-equilibrium/#step1 | acid-base-equilibrium#step1 |
| 含水量与烘焙百分比 / Dough hydration and baker's percentage | ../food/cooking/how-bread-rises/#ch3 | how-bread-rises |
| 气泡的起点 / Where bubbles start | ../food/drinks/why-soda-fizzes/#ch4 | why-soda-fizzes |
| 巧克力调温 / Tempering chocolate | ../food/cooking/why-chocolate-turns-white/#ch4 | why-chocolate-turns-white |
| 快冲洗、慢扩散：咖啡是怎么溶出来的 / Fast rinse, slow diffusion: how coffee dissolves | ../food/drinks/how-coffee-and-tea-extract/#ch2 | how-coffee-and-tea-extract |
| 内切酶和外切酶的配合 / Endopeptidases and exopeptidases working together | ../food/flavor/why-fermented-tofu-tastes-good/#ch2 | why-fermented-tofu-tastes-good |
| 盐水的共晶点 / The eutectic point of brine | ../chemistry/solutions/why-salt-melts-ice/#ch4 | why-salt-melts-ice |
| 塑料的玻璃化转变和结晶 / Glass transition and crystals in plastics | ../chemistry/matter/what-plastic-is/#ch4 | what-plastic-is |
| 温度决定细菌长多快 / Temperature sets how fast bacteria grow | ../food/keeping/why-food-goes-bad/#ch3 | why-food-goes-bad |
| 疏水的代价：小分子付熵，大界面付能量 / The cost of oil in water: entropy when small, energy when large | ../food/cooking/why-oil-and-water-dont-mix/#ch2 | why-oil-and-water-dont-mix |
| 制曲：先养一批酶 / Koji: growing a batch of enzymes | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch2 | how-soy-sauce-gets-its-flavor |
| 洋葱的催泪因子 / The onion's tear-making molecule | ../food/cooking/why-onions-make-you-cry/#ch3 | why-onions-make-you-cry |
| 果胶：高酯和低酯 / Pectin: high-methoxyl and low-methoxyl | ../food/cooking/why-jam-sets/#ch2 | why-jam-sets |
| 爆米花多少度爆开 / What temperature does popcorn pop at | ../food/cooking/why-popcorn-pops/#ch3 | why-popcorn-pops |
| 鸡蛋和肉：蛋白质在几度凝固 / Eggs and meat: the temperatures at which proteins set | ../food/cooking/why-cooking-times-vary/#ch3 | why-cooking-times-vary |
| 凝乳酶和酸：牛奶怎样凝住 / Rennet and acid: how milk sets | ../food/cooking/how-cheese-is-made/#ch2 | how-cheese-is-made |
| 花椒的麻 / The tingle of Sichuan pepper | ../food/flavor/why-spicy-is-not-a-taste/#ch3 | why-spicy-is-not-a-taste |
| 100 °C 水墙：表面先干才开始上色 / The 100 °C water wall: dry first, brown second | ../food/cooking/why-browning-tastes-good/#ch3 | why-browning-tastes-good |
| 酸碱度与小苏打：解放游离氨基 / pH and baking soda: freeing reactive amines | ../food/cooking/why-browning-tastes-good/#ch5 | why-browning-tastes-good |
| 多少奶做一斤奶酪 / How much milk makes a kilo of cheese | ../food/cooking/how-cheese-is-made/#ch4 | how-cheese-is-made |
| 胶原变明胶：炖肉为什么要几个小时 / Collagen into gelatin: why a braise takes hours | ../food/cooking/why-cooking-times-vary/#ch4 | why-cooking-times-vary |
| 气泡的生死线 / The smallest bubble that can grow | ../food/drinks/why-soda-fizzes/#ch4 | why-soda-fizzes |
| 切洋葱时喷出的小滴：快刀、慢切 / Droplet spray from cutting: sharp knife, slow cut | ../food/cooking/why-onions-make-you-cry/#ch5 | why-onions-make-you-cry |
| 油滴的表面积与界面张力 / Droplet surface area and interfacial tension | ../food/cooking/why-oil-and-water-dont-mix/#ch3 | why-oil-and-water-dont-mix |
| 意式咖啡的通道效应 / Channelling in espresso | ../food/drinks/how-coffee-and-tea-extract/#ch5 | how-coffee-and-tea-extract |
| 油霜：可可脂跑到表面重新结晶 / Fat bloom: cocoa butter that set again at the surface | ../food/cooking/why-chocolate-turns-white/#ch7 | why-chocolate-turns-white |
| 栅栏式保存：盐、糖、酸、干燥 / Hurdle preservation: salt, sugar, acid and drying | ../food/keeping/why-food-goes-bad/#ch5 | why-food-goes-bad |
| 瓶底三角里的塑料编号 / The recycling numbers on plastic | ../chemistry/matter/what-plastic-is/#ch6 | what-plastic-is |
| 冰加盐为什么更冷 / Why ice and salt get colder | ../chemistry/solutions/why-salt-melts-ice/#ch5 | why-salt-melts-ice |
| 史高维尔辣度单位 / The Scoville scale | ../food/flavor/why-spicy-is-not-a-taste/#ch4 | why-spicy-is-not-a-taste |
| 为什么酱油要加小麦 / Why soy sauce uses wheat | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch3 | how-soy-sauce-gets-its-flavor |
| 淀粉泡沫：硬粒怎样变成白花 / Starch foam: from hard kernel to white flake | ../food/cooking/why-popcorn-pops/#ch4 | why-popcorn-pops |
| 糖为什么能留住水 / How sugar ties up water | ../food/cooking/why-jam-sets/#ch3 | why-jam-sets |
| 鲜味与鲜味相乘 / Umami and umami synergy | ../food/flavor/why-fermented-tofu-tastes-good/#ch3 | why-fermented-tofu-tastes-good |
| 酵母发面：糖变成气 / How yeast makes dough rise | ../food/cooking/how-bread-rises/#ch4 | how-bread-rises |
| 香气窗口：为什么火太大反而没那么香 / The aroma window: why too much heat burns aroma | ../food/cooking/why-browning-tastes-good/#ch6 | why-browning-tastes-good |
| 辣感随浓度的对数增长 / Burn grows with the log of the dose | ../food/flavor/why-spicy-is-not-a-taste/#ch5 | why-spicy-is-not-a-taste |
| 离火以后还在熟：余温和静置 / Still cooking off the heat: carry-over and resting | ../food/cooking/why-cooking-times-vary/#ch6 | why-cooking-times-vary |
| 奶酪为什么会拉丝：钙和酸度 / Why cheese melts and stretches: calcium and acidity | ../food/cooking/how-cheese-is-made/#ch5 | how-cheese-is-made |
| 乳化剂：油滴外面的膜 / Emulsifiers: the film around a drop | ../food/cooking/why-oil-and-water-dont-mix/#ch4 | why-oil-and-water-dont-mix |
| 冷冻是暂停键 / Freezing is a pause button | ../food/keeping/why-food-goes-bad/#ch6 | why-food-goes-bad |
| 冰淇淋里有多少水结了冰 / How much of the water in ice cream is frozen | ../chemistry/solutions/why-salt-melts-ice/#ch7 | why-salt-melts-ice |
| 盐水里的接力：乳酸菌和酵母 / The relay in brine: lactic bacteria then yeast | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch4 | how-soy-sauce-gets-its-flavor |
| 切洋葱不流泪的方法：哪些有人试过 / How to cut onions without crying: which tips were tried | ../food/cooking/why-onions-make-you-cry/#ch6 | why-onions-make-you-cry |
| 塑料能留多久，“450 年”从哪来 / How long plastic lasts, and where 450 years comes from | ../chemistry/matter/what-plastic-is/#ch7 | what-plastic-is |
| 盐、水分活度和谁能活 / Salt, water activity and what can grow | ../food/flavor/why-fermented-tofu-tastes-good/#ch4 | why-fermented-tofu-tastes-good |
| 六大茶类：差在哪一步 / The six types of tea, by deciding step | ../food/drinks/how-coffee-and-tea-extract/#ch7 | how-coffee-and-tea-extract |
| 可乐加曼妥思的喷泉 / The Mentos and Coke fountain | ../food/drinks/why-soda-fizzes/#ch8 | why-soda-fizzes |
| 酸面种：酵母和乳酸菌谁长得快 / Sourdough: the balance of yeast and lactic bacteria | ../food/cooking/how-bread-rises/#ch6 | how-bread-rises |
| 糖霜和露点：巧克力出冰箱为什么要先回温 / Sugar bloom and the dew point: why to warm chocolate before unwrapping | ../food/cooking/why-chocolate-turns-white/#ch11 | why-chocolate-turns-white |
| 加热能化开的凝胶 / Gels that melt again | ../food/cooking/why-jam-sets/#ch7 | why-jam-sets |
| 为什么有的玉米爆不开 / Why some kernels never pop | ../food/cooking/why-popcorn-pops/#ch6 | why-popcorn-pops |
| 吃辣的敏化和脱敏 / Building tolerance to spicy food | ../food/flavor/why-spicy-is-not-a-taste/#ch7 | why-spicy-is-not-a-taste |
| 瑞士奶酪的洞从哪里来 / Why Swiss cheese has holes | ../food/cooking/how-cheese-is-made/#ch7 | how-cheese-is-made |
| 巧克力遇水结块 / Why water makes chocolate seize | ../food/cooking/why-chocolate-turns-white/#ch9 | why-chocolate-turns-white |
| 保质期、最佳食用日期与此日期前食用 / Best before, use by and China's quality period | ../food/keeping/why-food-goes-bad/#ch8 | why-food-goes-bad |
| 路盐冷到几度就不管用 / How cold is too cold for road salt | ../chemistry/solutions/why-salt-melts-ice/#ch11 | why-salt-melts-ice |
| 汽水为什么会没气 / Why soda goes flat | ../food/drinks/why-soda-fizzes/#ch11 | why-soda-fizzes |
| 蛋黄酱为什么会散，怎么救 / Why mayonnaise splits, and how to fix it | ../food/cooking/why-oil-and-water-dont-mix/#ch6 | why-oil-and-water-dont-mix |
| 微塑料：怎么量，有没有害 / Microplastics: how they are measured and whether they do harm | ../chemistry/matter/what-plastic-is/#ch9 | what-plastic-is |
| 气味活度值：闻到的不是最多的 / Odour activity value: what you smell is not what is most abundant | ../food/flavor/why-fermented-tofu-tastes-good/#ch5 | why-fermented-tofu-tastes-good |
| 炉内膨胀：进炉后的最后一胀 / Oven spring | ../food/cooking/how-bread-rises/#ch7 | how-bread-rises |
| 酶促褐变：苹果为什么变黄 / Enzymatic browning: why cut apples turn brown | ../food/cooking/why-onions-make-you-cry/#ch7 | why-onions-make-you-cry |
| 爆米花玉米的含水量 / Popcorn moisture: too dry, too wet | ../food/cooking/why-popcorn-pops/#ch7 | why-popcorn-pops |
| 鲜菠萝为什么会毁了果冻 / Why pineapple ruins jello | ../food/cooking/why-jam-sets/#ch8 | why-jam-sets |
| “锁住肉汁”是错的；先煎还是后煎 / Searing does not seal in juices; reverse searing | ../food/cooking/why-browning-tastes-good/#ch7 | why-browning-tastes-good |
| 酱油为什么是黑的 / Why soy sauce is brown | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch5 | how-soy-sauce-gets-its-flavor |
| 茶为什么会涩 / Why tea is astringent | ../food/drinks/how-coffee-and-tea-extract/#ch8 | how-coffee-and-tea-extract |
| 杀菌是温度乘时间：D 值和 z 值 / Killing bacteria is temperature times time: D and z values | ../food/cooking/why-cooking-times-vary/#ch9 | why-cooking-times-vary |
| 维生素 C 拖时间，酸和盐减速 / Vitamin C buys time; acid and salt slow the enzyme | ../food/cooking/why-onions-make-you-cry/#ch8 | why-onions-make-you-cry |
| 褐变研究的前沿：天冬酰胺酶、脉冲电场与视觉控温 / The frontier of browning science: asparaginase, PEF and vision control | ../food/cooking/why-browning-tastes-good/#ch10 | why-browning-tastes-good |
| 汽水里还没弄清的事 / Open questions about fizzy drinks | ../food/drinks/why-soda-fizzes/#ch10 | why-soda-fizzes |
| 咖啡因：一杯有多少，留多久 / Caffeine: how much is in a cup and how long it stays | ../food/drinks/how-coffee-and-tea-extract/#ch9 | how-coffee-and-tea-extract |
| 松花蛋：碱渗进蛋里 / Century egg: alkali soaking into an egg | ../food/flavor/why-fermented-tofu-tastes-good/#ch6 | why-fermented-tofu-tastes-good |
| 不用牛的奶酪和没弄清的问题 / Cheese without cows, and open questions | ../food/cooking/how-cheese-is-made/#ch10 | how-cheese-is-made |
| 不用调温的巧克力：前沿 / Chocolate without tempering: the frontier | ../food/cooking/why-chocolate-turns-white/#ch10 | why-chocolate-turns-white |
| 烹饪物理的前沿：周期加热、射频烤箱和会预测的温度计 / The frontier of cooking physics: periodic heating, RF ovens and predicting thermometers | ../food/cooking/why-cooking-times-vary/#ch10 | why-cooking-times-vary |
| 路盐的替代品：前沿 / Alternatives to road salt: the frontier | ../chemistry/solutions/why-salt-melts-ice/#ch10 | why-salt-melts-ice |
| 果胶凝胶：还没弄清的 / Pectin gels: what is still open | ../food/cooking/why-jam-sets/#ch10 | why-jam-sets |
| 爆米花还没弄清的问题 / Open questions about popcorn | ../food/cooking/why-popcorn-pops/#ch10 | why-popcorn-pops |
| 回收的逐圈损失和降级回收 / Recycling losses and downcycling | ../chemistry/matter/what-plastic-is/#ch10 | what-plastic-is |
| 肥皂与胶束 / Soap and micelles | ../food/cooking/why-oil-and-water-dont-mix/#ch7 | why-oil-and-water-dont-mix |
| 酱油的香从哪来 / Where soy sauce aroma comes from | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch6 | how-soy-sauce-gets-its-flavor |
| 吃辣和健康：证据到哪一步 / Spicy food and health: what the evidence shows | ../food/flavor/why-spicy-is-not-a-taste/#ch9 | why-spicy-is-not-a-taste |
| 淀粉糊化与面包定型、回生 / Starch gelatinisation, crumb setting and staling | ../food/cooking/how-bread-rises/#ch8 | how-bread-rises |
| 时间和温度要一起算 / Time and temperature count together | ../food/keeping/why-food-goes-bad/#ch9 | why-food-goes-bad |
| 氨基酸态氮：瓶子上的数字 / Amino-acid nitrogen: the number on the bottle | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch7 | how-soy-sauce-gets-its-flavor |
| 面包科学的前沿与争议 / Open questions in bread science | ../food/cooking/how-bread-rises/#ch10 | how-bread-rises |
| 咖啡和茶的前沿与争议 / Open questions about coffee and tea | ../food/drinks/how-coffee-and-tea-extract/#ch10 | how-coffee-and-tea-extract |
| 不辣眼的洋葱、不变黄的苹果：前沿 / Tearless onions and non-browning apples: the frontier | ../food/cooking/why-onions-make-you-cry/#ch10 | why-onions-make-you-cry |
| 乳液与疏水作用的前沿 / Open questions about oil and water | ../food/cooking/why-oil-and-water-dont-mix/#ch10 | why-oil-and-water-dont-mix |
| 发酵食物是同一个原理吗 / Do fermented foods work by the same principle? | ../food/flavor/why-fermented-tofu-tastes-good/#ch7 | why-fermented-tofu-tastes-good |
| 前沿：会变色的标签与预测微生物学 / Frontier: time-temperature labels and predictive microbiology | ../food/keeping/why-food-goes-bad/#ch10 | why-food-goes-bad |
| 塑料的前沿：可降解塑料和酶法回收（2026） / The frontier of plastics: biodegradable plastics and enzyme recycling (2026) | ../chemistry/matter/what-plastic-is/#ch11 | what-plastic-is |
| 关于辣，没弄清和还在争的 / Spiciness: open questions | ../food/flavor/why-spicy-is-not-a-taste/#ch10 | why-spicy-is-not-a-taste |
| 酿半年和做几天：酿造酱油、低盐固态和酸水解 / Six months or a few days: brewed, low-salt solid-state and acid-hydrolysed | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch8 | how-soy-sauce-gets-its-flavor |
| 为什么有人觉得臭 / Why some people find it stinky | ../food/flavor/why-fermented-tofu-tastes-good/#ch8 | why-fermented-tofu-tastes-good |
| 钠、生物胺和铅：机制与标准 / Sodium, biogenic amines and lead: mechanisms and standards | ../food/flavor/why-fermented-tofu-tastes-good/#ch9 | why-fermented-tofu-tastes-good |
| 酱油为什么那么咸 / Why soy sauce is so salty | ../food/flavor/how-soy-sauce-gets-its-flavor/#ch9 | how-soy-sauce-gets-its-flavor |
| 电池电压与半反应 / Cell voltage from two half-reactions | ../chemistry/reactions/why-batteries-hold-so-little/#ch1 | why-batteries-hold-so-little |
| 关得越紧动能越高：盒子里的电子 / Confinement costs kinetic energy: the particle in a box | ../chemistry/matter/why-atoms-stick-together/#ch1 | why-atoms-stick-together |
| 自发性：看总熵，不看放热吸热 / Spontaneity: total entropy, not heat released | ../chemistry/reactions/which-way-reactions-go/#ch1 | which-way-reactions-go |
| 熵是排法数的对数：S = k ln W / Entropy counts arrangements: S = k ln W | ../chemistry/reactions/which-way-reactions-go/#ch2 | which-way-reactions-go |
| H₂⁺ 与原子轨道线性组合 / H₂⁺ and the linear combination of atomic orbitals | ../chemistry/matter/why-atoms-stick-together/#ch2 | why-atoms-stick-together |
| 比容量与电芯能量密度 / Specific capacity and cell energy density | ../chemistry/reactions/why-batteries-hold-so-little/#ch2 | why-batteries-hold-so-little |
| 玻尔兹曼因子 e^(−ε/kT) / The Boltzmann factor e^(−ε/kT) | ../chemistry/reactions/which-way-reactions-go/#ch3 | which-way-reactions-go |
| 分子轨道填充与键级 / Filling molecular orbitals and bond order | ../chemistry/matter/why-atoms-stick-together/#ch3 | why-atoms-stick-together |
| 电压曲线：固溶体与两相 / Voltage curves: solid solution versus two phases | ../chemistry/reactions/why-batteries-hold-so-little/#ch3 | why-batteries-hold-so-little |
| 吉布斯自由能 ΔG = ΔH − TΔS / Gibbs free energy ΔG = ΔH − TΔS | ../chemistry/reactions/which-way-reactions-go/#ch4 | which-way-reactions-go |
| Hückel 模型、离域能与芳香性 / The Hückel model, delocalisation energy and aromaticity | ../chemistry/matter/why-atoms-stick-together/#ch3 | why-atoms-stick-together |
| 颗粒里的固相扩散 / Solid-state diffusion in an electrode particle | ../chemistry/reactions/why-batteries-hold-so-little/#ch4 | why-batteries-hold-so-little |
| 恒流-恒压充电与快充极限 / CC-CV charging and the limits of fast charging | ../chemistry/reactions/why-batteries-hold-so-little/#ch5 | why-batteries-hold-so-little |
| 化学势与反应进度 / Chemical potential and extent of reaction | ../chemistry/reactions/which-way-reactions-go/#ch5 | which-way-reactions-go |
| 从共价键到离子键：电负性与极性 / From covalent to ionic: electronegativity and polarity | ../chemistry/matter/why-atoms-stick-together/#ch4 | why-atoms-stick-together |
| 马德隆常数、晶格能与玻恩–哈伯循环 / Madelung constant, lattice energy and the Born–Haber cycle | ../chemistry/matter/why-atoms-stick-together/#ch4 | why-atoms-stick-together |
| 反应商 Q、平衡常数 K 与范特霍夫方程 / Reaction quotient Q, equilibrium constant K and the van ’t Hoff equation | ../chemistry/reactions/which-way-reactions-go/#ch6 | which-way-reactions-go |
| 热失控 / Thermal runaway | ../chemistry/reactions/why-batteries-hold-so-little/#ch6 | why-batteries-hold-so-little |
| 电池衰老：SEI 与循环 / Battery ageing: SEI growth and cycling | ../chemistry/reactions/why-batteries-hold-so-little/#ch7 | why-batteries-hold-so-little |
| 能带与带隙：导体、半导体、绝缘体 / Energy bands and the band gap: conductors, semiconductors, insulators | ../chemistry/matter/why-atoms-stick-together/#ch5 | why-atoms-stick-together |
| 热力学与动力学：催化剂不改变平衡 / Thermodynamics versus kinetics: a catalyst does not move equilibrium | ../chemistry/reactions/which-way-reactions-go/#ch7 | which-way-reactions-go |
| 电池价格的学习曲线 / The learning curve of battery prices | ../chemistry/reactions/why-batteries-hold-so-little/#ch8 | why-batteries-hold-so-little |
| 反应耦合：ATP、ΔG = −nFE 与埃林厄姆图 / Coupled reactions: ATP, ΔG = −nFE and the Ellingham diagram | ../chemistry/reactions/which-way-reactions-go/#ch8 | which-way-reactions-go |
| 电子对互斥与杂化轨道 / Electron-pair repulsion and hybrid orbitals | ../chemistry/matter/why-atoms-stick-together/#ch6 | why-atoms-stick-together |
| 电池前沿（2026）：固态、硅负极、钠离子、快充 / The battery frontier (2026): solid-state, silicon, sodium-ion, fast charging | ../chemistry/reactions/why-batteries-hold-so-little/#ch9 | why-batteries-hold-so-little |
| 合成氨：平衡与速率的折中 / Ammonia synthesis: the compromise between equilibrium and rate | ../chemistry/reactions/which-way-reactions-go/#ch9 | which-way-reactions-go |
| 分子间作用力：色散力、偶极力、氢键 / Intermolecular forces: dispersion, dipole and hydrogen bonds | ../chemistry/matter/why-atoms-stick-together/#ch7 | why-atoms-stick-together |
| Lennard-Jones 势与分子动力学 / The Lennard-Jones potential and molecular dynamics | ../chemistry/matter/why-atoms-stick-together/#ch7 | why-atoms-stick-together |
| 相分离：正规溶液与公切线 / Phase separation: regular solution and the common tangent | ../chemistry/reactions/which-way-reactions-go/#ch10 | which-way-reactions-go |
| 结构决定性质：金刚石、石墨、金属、陶瓷 / Structure decides properties: diamond, graphite, metals, ceramics | ../chemistry/matter/why-atoms-stick-together/#ch8 | why-atoms-stick-together |
| 离热力学下限多远：绿氨、电解水、空气捕碳 / Distance from the thermodynamic minimum: green ammonia, electrolysis, direct air capture | ../chemistry/reactions/which-way-reactions-go/#ch11 | which-way-reactions-go |
| 高分子链与熵弹性 / Polymer chains and entropic elasticity | ../chemistry/matter/why-atoms-stick-together/#ch8 | why-atoms-stick-together |
| 蛋白质折叠、Levinthal 佯谬与 HP 模型 / Protein folding, Levinthal's paradox and the HP model | ../chemistry/matter/why-atoms-stick-together/#ch9 | why-atoms-stick-together |
| 电子结构计算的前沿：DFT、机器学习势、AlphaFold、材料生成 / The frontier of electronic-structure calculation: DFT, ML potentials, AlphaFold, generative materials | ../chemistry/matter/why-atoms-stick-together/#ch10 | why-atoms-stick-together |
| 看一样材料先问四件事 / Four questions to ask of any material | ../chemistry/matter/why-atoms-stick-together/#ch11 | why-atoms-stick-together |

### 07 生命与生态 / Life & ecology

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 血液循环 / Blood circulation | ../biology/body/blood-circulation/#step1 | blood-circulation#step1 |
| 细胞 · 生命的最小单位间 / The Cell · Life's Smallest Workshop | ../biology/cells/cell-structure/#step1 | cell-structure#step1 |
| 食物网 / Food webs | ../biology/ecology/food-web/#step1 | food-web#step1 |
| 光合作用 / Photosynthesis | ../biology/cells/photosynthesis/#step1 | photosynthesis#step1 |
| 动作电位 · 全或无的神经脉冲 / The action potential · an all-or-none nerve pulse | ../biology/body/action-potential/#step1 | action-potential#step1, neuroscience-basics#step1 |
| 锚定与调整：第一个数字会拖住估计 / Anchoring and adjustment: the first number drags the estimate | ../psychology/decision/why-we-choose-badly/#ch1 | why-we-choose-badly |
| 阿希从众实验：一致比人数更要紧 / Asch's conformity experiment: unanimity matters more than numbers | ../psychology/social/why-we-go-along/#ch1 | why-we-go-along |
| 依恋行为系统：孩子为什么黏人 / The attachment behavioural system: why children cling | ../childhood/mind/how-attachment-works/#ch1 | how-attachment-works |
| 细菌和病毒的区别 / Bacteria vs viruses: what is the difference? | ../biology/cells/how-bacteria-beat-antibiotics/#ch1 | how-bacteria-beat-antibiotics |
| 出生顺序对性格的影响 / The effect of birth order on personality | ../childhood/mind/does-birth-order-shape-personality/#ch5 | does-birth-order-shape-personality |
| 体重的动态能量平衡：靠近新平衡，而不是直线下降 / Dynamic energy balance: weight approaches a new level instead of falling in a line | ../health/body/why-weight-is-hard-to-lose/#ch2 | why-weight-is-hard-to-lose |
| 大脑各个区域的功能：四个叶、小脑和脑干 / Parts of the brain and their functions: lobes, cerebellum, brainstem | ../psychology/cognition/how-the-brain-divides-its-work/#ch1 | how-the-brain-divides-its-work |
| 细胞周期的几个时期 / The phases of the cell cycle | ../biology/cells/how-cells-divide/#ch2 | how-cells-divide |
| 同样的 DNA，不同的细胞 / Same DNA, different cells | ../biology/cells/how-genes-become-traits/#ch2 | how-genes-become-traits |
| 细胞呼吸的全过程 / The stages of cellular respiration | ../biology/cells/how-cells-make-energy/#ch1 | how-cells-make-energy |
| 童年失忆（婴儿期遗忘） / Childhood amnesia (infantile amnesia) | ../childhood/mind/why-we-cannot-remember-being-babies/#ch3 | why-we-cannot-remember-being-babies |
| 确认偏误：只试会说“对”的 / Confirmation bias: testing only what will say yes | ../psychology/cognition/why-we-believe-wrong-things/#ch1 | why-we-believe-wrong-things |
| 没看明白的，孩子更爱试 / Children play more with what they have not figured out | ../childhood/learning/why-play-is-learning/#ch2 | why-play-is-learning |
| 牙釉质的临界 pH / Critical pH of enamel | ../health/body/why-teeth-decay/#ch1 | why-teeth-decay |
| 棉花糖实验：延迟满足怎么测 / The marshmallow test: how delay of gratification is measured | ../childhood/mind/can-children-wait/#ch1 | can-children-wait |
| 消化的全过程 / The stages of digestion | ../health/body/how-digestion-works/#ch1 | how-digestion-works |
| 离婚预测换一批人就不灵：同一批人出题又阅卷 / Divorce prediction on new couples: why the 90% falls | ../psychology/social/what-couples-arguments-predict/#ch3 | what-couples-arguments-predict |
| 药物靶点与受体占位曲线 / Drug targets and receptor occupancy | ../health/medicine/how-drugs-work/#ch2 | how-drugs-work |
| 三条供能路与临界速度 / The three energy systems and critical speed | ../health/body/what-exercise-changes/#ch1 | what-exercise-changes |
| 基本再生数 R₀ · 传播曲线 / The basic reproduction number R₀ · epidemic curves | ../biology/body/public-health/#step0 | public-health#step0 |
| 错误信念测验：她会去哪里找 / The false-belief task: where will she look? | ../childhood/mind/how-children-read-minds/#ch1 | how-children-read-minds |
| 遗忘曲线 / The forgetting curve | ../psychology/cognition/why-we-forget/#ch1 | why-we-forget |
| 冈珀茨—梅克姆定律：死亡率每八年翻倍 / The Gompertz–Makeham law: mortality doubles every eight years | ../health/body/why-we-age/#ch1 | why-we-age |
| 习惯与目标导向行为：结果贬值之后还做不做 / Habits and goal-directed action: do you still act once the outcome is devalued? | ../psychology/behaviour/how-habits-form/#ch1 | how-habits-form |
| 一根头发就是一条时间线 / A hair as a timeline | ../health/body/why-hair-turns-grey/#ch1 | why-hair-turns-grey |
| HPA 轴：皮质醇怎样关掉自己 / The HPA axis: how cortisol switches itself off | ../psychology/emotion/what-stress-does/#ch2 | what-stress-does |
| 先天免疫和适应性免疫 / Innate and adaptive immunity | ../health/body/how-the-immune-system-decides/#ch1 | how-the-immune-system-decides |
| 结构化面试：同样的问题，写好的标准 / The structured interview: same questions, written scale | ../psychology/individual/do-job-interviews-predict-performance/#ch3 | do-job-interviews-predict-performance |
| 内在动机与外在动机 / Intrinsic and extrinsic motivation | ../psychology/motivation/what-keeps-us-going/#ch1 | what-keeps-us-going |
| 智商分数：换算成钟形的名次 / IQ scores: a rank put on a bell curve | ../psychology/individual/what-tests-measure/#ch1 | what-tests-measure |
| 生活评价与体验幸福感：快乐的两种量法 / Life evaluation and experienced well-being: two ways to measure happiness | ../psychology/emotion/what-makes-people-happy/#ch1 | what-makes-people-happy |
| 学走路的练习量 / How much babies practise walking | ../childhood/learning/how-babies-learn-to-walk/#ch1 | how-babies-learn-to-walk |
| 逻辑斯蒂增长 · S 形曲线 / Logistic growth · the S-shaped curve | ../biology/ecology/logistic-growth/#step2 | logistic-growth#step2, population-ecology#step1 |
| 强化、惩罚与匹配律：行为跟着后果走 / Reinforcement, punishment and the matching law: behaviour follows its consequences | ../childhood/parenting/discipline-that-works/#ch2 | discipline-that-works |
| 膜运输 · 扩散、渗透与泵 / Membrane transport · diffusion, osmosis and pumps | ../biology/cells/membrane-transport/#step6 | membrane-transport#step6 |
| 肾单位与肾小球滤过 / The nephron and glomerular filtration | ../health/body/how-kidneys-clean-blood/#ch2 | how-kidneys-clean-blood |
| 客体永久性 / Object permanence | ../childhood/mind/why-babies-love-peekaboo/#ch2 | why-babies-love-peekaboo |
| 癌基因与抑癌基因：油门和刹车 / Oncogenes and tumour suppressors: accelerators and brakes | ../health/body/how-cancer-starts/#ch2 | how-cancer-starts |
| 音素意识：把话拆成一个个音 / Phonemic awareness: taking speech apart into sounds | ../childhood/learning/how-children-learn-to-read/#ch1 | how-children-learn-to-read |
| 捕食者与猎物 · 延迟带来的起伏 / Predators & prey · oscillations from delay | ../biology/ecology/population-ecology/#step2 | population-ecology#step2 |
| 优先注视法 / Preferential looking | ../childhood/mind/what-newborns-can-see/#ch1 | what-newborns-can-see |
| 初次免疫应答：和病毒赛跑 / Primary immune response: the race against the virus | ../biology/body/how-vaccines-work/#ch1 | how-vaccines-work |
| 夸聪明的实验，重做以后 / The clever-praise experiment, repeated | ../childhood/parenting/does-praise-help-children/#ch2 | does-praise-help-children |
| 静息电位 · 离子梯度的账本 / The resting potential · an ion-gradient ledger | ../biology/body/neuroscience-basics/#step0 | neuroscience-basics#step0 |
| 从涂鸦到形状：画画的阶段和年龄 / From scribbles to shapes: the stages of drawing by age | ../childhood/learning/why-children-draw-that-way/#ch1 | why-children-draw-that-way |
| 身高的长期增长 / The secular trend in height | ../health/evidence/why-people-are-taller-than-before/#ch1 | why-people-are-taller-than-before |
| 西格诺尔–利普斯效应 / The Signor–Lipps effect | ../biology/ecology/what-killed-the-dinosaurs/#ch2 | what-killed-the-dinosaurs |
| 睡眠阶段与睡眠周期 / Sleep stages and the sleep cycle | ../health/body/what-sleep-does/#ch1 | what-sleep-does |
| 遗传变异从哪里来 / Where genetic variation comes from | ../biology/ecology/how-evolution-works/#ch2 | how-evolution-works |
| 统计学习与切词：在没有空格的语音里找出词 / Statistical learning and word segmentation: finding words in speech without spaces | ../childhood/learning/how-children-learn-to-talk/#ch1 | how-children-learn-to-talk |
| 进出平衡与设定点 / Inflow, outflow and the set point | ../biology/body/body-in-balance/#ch1 | body-in-balance |
| 研究设计与健康用户效应：观察研究为什么会看错 / Study designs and the healthy-user effect: why observational studies mislead | ../health/evidence/how-to-read-a-medical-study/#ch1 | how-to-read-a-medical-study |
| 感数：不用数就看出有几个 / Subitizing: seeing how many without counting | ../childhood/learning/how-children-learn-to-count/#ch2 | how-children-learn-to-count |
| 突触修剪 / Synaptic pruning | ../childhood/mind/how-a-young-brain-grows/#ch2 | how-a-young-brain-grows |
| 收缩压与舒张压 / Systolic and diastolic pressure | ../health/body/what-blood-pressure-means/#ch1 | what-blood-pressure-means |
| 发脾气的两个成分：愤怒先到顶，难过拖到最后 / The two parts of a tantrum: anger peaks first, distress lasts | ../childhood/mind/why-children-melt-down/#ch1 | why-children-melt-down |
| 任务切换代价：换一条规则慢多少 / Task-switch cost: how much a change of rule slows you | ../psychology/cognition/what-switching-tasks-costs/#ch2 | what-switching-tasks-costs |
| 工作记忆与注意 / Working memory & attention | ../psychology/cognition/memory-attention/#step0 | memory-attention#step0 |
| A 非 B 错误 / The A-not-B error | ../childhood/mind/why-babies-love-peekaboo/#ch3 | why-babies-love-peekaboo |
| 激动剂、部分激动剂与效价效能 / Agonists, partial agonists, potency, and efficacy | ../health/medicine/how-drugs-work/#ch3 | how-drugs-work |
| 近似数感：看比例，不看差几个 / The approximate number system: ratios, not differences | ../childhood/learning/how-children-learn-to-count/#ch3 | how-children-learn-to-count |
| 倒 U 曲线：压力和表现，以及证据有多弱 / The inverted U: stress and performance, and how weak the evidence is | ../psychology/emotion/what-stress-does/#ch3 | what-stress-does |
| 动脉弹性与弹性贮器 / Arterial stiffness and the windkessel | ../health/body/what-blood-pressure-means/#ch2 | what-blood-pressure-means |
| 出生顺序和智力测验 / Birth order and intelligence tests | ../childhood/mind/does-birth-order-shape-personality/#ch6 | does-birth-order-shape-personality |
| 强制循环：大人和孩子互相训练 / The coercion cycle: parent and child train each other | ../childhood/parenting/discipline-that-works/#ch3 | discipline-that-works |
| 半衰期与给药平台 / Half-life and the dosing plateau | ../biology/body/body-in-balance/#ch2 | body-in-balance |
| 双任务干扰：两件事抢同一个环节 / Dual-task interference: two tasks, one bottleneck | ../psychology/cognition/what-switching-tasks-costs/#ch3 | what-switching-tasks-costs |
| 最早的记忆是几岁，怎么量 / The age of the earliest memory, and how it is dated | ../childhood/mind/why-we-cannot-remember-being-babies/#ch1 | why-we-cannot-remember-being-babies |
| 时间的机会成本与出力快慢 / Response vigour and the opportunity cost of time | ../psychology/motivation/what-keeps-us-going/#ch2 | what-keeps-us-going |
| 摔跤和练习 / Falling while learning to walk | ../childhood/learning/how-babies-learn-to-walk/#ch2 | how-babies-learn-to-walk |
| 毛发周期与上色 / The hair cycle and pigment | ../health/body/why-hair-turns-grey/#ch3 | why-hair-turns-grey |
| 胃多久排空 / Gastric emptying | ../health/body/how-digestion-works/#ch5 | how-digestion-works |
| 基因开关：阻遏、激活与记忆 / Gene switches: repressors, activators and memory | ../biology/cells/how-genes-become-traits/#ch3 | how-genes-become-traits |
| 糖酵解与三羧酸循环 / Glycolysis and the Krebs cycle | ../biology/cells/how-cells-make-energy/#ch3 | how-cells-make-energy |
| 四骑士与五比一：平均差别，不是规则 / The four horsemen and the 5 to 1 ratio: averages, not rules | ../psychology/social/what-couples-arguments-predict/#ch2 | what-couples-arguments-predict |
| 新生儿的视力有多清楚 / How sharp a newborn's vision is | ../childhood/mind/what-newborns-can-see/#ch2 | what-newborns-can-see |
| 成长型思维：它说了什么，没说什么 / Growth mindset: what it says and doesn't | ../childhood/parenting/does-praise-help-children/#ch3 | does-praise-help-children |
| 选择阴影：自然选择为什么不管老年 / The selection shadow: why natural selection fades with age | ../health/body/why-we-age/#ch2 | why-we-age |
| 平均身高是生活水平的一把尺子 / Average height as a gauge of living standards | ../health/evidence/why-people-are-taller-than-before/#ch3 | why-people-are-taller-than-before |
| 收入与幸福感：对数曲线和封顶之争 / Income and well-being: the log curve and the plateau dispute | ../psychology/emotion/what-makes-people-happy/#ch2 | what-makes-people-happy |
| 信息性影响与规范性影响：两种从众 / Informational and normative influence: two kinds of conformity | ../psychology/social/why-we-go-along/#ch2 | why-we-go-along |
| 教学的双刃剑：示范一样，其余的少试 / The double-edged sword of teaching: shown one use, children try fewer others | ../childhood/learning/why-play-is-learning/#ch3 | why-play-is-learning |
| 铱层与小行星撞击说 / The iridium layer and the impact hypothesis | ../biology/ecology/what-killed-the-dinosaurs/#ch3 | what-killed-the-dinosaurs |
| 脑损伤与双重分离：为什么要两个病人 / Brain lesions and double dissociation: why it takes two patients | ../psychology/cognition/how-the-brain-divides-its-work/#ch3 | how-the-brain-divides-its-work |
| 自然拼读：字母怎样连上声音 / Phonics: joining letters to sounds | ../childhood/learning/how-children-learn-to-read/#ch3 | how-children-learn-to-read |
| 卢里亚—德尔布吕克起伏实验 / The Luria–Delbrück fluctuation test | ../biology/cells/how-bacteria-beat-antibiotics/#ch3 | how-bacteria-beat-antibiotics |
| 棉花糖实验的重做：预测力缩小了多少 / The marshmallow test replicated: how much prediction is left | ../childhood/mind/can-children-wait/#ch3 | can-children-wait |
| 代谢适应：减重后消耗下降得比组织更多 / Metabolic adaptation: expenditure falls more than the lost tissue explains | ../health/body/why-weight-is-hard-to-lose/#ch3 | why-weight-is-hard-to-lose |
| 很多条指数的平均是幂函数 / Averaging exponentials gives a power law | ../psychology/cognition/why-we-forget/#ch2 | why-we-forget |
| 动机性推理：合心意的证据评得更高 / Motivated reasoning: welcome evidence gets better marks | ../psychology/cognition/why-we-believe-wrong-things/#ch3 | why-we-believe-wrong-things |
| 多阶段致癌与年龄曲线 / Multistage carcinogenesis and the age curve | ../health/body/how-cancer-starts/#ch3 | how-cancer-starts |
| 需治人数：要治多少人才帮到一个 / Number needed to treat: how many must be treated for one to benefit | ../health/evidence/how-to-read-a-medical-study/#ch3 | how-to-read-a-medical-study |
| 知觉窄化：耳朵被调成母语的形状 / Perceptual narrowing: ears tuned to the home language | ../childhood/learning/how-children-learn-to-talk/#ch2 | how-children-learn-to-talk |
| 吃糖后的酸曲线（Stephan 曲线） / The acid dip after sugar (Stephan curve) | ../health/body/why-teeth-decay/#ch2 | why-teeth-decay |
| 现时偏好与双曲贴现：不一致的耐心 / Present bias and hyperbolic discounting: inconsistent patience | ../psychology/decision/why-we-choose-badly/#ch2 | why-we-choose-badly |
| 大脑各区的发育时间表 / Regional timetables of brain growth | ../childhood/mind/how-a-young-brain-grows/#ch3 | how-a-young-brain-grows |
| 深度睡眠与快速眼动睡眠 / Deep sleep and REM sleep | ../health/body/what-sleep-does/#ch3 | what-sleep-does |
| 二次免疫应答与记忆细胞 / Secondary response and memory cells | ../biology/body/how-vaccines-work/#ch2 | how-vaccines-work |
| 安全基地：安慰和独立的循环 / The secure base: a loop of comfort and exploring | ../childhood/mind/how-attachment-works/#ch2 | how-attachment-works |
| 选择系数与固定概率 / The selection coefficient and the chance of fixation | ../biology/ecology/how-evolution-works/#ch3 | how-evolution-works |
| 纺锤体的搜索与捕捉 / Spindle search and capture | ../biology/cells/how-cells-divide/#ch4 | how-cells-divide |
| 纹状体与多巴胺：预测误差怎样把动作刻进去 / Striatum and dopamine: how prediction errors stamp in an action | ../psychology/behaviour/how-habits-form/#ch2 | how-habits-form |
| 蝌蚪人：一个头直接长出腿 / The tadpole figure: a head with legs | ../childhood/learning/why-children-draw-that-way/#ch2 | why-children-draw-that-way |
| 发脾气多长、多频繁算常见 / How long and how often tantrums usually are | ../childhood/mind/why-children-melt-down/#ch2 | why-children-melt-down |
| 信度、效度和单个分数的误差 / Reliability, validity and the error on one score | ../psychology/individual/what-tests-measure/#ch2 | what-tests-measure |
| 心理理论的台阶：各地顺序不全一样 / The steps of theory of mind, and where the order differs | ../childhood/mind/how-children-read-minds/#ch3 | how-children-read-minds |
| 肾小管的重吸收与分泌 / Tubular reabsorption and secretion | ../health/body/how-kidneys-clean-blood/#ch3 | how-kidneys-clean-blood |
| 2022 年的下调：面试效度从 0.51 到 0.42 / The 2022 revision: interview validity from 0.51 to 0.42 | ../psychology/individual/do-job-interviews-predict-performance/#ch5 | do-job-interviews-predict-performance |
| V(D)J 重组：一百多段基因拼出上亿种受体 / V(D)J recombination: billions of receptors from a few parts | ../health/body/how-the-immune-system-decides/#ch3 | how-the-immune-system-decides |
| 最大摄氧量：一条供氧链的乘积 / VO2max: the product of an oxygen chain | ../health/body/what-exercise-changes/#ch2 | what-exercise-changes |
| 年龄冒充排行 / Age posing as birth order | ../childhood/mind/does-birth-order-shape-personality/#ch3 | does-birth-order-shape-personality |
| 酒精的零级消除 / Zero-order elimination of alcohol | ../biology/body/body-in-balance/#ch3 | body-in-balance |
| 稳态应变负荷：长期压力的磨损 / Allostatic load: the wear of chronic stress | ../psychology/emotion/what-stress-does/#ch4 | what-stress-does |
| 拮抗多效性：年轻时的好处，年老时的代价 / Antagonistic pleiotropy: early gain, late cost | ../health/body/why-we-age/#ch3 | why-we-age |
| 食欲反馈：瘦素、饥饿素和守住下限的身体 / Appetite feedback: leptin, ghrelin and a body that defends its lower limit | ../health/body/why-weight-is-hard-to-lose/#ch4 | why-weight-is-hard-to-lose |
| 血压的调节与高血压的成因 / How blood pressure is controlled and why it runs high | ../health/body/what-blood-pressure-means/#ch3 | what-blood-pressure-means |
| 希克苏鲁伯陨石坑 / The Chicxulub crater | ../biology/ecology/what-killed-the-dinosaurs/#ch4 | what-killed-the-dinosaurs |
| 正常组织里的克隆与肿瘤的家谱 / Clones in normal tissue and a tumour's family tree | ../health/body/how-cancer-starts/#ch4 | how-cancer-starts |
| 克隆选择：病毒挑出认得它的细胞 / Clonal selection: the virus picks the cells that fit | ../health/body/how-the-immune-system-decides/#ch5 | how-the-immune-system-decides |
| 皮层地图与可塑性：地盘移动不等于重新布线 / Cortical maps and plasticity: a moved border is not new wiring | ../psychology/cognition/how-the-brain-divides-its-work/#ch5 | how-the-brain-divides-its-work |
| 逆流倍增 / The countercurrent multiplier | ../health/body/how-kidneys-clean-blood/#ch5 | how-kidneys-clean-blood |
| 争吵和满意度，谁影响谁 / Do arguments cause unhappiness, or the reverse? | ../psychology/social/what-couples-arguments-predict/#ch6 | what-couples-arguments-predict |
| 关键期与敏感期 / Critical and sensitive periods | ../childhood/mind/how-a-young-brain-grows/#ch4 | how-a-young-brain-grows |
| 默认选项与选择架构：不选也是一种选 / Defaults and choice architecture: not choosing is a choice | ../psychology/decision/why-we-choose-badly/#ch3 | why-we-choose-badly |
| 胃酸与沿途的酸度 / Stomach acid and acidity along the gut | ../health/body/how-digestion-works/#ch3 | how-digestion-works |
| 伊斯特林悖论与相对收入：和别人比 / The Easterlin paradox and relative income: comparing with others | ../psychology/emotion/what-makes-people-happy/#ch4 | what-makes-people-happy |
| 电子传递链与质子梯度 / The electron transport chain and the proton gradient | ../biology/cells/how-cells-make-energy/#ch5 | how-cells-make-energy |
| 情绪调节的发展：从靠大人到靠自己 / How emotion regulation develops: from the adult to the child | ../childhood/mind/why-children-melt-down/#ch3 | why-children-melt-down |
| 上位效应与“一个基因一个性状”的错例 / Epistasis, and traits wrongly blamed on one gene | ../biology/cells/how-genes-become-traits/#ch4 | how-genes-become-traits |
| 口服吸收、首过效应与生物利用度 / Oral absorption, first-pass effect, and bioavailability | ../health/medicine/how-drugs-work/#ch5 | how-drugs-work |
| 体能—疲劳模型：训练效果为什么滞后 / The fitness–fatigue model: why training pays off late | ../health/body/what-exercise-changes/#ch3 | what-exercise-changes |
| g 因素：一起高低的事实与争论 / The g factor: a fact and a debate | ../psychology/individual/what-tests-measure/#ch4 | what-tests-measure |
| 遗传漂变：没有选择的进化 / Genetic drift: evolution without selection | ../biology/ecology/how-evolution-works/#ch4 | how-evolution-works |
| “给我几个”任务和部分掌握者 / The give-a-number task and subset-knowers | ../childhood/learning/how-children-learn-to-count/#ch4 | how-children-learn-to-count |
| 养成习惯要多久：渐近曲线与 21 天的来历 / How long a habit takes: the asymptotic curve and where "21 days" came from | ../psychology/behaviour/how-habits-form/#ch3 | how-habits-form |
| 真相错觉效应：听多了就觉得是真的 / The illusory truth effect: repetition feels like truth | ../psychology/cognition/why-we-believe-wrong-things/#ch5 | why-we-believe-wrong-things |
| 婴儿懂不懂错误信念：看眼睛的实验之争 / Do babies grasp false beliefs? The dispute over looking tests | ../childhood/mind/how-children-read-minds/#ch4 | how-children-read-minds |
| 婴儿的对比敏感度 / Infant contrast sensitivity | ../childhood/mind/what-newborns-can-see/#ch3 | what-newborns-can-see |
| 婴儿有记忆吗：海马体与存入 / Do babies have memories? Encoding in the infant hippocampus | ../childhood/mind/why-we-cannot-remember-being-babies/#ch2 | why-we-cannot-remember-being-babies |
| 防感染与防重症 / Protection against infection vs severe disease | ../biology/body/how-vaccines-work/#ch3 | how-vaccines-work |
| 智力写实与视觉写实：画知道的，还是看到的 / Intellectual and visual realism: drawing what you know or what you see | ../childhood/learning/why-children-draw-that-way/#ch3 | why-children-draw-that-way |
| 打断与次序错误：做到第几步了 / Interruptions and sequence errors: losing your place | ../psychology/cognition/what-switching-tasks-costs/#ch4 | what-switching-tasks-costs |
| 判断路面要按姿势重新学 / Judging a surface is relearned with each posture | ../childhood/learning/how-babies-learn-to-walk/#ch4 | how-babies-learn-to-walk |
| 黑素干细胞：染坊的存货 / Melanocyte stem cells: the store | ../health/body/why-hair-turns-grey/#ch3 | why-hair-turns-grey |
| 米尔格拉姆服从实验，和后来的重读 / Milgram's obedience studies and their rereading | ../psychology/social/why-we-go-along/#ch3 | why-we-go-along |
| 拼写越规则，阅读起步越快 / Regular spelling and a faster start in reading | ../childhood/learning/how-children-learn-to-read/#ch4 | how-children-learn-to-read |
| 部分强化、消退与消退爆发：偶尔让步最难改 / Partial reinforcement, extinction and the extinction burst | ../childhood/parenting/discipline-that-works/#ch4 | discipline-that-works |
| 全距限制：只看得见录取的人 / Range restriction: only the hired are seen | ../psychology/individual/do-job-interviews-predict-performance/#ch6 | do-job-interviews-predict-performance |
| 等还是不等：对时长的估计和对大人的信任 / To wait or not: expected delay and trust in the adult | ../childhood/mind/can-children-wait/#ch5 | can-children-wait |
| 细菌的四类耐药机制 / Four ways bacteria resist antibiotics | ../biology/cells/how-bacteria-beat-antibiotics/#ch4 | how-bacteria-beat-antibiotics |
| 睡眠与记忆巩固 / Sleep and memory consolidation | ../health/body/what-sleep-does/#ch5 | what-sleep-does |
| 0.1 个标准差：一所学校看不见的效果 / A tenth of a standard deviation: an effect no single school can see | ../childhood/parenting/does-praise-help-children/#ch5 | does-praise-help-children |
| 间隔效应 / The spacing effect | ../psychology/cognition/why-we-forget/#ch3 | why-we-forget |
| 纺锤体检查点 / The spindle checkpoint | ../biology/cells/how-cells-divide/#ch5 | how-cells-divide |
| 用大腿骨推算身高 / Estimating height from a thigh bone | ../health/evidence/why-people-are-taller-than-before/#ch7 | why-people-are-taller-than-before |
| 陌生情境和四种依恋类型 / The Strange Situation and the four patterns | ../childhood/mind/how-attachment-works/#ch3 | how-attachment-works |
| 吃糖：次数还是总量 / Sugar and decay: how often or how much | ../health/body/why-teeth-decay/#ch3 | why-teeth-decay |
| 替代终点：指标好了，人未必好 / Surrogate endpoints: a better number is not a healthier person | ../health/evidence/how-to-read-a-medical-study/#ch4 | how-to-read-a-medical-study |
| 时间动机理论与拖延 / Temporal motivation theory and procrastination | ../psychology/motivation/what-keeps-us-going/#ch3 | what-keeps-us-going |
| 少见的规则，小孩更容易接受 / Young children accept unusual rules more readily | ../childhood/learning/why-play-is-learning/#ch4 | why-play-is-learning |
| 违背预期法 / Violation of expectation | ../childhood/mind/why-babies-love-peekaboo/#ch5 | why-babies-love-peekaboo |
| 词汇爆发：不需要开关的加速 / The vocabulary spurt: acceleration without a switch | ../childhood/learning/how-children-learn-to-talk/#ch3 | how-children-learn-to-talk |
| 亲和力成熟：抗体越打越准 / Affinity maturation: how antibodies improve | ../health/body/how-the-immune-system-decides/#ch6 | how-the-immune-system-decides |
| 动脉斑块与破裂 / Atherosclerosis and plaque rupture | ../health/body/what-blood-pressure-means/#ch5 | what-blood-pressure-means |
| 会转的 ATP 合酶 / ATP synthase, a rotary motor | ../biology/cells/how-cells-make-energy/#ch6 | how-cells-make-energy |
| 身体变了，动作要重新估量 / Moving in a growing body | ../childhood/learning/how-babies-learn-to-walk/#ch5 | how-babies-learn-to-walk |
| 旁观者效应与责任分散 / The bystander effect and diffusion of responsibility | ../psychology/social/why-we-go-along/#ch5 | why-we-go-along |
| 基数原则：最后一个数就是总数 / The cardinal principle: the last number is the total | ../childhood/learning/how-children-learn-to-count/#ch5 | how-children-learn-to-count |
| 连续少睡的代价 / The cost of chronic short sleep | ../health/body/what-sleep-does/#ch7 | what-sleep-does |
| 共同调节：静止脸、失配与修复 / Co-regulation: the still face, mismatch and repair | ../childhood/mind/why-children-melt-down/#ch4 | why-children-melt-down |
| 可控性与习得性无助：后来被改写的结论 / Controllability and learned helplessness: a conclusion rewritten | ../psychology/emotion/what-stress-does/#ch6 | what-stress-does |
| 肝酶相互作用、西柚汁与前药 / Liver enzyme interactions, grapefruit juice, and prodrugs | ../health/medicine/how-drugs-work/#ch6 | how-drugs-work |
| 一个追、一个躲：要求—退缩模式 / One chases, one retreats: the demand–withdraw pattern | ../psychology/social/what-couples-arguments-predict/#ch7 | what-couples-arguments-predict |
| 脱矿与再矿化的平衡 / Demineralisation and remineralisation | ../health/body/why-teeth-decay/#ch4 | why-teeth-decay |
| 低脂对低碳：饮食随机试验比出了什么 / Low-fat versus low-carb: what the diet trials found | ../health/body/why-weight-is-hard-to-lose/#ch6 | why-weight-is-hard-to-lose |
| 双重表征：既是一样东西，又代表另一样 / Dual representation: being one thing and standing for another | ../childhood/learning/why-children-draw-that-way/#ch4 | why-children-draw-that-way |
| 效应量：两条分布重叠多少 / Effect size: how much two distributions overlap | ../childhood/parenting/discipline-that-works/#ch5 | discipline-that-works |
| 执行功能：抑制、工作记忆、灵活转换 / Executive function: inhibition, working memory, flexibility | ../childhood/mind/can-children-wait/#ch6 | can-children-wait |
| 弗林效应和它的反转 / The Flynn effect and its reversal | ../psychology/individual/what-tests-measure/#ch5 | what-tests-measure |
| 孩子忘得更快：空白不需要开关 / Faster forgetting in childhood: a blank without a switch | ../childhood/mind/why-we-cannot-remember-being-babies/#ch4 | why-we-cannot-remember-being-babies |
| 血糖的负反馈 / Blood glucose as negative feedback | ../biology/body/body-in-balance/#ch4 | body-in-balance |
| 目标梯度与中段低谷 / The goal gradient and the slump in the middle | ../psychology/motivation/what-keeps-us-going/#ch4 | what-keeps-us-going |
| 享乐适应：中奖、受伤和适应不了的事 / Hedonic adaptation: lottery wins, injuries and what we never get used to | ../psychology/emotion/what-makes-people-happy/#ch5 | what-makes-people-happy |
| 左脑右脑：功能会偏向一侧，人不会 / Left brain vs right brain: functions lean, people do not | ../psychology/cognition/how-the-brain-divides-its-work/#ch6 | how-the-brain-divides-its-work |
| 后见之明偏差：我早就知道 / Hindsight bias: I knew it all along | ../psychology/cognition/why-we-believe-wrong-things/#ch6 | why-we-believe-wrong-things |
| 质粒与基因的水平转移 / Plasmids and horizontal gene transfer | ../biology/cells/how-bacteria-beat-antibiotics/#ch5 | how-bacteria-beat-antibiotics |
| 撞击冬天 / Impact winter | ../biology/ecology/what-killed-the-dinosaurs/#ch6 | what-killed-the-dinosaurs |
| 婴儿的颜色视觉 / Infant colour vision | ../childhood/mind/what-newborns-can-see/#ch4 | what-newborns-can-see |
| “23 分钟才能重新专心”与注意力残留 / The “23 minutes to refocus” claim and attention residue | ../psychology/cognition/what-switching-tasks-costs/#ch5 | what-switching-tasks-costs |
| 小肠的面积与吸收 / Surface area of the small intestine | ../health/body/how-digestion-works/#ch8 | how-digestion-works |
| 领先时间与过度诊断：筛查的错觉 / Lead time and overdiagnosis: the illusions of screening | ../health/evidence/how-to-read-a-medical-study/#ch5 | how-to-read-a-medical-study |
| 心理账户：钱在心里分了账 / Mental accounting: money in separate mental jars | ../psychology/decision/why-we-choose-badly/#ch4 | why-we-choose-badly |
| 有丝分裂的各个时期 / The stages of mitosis | ../biology/cells/how-cells-divide/#ch6 | how-cells-divide |
| 一只眼睛的剥夺实验 / One-eye deprivation | ../childhood/mind/how-a-young-brain-grows/#ch5 | how-a-young-brain-grows |
| 最优复习间隔 / The optimal gap between study sessions | ../psychology/cognition/why-we-forget/#ch4 | why-we-forget |
| 躲猫猫里的预期 / Expectation in peekaboo | ../childhood/mind/why-babies-love-peekaboo/#ch1 | why-babies-love-peekaboo |
| 多基因遗传与钟形曲线 / Polygenic traits and the bell curve | ../biology/cells/how-genes-become-traits/#ch5 | how-genes-become-traits |
| 小组面试和分开面试：一致不等于准 / Panel or separate interviews: agreement is not accuracy | ../psychology/individual/do-job-interviews-predict-performance/#ch7 | do-job-interviews-predict-performance |
| 理论怎样被证据换掉：先简单，后复杂 / How evidence replaces a theory: simple first, richer later | ../childhood/mind/how-children-read-minds/#ch5 | how-children-read-minds |
| 强化程序与不确定的奖励：为什么可变比率最难停 / Schedules of reinforcement: why variable rewards are the hardest to quit | ../psychology/behaviour/how-habits-form/#ch4 | how-habits-form |
| 可靠性理论：冗余用完的机器 / Reliability theory: machines that run out of redundancy | ../health/body/why-we-age/#ch4 | why-we-age |
| 自我教学假说：读出来一次，就记住一点 / The self-teaching hypothesis: each word read teaches a little | ../childhood/learning/how-children-learn-to-read/#ch5 | how-children-learn-to-read |
| 父母的敏感和传递的缺口 / Parental sensitivity and the transmission gap | ../childhood/mind/how-attachment-works/#ch5 | how-attachment-works |
| 新物种是怎么产生的：生殖隔离 / How new species form: reproductive isolation | ../biology/ecology/how-evolution-works/#ch5 | how-evolution-works |
| 力量训练：先是神经，后是肌肉 / Strength training: nerves first, muscle later | ../health/body/what-exercise-changes/#ch5 | what-exercise-changes |
| 压力与白发：小鼠和人 / Stress and grey hair: mice and people | ../health/body/why-hair-turns-grey/#ch5 | why-hair-turns-grey |
| 征兵册里少了谁 / Who is missing from army height records | ../health/evidence/why-people-are-taller-than-before/#ch8 | why-people-are-taller-than-before |
| 肿瘤的翻番时间与潜伏期 / Tumour doubling time and how long it stays hidden | ../health/body/how-cancer-starts/#ch5 | how-cancer-starts |
| 疫苗效力：相对风险降低 / Vaccine efficacy as relative risk reduction | ../biology/body/how-vaccines-work/#ch4 | how-vaccines-work |
| 词汇量的分布与说话晚 / Vocabulary norms, variability and late talkers | ../childhood/learning/how-children-learn-to-talk/#ch4 | how-children-learn-to-talk |
| 抗利尿激素与水通道 / Antidiuretic hormone and water channels | ../health/body/how-kidneys-clean-blood/#ch6 | how-kidneys-clean-blood |
| 平均数里藏着谁：对谁有用 / Who is hiding in the average: for whom does it work? | ../childhood/parenting/does-praise-help-children/#ch6 | does-praise-help-children |
| 童年像一段多试的日子 / Childhood as a time for wide searching | ../childhood/learning/why-play-is-learning/#ch5 | why-play-is-learning |
| 家庭之内的比较 / Comparing within families | ../childhood/mind/does-birth-order-shape-personality/#ch4 | does-birth-order-shape-personality |
| 为什么会过敏：IgE 和肥大细胞 / What causes allergies: IgE and mast cells | ../health/body/how-the-immune-system-decides/#ch8 | how-the-immune-system-decides |
| 抗生素为什么对病毒没用 / Why antibiotics do not work on viruses | ../health/medicine/how-drugs-work/#ch7 | how-drugs-work |
| 一个葡萄糖换几个 ATP / How many ATP per glucose | ../biology/cells/how-cells-make-energy/#ch7 | how-cells-make-energy |
| 依恋能预测多少 / How much attachment predicts | ../childhood/mind/how-attachment-works/#ch6 | how-attachment-works |
| 大五人格：五个连续的刻度 / The Big Five: five continuous scales | ../psychology/individual/what-tests-measure/#ch8 | what-tests-measure |
| 运气、遗传、环境：份额怎么算 / Chance, inheritance and environment: how the shares are counted | ../health/body/how-cancer-starts/#ch6 | how-cancer-starts |
| 评估：挑战还是威胁 / Appraisal: challenge or threat | ../psychology/emotion/what-stress-does/#ch7 | what-stress-does |
| 生命树：人是猴子变的吗 / The tree of life: did humans evolve from monkeys? | ../biology/ecology/how-evolution-works/#ch6 | how-evolution-works |
| 抗生素疗程该多长：证据 / How long should an antibiotic course be? The evidence | ../biology/cells/how-bacteria-beat-antibiotics/#ch7 | how-bacteria-beat-antibiotics |
| 周期蛋白与 CDK：分裂的开关 / Cyclins and CDKs: the switch for division | ../biology/cells/how-cells-divide/#ch8 | how-cells-divide |
| 达克效应：那张图有多少是统计 / The Dunning–Kruger effect: how much of the chart is statistics | ../psychology/cognition/why-we-believe-wrong-things/#ch7 | why-we-believe-wrong-things |
| 早期干预效果的消退 / Fadeout of early programmes | ../childhood/mind/how-a-young-brain-grows/#ch7 | how-a-young-brain-grows |
| 运动量和寿命的剂量曲线 / The dose curve of exercise and lifespan | ../health/body/what-exercise-changes/#ch8 | what-exercise-changes |
| 发烧是设定点上调 / Fever as a raised set point | ../biology/body/body-in-balance/#ch5 | body-in-balance |
| 五次生物大灭绝 / The five mass extinctions | ../biology/ecology/what-killed-the-dinosaurs/#ch9 | what-killed-the-dinosaurs |
| 氟怎样保护牙齿 / How fluoride protects teeth | ../health/body/why-teeth-decay/#ch5 | why-teeth-decay |
| 功能核磁共振量的是什么：血流信号与统计门槛 / What fMRI measures: blood flow and a statistical threshold | ../psychology/cognition/how-the-brain-divides-its-work/#ch8 | how-the-brain-divides-its-work |
| 全基因组关联分析 / Genome-wide association studies | ../biology/cells/how-genes-become-traits/#ch6 | how-genes-become-traits |
| GLP-1 类减重药：改的是食欲回路，停药会回升 / GLP-1 weight-loss drugs: they change the appetite loop, and weight returns when they stop | ../health/body/why-weight-is-hard-to-lose/#ch8 | why-weight-is-hard-to-lose |
| 肠道的水账与口服补液 / Water in the gut and oral rehydration | ../health/body/how-digestion-works/#ch9 | how-digestion-works |
| 情境与习惯中断：换个地方，习惯就松了 / Context and habit discontinuity: change the setting and the habit loosens | ../psychology/behaviour/how-habits-form/#ch5 | how-habits-form |
| 手和计划：画画时的精细动作 / Hand and planning: fine motor control in drawing | ../childhood/learning/why-children-draw-that-way/#ch5 | why-children-draw-that-way |
| 身高史还在争什么：前沿 / Open questions in the history of height | ../health/evidence/why-people-are-taller-than-before/#ch10 | why-people-are-taller-than-before |
| 语言输入：对孩子说的话、对话轮次与三千万词差距 / Language input: child-directed speech, conversational turns and the word gap | ../childhood/learning/how-children-learn-to-talk/#ch5 | how-children-learn-to-talk |
| 孩子怎样学汉字：声旁、形旁和拼音 / How children learn Chinese characters | ../childhood/learning/how-children-learn-to-read/#ch6 | how-children-learn-to-read |
| 预期寿命涨了，最长寿命为什么没怎么涨 / Why life expectancy soared while maximum lifespan barely moved | ../health/body/why-we-age/#ch8 | why-we-age |
| 看得久该怎么读 / What looking time can mean | ../childhood/mind/why-babies-love-peekaboo/#ch6 | why-babies-love-peekaboo |
| 小孩为什么撒谎：偷看实验 / Why children lie: the peeking experiments | ../childhood/mind/how-children-read-minds/#ch6 | how-children-read-minds |
| 荟萃分析与森林图：把试验合起来，连同抽屉里的 / Meta-analysis and the forest plot: pooling trials, including the ones in the drawer | ../health/evidence/how-to-read-a-medical-study/#ch7 | how-to-read-a-medical-study |
| 肾单位的储备与代偿 / Nephron reserve and hyperfiltration | ../health/body/how-kidneys-clean-blood/#ch9 | how-kidneys-clean-blood |
| 海马体新生细胞与遗忘 / New neurons in the hippocampus and forgetting | ../childhood/mind/why-we-cannot-remember-being-babies/#ch5 | why-we-cannot-remember-being-babies |
| 新生儿对脸形图案的偏好 / Newborn face preference | ../childhood/mind/what-newborns-can-see/#ch5 | what-newborns-can-see |
| 新生儿踏步反射 / The newborn stepping reflex | ../childhood/learning/how-babies-learn-to-walk/#ch6 | how-babies-learn-to-walk |
| 数词的规则性：十一和 eleven / Regular number words: ten-one and eleven | ../childhood/learning/how-children-learn-to-count/#ch6 | how-children-learn-to-count |
| 独生子女的刻板印象 / The only-child stereotype | ../childhood/mind/does-birth-order-shape-personality/#ch8 | does-birth-order-shape-personality |
| 过度自信与校准：九成把握的范围太窄 / Overconfidence and calibration: 90% intervals that are too narrow | ../psychology/decision/why-we-choose-badly/#ch5 | why-we-choose-badly |
| 过度理由效应与奖励之争 / The overjustification effect and the dispute over rewards | ../psychology/motivation/what-keeps-us-going/#ch6 | what-keeps-us-going |
| 一夜白头：传说和可能的解释 / White hair overnight: legends and what could look like it | ../health/body/why-hair-turns-grey/#ch6 | why-hair-turns-grey |
| 峰终规律与时长忽略：回忆和经历不一样 / The peak–end rule and duration neglect: memory is not experience | ../psychology/emotion/what-makes-people-happy/#ch8 | what-makes-people-happy |
| 过程表扬和人身表扬 / Process praise and person praise | ../childhood/parenting/does-praise-help-children/#ch7 | does-praise-help-children |
| 打屁股的证据：小而一致的关联，因果有争议 / The evidence on spanking: a small, consistent link, a disputed cause | ../childhood/parenting/discipline-that-works/#ch6 | discipline-that-works |
| 多数无知：人人都以为别人赞成 / Pluralistic ignorance: everyone thinks everyone else agrees | ../psychology/social/why-we-go-along/#ch6 | why-we-go-along |
| 假装游戏到底有什么证据 / What the evidence on pretend play shows | ../childhood/learning/why-play-is-learning/#ch7 | why-play-is-learning |
| 文化教孩子等什么 / What a culture teaches children to wait for | ../childhood/mind/can-children-wait/#ch7 | can-children-wait |
| 该睡多久，深度睡眠要多久 / How much sleep and deep sleep you need | ../health/body/what-sleep-does/#ch8 | what-sleep-does |
| 小偏差，多轮筛选：面试里的偏见怎样放大 / Small bias, many rounds: how interview bias grows | ../psychology/individual/do-job-interviews-predict-performance/#ch8 | do-job-interviews-predict-performance |
| 间隔重复与扩展间隔 / Spaced repetition and expanding intervals | ../psychology/cognition/why-we-forget/#ch5 | why-we-forget |
| 气质与契合度：天生的差别 / Temperament and goodness of fit: inborn differences | ../childhood/mind/why-children-melt-down/#ch6 | why-children-melt-down |
| 信任怎样修复：承诺见效快，欺骗补不回 / Repairing trust: promises are quick, deception lingers | ../psychology/social/what-couples-arguments-predict/#ch10 | what-couples-arguments-predict |
| 病例里打过疫苗的比例 / The vaccinated share of cases | ../biology/body/how-vaccines-work/#ch5 | how-vaccines-work |
| 白大衣高血压与隐蔽性高血压 / White-coat and masked hypertension | ../health/body/what-blood-pressure-means/#ch6 | what-blood-pressure-means |
| 轮着做的算术：为什么件件都晚 / The arithmetic of juggling: why everything finishes late | ../psychology/cognition/what-switching-tasks-costs/#ch7 | what-switching-tasks-costs |
| 衰老研究的前沿（2026） / The frontier of ageing research (2026) | ../health/body/why-we-age/#ch10 | why-we-age |
| 为什么新抗生素这么少 / Why are there so few new antibiotics? | ../biology/cells/how-bacteria-beat-antibiotics/#ch9 | how-bacteria-beat-antibiotics |
| 依恋会跟一辈子吗：链条和树根 / Does attachment last? The chain and the root | ../childhood/mind/how-attachment-works/#ch7 | how-attachment-works |
| 权威型教养与文化：又暖又有规矩，和“管” / Authoritative parenting across cultures: warm, firm, and guan | ../childhood/parenting/discipline-that-works/#ch7 | discipline-that-works |
| 可得性与代表性：容易想到的就觉得常见 / Availability and representativeness: what comes to mind seems common | ../psychology/decision/why-we-choose-badly/#ch6 | why-we-choose-badly |
| 平均数的区间和真正效果的范围 / The interval for the average and the range of true effects | ../childhood/parenting/does-praise-help-children/#ch8 | does-praise-help-children |
| 逆火效应：纠正会适得其反吗 / The backfire effect: do corrections make it worse? | ../psychology/cognition/why-we-believe-wrong-things/#ch9 | why-we-believe-wrong-things |
| 背景灭绝率与第六次大灭绝 / Background extinction rate and the sixth extinction | ../biology/ecology/what-killed-the-dinosaurs/#ch10 | what-killed-the-dinosaurs |
| 双语孩子：每种语言跟着输入份额走，总词汇不少 / Bilingual children: each language follows its share of input, total vocabulary keeps pace | ../childhood/learning/how-children-learn-to-talk/#ch6 | how-children-learn-to-talk |
| 出生顺序研究的前沿（2026） / The frontier of birth order research (2026) | ../childhood/mind/does-birth-order-shape-personality/#ch10 | does-birth-order-shape-personality |
| 黑白卡和婴儿视力 / Black-and-white cards and infant vision | ../childhood/mind/what-newborns-can-see/#ch8 | what-newborns-can-see |
| 高血压的诊断线与降压试验 / Blood pressure thresholds and the trials behind them | ../health/body/what-blood-pressure-means/#ch7 | what-blood-pressure-means |
| “三岁定终身”和莫扎特效应从哪里来 / Where the Mozart effect and “set by three” come from | ../childhood/mind/how-a-young-brain-grows/#ch8 | how-a-young-brain-grows |
| 为什么要联合用药：耐药早就在那里 / Why drugs are combined: resistance is there from the start | ../health/body/how-cancer-starts/#ch10 | how-cancer-starts |
| 复杂器官怎么一步步进化：眼睛 / How complex organs evolve step by step: the eye | ../biology/ecology/how-evolution-works/#ch7 | how-evolution-works |
| 伴侣研究的前沿：还不知道什么 / The frontier of couples research: what is not known | ../psychology/social/what-couples-arguments-predict/#ch11 | what-couples-arguments-predict |
| 带法和学走路的早晚 / Care customs and the timing of walking | ../childhood/learning/how-babies-learn-to-walk/#ch7 | how-babies-learn-to-walk |
| 牙酸蚀与蛀牙 / Dental erosion and decay | ../health/body/why-teeth-decay/#ch8 | why-teeth-decay |
| 透析替代了什么 / What dialysis replaces | ../health/body/how-kidneys-clean-blood/#ch10 | how-kidneys-clean-blood |
| 脑网络与反向推断：亮了不等于就在做这件事 / Brain networks and reverse inference: a lit area is not a label | ../psychology/cognition/how-the-brain-divides-its-work/#ch9 | how-the-brain-divides-its-work |
| 拿画当测验：看不准智力，看不出虐待 / Drawings as tests: weak for intelligence, no use for spotting abuse | ../childhood/learning/why-children-draw-that-way/#ch7 | why-children-draw-that-way |
| 大人怎么回应孩子的情绪：情绪引导的证据 / How adults respond to children's emotions: the evidence on emotion coaching | ../childhood/mind/why-children-melt-down/#ch7 | why-children-melt-down |
| 专注力训练有用吗：近迁移和远迁移 / Does attention training work? Near and far transfer | ../childhood/mind/can-children-wait/#ch8 | can-children-wait |
| 运动科学的前沿（2026） / The frontier of exercise science (2026) | ../health/body/what-exercise-changes/#ch10 | what-exercise-changes |
| 发酵与乳酸：没有氧的时候 / Fermentation and lactate: life without oxygen | ../biology/cells/how-cells-make-energy/#ch8 | how-cells-make-energy |
| 数手指：替脑子拿着数 / Finger counting: holding numbers for the mind | ../childhood/learning/how-children-learn-to-count/#ch7 | how-children-learn-to-count |
| 公式对判断：同样的信息，怎么合在一起 / Formula against judgement: combining the same facts | ../psychology/individual/do-job-interviews-predict-performance/#ch9 | do-job-interviews-predict-performance |
| 目标设定的效果与副作用 / Goal setting: effects and side effects | ../psychology/motivation/what-keeps-us-going/#ch7 | what-keeps-us-going |
| 白发变黑：一根，不是一头 / Grey hair turning back: a hair, not a head | ../health/body/why-hair-turns-grey/#ch7 | why-hair-turns-grey |
| 带着玩、放手玩和直接教 / Guided play, free play and direct teaching | ../childhood/learning/why-play-is-learning/#ch8 | why-play-is-learning |
| 大肠与细菌发酵 / The large intestine and fermentation | ../health/body/how-digestion-works/#ch10 | how-digestion-works |
| 改习惯：摩擦、替代和“如果—那么”计划 / Changing a habit: friction, substitution and if-then plans | ../psychology/behaviour/how-habits-form/#ch6 | how-habits-form |
| 幸福研究的前沿（2026） / The frontier of happiness research (2026) | ../psychology/emotion/what-makes-people-happy/#ch10 | what-makes-people-happy |
| 遗传率：说什么，不说什么 / Heritability: what it does and does not say | ../biology/cells/how-genes-become-traits/#ch7 | how-genes-become-traits |
| 婴儿认知研究的前沿（2026） / The frontier of infant cognition research (2026) | ../childhood/mind/why-babies-love-peekaboo/#ch10 | why-babies-love-peekaboo |
| 失眠是什么，指南把什么放在首位 / Insomnia: what it is and what guidelines put first | ../health/body/what-sleep-does/#ch11 | what-sleep-does |
| MBTI：把刻度切成类型 / The MBTI: cutting scales into types | ../psychology/individual/what-tests-measure/#ch9 | what-tests-measure |
| 媒体多任务与注意力：差别很小，因果不明 / Media multitasking and attention: a small link, cause unknown | ../psychology/cognition/what-switching-tasks-costs/#ch8 | what-switching-tasks-costs |
| 医学证据的前沿（2026） / The frontier of medical evidence (2026) | ../health/evidence/how-to-read-a-medical-study/#ch10 | how-to-read-a-medical-study |
| 药理学前沿：超越小分子钥匙（2026） / Pharmacology frontier: beyond small-molecule keys (2026) | ../health/medicine/how-drugs-work/#ch10 | how-drugs-work |
| 记忆是重新拼出来的 / Memory is reconstructed | ../childhood/mind/why-we-cannot-remember-being-babies/#ch8 | why-we-cannot-remember-being-babies |
| 复习工作量与目标保持率 / Review workload and target retention | ../psychology/cognition/why-we-forget/#ch6 | why-we-forget |
| 免疫耐受与自身免疫 / Immune tolerance and autoimmune disease | ../health/body/how-the-immune-system-decides/#ch9 | how-the-immune-system-decides |
| 阅读的简单观点：读得出乘以听得懂 / The simple view of reading: decoding times comprehension | ../childhood/learning/how-children-learn-to-read/#ch8 | how-children-learn-to-read |
| 懂得别人心思的前沿（2026） / The frontier of understanding other minds (2026) | ../childhood/mind/how-children-read-minds/#ch10 | how-children-read-minds |
| 白厅研究：职位与健康的梯度 / The Whitehall studies: the gradient between rank and health | ../psychology/emotion/what-stress-does/#ch8 | what-stress-does |
| 从众研究的前沿：线上的从众（2026） / The frontier of conformity research: conformity online (2026) | ../psychology/social/why-we-go-along/#ch10 | why-we-go-along |
| 剂量—反应与治疗窗 / Dose–response and the therapeutic window | ../biology/body/body-in-balance/#ch6 | body-in-balance |
| 组织更新的平衡 / The balance of tissue renewal | ../biology/cells/how-cells-divide/#ch10 | how-cells-divide |
| 需要的接种率：阈值 ÷ 效力 / Coverage needed: threshold ÷ efficacy | ../biology/body/how-vaccines-work/#ch6 | how-vaccines-work |
| 减重研究的前沿（2026） / The frontier of weight-loss research (2026) | ../health/body/why-weight-is-hard-to-lose/#ch10 | why-weight-is-hard-to-lose |
| 青春期大脑与双系统模型 / The teenage brain and the dual systems model | ../childhood/mind/how-a-young-brain-grows/#ch9 | how-a-young-brain-grows |
| 对付耐药菌的前沿（2026） / The frontier against resistant bacteria (2026) | ../biology/cells/how-bacteria-beat-antibiotics/#ch10 | how-bacteria-beat-antibiotics |
| 依恋研究的前沿（2026） / The frontier of attachment research (2026) | ../childhood/mind/how-attachment-works/#ch10 | how-attachment-works |
| 前沿：真实工作里的切换 / The frontier: switching in real work | ../psychology/cognition/what-switching-tasks-costs/#ch10 | what-switching-tasks-costs |
| 行为科学的重复记录：哪些结论站住了 / The replication record of behavioural science: what held up | ../psychology/decision/why-we-choose-badly/#ch7 | why-we-choose-badly |
| 脑图谱与脑机接口的前沿（2026） / The frontier of brain mapping and brain–computer interfaces (2026) | ../psychology/cognition/how-the-brain-divides-its-work/#ch10 | how-the-brain-divides-its-work |
| 癌症研究的前沿（2026） / The cancer frontier (2026) | ../health/body/how-cancer-starts/#ch11 | how-cancer-starts |
| 心输出量 = 心率 × 每搏量 / Cardiac output = heart rate × stroke volume | ../biology/body/body-in-balance/#ch7 | body-in-balance |
| 前沿：血压的新药与未解之问 / Frontier: new blood pressure treatments and open questions | ../health/body/what-blood-pressure-means/#ch10 | what-blood-pressure-means |
| 细胞分裂的前沿（2026） / The frontier of cell division (2026) | ../biology/cells/how-cells-divide/#ch11 | how-cells-divide |
| 消化研究的前沿 / Open questions about the gut | ../health/body/how-digestion-works/#ch10 | how-digestion-works |
| 恐龙灭绝：还没有答案的（2026） / Dinosaur extinction: open questions (2026) | ../biology/ecology/what-killed-the-dinosaurs/#ch11 | what-killed-the-dinosaurs |
| 管教研究的前沿（2026） / The frontier of discipline research (2026) | ../childhood/parenting/discipline-that-works/#ch10 | discipline-that-works |
| 儿童画研究的前沿（2026） / The frontier of research on children's drawing (2026) | ../childhood/learning/why-children-draw-that-way/#ch9 | why-children-draw-that-way |
| 儿童数概念研究的前沿（2026） / The frontier of research on early number (2026) | ../childhood/learning/how-children-learn-to-count/#ch10 | how-children-learn-to-count |
| 幼儿情绪研究的前沿（2026） / The frontier of research on young children's emotions (2026) | ../childhood/mind/why-children-melt-down/#ch10 | why-children-melt-down |
| 进化生物学的前沿（2026） / The frontier of evolutionary biology (2026) | ../biology/ecology/how-evolution-works/#ch10 | how-evolution-works |
| 习惯研究的前沿（2026） / The frontier of habit research (2026) | ../psychology/behaviour/how-habits-form/#ch9 | how-habits-form |
| 白发研究的前沿（2026） / The frontier of grey hair research (2026) | ../health/body/why-hair-turns-grey/#ch10 | why-hair-turns-grey |
| 免疫学的前沿（2026） / The frontier of immunology (2026) | ../health/body/how-the-immune-system-decides/#ch10 | how-the-immune-system-decides |
| 婴儿记忆研究的前沿（2026） / The frontier of infant memory research (2026) | ../childhood/mind/why-we-cannot-remember-being-babies/#ch10 | why-we-cannot-remember-being-babies |
| 肾脏研究的前沿 / The frontier in kidney medicine | ../health/body/how-kidneys-clean-blood/#ch10 | how-kidneys-clean-blood |
| 儿童语言研究的前沿（2026） / The frontier of child language research (2026) | ../childhood/learning/how-children-learn-to-talk/#ch10 | how-children-learn-to-talk |
| 预防针、眼力与 AI（2026） / Prebunking, discernment and AI (2026) | ../psychology/cognition/why-we-believe-wrong-things/#ch10 | why-we-believe-wrong-things |
| 线粒体的起源与前沿 / Where mitochondria came from, and open questions | ../biology/cells/how-cells-make-energy/#ch10 | how-cells-make-energy |
| 动机研究的前沿（2026） / The frontier of motivation research (2026) | ../psychology/motivation/what-keeps-us-going/#ch10 | what-keeps-us-going |
| 学走路研究的前沿（2026） / The frontier of research on learning to walk (2026) | ../childhood/learning/how-babies-learn-to-walk/#ch10 | how-babies-learn-to-walk |
| 玩的研究前沿（2026 年 12 月） / Research on play: the frontier (December 2026) | ../childhood/learning/why-play-is-learning/#ch10 | why-play-is-learning |
| 多基因风险分能说多少 / What a polygenic risk score can and cannot say | ../biology/cells/how-genes-become-traits/#ch9 | how-genes-become-traits |
| 表扬和成长型思维研究的前沿（2026 年 12 月） / Praise and mindset research: the frontier (December 2026) | ../childhood/parenting/does-praise-help-children/#ch10 | does-praise-help-children |
| 心理测验的前沿（2026） / The frontier of psychological testing (2026) | ../psychology/individual/what-tests-measure/#ch11 | what-tests-measure |
| 儿童阅读研究的前沿（2026） / The frontier of research on learning to read (2026) | ../childhood/learning/how-children-learn-to-read/#ch10 | how-children-learn-to-read |
| 招聘研究的前沿（2026 年 12 月） / The frontier of hiring research (December 2026) | ../psychology/individual/do-job-interviews-predict-performance/#ch10 | do-job-interviews-predict-performance |
| 儿童自控力研究的前沿（2026） / The frontier of research on children's self-control (2026) | ../childhood/mind/can-children-wait/#ch10 | can-children-wait |
| 人为什么要睡觉：已知、争议和未知（2026） / Why we sleep: known, disputed and open (2026) | ../health/body/what-sleep-does/#ch10 | what-sleep-does |
| 压力研究：站住的、没站住的和前沿（2026） / Stress research: what held up, what fell, and the frontier (2026) | ../psychology/emotion/what-stress-does/#ch10 | what-stress-does |
| 测试效应（提取练习） / The testing effect (retrieval practice) | ../psychology/cognition/why-we-forget/#ch7 | why-we-forget |
| 前沿：牙能不能长回来 / The frontier: can teeth grow back? | ../health/body/why-teeth-decay/#ch10 | why-teeth-decay |
| 视力要长到什么时候 / When vision matures | ../childhood/mind/what-newborns-can-see/#ch9 | what-newborns-can-see |
| 保护消退与加强针 / Waning protection and boosters | ../biology/body/how-vaccines-work/#ch7 | how-vaccines-work |
| 抗生素与耐药的筛选 / Antibiotics and selection for resistance | ../biology/body/body-in-balance/#ch8 | body-in-balance |
| 行为经济学的前沿（2026） / The frontier of behavioural economics (2026) | ../psychology/decision/why-we-choose-badly/#ch8 | why-we-choose-badly |
| 儿童大脑发育研究的前沿 / Open questions in brain development | ../childhood/mind/how-a-young-brain-grows/#ch10 | how-a-young-brain-grows |
| 从基因型到性状的前沿（2026） / The frontier from genotype to trait (2026) | ../biology/cells/how-genes-become-traits/#ch10 | how-genes-become-traits |
| 学习错觉：觉得会了不等于记住了 / Feeling of knowing versus what you remember | ../psychology/cognition/why-we-forget/#ch8 | why-we-forget |
| 婴儿视觉研究的前沿 / Open questions about infant vision | ../childhood/mind/what-newborns-can-see/#ch10 | what-newborns-can-see |
| 读懂疫苗数字的三个问题 / Three questions for any vaccine number | ../biology/body/how-vaccines-work/#ch8 | how-vaccines-work |
| 群体免疫阈值 / Herd immunity threshold | ../biology/body/body-in-balance/#ch9 | body-in-balance |

### 08 地球与宇宙 / Earth & cosmos

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 昼夜交替 · 地球自转 / Day and night · the Earth’s rotation | ../earth/astronomy/day-night-rotation/#step2 | day-night-rotation#step2 |
| 月相 · 从地球看被照亮的那一半 / Moon Phases · The Lit Half, Seen from Earth | ../earth/astronomy/moon-phases/#step1 | moon-phases#step1 |
| 等高线 / Contour lines | ../earth/geo/contour-lines/#step1 | contour-lines#step1 |
| 经纬网 / Latitude & longitude | ../earth/geo/latitude-longitude/#step1 | latitude-longitude#step1 |
| 地球公转与四季 / Earth's orbit & the seasons | ../earth/astronomy/seasons-orbit/#step2 | seasons-orbit#step2 |
| 大气环流与季风 / Atmospheric circulation & monsoons | ../earth/climate/atmospheric-circulation/#step2 | atmospheric-circulation#step2 |
| 极光的颜色：谁来得及发光 / The colours of the aurora: which atoms get to shine | ../earth/astronomy/what-causes-the-northern-lights/#ch2 | what-causes-the-northern-lights |
| 碳循环 / The carbon cycle | ../earth/climate/carbon-cycle/#step2 | carbon-cycle#step2 |
| 气候能量账本 / Climate energy budget | ../earth/climate/climate-energy/#step2 | climate-energy#step2 |
| 气候反馈 · 放大或削弱初始升温 / Climate feedbacks · amplifying or damping the first warming | ../earth/climate/climate-feedback/#step2 | climate-feedback#step2 |
| 暗物质可能是什么 / What dark matter could be made of | ../earth/astronomy/what-dark-matter-is/#ch8 | what-dark-matter-is |
| 德雷克公式 / The Drake equation | ../earth/astronomy/where-is-everybody/#ch2 | where-is-everybody |
| 埃克曼输送：风推水，水往旁边走 / Ekman transport: wind pushes, water goes sideways | ../earth/climate/how-ocean-currents-work/#ch1 | how-ocean-currents-work |
| 流体静力平衡：恒星为什么稳 / Hydrostatic equilibrium: why stars are stable | ../earth/astronomy/how-stars-live-and-die/#ch2 | how-stars-live-and-die |
| 闰年：为什么四年多一天 / Leap years | ../earth/astronomy/how-calendars-keep-time/#ch1 | how-calendars-keep-time |
| 岩浆的生成与上升 / How magma forms and rises | ../earth/geo/why-volcanoes-erupt/#ch1 | why-volcanoes-erupt |
| 米兰科维奇循环：轨道的三种摇晃 / Milankovitch cycles: the three wobbles of the orbit | ../earth/climate/what-causes-ice-ages/#ch3 | what-causes-ice-ages |
| 星云假说：旋转的云塌成盘 / The nebular hypothesis: a turning cloud becomes a disc | ../earth/astronomy/how-the-solar-system-formed/#ch2 | how-the-solar-system-formed |
| 行星能量平衡与有效温度 / Planetary energy balance and effective temperature | ../earth/climate/why-the-planet-warms/#ch1 | why-the-planet-warms |
| 板块构造 · 三种边界 / Plate tectonics · three kinds of boundary | ../earth/geo/plate-tectonics/#step1 | plate-tectonics#step1 |
| 逃逸速度与史瓦西半径 / Escape speed and the Schwarzschild radius | ../earth/astronomy/what-is-a-black-hole/#ch1 | what-is-a-black-hole |
| 粘滑与弹性回跳 / Stick–slip and elastic rebound | ../earth/geo/what-magnitude-means/#ch1 | what-magnitude-means |
| 三大类岩石 / The three types of rock | ../earth/geo/how-rocks-form/#ch1 | how-rocks-form |
| 雷雨云怎样带电 / How a thundercloud becomes charged | ../earth/climate/how-lightning-forms/#ch1 | how-lightning-forms |
| 引潮力：两处引力的差 / Tide-raising force: a difference in gravity | ../earth/astronomy/what-causes-tides/#ch1 | what-causes-tides |
| 台风形成的六个条件 / Six conditions a hurricane needs to form | ../earth/climate/how-hurricanes-form/#ch2 | how-hurricanes-form |
| 黑洞的大小与“密度” / Black hole size and 'density' | ../earth/astronomy/what-is-a-black-hole/#ch2 | what-is-a-black-hole |
| 冷却快慢与晶体大小 / Cooling rate and crystal size | ../earth/geo/how-rocks-form/#ch3 | how-rocks-form |
| 角动量、眼和眼墙：台风为什么会转 / Angular momentum, the eye and the eyewall: why hurricanes spin | ../earth/climate/how-hurricanes-form/#ch4 | how-hurricanes-form |
| 费米悖论与不确定性 / The Fermi paradox and uncertainty | ../earth/astronomy/where-is-everybody/#ch4 | where-is-everybody |
| 星系的旋转曲线 / Galaxy rotation curves | ../earth/astronomy/what-dark-matter-is/#ch2 | what-dark-matter-is |
| 温室效应：一层只挡红外的大气 / Greenhouse effect: one infrared-absorbing layer | ../earth/climate/why-the-planet-warms/#ch2 | why-the-planet-warms |
| 阳历、阴历和阴阳合历 / Solar, lunar and lunisolar calendars | ../earth/astronomy/how-calendars-keep-time/#ch2 | how-calendars-keep-time |
| 磁层与磁镜：为什么不会直接灌进来 / The magnetosphere and the magnetic mirror | ../earth/astronomy/what-causes-the-northern-lights/#ch4 | what-causes-the-northern-lights |
| 主序寿命：越重越短命 / Main-sequence lifetime: heavy stars die young | ../earth/astronomy/how-stars-live-and-die/#ch3 | how-stars-live-and-die |
| 矩震级 / Moment magnitude | ../earth/geo/what-magnitude-means/#ch2 | what-magnitude-means |
| 副热带环流与西边界急流：黑潮和湾流 / Ocean gyres and western jets: the Gulf Stream and the Kuroshio | ../earth/climate/how-ocean-currents-work/#ch3 | how-ocean-currents-work |
| 雪线：哪里能结冰 / The snow line: where ice can form | ../earth/astronomy/how-the-solar-system-formed/#ch3 | how-the-solar-system-formed |
| 梯级先导和回击：闪电从上往下还是从下往上 / Stepped leader and return stroke: does lightning go up or down? | ../earth/climate/how-lightning-forms/#ch3 | how-lightning-forms |
| 夏季阳光：北纬 65° 的雪化不化得完 / Summer sunlight: whether the snow at 65° north melts | ../earth/climate/what-causes-ice-ages/#ch4 | what-causes-ice-ages |
| 为什么一天涨两次潮 / Why there are two high tides a day | ../earth/astronomy/what-causes-tides/#ch2 | what-causes-tides |
| 岩浆里的气体析出 / Gas coming out of magma | ../earth/geo/why-volcanoes-erupt/#ch2 | why-volcanoes-erupt |
| 黑洞不会“吸” / Black holes don't suck | ../earth/astronomy/what-is-a-black-hole/#ch3 | what-is-a-black-hole |
| 星系团缺的质量与子弹星系团 / Missing mass in clusters and the Bullet Cluster | ../earth/astronomy/what-dark-matter-is/#ch5 | what-dark-matter-is |
| 溢流还是爆发 / Effusive or explosive eruption | ../earth/geo/why-volcanoes-erupt/#ch4 | why-volcanoes-erupt |
| 排放高度：越高越冷，从高处散热 / Emission height: cooler air higher up radiates to space | ../earth/climate/why-the-planet-warms/#ch3 | why-the-planet-warms |
| 走遍银河要多久 / How long it takes to cross the galaxy | ../earth/astronomy/where-is-everybody/#ch5 | where-is-everybody |
| 格里高利历改革 / The Gregorian calendar reform | ../earth/astronomy/how-calendars-keep-time/#ch4 | how-calendars-keep-time |
| 赫罗图与星团定年 / The Hertzsprung–Russell diagram and cluster ages | ../earth/astronomy/how-stars-live-and-die/#ch4 | how-stars-live-and-die |
| 冰芯、海底沉积、黄土与石笋：过去气候的四种记录 / Ice cores, sea-floor mud, loess and caves: four records of past climate | ../earth/climate/what-causes-ice-ages/#ch2 | what-causes-ice-ages |
| 烈度与衰减 / Intensity and attenuation | ../earth/geo/what-magnitude-means/#ch3 | what-magnitude-means |
| 闪电为什么总打高的东西 / Why lightning strikes tall objects | ../earth/climate/how-lightning-forms/#ch4 | how-lightning-forms |
| 磁尾与亚暴：攒够了才放 / The magnetic tail and substorms: load, then release | ../earth/astronomy/what-causes-the-northern-lights/#ch5 | what-causes-the-northern-lights |
| 台风的收支：风速为什么有上限 / A storm’s income and spending: why wind speed has a limit | ../earth/climate/how-hurricanes-form/#ch6 | how-hurricanes-form |
| 从尘埃到行星：星子与吸积 / From dust to planets: planetesimals and accretion | ../earth/astronomy/how-the-solar-system-formed/#ch4 | how-the-solar-system-formed |
| 岩石循环的多条路径 / Paths through the rock cycle | ../earth/geo/how-rocks-form/#ch6 | how-rocks-form |
| 大潮和小潮 / Spring and neap tides | ../earth/astronomy/what-causes-tides/#ch4 | what-causes-tides |
| 温盐环流：冷而咸的水沉进深海 / Thermohaline circulation: cold, salty water sinks | ../earth/climate/how-ocean-currents-work/#ch4 | how-ocean-currents-work |
| 无潮点和旋转的潮波 / Amphidromic points and rotating tides | ../earth/astronomy/what-causes-tides/#ch5 | what-causes-tides |
| 极光圈与 Kp 指数 / The auroral oval and the Kp index | ../earth/astronomy/what-causes-the-northern-lights/#ch6 | what-causes-the-northern-lights |
| 宇宙微波背景的声波峰 / The peaks in the cosmic microwave background | ../earth/astronomy/what-dark-matter-is/#ch6 | what-dark-matter-is |
| “已经饱和”与对数强迫 / "Already saturated" and logarithmic forcing | ../earth/climate/why-the-planet-warms/#ch4 | why-the-planet-warms |
| 上升流与渔场 / Upwelling and fishing grounds | ../earth/climate/how-ocean-currents-work/#ch6 | how-ocean-currents-work |
| 长得慢，化得快：冰期是怎么结束的 / Slow to grow, quick to melt: how glacials end | ../earth/climate/what-causes-ice-ages/#ch7 | what-causes-ice-ages |
| 最内稳定圆轨道与光子球 / Innermost stable orbit and the photon sphere | ../earth/astronomy/what-is-a-black-hole/#ch4 | what-is-a-black-hole |
| 伊斯兰历：只跟月亮的历法 / The Islamic calendar | ../earth/astronomy/how-calendars-keep-time/#ch5 | how-calendars-keep-time |
| 行星迁移：巨行星搬过家 / Planetary migration: the giants moved | ../earth/astronomy/how-the-solar-system-formed/#ch6 | how-the-solar-system-formed |
| 寻找外星信号：我们听了多少 / SETI: how much we have searched | ../earth/astronomy/where-is-everybody/#ch6 | where-is-everybody |
| S−P 定位与地震预警 / S−P location and earthquake early warning | ../earth/geo/what-magnitude-means/#ch4 | what-magnitude-means |
| 地层与相对年龄 / Rock layers and relative age | ../earth/geo/how-rocks-form/#ch7 | how-rocks-form |
| 雷声是怎么来的，为什么隆隆响 / What causes thunder, and why it rumbles | ../earth/climate/how-lightning-forms/#ch5 | how-lightning-forms |
| 火山的类型与形状 / Types of volcanoes | ../earth/geo/why-volcanoes-erupt/#ch5 | why-volcanoes-erupt |
| 白矮星、简并压与钱德拉塞卡极限 / White dwarfs, degeneracy pressure and the Chandrasekhar limit | ../earth/astronomy/how-stars-live-and-die/#ch6 | how-stars-live-and-die |
| 登陆、风切变和冷尾迹：什么让台风减弱 / Land, wind shear and the cold wake: what weakens a hurricane | ../earth/climate/how-hurricanes-form/#ch7 | how-hurricanes-form |
| 弹簧木块网格（Burridge–Knopoff / OFC） / Spring-block sheet (Burridge–Knopoff / OFC) | ../earth/geo/what-magnitude-means/#ch5 | what-magnitude-means |
| 气候反馈：一度变三度 / Climate feedbacks: one degree becomes three | ../earth/climate/why-the-planet-warms/#ch5 | why-the-planet-warms |
| 太阳风与日冕物质抛射：多久到，准不准 / Solar wind and coronal mass ejections: when they arrive | ../earth/astronomy/what-causes-the-northern-lights/#ch7 | what-causes-the-northern-lights |
| 核心塌缩超新星与中子星 / Core-collapse supernovae and neutron stars | ../earth/astronomy/how-stars-live-and-die/#ch8 | how-stars-live-and-die |
| 厄尔尼诺和拉尼娜 / El Niño and La Niña | ../earth/climate/how-ocean-currents-work/#ch8 | how-ocean-currents-work |
| 灰柱与碎屑流 / Ash columns and pyroclastic flows | ../earth/geo/why-volcanoes-erupt/#ch7 | why-volcanoes-erupt |
| 打雷离你有多远 / How far away is lightning | ../earth/climate/how-lightning-forms/#ch6 | how-lightning-forms |
| 预测锥和预报圆是什么意思 / What the forecast cone means | ../earth/climate/how-hurricanes-form/#ch8 | how-hurricanes-form |
| 大碰撞：月球的来历 / The giant impact: how the Moon formed | ../earth/astronomy/how-the-solar-system-formed/#ch7 | how-the-solar-system-formed |
| 大过滤器 / The great filter | ../earth/astronomy/where-is-everybody/#ch7 | where-is-everybody |
| 十万年难题与中更新世转型 / The 100,000-year problem and the mid-Pleistocene transition | ../earth/climate/what-causes-ice-ages/#ch8 | what-causes-ice-ages |
| 修正引力 MOND / Modified gravity (MOND) | ../earth/astronomy/what-dark-matter-is/#ch10 | what-dark-matter-is |
| 铀铅法测年 / Uranium–lead dating | ../earth/geo/how-rocks-form/#ch8 | how-rocks-form |
| 潮汐力与面条化 / Tides and spaghettification | ../earth/astronomy/what-is-a-black-hole/#ch5 | what-is-a-black-hole |
| 海湾共振与涌潮 / Tidal resonance in bays, and tidal bores | ../earth/astronomy/what-causes-tides/#ch7 | what-causes-tides |
| 二十四节气 / The 24 solar terms | ../earth/astronomy/how-calendars-keep-time/#ch8 | how-calendars-keep-time |
| 农历的闰月 / The Chinese leap month | ../earth/astronomy/how-calendars-keep-time/#ch9 | how-calendars-keep-time |
| 暗能量，和暗物质的区别 / Dark energy, and how it differs from dark matter | ../earth/astronomy/what-dark-matter-is/#ch11 | what-dark-matter-is |
| 地质年代表 / The geological time scale | ../earth/geo/how-rocks-form/#ch9 | how-rocks-form |
| 太阳风暴的风险：电网、卫星、导航 / Solar storm risk: grids, satellites and GPS | ../earth/astronomy/what-causes-the-northern-lights/#ch8 | what-causes-the-northern-lights |
| 冰期里的二氧化碳：放大器，不是发令枪 / Carbon dioxide in the glacial cycles: an amplifier, not the trigger | ../earth/climate/what-causes-ice-ages/#ch6 | what-causes-ice-ages |
| 引力时间膨胀与引力红移 / Gravitational time dilation and redshift | ../earth/astronomy/what-is-a-black-hole/#ch6 | what-is-a-black-hole |
| 古登堡—里克特定律 / Gutenberg–Richter law | ../earth/geo/what-magnitude-means/#ch6 | what-magnitude-means |
| 陨石定年：太阳系的年龄 / Dating meteorites: the age of the Solar System | ../earth/astronomy/how-the-solar-system-formed/#ch8 | how-the-solar-system-formed |
| 观测选择效应 / Observation selection effects | ../earth/astronomy/where-is-everybody/#ch8 | where-is-everybody |
| 大西洋翻转环流会不会突然停下 / Could the Atlantic overturning suddenly stop? | ../earth/climate/how-ocean-currents-work/#ch9 | how-ocean-currents-work |
| 避雷针的原理和滚球法 / Lightning rods and the rolling sphere method | ../earth/climate/how-lightning-forms/#ch8 | how-lightning-forms |
| 为什么敏感度的区间这么宽 / Why the climate sensitivity range is so wide | ../earth/climate/why-the-planet-warms/#ch6 | why-the-planet-warms |
| 恒星核合成：元素从哪来 / Stellar nucleosynthesis: where elements come from | ../earth/astronomy/how-stars-live-and-die/#ch9 | how-stars-live-and-die |
| 风暴潮：风把海水推上岸 / Storm surge: wind pushes the sea ashore | ../earth/climate/how-hurricanes-form/#ch9 | how-hurricanes-form |
| 分潮与潮汐表 / Tidal constituents and tide tables | ../earth/astronomy/what-causes-tides/#ch8 | what-causes-tides |
| 火山爆发指数 / Volcanic Explosivity Index | ../earth/geo/why-volcanoes-erupt/#ch8 | why-volcanoes-erupt |
| 别的行星的极光与没弄懂的事（2026） / Auroras elsewhere and open questions (2026) | ../earth/astronomy/what-causes-the-northern-lights/#ch10 | what-causes-the-northern-lights |
| 黑洞的影子 / The black hole shadow | ../earth/astronomy/what-is-a-black-hole/#ch7 | what-is-a-black-hole |
| 历法里还没定下来的事（2026） / What is still unsettled in calendars (2026) | ../earth/astronomy/how-calendars-keep-time/#ch10 | how-calendars-keep-time |
| 暗物质搜寻到了哪一步（2026） / The search for dark matter (2026) | ../earth/astronomy/what-dark-matter-is/#ch9 | what-dark-matter-is |
| 火山喷发预报的前沿（2026） / The frontier of eruption forecasting (2026) | ../earth/geo/why-volcanoes-erupt/#ch10 | why-volcanoes-erupt |
| 测年前沿（2026） / The frontier of dating rocks (2026) | ../earth/geo/how-rocks-form/#ch10 | how-rocks-form |
| 冰期研究的前沿（2026） / The frontier of ice age research (2026) | ../earth/climate/what-causes-ice-ages/#ch10 | what-causes-ice-ages |
| 寻找外星生命到了哪一步（2026） / The search for life beyond Earth (2026) | ../earth/astronomy/where-is-everybody/#ch10 | where-is-everybody |
| 一道闪电有多少电，能发电吗 / How much energy is in a lightning bolt | ../earth/climate/how-lightning-forms/#ch7 | how-lightning-forms |
| 洋流与厄尔尼诺研究的前沿（2026） / The frontier of ocean circulation and El Niño (2026) | ../earth/climate/how-ocean-currents-work/#ch10 | how-ocean-currents-work |
| 海洋的拖延与时间常数 / Ocean lag and the time constant | ../earth/climate/why-the-planet-warms/#ch7 | why-the-planet-warms |
| 大森定律与余震概率 / Omori's law and aftershock probability | ../earth/geo/what-magnitude-means/#ch7 | what-magnitude-means |
| 行星形成的前沿（2026） / Open questions about planet formation (2026) | ../earth/astronomy/how-the-solar-system-formed/#ch10 | how-the-solar-system-formed |
| 恒星研究的前沿（2026） / Open questions about stars (2026) | ../earth/astronomy/how-stars-live-and-die/#ch10 | how-stars-live-and-die |
| 潮汐研究的前沿（2026） / The frontier of tide research (2026) | ../earth/astronomy/what-causes-tides/#ch10 | what-causes-tides |
| 气候变暖与台风，快速增强（2026） / Climate change, hurricanes and rapid intensification (2026) | ../earth/climate/how-hurricanes-form/#ch10 | how-hurricanes-form |
| 为什么地震报不准 / Why earthquakes can't be predicted | ../earth/geo/what-magnitude-means/#ch8 | what-magnitude-means |
| 闪电的前沿：最长的闪电、X 射线和第一个火花（2026） / The lightning frontier: longest flash, X-rays and the first spark (2026) | ../earth/climate/how-lightning-forms/#ch10 | how-lightning-forms |
| 恒星 S2 称出人马座 A* / Weighing Sgr A* with the star S2 | ../earth/astronomy/what-is-a-black-hole/#ch8 | what-is-a-black-hole |
| 引力波与黑洞合并 / Gravitational waves from merging black holes | ../earth/astronomy/what-is-a-black-hole/#ch9 | what-is-a-black-hole |
| 黑洞到底是什么：霍金辐射与本页的边界 / What a black hole is: Hawking radiation and the limits | ../earth/astronomy/what-is-a-black-hole/#ch10 | what-is-a-black-hole |
| 地转偏向力与地转风：风为什么绕着低压转 / The Coriolis force and geostrophic wind: why wind circles a low | ../earth/climate/how-weather-is-forecast/#ch1 | how-weather-is-forecast |
| 宇宙膨胀 · 哈勃定律 / Cosmic expansion · Hubble’s law | ../earth/astronomy/cosmology-expansion/#step1 | cosmology-expansion#step1 |
| 开普勒轨道 · 椭圆、速度与凌日 / Kepler orbits · ellipses, speed and transits | ../earth/astronomy/kepler-orbits/#step0 | kepler-orbits#step0 |
| 热成风、斜压不稳定与锋面：温带气旋怎样长出来 / Thermal wind, baroclinic instability and fronts: how mid-latitude cyclones grow | ../earth/climate/how-weather-is-forecast/#ch2 | how-weather-is-forecast |
| 数值天气预报：把大气切成格子往前算 / Numerical weather prediction: stepping a gridded atmosphere forward | ../earth/climate/how-weather-is-forecast/#ch3 | how-weather-is-forecast |
| 资料同化：把观测揉进模型得到“现在” / Data assimilation: blending observations into the model to find 'now' | ../earth/climate/how-weather-is-forecast/#ch4 | how-weather-is-forecast |
| 可预报的期限：误差两天翻一倍，推不过两周 / The limit of predictability: errors double in two days, forecasts stop near two weeks | ../earth/climate/how-weather-is-forecast/#ch5 | how-weather-is-forecast |
| 集合预报与概率预报：“降水概率 70%”是什么意思 / Ensemble and probability forecasts: what '70% chance of rain' means | ../earth/climate/how-weather-is-forecast/#ch6 | how-weather-is-forecast |
| 台风是一台热机：潜在强度 / A tropical cyclone is a heat engine: potential intensity | ../earth/climate/how-weather-is-forecast/#ch7 | how-weather-is-forecast |
| 天气预报的前沿（2026）：机器学习模型和物理模型 / The weather-forecasting frontier (2026): machine-learning and physics models | ../earth/climate/how-weather-is-forecast/#ch8 | how-weather-is-forecast |

### 09 计算与智能 / Computing & AI

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 事务与 ACID：四个字母各管什么 / Transactions and ACID: what each letter promises | ../computing/systems/how-a-database-keeps-its-promises/#ch1 | how-a-database-keeps-its-promises |
| B 树：扇出几百，一亿行三四层 / B-trees: a fan-out of hundreds, three or four levels | ../computing/systems/how-data-is-found-on-disk/#ch2 | how-data-is-found-on-disk |
| 一个比特是一次二选一：n 位能分出 2ⁿ 种东西 / A bit is one yes-or-no: n bits tell 2ⁿ things apart | ../computing/foundations/how-everything-becomes-bits/#ch1 | how-everything-becomes-bits |
| 布尔恒等式与德摩根律 / Boolean identities and De Morgan's laws | ../computing/foundations/from-truth-tables-to-an-alu/#ch1 | from-truth-tables-to-an-alu |
| 机器学习：不写规则，给例子 / Machine learning: examples instead of rules | ../computing/ml/what-a-neural-network-is/#ch1 | what-a-neural-network-is |
| N 管拉低，P 管拉高：晶体管当开关 / NMOS pulls down, PMOS pulls up: the transistor as a switch | ../computing/foundations/how-a-transistor-becomes-a-gate/#ch2 | how-a-transistor-becomes-a-gate |
| 进程、线程与上下文切换 / Processes, threads and the context switch | ../computing/systems/how-an-os-shares-a-cpu/#ch1 | how-an-os-shares-a-cpu |
| 开关组成逻辑门 / Switches Make Logic Gates | ../computing/systems/switches-that-compute/#ch1 | switches-that-compute |
| 从发布到有人来：六道关 / From published to visited: six gates | ../computing/software/how-search-engines-rank-pages/#ch1 | how-search-engines-rank-pages |
| 线程交错：为什么并发的错误难复现 / Thread interleavings: why race bugs are hard to reproduce | ../computing/systems/why-concurrent-programs-break/#ch1 | why-concurrent-programs-break |
| token 与 BPE 分词 / Tokens and BPE tokenization | ../computing/ml/how-a-chatbot-writes/#ch1 | how-a-chatbot-writes |
| 图灵机：纸带、读写头和一张有限的规则表 / The Turing machine: a tape, a head and a finite rule table | ../computing/foundations/what-computers-cannot-compute/#ch1 | what-computers-cannot-compute |
| 人工神经元与感知机 / The artificial neuron and the perceptron | ../computing/ml/what-a-neural-network-is/#ch2 | what-a-neural-network-is |
| CMOS 反相器：一上一下，总有一边断开 / The CMOS inverter: one above, one below, one always off | ../computing/foundations/how-a-transistor-becomes-a-gate/#ch3 | how-a-transistor-becomes-a-gate |
| 联合索引、最左前缀与覆盖索引 / Composite indexes, the leftmost prefix and covering indexes | ../computing/systems/how-data-is-found-on-disk/#ch4 | how-data-is-found-on-disk |
| 十六进制：四个位一个字 / Hexadecimal: one digit per four bits | ../computing/foundations/how-everything-becomes-bits/#ch2 | how-everything-becomes-bits |
| 隔离级别与五种并发异常 / Isolation levels and the five concurrency anomalies | ../computing/systems/how-a-database-keeps-its-promises/#ch2 | how-a-database-keeps-its-promises |
| 互斥锁与临界区 / Mutexes and critical sections | ../computing/systems/why-concurrent-programs-break/#ch2 | why-concurrent-programs-break |
| 与非门的通用性 / NAND Is Universal | ../computing/systems/switches-that-compute/#ch2 | switches-that-compute |
| 预测下一个 token（二元模型） / Predicting the next token (bigram model) | ../computing/ml/how-a-chatbot-writes/#ch2 | how-a-chatbot-writes |
| 调度的两把尺子：周转时间与响应时间 / Two yardsticks for a scheduler: turnaround and response time | ../computing/systems/how-an-os-shares-a-cpu/#ch2 | how-an-os-shares-a-cpu |
| 积之和：任何真值表都能变成电路 / Sum of products: any truth table becomes a circuit | ../computing/foundations/from-truth-tables-to-an-alu/#ch2 | from-truth-tables-to-an-alu |
| 通用图灵机与丘奇–图灵论题 / The universal Turing machine and the Church–Turing thesis | ../computing/foundations/what-computers-cannot-compute/#ch3 | what-computers-cannot-compute |
| 网页怎样被发现、抓取和收录 / How pages are found, crawled and indexed | ../computing/software/how-search-engines-rank-pages/#ch2 | how-search-engines-rank-pages |
| 二进制计数 / Counting in Binary | ../computing/systems/switches-that-compute/#ch3 | switches-that-compute |
| 字符编码与乱码：从 ASCII、GBK 到锟斤拷 / Character encodings and mojibake: ASCII, GBK and garbled text | ../computing/foundations/how-everything-becomes-bits/#ch4 | how-everything-becomes-bits |
| 条件变量与信号量 / Condition variables and semaphores | ../computing/systems/why-concurrent-programs-break/#ch3 | why-concurrent-programs-break |
| 对角线法：程序可数，函数不可数 / The diagonal argument: programs are countable, functions are not | ../computing/foundations/what-computers-cannot-compute/#ch5 | what-computers-cannot-compute |
| 隐藏层与激活函数 / Hidden layers and activation functions | ../computing/ml/what-a-neural-network-is/#ch3 | what-a-neural-network-is |
| 倒排索引 / The inverted index | ../computing/software/how-search-engines-rank-pages/#ch4 | how-search-engines-rank-pages |
| 卡诺图：把相邻的 1 圈在一起 / Karnaugh maps: circling neighbouring 1s | ../computing/foundations/from-truth-tables-to-an-alu/#ch3 | from-truth-tables-to-an-alu |
| 逻辑电平的恢复：为什么数字电路能串几十亿级 / Logic-level restoration: why digital circuits can chain billions of stages | ../computing/foundations/how-a-transistor-becomes-a-gate/#ch4 | how-a-transistor-becomes-a-gate |
| LSM 树：攒成一批，顺序写下，后台合并 / LSM trees: batch in memory, write in order, merge later | ../computing/systems/how-data-is-found-on-disk/#ch5 | how-data-is-found-on-disk |
| 多级反馈队列：用过去猜未来 / The multilevel feedback queue: guessing the future from the past | ../computing/systems/how-an-os-shares-a-cpu/#ch4 | how-an-os-shares-a-cpu |
| n 元模型与数据稀疏 / n-gram models and data sparsity | ../computing/ml/how-a-chatbot-writes/#ch3 | how-a-chatbot-writes |
| 可串行化、冲突图与两阶段锁 / Serializability, the conflict graph and two-phase locking | ../computing/systems/how-a-database-keeps-its-promises/#ch3 | how-a-database-keeps-its-promises |
| 布隆过滤器：不读盘就知道这里没有 / Bloom filters: knowing a key is absent without looking | ../computing/systems/how-data-is-found-on-disk/#ch6 | how-data-is-found-on-disk |
| BM25：给词打分 / BM25: scoring by words | ../computing/software/how-search-engines-rank-pages/#ch5 | how-search-engines-rank-pages |
| 上拉网络与下拉网络：CMOS 门的对偶结构 / Pull-up and pull-down networks: the dual structure of a CMOS gate | ../computing/foundations/how-a-transistor-becomes-a-gate/#ch5 | how-a-transistor-becomes-a-gate |
| 死锁：四个必要条件与锁排序 / Deadlock: four conditions and lock ordering | ../computing/systems/why-concurrent-programs-break/#ch4 | why-concurrent-programs-break |
| 译码器与查找表：改数据就改了电路 / Decoders and lookup tables: change the data, change the circuit | ../computing/foundations/from-truth-tables-to-an-alu/#ch4 | from-truth-tables-to-an-alu |
| 停机问题与忙碌海狸 / The halting problem and the busy beaver | ../computing/foundations/what-computers-cannot-compute/#ch6 | what-computers-cannot-compute |
| 按份额分：彩票、步长与虚拟运行时间 / Proportional share: lottery, stride and virtual runtime | ../computing/systems/how-an-os-shares-a-cpu/#ch5 | how-an-os-shares-a-cpu |
| 加法器与进位链 / Adders and the Carry Chain | ../computing/systems/switches-that-compute/#ch4 | switches-that-compute |
| 多版本、快照隔离与写偏斜 / Multiversioning, snapshot isolation and write skew | ../computing/systems/how-a-database-keeps-its-promises/#ch5 | how-a-database-keeps-its-promises |
| Unicode 和 UTF-8：码点不是字节 / Unicode and UTF-8: code points are not bytes | ../computing/foundations/how-everything-becomes-bits/#ch5 | how-everything-becomes-bits |
| 万能近似定理 / The universal approximation theorem | ../computing/ml/what-a-neural-network-is/#ch4 | what-a-neural-network-is |
| 词向量：把词变成一串数 / Word vectors: words as lists of numbers | ../computing/ml/how-a-chatbot-writes/#ch4 | how-a-chatbot-writes |
| 一个注意力头怎么算 / How one attention head computes | ../computing/ml/how-a-chatbot-writes/#ch5 | how-a-chatbot-writes |
| 位图、通道和位深：图和声音怎样变成一串数 / Bitmaps, channels and bit depth: pictures and sounds as numbers | ../computing/foundations/how-everything-becomes-bits/#ch6 | how-everything-becomes-bits |
| 超前进位：让进位提前算出来 / Carry-lookahead: working out the carry early | ../computing/foundations/from-truth-tables-to-an-alu/#ch5 | from-truth-tables-to-an-alu |
| 门为什么要等：负载电容、扇出和环形振荡器 / Why a gate takes time: load capacitance, fan-out and the ring oscillator | ../computing/foundations/how-a-transistor-becomes-a-gate/#ch6 | how-a-transistor-becomes-a-gate |
| 无锁编程、CAS 循环与 ABA 问题 / Lock-free programming, the CAS loop and the ABA problem | ../computing/systems/why-concurrent-programs-break/#ch5 | why-concurrent-programs-break |
| 优先级反转与优先级继承 / Priority inversion and priority inheritance | ../computing/systems/how-an-os-shares-a-cpu/#ch6 | how-an-os-shares-a-cpu |
| 莱斯定理：程序行为的问题都不可判定 / Rice's theorem: questions about program behaviour are undecidable | ../computing/foundations/what-computers-cannot-compute/#ch7 | what-computers-cannot-compute |
| 读放大、写放大、空间放大不能三样都要 / Read, write and space amplification: you cannot have all three | ../computing/systems/how-data-is-found-on-disk/#ch7 | how-data-is-found-on-disk |
| 按意思匹配：语义搜索 / Matching by meaning: semantic search | ../computing/software/how-search-engines-rank-pages/#ch6 | how-search-engines-rank-pages |
| softmax 与损失函数 / Softmax and the loss function | ../computing/ml/what-a-neural-network-is/#ch5 | what-a-neural-network-is |
| 补码与溢出 / Two's Complement and Overflow | ../computing/systems/switches-that-compute/#ch5 | switches-that-compute |
| 预写日志与崩溃恢复（ARIES 的想法） / Write-ahead logging and crash recovery (the ARIES idea) | ../computing/systems/how-a-database-keeps-its-promises/#ch6 | how-a-database-keeps-its-promises |
| 同一串位，不同读法：类型、文件头和魔数 / The same bits, read different ways: types, headers and magic numbers | ../computing/foundations/how-everything-becomes-bits/#ch8 | how-everything-becomes-bits |
| 点击率随排名位置下降 / How clicks fall with search position | ../computing/software/how-search-engines-rank-pages/#ch9 | how-search-engines-rank-pages |
| 逻辑晶体管的前沿（2026 年 12 月） / The frontier of logic transistors (December 2026) | ../computing/foundations/how-a-transistor-becomes-a-gate/#ch9 | how-a-transistor-becomes-a-gate |
| 可计算性的前沿（2026 年 12 月） / The computability frontier (December 2026) | ../computing/foundations/what-computers-cannot-compute/#ch10 | what-computers-cannot-compute |
| 锁存器与亚稳态 / Latches and Metastability | ../computing/systems/switches-that-compute/#ch6 | switches-that-compute |
| 学出来的特征与表示 / Learned features and representations | ../computing/ml/what-a-neural-network-is/#ch7 | what-a-neural-network-is |
| 消息传递：通道、actor 与 async/await / Message passing: channels, actors and async/await | ../computing/systems/why-concurrent-programs-break/#ch7 | why-concurrent-programs-break |
| 调度的前沿：EEVDF、sched_ext 与大小核 / The scheduling frontier: EEVDF, sched_ext and hybrid cores | ../computing/systems/how-an-os-shares-a-cpu/#ch9 | how-an-os-shares-a-cpu |
| 移位相加：电路怎么做乘法 / Shift and add: how circuits multiply | ../computing/foundations/from-truth-tables-to-an-alu/#ch6 | from-truth-tables-to-an-alu |
| 存储引擎的前沿：学习型索引、向量索引、对象存储 / Storage engine frontier: learned indexes, vector indexes, object storage | ../computing/systems/how-data-is-found-on-disk/#ch10 | how-data-is-found-on-disk |
| 采样温度、top-k 与 top-p / Sampling temperature, top-k and top-p | ../computing/ml/how-a-chatbot-writes/#ch6 | how-a-chatbot-writes |
| 事务的前沿：确定性数据库、同步时钟与分布式 SQL / Transaction frontier: deterministic databases, synchronized clocks, distributed SQL | ../computing/systems/how-a-database-keeps-its-promises/#ch10 | how-a-database-keeps-its-promises |
| AI 答案与零点击搜索（2026） / AI answers and zero-click search (2026) | ../computing/software/how-search-engines-rank-pages/#ch10 | how-search-engines-rank-pages |
| 时钟、触发器与计数器 / Clocks, Flip-Flops and Counters | ../computing/systems/switches-that-compute/#ch7 | switches-that-compute |
| 并发编程的前沿（2026） / The frontier of concurrent programming (2026) | ../computing/systems/why-concurrent-programs-break/#ch9 | why-concurrent-programs-break |
| 编码的前沿（2026 年 12 月） / The frontier of encoding (December 2026) | ../computing/foundations/how-everything-becomes-bits/#ch10 | how-everything-becomes-bits |
| 逻辑综合与 AI 设计电路的前沿（2026 年 12 月） / The frontier of logic synthesis and AI-designed circuits (December 2026) | ../computing/foundations/from-truth-tables-to-an-alu/#ch9 | from-truth-tables-to-an-alu |
| 神经网络的前沿（2026）：规模改变了什么 / The frontier of neural networks (2026): what scale changed | ../computing/ml/what-a-neural-network-is/#ch10 | what-a-neural-network-is |
| 训练：用梯度下降压低交叉熵 / Training: gradient descent on cross-entropy | ../computing/ml/how-a-chatbot-writes/#ch7 | how-a-chatbot-writes |
| 一次一个 token 的生成循环与规模 / The token-by-token loop, and scale | ../computing/ml/how-a-chatbot-writes/#ch8 | how-a-chatbot-writes |
| 多路选择器与 ALU / Multiplexers and the ALU | ../computing/systems/switches-that-compute/#ch8 | switches-that-compute |
| 存储程序与取指执行 / Stored Programs and Fetch–Execute | ../computing/systems/switches-that-compute/#ch9 | switches-that-compute |
| 带着三个问题用聊天 AI / Three questions to bring to a chatbot | ../computing/ml/how-a-chatbot-writes/#ch9 | how-a-chatbot-writes |
| 浮点数为什么不精确 / Why Floating Point Is Inexact | ../computing/systems/switches-that-compute/#ch10 | switches-that-compute |
| 真实处理器：规模而非新原理 / Real Processors: Scale, Not New Principles | ../computing/systems/switches-that-compute/#ch11 | switches-that-compute |
| 大 O 记号 · 增长的形状 / Big O notation · the shape of growth | ../computing/algorithms/sorting/#step4 | sorting#step4 |
| 二分查找 / Binary search | ../computing/algorithms/binary-search/#step0 | binary-search#step0 |
| 块设备、扇区与 LBA（512e / 4Kn） / Block devices, sectors and LBA (512e / 4Kn) | ../computing/systems/what-a-drive-is-made-of/#ch1 | what-a-drive-is-made-of |
| 块、文件与对象存储：NAS 和 SAN 的分别 / Block, file and object storage: how NAS and SAN differ | ../computing/systems/storage-over-a-network/#ch1 | storage-over-a-network |
| 缓存一致性问题：两份缓存，一份旧了 / The coherence problem: two caches, one stale copy | ../computing/systems/how-cores-share-memory/#ch1 | how-cores-share-memory |
| 为什么要缓存，为什么不止一级 / Why caches, and why more than one level | ../computing/systems/how-cpu-caches-work/#ch1 | how-cpu-caches-work |
| Chromium 多进程渲染地图与 RenderingNG 管线 / Chromium multi-process map & RenderingNG pipeline | ../computing/software/how-chromium-renders-a-web-page/#ch1 | how-chromium-renders-a-web-page |
| CNN 特征图 / CNN feature maps | ../computing/ml/cnn-feature-maps/#step0 | cnn-feature-maps#step0 |
| 容器不是虚拟机：共享内核的受限进程 / Containers are constrained host processes, not VMs | ../computing/software/how-containers-isolate-a-process/#ch1 | how-containers-isolate-a-process |
| 复制还是共享：零拷贝的吸引力 / Copy or share: why zero-copy appeals | ../computing/systems/coherent-interconnects/#ch1 | coherent-interconnects |
| 一个比特是一只会漏的电容：DRAM 刷新 / A bit is a leaking capacitor: DRAM refresh | ../computing/systems/how-memory-talks/#ch1 | how-memory-talks |
| 帧缓冲：一帧就是一块内存 / The framebuffer: a frame is a block of memory | ../computing/systems/how-pixels-reach-a-screen/#ch1 | how-pixels-reach-a-screen |
| 生成就是抽样：维数灾难 / Generation is sampling: the curse of dimension | ../computing/ml/noise-into-pictures/#ch1 | noise-into-pictures |
| .git 目录的四个区与 Git 工作流程 / The four regions of a Git repository | ../computing/software/how-git-stores-history/#ch1 | how-git-stores-history |
| 两种花晶体管的办法：缓存，还是更多线程 / Two ways to spend transistors: caches or more threads | ../computing/systems/how-a-gpu-computes/#ch1 | how-a-gpu-computes |
| 图算法 / Graph algorithms | ../computing/algorithms/graph-algorithms/#step1 | graph-algorithms#step1 |
| 图形渲染管线 · 从坐标到像素 / The graphics pipeline · from coordinates to pixels | ../computing/graphics/computer-graphics/#step0 | computer-graphics#step0 |
| 哈希链：改一页，后面每一页都要重做 / Hash chains: change one page and every later page must be redone | ../computing/systems/how-a-blockchain-agrees/#ch1 | how-a-blockchain-agrees |
| 哈希 / Hashing | ../computing/algorithms/hashing/#step0 | hashing#step0 |
| Cookie 与会话：无状态 HTTP 上的登录状态 / Cookies and sessions: login state on stateless HTTP | ../computing/software/how-web-login-works/#ch2 | how-web-login-works |
| 混合加密容器与 PKCS#7 填充 / Hybrid Encrypted Container & PKCS#7 Padding | ../computing/systems/how-to-crack-an-encrypted-image/#ch1 | how-to-crack-an-encrypted-image |
| 浮点数的三段位：符号、指数、尾数 / The three fields of a float: sign, exponent, significand | ../computing/systems/how-a-cpu-does-math/#ch1 | how-a-cpu-does-math |
| 指令集架构：软件和硬件之间的合同 / The ISA: a contract between software and hardware | ../computing/systems/how-a-cpu-runs-a-program/#ch1 | how-a-cpu-runs-a-program |
| Kubernetes 声明式对象：spec、status 与 resourceVersion / Kubernetes declarative objects: spec, status and resourceVersion | ../computing/software/how-kubernetes-keeps-a-cluster-running/#ch1 | how-kubernetes-keeps-a-cluster-running |
| Kafka 分区日志、segment 文件与稀疏索引 / Kafka partition logs, segment files & the sparse index | ../computing/software/how-kafka-stores-a-stream/#ch2 | how-kafka-stores-a-stream |
| 密钥分发问题 / The key-distribution problem | ../computing/systems/a-secret-in-public/#ch1 | a-secret-in-public |
| KV Cache 与固定大小状态 / KV Cache vs Fixed-Size Recurrent State | ../computing/ml/how-hybrid-attention-remembers/#ch1 | how-hybrid-attention-remembers |
| 延迟与带宽 / Latency & bandwidth | ../computing/systems/tcp-congestion/#step1 | tcp-congestion#step1 |
| LLVM 三段式架构与不透明指针 IR / LLVM 3-phase architecture & opaque-pointer IR | ../computing/software/how-llvm-compiles-your-code/#ch1 | how-llvm-compiles-your-code |
| 为什么猜错越来越贵 / Why a wrong guess costs more on a wide core | ../computing/systems/how-a-cpu-guesses-ahead/#ch1 | how-a-cpu-guesses-ahead |
| C10K 问题与 Nginx 440 字节连接槽 / C10K problem & Nginx 440-byte connection slots | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch1 | how-nginx-handles-ten-thousand-connections |
| 网卡里有什么：物理层、MAC、队列和 DMA / Inside a network card: PHY, MAC, queues and DMA | ../computing/systems/how-a-nic-moves-packets/#ch1 | how-a-nic-moves-packets |
| NVMe 与存储协议开销转移 / NVMe and Shifting Storage Bottlenecks | ../computing/systems/why-nvme-is-fast/#ch1 | why-nvme-is-fast |
| PCIe 的拓扑：根复合体、交换芯片和端点组成的树 / PCIe Topology: a Tree of Root Complex, Switches and Endpoints | ../computing/systems/how-pcie-works/#ch1 | how-pcie-works |
| PostgreSQL 查询流水线与火山执行器 / PostgreSQL Query Pipeline & Volcano Executor | ../computing/software/how-postgresql-runs-a-query/#ch1 | how-postgresql-runs-a-query |
| 流水线与访存停顿 / Pipeline Stalls from Memory Latency | ../computing/systems/why-compute-waits-for-memory/#ch1 | why-compute-waits-for-memory |
| 供电链：从插座到晶粒一路降压 / The power-delivery chain: stepping down from the wall to the die | ../computing/systems/how-power-reaches-the-cpu/#ch1 | how-power-reaches-the-cpu |
| 上电时序：PWR_OK 之前 CPU 一直在复位里 / Power sequencing: the CPU stays in reset until PWR_OK | ../computing/systems/how-a-computer-boots/#ch1 | how-a-computer-boots |
| 预训练数据：抓取、过滤、去重与配比 / Pretraining data: crawling, filtering, deduplication and mixing | ../computing/ml/how-pretraining-works/#ch1 | how-pretraining-works |
| 特权级：CPU 每条指令都查「你现在是谁」 / Privilege levels: the CPU checks who you are on every instruction | ../computing/systems/how-the-os-talks-to-hardware/#ch1 | how-the-os-talks-to-hardware |
| 伪终端、行规程与挂断信号 / Pseudo-terminals, the line discipline and the hangup signal | ../computing/software/how-tmux-keeps-sessions-alive/#ch2 | how-tmux-keeps-sessions-alive |
| 一个量子比特：两个复数 / One qubit: two complex numbers | ../computing/quantum/what-quantum-computers-do/#ch1 | what-quantum-computers-do |
| 副本与 quorum · 一致性和可用性的取舍 / Replicas & quorums · consistency vs availability | ../computing/systems/distributed-systems/#step0 | distributed-systems#step0 |
| Render 与 Commit 两阶段更新 / Two-phase Render and Commit | ../computing/software/how-react-updates-the-dom/#ch1 | how-react-updates-the-dom |
| Redis 单线程事件循环与锁竞争 / Redis single-threaded event loop & lock avoidance | ../computing/software/how-redis-answers-in-microseconds/#ch1 | how-redis-answers-in-microseconds |
| 机械臂运动学 · 从关节角到末端 / Robot-arm kinematics · from joint angles to the hand | ../computing/graphics/robot-kinematics/#step0 | robot-kinematics#step0 |
| SAS 的分层：SCSI 命令、SSP/STP/SMP 与物理层 / SAS Layers: SCSI Commands, SSP/STP/SMP and the Phy | ../computing/systems/how-sas-works/#ch1 | how-sas-works |
| SATA、ATA 命令集与 AHCI 的分层 / SATA Layers: Wire, ATA Commands and AHCI | ../computing/systems/how-sata-works/#ch1 | how-sata-works |
| 共享总线：PCI 的仲裁、复用和时间账 / The Shared Bus: PCI Arbitration, Multiplexing and Its Time Budget | ../computing/systems/how-a-computer-is-wired/#ch1 | how-a-computer-is-wired |
| 排序算法 · 冒泡、归并与快排 / Sorting algorithms · bubble, merge and quicksort | ../computing/algorithms/sorting/#step2 | sorting#step2 |
| SQLite 文件格式：100 字节文件头与页 / SQLite file format: the 100-byte header and pages | ../computing/software/how-sqlite-fits-a-database-in-one-file/#ch2 | how-sqlite-fits-a-database-in-one-file |
| TCP 拥塞控制 · 试探与退让 / TCP congestion control · probe and back off | ../computing/systems/tcp-congestion/#step4 | tcp-congestion#step4 |
| renderer.render() 每一帧做什么 / What renderer.render() does each frame | ../computing/software/how-threejs-draws-a-scene/#ch1 | how-threejs-draws-a-scene |
| Transformer 的一层 / The transformer block | ../computing/ml/what-a-frontier-model-takes/#ch1 | what-a-frontier-model-takes |
| 两将军问题与 FLP 不可能性 / Two Generals and FLP Impossibility | ../computing/systems/how-machines-agree/#ch2 | how-machines-agree |
| USB-C 的 24 根针和 CC 线 / The 24 Pins of USB-C and the CC Line | ../computing/systems/how-thunderbolt-works/#ch1 | how-thunderbolt-works |
| USB 存储在协议地图上的位置：两段协议和一颗桥接芯片 / Where USB Storage Sits: Two Stacks and a Bridge Chip | ../computing/systems/how-usb-drives-talk/#ch1 | how-usb-drives-talk |
| V8 四级执行管线与懒解析 / V8 4-tier execution pipeline & lazy parsing | ../computing/software/how-v8-runs-javascript/#ch1 | how-v8-runs-javascript |
| 为什么要虚拟地址 / Why virtual addresses | ../computing/systems/how-virtual-memory-works/#ch1 | how-virtual-memory-works |
| 为什么并行总线跑不快：负载、反射波和时钟 / Why a Parallel Bus Can't Go Fast: Loading, Reflected Waves and the Clock | ../computing/systems/how-a-computer-is-wired/#ch2 | how-a-computer-is-wired |
| 一个地址怎么被拆开 / How an address is split | ../computing/systems/how-cpu-caches-work/#ch2 | how-cpu-caches-work |
| HTML 字节流解析、CSSOM 阻塞与预加载扫描 / HTML byte stream parsing, CSSOM blocking & preload scanner | ../computing/software/how-chromium-renders-a-web-page/#ch2 | how-chromium-renders-a-web-page |
| 一致性的两条规矩：单写多读与数据值 / Two invariants: single writer, multiple readers, and data value | ../computing/systems/how-cores-share-memory/#ch2 | how-cores-share-memory |
| 一致性跨过一根线：家代理 / Coherence across a link: the home agent | ../computing/systems/coherent-interconnects/#ch2 | coherent-interconnects |
| OCI 镜像层与 ChainID 去重 / OCI image layers and ChainID deduplication | ../computing/software/how-containers-isolate-a-process/#ch2 | how-containers-isolate-a-process |
| 网格、线程块、线程束：一张图怎么拆给两百万个线程 / Grid, block, warp: splitting an image across two million threads | ../computing/systems/how-a-gpu-computes/#ch2 | how-a-gpu-computes |
| bank、行、列与地址切分 / Banks, rows, columns and address mapping | ../computing/systems/how-memory-talks/#ch2 | how-memory-talks |
| 动态功耗：功率随电压平方走 / Dynamic power: power goes with voltage squared | ../computing/systems/how-power-reaches-the-cpu/#ch2 | how-power-reaches-the-cpu |
| 一帧以太网，和线速下每个包的时间 / One Ethernet frame, and the time per packet at line rate | ../computing/systems/how-a-nic-moves-packets/#ch2 | how-a-nic-moves-packets |
| 前向加噪过程 / The forward (noising) process | ../computing/ml/noise-into-pictures/#ch2 | noise-into-pictures |
| Git Blob 对象与内容寻址哈希 / Git blob objects and content addressing | ../computing/software/how-git-stores-history/#ch2 | how-git-stores-history |
| 机械硬盘：寻道、转动等待与外圈更快 / Hard disks: seek, rotational latency and faster outer tracks | ../computing/systems/what-a-drive-is-made-of/#ch2 | what-a-drive-is-made-of |
| 归纳头 / Induction heads | ../computing/ml/what-a-frontier-model-takes/#ch1 | what-a-frontier-model-takes |
| Kubernetes 控制器与调和循环 / Kubernetes controllers and the reconcile loop | ../computing/software/how-kubernetes-keeps-a-cluster-running/#ch3 | how-kubernetes-keeps-a-cluster-running |
| Kafka 生产者攒批与 Record Batch v2 / Kafka producer batching & the v2 record batch | ../computing/software/how-kafka-stores-a-stream/#ch3 | how-kafka-stores-a-stream |
| 线性注意力的矩阵结合律 / Linear Attention via Matrix Associativity | ../computing/ml/how-hybrid-attention-remembers/#ch2 | how-hybrid-attention-remembers |
| -O0 为什么把变量先放栈上（alloca） / Why -O0 puts local variables on the stack (alloca) | ../computing/software/how-llvm-compiles-your-code/#ch2 | how-llvm-compiles-your-code |
| 振幅相互抵消：马赫–曾德尔干涉仪 / Amplitudes cancel: the Mach–Zehnder interferometer | ../computing/quantum/what-quantum-computers-do/#ch2 | what-quantum-computers-do |
| 存储层级与缓存命中 / Memory Latency Hierarchy and Cache Locality | ../computing/systems/why-compute-waits-for-memory/#ch2 | why-compute-waits-for-memory |
| 默克尔树与默克尔证明 / Merkle trees and Merkle proofs | ../computing/systems/how-a-blockchain-agrees/#ch2 | how-a-blockchain-agrees |
| 模运算与有限域 / Modular arithmetic and finite fields | ../computing/systems/a-secret-in-public/#mod | a-secret-in-public |
| NAS 的文件协议：NFS、SMB 与小文件的往返 / NAS file protocols: NFS, SMB and small-file round trips | ../computing/systems/storage-over-a-network/#ch2 | storage-over-a-network |
| Master–Worker 与零停机热重载 / Master–Worker architecture & zero-downtime reload | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch2 | how-nginx-handles-ten-thousand-connections |
| PCIe 多车道与队列深度 / PCIe Lanes and Little's Law in Storage | ../computing/systems/why-nvme-is-fast/#ch2 | why-nvme-is-fast |
| 页、偏移和多级页表 / Pages, offsets and multi-level page tables | ../computing/systems/how-virtual-memory-works/#ch2 | how-virtual-memory-works |
| 并行 ATA 为什么跑不快：时序预算与线间偏斜 / Why Parallel ATA Topped Out: Timing Budget and Skew | ../computing/systems/how-sata-works/#ch2 | how-sata-works |
| 密码存储：加盐与慢哈希 / Password storage: salts and slow hashes | ../computing/software/how-web-login-works/#ch3 | how-web-login-works |
| PCIe 通道与代：x16、x4 和每代的速率 / PCIe Lanes and Generations: x16, x4 and the Rate of Each Generation | ../computing/systems/how-pcie-works/#ch2 | how-pcie-works |
| PostgreSQL 代价优化器与扫描路径选择 / PostgreSQL Cost-Based Planner & Scan Crossover | ../computing/software/how-postgresql-runs-a-query/#ch2 | how-postgresql-runs-a-query |
| 像素时钟与消隐：按真实时序表算 / Pixel clock and blanking, from real timing tables | ../computing/systems/how-pixels-reach-a-screen/#ch2 | how-pixels-reach-a-screen |
| 预测即压缩：为什么猜下一个词会学到知识 / Prediction is compression: why next-token prediction learns knowledge | ../computing/ml/how-pretraining-works/#ch3 | how-pretraining-works |
| 多数派交集与 Paxos 两阶段 / Majority Intersection and Paxos | ../computing/systems/how-machines-agree/#ch3 | how-machines-agree |
| JSX 与 React Element 对象 / JSX and React Element objects | ../computing/software/how-react-updates-the-dom/#ch2 | how-react-updates-the-dom |
| RESP 协议与管道（Pipelining） / RESP wire framing & pipelining | ../computing/software/how-redis-answers-in-microseconds/#ch2 | how-redis-answers-in-microseconds |
| 复位向量：第一条指令在 0xFFFFFFF0 / The reset vector: the first instruction at 0xFFFFFFF0 | ../computing/systems/how-a-computer-boots/#ch2 | how-a-computer-boots |
| RISC-V 的寄存器和六种指令格式 / RISC-V registers and the six instruction formats | ../computing/systems/how-a-cpu-runs-a-program/#ch2 | how-a-cpu-runs-a-program |
| 场景图与世界矩阵 / The scene graph and world matrices | ../computing/software/how-threejs-draws-a-scene/#ch2 | how-threejs-draws-a-scene |
| SCSI 命令块 CDB、LUN 与标签队列 / The SCSI CDB, LUNs and Tagged Queuing | ../computing/systems/how-sas-works/#ch2 | how-sas-works |
| SQLite B 树页：cell、varint、serial type 与页分裂 / SQLite B-tree pages: cells, varints, serial types and splits | ../computing/software/how-sqlite-fits-a-database-in-one-file/#ch4 | how-sqlite-fits-a-database-in-one-file |
| 系统调用：程序故意触发的一次异常 / The system call: an exception the program raises on purpose | ../computing/systems/how-the-os-talks-to-hardware/#ch2 | how-the-os-talks-to-hardware |
| tmux 的服务器与客户端：守护进程、Unix 套接字与终端交接 / tmux server and client: a daemon, a Unix socket and a handed-over terminal | ../computing/software/how-tmux-keeps-sessions-alive/#ch4 | how-tmux-keeps-sessions-alive |
| 1 位与 2 位饱和计数器、排序数组为什么快 / 1-bit and 2-bit counters; why the sorted array is faster | ../computing/systems/how-a-cpu-guesses-ahead/#ch2 | how-a-cpu-guesses-ahead |
| ulp：浮点数的格子越往外越稀 / ulp: floats get sparser as they grow | ../computing/systems/how-a-cpu-does-math/#ch2 | how-a-cpu-does-math |
| USB 由主机调度：微帧与批量传输上限 / USB Is Host-Scheduled: Microframes and the Bulk Ceiling | ../computing/systems/how-usb-drives-talk/#ch2 | how-usb-drives-talk |
| USB4 路由器与隧道：4 字节包头 / USB4 Routers and Tunnels: the 4-Byte Header | ../computing/systems/how-thunderbolt-works/#ch2 | how-thunderbolt-works |
| 指针标签、Smi 与指针压缩 / Pointer tagging, Smi & pointer compression | ../computing/software/how-v8-runs-javascript/#ch2 | how-v8-runs-javascript |
| 异或自反性与魔数反推 / XOR Involution & Trailer Key Recovery | ../computing/systems/how-to-crack-an-encrypted-image/#ch2 | how-to-crack-an-encrypted-image |
| 8b/10b 编码与逗号码 / 8b/10b Encoding and the Comma | ../computing/systems/how-sata-works/#ch3 | how-sata-works |
| 几何体：顶点、索引和字节 / Geometry: vertices, indices and bytes | ../computing/software/how-threejs-draws-a-scene/#ch3 | how-threejs-draws-a-scene |
| 相联度与三种缺失 / Associativity and the three kinds of miss | ../computing/systems/how-cpu-caches-work/#ch3 | how-cpu-caches-work |
| 矩阵分块与时间局部性 / Loop Tiling and Temporal Locality | ../computing/systems/why-compute-waits-for-memory/#ch3 | why-compute-waits-for-memory |
| 从右向左选择器匹配、SelectorFilter 与失效集 / Right-to-left selector matching, SelectorFilter & InvalidationSet | ../computing/software/how-chromium-renders-a-web-page/#ch3 | how-chromium-renders-a-web-page |
| 把一个循环翻译成机器码 / Hand-compiling a loop to machine code | ../computing/systems/how-a-cpu-runs-a-program/#ch3 | how-a-cpu-runs-a-program |
| OverlayFS 的 Copy-Up 与白化删除 / OverlayFS copy-up and whiteout deletion | ../computing/software/how-containers-isolate-a-process/#ch3 | how-containers-isolate-a-process |
| CXL 的三种协议和数据帧 / CXL's three protocols and flits | ../computing/systems/coherent-interconnects/#ch3 | coherent-interconnects |
| 把训练铺开：学习率衰减、损失尖峰与三种并行 / Training at scale: learning-rate decay, loss spikes and three kinds of parallelism | ../computing/ml/how-pretraining-works/#ch4 | how-pretraining-works |
| 五个命令和时序：行命中、未命中、冲突 / Five commands and their timings: row hit, miss and conflict | ../computing/systems/how-memory-talks/#ch3 | how-memory-talks |
| AES-ECB 与 CBC 的密文指纹 / AES-ECB vs CBC Ciphertext Fingerprints | ../computing/systems/how-to-crack-an-encrypted-image/#ch3 | how-to-crack-an-encrypted-image |
| 纠缠与 CHSH 游戏 / Entanglement and the CHSH game | ../computing/quantum/what-quantum-computers-do/#ch3 | what-quantum-computers-do |
| 快权重联想记忆与容量上限 / Fast-Weight Memory & Rank Capacity | ../computing/ml/how-hybrid-attention-remembers/#ch3 | how-hybrid-attention-remembers |
| Git Tree 快照与 Merkle 子树共享 / Git tree snapshots and Merkle subtree sharing | ../computing/software/how-git-stores-history/#ch3 | how-git-stores-history |
| 全局历史与 gshare / Global history and gshare | ../computing/systems/how-a-cpu-guesses-ahead/#ch3 | how-a-cpu-guesses-ahead |
| iSCSI：SCSI 命令走 TCP，写要等 R2T / iSCSI: SCSI commands over TCP, writes wait for R2T | ../computing/systems/storage-over-a-network/#ch3 | storage-over-a-network |
| Kubernetes 调度器：筛选、打分与绑定 / Kubernetes scheduler: filter, score and bind | ../computing/software/how-kubernetes-keeps-a-cluster-running/#ch5 | how-kubernetes-keeps-a-cluster-running |
| Kafka 为什么快：顺序写、页缓存与 sendfile / Why Kafka is fast: sequential writes, the page cache & sendfile | ../computing/software/how-kafka-stores-a-stream/#ch4 | how-kafka-stores-a-stream |
| 静态单赋值（SSA）与 mem2reg 的 phi 节点 / Static Single Assignment (SSA) & mem2reg phi nodes | ../computing/software/how-llvm-compiles-your-code/#ch3 | how-llvm-compiles-your-code |
| Nginx epoll 事件循环、惊群与 SO_REUSEPORT / Nginx epoll loop, thundering herd & SO_REUSEPORT | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch3 | how-nginx-handles-ten-thousand-connections |
| 北桥与南桥：前端总线、AGP 和汇合点 / Northbridge and Southbridge: the Front-Side Bus, AGP and the Meeting Point | ../computing/systems/how-a-computer-is-wired/#ch3 | how-a-computer-is-wired |
| 64K 并行队列与无锁扩展 / 64K Parallel Queues and Lock-Free Scaling | ../computing/systems/why-nvme-is-fast/#ch3 | why-nvme-is-fast |
| OAuth 2.0 与 OpenID Connect 授权码流程（state 与 PKCE） / OAuth 2.0 and OpenID Connect authorization-code flow (state and PKCE) | ../computing/software/how-web-login-works/#ch5 | how-web-login-works |
| 单向函数与离散对数 / One-way functions and the discrete logarithm | ../computing/systems/a-secret-in-public/#ch2 | a-secret-in-public |
| TLP：PCIe 上的包和包头 / TLPs: the Packets and Headers of PCIe | ../computing/systems/how-pcie-works/#ch3 | how-pcie-works |
| 8 KiB 分槽页与 HOT 同页更新 / 8 KiB Slotted Pages & HOT Updates | ../computing/software/how-postgresql-runs-a-query/#ch3 | how-postgresql-runs-a-query |
| 工作量证明、出块间隔与难度调整 / Proof of work, block intervals and difficulty adjustment | ../computing/systems/how-a-blockchain-agrees/#ch3 | how-a-blockchain-agrees |
| 电源效率与 80 PLUS / PSU efficiency and 80 PLUS | ../computing/systems/how-power-reaches-the-cpu/#ch3 | how-power-reaches-the-cpu |
| Raft：任期选主、日志复制与图 8 提交规则 / Raft: Leader Election, Log Replication, and Figure 8 | ../computing/systems/how-machines-agree/#ch4 | how-machines-agree |
| Fiber 链表与双缓冲架构 / Fiber linked list and double buffering | ../computing/software/how-react-updates-the-dom/#ch3 | how-react-updates-the-dom |
| redisObject、44 字节 embstr 与 listpack / redisObject, 44-byte embstr & listpack | ../computing/software/how-redis-answers-in-microseconds/#ch3 | how-redis-answers-in-microseconds |
| 残差连接与层归一化 / Residual connections and layer normalisation | ../computing/ml/what-a-frontier-model-takes/#ch2 | what-a-frontier-model-takes |
| 舍入模式：落在两格之间怎么选 / Rounding modes: choosing between two neighbours | ../computing/systems/how-a-cpu-does-math/#ch3 | how-a-cpu-does-math |
| 收一个包要走的路：描述符要提前取 / The receive path: descriptors fetched ahead | ../computing/systems/how-a-nic-moves-packets/#ch3 | how-a-nic-moves-packets |
| 分数与朗之万动力学 / The score and Langevin dynamics | ../computing/ml/noise-into-pictures/#ch3 | noise-into-pictures |
| 叠瓦式记录（SMR）与热辅助记录（HAMR） / Shingled (SMR) and heat-assisted (HAMR) recording | ../computing/systems/what-a-drive-is-made-of/#ch3 | what-a-drive-is-made-of |
| 总线窥探：MSI、MESI 与 MOESI / Snooping: MSI, MESI and MOESI | ../computing/systems/how-cores-share-memory/#ch3 | how-cores-share-memory |
| SPI 闪存：固件放在哪，读一行要多久 / SPI flash: where firmware lives and how long a read takes | ../computing/systems/how-a-computer-boots/#ch3 | how-a-computer-boots |
| SQLite 字节码（VDBE）与查询规划器 / SQLite bytecode (VDBE) and the query planner | ../computing/software/how-sqlite-fits-a-database-in-one-file/#ch5 | how-sqlite-fits-a-database-in-one-file |
| SSP 的一次读：帧和两次连接 / One SSP Read: Frames and Two Connections | ../computing/systems/how-sas-works/#ch3 | how-sas-works |
| 一次进出内核要多少周期 / What one kernel crossing costs | ../computing/systems/how-the-os-talks-to-hardware/#ch3 | how-the-os-talks-to-hardware |
| 撕裂、垂直同步与卡顿 / Tearing, vsync and stutter | ../computing/systems/how-pixels-reach-a-screen/#ch3 | how-pixels-reach-a-screen |
| tmux 的会话、窗口和窗格 / tmux sessions, windows and panes | ../computing/software/how-tmux-keeps-sessions-alive/#ch5 | how-tmux-keeps-sessions-alive |
| USB 命名与线速：Gen 1、Gen 2、×2 和编码 / USB Names and Line Rates: Gen 1, Gen 2, ×2 and Encoding | ../computing/systems/how-usb-drives-talk/#ch3 | how-usb-drives-talk |
| 一条 USB4 链路怎么分带宽 / How One USB4 Link Is Shared | ../computing/systems/how-thunderbolt-works/#ch3 | how-thunderbolt-works |
| 隐藏类（Map）、Slack 追踪与字典模式 / Hidden classes (Maps), slack tracking & dictionary mode | ../computing/software/how-v8-runs-javascript/#ch3 | how-v8-runs-javascript |
| 线程束调度与占用率 / Warp scheduling and occupancy | ../computing/systems/how-a-gpu-computes/#ch3 | how-a-gpu-computes |
| x86-64 四级页表逐位走一遍 / An x86-64 four-level page walk, bit by bit | ../computing/systems/how-virtual-memory-works/#ch3 | how-virtual-memory-works |
| 满了换谁：LRU、伪 LRU 与 RRIP / Replacement: LRU, pseudo-LRU and RRIP | ../computing/systems/how-cpu-caches-work/#ch4 | how-cpu-caches-work |
| CL 折成纳秒 / CAS latency in nanoseconds | ../computing/systems/how-memory-talks/#ch4 | how-memory-talks |
| LayoutNG 不可变片段与强制同步布局抖动 / LayoutNG immutable fragments & forced synchronous layout thrashing | ../computing/software/how-chromium-renders-a-web-page/#ch4 | how-chromium-renders-a-web-page |
| Linux Namespaces 与 Rootless UID 映射 / Linux Namespaces and Rootless UID mapping | ../computing/software/how-containers-isolate-a-process/#ch4 | how-containers-isolate-a-process |
| CXL 的三类设备 / The three CXL device types | ../computing/systems/coherent-interconnects/#ch4 | coherent-interconnects |
| Delta 规则：先擦后写的投影更新 / The Delta Rule: Erase Before Writing | ../computing/ml/how-hybrid-attention-remembers/#ch4 | how-hybrid-attention-remembers |
| 去噪目标、后验均值与 Tweedie 公式 / The denoising objective, the posterior mean and Tweedie's formula | ../computing/ml/noise-into-pictures/#ch4 | noise-into-pictures |
| Diffie–Hellman 密钥交换与中间人攻击 / Diffie–Hellman key exchange and the man in the middle | ../computing/systems/a-secret-in-public/#ch3 | a-secret-in-public |
| 目录协议：核心多了怎么办 / Directory coherence for many cores | ../computing/systems/how-cores-share-memory/#ch4 | how-cores-share-memory |
| 双花与确认数：中本聪的追赶概率 / Double spends and confirmations: Nakamoto's catch-up probability | ../computing/systems/how-a-blockchain-agrees/#ch4 | how-a-blockchain-agrees |
| 双端口与多路径的可用度算术 / Availability Arithmetic of Dual Port and Multipath | ../computing/systems/how-sas-works/#ch4 | how-sas-works |
| 2ⁿ 个振幅与霍列沃界 / 2ⁿ amplitudes and the Holevo bound | ../computing/quantum/what-quantum-computers-do/#ch4 | what-quantum-computers-do |
| 光纤通道的缓冲区信用与距离 / Fibre Channel buffer-to-buffer credits and distance | ../computing/systems/storage-over-a-network/#ch4 | storage-over-a-network |
| Commit 对象与不可变提交有向无环图 / Commit objects and the immutable DAG | ../computing/software/how-git-stores-history/#ch4 | how-git-stores-history |
| 硬件信任根：CPU 之前先醒的安全芯片 / Hardware root of trust: the security processor that wakes first | ../computing/systems/how-a-computer-boots/#ch4 | how-a-computer-boots |
| JWT、ID Token 与 JWKS 验签 / JWTs, ID tokens and JWKS verification | ../computing/software/how-web-login-works/#ch6 | how-web-login-works |
| kubelet 同步循环、探针与 QoS 驱逐 / kubelet sync loop, probes and QoS eviction | ../computing/software/how-kubernetes-keeps-a-cluster-running/#ch6 | how-kubernetes-keeps-a-cluster-running |
| Kafka 副本：ISR、高水位、leader epoch 与 acks / Kafka replication: ISR, high watermark, leader epochs & acks | ../computing/software/how-kafka-stores-a-stream/#ch5 | how-kafka-stores-a-stream |
| 已知明文校验与碰撞概率 / Known-Plaintext Oracle & Collision Probability | ../computing/systems/how-to-crack-an-encrypted-image/#ch4 | how-to-crack-an-encrypted-image |
| 线性一致性、顺序一致性与 CRDT / Linearizability, Sequential Consistency, and CRDTs | ../computing/systems/how-machines-agree/#ch6 | how-machines-agree |
| Pass 管线与不动点迭代化简 / Optimization pass pipeline & fixed-point iteration | ../computing/software/how-llvm-compiles-your-code/#ch4 | how-llvm-compiles-your-code |
| 内存墙与利特尔法则 / The Memory Wall and Little's Law | ../computing/systems/why-compute-waits-for-memory/#ch4 | why-compute-waits-for-memory |
| 知识存在哪里：前馈层像键—值记忆 / Where knowledge lives: feed-forward layers as key–value memories | ../computing/ml/how-pretraining-works/#ch6 | how-pretraining-works |
| 设备寄存器：物理地址上的一段「假内存」 / Device registers: a stretch of pretend memory | ../computing/systems/how-the-os-talks-to-hardware/#ch4 | how-the-os-talks-to-hardware |
| 多相稳压（VRM） / Multiphase voltage regulators (VRM) | ../computing/systems/how-power-reaches-the-cpu/#ch4 | how-power-reaches-the-cpu |
| 闪存单元：SLC、MLC、TLC、QLC、PLC 与读裕量 / Flash cells: SLC to PLC and the read margin | ../computing/systems/what-a-drive-is-made-of/#ch4 | what-a-drive-is-made-of |
| Nginx 请求 11 阶段状态机与 location 优先级 / Nginx 11-phase request pipeline & location precedence | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch4 | how-nginx-handles-ten-thousand-connections |
| 内存控制器进了 CPU：NUMA 和远近内存 / The Memory Controller Moves into the CPU: NUMA and Near and Far Memory | ../computing/systems/how-a-computer-is-wired/#ch4 | how-a-computer-is-wired |
| 环形队列、门铃寄存器与 DMA / SQ/CQ Ring Buffers, Doorbells & DMA | ../computing/systems/why-nvme-is-fast/#ch4 | why-nvme-is-fast |
| 参数量与每个 token 的运算量 / Parameter count and FLOPs per token | ../computing/ml/what-a-frontier-model-takes/#ch3 | what-a-frontier-model-takes |
| PCIe 的信用流控 / Credit-Based Flow Control in PCIe | ../computing/systems/how-pcie-works/#ch4 | how-pcie-works |
| 每个包的 PCIe 开销：400G 小包装不下 / PCIe bytes per packet: small packets at 400G do not fit | ../computing/systems/how-a-nic-moves-packets/#ch4 | how-a-nic-moves-packets |
| PostgreSQL MVCC 与快照隔离 / PostgreSQL MVCC & Snapshot Visibility | ../computing/software/how-postgresql-runs-a-query/#ch4 | how-postgresql-runs-a-query |
| 投影、裁剪空间和深度精度 / Projection, clip space and depth precision | ../computing/software/how-threejs-draws-a-scene/#ch4 | how-threejs-draws-a-scene |
| O(n) 列表协调与 key 身份识别 / O(n) list reconciliation and keys | ../computing/software/how-react-updates-the-dom/#ch4 | how-react-updates-the-dom |
| Redis 字典与渐进式 Rehash / Redis dict & progressive rehashing | ../computing/software/how-redis-answers-in-microseconds/#ch4 | how-redis-answers-in-microseconds |
| FIS 帧：一条读命令在线上的样子 / FIS Frames: One Read Command on the Wire | ../computing/systems/how-sata-works/#ch4 | how-sata-works |
| 单周期数据通路和控制信号 / The single-cycle datapath and its control signals | ../computing/systems/how-a-cpu-runs-a-program/#ch4 | how-a-cpu-runs-a-program |
| SQLite 回滚日志与原子提交 / SQLite rollback journal and atomic commit | ../computing/software/how-sqlite-fits-a-database-in-one-file/#ch6 | how-sqlite-fits-a-database-in-one-file |
| 次正规数、无穷大和 NaN / Subnormals, infinity and NaN | ../computing/systems/how-a-cpu-does-math/#ch4 | how-a-cpu-does-math |
| TAGE 预测器 / The TAGE predictor | ../computing/systems/how-a-cpu-guesses-ahead/#ch4 | how-a-cpu-guesses-ahead |
| 雷电菊花链：一台接一台 / Daisy-Chaining Thunderbolt Devices | ../computing/systems/how-thunderbolt-works/#ch4 | how-thunderbolt-works |
| TLB 和它的覆盖范围 / The TLB and its reach | ../computing/systems/how-virtual-memory-works/#ch4 | how-virtual-memory-works |
| tmux 为什么断线不掉 / Why tmux survives a dropped connection | ../computing/software/how-tmux-keeps-sessions-alive/#ch6 | how-tmux-keeps-sessions-alive |
| Bulk-Only 传输：CBW、数据、CSW，一次一条 / Bulk-Only Transport: CBW, Data, CSW, One at a Time | ../computing/systems/how-usb-drives-talk/#ch4 | how-usb-drives-talk |
| 内联缓存（LoadIC）：单态、多态与超态 / Inline caches (LoadIC): monomorphic, polymorphic & megamorphic | ../computing/software/how-v8-runs-javascript/#ch4 | how-v8-runs-javascript |
| 可变刷新率与低帧率补偿 / Variable refresh rate and low framerate compensation | ../computing/systems/how-pixels-reach-a-screen/#ch4 | how-pixels-reach-a-screen |
| 分支发散：一个线程束走了两条路 / Warp divergence: one warp, two paths | ../computing/systems/how-a-gpu-computes/#ch4 | how-a-gpu-computes |
| 多核扩展、阿姆达尔与总线瓶颈 / Multicore Scaling, Amdahl, and Bus Contention | ../computing/systems/why-compute-waits-for-memory/#ch5 | why-compute-waits-for-memory |
| 分支目标缓冲与返回地址栈 / Branch target buffer and return address stack | ../computing/systems/how-a-cpu-guesses-ahead/#ch5 | how-a-cpu-guesses-ahead |
| 用缓存当内存，以及开机时间花在哪 / Cache as RAM, and where boot time goes | ../computing/systems/how-a-computer-boots/#ch5 | how-a-computer-boots |
| 写回、写直达与写缓冲 / Write-back, write-through and the write buffer | ../computing/systems/how-cpu-caches-work/#ch5 | how-cpu-caches-work |
| 灾难性抵消与求和算法 / Catastrophic cancellation and summation | ../computing/systems/how-a-cpu-does-math/#ch5 | how-a-cpu-does-math |
| CAP、PACELC 与时钟租约的边界 / CAP, PACELC, Clocks, and Leases | ../computing/systems/how-machines-agree/#ch7 | how-machines-agree |
| 今天的主板：CPU 直连和芯片组的上行链路 / Today's Motherboard: CPU Lanes and the Chipset Uplink | ../computing/systems/how-a-computer-is-wired/#ch5 | how-a-computer-is-wired |
| Pre-Paint 与四棵属性树（Transform / Clip / Effect / Scroll） / Pre-Paint & the four Property Trees | ../computing/software/how-chromium-renders-a-web-page/#ch5 | how-chromium-renders-a-web-page |
| 最慢的那条指令定了时钟 / The slowest instruction sets the clock | ../computing/systems/how-a-cpu-runs-a-program/#ch5 | how-a-cpu-runs-a-program |
| 容器网络：veth pair、网桥与 VXLAN MTU / Container networking: veth, bridge, NAT, and MTU | ../computing/software/how-containers-isolate-a-process/#ch5 | how-containers-isolate-a-process |
| 内存扩展卡与冷热分层 / Memory expansion and hot/cold tiering | ../computing/systems/coherent-interconnects/#ch5 | coherent-interconnects |
| DDPM 与 DDIM：步数和质量 / DDPM vs DDIM: steps against quality | ../computing/ml/noise-into-pictures/#ch5 | noise-into-pictures |
| 64 字节一次突发与 DDR5 子通道 / 64-byte bursts and DDR5 subchannels | ../computing/systems/how-memory-talks/#ch5 | how-memory-talks |
| 德意志–约萨算法 / The Deutsch–Jozsa algorithm | ../computing/quantum/what-quantum-computers-do/#ch5 | what-quantum-computers-do |
| 显示引擎、合成器与颜色管线 / Display engine, compositor and colour pipeline | ../computing/systems/how-pixels-reach-a-screen/#ch5 | how-pixels-reach-a-screen |
| 进程内存扫描与瞬时密钥窗口 / Process Memory Scanning & Ephemeral Key Windows | ../computing/systems/how-to-crack-an-encrypted-image/#ch5 | how-to-crack-an-encrypted-image |
| 闪存为什么会坏：擦写次数、纠错码、TBW 与 DWPD / Why flash wears out: P/E cycles, ECC, TBW and DWPD | ../computing/systems/what-a-drive-is-made-of/#ch5 | what-a-drive-is-made-of |
| 视锥体剔除和渲染顺序 / Frustum culling and render order | ../computing/software/how-threejs-draws-a-scene/#ch5 | how-threejs-draws-a-scene |
| Gated DeltaNet 与选择性遗忘门 / Gated DeltaNet & Selective Decay | ../computing/ml/how-hybrid-attention-remembers/#ch5 | how-hybrid-attention-remembers |
| Git 暂存区 stat 缓存与 Racy Git / Git index stat cache and Racy Git | ../computing/software/how-git-stores-history/#ch5 | how-git-stores-history |
| 中断走过的路：向量、上半部、下半部 / The path of an interrupt: vector, top half, bottom half | ../computing/systems/how-the-os-talks-to-hardware/#ch5 | how-the-os-talks-to-hardware |
| Kubernetes 滚动更新：maxSurge 与 maxUnavailable / Kubernetes rolling update: maxSurge and maxUnavailable | ../computing/software/how-kubernetes-keeps-a-cluster-running/#ch7 | how-kubernetes-keeps-a-cluster-running |
| Kafka 消费者组、offset 提交与再均衡 / Kafka consumer groups, offset commits & rebalancing | ../computing/software/how-kafka-stores-a-stream/#ch7 | how-kafka-stores-a-stream |
| 循环不变量外提（LICM）、别名分析与 SIMD / Loop-invariant code motion (LICM), aliasing & SIMD | ../computing/software/how-llvm-compiles-your-code/#ch5 | how-llvm-compiles-your-code |
| 负载线与去耦电容 / Load line and decoupling | ../computing/systems/how-power-reaches-the-cpu/#ch5 | how-power-reaches-the-cpu |
| 冷门知识与知识截止 / Long-tail knowledge and the knowledge cutoff | ../computing/ml/how-pretraining-works/#ch7 | how-pretraining-works |
| 丢失的更新：两个线程各加一百万次 / The lost update: two threads each add a million | ../computing/systems/how-cores-share-memory/#ch5 | how-cores-share-memory |
| 合并访存：32 个地址，几次读 / Memory coalescing: 32 addresses, how many reads | ../computing/systems/how-a-gpu-computes/#ch5 | how-a-gpu-computes |
| NCQ：机械盘自己排队 / NCQ: Letting a Hard Disk Reorder Its Queue | ../computing/systems/how-sata-works/#ch5 | how-sata-works |
| 网络存储的延迟账：介质、协议栈、光纤与交换机 / The latency budget of network storage | ../computing/systems/storage-over-a-network/#ch5 | storage-over-a-network |
| ngx_pool_t 按请求内存池与缓冲区链 / Per-request ngx_pool_t memory pool & buffer chains | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch5 | how-nginx-handles-ten-thousand-connections |
| 一次 TLB 缺失要付多少 / What a TLB miss costs | ../computing/systems/how-virtual-memory-works/#ch5 | how-virtual-memory-works |
| ACK/NAK 与重发缓冲 / ACK/NAK and the Replay Buffer | ../computing/systems/how-pcie-works/#ch5 | how-pcie-works |
| AUTOVACUUM、可见性映射与 32 位 XID 回卷 / VACUUM, Visibility Map & 32-Bit XID Wraparound | ../computing/software/how-postgresql-runs-a-query/#ch5 | how-postgresql-runs-a-query |
| 权益证明与拜占庭容错：为什么要三分之二 / Proof of stake and Byzantine fault tolerance: why two thirds | ../computing/systems/how-a-blockchain-agrees/#ch5 | how-a-blockchain-agrees |
| Hook 链表与环形更新队列 / Hooks linked list and circular queue | ../computing/software/how-react-updates-the-dom/#ch5 | how-react-updates-the-dom |
| ZSET 有序集合与跳跃表（zskiplist） / Sorted sets (ZSET) & the skiplist | ../computing/software/how-redis-answers-in-microseconds/#ch5 | how-redis-answers-in-microseconds |
| RSA 签名、可塑性与填充 / RSA signatures, malleability and padding | ../computing/systems/a-secret-in-public/#ch4 | a-secret-in-public |
| RSS：托普利茨哈希把连接分给队列 / RSS: a Toeplitz hash spreads connections over queues | ../computing/systems/how-a-nic-moves-packets/#ch5 | how-a-nic-moves-packets |
| SAS 扩展器、地址与分区 / SAS Expanders, Addresses and Zoning | ../computing/systems/how-sas-works/#ch5 | how-sas-works |
| SQLite WAL 模式与检查点 / SQLite WAL mode and checkpoints | ../computing/software/how-sqlite-fits-a-database-in-one-file/#ch7 | how-sqlite-fits-a-database-in-one-file |
| SSD 多通道 NAND 并行 / Multi-Channel NAND Die Parallelism | ../computing/systems/why-nvme-is-fast/#ch5 | why-nvme-is-fast |
| tmux 的转义序列解析器与格子表 / tmux's escape-sequence parser and grid | ../computing/software/how-tmux-keeps-sessions-alive/#ch7 | how-tmux-keeps-sessions-alive |
| 训练曲线与能力突然出现 / The training curve and sudden abilities | ../computing/ml/what-a-frontier-model-takes/#ch4 | what-a-frontier-model-takes |
| UASP：四条管道、标签和 USB 3 的流 / UASP: Four Pipes, Tags and USB 3 Streams | ../computing/systems/how-usb-drives-talk/#ch5 | how-usb-drives-talk |
| 80 Gb/s 怎么来：PAM3 与 3+1 非对称 / Where 80 Gb/s Comes From: PAM3 and 3+1 | ../computing/systems/how-thunderbolt-works/#ch5 | how-thunderbolt-works |
| Ignition 累加器字节码与 FeedbackVector / Ignition accumulator bytecode & FeedbackVector | ../computing/software/how-v8-runs-javascript/#ch5 | how-v8-runs-javascript |
| 单点登录：一个登录中心，多个产品 / Single sign-on: one sign-in service, many products | ../computing/software/how-web-login-works/#ch7 | how-web-login-works |
| 给模型添新知识：继续预训练、微调还是检索 / Adding knowledge to a model: continued pretraining, fine-tuning or retrieval | ../computing/ml/how-pretraining-works/#ch9 | how-pretraining-works |
| ARM64 调用约定与断点排查 / ARM64 Calling Convention & Breakpoint Triage | ../computing/systems/how-to-crack-an-encrypted-image/#ch6 | how-to-crack-an-encrypted-image |
| 原子指令：LOCK、CAS、LL/SC 与 LSE / Atomic instructions: LOCK, CAS, LL/SC and LSE | ../computing/systems/how-cores-share-memory/#ch6 | how-cores-share-memory |
| bank 组与 tCCD_L / Bank groups and tCCD_L | ../computing/systems/how-memory-talks/#ch6 | how-memory-talks |
| 三级各管什么：包含、排他与共享 L3 / What each level does: inclusive, exclusive and the shared L3 | ../computing/systems/how-cpu-caches-work/#ch6 | how-cpu-caches-work |
| PaintRecord 绘制清单与层爆炸陷阱 / PaintRecord display lists & the layer explosion trap | ../computing/software/how-chromium-renders-a-web-page/#ch6 | how-chromium-renders-a-web-page |
| 分块并行训练与结构化状态空间对偶 / Chunkwise Training & State Space Duality | ../computing/ml/how-hybrid-attention-remembers/#ch6 | how-hybrid-attention-remembers |
| 共识的前沿：EPaxos、灵活法定人数、HLC 与形式化验证 / Consensus Frontier: EPaxos, Flexible Quorums, HLC, and Verified Raft | ../computing/systems/how-machines-agree/#ch10 | how-machines-agree |
| 激励、自私挖矿与 51% 攻击的成本 / Incentives, selfish mining and the cost of a 51% attack | ../computing/systems/how-a-blockchain-agrees/#ch6 | how-a-blockchain-agrees |
| cgroups v2 CPU 带宽节流与毛刺 / cgroups v2 CPU throttling and tail stalls | ../computing/software/how-containers-isolate-a-process/#ch6 | how-containers-isolate-a-process |
| 几百安怎么进到晶粒里 / How hundreds of amps get into the die | ../computing/systems/how-power-reaches-the-cpu/#ch6 | how-power-reaches-the-cpu |
| DisplayPort 与 HDMI：一根线放得下什么 / DisplayPort and HDMI: what fits in one cable | ../computing/systems/how-pixels-reach-a-screen/#ch6 | how-pixels-reach-a-screen |
| USB-C 接显示器要多少带宽 / How Much a Monitor Needs over USB-C | ../computing/systems/how-thunderbolt-works/#ch6 | how-thunderbolt-works |
| 椭圆曲线密码 / Elliptic-curve cryptography | ../computing/systems/a-secret-in-public/#ch5 | a-secret-in-public |
| 五级流水线 / The five-stage pipeline | ../computing/systems/how-a-cpu-runs-a-program/#ch6 | how-a-cpu-runs-a-program |
| 闪存翻译层（FTL）：不能原地改写与垃圾回收 / The flash translation layer: no in-place updates, garbage collection | ../computing/systems/what-a-drive-is-made-of/#ch6 | what-a-drive-is-made-of |
| 把包送到对的核心：RFS、aRFS 和亲和性 / Steering packets to the right core: RFS, aRFS and affinity | ../computing/systems/how-a-nic-moves-packets/#ch6 | how-a-nic-moves-packets |
| FMA：乘加只舍入一次 / FMA: multiply and add with one rounding | ../computing/systems/how-a-cpu-does-math/#ch6 | how-a-cpu-does-math |
| 分支、HEAD、标签与 reflog 垃圾回收 / Branches, HEAD, tags and reflog GC | ../computing/software/how-git-stores-history/#ch6 | how-git-stores-history |
| GPU 并发与脉动阵列 / GPU Throughput and Systolic Arrays | ../computing/systems/why-compute-waits-for-memory/#ch6 | why-compute-waits-for-memory |
| 格罗弗搜索 / Grover search | ../computing/quantum/what-quantum-computers-do/#ch6 | what-quantum-computers-do |
| 大页：2 MiB 和 1 GiB / Huge pages: 2 MiB and 1 GiB | ../computing/systems/how-virtual-memory-works/#ch6 | how-virtual-memory-works |
| Kubernetes Service、EndpointSlice 与 kube-proxy / Kubernetes Service, EndpointSlice and kube-proxy | ../computing/software/how-kubernetes-keeps-a-cluster-running/#ch8 | how-kubernetes-keeps-a-cluster-running |
| Kafka 幂等生产者与事务（exactly-once） / Kafka idempotent producer & transactions (exactly-once) | ../computing/software/how-kafka-stores-a-stream/#ch8 | how-kafka-stores-a-stream |
| 未定义行为（nsw / poison）与检查消除 / Undefined behavior (nsw / poison) & deleted checks | ../computing/software/how-llvm-compiles-your-code/#ch6 | how-llvm-compiles-your-code |
| 内存池与 CXL 交换机 / Memory pools and CXL switches | ../computing/systems/coherent-interconnects/#ch6 | coherent-interconnects |
| NAPI：先中断，再一批批轮询 / NAPI: interrupt first, then poll in batches | ../computing/systems/how-the-os-talks-to-hardware/#ch6 | how-the-os-talks-to-hardware |
| 芯片里面的路：环形总线和网格 / Roads Inside the Chip: Ring Bus and Mesh | ../computing/systems/how-a-computer-is-wired/#ch6 | how-a-computer-is-wired |
| 平滑加权轮询（SWRR）均衡算法 / Smooth Weighted Round-Robin (SWRR) | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch6 | how-nginx-handles-ten-thousand-connections |
| 通行密钥（Passkey）与 WebAuthn / Passkeys and WebAuthn | ../computing/software/how-web-login-works/#ch8 | how-web-login-works |
| 开机枚举、配置空间与 BAR / Enumeration, Configuration Space and BARs | ../computing/systems/how-pcie-works/#ch6 | how-pcie-works |
| shared_buffers 时钟扫描与双缓冲 / shared_buffers Clock Sweep & Double Buffering | ../computing/software/how-postgresql-runs-a-query/#ch6 | how-postgresql-runs-a-query |
| 概率流、流匹配与再拉直 / Probability flow, flow matching and rectified flow | ../computing/ml/noise-into-pictures/#ch6 | noise-into-pictures |
| RDMA、RoCE v2 与无损以太网 / RDMA, RoCE v2 and lossless Ethernet | ../computing/systems/storage-over-a-network/#ch6 | storage-over-a-network |
| beginWork / completeWork 与子树脏标记 / beginWork, completeWork, and subtreeFlags | ../computing/software/how-react-updates-the-dom/#ch6 | how-react-updates-the-dom |
| Redis 8 多线程网络 I/O（io-threads） / Redis 8 threaded network I/O (io-threads) | ../computing/software/how-redis-answers-in-microseconds/#ch6 | how-redis-answers-in-microseconds |
| 宽端口：四条道不能合成一条 / Wide Ports: Four Lanes Are Not One Fast Lane | ../computing/systems/how-sas-works/#ch6 | how-sas-works |
| 热插拔与链路省电：Partial、Slumber、DevSleep / Hot Plug and Link Power: Partial, Slumber, DevSleep | ../computing/systems/how-sata-works/#ch6 | how-sata-works |
| 规模定律与 Chinchilla 最优 / Scaling laws and Chinchilla-optimal training | ../computing/ml/what-a-frontier-model-takes/#ch5 | what-a-frontier-model-takes |
| 材质怎么变成着色器程序 / How a material becomes a shader program | ../computing/software/how-threejs-draws-a-scene/#ch6 | how-threejs-draws-a-scene |
| 共享内存的 bank 冲突 / Shared-memory bank conflicts | ../computing/systems/how-a-gpu-computes/#ch6 | how-a-gpu-computes |
| SQLite 文件锁与单写者 / SQLite file locks and the single writer | ../computing/software/how-sqlite-fits-a-database-in-one-file/#ch8 | how-sqlite-fits-a-database-in-one-file |
| 写放大、垃圾回收与 Trim / Write Amplification, Garbage Collection & Trim | ../computing/systems/why-nvme-is-fast/#ch6 | why-nvme-is-fast |
| 超标量与指令级并行 / Superscalar issue and instruction-level parallelism | ../computing/systems/how-a-cpu-guesses-ahead/#ch6 | how-a-cpu-guesses-ahead |
| tmux 的重画、窗口大小与 TERM / tmux redraw, window size and TERM | ../computing/software/how-tmux-keeps-sessions-alive/#ch8 | how-tmux-keeps-sessions-alive |
| UEFI 的阶段与 ACPI 表 / UEFI phases and the ACPI tables | ../computing/systems/how-a-computer-boots/#ch6 | how-a-computer-boots |
| 桥接芯片：SCSI 翻译与链条上的瓶颈 / The Bridge Chip: SCSI Translation and the Bottleneck | ../computing/systems/how-usb-drives-talk/#ch6 | how-usb-drives-talk |
| 投机优化、OSR 与去优化退回 / Speculative optimization, OSR & deoptimization bailout | ../computing/software/how-v8-runs-javascript/#ch6 | how-v8-runs-javascript |
| ARM64 ADRP 相对寻址与 ASLR / ARM64 ADRP Addressing & ASLR | ../computing/systems/how-to-crack-an-encrypted-image/#ch7 | how-to-crack-an-encrypted-image |
| 背向作废：几台主机共用一行 / Back-invalidate: several hosts sharing one line | ../computing/systems/coherent-interconnects/#ch7 | coherent-interconnects |
| 签名、证书链与 TLS 握手 / Signatures, certificate chains and the TLS handshake | ../computing/systems/a-secret-in-public/#ch6 | a-secret-in-public |
| TileManager 分块光栅化、双缓冲树与棋盘格 / TileManager tiling, OOP-R raster & checkerboarding | ../computing/software/how-chromium-renders-a-web-page/#ch7 | how-chromium-renders-a-web-page |
| 无分类器引导 / Classifier-free guidance | ../computing/ml/noise-into-pictures/#ch7 | noise-into-pictures |
| cgroups v2 统一内存、页缓存与 OOM Kill / cgroups v2 unified memory, PSI, and OOM kill | ../computing/software/how-containers-isolate-a-process/#ch7 | how-containers-isolate-a-process |
| 核心之间搬一行要多久 / How long a line takes to move between cores | ../computing/systems/how-cores-share-memory/#ch7 | how-cores-share-memory |
| 数据冒险与转发路径 / Data hazards and the forwarding paths | ../computing/systems/how-a-cpu-runs-a-program/#ch7 | how-a-cpu-runs-a-program |
| DMA 与描述符环 / DMA and the descriptor ring | ../computing/systems/how-the-os-talks-to-hardware/#ch7 | how-the-os-talks-to-hardware |
| 芯粒之间的连线：UCIe 和每比特的能耗 / Links Between Chiplets: UCIe and Energy per Bit | ../computing/systems/how-a-computer-is-wired/#ch7 | how-a-computer-is-wired |
| 插几根：飞越式布线与训练 / DIMMs per channel: fly-by routing and training | ../computing/systems/how-memory-talks/#ch7 | how-memory-talks |
| DSC 与 4:2:0：压一压画面 / DSC and 4:2:0: squeezing the picture | ../computing/systems/how-pixels-reach-a-screen/#ch7 | how-pixels-reach-a-screen |
| 调频调压与冲刺再睡 / DVFS and race to idle | ../computing/systems/how-power-reaches-the-cpu/#ch7 | how-power-reaches-the-cpu |
| 移动固态的发热降速：集总热容模型 / External SSD Thermal Throttling: A Lumped Thermal Model | ../computing/systems/how-usb-drives-talk/#ch7 | how-usb-drives-talk |
| Myers 差分与三方合并冲突 / Myers diff and three-way merge | ../computing/software/how-git-stores-history/#ch7 | how-git-stores-history |
| GUID 分区表：表头、CRC32 与备份 / The GUID partition table: header, CRC32 and the backup | ../computing/systems/how-a-computer-boots/#ch7 | how-a-computer-boots |
| 3:1 混合注意力与大海捞针精确回忆 / 3:1 Hybrid Ratio & Exact Recall Bookmarks | ../computing/ml/how-hybrid-attention-remembers/#ch7 | how-hybrid-attention-remembers |
| Kubernetes 前沿：sidecar、DRA、Gateway API 与超大集群 / Kubernetes frontier: sidecars, DRA, Gateway API and very large clusters | ../computing/software/how-kubernetes-keeps-a-cluster-running/#ch10 | how-kubernetes-keeps-a-cluster-running |
| Kafka 的前沿：KRaft、分层存储、共享组与无盘设计 / Kafka's frontier: KRaft, tiered storage, share groups & diskless designs | ../computing/software/how-kafka-stores-a-stream/#ch10 | how-kafka-stores-a-stream |
| 为什么 L1 这么小 / Why L1 is small | ../computing/systems/how-cpu-caches-work/#ch7 | how-cpu-caches-work |
| 指令选择：SelectionDAG 与 GlobalISel / Instruction selection: SelectionDAG & GlobalISel | ../computing/software/how-llvm-compiles-your-code/#ch7 | how-llvm-compiles-your-code |
| FP16、BF16 和 8 位浮点：为 AI 砍掉的位 / FP16, BF16 and 8-bit floats: bits cut for AI | ../computing/systems/how-a-cpu-does-math/#ch7 | how-a-cpu-does-math |
| limit_req 共享内存漏桶限流 / limit_req shared-memory leaky-bucket rate limiting | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch7 | how-nginx-handles-ten-thousand-connections |
| NVMe-oF：胶囊、NVMe/TCP 与 NVMe/RDMA / NVMe-oF: capsules, NVMe/TCP and NVMe/RDMA | ../computing/systems/storage-over-a-network/#ch7 | storage-over-a-network |
| 轮询 vs 中断（io_uring / SPDK） / Polling vs. Interrupts (io_uring / SPDK) | ../computing/systems/why-nvme-is-fast/#ch7 | why-nvme-is-fast |
| 交给网卡做：校验、TSO 分段、GRO 和 LRO / Offloads: checksums, TSO, GRO and LRO | ../computing/systems/how-a-nic-moves-packets/#ch7 | how-a-nic-moves-packets |
| 乱序执行与寄存器重命名 / Out-of-order execution and register renaming | ../computing/systems/how-a-cpu-guesses-ahead/#ch7 | how-a-cpu-guesses-ahead |
| 缺页与按需调页 / Page faults and demand paging | ../computing/systems/how-virtual-memory-works/#ch7 | how-virtual-memory-works |
| DMA 与 MSI：中断也是一次写内存 / DMA and MSI: an Interrupt Is a Memory Write | ../computing/systems/how-pcie-works/#ch7 | how-pcie-works |
| nbtree High Key 并发分裂与右链遍历 / nbtree Lehman & Yao Splits & Right-Links | ../computing/software/how-postgresql-runs-a-query/#ch7 | how-postgresql-runs-a-query |
| 端口倍增器、eSATA、mSATA 与 M.2 SATA / Port Multipliers, eSATA, mSATA and M.2 SATA | ../computing/systems/how-sata-works/#ch7 | how-sata-works |
| 预训练的前沿（2026 年 12 月） / The frontier of pretraining (December 2026) | ../computing/ml/how-pretraining-works/#ch10 | how-pretraining-works |
| Commit 三阶段与 useLayoutEffect vs useEffect / Commit phases: useLayoutEffect vs. useEffect | ../computing/software/how-react-updates-the-dom/#ch7 | how-react-updates-the-dom |
| BGSAVE 写时复制与多部分 AOF 持久化 / BGSAVE fork Copy-on-Write & multi-part AOF | ../computing/software/how-redis-answers-in-microseconds/#ch7 | how-redis-answers-in-microseconds |
| 屋顶线模型与算术强度 / The Roofline Model and Arithmetic Intensity | ../computing/systems/why-compute-waits-for-memory/#ch7 | why-compute-waits-for-memory |
| STP：SAS 口为什么认 SATA 盘 / STP: Why a SAS Port Accepts a SATA Drive | ../computing/systems/how-sas-works/#ch7 | how-sas-works |
| 肖尔算法与 RSA / Shor's algorithm and RSA | ../computing/quantum/what-quantum-computers-do/#ch7 | what-quantum-computers-do |
| 智能合约：账本上的状态机 / Smart contracts: a state machine on the ledger | ../computing/systems/how-a-blockchain-agrees/#ch7 | how-a-blockchain-agrees |
| SQLite 前沿：WASM、并发写分支、复制与重写 / SQLite frontier: WASM, concurrent-write branches, replication and rewrites | ../computing/software/how-sqlite-fits-a-database-in-one-file/#ch10 | how-sqlite-fits-a-database-in-one-file |
| MeshStandardMaterial 的光照公式 / The lighting formula of MeshStandardMaterial | ../computing/software/how-threejs-draws-a-scene/#ch7 | how-threejs-draws-a-scene |
| 存储接口分层地图：外形、连接器、链路、传输、命令集 / Storage interface map: form factor, connector, link, transport, command set | ../computing/systems/what-a-drive-is-made-of/#ch7 | what-a-drive-is-made-of |
| 分块矩阵乘法的两级屋顶 / Tiled matrix multiply: two levels of roofs | ../computing/systems/how-a-gpu-computes/#ch7 | how-a-gpu-computes |
| tmux 的边界与前沿（2026 年 12 月） / tmux limits and frontier (December 2026) | ../computing/software/how-tmux-keeps-sessions-alive/#ch10 | how-tmux-keeps-sessions-alive |
| 训练一个大模型要多少钱 / What training a large model costs | ../computing/ml/what-a-frontier-model-takes/#ch6 | what-a-frontier-model-takes |
| USB PD：谈出来的瓦数与 EPR / USB Power Delivery: Negotiated Watts and EPR | ../computing/systems/how-thunderbolt-works/#ch7 | how-thunderbolt-works |
| 数组 ElementsKind 单向转换格 / Array ElementsKind one-way lattice | ../computing/software/how-v8-runs-javascript/#ch7 | how-v8-runs-javascript |
| 网页登录的前沿（2026 年） / The web sign-in frontier (2026) | ../computing/software/how-web-login-works/#ch10 | how-web-login-works |
| 安全位数与数域筛 / Bits of security and the number field sieve | ../computing/systems/a-secret-in-public/#ch7 | a-secret-in-public |
| INT8 与块缩放：MX、NVFP4 / INT8 and block scaling: MX and NVFP4 | ../computing/systems/how-a-cpu-does-math/#ch8 | how-a-cpu-does-math |
| 区块链前沿（2026 年 12 月）：吞吐量、最终性和能耗 / Blockchain frontier (December 2026): throughput, finality and energy | ../computing/systems/how-a-blockchain-agrees/#ch8 | how-a-blockchain-agrees |
| C-state：空闲时睡多深 / C-states: how deep to sleep when idle | ../computing/systems/how-power-reaches-the-cpu/#ch8 | how-power-reaches-the-cpu |
| 预取：下一行与步长 / Prefetching: next-line and stride | ../computing/systems/how-cpu-caches-work/#ch8 | how-cpu-caches-work |
| Viz CompositorFrame、SurfaceAggregator 与跨源聚合 / Viz CompositorFrame & cross-process SurfaceAggregator | ../computing/software/how-chromium-renders-a-web-page/#ch8 | how-chromium-renders-a-web-page |
| Capabilities 与 seccomp-bpf 安全边界 / Capabilities and seccomp-bpf security perimeter | ../computing/software/how-containers-isolate-a-process/#ch8 | how-containers-isolate-a-process |
| 控制冒险：分支的代价 / Control hazards: the cost of a branch | ../computing/systems/how-a-cpu-runs-a-program/#ch8 | how-a-cpu-runs-a-program |
| DDIO：包写进缓存，和漏掉的那部分 / DDIO: packets written into the cache, and the leak | ../computing/systems/how-a-nic-moves-packets/#ch8 | how-a-nic-moves-packets |
| 片上 ECC 和旁路 ECC / On-die ECC and side-band ECC | ../computing/systems/how-memory-talks/#ch8 | how-memory-talks |
| 完美的去噪器只会抄：记忆与泛化 / A perfect denoiser only copies: memorisation and generalisation | ../computing/ml/noise-into-pictures/#ch8 | noise-into-pictures |
| 给设备装一张页表 / A page table for devices | ../computing/systems/how-the-os-talks-to-hardware/#ch8 | how-the-os-talks-to-hardware |
| Packfile 增量压缩与 .idx 扇出索引 / Packfile delta compression and .idx fanout | ../computing/software/how-git-stores-history/#ch8 | how-git-stores-history |
| 屋顶线下的长上下文吐字加速 / Roofline Decode Speedup at Long Context | ../computing/ml/how-hybrid-attention-remembers/#ch8 | how-hybrid-attention-remembers |
| 到今天还共用的小总线：I²C 和上拉电阻 / The Small Buses Still Shared Today: I²C and Pull-up Resistors | ../computing/systems/how-a-computer-is-wired/#ch8 | how-a-computer-is-wired |
| sret 返回指针与 libc++ std::string 布局 / sret Return Pointer & libc++ std::string Layout | ../computing/systems/how-to-crack-an-encrypted-image/#ch8 | how-to-crack-an-encrypted-image |
| 大模型推理的内存瓶颈 / Why LLM Inference Is Memory-Bound | ../computing/systems/why-compute-waits-for-memory/#ch8 | why-compute-waits-for-memory |
| 活跃度分析、干涉图着色与寄存器溢出 / Liveness analysis, graph coloring & register spilling | ../computing/software/how-llvm-compiles-your-code/#ch8 | how-llvm-compiles-your-code |
| 微调、RLHF 与 LoRA / Fine-tuning, RLHF and LoRA | ../computing/ml/what-a-frontier-model-takes/#ch7 | what-a-frontier-model-takes |
| 矩阵乘加指令与数字格式 / Matrix multiply-accumulate instructions and number formats | ../computing/systems/how-a-gpu-computes/#ch8 | how-a-gpu-computes |
| 多路径的分流与切换：ALUA 与 ANA / Splitting and failing over across paths: ALUA and ANA | ../computing/systems/storage-over-a-network/#ch8 | storage-over-a-network |
| 红黑树定时器与 300 毫秒懒更新 / Red-black timer tree & 300 ms lazy updates | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch8 | how-nginx-handles-ten-thousand-connections |
| NVLink 与 NVSwitch / NVLink and NVSwitch | ../computing/systems/coherent-interconnects/#ch8 | coherent-interconnects |
| PCIe 6.0、ZNS 与 GPUDirect Storage / PCIe 6.0, ZNS & GPUDirect Storage | ../computing/systems/why-nvme-is-fast/#ch8 | why-nvme-is-fast |
| 内存不够时换出谁 / Which page to evict | ../computing/systems/how-virtual-memory-works/#ch8 | how-virtual-memory-works |
| 屏里面：时序控制器和一行的充电时间 / Inside the panel: the TCON and the time a row gets | ../computing/systems/how-pixels-reach-a-screen/#ch8 | how-pixels-reach-a-screen |
| 通道损耗预算与重定时器 / Channel Loss Budgets and Retimers | ../computing/systems/how-pcie-works/#ch8 | how-pcie-works |
| PostgreSQL 连接策略与 work_mem 磁盘溢出 / Join Algorithms & work_mem Disk Spills | ../computing/software/how-postgresql-runs-a-query/#ch8 | how-postgresql-runs-a-query |
| 哪些问题有加速：BQP 与平方加速的打平点 / Which problems speed up: BQP and the quadratic crossover | ../computing/quantum/what-quantum-computers-do/#ch8 | what-quantum-computers-do |
| 光栅化、深度测试和透明排序 / Rasterisation, the depth test and transparency | ../computing/software/how-threejs-draws-a-scene/#ch8 | how-threejs-draws-a-scene |
| 根容器事件委托与微任务自动合批 / Root event delegation and automatic batching | ../computing/software/how-react-updates-the-dom/#ch8 | how-react-updates-the-dom |
| Redis 惰性删除与定期采样过期（activeExpireCycle） / Lazy deletion & bounded activeExpireCycle | ../computing/software/how-redis-answers-in-microseconds/#ch8 | how-redis-answers-in-microseconds |
| 重排序缓冲与精确异常 / The reorder buffer and precise exceptions | ../computing/systems/how-a-cpu-guesses-ahead/#ch8 | how-a-cpu-guesses-ahead |
| 安全启动：一级验一级的签名链 / Secure Boot: a chain of signature checks | ../computing/systems/how-a-computer-boots/#ch8 | how-a-computer-boots |
| 顺序一致性与存储缓冲 / Sequential consistency and the store buffer | ../computing/systems/how-cores-share-memory/#ch8 | how-cores-share-memory |
| 固态硬盘为什么比机械硬盘快：延迟与带宽 / Why SSDs are faster than hard disks: latency and bandwidth | ../computing/systems/what-a-drive-is-made-of/#ch8 | what-a-drive-is-made-of |
| T10 PI：每个块多 8 字节 / T10 PI: Eight More Bytes per Block | ../computing/systems/how-sas-works/#ch8 | how-sas-works |
| 雷电 DMA 攻击与 IOMMU / Thunderbolt DMA Attacks and the IOMMU | ../computing/systems/how-thunderbolt-works/#ch8 | how-thunderbolt-works |
| 雷电与 USB4 的 PCIe 隧道：不翻译的路 / PCIe Tunnelling in Thunderbolt and USB4 | ../computing/systems/how-usb-drives-talk/#ch8 | how-usb-drives-talk |
| Orinoco 分代与并发垃圾回收 / Orinoco generational & concurrent garbage collection | ../computing/software/how-v8-runs-javascript/#ch8 | how-v8-runs-javascript |
| 为什么 SATA 停在 6 Gb/s / Why SATA Stopped at 6 Gb/s | ../computing/systems/how-sata-works/#ch8 | how-sata-works |
| 基准测试的误差、饱和与污染 / Benchmark noise, saturation and contamination | ../computing/ml/what-a-frontier-model-takes/#ch7 | what-a-frontier-model-takes |
| 发包的路和 BQL：发送环里排多少字节 / The transmit path and BQL: how many bytes to queue | ../computing/systems/how-a-nic-moves-packets/#ch9 | how-a-nic-moves-packets |
| 主线程卡顿隔离：top/left 对决 transform/opacity / Main-thread jank isolation: left vs. transform | ../computing/software/how-chromium-renders-a-web-page/#ch9 | how-chromium-renders-a-web-page |
| 容器里的 PID 1：信号忽略与僵尸回收 / Container PID 1: ignored signals and zombie reaping | ../computing/software/how-containers-isolate-a-process/#ch9 | how-containers-isolate-a-process |
| 数据搬运能耗与 HBM 封装 / Data Movement Energy and HBM Packaging | ../computing/systems/why-compute-waits-for-memory/#ch9 | why-compute-waits-for-memory |
| 噪声与退相干 / Noise and decoherence | ../computing/quantum/what-quantum-computers-do/#ch9 | what-quantum-computers-do |
| 驱动模型：比对、probe、绑定 / The driver model: match, probe, bind | ../computing/systems/how-the-os-talks-to-hardware/#ch9 | how-the-os-talks-to-hardware |
| MESI 入门与伪共享 / A first look at MESI, and false sharing | ../computing/systems/how-cpu-caches-work/#ch9 | how-cpu-caches-work |
| U 盘和存储卡：几颗闪存与总线 / Flash Drives and Memory Cards: A Few Dies and a Bus | ../computing/systems/how-usb-drives-talk/#ch9 | how-usb-drives-talk |
| fork 与写时复制 / fork and copy-on-write | ../computing/systems/how-virtual-memory-works/#ch9 | how-virtual-memory-works |
| 协议 v2、浅克隆与部分克隆 / Wire protocol v2, shallow & partial clones | ../computing/software/how-git-stores-history/#ch9 | how-git-stores-history |
| 混合注意力前沿谱系（2026 年 11 月） / Hybrid Attention Landscape (Nov 2026) | ../computing/ml/how-hybrid-attention-remembers/#ch9 | how-hybrid-attention-remembers |
| 互连的前沿（截至 2026 年 11 月）：UCIe 3.0 与 4.0、3D 堆叠、CXL 4.0 / The Interconnect Frontier (as of November 2026): UCIe 3.0 and 4.0, 3D Stacking, CXL 4.0 | ../computing/systems/how-a-computer-is-wired/#ch9 | how-a-computer-is-wired |
| 性能的铁律 / The iron law of performance | ../computing/systems/how-a-cpu-runs-a-program/#ch9 | how-a-cpu-runs-a-program |
| 潜扩散与交叉注意力 / Latent diffusion and cross-attention | ../computing/ml/noise-into-pictures/#ch9 | noise-into-pictures |
| PGO 与 ThinLTO 链接时跨文件优化 / PGO & ThinLTO cross-translation-unit optimization | ../computing/software/how-llvm-compiles-your-code/#ch9 | how-llvm-compiles-your-code |
| LPDDR、GDDR7、CAMM2 与 MRDIMM / LPDDR, GDDR7, CAMM2 and MRDIMM | ../computing/systems/how-memory-talks/#ch9 | how-memory-talks |
| 纹理过滤、mipmap 和颜色空间 / Texture filtering, mipmaps and colour space | ../computing/software/how-threejs-draws-a-scene/#ch9 | how-threejs-draws-a-scene |
| 液晶、OLED 与运动模糊 / LCD, OLED and motion blur | ../computing/systems/how-pixels-reach-a-screen/#ch9 | how-pixels-reach-a-screen |
| sendfile 零拷贝与 proxy_buffering 解耦 / sendfile zero-copy & proxy_buffering decoupling | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch9 | how-nginx-handles-ten-thousand-connections |
| PAM4 与眼图 / PAM4 and Eye Diagrams | ../computing/systems/how-pcie-works/#ch9 | how-pcie-works |
| PostgreSQL WAL、CRC-32C 与全页写防撕裂 / WAL, CRC-32C & Full-Page Writes | ../computing/software/how-postgresql-runs-a-query/#ch9 | how-postgresql-runs-a-query |
| 像素按 2×2 着色：小三角形为什么费 / Shading in 2×2 quads: why small triangles cost | ../computing/systems/how-a-gpu-computes/#ch9 | how-a-gpu-computes |
| 功率墙与温度墙：PL1、PL2、Tau / Power and thermal limits: PL1, PL2, Tau | ../computing/systems/how-power-reaches-the-cpu/#ch9 | how-power-reaches-the-cpu |
| 量子威胁：Shor、Grover 与先存后解 / The quantum threat: Shor, Grover, harvest now decrypt later | ../computing/systems/a-secret-in-public/#ch8 | a-secret-in-public |
| 31 位 Lanes 优先级与并发抢占 / 31-bit Lanes and concurrent scheduling | ../computing/software/how-react-updates-the-dom/#ch9 | how-react-updates-the-dom |
| 近似 LRU 采样池与 8 位 Morris 计数器 LFU / Approximate LRU pool & 8-bit Morris LFU | ../computing/software/how-redis-answers-in-microseconds/#ch8 | how-redis-answers-in-microseconds |
| 三副本与纠删码：空间、持久性与修理代价 / Replication vs erasure coding: space, durability and repair | ../computing/systems/storage-over-a-network/#ch9 | storage-over-a-network |
| 环形全归约 / Ring all-reduce | ../computing/systems/coherent-interconnects/#ch9 | coherent-interconnects |
| 24G SAS 的 128b/150b 编码与纠错 / 24G SAS: 128b/150b Coding and FEC | ../computing/systems/how-sas-works/#ch9 | how-sas-works |
| SATA 的前沿（截至 2026 年 11 月） / Where SATA Stands (as of November 2026) | ../computing/systems/how-sata-works/#ch9 | how-sata-works |
| 撤销签过名的引导程序：dbx、SBAT 与整张证书 / Revoking signed boot loaders: dbx, SBAT and whole certificates | ../computing/systems/how-a-computer-boots/#ch9 | how-a-computer-boots |
| SIMD：一条指令算一排，以及掩码 / SIMD: one instruction, many lanes, and masks | ../computing/systems/how-a-cpu-does-math/#ch9 | how-a-cpu-does-math |
| 存储前沿（2026 年 11 月）：HAMR 出货、闪存层数、QLC 与 PLC / Storage frontier (Nov 2026): HAMR shipping, NAND layers, QLC and PLC | ../computing/systems/what-a-drive-is-made-of/#ch9 | what-a-drive-is-made-of |
| 雷电 4/5 与 USB4 的必选清单 / Thunderbolt 4/5 vs USB4: the Mandatory List | ../computing/systems/how-thunderbolt-works/#ch9 | how-thunderbolt-works |
| x86-TSO 与 Arm、RISC-V 的弱模型：栅栏、获取与释放 / x86-TSO versus Arm and RISC-V weak ordering: fences, acquire and release | ../computing/systems/how-cores-share-memory/#ch9 | how-cores-share-memory |
| 事件循环与微任务检查点接缝 / Event loop & microtask checkpoint seam | ../computing/software/how-v8-runs-javascript/#ch9 | how-v8-runs-javascript |
| 乱序窗口有多大 / How big the out-of-order window is | ../computing/systems/how-a-cpu-guesses-ahead/#ch9 | how-a-cpu-guesses-ahead |
| 自动向量化与求和顺序 / Auto-vectorisation and summation order | ../computing/systems/how-a-cpu-does-math/#ch10 | how-a-cpu-does-math |
| 追指针：看得见的缓存台阶 / Pointer chasing: the cache staircase you can measure | ../computing/systems/how-cpu-caches-work/#ch10 | how-cpu-caches-work |
| Skia Graphite、滚动驱动动画与 Speculation Rules 前沿 / Skia Graphite, scroll-driven animations & Speculation Rules | ../computing/software/how-chromium-renders-a-web-page/#ch10 | how-chromium-renders-a-web-page |
| CISC 与 RISC，x86 的微操作 / CISC vs RISC and x86 micro-ops | ../computing/systems/how-a-cpu-runs-a-program/#ch10 | how-a-cpu-runs-a-program |
| 前沿沙盒与镜像演化：ID-map、MicroVM、EROFS 与 WASI 0.3 / Container frontiers: idmapped mounts, MicroVMs, EROFS, and WASI 0.3 | ../computing/software/how-containers-isolate-a-process/#ch10 | how-containers-isolate-a-process |
| 进程切换、PCID 和 KPTI / Context switches, PCID and KPTI | ../computing/systems/how-virtual-memory-works/#ch10 | how-virtual-memory-works |
| 数据中心供电：48 伏与 800 伏直流 / Data-center power: 48 V and 800 V DC | ../computing/systems/how-power-reaches-the-cpu/#ch10 | how-power-reaches-the-cpu |
| 图像与视频生成的前沿（2026 年 11 月） / The image and video generation frontier (November 2026) | ../computing/ml/noise-into-pictures/#ch10 | noise-into-pictures |
| Reftable 引用后端、SHA-256 与稀疏索引前沿 / Reftable backend, SHA-256 transition & sparse index | ../computing/software/how-git-stores-history/#ch10 | how-git-stores-history |
| GPU 的存储层次，和不做的一致性 / The GPU memory hierarchy, and the coherence it skips | ../computing/systems/how-a-gpu-computes/#ch10 | how-a-gpu-computes |
| HDR 与 PQ 曲线 / HDR and the PQ curve | ../computing/systems/how-pixels-reach-a-screen/#ch10 | how-pixels-reach-a-screen |
| 一次 read() 穿过的每一层 / Every layer one read() crosses | ../computing/systems/how-the-os-talks-to-hardware/#ch10 | how-the-os-talks-to-hardware |
| 推理时缓存键和值：以内存换运算 / Caching keys and values at inference: memory for compute | ../computing/ml/what-a-frontier-model-takes/#ch8 | what-a-frontier-model-takes |
| 格、LWE 与 ML-KEM / Lattices, learning with errors and ML-KEM | ../computing/systems/a-secret-in-public/#ch9 | a-secret-in-public |
| LLVM 前沿：MLIR、BOLT 与 CSSPGO（2026 年 11 月） / LLVM frontier: MLIR, BOLT & CSSPGO (November 2026) | ../computing/software/how-llvm-compiles-your-code/#ch10 | how-llvm-compiles-your-code |
| 度量启动：TPM 的 PCR 扩展 / Measured boot: TPM PCR extends | ../computing/systems/how-a-computer-boots/#ch10 | how-a-computer-boots |
| HBM4、共封装光学与算力前沿 / HBM4, Co-Packaged Optics, and the 2026 Frontier | ../computing/systems/why-compute-waits-for-memory/#ch10 | why-compute-waits-for-memory |
| 网络存储的前沿（截至 2026 年 11 月） / The network storage frontier (as of November 2026) | ../computing/systems/storage-over-a-network/#ch10 | storage-over-a-network |
| QUIC 热重载、Pingora 与 Envoy 架构演进 / QUIC reloads, Pingora & Envoy architectures | ../computing/software/how-nginx-handles-ten-thousand-connections/#ch10 | how-nginx-handles-ten-thousand-connections |
| FLIT 模式与前向纠错 / FLIT Mode and Forward Error Correction | ../computing/systems/how-pcie-works/#ch10 | how-pcie-works |
| PostgreSQL 18 异步 I/O、19 在线重构与 pgvector HNSW / PostgreSQL 18 AIO, 19 REPACK & pgvector HNSW Frontier | ../computing/software/how-postgresql-runs-a-query/#ch10 | how-postgresql-runs-a-query |
| 量子纠错：重复码与表面码 / Quantum error correction: repetition and surface codes | ../computing/quantum/what-quantum-computers-do/#ch10 | what-quantum-computers-do |
| React Compiler、RSC、Activity 与 ViewTransition / React Compiler, RSC, Activity, and ViewTransition | ../computing/software/how-react-updates-the-dom/#ch10 | how-react-updates-the-dom |
| 读硬盘规格表时问三件事 / Three Questions for a Drive Spec Sheet | ../computing/systems/how-sata-works/#ch10 | how-sata-works |
| 看一台机器的三个问题 / Three Questions for Reading a Machine | ../computing/systems/how-a-computer-is-wired/#ch10 | how-a-computer-is-wired |
| Redis Cluster 16,384 哈希槽与 {hash-tag} / Redis Cluster 16,384 hash slots & {hash-tag} | ../computing/software/how-redis-answers-in-microseconds/#ch9 | how-redis-answers-in-microseconds |
| 行锤与防护：TRR、RFM、PRAC / Row hammer and its defences: TRR, RFM, PRAC | ../computing/systems/how-memory-talks/#ch10 | how-memory-talks |
| SAS 的前沿（截至 2026 年 11 月） / The SAS Frontier (as of November 2026) | ../computing/systems/how-sas-works/#ch10 | how-sas-works |
| 纵向扩展、横向扩展与 UALink / Scale-up, scale-out and UALink | ../computing/systems/coherent-interconnects/#ch10 | coherent-interconnects |
| 阴影贴图、条纹和偏移 / Shadow maps, acne and bias | ../computing/software/how-threejs-draws-a-scene/#ch10 | how-threejs-draws-a-scene |
| Spectre：猜测为什么会泄露秘密 / Spectre: why guessing leaks secrets | ../computing/systems/how-a-cpu-guesses-ahead/#ch10 | how-a-cpu-guesses-ahead |
| 锁的扩展性：TAS、TTAS、排号锁与 MCS / Lock scaling: TAS, TTAS, ticket and MCS | ../computing/systems/how-cores-share-memory/#ch10 | how-cores-share-memory |
| 雷电与 USB4 的前沿（2026） / Thunderbolt and USB4 Frontier (2026) | ../computing/systems/how-thunderbolt-works/#ch10 | how-thunderbolt-works |
| USB 与雷电存储的前沿（2026 年 11 月） / The USB and Thunderbolt Storage Frontier (November 2026) | ../computing/systems/how-usb-drives-talk/#ch10 | how-usb-drives-talk |
| Turboshaft、V8 堆沙箱与 WebAssembly JSPI 前沿 / Turboshaft, V8 Heap Sandbox & WebAssembly JSPI frontier | ../computing/software/how-v8-runs-javascript/#ch10 | how-v8-runs-javascript |
| XDP 与 AF_XDP：在驱动里处理包 / XDP and AF_XDP: handling packets in the driver | ../computing/systems/how-a-nic-moves-packets/#ch10 | how-a-nic-moves-packets |
| 缓存的前沿（2026 年 11 月） / The cache frontier (November 2026) | ../computing/systems/how-cpu-caches-work/#ch11 | how-cpu-caches-work |
| 网页卡顿或掉帧时先问的三件事 / Three diagnostic questions for web page jank | ../computing/software/how-chromium-renders-a-web-page/#ch11 | how-chromium-renders-a-web-page |
| 前沿（2026 年 11 月）：几百个核心的一致性域 / Frontier (November 2026): coherence domains of hundreds of cores | ../computing/systems/how-cores-share-memory/#ch11 | how-cores-share-memory |
| 从点鼠标到屏幕变亮 / From mouse click to photons | ../computing/systems/how-pixels-reach-a-screen/#ch11 | how-pixels-reach-a-screen |
| draw call 的开销和实例化 / What a draw call costs, and instancing | ../computing/software/how-threejs-draws-a-scene/#ch11 | how-threejs-draws-a-scene |
| 少走几次门：epoll 与 io_uring / Fewer crossings: epoll and io_uring | ../computing/systems/how-the-os-talks-to-hardware/#ch11 | how-the-os-talks-to-hardware |
| 分支预测与推测执行的前沿（截至 2026 年 11 月） / The frontier of prediction and speculation (as of November 2026) | ../computing/systems/how-a-cpu-guesses-ahead/#ch11 | how-a-cpu-guesses-ahead |
| 前沿在哪（2026 年 11 月） / Where the frontier is (November 2026) | ../computing/systems/how-a-gpu-computes/#ch11 | how-a-gpu-computes |
| 封装里的一致性：MI300A 与 Grace Hopper / Coherence in one package: MI300A and Grace Hopper | ../computing/systems/coherent-interconnects/#ch11 | coherent-interconnects |
| 推理的屋顶线：为什么受内存带宽限制 / The inference roofline: why decoding is memory-bound | ../computing/ml/what-a-frontier-model-takes/#ch9 | what-a-frontier-model-takes |
| 指令集的前沿（2026 年 11 月） / The ISA frontier (November 2026) | ../computing/systems/how-a-cpu-runs-a-program/#ch11 | how-a-cpu-runs-a-program |
| 交给内核，INIT-SIPI-SIPI 叫醒其余核心 / Kernel handoff and waking the other cores with INIT-SIPI-SIPI | ../computing/systems/how-a-computer-boots/#ch11 | how-a-computer-boots |
| 乘加的延迟、吞吐和宽向量降频 / FMA latency, throughput and wide-vector clocks | ../computing/systems/how-a-cpu-does-math/#ch11 | how-a-cpu-does-math |
| 诊断芯片与程序的四个问题 / Four Questions for Any Chip or Slow Program | ../computing/systems/why-compute-waits-for-memory/#ch11 | why-compute-waits-for-memory |
| 内存的前沿（截至 2026 年 11 月） / The memory frontier (as of November 2026) | ../computing/systems/how-memory-talks/#ch11 | how-memory-talks |
| 虚拟机里的二维页表 / Two-dimensional page walks in virtual machines | ../computing/systems/how-virtual-memory-works/#ch11 | how-virtual-memory-works |
| 看到网络存储时问的三件事 / Three questions to ask about network storage | ../computing/systems/storage-over-a-network/#ch11 | storage-over-a-network |
| PCIe 7.0、8.0 与合规测试的进展 / Where PCIe 7.0, 8.0 and Compliance Stand | ../computing/systems/how-pcie-works/#ch11 | how-pcie-works |
| PostgreSQL 慢查询与膨胀诊断三问 / Three Questions for Slow or Bloated PostgreSQL Queries | ../computing/software/how-postgresql-runs-a-query/#ch11 | how-postgresql-runs-a-query |
| 后量子迁移的前沿（2026 年） / The post-quantum frontier (2026) | ../computing/systems/a-secret-in-public/#ch10 | a-secret-in-public |
| 供电前沿（2026 年 11 月） / Power-delivery frontier (November 2026) | ../computing/systems/how-power-reaches-the-cpu/#ch11 | how-power-reaches-the-cpu |
| 2026 年的前沿：硬件、量子优势与资源估计 / The 2026 frontier: hardware, advantage claims and resource estimates | ../computing/quantum/what-quantum-computers-do/#ch11 | what-quantum-computers-do |
| 网卡里的 RDMA：队列对和单边写 / RDMA inside the NIC: queue pairs and one-sided writes | ../computing/systems/how-a-nic-moves-packets/#ch11 | how-a-nic-moves-packets |
| 看到 SAS 时问三件事 / Three Questions When You See SAS | ../computing/systems/how-sas-works/#ch11 | how-sas-works |
| 看包装时问三件事 / Three Questions for a USB Speed Label | ../computing/systems/how-usb-drives-talk/#ch11 | how-usb-drives-talk |
| SCAN 逆二进制游标与扩缩容遍历 / Reverse-binary SCAN cursor across resizes | ../computing/software/how-redis-answers-in-microseconds/#ch9 | how-redis-answers-in-microseconds |
| 雷电接口是怎么工作的 / How Thunderbolt Works | ../computing/systems/how-thunderbolt-works/#ch11 | how-thunderbolt-works |
| 训练集群里的网卡：ECMP 和包喷洒 / NICs in training clusters: ECMP and packet spraying | ../computing/systems/how-a-nic-moves-packets/#ch12 | how-a-nic-moves-packets |
| Arm 与苹果的开机链 / How Arm and Apple machines boot | ../computing/systems/how-a-computer-boots/#ch12 | how-a-computer-boots |
| 显示的前沿（2026 年 11 月） / The display frontier (November 2026) | ../computing/systems/how-pixels-reach-a-screen/#ch12 | how-pixels-reach-a-screen |
| 写 GPU 代码前问三件事 / Three questions before writing GPU code | ../computing/systems/how-a-gpu-computes/#ch12 | how-a-gpu-computes |
| 互连的前沿（2026 年 11 月） / Interconnect frontier (November 2026) | ../computing/systems/coherent-interconnects/#ch12 | coherent-interconnects |
| 绕开内核，以及虚拟机里的设备 / Kernel bypass and devices in virtual machines | ../computing/systems/how-the-os-talks-to-hardware/#ch12 | how-the-os-talks-to-hardware |
| PCIe 翻倍的三种办法 / Three Ways PCIe Doubled | ../computing/systems/how-pcie-works/#ch12 | how-pcie-works |
| 量化：把权重压成更少的位 / Quantisation: fewer bits per weight | ../computing/ml/what-a-frontier-model-takes/#ch9 | what-a-frontier-model-takes |
| 射线拾取 / Picking with a raycaster | ../computing/software/how-threejs-draws-a-scene/#ch12 | how-threejs-draws-a-scene |
| 看一根内存条时问三件事 / Three questions to ask of a memory module | ../computing/systems/how-memory-talks/#ch12 | how-memory-talks |
| 看一段代码时问三件事 / Three questions about a piece of code | ../computing/systems/how-a-cpu-guesses-ahead/#ch12 | how-a-cpu-guesses-ahead |
| 看一颗芯片的缓存时问三件事 / Three questions about a chip's caches | ../computing/systems/how-cpu-caches-work/#ch12 | how-cpu-caches-work |
| 看代码、比 CPU 时问的三件事 / Three questions for code and for CPUs | ../computing/systems/how-a-cpu-runs-a-program/#ch12 | how-a-cpu-runs-a-program |
| 读量子新闻的五个问题 / Five questions for reading quantum news | ../computing/quantum/what-quantum-computers-do/#ch12 | what-quantum-computers-do |
| Redis 8 Vector Sets、kvobj 与无共享架构 / Redis 8 Vector Sets, kvobj & shared-nothing engines | ../computing/software/how-redis-answers-in-microseconds/#ch10 | how-redis-answers-in-microseconds |
| 写共享数据前问三件事 / Three questions before writing shared data | ../computing/systems/how-cores-share-memory/#ch12 | how-cores-share-memory |
| SVE、SME 和 AMX：不定宽的向量与矩阵单元 / SVE, SME and AMX: length-agnostic vectors and matrix units | ../computing/systems/how-a-cpu-does-math/#ch12 | how-a-cpu-does-math |
| 电脑降频时先查哪一段 / Which stage limits first when a PC throttles | ../computing/systems/how-power-reaches-the-cpu/#ch12 | how-power-reaches-the-cpu |
| 虚拟内存的前沿（2026 年 11 月） / The frontier of virtual memory (November 2026) | ../computing/systems/how-virtual-memory-works/#ch12 | how-virtual-memory-works |
| 开机的前沿：证书到期、开源固件与 Pluton / The frontier: certificate expiry, open firmware and Pluton | ../computing/systems/how-a-computer-boots/#ch13 | how-a-computer-boots |
| CPU 数值计算的前沿（2026 年 11 月） / The frontier of CPU arithmetic (November 2026) | ../computing/systems/how-a-cpu-does-math/#ch13 | how-a-cpu-does-math |
| 屏幕不对劲时问的三件事 / Three questions when a screen misbehaves | ../computing/systems/how-pixels-reach-a-screen/#ch13 | how-pixels-reach-a-screen |
| 看一套互连的三个问题 / Three questions to ask of an interconnect | ../computing/systems/coherent-interconnects/#ch13 | coherent-interconnects |
| 专家混合（MoE） / Mixture of experts (MoE) | ../computing/ml/what-a-frontier-model-takes/#ch10 | what-a-frontier-model-takes |
| 网卡的前沿（2026 年 11 月） / The network-card frontier (November 2026) | ../computing/systems/how-a-nic-moves-packets/#ch13 | how-a-nic-moves-packets |
| 前沿：io_uring 的安全代价、Rust 驱动、用户态 / The frontier: io_uring security, Rust drivers, user space | ../computing/systems/how-the-os-talks-to-hardware/#ch13 | how-the-os-talks-to-hardware |
| 四元数和球面插值 / Quaternions and slerp | ../computing/software/how-threejs-draws-a-scene/#ch12 | how-threejs-draws-a-scene |
| 程序慢的时候问三件事 / Three questions when a program is slow | ../computing/systems/how-virtual-memory-works/#ch13 | how-virtual-memory-works |
| 开不了机时问的三件事 / Three questions when a computer will not boot | ../computing/systems/how-a-computer-boots/#ch14 | how-a-computer-boots |
| 程序卡在 I/O 上时问的三件事 / Three questions when a program is stuck on I/O | ../computing/systems/how-the-os-talks-to-hardware/#ch14 | how-the-os-talks-to-hardware |
| 看一张网卡时问的三件事 / Three questions to ask of a network card | ../computing/systems/how-a-nic-moves-packets/#ch14 | how-a-nic-moves-packets |
| 投机解码、蒸馏与推理 token / Speculative decoding, distillation and reasoning tokens | ../computing/ml/what-a-frontier-model-takes/#ch10 | what-a-frontier-model-takes |
| WebGPU 和 three.js 的新渲染器 / WebGPU and the new three.js renderer | ../computing/software/how-threejs-draws-a-scene/#ch13 | how-threejs-draws-a-scene |
| 可解释性：消融、叠加与稀疏自编码器 / Interpretability: ablation, superposition and sparse autoencoders | ../computing/ml/what-a-frontier-model-takes/#ch11 | what-a-frontier-model-takes |
| 2026 年的前沿：算力、价格、考卷与法规 / The frontier in 2026: compute, prices, tests and law | ../computing/ml/what-a-frontier-model-takes/#ch12 | what-a-frontier-model-takes |
| 读大模型新闻时问的五个问题 / Five questions for the next AI headline | ../computing/ml/what-a-frontier-model-takes/#ch13 | what-a-frontier-model-takes |

### 10 经济与社会 / Economy & society

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 分散投资 · 相关性决定波动 / Diversification · correlation sets the wobble | ../investment/basics/diversification/#step1 | diversification#step1 |
| 风险与回报 · 风险溢价 / Risk & return · the risk premium | ../investment/basics/risk-return/#step3 | risk-return#step3 |
| 股票与债券 · 所有权与债权 / Stocks & bonds · ownership vs lending | ../investment/basics/stocks-bonds/#step5 | stocks-bonds#step5 |
| 集聚经济：挤在一起的好处有多大 / Agglomeration economies: how much crowding together pays | ../society/cities/why-cities-grow/#ch3 | why-cities-grow |
| 拍卖：报价与真话 / Auctions: bidding and telling the truth | ../math/applied/auction-basics/#step2 | auction-basics#step2 |
| 巴斯扩散模型：自己来的和被带来的 / The Bass diffusion model: arriving alone or brought along | ../history/technology/why-inventions-spread-slowly/#ch2 | why-inventions-spread-slowly |
| BATNA 和底线：谈不成时的退路 / BATNA and reservation price: your fallback and your limit | ../society/work/how-negotiation-works/#ch1 | how-negotiation-works |
| 一方盲文：六个点位，64 种图形 / The braille cell: six dots, 64 patterns | ../language/writing/how-braille-works/#ch2 | how-braille-works |
| 分支过程：平均传不开，偶尔也会爆 / Branching processes: fizzling on average, exploding now and then | ../society/networks/why-some-things-go-viral/#ch3 | why-some-things-go-viral |
| 举证责任与疑罪从无 / Burden of proof and the presumption of innocence | ../society/law/how-courts-decide/#ch2 | how-courts-decide |
| 哥伦布大交换交换了什么 / What Was Exchanged in the Columbian Exchange | ../history/economy/what-the-columbian-exchange-changed/#ch2 | what-the-columbian-exchange-changed |
| 怎么数语言：目录的规矩 / Counting languages: what a catalogue includes | ../language/change/how-many-languages-are-there/#ch2 | how-many-languages-are-there |
| 宗教人数怎么数 / Counting Religious Affiliation | ../society/religion/how-religions-spread/#ch1 | how-religions-spread |
| 关键路径法与汇合偏差：最长的线会换人 / The critical path method and merge bias: why the path moves | ../society/work/why-projects-run-late/#ch3 | why-projects-run-late |
| 夏令时改了什么 / What daylight saving time changes | ../society/cooperation/why-we-change-the-clocks/#ch1 | why-we-change-the-clocks |
| 语言的设计特征：把“有没有语言”拆开 / Design features of language | ../language/origins/do-animals-have-language/#ch1 | do-animals-have-language |
| 以牙还牙与直接回报 / Tit for tat and direct reciprocity | ../society/cooperation/why-strangers-cooperate/#ch3 | why-strangers-cooperate |
| 王朝周期：一种有争议的说法 / The dynastic cycle: a contested idea | ../history/states/why-dynasties-cycle/#ch9 | why-dynasties-cycle |
| 错误在平均数里抵消 / How errors cancel in an average | ../society/cooperation/when-crowds-are-wise/#ch2 | when-crowds-are-wise |
| 伦理框架 · 后果、权利、公平与同意 / Ethical frameworks · consequences, rights, fairness and consent | ../psychology/ethics/ethics-decisions/#step0 | ethics-decisions#step0 |
| 费率与复利 · 1% 吃掉多少 / Fees & compounding · what 1% really costs | ../investment/rates/fees-compounding/#step1 | fees-compounding#step1 |
| 母语会忘吗：离开得越早，忘得越干净 / First language attrition: can you forget your native language? | ../language/change/how-a-home-language-gets-lost/#ch1 | how-a-home-language-gets-lost |
| 旧制度的财政危机：战争借款、利息和加不上去的税 / The Old Regime's fiscal crisis: war loans, interest and blocked taxes | ../history/states/what-caused-the-french-revolution/#ch2 | what-caused-the-french-revolution |
| 采集一小时换多少 / Foraging Return Rates | ../history/economy/why-farming-began/#ch2 | why-farming-began |
| 基尼系数：意思和算法 / The Gini coefficient: meaning and calculation | ../society/inequality/why-the-rich-get-richer/#ch1 | why-the-rich-get-richer |
| 大萧条的几种解释 / Explanations of the Great Depression | ../history/economy/what-caused-the-great-depression/#ch11 | what-caused-the-great-depression |
| 水力坡度 / Hydraulic gradient | ../history/technology/how-roman-aqueducts-worked/#ch2 | how-roman-aqueducts-worked |
| 假想偏差：说的价格和真付的价格 / Hypothetical bias: stated price and paid price | ../economics/markets/will-anyone-want-it/#ch1 | will-anyone-want-it |
| 评分者效应：分数里有打分的人 / The rater effect: part of the rating is the rater | ../society/work/why-performance-ratings-go-wrong/#ch1 | why-performance-ratings-go-wrong |
| 科举制度 / The imperial examination system (keju) | ../history/states/how-the-keju-selected-officials/#ch1 | how-the-keju-selected-officials |
| 利率与债券价格 · 利率升，债价跌 / Interest rates & bond prices · rates up, prices down | ../investment/rates/interest-rates-bonds/#step3 | interest-rates-bonds#step3 |
| 学会一门外语要多少小时 / How many hours it takes to learn a language | ../language/learning/why-learning-a-language-is-hard/#ch1 | why-learning-a-language-is-hard |
| 靠左行驶的国家 / Countries that drive on the left | ../society/cooperation/why-some-countries-drive-on-the-left/#ch1 | why-some-countries-drive-on-the-left |
| 用时间差求经度 / Longitude from a time difference | ../history/technology/how-sailors-found-longitude/#ch2 | how-sailors-found-longitude |
| 机器翻译的三个阶段 / Three stages of machine translation | ../language/statistics/how-machine-translation-works/#ch2 | how-machine-translation-works |
| 马尔萨斯陷阱：技术进步变成了更多的人 / The Malthusian Trap: Progress Turned into More People | ../history/economy/why-the-industrial-revolution-started-in-britain/#ch1 | why-the-industrial-revolution-started-in-britain |
| 钱是一张人人都收的欠条 / Money as an IOU everyone accepts | ../economics/money/where-money-comes-from/#ch1 | where-money-comes-from |
| 汉字是语素音节文字：不是图画，也不是“表意” / Chinese is a morphosyllabic script: neither pictures nor ideographs | ../language/writing/how-chinese-characters-work/#ch1 | how-chinese-characters-work |
| 名义年利率、月利率与实际年利率 / Nominal rate, periodic rate and effective annual rate | ../economics/money/where-a-mortgage-payment-goes/#ch1 | where-a-mortgage-payment-goes |
| 货币的起源：以物易物，还是记账 / The Origin of Money: Barter or Bookkeeping | ../history/economy/how-money-changed-shape/#ch1 | how-money-changed-shape |
| 音位与最小对立 / Phonemes & minimal pairs | ../language/phonology/phonemes/#step1 | phonemes#step1 |
| 鼠疫的三条传播途径 / How Plague Spreads: Rats, Fleas and Lungs | ../history/economy/what-the-black-death-changed/#ch2 | what-the-black-death-changed |
| 尼罗河运石与梅勒日记 / River transport and the diary of Merer | ../history/technology/how-the-pyramids-were-built/#ch4 | how-the-pyramids-were-built |
| 碳 14 时钟：死了就停表 / The radiocarbon clock | ../history/evidence/how-carbon-dating-works/#ch1 | how-carbon-dating-works |
| 实时竞价：网页加载时的拍卖 / Real-time bidding: an auction while the page loads | ../economics/markets/how-online-ads-pay-a-page/#ch1 | how-online-ads-pay-a-page |
| 音变是成规律的：格林定律 / Regular sound change: Grimm’s law | ../language/change/how-languages-change/#ch2 | how-languages-change |
| 谢林隔离模型：温和偏好推出强烈格局 / Schelling's segregation model: mild preferences, strong patterns | ../society/networks/how-small-choices-become-big-patterns/#ch1 | how-small-choices-become-big-patterns |
| 六十进制 / Base 60 (sexagesimal) | ../history/technology/why-an-hour-has-sixty-minutes/#ch1 | why-an-hour-has-sixty-minutes |
| 手语的象似性和透明度 / Iconicity and transparency in signs | ../language/change/is-sign-language-universal/#ch4 | is-sign-language-universal |
| 数符号：字母、音节还是一字一词 / Counting signs: letters, syllables or words | ../language/writing/how-lost-scripts-are-read/#ch2 | how-lost-scripts-are-read |
| 不发音的字母 / Silent letters | ../language/writing/why-english-spelling-is-strange/#ch2 | why-english-spelling-is-strange |
| 最多的姓：前几名占了多少人 / The most common surnames and the share they cover | ../society/population/why-so-many-people-share-a-surname/#ch1 | why-so-many-people-share-a-surname |
| 平仄：平声和上、去、入 / Ping and ze: level and oblique tones | ../language/poetry/how-poems-keep-time/#ch2 | how-poems-keep-time |
| 总和生育率与更替水平 2.1 / Total fertility rate and the replacement level of 2.1 | ../society/population/why-fewer-babies/#ch2 | why-fewer-babies |
| 无知之幕 · 平均原则与最大最小原则 / The veil of ignorance · average rule vs maximin | ../psychology/ethics/veil-of-ignorance/#step0 | veil-of-ignorance#step0 |
| 五种计票规则 / Five counting rules | ../society/civics/same-votes-different-winner/#ch1 | same-votes-different-winner |
| 元音空间 · 共振峰 F1 与 F2 / Vowel space · formants F1 and F2 | ../language/phonology/vowel-space/#step1 | vowel-space#step1 |
| 支付意愿：每个人心里的最高价 / Willingness to pay | ../economics/markets/how-prices-are-chosen/#ch1 | how-prices-are-chosen |
| 齐夫定律：第二名是第一名的一半 / Zipf's law: the second is half the first | ../language/statistics/why-a-few-words-do-most-of-the-work/#ch1 | why-a-few-words-do-most-of-the-work |
| 对谁划算：杂交玉米和拖拉机 / Who it pays for: hybrid corn and the tractor | ../history/technology/why-inventions-spread-slowly/#ch3 | why-inventions-spread-slowly |
| 古代的水准测量 / Levelling in antiquity | ../history/technology/how-roman-aqueducts-worked/#ch3 | how-roman-aqueducts-worked |
| 月供公式（等额本息） / The level-payment (annuity) formula | ../economics/money/where-a-mortgage-payment-goes/#ch2 | where-a-mortgage-payment-goes |
| 糊名与誊录（匿名阅卷） / Anonymous marking | ../history/states/how-the-keju-selected-officials/#ch4 | how-the-keju-selected-officials |
| 盲文字母表的规律：十个图形加点 / The pattern in the braille alphabet: ten shapes plus dots | ../language/writing/how-braille-works/#ch3 | how-braille-works |
| 1789 年的面包账：工钱、面包价和剩下的钱 / The bread bill of 1789: wages, the price of a loaf and what was left | ../history/states/what-caused-the-french-revolution/#ch4 | what-caused-the-french-revolution |
| 比较法：倒推祖先语言 / The comparative method: reconstructing an ancestor | ../language/change/how-languages-change/#ch3 | how-languages-change |
| 错误相像时，人再多也有上限 / Why alike errors cap a crowd's accuracy | ../society/cooperation/when-crowds-are-wise/#ch4 | when-crowds-are-wise |
| 人口—财政模型（图尔钦） / The demographic-fiscal model (Turchin) | ../history/states/why-dynasties-cycle/#ch2 | why-dynasties-cycle |
| 野草怎么变成庄稼 / The Domestication Syndrome | ../history/economy/why-farming-began/#ch4 | why-farming-began |
| 夏令时是谁想出来的 / Who came up with daylight saving time | ../society/cooperation/why-we-change-the-clocks/#ch2 | why-we-change-the-clocks |
| 进度效应：推迟生育让时期生育率偏低 / The tempo effect: postponement lowers period fertility | ../society/population/why-fewer-babies/#ch3 | why-fewer-babies |
| 最早的铸币 / The First Coins | ../history/economy/how-money-changed-shape/#ch3 | how-money-changed-shape |
| 为什么疾病主要传向美洲 / Why Diseases Mostly Went One Way | ../history/economy/what-the-columbian-exchange-changed/#ch3 | what-the-columbian-exchange-changed |
| 压价：第二价格换成第一价格以后 / Bid shading: from second price to first price | ../economics/markets/how-online-ads-pay-a-page/#ch4 | how-online-ads-pay-a-page |
| 为什么听不出外语里的音 / Why adults can't hear some foreign sounds | ../language/learning/why-learning-a-language-is-hard/#ch2 | why-learning-a-language-is-hard |
| 各国基尼系数能不能直接比 / Comparing Gini coefficients by country | ../society/inequality/why-the-rich-get-richer/#ch3 | why-the-rich-get-richer |
| 元音大推移 / The Great Vowel Shift | ../language/writing/why-english-spelling-is-strange/#ch3 | why-english-spelling-is-strange |
| 光环效应：总印象渗进每一项评分 / The halo effect: one impression colours every rating | ../society/work/why-performance-ratings-go-wrong/#ch2 | why-performance-ratings-go-wrong |
| 希普斯定律：读得越多，新词来得越慢 / Heaps' law: the more you read, the slower new words come | ../language/statistics/why-a-few-words-do-most-of-the-work/#ch2 | why-a-few-words-do-most-of-the-work |
| 姓氏是怎么来的 / Where surnames come from | ../society/population/why-so-many-people-share-a-surname/#ch2 | why-so-many-people-share-a-surname |
| 高工资、廉价能源与诱致性创新（Allen） / High Wages, Cheap Energy and Induced Innovation (Allen) | ../history/economy/why-the-industrial-revolution-started-in-britain/#ch3 | why-the-industrial-revolution-started-in-britain |
| 五步抑扬格 / The iambic pentameter line | ../language/poetry/how-poems-keep-time/#ch3 | how-poems-keep-time |
| 贷款创造存款 / Loans create deposits | ../economics/money/where-money-comes-from/#ch2 | where-money-comes-from |
| 黑死病死了多少人 / How Many People Died in the Black Death | ../history/economy/what-the-black-death-changed/#ch4 | what-the-black-death-changed |
| 互通的界线：一条线切不准 / The intelligibility cut-off: no single line works | ../language/change/how-many-languages-are-there/#ch3 | how-many-languages-are-there |
| 没有 0 的位值制 / Place value without a zero | ../history/technology/why-an-hour-has-sixty-minutes/#ch3 | why-an-hour-has-sixty-minutes |
| 规划谬误：知道以前拖，还是照顺利的样子估 / The planning fallacy: planning for the best case again | ../society/work/why-projects-run-late/#ch4 | why-projects-run-late |
| 分档卖：基础版、标准版、专业版 / Versioning: basic, standard and pro | ../economics/markets/how-prices-are-chosen/#ch3 | how-prices-are-chosen |
| 罗塞塔石碑：名字是第一把钥匙 / The Rosetta Stone: names as the first key | ../language/writing/how-lost-scripts-are-read/#ch3 | how-lost-scripts-are-read |
| 碳 14 校准曲线 / Radiocarbon calibration | ../history/evidence/how-carbon-dating-works/#ch4 | how-carbon-dating-works |
| 听得懂却不肯说：接受型双语 / Receptive bilingualism: understands but does not speak | ../language/change/how-a-home-language-gets-lost/#ch2 | how-a-home-language-gets-lost |
| 有失误时要宽容：宽容版以牙还牙 / Forgiving mistakes: generous tit for tat | ../society/cooperation/why-strangers-cooperate/#ch4 | why-strangers-cooperate |
| 信徒人数的复利增长 / Compound Growth of a Religion | ../society/religion/how-religions-spread/#ch3 | how-religions-spread |
| 三分法则：一个都没有时的上限 / The rule of three: when nobody buys | ../economics/markets/will-anyone-want-it/#ch3 | will-anyone-want-it |
| 惯例：没人下令也立得住的规矩 / Convention: a rule that holds with nobody in charge | ../society/cooperation/why-some-countries-drive-on-the-left/#ch4 | why-some-countries-drive-on-the-left |
| 手语词的部件：手形、位置、动作 / The parameters of a sign: handshape, place, movement | ../language/change/is-sign-language-universal/#ch5 | is-sign-language-universal |
| 六书与三书：汉字怎样分类 / The six categories and the three: how characters are classified | ../language/writing/how-chinese-characters-work/#ch2 | how-chinese-characters-work |
| 湿沙上的雪橇 / Sledges on wet sand | ../history/technology/how-the-pyramids-were-built/#ch5 | how-the-pyramids-were-built |
| 搅局者与无关选项独立 / The spoiler effect and independence of irrelevant alternatives | ../society/civics/same-votes-different-winner/#ch2 | same-votes-different-winner |
| 证明标准：排除合理怀疑和高度盖然性 / Standard of proof: beyond a reasonable doubt | ../society/law/how-courts-decide/#ch3 | how-courts-decide |
| 结构性传播度：广播还是接力 / Structural virality: broadcast or relay | ../society/networks/why-some-things-go-viral/#ch4 | why-some-things-go-viral |
| 阈值模型：多少人先动我才跟 / Threshold models: how many must go first | ../society/networks/how-small-choices-become-big-patterns/#ch2 | how-small-choices-become-big-patterns |
| 城市标度律和它的批评者 / Urban scaling laws and their critics | ../society/cities/why-cities-grow/#ch4 | why-cities-grow |
| 蜜蜂的 8 字舞：角度是方向，时间是距离 / The waggle dance: angle for direction, time for distance | ../language/origins/do-animals-have-language/#ch2 | do-animals-have-language |
| 1929 年股市崩盘 / The Wall Street crash of 1929 | ../history/economy/what-caused-the-great-depression/#ch2 | what-caused-the-great-depression |
| 沿纬度航行与星星认路 / Latitude sailing and star wayfinding | ../history/technology/how-sailors-found-longitude/#ch4 | how-sailors-found-longitude |
| 词对齐：从成对的句子里猜词义 / Word alignment from sentence pairs | ../language/statistics/how-machine-translation-works/#ch3 | how-machine-translation-works |
| 可能成交的区间（ZOPA） / Zone of possible agreement (ZOPA) | ../society/work/how-negotiation-works/#ch2 | how-negotiation-works |
| 还款表：为什么前几年主要还利息 / The amortisation schedule: why early payments are mostly interest | ../economics/money/where-a-mortgage-payment-goes/#ch3 | where-a-mortgage-payment-goes |
| 架在拱上的水渠 / Aqueduct bridges | ../history/technology/how-roman-aqueducts-worked/#ch5 | how-roman-aqueducts-worked |
| 银行挤兑与存款保险 / Bank runs and deposit insurance | ../economics/money/where-money-comes-from/#ch3 | where-money-comes-from |
| 打包为什么能多赚 / Why bundling can earn more | ../economics/markets/how-prices-are-chosen/#ch5 | how-prices-are-chosen |
| 校准平台与多段年代 / Calibration plateaus and multiple date ranges | ../history/evidence/how-carbon-dating-works/#ch5 | how-carbon-dating-works |
| 城市大小的位序规则 / The rank-size rule for cities | ../society/cities/why-cities-grow/#ch5 | why-cities-grow |
| 减成色：同样的银，更多的钱 / Debasement: More Coins from the Same Silver | ../history/economy/how-money-changed-shape/#ch4 | how-money-changed-shape |
| 1492 年以后美洲原住民死了多少人 / How Many Indigenous People Died After 1492 | ../history/economy/what-the-columbian-exchange-changed/#ch4 | what-the-columbian-exchange-changed |
| 走红里的运气：平行世界的音乐实验 / Luck in hits: the parallel-worlds music experiment | ../society/networks/why-some-things-go-viral/#ch5 | why-some-things-go-viral |
| 夏令时省不省电 / Does daylight saving time save energy | ../society/cooperation/why-we-change-the-clocks/#ch4 | why-we-change-the-clocks |
| 迪韦尔热倾向 / Duverger's tendency | ../society/civics/same-votes-different-winner/#ch2 | same-votes-different-winner |
| 两个结局一样好的协调博弈 / A coordination game with two equally good endings | ../society/cooperation/why-some-countries-drive-on-the-left/#ch5 | why-some-countries-drive-on-the-left |
| 三级会议：按等级投票还是按人头投票 / The Estates-General: voting by order or by head | ../history/states/what-caused-the-french-revolution/#ch6 | what-caused-the-french-revolution |
| 词源改写 / Etymological respelling | ../language/writing/why-english-spelling-is-strange/#ch5 | why-english-spelling-is-strange |
| 假门测试和最小可行产品 / Fake doors and minimum viable products | ../economics/markets/will-anyone-want-it/#ch4 | will-anyone-want-it |
| 一上学，家里的语言为什么变少 / Heritage language loss after school starts | ../language/change/how-a-home-language-gets-lost/#ch3 | how-a-home-language-gets-lost |
| 农业的几个起点 / Independent Origins of Agriculture | ../history/economy/why-farming-began/#ch6 | why-farming-began |
| 间接回报：名声怎样撑住合作 / Indirect reciprocity: how reputation supports cooperation | ../society/cooperation/why-strangers-cooperate/#ch5 | why-strangers-cooperate |
| 工业启蒙：知识和手艺之间的桥（Mokyr） / The Industrial Enlightenment: Bridging Knowledge and Craft (Mokyr) | ../history/economy/why-the-industrial-revolution-started-in-britain/#ch5 | why-the-industrial-revolution-started-in-britain |
| 评分者间信度：两个主管有多一致 / Inter-rater reliability: how far two managers agree | ../society/work/why-performance-ratings-go-wrong/#ch3 | why-performance-ratings-go-wrong |
| 人少了，工资为什么涨 / Labour Scarcity and Real Wages | ../history/economy/what-the-black-death-changed/#ch6 | what-the-black-death-changed |
| 语言密度的地理 / Where languages are densest | ../language/change/how-many-languages-are-there/#ch4 | how-many-languages-are-there |
| 1714 年经度奖金 / The Longitude Prize of 1714 | ../history/technology/how-sailors-found-longitude/#ch5 | how-sailors-found-longitude |
| 象形文字：记音、记词、提示类别 / Hieroglyphs: signs for sounds, words and kinds of word | ../language/writing/how-lost-scripts-are-read/#ch4 | how-lost-scripts-are-read |
| 纳什讨价还价解：多出来的怎么分 / Nash bargaining solution: how to split the extra | ../society/work/how-negotiation-works/#ch3 | how-negotiation-works |
| 统计机器翻译：意思分乘以通顺分 / Statistical machine translation: meaning times fluency | ../language/statistics/how-machine-translation-works/#ch4 | how-machine-translation-works |
| 形声字：形旁给类别，声旁给一个被磨模糊的读音 / Phono-semantic compounds: a meaning class and a worn sound hint | ../language/writing/how-chinese-characters-work/#ch3 | how-chinese-characters-work |
| 人口惯性：已经出生的人决定未来几十年 / Population momentum: the people already born set the next decades | ../society/population/why-fewer-babies/#ch4 | why-fewer-babies |
| 搜索广告的多个位置：广义第二价格 / Search ad slots: the generalized second-price auction | ../economics/markets/how-online-ads-pay-a-page/#ch5 | how-online-ads-pay-a-page |
| 检察官谬误：吻合的概率不是无辜的概率 / Prosecutor's fallacy | ../society/law/how-courts-decide/#ch5 | how-courts-decide |
| 金字塔的坡道方案 / Pyramid ramp designs | ../history/technology/how-the-pyramids-were-built/#ch6 | how-the-pyramids-were-built |
| 有所指的报警声 / Referential alarm calls | ../language/origins/do-animals-have-language/#ch4 | do-animals-have-language |
| 考试的地区名额 / Regional examination quotas | ../history/states/how-the-keju-selected-officials/#ch6 | how-the-keju-selected-officials |
| 律诗的平仄格式：对与粘 / Regulated verse: opposition and adhesion | ../language/poetry/how-poems-keep-time/#ch4 | how-poems-keep-time |
| 随季节伸缩的小时 / Seasonal hours | ../history/technology/why-an-hour-has-sixty-minutes/#ch5 | why-an-hour-has-sixty-minutes |
| 第二语言的关键期：坎还是坡 / Critical period for second language acquisition: cliff or slope? | ../language/learning/why-learning-a-language-is-hard/#ch4 | why-learning-a-language-is-hard |
| 手语的亲缘：跟着学校走 / Sign language families: relations that follow schools | ../language/change/is-sign-language-universal/#ch6 | is-sign-language-universal |
| 小世界网络与六度分隔 / Small-world networks and six degrees | ../society/networks/how-small-choices-become-big-patterns/#ch3 | how-small-choices-become-big-patterns |
| 先讨论再估计 / Social influence on estimates | ../society/cooperation/when-crowds-are-wise/#ch5 | when-crowds-are-wise |
| 新说法怎样普及：偏好与漂变 / How new forms spread: preference and drift | ../language/change/how-languages-change/#ch4 | how-languages-change |
| 姓氏为什么会消失 / Why surnames die out | ../society/population/why-so-many-people-share-a-surname/#ch3 | why-so-many-people-share-a-surname |
| 盲文点的大小和间距 / Size and spacing of braille dots | ../language/writing/how-braille-works/#ch5 | how-braille-works |
| 税基流失：越重越逃，越逃越重 / The shrinking tax base: heavier loads, more flight | ../history/states/why-dynasties-cycle/#ch3 | why-dynasties-cycle |
| 信仰沿商路传播 / Belief Along Trade Routes | ../society/religion/how-religions-spread/#ch5 | how-religions-spread |
| 1930 年代的银行恐慌与货币收缩 / The banking panics of the 1930s and the shrinking of money | ../history/economy/what-caused-the-great-depression/#ch3 | what-caused-the-great-depression |
| 雕版与活字：两种不同的账 / Woodblocks and movable type: two different sums | ../history/technology/why-inventions-spread-slowly/#ch4 | why-inventions-spread-slowly |
| 常用词为什么短：齐夫简略律与高效编码 / Why common words are short: Zipf's law of abbreviation and efficient coding | ../language/statistics/why-a-few-words-do-most-of-the-work/#ch3 | why-a-few-words-do-most-of-the-work |
| 工作交接要排队：一天的活等一周 / Hand-offs queue up: a day of work takes a week | ../society/work/why-projects-run-late/#ch5 | why-projects-run-late |
| 庭院旧货模型：公平交易也会集中 / The yard-sale model: fair trades that concentrate wealth | ../society/inequality/why-the-rich-get-richer/#ch5 | why-the-rich-get-richer |
| 广告底价 / Floor prices for ads | ../economics/markets/how-online-ads-pay-a-page/#ch6 | how-online-ads-pay-a-page |
| 动物的叫声组合算不算句法 / Do animal call combinations count as syntax? | ../language/origins/do-animals-have-language/#ch5 | do-animals-have-language |
| 大西洋奴隶贸易 / The Atlantic Slave Trade | ../history/economy/what-the-columbian-exchange-changed/#ch6 | what-the-columbian-exchange-changed |
| BLEU 分数：量的是像不像 / BLEU score: likeness, not correctness | ../language/statistics/how-machine-translation-works/#ch6 | how-machine-translation-works |
| 缩写盲文（二级盲文） / Contracted braille (grade 2) | ../language/writing/how-braille-works/#ch7 | how-braille-works |
| 佛教传入中国与译经 / How Buddhism Took Root in China | ../society/religion/how-religions-spread/#ch6 | how-religions-spread |
| 字频与覆盖率：几千个字覆盖一本书 / Character frequency and coverage: a few thousand characters cover a book | ../language/writing/how-chinese-characters-work/#ch7 | how-chinese-characters-work |
| 十二时辰与百刻 / Chinese shichen and ke | ../history/technology/why-an-hour-has-sixty-minutes/#ch6 | why-an-hour-has-sixty-minutes |
| 大陆法系和英美法系的区别 / Common law vs civil law | ../society/law/how-courts-decide/#ch6 | how-courts-decide |
| 约好一个时刻一起换：瑞典 1967 / Changing together at one moment: Sweden, 1967 | ../society/cooperation/why-some-countries-drive-on-the-left/#ch6 | why-some-countries-drive-on-the-left |
| 超支的长尾：中间的项目不超，平均却超 80% / The long tail of overruns: the middle project is on budget, the average is not | ../society/work/why-projects-run-late/#ch6 | why-projects-run-late |
| 格子法：线形文字 B 的破译 / The grid method: how Linear B was read | ../language/writing/how-lost-scripts-are-read/#ch5 | how-lost-scripts-are-read |
| 拼写的深浅：读和写各能猜对多少 / Deep and shallow spelling systems | ../language/writing/why-english-spelling-is-strange/#ch8 | why-english-spelling-is-strange |
| 人口转变与生育率为什么下降 / The demographic transition and why fertility falls | ../society/population/why-fewer-babies/#ch5 | why-fewer-babies |
| 八股文 / The eight-legged essay | ../history/states/how-the-keju-selected-officials/#ch7 | how-the-keju-selected-officials |
| 精英过剩 / Elite overproduction | ../history/states/why-dynasties-cycle/#ch4 | why-dynasties-cycle |
| 情绪与转发 / Emotion and sharing | ../society/networks/why-some-things-go-viral/#ch6 | why-some-things-go-viral |
| 入声字与唐诗的平仄 / The entering tone and why Tang poems sound off | ../language/poetry/how-poems-keep-time/#ch6 | how-poems-keep-time |
| 等额本金与等额本息 / Equal-principal versus equal-payment repayment | ../economics/money/where-a-mortgage-payment-goes/#ch4 | where-a-mortgage-payment-goes |
| 工厂电气化与 J 曲线 / Factory electrification and the J-curve | ../history/technology/why-inventions-spread-slowly/#ch7 | why-inventions-spread-slowly |
| 先开价效应：谁先开口，开多高 / First-offer effect: who opens, and how high | ../society/work/how-negotiation-works/#ch5 | how-negotiation-works |
| 大分流：英国与江南 / The Great Divergence: Britain and the Yangzi Delta | ../history/economy/why-the-industrial-revolution-started-in-britain/#ch6 | why-the-industrial-revolution-started-in-britain |
| 1789 年大恐慌：谣言怎样沿路传开 / The Great Fear of 1789: how a rumour travelled by road | ../history/states/what-caused-the-french-revolution/#ch7 | what-caused-the-french-revolution |
| 劣币驱逐良币（格雷欣法则） / Gresham's Law | ../history/economy/how-money-changed-shape/#ch5 | how-money-changed-shape |
| 诱导需求与布雷斯悖论 / Induced demand and Braess's paradox | ../society/cities/why-cities-grow/#ch7 | why-cities-grow |
| 三代人之间，语言丢掉多少 / Language shift across three generations | ../language/change/how-a-home-language-gets-lost/#ch7 | how-a-home-language-gets-lost |
| 两次大战之间的金本位 / The gold standard between the wars | ../history/economy/what-caused-the-great-depression/#ch5 | what-caused-the-great-depression |
| 倒虹吸 / Inverted siphon | ../history/technology/how-roman-aqueducts-worked/#ch6 | how-roman-aqueducts-worked |
| 同姓率：两个陌生人同姓的机会 / Isonymy: the chance that two strangers share a surname | ../society/population/why-so-many-people-share-a-surname/#ch7 | why-so-many-people-share-a-surname |
| 语言的冗余度与熵率 / Redundancy and entropy rate of language | ../language/statistics/why-a-few-words-do-most-of-the-work/#ch4 | why-a-few-words-do-most-of-the-work |
| 航海天文钟 / The marine chronometer | ../history/technology/how-sailors-found-longitude/#ch7 | how-sailors-found-longitude |
| 中位选民定理 / The median voter theorem | ../society/civics/same-votes-different-winner/#ch3 | same-votes-different-winner |
| 农业的健康代价 / The Health Cost of Early Farming | ../history/economy/why-farming-began/#ch7 | why-farming-began |
| 偷看结果：看到赢就停 / Peeking: stopping at the first win | ../economics/markets/will-anyone-want-it/#ch6 | will-anyone-want-it |
| 员工表现：钟形还是长尾 / Employee performance: bell curve or long tail | ../society/work/why-performance-ratings-go-wrong/#ch5 | why-performance-ratings-go-wrong |
| 优先连接与枢纽：无标度网络 / Preferential attachment and hubs: scale-free networks | ../society/networks/how-small-choices-become-big-patterns/#ch4 | how-small-choices-become-big-patterns |
| 公共品实验：贡献为什么越来越少 / The public goods game: why contributions decline | ../society/cooperation/why-strangers-cooperate/#ch6 | why-strangers-cooperate |
| 金字塔怎么对准正北 / How the pyramids were aligned north | ../history/technology/how-the-pyramids-were-built/#ch8 | how-the-pyramids-were-built |
| 货币数量与通胀 / Money growth and inflation | ../economics/money/where-money-comes-from/#ch4 | where-money-comes-from |
| r 大于 g 与财富的长尾 / r > g and the tail of the wealth distribution | ../society/inequality/why-the-rich-get-richer/#ch6 | why-the-rich-get-richer |
| 储库效应 / The reservoir effect | ../history/evidence/how-carbon-dating-works/#ch7 | how-carbon-dating-works |
| 浮动价与最后几个座位 / Dynamic pricing and the last seats | ../economics/markets/how-prices-are-chosen/#ch7 | how-prices-are-chosen |
| 跟着钟，还是跟着太阳 / Living by the clock or by the sun | ../society/cooperation/why-we-change-the-clocks/#ch6 | why-we-change-the-clocks |
| 空间语法：谁对谁做了什么 / Spatial grammar: who did what to whom | ../language/change/is-sign-language-universal/#ch7 | is-sign-language-universal |
| 说话人数的排名与份额 / Speakers by rank and share | ../language/change/how-many-languages-are-there/#ch6 | how-many-languages-are-there |
| 《劳工法》：用法律压工资 / The Statute of Labourers: Capping Wages by Law | ../history/economy/what-the-black-death-changed/#ch7 | what-the-black-death-changed |
| 出人意料地受欢迎的答案 / The surprisingly popular answer | ../society/cooperation/when-crowds-are-wise/#ch7 | when-crowds-are-wise |
| 声调的产生 / Tonogenesis: where tones come from | ../language/change/how-languages-change/#ch7 | how-languages-change |
| 多少词汇量才能看懂英文 / Vocabulary coverage: how many words you need to understand | ../language/learning/why-learning-a-language-is-hard/#ch5 | why-learning-a-language-is-hard |
| 布鲁克斯定律：给延期的项目加人 / Brooks's law: adding people to a late project | ../society/work/why-projects-run-late/#ch8 | why-projects-run-late |
| 碳 14 污染与测年上限 / Contamination and the limit of radiocarbon | ../history/evidence/how-carbon-dating-works/#ch8 | how-carbon-dating-works |
| 中国的银本位与 1930 年代 / China's silver standard in the 1930s | ../history/economy/what-caused-the-great-depression/#ch8 | what-caused-the-great-depression |
| 中国的夏时制，1986 到 1991 / China’s summer time, 1986 to 1991 | ../society/cooperation/why-we-change-the-clocks/#ch7 | why-we-change-the-clocks |
| 中文盲文：声母、韵母、声调 / Chinese braille: consonant, ending, tone | ../language/writing/how-braille-works/#ch8 | how-braille-works |
| 拼音输入法与 Unicode：猜字和统一编号 / Pinyin input and Unicode: guessing characters, numbering them once | ../language/writing/how-chinese-characters-work/#ch9 | how-chinese-characters-work |
| 交子、会子和宝钞 / Paper Money in Song, Yuan and Ming China | ../history/economy/how-money-changed-shape/#ch6 | how-money-changed-shape |
| 孔多塞悖论（多数循环） / The Condorcet paradox (majority cycles) | ../society/civics/same-votes-different-winner/#ch4 | same-votes-different-winner |
| 拥堵费的实测效果 / What congestion charges have achieved | ../society/cities/why-cities-grow/#ch8 | why-cities-grow |
| 花钱罚人：惩罚能不能保住合作 / Costly punishment and cooperation | ../society/cooperation/why-strangers-cooperate/#ch7 | why-strangers-cooperate |
| 法国的十进制时间 / French decimal time | ../history/technology/why-an-hour-has-sixty-minutes/#ch8 | why-an-hour-has-sixty-minutes |
| 方言连续体：语言和方言的界线 / Dialect continuum: language or dialect | ../language/change/how-languages-change/#ch8 | how-languages-change |
| 复杂性的回报递减（泰恩特） / Diminishing returns on complexity (Tainter) | ../history/states/why-dynasties-cycle/#ch5 | why-dynasties-cycle |
| 新生的手语：尼加拉瓜和村庄手语 / Emerging sign languages: Nicaragua and the villages | ../language/change/is-sign-language-universal/#ch8 | is-sign-language-universal |
| 试很多想法，还是试准一个 / Many rough tests or one good one | ../economics/markets/will-anyone-want-it/#ch7 | will-anyone-want-it |
| 语法要专门学，还是多听就会 / Explicit and implicit grammar learning | ../language/learning/why-learning-a-language-is-hard/#ch7 | why-learning-a-language-is-hard |
| 假消息传得更快吗 / Does false news spread faster? | ../society/networks/why-some-things-go-viral/#ch7 | why-some-things-go-viral |
| 强制分布和末位淘汰 / Forced ranking and rank and yank | ../society/work/why-performance-ratings-go-wrong/#ch6 | why-performance-ratings-go-wrong |
| 友谊悖论：你的朋友比你朋友多 / The friendship paradox: your friends have more friends | ../society/networks/how-small-choices-become-big-patterns/#ch5 | how-small-choices-become-big-patterns |
| 通胀的赢家和输家 / Who wins and loses from inflation | ../economics/money/where-money-comes-from/#ch5 | where-money-comes-from |
| 多议题交换：几件事一起谈，两边都多得 / Trading across issues: how both sides gain | ../society/work/how-negotiation-works/#ch6 | how-negotiation-works |
| 代际收入流动 / Intergenerational income mobility | ../society/inequality/why-the-rich-get-richer/#ch8 | why-the-rich-get-richer |
| 9.99 元：第一个数字的重量 / Charm pricing: the weight of the first digit | ../economics/markets/how-prices-are-chosen/#ch8 | how-prices-are-chosen |
| 科举与社会流动之争 / The keju and social mobility debate | ../history/states/how-the-keju-selected-officials/#ch9 | how-the-keju-selected-officials |
| 语言竞争模型：一定有一种会赢吗 / Language competition model: must one language win? | ../language/change/how-a-home-language-gets-lost/#ch9 | how-a-home-language-gets-lost |
| 月距法 / The lunar distance method | ../history/technology/how-sailors-found-longitude/#ch8 | how-sailors-found-longitude |
| 破格：替换与诗律学者的分歧 / Metrical substitution, and how metrists disagree | ../language/poetry/how-poems-keep-time/#ch7 | how-poems-keep-time |
| 提前还款：缩短年限还是减少月供 / Prepaying: shorten the term or lower the payment | ../economics/money/where-a-mortgage-payment-goes/#ch5 | where-a-mortgage-payment-goes |
| 美洲作物与人口增长 / American Crops and Population Growth | ../history/economy/what-the-columbian-exchange-changed/#ch8 | what-the-columbian-exchange-changed |
| 最古老的语言：文字的年代不是话的年代 / The oldest language: writing is not age | ../language/change/how-many-languages-are-there/#ch7 | how-many-languages-are-there |
| 明渠流 / Open-channel flow | ../history/technology/how-roman-aqueducts-worked/#ch7 | how-roman-aqueducts-worked |
| 种地的棘轮 / The Farming Ratchet | ../history/economy/why-farming-began/#ch8 | why-farming-began |
| 把价格读成概率 / Reading a price as a probability | ../society/cooperation/when-crowds-are-wise/#ch8 | when-crowds-are-wise |
| 鼓励生育的政策效果有多大 / How much pro-natal policies achieve | ../society/population/why-fewer-babies/#ch7 | why-fewer-babies |
| 从广告主的钱到网站的收入 / From advertiser spend to page income | ../economics/markets/how-online-ads-pay-a-page/#ch7 | how-online-ads-pay-a-page |
| 建金字塔的是什么人 / Who built the pyramids | ../history/technology/how-the-pyramids-were-built/#ch9 | how-the-pyramids-were-built |
| 语言里的嵌套与记性 / Nesting in language, and its limits | ../language/origins/do-animals-have-language/#ch9 | do-animals-have-language |
| 革命为什么总是出人意料（库兰） / Why revolutions take everyone by surprise (Kuran) | ../history/states/what-caused-the-french-revolution/#ch8 | what-caused-the-french-revolution |
| S 形曲线猜不出顶 / An S-curve cannot tell you its ceiling | ../history/technology/why-inventions-spread-slowly/#ch9 | why-inventions-spread-slowly |
| 黑死病与农奴制：西欧瓦解，东欧加强 / The Black Death and Serfdom: Two Paths | ../history/economy/what-the-black-death-changed/#ch8 | what-the-black-death-changed |
| 认罪认罚与和解：多数案子怎样结束 / Plea bargains and settlements: how most cases end | ../society/law/how-courts-decide/#ch9 | how-courts-decide |
| 拼写改革的难处 / The trade-off in spelling reform | ../language/writing/why-english-spelling-is-strange/#ch9 | why-english-spelling-is-strange |
| 国家与改信 / States and Conversion | ../society/religion/how-religions-spread/#ch7 | how-religions-spread |
| 蒸汽机的效率：从纽科门到康沃尔 / Steam Engine Efficiency: From Newcomen to Cornwall | ../history/economy/why-the-industrial-revolution-started-in-britain/#ch7 | why-the-industrial-revolution-started-in-britain |
| 方向盘为什么有左有右 / Why the steering wheel is on the left or the right | ../society/cooperation/why-some-countries-drive-on-the-left/#ch9 | why-some-countries-drive-on-the-left |
| 孩子随谁姓：四条规则的后果 / Whose surname the child gets: what four rules lead to | ../society/population/why-so-many-people-share-a-surname/#ch8 | why-so-many-people-share-a-surname |
| 原文没说，译文必须说：他还是她 / What the original leaves out: he or she | ../language/statistics/how-machine-translation-works/#ch7 | how-machine-translation-works |
| 唯一解距离：要多少文字才够 / Unicity distance: how much text is enough | ../language/writing/how-lost-scripts-are-read/#ch6 | how-lost-scripts-are-read |
| 猴子打字也有齐夫律：什么解释才算解释 / Monkeys typing obey Zipf too: what counts as an explanation | ../language/statistics/why-a-few-words-do-most-of-the-work/#ch5 | why-a-few-words-do-most-of-the-work |
| 跟踪值多少钱，谁付代价 / What ad tracking is worth, and who pays | ../economics/markets/how-online-ads-pay-a-page/#ch9 | how-online-ads-pay-a-page |
| “普及越来越快”里的错觉 / The illusion in 'adoption is getting faster' | ../history/technology/why-inventions-spread-slowly/#ch10 | why-inventions-spread-slowly |
| 前沿：AI 能翻译动物吗（2026 年 12 月） / Frontier: can AI translate animals? (December 2026) | ../language/origins/do-animals-have-language/#ch10 | do-animals-have-language |
| 水渠里的水垢 / Limescale in aqueducts | ../history/technology/how-roman-aqueducts-worked/#ch8 | how-roman-aqueducts-worked |
| 藏着的底线：有得谈为什么还会谈崩 / Hidden limits: why good deals break down | ../society/work/how-negotiation-works/#ch7 | how-negotiation-works |
| 核试验碳脉冲 / The bomb pulse | ../history/evidence/how-carbon-dating-works/#ch10 | how-carbon-dating-works |
| 前沿：多行点显器和 eBraille（2026 年 12 月） / Frontier: multi-line displays and eBraille (December 2026) | ../language/writing/how-braille-works/#ch10 | how-braille-works |
| 爆款能预测吗 / Can you predict what will go viral? | ../society/networks/why-some-things-go-viral/#ch9 | why-some-things-go-viral |
| 碰巧合律的机会 / Metre by accident | ../language/poetry/how-poems-keep-time/#ch8 | how-poems-keep-time |
| 前沿：释读甲骨文、收齐罕用字、书写在变 / Frontier: deciphering oracle bones, encoding rare characters, the future of handwriting | ../language/writing/how-chinese-characters-work/#ch10 | how-chinese-characters-work |
| 群体判断研究的前沿（2026） / The frontier of collective judgement (2026) | ../society/cooperation/when-crowds-are-wise/#ch10 | when-crowds-are-wise |
| 公地悲剧与公地治理 / The tragedy of the commons and how commons are governed | ../society/cooperation/why-strangers-cooperate/#ch8 | why-strangers-cooperate |
| 看得懂却说不出：输入和输出 / Input and output: why you understand but can't speak | ../language/learning/why-learning-a-language-is-hard/#ch8 | why-learning-a-language-is-hard |
| 需求检验的未解问题（2026） / Open questions about testing demand (2026) | ../economics/markets/will-anyone-want-it/#ch10 | will-anyone-want-it |
| 还有国家会换边吗（2026 年 12 月） / Will any other country change sides? (December 2026) | ../society/cooperation/why-some-countries-drive-on-the-left/#ch10 | why-some-countries-drive-on-the-left |
| 各国改到哪一步了（2026 年 12 月） / Where each country stands (December 2026) | ../society/cooperation/why-we-change-the-clocks/#ch10 | why-we-change-the-clocks |
| 前沿：自动改错和语言模型（2026 年 12 月） / Frontier: autocorrect and language models (December 2026) | ../language/writing/why-english-spelling-is-strange/#ch10 | why-english-spelling-is-strange |
| 瘟疫与替罪羊 / Epidemics and Scapegoats | ../history/economy/what-the-black-death-changed/#ch9 | what-the-black-death-changed |
| 农业怎么传开 / How Farming Spread | ../history/economy/why-farming-began/#ch9 | why-farming-began |
| 浮动利率：利率变了月供怎么变 / Floating rates: what a rate change does to the payment | ../economics/money/where-a-mortgage-payment-goes/#ch6 | where-a-mortgage-payment-goes |
| 语言年代学：词汇时钟为什么不准 / Glottochronology: why the word clock fails | ../language/change/how-languages-change/#ch9 | how-languages-change |
| 0 的历史 / History of zero | ../history/technology/why-an-hour-has-sixty-minutes/#ch9 | why-an-hour-has-sixty-minutes |
| 工业革命的几种解释：一张账与前沿 / Explaining the Industrial Revolution: A Ledger and the Frontier | ../history/economy/why-the-industrial-revolution-started-in-britain/#ch10 | why-the-industrial-revolution-started-in-britain |
| 不平等测量的争论（2026） / The dispute over measuring inequality (2026) | ../society/inequality/why-the-rich-get-richer/#ch10 | why-the-rich-get-richer |
| 利息是时间的价格 / Interest as the price of time | ../economics/money/where-money-comes-from/#ch6 | where-money-comes-from |
| 国际手语和国家通用手语 / International Sign and national standards | ../language/change/is-sign-language-universal/#ch10 | is-sign-language-universal |
| 饥饿的法官与裁判的一致性 / Hungry judges and judicial consistency | ../society/law/how-courts-decide/#ch10 | how-courts-decide |
| 科举研究的前沿（2026） / The frontier of research on the keju (2026) | ../history/states/how-the-keju-selected-officials/#ch11 | how-the-keju-selected-officials |
| 语言停用的速度 / The rate at which languages fall silent | ../language/change/how-many-languages-are-there/#ch8 | how-many-languages-are-there |
| 保住家庭语言，什么做法有证据 / Keeping a home language: what has evidence, and what is unknown | ../language/change/how-a-home-language-gets-lost/#ch10 | how-a-home-language-gets-lost |
| 前沿：每秒多少比特，每字多少比特 / Frontier: bits per second, bits per character | ../language/statistics/why-a-few-words-do-most-of-the-work/#ch7 | why-a-few-words-do-most-of-the-work |
| 小语种为什么翻得差：句子少，还不干净 / Why small languages are translated worse | ../language/statistics/how-machine-translation-works/#ch8 | how-machine-translation-works |
| 单一品种的风险与爱尔兰大饥荒 / Monoculture Risk and the Irish Potato Famine | ../history/economy/what-the-columbian-exchange-changed/#ch9 | what-the-columbian-exchange-changed |
| 没有卫星的导航（2026） / Navigating without satellites (2026) | ../history/technology/how-sailors-found-longitude/#ch10 | how-sailors-found-longitude |
| 网络上的传播：门槛、枢纽和复杂传染 / Spreading on networks: thresholds, hubs and complex contagion | ../society/networks/how-small-choices-become-big-patterns/#ch6 | how-small-choices-become-big-patterns |
| 彼得原理：最好的员工不一定是好经理 / The Peter principle: the best worker may not be the best manager | ../society/work/why-performance-ratings-go-wrong/#ch9 | why-performance-ratings-go-wrong |
| 幽灵堵车 / Phantom traffic jams | ../society/cities/why-cities-grow/#ch9 | why-cities-grow |
| 人口前沿（2026 年 12 月） / The population frontier (December 2026) | ../society/population/why-fewer-babies/#ch10 | why-fewer-babies |
| 金本位的自动调节 / Price–Specie Flow and the Classical Gold Standard | ../history/economy/how-money-changed-shape/#ch9 | how-money-changed-shape |
| 建金字塔要多少人 / How many people built the pyramids | ../history/technology/how-the-pyramids-were-built/#ch10 | how-the-pyramids-were-built |
| 参考类预测：同类的项目最后用了计划的几倍 / Reference class forecasting: how similar projects turned out | ../society/work/why-projects-run-late/#ch9 | why-projects-run-late |
| 留下、离开与加入 / Religious Switching and Retention | ../society/religion/how-religions-spread/#ch10 | how-religions-spread |
| 史学家怎样解释法国大革命 / How historians explain the French Revolution | ../history/states/what-caused-the-french-revolution/#ch9 | what-caused-the-french-revolution |
| 斯穆特—霍利关税法 / The Smoot-Hawley tariff | ../history/economy/what-caused-the-great-depression/#ch9 | what-caused-the-great-depression |
| 国家兴亡研究的前沿（2026） / The frontier of research on state collapse (2026) | ../history/states/why-dynasties-cycle/#ch10 | why-dynasties-cycle |
| 策略投票与吉巴德–萨特斯韦特定理 / Strategic voting and the Gibbard–Satterthwaite theorem | ../society/civics/same-votes-different-winner/#ch5 | same-votes-different-winner |
| 自动续费与难取消 / Auto-renewal and hard-to-cancel subscriptions | ../economics/markets/how-prices-are-chosen/#ch9 | how-prices-are-chosen |
| 姓氏研究的前沿（2026 年 12 月） / Open questions about surnames (December 2026) | ../society/population/why-so-many-people-share-a-surname/#ch10 | why-so-many-people-share-a-surname |
| 还没破译的文字：线形文字 A、印度河、朗格朗格 / Undeciphered scripts: Linear A, Indus, rongorongo | ../language/writing/how-lost-scripts-are-read/#ch9 | how-lost-scripts-are-read |
| 未解：用的人多了，为什么还看不见效果 / Open: many users, few visible results | ../history/technology/why-inventions-spread-slowly/#ch11 | why-inventions-spread-slowly |
| 农业起源的前沿 / Open Questions on the Origins of Agriculture | ../history/economy/why-farming-began/#ch11 | why-farming-began |
| 真实年利率：内部收益率与分期手续费 / The true annual rate: IRR and flat-fee instalments | ../economics/money/where-a-mortgage-payment-goes/#ch7 | where-a-mortgage-payment-goes |
| 阿罗不可能定理 / Arrow's impossibility theorem | ../society/civics/same-votes-different-winner/#ch6 | same-votes-different-winner |
| 在家上班以后的城市（2026） / Cities after working from home (2026) | ../society/cities/why-cities-grow/#ch10 | why-cities-grow |
| 前沿：真实社交网络上的大规模实验 / Frontier: large-scale experiments on real social networks | ../society/networks/how-small-choices-become-big-patterns/#ch7 | how-small-choices-become-big-patterns |
| 梅毒起源与小冰期：前沿与争论（2026） / Syphilis Origins and the Little Ice Age: Open Questions (2026) | ../history/economy/what-the-columbian-exchange-changed/#ch10 | what-the-columbian-exchange-changed |
| 合作研究的前沿（2026） / The frontier of cooperation research (2026) | ../society/cooperation/why-strangers-cooperate/#ch10 | why-strangers-cooperate |
| 错判率和法院研究的前沿 / Wrongful conviction rates and what is not known | ../society/law/how-courts-decide/#ch11 | how-courts-decide |
| 前沿：AI 与古文字破译（2026 年 12 月） / Frontier: AI and decipherment (December 2026) | ../language/writing/how-lost-scripts-are-read/#ch10 | how-lost-scripts-are-read |
| 前沿：用数据重看 1789 / At the frontier: re-reading 1789 with data | ../history/states/what-caused-the-french-revolution/#ch10 | what-caused-the-french-revolution |
| 大萧条怎么结束：还在争的问题（2026） / What ended the Great Depression: open debates (2026) | ../history/economy/what-caused-the-great-depression/#ch10 | what-caused-the-great-depression |
| 语言变化的前沿（2026） / The frontier of language change (2026) | ../language/change/how-languages-change/#ch10 | how-languages-change |
| 前沿：记录、复兴和 AI（2026 年 12 月） / Frontier: records, revival and AI (December 2026) | ../language/change/how-many-languages-are-there/#ch10 | how-many-languages-are-there |
| 等额本息与提前还款 / Loan amortisation and extra payments | ../economics/money/where-money-comes-from/#ch7 | where-money-comes-from |
| 前沿：机器翻译赶上人了吗（2026 年 12 月） / Frontier: has machine translation caught up with people? (December 2026) | ../language/statistics/how-machine-translation-works/#ch10 | how-machine-translation-works |
| 没有黄金以后的钱：前沿与争论（2026） / Money after Gold: Open Questions (2026) | ../history/economy/how-money-changed-shape/#ch10 | how-money-changed-shape |
| 谈判研究的前沿：还不知道什么 / The frontier of negotiation research: what is not known | ../society/work/how-negotiation-works/#ch11 | how-negotiation-works |
| 网络广告的未解问题（2026） / Open questions about online ads (2026) | ../economics/markets/how-online-ads-pay-a-page/#ch10 | how-online-ads-pay-a-page |
| 绩效评估的前沿：还不知道什么 / The frontier of performance appraisal: what is not known | ../society/work/why-performance-ratings-go-wrong/#ch11 | why-performance-ratings-go-wrong |
| 古 DNA 与黑死病：前沿与争论（2026） / Ancient DNA and the Black Death: Open Questions (2026) | ../history/economy/what-the-black-death-changed/#ch11 | what-the-black-death-changed |
| 个人定价：量到了什么（2026） / Personalized pricing: what has been measured (2026) | ../economics/markets/how-prices-are-chosen/#ch10 | how-prices-are-chosen |
| 项目预测的前沿：还不知道什么 / The frontier of project forecasting: what is not known | ../society/work/why-projects-run-late/#ch10 | why-projects-run-late |
| 金字塔未解之处（2026） / What is still unknown about the pyramids (2026) | ../history/technology/how-the-pyramids-were-built/#ch11 | how-the-pyramids-were-built |
| 碳 14 测年：还没有答案的（2026） / Radiocarbon dating: open questions (2026) | ../history/evidence/how-carbon-dating-works/#ch11 | how-carbon-dating-works |
| 宗教研究里没定论的事 / Open Questions About Religion and Society | ../society/religion/how-religions-spread/#ch11 | how-religions-spread |
| 罗马的铅管 / Roman lead pipes | ../history/technology/how-roman-aqueducts-worked/#ch9 | how-roman-aqueducts-worked |
| 用 App 和 AI 学外语：还不知道什么 / Learning a language with apps and AI: what is unknown | ../language/learning/why-learning-a-language-is-hard/#ch10 | why-learning-a-language-is-hard |
| 前沿：机器翻译手语（2026 年 12 月） / Frontier: machine translation of signing (December 2026) | ../language/change/is-sign-language-universal/#ch11 | is-sign-language-universal |
| 秒的新定义（2026） / Redefining the second (2026) | ../history/technology/why-an-hour-has-sixty-minutes/#ch10 | why-an-hour-has-sixty-minutes |
| 前沿：机器写的格律诗（2026 年 12 月） / Frontier: machine verse in metre (December 2026) | ../language/poetry/how-poems-keep-time/#ch10 | how-poems-keep-time |
| 推荐系统与传播：公开了什么（2026） / Recommendation systems and spread: what is public (2026) | ../society/networks/why-some-things-go-viral/#ch10 | why-some-things-go-viral |
| 席位分配与阿拉巴马悖论 / Apportionment and the Alabama paradox | ../society/civics/same-votes-different-winner/#ch7 | same-votes-different-winner |
| 罗马水渠的未解问题（2026） / Open questions about Roman aqueducts (2026) | ../history/technology/how-roman-aqueducts-worked/#ch10 | how-roman-aqueducts-worked |
| 通胀、实际利率与提前还贷的机会成本 / Inflation, the real rate and the opportunity cost of prepaying | ../economics/money/where-a-mortgage-payment-goes/#ch8 | where-a-mortgage-payment-goes |
| 利率传导与时滞 / Monetary transmission and its lags | ../economics/money/where-money-comes-from/#ch8 | where-money-comes-from |
| 选区划分与效率差距 / Gerrymandering and the efficiency gap | ../society/civics/same-votes-different-winner/#ch8 | same-votes-different-winner |
| 购买力平价与汇率 / Purchasing power parity and exchange rates | ../economics/money/where-money-comes-from/#ch9 | where-money-comes-from |
| 拿到贷款合同时能自己算的事 / What you can work out from a loan contract | ../economics/money/where-a-mortgage-payment-goes/#ch9 | where-a-mortgage-payment-goes |
| 孔多塞陪审团定理 / Condorcet's jury theorem | ../society/civics/same-votes-different-winner/#ch9 | same-votes-different-winner |
| 怎样读“这个制度很公平” / How to read a claim that a system is fair | ../society/civics/same-votes-different-winner/#ch10 | same-votes-different-winner |
| 需求拉动与成本推动：两种通胀 / Demand-pull and cost-push: two kinds of inflation | ../economics/macro/what-makes-prices-rise/#ch2 | what-makes-prices-rise |
| 国际收支与外汇市场的供求 / The balance of payments and the FX market | ../economics/money/what-sets-an-exchange-rate/#ch1 | what-sets-an-exchange-rate |
| 泡沫与转售期权 / Bubbles and the resale option | ../investment/basics/why-markets-go-mad/#ch2 | why-markets-go-mad |
| 市值加权指数与自动调样 / Market-cap-weighted index construction and turnover | ../investment/basics/index-or-active/#ch1 | index-or-active |
| 风险厌恶与确定性等价：为什么买平均亏钱的保险 / Risk aversion and the certainty equivalent: why buy insurance that loses on average | ../economics/markets/when-buyers-cant-see-quality/#ch1 | when-buyers-cant-see-quality |
| 抵押品、折扣率与回购 / Collateral, haircuts and repo | ../economics/money/how-a-crisis-spreads/#ch2 | how-a-crisis-spreads |
| 同一条曲线，两种读法：预期和期限溢价为什么分不开 / One curve, two readings: why expectations and the term premium cannot be told apart | ../investment/rates/what-the-yield-curve-says/#ch3 | what-the-yield-curve-says |
| 现金流折现与戈登增长模型 / Discounted cash flow and the Gordon growth model | ../investment/basics/what-a-stock-is-worth/#ch3 | what-a-stock-is-worth |
| 赤字、债务与基本收支 / Deficits, debt and the primary balance | ../economics/public-finance/can-a-country-go-bankrupt/#ch2 | can-a-country-go-bankrupt |
| 远期价格与持有成本 / Forward price and cost of carry | ../investment/derivatives/a-fair-price-for-a-bet/#ch1 | a-fair-price-for-a-bet |
| 博弈论 / Game theory | ../math/applied/game-theory/#step0 | game-theory#step0 |
| GDP 三面等价与增加值 / GDP Three Ways & Value Added | ../economics/macro/how-an-economy-is-measured/#ch1 | how-an-economy-is-measured |
| 房价是地价加造价：区位与竞租曲线 / House price = land + construction: location and the bid-rent curve | ../economics/markets/why-housing-costs-so-much/#ch1 | why-housing-costs-so-much |
| 杠杆倍数：盈亏怎样被放大 / Leverage ratio: how gains and losses are multiplied | ../investment/portfolio/how-leverage-cuts-both-ways/#ch1 | how-leverage-cuts-both-ways |
| 一生的预算与储蓄率 / The lifetime budget and the saving rate | ../investment/planning/how-long-will-the-money-last/#ch1 | how-long-will-the-money-last |
| 限价订单簿：价格优先、时间优先 / The limit order book: price first, then time | ../investment/basics/how-a-trade-gets-done/#ch2 | how-a-trade-gets-done |
| 期限转换、流动性与偿付能力 / Maturity transformation, liquidity and solvency | ../economics/money/why-banks-run/#ch1 | why-banks-run |
| 均值–方差与有效前沿 / The mean–variance efficient frontier | ../investment/portfolio/how-much-risk-is-worth-taking/#ch2 | how-much-risk-is-worth-taking |
| 机制设计与拍卖 · 报价如何改变结果 / Mechanism Design & Auctions · How Bids Change Outcomes | ../math/applied/mechanism-design/#s1 | mechanism-design |
| 优先顺序与边际定价 / The merit order and marginal pricing | ../economics/markets/how-electricity-is-priced/#ch2 | how-electricity-is-priced |
| 钱的层级：谁欠你的 / The hierarchy of money: whose IOU it is | ../economics/money/what-makes-a-stablecoin-stable/#ch1 | what-makes-a-stablecoin-stable |
| 垄断定价与勒纳指数 / Monopoly pricing and the Lerner index | ../economics/markets/why-a-few-firms-win/#ch1 | why-a-few-firms-win |
| 稀缺与机会成本 / Scarcity and opportunity cost | ../demos/scarcity-moves/#c1 | scarcity-moves |
| 期权价格的五个输入：内在价值与时间价值 / The five inputs of an option's price: intrinsic and time value | ../investment/derivatives/what-the-greeks-measure/#ch1 | what-the-greeks-measure |
| 节约悖论：所有人一起省钱 / The paradox of thrift | ../economics/macro/why-recessions-happen/#ch1 | why-recessions-happen |
| 碳税：把外部成本放回价格里 / A carbon tax: putting the external cost back in the price | ../economics/public-finance/what-carbon-should-cost/#ch1 | what-carbon-should-cost |
| 明天的钱今天值多少：折现 / What tomorrow's money is worth today | ../economics/money/why-one-rate-moves-everything/#ch1 | why-one-rate-moves-everything |
| 已实现波动率的估计：收盘价与区间 / Estimating realised volatility: closing prices and the daily range | ../investment/derivatives/what-volatility-is/#ch1 | what-volatility-is |
| 索洛模型：稳态、收敛与资本的极限 / Solow Model: Steady State, Convergence and the Limits of Capital | ../economics/growth/why-some-countries-got-rich/#ch3 | why-some-countries-got-rich |
| 供需均衡 / Supply & demand equilibrium | ../math/applied/supply-demand/#step0 | supply-demand#step0 |
| 关税归宿：楔子怎么分 / Tariff incidence | ../economics/trade/who-pays-a-tariff/#ch2 | who-pays-a-tariff |
| 税负怎么分：只看弹性 / How a tax is shared: only elasticities matter | ../economics/public-finance/where-taxes-fall/#ch2 | where-taxes-fall |
| 三张财务报表的勾稽关系 / How the three financial statements link | ../investment/basics/how-to-read-financial-statements/#ch1 | how-to-read-financial-statements |
| 垂直价差与领口：用上限换成本 / Vertical spreads and collars: trading upside for cost | ../investment/derivatives/how-option-strategies-pay/#ch3 | how-option-strategies-pay |
| 工资与边际产出 / Wages and marginal product | ../economics/labour/where-wages-come-from/#ch1 | where-wages-come-from |
| The Wheel（卖看跌、接货、卖看涨的循环） / The Wheel (sell puts, take assignment, sell calls) | ../investment/derivatives/what-the-wheel-earns/#ch1 | what-the-wheel-earns |
| 加速数：投资跟着销售的变化走 / The accelerator principle | ../economics/macro/why-recessions-happen/#ch2 | why-recessions-happen |
| 应计制：收入不等于收款 / Accrual accounting: revenue is not cash | ../investment/basics/how-to-read-financial-statements/#ch5 | how-to-read-financial-statements |
| 债券久期与凸性 / Bond duration and convexity | ../economics/money/why-one-rate-moves-everything/#ch2 | why-one-rate-moves-everything |
| 碳税还是总量交易：价格与数量 / Carbon tax or cap and trade: prices against quantities | ../economics/public-finance/what-carbon-should-cost/#ch2 | what-carbon-should-cost |
| 现金担保的看跌期权 / Cash-secured put | ../investment/derivatives/what-the-wheel-earns/#ch1 | what-the-wheel-earns |
| 损失的平方律、税收驼峰与拉弗曲线 / The square law, the revenue hump and the Laffer curve | ../economics/public-finance/where-taxes-fall/#ch4 | where-taxes-fall |
| 汇率超调（多恩布什模型） / Exchange-rate overshooting (Dornbusch) | ../economics/money/what-sets-an-exchange-rate/#ch5 | what-sets-an-exchange-rate |
| 甩卖与流动性螺旋 / Fire sales and liquidity spirals | ../economics/money/how-a-crisis-spreads/#ch3 | how-a-crisis-spreads |
| 持有期回报、骑乘曲线与远期利率的打平点 / Holding-period return, roll-down and the forward as break-even | ../investment/rates/what-the-yield-curve-says/#ch4 | what-the-yield-curve-says |
| 住房供给弹性与规划管制 / Housing supply elasticity and zoning | ../economics/markets/why-housing-costs-so-much/#ch2 | why-housing-costs-so-much |
| 想法的非竞争性与半内生增长 / Non-rival Ideas and Semi-endogenous Growth | ../economics/growth/why-some-countries-got-rich/#ch6 | why-some-countries-got-rich |
| 跨式、铁鹰与蝶式：赌波动还是赌区间 / Straddles, iron condors and butterflies: betting on movement vs range | ../investment/derivatives/how-option-strategies-pay/#ch4 | how-option-strategies-pay |
| 柠檬市场与逆向选择 / The market for lemons and adverse selection | ../economics/markets/when-buyers-cant-see-quality/#ch3 | when-buyers-cant-see-quality |
| 杠杆与股本垫子 / Leverage and the equity cushion | ../economics/money/why-banks-run/#ch2 | why-banks-run |
| 套利的极限 / The limits to arbitrage | ../investment/basics/why-markets-go-mad/#ch3 | why-markets-go-mad |
| 追缴保证金与强平价 / The price of a margin call | ../investment/portfolio/how-leverage-cuts-both-ways/#ch3 | how-leverage-cuts-both-ways |
| 边际：再多一点值不值 / The margin: is one more step worth it? | ../demos/scarcity-moves/#c2 | scarcity-moves |
| 最小有效规模与自然垄断 / Minimum efficient scale and natural monopoly | ../economics/markets/why-a-few-firms-win/#ch2 | why-a-few-firms-win |
| 买方垄断与最低工资 / Monopsony and the minimum wage | ../economics/labour/where-wages-come-from/#ch2 | where-wages-come-from |
| 期权收益与看涨–看跌平价 / Option payoffs and put–call parity | ../investment/derivatives/a-fair-price-for-a-bet/#ch2 | a-fair-price-for-a-bet |
| 期权盈亏归因：Delta、Gamma、Theta、Vega 四项 / Option P&L attribution: delta, gamma, theta and vega terms | ../investment/derivatives/what-the-greeks-measure/#ch4 | what-the-greeks-measure |
| 支付清算与结算最终性 / Payment rails and settlement finality | ../economics/money/what-makes-a-stablecoin-stable/#ch2 | what-makes-a-stablecoin-stable |
| 菲利普斯曲线的斜率：变平、移动和弯曲的证据 / The Phillips curve's slope: evidence that it flattened, shifted and bends | ../economics/macro/what-makes-prices-rise/#ch3 | what-makes-prices-rise |
| 名义与实际、链式费雪指数与替代偏差 / Nominal vs Real, Chained Fisher & Substitution Bias | ../economics/macro/how-an-economy-is-measured/#ch2 | how-an-economy-is-measured |
| 本币债与外币债：谁持有国债 / Own-currency vs foreign-currency debt | ../economics/public-finance/can-a-country-go-bankrupt/#ch4 | can-a-country-go-bankrupt |
| 股票回报右偏与少数大赢家 / Right-skewed stock returns and the handful of winners | ../investment/basics/index-or-active/#ch4 | index-or-active |
| 稀缺电价：需求几乎不动时的价格 / Scarcity pricing with near-vertical demand | ../economics/markets/how-electricity-is-priced/#ch4 | how-electricity-is-priced |
| 夏普比率与资本市场线 / Sharpe ratio and the capital market line | ../investment/portfolio/how-much-risk-is-worth-taking/#ch3 | how-much-risk-is-worth-taking |
| 价格冲击的平方根规律 / Price impact and the square-root rule | ../investment/basics/how-a-trade-gets-done/#ch4 | how-a-trade-gets-done |
| 关税福利账本与最优关税 / Tariff welfare and the optimal tariff | ../economics/trade/who-pays-a-tariff/#ch3 | who-pays-a-tariff |
| 市盈率与反向 DCF / The P/E ratio and reverse DCF | ../investment/basics/what-a-stock-is-worth/#ch4 | what-a-stock-is-worth |
| 波动聚集与 GARCH(1,1) / Volatility clustering and GARCH(1,1) | ../investment/derivatives/what-volatility-is/#ch3 | what-volatility-is |
| 提取率与耗尽年数 / Withdrawal rate and depletion time | ../investment/planning/how-long-will-the-money-last/#ch4 | how-long-will-the-money-last |
| Diamond–Dybvig 挤兑博弈：两个均衡 / The Diamond–Dybvig run game: two equilibria | ../economics/money/why-banks-run/#ch4 | why-banks-run |
| 一步二叉树：复制与风险中性概率 / One-step binomial: replication and risk-neutral probability | ../investment/derivatives/a-fair-price-for-a-bet/#ch3 | a-fair-price-for-a-bet |
| 比特币是货币吗：记账单位的检验 / Is bitcoin money? The unit-of-account test | ../economics/money/what-makes-a-stablecoin-stable/#ch3 | what-makes-a-stablecoin-stable |
| 日历价差与对角价差：赌时间与期限结构 / Calendar and diagonal spreads: betting on time and term structure | ../investment/derivatives/how-option-strategies-pay/#ch5 | how-option-strategies-pay |
| 集合竞价：一个价格成交最多 / The call auction: one price, the most shares | ../investment/basics/how-a-trade-gets-done/#ch5 | how-a-trade-gets-done |
| 席勒市盈率（CAPE） / Shiller's cyclically adjusted P/E (CAPE) | ../investment/basics/what-a-stock-is-worth/#ch5 | what-a-stock-is-worth |
| 现金转换周期与自给增速 / The cash conversion cycle and self-funded growth | ../investment/basics/how-to-read-financial-statements/#ch6 | how-to-read-financial-statements |
| 寡头竞争：古诺、伯特兰与 HHI / Oligopoly: Cournot, Bertrand and the HHI | ../economics/markets/why-a-few-firms-win/#ch3 | why-a-few-firms-win |
| 备兑看涨与卖出看跌的等价 / Covered call and short put: the same payoff | ../investment/derivatives/what-the-wheel-earns/#ch2 | what-the-wheel-earns |
| CPI 权重、等价租金 OER 与质量调整 / CPI Weights, Owners' Equivalent Rent & Hedonic Adjustment | ../economics/macro/how-an-economy-is-measured/#ch3 | how-an-economy-is-measured |
| 估计误差：最优组合为什么不稳 / Estimation error: why optimal portfolios are unstable | ../investment/portfolio/how-much-risk-is-worth-taking/#ch6 | how-much-risk-is-worth-taking |
| Gamma 与 Theta 的交换：时间损耗是 Gamma 的租金 / The gamma–theta trade-off: time decay is the rent on gamma | ../investment/derivatives/what-the-greeks-measure/#ch5 | what-the-greeks-measure |
| 通胀预期：锚住与松动 / Inflation expectations: anchored and de-anchored | ../economics/macro/what-makes-prices-rise/#ch4 | what-makes-prices-rise |
| 死亡螺旋、强制参保与核保 / Death spirals, mandates and underwriting | ../economics/markets/when-buyers-cant-see-quality/#ch4 | when-buyers-cant-see-quality |
| 幸存者偏差与区分运气和本事 / Survivorship bias, mean reversion, and telling skill from luck | ../investment/basics/index-or-active/#ch5 | index-or-active |
| 碰一次就出局：触线概率 / Touching the line once: the chance of a margin call | ../investment/portfolio/how-leverage-cuts-both-ways/#ch4 | how-leverage-cuts-both-ways |
| 边际减排成本曲线与等边际原则 / The marginal abatement cost curve and the equimarginal principle | ../economics/public-finance/what-carbon-should-cost/#ch3 | what-carbon-should-cost |
| 边际税率、平均税率与断崖 / Marginal and average tax rates, and notches | ../economics/public-finance/where-taxes-fall/#ch5 | where-taxes-fall |
| 乘数–加速数：周期为什么会自己摆 / Why cycles oscillate: multiplier–accelerator | ../economics/macro/why-recessions-happen/#ch3 | why-recessions-happen |
| 风光、鸭子曲线与负电价 / Renewables, the duck curve and negative prices | ../economics/markets/how-electricity-is-priced/#ch6 | how-electricity-is-priced |
| 杠杆目标与顺周期 / Leverage targeting and procyclicality | ../economics/money/how-a-crisis-spreads/#ch4 | how-a-crisis-spreads |
| S − I = CA：逆差是储蓄减投资 / S − I = CA | ../economics/trade/who-pays-a-tariff/#ch5 | who-pays-a-tariff |
| 回报顺序风险 / Sequence-of-returns risk | ../investment/planning/how-long-will-the-money-last/#ch5 | how-long-will-the-money-last |
| 做空与逼空 / Short selling and the short squeeze | ../investment/basics/why-markets-go-mad/#ch4 | why-markets-go-mad |
| 技能溢价：教育与技术的赛跑 / The skill premium: the race between education and technology | ../economics/labour/where-wages-come-from/#ch4 | where-wages-come-from |
| 主权违约与债务重组 / Sovereign default and restructuring | ../economics/public-finance/can-a-country-go-bankrupt/#ch5 | can-a-country-go-bankrupt |
| 沉没成本 / Sunk cost | ../demos/scarcity-moves/#c2 | scarcity-moves |
| ACM 与 Kim–Wright：期限溢价的两种估计 / ACM and Kim–Wright: two estimates of the term premium | ../investment/rates/what-the-yield-curve-says/#ch5 | what-the-yield-curve-says |
| 不可能三角与汇率制度 / The trilemma and exchange-rate regimes | ../economics/money/what-sets-an-exchange-rate/#ch7 | what-sets-an-exchange-rate |
| 住房使用成本与租售比 / The user cost of housing and the price-to-rent ratio | ../economics/markets/why-housing-costs-so-much/#ch3 | why-housing-costs-so-much |
| 从一排期权到 30 天的方差（VIX 算法） / From a strip of options to 30-day variance (how the VIX is computed) | ../investment/derivatives/what-volatility-is/#ch4 | what-volatility-is |
| 赖特定律：累计产量翻倍，成本降一截 / Wright's Law: Each Doubling of Output Cuts Cost | ../economics/growth/why-some-countries-got-rich/#ch7 | why-some-countries-got-rich |
| 收益率曲线、即期利率与远期利率 / Yield curve, spot and forward rates | ../economics/money/why-one-rate-moves-everything/#ch3 | why-one-rate-moves-everything |
| 逆向选择与买卖价差 / Adverse selection and the bid–ask spread | ../investment/basics/how-a-trade-gets-done/#ch6 | how-a-trade-gets-done |
| 共同持仓与甩卖传染 / Common holdings and fire-sale contagion | ../economics/money/how-a-crisis-spreads/#ch5 | how-a-crisis-spreads |
| 交换与比较优势 / Trade and comparative advantage | ../demos/scarcity-moves/#c3 | scarcity-moves |
| CRR 二叉树与美式期权 / The CRR binomial tree and American options | ../investment/derivatives/a-fair-price-for-a-bet/#ch4 | a-fair-price-for-a-bet |
| 货币危机与投机攻击 / Currency crises and speculative attacks | ../economics/money/what-sets-an-exchange-rate/#ch8 | what-sets-an-exchange-rate |
| 免赔额菜单与筛选 / Deductible menus and screening | ../economics/markets/when-buyers-cant-see-quality/#ch5 | when-buyers-cant-see-quality |
| 按 Delta 挑行权价 / Choosing a strike by delta | ../investment/derivatives/what-the-wheel-earns/#ch3 | what-the-wheel-earns |
| 人口与增长：劳动年龄人口见顶以后 / Demographics and Growth: After the Working-Age Peak | ../economics/growth/why-some-countries-got-rich/#ch8 | why-some-countries-got-rich |
| 杜邦分解：净资产收益率的三块 / DuPont analysis: the three parts of ROE | ../investment/basics/how-to-read-financial-statements/#ch7 | how-to-read-financial-statements |
| 股权风险溢价 / The equity risk premium | ../investment/basics/what-a-stock-is-worth/#ch6 | what-a-stock-is-worth |
| ETF 申购赎回机制与套利带 / ETF creation–redemption and the arbitrage band | ../investment/basics/index-or-active/#ch7 | index-or-active |
| 强制平仓的连锁 / A cascade of forced liquidations | ../investment/portfolio/how-leverage-cuts-both-ways/#ch5 | how-leverage-cuts-both-ways |
| 自由进入、沉没成本与可竞争市场 / Free entry, sunk costs and contestable markets | ../economics/markets/why-a-few-firms-win/#ch4 | why-a-few-firms-win |
| 折年率、基数效应、季节调整与数据修订 / Annualised Rates, Base Effects, Seasonal Adjustment & Revisions | ../economics/macro/how-an-economy-is-measured/#ch4 | how-an-economy-is-measured |
| 凸性、免疫与哑铃型组合 / Convexity, immunisation and the barbell | ../investment/rates/what-the-yield-curve-says/#ch7 | what-the-yield-curve-says |
| 信息瀑布与羊群效应 / Information cascades and herding | ../investment/basics/why-markets-go-mad/#ch5 | why-markets-go-mad |
| 银行账簿的利率风险：未实现亏损与未保险存款 / Interest-rate risk in the banking book: unrealised losses and uninsured deposits | ../economics/money/why-banks-run/#ch5 | why-banks-run |
| 库存周期与牛鞭效应 / Inventory cycles and the bullwhip effect | ../economics/macro/why-recessions-happen/#ch4 | why-recessions-happen |
| IV crush：财报前后的事件波动率 / IV crush: event volatility around earnings | ../investment/derivatives/what-the-greeks-measure/#ch6 | what-the-greeks-measure |
| 月供上限、首付与信贷推房价 / Payment caps, down payments and credit-driven prices | ../economics/markets/why-housing-costs-so-much/#ch4 | why-housing-costs-so-much |
| 胜率高不等于期望为正：期权的概率与赔率 / High probability of profit is not positive expected value | ../investment/derivatives/how-option-strategies-pay/#ch6 | how-option-strategies-pay |
| 现收现付养老金与抚养比 / Pay-as-you-go pensions and the dependency ratio | ../economics/public-finance/can-a-country-go-bankrupt/#ch6 | can-a-country-go-bankrupt |
| 碳的社会成本与折现率之争 / The social cost of carbon and the discount-rate dispute | ../economics/public-finance/what-carbon-should-cost/#ch4 | what-carbon-should-cost |
| 稳定币怎样保持 1 美元：储备、赎回与套利 / How a stablecoin keeps its peg: reserves, redemption and arbitrage | ../economics/money/what-makes-a-stablecoin-stable/#ch4 | what-makes-a-stablecoin-stable |
| 储能套利：低买高卖，再压平价差 / Storage arbitrage: buying the trough, selling the peak | ../economics/markets/how-electricity-is-priced/#ch7 | how-electricity-is-priced |
| 生存曲线与冈珀茨定律 / Survival curves and the Gompertz law | ../investment/planning/how-long-will-the-money-last/#ch6 | how-long-will-the-money-last |
| 汇率抵消、贸易改道与报复 / Exchange-rate offset, trade diversion and retaliation | ../economics/trade/who-pays-a-tariff/#ch6 | who-pays-a-tariff |
| 任务模型：替代效应、生产率效应与新任务 / The task model: displacement, productivity and new tasks | ../economics/labour/where-wages-come-from/#ch6 | where-wages-come-from |
| 预期假说、期限溢价与收益率曲线倒挂 / Expectations, term premium and yield-curve inversion | ../economics/money/why-one-rate-moves-everything/#ch4 | why-one-rate-moves-everything |
| 方差风险溢价：隐含为什么常高于实现 / The variance risk premium: why implied usually exceeds realised | ../investment/derivatives/what-volatility-is/#ch5 | what-volatility-is |
| 增值税：按增加值一路抵扣 / VAT: tax on value added, credited down the chain | ../economics/public-finance/where-taxes-fall/#ch6 | where-taxes-fall |
| 波动拖累：算术平均与几何平均 / Volatility drag: arithmetic and geometric returns | ../investment/portfolio/how-much-risk-is-worth-taking/#ch7 | how-much-risk-is-worth-taking |
| 工资–物价螺旋与压通胀的代价 / Wage–price spirals and the cost of disinflation | ../economics/macro/what-makes-prices-rise/#ch5 | what-makes-prices-rise |
| 资产负债表衰退：一起还债 / Balance-sheet recessions | ../economics/macro/why-recessions-happen/#ch6 | why-recessions-happen |
| 鲍莫尔成本病 / Baumol's cost disease | ../economics/labour/where-wages-come-from/#ch8 | where-wages-come-from |
| 存款保险、最后贷款人与资本规则 / Deposit insurance, the lender of last resort and capital rules | ../economics/money/why-banks-run/#ch7 | why-banks-run |
| CAPM 与 β / CAPM and beta | ../investment/basics/what-a-stock-is-worth/#ch7 | what-a-stock-is-worth |
| 气候的尾部风险怎么计价 / Pricing climate tail risk | ../economics/public-finance/what-carbon-should-cost/#ch5 | what-carbon-should-cost |
| 传染：一家倒下怎么带倒别家 / Contagion: how one failure topples others | ../economics/money/how-a-crisis-spreads/#ch7 | how-a-crisis-spreads |
| 杠杆基金的每日重置 / The daily reset of leveraged funds | ../investment/portfolio/how-leverage-cuts-both-ways/#ch6 | how-leverage-cuts-both-ways |
| 通缩与债务通缩：日本与中国 / Deflation and debt deflation: Japan and China | ../economics/macro/what-makes-prices-rise/#ch7 | what-makes-prices-rise |
| 出口管制与卡脖子点 / Export controls and chokepoints | ../economics/trade/who-pays-a-tariff/#ch7 | who-pays-a-tariff |
| 外币债与资产负债表效应 / Foreign-currency debt and balance-sheet effects | ../economics/money/what-sets-an-exchange-rate/#ch9 | what-sets-an-exchange-rate |
| 几何布朗运动与波动率 / Geometric Brownian motion and volatility | ../investment/derivatives/a-fair-price-for-a-bet/#ch5 | a-fair-price-for-a-bet |
| 格罗斯曼–斯蒂格利茨悖论与主动/被动均衡 / The Grossman–Stiglitz paradox and the active–passive equilibrium | ../investment/basics/index-or-active/#ch8 | index-or-active |
| 人口、城镇化与住房建设量 / Population, urbanisation and how much gets built | ../economics/markets/why-housing-costs-so-much/#ch5 | why-housing-costs-so-much |
| 制度、追赶与中等收入陷阱 / Institutions, Catch-up and the Middle-Income Trap | ../economics/growth/why-some-countries-got-rich/#ch8 | why-some-countries-got-rich |
| 曲线的三种动法：水平、斜率、曲率 / Level, slope and curvature | ../investment/rates/what-the-yield-curve-says/#ch8 | what-the-yield-curve-says |
| 长寿风险与年金 / Longevity risk and annuities | ../investment/planning/how-long-will-the-money-last/#ch7 | how-long-will-the-money-last |
| 缺失的钱与容量电价 / The missing money and capacity payments | ../economics/markets/how-electricity-is-priced/#ch8 | how-electricity-is-priced |
| 网络效应与临界规模 / Network effects and critical mass | ../economics/markets/why-a-few-firms-win/#ch5 | why-a-few-firms-win |
| 期权保证金与资金效率：定义风险与裸卖 / Option margin and buying power: defined risk vs naked shorts | ../investment/derivatives/how-option-strategies-pay/#ch7 | how-option-strategies-pay |
| 订单送去哪里：暗池与订单流付款 / Order routing: dark pools and payment for order flow | ../investment/basics/how-a-trade-gets-done/#ch7 | how-a-trade-gets-done |
| 购买力平价 PPP、均值与中位数及基尼系数 / Purchasing Power Parity, Mean vs Median & Gini Coefficient | ../economics/macro/how-an-economy-is-measured/#ch5 | how-an-economy-is-measured |
| 权利金不等于利润：净值 = 现金 + 股票 − 期权负债 / Premium is not profit: equity = cash + stock − option liability | ../investment/derivatives/what-the-wheel-earns/#ch5 | what-the-wheel-earns |
| 限价、短缺与排队 / Price controls and shortages | ../economics/public-finance/where-taxes-fall/#ch8 | where-taxes-fall |
| 价格是一条信息 / Price is a piece of information | ../demos/scarcity-moves/#c4 | scarcity-moves |
| 前景理论与损失厌恶 / Prospect theory and loss aversion | ../investment/basics/why-markets-go-mad/#ch6 | why-markets-go-mad |
| 再平衡与分散收益 / Rebalancing and the diversification return | ../investment/portfolio/how-much-risk-is-worth-taking/#ch8 | how-much-risk-is-worth-taking |
| 准备金、利率走廊与地板体系 / Reserves, the corridor and the floor system | ../economics/money/why-one-rate-moves-everything/#ch5 | why-one-rate-moves-everything |
| 延迟退休这根杠杆 / The retirement-age lever | ../economics/public-finance/can-a-country-go-bankrupt/#ch7 | can-a-country-go-bankrupt |
| Rho、利率与股息对期权价格的影响 / Rho: how rates and dividends move option prices | ../investment/derivatives/what-the-greeks-measure/#ch7 | what-the-greeks-measure |
| 股票回购、稀释与每股收益 / Share buybacks, dilution and EPS | ../investment/basics/how-to-read-financial-statements/#ch8 | how-to-read-financial-statements |
| 信号：文凭、保修、口碑与花钱证明自己 / Signalling: diplomas, warranties, reputation and costly proof | ../economics/markets/when-buyers-cant-see-quality/#ch6 | when-buyers-cant-see-quality |
| 脱锚与挤兑：储备、流动性和算法螺旋 / Depegs and runs: reserves, liquidity and the algorithmic spiral | ../economics/money/what-makes-a-stablecoin-stable/#ch5 | what-makes-a-stablecoin-stable |
| 波动率期限结构与 VIX 期货的展期 / The volatility term structure and the roll of VIX futures | ../investment/derivatives/what-volatility-is/#ch6 | what-volatility-is |
| AI 与就业的证据 / Evidence on AI and jobs | ../economics/labour/where-wages-come-from/#ch10 | where-wages-come-from |
| AI 能把生产率提高多少：任务模型、J 曲线与证据 / How Much Can AI Raise Productivity: Task Models, the J-Curve and the Evidence | ../economics/growth/why-some-countries-got-rich/#ch9 | why-some-countries-got-rich |
| 自动稳定器与政策时滞 / Automatic stabilisers and policy lags | ../economics/macro/why-recessions-happen/#ch7 | why-recessions-happen |
| 2026 年底的银行与挤兑风险 / Banks and run risk at the end of 2026 | ../economics/money/why-banks-run/#ch8 | why-banks-run |
| 布莱克–斯科尔斯公式与方程 / The Black–Scholes formula and equation | ../investment/derivatives/a-fair-price-for-a-bet/#ch6 | a-fair-price-for-a-bet |
| 碳泄漏与碳边境调节 / Carbon leakage and border carbon adjustment | ../economics/public-finance/what-carbon-should-cost/#ch6 | what-carbon-should-cost |
| 央行数字货币的设计：数字人民币和数字欧元 / CBDC design: the e-CNY and the digital euro | ../economics/money/what-makes-a-stablecoin-stable/#ch8 | what-makes-a-stablecoin-stable |
| 信贷周期与明斯基时刻 / The credit cycle and the Minsky moment | ../economics/money/how-a-crisis-spreads/#ch8 | how-a-crisis-spreads |
| 处置效应与过度交易 / The disposition effect and overtrading | ../investment/basics/why-markets-go-mad/#ch7 | why-markets-go-mad |
| 利润质量与常见的美化手法 / Earnings quality and common accounting tricks | ../investment/basics/how-to-read-financial-statements/#ch9 | how-to-read-financial-statements |
| 应急金：自己给自己的保险 / The emergency fund as self-insurance | ../investment/planning/how-long-will-the-money-last/#ch9 | how-long-will-the-money-last |
| 对齐仓位再比较：一张合约与满仓持有 / Matching exposure before comparing: one contract against all-in | ../investment/derivatives/what-the-wheel-earns/#ch6 | what-the-wheel-earns |
| 因子模型与 α / Factor models and alpha | ../investment/basics/what-a-stock-is-worth/#ch7 | what-a-stock-is-worth |
| 财政乘数 / The fiscal multiplier | ../economics/public-finance/can-a-country-go-bankrupt/#ch8 | can-a-country-go-bankrupt |
| 房子作为资产与抵押品：价格与信贷的回路 / Housing as asset and collateral: the price–credit loop | ../economics/markets/why-housing-costs-so-much/#ch6 | why-housing-costs-so-much |
| 铸币税与恶性通胀 / Seigniorage and hyperinflation | ../economics/macro/what-makes-prices-rise/#ch9 | what-makes-prices-rise |
| 激励 / Incentives | ../demos/scarcity-moves/#c5 | scarcity-moves |
| 指数与主动之争的前沿（2026 年 12 月） / Index vs. active: the frontier (December 2026) | ../investment/basics/index-or-active/#ch10 | index-or-active |
| 倒挂是降息预期还是期限溢价太低 / Is an inversion rate-cut expectations or a low term premium? | ../investment/rates/what-the-yield-curve-says/#ch9 | what-the-yield-curve-says |
| 凯利公式：下多大注 / The Kelly criterion | ../investment/portfolio/how-much-risk-is-worth-taking/#ch9 | how-much-risk-is-worth-taking |
| U-3 与 U-6 失业率、贝弗里奇曲线与奥肯定律 / U-3 vs U-6 Unemployment, Beveridge Curve & Okun's Law | ../economics/macro/how-an-economy-is-measured/#ch6 | how-an-economy-is-measured |
| 对走不了的东西征税：土地税与资本化 / Taxing what cannot move: land taxes and capitalisation | ../economics/public-finance/where-taxes-fall/#ch10 | where-taxes-fall |
| 度电成本 LCOE 与捕获价格 / LCOE and the capture price | ../economics/markets/how-electricity-is-priced/#ch10 | how-electricity-is-priced |
| 锁定、路径依赖与转换成本 / Lock-in, path dependence and switching costs | ../economics/markets/why-a-few-firms-win/#ch6 | why-a-few-firms-win |
| 转嫁率与双重差分 / Measuring pass-through | ../economics/trade/who-pays-a-tariff/#ch8 | who-pays-a-tariff |
| 道德风险、自付比例与委托—代理 / Moral hazard, co-payment and principal–agent | ../economics/markets/when-buyers-cant-see-quality/#ch7 | when-buyers-cant-see-quality |
| 期权策略的前沿（2026 年 12 月） / Option strategies: the frontier (December 2026) | ../investment/derivatives/how-option-strategies-pay/#ch10 | how-option-strategies-pay |
| 组合的希腊字母：把策略读成净 Delta、Gamma、Theta、Vega / Position Greeks: reading a strategy as net delta, gamma, theta and vega | ../investment/derivatives/what-the-greeks-measure/#ch8 | what-the-greeks-measure |
| 人民币中间价与有管理的浮动 / The renminbi fixing and the managed float | ../economics/money/what-sets-an-exchange-rate/#ch10 | what-sets-an-exchange-rate |
| 股票交收周期：T+1 的两种意思 / The stock settlement cycle: what T+1 means | ../investment/basics/how-a-trade-gets-done/#ch8 | how-a-trade-gets-done |
| 合成杠杆：没有借款的杠杆 / Synthetic leverage: leverage without a loan | ../investment/portfolio/how-leverage-cuts-both-ways/#ch8 | how-leverage-cuts-both-ways |
| 泰勒规则与自然利率 r* / The Taylor rule and the neutral rate r* | ../economics/money/why-one-rate-moves-everything/#ch6 | why-one-rate-moves-everything |
| 波动率研究的前沿（2026 年 12 月） / Volatility research: the frontier (December 2026) | ../investment/derivatives/what-volatility-is/#ch10 | what-volatility-is |
| 经济周期、潜在产出与萨姆规则 / Business Cycles, Potential Output & the Sahm Rule | ../economics/macro/how-an-economy-is-measured/#ch7 | how-an-economy-is-measured |
| 碳定价的前沿：覆盖、价格与实测效果 / The carbon-pricing frontier: coverage, prices and measured effects | ../economics/public-finance/what-carbon-should-cost/#ch7 | what-carbon-should-cost |
| 信贷配给：银行为什么不随便放贷 / Credit rationing: why banks refuse rather than raise rates | ../economics/markets/when-buyers-cant-see-quality/#ch8 | when-buyers-cant-see-quality |
| 信用利差：违约概率 × 违约损失 / Credit spread: default probability × loss given default | ../investment/rates/what-the-yield-curve-says/#ch10 | what-the-yield-curve-says |
| 有效市场与过度波动 / Efficient markets and excess volatility | ../investment/basics/what-a-stock-is-worth/#ch8 | what-a-stock-is-worth |
| 电力市场前沿（2026 年 12 月） / The electricity-market frontier (December 2026) | ../economics/markets/how-electricity-is-priced/#ch11 | how-electricity-is-priced |
| 财务报告的前沿（2026） / The frontier of financial reporting (2026) | ../investment/basics/how-to-read-financial-statements/#ch10 | how-to-read-financial-statements |
| 希腊字母与 Delta 对冲 / The Greeks and delta hedging | ../investment/derivatives/a-fair-price-for-a-bet/#ch7 | a-fair-price-for-a-bet |
| 住房前沿（2026 年 12 月） / The housing frontier (December 2026) | ../economics/markets/why-housing-costs-so-much/#ch7 | why-housing-costs-so-much |
| 2021–2026 年通胀的分解证据 / Decomposing the 2021–2026 inflations | ../economics/macro/what-makes-prices-rise/#ch10 | what-makes-prices-rise |
| 领先指标与衰退预测的记录 / Leading indicators and the forecasting record | ../economics/macro/why-recessions-happen/#ch8 | why-recessions-happen |
| 杠杆研究的争论（2026） / Disputes about leverage (2026) | ../investment/portfolio/how-leverage-cuts-both-ways/#ch10 | how-leverage-cuts-both-ways |
| 市场会失灵 / Markets can fail | ../demos/scarcity-moves/#c6 | scarcity-moves |
| 交易制度的争论（2026） / Market structure: what is disputed (2026) | ../investment/basics/how-a-trade-gets-done/#ch11 | how-a-trade-gets-done |
| 新凯恩斯模型与菲利普斯曲线 / The New Keynesian model and the Phillips curve | ../economics/money/why-one-rate-moves-everything/#ch7 | why-one-rate-moves-everything |
| 期权希腊字母的前沿（2026 年 12 月） / Option Greeks: the frontier (December 2026) | ../investment/derivatives/what-the-greeks-measure/#ch10 | what-the-greeks-measure |
| 组合研究的前沿（2026） / Portfolio research frontier (2026) | ../investment/portfolio/how-much-risk-is-worth-taking/#ch10 | how-much-risk-is-worth-taking |
| 2026 年的国债读数：美国、日本、中国 / Public debt in 2026: US, Japan, China | ../economics/public-finance/can-a-country-go-bankrupt/#ch9 | can-a-country-go-bankrupt |
| 反身性：价格反过来改变价值 / Reflexivity: prices that change the fundamentals | ../investment/basics/why-markets-go-mad/#ch9 | why-markets-go-mad |
| 定投与一次投入 / Regular investing against a lump sum | ../investment/planning/how-long-will-the-money-last/#ch10 | how-long-will-the-money-last |
| 美元为什么是世界货币 / Why the dollar is the world's currency | ../economics/money/what-sets-an-exchange-rate/#ch11 | what-sets-an-exchange-rate |
| 有存入时的收益和回撤 / Returns and drawdowns with deposits | ../investment/derivatives/what-the-wheel-earns/#ch7 | what-the-wheel-earns |
| 证券化与影子银行 / Securitisation and shadow banking | ../economics/money/how-a-crisis-spreads/#ch9 | how-a-crisis-spreads |
| 稳定币的法律：GENIUS 法案、MiCA 和香港《稳定币条例》 / Stablecoin law: the GENIUS Act, MiCA and Hong Kong's Stablecoins Ordinance | ../economics/money/what-makes-a-stablecoin-stable/#ch9 | what-makes-a-stablecoin-stable |
| 关税实证前沿（2026） / Tariff evidence frontier (2026) | ../economics/trade/who-pays-a-tariff/#ch9 | who-pays-a-tariff |
| 税与限价的证据（2026 年 12 月） / Evidence on taxes and price caps (December 2026) | ../economics/public-finance/where-taxes-fall/#ch11 | where-taxes-fall |
| 双边平台定价与竞争瓶颈 / Two-sided platform pricing and the competitive bottleneck | ../economics/markets/why-a-few-firms-win/#ch7 | why-a-few-firms-win |
| 主动管理的算术与指数基金 / The arithmetic of active management and index funds | ../investment/basics/what-a-stock-is-worth/#ch9 | what-a-stock-is-worth |
| 2026 年的行为金融前沿 / Behavioural finance in 2026 | ../investment/basics/why-markets-go-mad/#ch11 | why-markets-go-mad |
| 信用分是怎么来的 / Where a credit score comes from | ../economics/markets/when-buyers-cant-see-quality/#ch9 | when-buyers-cant-see-quality |
| 2020 年 3 月的“抢现金” / The March 2020 dash for cash | ../economics/money/how-a-crisis-spreads/#ch10 | how-a-crisis-spreads |
| 数据回路与学习曲线 / Data feedback loops and learning curves | ../economics/markets/why-a-few-firms-win/#ch8 | why-a-few-firms-win |
| 2026 年底的美元、人民币和去美元化证据 / The dollar, the renminbi and de-dollarisation evidence in late 2026 | ../economics/money/what-sets-an-exchange-rate/#ch12 | what-sets-an-exchange-rate |
| 股票久期与房贷可负担性 / Equity duration and mortgage affordability | ../economics/money/why-one-rate-moves-everything/#ch8 | why-one-rate-moves-everything |
| 增长来自思想 / Growth comes from ideas | ../demos/scarcity-moves/#c7 | scarcity-moves |
| 隐含波动率、微笑与肥尾 / Implied volatility, the smile and fat tails | ../investment/derivatives/a-fair-price-for-a-bet/#ch8 | a-fair-price-for-a-bet |
| 评级、垃圾债与违约扎堆 / Ratings, junk bonds and clustered defaults | ../investment/rates/what-the-yield-curve-says/#ch11 | what-the-yield-curve-says |
| 模型定价的期权回测 / Option backtests on model prices | ../investment/derivatives/what-the-wheel-earns/#ch8 | what-the-wheel-earns |
| 2020 年以来的衰退与预测（前沿） / Recessions and recession calls since 2020 (frontier) | ../economics/macro/why-recessions-happen/#ch9 | why-recessions-happen |
| 退休收入研究前沿（2026） / Retirement income research (2026) | ../investment/planning/how-long-will-the-money-last/#ch11 | how-long-will-the-money-last |
| 索洛增长核算与全要素生产率（TFP） / Solow Growth Accounting & Total Factor Productivity | ../economics/macro/how-an-economy-is-measured/#ch8 | how-an-economy-is-measured |
| 稳定币和央行数字货币的现状：2026 年 11 月 / Stablecoins and CBDCs in November 2026 | ../economics/money/what-makes-a-stablecoin-stable/#ch10 | what-makes-a-stablecoin-stable |
| GDP 之外：家务、折旧、灾难悖论与卫星账户 / Beyond GDP: Home Production, Depreciation & Disaster Paradox | ../economics/macro/how-an-economy-is-measured/#ch9 | how-an-economy-is-measured |
| 赫斯顿随机波动率模型 / The Heston stochastic volatility model | ../investment/derivatives/a-fair-price-for-a-bet/#ch9 | a-fair-price-for-a-bet |
| 不偷看未来的回测：信号、成交和成本 / A backtest that does not peek: signals, fills and costs | ../investment/derivatives/what-the-wheel-earns/#ch9 | what-the-wheel-earns |
| 大数据定价、基因信息与参保规则的前沿 / Data-driven pricing, genetic information and enrolment rules: the frontier | ../economics/markets/when-buyers-cant-see-quality/#ch10 | when-buyers-cant-see-quality |
| 利率平价与套利交易 / Interest parity and the carry trade | ../economics/money/why-one-rate-moves-everything/#ch9 | why-one-rate-moves-everything |
| 非银行金融与杠杆（2026） / Non-bank finance and leverage (2026) | ../economics/money/how-a-crisis-spreads/#ch11 | how-a-crisis-spreads |
| 你的支出是别人的收入 / Your spending is someone else's income | ../demos/scarcity-moves/#c8 | scarcity-moves |
| 2026 年的估值、集中度与 AI 投资之争 / Valuations, concentration and the AI-investment debate in 2026 | ../investment/basics/what-a-stock-is-worth/#ch11 | what-a-stock-is-worth |
| 捆绑、自我优待与纵向一体化 / Tying, self-preferencing and vertical integration | ../economics/markets/why-a-few-firms-win/#ch9 | why-a-few-firms-win |
| 2022–2026 年：倒挂、解除倒挂与美债收益率上涨 / 2022–2026: inversion, un-inversion and rising Treasury yields | ../investment/rates/what-the-yield-curve-says/#ch12 | what-the-yield-curve-says |
| 除息前的提前行权 / Early exercise before an ex-dividend date | ../investment/derivatives/what-the-wheel-earns/#ch10 | what-the-wheel-earns |
| 前沿测量：免费数字品、GDP-B、2025 SNA 与实时预测 / Measurement Frontier: Free Digital Goods, GDP-B, 2025 SNA & Nowcasting | ../economics/macro/how-an-economy-is-measured/#ch10 | how-an-economy-is-measured |
| 收入流向稀缺的一方 / Income flows to the scarce | ../demos/scarcity-moves/#c9 | scarcity-moves |
| 互通、多归属：赢家通吃不是必然 / Interoperability and multi-homing: winner-take-all is not inevitable | ../economics/markets/why-a-few-firms-win/#ch10 | why-a-few-firms-win |
| 保证金、杠杆与中央清算 / Margin, leverage and central clearing | ../investment/derivatives/a-fair-price-for-a-bet/#ch9 | a-fair-price-for-a-bet |
| 零利率下限、前瞻指引与量化宽松 / Zero lower bound, forward guidance and QE | ../economics/money/why-one-rate-moves-everything/#ch10 | why-one-rate-moves-everything |
| 政府债务动态与 r − g / Government debt dynamics and r − g | ../economics/money/why-one-rate-moves-everything/#ch11 | why-one-rate-moves-everything |
| 套期保值、基差风险与名义本金 / Hedging, basis risk and notional amounts | ../investment/derivatives/a-fair-price-for-a-bet/#ch10 | a-fair-price-for-a-bet |
| 制度与信任 / Institutions and trust | ../demos/scarcity-moves/#c10 | scarcity-moves |
| 测量市场势力与反垄断的几派立场 / Measuring market power and the antitrust schools | ../economics/markets/why-a-few-firms-win/#ch11 | why-a-few-firms-win |
| 卖权指数与波动率风险溢价 / Put-writing indices and the volatility risk premium | ../investment/derivatives/what-the-wheel-earns/#ch11 | what-the-wheel-earns |
| AI：思考的价格崩塌 / AI: the price of thinking collapses | ../demos/scarcity-moves/#c11 | scarcity-moves |
| AI 产业链的市场结构与各地反垄断 / Market structure of the AI stack and antitrust worldwide | ../economics/markets/why-a-few-firms-win/#ch12 | why-a-few-firms-win |
| 2026 年底的主要央行与仍在争论的问题 / Major central banks in late 2026 and the open debates | ../economics/money/why-one-rate-moves-everything/#ch12 | why-one-rate-moves-everything |
| 衍生品市场的前沿（2026 年 11 月） / The frontier of derivatives markets (November 2026) | ../investment/derivatives/a-fair-price-for-a-bet/#ch11 | a-fair-price-for-a-bet |
| 工作与工资：AI 替代的是任务 / Work and wages: AI replaces tasks | ../demos/scarcity-moves/#c12 | scarcity-moves |
| 什么变便宜，什么变贵 / What gets cheaper, what gets dearer | ../demos/scarcity-moves/#c13 | scarcity-moves |
| AI 之后的整体预言 / A forecast for after AI | ../demos/scarcity-moves/#c14 | scarcity-moves |

### 11 技术与设备 / Technology & devices

| 概念 | 来源 | 课程 |
| --- | --- | --- |
| 主动降噪：用反相声抵消噪声 / Active noise cancellation: subtracting sound with its opposite | ../tech/home/how-noise-cancelling-works/#ch1 | how-noise-cancelling-works |
| 混凝与絮凝：让细粒抱成团 / Coagulation and flocculation: making fine grains clump | ../tech/water/how-tap-water-reaches-you/#ch2 | how-tap-water-reaches-you |
| GPS 怎样定位：伪距与钟差 / How GPS finds you: pseudoranges and clock bias | ../tech/devices/inside-a-phone/#gps | inside-a-phone |
| 转动惯量与电网频率 / Inertia and grid frequency | ../tech/energy/how-electricity-reaches-you/#ch1 | how-electricity-reaches-you |
| 蒸发吸热、凝结放热：制冷剂与沸点 / Evaporation absorbs heat, condensation releases it: refrigerants and boiling point | ../tech/home/how-a-heat-pump-moves-heat/#ch1 | how-a-heat-pump-moves-heat |
| 奥托循环与压缩比 / The Otto cycle and compression ratio | ../tech/vehicles/how-an-engine-moves-a-car/#ch2 | how-an-engine-moves-a-car |
| 光电容积脉搏波：用光数心跳 / Photoplethysmography: counting heartbeats with light | ../tech/devices/what-a-smartwatch-can-measure/#ch2 | what-a-smartwatch-can-measure |
| 二维码的三个大方框：1:1:3:1:1 / QR finder patterns: the 1:1:3:1:1 squares | ../tech/devices/how-qr-codes-work/#ch2 | how-qr-codes-work |
| 存水弯与下水道坡度 / Traps and sewer slopes | ../tech/water/where-wastewater-goes/#ch2 | where-wastewater-goes |
| 扩频码与相关接收 / Spreading codes and correlation | ../tech/networks/how-gps-finds-you/#ch3 | how-gps-finds-you |
| X 光衰减：骨头为什么是白的 / X-ray attenuation: why bone shows up white | ../tech/medical/how-we-see-inside-the-body/#ch1 | how-we-see-inside-the-body |
| 加速度计：弹簧上的检测质量 / Accelerometer: a proof mass on a spring | ../tech/devices/inside-a-phone/#accel | inside-a-phone |
| 活性污泥：养一池细菌吃污水 / Activated sludge: bacteria that eat sewage | ../tech/water/where-wastewater-goes/#ch5 | where-wastewater-goes |
| 延迟决定能消到多高的频率 / Delay sets the highest frequency that can be cancelled | ../tech/home/how-noise-cancelling-works/#ch3 | how-noise-cancelling-works |
| CT：从投影重建断面（拉东变换与滤波反投影） / CT: rebuilding a slice from projections (Radon transform and filtered back-projection) | ../tech/medical/how-we-see-inside-the-body/#ch2 | how-we-see-inside-the-body |
| 扭矩、功率与变速箱 / Torque, power and the gearbox | ../tech/vehicles/how-an-engine-moves-a-car/#ch4 | how-an-engine-moves-a-car |
| 调速器下垂与自动发电控制 / Governor droop and automatic generation control | ../tech/energy/how-electricity-reaches-you/#ch2 | how-electricity-reaches-you |
| 运动伪影与节奏锁定 / Motion artefacts and cadence lock | ../tech/devices/what-a-smartwatch-can-measure/#ch3 | what-a-smartwatch-can-measure |
| 歪着拍的二维码怎么摆正 / Straightening a tilted QR code: the homography | ../tech/devices/how-qr-codes-work/#ch3 | how-qr-codes-work |
| 卫星几何与误差放大 / Satellite geometry and error magnification | ../tech/networks/how-gps-finds-you/#ch4 | how-gps-finds-you |
| 斯托克斯沉降：越小沉得越慢 / Stokes settling: smaller sinks far more slowly | ../tech/water/how-tap-water-reaches-you/#ch2 | how-tap-water-reaches-you |
| 蒸气压缩循环：压缩、冷凝、节流、蒸发 / The vapour-compression cycle: compress, condense, throttle, evaporate | ../tech/home/how-a-heat-pump-moves-heat/#ch2 | how-a-heat-pump-moves-heat |
| 能效比 COP 和它的卡诺上限 / The coefficient of performance and its Carnot ceiling | ../tech/home/how-a-heat-pump-moves-heat/#ch3 | how-a-heat-pump-moves-heat |
| 惯性导航为什么会漂 / Why dead reckoning drifts | ../tech/devices/inside-a-phone/#accel | inside-a-phone |
| 消毒的 CT 值：浓度乘以时间 / CT value: disinfection is concentration times time | ../tech/water/how-tap-water-reaches-you/#ch4 | how-tap-water-reaches-you |
| 反馈降噪、啸叫与水床效应 / Feedback cancelling, howling and the waterbed effect | ../tech/home/how-noise-cancelling-works/#ch6 | how-noise-cancelling-works |
| 心率变异性（RMSSD）与漏拍 / Heart rate variability (RMSSD) and missed beats | ../tech/devices/what-a-smartwatch-can-measure/#ch4 | what-a-smartwatch-can-measure |
| 电离层延迟与双频改正 / Ionospheric delay and dual-frequency correction | ../tech/networks/how-gps-finds-you/#ch5 | how-gps-finds-you |
| 跟着负荷曲线调度 / Following the load curve | ../tech/energy/how-electricity-reaches-you/#ch3 | how-electricity-reaches-you |
| 电动机怎么产生扭矩 / How an electric motor makes torque | ../tech/vehicles/how-an-engine-moves-a-car/#ch5 | how-an-engine-moves-a-car |
| 除氮除磷与富营养化 / Removing nitrogen and phosphorus: eutrophication | ../tech/water/where-wastewater-goes/#ch6 | where-wastewater-goes |
| 二维码怎样把文字写成格子 / How text becomes a QR code | ../tech/devices/how-qr-codes-work/#ch4 | how-qr-codes-work |
| B 超：回声时间、声阻抗和多普勒 / Ultrasound: echo timing, acoustic impedance and Doppler | ../tech/medical/how-we-see-inside-the-body/#ch3 | how-we-see-inside-the-body |
| 自适应滤波与 LMS / Adaptive filters and LMS | ../tech/home/how-noise-cancelling-works/#ch7 | how-noise-cancelling-works |
| 电容触摸屏与插值定位 / Capacitive touch and interpolation | ../tech/devices/inside-a-phone/#touch | inside-a-phone |
| 汽车每一百公里的能量账 / Where a car's energy goes over 100 km | ../tech/vehicles/how-an-engine-moves-a-car/#ch6 | how-an-engine-moves-a-car |
| 低温下的热泵：平衡点、辅助加热和除霜 / Heat pumps in the cold: balance point, backup heat and defrost | ../tech/home/how-a-heat-pump-moves-heat/#ch4 | how-a-heat-pump-moves-heat |
| 为什么用高压输电 / Why transmission uses high voltage | ../tech/energy/how-electricity-reaches-you/#ch4 | how-electricity-reaches-you |
| 核磁共振成像：进动、T1/T2 和 k 空间 / MRI: precession, T1/T2 and k-space | ../tech/medical/how-we-see-inside-the-body/#ch5 | how-we-see-inside-the-body |
| 多径与城市峡谷 / Multipath and urban canyons | ../tech/networks/how-gps-finds-you/#ch6 | how-gps-finds-you |
| 血氧仪：两种颜色的光与肤色证据 / Pulse oximetry: two colours of light, and the evidence on skin tone | ../tech/devices/what-a-smartwatch-can-measure/#ch5 | what-a-smartwatch-can-measure |
| 二维码纠错等级 L、M、Q、H / QR code error correction levels L, M, Q and H | ../tech/devices/how-qr-codes-work/#ch6 | how-qr-codes-work |
| 余氯：自来水为什么有氯味 / Chlorine residual: why tap water smells | ../tech/water/how-tap-water-reaches-you/#ch5 | how-tap-water-reaches-you |
| 河流的氧垂曲线与生化需氧量 / The oxygen sag and biochemical oxygen demand | ../tech/water/where-wastewater-goes/#ch7 | where-wastewater-goes |
| 房子漏多少热：UA、度日数和采暖费 / How much heat a house loses: UA, degree days and the heating bill | ../tech/home/how-a-heat-pump-moves-heat/#ch5 | how-a-heat-pump-moves-heat |
| 载波相位与厘米级定位 / Carrier phase and centimetre positioning | ../tech/networks/how-gps-finds-you/#ch10 | how-gps-finds-you |
| 手表卡路里为什么误差大 / Why calories on a watch are far off | ../tech/devices/what-a-smartwatch-can-measure/#ch6 | what-a-smartwatch-can-measure |
| 被动隔音，以及为什么还听得见人声 / Passive isolation, and why voices still get through | ../tech/home/how-noise-cancelling-works/#ch8 | how-noise-cancelling-works |
| 二维码的花纹（掩码） / QR code masking and penalty scores | ../tech/devices/how-qr-codes-work/#ch8 | how-qr-codes-work |
| 辐射剂量：毫希沃特、本底和各种检查 / Radiation dose: millisieverts, background and common scans | ../tech/medical/how-we-see-inside-the-body/#ch9 | how-we-see-inside-the-body |
| 动能回收与高速风阻 / Regenerative braking and motorway drag | ../tech/vehicles/how-an-engine-moves-a-car/#ch7 | how-an-engine-moves-a-car |
| 化粪池原理与安全的厕所 / Septic tanks and safe sanitation | ../tech/water/where-wastewater-goes/#ch9 | where-wastewater-goes |
| 散粒噪声与多帧叠加 / Shot noise and frame stacking | ../tech/devices/inside-a-phone/#camera | inside-a-phone |
| 变压器与交直流之争 / The transformer and AC vs DC | ../tech/energy/how-electricity-reaches-you/#ch5 | how-electricity-reaches-you |
| 水塔与水头：水面多高，压力多大 / Water towers and head: height sets the pressure | ../tech/water/how-tap-water-reaches-you/#ch6 | how-tap-water-reaches-you |
| 室内定位与多源融合 / Indoor positioning and combined clues | ../tech/networks/how-gps-finds-you/#ch8 | how-gps-finds-you |
| 医学影像的前沿：光子计数 CT、全身 PET、便携和超高场核磁 / The medical imaging frontier: photon-counting CT, total-body PET, portable and ultra-high-field MRI | ../tech/medical/how-we-see-inside-the-body/#ch10 | how-we-see-inside-the-body |
| 同色异谱：屏幕怎样骗过眼睛 / Metamerism: how a screen fools the eye | ../tech/devices/inside-a-phone/#screen | inside-a-phone |
| 管网漏损与水锤 / Leaking mains and water hammer | ../tech/water/how-tap-water-reaches-you/#ch7 | how-tap-water-reaches-you |
| 扫码诈骗与看网址 / QR code scams and checking the address | ../tech/devices/how-qr-codes-work/#ch11 | how-qr-codes-work |
| 制冷剂的账：臭氧层和全球变暖潜能值 / The refrigerant bill: ozone and global warming potential | ../tech/home/how-a-heat-pump-moves-heat/#ch6 | how-a-heat-pump-moves-heat |
| 三相电 / Three-phase power | ../tech/energy/how-electricity-reaches-you/#ch6 | how-electricity-reaches-you |
| 通透模式 / Transparency mode | ../tech/home/how-noise-cancelling-works/#ch9 | how-noise-cancelling-works |
| 手表的健康提醒有几成是真的 / How many smartwatch alerts are real | ../tech/devices/what-a-smartwatch-can-measure/#ch9 | what-a-smartwatch-can-measure |
| 从油井到车轮：电车和电网 / Well-to-wheel emissions and the grid | ../tech/vehicles/how-an-engine-moves-a-car/#ch8 | how-an-engine-moves-a-car |
| 湿巾能冲马桶吗：哪些东西不能冲 / What not to flush: wet wipes, grease and medicines | ../tech/water/where-wastewater-goes/#ch11 | where-wastewater-goes |
| 汽车动力的前沿（2026） / The frontier of car powertrains (2026) | ../tech/vehicles/how-an-engine-moves-a-car/#ch10 | how-an-engine-moves-a-car |
| 饮用水的前沿（2026） / The frontier of drinking water (2026) | ../tech/water/how-tap-water-reaches-you/#ch10 | how-tap-water-reaches-you |
| 鸭子曲线与净负荷 / The duck curve and net load | ../tech/energy/how-electricity-reaches-you/#ch8 | how-electricity-reaches-you |
| 热泵的前沿：房子当电池、严寒实测、工业高温热泵 / The heat pump frontier: houses as batteries, cold-climate field data, industrial high-temperature heat pumps | ../tech/home/how-a-heat-pump-moves-heat/#ch7 | how-a-heat-pump-moves-heat |
| 降噪的前沿：更早听到、适应每个人、挑着消 / The noise-cancelling frontier: hear earlier, fit each wearer, choose what to remove | ../tech/home/how-noise-cancelling-works/#ch11 | how-noise-cancelling-works |
| 压缩：只存猜不中的部分 / Compression: store only the surprise | ../tech/devices/inside-a-phone/#compress | inside-a-phone |
| 卫星导航前沿（2026） / The satellite navigation frontier (2026) | ../tech/networks/how-gps-finds-you/#ch10 | how-gps-finds-you |
| 二维码的前沿（2026） / The frontier of two-dimensional codes (2026) | ../tech/devices/how-qr-codes-work/#ch10 | how-qr-codes-work |
| 污水的前沿（2026） / The frontier of wastewater (2026) | ../tech/water/where-wastewater-goes/#ch10 | where-wastewater-goes |
| 可穿戴健康监测：未解的问题（2026） / Wearable health monitoring: open questions (2026) | ../tech/devices/what-a-smartwatch-can-measure/#ch10 | what-a-smartwatch-can-measure |
| 储能与往返效率 / Grid storage and round-trip efficiency | ../tech/energy/how-electricity-reaches-you/#ch9 | how-electricity-reaches-you |
| 路径损耗与香农容量 / Path loss and Shannon capacity | ../tech/devices/inside-a-phone/#radio | inside-a-phone |
| 连锁停电与低频减载 / Cascading blackouts and load shedding | ../tech/energy/how-electricity-reaches-you/#ch10 | how-electricity-reaches-you |
| 汉明码：多发三个比特改正一个错 / Hamming code: three extra bits fix one error | ../tech/devices/inside-a-phone/#ecc | inside-a-phone, how-much-a-wire-can-carry |
| 基站切换与迟滞 / Cell handover and hysteresis | ../tech/devices/inside-a-phone/#handover | inside-a-phone |
| 电池内阻：电量为什么会跳 / Battery internal resistance: why the percentage jumps | ../tech/devices/inside-a-phone/#battery | inside-a-phone |
| 看懂任何设备的三个问题 / Three questions for any device | ../tech/devices/inside-a-phone/#method | inside-a-phone |
| 光伏效应：光子把电子踢过带隙 / The photovoltaic effect: photons lift electrons across the band gap | ../tech/energy/how-a-solar-cell-works/#ch1 | how-a-solar-cell-works |
| 掺杂与载流子 / Doping and carriers | ../tech/semiconductors/why-chips-are-hard/#ch1 | why-chips-are-hard |
| 压缩的底：哈夫曼与算术编码 / The floor of compression: Huffman and arithmetic coding | ../tech/networks/how-much-a-wire-can-carry/#ch2 | how-much-a-wire-can-carry |
| 压缩就是预测 / Compression is prediction | ../tech/networks/how-much-a-wire-can-carry/#ch3 | how-much-a-wire-can-carry |
| pn 结与二极管 / The pn junction and diode | ../tech/semiconductors/why-chips-are-hard/#ch2 | why-chips-are-hard |
| 太阳能电池的 I–V 曲线与最大功率点 / The solar cell I–V curve and the maximum power point | ../tech/energy/how-a-solar-cell-works/#ch2 | how-a-solar-cell-works |
| 噪声信道与容量 / Noisy channels and capacity | ../tech/networks/how-much-a-wire-can-carry/#ch4 | how-much-a-wire-can-carry |
| MOSFET 与亚阈值摆幅 / MOSFET and subthreshold swing | ../tech/semiconductors/why-chips-are-hard/#ch3 | why-chips-are-hard |
| 肖克利–奎伊瑟极限 / The Shockley–Queisser limit | ../tech/energy/how-a-solar-cell-works/#ch3 | how-a-solar-cell-works |
| 登纳德缩放的终结 / The end of Dennard scaling | ../tech/semiconductors/why-chips-are-hard/#ch4 | why-chips-are-hard |
| 组件、遮挡与光伏系统损失 / Modules, shading and PV system losses | ../tech/energy/how-a-solar-cell-works/#ch4 | how-a-solar-cell-works |
| 香农–哈特利公式：带宽和信噪比 / Shannon–Hartley: bandwidth and signal-to-noise ratio | ../tech/networks/how-much-a-wire-can-carry/#ch5 | how-much-a-wire-can-carry |
| 日照、倾角与光伏的容量因子 / Insolation, tilt and the capacity factor of solar | ../tech/energy/how-a-solar-cell-works/#ch5 | how-a-solar-cell-works |
| 信道编码定理与 −1.59 dB / The noisy-channel coding theorem and −1.59 dB | ../tech/networks/how-much-a-wire-can-carry/#ch6 | how-much-a-wire-can-carry |
| 光刻分辨率 / Lithographic resolution | ../tech/semiconductors/why-chips-are-hard/#ch5 | why-chips-are-hard |
| EUV 光刻 / EUV lithography | ../tech/semiconductors/why-chips-are-hard/#ch6 | why-chips-are-hard |
| 里德–所罗门码 / Reed–Solomon codes | ../tech/networks/how-much-a-wire-can-carry/#ch8 | how-much-a-wire-can-carry |
| 叠层电池与钙钛矿 / Tandem cells and perovskites | ../tech/energy/how-a-solar-cell-works/#ch6 | how-a-solar-cell-works |
| LDPC 码与置信传播 / LDPC codes and belief propagation | ../tech/networks/how-much-a-wire-can-carry/#ch9 | how-much-a-wire-can-carry |
| 工艺节点与晶体管密度 / Process nodes and transistor density | ../tech/semiconductors/why-chips-are-hard/#ch7 | why-chips-are-hard |
| 光伏前沿：效率纪录、钙钛矿寿命与产业（2026） / The PV frontier: efficiency records, perovskite lifetime and the industry (2026) | ../tech/energy/how-a-solar-cell-works/#ch7 | how-a-solar-cell-works |
| FinFET、全环绕栅极与 CFET / FinFET, gate-all-around and CFET | ../tech/semiconductors/why-chips-are-hard/#ch8 | why-chips-are-hard |
| 极化码 / Polar codes | ../tech/networks/how-much-a-wire-can-carry/#ch10 | how-much-a-wire-can-carry |
| 导线电阻与 RC 延迟 / Wire resistance and RC delay | ../tech/semiconductors/why-chips-are-hard/#ch9 | why-chips-are-hard |
| QAM 调制与自适应编码 / QAM and adaptive modulation | ../tech/networks/how-much-a-wire-can-carry/#ch11 | how-much-a-wire-can-carry |
| 良率与晶圆成本 / Yield and wafer cost | ../tech/semiconductors/why-chips-are-hard/#ch10 | why-chips-are-hard |
| 多天线 MIMO 的容量 / MIMO capacity | ../tech/networks/how-much-a-wire-can-carry/#ch12 | how-much-a-wire-can-carry |
| 离极限还有多远：光纤、5G、6G / How close to the limit: fibre, 5G and 6G | ../tech/networks/how-much-a-wire-can-carry/#ch13 | how-much-a-wire-can-carry |
| 半导体前沿（2026） / Semiconductor frontier (2026) | ../tech/semiconductors/why-chips-are-hard/#ch11 | why-chips-are-hard |

<!-- /GENERATED:atlas-nodes -->

<!-- GENERATED:registry-concepts -->
## 页面 → 概念 → 锚点（生成，勿手改）

519 个页面拥有 2659 个图谱概念 · 由 scripts/build-registry.cjs 从 site-registry.json 生成（概念 = atlas/data.js 里 primary 课程是该页的节点；顺序同首页登记顺序）。登记或改动页面后重跑 `node scripts/build-registry.cjs`；不要再在本文件里手写逐页概念表（2026-11-16 起，上面的手写表保留为历史记录）。

### 冰冻泡泡怎么做，为什么会结出冰花 / How to Make Frozen Soap Bubbles, and Why They Freeze

`physics/thermal/frozen-bubble/` · lesson

| 概念 | 深链 |
| --- | --- |
| 冰冻肥皂泡 · 薄膜里的结晶 / Frozen soap bubbles · ice in a thin film | `physics/thermal/frozen-bubble/#step0` |

### 升压与降压 · 能量去哪了？ / Buck & Boost · Follow the Energy

`physics/circuits/power-converters/` · lesson

| 概念 | 深链 |
| --- | --- |
| Boost 升压电路 / Boost converter | `physics/circuits/power-converters/#step5` |
| Buck 降压电路 / Buck converter | `physics/circuits/power-converters/#step4` |
| 电容与电场储能 / Capacitor & electric energy | `physics/circuits/power-converters/#step2` |
| 电感与磁场储能 / Inductor & magnetic energy | `physics/circuits/power-converters/#step1` |
| 电压、电流与功率 / Voltage, current & power | `physics/circuits/power-converters/#step0` |
| 脉宽调制 PWM / Pulse-width modulation | `physics/circuits/power-converters/#step3` |
| 开关与二极管 / Switches & diodes | `physics/circuits/power-converters/#step3` |

### 稀缺会搬家 / Scarcity Moves

`demos/scarcity-moves/` · essay

| 概念 | 深链 |
| --- | --- |
| 稀缺与机会成本 / Scarcity and opportunity cost | `demos/scarcity-moves/#c1` |
| 边际：再多一点值不值 / The margin: is one more step worth it? | `demos/scarcity-moves/#c2` |
| 沉没成本 / Sunk cost | `demos/scarcity-moves/#c2` |
| 交换与比较优势 / Trade and comparative advantage | `demos/scarcity-moves/#c3` |
| 价格是一条信息 / Price is a piece of information | `demos/scarcity-moves/#c4` |
| 激励 / Incentives | `demos/scarcity-moves/#c5` |
| 市场会失灵 / Markets can fail | `demos/scarcity-moves/#c6` |
| 增长来自思想 / Growth comes from ideas | `demos/scarcity-moves/#c7` |
| 你的支出是别人的收入 / Your spending is someone else's income | `demos/scarcity-moves/#c8` |
| 收入流向稀缺的一方 / Income flows to the scarce | `demos/scarcity-moves/#c9` |
| 制度与信任 / Institutions and trust | `demos/scarcity-moves/#c10` |
| AI：思考的价格崩塌 / AI: the price of thinking collapses | `demos/scarcity-moves/#c11` |
| 工作与工资：AI 替代的是任务 / Work and wages: AI replaces tasks | `demos/scarcity-moves/#c12` |
| 什么变便宜，什么变贵 / What gets cheaper, what gets dearer | `demos/scarcity-moves/#c13` |
| AI 之后的整体预言 / A forecast for after AI | `demos/scarcity-moves/#c14` |

### 数字没有说谎，结论却错了 / Every Number Was True, and the Conclusion Was Still Wrong

`probability/everyday/numbers-lie/` · essay

| 概念 | 深链 |
| --- | --- |
| 均值回归 / Regression to the mean | `probability/everyday/numbers-lie/#c1` |
| 小样本波动更大 / Small samples swing more | `probability/everyday/numbers-lie/#c2` |
| 幸存者偏差 / Survivorship bias | `probability/everyday/numbers-lie/#c3` |
| 多重比较 / Many comparisons | `probability/everyday/numbers-lie/#c4` |
| 辛普森悖论与混杂因素 / Simpson's paradox and confounding | `probability/everyday/numbers-lie/#c5` |
| 忽视基础比率 / Base-rate neglect | `probability/everyday/numbers-lie/#c6` |
| 相对风险与绝对风险 / Relative versus absolute risk | `probability/everyday/numbers-lie/#c7` |
| 长尾里的平均数与中位数 / Mean versus median in a long tail | `probability/everyday/numbers-lie/#c8` |
| 古德哈特定律 / Goodhart's law | `probability/everyday/numbers-lie/#c9` |
| 拿到一个结论问的六个问题 / Six questions to ask of a conclusion | `probability/everyday/numbers-lie/#c10` |

### 身体是怎么稳住的 / How the Body Keeps Things Steady

`biology/body/body-in-balance/` · essay

| 概念 | 深链 |
| --- | --- |
| 进出平衡与设定点 / Inflow, outflow and the set point | `biology/body/body-in-balance/#ch1` |
| 半衰期与给药平台 / Half-life and the dosing plateau | `biology/body/body-in-balance/#ch2` |
| 酒精的零级消除 / Zero-order elimination of alcohol | `biology/body/body-in-balance/#ch3` |
| 血糖的负反馈 / Blood glucose as negative feedback | `biology/body/body-in-balance/#ch4` |
| 发烧是设定点上调 / Fever as a raised set point | `biology/body/body-in-balance/#ch5` |
| 剂量—反应与治疗窗 / Dose–response and the therapeutic window | `biology/body/body-in-balance/#ch6` |
| 心输出量 = 心率 × 每搏量 / Cardiac output = heart rate × stroke volume | `biology/body/body-in-balance/#ch7` |
| 抗生素与耐药的筛选 / Antibiotics and selection for resistance | `biology/body/body-in-balance/#ch8` |
| 群体免疫阈值 / Herd immunity threshold | `biology/body/body-in-balance/#ch9` |

### 一部手机里的十个道理 / Ten Ideas Inside One Phone

`tech/devices/inside-a-phone/` · essay

| 概念 | 深链 |
| --- | --- |
| GPS 怎样定位：伪距与钟差 / How GPS finds you: pseudoranges and clock bias | `tech/devices/inside-a-phone/#gps` |
| 加速度计：弹簧上的检测质量 / Accelerometer: a proof mass on a spring | `tech/devices/inside-a-phone/#accel` |
| 惯性导航为什么会漂 / Why dead reckoning drifts | `tech/devices/inside-a-phone/#accel` |
| 电容触摸屏与插值定位 / Capacitive touch and interpolation | `tech/devices/inside-a-phone/#touch` |
| 散粒噪声与多帧叠加 / Shot noise and frame stacking | `tech/devices/inside-a-phone/#camera` |
| 同色异谱：屏幕怎样骗过眼睛 / Metamerism: how a screen fools the eye | `tech/devices/inside-a-phone/#screen` |
| 压缩：只存猜不中的部分 / Compression: store only the surprise | `tech/devices/inside-a-phone/#compress` |
| 路径损耗与香农容量 / Path loss and Shannon capacity | `tech/devices/inside-a-phone/#radio` |
| 汉明码：多发三个比特改正一个错 / Hamming code: three extra bits fix one error | `tech/devices/inside-a-phone/#ecc` |
| 基站切换与迟滞 / Cell handover and hysteresis | `tech/devices/inside-a-phone/#handover` |
| 电池内阻：电量为什么会跳 / Battery internal resistance: why the percentage jumps | `tech/devices/inside-a-phone/#battery` |
| 看懂任何设备的三个问题 / Three questions for any device | `tech/devices/inside-a-phone/#method` |

### 钱是从哪里来的 / Where Money Comes From

`economics/money/where-money-comes-from/` · essay

| 概念 | 深链 |
| --- | --- |
| 钱是一张人人都收的欠条 / Money as an IOU everyone accepts | `economics/money/where-money-comes-from/#ch1` |
| 贷款创造存款 / Loans create deposits | `economics/money/where-money-comes-from/#ch2` |
| 银行挤兑与存款保险 / Bank runs and deposit insurance | `economics/money/where-money-comes-from/#ch3` |
| 货币数量与通胀 / Money growth and inflation | `economics/money/where-money-comes-from/#ch4` |
| 通胀的赢家和输家 / Who wins and loses from inflation | `economics/money/where-money-comes-from/#ch5` |
| 利息是时间的价格 / Interest as the price of time | `economics/money/where-money-comes-from/#ch6` |
| 等额本息与提前还款 / Loan amortisation and extra payments | `economics/money/where-money-comes-from/#ch7` |
| 利率传导与时滞 / Monetary transmission and its lags | `economics/money/where-money-comes-from/#ch8` |
| 购买力平价与汇率 / Purchasing power parity and exchange rates | `economics/money/where-money-comes-from/#ch9` |

### 同一批选票，不同的赢家 · 投票规则与公平 / Same Ballots, Different Winner · Voting Rules and Fairness

`society/civics/same-votes-different-winner/` · essay

| 概念 | 深链 |
| --- | --- |
| 五种计票规则 / Five counting rules | `society/civics/same-votes-different-winner/#ch1` |
| 搅局者与无关选项独立 / The spoiler effect and independence of irrelevant alternatives | `society/civics/same-votes-different-winner/#ch2` |
| 迪韦尔热倾向 / Duverger's tendency | `society/civics/same-votes-different-winner/#ch2` |
| 中位选民定理 / The median voter theorem | `society/civics/same-votes-different-winner/#ch3` |
| 孔多塞悖论（多数循环） / The Condorcet paradox (majority cycles) | `society/civics/same-votes-different-winner/#ch4` |
| 策略投票与吉巴德–萨特斯韦特定理 / Strategic voting and the Gibbard–Satterthwaite theorem | `society/civics/same-votes-different-winner/#ch5` |
| 阿罗不可能定理 / Arrow's impossibility theorem | `society/civics/same-votes-different-winner/#ch6` |
| 席位分配与阿拉巴马悖论 / Apportionment and the Alabama paradox | `society/civics/same-votes-different-winner/#ch7` |
| 选区划分与效率差距 / Gerrymandering and the efficiency gap | `society/civics/same-votes-different-winner/#ch8` |
| 孔多塞陪审团定理 / Condorcet's jury theorem | `society/civics/same-votes-different-winner/#ch9` |
| 怎样读“这个制度很公平” / How to read a claim that a system is fair | `society/civics/same-votes-different-winner/#ch10` |

### 一堆开关是怎么学会算数的 / How a Pile of Switches Learned to Do Arithmetic

`computing/systems/switches-that-compute/` · essay

| 概念 | 深链 |
| --- | --- |
| 开关组成逻辑门 / Switches Make Logic Gates | `computing/systems/switches-that-compute/#ch1` |
| 与非门的通用性 / NAND Is Universal | `computing/systems/switches-that-compute/#ch2` |
| 二进制计数 / Counting in Binary | `computing/systems/switches-that-compute/#ch3` |
| 加法器与进位链 / Adders and the Carry Chain | `computing/systems/switches-that-compute/#ch4` |
| 补码与溢出 / Two's Complement and Overflow | `computing/systems/switches-that-compute/#ch5` |
| 锁存器与亚稳态 / Latches and Metastability | `computing/systems/switches-that-compute/#ch6` |
| 时钟、触发器与计数器 / Clocks, Flip-Flops and Counters | `computing/systems/switches-that-compute/#ch7` |
| 多路选择器与 ALU / Multiplexers and the ALU | `computing/systems/switches-that-compute/#ch8` |
| 存储程序与取指执行 / Stored Programs and Fetch–Execute | `computing/systems/switches-that-compute/#ch9` |
| 浮点数为什么不精确 / Why Floating Point Is Inexact | `computing/systems/switches-that-compute/#ch10` |
| 真实处理器：规模而非新原理 / Real Processors: Scale, Not New Principles | `computing/systems/switches-that-compute/#ch11` |

### 黑洞到底是什么 / What Is a Black Hole, Really?

`earth/astronomy/what-is-a-black-hole/` · essay

| 概念 | 深链 |
| --- | --- |
| 逃逸速度与史瓦西半径 / Escape speed and the Schwarzschild radius | `earth/astronomy/what-is-a-black-hole/#ch1` |
| 黑洞的大小与“密度” / Black hole size and 'density' | `earth/astronomy/what-is-a-black-hole/#ch2` |
| 黑洞不会“吸” / Black holes don't suck | `earth/astronomy/what-is-a-black-hole/#ch3` |
| 最内稳定圆轨道与光子球 / Innermost stable orbit and the photon sphere | `earth/astronomy/what-is-a-black-hole/#ch4` |
| 潮汐力与面条化 / Tides and spaghettification | `earth/astronomy/what-is-a-black-hole/#ch5` |
| 引力时间膨胀与引力红移 / Gravitational time dilation and redshift | `earth/astronomy/what-is-a-black-hole/#ch6` |
| 黑洞的影子 / The black hole shadow | `earth/astronomy/what-is-a-black-hole/#ch7` |
| 恒星 S2 称出人马座 A* / Weighing Sgr A* with the star S2 | `earth/astronomy/what-is-a-black-hole/#ch8` |
| 引力波与黑洞合并 / Gravitational waves from merging black holes | `earth/astronomy/what-is-a-black-hole/#ch9` |
| 黑洞到底是什么：霍金辐射与本页的边界 / What a black hole is: Hawking radiation and the limits | `earth/astronomy/what-is-a-black-hole/#ch10` |

### 疫苗是怎么保护人的 / How Vaccines Protect You and the People Around You

`biology/body/how-vaccines-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 初次免疫应答：和病毒赛跑 / Primary immune response: the race against the virus | `biology/body/how-vaccines-work/#ch1` |
| 二次免疫应答与记忆细胞 / Secondary response and memory cells | `biology/body/how-vaccines-work/#ch2` |
| 防感染与防重症 / Protection against infection vs severe disease | `biology/body/how-vaccines-work/#ch3` |
| 疫苗效力：相对风险降低 / Vaccine efficacy as relative risk reduction | `biology/body/how-vaccines-work/#ch4` |
| 病例里打过疫苗的比例 / The vaccinated share of cases | `biology/body/how-vaccines-work/#ch5` |
| 需要的接种率：阈值 ÷ 效力 / Coverage needed: threshold ÷ efficacy | `biology/body/how-vaccines-work/#ch6` |
| 保护消退与加强针 / Waning protection and boosters | `biology/body/how-vaccines-work/#ch7` |
| 读懂疫苗数字的三个问题 / Three questions for any vaccine number | `biology/body/how-vaccines-work/#ch8` |

### 一点点二氧化碳 · 地球为什么会变暖 / A Little CO₂ · Why the Planet Warms

`earth/climate/why-the-planet-warms/` · essay

| 概念 | 深链 |
| --- | --- |
| 行星能量平衡与有效温度 / Planetary energy balance and effective temperature | `earth/climate/why-the-planet-warms/#ch1` |
| 温室效应：一层只挡红外的大气 / Greenhouse effect: one infrared-absorbing layer | `earth/climate/why-the-planet-warms/#ch2` |
| 排放高度：越高越冷，从高处散热 / Emission height: cooler air higher up radiates to space | `earth/climate/why-the-planet-warms/#ch3` |
| “已经饱和”与对数强迫 / "Already saturated" and logarithmic forcing | `earth/climate/why-the-planet-warms/#ch4` |
| 气候反馈：一度变三度 / Climate feedbacks: one degree becomes three | `earth/climate/why-the-planet-warms/#ch5` |
| 为什么敏感度的区间这么宽 / Why the climate sensitivity range is so wide | `earth/climate/why-the-planet-warms/#ch6` |
| 海洋的拖延与时间常数 / Ocean lag and the time constant | `earth/climate/why-the-planet-warms/#ch7` |

### 天为什么是蓝的 / Why Is the Sky Blue?

`physics/optics/why-the-sky-is-blue/` · essay

| 概念 | 深链 |
| --- | --- |
| 天空光是被空气拐弯的阳光 / Skylight is sunlight scattered by air | `physics/optics/why-the-sky-is-blue/#ch1` |
| 瑞利散射的 1/λ⁴ 定律 / Rayleigh's 1/λ⁴ law | `physics/optics/why-the-sky-is-blue/#ch2` |
| 天空光的光谱峰在紫外 / The skylight spectrum peaks in the ultraviolet | `physics/optics/why-the-sky-is-blue/#ch3` |
| 为什么天不是紫的：眼睛的三种视锥 / Why the sky isn't violet: the eye's three cones | `physics/optics/why-the-sky-is-blue/#ch4` |
| 落日为什么是红的：大气质量 / Why sunsets are red: air mass | `physics/optics/why-the-sky-is-blue/#ch5` |
| 头顶最蓝、地平线发白 / Deepest blue overhead, white at the horizon | `physics/optics/why-the-sky-is-blue/#ch6` |
| 米氏散射：云为什么是白的 / Mie scattering: why clouds are white | `physics/optics/why-the-sky-is-blue/#ch7` |
| 火星的天空：黄褐的白天、蓝色的日落 / The Martian sky: butterscotch by day, blue at sunset | `physics/optics/why-the-sky-is-blue/#ch8` |
| 多次散射与臭氧：简单模型漏掉的 / Multiple scattering and ozone: what the simple model misses | `physics/optics/why-the-sky-is-blue/#ch9` |

### 每个月的房贷，钱到底还到哪儿去了 / Where Does Your Mortgage Payment Actually Go?

`economics/money/where-a-mortgage-payment-goes/` · essay

| 概念 | 深链 |
| --- | --- |
| 名义年利率、月利率与实际年利率 / Nominal rate, periodic rate and effective annual rate | `economics/money/where-a-mortgage-payment-goes/#ch1` |
| 月供公式（等额本息） / The level-payment (annuity) formula | `economics/money/where-a-mortgage-payment-goes/#ch2` |
| 还款表：为什么前几年主要还利息 / The amortisation schedule: why early payments are mostly interest | `economics/money/where-a-mortgage-payment-goes/#ch3` |
| 等额本金与等额本息 / Equal-principal versus equal-payment repayment | `economics/money/where-a-mortgage-payment-goes/#ch4` |
| 提前还款：缩短年限还是减少月供 / Prepaying: shorten the term or lower the payment | `economics/money/where-a-mortgage-payment-goes/#ch5` |
| 浮动利率：利率变了月供怎么变 / Floating rates: what a rate change does to the payment | `economics/money/where-a-mortgage-payment-goes/#ch6` |
| 真实年利率：内部收益率与分期手续费 / The true annual rate: IRR and flat-fee instalments | `economics/money/where-a-mortgage-payment-goes/#ch7` |
| 通胀、实际利率与提前还贷的机会成本 / Inflation, the real rate and the opportunity cost of prepaying | `economics/money/where-a-mortgage-payment-goes/#ch8` |
| 拿到贷款合同时能自己算的事 / What you can work out from a loan contract | `economics/money/where-a-mortgage-payment-goes/#ch9` |

### 酱豆腐为什么好吃 / Why Fermented Tofu Tastes Good

`food/flavor/why-fermented-tofu-tastes-good/` · essay

| 概念 | 深链 |
| --- | --- |
| 蛋白质切成氨基酸才有味道 / Protein has to be cut into amino acids before you taste it | `food/flavor/why-fermented-tofu-tastes-good/#ch1` |
| 内切酶和外切酶的配合 / Endopeptidases and exopeptidases working together | `food/flavor/why-fermented-tofu-tastes-good/#ch2` |
| 鲜味与鲜味相乘 / Umami and umami synergy | `food/flavor/why-fermented-tofu-tastes-good/#ch3` |
| 盐、水分活度和谁能活 / Salt, water activity and what can grow | `food/flavor/why-fermented-tofu-tastes-good/#ch4` |
| 气味活度值：闻到的不是最多的 / Odour activity value: what you smell is not what is most abundant | `food/flavor/why-fermented-tofu-tastes-good/#ch5` |
| 松花蛋：碱渗进蛋里 / Century egg: alkali soaking into an egg | `food/flavor/why-fermented-tofu-tastes-good/#ch6` |
| 发酵食物是同一个原理吗 / Do fermented foods work by the same principle? | `food/flavor/why-fermented-tofu-tastes-good/#ch7` |
| 为什么有人觉得臭 / Why some people find it stinky | `food/flavor/why-fermented-tofu-tastes-good/#ch8` |
| 钠、生物胺和铅：机制与标准 / Sodium, biogenic amines and lead: mechanisms and standards | `food/flavor/why-fermented-tofu-tastes-good/#ch9` |

### 酱油是怎么酿出来的 / How Soy Sauce Gets Its Flavor

`food/flavor/how-soy-sauce-gets-its-flavor/` · essay

| 概念 | 深链 |
| --- | --- |
| 酱油的三段：制曲、酱醪、加热 / Soy sauce in three stages: koji, moromi, heating | `food/flavor/how-soy-sauce-gets-its-flavor/#ch1` |
| 制曲：先养一批酶 / Koji: growing a batch of enzymes | `food/flavor/how-soy-sauce-gets-its-flavor/#ch2` |
| 为什么酱油要加小麦 / Why soy sauce uses wheat | `food/flavor/how-soy-sauce-gets-its-flavor/#ch3` |
| 盐水里的接力：乳酸菌和酵母 / The relay in brine: lactic bacteria then yeast | `food/flavor/how-soy-sauce-gets-its-flavor/#ch4` |
| 酱油为什么是黑的 / Why soy sauce is brown | `food/flavor/how-soy-sauce-gets-its-flavor/#ch5` |
| 酱油的香从哪来 / Where soy sauce aroma comes from | `food/flavor/how-soy-sauce-gets-its-flavor/#ch6` |
| 氨基酸态氮：瓶子上的数字 / Amino-acid nitrogen: the number on the bottle | `food/flavor/how-soy-sauce-gets-its-flavor/#ch7` |
| 酿半年和做几天：酿造酱油、低盐固态和酸水解 / Six months or a few days: brewed, low-salt solid-state and acid-hydrolysed | `food/flavor/how-soy-sauce-gets-its-flavor/#ch8` |
| 酱油为什么那么咸 / Why soy sauce is so salty | `food/flavor/how-soy-sauce-gets-its-flavor/#ch9` |

### 混合注意力是怎么“记住”长文的 / How Hybrid Attention Models Remember

`computing/ml/how-hybrid-attention-remembers/` · essay

| 概念 | 深链 |
| --- | --- |
| KV Cache 与固定大小状态 / KV Cache vs Fixed-Size Recurrent State | `computing/ml/how-hybrid-attention-remembers/#ch1` |
| 线性注意力的矩阵结合律 / Linear Attention via Matrix Associativity | `computing/ml/how-hybrid-attention-remembers/#ch2` |
| 快权重联想记忆与容量上限 / Fast-Weight Memory & Rank Capacity | `computing/ml/how-hybrid-attention-remembers/#ch3` |
| Delta 规则：先擦后写的投影更新 / The Delta Rule: Erase Before Writing | `computing/ml/how-hybrid-attention-remembers/#ch4` |
| Gated DeltaNet 与选择性遗忘门 / Gated DeltaNet & Selective Decay | `computing/ml/how-hybrid-attention-remembers/#ch5` |
| 分块并行训练与结构化状态空间对偶 / Chunkwise Training & State Space Duality | `computing/ml/how-hybrid-attention-remembers/#ch6` |
| 3:1 混合注意力与大海捞针精确回忆 / 3:1 Hybrid Ratio & Exact Recall Bookmarks | `computing/ml/how-hybrid-attention-remembers/#ch7` |
| 屋顶线下的长上下文吐字加速 / Roofline Decode Speedup at Long Context | `computing/ml/how-hybrid-attention-remembers/#ch8` |
| 混合注意力前沿谱系（2026 年 11 月） / Hybrid Attention Landscape (Nov 2026) | `computing/ml/how-hybrid-attention-remembers/#ch9` |

### 为什么计算一直在等内存 / Why Compute Waits for Memory

`computing/systems/why-compute-waits-for-memory/` · essay

| 概念 | 深链 |
| --- | --- |
| 流水线与访存停顿 / Pipeline Stalls from Memory Latency | `computing/systems/why-compute-waits-for-memory/#ch1` |
| 存储层级与缓存命中 / Memory Latency Hierarchy and Cache Locality | `computing/systems/why-compute-waits-for-memory/#ch2` |
| 矩阵分块与时间局部性 / Loop Tiling and Temporal Locality | `computing/systems/why-compute-waits-for-memory/#ch3` |
| 内存墙与利特尔法则 / The Memory Wall and Little's Law | `computing/systems/why-compute-waits-for-memory/#ch4` |
| 多核扩展、阿姆达尔与总线瓶颈 / Multicore Scaling, Amdahl, and Bus Contention | `computing/systems/why-compute-waits-for-memory/#ch5` |
| GPU 并发与脉动阵列 / GPU Throughput and Systolic Arrays | `computing/systems/why-compute-waits-for-memory/#ch6` |
| 屋顶线模型与算术强度 / The Roofline Model and Arithmetic Intensity | `computing/systems/why-compute-waits-for-memory/#ch7` |
| 大模型推理的内存瓶颈 / Why LLM Inference Is Memory-Bound | `computing/systems/why-compute-waits-for-memory/#ch8` |
| 数据搬运能耗与 HBM 封装 / Data Movement Energy and HBM Packaging | `computing/systems/why-compute-waits-for-memory/#ch9` |
| HBM4、共封装光学与算力前沿 / HBM4, Co-Packaged Optics, and the 2026 Frontier | `computing/systems/why-compute-waits-for-memory/#ch10` |
| 诊断芯片与程序的四个问题 / Four Questions for Any Chip or Slow Program | `computing/systems/why-compute-waits-for-memory/#ch11` |

### NVMe 为什么这么快 / Why NVMe Is So Fast

`computing/systems/why-nvme-is-fast/` · essay

| 概念 | 深链 |
| --- | --- |
| NVMe 与存储协议开销转移 / NVMe and Shifting Storage Bottlenecks | `computing/systems/why-nvme-is-fast/#ch1` |
| PCIe 多车道与队列深度 / PCIe Lanes and Little's Law in Storage | `computing/systems/why-nvme-is-fast/#ch2` |
| 64K 并行队列与无锁扩展 / 64K Parallel Queues and Lock-Free Scaling | `computing/systems/why-nvme-is-fast/#ch3` |
| 环形队列、门铃寄存器与 DMA / SQ/CQ Ring Buffers, Doorbells & DMA | `computing/systems/why-nvme-is-fast/#ch4` |
| SSD 多通道 NAND 并行 / Multi-Channel NAND Die Parallelism | `computing/systems/why-nvme-is-fast/#ch5` |
| 写放大、垃圾回收与 Trim / Write Amplification, Garbage Collection & Trim | `computing/systems/why-nvme-is-fast/#ch6` |
| 轮询 vs 中断（io_uring / SPDK） / Polling vs. Interrupts (io_uring / SPDK) | `computing/systems/why-nvme-is-fast/#ch7` |
| PCIe 6.0、ZNS 与 GPUDirect Storage / PCIe 6.0, ZNS & GPUDirect Storage | `computing/systems/why-nvme-is-fast/#ch8` |

### 硬盘里到底是什么 / What a Drive Is Made Of

`computing/systems/what-a-drive-is-made-of/` · essay

| 概念 | 深链 |
| --- | --- |
| 块设备、扇区与 LBA（512e / 4Kn） / Block devices, sectors and LBA (512e / 4Kn) | `computing/systems/what-a-drive-is-made-of/#ch1` |
| 机械硬盘：寻道、转动等待与外圈更快 / Hard disks: seek, rotational latency and faster outer tracks | `computing/systems/what-a-drive-is-made-of/#ch2` |
| 叠瓦式记录（SMR）与热辅助记录（HAMR） / Shingled (SMR) and heat-assisted (HAMR) recording | `computing/systems/what-a-drive-is-made-of/#ch3` |
| 闪存单元：SLC、MLC、TLC、QLC、PLC 与读裕量 / Flash cells: SLC to PLC and the read margin | `computing/systems/what-a-drive-is-made-of/#ch4` |
| 闪存为什么会坏：擦写次数、纠错码、TBW 与 DWPD / Why flash wears out: P/E cycles, ECC, TBW and DWPD | `computing/systems/what-a-drive-is-made-of/#ch5` |
| 闪存翻译层（FTL）：不能原地改写与垃圾回收 / The flash translation layer: no in-place updates, garbage collection | `computing/systems/what-a-drive-is-made-of/#ch6` |
| 存储接口分层地图：外形、连接器、链路、传输、命令集 / Storage interface map: form factor, connector, link, transport, command set | `computing/systems/what-a-drive-is-made-of/#ch7` |
| 固态硬盘为什么比机械硬盘快：延迟与带宽 / Why SSDs are faster than hard disks: latency and bandwidth | `computing/systems/what-a-drive-is-made-of/#ch8` |
| 存储前沿（2026 年 11 月）：HAMR 出货、闪存层数、QLC 与 PLC / Storage frontier (Nov 2026): HAMR shipping, NAND layers, QLC and PLC | `computing/systems/what-a-drive-is-made-of/#ch9` |

### SATA 为什么用了二十多年 / Why SATA Has Lasted Over Twenty Years

`computing/systems/how-sata-works/` · essay

| 概念 | 深链 |
| --- | --- |
| SATA、ATA 命令集与 AHCI 的分层 / SATA Layers: Wire, ATA Commands and AHCI | `computing/systems/how-sata-works/#ch1` |
| 并行 ATA 为什么跑不快：时序预算与线间偏斜 / Why Parallel ATA Topped Out: Timing Budget and Skew | `computing/systems/how-sata-works/#ch2` |
| 8b/10b 编码与逗号码 / 8b/10b Encoding and the Comma | `computing/systems/how-sata-works/#ch3` |
| FIS 帧：一条读命令在线上的样子 / FIS Frames: One Read Command on the Wire | `computing/systems/how-sata-works/#ch4` |
| NCQ：机械盘自己排队 / NCQ: Letting a Hard Disk Reorder Its Queue | `computing/systems/how-sata-works/#ch5` |
| 热插拔与链路省电：Partial、Slumber、DevSleep / Hot Plug and Link Power: Partial, Slumber, DevSleep | `computing/systems/how-sata-works/#ch6` |
| 端口倍增器、eSATA、mSATA 与 M.2 SATA / Port Multipliers, eSATA, mSATA and M.2 SATA | `computing/systems/how-sata-works/#ch7` |
| 为什么 SATA 停在 6 Gb/s / Why SATA Stopped at 6 Gb/s | `computing/systems/how-sata-works/#ch8` |
| SATA 的前沿（截至 2026 年 11 月） / Where SATA Stands (as of November 2026) | `computing/systems/how-sata-works/#ch9` |
| 读硬盘规格表时问三件事 / Three Questions for a Drive Spec Sheet | `computing/systems/how-sata-works/#ch10` |

### 服务器硬盘为什么用 SAS / Why Server Drives Use SAS

`computing/systems/how-sas-works/` · essay

| 概念 | 深链 |
| --- | --- |
| SAS 的分层：SCSI 命令、SSP/STP/SMP 与物理层 / SAS Layers: SCSI Commands, SSP/STP/SMP and the Phy | `computing/systems/how-sas-works/#ch1` |
| SCSI 命令块 CDB、LUN 与标签队列 / The SCSI CDB, LUNs and Tagged Queuing | `computing/systems/how-sas-works/#ch2` |
| SSP 的一次读：帧和两次连接 / One SSP Read: Frames and Two Connections | `computing/systems/how-sas-works/#ch3` |
| 双端口与多路径的可用度算术 / Availability Arithmetic of Dual Port and Multipath | `computing/systems/how-sas-works/#ch4` |
| SAS 扩展器、地址与分区 / SAS Expanders, Addresses and Zoning | `computing/systems/how-sas-works/#ch5` |
| 宽端口：四条道不能合成一条 / Wide Ports: Four Lanes Are Not One Fast Lane | `computing/systems/how-sas-works/#ch6` |
| STP：SAS 口为什么认 SATA 盘 / STP: Why a SAS Port Accepts a SATA Drive | `computing/systems/how-sas-works/#ch7` |
| T10 PI：每个块多 8 字节 / T10 PI: Eight More Bytes per Block | `computing/systems/how-sas-works/#ch8` |
| 24G SAS 的 128b/150b 编码与纠错 / 24G SAS: 128b/150b Coding and FEC | `computing/systems/how-sas-works/#ch9` |
| SAS 的前沿（截至 2026 年 11 月） / The SAS Frontier (as of November 2026) | `computing/systems/how-sas-works/#ch10` |
| 看到 SAS 时问三件事 / Three Questions When You See SAS | `computing/systems/how-sas-works/#ch11` |

### 移动硬盘为什么跑不满 / Why a USB Drive Never Hits Its Label

`computing/systems/how-usb-drives-talk/` · essay

| 概念 | 深链 |
| --- | --- |
| USB 存储在协议地图上的位置：两段协议和一颗桥接芯片 / Where USB Storage Sits: Two Stacks and a Bridge Chip | `computing/systems/how-usb-drives-talk/#ch1` |
| USB 由主机调度：微帧与批量传输上限 / USB Is Host-Scheduled: Microframes and the Bulk Ceiling | `computing/systems/how-usb-drives-talk/#ch2` |
| USB 命名与线速：Gen 1、Gen 2、×2 和编码 / USB Names and Line Rates: Gen 1, Gen 2, ×2 and Encoding | `computing/systems/how-usb-drives-talk/#ch3` |
| Bulk-Only 传输：CBW、数据、CSW，一次一条 / Bulk-Only Transport: CBW, Data, CSW, One at a Time | `computing/systems/how-usb-drives-talk/#ch4` |
| UASP：四条管道、标签和 USB 3 的流 / UASP: Four Pipes, Tags and USB 3 Streams | `computing/systems/how-usb-drives-talk/#ch5` |
| 桥接芯片：SCSI 翻译与链条上的瓶颈 / The Bridge Chip: SCSI Translation and the Bottleneck | `computing/systems/how-usb-drives-talk/#ch6` |
| 移动固态的发热降速：集总热容模型 / External SSD Thermal Throttling: A Lumped Thermal Model | `computing/systems/how-usb-drives-talk/#ch7` |
| 雷电与 USB4 的 PCIe 隧道：不翻译的路 / PCIe Tunnelling in Thunderbolt and USB4 | `computing/systems/how-usb-drives-talk/#ch8` |
| U 盘和存储卡：几颗闪存与总线 / Flash Drives and Memory Cards: A Few Dies and a Bus | `computing/systems/how-usb-drives-talk/#ch9` |
| USB 与雷电存储的前沿（2026 年 11 月） / The USB and Thunderbolt Storage Frontier (November 2026) | `computing/systems/how-usb-drives-talk/#ch10` |
| 看包装时问三件事 / Three Questions for a USB Speed Label | `computing/systems/how-usb-drives-talk/#ch11` |

### 隔着网线的硬盘 / Drives Across a Wire

`computing/systems/storage-over-a-network/` · essay

| 概念 | 深链 |
| --- | --- |
| 块、文件与对象存储：NAS 和 SAN 的分别 / Block, file and object storage: how NAS and SAN differ | `computing/systems/storage-over-a-network/#ch1` |
| NAS 的文件协议：NFS、SMB 与小文件的往返 / NAS file protocols: NFS, SMB and small-file round trips | `computing/systems/storage-over-a-network/#ch2` |
| iSCSI：SCSI 命令走 TCP，写要等 R2T / iSCSI: SCSI commands over TCP, writes wait for R2T | `computing/systems/storage-over-a-network/#ch3` |
| 光纤通道的缓冲区信用与距离 / Fibre Channel buffer-to-buffer credits and distance | `computing/systems/storage-over-a-network/#ch4` |
| 网络存储的延迟账：介质、协议栈、光纤与交换机 / The latency budget of network storage | `computing/systems/storage-over-a-network/#ch5` |
| RDMA、RoCE v2 与无损以太网 / RDMA, RoCE v2 and lossless Ethernet | `computing/systems/storage-over-a-network/#ch6` |
| NVMe-oF：胶囊、NVMe/TCP 与 NVMe/RDMA / NVMe-oF: capsules, NVMe/TCP and NVMe/RDMA | `computing/systems/storage-over-a-network/#ch7` |
| 多路径的分流与切换：ALUA 与 ANA / Splitting and failing over across paths: ALUA and ANA | `computing/systems/storage-over-a-network/#ch8` |
| 三副本与纠删码：空间、持久性与修理代价 / Replication vs erasure coding: space, durability and repair | `computing/systems/storage-over-a-network/#ch9` |
| 网络存储的前沿（截至 2026 年 11 月） / The network storage frontier (as of November 2026) | `computing/systems/storage-over-a-network/#ch10` |
| 看到网络存储时问的三件事 / Three questions to ask about network storage | `computing/systems/storage-over-a-network/#ch11` |

### PCIe 为什么能一代一代翻倍 / Why PCIe Keeps Doubling

`computing/systems/how-pcie-works/` · essay

| 概念 | 深链 |
| --- | --- |
| PCIe 的拓扑：根复合体、交换芯片和端点组成的树 / PCIe Topology: a Tree of Root Complex, Switches and Endpoints | `computing/systems/how-pcie-works/#ch1` |
| PCIe 通道与代：x16、x4 和每代的速率 / PCIe Lanes and Generations: x16, x4 and the Rate of Each Generation | `computing/systems/how-pcie-works/#ch2` |
| TLP：PCIe 上的包和包头 / TLPs: the Packets and Headers of PCIe | `computing/systems/how-pcie-works/#ch3` |
| PCIe 的信用流控 / Credit-Based Flow Control in PCIe | `computing/systems/how-pcie-works/#ch4` |
| ACK/NAK 与重发缓冲 / ACK/NAK and the Replay Buffer | `computing/systems/how-pcie-works/#ch5` |
| 开机枚举、配置空间与 BAR / Enumeration, Configuration Space and BARs | `computing/systems/how-pcie-works/#ch6` |
| DMA 与 MSI：中断也是一次写内存 / DMA and MSI: an Interrupt Is a Memory Write | `computing/systems/how-pcie-works/#ch7` |
| 通道损耗预算与重定时器 / Channel Loss Budgets and Retimers | `computing/systems/how-pcie-works/#ch8` |
| PAM4 与眼图 / PAM4 and Eye Diagrams | `computing/systems/how-pcie-works/#ch9` |
| FLIT 模式与前向纠错 / FLIT Mode and Forward Error Correction | `computing/systems/how-pcie-works/#ch10` |
| PCIe 7.0、8.0 与合规测试的进展 / Where PCIe 7.0, 8.0 and Compliance Stand | `computing/systems/how-pcie-works/#ch11` |
| PCIe 翻倍的三种办法 / Three Ways PCIe Doubled | `computing/systems/how-pcie-works/#ch12` |

### 电脑里的零件是怎么连起来的 / How the Parts of a Computer Are Wired Together

`computing/systems/how-a-computer-is-wired/` · essay

| 概念 | 深链 |
| --- | --- |
| 共享总线：PCI 的仲裁、复用和时间账 / The Shared Bus: PCI Arbitration, Multiplexing and Its Time Budget | `computing/systems/how-a-computer-is-wired/#ch1` |
| 为什么并行总线跑不快：负载、反射波和时钟 / Why a Parallel Bus Can't Go Fast: Loading, Reflected Waves and the Clock | `computing/systems/how-a-computer-is-wired/#ch2` |
| 北桥与南桥：前端总线、AGP 和汇合点 / Northbridge and Southbridge: the Front-Side Bus, AGP and the Meeting Point | `computing/systems/how-a-computer-is-wired/#ch3` |
| 内存控制器进了 CPU：NUMA 和远近内存 / The Memory Controller Moves into the CPU: NUMA and Near and Far Memory | `computing/systems/how-a-computer-is-wired/#ch4` |
| 今天的主板：CPU 直连和芯片组的上行链路 / Today's Motherboard: CPU Lanes and the Chipset Uplink | `computing/systems/how-a-computer-is-wired/#ch5` |
| 芯片里面的路：环形总线和网格 / Roads Inside the Chip: Ring Bus and Mesh | `computing/systems/how-a-computer-is-wired/#ch6` |
| 芯粒之间的连线：UCIe 和每比特的能耗 / Links Between Chiplets: UCIe and Energy per Bit | `computing/systems/how-a-computer-is-wired/#ch7` |
| 到今天还共用的小总线：I²C 和上拉电阻 / The Small Buses Still Shared Today: I²C and Pull-up Resistors | `computing/systems/how-a-computer-is-wired/#ch8` |
| 互连的前沿（截至 2026 年 11 月）：UCIe 3.0 与 4.0、3D 堆叠、CXL 4.0 / The Interconnect Frontier (as of November 2026): UCIe 3.0 and 4.0, 3D Stacking, CXL 4.0 | `computing/systems/how-a-computer-is-wired/#ch9` |
| 看一台机器的三个问题 / Three Questions for Reading a Machine | `computing/systems/how-a-computer-is-wired/#ch10` |

### 雷电接口是怎么工作的 / How Thunderbolt Works

`computing/systems/how-thunderbolt-works/` · essay

| 概念 | 深链 |
| --- | --- |
| USB-C 的 24 根针和 CC 线 / The 24 Pins of USB-C and the CC Line | `computing/systems/how-thunderbolt-works/#ch1` |
| USB4 路由器与隧道：4 字节包头 / USB4 Routers and Tunnels: the 4-Byte Header | `computing/systems/how-thunderbolt-works/#ch2` |
| 一条 USB4 链路怎么分带宽 / How One USB4 Link Is Shared | `computing/systems/how-thunderbolt-works/#ch3` |
| 雷电菊花链：一台接一台 / Daisy-Chaining Thunderbolt Devices | `computing/systems/how-thunderbolt-works/#ch4` |
| 80 Gb/s 怎么来：PAM3 与 3+1 非对称 / Where 80 Gb/s Comes From: PAM3 and 3+1 | `computing/systems/how-thunderbolt-works/#ch5` |
| USB-C 接显示器要多少带宽 / How Much a Monitor Needs over USB-C | `computing/systems/how-thunderbolt-works/#ch6` |
| USB PD：谈出来的瓦数与 EPR / USB Power Delivery: Negotiated Watts and EPR | `computing/systems/how-thunderbolt-works/#ch7` |
| 雷电 DMA 攻击与 IOMMU / Thunderbolt DMA Attacks and the IOMMU | `computing/systems/how-thunderbolt-works/#ch8` |
| 雷电 4/5 与 USB4 的必选清单 / Thunderbolt 4/5 vs USB4: the Mandatory List | `computing/systems/how-thunderbolt-works/#ch9` |
| 雷电与 USB4 的前沿（2026） / Thunderbolt and USB4 Frontier (2026) | `computing/systems/how-thunderbolt-works/#ch10` |
| 雷电接口是怎么工作的 / How Thunderbolt Works | `computing/systems/how-thunderbolt-works/#ch11` |

### CPU 的三级缓存是怎么工作的 / How a CPU's Three Levels of Cache Work

`computing/systems/how-cpu-caches-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 为什么要缓存，为什么不止一级 / Why caches, and why more than one level | `computing/systems/how-cpu-caches-work/#ch1` |
| 一个地址怎么被拆开 / How an address is split | `computing/systems/how-cpu-caches-work/#ch2` |
| 相联度与三种缺失 / Associativity and the three kinds of miss | `computing/systems/how-cpu-caches-work/#ch3` |
| 满了换谁：LRU、伪 LRU 与 RRIP / Replacement: LRU, pseudo-LRU and RRIP | `computing/systems/how-cpu-caches-work/#ch4` |
| 写回、写直达与写缓冲 / Write-back, write-through and the write buffer | `computing/systems/how-cpu-caches-work/#ch5` |
| 三级各管什么：包含、排他与共享 L3 / What each level does: inclusive, exclusive and the shared L3 | `computing/systems/how-cpu-caches-work/#ch6` |
| 为什么 L1 这么小 / Why L1 is small | `computing/systems/how-cpu-caches-work/#ch7` |
| 预取：下一行与步长 / Prefetching: next-line and stride | `computing/systems/how-cpu-caches-work/#ch8` |
| MESI 入门与伪共享 / A first look at MESI, and false sharing | `computing/systems/how-cpu-caches-work/#ch9` |
| 追指针：看得见的缓存台阶 / Pointer chasing: the cache staircase you can measure | `computing/systems/how-cpu-caches-work/#ch10` |
| 缓存的前沿（2026 年 11 月） / The cache frontier (November 2026) | `computing/systems/how-cpu-caches-work/#ch11` |
| 看一颗芯片的缓存时问三件事 / Three questions about a chip's caches | `computing/systems/how-cpu-caches-work/#ch12` |

### CPU 是怎么运行一个程序的 / How a CPU Runs a Program

`computing/systems/how-a-cpu-runs-a-program/` · essay

| 概念 | 深链 |
| --- | --- |
| 指令集架构：软件和硬件之间的合同 / The ISA: a contract between software and hardware | `computing/systems/how-a-cpu-runs-a-program/#ch1` |
| RISC-V 的寄存器和六种指令格式 / RISC-V registers and the six instruction formats | `computing/systems/how-a-cpu-runs-a-program/#ch2` |
| 把一个循环翻译成机器码 / Hand-compiling a loop to machine code | `computing/systems/how-a-cpu-runs-a-program/#ch3` |
| 单周期数据通路和控制信号 / The single-cycle datapath and its control signals | `computing/systems/how-a-cpu-runs-a-program/#ch4` |
| 最慢的那条指令定了时钟 / The slowest instruction sets the clock | `computing/systems/how-a-cpu-runs-a-program/#ch5` |
| 五级流水线 / The five-stage pipeline | `computing/systems/how-a-cpu-runs-a-program/#ch6` |
| 数据冒险与转发路径 / Data hazards and the forwarding paths | `computing/systems/how-a-cpu-runs-a-program/#ch7` |
| 控制冒险：分支的代价 / Control hazards: the cost of a branch | `computing/systems/how-a-cpu-runs-a-program/#ch8` |
| 性能的铁律 / The iron law of performance | `computing/systems/how-a-cpu-runs-a-program/#ch9` |
| CISC 与 RISC，x86 的微操作 / CISC vs RISC and x86 micro-ops | `computing/systems/how-a-cpu-runs-a-program/#ch10` |
| 指令集的前沿（2026 年 11 月） / The ISA frontier (November 2026) | `computing/systems/how-a-cpu-runs-a-program/#ch11` |
| 看代码、比 CPU 时问的三件事 / Three questions for code and for CPUs | `computing/systems/how-a-cpu-runs-a-program/#ch12` |

### 虚拟内存是怎么工作的 / How Virtual Memory Works

`computing/systems/how-virtual-memory-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 为什么要虚拟地址 / Why virtual addresses | `computing/systems/how-virtual-memory-works/#ch1` |
| 页、偏移和多级页表 / Pages, offsets and multi-level page tables | `computing/systems/how-virtual-memory-works/#ch2` |
| x86-64 四级页表逐位走一遍 / An x86-64 four-level page walk, bit by bit | `computing/systems/how-virtual-memory-works/#ch3` |
| TLB 和它的覆盖范围 / The TLB and its reach | `computing/systems/how-virtual-memory-works/#ch4` |
| 一次 TLB 缺失要付多少 / What a TLB miss costs | `computing/systems/how-virtual-memory-works/#ch5` |
| 大页：2 MiB 和 1 GiB / Huge pages: 2 MiB and 1 GiB | `computing/systems/how-virtual-memory-works/#ch6` |
| 缺页与按需调页 / Page faults and demand paging | `computing/systems/how-virtual-memory-works/#ch7` |
| 内存不够时换出谁 / Which page to evict | `computing/systems/how-virtual-memory-works/#ch8` |
| fork 与写时复制 / fork and copy-on-write | `computing/systems/how-virtual-memory-works/#ch9` |
| 进程切换、PCID 和 KPTI / Context switches, PCID and KPTI | `computing/systems/how-virtual-memory-works/#ch10` |
| 虚拟机里的二维页表 / Two-dimensional page walks in virtual machines | `computing/systems/how-virtual-memory-works/#ch11` |
| 虚拟内存的前沿（2026 年 11 月） / The frontier of virtual memory (November 2026) | `computing/systems/how-virtual-memory-works/#ch12` |
| 程序慢的时候问三件事 / Three questions when a program is slow | `computing/systems/how-virtual-memory-works/#ch13` |

### CPU 是怎么猜着往前跑的 / How a CPU Guesses Ahead

`computing/systems/how-a-cpu-guesses-ahead/` · essay

| 概念 | 深链 |
| --- | --- |
| 为什么猜错越来越贵 / Why a wrong guess costs more on a wide core | `computing/systems/how-a-cpu-guesses-ahead/#ch1` |
| 1 位与 2 位饱和计数器、排序数组为什么快 / 1-bit and 2-bit counters; why the sorted array is faster | `computing/systems/how-a-cpu-guesses-ahead/#ch2` |
| 全局历史与 gshare / Global history and gshare | `computing/systems/how-a-cpu-guesses-ahead/#ch3` |
| TAGE 预测器 / The TAGE predictor | `computing/systems/how-a-cpu-guesses-ahead/#ch4` |
| 分支目标缓冲与返回地址栈 / Branch target buffer and return address stack | `computing/systems/how-a-cpu-guesses-ahead/#ch5` |
| 超标量与指令级并行 / Superscalar issue and instruction-level parallelism | `computing/systems/how-a-cpu-guesses-ahead/#ch6` |
| 乱序执行与寄存器重命名 / Out-of-order execution and register renaming | `computing/systems/how-a-cpu-guesses-ahead/#ch7` |
| 重排序缓冲与精确异常 / The reorder buffer and precise exceptions | `computing/systems/how-a-cpu-guesses-ahead/#ch8` |
| 乱序窗口有多大 / How big the out-of-order window is | `computing/systems/how-a-cpu-guesses-ahead/#ch9` |
| Spectre：猜测为什么会泄露秘密 / Spectre: why guessing leaks secrets | `computing/systems/how-a-cpu-guesses-ahead/#ch10` |
| 分支预测与推测执行的前沿（截至 2026 年 11 月） / The frontier of prediction and speculation (as of November 2026) | `computing/systems/how-a-cpu-guesses-ahead/#ch11` |
| 看一段代码时问三件事 / Three questions about a piece of code | `computing/systems/how-a-cpu-guesses-ahead/#ch12` |

### 多个核心怎么共用一块内存 / How Cores Share Memory

`computing/systems/how-cores-share-memory/` · essay

| 概念 | 深链 |
| --- | --- |
| 缓存一致性问题：两份缓存，一份旧了 / The coherence problem: two caches, one stale copy | `computing/systems/how-cores-share-memory/#ch1` |
| 一致性的两条规矩：单写多读与数据值 / Two invariants: single writer, multiple readers, and data value | `computing/systems/how-cores-share-memory/#ch2` |
| 总线窥探：MSI、MESI 与 MOESI / Snooping: MSI, MESI and MOESI | `computing/systems/how-cores-share-memory/#ch3` |
| 目录协议：核心多了怎么办 / Directory coherence for many cores | `computing/systems/how-cores-share-memory/#ch4` |
| 丢失的更新：两个线程各加一百万次 / The lost update: two threads each add a million | `computing/systems/how-cores-share-memory/#ch5` |
| 原子指令：LOCK、CAS、LL/SC 与 LSE / Atomic instructions: LOCK, CAS, LL/SC and LSE | `computing/systems/how-cores-share-memory/#ch6` |
| 核心之间搬一行要多久 / How long a line takes to move between cores | `computing/systems/how-cores-share-memory/#ch7` |
| 顺序一致性与存储缓冲 / Sequential consistency and the store buffer | `computing/systems/how-cores-share-memory/#ch8` |
| x86-TSO 与 Arm、RISC-V 的弱模型：栅栏、获取与释放 / x86-TSO versus Arm and RISC-V weak ordering: fences, acquire and release | `computing/systems/how-cores-share-memory/#ch9` |
| 锁的扩展性：TAS、TTAS、排号锁与 MCS / Lock scaling: TAS, TTAS, ticket and MCS | `computing/systems/how-cores-share-memory/#ch10` |
| 前沿（2026 年 11 月）：几百个核心的一致性域 / Frontier (November 2026): coherence domains of hundreds of cores | `computing/systems/how-cores-share-memory/#ch11` |
| 写共享数据前问三件事 / Three questions before writing shared data | `computing/systems/how-cores-share-memory/#ch12` |

### CPU 是怎么算小数的，又怎么一次算一排 / How a CPU Does Math: Real Numbers, and Many at Once

`computing/systems/how-a-cpu-does-math/` · essay

| 概念 | 深链 |
| --- | --- |
| 浮点数的三段位：符号、指数、尾数 / The three fields of a float: sign, exponent, significand | `computing/systems/how-a-cpu-does-math/#ch1` |
| ulp：浮点数的格子越往外越稀 / ulp: floats get sparser as they grow | `computing/systems/how-a-cpu-does-math/#ch2` |
| 舍入模式：落在两格之间怎么选 / Rounding modes: choosing between two neighbours | `computing/systems/how-a-cpu-does-math/#ch3` |
| 次正规数、无穷大和 NaN / Subnormals, infinity and NaN | `computing/systems/how-a-cpu-does-math/#ch4` |
| 灾难性抵消与求和算法 / Catastrophic cancellation and summation | `computing/systems/how-a-cpu-does-math/#ch5` |
| FMA：乘加只舍入一次 / FMA: multiply and add with one rounding | `computing/systems/how-a-cpu-does-math/#ch6` |
| FP16、BF16 和 8 位浮点：为 AI 砍掉的位 / FP16, BF16 and 8-bit floats: bits cut for AI | `computing/systems/how-a-cpu-does-math/#ch7` |
| INT8 与块缩放：MX、NVFP4 / INT8 and block scaling: MX and NVFP4 | `computing/systems/how-a-cpu-does-math/#ch8` |
| SIMD：一条指令算一排，以及掩码 / SIMD: one instruction, many lanes, and masks | `computing/systems/how-a-cpu-does-math/#ch9` |
| 自动向量化与求和顺序 / Auto-vectorisation and summation order | `computing/systems/how-a-cpu-does-math/#ch10` |
| 乘加的延迟、吞吐和宽向量降频 / FMA latency, throughput and wide-vector clocks | `computing/systems/how-a-cpu-does-math/#ch11` |
| SVE、SME 和 AMX：不定宽的向量与矩阵单元 / SVE, SME and AMX: length-agnostic vectors and matrix units | `computing/systems/how-a-cpu-does-math/#ch12` |
| CPU 数值计算的前沿（2026 年 11 月） / The frontier of CPU arithmetic (November 2026) | `computing/systems/how-a-cpu-does-math/#ch13` |

### 内存是怎么和 CPU 说话的 / How Memory Talks to the CPU

`computing/systems/how-memory-talks/` · essay

| 概念 | 深链 |
| --- | --- |
| 一个比特是一只会漏的电容：DRAM 刷新 / A bit is a leaking capacitor: DRAM refresh | `computing/systems/how-memory-talks/#ch1` |
| bank、行、列与地址切分 / Banks, rows, columns and address mapping | `computing/systems/how-memory-talks/#ch2` |
| 五个命令和时序：行命中、未命中、冲突 / Five commands and their timings: row hit, miss and conflict | `computing/systems/how-memory-talks/#ch3` |
| CL 折成纳秒 / CAS latency in nanoseconds | `computing/systems/how-memory-talks/#ch4` |
| 64 字节一次突发与 DDR5 子通道 / 64-byte bursts and DDR5 subchannels | `computing/systems/how-memory-talks/#ch5` |
| bank 组与 tCCD_L / Bank groups and tCCD_L | `computing/systems/how-memory-talks/#ch6` |
| 插几根：飞越式布线与训练 / DIMMs per channel: fly-by routing and training | `computing/systems/how-memory-talks/#ch7` |
| 片上 ECC 和旁路 ECC / On-die ECC and side-band ECC | `computing/systems/how-memory-talks/#ch8` |
| LPDDR、GDDR7、CAMM2 与 MRDIMM / LPDDR, GDDR7, CAMM2 and MRDIMM | `computing/systems/how-memory-talks/#ch9` |
| 行锤与防护：TRR、RFM、PRAC / Row hammer and its defences: TRR, RFM, PRAC | `computing/systems/how-memory-talks/#ch10` |
| 内存的前沿（截至 2026 年 11 月） / The memory frontier (as of November 2026) | `computing/systems/how-memory-talks/#ch11` |
| 看一根内存条时问三件事 / Three questions to ask of a memory module | `computing/systems/how-memory-talks/#ch12` |

### 芯片之间怎么共用内存 / How Chips Share Memory

`computing/systems/coherent-interconnects/` · essay

| 概念 | 深链 |
| --- | --- |
| 复制还是共享：零拷贝的吸引力 / Copy or share: why zero-copy appeals | `computing/systems/coherent-interconnects/#ch1` |
| 一致性跨过一根线：家代理 / Coherence across a link: the home agent | `computing/systems/coherent-interconnects/#ch2` |
| CXL 的三种协议和数据帧 / CXL's three protocols and flits | `computing/systems/coherent-interconnects/#ch3` |
| CXL 的三类设备 / The three CXL device types | `computing/systems/coherent-interconnects/#ch4` |
| 内存扩展卡与冷热分层 / Memory expansion and hot/cold tiering | `computing/systems/coherent-interconnects/#ch5` |
| 内存池与 CXL 交换机 / Memory pools and CXL switches | `computing/systems/coherent-interconnects/#ch6` |
| 背向作废：几台主机共用一行 / Back-invalidate: several hosts sharing one line | `computing/systems/coherent-interconnects/#ch7` |
| NVLink 与 NVSwitch / NVLink and NVSwitch | `computing/systems/coherent-interconnects/#ch8` |
| 环形全归约 / Ring all-reduce | `computing/systems/coherent-interconnects/#ch9` |
| 纵向扩展、横向扩展与 UALink / Scale-up, scale-out and UALink | `computing/systems/coherent-interconnects/#ch10` |
| 封装里的一致性：MI300A 与 Grace Hopper / Coherence in one package: MI300A and Grace Hopper | `computing/systems/coherent-interconnects/#ch11` |
| 互连的前沿（2026 年 11 月） / Interconnect frontier (November 2026) | `computing/systems/coherent-interconnects/#ch12` |
| 看一套互连的三个问题 / Three questions to ask of an interconnect | `computing/systems/coherent-interconnects/#ch13` |

### GPU 是怎么算的 / How a GPU Computes

`computing/systems/how-a-gpu-computes/` · essay

| 概念 | 深链 |
| --- | --- |
| 两种花晶体管的办法：缓存，还是更多线程 / Two ways to spend transistors: caches or more threads | `computing/systems/how-a-gpu-computes/#ch1` |
| 网格、线程块、线程束：一张图怎么拆给两百万个线程 / Grid, block, warp: splitting an image across two million threads | `computing/systems/how-a-gpu-computes/#ch2` |
| 线程束调度与占用率 / Warp scheduling and occupancy | `computing/systems/how-a-gpu-computes/#ch3` |
| 分支发散：一个线程束走了两条路 / Warp divergence: one warp, two paths | `computing/systems/how-a-gpu-computes/#ch4` |
| 合并访存：32 个地址，几次读 / Memory coalescing: 32 addresses, how many reads | `computing/systems/how-a-gpu-computes/#ch5` |
| 共享内存的 bank 冲突 / Shared-memory bank conflicts | `computing/systems/how-a-gpu-computes/#ch6` |
| 分块矩阵乘法的两级屋顶 / Tiled matrix multiply: two levels of roofs | `computing/systems/how-a-gpu-computes/#ch7` |
| 矩阵乘加指令与数字格式 / Matrix multiply-accumulate instructions and number formats | `computing/systems/how-a-gpu-computes/#ch8` |
| 像素按 2×2 着色：小三角形为什么费 / Shading in 2×2 quads: why small triangles cost | `computing/systems/how-a-gpu-computes/#ch9` |
| GPU 的存储层次，和不做的一致性 / The GPU memory hierarchy, and the coherence it skips | `computing/systems/how-a-gpu-computes/#ch10` |
| 前沿在哪（2026 年 11 月） / Where the frontier is (November 2026) | `computing/systems/how-a-gpu-computes/#ch11` |
| 写 GPU 代码前问三件事 / Three questions before writing GPU code | `computing/systems/how-a-gpu-computes/#ch12` |

### 电脑是怎么开机的 / How a Computer Boots

`computing/systems/how-a-computer-boots/` · essay

| 概念 | 深链 |
| --- | --- |
| 上电时序：PWR_OK 之前 CPU 一直在复位里 / Power sequencing: the CPU stays in reset until PWR_OK | `computing/systems/how-a-computer-boots/#ch1` |
| 复位向量：第一条指令在 0xFFFFFFF0 / The reset vector: the first instruction at 0xFFFFFFF0 | `computing/systems/how-a-computer-boots/#ch2` |
| SPI 闪存：固件放在哪，读一行要多久 / SPI flash: where firmware lives and how long a read takes | `computing/systems/how-a-computer-boots/#ch3` |
| 硬件信任根：CPU 之前先醒的安全芯片 / Hardware root of trust: the security processor that wakes first | `computing/systems/how-a-computer-boots/#ch4` |
| 用缓存当内存，以及开机时间花在哪 / Cache as RAM, and where boot time goes | `computing/systems/how-a-computer-boots/#ch5` |
| UEFI 的阶段与 ACPI 表 / UEFI phases and the ACPI tables | `computing/systems/how-a-computer-boots/#ch6` |
| GUID 分区表：表头、CRC32 与备份 / The GUID partition table: header, CRC32 and the backup | `computing/systems/how-a-computer-boots/#ch7` |
| 安全启动：一级验一级的签名链 / Secure Boot: a chain of signature checks | `computing/systems/how-a-computer-boots/#ch8` |
| 撤销签过名的引导程序：dbx、SBAT 与整张证书 / Revoking signed boot loaders: dbx, SBAT and whole certificates | `computing/systems/how-a-computer-boots/#ch9` |
| 度量启动：TPM 的 PCR 扩展 / Measured boot: TPM PCR extends | `computing/systems/how-a-computer-boots/#ch10` |
| 交给内核，INIT-SIPI-SIPI 叫醒其余核心 / Kernel handoff and waking the other cores with INIT-SIPI-SIPI | `computing/systems/how-a-computer-boots/#ch11` |
| Arm 与苹果的开机链 / How Arm and Apple machines boot | `computing/systems/how-a-computer-boots/#ch12` |
| 开机的前沿：证书到期、开源固件与 Pluton / The frontier: certificate expiry, open firmware and Pluton | `computing/systems/how-a-computer-boots/#ch13` |
| 开不了机时问的三件事 / Three questions when a computer will not boot | `computing/systems/how-a-computer-boots/#ch14` |

### 操作系统是怎么和硬件说话的 / How the OS Talks to Hardware

`computing/systems/how-the-os-talks-to-hardware/` · essay

| 概念 | 深链 |
| --- | --- |
| 特权级：CPU 每条指令都查「你现在是谁」 / Privilege levels: the CPU checks who you are on every instruction | `computing/systems/how-the-os-talks-to-hardware/#ch1` |
| 系统调用：程序故意触发的一次异常 / The system call: an exception the program raises on purpose | `computing/systems/how-the-os-talks-to-hardware/#ch2` |
| 一次进出内核要多少周期 / What one kernel crossing costs | `computing/systems/how-the-os-talks-to-hardware/#ch3` |
| 设备寄存器：物理地址上的一段「假内存」 / Device registers: a stretch of pretend memory | `computing/systems/how-the-os-talks-to-hardware/#ch4` |
| 中断走过的路：向量、上半部、下半部 / The path of an interrupt: vector, top half, bottom half | `computing/systems/how-the-os-talks-to-hardware/#ch5` |
| NAPI：先中断，再一批批轮询 / NAPI: interrupt first, then poll in batches | `computing/systems/how-the-os-talks-to-hardware/#ch6` |
| DMA 与描述符环 / DMA and the descriptor ring | `computing/systems/how-the-os-talks-to-hardware/#ch7` |
| 给设备装一张页表 / A page table for devices | `computing/systems/how-the-os-talks-to-hardware/#ch8` |
| 驱动模型：比对、probe、绑定 / The driver model: match, probe, bind | `computing/systems/how-the-os-talks-to-hardware/#ch9` |
| 一次 read() 穿过的每一层 / Every layer one read() crosses | `computing/systems/how-the-os-talks-to-hardware/#ch10` |
| 少走几次门：epoll 与 io_uring / Fewer crossings: epoll and io_uring | `computing/systems/how-the-os-talks-to-hardware/#ch11` |
| 绕开内核，以及虚拟机里的设备 / Kernel bypass and devices in virtual machines | `computing/systems/how-the-os-talks-to-hardware/#ch12` |
| 前沿：io_uring 的安全代价、Rust 驱动、用户态 / The frontier: io_uring security, Rust drivers, user space | `computing/systems/how-the-os-talks-to-hardware/#ch13` |
| 程序卡在 I/O 上时问的三件事 / Three questions when a program is stuck on I/O | `computing/systems/how-the-os-talks-to-hardware/#ch14` |

### 像素是怎么到屏幕上的 / How Pixels Reach a Screen

`computing/systems/how-pixels-reach-a-screen/` · essay

| 概念 | 深链 |
| --- | --- |
| 帧缓冲：一帧就是一块内存 / The framebuffer: a frame is a block of memory | `computing/systems/how-pixels-reach-a-screen/#ch1` |
| 像素时钟与消隐：按真实时序表算 / Pixel clock and blanking, from real timing tables | `computing/systems/how-pixels-reach-a-screen/#ch2` |
| 撕裂、垂直同步与卡顿 / Tearing, vsync and stutter | `computing/systems/how-pixels-reach-a-screen/#ch3` |
| 可变刷新率与低帧率补偿 / Variable refresh rate and low framerate compensation | `computing/systems/how-pixels-reach-a-screen/#ch4` |
| 显示引擎、合成器与颜色管线 / Display engine, compositor and colour pipeline | `computing/systems/how-pixels-reach-a-screen/#ch5` |
| DisplayPort 与 HDMI：一根线放得下什么 / DisplayPort and HDMI: what fits in one cable | `computing/systems/how-pixels-reach-a-screen/#ch6` |
| DSC 与 4:2:0：压一压画面 / DSC and 4:2:0: squeezing the picture | `computing/systems/how-pixels-reach-a-screen/#ch7` |
| 屏里面：时序控制器和一行的充电时间 / Inside the panel: the TCON and the time a row gets | `computing/systems/how-pixels-reach-a-screen/#ch8` |
| 液晶、OLED 与运动模糊 / LCD, OLED and motion blur | `computing/systems/how-pixels-reach-a-screen/#ch9` |
| HDR 与 PQ 曲线 / HDR and the PQ curve | `computing/systems/how-pixels-reach-a-screen/#ch10` |
| 从点鼠标到屏幕变亮 / From mouse click to photons | `computing/systems/how-pixels-reach-a-screen/#ch11` |
| 显示的前沿（2026 年 11 月） / The display frontier (November 2026) | `computing/systems/how-pixels-reach-a-screen/#ch12` |
| 屏幕不对劲时问的三件事 / Three questions when a screen misbehaves | `computing/systems/how-pixels-reach-a-screen/#ch13` |

### 电是怎么送进 CPU 的 / How Power Reaches the CPU

`computing/systems/how-power-reaches-the-cpu/` · essay

| 概念 | 深链 |
| --- | --- |
| 供电链：从插座到晶粒一路降压 / The power-delivery chain: stepping down from the wall to the die | `computing/systems/how-power-reaches-the-cpu/#ch1` |
| 动态功耗：功率随电压平方走 / Dynamic power: power goes with voltage squared | `computing/systems/how-power-reaches-the-cpu/#ch2` |
| 电源效率与 80 PLUS / PSU efficiency and 80 PLUS | `computing/systems/how-power-reaches-the-cpu/#ch3` |
| 多相稳压（VRM） / Multiphase voltage regulators (VRM) | `computing/systems/how-power-reaches-the-cpu/#ch4` |
| 负载线与去耦电容 / Load line and decoupling | `computing/systems/how-power-reaches-the-cpu/#ch5` |
| 几百安怎么进到晶粒里 / How hundreds of amps get into the die | `computing/systems/how-power-reaches-the-cpu/#ch6` |
| 调频调压与冲刺再睡 / DVFS and race to idle | `computing/systems/how-power-reaches-the-cpu/#ch7` |
| C-state：空闲时睡多深 / C-states: how deep to sleep when idle | `computing/systems/how-power-reaches-the-cpu/#ch8` |
| 功率墙与温度墙：PL1、PL2、Tau / Power and thermal limits: PL1, PL2, Tau | `computing/systems/how-power-reaches-the-cpu/#ch9` |
| 数据中心供电：48 伏与 800 伏直流 / Data-center power: 48 V and 800 V DC | `computing/systems/how-power-reaches-the-cpu/#ch10` |
| 供电前沿（2026 年 11 月） / Power-delivery frontier (November 2026) | `computing/systems/how-power-reaches-the-cpu/#ch11` |
| 电脑降频时先查哪一段 / Which stage limits first when a PC throttles | `computing/systems/how-power-reaches-the-cpu/#ch12` |

### 网卡是怎么搬运数据包的 / How a Network Card Moves Packets

`computing/systems/how-a-nic-moves-packets/` · essay

| 概念 | 深链 |
| --- | --- |
| 网卡里有什么：物理层、MAC、队列和 DMA / Inside a network card: PHY, MAC, queues and DMA | `computing/systems/how-a-nic-moves-packets/#ch1` |
| 一帧以太网，和线速下每个包的时间 / One Ethernet frame, and the time per packet at line rate | `computing/systems/how-a-nic-moves-packets/#ch2` |
| 收一个包要走的路：描述符要提前取 / The receive path: descriptors fetched ahead | `computing/systems/how-a-nic-moves-packets/#ch3` |
| 每个包的 PCIe 开销：400G 小包装不下 / PCIe bytes per packet: small packets at 400G do not fit | `computing/systems/how-a-nic-moves-packets/#ch4` |
| RSS：托普利茨哈希把连接分给队列 / RSS: a Toeplitz hash spreads connections over queues | `computing/systems/how-a-nic-moves-packets/#ch5` |
| 把包送到对的核心：RFS、aRFS 和亲和性 / Steering packets to the right core: RFS, aRFS and affinity | `computing/systems/how-a-nic-moves-packets/#ch6` |
| 交给网卡做：校验、TSO 分段、GRO 和 LRO / Offloads: checksums, TSO, GRO and LRO | `computing/systems/how-a-nic-moves-packets/#ch7` |
| DDIO：包写进缓存，和漏掉的那部分 / DDIO: packets written into the cache, and the leak | `computing/systems/how-a-nic-moves-packets/#ch8` |
| 发包的路和 BQL：发送环里排多少字节 / The transmit path and BQL: how many bytes to queue | `computing/systems/how-a-nic-moves-packets/#ch9` |
| XDP 与 AF_XDP：在驱动里处理包 / XDP and AF_XDP: handling packets in the driver | `computing/systems/how-a-nic-moves-packets/#ch10` |
| 网卡里的 RDMA：队列对和单边写 / RDMA inside the NIC: queue pairs and one-sided writes | `computing/systems/how-a-nic-moves-packets/#ch11` |
| 训练集群里的网卡：ECMP 和包喷洒 / NICs in training clusters: ECMP and packet spraying | `computing/systems/how-a-nic-moves-packets/#ch12` |
| 网卡的前沿（2026 年 11 月） / The network-card frontier (November 2026) | `computing/systems/how-a-nic-moves-packets/#ch13` |
| 看一张网卡时问的三件事 / Three questions to ask of a network card | `computing/systems/how-a-nic-moves-packets/#ch14` |

### 经济是怎样被计量的 / How an Economy Is Measured

`economics/macro/how-an-economy-is-measured/` · essay

| 概念 | 深链 |
| --- | --- |
| GDP 三面等价与增加值 / GDP Three Ways & Value Added | `economics/macro/how-an-economy-is-measured/#ch1` |
| 名义与实际、链式费雪指数与替代偏差 / Nominal vs Real, Chained Fisher & Substitution Bias | `economics/macro/how-an-economy-is-measured/#ch2` |
| CPI 权重、等价租金 OER 与质量调整 / CPI Weights, Owners' Equivalent Rent & Hedonic Adjustment | `economics/macro/how-an-economy-is-measured/#ch3` |
| 折年率、基数效应、季节调整与数据修订 / Annualised Rates, Base Effects, Seasonal Adjustment & Revisions | `economics/macro/how-an-economy-is-measured/#ch4` |
| 购买力平价 PPP、均值与中位数及基尼系数 / Purchasing Power Parity, Mean vs Median & Gini Coefficient | `economics/macro/how-an-economy-is-measured/#ch5` |
| U-3 与 U-6 失业率、贝弗里奇曲线与奥肯定律 / U-3 vs U-6 Unemployment, Beveridge Curve & Okun's Law | `economics/macro/how-an-economy-is-measured/#ch6` |
| 经济周期、潜在产出与萨姆规则 / Business Cycles, Potential Output & the Sahm Rule | `economics/macro/how-an-economy-is-measured/#ch7` |
| 索洛增长核算与全要素生产率（TFP） / Solow Growth Accounting & Total Factor Productivity | `economics/macro/how-an-economy-is-measured/#ch8` |
| GDP 之外：家务、折旧、灾难悖论与卫星账户 / Beyond GDP: Home Production, Depreciation & Disaster Paradox | `economics/macro/how-an-economy-is-measured/#ch9` |
| 前沿测量：免费数字品、GDP-B、2025 SNA 与实时预测 / Measurement Frontier: Free Digital Goods, GDP-B, 2025 SNA & Nowcasting | `economics/macro/how-an-economy-is-measured/#ch10` |

### 傅里叶变换 · 一步一交互 / The Fourier Transform · One Interaction at a Time

`signal/transforms/fourier/` · lesson

| 概念 | 深链 |
| --- | --- |
| 傅里叶分析 / Fourier analysis | `signal/transforms/fourier/#step5` |
| 频谱 / Spectrum | `signal/transforms/fourier/#step5` |
| 波的叠加 / Superposition | `signal/transforms/fourier/#step2` |

### 卷积 · 一步一交互 / Convolution · One Interaction at a Time

`signal/systems/convolution/` · lesson

| 概念 | 深链 |
| --- | --- |
| 卷积 / Convolution | `signal/systems/convolution/#step2` |

### Mandelbrot 分形 · 无限放大 / The Mandelbrot Set · Zoom Without End

`math/calculus/mandelbrot/` · lesson

| 概念 | 深链 |
| --- | --- |
| Mandelbrot 集 · 迭代出来的分形 / The Mandelbrot set · a fractal grown by iteration | `math/calculus/mandelbrot/#step1` |

### 反馈与控制 · 双轮车为什么倒不下去 / Feedback & Control · Why the Two-Wheeled Bot Never Falls

`signal/control/inverted-pendulum/` · lesson

| 概念 | 深链 |
| --- | --- |
| 反馈控制 / Feedback control | `signal/control/inverted-pendulum/#step2` |

### 采样定理与混叠：奈奎斯特频率、算例与频谱图解 / Nyquist Sampling Theorem and Aliasing, with Examples

`signal/sampling/sampling/` · lesson

| 概念 | 深链 |
| --- | --- |
| 采样与混叠 / Sampling & aliasing | `signal/sampling/sampling/#step3` |

### 单位圆：sin、cos、tan 的定义、数值表与图像 / Unit Circle Explained: Sin, Cos, Tan Chart and Graphs

`math/geometry/trigonometry/` · lesson

| 概念 | 深链 |
| --- | --- |
| 正弦与余弦 / Sine & cosine | `math/geometry/trigonometry/#step3` |
| 单位圆 / Unit circle | `math/geometry/trigonometry/#step1` |

### 蒙特卡洛 · 撒豆子算 π / Monte Carlo · Counting π with Scattered Beans

`probability/stochastic/monte-carlo/` · lesson

| 概念 | 深链 |
| --- | --- |
| 蒙特卡洛估计 / Monte Carlo estimation | `probability/stochastic/monte-carlo/#step3` |

### 拉普拉斯与 ROC · 给频率配一个寿命 / Laplace Transform & ROC · Giving Frequencies a Lifespan

`signal/transforms/laplace/` · lesson

| 概念 | 深链 |
| --- | --- |
| 拉普拉斯变换 / Laplace transform | `signal/transforms/laplace/#step1` |
| 极点与稳定性 / Poles & stability | `signal/transforms/laplace/#step4` |

### 贝叶斯 · 先查底子，再看证据 / Bayes · Check the Base Rate Before the Evidence

`probability/inference/bayes-updating/` · lesson

| 概念 | 深链 |
| --- | --- |
| 贝叶斯更新 / Bayesian updating | `probability/inference/bayes-updating/#step1` |

### 中心极限定理 · 平均值总会变成钟形 / Central Limit Theorem · Averages Always Turn Bell-Shaped

`probability/statistics/central-limit-theorem/` · lesson

| 概念 | 深链 |
| --- | --- |
| 正态分布与中心极限定理 / Normal distributions & CLT | `probability/statistics/central-limit-theorem/#step1` |

### Z 变换 · 把 s 平面卷成单位圆 / The Z-Transform · Rolling the s-Plane into the Unit Circle

`signal/transforms/z-transform/` · lesson

| 概念 | 深链 |
| --- | --- |
| Z 变换 · 把 s 平面卷成单位圆 / The z-transform · rolling the s-plane into the unit circle | `signal/transforms/z-transform/#step0` |

### 梯度下降 · 摸黑下山 / Gradient Descent · Feeling Your Way Downhill

`computing/ml/gradient-descent/` · lesson

| 概念 | 深链 |
| --- | --- |
| 梯度下降 / Gradient descent | `computing/ml/gradient-descent/#step0` |

### 特征值与特征向量 · 矩阵不转的那些方向 / Eigenvalues & Eigenvectors · The Directions a Matrix Cannot Turn

`math/linear-algebra/eigenvectors/` · lesson

| 概念 | 深链 |
| --- | --- |
| 特征向量 / Eigenvectors | `math/linear-algebra/eigenvectors/#step1` |

### 熵 · 惊讶的平均值 / Entropy · The Average of Surprise

`probability/stochastic/entropy/` · lesson

| 概念 | 深链 |
| --- | --- |
| 交叉熵与 KL 散度 / Cross-entropy & KL divergence | `probability/stochastic/entropy/#step5` |
| 信息熵 · 惊讶的平均值 / Information entropy · the average surprise | `probability/stochastic/entropy/#step2` |

### 冲激与 LTI · 给系统一巴掌 / Impulse & LTI · Slap the System

`signal/systems/lti-systems/` · lesson

| 概念 | 深链 |
| --- | --- |
| 冲激响应 / Impulse response | `signal/systems/lti-systems/#step2` |
| 线性时不变系统 / LTI systems | `signal/systems/lti-systems/#step3` |

### 频率响应与滤波 · 按频率挑食的盒子 / Frequency Response & Filters · A Box That Eats by Frequency

`signal/systems/frequency-response/` · lesson

| 概念 | 深链 |
| --- | --- |
| 频率响应 / Frequency response | `signal/systems/frequency-response/#step0` |

### 调制与频移 · 把信号搬上高频运走 / Modulation · Shipping Signals on a Carrier

`signal/sampling/modulation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 调制 · 把信号搬上载波 / Modulation · carrying a signal on a carrier | `signal/sampling/modulation/#step1` |

### 卡尔曼滤波原理：预测、更新与算例，一步步看懂 / Kalman Filter Explained: Predict, Update and an Example

`signal/control/kalman/` · lesson

| 概念 | 深链 |
| --- | --- |
| 卡尔曼滤波 / Kalman filtering | `signal/control/kalman/#step2` |

### 排序与大 O · 增长的形状 / Sorting & Big O · The Shape of Growth

`computing/algorithms/sorting/` · lesson

| 概念 | 深链 |
| --- | --- |
| 大 O 记号 · 增长的形状 / Big O notation · the shape of growth | `computing/algorithms/sorting/#step4` |
| 排序算法 · 冒泡、归并与快排 / Sorting algorithms · bubble, merge and quicksort | `computing/algorithms/sorting/#step2` |

### 分数 · 把整体切开来数 / Fractions · Cutting the Whole to Count

`math/arithmetic/fractions/` · lesson

| 概念 | 深链 |
| --- | --- |
| 分数 · 把整体平均切开来数 / Fractions · cutting the whole into equal parts | `math/arithmetic/fractions/#step1` |

### 勾股定理 · 一步一交互 / The Pythagorean Theorem · One Interaction at a Time

`math/geometry/pythagoras/` · lesson

| 概念 | 深链 |
| --- | --- |
| 勾股定理 / The Pythagorean theorem | `math/geometry/pythagoras/#step1` |

### 乘法是面积 · 点阵铺成一块地 / Multiplication Is Area · Arrays Become a Tiled Floor

`math/arithmetic/area-model/` · lesson

| 概念 | 深链 |
| --- | --- |
| 乘法的面积模型 · 交换律与分配律 / Multiplication as area · commutative and distributive laws | `math/arithmetic/area-model/#step1` |

### 周长 vs 面积 · 一根绳子两种账 / Perimeter vs Area · One Rope, Two Ledgers

`math/geometry/perimeter-area/` · lesson

| 概念 | 深链 |
| --- | --- |
| 周长与面积 · 一圈和里面 / Perimeter vs area · around and inside | `math/geometry/perimeter-area/#step1` |

### 除法与余数 · 分不完的那一点 / Division & Remainders · What Is Left Over

`math/arithmetic/division-remainder/` · lesson

| 概念 | 深链 |
| --- | --- |
| 除法与余数 / Division with remainders | `math/arithmetic/division-remainder/#step1` |

### 一次函数 · 斜率是陡缓，截距是起点 / Linear Functions · Slope Is Steepness, Intercept Is the Start

`math/algebra/linear-functions/` · lesson

| 概念 | 深链 |
| --- | --- |
| 直线斜率 / Straight-line slope | `math/algebra/linear-functions/#step2` |

### 对称与旋转 · 对折与转圈 / Symmetry & Rotation · Folding and Turning

`math/geometry/symmetry-rotation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 轴对称与旋转对称 / Line symmetry & rotational symmetry | `math/geometry/symmetry-rotation/#step0` |

### 抛物线 · 投篮的弧线 / Parabolas · The Arc of a Shot

`math/algebra/parabola/` · lesson

| 概念 | 深链 |
| --- | --- |
| 二次函数与抛物线 / Quadratic functions & parabolas | `math/algebra/parabola/#step2` |

### v-t 图像怎么看？斜率是加速度，面积是位移 / Velocity–Time Graph: Slope, Area, Distance and Examples

`physics/mechanics/velocity-vt/` · lesson

| 概念 | 深链 |
| --- | --- |
| 速度–时间图 / Velocity–time graphs | `physics/mechanics/velocity-vt/#step1` |

### 定积分 · 把小条加回整体 / The Definite Integral · Adding the Strips Back Up

`math/calculus/integral/` · lesson

| 概念 | 深链 |
| --- | --- |
| 定积分与有符号累加 / Definite integral & signed accumulation | `math/calculus/integral/#step2` |

### 光的反射与折射：区别、定律和算例 / Reflection vs Refraction: Differences, Laws and Examples

`physics/optics/reflection-refraction/` · lesson

| 概念 | 深链 |
| --- | --- |
| Snell关系与全反射 / Snell relation & total internal reflection | `physics/optics/reflection-refraction/` |

### 导数 · 把平均压成此刻 / The Derivative · Squeezing the Average into the Instant

`math/calculus/derivative/` · lesson

| 概念 | 深链 |
| --- | --- |
| 导数与瞬时变化率 / Derivatives & instantaneous rates | `math/calculus/derivative/#step2` |

### 凸透镜成像规律：表格、光路图、公式与例题 / Convex Lens Images: Ray Diagrams, Table and Lens Formula

`physics/optics/lens/` · lesson

| 概念 | 深链 |
| --- | --- |
| 凸透镜成像规律 / Convex-lens images | `physics/optics/lens/#step2` |

### 波的干涉：加强与抵消的条件、公式和算例 / Wave Interference: Constructive vs Destructive, with Examples

`physics/waves/interference/` · lesson

| 概念 | 深链 |
| --- | --- |
| 叠加与干涉 / Superposition & interference | `physics/waves/interference/#step1` |

### 指数与对数 · 翻倍与逆问 / Exponentials & Logarithms · Doubling and the Reverse Question

`math/algebra/exponents-logarithms/` · lesson

| 概念 | 深链 |
| --- | --- |
| 指数与对数 / Exponents & logarithms | `math/algebra/exponents-logarithms/#step2` |

### 圆周角定理：定义、证明、推论和算例 / Inscribed Angle Theorem: Definition, Proof and Examples

`math/geometry/circle-angles/` · lesson

| 概念 | 深链 |
| --- | --- |
| 圆周角定理 · 恰好一半 / The inscribed angle theorem · exactly half | `math/geometry/circle-angles/#step1` |

### 复数 · 平面上的旋转 / Complex Numbers · Rotation on the Plane

`math/algebra/complex-numbers/` · lesson

| 概念 | 深链 |
| --- | --- |
| 复数与旋转 / Complex rotation | `math/algebra/complex-numbers/#step4` |

### 驻波：形成、波节与波腹、公式和常见例子 / Standing Waves: Nodes, Antinodes, Equations and Examples

`physics/waves/standing-wave/` · lesson

| 概念 | 深链 |
| --- | --- |
| 驻波 · 波节与波腹 / Standing waves · nodes and antinodes | `physics/waves/standing-wave/#step1` |

### 负数 · 0 以下的世界 / Negative Numbers · The World Below Zero

`math/arithmetic/negative-numbers/` · lesson

| 概念 | 深链 |
| --- | --- |
| 负数 · 0 的另一边 / Negative numbers · the other side of zero | `math/arithmetic/negative-numbers/#step0` |

### 小孔成像 · 一个孔的相机 / Pinhole Camera · A Camera With One Tiny Hole

`physics/optics/pinhole-camera/` · lesson

| 概念 | 深链 |
| --- | --- |
| 相似三角形与小孔倒像 / Similar triangles & pinhole inversion | `physics/optics/pinhole-camera/` |

### 空间对角线 · 3D 里的两次勾股 / The Space Diagonal · Pythagoras Twice, in 3D

`math/geometry/space-diagonal/` · lesson

| 概念 | 深链 |
| --- | --- |
| 长方体的空间对角线 / The space diagonal of a box | `math/geometry/space-diagonal/#step1` |

### 坐标系 · 点的地址 / The Coordinate Plane · Addresses for Points

`math/algebra/coordinate-plane/` · lesson

| 概念 | 深链 |
| --- | --- |
| 平面直角坐标系 · 点的地址 / The coordinate plane · addresses for points | `math/algebra/coordinate-plane/#step2` |

### 粒子与物态 · 热闹程度即温度 / Particles & States · Temperature Is How Wildly They Move

`chemistry/matter/particles-states/` · lesson

| 概念 | 深链 |
| --- | --- |
| 粒子与物态 · 热闹程度即温度 / Particles & States · Temperature Is How Wildly They Move | `chemistry/matter/particles-states/#step1` |

### 原子结构：质子、中子、电子和电子层排布 / Atomic Structure: Protons, Neutrons, Electrons, Shells

`chemistry/matter/atomic-structure/` · lesson

| 概念 | 深链 |
| --- | --- |
| 原子结构 · 质子数决定元素 / Atomic structure · the proton count names the element | `chemistry/matter/atomic-structure/#step1` |
| 电子层与最外层电子 / Electron shells & outer electrons | `chemistry/matter/atomic-structure/#step3` |

### 杠杆与滑轮 · 支点挪一挪，省力见分晓 / Levers & Pulleys · Move the Fulcrum, Feel the Trade

`physics/mechanics/lever-pulley/` · lesson

| 概念 | 深链 |
| --- | --- |
| 杠杆与滑轮 · 力矩与省力 / Levers & pulleys · torque and mechanical advantage | `physics/mechanics/lever-pulley/#step1` |

### 方程天平 · 两边同做一件事 / Equations on a Balance · Do the Same to Both Sides

`math/algebra/equation-scale/` · lesson

| 概念 | 深链 |
| --- | --- |
| 方程与天平 · 两边同做一件事 / Equations as a balance · do the same to both sides | `math/algebra/equation-scale/#step1` |

### 为什么有白天和黑夜？地球自转与昼夜交替的原因 / What Causes Day and Night? The Earth’s Rotation Explained

`earth/astronomy/day-night-rotation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 昼夜交替 · 地球自转 / Day and night · the Earth’s rotation | `earth/astronomy/day-night-rotation/#step2` |

### 质量守恒定律：内容、原因、计算与敞口实验 / Law of Conservation of Mass: Definition, Examples and Math

`chemistry/reactions/mass-conservation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 质量守恒 · 原子一个都不丢 / Conservation of mass · not a single atom lost | `chemistry/reactions/mass-conservation/#step2` |

### 细胞 · 生命的最小单位间 / The Cell · Life's Smallest Workshop

`biology/cells/cell-structure/` · lesson

| 概念 | 深链 |
| --- | --- |
| 细胞 · 生命的最小单位间 / The Cell · Life's Smallest Workshop | `biology/cells/cell-structure/#step1` |

### 光合作用 · 用光开工的糖厂 / Photosynthesis · A Sugar Factory Run by Light

`biology/cells/photosynthesis/` · lesson

| 概念 | 深链 |
| --- | --- |
| 光合作用 / Photosynthesis | `biology/cells/photosynthesis/#step1` |

### 种群增长曲线：S 形曲线和 J 形曲线的区别 / S-Shaped Growth Curve: Logistic vs Exponential (J-Curve)

`biology/ecology/logistic-growth/` · lesson

| 概念 | 深链 |
| --- | --- |
| 逻辑斯蒂增长 · S 形曲线 / Logistic growth · the S-shaped curve | `biology/ecology/logistic-growth/#step2` |

### 化学平衡 · 人数不变，人还在跑 / Chemical Equilibrium · Still Moving at Balance

`chemistry/reactions/chemical-equilibrium/` · lesson

| 概念 | 深链 |
| --- | --- |
| 化学平衡 · 动态平衡与勒夏特列原理 / Chemical equilibrium · dynamic balance and Le Chatelier | `chemistry/reactions/chemical-equilibrium/#step1` |

### 酸碱平衡 · 分子在两边来回走 / Acid–Base Equilibrium · Molecules Move Both Ways

`chemistry/solutions/acid-base-equilibrium/` · lesson

| 概念 | 深链 |
| --- | --- |
| 弱酸电离平衡 · Ka / Weak-acid equilibrium · Ka | `chemistry/solutions/acid-base-equilibrium/#step1` |

### 反应速率 · 数一数成功碰撞 / Reaction Rates · Counting Successful Collisions

`chemistry/reactions/reaction-rates/` · lesson

| 概念 | 深链 |
| --- | --- |
| 反应速率与碰撞理论 / Reaction rates & collision theory | `chemistry/reactions/reaction-rates/#step0` |

### 贝叶斯诊断 · 阳性结果说明什么？ / Bayes Diagnostics · What Does a Positive Mean?

`probability/inference/bayes-diagnostics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 阳性预测值 · 检测阳性说明什么 / Positive predictive value · what a positive test means | `probability/inference/bayes-diagnostics/#step3` |

### 种群生态学 · 增长如何被反馈改变 / Population Ecology · Growth Reshaped by Feedback

`biology/ecology/population-ecology/` · lesson

| 概念 | 深链 |
| --- | --- |
| 捕食者与猎物 · 延迟带来的起伏 / Predators & prey · oscillations from delay | `biology/ecology/population-ecology/#step2` |

### 反馈控制 · 先看差多少，再决定推多少 / Feedback Control · See the Error, Then Act

`engineering/control/pid-control/` · lesson

| 概念 | 深链 |
| --- | --- |
| PID 控制 · 现在、过去与趋势 / PID control · present, past and trend | `engineering/control/pid-control/#step1` |

### 阶跃响应 · 阻尼比决定冲多远，固有频率决定多快 / Step Response · Damping Sets the Overshoot, Natural Frequency Sets the Speed

`engineering/control/step-response/` · lesson

| 概念 | 深链 |
| --- | --- |
| 二阶阶跃响应 · 阻尼比与固有频率 / Second-order step response · damping ratio and natural frequency | `engineering/control/step-response/#step2` |

### 孟德尔遗传定律：3:1 和 9:3:3:1 怎么算（遗传与概率） / Punnett Squares and Probability: Why 3:1 and 9:3:3:1?

`probability/basics/genetics-probability/` · lesson

| 概念 | 深链 |
| --- | --- |
| 孟德尔遗传的概率 · Punnett 方格 / Mendelian inheritance as probability · the Punnett square | `probability/basics/genetics-probability/#step1` |

### 供需与市场均衡 · 价格线如何相交 / Supply & Demand · Where the Market Clears

`math/applied/supply-demand/` · lesson

| 概念 | 深链 |
| --- | --- |
| 供需均衡 / Supply & demand equilibrium | `math/applied/supply-demand/#step0` |

### 二分查找 · 每次砍掉一半 / Binary Search · Halve the Candidates

`computing/algorithms/binary-search/` · lesson

| 概念 | 深链 |
| --- | --- |
| 二分查找 / Binary search | `computing/algorithms/binary-search/#step0` |

### 图算法 · 让边带你走 / Graph Algorithms · Let Edges Lead

`computing/algorithms/graph-algorithms/` · lesson

| 概念 | 深链 |
| --- | --- |
| 图算法 / Graph algorithms | `computing/algorithms/graph-algorithms/#step1` |

### 物质跨膜运输：自由扩散、协助扩散、主动运输与渗透作用 / Membrane Transport and Osmosis: Passive vs Active Transport

`biology/cells/membrane-transport/` · lesson

| 概念 | 深链 |
| --- | --- |
| 膜运输 · 扩散、渗透与泵 / Membrane transport · diffusion, osmosis and pumps | `biology/cells/membrane-transport/#step6` |

### 神经动作电位 · 一次脉冲如何跑过神经元 / Action Potentials · How One Pulse Travels

`biology/body/action-potential/` · lesson

| 概念 | 深链 |
| --- | --- |
| 动作电位 · 全或无的神经脉冲 / The action potential · an all-or-none nerve pulse | `biology/body/action-potential/#step1` |

### 开普勒三定律：椭圆轨道、面积、周期公式与算例 / Kepler Orbits: Kepler’s Three Laws with Worked Examples

`earth/astronomy/kepler-orbits/` · lesson

| 概念 | 深链 |
| --- | --- |
| 开普勒轨道 · 椭圆、速度与凌日 / Kepler orbits · ellipses, speed and transits | `earth/astronomy/kepler-orbits/#step0` |

### 板块构造 · 三种边界与证据 / Plate Tectonics · Boundaries, Causes and Evidence

`earth/geo/plate-tectonics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 板块构造 · 三种边界 / Plate tectonics · three kinds of boundary | `earth/geo/plate-tectonics/#step1` |

### 气候能量账本 · 太阳光如何变成温度 / Climate Energy Ledger · How Sunlight Becomes Temperature

`earth/climate/climate-energy/` · lesson

| 概念 | 深链 |
| --- | --- |
| 气候能量账本 / Climate energy budget | `earth/climate/climate-energy/#step2` |

### 动量与碰撞 · 速度不是全部 / Momentum & Collisions · Speed Is Not the Whole Story

`physics/mechanics/momentum-collision/` · lesson

| 概念 | 深链 |
| --- | --- |
| 动量与碰撞 · 速度不是全部 / Momentum & Collisions · Speed Is Not the Whole Story | `physics/mechanics/momentum-collision/#step2` |

### 网络流 · 一封消息的旅程 / Network Flow · A Message’s Journey

`computing/systems/tcp-congestion/` · lesson

| 概念 | 深链 |
| --- | --- |
| 延迟与带宽 / Latency & bandwidth | `computing/systems/tcp-congestion/#step1` |
| TCP 拥塞控制 · 试探与退让 / TCP congestion control · probe and back off | `computing/systems/tcp-congestion/#step4` |

### 语音与音位 · 从口腔到对立 / Speech Sounds & Phonemes · From Mouth to Contrast

`language/phonology/phonemes/` · lesson

| 概念 | 深链 |
| --- | --- |
| 音位与最小对立 / Phonemes & minimal pairs | `language/phonology/phonemes/#step1` |

### 元音的共振峰：美式英语元音 F1、F2 对照表 / Vowel Formants: F1 and F2 Chart for American English Vowels

`language/phonology/vowel-space/` · lesson

| 概念 | 深链 |
| --- | --- |
| 元音空间 · 共振峰 F1 与 F2 / Vowel space · formants F1 and F2 | `language/phonology/vowel-space/#step1` |

### 气候反馈 · 一笔一笔对上能量账 / Climate Feedback · Balance the Energy Ledger

`earth/climate/climate-feedback/` · lesson

| 概念 | 深链 |
| --- | --- |
| 气候反馈 · 放大或削弱初始升温 / Climate feedbacks · amplifying or damping the first warming | `earth/climate/climate-feedback/#step2` |

### 线性变换（线性映射）：矩阵、行列式与算例 / Linear Map (Linear Transformation): Matrix and Examples

`math/linear-algebra/linear-transform/` · lesson

| 概念 | 深链 |
| --- | --- |
| 行列式 · 有符号的面积倍率 / The determinant · a signed area scale factor | `math/linear-algebra/linear-transform/#step2` |
| 矩阵 · 把整个平面搬走 / Matrices · moving the whole plane | `math/linear-algebra/linear-transform/#step0` |

### 概率分布 · 随机性也有形状 / Probability Distributions · Randomness Has a Shape

`probability/basics/probability-distribution/` · lesson

| 概念 | 深链 |
| --- | --- |
| 概率分布 · 随机性也有形状 / Probability Distributions · Randomness Has a Shape | `probability/basics/probability-distribution/#step0` |

### 热力学 · 一口气追踪能量 / Thermodynamics · Track Energy Through a Gas

`physics/thermal/thermodynamics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 热力学第一定律 · 状态与路径 / First law of thermodynamics · state and path | `physics/thermal/thermodynamics/#step1` |

### 缓冲溶液：原理、pH 计算公式和算例 / Buffer Solutions: How They Work, pH Formula and Examples

`chemistry/solutions/buffer-capacity/` · lesson

| 概念 | 深链 |
| --- | --- |
| 缓冲溶液与缓冲容量 / Buffer solutions & buffer capacity | `chemistry/solutions/buffer-capacity/#step1` |

### 量子基础 · 可能性先于结果 / Quantum Basics · Possibility Before Outcome

`physics/modern/quantum-basics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 量子态 · 振幅、测量与干涉 / Quantum states · amplitude, measurement and interference | `physics/modern/quantum-basics/#step0` |

### 数论与组合 · 把结构算出来 / Number Theory & Counting · Compute the Structure

`math/arithmetic/number-combinatorics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 最大公因数与辗转相除法 / Greatest common divisor & Euclid’s algorithm | `math/arithmetic/number-combinatorics/#step1` |
| 质因数分解 / Prime factorisation | `math/arithmetic/number-combinatorics/#step0` |

### 材料科学 · 应力如何变成断裂 / Materials Science · When Stress Becomes Fracture

`physics/matter/materials-science/` · lesson

| 概念 | 深链 |
| --- | --- |
| 应力–应变曲线 · 屈服、韧性与断裂 / Stress–strain curves · yield, toughness and fracture | `physics/matter/materials-science/#step1` |

### 博弈论 · 先看对手会怎么选 / Game Theory · Look at the Other Choice First

`math/applied/game-theory/` · lesson

| 概念 | 深链 |
| --- | --- |
| 博弈论 / Game theory | `math/applied/game-theory/#step0` |

### 神经科学基础 · 从静息到脉冲 / Neuroscience Basics · From Rest to Spike

`biology/body/neuroscience-basics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 静息电位 · 离子梯度的账本 / The resting potential · an ion-gradient ledger | `biology/body/neuroscience-basics/#step0` |

### 宇宙膨胀：哈勃定律、红移和宇宙年龄怎么算 / Cosmic Expansion: Hubble’s Law, Redshift and the Age of the Universe

`earth/astronomy/cosmology-expansion/` · lesson

| 概念 | 深链 |
| --- | --- |
| 宇宙膨胀 · 哈勃定律 / Cosmic expansion · Hubble’s law | `earth/astronomy/cosmology-expansion/#step1` |

### 分布式系统 · 多个副本如何像一个值 / Distributed Systems · How Replicas Behave Like One Value

`computing/systems/distributed-systems/` · lesson

| 概念 | 深链 |
| --- | --- |
| 副本与 quorum · 一致性和可用性的取舍 / Replicas & quorums · consistency vs availability | `computing/systems/distributed-systems/#step0` |

### 心理与认知 · 注意、记忆与干扰 / Psychology & Cognition · Attention, Memory & Interference

`psychology/cognition/memory-attention/` · lesson

| 概念 | 深链 |
| --- | --- |
| 工作记忆与注意 / Working memory & attention | `psychology/cognition/memory-attention/#step0` |

### 信号检测论 · 分得清，和愿意说“有”，是两回事 / Signal Detection Theory · Telling Apart vs. Willing to Say “Yes”

`psychology/cognition/signal-detection/` · lesson

| 概念 | 深链 |
| --- | --- |
| 信号检测论 · 敏感度 d′ 与判据 / Signal detection theory · sensitivity d′ and criterion | `psychology/cognition/signal-detection/#step3` |

### 音乐理论 · 从音程到终止 / Music Theory · From Intervals to Cadence

`math/applied/music-theory/` · lesson

| 概念 | 深链 |
| --- | --- |
| 和弦功能与终止式 / Chord function & cadences | `math/applied/music-theory/#step2` |
| 音程与频率比 / Musical intervals & frequency ratios | `math/applied/music-theory/#step0` |

### 伦理决策 · 把取舍说清楚 / Ethical Decisions · Make the Trade-off Visible

`psychology/ethics/ethics-decisions/` · lesson

| 概念 | 深链 |
| --- | --- |
| 伦理框架 · 后果、权利、公平与同意 / Ethical frameworks · consequences, rights, fairness and consent | `psychology/ethics/ethics-decisions/#step0` |

### 无知之幕 · 不知道自己会是谁时，你选哪种社会 / The Veil of Ignorance · Choosing a Society Before You Know Who You Will Be

`psychology/ethics/veil-of-ignorance/` · lesson

| 概念 | 深链 |
| --- | --- |
| 无知之幕 · 平均原则与最大最小原则 / The veil of ignorance · average rule vs maximin | `psychology/ethics/veil-of-ignorance/#step0` |

### 统计推断：标准误、置信区间和 p 值怎么算（附例题） / Statistical Inference: Standard Error, Confidence Intervals and p-Values

`probability/inference/statistical-inference/` · lesson

| 概念 | 深链 |
| --- | --- |
| 置信区间与标准误 / Confidence intervals & standard error | `probability/inference/statistical-inference/#step4` |
| 估计与不确定度 / Estimation & uncertainty | `probability/inference/statistical-inference/#step1` |

### 高阶机器人学 · 从角度到末端 / Advanced Robotics · From Angles to the End Effector

`computing/graphics/robot-kinematics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 机械臂运动学 · 从关节角到末端 / Robot-arm kinematics · from joint angles to the hand | `computing/graphics/robot-kinematics/#step0` |

### 公共卫生 · 从曲线到干预 / Public Health · From Curves to Interventions

`biology/body/public-health/` · lesson

| 概念 | 深链 |
| --- | --- |
| 基本再生数 R₀ · 传播曲线 / The basic reproduction number R₀ · epidemic curves | `biology/body/public-health/#step0` |

### 计算机图形学 · 从坐标到画面 / Computer Graphics · From Coordinates to Pixels

`computing/graphics/computer-graphics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 图形渲染管线 · 从坐标到像素 / The graphics pipeline · from coordinates to pixels | `computing/graphics/computer-graphics/#step0` |

### 机制设计与拍卖 · 报价如何改变结果 / Mechanism Design & Auctions · How Bids Change Outcomes

`math/applied/mechanism-design/` · lesson

| 概念 | 深链 |
| --- | --- |
| 机制设计与拍卖 · 报价如何改变结果 / Mechanism Design & Auctions · How Bids Change Outcomes | `math/applied/mechanism-design/` |

### 活化能是什么？定义、能量图与阿伦尼乌斯公式计算 / Activation Energy: Definition, Diagram and Arrhenius Equation

`chemistry/reactions/activation-energy/` · lesson

| 概念 | 深链 |
| --- | --- |
| 活化能与阿伦尼乌斯 / Activation energy and the Arrhenius law | `chemistry/reactions/activation-energy/#step2` |

### 血液循环 / Blood Circulation

`biology/body/blood-circulation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 血液循环 / Blood circulation | `biology/body/blood-circulation/#step1` |

### 浮力与阿基米德原理：公式、算例与浮沉条件 / Buoyancy and Archimedes’ Principle: Formula and Examples

`physics/matter/buoyancy-archimedes/` · lesson

| 概念 | 深链 |
| --- | --- |
| 浮力与阿基米德原理 / Buoyancy & Archimedes' principle | `physics/matter/buoyancy-archimedes/#step1` |

### 燃烧三要素（火三角）：可燃物、氧气、温度与灭火原理 / The Fire Triangle: Fuel, Oxygen, Heat, and How to Break It

`chemistry/reactions/combustion-triangle/` · lesson

| 概念 | 深链 |
| --- | --- |
| 燃烧三要素 / The fire triangle | `chemistry/reactions/combustion-triangle/#step3` |

### 圆锥曲线：椭圆、抛物线、双曲线的定义、方程与离心率 / Conic Sections: Ellipse, Parabola, Hyperbola, Equations

`math/geometry/conic-sections/` · lesson

| 概念 | 深链 |
| --- | --- |
| 圆锥曲线 / Conic sections | `math/geometry/conic-sections/#step1` |

### 等高线：怎么看懂，怎么判断坡陡坡缓 / Contour Lines: What They Are and How to Read Them

`earth/geo/contour-lines/` · lesson

| 概念 | 深链 |
| --- | --- |
| 等高线 / Contour lines | `earth/geo/contour-lines/#step1` |

### 密度是什么？公式、单位换算与常见物质密度表 / Density: Formula, Units, Table and How to Calculate It

`physics/matter/density/` · lesson

| 概念 | 深链 |
| --- | --- |
| 密度 / Density | `physics/matter/density/#step2` |

### 溶解与饱和 / Dissolution & Saturation

`chemistry/solutions/dissolution-saturation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 溶解与饱和 / Dissolution & saturation | `chemistry/solutions/dissolution-saturation/#step2` |

### DNA 复制与翻译 · 拉链、抄写和流水线 / DNA Replication and Translation · A Zipper, a Copy and an Assembly Line

`biology/cells/dna-replication/` · lesson

| 概念 | 深链 |
| --- | --- |
| DNA 复制、转录与翻译 / DNA replication, transcription and translation | `biology/cells/dna-replication/#step3` |

### 多普勒效应：公式、原理、例题与救护车警笛 / Doppler Effect: Formula, Examples and Why Sirens Drop

`physics/waves/doppler-effect/` · lesson

| 概念 | 深链 |
| --- | --- |
| 多普勒效应 / The Doppler effect | `physics/waves/doppler-effect/#step2` |

### 电场 · 看不见的力画成图 / Electric Fields · Drawing an Invisible Force

`physics/electromagnetism/electric-fields/` · lesson

| 概念 | 深链 |
| --- | --- |
| 电场与电势 / Electric fields and potential | `physics/electromagnetism/electric-fields/#step2` |

### 电化学 · 电子沿导线跑，还是被电推着跑 / Electrochemistry · Electrons Running Down the Wire, or Pushed Along

`chemistry/reactions/electrochemistry/` · lesson

| 概念 | 深链 |
| --- | --- |
| 电化学：原电池与电解池 / Electrochemistry: galvanic and electrolytic cells | `chemistry/reactions/electrochemistry/#step2` |

### 电磁感应 · 磁通量一变，电压就来 / Electromagnetic Induction · Change the Flux, Get a Voltage

`physics/electromagnetism/electromagnetic-induction/` · lesson

| 概念 | 深链 |
| --- | --- |
| 电磁感应与发电 / Electromagnetic induction and generators | `physics/electromagnetism/electromagnetic-induction/#step1` |

### 能量金字塔 · 为什么顶级捕食者那么少 / The Energy Pyramid · Why Top Predators Are Rare

`biology/ecology/energy-pyramid/` · lesson

| 概念 | 深链 |
| --- | --- |
| 能量金字塔与营养级 / The energy pyramid and trophic levels | `biology/ecology/energy-pyramid/#step1` |

### 酶：怎样起作用，受什么影响，酶活力单位怎么算 / Enzymes: How They Work, What Affects Them, Enzyme Units

`biology/cells/enzymes/` · lesson

| 概念 | 深链 |
| --- | --- |
| 酶：生物催化剂 / Enzymes: biological catalysts | `biology/cells/enzymes/#step1` |

### 化学方程式配平：方法、步骤与例题 / How to Balance Chemical Equations: Steps and Examples

`chemistry/reactions/equation-balancing/` · lesson

| 概念 | 深链 |
| --- | --- |
| 化学方程式配平 / Balancing chemical equations | `chemistry/reactions/equation-balancing/#step0` |

### 食物链和食物网：区别、箭头方向、营养级与能量传递 / Food Chain vs Food Web: Arrows, Trophic Levels, Energy

`biology/ecology/food-web/` · lesson

| 概念 | 深链 |
| --- | --- |
| 食物网 / Food webs | `biology/ecology/food-web/#step1` |

### 同分异构体：定义、类型、判断方法与数目（附例题） / Isomers: Definition, Types, Examples and How to Count

`chemistry/matter/isomers/` · lesson

| 概念 | 深链 |
| --- | --- |
| 同分异构体 / Isomers | `chemistry/matter/isomers/#step1` |

### 气体压强的微观图景 · 撞墙的账本 / The Microscopic Picture of Gas Pressure · A Ledger of Wall Hits

`physics/thermal/kinetic-theory/` · lesson

| 概念 | 深链 |
| --- | --- |
| 气体动理论 / Kinetic theory of gases | `physics/thermal/kinetic-theory/#step0` |

### 经度和纬度：怎么读、怎么写，一度有多少千米 / Latitude and Longitude: How to Read and Write Coordinates

`earth/geo/latitude-longitude/` · lesson

| 概念 | 深链 |
| --- | --- |
| 经纬网 / Latitude & longitude | `earth/geo/latitude-longitude/#step1` |

### 洛伦兹力：公式、左手定则、圆周运动半径与周期 / Magnetic Force on a Moving Charge: F = qvB and r = mv/qB

`physics/electromagnetism/magnetic-force/` · lesson

| 概念 | 深链 |
| --- | --- |
| 磁场与洛伦兹力 / Magnetic force on moving charges | `physics/electromagnetism/magnetic-force/#step1` |

### 减数分裂：过程图解、各时期特点、与有丝分裂的区别 / Meiosis: Stages, Diagram and How It Differs from Mitosis

`biology/cells/meiosis/` · lesson

| 概念 | 深链 |
| --- | --- |
| 减数分裂与配子多样性 / Meiosis and gamete diversity | `biology/cells/meiosis/#step2` |

### VSEPR 模型与分子的空间构型：形状表、键角与判断方法 / Molecular Geometry: VSEPR Chart, Shapes and Bond Angles

`chemistry/matter/molecular-shapes/` · lesson

| 概念 | 深链 |
| --- | --- |
| 分子构型与极性 / Molecular shapes and polarity | `chemistry/matter/molecular-shapes/#step0` |

### 分子与原子 / Atoms and Molecules

`chemistry/matter/molecules-atoms/` · lesson

| 概念 | 深链 |
| --- | --- |
| 分子与原子 / Molecules & atoms | `chemistry/matter/molecules-atoms/#step2` |

### 自然选择 · 胡椒蛾的颜色为什么翻转 / Natural Selection · Why the Peppered Moth Flipped Colour

`biology/ecology/natural-selection/` · lesson

| 概念 | 深链 |
| --- | --- |
| 自然选择 / Natural selection | `biology/ecology/natural-selection/#step2` |

### 找规律：怎样找出规律、算出第 n 个（图解和例题） / Number Patterns: How to Find the Rule and the nth Term

`math/algebra/patterns-sequences/` · lesson

| 概念 | 深链 |
| --- | --- |
| 找规律 · 不画也能报出第 100 个 / Patterns · Name the 100th Without Drawing It | `math/algebra/patterns-sequences/#step2` |

### 元素周期律：原子半径、电离能、电负性的变化规律 / Periodic Trends: Atomic Radius, Ionization, Electronegativity

`chemistry/matter/periodic-trends/` · lesson

| 概念 | 深链 |
| --- | --- |
| 元素周期律 / Periodic trends | `chemistry/matter/periodic-trends/#step2` |

### pH 标度 / The pH Scale

`chemistry/solutions/ph-scale/` · lesson

| 概念 | 深链 |
| --- | --- |
| pH 标度 / The pH scale | `chemistry/solutions/ph-scale/#step1` |

### 光电效应 · 光是一份一份的 / The Photoelectric Effect · Light Comes in Packets

`physics/modern/photoelectric-effect/` · lesson

| 概念 | 深链 |
| --- | --- |
| 光电效应 / The photoelectric effect | `physics/modern/photoelectric-effect/#step1` |

### 压强 / Pressure

`physics/matter/pressure/` · lesson

| 概念 | 深链 |
| --- | --- |
| 压强 / Pressure | `physics/matter/pressure/#step0` |

### 共振 · 踩中节拍，小推也能荡高 / Resonance · Push in Time and a Small Force Goes a Long Way

`physics/waves/resonance/` · lesson

| 概念 | 深链 |
| --- | --- |
| 共振 / Resonance | `physics/waves/resonance/#step3` |

### 地轴倾斜 23.4° 与四季的成因：公转、昼长、太阳高度 / Earth’s Tilt (23.4°) and Orbit: What Causes the Seasons

`earth/astronomy/seasons-orbit/` · lesson

| 概念 | 深链 |
| --- | --- |
| 地球公转与四季 / Earth's orbit & the seasons | `earth/astronomy/seasons-orbit/#step2` |

### 酸碱滴定曲线：化学计量点、突跃范围、pKa 与指示剂选择 / Titration Curve Explained: Equivalence Point, pKa, Indicator

`chemistry/solutions/titration-curves/` · lesson

| 概念 | 深链 |
| --- | --- |
| 滴定曲线与指示剂 / Titration curves and indicators | `chemistry/solutions/titration-curves/#step2` |

### 注意力机制 · 每个词决定看谁 / Attention · Every Word Decides Where to Look

`computing/ml/attention-mechanism/` · lesson

| 概念 | 深链 |
| --- | --- |
| 注意力机制 / Attention mechanism | `computing/ml/attention-mechanism/#step2` |

### 平均数 · 移多补少 / Averages · Level by Pouring

`math/data/averaging-leveling/` · lesson

| 概念 | 深链 |
| --- | --- |
| 平均数 · 移多补少 / Averages · Level by Pouring | `math/data/averaging-leveling/#step2` |

### 反向传播 · 误差沿网络回流 / Backpropagation · Error Flows Back Through the Network

`computing/ml/backpropagation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 反向传播 / Backpropagation | `computing/ml/backpropagation/#step2` |

### 多臂老虎机 · 探索还是利用 / Multi-Armed Bandits · Explore or Exploit

`probability/stochastic/bandit-arms/` · lesson

| 概念 | 深链 |
| --- | --- |
| 多臂老虎机与探索-利用 / Multi-armed bandits & explore-exploit | `probability/stochastic/bandit-arms/#step2` |

### 条形图 · 让数字站成一排比高矮 / Bar Charts · Numbers Standing in a Row

`math/data/bar-charts/` · lesson

| 概念 | 深链 |
| --- | --- |
| 条形图 · 让数字站成一排比高矮 / Bar Charts · Numbers Standing in a Row | `math/data/bar-charts/#step3` |

### 鸡兔同笼 · 先假设，差额会说话 / Chickens & Rabbits · Assume First, Let the Gap Speak

`math/arithmetic/chicken-rabbit/` · lesson

| 概念 | 深链 |
| --- | --- |
| 鸡兔同笼 · 先假设，差额会说话 / Chickens & Rabbits · Assume First, Let the Gap Speak | `math/arithmetic/chicken-rabbit/#step2` |

### 圆的认识 · 圆规、半径与 π / The Circle · Compass, Radius and π

`math/geometry/circle-intro/` · lesson

| 概念 | 深链 |
| --- | --- |
| 圆的认识 · 圆规、半径与 π / The Circle · Compass, Radius and π | `math/geometry/circle-intro/#step3` |

### 时钟与角度 · 两根针的赛跑 / Clocks & Angles · A Race Between Two Hands

`math/geometry/clock-angles/` · lesson

| 概念 | 深链 |
| --- | --- |
| 时钟与角度 · 两根针的赛跑 / Clocks & Angles · A Race Between Two Hands | `math/geometry/clock-angles/#step1` |

### 决策树算法：信息增益怎么算，例题与图解 / Decision Tree Algorithm: Entropy, Information Gain, Example

`computing/ml/decision-trees/` · lesson

| 概念 | 深链 |
| --- | --- |
| 决策树与信息增益 / Decision trees & information gain | `computing/ml/decision-trees/#step1` |

### 词向量 · 把词摆成地图 / Word Embeddings · Words as a Map

`computing/ml/embeddings/` · lesson

| 概念 | 深链 |
| --- | --- |
| 词向量 / Word embeddings | `computing/ml/embeddings/#step1` |

### 浮与沉 · 排开的水托住了谁 / Float & Sink · What the Displaced Water Holds Up

`physics/matter/float-sink/` · lesson

| 概念 | 深链 |
| --- | --- |
| 浮与沉 · 排开的水托住了谁 / Float & Sink · What the Displaced Water Holds Up | `physics/matter/float-sink/#step1` |

### 不等式 · 天平倾斜，答案是一整段 / Inequalities · A Tilted Scale Has a Whole Range of Answers

`math/algebra/inequalities/` · lesson

| 概念 | 深链 |
| --- | --- |
| 不等式 · 天平倾斜，答案是一整段 / Inequalities · A Tilted Scale Has a Whole Range of Answers | `math/algebra/inequalities/#step3` |

### 间隔与植树 · 段数和点数差一 / Intervals & Fences · Gaps and Posts Differ by One

`math/arithmetic/intervals-fences/` · lesson

| 概念 | 深链 |
| --- | --- |
| 间隔与植树 · 段数和点数差一 / Intervals & Fences · Gaps and Posts Differ by One | `math/arithmetic/intervals-fences/#step2` |

### 反比例函数：什么是成反比，公式 y = k/x、图像和例题 / Inversely Proportional: Meaning, Formula and Examples

`math/algebra/inverse-proportion/` · lesson

| 概念 | 深链 |
| --- | --- |
| 反比例函数 · 此消彼长 / Inverse Proportion · One Up, One Down | `math/algebra/inverse-proportion/#step2` |

### 大语言模型如何逐词生成 / How an LLM Writes Word by Word

`computing/ml/llm-sampling/` · lesson

| 概念 | 深链 |
| --- | --- |
| 大语言模型的逐词采样 / LLM next-word sampling | `computing/ml/llm-sampling/#step1` |

### 磁铁 · 铁屑显出看不见的线 / Magnets · Iron Filings Reveal Unseen Lines

`physics/electromagnetism/magnets/` · lesson

| 概念 | 深链 |
| --- | --- |
| 磁铁 · 铁屑显出看不见的线 / Magnets · Iron Filings Reveal Unseen Lines | `physics/electromagnetism/magnets/#step2` |

### 平均数、中位数、众数之争 · 三个“平均”三个故事 / Mean, Median, Mode · Three “Averages”, Three Stories

`probability/statistics/mean-median-mode/` · lesson

| 概念 | 深链 |
| --- | --- |
| 平均数、中位数、众数之争 · 三个“平均”三个故事 / Mean, Median, Mode · Three “Averages”, Three Stories | `probability/statistics/mean-median-mode/#step1` |

### 月相变化图解：八种月相的名称、顺序、时间和成因 / Moon Phases: The 8 Phases in Order, Names and Causes

`earth/astronomy/moon-phases/` · lesson

| 概念 | 深链 |
| --- | --- |
| 月相 · 从地球看被照亮的那一半 / Moon Phases · The Lit Half, Seen from Earth | `earth/astronomy/moon-phases/#step1` |

### 过拟合 / Overfitting

`computing/ml/overfitting/` · lesson

| 概念 | 深链 |
| --- | --- |
| 过拟合与偏差-方差 / Overfitting & bias-variance | `computing/ml/overfitting/#step1` |

### PageRank · 随机冲浪者最后停在哪 / PageRank · Where the Random Surfer Ends Up

`computing/algorithms/pagerank/` · lesson

| 概念 | 深链 |
| --- | --- |
| PageRank / PageRank | `computing/algorithms/pagerank/#step2` |

### 位值与计数器 · 满十进一 / Place Value & the Counting Frame · Ten Makes One

`math/arithmetic/place-value/` · lesson

| 概念 | 深链 |
| --- | --- |
| 位值与计数器 · 满十进一 / Place Value & the Counting Frame · Ten Makes One | `math/arithmetic/place-value/#step2` |

### 多边形内角和公式：(n − 2) × 180°，推导、例题与角度表 / Interior Angles of a Polygon: Sum Formula, Table, Examples

`math/geometry/polygon-angles/` · lesson

| 概念 | 深链 |
| --- | --- |
| 多边形内角和 · 撕下来拼一拼 / Polygon Angle Sums · Tear and Rearrange | `math/geometry/polygon-angles/#step2` |

### 概率与频率 · 转得越多，越贴近概率 / Probability & Frequency · The More Spins, the Closer to the Probability

`probability/basics/probability-frequency/` · lesson

| 概念 | 深链 |
| --- | --- |
| 概率模型 / Probability models | `probability/basics/probability-frequency/#step1` |
| 概率与频率 · 大数定律 / Probability & frequency · the law of large numbers | `probability/basics/probability-frequency/#step1` |

### 实数与数轴 · √2 落在哪一点 / Real Numbers & the Number Line · Where √2 Lands

`math/arithmetic/real-number-line/` · lesson

| 概念 | 深链 |
| --- | --- |
| 实数与数轴 · √2 落在哪一点 / Real Numbers & the Number Line · Where √2 Lands | `math/arithmetic/real-number-line/#step2` |

### 递归与分治 · 把大问题劈成小问题 / Recursion and Divide-and-Conquer · Splitting a Big Problem Into Small Ones

`computing/algorithms/recursion-divide/` · lesson

| 概念 | 深链 |
| --- | --- |
| 递归与分治 / Recursion & divide-and-conquer | `computing/algorithms/recursion-divide/#step2` |

### 相似与缩放 · 长度、面积、体积各变几倍 / Similarity & Scaling · Lengths, Areas and Volumes Each Change Differently

`math/geometry/similarity-scaling/` · lesson

| 概念 | 深链 |
| --- | --- |
| 相似与缩放 · 长度、面积、体积各变几倍 / Similarity & Scaling · Lengths, Areas and Volumes Each Change Differently | `math/geometry/similarity-scaling/#step2` |

### 简单电路 · 电流要走一圈 / Simple Circuits · Current Must Go Round

`physics/circuits/simple-circuits/` · lesson

| 概念 | 深链 |
| --- | --- |
| 简单电路 · 电流要走一圈 / Simple Circuits · Current Must Go Round | `physics/circuits/simple-circuits/#step3` |

### 二元一次方程组 · 两条直线的交点 / Simultaneous Equations · Where Two Lines Meet

`math/algebra/simultaneous-equations/` · lesson

| 概念 | 深链 |
| --- | --- |
| 二元一次方程组 · 两条直线的交点 / Simultaneous Equations · Where Two Lines Meet | `math/algebra/simultaneous-equations/#step4` |

### 声音从振动来 · 米粒会跳的鼓 / Sound from Vibration · A Drum with Jumping Rice

`physics/waves/sound-vibration/` · lesson

| 概念 | 深链 |
| --- | --- |
| 声音从振动来 · 米粒会跳的鼓 / Sound from Vibration · A Drum with Jumping Rice | `physics/waves/sound-vibration/#step2` |

### 三视图 · 三张影子拼回立体 / Three Views · Three Shadows Rebuild a Solid

`math/geometry/three-views/` · lesson

| 概念 | 深链 |
| --- | --- |
| 三视图 · 三张影子拼回立体 / Three Views · Three Shadows Rebuild a Solid | `math/geometry/three-views/#step3` |

### 水循环：蒸发、凝结、降水、径流的过程和顺序 / The Water Cycle: Steps in Order, From Evaporation to Runoff

`earth/climate/water-cycle/` · lesson

| 概念 | 深链 |
| --- | --- |
| 水的循环 · 一滴水的旅行 / The Water Cycle · One Drop's Journey | `earth/climate/water-cycle/#step4` |

### 小波 · 让窗口随频率伸缩 / Wavelets · Windows That Stretch With Frequency

`signal/transforms/wavelets/` · lesson

| 概念 | 深链 |
| --- | --- |
| 小波与时频分析 / Wavelets & time-frequency analysis | `signal/transforms/wavelets/#step2` |

### 哈希 · 把任意输入压成固定指纹 / Hashing · Squeezing Any Input Into a Fixed Fingerprint

`computing/algorithms/hashing/` · lesson

| 概念 | 深链 |
| --- | --- |
| 哈希 / Hashing | `computing/algorithms/hashing/#step0` |

### 极限与 ε–δ · 你说多近，我就能多近 / Limits and ε–δ · Name How Close, and I Can Get That Close

`math/calculus/limits-epsilon/` · lesson

| 概念 | 深链 |
| --- | --- |
| 极限与 ε–δ 定义 / Limits & the ε–δ definition | `math/calculus/limits-epsilon/#step1` |

### 大气环流与季风 · 风从哪里来 / Atmospheric Circulation & Monsoons · Where Winds Come From

`earth/climate/atmospheric-circulation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 大气环流与季风 / Atmospheric circulation & monsoons | `earth/climate/atmospheric-circulation/#step2` |

### 维克里拍卖（第二价格拍卖）：为什么报真实价格最划算 / Vickrey Auction Explained: Second-Price vs First-Price Bids

`math/applied/auction-basics/` · lesson

| 概念 | 深链 |
| --- | --- |
| 拍卖：报价与真话 / Auctions: bidding and telling the truth | `math/applied/auction-basics/#step2` |

### 二项分布到正态 · 钉板上长出的钟形 / Binomial to Normal · The Bell Curve Growing on a Pegboard

`probability/basics/binomial-normal/` · lesson

| 概念 | 深链 |
| --- | --- |
| 二项分布到正态 / Binomial to normal | `probability/basics/binomial-normal/#step3` |

### 黑体辐射：普朗克定律、维恩位移定律与辐射曲线 / Blackbody Radiation: Planck’s Law, Wien’s Law and the Curve

`physics/modern/blackbody-radiation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 黑体辐射 / Blackbody radiation | `physics/modern/blackbody-radiation/#step5` |

### 碳循环 · 大气里的碳去了哪里 / The Carbon Cycle · Where the Atmosphere’s Carbon Goes

`earth/climate/carbon-cycle/` · lesson

| 概念 | 深链 |
| --- | --- |
| 碳循环 / The carbon cycle | `earth/climate/carbon-cycle/#step2` |

### 卡诺循环 · 热机的效率上限 / The Carnot Cycle · The Ceiling on Heat-Engine Efficiency

`physics/thermal/carnot-cycle/` · lesson

| 概念 | 深链 |
| --- | --- |
| 卡诺循环 / The Carnot cycle | `physics/thermal/carnot-cycle/#step4` |

### 混沌与三体 · 初始差一丝，结果天壤 / Chaos and the Three-Body Problem · Tiny Differences, Huge Outcomes

`physics/mechanics/chaos-threebody/` · lesson

| 概念 | 深链 |
| --- | --- |
| 混沌与三体 / Chaos and the three-body problem | `physics/mechanics/chaos-threebody/#step3` |

### 卷积神经网络的特征图 · 小窗口怎样“看”图 / CNN Feature Maps · How a Small Window “Sees” an Image

`computing/ml/cnn-feature-maps/` · lesson

| 概念 | 深链 |
| --- | --- |
| CNN 特征图 / CNN feature maps | `computing/ml/cnn-feature-maps/#step0` |

### 复利与贴现 · 时间是钱的形状 / Compound Interest & Discounting · Time Is the Shape of Money

`investment/rates/compound-interest/` · lesson

| 概念 | 深链 |
| --- | --- |
| 复利与贴现 / Compound interest & discounting | `investment/rates/compound-interest/#step1` |

### 排列与组合 · 数清楚有多少种 / Permutations & Combinations · Counting How Many Ways

`probability/basics/counting-permutations/` · lesson

| 概念 | 深链 |
| --- | --- |
| 排列与组合 / Permutations & combinations | `probability/basics/counting-permutations/#step3` |

### 双缝实验 · 一颗一颗的粒子，也走出干涉条纹 / The Double-Slit Experiment · Single Particles Still Build Fringes

`physics/modern/double-slit/` · lesson

| 概念 | 深链 |
| --- | --- |
| 双缝实验 / The double-slit experiment | `physics/modern/double-slit/#step2` |

### 期望 · 彩票、骰子、保险放在同一台秤上 / Expected Value · Lotteries, Dice and Insurance on One Scale

`probability/basics/expected-value/` · lesson

| 概念 | 深链 |
| --- | --- |
| 期望 / Expected value | `probability/basics/expected-value/#step1` |

### 外部性与庇古税 · 账记在谁头上 / Externalities and Pigouvian Taxes · Who Pays the Bill

`math/applied/externalities/` · lesson

| 概念 | 深链 |
| --- | --- |
| 外部性与庇古税 / Externalities and Pigouvian taxes | `math/applied/externalities/#step3` |

### 近视为什么戴凹透镜？近视、远视、老花的原理与度数 / Myopia, Hyperopia and Presbyopia: How Glasses Correct Sight

`physics/optics/eye-vision/` · lesson

| 概念 | 深链 |
| --- | --- |
| 眼睛与眼镜 / The eye and glasses | `physics/optics/eye-vision/#step2` |

### 引力透镜 · 宇宙里的凸透镜 / Gravitational Lensing · A Cosmic Convex Lens

`earth/astronomy/gravitational-lensing/` · lesson

| 概念 | 深链 |
| --- | --- |
| 引力透镜 / Gravitational lensing | `earth/astronomy/gravitational-lensing/#step2` |

### 万有引力与轨道 · 横着扔出去，会落下、绕圈还是飞走 / Gravity and Orbits · Throw It Sideways: Fall, Circle or Escape

`earth/astronomy/gravity-orbits/` · lesson

| 概念 | 深链 |
| --- | --- |
| 万有引力与轨道 / Gravity and orbits | `earth/astronomy/gravity-orbits/#step4` |

### 假设检验与 p 值 · 法庭模型判硬币冤不冤 / Hypothesis Testing & p-Values · A Courtroom for a Coin

`probability/inference/hypothesis-testing/` · lesson

| 概念 | 深链 |
| --- | --- |
| 假设检验与 p 值 / Hypothesis testing & p-values | `probability/inference/hypothesis-testing/#step0` |

### 马尔可夫链：转移矩阵、稳态分布和例子 / Markov Chains Explained: Transition Matrix, Steady State, Examples

`probability/stochastic/markov-chains/` · lesson

| 概念 | 深链 |
| --- | --- |
| 马尔可夫链 / Markov chains | `probability/stochastic/markov-chains/#step3` |

### 机械能守恒 · 过山车的能量账本 / Conservation of Mechanical Energy · The Roller Coaster’s Energy Ledger

`physics/mechanics/mechanical-energy/` · lesson

| 概念 | 深链 |
| --- | --- |
| 机械能守恒 / Conservation of mechanical energy | `physics/mechanics/mechanical-energy/#step1` |

### 牛顿运动定律 · F = ma 是调出来的 / Newton’s Laws of Motion · F = ma, Tuned by Hand

`physics/mechanics/newton-laws/` · lesson

| 概念 | 深链 |
| --- | --- |
| 牛顿运动定律 / Newton’s Laws of Motion | `physics/mechanics/newton-laws/#step2` |

### 牛顿法求根 · 沿切线一刀跳向零点 / Newton’s Method · Leap to the Root Along a Tangent

`math/calculus/newton-method/` · lesson

| 概念 | 深链 |
| --- | --- |
| 牛顿法求根 / Newton’s Method for Roots | `math/calculus/newton-method/#step2` |

### 微分方程相图 · 捕食者与猎物的回路 / ODE Phase Portraits · Predators and Prey in a Loop

`math/calculus/ode-phase-portraits/` · lesson

| 概念 | 深链 |
| --- | --- |
| 微分方程相图 / ODE Phase Portraits | `math/calculus/ode-phase-portraits/#step2` |

### 欧姆定律 · 电流是调出来的 / Ohm’s Law · Current You Tune by Hand

`physics/circuits/ohms-law/` · lesson

| 概念 | 深链 |
| --- | --- |
| 欧姆定律 / Ohm’s Law | `physics/circuits/ohms-law/#step0` |

### 泊松过程：定义、公式和算例 / Poisson Process: Definition, Formulas and Worked Examples

`probability/stochastic/poisson-process/` · lesson

| 概念 | 深链 |
| --- | --- |
| 泊松过程 / The Poisson Process | `probability/stochastic/poisson-process/#step2` |

### 囚徒困境与演化博弈 · 合作怎样活下来 / The Prisoner’s Dilemma & Evolutionary Games · How Cooperation Survives

`math/applied/prisoners-dilemma/` · lesson

| 概念 | 深链 |
| --- | --- |
| 囚徒困境与演化博弈 / The Prisoner’s Dilemma & Evolutionary Games | `math/applied/prisoners-dilemma/#step3` |

### 抛体与圆周 · 一直在掉，但总掉不到地上 / Projectiles & Circular Motion · Always Falling, Never Landing

`physics/mechanics/projectile-circular/` · lesson

| 概念 | 深链 |
| --- | --- |
| 抛体与圆周 / Projectiles & Circular Motion | `physics/mechanics/projectile-circular/#step4` |

### 量子隧穿 · 穿墙的是概率，不是子弹 / Quantum Tunnelling · What Passes Through the Wall Is a Probability

`physics/modern/quantum-tunneling/` · lesson

| 概念 | 深链 |
| --- | --- |
| 量子隧穿 / Quantum Tunnelling | `physics/modern/quantum-tunneling/#step1` |

### 回归与相关 · 散点云里拉一条最贴的线 / Regression & Correlation · The Best Line Through a Cloud

`probability/statistics/regression-correlation/` · lesson

| 概念 | 深链 |
| --- | --- |
| 回归与相关 / Regression & Correlation | `probability/statistics/regression-correlation/#step1` |

### 狭义相对论：时间膨胀、同时性与双生子悖论 / Special Relativity and Time Dilation, Explained Visually

`physics/modern/relativity/` · lesson

| 概念 | 深链 |
| --- | --- |
| 狭义相对论 / Special Relativity | `physics/modern/relativity/#step1` |

### 风险池化与保险 · 一万人各摊一点 / Risk Pooling & Insurance · Ten Thousand People Each Chip In

`probability/stochastic/risk-pooling/` · lesson

| 概念 | 深链 |
| --- | --- |
| 风险池化与保险 / Risk Pooling & Insurance | `probability/stochastic/risk-pooling/#step1` |

### RSA 公钥加密 · 乘起来容易，拆开来难 / RSA Public-Key Encryption · Easy to Multiply, Hard to Split

`computing/systems/rsa-encryption/` · lesson

| 概念 | 深链 |
| --- | --- |
| RSA 公钥加密 / RSA Public-Key Encryption | `computing/systems/rsa-encryption/#step3` |

### 地震波：P 波、S 波、面波（L 波）和地核影区 / Seismic Waves: P, S and L Waves, and What They Reveal

`earth/geo/seismic-waves/` · lesson

| 概念 | 深链 |
| --- | --- |
| 地震波探地心 / Seismic Waves Probing the Earth’s Core | `earth/geo/seismic-waves/#step3` |

### 数列与求和 · 叠砖与棋盘麦粒 / Sequences & Series · Stacked Bricks and Chessboard Grains

`math/algebra/sequences-series/` · lesson

| 概念 | 深链 |
| --- | --- |
| 数列与求和 / Sequences & Series | `math/algebra/sequences-series/#step1` |

### 串联与并联 · 电流的分与合 / Series & Parallel · Splitting and Merging Current

`physics/circuits/series-parallel/` · lesson

| 概念 | 深链 |
| --- | --- |
| 串联与并联 / Series & Parallel Circuits | `physics/circuits/series-parallel/#step2` |

### 最短路 · 从起点像洪水一样漫开 / Shortest Path · Flooding Out From the Start

`computing/algorithms/shortest-path/` · lesson

| 概念 | 深链 |
| --- | --- |
| 最短路（迪杰斯特拉） / Shortest Path (Dijkstra) | `computing/algorithms/shortest-path/#step1` |

### 立体几何 · 转一转，再切一刀 / Solid Geometry · Turn It, Then Cut It

`math/geometry/solid-geometry/` · lesson

| 概念 | 深链 |
| --- | --- |
| 立体几何 / Solid Geometry | `math/geometry/solid-geometry/#step2` |

### 声波是什么？声音的频率、波长、声速、响度和音色 / What Is a Sound Wave? Frequency, Wavelength, Speed, Loudness

`physics/waves/sound-waves/` · lesson

| 概念 | 深链 |
| --- | --- |
| 声音是波 / Sound Is a Wave | `physics/waves/sound-waves/#step1` |

### 泰勒级数（泰勒展开）：公式、常用展开式与误差 / Taylor Series Formula: Examples, Common Series and Error

`math/calculus/taylor-series/` · lesson

| 概念 | 深链 |
| --- | --- |
| 泰勒级数 / Taylor Series | `math/calculus/taylor-series/#step2` |

### 向量 · 有方向的量 / Vectors · Quantities With a Direction

`math/linear-algebra/vectors/` · lesson

| 概念 | 深链 |
| --- | --- |
| 向量与线性变换 / Vectors & linear maps | `math/linear-algebra/vectors/#step0` |

### 股票与债券 · 买到的到底是什么 / Stocks & Bonds · What Do You Actually Buy

`investment/basics/stocks-bonds/` · lesson

| 概念 | 深链 |
| --- | --- |
| 股票与债券 · 所有权与债权 / Stocks & bonds · ownership vs lending | `investment/basics/stocks-bonds/#step5` |

### 风险与回报 · 为什么风险大承诺回报高 / Risk & Return · Why Do Riskier Things Usually Promise More

`investment/basics/risk-return/` · lesson

| 概念 | 深链 |
| --- | --- |
| 风险与回报 · 风险溢价 / Risk & return · the risk premium | `investment/basics/risk-return/#step3` |

### 分散投资 · 为什么不把鸡蛋放一个篮子里 / Diversification · Why Not Put All Eggs in One Basket

`investment/basics/diversification/` · lesson

| 概念 | 深链 |
| --- | --- |
| 分散投资 · 相关性决定波动 / Diversification · correlation sets the wobble | `investment/basics/diversification/#step1` |

### 费率与复利 · 1% 的费率怎么吃掉回报 / Fees & Compounding · How Does a 1% Fee Eat Returns

`investment/rates/fees-compounding/` · lesson

| 概念 | 深链 |
| --- | --- |
| 费率与复利 · 1% 吃掉多少 / Fees & compounding · what 1% really costs | `investment/rates/fees-compounding/#step1` |

### 利率与债券 · 利率升为什么债价跌 / Interest Rates & Bonds · Why Do Bond Prices Fall When Rates Rise

`investment/rates/interest-rates-bonds/` · lesson

| 概念 | 深链 |
| --- | --- |
| 利率与债券价格 · 利率升，债价跌 / Interest rates & bond prices · rates up, prices down | `investment/rates/interest-rates-bonds/#step3` |

### 圣母百花大教堂的穹顶是怎么建成的？ / How Was Brunelleschi's Dome Built?

`arts/architecture/how-brunelleschis-dome-was-built/` · essay

| 概念 | 深链 |
| --- | --- |
| 自己站住的圆圈：不用拱架砌穹顶 / Rings that hold themselves: building a dome without centring | `arts/architecture/how-brunelleschis-dome-was-built/#ch3` |
| 鱼骨纹砌法 / Herringbone brickwork in domes | `arts/architecture/how-brunelleschis-dome-was-built/#ch5` |
| 双层穹顶 / Double-shell domes | `arts/architecture/how-brunelleschis-dome-was-built/#ch6` |
| 穹顶的环向力 / Hoop force in a dome | `arts/architecture/how-brunelleschis-dome-was-built/#ch7` |
| 佛罗伦萨穹顶的未解问题（2026） / Open questions about Florence's dome (2026) | `arts/architecture/how-brunelleschis-dome-was-built/#ch10` |

### 音乐厅的声音为什么好听？混响、侧墙和鞋盒 / Why Do Concert Halls Sound Good? Reverberation and Side Walls

`arts/architecture/why-concert-halls-sound-good/` · essay

| 概念 | 深链 |
| --- | --- |
| 直达声与早期反射 / Direct sound and early reflections | `arts/architecture/why-concert-halls-sound-good/#ch1` |
| 混响时间与赛宾公式 / Reverberation time and Sabine's formula | `arts/architecture/why-concert-halls-sound-good/#ch3` |
| 赛宾公式在哪里失灵 / Where Sabine's formula fails | `arts/architecture/why-concert-halls-sound-good/#ch3` |
| 侧向反射与宽阔感 / Side reflections and spaciousness | `arts/architecture/why-concert-halls-sound-good/#ch6` |
| 怎么测哪个厅好听 / Testing which hall people prefer | `arts/architecture/why-concert-halls-sound-good/#ch7` |
| 观众和座椅的吸声 / How audience and seats absorb sound | `arts/architecture/why-concert-halls-sound-good/#ch8` |
| 前沿：音乐厅声学还在争什么 / Frontier: what hall acousticians still debate | `arts/architecture/why-concert-halls-sound-good/#ch10` |

### 什么颜色加什么颜色等于紫色、棕色？ / What Colors Make Brown or Purple?

`arts/colour/how-paint-colours-mix/` · essay

| 概念 | 深链 |
| --- | --- |
| 颜料混合的库贝尔卡–蒙克理论 / Kubelka–Munk theory of paint mixing | `arts/colour/how-paint-colours-mix/#ch2` |
| 紫色怎么调：要偏蓝的红 / Mixing purple: it takes a bluish red | `arts/colour/how-paint-colours-mix/#ch3` |
| 棕色是暗下去的橙色 / Brown is dark orange | `arts/colour/how-paint-colours-mix/#ch4` |
| 着色力与加白加黑的色偏 / Tinting strength | `arts/colour/how-paint-colours-mix/#ch6` |
| 三种颜料能调出多少颜色 / How far three paints reach | `arts/colour/how-paint-colours-mix/#ch8` |
| 颜料的遮盖力与罩染 / Hiding power and glazes | `arts/colour/how-paint-colours-mix/#ch9` |
| 混色研究的前沿 / Open questions about mixing paint | `arts/colour/how-paint-colours-mix/#ch10` |

### 颜色到底是什么 / What Colour Is

`arts/colour/what-colour-is/` · essay

| 概念 | 深链 |
| --- | --- |
| 三种视锥，三个数：三色视觉与色盲 / Three cones, three numbers: trichromacy and colour blindness | `arts/colour/what-colour-is/#ch1` |
| 色度图与颜色空间：品红为什么不在彩虹里 / The chromaticity diagram and colour spaces: why magenta is not in the rainbow | `arts/colour/what-colour-is/#ch2` |
| 加色混合与减色混合：灯越加越亮，墨越叠越暗 / Additive and subtractive mixing: lights add up, inks multiply down | `arts/colour/what-colour-is/#ch3` |
| 设备色域：sRGB、P3、Rec. 2020 和 RGB 到 XYZ 的矩阵 / Device gamuts: sRGB, P3, Rec. 2020 and the RGB-to-XYZ matrix | `arts/colour/what-colour-is/#ch4` |
| 伽马与感知亮度：为什么一半亮的灰只反射 18% / Gamma and perceived lightness: why mid-grey reflects only 18 percent | `arts/colour/what-colour-is/#ch5` |
| 色温与色彩恒常：同一条裙子为什么有两种颜色 / Colour temperature and colour constancy: why one dress has two colours | `arts/colour/what-colour-is/#ch6` |
| 颜料色与结构色：吸收，还是干涉 / Pigment and structural colour: absorption or interference | `arts/colour/what-colour-is/#ch7` |
| 颜色的前沿：量子点、色觉基因治疗与新颜色 / The colour frontier: quantum dots, gene therapy for colour vision and a new colour | `arts/colour/what-colour-is/#ch8` |

### 针织和梭织有什么区别？T 恤为什么能拉长 / Knitting vs Weaving: Why T-Shirts Stretch and Jeans Don't

`arts/craft/how-knitting-and-weaving-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 平纹、斜纹、缎纹 / Plain weave, twill and satin | `arts/craft/how-knitting-and-weaving-work/#ch3` |
| 斜裁：布斜着拉会变长 / Bias: why cloth stretches diagonally | `arts/craft/how-knitting-and-weaving-work/#ch4` |
| 线圈的弹性：弯而不伸 / Knit stretch: loops bend, yarn does not | `arts/craft/how-knitting-and-weaving-work/#ch6` |
| 脱丝：线圈一个接一个松开 / Runs and ladders in knits | `arts/craft/how-knitting-and-weaving-work/#ch7` |
| 汗布卷边 / Why jersey curls at the edges | `arts/craft/how-knitting-and-weaving-work/#ch8` |
| 提花：从综框到打孔卡 / Pattern control: from shafts to punched cards | `arts/craft/how-knitting-and-weaving-work/#ch9` |
| 织物研究的前沿 / Open questions about textiles | `arts/craft/how-knitting-and-weaving-work/#ch11` |

### 瓷器是怎么烧成的？陶和瓷有什么区别？ / How Is Porcelain Made, and How Is It Different from Pottery?

`arts/craft/how-porcelain-is-made/` · essay

| 概念 | 深链 |
| --- | --- |
| 高岭石脱羟基：泥不再是泥 / Kaolinite dehydroxylation: when clay stops being mud | `arts/craft/how-porcelain-is-made/#ch4` |
| 玻璃化：长石熔成玻璃填满孔 / Vitrification: feldspar glass fills the pores | `arts/craft/how-porcelain-is-made/#ch5` |
| 烧成收缩：为什么烧完小一圈 / Firing shrinkage | `arts/craft/how-porcelain-is-made/#ch6` |
| 瓷为什么透光 / Why porcelain is translucent | `arts/craft/how-porcelain-is-made/#ch7` |
| 釉与坯的膨胀差：开片 / Glaze fit and crazing | `arts/craft/how-porcelain-is-made/#ch8` |
| 窑里的空气与釉色：青瓷、铜红、青花 / Kiln air and glaze colour | `arts/craft/how-porcelain-is-made/#ch9` |
| 瓷器研究的前沿 / Open questions about porcelain | `arts/craft/how-porcelain-is-made/#ch12` |

### 动画的原理：静止的画为什么会动得像活的 / How Does Animation Work? The 12 Principles, Tried Out

`arts/film/how-animation-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 动画十二法则 / The 12 principles of animation | `arts/film/how-animation-works/#ch2` |
| 动画的时间与间距 / Timing and spacing in animation | `arts/film/how-animation-works/#ch3` |
| 压扁与拉长 / Squash and stretch | `arts/film/how-animation-works/#ch4` |
| 跟随与重叠动作 / Follow through and overlapping action | `arts/film/how-animation-works/#ch6` |
| 关键画与中间画 / Keyframes and in-betweening | `arts/film/how-animation-works/#ch7` |
| 定格动画、手绘、三维和动作捕捉 / Stop motion, hand-drawn, 3D and motion capture | `arts/film/how-animation-works/#ch9` |
| 机器画中间画的前沿 / Open questions about AI in animation | `arts/film/how-animation-works/#ch10` |

### 蒙太奇是什么：剪辑为什么看着不跳 / Types of Cuts and the Kuleshov Effect: How Film Editing Works

`arts/film/how-film-editing-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 似动与闪烁融合 / Apparent motion and flicker fusion | `arts/film/how-film-editing-works/#ch1` |
| 连贯剪辑与切的种类 / Continuity editing and types of cuts | `arts/film/how-film-editing-works/#ch3` |
| 180 度轴线 / The 180-degree rule | `arts/film/how-film-editing-works/#ch4` |
| 剪辑盲与变化盲 / Edit blindness and change blindness | `arts/film/how-film-editing-works/#ch7` |
| 蒙太奇与库里肖夫效应 / Montage and the Kuleshov effect | `arts/film/how-film-editing-works/#ch8` |
| 平均镜头长度 / Average shot length | `arts/film/how-film-editing-works/#ch9` |
| 剪辑的前沿 / Open questions about film editing | `arts/film/how-film-editing-works/#ch10` |

### 绿幕抠图的原理：为什么是绿色，头发丝怎么办 / How Does Green Screen Work, and Why Is It Green?

`arts/film/how-green-screen-works/` · essay

| 概念 | 深链 |
| --- | --- |
| Alpha 与图像合成 / Alpha and compositing | `arts/film/how-green-screen-works/#ch2` |
| 绿幕与色差抠像 / Chroma key and colour difference | `arts/film/how-green-screen-works/#ch3` |
| 溢色 / Green spill | `arts/film/how-green-screen-works/#ch5` |
| 活动遮罩 / Travelling matte | `arts/film/how-green-screen-works/#ch7` |
| 两面墙抠像 / Triangulation matting | `arts/film/how-green-screen-works/#ch8` |
| 抠像的前沿 / Open questions about keying | `arts/film/how-green-screen-works/#ch10` |

### 乐器发声原理：琴弦、笛子和鼓怎么发出声音 / How Do Instruments Make Sound? Strings, Pipes and Drums

`arts/music/how-instruments-make-sound/` · essay

| 概念 | 深链 |
| --- | --- |
| 琴身怎样把弦的振动变成声音 / How a body turns string vibration into sound | `arts/music/how-instruments-make-sound/#ch2` |
| 拨弦与绕圈算法 / Plucked strings and the Karplus–Strong loop | `arts/music/how-instruments-make-sound/#ch3` |
| 钢琴的发声原理 / How a piano makes sound | `arts/music/how-instruments-make-sound/#ch4` |
| 笛子的发声原理 / How a flute makes sound | `arts/music/how-instruments-make-sound/#ch5` |
| 开管与闭管 / Open and closed pipes | `arts/music/how-instruments-make-sound/#ch6` |
| 鼓皮的振动方式 / How a drumhead vibrates | `arts/music/how-instruments-make-sound/#ch8` |
| 起音与认出乐器 / The attack and recognising instruments | `arts/music/how-instruments-make-sound/#ch9` |
| 前沿：用算法造乐器 / Frontier: building instruments by algorithm | `arts/music/how-instruments-make-sound/#ch10` |

### 黑胶唱片原理：唱片为什么能发出声音？ / How Do Vinyl Records Work? One Groove, a Whole Band

`arts/music/how-vinyl-records-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 沟槽调制：一条沟存下所有声音 / Groove modulation: all the sound in one groove | `arts/music/how-vinyl-records-work/#ch2` |
| 45/45 立体声沟槽 / The 45/45 stereo groove | `arts/music/how-vinyl-records-work/#ch3` |
| 等角速度与内圈失真 / Constant angular velocity and inner-groove distortion | `arts/music/how-vinyl-records-work/#ch5` |
| RIAA 均衡曲线 / RIAA equalisation | `arts/music/how-vinyl-records-work/#ch6` |
| 唱片的压制与偏心 / Record pressing and off-centre records | `arts/music/how-vinyl-records-work/#ch8` |
| 黑胶与数字的比较 / Vinyl versus digital | `arts/music/how-vinyl-records-work/#ch9` |
| 前沿：黑胶还在变什么（2026） / Frontier: what is changing in vinyl (2026) | `arts/music/how-vinyl-records-work/#ch10` |

### 为什么有些音放在一起好听 / Why Some Notes Sound Good Together

`arts/music/why-notes-sound-good-together/` · essay

| 概念 | 深链 |
| --- | --- |
| 泛音与音色 / Harmonics and timbre | `arts/music/why-notes-sound-good-together/#ch1` |
| 简单整数比与重合的泛音 / Simple ratios share harmonics | `arts/music/why-notes-sound-good-together/#ch2` |
| 拍与粗糙度 / Beats and roughness | `arts/music/why-notes-sound-good-together/#ch3` |
| 不协和曲线 / The dissonance curve | `arts/music/why-notes-sound-good-together/#ch4` |
| 音色决定哪些音程平滑 / Timbre decides which intervals are smooth | `arts/music/why-notes-sound-good-together/#ch5` |
| 五度相生律与毕达哥拉斯音差 / Pythagorean tuning and the comma | `arts/music/why-notes-sound-good-together/#ch6` |
| 为什么一个八度是十二个音 / Why twelve notes to the octave | `arts/music/why-notes-sound-good-together/#ch7` |
| 十二平均律与纯律 / Equal temperament and just intonation | `arts/music/why-notes-sound-good-together/#ch8` |
| 协和偏好与文化 / Consonance preference and culture | `arts/music/why-notes-sound-good-together/#ch9` |

### 节奏和节拍有什么区别：为什么听了想动 / Rhythm, Time Signatures and Syncopation: Why Music Makes Us Move

`arts/music/why-rhythm-moves-us/` · essay

| 概念 | 深链 |
| --- | --- |
| 节奏、节拍与拍号 / Rhythm, beat, metre and time signatures | `arts/music/why-rhythm-moves-us/#ch3` |
| 切分音与想动的感觉 / Syncopation and groove | `arts/music/why-rhythm-moves-us/#ch4` |
| 复节奏 / Polyrhythm | `arts/music/why-rhythm-moves-us/#ch5` |
| 摇摆比与微小时间差 / Swing ratio and microtiming | `arts/music/why-rhythm-moves-us/#ch6` |
| 跟拍子：预测与误差修正 / Tapping in time: prediction and error correction | `arts/music/why-rhythm-moves-us/#ch7` |
| 各地怎么数拍子 / How traditions count beats | `arts/music/why-rhythm-moves-us/#ch10` |
| 节奏的前沿，和怎么给一首歌数拍子 / Open questions about rhythm, and how to count a song | `arts/music/why-rhythm-moves-us/#ch11` |

### 悬念是怎么造出来的？剧透会毁掉故事吗 / What Makes a Story Suspenseful, and Do Spoilers Ruin It?

`arts/story/what-makes-a-story-suspenseful/` · essay

| 概念 | 深链 |
| --- | --- |
| 判断将要摆动多少 / Suspense as the variance of beliefs to come | `arts/story/what-makes-a-story-suspenseful/#ch2` |
| 惊讶：判断刚才动了多少 / Surprise as a jump in belief | `arts/story/what-makes-a-story-suspenseful/#ch1` |
| 估计是一个鞅，摆动的总账固定 / Beliefs as a martingale with a fixed budget | `arts/story/what-makes-a-story-suspenseful/#ch5` |
| 桌子底下的炸弹：观众知道，人物不知道 / The bomb under the table: dramatic irony | `arts/story/what-makes-a-story-suspenseful/#ch7` |
| 剧透实验 / Experiments on spoilers | `arts/story/what-makes-a-story-suspenseful/#ch6` |
| 悬念研究的前沿（2026） / The frontier of suspense research (2026) | `arts/story/what-makes-a-story-suspenseful/#ch10` |

### 相机是怎么拍出一张照片的？ / How Does a Camera Make a Picture?

`arts/visual/how-a-camera-makes-a-picture/` · essay

| 概念 | 深链 |
| --- | --- |
| 曝光三要素：光圈、快门、ISO 按档互换 / The exposure triangle: trading aperture, shutter and ISO in stops | `arts/visual/how-a-camera-makes-a-picture/#ch7` |
| 景深：多小的光斑算清楚 / Depth of field: how small a disc counts as sharp | `arts/visual/how-a-camera-makes-a-picture/#ch3` |
| 快门速度与运动模糊 / Shutter speed and motion blur | `arts/visual/how-a-camera-makes-a-picture/#ch4` |
| ISO 是放大，不是更敏感 / ISO is gain, not sensitivity | `arts/visual/how-a-camera-makes-a-picture/#ch6` |
| 拜耳滤镜、去马赛克与白平衡 / Bayer filter, demosaicing and white balance | `arts/visual/how-a-camera-makes-a-picture/#ch8` |
| 计算摄影：连拍叠加与算出来的虚化 / Computational photography: merged bursts and synthetic blur | `arts/visual/how-a-camera-makes-a-picture/#ch9` |
| 照片还是不是记录：规则与前沿（2026） / When is a photo still a record: rules and the frontier (2026) | `arts/visual/how-a-camera-makes-a-picture/#ch10` |

### 名画造假是怎么被识破的？ / How Are Fake Paintings Caught?

`arts/visual/how-fake-paintings-are-caught/` · essay

| 概念 | 深链 |
| --- | --- |
| 梅赫伦的假维米尔 / Van Meegeren’s fake Vermeers | `arts/visual/how-fake-paintings-are-caught/#ch2` |
| 铅 210 测铅白 / Lead-210 dating of lead white | `arts/visual/how-fake-paintings-are-caught/#ch3` |
| “不早于”：断代的下限 / Terminus post quem | `arts/visual/how-fake-paintings-are-caught/#ch6` |
| 不该出现的颜料 / Anachronistic pigments | `arts/visual/how-fake-paintings-are-caught/#ch6` |
| 合起来判断是谁画的 / Attribution from combined evidence | `arts/visual/how-fake-paintings-are-caught/#ch8` |
| 临摹、印章与题跋 / Copies, seals and colophons | `arts/visual/how-fake-paintings-are-caught/#ch9` |
| AI 鉴画：还没有答案的（2026） / AI authentication: open questions (2026) | `arts/visual/how-fake-paintings-are-caught/#ch10` |

### 一张纸最多能对折几次：折纸里的数学 / How Many Times Can You Fold a Piece of Paper? The Math of Origami

`arts/visual/how-paper-folds/` · essay

| 概念 | 深链 |
| --- | --- |
| 对折的纸长极限 / The paper used up by folding in half | `arts/visual/how-paper-folds/#ch2` |
| 折痕：弯过头的纸 / Creases: paper bent past its limit | `arts/visual/how-paper-folds/#ch4` |
| 一个点能不能压平：川崎定理和前川定理 / Flat folding at a point: Kawasaki’s and Maekawa’s theorems | `arts/visual/how-paper-folds/#ch6` |
| 三浦折叠：一拉就开的地图 / The Miura fold: a sheet with one movement | `arts/visual/how-paper-folds/#ch7` |
| 折纸作图：折出 2 的立方根 / Origami constructions: folding the cube root of 2 | `arts/visual/how-paper-folds/#ch8` |
| 折叠的未解问题（2026） / Open questions about folding (2026) | `arts/visual/how-paper-folds/#ch10` |

### 一张平的画，为什么看着有远近？ / How Does Perspective Work?

`arts/visual/how-perspective-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 画面投影：隔着一扇窗，用一只眼看 / Projection onto a picture plane: one window, one eye | `arts/visual/how-perspective-works/#ch1` |
| 消失点与地平线：平行线为什么会相交 / Vanishing points and the horizon: why parallel lines meet | `arts/visual/how-perspective-works/#ch2` |
| 一点、两点、三点透视：同一种投影 / One-, two- and three-point perspective: one projection | `arts/visual/how-perspective-works/#ch3` |
| 长卷与平行画法：不用一个视点 / Handscrolls and parallel projection: no single viewpoint | `arts/visual/how-perspective-works/#ch5` |
| 焦距不改变透视，距离才改变：滑动变焦 / Distance, not focal length, sets perspective: the dolly zoom | `arts/visual/how-perspective-works/#ch6` |
| 大小恒常、透视错觉与歪像 / Size constancy, perspective illusions and anamorphosis | `arts/visual/how-perspective-works/#ch9` |
| 从图片倒推三维：前沿（2026） / From pictures back to three dimensions: the frontier (2026) | `arts/visual/how-perspective-works/#ch10` |

### 密铺：哪些图形能铺满地面，为什么只有 17 种花纹 / What Is a Tessellation? Which Shapes Tile, the 17 Patterns and the Tile That Never Repeats

`arts/visual/which-shapes-tile-a-floor/` · essay

| 概念 | 深链 |
| --- | --- |
| 密铺与 360° 条件 / Tessellation and the 360° condition | `arts/visual/which-shapes-tile-a-floor/#ch1` |
| 能密铺的五边形：15 个家族 / Pentagons that tile: 15 families | `arts/visual/which-shapes-tile-a-floor/#ch3` |
| 17 种墙纸花纹（平面对称群） / The 17 wallpaper groups | `arts/visual/which-shapes-tile-a-floor/#ch5` |
| 晶体学限制：重复花纹没有五重对称 / The crystallographic restriction | `arts/visual/which-shapes-tile-a-floor/#ch6` |
| 彭罗斯密铺 / Penrose tilings | `arts/visual/which-shapes-tile-a-floor/#ch7` |
| 准晶体与伊斯兰几何花纹 / Quasicrystals and girih patterns | `arts/visual/which-shapes-tile-a-floor/#ch8` |
| “帽子”：一块铺不出重复的砖 / The hat: an aperiodic monotile | `arts/visual/which-shapes-tile-a-floor/#ch9` |
| 前沿：密铺里没有解决的问题（2026 年 12 月） / Frontier: open tiling questions (December 2026) | `arts/visual/which-shapes-tile-a-floor/#ch10` |

### 细菌耐药性是怎么产生的 / How Antibiotic Resistance Works

`biology/cells/how-bacteria-beat-antibiotics/` · essay

| 概念 | 深链 |
| --- | --- |
| 细菌和病毒的区别 / Bacteria vs viruses: what is the difference? | `biology/cells/how-bacteria-beat-antibiotics/#ch1` |
| 卢里亚—德尔布吕克起伏实验 / The Luria–Delbrück fluctuation test | `biology/cells/how-bacteria-beat-antibiotics/#ch3` |
| 细菌的四类耐药机制 / Four ways bacteria resist antibiotics | `biology/cells/how-bacteria-beat-antibiotics/#ch4` |
| 质粒与基因的水平转移 / Plasmids and horizontal gene transfer | `biology/cells/how-bacteria-beat-antibiotics/#ch5` |
| 抗生素疗程该多长：证据 / How long should an antibiotic course be? The evidence | `biology/cells/how-bacteria-beat-antibiotics/#ch7` |
| 为什么新抗生素这么少 / Why are there so few new antibiotics? | `biology/cells/how-bacteria-beat-antibiotics/#ch9` |
| 对付耐药菌的前沿（2026） / The frontier against resistant bacteria (2026) | `biology/cells/how-bacteria-beat-antibiotics/#ch10` |

### 细胞是怎么分裂的 / How Cells Divide

`biology/cells/how-cells-divide/` · essay

| 概念 | 深链 |
| --- | --- |
| 细胞周期的几个时期 / The phases of the cell cycle | `biology/cells/how-cells-divide/#ch2` |
| 纺锤体的搜索与捕捉 / Spindle search and capture | `biology/cells/how-cells-divide/#ch4` |
| 纺锤体检查点 / The spindle checkpoint | `biology/cells/how-cells-divide/#ch5` |
| 有丝分裂的各个时期 / The stages of mitosis | `biology/cells/how-cells-divide/#ch6` |
| 周期蛋白与 CDK：分裂的开关 / Cyclins and CDKs: the switch for division | `biology/cells/how-cells-divide/#ch8` |
| 组织更新的平衡 / The balance of tissue renewal | `biology/cells/how-cells-divide/#ch10` |
| 细胞分裂的前沿（2026） / The frontier of cell division (2026) | `biology/cells/how-cells-divide/#ch11` |

### 细胞呼吸：食物是怎么变成 ATP 的 / Cellular Respiration Explained: How Cells Turn Food into ATP

`biology/cells/how-cells-make-energy/` · essay

| 概念 | 深链 |
| --- | --- |
| 细胞呼吸的全过程 / The stages of cellular respiration | `biology/cells/how-cells-make-energy/#ch1` |
| 糖酵解与三羧酸循环 / Glycolysis and the Krebs cycle | `biology/cells/how-cells-make-energy/#ch3` |
| 电子传递链与质子梯度 / The electron transport chain and the proton gradient | `biology/cells/how-cells-make-energy/#ch5` |
| 会转的 ATP 合酶 / ATP synthase, a rotary motor | `biology/cells/how-cells-make-energy/#ch6` |
| 一个葡萄糖换几个 ATP / How many ATP per glucose | `biology/cells/how-cells-make-energy/#ch7` |
| 发酵与乳酸：没有氧的时候 / Fermentation and lactate: life without oxygen | `biology/cells/how-cells-make-energy/#ch8` |
| 线粒体的起源与前沿 / Where mitochondria came from, and open questions | `biology/cells/how-cells-make-energy/#ch10` |

### 基因是怎么决定性状的 / How Genes Become Traits

`biology/cells/how-genes-become-traits/` · essay

| 概念 | 深链 |
| --- | --- |
| 同样的 DNA，不同的细胞 / Same DNA, different cells | `biology/cells/how-genes-become-traits/#ch2` |
| 基因开关：阻遏、激活与记忆 / Gene switches: repressors, activators and memory | `biology/cells/how-genes-become-traits/#ch3` |
| 上位效应与“一个基因一个性状”的错例 / Epistasis, and traits wrongly blamed on one gene | `biology/cells/how-genes-become-traits/#ch4` |
| 多基因遗传与钟形曲线 / Polygenic traits and the bell curve | `biology/cells/how-genes-become-traits/#ch5` |
| 全基因组关联分析 / Genome-wide association studies | `biology/cells/how-genes-become-traits/#ch6` |
| 遗传率：说什么，不说什么 / Heritability: what it does and does not say | `biology/cells/how-genes-become-traits/#ch7` |
| 多基因风险分能说多少 / What a polygenic risk score can and cannot say | `biology/cells/how-genes-become-traits/#ch9` |
| 从基因型到性状的前沿（2026） / The frontier from genotype to trait (2026) | `biology/cells/how-genes-become-traits/#ch10` |

### 进化是怎么发生的 / How Evolution Works

`biology/ecology/how-evolution-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 遗传变异从哪里来 / Where genetic variation comes from | `biology/ecology/how-evolution-works/#ch2` |
| 选择系数与固定概率 / The selection coefficient and the chance of fixation | `biology/ecology/how-evolution-works/#ch3` |
| 遗传漂变：没有选择的进化 / Genetic drift: evolution without selection | `biology/ecology/how-evolution-works/#ch4` |
| 新物种是怎么产生的：生殖隔离 / How new species form: reproductive isolation | `biology/ecology/how-evolution-works/#ch5` |
| 生命树：人是猴子变的吗 / The tree of life: did humans evolve from monkeys? | `biology/ecology/how-evolution-works/#ch6` |
| 复杂器官怎么一步步进化：眼睛 / How complex organs evolve step by step: the eye | `biology/ecology/how-evolution-works/#ch7` |
| 进化生物学的前沿（2026） / The frontier of evolutionary biology (2026) | `biology/ecology/how-evolution-works/#ch10` |

### 恐龙是怎么灭绝的：小行星、火山和五次大灭绝 / What Killed the Dinosaurs? Asteroid, Volcanoes and Mass Extinctions

`biology/ecology/what-killed-the-dinosaurs/` · essay

| 概念 | 深链 |
| --- | --- |
| 西格诺尔–利普斯效应 / The Signor–Lipps effect | `biology/ecology/what-killed-the-dinosaurs/#ch2` |
| 铱层与小行星撞击说 / The iridium layer and the impact hypothesis | `biology/ecology/what-killed-the-dinosaurs/#ch3` |
| 希克苏鲁伯陨石坑 / The Chicxulub crater | `biology/ecology/what-killed-the-dinosaurs/#ch4` |
| 撞击冬天 / Impact winter | `biology/ecology/what-killed-the-dinosaurs/#ch6` |
| 五次生物大灭绝 / The five mass extinctions | `biology/ecology/what-killed-the-dinosaurs/#ch9` |
| 背景灭绝率与第六次大灭绝 / Background extinction rate and the sixth extinction | `biology/ecology/what-killed-the-dinosaurs/#ch10` |
| 恐龙灭绝：还没有答案的（2026） / Dinosaur extinction: open questions (2026) | `biology/ecology/what-killed-the-dinosaurs/#ch11` |

### 塑料是什么做的，瓶底的数字是什么意思 / What Is Plastic Made Of, and What Do the Recycling Numbers Mean?

`chemistry/matter/what-plastic-is/` · essay

| 概念 | 深链 |
| --- | --- |
| 聚合：小分子连成长短不一的链 / Polymerisation: small molecules joined into chains of uneven length | `chemistry/matter/what-plastic-is/#ch2` |
| 塑料的玻璃化转变和结晶 / Glass transition and crystals in plastics | `chemistry/matter/what-plastic-is/#ch4` |
| 瓶底三角里的塑料编号 / The recycling numbers on plastic | `chemistry/matter/what-plastic-is/#ch6` |
| 塑料能留多久，“450 年”从哪来 / How long plastic lasts, and where 450 years comes from | `chemistry/matter/what-plastic-is/#ch7` |
| 微塑料：怎么量，有没有害 / Microplastics: how they are measured and whether they do harm | `chemistry/matter/what-plastic-is/#ch9` |
| 回收的逐圈损失和降级回收 / Recycling losses and downcycling | `chemistry/matter/what-plastic-is/#ch10` |
| 塑料的前沿：可降解塑料和酶法回收（2026） / The frontier of plastics: biodegradable plastics and enzyme recycling (2026) | `chemistry/matter/what-plastic-is/#ch11` |

### 原子为什么会粘在一起 / Why Atoms Stick Together

`chemistry/matter/why-atoms-stick-together/` · essay

| 概念 | 深链 |
| --- | --- |
| 关得越紧动能越高：盒子里的电子 / Confinement costs kinetic energy: the particle in a box | `chemistry/matter/why-atoms-stick-together/#ch1` |
| H₂⁺ 与原子轨道线性组合 / H₂⁺ and the linear combination of atomic orbitals | `chemistry/matter/why-atoms-stick-together/#ch2` |
| 分子轨道填充与键级 / Filling molecular orbitals and bond order | `chemistry/matter/why-atoms-stick-together/#ch3` |
| Hückel 模型、离域能与芳香性 / The Hückel model, delocalisation energy and aromaticity | `chemistry/matter/why-atoms-stick-together/#ch3` |
| 从共价键到离子键：电负性与极性 / From covalent to ionic: electronegativity and polarity | `chemistry/matter/why-atoms-stick-together/#ch4` |
| 马德隆常数、晶格能与玻恩–哈伯循环 / Madelung constant, lattice energy and the Born–Haber cycle | `chemistry/matter/why-atoms-stick-together/#ch4` |
| 能带与带隙：导体、半导体、绝缘体 / Energy bands and the band gap: conductors, semiconductors, insulators | `chemistry/matter/why-atoms-stick-together/#ch5` |
| 电子对互斥与杂化轨道 / Electron-pair repulsion and hybrid orbitals | `chemistry/matter/why-atoms-stick-together/#ch6` |
| 分子间作用力：色散力、偶极力、氢键 / Intermolecular forces: dispersion, dipole and hydrogen bonds | `chemistry/matter/why-atoms-stick-together/#ch7` |
| Lennard-Jones 势与分子动力学 / The Lennard-Jones potential and molecular dynamics | `chemistry/matter/why-atoms-stick-together/#ch7` |
| 结构决定性质：金刚石、石墨、金属、陶瓷 / Structure decides properties: diamond, graphite, metals, ceramics | `chemistry/matter/why-atoms-stick-together/#ch8` |
| 高分子链与熵弹性 / Polymer chains and entropic elasticity | `chemistry/matter/why-atoms-stick-together/#ch8` |
| 蛋白质折叠、Levinthal 佯谬与 HP 模型 / Protein folding, Levinthal's paradox and the HP model | `chemistry/matter/why-atoms-stick-together/#ch9` |
| 电子结构计算的前沿：DFT、机器学习势、AlphaFold、材料生成 / The frontier of electronic-structure calculation: DFT, ML potentials, AlphaFold, generative materials | `chemistry/matter/why-atoms-stick-together/#ch10` |
| 看一样材料先问四件事 / Four questions to ask of any material | `chemistry/matter/why-atoms-stick-together/#ch11` |

### 一个反应往哪边走，能走多远 / Which Way a Reaction Goes, and How Far

`chemistry/reactions/which-way-reactions-go/` · essay

| 概念 | 深链 |
| --- | --- |
| 自发性：看总熵，不看放热吸热 / Spontaneity: total entropy, not heat released | `chemistry/reactions/which-way-reactions-go/#ch1` |
| 熵是排法数的对数：S = k ln W / Entropy counts arrangements: S = k ln W | `chemistry/reactions/which-way-reactions-go/#ch2` |
| 玻尔兹曼因子 e^(−ε/kT) / The Boltzmann factor e^(−ε/kT) | `chemistry/reactions/which-way-reactions-go/#ch3` |
| 吉布斯自由能 ΔG = ΔH − TΔS / Gibbs free energy ΔG = ΔH − TΔS | `chemistry/reactions/which-way-reactions-go/#ch4` |
| 化学势与反应进度 / Chemical potential and extent of reaction | `chemistry/reactions/which-way-reactions-go/#ch5` |
| 反应商 Q、平衡常数 K 与范特霍夫方程 / Reaction quotient Q, equilibrium constant K and the van ’t Hoff equation | `chemistry/reactions/which-way-reactions-go/#ch6` |
| 热力学与动力学：催化剂不改变平衡 / Thermodynamics versus kinetics: a catalyst does not move equilibrium | `chemistry/reactions/which-way-reactions-go/#ch7` |
| 反应耦合：ATP、ΔG = −nFE 与埃林厄姆图 / Coupled reactions: ATP, ΔG = −nFE and the Ellingham diagram | `chemistry/reactions/which-way-reactions-go/#ch8` |
| 合成氨：平衡与速率的折中 / Ammonia synthesis: the compromise between equilibrium and rate | `chemistry/reactions/which-way-reactions-go/#ch9` |
| 相分离：正规溶液与公切线 / Phase separation: regular solution and the common tangent | `chemistry/reactions/which-way-reactions-go/#ch10` |
| 离热力学下限多远：绿氨、电解水、空气捕碳 / Distance from the thermodynamic minimum: green ammonia, electrolysis, direct air capture | `chemistry/reactions/which-way-reactions-go/#ch11` |

### 电池为什么就是装不下更多电 / Why Batteries Just Can't Hold More Charge

`chemistry/reactions/why-batteries-hold-so-little/` · essay

| 概念 | 深链 |
| --- | --- |
| 电池电压与半反应 / Cell voltage from two half-reactions | `chemistry/reactions/why-batteries-hold-so-little/#ch1` |
| 比容量与电芯能量密度 / Specific capacity and cell energy density | `chemistry/reactions/why-batteries-hold-so-little/#ch2` |
| 电压曲线：固溶体与两相 / Voltage curves: solid solution versus two phases | `chemistry/reactions/why-batteries-hold-so-little/#ch3` |
| 颗粒里的固相扩散 / Solid-state diffusion in an electrode particle | `chemistry/reactions/why-batteries-hold-so-little/#ch4` |
| 恒流-恒压充电与快充极限 / CC-CV charging and the limits of fast charging | `chemistry/reactions/why-batteries-hold-so-little/#ch5` |
| 热失控 / Thermal runaway | `chemistry/reactions/why-batteries-hold-so-little/#ch6` |
| 电池衰老：SEI 与循环 / Battery ageing: SEI growth and cycling | `chemistry/reactions/why-batteries-hold-so-little/#ch7` |
| 电池价格的学习曲线 / The learning curve of battery prices | `chemistry/reactions/why-batteries-hold-so-little/#ch8` |
| 电池前沿（2026）：固态、硅负极、钠离子、快充 / The battery frontier (2026): solid-state, silicon, sodium-ion, fast charging | `chemistry/reactions/why-batteries-hold-so-little/#ch9` |

### 盐为什么能融化冰，又为什么能做冰淇淋 / Why Does Salt Melt Ice, and How Does It Make Ice Cream?

`chemistry/solutions/why-salt-melts-ice/` · essay

| 概念 | 深链 |
| --- | --- |
| 凝固点降低 / Freezing-point depression | `chemistry/solutions/why-salt-melts-ice/#ch3` |
| 盐水的共晶点 / The eutectic point of brine | `chemistry/solutions/why-salt-melts-ice/#ch4` |
| 冰加盐为什么更冷 / Why ice and salt get colder | `chemistry/solutions/why-salt-melts-ice/#ch5` |
| 冰淇淋里有多少水结了冰 / How much of the water in ice cream is frozen | `chemistry/solutions/why-salt-melts-ice/#ch7` |
| 路盐冷到几度就不管用 / How cold is too cold for road salt | `chemistry/solutions/why-salt-melts-ice/#ch11` |
| 路盐的替代品：前沿 / Alternatives to road salt: the frontier | `chemistry/solutions/why-salt-melts-ice/#ch10` |

### 宝宝是怎么学会走路的？一小时两千步和十几次摔跤 / How Do Babies Learn to Walk? Steps, Falls and Practice

`childhood/learning/how-babies-learn-to-walk/` · essay

| 概念 | 深链 |
| --- | --- |
| 学走路的练习量 / How much babies practise walking | `childhood/learning/how-babies-learn-to-walk/#ch1` |
| 摔跤和练习 / Falling while learning to walk | `childhood/learning/how-babies-learn-to-walk/#ch2` |
| 判断路面要按姿势重新学 / Judging a surface is relearned with each posture | `childhood/learning/how-babies-learn-to-walk/#ch4` |
| 身体变了，动作要重新估量 / Moving in a growing body | `childhood/learning/how-babies-learn-to-walk/#ch5` |
| 新生儿踏步反射 / The newborn stepping reflex | `childhood/learning/how-babies-learn-to-walk/#ch6` |
| 带法和学走路的早晚 / Care customs and the timing of walking | `childhood/learning/how-babies-learn-to-walk/#ch7` |
| 学走路研究的前沿（2026） / The frontier of research on learning to walk (2026) | `childhood/learning/how-babies-learn-to-walk/#ch10` |

### 孩子是怎么学会数数的？ / How Do Children Learn to Count?

`childhood/learning/how-children-learn-to-count/` · essay

| 概念 | 深链 |
| --- | --- |
| 感数：不用数就看出有几个 / Subitizing: seeing how many without counting | `childhood/learning/how-children-learn-to-count/#ch2` |
| 近似数感：看比例，不看差几个 / The approximate number system: ratios, not differences | `childhood/learning/how-children-learn-to-count/#ch3` |
| “给我几个”任务和部分掌握者 / The give-a-number task and subset-knowers | `childhood/learning/how-children-learn-to-count/#ch4` |
| 基数原则：最后一个数就是总数 / The cardinal principle: the last number is the total | `childhood/learning/how-children-learn-to-count/#ch5` |
| 数词的规则性：十一和 eleven / Regular number words: ten-one and eleven | `childhood/learning/how-children-learn-to-count/#ch6` |
| 数手指：替脑子拿着数 / Finger counting: holding numbers for the mind | `childhood/learning/how-children-learn-to-count/#ch7` |
| 儿童数概念研究的前沿（2026） / The frontier of research on early number (2026) | `childhood/learning/how-children-learn-to-count/#ch10` |

### 孩子是怎么学会认字和阅读的？ / How Do Children Learn to Read?

`childhood/learning/how-children-learn-to-read/` · essay

| 概念 | 深链 |
| --- | --- |
| 音素意识：把话拆成一个个音 / Phonemic awareness: taking speech apart into sounds | `childhood/learning/how-children-learn-to-read/#ch1` |
| 自然拼读：字母怎样连上声音 / Phonics: joining letters to sounds | `childhood/learning/how-children-learn-to-read/#ch3` |
| 拼写越规则，阅读起步越快 / Regular spelling and a faster start in reading | `childhood/learning/how-children-learn-to-read/#ch4` |
| 自我教学假说：读出来一次，就记住一点 / The self-teaching hypothesis: each word read teaches a little | `childhood/learning/how-children-learn-to-read/#ch5` |
| 孩子怎样学汉字：声旁、形旁和拼音 / How children learn Chinese characters | `childhood/learning/how-children-learn-to-read/#ch6` |
| 阅读的简单观点：读得出乘以听得懂 / The simple view of reading: decoding times comprehension | `childhood/learning/how-children-learn-to-read/#ch8` |
| 儿童阅读研究的前沿（2026） / The frontier of research on learning to read (2026) | `childhood/learning/how-children-learn-to-read/#ch10` |

### 孩子是怎么学会说话的 / How Children Learn to Talk

`childhood/learning/how-children-learn-to-talk/` · essay

| 概念 | 深链 |
| --- | --- |
| 统计学习与切词：在没有空格的语音里找出词 / Statistical learning and word segmentation: finding words in speech without spaces | `childhood/learning/how-children-learn-to-talk/#ch1` |
| 知觉窄化：耳朵被调成母语的形状 / Perceptual narrowing: ears tuned to the home language | `childhood/learning/how-children-learn-to-talk/#ch2` |
| 词汇爆发：不需要开关的加速 / The vocabulary spurt: acceleration without a switch | `childhood/learning/how-children-learn-to-talk/#ch3` |
| 词汇量的分布与说话晚 / Vocabulary norms, variability and late talkers | `childhood/learning/how-children-learn-to-talk/#ch4` |
| 语言输入：对孩子说的话、对话轮次与三千万词差距 / Language input: child-directed speech, conversational turns and the word gap | `childhood/learning/how-children-learn-to-talk/#ch5` |
| 双语孩子：每种语言跟着输入份额走，总词汇不少 / Bilingual children: each language follows its share of input, total vocabulary keeps pace | `childhood/learning/how-children-learn-to-talk/#ch6` |
| 儿童语言研究的前沿（2026） / The frontier of child language research (2026) | `childhood/learning/how-children-learn-to-talk/#ch10` |

### 孩子的画为什么是那个样子？ / Why Do Children Draw That Way?

`childhood/learning/why-children-draw-that-way/` · essay

| 概念 | 深链 |
| --- | --- |
| 从涂鸦到形状：画画的阶段和年龄 / From scribbles to shapes: the stages of drawing by age | `childhood/learning/why-children-draw-that-way/#ch1` |
| 蝌蚪人：一个头直接长出腿 / The tadpole figure: a head with legs | `childhood/learning/why-children-draw-that-way/#ch2` |
| 智力写实与视觉写实：画知道的，还是看到的 / Intellectual and visual realism: drawing what you know or what you see | `childhood/learning/why-children-draw-that-way/#ch3` |
| 双重表征：既是一样东西，又代表另一样 / Dual representation: being one thing and standing for another | `childhood/learning/why-children-draw-that-way/#ch4` |
| 手和计划：画画时的精细动作 / Hand and planning: fine motor control in drawing | `childhood/learning/why-children-draw-that-way/#ch5` |
| 拿画当测验：看不准智力，看不出虐待 / Drawings as tests: weak for intelligence, no use for spotting abuse | `childhood/learning/why-children-draw-that-way/#ch7` |
| 儿童画研究的前沿（2026） / The frontier of research on children's drawing (2026) | `childhood/learning/why-children-draw-that-way/#ch9` |

### 玩真的是在学习吗？没人教的时候，孩子学到什么 / Is Play Really Learning? What Children Find Out When Nobody Teaches Them

`childhood/learning/why-play-is-learning/` · essay

| 概念 | 深链 |
| --- | --- |
| 没看明白的，孩子更爱试 / Children play more with what they have not figured out | `childhood/learning/why-play-is-learning/#ch2` |
| 教学的双刃剑：示范一样，其余的少试 / The double-edged sword of teaching: shown one use, children try fewer others | `childhood/learning/why-play-is-learning/#ch3` |
| 少见的规则，小孩更容易接受 / Young children accept unusual rules more readily | `childhood/learning/why-play-is-learning/#ch4` |
| 童年像一段多试的日子 / Childhood as a time for wide searching | `childhood/learning/why-play-is-learning/#ch5` |
| 假装游戏到底有什么证据 / What the evidence on pretend play shows | `childhood/learning/why-play-is-learning/#ch7` |
| 带着玩、放手玩和直接教 / Guided play, free play and direct teaching | `childhood/learning/why-play-is-learning/#ch8` |
| 玩的研究前沿（2026 年 12 月） / Research on play: the frontier (December 2026) | `childhood/learning/why-play-is-learning/#ch10` |

### 棉花糖之后：孩子的自控力从哪来 / The Marshmallow Test and Self-Control: Can Children Learn to Wait?

`childhood/mind/can-children-wait/` · essay

| 概念 | 深链 |
| --- | --- |
| 棉花糖实验：延迟满足怎么测 / The marshmallow test: how delay of gratification is measured | `childhood/mind/can-children-wait/#ch1` |
| 棉花糖实验的重做：预测力缩小了多少 / The marshmallow test replicated: how much prediction is left | `childhood/mind/can-children-wait/#ch3` |
| 等还是不等：对时长的估计和对大人的信任 / To wait or not: expected delay and trust in the adult | `childhood/mind/can-children-wait/#ch5` |
| 执行功能：抑制、工作记忆、灵活转换 / Executive function: inhibition, working memory, flexibility | `childhood/mind/can-children-wait/#ch6` |
| 文化教孩子等什么 / What a culture teaches children to wait for | `childhood/mind/can-children-wait/#ch7` |
| 专注力训练有用吗：近迁移和远迁移 / Does attention training work? Near and far transfer | `childhood/mind/can-children-wait/#ch8` |
| 儿童自控力研究的前沿（2026） / The frontier of research on children's self-control (2026) | `childhood/mind/can-children-wait/#ch10` |

### 老大、老二、老三，性格真的不一样吗？ / Does Birth Order Affect Personality?

`childhood/mind/does-birth-order-shape-personality/` · essay

| 概念 | 深链 |
| --- | --- |
| 出生顺序对性格的影响 / The effect of birth order on personality | `childhood/mind/does-birth-order-shape-personality/#ch5` |
| 出生顺序和智力测验 / Birth order and intelligence tests | `childhood/mind/does-birth-order-shape-personality/#ch6` |
| 年龄冒充排行 / Age posing as birth order | `childhood/mind/does-birth-order-shape-personality/#ch3` |
| 家庭之内的比较 / Comparing within families | `childhood/mind/does-birth-order-shape-personality/#ch4` |
| 独生子女的刻板印象 / The only-child stereotype | `childhood/mind/does-birth-order-shape-personality/#ch8` |
| 出生顺序研究的前沿（2026） / The frontier of birth order research (2026) | `childhood/mind/does-birth-order-shape-personality/#ch10` |

### 小孩的大脑是怎么长的？ / How Does a Young Brain Grow?

`childhood/mind/how-a-young-brain-grows/` · essay

| 概念 | 深链 |
| --- | --- |
| 突触修剪 / Synaptic pruning | `childhood/mind/how-a-young-brain-grows/#ch2` |
| 大脑各区的发育时间表 / Regional timetables of brain growth | `childhood/mind/how-a-young-brain-grows/#ch3` |
| 关键期与敏感期 / Critical and sensitive periods | `childhood/mind/how-a-young-brain-grows/#ch4` |
| 一只眼睛的剥夺实验 / One-eye deprivation | `childhood/mind/how-a-young-brain-grows/#ch5` |
| 早期干预效果的消退 / Fadeout of early programmes | `childhood/mind/how-a-young-brain-grows/#ch7` |
| “三岁定终身”和莫扎特效应从哪里来 / Where the Mozart effect and “set by three” come from | `childhood/mind/how-a-young-brain-grows/#ch8` |
| 青春期大脑与双系统模型 / The teenage brain and the dual systems model | `childhood/mind/how-a-young-brain-grows/#ch9` |
| 儿童大脑发育研究的前沿 / Open questions in brain development | `childhood/mind/how-a-young-brain-grows/#ch10` |

### 依恋是怎么回事，它到底决定多少 / Attachment in Children: How It Works, and How Much It Decides

`childhood/mind/how-attachment-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 依恋行为系统：孩子为什么黏人 / The attachment behavioural system: why children cling | `childhood/mind/how-attachment-works/#ch1` |
| 安全基地：安慰和独立的循环 / The secure base: a loop of comfort and exploring | `childhood/mind/how-attachment-works/#ch2` |
| 陌生情境和四种依恋类型 / The Strange Situation and the four patterns | `childhood/mind/how-attachment-works/#ch3` |
| 父母的敏感和传递的缺口 / Parental sensitivity and the transmission gap | `childhood/mind/how-attachment-works/#ch5` |
| 依恋能预测多少 / How much attachment predicts | `childhood/mind/how-attachment-works/#ch6` |
| 依恋会跟一辈子吗：链条和树根 / Does attachment last? The chain and the root | `childhood/mind/how-attachment-works/#ch7` |
| 依恋研究的前沿（2026） / The frontier of attachment research (2026) | `childhood/mind/how-attachment-works/#ch10` |

### 孩子什么时候懂得别人在想什么？从撒谎说起 / Theory of Mind: When Do Children Understand What Others Think?

`childhood/mind/how-children-read-minds/` · essay

| 概念 | 深链 |
| --- | --- |
| 错误信念测验：她会去哪里找 / The false-belief task: where will she look? | `childhood/mind/how-children-read-minds/#ch1` |
| 心理理论的台阶：各地顺序不全一样 / The steps of theory of mind, and where the order differs | `childhood/mind/how-children-read-minds/#ch3` |
| 婴儿懂不懂错误信念：看眼睛的实验之争 / Do babies grasp false beliefs? The dispute over looking tests | `childhood/mind/how-children-read-minds/#ch4` |
| 理论怎样被证据换掉：先简单，后复杂 / How evidence replaces a theory: simple first, richer later | `childhood/mind/how-children-read-minds/#ch5` |
| 小孩为什么撒谎：偷看实验 / Why children lie: the peeking experiments | `childhood/mind/how-children-read-minds/#ch6` |
| 懂得别人心思的前沿（2026） / The frontier of understanding other minds (2026) | `childhood/mind/how-children-read-minds/#ch10` |

### 新生儿能看见什么？ / What Can Newborns See?

`childhood/mind/what-newborns-can-see/` · essay

| 概念 | 深链 |
| --- | --- |
| 优先注视法 / Preferential looking | `childhood/mind/what-newborns-can-see/#ch1` |
| 新生儿的视力有多清楚 / How sharp a newborn's vision is | `childhood/mind/what-newborns-can-see/#ch2` |
| 婴儿的对比敏感度 / Infant contrast sensitivity | `childhood/mind/what-newborns-can-see/#ch3` |
| 婴儿的颜色视觉 / Infant colour vision | `childhood/mind/what-newborns-can-see/#ch4` |
| 新生儿对脸形图案的偏好 / Newborn face preference | `childhood/mind/what-newborns-can-see/#ch5` |
| 黑白卡和婴儿视力 / Black-and-white cards and infant vision | `childhood/mind/what-newborns-can-see/#ch8` |
| 视力要长到什么时候 / When vision matures | `childhood/mind/what-newborns-can-see/#ch9` |
| 婴儿视觉研究的前沿 / Open questions about infant vision | `childhood/mind/what-newborns-can-see/#ch10` |

### 宝宝为什么爱玩躲猫猫？客体永久性是怎么回事 / Why Do Babies Like Peekaboo? Object Permanence Explained

`childhood/mind/why-babies-love-peekaboo/` · essay

| 概念 | 深链 |
| --- | --- |
| 客体永久性 / Object permanence | `childhood/mind/why-babies-love-peekaboo/#ch2` |
| A 非 B 错误 / The A-not-B error | `childhood/mind/why-babies-love-peekaboo/#ch3` |
| 违背预期法 / Violation of expectation | `childhood/mind/why-babies-love-peekaboo/#ch5` |
| 躲猫猫里的预期 / Expectation in peekaboo | `childhood/mind/why-babies-love-peekaboo/#ch1` |
| 看得久该怎么读 / What looking time can mean | `childhood/mind/why-babies-love-peekaboo/#ch6` |
| 婴儿认知研究的前沿（2026） / The frontier of infant cognition research (2026) | `childhood/mind/why-babies-love-peekaboo/#ch10` |

### 孩子为什么会崩溃大哭，大人能做什么 / Why Small Children Melt Down, and What an Adult Can Do

`childhood/mind/why-children-melt-down/` · essay

| 概念 | 深链 |
| --- | --- |
| 发脾气的两个成分：愤怒先到顶，难过拖到最后 / The two parts of a tantrum: anger peaks first, distress lasts | `childhood/mind/why-children-melt-down/#ch1` |
| 发脾气多长、多频繁算常见 / How long and how often tantrums usually are | `childhood/mind/why-children-melt-down/#ch2` |
| 情绪调节的发展：从靠大人到靠自己 / How emotion regulation develops: from the adult to the child | `childhood/mind/why-children-melt-down/#ch3` |
| 共同调节：静止脸、失配与修复 / Co-regulation: the still face, mismatch and repair | `childhood/mind/why-children-melt-down/#ch4` |
| 气质与契合度：天生的差别 / Temperament and goodness of fit: inborn differences | `childhood/mind/why-children-melt-down/#ch6` |
| 大人怎么回应孩子的情绪：情绪引导的证据 / How adults respond to children's emotions: the evidence on emotion coaching | `childhood/mind/why-children-melt-down/#ch7` |
| 幼儿情绪研究的前沿（2026） / The frontier of research on young children's emotions (2026) | `childhood/mind/why-children-melt-down/#ch10` |

### 为什么人不记得三岁以前的事？ / Why Can't We Remember Being Babies? Childhood Amnesia Explained

`childhood/mind/why-we-cannot-remember-being-babies/` · essay

| 概念 | 深链 |
| --- | --- |
| 童年失忆（婴儿期遗忘） / Childhood amnesia (infantile amnesia) | `childhood/mind/why-we-cannot-remember-being-babies/#ch3` |
| 最早的记忆是几岁，怎么量 / The age of the earliest memory, and how it is dated | `childhood/mind/why-we-cannot-remember-being-babies/#ch1` |
| 婴儿有记忆吗：海马体与存入 / Do babies have memories? Encoding in the infant hippocampus | `childhood/mind/why-we-cannot-remember-being-babies/#ch2` |
| 孩子忘得更快：空白不需要开关 / Faster forgetting in childhood: a blank without a switch | `childhood/mind/why-we-cannot-remember-being-babies/#ch4` |
| 海马体新生细胞与遗忘 / New neurons in the hippocampus and forgetting | `childhood/mind/why-we-cannot-remember-being-babies/#ch5` |
| 记忆是重新拼出来的 / Memory is reconstructed | `childhood/mind/why-we-cannot-remember-being-babies/#ch8` |
| 婴儿记忆研究的前沿（2026） / The frontier of infant memory research (2026) | `childhood/mind/why-we-cannot-remember-being-babies/#ch10` |

### 管教：什么真的管用 / Discipline: What Actually Works

`childhood/parenting/discipline-that-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 强化、惩罚与匹配律：行为跟着后果走 / Reinforcement, punishment and the matching law: behaviour follows its consequences | `childhood/parenting/discipline-that-works/#ch2` |
| 强制循环：大人和孩子互相训练 / The coercion cycle: parent and child train each other | `childhood/parenting/discipline-that-works/#ch3` |
| 部分强化、消退与消退爆发：偶尔让步最难改 / Partial reinforcement, extinction and the extinction burst | `childhood/parenting/discipline-that-works/#ch4` |
| 效应量：两条分布重叠多少 / Effect size: how much two distributions overlap | `childhood/parenting/discipline-that-works/#ch5` |
| 打屁股的证据：小而一致的关联，因果有争议 / The evidence on spanking: a small, consistent link, a disputed cause | `childhood/parenting/discipline-that-works/#ch6` |
| 权威型教养与文化：又暖又有规矩，和“管” / Authoritative parenting across cultures: warm, firm, and guan | `childhood/parenting/discipline-that-works/#ch7` |
| 管教研究的前沿（2026） / The frontier of discipline research (2026) | `childhood/parenting/discipline-that-works/#ch10` |

### 夸孩子有用吗？大试验之后的表扬和成长型思维 / Does Praise Help Children? The Growth Mindset After the Big Trials

`childhood/parenting/does-praise-help-children/` · essay

| 概念 | 深链 |
| --- | --- |
| 夸聪明的实验，重做以后 / The clever-praise experiment, repeated | `childhood/parenting/does-praise-help-children/#ch2` |
| 成长型思维：它说了什么，没说什么 / Growth mindset: what it says and doesn't | `childhood/parenting/does-praise-help-children/#ch3` |
| 0.1 个标准差：一所学校看不见的效果 / A tenth of a standard deviation: an effect no single school can see | `childhood/parenting/does-praise-help-children/#ch5` |
| 平均数里藏着谁：对谁有用 / Who is hiding in the average: for whom does it work? | `childhood/parenting/does-praise-help-children/#ch6` |
| 过程表扬和人身表扬 / Process praise and person praise | `childhood/parenting/does-praise-help-children/#ch7` |
| 平均数的区间和真正效果的范围 / The interval for the average and the range of true effects | `childhood/parenting/does-praise-help-children/#ch8` |
| 表扬和成长型思维研究的前沿（2026 年 12 月） / Praise and mindset research: the frontier (December 2026) | `childhood/parenting/does-praise-help-children/#ch10` |

### 从一张真值表到一台运算器 / How an ALU Works: From a Truth Table to an Arithmetic Unit

`computing/foundations/from-truth-tables-to-an-alu/` · essay

| 概念 | 深链 |
| --- | --- |
| 布尔恒等式与德摩根律 / Boolean identities and De Morgan's laws | `computing/foundations/from-truth-tables-to-an-alu/#ch1` |
| 积之和：任何真值表都能变成电路 / Sum of products: any truth table becomes a circuit | `computing/foundations/from-truth-tables-to-an-alu/#ch2` |
| 卡诺图：把相邻的 1 圈在一起 / Karnaugh maps: circling neighbouring 1s | `computing/foundations/from-truth-tables-to-an-alu/#ch3` |
| 译码器与查找表：改数据就改了电路 / Decoders and lookup tables: change the data, change the circuit | `computing/foundations/from-truth-tables-to-an-alu/#ch4` |
| 超前进位：让进位提前算出来 / Carry-lookahead: working out the carry early | `computing/foundations/from-truth-tables-to-an-alu/#ch5` |
| 移位相加：电路怎么做乘法 / Shift and add: how circuits multiply | `computing/foundations/from-truth-tables-to-an-alu/#ch6` |
| 逻辑综合与 AI 设计电路的前沿（2026 年 12 月） / The frontier of logic synthesis and AI-designed circuits (December 2026) | `computing/foundations/from-truth-tables-to-an-alu/#ch9` |

### 晶体管是怎么变成逻辑门的 / How a Transistor Becomes a Logic Gate

`computing/foundations/how-a-transistor-becomes-a-gate/` · essay

| 概念 | 深链 |
| --- | --- |
| N 管拉低，P 管拉高：晶体管当开关 / NMOS pulls down, PMOS pulls up: the transistor as a switch | `computing/foundations/how-a-transistor-becomes-a-gate/#ch2` |
| CMOS 反相器：一上一下，总有一边断开 / The CMOS inverter: one above, one below, one always off | `computing/foundations/how-a-transistor-becomes-a-gate/#ch3` |
| 逻辑电平的恢复：为什么数字电路能串几十亿级 / Logic-level restoration: why digital circuits can chain billions of stages | `computing/foundations/how-a-transistor-becomes-a-gate/#ch4` |
| 上拉网络与下拉网络：CMOS 门的对偶结构 / Pull-up and pull-down networks: the dual structure of a CMOS gate | `computing/foundations/how-a-transistor-becomes-a-gate/#ch5` |
| 门为什么要等：负载电容、扇出和环形振荡器 / Why a gate takes time: load capacitance, fan-out and the ring oscillator | `computing/foundations/how-a-transistor-becomes-a-gate/#ch6` |
| 逻辑晶体管的前沿（2026 年 12 月） / The frontier of logic transistors (December 2026) | `computing/foundations/how-a-transistor-becomes-a-gate/#ch9` |

### 一切是怎么变成 0 和 1 的 / How Everything Becomes Zeros and Ones

`computing/foundations/how-everything-becomes-bits/` · essay

| 概念 | 深链 |
| --- | --- |
| 一个比特是一次二选一：n 位能分出 2ⁿ 种东西 / A bit is one yes-or-no: n bits tell 2ⁿ things apart | `computing/foundations/how-everything-becomes-bits/#ch1` |
| 十六进制：四个位一个字 / Hexadecimal: one digit per four bits | `computing/foundations/how-everything-becomes-bits/#ch2` |
| 字符编码与乱码：从 ASCII、GBK 到锟斤拷 / Character encodings and mojibake: ASCII, GBK and garbled text | `computing/foundations/how-everything-becomes-bits/#ch4` |
| Unicode 和 UTF-8：码点不是字节 / Unicode and UTF-8: code points are not bytes | `computing/foundations/how-everything-becomes-bits/#ch5` |
| 位图、通道和位深：图和声音怎样变成一串数 / Bitmaps, channels and bit depth: pictures and sounds as numbers | `computing/foundations/how-everything-becomes-bits/#ch6` |
| 同一串位，不同读法：类型、文件头和魔数 / The same bits, read different ways: types, headers and magic numbers | `computing/foundations/how-everything-becomes-bits/#ch8` |
| 编码的前沿（2026 年 12 月） / The frontier of encoding (December 2026) | `computing/foundations/how-everything-becomes-bits/#ch10` |

### 什么是“计算”，有什么是永远算不出来的 / What Computing Is, and What Can Never Be Computed

`computing/foundations/what-computers-cannot-compute/` · essay

| 概念 | 深链 |
| --- | --- |
| 图灵机：纸带、读写头和一张有限的规则表 / The Turing machine: a tape, a head and a finite rule table | `computing/foundations/what-computers-cannot-compute/#ch1` |
| 通用图灵机与丘奇–图灵论题 / The universal Turing machine and the Church–Turing thesis | `computing/foundations/what-computers-cannot-compute/#ch3` |
| 对角线法：程序可数，函数不可数 / The diagonal argument: programs are countable, functions are not | `computing/foundations/what-computers-cannot-compute/#ch5` |
| 停机问题与忙碌海狸 / The halting problem and the busy beaver | `computing/foundations/what-computers-cannot-compute/#ch6` |
| 莱斯定理：程序行为的问题都不可判定 / Rice's theorem: questions about program behaviour are undecidable | `computing/foundations/what-computers-cannot-compute/#ch7` |
| 可计算性的前沿（2026 年 12 月） / The computability frontier (December 2026) | `computing/foundations/what-computers-cannot-compute/#ch10` |

### 聊天 AI 是怎么“写”出一句话的 / How a Chatbot Writes a Sentence

`computing/ml/how-a-chatbot-writes/` · essay

| 概念 | 深链 |
| --- | --- |
| token 与 BPE 分词 / Tokens and BPE tokenization | `computing/ml/how-a-chatbot-writes/#ch1` |
| 预测下一个 token（二元模型） / Predicting the next token (bigram model) | `computing/ml/how-a-chatbot-writes/#ch2` |
| n 元模型与数据稀疏 / n-gram models and data sparsity | `computing/ml/how-a-chatbot-writes/#ch3` |
| 词向量：把词变成一串数 / Word vectors: words as lists of numbers | `computing/ml/how-a-chatbot-writes/#ch4` |
| 一个注意力头怎么算 / How one attention head computes | `computing/ml/how-a-chatbot-writes/#ch5` |
| 采样温度、top-k 与 top-p / Sampling temperature, top-k and top-p | `computing/ml/how-a-chatbot-writes/#ch6` |
| 训练：用梯度下降压低交叉熵 / Training: gradient descent on cross-entropy | `computing/ml/how-a-chatbot-writes/#ch7` |
| 一次一个 token 的生成循环与规模 / The token-by-token loop, and scale | `computing/ml/how-a-chatbot-writes/#ch8` |
| 带着三个问题用聊天 AI / Three questions to bring to a chatbot | `computing/ml/how-a-chatbot-writes/#ch9` |

### 大模型的预训练：它到底在学什么，为什么学完就“知道”东西 / What Pretraining Teaches a Language Model

`computing/ml/how-pretraining-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 预训练数据：抓取、过滤、去重与配比 / Pretraining data: crawling, filtering, deduplication and mixing | `computing/ml/how-pretraining-works/#ch1` |
| 预测即压缩：为什么猜下一个词会学到知识 / Prediction is compression: why next-token prediction learns knowledge | `computing/ml/how-pretraining-works/#ch3` |
| 把训练铺开：学习率衰减、损失尖峰与三种并行 / Training at scale: learning-rate decay, loss spikes and three kinds of parallelism | `computing/ml/how-pretraining-works/#ch4` |
| 知识存在哪里：前馈层像键—值记忆 / Where knowledge lives: feed-forward layers as key–value memories | `computing/ml/how-pretraining-works/#ch6` |
| 冷门知识与知识截止 / Long-tail knowledge and the knowledge cutoff | `computing/ml/how-pretraining-works/#ch7` |
| 给模型添新知识：继续预训练、微调还是检索 / Adding knowledge to a model: continued pretraining, fine-tuning or retrieval | `computing/ml/how-pretraining-works/#ch9` |
| 预训练的前沿（2026 年 12 月） / The frontier of pretraining (December 2026) | `computing/ml/how-pretraining-works/#ch10` |

### AI 是怎么把一团噪声变成一张图的 / How a Machine Turns Noise into a Picture

`computing/ml/noise-into-pictures/` · essay

| 概念 | 深链 |
| --- | --- |
| 生成就是抽样：维数灾难 / Generation is sampling: the curse of dimension | `computing/ml/noise-into-pictures/#ch1` |
| 前向加噪过程 / The forward (noising) process | `computing/ml/noise-into-pictures/#ch2` |
| 分数与朗之万动力学 / The score and Langevin dynamics | `computing/ml/noise-into-pictures/#ch3` |
| 去噪目标、后验均值与 Tweedie 公式 / The denoising objective, the posterior mean and Tweedie's formula | `computing/ml/noise-into-pictures/#ch4` |
| DDPM 与 DDIM：步数和质量 / DDPM vs DDIM: steps against quality | `computing/ml/noise-into-pictures/#ch5` |
| 概率流、流匹配与再拉直 / Probability flow, flow matching and rectified flow | `computing/ml/noise-into-pictures/#ch6` |
| 无分类器引导 / Classifier-free guidance | `computing/ml/noise-into-pictures/#ch7` |
| 完美的去噪器只会抄：记忆与泛化 / A perfect denoiser only copies: memorisation and generalisation | `computing/ml/noise-into-pictures/#ch8` |
| 潜扩散与交叉注意力 / Latent diffusion and cross-attention | `computing/ml/noise-into-pictures/#ch9` |
| 图像与视频生成的前沿（2026 年 11 月） / The image and video generation frontier (November 2026) | `computing/ml/noise-into-pictures/#ch10` |

### 造出并运行一个最前沿的大语言模型，需要什么 / What It Takes to Build and Run a Frontier Large Language Model

`computing/ml/what-a-frontier-model-takes/` · essay

| 概念 | 深链 |
| --- | --- |
| Transformer 的一层 / The transformer block | `computing/ml/what-a-frontier-model-takes/#ch1` |
| 归纳头 / Induction heads | `computing/ml/what-a-frontier-model-takes/#ch1` |
| 残差连接与层归一化 / Residual connections and layer normalisation | `computing/ml/what-a-frontier-model-takes/#ch2` |
| 参数量与每个 token 的运算量 / Parameter count and FLOPs per token | `computing/ml/what-a-frontier-model-takes/#ch3` |
| 训练曲线与能力突然出现 / The training curve and sudden abilities | `computing/ml/what-a-frontier-model-takes/#ch4` |
| 规模定律与 Chinchilla 最优 / Scaling laws and Chinchilla-optimal training | `computing/ml/what-a-frontier-model-takes/#ch5` |
| 训练一个大模型要多少钱 / What training a large model costs | `computing/ml/what-a-frontier-model-takes/#ch6` |
| 微调、RLHF 与 LoRA / Fine-tuning, RLHF and LoRA | `computing/ml/what-a-frontier-model-takes/#ch7` |
| 基准测试的误差、饱和与污染 / Benchmark noise, saturation and contamination | `computing/ml/what-a-frontier-model-takes/#ch7` |
| 推理时缓存键和值：以内存换运算 / Caching keys and values at inference: memory for compute | `computing/ml/what-a-frontier-model-takes/#ch8` |
| 推理的屋顶线：为什么受内存带宽限制 / The inference roofline: why decoding is memory-bound | `computing/ml/what-a-frontier-model-takes/#ch9` |
| 量化：把权重压成更少的位 / Quantisation: fewer bits per weight | `computing/ml/what-a-frontier-model-takes/#ch9` |
| 专家混合（MoE） / Mixture of experts (MoE) | `computing/ml/what-a-frontier-model-takes/#ch10` |
| 投机解码、蒸馏与推理 token / Speculative decoding, distillation and reasoning tokens | `computing/ml/what-a-frontier-model-takes/#ch10` |
| 可解释性：消融、叠加与稀疏自编码器 / Interpretability: ablation, superposition and sparse autoencoders | `computing/ml/what-a-frontier-model-takes/#ch11` |
| 2026 年的前沿：算力、价格、考卷与法规 / The frontier in 2026: compute, prices, tests and law | `computing/ml/what-a-frontier-model-takes/#ch12` |
| 读大模型新闻时问的五个问题 / Five questions for the next AI headline | `computing/ml/what-a-frontier-model-takes/#ch13` |

### 神经网络到底是什么 / What Is a Neural Network?

`computing/ml/what-a-neural-network-is/` · essay

| 概念 | 深链 |
| --- | --- |
| 机器学习：不写规则，给例子 / Machine learning: examples instead of rules | `computing/ml/what-a-neural-network-is/#ch1` |
| 人工神经元与感知机 / The artificial neuron and the perceptron | `computing/ml/what-a-neural-network-is/#ch2` |
| 隐藏层与激活函数 / Hidden layers and activation functions | `computing/ml/what-a-neural-network-is/#ch3` |
| 万能近似定理 / The universal approximation theorem | `computing/ml/what-a-neural-network-is/#ch4` |
| softmax 与损失函数 / Softmax and the loss function | `computing/ml/what-a-neural-network-is/#ch5` |
| 学出来的特征与表示 / Learned features and representations | `computing/ml/what-a-neural-network-is/#ch7` |
| 神经网络的前沿（2026）：规模改变了什么 / The frontier of neural networks (2026): what scale changed | `computing/ml/what-a-neural-network-is/#ch10` |

### 量子计算机到底能做什么 / What Quantum Computers Can Actually Do

`computing/quantum/what-quantum-computers-do/` · essay

| 概念 | 深链 |
| --- | --- |
| 一个量子比特：两个复数 / One qubit: two complex numbers | `computing/quantum/what-quantum-computers-do/#ch1` |
| 振幅相互抵消：马赫–曾德尔干涉仪 / Amplitudes cancel: the Mach–Zehnder interferometer | `computing/quantum/what-quantum-computers-do/#ch2` |
| 纠缠与 CHSH 游戏 / Entanglement and the CHSH game | `computing/quantum/what-quantum-computers-do/#ch3` |
| 2ⁿ 个振幅与霍列沃界 / 2ⁿ amplitudes and the Holevo bound | `computing/quantum/what-quantum-computers-do/#ch4` |
| 德意志–约萨算法 / The Deutsch–Jozsa algorithm | `computing/quantum/what-quantum-computers-do/#ch5` |
| 格罗弗搜索 / Grover search | `computing/quantum/what-quantum-computers-do/#ch6` |
| 肖尔算法与 RSA / Shor's algorithm and RSA | `computing/quantum/what-quantum-computers-do/#ch7` |
| 哪些问题有加速：BQP 与平方加速的打平点 / Which problems speed up: BQP and the quadratic crossover | `computing/quantum/what-quantum-computers-do/#ch8` |
| 噪声与退相干 / Noise and decoherence | `computing/quantum/what-quantum-computers-do/#ch9` |
| 量子纠错：重复码与表面码 / Quantum error correction: repetition and surface codes | `computing/quantum/what-quantum-computers-do/#ch10` |
| 2026 年的前沿：硬件、量子优势与资源估计 / The 2026 frontier: hardware, advantage claims and resource estimates | `computing/quantum/what-quantum-computers-do/#ch11` |
| 读量子新闻的五个问题 / Five questions for reading quantum news | `computing/quantum/what-quantum-computers-do/#ch12` |

### Chromium 如何把一个网页画上屏幕 / How Chromium Renders a Web Page

`computing/software/how-chromium-renders-a-web-page/` · essay

| 概念 | 深链 |
| --- | --- |
| Chromium 多进程渲染地图与 RenderingNG 管线 / Chromium multi-process map & RenderingNG pipeline | `computing/software/how-chromium-renders-a-web-page/#ch1` |
| HTML 字节流解析、CSSOM 阻塞与预加载扫描 / HTML byte stream parsing, CSSOM blocking & preload scanner | `computing/software/how-chromium-renders-a-web-page/#ch2` |
| 从右向左选择器匹配、SelectorFilter 与失效集 / Right-to-left selector matching, SelectorFilter & InvalidationSet | `computing/software/how-chromium-renders-a-web-page/#ch3` |
| LayoutNG 不可变片段与强制同步布局抖动 / LayoutNG immutable fragments & forced synchronous layout thrashing | `computing/software/how-chromium-renders-a-web-page/#ch4` |
| Pre-Paint 与四棵属性树（Transform / Clip / Effect / Scroll） / Pre-Paint & the four Property Trees | `computing/software/how-chromium-renders-a-web-page/#ch5` |
| PaintRecord 绘制清单与层爆炸陷阱 / PaintRecord display lists & the layer explosion trap | `computing/software/how-chromium-renders-a-web-page/#ch6` |
| TileManager 分块光栅化、双缓冲树与棋盘格 / TileManager tiling, OOP-R raster & checkerboarding | `computing/software/how-chromium-renders-a-web-page/#ch7` |
| Viz CompositorFrame、SurfaceAggregator 与跨源聚合 / Viz CompositorFrame & cross-process SurfaceAggregator | `computing/software/how-chromium-renders-a-web-page/#ch8` |
| 主线程卡顿隔离：top/left 对决 transform/opacity / Main-thread jank isolation: left vs. transform | `computing/software/how-chromium-renders-a-web-page/#ch9` |
| Skia Graphite、滚动驱动动画与 Speculation Rules 前沿 / Skia Graphite, scroll-driven animations & Speculation Rules | `computing/software/how-chromium-renders-a-web-page/#ch10` |
| 网页卡顿或掉帧时先问的三件事 / Three diagnostic questions for web page jank | `computing/software/how-chromium-renders-a-web-page/#ch11` |

### 容器是如何把一个进程关进沙盒的 / How Containers Isolate a Process

`computing/software/how-containers-isolate-a-process/` · essay

| 概念 | 深链 |
| --- | --- |
| 容器不是虚拟机：共享内核的受限进程 / Containers are constrained host processes, not VMs | `computing/software/how-containers-isolate-a-process/#ch1` |
| OCI 镜像层与 ChainID 去重 / OCI image layers and ChainID deduplication | `computing/software/how-containers-isolate-a-process/#ch2` |
| OverlayFS 的 Copy-Up 与白化删除 / OverlayFS copy-up and whiteout deletion | `computing/software/how-containers-isolate-a-process/#ch3` |
| Linux Namespaces 与 Rootless UID 映射 / Linux Namespaces and Rootless UID mapping | `computing/software/how-containers-isolate-a-process/#ch4` |
| 容器网络：veth pair、网桥与 VXLAN MTU / Container networking: veth, bridge, NAT, and MTU | `computing/software/how-containers-isolate-a-process/#ch5` |
| cgroups v2 CPU 带宽节流与毛刺 / cgroups v2 CPU throttling and tail stalls | `computing/software/how-containers-isolate-a-process/#ch6` |
| cgroups v2 统一内存、页缓存与 OOM Kill / cgroups v2 unified memory, PSI, and OOM kill | `computing/software/how-containers-isolate-a-process/#ch7` |
| Capabilities 与 seccomp-bpf 安全边界 / Capabilities and seccomp-bpf security perimeter | `computing/software/how-containers-isolate-a-process/#ch8` |
| 容器里的 PID 1：信号忽略与僵尸回收 / Container PID 1: ignored signals and zombie reaping | `computing/software/how-containers-isolate-a-process/#ch9` |
| 前沿沙盒与镜像演化：ID-map、MicroVM、EROFS 与 WASI 0.3 / Container frontiers: idmapped mounts, MicroVMs, EROFS, and WASI 0.3 | `computing/software/how-containers-isolate-a-process/#ch10` |

### Git 如何存下全部历史 / How Git Stores All History

`computing/software/how-git-stores-history/` · essay

| 概念 | 深链 |
| --- | --- |
| .git 目录的四个区与 Git 工作流程 / The four regions of a Git repository | `computing/software/how-git-stores-history/#ch1` |
| Git Blob 对象与内容寻址哈希 / Git blob objects and content addressing | `computing/software/how-git-stores-history/#ch2` |
| Git Tree 快照与 Merkle 子树共享 / Git tree snapshots and Merkle subtree sharing | `computing/software/how-git-stores-history/#ch3` |
| Commit 对象与不可变提交有向无环图 / Commit objects and the immutable DAG | `computing/software/how-git-stores-history/#ch4` |
| Git 暂存区 stat 缓存与 Racy Git / Git index stat cache and Racy Git | `computing/software/how-git-stores-history/#ch5` |
| 分支、HEAD、标签与 reflog 垃圾回收 / Branches, HEAD, tags and reflog GC | `computing/software/how-git-stores-history/#ch6` |
| Myers 差分与三方合并冲突 / Myers diff and three-way merge | `computing/software/how-git-stores-history/#ch7` |
| Packfile 增量压缩与 .idx 扇出索引 / Packfile delta compression and .idx fanout | `computing/software/how-git-stores-history/#ch8` |
| 协议 v2、浅克隆与部分克隆 / Wire protocol v2, shallow & partial clones | `computing/software/how-git-stores-history/#ch9` |
| Reftable 引用后端、SHA-256 与稀疏索引前沿 / Reftable backend, SHA-256 transition & sparse index | `computing/software/how-git-stores-history/#ch10` |

### Kafka 怎么把消息流存成一本日志 / How Kafka Turns a Stream into a Log

`computing/software/how-kafka-stores-a-stream/` · essay

| 概念 | 深链 |
| --- | --- |
| Kafka 分区日志、segment 文件与稀疏索引 / Kafka partition logs, segment files & the sparse index | `computing/software/how-kafka-stores-a-stream/#ch2` |
| Kafka 生产者攒批与 Record Batch v2 / Kafka producer batching & the v2 record batch | `computing/software/how-kafka-stores-a-stream/#ch3` |
| Kafka 为什么快：顺序写、页缓存与 sendfile / Why Kafka is fast: sequential writes, the page cache & sendfile | `computing/software/how-kafka-stores-a-stream/#ch4` |
| Kafka 副本：ISR、高水位、leader epoch 与 acks / Kafka replication: ISR, high watermark, leader epochs & acks | `computing/software/how-kafka-stores-a-stream/#ch5` |
| Kafka 消费者组、offset 提交与再均衡 / Kafka consumer groups, offset commits & rebalancing | `computing/software/how-kafka-stores-a-stream/#ch7` |
| Kafka 幂等生产者与事务（exactly-once） / Kafka idempotent producer & transactions (exactly-once) | `computing/software/how-kafka-stores-a-stream/#ch8` |
| Kafka 的前沿：KRaft、分层存储、共享组与无盘设计 / Kafka's frontier: KRaft, tiered storage, share groups & diskless designs | `computing/software/how-kafka-stores-a-stream/#ch10` |

### Kubernetes 怎么让集群自己保持想要的样子 / How Kubernetes Keeps a Cluster the Way You Declared It

`computing/software/how-kubernetes-keeps-a-cluster-running/` · essay

| 概念 | 深链 |
| --- | --- |
| Kubernetes 声明式对象：spec、status 与 resourceVersion / Kubernetes declarative objects: spec, status and resourceVersion | `computing/software/how-kubernetes-keeps-a-cluster-running/#ch1` |
| Kubernetes 控制器与调和循环 / Kubernetes controllers and the reconcile loop | `computing/software/how-kubernetes-keeps-a-cluster-running/#ch3` |
| Kubernetes 调度器：筛选、打分与绑定 / Kubernetes scheduler: filter, score and bind | `computing/software/how-kubernetes-keeps-a-cluster-running/#ch5` |
| kubelet 同步循环、探针与 QoS 驱逐 / kubelet sync loop, probes and QoS eviction | `computing/software/how-kubernetes-keeps-a-cluster-running/#ch6` |
| Kubernetes 滚动更新：maxSurge 与 maxUnavailable / Kubernetes rolling update: maxSurge and maxUnavailable | `computing/software/how-kubernetes-keeps-a-cluster-running/#ch7` |
| Kubernetes Service、EndpointSlice 与 kube-proxy / Kubernetes Service, EndpointSlice and kube-proxy | `computing/software/how-kubernetes-keeps-a-cluster-running/#ch8` |
| Kubernetes 前沿：sidecar、DRA、Gateway API 与超大集群 / Kubernetes frontier: sidecars, DRA, Gateway API and very large clusters | `computing/software/how-kubernetes-keeps-a-cluster-running/#ch10` |

### LLVM 如何把源码编译成机器码 / How LLVM Compiles Your Code

`computing/software/how-llvm-compiles-your-code/` · essay

| 概念 | 深链 |
| --- | --- |
| LLVM 三段式架构与不透明指针 IR / LLVM 3-phase architecture & opaque-pointer IR | `computing/software/how-llvm-compiles-your-code/#ch1` |
| -O0 为什么把变量先放栈上（alloca） / Why -O0 puts local variables on the stack (alloca) | `computing/software/how-llvm-compiles-your-code/#ch2` |
| 静态单赋值（SSA）与 mem2reg 的 phi 节点 / Static Single Assignment (SSA) & mem2reg phi nodes | `computing/software/how-llvm-compiles-your-code/#ch3` |
| Pass 管线与不动点迭代化简 / Optimization pass pipeline & fixed-point iteration | `computing/software/how-llvm-compiles-your-code/#ch4` |
| 循环不变量外提（LICM）、别名分析与 SIMD / Loop-invariant code motion (LICM), aliasing & SIMD | `computing/software/how-llvm-compiles-your-code/#ch5` |
| 未定义行为（nsw / poison）与检查消除 / Undefined behavior (nsw / poison) & deleted checks | `computing/software/how-llvm-compiles-your-code/#ch6` |
| 指令选择：SelectionDAG 与 GlobalISel / Instruction selection: SelectionDAG & GlobalISel | `computing/software/how-llvm-compiles-your-code/#ch7` |
| 活跃度分析、干涉图着色与寄存器溢出 / Liveness analysis, graph coloring & register spilling | `computing/software/how-llvm-compiles-your-code/#ch8` |
| PGO 与 ThinLTO 链接时跨文件优化 / PGO & ThinLTO cross-translation-unit optimization | `computing/software/how-llvm-compiles-your-code/#ch9` |
| LLVM 前沿：MLIR、BOLT 与 CSSPGO（2026 年 11 月） / LLVM frontier: MLIR, BOLT & CSSPGO (November 2026) | `computing/software/how-llvm-compiles-your-code/#ch10` |

### Nginx 如何扛住上万并发 / How Nginx Handles Ten Thousand Connections

`computing/software/how-nginx-handles-ten-thousand-connections/` · essay

| 概念 | 深链 |
| --- | --- |
| C10K 问题与 Nginx 440 字节连接槽 / C10K problem & Nginx 440-byte connection slots | `computing/software/how-nginx-handles-ten-thousand-connections/#ch1` |
| Master–Worker 与零停机热重载 / Master–Worker architecture & zero-downtime reload | `computing/software/how-nginx-handles-ten-thousand-connections/#ch2` |
| Nginx epoll 事件循环、惊群与 SO_REUSEPORT / Nginx epoll loop, thundering herd & SO_REUSEPORT | `computing/software/how-nginx-handles-ten-thousand-connections/#ch3` |
| Nginx 请求 11 阶段状态机与 location 优先级 / Nginx 11-phase request pipeline & location precedence | `computing/software/how-nginx-handles-ten-thousand-connections/#ch4` |
| ngx_pool_t 按请求内存池与缓冲区链 / Per-request ngx_pool_t memory pool & buffer chains | `computing/software/how-nginx-handles-ten-thousand-connections/#ch5` |
| 平滑加权轮询（SWRR）均衡算法 / Smooth Weighted Round-Robin (SWRR) | `computing/software/how-nginx-handles-ten-thousand-connections/#ch6` |
| limit_req 共享内存漏桶限流 / limit_req shared-memory leaky-bucket rate limiting | `computing/software/how-nginx-handles-ten-thousand-connections/#ch7` |
| 红黑树定时器与 300 毫秒懒更新 / Red-black timer tree & 300 ms lazy updates | `computing/software/how-nginx-handles-ten-thousand-connections/#ch8` |
| sendfile 零拷贝与 proxy_buffering 解耦 / sendfile zero-copy & proxy_buffering decoupling | `computing/software/how-nginx-handles-ten-thousand-connections/#ch9` |
| QUIC 热重载、Pingora 与 Envoy 架构演进 / QUIC reloads, Pingora & Envoy architectures | `computing/software/how-nginx-handles-ten-thousand-connections/#ch10` |

### PostgreSQL 如何执行一条查询 / How PostgreSQL Runs a Query

`computing/software/how-postgresql-runs-a-query/` · essay

| 概念 | 深链 |
| --- | --- |
| PostgreSQL 查询流水线与火山执行器 / PostgreSQL Query Pipeline & Volcano Executor | `computing/software/how-postgresql-runs-a-query/#ch1` |
| PostgreSQL 代价优化器与扫描路径选择 / PostgreSQL Cost-Based Planner & Scan Crossover | `computing/software/how-postgresql-runs-a-query/#ch2` |
| 8 KiB 分槽页与 HOT 同页更新 / 8 KiB Slotted Pages & HOT Updates | `computing/software/how-postgresql-runs-a-query/#ch3` |
| PostgreSQL MVCC 与快照隔离 / PostgreSQL MVCC & Snapshot Visibility | `computing/software/how-postgresql-runs-a-query/#ch4` |
| AUTOVACUUM、可见性映射与 32 位 XID 回卷 / VACUUM, Visibility Map & 32-Bit XID Wraparound | `computing/software/how-postgresql-runs-a-query/#ch5` |
| shared_buffers 时钟扫描与双缓冲 / shared_buffers Clock Sweep & Double Buffering | `computing/software/how-postgresql-runs-a-query/#ch6` |
| nbtree High Key 并发分裂与右链遍历 / nbtree Lehman & Yao Splits & Right-Links | `computing/software/how-postgresql-runs-a-query/#ch7` |
| PostgreSQL 连接策略与 work_mem 磁盘溢出 / Join Algorithms & work_mem Disk Spills | `computing/software/how-postgresql-runs-a-query/#ch8` |
| PostgreSQL WAL、CRC-32C 与全页写防撕裂 / WAL, CRC-32C & Full-Page Writes | `computing/software/how-postgresql-runs-a-query/#ch9` |
| PostgreSQL 18 异步 I/O、19 在线重构与 pgvector HNSW / PostgreSQL 18 AIO, 19 REPACK & pgvector HNSW Frontier | `computing/software/how-postgresql-runs-a-query/#ch10` |
| PostgreSQL 慢查询与膨胀诊断三问 / Three Questions for Slow or Bloated PostgreSQL Queries | `computing/software/how-postgresql-runs-a-query/#ch11` |

### React 如何更新网页 / How React Updates the DOM

`computing/software/how-react-updates-the-dom/` · essay

| 概念 | 深链 |
| --- | --- |
| Render 与 Commit 两阶段更新 / Two-phase Render and Commit | `computing/software/how-react-updates-the-dom/#ch1` |
| JSX 与 React Element 对象 / JSX and React Element objects | `computing/software/how-react-updates-the-dom/#ch2` |
| Fiber 链表与双缓冲架构 / Fiber linked list and double buffering | `computing/software/how-react-updates-the-dom/#ch3` |
| O(n) 列表协调与 key 身份识别 / O(n) list reconciliation and keys | `computing/software/how-react-updates-the-dom/#ch4` |
| Hook 链表与环形更新队列 / Hooks linked list and circular queue | `computing/software/how-react-updates-the-dom/#ch5` |
| beginWork / completeWork 与子树脏标记 / beginWork, completeWork, and subtreeFlags | `computing/software/how-react-updates-the-dom/#ch6` |
| Commit 三阶段与 useLayoutEffect vs useEffect / Commit phases: useLayoutEffect vs. useEffect | `computing/software/how-react-updates-the-dom/#ch7` |
| 根容器事件委托与微任务自动合批 / Root event delegation and automatic batching | `computing/software/how-react-updates-the-dom/#ch8` |
| 31 位 Lanes 优先级与并发抢占 / 31-bit Lanes and concurrent scheduling | `computing/software/how-react-updates-the-dom/#ch9` |
| React Compiler、RSC、Activity 与 ViewTransition / React Compiler, RSC, Activity, and ViewTransition | `computing/software/how-react-updates-the-dom/#ch10` |

### Redis 如何在微秒级响应 / How Redis Answers in Microseconds

`computing/software/how-redis-answers-in-microseconds/` · essay

| 概念 | 深链 |
| --- | --- |
| Redis 单线程事件循环与锁竞争 / Redis single-threaded event loop & lock avoidance | `computing/software/how-redis-answers-in-microseconds/#ch1` |
| RESP 协议与管道（Pipelining） / RESP wire framing & pipelining | `computing/software/how-redis-answers-in-microseconds/#ch2` |
| redisObject、44 字节 embstr 与 listpack / redisObject, 44-byte embstr & listpack | `computing/software/how-redis-answers-in-microseconds/#ch3` |
| Redis 字典与渐进式 Rehash / Redis dict & progressive rehashing | `computing/software/how-redis-answers-in-microseconds/#ch4` |
| ZSET 有序集合与跳跃表（zskiplist） / Sorted sets (ZSET) & the skiplist | `computing/software/how-redis-answers-in-microseconds/#ch5` |
| Redis 8 多线程网络 I/O（io-threads） / Redis 8 threaded network I/O (io-threads) | `computing/software/how-redis-answers-in-microseconds/#ch6` |
| BGSAVE 写时复制与多部分 AOF 持久化 / BGSAVE fork Copy-on-Write & multi-part AOF | `computing/software/how-redis-answers-in-microseconds/#ch7` |
| Redis 惰性删除与定期采样过期（activeExpireCycle） / Lazy deletion & bounded activeExpireCycle | `computing/software/how-redis-answers-in-microseconds/#ch8` |
| 近似 LRU 采样池与 8 位 Morris 计数器 LFU / Approximate LRU pool & 8-bit Morris LFU | `computing/software/how-redis-answers-in-microseconds/#ch8` |
| Redis Cluster 16,384 哈希槽与 {hash-tag} / Redis Cluster 16,384 hash slots & {hash-tag} | `computing/software/how-redis-answers-in-microseconds/#ch9` |
| SCAN 逆二进制游标与扩缩容遍历 / Reverse-binary SCAN cursor across resizes | `computing/software/how-redis-answers-in-microseconds/#ch9` |
| Redis 8 Vector Sets、kvobj 与无共享架构 / Redis 8 Vector Sets, kvobj & shared-nothing engines | `computing/software/how-redis-answers-in-microseconds/#ch10` |

### 搜索引擎怎样给网页排名：好文章为什么没人来 / How Search Engines Rank Pages, and Why a Good Page Gets No Visitors

`computing/software/how-search-engines-rank-pages/` · essay

| 概念 | 深链 |
| --- | --- |
| 从发布到有人来：六道关 / From published to visited: six gates | `computing/software/how-search-engines-rank-pages/#ch1` |
| 网页怎样被发现、抓取和收录 / How pages are found, crawled and indexed | `computing/software/how-search-engines-rank-pages/#ch2` |
| 倒排索引 / The inverted index | `computing/software/how-search-engines-rank-pages/#ch4` |
| BM25：给词打分 / BM25: scoring by words | `computing/software/how-search-engines-rank-pages/#ch5` |
| 按意思匹配：语义搜索 / Matching by meaning: semantic search | `computing/software/how-search-engines-rank-pages/#ch6` |
| 点击率随排名位置下降 / How clicks fall with search position | `computing/software/how-search-engines-rank-pages/#ch9` |
| AI 答案与零点击搜索（2026） / AI answers and zero-click search (2026) | `computing/software/how-search-engines-rank-pages/#ch10` |

### SQLite 怎么把一整个数据库装进一个文件 / How SQLite Fits a Whole Database in One File

`computing/software/how-sqlite-fits-a-database-in-one-file/` · essay

| 概念 | 深链 |
| --- | --- |
| SQLite 文件格式：100 字节文件头与页 / SQLite file format: the 100-byte header and pages | `computing/software/how-sqlite-fits-a-database-in-one-file/#ch2` |
| SQLite B 树页：cell、varint、serial type 与页分裂 / SQLite B-tree pages: cells, varints, serial types and splits | `computing/software/how-sqlite-fits-a-database-in-one-file/#ch4` |
| SQLite 字节码（VDBE）与查询规划器 / SQLite bytecode (VDBE) and the query planner | `computing/software/how-sqlite-fits-a-database-in-one-file/#ch5` |
| SQLite 回滚日志与原子提交 / SQLite rollback journal and atomic commit | `computing/software/how-sqlite-fits-a-database-in-one-file/#ch6` |
| SQLite WAL 模式与检查点 / SQLite WAL mode and checkpoints | `computing/software/how-sqlite-fits-a-database-in-one-file/#ch7` |
| SQLite 文件锁与单写者 / SQLite file locks and the single writer | `computing/software/how-sqlite-fits-a-database-in-one-file/#ch8` |
| SQLite 前沿：WASM、并发写分支、复制与重写 / SQLite frontier: WASM, concurrent-write branches, replication and rewrites | `computing/software/how-sqlite-fits-a-database-in-one-file/#ch10` |

### Three.js 是怎么把一个场景画出来的 / How Three.js Draws a Scene

`computing/software/how-threejs-draws-a-scene/` · essay

| 概念 | 深链 |
| --- | --- |
| renderer.render() 每一帧做什么 / What renderer.render() does each frame | `computing/software/how-threejs-draws-a-scene/#ch1` |
| 场景图与世界矩阵 / The scene graph and world matrices | `computing/software/how-threejs-draws-a-scene/#ch2` |
| 几何体：顶点、索引和字节 / Geometry: vertices, indices and bytes | `computing/software/how-threejs-draws-a-scene/#ch3` |
| 投影、裁剪空间和深度精度 / Projection, clip space and depth precision | `computing/software/how-threejs-draws-a-scene/#ch4` |
| 视锥体剔除和渲染顺序 / Frustum culling and render order | `computing/software/how-threejs-draws-a-scene/#ch5` |
| 材质怎么变成着色器程序 / How a material becomes a shader program | `computing/software/how-threejs-draws-a-scene/#ch6` |
| MeshStandardMaterial 的光照公式 / The lighting formula of MeshStandardMaterial | `computing/software/how-threejs-draws-a-scene/#ch7` |
| 光栅化、深度测试和透明排序 / Rasterisation, the depth test and transparency | `computing/software/how-threejs-draws-a-scene/#ch8` |
| 纹理过滤、mipmap 和颜色空间 / Texture filtering, mipmaps and colour space | `computing/software/how-threejs-draws-a-scene/#ch9` |
| 阴影贴图、条纹和偏移 / Shadow maps, acne and bias | `computing/software/how-threejs-draws-a-scene/#ch10` |
| draw call 的开销和实例化 / What a draw call costs, and instancing | `computing/software/how-threejs-draws-a-scene/#ch11` |
| 射线拾取 / Picking with a raycaster | `computing/software/how-threejs-draws-a-scene/#ch12` |
| 四元数和球面插值 / Quaternions and slerp | `computing/software/how-threejs-draws-a-scene/#ch12` |
| WebGPU 和 three.js 的新渲染器 / WebGPU and the new three.js renderer | `computing/software/how-threejs-draws-a-scene/#ch13` |

### tmux 为什么断了线还在 / How tmux Keeps Your Session Alive

`computing/software/how-tmux-keeps-sessions-alive/` · essay

| 概念 | 深链 |
| --- | --- |
| 伪终端、行规程与挂断信号 / Pseudo-terminals, the line discipline and the hangup signal | `computing/software/how-tmux-keeps-sessions-alive/#ch2` |
| tmux 的服务器与客户端：守护进程、Unix 套接字与终端交接 / tmux server and client: a daemon, a Unix socket and a handed-over terminal | `computing/software/how-tmux-keeps-sessions-alive/#ch4` |
| tmux 的会话、窗口和窗格 / tmux sessions, windows and panes | `computing/software/how-tmux-keeps-sessions-alive/#ch5` |
| tmux 为什么断线不掉 / Why tmux survives a dropped connection | `computing/software/how-tmux-keeps-sessions-alive/#ch6` |
| tmux 的转义序列解析器与格子表 / tmux's escape-sequence parser and grid | `computing/software/how-tmux-keeps-sessions-alive/#ch7` |
| tmux 的重画、窗口大小与 TERM / tmux redraw, window size and TERM | `computing/software/how-tmux-keeps-sessions-alive/#ch8` |
| tmux 的边界与前沿（2026 年 12 月） / tmux limits and frontier (December 2026) | `computing/software/how-tmux-keeps-sessions-alive/#ch10` |

### V8 是怎么跑起一段 JavaScript 的 / How V8 Runs JavaScript

`computing/software/how-v8-runs-javascript/` · essay

| 概念 | 深链 |
| --- | --- |
| V8 四级执行管线与懒解析 / V8 4-tier execution pipeline & lazy parsing | `computing/software/how-v8-runs-javascript/#ch1` |
| 指针标签、Smi 与指针压缩 / Pointer tagging, Smi & pointer compression | `computing/software/how-v8-runs-javascript/#ch2` |
| 隐藏类（Map）、Slack 追踪与字典模式 / Hidden classes (Maps), slack tracking & dictionary mode | `computing/software/how-v8-runs-javascript/#ch3` |
| 内联缓存（LoadIC）：单态、多态与超态 / Inline caches (LoadIC): monomorphic, polymorphic & megamorphic | `computing/software/how-v8-runs-javascript/#ch4` |
| Ignition 累加器字节码与 FeedbackVector / Ignition accumulator bytecode & FeedbackVector | `computing/software/how-v8-runs-javascript/#ch5` |
| 投机优化、OSR 与去优化退回 / Speculative optimization, OSR & deoptimization bailout | `computing/software/how-v8-runs-javascript/#ch6` |
| 数组 ElementsKind 单向转换格 / Array ElementsKind one-way lattice | `computing/software/how-v8-runs-javascript/#ch7` |
| Orinoco 分代与并发垃圾回收 / Orinoco generational & concurrent garbage collection | `computing/software/how-v8-runs-javascript/#ch8` |
| 事件循环与微任务检查点接缝 / Event loop & microtask checkpoint seam | `computing/software/how-v8-runs-javascript/#ch9` |
| Turboshaft、V8 堆沙箱与 WebAssembly JSPI 前沿 / Turboshaft, V8 Heap Sandbox & WebAssembly JSPI frontier | `computing/software/how-v8-runs-javascript/#ch10` |

### 点一下“登录”之后发生了什么 / What Happens When You Click Sign In

`computing/software/how-web-login-works/` · essay

| 概念 | 深链 |
| --- | --- |
| Cookie 与会话：无状态 HTTP 上的登录状态 / Cookies and sessions: login state on stateless HTTP | `computing/software/how-web-login-works/#ch2` |
| 密码存储：加盐与慢哈希 / Password storage: salts and slow hashes | `computing/software/how-web-login-works/#ch3` |
| OAuth 2.0 与 OpenID Connect 授权码流程（state 与 PKCE） / OAuth 2.0 and OpenID Connect authorization-code flow (state and PKCE) | `computing/software/how-web-login-works/#ch5` |
| JWT、ID Token 与 JWKS 验签 / JWTs, ID tokens and JWKS verification | `computing/software/how-web-login-works/#ch6` |
| 单点登录：一个登录中心，多个产品 / Single sign-on: one sign-in service, many products | `computing/software/how-web-login-works/#ch7` |
| 通行密钥（Passkey）与 WebAuthn / Passkeys and WebAuthn | `computing/software/how-web-login-works/#ch8` |
| 网页登录的前沿（2026 年） / The web sign-in frontier (2026) | `computing/software/how-web-login-works/#ch10` |

### 当着所有人的面约定一个秘密 / Agreeing on a Secret in Plain Sight

`computing/systems/a-secret-in-public/` · essay

| 概念 | 深链 |
| --- | --- |
| 密钥分发问题 / The key-distribution problem | `computing/systems/a-secret-in-public/#ch1` |
| 模运算与有限域 / Modular arithmetic and finite fields | `computing/systems/a-secret-in-public/#mod` |
| 单向函数与离散对数 / One-way functions and the discrete logarithm | `computing/systems/a-secret-in-public/#ch2` |
| Diffie–Hellman 密钥交换与中间人攻击 / Diffie–Hellman key exchange and the man in the middle | `computing/systems/a-secret-in-public/#ch3` |
| RSA 签名、可塑性与填充 / RSA signatures, malleability and padding | `computing/systems/a-secret-in-public/#ch4` |
| 椭圆曲线密码 / Elliptic-curve cryptography | `computing/systems/a-secret-in-public/#ch5` |
| 签名、证书链与 TLS 握手 / Signatures, certificate chains and the TLS handshake | `computing/systems/a-secret-in-public/#ch6` |
| 安全位数与数域筛 / Bits of security and the number field sieve | `computing/systems/a-secret-in-public/#ch7` |
| 量子威胁：Shor、Grover 与先存后解 / The quantum threat: Shor, Grover, harvest now decrypt later | `computing/systems/a-secret-in-public/#ch8` |
| 格、LWE 与 ML-KEM / Lattices, learning with errors and ML-KEM | `computing/systems/a-secret-in-public/#ch9` |
| 后量子迁移的前沿（2026 年） / The post-quantum frontier (2026) | `computing/systems/a-secret-in-public/#ch10` |

### 没有人管账，账本怎么对得上 / How a Blockchain Agrees

`computing/systems/how-a-blockchain-agrees/` · essay

| 概念 | 深链 |
| --- | --- |
| 哈希链：改一页，后面每一页都要重做 / Hash chains: change one page and every later page must be redone | `computing/systems/how-a-blockchain-agrees/#ch1` |
| 默克尔树与默克尔证明 / Merkle trees and Merkle proofs | `computing/systems/how-a-blockchain-agrees/#ch2` |
| 工作量证明、出块间隔与难度调整 / Proof of work, block intervals and difficulty adjustment | `computing/systems/how-a-blockchain-agrees/#ch3` |
| 双花与确认数：中本聪的追赶概率 / Double spends and confirmations: Nakamoto's catch-up probability | `computing/systems/how-a-blockchain-agrees/#ch4` |
| 权益证明与拜占庭容错：为什么要三分之二 / Proof of stake and Byzantine fault tolerance: why two thirds | `computing/systems/how-a-blockchain-agrees/#ch5` |
| 激励、自私挖矿与 51% 攻击的成本 / Incentives, selfish mining and the cost of a 51% attack | `computing/systems/how-a-blockchain-agrees/#ch6` |
| 智能合约：账本上的状态机 / Smart contracts: a state machine on the ledger | `computing/systems/how-a-blockchain-agrees/#ch7` |
| 区块链前沿（2026 年 12 月）：吞吐量、最终性和能耗 / Blockchain frontier (December 2026): throughput, finality and energy | `computing/systems/how-a-blockchain-agrees/#ch8` |

### 数据库的事务到底保证了什么 / What a Database Transaction Actually Guarantees

`computing/systems/how-a-database-keeps-its-promises/` · essay

| 概念 | 深链 |
| --- | --- |
| 事务与 ACID：四个字母各管什么 / Transactions and ACID: what each letter promises | `computing/systems/how-a-database-keeps-its-promises/#ch1` |
| 隔离级别与五种并发异常 / Isolation levels and the five concurrency anomalies | `computing/systems/how-a-database-keeps-its-promises/#ch2` |
| 可串行化、冲突图与两阶段锁 / Serializability, the conflict graph and two-phase locking | `computing/systems/how-a-database-keeps-its-promises/#ch3` |
| 多版本、快照隔离与写偏斜 / Multiversioning, snapshot isolation and write skew | `computing/systems/how-a-database-keeps-its-promises/#ch5` |
| 预写日志与崩溃恢复（ARIES 的想法） / Write-ahead logging and crash recovery (the ARIES idea) | `computing/systems/how-a-database-keeps-its-promises/#ch6` |
| 事务的前沿：确定性数据库、同步时钟与分布式 SQL / Transaction frontier: deterministic databases, synchronized clocks, distributed SQL | `computing/systems/how-a-database-keeps-its-promises/#ch10` |

### 一颗 CPU 怎么同时跑一百个程序 / How One CPU Runs a Hundred Programs at Once

`computing/systems/how-an-os-shares-a-cpu/` · essay

| 概念 | 深链 |
| --- | --- |
| 进程、线程与上下文切换 / Processes, threads and the context switch | `computing/systems/how-an-os-shares-a-cpu/#ch1` |
| 调度的两把尺子：周转时间与响应时间 / Two yardsticks for a scheduler: turnaround and response time | `computing/systems/how-an-os-shares-a-cpu/#ch2` |
| 多级反馈队列：用过去猜未来 / The multilevel feedback queue: guessing the future from the past | `computing/systems/how-an-os-shares-a-cpu/#ch4` |
| 按份额分：彩票、步长与虚拟运行时间 / Proportional share: lottery, stride and virtual runtime | `computing/systems/how-an-os-shares-a-cpu/#ch5` |
| 优先级反转与优先级继承 / Priority inversion and priority inheritance | `computing/systems/how-an-os-shares-a-cpu/#ch6` |
| 调度的前沿：EEVDF、sched_ext 与大小核 / The scheduling frontier: EEVDF, sched_ext and hybrid cores | `computing/systems/how-an-os-shares-a-cpu/#ch9` |

### 数据库索引怎么从一亿行里找到一行 / How Database Indexes Work: B-Trees vs LSM Trees

`computing/systems/how-data-is-found-on-disk/` · essay

| 概念 | 深链 |
| --- | --- |
| B 树：扇出几百，一亿行三四层 / B-trees: a fan-out of hundreds, three or four levels | `computing/systems/how-data-is-found-on-disk/#ch2` |
| 联合索引、最左前缀与覆盖索引 / Composite indexes, the leftmost prefix and covering indexes | `computing/systems/how-data-is-found-on-disk/#ch4` |
| LSM 树：攒成一批，顺序写下，后台合并 / LSM trees: batch in memory, write in order, merge later | `computing/systems/how-data-is-found-on-disk/#ch5` |
| 布隆过滤器：不读盘就知道这里没有 / Bloom filters: knowing a key is absent without looking | `computing/systems/how-data-is-found-on-disk/#ch6` |
| 读放大、写放大、空间放大不能三样都要 / Read, write and space amplification: you cannot have all three | `computing/systems/how-data-is-found-on-disk/#ch7` |
| 存储引擎的前沿：学习型索引、向量索引、对象存储 / Storage engine frontier: learned indexes, vector indexes, object storage | `computing/systems/how-data-is-found-on-disk/#ch10` |

### 几台随时会坏的机器怎么说出同一个答案 / How Machines That Can Fail Agree on One Answer

`computing/systems/how-machines-agree/` · essay

| 概念 | 深链 |
| --- | --- |
| 两将军问题与 FLP 不可能性 / Two Generals and FLP Impossibility | `computing/systems/how-machines-agree/#ch2` |
| 多数派交集与 Paxos 两阶段 / Majority Intersection and Paxos | `computing/systems/how-machines-agree/#ch3` |
| Raft：任期选主、日志复制与图 8 提交规则 / Raft: Leader Election, Log Replication, and Figure 8 | `computing/systems/how-machines-agree/#ch4` |
| 线性一致性、顺序一致性与 CRDT / Linearizability, Sequential Consistency, and CRDTs | `computing/systems/how-machines-agree/#ch6` |
| CAP、PACELC 与时钟租约的边界 / CAP, PACELC, Clocks, and Leases | `computing/systems/how-machines-agree/#ch7` |
| 共识的前沿：EPaxos、灵活法定人数、HLC 与形式化验证 / Consensus Frontier: EPaxos, Flexible Quorums, HLC, and Verified Raft | `computing/systems/how-machines-agree/#ch10` |

### 一张加密图片是怎么被解开的 / How an Encrypted Local Image Gets Decoded

`computing/systems/how-to-crack-an-encrypted-image/` · essay

| 概念 | 深链 |
| --- | --- |
| 混合加密容器与 PKCS#7 填充 / Hybrid Encrypted Container & PKCS#7 Padding | `computing/systems/how-to-crack-an-encrypted-image/#ch1` |
| 异或自反性与魔数反推 / XOR Involution & Trailer Key Recovery | `computing/systems/how-to-crack-an-encrypted-image/#ch2` |
| AES-ECB 与 CBC 的密文指纹 / AES-ECB vs CBC Ciphertext Fingerprints | `computing/systems/how-to-crack-an-encrypted-image/#ch3` |
| 已知明文校验与碰撞概率 / Known-Plaintext Oracle & Collision Probability | `computing/systems/how-to-crack-an-encrypted-image/#ch4` |
| 进程内存扫描与瞬时密钥窗口 / Process Memory Scanning & Ephemeral Key Windows | `computing/systems/how-to-crack-an-encrypted-image/#ch5` |
| ARM64 调用约定与断点排查 / ARM64 Calling Convention & Breakpoint Triage | `computing/systems/how-to-crack-an-encrypted-image/#ch6` |
| ARM64 ADRP 相对寻址与 ASLR / ARM64 ADRP Addressing & ASLR | `computing/systems/how-to-crack-an-encrypted-image/#ch7` |
| sret 返回指针与 libc++ std::string 布局 / sret Return Pointer & libc++ std::string Layout | `computing/systems/how-to-crack-an-encrypted-image/#ch8` |

### 两个线程为什么会把程序弄坏：竞态、锁与死锁 / Why Concurrent Programs Break: Race Conditions, Locks and Deadlock

`computing/systems/why-concurrent-programs-break/` · essay

| 概念 | 深链 |
| --- | --- |
| 线程交错：为什么并发的错误难复现 / Thread interleavings: why race bugs are hard to reproduce | `computing/systems/why-concurrent-programs-break/#ch1` |
| 互斥锁与临界区 / Mutexes and critical sections | `computing/systems/why-concurrent-programs-break/#ch2` |
| 条件变量与信号量 / Condition variables and semaphores | `computing/systems/why-concurrent-programs-break/#ch3` |
| 死锁：四个必要条件与锁排序 / Deadlock: four conditions and lock ordering | `computing/systems/why-concurrent-programs-break/#ch4` |
| 无锁编程、CAS 循环与 ABA 问题 / Lock-free programming, the CAS loop and the ABA problem | `computing/systems/why-concurrent-programs-break/#ch5` |
| 消息传递：通道、actor 与 async/await / Message passing: channels, actors and async/await | `computing/systems/why-concurrent-programs-break/#ch7` |
| 并发编程的前沿（2026） / The frontier of concurrent programming (2026) | `computing/systems/why-concurrent-programs-break/#ch9` |

### 农历是怎么算的：闰年、闰月和二十四节气 / Why Do We Have Leap Years? How Solar and Lunar Calendars Work

`earth/astronomy/how-calendars-keep-time/` · essay

| 概念 | 深链 |
| --- | --- |
| 闰年：为什么四年多一天 / Leap years | `earth/astronomy/how-calendars-keep-time/#ch1` |
| 阳历、阴历和阴阳合历 / Solar, lunar and lunisolar calendars | `earth/astronomy/how-calendars-keep-time/#ch2` |
| 格里高利历改革 / The Gregorian calendar reform | `earth/astronomy/how-calendars-keep-time/#ch4` |
| 伊斯兰历：只跟月亮的历法 / The Islamic calendar | `earth/astronomy/how-calendars-keep-time/#ch5` |
| 二十四节气 / The 24 solar terms | `earth/astronomy/how-calendars-keep-time/#ch8` |
| 农历的闰月 / The Chinese leap month | `earth/astronomy/how-calendars-keep-time/#ch9` |
| 历法里还没定下来的事（2026） / What is still unsettled in calendars (2026) | `earth/astronomy/how-calendars-keep-time/#ch10` |

### 恒星的一生 / The Life Cycle of a Star: How Stars Live and Die

`earth/astronomy/how-stars-live-and-die/` · essay

| 概念 | 深链 |
| --- | --- |
| 流体静力平衡：恒星为什么稳 / Hydrostatic equilibrium: why stars are stable | `earth/astronomy/how-stars-live-and-die/#ch2` |
| 主序寿命：越重越短命 / Main-sequence lifetime: heavy stars die young | `earth/astronomy/how-stars-live-and-die/#ch3` |
| 赫罗图与星团定年 / The Hertzsprung–Russell diagram and cluster ages | `earth/astronomy/how-stars-live-and-die/#ch4` |
| 白矮星、简并压与钱德拉塞卡极限 / White dwarfs, degeneracy pressure and the Chandrasekhar limit | `earth/astronomy/how-stars-live-and-die/#ch6` |
| 核心塌缩超新星与中子星 / Core-collapse supernovae and neutron stars | `earth/astronomy/how-stars-live-and-die/#ch8` |
| 恒星核合成：元素从哪来 / Stellar nucleosynthesis: where elements come from | `earth/astronomy/how-stars-live-and-die/#ch9` |
| 恒星研究的前沿（2026） / Open questions about stars (2026) | `earth/astronomy/how-stars-live-and-die/#ch10` |

### 太阳系是怎么形成的：从一团气体到八颗行星 / How Did the Solar System Form? From Gas Cloud to Planets

`earth/astronomy/how-the-solar-system-formed/` · essay

| 概念 | 深链 |
| --- | --- |
| 星云假说：旋转的云塌成盘 / The nebular hypothesis: a turning cloud becomes a disc | `earth/astronomy/how-the-solar-system-formed/#ch2` |
| 雪线：哪里能结冰 / The snow line: where ice can form | `earth/astronomy/how-the-solar-system-formed/#ch3` |
| 从尘埃到行星：星子与吸积 / From dust to planets: planetesimals and accretion | `earth/astronomy/how-the-solar-system-formed/#ch4` |
| 行星迁移：巨行星搬过家 / Planetary migration: the giants moved | `earth/astronomy/how-the-solar-system-formed/#ch6` |
| 大碰撞：月球的来历 / The giant impact: how the Moon formed | `earth/astronomy/how-the-solar-system-formed/#ch7` |
| 陨石定年：太阳系的年龄 / Dating meteorites: the age of the Solar System | `earth/astronomy/how-the-solar-system-formed/#ch8` |
| 行星形成的前沿（2026） / Open questions about planet formation (2026) | `earth/astronomy/how-the-solar-system-formed/#ch10` |

### 极光是怎么形成的，太阳风暴有多危险 / What Causes the Northern Lights? Solar Storms and Earth's Magnetic Field

`earth/astronomy/what-causes-the-northern-lights/` · essay

| 概念 | 深链 |
| --- | --- |
| 极光的颜色：谁来得及发光 / The colours of the aurora: which atoms get to shine | `earth/astronomy/what-causes-the-northern-lights/#ch2` |
| 磁层与磁镜：为什么不会直接灌进来 / The magnetosphere and the magnetic mirror | `earth/astronomy/what-causes-the-northern-lights/#ch4` |
| 磁尾与亚暴：攒够了才放 / The magnetic tail and substorms: load, then release | `earth/astronomy/what-causes-the-northern-lights/#ch5` |
| 极光圈与 Kp 指数 / The auroral oval and the Kp index | `earth/astronomy/what-causes-the-northern-lights/#ch6` |
| 太阳风与日冕物质抛射：多久到，准不准 / Solar wind and coronal mass ejections: when they arrive | `earth/astronomy/what-causes-the-northern-lights/#ch7` |
| 太阳风暴的风险：电网、卫星、导航 / Solar storm risk: grids, satellites and GPS | `earth/astronomy/what-causes-the-northern-lights/#ch8` |
| 别的行星的极光与没弄懂的事（2026） / Auroras elsewhere and open questions (2026) | `earth/astronomy/what-causes-the-northern-lights/#ch10` |

### 潮汐是怎么形成的，为什么一天涨两次 / What Causes Tides, and Why Are There Two High Tides a Day?

`earth/astronomy/what-causes-tides/` · essay

| 概念 | 深链 |
| --- | --- |
| 引潮力：两处引力的差 / Tide-raising force: a difference in gravity | `earth/astronomy/what-causes-tides/#ch1` |
| 为什么一天涨两次潮 / Why there are two high tides a day | `earth/astronomy/what-causes-tides/#ch2` |
| 大潮和小潮 / Spring and neap tides | `earth/astronomy/what-causes-tides/#ch4` |
| 无潮点和旋转的潮波 / Amphidromic points and rotating tides | `earth/astronomy/what-causes-tides/#ch5` |
| 海湾共振与涌潮 / Tidal resonance in bays, and tidal bores | `earth/astronomy/what-causes-tides/#ch7` |
| 分潮与潮汐表 / Tidal constituents and tide tables | `earth/astronomy/what-causes-tides/#ch8` |
| 潮汐研究的前沿（2026） / The frontier of tide research (2026) | `earth/astronomy/what-causes-tides/#ch10` |

### 暗物质是什么，和暗能量有什么区别 / What Is Dark Matter? Dark Matter vs Dark Energy

`earth/astronomy/what-dark-matter-is/` · essay

| 概念 | 深链 |
| --- | --- |
| 暗物质可能是什么 / What dark matter could be made of | `earth/astronomy/what-dark-matter-is/#ch8` |
| 星系的旋转曲线 / Galaxy rotation curves | `earth/astronomy/what-dark-matter-is/#ch2` |
| 星系团缺的质量与子弹星系团 / Missing mass in clusters and the Bullet Cluster | `earth/astronomy/what-dark-matter-is/#ch5` |
| 宇宙微波背景的声波峰 / The peaks in the cosmic microwave background | `earth/astronomy/what-dark-matter-is/#ch6` |
| 修正引力 MOND / Modified gravity (MOND) | `earth/astronomy/what-dark-matter-is/#ch10` |
| 暗能量，和暗物质的区别 / Dark energy, and how it differs from dark matter | `earth/astronomy/what-dark-matter-is/#ch11` |
| 暗物质搜寻到了哪一步（2026） / The search for dark matter (2026) | `earth/astronomy/what-dark-matter-is/#ch9` |

### 费米悖论：宇宙这么大，外星人在哪里 / The Fermi Paradox Explained: The Drake Equation and Where Everybody Is

`earth/astronomy/where-is-everybody/` · essay

| 概念 | 深链 |
| --- | --- |
| 德雷克公式 / The Drake equation | `earth/astronomy/where-is-everybody/#ch2` |
| 费米悖论与不确定性 / The Fermi paradox and uncertainty | `earth/astronomy/where-is-everybody/#ch4` |
| 走遍银河要多久 / How long it takes to cross the galaxy | `earth/astronomy/where-is-everybody/#ch5` |
| 寻找外星信号：我们听了多少 / SETI: how much we have searched | `earth/astronomy/where-is-everybody/#ch6` |
| 大过滤器 / The great filter | `earth/astronomy/where-is-everybody/#ch7` |
| 观测选择效应 / Observation selection effects | `earth/astronomy/where-is-everybody/#ch8` |
| 寻找外星生命到了哪一步（2026） / The search for life beyond Earth (2026) | `earth/astronomy/where-is-everybody/#ch10` |

### 台风是怎么形成的，和飓风有什么区别 / How Do Hurricanes Form? Hurricane vs Typhoon vs Cyclone

`earth/climate/how-hurricanes-form/` · essay

| 概念 | 深链 |
| --- | --- |
| 台风形成的六个条件 / Six conditions a hurricane needs to form | `earth/climate/how-hurricanes-form/#ch2` |
| 角动量、眼和眼墙：台风为什么会转 / Angular momentum, the eye and the eyewall: why hurricanes spin | `earth/climate/how-hurricanes-form/#ch4` |
| 台风的收支：风速为什么有上限 / A storm’s income and spending: why wind speed has a limit | `earth/climate/how-hurricanes-form/#ch6` |
| 登陆、风切变和冷尾迹：什么让台风减弱 / Land, wind shear and the cold wake: what weakens a hurricane | `earth/climate/how-hurricanes-form/#ch7` |
| 预测锥和预报圆是什么意思 / What the forecast cone means | `earth/climate/how-hurricanes-form/#ch8` |
| 风暴潮：风把海水推上岸 / Storm surge: wind pushes the sea ashore | `earth/climate/how-hurricanes-form/#ch9` |
| 气候变暖与台风，快速增强（2026） / Climate change, hurricanes and rapid intensification (2026) | `earth/climate/how-hurricanes-form/#ch10` |

### 闪电是怎么形成的？雷声又是怎么来的 / How Does Lightning Form, and What Causes Thunder?

`earth/climate/how-lightning-forms/` · essay

| 概念 | 深链 |
| --- | --- |
| 雷雨云怎样带电 / How a thundercloud becomes charged | `earth/climate/how-lightning-forms/#ch1` |
| 梯级先导和回击：闪电从上往下还是从下往上 / Stepped leader and return stroke: does lightning go up or down? | `earth/climate/how-lightning-forms/#ch3` |
| 闪电为什么总打高的东西 / Why lightning strikes tall objects | `earth/climate/how-lightning-forms/#ch4` |
| 雷声是怎么来的，为什么隆隆响 / What causes thunder, and why it rumbles | `earth/climate/how-lightning-forms/#ch5` |
| 打雷离你有多远 / How far away is lightning | `earth/climate/how-lightning-forms/#ch6` |
| 避雷针的原理和滚球法 / Lightning rods and the rolling sphere method | `earth/climate/how-lightning-forms/#ch8` |
| 一道闪电有多少电，能发电吗 / How much energy is in a lightning bolt | `earth/climate/how-lightning-forms/#ch7` |
| 闪电的前沿：最长的闪电、X 射线和第一个火花（2026） / The lightning frontier: longest flash, X-rays and the first spark (2026) | `earth/climate/how-lightning-forms/#ch10` |

### 洋流是怎么形成的，厄尔尼诺和拉尼娜有什么区别 / What Causes Ocean Currents? And How El Niño and La Niña Differ

`earth/climate/how-ocean-currents-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 埃克曼输送：风推水，水往旁边走 / Ekman transport: wind pushes, water goes sideways | `earth/climate/how-ocean-currents-work/#ch1` |
| 副热带环流与西边界急流：黑潮和湾流 / Ocean gyres and western jets: the Gulf Stream and the Kuroshio | `earth/climate/how-ocean-currents-work/#ch3` |
| 温盐环流：冷而咸的水沉进深海 / Thermohaline circulation: cold, salty water sinks | `earth/climate/how-ocean-currents-work/#ch4` |
| 上升流与渔场 / Upwelling and fishing grounds | `earth/climate/how-ocean-currents-work/#ch6` |
| 厄尔尼诺和拉尼娜 / El Niño and La Niña | `earth/climate/how-ocean-currents-work/#ch8` |
| 大西洋翻转环流会不会突然停下 / Could the Atlantic overturning suddenly stop? | `earth/climate/how-ocean-currents-work/#ch9` |
| 洋流与厄尔尼诺研究的前沿（2026） / The frontier of ocean circulation and El Niño (2026) | `earth/climate/how-ocean-currents-work/#ch10` |

### 天气预报是怎么算出来的 / How Weather Is Forecast

`earth/climate/how-weather-is-forecast/` · essay

| 概念 | 深链 |
| --- | --- |
| 地转偏向力与地转风：风为什么绕着低压转 / The Coriolis force and geostrophic wind: why wind circles a low | `earth/climate/how-weather-is-forecast/#ch1` |
| 热成风、斜压不稳定与锋面：温带气旋怎样长出来 / Thermal wind, baroclinic instability and fronts: how mid-latitude cyclones grow | `earth/climate/how-weather-is-forecast/#ch2` |
| 数值天气预报：把大气切成格子往前算 / Numerical weather prediction: stepping a gridded atmosphere forward | `earth/climate/how-weather-is-forecast/#ch3` |
| 资料同化：把观测揉进模型得到“现在” / Data assimilation: blending observations into the model to find 'now' | `earth/climate/how-weather-is-forecast/#ch4` |
| 可预报的期限：误差两天翻一倍，推不过两周 / The limit of predictability: errors double in two days, forecasts stop near two weeks | `earth/climate/how-weather-is-forecast/#ch5` |
| 集合预报与概率预报：“降水概率 70%”是什么意思 / Ensemble and probability forecasts: what '70% chance of rain' means | `earth/climate/how-weather-is-forecast/#ch6` |
| 台风是一台热机：潜在强度 / A tropical cyclone is a heat engine: potential intensity | `earth/climate/how-weather-is-forecast/#ch7` |
| 天气预报的前沿（2026）：机器学习模型和物理模型 / The weather-forecasting frontier (2026): machine-learning and physics models | `earth/climate/how-weather-is-forecast/#ch8` |

### 冰河时期是怎么来的：米兰科维奇循环 / What Caused the Ice Ages? Milankovitch Cycles Explained

`earth/climate/what-causes-ice-ages/` · essay

| 概念 | 深链 |
| --- | --- |
| 米兰科维奇循环：轨道的三种摇晃 / Milankovitch cycles: the three wobbles of the orbit | `earth/climate/what-causes-ice-ages/#ch3` |
| 夏季阳光：北纬 65° 的雪化不化得完 / Summer sunlight: whether the snow at 65° north melts | `earth/climate/what-causes-ice-ages/#ch4` |
| 冰芯、海底沉积、黄土与石笋：过去气候的四种记录 / Ice cores, sea-floor mud, loess and caves: four records of past climate | `earth/climate/what-causes-ice-ages/#ch2` |
| 长得慢，化得快：冰期是怎么结束的 / Slow to grow, quick to melt: how glacials end | `earth/climate/what-causes-ice-ages/#ch7` |
| 十万年难题与中更新世转型 / The 100,000-year problem and the mid-Pleistocene transition | `earth/climate/what-causes-ice-ages/#ch8` |
| 冰期里的二氧化碳：放大器，不是发令枪 / Carbon dioxide in the glacial cycles: an amplifier, not the trigger | `earth/climate/what-causes-ice-ages/#ch6` |
| 冰期研究的前沿（2026） / The frontier of ice age research (2026) | `earth/climate/what-causes-ice-ages/#ch10` |

### 三大类岩石是怎么形成的，又怎么知道它几岁 / The Rock Cycle: Three Types of Rock and How We Know Their Age

`earth/geo/how-rocks-form/` · essay

| 概念 | 深链 |
| --- | --- |
| 三大类岩石 / The three types of rock | `earth/geo/how-rocks-form/#ch1` |
| 冷却快慢与晶体大小 / Cooling rate and crystal size | `earth/geo/how-rocks-form/#ch3` |
| 岩石循环的多条路径 / Paths through the rock cycle | `earth/geo/how-rocks-form/#ch6` |
| 地层与相对年龄 / Rock layers and relative age | `earth/geo/how-rocks-form/#ch7` |
| 铀铅法测年 / Uranium–lead dating | `earth/geo/how-rocks-form/#ch8` |
| 地质年代表 / The geological time scale | `earth/geo/how-rocks-form/#ch9` |
| 测年前沿（2026） / The frontier of dating rocks (2026) | `earth/geo/how-rocks-form/#ch10` |

### “7 级”到底是什么意思 / What “Magnitude 7” Really Means

`earth/geo/what-magnitude-means/` · essay

| 概念 | 深链 |
| --- | --- |
| 粘滑与弹性回跳 / Stick–slip and elastic rebound | `earth/geo/what-magnitude-means/#ch1` |
| 矩震级 / Moment magnitude | `earth/geo/what-magnitude-means/#ch2` |
| 烈度与衰减 / Intensity and attenuation | `earth/geo/what-magnitude-means/#ch3` |
| S−P 定位与地震预警 / S−P location and earthquake early warning | `earth/geo/what-magnitude-means/#ch4` |
| 弹簧木块网格（Burridge–Knopoff / OFC） / Spring-block sheet (Burridge–Knopoff / OFC) | `earth/geo/what-magnitude-means/#ch5` |
| 古登堡—里克特定律 / Gutenberg–Richter law | `earth/geo/what-magnitude-means/#ch6` |
| 大森定律与余震概率 / Omori's law and aftershock probability | `earth/geo/what-magnitude-means/#ch7` |
| 为什么地震报不准 / Why earthquakes can't be predicted | `earth/geo/what-magnitude-means/#ch8` |

### 火山为什么会喷发，为什么有的流、有的炸 / Why Do Volcanoes Erupt? Magma, Gas and Types of Volcanoes

`earth/geo/why-volcanoes-erupt/` · essay

| 概念 | 深链 |
| --- | --- |
| 岩浆的生成与上升 / How magma forms and rises | `earth/geo/why-volcanoes-erupt/#ch1` |
| 岩浆里的气体析出 / Gas coming out of magma | `earth/geo/why-volcanoes-erupt/#ch2` |
| 溢流还是爆发 / Effusive or explosive eruption | `earth/geo/why-volcanoes-erupt/#ch4` |
| 火山的类型与形状 / Types of volcanoes | `earth/geo/why-volcanoes-erupt/#ch5` |
| 灰柱与碎屑流 / Ash columns and pyroclastic flows | `earth/geo/why-volcanoes-erupt/#ch7` |
| 火山爆发指数 / Volcanic Explosivity Index | `earth/geo/why-volcanoes-erupt/#ch8` |
| 火山喷发预报的前沿（2026） / The frontier of eruption forecasting (2026) | `earth/geo/why-volcanoes-erupt/#ch10` |

### 为什么有的国家富 / Why Some Countries Got Rich

`economics/growth/why-some-countries-got-rich/` · essay

| 概念 | 深链 |
| --- | --- |
| 索洛模型：稳态、收敛与资本的极限 / Solow Model: Steady State, Convergence and the Limits of Capital | `economics/growth/why-some-countries-got-rich/#ch3` |
| 想法的非竞争性与半内生增长 / Non-rival Ideas and Semi-endogenous Growth | `economics/growth/why-some-countries-got-rich/#ch6` |
| 赖特定律：累计产量翻倍，成本降一截 / Wright's Law: Each Doubling of Output Cuts Cost | `economics/growth/why-some-countries-got-rich/#ch7` |
| 人口与增长：劳动年龄人口见顶以后 / Demographics and Growth: After the Working-Age Peak | `economics/growth/why-some-countries-got-rich/#ch8` |
| 制度、追赶与中等收入陷阱 / Institutions, Catch-up and the Middle-Income Trap | `economics/growth/why-some-countries-got-rich/#ch8` |
| AI 能把生产率提高多少：任务模型、J 曲线与证据 / How Much Can AI Raise Productivity: Task Models, the J-Curve and the Evidence | `economics/growth/why-some-countries-got-rich/#ch9` |

### 工资是怎么定出来的，AI 会改什么 / Where Wages Come From, and What AI Changes

`economics/labour/where-wages-come-from/` · essay

| 概念 | 深链 |
| --- | --- |
| 工资与边际产出 / Wages and marginal product | `economics/labour/where-wages-come-from/#ch1` |
| 买方垄断与最低工资 / Monopsony and the minimum wage | `economics/labour/where-wages-come-from/#ch2` |
| 技能溢价：教育与技术的赛跑 / The skill premium: the race between education and technology | `economics/labour/where-wages-come-from/#ch4` |
| 任务模型：替代效应、生产率效应与新任务 / The task model: displacement, productivity and new tasks | `economics/labour/where-wages-come-from/#ch6` |
| 鲍莫尔成本病 / Baumol's cost disease | `economics/labour/where-wages-come-from/#ch8` |
| AI 与就业的证据 / Evidence on AI and jobs | `economics/labour/where-wages-come-from/#ch10` |

### 物价为什么会涨，又为什么会跌 / What Makes Prices Rise, and Fall

`economics/macro/what-makes-prices-rise/` · essay

| 概念 | 深链 |
| --- | --- |
| 需求拉动与成本推动：两种通胀 / Demand-pull and cost-push: two kinds of inflation | `economics/macro/what-makes-prices-rise/#ch2` |
| 菲利普斯曲线的斜率：变平、移动和弯曲的证据 / The Phillips curve's slope: evidence that it flattened, shifted and bends | `economics/macro/what-makes-prices-rise/#ch3` |
| 通胀预期：锚住与松动 / Inflation expectations: anchored and de-anchored | `economics/macro/what-makes-prices-rise/#ch4` |
| 工资–物价螺旋与压通胀的代价 / Wage–price spirals and the cost of disinflation | `economics/macro/what-makes-prices-rise/#ch5` |
| 通缩与债务通缩：日本与中国 / Deflation and debt deflation: Japan and China | `economics/macro/what-makes-prices-rise/#ch7` |
| 铸币税与恶性通胀 / Seigniorage and hyperinflation | `economics/macro/what-makes-prices-rise/#ch9` |
| 2021–2026 年通胀的分解证据 / Decomposing the 2021–2026 inflations | `economics/macro/what-makes-prices-rise/#ch10` |

### 经济为什么会突然少生产一截 / Why the Economy Suddenly Produces Less

`economics/macro/why-recessions-happen/` · essay

| 概念 | 深链 |
| --- | --- |
| 节约悖论：所有人一起省钱 / The paradox of thrift | `economics/macro/why-recessions-happen/#ch1` |
| 加速数：投资跟着销售的变化走 / The accelerator principle | `economics/macro/why-recessions-happen/#ch2` |
| 乘数–加速数：周期为什么会自己摆 / Why cycles oscillate: multiplier–accelerator | `economics/macro/why-recessions-happen/#ch3` |
| 库存周期与牛鞭效应 / Inventory cycles and the bullwhip effect | `economics/macro/why-recessions-happen/#ch4` |
| 资产负债表衰退：一起还债 / Balance-sheet recessions | `economics/macro/why-recessions-happen/#ch6` |
| 自动稳定器与政策时滞 / Automatic stabilisers and policy lags | `economics/macro/why-recessions-happen/#ch7` |
| 领先指标与衰退预测的记录 / Leading indicators and the forecasting record | `economics/macro/why-recessions-happen/#ch8` |
| 2020 年以来的衰退与预测（前沿） / Recessions and recession calls since 2020 (frontier) | `economics/macro/why-recessions-happen/#ch9` |

### 电价是怎么定出来的 / How Electricity Is Priced

`economics/markets/how-electricity-is-priced/` · essay

| 概念 | 深链 |
| --- | --- |
| 优先顺序与边际定价 / The merit order and marginal pricing | `economics/markets/how-electricity-is-priced/#ch2` |
| 稀缺电价：需求几乎不动时的价格 / Scarcity pricing with near-vertical demand | `economics/markets/how-electricity-is-priced/#ch4` |
| 风光、鸭子曲线与负电价 / Renewables, the duck curve and negative prices | `economics/markets/how-electricity-is-priced/#ch6` |
| 储能套利：低买高卖，再压平价差 / Storage arbitrage: buying the trough, selling the peak | `economics/markets/how-electricity-is-priced/#ch7` |
| 缺失的钱与容量电价 / The missing money and capacity payments | `economics/markets/how-electricity-is-priced/#ch8` |
| 度电成本 LCOE 与捕获价格 / LCOE and the capture price | `economics/markets/how-electricity-is-priced/#ch10` |
| 电力市场前沿（2026 年 12 月） / The electricity-market frontier (December 2026) | `economics/markets/how-electricity-is-priced/#ch11` |

### 网站广告是怎么赚钱的：一次展示背后的竞价 / How Ad Auctions Work, and How Much AdSense Pays a Web Page

`economics/markets/how-online-ads-pay-a-page/` · essay

| 概念 | 深链 |
| --- | --- |
| 实时竞价：网页加载时的拍卖 / Real-time bidding: an auction while the page loads | `economics/markets/how-online-ads-pay-a-page/#ch1` |
| 压价：第二价格换成第一价格以后 / Bid shading: from second price to first price | `economics/markets/how-online-ads-pay-a-page/#ch4` |
| 搜索广告的多个位置：广义第二价格 / Search ad slots: the generalized second-price auction | `economics/markets/how-online-ads-pay-a-page/#ch5` |
| 广告底价 / Floor prices for ads | `economics/markets/how-online-ads-pay-a-page/#ch6` |
| 从广告主的钱到网站的收入 / From advertiser spend to page income | `economics/markets/how-online-ads-pay-a-page/#ch7` |
| 跟踪值多少钱，谁付代价 / What ad tracking is worth, and who pays | `economics/markets/how-online-ads-pay-a-page/#ch9` |
| 网络广告的未解问题（2026） / Open questions about online ads (2026) | `economics/markets/how-online-ads-pay-a-page/#ch10` |

### 商家是怎么定价的：分档、捆绑、浮动价和 9.9 元 / How Do Companies Set Prices? Dynamic Pricing, Versions, Bundles and $9.99

`economics/markets/how-prices-are-chosen/` · essay

| 概念 | 深链 |
| --- | --- |
| 支付意愿：每个人心里的最高价 / Willingness to pay | `economics/markets/how-prices-are-chosen/#ch1` |
| 分档卖：基础版、标准版、专业版 / Versioning: basic, standard and pro | `economics/markets/how-prices-are-chosen/#ch3` |
| 打包为什么能多赚 / Why bundling can earn more | `economics/markets/how-prices-are-chosen/#ch5` |
| 浮动价与最后几个座位 / Dynamic pricing and the last seats | `economics/markets/how-prices-are-chosen/#ch7` |
| 9.99 元：第一个数字的重量 / Charm pricing: the weight of the first digit | `economics/markets/how-prices-are-chosen/#ch8` |
| 自动续费与难取消 / Auto-renewal and hard-to-cancel subscriptions | `economics/markets/how-prices-are-chosen/#ch9` |
| 个人定价：量到了什么（2026） / Personalized pricing: what has been measured (2026) | `economics/markets/how-prices-are-chosen/#ch10` |

### 看不清质量的时候：柠檬市场与保险 / When Buyers Can't See Quality: Lemons and Insurance

`economics/markets/when-buyers-cant-see-quality/` · essay

| 概念 | 深链 |
| --- | --- |
| 风险厌恶与确定性等价：为什么买平均亏钱的保险 / Risk aversion and the certainty equivalent: why buy insurance that loses on average | `economics/markets/when-buyers-cant-see-quality/#ch1` |
| 柠檬市场与逆向选择 / The market for lemons and adverse selection | `economics/markets/when-buyers-cant-see-quality/#ch3` |
| 死亡螺旋、强制参保与核保 / Death spirals, mandates and underwriting | `economics/markets/when-buyers-cant-see-quality/#ch4` |
| 免赔额菜单与筛选 / Deductible menus and screening | `economics/markets/when-buyers-cant-see-quality/#ch5` |
| 信号：文凭、保修、口碑与花钱证明自己 / Signalling: diplomas, warranties, reputation and costly proof | `economics/markets/when-buyers-cant-see-quality/#ch6` |
| 道德风险、自付比例与委托—代理 / Moral hazard, co-payment and principal–agent | `economics/markets/when-buyers-cant-see-quality/#ch7` |
| 信贷配给：银行为什么不随便放贷 / Credit rationing: why banks refuse rather than raise rates | `economics/markets/when-buyers-cant-see-quality/#ch8` |
| 信用分是怎么来的 / Where a credit score comes from | `economics/markets/when-buyers-cant-see-quality/#ch9` |
| 大数据定价、基因信息与参保规则的前沿 / Data-driven pricing, genetic information and enrolment rules: the frontier | `economics/markets/when-buyers-cant-see-quality/#ch10` |

### 为什么总是少数几家公司拿走整个市场 / Why Do a Few Companies End Up Owning Whole Markets?

`economics/markets/why-a-few-firms-win/` · essay

| 概念 | 深链 |
| --- | --- |
| 垄断定价与勒纳指数 / Monopoly pricing and the Lerner index | `economics/markets/why-a-few-firms-win/#ch1` |
| 最小有效规模与自然垄断 / Minimum efficient scale and natural monopoly | `economics/markets/why-a-few-firms-win/#ch2` |
| 寡头竞争：古诺、伯特兰与 HHI / Oligopoly: Cournot, Bertrand and the HHI | `economics/markets/why-a-few-firms-win/#ch3` |
| 自由进入、沉没成本与可竞争市场 / Free entry, sunk costs and contestable markets | `economics/markets/why-a-few-firms-win/#ch4` |
| 网络效应与临界规模 / Network effects and critical mass | `economics/markets/why-a-few-firms-win/#ch5` |
| 锁定、路径依赖与转换成本 / Lock-in, path dependence and switching costs | `economics/markets/why-a-few-firms-win/#ch6` |
| 双边平台定价与竞争瓶颈 / Two-sided platform pricing and the competitive bottleneck | `economics/markets/why-a-few-firms-win/#ch7` |
| 数据回路与学习曲线 / Data feedback loops and learning curves | `economics/markets/why-a-few-firms-win/#ch8` |
| 捆绑、自我优待与纵向一体化 / Tying, self-preferencing and vertical integration | `economics/markets/why-a-few-firms-win/#ch9` |
| 互通、多归属：赢家通吃不是必然 / Interoperability and multi-homing: winner-take-all is not inevitable | `economics/markets/why-a-few-firms-win/#ch10` |
| 测量市场势力与反垄断的几派立场 / Measuring market power and the antitrust schools | `economics/markets/why-a-few-firms-win/#ch11` |
| AI 产业链的市场结构与各地反垄断 / Market structure of the AI stack and antitrust worldwide | `economics/markets/why-a-few-firms-win/#ch12` |

### 房价为什么这么贵 / Why Housing Costs So Much

`economics/markets/why-housing-costs-so-much/` · essay

| 概念 | 深链 |
| --- | --- |
| 房价是地价加造价：区位与竞租曲线 / House price = land + construction: location and the bid-rent curve | `economics/markets/why-housing-costs-so-much/#ch1` |
| 住房供给弹性与规划管制 / Housing supply elasticity and zoning | `economics/markets/why-housing-costs-so-much/#ch2` |
| 住房使用成本与租售比 / The user cost of housing and the price-to-rent ratio | `economics/markets/why-housing-costs-so-much/#ch3` |
| 月供上限、首付与信贷推房价 / Payment caps, down payments and credit-driven prices | `economics/markets/why-housing-costs-so-much/#ch4` |
| 人口、城镇化与住房建设量 / Population, urbanisation and how much gets built | `economics/markets/why-housing-costs-so-much/#ch5` |
| 房子作为资产与抵押品：价格与信贷的回路 / Housing as asset and collateral: the price–credit loop | `economics/markets/why-housing-costs-so-much/#ch6` |
| 住房前沿（2026 年 12 月） / The housing frontier (December 2026) | `economics/markets/why-housing-costs-so-much/#ch7` |

### 最小可行产品：做出来之前，怎么知道有没有人要 / Minimum Viable Products and A/B Tests: How to Tell If Anyone Wants Your Idea

`economics/markets/will-anyone-want-it/` · essay

| 概念 | 深链 |
| --- | --- |
| 假想偏差：说的价格和真付的价格 / Hypothetical bias: stated price and paid price | `economics/markets/will-anyone-want-it/#ch1` |
| 三分法则：一个都没有时的上限 / The rule of three: when nobody buys | `economics/markets/will-anyone-want-it/#ch3` |
| 假门测试和最小可行产品 / Fake doors and minimum viable products | `economics/markets/will-anyone-want-it/#ch4` |
| 偷看结果：看到赢就停 / Peeking: stopping at the first win | `economics/markets/will-anyone-want-it/#ch6` |
| 试很多想法，还是试准一个 / Many rough tests or one good one | `economics/markets/will-anyone-want-it/#ch7` |
| 需求检验的未解问题（2026） / Open questions about testing demand (2026) | `economics/markets/will-anyone-want-it/#ch10` |

### 一家出事，为什么全市场一起缺钱 / Why the Whole Market Runs Short of Cash When One Firm Fails

`economics/money/how-a-crisis-spreads/` · essay

| 概念 | 深链 |
| --- | --- |
| 抵押品、折扣率与回购 / Collateral, haircuts and repo | `economics/money/how-a-crisis-spreads/#ch2` |
| 甩卖与流动性螺旋 / Fire sales and liquidity spirals | `economics/money/how-a-crisis-spreads/#ch3` |
| 杠杆目标与顺周期 / Leverage targeting and procyclicality | `economics/money/how-a-crisis-spreads/#ch4` |
| 共同持仓与甩卖传染 / Common holdings and fire-sale contagion | `economics/money/how-a-crisis-spreads/#ch5` |
| 传染：一家倒下怎么带倒别家 / Contagion: how one failure topples others | `economics/money/how-a-crisis-spreads/#ch7` |
| 信贷周期与明斯基时刻 / The credit cycle and the Minsky moment | `economics/money/how-a-crisis-spreads/#ch8` |
| 证券化与影子银行 / Securitisation and shadow banking | `economics/money/how-a-crisis-spreads/#ch9` |
| 2020 年 3 月的“抢现金” / The March 2020 dash for cash | `economics/money/how-a-crisis-spreads/#ch10` |
| 非银行金融与杠杆（2026） / Non-bank finance and leverage (2026) | `economics/money/how-a-crisis-spreads/#ch11` |

### 稳定币、数字人民币和“新钱” / Stablecoins, CBDCs and New Kinds of Money

`economics/money/what-makes-a-stablecoin-stable/` · essay

| 概念 | 深链 |
| --- | --- |
| 钱的层级：谁欠你的 / The hierarchy of money: whose IOU it is | `economics/money/what-makes-a-stablecoin-stable/#ch1` |
| 支付清算与结算最终性 / Payment rails and settlement finality | `economics/money/what-makes-a-stablecoin-stable/#ch2` |
| 比特币是货币吗：记账单位的检验 / Is bitcoin money? The unit-of-account test | `economics/money/what-makes-a-stablecoin-stable/#ch3` |
| 稳定币怎样保持 1 美元：储备、赎回与套利 / How a stablecoin keeps its peg: reserves, redemption and arbitrage | `economics/money/what-makes-a-stablecoin-stable/#ch4` |
| 脱锚与挤兑：储备、流动性和算法螺旋 / Depegs and runs: reserves, liquidity and the algorithmic spiral | `economics/money/what-makes-a-stablecoin-stable/#ch5` |
| 央行数字货币的设计：数字人民币和数字欧元 / CBDC design: the e-CNY and the digital euro | `economics/money/what-makes-a-stablecoin-stable/#ch8` |
| 稳定币的法律：GENIUS 法案、MiCA 和香港《稳定币条例》 / Stablecoin law: the GENIUS Act, MiCA and Hong Kong's Stablecoins Ordinance | `economics/money/what-makes-a-stablecoin-stable/#ch9` |
| 稳定币和央行数字货币的现状：2026 年 11 月 / Stablecoins and CBDCs in November 2026 | `economics/money/what-makes-a-stablecoin-stable/#ch10` |

### 汇率是谁定的 / What Sets an Exchange Rate

`economics/money/what-sets-an-exchange-rate/` · essay

| 概念 | 深链 |
| --- | --- |
| 国际收支与外汇市场的供求 / The balance of payments and the FX market | `economics/money/what-sets-an-exchange-rate/#ch1` |
| 汇率超调（多恩布什模型） / Exchange-rate overshooting (Dornbusch) | `economics/money/what-sets-an-exchange-rate/#ch5` |
| 不可能三角与汇率制度 / The trilemma and exchange-rate regimes | `economics/money/what-sets-an-exchange-rate/#ch7` |
| 货币危机与投机攻击 / Currency crises and speculative attacks | `economics/money/what-sets-an-exchange-rate/#ch8` |
| 外币债与资产负债表效应 / Foreign-currency debt and balance-sheet effects | `economics/money/what-sets-an-exchange-rate/#ch9` |
| 人民币中间价与有管理的浮动 / The renminbi fixing and the managed float | `economics/money/what-sets-an-exchange-rate/#ch10` |
| 美元为什么是世界货币 / Why the dollar is the world's currency | `economics/money/what-sets-an-exchange-rate/#ch11` |
| 2026 年底的美元、人民币和去美元化证据 / The dollar, the renminbi and de-dollarisation evidence in late 2026 | `economics/money/what-sets-an-exchange-rate/#ch12` |

### 银行为什么会挤兑 / Why Banks Run

`economics/money/why-banks-run/` · essay

| 概念 | 深链 |
| --- | --- |
| 期限转换、流动性与偿付能力 / Maturity transformation, liquidity and solvency | `economics/money/why-banks-run/#ch1` |
| 杠杆与股本垫子 / Leverage and the equity cushion | `economics/money/why-banks-run/#ch2` |
| Diamond–Dybvig 挤兑博弈：两个均衡 / The Diamond–Dybvig run game: two equilibria | `economics/money/why-banks-run/#ch4` |
| 银行账簿的利率风险：未实现亏损与未保险存款 / Interest-rate risk in the banking book: unrealised losses and uninsured deposits | `economics/money/why-banks-run/#ch5` |
| 存款保险、最后贷款人与资本规则 / Deposit insurance, the lender of last resort and capital rules | `economics/money/why-banks-run/#ch7` |
| 2026 年底的银行与挤兑风险 / Banks and run risk at the end of 2026 | `economics/money/why-banks-run/#ch8` |

### 央行调一个利率，为什么所有东西的价格都跟着动 / Why One Central-Bank Rate Moves the Price of Everything

`economics/money/why-one-rate-moves-everything/` · essay

| 概念 | 深链 |
| --- | --- |
| 明天的钱今天值多少：折现 / What tomorrow's money is worth today | `economics/money/why-one-rate-moves-everything/#ch1` |
| 债券久期与凸性 / Bond duration and convexity | `economics/money/why-one-rate-moves-everything/#ch2` |
| 收益率曲线、即期利率与远期利率 / Yield curve, spot and forward rates | `economics/money/why-one-rate-moves-everything/#ch3` |
| 预期假说、期限溢价与收益率曲线倒挂 / Expectations, term premium and yield-curve inversion | `economics/money/why-one-rate-moves-everything/#ch4` |
| 准备金、利率走廊与地板体系 / Reserves, the corridor and the floor system | `economics/money/why-one-rate-moves-everything/#ch5` |
| 泰勒规则与自然利率 r* / The Taylor rule and the neutral rate r* | `economics/money/why-one-rate-moves-everything/#ch6` |
| 新凯恩斯模型与菲利普斯曲线 / The New Keynesian model and the Phillips curve | `economics/money/why-one-rate-moves-everything/#ch7` |
| 股票久期与房贷可负担性 / Equity duration and mortgage affordability | `economics/money/why-one-rate-moves-everything/#ch8` |
| 利率平价与套利交易 / Interest parity and the carry trade | `economics/money/why-one-rate-moves-everything/#ch9` |
| 零利率下限、前瞻指引与量化宽松 / Zero lower bound, forward guidance and QE | `economics/money/why-one-rate-moves-everything/#ch10` |
| 政府债务动态与 r − g / Government debt dynamics and r − g | `economics/money/why-one-rate-moves-everything/#ch11` |
| 2026 年底的主要央行与仍在争论的问题 / Major central banks in late 2026 and the open debates | `economics/money/why-one-rate-moves-everything/#ch12` |

### 国家会破产吗 / Can a Country Go Bankrupt?

`economics/public-finance/can-a-country-go-bankrupt/` · essay

| 概念 | 深链 |
| --- | --- |
| 赤字、债务与基本收支 / Deficits, debt and the primary balance | `economics/public-finance/can-a-country-go-bankrupt/#ch2` |
| 本币债与外币债：谁持有国债 / Own-currency vs foreign-currency debt | `economics/public-finance/can-a-country-go-bankrupt/#ch4` |
| 主权违约与债务重组 / Sovereign default and restructuring | `economics/public-finance/can-a-country-go-bankrupt/#ch5` |
| 现收现付养老金与抚养比 / Pay-as-you-go pensions and the dependency ratio | `economics/public-finance/can-a-country-go-bankrupt/#ch6` |
| 延迟退休这根杠杆 / The retirement-age lever | `economics/public-finance/can-a-country-go-bankrupt/#ch7` |
| 财政乘数 / The fiscal multiplier | `economics/public-finance/can-a-country-go-bankrupt/#ch8` |
| 2026 年的国债读数：美国、日本、中国 / Public debt in 2026: US, Japan, China | `economics/public-finance/can-a-country-go-bankrupt/#ch9` |

### 排一吨碳该付多少钱 / What a Tonne of Carbon Should Cost

`economics/public-finance/what-carbon-should-cost/` · essay

| 概念 | 深链 |
| --- | --- |
| 碳税：把外部成本放回价格里 / A carbon tax: putting the external cost back in the price | `economics/public-finance/what-carbon-should-cost/#ch1` |
| 碳税还是总量交易：价格与数量 / Carbon tax or cap and trade: prices against quantities | `economics/public-finance/what-carbon-should-cost/#ch2` |
| 边际减排成本曲线与等边际原则 / The marginal abatement cost curve and the equimarginal principle | `economics/public-finance/what-carbon-should-cost/#ch3` |
| 碳的社会成本与折现率之争 / The social cost of carbon and the discount-rate dispute | `economics/public-finance/what-carbon-should-cost/#ch4` |
| 气候的尾部风险怎么计价 / Pricing climate tail risk | `economics/public-finance/what-carbon-should-cost/#ch5` |
| 碳泄漏与碳边境调节 / Carbon leakage and border carbon adjustment | `economics/public-finance/what-carbon-should-cost/#ch6` |
| 碳定价的前沿：覆盖、价格与实测效果 / The carbon-pricing frontier: coverage, prices and measured effects | `economics/public-finance/what-carbon-should-cost/#ch7` |

### 税和限价：写在谁头上，落在谁头上 / Where Taxes and Price Caps Really Fall

`economics/public-finance/where-taxes-fall/` · essay

| 概念 | 深链 |
| --- | --- |
| 税负怎么分：只看弹性 / How a tax is shared: only elasticities matter | `economics/public-finance/where-taxes-fall/#ch2` |
| 损失的平方律、税收驼峰与拉弗曲线 / The square law, the revenue hump and the Laffer curve | `economics/public-finance/where-taxes-fall/#ch4` |
| 边际税率、平均税率与断崖 / Marginal and average tax rates, and notches | `economics/public-finance/where-taxes-fall/#ch5` |
| 增值税：按增加值一路抵扣 / VAT: tax on value added, credited down the chain | `economics/public-finance/where-taxes-fall/#ch6` |
| 限价、短缺与排队 / Price controls and shortages | `economics/public-finance/where-taxes-fall/#ch8` |
| 对走不了的东西征税：土地税与资本化 / Taxing what cannot move: land taxes and capitalisation | `economics/public-finance/where-taxes-fall/#ch10` |
| 税与限价的证据（2026 年 12 月） / Evidence on taxes and price caps (December 2026) | `economics/public-finance/where-taxes-fall/#ch11` |

### 关税到底谁付 / Who Pays a Tariff

`economics/trade/who-pays-a-tariff/` · essay

| 概念 | 深链 |
| --- | --- |
| 关税归宿：楔子怎么分 / Tariff incidence | `economics/trade/who-pays-a-tariff/#ch2` |
| 关税福利账本与最优关税 / Tariff welfare and the optimal tariff | `economics/trade/who-pays-a-tariff/#ch3` |
| S − I = CA：逆差是储蓄减投资 / S − I = CA | `economics/trade/who-pays-a-tariff/#ch5` |
| 汇率抵消、贸易改道与报复 / Exchange-rate offset, trade diversion and retaliation | `economics/trade/who-pays-a-tariff/#ch6` |
| 出口管制与卡脖子点 / Export controls and chokepoints | `economics/trade/who-pays-a-tariff/#ch7` |
| 转嫁率与双重差分 / Measuring pass-through | `economics/trade/who-pays-a-tariff/#ch8` |
| 关税实证前沿（2026） / Tariff evidence frontier (2026) | `economics/trade/who-pays-a-tariff/#ch9` |

### 火箭原理：在太空怎么加速，为什么要分级 / How Do Rockets Work in Space? The Rocket Equation, Staging and Orbit

`engineering/flight/how-rockets-reach-orbit/` · essay

| 概念 | 深链 |
| --- | --- |
| 火箭方程与速度增量 / The rocket equation and delta-v | `engineering/flight/how-rockets-reach-orbit/#ch2` |
| 火箭分级 / Rocket staging | `engineering/flight/how-rockets-reach-orbit/#ch4` |
| 重力转弯与上升损失 / Gravity turn and ascent losses | `engineering/flight/how-rockets-reach-orbit/#ch5` |
| 喷管与比冲 / Nozzles and specific impulse | `engineering/flight/how-rockets-reach-orbit/#ch6` |
| 再入加热与钝头 / Re-entry heating and blunt bodies | `engineering/flight/how-rockets-reach-orbit/#ch8` |
| 火箭回收的经济账 / The economics of reusable rockets | `engineering/flight/how-rockets-reach-orbit/#ch9` |
| 航天前沿（2026） / The spaceflight frontier (2026) | `engineering/flight/how-rockets-reach-orbit/#ch10` |

### 飞机为什么能飞 / How Do Planes Fly?

`engineering/flight/why-planes-fly/` · essay

| 概念 | 深链 |
| --- | --- |
| 升力的两本账：压强差与向下的动量 / Two accounts of lift: pressure difference and downward momentum | `engineering/flight/why-planes-fly/#ch2` |
| 环量与库塔条件：上表面为什么更快 / Circulation and the Kutta condition: why the top is faster | `engineering/flight/why-planes-fly/#ch3` |
| 迎角与失速 / Angle of attack and stall | `engineering/flight/why-planes-fly/#ch4` |
| 升阻比、两种阻力与滑翔比 / Lift-to-drag ratio, two kinds of drag and glide ratio | `engineering/flight/why-planes-fly/#ch5` |
| 诱导阻力、翼尖涡与展弦比 / Induced drag, wingtip vortices and aspect ratio | `engineering/flight/why-planes-fly/#ch6` |
| 布雷盖航程公式 / The Breguet range equation | `engineering/flight/why-planes-fly/#ch9` |
| 未来的飞机（2026） / The future of aircraft (2026) | `engineering/flight/why-planes-fly/#ch10` |

### 电梯会突然坠落吗？ / Can an Elevator Fall?

`engineering/machines/how-elevators-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 电梯配重：电动机只对付两边的差 / Elevator counterweight: the motor lifts only the difference | `engineering/machines/how-elevators-work/#ch2` |
| 曳引轮与绞盘公式：绳子为什么不打滑 / The traction sheave and the capstan equation | `engineering/machines/how-elevators-work/#ch3` |
| 限速器与安全钳：绳子断了靠什么停 / Overspeed governor and safety gear: what stops a falling elevator | `engineering/machines/how-elevators-work/#ch5` |
| 电梯能有多高：绳子先要吊住自己 / How tall can an elevator be? A rope must hold itself first | `engineering/machines/how-elevators-work/#ch8` |
| 电梯调度：为什么等电梯总要这么久 / Elevator dispatching: why the wait is so long | `engineering/machines/how-elevators-work/#ch9` |
| 电梯的前沿（2026 年 12 月）：超高层与无绳电梯 / The elevator frontier (December 2026): supertall and ropeless | `engineering/machines/how-elevators-work/#ch10` |

### 自行车为什么骑起来不会倒：平衡、转弯、变速和刹车 / How Do Bicycles Stay Upright, and How Do Gears Work?

`engineering/machines/why-bicycles-stay-upright/` · essay

| 概念 | 深链 |
| --- | --- |
| 自行车的自稳 / Bicycle self-stability | `engineering/machines/why-bicycles-stay-upright/#ch1` |
| 拖曳距与前叉倾角 / Steering trail and fork angle | `engineering/machines/why-bicycles-stay-upright/#ch3` |
| 反向转向：右转先向左 / Countersteering | `engineering/machines/why-bicycles-stay-upright/#ch4` |
| 自行车变速 / Bicycle gears | `engineering/machines/why-bicycles-stay-upright/#ch7` |
| 骑车的功率分配 / Where cycling power goes | `engineering/machines/why-bicycles-stay-upright/#ch8` |
| 前刹与翻车 / Front brake and pitchover | `engineering/machines/why-bicycles-stay-upright/#ch9` |
| 自行车的未解问题（2026） / Open questions about bicycles (2026) | `engineering/machines/why-bicycles-stay-upright/#ch10` |

### 3D 打印是怎么打出来的，又为什么会失败 / How 3D Printing Works, and Why Prints Fail

`engineering/making/why-3d-prints-fail/` · essay

| 概念 | 深链 |
| --- | --- |
| 切片与走线 / Slicing and the toolpath | `engineering/making/why-3d-prints-fail/#ch1` |
| 层间粘合：分子链钻过界面 / Layer bonding: chains cross the boundary | `engineering/making/why-3d-prints-fail/#ch2` |
| 打印件各方向强度不同 / Printed parts are weaker across layers | `engineering/making/why-3d-prints-fail/#ch3` |
| 冷却收缩与翘边 / Cooling shrinkage and warping | `engineering/making/why-3d-prints-fail/#ch4` |
| 熔化流量上限 / Melt flow limit | `engineering/making/why-3d-prints-fail/#ch7` |
| 光固化与粉末打印 / Resin and powder printing | `engineering/making/why-3d-prints-fail/#ch9` |
| 3D 打印的前沿 / Open questions in 3D printing | `engineering/making/why-3d-prints-fail/#ch11` |

### 混凝土为什么会变硬，为什么又会开裂？ / Why Does Concrete Harden, and Why Does It Crack?

`engineering/materials/why-concrete-hardens/` · essay

| 概念 | 深链 |
| --- | --- |
| 水泥水化：混凝土变硬靠反应，不靠晾干 / Cement hydration: concrete hardens by reaction, not by drying | `engineering/materials/why-concrete-hardens/#ch3` |
| 水灰比：多出来的水变成孔 / The water–cement ratio: spare water turns into pores | `engineering/materials/why-concrete-hardens/#ch4` |
| 混凝土养护：为什么要浇水 / Curing concrete: why it is kept wet | `engineering/materials/why-concrete-hardens/#ch5` |
| 钢筋混凝土：混凝土管压，钢筋管拉 / Reinforced concrete: concrete takes the squeeze, steel the pull | `engineering/materials/why-concrete-hardens/#ch6` |
| 碳化与钢筋锈蚀：锈把混凝土胀裂 / Carbonation and rusting steel: how rust splits concrete | `engineering/materials/why-concrete-hardens/#ch8` |
| 古罗马混凝土与石灰块：能自己补裂缝吗 / Roman concrete and lime clasts: can it heal itself? | `engineering/materials/why-concrete-hardens/#ch9` |
| 低碳水泥的前沿（2026 年 12 月） / The frontier of low-carbon cement (December 2026) | `engineering/materials/why-concrete-hardens/#ch10` |

### 火车为什么不会脱轨：车轮、弯道、无缝钢轨和磁悬浮 / How Do Trains Stay on the Track? Wheels, Curves, Rails and Maglev

`engineering/rail/how-trains-stay-on-track/` · essay

| 概念 | 深链 |
| --- | --- |
| 锥形轮对与自动导向 / Coned wheelsets and self-steering | `engineering/rail/how-trains-stay-on-track/#ch2` |
| 蛇行与临界速度 / Hunting oscillation and critical speed | `engineering/rail/how-trains-stay-on-track/#ch5` |
| 脱轨与纳达尔界线 / Derailment and Nadal's limit | `engineering/rail/how-trains-stay-on-track/#ch6` |
| 无缝线路 / Continuous welded rail | `engineering/rail/how-trains-stay-on-track/#ch7` |
| 道砟与无砟轨道 / Track ballast and slab track | `engineering/rail/how-trains-stay-on-track/#ch8` |
| 磁悬浮 / Magnetic levitation | `engineering/rail/how-trains-stay-on-track/#ch9` |
| 最快的列车（2026） / The fastest trains (2026) | `engineering/rail/how-trains-stay-on-track/#ch10` |

### 船闸是怎么把船"抬"上去的？ / How Do Canal Locks Work?

`engineering/ships/how-canal-locks-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 船闸的工作原理 / The lock cycle | `engineering/ships/how-canal-locks-work/#ch1` |
| 过闸耗水量 / Water used per lockage | `engineering/ships/how-canal-locks-work/#ch2` |
| 人字门的受力 / Forces in a mitre gate | `engineering/ships/how-canal-locks-work/#ch4` |
| 多级船闸 / Lock flights | `engineering/ships/how-canal-locks-work/#ch6` |
| 省水池 / Water-saving basins | `engineering/ships/how-canal-locks-work/#ch7` |
| 升船机 / Ship lift | `engineering/ships/how-canal-locks-work/#ch9` |
| 船闸与运河的未解问题（2026） / Open questions about locks and canals (2026) | `engineering/ships/how-canal-locks-work/#ch10` |

### 轮船为什么能浮在水面上，泰坦尼克号为什么会沉 / Why Do Ships Float, and Why Did the Titanic Sink?

`engineering/ships/why-ships-float/` · essay

| 概念 | 深链 |
| --- | --- |
| 排水量、吃水与载重线 / Displacement, draught and the load line | `engineering/ships/why-ships-float/#ch2` |
| 稳心与稳心高 GM / Metacentre and metacentric height | `engineering/ships/why-ships-float/#ch3` |
| 复原力臂曲线与永倾角 / Righting arm curve and angle of loll | `engineering/ships/why-ships-float/#ch4` |
| 自由液面效应 / Free surface effect | `engineering/ships/why-ships-float/#ch6` |
| 水密隔舱 / Watertight compartments | `engineering/ships/why-ships-float/#ch7` |
| 渐进进水：泰坦尼克号怎样沉没 / Progressive flooding: how the Titanic sank | `engineering/ships/why-ships-float/#ch8` |
| 前沿：大浪里的船舶稳性 / Frontier: ship stability in waves | `engineering/ships/why-ships-float/#ch10` |

### 高楼怎么抗震？ / How Do Buildings Withstand Earthquakes?

`engineering/structures/how-buildings-survive-earthquakes/` · essay

| 概念 | 深链 |
| --- | --- |
| 地震反应谱：每种周期的楼各受多大的力 / Earthquake response spectrum: the force on every building period | `engineering/structures/how-buildings-survive-earthquakes/#ch3` |
| 延性耗能：小震不坏、中震可修、大震不倒 / Ductility: why codes allow damage but not collapse | `engineering/structures/how-buildings-survive-earthquakes/#ch4` |
| 软弱层：变形挤到一层，整层塌掉 / The soft storey: when all the sway gathers in one floor | `engineering/structures/how-buildings-survive-earthquakes/#ch5` |
| 砂土液化与软土：地先坏了 / Soil liquefaction and soft ground: when the ground fails first | `engineering/structures/how-buildings-survive-earthquakes/#ch6` |
| 基础隔震：把楼放在软支座上 / Base isolation: a building on soft bearings | `engineering/structures/how-buildings-survive-earthquakes/#ch8` |
| 台北 101 的阻尼器：抗风很灵，抗震有限 / The Taipei 101 damper: strong against wind, limited in earthquakes | `engineering/structures/how-buildings-survive-earthquakes/#ch9` |
| 抗震的前沿（2026 年 12 月）：震后马上能用的楼 / The frontier of earthquake engineering (December 2026): usable right after | `engineering/structures/how-buildings-survive-earthquakes/#ch10` |

### 桥为什么不塌 / Why Bridges Stand

`engineering/structures/why-bridges-stand/` · essay

| 概念 | 深链 |
| --- | --- |
| 节点平衡与桁架：每根杆是拉还是压 / Equilibrium at the joints: which truss members pull and which push | `engineering/structures/why-bridges-stand/#ch1` |
| 弯矩、惯性矩与工字梁 / Bending moment, second moment of area and the I-beam | `engineering/structures/why-bridges-stand/#ch2` |
| 欧拉屈曲：细长的杆是被压弯的 / Euler buckling: slender struts bend before they crush | `engineering/structures/why-bridges-stand/#ch3` |
| 拱、悬索与斜拉：只受压或只受拉的形状 / Arches, cables and cable-stays: shapes in pure compression or pure tension | `engineering/structures/why-bridges-stand/#ch4` |
| 自重与跨度极限：平方立方用在桥上 / Self-weight and the limit on span: the square–cube law applied to bridges | `engineering/structures/why-bridges-stand/#ch5` |
| 桥的振动：阻尼、调谐质量阻尼器与负阻尼 / Bridge vibration: damping, tuned mass dampers and negative damping | `engineering/structures/why-bridges-stand/#ch6` |
| 安全系数、失效概率与金属疲劳 / Safety factors, probability of failure and metal fatigue | `engineering/structures/why-bridges-stand/#ch7` |
| 桥梁的前沿（2026 年 12 月）：最长跨度、健康监测与垮塌调查 / The bridge frontier (December 2026): record spans, health monitoring and collapse investigations | `engineering/structures/why-bridges-stand/#ch8` |

### 比萨斜塔为什么是斜的，却不倒？ / Why Does the Leaning Tower of Pisa Lean, and Why Hasn't It Fallen?

`engineering/structures/why-the-tower-of-pisa-leans/` · essay

| 概念 | 深链 |
| --- | --- |
| 不均匀沉降 / Differential settlement | `engineering/structures/why-the-tower-of-pisa-leans/#ch2` |
| 黏土固结 / Consolidation of clay | `engineering/structures/why-the-tower-of-pisa-leans/#ch3` |
| 倾斜失稳 / Leaning instability | `engineering/structures/why-the-tower-of-pisa-leans/#ch6` |
| 掏土纠偏 / Righting a building by soil extraction | `engineering/structures/why-the-tower-of-pisa-leans/#ch8` |
| 比萨斜塔的未解问题（2026） / Open questions about the Tower of Pisa (2026) | `engineering/structures/why-the-tower-of-pisa-leans/#ch10` |

### 海底隧道是怎么建的，水为什么不灌进来 / How Are Underwater Tunnels Built, and Why Don't They Flood?

`engineering/tunnels/how-tunnels-are-built-underwater/` · essay

| 概念 | 深链 |
| --- | --- |
| 盾构与隧道掘进机 / Tunnelling shields and boring machines | `engineering/tunnels/how-tunnels-are-built-underwater/#ch3` |
| 掌子面压力 / Face pressure in tunnelling | `engineering/tunnels/how-tunnels-are-built-underwater/#ch4` |
| 沉管隧道与水压接头 / Immersed tubes and pressure-closed joints | `engineering/tunnels/how-tunnels-are-built-underwater/#ch6` |
| 隧道渗水与排水 / Water inflow and drainage in tunnels | `engineering/tunnels/how-tunnels-are-built-underwater/#ch7` |
| 隧道上方的地面沉降 / Ground settlement above tunnels | `engineering/tunnels/how-tunnels-are-built-underwater/#ch8` |
| 正在建的海底隧道（2026） / Undersea tunnels under construction (2026) | `engineering/tunnels/how-tunnels-are-built-underwater/#ch10` |

### 面团是怎么变成面包和馒头的 / How Dough Becomes Bread

`food/cooking/how-bread-rises/` · essay

| 概念 | 深链 |
| --- | --- |
| 面筋：兜住气的网 / Gluten: the net that holds the gas | `food/cooking/how-bread-rises/#ch2` |
| 含水量与烘焙百分比 / Dough hydration and baker's percentage | `food/cooking/how-bread-rises/#ch3` |
| 酵母发面：糖变成气 / How yeast makes dough rise | `food/cooking/how-bread-rises/#ch4` |
| 酸面种：酵母和乳酸菌谁长得快 / Sourdough: the balance of yeast and lactic bacteria | `food/cooking/how-bread-rises/#ch6` |
| 炉内膨胀：进炉后的最后一胀 / Oven spring | `food/cooking/how-bread-rises/#ch7` |
| 淀粉糊化与面包定型、回生 / Starch gelatinisation, crumb setting and staling | `food/cooking/how-bread-rises/#ch8` |
| 面包科学的前沿与争议 / Open questions in bread science | `food/cooking/how-bread-rises/#ch10` |

### 奶酪是怎么做的，为什么有的会拉丝 / How Is Cheese Made, and Why Does It Melt?

`food/cooking/how-cheese-is-made/` · essay

| 概念 | 深链 |
| --- | --- |
| 酪蛋白胶束：牛奶里的带毛小球 / Casein micelles: the hairy balls in milk | `food/cooking/how-cheese-is-made/#ch1` |
| 凝乳酶和酸：牛奶怎样凝住 / Rennet and acid: how milk sets | `food/cooking/how-cheese-is-made/#ch2` |
| 多少奶做一斤奶酪 / How much milk makes a kilo of cheese | `food/cooking/how-cheese-is-made/#ch4` |
| 奶酪为什么会拉丝：钙和酸度 / Why cheese melts and stretches: calcium and acidity | `food/cooking/how-cheese-is-made/#ch5` |
| 瑞士奶酪的洞从哪里来 / Why Swiss cheese has holes | `food/cooking/how-cheese-is-made/#ch7` |
| 不用牛的奶酪和没弄清的问题 / Cheese without cows, and open questions | `food/cooking/how-cheese-is-made/#ch10` |

### 为什么煎过烤过的更香 / Why Browned Food Tastes Better

`food/cooking/why-browning-tastes-good/` · essay

| 概念 | 深链 |
| --- | --- |
| 美拉德反应与焦糖化：厨房里的两条褐变路线 / Maillard vs caramelisation: two browning routes | `food/cooking/why-browning-tastes-good/#ch1` |
| 100 °C 水墙：表面先干才开始上色 / The 100 °C water wall: dry first, brown second | `food/cooking/why-browning-tastes-good/#ch3` |
| 酸碱度与小苏打：解放游离氨基 / pH and baking soda: freeing reactive amines | `food/cooking/why-browning-tastes-good/#ch5` |
| 香气窗口：为什么火太大反而没那么香 / The aroma window: why too much heat burns aroma | `food/cooking/why-browning-tastes-good/#ch6` |
| “锁住肉汁”是错的；先煎还是后煎 / Searing does not seal in juices; reverse searing | `food/cooking/why-browning-tastes-good/#ch7` |
| 褐变研究的前沿：天冬酰胺酶、脉冲电场与视觉控温 / The frontier of browning science: asparaginase, PEF and vision control | `food/cooking/why-browning-tastes-good/#ch10` |

### 巧克力为什么会变白 / Why Does Chocolate Turn White?

`food/cooking/why-chocolate-turns-white/` · essay

| 概念 | 深链 |
| --- | --- |
| 可可脂的六种晶型 / The six crystal forms of cocoa butter | `food/cooking/why-chocolate-turns-white/#ch3` |
| 巧克力调温 / Tempering chocolate | `food/cooking/why-chocolate-turns-white/#ch4` |
| 油霜：可可脂跑到表面重新结晶 / Fat bloom: cocoa butter that set again at the surface | `food/cooking/why-chocolate-turns-white/#ch7` |
| 糖霜和露点：巧克力出冰箱为什么要先回温 / Sugar bloom and the dew point: why to warm chocolate before unwrapping | `food/cooking/why-chocolate-turns-white/#ch11` |
| 巧克力遇水结块 / Why water makes chocolate seize | `food/cooking/why-chocolate-turns-white/#ch9` |
| 不用调温的巧克力：前沿 / Chocolate without tempering: the frontier | `food/cooking/why-chocolate-turns-white/#ch10` |

### 一块肉要煮多久 / How Long Food Takes to Cook

`food/cooking/why-cooking-times-vary/` · essay

| 概念 | 深链 |
| --- | --- |
| 厚一倍，时间四倍：热扩散时间 L²/α / Twice as thick, four times as long: the diffusion time L²/α | `food/cooking/why-cooking-times-vary/#ch2` |
| 鸡蛋和肉：蛋白质在几度凝固 / Eggs and meat: the temperatures at which proteins set | `food/cooking/why-cooking-times-vary/#ch3` |
| 胶原变明胶：炖肉为什么要几个小时 / Collagen into gelatin: why a braise takes hours | `food/cooking/why-cooking-times-vary/#ch4` |
| 离火以后还在熟：余温和静置 / Still cooking off the heat: carry-over and resting | `food/cooking/why-cooking-times-vary/#ch6` |
| 杀菌是温度乘时间：D 值和 z 值 / Killing bacteria is temperature times time: D and z values | `food/cooking/why-cooking-times-vary/#ch9` |
| 烹饪物理的前沿：周期加热、射频烤箱和会预测的温度计 / The frontier of cooking physics: periodic heating, RF ovens and predicting thermometers | `food/cooking/why-cooking-times-vary/#ch10` |

### 果冻和果酱为什么会凝固？ / Why Does Jam Set?

`food/cooking/why-jam-sets/` · essay

| 概念 | 深链 |
| --- | --- |
| 凝胶：线连成网，把水兜住 / A gel: threads linked into a net that holds water | `food/cooking/why-jam-sets/#ch1` |
| 果胶：高酯和低酯 / Pectin: high-methoxyl and low-methoxyl | `food/cooking/why-jam-sets/#ch2` |
| 糖为什么能留住水 / How sugar ties up water | `food/cooking/why-jam-sets/#ch3` |
| 加热能化开的凝胶 / Gels that melt again | `food/cooking/why-jam-sets/#ch7` |
| 鲜菠萝为什么会毁了果冻 / Why pineapple ruins jello | `food/cooking/why-jam-sets/#ch8` |
| 果胶凝胶：还没弄清的 / Pectin gels: what is still open | `food/cooking/why-jam-sets/#ch10` |

### 油和水为什么不相溶 / Why Don't Oil and Water Mix?

`food/cooking/why-oil-and-water-dont-mix/` · essay

| 概念 | 深链 |
| --- | --- |
| 乳液怎样散掉：上浮、抱团、合并 / How emulsions break: creaming, clumping, merging | `food/cooking/why-oil-and-water-dont-mix/#ch1` |
| 疏水的代价：小分子付熵，大界面付能量 / The cost of oil in water: entropy when small, energy when large | `food/cooking/why-oil-and-water-dont-mix/#ch2` |
| 油滴的表面积与界面张力 / Droplet surface area and interfacial tension | `food/cooking/why-oil-and-water-dont-mix/#ch3` |
| 乳化剂：油滴外面的膜 / Emulsifiers: the film around a drop | `food/cooking/why-oil-and-water-dont-mix/#ch4` |
| 蛋黄酱为什么会散，怎么救 / Why mayonnaise splits, and how to fix it | `food/cooking/why-oil-and-water-dont-mix/#ch6` |
| 肥皂与胶束 / Soap and micelles | `food/cooking/why-oil-and-water-dont-mix/#ch7` |
| 乳液与疏水作用的前沿 / Open questions about oil and water | `food/cooking/why-oil-and-water-dont-mix/#ch10` |

### 切洋葱为什么会流泪，苹果切开为什么会变黄 / Why Do Onions Make You Cry and Apples Turn Brown?

`food/cooking/why-onions-make-you-cry/` · essay

| 概念 | 深链 |
| --- | --- |
| 酶和原料分开放：切开才反应 / Enzyme and raw material kept apart until the cell is cut | `food/cooking/why-onions-make-you-cry/#ch2` |
| 洋葱的催泪因子 / The onion's tear-making molecule | `food/cooking/why-onions-make-you-cry/#ch3` |
| 切洋葱时喷出的小滴：快刀、慢切 / Droplet spray from cutting: sharp knife, slow cut | `food/cooking/why-onions-make-you-cry/#ch5` |
| 切洋葱不流泪的方法：哪些有人试过 / How to cut onions without crying: which tips were tried | `food/cooking/why-onions-make-you-cry/#ch6` |
| 酶促褐变：苹果为什么变黄 / Enzymatic browning: why cut apples turn brown | `food/cooking/why-onions-make-you-cry/#ch7` |
| 维生素 C 拖时间，酸和盐减速 / Vitamin C buys time; acid and salt slow the enzyme | `food/cooking/why-onions-make-you-cry/#ch8` |
| 不辣眼的洋葱、不变黄的苹果：前沿 / Tearless onions and non-browning apples: the frontier | `food/cooking/why-onions-make-you-cry/#ch10` |

### 爆米花为什么会爆开：一粒玉米里的高压锅 / Why Does Popcorn Pop? A Pressure Cooker in Every Kernel

`food/cooking/why-popcorn-pops/` · essay

| 概念 | 深链 |
| --- | --- |
| 爆米花的原理：玉米壳是一口小高压锅 / How popcorn works: the hull as a pressure vessel | `food/cooking/why-popcorn-pops/#ch2` |
| 爆米花多少度爆开 / What temperature does popcorn pop at | `food/cooking/why-popcorn-pops/#ch3` |
| 淀粉泡沫：硬粒怎样变成白花 / Starch foam: from hard kernel to white flake | `food/cooking/why-popcorn-pops/#ch4` |
| 为什么有的玉米爆不开 / Why some kernels never pop | `food/cooking/why-popcorn-pops/#ch6` |
| 爆米花玉米的含水量 / Popcorn moisture: too dry, too wet | `food/cooking/why-popcorn-pops/#ch7` |
| 爆米花还没弄清的问题 / Open questions about popcorn | `food/cooking/why-popcorn-pops/#ch10` |

### 咖啡和茶是怎么泡出味道的 / How Coffee and Tea Give Up Their Flavour

`food/drinks/how-coffee-and-tea-extract/` · essay

| 概念 | 深链 |
| --- | --- |
| 萃取率和浓度：一杯咖啡的两个数 / Extraction yield and strength: the two numbers of a cup | `food/drinks/how-coffee-and-tea-extract/#ch1` |
| 快冲洗、慢扩散：咖啡是怎么溶出来的 / Fast rinse, slow diffusion: how coffee dissolves | `food/drinks/how-coffee-and-tea-extract/#ch2` |
| 意式咖啡的通道效应 / Channelling in espresso | `food/drinks/how-coffee-and-tea-extract/#ch5` |
| 六大茶类：差在哪一步 / The six types of tea, by deciding step | `food/drinks/how-coffee-and-tea-extract/#ch7` |
| 茶为什么会涩 / Why tea is astringent | `food/drinks/how-coffee-and-tea-extract/#ch8` |
| 咖啡因：一杯有多少，留多久 / Caffeine: how much is in a cup and how long it stays | `food/drinks/how-coffee-and-tea-extract/#ch9` |
| 咖啡和茶的前沿与争议 / Open questions about coffee and tea | `food/drinks/how-coffee-and-tea-extract/#ch10` |

### 可乐为什么会冒泡？摇了为什么会喷？ / Why Does Soda Fizz, and Why Does It Explode When You Shake It?

`food/drinks/why-soda-fizzes/` · essay

| 概念 | 深链 |
| --- | --- |
| 亨利定律和汽水 / Henry's law in a bottle of soda | `food/drinks/why-soda-fizzes/#ch2` |
| 气泡的起点 / Where bubbles start | `food/drinks/why-soda-fizzes/#ch4` |
| 气泡的生死线 / The smallest bubble that can grow | `food/drinks/why-soda-fizzes/#ch4` |
| 可乐加曼妥思的喷泉 / The Mentos and Coke fountain | `food/drinks/why-soda-fizzes/#ch8` |
| 汽水为什么会没气 / Why soda goes flat | `food/drinks/why-soda-fizzes/#ch11` |
| 汽水里还没弄清的事 / Open questions about fizzy drinks | `food/drinks/why-soda-fizzes/#ch10` |

### 辣为什么不是一种味道 / Why Spicy Is Not a Taste

`food/flavor/why-spicy-is-not-a-taste/` · essay

| 概念 | 深链 |
| --- | --- |
| 辣椒素和 TRPV1：烫的假警报 / Capsaicin and TRPV1: a false heat alarm | `food/flavor/why-spicy-is-not-a-taste/#ch2` |
| 花椒的麻 / The tingle of Sichuan pepper | `food/flavor/why-spicy-is-not-a-taste/#ch3` |
| 史高维尔辣度单位 / The Scoville scale | `food/flavor/why-spicy-is-not-a-taste/#ch4` |
| 辣感随浓度的对数增长 / Burn grows with the log of the dose | `food/flavor/why-spicy-is-not-a-taste/#ch5` |
| 吃辣的敏化和脱敏 / Building tolerance to spicy food | `food/flavor/why-spicy-is-not-a-taste/#ch7` |
| 吃辣和健康：证据到哪一步 / Spicy food and health: what the evidence shows | `food/flavor/why-spicy-is-not-a-taste/#ch9` |
| 关于辣，没弄清和还在争的 / Spiciness: open questions | `food/flavor/why-spicy-is-not-a-taste/#ch10` |

### 食物为什么会变质，保质期说的又是什么 / Why Does Food Spoil? Best Before vs Use By, and What a Fridge Really Does

`food/keeping/why-food-goes-bad/` · essay

| 概念 | 深链 |
| --- | --- |
| 腐败与食物中毒是两件事 / Spoilage and food poisoning are two different things | `food/keeping/why-food-goes-bad/#ch1` |
| 温度决定细菌长多快 / Temperature sets how fast bacteria grow | `food/keeping/why-food-goes-bad/#ch3` |
| 栅栏式保存：盐、糖、酸、干燥 / Hurdle preservation: salt, sugar, acid and drying | `food/keeping/why-food-goes-bad/#ch5` |
| 冷冻是暂停键 / Freezing is a pause button | `food/keeping/why-food-goes-bad/#ch6` |
| 保质期、最佳食用日期与此日期前食用 / Best before, use by and China's quality period | `food/keeping/why-food-goes-bad/#ch8` |
| 时间和温度要一起算 / Time and temperature count together | `food/keeping/why-food-goes-bad/#ch9` |
| 前沿：会变色的标签与预测微生物学 / Frontier: time-temperature labels and predictive microbiology | `food/keeping/why-food-goes-bad/#ch10` |

### 癌症是怎么开始的 / How Cancer Starts

`health/body/how-cancer-starts/` · essay

| 概念 | 深链 |
| --- | --- |
| 癌基因与抑癌基因：油门和刹车 / Oncogenes and tumour suppressors: accelerators and brakes | `health/body/how-cancer-starts/#ch2` |
| 多阶段致癌与年龄曲线 / Multistage carcinogenesis and the age curve | `health/body/how-cancer-starts/#ch3` |
| 正常组织里的克隆与肿瘤的家谱 / Clones in normal tissue and a tumour's family tree | `health/body/how-cancer-starts/#ch4` |
| 肿瘤的翻番时间与潜伏期 / Tumour doubling time and how long it stays hidden | `health/body/how-cancer-starts/#ch5` |
| 运气、遗传、环境：份额怎么算 / Chance, inheritance and environment: how the shares are counted | `health/body/how-cancer-starts/#ch6` |
| 为什么要联合用药：耐药早就在那里 / Why drugs are combined: resistance is there from the start | `health/body/how-cancer-starts/#ch10` |
| 癌症研究的前沿（2026） / The cancer frontier (2026) | `health/body/how-cancer-starts/#ch11` |

### 食物是怎么消化的：从一口饭到血里要走多久 / How Does Digestion Work? The Stages, and How Long Each One Takes

`health/body/how-digestion-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 消化的全过程 / The stages of digestion | `health/body/how-digestion-works/#ch1` |
| 胃多久排空 / Gastric emptying | `health/body/how-digestion-works/#ch5` |
| 胃酸与沿途的酸度 / Stomach acid and acidity along the gut | `health/body/how-digestion-works/#ch3` |
| 小肠的面积与吸收 / Surface area of the small intestine | `health/body/how-digestion-works/#ch8` |
| 肠道的水账与口服补液 / Water in the gut and oral rehydration | `health/body/how-digestion-works/#ch9` |
| 大肠与细菌发酵 / The large intestine and fermentation | `health/body/how-digestion-works/#ch10` |
| 消化研究的前沿 / Open questions about the gut | `health/body/how-digestion-works/#ch10` |

### 肾脏是怎么工作的：先全倒掉，再捡回来 / How Do Kidneys Work? The Nephron, Step by Step

`health/body/how-kidneys-clean-blood/` · essay

| 概念 | 深链 |
| --- | --- |
| 肾单位与肾小球滤过 / The nephron and glomerular filtration | `health/body/how-kidneys-clean-blood/#ch2` |
| 肾小管的重吸收与分泌 / Tubular reabsorption and secretion | `health/body/how-kidneys-clean-blood/#ch3` |
| 逆流倍增 / The countercurrent multiplier | `health/body/how-kidneys-clean-blood/#ch5` |
| 抗利尿激素与水通道 / Antidiuretic hormone and water channels | `health/body/how-kidneys-clean-blood/#ch6` |
| 肾单位的储备与代偿 / Nephron reserve and hyperfiltration | `health/body/how-kidneys-clean-blood/#ch9` |
| 透析替代了什么 / What dialysis replaces | `health/body/how-kidneys-clean-blood/#ch10` |
| 肾脏研究的前沿 / The frontier in kidney medicine | `health/body/how-kidneys-clean-blood/#ch10` |

### 免疫系统怎么分清敌我 / How the Immune System Works: Telling Friend from Foe

`health/body/how-the-immune-system-decides/` · essay

| 概念 | 深链 |
| --- | --- |
| 先天免疫和适应性免疫 / Innate and adaptive immunity | `health/body/how-the-immune-system-decides/#ch1` |
| V(D)J 重组：一百多段基因拼出上亿种受体 / V(D)J recombination: billions of receptors from a few parts | `health/body/how-the-immune-system-decides/#ch3` |
| 克隆选择：病毒挑出认得它的细胞 / Clonal selection: the virus picks the cells that fit | `health/body/how-the-immune-system-decides/#ch5` |
| 亲和力成熟：抗体越打越准 / Affinity maturation: how antibodies improve | `health/body/how-the-immune-system-decides/#ch6` |
| 为什么会过敏：IgE 和肥大细胞 / What causes allergies: IgE and mast cells | `health/body/how-the-immune-system-decides/#ch8` |
| 免疫耐受与自身免疫 / Immune tolerance and autoimmune disease | `health/body/how-the-immune-system-decides/#ch9` |
| 免疫学的前沿（2026） / The frontier of immunology (2026) | `health/body/how-the-immune-system-decides/#ch10` |

### 高压和低压是什么意思：血压的两个数字 / What Do Blood Pressure Numbers Mean? Systolic and Diastolic Explained

`health/body/what-blood-pressure-means/` · essay

| 概念 | 深链 |
| --- | --- |
| 收缩压与舒张压 / Systolic and diastolic pressure | `health/body/what-blood-pressure-means/#ch1` |
| 动脉弹性与弹性贮器 / Arterial stiffness and the windkessel | `health/body/what-blood-pressure-means/#ch2` |
| 血压的调节与高血压的成因 / How blood pressure is controlled and why it runs high | `health/body/what-blood-pressure-means/#ch3` |
| 动脉斑块与破裂 / Atherosclerosis and plaque rupture | `health/body/what-blood-pressure-means/#ch5` |
| 白大衣高血压与隐蔽性高血压 / White-coat and masked hypertension | `health/body/what-blood-pressure-means/#ch6` |
| 高血压的诊断线与降压试验 / Blood pressure thresholds and the trials behind them | `health/body/what-blood-pressure-means/#ch7` |
| 前沿：血压的新药与未解之问 / Frontier: new blood pressure treatments and open questions | `health/body/what-blood-pressure-means/#ch10` |

### 运动到底改变了身体什么 / What Exercise Changes in the Body

`health/body/what-exercise-changes/` · essay

| 概念 | 深链 |
| --- | --- |
| 三条供能路与临界速度 / The three energy systems and critical speed | `health/body/what-exercise-changes/#ch1` |
| 最大摄氧量：一条供氧链的乘积 / VO2max: the product of an oxygen chain | `health/body/what-exercise-changes/#ch2` |
| 体能—疲劳模型：训练效果为什么滞后 / The fitness–fatigue model: why training pays off late | `health/body/what-exercise-changes/#ch3` |
| 力量训练：先是神经，后是肌肉 / Strength training: nerves first, muscle later | `health/body/what-exercise-changes/#ch5` |
| 运动量和寿命的剂量曲线 / The dose curve of exercise and lifespan | `health/body/what-exercise-changes/#ch8` |
| 运动科学的前沿（2026） / The frontier of exercise science (2026) | `health/body/what-exercise-changes/#ch10` |

### 睡眠的几个阶段：深度睡眠和快速眼动睡眠各在做什么 / Stages of Sleep: What Deep Sleep and REM Do

`health/body/what-sleep-does/` · essay

| 概念 | 深链 |
| --- | --- |
| 睡眠阶段与睡眠周期 / Sleep stages and the sleep cycle | `health/body/what-sleep-does/#ch1` |
| 深度睡眠与快速眼动睡眠 / Deep sleep and REM sleep | `health/body/what-sleep-does/#ch3` |
| 睡眠与记忆巩固 / Sleep and memory consolidation | `health/body/what-sleep-does/#ch5` |
| 连续少睡的代价 / The cost of chronic short sleep | `health/body/what-sleep-does/#ch7` |
| 该睡多久，深度睡眠要多久 / How much sleep and deep sleep you need | `health/body/what-sleep-does/#ch8` |
| 失眠是什么，指南把什么放在首位 / Insomnia: what it is and what guidelines put first | `health/body/what-sleep-does/#ch11` |
| 人为什么要睡觉：已知、争议和未知（2026） / Why we sleep: known, disputed and open (2026) | `health/body/what-sleep-does/#ch10` |

### 头发为什么会变白？能不能变回去 / Why Does Hair Turn Grey, and Can It Turn Back?

`health/body/why-hair-turns-grey/` · essay

| 概念 | 深链 |
| --- | --- |
| 一根头发就是一条时间线 / A hair as a timeline | `health/body/why-hair-turns-grey/#ch1` |
| 毛发周期与上色 / The hair cycle and pigment | `health/body/why-hair-turns-grey/#ch3` |
| 黑素干细胞：染坊的存货 / Melanocyte stem cells: the store | `health/body/why-hair-turns-grey/#ch3` |
| 压力与白发：小鼠和人 / Stress and grey hair: mice and people | `health/body/why-hair-turns-grey/#ch5` |
| 一夜白头：传说和可能的解释 / White hair overnight: legends and what could look like it | `health/body/why-hair-turns-grey/#ch6` |
| 白发变黑：一根，不是一头 / Grey hair turning back: a hair, not a head | `health/body/why-hair-turns-grey/#ch7` |
| 白发研究的前沿（2026） / The frontier of grey hair research (2026) | `health/body/why-hair-turns-grey/#ch10` |

### 蛀牙是怎么形成的：糖、酸和一直在修补的牙 / What Causes Cavities? How Teeth Dissolve and Repair Themselves

`health/body/why-teeth-decay/` · essay

| 概念 | 深链 |
| --- | --- |
| 牙釉质的临界 pH / Critical pH of enamel | `health/body/why-teeth-decay/#ch1` |
| 吃糖后的酸曲线（Stephan 曲线） / The acid dip after sugar (Stephan curve) | `health/body/why-teeth-decay/#ch2` |
| 吃糖：次数还是总量 / Sugar and decay: how often or how much | `health/body/why-teeth-decay/#ch3` |
| 脱矿与再矿化的平衡 / Demineralisation and remineralisation | `health/body/why-teeth-decay/#ch4` |
| 氟怎样保护牙齿 / How fluoride protects teeth | `health/body/why-teeth-decay/#ch5` |
| 牙酸蚀与蛀牙 / Dental erosion and decay | `health/body/why-teeth-decay/#ch8` |
| 前沿：牙能不能长回来 / The frontier: can teeth grow back? | `health/body/why-teeth-decay/#ch10` |

### 人为什么会变老 / Why We Age

`health/body/why-we-age/` · essay

| 概念 | 深链 |
| --- | --- |
| 冈珀茨—梅克姆定律：死亡率每八年翻倍 / The Gompertz–Makeham law: mortality doubles every eight years | `health/body/why-we-age/#ch1` |
| 选择阴影：自然选择为什么不管老年 / The selection shadow: why natural selection fades with age | `health/body/why-we-age/#ch2` |
| 拮抗多效性：年轻时的好处，年老时的代价 / Antagonistic pleiotropy: early gain, late cost | `health/body/why-we-age/#ch3` |
| 可靠性理论：冗余用完的机器 / Reliability theory: machines that run out of redundancy | `health/body/why-we-age/#ch4` |
| 预期寿命涨了，最长寿命为什么没怎么涨 / Why life expectancy soared while maximum lifespan barely moved | `health/body/why-we-age/#ch8` |
| 衰老研究的前沿（2026） / The frontier of ageing research (2026) | `health/body/why-we-age/#ch10` |

### 体重为什么难减 / Why Weight Is Hard to Lose

`health/body/why-weight-is-hard-to-lose/` · essay

| 概念 | 深链 |
| --- | --- |
| 体重的动态能量平衡：靠近新平衡，而不是直线下降 / Dynamic energy balance: weight approaches a new level instead of falling in a line | `health/body/why-weight-is-hard-to-lose/#ch2` |
| 代谢适应：减重后消耗下降得比组织更多 / Metabolic adaptation: expenditure falls more than the lost tissue explains | `health/body/why-weight-is-hard-to-lose/#ch3` |
| 食欲反馈：瘦素、饥饿素和守住下限的身体 / Appetite feedback: leptin, ghrelin and a body that defends its lower limit | `health/body/why-weight-is-hard-to-lose/#ch4` |
| 低脂对低碳：饮食随机试验比出了什么 / Low-fat versus low-carb: what the diet trials found | `health/body/why-weight-is-hard-to-lose/#ch6` |
| GLP-1 类减重药：改的是食欲回路，停药会回升 / GLP-1 weight-loss drugs: they change the appetite loop, and weight returns when they stop | `health/body/why-weight-is-hard-to-lose/#ch8` |
| 减重研究的前沿（2026） / The frontier of weight-loss research (2026) | `health/body/why-weight-is-hard-to-lose/#ch10` |

### 一条健康新闻该信几分 / How to Read a Medical Study

`health/evidence/how-to-read-a-medical-study/` · essay

| 概念 | 深链 |
| --- | --- |
| 研究设计与健康用户效应：观察研究为什么会看错 / Study designs and the healthy-user effect: why observational studies mislead | `health/evidence/how-to-read-a-medical-study/#ch1` |
| 需治人数：要治多少人才帮到一个 / Number needed to treat: how many must be treated for one to benefit | `health/evidence/how-to-read-a-medical-study/#ch3` |
| 替代终点：指标好了，人未必好 / Surrogate endpoints: a better number is not a healthier person | `health/evidence/how-to-read-a-medical-study/#ch4` |
| 领先时间与过度诊断：筛查的错觉 / Lead time and overdiagnosis: the illusions of screening | `health/evidence/how-to-read-a-medical-study/#ch5` |
| 荟萃分析与森林图：把试验合起来，连同抽屉里的 / Meta-analysis and the forest plot: pooling trials, including the ones in the drawer | `health/evidence/how-to-read-a-medical-study/#ch7` |
| 医学证据的前沿（2026） / The frontier of medical evidence (2026) | `health/evidence/how-to-read-a-medical-study/#ch10` |

### 现在的人为什么比以前高？ / Why Are People Taller Than in the Past?

`health/evidence/why-people-are-taller-than-before/` · essay

| 概念 | 深链 |
| --- | --- |
| 身高的长期增长 / The secular trend in height | `health/evidence/why-people-are-taller-than-before/#ch1` |
| 平均身高是生活水平的一把尺子 / Average height as a gauge of living standards | `health/evidence/why-people-are-taller-than-before/#ch3` |
| 用大腿骨推算身高 / Estimating height from a thigh bone | `health/evidence/why-people-are-taller-than-before/#ch7` |
| 征兵册里少了谁 / Who is missing from army height records | `health/evidence/why-people-are-taller-than-before/#ch8` |
| 身高史还在争什么：前沿 / Open questions in the history of height | `health/evidence/why-people-are-taller-than-before/#ch10` |

### 药是怎么起作用的 / How Drugs Work

`health/medicine/how-drugs-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 药物靶点与受体占位曲线 / Drug targets and receptor occupancy | `health/medicine/how-drugs-work/#ch2` |
| 激动剂、部分激动剂与效价效能 / Agonists, partial agonists, potency, and efficacy | `health/medicine/how-drugs-work/#ch3` |
| 口服吸收、首过效应与生物利用度 / Oral absorption, first-pass effect, and bioavailability | `health/medicine/how-drugs-work/#ch5` |
| 肝酶相互作用、西柚汁与前药 / Liver enzyme interactions, grapefruit juice, and prodrugs | `health/medicine/how-drugs-work/#ch6` |
| 抗生素为什么对病毒没用 / Why antibiotics do not work on viruses | `health/medicine/how-drugs-work/#ch7` |
| 药理学前沿：超越小分子钥匙（2026） / Pharmacology frontier: beyond small-molecule keys (2026) | `health/medicine/how-drugs-work/#ch10` |

### 货币的起源：从贝壳、金本位到今天的钱 / The History of Money: From Barter Myth to Gold Standard to Bank Money

`history/economy/how-money-changed-shape/` · essay

| 概念 | 深链 |
| --- | --- |
| 货币的起源：以物易物，还是记账 / The Origin of Money: Barter or Bookkeeping | `history/economy/how-money-changed-shape/#ch1` |
| 最早的铸币 / The First Coins | `history/economy/how-money-changed-shape/#ch3` |
| 减成色：同样的银，更多的钱 / Debasement: More Coins from the Same Silver | `history/economy/how-money-changed-shape/#ch4` |
| 劣币驱逐良币（格雷欣法则） / Gresham's Law | `history/economy/how-money-changed-shape/#ch5` |
| 交子、会子和宝钞 / Paper Money in Song, Yuan and Ming China | `history/economy/how-money-changed-shape/#ch6` |
| 金本位的自动调节 / Price–Specie Flow and the Classical Gold Standard | `history/economy/how-money-changed-shape/#ch9` |
| 没有黄金以后的钱：前沿与争论（2026） / Money after Gold: Open Questions (2026) | `history/economy/how-money-changed-shape/#ch10` |

### 1929 年大萧条的原因：银行、黄金和物价 / What Caused the Great Depression? Bank Runs, Gold and Falling Prices

`history/economy/what-caused-the-great-depression/` · essay

| 概念 | 深链 |
| --- | --- |
| 大萧条的几种解释 / Explanations of the Great Depression | `history/economy/what-caused-the-great-depression/#ch11` |
| 1929 年股市崩盘 / The Wall Street crash of 1929 | `history/economy/what-caused-the-great-depression/#ch2` |
| 1930 年代的银行恐慌与货币收缩 / The banking panics of the 1930s and the shrinking of money | `history/economy/what-caused-the-great-depression/#ch3` |
| 两次大战之间的金本位 / The gold standard between the wars | `history/economy/what-caused-the-great-depression/#ch5` |
| 中国的银本位与 1930 年代 / China's silver standard in the 1930s | `history/economy/what-caused-the-great-depression/#ch8` |
| 斯穆特—霍利关税法 / The Smoot-Hawley tariff | `history/economy/what-caused-the-great-depression/#ch9` |
| 大萧条怎么结束：还在争的问题（2026） / What ended the Great Depression: open debates (2026) | `history/economy/what-caused-the-great-depression/#ch10` |

### 黑死病是怎么传播、怎么结束的，改变了欧洲什么 / The Black Death: How It Spread, How It Ended and What It Changed

`history/economy/what-the-black-death-changed/` · essay

| 概念 | 深链 |
| --- | --- |
| 鼠疫的三条传播途径 / How Plague Spreads: Rats, Fleas and Lungs | `history/economy/what-the-black-death-changed/#ch2` |
| 黑死病死了多少人 / How Many People Died in the Black Death | `history/economy/what-the-black-death-changed/#ch4` |
| 人少了，工资为什么涨 / Labour Scarcity and Real Wages | `history/economy/what-the-black-death-changed/#ch6` |
| 《劳工法》：用法律压工资 / The Statute of Labourers: Capping Wages by Law | `history/economy/what-the-black-death-changed/#ch7` |
| 黑死病与农奴制：西欧瓦解，东欧加强 / The Black Death and Serfdom: Two Paths | `history/economy/what-the-black-death-changed/#ch8` |
| 瘟疫与替罪羊 / Epidemics and Scapegoats | `history/economy/what-the-black-death-changed/#ch9` |
| 古 DNA 与黑死病：前沿与争论（2026） / Ancient DNA and the Black Death: Open Questions (2026) | `history/economy/what-the-black-death-changed/#ch11` |

### 哥伦布大交换：1492 年以后，作物和疾病怎样改变了世界 / What Was the Columbian Exchange? Crops, Diseases and People After 1492

`history/economy/what-the-columbian-exchange-changed/` · essay

| 概念 | 深链 |
| --- | --- |
| 哥伦布大交换交换了什么 / What Was Exchanged in the Columbian Exchange | `history/economy/what-the-columbian-exchange-changed/#ch2` |
| 为什么疾病主要传向美洲 / Why Diseases Mostly Went One Way | `history/economy/what-the-columbian-exchange-changed/#ch3` |
| 1492 年以后美洲原住民死了多少人 / How Many Indigenous People Died After 1492 | `history/economy/what-the-columbian-exchange-changed/#ch4` |
| 大西洋奴隶贸易 / The Atlantic Slave Trade | `history/economy/what-the-columbian-exchange-changed/#ch6` |
| 美洲作物与人口增长 / American Crops and Population Growth | `history/economy/what-the-columbian-exchange-changed/#ch8` |
| 单一品种的风险与爱尔兰大饥荒 / Monoculture Risk and the Irish Potato Famine | `history/economy/what-the-columbian-exchange-changed/#ch9` |
| 梅毒起源与小冰期：前沿与争论（2026） / Syphilis Origins and the Little Ice Age: Open Questions (2026) | `history/economy/what-the-columbian-exchange-changed/#ch10` |

### 新石器革命：人类为什么开始种地 / The Neolithic Revolution: Why Did Humans Start Farming?

`history/economy/why-farming-began/` · essay

| 概念 | 深链 |
| --- | --- |
| 采集一小时换多少 / Foraging Return Rates | `history/economy/why-farming-began/#ch2` |
| 野草怎么变成庄稼 / The Domestication Syndrome | `history/economy/why-farming-began/#ch4` |
| 农业的几个起点 / Independent Origins of Agriculture | `history/economy/why-farming-began/#ch6` |
| 农业的健康代价 / The Health Cost of Early Farming | `history/economy/why-farming-began/#ch7` |
| 种地的棘轮 / The Farming Ratchet | `history/economy/why-farming-began/#ch8` |
| 农业怎么传开 / How Farming Spread | `history/economy/why-farming-began/#ch9` |
| 农业起源的前沿 / Open Questions on the Origins of Agriculture | `history/economy/why-farming-began/#ch11` |

### 工业革命为什么先在英国发生 / Why the Industrial Revolution Began in Britain

`history/economy/why-the-industrial-revolution-started-in-britain/` · essay

| 概念 | 深链 |
| --- | --- |
| 马尔萨斯陷阱：技术进步变成了更多的人 / The Malthusian Trap: Progress Turned into More People | `history/economy/why-the-industrial-revolution-started-in-britain/#ch1` |
| 高工资、廉价能源与诱致性创新（Allen） / High Wages, Cheap Energy and Induced Innovation (Allen) | `history/economy/why-the-industrial-revolution-started-in-britain/#ch3` |
| 工业启蒙：知识和手艺之间的桥（Mokyr） / The Industrial Enlightenment: Bridging Knowledge and Craft (Mokyr) | `history/economy/why-the-industrial-revolution-started-in-britain/#ch5` |
| 大分流：英国与江南 / The Great Divergence: Britain and the Yangzi Delta | `history/economy/why-the-industrial-revolution-started-in-britain/#ch6` |
| 蒸汽机的效率：从纽科门到康沃尔 / Steam Engine Efficiency: From Newcomen to Cornwall | `history/economy/why-the-industrial-revolution-started-in-britain/#ch7` |
| 工业革命的几种解释：一张账与前沿 / Explaining the Industrial Revolution: A Ledger and the Frontier | `history/economy/why-the-industrial-revolution-started-in-britain/#ch10` |

### 碳 14 测年法的原理：能测多老，误差有多大 / How Does Carbon Dating Work, and How Accurate Is It?

`history/evidence/how-carbon-dating-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 碳 14 时钟：死了就停表 / The radiocarbon clock | `history/evidence/how-carbon-dating-works/#ch1` |
| 碳 14 校准曲线 / Radiocarbon calibration | `history/evidence/how-carbon-dating-works/#ch4` |
| 校准平台与多段年代 / Calibration plateaus and multiple date ranges | `history/evidence/how-carbon-dating-works/#ch5` |
| 储库效应 / The reservoir effect | `history/evidence/how-carbon-dating-works/#ch7` |
| 碳 14 污染与测年上限 / Contamination and the limit of radiocarbon | `history/evidence/how-carbon-dating-works/#ch8` |
| 核试验碳脉冲 / The bomb pulse | `history/evidence/how-carbon-dating-works/#ch10` |
| 碳 14 测年：还没有答案的（2026） / Radiocarbon dating: open questions (2026) | `history/evidence/how-carbon-dating-works/#ch11` |

### 科举制度：考试流程、录取率和谁考得上 / The Chinese Imperial Examination (Keju): How It Worked and Who Passed

`history/states/how-the-keju-selected-officials/` · essay

| 概念 | 深链 |
| --- | --- |
| 科举制度 / The imperial examination system (keju) | `history/states/how-the-keju-selected-officials/#ch1` |
| 糊名与誊录（匿名阅卷） / Anonymous marking | `history/states/how-the-keju-selected-officials/#ch4` |
| 考试的地区名额 / Regional examination quotas | `history/states/how-the-keju-selected-officials/#ch6` |
| 八股文 / The eight-legged essay | `history/states/how-the-keju-selected-officials/#ch7` |
| 科举与社会流动之争 / The keju and social mobility debate | `history/states/how-the-keju-selected-officials/#ch9` |
| 科举研究的前沿（2026） / The frontier of research on the keju (2026) | `history/states/how-the-keju-selected-officials/#ch11` |

### 法国大革命的原因：债务、面包和一张选票 / What Caused the French Revolution? Debt, Bread and How Votes Were Counted

`history/states/what-caused-the-french-revolution/` · essay

| 概念 | 深链 |
| --- | --- |
| 旧制度的财政危机：战争借款、利息和加不上去的税 / The Old Regime's fiscal crisis: war loans, interest and blocked taxes | `history/states/what-caused-the-french-revolution/#ch2` |
| 1789 年的面包账：工钱、面包价和剩下的钱 / The bread bill of 1789: wages, the price of a loaf and what was left | `history/states/what-caused-the-french-revolution/#ch4` |
| 三级会议：按等级投票还是按人头投票 / The Estates-General: voting by order or by head | `history/states/what-caused-the-french-revolution/#ch6` |
| 1789 年大恐慌：谣言怎样沿路传开 / The Great Fear of 1789: how a rumour travelled by road | `history/states/what-caused-the-french-revolution/#ch7` |
| 革命为什么总是出人意料（库兰） / Why revolutions take everyone by surprise (Kuran) | `history/states/what-caused-the-french-revolution/#ch8` |
| 史学家怎样解释法国大革命 / How historians explain the French Revolution | `history/states/what-caused-the-french-revolution/#ch9` |
| 前沿：用数据重看 1789 / At the frontier: re-reading 1789 with data | `history/states/what-caused-the-french-revolution/#ch10` |

### 王朝为什么兴衰：“周期”是真的吗 / Why Did Chinese Dynasties Rise and Fall? Testing the Dynastic Cycle

`history/states/why-dynasties-cycle/` · essay

| 概念 | 深链 |
| --- | --- |
| 王朝周期：一种有争议的说法 / The dynastic cycle: a contested idea | `history/states/why-dynasties-cycle/#ch9` |
| 人口—财政模型（图尔钦） / The demographic-fiscal model (Turchin) | `history/states/why-dynasties-cycle/#ch2` |
| 税基流失：越重越逃，越逃越重 / The shrinking tax base: heavier loads, more flight | `history/states/why-dynasties-cycle/#ch3` |
| 精英过剩 / Elite overproduction | `history/states/why-dynasties-cycle/#ch4` |
| 复杂性的回报递减（泰恩特） / Diminishing returns on complexity (Tainter) | `history/states/why-dynasties-cycle/#ch5` |
| 国家兴亡研究的前沿（2026） / The frontier of research on state collapse (2026) | `history/states/why-dynasties-cycle/#ch10` |

### 古罗马水渠是怎么把水引进城的？ / How Did Roman Aqueducts Work?

`history/technology/how-roman-aqueducts-worked/` · essay

| 概念 | 深链 |
| --- | --- |
| 水力坡度 / Hydraulic gradient | `history/technology/how-roman-aqueducts-worked/#ch2` |
| 古代的水准测量 / Levelling in antiquity | `history/technology/how-roman-aqueducts-worked/#ch3` |
| 架在拱上的水渠 / Aqueduct bridges | `history/technology/how-roman-aqueducts-worked/#ch5` |
| 倒虹吸 / Inverted siphon | `history/technology/how-roman-aqueducts-worked/#ch6` |
| 明渠流 / Open-channel flow | `history/technology/how-roman-aqueducts-worked/#ch7` |
| 水渠里的水垢 / Limescale in aqueducts | `history/technology/how-roman-aqueducts-worked/#ch8` |
| 罗马的铅管 / Roman lead pipes | `history/technology/how-roman-aqueducts-worked/#ch9` |
| 罗马水渠的未解问题（2026） / Open questions about Roman aqueducts (2026) | `history/technology/how-roman-aqueducts-worked/#ch10` |

### 没有 GPS，古代水手怎么知道自己在哪里？纬度、经度和海上的钟 / How Did Sailors Find Longitude? Navigating Before GPS

`history/technology/how-sailors-found-longitude/` · essay

| 概念 | 深链 |
| --- | --- |
| 用时间差求经度 / Longitude from a time difference | `history/technology/how-sailors-found-longitude/#ch2` |
| 沿纬度航行与星星认路 / Latitude sailing and star wayfinding | `history/technology/how-sailors-found-longitude/#ch4` |
| 1714 年经度奖金 / The Longitude Prize of 1714 | `history/technology/how-sailors-found-longitude/#ch5` |
| 航海天文钟 / The marine chronometer | `history/technology/how-sailors-found-longitude/#ch7` |
| 月距法 / The lunar distance method | `history/technology/how-sailors-found-longitude/#ch8` |
| 没有卫星的导航（2026） / Navigating without satellites (2026) | `history/technology/how-sailors-found-longitude/#ch10` |

### 金字塔是怎么建成的：石头、坡道和人力的账 / How Were the Pyramids Built? Ramps, Sledges and the Arithmetic of Labour

`history/technology/how-the-pyramids-were-built/` · essay

| 概念 | 深链 |
| --- | --- |
| 尼罗河运石与梅勒日记 / River transport and the diary of Merer | `history/technology/how-the-pyramids-were-built/#ch4` |
| 湿沙上的雪橇 / Sledges on wet sand | `history/technology/how-the-pyramids-were-built/#ch5` |
| 金字塔的坡道方案 / Pyramid ramp designs | `history/technology/how-the-pyramids-were-built/#ch6` |
| 金字塔怎么对准正北 / How the pyramids were aligned north | `history/technology/how-the-pyramids-were-built/#ch8` |
| 建金字塔的是什么人 / Who built the pyramids | `history/technology/how-the-pyramids-were-built/#ch9` |
| 建金字塔要多少人 / How many people built the pyramids | `history/technology/how-the-pyramids-were-built/#ch10` |
| 金字塔未解之处（2026） / What is still unknown about the pyramids (2026) | `history/technology/how-the-pyramids-were-built/#ch11` |

### 为什么一小时有 60 分钟？六十进制、巴比伦和 0 的来历 / Why Are There 60 Minutes in an Hour? Babylon, Base 60 and Zero

`history/technology/why-an-hour-has-sixty-minutes/` · essay

| 概念 | 深链 |
| --- | --- |
| 六十进制 / Base 60 (sexagesimal) | `history/technology/why-an-hour-has-sixty-minutes/#ch1` |
| 没有 0 的位值制 / Place value without a zero | `history/technology/why-an-hour-has-sixty-minutes/#ch3` |
| 随季节伸缩的小时 / Seasonal hours | `history/technology/why-an-hour-has-sixty-minutes/#ch5` |
| 十二时辰与百刻 / Chinese shichen and ke | `history/technology/why-an-hour-has-sixty-minutes/#ch6` |
| 法国的十进制时间 / French decimal time | `history/technology/why-an-hour-has-sixty-minutes/#ch8` |
| 0 的历史 / History of zero | `history/technology/why-an-hour-has-sixty-minutes/#ch9` |
| 秒的新定义（2026） / Redefining the second (2026) | `history/technology/why-an-hour-has-sixty-minutes/#ch10` |

### 创新扩散曲线：好发明为什么要几十年才普及 / The Technology Adoption Curve: Why Good Inventions Spread Slowly

`history/technology/why-inventions-spread-slowly/` · essay

| 概念 | 深链 |
| --- | --- |
| 巴斯扩散模型：自己来的和被带来的 / The Bass diffusion model: arriving alone or brought along | `history/technology/why-inventions-spread-slowly/#ch2` |
| 对谁划算：杂交玉米和拖拉机 / Who it pays for: hybrid corn and the tractor | `history/technology/why-inventions-spread-slowly/#ch3` |
| 雕版与活字：两种不同的账 / Woodblocks and movable type: two different sums | `history/technology/why-inventions-spread-slowly/#ch4` |
| 工厂电气化与 J 曲线 / Factory electrification and the J-curve | `history/technology/why-inventions-spread-slowly/#ch7` |
| S 形曲线猜不出顶 / An S-curve cannot tell you its ceiling | `history/technology/why-inventions-spread-slowly/#ch9` |
| “普及越来越快”里的错觉 / The illusion in 'adoption is getting faster' | `history/technology/why-inventions-spread-slowly/#ch10` |
| 未解：用的人多了，为什么还看不见效果 / Open: many users, few visible results | `history/technology/why-inventions-spread-slowly/#ch11` |

### 股票是怎么成交的：订单簿和买卖价差 / How the Stock Market Works: Order Books and the Bid–Ask Spread

`investment/basics/how-a-trade-gets-done/` · essay

| 概念 | 深链 |
| --- | --- |
| 限价订单簿：价格优先、时间优先 / The limit order book: price first, then time | `investment/basics/how-a-trade-gets-done/#ch2` |
| 价格冲击的平方根规律 / Price impact and the square-root rule | `investment/basics/how-a-trade-gets-done/#ch4` |
| 集合竞价：一个价格成交最多 / The call auction: one price, the most shares | `investment/basics/how-a-trade-gets-done/#ch5` |
| 逆向选择与买卖价差 / Adverse selection and the bid–ask spread | `investment/basics/how-a-trade-gets-done/#ch6` |
| 订单送去哪里：暗池与订单流付款 / Order routing: dark pools and payment for order flow | `investment/basics/how-a-trade-gets-done/#ch7` |
| 股票交收周期：T+1 的两种意思 / The stock settlement cycle: what T+1 means | `investment/basics/how-a-trade-gets-done/#ch8` |
| 交易制度的争论（2026） / Market structure: what is disputed (2026) | `investment/basics/how-a-trade-gets-done/#ch11` |

### 三张财务报表是怎么连在一起的 / How to Read Financial Statements

`investment/basics/how-to-read-financial-statements/` · essay

| 概念 | 深链 |
| --- | --- |
| 三张财务报表的勾稽关系 / How the three financial statements link | `investment/basics/how-to-read-financial-statements/#ch1` |
| 应计制：收入不等于收款 / Accrual accounting: revenue is not cash | `investment/basics/how-to-read-financial-statements/#ch5` |
| 现金转换周期与自给增速 / The cash conversion cycle and self-funded growth | `investment/basics/how-to-read-financial-statements/#ch6` |
| 杜邦分解：净资产收益率的三块 / DuPont analysis: the three parts of ROE | `investment/basics/how-to-read-financial-statements/#ch7` |
| 股票回购、稀释与每股收益 / Share buybacks, dilution and EPS | `investment/basics/how-to-read-financial-statements/#ch8` |
| 利润质量与常见的美化手法 / Earnings quality and common accounting tricks | `investment/basics/how-to-read-financial-statements/#ch9` |
| 财务报告的前沿（2026） / The frontier of financial reporting (2026) | `investment/basics/how-to-read-financial-statements/#ch10` |

### 指数基金还是主动基金：什么都不挑的基金为什么长期排在前面 / Index Funds vs. Active Management: Why Choosing Nothing Beats Most Managers

`investment/basics/index-or-active/` · essay

| 概念 | 深链 |
| --- | --- |
| 市值加权指数与自动调样 / Market-cap-weighted index construction and turnover | `investment/basics/index-or-active/#ch1` |
| 股票回报右偏与少数大赢家 / Right-skewed stock returns and the handful of winners | `investment/basics/index-or-active/#ch4` |
| 幸存者偏差与区分运气和本事 / Survivorship bias, mean reversion, and telling skill from luck | `investment/basics/index-or-active/#ch5` |
| ETF 申购赎回机制与套利带 / ETF creation–redemption and the arbitrage band | `investment/basics/index-or-active/#ch7` |
| 格罗斯曼–斯蒂格利茨悖论与主动/被动均衡 / The Grossman–Stiglitz paradox and the active–passive equilibrium | `investment/basics/index-or-active/#ch8` |
| 指数与主动之争的前沿（2026 年 12 月） / Index vs. active: the frontier (December 2026) | `investment/basics/index-or-active/#ch10` |

### 一只股票值多少钱 / What a Stock Is Worth

`investment/basics/what-a-stock-is-worth/` · essay

| 概念 | 深链 |
| --- | --- |
| 现金流折现与戈登增长模型 / Discounted cash flow and the Gordon growth model | `investment/basics/what-a-stock-is-worth/#ch3` |
| 市盈率与反向 DCF / The P/E ratio and reverse DCF | `investment/basics/what-a-stock-is-worth/#ch4` |
| 席勒市盈率（CAPE） / Shiller's cyclically adjusted P/E (CAPE) | `investment/basics/what-a-stock-is-worth/#ch5` |
| 股权风险溢价 / The equity risk premium | `investment/basics/what-a-stock-is-worth/#ch6` |
| CAPM 与 β / CAPM and beta | `investment/basics/what-a-stock-is-worth/#ch7` |
| 因子模型与 α / Factor models and alpha | `investment/basics/what-a-stock-is-worth/#ch7` |
| 有效市场与过度波动 / Efficient markets and excess volatility | `investment/basics/what-a-stock-is-worth/#ch8` |
| 主动管理的算术与指数基金 / The arithmetic of active management and index funds | `investment/basics/what-a-stock-is-worth/#ch9` |
| 2026 年的估值、集中度与 AI 投资之争 / Valuations, concentration and the AI-investment debate in 2026 | `investment/basics/what-a-stock-is-worth/#ch11` |

### 价格可以离谱多久 / How Long Can a Price Stay Wrong?

`investment/basics/why-markets-go-mad/` · essay

| 概念 | 深链 |
| --- | --- |
| 泡沫与转售期权 / Bubbles and the resale option | `investment/basics/why-markets-go-mad/#ch2` |
| 套利的极限 / The limits to arbitrage | `investment/basics/why-markets-go-mad/#ch3` |
| 做空与逼空 / Short selling and the short squeeze | `investment/basics/why-markets-go-mad/#ch4` |
| 信息瀑布与羊群效应 / Information cascades and herding | `investment/basics/why-markets-go-mad/#ch5` |
| 前景理论与损失厌恶 / Prospect theory and loss aversion | `investment/basics/why-markets-go-mad/#ch6` |
| 处置效应与过度交易 / The disposition effect and overtrading | `investment/basics/why-markets-go-mad/#ch7` |
| 反身性：价格反过来改变价值 / Reflexivity: prices that change the fundamentals | `investment/basics/why-markets-go-mad/#ch9` |
| 2026 年的行为金融前沿 / Behavioural finance in 2026 | `investment/basics/why-markets-go-mad/#ch11` |

### 对未来的一个赌注，怎么可能有“公道价” / How Can a Bet on the Future Have a Fair Price?

`investment/derivatives/a-fair-price-for-a-bet/` · essay

| 概念 | 深链 |
| --- | --- |
| 远期价格与持有成本 / Forward price and cost of carry | `investment/derivatives/a-fair-price-for-a-bet/#ch1` |
| 期权收益与看涨–看跌平价 / Option payoffs and put–call parity | `investment/derivatives/a-fair-price-for-a-bet/#ch2` |
| 一步二叉树：复制与风险中性概率 / One-step binomial: replication and risk-neutral probability | `investment/derivatives/a-fair-price-for-a-bet/#ch3` |
| CRR 二叉树与美式期权 / The CRR binomial tree and American options | `investment/derivatives/a-fair-price-for-a-bet/#ch4` |
| 几何布朗运动与波动率 / Geometric Brownian motion and volatility | `investment/derivatives/a-fair-price-for-a-bet/#ch5` |
| 布莱克–斯科尔斯公式与方程 / The Black–Scholes formula and equation | `investment/derivatives/a-fair-price-for-a-bet/#ch6` |
| 希腊字母与 Delta 对冲 / The Greeks and delta hedging | `investment/derivatives/a-fair-price-for-a-bet/#ch7` |
| 隐含波动率、微笑与肥尾 / Implied volatility, the smile and fat tails | `investment/derivatives/a-fair-price-for-a-bet/#ch8` |
| 赫斯顿随机波动率模型 / The Heston stochastic volatility model | `investment/derivatives/a-fair-price-for-a-bet/#ch9` |
| 保证金、杠杆与中央清算 / Margin, leverage and central clearing | `investment/derivatives/a-fair-price-for-a-bet/#ch9` |
| 套期保值、基差风险与名义本金 / Hedging, basis risk and notional amounts | `investment/derivatives/a-fair-price-for-a-bet/#ch10` |
| 衍生品市场的前沿（2026 年 11 月） / The frontier of derivatives markets (November 2026) | `investment/derivatives/a-fair-price-for-a-bet/#ch11` |

### 期权策略各自在赌什么 / What Each Option Strategy Bets On

`investment/derivatives/how-option-strategies-pay/` · essay

| 概念 | 深链 |
| --- | --- |
| 垂直价差与领口：用上限换成本 / Vertical spreads and collars: trading upside for cost | `investment/derivatives/how-option-strategies-pay/#ch3` |
| 跨式、铁鹰与蝶式：赌波动还是赌区间 / Straddles, iron condors and butterflies: betting on movement vs range | `investment/derivatives/how-option-strategies-pay/#ch4` |
| 日历价差与对角价差：赌时间与期限结构 / Calendar and diagonal spreads: betting on time and term structure | `investment/derivatives/how-option-strategies-pay/#ch5` |
| 胜率高不等于期望为正：期权的概率与赔率 / High probability of profit is not positive expected value | `investment/derivatives/how-option-strategies-pay/#ch6` |
| 期权保证金与资金效率：定义风险与裸卖 / Option margin and buying power: defined risk vs naked shorts | `investment/derivatives/how-option-strategies-pay/#ch7` |
| 期权策略的前沿（2026 年 12 月） / Option strategies: the frontier (December 2026) | `investment/derivatives/how-option-strategies-pay/#ch10` |

### 期权的希腊字母：一张期权的价格到底对什么敏感 / What the Option Greeks Measure

`investment/derivatives/what-the-greeks-measure/` · essay

| 概念 | 深链 |
| --- | --- |
| 期权价格的五个输入：内在价值与时间价值 / The five inputs of an option's price: intrinsic and time value | `investment/derivatives/what-the-greeks-measure/#ch1` |
| 期权盈亏归因：Delta、Gamma、Theta、Vega 四项 / Option P&L attribution: delta, gamma, theta and vega terms | `investment/derivatives/what-the-greeks-measure/#ch4` |
| Gamma 与 Theta 的交换：时间损耗是 Gamma 的租金 / The gamma–theta trade-off: time decay is the rent on gamma | `investment/derivatives/what-the-greeks-measure/#ch5` |
| IV crush：财报前后的事件波动率 / IV crush: event volatility around earnings | `investment/derivatives/what-the-greeks-measure/#ch6` |
| Rho、利率与股息对期权价格的影响 / Rho: how rates and dividends move option prices | `investment/derivatives/what-the-greeks-measure/#ch7` |
| 组合的希腊字母：把策略读成净 Delta、Gamma、Theta、Vega / Position Greeks: reading a strategy as net delta, gamma, theta and vega | `investment/derivatives/what-the-greeks-measure/#ch8` |
| 期权希腊字母的前沿（2026 年 12 月） / Option Greeks: the frontier (December 2026) | `investment/derivatives/what-the-greeks-measure/#ch10` |

### 卖期权收租：The Wheel 到底赚了多少 / Renting Out a Stock: What the Wheel Really Earns

`investment/derivatives/what-the-wheel-earns/` · essay

| 概念 | 深链 |
| --- | --- |
| The Wheel（卖看跌、接货、卖看涨的循环） / The Wheel (sell puts, take assignment, sell calls) | `investment/derivatives/what-the-wheel-earns/#ch1` |
| 现金担保的看跌期权 / Cash-secured put | `investment/derivatives/what-the-wheel-earns/#ch1` |
| 备兑看涨与卖出看跌的等价 / Covered call and short put: the same payoff | `investment/derivatives/what-the-wheel-earns/#ch2` |
| 按 Delta 挑行权价 / Choosing a strike by delta | `investment/derivatives/what-the-wheel-earns/#ch3` |
| 权利金不等于利润：净值 = 现金 + 股票 − 期权负债 / Premium is not profit: equity = cash + stock − option liability | `investment/derivatives/what-the-wheel-earns/#ch5` |
| 对齐仓位再比较：一张合约与满仓持有 / Matching exposure before comparing: one contract against all-in | `investment/derivatives/what-the-wheel-earns/#ch6` |
| 有存入时的收益和回撤 / Returns and drawdowns with deposits | `investment/derivatives/what-the-wheel-earns/#ch7` |
| 模型定价的期权回测 / Option backtests on model prices | `investment/derivatives/what-the-wheel-earns/#ch8` |
| 不偷看未来的回测：信号、成交和成本 / A backtest that does not peek: signals, fills and costs | `investment/derivatives/what-the-wheel-earns/#ch9` |
| 除息前的提前行权 / Early exercise before an ex-dividend date | `investment/derivatives/what-the-wheel-earns/#ch10` |
| 卖权指数与波动率风险溢价 / Put-writing indices and the volatility risk premium | `investment/derivatives/what-the-wheel-earns/#ch11` |

### 波动率是什么，能不能拿来交易 / What Volatility Is, and Whether It Can Be Traded

`investment/derivatives/what-volatility-is/` · essay

| 概念 | 深链 |
| --- | --- |
| 已实现波动率的估计：收盘价与区间 / Estimating realised volatility: closing prices and the daily range | `investment/derivatives/what-volatility-is/#ch1` |
| 波动聚集与 GARCH(1,1) / Volatility clustering and GARCH(1,1) | `investment/derivatives/what-volatility-is/#ch3` |
| 从一排期权到 30 天的方差（VIX 算法） / From a strip of options to 30-day variance (how the VIX is computed) | `investment/derivatives/what-volatility-is/#ch4` |
| 方差风险溢价：隐含为什么常高于实现 / The variance risk premium: why implied usually exceeds realised | `investment/derivatives/what-volatility-is/#ch5` |
| 波动率期限结构与 VIX 期货的展期 / The volatility term structure and the roll of VIX futures | `investment/derivatives/what-volatility-is/#ch6` |
| 波动率研究的前沿（2026 年 12 月） / Volatility research: the frontier (December 2026) | `investment/derivatives/what-volatility-is/#ch10` |

### 存的钱够花多少年 / How Long Will the Money Last?

`investment/planning/how-long-will-the-money-last/` · essay

| 概念 | 深链 |
| --- | --- |
| 一生的预算与储蓄率 / The lifetime budget and the saving rate | `investment/planning/how-long-will-the-money-last/#ch1` |
| 提取率与耗尽年数 / Withdrawal rate and depletion time | `investment/planning/how-long-will-the-money-last/#ch4` |
| 回报顺序风险 / Sequence-of-returns risk | `investment/planning/how-long-will-the-money-last/#ch5` |
| 生存曲线与冈珀茨定律 / Survival curves and the Gompertz law | `investment/planning/how-long-will-the-money-last/#ch6` |
| 长寿风险与年金 / Longevity risk and annuities | `investment/planning/how-long-will-the-money-last/#ch7` |
| 应急金：自己给自己的保险 / The emergency fund as self-insurance | `investment/planning/how-long-will-the-money-last/#ch9` |
| 定投与一次投入 / Regular investing against a lump sum | `investment/planning/how-long-will-the-money-last/#ch10` |
| 退休收入研究前沿（2026） / Retirement income research (2026) | `investment/planning/how-long-will-the-money-last/#ch11` |

### 杠杆和爆仓是什么意思：保证金、强制平仓和杠杆 ETF / Leverage and Margin Calls Explained: How Traders Get Wiped Out

`investment/portfolio/how-leverage-cuts-both-ways/` · essay

| 概念 | 深链 |
| --- | --- |
| 杠杆倍数：盈亏怎样被放大 / Leverage ratio: how gains and losses are multiplied | `investment/portfolio/how-leverage-cuts-both-ways/#ch1` |
| 追缴保证金与强平价 / The price of a margin call | `investment/portfolio/how-leverage-cuts-both-ways/#ch3` |
| 碰一次就出局：触线概率 / Touching the line once: the chance of a margin call | `investment/portfolio/how-leverage-cuts-both-ways/#ch4` |
| 强制平仓的连锁 / A cascade of forced liquidations | `investment/portfolio/how-leverage-cuts-both-ways/#ch5` |
| 杠杆基金的每日重置 / The daily reset of leveraged funds | `investment/portfolio/how-leverage-cuts-both-ways/#ch6` |
| 合成杠杆：没有借款的杠杆 / Synthetic leverage: leverage without a loan | `investment/portfolio/how-leverage-cuts-both-ways/#ch8` |
| 杠杆研究的争论（2026） / Disputes about leverage (2026) | `investment/portfolio/how-leverage-cuts-both-ways/#ch10` |

### 多少风险值得冒 / How Much Risk Is Worth Taking

`investment/portfolio/how-much-risk-is-worth-taking/` · essay

| 概念 | 深链 |
| --- | --- |
| 均值–方差与有效前沿 / The mean–variance efficient frontier | `investment/portfolio/how-much-risk-is-worth-taking/#ch2` |
| 夏普比率与资本市场线 / Sharpe ratio and the capital market line | `investment/portfolio/how-much-risk-is-worth-taking/#ch3` |
| 估计误差：最优组合为什么不稳 / Estimation error: why optimal portfolios are unstable | `investment/portfolio/how-much-risk-is-worth-taking/#ch6` |
| 波动拖累：算术平均与几何平均 / Volatility drag: arithmetic and geometric returns | `investment/portfolio/how-much-risk-is-worth-taking/#ch7` |
| 再平衡与分散收益 / Rebalancing and the diversification return | `investment/portfolio/how-much-risk-is-worth-taking/#ch8` |
| 凯利公式：下多大注 / The Kelly criterion | `investment/portfolio/how-much-risk-is-worth-taking/#ch9` |
| 组合研究的前沿（2026） / Portfolio research frontier (2026) | `investment/portfolio/how-much-risk-is-worth-taking/#ch10` |

### 收益率曲线在说什么 / What the Yield Curve Says

`investment/rates/what-the-yield-curve-says/` · essay

| 概念 | 深链 |
| --- | --- |
| 同一条曲线，两种读法：预期和期限溢价为什么分不开 / One curve, two readings: why expectations and the term premium cannot be told apart | `investment/rates/what-the-yield-curve-says/#ch3` |
| 持有期回报、骑乘曲线与远期利率的打平点 / Holding-period return, roll-down and the forward as break-even | `investment/rates/what-the-yield-curve-says/#ch4` |
| ACM 与 Kim–Wright：期限溢价的两种估计 / ACM and Kim–Wright: two estimates of the term premium | `investment/rates/what-the-yield-curve-says/#ch5` |
| 凸性、免疫与哑铃型组合 / Convexity, immunisation and the barbell | `investment/rates/what-the-yield-curve-says/#ch7` |
| 曲线的三种动法：水平、斜率、曲率 / Level, slope and curvature | `investment/rates/what-the-yield-curve-says/#ch8` |
| 倒挂是降息预期还是期限溢价太低 / Is an inversion rate-cut expectations or a low term premium? | `investment/rates/what-the-yield-curve-says/#ch9` |
| 信用利差：违约概率 × 违约损失 / Credit spread: default probability × loss given default | `investment/rates/what-the-yield-curve-says/#ch10` |
| 评级、垃圾债与违约扎堆 / Ratings, junk bonds and clustered defaults | `investment/rates/what-the-yield-curve-says/#ch11` |
| 2022–2026 年：倒挂、解除倒挂与美债收益率上涨 / 2022–2026: inversion, un-inversion and rising Treasury yields | `investment/rates/what-the-yield-curve-says/#ch12` |

### 母语会忘吗：孩子为什么慢慢不说家里的语言了 / Can You Forget Your Native Language? How Families Lose or Keep a Home Language

`language/change/how-a-home-language-gets-lost/` · essay

| 概念 | 深链 |
| --- | --- |
| 母语会忘吗：离开得越早，忘得越干净 / First language attrition: can you forget your native language? | `language/change/how-a-home-language-gets-lost/#ch1` |
| 听得懂却不肯说：接受型双语 / Receptive bilingualism: understands but does not speak | `language/change/how-a-home-language-gets-lost/#ch2` |
| 一上学，家里的语言为什么变少 / Heritage language loss after school starts | `language/change/how-a-home-language-gets-lost/#ch3` |
| 三代人之间，语言丢掉多少 / Language shift across three generations | `language/change/how-a-home-language-gets-lost/#ch7` |
| 语言竞争模型：一定有一种会赢吗 / Language competition model: must one language win? | `language/change/how-a-home-language-gets-lost/#ch9` |
| 保住家庭语言，什么做法有证据 / Keeping a home language: what has evidence, and what is unknown | `language/change/how-a-home-language-gets-lost/#ch10` |

### 语言为什么会变 / Why Languages Change

`language/change/how-languages-change/` · essay

| 概念 | 深链 |
| --- | --- |
| 音变是成规律的：格林定律 / Regular sound change: Grimm’s law | `language/change/how-languages-change/#ch2` |
| 比较法：倒推祖先语言 / The comparative method: reconstructing an ancestor | `language/change/how-languages-change/#ch3` |
| 新说法怎样普及：偏好与漂变 / How new forms spread: preference and drift | `language/change/how-languages-change/#ch4` |
| 声调的产生 / Tonogenesis: where tones come from | `language/change/how-languages-change/#ch7` |
| 方言连续体：语言和方言的界线 / Dialect continuum: language or dialect | `language/change/how-languages-change/#ch8` |
| 语言年代学：词汇时钟为什么不准 / Glottochronology: why the word clock fails | `language/change/how-languages-change/#ch9` |
| 语言变化的前沿（2026） / The frontier of language change (2026) | `language/change/how-languages-change/#ch10` |

### 世界上有多少种语言？为什么各家数字不一样 / How Many Languages Are There in the World? Why the Counts Differ

`language/change/how-many-languages-are-there/` · essay

| 概念 | 深链 |
| --- | --- |
| 怎么数语言：目录的规矩 / Counting languages: what a catalogue includes | `language/change/how-many-languages-are-there/#ch2` |
| 互通的界线：一条线切不准 / The intelligibility cut-off: no single line works | `language/change/how-many-languages-are-there/#ch3` |
| 语言密度的地理 / Where languages are densest | `language/change/how-many-languages-are-there/#ch4` |
| 说话人数的排名与份额 / Speakers by rank and share | `language/change/how-many-languages-are-there/#ch6` |
| 最古老的语言：文字的年代不是话的年代 / The oldest language: writing is not age | `language/change/how-many-languages-are-there/#ch7` |
| 语言停用的速度 / The rate at which languages fall silent | `language/change/how-many-languages-are-there/#ch8` |
| 前沿：记录、复兴和 AI（2026 年 12 月） / Frontier: records, revival and AI (December 2026) | `language/change/how-many-languages-are-there/#ch10` |

### 手语是世界通用的吗？ / Is Sign Language Universal?

`language/change/is-sign-language-universal/` · essay

| 概念 | 深链 |
| --- | --- |
| 手语的象似性和透明度 / Iconicity and transparency in signs | `language/change/is-sign-language-universal/#ch4` |
| 手语词的部件：手形、位置、动作 / The parameters of a sign: handshape, place, movement | `language/change/is-sign-language-universal/#ch5` |
| 手语的亲缘：跟着学校走 / Sign language families: relations that follow schools | `language/change/is-sign-language-universal/#ch6` |
| 空间语法：谁对谁做了什么 / Spatial grammar: who did what to whom | `language/change/is-sign-language-universal/#ch7` |
| 新生的手语：尼加拉瓜和村庄手语 / Emerging sign languages: Nicaragua and the villages | `language/change/is-sign-language-universal/#ch8` |
| 国际手语和国家通用手语 / International Sign and national standards | `language/change/is-sign-language-universal/#ch10` |
| 前沿：机器翻译手语（2026 年 12 月） / Frontier: machine translation of signing (December 2026) | `language/change/is-sign-language-universal/#ch11` |

### 学会一门外语要多久，成年人为什么学得慢 / How Long Does It Take to Learn a Language, and Why Is It Hard for Adults?

`language/learning/why-learning-a-language-is-hard/` · essay

| 概念 | 深链 |
| --- | --- |
| 学会一门外语要多少小时 / How many hours it takes to learn a language | `language/learning/why-learning-a-language-is-hard/#ch1` |
| 为什么听不出外语里的音 / Why adults can't hear some foreign sounds | `language/learning/why-learning-a-language-is-hard/#ch2` |
| 第二语言的关键期：坎还是坡 / Critical period for second language acquisition: cliff or slope? | `language/learning/why-learning-a-language-is-hard/#ch4` |
| 多少词汇量才能看懂英文 / Vocabulary coverage: how many words you need to understand | `language/learning/why-learning-a-language-is-hard/#ch5` |
| 语法要专门学，还是多听就会 / Explicit and implicit grammar learning | `language/learning/why-learning-a-language-is-hard/#ch7` |
| 看得懂却说不出：输入和输出 / Input and output: why you understand but can't speak | `language/learning/why-learning-a-language-is-hard/#ch8` |
| 用 App 和 AI 学外语：还不知道什么 / Learning a language with apps and AI: what is unknown | `language/learning/why-learning-a-language-is-hard/#ch10` |

### 动物有语言吗：从蜜蜂的舞蹈说起 / Do Animals Have Language? What Bees, Birds and Whales Can Say

`language/origins/do-animals-have-language/` · essay

| 概念 | 深链 |
| --- | --- |
| 语言的设计特征：把“有没有语言”拆开 / Design features of language | `language/origins/do-animals-have-language/#ch1` |
| 蜜蜂的 8 字舞：角度是方向，时间是距离 / The waggle dance: angle for direction, time for distance | `language/origins/do-animals-have-language/#ch2` |
| 有所指的报警声 / Referential alarm calls | `language/origins/do-animals-have-language/#ch4` |
| 动物的叫声组合算不算句法 / Do animal call combinations count as syntax? | `language/origins/do-animals-have-language/#ch5` |
| 语言里的嵌套与记性 / Nesting in language, and its limits | `language/origins/do-animals-have-language/#ch9` |
| 前沿：AI 能翻译动物吗（2026 年 12 月） / Frontier: can AI translate animals? (December 2026) | `language/origins/do-animals-have-language/#ch10` |

### 平仄怎么分：格律诗和英文诗的节奏是怎么来的 / What Is Iambic Pentameter? How Poems Keep Time in English and Chinese

`language/poetry/how-poems-keep-time/` · essay

| 概念 | 深链 |
| --- | --- |
| 平仄：平声和上、去、入 / Ping and ze: level and oblique tones | `language/poetry/how-poems-keep-time/#ch2` |
| 五步抑扬格 / The iambic pentameter line | `language/poetry/how-poems-keep-time/#ch3` |
| 律诗的平仄格式：对与粘 / Regulated verse: opposition and adhesion | `language/poetry/how-poems-keep-time/#ch4` |
| 入声字与唐诗的平仄 / The entering tone and why Tang poems sound off | `language/poetry/how-poems-keep-time/#ch6` |
| 破格：替换与诗律学者的分歧 / Metrical substitution, and how metrists disagree | `language/poetry/how-poems-keep-time/#ch7` |
| 碰巧合律的机会 / Metre by accident | `language/poetry/how-poems-keep-time/#ch8` |
| 前沿：机器写的格律诗（2026 年 12 月） / Frontier: machine verse in metre (December 2026) | `language/poetry/how-poems-keep-time/#ch10` |

### 机器翻译的原理：翻译软件为什么还会翻错 / How Does Google Translate Work, and How Accurate Is It?

`language/statistics/how-machine-translation-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 机器翻译的三个阶段 / Three stages of machine translation | `language/statistics/how-machine-translation-works/#ch2` |
| 词对齐：从成对的句子里猜词义 / Word alignment from sentence pairs | `language/statistics/how-machine-translation-works/#ch3` |
| 统计机器翻译：意思分乘以通顺分 / Statistical machine translation: meaning times fluency | `language/statistics/how-machine-translation-works/#ch4` |
| BLEU 分数：量的是像不像 / BLEU score: likeness, not correctness | `language/statistics/how-machine-translation-works/#ch6` |
| 原文没说，译文必须说：他还是她 / What the original leaves out: he or she | `language/statistics/how-machine-translation-works/#ch7` |
| 小语种为什么翻得差：句子少，还不干净 / Why small languages are translated worse | `language/statistics/how-machine-translation-works/#ch8` |
| 前沿：机器翻译赶上人了吗（2026 年 12 月） / Frontier: has machine translation caught up with people? (December 2026) | `language/statistics/how-machine-translation-works/#ch10` |

### 为什么一百个词就占了一半的话 / Why a Few Words Do Most of the Work

`language/statistics/why-a-few-words-do-most-of-the-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 齐夫定律：第二名是第一名的一半 / Zipf's law: the second is half the first | `language/statistics/why-a-few-words-do-most-of-the-work/#ch1` |
| 希普斯定律：读得越多，新词来得越慢 / Heaps' law: the more you read, the slower new words come | `language/statistics/why-a-few-words-do-most-of-the-work/#ch2` |
| 常用词为什么短：齐夫简略律与高效编码 / Why common words are short: Zipf's law of abbreviation and efficient coding | `language/statistics/why-a-few-words-do-most-of-the-work/#ch3` |
| 语言的冗余度与熵率 / Redundancy and entropy rate of language | `language/statistics/why-a-few-words-do-most-of-the-work/#ch4` |
| 猴子打字也有齐夫律：什么解释才算解释 / Monkeys typing obey Zipf too: what counts as an explanation | `language/statistics/why-a-few-words-do-most-of-the-work/#ch5` |
| 前沿：每秒多少比特，每字多少比特 / Frontier: bits per second, bits per character | `language/statistics/why-a-few-words-do-most-of-the-work/#ch7` |

### 盲文怎么读？盲文是全世界通用的吗？ / How Does Braille Work? Is It the Same in Every Language?

`language/writing/how-braille-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 一方盲文：六个点位，64 种图形 / The braille cell: six dots, 64 patterns | `language/writing/how-braille-works/#ch2` |
| 盲文字母表的规律：十个图形加点 / The pattern in the braille alphabet: ten shapes plus dots | `language/writing/how-braille-works/#ch3` |
| 盲文点的大小和间距 / Size and spacing of braille dots | `language/writing/how-braille-works/#ch5` |
| 缩写盲文（二级盲文） / Contracted braille (grade 2) | `language/writing/how-braille-works/#ch7` |
| 中文盲文：声母、韵母、声调 / Chinese braille: consonant, ending, tone | `language/writing/how-braille-works/#ch8` |
| 前沿：多行点显器和 eBraille（2026 年 12 月） / Frontier: multi-line displays and eBraille (December 2026) | `language/writing/how-braille-works/#ch10` |

### 汉字是怎么造出来、又怎么被认出来的 / How Chinese Characters Are Built and Read

`language/writing/how-chinese-characters-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 汉字是语素音节文字：不是图画，也不是“表意” / Chinese is a morphosyllabic script: neither pictures nor ideographs | `language/writing/how-chinese-characters-work/#ch1` |
| 六书与三书：汉字怎样分类 / The six categories and the three: how characters are classified | `language/writing/how-chinese-characters-work/#ch2` |
| 形声字：形旁给类别，声旁给一个被磨模糊的读音 / Phono-semantic compounds: a meaning class and a worn sound hint | `language/writing/how-chinese-characters-work/#ch3` |
| 字频与覆盖率：几千个字覆盖一本书 / Character frequency and coverage: a few thousand characters cover a book | `language/writing/how-chinese-characters-work/#ch7` |
| 拼音输入法与 Unicode：猜字和统一编号 / Pinyin input and Unicode: guessing characters, numbering them once | `language/writing/how-chinese-characters-work/#ch9` |
| 前沿：释读甲骨文、收齐罕用字、书写在变 / Frontier: deciphering oracle bones, encoding rare characters, the future of handwriting | `language/writing/how-chinese-characters-work/#ch10` |

### 古文字是怎么破译的：从罗塞塔石碑到还没读懂的文字 / How Were Hieroglyphs Deciphered? The Rosetta Stone, Linear B and Scripts We Still Can't Read

`language/writing/how-lost-scripts-are-read/` · essay

| 概念 | 深链 |
| --- | --- |
| 数符号：字母、音节还是一字一词 / Counting signs: letters, syllables or words | `language/writing/how-lost-scripts-are-read/#ch2` |
| 罗塞塔石碑：名字是第一把钥匙 / The Rosetta Stone: names as the first key | `language/writing/how-lost-scripts-are-read/#ch3` |
| 象形文字：记音、记词、提示类别 / Hieroglyphs: signs for sounds, words and kinds of word | `language/writing/how-lost-scripts-are-read/#ch4` |
| 格子法：线形文字 B 的破译 / The grid method: how Linear B was read | `language/writing/how-lost-scripts-are-read/#ch5` |
| 唯一解距离：要多少文字才够 / Unicity distance: how much text is enough | `language/writing/how-lost-scripts-are-read/#ch6` |
| 还没破译的文字：线形文字 A、印度河、朗格朗格 / Undeciphered scripts: Linear A, Indus, rongorongo | `language/writing/how-lost-scripts-are-read/#ch9` |
| 前沿：AI 与古文字破译（2026 年 12 月） / Frontier: AI and decipherment (December 2026) | `language/writing/how-lost-scripts-are-read/#ch10` |

### 英语单词为什么不按发音拼写 / Why Is English Spelling So Weird? Silent Letters and the Great Vowel Shift

`language/writing/why-english-spelling-is-strange/` · essay

| 概念 | 深链 |
| --- | --- |
| 不发音的字母 / Silent letters | `language/writing/why-english-spelling-is-strange/#ch2` |
| 元音大推移 / The Great Vowel Shift | `language/writing/why-english-spelling-is-strange/#ch3` |
| 词源改写 / Etymological respelling | `language/writing/why-english-spelling-is-strange/#ch5` |
| 拼写的深浅：读和写各能猜对多少 / Deep and shallow spelling systems | `language/writing/why-english-spelling-is-strange/#ch8` |
| 拼写改革的难处 / The trade-off in spelling reform | `language/writing/why-english-spelling-is-strange/#ch9` |
| 前沿：自动改错和语言模型（2026 年 12 月） / Frontier: autocorrect and language models (December 2026) | `language/writing/why-english-spelling-is-strange/#ch10` |

### 黄金分割和斐波那契数列：哪些是真的，哪些是传说 / Golden Ratio and Fibonacci Sequence in Nature: What Is True, What Is Myth

`math/arithmetic/is-the-golden-ratio-real/` · essay

| 概念 | 深链 |
| --- | --- |
| 黄金分割比：全长比长截等于长截比短截 / The golden ratio: whole to longer as longer to shorter | `math/arithmetic/is-the-golden-ratio-real/#ch1` |
| 斐波那契数列：相邻两项的比走向黄金分割 / Fibonacci sequence: ratios of neighbours approach the golden ratio | `math/arithmetic/is-the-golden-ratio-real/#ch3` |
| 叶序与黄金角：向日葵的螺旋为什么是 34 和 55 / Phyllotaxis and the golden angle: why sunflowers show 34 and 55 spirals | `math/arithmetic/is-the-golden-ratio-real/#ch5` |
| 对数螺旋与鹦鹉螺：不是黄金螺旋 / The logarithmic spiral and the nautilus: not a golden spiral | `math/arithmetic/is-the-golden-ratio-real/#ch7` |
| 黄金分割的传说：帕特农、金字塔、脸和审美 / Golden ratio myths: Parthenon, pyramids, faces and beauty | `math/arithmetic/is-the-golden-ratio-real/#ch8` |
| 前沿：花盘怎样长出斐波那契数，这种排列有多古老 / Frontier: how flower heads make Fibonacci numbers, and how old the pattern is | `math/arithmetic/is-the-golden-ratio-real/#ch10` |

### 0 为什么不能做除数，0.999… 等于 1 吗 / Why Can’t You Divide by Zero, and Does 0.999… Equal 1?

`math/arithmetic/why-you-cannot-divide-by-zero/` · essay

| 概念 | 深链 |
| --- | --- |
| 0 为什么不能做除数 / Why you can’t divide by zero | `math/arithmetic/why-you-cannot-divide-by-zero/#ch1` |
| 0 ÷ 0：每个数都是答案 / 0 ÷ 0: every number is an answer | `math/arithmetic/why-you-cannot-divide-by-zero/#ch2` |
| 电脑除以 0：Infinity、NaN 与报错 / Dividing by zero on a computer: Infinity, NaN and errors | `math/arithmetic/why-you-cannot-divide-by-zero/#ch7` |
| “约克敦”号与除以 0（1997） / USS Yorktown and the division by zero (1997) | `math/arithmetic/why-you-cannot-divide-by-zero/#ch8` |
| 0.999… 等于 1 / 0.999… equals 1 | `math/arithmetic/why-you-cannot-divide-by-zero/#ch9` |
| 负负为什么得正 / Why a negative times a negative is positive | `math/arithmetic/why-you-cannot-divide-by-zero/#ch10` |
| 0 的 0 次方 / 0 to the power of 0 | `math/arithmetic/why-you-cannot-divide-by-zero/#ch10` |
| 能除以 0 的数系：射影直线、黎曼球面和轮 / Systems where you can divide by zero: projective line, Riemann sphere, wheels | `math/arithmetic/why-you-cannot-divide-by-zero/#ch6` |

### 有限制的时候，怎么找到最好的 / The Best You Can Do Under Constraints

`math/calculus/the-best-under-constraints/` · essay

| 概念 | 深链 |
| --- | --- |
| 凸函数：局部最低就是全局最低 / Convex functions: a local minimum is the global one | `math/calculus/the-best-under-constraints/#ch1` |
| 拉格朗日乘数：约束值多少 / Lagrange multipliers: what a constraint is worth | `math/calculus/the-best-under-constraints/#ch2` |
| KKT 条件：哪条约束在起作用 / KKT conditions: which constraints bind | `math/calculus/the-best-under-constraints/#ch3` |
| 线性规划与单纯形法：答案在角上 / Linear programming and the simplex method: the answer is at a corner | `math/calculus/the-best-under-constraints/#ch4` |
| 对偶：每个问题都有一个影子问题 / Duality: every problem has a shadow problem | `math/calculus/the-best-under-constraints/#ch5` |
| 随机梯度的噪声与临界批量 / Stochastic gradient noise and the critical batch size | `math/calculus/the-best-under-constraints/#ch6` |
| 整数规划与分支定界：为什么整数难 / Integer programming and branch and bound: why whole numbers are hard | `math/calculus/the-best-under-constraints/#ch7` |
| 最优化的前沿：内点法、一阶求解器、学出来的启发式（2026） / The optimisation frontier: interior points, first-order solvers, learned heuristics (2026) | `math/calculus/the-best-under-constraints/#ch8` |

### 自然常数 e 是怎么来的：从复利到欧拉公式 / What Is Euler's Number (e)? From Compound Interest to Euler's Identity

`math/calculus/what-is-eulers-number/` · essay

| 概念 | 深链 |
| --- | --- |
| 付息越来越勤，逼近自然常数 e / Euler's number e: the limit of ever more frequent interest | `math/calculus/what-is-eulers-number/#ch2` |
| eˣ 的陡度等于高度 / eˣ is its own slope | `math/calculus/what-is-eulers-number/#ch3` |
| 自然对数 ln：长到 b 要多久 / The natural logarithm ln: the time to grow to b | `math/calculus/what-is-eulers-number/#ch4` |
| 1/e 与 37%：全部落空、错排和最佳选择 / 1/e and 37%: all misses, derangements and the best choice | `math/calculus/what-is-eulers-number/#ch6` |
| 指数衰减：冷却、药物、放射性是一个方程 / Exponential decay: cooling, medicine and radioactivity in one equation | `math/calculus/what-is-eulers-number/#ch7` |
| 欧拉恒等式：转半圈到 −1 / Euler's identity: half a turn to −1 | `math/calculus/what-is-eulers-number/#ch8` |
| 前沿：e、π 与沙努埃尔猜想（2026 年 12 月） / Frontier: e, π and Schanuel's conjecture (December 2026) | `math/calculus/what-is-eulers-number/#ch10` |

### 一张大表里到底有多少信息 / How Much Is Really in a Big Table?

`math/linear-algebra/how-much-is-in-a-table/` · essay

| 概念 | 深链 |
| --- | --- |
| 奇异值分解：旋转、拉伸、再旋转 / The SVD: rotate, stretch, rotate | `math/linear-algebra/how-much-is-in-a-table/#ch1` |
| 低秩近似与埃卡特–杨定理 / Low-rank approximation and Eckart–Young | `math/linear-algebra/how-much-is-in-a-table/#ch2` |
| 主成分分析：数据的主方向 / PCA: the main directions of data | `math/linear-algebra/how-much-is-in-a-table/#ch3` |
| 最小二乘的几何与伪逆 / The geometry of least squares and the pseudoinverse | `math/linear-algebra/how-much-is-in-a-table/#ch4` |
| 矩阵分解与补全：推荐系统怎么猜分 / Matrix factorisation and completion: how recommenders guess | `math/linear-algebra/how-much-is-in-a-table/#ch5` |
| 噪声的奇异值：马尔琴科–帕斯图尔带 / The singular values of noise: the Marchenko–Pastur band | `math/linear-algebra/how-much-is-in-a-table/#ch6` |
| 低秩的前沿：随机化 SVD、LoRA 的秩、嵌入的维数（2026） / The low-rank frontier: randomised SVD, LoRA rank, embedding dimension (2026) | `math/linear-algebra/how-much-is-in-a-table/#ch7` |

### 怎样分才公平？分蛋糕、分房租和夏普利值 / How to Split Things Fairly: Cake, Rent and Shapley Values Explained

`philosophy/ethics/how-to-split-things-fairly/` · essay

| 概念 | 深链 |
| --- | --- |
| 你切我选 / Cut and choose | `philosophy/ethics/how-to-split-things-fairly/#ch1` |
| 最后削减者：任意人数都够分 / Last diminisher: enough for any number of people | `philosophy/ethics/how-to-split-things-fairly/#ch2` |
| 够分和不眼红：成比例与无嫉妒 / Proportional vs envy-free | `philosophy/ethics/how-to-split-things-fairly/#ch3` |
| 不眼红的房租 / Envy-free rent | `philosophy/ethics/how-to-split-things-fairly/#ch5` |
| 夏普利值 / Shapley value | `philosophy/ethics/how-to-split-things-fairly/#ch7` |
| 争衣服的规则：塔木德的破产分法 / The contested garment rule: the Talmud on a shortfall | `philosophy/ethics/how-to-split-things-fairly/#ch8` |
| 前沿：公平分配还没解决的（2026 年 12 月） / Frontier: open questions in fair division (December 2026) | `philosophy/ethics/how-to-split-things-fairly/#ch10` |

### 帕斯卡的赌注：赌上帝存在，划算吗？ / Pascal’s Wager Explained: Is It a Good Bet?

`philosophy/ethics/is-pascals-wager-a-good-bet/` · essay

| 概念 | 深链 |
| --- | --- |
| 赌注的收益表和占优 / The wager as a decision table, and dominance | `philosophy/ethics/is-pascals-wager-a-good-bet/#ch2` |
| 期望值无穷大：抛硬币也得满分 / Infinite expected value: the coin toss ties | `philosophy/ethics/is-pascals-wager-a-good-bet/#ch5` |
| 多神反驳：同样的推理也支持别的宗教 / The many-gods objection | `philosophy/ethics/is-pascals-wager-a-good-bet/#ch6` |
| 人能不能决定自己信什么 / Can you choose what to believe? | `philosophy/ethics/is-pascals-wager-a-good-bet/#ch7` |
| 帕斯卡的打劫：许诺大到离谱时概率该给多少 / Pascal’s mugging: how far to trust a huge promise | `philosophy/ethics/is-pascals-wager-a-good-bet/#ch8` |
| 前沿：无穷大和极小的机会该怎么算（2026 年 12 月） / Frontier: infinite values and tiny chances (December 2026) | `philosophy/ethics/is-pascals-wager-a-good-bet/#ch10` |

### 电车难题：为什么五比一还不够 / The Trolley Problem Explained: Utilitarianism, Rules and What People Choose

`philosophy/ethics/what-is-the-trolley-problem/` · essay

| 概念 | 深链 |
| --- | --- |
| 电车难题的几个版本：岔道、环形轨道、活板门、推人 / Trolley problem variations: switch, loop, trapdoor, push | `philosophy/ethics/what-is-the-trolley-problem/#ch4` |
| 行为结果主义和规则结果主义 / Act and rule consequentialism | `philosophy/ethics/what-is-the-trolley-problem/#ch2` |
| 手段还是附带结果：双重效应和“不把人当工具” / Means or side effect: double effect and never merely using people | `philosophy/ethics/what-is-the-trolley-problem/#ch3` |
| 人们实际上怎么选：道德直觉的调查和实验 / What people choose: surveys of moral intuitions | `philosophy/ethics/what-is-the-trolley-problem/#ch5` |
| 思想实验有没有用 / Are thought experiments any use? | `philosophy/ethics/what-is-the-trolley-problem/#ch9` |
| 前沿：谁来给机器定规则（2026 年 12 月） / Frontier: who writes the rules for machines (December 2026) | `philosophy/ethics/what-is-the-trolley-problem/#ch10` |

### 意识是什么：几种理论，以及人工智能会不会有意识 / What Is Consciousness? The Hard Problem, the Main Theories, and AI

`philosophy/mind/what-consciousness-is/` · essay

| 概念 | 深链 |
| --- | --- |
| 意识的难问题：为什么会有感受 / The hard problem of consciousness: why is anything felt? | `philosophy/mind/what-consciousness-is/#ch2` |
| 意识的神经相关物：双眼竞争、掩蔽和盲视 / Neural correlates of consciousness: rivalry, masking and blindsight | `philosophy/mind/what-consciousness-is/#ch3` |
| 全局工作空间与点燃，以及和它竞争的理论 / Global workspace, ignition and its rivals | `philosophy/mind/what-consciousness-is/#ch6` |
| 整合信息理论与 Φ / Integrated information theory and Φ | `philosophy/mind/what-consciousness-is/#ch7` |
| 身心问题：物理主义、二元论、泛心论和错觉论 / The mind–body problem: physicalism, dualism, panpsychism, illusionism | `philosophy/mind/what-consciousness-is/#ch9` |
| 动物和人工智能有没有意识：用什么标准判断 / Are animals or AI conscious? The criteria and why they disagree | `philosophy/mind/what-consciousness-is/#ch11` |
| 意识研究的前沿：对手一起设计的实验（2026 年 12 月） / The frontier: rival theories tested together (December 2026) | `philosophy/mind/what-consciousness-is/#ch8` |

### 图灵测试是什么？AI 通过了吗？ / Has Any AI Passed the Turing Test, and What Would That Show?

`philosophy/mind/what-the-turing-test-shows/` · essay

| 概念 | 深链 |
| --- | --- |
| 模仿游戏：图灵 1950 年的提问方式 / The imitation game: Turing's question of 1950 | `philosophy/mind/what-the-turing-test-shows/#ch1` |
| 通过率要和什么比 / What a pass rate is compared with | `philosophy/mind/what-the-turing-test-shows/#ch4` |
| ELIZA 效应：意思是听的人补上的 / The ELIZA effect: the listener supplies the meaning | `philosophy/mind/what-the-turing-test-shows/#ch6` |
| 答案书：只查表能不能算聪明 / The answer book: is looking things up intelligence? | `philosophy/mind/what-the-turing-test-shows/#ch7` |
| 中文房间：照规则答对，算不算懂 / The Chinese room: right answers without understanding | `philosophy/mind/what-the-turing-test-shows/#ch8` |
| 对中文房间的反驳 / Replies to the Chinese room | `philosophy/mind/what-the-turing-test-shows/#ch9` |
| 图灵测试里没定论的事 / Open Questions About the Turing Test | `philosophy/mind/what-the-turing-test-shows/#ch10` |

### 无穷大有大小吗？希尔伯特旅馆讲清楚 / Are Some Infinities Bigger Than Others? Hilbert’s Hotel Explained

`philosophy/reasoning/are-some-infinities-bigger/` · essay

| 概念 | 深链 |
| --- | --- |
| 一一对应：偶数和自然数一样多吗 / One-to-one pairing: are there as many evens as whole numbers? | `philosophy/reasoning/are-some-infinities-bigger/#ch3` |
| 希尔伯特旅馆：客满了还能再住人 / Hilbert’s hotel: a full hotel that takes more guests | `philosophy/reasoning/are-some-infinities-bigger/#ch2` |
| 可数：分数也能一个不漏地编号 / Countable: every fraction gets a number | `philosophy/reasoning/are-some-infinities-bigger/#ch4` |
| 小数数不过来：每份清单都漏 / The decimals are uncountable: every list misses one | `philosophy/reasoning/are-some-infinities-bigger/#ch5` |
| 无穷大的大小，和别的几种“无穷” / Sizes of infinity, and other things called infinity | `philosophy/reasoning/are-some-infinities-bigger/#ch7` |
| 连续统假设：规则里没有答案 / The continuum hypothesis: the rules don’t say | `philosophy/reasoning/are-some-infinities-bigger/#ch9` |
| 无穷还没有定论的事（2026 年 12 月） / What is unsettled about infinity (December 2026) | `philosophy/reasoning/are-some-infinities-bigger/#ch10` |

### 我们是不是活在模拟世界里：缸中之脑和睡美人 / Are We Living in a Simulation? What the Argument Really Says

`philosophy/reasoning/are-we-living-in-a-simulation/` · essay

| 概念 | 深链 |
| --- | --- |
| 模拟论证：三句话里至少一句为真 / The simulation argument: at least one of three | `philosophy/reasoning/are-we-living-in-a-simulation/#ch1` |
| 平淡的无差别原则：从“大多数”到“我” / The bland principle of indifference: from “most” to “me” | `philosophy/reasoning/are-we-living-in-a-simulation/#ch3` |
| 睡美人问题 / The Sleeping Beauty problem | `philosophy/reasoning/are-we-living-in-a-simulation/#ch4` |
| 缸中之脑 / The brain in a vat | `philosophy/reasoning/are-we-living-in-a-simulation/#ch7` |
| 普特南的回答：这句话驳倒了自己 / Putnam’s reply: a sentence that refutes itself | `philosophy/reasoning/are-we-living-in-a-simulation/#ch8` |
| 模拟论证的争论现状（2026） / The simulation debate (2026) | `philosophy/reasoning/are-we-living-in-a-simulation/#ch10` |

### 逻辑谬误有哪些：一个论证怎样才算成立 / Logical Fallacies and Valid vs Sound Arguments: Test an Argument Yourself

`philosophy/reasoning/how-arguments-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 有效与可靠：真的是句子，有效的是关系 / Valid vs sound arguments: truth is about statements, validity about the link | `philosophy/reasoning/how-arguments-work/#ch2` |
| “如果……那么”的四种推理：两种有效，两种无效 / Four conditional inferences: two valid, two invalid | `philosophy/reasoning/how-arguments-work/#ch3` |
| 用三个圆圈检查三段论 / Testing a syllogism with a Venn diagram | `philosophy/reasoning/how-arguments-work/#ch4` |
| 常见逻辑谬误，以及什么时候不算错 / Common logical fallacies, and when they are not mistakes | `philosophy/reasoning/how-arguments-work/#ch6` |
| 稻草人与把对方说强 / Straw man and steelman | `philosophy/reasoning/how-arguments-work/#ch7` |
| 滑坡：一条链的可能性 / Slippery slope: the probability of a chain | `philosophy/reasoning/how-arguments-work/#ch8` |
| 机器与论证的前沿（2026 年 12 月） / Machines and arguments: the frontier (December 2026) | `philosophy/reasoning/how-arguments-work/#ch10` |

### 可证伪性是什么意思：科学和伪科学怎么区分 / What Is Falsifiability? Science vs Pseudoscience

`philosophy/reasoning/how-science-decides/` · essay

| 概念 | 深链 |
| --- | --- |
| 可证伪性：说清什么会证明它错 / Falsifiability: say what would prove it wrong | `philosophy/reasoning/how-science-decides/#ch1` |
| 归纳问题：理论为什么不能被证明 / The problem of induction: why theories cannot be proved | `philosophy/reasoning/how-science-decides/#ch2` |
| 辅助假设：预测错了，错在哪一环 / Auxiliary hypotheses: when a prediction fails, what is wrong? | `philosophy/reasoning/how-science-decides/#ch3` |
| 简单性：贴合过去不等于猜中将来 / Simplicity: fitting the past is not predicting the future | `philosophy/reasoning/how-science-decides/#ch5` |
| 范式转移：库恩和拉卡托斯 / Paradigm shift: Kuhn and Lakatos | `philosophy/reasoning/how-science-decides/#ch6` |
| 划界问题：科学和伪科学怎么区分 / The demarcation problem: science vs pseudoscience | `philosophy/reasoning/how-science-decides/#ch7` |
| 科学方法的前沿（2026 年 12 月） / How science works: the frontier (December 2026) | `philosophy/reasoning/how-science-decides/#ch10` |

### 数学是发明的还是发现的？ / Is Math Invented or Discovered?

`philosophy/reasoning/is-math-invented-or-discovered/` · essay

| 概念 | 深链 |
| --- | --- |
| 公理可以选，后果不能选 / Axioms are chosen, consequences are not | `philosophy/reasoning/is-math-invented-or-discovered/#ch3` |
| 三种几何里的三角形内角和 / Triangle angles in three geometries | `philosophy/reasoning/is-math-invented-or-discovered/#ch4` |
| 独立命题：证不出也推翻不了 / Independent statements: neither provable nor refutable | `philosophy/reasoning/is-math-invented-or-discovered/#ch5` |
| 数存在吗：柏拉图主义和另外四种立场 / Do numbers exist? Platonism and four rivals | `philosophy/reasoning/is-math-invented-or-discovered/#ch7` |
| 我们怎么会知道数：贝纳塞拉夫难题 / How can we know about numbers? Benacerraf’s problem | `philosophy/reasoning/is-math-invented-or-discovered/#ch8` |
| 数学为什么管用，又何时不管用 / Why math works, and when it doesn’t | `philosophy/reasoning/is-math-invented-or-discovered/#ch9` |
| 机器的证明，和数学哲学里没有定论的事 / Computer proofs and the open questions about math | `philosophy/reasoning/is-math-invented-or-discovered/#ch11` |

### 公共知识是什么？从蓝眼睛谜题说起 / What Is Common Knowledge? The Blue Eyes Puzzle Explained

`philosophy/reasoning/what-is-common-knowledge/` · essay

| 概念 | 深链 |
| --- | --- |
| 蓝眼睛谜题的解法 / Solving the blue eyes puzzle | `philosophy/reasoning/what-is-common-knowledge/#ch2` |
| 当众的一句话多说了什么 / What a public announcement adds | `philosophy/reasoning/what-is-common-knowledge/#ch3` |
| 公共知识和共有知识 / Common knowledge vs mutual knowledge | `philosophy/reasoning/what-is-common-knowledge/#ch4` |
| 奥曼的一致定理：不能各持己见 / Aumann’s agreement theorem | `philosophy/reasoning/what-is-common-knowledge/#ch7` |
| 真人能推几层 / How many layers people reason | `philosophy/reasoning/what-is-common-knowledge/#ch8` |
| 公共知识还没有定论的问题 / Open questions about common knowledge | `philosophy/reasoning/what-is-common-knowledge/#ch10` |

### 纽科姆悖论：拿一个盒子，还是两个都拿？ / Newcomb’s Paradox Explained: One Box or Two?

`philosophy/reasoning/what-is-newcombs-paradox/` · essay

| 概念 | 深链 |
| --- | --- |
| 纽科姆问题的设定：先预测，后选择 / The set-up of Newcomb’s problem: guess first, choice later | `philosophy/reasoning/what-is-newcombs-paradox/#ch1` |
| 占优推理和怎样划分各种可能 / Dominance reasoning, and how you divide up the possibilities | `philosophy/reasoning/what-is-newcombs-paradox/#ch3` |
| 证据决策论和因果决策论 / Evidential and causal decision theory | `philosophy/reasoning/what-is-newcombs-paradox/#ch5` |
| 共同原因下的选择和“痒感辩护” / Choosing when a hidden cause is at work: the tickle defence | `philosophy/reasoning/what-is-newcombs-paradox/#ch6` |
| 死神在大马士革：越倾向越不该选 / Death in Damascus: choices that undermine themselves | `philosophy/reasoning/what-is-newcombs-paradox/#ch9` |
| 前沿：纽科姆问题谁选哪个，还在争什么（2026 年 12 月） / Frontier: who takes which box, and what is still disputed (December 2026) | `philosophy/reasoning/what-is-newcombs-paradox/#ch10` |

### 乌鸦悖论：看见一个绿苹果，能证明乌鸦是黑的吗？ / What Is the Raven Paradox? Meaning, Example and Solutions

`philosophy/reasoning/what-is-the-raven-paradox/` · essay

| 概念 | 深链 |
| --- | --- |
| 等价的说法：“不黑的都不是乌鸦” / Equivalent statements: “nothing that isn’t black is a raven” | `philosophy/reasoning/what-is-the-raven-paradox/#ch1` |
| 正例算不算支持：尼科德条件 / Do instances support a rule? Nicod’s condition | `philosophy/reasoning/what-is-the-raven-paradox/#ch2` |
| 一个发现值多少：支持的分量 / How much a find is worth: degrees of confirmation | `philosophy/reasoning/what-is-the-raven-paradox/#ch4` |
| 怎么找来的，决定它算不算证据 / How a thing was found decides whether it is evidence | `philosophy/reasoning/what-is-the-raven-paradox/#ch5` |
| 一只白乌鸦：反例和看错的机会 / One white raven: counterexamples and the chance of error | `philosophy/reasoning/what-is-the-raven-paradox/#ch8` |
| 绿蓝悖论：归纳的新谜题 / The grue paradox: Goodman’s new riddle of induction | `philosophy/reasoning/what-is-the-raven-paradox/#ch9` |
| 前沿：乌鸦悖论解决了吗（2026 年 12 月） / Frontier: has the raven paradox been solved? (December 2026) | `philosophy/reasoning/what-is-the-raven-paradox/#ch10` |

### 停了的钟也有对的时候：什么才算“知道” / When Is a True Belief Knowledge? The Gettier Problem Explained

`philosophy/reasoning/when-is-a-true-belief-knowledge/` · essay

| 概念 | 深链 |
| --- | --- |
| 得到辩护的真信念：“知道”的三个条件 / Justified true belief: three conditions for knowing | `philosophy/reasoning/when-is-a-true-belief-knowledge/#ch1` |
| 葛梯尔的例子：十枚硬币和巴塞罗那 / Gettier cases: ten coins and Barcelona | `philosophy/reasoning/when-is-a-true-belief-knowledge/#ch3` |
| 不许用假前提 / No false lemmas | `philosophy/reasoning/when-is-a-true-belief-knowledge/#ch4` |
| 假谷仓：周围的运气 / Fake barns: luck in the surroundings | `philosophy/reasoning/when-is-a-true-belief-knowledge/#ch5` |
| 敏感性和安全性 / Sensitivity and safety | `philosophy/reasoning/when-is-a-true-belief-knowledge/#ch6` |
| 前沿：“知道”能不能定义，还在争什么（2026 年 12 月） / Frontier: can knowing be defined, and what is still disputed (December 2026) | `philosophy/reasoning/when-is-a-true-belief-knowledge/#ch10` |

### 先有鸡还是先有蛋？科学怎么回答 / Which Came First, the Chicken or the Egg? The Scientific Answer

`philosophy/reasoning/which-came-first-chicken-or-egg/` · essay

| 概念 | 深链 |
| --- | --- |
| 蛋比鸡早几亿年 / Eggs are far older than chickens | `philosophy/reasoning/which-came-first-chicken-or-egg/#ch2` |
| “鸡蛋”的两个意思：答案跟着定义走 / Two meanings of “chicken egg” | `philosophy/reasoning/which-came-first-chicken-or-egg/#ch3` |
| 没有“第一只鸡”：一群鸟慢慢变 / No first chicken: a population shifts | `philosophy/reasoning/which-came-first-chicken-or-egg/#ch4` |
| 家鸡的来历：红原鸡、稻谷和有争议的年代 / Where chickens came from: red junglefowl and disputed dates | `philosophy/reasoning/which-came-first-chicken-or-egg/#ch6` |
| 互相依赖怎样开始 / How circular dependence gets started | `philosophy/reasoning/which-came-first-chicken-or-egg/#ch8` |
| 鸡与蛋：2026 年 12 月还不清楚的 / Chicken and egg: what is still open (December 2026) | `philosophy/reasoning/which-came-first-chicken-or-egg/#ch10` |

### 芝诺悖论错在哪里，忒修斯之船还是原来那艘吗 / Zeno’s Paradox, the Ship of Theseus and the Heap: Famous Paradoxes Explained

`philosophy/reasoning/why-achilles-catches-the-tortoise/` · essay

| 概念 | 深链 |
| --- | --- |
| 阿喀琉斯与乌龟：无穷多步，有限的时间 / Achilles and the tortoise: infinitely many steps, finite time | `philosophy/reasoning/why-achilles-catches-the-tortoise/#ch2` |
| 超任务：无穷多件事能做完吗 / Supertasks: can infinitely many things be finished? | `philosophy/reasoning/why-achilles-catches-the-tortoise/#ch4` |
| 沙堆悖论与模糊：三种理论 / The sorites paradox and vagueness: three theories | `philosophy/reasoning/why-achilles-catches-the-tortoise/#ch6` |
| 忒修斯之船：变了以后还是同一个吗 / The Ship of Theseus: the same thing after change? | `philosophy/reasoning/why-achilles-catches-the-tortoise/#ch7` |
| 说谎者悖论与互相指着的句子 / The liar paradox and sentences that point at each other | `philosophy/reasoning/why-achilles-catches-the-tortoise/#ch8` |
| 解决一个悖论的代价 / What solving a paradox costs | `philosophy/reasoning/why-achilles-catches-the-tortoise/#ch9` |
| 悖论的前沿（2026 年 12 月） / Paradoxes: what is still open (December 2026) | `philosophy/reasoning/why-achilles-catches-the-tortoise/#ch10` |

### 信号穿过真空的时候，到底是什么在传 / What Is Actually Travelling When a Signal Crosses Empty Space

`physics/electromagnetism/what-travels-through-empty-space/` · essay

| 概念 | 深链 |
| --- | --- |
| 场是真实的东西：ε₀ 与 μ₀ / Fields are real: ε₀ and μ₀ | `physics/electromagnetism/what-travels-through-empty-space/#ch1` |
| 麦克斯韦方程组（积分形式）与位移电流 / Maxwell's equations in integral form, and the displacement current | `physics/electromagnetism/what-travels-through-empty-space/#ch2` |
| 电磁波的波动方程与光速 / The electromagnetic wave equation and the speed of light | `physics/electromagnetism/what-travels-through-empty-space/#ch3` |
| 折射率与菲涅耳反射 / Refractive index and Fresnel reflection | `physics/electromagnetism/what-travels-through-empty-space/#ch4` |
| 加速电荷的辐射与天线：拉莫尔公式、sin²θ、半波偶极子 / Radiation from accelerating charges and antennas: Larmor, sin²θ, the half-wave dipole | `physics/electromagnetism/what-travels-through-empty-space/#ch5` |
| 坡印廷矢量、平方反比律、辐射压与偏振 / Poynting vector, inverse-square law, radiation pressure and polarisation | `physics/electromagnetism/what-travels-through-empty-space/#ch6` |
| 电磁波谱与光子能量 / The electromagnetic spectrum and photon energy | `physics/electromagnetism/what-travels-through-empty-space/#ch7` |
| 大气窗口与毫米波吸收 / Atmospheric windows and millimetre-wave absorption | `physics/electromagnetism/what-travels-through-empty-space/#ch8` |
| 弗里斯公式与链路预算 / The Friis equation and link budgets | `physics/electromagnetism/what-travels-through-empty-space/#ch9` |
| 光纤：全反射、损耗与 1550 纳米 / Optical fibre: total internal reflection, loss and 1550 nm | `physics/electromagnetism/what-travels-through-empty-space/#ch10` |
| 衍射极限、瑞利判据与相控阵 / The diffraction limit, the Rayleigh criterion and phased arrays | `physics/electromagnetism/what-travels-through-empty-space/#ch11` |
| 电磁波技术的前沿（2026 年 11 月） / The frontier of electromagnetic-wave technology (November 2026) | `physics/electromagnetism/what-travels-through-empty-space/#ch12` |

### 伯努利原理、层流和湍流：水和空气是怎么流的 / Bernoulli's Principle, and Laminar vs Turbulent Flow

`physics/mechanics/how-fluids-flow/` · essay

| 概念 | 深链 |
| --- | --- |
| 黏度与切应力 / Viscosity and shear stress | `physics/mechanics/how-fluids-flow/#ch1` |
| 伯努利原理及其适用条件 / Bernoulli's principle and its conditions | `physics/mechanics/how-fluids-flow/#ch3` |
| 泊肃叶定律：流量与半径的四次方 / Poiseuille's law: flow and the fourth power of radius | `physics/mechanics/how-fluids-flow/#ch5` |
| 雷诺数：层流还是湍流 / Reynolds number: laminar or turbulent | `physics/mechanics/how-fluids-flow/#ch6` |
| 卡门涡街与斯特劳哈尔数 / Kármán vortex street and Strouhal number | `physics/mechanics/how-fluids-flow/#ch7` |
| 边界层与阻力 / Boundary layer and drag | `physics/mechanics/how-fluids-flow/#ch9` |
| 前沿：湍流与纳维–斯托克斯问题 / Frontier: turbulence and the Navier–Stokes problem | `physics/mechanics/how-fluids-flow/#ch10` |

### 转动惯量、力矩和角动量：转起来的东西为什么停不下来 / Torque, Moment of Inertia and Angular Momentum Explained

`physics/mechanics/why-things-keep-spinning/` · essay

| 概念 | 深链 |
| --- | --- |
| 转动惯量的物理意义 / Moment of inertia | `physics/mechanics/why-things-keep-spinning/#ch2` |
| 角动量守恒 / Conservation of angular momentum | `physics/mechanics/why-things-keep-spinning/#ch3` |
| 力矩改变转动：力矩 = 转动惯量 × 角加速度 / Torque = moment of inertia × angular acceleration | `physics/mechanics/why-things-keep-spinning/#ch4` |
| 滚动：圈和盘谁先到底 / Rolling without slipping: ring against disc | `physics/mechanics/why-things-keep-spinning/#ch5` |
| 陀螺为什么不倒：进动 / Why a spinning top does not fall: precession | `physics/mechanics/why-things-keep-spinning/#ch6` |
| 没有力矩也能转身：猫和反作用轮 / Turning with zero angular momentum: cats and reaction wheels | `physics/mechanics/why-things-keep-spinning/#ch8` |
| 转动的前沿：脉冲星为什么突然加速 / The frontier of rotation: why pulsars glitch | `physics/mechanics/why-things-keep-spinning/#ch11` |

### 核反应堆怎么做到既不灭也不炸 / How a Reactor Stays Critical

`physics/modern/how-a-reactor-stays-critical/` · essay

| 概念 | 深链 |
| --- | --- |
| 放射性衰变与半衰期 / Radioactive decay and half-life | `physics/modern/how-a-reactor-stays-critical/#ch1` |
| 核裂变与链式反应：增殖系数 k / Fission and the chain reaction: the multiplication factor k | `physics/modern/how-a-reactor-stays-critical/#ch2` |
| 中子慢化与截面 / Neutron moderation and cross sections | `physics/modern/how-a-reactor-stays-critical/#ch3` |
| 缓发中子与反应堆控制 / Delayed neutrons and reactor control | `physics/modern/how-a-reactor-stays-critical/#ch4` |
| 温度系数与反应堆的自稳 / Temperature coefficient and self-stabilising reactors | `physics/modern/how-a-reactor-stays-critical/#ch5` |
| 衰变热：停堆之后还在发热 / Decay heat: still hot after shutdown | `physics/modern/how-a-reactor-stays-critical/#ch6` |
| 乏燃料与核废料的时间尺度 / Spent fuel and the time scales of nuclear waste | `physics/modern/how-a-reactor-stays-critical/#ch7` |
| 裂变前沿：小型堆、第四代堆与建设成本（2026） / The fission frontier: small modular reactors, Generation IV and construction cost (2026) | `physics/modern/how-a-reactor-stays-critical/#ch8` |

### 广义相对论：质量怎么让时间变慢、让空间弯曲 / General Relativity Explained: How Mass Bends Space and Time

`physics/modern/how-gravity-bends-time/` · essay

| 概念 | 深链 |
| --- | --- |
| 等效原理 / The equivalence principle | `physics/modern/how-gravity-bends-time/#ch2` |
| 下落是自己的钟走得最多的路 / Free fall as the path of most own time | `physics/modern/how-gravity-bends-time/#ch5` |
| 时空弯曲 / Curved spacetime | `physics/modern/how-gravity-bends-time/#ch6` |
| 爱因斯坦场方程 / Einstein’s field equation | `physics/modern/how-gravity-bends-time/#ch7` |
| 光线偏折的两半 / The two halves of light bending | `physics/modern/how-gravity-bends-time/#ch8` |
| 水星多转的 43 角秒 / Mercury’s extra 43 arcseconds | `physics/modern/how-gravity-bends-time/#ch9` |
| 广义相对论的边界（2026） / The limits of general relativity (2026) | `physics/modern/how-gravity-bends-time/#ch11` |

### 时间旅行可能吗：祖父悖论怎么破解 / Is Time Travel Possible? The Grandfather Paradox Explained

`physics/modern/is-time-travel-possible/` · essay

| 概念 | 深链 |
| --- | --- |
| 闭合类时曲线：绕回自己过去的路 / Closed timelike curves: paths into your own past | `physics/modern/is-time-travel-possible/#ch3` |
| 时序保护猜想 / The chronology protection conjecture | `physics/modern/is-time-travel-possible/#ch5` |
| 祖父悖论 / The grandfather paradox | `physics/modern/is-time-travel-possible/#ch6` |
| 自洽的历史与不动点 / Self-consistent histories and fixed points | `physics/modern/is-time-travel-possible/#ch7` |
| 多伊奇的规则：平行世界里的时间回路 / Deutsch’s rule: time loops with parallel worlds | `physics/modern/is-time-travel-possible/#ch8` |
| 没有作者的书：信息悖论 / The bootstrap paradox | `physics/modern/is-time-travel-possible/#ch10` |
| 时间旅行的前沿（2026） / The time travel frontier (2026) | `physics/modern/is-time-travel-possible/#ch11` |

### 量子纠缠是什么意思：两个粒子是不是事先商量好的 / Quantum Entanglement Explained: Did the Two Particles Agree in Advance?

`physics/modern/what-entanglement-is/` · essay

| 概念 | 深链 |
| --- | --- |
| 纠缠态 / The entangled state | `physics/modern/what-entanglement-is/#ch3` |
| 隐变量：每个粒子自带的纸条 / Hidden variables: the note each particle might carry | `physics/modern/what-entanglement-is/#ch4` |
| 贝尔定理 / Bell’s theorem | `physics/modern/what-entanglement-is/#ch5` |
| 贝尔实验的漏洞 / Bell tests and their loopholes | `physics/modern/what-entanglement-is/#ch7` |
| 贝尔定理之后还剩哪些解释 / What Bell’s theorem leaves open | `physics/modern/what-entanglement-is/#ch9` |
| 纠缠的用处：密钥与隐形传态 / Using entanglement: keys and teleportation | `physics/modern/what-entanglement-is/#ch10` |
| 纠缠的前沿（2026） / The entanglement frontier (2026) | `physics/modern/what-entanglement-is/#ch11` |

### 核聚变为什么总是“还要三十年” / Why Fusion Is Always “Thirty Years Away”

`physics/modern/why-fusion-is-hard/` · essay

| 概念 | 深链 |
| --- | --- |
| 结合能与聚变放能 / Binding energy and fusion yield | `physics/modern/why-fusion-is-hard/#ch1` |
| 库仑势垒与热运动 / The Coulomb barrier and thermal motion | `physics/modern/why-fusion-is-hard/#ch2` |
| 隧穿、伽莫夫峰与反应率 / Tunnelling, the Gamow peak and reactivity | `physics/modern/why-fusion-is-hard/#ch3` |
| 劳森判据与三重积 / Lawson criterion and the triple product | `physics/modern/why-fusion-is-hard/#ch4` |
| 磁约束：漂移与扭转磁场 / Magnetic confinement: drifts and twisted fields | `physics/modern/why-fusion-is-hard/#ch5` |
| 约束定标律与高温超导 / Confinement scaling and high-temperature superconductors | `physics/modern/why-fusion-is-hard/#ch6` |
| 惯性约束与靶增益 / Inertial confinement and target gain | `physics/modern/why-fusion-is-hard/#ch7` |
| Q_sci、靶增益与 Q_eng / Q_sci, target gain and Q_eng | `physics/modern/why-fusion-is-hard/#ch8` |
| 氚增殖、中子损伤与偏滤器 / Tritium breeding, neutron damage and the divertor | `physics/modern/why-fusion-is-hard/#ch9` |
| 聚变前沿：纪录与开放问题 / The fusion frontier: records and open problems | `physics/modern/why-fusion-is-hard/#ch10` |
| “还要三十年”从哪来 / Where “thirty years away” comes from | `physics/modern/why-fusion-is-hard/#ch11` |

### 三门问题和生日悖论：概率为什么总骗人 / Monty Hall Problem and Birthday Paradox: Why Probability Fools Us

`probability/basics/why-probability-fools-us/` · essay

| 概念 | 深链 |
| --- | --- |
| 三门问题：换门赢 2/3 / The Monty Hall problem: switching wins 2/3 | `probability/basics/why-probability-fools-us/#ch1` |
| 消息是怎么来的：主持人知不知道 / How the news reached you: does the host know? | `probability/basics/why-probability-fools-us/#ch2` |
| 伯特兰箱子悖论 / Bertrand’s box paradox | `probability/basics/why-probability-fools-us/#ch4` |
| 男孩女孩悖论 / The boy or girl paradox | `probability/basics/why-probability-fools-us/#ch5` |
| 生日悖论：23 个人就过半 / The birthday paradox: 23 people are enough | `probability/basics/why-probability-fools-us/#ch6` |
| 极大数定律：巧合为什么常见 / The law of truly large numbers: why coincidences are common | `probability/basics/why-probability-fools-us/#ch8` |
| 人真的不擅长概率吗（2026） / Are people bad at probability? (2026) | `probability/basics/why-probability-fools-us/#ch10` |

### 怎么知道是 A 导致了 B / How Do We Know What Causes What?

`probability/inference/how-we-know-what-causes-what/` · essay

| 概念 | 深链 |
| --- | --- |
| 混杂与因果图：相关从哪里来 / Confounding and causal diagrams: where correlation comes from | `probability/inference/how-we-know-what-causes-what/#ch1` |
| 随机对照试验：为什么抛硬币分组管用 / Randomised controlled trials: why a coin toss works | `probability/inference/how-we-know-what-causes-what/#ch2` |
| 双重差分：前后对比加对照组 / Difference in differences: before and after, against a control group | `probability/inference/how-we-know-what-causes-what/#ch3` |
| 工具变量：借一个只影响原因的变量 / Instrumental variables: borrowing something that moves only the cause | `probability/inference/how-we-know-what-causes-what/#ch4` |
| 断点回归：门槛两边的人 / Regression discontinuity: people on either side of a cut-off | `probability/inference/how-we-know-what-causes-what/#ch5` |
| 统计功效与可重复性危机 / Statistical power and the replication crisis | `probability/inference/how-we-know-what-causes-what/#ch6` |
| 因果推断的前沿（2026） / The frontier of causal inference (2026) | `probability/inference/how-we-know-what-causes-what/#ch7` |

### 标准差和方差的区别：数据散得有多开 / Standard Deviation vs Variance: What Spread Really Tells You

`probability/statistics/what-standard-deviation-means/` · essay

| 概念 | 深链 |
| --- | --- |
| 标准差怎么算：六步 / How to calculate standard deviation | `probability/statistics/what-standard-deviation-means/#ch2` |
| 方差 / Variance | `probability/statistics/what-standard-deviation-means/#ch4` |
| 为什么除以 n−1：贝塞尔校正 / Why divide by n − 1: Bessel's correction | `probability/statistics/what-standard-deviation-means/#ch5` |
| 68–95–99.7 法则和切比雪夫不等式 / The 68–95–99.7 rule and Chebyshev's inequality | `probability/statistics/what-standard-deviation-means/#ch6` |
| 标准差和标准误的区别 / Standard deviation vs standard error | `probability/statistics/what-standard-deviation-means/#ch8` |
| 两份误差合起来：互不相干时按平方相加 / Combining two errors: squares add when they are unrelated | `probability/statistics/what-standard-deviation-means/#ch9` |
| 异常值和稳健的散布量：MAD / Outliers and robust spread: the MAD | `probability/statistics/what-standard-deviation-means/#ch10` |

### 随机游走与布朗运动 / Random Walks and Brownian Motion

`probability/stochastic/random-walks/` · essay

| 概念 | 深链 |
| --- | --- |
| 随机游走与 √t 定律 / Random Walks and the √t Law | `probability/stochastic/random-walks/#ch2` |
| 布朗运动与扩散 / Brownian Motion and Diffusion | `probability/stochastic/random-walks/#ch3` |
| 肥尾与稳定分布：方差不够用的时候 / Fat Tails and Stable Laws: When Variance Is Not Enough | `probability/stochastic/random-walks/#ch5` |
| 赌徒破产与首次到达 / Gambler's Ruin and First Passage | `probability/stochastic/random-walks/#ch6` |
| AI 扩散模型的加噪过程 / The Noising Process of AI Diffusion Models | `probability/stochastic/random-walks/#ch7` |

### 习惯养成：习惯是怎么形成的，要多少天，为什么难改 / Habit Formation: How Habits Form, and How Long It Takes

`psychology/behaviour/how-habits-form/` · essay

| 概念 | 深链 |
| --- | --- |
| 习惯与目标导向行为：结果贬值之后还做不做 / Habits and goal-directed action: do you still act once the outcome is devalued? | `psychology/behaviour/how-habits-form/#ch1` |
| 纹状体与多巴胺：预测误差怎样把动作刻进去 / Striatum and dopamine: how prediction errors stamp in an action | `psychology/behaviour/how-habits-form/#ch2` |
| 养成习惯要多久：渐近曲线与 21 天的来历 / How long a habit takes: the asymptotic curve and where "21 days" came from | `psychology/behaviour/how-habits-form/#ch3` |
| 强化程序与不确定的奖励：为什么可变比率最难停 / Schedules of reinforcement: why variable rewards are the hardest to quit | `psychology/behaviour/how-habits-form/#ch4` |
| 情境与习惯中断：换个地方，习惯就松了 / Context and habit discontinuity: change the setting and the habit loosens | `psychology/behaviour/how-habits-form/#ch5` |
| 改习惯：摩擦、替代和“如果—那么”计划 / Changing a habit: friction, substitution and if-then plans | `psychology/behaviour/how-habits-form/#ch6` |
| 习惯研究的前沿（2026） / The frontier of habit research (2026) | `psychology/behaviour/how-habits-form/#ch9` |

### 大脑是怎么分工的 / Parts of the Brain and What They Do

`psychology/cognition/how-the-brain-divides-its-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 大脑各个区域的功能：四个叶、小脑和脑干 / Parts of the brain and their functions: lobes, cerebellum, brainstem | `psychology/cognition/how-the-brain-divides-its-work/#ch1` |
| 脑损伤与双重分离：为什么要两个病人 / Brain lesions and double dissociation: why it takes two patients | `psychology/cognition/how-the-brain-divides-its-work/#ch3` |
| 皮层地图与可塑性：地盘移动不等于重新布线 / Cortical maps and plasticity: a moved border is not new wiring | `psychology/cognition/how-the-brain-divides-its-work/#ch5` |
| 左脑右脑：功能会偏向一侧，人不会 / Left brain vs right brain: functions lean, people do not | `psychology/cognition/how-the-brain-divides-its-work/#ch6` |
| 功能核磁共振量的是什么：血流信号与统计门槛 / What fMRI measures: blood flow and a statistical threshold | `psychology/cognition/how-the-brain-divides-its-work/#ch8` |
| 脑网络与反向推断：亮了不等于就在做这件事 / Brain networks and reverse inference: a lit area is not a label | `psychology/cognition/how-the-brain-divides-its-work/#ch9` |
| 脑图谱与脑机接口的前沿（2026） / The frontier of brain mapping and brain–computer interfaces (2026) | `psychology/cognition/how-the-brain-divides-its-work/#ch10` |

### 一心多用真的行吗：切换任务要付多少代价 / Is Multitasking a Myth? What Context Switching Costs Your Attention

`psychology/cognition/what-switching-tasks-costs/` · essay

| 概念 | 深链 |
| --- | --- |
| 任务切换代价：换一条规则慢多少 / Task-switch cost: how much a change of rule slows you | `psychology/cognition/what-switching-tasks-costs/#ch2` |
| 双任务干扰：两件事抢同一个环节 / Dual-task interference: two tasks, one bottleneck | `psychology/cognition/what-switching-tasks-costs/#ch3` |
| 打断与次序错误：做到第几步了 / Interruptions and sequence errors: losing your place | `psychology/cognition/what-switching-tasks-costs/#ch4` |
| “23 分钟才能重新专心”与注意力残留 / The “23 minutes to refocus” claim and attention residue | `psychology/cognition/what-switching-tasks-costs/#ch5` |
| 轮着做的算术：为什么件件都晚 / The arithmetic of juggling: why everything finishes late | `psychology/cognition/what-switching-tasks-costs/#ch7` |
| 媒体多任务与注意力：差别很小，因果不明 / Media multitasking and attention: a small link, cause unknown | `psychology/cognition/what-switching-tasks-costs/#ch8` |
| 前沿：真实工作里的切换 / The frontier: switching in real work | `psychology/cognition/what-switching-tasks-costs/#ch10` |

### 确认偏误和达克效应：聪明人为什么也会信错 / Confirmation Bias and the Dunning–Kruger Effect: Why Smart People Believe Wrong Things

`psychology/cognition/why-we-believe-wrong-things/` · essay

| 概念 | 深链 |
| --- | --- |
| 确认偏误：只试会说“对”的 / Confirmation bias: testing only what will say yes | `psychology/cognition/why-we-believe-wrong-things/#ch1` |
| 动机性推理：合心意的证据评得更高 / Motivated reasoning: welcome evidence gets better marks | `psychology/cognition/why-we-believe-wrong-things/#ch3` |
| 真相错觉效应：听多了就觉得是真的 / The illusory truth effect: repetition feels like truth | `psychology/cognition/why-we-believe-wrong-things/#ch5` |
| 后见之明偏差：我早就知道 / Hindsight bias: I knew it all along | `psychology/cognition/why-we-believe-wrong-things/#ch6` |
| 达克效应：那张图有多少是统计 / The Dunning–Kruger effect: how much of the chart is statistics | `psychology/cognition/why-we-believe-wrong-things/#ch7` |
| 逆火效应：纠正会适得其反吗 / The backfire effect: do corrections make it worse? | `psychology/cognition/why-we-believe-wrong-things/#ch9` |
| 预防针、眼力与 AI（2026） / Prebunking, discernment and AI (2026) | `psychology/cognition/why-we-believe-wrong-things/#ch10` |

### 背过的东西为什么会忘，怎样才记得住 / Why We Forget What We Studied, and What Makes It Stick

`psychology/cognition/why-we-forget/` · essay

| 概念 | 深链 |
| --- | --- |
| 遗忘曲线 / The forgetting curve | `psychology/cognition/why-we-forget/#ch1` |
| 很多条指数的平均是幂函数 / Averaging exponentials gives a power law | `psychology/cognition/why-we-forget/#ch2` |
| 间隔效应 / The spacing effect | `psychology/cognition/why-we-forget/#ch3` |
| 最优复习间隔 / The optimal gap between study sessions | `psychology/cognition/why-we-forget/#ch4` |
| 间隔重复与扩展间隔 / Spaced repetition and expanding intervals | `psychology/cognition/why-we-forget/#ch5` |
| 复习工作量与目标保持率 / Review workload and target retention | `psychology/cognition/why-we-forget/#ch6` |
| 测试效应（提取练习） / The testing effect (retrieval practice) | `psychology/cognition/why-we-forget/#ch7` |
| 学习错觉：觉得会了不等于记住了 / Feeling of knowing versus what you remember | `psychology/cognition/why-we-forget/#ch8` |

### 明知道不划算，为什么还是这么选 / Why We Choose Badly, Predictably

`psychology/decision/why-we-choose-badly/` · essay

| 概念 | 深链 |
| --- | --- |
| 锚定与调整：第一个数字会拖住估计 / Anchoring and adjustment: the first number drags the estimate | `psychology/decision/why-we-choose-badly/#ch1` |
| 现时偏好与双曲贴现：不一致的耐心 / Present bias and hyperbolic discounting: inconsistent patience | `psychology/decision/why-we-choose-badly/#ch2` |
| 默认选项与选择架构：不选也是一种选 / Defaults and choice architecture: not choosing is a choice | `psychology/decision/why-we-choose-badly/#ch3` |
| 心理账户：钱在心里分了账 / Mental accounting: money in separate mental jars | `psychology/decision/why-we-choose-badly/#ch4` |
| 过度自信与校准：九成把握的范围太窄 / Overconfidence and calibration: 90% intervals that are too narrow | `psychology/decision/why-we-choose-badly/#ch5` |
| 可得性与代表性：容易想到的就觉得常见 / Availability and representativeness: what comes to mind seems common | `psychology/decision/why-we-choose-badly/#ch6` |
| 行为科学的重复记录：哪些结论站住了 / The replication record of behavioural science: what held up | `psychology/decision/why-we-choose-badly/#ch7` |
| 行为经济学的前沿（2026） / The frontier of behavioural economics (2026) | `psychology/decision/why-we-choose-badly/#ch8` |

### 钱能买到多少快乐 / How Much Happiness Money Buys

`psychology/emotion/what-makes-people-happy/` · essay

| 概念 | 深链 |
| --- | --- |
| 生活评价与体验幸福感：快乐的两种量法 / Life evaluation and experienced well-being: two ways to measure happiness | `psychology/emotion/what-makes-people-happy/#ch1` |
| 收入与幸福感：对数曲线和封顶之争 / Income and well-being: the log curve and the plateau dispute | `psychology/emotion/what-makes-people-happy/#ch2` |
| 伊斯特林悖论与相对收入：和别人比 / The Easterlin paradox and relative income: comparing with others | `psychology/emotion/what-makes-people-happy/#ch4` |
| 享乐适应：中奖、受伤和适应不了的事 / Hedonic adaptation: lottery wins, injuries and what we never get used to | `psychology/emotion/what-makes-people-happy/#ch5` |
| 峰终规律与时长忽略：回忆和经历不一样 / The peak–end rule and duration neglect: memory is not experience | `psychology/emotion/what-makes-people-happy/#ch8` |
| 幸福研究的前沿（2026） / The frontier of happiness research (2026) | `psychology/emotion/what-makes-people-happy/#ch10` |

### 压力对身体和脑做了什么 / What Stress Does to Your Body and Brain

`psychology/emotion/what-stress-does/` · essay

| 概念 | 深链 |
| --- | --- |
| HPA 轴：皮质醇怎样关掉自己 / The HPA axis: how cortisol switches itself off | `psychology/emotion/what-stress-does/#ch2` |
| 倒 U 曲线：压力和表现，以及证据有多弱 / The inverted U: stress and performance, and how weak the evidence is | `psychology/emotion/what-stress-does/#ch3` |
| 稳态应变负荷：长期压力的磨损 / Allostatic load: the wear of chronic stress | `psychology/emotion/what-stress-does/#ch4` |
| 可控性与习得性无助：后来被改写的结论 / Controllability and learned helplessness: a conclusion rewritten | `psychology/emotion/what-stress-does/#ch6` |
| 评估：挑战还是威胁 / Appraisal: challenge or threat | `psychology/emotion/what-stress-does/#ch7` |
| 白厅研究：职位与健康的梯度 / The Whitehall studies: the gradient between rank and health | `psychology/emotion/what-stress-does/#ch8` |
| 压力研究：站住的、没站住的和前沿（2026） / Stress research: what held up, what fell, and the frontier (2026) | `psychology/emotion/what-stress-does/#ch10` |

### 面试能看出一个人行不行吗？结构化面试改变了什么 / Do Job Interviews Predict Performance? What Structured Interviews Change

`psychology/individual/do-job-interviews-predict-performance/` · essay

| 概念 | 深链 |
| --- | --- |
| 结构化面试：同样的问题，写好的标准 / The structured interview: same questions, written scale | `psychology/individual/do-job-interviews-predict-performance/#ch3` |
| 2022 年的下调：面试效度从 0.51 到 0.42 / The 2022 revision: interview validity from 0.51 to 0.42 | `psychology/individual/do-job-interviews-predict-performance/#ch5` |
| 全距限制：只看得见录取的人 / Range restriction: only the hired are seen | `psychology/individual/do-job-interviews-predict-performance/#ch6` |
| 小组面试和分开面试：一致不等于准 / Panel or separate interviews: agreement is not accuracy | `psychology/individual/do-job-interviews-predict-performance/#ch7` |
| 小偏差，多轮筛选：面试里的偏见怎样放大 / Small bias, many rounds: how interview bias grows | `psychology/individual/do-job-interviews-predict-performance/#ch8` |
| 公式对判断：同样的信息，怎么合在一起 / Formula against judgement: combining the same facts | `psychology/individual/do-job-interviews-predict-performance/#ch9` |
| 招聘研究的前沿（2026 年 12 月） / The frontier of hiring research (December 2026) | `psychology/individual/do-job-interviews-predict-performance/#ch10` |

### 智商测试和 MBTI 准吗：它们量的到底是什么 / What Do IQ, Big Five and MBTI Tests Actually Measure?

`psychology/individual/what-tests-measure/` · essay

| 概念 | 深链 |
| --- | --- |
| 智商分数：换算成钟形的名次 / IQ scores: a rank put on a bell curve | `psychology/individual/what-tests-measure/#ch1` |
| 信度、效度和单个分数的误差 / Reliability, validity and the error on one score | `psychology/individual/what-tests-measure/#ch2` |
| g 因素：一起高低的事实与争论 / The g factor: a fact and a debate | `psychology/individual/what-tests-measure/#ch4` |
| 弗林效应和它的反转 / The Flynn effect and its reversal | `psychology/individual/what-tests-measure/#ch5` |
| 大五人格：五个连续的刻度 / The Big Five: five continuous scales | `psychology/individual/what-tests-measure/#ch8` |
| MBTI：把刻度切成类型 / The MBTI: cutting scales into types | `psychology/individual/what-tests-measure/#ch9` |
| 心理测验的前沿（2026） / The frontier of psychological testing (2026) | `psychology/individual/what-tests-measure/#ch11` |

### 内在动机和外在动机：干劲是从哪来的 / Intrinsic vs Extrinsic Motivation: Where Motivation Comes From

`psychology/motivation/what-keeps-us-going/` · essay

| 概念 | 深链 |
| --- | --- |
| 内在动机与外在动机 / Intrinsic and extrinsic motivation | `psychology/motivation/what-keeps-us-going/#ch1` |
| 时间的机会成本与出力快慢 / Response vigour and the opportunity cost of time | `psychology/motivation/what-keeps-us-going/#ch2` |
| 时间动机理论与拖延 / Temporal motivation theory and procrastination | `psychology/motivation/what-keeps-us-going/#ch3` |
| 目标梯度与中段低谷 / The goal gradient and the slump in the middle | `psychology/motivation/what-keeps-us-going/#ch4` |
| 过度理由效应与奖励之争 / The overjustification effect and the dispute over rewards | `psychology/motivation/what-keeps-us-going/#ch6` |
| 目标设定的效果与副作用 / Goal setting: effects and side effects | `psychology/motivation/what-keeps-us-going/#ch7` |
| 动机研究的前沿（2026） / The frontier of motivation research (2026) | `psychology/motivation/what-keeps-us-going/#ch10` |

### 夫妻吵架能预测离婚吗：研究到底发现了什么 / Can Arguments Predict Divorce? What Research on Couples Shows, Including Gottman's Four Horsemen

`psychology/social/what-couples-arguments-predict/` · essay

| 概念 | 深链 |
| --- | --- |
| 离婚预测换一批人就不灵：同一批人出题又阅卷 / Divorce prediction on new couples: why the 90% falls | `psychology/social/what-couples-arguments-predict/#ch3` |
| 四骑士与五比一：平均差别，不是规则 / The four horsemen and the 5 to 1 ratio: averages, not rules | `psychology/social/what-couples-arguments-predict/#ch2` |
| 争吵和满意度，谁影响谁 / Do arguments cause unhappiness, or the reverse? | `psychology/social/what-couples-arguments-predict/#ch6` |
| 一个追、一个躲：要求—退缩模式 / One chases, one retreats: the demand–withdraw pattern | `psychology/social/what-couples-arguments-predict/#ch7` |
| 信任怎样修复：承诺见效快，欺骗补不回 / Repairing trust: promises are quick, deception lingers | `psychology/social/what-couples-arguments-predict/#ch10` |
| 伴侣研究的前沿：还不知道什么 / The frontier of couples research: what is not known | `psychology/social/what-couples-arguments-predict/#ch11` |

### 明明看得出别人错了，为什么还是跟着说 / Why We Go Along with Others

`psychology/social/why-we-go-along/` · essay

| 概念 | 深链 |
| --- | --- |
| 阿希从众实验：一致比人数更要紧 / Asch's conformity experiment: unanimity matters more than numbers | `psychology/social/why-we-go-along/#ch1` |
| 信息性影响与规范性影响：两种从众 / Informational and normative influence: two kinds of conformity | `psychology/social/why-we-go-along/#ch2` |
| 米尔格拉姆服从实验，和后来的重读 / Milgram's obedience studies and their rereading | `psychology/social/why-we-go-along/#ch3` |
| 旁观者效应与责任分散 / The bystander effect and diffusion of responsibility | `psychology/social/why-we-go-along/#ch5` |
| 多数无知：人人都以为别人赞成 / Pluralistic ignorance: everyone thinks everyone else agrees | `psychology/social/why-we-go-along/#ch6` |
| 从众研究的前沿：线上的从众（2026） / The frontier of conformity research: conformity online (2026) | `psychology/social/why-we-go-along/#ch10` |

### 雷达原理：一声回波怎么说出距离、速度和雨量 / How Does Radar Work? Echoes, Range, Speed and Rain

`signal/systems/how-radar-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 脉冲测距：等回波，算距离 / Pulse ranging: time the echo, get the distance | `signal/systems/how-radar-works/#ch1` |
| 雷达方程和四次方定律 / The radar equation and the fourth-power law | `signal/systems/how-radar-works/#ch2` |
| 扫频脉冲、脉冲压缩和调频连续波 / Swept pulses, pulse compression and FMCW | `signal/systems/how-radar-works/#ch4` |
| 看得远还是测得快：多普勒两难 / Far or fast: the Doppler dilemma | `signal/systems/how-radar-works/#ch5` |
| 天气雷达怎么估雨量，波束为什么越远越高 / How weather radar estimates rain, and why the beam climbs | `signal/systems/how-radar-works/#ch6` |
| 合成孔径雷达和 InSAR：从太空量地面移动 / Synthetic aperture radar and InSAR: measuring ground movement from space | `signal/systems/how-radar-works/#ch8` |
| 雷达的前沿：相控阵、新卫星、通感一体（2026） / The radar frontier: phased arrays, new satellites, sensing networks (2026) | `signal/systems/how-radar-works/#ch11` |

### JPG 为什么这么小？图片为什么越传越模糊？ / How Does JPEG Compression Work, and Why Do Photos Lose Quality?

`signal/transforms/how-jpeg-shrinks-a-photo/` · essay

| 概念 | 深链 |
| --- | --- |
| 离散余弦变换（DCT） / The discrete cosine transform (DCT) | `signal/transforms/how-jpeg-shrinks-a-photo/#ch3` |
| JPEG 的量化表与“质量” / JPEG quantisation tables and "quality" | `signal/transforms/how-jpeg-shrinks-a-photo/#ch4` |
| JPEG 为什么把颜色存得更粗 / Why JPEG stores colour more coarsely | `signal/transforms/how-jpeg-shrinks-a-photo/#ch5` |
| 之字形扫描与游程编码 / Zigzag scan and run-length coding | `signal/transforms/how-jpeg-shrinks-a-photo/#ch6` |
| 反复保存的损失 / Generation loss | `signal/transforms/how-jpeg-shrinks-a-photo/#ch8` |
| JPG 和 PNG 的区别 / JPEG vs PNG | `signal/transforms/how-jpeg-shrinks-a-photo/#ch9` |
| 图片格式的前沿（2026 年 12 月） / The image format frontier (December 2026) | `signal/transforms/how-jpeg-shrinks-a-photo/#ch10` |

### 城市为什么越来越大，为什么会莫名堵车 / Why Do Cities Grow, and Why Do Traffic Jams Happen for No Reason?

`society/cities/why-cities-grow/` · essay

| 概念 | 深链 |
| --- | --- |
| 集聚经济：挤在一起的好处有多大 / Agglomeration economies: how much crowding together pays | `society/cities/why-cities-grow/#ch3` |
| 城市标度律和它的批评者 / Urban scaling laws and their critics | `society/cities/why-cities-grow/#ch4` |
| 城市大小的位序规则 / The rank-size rule for cities | `society/cities/why-cities-grow/#ch5` |
| 诱导需求与布雷斯悖论 / Induced demand and Braess's paradox | `society/cities/why-cities-grow/#ch7` |
| 拥堵费的实测效果 / What congestion charges have achieved | `society/cities/why-cities-grow/#ch8` |
| 幽灵堵车 / Phantom traffic jams | `society/cities/why-cities-grow/#ch9` |
| 在家上班以后的城市（2026） / Cities after working from home (2026) | `society/cities/why-cities-grow/#ch10` |

### 群体智慧什么时候可靠，什么时候一起错？ / The Wisdom of Crowds: When the Average Beats the Expert, and When It Fails

`society/cooperation/when-crowds-are-wise/` · essay

| 概念 | 深链 |
| --- | --- |
| 错误在平均数里抵消 / How errors cancel in an average | `society/cooperation/when-crowds-are-wise/#ch2` |
| 错误相像时，人再多也有上限 / Why alike errors cap a crowd's accuracy | `society/cooperation/when-crowds-are-wise/#ch4` |
| 先讨论再估计 / Social influence on estimates | `society/cooperation/when-crowds-are-wise/#ch5` |
| 出人意料地受欢迎的答案 / The surprisingly popular answer | `society/cooperation/when-crowds-are-wise/#ch7` |
| 把价格读成概率 / Reading a price as a probability | `society/cooperation/when-crowds-are-wise/#ch8` |
| 群体判断研究的前沿（2026） / The frontier of collective judgement (2026) | `society/cooperation/when-crowds-are-wise/#ch10` |

### 为什么有的国家靠左行驶，有的靠右？ / Why Do Some Countries Drive on the Left?

`society/cooperation/why-some-countries-drive-on-the-left/` · essay

| 概念 | 深链 |
| --- | --- |
| 靠左行驶的国家 / Countries that drive on the left | `society/cooperation/why-some-countries-drive-on-the-left/#ch1` |
| 惯例：没人下令也立得住的规矩 / Convention: a rule that holds with nobody in charge | `society/cooperation/why-some-countries-drive-on-the-left/#ch4` |
| 两个结局一样好的协调博弈 / A coordination game with two equally good endings | `society/cooperation/why-some-countries-drive-on-the-left/#ch5` |
| 约好一个时刻一起换：瑞典 1967 / Changing together at one moment: Sweden, 1967 | `society/cooperation/why-some-countries-drive-on-the-left/#ch6` |
| 方向盘为什么有左有右 / Why the steering wheel is on the left or the right | `society/cooperation/why-some-countries-drive-on-the-left/#ch9` |
| 还有国家会换边吗（2026 年 12 月） / Will any other country change sides? (December 2026) | `society/cooperation/why-some-countries-drive-on-the-left/#ch10` |

### 陌生人为什么能合作 / Why Strangers Cooperate

`society/cooperation/why-strangers-cooperate/` · essay

| 概念 | 深链 |
| --- | --- |
| 以牙还牙与直接回报 / Tit for tat and direct reciprocity | `society/cooperation/why-strangers-cooperate/#ch3` |
| 有失误时要宽容：宽容版以牙还牙 / Forgiving mistakes: generous tit for tat | `society/cooperation/why-strangers-cooperate/#ch4` |
| 间接回报：名声怎样撑住合作 / Indirect reciprocity: how reputation supports cooperation | `society/cooperation/why-strangers-cooperate/#ch5` |
| 公共品实验：贡献为什么越来越少 / The public goods game: why contributions decline | `society/cooperation/why-strangers-cooperate/#ch6` |
| 花钱罚人：惩罚能不能保住合作 / Costly punishment and cooperation | `society/cooperation/why-strangers-cooperate/#ch7` |
| 公地悲剧与公地治理 / The tragedy of the commons and how commons are governed | `society/cooperation/why-strangers-cooperate/#ch8` |
| 合作研究的前沿（2026） / The frontier of cooperation research (2026) | `society/cooperation/why-strangers-cooperate/#ch10` |

### 为什么要实行夏令时？中国为什么取消了？ / Daylight Saving Time: Why Do We Change the Clocks?

`society/cooperation/why-we-change-the-clocks/` · essay

| 概念 | 深链 |
| --- | --- |
| 夏令时改了什么 / What daylight saving time changes | `society/cooperation/why-we-change-the-clocks/#ch1` |
| 夏令时是谁想出来的 / Who came up with daylight saving time | `society/cooperation/why-we-change-the-clocks/#ch2` |
| 夏令时省不省电 / Does daylight saving time save energy | `society/cooperation/why-we-change-the-clocks/#ch4` |
| 跟着钟，还是跟着太阳 / Living by the clock or by the sun | `society/cooperation/why-we-change-the-clocks/#ch6` |
| 中国的夏时制，1986 到 1991 / China’s summer time, 1986 to 1991 | `society/cooperation/why-we-change-the-clocks/#ch7` |
| 各国改到哪一步了（2026 年 12 月） / Where each country stands (December 2026) | `society/cooperation/why-we-change-the-clocks/#ch10` |

### 基尼系数是什么意思：贫富差距是怎么拉开的 / Wealth Inequality and the Gini Coefficient: Why the Rich Get Richer

`society/inequality/why-the-rich-get-richer/` · essay

| 概念 | 深链 |
| --- | --- |
| 基尼系数：意思和算法 / The Gini coefficient: meaning and calculation | `society/inequality/why-the-rich-get-richer/#ch1` |
| 各国基尼系数能不能直接比 / Comparing Gini coefficients by country | `society/inequality/why-the-rich-get-richer/#ch3` |
| 庭院旧货模型：公平交易也会集中 / The yard-sale model: fair trades that concentrate wealth | `society/inequality/why-the-rich-get-richer/#ch5` |
| r 大于 g 与财富的长尾 / r > g and the tail of the wealth distribution | `society/inequality/why-the-rich-get-richer/#ch6` |
| 代际收入流动 / Intergenerational income mobility | `society/inequality/why-the-rich-get-richer/#ch8` |
| 不平等测量的争论（2026） / The dispute over measuring inequality (2026) | `society/inequality/why-the-rich-get-richer/#ch10` |

### 法院怎么判案：疑罪从无，以及两大法系的区别 / Beyond a Reasonable Doubt: How Courts Decide, and Common Law vs Civil Law

`society/law/how-courts-decide/` · essay

| 概念 | 深链 |
| --- | --- |
| 举证责任与疑罪从无 / Burden of proof and the presumption of innocence | `society/law/how-courts-decide/#ch2` |
| 证明标准：排除合理怀疑和高度盖然性 / Standard of proof: beyond a reasonable doubt | `society/law/how-courts-decide/#ch3` |
| 检察官谬误：吻合的概率不是无辜的概率 / Prosecutor's fallacy | `society/law/how-courts-decide/#ch5` |
| 大陆法系和英美法系的区别 / Common law vs civil law | `society/law/how-courts-decide/#ch6` |
| 认罪认罚与和解：多数案子怎样结束 / Plea bargains and settlements: how most cases end | `society/law/how-courts-decide/#ch9` |
| 饥饿的法官与裁判的一致性 / Hungry judges and judicial consistency | `society/law/how-courts-decide/#ch10` |
| 错判率和法院研究的前沿 / Wrongful conviction rates and what is not known | `society/law/how-courts-decide/#ch11` |

### 每个人只动一小步，为什么结果这么极端 / How Small Choices Become Big Patterns

`society/networks/how-small-choices-become-big-patterns/` · essay

| 概念 | 深链 |
| --- | --- |
| 谢林隔离模型：温和偏好推出强烈格局 / Schelling's segregation model: mild preferences, strong patterns | `society/networks/how-small-choices-become-big-patterns/#ch1` |
| 阈值模型：多少人先动我才跟 / Threshold models: how many must go first | `society/networks/how-small-choices-become-big-patterns/#ch2` |
| 小世界网络与六度分隔 / Small-world networks and six degrees | `society/networks/how-small-choices-become-big-patterns/#ch3` |
| 优先连接与枢纽：无标度网络 / Preferential attachment and hubs: scale-free networks | `society/networks/how-small-choices-become-big-patterns/#ch4` |
| 友谊悖论：你的朋友比你朋友多 / The friendship paradox: your friends have more friends | `society/networks/how-small-choices-become-big-patterns/#ch5` |
| 网络上的传播：门槛、枢纽和复杂传染 / Spreading on networks: thresholds, hubs and complex contagion | `society/networks/how-small-choices-become-big-patterns/#ch6` |
| 前沿：真实社交网络上的大规模实验 / Frontier: large-scale experiments on real social networks | `society/networks/how-small-choices-become-big-patterns/#ch7` |

### 为什么有的东西会火，大多数不会 / Why Do Some Things Go Viral? Reproduction Numbers, Luck and Big Accounts

`society/networks/why-some-things-go-viral/` · essay

| 概念 | 深链 |
| --- | --- |
| 分支过程：平均传不开，偶尔也会爆 / Branching processes: fizzling on average, exploding now and then | `society/networks/why-some-things-go-viral/#ch3` |
| 结构性传播度：广播还是接力 / Structural virality: broadcast or relay | `society/networks/why-some-things-go-viral/#ch4` |
| 走红里的运气：平行世界的音乐实验 / Luck in hits: the parallel-worlds music experiment | `society/networks/why-some-things-go-viral/#ch5` |
| 情绪与转发 / Emotion and sharing | `society/networks/why-some-things-go-viral/#ch6` |
| 假消息传得更快吗 / Does false news spread faster? | `society/networks/why-some-things-go-viral/#ch7` |
| 爆款能预测吗 / Can you predict what will go viral? | `society/networks/why-some-things-go-viral/#ch9` |
| 推荐系统与传播：公开了什么（2026） / Recommendation systems and spread: what is public (2026) | `society/networks/why-some-things-go-viral/#ch10` |

### 人口为什么会变少、变老 / Why Populations Shrink and Age

`society/population/why-fewer-babies/` · essay

| 概念 | 深链 |
| --- | --- |
| 总和生育率与更替水平 2.1 / Total fertility rate and the replacement level of 2.1 | `society/population/why-fewer-babies/#ch2` |
| 进度效应：推迟生育让时期生育率偏低 / The tempo effect: postponement lowers period fertility | `society/population/why-fewer-babies/#ch3` |
| 人口惯性：已经出生的人决定未来几十年 / Population momentum: the people already born set the next decades | `society/population/why-fewer-babies/#ch4` |
| 人口转变与生育率为什么下降 / The demographic transition and why fertility falls | `society/population/why-fewer-babies/#ch5` |
| 鼓励生育的政策效果有多大 / How much pro-natal policies achieve | `society/population/why-fewer-babies/#ch7` |
| 人口前沿（2026 年 12 月） / The population frontier (December 2026) | `society/population/why-fewer-babies/#ch10` |

### 为什么姓王的人那么多？姓氏会消失吗 / Why Do So Many People Share a Surname?

`society/population/why-so-many-people-share-a-surname/` · essay

| 概念 | 深链 |
| --- | --- |
| 最多的姓：前几名占了多少人 / The most common surnames and the share they cover | `society/population/why-so-many-people-share-a-surname/#ch1` |
| 姓氏是怎么来的 / Where surnames come from | `society/population/why-so-many-people-share-a-surname/#ch2` |
| 姓氏为什么会消失 / Why surnames die out | `society/population/why-so-many-people-share-a-surname/#ch3` |
| 同姓率：两个陌生人同姓的机会 / Isonymy: the chance that two strangers share a surname | `society/population/why-so-many-people-share-a-surname/#ch7` |
| 孩子随谁姓：四条规则的后果 / Whose surname the child gets: what four rules lead to | `society/population/why-so-many-people-share-a-surname/#ch8` |
| 姓氏研究的前沿（2026 年 12 月） / Open questions about surnames (December 2026) | `society/population/why-so-many-people-share-a-surname/#ch10` |

### 世界主要宗教是怎么传开的，各有多少人 / Major World Religions: How They Spread, and How Many Follow Each

`society/religion/how-religions-spread/` · essay

| 概念 | 深链 |
| --- | --- |
| 宗教人数怎么数 / Counting Religious Affiliation | `society/religion/how-religions-spread/#ch1` |
| 信徒人数的复利增长 / Compound Growth of a Religion | `society/religion/how-religions-spread/#ch3` |
| 信仰沿商路传播 / Belief Along Trade Routes | `society/religion/how-religions-spread/#ch5` |
| 佛教传入中国与译经 / How Buddhism Took Root in China | `society/religion/how-religions-spread/#ch6` |
| 国家与改信 / States and Conversion | `society/religion/how-religions-spread/#ch7` |
| 留下、离开与加入 / Religious Switching and Retention | `society/religion/how-religions-spread/#ch10` |
| 宗教研究里没定论的事 / Open Questions About Religion and Society | `society/religion/how-religions-spread/#ch11` |

### 谈判技巧背后的道理：底线、BATNA 和先开价 / How Negotiation Works: BATNA, First Offers and Fair Splits

`society/work/how-negotiation-works/` · essay

| 概念 | 深链 |
| --- | --- |
| BATNA 和底线：谈不成时的退路 / BATNA and reservation price: your fallback and your limit | `society/work/how-negotiation-works/#ch1` |
| 可能成交的区间（ZOPA） / Zone of possible agreement (ZOPA) | `society/work/how-negotiation-works/#ch2` |
| 纳什讨价还价解：多出来的怎么分 / Nash bargaining solution: how to split the extra | `society/work/how-negotiation-works/#ch3` |
| 先开价效应：谁先开口，开多高 / First-offer effect: who opens, and how high | `society/work/how-negotiation-works/#ch5` |
| 多议题交换：几件事一起谈，两边都多得 / Trading across issues: how both sides gain | `society/work/how-negotiation-works/#ch6` |
| 藏着的底线：有得谈为什么还会谈崩 / Hidden limits: why good deals break down | `society/work/how-negotiation-works/#ch7` |
| 谈判研究的前沿：还不知道什么 / The frontier of negotiation research: what is not known | `society/work/how-negotiation-works/#ch11` |

### 绩效考核为什么常常不准：评分者、强制分布和彼得原理 / Why Performance Reviews Go Wrong: Rater Bias, Forced Ranking and the Peter Principle

`society/work/why-performance-ratings-go-wrong/` · essay

| 概念 | 深链 |
| --- | --- |
| 评分者效应：分数里有打分的人 / The rater effect: part of the rating is the rater | `society/work/why-performance-ratings-go-wrong/#ch1` |
| 光环效应：总印象渗进每一项评分 / The halo effect: one impression colours every rating | `society/work/why-performance-ratings-go-wrong/#ch2` |
| 评分者间信度：两个主管有多一致 / Inter-rater reliability: how far two managers agree | `society/work/why-performance-ratings-go-wrong/#ch3` |
| 员工表现：钟形还是长尾 / Employee performance: bell curve or long tail | `society/work/why-performance-ratings-go-wrong/#ch5` |
| 强制分布和末位淘汰 / Forced ranking and rank and yank | `society/work/why-performance-ratings-go-wrong/#ch6` |
| 彼得原理：最好的员工不一定是好经理 / The Peter principle: the best worker may not be the best manager | `society/work/why-performance-ratings-go-wrong/#ch9` |
| 绩效评估的前沿：还不知道什么 / The frontier of performance appraisal: what is not known | `society/work/why-performance-ratings-go-wrong/#ch11` |

### 项目为什么总是延期：规划谬误、关键路径和布鲁克斯定律 / Why Projects Run Late: The Planning Fallacy, Critical Path and Brooks's Law

`society/work/why-projects-run-late/` · essay

| 概念 | 深链 |
| --- | --- |
| 关键路径法与汇合偏差：最长的线会换人 / The critical path method and merge bias: why the path moves | `society/work/why-projects-run-late/#ch3` |
| 规划谬误：知道以前拖，还是照顺利的样子估 / The planning fallacy: planning for the best case again | `society/work/why-projects-run-late/#ch4` |
| 工作交接要排队：一天的活等一周 / Hand-offs queue up: a day of work takes a week | `society/work/why-projects-run-late/#ch5` |
| 超支的长尾：中间的项目不超，平均却超 80% / The long tail of overruns: the middle project is on budget, the average is not | `society/work/why-projects-run-late/#ch6` |
| 布鲁克斯定律：给延期的项目加人 / Brooks's law: adding people to a late project | `society/work/why-projects-run-late/#ch8` |
| 参考类预测：同类的项目最后用了计划的几倍 / Reference class forecasting: how similar projects turned out | `society/work/why-projects-run-late/#ch9` |
| 项目预测的前沿：还不知道什么 / The frontier of project forecasting: what is not known | `society/work/why-projects-run-late/#ch10` |

### 二维码原理：为什么脏了一块还能扫出来 / How Do QR Codes Work, and How Much Can Be Damaged?

`tech/devices/how-qr-codes-work/` · essay

| 概念 | 深链 |
| --- | --- |
| 二维码的三个大方框：1:1:3:1:1 / QR finder patterns: the 1:1:3:1:1 squares | `tech/devices/how-qr-codes-work/#ch2` |
| 歪着拍的二维码怎么摆正 / Straightening a tilted QR code: the homography | `tech/devices/how-qr-codes-work/#ch3` |
| 二维码怎样把文字写成格子 / How text becomes a QR code | `tech/devices/how-qr-codes-work/#ch4` |
| 二维码纠错等级 L、M、Q、H / QR code error correction levels L, M, Q and H | `tech/devices/how-qr-codes-work/#ch6` |
| 二维码的花纹（掩码） / QR code masking and penalty scores | `tech/devices/how-qr-codes-work/#ch8` |
| 扫码诈骗与看网址 / QR code scams and checking the address | `tech/devices/how-qr-codes-work/#ch11` |
| 二维码的前沿（2026） / The frontier of two-dimensional codes (2026) | `tech/devices/how-qr-codes-work/#ch10` |

### 智能手表准吗：心率、血压、睡眠和卡路里是怎么测的 / How Accurate Are Smartwatches? What They Measure and What They Guess

`tech/devices/what-a-smartwatch-can-measure/` · essay

| 概念 | 深链 |
| --- | --- |
| 光电容积脉搏波：用光数心跳 / Photoplethysmography: counting heartbeats with light | `tech/devices/what-a-smartwatch-can-measure/#ch2` |
| 运动伪影与节奏锁定 / Motion artefacts and cadence lock | `tech/devices/what-a-smartwatch-can-measure/#ch3` |
| 心率变异性（RMSSD）与漏拍 / Heart rate variability (RMSSD) and missed beats | `tech/devices/what-a-smartwatch-can-measure/#ch4` |
| 血氧仪：两种颜色的光与肤色证据 / Pulse oximetry: two colours of light, and the evidence on skin tone | `tech/devices/what-a-smartwatch-can-measure/#ch5` |
| 手表卡路里为什么误差大 / Why calories on a watch are far off | `tech/devices/what-a-smartwatch-can-measure/#ch6` |
| 手表的健康提醒有几成是真的 / How many smartwatch alerts are real | `tech/devices/what-a-smartwatch-can-measure/#ch9` |
| 可穿戴健康监测：未解的问题（2026） / Wearable health monitoring: open questions (2026) | `tech/devices/what-a-smartwatch-can-measure/#ch10` |

### 一块硅片怎么把阳光变成电 / How a Solar Cell Turns Light into Current

`tech/energy/how-a-solar-cell-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 光伏效应：光子把电子踢过带隙 / The photovoltaic effect: photons lift electrons across the band gap | `tech/energy/how-a-solar-cell-works/#ch1` |
| 太阳能电池的 I–V 曲线与最大功率点 / The solar cell I–V curve and the maximum power point | `tech/energy/how-a-solar-cell-works/#ch2` |
| 肖克利–奎伊瑟极限 / The Shockley–Queisser limit | `tech/energy/how-a-solar-cell-works/#ch3` |
| 组件、遮挡与光伏系统损失 / Modules, shading and PV system losses | `tech/energy/how-a-solar-cell-works/#ch4` |
| 日照、倾角与光伏的容量因子 / Insolation, tilt and the capacity factor of solar | `tech/energy/how-a-solar-cell-works/#ch5` |
| 叠层电池与钙钛矿 / Tandem cells and perovskites | `tech/energy/how-a-solar-cell-works/#ch6` |
| 光伏前沿：效率纪录、钙钛矿寿命与产业（2026） / The PV frontier: efficiency records, perovskite lifetime and the industry (2026) | `tech/energy/how-a-solar-cell-works/#ch7` |

### 按下开关的那一刻，电是从哪儿来的 / Where the Power Comes From the Instant You Flip the Switch

`tech/energy/how-electricity-reaches-you/` · essay

| 概念 | 深链 |
| --- | --- |
| 转动惯量与电网频率 / Inertia and grid frequency | `tech/energy/how-electricity-reaches-you/#ch1` |
| 调速器下垂与自动发电控制 / Governor droop and automatic generation control | `tech/energy/how-electricity-reaches-you/#ch2` |
| 跟着负荷曲线调度 / Following the load curve | `tech/energy/how-electricity-reaches-you/#ch3` |
| 为什么用高压输电 / Why transmission uses high voltage | `tech/energy/how-electricity-reaches-you/#ch4` |
| 变压器与交直流之争 / The transformer and AC vs DC | `tech/energy/how-electricity-reaches-you/#ch5` |
| 三相电 / Three-phase power | `tech/energy/how-electricity-reaches-you/#ch6` |
| 鸭子曲线与净负荷 / The duck curve and net load | `tech/energy/how-electricity-reaches-you/#ch8` |
| 储能与往返效率 / Grid storage and round-trip efficiency | `tech/energy/how-electricity-reaches-you/#ch9` |
| 连锁停电与低频减载 / Cascading blackouts and load shedding | `tech/energy/how-electricity-reaches-you/#ch10` |

### 冰箱和空调是怎么把热「搬」走的 / How a Heat Pump Moves Heat

`tech/home/how-a-heat-pump-moves-heat/` · essay

| 概念 | 深链 |
| --- | --- |
| 蒸发吸热、凝结放热：制冷剂与沸点 / Evaporation absorbs heat, condensation releases it: refrigerants and boiling point | `tech/home/how-a-heat-pump-moves-heat/#ch1` |
| 蒸气压缩循环：压缩、冷凝、节流、蒸发 / The vapour-compression cycle: compress, condense, throttle, evaporate | `tech/home/how-a-heat-pump-moves-heat/#ch2` |
| 能效比 COP 和它的卡诺上限 / The coefficient of performance and its Carnot ceiling | `tech/home/how-a-heat-pump-moves-heat/#ch3` |
| 低温下的热泵：平衡点、辅助加热和除霜 / Heat pumps in the cold: balance point, backup heat and defrost | `tech/home/how-a-heat-pump-moves-heat/#ch4` |
| 房子漏多少热：UA、度日数和采暖费 / How much heat a house loses: UA, degree days and the heating bill | `tech/home/how-a-heat-pump-moves-heat/#ch5` |
| 制冷剂的账：臭氧层和全球变暖潜能值 / The refrigerant bill: ozone and global warming potential | `tech/home/how-a-heat-pump-moves-heat/#ch6` |
| 热泵的前沿：房子当电池、严寒实测、工业高温热泵 / The heat pump frontier: houses as batteries, cold-climate field data, industrial high-temperature heat pumps | `tech/home/how-a-heat-pump-moves-heat/#ch7` |

### 降噪耳机原理：声音是怎么被抵消的 / How Does Noise Cancelling Work? Headphones That Subtract Sound

`tech/home/how-noise-cancelling-works/` · essay

| 概念 | 深链 |
| --- | --- |
| 主动降噪：用反相声抵消噪声 / Active noise cancellation: subtracting sound with its opposite | `tech/home/how-noise-cancelling-works/#ch1` |
| 延迟决定能消到多高的频率 / Delay sets the highest frequency that can be cancelled | `tech/home/how-noise-cancelling-works/#ch3` |
| 反馈降噪、啸叫与水床效应 / Feedback cancelling, howling and the waterbed effect | `tech/home/how-noise-cancelling-works/#ch6` |
| 自适应滤波与 LMS / Adaptive filters and LMS | `tech/home/how-noise-cancelling-works/#ch7` |
| 被动隔音，以及为什么还听得见人声 / Passive isolation, and why voices still get through | `tech/home/how-noise-cancelling-works/#ch8` |
| 通透模式 / Transparency mode | `tech/home/how-noise-cancelling-works/#ch9` |
| 降噪的前沿：更早听到、适应每个人、挑着消 / The noise-cancelling frontier: hear earlier, fit each wearer, choose what to remove | `tech/home/how-noise-cancelling-works/#ch11` |

### X 光、CT、B 超和核磁是怎么看见身体里面的 / How X-rays, CT, Ultrasound and MRI See Inside the Body

`tech/medical/how-we-see-inside-the-body/` · essay

| 概念 | 深链 |
| --- | --- |
| X 光衰减：骨头为什么是白的 / X-ray attenuation: why bone shows up white | `tech/medical/how-we-see-inside-the-body/#ch1` |
| CT：从投影重建断面（拉东变换与滤波反投影） / CT: rebuilding a slice from projections (Radon transform and filtered back-projection) | `tech/medical/how-we-see-inside-the-body/#ch2` |
| B 超：回声时间、声阻抗和多普勒 / Ultrasound: echo timing, acoustic impedance and Doppler | `tech/medical/how-we-see-inside-the-body/#ch3` |
| 核磁共振成像：进动、T1/T2 和 k 空间 / MRI: precession, T1/T2 and k-space | `tech/medical/how-we-see-inside-the-body/#ch5` |
| 辐射剂量：毫希沃特、本底和各种检查 / Radiation dose: millisieverts, background and common scans | `tech/medical/how-we-see-inside-the-body/#ch9` |
| 医学影像的前沿：光子计数 CT、全身 PET、便携和超高场核磁 / The medical imaging frontier: photon-counting CT, total-body PET, portable and ultra-high-field MRI | `tech/medical/how-we-see-inside-the-body/#ch10` |

### 北斗和 GPS 的定位原理，为什么在高楼间会漂移 / How Does GPS Work, and Why Does It Fail Between Tall Buildings?

`tech/networks/how-gps-finds-you/` · essay

| 概念 | 深链 |
| --- | --- |
| 扩频码与相关接收 / Spreading codes and correlation | `tech/networks/how-gps-finds-you/#ch3` |
| 卫星几何与误差放大 / Satellite geometry and error magnification | `tech/networks/how-gps-finds-you/#ch4` |
| 电离层延迟与双频改正 / Ionospheric delay and dual-frequency correction | `tech/networks/how-gps-finds-you/#ch5` |
| 多径与城市峡谷 / Multipath and urban canyons | `tech/networks/how-gps-finds-you/#ch6` |
| 载波相位与厘米级定位 / Carrier phase and centimetre positioning | `tech/networks/how-gps-finds-you/#ch10` |
| 室内定位与多源融合 / Indoor positioning and combined clues | `tech/networks/how-gps-finds-you/#ch8` |
| 卫星导航前沿（2026） / The satellite navigation frontier (2026) | `tech/networks/how-gps-finds-you/#ch10` |

### 一根线到底能传多少信息 / How Much a Wire Can Carry

`tech/networks/how-much-a-wire-can-carry/` · essay

| 概念 | 深链 |
| --- | --- |
| 压缩的底：哈夫曼与算术编码 / The floor of compression: Huffman and arithmetic coding | `tech/networks/how-much-a-wire-can-carry/#ch2` |
| 压缩就是预测 / Compression is prediction | `tech/networks/how-much-a-wire-can-carry/#ch3` |
| 噪声信道与容量 / Noisy channels and capacity | `tech/networks/how-much-a-wire-can-carry/#ch4` |
| 香农–哈特利公式：带宽和信噪比 / Shannon–Hartley: bandwidth and signal-to-noise ratio | `tech/networks/how-much-a-wire-can-carry/#ch5` |
| 信道编码定理与 −1.59 dB / The noisy-channel coding theorem and −1.59 dB | `tech/networks/how-much-a-wire-can-carry/#ch6` |
| 里德–所罗门码 / Reed–Solomon codes | `tech/networks/how-much-a-wire-can-carry/#ch8` |
| LDPC 码与置信传播 / LDPC codes and belief propagation | `tech/networks/how-much-a-wire-can-carry/#ch9` |
| 极化码 / Polar codes | `tech/networks/how-much-a-wire-can-carry/#ch10` |
| QAM 调制与自适应编码 / QAM and adaptive modulation | `tech/networks/how-much-a-wire-can-carry/#ch11` |
| 多天线 MIMO 的容量 / MIMO capacity | `tech/networks/how-much-a-wire-can-carry/#ch12` |
| 离极限还有多远：光纤、5G、6G / How close to the limit: fibre, 5G and 6G | `tech/networks/how-much-a-wire-can-carry/#ch13` |

### 芯片为什么越来越难做 / Why Chips Are Getting Harder to Make

`tech/semiconductors/why-chips-are-hard/` · essay

| 概念 | 深链 |
| --- | --- |
| 掺杂与载流子 / Doping and carriers | `tech/semiconductors/why-chips-are-hard/#ch1` |
| pn 结与二极管 / The pn junction and diode | `tech/semiconductors/why-chips-are-hard/#ch2` |
| MOSFET 与亚阈值摆幅 / MOSFET and subthreshold swing | `tech/semiconductors/why-chips-are-hard/#ch3` |
| 登纳德缩放的终结 / The end of Dennard scaling | `tech/semiconductors/why-chips-are-hard/#ch4` |
| 光刻分辨率 / Lithographic resolution | `tech/semiconductors/why-chips-are-hard/#ch5` |
| EUV 光刻 / EUV lithography | `tech/semiconductors/why-chips-are-hard/#ch6` |
| 工艺节点与晶体管密度 / Process nodes and transistor density | `tech/semiconductors/why-chips-are-hard/#ch7` |
| FinFET、全环绕栅极与 CFET / FinFET, gate-all-around and CFET | `tech/semiconductors/why-chips-are-hard/#ch8` |
| 导线电阻与 RC 延迟 / Wire resistance and RC delay | `tech/semiconductors/why-chips-are-hard/#ch9` |
| 良率与晶圆成本 / Yield and wafer cost | `tech/semiconductors/why-chips-are-hard/#ch10` |
| 半导体前沿（2026） / Semiconductor frontier (2026) | `tech/semiconductors/why-chips-are-hard/#ch11` |

### 发动机和电动机的工作原理：油车和电车差在哪 / How Car Engines and Electric Motors Work: Gas vs Electric

`tech/vehicles/how-an-engine-moves-a-car/` · essay

| 概念 | 深链 |
| --- | --- |
| 奥托循环与压缩比 / The Otto cycle and compression ratio | `tech/vehicles/how-an-engine-moves-a-car/#ch2` |
| 扭矩、功率与变速箱 / Torque, power and the gearbox | `tech/vehicles/how-an-engine-moves-a-car/#ch4` |
| 电动机怎么产生扭矩 / How an electric motor makes torque | `tech/vehicles/how-an-engine-moves-a-car/#ch5` |
| 汽车每一百公里的能量账 / Where a car's energy goes over 100 km | `tech/vehicles/how-an-engine-moves-a-car/#ch6` |
| 动能回收与高速风阻 / Regenerative braking and motorway drag | `tech/vehicles/how-an-engine-moves-a-car/#ch7` |
| 从油井到车轮：电车和电网 / Well-to-wheel emissions and the grid | `tech/vehicles/how-an-engine-moves-a-car/#ch8` |
| 汽车动力的前沿（2026） / The frontier of car powertrains (2026) | `tech/vehicles/how-an-engine-moves-a-car/#ch10` |

### 自来水是怎么来的，能直接喝吗 / How Water Treatment and Water Towers Work: From River to Tap

`tech/water/how-tap-water-reaches-you/` · essay

| 概念 | 深链 |
| --- | --- |
| 混凝与絮凝：让细粒抱成团 / Coagulation and flocculation: making fine grains clump | `tech/water/how-tap-water-reaches-you/#ch2` |
| 斯托克斯沉降：越小沉得越慢 / Stokes settling: smaller sinks far more slowly | `tech/water/how-tap-water-reaches-you/#ch2` |
| 消毒的 CT 值：浓度乘以时间 / CT value: disinfection is concentration times time | `tech/water/how-tap-water-reaches-you/#ch4` |
| 余氯：自来水为什么有氯味 / Chlorine residual: why tap water smells | `tech/water/how-tap-water-reaches-you/#ch5` |
| 水塔与水头：水面多高，压力多大 / Water towers and head: height sets the pressure | `tech/water/how-tap-water-reaches-you/#ch6` |
| 管网漏损与水锤 / Leaking mains and water hammer | `tech/water/how-tap-water-reaches-you/#ch7` |
| 饮用水的前沿（2026） / The frontier of drinking water (2026) | `tech/water/how-tap-water-reaches-you/#ch10` |

### 污水处理的流程和化粪池原理：马桶冲下去的水去哪了 / How Sewage Treatment and Septic Tanks Work: Where the Water Goes After You Flush

`tech/water/where-wastewater-goes/` · essay

| 概念 | 深链 |
| --- | --- |
| 存水弯与下水道坡度 / Traps and sewer slopes | `tech/water/where-wastewater-goes/#ch2` |
| 活性污泥：养一池细菌吃污水 / Activated sludge: bacteria that eat sewage | `tech/water/where-wastewater-goes/#ch5` |
| 除氮除磷与富营养化 / Removing nitrogen and phosphorus: eutrophication | `tech/water/where-wastewater-goes/#ch6` |
| 河流的氧垂曲线与生化需氧量 / The oxygen sag and biochemical oxygen demand | `tech/water/where-wastewater-goes/#ch7` |
| 化粪池原理与安全的厕所 / Septic tanks and safe sanitation | `tech/water/where-wastewater-goes/#ch9` |
| 湿巾能冲马桶吗：哪些东西不能冲 / What not to flush: wet wipes, grease and medicines | `tech/water/where-wastewater-goes/#ch11` |
| 污水的前沿（2026） / The frontier of wastewater (2026) | `tech/water/where-wastewater-goes/#ch10` |

<!-- /GENERATED:registry-concepts -->


<!-- leetcode-727-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Latest start per progress level | `leetcode/727/#step2` | Two partial matches with the same progress differ only in start; the later start dominates forever. |
| Top-down slot promotion | `leetcode/727/#step3` | Reading one letter promotes latest[k-1] to latest[k] for k from m down to 1 so a letter is used once. |

<!-- /leetcode-727-campaign -->


<!-- leetcode-759-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Free for everyone means outside the union | `leetcode/759/#step2` | Employee labels can be erased; only the union of all busy intervals and its interior holes matter. |
| Furthest end (reach) sweep | `leetcode/759/#step3` | Sorted by start, a gap exists exactly when the next start exceeds the furthest end seen so far. |

<!-- /leetcode-759-campaign -->


<!-- leetcode-772-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Open term for precedence | `leetcode/772/#step2` | Keep total of finished terms plus one signed open term; + and - close it, * and / extend it. |
| Parking the outer level on a stack | `leetcode/772/#step3` | A parenthesis is one number to its outer level; park (total, term, op) at ( and hand the value back at ). |

<!-- /leetcode-772-campaign -->


<!-- leetcode-774-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Even spacing inside a gap | `leetcode/774/#step0` | c new stations in a gap of length g give a best longest piece of g/(c+1), so only counts per gap matter. |
| Feasibility count need(D) | `leetcode/774/#step2` | A gap of length g needs ceil(g/D) - 1 stations; the total only rises as D shrinks, so the yes/no answer flips once. |
| Binary search on a real-valued answer | `leetcode/774/#step3` | Keep lo impossible and hi achievable, halve until hi - lo <= 1e-6, and return hi within the accepted tolerance. |

<!-- /leetcode-774-campaign -->


<!-- leetcode-1063-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Valid run ends at the first smaller element | `leetcode/1063/#step2` | Start i is valid exactly for ends before the first element smaller than nums[i]. |
| Alive starts as a monotonic stack | `leetcode/1063/#step3` | Pop strictly larger tops, push the new start, and add the stack size; ties stay alive. |

<!-- /leetcode-1063-campaign -->


<!-- leetcode-1067-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Prefix difference f(high) - f(low - 1) | `leetcode/1067/#step1` | Counting over low..high reduces to counting over 1..n twice. |
| Per-place cycle formula | `leetcode/1067/#step2` | At place p the digit cycles every 10p numbers: left*p complete blocks plus p, right+1 or 0 from the last block. |
| No leading zeros for d = 0 | `leetcode/1067/#step3` | A zero needs a nonzero digit to its left: use (left - 1)*p and stop when left = 0. |

<!-- /leetcode-1067-campaign -->


<!-- leetcode-1088-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Complement split of turnable numbers | `leetcode/1088/#step3` | Every turnable number is either unchanged by turning or confusing, so confusing = turnable − unchanged. |
| Counting below n by first differing digit | `leetcode/1088/#step4` | Group same-length numbers below n by the first position where they drop below n; stop at a digit that cannot turn. |
| Building strobogrammatic numbers from both ends | `leetcode/1088/#step5` | Choose turning pairs from the outside in, with a middle digit of 0, 1 or 8 for odd lengths. |

<!-- /leetcode-1088-campaign -->


<!-- leetcode-1097-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| One row per player | `leetcode/1097/#step3` | Only the install row and the next-day row matter, so GROUP BY player_id with MIN(event_date) first. |
| LEFT JOIN keeps the denominator | `leetcode/1097/#step4` | Unmatched installers stay as NULL rows, so COUNT(*) counts installs and COUNT(column) counts returns. |

<!-- /leetcode-1097-campaign -->


<!-- leetcode-1121-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Repeats force many sequences | `leetcode/1121/#step3` | A value appearing f times needs f different strictly increasing sequences, so f × k ≤ n is necessary. |
| Round-robin dealing | `leetcode/1121/#step4` | Dealing the sorted array into f piles keeps equal values apart and gives every pile at least floor(n/f) ≥ k numbers. |

<!-- /leetcode-1121-campaign -->


<!-- leetcode-1127-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Group by person-day before labelling | `leetcode/1127/#step3` | A label such as both is a property of all of one user's rows on one day, so group by date and user first. |
| Output grid with LEFT JOIN for zero rows | `leetcode/1127/#step4` | Build every date x label cell first, LEFT JOIN the data, and count a column so empty cells give 0. |

<!-- /leetcode-1127-campaign -->


<!-- leetcode-1153-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Letters move as a block | `leetcode/1153/#step3` | Positions sharing a letter can never be split, so the letter map must be a function. |
| Breaking a cycle with a spare letter | `leetcode/1153/#step4` | Park one letter of a cycle on an unused letter, then run the chain from its end. |
| Why the 26-letter limit matters | `leetcode/1153/#step5` | If str2 uses all 26 letters no spare can exist and the first conversion loses a letter for good. |

<!-- /leetcode-1153-campaign -->


<!-- leetcode-1183-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Residue classes of a sliding window | `leetcode/1183/#step3` | Every s×s window contains exactly one cell with each (row mod s, column mod s), so filling a whole class costs one per window. |
| Counting a residue class | `leetcode/1183/#step4` | Class (a, b) has ceil((height − a) / s) · ceil((width − b) / s) cells; take the k largest. |
| Averaging over windows as an upper bound | `leetcode/1183/#step5` | A weighted random window covers each cell with probability 1 / its class size, which caps every valid grid at the top-k sum. |

<!-- /leetcode-1183-campaign -->


<!-- leetcode-1159-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Per-seller ranking | `leetcode/1159/#step2` | ROW_NUMBER() OVER (PARTITION BY seller_id ORDER BY order_date) turns “second sale” into sale_rank = 2. |
| Preserving missing matches | `leetcode/1159/#step3` | Start from Users with a LEFT JOIN and put sale_rank = 2 in ON, so users without a second sale stay as no. |

<!-- /leetcode-1159-campaign -->


<!-- leetcode-1168-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Virtual water source | `leetcode/1168/#step2` | A well at house i is an edge from source 0 to i, so every house must connect to 0. |
| Kruskal with union-find | `leetcode/1168/#step3` | Take edges cheapest first and skip any whose ends are already in one group. |

<!-- /leetcode-1168-campaign -->


<!-- leetcode-1192-campaign -->

| Concept | Deep link | What the step teaches |
| --- | --- | --- |
| Back edges close loops | `leetcode/1192/#step2` | In an undirected DFS every non-tree edge leads to an ancestor and covers the tree path it bypasses. |
| Low-link bridge test | `leetcode/1192/#step3` | Tree edge p–c is critical exactly when low[c] > tin[p]. |

<!-- /leetcode-1192-campaign -->

<!-- how-hybrid-attention-remembers -->

| Concept | Deep link | What the chapter teaches |
| --- | --- | --- |
| KV Cache vs fixed state | `computing/ml/how-hybrid-attention-remembers/#ch1` | Standard O(L) KV cache ledger vs O(1) recurrent state in a 32-layer 9B hybrid. |
| Linear attention associativity | `computing/ml/how-hybrid-attention-remembers/#ch2` | Regrouping (QK^T)V into Q(K^T V) after removing softmax. |
| Fast-weight rank capacity | `computing/ml/how-hybrid-attention-remembers/#ch3` | Orthogonal key capacity ceiling d and interference when pure addition overwrites keys. |
| Delta rule memory overwrite | `computing/ml/how-hybrid-attention-remembers/#ch4` | Reading S_{t-1}k_t and writing only the residual to erase before writing. |
| Gated DeltaNet forgetting | `computing/ml/how-hybrid-attention-remembers/#ch5` | Combining Mamba-2 global decay α_t with targeted delta erasure. |
| Chunkwise SSD parallelism | `computing/ml/how-hybrid-attention-remembers/#ch6` | Turning serial recurrence into intra-chunk C×C matmuls plus chunk-boundary scans. |
| 3:1 hybrid exact recall | `computing/ml/how-hybrid-attention-remembers/#ch7` | Why 25% full-attention anchors restore needle-in-a-haystack lookup while cutting 75% KV. |
| Bandwidth-bound decode roofline | `computing/ml/how-hybrid-attention-remembers/#ch8` | How KV traffic reduction translates directly into local tokens/s speedup. |

<!-- /how-hybrid-attention-remembers -->

<!-- why-compute-waits-for-memory -->

| Concept | Deep link | What the chapter teaches |
| --- | --- | --- |
| Pipeline stalls from memory latency | `computing/systems/why-compute-waits-for-memory/#ch1` | 5-stage RISC pipeline stalls (95.2% waiting on a 200-cycle DRAM miss vs 9.1% on L1 hit). |
| Memory latency hierarchy & cache walk | `computing/systems/why-compute-waits-for-memory/#ch2` | L1–SSD human-time ladder and real LRU set-associative cache showing 8× traffic gap (row vs col). |
| Loop tiling & temporal locality | `computing/systems/why-compute-waits-for-memory/#ch3` | 24×24 matmul cache simulator: B=8 tiling cuts slow traffic 7.6× while B=12 thrashes capacity. |
| The memory wall & Little's Law | `computing/systems/why-compute-waits-for-memory/#ch4` | 2% miss rate cuts compute to 40%; saturating 3,350 GB/s at 80 ns needs 2,094 in-flight requests. |
| Multicore scaling, Amdahl & bus cap | `computing/systems/why-compute-waits-for-memory/#ch5` | Post-Dennard multicore hits Amdahl's serial tail and shared 192 GB/s bus saturation at 16×. |
| GPU throughput & systolic arrays | `computing/systems/why-compute-waits-for-memory/#ch6` | Warp concurrency hides latency and weight-stationary systolic arrays scale linear-layer intensity. |
| The Roofline model | `computing/systems/why-compute-waits-for-memory/#ch7` | Attainable performance min(π, β×I) and ridge point I* across CPU, H100, B200, and TPU v7. |
| LLM inference memory bottleneck | `computing/systems/why-compute-waits-for-memory/#ch8` | Autoregressive decode (~1.05 FLOP/B at B=1), INT4 speedup, and KV cache capacity/bandwidth limits. |
| Data movement energy & HBM | `computing/systems/why-compute-waits-for-memory/#ch9` | Horowitz 45nm energy bill (99.5% DRAM move vs 1.5 pJ MAC) and HBM3e/NVLink/PCIe/Ethernet ladder. |
| HBM4 & 2026 frontier | `computing/systems/why-compute-waits-for-memory/#ch10` | 2048-bit HBM4 (JESD270-4), co-packaged optics, CXL pooling, and open thermal/yield/PIM limits. |
| Four diagnostic questions | `computing/systems/why-compute-waits-for-memory/#ch11` | Practical checklist: stride locality, arithmetic intensity vs I*, concurrency, off-chip boundaries. |

<!-- /why-compute-waits-for-memory -->

<!-- how-an-economy-is-measured -->

| Concept | Deep link | What the chapter teaches |
| --- | --- | --- |
| GDP three ways & value added | `economics/macro/how-an-economy-is-measured/#ch1` | Production, expenditure, and income identities; subtracting imports cancels out; production boundary. |
| Nominal vs real & chained Fisher | `economics/macro/how-an-economy-is-measured/#ch2` | Separating price and quantity with Laspeyres, Paasche, chained Fisher, substitution bias, and deflator vs CPI. |
| CPI weights, OER & hedonics | `economics/macro/how-an-economy-is-measured/#ch3` | Personal basket drift, owners' equivalent rent, hedonic quality adjustments, core inflation, and Boskin (1996). |
| Growth traps & ALFRED revisions | `economics/macro/how-an-economy-is-measured/#ch4` | q/q SAAR vs y/y, base-effect echoes, 2×4 seasonal adjustment, and historical ALFRED GDP vintages. |
| PPP, Balassa–Samuelson & Gini | `economics/macro/how-an-economy-is-measured/#ch5` | Non-tradable prices driving PPP gaps and Lorenz curves splitting mean GDP per capita from median income. |
| U-3 vs U-6, Beveridge & Okun | `economics/macro/how-an-economy-is-measured/#ch6` | Discouraged exits distorting U-3, participation rates, 2001–2026 Beveridge curve, and shifting Okun slopes. |
| Business cycles & Sahm rule | `economics/macro/how-an-economy-is-measured/#ch7` | NBER vs two-quarter myths, all 11 Sahm rule triggers (1960–2026), and CBO potential output revisions. |
| Solow growth accounting & TFP | `economics/macro/how-an-economy-is-measured/#ch8` | Postwar US growth (1960–2023) decomposed into capital, hours, PWT human capital, and TFP residual. |
| Beyond GDP boundaries | `economics/macro/how-an-economy-is-measured/#ch9` | Unpaid household production (~23–26%), depreciation (NDP), disaster reconstruction paradox, and externalities. |
| GDP-B, 2025 SNA & nowcasting | `economics/macro/how-an-economy-is-measured/#ch10` | Zero-price digital goods, March 2025 SNA standard, survey nonresponse error, and real-time nowcasting. |

<!-- /how-an-economy-is-measured -->
