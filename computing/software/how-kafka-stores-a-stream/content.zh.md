---
lang: zh
title: Kafka 怎么把消息流存成一本日志 · 一篇可以动手的长文
desc: 一条消息 send() 之后，落在哪台机器、哪个文件、哪个字节？这篇按 Apache Kafka 4.x 拆开这条路：分区就是只追加的日志，segment 文件和稀疏索引，Record Batch v2 的字节与 murmur2 分区器，顺序写、页缓存与 sendfile，ISR、高水位与 leader epoch，acks 与 min.insync.replicas 在哪种故障下丢数据，消费者组与再均衡，幂等生产者与事务，保留与日志压实，以及 KRaft、分层存储和共享组。六个可动手的模型在页面里跑同一套算法。
---

::: strings
nav.back: ← 知识索引
nav.lang: 语言
toc.label: 目录
toc.title: 目录
u.pct: {v}%
u.b: {v} 字节
u.kib: {v} KiB
u.mbs: {v} MB/s
u.min: {v} 分钟
u.gb: {v} GB
u.n: {v} 条
u.batches: {v} 批
u.steps: {v} 次比较
u.files: {v} 个文件
u.tick: 第 {v} 拍
u.none: 无
u.pairs: {v} 对
:::

# Kafka 怎么把消息流存成一本日志 {#hero}

::: strings
kicker: 计算机 · 软件原理 · 一篇可以动手的长文
:::

一条消息 <code>send()</code> 出去，落在哪台机器、哪个文件、哪个字节？<br>只会往末尾写字的磁盘，凭什么每秒吞下几十万条，又凭什么说"不丢不重"？ {.sub}

外卖平台的订单、App 里的每一次点击、银行流水的变更、监控系统的指标，在很多公司里都先汇进同一种系统：Apache Kafka。它的核心只有一个想法：**把消息流存成一本只能在末尾追加、按页码读取的日志**。这篇顺着一条消息走一遍：它被写进哪本日志、哪个文件、哪个字节（第 1 到 3 章）；为什么只在末尾写的磁盘能这么快（第 4 章）；一台机器宕机时它靠什么活下来，又在哪种配置下会丢（第 5、6 章）；消费者怎样分工、怎样记住读到哪（第 7 章）；"不重"和"日志不无限长"是怎么做到的（第 8、9 章）。最后两章是一本账：哪些流行说法站得住、前沿在哪，以及出问题时先问的三件事。 {.lead}

这篇由 AI（Claude）写成，**凭记忆**对照 Apache Kafka 4.x（2025 年 3 月发布的 4.0 起只用 KRaft、不再用 ZooKeeper 的版本线）的设计文档、KIP（Kafka 改进提案）与源码结构；文中的默认值、文件名和类名都列在本页目录的 <code>BRIEF.md</code> 里；2026-12-10 另一个 AI 评审者把全文读过一遍、改了几处，但同样只凭记忆，没有打开任何来源，之后的 4.x 小版本也可能改过个别默认值。六个实验室是玩具：它们按文档描述的算法（变长整数、CRC32C、murmur2 哈希、segment 滚动、稀疏索引、高水位、序号去重、压实）在页面里重写，规模缩小，时间被换成"拍"。读之前最好知道文件、磁盘和网络大致是什么；页缓存和系统调用见[[how-the-os-talks-to-hardware#ch10|一次 read() 穿过的每一层]]，多数派副本见[[distributed-systems#step0|副本与 quorum]]，Raft 共识由基础系列里讲"机器怎样达成一致"的那篇负责，这里只提一句。 {.note}

## 日志就是数据库：topic、分区与 offset {#ch1}

::: strings
toc: 日志、分区与 offset
:::

Kafka 只有一个核心数据结构：只能在末尾追加、按序号读取的日志。topic 是几本这样的日志，offset 是页码，读的人自己记住读到哪一页。 {.law}

2010 年前后，LinkedIn 的工程师碰到一个很具体的麻烦：网站每天产生海量的"活动数据"——谁看了哪个页面、点了哪条广告、搜了什么——要同时送进搜索、推荐、监控和离线的 Hadoop 集群。每多一个数据来源、每多一个使用方，就要多接一条管道，N 个来源乘以 M 个去处，管道数量按乘法增长。Jay Kreps、Neha Narkhede 和饶军（Jun Rao）的办法是在中间放一个系统：所有来源只管往里写，所有使用方只管从里读。2011 年他们在 NetDB 研讨会上发表了论文《Kafka: a Distributed Messaging System for Log Processing》，同年开源，第二年从 Apache 孵化器毕业。名字据 Kreps 自己的说法，是因为这是一个"为写而优化的系统"，而他喜欢卡夫卡的作品。

2013 年底，Kreps 写了一篇很长的博客《The Log: What every software engineer should know about real-time data's unifying abstraction》。他的论点是：日志不是数据库的附属品，而是很多系统的地基。[[how-postgresql-runs-a-query#ch9|PostgreSQL 的预写日志]]先把改动追加进 WAL 再改数据页；[[how-redis-answers-in-microseconds#ch7|Redis 的 AOF]]把每条写命令追加进文件；[[how-a-blockchain-agrees#ch1|区块链的哈希链]]也是只追加的，只是它追求的是"改不动"，而 Kafka 追求的是"所有人看到同样的顺序"。只要大家按同样的顺序重放同一本日志，就会得到同样的状态。

具体到 Kafka，有三个词要分清：

- **topic（主题）**：一类消息的名字，比如 <code>orders</code>。它只是一个逻辑上的分组，本身不存数据。 {#i1}
- **partition（分区）**：一个 topic 被切成若干个分区，每个分区才是一本真正的日志，可以放在不同的机器上。分区数是建 topic 时定的（之后可以加、不能减）。 {#i2}
- **offset（偏移）**：一条消息在分区里的序号，从 0 开始，一条一条往上加，永不重用。offset 只在本分区内有意义：<code>orders</code> 的 P0 的第 7 条和 P1 的第 7 条毫无关系。 {#i3}

::: diagram dg-log keys=dg.log
cap: 图 1　一个 topic 是几本只追加的日志。每个格子是一条消息，格子里的数字是 offset；新消息只能写在虚线格的位置。两个消费组各自记着读到哪里，互不影响。示意，不按比例。
aria: 示意图：主题 orders 有三个分区 P0、P1、P2，每个分区是一排编号从 0 开始的格子，末尾有一个待写入的虚线格；P0 下方标着两个消费组各自的读取位置
t: 主题 orders：三个分区，三本日志
ga: 消费组 A 读到 offset 6
gb: 消费组 B 还在 offset 2
w: 下一条消息只能写在这里
n: offset 只在本分区内有意义，跨分区没有全局顺序
:::

这个结构直接带来 Kafka 最常被误解的两个性质。第一，**顺序只在分区内成立**。同一个分区里，offset 小的一定先写进去、先被读到；但 P0 的 offset 5 和 P1 的 offset 3 谁先谁后，Kafka 不保证。想让同一个用户的所有事件保持先后，就要让它们进同一个分区——这是第 3 章分区器要做的事。第二，**读不会删除数据**。传统的消息队列像一个邮筒，信被取走就没了；Kafka 更像一本公开的账簿，消息按保留策略留在磁盘上（默认 7 天，第 9 章），每个读者自己拿一支书签。推荐系统读到第 6 页，离线报表还停在第 2 页，审计系统明天可以从第 0 页重读一遍。

书签本身也存在 Kafka 里：一个消费组读到哪儿，会作为一条普通消息写进一个内部主题（第 7 章）。所以"重放"在 Kafka 里几乎是免费的：把书签往回拨就行。这也是它被叫作"流平台"而不只是"消息队列"的原因：同一份数据，既能实时推给在线服务，又能整段重算历史。

为什么要切分区，而不是一个 topic 就是一本日志？因为一本日志只能在一个地方追加：一台机器的一块盘、一个网卡、一个 leader 副本。切成 12 个分区，写入就能摊到 12 个地方，读的一方也能开 12 个消费者并行（第 7 章）。代价是放弃了全局顺序。这个取舍贯穿全文：Kafka 几乎所有的"快"和"可扩展"，都是靠把一个大问题切成很多个互不相干的小日志换来的。

这一章没有实验室，因为结构本身就是答案；第 2 章开始我们把这本"日志"打开，看它在磁盘上到底是什么。 {.take}

## 一个分区在磁盘上：segment 文件与稀疏索引 {#ch2}

::: strings
toc: segment 与稀疏索引
:::

一个分区在磁盘上是一个目录，里面一串按起始 offset 命名的 segment 文件；找一条消息靠三步：先找段，再在稀疏索引里二分，最后顺序扫几批。 {.law}

在一台 broker（Kafka 服务进程）的数据目录里，<code>orders</code> 的 0 号分区就是一个叫 <code>orders-0</code> 的文件夹。打开它，会看到一组组同名不同后缀的文件：<code>00000000000000000000.log</code>、<code>00000000000000000000.index</code>、<code>00000000000000000000.timeindex</code>，然后是 <code>00000000000000530000.log</code> 这样的下一组。文件名是 20 位补零的数字，就是这个文件里**第一条消息的 offset**（叫 base offset）。每一组叫一个 segment（段）。除了这些，目录里还有记录 leader 换届历史的 <code>leader-epoch-checkpoint</code>（第 5 章）、保存生产者状态的 <code>.snapshot</code>（第 8 章）和事务用的 <code>.txnindex</code>（第 8 章）。

<code>.log</code> 文件里装的是一个接一个的**记录批次**（record batch，第 3 章拆它的字节），和网络上传来的格式几乎一样。只有最后一个 segment 是"活动段"，新数据都追加在它的末尾；它长到 <code>segment.bytes</code>（默认 {=ch2.segGiB} GiB）或者存在时间超过 <code>segment.ms</code>（默认 7 天）时，Kafka 就把它封口，新开一个以下一个 offset 命名的段。已经封口的段从此只读。

为什么要切段？因为删除和压实都按段做。保留期（<code>retention.ms</code>，默认 {=ch2.retDays} 天）到了，Kafka 不是在文件里一条条抹掉旧消息，而是把整个最老的段文件删掉——一次 <code>unlink</code>，不碰其他数据。这也意味着保留是"至少"而不是"恰好"：一个段里只要还有一条没过期，整段都会留着。

::: diagram dg-seg keys=dg.seg
cap: 图 2　上：一个分区目录里的 segment 文件，文件名是该段第一条消息的 offset（数字取自下面实验室的默认设置）。下：稀疏索引的每一项是"offset → 文件内字节位置"，只覆盖一部分批次。
aria: 示意图：分区目录 orders-0 下列出四个以 20 位 offset 命名的 .log 文件，最后一个是活动段；下方左边是四条索引项，箭头指向右边 .log 文件中对应的字节位置
pair: 每个 .log 旁边还有同名的 .index 和 .timeindex
act: 金色的是活动段，只有它在追加
idx: 稀疏索引 .index
lg: .log 里的批次
s1: ① 找段：起始 offset ≤ 目标的最后一个段
s2: ② 二分索引：≤ 目标的最后一项给出字节位置
s3: ③ 从那个位置顺序读批次头，直到找到目标
:::

现在设想消费者说："给我 <code>orders-0</code> 从 offset 1234 开始的数据。"broker 要做三件事：

- **找段**。broker 在内存里用一个按 base offset 排序的跳表（Java 的 <code>ConcurrentSkipListMap</code>）记着所有段，取"起始 offset ≤ 1234 的最后一个段"，一次查找就定位到文件。 {#f1}
- **查稀疏索引**。<code>.index</code> 不是每条消息都记，而是每写入大约 <code>index.interval.bytes</code>（默认 {=ch2.intervalKiB} KiB）的数据才记一项。每项 8 字节：4 字节的相对 offset（相对本段的 base offset）加 4 字节的文件位置。在这张有序的小表里做[[binary-search|二分查找]]，找到"offset ≤ 1234 的最后一项"，就知道从 <code>.log</code> 的哪个字节开始读。 {#f2}
- **顺序扫**。从那个字节位置起，一批一批地读批次头（定长的批头就够判断它覆盖哪些 offset、多长），跳过不需要的，直到碰到包含 1234 的那一批。 {#f3}

::: lab ch2-model
model.title: 一个分区的 segment 与稀疏索引（规模缩小：2,000 条消息，每批 10 条）
model.how: 拖动"消息体大小""segment 大小""索引间隔"，看文件怎样被切成段、每段记了几项索引；再拖"要找的 offset"，看三步查找各花了多少：金色是找到的段，青色竖线是索引项，绿色是最后顺序扫过的批次。
ctl.val: 消息体大小
ctl.seg: segment 大小
ctl.int: 索引间隔
ctl.off: 要找的 offset
cv.aria: 横条代表分区里的各个 segment 文件，目标所在的段被放大，显示索引项位置和顺序扫描经过的批次
cv.segs: segment 文件（按 base offset 排列）
cv.zoom: 目标段放大：竖线是索引项，绿色是顺序扫过的批次
lg.idx: 索引项
lg.scan: 顺序扫过
lg.hit: 目标批次
read.segs: segment 文件数
read.file: 目标所在文件
read.steps: 索引项 / 二分比较
read.scan: 顺序扫过的批次
say.idx: 先按文件名找到 <em>{file}</em>；在它的 {n} 项索引里二分 {steps} 次，落到字节位置 {pos}；再顺序读 <em>{scan}</em> 个批次头就找到 offset {off}。若没有索引，要从段头扫 {full} 批。
say.head: offset {off} 落在 <em>{file}</em> 的开头，比第一条索引项还靠前，于是直接从文件第 0 字节读起，扫了 <em>{scan}</em> 批。稀疏索引的代价就在这里：两项之间的数据只能顺序扫。
:::

默认设置下，每批 10 条、每条消息体 100 字节的批次占 {=ch2.batch} 字节，64 KiB 的玩具段装不下太多批，2,000 条消息被切成 {=ch2.segs} 个段。找 offset 1234 时，broker 先定位到 <code>{=ch2.file}</code>，在它的 {=ch2.entries} 项索引里二分 {=ch2.steps} 次，再顺序读 {=ch2.scanned} 个批次头就到了；没有索引的话要从段头扫 {=ch2.full} 批。

放回真实规模：一个 {=ch2.segGiB} GiB 的段、每 {=ch2.intervalKiB} KiB 一项索引，最多 {=ch2.realEntries} 项，索引文件 {=ch2.realIdxMiB} MiB，二分最多 {=ch2.realSteps} 次比较，然后顺序扫过大约一个索引间隔的数据（4 KiB 再加最多一批）。索引文件按 <code>segment.index.bytes</code>（默认 {=ch2.idxMaxMiB} MiB）预先分配，并用 <code>mmap</code> 映射进内存，查找时就是在内存里读数组；段封口时，多余的预分配空间会被截掉。源码注释里还提到一个小优化：大多数读者都在追最新的数据，所以二分先在索引末尾的一小段"热区"里找，让常用的那几页一直留在页缓存里，不必为偶尔的旧查询把整张索引读进来。

<code>.timeindex</code> 是同样思路的第二张表：每项 12 字节，记"时间戳 → offset"，用来回答"给我昨天下午三点以后的数据"（<code>offsetsForTimes</code>），也用来判断一个段是不是整段过期。它要求同一个分区里记下的最大时间戳单调不减，所以生产者把时间戳写乱了也不会让索引失序，只是查到的位置偏保守。

这和数据库的索引是两种东西。B 树索引要支持任意位置的插入和删除，所以要分裂、合并页（另一篇在写的 SQLite 拆解会讲它怎样把这件事做在一个文件里）；Kafka 的索引只会在末尾追加，offset 天然有序，所以一张定长数组加二分就够了，而且稀疏到每 4 KiB 才记一项，整张索引常驻内存也不贵。代价也清楚：它只能按 offset 或时间找，**不能按 key 找**。想查"用户 42 的所有订单"，Kafka 帮不上忙，那是下游数据库的事。

模型的边界：这里每批固定 10 条、大小相同，段只按大小滚动，不模拟按时间滚动、时间索引和页缓存命中；真实的索引项记的是批次里的某个 offset 和批次起点的字节位置，细节以源码 <code>LogSegment.append</code> 与 <code>OffsetIndex.lookup</code> 为准。读一次 <code>read()</code> 从系统调用到磁盘之间还有哪几层，见[[how-the-os-talks-to-hardware#ch10|一次 read() 穿过的每一层]]。 {.take}

## 生产者：分区器、攒批与一批消息的字节 {#ch3}

::: strings
toc: 分区器、攒批与批次字节
:::

生产者从不一条一条地发：它先用 key 的哈希选分区，在内存里按分区攒成批，一批共用一个 61 字节的头，每条记录只记它和批头的差值。 {.law}

你在代码里写下 <code>producer.send(new ProducerRecord("orders", "user-42", json))</code>，这一行返回得很快，因为它并没有把消息发出去。它做了三件事：把 key 和 value 序列化成字节；**选分区**；把这条记录放进内存里一个叫 <code>RecordAccumulator</code> 的缓冲区，挂在该分区当前正在攒的那一批后面。真正发网络请求的是另一个后台线程 <code>Sender</code>：它不停地检查哪些批"可以走了"，把发往同一台 broker 的多个分区的批打包进一个 <code>ProduceRequest</code>。

**选分区。**有 key 的消息，默认分区器算 <code>murmur2(key 的字节)</code>，抹掉符号位，再对分区数取模。同一个 key 永远落进同一个分区，于是同一个用户的事件天然有序。我们页面里的 murmur2 按 Kafka 源码 <code>Utils.murmur2</code> 的写法重写（种子 <code>0x9747b28c</code>），并用 Kafka 单元测试里的 6 组输入输出逐一核对过（凭记忆取的测试向量，全部吻合，见 <code>BRIEF.md</code>）：<code>user-42</code> 在 6 个分区里落进 P{=ch3.p42}。取模也带来一个常被忽视的后果：**给 topic 加分区会让 key 搬家**。从 6 个分区加到 7 个，<code>user-0</code> 到 <code>user-999</code> 这 1,000 个 key 里有 {=ch3.move7}% 换了分区；加倍到 12 个，也有 {=ch3.move12}% 换了分区。搬家之后，同一个用户的新旧事件分在两本日志里，"按 key 有序"在这一刻就断了。所以按 key 排序的 topic，分区数最好一开始就留够。哈希为什么能把 key 摊匀、又为什么摊匀之后改模数就要大搬家，见[[hashing|哈希]]。

没有 key 的消息不需要固定去处。早年的做法是轮流发给每个分区，结果每个分区的批都攒不满。2.4 版起改成"粘性"分区器（KIP-480）：一直往同一个分区塞，塞满一批再换下一个；3.3 版起又让它参考各 broker 那边的积压（KIP-794），少往慢的那台塞。

**攒批。**一批什么时候"可以走"？满了（<code>batch.size</code>，默认 {=ch3.batchKiB} KiB），或者等够了 <code>linger.ms</code>。<code>linger.ms</code> 在 4.0 之前默认是 0，4.0 起改成 5 毫秒（KIP-1030）：多等几毫秒，换来更满的批、更少的请求。压缩（gzip、snappy、lz4、zstd）也是以批为单位做的，一批里几十条相似的 JSON 一起压，比一条条压省得多；而且 broker 一般原样保存压缩后的批，消费者拿到再解压，中间不再重新编码。

一批长什么样？从 0.11 版（2017 年，随 KIP-98 一起）开始，Kafka 用"magic = 2"的 Record Batch v2 格式。批头是固定的 13 个字段，共 {=ch3.hdr} 字节：

::: diagram dg-batch keys=dg.batch
cap: 图 3　Record Batch v2 的批头，按比例画（1 字节 = 14 像素）：13 个字段共 61 字节，后面跟着变长的记录。金色部分由 CRC32C 校验。
aria: 示意图：从上到下列出批头的 13 个字段名和字节数，条形长度与字节数成正比，attributes 及之后的字段和记录被标为 CRC32C 校验范围
t: 批头 13 个字段，共 61 字节（右边数字是字节数）
crc: CRC32C 覆盖：从 attributes 到批的末尾
free: 不在校验内：broker 可以改写 offset 和 leader epoch
sum: 每条记录的长度、差值和 key、value 长度都是变长整数
:::

几个设计值得停一下。<code>baseOffset</code> 由 broker 在追加时填写，生产者发来时是 0；<code>partitionLeaderEpoch</code> 也由 broker 填（第 5 章）。正因为这两个字段可能被改写，CRC32C 故意从 <code>attributes</code> 开始算，broker 改它们不用重算校验和。<code>producerId</code>、<code>producerEpoch</code> 和 <code>baseSequence</code> 是第 8 章幂等生产者的身份证和流水号。

批里的每条记录则极度精打细算：除了一个目前没用上的 1 字节 <code>attributes</code>，长度、时间戳与批头的差、offset 与批头的差、key 长度、value 长度、header 个数，全用 zigzag 变长整数（和 Protocol Buffers 一样：小数字只占 1 字节，<code>-1</code> 也只占 1 字节，用来表示"没有 key"）。v2 之前的 v1 格式每条消息自带 34 字节的固定开销（12 字节 offset 与长度，加 22 字节的 CRC、magic、属性、8 字节时间戳和两个 4 字节长度）。

::: lab ch3-model
model.title: 一批消息的字节（按 DefaultRecordBatch 的布局编码，CRC32C 当场计算）
model.how: 选一个 key，拖动"value 长度"和"每批条数"，看批头和第一条记录的每个字节；再拖"分区数"，看这个 key 落进哪个分区、加一个分区会让多少 key 搬家。把"每批条数"拖到 1，看新格式什么时候反而比旧格式更费。
ctl.key: key
key.null: 无 key
key.short: user-42
key.long: order-2026-12-10-000123
ctl.val: value 长度
ctl.n: 每批条数
ctl.p: 分区数
hex.aria: 批头 61 字节和第一条记录的十六进制字节，按字段着色
lg.h: 批头
lg.k: CRC32C
lg.r: 记录的变长头
lg.y: key
lg.v: value（只显示前几字节）
read.size: 整批字节数（旧格式）
read.ovh: 每条开销 新 / 旧
read.crc: CRC32C
read.part: 分区 · 加一个分区搬家
sticky: 粘性
say.small: 只有 {n} 条时，61 字节的批头摊不薄：整批 <em>{size}</em>，比旧格式的 {v1} 还多。批越小，新格式越不划算。
say.big: {n} 条共用一个批头，每条开销只剩 <em>{ovh}</em>，旧格式是 {v1o}；整批 {size}，比旧格式省 <em>{save}</em>。这就是 Kafka 一定要攒批的原因。
:::

默认的一批：10 条记录，key 是 <code>user-42</code>，value 100 字节。第一条记录占 {=ch3.rec0} 字节（107 字节的 key 和 value，加 9 字节的记录头：1 字节 <code>attributes</code> 和 8 字节变长整数），整批 {=ch3.b10} 字节，CRC32C 是 <code>{=ch3.crc}</code>；同样 10 条用旧格式要 {=ch3.v10} 字节，省了 {=ch3.save10}%。每条摊到的开销从 {=ch3.v1ovh} 字节降到 {=ch3.ovh10} 字节。但把"每批条数"拖到 1，新格式要 {=ch3.b1} 字节，旧格式只要 {=ch3.v1} 字节：**v2 是为攒批设计的**，一条一批反而更费。这解释了为什么 <code>linger.ms</code> 的默认值会被调大：批攒满一点，头的成本就摊薄一点。

这里的编码我们没有拿真实 broker 用 <code>kafka-dump-log</code> 导出的字节逐个比对（本机没有 Kafka），只核对了三样能独立验证的东西：CRC32C 对标准检验串 <code>123456789</code> 给出 <code>0xE3069283</code>；变长整数和 zigzag 与 Protocol Buffers 的规则一致，并能被页面里另写的解码器读回；murmur2 吻合 Kafka 测试里的向量。字段顺序和 61 字节总长凭记忆写自 <code>DefaultRecordBatch</code>，列为待核对。

模型的边界：实验室里同一批的 key 都相同，没有 header，不压缩，时间戳每条递增 1 毫秒；真实的批由 <code>batch.size</code>、<code>linger.ms</code>、内存缓冲（<code>buffer.memory</code>）和网络回压共同决定，几毫秒里能攒多少条取决于你的写入速率。 {.take}

## 为什么快：顺序写、页缓存与 sendfile {#ch4}

::: strings
toc: 顺序写、页缓存与零拷贝
:::

Kafka 快，不是因为它有更快的磁盘，而是因为它只做磁盘最擅长的事——在末尾顺序写；把缓存交给操作系统；把发送交给内核。 {.law}

Kafka 的官方设计文档里有一节标题叫"不要害怕文件系统"（Don't fear the filesystem）。它举了一组数字：在一组 6 块 7200 转 SATA 盘组成的 RAID-5 上，顺序写大约 {=ch4.ratio} 倍于随机写——约 600 MB/s 对约 100 KB/s。机械硬盘的时间几乎全花在磁头移动上，只要一直在末尾写，磁头就几乎不用动。文档承认这是老硬件上的数字；固态盘上随机写的惩罚小得多，但顺序追加仍然是最省事的写法：不需要原地改数据，也不会把整块闪存反复擦写。

**页缓存。**Kafka 跑在 JVM 上，但它刻意**不在自己的堆里缓存消息**。理由有二：Java 对象比原始字节占得多，几十 GB 的堆会让垃圾回收停顿变长；而且操作系统本来就会把最近读写过的文件页留在内存里（页缓存），自己再缓存一份等于存两遍。于是 broker 写消息就是往文件末尾 <code>write()</code>，数据先进页缓存，由内核在后台写回磁盘；读的时候，刚写进去的数据大多还在页缓存里，根本不碰盘。broker 重启时，JVM 的缓存会全丢，页缓存却还热着。页缓存、系统调用与磁盘之间的每一层见[[how-the-os-talks-to-hardware#ch10|一次 read() 穿过的每一层]]。对比一下 Redis：它把全部数据放在进程内存里，持久化时靠[[how-redis-answers-in-microseconds#ch7|fork 加写时复制]]拍快照；Kafka 反过来，数据本来就在文件里，内存只是文件的缓存。

**不 fsync。**这里有一个常被忽略的事实：Kafka 默认**不会**在每条消息写入后调用 <code>fsync</code> 强制落盘（<code>log.flush.interval.messages</code> 默认不设上限，刷盘交给操作系统）。它对持久性的承诺来自副本：一条消息被确认时，它在几台机器的页缓存里，而不一定在任何一块盘上（第 6 章）。这和 PostgreSQL 提交事务时要等 WAL <code>fsync</code> 完成（[[how-postgresql-runs-a-query#ch9|WAL 与全页写]]）是两种不同的赌法：一个赌单机的盘，一个赌几台机器不会同时断电。

**零拷贝。**消费者来取数据时，最朴素的写法是 <code>read()</code> 把文件读进用户态缓冲，再 <code>write()</code> 写进套接字。设计文档把这条路数得很清楚：数据从磁盘到页缓存（DMA），从页缓存拷到用户缓冲（CPU），再拷到套接字缓冲（CPU），最后到网卡（DMA），一共 4 次拷贝、2 次系统调用。Kafka 用 Java 的 <code>FileChannel.transferTo</code>，在 Linux 上就是 <code>sendfile</code>：数据不再绕道用户态，进出用户态的那两次 CPU 拷贝和一次系统调用都省了；网卡支持分散-聚集（scatter-gather）时，内核只把页缓存的位置交给网卡，CPU 一个字节也不搬，不支持时内核里还剩一次到套接字缓冲的拷贝。这之所以行得通，是因为 Kafka 存在磁盘上的批和发到网络上的批是**同一种格式**（第 3 章），broker 不需要解开、改写、再编码。同一招在 Nginx 发静态文件时也用，见[[how-nginx-handles-ten-thousand-connections#ch9|Nginx 的 sendfile]]；为什么"少拷一次"在硬件层面这么值钱，见[[coherent-interconnects#ch1|复制还是共享]]。

::: diagram dg-copy keys=dg.copy
cap: 图 4　把页缓存里的数据发给一个消费者。左：read() 加 write()，CPU 搬两次。右：sendfile（网卡支持分散-聚集时），CPU 一个字节也不搬。示意，不按比例。
aria: 示意图：左列从磁盘、页缓存、用户态缓冲、套接字缓冲到网卡共五个方框，其中两段箭头标为 CPU；右列从磁盘、页缓存直接到网卡，两段箭头都标为 DMA
l: read() + write()
r: sendfile
disk: 磁盘
pc: 页缓存
ub: 用户态缓冲
sb: 套接字缓冲
nic: 网卡
rn: 页缓存直接交给网卡
rn2: 2 次系统调用变 1 次
f: 数据已在页缓存时，第一步磁盘读取就省掉了
:::

但零拷贝有两个前提，现实里经常不成立。第一，**开了 TLS 就没有零拷贝**。Kafka 的加密在 JVM 里做，broker 必须先把明文读进用户态、加密、再写出去，两次 CPU 拷贝又回来了，还多了一遍加密。第二，**数据得在页缓存里**。一个落后很久的消费者要读的是几十分钟甚至几小时前的数据，早被挤出了缓存，只能真去读盘；更糟的是，它读进来的旧页会把别人正在用的新页挤走。

::: lab ch4-model
model.title: 发给消费者的字节由谁来搬（按设计文档对拷贝路径的计数）
model.how: 切换"发送方式"，拖动"消费者数"和"写入速率"，看 CPU 每秒要搬多少字节；再把"落后的消费者"往右拖，看它要的数据什么时候超出"页缓存大小"，开始从磁盘读。
ctl.mode: 发送方式
mode.rw: read+write
mode.send: sendfile
mode.tls: TLS
ctl.c: 消费者数
ctl.mb: 写入速率
ctl.lag: 一个消费者落后
ctl.cache: 页缓存大小
cv.aria: 柱状图对比当前设置下每秒的 CPU 拷贝量、加密量、磁盘读取量和网络发送量
cv.cpu: CPU 拷贝
cv.enc: 加密
cv.disk: 读磁盘
cv.net: 发网络
read.cpu: CPU 拷贝
read.disk: 磁盘读取
read.ctx: 每次 fetch 上下文切换
read.lagmb: 落后者要的数据
say.hot: 所有消费者要的数据都还在页缓存里，磁盘读取为 0；这种发送方式下 CPU 每秒拷贝 <em>{cpu}</em>，网卡发出 {net}。
say.cold: 落后的那个消费者要的数据有 <em>{lag}</em>，超过了 {cache} 的页缓存，只能从磁盘读 <em>{disk}</em>，还会把别人正在读的新页挤出缓存。
say.tls: 开了 TLS，broker 必须把明文读进 JVM 加密再写出：CPU 每秒要搬 <em>{cpu}</em>、加密 {enc}，零拷贝的好处没了。
:::

默认是 5 个消费者、每秒写入 100 MB：用 <code>sendfile</code> 时 CPU 拷贝是 {=ch4.sendCopy} MB/s，切到 TLS 就变成 {=ch4.tlsCopy} MB/s，外加一半那么多的加密：每个字节搬两次，只加密一次。一个落后 60 分钟的消费者，要的数据约 {=ch4.coldLagGB} GB，任何一台普通机器的页缓存都装不下，于是它每秒从盘上读 {=ch4.coldDisk} MB。运维上那句老话"别让一个慢消费者拖垮整个集群"，说的就是这件事。

模型的边界：这是计数，不是测速。它假设一次拷贝的代价和字节数成正比，不考虑网卡是否支持分散-聚集 DMA、内核 TLS（kTLS）之类的优化，也不模拟页缓存的替换策略（落后者的数据一旦超出缓存就算全部从盘读）。大批次还让 TCP 每次发送更满、确认更少，拥塞窗口的事见[[tcp-congestion#step4|TCP 拥塞控制]]。数据库也用“只追加、后台再整理”的办法，见[[how-data-is-found-on-disk#ch5|《数据库索引怎么从一亿行里找到一行》第 5 章]]。 {.take}

## 副本：ISR、高水位与 leader epoch {#ch5}

::: strings
toc: ISR、高水位与 leader epoch
:::

每个分区有一个 leader 负责读写，其余副本像普通消费者一样从 leader 拉取；跟得上的副本叫 ISR，所有 ISR 都已经有的位置叫高水位，消费者只能读到它之前。 {.law}

一台机器的页缓存会随断电消失，所以 Kafka 的持久性靠的是**副本**：每个分区通常放 3 份（<code>replication.factor = 3</code>），分在三台 broker 上。三份里有一份是 leader，生产者和（默认情况下的）消费者都只跟它打交道；另外两份是 follower，它们做的事和消费者几乎一样：不停地向 leader 发 <code>Fetch</code> 请求，"给我 offset N 之后的数据"，拿到就追加进自己的日志。

这种"follower 主动拉"的设计有个巧妙的副产品：leader 不需要额外的确认消息，就能从 follower 下一次拉取的起点知道它已经存到哪了。每个副本日志的末尾叫 **LEO**（log end offset，下一条要写的 offset）。leader 记着每个 follower 的 LEO，然后维护两样东西：

- **ISR**（in-sync replicas，同步副本集）：最近一段时间内追上过 leader 末尾的副本，含 leader 自己。一个 follower 若超过 <code>replica.lag.time.max.ms</code>（2.5 版起默认 30 秒，此前是 10 秒）都没追上，就被踢出 ISR；追上了再加回来。早年 Kafka 还按"落后多少条"来判断，后来去掉了：流量一突增，健康的副本也会暂时落后很多条。 {#r1}
- **高水位**（high watermark, HW）：ISR 里所有副本都已经有的位置，也就是 ISR 中最小的 LEO。高水位以下的消息才算"已提交"，消费者只能读到这里；follower 也从 leader 的响应里得知高水位，比 leader 晚一轮。 {#r2}

::: diagram dg-isr keys=dg.isr
cap: 图 5　三个副本的日志。leader A 写到 offset 9，B 到 8，C 到 5；三者都在 ISR 里，所以高水位停在 6：消费者此刻只能读到 offset 5。C 若再不追上，过一阵就会被踢出 ISR，高水位随之跳到 9。
aria: 示意图：三行格子分别代表副本 A、B、C，A 有 10 格、B 有 9 格、C 有 6 格，一条绿色虚线竖在第 6 格处标为高水位
a: A（leader）
b: B（follower）
c: C（follower，落后）
hw: 高水位 = ISR 里最小的 LEO
leo: 虚线格：该副本还没有的 offset
rule: 消费者只读到高水位之前；C 被踢出后，高水位跳到 B 的位置
:::

这和多数派 quorum 不太一样。[[distributed-systems#step0|多数派副本]]要 2f+1 份才能容忍 f 份失效，因为写入只等过半；Kafka 的 ISR 可以在 f+1 份时容忍 f 份失效，因为它等的是"ISR 里的每一份"，而 ISR 本身会伸缩。代价是：ISR 缩小时，一条消息被确认所需的份数也跟着变少，这正是第 6 章要量化的风险。至于三副本相对纠删码要多花多少空间，见[[storage-over-a-network#ch9|三副本与纠删码]]。

**换 leader 时截断到哪？**leader 挂了，控制器从 ISR 里挑一个新 leader。其他副本要把自己日志里"新 leader 没有的那部分"截掉，再从新 leader 拉。0.11 之前，follower 重启后会截断到自己记得的高水位；可高水位在 follower 那里比 leader 晚一轮，于是出现过两种事故：截掉了其实已经提交的消息；或者两个副本在同一个 offset 上存了不同的消息，从此再也对不上。KIP-101 用 **leader epoch** 修好了它：每换一次 leader，epoch 加一，每个副本在 <code>leader-epoch-checkpoint</code> 文件里记下"epoch → 这一届的起始 offset"，批头里也带着 epoch（第 3 章的 <code>partitionLeaderEpoch</code>）。follower 回来后不再看高水位，而是问新 leader："epoch X 在你那儿结束在哪个 offset？"然后截到那里。

::: diagram dg-epoch keys=dg.epoch
cap: 图 6　leader epoch 截断（KIP-101 描述的情形）。B 曾在 epoch 0 当 leader，写下的 offset 2 没来得及复制就宕机；A 成为 epoch 1 的 leader，在 offset 2、3 写了别的消息。B 回来后按 epoch 截断，而不是按自己记得的高水位。
aria: 示意图：A 的日志是 offset 0、1 属于 epoch 0，offset 2、3 属于 epoch 1；B 的日志 offset 0、1 属于 epoch 0，offset 2 也标为 epoch 0 但以红色虚线框出表示要被截掉
a: A：现任 leader（epoch 1）
b: B：前任 leader，刚恢复
q: B 问 A：epoch 0 在你那儿结束在哪？
r: A 答：offset 2（epoch 1 从 2 开始）
t: B 截掉 offset 2 及之后，再从 A 拉 2、3
old: 旧做法按高水位截断，可能截多，也可能留下冲突
:::

谁来挑新 leader、谁来记录 ISR 的变化？在 4.x 里是 KRaft 控制器：几台专门的节点用 Raft 共识维护一本"元数据日志"，分区的 leader、ISR 和 epoch 都是这本日志里的记录。Raft 本身的选举和日志复制由基础系列里讲"机器怎样达成一致"的那篇负责，这里只需要知道：元数据的变化本身也是一本日志，这是 Kafka 把"一切都是日志"贯彻到底的地方（第 10 章）。

这一章的结构——leader、follower 拉取、ISR 伸缩、高水位、按 epoch 截断——就是下一章实验室里跑的那个副本模型。 {.take}

## acks 与 min.insync.replicas：哪种配置在哪种故障下丢数据 {#ch6}

::: strings
toc: acks 与丢数据
:::

"已确认"只代表这一刻 ISR 里的副本都写进了内存，不代表落了盘，也不一定是三份；丢不丢，取决于 acks、ISR 能缩到多小，以及允不允许不干净的选主。 {.law}

生产者用 <code>acks</code> 决定"等到什么时候才算发成功"：

- <code>acks=0</code>：发出去就算成功，不等任何回应。连 leader 有没有收到都不知道。 {#a0}
- <code>acks=1</code>：leader 写进自己的日志就回应。follower 还没拉走时 leader 挂了，这条就没了。 {#a1}
- <code>acks=all</code>（<code>-1</code>）：等 **ISR 里的每个副本**都有了才回应，也就是等高水位越过它。注意是"当前 ISR"，不是"全部副本"。 {#a2}

3.0 版起，生产者默认就是 <code>acks=all</code> 加幂等（KIP-679）。但 broker 端的 <code>min.insync.replicas</code> 默认是 1：ISR 可以一路缩到只剩 leader 自己，<code>acks=all</code> 也照样确认——这时它和 <code>acks=1</code> 没有区别。把 <code>min.insync.replicas</code> 设成 2，ISR 不足 2 份时 leader 会拒绝 <code>acks=all</code> 的写入（<code>NOT_ENOUGH_REPLICAS</code>），宁可不可用，也不在只有一份时确认。最后一道闸是 <code>unclean.leader.election.enable</code>（0.11 起默认关）：ISR 里的副本全没了时，要不要让一个不在 ISR 里、缺了数据的副本当 leader。打开，分区马上恢复可用，但它缺的那些"已确认"的消息就永远没了；关着，分区一直不可用，直到 ISR 里的某个副本回来。

这些开关不是凭空设计的。2013 年，Kyle Kingsbury 在他的 Jepsen 系列里测试了当时的 Kafka 0.8：在网络分区下，ISR 缩到只剩 leader，leader 再挂掉，一个落后的副本当选，已经确认过的写入大量丢失。Kafka 之后加入了 <code>min.insync.replicas</code>，并把不干净选主做成可以关、后来默认关的选项。

::: lab ch6-model
model.title: 一个三副本分区里，leader 在你选的时刻宕机（第 5 章的副本模型）
model.how: 选 acks、min.insync.replicas 和"follower 状态"，决定开不开不干净选主，再拖"宕机时刻"。每拍生产者写一条；跟得上的 follower 每拍拉一次，落后 1 拍；掉队的 follower 从第 4 拍起停止拉取，3 拍后被踢出 ISR。看图里谁有哪些消息、高水位在哪、哪些"已确认"的消息在换主后没了（红框）。
ctl.lag: follower 状态
lag.0: 都跟得上
lag.1: C 掉队
lag.2: B、C 都掉队
ctl.unclean: 允许不干净选主
ctl.crash: 宕机时刻
cv.aria: 三行格子代表副本 A、B、C 在宕机时刻的日志，标出高水位、ISR、已确认的消息和换主后丢失的消息
cv.hw: 高水位
cv.isr: ISR
cv.out: 已被踢出 ISR
cv.acked: 青色底：生产者收到了确认
cv.lost: 红框：已确认但换主后丢失
cv.new: 新 leader
cv.dead: 宕机
read.ack: 收到确认的条数
read.rej: 被拒绝或报错
read.lead: 新 leader
read.lost: 丢失的已确认消息
who.A: A
who.B: B
who.C: C
who.none: 无（分区下线）
say.safe: 新 leader 是 {lead}，它有到 offset {leo} 之前的全部消息；{acked} 条已确认的消息<em>一条没丢</em>。{rej}
say.lost: 新 leader 是 {lead}，它的日志只到 offset {leo}；生产者以为成功的消息里有 <em>{lost} 条</em>随旧 leader 一起没了。
say.offline: ISR 里只剩已经宕机的 A，又不允许不干净选主：分区<em>下线</em>，在 A 回来之前谁也读写不了。没丢数据，丢的是可用性。
say.rej: 另有 {n} 次写入因为 ISR 不足被拒绝或报错，生产者会收到异常并重试。
:::

默认设置（<code>acks=1</code>、三副本都跟得上、第 10 拍宕机）丢了 {=ch6.d1lost} 条：最后那条只在 leader 上，follower 还没来得及拉。把实验室能选的组合全部跑一遍——每种 <code>acks</code> × <code>min.insync.replicas</code> × 选主方式下，有 3 种 follower 状态 × 15 个宕机时刻，共 {=ch6.cases} 种情形，总计 {=ch6.all} 种——结果是这样的：

- <code>acks=1</code>，不干净选主关：{=ch6.cases} 种情形里 {=ch6.a1loss} 种丢了已确认的消息，其余是分区下线。打开不干净选主：{=ch6.a1lossU} 种情形每一种都丢了已确认的消息。 {#t1}
- <code>acks=all</code>、<code>min.insync.replicas=1</code>：选主干净时从不丢，但两个 follower 都掉队后宕机的 {=ch6.aAll1off} 种情形分区下线；打开不干净选主，这 {=ch6.aAll1U} 种就变成丢数据。最坏的一种：第 {=ch6.dUtick} 拍宕机，新 leader B 只有 {=ch6.dUleo} 条，{=ch6.dUlost} 条已确认的消息没了。 {#t2}
- <code>acks=all</code>、<code>min.insync.replicas=2</code>：无论选主干不干净，{=ch6.aAll2loss} 种丢数据。代价是：两个 follower 都掉队时，ISR 只剩 1 份，{=ch6.aAll2rej} 种情形里写入被拒（选主干净时这些情形宕机后还会下线）。<code>min.insync.replicas=3</code> 更保守，只要有一个 follower 掉队就拒写，{=ch6.aAll3rej} 种情形被拒。 {#t3}

这就是常见推荐"三副本、<code>min.insync.replicas=2</code>、<code>acks=all</code>、关掉不干净选主"的来历：它能在丢一台 broker 时既不丢数据也不停写；丢两台时宁可停写也不丢数据。还有两点模型里没有、但现实里要记住：第一，<code>acks=all</code> 等的是 ISR 里的副本写进**页缓存**，三台 broker 若同时断电（同一个机架、同一路电源），没刷到盘的数据仍然可能丢，所以副本应当分散到不同机架或可用区（<code>broker.rack</code>）。第二，<code>acks=all</code> 的延迟由 ISR 里最慢的那份决定：实验室里选"C 掉队"、<code>acks=all</code>，第 3 到第 6 拍写入的消息都要等到第 7 拍 C 被踢出 ISR 才得到确认。

模型的边界：每拍一条消息，follower 固定落后 1 拍，"3 拍"代表 <code>replica.lag.time.max.ms</code>；新 leader 按副本顺序从 ISR 里挑，不模拟控制器本身的故障、网络分区里旧 leader 继续接收写入的那一小段时间，也不模拟宕机的 A 回来后的截断（按第 5 章的 epoch 规则，它多出来的部分会被截掉）。 {.take}

## 消费者组：offset 提交与再均衡 {#ch7}

::: strings
toc: 消费者组与再均衡
:::

一个组里，每个分区同一时刻只归一个消费者，所以分区数就是这个组的并行上限；消费进度不存在消费者那里，而是作为普通消息写回 Kafka 自己的一个主题。 {.law}

一个推荐服务开了 3 个实例去读 <code>orders</code> 的 6 个分区。它们用同一个 <code>group.id</code>，组成一个**消费者组**：Kafka 把 6 个分区分给 3 个成员，每人 2 个。开到 6 个实例，每人 1 个；开到 8 个，有 2 个闲着——一个分区不会同时交给组里两个人，否则分区内的顺序就保不住了。另一个服务（比如数据仓库同步）用另一个 <code>group.id</code>，就会把同样的 6 个分区从头再读一遍，和推荐服务互不相干。

::: diagram dg-group keys=dg.group
cap: 图 7　一个消费者组：6 个分区分给 3 个消费者，每人 2 个；读到哪里，写进内部主题 __consumer_offsets。示意，不按比例。
aria: 示意图：左边 6 个分区 P0 到 P5，各有箭头指向右边的消费者 c1、c2、c3，每个消费者接收两个分区；下方一个长条标为 __consumer_offsets，虚线箭头表示提交进度
t: 一个组，6 个分区，3 个成员
co: 存每个组的进度
one: 同一组里，一个分区同一时刻只给一个成员
:::

**进度存在哪？**消费者处理完一批，会**提交** offset：把"组 G、主题 T、分区 P 读到了 N"作为一条消息，写进内部主题 <code>__consumer_offsets</code>。这个主题默认有 {=ch7.offParts} 个分区（<code>offsets.topic.num.partitions</code>），某个组的进度归哪个分区由 <code>group.id</code> 的哈希决定，那个分区的 leader 所在的 broker 就是这个组的**组协调者**（group coordinator）。<code>__consumer_offsets</code> 是一个压实主题（第 9 章）：只保留每个（组、主题、分区）的最新进度。所以第 1 章说的"书签"本身也是日志。

提交的时机决定了语义。先提交再处理：处理到一半崩溃，重启后从提交点之后读，中间那些就**漏了**（至多一次）。先处理再提交：提交前崩溃，重启后会把已经处理过的再处理一遍（至少一次）。默认的自动提交每 5 秒提交一次"上次 <code>poll</code> 拿到的位置"，属于后者。消费者的**积压**（lag）就是分区末尾的 offset 减去组提交的 offset，是 Kafka 运维里最常看的一个数。

**再均衡。**成员加入、离开、崩溃，或者 topic 加了分区，组都要重新分配分区，这叫**再均衡**（rebalance）。老协议（现在叫 classic）是这样做的：所有成员向协调者发 <code>JoinGroup</code>，协调者挑一个成员当"组长"，组长在**客户端**上算出分配方案，再通过 <code>SyncGroup</code> 发给大家。最早的"急切"做法要求每个成员先交出自己手里的所有分区，全组停下来等新方案——一个成员重启，几十个成员一起停几秒到几十秒。2.4 版的协作式再均衡（KIP-429）改成只交出需要搬走的分区，代价是要走两轮；静态成员（KIP-345，<code>group.instance.id</code>）让一个成员短暂重启时不触发再均衡。

现实里最常见的再均衡事故不是成员崩溃，而是"处理太慢"：两次 <code>poll</code> 之间超过 <code>max.poll.interval.ms</code>（默认 5 分钟），这个成员就被当作已经失效、退出组（老协议里是客户端自己的后台心跳线程发现超时后主动退组），它的分区交给别人；它处理完回来提交，发现分区已经不归它了，于是那一批被别人重读一遍。心跳超时 <code>session.timeout.ms</code> 在 3.0 版起默认 45 秒。

KIP-848 换了一套新的组协议，4.0 版起对消费者正式可用（<code>group.protocol=consumer</code>）：分配方案改由 **broker 上的协调者**计算，成员只靠心跳上报自己的状态、领取自己的目标分配；没有全组同步的那道闸门，每个成员按自己的节奏交出和接手分区。一个成员的变化不再让整个组停下。

模型的边界：这一章没有实验室，分配算法（range、round-robin、粘性分配）的细节和 KIP-848 的状态机都略去了，这里只讲它们共同的约束：一个分区一个主人，进度是一条写进日志的消息。 {.take}

## 幂等与事务："精确一次"到底指什么 {#ch8}

::: strings
toc: 幂等与事务
:::

网络只能给你"至少一次"或"至多一次"；Kafka 的"精确一次"，是靠生产者 id 加序号去重、靠事务把几次写入和一次 offset 提交绑成一件事做出来的，范围只到 Kafka 的边界为止。 {.law}

**问题从重试开始。**生产者发出一批，broker 写进了日志，回应却在网络上丢了。生产者等到超时，只能重发——它没法知道上一次到底写没写进去。于是同一批在日志里出现两次。还有更隐蔽的：<code>max.in.flight.requests.per.connection</code> 默认是 {=ch8.window}，生产者可以同时有 5 个请求在路上。如果第 2 批的请求丢了、第 3 到 5 批顺利写入，第 2 批重试后会排到最后，**顺序也乱了**。所以在幂等出现之前，要保证顺序的人只能把在途请求数设成 1，牺牲吞吐。

**幂等生产者**（KIP-98，0.11 版，3.0 起默认开）的办法很朴素：生产者启动时向 broker 领一个 producer id（PID）和一个 epoch，此后发往每个分区的每一批都带上一个从 0 开始递增的**序号**（批头里的 <code>producerId</code>、<code>producerEpoch</code>、<code>baseSequence</code>，第 3 章）。broker 为每个（PID、分区）记住最近 {=ch8.window} 批的序号：

- 来的序号正好是"上一个 + 1"：写入。 {#s1}
- 来的序号是最近见过的：这是重发，不写入，直接回答成功。 {#s2}
- 来的序号跳号了：说明前面有一批没到，拒绝（<code>OUT_OF_ORDER_SEQUENCE_NUMBER</code>），生产者会按顺序重发。 {#s3}

为什么是 {=ch8.window} 批？因为 broker 只记最近 {=ch8.window} 批，所以开幂等时在途请求数不能超过 {=ch8.window}。这些生产者状态会不时（比如段滚动和 broker 正常关闭时）写进分区目录里的 <code>.snapshot</code> 文件（第 2 章），broker 重启后不必从头扫日志来重建。

::: lab ch8-model
model.title: 重试会不会造成重复和乱序（5 批，按 broker 的序号检查规则）
model.how: 选故障类型——"回应丢了"（broker 写了，生产者不知道）或"请求丢了"（broker 根本没收到）——再拖"出故障的批"，选在途请求数 1 或 5。先关着幂等看日志变成什么样，再打开它。
ctl.idem: 开启幂等（序号检查）
ctl.fault: 故障
fault.ack: 回应丢了
fault.req: 请求丢了
ctl.inf: 在途请求数
ctl.which: 出故障的批
cv.aria: 上排是 broker 依次收到的请求及其处理结果，下排是最后写进分区日志的批次顺序，重复和乱序用红色标出
cv.recv: broker 收到的请求
cv.log: 分区日志里的结果
cv.dup: 重复，丢弃
cv.gap: 跳号，拒绝
cv.lost: 丢失
read.log: 日志里的批次
read.dup: 重复的批
read.inv: 乱序的对数
say.dup: 第 {j} 批被写了两次：生产者没收到回应，重发了一遍，broker 无法分辨。日志是 <em>{log}</em>。
say.reo: 第 {j} 批的请求丢了，后面的批先写进去，重试的第 {j} 批排到了后面：日志是 <em>{log}</em>，有 <em>{inv}</em> 对顺序颠倒。
say.clean: 日志是 <em>{log}</em>，不重不乱。{why}
why.idem: broker 用序号认出了重发或跳号，该丢的丢、该拒的拒。
why.one: 在途只有 1 个请求，丢了的那批会在下一批之前重试。
why.none: 这种组合下重试本来就不会出问题。
:::

关着幂等、5 个在途请求时：第 2 批的回应丢了，日志变成 <code>{=ch8.dupLog}</code>；换成第 2 批的请求丢了，日志变成 <code>{=ch8.reoLog}</code>，有 {=ch8.reoInv} 对顺序颠倒。打开幂等，两种故障的日志都回到 <code>1 2 3 4 5</code>。这里还能看到一个细节：在途数为 1 时，请求丢失不会造成乱序，但回应丢失照样会造成重复——在途数只能救顺序，救不了重复。

**事务**（同样始于 KIP-98）解决的是更大的问题：一个流处理程序从 <code>orders</code> 读一批、算出结果写进 <code>payments</code> 的两个分区、再提交自己在 <code>orders</code> 上的进度。这三件事要么都生效，要么都不生效，否则崩溃重启后会重复扣款或漏掉订单。

::: diagram dg-txn keys=dg.txn
cap: 图 8　一次事务的六步。事务协调者是内部主题 __transaction_state 某个分区的 leader；提交和中止都以"控制记录"的形式写进每个参与的分区。
aria: 示意图：竖排六个编号步骤，从登记事务 id、登记分区、写数据、写准备提交、写提交标记到读已提交的消费者读到 LSO 为止
s1: 用 transactional.id 登记，拿到 PID，旧实例被隔离
s2: 告诉协调者这次要写哪些分区
s3: 照常写数据批（批头标记为事务内）
s4: 提交：协调者先记下 PREPARE_COMMIT
s5: 往每个分区写一条 COMMIT 控制记录
s6: read_committed 消费者只读到 LSO 为止
f: 进度提交本身也是写进 __consumer_offsets 的一条消息
:::

关键在第 1 步和第 6 步。<code>transactional.id</code> 是一个由使用者指定、跨重启不变的名字；新实例用它登记时，协调者把 epoch 加一，旧实例（比如网络隔离后还以为自己活着的"僵尸"）再用旧 epoch 写入就会被拒。读的一侧，<code>isolation.level=read_committed</code> 的消费者只读到 **LSO**（last stable offset，最早一个还没结束的事务之前的位置），并借助分区目录里的 <code>.txnindex</code> 跳过被中止的事务里的数据。

"精确一次"在这里的确切含义是：**在 Kafka 内部"读—处理—写"这个闭环里，每条输入对输出和进度的影响恰好生效一次**。2017 年 Confluent 宣布这件事时引起了不小的争论，争论的焦点也正是这个边界：如果你的处理逻辑在中间发了一封邮件、调了一次支付接口、写了一行外部数据库，事务中止后这些副作用并不会撤回。对外部系统，仍然得靠下游自己按 key 去重、或者把写外部系统变成写 Kafka 再由另一端幂等地落地。

模型的边界：实验室只有一个生产者、一个分区、5 批，故障只打一次，broker 一定记得最近 5 批；不模拟 PID 过期、生产者 epoch 递增、事务超时和协调者故障。事务协议的边角问题（比如挂起不结束的事务）在 3.x 到 4.x 期间仍在通过 KIP-890 等提案加固。 {.take}

## 保留与日志压实：日志怎么不无限长 {#ch9}

::: strings
toc: 保留与日志压实
:::

日志不会无限长：要么按时间和大小整段删除，要么按 key 压实——每个 key 只留最后一个值，留下的消息 offset 不变，中间留出空洞。 {.law}

第 2 章已经说过第一种：<code>cleanup.policy=delete</code>（默认），封口的段一过保留期就整段删掉。这适合"事件"：点击、日志行、订单事件，过了一周没人再关心。

另一类数据是"状态的变更"：用户 42 的地址改了三次，我们只关心最新的那次；但这个用户三年没改过地址，他的那条记录也不能因为过了 7 天就消失。<code>cleanup.policy=compact</code> 就是为此设计的：后台的 **cleaner 线程**定期挑出"脏"的部分（上次压实之后新写的段），扫一遍建一张"key → 最后出现的 offset"的表，然后把封口的旧段重写一遍，只留下每个 key 的最后一个值。

几个规则值得记住：

- **活动段不压实。**还在追加的那个段永远原样保留，所以压实总是落后于最新数据。 {#k1}
- **offset 不重排。**被删掉的消息留下空洞，留下的消息保持原来的 offset。消费者按 offset 往后读，会自然跳过空洞。 {#k2}
- **墓碑。**value 为 <code>null</code> 的消息叫墓碑，表示"删除这个 key"。压实后墓碑本身还会保留 <code>delete.retention.ms</code>（默认 {=ch9.delH} 小时），好让落后的消费者也能看到"它被删了"；之后才真正消失。 {#k3}
- **什么时候压。**脏的部分占整个日志的比例超过 <code>min.cleanable.dirty.ratio</code>（默认 {=ch9.dirty}%）时，cleaner 才会选中这个分区，免得为一点点新数据反复重写整个日志。 {#k4}

::: lab ch9-model
model.title: 一个按 key 写入的分区被压实（24 条消息，6 个 key，按 LogCleaner 的做法）
model.how: 拖动"活动段起点"，决定哪些消息还在活动段里、不能动；打开"把 F 删掉"，offset 18 那条变成墓碑；再打开"墓碑已过保留期"。上排是压实前，下排是压实后：每个格子写着 key 和它的值，空格是空洞。
ctl.act: 活动段起点
ctl.tomb: 把 F 删掉（offset 18 写墓碑）
ctl.hor: 墓碑已过保留期
cv.aria: 上排是压实前的 24 条消息，下排是压实后留下的消息，保留原 offset，删掉的位置留空，活动段用金色框出
cv.before: 压实前
cv.after: 压实后
cv.active: 活动段
read.kept: 留下的消息
read.rm: 删掉的消息
read.saved: 省下的空间
say.plain: 可压实的范围里有 {keys} 个 key，每个只留最后一个值；活动段的 {act} 条原样保留。共留下 <em>{kept}</em> 条，省下 <em>{saved}</em>。
say.tomb: F 的旧值被删掉了，但墓碑本身还留着，让落后的消费者知道"F 已删除"。留下 <em>{kept}</em> 条。
say.gone: 墓碑过了保留期，连它也被清掉，F 从这本日志里彻底消失。留下 <em>{kept}</em> 条。
say.wait: 墓碑在 offset 18，还在活动段里，cleaner 看不见它，F 的旧值暂时还在。把活动段起点拖到 19 以后再看。留下 <em>{kept}</em> 条。
:::

默认设置下，活动段从 offset 18 开始，前面 18 条里有 {=ch9.keys} 个 key，每个只留最后一个值；加上活动段的 6 条，{=ch9.n} 条里留下 {=ch9.kept} 条，省下 {=ch9.saved}% 的空间。注意 key A：活动段里的 offset 19 和 22 还会再写 A，但 offset 16 的 A 仍被留了下来，因为它是**可压实范围内**的最后一个 A，后面的 A 还在活动段里，cleaner 看不见；要等活动段封口、下一次压实，offset 16 的这个 A 才会被清掉。同理，默认设置下打开"把 F 删掉"什么也不会变：墓碑在 offset 18，正好是活动段的第一条。

压实让 Kafka 可以当一张"表"的变更日志用：<code>__consumer_offsets</code>（第 7 章）、事务状态、Kafka Streams 的状态存储备份、从数据库抓取的变更数据（CDC），都是压实主题。新来的消费者从 offset 0 读到末尾，就能重建出每个 key 的最新状态。两种策略也可以同时开（<code>compact,delete</code>）：既按 key 压实，又在超过保留期后删除。

这和 LSM 树里的 compaction 名字相同、目的相近（合并掉旧版本），但 LSM 要维护有序的多层文件以支持按 key 查找，Kafka 的压实只为了让日志变短，不提供按 key 查找（基础系列里讲索引的那篇会讲 LSM）；和 Redis 的 AOF 重写也像，只是 Redis 是把内存里的当前状态重新写成一份新文件，而 Kafka 是在旧日志上挑出该留的。

模型的边界：真实的 cleaner 用 key 的哈希（不是 key 本身）建一张固定大小的内存表，表装不下时一次只压实一部分段；墓碑什么时候算"过期"按 4.x 的规则从它第一次被压实时算起，实验室用一个开关代替。每条消息的字节数是假设的（普通 40 字节、墓碑 20 字节）。 {.take}

## 哪些说法站得住，前沿在哪（2026 年 12 月） {#ch10}

::: strings
toc: 账本与前沿
:::

关于 Kafka 流传最广的几句话，都只在条件成立时才对；前沿上，Kafka 正在把"一切都是日志"推到元数据和存储层，同时被"直接写对象存储"的新设计挑战。 {.law}

### 流行说法的账本 {#h.led .sub3}

- <span class="tag h">站住了</span> **"顺序写远快于随机写"。**设计文档的机械硬盘数字（约 600 MB/s 对 100 KB/s）说明了原则；在固态盘上差距缩小很多，但只追加、不原地改的写法仍然最省（第 4 章）。 {#l1}
- <span class="tag m">有条件</span> **"Kafka 每秒百万条"。**2014 年 Kreps 在三台普通机器上做的基准测试，三个生产者合计约每秒 200 万条，前提是 100 字节的小消息、充分攒批、异步复制；同一篇里同步复制下的单生产者数字明显更低。消息变大、<code>acks=all</code>、开 TLS，数字都会变小（第 3、4、6 章）。 {#l2}
- <span class="tag m">有条件</span> **"Kafka 不丢消息"。**要 <code>acks=all</code>、<code>min.insync.replicas ≥ 2</code>、关掉不干净选主，且副本不会同时断电，因为确认时数据未必在盘上（第 4、6 章）。 {#l3}
- <span class="tag m">有条件</span> **"零拷贝让 Kafka 快"。**只对明文连接、只对读页缓存里数据的消费者成立（第 4 章）。 {#l4}
- <span class="tag m">有条件</span> **"Kafka 支持精确一次"。**只在 Kafka 内部的读—处理—写闭环里成立，外部副作用不在其内（第 8 章）。 {#l5}
- <span class="tag l">被修正了</span> **2013 年 Jepsen 发现的丢数据。**发现本身站得住，当时的默认配置确实会丢确认过的写入；之后的 <code>min.insync.replicas</code> 和默认关闭不干净选主，正是为了堵这个口子（第 6 章）。 {#l6}

### 已确立 {#h.est .sub3}

- **KRaft 取代 ZooKeeper。**KIP-500 在 2019 年提出用 Kafka 自己的 Raft 元数据日志取代外部的 ZooKeeper；3.3 版（2022 年）宣布新集群可用于生产；4.0 版（2025 年 3 月）彻底移除 ZooKeeper 模式。控制器选主、ISR 变化、topic 配置都成了元数据日志里的记录，broker 像消费者一样拉取它。Raft 本身见基础系列"机器怎样达成一致"，它在 etcd 里的实现另有一篇软件拆解（待上线）。 {#e1}
- **新的消费者组协议。**KIP-848 在 4.0 版对消费者正式可用，分配由 broker 计算，不再全组停顿（第 7 章）。 {#e2}
- **分层存储。**KIP-405 让封口的旧段可以搬到对象存储（如 S3），本地盘只留最近的数据；3.6 版（2023 年）以早期访问形式出现，3.9 版（2024 年）标为可用于生产。 {#e3}

### 已经做出来的 {#h.demo .sub3}

- **共享组（队列）。**KIP-932 给 Kafka 加上"队列式"消费：同一个分区里的消息可以分给多个消费者，逐条确认、失败重投，不再受"一个分区一个主人"的限制。4.0 版以早期访问形式提供，4.1 版进入预览；之后是否已标为可用于生产，这里凭记忆不敢断言，用之前请查你所用版本的发布说明。 {#d1}
- **"无盘" Kafka。**WarpStream（2023 年发布，2024 年被 Confluent 收购）、AutoMQ 等兼容 Kafka 协议的系统，把数据直接写进对象存储，broker 本身不存数据，用对象存储的多副本代替 ISR 复制。它们已经在生产环境里运行，但延迟通常比本地盘高（对象存储一次写入要几十到上百毫秒）。 {#d2}

### 规范、计划与各家说法 {#h.claim .sub3}

- **KIP-1150（Diskless Topics）。**2025 年由 Aiven 的工程师提出，想把"直接写对象存储"做进 Apache Kafka 本身。就写作时的记忆，它和配套的几个子提案还在社区里推进，没有出现在正式发布的版本里；这一条的状态变得快，以 KIP 页面为准。 {#c1}
- **成本与性能宣称。**各家"无盘"方案都宣称大幅降低跨可用区流量和存储成本，Redpanda 等用 C++ 重写的兼容实现宣称更低的尾延迟。这些数字都来自厂商自己的基准，工作负载、副本设置和是否计入对象存储费用各不相同，读之前先看条件。 {#c2}

本节的版本和日期是 2026 年 12 月凭记忆写的，没有逐条对照发布说明；其中 KIP 的状态变化最快，均列在 <code>BRIEF.md</code> 待核对。 {.take}

## 收尾：Kafka 出问题时，先问三件事 {#ch11}

::: strings
toc: 收尾：先问三件事
:::

不用背下所有配置；消息慢了、丢了、重了，先顺着一条消息的路问三个问题。 {.law}

{.qs}
- **消费者是不是落后了，落后的数据还在页缓存里吗？**先看每个组的积压（分区末尾 offset 减提交的 offset）。积压在涨，看是不是处理太慢触发了再均衡（第 7 章）；积压很大，它读的多半是冷数据，磁盘读取和缓存污染会拖累同一台 broker 上的其他人（第 4 章）。 {#q1}
- **"丢了"的那条消息，当时是谁确认的？**查生产者的 <code>acks</code>、topic 的 <code>min.insync.replicas</code>、是否开了不干净选主，以及那段时间 ISR 有没有缩到 1（第 6 章）；再查消费者是不是先提交后处理，消息其实是被"跳过"而不是丢了（第 7 章）。 {#q2}
- **重复或乱序是从哪一侧来的？**生产者侧：幂等是否打开、在途请求数是否超过 5（第 8 章）；topic 是否加过分区让 key 换了地方（第 3 章）。消费者侧：再均衡或崩溃后从旧的提交点重读，这一侧的重复只能靠下游按 key 去重。 {#q3}

一句话：Kafka 把一条消息流存成一本只追加的日志，**用分区换并行、用攒批和顺序写换吞吐、用页缓存和 sendfile 换读取、用 ISR 和高水位换持久、用序号和事务换"不重"**；几乎每一次线上的意外，都能在这条路上找到对应的那一格。 {#sum .sum}

延伸阅读：[[how-the-os-talks-to-hardware]]（页缓存与系统调用）、[[distributed-systems]]（副本与 quorum）、[[how-postgresql-runs-a-query]]（另一种日志：WAL）、[[how-redis-answers-in-microseconds]]（另一种持久化：快照与 AOF）、[[how-nginx-handles-ten-thousand-connections]]（另一个用 sendfile 的系统）。 {#links}

::: footer
**来源。**机制与默认值凭记忆对照 Apache Kafka 4.x（4.0 于 2025 年 3 月发布，只支持 KRaft）的官方文档 Design 与 Implementation 两章、配置参考，以及这些 KIP：KIP-98（幂等与事务）、KIP-101（leader epoch）、KIP-345（静态成员）、KIP-405（分层存储）、KIP-429（协作式再均衡）、KIP-480 与 KIP-794（粘性分区器）、KIP-500 与 KIP-595（KRaft）、KIP-679（生产者默认 acks=all 与幂等）、KIP-848（新组协议）、KIP-932（共享组）、KIP-1030（linger.ms 默认值）、KIP-1150（无盘 topic，提案）。源码类名：<code>UnifiedLog</code>、<code>LogSegment</code>、<code>OffsetIndex</code>、<code>TimeIndex</code>、<code>DefaultRecordBatch</code>、<code>DefaultRecord</code>、<code>RecordAccumulator</code>、<code>Sender</code>、<code>Utils.murmur2</code>、<code>LogCleaner</code>。论文与文章：Kreps、Narkhede、Rao，《Kafka: a Distributed Messaging System for Log Processing》，NetDB 2011；Kreps，《The Log》，2013；Kreps，2014 年的基准测试博客；Kingsbury，Jepsen: Kafka，2013。逐条出处、哪些已核对、哪些凭记忆，见本页目录中的 <code>BRIEF.md</code>。

**模型。**六个实验室由 <code>models.js</code> 以零依赖脚本实现，<code>tests/models.cjs</code> 从模型推导并钉住正文里的每个数字。可以独立验证的部分已核对：CRC32C 标准检验值、变长整数编解码往返、murmur2 对 Kafka 单元测试向量。没有和真实 broker 的 <code>kafka-dump-log</code> 输出逐字节比对。本文由 Claude（AI）编写；2026-12-10 由另一个 AI 评审者凭记忆通读并修改过一遍，没有打开任何来源，对照官方文档与源码的核对仍待做。
:::
