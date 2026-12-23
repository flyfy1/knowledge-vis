---
lang: zh
title: V8 是怎么跑起一段 JavaScript 的 · 一篇可以动手的长文
desc: 在终端敲下 node bench.js，动态类型的 JavaScript 没有提前编译成机器码，却能在热循环里跑出接近 C 的速度。这篇对照宿主机 V8 14.6.202.34-node.40（Node.js v26.12.1）的真实字节码、调试输出与参数阈值，从头拆解这条流水线：四级 JIT 与懒解析、指针标签与压缩、隐藏类与内联缓存、Ignition 累加器字节码、投机去优化、ElementsKind 单向格、Orinoco 分代垃圾回收、微任务接缝，以及 2026 年 11 月的前沿。
---

::: strings
nav.back: ← 知识索引
nav.lang: 语言
toc.label: 目录
toc.title: 目录
u.ms: {v} 毫秒
u.us: {v} 微秒
u.ns: {v} 纳秒
u.b: {v} B
u.kib: {v} KiB
u.mib: {v} MiB
u.calls: {v} 次
u.x: {v}×
u.pct: {v}%
u.none: 无
u.yes: 是
u.no: 否
:::

# V8 是怎么跑起一段 JavaScript 的 {#hero}

::: strings
kicker: 计算机 · 软件原理 · 一篇可以动手的长文
:::

在终端里敲下 <code>node bench.js</code>，几十毫秒后热循环就跑出了机器码的速度。<br>动态类型的对象没有声明过偏移量，V8 凭什么敢直接从固定地址取数，又会在什么时候瞬间退回解释器？ {.sub}

JavaScript 在写出来的时候没有任何类型注解：一个函数里的 `p.x + p.y` 今天收到的可能是整数对象，明天可能是浮点数、缺了一半字段的稀疏对象，甚至字符串。浏览器和 Node.js 背后的 V8 引擎既不能在启动时花几百毫秒把全文件编译完，也不能每次读属性都去查哈希表。这篇文章只追一个问题：**从你把 `.js` 文件交给 V8，到热循环跑进原生机器码、再到内存被静悄悄回收，中间到底发生了什么？**我们顺着代码的真实生命期往下走：先看代码怎样穿过四级执行管线，再看每个值怎样塞进一个带标签的字里，然后看动态对象如何长出固定的隐藏类和内联缓存、字节码怎样边跑边喂给编译器、猜错一次为什么立刻退回解释器、数组格子怎样单向退化、分代垃圾回收怎么把大多数停顿压到一毫秒以内，以及 V8 自己的微任务和宿主事件循环怎样接缝。 {.lead}

文中的阈值、字节布局、字节码反汇编和调试打印全部对照本机 **V8 {=v8.ver}**（随 **Node.js v{=node.ver}** 运行于 macOS arm64）实测核对；文中同时指出了它与浏览器常见开启指针压缩（Pointer Compression）和堆沙箱构建的差异，因为版本与编译开关不同会直接改变 Smi 位宽与对象字节数。页面不嵌入 V8：九个可动手模型都在 `models.js` 中按真实规则重演，并由仓库里的交叉验证脚本直接调用 `/opt/homebrew/bin/node` 的 `--print-bytecode`、`--trace-opt`、`--trace-deopt` 和 `--allow-natives-syntax` 逐项对过数。前置硬件基础可以看[[how-a-cpu-runs-a-program]]、[[how-cpu-caches-work]]、[[how-a-cpu-guesses-ahead]] 和 [[how-a-cpu-does-math]]。 {.note}

## 四级执行管线：启动速度与峰值速度的妥协 {#ch1}

::: strings
toc: 四级执行管线与懒解析
:::

V8 从来不用最强的编译器起步。页面刚打开时，绝大多数函数只跑一次甚至一次都不跑；先求立刻开跑，等某段代码证明自己够“热”，才一层层往更重的编译器送。 {.law}

下面是一个只有十来行的脚本。你在命令行敲下 `node bench.js`，主函数把十万个点传进 `addXY(p)`，最后留了一个已兑现的 `Promise`：

::: html ch1-code
code.aria: 一个最小但触发 V8 关键路径的 JavaScript 示例
code: "// node bench.js\nfunction coldHelper(v) { return v * 2 + 1; }\nfunction addXY(p) { return p.x + p.y; }\n\nconst pts = Array.from({ length: 1000 }, (_, i) => ({ x: i, y: i + 1 }));\nlet total = 0;\nfor (let r = 0; r < 200; r++) {\n  for (let i = 0; i < pts.length; i++) total += addXY(pts[i]);\n}\nPromise.resolve(total).then(v => console.log(v));"
:::

源码刚进 V8，甚至连语法树都不会一次建完。`coldHelper` 在启动时没被调用，**预解析器（PreParser）**只扫一遍它的括号和语法错误，跳过抽象语法树（AST）和字节码生成——这就是**懒解析（Lazy Parsing）**。真正要跑的 `addXY` 才会走完完整解析，变成 **Ignition** 字节码立即执行。随着调用次数增加，V8 {=v8.ver} 默认顺着四级阶梯往上爬：调用约 {=ch1.fbvThresh} 次后分配反馈向量并由 **Sparkplug** 把字节码直译成无优化基线机器码；循环背边超过 {=ch1.magOsrThresh} 次（`--invocation-count-for-maglev-osr`）或函数调用达到 {=ch1.magThresh} 次（`--invocation-count-for-maglev`）触发 **Maglev** 中层优化编译；达到 {=ch1.tfOsrThresh} 次 OSR 或 {=ch1.tfThresh} 次调用则交给 **TurboFan / Turboshaft** 做最重度优化。

::: diagram dg-pipeline keys=dg.pipeline
cap: 图 1　V8 的四级执行管线与退回通道。左侧按“热度”逐层升级，右侧虚线是猜测落空时从机器码瞬间退回 Ignition 字节码的去优化通道。
aria: 示意图：从解析器、Ignition 字节码、Sparkplug、Maglev 到 TurboFan 的五层管线，以及右侧返回 Ignition 的去优化箭头
l1: Parser / 预解析
l1s: 冷函数跳过 AST，热函数编字节码
l2: Ignition 解释器
l2s: 执行字节码并收集类型
l3: Sparkplug 基线
l3s: 逐条直译机器码（无优化）
l4: Maglev 中层 JIT
l4s: 快速 CFG 优化，比底层快十倍
l5: TurboFan / Turboshaft
l5s: 深度内联与寄存器分配
x1: 字节码
x2: 调用 ~8–12 次
x3: 调用 400 次（OSR 100）
x4: 调用 3000 次（OSR 500）
deopt: 去优化退回
:::

在这台 Apple arm64 机器上实测 `sumLoop(100)` 跑五万次（用 `--max-opt=0..3` 封顶层级）：只开 Ignition 平均每次 {=ch1.ignNs} 纳秒；Sparkplug 降到 {=ch1.spNs} 纳秒；Maglev 在后台线程只花 {=ch1.magCompileMs} 毫秒编译就降到 {=ch1.magNs} 纳秒；TurboFan 花 {=ch1.tfCompileMs} 毫秒编译到 {=ch1.tfNs} 纳秒。如果一上来就用 TurboFan 编译全文件，一段只跑 {=ch1.coldAlwaysTf} 毫秒里绝大部分都在白等编译器，而分级管线只要 {=ch1.coldTiered} 毫秒就结束了。

::: lab ch1-model
model.title: 四级编译管线与冷热代码拐点
model.how: 拖动“调用次数”和“函数字节码长度”，对比纯解释、分级升级和从第 1 次就用顶层编译的总耗时；开关“懒解析”看冷函数的解析省时。
ctl.calls: 调用次数
ctl.size: 字节码长度
ctl.lazy: 启用预解析（跳过冷函数）
cv.aria: 三种策略随调用次数变化的总耗时对比曲线，标出 Sparkplug、Maglev 和 TurboFan 的升级阈值
cv.x: 调用次数
cv.y: 累计耗时（毫秒，对数刻度）
leg.ign: 只用 Ignition
leg.tier: V8 四级升级
leg.turbo: 第 1 次就用 TurboFan
tier.ignition: Ignition
tier.sparkplug: Sparkplug
tier.maglev: Maglev
tier.turbofan: TurboFan
read.tier: 当前达到的最高层
read.tiered: V8 分级总耗时
read.ign: 纯 Ignition 耗时
read.always: 全量 TurboFan 耗时
say.cold: 只跑 {n} 次时函数还停在 <em>Ignition</em>：V8 分级耗时 {t} 毫秒；如果一上来就强行用 TurboFan 编译，光编译就要 {a} 毫秒。懒解析省去了 {p}% 的冷函数建树时间。
say.warm: 调用 {n} 次进入 <em>Sparkplug</em> 基线层：几乎零编译成本就把单次耗时压下一半以上，总耗时 {t} 毫秒（纯 Ignition 为 {i} 毫秒）。
say.hot: 调用 {n} 次跨过 400 次阈值，<em>Maglev</em> 在后台快速接管：总耗时 {t} 毫秒，相比纯解释加速 {sp}×，已经吃掉绝大部分 JIT 红利。
say.top: 调用 {n} 次跨过 3000 次阈值，<em>TurboFan / Turboshaft</em> 完成终极内联与冗余消除，总耗时 {t} 毫秒（纯 Ignition 需 {i} 毫秒，加速 {sp}×）。
:::

模型按照本机测得的各层基准速率随字节码大小做近似缩放，实际程序还会受内联深度、CPU 后台线程数和代码缓存命中影响；它只把“先开跑、再升级”这笔算术摊开在眼前。 {.take}

## 指针标签与压缩：一个数为什么有时候要占堆内存 {#ch2}

::: strings
toc: 指针标签与指针压缩
:::

JavaScript 里所有变量在栈和对象槽位里都必须长成同一个“标签字（Tagged Word）”的宽度。V8 看这个字最低的那 1 个比特：0 代表里面直接躺着一个有符号小整数（Smi），1 代表它是指向堆上对象的指针。 {.law}

因为寄存器和栈槽并不知道某个变量下一毫秒会不会从数字变成字符串，V8 把所有值统一编码。如果在 64 位架构上直接存 64 位指针，每个数组元素和对象字段都要占 8 字节，L1/L2 缓存很快就会被空指针高位塞满（参考[[how-cpu-caches-work#ch2|缓存行利用率]]）。Chrome 里的 V8 因此默认开启**指针压缩（Pointer Compression）**：把整个 V8 堆放进一段连续的 4 GiB 虚拟地址“笼子（Cage）”里，基址固定放进一个专用 CPU 寄存器，堆内所有标签值缩回 32 位偏移量——最低 1 位如果是 `0`，高 31 位就是直接内嵌的 **Smi**（范围 `−1,073,741,824` 到 `{=ch2.smi31Max}`）；最低 1 位如果是 `1`，高 31 位是笼内偏移。一旦数值带着小数（比如 `0.5`）或者超出整数上限，V8 就不得不在堆里划出一块 **HeapNumber** 盒子来装完整的 64 位 IEEE-754 浮点数（浮点数位 layout 见[[how-a-cpu-does-math#ch1]]）。

但**编译配置会改掉这些边界**。在本机实测的 Node.js v{=node.ver}（V8 {=v8.ver}）默认关闭了指针压缩（`v8_enable_pointer_compression = 0`），因此它保留了完整的 64 位标签字：Smi 占满高 32 位（上限 `{=ch2.smi32Max}`），一个 `HeapNumber` 在堆里占 {=ch2.heap64B} 字节（8 字节 `Map` 指针 + 8 字节浮点数），一个只有 `x, y` 两字段的对象占 {=ch2.obj2_64B} 字节；而开启 32 位指针压缩的浏览器里，同样这个对象只要 {=ch2.obj2_32B} 字节、`HeapNumber` 占 {=ch2.heap32B} 字节，整片堆上限钉死在约 {=ch2.heapLimitGiB} GiB 笼内。

::: diagram dg-tagging keys=dg.tagging
cap: 图 2　两种构建下的标签字编码：上方是浏览器默认的 32 位压缩字（31 位 Smi 与 4 GiB 笼内偏移），下方是本机 Node v26.12.1 实测的 64 位全指针（32 位 Smi 与指向 16 字节 HeapNumber 的指针）。
aria: 示意图：32 位指针压缩与 64 位全指针下 Smi 和 HeapObject 的比特布局及 HeapNumber 结构
m32: 32 位指针压缩（Chrome）
s31p: 31 位有符号 Smi（val << 1）
s31d: 零堆分配，范围 ±2³⁰
p31p: 31 位堆偏移量（4 GiB Cage）
p31d: 对象体积减半（20 B 两字段对象）
m64: 64 位全指针（本机 Node.js）
s32p: 32 位 Smi
s32d: 范围 ±2³¹
h64p: 64 位 HeapObject 指针
h64d: 指向堆中的装箱对象
hn1: HeapNumber（16 B）
hn2: 8 B Map* + 8 B IEEE-754 float64
:::

::: lab ch2-model
model.title: Smi 与 HeapNumber 装箱边界检查器
model.how: 选一个数字，再切换“32 位指针压缩（浏览器）”和“64 位全指针（本机 Node）”，看低位标签怎么把 2³⁰ 和 2³¹ 推进堆分配，以及两字段对象字节数怎么跟着翻倍。
ctl.preset: 输入数值
ctl.mode: 内存编码模式
mode.compressed: 32 位指针压缩
mode.full64: 64 位全指针
cv.aria: 当前数值在标签字里的位宽切分、Tag 比特与是否指向堆外 HeapNumber 的结构图
cv.tag: Tag
cv.pay: 整数载荷
cv.ptr: 堆指针偏移
cv.box: 堆上 HeapNumber 盒子
read.kind: 表示类型
read.word: 标签字十六进制
read.heap: 额外堆分配
read.obj: Point {x, y} 体积
say.smi: 数值 {val} 落在该模式的 Smi 范围内（标签位为 <em>0</em>）：直接嵌进字里的 {word}，<strong>堆分配 0 字节</strong>。一个两字段对象此时占 {obj} 字节。
say.heap: 数值 {val} 无法表示为 Smi（标签位变为 <em>1</em>）：必须读出 64 位指针去堆上分配一个 {heap} 字节的 <code>HeapNumber</code> 盒子，每次不可逃逸的新算术结果都会给垃圾回收添账。
:::

模型按 V8 常见的单数值和两属性字面量尺寸计算，没有把逃逸分析后在寄存器里拆箱（Scalar Replacement）消掉的临时 `HeapNumber` 算进去——那要等第 1 章的 Maglev 或 TurboFan 上场才发生。 {.take}

## 隐藏类（Map）与属性布局：动态对象怎么变成固定偏移量 {#ch3}

::: strings
toc: 隐藏类、Slack 追踪与字典模式
:::

JavaScript 对象没有 C 语言里的 struct 声明，但 V8 在运行时悄悄为每组相同键序的对象建出共享的“形状说明书”——`Map`（也称隐藏类）。只要顺序一致，所有对象共享同一张 `Map`，读 `p.x` 就只是基址加一个固定字节偏移。 {.law}

每次你给对象新增一个属性，V8 都会沿着 `Map` 转换树往前走一步：从空对象 `M0 {}` 加 `x` 走到 `M1 \{x\}`，再加 `y` 走到 `M2 {x, y}`。只要另一段代码也按先 `x` 后 `y` 建对象，`%HaveSameMap(a1, a2)` 就返回 `true`，两者的属性直接顺着内存里紧挨着的槽位（in-object slots）平铺。可一旦你反过来先写 `{y: 2, x: 1}`，转换树就会从根节点当场分叉出一条 `M3 -> M4`，哪怕字段名集合完全相同，`%HaveSameMap` 也立刻变成 `false`。

更隐蔽的是构造函数与 `delete`。用 `new Point(x, y)` 初始化时，V8 不知道你后面还会不会在 `this` 上添字段，前 {=ch3.slackCalls} 次调用故意预留大块冗余槽位（本机 64 位 Node 实测 `{=ch3.slackEarlySlots}` 个槽、实例占 `{=ch3.slackEarlyB}` 字节，`construction counter` 从 6 往下减）；第 7 次之后触发 **In-Object Slack Tracking** 完成缩容，直接裁剪到刚好的 `{=ch3.slackDoneSlots}` 个槽、实例缩小到 `{=ch3.slackDoneB}` 字节。相反，如果你对任何快速对象执行 `delete obj.b`，它往往退化成 `DictionaryProperties`（本机实例体降为 `{=ch3.dictObjB}` 字节壳，所有属性塞进堆外 `NameDictionary` 哈希表），以后每次读写都要算哈希。

::: diagram dg-map-tree keys=dg.map-tree
cap: 图 3　隐藏类转换树与字典退化。相同顺序走左枝共享 M2；调换 x 与 y 顺序会从根部裂出右枝 M4；执行 delete 则断开快路径，退化为 NameDictionary 哈希表。
aria: 示意图：M0 分叉成左边的 M1、M2 和右边的 M3、M4，底部 delete 操作转向字典属性模式
root: 空起始形状
off0: 偏移 +24 B
fast2: 紧邻槽位
fork: 偏移互换
del: delete b
dict1: 字典模式（NameDictionary）
dict2: 退出快路径：按字符串哈希查槽位
:::

::: lab ch3-model
model.title: 隐藏类（Map）转换树与槽位布局
model.how: 切换五种建对象场景，观察右侧 Map 树怎样共享或分叉，以及下方对象内存条里 in-object 槽位、Slack 预留空位和哈希字典的切换。
ctl.scen: 构造方式
sc.same: 同序 {x, y}
sc.reord: 乱序 {y, x}
sc.slack1: 构造函数第 1 次
sc.slack7: 第 7 次 Slack 完成
sc.dict: delete 属性
cv.aria: Map 转换树拓扑与当前对象内存槽位图
cv.slots: 对象内存布局
cv.hdr: 头 (Map/Prop/Elem)
cv.slack: 预留空槽
cv.dict: 堆外 NameDictionary 哈希表
read.map: 活跃 Map 形状
read.same: 是否共享同一 Map
read.size: 实例字节（64位/32位）
read.slack: In-object 槽（已用/总槽）
say.fast: 同序初始化或 Slack 收敛后，对象保持 <em>FastProperties</em>：所有字段直接按固定字节偏移内嵌在对象头后面，不挂堆外字典。
say.forked: 仅因为把 <code>{x, y}</code> 写成了 <code>{y, x}</code>，转换树就分叉出 <em>M4</em>，<code>%HaveSameMap</code> 为假，同样名字的两个属性字节偏移量已经互换。
say.slack: 第 1 次调用 <code>new Point()</code> 时 V8 在做 <em>Slack Tracking</em>：预留 {total} 个槽位（{size64} B），<code>construction counter</code> 归零后立即回收多余空间。
say.dict: <code>delete</code> 把对象踢出了快路径，<code>Map</code> 变成字典模板（壳 {size64} B），所有属性搬进堆外 <em>NameDictionary</em> 哈希表。
:::

模型把实例大小固定锚定在本机 V8 14.6 `%DebugPrint` 测得的默认槽位规则（对象字面量 `{}` 预留 4 槽、构造函数起手预留 10 槽）；如果用 `Object.assign` 一次性添上几十个字段，V8 还会挂出外置 `PropertyArray` 扩容。 {.take}

## 内联缓存（Inline Cache）：如何把查字典变成一条偏移加载 {#ch4}

::: strings
toc: 内联缓存：单态、多态与超态
:::

有了隐藏类还不够，字节码每次走到 `o.x` 时总不能又去顺着 `DescriptorArray` 找偏移。V8 在每个函数的 `FeedbackVector` 里给每个读属性位置配一个缓存格（`LoadIC`）：只要下次来的对象还挂着那几张 `Map`，直接比较指针后按记住的偏移量读内存。 {.law}

打开 `%DebugPrint(getX)` 观察一条简单的 `return o.x;`，你会亲眼看见槽位 `slot #0 LoadProperty` 随见过的不同 `Map` 数量走完四段状态机：刚建好时是 `UNINITIALIZED`；见到第一种形状后立刻变成 **`MONOMORPHIC`（单态）**，里面存着唯一一个弱引用 `Map` 和 `LoadHandler(is in object = 1, field index = ...)`——此时在机器码里只是一条指针比较加一条 `[rax + offset]` 加载指令；见到 2 到 **`{=ch4.maxPoly}` 种**形状时升级为 **`POLYMORPHIC`（多态）**，在 `WeakFixedArray` 里排开一张最多 4 项的线性检查表；一旦第 **5 种**不同形状挤进来，格子立刻写上 `megamorphic_symbol`，进入 **`MEGAMORPHIC`（超态）**，退到全局定长哈希 stub 表里去碰运气。在本机实测一百万次调用，`getX` 在单态下每次只需 {=ch4.monoNs} 纳秒，跨过 4 种门槛跳进超态后翻倍以上涨到 {=ch4.megaNs} 纳秒。

::: diagram dg-ic keys=dg.ic
cap: 图 4　FeedbackVector 槽位在 LoadIC 下的四段状态跃迁。单态只有 1 次指针比对；多态最多兜住 4 张 Map；第 5 张直接溢出到全局哈希桩（Megamorphic）。
aria: 示意图：LoadProperty 缓存槽从 UNINITIALIZED 到 MONOMORPHIC、POLYMORPHIC 最多 4 项、再到 MEGAMORPHIC 的跃迁
u: UNINITIALIZED（未初始化）
us: 初次执行跳进运行时慢路径查找
m: MONOMORPHIC（单态 · 1 张 Map）
ms: 1 次 Map 比较 + 直接偏移读取
p: POLYMORPHIC（多态 · 2–4 张 Map）
ps: WeakFixedArray 内顺序比对最多 4 项
g: MEGAMORPHIC（超态 · 5+ 张 Map）
gs: 退回全局哈希缓存（超态）
e1: 见到第 1 种形状
e2: 见到第 2–4 种形状
e3: 第 5 种形状溢出
:::

::: lab ch4-model
model.title: LoadIC 缓存槽状态与开销阶梯
model.how: 拖动“传入形状种类数”从 1 拉到 8，观察右半边单次开销在 4→5 处出现台阶跳升，以及左侧 FeedbackVector 槽位何时溢出为超态。
ctl.shapes: 经过该调用点的不同 Map 数
ctl.iters: 循环访问次数
cv.aria: FeedbackVector 槽位内容与不同形状数下的单次访问纳秒柱状对比
cv.x: 不同 Map 形状数
cv.y: 单次读取开销（纳秒）
cv.slot: FBV[0] 槽位
cv.hash: 全局哈希桩表
read.state: LoadIC 当前状态
read.guards: 平均 Map 比对次数
read.ns: 单次读取估算
read.total: 本批循环总耗时
say.mono: 只有 1 种形状时处于 <em>MONOMORPHIC</em>（单态）：只需 1 次指针比对就能直接从固定偏移量取数，估算单次 {ns} 纳秒。
say.poly: 遇到 {n} 种形状处于 <em>POLYMORPHIC</em>（多态）：槽位挂出 {n} 条线性守卫（上限 4），每次平均比对 {g} 个 Map，不仅比单态慢，也阻止了最激进的单态内联。
say.mega: 达到 {n} 种形状超过 4 项上限，退化为 <em>MEGAMORPHIC</em>（超态）：本地缓存槽作废，转去查全局哈希 stub 表，单次涨到 {ns} 纳秒（比单态慢 {slow}×）。
:::

模型用同一台宿主机测出的单/多/超态访问延迟做标定；真实业务里如果超态访问恰巧把热全局表也撞出冲突，或者引发相邻分支预测失败（见[[how-a-cpu-guesses-ahead#ch1]]），落差会比这里更大。 {.take}

## 字节码与累加器虚拟机：Ignition 如何边跑边写反馈账本 {#ch5}

::: strings
toc: Ignition 字节码与反馈向量
:::

从 V8 5.9 以后，Ignition 取代了早期直接从 AST 吐机器码的路径。它是一台**以单个隐式累加器（`acc`）为核心的寄存器虚拟机**：大多数指令把结果悄悄放进 `acc`，从而把整段函数的字节码压缩到十几到几十字节。 {.law}

把开篇的 `addXY(p)` 用 `--print-bytecode` 照出来，在 V8 {=v8.ver} 里一共只有 **{=ch5.addLen} 字节**、五条指令（而带 `for` 循环的 `sumLoop` 也只有 {=ch5.loopLen} 字节）。留意两件反直觉的事：第一，参数个数打印成 `Parameter count 2`（隐含的 `this` 加上 `p`，即 `a0`）；第二，几乎每条关键指令尾巴上都挂着一个 `FBV[k]` 索引——`GetNamedProperty` 不只是把 `p.x` 读进 `acc`，它还当场把刚刚查到的 `Map` 和偏移量写进 `FeedbackVector` 的第 1 号和第 3 号槽；`Add r0, FBV[0]` 不只做加法，还把输入输出的数字类型（`SignedSmall`、`Number` 还是 `Any`）记进第 0 号槽。下一章的优化编译器不读源代码，它只靠这两样东西：**BytecodeArray** 和这张边跑边攒出来的 **FeedbackVector**。

::: diagram dg-ignition keys=dg.ignition
cap: 图 5　Ignition 虚拟机执行一条字节码时的三路联动：读指令流、改写隐式累加器 acc 与局部寄存器 r0、同时把观测到的类型写回 FeedbackVector。
aria: 示意图：BytecodeArray 指令、累加器 acc 与寄存器文件、以及底部的 FeedbackVector 反馈槽
bc: BytecodeArray（13 字节反汇编）
acc: 累加器（acc）
accs: 隐式存操作结果
reg: 帧寄存器（Frame）
fbv: FeedbackVector 反馈向量
fbvs: 顺手写下 Map、IC 状态与算术类型
:::

::: lab ch5-model
model.title: 逐条单步执行 V8 14.6 真实字节码
model.how: 选一组传给 addXY(p) 的字段类型，连续点击“单步执行”，观察每条字节码怎样改写 acc、寄存器 r0 和 FeedbackVector 里的类型账本。
ctl.step: 单步执行
ctl.reset: 重置归零
ctl.input: 传入参数类型
in.smi: Smi (3, 4)
in.double: 浮点 (3.5, 4)
in.string: 字符串 ("3", 4)
cv.aria: 5 条 Ignition 字节码、累加器 acc、寄存器 r0 与三个 FeedbackVector 槽位的实时变化
cv.reg: 寄存器与反馈
read.pc: 当前偏移 / 总步数
read.acc: 累加器 acc
read.r0: 寄存器 r0
read.fbv: FBV[0] 算术反馈
say.run: 刚刚执行 <code>{op}</code>：字节码只有极短的 {len} 个字节，每一步要么搬运 <code>acc</code>，要么同时更新 <code>FeedbackVector</code> 槽位里的观测证据。
say.done: 函数返回 <em>{acc}</em>，同时把 <code>FBV[0]</code> 定格在 <em>{fbv}</em>：如果将来 Maglev 接管它，就按这份账本决定发整数加、浮点加还是字符串拼接代码。
:::

模型按 `addXY` 五条完整字节码步进执行，省略了第 8 次调用前尚未分配 `FeedbackVector` 的冷启动态（在 V8 默认设置下前 7 次调用先在解释器空跑计数，第 8 次才挂上这张表）。 {.take}

## 投机优化、OSR 与去优化：跑进机器码后为什么会突然退回 {#ch6}

::: strings
toc: 投机优化、OSR 与去优化逃生通道
:::

Maglev 和 TurboFan 之所以快，不是因为它们把 JavaScript 全能的动态语义编进了机器码，而是因为它们敢赌过去收集到的类型以后还成立——并在赌注前插上一行便宜的守卫指令；赌输了，就由去优化器当场重搭解释器栈帧退回去。 {.law}

一个函数哪怕只调用了一次、但里面有个跑了几万遍的 `for` 循环怎么办？V8 在循环回跳指令 `JumpLoop` 处设了 **OSR（On-Stack Replacement，栈上替换）** 入口：无需等函数返回再重进，在循环转过 {=ch1.magOsrThresh} 次（Maglev）或 {=ch1.tfOsrThresh} 次（TurboFan）时直接把当前的栈帧换成编译好的机器码接力往下跑。接着机器码开始裸奔——在读 `o.x` 前插一条 `CheckMaps`，在整数算术前插一条 `CheckSmi`。

现在把一个反序对象 `{y: 1, x: 2}` 塞给已经跑在 Maglev 机器码里的 `f(o)`。我们在宿主机上挂 `--trace-deopt` 实测，当场抓到了这行原日志：`[bailout (kind: deopt-eager, reason: wrong map)]`——`CheckMaps` 守卫失败，CPU 当场通过 **Eager Deoptimization（热切去优化）** 跳进 `Deoptimizer`，按照编译时附带的帧元数据把原生寄存器里的局部状态拼回 Ignition 的 `BytecodeArray @ 0` 解释器栈帧继续安全往下跑，同时把新 `Map` 补写进 `FeedbackVector` 扩宽账本，等待下次重新优化。如果在干净路径下五千次调用大约耗 {=ch6.cleanMs} 毫秒，一次晚来的形状突变加上重编译会把它推到 {=ch6.lateMs} 毫秒；而如果形状或类型不停乱抖，V8 在几次退回后会彻底给这个函数拉黑优化标记，死在冷路径上（**去优化风暴**）。

::: diagram dg-deopt keys=dg.deopt
cap: 图 6　投机机器码与守卫失败时的去优化。只要守卫 CheckMaps / CheckSmi 通过，就走左下极速通道；一旦失败，Deoptimizer 立刻照元数据重构 Ignition 栈帧接管。
aria: 示意图：Maglev 或 TurboFan 守卫指令分支，左侧通过走快路径，右侧失败走 Deoptimizer 重建解释器栈帧
jit: Maglev / TurboFan 编译后代码
ok: 通过
fast1: 极速原生通道
fail: 失败
bail1: Eager Deopt
bail2: 扩写反馈账本
ign1: 重构 Ignition 栈帧
ign2: 精确恢复字节码偏移 @pc 与 acc、r0
:::

::: lab ch6-model
model.title: 投机升级与去优化抖动轨迹追踪
model.how: 选择四种输入流场景，再切换是否启用 Maglev 中层 JIT，观察 5000 次调用内每条轨迹怎样升级、何处发生去优化跌落，以及无 Maglev 时掉回解释器的落差。
ctl.scen: 输入流场景
sc.clean: 干净单态 Smi
sc.late: 第 3500 次突发异形 Map
sc.smi: 整数中途溢出成小数
sc.storm: 高频切换形状（去优化循环）
ctl.maglev: 启用 Maglev 中层 JIT（V8 14.6 默认）
cv.aria: 五千次调用过程中单次耗时随调用序号的阶梯跃迁与去优化尖峰
cv.x: 调用序号
cv.y: 单次执行耗时（纳秒，对数刻度）
tier.ignition: Ignition
tier.sparkplug: Sparkplug
tier.maglev: Maglev
tier.turbofan: TurboFan
reason.none: 无
reason.wrong_map: wrong map (形状变化)
reason.not_smi: not a Smi (非小整数)
reason.deopt_loop: deopt_loop (停止优化)
read.tier: 最终稳定层
read.deopts: 去优化次数
read.total: 5000 次总耗时
read.overhead: 相对干净单态额外开销
say.clean: 5000 次全程守卫全中，<em>0 次去优化</em>：先经 Sparkplug、Maglev 再升到 TurboFan，总耗时 {tot} 毫秒。
say.deopt: 在途中撞上 <em>{reason}</em> 导致 {cnt} 次去优化跌回 Ignition；重新扩宽反馈后恢复优化，但多付出了 {over} 毫秒的重编与回退代价。
say.thrash: 连续发生 {cnt} 次去优化触发 V8 保护机制，<em>停止继续优化该函数</em>：后续调用被迫长期滞留在慢速层，总耗时飙升。
:::

模型把重编译和帧重建代价合并成确定性脉冲，省略了现实中懒去优化（Lazy Deopt，由依赖的原型链或全局单元格改动异步触发）对多个调用栈帧的批量标记。 {.take}

## 数组与 ElementsKind：为什么稀疏洞和混合类型是单向陷阱 {#ch7}

::: strings
toc: 数组 ElementsKind 单向格
:::

在 V8 里，数组不仅是连续内存，它的下标存储格式本身也编码在 `Map` 里的 `ElementsKind` 字段中：从最紧凑的纯小整数一路退化到带洞通用数组甚至哈希字典，这条迁移格（Lattice）**严格单向、只降不升**。 {.law}

新建 `[1, 2, 3]` 时，数组挂着最快的 `PACKED_SMI_ELEMENTS`——内存里紧挨着放三个直接整数，没有任何空洞，也不用越过数组找原型链。一旦你往里面 `.push(1.5)`，整个底层存储被迫扩成 `PACKED_DOUBLE_ELEMENTS`，改存裸 64 位 IEEE-754 浮点数（注意：这时单个从里面取出来的元素在递给外部时反而要装箱成 `HeapNumber`）。要是接着跳着写 `arr[5] = 2.5`，中间未赋值的下标 3 和 4 会填上特殊的哨兵值 `the_hole`，数组永久掉进 `HOLEY_DOUBLE_ELEMENTS`；如果再 `.push('hi')`，它又一路滑进 `HOLEY_ELEMENTS`，从此既装普通标签指针又要每次遇到洞就沿着 `Array.prototype` 向上查。即使你事后写 `arr.length = 3` 把尾部全截掉、把前三项全改回整数，我们在本机 V8 14.6 用 `%HasSmiElements` 与 `%HasHoleyElements` 实测证明：**它绝对不会恢复成 `PACKED_SMI_ELEMENTS`**。在本机实测一千个元素求五千遍，最快的紧凑整数数组每元素只要 {=ch7.smiArrNs} 纳秒，退到紧凑双精度是 {=ch7.dblArrNs} 纳秒，带洞双精度 {=ch7.holeyArrNs} 纳秒，而超大跨度下标落进 `DICTIONARY_ELEMENTS` 则飙到 {=ch7.dictArrNs} 纳秒。

::: diagram dg-elements keys=dg.elements
cap: 图 7　V8 的 ElementsKind 单向转化格。从左上角最紧凑的整数数组出发，无论向右混入浮点/对象还是向下产生空洞，箭头全都单向不可逆。
aria: 示意图：PACKED_SMI、PACKED_DOUBLE、PACKED 与下方对应的三个 HOLEY 状态及最底部 DICTIONARY_ELEMENTS 组成的单向格子图
ps: 紧凑小整数
pd: 紧凑浮点
pt: 紧凑指针
hs: 含洞整数
hd: 含洞浮点
ht: 含洞查原型
dict: 稀疏哈希表（大跨度触发）
:::

::: lab ch7-model
model.title: ElementsKind 单向退化模拟器
model.how: 依次点击按钮对数组 [1, 2, 3] 做真实变更，尤其试试先“制造空洞 [5]=2.5”或“push('hi')”后再点“截回 length=3”，验证为什么再也回不到 PACKED_SMI_ELEMENTS。
ctl.pushSmi: push(4)
ctl.pushDbl: push(1.5)
ctl.hole: 跳下标 [5]=2.5
ctl.pushStr: push('hi')
ctl.shrink: 截断 length=3
ctl.sparse: 稀疏 [100000]=1
ctl.reset: 重置 [1,2,3]
cv.aria: 七格 ElementsKind 转化路径高亮与当前底层槽位布局示意图
cv.back: 底层数组内存
read.kind: 当前 ElementsKind
read.packed: 是否紧凑无洞
read.len: 数组 length
read.cost: 实测遍历基准每元素
say.smi: 数组处于最快状态 <em>PACKED_SMI_ELEMENTS</em>：所有槽位紧邻存放纯整数，遍历循环不用拆箱也不用防洞检查。
say.double: 混入小数后转为 <em>PACKED_DOUBLE_ELEMENTS</em>：底层直接铺开 64 位原生浮点数，虽然紧凑，但单个读出给需要通用值的调用方时必须装箱。
say.holey: 出现了未赋值的空隙 <em>the_hole</em>！进入 <em>{kind}</em> 后每次迭代遇到空洞都得检查是不是原型链上继承了属性，速度陡降。
say.tagged: 混入字符串后退入通用标签指针数组（<em>{kind}</em>），连续数字的算术专有优化全被封掉。
say.dict: 巨大跳跃下标触发 <em>DICTIONARY_ELEMENTS</em>：放弃连续数组，改用哈希表按数字键查找，随机读取开销暴涨几十倍。
say.stuck: 注意看：就算你把 <code>length</code> 截回 3 并全改成整数，<em>ElementsKind 依旧卡在 {kind}</em>——V8 从不沿着转化格往回升级。
:::

各状态的每元素读取耗时按本机 V8 14.6 数组求和微基准标定；实际引擎里，如果循环从 `0` 严格走到 `length - 1` 且编译期证明不会越界，Maglev 有时还能消掉部分范围检查，但 `the_hole` 和原型链污染守卫依然去不掉。 {.take}

## Orinoco 分代与并发垃圾回收：为什么大多停顿不到一毫秒，偶尔却卡几十毫秒 {#ch8}

::: strings
toc: Orinoco 分代与并发垃圾回收
:::

在真实 JS 程序里，绝大部分临时对象活不过几十微秒。V8 的 **Orinoco** 垃圾回收器把堆切成两代：新生代小而短命，用极快指针碰撞分配和零点几毫秒的复制收割；老生代大而长寿，靠三色并发标记加整理保底，一旦失控就会拉出几十毫秒的全停顿。 {.law}

新建的小对象首先落在只占几百 KiB 到几 MiB 的 **新生代（New Space）**（本机刚启动的 Node 进程实测 `new_space` 初始为 {=ch8.newSpaceKiB} KiB、`old_space` 已用 {=ch8.oldUsedMiB} MiB）。指针只需简单往前移一格就完成了分配。一旦填满，**Scavenger（清道夫）** 启动 Cheney 半区复制算法：把 `From-space` 里还活着的对象一口气拷进空的 `To-space`，整片 `From-space` 瞬间清零，停顿只和“活下来的少数对象”成正比——在宿主机挂 `--trace-gc` 连续抓取，实测每次 Scavenge 停顿只有 **{=ch8.scavLoMs} 到 {=ch8.scavHiMs} 毫秒**。熬过两轮 Scavenge 还活着的对象会**晋升（Promote）**进 **老生代（Old Space）**。

老生代装得太大，复制一半空间太浪费，于是 Orinoco 改用 **Mark-Sweep-Compact（标记-清除-整理）**：工作线程跟主线程**并发（Concurrent）**跑经典的**三色标记**——白（未访问）、灰（已发现但子引用没扫完）、黑（彻底扫完）。但主线程在并发期间可能把一个黑对象的字段改成指向白对象，为了让回收器不漏杀它，V8 在每次指针写入前插了一条极短的 **写屏障（Write Barrier）**，当场把那个白对象涂灰或记进老指新集合（`RememberedSet`）。万一内存晋升太猛、并发标记追不上，V8 只能把主线程彻底刹停做全量整理（Major GC），停顿一下拉高到数十毫秒。

::: diagram dg-gc keys=dg.gc
cap: 图 8　Orinoco 分代堆结构。上方新生代只把少部分活对象从 From 拷去 To（或由 MinorMS 原地标记）；熬过两轮后晋升下方老生代，老指新引用靠写屏障记账。
aria: 示意图：上方新生代 From-space 到 To-space 的复制和晋升箭头，以及下方老生代的三色标记与写屏障回指箭头
yg: 新生代 NewSpace（半区复制 / MinorMS）
from: From 分配区
to: To 存活区
promo: 活过 2 轮晋升
wb: 写屏障（Old → New）
og: 老生代 OldSpace（Mark-Sweep-Compact）
tri: 三色标记：白(待查) → 灰(栈) → 黑(完)
conc: 并发工作标记 + 增量清扫
:::

::: lab ch8-model
model.title: Orinoco 分代晋升与停顿模拟器
model.how: 调高“每步分配速率”或“对象存活率”，再点击“推进 10 轮”或切换年轻代策略（Scavenger 复制 vs MinorMS 标记清扫），看每次回收是 sub-ms 尖刺还是触发老生代 Major Mark-Compact 大停顿。
ctl.alloc: 分配速率 (KiB/轮)
ctl.surv: 短期存活率 (%)
ctl.mode: 年轻代收集器
mode.scav: Scavenger (双半区复制)
mode.minorms: MinorMS (标记清扫)
ctl.step: 推进 10 轮
ctl.major: 强制 Major GC
ctl.reset: 重置堆
cv.aria: 新生代与老生代容量水位条，以及最近各轮回收停顿耗时柱状图
cv.x: 模拟时间步
cv.y: STW 停顿时间（毫秒）
cv.newbar: NewSpace
cv.oldbar: OldSpace
read.new: 新生代占用
read.old: 老生代占用
read.pause: 最近一次停顿
read.max: 历史最大停顿
say.scavenge: <em>Scavenger</em> 只复制占少数百分比的存活对象，最近一次年轻代停顿仅 {p} 毫秒；老生代目前占 {old} KiB（共记录 {wb} 条老指新写屏障）。
say.minorms: <em>MinorMS</em> 省去了留出一半空半区的内存开销并支持并发标记年轻代，最近一次年轻代 STW 停顿压低到 {p} 毫秒。
say.major: <em>触发老生代 Major Mark-Compact！</em>由于晋升或老生代达到上限，必须整片扫描与压缩碎片，STW 主线程停顿一下跳到 {p} 毫秒。
:::

模型把老生代触发阈值按 8 MiB 演示尺度缩比以便在十几步内观察到 Major GC 峰；现实 Node/Chrome 堆上阈值会根据历史分配速率动态扩张到几十 MiB 到数 GiB，大数组还会直接走进 `LargeObjectSpace`（大对象空间）。 {.take}

## 事件循环与微任务接缝：V8 什么时候才肯把控制权还给宿主 {#ch9}

::: strings
toc: 事件循环与微任务接缝
:::

V8 引擎自己既没有 `setTimeout`，也不知道网卡和磁盘在哪。V8 只管两件事：正在跑的**调用栈（Call Stack）**和一条**微任务队列（MicrotaskQueue）**——而只要微任务队列还没彻底排空，宿主（Node 里的 libuv 或浏览器的渲染调度）就永远拿不到下一个宏任务。 {.law}

一次完整的 JavaScript 回合（Turn）从宿主挑出一个宏任务回调函数开始。同步脚本一路运行、压栈出栈直到调用栈彻底见底。紧接着在返回宿主之前，V8 必须跑一遍 **MicrotaskCheckpoint**：在 Node.js 里会先排空 `process.nextTick` 队列，然后一口气排空所有 `Promise.then` 和 `queueMicrotask` 任务。关键规则是：**微任务在执行途中新挂上去的微任务，也会在本次检查点里一并执行完**。我在本机 Node v{=node.ver} 实测开篇示例的执行顺序严格锁定为：`main.js (sync) -> nextTick -> Promise.then -> queueMicrotask -> setImmediate -> setTimeout(0)`。这也埋下了一个经典陷阱——如果某个 `Promise.then` 递归不断往队列尾端塞新的 `Promise.then`，调用栈虽然每次都见底了，但 `MicrotaskCheckpoint` 永远出不来，`setTimeout`、I/O 回调甚至浏览器下一帧重绘都会被彻底**饿死（Starvation）**。

::: diagram dg-eventloop keys=dg.eventloop
cap: 图 9　V8 与宿主（libuv / 浏览器）之间的控制权交接缝。右边宿主每轮只递给 V8 一个回调；只要左边微任务队列不空，控制权就回不到右边。
aria: 示意图：左侧 V8 调用栈和微任务检查点与右侧宿主 libuv 的 Timers、Poll、Check 阶段之间的控制权转移环路
v8: V8 引擎内部
stack: 调用栈
stacks: 跑完同步栈
micro: MicrotaskCheckpoint
micros: 清空微任务
host: 宿主 libuv
timers: Timers
poll: Poll (I/O)
check: Check
macro: 宏任务阶段
seam: 接缝：微任务未空绝不放权给宿主
:::

::: lab ch9-model
model.title: 事件循环与微任务饥饿边界单步追踪
model.how: 选好三种场景（标准单轮、嵌套微任务、或递归 Promise 饥饿），连续点击“单步推进”，观察 MicrotaskCheckpoint 怎样先于所有宏任务抢占控制权，以及递归微任务如何把 setTimeout 死死锁住。
ctl.scen: 执行场景
sc.std: 标准单轮（Node v26 实测）
sc.nest: 嵌套微任务（深度 2）
sc.starve: 递归 Promise 饥饿
ctl.step: 单步推进
ctl.reset: 重置队列
cv.aria: V8 调用栈、nextTick 队列、Promise 微任务队列与 libuv 宏任务阶段队列的实时排空示意图
cv.stack: 调用栈
cv.next: nextTick
cv.micro: 微任务
cv.macro: 宏任务
cv.exec: 执行轨迹
phase.sync: 同步栈
phase.nextTick: nextTick 队列
phase.microtask: 微任务检查点
phase.starved: 微任务锁死
phase.macrotask: 宿主宏任务
phase.done: 本轮完成
read.phase: 当前所处阶段
read.micro: 剩余微任务
read.macro: 剩余宏任务
read.done: 已执行任务数
say.running: 第 {step} 步正在处理 <em>{phase}</em>：只要左侧微任务队列里还有条目，<code>MicrotaskCheckpoint</code> 就不会放权让右侧的宏任务执行。
say.starved: <em>微任务饥饿锁死！</em>每个 <code>Promise.then</code> 都往队列里再挂一个微任务，V8 永远出不了 <code>MicrotaskCheckpoint</code>，右侧的 <code>setImmediate</code> 和 <code>setTimeout(0)</code> 被无限饿死。
say.done: 本轮全部排空，严格输出：<code>{order}</code>——所有微任务都在第一个宏任务接手前已经跑完。
:::

模型展示的是 Node.js 的 `process.nextTick` 与 libuv Check/Timers 典型接缝；浏览器环境没有 `nextTick`，而是把微任务检查点嵌在每个任务回调与每一帧 `requestAnimationFrame` 渲染之前（如果两个计时器恰好在同一毫秒到期，顺序还取决于宿主调度精度）。只有一个线程，为什么仍会有并发错误，见[[why-concurrent-programs-break#ch7|《两个线程为什么会把程序弄坏》第 7 章]]。 {.take}

## 前沿在哪（2026 年 11 月） {#ch10}

::: strings
toc: 前沿在哪（2026 年 11 月）
:::

到了 2026 年底，V8 正在拆掉用了十多年的“节点海（Sea of Nodes）”编译器中间表示，把 Maglev 与 Turboshaft 合流；同时在 Chrome 上用虚拟地址沙箱锁住内存破坏漏洞，并把原生栈切换铺给了 WebAssembly JSPI。 {.law}

### 已确立 {#h.est .sub3}

- 四级分级执行（解析 + Ignition 解释器 → Sparkplug 基线 → 中层优化器 → 顶层优化器）、基于 `Map` 转换树的隐藏类与内联缓存（最高 4 项多态，第 5 项退回超态）、只降不升的 `ElementsKind` 转换格、Orinoco 分代复制/三色并发回收与写屏障，以及微任务检查点必须在下一宏任务之前彻底排空的语义，已是多年稳定运行的工程基石。 {#e1}
- 2020 年起在 64 位桌面端默认落地的 **Pointer Compression（指针压缩）** 把标签字压回 32 位偏移、配合 4 GiB 地址笼把堆体积和 L1/L2 缓存占用砍掉近半（V8 官方博客 2020）。 {#e2}

### 已经做出来的 {#h.demo .sub3}

- **Maglev 中层 JIT 全面成为默认支柱**：从 Chrome 117 起启用（v8.dev 官方记录其编译速度比 TurboFan 快 10–100 倍）。在本次实测的 V8 {=v8.ver}（Node v{=node.ver}，2026 年 11 月 21 日核对）上，`--maglev`、`--maglev-inlining`、`--maglev-loop-peeling` 默认全部开启，调用 400 次或循环 100 次即接管代码。 {#d1}
- **Turboshaft CFG 中间表示接管后端**：V8 团队在 2025 年初发表《Land ahoy: leaving the Sea of Nodes》（v8.dev）正式淘汰 TurboFan 沿用十年的复杂 Sea of Nodes 图结构，改用更规整的控制流图（CFG）架构 **Turboshaft**。在宿主机 V8 {=v8.ver} 上，`--turboshaft` 已默认开启（接管 JS 优化后端及 WebAssembly 管线）。 {#d2}
- **V8 Heap Sandbox（堆沙箱）上线**：2024 年 4 月（Chrome 123，v8.dev/blog/sandbox）正式转正并纳入 Chrome 漏洞赏金计划。它通过虚拟地址隔离区（如 1 TB 沙箱边界）与带边界索引的外部指针表，把 JIT 类型混淆引发的内存越界困死在进程沙箱内，防止逃逸篡改宿主进程内存。需要注意：宿主级服务器端运行时可选关闭它——比如本机 Node v{=node.ver} CLI 构建实测 `v8_enable_sandbox = 0`。 {#d3}
- **WebAssembly JSPI（JavaScript Promise Integration）正式交付**：无需像以前那样用 Binaryen Asyncify 改写全部 Wasm 字节码，原生依靠 V8 栈切换让同步 C/Rust Wasm 代码直接 `await` JS 的 `Promise`（`new WebAssembly.Suspending(fn)` 与 `WebAssembly.promising(fn)`）。该能力已在 Chrome 137+ 默认放行，并在本机 V8 {=v8.ver} / Node v{=node.ver} 上实测默认可用。 {#d4}

### 规范、计划与实验标志 {#h.claim .sub3}

- **Turbolev（把 Maglev 前端直接喂给 Turboshaft 后端）**：在宿主机 V8 {=v8.ver} 的 CLI 选项里能直接看到 `--turbolev`（说明写着“用 Maglev + Turboshaft 组合替代 TurboFan 作为第 4 级”），但默认仍处于 `--no-turbolev` 关闭状态，属工程演进中的替代路径，何时全面替代老 TurboFan 前端尚未写进 Node 默认配置。 {#c1}
- **MinorMS（年轻代标记-清扫）**：通过 `--minor-ms` 控制，旨在把年轻代从需要预留一半空白空间的半区复制（Scavenger）改造成支持并发标记的原地标记-清扫，省掉移动设备上的半区空间浪费。在本机 V8 {=v8.ver} 上默认仍是 `--no-minor-ms`，虽已内置完整 `--concurrent-minor-ms-marking` 参数簇，仍处于分场景启用期。 {#c2}

尚未解决的老账：极度多态的通用库代码依旧容易在 5 种形状后落入超态或反复去优化；V8 堆沙箱里的外部指针表间接寻址对高频 DOM/WebAssembly 跨边界调用带来额外微小延迟成本；微任务递归饿死宏任务由语言语义决定，引擎本身无法替代码强行打断。

引擎版本、编译参数和实验开关一直在变：这一章的所有版本号和开关状态只代表 **2026 年 11 月** 对宿主机 V8 {=v8.ver} 与公开文档的核对结果。 {.take}

## 收尾：JavaScript 卡顿或慢了，先问三件事 {#ch11}

::: strings
toc: 收尾：先问三件事
:::

写业务代码时不必背下 V8 的几百个开关。程序突然慢了或者掉帧，先问这三件事：对象的形状是不是在路上分叉溢出了？数组或变量类型是不是踩中了去优化和单向降级？还是把垃圾回收和微任务逼成了堵门的大塞车？ {.law}

{.qs}
- **对象形状和内联缓存守住了吗？**热函数里尽量按相同字段顺序初始化对象、用构造函数或类在开头把属性一次添齐（第 3 章）；千万别用 `delete` 删快对象里的键，也别把 5 种以上形状的对象塞进同一个热读取点（第 4 章）。 {#q1}
- **有没有逼出去优化或数组单向降级？**别拿同一个变量先装整数又装小数甚至字符串，否则 `CheckSmi` 和 `Add` 的单态假设一破就会退回 Ignition（第 6 章）；数组避开跳着赋值留空洞，更不要依赖“删掉元素就会变回快整数数组”（第 7 章）。 {#q2}
- **是在短命小对象还是微任务接缝上卡住了？**热循环里频繁新建无法标量替换的装箱浮点或短命大对象，会把压力推进老生代拉出几十毫秒的 Mark-Compact 全停顿（第 8 章）；而一条递归不停的新增 `Promise.then`，则会在不触发任何报错的情况下把整条事件循环与页面重绘彻底饿死（第 9 章）。 {#q3}

一句话：V8 不是一台按行读文本的小翻译器，而是一套靠“先低成本开跑、边跑边记账、顺着单向形状假设一路提速、猜错再立刻按快照安全退回”的动态引擎。快和卡，都能顺着这张账本落到某一个具体的 `Map`、缓存槽、数组标签或者队列边界上。 {#sum .sum}

相关的硬件基础文章：[[how-a-cpu-runs-a-program]]（机器码、寄存器和流水线），[[how-cpu-caches-work]]（为什么对象体积减半和连续数组能吃满缓存行），[[how-a-cpu-guesses-ahead]]（硬件分支预测和软件 JIT 守卫是同一个思路），[[how-a-cpu-does-math]]（IEEE-754 双精度浮点数在堆盒子里长什么样）。 {#links}

::: footer
**来源。**宿主机实测版本：Node.js v{=node.ver} 内置 **V8 {=v8.ver}**（macOS arm64，2026 年 11 月 21 日运行 `--help --v8-options`、`--allow-natives-syntax`、`--print-bytecode`、`--trace-opt`、`--trace-deopt`、`--trace-gc` 与 `v8.getHeapStatistics()` 核对）。编译器与运行时公开技术说明：V8 官方博客 *Ignition: An Interpreter for V8*（2016）、*Pointer Compression in V8*（2020）、*Sparkplug — a non-optimizing JavaScript compiler*（2021）、*Maglev — V8's Fastest Optimizing JIT*（2023）、*The V8 Sandbox*（2024-04-04）、*Land ahoy: leaving the Sea of Nodes*（2025）、*JavaScript Promise Integration (JSPI)*；Orinoco 垃圾回收设计文档（v8.dev/blog/trash-talk）；ECMA-262 规范（Jobs and HostEnqueuePromiseJob）与 Node.js / libuv 事件循环文档。

**模型。**页面不加载外部库也不内嵌 V8。第 1–9 章的管线阶梯、标签字编码、隐藏类转换树、内联缓存状态机、Ignition 反汇编字节码步进、去优化轨迹、ElementsKind 单向格、Orinoco 分代水位与事件循环接缝全部在 `models.js` 里重写；仓库内的 `tools/crosscheck.cjs` 直接调起 `/opt/homebrew/bin/node` 验证了 47 项真实行为边界与调试输出并记录在 `BRIEF.md`。第 1、4、7 章里的单次纳秒延迟是在宿主机 Apple arm64 上测得的基准，仅用作可观测的参数默认值。这篇文章由 Antigravity 编写。
:::
