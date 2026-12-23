---
lang: zh
title: Chromium 如何把一个网页画上屏幕 · 一篇可以动手的长文
desc: 在网页里执行一行 el.style.transform = 'translateX(120px)'，为什么主线程被 JavaScript 堵住两百毫秒它依然丝滑，而把同一个动画换成 left 或者给卡片底下塞一个阴影就会掉帧甚至吃爆显存？这篇对照 Chromium RenderingNG（Blink + cc + Viz，2026 年架构）的源码结构与规格，顺着字节流一路拆到底：多进程渲染地图、HTML 词法与预加载扫描、从右向左选择器与失效集、LayoutNG 不可变片段与强制同步回流、Pre-Paint 四棵属性树、PaintRecord 与层爆炸、TileManager 分块与棋盘格、Viz SurfaceAggregator 跨源聚合、120 Hz 帧隔离，以及 Skia Graphite 与投机预渲染前沿。九个交互模型，全部在页面里重现真实的算法账本。
---

::: strings
nav.back: ← 知识索引
nav.lang: 语言
toc.label: 目录
toc.title: 目录
u.ms: {v} 毫秒
u.pct: {v}%
u.px: {v} 像素
u.fps: {v} 帧/秒
u.layers: {v} 层
u.nodes: {v} 节点
u.tiles: {v} 块
u.none: 无
u.cmds: {v} 条
u.pxs: {v} 像素/秒
:::

# Chromium 如何把一个网页画上屏幕 {#hero}

::: strings
kicker: 计算机 · 软件原理 · 一篇可以动手的长文
:::

改一行 <code>el.style.transform = 'translateX(120px)'</code>，画面在 120 Hz 屏幕上每 {=budget.120} 毫秒平滑滑过一格；<br>换成改 <code>el.style.left</code>，主线程只要被脚本卡住五十毫秒，画面就当场冻结。同一只浏览器，为什么差这么多？ {.sub}

打开一个现代网页，浏览器要在 {=budget.60} 毫秒（60 Hz）甚至 {=budget.120} 毫秒（120 Hz）以内，把几千个 HTML 标签、CSS 规则和脚本算成屏幕上几百万个发光像素。这篇文章只追一个问题：**从网络字节流抵达 Chromium，到 GPU 把这一帧送去显示，Blink、合成器线程（<code>cc</code>）和 GPU 进程（<code>Viz</code>）之间到底发生了什么？**我们会沿着 RenderingNG 管线的真实顺序往下走：先看字节流怎样在阻塞和预扫描中长成 DOM 与 CSSOM，再看样式怎么用布隆过滤器和失效集挑出要重算的节点、LayoutNG 为什么在"先改后读"时当场卡死、四棵属性树如何让 <code>transform</code> 和滚动绕开排版与绘制、重叠的一张小徽章为什么能引爆显存，最后看分块光栅化怎样在快速滚动时露出棋盘格、<code>Viz</code> 怎样把跨源 <code>&lt;iframe&gt;</code> 缝成一帧，以及 <code>transform</code> 动画怎样躲开主线程拥堵。 {.lead}

文中的架构、类名与文件名全部对照 Chromium 2026 年的 **RenderingNG** 管线（Blink <code>third_party/blink/renderer/core/</code>、合成器 <code>cc/</code>、显示服务 <code>components/viz/</code>；本机测试环境对应 Playwright Chromium <code>151.0.7922.34</code>）。页面不引入外部引擎库：后面九个可动手模型分别在 <code>models.js</code> 中以独立算法重现真实机制；<code>tools/crosscheck.cjs</code> 则在真实 Chromium 中对比强制同步回流、<code>transform</code> 与 <code>left</code> 的失效路径与矩阵分解。关于网页里的 3D 画布怎样发绘制命令，见[[how-threejs-draws-a-scene]]；关于显卡在帧缓冲写完之后如何通过信号线点亮屏幕，见[[how-pixels-reach-a-screen#ch1]]与[[how-pixels-reach-a-screen#ch3]]。这篇文章由 AI 编写，每章末段写明模型省掉了什么。 {.note}

## 多进程地图与 RenderingNG 管线 {#ch1}

::: strings
toc: 多进程地图与 RenderingNG
:::

Chromium 从不让同一个线程既跑 JavaScript 又直接往显卡里画像素。网页的文本和脚本关在受沙盒隔离的渲染进程里：Blink 主线程负责把文档算成绘制清单，合成器线程（<code>cc</code>）负责拆块与平移矩阵，最后经由 IPC 交给独立的 GPU 进程（<code>Viz</code>）统一合成并上屏。 {.law}

想象一条三班倒的报社流水线：编辑部在隔音室里改稿、排字（Renderer 主线程），印刷调度室把版面按区块拆开、套上移动模板（合成器线程 <code>cc</code>），装订厂把主版和插页广告汇拢后印上纸张（GPU 进程 <code>Viz</code>）。哪怕编辑部正为一个数据表格吵得停笔半秒，调度室依然能拿着上一版已经排好的铅版匀速往前推。

下面的四行代码是这条流水线每天都在吞吐的两种动作。前者只改写属性树上的一个平移矩阵节点，后者改变盒模型几何坐标并随即读取 <code>offsetHeight</code>，当场把 Blink 拖进同步重排。

::: html ch1-code
code.aria: 触发两种不同渲染路径的 DOM 修改代码
code: "const card = document.querySelector('.card');\n\n// 路径 A：合成器路径（跳过 Layout 与 Paint）\ncard.style.transform = 'translateX(120px)';\n\n// 路径 B：几何修改 + 立刻读取，触发强制同步布局\ncard.style.width = '360px';\nconst h = card.offsetHeight;"
:::

从你的代码往下数，一帧会跨过两道线程边界和一道进程边界。在**渲染进程（Renderer Process）**内，**Blink 主线程**按固定次序推进文档生命周期：<code>Parse → Style → LayoutNG → Pre-Paint → Paint</code>。这一步结束时屏幕上还没有一个像素——主线程只吐出一串矢量绘制指令（<code>PaintRecord</code>）和四棵**属性树（Property Trees）**，经由 <code>PaintArtifactCompositor</code> 提交（Commit）给同一个渲染进程里的**合成器线程（Compositor Thread，<code>cc</code>）**。合成器线程把大图层切分成固定大小的瓦片（Tile）光栅化，打成一份 <code>viz::CompositorFrame</code> 通过 Mojo IPC 发往**GPU 进程**中的 **<code>Viz</code>** 服务；<code>Viz</code> 的 <code>SurfaceAggregator</code> 再把浏览器标题栏、当前页面和各个跨域 <code>&lt;iframe&gt;</code>（OOPIF）的帧汇集成一张总帧，交由 Skia（Ganesh 或 Graphite）翻译成 Metal / Vulkan / Direct3D 12 命令写进显存帧缓冲。

::: diagram dg-pipeline keys=dg.pipeline
cap: 图 1　Chromium RenderingNG 的四层架构与线程、进程边界。主线程只生产绘制指令与属性树，真正汇总并提交 GPU 命令的是独立的 Viz 进程。
aria: 示意图：Browser 进程、Renderer 主线程 Blink、合成器线程 cc 与 GPU 进程 Viz 四层结构及层间传递的数据
l1: 1. 浏览器进程 (Browser)
l1s: 标签页管理、网络、浏览器顶栏 UI
l2: 2. 渲染主线程 (Blink)
l2s: Parse → Style → LayoutNG → Paint
l3: 3. 合成器线程 (cc)
l3s: 属性矩阵、256×256 分块、Pending/Active
l4: 4. GPU 进程 (Viz)
l4s: SurfaceAggregator → Skia → 驱动
x1: 字节流 / BeginMainFrame
x2: Commit: PaintArtifact + 属性树
x3: Mojo IPC: CompositorFrame
:::

所以听到"网页很卡"，第一件事不是猜代码写法，而是看卡在哪一段。如果是 <code>Style</code> 或 <code>LayoutNG</code> 花掉 {=budget.60} 毫秒，那是主线程算力账；如果是数百个重叠透明层把纹理显存撑爆，那是 <code>cc</code> 的合成账；如果光栅化像素太多赶不上滚动，那是 <code>TileManager</code> 与 GPU 吞吐账。下面八章按字节流真正穿过的顺序，逐一打开这些黑盒。

这一章只是总地图。实际每一段耗时随硬件 GPU、屏幕刷新率（60 Hz 与 120 Hz 预算相差一倍）和页面 DOM 规模大幅变化，这里不设死固定耗时。 {.take}

## 字节流变树：HTML 解析、CSSOM 与阻塞 {#ch2}

::: strings
toc: HTML 解析、CSSOM 与阻塞
:::

HTML 词法分析器收到第一批网络字节就会开始建 DOM 树，但只要遇到同步的 <code>&lt;script&gt;</code>，主解析器必须原地停下等脚本下载并执行完；如果有阻塞渲染的外部样式表还没到齐，脚本甚至连执行都要继续往后等。 {.law}

设想你在拼装一盒按页码印好的说明书，刚拼到第二页，上面写着："先照第五号补充通知修改前两页再往下拼。"你不得不把手头零件晾在桌上，等快递把五号通知送到并按通知改完，才能继续读第三页。

在 Blink 中，<code>HTMLDocumentParser</code> 边收字节边切出词元（Token）挂进 DOM 树。问题是外链 CSS 和 JS 的规则完全不同：**CSSOM 阻塞渲染，但不阻塞 HTML 解析**——但如果你在 <code>&lt;link rel="stylesheet"&gt;</code> 后面紧跟着放了一个同步 <code>&lt;script&gt;</code>，情况就变了：脚本里随时可能调用 <code>getComputedStyle(el)</code> 去读样式，所以 HTML 规范要求同步 <code>&lt;script&gt;</code> 必须**同时等待前面所有尚未下载解析完的样式表变成 CSSOM**，才能执行并放行后面的 HTML 解析。这就是为什么把同步脚本塞在长 CSS 后面会让首屏白等。

::: diagram dg-parse keys=dg.parse
cap: 图 2　字节流进入 Blink 后的四条协同通道。当主解析器被阻塞时，HTMLPreloadScanner 仍会继续往前扫，提前把下游脚本与样式表送进网络队列。
aria: 示意图：HTML 解析器、HTMLPreloadScanner 预加载扫描器、CSSOM 阻塞规则与 async/defer 脚本执行时机的关系
r1: 1. HTMLDocumentParser（主线程）
r1s: 字节流 → 分词 → 增量挂载 DOM 节点
r2: 2. HTMLPreloadScanner（旁路预扫描）
r2s: 主解析停等时提前拉取下游脚本与 CSS
r3: 3. 同步 script 与 link CSS
r3s: 等 CSSOM 就绪且脚本跑完再恢复
r4: 4. defer / async / type="module"
r4s: 并行下载；defer 在 DOM 建完后顺序跑
:::

Chromium 的解救办法之一是在旁路再挂一个轻量的投机扫描器：**<code>HTMLPreloadScanner</code>**。哪怕主解析器被前面的行内逻辑或同步脚本卡住了，<code>HTMLPreloadScanner</code> 照样快速扫过后续尚未正式建树的 HTML 字节流，提前把下游的 <code>&lt;script&gt;</code>、<code>&lt;link&gt;</code> 和图片丢给网络线程并行下载。而在脚本标签本身上，加上 <code>defer</code>（或使用默认的 ES 模块 <code>type="module"</code>）会让脚本并行下载、等整棵 HTML 解析完毕并按顺序执行完再触发 <code>DOMContentLoaded</code>；<code>async</code> 则一到就抢占执行，如果赶在 HTML 还没解析完就下到了，只暂停执行那几毫秒。

::: lab ch2-model
model.title: 模型 1 · HTML 解析阻塞与 PreloadScanner 时间线
model.how: 切换脚本加载属性（同步阻塞 / defer / async / module），拖动 CSS 与 JS 耗时，开关预加载扫描器，观察主线程 HTML 解析（青色）何时被红色阻塞带截停。
ctl.mode: 脚本模式
mode.blocking: 同步阻塞
mode.defer: defer
mode.async: async
mode.module: module
ctl.css: CSS 下载+CSSOM
ctl.js: JS 下载+执行
ctl.preload: 开启 HTMLPreloadScanner
cv.aria: 四条横向时间轨道：HTML 解析、CSS 下载与 CSSOM、JS 预取/下载、JS 执行及首绘与 DOMContentLoaded 时刻
leg.parse: HTML 解析
leg.css: CSS / CSSOM
leg.js: JS 下载与执行
leg.block: 解析阻塞等待
cv.tHtml: HTML 解析
cv.tCss: CSS / CSSOM
cv.tJs: JS 下载/执行
cv.tDcl: DCL
cv.tFp: 首绘
cv.x: 时间（毫秒）
read.fp: 首次绘制 (FP)
read.dcl: DOM 解析完成 (DCL)
read.blk: 主解析停等
read.pre: 预扫描省下
say.blockingCssWait: JS 在第 {jsf} ms 就下完了，但同步 <code>&lt;script&gt;</code> 必须等到紫色 CSSOM 就绪（{cssEnd} ms）才敢运行；HTML 解析原地卡住 <em>{blk} ms</em>，DCL 延后到 {dcl} ms。
say.blockingJsWait: 同步 <code>&lt;script&gt;</code> 卡住 HTML 解析器长达 <em>{blk} ms</em>，直到 {jsEnd} ms 执行完才恢复；预加载扫描器省下了 {pre} ms（DCL：{dcl} ms）。
say.deferReady: <code>defer</code> / <code>type="module"</code> 让 HTML 解析零停顿（阻塞 {blk} ms），首绘提前到 <em>{fp} ms</em>；脚本等 DOM 与 CSSOM 全就绪后才在 {dcl} ms 收尾。
say.asyncEarly: <code>async</code> 脚本在 {jsf} ms 提前下完并抢占执行，仅在运行期间打断 HTML 解析 <em>{blk} ms</em>（DCL：{dcl} ms）。
say.asyncAfter: <code>async</code> 脚本直到 HTML 解析完毕（{htmlEnd} ms）之后才下完，解析器零阻塞（<em>{blk} ms</em>），首绘在 {fp} ms。
:::

按默认参数（外部 CSS 花 30 毫秒、JS 共 70 毫秒）看上面的时间线：开着 <code>HTMLPreloadScanner</code> 时，<code>app.js</code> 在第 2 毫秒就与样式表并行起跑，整页在 {=ch2.blockDcl} 毫秒解析完；把预加载扫描器关掉，<code>app.js</code> 只能等到第 16 毫秒才被发现，<code>DOMContentLoaded</code> 直接推迟到 {=ch2.noPreDcl} 毫秒，白白多等 {=ch2.saved} 毫秒。如果你把模式切到 <code>defer</code>，解析器干脆不再等脚本，首次绘制（First Paint）立刻提前到 {=ch2.deferFp} 毫秒，哪怕脚本直到 {=ch2.deferDcl} 毫秒才执行结束。把 CSS 耗时滑杆拉过 50 毫秒，还能看到即便 JS 早就下完了，同步执行条依然要对齐紫色的 CSSOM 终点才敢开跑。

模型省掉了：网络 TCP/TLS 握手、字节解码缓冲切片、<code>document.write()</code> 重入解析器回退，以及多份分块样式表各自带媒体查询（如 <code>media="print"</code> 不阻塞渲染）时的细粒度区分。搜索引擎收录网页时也可能要这样渲染一遍，见[[how-search-engines-rank-pages#ch2|《搜索引擎怎样给网页排名》第 2 章]]。 {.take}

## 样式计算：从右向左匹配与失效集 {#ch3}

::: strings
toc: 样式计算：从右向左与失效集
:::

匹配 CSS 选择器不是从根节点一层层往下找，而是从最右边的主体（Key Selector）开始**从右向左**验证；Blink 先用祖先布隆过滤器（<code>SelectorFilter</code>）在 O(1) 时间毙掉绝大部分不匹配的规则，改动类名时再用预先算好的失效集（<code>InvalidationSet</code>）只重算真正受波及的子树。 {.law}

如果有人要在一本上千页的电话簿里找"姓王、家住朝阳区、而且父辈曾在第三中学教书的人"，最快的方法不是把第三中学历届老师的后代全翻出来，而是先只挑姓"王"的那几页（最右边的条件），再扫一眼家庭住址索引，最后才去核对父辈履历。

这就是 Blink 的 <code>SelectorChecker</code> 坚持**从右向左匹配**的原因。遇到一条规则 <code>body div.app main ul li a.btn</code>，如果从 <code>body</code> 出发往下试探，每层几十个分叉会把无关子树走遍；反过来站在刚建好或刚变脏的 <code>&lt;a class="btn"&gt;</code> 节点上，规则按最右端特征写进 <code>RuleHash</code> 桶里（<code>.btn</code> 桶、<code>span</code> 桶，以及兜底的通配符 <code>*</code> 桶）。凡是不属于当前节点标签或类名的桶看都不看。

::: diagram dg-style keys=dg.style
cap: 图 3　Blink 样式匹配与失效收窄。从最右端 Key Selector 入桶筛选，祖先布隆过滤器直接否决不可能的路径，最后靠 InvalidationSet 锁定受波及节点。
aria: 示意图：选择器从右向左匹配的四步漏斗，包括 Key Selector 分桶、SelectorFilter 布隆过滤器、祖先链回溯和 InvalidationSet 局部失效
sel: body div.app main ul li a.btn
sels: ← 从最右端 a.btn 开始反向检查
s1: 1. RuleHash Key 分桶
s1s: 只取命中当前节点 tag / id / class 的规则
s2: 2. SelectorFilter（布隆过滤器）
s2s: 一条位掩码直接排除 90%+ 不存在的祖先
s3: 3. 祖先回溯 & InvalidationSet
s3s: 仅命中时回溯；toggle 类只标脏子树
:::

即便命中了最右端，每爬一次父节点链也很贵。为此 Blink 给每个元素顺手维护一份祖先特征的位掩码哈希——**<code>SelectorFilter</code>（布隆过滤器）**。进入规则检查前，先把规则左边要求的祖先标签或类名在位掩码里"按位与"一遍：布隆过滤器说"没有"，那就**绝对没有**（零误杀），当场放弃这条规则；只有它说"可能有"时，才真正顺着 <code>parentNode</code> 往上爬。而当 JavaScript 调用 <code>card.classList.toggle('is-open')</code> 时，<code>StyleEngine</code> 更不会把全页重算一遍，而是查样式表编译阶段就生成的 **<code>InvalidationSet</code>**：只把 <code>.card</code> 和规则明确波及的子节点标为 <code>NeedsStyleRecalc</code>。

::: lab ch3-model
model.title: 模型 2 · 选择器匹配、布隆过滤器与失效集成本
model.how: 切换选择器写法（简单类 / 深层后代 / 通配符收尾），拖动节点数与 CSS 规则数，关闭优化开关对比朴素全树重算的代价爆炸。
ctl.sel: 选择器写法
sel.simple: .btn 简单类
sel.deep: body ... a.btn 深层
sel.univ: .card * 通配收尾
ctl.nodes: DOM 节点数
ctl.rules: CSS 规则数
ctl.smart: 开启 SelectorFilter + InvalidationSet
cv.aria: 左边展示被切换类名标脏的 DOM 树局部节点，右边柱图对比失效节点数、规则关键校验、布隆过滤拦截和祖先链回溯次数
cv.inv: 标脏节点
cv.chk: 规则关键校验
cv.blm: 布隆直接拦截
cv.walk: 祖先回溯步数
cv.treeHdr: 受波及子树（金=标脏，青=命中）
cv.costHdr: 匹配工作量统计
read.inv: 标脏节点
read.chk: 关键校验次数
read.blm: 布隆拦截
read.ms: 估算样式耗时
say.smartSimple: 简单类 <code>.btn</code> 按 RuleHash 直接进专属桶：只标脏 <em>{inv}</em> 个节点，共 {chk} 次关键校验、0 次祖先回溯（耗时 {ms} ms）。
say.smartDeep: 深层规则虽然写得长，但从右向左配合布隆过滤器直接否决了 <em>{blm}</em> 次不可能的路径，仅 {inv} 个节点标脏、关键校验 {chk} 次（{ms} ms）。
say.smartUniversal: 警告：<code>.card *</code> 掉进通用通配桶！哪怕只标脏 {inv} 个节点，关键校验仍猛涨到 <em>{chk}</em> 次、祖先回溯 {walk} 步（{ms} ms）。
say.naiveFull: 关掉失效集与布隆过滤器后，切一个卡片类就触发全树 <em>{inv}</em> 个节点全部重算，关键校验高达 {chk} 次、回溯 {walk} 步（{ms} ms）。
:::

在上面的默认 180 节点文档树与 250 条规则里切换一个卡片的 <code>.is-open</code> 类：开启 <code>InvalidationSet</code> 和布隆过滤器时，Blink 只把 {=ch3.inv} 个节点标脏；用深层后代选择器 <code>body div.app ... a.btn</code>，关键检验只有 {=ch3.deepChecks} 次，其中 {=ch3.bloomRej} 次直接被布隆过滤器当场否决。一旦把选择器换成以通配符收尾的 <code>.card *</code>，规则掉进通用桶里，哪怕还是只标脏 {=ch3.inv} 个节点，关键检查却猛增到 {=ch3.univChecks} 次、祖先回溯跳到 {=ch3.univWalks} 次！如果再把优化开关关掉退回朴素全树重算，一次点击就得扫遍全部 {=ch3.naiveNodes} 个节点和 {=ch3.naiveChecks} 次匹配。

模型省掉了：层叠优先级权重计算（Specificity）、CSS 自定义属性 <code>var(--x)</code> 的跨节点继承传播、伪类如 <code>:has()</code> 引发的向上失效集，以及阴影 DOM（Shadow DOM）的样式隔离边界。 {.take}

## LayoutNG 与强制同步布局 {#ch4}

::: strings
toc: LayoutNG 与强制同步布局
:::

LayoutNG 把每个盒子的排版写成纯输入（<code>ConstraintSpace</code>）到不可变输出（<code>PhysicalBoxFragment</code>）的递归函数，干净子树可直接复用缓存；但在循环里刚改完 <code>style.width</code> 就紧接着读取 <code>offsetHeight</code>，会迫使 Blink 在 JavaScript 执行半途同步冲洗整条 Style 与 Layout 管线，把一次帧末排版放大成 N 次强制同步回流。 {.law}

装修队本来答应你下午五点一起量完所有房间再统一锯木板。你偏要在客厅每钉下一块踢脚线，就立刻叫停全队："停！快拿尺子给我量一遍走廊剩几毫米"，量完再锯下一块——本来只需走一趟的活，硬生生拆成了五十次全场停工。

Chrome 早年的旧布局引擎把可变坐标直接写回 <code>LayoutObject</code> 树，子盒子的折行、外边距折叠和浮动状态互相缠绕，极难缓存。**LayoutNG** 将排版彻底改造成无副作用的数据流：父节点向下传入一个不可变的 **<code>ConstraintSpace</code>**（可用行内宽度、块向约束、是否建立新 BFC 块级格式化上下文、书写模式），<code>BlockLayoutAlgorithm</code> 或 <code>FlexLayoutAlgorithm</code> 据此算出布局结果（<code>LayoutResult</code>），并生成物理坐标固化的 **<code>PhysicalBoxFragment</code>** 树。只要某个子树的 <code>ConstraintSpace</code> 和样式都没变，下一帧直接命中 LayoutNG 缓存跳过。

::: diagram dg-layoutng keys=dg.layoutng
cap: 图 4　LayoutNG 的不可变输入输出模型，以及"读写批量分离"与"读写交错抖动"的对比。后者是网页卡顿最常见的人造瓶颈。
aria: 示意图：LayoutNG 的 ConstraintSpace 输入到 PhysicalBoxFragment 输出，以及下方批处理 1 次布局与强制同步布局 N 次重排的对比
cs: ConstraintSpace（不可变输入）
css: 可用宽高、BFC、书写模式、浮动排除区
frag: PhysicalBoxFragment（不可变结果）
frags: 固化物理坐标偏移与缓存，干净子树直接复用
bat: 批处理：先统一读，再统一写
bats: 帧末仅跑 1 次 Style + LayoutNG
thr: 布局抖动 (Layout Thrashing)
thrs: 先写 width 后读 offsetHeight → N 次重排
:::

平时你调用 <code>el.style.width = '360px'</code> 时，Blink 懒得很——它只是把节点标上脏位，打算等这轮 JavaScript 跑完、快到下一帧提交前才统一跑一次 Style + LayoutNG。可如果你下一行紧跟着读取 <code>el.offsetHeight</code>、<code>getBoundingClientRect()</code> 或 <code>getComputedStyle()</code> 中任何依赖几何尺寸的字段，浏览器为了不把过期数字交给你，只能立刻当场紧急运行一次完整的样式与布局更新，叫做**强制同步布局（Forced Synchronous Layout）**。放进循环里就成了**布局抖动（Layout Thrashing）**。

::: lab ch4-model
model.title: 模型 3 · LayoutNG 批处理 vs 强制同步布局抖动
model.how: 对比三种循环方式（交错先改后读 / 先统一读再统一写 / 加 contain: layout 隔离），拖动卡片数和总节点数，看布局耗时何时越过 60 Hz 与 120 Hz 红线。
ctl.pat: 循环模式
pat.thrash: 交错读写 (抖动)
pat.batched: 批处理 (先读后写)
pat.contained: contain: layout
ctl.items: 循环卡片数
ctl.tree: 树总节点数
cv.aria: 主线程在循环期间触发强制同步回流的时间线与 60 Hz / 120 Hz 帧预算对比
cv.js: JS 改样式
cv.reflow: 强制同步回流
cv.layout: 帧末统一排版
cv.b60: 60 Hz 预算 (16.67 ms)
cv.b120: 120 Hz 预算 (8.33 ms)
cv.x: 时间（毫秒）
read.ref: 强制回流次数
read.ms: 总布局耗时
read.b60: 占 60 Hz 预算
read.b120: 占 120 Hz 预算
say.thrashOver60: 先写后读被迫执行 <em>{ref} 次</em>强制同步回流，累计 <em>{ms} ms</em>——单布局已吃掉 60 Hz 预算的 {b60}%，必然掉帧！
say.thrashOver120: 交错读写引发 {ref} 次强制回流（<em>{ms} ms</em>），在 60 Hz 勉强塞进但已吃掉 120 Hz 预算的 {b120}%，高刷屏直接掉帧。
say.thrashFits: 当前规模较小，{ref} 次强制回流共 {ms} ms 暂时未超标；卡片或树节点一多就会呈乘积级放大。
say.batchedClean: 把读写分开批处理后，强制回流归零（<em>0 次</em>），帧末只跑 1 次 LayoutNG 仅耗时 {ms} ms（占 60 Hz 的 {b60}%）。
say.containedFast: <code>contain: layout</code> 把每次强制回流锁在单张卡片子树内：虽仍触发 {ref} 次读取，但总耗时压至 <em>{ms} ms</em>（占 60 Hz 的 {b60}%）。
:::

在默认 50 张卡片、300 个未隔离节点的列表里，在循环里先写 <code>width</code> 再读 <code>offsetHeight</code> 会连续触发 50 次强制回流，累计花掉 {=ch4.thrashMs} 毫秒——光布局这一项就已经吃掉 60 Hz 帧预算的 {=ch4.thrash60}%（在 120 Hz 下直接超标两倍多）。只要把顺序颠倒成"先读出所有 <code>offsetHeight</code> 存进数组，再统一写所有 <code>width</code>"，强制回流瞬间归零，帧末 1 次完整 LayoutNG 只花 {=ch4.batchMs} 毫秒，快了 {=ch4.ratio} 倍！即便代码暂时改不动循环写法，给每张卡片加上 CSS <code>contain: layout</code> 把布局边界锁在各自卡片子树内，总耗时也能压回 {=ch4.contMs} 毫秒。

模型省掉了：<code>InlineLayoutAlgorithm</code> 行内文本折行整形（HarfBuzz 字形测量）、Flexbox 两遍测量回退、Grid 轨道求解，以及不同设备具体节点微秒数的硬件差异（模型按每节点 1.8 微秒参数化）。 {.take}

## Pre-Paint 与四棵属性树 {#ch5}

::: strings
toc: Pre-Paint 与四棵属性树
:::

LayoutNG 结束后，Blink 在 Pre-Paint 阶段把几何树上的变换、裁剪、混合效果和滚动位置剥离出来，各自挂成四棵独立的**属性树（Property Trees）**；正因如此，平移一个 <code>transform</code> 或滚动容器时，<code>cc</code> 只需修改树上的一个节点值，就能完全跳过排版和重绘。 {.law}

把幻灯片上的字和投影仪本身分开思考：如果画片本身没改，只是你想把整幅画面往右挪三厘米、或者往外推一倍变暗一点，你不需要找画师重新画一张画（Paint），也不需要重新排版文字位置（Layout）——你只需要拧一下投影机镜头上的偏移旋钮和光圈旋钮。

早期的渲染引擎把变形、裁剪和透明度都捆绑在图层树层级里，哪怕只想单独让一个嵌套很深的卡片绕过父元素裁剪或独立做透明渐变，也得频繁拆分图层甚至重建整棵树。RenderingNG 在 **Pre-Paint** 阶段（<code>PaintPropertyTreeBuilder</code>）把绘制状态彻底解耦成四棵轻量树：
1. **Transform Tree（变换树）**：<code>translate</code>、<code>scale</code>、<code>rotate</code>、<code>perspective</code> 与滚动产生的偏移矩阵； {#pt1}
2. **Clip Tree（裁剪树）**：<code>overflow: hidden</code>、<code>clip-path</code>、视口裁切矩形； {#pt2}
3. **Effect Tree（效果树）**：<code>opacity</code>、<code>filter</code>、<code>backdrop-filter</code>、混合模式（<code>mix-blend-mode</code>）； {#pt3}
4. **Scroll Tree（滚动树）**：每个可滚动区域的大小、当前 <code>scrollTop / scrollLeft</code> 偏移、滚动链嵌套与固定定位锚点。 {#pt4}

::: diagram dg-proptrees keys=dg.proptrees
cap: 图 5　Pre-Paint 生成的四棵 RenderingNG 属性树。每一个绘制块（PaintChunk）不再复制父链矩阵，只持有分别指向四棵树某四个节点的索引。
aria: 示意图：Transform、Clip、Effect、Scroll 四棵属性树，下方汇入携带四项属性树状态指针的 PaintChunk
tr: Transform 树
trs: 局部矩阵 × 滚动平移
cl: Clip 树
cls: overflow / 视口裁剪矩形
ef: Effect 树
efs: opacity / filter / 混合模式
sc: Scroll 树
scs: 滚动偏移与滚动链嵌套
chunk: PaintChunk（绘制块）
chunks: 4 个指针: (t_node, c_node, e_node, s_node)
:::

后面 Paint 阶段画出的每一段矢量指令块（<code>PaintChunk</code>），身上只背着一张轻量小卡：<code>(t_node, c_node, e_node, s_node)</code>。等到合成器线程 <code>cc</code> 收到这四棵树之后，无论是用户手指滑动触发 <code>ScrollTree</code> 更新，还是 CSS/Web Animation 驱动 <code>TransformTree</code> 或 <code>EffectTree</code> 的透明度节点，Blink 的 Style、Layout 和 Paint 统统不用跑——<code>cc</code> 直接乘出新的屏幕变换矩阵送给 Viz。

::: lab ch5-model
model.title: 模型 4 · 四棵属性树节点修改器
model.how: 切换修改的属性（transform / scroll / opacity / left），拖动平移、滚动与透明度滑杆，观察左边四棵属性树哪个节点亮起标脏，以及右边裁剪视口内最终画面。
ctl.prop: 当前修改的属性
prop.transform: transform
prop.scroll: scrollTop
prop.opacity: opacity
prop.left: style.left
ctl.tx: 水平位移 tx
ctl.sy: 容器滚动 scrollY
ctl.op: 不透明度 opacity
ctl.clip: 开启 overflow: hidden 裁剪
cv.aria: 左边显示 Transform、Clip、Effect、Scroll 四棵属性树节点的标脏状态，右边显示裁剪框内的盒模型最终屏幕位置
cv.tTransform: Transform 树
cv.tClip: Clip 树
cv.tEffect: Effect 树
cv.tScroll: Scroll 树
cv.dirty: 标脏
cv.clean: 干净
cv.clipBox: 裁剪视口 (overflow)
cv.elBox: 目标卡片
read.pos: 屏幕坐标 (x, y)
read.alpha: 有效透明度
read.vis: 裁剪后可见面积
read.stg: Blink 重跑阶段
stg.comp: 0 阶段 (仅 cc 合成)
stg.blink: 5 阶段 (Style→Commit)
say.clippedOut: 目标盒子已完全滑出裁剪框之外（可见面积 <em>0%</em>），<code>cc</code> 保留其属性节点状态但无需为不可见区域着像素（位置 ({x}, {y})）。
say.leftSlow: 警告：改写 <code>style.left</code> 破坏了 LayoutNG 物理盒坐标，迫使主线程重跑 <em>{stg}</em>（屏幕坐标 ({x}, {y})，可见 {vis}%）。
say.transformFast: 仅修改 <strong>Transform 树</strong>节点矩阵：位置来到 ({x}, {y})，Blink 主线程 <em>0 阶段重跑</em>，直接由 <code>cc</code> 合成。
say.scrollFast: 仅修改 <strong>Scroll 树</strong>偏移节点（scrollY = {sy} px）：卡片移至 ({x}, {y})，可见 {vis}%，完全绕过 Layout 与 Paint。
say.effectFast: 仅修改 <strong>Effect 树</strong>节点：有效透明度更新为 <em>{alpha}</em>，Blink 零回流零重绘，合成器直接混合输出。
:::

拖动上面的滑杆试试四种变化：默认 <code>transform: translateX(60px)</code> 叠加 <code>scrollTop = 40px</code>，盒子在屏幕上落到 ({=ch5.sx}, {=ch5.sy}) 像素、可见裁剪比例 {=ch5.visPct}%，这时四棵树里只有 **Transform** 节点变亮标脏，Blink 重跑阶段数是 0；把控制模式切换成滚动或 <code>opacity</code>，标脏节点立刻分别跳到 **Scroll** 树和 **Effect** 树，同样不回流、不重绘。可一旦你点选 <code>style.left</code>，虽然表面上盒子也只平移了几个像素，但它破坏了 LayoutNG 的物理盒坐标，迫使整条 Blink 管线从 Style、Layout、Pre-Paint、Paint 到 Commit 全套重走 5 步！

模型省掉了：3D 透视 <code>transform-style: preserve-3d</code> 引发的 4×4 齐次矩阵透视除法、带圆角的异形裁剪掩码（RRect Clip），以及隔离混合模式 <code>isolation: isolate</code> 在 Effect 树上自动插入的合成节点。 {.take}

## 绘制指令与层爆炸 {#ch6}

::: strings
toc: 绘制指令与层爆炸
:::

Paint 阶段并没有真的把网页画成位图，而是把边框、文字、圆角录成一串矢量指令（<code>PaintRecord</code>）；<code>PaintArtifactCompositor</code> 接着决定把哪些相邻指令块合并成同一张 GPU 纹理——但如果一个在底层动起来的合成层被后面一排彼此重叠的卡片压住，合并不敢跨越它，就会当场触发"层爆炸"。 {.law}

拍电影时为了省胶片，布景墙上的二十张海报本来可以一起印在同一块大背景板上；可只要导演在背景板前面、海报后面夹了一盏一直在晃动的聚光灯，为了不让海报被灯光反着糊进同一张底片，二十张海报就得被迫一张张单独裱成二十块独立玻璃片叠在前面。

Blink 的 Paint 阶段由 <code>PaintController</code> 把每个可见对象变成一串 <code>PaintRecord</code> 操作码（如 <code>drawRRect</code>、<code>drawTextBlob</code>、<code>saveLayer</code>），并按相同属性树状态聚成 <code>PaintChunk</code>。接着桥梁模块 **<code>PaintArtifactCompositor</code>** 出场：如果相邻绘制块都不需要独立动画且属性状态兼容，它就把几十个块安全**压缩（Squash）**进同一张背板图层（<code>cc::Layer</code>），大幅节省显存。

::: diagram dg-layers keys=dg.layers
cap: 图 6　层合并 vs 层爆炸。当提升的动画元素画在最顶层或与其他卡片不重叠时，所有卡片仍可压成 1 层；一旦它压在互有层叠的卡片底下，每张卡片都被迫拆成独立纹理。
aria: 示意图：上方展示卡片压缩合并为 1 个图层，下方展示底层动画徽章重叠卡片后迫使 20 张卡片拆成独立 cc::Layer 导致层爆炸
topTitle: 安全情况：合并（Layer Squashing）
sq: 20 张卡片压进同一张背板纹理
sqs: 无重叠的底层合成层 → 仅 1～2 层
botTitle: 陷阱：层爆炸（Layer Explosion）
bg: 底层动画徽章（z: 1, will-change）
bgs: 先画入独立合成层 → 成为合并路障
exp: 压在上面的卡片被迫逐张拆分 (z-index: 2)
exps: MightOverlap 命中 → 各拆独立 GPU 纹理
:::

麻烦出在绘图顺序（Paint Order）和碰撞测试（<code>MightOverlap</code>）上。假如你给列表最底层一个正在旋转的加载徽章（<code>z-index: 1</code>）加了 <code>transform</code> 动画或 <code>will-change: transform</code>，它自己先拿到了一个独立的合成层。紧接着它后面按顺序绘制的 20 张带阴影或内部裁剪（<code>overflow: hidden</code>）的卡片（<code>z-index: 2</code>），只要包围盒和这个徽章有任何一点重叠，就不能再合并回它后面的根图层——每张卡片都被迫因为**重叠原因（Overlap Compositing Reason）**各自升成一张独立位图纹理，叫做**层爆炸（Layer Explosion）**。

::: lab ch6-model
model.title: 模型 5 · 合成层压缩 vs 重叠层爆炸
model.how: 切换动画徽章的位置（无独立合成层 / 压在卡片底下 / 放在卡片顶上），开关几何重叠，拖动卡片数与尺寸，观察合成层数与显存占用如何骤变。
ctl.badge: 徽章位置
badge.static: 无提升（静态）
badge.below: 徽章在卡片底下 (z: 1)
badge.above: 徽章在卡片顶上 (z: 99)
ctl.cards: 卡片数量
ctl.size: 卡片边长
ctl.overlap: 卡片包围盒与徽章重叠
cv.aria: 左边展示 PaintArtifactCompositor 产出的合成层堆叠，右边柱图对比合成层数量与纹理显存 MiB
cv.root: 根背板层
cv.badge: 动画徽章层
cv.cards: 合并卡片层
cv.cardEach: 独立拆层 ×{n}
cv.vramHdr: 纹理显存账本 (RGBA8)
read.chk: PaintChunk 数
read.lay: 合成层 (cc::Layer)
read.vram: 纹理显存
read.sav: 压缩省下层数
say.exploded: 触发<strong>层爆炸</strong>！底层动画徽章（z: 1）挡在合并路径前，后面重叠的 {cards} 张卡片无法向下压缩，迫使 <code>cc</code> 分配了 <em>{lay} 个图层</em>、吃掉 <em>{vram} MiB</em> 显存。
say.aboveSafe: 徽章画在最顶层（z: 99），前面所有卡片顺利合并成 1 张背板纹理，总计只用 <em>{lay} 个图层</em>（{vram} MiB），省下 {sav} 层！
say.noOverlapSafe: 虽然徽章在底层，但包围盒与卡片互不重叠，<code>PaintArtifactCompositor</code> 仍将卡片合并为 1 层（共 <em>{lay} 层</em>，{vram} MiB）。
say.allMerged: 没有底层提升合成元素：全部 {chk} 个绘制块合并进 <em>1 张根背板层</em>，仅占 {vram} MiB 显存。
:::

模型默认呈现的就是这个典型陷阱：20 张 280×280 像素的卡片，底层压着一个带 <code>will-change</code> 的徽章且互有重叠，原本只需 {=ch6.safeLayers} 层、只吃 {=ch6.safeVram} MiB 显存的界面，当场炸成 {=ch6.expLayers} 个合成层、显存蹿升到 {=ch6.expVram} MiB！如果不小心扩大到 36 张 480×480 像素的大卡片，单单这一组卡片背板就会吞掉 {=ch6.bigVram} MiB 显存。只要把开关切到"徽章放在上层"或去掉几何重叠，<code>PaintArtifactCompositor</code> 立刻把所有卡片压缩回 1 层，显存直接归位。

模型省掉了：<code>DecompositeEffect</code> 与 <code>DecompositeClip</code> 在部分场景下向上提升共同父裁剪的优化、移动端视口缩放后的光栅分辨率乘数（<code>devicePixelRatio</code> 会让 2×/3× 屏的纹理字节再乘 4 或 9 倍！），以及纯色块使用 <code>SolidColorDrawQuad</code> 免分配位图纹理的特例。 {.take}

## 分块、光栅化、双缓冲树与棋盘格 {#ch7}

::: strings
toc: 分块、光栅化与棋盘格
:::

合成出来的图层如果几十屏那么高，显卡既放不下也不能每次只改一角就整张重画，于是 <code>cc::TileManager</code> 把大图层切进一块块 <code>256×256</code> 或 <code>512×512</code> 的小瓦片，在后台的 <code>PendingTree</code> 上按优先级光栅化，凑齐后再原子切换成屏幕上正在滚动的 <code>ActiveTree</code>——如果手滑得比光栅化还快，空白瓦片处就会露出"棋盘格"。 {.law}

就像看电子地图：整张城市地图太大，软件按固定大小切成一个个正方形网格块（Tile），优先画屏幕正中间那几块（<code>NOW</code>），顺手多画屏幕前进方向前面一两排（<code>SOON</code>）。手指猛划过去时，网络或画图线程没跟上，你就看到一块块灰色格子空在那里，等半秒才突然蹦出街道。

在 Chromium 里，<code>PaintRecord</code> 只是一份矢量清单，真正把它变成像素纹理（RGBA8 位图）的步骤叫做**光栅化（Rasterization）**。现代 Chromium 默认采用**进程外光栅化（OOP-R, Out-of-Process Rasterization）**：渲染进程直接把 <code>PaintRecord</code> 经 Mojo IPC 丢给 GPU 进程，让 GPU 配合 Skia 直接把矢量路径画成 GPU 纹理，比在 CPU 线程池里软件渲染快得多（具体 GPU 如何把三角形变成 2×2 像素组见[[how-a-gpu-computes#ch9]]）。

::: diagram dg-trees keys=dg.trees
cap: 图 7　cc::TileManager 的双缓冲树与瓦片优先级队列。ActiveTree 保证当前 60/120 Hz 滚动丝滑不卡顿；PendingTree 在后台把可见瓦片光栅化完毕后瞬间激活交换。
aria: 示意图：PendingTree 后台光栅化与 ActiveTree 前台显示的双树交换，下方是 256×256 网格标出可见 NOW、预绘制 SOON 和未完成棋盘格瓦片
pend: PendingTree（后台草稿树）
pends: 接收主线程新提交 + 排队光栅化
act: ActiveTree（前台现役树）
acts: 当前屏幕直接用于合成与滚动
prio: TileManager 优先级队列（Skewport 预取）
prios: NOW 视口 → SOON 前瞻预取 → EVENTUALLY
:::

<code>cc::LayerTreeHostImpl</code> 同时握着两棵图层树实现双缓冲：屏幕正在丝滑滚动、缩放的叫 **<code>ActiveTree</code>**；主线程刚提交过来的新内容先停在 **<code>PendingTree</code>** 上，等 <code>TileManager</code> 把可见区（<code>NOW</code>）的 <code>256×256</code>（每块 {=ch7.tile256KiB} KiB）或 <code>512×512</code>（每块 {=ch7.tile512MiB} MiB）瓦片光栅化就绪，再一瞬间切换（Activate）成新的 <code>ActiveTree</code>。如果滚动极快、超过了每帧分配给光栅化的时间预算，新进视口的瓦片还没画好，<code>cc</code> 也不会卡住手势等待它，而是用空白方格补位——这就是**棋盘格（Checkerboarding）**。为了让它尽量不出现，<code>TileManager</code> 会根据滚动速度向滚动前方外推一块预测区，叫 **Skewport（前瞻预绘制带）**。

::: lab ch7-model
model.title: 模型 6 · cc::TileManager 分块光栅化与棋盘格
model.how: 拖高滚动速度并切换 256×256 与 512×512 瓦片，开关 OOP-R GPU 光栅化与 Skewport 预绘制行数，观察视口网格何时露出红色棋盘格。
ctl.tile: 瓦片尺寸
tile.t256: 256×256 像素
tile.t512: 512×512 像素
ctl.spd: 滚动速度
ctl.skew: Skewport 预绘制
ctl.oop: 开启 OOP-R GPU 光栅化
cv.aria: 长图层瓦片网格：绿色为已就绪瓦片，金色为 Skewport 预绘制队列，红色网格为暴露在视口内的棋盘格
leg.ready: 已就绪 (Active)
leg.pend: 预绘制 (SOON)
leg.chk: 棋盘格缺失 (NOW)
cv.view: 当前视口
cv.skew: Skewport 前瞻带
read.vis: 视口内瓦片
read.cap: 每帧最多光栅化
read.cb: 棋盘格面积
read.pk: 预绘制队列
say.idleClean: 静止状态（0 像素/秒）：视口内 {vis} 块瓦片早已在 <code>ActiveTree</code> 光栅化完毕，棋盘格为 <em>0%</em>。
say.skewportClean: 靠 Skewport 提前预画了滚动方向前瞻瓦片，即使在 CPU 模式下以 {spd} 像素/秒滚动，视口棋盘格依然保持 <em>{cb}%</em>。
say.ooprClean: 打开 OOP-R GPU 光栅化后，每帧可吞吐多达 {cap} 块瓦片，稳稳跑在 {spd} 像素/秒手势之前（棋盘格 <em>{cb}%</em>）。
say.checkerboard: 警告：以 {spd} 像素/秒快速滚动超出了每帧 {cap} 块的光栅化上限！视口底部出现 <em>{cb}%</em> 红色棋盘格缺失——试试加高 Skewport 或打开 OOP-R GPU 光栅化。
:::

默认参数故意设了一个压力场景：关闭 GPU 光栅化（退回 CPU 软件瓦片渲染）且把前瞻预绘制（Skewport）设成 0，以 3,600 像素/秒快速下拉 <code>256×256</code> 瓦片，每帧最多只能抢画 2 块，视口里直接露出 {=ch7.cpuCb}% 的红色棋盘格。现在你可以试试两条出路：要么打开前瞻预绘制把提前量拉到 2 行，棋盘格立刻降到 {=ch7.skewCb}%；要么勾上 **OOP-R GPU 光栅化**，单个瓦片耗时压低七倍以上，棋盘格也立刻归零（{=ch7.gpuCb}%）。

模型省掉了：多倍率缩放时低清替代瓦片（Low-Res Tiling 先顶上去再换高清）、瓦片内存上限淘汰策略（<code>tile memory limits exceeded</code>），以及静态网页在首帧全屏直接光栅化的冷启动路径。 {.take}

## Viz 合成帧、跨进程聚合与上屏 {#ch8}

::: strings
toc: Viz 合成帧与跨进程聚合
:::

不管是主页面、跨域 <code>&lt;iframe&gt;</code> 还是浏览器的地址栏标签页，谁都没有直接往显示器写像素的权限。每个进程各自打包一份只包含矩形图块清单的 <code>viz::CompositorFrame</code> 交给 GPU 进程里的 <code>Viz</code>，由 <code>SurfaceAggregator</code> 在最后一刻缝合成唯一的一帧送显。 {.law}

一个网页里经常嵌着支付窗口、视频播放器或第三方广告 <code>&lt;iframe&gt;</code>。为了安全（Site Isolation 站点隔离），Chromium 把不同域名的页面关在彼此看不见内存的不同渲染进程里——就像两家互不相识的装修公司各自做好了房间里的家具照片，最后统一寄给大楼物业（Viz），由物业对照平面图把每张照片贴在对应的窗户框里。

在每一个显示垂直同步信号（VSync）到来时，<code>Viz</code> 向合成器线程发出 **<code>BeginImplFrame</code>**。注意这里有两条节奏完全解耦的节拍：如果这一帧只需要滚动页面或者跑 <code>transform</code> 动画，合成器线程可以直接更新现有 <code>ActiveTree</code> 上的属性树节点，当场打包一份新的 <code>viz::CompositorFrame</code> 发回 <code>Viz</code>——主线程就算没响应也照样满帧。只有确实需要运行 <code>requestAnimationFrame</code> 或重排 DOM 时，<code>cc</code> 才会顺便往 Blink 主线程发 **<code>BeginMainFrame</code>**。

::: diagram dg-viz keys=dg.viz
cap: 图 8　Viz 的跨进程 SurfaceAggregator。来自浏览器进程 UI、主框架与各个跨域 OOPIF 进程的 CompositorFrame，在这里通过 SurfaceDrawQuad 解析成一张统一的屏幕 RenderPass。
aria: 示意图：Browser UI、Main Frame 和 OOPIF 三个进程分别提交 CompositorFrame 给 Viz SurfaceAggregator，合并后交给 SkiaRenderer 与 GPU 显示器
ui: Browser
uis: 顶栏标签
main: Main Frame
mains: 主文档帧
oop: OOPIF
oops: 跨域帧
agg: Viz::SurfaceAggregator
aggs: 解析 SurfaceDrawQuad 与遮挡剔除并合帧
gpu: SkiaRenderer → GPU Framebuffer
gpus: 提交 Metal / Vulkan / D3D12 交换链上屏
:::

每份 <code>viz::CompositorFrame</code> 里面装着一棵 <code>CompositorRenderPass</code> 树和一堆矩形绘制块（<code>DrawQuad</code>），比如贴图块 <code>TileDrawQuad</code>、纯色块 <code>SolidColorDrawQuad</code>，以及用来占位的**跨进程表面引用块 <code>SurfaceDrawQuad</code>**。到了 GPU 进程里，**<code>SurfaceAggregator</code>** 顺着主页面的 <code>SurfaceDrawQuad</code> 把每个跨域 <code>&lt;iframe&gt;</code> 的帧内联替换进来、做好视口裁切和遮挡剔除（被不透明矩形完全挡住的后端图块当场删掉），再交给 <code>SkiaRenderer</code> 输出给操作系统的窗口合成器与显卡交换链（双缓冲、撕裂与 VSync 时序见[[how-pixels-reach-a-screen#ch3]]）。

::: lab ch8-model
model.title: 模型 7 · Viz SurfaceAggregator 与双节奏 VSync 预算
model.how: 切换 60 Hz / 120 Hz 显示器，拖动 Blink 主线程耗时、光栅耗时与跨域 OOPIF 数量，观察主线程掉帧时合成器通道为何仍能卡住每一拍 VSync。
ctl.hz: 屏幕刷新率
hz.60: 60 Hz (16.67 ms)
hz.120: 120 Hz (8.33 ms)
ctl.main: Blink 主线程耗时
ctl.ras: 光栅化耗时
ctl.oop: 跨域 OOPIF 数量
cv.aria: 多进程时间线：VSync 垂直同步节拍线、Blink 主线程执行条与 cc + Viz 合成上屏周期对比
cv.vsync: VSync
cv.main: Blink 主线程
cv.impl: cc Impl + Viz
cv.viz: 聚合上屏
cv.x: 时间（毫秒）
read.bud: 单帧预算
read.impl: 合成器实际帧率
read.main: 主线程更新帧率
read.quads: Viz 合并 DrawQuad
say.allLocked: 主线程（{mTot} ms）与 Viz 聚合（{agg} ms）都落在 {bud} ms 预算内，双轨齐步锁死 <em>{impl} 帧/秒</em>（聚合 {quads} 个图块）。
say.mainBehindImplLocked: 节奏分叉！Blink 主线程每轮花掉 {mTot} ms 超过了 {bud} ms 预算，内容更新跌至 <em>{main} 帧/秒</em>；但 <code>cc + Viz</code> 仅用 {agg} ms 聚合 {quads} 个图块，滚动与合成仍锁死 <em>{impl} 帧/秒</em>。
say.implOverload: 连合成聚合本身（{agg} ms）也超出了 {bud} ms 预算，全屏合成被迫降频至 {impl} 帧/秒。
:::

在上面的默认 120 Hz（预算仅 {=budget.120} 毫秒）配置里，主线程单帧跑了 14 毫秒加上 3 毫秒光栅化（共 17 毫秒），连跳两拍超出预算——主线程的 <code>BeginMainFrame</code> 每三个 VSync 才来得及交一次卷，实际主线程更新率掉到 {=ch8.mainFps} 帧/秒。但你看中间的 <code>cc Impl + Viz</code> 轨道：即便还要聚合 2 个跨域 OOPIF（共 {=ch8.quads} 个图块、聚合耗时 {=ch8.implMs} 毫秒），合成器线程依然严丝合缝卡在每一拍 {=budget.120} 毫秒 VSync 上，死死锁住 {=ch8.implFps} 帧/秒！这就是为什么一个页面里哪怕嵌入的广告脚本卡顿，你用触控板上下滚动这个网页却依然顺滑。

模型省掉了：<code>SynchronizationToken</code> 跨进程等待子 iframe 同步提交时的截止期限回退（Deadline Fallback）、直接扫描出（Overlay / MPO）绕开 GPU 合成直接送显示控制器的硬解视频通路，以及 <code>filter: blur()</code> 引起的离屏 RenderPass 拷贝。 {.take}

## 主线程卡顿 vs 合成器线程隔离 {#ch9}

::: strings
toc: 主线程卡顿 vs 合成器隔离
:::

动画掉帧与否，完全取决于被修改的 CSS 属性落在整条流水线的哪一节：改 <code>left</code> 或 <code>top</code> 必须穿过主线程全部五站，只要主线程偶发一段五十毫秒的 JavaScript 长任务，动画立刻停摆；改 <code>transform</code> 或 <code>opacity</code> 把动画托管给合成器线程，主线程卡死也伤不到它一根毫毛。 {.law}

把第 4 章的 LayoutNG 成本模型、第 5 章的属性树和第 8 章的 VSync 截止期限摆在一起，就能把前端性能优化里最经典的那句经验变成一条硬账本：为什么同样是让一张卡片向右滑 120 像素，用 <code>transform</code> 和用 <code>left</code> 在 120 Hz 屏幕上判若两人？

答案不在显卡快慢，而在**线程隔离**：
- 修改 <code>style.left</code>：属于布局几何属性，脏标记会击穿 Blink 主线程的 <code>Style → LayoutNG → Pre-Paint → Paint → Commit</code> 整整 5 个阶段（共耗费主线程时间并排队等待下一拍 <code>BeginMainFrame</code>）。一旦主线程中途撞上解析 JSON、React 同步重渲染、GC 停顿之类的 **Long Task（长任务）**，不仅布局计算推迟，连下一帧的 <code>requestAnimationFrame</code> 都压根进不了场。 {#iso1}
- 修改 <code>style.boxShadow</code> 或背景色：虽然没有改变盒子大小、不用重跑 LayoutNG，但改变了外观像素指令，仍然得留在主线程跑完 <code>Style → Paint → 光栅化 → Commit</code> 3 个重环节，一样会被主线程长任务堵死。 {#iso2}
- 通过 CSS Animation / Web Animations API 驱动 <code>transform</code> 或 <code>opacity</code>：浏览器在动画启动前把关键帧直接打包交给合成器线程 <code>cc</code>。此后每一拍 <code>BeginImplFrame</code>，合成器自己在 <code>TransformTree</code> 或 <code>EffectTree</code> 上算一下插值，只走 **1 个合成阶段**直接送 Viz，根本不经过 Blink 主线程。 {#iso3}

::: lab ch9-model
model.title: 模型 8 · 120 Hz 动画对决：transform vs box-shadow vs left
model.how: 切换动画属性与刷新率，拖动主线程 JS 长任务尖峰（毫秒）与 DOM 复杂度，对比上方每帧耗时曲线与下方真实滑动轨道是否卡死。
ctl.prop: 动画属性
prop.transform: transform (合成)
prop.shadow: box-shadow (重绘)
prop.left: left (排版+重绘)
ctl.hz: 屏幕刷新率
hz.60: 60 Hz
hz.120: 120 Hz
ctl.js: JS 长任务尖峰
ctl.dom: 页面 DOM 复杂度
cv.aria: 上方是 1.6 秒内每一帧耗时与预算阈值线，下方展示卡片在连续帧中的平滑或卡顿停顿轨迹
cv.thresh: 预算线 {v} ms
cv.ms: 单帧耗时 (ms)
cv.drop: 长任务阻塞
cv.box: 动画轨道对比
cv.x: 窗口时间（秒）
read.cost: 基础帧耗时
read.drop: 1.6 秒内丢帧
read.max: 最长卡顿停顿
read.fps: 有效动画帧率
say.compositorImmune: <code>transform</code> 动画托管在 <code>cc</code> 属性树，仅走 1 个合成阶段（{cost} ms）：哪怕主线程塞进 {js} ms JS 长任务，依然 <em>0 丢帧</em>、稳锁 {fps} 帧/秒！
say.paintStalled: <code>box-shadow</code> 虽跳过 LayoutNG，但每帧都要主线程重绘与光栅化 3 个阶段（基础 {cost} ms），撞上 {js} ms JS 长任务后丢掉 <em>{drop} 帧</em>（最长停顿 {max} ms）。
say.layoutStalled: 修改 <code>left</code> 每帧重跑主线程全套 5 阶段（基础 {cost} ms）并遭 {js} ms 长任务堵死，1.6 秒内狂丢 <em>{drop} 帧</em>，帧率跌到 {fps} 帧/秒（最长卡死 {max} ms）！
say.cleanMain: 主线程当前无长任务（{js} ms）且 DOM 较轻（基础 {cost} ms），暂未触及 {bud} ms 预算线（丢帧 {drop}）。试着把 JS 长任务或 DOM 滑杆往右拉！
:::

在 120 Hz、250 个 DOM 盒子、且每隔一秒主线程就会冒出一次 50 毫秒 JavaScript 长任务的场景下：用 <code>transform</code> 驱动动画，1.6 秒内丢帧是 {=ch9.tfDrop} 帧，全程稳锁 120 帧/秒；换成重绘阴影（<code>box-shadow</code>），仅仅是主线程长任务与重绘累加就丢掉 {=ch9.bsDrop} 帧；而换成修改 <code>left</code> 触发每帧 LayoutNG 排版，单帧基础开销叠加长任务，1.6 秒内足足丢了 {=ch9.lfDrop} 帧，最久卡死 {=ch9.lfMax} 毫秒，平均只剩 {=ch9.lfFps} 帧/秒！

模型省掉了：首次通过 <code>el.style.transform = ...</code> 用 JS <code>requestAnimationFrame</code> 循环逐帧改写内联样式的情况——注意！**如果你自己用 JS 写 <code>rAF</code> 回调改 <code>style.transform</code>，虽然跳过了 Layout 和 Paint，但修改样式那一行 JS 本身还是运行在主线程上**，照样会被同线程的 50 ms JS 长任务卡住；只有 CSS <code>@keyframes</code>、<code>transition</code> 或 Web Animations API（<code>el.animate()</code>）才能把每一帧的插值彻底卸载到合成器线程上（第 10 章连滚动驱动动画也搬过去了）。 {.take}

## 前沿在哪（2026 年 11 月）：Graphite、滚动动画与投机预渲染 {#ch10}

::: strings
toc: 前沿在哪（2026 年 11 月）
:::

2026 年 Chromium 渲染管线的演进集中在三件事：用基于 Dawn/WebGPU 的 <strong>Skia Graphite</strong> 替代老旧单线程 OpenGL 后端 Ganesh；把滚动驱动动画和跨页面视图过渡全面搬进合成器线程；以及用 <strong>Speculation Rules</strong> 在用户点击之前就提前跑完目标页面的 Blink 管线。 {.law}

下面把截至 2026 年 11 月的事实分成三类：已经确立的架构基础、已经上线交付的工程成果，以及仍在推进边界中的规范与试验特性。

### 已经确立 {#h.est .sub3}

- **RenderingNG 多线程多进程隔离**：LayoutNG 不可变片段树、Pre-Paint 四棵属性树、<code>PaintArtifactCompositor</code> 与 <code>Viz::SurfaceAggregator</code> 已成为 Chromium 桌面与移动端的统一底座，其 60 Hz（{=budget.60} 毫秒）与 120 Hz（{=budget.120} 毫秒）硬时间预算不变。 {#e1}
- **主线程与合成器隔离原则**：只要动画或交互修改涉及几何排版或主线程 JS 回调，就必然受阻于同一事件循环里的长任务；唯有纯粹留在属性树和合成帧里的状态变化才能免疫主线程卡顿。 {#e2}

### 已经做出来的 {#h.demo .sub3}

- **Skia Graphite + Dawn 替代 Ganesh**：Skia 下一代 GPU 后端 **Graphite** 放弃了围绕 OpenGL 单线程即时模式设计的 Ganesh，改以 Chromium 自己的 WebGPU C++ 抽象层 **Dawn** 为统一底座，直接对接 macOS 的 **Metal**、Windows 的 **Direct3D 12** 与 Android/Linux 的 **Vulkan**。Graphite 支持多线程并行录制绘制指令（<code>Recorder</code>），并引入 2D 深度测试（Depth Test）在光栅化前剔除被遮挡的重叠绘制。Google 于 **Chrome 135（2025 年 4 月）** 起率先在 Apple Silicon Mac 上正式上线 Graphite，实测 MotionMark 1.3 提升约 **15%** 并降低了 GPU 进程内存（Chrome 官方博客，2025–2026），随后经 Chrome 136–140+ 逐步扩大至 Windows 等桌面端灰度测试。 {#d1}
- **合成器线程滚动驱动动画（Scroll-Driven Animations）**：CSS <code>animation-timeline: scroll()</code> 与 <code>view()</code>（Chrome 115 起正式发布，截至 2025–2026 年已成为跨浏览器 Baseline 特性，Chrome 133 补充了 <code>Animation.overallProgress</code>）允许动画进度直接绑定 <code>cc::ScrollTree</code> 的滚动位置。以前必须靠 JS <code>scroll</code> 监听器才能做的视差、吸顶进度条，现在完全留在 <code>cc</code> 线程执行，主线程卡死也不掉帧。 {#d2}
- **同文档与跨文档 View Transitions**：<code>document.startViewTransition()</code> 以及 **Chrome 126** 正式推出的同源跨文档多页过渡（<code>@view-transition &#123; navigation: auto; &#125;</code>），让浏览器在页面切换瞬间抓取前后页面的合成器快照纹理并交由 <code>Viz</code> 做渐变与位移 morph（并纳入 Interop 2026 跨浏览器互操作目标，同时演进出 <code>document.activeViewTransition</code> 与 <code>waitUntil</code> 控制接口）。 {#d3}
- **Speculation Rules 投机预渲染**：通过在 HTML 中写入 <code>&lt;script type="speculationrules"&gt;</code>（或响应头），网页可以声明在用户悬停或页面空闲时提前对下一个高概率链接发起后台**预渲染（Prerender）**——直接预先跑完第 2～7 章的解析、Style、LayoutNG、Paint 与首次光栅化，点击链接的那一毫秒只剩激活页面与 View Transition 切换。 {#d4}

### 边界、试验特性与尚未解决的问题 {#h.claim .sub3}

- **Speculation Rules 的内存与执行边界**：Chromium 对后台同时持有的预渲染网页数量设有严格上限，并且仍在通过 Origin Trial 试验如 <code>prerender until script</code> 等细粒度控制，防止误预测把后台 CPU 和内存耗尽。 {#c1}
- **Graphite 与跨文档过渡的演进挑战**：跨文档两阶段无缝过渡（Two-phase cross-document transition）仍在持续打磨导航起步瞬间延迟；而复杂网页在低端手机 GPU 上快速滑屏时，显存容量与大尺寸图片解码依然是物理天花板，并不能只靠切换 Graphite 自动消失。 {#c2}

::: lab ch10-model
model.title: 模型 9 · Ganesh vs Skia Graphite 并行录制与 Speculation Rules
model.how: 切换光栅化后端（Ganesh vs Graphite）与绘制指令规模，调整并行 Recorder 线程数，并开关 Speculation Rules 预渲染命中状态。
ctl.be: 光栅化后端
be.ganesh: Skia Ganesh (单线程 GL)
be.graphite: Skia Graphite (Dawn 并行)
ctl.cmds: 绘制指令数量
ctl.wrk: Recorder 线程数
ctl.pre: 命中 Speculation Rules 预渲染
cv.aria: 对比 CPU 指令录制耗时、2D 深度测试过绘剔除比例，以及冷启动导航 vs 预渲染切换的首帧延迟
cv.cpu: CPU 录制耗时
cv.ovr: 无效过绘占比
cv.nav: 点击到首帧亮起
cv.x: 对比指标
read.rec: CPU 录制时间
read.ovr: 2D 深度剔除过绘
read.nav: 导航到亮屏延迟
read.thr: 活跃录制线程
say.graphitePrerender: <strong>Graphite</strong> 用 {thr} 个并行 Recorder 把录制压至 {rec} ms 并靠 2D 深度测试剔除 <em>{rej}%</em> 过绘；配合投机预渲染命中，点击到上屏仅需 <em>{nav} ms</em>！
say.graphiteCold: <strong>Graphite</strong> 并行录制把 CPU 降至 {rec} ms 并剔除 {rej}% 过绘，但未命中预渲染仍需冷跑完 Blink 全管线，亮屏耗时 {nav} ms。
say.ganeshPrerender: 即使投机预渲染把首屏切到 {nav} ms，单线程 <strong>Ganesh</strong> 仍在 CPU 录制（{rec} ms）与 {ovr}% 重叠过绘上多花算力。
say.ganeshCold: 单线程 <strong>Ganesh</strong> 录制耗费 {rec} ms 且承受 {ovr}% 过绘，叠加冷启动全部阶段，点击到亮屏一共需要 <em>{nav} ms</em>。
:::

把开关从老旧的 <code>Ganesh</code>（单线程录制、没有 2D 深度剔除）切到 <code>Skia Graphite</code>（开启 3 个并行 <code>Recorder</code> 线程、打开 <code>Speculation Rules</code> 预渲染命中）：录制 600 条绘制指令的 CPU 开销从 {=ch10.gnCpu} 毫秒压到 {=ch10.grCpu} 毫秒，2D 深度测试顺手把 {=ch10.overRej}% 的无效重叠过度绘制（Overdraw）直接在进入片元着色前剔除；再加上投机预渲染提前把整套 Blink 管线做完，点击链接到首帧像素亮起的延迟从 {=ch10.gnNav} 毫秒直接跌到 {=ch10.grNav} 毫秒。

这一章的日期事实与版本里程碑截止到 **2026 年 11 月**（来源：Chrome Platform Status、Chromium 官方博客与 Skia Graphite 发布文档）；模型里的绘制命令录制时间与过绘比例是对照文档机制的参数化模拟，而非单台硬件实测。 {.take}

## 收尾：网页卡顿或掉帧时，先问三件事 {#ch11}

::: strings
toc: 收尾：先问三件事
:::

不必背下 Blink 与 cc 里的几百个类名。只要网页滑起来掉帧、动画突然卡住或者显存飙升，打开 DevTools Performance 面板，按顺序问三个问题就够了。 {.law}

{.qs}
- **卡在主线程还是合成器 / GPU？**看时间轴顶部的长任务（红色三角块 &gt; 50 ms）和绿色/紫色帧柱：如果主线程忙得密不透风、帧柱里堆满黄色的 JS 或紫色的 Recalculate Style / Layout，说明你的操作压在了 Blink 主线程上（第 1、8、9 章）；如果主线程空空如也却依然掉帧或翻页闪烁白块，去查 GPU 光栅化和瓦片队列（第 7 章）。 {#q1}
- **是不是把便宜的更新逼成了全套重排与重绘？**检查动画有没有误用 <code>top / left / width / box-shadow</code> 而不是 <code>transform / opacity</code>（第 5、9 章）；检查循环里有没有"改完样式紧接着读 <code>offsetHeight</code> / <code>getBoundingClientRect()</code>"的强制同步布局（第 4 章）；检查全局样式里有没有类似 <code>.card *</code> 的通配后缀选择器，把失效范围拖宽（第 3 章）。 {#q2}
- **是不是层数爆炸或者光栅化跑不过手势速度？**打开 DevTools 的 Layers 面板：如果几十张小卡片因为压在一个不起眼的旋转徽章或阴影上面而各自拆出几十层，检查绘制顺序与重叠关系（第 6 章）；如果是超长滚动容器在快速下滑时露出棋盘格，减少超大静态层的透明重绘，把长任务切开让主线程和 OOP-R 及时交出 <code>ActiveTree</code>（第 7 章）。 {#q3}

一句话：Chromium 把一个网页画上屏幕，靠的是把**易变且复杂的文档理解**（Blink 主线程）与**高频且必须准时的画面拼装**（<code>cc</code> + <code>Viz</code>）彻底拆开。你的每一行 CSS 和 JavaScript，要么轻巧地留在合成器的四棵属性树里每秒跑满 120 遍，要么被迫退回主线程重新排队算完那五个阶段。 {#sum .sum}

延伸阅读：[[how-threejs-draws-a-scene]]（网页里的 3D 场景怎样自己把物体算成 WebGL / WebGPU 绘制命令），[[how-a-gpu-computes#ch9]]（GPU SM 如何把光栅化出来的三角形按 2×2 像素组并行着色），[[how-pixels-reach-a-screen#ch1]]（GPU 画完写进帧缓冲之后，显示引擎如何一行行读出这片内存），以及[[how-pixels-reach-a-screen#ch3]]（帧率不齐时屏幕撕裂、双缓冲与垂直同步的时间线）。 {#links}

::: footer
**来源与架构对照。** Chromium RenderingNG 架构设计与源文件组织（<code>third_party/blink/renderer/core/html/parser/html_document_parser.cc</code>、<code>html_preload_scanner.cc</code>；<code>core/css/selector_checker.cc</code>、<code>selector_filter.h</code>、<code>invalidation/invalidation_set.h</code>；<code>core/layout/block_layout_algorithm.cc</code>、<code>constraint_space.h</code>、<code>physical_fragment.h</code>；<code>core/paint/paint_property_tree_builder.cc</code>；<code>platform/graphics/compositing/paint_artifact_compositor.cc</code>；<code>cc/tiles/tile_manager.cc</code>、<code>cc/trees/layer_tree_host_impl.cc</code>；<code>components/viz/service/display/surface_aggregator.cc</code>）。具体条目与校验脚本见本页目录的 <code>BRIEF.md</code> 与 <code>tools/crosscheck.cjs</code>（对照主机 Playwright Chromium <code>151.0.7922.34</code>）。 {#sources}

**参考资料与 2026 年 11 月前沿来源。** Chromium 官方 RenderingNG 架构文档与 Life of a Frame 系列；Chrome Platform Status（<code>chromestatus.com</code>）：Scroll-Driven Animations（Chrome 115+ / 133）、Cross-Document View Transitions（Chrome 126+）、Speculation Rules API；Google Chrome 博客《Introducing Skia Graphite: Chrome's rasterization backend for the future》（Chrome 135 起于 Apple Silicon 落地，2025 年 4 月及后续 2025–2026 年桌面端扩展）。 {#models}

**关于模型。** 本页九个模型全部在 <code>models.js</code> 中以纯 JavaScript 重写核心算法（HTML 预解析调度、布隆过滤器与失效集、LayoutNG 强制重排计数、四棵属性树矩阵与裁剪求交、<code>PaintArtifactCompositor</code> 碰撞拆层、<code>cc::TileManager</code> 瓦片优先级与前瞻预算、<code>SurfaceAggregator</code> 帧节奏、120 Hz 长任务掉帧与 Skia Graphite 并行录制）。模型中的微秒与毫秒级耗时参数（如单个节点排版 1.8 µs、单块 256 瓦片光栅时间）是为呈现相对比例与预算越界而标定的参数，并非跨设备不变的物理常数。本文由 AI 写成。 {#ai}
:::
