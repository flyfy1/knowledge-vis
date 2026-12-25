---
lang: en
---

<!-- Why NVMe Is So Fast: English copy. -->

::: strings
doc.title: Why NVMe Is So Fast · An Interactive Essay
doc.desc: Why does switching from SATA/AHCI to NVMe over PCIe multiply storage speed? Eight interactive models trace the shift from latency breakdown, bus lanes, and 64K parallel queues to ring buffers, NAND channels, write amplification, polling, and PCIe 6.0 GPUDirect.
nav.back: ← Knowledge Graph
:::

::: prose hero
Systems Architecture · Interactive Essay {#hero.kicker .kicker tag=div i18n=text}
:::

# Why NVMe Is So Fast {#hero.title}

::: prose hero-2
What actually changed from HDD and SATA/AHCI? {#hero.sub .sub i18n=text}

Moving from spinning disks to flash memory made the storage medium over a hundred times faster. Yet if you keep pushing that flash through a protocol and cable built for spinning platters, most of that speed gets stuck in traffic. Eight hands-on models take apart every layer of why NVMe wins. {#hero.lead .lead}

**How to read this page:** Each chapter opens with one rule, then gives you a live model whose parameters you own. Every number in the prose is recomputed directly by the models on this page. {#hero.note .note}
:::

## Contents · Eight Questions {#toc.title}

::: strings
toc.c1: The Bottleneck Shifted: Seek Time to Protocol Overhead
toc.c2: The Bus: One-Lane SATA vs. Multi-Lane PCIe
toc.c3: The Queue Revolution: 1×32 vs. 64K×64K
toc.c4: Ring Buffers & Doorbells: Zero-Copy DMA
toc.c5: Inside the SSD: Flash Asymmetry & Parallel Channels
toc.c6: Write Amplification & Trim: Why Full SSDs Slow Down
toc.c7: Polling vs. Interrupts: The Last Microseconds
toc.c8: Where the Frontier Is: PCIe 6.0, ZNS & GPUDirect
:::

::: prose ch1
01 / Shifting Bottlenecks {#ch1.num .num tag=div i18n=text}
:::

## The Bottleneck Shifted: From Seek Time to Protocol Overhead {#ch1.title}

::: prose ch1-2
Once the storage medium speeds up by more than a hundredfold, the wire and software protocol that used to be rounding error become the bottleneck. {#ch1.law .law i18n=text}

On a spinning hard disk drive (HDD), a random 4 KB read waits for the actuator arm to seek and the platter to rotate—roughly **8,500 microseconds** (8.5 ms). Next to that, the **25 microseconds** spent in the SATA cable and AHCI driver stack is only **0.3%** of the trip, too small to matter. {#ch1.p1}

Switch to NAND flash and there are no moving parts: a page read drops to around **75 microseconds**. Keep the SATA cable and AHCI stack, and those **25 microseconds** of wire and protocol overhead suddenly eat **25.0%** of your read time. Drop media latency further to **10 microseconds** on ultra-low-latency flash, and AHCI's 25 microseconds becomes **71.4%** of the total—the CPU spends most of its time waiting on the protocol, not the flash. {#ch1.p2}
:::

::: prose ch1-3
### Lab 1 · Where a 4 KB Random Read Spends Its Microseconds {#ch1.lab.title}

Pick a storage preset, or drag the media latency slider and toggle AHCI vs. NVMe to watch protocol overhead dominate as media gets faster. {#ch1.lab.how .how i18n=text}
:::

::: strings
ch1.leg.media: Media read
ch1.leg.wire: Bus wire
ch1.leg.proto: Protocol & driver
ch1.ctl.preset: Media preset
ch1.p.hdd: HDD (8500 μs)
ch1.p.sata: SATA SSD (75 μs)
ch1.p.nvme: NVMe SSD (75 μs)
ch1.p.ull: Ultra-low-lat SSD (10 μs)
ch1.ctl.proto: Protocol stack
ch1.pr.ahci: AHCI (SATA)
ch1.pr.nvme: NVMe (PCIe)
ch1.ctl.media: Media read latency
ch1.r.total: Total latency
ch1.r.overhead: Wire + protocol
ch1.r.share: Overhead share
ch1.r.iops: QD=1 max IOPS
:::

::: prose ch1-4
That is the first reason **NVMe (Non-Volatile Memory Express)** exists: it is not a new kind of flash chip, but a streamlined communication protocol built for fast non-volatile memory. It trims bus and protocol overhead down to roughly **5 microseconds** (6.3% on 75 μs NAND), putting the bottleneck back on the flash itself. This model holds OS filesystem overhead as a small constant; real systems also vary with driver and filesystem choices. {#ch1.p3}
:::

::: strings
ch1.say: Total 4 KB random read latency is <em>{total}</em>, of which <em>{overhead}</em> (<em>{share}</em>) goes to the bus and protocol stack; single-queue ceiling is about <em>{iops}</em> IOPS.
:::

::: prose ch2
02 / Bus Width {#ch2.num .num tag=div i18n=text}
:::

## The Bus: One-Lane SATA vs. Multi-Lane PCIe {#ch2.title}

::: prose ch2-2
A narrow half-duplex cable caps throughput no matter how fast the flash chips inside are; PCIe gives an SSD multiple full-duplex lanes wired straight to the CPU. {#ch2.law .law i18n=text}

SATA III advertises 6 Gbps, which sounds like 750 MB/s. Because it uses **8b/10b line coding** (2 control bits for every 8 data bits), physical-layer efficiency is only 80%, leaving **600 MB/s** raw. Subtract packet framing overhead and usable payload tops out around **552 MB/s**. {#ch2.p1}

NVMe bypasses the SATA controller entirely and plugs straight into <strong><a href="../how-pcie-works/#ch2">PCIe</a> (Peripheral Component Interconnect Express)</strong>. Standard M.2 and U.2 slots give a drive **4 full-duplex lanes (×4)**, and PCIe 3.0/4.0/5.0 switch to lean **128b/130b encoding** (98.5% efficient), lifting usable throughput to **3,545 MB/s**, **7,089 MB/s**, and **14,178 MB/s**. PCIe 6.0 ×4 with PAM4 signaling reaches roughly **28,500 MB/s**. {#ch2.p2}
:::

::: prose ch2-3
### Lab 2 · Bus Ceilings and Little's Law {#ch2.lab.title}

Choose a bus generation, then drag Queue Depth (QD) and 4 KB latency: see why a wide PCIe 4.0 or 5.0 highway still sits nearly empty at QD=1. {#ch2.lab.how .how i18n=text}
:::

::: strings
ch2.ctl.bus: Host bus
ch2.b.sata3: SATA III
ch2.b.pcie3: PCIe 3.0 ×4
ch2.b.pcie4: PCIe 4.0 ×4
ch2.b.pcie5: PCIe 5.0 ×4
ch2.b.pcie6: PCIe 6.0 ×4
ch2.ctl.qd: Queue depth (QD)
ch2.ctl.lat: Single 4 KB latency
ch2.r.eff: Usable bus ceiling
ch2.r.actual: 4 KB throughput
ch2.r.util: Bus utilization
ch2.r.need: QD to saturate 4 KB
:::

::: prose ch2-4
The governing rule here is **Little's Law: in-flight concurrency = target throughput × average latency** (derived for DRAM in <a href="../why-compute-waits-for-memory/#ch4">Why Compute Waits for Memory · Chapter 4</a>). On PCIe 4.0 ×4 (**7,089 MB/s**) with 80 μs read latency, QD=1 completes at most 12,500 4 KB reads per second—just **51.2 MB/s** (**0.7%** bus utilization). Saturating the bus with 4 KB reads requires at least **139** requests in flight at once. SATA not only had a narrow wire; its old protocol capped how many requests could wait in line. {#ch2.p3}
:::

::: strings
ch2.say: {bus} tops out at <em>{eff}</em> usable bandwidth; at {lat} μs latency, QD={qd} delivers only <em>{actual}</em> (<em>{util}</em> utilization) and needs at least <em>QD={need}</em> to saturate 4 KB reads.
:::

::: prose ch3
03 / The Queue Revolution {#ch3.num .num tag=div i18n=text}
:::

## The Queue Revolution: 1×32 vs. 64K×64K {#ch3.title}

::: prose ch3-2
Modern CPUs have dozens of cores and SSDs have dozens of flash dies; forcing them all through a single 32-slot queue turns multicore scaling into lock contention. {#ch3.law .law i18n=text}

This is AHCI's deepest architectural bottleneck. Designed when CPUs had one core and disks had one spinning arm, AHCI defines **1 command queue with at most 32 slots (1 × 32)** for the whole drive. When 16 CPU cores issue I/O simultaneously, they must fight over a single spinlock just to write commands into that shared queue. {#ch3.p1}

NVMe redesigned queuing from scratch: it supports up to **65,535 (64K) independent queues, each with up to 65,535 (64K) slots**. The operating system can assign every CPU core its own private Submission and Completion Queue pair. Zero lock contention between cores—each core writes to its own memory queue in parallel. {#ch3.p2}
:::

::: prose ch3-3
### Lab 3 · Multicore Scaling & Lock Contention Simulator {#ch3.lab.title}

Drag CPU cores and the NAND hardware ceiling to compare AHCI's single-queue spinlock collapse against NVMe's per-core lock-free scaling. {#ch3.lab.how .how i18n=text}
:::

::: strings
ch3.leg.nvme: NVMe (per-core queues)
ch3.leg.ahci: AHCI (1 queue × 32 + spinlock)
ch3.ctl.cores: CPU cores
ch3.ctl.nand: NAND hardware cap
ch3.ctl.mode: View mode
ch3.m.cmp: Compare both
ch3.m.ahci: AHCI only
ch3.m.nvme: NVMe only
ch3.r.nvme: NVMe total IOPS
ch3.r.ahci: AHCI total IOPS
ch3.r.ratio: NVMe / AHCI ratio
ch3.r.lock: AHCI lock loss
:::

::: prose ch3-4
Watch the curve as you drag cores up: at 1 core both sit at **180k IOPS**. By 4 cores AHCI hits its 32-slot ceiling (**400k IOPS**) while NVMe reaches **720k IOPS**. By 16 cores, cache-line bouncing on AHCI's shared spinlock causes **retrograde scaling down to 155k IOPS**, while NVMe saturates the **1,500k IOPS** NAND ceiling—**9.7×** faster. Note: this model assumes fixed per-core submission rates and omits filesystem metadata locks, which can also limit scaling in real workloads. {#ch3.p3}
:::

::: strings
ch3.say: At {cores} cores, NVMe reaches <em>{nvme}</em> while AHCI stalls at <em>{ahci}</em> (<em>{ratio}</em> faster); AHCI loses <em>{lock}</em> of potential throughput to queue depth limits and spinlock bouncing.
:::

::: prose ch4
04 / Zero-Copy Handshake {#ch4.num .num tag=div i18n=text}
:::

## Ring Buffers & Doorbells: How Host and SSD Talk {#ch4.title}

::: prose ch4-2
Instead of the CPU stalling across PCIe to read slow controller registers on every command, host and SSD share ring buffers in RAM and only tap a doorbell. {#ch4.law .law i18n=text}

Why is AHCI slower per command even at QD=1? Because in AHCI, checking command status and clearing interrupts requires **uncached MMIO (Memory-Mapped I/O) reads** across the PCIe bus—each round-trip stalls the CPU for hundreds of nanoseconds. {#ch4.p1}

NVMe uses an asynchronous handshake in host memory: both the **Submission Queue (SQ) and Completion Queue (CQ) live in the host's own DRAM**. The CPU writes a 64-byte command into local cached RAM, then performs a single **fire-and-forget posted write to the SSD's Doorbell register**. The SSD's DMA engine fetches the command, moves the 4 KB payload straight into host RAM, posts a 16-byte completion to CQ, and fires a core-targeted **MSI-X interrupt**. {#ch4.p2}
:::

::: prose ch4-3
### Lab 4 · 8-Slot Circular Ring Buffer (SQ / CQ) State Machine {#ch4.lab.title}

Click Step or Auto Play to watch the SQ and CQ Head/Tail pointers wrap around host RAM while Doorbells and DMA coordinate. {#ch4.lab.how .how i18n=text}
:::

::: strings
ch4.btn.step: Step
ch4.btn.play: Auto Play
ch4.btn.batch: Burst 4 Cmds
ch4.btn.reset: Reset
ch4.r.phase: Current phase
ch4.r.done: Completed cmds
ch4.r.nvmeMmio: NVMe doorbells
ch4.r.ahciMmio: Equiv. AHCI MMIO
:::

::: prose ch4-4
Completing one 4 KB command takes just **2 posted doorbell writes** in NVMe (SQ Tail to notify, CQ Head to reclaim) with **zero blocking MMIO reads**, versus roughly **5 uncached register accesses** in AHCI. Inside an **8-slot** (or 64K-slot) ring buffer, advancing Head and Tail pointers reuses memory in place with zero extra copies. {#ch4.p3}
:::

::: strings
ch4.btn.pause: Pause
ch4.ph.submit: 1. CPU writes local RAM SQ[Tail]
ch4.ph.doorbell: 2. CPU rings Doorbell (1 posted write)
ch4.ph.fetch_dma: 3. SSD fetches cmd & DMAs data
ch4.ph.complete: 4. SSD posts CQ[Tail] + MSI-X
ch4.ph.ack: 5. CPU reads local CQ & updates CQ Head
ch4.say: Phase: <em>{phase}</em>. Completed <em>{done}</em> commands using <em>{nvme}</em> posted NVMe doorbell writes vs. roughly <em>{ahci}</em> expensive AHCI MMIO register accesses.
:::

::: prose ch5
05 / Flash Parallelism {#ch5.num .num tag=div i18n=text}
:::

## Inside the SSD: Flash Asymmetry & Parallel Channels {#ch5.title}

::: prose ch5-2
A single NAND flash die takes tens of microseconds to read; an SSD hits a million IOPS only because its controller stripes requests across dozens of dies in parallel. {#ch5.law .law i18n=text}

Flash chips are not individually nanosecond-fast. A modern 3D TLC NAND die takes roughly **tR = 50 microseconds** just to sense a 4 KB–16 KB page, plus about **2.5 microseconds** to transfer it over the flash bus. Reading from a single die at QD=1 caps out at around **19,048 IOPS** (~78 MB/s). {#ch5.p1}

An SSD reaches millions of IOPS because the controller acts like a parallel scheduler across **4 to 8 independent channels**, each carrying multiple flash dies. As long as NVMe queues keep feeding concurrent requests, the controller interleaves work across every channel and die at once. {#ch5.p2}
:::

::: prose ch5-3
### Lab 5 · Multi-Channel NAND Die Interleaving Simulator {#ch5.lab.title}

Adjust channels, dies per channel, and Queue Depth (QD) to see busy dies light up and total IOPS scale. {#ch5.lab.how .how i18n=text}
:::

::: strings
ch5.ctl.ch: Controller channels
ch5.ctl.dpc: Dies per channel
ch5.ctl.qd: Queue depth (QD)
ch5.r.dies: Total NAND dies
ch5.r.active: Busy dies
ch5.r.iops: Random read IOPS
ch5.r.mbps: Throughput
:::

::: prose ch5-4
With **8 channels × 4 dies = 32 dies** and **QD=32**, random read throughput jumps from 19.0k IOPS on one die to roughly **610k IOPS**—a full **32.0×** speedup. That is why benchmarks look modest at QD=1 and explode at QD=32 or QD=64: the drive's internal flash array finally has enough work to keep every die busy. {#ch5.p3}
:::

::: strings
ch5.say: Out of <em>{total}</em> independent NAND dies, QD={qd} keeps <em>{active}</em> busy at once—yielding <em>{iops}</em> (<em>{mbps}</em>), a <em>{speedup}</em> speedup over a single die at QD=1.
:::

::: prose ch6
06 / Write Amplification {#ch6.num .num tag=div i18n=text}
:::

## Write Amplification & Trim: Why Full SSDs Slow Down {#ch6.title}

::: prose ch6-2
Flash writes in pages but can only erase in huge blocks; overwriting a small file forces the controller to copy live neighbors out before erasing the block. {#ch6.law .law i18n=text}

NAND flash has a strict rule: **you cannot overwrite a page in place**. To update even 4 KB inside a multi-megabyte block that still holds valid pages, the Flash Translation Layer (FTL) must copy those valid pages to a fresh block and then erase the entire old block. The ratio of internal NAND writes to host writes is the **Write Amplification Factor (WAF)**. {#ch6.p1}

Under steady-state random writes, if a victim block chosen for garbage collection still has a fraction v of valid pages, copying them leaves only (1 - v) free space—giving **WAF = 1 / (1 - v)**. As a drive fills up, v approaches 1 and WAF climbs hyperbolically. {#ch6.p2}
:::

::: prose ch6-3
### Lab 6 · Write Amplification (WAF), Over-Provisioning & Trim {#ch6.lab.title}

Push logical fill above 85%, then toggle Over-Provisioning (OP) and Trim to see how garbage collection steals write bandwidth. {#ch6.lab.how .how i18n=text}
:::

::: strings
ch6.leg.valid: Valid pages (GC must copy)
ch6.leg.invalid: Invalid / reclaimable space
ch6.ctl.fill: Logical drive fill
ch6.ctl.op: Over-provisioning (OP)
ch6.ctl.trim: Enable Trim (tell SSD which blocks are deleted)
ch6.r.waf: Write amplification (WAF)
ch6.r.victim: Victim valid share
ch6.r.host: Effective host write
ch6.r.raw: Raw NAND write
:::

::: prose ch6-4
The numbers explain why full SSDs crawl: at **85% fill** with consumer **7% over-provisioning** and Trim on, WAF reaches **4.9×** (cutting 4,000 MB/s NAND write down to **822 MB/s**). Enterprise drives reserve **28% OP**, dropping WAF to **3.0×** (**1,344 MB/s**). Turn **Trim** off even at **75% fill**, and the FTL keeps copying deleted files as if they were live, spiking WAF to **10.1×**. {#ch6.p3}
:::

::: strings
ch6.say: Victim blocks average <em>{victim}</em> valid data, giving a WAF of <em>{waf}</em>; even with {raw} internal NAND speed, host writes drop to <em>{host}</em>.
:::

::: prose ch7
07 / Polling vs. Interrupts {#ch7.num .num tag=div i18n=text}
:::

## Polling vs. Interrupts: The Last Microseconds {#ch7.title}

::: prose ch7-2
When a storage read takes ten microseconds, putting a CPU thread to sleep and waking it via an interrupt costs nearly as much as the read itself. {#ch7.law .law i18n=text}

Classic OS storage stacks rely on **hardware interrupts**: the CPU submits I/O and sleeps or switches tasks until the drive signals completion. On millisecond HDDs, that trade saved vast amounts of CPU time. {#ch7.p1}

On microsecond NVMe drives, the math flips. If flash takes **10 microseconds** and an interrupt plus context switch costs **6 microseconds**, waking up adds **60%** overhead (**16.0 microseconds** total). Interfaces like Linux <a href="../how-the-os-talks-to-hardware/#ch11">**io_uring IOPOLL**</a> and **SPDK** use **busy polling** instead: a core checks the local CQ ring directly, trimming software overhead to ~**0.5 microseconds** (**10.5 microseconds** total, **34.4%** faster). {#ch7.p2}
:::

::: prose ch7-3
### Lab 7 · Interrupt vs. Polling Latency and CPU Crossover {#ch7.lab.title}

Drag media latency and target IOPS to find the exact IOPS rate where busy polling uses less CPU than interrupts. {#ch7.lab.how .how i18n=text}
:::

::: strings
ch7.leg.irq: Interrupt (IRQ)
ch7.leg.poll: Polling (io_uring / SPDK)
ch7.ctl.media: Media latency
ch7.ctl.iops: Target IOPS load
ch7.ctl.irq: IRQ wakeup overhead
ch7.r.irqLat: IRQ total latency
ch7.r.pollLat: Poll total latency
ch7.r.irqCpu: IRQ CPU cores used
ch7.r.cross: CPU crossover
:::

::: prose ch7-4
Look at that crossover: at 3.5 μs of CPU time per interrupt, once load exceeds roughly **286k IOPS**, servicing interrupts alone consumes more than one full CPU core. Dedicating one polling core yields lower latency, tighter p99 tail latency, and less total CPU burn. {#ch7.p3}
:::

::: strings
ch7.say: Polling cuts per-I/O latency from <em>{irqLat}</em> to <em>{pollLat}</em>; interrupts burn <em>{irqCpu}</em> cores on wakeups alone, so above <em>{cross}</em> polling is actually cheaper on CPU too.
:::

::: prose ch8
08 / Where the Frontier Is {#ch8.num .num tag=div i18n=text}
:::

## Where the Frontier Is: PCIe 6.0, ZNS & GPUDirect {#ch8.title}

::: prose ch8-2
Today's storage bottleneck is rarely the flash interface alone, but CPU memory copies and firmware indirection—so the frontier bypasses both. {#ch8.law .law i18n=text}

From here, three engineering shifts define the current frontier of NVMe and AI storage: {#ch8.p1}

**First, link speed keeps doubling.** PCIe 6.0 replaces binary NRZ signaling with four-level PAM4 at 64 GT/s per lane, while NVM Express published **NVMe 2.1** in August 2024. In 2026, enterprise PCIe 6.0 SSDs entered mass production at around **28 GB/s** sequential read—roughly **50×** faster than SATA SSDs. {#ch8.p2}

**Second, skip CPU RAM and DMA straight to the GPU (GPUDirect Storage).** Under traditional POSIX I/O, bytes move from SSD to the kernel page cache, get copied by the CPU to user buffers, and then DMA to GPU memory. When loading tens of gigabytes of LLM weights, CPU memory copies saturate first. **GPUDirect Storage (GDS)** lets the NVMe controller DMA directly into GPU HBM over the PCIe switch with zero CPU copies. {#ch8.p3}

**Third, Zoned Namespaces (ZNS).** Because SSDs erase in sequential blocks anyway (Chapter 6), ZNS exposes those physical zones directly to databases and filesystems so software writes sequentially, eliminating random write amplification and shrinking expensive controller DRAM. {#ch8.p4}
:::

::: prose ch8-3
### Lab 8 · Loading LLM Weights: POSIX Copies vs. GPUDirect Storage {#ch8.lab.title}

Switch the data path and PCIe generation to compare how fast 40 GB of model weights reach GPU memory and how many CPU copies occur. {#ch8.lab.how .how i18n=text}
:::

::: strings
ch8.ctl.path: Data path
ch8.pa.posix: POSIX (CPU bounce copies)
ch8.pa.gds: GPUDirect Storage (1× SSD)
ch8.pa.multi: 4× NVMe GPUDirect array
ch8.ctl.gen: PCIe generation
ch8.ctl.size: Model weight size
ch8.r.bw: Effective bandwidth
ch8.r.time: Load time
ch8.r.copies: CPU memory copies
ch8.r.cpu: Host CPU copy load
:::

::: prose ch8-4
### Frontier Ledger (as of November 2026: established vs. demonstrated vs. open/claimed) {#ch8.frontier.title}

- <span class="tag h">Established</span> **NVMe 2.1 (published Aug 6, 2024)** and **PCIe 6.0 (64 GT/s PAM4)** specifications are finalized; link coding and framing fix a single PCIe 6.0 ×4 drive's usable ceiling near **28.5 GB/s**. {#ch8.f1}
- <span class="tag m">Demonstrated / In Production</span> **Enterprise PCIe 6.0 NVMe SSDs (Feb–Jul 2026):** Micron 9650 (mass production Feb 2026, rated up to 28,000 MB/s read, 5.5M random read IOPS) and Samsung PM1763 (mass production Jul 2026, 4nm controller, rated up to 28,400 MB/s read, 21,900 MB/s write). In our model, loading **40 GB** over direct GDS takes about **1.4 s** vs. **6.2 s** on POSIX. {#ch8.f2}
- <span class="tag m">Demonstrated</span> **Client PCIe 5.0 NVMe SSDs (2025–2026):** Flagship drives using 6nm controllers (such as SM2508) reach **14.7–14.9 GB/s** sequential read and 2M+ IOPS, though real-world game loading gains remain modest where CPU asset decompression is the bottleneck. {#ch8.f3}
- <span class="tag l">Open / Vendor Claims</span> **Client PCIe 6.0 & CXL NAND Pooling:** Mass client desktop adoption of PCIe 6.0 awaits mainstream consumer chipsets; using CXL to pool NAND as byte-addressable memory tiering is in early enterprise deployment, with tail-latency tradeoffs still being evaluated. {#ch8.f4}
:::

::: prose ch8-5
**Four things to take away:** Whenever someone asks why NVMe is fast, it comes down to: **1.** PCIe lanes wired straight to the CPU instead of narrow SATA; **2.** 64K per-core lock-free queues instead of AHCI's 1×32 spinlock; **3.** Host-RAM ring buffers + posted doorbells + DMA instead of uncached MMIO reads; **4.** High queue depth to feed parallel NAND dies, plus Trim and headroom to keep write amplification low. {#ch8.take .take}
:::

::: strings
ch8.say: Loading {size} GB of weights via <em>{path}</em> achieves <em>{bw}</em> in <em>{time}</em> with <em>{copies}</em> CPU memory copies.
:::

::: prose footer
**Models & Sources:** Each model is implemented locally and pinned by node tests. Bus and protocol figures reference NVM Express Base Specification 2.0 / 2.1 and PCI-SIG PCIe 4.0/5.0/6.0; queuing and polling models follow Linux blk-mq, io_uring (IOPOLL), and SPDK architectures; NAND latency and WAF follow standard steady-state FTL/GC models; 2026 enterprise SSD specs reference Micron (Feb 2026) and Samsung (Jul 2026) announcements. {#footer.sources}

**Related on this site:** <a href="../why-compute-waits-for-memory/#ch4">Why Compute Waits for Memory · Little's Law & Memory Wall</a> · <a href="../switches-that-compute/#ch7">How a Pile of Switches Learned to Do Arithmetic</a> (chapter 7, “The Clock and the Counter”) · <a href="../../../">Back to Knowledge Graph</a> {#footer.related}
:::

::: strings
cv.ch1.current: Selected setup
cv.ch1.ref: Baseline (NVMe 75 us)
cv.ch1.hddNote: HDD 8500 us off-scale (share shown)
cv.ch2.raw: Physical raw rate
cv.ch2.eff: Usable payload cap
cv.ch2.cur: Current QD throughput
cv.ch3.xlab: CPU cores
cv.ch4.host: Host DRAM
cv.ch4.ctrl: NVMe Controller (SSD)
cv.ch4.db: Doorbells
cv.ch4.dma: PCIe DMA Engine
cv.ch5.die: idle
cv.ch5.busy: busy
cv.ch6.victim: Victim Physical Block
cv.ch6.curve: WAF vs. Logical Fill %
cv.ch7.latTitle: Per-I/O Latency (us)
cv.ch7.cpuTitle: CPU Cores vs. IOPS
cv.ch8.cpu: CPU RAM Copy
cv.ch8.gpu: GPU HBM
:::
