---
lang: en
---

::: strings
doc.title: Why Compute Waits for Memory · an interactive long essay
doc.desc: A processor can execute quadrillions of operations per second, so why does it spend most of its time waiting for memory? Ten interactive models covering the 5-stage pipeline, cache simulators, matrix tiling, the memory wall, Little's Law, the roofline model, LLM inference, HBM4, and the energy frontier.
nav.back: ← Knowledge Index
nav.lang: Language
:::

::: prose hero
Computing · Systems & Architecture · an interactive long essay {#hero.kicker .kicker tag=div i18n=text}
:::

# Why Compute Waits for Memory {#hero.title}

::: prose hero-2
Processors can run quadrillions of operations per second.<br>Why do AI chips and your computer spend most of their time idling? {#hero.sub .sub}

Pick up the spec sheet of any modern AI chip: nearly a quadrillion floating-point operations per second. It sounds impossibly fast. Yet when you actually run programs—especially when asking a large language model to produce text token by token—the arithmetic units often sit idle more than 90% of the time. This essay asks one question: **if raw compute is already unimaginably fast, why does compute spend its life waiting for memory?** Below are ten interactive models you can drive yourself. By the end, you will see that the answer boils down to three things: **physical distance** (fetching a number is hundreds of times slower and costs hundreds of times more energy than computing with it), **the widening gap** (compute speed has grown vastly faster than memory bandwidth), and **reuse** (from CPU caches to batching, every major system optimization is fundamentally about moving data as few times as possible). {#hero.lead .lead}

This page was written by an AI. Each model implements a standard computer architecture equation or a small-scale simulator (pipeline, set-associative cache, roofline, Little's Law, etc.) rather than canned animations. Real chips also feature out-of-order execution, hardware prefetchers, and compiler scheduling; each chapter concludes with explicit notes on the simplifications made. All hardware specifications and frontier figures cite their sources and verification dates (as of November 2026). {#hero.note .note}
:::

::: strings
toc.label: Contents
:::

## Contents {#toc.title}

::: strings
ch1.title: Bubbles in the Pipeline
ch2.title: Memory Is Far Away: Latency Ladders and Cache Hits
ch3.title: Locality and Tiling: The Same Algorithm, Ten Times the Traffic
ch4.title: The Memory Wall and Little's Law: Latency, Bandwidth, and Concurrency
ch5.title: Why Adding Cores Isn't Enough: Dennard, Amdahl, and the Shared Bus
ch6.title: From Single Core to Systolic Array: Why AI Chips Look Like This
ch7.title: The Roofline Model: Where the Real Ceiling Lies
ch8.title: Why LLM Inference Is Constantly Waiting for Memory
ch9.title: The Energy Bill of Moving a Bit and the Interconnect Ladder
ch10.title: Where the Frontier Lies (as of November 2026)
ch11.title: Next Time a Program Slows Down or a Chip Is Announced, Ask These Four Questions
:::

::: prose ch1
Modern processors break each instruction into five staggered stages like a factory assembly line; but if just one instruction stalls waiting for memory, every instruction behind it gets stuck, and the arithmetic units are forced to swallow bubbles. {#ch1.law .law}

In <a href="../switches-that-compute/#ch9">How a Pile of Switches Learned to Do Arithmetic</a>, a computer fetches instructions and computes numbers tick by tick against a clock. If hardware waited for each instruction to finish completely before starting the next, most execution units would sit idle. A classic RISC processor splits each instruction across a five-stage pipeline: **Instruction Fetch (IF) → Instruction Decode (ID) → Execute (EX) → Memory Access (MEM) → Write-back (WB)**. Ideally, once the pipeline fills, one instruction retires every single clock cycle, giving an average throughput of 1 cycle per instruction. {#ch1.p1}

Real-world programs, however, run into two obstacles: an instruction often needs a value that was just computed or fetched by the preceding instruction (data dependency), and if the target value is not already in the L1 cache right next to the core, the MEM stage stretches from 1 cycle to dozens or even hundreds of cycles. In the 6-instruction loop below, the first instruction <code>LD</code> loads into register <code>R1</code>, and the very next instruction <code>ADD</code> immediately consumes <code>R1</code>. {#ch1.p2}
:::

::: prose ch1-2
### 5-Stage Pipeline and Memory Stall Simulator {#ch1.model.title}

Toggle the memory latency (from 1 cycle on an L1 hit to 200 cycles on a DRAM miss) and the “Data Forwarding” switch, then step or play. Red boxes are pipeline stall bubbles caused by waiting on memory; gold boxes are bubbles waiting on arithmetic results. {#ch1.model.how .how}
:::

::: strings
ch1.model.aria: 5-stage pipeline instruction timing chart showing instruction states across IF, ID, EX, MEM, and WB stages with stall bubbles
ch1.leg.work: Normal progress
ch1.leg.memwait: Memory stall bubble
ch1.leg.aluwait: Arithmetic stall bubble
ch1.ctl.mem: Memory latency
ch1.opt.l1: L1 hit (1 cycle)
ch1.opt.l2: L2 hit (12 cycles)
ch1.opt.l3: L3 hit (40 cycles)
ch1.opt.dram: DRAM miss (200 cycles)
ch1.ctl.fwd: Enable data forwarding
ch1.btn.step: Step +1 cycle
ch1.btn.play: Auto play
ch1.btn.reset: Reset
ch1.read.cyc: Total cycles
ch1.read.cpi: Cycles per instruction (CPI)
ch1.read.wait: Stall fraction
ch1.read.work: Active execution fraction
:::

::: prose ch1-3
Running this 6-instruction loop through the simulator: an L1 hit (1 cycle) with forwarding takes only 11 cycles (9.1% stalls); disabling forwarding immediately pushes it to 18 cycles; and a single main memory miss (200 cycles) sends the total duration jumping to 210 cycles—where 200 cycles (95.2%) of pipeline time are wasted swallowing bubbles. {#ch1.p3}

**Model simplifications:** This is an in-order, single-issue 5-stage pipeline (the classic Hennessy–Patterson teaching model). High-performance modern CPUs use out-of-order execution and branch prediction to find hundreds of independent instructions to fill vacant slots, but once the instruction window fills with dependent operations, they still grind to a halt. {#ch1.limit .take}
:::

::: strings
ch1.btn.pause: Pause
ch1.cv.stage: Stage
ch1.cv.cycle: Cycle {c} / {tot}
ch1.cv.stall: Bubble
ch1.cv.memstall: Wait MEM
ch1.say.l1f: L1 hit with forwarding enabled: 6 instructions take {cyc} cycles (CPI {cpi}), with only 1 load-use interlock bubble, resulting in {wait}% stall time.
ch1.say.nofwd: With forwarding disabled, subsequent instructions must wait until the previous one completes WB to write back to the register: total time rises to {cyc} cycles (CPI {cpi}), and stalls reach {wait}%.
ch1.say.miss: When a {m}-cycle memory miss occurs, instruction I1 (the second instruction) is completely blocked in the ID stage, turning the entire pipeline into a prolonged stall: total execution takes {cyc} cycles, CPI jumps to {cpi}, and {wait}% of cycles are spent idling for memory.
:::

::: prose ch2
A computation takes under a nanosecond, but fetching a number from main memory takes dozens of nanoseconds; sequential access consumes an entire cache line completely, while strided jumping leaves every read waiting in vain. {#ch2.law .law}

Why is memory so much slower? Because **main memory (DRAM)** built from capacitor arrays is dense and cheap, but charging and discharging to read a bit takes tens of nanoseconds, and signals must travel across copper PCB traces and in and out of chip pins. By contrast, **static cache (SRAM)** sitting right next to the processor core uses six transistors per bit and can be read in a nanosecond or two—at the cost of consuming vastly more silicon area and offering orders of magnitude less capacity. Chips are therefore built as a pyramid: closer means smaller and faster; farther means larger and slower. {#ch2.p1}

If we scale 1 clock cycle of a ~3.3 GHz processor (~0.3 nanoseconds) up to **1 second** in human time, the physical chasm across levels becomes immediately intuitive: {#ch2.p2}
:::

::: prose ch2-2
### Memory Hierarchy Latency Scaled to Human Time {#ch2.lv.title}

Toggle between logarithmic and linear scales. On a linear scale, solid-state drives crush all other levels into invisible single pixels, but the practical gap is equally stark across the 80× span between L1 (1 ns) and DRAM (80 ns). {#ch2.lv.how .how}
:::

::: strings
ch2.lv.aria: Horizontal bar chart comparing access latencies across L1, L2, L3, DRAM main memory, and NVMe SSD
ch2.lv.scale: Scale
ch2.lv.log: Logarithmic
ch2.lv.lin: Linear
ch2.lv.r1: L1 Cache (~3.3 s · grab from desk)
ch2.lv.r2: L2 Cache (~13.3 s · walk down the hall)
ch2.lv.r3: DRAM Main Memory (~4.4 min · walk down the block)
ch2.lv.r4: NVMe SSD (~2.7 days · road trip to another city)
:::

::: prose ch2-3
### Real Cache Simulator: Row-Major vs Column-Major Matrix Traversal {#ch2.model.title}

This is a real set-associative LRU cache sequentially reading a 16×16 double-precision matrix (2,048 bytes total, 8 bytes per element). Toggle “Row-major” or “Column-major”, adjust cache size, line size, and associativity, or click the button to benchmark both traversals on a large array directly in your browser. {#ch2.model.how .how}
:::

::: strings
ch2.model.aria: Left side shows cache hits (green) and misses (red) for each cell in a 16x16 matrix; right side shows cache set occupancy and miss rate
ch2.leg.hit: Cache hit
ch2.leg.miss: Cache miss (triggers line fetch)
ch2.ctl.ord: Traversal order
ch2.opt.row: Row-major
ch2.opt.col: Column-major
ch2.ctl.cap: Cache size
ch2.ctl.blk: Cache line size
ch2.ctl.way: Associativity
ch2.opt.w1: 1-way direct mapped
ch2.opt.w2: 2-way set associative
ch2.opt.w4: 4-way set associative
ch2.btn.bench: Benchmark speed ratio in browser
ch2.read.hits: Cache hits
ch2.read.miss: Cache misses (fraction)
ch2.read.bytes: DRAM bytes transferred
ch2.read.ratio: Browser measured time ratio (col ÷ row)
:::

::: prose ch2-4
When hardware fetches data from memory, it never fetches just 8 bytes; it fetches an entire **cache line (typically 64 bytes)** at once. In a default 1 KB direct-mapped cache with 64-byte lines: traversing a 16×16 matrix row-wise (256 reads) misses only **32 times** (a 12.5% miss rate, transferring exactly 2,048 bytes). Switching to column-major traversal with the exact same number of additions causes misses to explode to **256 times** (a 100% miss rate, transferring 16,384 bytes—a massive **8×** increase in data movement). (With larger matrices or strides that match a multiple of a 1-way cache's capacity, conflict misses evict lines even before capacity is full—higher associativity exists specifically to prevent that.) How each cache level works inside is in <a href="../how-cpu-caches-work/">How a CPU's Three Levels of Cache Work</a>. {#ch2.p3}

**Benchmarking notes and simplifications:** Real CPUs feature hardware stride prefetchers and JavaScript engines perform array bounds checking, so the column/row time ratio measured in browsers will fluctuate across devices (the benchmark takes the median of 7 runs); but the physical reality that spatial locality governs total data movement remains unchanged. {#ch2.limit .take}
:::

::: strings
ch2.lv.cvx: Latency (ns)
ch2.lv.say.log: A logarithmic scale plots latencies spanning nearly five orders of magnitude on one chart: from L1 (1 ns) to DRAM (80 ns) is an 80× slowdown, and jumping to an NVMe SSD (70,000 ns) slows things down nearly another thousandfold.
ch2.lv.say.lin: A linear scale tells the unvarnished truth: the 70,000 ns SSD fills the entire bar, reducing even 80 ns DRAM to an almost invisible sliver at the far left.
ch2.read.waitbench: Click button to benchmark
ch2.cv.mat: 16×16 Matrix Access Map
ch2.cv.stats: Cache Utilization & Traffic
ch2.cv.missrate: Miss rate {r}%
ch2.say.row: Row-major reads consume adjacent elements in the same cache line in one go: with a {cap} B cache and {blk} B line size, it misses only {miss} times ({rate}%), transferring {bytes} bytes.
ch2.say.col: Column-major reads jump an entire row (128 bytes) each step; by the time the next column begins, the newly fetched line has already been evicted: missing {miss} times ({rate}%), transferring {bytes} bytes.
ch2.say.colfit: Column-major reads jump 128 bytes per step, but this {cap} B cache holds the entire 2,048 B matrix without evictions: only {miss} cold misses ({rate}%), transferring {bytes} bytes.
:::

::: prose ch3
Two pieces of code with the exact same O(N³) multiplications in an algorithms textbook can differ in execution speed by several-fold or even tenfold—not because the arithmetic count differs, but because of whether each number is reused enough once loaded into cache. {#ch3.law .law}

Big-O notation counts only arithmetic operations, pretending every memory access takes identical time. Multiplying two N×N matrices C = A × B takes a fixed 2N³ floating-point operations. But in a naive <code>i-j-k</code> triple loop, the innermost loop strides down matrix B by column, evicting freshly cached lines on almost every read of B. {#ch3.p1}

Since cache cannot hold entire matrices, the standard engineering solution is **tiling (or blocking)**: carve the matrices into small B×B tiles and compute one tile at a time, keeping all three tiles of A, B, and C (3B² numbers total) resident in fast cache for extensive reuse before moving to the next tile. {#ch3.p2}
:::

::: prose ch3-2
### Matrix Multiplication Cache Tiling Simulator (24×24, 2 KB 4-Way Cache) {#ch3.model.title}

Switch loop orders (naive i-j-k, row-friendly i-k-j, and tiled), then drag tile size B. Green bars indicate that the 3 sub-blocks fit within 2 KB cache; red indicates spill. Notice the difference between optimal tiling B = 8 and cache thrashing when B = 12 spills. {#ch3.model.how .how}
:::

::: strings
ch3.model.aria: Bar chart comparing cache misses between i-j-k, i-k-j, and different tiled block sizes B
ch3.leg.fits: Sub-blocks fit in 2 KB cache
ch3.leg.spill: Working set spills 2 KB cache
ch3.leg.cur: Currently selected
ch3.ctl.mode: Loop order
ch3.opt.ijk: Naive i-j-k
ch3.opt.ikj: Reordered i-k-j
ch3.opt.tiled: Tiled
ch3.ctl.b: Tile size B
ch3.read.flops: Total FLOPs (fixed)
ch3.read.miss: Cache misses
ch3.read.bytes: DRAM traffic
ch3.read.ai: Measured arithmetic intensity
:::

::: prose ch3-3
Simulating a 24×24 double-precision matrix multiplication in a real cache (fixed 27,648 FLOPs, 2 KB 4-way set-associative cache, 64-byte lines): naive <code>i-j-k</code> incurs **4,035 misses** (transferring 258,240 bytes, only 0.11 FLOPs per byte); swapping the loop order to <code>i-k-j</code> drops misses to **1,872**; and applying **B = 8 tiling**—aligned to 64-byte cache lines (8 doubles) with 3×8²×8 = 1,536 B ≤ 2,048 B—slashes misses to just **534** (transferring only 34,176 bytes, 0.81 FLOP/byte), an immediate **7.6× reduction** in memory traffic. Enlarging B to 12 (3,456 B, spilling cache) immediately pushes misses back up to 1,145. {#ch3.p3}

**Model simplifications:** Real high-performance matrix libraries (such as BLAS or cuBLAS) employ multi-level hierarchical tiling (register micro-kernels + L1 + L2 + L3/shared memory) and pack tiles into contiguous memory to avoid associativity conflicts, following the exact same principles demonstrated by B = 8 here. {#ch3.limit .take}
:::

::: strings
ch3.cv.x: Implementation / Tile size
ch3.cv.y: Cache misses
ch3.say.ijk: Naive i-j-k performs the same {flops} operations, but triggers {miss} cache misses, moving {bytes} bytes (only {ai} operations per byte moved).
ch3.say.ikj: Simply reordering the inner loop to i-k-j so B is read row-wise cuts misses to {miss} ({ai} FLOP/byte), eliminating more than half of the data traffic.
ch3.say.fit: With tile size B = {b}, all three sub-blocks require only {ws} B, fitting snugly inside the 2 KB cache: misses plummet to {miss} ({bytes} B moved), raising effective arithmetic intensity to {ai} FLOP/byte.
ch3.say.spill: Tile size B = {b} is too large! The three sub-blocks together need {ws} B, exceeding the 2 KB cache capacity, causing lines to be repeatedly evicted before computing finishes: misses rebound to {miss}.
:::

::: prose ch4
Even with a 98% cache hit rate, the remaining 2% of misses multiplied by hundreds of cycles of DRAM latency will still wipe out over half your compute; and to truly saturate a high-speed bus, the system must keep thousands of requests in flight at once. {#ch4.law .law}

In their famous 1995 paper introducing the **Memory Wall**, Wulf and McKee ran a starkly simple calculation: in the standard average memory access time formula, if even a tiny fraction of requests pierce the cache and reach main memory, the prolonged latency acts like an anchor dragging down the whole machine: {#ch4.p1}

Average Memory Access Time AMAT = t<sub>hit</sub> + miss rate m × t<sub>miss</sub> &nbsp;|&nbsp; In-flight data = Bandwidth × Latency (Little's Law) {#ch4.eq .eq}

Beyond waiting for a single request (**latency**, in nanoseconds), there is another wall: **bandwidth** (bytes per second, in GB/s). According to Little's Law from queueing theory, an HBM3 bus with an 80 ns round-trip latency and 3,350 GB/s peak bandwidth requires **3,350 GB/s × 80 ns = 268 KB** of outstanding data in flight to remain fully saturated. At 128 bytes per transaction, that requires issuing approximately **2,094** mutually independent memory requests simultaneously. {#ch4.p2}
:::

::: prose ch4-2
### The Memory Wall (AMAT) and Little's Law Concurrency Slots {#ch4.model.title}

Drag the cache miss rate to see compute utilization collapse, then adjust memory latency and the number of in-flight requests to see when achieved bandwidth reaches the 3,350 GB/s peak. {#ch4.model.how .how}
:::

::: strings
ch4.model.aria: Left bar chart shows compute cycles swallowed by memory stalls; right curve shows in-flight requests versus achieved bandwidth
ch4.leg.bw: Little's Law bandwidth curve
ch4.leg.knee: Concurrency required for peak bandwidth
ch4.ctl.miss: Cache miss rate m
ch4.ctl.lat: Round-trip DRAM latency
ch4.ctl.req: In-flight requests (128 B each)
ch4.read.cpi: Effective CPI (ideal = 1.00)
ch4.read.util: Core compute utilization
ch4.read.bw: Achieved bus bandwidth
ch4.read.need: In-flight requests needed for peak
:::

::: prose ch4-3
This reveals a critical tipping point: assuming 30% memory instructions and a 250-cycle miss penalty, **a mere 2% cache miss rate** worsens effective CPI from 1.00 to **2.50**, plunging compute utilization to **40.0%**; at a 10% miss rate, utilization drops to just **11.8%**. Meanwhile, even with a physical bus offering 3,350 GB/s at 80 ns latency, issuing only 32 requests in flight yields just **51.2 GB/s** (a meager 1.5% of peak)—bandwidth is achieved only when hundreds to thousands of parallel threads pump requests in tandem. {#ch4.p3}

**Model simplifications:** This model fixes memory instructions at 30% with a 250-cycle penalty and assumes requests are independent; algorithms with serialized pointer chasing cannot generate thousands of independent requests and remain trapped at low concurrency. {#ch4.limit .take}
:::

::: strings
ch4.cv.left: Per-instruction cycle breakdown
ch4.cv.right: In-flight requests →
ch4.cv.bw: Bandwidth (GB/s)
ch4.say.zero: At a 0% miss rate (all hits in cache), effective CPI stays at 1.00 and compute utilization is 100.0%; {req} in-flight requests at {lat} ns latency achieve {bw} GB/s ({bwp}% of peak).
ch4.say.starved: A {m}% miss rate (with 30% memory instructions and a 250-cycle penalty) inflates effective CPI to {cpi}, delivering only {util}% of core compute; furthermore, {req} in-flight requests fall far short of the {need} needed to saturate the bus, reaching only {bw} GB/s ({bwp}%).
ch4.say.full: At a {m}% miss rate, effective CPI is {cpi} ({util}% utilization); but with {req} concurrent requests exceeding the {need}-request threshold, concurrency successfully hides the {lat} ns latency, saturating the bus at {bw} GB/s peak bandwidth.
:::

::: prose ch5
Once transistors stopped lowering voltage for free to boost frequency, chips turned to packing more cores; but as core counts climb, serial bottlenecks and shared memory buses quickly flatten the curve. {#ch5.law .law}

Until roughly 2005, each process shrink lowered operating voltage proportionally while keeping power density constant, allowing clock frequencies to soar—a phenomenon known as **Dennard scaling** (see Chapter 4 of <a href="../../../tech/semiconductors/why-chips-are-hard/#ch4">Why Faster Chips Keep Getting Harder</a>). Once voltage neared physical thermodynamic limits (~0.7–1 V) and could scale no further, the <a href="../how-power-reaches-the-cpu/#ch2">dynamic power formula</a> P = α·C·V²·f dictated that blindly raising clock speed would melt the chip. Clock rates stalled around 4–5 GHz, forcing the industry toward **multicore** architectures. {#ch5.p1}

Amdahl's Law S(P) = 1 / ((1 − f) + f / P) &nbsp;|&nbsp; Gustafson's Law S<sub>G</sub>(P) = (1 − f) + f · P {#ch5.eq .eq}

Multicore architectures immediately hit two ceilings. The first is **Amdahl's Law (1967)**: for a fixed problem size, even a tiny 1 − f = 5% serial fraction means that an infinite number of cores can never exceed a 20× speedup (only if the problem expands with core count does **Gustafson's Law (1988)** yield near-linear speedup). The second is the **shared memory bus bottleneck**: dozens or hundreds of cores share the same <a href="../how-memory-talks/#ch5">DDR channels</a>; once bus bandwidth saturates, additional cores spend their cycles waiting in line for data. {#ch5.p2}
:::

::: prose ch5-2
### Multicore Speedup: Amdahl, Gustafson, and the Memory Bandwidth Cap {#ch5.model.title}

Adjust the parallel fraction f and core count P, and toggle “Cap by shared memory bus” (assuming 12 GB/s per core and a 192 GB/s total chip bus, meaning 16 cores saturate bandwidth). {#ch5.model.how .how}
:::

::: strings
ch5.model.aria: Multicore scaling curves comparing Gustafson scaling, Amdahl limit, and actual speedup capped by memory bus
ch5.leg.gus: Gustafson (scaled problem size)
ch5.leg.amd: Amdahl (fixed problem size)
ch5.leg.act: Actual speedup (memory bus capped)
ch5.ctl.f: Parallel fraction f
ch5.ctl.p: Core count P
ch5.ctl.bus: Include shared memory bus cap (192 GB/s ÷ 12 GB/s)
ch5.read.gus: Gustafson speedup
ch5.read.amd: Amdahl speedup
ch5.read.act: Actual speedup
ch5.read.cap: Memory bus ceiling
:::

::: prose ch5-3
Looking at realistic server parameters: with parallelism **f = 95%** and **P = 64** cores, Amdahl speedup is **15.4×** (far short of an ideal 64×), while scaled Gustafson speedup reaches **60.8×**. Even if parallelism is pushed to **f = 99%** (where Amdahl predicts **39.3×**), if each core requires 12 GB/s and the shared DDR bus tops out at 192 GB/s, actual speedup flattens completely at **16×**—adding 48 more cores yields zero additional performance. {#ch5.p3}

**Model simplifications:** Real chips also incur cache coherence (NUMA/MESI) communication overhead and lock contention, meaning performance plateaus at high concurrency often arrive earlier and more gradually than a sharp piecewise ceiling. {#ch5.limit .take}
:::

::: strings
ch5.cv.x: Core count P →
ch5.cv.y: Speedup (×)
ch5.say.sat: At {p} cores and {f}% parallelism: Amdahl's theoretical speedup reaches {amd}×, but the shared memory bus saturates at core 16, hard-capping actual speedup at {act}×—every additional core is stuck waiting for memory.
ch5.say.ser: At {p} cores and {f}% parallelism: the bus ceiling of {cap}× has not been reached, but the {ser}% serial tail drags Amdahl speedup down to {amd}× (only Gustafson's scaling curve reaches {gus}× by scaling problem size).
ch5.say.nobus: Ignoring bus contention, actual performance tracks the Amdahl curve to {amd}× (or {gus}× under Gustafson's law if problem size expands with core count).
:::

::: prose ch6
CPUs dedicate vast silicon area to caches and predictors so a single thread waits less; GPUs and TPUs do the reverse, using tens of thousands of concurrent threads to mask latency and systolic arrays to reuse a single weight dozens of times without touching memory. {#ch6.law .law}

Applying Little's Law from Chapter 4 explains the fundamental philosophical divergence between CPUs and GPUs/TPUs: a server CPU has only dozens of complex cores, dedicating over half its transistor budget to massive L2/L3 caches, out-of-order schedulers, and branch predictors—all to minimize single-thread **latency**. GPUs strip away branch predictors and large per-core caches, packing in tens of thousands of lightweight arithmetic units instead. As long as <a href="../how-a-gpu-computes/#ch3">thousands of independent threads (warps)</a> are ready, when one thread stalls on memory, the hardware switches to another warp in zero cycles—trading latency for **throughput**. {#ch6.p1}

Total Operations = 2·M·K·N &nbsp;|&nbsp; Bytes Moved = b·(M·K + K·N + M·N) &nbsp;|&nbsp; Arithmetic Intensity I = 2·M·K·N / [b·(M·K + K·N + M·N)] {#ch6.eq .eq}

Neural networks provide their ideal workload: **dense linear algebra (matrix multiplication)**. When calculating Y[M×N] = X[M×K] · W[K×N], the arithmetic intensity of each input vector and weight on chip is governed by the batch size M (how many samples or tokens are processed at once): {#ch6.p2}
:::

::: prose ch6-2
### Weight-Stationary Systolic Array & Neural Network Linear Layer Arithmetic Intensity {#ch6.model.title}

Select systolic array size k×k to watch activations (cyan) flow left-to-right and partial sums (gold) flow top-to-bottom over stationary weights, seeing how an edge input triggers k multiply-accumulates on chip. Then drag batch size M and precision b to see how arithmetic intensity changes for a 4096×4096 linear layer. {#ch6.model.how .how}
:::

::: strings
ch6.model.aria: Systolic array dataflow diagram and real-time calculation of linear layer arithmetic intensity
ch6.ctl.k: Systolic array dimensions
ch6.ctl.prec: Numerical precision
ch6.ctl.m: Batch / token rows M
ch6.read.mac: MACs per cycle (k²)
ch6.read.reuse: Steady-state on-chip reuse
ch6.read.flops: Total linear layer FLOPs
ch6.read.ai: Linear layer arithmetic intensity
:::

::: prose ch6-3
The **systolic array** used in Google TPUs takes on-chip reuse to the extreme: weights remain stationary in each cell, activations stream left-to-right, and partial sums accumulate top-to-bottom. An 8×8 array performs **64 multiply-accumulates (128 FLOPs)** every clock cycle while requiring only 16 inputs at the edges, achieving **8 floating-point operations** per element loaded in steady state (commercial TPUs scale to 128×128 or larger). On a 4096×4096 BF16 (2-byte) linear layer: at **M = 1**, arithmetic intensity is only **1.00 FLOP/byte**; pushing **M to 512** sends arithmetic intensity soaring to **409.6 FLOP/byte**. {#ch6.p3}

**Model simplifications:** Modern GPU Tensor Cores execute 16×16 or larger matrix instructions and use double-buffered shared memory to overlap data transfers; this linear layer equation assumes weights, inputs, and outputs are transferred once to and from main memory, omitting on-chip intermediate retention from operator fusion. {#ch6.limit .take}
:::

::: strings
ch6.cv.w: Stationary weight
ch6.cv.act: Activation →
ch6.cv.psum: Partial sum ↓
ch6.cv.dim: {k}×{k} systolic core · {mac} MACs/cycle
ch6.cv.bar: 4096×4096 Layer Intensity I
ch6.say.one: M = 1 (computing a single vector): to perform {flops} operations, the entire 4096×4096 weight matrix must be loaded from memory, yielding an arithmetic intensity of only {ai} FLOP/byte—barely 1 operation per byte moved!
ch6.say.batch: At M = {m}, the same weight matrix is shared {m} times on chip: total operations rise to {flops}, but weights are fetched only once, boosting arithmetic intensity to {ai} FLOP/byte; meanwhile the {k}×{k} systolic array reuses each edge element {reuse} times.
:::

::: prose ch7
What determines how fast a program runs is neither peak compute alone nor memory bandwidth alone, but their ratio—a program only hits the compute ceiling once its arithmetic intensity crosses the ridge point. {#ch7.law .law}

In 2009, Williams, Waterman, and Patterson proposed the elegant and powerful **Roofline Model**. Plotting a program's arithmetic intensity I (floating-point operations per byte of DRAM traffic, in FLOP/byte) on the horizontal axis and achieved performance (FLOP/s) on the vertical axis, any chip's theoretical limit forms the lower envelope of two straight lines: {#ch7.p1}

Attainable Performance = min( Peak Compute π , Memory Bandwidth β × Arithmetic Intensity I ) &nbsp;|&nbsp; Ridge Point I\* = π / β {#ch7.eq .eq}

When I < I\*, the workload is stuck on the slope (**memory-bound**); no matter how high the peak compute, arithmetic units sit idle. Only when I ≥ I\* does the workload reach the plateau (**compute-bound**). The defining trend of the past decade is that AI accelerator compute (the flat roof) has surged much faster than memory bandwidth (the sloped roof), pushing the ridge point to the right by more than an order of magnitude. {#ch7.p2}
:::

::: prose ch7-2
### Log-Log Roofline Lab: Real Hardware and Real Workloads {#ch7.model.title}

Switch chips (comparing server CPUs with flagship AI accelerators, with the dashed line showing the CPU reference roofline), then select different workloads or drag the custom arithmetic intensity slider to see whether a task lands on the slope or the plateau. {#ch7.model.how .how}
:::

::: strings
ch7.model.aria: Log-log roofline chart plotting arithmetic intensity in FLOP/byte versus attainable performance in TFLOP/s with workload placements
ch7.leg.hw: Selected chip roofline
ch7.leg.cpu: Server CPU reference roofline
ch7.leg.active: Current workload
ch7.ctl.hw: Hardware platform
ch7.opt.cpu: EPYC 9654 (CPU)
ch7.ctl.wk: Workload
ch7.opt.dot: Vector dot product
ch7.opt.stencil: 2D 5-point stencil
ch7.opt.dec1: LLM decode (B=1)
ch7.opt.dec64: LLM decode (B=64)
ch7.opt.gemm: Large GEMM / prefill
ch7.opt.custom: Custom slider
ch7.ctl.ai: Arithmetic intensity I
ch7.read.ridge: Chip ridge point I*
ch7.read.ai: Current intensity I
ch7.read.perf: Roofline attainable compute
ch7.read.bound: Bottleneck (peak utilization)
:::

::: prose ch7-3
Comparing public specifications: a 96-core server CPU (AMD EPYC 9654, ~5.7 TFLOPS FP32, 460.8 GB/s DDR5) has a ridge point of just **12.4 FLOP/byte**; but an NVIDIA H100 SXM (989.5 TFLOPS dense BF16, 3.35 TB/s HBM3) has a ridge point of **295.4 FLOP/byte**, B200 (2,250 TFLOPS, 8.0 TB/s) is **281.3 FLOP/byte**, and Google TPU v7 Ironwood (2,307 TFLOPS, 7.38 TB/s) reaches **312.6 FLOP/byte**. Consequently, single-batch LLM decoding (I ≈ 1.0) achieves only **3.35 TFLOPS** on an H100—leaving a staggering **99.7%** of its Tensor Core compute idling. {#ch7.p3}

**Model simplifications:** The roofline provides an absolute physical upper bound, without accounting for instruction issue overhead, inter-core load imbalance, or communication barriers; real programs typically achieve 50% to 80% of this bound (MFU/MBU). {#ch7.limit .take}
:::

::: strings
ch7.cv.x: Arithmetic intensity I (FLOP/byte) →
ch7.cv.y: Attainable performance (TFLOP/s)
ch7.cv.mem: Bandwidth slope
ch7.cv.comp: Compute ceiling
ch7.bound.mem: Memory-bound ({u}%)
ch7.bound.comp: Compute-bound ({u}%)
ch7.say.mem: On {hw} (ridge point {ridge} FLOP/byte), this workload has an arithmetic intensity of only {ai}, falling deep on the memory-bound slope: theoretical ceiling is just {perf} TFLOP/s ({u}% compute utilization)—the chip is waiting on memory.
ch7.say.comp: On {hw} (ridge point {ridge} FLOP/byte), this workload achieves an arithmetic intensity of {ai}, crossing the ridge onto the compute ceiling: reaching {perf} TFLOP/s ({u}% of peak), completely unconstrained by DRAM bandwidth.
:::

::: prose ch8
For every single new token a large language model generates, it must stream all model weights and an ever-lengthening KV cache from HBM into the compute cores; for a single user, arithmetic intensity hovers near 1, and speed is governed almost entirely by memory bandwidth divided by model size. {#ch8.law .law}

LLM inference consists of two fundamentally distinct phases (discussed from a model economics perspective in Chapters 8 and 9 of <a href="../../ml/what-a-frontier-model-takes/#ch8">What It Takes to Build and Run a Frontier Language Model</a>; here we inspect them through hardware mechanics): **Prefill** digests your entire prompt in a single pass, computing large matrix multiplications across all input tokens simultaneously and easily clearing the roofline ridge like the high-M regime in Chapter 6; **Decode** can only produce one token at a time. {#ch8.p1}

Step Latency ≈ max( (Weight Bytes + Batch B × KV Cache Bytes) ÷ Memory Bandwidth , Batch B × Step Operations ÷ Peak Compute ) {#ch8.eq .eq}

During each decode step, every weight loaded from HBM participates in only 2 operations (1 multiply + 1 add) with the current token vector before being discarded. Hence, **single-user speed ≈ bandwidth ÷ (weights + cache bytes)**. Quantizing weights from BF16 to INT4 to cut data movement, or batching B user requests together to amortize each weight load, are both attempts to climb rightward along the Chapter 7 roofline—until the ballooning KV cache saturates memory capacity and bandwidth. {#ch8.p2}
:::

::: prose ch8-2
### LLM Decode Roofline: Quantization, Batching, and the KV Cache {#ch8.model.title}

Select model size, weight quantization precision, and accelerator, then adjust concurrent batch size B and context length to observe whether memory capacity fits (top) and how total throughput trades off against single-user generation speed (bottom). {#ch8.model.how .how}
:::

::: strings
ch8.model.aria: Dual charts: top shows memory footprint versus GPU capacity; bottom shows the impact of batch size on throughput and per-user speed
ch8.leg.tot: Total throughput (tok/s)
ch8.leg.usr: Single-user speed (tok/s)
ch8.leg.oom: Exceeds GPU memory capacity
ch8.ctl.mod: Model size
ch8.ctl.bits: Weight precision
ch8.ctl.hw: Accelerator
ch8.ctl.batch: Batch size B
ch8.ctl.ctx: Context length
ch8.read.usr: Single-user generation speed
ch8.read.tot: Total card throughput
ch8.read.mem: Required memory (weights + KV)
ch8.read.util: Compute utilization / bound
:::

::: prose ch8-3
Evaluating against public hardware and Llama 3 architecture (Grouped-Query Attention GQA = 8): running an **8B model** in BF16 (2 bytes) on a single H100 (3.35 TB/s, 80 GB) for a single user (B = 1) at 2,048 context requires 16.06 GB of weights plus 0.27 GB of KV cache. Moving 16.33 GB per token gives a roofline ceiling of about **205 tokens/s**, with an arithmetic intensity of just **1.05 FLOP/byte** and Tensor Core utilization of only **0.36%**. Switching to **INT4 quantization** (shrinking weights to 4.01 GB) boosts single-user generation to **782 tokens/s** (a 3.8× speedup). Running a **70B BF16 model** (weights alone requiring 141.2 GB) cannot fit on a single 80 GB H100 at all, necessitating a B200 or multi-GPU partitioning. {#ch8.p3}

**Model simplifications:** Calculations assume standard dense attention and card-local HBM bandwidth, omitting KV cache quantization, PagedAttention fragmentation, multi-GPU AllReduce communication, and scheduling interference from mixed prefill/decode batches. {#ch8.limit .take}
:::

::: strings
ch8.cv.mem: VRAM vs Capacity
ch8.cv.x: Batch size B →
ch8.cv.y: tokens / second
ch8.say.oom: Out of memory! Weights plus KV cache require {mem} GB, exceeding the {cap} GB capacity of a single {hw} (red region). Reduce precision, shorten context, lower batch size, or switch to a higher-capacity card.
ch8.say.mem: Memory-bandwidth bound (compute utilization only {util}%): each step moves {stepgb} GB (KV cache accounts for {kvpct}%). Single user: {usr} tok/s, total throughput: {tot} tok/s (arithmetic intensity: {ai} FLOP/B).
ch8.say.comp: Large batch B = {b} amortizes weights and attention sufficiently to cross the ridge into the compute-bound zone (compute utilization: {util}%): total throughput reaches {tot} tok/s, single-user speed is {usr} tok/s.
:::

::: prose ch9
Data movement is not just slow—it is the chip's biggest energy drain. Fetching a single 32-bit word from off-chip DRAM burns hundreds of times more energy than performing a floating-point multiply; HBM and advanced packaging exist to shrink those wires down to millimeters. {#ch9.law .law}

Why can't memory bandwidth be increased without limit? Because every pin and wire has capacitance, and charging and discharging them dissipates energy ½·C·V². In a widely cited 2014 ISSCC keynote, Stanford professor Mark Horowitz provided a benchmark energy accounting for 45nm CMOS: a **16-bit floating-point add costs only 0.4 picojoules (pJ), and a multiply takes 1.1 pJ** (a combined multiply-accumulate takes **1.5 pJ**). Meanwhile, reading a 32-bit word from off-chip DRAM consumes approximately **640 pJ**—even accounting for half of that (a 16-bit weight), data movement consumes **213×** more energy than the computation itself. {#ch9.p1}

Because leaving the chip is so expensive, modern packaging places memory right against the compute die: **High Bandwidth Memory (HBM)** stacks multiple DRAM dies vertically, links them with Through-Silicon Vias (TSVs), and connects them to the GPU through a silicon interposer (such as CoWoS 2.5D packaging) across **1,024 or 2,048 short parallel copper traces**—running each trace slightly slower while doubling total bandwidth and drastically cutting energy per bit. But once a model exceeds single-card capacity, data must traverse NVLink, PCIe, or Ethernet, where bandwidth immediately drops by one to two orders of magnitude. {#ch9.p2}
:::

::: prose ch9-2
### Horowitz Energy Ledger & Off-Chip Interconnect Bandwidth Ladder {#ch9.model.title}

Toggle the data source (off-chip DRAM, 1 MB on-chip SRAM, 8 KB local SRAM) and adjust “On-chip reuse count” to observe what fraction of total energy per MAC is spent on data movement versus computation (top); compare bandwidth across interconnect tiers (bottom). {#ch9.model.how .how}
:::

::: strings
ch9.model.aria: Dual charts: top shows picojoule energy breakdown between compute and data movement; bottom shows log-scale bandwidth from HBM3e to Ethernet
ch9.leg.comp: FP16 MAC compute energy (1.5 pJ)
ch9.leg.move: Amortized data movement energy
ch9.leg.link: Interconnect bandwidth (GB/s)
ch9.ctl.src: Data source
ch9.opt.dram: Off-chip DRAM (640 pJ/32b)
ch9.opt.sram1m: On-chip 1MB SRAM (100 pJ/32b)
ch9.opt.sram8: Local 8KB SRAM (5 pJ/32b)
ch9.ctl.reuse: Reuses per word moved (MACs)
ch9.read.comp: Compute energy per MAC
ch9.read.move: Amortized movement energy
ch9.read.share: Movement share of total energy
ch9.read.ratio: Movement ÷ compute energy ratio
:::

::: prose ch9-3
Comparing against the Horowitz 45nm baseline: with no reuse, pairing an off-chip DRAM read of a 16-bit weight with an FP16 MAC sees data movement consume **99.5%** of the energy (320 pJ vs 1.5 pJ). Reusing that value **256 times** on chip drops amortized movement energy to **1.25 pJ** (falling to 45.5% of total energy). Looking at interconnect bandwidth: a single card with HBM3e achieves **8,000 GB/s**, NVLink 5 reaches **1,800 GB/s** bidirectional, chassis PCIe 5.0 x16 drops to **128 GB/s** bidirectional (64 GB/s unidirectional), and cross-rack 800G networking delivers only **100 GB/s**. {#ch9.p3}

**Baseline notes and simplifications:** Horowitz 2014 measured absolute values at 45nm; in 4nm/3nm processes as of 2026, transistor compute energy has scaled down, but wire capacitance and package pins scale far slower, making the ratio—moving off-chip being over two orders of magnitude more expensive than computing—even more severe. {#ch9.limit .take}
:::

::: strings
ch9.cv.top: Per-MAC Energy (pJ)
ch9.cv.bot: Interconnect Bandwidth (GB/s, log)
ch9.say.dram1: Fetched from off-chip DRAM with only 1 use: compute consumes only 1.5 pJ, but data movement burns {move} pJ ({ratio}× compute energy)—{share}% of chip power is spent simply shuffling bits.
ch9.say.reused: Reusing the same number {reuse} times via tiling or batching cuts amortized movement energy to {move} pJ ({share}% of total energy), finally allowing the majority of energy to go toward arithmetic.
ch9.say.sram: If data already resides in {src}, even at reuse = {reuse}, movement energy is only {move} pJ ({share}% of total), proving that keeping data on chip is the most effective way to save power.
:::

::: prose ch10
As of late 2026, every generation of flagship silicon attacks the memory wall with wider 2,048-bit HBM4 buses, co-packaged optics, and denser compute; the stubborn bottlenecks remain thermal dissipation, packaging yields, and software ecosystems. {#ch10.law .law}

Below we distinguish between established physical laws, engineering milestones shipped or publicly demonstrated as of November 2026, and vendor specifications alongside open challenges. All frontier data points are maintained in the <code>FRONTIER</code> block of <code>models.js</code> for ongoing updates. {#ch10.p1}

Consider three core metrics across modern silicon architectures: bandwidth (TB/s), on-package high-bandwidth memory capacity (GB), and BF16/FP32 roofline ridge point (FLOP/byte): {#ch10.p2}
:::

::: prose ch10-2
### 2022–2026 Processor and AI Accelerator Memory Wall Dashboard (as of Nov 2026) {#ch10.model.title}

Toggle comparison dimensions (memory bandwidth, single-card capacity, ridge point). Cyan bars denote shipped or production hardware; gold bars denote vendor-announced next-generation specifications pending independent benchmarking (marked “spec”). {#ch10.model.how .how}
:::

::: strings
ch10.model.aria: Horizontal bar chart comparing specifications across EPYC 9654, H100, MI300X, H200, B200, TPU v7 Ironwood, MI355X, and Rubin
ch10.leg.ship: Shipped / Production hardware
ch10.leg.spec: Vendor-announced spec
ch10.ctl.met: Comparison metric
ch10.opt.bw: Memory bandwidth (TB/s)
ch10.opt.cap: Memory capacity (GB)
ch10.opt.ridge: Ridge point I* (FLOP/B)
ch10.read.top: Current leader in category
ch10.read.bus: HBM4 standard bus width (JESD270-4)
ch10.read.stack: HBM4 stack bandwidth (baseline / sample)
ch10.read.date: Spec verification month
:::

::: prose ch10-3
- <span class="tag h">Established</span>**Physical and queueing limits:** Off-chip capacitive data movement costs 2–3 orders of magnitude more energy than compute, Little's Law concurrency requirements scale linearly with (bandwidth × latency), and multi-node clusters face fundamental Shannon and electrical signal attenuation limits. {#ch10.f1}
- <span class="tag m">Production/Demo</span>**HBM4 standard and sampling (2025–2026):** JEDEC published the HBM4 standard (JESD270-4) in April 2025, doubling per-stack bus width from 1,024 bits to **2,048 bits** (32 channels), delivering ~2.0 TB/s baseline stack bandwidth and up to 64 GB per stack; through 2026, SK Hynix, Samsung, and Micron advanced volume production and shipped samples (targeting 10–13 Gbps/pin, or **2.5–3.3 TB/s** per stack). {#ch10.f2}
- <span class="tag m">Production/Demo</span>**CXL memory pooling and Co-Packaged Optics (CPO):** CXL 3.1/3.2 enables disaggregated, pooled memory across hosts to support large-scale inference; in cluster networking, NVIDIA introduced Quantum-X and Spectrum-X Photonics platforms (2025–2026), co-packaging optical engines with switch silicon (1.6 Tb/s per port) to curb pluggable transceivers that consume ~10% of total datacenter power. {#ch10.f3}
- <span class="tag l">Claims & Debates</span>**Processing-in-Memory (PIM) and Neuromorphic Silicon:** Samsung HBM-PIM and SK Hynix GDDR6-AiM demonstrated acceleration on specific matrix and inference benchmarks; Intel Loihi 2 achieves milliwatt-level power on sparse spiking-event workloads. However, due to silicon area/yield penalties of embedding logic in DRAM processes, inability to handle complex control flow, and friction in overhauling PyTorch/CUDA software stacks, neither has displaced the dominant “HBM + tensor accelerator” paradigm as of late 2026. Furthermore, NVIDIA's announced Rubin (19.2 TB/s HBM4, 50 PFLOPS NVFP4) and CPO “up to 3.5× energy savings” represent vendor claims pending independent cluster verification. {#ch10.f4}

**Unresolved open problems:** First, single-accelerator thermal design power has reached **1,000–1,400 W** (B200 at 1,000 W, MI355X at 1,400 W), making liquid cooling mandatory as air cooling reaches its limits; second, giant interposers and 12–16 layer HBM stacks face severe **packaging yield and supply bottlenecks** (see Chapter 10 of <a href="../../../tech/semiconductors/why-chips-are-hard/#ch10">Why Faster Chips Keep Getting Harder</a>); third, whether software and machine learning architectures can invent model paradigms that fundamentally avoid full-weight streaming and giant KV caches. {#ch10.p3}

**Currency note:** Hardware models and bandwidth specifications are dated as of November 2026; individual entries are documented in <code>models.js</code> (<code>FRONTIER</code>) and this directory's <code>BRIEF.md</code> with full URLs and access dates. {#ch10.limit .take}
:::

::: strings
ch10.cv.bw: TB/s
ch10.cv.cap: GB
ch10.cv.ridge: FLOP/B
ch10.say.bw: Bandwidth progression: from 0.46 TB/s on 2022 server CPUs and 3.35 TB/s on 2023's H100, to 8.0–8.19 TB/s on B200 / MI355X, and reaching 19.2 TB/s HBM4 in announced Rubin specs—stacking bandwidth is the most capital-intensive priority of every generation.
ch10.say.cap: Capacity progression: accelerator memory has grown from 80 GB on H100 to 141 GB on H200, 180 GB on B200, 192 GB on TPU v7, and 288 GB in MI355X / Rubin specs—all to keep larger models and extended KV caches inside a single package.
ch10.say.ridge: The roofline ridge point sounds a clear warning: while HBM3e doubled bandwidth, compute surged in lockstep. The ridge points of H100 (295.4), B200 (281.3), and Ironwood (312.6 FLOP/B) remain more than 20× higher than server CPUs (12.4), leaving single-user decoding pinned tightly to the memory slope.
:::

::: prose ch11
Don't just look at peak compute (TFLOPS) or algorithm Big-O; trace the distance data must travel and ask four numbers to spot the bottleneck immediately. {#ch11.law .law}

Whether optimizing a matrix kernel you wrote or making sense of an AI chip announcement spec sheet, run through these four questions as a checklist: {#ch11.p1}

{.plain .qs}
1. **Is data consumed sequentially along whole cache lines, or fetched across large strides?** Check spatial locality and cache-line alignment first (Chapters 2 & 3): often you don't need faster compute—simply reordering loops or tiling can cut data movement nearly tenfold. {#ch11.q1}
2. <strong>Which side of the chip's roofline ridge point I\* does the workload's arithmetic intensity I land on?</strong> Compute I as “total operations ÷ total bytes moved”, then divide the chip's “peak compute ÷ memory bandwidth” (Chapter 7). If you are to the left of the ridge (such as single-batch inference with I ≈ 1 facing a ridge near 300), adding ten times more compute will not help at all. {#ch11.q2}
3. **Are there enough concurrent in-flight requests to fill the “bandwidth × latency” pipeline?** Use Little's Law to calculate the pipeline volume (Chapters 4, 5 & 6): if thread counts or batch sizes are too small, you won't saturate even a tenth of nominal bandwidth; if scaling up batch size, check first whether the KV cache and memory capacity can accommodate it (Chapter 8). {#ch11.q3}
4. **Does this workload spill across on-chip or on-package high-speed boundaries?** Stepping from SRAM to HBM, or crossing NVLink to PCIe and cross-node networks, bandwidth drops and movement energy leaps by one to two orders of magnitude at each tier (Chapters 9 & 10). If data can be reused on chip once, never fetch it from main memory a second time. {#ch11.q4}

Summarizing the entire essay in a single sentence: compute itself has long ceased to be expensive; what is perpetually slow and power-hungry is *moving bits from far away to the arithmetic units*. The memory wall is simply that **compute has accelerated dramatically while signals in copper wires and capacitors travel far too slowly**. From cache tiling, GPU concurrency hiding, and quantized batching to 2,048-bit HBM4 and co-packaged optics, every architectural breakthrough of the past half century has been striving toward one goal: *move data fewer times, or bring memory closer*. {#ch11.sum .sum tag=div}

Related pages on this site: <a href="../switches-that-compute/#ch9">How a Pile of Switches Learned to Do Arithmetic</a> (how instructions and clocks tick), <a href="../../../tech/semiconductors/why-chips-are-hard/#ch4">Why Faster Chips Keep Getting Harder</a> (the end of Dennard scaling, wire resistance, and advanced packaging yields), <a href="../../ml/what-a-frontier-model-takes/#ch8">What It Takes to Build and Run a Frontier Language Model</a> (KV cache and inference bills), and <a href="../../ml/how-a-chatbot-writes/">How a Chatbot Writes a Sentence</a>. {#ch11.links style="margin-top:2em"}
:::

::: prose footer
<p>**Models and sources.** Chapters 1, 2, and 4: Classic RISC 5-stage pipeline, set-associative LRU cache, AMAT, and the memory wall (Wulf & McKee 1995; Hennessy & Patterson, *Computer Architecture: A Quantitative Approach*). Chapter 3: Matrix multiplication tiling and I/O complexity (Hong & Kung 1981; Goto & van de Geijn 2008). Chapter 5: Dennard scaling (Dennard et al. 1974), Amdahl's Law (Amdahl 1967), and Gustafson's Law (Gustafson 1988). Chapter 6: Systolic arrays (Kung 1982; Jouppi et al. 2017 TPU paper). Chapters 7 and 8: The roofline model (Williams, Waterman & Patterson 2009); NVIDIA H100/B200 and Llama 3 public specifications. Chapter 9: Horowitz (ISSCC 2014, 45nm CMOS energy accounting). Chapter 10: JEDEC HBM4 standard (JESD270-4, April 2025); NVIDIA, AMD, Google, SK Hynix, Samsung, Micron, and Intel public specs and technical reports (as of November 2026). Full links and access dates are listed in this directory's <code>BRIEF.md</code>.</p><p>Written by Antigravity (gemini-4-hydrogen), November 2026. Models note their simplification boundaries; frontier hardware distinguishes shipped production products from vendor-announced specifications.</p> {#footer .wrap tag=div}
:::

::: strings
common.bytes: {v} B
common.kb: {v} KB
common.gb: {v} GB
common.gbs: {v} GB/s
common.tbs: {v} TB/s
common.cyc: {v} cycles
common.ns: {v} ns
common.pj: {v} pJ
common.time1: 1 use
common.times: {v} times
common.flopb: {v} FLOP/B
common.flopelem: {v} FLOP/elem
common.tflops: {v} TFLOPS
common.toks: {v} tok/s
common.x: {v}×
:::
