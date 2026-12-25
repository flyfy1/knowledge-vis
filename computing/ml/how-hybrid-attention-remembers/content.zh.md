---
lang: zh
---

::: strings
meta.desc: 为什么标准大模型读得越长，内存账单就按长度线性变厚？从 KV Cache、矩阵结合律、快权重容量上限、Delta 擦写规则、Gated DeltaNet 遗忘门到 3:1 混合注意力与屋顶线吞吐，用九个可动手模型一路讲透。
meta.title: 混合注意力是怎么“记住”长文的
nav.back: ← 知识索引
nav.lang: 切换语言
:::

::: prose hero
计算与智能 · 长文深讲 {#hero.kicker .kicker tag=div i18n=text}
:::

# 混合注意力是怎么“记住”长文的 {#hero.title}

::: prose hero-2
为什么同样 90 亿参数的本地模型，读 64K 上下文时内存能省掉近四分之三 {#hero.sub .sub}

你让一个大模型读几万字的资料，传统注意力模型必须把每一个过去 token 的「键（Key）」和「值（Value）」向量全部原样存进显存——上下文翻倍，账单就翻倍。 {#hero.lead .lead}

**这一篇只回答一个问题：**为什么全注意力模型的内存会随阅读长度线性膨胀，而混合注意力模型是怎么用一块固定大小的矩阵“记住”长文、又把最要命的精确回忆留给少数几层的？ {#hero.question .lead}

**写法说明：**正文不靠打比方糊弄因果。下面每一章都配有一个在浏览器里真实运行的数学或硬件模型，正文里出现的每一个数字都由 <code>models.js</code> 现场算出并经测试核对。最后一章的前沿进展标注了截至 2026 年 11 月的出处，并明确区分「已确立的数学」「已演示的系统」与「尚未定论的争论」。 {#hero.note .note}
:::

::: strings
toc.title: 九步阶梯
ch1.title: 记下每一页，还是只留一张笔记
ch2.title: 矩阵乘法换个顺序：线性注意力的数学把戏
ch3.title: 为什么纯加法会“写满糊掉”：快权重与容量天花板
ch4.title: 先擦再写：Delta 规则是怎么改写记忆的
ch5.title: 再加一把遗忘闸：Mamba-2 的衰减门与 Gated DeltaNet
ch6.title: 训练时怎么不一步步等：分块并行与矩阵对偶
ch7.title: 为什么不能全用线性层：大海捞针与 3:1 混合
ch8.title: 屋顶线视角：为什么混合注意力在本地机器上飞快
ch9.title: 前沿在哪（2026 年 11 月），以及看懂新模型的四个问题
:::

::: prose ch1
标准 Softmax 注意力必须为过去每一个 token 保留完整的键（Key）和值（Value），上下文内存按长度 *O(L)* 线性增长；混合注意力只让少数层保留这套全量账本，其余层改用大小恒为 *O(1)* 的状态矩阵。 {#ch1.law .law}

要看懂混合注意力，得先算清传统大模型的内存账本。在标准注意力机制（见 <a href="../attention-mechanism/#step0">注意力机制 · 每个词决定看谁</a>的「查询与键」一节）里，模型每读进一个 **token**（词元，模型读写文本的最小切分单位），每一层都要算出它的**键向量 K**（相当于检索标签）和**值向量 V**（相当于携带的内容），并把它们追加到缓存里——这就是 **KV Cache**（键值缓存）。生成下一个词时，新词再去和前面所有 K、V 逐一核对。 {#ch1.p1}

这意味着上下文长度 *L* 每翻一倍，KV Cache 就实打实地厚一倍。以一个 32 层、90 亿参数、采用 Q4_K_M 权重量化的本地模型为例（权重约 5.2 GB，若附带多模态视觉投影共约 6.1 GB）：在 <code>Q8_0</code> KV 精度下，如果 32 层全部做全注意力，64K（<code>65,536</code>）上下文光 KV Cache 就要吃掉 **{ch1FullKvMiB} MiB**；长度推到 256K 时会直接冲到 **{ch1Full256KvGiB} GiB**。而按 **3:1 混合**（仅 8 层保留全注意力，其余 24 层改用固定大小的状态矩阵）时，64K 下的 KV Cache 骤降到 **{ch1HybKvMiB} MiB**（节省 **{ch1KvSavingsPct}%**），24 层循环状态合起来只有恒定的 **{ch1HybRecMiB} MiB**——整套序列状态一共 **{ch1HybTotalSeqMiB} MiB**，256K 时也只有 **{ch1Hyb256SeqGiB} GiB**。 {#ch1.p2}
:::

::: prose ch1-2
### 模型 1 · 32 层 9B 本地模型的 24 GB 内存账本 {#ch1.labTitle}

操作：点击架构预设与 KV 精度，拖动上下文长度和并发槽位滑杆（保持其余项不变），观察柱状图高度与红色 24 GB 物理内存红线。横轴为对比架构，纵轴为总内存（GiB）。 {#ch1.how .how i18n=text}
:::

::: strings
ch1.cvAria: 对比全注意力、3:1 混合、7:1 混合与纯线性架构在 24 GB 内存机器上的占用柱状图
ch1.legFull: 全注意力层 KV Cache（随 L 增长）
ch1.legHybrid: 权重 + 计算缓冲 + 系统基线
ch1.legLinear: 循环状态矩阵（恒定 O(1)）
ch1.archLbl: 架构比例
ch1.archFull: 纯全注意力 (32/32)
ch1.archH31: 3:1 混合 (8/32)
ch1.archH71: 7:1 混合 (4/32)
ch1.archLin: 纯线性 (0/32)
ch1.precLbl: KV 精度
ch1.ctxLbl: 上下文长度 L
ch1.slotsLbl: 并发槽位 np
ch1.rKv: KV Cache 占用
ch1.rRec: 循环状态占用
ch1.rSys: 整机预估总内存
ch1.rSave: 相对纯全注意力 KV 节省
:::

::: prose ch1-3
把并发槽位 <code>np</code> 拉到 <code>2</code> 就能看见混合架构的另一层红利：3:1 混合在 64K 下的双槽位序列状态总共只要 **{ch1Hyb2SeqMiB} MiB**。只保留 1/4 全注意力层，究竟靠什么替代掉剩下 3/4 层的 KV Cache？秘密就藏在下一步的矩阵乘法顺序里。 {#ch1.p3}

模型边界：此处按已测得的 llama.cpp <code>Q8_0</code>（2,176 字节/token/层）与 <code>FP16</code>（4,096 字节/token/层）口径计算，系统与桌面常驻基线固定为 7.5 GiB；真实机器会随浏览器标签页和操作系统缓存上下浮动。 {#ch1.limit .take}
:::

::: strings
ch1.say: 在 <em>{archName}</em>、<code>{prec}</code>、<code>{ctx}</code> 上下文与 <code>{slots}</code> 路并发下：KV Cache 占 <em>{kv}</em>，循环状态占 <em>{rec}</em>，整机总计约 <em>{sys}</em>（{ramState}）。
ch1.sayOk: 仍在 24 GB 内存安全区内，余量约 {headroom}
ch1.sayWarn: 已超出 24 GB 内存 {over}，将触发 SSD Swap 换页！
:::

::: prose ch2
一旦拿掉指数归一化 Softmax，原本必须先算 <em>(Q K<sup>T</sup>)</em> 再乘 *V* 的全对全注意力，就可以靠矩阵结合律改写成先算 <em>(K<sup>T</sup> V)</em> 再被 *Q* 读出——历史不再存成一张拉长的表，而是累加进一个 *d × d* 矩阵。 {#ch2.law .law}

回顾传统注意力（<a href="../attention-mechanism/#step2">注意力权重与 Softmax 归一化</a>）：给定查询矩阵 **Q**、键矩阵 **K** 和值矩阵 **V**（每个向量维度为 *d*，句子长为 *L*），标准公式先计算每一对词之间的点积并做指数归一化 <code>softmax(Q K<sup>T</sup>)</code>。因为 <code>exp(·)</code> 是非线性函数，你必须先把 *L × L* 的注意力分数表全部算出来，才能去加权求 *V*——这就是为什么计算量随长度呈 <em>O(L<sup>2</sup> d)</em> 平方爆炸，且必须保留所有历史 K 和 V。 {#ch2.p1}
:::

::: strings
ch2.eq: "标准：(Q K^T) V  → 先算 L×L 关系表，复杂度 O(L^2 d)\n线性：φ(Q) (φ(K)^T V) → 先把 K^T V 累加进 d×d 状态矩阵 S_t = S_{t-1} + φ(k_t) v_t^T，复杂度 O(L d^2)"
:::

::: prose ch2-2
2020 年 Katharopoulos 等人指出：如果把 <code>softmax</code> 里的指数相似度，替换成某种非负特征映射 <code>φ(x)</code>（例如本页实验里使用的 <code>elu(x) + 1</code>）的点积 <code>φ(q) · φ(k)</code>，整个注意力计算就只剩线性加法与乘法。依据最基础的**矩阵乘法结合律** <code>(A B) C = A (B C)</code>，我们可以把括号从左边挪到右边：不再先算 *L × L*，而是每来一个词 *t*，就把外积 <code>φ(k_t) v_t<sup>T</sup></code> 累加进一块大小固定为 *d × d* 的状态矩阵 <strong>S<sub>t</sub></strong>（以及归一化分母向量 <strong>z<sub>t</sub></strong>）。 {#ch2.p2}
:::

::: prose ch2-3
### 模型 2 · 代数等价验证与 FLOPs 剪刀差（L=16, d=4 实算） {#ch2.labTitle}

操作：拖动「当前处理位置 t」或点击播放，观察左侧 4×4 状态矩阵 S_t 逐词累积的过程；再拖动「对比序列长度 L」，看右侧对数坐标下 O(L²d) 与 O(Ld²) 的算力差距（d=128）。 {#ch2.how .how i18n=text}
:::

::: strings
ch2.cvAria: 左侧展示 4×4 状态矩阵 S_t 随时间步累积，右侧展示不同长度 L 下二次方注意力与线性注意力的浮点运算量对比
ch2.stepLbl: 当前词位置 t
ch2.lenLbl: 对比长度 L (d=128)
btn.play: 播放 / 暂停
btn.reset: 重置
ch2.rDiff: 两条路径最大输出误差
ch2.rQuad: 全注意力 FLOPs
ch2.rLin: 线性注意力 FLOPs
ch2.rRatio: 算力节省倍数
:::

::: prose ch2-4
在本页 16 步、4 维的真实数值验证中，两种算出的输出矩阵最大差值仅为 **{ch2MaxDiff}**（双精度浮点舍入极限，数学上完全相等）；而在头维度 <code>d = 128</code>、长度 <code>L = 16,384</code> 时，单头注意力矩阵乘法的浮点计算量直接差了 **{ch2FlopRatio} 倍**。既然数学上这么干净，为什么大家不立刻把所有大模型都换成这种纯加法线性注意力？ {#ch2.p3}

模型边界：此处展示带因果掩码（只看过去词）的无衰减线性注意力及单头 <code>2 L² d</code> 与 <code>2 L d²</code> 矩阵乘对比；真实模型中还会包含投影层与 MLP 的 <code>O(L d²)</code> 开销。 {#ch2.limit .take}
:::

::: strings
ch2.say: 在第 <code>t = {t}/16</code> 步，因果递归路径 <code>Q(K<sup>T</sup>V)</code> 与全对全路径 <code>(QK<sup>T</sup>)V</code> 的最大逐元素误差为 <em>{diff}</em>（纯浮点舍入级等价）。当长度拉到 <code>L = {fLen}</code>、头维度 <code>d = 128</code> 时，线性注意力的计算量比二次方注意力少 <em>{ratio}×</em>。
:::

::: prose ch3
把 <em>v<sub>t</sub> k<sub>t</sub><sup>T</sup></em> 不断加进 *d × d* 矩阵，本质上是在写一块「快权重（Fast Weight）」联想存储器；但 *d* 维空间里最多只能塞下 *d* 个互不干扰的正交键——写入次数一超过 *d*，或对同一个键改写新值，旧记忆就会和新闻糊在一起。 {#ch3.law .law}

要看清纯加法线性注意力的死穴，得换一副眼镜看矩阵 **S**。2021 年 Schlag、Irie 与 Schmidhuber 在论文中证明：线性 Transformer 本质上等价于早期神经网络里的**快权重编程器（Fast Weight Programmer）**。你可以把普通的模型权重看作训练时慢慢学会的「慢权重」，而状态矩阵 <strong>S<sub>t</sub></strong> 则是在阅读当前这篇长文的过程中，临时把「键向量 *k* → 值向量 *v*」的对应关系写进去的「快权重记事本」（向量相似性基础见 <a href="../embeddings/#step1">词向量 · 把词摆成地图</a>）。 {#ch3.p1}

当你后来拿一个查询向量 <em>q = k<sub>i</sub></em> 去乘这个矩阵时：<code>S k<sub>i</sub> = (Σ<sub>j</sub> v<sub>j</sub> k<sub>j</sub><sup>T</sup>) k<sub>i</sub> = v<sub>i</sub> (k<sub>i</sub>·k<sub>i</sub>) + Σ<sub>j≠i</sub> v<sub>j</sub> (k<sub>j</sub>·k<sub>i</sub>)</code>。注意看后面那一项串扰项：只要所有键互相垂直（正交）且数量不超过维度 *d*，后面那一项就是 0，你能完美读出 <em>v<sub>i</sub></em>；但一旦写入的键值对数量 *M* 超过了维度 *d*，或者你想把「Alice 住在巴黎」改成「Alice 搬到了东京」（对同一个键 <em>k<sub>0</sub></em> 写两次），纯加法 <code>S + v<sub>new</sub> k<sub>0</sub><sup>T</sup></code> 只会把新旧两个值叠在一起，变成 <code>v<sub>old</sub> + v<sub>new</sub></code>，谁也读不清楚。 {#ch3.p2}
:::

::: prose ch3-2
### 模型 3 · d×d 快权重记事本的写入容量与串扰实验 {#ch3.labTitle}

操作：切换矩阵维度 d（4 / 8 / 16），拖动写入的键值对总数 M，观察曲线在跨过红色虚线 M = d 后的崩塌；勾选「改写第 0 个键」，看纯加法面对值更新时的表现。横轴为写入条数，纵轴为读出向量与真值的余弦相似度（1.0 为完美回忆）。 {#ch3.how .how i18n=text}
:::

::: strings
ch3.cvAria: 展示快权重矩阵在不同维度 d 下随写入条数 M 增加，检索余弦相似度下降的曲线图
ch3.legAvg: 全部键平均回忆相似度
ch3.legFirst: 第 0 个键回忆相似度
ch3.legCap: 正交容量上限 M = d
ch3.dimLbl: 矩阵维度 d
ch3.writesLbl: 写入键值对数 M
ch3.overLbl: 末尾改写第 0 个键的新值
ch3.rLoad: 负载比 M / d
ch3.rCos: 平均回忆余弦相似度
ch3.rKey0: 第 0 键相似度
ch3.rMse: 平均重构均方误差
:::

::: prose ch3-3
在 <code>d = 8</code> 的实验里：写入 8 条不同键值时平均回忆余弦相似度还有 **{ch3Cos8}**，写到 24 条（3 倍超载）时就跌到 **{ch3Cos24}**；更致命的是如果在写入 8 条的末尾把第 0 个键改写成正交的新值，纯加法因为把旧值也留在了矩阵里，第 0 个键对新值的余弦相似度卡在 **{ch3OverwriteCos}**（新旧混成一团）。怎么才能像真正的内存一样“先擦掉旧值、再写新值”？ {#ch3.p3}

模型边界：此处使用单位长度的高斯随机向量模拟一般情况下的非完全正交键；在真实大模型中，模型会学习把键投影得尽量分散，但依然受制于头维度 *d* 的秩上限。 {#ch3.limit .take}
:::

::: strings
ch3.say: 在 <code>d = {dim}</code> 维快权重矩阵里写入 <code>M = {writes}</code> 条信息（负载比 <em>{load}</em>，{overMode}）：平均回忆相似度为 <em>{cos}</em>，第 0 个键为 <em>{k0}</em>。
ch3.sayDist: 全部为不同键
ch3.sayOver: 末尾强行改写了第 0 个键
:::

::: prose ch4
要精准修改一个旧键对应的值而不弄脏别的记忆，写入前必须先用当前矩阵读一遍这个键 <em>(S<sub>t-1</sub> k<sub>t</sub>)</em>，算出预测值和目标值之间的残差，只把这份差值写回去——这就是 Delta 规则。 {#ch4.law .law}

既然纯加法的毛病在于「不管矩阵里原来写过什么，闭着眼往上硬加」，那解法也很直接：**写之前先读一次**。先计算当前记忆对这个键会给出什么答案 <code>v̂<sub>t</sub> = S<sub>t-1</sub> k<sub>t</sub></code>，再看它和真正想记住的值 <code>v<sub>t</sub></code> 差多少，最后只把差值 <code>(v<sub>t</sub> - S<sub>t-1</sub> k<sub>t</sub>)</code> 乘上写入步长 <code>β<sub>t</sub></code> 写回矩阵。 {#ch4.p1}
:::

::: strings
ch4.eq: "纯加法：S_t = S_{t-1} + β_t v_t k_t^T\nDelta 规则：S_t = S_{t-1} + β_t (v_t - S_{t-1} k_t) k_t^T  =  S_{t-1} (I - β_t k_t k_t^T) + β_t v_t k_t^T"
:::

::: prose ch4-2
把括号展开就能看到它的几何本质：<code>S<sub>t-1</sub> (I - β<sub>t</sub> k<sub>t</sub> k<sub>t</sub><sup>T</sup>)</code> 是一次<strong>沿键向量 <em>k<sub>t</sub></em> 方向的投影擦除</strong>。当 <code>||k<sub>t</sub>|| = 1</code> 且 <code>β<sub>t</sub> = 1</code> 时，矩阵里沿着 <em>k<sub>t</sub></em> 方向的老内容会被恰好抹成零，再填入全新的 <em>v<sub>t</sub></em>——而与 <em>k<sub>t</sub></em> 垂直的其他记忆完全不受影响。这正是经典 Widrow–Hoff 学习率（1960）在快权重上的重生，也是 **DeltaNet** 的核心。 {#ch4.p2}
:::

::: prose ch4-3
### 模型 4 · 纯加法 vs Delta 规则的记忆更新对比（d=8, 16 步流） {#ch4.labTitle}

操作：切换「反复改写旧键（update）」与「全是新键（distinct）」，并拖动写入步长 β（观察 β=1.0 附近与过大 β>1.2 的区别）。横轴为写入步数，纵轴为当前有效键的检索均方误差 MSE（越低越好）。 {#ch4.how .how i18n=text}
:::

::: strings
ch4.cvAria: 对比纯加法与 Delta 规则在 16 步写入过程中的检索均方误差曲线
ch4.legDelta: Delta 规则 MSE（越低越准）
ch4.legAdd: 纯加法 MSE
ch4.modeLbl: 数据流模式
ch4.modeUpd: 反复改写旧键 (update)
ch4.modeDist: 连续写入新键 (distinct)
ch4.betaLbl: 写入步长 β
ch4.rDeltaCos: Delta 最终余弦相似度
ch4.rAddCos: 纯加法最终余弦相似度
ch4.rDeltaMse: Delta 最终误差 MSE
ch4.rAddMse: 纯加法最终误差 MSE
:::

::: prose ch4-4
在反复改写旧键（<code>β = 1.0</code>）的 16 步流里，纯加法把新旧值糊在一起，最终平均相似度掉到 **{ch4AddCos}**（MSE 达 **{ch4AddMse}**）；而 Delta 规则每遇到同一个键就先擦后写，把相似度稳在 **{ch4DeltaCos}**（MSE 仅 **{ch4DeltaMse}**，误差压低二十多倍）。但 Delta 规则还差一块拼图：如果整个话题彻底翻篇了，一大堆再也用不上的旧话题键一直留在矩阵里怎么办？ {#ch4.p3}

模型边界：如果步长 <code>β > 2 / ||k||²</code>，沿 *k* 方向的投影系数会变成负的并越放越大导致发散；真实网络里通常会用 Sigmoid 函数把 <code>β<sub>t</sub></code> 严格压在 <code>(0, 1)</code> 或 <code>(0, 2)</code> 之间。 {#ch4.limit .take}
:::

::: strings
ch4.say: 在 <code>{modeName}</code> 模式下（<code>β = {beta}</code>）：16 步后 Delta 规则的回忆相似度达到 <em>{dCos}</em>（误差 {dMse}），而纯加法只有 <em>{aCos}</em>（误差 {aMse}）。
:::

::: prose ch5
Delta 规则只会精确擦除“再一次出现的那个键”，对不再出现的话题却束手无策；在擦写之前再乘上一把全局衰减门 <em>α<sub>t</sub> ∈ (0, 1)</em>，就把 Mamba-2 的选择性遗忘与 Delta 规则的精准改写合二为一。 {#ch5.law .law}

想象你在读一本小说：前 12 步都在讲「主角在巴黎的公寓」，第 13 步突然换场到「五年后的东京办公室」。前 12 步那些再也不会出现的旧键如果继续占着矩阵的秩，就会持续和后面新话题的键产生轻微串扰。2024 年 **Mamba-2** 擅长的正是用每一步输入算出来的衰减门 <code>α<sub>t</sub> ∈ (0, 1)</code> 对整个状态做缩放 <code>α<sub>t</sub> S<sub>t-1</sub></code>——换句话说，一遇到话题切换就把 <code>α<sub>t</sub></code> 压低，瞬间把旧账本整体“淡出”。 {#ch5.p1}
:::

::: strings
ch5.eq: "Gated DeltaNet：S_t = α_t · S_{t-1} (I - β_t k_t k_t^T) + β_t v_t k_t^T\n  ① α_t 全局衰减门：清空过时上下文   ② (I - β_t k_t k_t^T) 投影擦除：精准覆写当前键"
:::

::: prose ch5-2
于是 Yang 等人在 ICLR 2025 提出的 **Gated DeltaNet**（也正是本机跑的 <code>qwen35</code> 架构采用的核心线性层）做了一件极其自然的事：把两把刀装在同一行公式里。既保留 <code>α<sub>t</sub></code> 来做全局记忆清扫，又保留 <code>(I - β<sub>t</sub> k_t k_t<sup>T</sup>)</code> 来做单个键的精准覆写。 {#ch5.p2}
:::

::: prose ch5-3
### 模型 5 · 话题切换 + 键更新下的三种更新律对比（24 步流） {#ch5.labTitle}

操作：保持或取消勾选「第 13 步话题切换时触发衰减门急降（α=0.15）」，并调节基础衰减率 α 与写入步长 β。上方曲线显示当前活跃话题的回忆准度（越高越好），下方虚线或读数显示旧话题残留能量（越低越干净）。 {#ch5.how .how i18n=text}
:::

::: strings
ch5.cvAria: 24 步序列中 Gated DeltaNet、纯 Delta 与纯衰减门在活跃话题回忆准度与旧话题残留能量上的对比图
ch5.legGD: Gated DeltaNet（精准改写 + 会遗忘）
ch5.legDelta: 纯 Delta（α=1，旧话题永远不散）
ch5.legDecay: 纯衰减门 Mamba 风（无差值擦除）
ch5.alphaLbl: 基础保持率 α
ch5.betaLbl: 写入步长 β
ch5.dipLbl: 第 13 步话题切换时触发遗忘脉冲 (α=0.15)
ch5.rGDActive: Gated DeltaNet 活跃准度
ch5.rDecayActive: 纯衰减门活跃准度
ch5.rGDStale: Gated DeltaNet 旧残留
ch5.rDeltaStale: 纯 Delta 旧残留
:::

::: prose ch5-4
在默认 24 步含话题切换和值覆写的测试里（<code>α = 0.96, β = 0.90</code>）：纯 Delta 的旧话题残留能量高达 **{ch5StaleDelta}**；没有投影擦除的纯衰减门因为改写旧键时混叠，活跃准度跌到 **{ch5ActiveCosDecay}**；而 **Gated DeltaNet** 同时拿到了 **{ch5ActiveCosGDelta}** 的活跃准度与更低的 **{ch5StaleGDelta}** 旧残留。下一个工程拷问来了：训练时有几万个词，难道要让 GPU 像循环神经网络一样一步步串行等算完吗？ {#ch5.p3}

模型边界：此处使用固定的分界脉冲演示门控效果；真实模型中 <code>α<sub>t</sub></code> 和 <code>β<sub>t</sub></code> 由当前词的隐藏向量经小线性层动态预测，每个注意力头独立拥有自己的门控值。 {#ch5.limit .take}
:::

::: strings
ch5.say: 第 24 步结束时：Gated DeltaNet 的当前话题回忆准度保持在 <em>{gda}</em>，同时把旧话题残留压到 <em>{gds}</em>；而纯 Delta 残留仍高达 <em>{dls}</em>，没有差值擦除的纯衰减门在旧键覆写后活跃准度掉到了 <em>{dca}</em>。
:::

::: prose ch6
循环公式表面上每一步都依赖上一步，但把长度 *L* 的句子切成每块 *C* 个词后，块内全部交互可以重写成一张 *C × C* 的密集矩阵乘法喂给 GPU 张量核，只有块边界上的状态需要串行传递——序列长度的串行深度直接除以 *C*。 {#ch6.law .law}

早期的循环神经网络（RNN）之所以被 Transformer 淘汰，一大死穴就是训练太慢：第 10,000 个词必须等前 9,999 个词算完才能更新。2024 年 Dao 与 Gu 在 **Mamba-2** 论文里提出了著名的**结构化状态空间对偶（SSD）**定理：任何带衰减的线性循环递推，在数学上都严格等价于一个分块矩阵运算。 {#ch6.p1}

把长度为 *L* 的序列切成 *L / C* 个长度为 *C* 的小块（比如 <code>C = 64</code>）。在每个小块内部，这 *C* 个词互相之间的影响，可以直接写成一张加了因果衰减掩码的 <code>C × C</code> 矩阵乘法 <code>(Q<sub>c</sub> K<sub>c</sub><sup>T</sup> ⊙ M<sub>α</sub>) V<sub>c</sub></code>——这正是现代 GPU Tensor Core 最擅长吞吐的密集算子；只有每一块算完之后留在边界上的那个总结状态 <strong>S<sub>[块]</sub></strong>，才传递给下一块做起点。 {#ch6.p2}
:::

::: prose ch6-2
### 模型 6 · 串行递推 vs 分块并行的数值等价性与步数压缩 {#ch6.labTitle}

操作：点击切换分块大小 C（1=纯串行，4/8/16=分块矩阵并行），调节衰减率 α，验证两套算出的输出是否完全相等，并查看在 64K 训练序列上串行依赖步数如何从 65,536 降到数千步。 {#ch6.how .how i18n=text}
:::

::: strings
ch6.cvAria: 展示不同分块大小 C 下，64K 序列所需的串行依赖步数与块内矩阵乘占比
ch6.chunkLbl: 分块大小 C
ch6.decayLbl: 衰减因子 γ
ch6.rDiff: 串行 vs 分块最大误差
ch6.rSerial64k: 64K 序列串行步数
ch6.rSpeed: 串行深度压缩比
ch6.rMatmul: 块内矩阵乘占比估算
:::

::: prose ch6-3
在本页 16 步校验中，分块并行与逐词串行算出的结果最大误差只有 **{ch6MaxDiff}**（浮点精度极限）。在工业级 Triton 算子（如 Flash Linear Attention）里取块大小 <code>C = 64</code> 时，65,536 token 的训练序列只需要做 **{ch6StepsAtC64}** 次块间状态扫描，其余计算全部塞进高并行的矩阵乘法里。既然训练也快、推理也只要固定内存，为什么现在的前沿模型（比如本机跑的 9B）还要保留 1/4 的传统全注意力层？ {#ch6.p3}

模型边界：此处展示含标量衰减的 SSD 分块等价性（<code>O(L·C·d + L·d²)</code>）；完整 Gated DeltaNet 的块内还包含基于 WY 表示的 Householder 变换修正，以把 Delta 投影项也打包进矩阵乘（Yang et al. 2024）。 {#ch6.limit .take}
:::

::: strings
ch6.say: 分块大小 <code>C = {c}</code> 时，16 步实算的串行循环与分块矩阵输出最大误差仅为 <em>{diff}</em>（代数恒等）；映射到 64K 训练序列，串行接力步数从 65,536 压缩到 <em>{steps}</em> 步（减少 <em>{red}×</em>）。
:::

::: prose ch7
固定维度的状态矩阵本质上是一个有损压缩器——当上下文里塞进需要原字照搬的精确细节多过矩阵的秩时，纯线性层一定会把它们混糊；保留少数几层全注意力（如 3:1 或 7:1），就是为模型留下几根直接翻看原始页码的精确书签。 {#ch7.law .law}

如果让模型总结一篇文章的主旨、跟踪情绪或接续代码风格，把历史压缩进一个 *d × d* 矩阵不仅够用，而且非常自然。但如果你在 5 万字的日志中间藏了一句「服务器临时校验码是 83920417」，最后问它那串数字是多少——这就是著名的**「大海捞针（Needle-in-a-Haystack）」精确回忆测试**。 {#ch7.p1}

无论 Delta 规则多聪明，一块 *d × d* 的矩阵最多只有 *d* 个独立的正交方向。一旦文档里需要死记硬背的任意键值超过了矩阵本身的容量，线性层就必然发生信息覆盖或混叠；而传统全注意力层因为把每一个过去词的 K、V 原原本本留在 KV Cache 里，只要查询向量对得上号，Softmax 就能像字典索引一样把哪怕十万字之前的精确数字一把捞出来。 {#ch7.p2}
:::

::: prose ch7-2
### 模型 7 · 大海捞针精确召回：纯线性 vs 混合注意力层数比 {#ch7.labTitle}

操作：保持上下文待记事实数不变（先试 32 条），依次点击「纯线性 0:1」「7:1」「3:1」「全注意力」，看两条曲线随事实数增加的召回率分叉与节省下的 KV 内存。横轴为上下文中的独立事实数，纵轴为平均回忆余弦相似度。 {#ch7.how .how i18n=text}
:::

::: strings
ch7.cvAria: 对比纯线性架构与混合注意力架构在事实数量从 2 增加到 40 时的精确回忆准确率变化曲线
ch7.legHyb: 混合/全注意力精确锚点召回
ch7.legPure: 纯线性状态矩阵召回 (d=8)
ch7.ratioLbl: 混合层比例（线性 : 全注意力）
ch7.r0: 纯线性 (0:1)
ch7.rFull: 全注意力
ch7.factsLbl: 上下文待记事实数 N
ch7.rHybAcc: 当前配置精确命中率
ch7.rPureAcc: 纯线性精确命中率
ch7.rKvSave: KV Cache 节省比例
ch7.rHybCos: 当前平均回忆相似度
:::

::: prose ch7-3
在 <code>d = 8</code> 容量的测试里，当待记事实堆到 32 条时，纯线性矩阵的回忆余弦相似度跌到 **{ch7PureCos32}**（精确命中率仅 **{ch7PureExactPct32}%**）；只要在其中保留 1/4 的全注意力层（<code>3:1</code> 混合），整体精确召回立刻拉回到 **{ch7HybExactPct32}%**（相似度 **{ch7HybCos32}**），而 KV Cache 账单仍然只有纯全注意力的四分之一。 {#ch7.p3}

模型边界：此处用 <code>d = 8</code> 的小维度状态演示秩容量瓶颈与 Softmax 精确查表；真实 9B 模型的头维度更大且拥有多个头，拐点会出现在更大的事实数上，但「有损压缩 vs 无损查表」的几何边界完全相同。 {#ch7.limit .take}
:::

::: strings
ch7.say: 在 <code>d = 8</code> 状态下塞入 <code>{facts}</code> 条独立事实时：纯线性层命中率跌到 <em>{pureAcc}</em>，而 <code>{ratio}</code> 架构依靠全注意力书签层维持在 <em>{hybAcc}</em>，同时省下 <em>{save}</em> 的 KV 内存。
:::

::: prose ch8
大模型逐词生成（Decode）是典型的内存带宽受限任务：每吐出一个词，芯片都要把整套权重和全部 KV Cache 从内存搬进计算单元一遍；把 KV Cache 砍掉 75%，长上下文时的生成速度就几乎直接翻番。 {#ch8.law .law}

许多人以为本地大模型跑得慢是因为 GPU 算力不够，其实在「一个词接一个词往外吐」的生成阶段，GPU 绝大多数时间都在原地等内存搬运数据。每生成一个新 token，硬件必须读完大约 <code>5.2 GB</code> 的模型权重，**再外加当前已经积累的全部 KV Cache**。 {#ch8.p1}

逐词生成速度 (tokens/s)  ≈  内存带宽 (GB/s)  ÷  (活跃权重字节 + 全注意力层 KV 字节 + 循环状态字节) {#ch8.eq .eq tag=div i18n=text}

短上下文（比如 1K）时，KV Cache 只有几十 MB，速度几乎全由 <code>5.2 GB</code> 权重决定，纯全注意力和混合注意力差不了多少。但当长度来到 <code>64K</code>（65,536 token）时，纯全注意力每吐 1 个字就得额外搬运超过 <code>4.3 GB</code> 的 KV Cache——搬运量几乎翻倍！而 3:1 混合模型每字只需多搬 <code>1.1 GB</code> 左右的 KV 与 50 MiB 循环状态，直接避开了那堵带宽墙。 {#ch8.p2}
:::

::: prose ch8-2
### 模型 8 · 本地统一内存带宽（Roofline）下的长上下文吐字速度 {#ch8.labTitle}

操作：拖动上下文长度 L（从 4K 拉到 256K），再试着调节机器内存带宽（如苹果统一内存 150 GB/s 到高端显卡 800 GB/s），对比金色（3:1 混合）与青色（纯全注意力）曲线的吞吐差距。 {#ch8.how .how i18n=text}
:::

::: strings
ch8.cvAria: 展示随上下文长度 L 增加，3:1 混合注意力与纯全注意力在带宽受限下的生成速度（tokens/s）曲线
ch8.legHyb: 3:1 混合注意力速度 (tok/s)
ch8.legFull: 纯全注意力速度 (tok/s)
ch8.ctxLbl: 上下文长度 L
ch8.bwLbl: 硬件内存带宽 (GB/s)
ch8.rHybTok: 3:1 混合生成速度
ch8.rFullTok: 纯全注意力速度
ch8.rSpeedup: 混合架构加速比
ch8.rKvPct: 全注意力 KV 流量占比
:::

::: prose ch8-3
按 <code>150 GB/s</code> 带宽（常见中端苹果统一内存量级）、<code>Q8_0</code> KV 量化估算：在 <code>64K</code> 长度时，3:1 混合模型每 token 的带宽上限约 **{ch8HybTok64k} tok/s**，相比纯全注意力的 **{ch8FullTok64k} tok/s** 快了 **{ch8Speedup64k}×**；到 <code>128K</code> 时加速比扩大到 **{ch8Speedup128k}×**——而且还没算上纯全注意力一旦挤爆 24 GB 内存触发 SSD Swap 后速度再跌一个数量级的灾难。 {#ch8.p3}

模型边界：此处采用 100% 带宽利用率下的屋顶线（Roofline）理论上限，未计入算子调度延迟、多核并行效率与长输入时的 Prefill 预填充阶段耗时。 {#ch8.limit .take}
:::

::: strings
ch8.say: 在 <code>{bw} GB/s</code> 带宽、<code>{ctx}</code> 上下文下：3:1 混合理论带宽上限约 <em>{hybTok} tok/s</em>，纯全注意力只有 <em>{fullTok} tok/s</em>（混合快 <em>{spd}×</em>；纯全注意力已有 {kvPct} 的带宽全花在搬运 KV Cache 上）。
:::

::: prose ch9
截至 2026 年 11 月，把线性注意力（或状态空间模型）与稀疏分布的全注意力按 3:1 到 7:1 混编，已成为长上下文大模型兼顾吞吐、显存与精确回忆的主流路线。 {#ch9.law .law}

下面把已经确立的数学基础、近期已公开演示的工业界系统，以及业界仍在争论的边界问题明确分开（所有系统记录均为截至 2026 年 11 月可核查的一手论文与技术报告）： {#ch9.p1}

{.plain}
- <span class="badge est">已确立的数学</span>**线性关联与正交容量上限：**拿掉 Softmax 后 <code>(QK<sup>T</sup>)V = Q(K<sup>T</sup>V)</code> 的结合律、块内 <code>C×C</code> 矩阵乘法与块间状态扫描的 SSD 等价性（Dao &amp; Gu, 2024），以及固定 *d × d* 矩阵在超过秩上限时必然出现有损压缩，均已由线性代数严格确立。 {#ch9.f1}
- <span class="badge dem">已演示 · 2024–2025</span>**Delta 擦写与门控融合：**Schlag 等人（ICML 2021）将线性注意力形式化为快权重并引入 Delta 规则；Yang 等人于 2024 年 12 月提出 *Gated DeltaNet*（ICLR 2025, arXiv:2412.06464），将 Mamba-2 衰减门与 Delta 投影擦除结合并给出硬件友好的分块 Triton 算子。 {#ch9.f2}
- <span class="badge dem">已演示 · 2025–2026</span>**3:1 与 7:1 混合大模型落地：**MiniMax-01（2025 年 1 月, arXiv:2501.08313）采用每 7 层 Lightning Attention 线性层配 1 层 Softmax 注意力的 7:1 混合架构支持百万级上下文；Moonshot AI 于 2025 年 10 月发表 *Kimi Linear*（arXiv:2510.26692），以 3:1 比例混编 Kimi Delta Attention（细粒度通道门控）与 MLA，报告在长上下文下节省最高约 75% KV Cache；阿里 Qwen3-Next / Qwen3.5 系列与开源推理栈（如 llama.cpp <code>qwen35</code>）同样将 3:1 的 Gated DeltaNet + 全注意力落到了从 9B 本地端侧到稀疏 MoE 的实际模型上。 {#ch9.f3}
- <span class="badge dem">已演示 · 2025–2026</span>**混合架构工程工具链成熟：**Flash Linear Attention（FLA）、vLLM、SGLang 与 llama.cpp 已原生支持按层分别管理 KV Cache（支持分页与量化）与线性层的固定 Recurrent State（仅需几十 MB 且支持 checkpoint 回滚）。 {#ch9.f4}
- <span class="badge opn">仍在争论 / 前沿问题</span>**混合比例下限与蒸馏可行性：**纯靠少量全注意力层究竟能不能在超长上下文多跳推理与精细代码定位上无损追平 100% 全注意力？此外，把现成全注意力模型直接蒸馏改造成混合线性架构（如 2026 年初关于混合线性蒸馏的研究 arXiv:2601.22156）是否能完全匹配从头预训练的效果，目前仍在不同任务基准上有争论，尚无单一赢家。 {#ch9.f5}
:::

::: prose ch9-2
### 模型 9 · 四种主流注意力布局的横向账本（以 32 层 9B、Q8_0 KV、150 GB/s 计） {#ch9.labTitle}

操作：切换目标上下文长度（8K 到 256K），直接对比四种架构在单路序列下的 KV Cache、循环状态、总序列内存、理论生成速度与精确回忆能力。 {#ch9.how .how i18n=text}
:::

::: strings
ch9.ctxLbl: 对比上下文长度
ch9.thArch: 架构布局
ch9.thKv: KV Cache
ch9.thRec: 循环状态
ch9.thTot: 序列总内存
ch9.thSpd: 吐字速度
ch9.thRecap: 精确回忆特性
:::

::: prose ch9-3
下次无论是自己在本地 <code>ollama</code> / <code>llama.cpp</code> 上跑开源权重，还是读一份新模型的技术报告，你只要带着下面四个问题去查，就能立刻看穿它的真实内存账本和性能边界： {#ch9.p2}
:::

::: prose ch9-4
### 读懂任何新模型或本地推理日志的四个问题 {#ch9.sumTitle}

1. **全注意力层占多少比例？**（比如 3:1 就是 25%、7:1 就是 12.5%——这个比例直接决定了你把上下文拉长时 KV Cache 膨胀的速度。） {#ch9.q1}
2. **剩下的线性/循环层用的是什么更新律？**（纯加法会写糊；只有衰减门不擅长精准覆写旧键；Delta 或 Gated Delta 才同时具备精准改写与话题清扫能力。） {#ch9.q2}
3. <strong>在你的目标上下文 <code>num_ctx</code> 和并发数 <code>np</code> 下，序列总状态多大？</strong>（权重 + <code>np × (KV + 循环状态)</code> + 桌面程序，只要不越过本机物理内存红线、保证 Swap 为 0，本地推理就能保持丝滑。） {#ch9.q3}
4. **你的瓶颈在权重还是在 KV 带宽？**（短对话主要搬权重，不同架构差距不大；长文档、长代码库和 Agent 多轮历史里，KV Cache 省下来的每一 GB 都在直接换算成吐字速度。） {#ch9.q4}
:::

::: strings
ch9.say: 在 <code>{ctx}</code> 下，<code>3:1 混合</code> 比纯全注意力省掉 <em>75%</em> 的 KV 内存，仅保留极小 <em>{rec}</em> 的循环状态；而纯线性虽然序列内存最小且恒定，却失去了硬查表书签层。
:::

::: prose footer
**主要一手来源（2026 年 11 月核对）：**Katharopoulos et al., *Transformers are RNNs* (ICML 2020, arXiv:2006.16236)；Schlag, Irie &amp; Schmidhuber, *Linear Transformers Are Secretly Fast Weight Programmers* (ICML 2021, arXiv:2102.11174)；Dao &amp; Gu, *Transformers are SSMs (Mamba-2 / SSD)* (ICML 2024, arXiv:2405.21060)；Yang, Kautz &amp; Hatamizadeh, *Gated Delta Networks* (ICLR 2025, arXiv:2412.06464)；MiniMax-AI, *MiniMax-01* (2025, arXiv:2501.08313)；Moonshot AI, *Kimi Linear* (2025, arXiv:2510.26692)；本地实测数据口径采自本机 <code>llama-server</code> / <code>ollama.log</code> 运行 <code>deepseek-qwen-9b</code>（<code>qwen35</code> 架构）。 {#foot.sources}

**站内延伸阅读（前置概念）：** {#foot.linksIntro}
:::

::: strings
foot.l1: 注意力机制 · 每个词决定看谁（#step1 查询、键与点积）
foot.l2: 词向量 · 把词摆成地图（#step1 向量空间与余弦相似度）
foot.l3: 大语言模型如何逐词生成（#step1 温度与概率采样）
foot.l4: 一堆开关是怎么学会算数的（#ch9 计算机怎么执行指令）
archNames.full: 纯全注意力
archNames.hybrid31: 3:1 混合注意力
archNames.hybrid71: 7:1 混合注意力
archNames.linear: 纯线性 / SSM
recallTags.exact: 无损书签（高）
recallTags.high: 稀疏书签（较高）
recallTags.lossy: 有损压缩（长程精确下降）
cv.ramCeiling: 24 GB 内存红线
cv.stateMatrix: 4×4 状态矩阵 S_t
cv.flopsTitle: 单头算力对比 (d=128)
cv.quad: 二次方 O(L²d)
cv.lin: 线性 O(Ld²)
cv.writesAxis: 写入条数 M
cv.cosAxis: 回忆相似度
cv.capLine: M = d
cv.stepAxis: 写入步数
cv.mseAxis: 检索误差 MSE
cv.activeAcc: 活跃话题回忆准度
cv.topicShift: 话题切换
cv.serialSteps: 64K 串行扫描步数
cv.matmulShare: 块内矩阵乘占比
cv.factsAxis: 上下文事实数 N
cv.tokSec: 生成速度 (tok/s)
cv.ctxAxis: 上下文长度 L
cv.archFullShort: 全注意
cv.archH31Short: 3:1 混合
cv.archH71Short: 7:1 混合
cv.archLinShort: 纯线性
:::
